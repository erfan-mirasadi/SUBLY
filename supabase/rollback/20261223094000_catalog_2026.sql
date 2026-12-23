begin;
update public.product_plans set status = 'hidden', is_available = false
where id in (select plan_id from public.plan_purchase_options);
commit;
