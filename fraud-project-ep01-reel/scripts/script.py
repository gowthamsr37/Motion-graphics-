"""Reel narration. (key, shot, speaker, text, pause). {spoken|shown}. Shots starting with "d" are evidence on the desk (no music)."""
N = "n"
L = [
 ("a1", "thief", N, "How much did the thief steal?", .22), ("a2", "thief", N, "Three teams checked one file, and got three different answers.", .3),
 ("b1", "d0", N, "Finance says, {two point two million dollars|$2.2 million}.", .18), ("b2", "d0", N, "The fraud team says, {one point four million|$1.4 million}.", .18), ("b3", "d0", N, "And Mia, the junior data scientist, gets {eight hundred and forty thousand|$840,000}.", .35),
 ("b4", "d0", N, "All three are wrong.", .5), ("b5", "d0", N, "And you could make the same mistakes.", .45),

 ("c1", "mia", N, "Mistake one. Mia's number is too small.", .35), ("c2", "d1", N, "The phone app saved money as text, with a dollar sign.", .3), ("c3", "d1", N, "Her code couldn't read those amounts, so it made them blank.", .35),
 ("c4", "d1", N, "{More than thirteen thousand|13,498} amounts, gone. No error. No warning.", .35), ("c5", "d1", N, "So always count the blanks, before and after.", .5),

 ("e1", "tim", N, "Mistake two. Finance's number is too big.", .3), ("e2", "tim", N, "One night, the file froze. So Tim loaded it again.", .35),
 ("e3", "d2", N, "Now the same payments are in there twice.", .3), ("e4", "d2", N, "And when the phone app lost its connection, it sent the payment again.", .35), ("e5", "d2", N, "So ask, what makes a row unique? Here, it is the payment ID. One ID, one payment.", .5),

 ("f1", "amy", N, "Mistake three. The fraud team deleted every row that had a blank.", .35), ("f2", "d3", N, "That removed {twelve percent|12%} of the honest payments. And {forty six percent|46%} of the stolen ones.", .4),
 ("f3", "thief2", N, "Because many stolen payments have no device ID.", .3), ("f4", "thief2", N, "That blank is not a hole in the data. It is a fingerprint.", .55),

 ("g1", "found", N, "Fix all three, and you get the real number. {One point seven million dollars|$1.7 million}.", .5),
 ("h1", "d4", N, "Save these three questions for your next dataset.", .2), ("h2", "d4", N, "Are the types right?", .2), ("h3", "d4", N, "What makes a row unique?", .2), ("h4", "d4", N, "Why is it missing?", 1.7),
 ("i1", "d5", N, "But one mistake is still in this file. This customer is {two hundred and twelve|212} years old.", .45),
 ("j1", "end", N, "The full case, with all the code, is on my YouTube channel, Curious Data Scientist.", .3), ("j2", "end", N, "Follow, so you don't miss episode two.", 1.6),
]
