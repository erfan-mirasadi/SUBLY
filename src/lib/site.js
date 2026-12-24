export const SITE_URL = "https://www.sably.ir";
export const SITE_NAME = "سابلی";

export const contact = {
  telegram: (text) => `https://t.me/erfanmirasadi?text=${encodeURIComponent(text)}`,
};

export const navigation = [
  { id: 1, title: "صفحه اصلی", url: "/" },
  { id: 2, title: "محصولات", url: "/products" },
  { id: 4, title: "دسته بندی", menu: "category" },
  { id: 6, title: "شرکت ها", menu: "company" },
  { id: 5, title: "پشتیبانی", url: "/support" },
];
