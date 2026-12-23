-- Run after the new site is live. It reads the catalog on the server, so the public key no
-- longer needs access to anything, including markups and internal plan data.
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'category', 'company', 'product', 'product_entry', 'product_plans', 'currencies'
  ]
  loop
    execute format('drop policy "Catalog is public" on public.%I', table_name);
    execute format('revoke all on public.%I from anon', table_name);
  end loop;
end $$;
