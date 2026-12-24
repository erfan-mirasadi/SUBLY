"use client";
import { BsCart3 } from "react-icons/bs";
import Button from "@/src/components/Button";
import { useCart } from "@/src/components/cart/cartStore";
import Gradient from "@/src/components/ui/Gradient";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";

export default function Checkout({ prices }) {
  const items = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-white/10 p-8 text-center sm:p-12">
        <BsCart3 aria-hidden className="mx-auto mb-6 text-6xl text-[#ADA8C3]/60" />
        <h2 className="mb-2 text-xl font-bold">سبد خرید خالی است</h2>
        <p className="mb-8 text-sm text-[#ADA8C3]">برای شروع خرید به صفحه محصولات بروید</p>
        <Button href="/products">مشاهده محصولات</Button>
      </div>
    );
  }

  return (
    <div className="relative overflow-clip rounded-3xl border border-white/10">
      <Gradient />
      <div className="relative grid lg:grid-cols-[1fr_24rem]">
        <section className="p-5 sm:p-8 lg:p-10">
          <h2 className="text-xl font-bold">محصولات سبد خرید</h2>
          <ul className="mt-2 divide-y divide-white/10">
            {items.map((item) => (
              <CartItem key={item.id} item={item} prices={prices} />
            ))}
          </ul>
        </section>
        <aside className="border-white/10 max-lg:border-t lg:border-s">
          <div className="p-5 sm:p-8 lg:sticky lg:top-20 lg:p-10">
            <OrderSummary items={items} prices={prices} />
          </div>
        </aside>
      </div>
    </div>
  );
}
