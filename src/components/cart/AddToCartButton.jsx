"use client";
import Button from "../Button";
import { countInterest } from "@/src/lib/interest";
import { setQuantity, useCart } from "./cartStore";
import QuantityControl from "./QuantityControl";

export default function AddToCartButton({ product, plan }) {
  const inCart = useCart().find((item) => item.id === plan.id);
  if (inCart) {
    return (
      <div className="flex h-11 items-center justify-center">
        <QuantityControl item={inCart} />
      </div>
    );
  }

  const add = () => {
    const { slug, name, image } = product;
    setQuantity({ id: plan.id, slug, name, image, model: plan.model, months: plan.months }, 1);
    countInterest("plan_select", slug);
    document.getElementById("cart").showModal();
  };

  return (
    <Button onClick={add} disabled={plan.status === "unavailable"}>
      {plan.status === "unavailable" ? "ناموجود" : "خرید"}
    </Button>
  );
}
