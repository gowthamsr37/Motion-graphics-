"""The narration. (key, shot, speaker, text, pause). {spoken|shown} = what the voice says | what the caption shows.
Shots "p:" = Mia's monitor, "b:" = the big wall screen (both teaching, no music); "w:" = the evidence wall; the others are photo shots."""
A, S, M, T, N = "amy", "sam", "mia", "tim", "n"
L = [
 ("a1", "kate", N, "October {twelfth|12th}. {One oh three|1:03} in the morning. Kate is asleep.", .5), ("a2", "phones", N, "Somebody else is not.", .7),
 ("a3", "phones2", N, "{Nine thousand, nine hundred and ninety dollars|$9,990}. Gone.", .5), ("a4", "phones2", N, "Nineteen minutes later, the same amount again.", .4),
 ("a5", "phones3", N, "Then, {four thousand, seven hundred and eighty two dollars|$4,782} more. And Kate is still asleep.", .6),
 ("a6", "night", N, "The bank's alarm says nothing.", .7), ("a7", "atm", N, "In one month, {two hundred and seventy eight|278} people were robbed like this.", .5),
 ("a8", "hood", N, "Nobody has seen the thief's face. But every payment leaves a trace.", .7), ("a9", "title", N, "This is case two. Meet the thief.", 2.2),

 ("b1", "amy", A, "My night team starts at midnight. Tell them who they are looking for.", .5), ("b2", "sam1", S, "We don't have a face. But we have fifty thousand payments.", .5),
 ("b3", "b:dots", N, "In episode one, Sam and Mia cleaned this file. {Five hundred and twenty|520} of those payments were stolen.", .35), ("b4", "both", N, "Now they will use it to describe the thief. In data science, this step is called exploring the data.", .5),
 ("b5", "w:empty", N, "One rule. A clue goes on this wall only if the data proves it.", .8),

 ("c1", "p:neg", N, "First, your homework. {Two hundred and thirty six|236} payments had a negative amount.", .4), ("c2", "p:neg", N, "All of them are online shop payments. And not one of them was stolen.", .4), ("c3", "p:neg", N, "They are refunds. Money going back to the customer. So they stay in the file.", .4),
 ("c4", "sam2", S, "Strange is not the same as wrong.", .7),

 ("d1", "point", M, "I know where the thief is. New York!", .5), ("d2", "p:count", N, "Mia counted the stolen payments in every state. New York has {two hundred and forty nine|249}. Nobody else comes close.", .6),
 ("d3", "sam3", S, "Out of how many?", .8), ("d4", "b:total", N, "New York also has the most payments. Almost {thirty thousand|30,000}. That is more than the other four states together.", .5),
 ("d5", "b:rate", N, "So don't just count. Divide. Stolen payments, divided by all payments. That is the theft rate.", .5), ("d6", "b:rate", N, "And now, New York is the lowest of all five.", .7),
 ("d7", "p:group", N, "In Python, it is one line. Group the rows by state, and take the mean of the fraud column.", .4), ("d8", "p:group", N, "Why the mean? Because stolen is one, and honest is zero. So the average is the theft rate.", .6),
 ("d9", "both2", S, "A count tells you where the people are. A rate tells you where the danger is.", .6), ("d10", "both2", N, "The other four states are almost the same. So the place does not go on the wall.", .8),

 ("e1", "tim", T, "Easy! Thieves go after old people. Everybody knows that.", .5), ("e2", "tim", N, "It is a good guess. So, test it.", .4),
 ("e3", "b:age", N, "Split the customers into age groups. Every group has a rate of about one percent.", .5), ("e4", "b:age", N, "The oldest group even looks safer. But careful. That bar stands on only {four|4} stolen payments.", .5), ("e5", "b:age", N, "Small groups can fool you. So always check how many are inside.", .5),
 ("e6", "sam4", S, "A belief is not a clue. Not until the data agrees.", .8),

 ("f1", "eyes", M, "Okay. Not where, and not who. Then, when?", .5), ("f2", "p:hcount", N, "Count by the clock, and most thefts happen during the day. {Three hundred and thirteen|313}. At night, only {two hundred and seven|207}.", .5),
 ("f3", "eyes2", N, "But this time, Mia knows the trick.", .4), ("f4", "p:hrate", N, "First, she takes the hour out of the time. Then she groups by the hour, and takes the mean.", .6),
 ("f5", "b:hours", N, "And there it is. Between midnight and six, {fourteen|14} out of a hundred payments are stolen.", .5), ("f6", "b:hours", N, "In the rest of the day, less than one. The night is {twenty two|22} times more dangerous.", .6),
 ("f7", "kate2", N, "It makes sense. At night, nobody is awake to read the warning from the bank.", .5), ("f8", "w:1", N, "Clue one. The thief comes at night.", 2.0),

 ("g1", "sam5", S, "Next question. Is a thousand dollars a lot of money?", .5), ("g2", "smile", M, "It depends who you are.", .5),
 ("g3", "p:share", N, "Exactly. This customer pays {one thousand dollars|$998}, and has {forty nine thousand|$48,840}. That is nothing.", .4), ("g4", "p:share", N, "This one pays almost the same, and has only {twelve hundred|$1,232}. That is nearly everything.", .5),
 ("g5", "p:share2", N, "So build a new column. The amount, divided by the balance before the payment.", .5),
 ("g6", "b:greed", N, "Honest customers almost never spend more than half of their balance at once. Fewer than one in a hundred do.", .5), ("g7", "b:greed", N, "But the thief does it in {fifty four percent|54%} of all thefts.", .6), ("g8", "w:2", N, "Clue two. The thief is greedy.", 2.0),

 ("h1", "phones4", N, "Now, remember Kate. Three payments, in only {twenty four|24} minutes.", .4), ("h2", "phones4", N, "The thief has to hurry. When Kate wakes up, it is over.", .5),
 ("h3", "p:gap", N, "So measure the speed. Sort by time. And for every customer, count the minutes since the last payment.", .7),
 ("h4", "b:fast", N, "Two payments within ten minutes. Honest customers do that once in {two hundred|200} times. The thief does it once in {five|5}.", .6), ("h5", "w:3", N, "Clue three. The thief is fast.", 2.0),

 ("i1", "eyes3", M, "And which phone did the thief use?", .5), ("i2", "p:phone", N, "In episode one, a hidden phone was a warning sign. Now, ask one more question. Has this customer ever used this phone before?", .6),
 ("i3", "b:phone", N, "With a phone we know, almost nothing is stolen. With a new phone, more than nine in a hundred.", .4), ("i4", "b:phone", N, "And with a hidden phone, almost ten.", .5), ("i5", "w:4", N, "Clue four. The thief uses a strange phone.", 2.1),

 ("j1", "point2", M, "The night is the worst! So let's block every payment at night.", .5), ("j2", "b:block", N, "That would stop {two hundred and seven|207} thefts. Sounds great.", .5), ("j3", "b:block", N, "But it would also block {twelve hundred and fifty three|1,253} honest payments.", .7),
 ("j4", "rosa", N, "Like this one. Rosa is a nurse. It is {two twenty nine|2:29} in the morning, and she needs {thirty dollars|$30} of medicine.", .4), ("j5", "rosa", N, "Her card is declined. And she did nothing wrong.", .8),
 ("j6", "amy2", A, "I can't say sorry to twelve hundred people.", .5), ("j7", "sam6", S, "One clue is not proof. So how many clues does Rosa have?", .4), ("j8", "both3", M, "Only one.", .4), ("j9", "both3", S, "And Kate's last payment?", .4), ("j10", "eyes4", M, "Three.", .9),

 ("k1", "p:score", N, "That's the idea. Give every payment one point for every clue. Then, group by the points.", .7),
 ("k2", "b:score", N, "Zero clues. One theft in more than {two thousand|2,000} payments.", .4), ("k3", "b:score", N, "One clue. Still only {three|3} in a hundred. That's Rosa.", .4), ("k4", "b:score", N, "Two clues. {Sixty two|62}.", .4), ("k5", "b:score", N, "Three clues. {Ninety nine|99}. And with all four clues, every single one was stolen.", .8),
 ("k6", "w:all", N, "So, meet the thief. Comes at night. Takes more than half. Moves fast. On a phone we don't know.", 1.6),
 ("k7", "b:catch", N, "Look at every payment with two clues or more. You find {three hundred and fifty four|354} of the {five hundred and twenty|520} thefts.", .4), ("k8", "b:catch", N, "And you disturb only {a hundred and thirty eight|138} honest payments. The bank's old alarm caught {eight|8}.", .7),
 ("k9", "team", T, "So, case closed?", .4), ("k10", "team", S, "Not yet. We tested our idea on the same month we learned it from. A new month is the real test.", .8),

 ("l1", "desk", N, "Before you believe any pattern, ask four questions.", .35), ("l2", "desk", N, "Out of how many?", .4), ("l3", "desk", N, "Is it a belief, or does the data agree?", .4), ("l4", "desk", N, "Compared to what is normal?", .4), ("l5", "desk", N, "And, who gets hurt if we are wrong?", .5), ("l6", "desk", N, "Take a screenshot. Good analysts ask these every day.", .8),
 ("m1", "p:home", N, "Your turn. One day in October has far more thefts than any other day. Find it.", .35), ("m2", "p:home", N, "Then tell me. Was it just a busy day, or a dangerous one? You know the trick now.", .7),
 ("m3", "city", N, "One more thing. Kate lost {nine thousand, nine hundred and ninety dollars|$9,990}. Joe lost {nine thousand, nine hundred and ninety dollars|$9,990}. Why always that number?", .5), ("m4", "end", N, "Next time, we look inside the bank's old alarm. Subscribe, so you don't miss it.", 9.0),
]
