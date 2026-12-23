import "server-only";
import { unstable_cache } from "next/cache";
import db from "./db";
import { pickRate } from "./rateRules";

const REFRESH_AFTER_MS = 30 * 60 * 1000;
const CURRENCIES = ["USD", "TRY"];

async function getJson(url) {
  const response = await fetch(url, {
    cache: "no-store",
    // priceto.day turns away requests that keep Node's default user agent.
    headers: { "user-agent": "exchange-rate-client/1.0" },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

// Both publish Iranian free-market rates. Official government rates must never be added here.
const providers = [
  async function priceToDay(currency) {
    const { price, time } = await getJson(
      `https://api.priceto.day/v1/latest/irr/${currency.toLowerCase()}`
    );
    return { source: "priceto.day (TGJU)", toman: price / 10, quotedAt: time };
  },
  async function navasan(currency) {
    const rates = await getJson(
      "https://raw.githubusercontent.com/HosseinOdd/Navasan-API/main/data/fiat.json"
    );
    const { value, date } = rates[currency.toLowerCase()];
    return {
      source: "navasan.net",
      toman: Number(value),
      quotedAt: new Date(date * 1000).toISOString(),
    };
  },
];

async function refreshCurrency(name, current, maxChangePct) {
  const results = await Promise.allSettled(providers.map((load) => load(name)));
  const quotes = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
  const { quote, error } = pickRate({ current, quotes, maxChangePct });
  const now = new Date().toISOString();

  // The last good rate stays in place on failure; checkout closes by itself once it gets too old.
  const { error: writeError } = await db
    .from("currencies")
    .update(
      quote
        ? {
            price: quote.toman,
            source: quote.source,
            quoted_at: quote.quotedAt,
            checked_at: now,
            last_error: null,
            last_error_at: null,
          }
        : { last_error: error, last_error_at: now }
    )
    .eq("name", name);
  if (writeError) throw new Error(writeError.message);

  return { currency: name, toman: quote?.toman ?? current, error: error ?? null };
}

export async function refreshRates() {
  const [rates, settings] = await Promise.all([
    db.from("currencies").select("name, price"),
    db.from("pricing_settings").select("max_rate_change_pct").single(),
  ]);
  if (rates.error ?? settings.error) throw new Error((rates.error ?? settings.error).message);

  const current = Object.fromEntries(rates.data.map(({ name, price }) => [name, price]));
  return Promise.all(
    CURRENCIES.map((name) =>
      refreshCurrency(name, current[name], settings.data.max_rate_change_pct)
    )
  );
}

export async function refreshRatesIfStale() {
  // Preview deployments share the production database, so they must not move live prices.
  if (process.env.VERCEL_ENV === "preview") return false;

  try {
    const { data, error } = await db.from("currencies").select("checked_at, last_error_at");
    if (error) throw new Error(error.message);

    const isStale = data.some(({ checked_at, last_error_at }) => {
      const lastTry = Math.max(Date.parse(checked_at ?? 0), Date.parse(last_error_at ?? 0));
      return Date.now() - lastTry > REFRESH_AFTER_MS;
    });
    if (isStale) await refreshRates();
    return isStale;
  } catch (error) {
    console.error("Exchange rate refresh failed:", error.message);
    return false;
  }
}

// Static pages may only make uncached requests inside a cached function, which also limits
// visitors to one check every five minutes.
export const refreshRatesInBackground = unstable_cache(refreshRatesIfStale, ["rate-refresh"], {
  revalidate: 300,
});
