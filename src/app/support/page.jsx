import { FaClock, FaPhoneAlt } from "react-icons/fa";
import Breadcrumbs from "@/src/components/Breadcrumbs";
import ContactLinks from "@/src/components/ContactLinks";
import Section from "@/src/components/section/Section";
import { contact } from "@/src/lib/site";

export const metadata = {
  title: "پشتیبانی و تماس",
  description: "راه‌های تماس با پشتیبانی سابلی در تلگرام، واتساپ و تلفن، و پاسخ پرسش‌های رایج درباره خرید اشتراک.",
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
      "قیمت سایت رسمی سرویس با نرخ آزاد ارز به تومان تبدیل می‌شود و کارمزد سابلی به آن اضافه می‌شود. مبلغ هنگام ثبت سفارش ثابت می‌ماند.",
  },
  {
    question: "چرا بعضی محصولات فقط استعلام قیمت دارند؟",
    answer:
      "بعضی سرویس‌ها محدودیت کشور دارند یا قیمت رسمی‌شان تایید نشده است. برای این‌ها ابتدا شرایط حساب شما را بررسی می‌کنیم.",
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
        <h1 className="mb-8 text-3xl font-extrabold">پشتیبانی سابلی</h1>

        <div className="grid gap-6 rounded-2xl border border-white/10 bg-[#0F0E18]/60 p-6 md:grid-cols-2 md:p-8">
          <div className="space-y-5">
            <p className="flex items-center gap-3 text-sm text-[#ADA8C3]">
              <FaClock aria-hidden /> هر روز، ساعت ۸ تا ۲۰
            </p>
            <p className="flex items-center gap-3">
              <FaPhoneAlt aria-hidden />
              <a dir="ltr" href={`tel:${contact.supportPhone}`} className="text-lg font-bold">
                {contact.supportPhoneLabel}
              </a>
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-sm text-[#ADA8C3]">پیام مستقیم</h2>
            <ContactLinks slug="general" message="سلام، از سایت سابلی پیام می‌دهم." />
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
