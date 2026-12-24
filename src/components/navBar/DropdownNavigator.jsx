import Link from "next/link";

export default function DropdownNavigator({ item }) {
  return (
    <div className="group">
      <button
        type="button"
        aria-haspopup="true"
        className="cursor-pointer px-3 py-2 font-vazirmatn text-xs font-bold text-white/90 transition-colors duration-300 group-hover:text-white xl:px-6"
      >
        {item.title}
      </button>
      <div className="invisible absolute top-full left-0 w-full origin-top scale-y-0 bg-[#0E0C15]/85 p-10 font-vazirmatn opacity-0 shadow-lg shadow-white/10 backdrop-blur-xl transition-all duration-300 group-focus-within:visible group-focus-within:scale-y-100 group-focus-within:opacity-100 group-hover:visible group-hover:scale-y-100 group-hover:opacity-100">
        <ul className="mx-auto grid max-w-5xl grid-cols-3 gap-4 lg:grid-cols-4">
          {item.links.map((link) => (
            <li key={link.id}>
              <Link
                href={link.url}
                className="block rounded-xl border border-white/10 p-4 text-center text-base text-white/70 transition-colors duration-300 hover:bg-white/5 hover:text-white"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
