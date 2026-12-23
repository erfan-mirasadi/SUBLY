const MAX_QUOTE_AGE_MS = 5 * 24 * 60 * 60 * 1000;
const MAX_SOURCE_GAP_PCT = 3;

const differencePct = (a, b) => (Math.abs(a - b) / b) * 100;

/**
 * Decides whether a freshly fetched rate can replace the stored one. `quotes` are ordered by
 * preference. A big jump is only believed when a second, independent source shows it too;
 * the sources quote in different units (Rial and Toman), so this also catches a factor of ten.
 */
export function pickRate({ current, quotes, maxChangePct, now = Date.now() }) {
  const usable = quotes.filter(
    ({ toman, quotedAt }) =>
      Number.isFinite(toman) && toman > 0 && now - Date.parse(quotedAt) < MAX_QUOTE_AGE_MS
  );
  const [best, other] = usable;

  if (!best) return { error: "هیچ منبعی نرخ معتبر و به‌روز نداد" };
  if (current && differencePct(best.toman, current) <= maxChangePct) return { quote: best };
  if (other && differencePct(best.toman, other.toman) <= MAX_SOURCE_GAP_PCT) return { quote: best };

  return {
    error: current
      ? `تغییر غیرعادی: ${best.toman} تومان در ${best.source}، بدون تایید منبع دوم`
      : `نرخ اولیه ${best.toman} تومان با منبع دوم تایید نشد`,
  };
}
