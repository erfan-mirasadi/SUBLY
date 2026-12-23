import Section from "@/src/components/section/Section";
import { getSellablePrices } from "@/src/lib/catalog";
import { refreshRatesIfStale } from "@/src/lib/rates";
import CheckoutForm from "./CheckoutForm";

export const metadata = { title: "ثبت سفارش", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  await refreshRatesIfStale();
  const prices = await getSellablePrices();

  return (
    <Section className="overflow-hidden" customPaddings>
      <div className="mx-auto max-w-5xl px-5 py-10 font-vazirmatn md:px-10">
        <h1 className="mb-8 text-3xl font-extrabold">ثبت سفارش</h1>
        <CheckoutForm prices={prices} />
      </div>
    </Section>
  );
}
