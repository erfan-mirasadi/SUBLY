"use server";
import { redirect } from "next/navigation";
import db from "@/src/lib/db";
import { toLatinDigits } from "@/src/lib/orders";

const CONTACT_RULES = {
  telegram: /^(@?[a-zA-Z][a-zA-Z0-9_]{4,31}|\+?\d{10,15})$/,
  whatsapp: /^\+?\d{10,15}$/,
  phone: /^\+?\d{10,15}$/,
};

const ERRORS = {
  INVALID_ITEMS: "سبد خرید معتبر نیست. محصول را دوباره انتخاب کنید.",
  NOT_SELLABLE: "یکی از محصولات دیگر قابل سفارش نیست. آن را از سبد حذف کنید.",
  PRICE_CHANGED: "قیمت با نرخ جدید ارز به‌روز شده است. مبلغ جدید را ببینید و دوباره تایید کنید.",
  TOO_MANY_ORDERS: "تعداد سفارش‌های شما در یک ساعت گذشته زیاد است. کمی بعد دوباره تلاش کنید.",
};

export async function placeOrder(_previous, formData) {
  const text = (name) => String(formData.get(name) ?? "").trim();
  const values = {
    name: text("name"),
    channel: text("channel"),
    contact: text("contact"),
    note: text("note"),
  };
  const fail = (error) => ({ error, values });

  // Hidden from people, filled in by bots.
  if (text("website")) return fail("سفارش ثبت نشد.");

  const contact = toLatinDigits(values.contact).replace(/[\s()-]/g, "");
  if (values.name.length < 2 || values.name.length > 80) return fail("نام خود را وارد کنید.");
  if (!CONTACT_RULES[values.channel]?.test(contact)) {
    return fail("شماره تماس یا شناسه تلگرام درست نیست.");
  }
  if (values.note.length > 500) return fail("توضیحات حداکثر ۵۰۰ نویسه است.");

  const { data: code, error } = await db.rpc("create_order", {
    p_plan_ids: formData.getAll("plan").map(Number),
    p_expected_total: Number(formData.get("total")),
    p_name: values.name,
    p_contact_channel: values.channel,
    p_contact: contact,
    p_note: values.note || null,
  });
  if (error) {
    if (!ERRORS[error.message]) console.error("Order failed:", error.message);
    return fail(ERRORS[error.message] ?? "سفارش ثبت نشد. دوباره تلاش کنید یا به پشتیبانی پیام بدهید.");
  }

  redirect(`/order/${code}?new=1`);
}
