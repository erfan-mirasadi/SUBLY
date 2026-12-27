import Breadcrumbs from "@/src/components/Breadcrumbs";
import Section from "@/src/components/section/Section";
import Gradient from "@/src/components/ui/Gradient";
import Heading from "@/src/components/ui/Heading";
import ProductSwiper from "@/src/components/ui/ProductSwiper";
import { getCatalog } from "@/src/lib/catalog";
import ProductCard from "./ProductCard";

const SWIPER_CATEGORIES = ["ai", "movies"];

export const dynamic = "force-dynamic";

export const metadata = {
  title: "همه محصولات",
  description:
    "فهرست اشتراک‌های هوش مصنوعی، فیلم و سریال، موسیقی و نرم‌افزارهای طراحی با قیمت تومانی یا استعلام قیمت.",
  alternates: { canonical: "/products" },
};

export default async function AllProductsPage() {
  const { products, categories } = await getCatalog();
  const highlighted = categories
    .filter(({ slug }) => SWIPER_CATEGORIES.includes(slug))
    .reverse()
    .map((category) => ({
      ...category,
      products: products.filter((product) => product.categoryId === category.id),
    }));

  return (
    <Section className="overflow-hidden" customPaddings>
      <Breadcrumbs items={[{ title: "محصولات", url: "/products" }]} />
      <h1 className="sr-only">همه محصولات سابلی</h1>
      <div className="mx-auto max-w-[1240px] px-4 md:px-10 md:pb-10 lg:px-15 xl:max-w-[1400px]">
        {highlighted.map((category) => (
          <div key={category.id}>
            <Heading tag={category.title} title={category.title} />
            <ProductSwiper products={category.products} />
          </div>
        ))}
        <Heading tag="بهترین های مارکت" title="تمام محصولات" />
        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} item={product} />
          ))}
        </div>
        <Gradient />
      </div>
    </Section>
  );
}
