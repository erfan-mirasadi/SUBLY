import Image from "next/image";
import Link from "next/link";
import PriceTag from "@/src/components/PriceTag";

export default function ProductCard({ item }) {
  return (
    <Link
      href={`/products/${item.slug}`}
      className="relative flex flex-col font-vazirmatn transition-transform duration-300 hover:scale-[1.02]"
    >
      <div className="relative -z-10 aspect-square translate-y-[28px] scale-75">
        <Image
          className="h-full w-full rounded-4xl object-cover"
          src={item.image}
          width={256}
          height={256}
          alt=""
        />
      </div>
      <div className="flex min-h-44 flex-col rounded-t-2xl rounded-b-lg border border-[#252134] bg-[#0E0C15] p-4">
        <h3 dir="auto" className="mb-1 line-clamp-2 text-right text-lg font-bold">
          {item.name}
        </h3>
        <p className="mb-3 line-clamp-2 text-xs leading-5 text-[#ADA8C3]">{item.caption}</p>
        <div className="mt-auto rounded-t-md border border-white/13 bg-[#1a1824]/50 px-3 py-1 text-center">
          <PriceTag product={item} />
        </div>
      </div>
    </Link>
  );
}
