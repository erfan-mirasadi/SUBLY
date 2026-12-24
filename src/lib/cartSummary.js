import { formatNumber, formatPeriod, formatToman } from "./format.js";

/** `price` is final, `estimate` still has to be confirmed. With neither, nobody knows the price yet. */
export function priceLabel({ price, estimate } = {}) {
  if (price) return formatToman(price);
  return estimate ? `حدود ${formatToman(estimate)}` : "نیاز به استعلام";
}

export function cartTotal(items, prices) {
  const amounts = items.map(({ id }) => prices[id]?.price ?? prices[id]?.estimate);
  if (!amounts.every(Boolean)) return {};

  const total = items.reduce((sum, { quantity }, index) => sum + amounts[index] * quantity, 0);
  return items.every(({ id }) => prices[id].price) ? { price: total } : { estimate: total };
}

export const cartDiscount = (items, prices) =>
  items.reduce((sum, { id, quantity }) => {
    const { price, estimate, oldPrice } = prices[id];
    return oldPrice ? sum + (oldPrice - (price ?? estimate)) * quantity : sum;
  }, 0);

export function cartMessage(items, prices) {
  return [
    "سلام، از سایت سابلی این اشتراک‌ها را می‌خواهم:",
    ...items.map(
      (item, index) =>
        `${formatNumber(index + 1)}. ${item.name}، ${item.model}، ${formatPeriod(item.months)}، ` +
        `${formatNumber(item.quantity)} عدد: ${priceLabel(cartTotal([item], prices))}`
    ),
    `جمع: ${priceLabel(cartTotal(items, prices))}`,
  ].join("\n");
}
