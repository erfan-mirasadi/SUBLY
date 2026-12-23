"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../../Button";
import PriceTag from "../../PriceTag";
import Heading from "../../ui/Heading";

export default function HeroProductCarousel({ products }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex((index) => (index + 1) % products.length),
      5000
    );
    return () => clearInterval(interval);
  }, [products.length]);

  const current = products[currentIndex];
  // Only the visible cover and its neighbours are downloaded; the rest wait for their turn.
  const isNearby = (index) => {
    const distance = Math.abs(index - currentIndex);
    return distance <= 1 || distance === products.length - 1;
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-black font-vazirmatn text-white">
      {products.map((product, index) => isNearby(index) && (
        <Image
          key={product.id}
          src={product.cover}
          alt=""
          fill
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority={index === 0}
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative flex h-full flex-col items-center justify-between px-6 pt-8 pb-16 text-center">
        <Heading title={current.name} tag={current.caption} className="md:scale-125" />

        <div className="flex flex-col items-center gap-5">
          <div className="rounded-2xl border border-white/10 px-5 py-3 text-lg backdrop-blur-xs md:text-2xl">
            <PriceTag product={current} />
          </div>
          <Button href={`/products/${current.slug}`}>مشاهده محصول</Button>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2">
        {products.map((product, index) => (
          <button
            key={product.id}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`نمایش ${product.name}`}
            aria-current={index === currentIndex}
            className="group cursor-pointer p-2"
          >
            <span
              className={`block h-3 w-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white" : "bg-white/50 group-hover:bg-white/80"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
