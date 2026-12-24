"use client";
import Button from "@/src/components/Button";
import TelegramLink from "@/src/components/TelegramLink";

export default function ErrorPage({ reset }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center gap-4 px-4 text-center font-vazirmatn">
      <h1 className="text-2xl font-bold">مشکلی پیش آمد</h1>
      <p className="mb-4 leading-8 text-gray-400">
        دوباره تلاش کنید. اگر مشکل ادامه داشت به ما پیام بدهید.
      </p>
      <Button type="button" onClick={reset}>
        تلاش دوباره
      </Button>
      <TelegramLink slug="general" message="سلام، در سایت سابلی به خطا برخوردم." />
    </div>
  );
}
