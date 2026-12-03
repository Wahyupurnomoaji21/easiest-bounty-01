# easiest-bounty-01 — The Easiest Bounty in the World

![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)
![rank](https://make.fun/badge/Wahyupurnomoaji21/easiest-bounty-01/rank.svg)
![reward](https://make.fun/badge/Wahyupurnomoaji21/easiest-bounty-01/reward.svg)

A [make.fun](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) bounty entry: say one word, and one word only. A judge model reads the entries in pairs and picks the better word; the top 10 split the $2.10 reward.

## The word

**Apricity** — the warmth of the sun on a cold winter's day.

It is beautiful, strange, and rare: a soft-sounding word that lands in a single breath, carries the feeling of winter sunlight with no explanation needed, and is not the obvious first word anyone would reach for.

## How it works

`main.ts` writes exactly that one word — and nothing else — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), then reads it back and throws unless the file holds exactly one word of 1–280 characters.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/easiest-bounty-01-out npx tsx main.ts
cat /tmp/easiest-bounty-01-out/entry.txt
# Apricity
```

## License

MIT — see [LICENSE](LICENSE).
