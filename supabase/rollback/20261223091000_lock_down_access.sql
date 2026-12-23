-- WARNING: reopens public access to customers, orders and the passwords saved on old orders.
begin;
do $$
declare
  item record;
  table_name text;
  function_name text;
begin
  for item in select * from private.dropped_policies
  loop
    execute format(
      'create policy %I on %I.%I as %s for %s to %s %s %s',
      item.policyname, item.schemaname, item.tablename, item.permissive, item.cmd,
      (select string_agg(case role when 'public' then 'public' else quote_ident(role) end, ', ')
         from unnest(item.roles) role),
      'using (' || item.qual || ')',
      'with check (' || item.with_check || ')'
    );
  end loop;

  foreach table_name in array array[
    'category', 'company', 'product', 'product_entry', 'product_plans', 'currencies',
    'users', 'cart_items', 'order', 'order_items', 'coupons'
  ]
  loop
    execute format('drop policy if exists "Admins manage everything" on public.%I', table_name);
    execute format('drop policy if exists "Catalog is public" on public.%I', table_name);
    execute format('grant all on public.%I to anon', table_name);
  end loop;

  for function_name in
    select p.oid::regprocedure::text from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname in ('generate_otp', 'verify_otp')
  loop
    execute format('grant execute on function %s to anon, authenticated', function_name);
  end loop;
end $$;
drop policy "Admins manage files" on storage.objects;
-- Tables that had row level security switched off before the migration keep it switched on.
commit;
