"use client";
import { useEffect } from "react";
import { clearCart } from "@/src/components/cart/cartStore";

export default function OrderPlaced({ code }) {
  useEffect(() => {
    clearCart();
    // Reloading or sharing the page should not show the confirmation again.
    window.history.replaceState(null, "", `/order/${code}`);
  }, [code]);

  return (
    <p role="status" className="mb-6 rounded-2xl bg-green-500/10 p-4 leading-7 text-green-200">
      سفارش شما ثبت شد. کد پیگیری را نگه دارید؛ فقط با همین کد می‌توانید وضعیت سفارش را ببینید.
    </p>
  );
}
