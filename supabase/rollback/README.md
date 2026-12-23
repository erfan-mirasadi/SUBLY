# Rolling back

Run a file in the Supabase SQL editor, newest migration first. Take a backup before any of them.
The full order of steps, including Vercel, is in [`../RELEASE.md`](../RELEASE.md).

| File | What it undoes | What you lose |
| --- | --- | --- |
| `20261223095000_close_public_catalog.sql` | Lets the public key read the catalog again | Nothing |
| `20261223094000_catalog_2026.sql` | Restores every product, plan, category and company as it was before the 2026 catalog | Catalog changes made in the admin panel since the release. A new plan that was ordered stays, hidden |
| `20261223092000_pricing_and_orders.sql` | Removes the pricing engine and the order columns, and restores the old exchange rates. Run it after 094 | Prices, settings, order codes, contacts and receipts saved since the release |
| `20261223091000_lock_down_access.sql` | Restores the old access policies | **Reopens the leak**: anyone could read customers, orders and saved passwords again. Use it only for a few minutes, if at all |
