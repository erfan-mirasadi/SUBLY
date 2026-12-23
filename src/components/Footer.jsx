import Link from "next/link";
import { getCatalog } from "@/src/lib/catalog";
import ContactLinks from "./ContactLinks";

export default async function Footer() {
  const { categories, companies } = await getCatalog();
  const columns = [
    {
      title: "دسته‌بندی‌ها",
      links: [
        ...categories.map((c) => ({ title: c.title, url: `/category/${c.slug}` })),
        ...companies.map((c) => ({ title: c.title, url: `/company/${c.slug}` })),
      ],
    },
    {
      title: "سابلی",
      links: [
        { title: "همه محصولات", url: "/products" },
        { title: "پیگیری سفارش", url: "/order" },
        { title: "پشتیبانی", url: "/support" },
      ],
    },
  ];

  return (
    <footer className="mt-22 border-t border-[#252134] font-vazirmatn">
      <div className="mx-auto grid max-w-[77.5rem] gap-10 px-5 py-12 sm:grid-cols-2 md:grid-cols-4 md:px-10 lg:px-15">
        <div className="md:col-span-2">
          <p className="mb-3 text-lg font-bold">سابلی</p>
          <p className="mb-5 max-w-sm text-sm leading-7 text-[#ADA8C3]">
            خرید اشتراک سرویس‌های محبوب دنیا روی حساب شخصی خودتان، با قیمت تومانی شفاف و بدون نیاز
            به دادن رمز عبور.
          </p>
          <div className="max-w-xs">
            <ContactLinks message="سلام، درباره خرید اشتراک سوال دارم." />
          </div>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 text-sm font-bold">{title}</p>
            <ul className="space-y-2 text-sm text-[#ADA8C3]">
              {links.map((link) => (
                <li key={link.url}>
                  <Link href={link.url} className="hover:text-white">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="pb-8 text-center text-xs leading-6 text-[#8d88a3]">
        نام و نشان سرویس‌ها متعلق به صاحبان آن‌هاست و سابلی نماینده رسمی آن‌ها نیست.
      </p>
    </footer>
  );
}
