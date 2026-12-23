"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { BsSearch } from "react-icons/bs";
import { IoCloseCircle } from "react-icons/io5";

// Arabic keyboards type ي and ك where Persian text has ی and ک.
const normalize = (text) =>
  text.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c]+/g, "");

export default function SearchBar({ items }) {
  const [term, setTerm] = useState("");
  const dialog = useRef(null);
  const close = () => dialog.current.close();

  const query = normalize(term);
  const results = query ? items.filter(({ title }) => normalize(title).includes(query)) : items;

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label="جستجو"
        className="cursor-pointer p-2 text-gray-500 transition-colors duration-300 hover:text-white"
      >
        <BsSearch className="h-5 w-5" />
      </button>
      <dialog
        ref={dialog}
        aria-label="جستجوی محصول"
        onClose={() => setTerm("")}
        onClick={(event) => event.target === event.currentTarget && close()}
        className="fade-up m-0 h-dvh max-h-none w-screen max-w-none bg-[#0E0C15] font-vazirmatn text-white backdrop:bg-black/60 md:mx-auto md:mt-24 md:h-auto md:max-w-lg md:rounded-2xl md:border md:border-[#252134]"
      >
        <div className="p-5">
          <div className="mb-4 flex items-center gap-3">
            <input
              type="search"
              autoFocus
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              aria-label="نام محصول"
              placeholder="نام محصول، مثلا اسپاتیفای"
              className="w-full rounded-xl border border-[#252134] bg-[#15131D] p-3 text-base outline-none focus:border-[#6b5fa8]"
            />
            <button type="button" onClick={close} aria-label="بستن" className="cursor-pointer">
              <IoCloseCircle size={32} />
            </button>
          </div>
          {results.length === 0 ? (
            <p className="p-4 text-center text-sm text-[#ADA8C3]">
              محصولی با این نام پیدا نشد. از{" "}
              <Link href="/support" onClick={close} className="underline">
                پشتیبانی
              </Link>{" "}
              بپرسید.
            </p>
          ) : (
            <ul className="max-h-[70dvh] divide-y divide-[#252134] overflow-y-auto md:max-h-80">
              {results.map(({ slug, title }) => (
                <li key={slug}>
                  <Link
                    href={`/products/${slug}`}
                    onClick={close}
                    className="block p-3 text-sm transition-colors hover:bg-[#1a1825]"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
