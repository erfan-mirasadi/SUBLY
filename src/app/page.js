import Hero from "../components/home/hero/Hero";
import RoadMap from "../components/home/roadmap/RoadMap";
import Products from "../components/products/Products";
import { getFeaturedProducts } from "../lib/catalog";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const products = await getFeaturedProducts();
  return (
    <div className="overflow-hidden">
      <Hero products={products} />
      <Products products={products} />
      <RoadMap products={products} />
    </div>
  );
}
