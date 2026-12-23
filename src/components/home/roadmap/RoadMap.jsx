import RoadMapCricle from "./RoadMapCircle";
import RoadMapCards from "./RoadMapCards";
import Section from "../../section/Section";
import Button from "../../Button";
import Heading from "../../ui/Heading";

const steps = [
  {
    id: "0",
    title: "محصول و پلن را انتخاب کنید",
    text: "قیمت تومانی از روی قیمت سایت رسمی و نرخ آزاد ارز حساب می‌شود و پیش از ثبت سفارش آن را می‌بینید.",
  },
  {
    id: "1",
    title: "شرایط حساب شما بررسی می‌شود",
    text: "پیش از پرداخت، کشور و وضعیت حسابتان را بررسی می‌کنیم. اگر فعال‌سازی ممکن نباشد همان ابتدا می‌گوییم.",
  },
  {
    id: "2",
    title: "اشتراک روی حساب خودتان فعال می‌شود",
    text: "رمز عبور شما را نمی‌خواهیم. وضعیت سفارش را هر زمان با کد پیگیری ببینید.",
  },
];

function RoadMap({ products }) {
  return (
    <Section crosses>
      <div className="max-w-6xl mx-auto px-5 md:px-10 lg:px-15 xl:max-w-7xl lg:flex min-h-[600px] lg:min-h-[700px] py-12 lg:py-16">
        <div className="max-w-md">
          <h2 className="text-xl leading-10 md:text-2xl md:leading-10 lg:text-4xl lg:leading-[3.5rem] xl:text-5xl xl:leading-tight mb-4 md:mb-8 font-vazirmatn">
            خرید از سابلی چطور انجام می‌شود؟
          </h2>

          <ul className="max-w-[350px] mb-10 md:mb-11 font-vazirmatn">
            {steps.map((item) => (
              <RoadMapCards key={item.id} item={item} />
            ))}
          </ul>
          <Button href="/products" className="max-w-48">
            همه محصولات
          </Button>
        </div>

        <div className="flex flex-col items-center xl:w-[500px] mt-12 lg:mt-25 lg:items-end">
          <div className="font-light text-sm leading-6 md:text-base mb-22 text-[#757185] md:mb-16 lg:mb-3 lg:w-[320px] xl:mr-65 lg:self-start font-vazirmatn lg:mr-20">
            <Heading
              className="scale-100 md:scale-120 font-bold"
              tag="اشتراک سرویس‌های محبوب دنیا، یکجا"
            />
          </div>

          <RoadMapCricle apps={products} />
        </div>
      </div>
    </Section>
  );
}

export default RoadMap;
