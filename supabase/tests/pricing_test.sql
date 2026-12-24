begin;
create extension if not exists pgtap with schema extensions;
select plan(47);

insert into currencies (name, price, quoted_at) values ('USD', 200000, now()), ('TRY', 4000, now())
  on conflict (name) do update set price = excluded.price, quoted_at = excluded.quoted_at, manual_price = null;
update pricing_settings set markup_pct = 10, buffer_pct = 2, payment_fee_pct = 0, payment_fee_toman = 0,
  min_profit_toman = 0, rounding_toman = 10000, max_rate_age_hours = 12, payment_enabled = false;

insert into product (id, title, slug) overriding system value values (9001, 'Test', 'test');
insert into product_entry (id, model, description, features, region, product_id) overriding system value
  values (9001, 'Plus', '', '', '', 9001);
insert into product_plans (id, title, months, status, product_entry_id) overriding system value values
  (9001, '1', 1, 'available', 9001), (9002, '1', 1, 'inquiry', 9001), (9003, '1', 1, 'available', 9001);
insert into plan_purchase_options (plan_id, currency, price, tax_pct, source_url, verified_at)
  values (9001, 'USD', 20, 0, 'https://example.com', current_date),
         (9002, 'USD', 20, 0, 'https://example.com', current_date);

create function pg_temp.sell(id bigint) returns numeric language sql as 'select selling_price from plan_pricing where plan_id = id';

-- 20 USD * 200,000 = 4,000,000; +12% = 4,480,000
select is((select cost_toman from plan_pricing where plan_id = 9001), 4000000::numeric, 'cost is price times rate');
select is(pg_temp.sell(9001), 4480000::numeric, 'markup and buffer are added together');
select is((select profit_toman from plan_pricing where plan_id = 9001), 480000::numeric, 'profit is price minus cost');
select is((select profit_pct from plan_pricing where plan_id = 9001), 12.0, 'profit percentage is relative to cost');

update currencies set price = 200001 where name = 'USD';
select is(pg_temp.sell(9001), 4490000::numeric, 'rounds up to the next 10,000');
update currencies set price = 200000 where name = 'USD';

update plan_purchase_options set tax_pct = 20 where plan_id = 9001;
select is((select tax_toman from plan_pricing where plan_id = 9001), 800000::numeric, 'tax is added when not included');
select is(pg_temp.sell(9001), 5380000::numeric, 'tax flows into the price: 4.8M * 1.12 rounded up');
update plan_purchase_options set tax_pct = 0 where plan_id = 9001;

update pricing_settings set payment_fee_pct = 2.5, payment_fee_toman = 50000;
select is((select fee_toman from plan_pricing where plan_id = 9001), 150000::numeric, 'percentage and fixed fees add up');
select is(pg_temp.sell(9001), 4650000::numeric, 'fees flow into the price');
update pricing_settings set payment_fee_pct = 0, payment_fee_toman = 0;

update pricing_settings set min_profit_toman = 700000;
select is(pg_temp.sell(9001), 4700000::numeric, 'minimum profit wins when the markup is too small');
update pricing_settings set min_profit_toman = 0;

update product set markup_pct = 20 where id = 9001;
select is(pg_temp.sell(9001), 4880000::numeric, 'product markup beats the global one');
update product_plans set markup_pct = 5 where id = 9001;
select is(pg_temp.sell(9001), 4280000::numeric, 'plan markup beats the product one');
update product_plans set markup_pct = 0 where id = 9001;
select is(pg_temp.sell(9001), 4080000::numeric, 'a zero markup is respected, not treated as missing');
update product_plans set price_override = 3999999 where id = 9001;
select is(pg_temp.sell(9001), 3999999::numeric, 'manual price is used as is');
select is((select profit_toman from plan_pricing where plan_id = 9001), -1::numeric, 'a loss-making manual price shows as a loss');
update product_plans set price_override = null, markup_pct = null where id = 9001;
update product set markup_pct = null where id = 9001;

update product_plans set state = 'outlet', discount_price = 1480000 where id = 9001;
select is(pg_temp.sell(9001), 3000000::numeric, 'a discount comes off the price');
select is((select list_price from plan_pricing where plan_id = 9001), 4480000::numeric, 'the price before the discount stays visible');
select is((select profit_toman from plan_pricing where plan_id = 9001), -1000000::numeric, 'a discount below cost shows as a loss');
update product_plans set state = null where id = 9001;
select is(pg_temp.sell(9001), 4480000::numeric, 'a discount only counts while the plan is an outlet');
update product_plans set state = 'outlet', discount_price = 4480000 where id = 9001;
select is(pg_temp.sell(9001), 4480000::numeric, 'a discount as large as the price is ignored');
update product_plans set state = null, discount_price = null where id = 9001;

