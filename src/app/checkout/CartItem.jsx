import Image from "next/image";
import Link from "next/link";
import QuantityControl from "@/src/components/cart/QuantityControl";
import { cartTotal, priceLabel } from "@/src/lib/cartSummary";
import { formatPeriod, formatToman } from "@/src/lib/format";

export default function CartItem({ item, prices }) {
  const oldPrice = prices[item.id]?.oldPrice;

  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-4 py-6 last:pb-0">
      <Image src={item.image} alt="" width={80} height={80} className="h-18 w-18 rounded-2xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold">
          <Link href={`/products/${item.slug}`} className="transition-colors hover:text-purple-300">
            {item.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-[#ADA8C3]">
          {item.model}، {formatPeriod(item.months)}
        </p>
      </div>
      <div className="flex items-center justify-between gap-6 max-sm:w-full">
        <QuantityControl item={item} />
        <p className="text-left sm:w-42">
          {oldPrice && (
            <s className="block text-xs text-[#ADA8C3]">{formatToman(oldPrice * item.quantity)}</s>
          )}
          <span className="font-bold">{priceLabel(cartTotal([item], prices))}</span>
        </p>
      </div>
    </li>
  );
}
