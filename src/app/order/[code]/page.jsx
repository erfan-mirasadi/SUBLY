import { notFound } from "next/navigation";
import ContactLinks from "@/src/components/ContactLinks";
import Section from "@/src/components/section/Section";
import { formatDate, formatToman } from "@/src/lib/format";
import { getOrder, getPaymentInstructions } from "@/src/lib/orders";
import OrderPlaced from "./OrderPlaced";
import ReceiptForm from "./ReceiptForm";

export const metadata = { title: "وضعیت سفارش", robots: { index: false }, referrer: "no-referrer" };

export const dynamic = "force-dynamic";

const STATUS = {
  pending: ["در انتظار بررسی", "شرایط حساب شما را بررسی می‌کنیم و از راه ارتباطی که وارد کردید خبر می‌دهیم."],
  awaiting_payment: ["آماده پرداخت", "سفارش تایید شد و می‌توانید مبلغ را پرداخت کنید."],
  processing: ["در حال انجام", "پرداخت تایید شد و در حال انجام سفارش شما هستیم."],
  completed: ["انجام شد", "اشتراک شما فعال شده است."],
  canceled: ["لغو شد", "این سفارش لغو شده است. اگر سوالی دارید پیام بدهید."],
};

export default async function OrderPage({ params, searchParams }) {
  const { code } = await params;
  const order = await getOrder(code);
  if (!order) notFound();

  const isPayable = order.status === "awaiting_payment" && order.payment_status !== "paid";
  const instructions = isPayable && (await getPaymentInstructions());
  const [title, description] = STATUS[order.status] ?? STATUS.pending;

  return (
    <Section className="overflow-hidden" customPaddings>
      <div className="mx-auto max-w-2xl px-5 py-10 font-vazirmatn">
        {(await searchParams).new && <OrderPlaced code={code} />}
        <div className="rounded-2xl border border-white/10 p-6 md:p-8">
          <h1 className="text-sm text-[#ADA8C3]">
            کد پیگیری
            <span dir="ltr" className="mt-1 block text-right text-2xl font-bold text-white select-all">
              {order.code}
            </span>
          </h1>
          <div className="my-6 rounded-xl bg-white/5 p-4">
            <p className="mb-1 font-bold">{title}</p>
            <p className="text-sm leading-7 text-[#ADA8C3]">{description}</p>
          </div>

          <ul className="divide-y divide-white/10 text-sm">
            {order.order_items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4 py-3">
                <span>{item.label}</span>
                <span className="shrink-0">{formatToman(item.total_price)}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-white/10 pt-4 font-bold">
            <span>مبلغ کل</span>
            <span>{formatToman(order.total_price)}</span>
          </p>
          <p className="mt-2 text-xs text-[#ADA8C3]">
            ثبت‌شده در {formatDate(order.created_at)}. این مبلغ برای همین سفارش ثابت می‌ماند.
          </p>

          {instructions && (
            <section className="mt-8">
              <h2 className="mb-3 text-lg font-bold">راهنمای پرداخت</h2>
              <p className="rounded-xl border border-white/10 p-4 leading-8 whitespace-pre-line">
                {instructions}
              </p>
              {order.payment_status === "receipt_submitted" ? (
                <p role="status" className="mt-6 rounded-xl bg-green-500/10 p-4 text-sm text-green-200">
                  رسید شما در {formatDate(order.receipt_submitted_at)} دریافت شد و در حال بررسی است.
                </p>
              ) : (
                <ReceiptForm code={code} />
              )}
            </section>
          )}
        </div>
        <div className="mt-6">
          <ContactLinks slug="general" message={`سلام، درباره سفارش ${order.code} سوال دارم.`} />
        </div>
      </div>
    </Section>
  );
}
