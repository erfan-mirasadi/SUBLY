import CollectionList from "@/src/components/catalog/CollectionList";
import { getCatalog } from "@/src/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "شرکت‌ها",
  description: "اشتراک‌های دیجیتال سابلی بر اساس شرکت سازنده، از اپل تا ادوبی.",
  alternates: { canonical: "/company" },
};

export default async function CompanyListPage() {
  const { companies } = await getCatalog();
  return <CollectionList title="شرکت‌ها" collections={companies} basePath="/company" />;
}
