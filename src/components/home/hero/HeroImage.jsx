import { ScrollParallax } from "react-just-parallax";
import Notification from "./Notification";
import HeroProductCarousel from "./HeroProductCarousel";
import { formatNumber } from "@/src/lib/format";

const discountNotice = ({ name, slug, image, price, oldPrice }) => ({
  title: "تخفیف ویژه هفته !",
  text: `${formatNumber(Math.round((1 - price / oldPrice) * 100))}٪ تخفیف ${name}`,
  href: `/products/${slug}`,
  image,
});

const rateNotice = {
  title: "قیمت به نرخ روز",
  text: "بر پایه قیمت سایت رسمی هر سرویس",
  href: "/products",
  image: "/hero/logos/spotify.webp",
};

export default function HeroImage({ products, discounted }) {
  return (
    <div className="relative mx-auto w-full max-w-[900px] xl:mb-24">
      <div className="relative z-1 rounded-2xl bg-conic-gradient p-0.5">
        <div className="relative rounded-[16px] bg-[#0E0C15]">
          <div className="h-[340px] w-full rounded-b-[14px] sm:h-[400px] lg:h-[450px]">
            <HeroProductCarousel products={products} />
            <ScrollParallax isAbsolutelyPositioned>
              <Notification
                className="absolute bottom-20 -left-20 z-20 hidden w-60 font-vazirmatn xl:flex"
                {...(discounted ? discountNotice(discounted) : rateNotice)}
              />
            </ScrollParallax>
          </div>
        </div>
        <div className="relative z-1 mx-2.5 h-5 rounded-b-[20px] bg-[#1B1B2E] shadow-xl lg:mx-6" />
        <div className="relative z-1 mx-6 h-5 rounded-b-[20px] bg-[#1B1B2E]/70 shadow-xl lg:mx-15" />
      </div>
    </div>
  );
}
