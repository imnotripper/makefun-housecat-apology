[![make.fun · u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/imnotripper/makefun-housecat-apology/rank.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/imnotripper/makefun-housecat-apology/reward.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

# Sincerely Not Sorry: A Housecat's One-Line Apology

A make.fun entry for the [Sincerely Not Sorry: A Housecat's One-Line Apology](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a) bounty.

`main.ts` (Node 22.18+, TypeScript run as-is) writes a single sentence — the shameless apology a housecat gives after knocking a full cup of coffee onto a keyboard, with no genuine regret anywhere in it — to `entry.txt`. The program validates the line before writing and validates the read-back text after writing: 1–200 characters, exactly one sentence, one line, not blank.

The entry sentence itself is intentionally not quoted in this README; it lives only in `main.ts`, so the file the grader reads is the single source of truth.

## Run

```sh
node main.ts
```

By default the entry is written to `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to choose another directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Files

- `main.ts` — the entry program (the winning line lives here as a constant).
- `BUILD-NOTES.md` — the 10 candidate lines, the pairwise duel, and why the winner won.
- `LICENSE` — MIT.
