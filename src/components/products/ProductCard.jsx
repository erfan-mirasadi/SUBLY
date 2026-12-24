import Image from "next/image";
import Arrow from "./Arrow";
import GradientLight from "./GradientLight";
import ClipPath from "./ClipPath";
import Link from "next/link";

const backgroundImages = [
  "/benefits/card-1.svg",
  "/benefits/card-2.svg",
  "/benefits/card-3.svg",
  "/benefits/card-4.svg",
  "/benefits/card-5.svg",
  "/benefits/card-6.svg",
];

const ProductCard = ({ item, index = 0 }) => {
  const backgroundImage = backgroundImages[index % backgroundImages.length];


  return (
    <Link
      href={`/products/${item.slug}`}
      className="block relative p-0.5 bg-no-repeat w-full"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        transform: "scaleX(-1)",
      }}
    >
      <div
        className="relative z-2 flex flex-col min-h-[352px] p-[38px] pointer-events-none"
        style={{ transform: "scaleX(-1)" }}
      >
        <h3 className="text-[32px] leading-normal mb-5">{item.title.replace(/\(.*?\)/, "")}</h3>
        <p className="font-light text-[14px] leading-6 md:text-base mb-6 text-[#ADA8C3] font-vazirmatn">
          {item.caption}
        </p>
        <div className="flex items-center justify-between mt-auto mx-1 cursor-pointer">
          <div className="flex items-center mt-auto mx-1 mb-3 shadow-md rounded-md">
            <Arrow />
            <p className="text-xs font-bold text-[#FFFFFF] tracking-wider cursor-pointer mx-2 z-3  font-vazirmatn">
              مشاهده محصول
            </p>
          </div>
          <Image
              src={item.image}
              width={58}
              height={58}
              alt=""
            />
        </div>
      </div>

      <GradientLight />

      <div
        className="absolute inset-0.5 bg-[#0E0C15]"
        style={{ clipPath: "url(#benefits)" }}
      >
        <div className="absolute inset-0 opacity-5 transition-opacity hover:opacity-40 duration-500">
          <Image
              src={item.cover}
              width={380}
              height={362}
              alt=""
              className="w-full h-full object-cover"
              style={{ transform: "scaleX(-1)" }}
            />
        </div>
      </div>

      <ClipPath />
    </Link>
  );
};

export default ProductCard;
