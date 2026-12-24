import Link from "next/link";
import Button from "@/src/components/Button";

export const metadata = {
  title: "صفحه پیدا نشد",
  description: "صفحه‌ای که دنبالش هستید پیدا نشد.",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10 text-center font-vazirmatn">
      <p className="mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-8xl font-bold text-transparent md:text-9xl">
        ۴۰۴
      </p>
      <h1 className="mb-4 text-2xl font-bold md:text-3xl">صفحه پیدا نشد!</h1>
      <p className="mb-8 text-lg text-gray-400">
        متأسفانه صفحه‌ای که دنبالش هستید وجود ندارد یا منتقل شده است.
      </p>
      <div className="space-y-4">
        <Button href="/">بازگشت به صفحه اصلی</Button>
        <Button href="/products">مشاهده محصولات</Button>
      </div>
      <p className="mt-8 border-t border-gray-700 pt-8 text-sm text-gray-400">
        اگر فکر می‌کنید این یک خطا است، لطفاً با{" "}
        <Link href="/support" className="text-blue-400 underline hover:text-blue-300">
          پشتیبانی
        </Link>{" "}
        تماس بگیرید.
      </p>
    </div>
  );
}
