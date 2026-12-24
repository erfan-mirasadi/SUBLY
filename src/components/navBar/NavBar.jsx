import Link from "next/link";
import Image from "next/image";
import Cart from "../cart/Cart";
import DropdownNavigator from "./DropdownNavigator";
import Menu from "./Menu";
import NavGlass from "./NavGlass";
import NavItem from "./NavItem";
import SearchBar from "./SearchBar";
import { getCatalog, getPlanPrices } from "@/src/lib/catalog";
import { navigation } from "@/src/lib/site";

const toLinks = (path, items) =>
  items.map(({ id, slug, title }) => ({ id, title: title.trim(), url: `/${path}/${slug}` }));

export default async function NavBar() {
  const { products, categories, companies } = await getCatalog();
  const searchItems = products.map(({ slug, title }) => ({ slug, title }));
  const items = navigation.map((item) =>
    item.menu
      ? { ...item, links: toLinks(item.menu, item.menu === "category" ? categories : companies) }
      : item
  );

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <NavGlass />
      <div className="relative mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 lg:px-8 xl:px-10">
        <Menu items={items} />
        <Link href="/" className="flex shrink-0 scale-210 items-center md:max-lg:origin-right">
          <Image
            src="/hero/logo1.webp"
            alt="سابلی"
            width={96}
            height={64}
            className="h-8 w-12"
            priority
          />
        </Link>
        <nav aria-label="منوی اصلی" className="hidden items-center text-shadow-[0_0_6px_black] md:flex">
          {items.map((item) =>
            item.links ? (
              <DropdownNavigator key={item.id} item={item} />
            ) : (
              <NavItem key={item.id} item={item} />
            )
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Cart prices={await getPlanPrices()} />
          <SearchBar items={searchItems} />
        </div>
      </div>
    </header>
  );
}
