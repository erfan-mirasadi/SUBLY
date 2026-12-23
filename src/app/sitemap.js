import { getCatalog } from "@/src/lib/catalog";
import { SITE_URL } from "@/src/lib/site";

export default async function sitemap() {
  const { products, categories, companies } = await getCatalog();
  return [
    "",
    "/products",
    "/category",
    "/company",
    "/support",
    ...products.map(({ slug }) => `/products/${slug}`),
    ...categories.map(({ slug }) => `/category/${slug}`),
    ...companies.map(({ slug }) => `/company/${slug}`),
  ].map((path) => ({ url: SITE_URL + path }));
}
