import assert from "node:assert/strict";
import { test } from "node:test";
import { pickRate, readTgjuQuote } from "./rateRules.js";

const now = Date.parse("2026-12-24T12:00:00Z");
const hoursAgo = (hours) => new Date(now - hours * 3_600_000).toISOString();
const tgju = (toman, hours = 0.1) => ({ source: "tgju", toman, quotedAt: hoursAgo(hours) });
const backup = (toman, hours = 0.1) => ({ ...tgju(toman, hours), source: "navasan", isBackup: true });
const pick = (toman, quotes, { storedHoursAgo = 1, maxAgeHours = 12 } = {}) =>
  pickRate({
    stored: { toman, quotedAt: storedHoursAgo === null ? null : hoursAgo(storedHoursAgo) },
    quotes,
    maxAgeHours,
    maxChangePct: 7,
    now,
  });

test("accepts a normal move from TGJU", () => {
  assert.equal(pick(289_000, [tgju(290_000), backup(291_000)]).quote.toman, 290_000);
});

test("reads TGJU's Rial price and Tehran time", () => {
  assert.deepEqual(readTgjuQuote({ p: "2,895,000", ts: "2026-12-22 19:59:58" }), {
    source: "tgju.org",
    toman: 289_500,
    quotedAt: "2026-12-22T16:29:58.000Z",
  });
});

test("counts a TGJU quote without a time from the start of that day", () => {
  assert.equal(
    readTgjuQuote({ p: "56,300", ts: "2026-12-22 00:00:00" }).quotedAt,
    "2026-12-21T20:30:00.000Z"
  );
});

test("refuses a jump that only one provider reports", () => {
  const result = pick(289_000, [tgju(400_000)]);
  assert.equal(result.quote, undefined);
  assert.ok(result.error);
});

test("accepts a jump that both providers confirm", () => {
  assert.equal(pick(120_000, [tgju(289_500), backup(290_000)]).quote.toman, 289_500);
});

test("does not let a stale quote confirm a jump", () => {
  assert.ok(pick(120_000, [tgju(289_500), backup(290_000, 13)]).error);
});

test("refuses a value published in Rial by mistake", () => {
  assert.equal(pick(289_000, [tgju(2_890_000)]).quote, undefined);
});

test("refuses quotes older than the configured limit", () => {
  const quotes = [tgju(290_000, 13), backup(290_000, 13)];
  assert.ok(pick(289_000, quotes, { storedHoursAgo: 20 }).error);
  assert.equal(
    pick(289_000, quotes, { storedHoursAgo: 20, maxAgeHours: 24 }).quote.quotedAt,
    hoursAgo(13)
  );
});

test("keeps the provider's time on the accepted quote", () => {
  assert.equal(pick(289_000, [tgju(290_000, 5)], { storedHoursAgo: 8 }).quote.quotedAt, hoursAgo(5));
});

test("a repeated response changes nothing while the rate is still valid", () => {
  assert.deepEqual(pick(289_000, [tgju(289_000, 6)], { storedHoursAgo: 6 }), {});
});

test("a repeated response becomes an error once it is too old", () => {
  const result = pick(289_000, [tgju(289_000, 13)], { storedHoursAgo: 13 });
  assert.equal(result.quote, undefined);
  assert.ok(result.error);
});

test("an older quote never replaces a newer stored one", () => {
  assert.deepEqual(pick(289_000, [tgju(280_000, 6)], { storedHoursAgo: 2 }), {});
});

test("refuses timestamps in the future", () => {
  assert.ok(pick(289_000, [tgju(290_000, -1)], { storedHoursAgo: 13 }).error);
});

test("a stored timestamp in the future does not block new quotes", () => {
  assert.equal(pick(289_000, [tgju(290_000)], { storedHoursAgo: -48 }).quote.toman, 290_000);
});

test("accepts the first rate only with two sources", () => {
  const first = { storedHoursAgo: null };
  assert.ok(pick(null, [tgju(289_500)], first).error);
  assert.equal(pick(null, [tgju(289_500), backup(288_000)], first).quote.toman, 289_500);
});

test("the backup waits until the stored rate has expired", () => {
  assert.deepEqual(pick(289_000, [tgju(289_000, 30), backup(288_000)]), {});
  assert.equal(
    pick(289_000, [tgju(289_000, 30), backup(288_000)], { storedHoursAgo: 13 }).quote.source,
    "navasan"
  );
});

test("the backup takes over when TGJU fails", () => {
  assert.equal(pick(289_000, [backup(288_000)], { storedHoursAgo: 13 }).quote.source, "navasan");
});

test("reports an error when every provider fails", () => {
  const result = pick(289_000, []);
  assert.equal(result.quote, undefined);
  assert.ok(result.error);
});

for (const bad of [0, -5, NaN, undefined]) {
  test(`ignores a broken value (${bad})`, () => {
    assert.ok(pick(289_000, [tgju(bad)]).error);
  });
}

test("ignores a broken timestamp", () => {
  const quote = { source: "tgju", toman: 290_000, quotedAt: "not a date" };
  assert.ok(pick(289_000, [quote], { storedHoursAgo: 13 }).error);
});
