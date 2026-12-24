import assert from "node:assert/strict";
import { test } from "node:test";
import { cartDiscount, cartMessage, cartTotal, priceLabel } from "./cartSummary.js";
import { contact } from "./site.js";

const plus = { id: 1, name: "ChatGPT", model: "Plus", months: 1, quantity: 2 };
const duo = { id: 2, name: "Spotify", model: "Duo", months: 12, quantity: 1 };

test("the message lists every product with its plan, period, quantity and price", () => {
  const prices = { 1: { price: null, estimate: 7_740_000 }, 2: { price: 1_000_000, estimate: null } };
  assert.equal(
    cartMessage([plus, duo], prices),
    [
      "سلام، از سایت سابلی این اشتراک‌ها را می‌خواهم:",
      "۱. ChatGPT، Plus، ماهانه، ۲ عدد: حدود ۱۵,۴۸۰,۰۰۰ تومان",
      "۲. Spotify، Duo، سالانه، ۱ عدد: ۱,۰۰۰,۰۰۰ تومان",
      "جمع: حدود ۱۶,۴۸۰,۰۰۰ تومان",
    ].join("\n")
  );
});

test("a total is final only when every price in it is", () => {
  const prices = { 1: { price: 100, estimate: null }, 2: { price: 50, estimate: null } };
  assert.deepEqual(cartTotal([plus, duo], prices), { price: 250 });
  assert.deepEqual(cartTotal([plus, duo], { ...prices, 2: { price: null, estimate: 50 } }), {
    estimate: 250,
  });
});

test("the discount counts every copy of a discounted plan", () => {
  const prices = {
    1: { price: null, estimate: 900, oldPrice: 1000 },
    2: { price: 50, estimate: null, oldPrice: null },
  };
  assert.equal(cartDiscount([plus, duo], prices), 200);
});

test("there is no total while a price is unknown or a plan is gone", () => {
  const prices = { 1: { price: 100, estimate: null } };
  assert.deepEqual(cartTotal([plus, duo], prices), {});
  assert.deepEqual(cartTotal([plus, duo], { ...prices, 2: { price: null, estimate: null } }), {});
  assert.equal(priceLabel(cartTotal([plus, duo], prices)), "نیاز به استعلام");
});

test("the Telegram link carries the whole message", () => {
  const message = cartMessage([plus, duo], {});
  const url = new URL(contact.telegram(message));
  assert.equal(url.origin, "https://t.me");
  assert.equal(url.searchParams.get("text"), message);
});
