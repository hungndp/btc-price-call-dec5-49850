// Bitcoin Price Call — rebuild (r2), 5 Dec 2026.
// Deterministic, Node stdlib only, no network at runtime.
// Writes the price call to $MAKEFUN_OUTPUT_DIR/entry.txt and enforces the gate in code.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "BTC $44,400 at 21:00 WIB, 5 Dec 2026. Two-day crash $59,309 to $43,303 (-27%, -14% in 24h) broke $45,000 with no bounce; momentum points to a retest of the $43,300 low, and the call sits just above it. Wrong if BTC reclaims $47,000 on volume.";

const CALLED_PRICE = 44400;
const INVALIDATION_LEVEL = 47000;

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function priceTarget(text: string): number | null {
  const m = text.match(/\$([\d,]+(?:\.\d+)?)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate: entry must be 1-280 chars, got ${text.length}`);
  }
  const price = priceTarget(text);
  if (price === null || price !== CALLED_PRICE) {
    throw new Error(`gate: expected called price $${CALLED_PRICE}, got ${price}`);
  }
  if (!/21:00 WIB/.test(text) || !/5 Dec 2026/.test(text)) {
    throw new Error("gate: target hour/date (21:00 WIB, 5 Dec 2026) missing");
  }
  if (!/Wrong if BTC reclaims \$[\d,]+ on volume/.test(text)) {
    throw new Error('gate: "Wrong if" invalidation clause missing');
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  checkGate(CALL);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CALL, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== CALL) throw new Error("read-back mismatch");
  console.log(
    `wrote entry.txt: ${CALL.length} chars, ${wordCount(CALL)} words, called price $${CALLED_PRICE}, invalidation $${INVALIDATION_LEVEL}`
  );
}

main();
