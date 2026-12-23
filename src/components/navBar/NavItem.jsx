"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const navItemClass =
  "group/item relative block cursor-pointer px-6 py-2 font-vazirmatn text-2xl font-bold text-white/70 transition-colors duration-300 select-none hover:text-white md:px-3 md:text-xs xl:px-6";

export default function NavItem({ item, onClick }) {
  const isActive = usePathname() === item.url;
  return (
    <Link
      href={item.url}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={navItemClass}
    >
      {item.title}
      <span
        className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#DD734F] to-[#B9AEDF] transition-all duration-500 group-hover/item:w-1/3 group-hover/item:opacity-70 ${
          isActive ? "w-1/2 opacity-40" : "w-0 opacity-0"
        }`}
      />
    </Link>
  );
}
