import { FaCheckCircle } from "react-icons/fa";
import TelegramButton from "@/src/components/TelegramButton";
import { formatDate, formatNumber, formatOfficialPrice, formatPeriod } from "@/src/lib/format";
import { purchaseMessage } from "@/src/lib/purchaseMessage";

const titleColors = [
  "text-[#ffd294]",
  "text-[#ff7a86]",
  "text-[#9db8d8]",
  "text-[#f2799b]",
  "text-[#dffaff]",
];

export default function PlanCard({ plan, product, index, hidden }) {
  return (
    <article
      hidden={hidden}
      className="flex w-full flex-col rounded-2xl border border-white/13 bg-[#0E0C15]/80 p-5 transition duration-300 ease-in-out not-hover:shadow-none hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-100/10 sm:w-72 [&[hidden]]:hidden"
    >
      <h2 dir="auto" className={`text-right text-2xl font-extrabold ${titleColors[index % titleColors.length]}`}>
        {plan.model}
      </h2>
      <p className="my-3 text-sm leading-6 text-[#ADA8C3]">{plan.description}</p>

      <div className="flex min-h-32 flex-col items-center justify-center text-center">
        {plan.price || plan.estimate ? (
          <>
            <p className="text-3xl font-bold">
              {plan.estimate && <span className="text-sm font-normal">حدود </span>}
              {formatNumber(plan.price ?? plan.estimate)}
            </p>
            <p className="mt-2 text-sm text-[#ADA8C3]">تومان، {formatPeriod(plan.months)}</p>
            {plan.needsTurkishAccount && (
              <p className="mt-1 text-xs text-[#C4B5FD]">فقط برای حساب ثبت‌شده در ترکیه</p>
            )}
            {plan.estimate && (
              <p className="mt-1 text-xs text-[#C4B5FD]">قیمت نهایی پس از استعلام</p>
            )}
          </>
        ) : (
          <p className="text-2xl font-bold">
            {plan.status === "unavailable" ? "موقتا ناموجود" : "استعلام قیمت"}
          </p>
        )}
      </div>

      {plan.officialPrices.length > 0 && (
        <dl className="border-t border-white/10 pt-3 text-xs leading-6 text-[#ADA8C3]">
          <dt>قیمت سایت رسمی، بررسی‌شده در {formatDate(plan.officialPrices[0].verifiedAt)}</dt>
          {plan.officialPrices.map((official) => (
            <dd key={official.currency}>
              <a
                href={official.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline underline-offset-4 hover:text-white"
              >
                {formatOfficialPrice(official.price, official.currency)}
              </a>
              {official.includesTax && "، با احتساب مالیات"}
              {official.taxPct > 0 && (
                <span className="block">
                  + {formatNumber(official.taxPct)}٪ مالیات (
                  {formatOfficialPrice((official.price * official.taxPct) / 100, official.currency)})،
                  جمع{" "}
                  {formatOfficialPrice((official.price * (100 + official.taxPct)) / 100, official.currency)}
                </span>
              )}
            </dd>
          ))}
        </dl>
      )}

      <div className="my-5">
        <TelegramButton slug={product.slug} message={purchaseMessage(product, plan)}>
          {plan.price ? "خرید در تلگرام" : "استعلام در تلگرام"}
        </TelegramButton>
      </div>

      <ul className="space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm leading-6 text-[#ADA8C3]">
            <FaCheckCircle aria-hidden className="mt-1 h-4 w-4 shrink-0 text-purple-400" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
