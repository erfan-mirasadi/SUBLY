import assert from "node:assert/strict";
import { test } from "node:test";
import { pickRate } from "./rateRules.js";

const quote = (toman, minutesAgo = 1, source = "a") => ({
  source,
  toman,
  quotedAt: new Date(Date.now() - minutesAgo * 60_000).toISOString(),
});
const pick = (current, quotes) => pickRate({ current, quotes, maxChangePct: 7 });

test("accepts a normal move from the first provider", () => {
  assert.equal(pick(289_000, [quote(290_000), quote(291_000, 1, "b")]).quote.toman, 290_000);
});

test("falls back to the second provider when only it answers", () => {
  assert.equal(pick(289_000, [quote(291_000, 1, "b")]).quote.source, "b");
});

test("refuses a jump that only one provider reports", () => {
  const result = pick(289_000, [quote(400_000)]);
  assert.equal(result.quote, undefined);
  assert.ok(result.error);
});

test("accepts a jump that both providers confirm", () => {
  assert.equal(pick(120_000, [quote(289_500), quote(290_000, 1, "b")]).quote.toman, 289_500);
});

test("refuses a value published in Rial by mistake", () => {
  assert.equal(pick(289_000, [quote(2_890_000)]).quote, undefined);
});

test("reports an error when no provider answers", () => {
  const result = pick(289_000, []);
  assert.equal(result.quote, undefined);
  assert.ok(result.error);
});

for (const bad of [0, -5, NaN, undefined]) {
  test(`ignores a broken value (${bad})`, () => {
    assert.equal(pick(289_000, [quote(bad)]).quote, undefined);
  });
}
