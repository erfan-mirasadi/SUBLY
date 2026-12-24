import { formatToman } from "@/src/lib/format";

export default function PriceTag({ product }) {
  const price = product.priceFrom ?? product.estimateFrom;
  if (!price) return <span className="font-vazirmatn text-sm text-[#C4B5FD]">استعلام قیمت</span>;

  return (
    <span className="font-vazirmatn font-bold text-white/80">
      <span className="text-xs font-normal">{product.priceFrom ? "از " : "حدود "}</span>
      {formatToman(price)}
    </span>
  );
}
