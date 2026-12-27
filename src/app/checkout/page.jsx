import Breadcrumbs from "@/src/components/Breadcrumbs";
import Section from "@/src/components/section/Section";
import Heading from "@/src/components/ui/Heading";
import { getPlanPrices } from "@/src/lib/catalog";
import Checkout from "./Checkout";

export const dynamic = "force-dynamic";

export const metadata = { title: "تسویه حساب", robots: { index: false } };

export default async function CheckoutPage() {
  return (
    <Section className="overflow-clip" customPaddings>
      <Breadcrumbs items={[{ title: "تسویه حساب", url: "/checkout" }]} />
      <div className="mx-auto max-w-[77.5rem] px-5 font-vazirmatn md:px-10 lg:px-15">
        <Heading as="h1" title="تسویه حساب" text="بررسی نهایی سفارش شما" />
        <Checkout prices={await getPlanPrices()} />
      </div>
    </Section>
  );
}
