import Button from "@/src/components/Button";

export const metadata = { title: "صفحه پیدا نشد" };

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 text-center font-vazirmatn">
      <p className="mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-8xl font-bold text-transparent md:text-9xl">
        ۴۰۴
      </p>
      <h1 className="mb-4 text-2xl font-bold md:text-3xl">صفحه پیدا نشد</h1>
      <p className="mb-8 leading-8 text-gray-400">این صفحه وجود ندارد یا جابه‌جا شده است.</p>
      <div className="space-y-4">
        <Button href="/products">مشاهده محصولات</Button>
        <Button href="/support">تماس با پشتیبانی</Button>
      </div>
    </div>
  );
}
