import Section from "../section/Section";
import Heading from "../ui/Heading";
import ProductCard from "./ProductCard";

export default function Products({ products }) {
  return (
    <Section id="products">
      <div className="relative z-2 mx-auto max-w-[1240px] px-5 md:px-10 lg:px-15 xl:max-w-[1400px]">
        <Heading title="با سابلی همیشه یک قدم جلوتر باش" />
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} item={product} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}
