import Image from "next/image";

export default function HeroContent() {
  return (
    <div className="relative z-[1] max-w-[992px] mx-auto text-center mb-[62px] md:mb-20 lg:mb-[80px]">
      <h1 className="text-5xl mb-5 font-vazirmatn">
        <span className="block md:inline">خرید اشتراک سریع و ارزان</span>
        <span className="block md:inline">
          <span className="inline-flex font-grotesk relative mx-4.5 mr-11 scale-200 justify-center translate-y-3 md:mr-11 md:scale-200 md:translate-y-8.5">
            <Image
              src="/hero/logo1.webp"
              alt="سابلی"
              width={200}
              height={160}
              className="h-20 w-25"
            />
            <Image
              src="/hero/curve.webp"
              alt=""
              width={624}
              height={28}
              className="absolute top-full left-0 w-full -mt-6"
            />
          </span>
        </span>
      </h1>
    </div>
  );
}
