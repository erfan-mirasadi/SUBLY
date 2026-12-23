import "server-only";
import db from "./db";

export const ORDER_CODE = /^SB-[0-9A-F]{12}$/;

const digits = "۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩";
export const toLatinDigits = (text) =>
  text.replace(/[۰-۹٠-٩]/g, (digit) => digits.indexOf(digit) % 10);

export const normalizeOrderCode = (text) => {
  const code = toLatinDigits(String(text ?? "")).trim().toUpperCase();
  return code.startsWith("SB-") ? code : `SB-${code}`;
};

// The code is the only key to an order, so contact details are never returned with it.
export async function getOrder(code) {
  if (!ORDER_CODE.test(code)) return null;
  const { data, error } = await db
    .from("order")
    .select(
      "id, code, created_at, status, payment_status, total_price, receipt_submitted_at, order_items(id, label, total_price)"
    )
    .eq("code", code)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function getPaymentInstructions() {
  const { data, error } = await db
    .from("pricing_settings")
    .select("payment_enabled, payment_instructions")
    .single();
  if (error) throw new Error(error.message);
  return data.payment_enabled ? data.payment_instructions : null;
}
