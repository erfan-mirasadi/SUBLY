# Rolling back

Run a file in the Supabase SQL editor, newest migration first. Take a backup before any of them.

| File | What it undoes | What you lose |
| --- | --- | --- |
| `20261223095000_close_public_catalog.sql` | Lets the public key read the catalog again | Nothing |
| `20261223094000_catalog_2026.sql` | Hides the 2026 plans | Nothing. Plans are hidden, not deleted, because orders may point at them. The old copy comes back from your backup |
| `20261223092000_pricing_and_orders.sql` | Removes the pricing engine and the order columns | Prices, settings, order codes, contacts and receipts saved since the release |
| `20261223091000_lock_down_access.sql` | Restores the old access policies | **Reopens the leak**: anyone could read customers, orders and saved passwords again. Use it only for a few minutes, if at all |
