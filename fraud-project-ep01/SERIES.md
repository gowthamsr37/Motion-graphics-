# Build a Fraud Detector: locked series rules (Eps 1–12)

**Two videos per episode.** Reel (1080×1920, ~70–90 s): the story only, no code. YouTube (1920×1080): the same story with the code and full detail.

## The cast (never change what they mean)
gold coin = honest payment · red coin in a mask = fraud · gold coin in a mask = a fraud in disguise · detective cat = host · robot guard = the bank's old system · wallet = victim · phone = thief's account · ATM = cash · vault = an episode. Sprites: `public/toys`, rebuilt with `scripts/toys/`.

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
