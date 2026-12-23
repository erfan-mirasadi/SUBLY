"use client";
import { useRef } from "react";
import Image from "next/image";
import { BsCart3 } from "react-icons/bs";
import { FaTrash } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";
import { MdOutlineShoppingCart, MdShoppingCart } from "react-icons/md";
import Button from "../Button";
import { formatPeriod, toPersianNumbers } from "@/src/lib/format";
import { removeFromCart, useCart } from "./cartStore";

export default function Cart() {
  const items = useCart();
  const drawer = useRef(null);
  const close = () => drawer.current.close();
  const Icon = items.length ? MdShoppingCart : MdOutlineShoppingCart;

  return (
    <>
      <button
        type="button"
        onClick={() => drawer.current.showModal()}
        aria-label={`سبد خرید، ${toPersianNumbers(items.length)} مورد`}
        className="relative cursor-pointer p-2"
      >
        <Icon
          className={`h-6 w-6 transition-colors duration-300 ${
            items.length ? "text-white" : "text-gray-500 hover:text-white"
          }`}
        />
        {items.length > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-400 font-vazirmatn text-xs font-bold text-white">
            {toPersianNumbers(items.length)}
          </span>
        )}
      </button>

      <dialog
        ref={drawer}
        onClick={(event) => event.target === event.currentTarget && close()}
        aria-label="سبد خرید"
        className="cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[400px] rounded-l-3xl border-l border-white/10 bg-[#0E0C15]/95 text-white shadow-lg"
      >
        <div className="flex h-full flex-col p-5 font-vazirmatn">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">سبد خرید</h2>
            <button type="button" onClick={close} aria-label="بستن" className="cursor-pointer">
              <IoCloseCircle size={32} className="transition-colors hover:text-orange-500" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <BsCart3 size={64} className="mb-6 text-gray-500" />
              <p className="mb-2 text-lg">سبد خرید شما خالی است</p>
              <p className="text-sm text-gray-400">هنوز محصولی اضافه نکرده‌اید</p>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-white/10 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 py-4">
                    <Image
                      src={item.image}
                      alt=""
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{item.name}</p>
                      <p className="text-xs text-gray-400">
                        {item.model}، {formatPeriod(item.months)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`حذف ${item.name}`}
                      className="cursor-pointer p-2 text-red-400 transition-colors hover:text-red-300"
                    >
                      <FaTrash />
                    </button>
                  </li>
                ))}
              </ul>
              <Button href="/checkout" onClick={close}>
                مشاهده قیمت و ثبت سفارش
              </Button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
