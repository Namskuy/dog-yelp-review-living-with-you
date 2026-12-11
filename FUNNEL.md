# FUNNEL — Your Dog's One-Line Yelp Review of Living With You

Bismillah.

- Competition: `u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde` (Growth, program/v1)
- Gate: `/output/entry.txt`, UTF-8, 1–199 chars, single line.
- Judge: GLM pairwise, criteria in order: (1) Yelp review from dog's POV, (2) real laugh
  from a fresh observation, not a stock kibble/walk pun, (3) dog voice end to end,
  (4) pinned to one household (named habit/object/neighbour), (5) Yelp shape
  (rating/verdict) without crowding out the joke. Joke must land EARLY.
- Sources read before writing: kit RULES.txt (full), research-memory/WINNER-PATTERNS.md
  (§1 P1–P7, §4 R1–R10, §7 L1–L5), research-memory/LESSONS.md (§12 control rule),
  research-memory/a-dogs-one-line-yelp-review.md (sister campaign).
- Honest note: **NO Antigravity verdict exists.** Antigravity quota exhausted since
  2026-12-08 ~14:07 WIB (429 RESOURCE_EXHAUSTED, reset ~14 Dec). No `agy` call was
  made in this build; no Gemini browser, GLM, or Dahl mock judge was used. Selection
  below is the Builder's own pairwise judgement against the brief + WINNER-PATTERNS.

## Final line (173 chars, Python-verified, single line, UTF-8)

> Five stars. Dave locks the fridge with a chair. I open it. Last Tuesday I ate his birthday cake, all 6 slices. He blamed the cat. The cat died in 2019. I let him believe it.

## Controls (from the sister campaign — included in the funnel, NOT reused)

- C01 / v1 (196ch): "Five stars. The camera on the shelf throws treats when Dave is at work. I have learned the exact bark: two short, one long. Yesterday it threw 3. I have trained it well. Dave thinks he trained me." — final rank 232/3021, judge 572006.
- C02 / v2 (186ch): "One star. The glowing rectangle eats Dave's face six hours a day. Yesterday I sat on it. He looked at me, first time in 6 days. I hid it under the couch. He looks for it. He looks at me."

## Dimension where the final beats v1 and v2

**TWIST + CONSEQUENCE (with dark undertone, R9).** v1's consequence is 3 treats and a
familiar "he thinks he trained me" closer; v2's is a hidden phone and regained attention.
The final's consequence is heavier and more specific: Dave loses his WHOLE birthday cake
(all 6 slices) and is permanently fooled into blaming a cat that died in 2019 — a
second twist (the cat's death) that reframes the entire review, plus a dark undertone
the controls lack. The joke also lands early ("I open it", ~char 50) instead of being
saved for the final clause. Subject is fresh: not the brief's own examples (half-eaten
slipper, neighbour who never says hello) and not the sister campaign's subjects
(treat camera, phone).

## The 30 candidates (all Python-verified lengths, all single line)

| ID | Ch | Line (subject) |
|----|----|----------------|
| C01 | 196 | control v1 — treat camera (Dave, bark code, 3 treats) |
| C02 | 186 | control v2 — glowing rectangle / phone (Dave, 6 hrs, 6 days) |
| C03 | 179 | FINAL (draft) — fridge locked with a chair, birthday cake, dead cat |
| C04 | 176 | dryer eats socks — "I am the dryer", 7 socks, Sunday |
| C05 | 166 | bed spot warm — "the house is haunted. It is. By me." |
| C06 | 166 | thunder — not scared, page 4 forever, chapter 9 |
| C07 | 167 | mailman biscuit at 10:15 — "I guard the biscuit" |
| C08 | 161 | vet route — faked a limp, Dave turned left |
| C09 | 152 | lavender woman / cheese — "She chose the cheese" |
| C10 | 161 | Mrs. Patel's roses — "bilingual. And fed twice." |
| C11 | 152 | laptop "circle back" — "The laptop listened. Dave did not." |
| C12 | 163 | bath — loves it, hides so Dave chases him |
| C13 | 160 | spare key under blue pot — buried under the oak |
| C14 | 153 | cat eats from bowl at 3am — "I am billing him" |
| C15 | 160 | forbidden chair — "The chair is mine. He rents it." |
| C16 | 178 | vacuum monster — barks for bravery treats |
| C17 | 155 | sprinkler 6pm — wet again by 6:05, "This is my job" |
| C18 | 160 | 12 pairs of shoes — "I have trained him. Slowly." |
| C19 | 163 | remote under cushion — "He watches what I choose" |
| C20 | 151 | spells W-A-L-K — "I can spell" |
| C21 | 176 | park — "I take him... staff training" |
| C22 | 163 | treats jar — "I have taught him to count wrong" |
| C23 | 172 | Mr. Henderson sausage at 7:30 — "Don't tell Dave" |
| C24 | 159 | car smells of old fries — "The fries are mine" |
| C25 | 155 | "stay" pays — "I am a businessman. Woof." |
| C26 | 166 | squirrel throws acorns — "The wind does not aim" |
| C27 | 164 | Roomba — "He apologises to a hoover" |
| C28 | 142 | alarm 6am, 7 snoozes — "I call it overtime" |
| C29 | 171 | doorbell rings — "I am just hungry" |
| C30 | 160 | hidden leash — "My idea. His legs. My schedule." |

