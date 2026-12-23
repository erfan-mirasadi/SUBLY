import "server-only";
import { unstable_cache } from "next/cache";
import db from "./db";
import { pickRate, readTgjuQuote } from "./rateRules";

const REFRESH_AFTER_MS = 30 * 60 * 1000;
const LIVE_PROJECT = "spnkwuvimsrrjketymiq";

async function getJson(url) {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

// Both publish Iranian free-market rates. Official government rates must never be added here.
const providers = [
  async function tgju() {
    const { current } = await getJson("https://call1.tgju.org/ajax.json");
    return {
      USD: readTgjuQuote(current.price_dollar_rl),
      TRY: readTgjuQuote(current.price_try),
    };
  },
  async function navasan() {
    const { usd, try: lira } = await getJson(
      "https://raw.githubusercontent.com/HosseinOdd/Navasan-API/main/data/fiat.json"
    );
    const toQuote = ({ value, date }) => ({
      source: "navasan.net",
      isBackup: true,
      toman: Number(value),
      quotedAt: new Date(date * 1000).toISOString(),
    });
    return { USD: toQuote(usd), TRY: toQuote(lira) };
  },
];

async function saveRate({ name, price, quoted_at }, quotes, settings) {
  const { quote, error } = pickRate({
    stored: { toman: price, quotedAt: quoted_at },
    quotes,
    maxAgeHours: settings.max_rate_age_hours,
    maxChangePct: settings.max_rate_change_pct,
  });
  const now = new Date().toISOString();

  // The last good rate stays in place on failure; its price disappears by itself once it is too old.
  const { error: writeError } = await db
    .from("currencies")
    .update({
      ...(quote && { price: quote.toman, source: quote.source, quoted_at: quote.quotedAt }),
      ...(error
        ? { last_error: error, last_error_at: now }
        : { checked_at: now, last_error: null, last_error_at: null }),
    })
    .eq("name", name);
  if (writeError) throw new Error(writeError.message);

  return { currency: name, toman: quote?.toman ?? price, error: error ?? null };
}

export async function refreshRates() {
  const [rates, settings, results] = await Promise.all([
    db.from("currencies").select("name, price, quoted_at").in("name", ["USD", "TRY"]),
    db.from("pricing_settings").select("max_rate_change_pct, max_rate_age_hours").single(),
    Promise.allSettled(providers.map((load) => load())),
  ]);
  if (rates.error ?? settings.error) throw new Error((rates.error ?? settings.error).message);

  const answers = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
  return Promise.all(
    rates.data.map((rate) =>
      saveRate(rate, answers.map((quotes) => quotes[rate.name]), settings.data)
    )
  );
}

export async function refreshRatesIfStale() {
  // A preview may move prices in the staging database, never the live ones.
  const usesLiveDatabase = process.env.NEXT_PUBLIC_SUPABASE_URL.includes(LIVE_PROJECT);
  if (process.env.VERCEL_ENV === "preview" && usesLiveDatabase) return false;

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
