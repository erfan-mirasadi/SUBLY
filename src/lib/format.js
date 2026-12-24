export const toPersianNumbers = (value) =>
  String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);

const persianNumber = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 });
const persianDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" });

export const formatNumber = (value) => persianNumber.format(value).replaceAll("٬", ",");
export const formatToman = (value) => `${formatNumber(value)} تومان`;
export const formatDate = (value) => persianDate.format(new Date(value));

const currencyNames = { USD: "دلار", TRY: "لیر" };
export const formatOfficialPrice = (price, currency) =>
  `${formatNumber(price)} ${currencyNames[currency]}`;

export const formatPeriod = (months) =>
  months === 12 ? "سالانه" : months === 1 ? "ماهانه" : `${formatNumber(months)} ماهه`;

// "اکانت  Spotify (اسپاتیفای)" -> "Spotify"
export const shortTitle = (title) =>
  title.replace(/\(.*?\)/g, "").replace(/^\s*(خرید\s+)?(اکانت|اشتراک)\s+/u, "").trim();

export const toLines = (text) =>
  (text ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
