# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/hungndp/btc-price-call-dec5-49850/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/hungndp/btc-price-call-dec5-49850/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

One definite Bitcoin price call for 21:00 WIB, 5 Dec 2026, with one case and a checkable invalidation level. Entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on make.fun.

## The call

> BTC $44,400 at 21:00 WIB, 5 Dec 2026. Two-day crash $59,309 to $43,303 (-27%, -14% in 24h) broke $45,000 with no bounce; momentum points to a retest of the $43,300 low, and the call sits just above it. Wrong if BTC reclaims $47,000 on volume.

## Price grounding

Fetched live from CoinGecko at build time, 2026-12-05 04:13 UTC: BTC **$44,508**, 24h change **-14.03%**. Two-day hourly chart: $59,309 (Dec 3) down to a $43,303 low, -27% peak to trough; 24h ago ~$51,990. The overnight slide broke $45,000 with no bounce, so the call sits just above the $43,300 low with $47,000 as the reclaim invalidation.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Deterministic, Node stdlib only, no network at runtime. Writes `entry.txt` (242 chars, inside the 1–280 gate) and enforces the gate in code: char count, USD price, target hour/date, and the "Wrong if" invalidation.

Referral code: `ebjdb2tv`
