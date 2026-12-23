import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import Breadcrumbs from "../Breadcrumbs";
import Section from "../section/Section";
import Gradient from "../ui/Gradient";
import Heading from "../ui/Heading";
import ProductCard from "@/src/app/products/ProductCard";
import { toLines } from "@/src/lib/format";

export default function CollectionPage({ collection, products, url }) {
  const [intro, ...highlights] = toLines(collection.description);
  const [spotlight, ...spotlightText] = toLines(collection.features);
  const title = collection.title.trim();

  return (
    <Section className="overflow-hidden" customPaddings>
      <Breadcrumbs items={[{ title, url }]} />
      <div className="relative mx-auto max-w-[77.5rem] px-5 py-10 font-vazirmatn md:px-10 lg:px-15 xl:max-w-[87.5rem]">
        <Heading as="h1" title={title} text={collection.caption} />

        <div className="relative z-1 flex min-h-80 items-center overflow-hidden rounded-3xl border border-white/10 p-8 lg:min-h-[28rem] lg:p-16">
          <Image
            src={collection.image_url}
            alt=""
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0E0C15]/70 md:bg-transparent md:bg-gradient-to-l md:from-[#0E0C15] md:via-[#0E0C15]/70 md:to-transparent" />
          <div className="relative max-w-xs">
            <p className="mb-5 text-xl leading-9 lg:text-2xl lg:leading-10">{intro}</p>
            <ul className="space-y-2 text-sm leading-6 text-white/90 md:text-base">
              {highlights.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <FaCheckCircle aria-hidden className="mt-1 h-4 w-4 shrink-0 text-purple-400" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 mb-16 grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} item={product} />
          ))}
        </div>

        <div className="relative z-1 grid overflow-hidden rounded-3xl border border-white/10 bg-[#15131D] lg:grid-cols-2">
          <video
            src={collection.video_url}
            className="aspect-video h-full w-full object-cover"
            aria-hidden
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <h2 dir="auto" className="mb-4 text-right text-2xl font-bold">
              {spotlight}
            </h2>
            <p className="text-sm leading-7 text-[#ADA8C3] md:text-base">{spotlightText.join(" ")}</p>
          </div>
        </div>
        <Gradient />
      </div>
    </Section>
  );
}