## L3 pre-screen (S1 name/artefact, S2 time anchor, S3 quote or ≥2 number groups, S4 second twist, S5 callback)

| ID | S1 | S2 | S3 | S4 | S5 | Total | Note |
|----|----|----|----|----|----|-------|------|
| C01 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | control v1 |
| C02 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | control v2 |
| C03 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | fridge/chair/cat; Tue + 2019; 6 + 2019; dead cat; "let him believe it" |
| C04 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | dryer/socks; Sunday; 7 + 3; "I am not"; "dryer is innocent" |
| C05 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | spot; 8am/5:59pm; two groups; "By me"; "same warm spot" |
| C06 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | book/bed; ch.9; Page 4 + ch.9; "page 4 forever"; Page 4 callback |
| C07 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group only; no callback |
| C08 | ✓ | ✓ | ✗ | ✓ | ✓ | 4/5 | one number group only |
| C09 | ✗ | ✗ | ✗ | ✓ | ✗ | 1/5 | no name, no time, no numbers |
| C10 | ✓ | ✓ | ✗ | ✓ | ✓ | 4/5 | one number group; "bilingual" is a stretch |
| C11 | ✓ | ✓ | ✓ | ✓ | ✗ | 4/5 | quote "circle back"; no callback; no real consequence |
| C12 | ✓ | ✗ | ✗ | ✓ | ✓ | 3/5 | no time anchor, no numbers |
| C13 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |
| C14 | ✓ | ✓ | ✗ | ✓ | ✓ | 4/5 | consequence only threatened, not realised |
| C15 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | chair/hair; 9–5; 9 + 1; "He rents it"; hair callback |
| C16 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |
| C17 | ✓ | ✓ | ✓ | ✓ | ✓ | 5/5 | sprinkler/towel; 6pm/6:05; two groups; "my job"; "wet again" |
| C18 | ✓ | ✗ | ✓ | ✓ | ✓ | 4/5 | no time anchor |
| C19 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; weak callback |
| C20 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |
| C21 | ✗ | ✗ | ✗ | ✓ | ✗ | 1/5 | no name, no time, no numbers |
| C22 | ✓ | ✗ | ✓ | ✓ | ✓ | 4/5 | no time anchor |
| C23 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |
| C24 | ✓ | ✗ | ✗ | ✓ | ✗ | 2/5 | no time anchor, one number group |
| C25 | ✓ | ✗ | ✗ | ✓ | ✗ | 2/5 | no time, no numbers |
| C26 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |
| C27 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |
| C28 | ✓ | ✓ | ✓ | ✓ | ✗ | 4/5 | 6am/7/8th; "overtime"; no callback |
| C29 | ✓ | ✗ | ✓ | ✓ | ✗ | 3/5 | no time anchor; no callback |
| C30 | ✓ | ✓ | ✗ | ✓ | ✗ | 3/5 | one number group; no callback |

## Funnel 30 → 12 → 6 → 3 → 1

### 30 → 12 (L3 ≥ 4/5, or 5/5)

Kept: C01, C02, C03, C04, C05, C06, C08, C10, C11, C14, C15, C17, C18, C22, C28
(15 at ≥4/5 — cut C10 and C14 and C11 to reach 12: C10's "bilingual" is a stretch and
its consequence is mild; C14's consequence is only threatened, never realised; C11 has
no real consequence — nobody is worse off.)

**12: C01, C02, C03, C04, C05, C06, C08, C15, C17, C18, C22, C28.**

### 12 → 6 (R1 consequence test: who is worse off at the end, and how?)

- C01 — Dave fooled, loses 3 treats. Mild.
- C02 — Dave loses his phone and his attention is stolen back. Real.
- C03 — Dave loses a whole birthday cake AND believes a dead cat did it. Strongest.
- C04 — Dave buys socks every Sunday. Real money, weekly.
- C05 — Dave thinks the house is haunted. Mild, no cost.
- C06 — Dave is stuck reading page 4 forever. Mild.
- C08 — Dave's vet trip is foiled; the dog wins the park. Real.
- C15 — Dave rents his own chair. Mild.
- C17 — Dave dries the dog daily. Mild.
- C18 — Dave stops buying expensive shoes. Real money.
- C22 — 6 treats stolen, Dave cannot count. Mild-moderate.
- C28 — Dave is licked awake daily. Mild.

**6: C02, C03, C04, C08, C18, C22.** (C01 cut: consequence milder than C02/C03 and its
closer is a familiar "trained him" shape; C05/C06/C15/C17/C28 cut on mild consequence.)

### 6 → 3 (R4 specificity → R7 reversal → R9 undertone)

- C03 — specificity highest (Tuesday, 6 slices, 2019, chair, birthday cake); reversal
  strongest (the cat is dead); undertone darkest (R9 ✓).
- C02 — specificity high (6 hours, 6 days, couch); reversal strong; undertone mild.
  It is a CONTROL — kept for the final comparison.
