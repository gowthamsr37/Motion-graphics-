# Which sampling method? (Data Science Made Simple, cheat sheet)

1080×1920, 30 fps, ~114 s, −14 LUFS. Comp `DSSamp`, stem `Which_Sampling_Method`.
Deliverables (in `out/`, gitignored): `Which_Sampling_Method.mp4`, `Which_Sampling_Method_Cover.png`. Caption: `CAPTION.md`.

Built with the data-driven reel engine: all content (items, scene types, narration) is in `scripts/spec.json`;
`src/data.json` and `scripts/voiceover.json` are generated from it, and `src/scenes/Scenes.tsx` renders the scene types
(hookGrid / hookMyth / item / points / vs / rule / answer / cta). Cover from `src/Cover.tsx` (same data).

## Storyboard and narration
| Scene | Narration |
|---|---|
| s1 hookGrid | Random, stratified, cluster, systematic, or bootstrap. Which sampling method should you use? A bad sample gives you a confident, wrong answer, and most people only know random. Here's the cheat sheet. Save this. |
| s2 item | Simple random sampling: everyone has an equal chance. Like a lottery: pick 1,000 names from all voters. Simple and fair, but small groups can get missed by bad luck. |
| s3 item | Stratified sampling: keep the group proportions. If a college is 70 percent boys and 30 percent girls, your sample keeps the same 70 to 30. Every group is represented. It's also how we split imbalanced data for training. |
| s4 item | Cluster sampling: pick whole groups. Choose 10 random apartment complexes, and survey everyone inside them. Cheap and fast, but people in one complex can be very alike. |
| s5 item | Systematic sampling: every k-th item. In a factory, test every 50th phone coming off the line. Easy to run, but if the line has a repeating pattern, you get bias. |
| s6 item | Bootstrap: resample your own data, with replacement. Draw from your sample again and again, to see how much a number moves. It gives you error bars without formulas. It's also the bagging in random forest. |
| s7 rule | So here's the rule. Simple and fair: random. Need all groups: stratified. Cheap and spread out: cluster. Items in a line: systematic. How stable is my number: bootstrap. That's the whole cheat sheet. Save this. |
| s8 answer | So remember this. Use random when everyone is reachable. Use stratified when groups matter, or classes are imbalanced. And use bootstrap to measure uncertainty. Save this, so you never pick the wrong sample. |
| s9 cta | Share this with a friend, and follow for more data science made simple! |

## Accuracy notes
- Stratified train/test splitting (e.g. stratify=y) keeps class ratios.
- Cluster sampling has a design effect: within-cluster similarity increases variance.
- Bootstrap: Efron (1979); bagging = bootstrap aggregating (Breiman 1996).

## Rebuild
`cp -al ../ml-day-08-encoding/node_modules . && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
