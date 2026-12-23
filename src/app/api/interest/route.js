import db from "@/src/lib/db";
import { getProduct } from "@/src/lib/catalog";

const EVENTS = ["plan_select", "telegram_click", "whatsapp_click", "order_start"];

export async function POST(request) {
  const { event, slug } = await request.json().catch(() => ({}));
  const isKnown = EVENTS.includes(event) && (slug === "general" || (await getProduct(slug)));
  if (!isKnown) return new Response(null, { status: 400 });

  await db.rpc("count_interest", { p_event: event, p_slug: slug });
  return new Response(null, { status: 204 });
}
