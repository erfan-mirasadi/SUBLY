-- Deletes everything the new site stored in these columns and tables. Back up first.
begin;
drop view public.plan_pricing, public.effective_rates;
drop function public.create_order, public.count_interest;
drop table public.plan_purchase_options, public.interest_counts, public.pricing_settings;
alter table public.product drop column markup_pct;
alter table public.product_plans
  drop column months, drop column status, drop column markup_pct, drop column price_override;
drop type public.plan_status;
alter table public."order"
  drop column code, drop column customer_name, drop column contact_channel, drop column contact,
  drop column customer_note, drop column admin_note, drop column receipt_reference,
  drop column receipt_path, drop column receipt_submitted_at, drop column payment_confirmed_at;
alter table public.order_items
  drop column label, drop column currency, drop column official_price,
  drop column exchange_rate, drop column cost_toman;
alter table public.currencies
  drop column source, drop column quoted_at, drop column checked_at, drop column manual_price,
  drop column manual_set_at, drop column last_error, drop column last_error_at;
-- The receipts bucket stays: empty and delete it from the Storage page if you no longer need it.
commit;
