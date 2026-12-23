-- Puts products, plans, categories and companies back exactly as they were before the 2026 catalog.
-- Catalog changes made in the admin panel since then are lost. A new plan that somebody ordered is
-- kept, hidden, so the order still points at something.
begin;
do $$
declare
  item text;
  cols text;
begin
  delete from public.product_plans pl
  where id not in (select id from private.product_plans_before_2026)
    and not exists (select from public.order_items where plan_id = pl.id)
    and not exists (select from public.cart_items where plan_id = pl.id);
  update public.product_plans set status = 'hidden', is_available = false
  where id not in (select id from private.product_plans_before_2026);

  delete from public.product_entry e
  where id not in (select id from private.product_entry_before_2026)
    and not exists (select from public.product_plans where product_entry_id = e.id);

  delete from public.product p
  where id not in (select id from private.product_before_2026)
    and not exists (select from public.product_entry where product_id = p.id)
    and not exists (select from public.coupons where product_id = p.id);

  -- Parents come first, so a row deleted since then can be put back too. Rows that never changed
  -- are left alone: the old site shows plans in the order they are stored.
  foreach item in array array['category', 'company', 'product', 'product_entry', 'product_plans']
  loop
    select string_agg(quote_ident(column_name), ', ') into cols
    from information_schema.columns
    where table_schema = 'private' and table_name = item || '_before_2026' and column_name <> 'id';

    execute format(
      'insert into public.%1$I (id, %2$s) overriding system value
         select id, %2$s from private.%3$I old
         where not exists (select from public.%1$I where id = old.id)',
      item, cols, item || '_before_2026'
    );
    execute format(
      'update public.%1$I now set (%2$s) = (select %2$s from private.%3$I where id = now.id)
         from private.%3$I old where old.id = now.id and to_jsonb(old) <> to_jsonb(now)',
      item, cols, item || '_before_2026'
    );
    execute format('drop table private.%I', item || '_before_2026');
  end loop;
end $$;
commit;
