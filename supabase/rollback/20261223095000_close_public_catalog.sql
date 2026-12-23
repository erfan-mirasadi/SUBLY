begin;
do $$
declare
  table_name text;
begin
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
end $$;
commit;
