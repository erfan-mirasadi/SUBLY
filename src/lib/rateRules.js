const HOUR_MS = 60 * 60 * 1000;
const CLOCK_SKEW_MS = 5 * 60 * 1000;
const MAX_SOURCE_GAP_PCT = 3;

const differencePct = (a, b) => (Math.abs(a - b) / b) * 100;

/**
 * TGJU quotes in Rial and stamps Tehran time, which has no daylight saving. Once the day is over
 * it keeps only the date, so the quote then counts from that midnight: older than it is, never newer.
 */
export function readTgjuQuote({ p, ts }) {
  return {
    source: "tgju.org",
    toman: Number(p.replaceAll(",", "")) / 10,
    quotedAt: new Date(`${ts.replace(" ", "T")}+03:30`).toISOString(),
  };
}

/**
 * Decides whether a fetched quote replaces the stored rate. `quotes` are ordered by preference,
 * and age always means the provider's own quotation time, never the time we asked.
 * Returns the new `quote`, an `error`, or neither when the stored rate is still the right one.
 */
export function pickRate({ stored, quotes, maxAgeHours, maxChangePct, now = Date.now() }) {
  const isRecent = (quotedAt) => {
    const time = Date.parse(quotedAt);
    return time > now - maxAgeHours * HOUR_MS && time <= now + CLOCK_SKEW_MS;
  };
  const isStoredRecent = isRecent(stored.quotedAt);

  const valid = quotes.filter(({ toman }) => Number.isFinite(toman) && toman > 0);
  if (valid.length === 0) return { error: "هیچ منبعی نرخ معتبر نداد" };

  const [best, other] = valid.filter(({ quotedAt }) => isRecent(quotedAt));
  if (!best) return isStoredRecent ? {} : { error: "نرخ همه منبع‌ها قدیمی است" };

  if (isStoredRecent) {
    // The backup source only takes over once the stored rate has expired.
    if (best.isBackup) return {};
    if (Date.parse(best.quotedAt) <= Date.parse(stored.quotedAt)) return {};
  }

  // A big jump is only believed when a second, independent source shows it too. The sources quote
  // in different units (Rial and Toman), so this also catches a factor of ten.
  if (stored.toman && differencePct(best.toman, stored.toman) <= maxChangePct) return { quote: best };
  if (other && differencePct(best.toman, other.toman) <= MAX_SOURCE_GAP_PCT) return { quote: best };

  return {
    error: stored.toman
      ? `تغییر غیرعادی: ${best.toman} تومان در ${best.source}، بدون تایید منبع دوم`
      : `نرخ اولیه ${best.toman} تومان با منبع دوم تایید نشد`,
  };
}
