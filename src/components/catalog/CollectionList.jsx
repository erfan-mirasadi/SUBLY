import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "../Breadcrumbs";
import Section from "../section/Section";
import Heading from "../ui/Heading";

export default function CollectionList({ title, collections, basePath }) {
  return (
    <Section className="overflow-hidden" customPaddings>
      <Breadcrumbs items={[{ title, url: basePath }]} />
      <div className="mx-auto max-w-[77.5rem] px-5 py-10 font-vazirmatn md:px-10 lg:px-15">
        <Heading as="h1" title={title} />
        <ul className="grid gap-6 sm:grid-cols-2">
          {collections.map((collection) => (
            <li key={collection.id}>
              <Link
                href={`${basePath}/${collection.slug}`}
                className="group relative flex h-56 items-end overflow-hidden rounded-3xl border border-white/10 p-6 lg:h-72"
              >
                <Image
                  src={collection.image_url}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 600px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#0E0C15] to-transparent" />
                <span className="relative">
                  <span className="block text-2xl font-bold">{collection.title}</span>
                  <span className="text-sm text-[#D6D4E0]">{collection.caption}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
