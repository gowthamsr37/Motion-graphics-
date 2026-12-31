# Build a Fraud Detector, Episode 1 (YouTube, 16:9)

"This bank caught only 16 of 8,213 frauds." A cartoon data team at a US bank opens a real project file. 1920×1080, 30 fps, 7:28. Comps: `Film`, `Thumb`.

## Deliverables (`out/`, not committed)
`Fraud_Detector_Ep01_YouTube.mp4`, `.srt`, `_Thumbnail.png`; upload text in `CAPTION.md`; code in `notebook/`.

## How it is built
- `scripts/script.py` writes `voiceover.json` (keyed lines a1…l10); `scripts/gen-voice.py` makes `public/vo` and `src/timeline.json` (words, captions, mouth loudness).
- `src/series/Show.tsx` is the engine for all 12 episodes: cast, sets, `A/E/Q` cues, code panel, captions, chapters. `src/Film.tsx` holds this episode's 12 scenes, `src/SoundTrack.tsx` the mix.
- Sprites: `scripts/toys/`. Score and SFX: `scripts/gen-toy-audio.mjs`.
- `BROWSER=… bash scripts/check.sh [frames]` for contact sheets, `BROWSER=… bash scripts/build.sh` for the final files.

## Accuracy notes
- All numbers come from PaySim (6,362,620 rows) and are re-computed by `notebook/make_notebook.py`.
- PaySim is simulated and names no currency; amounts are treated as dollars. The bank, Mr. Miller's story (row 6351141) and the team are fiction. Disclosed on screen, in the narration (simulation) and in the description.
- Hour = `step % 24`, assuming the file starts at midnight (stated on screen).
- The data does not explain why only 16 transfers were flagged; the film says so. "I was tired" is a joke.
- "Over the limit" = `TRANSFER` and `amount > 200000`: 409,110 rows, 2,740 frauds, 406,370 false alarms.

## Narration

**0:00 The crime**

- Narrator: It's 3 A.M. in Ohio. Mr. Miller is asleep.
- Narrator: His savings are not.
- Narrator: $181,545. The down payment on his first house.
- Narrator: Gone, in one transfer.
- Rulebot: Hmm. Under $200,000. Looks good to me!
- Miller: Where... is my money?
- Narrator: And he's not alone. In one month, thieves hit this bank 8,213 times.
- Narrator: The bank's system caught 16.

**0:27 The bank's request**

- Olivia: 8,213 frauds. We stopped 16.
- Rulebot: Sixteen is my personal best!
- Olivia: Rulebot follows one rule. We need something that learns.
- Olivia: So I want a fraud detection model. Something that checks every payment, and warns us before the money is gone.
- Olivia: Here's one month of our payments. 6.3 million of them, and we already know which ones were fraud.
- Olivia: Catch the thieves. But don't block honest customers.
- Narrator: And that is how real data science starts. Not with code. With a problem, and a pile of data.

**1:01 Meet the team**

- Narrator: So, who solves it? Meet the team.
- Ben: I'm Ben, the data engineer. I get the data, check it, and make sure you can trust it.
- Zoe: I'm Zoe, the data analyst. I ask the data questions, until it confesses.
- Jack: I'm Jack, the data scientist. I turn her clues into a model that can predict.
- Olivia: And I'm Olivia, the fraud manager. I decide if any of this actually helps the bank.
- Narrator: One problem. Four different jobs. Now watch them work.

**1:30 Open the data**

- Jack: Great! Let's train a model.
- Ben: Whoa, whoa. Do you even know what's in this file?
- Jack: ...No.
- Ben: Then we look first. Step one: load it with pandas, and ask for its shape.
- Ben: 6.3 million rows, 11 columns.
- Ben: Every row is one payment. Every column is one fact about it.

**1:50 Understand one payment**

- Ben: Don't stare at six million rows. Open just one.
- Zoe: Wait. That's Mr. Miller!
- Ben: It is. So let's read his row. Step is the hour. The file covers 743 hours, about one month.
- Ben: Type: a transfer. Amount: $181,545.
- Ben: Name orig is who paid. Name dest is who received.
- Ben: Then his balance. Before: $181,545. After: zero.
- Jack: And is fraud says one. That's the answer. Fraud, or not fraud.
- Jack: We call this the label. The model studies the other columns, and learns to predict this one.
- Jack: Learning from examples that have answers. That's supervised learning.
- Ben: And the last one, is flagged fraud, is Rulebot's answer. Zero. He missed it.

**2:39 Can we trust it?**

