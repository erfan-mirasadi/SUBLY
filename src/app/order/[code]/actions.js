"use server";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import db from "@/src/lib/db";
import { getOrder, getPaymentInstructions } from "@/src/lib/orders";

const FILE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};
const MAX_FILE_SIZE = 4 * 1024 * 1024;

export async function submitReceipt(code, _previous, formData) {
  const [order, instructions] = await Promise.all([getOrder(code), getPaymentInstructions()]);
  if (!instructions || order?.status !== "awaiting_payment" || order.payment_status === "paid") {
    return { error: "این سفارش در حال حاضر منتظر پرداخت نیست." };
  }

  const reference = String(formData.get("reference") ?? "").trim().slice(0, 100);
  const file = formData.get("receipt");
  const hasFile = file instanceof File && file.size > 0;
  if (!reference && !hasFile) return { error: "شماره پیگیری یا تصویر رسید را وارد کنید." };
  if (hasFile && (!FILE_TYPES[file.type] || file.size > MAX_FILE_SIZE)) {
    return { error: "فایل باید تصویر یا PDF و حداکثر ۴ مگابایت باشد." };
  }

  const changes = {
    payment_status: "receipt_submitted",
    receipt_submitted_at: new Date().toISOString(),
    receipt_reference: reference || null,
  };
  if (hasFile) {
    changes.receipt_path = `${code}/${randomUUID()}.${FILE_TYPES[file.type]}`;
    const { error } = await db.storage
      .from("receipts")
      .upload(changes.receipt_path, file, { contentType: file.type });
    if (error) return { error: "فایل ارسال نشد. دوباره تلاش کنید." };
  }

  const { error } = await db.from("order").update(changes).eq("id", order.id);
  if (error) return { error: "رسید ثبت نشد. دوباره تلاش کنید." };

  revalidatePath(`/order/${code}`);
  return {};
}
