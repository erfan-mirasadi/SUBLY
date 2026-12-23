-- Closes the data leak: until now anyone holding the public key (it ships in the site's
-- JavaScript) could read customers, orders and the passwords saved on old orders.
--
-- Safe to run on production before the new site is deployed. The catalog stays readable, so
-- the old site keeps rendering; its login, server cart and checkout stop working on purpose.

create schema if not exists private;
revoke all on schema private from anon, authenticated;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

-- Keep a copy of whatever policies existed so the rollback can recreate them.
create table if not exists private.dropped_policies as
  select * from pg_policies
  where schemaname = 'public'
     or (schemaname = 'storage' and tablename = 'objects' and cmd <> 'SELECT');

do $$
declare
  item record;
  table_name text;
  function_name text;
begin
  for item in
    select schemaname, tablename, policyname from pg_policies
    where schemaname = 'public'
       or (schemaname = 'storage' and tablename = 'objects' and cmd <> 'SELECT')
  loop
    execute format('drop policy %I on %I.%I', item.policyname, item.schemaname, item.tablename);
  end loop;

  foreach table_name in array array[
    'admins', 'category', 'company', 'product', 'product_entry', 'product_plans', 'currencies',
    'users', 'cart_items', 'order', 'order_items', 'coupons'
  ]
  loop
    execute format('alter table public.%I enable row level security', table_name);
    execute format('grant select, insert, update, delete on public.%I to authenticated, service_role', table_name);
    execute format(
      'create policy "Admins manage everything" on public.%I for all to authenticated
         using ((select public.is_admin())) with check ((select public.is_admin()))',
      table_name
    );
  end loop;

  foreach table_name in array array[
    'category', 'company', 'product', 'product_entry', 'product_plans', 'currencies'
  ]
  loop
    execute format('grant select on public.%I to anon', table_name);
    execute format(
      'create policy "Catalog is public" on public.%I for select to anon, authenticated using (true)',
      table_name
    );
  end loop;

  foreach table_name in array array[
    'admins', 'users', 'cart_items', 'order', 'order_items', 'coupons'
  ]
  loop
    execute format('revoke all on public.%I from anon', table_name);
  end loop;

  -- generate_otp hands the login code back to whoever asks for it, for any phone number.
  for function_name in
    select p.oid::regprocedure::text from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname in ('generate_otp', 'verify_otp')
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', function_name);
  end loop;
end $$;

-- Nobody may promote themselves: admins are added with the SQL editor only.
revoke insert, update, delete on public.admins from authenticated;

create policy "Admins manage files" on storage.objects for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