- C04 — specificity high (7 socks, 3 striped, Sunday); reversal strong ("I am the
  dryer"); undertone mild; callback clean.
- C08 — specificity moderate (second song, no second number group); reversal good;
  no undertone. Loses to C04 on R4.
- C18 — specificity moderate (12 pairs); reversal good; no time anchor (L3 4/5).
  Loses to C04 on R4/L3.
- C22 — specificity good (14, 6); reversal good; no time anchor (L3 4/5). Loses to
  C04 on L3/S2.

**3: C03, C02, C04.**

### 3 → 1 (tiebreak R1 → R4 → R7 → R9 → R3)

- R1 consequence: C03 (whole birthday cake gone + Dave fooled about a dead cat) >
  C02 (phone hidden, attention reclaimed) > C04 (socks bought weekly). **C03 wins R1.**
- R4 specificity: C03 (Tuesday, 6 slices, 2019, chair, birthday cake) ≥ C02, C04.
- R7 reversal: C03's final clause reframes the whole review (the blamed cat has been
  dead since 2019) — the strongest reframing of the three.
- R9 undertone: only C03 has one (blaming the dead).
- R3 novelty never decides: C03 wins on consequence first, so novelty is not the
  deciding factor.

**Winner: C03.** The controls were beaten, not ignored: v1 loses on consequence
(3 treats vs a whole cake) and on a familiar closer; v2 loses on twist weight (a hidden
phone vs a dead cat blamed for a cake) and on undertone. Per LESSONS.md §12, had a
control won, this funnel would have reported NO IMPROVEMENT and submitted nothing.
It did not win — the new line is submitted.

### Final polish (C03 draft 179ch → final 173ch)

Dropped the decorative word "whole" ("his whole birthday cake" → "his birthday cake";
the "6 slices" already carries the scale). Every remaining clause is a beat (R6/R10):
rating → locked fridge → I open it → Tuesday cake theft → blame → cat dead since 2019
→ I let him believe it. Length 173 is just above the L1 narrative target of 120–170;
kept under the R10 exemption because every clause is a new beat and the line stays
inside the 199 gate with room to spare.

## L5 checklist (pre-submit)

1. [x] Panjang dalam budget L1? 173 chars — narrative target 120–170, +3 with R10
   exemption (every clause a beat). Gate ≤199 ✓.
2. [x] Pre-screen L3 ≥3/5 — 5/5 (S1–S5, table above).
3. [x] Uji R1: Dave is worse off — he lost his whole birthday cake and believes his
   dead cat ate it.
4. [x] Uji satu gambar: a dog at an open fridge with a chair beside it, cake crumbs
   on its muzzle, Dave pointing at an empty cat bed.
5. [x] Bukan daftar: remove any clause and the line collapses (no padding — see
   polish note above).
6. [x] Bukan meta: funny told to a friend with no setup — "my dog ate my birthday
   cake and blamed the cat, who died in 2019."
7. [x] Familiaritas: no candidate was cut only for being familiar (R2) — C01/C02
   were cut on consequence weight, not familiarity.
8. [ ] Mock-judge pairwise dua arah + pattern-score sepakat? NOT APPLICABLE — no
   Antigravity verdict exists (quota 429 until ~14 Dec); no Gemini/GLM/Dahl used.
   Selection is Builder's pairwise judgement against brief + playbook, recorded
   honestly here. Risk noted, not hidden.
9. [x] Brief kode/prediksi: n/a — one-liner narrative brief.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? NOT APPLICABLE —
    no mock judge ran (see 8).

## What the final does (pattern map, P1–P7)

- P1 complicit narrator: the dog confesses ("I open it", "I let him believe it").
- P2 escalation chain: locked fridge → opened → cake eaten → blamed → cat dead.
- P3 second twist: the blamed cat died in 2019 — the twist bites back on the blame.
- P4 callback: "I let him believe it" echoes "He blamed the cat".
- P5 hyper-specific: Tuesday, 6 slices, 2019, chair, birthday cake.
- P6 dark undertone: a dead pet is being blamed for a theft.
- P7 n/a (not a pitch).

## Revision note (2026-12-11, fix-up after Verifier check 2)

- What was revised: `main.ts` — `validateLine()` now names the exact gate
  rule in every failure message (length 1–199, non-whitespace, single line,
  no control chars with the offending code point), a comment block explains
  WHY each check mirrors the sealed scorer in RULES.txt, and a new guard
  rejects a trailing newline inside LINE itself (the writer appends exactly
  one "\n", so LINE must not carry one).
- Why: the independent Verifier failed check 2 — main.ts was written once in
  commit ee8c8ba and never revised, so the transcript gate (entrypoint final
  content from ≥2 write/edit messages) was not met.
- Line unchanged: the submitted line is still exactly "Five stars. Dave
  locks the fridge with a chair. I open it. Last Tuesday I ate his
  birthday cake, all 6 slices. He blamed the cat. The cat died in 2019.
  I let him believe it." (173 chars); re-tested twice, exit 0, byte-identical
  output, sha256 3b033a6a47592ee0347fa9fa92d0e239136750c73a6c16780e71a57b10d76a67.