- Ben: Now, my three checks. Skip them, and everything after this could be wrong.
- Ben: Check one. Is anything missing?
- Ben: Zero missing values.
- Ben: Check two. Is anything repeated?
- Ben: Zero duplicates.
- Ben: Check three. Does anything look strange?
- Ben: 16 payments of zero dollars. And every single one is fraud.
- Jack: Should we delete them?
- Ben: No! Strange is not the same as wrong. Write it down, and ask why.
- Narrator: By the way, this file is a simulation, so it's very clean. Real bank data is messier, and this step can take days.

**3:15 One in 775**

- Jack: Okay, now the big question. How much of this is fraud?
- Jack: 8,213, out of 6.3 million.
- Zoe: That's one in 775.
- Narrator: This is what that looks like. One thief, hiding in this crowd. Can you find him?
- Narrator: There he is.
- Jack: When one group is huge, and the one we care about is tiny, that's called class imbalance.
- Jack: Remember it. It's going to trick someone today.

**3:43 Clue 1: where**

- Zoe: My turn! First question. Where do the thieves hide?
- Zoe: I group the payments by type, and count the fraud in each one.
- Zoe: Payments? Zero. Cash in? Zero. Debit? Zero.
- Zoe: Every single fraud is a transfer, or a cash out.
- Jack: Of course. First, move the victim's money to another account. Then, cash it out.
- Zoe: And transfers are the riskiest. Fraud is four times more common there than in cash outs.
- Jack: So we can drop the other three types. That removes 56% of the rows, and not one fraud.

**4:14 Clue 2: when**

- Zoe: Second question. When do they strike?
- Zoe: I turn the step into an hour of the day, and check the fraud rate for each hour.
- Zoe: Look at that! At 3 A.M., 16% of payments are fraud. Thieves work the night shift!
- Jack: Careful, Zoe. How many frauds happen at 3 A.M.?
- Zoe: 326.
- Jack: And at noon?
- Zoe: 339. Oh. It's the same!
- Jack: The thieves never changed. The customers went to bed.
- Jack: At noon, a thief hides in a crowd of 483,000. At 3 A.M., only 2,000.
- Narrator: So never trust a rate alone. Always look at the count behind it.
- Jack: The hour is still a great clue. It just means something different from what we thought.

**4:59 Rulebot on trial**

- Olivia: Now, Rulebot. Tell us your rule.
- Rulebot: If one transfer is above $200,000, I flag it. Simple!
- Zoe: I checked. 409,110 transfers broke that rule. You flagged 16.
- Rulebot: ...I was tired.
- Narrator: The data never explains why he skipped the rest. But here's the bigger question.
- Olivia: What if he had flagged all of them?
- Jack: Then he catches 2,740 thieves. Only one in three.
- Jack: And he stops 406,000 honest customers. That's 148 for every thief.
- Olivia: Our phones would melt.
- Zoe: And Mr. Miller? He was under the limit. The rule never even looked at him.
- Narrator: One fixed line can't stop thieves who simply walk under it.

**5:43 The 99.87% trap**

- Tim: Guys! Guys! I already built a model. It's 99.87% accurate!
- Olivia: Tim, you're the intern. It's your first day.
- Jack: Tim, how many thieves did it catch?
- Tim: Um... zero.
- Jack: Your model says honest, every single time. And almost everyone is honest, so it's almost always right.
- Jack: That's the accuracy trap. So we ask two better questions.
- Jack: Recall. Out of all the thieves, how many did we catch?
- Jack: Precision. Out of everyone we stopped, how many were really thieves?
- Zoe: Tim's model has a recall of zero. And Rulebot? 0.2%.
- Narrator: Your turn. There are 400 thieves. A model flags 100 payments, and 80 are really fraud. What's the recall?
- Narrator: 80 out of 400. 20%. If you said 80%, that was the precision.

**6:36 The mission**

- Olivia: Good work, team. So here's the mission. Beat 16, without blocking honest customers.
- Narrator: So, what did we learn today? First, understand the problem and the data, before you build a model.
- Narrator: Two. Fraud is rare. That's class imbalance.
- Narrator: Three. Check the rate, and the count.
- Narrator: Four. Don't trust accuracy alone. Check recall, and precision.
- Narrator: Here's your homework. What's the average amount of a fraud, and of an honest payment? Post your answer in the comments.
- Zoe: Wait, everyone. Look at this. Almost 98% of the thieves did the exact same thing.
- Zoe: And not one honest customer did.
- Jack: What did they do?
- Narrator: That's episode two. The full code is linked below. Subscribe, and I'll see you there.
