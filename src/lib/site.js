export const SITE_URL = "https://www.sably.ir";
export const SITE_NAME = "سابلی";

const PHONE = "905073542097";

export const contact = {
  supportPhone: "+989121099103",
  supportPhoneLabel: "۰۹۱۲۱۰۹۹۱۰۳",
  telegram: (text) => messageLink(`https://t.me/+${PHONE}`, text),
  whatsapp: (text) => messageLink(`https://wa.me/${PHONE}`, text),
};

function messageLink(url, text) {
  return text ? `${url}?text=${encodeURIComponent(text)}` : url;
}

export const navigation = [
  { id: 1, title: "صفحه اصلی", url: "/" },
  { id: 2, title: "محصولات", url: "/products" },
  { id: 4, title: "دسته بندی", menu: "category" },
  { id: 6, title: "شرکت ها", menu: "company" },
  { id: 5, title: "پشتیبانی", url: "/support" },
  { id: 7, title: "پیگیری سفارش", url: "/order" },
];
