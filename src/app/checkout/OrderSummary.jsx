import TelegramButton from "@/src/components/TelegramButton";
import AnimatedPrice from "@/src/components/ui/AnimatedPrice";
import { cartDiscount, cartMessage, cartTotal } from "@/src/lib/cartSummary";
import { formatNumber, formatToman } from "@/src/lib/format";

export default function OrderSummary({ items, prices }) {
  const count = items.reduce((sum, { quantity }) => sum + quantity, 0);
  const total = cartTotal(items, prices);
  const amount = total.price ?? total.estimate;
  const discount = amount && cartDiscount(items, prices);
  const rows = [
    ["تعداد", `${formatNumber(count)} اشتراک`],
    ...(discount > 0
      ? [
          ["قیمت کل", formatToman(amount + discount)],
          ["تخفیف", formatToman(discount)],
        ]
      : []),
  ];

  return (
    <>
      <h2 className="mb-5 text-xl font-bold">خلاصه سفارش</h2>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between py-2 text-sm">
            <dt className="text-[#ADA8C3]">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div className="mt-4 mb-8 border-t border-white/10 pt-8 text-center">
          <dt className="text-sm text-[#ADA8C3]">جمع سفارش{total.estimate && "، حدود"}</dt>
          <dd className="mt-3">
            {amount ? (
              <>
                <span className="block text-4xl leading-none font-bold sm:text-5xl lg:text-4xl">
                  <AnimatedPrice value={amount} />
                </span>
                <span className="mt-3 block text-[#ADA8C3]">تومان</span>
              </>
            ) : (
              <span className="text-2xl font-bold">نیاز به استعلام</span>
            )}
          </dd>
        </div>
      </dl>
      <TelegramButton slug="general" message={cartMessage(items, prices)}>
        استعلام قیمت در تلگرام
      </TelegramButton>
      <p className="mt-4 text-center text-xs leading-6 text-[#ADA8C3]">
        فهرست سفارش در پیام تلگرام آماده است. مبلغ نهایی و راه پرداخت را همان‌جا به شما می‌گوییم و الان
        پولی کم نمی‌شود.
      </p>
    </>
  );
}
