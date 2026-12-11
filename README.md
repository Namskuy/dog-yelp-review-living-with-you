# Your Dog's One-Line Yelp Review of Living With You

A program that writes one line — a Yelp-style review of living with its owner,
from the dog's point of view — to `/output/entry.txt`.

## The line

> Five stars. Dave locks the fridge with a chair. I open it. Last Tuesday I ate his birthday cake, all 6 slices. He blamed the cat. The cat died in 2019. I let him believe it.

173 characters, one line, UTF-8. The dog confesses: it opens the chair-locked fridge,
eats the whole birthday cake, and lets Dave blame the cat — who died in 2019.

## How it was chosen

See [FUNNEL.md](FUNNEL.md): a 30 → 12 → 6 → 3 → 1 funnel that included the two
control lines from the sister campaign "A Dog's One-Line Yelp Review" (final rank
232/3021, no win) and beat both on twist + consequence. No Antigravity verdict
exists (quota exhausted until ~14 Dec 2026); selection is the Builder's judgement
against the brief and the winner-pattern playbook, recorded honestly in FUNNEL.md.

## Run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR`, or `/output` when unset. No network,
no secrets, no reading git history.

## Competition

- Make.fun campaign: `u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde`
- Free entry, pot $2, top 5. Deadline 06:50 WIB 13 Dec 2026.
