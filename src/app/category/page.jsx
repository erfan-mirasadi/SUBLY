import CollectionList from "@/src/components/catalog/CollectionList";
import { getCatalog } from "@/src/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "دسته‌بندی‌ها",
  description: "اشتراک‌های دیجیتال سابلی بر اساس دسته: هوش مصنوعی، فیلم و سریال، موسیقی و شبکه‌های اجتماعی.",
  alternates: { canonical: "/category" },
};

export default async function CategoryListPage() {
  const { categories } = await getCatalog();
  return <CollectionList title="دسته‌بندی‌ها" collections={categories} basePath="/category" />;
}
