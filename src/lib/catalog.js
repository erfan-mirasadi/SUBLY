import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import db from "./db";
import { shortTitle, toLines } from "./format";
import { refreshRatesIfStale } from "./rates";

export const CATALOG_TAG = "catalog";
const MAX_CATALOG_AGE_MS = 60 * 60 * 1000;

async function rows(query) {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

function toPlan(plan, entry, options) {
  return {
    id: plan.plan_id,
    model: entry.model.trim(),
    description: entry.description,
    features: entry.features.split("،").map((feature) => feature.trim()).filter(Boolean),
    notes: toLines(entry.info),
    months: plan.months,
    // A plan switched on without a verified price or a fresh rate falls back to an inquiry.
    status: plan.status === "available" && !plan.is_sellable ? "inquiry" : plan.status,
    price: plan.is_sellable ? plan.selling_price : null,
    estimate: plan.status === "inquiry" && plan.rate_is_fresh ? plan.selling_price : null,
    oldPrice: plan.list_price > plan.selling_price ? plan.list_price : null,
    officialPrices: options
      .filter((option) => option.plan_id === plan.plan_id)
      .map((option) => ({
        price: option.price,
        taxPct: option.tax_pct,
        // Only said when the source says so. No tax on record can also mean that nobody knows.
        includesTax: /tax included/i.test(option.note),
        currency: option.currency,
        url: option.source_url,
        verifiedAt: option.verified_at,
      })),
  };
}

const priceOf = (plan) => plan.price ?? plan.estimate;

async function loadCatalog() {
  // First, so a page is never rebuilt with a rate that is about to be replaced.
  await refreshRatesIfStale();

  const [products, plans, options, categories, companies] = await Promise.all([
    rows(
      db
        .from("product")
        .select("*, product_entry(id, model, description, features, info)")
        .not("slug", "is", null)
        .order("id")
    ),
    rows(db.from("plan_pricing").select("*").neq("status", "hidden").not("months", "is", null)),
    rows(
      db
        .from("plan_purchase_options")
        .select("plan_id, price, tax_pct, currency, source_url, verified_at, note")
        .order("currency", { ascending: false })
    ),
    rows(db.from("category").select("*").order("id")),
    rows(db.from("company").select("*").order("id")),
  ]);

  return {
    loadedAt: Date.now(),
    categories,
    companies,
    products: products.map((product) => {
      const title = product.title.replace(/\s+/g, " ").trim();
      const entries = new Map(product.product_entry.map((entry) => [entry.id, entry]));
      const productPlans = plans
        .filter((plan) => entries.has(plan.entry_id))
        .sort((a, b) => a.months - b.months || a.entry_id - b.entry_id)
        .map((plan) => toPlan(plan, entries.get(plan.entry_id), options));
      const [cheapest] = productPlans.filter(priceOf).sort((a, b) => priceOf(a) - priceOf(b));

      return {
        id: product.id,
        slug: product.slug,
        title,
        type: product.type,
        name: shortTitle(title),
        caption: product.caption?.trim() ?? "",
        explanation: toLines(product.explanation),
        image: product.image_small_url,
        cover: product.image_big_url,
        categoryId: product.category_id,
        companyId: product.company_id,
        plans: productPlans,
        price: cheapest ? priceOf(cheapest) : null,
        oldPrice: cheapest ? cheapest.oldPrice : null,
        isUnavailable:
          productPlans.length > 0 && productPlans.every((plan) => plan.status === "unavailable"),
      };
    }),
  };
}

const getCachedCatalog = unstable_cache(loadCatalog, ["catalog"], {
  revalidate: 300,
  tags: [CATALOG_TAG],
});

// Shared across visitors by the data cache, and across one render by React.
export const getCatalog = cache(async () => {
  const catalog = await getCachedCatalog();
  // The cache hands out its old copy once before renewing it, and after a quiet night that is too old.
  return Date.now() - catalog.loadedAt < MAX_CATALOG_AGE_MS ? catalog : loadCatalog();
});

export async function getProduct(slug) {
  const { products } = await getCatalog();
  return products.find((product) => product.slug === slug);
}

async function pickProducts(slugs) {
  const { products } = await getCatalog();
  return slugs.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean);
}

export const getSliderProducts = () =>
  pickProducts(["apple-music", "HBO-Max", "apple", "chat-gpt"]);

export const getFeaturedProducts = () =>
  pickProducts(["appletvplus", "netflix", "HBO-Max", "spotify", "claude-ai", "chat-gpt"]);

/** What the cart needs to price the plans a visitor picked earlier. */
export async function getPlanPrices() {
  const { products } = await getCatalog();
  return Object.fromEntries(
    products
      .flatMap((product) => product.plans)
      .map(({ id, price, estimate, oldPrice }) => [id, { price, estimate, oldPrice }])
  );
}

/** Uncached on purpose: checkout must show exactly what the database will charge. */
export async function getSellablePrices() {
  const plans = await rows(
    db.from("plan_pricing").select("plan_id, selling_price").eq("is_sellable", true)
  );
  return Object.fromEntries(plans.map((plan) => [plan.plan_id, plan.selling_price]));
}
