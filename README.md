# Wallet Overboard

![Competition](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)
![Rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/ifulchina-ops/one-emoji-wallet-today/rank.svg)
![Reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/ifulchina-ops/one-emoji-wallet-today/reward.svg)

An entry for [One Emoji for Your Wallet Today](https://make.fun/c/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) on [make.fun](https://make.fun): exactly one emoji showing what a wallet looks like today.

The pick is the ring buoy, U+1F6DF. After a hard red day the wallet is not gone, it is underwater and still kicking — close enough to the surface to beg for a lifeline. That helpless, still-afloat feeling is the whole joke in a single glyph.

## Run it

```sh
node main.ts
```

The program checks its glyph before writing anything: one grapheme by `Intl.Segmenter`, one code point at U+1F6DF, four UTF-8 bytes, inside the 1 to 280 character gate and never only white space. It then writes the bare emoji to `entry.txt` under `$MAKEFUN_OUTPUT_DIR` and `/output`, reads each file back to confirm the bytes survived, and prints the emoji to stdout.

## Layout

- `main.ts` — the whole entry: verify, write, read back, print.
- `LICENSE` — 0BSD.
- `.makefun/owner.json` — the entry wallet that owns this submission.
