import { useState } from "react";
import CountUp from "react-countup";
import { FaCheckCircle } from "react-icons/fa";
import AddToCartButton from "@/src/components/cart/AddToCartButton";
import {
  formatDate,
  formatNumber,
  formatOfficialPrice,
  formatPeriod,
  formatToman,
} from "@/src/lib/format";

const titleColors = [
  "text-[#ffd294]",
  "text-[#ff7a86]",
  "text-[#9db8d8]",
  "text-[#f2799b]",
  "text-[#dffaff]",
];

export default function PlanCard({ plan, product, index }) {
  const price = plan.price ?? plan.estimate;
  // CountUp only animates while its start stays the same; preserveValue then counts from the last price.
  const [firstPrice] = useState(price);

  return (
    <article
      className="flex w-full flex-col rounded-2xl border border-white/13 bg-[#0E0C15]/80 p-5 transition duration-300 ease-in-out not-hover:shadow-none hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-100/10 sm:w-72 xl:w-77"
    >
      <h2 dir="auto" className={`text-right text-2xl font-extrabold ${titleColors[index % titleColors.length]}`}>
        {plan.model}
      </h2>
      <p className="my-3 text-sm leading-6 text-[#ADA8C3]">{plan.description}</p>

      <div className="@container flex min-h-44 flex-col items-center justify-center text-center">
        {price ? (
          <>
            {plan.oldPrice && (
              <s className="mb-2 text-sm text-gray-400 md:text-xl">{formatToman(plan.oldPrice)}</s>
            )}
            {plan.estimate && <p className="mb-2 text-sm text-gray-400">حدود</p>}
            <p className="text-[min(4.5rem,17cqw)] leading-none font-bold">
              <CountUp
                start={firstPrice}
                end={price}
                duration={1}
                useEasing={false}
                preserveValue
                formattingFn={formatNumber}
              />
            </p>
            <p className="mt-2 rounded-md bg-gradient-to-r from-purple-900/5 via-blue-900/5 p-2 text-base text-gray-400 shadow-xl shadow-gray-700/10 md:text-[1.2rem]">
              تومان، {formatPeriod(plan.months)}
            </p>
          </>
        ) : plan.status === "unavailable" ? (
          <>
            <p className="text-[1.8rem] leading-none font-bold text-red-400 md:text-[2.5rem]">ناموجود</p>
            <p className="mt-2 text-sm text-gray-400">موقتاً در دسترس نیست</p>
          </>
        ) : (
          <p className="text-2xl font-bold">استعلام قیمت</p>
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
        <AddToCartButton product={product} plan={plan} />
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
