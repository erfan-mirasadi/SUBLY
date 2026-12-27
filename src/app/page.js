import Hero from "../components/home/hero/Hero";
import RoadMap from "../components/home/roadmap/RoadMap";
import Products from "../components/products/Products";
import { getCatalog, getFeaturedProducts, getSliderProducts } from "../lib/catalog";

export const dynamic = "force-dynamic";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const { products } = await getCatalog();
  // Reaches up behind the navbar. Clipping any lower hides over half of the hero's circles, and the
  // parallax library then stops following the mouse.
  return (
    <div className="-mt-[4.75rem] overflow-hidden pt-[4.75rem] lg:-mt-[5.25rem] lg:pt-[5.25rem]">
      <Hero
        products={await getSliderProducts()}
        discounted={products.find((product) => product.oldPrice)}
      />
      <Products products={await getFeaturedProducts()} />
      <RoadMap />
    </div>
  );
}
