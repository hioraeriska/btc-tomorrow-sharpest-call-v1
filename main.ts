// BTC Tomorrow: Sharpest Price Call Wins — entrypoint.
// Writes the single call for 9 Dec 2026 to /output/entry.txt.
// Anchored live: BTC ~$47,440 at build time (CoinGecko $47,434, Coinbase
// $47,443, 8 Dec 2026 ~00:05 UTC), rebounding off the $40,844 low ahead of
// the Fed's 9 Dec rate decision (25bp hike ~95% priced in; dot plot and
// Warsh press conference are the live catalyst).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: entry.txt must be 1-400 UTF-8 chars. This call is 215 chars:
// two sentences, one direction, one catalyst, one exact invalidation.
const CALL =
  "Tomorrow BTC fades to $44,000 as the Fed's expected 25bp hike lands with a hawkish dot plot and Warsh press conference that drains the relief bounce off the $40,844 low. The call is dead if BTC trades above $48,700.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
