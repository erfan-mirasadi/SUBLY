import Image from "next/image";
import Link from "next/link";
import QuantityControl from "@/src/components/cart/QuantityControl";
import { cartTotal, priceLabel } from "@/src/lib/cartSummary";
import { formatPeriod } from "@/src/lib/format";

export default function CartItem({ item, prices }) {
  return (
    <li className="flex flex-wrap items-center gap-4 rounded-md border border-gray-600/50 bg-gradient-to-r from-black/50 to-gray-900/40 p-4 transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 sm:p-6">
      <Image
        src={item.image}
        alt=""
        width={80}
        height={80}
        className="h-20 w-20 rounded-lg object-cover shadow-md"
      />
      <div className="min-w-40 flex-1">
        <h3 className="mb-1 text-xl font-bold">
          <Link href={`/products/${item.slug}`} className="hover:text-blue-300">
            {item.name}
          </Link>
        </h3>
        <p className="mb-3 text-sm text-gray-400">
          پلن: {item.model} • دوره: {formatPeriod(item.months)}
        </p>
        <div className="w-fit">
          <QuantityControl item={item} />
        </div>
      </div>
      <p className="rounded-xl border border-green-500/30 bg-gradient-to-br from-green-600/20 to-emerald-600/20 px-4 py-3 font-bold text-green-400 max-sm:w-full max-sm:text-center">
        {priceLabel(cartTotal([item], prices))}
      </p>
    </li>
  );
}
