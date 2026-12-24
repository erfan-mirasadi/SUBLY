"use client";
import { useRef } from "react";
import Image from "next/image";
import { BsCart3 } from "react-icons/bs";
import { IoCloseCircle } from "react-icons/io5";
import { MdOutlineShoppingCart, MdShoppingCart } from "react-icons/md";
import Button from "../Button";
import { priceLabel } from "@/src/lib/cartSummary";
import { formatPeriod, formatToman, toPersianNumbers } from "@/src/lib/format";
import { useCart } from "./cartStore";
import QuantityControl from "./QuantityControl";

export default function Cart({ prices }) {
  const items = useCart();
  const drawer = useRef(null);
  const close = () => drawer.current.close();
  const count = items.reduce((sum, { quantity }) => sum + quantity, 0);
  const Icon = count ? MdShoppingCart : MdOutlineShoppingCart;

  return (
    <>
      <button
        type="button"
        onClick={() => drawer.current.showModal()}
        aria-label={`سبد خرید، ${toPersianNumbers(count)} مورد`}
        className="relative cursor-pointer p-2"
      >
        <Icon
          className={`h-6 w-6 transition-colors duration-300 ${
            count ? "text-white" : "text-gray-500 hover:text-white"
          }`}
        />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-400 font-vazirmatn text-xs font-bold text-white">
            {toPersianNumbers(count)}
          </span>
        )}
      </button>

      <dialog
        ref={drawer}
        id="cart"
        onClick={(event) => event.target === event.currentTarget && close()}
        aria-label="سبد خرید"
        className="cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[400px] rounded-l-3xl border-l border-white/10 bg-black/70 text-white shadow-lg shadow-white/10 backdrop-blur-sm"
      >
        <div className="flex h-full flex-col p-5 font-vazirmatn">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">سبد خرید</h2>
            <button
              type="button"
              onClick={close}
              aria-label="بستن"
              className="cursor-pointer rounded-full bg-conic-gradient p-[2px]"
            >
              <IoCloseCircle
                size={30}
                className="rounded-full bg-[#0E0C15]/90 transition-all duration-300 hover:scale-114 hover:bg-orange-600"
              />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="mb-6 rounded-full border border-gray-700/30 bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-8">
                <BsCart3 size={80} className="text-gray-400" />
              </div>
              <p className="mb-2 text-xl">سبد خرید شما خالی است</p>
              <p className="text-sm leading-relaxed text-gray-400">
                هنوز محصولی به سبد خرید خود اضافه نکرده‌اید
              </p>
            </div>
          ) : (
            <>
              <ul className="mb-5 flex-1 divide-y divide-white/15 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-4">
                    <Image
                      src={item.image}
                      alt=""
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className="truncate text-xs text-gray-400">
                        {item.model}، {formatPeriod(item.months)}
                      </p>
                      {prices[item.id]?.oldPrice && (
                        <s className="mt-1 block text-xs text-gray-400">
                          {formatToman(prices[item.id].oldPrice)}
                        </s>
                      )}
                      <p className="mt-1 text-sm">{priceLabel(prices[item.id])}</p>
                    </div>
                    <QuantityControl item={item} />
                  </li>
                ))}
              </ul>
              <Button href="/checkout" onClick={close}>
                پرداخت
              </Button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
