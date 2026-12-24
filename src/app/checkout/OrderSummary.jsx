import { FiCreditCard } from "react-icons/fi";
import TelegramButton from "@/src/components/TelegramButton";
import { cartDiscount, cartMessage, cartTotal, priceLabel } from "@/src/lib/cartSummary";
import { formatNumber, formatToman } from "@/src/lib/format";

export default function OrderSummary({ items, prices }) {
  const count = items.reduce((sum, { quantity }) => sum + quantity, 0);
  const total = cartTotal(items, prices);
  const amount = total.price ?? total.estimate;
  const discount = amount && cartDiscount(items, prices);

  return (
    <>
      <h2 className="mb-6 flex items-center gap-4 text-2xl font-bold">
        خلاصه سفارش
        <FiCreditCard aria-hidden className="text-green-400" />
      </h2>
      <dl className="mb-6">
        <div className="flex items-center justify-between border-b border-gray-600 py-3">
          <dt className="text-gray-400">تعداد</dt>
          <dd>{formatNumber(count)} اشتراک</dd>
        </div>
        {discount > 0 && (
          <>
            <div className="flex items-center justify-between border-b border-gray-600 py-3">
              <dt className="text-gray-400">قیمت کل</dt>
              <dd>{formatToman(amount + discount)}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-gray-600 py-3">
              <dt className="text-gray-400">تخفیف</dt>
              <dd className="text-red-400">{formatToman(discount)}</dd>
            </div>
          </>
        )}
        <div className="mt-4 rounded-lg bg-gradient-to-r from-green-900/30 to-blue-900/30 p-4">
          <dt className="mb-1 text-sm text-gray-300">جمع سفارش</dt>
          <dd className="text-xl font-bold text-green-400">{priceLabel(total)}</dd>
        </div>
      </dl>
      <TelegramButton slug="general" message={cartMessage(items, prices)}>
        استعلام قیمت در تلگرام
      </TelegramButton>
      <p className="mt-4 text-center text-xs leading-6 text-gray-400">
        فهرست سفارش در پیام تلگرام آماده است. مبلغ نهایی و راه پرداخت را همان‌جا به شما می‌گوییم و الان
        پولی کم نمی‌شود.
      </p>
    </>
  );
}
