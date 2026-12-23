import "server-only";
import { createClient } from "@supabase/supabase-js";

// Bypasses row level security, so it must never be imported from a Client Component.
const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: { persistSession: false, autoRefreshToken: false },
    // Next.js would otherwise reuse answers for as long as the page lives, order status included.
    global: { fetch: (url, options) => fetch(url, { ...options, cache: "no-store" }) },
  }
);

export default db;
