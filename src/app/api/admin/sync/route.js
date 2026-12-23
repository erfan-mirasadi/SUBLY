import { revalidateTag } from "next/cache";
import db from "@/src/lib/db";
import { CATALOG_TAG } from "@/src/lib/catalog";
import { refreshRates } from "@/src/lib/rates";

// The admin panel lives on another origin. Access depends on the bearer token alone, never on
// cookies, so any origin may ask.
const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "POST",
};

async function isAdmin(request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token) return false;
  const { data } = await db.auth.getUser(token);
  if (!data.user) return false;
  const { data: admin } = await db
    .from("admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  return Boolean(admin);
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers });
}

export async function POST(request) {
  if (!(await isAdmin(request))) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  }

  const { rates: shouldRefreshRates } = await request.json();
  const rates = shouldRefreshRates ? await refreshRates() : null;
  revalidateTag(CATALOG_TAG);
  return Response.json({ rates }, { headers });
}
