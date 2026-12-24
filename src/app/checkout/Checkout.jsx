"use client";
import { BsCart3 } from "react-icons/bs";
import { FiShoppingBag } from "react-icons/fi";
import Button from "@/src/components/Button";
import { useCart } from "@/src/components/cart/cartStore";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";

const panel =
  "rounded-2xl border border-gray-700 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] p-5 shadow-2xl shadow-gray-100/15 sm:p-6";

export default function Checkout({ prices }) {
  const items = useCart();

  if (items.length === 0) {
    return (
      <div className={`${panel} mx-auto max-w-lg py-12 text-center`}>
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30">
          <BsCart3 className="text-3xl" />
        </div>
        <h2 className="mb-3 text-2xl font-semibold">سبد خرید خالی است</h2>
        <p className="mb-8 text-gray-300">برای شروع خرید به صفحه محصولات بروید</p>
        <Button href="/products">مشاهده محصولات</Button>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-3">
      <section className={`${panel} lg:col-span-2`}>
        <h2 className="mb-6 flex items-center gap-4 text-2xl font-bold">
          محصولات سبد خرید
          <FiShoppingBag aria-hidden className="text-blue-400" />
        </h2>
        <ul className="space-y-6">
          {items.map((item) => (
            <CartItem key={item.id} item={item} prices={prices} />
          ))}
        </ul>
      </section>
      <aside className={`${panel} lg:sticky lg:top-28`}>
        <OrderSummary items={items} prices={prices} />
      </aside>
    </div>
  );
}
