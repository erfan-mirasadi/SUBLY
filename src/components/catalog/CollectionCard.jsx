import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import grid from "@/public/grid.webp";
import PriceTag from "../PriceTag";
import Gradient from "../ui/Gradient";
import TagLine from "../ui/TagLine";

export default function CollectionCard({ product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`rounded-[2.5rem] p-0.25 md:even:translate-y-[7rem] ${
        product.oldPrice ? "bg-conic-gradient" : "bg-[#252134]"
      }`}
    >
      <div className="relative h-full overflow-hidden rounded-[2.4375rem] bg-[#0E0C15] p-8 xl:p-15">
        <Image src={grid} alt="" width={550} height={550} className="absolute top-0 left-0" />
        <div className="relative z-1">
          <div className="mb-8 flex max-w-[27rem] items-center justify-between md:mb-20">
            <TagLine>{product.type}</TagLine>
            {product.oldPrice && (
              <span className="flex items-center gap-2.5 rounded bg-white px-4 py-1 text-xs text-[#0E0C15]">
                <FaCheck aria-hidden />
                با تخفیف
              </span>
            )}
          </div>
          <div className="-mx-15 -mt-10 mb-10">
            <Image src={product.image} alt="" width={628} height={628} className="w-full" />
          </div>
          <h3 className="mb-4 text-[2rem] leading-normal">{product.title}</h3>
          <p className="mb-6 text-sm leading-6 font-light text-[#ADA8C3] md:text-base">
            {product.caption}
          </p>
          <div
            className={`w-fit rounded-xl border px-4 py-2 text-[1.5rem] ${
              product.isUnavailable
                ? "border-red-500/30 bg-red-500/10"
                : "border-white/13 bg-[#1a1824]/50"
            }`}
          >
            <PriceTag product={product} />
          </div>
        </div>
        <Gradient />
      </div>
    </Link>
  );
}
