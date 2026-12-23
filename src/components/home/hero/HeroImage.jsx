import { ScrollParallax } from "react-just-parallax";
import Notification from "./Notification";
import HeroProductCarousel from "./HeroProductCarousel";

export default function HeroImage({ products }) {
  return (
    <div className="relative mx-auto w-full md:max-w-[1200px] xl:mb-24">
      <div className="relative z-1 rounded-2xl bg-conic-gradient p-0.5">
        <div className="relative rounded-[16px] bg-[#0E0C15]">
          <div className="h-[400px] w-full rounded-b-[14px] sm:h-[500px] lg:h-[600px]">
            <HeroProductCarousel products={products} />
            <ScrollParallax isAbsolutelyPositioned>
              <Notification
                className="absolute bottom-[120px] -left-[88px] z-20 hidden w-[288px] font-vazirmatn xl:flex"
                title="قیمت به نرخ روز"
                text="بر پایه قیمت سایت رسمی هر سرویس"
                href="/products"
                image="/hero/logos/spotify.webp"
              />
            </ScrollParallax>
          </div>
        </div>
        <div className="relative z-1 mx-2.5 h-6 rounded-b-[20px] bg-[#1B1B2E] shadow-xl lg:mx-8" />
        <div className="relative z-1 mx-6 h-6 rounded-b-[20px] bg-[#1B1B2E]/70 shadow-xl lg:mx-20" />
      </div>
    </div>
  );
}
