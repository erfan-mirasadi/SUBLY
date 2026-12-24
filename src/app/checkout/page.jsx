import { getPlanPrices } from "@/src/lib/catalog";
import Checkout from "./Checkout";

export const metadata = { title: "تسویه حساب", robots: { index: false } };

export default async function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4 py-14 font-vazirmatn">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-4xl leading-normal font-bold text-transparent md:text-5xl md:leading-normal">
            تسویه حساب
          </h1>
          <p className="text-lg text-gray-400">بررسی نهایی سفارش شما</p>
        </div>
        <Checkout prices={await getPlanPrices()} />
      </div>
    </div>
  );
}
