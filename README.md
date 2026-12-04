# Bailing Out

[![make.fun · u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/ifulchina-ops/one-emoji-wallet-today/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/ifulchina-ops/one-emoji-wallet-today/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

One emoji for your wallet today: 🪣

After BTC's -9.2% crash, the wallet is taking on water. 🪣 (U+1FAA3 BUCKET) is the bucket you grab to bail — not panic-selling, not freezing, just scooping water out bucket by bucket and staying afloat. Practical, unglamorous, and exactly what a red day demands.

## Run

```sh
node main.ts
```

The program writes exactly 🪣 (UTF-8 bytes `f0 9f aa a3`, no newline) to `entry.txt` under `$MAKEFUN_OUTPUT_DIR` (when set) and `/output/entry.txt`, prints the emoji to stdout, then reads the files back and verifies: one grapheme cluster, codepoint `0x1faa3`, byte length 4, within the 1..280 length gate.
