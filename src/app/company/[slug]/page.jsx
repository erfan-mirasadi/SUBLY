import { notFound } from "next/navigation";
import CollectionPage from "@/src/components/catalog/CollectionPage";
import { getCatalog } from "@/src/lib/catalog";

export async function generateStaticParams() {
  const { companies } = await getCatalog();
  return companies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { companies, products } = await getCatalog();
  const company = companies.find((item) => item.slug === slug);
  if (!company) return {};

  const names = products
    .filter((product) => product.companyId === company.id)
    .map((product) => product.name);
  return {
    title: `خرید اشتراک ${company.title.trim()}`,
    description: `خرید اشتراک ${names.join("، ")} روی حساب شخصی خودتان، با قیمت تومانی یا استعلام قیمت در سابلی.`,
    alternates: { canonical: `/company/${slug}` },
  };
}

export default async function CompanyPage({ params }) {
  const { slug } = await params;
  const { companies, products } = await getCatalog();
  const company = companies.find((item) => item.slug === slug);
  if (!company) notFound();

  return (
    <CollectionPage
      collection={company}
      products={products.filter((product) => product.companyId === company.id)}
      url={`/company/${slug}`}
    />
  );
}
