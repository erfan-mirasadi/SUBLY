import Image from "next/image";
import {
  FaBook,
  FaCheckCircle,
  FaFilm,
  FaGamepad,
  FaSpotify,
  FaYoutube,
} from "react-icons/fa";
import Breadcrumbs from "../Breadcrumbs";
import Section from "../section/Section";
import Gradient from "../ui/Gradient";
import Heading from "../ui/Heading";
import CollectionCard from "./CollectionCard";
import { toLines } from "@/src/lib/format";

const subscriptionIcons = [FaYoutube, FaSpotify, FaFilm, FaBook, FaGamepad];

export default function CollectionPage({ collection, products, url }) {
  const [intro, ...highlights] = toLines(collection.description);
  const [spotlight, ...spotlightText] = toLines(collection.features);
  const title = collection.title.trim();

  return (
    <Section className="overflow-hidden" customPaddings>
      <Breadcrumbs items={[{ title, url }]} />
      <div className="relative mx-auto max-w-[77.5rem] px-5 py-10 font-vazirmatn md:px-10 lg:px-15 xl:max-w-[87.5rem]">
        <Heading as="h1" title={title} text={collection.caption} />

        <div className="relative z-1 mb-5 flex h-[39rem] items-center overflow-hidden rounded-3xl border border-white/10 p-8 lg:p-20 xl:h-[46rem]">
          <Image
            src={collection.image_url}
            alt=""
            width={800}
            height={730}
            priority
            className="absolute top-0 left-0 h-full w-full object-cover max-md:opacity-40 md:w-3/5 md:object-right"
          />
          <div className="relative max-w-[17rem]">
            <h2 className="mb-4 text-[2rem] leading-normal">{intro}</h2>
            <ul className="space-y-2 text-sm leading-6 font-light text-[#ADA8C3] md:text-base">
              {highlights.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <FaCheckCircle aria-hidden className="mt-1 h-4 w-4 shrink-0 text-purple-500" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-1 grid gap-5 lg:grid-cols-2">
          <div className="relative min-h-[20rem] overflow-hidden rounded-3xl border border-white/10 md:min-h-[39rem]">
            <video
              src={collection.video_url}
              className="absolute inset-0 h-full w-full object-cover"
              aria-hidden
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0E0C15]/0 to-[#0E0C15]/90" />
          </div>
          <div className="overflow-hidden rounded-3xl bg-[#15131D] p-4 lg:min-h-[46rem]">
            <div className="px-4 py-12 xl:px-8">
              <h2 dir="auto" className="mb-4 text-right text-[2rem] leading-normal">
                {spotlight}
              </h2>
              <p className="mb-8 text-sm leading-6 font-light text-[#ADA8C3] md:text-base">
                {spotlightText.join(" ")}
              </p>
              <ul aria-hidden className="flex items-center justify-between">
                {subscriptionIcons.map((Icon, index) => (
                  <li
                    key={index}
                    className={
                      index === 2
                        ? "h-12 w-12 rounded-2xl bg-conic-gradient p-0.25 md:h-18 md:w-18"
                        : "h-10 w-10 rounded-2xl bg-[#252134] md:h-15 md:w-15"
                    }
                  >
                    <span
                      className={`flex h-full items-center justify-center rounded-[0.95rem] ${
                        index === 2 ? "bg-[#15131D]" : ""
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Image
              src={collection.image_2}
              alt=""
              width={520}
              height={400}
              className="h-80 w-full rounded-xl object-cover md:h-[25rem]"
            />
          </div>
        </div>
        <Gradient />

        <Heading tag="سابلی" title="تمام محصولات" />
        <div className="relative grid gap-6 md:grid-cols-2 md:gap-4 md:pb-[7rem]">
          {products.map((product) => (
            <CollectionCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Section>
  );
}
