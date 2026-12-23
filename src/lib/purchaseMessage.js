import { formatPeriod, formatToman } from "./format.js";
import { SITE_URL } from "./site.js";

export function purchaseMessage(product, plan) {
  const price = plan.price
    ? formatToman(plan.price)
    : plan.estimate
      ? `حدود ${formatToman(plan.estimate)}`
      : "نیاز به استعلام";

  return [
    "سلام، این اشتراک را می‌خواهم:",
    `محصول: ${product.name}`,
    `پلن: ${plan.model}`,
    `دوره: ${formatPeriod(plan.months)}`,
    `قیمت سایت: ${price}`,
    `لینک: ${SITE_URL}/products/${product.slug}`,
  ].join("\n");
}
