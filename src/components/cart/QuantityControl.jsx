"use client";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { toPersianNumbers } from "@/src/lib/format";
import { setQuantity } from "./cartStore";

export default function QuantityControl({ item }) {
  return (
    <div className="flex items-center rounded-md bg-gray-800/60 px-2.5 py-2 font-vazirmatn shadow-md select-none">
      <button
        type="button"
        onClick={() => setQuantity(item, item.quantity - 1)}
        aria-label={item.quantity === 1 ? `حذف ${item.name}` : `یکی کمتر از ${item.name}`}
        className="cursor-pointer p-1 text-gray-300 transition-all duration-300 hover:scale-90 hover:text-white"
      >
        {item.quantity === 1 ? <FaTrash size={16} className="text-red-400" /> : <FaMinus size={16} />}
      </button>
      <span aria-live="polite" className="mx-2.5 min-w-4 text-center text-sm text-white">
        {toPersianNumbers(item.quantity)}
      </span>
      <button
        type="button"
        onClick={() => setQuantity(item, item.quantity + 1)}
        aria-label={`یکی بیشتر از ${item.name}`}
        className="cursor-pointer p-1 text-gray-300 transition-all duration-300 hover:scale-110 hover:text-white"
      >
        <FaPlus size={16} />
      </button>
    </div>
  );
}
