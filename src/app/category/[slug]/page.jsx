import { notFound } from "next/navigation";
import CollectionPage from "@/src/components/catalog/CollectionPage";
import { getCatalog } from "@/src/lib/catalog";

export async function generateStaticParams() {
  const { categories } = await getCatalog();
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { categories, products } = await getCatalog();
  const category = categories.find((item) => item.slug === slug);
  if (!category) return {};

  const names = products
    .filter((product) => product.categoryId === category.id)
    .map((product) => product.name);
  return {
    title: `خرید اشتراک ${category.title.trim()}`,
    description: `خرید اشتراک ${names.join("، ")} روی حساب شخصی خودتان، با قیمت تومانی یا استعلام قیمت در سابلی.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const { categories, products } = await getCatalog();
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <CollectionPage
      collection={category}
      products={products.filter((product) => product.categoryId === category.id)}
      url={`/category/${slug}`}
    />
  );
}
