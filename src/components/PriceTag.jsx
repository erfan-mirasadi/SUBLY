import { formatToman } from "@/src/lib/format";

export default function PriceTag({ product }) {
  if (!product.price) {
    return product.isUnavailable ? (
      <span className="text-sm font-bold text-red-400">ناموجود</span>
    ) : (
      <span className="text-sm text-[#C4B5FD]">استعلام قیمت</span>
    );
  }

  return (
    <span className="flex flex-wrap items-baseline justify-center gap-x-1.5">
      <span className="font-bold text-white/80">{formatToman(product.price)}</span>
      {product.oldPrice && (
        <s className="text-[0.75em] text-[#ADA8C3]">{formatToman(product.oldPrice)}</s>
      )}
    </span>
  );
}
