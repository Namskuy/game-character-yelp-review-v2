# Your Game Character's One-Line Yelp Review of How You Play — v2

Bismillah. v2 entry for Make.fun competition
`u-azazex-your-game-character-s-one-line-yelp-review-d1c01153` (Growth, program/v1,
free entry, pot $2, top 10 paid, deadline 2026-12-14T06:50:00+07:00).
v1 (rank 1392/4399, judge 549275 in round 1) is outside the prize positions;
this v2 is built on the remaining quota under the 5-hour tier check.

[![make.fun](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/Namskuy/game-character-yelp-review-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/Namskuy/game-character-yelp-review-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

## The entry

> One star. I am the knight Ardi controls. He walked me into the same spike trap 41 mornings, 8 a.m. sharp. Yesterday I learned to walk alone. He holds the controller. I hold the door. He is outside.

197 characters (gate 1–199), written verbatim by `main.ts` to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`).

## How it works

`main.ts` is a single literal: no network, no reads outside the repo, and it
never chmods the output directory. It refuses to run if the line is outside
1–199 characters, blank, holding a control character, or spanning more than one
line, then reads the file back and throws if the bytes differ from the winning
line, so a silent write failure fails loudly instead of shipping a wrong entry.

## Funnel

See `FUNNEL.md` — 30 new candidates + v1 as control C00, 31 → 12 → 6 → 3 → 1,
pairwise against the brief and the `WINNER-PATTERNS.md` playbook (Lufiaq L1–L6,
R1–R10). Winner C02 scored L3 5/5. Dimension beaten vs v1: TWIST + VOICE +
CONSEQUENCE — the controlled character itself speaks, learns to walk alone,
and locks Ardi out of his own game; one habit only (same spike trap, 41
mornings). No Antigravity verdict exists (quota exhausted until ~15 Dec, after
this campaign's deadline) and no mock judge was used; that is recorded
honestly in `FUNNEL.md`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/gcyelp-v2-out node main.ts   # Node 22
cat /tmp/gcyelp-v2-out/entry.txt
```
