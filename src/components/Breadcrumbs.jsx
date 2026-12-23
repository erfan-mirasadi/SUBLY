import Link from "next/link";
import JsonLd from "./JsonLd";
import { SITE_URL } from "@/src/lib/site";

export default function Breadcrumbs({ items }) {
  const trail = [{ title: "خانه", url: "/" }, ...items];
  return (
    <nav aria-label="مسیر صفحه" className="px-5 pt-6 font-vazirmatn text-xs text-[#ADA8C3] md:px-15">
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map(({ title, url }, index) => (
          <li key={url} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden>/</span>}
            {index === trail.length - 1 ? (
              <span aria-current="page">{title}</span>
            ) : (
              <Link href={url} className="hover:text-white">
                {title}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map(({ title, url }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: title,
            item: SITE_URL + url,
          })),
        }}
      />
    </nav>
  );
}