insert into plan_purchase_options (plan_id, currency, price, tax_pct, is_eligible, source_url, verified_at)
  values (9001, 'TRY', 900, 0, false, 'https://example.com/tr', current_date);
select is((select currency from plan_pricing where plan_id = 9001), 'USD', 'a cheaper but ineligible option is never used');
update plan_purchase_options set is_eligible = true where plan_id = 9001 and currency = 'TRY';
select is((select currency from plan_pricing where plan_id = 9001), 'TRY', 'the cheaper eligible option wins (3.6M vs 4M)');
update plan_purchase_options set tax_pct = 20 where plan_id = 9001 and currency = 'TRY';
select is((select currency from plan_pricing where plan_id = 9001), 'USD', 'options are compared after tax (4.32M vs 4M)');

update currencies set manual_price = 300000, manual_set_at = now() where name = 'USD';
select is((select rate from plan_pricing where plan_id = 9002), 300000::numeric, 'manual rate overrides the automatic one');
update currencies set manual_price = null where name = 'USD';

select ok((select is_sellable from plan_pricing where plan_id = 9001), 'an available plan with a fresh rate can be sold');
select ok(not (select is_sellable from plan_pricing where plan_id = 9002), 'an inquiry plan cannot be sold');
select ok(not (select is_sellable from plan_pricing where plan_id = 9003), 'a plan without a verified price cannot be sold');

select throws_ok($$select create_order(array[9001], 1, 'a', 'telegram', '@a')$$, 'PRICE_CHANGED', 'refuses a total the customer did not see');
select throws_ok($$select create_order(array[9002], 4480000, 'a', 'telegram', '@a')$$, 'NOT_SELLABLE', 'refuses inquiry plans');
select throws_ok($$select create_order(array[9001, 9001], 8960000, 'a', 'telegram', '@a')$$, 'INVALID_ITEMS', 'refuses duplicates');
select matches(create_order(array[9001], 4480000, 'a', 'telegram', '@a'), '^SB-[0-9A-F]{12}$', 'creates an order code');
update currencies set price = 999999 where name = 'USD';
select results_eq(
  $$select o.total_price, i.exchange_rate, i.cost_toman from "order" o join order_items i on i.order_id = o.id where o.contact = '@a'$$,
  $$values (4480000::numeric, 200000::numeric, 4000000::numeric)$$,
  'price, rate and cost stay frozen on the order'
);

update currencies set quoted_at = now() - interval '13 hours', checked_at = now();
select ok(not (select is_sellable from plan_pricing where plan_id = 9001), 'an old quote blocks sales even when it was fetched just now');
select throws_ok($$select create_order(array[9001], 4480000, 'a', 'telegram', '@a')$$, 'NOT_SELLABLE', 'a stale rate blocks checkout');

update pricing_settings set max_rate_age_hours = 14;
select ok((select is_sellable from plan_pricing where plan_id = 9001), 'the age limit in the settings decides');
update pricing_settings set max_rate_age_hours = 12;

update currencies set quoted_at = now() + interval '1 hour';
select ok(not (select bool_or(is_fresh) from effective_rates), 'a quote from the future is never fresh');
update currencies set quoted_at = now() + interval '2 minutes';
select ok((select bool_and(is_fresh) from effective_rates), 'a small clock difference is tolerated');
update currencies set quoted_at = null, checked_at = now();
select ok(not (select bool_or(is_fresh) from effective_rates), 'a rate without a quotation time is never fresh');

update currencies set manual_price = 300000, manual_set_at = now(), quoted_at = now() - interval '5 days';
select ok((select bool_and(is_fresh) from effective_rates), 'a new manual rate is fresh whatever the provider says');
update currencies set manual_set_at = now() - interval '13 hours', quoted_at = now();
select ok(not (select bool_or(is_fresh) from effective_rates), 'an old manual rate expires by its own time');
update currencies set manual_price = null;
select ok((select bool_and(is_fresh) from effective_rates), 'going back to automatic uses the quotation time again');

select throws_ok($$update pricing_settings set payment_enabled = true, payment_instructions = null$$, '23514', null, 'payments need instructions first');

set local role anon;
select throws_ok('select * from "order"', '42501', null, 'the public key cannot read orders');
select throws_ok('select * from users', '42501', null, 'the public key cannot read customers');
select throws_ok('select * from plan_pricing', '42501', null, 'the public key cannot read costs and margins');
reset role;
set local role authenticated;
set local request.jwt.claims = '{"sub": "00000000-0000-0000-0000-000000000001", "role": "authenticated"}';
select is_empty('select * from "order"', 'a signed-in non-admin sees no orders');
reset role;

select is(
  (select string_agg(policyname, ', ') from pg_policies where schemaname = 'storage' and tablename = 'objects'),
  'Admins manage files', 'only admins can list, read or upload private files');

select * from finish();
rollback;
