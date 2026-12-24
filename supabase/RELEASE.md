# Release plan

Nothing here runs until the owner approves it. The database changes come in two halves around the
deploy, so the shop never goes offline: the first half is invisible to the old site, the second half
is only used by the new one.

## Before

1. Save a fresh copy of the database (Supabase → Database → Backups, or export every table).
2. In Vercel, replace the **Production** value of `SUPABASE_SERVICE_ROLE_KEY` with a new secret key
   (`sb_secret_…`, Supabase → Settings → API Keys). Supabase retires the old `eyJ…` keys in early 2027.
   The live version does not read this variable, so nothing changes for visitors.
3. Note the current production deployment in Vercel. It is the one to go back to.

## Release

| Step | What happens to visitors |
| --- | --- |
| 1. Run `092_pricing_and_orders` in the SQL editor | Nothing. The old site keeps working |
| 2. Merge into `main` and wait for Vercel | The new site replaces the old one in a single switch. If the build fails, the old site stays |
| 3. Run `094_catalog_2026`, then store the current TGJU rates | For up to five minutes some pages still show old text and no plans, with the Telegram button working |
| 4. Open the pages below and check them | Nothing |
| 5. Run `095_close_public_catalog` | Nothing. The old site can no longer read the catalog |

Choose **Run without RLS** when the editor asks: the files switch row level security on themselves.

Check: `/`, `/products`, two product pages, a category page, `/support`, `/sitemap.xml`. Prices or
«استعلام قیمت» are shown, pictures load, and the checkout's Telegram button opens the right chat and message.

`091_lock_down_access` is already on production. `090_baseline` and `staging_seed.sql` never go there.
The admin panel is a separate deploy with its own steps, and every plan stays an inquiry until it is
opened for sale there.

## Going back

Run these in order and stop as soon as the problem is gone. Steps 2 to 4 only matter if the old site
has to return.

1. `rollback/095_close_public_catalog`, otherwise the old site has no products to show.
2. Vercel → Deployments → the deployment noted earlier → **Instant Rollback**.
3. `rollback/094_catalog_2026`: every product, description, picture, plan and category returns to the
   state it had before the release. 094 saved a full copy of them in the `private` schema.
4. `rollback/092_pricing_and_orders`: also restores the old exchange rates.

Leave 091 in place: undoing it reopens customer data to the public. After an Instant Rollback, Vercel
stops publishing `main` by itself until the rollback is undone from the same page.

The old site needs the old `eyJ…` public key, so going back only works while Supabase still accepts it.

## Rehearsal

`supabase/tests/rollback_test.sh` applies 092 and 094 to a local database, edits the catalog, rolls
back and compares every row and column with the start. On 2026-12-24 the live version and the new one
were also run side by side against the same database through every step above, in both directions.
All pages answered at each step, and the data the old site reads came back byte for byte.

## Staging

Previews of `revival/production-mvp` use the free Supabase project `sably-staging`, through Vercel
variables that exist for that branch only. It holds the public catalog and no customer data. To
rebuild it in an empty project, run 090, `staging_seed.sql`, 091, 092, 094 and 095.
