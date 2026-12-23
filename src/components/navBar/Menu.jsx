"use client";
import { useRef } from "react";
import Link from "next/link";
import { IoCloseCircle } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import NavItem, { navItemClass } from "./NavItem";

export default function Menu({ items }) {
  const menu = useRef(null);
  const close = () => menu.current.close();

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => menu.current.showModal()}
        aria-label="باز کردن منو"
        className="cursor-pointer p-2"
      >
        <RxHamburgerMenu size={25} />
      </button>
      <dialog
        ref={menu}
        aria-label="منو"
        className="fade-up m-0 h-dvh max-h-none w-screen max-w-none bg-[#0E0C15]/97 p-5 text-white"
      >
        <button type="button" onClick={close} aria-label="بستن منو" className="cursor-pointer">
          <IoCloseCircle size={35} />
        </button>
        <nav aria-label="منوی موبایل" className="mt-6 flex flex-col items-center gap-2 text-center">
          {items.map((item) =>
            item.links ? (
              <details key={item.id} className="w-full">
                <summary className={`${navItemClass} list-none`}>{item.title}</summary>
                <ul className="mx-auto grid max-w-sm grid-cols-2 gap-3 py-3 font-vazirmatn">
                  {item.links.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.url}
                        onClick={close}
                        className="block rounded-xl border border-white/10 p-4 text-white/80"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <NavItem key={item.id} item={item} onClick={close} />
            )
          )}
        </nav>
      </dialog>
    </div>
  );
}
