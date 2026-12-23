import TelegramButton from "@/src/components/TelegramButton";
import Section from "@/src/components/section/Section";
import { SITE_URL } from "@/src/lib/site";
import PlanPicker from "./PlanPicker";
import StyleLines from "./StyleLines";

export default function PriceSection({ product }) {
  return (
    <Section className="overflow-hidden" id="pricing">
      <div className="relative z-2 mx-auto max-w-[77.5rem] px-5 font-vazirmatn md:px-10 lg:px-15 xl:max-w-[87.5rem]">
        {product.plans.length > 0 ? (
          <div className="relative">
            <PlanPicker product={product} />
            <StyleLines />
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 p-6 text-center">
            <h2 className="mb-2 text-xl font-bold">استعلام قیمت</h2>
            <p className="mb-5 text-sm leading-7 text-[#ADA8C3]">
              قیمت رسمی این سرویس هنوز تایید نشده است. برای اطلاع از امکان خرید پیام بدهید.
            </p>
            <TelegramButton
              slug={product.slug}
              message={`سلام، درباره خرید ${product.name} سوال دارم.\n${SITE_URL}/products/${product.slug}`}
            >
              استعلام در تلگرام
            </TelegramButton>
          </div>
        )}
      </div>
    </Section>
  );
}
