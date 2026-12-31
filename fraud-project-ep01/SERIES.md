# Build a Fraud Detector: locked series rules (Eps 1–12)

> **NEW LOCKED LOOK (user approved, Dec 2026: "This is super"): realistic true-crime case file. It replaces the toy cartoon, cast, voices and sound described further down.** Reference and engine: `../fraud-project-film-test/`.
>
> - **Pictures:** cinematic AI photos made by the user (teal + amber, 16:9, all screens blank), animated by us with depth camera moves, rain and light. Real rows, code and charts from `../fraud-project-data` go on the monitors (`src/Plate.tsx`). People never lip-sync.
> - **Cast:** Amy (bank's Head of Fraud, stakeholder), Sam (team lead, guides with questions), Mia (junior data scientist), Ben (senior data engineer), Tim (junior data engineer), Joe (customer), Robo (old system, short joke only). Keep faces and clothes the same in every photo.
> - **Voice:** `af_heart` narrator and women, `am_puck` men; about 0.95x; no pitch or robot effects; numbers spoken as words, exact figure on screen.
> - **Sound:** dark drone about 22 dB under the voice, soft hits in the gaps, no music while teaching.
> - **Story:** each data problem is a clue: spot, Mia's quick fix, what goes wrong, Sam's question, decision, code, check. Say "One file. Three different answers." ("Same file" sounds like "Sam file").
> - **From Ep 2 on (user, Dec 2026):** YouTube videos in 4K (`--scale 2`), more cinematic (wide bars in story shots, rack focus, close-ups, rain), and **no photos of people looking at a board** (they feel fake). Teaching happens on a real screen seen over the shoulder; clues go on the evidence wall. Best references: `../fraud-project-ep02-film/`, reel `../fraud-project-ep02-reel/`.
> - **Finished references (Ep 1):** YouTube `../fraud-project-ep01-film/`, reel `../fraud-project-ep01-reel/` (vertical photos + evidence papers on the desk with a red pen; one lesson per mistake; checklist to save; YouTube teaser; ~98 s), thumbnails `../fraud-project-ep01-film/thumb/`.
> - **Episodes:** 1 The data is lying, 2 Meet the thief, 3 Where fraud hides, 4 Clues that snitch, 5 The 99% trap, 6 1 in 96, 7 Three suspects one winner, 8 Caught or missed, 9 Where to draw the line, 10 Why was I blocked, 11 The thief changes tricks, 12 Going live.
> - **Order:** YouTube video first (code and detail), then cut the reel (no code). Label the story and data as made up.

**Two videos per episode.** Reel (1080×1920, ~70–90 s): the story only, no code. YouTube (1920×1080): the same story with the code and full detail.

## The cast (never change what they mean)
gold coin = honest payment · red coin in a mask = fraud · gold coin in a mask = a fraud in disguise · detective cat = host · robot guard = the bank's old system · wallet = victim · phone = thief's account · ATM = cash · vault = an episode. Sprites: `public/toys`, rebuilt with `scripts/toys/`.

## Story world (user, Dec 2026): US audience, YouTube first
A US bank: US names, dollars, US places. Each episode is a real workplace problem told by the team. **Make the YouTube video first, then cut the reel from it.** The Ep 1 reel in this folder predates this and will be replaced.

| Name | Animal | Role |
| --- | --- | --- |
| Olivia | owl | Fraud Manager: sets the goal, decides if it helps the bank |
| Ben | beaver | Data Engineer: loads and checks the data |
| Zoe | fox | Data Analyst: asks the data questions |
| Jack | detective cat | Data Scientist: builds the model |
| Tim | chick | Intern: makes the mistake everyone makes |
| Rulebot | robot guard | the bank's old one-rule system |
| Mr. Miller | wallet | the customer who lost $181,545 |

Voices: one female (`af_heart`: narrator, Olivia, Zoe) and one male (`am_michael`: Ben, Jack, Tim, Mr. Miller, Rulebot with a robot effect), with small pitch shifts. Engine: `../fraud-project-ep01-yt/src/series/Show.tsx`. Dialogue: short lines, one joke per scene, always name the term (label, class imbalance, recall), a quiz, a recap, homework, and a numbers teaser.

## Motion rules
1. Frame 0 is already moving and already asks something. No logo, no intro.
2. One beat = one short sentence (2–4 s) = one new thing happening on screen, with a new 2–5 word headline.
3. The data is the characters: they run, fall and pile up INTO the chart. No text cards, no bullet lists.
4. Transform what is on screen instead of cutting away where possible (crowd → zoom out; noon crowd → 6 coins).
5. Everything pops in with overshoot, lands with a squash or hop, and keeps breathing. Nothing is ever still.
6. A character reacts to every result (guard's red eyes, crying wallet, shocked crowd).
7. Every number on screen comes from the dataset. If a drawing is scaled, say so on screen.
8. A different hook puzzle every episode, answered within 6 s.

## Look and sound
Fredoka; bg #2A1050 → #07020F; gold #FFC02E honest, red #FF3850 fraud, mint #59F0C2 answer, violet #A78BFF system. Badge, tag pill + headline on top, one-line subtitles with the spoken word in gold. `af_heart` 1.05×, `scripts/gen-toy-audio.mjs` (116 BPM pizzicato, D minor → F major), −14 LUFS.

## Ending
"The full code is on my YouTube channel, Curious Data Scientist" → tease the next clue with a number → "Follow, so you don't miss it!"

## Cover
`<Cover ep l1 l2 topic />`: two-line question, coin crowd, thief in front, one big number.
