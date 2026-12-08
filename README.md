# BTC Tomorrow: Sharpest Price Call Wins

A small program whose output is tomorrow's BTC call: one direction, one catalyst, one exact invalidation level.

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hioraeriska/btc-tomorrow-sharpest-call-v1/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hioraeriska/btc-tomorrow-sharpest-call-v1/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

## The call (9 Dec 2026)

> Tomorrow BTC fades to $44,000 as the Fed's expected 25bp hike lands with a hawkish dot plot and Warsh press conference that drains the relief bounce off the $40,844 low. The call is dead if BTC trades above $48,700.

Anchored live at build time: BTC ~$47,440 (CoinGecko $47,434, Coinbase $47,443, 8 Dec 2026 ~00:05 UTC), up ~2.3% in 24h after a ~23% weekly crash to $40,844. The Federal Reserve announces its final 2026 rate decision on Wednesday 9 Dec; a 25bp hike to 4.00–4.25% is ~95% priced in (CME FedWatch), so the mover is the dot plot and Chair Kevin Warsh's press conference.

## Run

```sh
node main.ts
```

Writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
