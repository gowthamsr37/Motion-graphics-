"""Reel narration. (key, shot, speaker, text, pause). {spoken|shown}. Shots: "d*" = papers on the desk, "w*" = evidence wall, others = photos."""
N = "n"
L = [
 ("a1", "kate", N, "Kate lost {nine thousand, nine hundred and ninety dollars|$9,990} while she was asleep.", .3),
 ("a2", "phones", N, "{Twenty four minutes later|24 minutes later}, {almost twenty five thousand|almost $25,000} was gone.", .3),
 ("a3", "hood", N, "Nobody saw the thief. But the thief left four clues in the data.", .25), ("a4", "hood", N, "Can you find them?", .5),

 ("b1", "point", "mia", "The thief is in New York!", .3), ("b2", "d0", N, "Mia counted the thefts. New York has {two hundred and forty nine|249}. Nobody else comes close.", .35),
 ("b3", "sam", "sam", "Out of how many?", .45), ("b4", "d1", N, "New York also has the most payments. So don't count. Divide.", .3), ("b5", "d1", N, "Now, New York is the safest of all five.", .5),
 ("c1", "tim", "tim", "Thieves go after old people. Everybody knows that!", .3), ("c2", "d2", N, "The data says no. No age group is hit much more than the rest.", .5),

 ("d1", "eyes", N, "So forget where, and who. Ask when, and how.", .4),
 ("d2", "w1", N, "Clue one. Night. After midnight, {fourteen|14} in a hundred payments are stolen. In the day, less than one.", .45),
 ("e1", "w2", N, "Clue two. Greedy. Half of the thefts take more than half of the balance. Honest customers almost never do.", .45),
 ("f1", "phones3", N, "Now remember Kate. Three payments, in {twenty four|24} minutes.", .3), ("f2", "w3", N, "Clue three. Fast. {One in five|1 in 5} thefts comes within ten minutes of the last payment. For honest people, {one in two hundred|1 in 200}.", .45),
 ("g1", "w4", N, "Clue four. A strange phone. It is new for this customer, or it hides its ID.", .5),

 ("h1", "rosa", N, "So, block every payment at night? No. This is Rosa, a nurse. It is {two twenty nine|2:29} AM, and she needs medicine.", .3), ("h2", "rosa", N, "She has one clue. And she is honest.", .5),
 ("i1", "d3", N, "One clue is not proof. So count them. With one clue, only {three|3} in a hundred are stolen.", .3), ("i2", "d3", N, "With two clues, {sixty two|62}. With three, {ninety nine|99}.", .55),
 ("k1", "wall", N, "So, meet the thief. Comes at night. Takes more than half. Moves fast. On a strange phone.", .5),
 ("j1", "team", N, "Two clues or more finds {three hundred and fifty four|354} of the {five hundred and twenty|520} thefts. The bank's old alarm found {eight|8}.", .5),

 ("l1", "d4", N, "Save these four questions.", .2), ("l2", "d4", N, "Out of how many?", .2), ("l3", "d4", N, "Is it a belief, or data?", .2), ("l4", "d4", N, "Compared to what is normal?", .2), ("l5", "d4", N, "And who gets hurt if we are wrong?", 1.5),
 ("m1", "city", N, "One more thing. {Thirty four|34} thefts were for exactly {nine thousand, nine hundred and ninety dollars|$9,990}. Why that number?", .5),
 ("m2", "city", N, "The full case, with all the code, is on my YouTube channel, Curious Data Scientist.", .3), ("m3", "city", N, "Follow, so you don't miss episode three.", 1.6),
]
