import { redirect } from "next/navigation";
import Button from "@/src/components/Button";
import Section from "@/src/components/section/Section";
import { normalizeOrderCode } from "@/src/lib/orders";

export const metadata = {
  title: "پیگیری سفارش",
  description: "وضعیت سفارش خود را با کد پیگیری سابلی ببینید.",
  alternates: { canonical: "/order" },
};

async function findOrder(formData) {
  "use server";
  redirect(`/order/${encodeURIComponent(normalizeOrderCode(formData.get("code")))}`);
}

export default function OrderLookupPage() {
  return (
    <Section className="overflow-hidden" customPaddings>
      <form action={findOrder} className="mx-auto max-w-md space-y-5 px-5 py-20 font-vazirmatn">
        <h1 className="text-3xl font-extrabold">پیگیری سفارش</h1>
        <label className="flex flex-col gap-2">
          <span className="text-[#ADA8C3]">کد پیگیری که هنگام ثبت سفارش دریافت کردید</span>
          <input
            name="code"
            required
            dir="ltr"
            autoComplete="off"
            maxLength={20}
            placeholder="SB-XXXXXXXXXXXX"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base uppercase placeholder:text-white/40"
          />
        </label>
        <Button>مشاهده وضعیت</Button>
      </form>
    </Section>
  );
}
