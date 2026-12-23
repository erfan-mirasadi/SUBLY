import Link from "next/link";
import clsx from "clsx";
import Spinner from "./ui/Spinner";

const inner =
  "flex h-full w-full items-center justify-center gap-2 rounded-md bg-[#0E0C15]/97 px-4 text-center font-vazirmatn text-base text-white md:text-lg";

export default function Button({ children, href, loading = false, disabled, className, ...props }) {
  const isDisabled = loading || disabled;
  return (
    <div
      className={clsx(
        "h-11 rounded-md bg-conic-gradient p-px transition duration-300 ease-in-out",
        isDisabled ? "opacity-60" : "hover:scale-99",
        className
      )}
    >
      {href ? (
        <Link href={href} className={inner} {...props}>
          {children}
        </Link>
      ) : (
        <button
          disabled={isDisabled}
          className={clsx(inner, isDisabled ? "cursor-not-allowed" : "cursor-pointer")}
          {...props}
        >
          {loading ? <Spinner size={22} /> : children}
        </button>
      )}
    </div>
  );
}
