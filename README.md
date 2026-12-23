# Sably

Persian shop for digital subscriptions, activated on the customer's own account: [sably.ir](https://www.sably.ir).
Next.js (App Router), Supabase, Tailwind CSS. The admin panel lives in a separate repository.

## Setup

```bash
yarn install
cp .env.example .env.local
yarn dev
```

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key. Only the server reads it; the browser never talks to Supabase |

`yarn lint` checks the code, `yarn test` runs the exchange rate rules, and
`npx supabase test db` runs the pricing and access tests against a local database.

## How prices work

The view `plan_pricing` is the only place a price is calculated, for the shop and the panel alike.

```
cost  = official price × free-market rate + tax + payment fee
price = cost + markup % + buffer %, at least the minimum profit, rounded up to 10,000 Toman
```

- Each plan can hold a USD and a TRY price. Only prices marked eligible are used, and the cheaper one wins.
- Rates come straight from `tgju.org`, checked every 30 minutes when someone visits. `navasan.net` confirms
  jumps above the limit, and takes over only when the stored rate has expired. Official government rates are never used.
- A rate's age is counted from the time the source quoted it (`currencies.quoted_at`), not from when we asked.
  Past `max_rate_age_hours`, prices disappear and plans ask for an inquiry. A manual rate ages by `manual_set_at`.
- The server recalculates every order and stores its rate, cost and price.

## Orders

For now every purchase happens on Telegram: the button on a plan opens the chat with the product, plan,
period, price and link already written. The site has no cart, checkout, order tracking or customer accounts.

The full order flow is kept but switched off. Next.js ignores folders that start with an underscore, so
its pages and server actions are not part of the build. To bring it back:

1. Rename `src/app/_checkout` to `checkout` and `src/app/_order` to `order`.
2. Remove `/checkout` and `/order` from the redirects in `next.config.mjs`.
3. Put `Cart` back in `NavBar`, `Toaster` from `sonner` in the layout, and `addToCart` on the plan card.

Its steps: order → review by an admin → payment instructions → receipt → payment confirmed → activation → done.
Customer passwords are never asked for or stored.

## Releasing the 2026 version

Take a backup first (Supabase → Database → Backups, or `pg_dump`). Run the files in `supabase/migrations`
in the SQL editor, in this order. `supabase/rollback` undoes each step.

1. `20261223091000_lock_down_access.sql`. **Run it as soon as possible**, it is independent of the release.
   The old site's login, cart and checkout stop working after it; its product pages stay online.
2. `20261223092000_pricing_and_orders.sql` and `20261223094000_catalog_2026.sql`.
3. Add `SUPABASE_SERVICE_ROLE_KEY` in Vercel, then deploy the shop.
4. When the new site is live: `20261223095000_close_public_catalog.sql`.
5. Deploy the panel and add the first admin (see its README).

`20261223090000_baseline.sql` describes the database as it already is. Use it for local copies only,
never on production.
