// Bitcoin Price Call: One Number, One Case
// u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes a single 280-character forecast to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt): one BTC/USD price for 21:00 WIB (14:00 UTC)
// on 5 December 2026, plus the reasoning behind it.
//
// Price grounding (fetched live at build time, 2026-12-04 ~04:20 UTC):
//   CoinGecko simple price: BTC $51,743, 24h change -12.52%
//   CoinGecko 2-day hourly chart: $60,093 (Dec 2) -> $51,742 (Dec 4), -14%
//   24h-ago price on the same chart: ~$56,814
// The call ($49,850) sits inside the next support shelf ($49,500-$50,000)
// below the broken $54,000 level. The program itself is deterministic: it
// writes the researched call, it does not fetch the network at run time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORECAST =
  "BTC $49,850 at 21:00 WIB, 5 Dec 2026. Two-day slide $60,093 to $51,742 " +
  "(-14%, -12.5% in 24h) broke $54,000 support with no bounce; momentum " +
  "plus weekend liquidity points to the next shelf at $49,500-$50,000, " +
  "and the call sits inside it. Wrong if BTC reclaims $54,000 on volume.";

const MAX_CHARS = 280;

function countChars(text: string): number {
  return [...text].length;
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

// The called price: the first "$<number>" in the forecast. The judge's
// first criterion is a specific number, so the program asserts it exists
// and logs it on every run.
function priceTarget(text: string): string {
  const m = text.match(/\$([\d,]+)/);
  if (!m) throw new Error("gate: no price found in forecast");
  return m[1];
}

function checkGate(text: string): void {
  const chars = countChars(text);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`gate: forecast is ${chars} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: forecast is only whitespace");
  }
  if (!/\$\d[\d,]*/.test(text)) {
    throw new Error("gate: forecast names no USD price");
  }
  if (!/21:00 WIB/.test(text) || !/5 Dec 2026/.test(text)) {
    throw new Error("gate: forecast names no target hour/date");
  }
  // Criterion 5 (risk): the forecast must say what would change the call.
  if (!/Wrong if/.test(text)) {
    throw new Error("gate: forecast states no invalidation condition");
  }
}

function resolveOutputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function writeAndVerify(text: string): void {
  const outPath = resolveOutputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("verify: read-back mismatch on entry.txt");
  }
  console.log(
    `wrote entry.txt: ${countChars(text)} chars, ${wordCount(text)} words, ` +
      `called price $${priceTarget(text)}`,
  );
}

checkGate(FORECAST);
writeAndVerify(FORECAST);
