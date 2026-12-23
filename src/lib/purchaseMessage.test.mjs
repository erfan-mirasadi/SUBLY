import assert from "node:assert/strict";
import { test } from "node:test";
import { purchaseMessage } from "./purchaseMessage.js";
import { contact } from "./site.js";

const product = { name: "Spotify", slug: "spotify" };
const plan = { model: "Duo", months: 1, price: null, estimate: null };

test("the message names the product, plan, period, price and page", () => {
  assert.equal(
    purchaseMessage(product, { ...plan, price: 1_010_000 }),
    [
      "سلام، این اشتراک را می‌خواهم:",
      "محصول: Spotify",
      "پلن: Duo",
      "دوره: ماهانه",
      "قیمت سایت: ۱٬۰۱۰٬۰۰۰ تومان",
      "لینک: https://www.sably.ir/products/spotify",
    ].join("\n")
  );
});

test("an estimate is never written as a final price", () => {
  assert.match(purchaseMessage(product, { ...plan, estimate: 1_010_000 }), /حدود ۱٬۰۱۰٬۰۰۰ تومان/);
  assert.match(purchaseMessage(product, plan), /نیاز به استعلام/);
});

test("the Telegram link carries the whole message", () => {
  const message = purchaseMessage(product, { ...plan, price: 1_010_000 });
  const url = new URL(contact.telegram(message));
  assert.equal(url.origin, "https://t.me");
  assert.equal(url.searchParams.get("text"), message);
});
