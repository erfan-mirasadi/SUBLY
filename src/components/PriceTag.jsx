import { formatNumber } from "@/src/lib/format";

export default function PriceTag({ product }) {
  const price = product.priceFrom ?? product.estimateFrom;
  if (!price) return <span className="font-vazirmatn text-sm text-[#C4B5FD]">استعلام قیمت</span>;

  return (
    <span className="font-vazirmatn font-bold text-white/90">
      <span className="text-xs font-normal text-[#ADA8C3]">
        {product.priceFrom ? "از " : "حدود "}
      </span>
      {formatNumber(price)}
      <span className="text-xs font-normal text-[#ADA8C3]"> تومان</span>
    </span>
  );
}
