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
| `SUPABASE_SERVICE_ROLE_KEY` | Secret key (`sb_secret_…`). Only the server reads it; the browser never talks to Supabase |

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

For now every purchase is settled on Telegram. Plans go into a cart kept in the visitor's browser, and
`/checkout` opens the chat with the whole list, quantities and prices already written. Nothing is stored
or charged on the site, and there are no customer accounts.

The full order flow is kept but switched off. Next.js ignores folders that start with an underscore, so
its pages and server actions are not part of the build. To bring it back:

1. Replace `src/app/checkout` with `src/app/_checkout`, and rename `src/app/_order` to `order`.
2. Remove `/order` from the redirects in `next.config.mjs`, and put `Toaster` from `sonner` in the layout.
3. Teach `create_order` about quantities; it sells one of each plan.

Its steps: order → review by an admin → payment instructions → receipt → payment confirmed → activation → done.
Customer passwords are never asked for or stored.

## Releasing the 2026 version

The steps, the way back and the staging setup are in [`supabase/RELEASE.md`](supabase/RELEASE.md).

## Pictures

Next.js does not resize pictures here, because Vercel's free quota for it runs out. Files in `public/`
are WebP copies up to 1200 pixels wide, and the admin panel shrinks every new upload the same way.
