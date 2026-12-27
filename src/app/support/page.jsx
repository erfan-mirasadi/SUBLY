import Link from "next/link";
import { FaClock } from "react-icons/fa";
import Breadcrumbs from "@/src/components/Breadcrumbs";
import TelegramLink from "@/src/components/TelegramLink";
import Section from "@/src/components/section/Section";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "پشتیبانی و تماس",
  description: "تماس با پشتیبانی سابلی در تلگرام و پاسخ پرسش‌های رایج درباره خرید اشتراک.",
  alternates: { canonical: "/support" },
};

const questions = [
  {
    question: "اشتراک روی حساب خودم فعال می‌شود؟",
    answer:
      "بله. سابلی حساب مشترک یا حساب آماده نمی‌فروشد. پیش از پرداخت بررسی می‌کنیم که فعال‌سازی روی حساب شما ممکن باشد.",
  },
  {
    question: "قیمت چطور حساب می‌شود؟",
    answer:
      "قیمت سایت رسمی سرویس با نرخ آزاد ارز به تومان تبدیل می‌شود و کارمزد سابلی به آن اضافه می‌شود. مبلغ نهایی را پیش از پرداخت در تلگرام تایید می‌کنیم.",
  },
  {
    question: "چرا بعضی محصولات فقط استعلام قیمت دارند؟",
    answer:
      "قیمت بعضی سرویس‌ها به شرایط حساب شما بستگی دارد یا هنوز تایید نشده است. برای این‌ها ابتدا شرایط حساب شما را بررسی می‌کنیم.",
  },
  {
    question: "چطور سفارش بدهم؟",
    answer:
      "هر چند پلن که می‌خواهید با دکمه خرید به سبد اضافه کنید و در صفحه پرداخت، دکمه تلگرام را بزنید. فهرست سفارش و قیمت‌ها در پیام آماده است و فقط باید آن را بفرستید.",
  },
  {
    question: "فعال‌سازی چقدر طول می‌کشد؟",
    answer:
      "سفارش‌ها دستی انجام می‌شوند و زمان ثابتی ندارند. زمان تقریبی را پیش از پرداخت به شما می‌گوییم.",
  },
  {
    question: "رمز عبورم را باید بفرستم؟",
    answer: "نه. هیچ‌وقت رمز عبور یا کد ورود حسابتان را برای ما یا دیگران نفرستید.",
  },
];

export default function SupportPage() {
  return (
    <Section className="overflow-hidden" customPaddings>
      <Breadcrumbs items={[{ title: "پشتیبانی", url: "/support" }]} />
      <div className="mx-auto max-w-4xl px-5 py-10 font-vazirmatn md:px-10">
        <div className="rounded-2xl bg-[#0F0E18]/60 p-6 shadow-lg md:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-extrabold">پشتیبانی سابلی</h1>
            <p className="flex items-center gap-2 text-sm opacity-80">
              <FaClock aria-hidden /> ساعت کاری: ۰۸:۰۰ - ۲۰:۰۰ (هر روز)
            </p>
          </header>

          <div className="grid items-start gap-6 md:grid-cols-2">
            <div className="space-y-6">
              <p className="text-lg text-[#D6D4E0]">
                تیم پشتیبانی ما همیشه در دسترس است تا به شما کمک کند. از طریق تلگرام می‌توانید با ما
                تماس بگیرید.
              </p>
              <TelegramLink slug="general" message="سلام، از سایت سابلی پیام می‌دهم." />
            </div>

            <div className="rounded-xl bg-white/5 p-6 text-center">
              <h2 className="mb-3 text-2xl font-bold">ما اینجاییم تا کمک کنیم</h2>
              <p className="mb-6 opacity-75">
                پاسخ سریع، راه‌حل‌های عملی و همراهی تا حل کامل مشکل شما.
              </p>
              <div className="space-y-3">
                <div className="rounded-lg bg-gradient-to-r from-pink-500/20 to-violet-500/20 p-4">
                  <strong className="block">پشتیبانی</strong>
                  <span className="opacity-70">
                    تیم ما در بازه اعلام شده فعال است اما همیشه تلاش می‌کنیم سریع پاسخ دهیم.
                  </span>
                </div>
                <div className="rounded-lg bg-gradient-to-r from-green-500/10 to-blue-500/10 p-4">
                  <strong className="block">پاسخ از طریق پیام‌رسان</strong>
                  <span className="opacity-70">
                    در تلگرام می‌توانید تصاویر و اسکرین‌شات ارسال کنید.
                  </span>
                </div>
              </div>
              <Link
                href="/"
                className="mt-6 inline-block rounded-lg bg-white/10 px-4 py-2 hover:bg-white/20"
              >
                بازگشت به صفحه اصلی
              </Link>
            </div>
          </div>
        </div>

        <h2 className="mt-14 mb-6 text-2xl font-bold">پرسش‌های رایج</h2>
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group p-5">
              <summary className="cursor-pointer font-medium marker:text-purple-400">{question}</summary>
              <p className="mt-3 text-sm leading-7 text-[#ADA8C3]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
