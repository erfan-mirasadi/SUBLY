import Image from "next/image";

export default function HeroContent() {
  return (
    <div className="relative z-1 mx-auto mb-[62px] max-w-[992px] text-center font-vazirmatn md:mb-20">
      <h1 className="mb-5 text-4xl leading-tight md:text-5xl">
        <span className="block md:inline">خرید اشتراک روی حساب خودتان</span>
        <span className="relative mx-4.5 mr-11 inline-flex translate-y-3 scale-200 justify-center md:translate-y-8.5">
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
            className="absolute top-full left-0 -mt-6 w-full"
          />
        </span>
      </h1>
    </div>
  );
}
