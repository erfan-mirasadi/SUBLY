"use client";
import { useActionState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/src/components/Button";
import { removeFromCart, useCart } from "@/src/components/cart/cartStore";
import { formatPeriod, formatToman } from "@/src/lib/format";
import { placeOrder } from "./actions";

const field =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/40";

export default function CheckoutForm({ prices }) {
  const router = useRouter();
  const items = useCart();
  const [{ error, values }, submit, isPending] = useActionState(
    async (previous, formData) => {
      const result = await placeOrder(previous, formData);
      // A rejected order is usually a stale price, so the page fetches the current ones.
      router.refresh();
      return result;
    },
    { values: {} }
  );

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-sm py-16 text-center">
        <p className="mb-6 text-lg">سبد خرید شما خالی است.</p>
        <Button href="/products">مشاهده محصولات</Button>
      </div>
    );
  }

  const isOrderable = items.every((item) => prices[item.id]);
  const total = items.reduce((sum, item) => sum + (prices[item.id] ?? 0), 0);

  return (
    <form action={submit} className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-5 rounded-2xl border border-white/10 p-6">
        <label className="flex flex-col gap-2">
          <span>نام</span>
          <input
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            defaultValue={values.name}
            className={field}
          />
        </label>
        <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
          <label className="flex flex-col gap-2">
            <span>راه ارتباطی</span>
            <select
              key={values.channel}
              name="channel"
              defaultValue={values.channel}
              className={`${field} bg-[#15131D]`}
            >
              <option value="telegram">تلگرام</option>
              <option value="whatsapp">واتساپ</option>
              <option value="phone">تماس تلفنی</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span>شماره یا شناسه تلگرام</span>
            <input
              name="contact"
              required
              dir="ltr"
              maxLength={40}
              autoComplete="tel"
              placeholder="0912… / @username"
              defaultValue={values.contact}
              className={field}
            />
          </label>
        </div>
        <label className="flex flex-col gap-2">
          <span>توضیحات (اختیاری)</span>
          <textarea
            name="note"
            rows={4}
            maxLength={500}
            placeholder="مثلا کشور حساب فعلی شما"
            defaultValue={values.note}
            className={field}
          />
          <span className="block text-xs text-amber-200/80">
            رمز عبور یا کد ورود حسابتان را اینجا ننویسید.
          </span>
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      </div>

      <aside className="rounded-2xl border border-white/10 bg-[#15131D]/60 p-6">
        <h2 className="mb-4 text-lg font-bold">خلاصه سفارش</h2>
        <ul className="divide-y divide-white/10">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <input type="hidden" name="plan" value={item.id} />
              <Image
                src={item.image}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-medium">{item.name}</p>
                <p className="text-xs text-[#ADA8C3]">
                  {item.model}، {formatPeriod(item.months)}
                </p>
                <p className={prices[item.id] ? "mt-1" : "mt-1 text-red-300"}>
                  {prices[item.id] ? formatToman(prices[item.id]) : "دیگر قابل سفارش نیست"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="cursor-pointer text-xs text-red-300 hover:text-red-200"
              >
                حذف
              </button>
            </li>
          ))}
        </ul>
        <input type="hidden" name="total" value={total} />
        <p className="my-5 flex items-center justify-between border-t border-white/10 pt-5 font-bold">
          <span>مبلغ کل</span>
          <span>{formatToman(total)}</span>
        </p>
        {error && (
          <p role="alert" className="mb-4 rounded-xl bg-red-500/10 p-3 text-sm leading-6 text-red-200">
            {error}
          </p>
        )}
        <Button loading={isPending} disabled={!isOrderable}>
          ثبت سفارش
        </Button>
        <p className="mt-4 text-xs leading-6 text-[#ADA8C3]">
          الان پرداختی انجام نمی‌شود. ابتدا شرایط حساب شما را بررسی می‌کنیم و بعد راهنمای پرداخت را در صفحه
          سفارش می‌بینید.
        </p>
      </aside>
    </form>
  );
}
