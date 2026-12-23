import { FaCheckCircle } from "react-icons/fa";
import { toast } from "sonner";
import Button from "@/src/components/Button";
import ContactLinks from "@/src/components/ContactLinks";
import { addToCart, useCart } from "@/src/components/cart/cartStore";
import { countInterest } from "@/src/lib/interest";
import { formatDate, formatNumber, formatOfficialPrice, formatPeriod } from "@/src/lib/format";

const titleColors = [
  "text-[#ffd294]",
  "text-[#ff7a86]",
  "text-[#9db8d8]",
  "text-[#f2799b]",
  "text-[#dffaff]",
];

export default function PlanCard({ plan, product, index, hidden }) {
  const isInCart = useCart().some(({ id }) => id === plan.id);

  const handleAdd = () => {
    addToCart({
      id: plan.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      model: plan.model,
      months: plan.months,
    });
    countInterest("order_start", product.slug);
    toast.success("به سبد خرید اضافه شد");
  };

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
                {formatOfficialPrice(official)}
              </a>
            </dd>
          ))}
        </dl>
      )}

      <div className="my-5">
        {plan.price ? (
          <Button
            {...(isInCart ? { href: "/checkout" } : { type: "button", onClick: handleAdd })}
          >
            {isInCart ? "ثبت سفارش" : "افزودن به سبد"}
          </Button>
        ) : (
          <ContactLinks
            slug={product.slug}
            message={`سلام، درباره خرید ${product.name}، پلن ${plan.model} (${formatPeriod(plan.months)}) سوال دارم.`}
          />
        )}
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
