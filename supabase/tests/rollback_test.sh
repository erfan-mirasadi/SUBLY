#!/bin/bash
# Proves the rollbacks on the local database: applies 092 and 094, edits the catalog the way an
# admin would, rolls both back, and compares every row and column with the starting point.
# Needs a local database that stands at migration 091 with a copy of the catalog in it.
set -euo pipefail
cd "$(dirname "$0")/.."

database=${1:-supabase_db_sub-ly}
work=$(mktemp -d)
sql() { docker exec -i "$database" psql -U postgres -qAt -v ON_ERROR_STOP=1 "$@"; }
snapshot() {
  docker exec "$database" pg_dump -U postgres --schema=public --schema=private --schema-only --no-comments |
    grep -v '^\\' > "$work/$1.schema"
  for table in category company product product_entry product_plans currencies order order_items; do
    sql -c "select '$table', to_jsonb(t) from public.\"$table\" t order by id"
  done > "$work/$1.rows"
}

snapshot before
{ echo 'begin;'; cat migrations/20261223092000_pricing_and_orders.sql; echo 'commit;'; } | sql
{ echo 'begin;'; cat migrations/20261223094000_catalog_2026.sql; echo 'commit;'; } | sql

sql <<'SQL'
update public.currencies set price = 289500, quoted_at = now();
update public.product set explanation = 'edited', caption = null where id in (9, 26);
update public.product_plans set status = 'available', is_available = false, price = 1;
update public.category set title = 'edited';
delete from public.product_entry where id = (select min(id) from public.product_entry);
SQL

sql < rollback/20261223094000_catalog_2026.sql
sql < rollback/20261223092000_pricing_and_orders.sql
snapshot after

diff "$work/before.schema" "$work/after.schema"
diff "$work/before.rows" "$work/after.rows"
echo "Rolled back cleanly: $(wc -l < "$work/after.rows" | tr -d ' ') rows and the schema match."
