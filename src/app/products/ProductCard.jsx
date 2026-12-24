import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import PriceTag from "@/src/components/PriceTag";

export default function ProductCard({ item }) {
  return (
    <Link
      href={`/products/${item.slug}`}
      className="group relative flex flex-col font-vazirmatn opacity-75 transition-all duration-300 hover:scale-[1.02] hover:opacity-100 focus-visible:opacity-100"
    >
      <Image
        className="relative -z-10 aspect-square w-full translate-y-[28px] scale-75 rounded-4xl object-cover"
        src={item.image}
        width={256}
        height={256}
        alt=""
      />
      <div
        className={`relative flex grow flex-col rounded-t-2xl rounded-b-lg p-0.25 ${
          item.oldPrice ? "bg-conic-gradient" : "bg-[#252134]"
        }`}
      >
        {item.oldPrice && (
          <span className="absolute -top-3 left-4 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-900 to-purple-900 px-3 py-1.5 text-xs font-bold text-white shadow-lg transition-transform group-hover:scale-110">
            <FaCheck aria-hidden className="text-[0.625rem]" />
            تخفیف
          </span>
        )}
        <div className="flex min-h-[170px] grow flex-col rounded-t-2xl rounded-b-lg bg-[#0E0C15] p-4 max-sm:px-3">
          <h3 className="mb-1 line-clamp-2 text-base leading-snug font-bold sm:text-xl sm:leading-snug">
            {item.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-xs font-light text-[#ADA8C3]">{item.caption}</p>
          <div className="mx-auto mt-auto rounded-t-md border border-white/13 bg-[#1a1824]/50 px-4 py-0.5 max-sm:px-2 max-sm:text-sm">
            <PriceTag product={item} />
          </div>
        </div>
      </div>
    </Link>
  );
}
