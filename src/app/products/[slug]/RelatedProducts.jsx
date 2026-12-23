import Heading from "@/src/components/ui/Heading";
import ProductCard from "../ProductCard";

export default function RelatedProducts({ products }) {
  return (
    <section className="mx-auto max-w-[1240px] px-4 md:px-10 lg:px-15">
      <Heading title="محصولات مشابه" />
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} item={product} />
        ))}
      </div>
    </section>
  );
}
