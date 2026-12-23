import { notFound } from "next/navigation";
import Breadcrumbs from "@/src/components/Breadcrumbs";
import JsonLd from "@/src/components/JsonLd";
import Section from "@/src/components/section/Section";
import { getCatalog, getProduct } from "@/src/lib/catalog";
import { formatPeriod } from "@/src/lib/format";
import { SITE_NAME, SITE_URL } from "@/src/lib/site";
import HeroSection from "./HeroSection";
import PlanNotes from "./PlanNotes";
import PriceSection from "./PriceSection";
import RelatedProducts from "./RelatedProducts";

export async function generateStaticParams() {
  const { products } = await getCatalog();
  return products.map(({ slug }) => ({ slug }));
}

const describe = (product) => {
  const models = [...new Set(product.plans.map((plan) => plan.model))];
  return [
    `${product.caption}.`,
    models.length > 0 && `پلن‌های ${models.join("، ")}`,
    "روی حساب شخصی خودتان، با قیمت تومانی و پشتیبانی فارسی در سابلی.",
  ]
    .filter(Boolean)
    .join(" ");
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  const title = product.title.startsWith("خرید") ? product.title : `خرید ${product.title}`;
  const description = describe(product);
  const url = `/products/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [product.cover], locale: "fa_IR", siteName: SITE_NAME, type: "website" },
  };
}

function productJsonLd(product) {
  const offers = product.plans
    .filter((plan) => plan.price)
    .map((plan) => ({
      "@type": "Offer",
      name: `${plan.model}، ${formatPeriod(plan.months)}`,
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: "IRR",
      price: plan.price * 10,
      availability: "https://schema.org/InStock",
    }));
  // Google rejects a Product without an offer, and an inquiry has no price to publish.
  return (
    offers.length > 0 && {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: describe(product),
      image: [product.cover, product.image].map((src) => new URL(src, SITE_URL).href),
      brand: { "@type": "Brand", name: product.name },
      offers,
    }
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const { products, categories } = await getCatalog();
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const category = categories.find(({ id }) => id === product.categoryId);
  const related = products
    .filter((item) => item.id !== product.id && item.categoryId === product.categoryId)
    .slice(0, 4);
  const jsonLd = productJsonLd(product);

  return (
    <Section className="overflow-hidden" customPaddings>
      <Breadcrumbs
        items={[
          category
            ? { title: category.title, url: `/category/${category.slug}` }
            : { title: "محصولات", url: "/products" },
          { title: product.name, url: `/products/${slug}` },
        ]}
      />
      {jsonLd && <JsonLd data={jsonLd} />}
      <HeroSection product={product} />
      <PriceSection product={product} />
      <PlanNotes plans={product.plans} />
      {related.length > 0 && <RelatedProducts products={related} />}
    </Section>
  );
}
