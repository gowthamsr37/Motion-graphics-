"""The narration. (key, shot, speaker, text, pause). {spoken|shown} = what the voice says | what the caption shows.
Shots that start with "p:" are teaching panels (no music); the others are photo shots."""
A, S, M, B, T, N = "amy", "sam", "mia", "ben", "tim", "n"
L = [
 ("a1", "city", N, "October {fourteenth|14th}.", .45), ("a2", "city", N, "While the city sleeps,", .12), ("a3", "hacker", N, "somebody is emptying bank accounts.", .55),
 ("a4", "joe", N, "Joe finds out at breakfast.", .3), ("a5", "joe", N, "{Nine thousand, nine hundred and ninety dollars|$9,990}. Gone.", .8),
 ("a6", "count", N, "By the end of the month, {five hundred and twenty|520} payments are stolen.", .3), ("a7", "count", N, "The bank's alarm catches {eight|8}.", .85),
 ("a8", "room", N, "The CEO asks one simple question. How much did we lose?", .5), ("a9", "room", N, "Finance says, {two point two million dollars|$2.2 million}.", .22), ("a10", "room", N, "The fraud team says, {one point four million|$1.4 million}.", .4),
 ("a11", "mia", N, "And Mia, the junior data scientist, gets {eight hundred and forty thousand|$840,000}.", .55), ("a12", "room2", N, "One file. Three different answers.", .8), ("a13", "title", N, "This is case one. The data is lying.", 2.2),

 ("b1", "amy", N, "Amy runs the bank's fraud department.", .25), ("b2", "amy", A, "The CEO wants one number by five o'clock. And I have to defend it.", .45),
 ("b3", "hand", N, "So she hands the case to Sam, who leads the data and AI team.", .35), ("b4", "sam", S, "Then we don't start with the thief. We start with the file.", .5),
 ("b5", "mia1", N, "You will work this case with Mia. By the end, you will know how to clean a messy file, step by step.", .3), ("b6", "mia1", N, "The same file is in the description, so you can try every step.", .6),

 ("c1", "work", N, "Rule one. Never trust a new dataset. Open it, and look.", .4), ("c2", "p:head", N, "Every row is one payment. {Almost fifty three thousand rows|52,949 rows}, and {thirteen|13} columns.", .35),
 ("c3", "p:head", N, "Who paid. When. How much. And from which device.", .35), ("c4", "p:head", N, "The last column is the important one. If it says one, the payment was stolen.", .5),
 ("c5", "p:wall", N, "So Mia keeps only the stolen payments, and adds up the amounts.", .9), ("c6", "mia2", M, "That is not a number. That is a wall.", .5),
 ("c7", "sam2", S, "Don't argue with the file. Ask it what it thinks an amount is.", .5), ("c8", "p:types", N, "Every column has a type. And here, amount is not a number. It is text.", .35), ("c9", "p:types", N, "So Python did not add the amounts. It glued them together, like words.", .7),

 ("d1", "clue1", N, "Clue number one. Wrong types.", .5), ("d2", "p:coerce", N, "Mia does what most people do. She forces the column into numbers.", .7), ("d3", "p:coerce", N, "And it works. {Eight hundred and forty thousand dollars|$840,456}. No error. No warning.", .5),
 ("d4", "teach", S, "Good. Now, how many values did you lose on the way?", .6), ("d5", "p:lost", N, "She counts the blanks before, and after.", .6), ("d6", "p:lost", N, "{Thirteen thousand, four hundred and ninety eight|13,498} amounts are gone. Without a word.", .5),
 ("d7", "p:text", N, "Look at one of them. A dollar sign. And sometimes, a comma.", .35), ("d8", "p:text", N, "Python can't read that as a number. And coerce means, if you can't read it, make it blank.", .5),
 ("d9", "ben", N, "Ben, the senior data engineer, knows where they come from.", .25), ("d10", "ben", B, "That's the phone app. It saves money as text.", .45),
 ("d11", "p:app", N, "And that hurts, because more than half of the stolen payments came through the app.", .6),
 ("d12", "p:fix1", N, "So do it in the right order. First, remove the dollar sign and the comma. Then convert.", .4), ("d13", "p:fix1", N, "Then check. New blanks, zero.", .45), ("d14", "p:fix1", N, "And the total jumps to {two point one seven million|$2,165,464}. Exactly what Finance said.", .5),
 ("d15", "found", M, "So Finance is right!", .35), ("d16", "sam3", S, "Finance added up the same rows you did. Did anybody check if a row is in there twice?", .7),

 ("e1", "clue2", N, "Clue number two. Duplicates.", .5), ("e2", "p:days", N, "Count the rows for each day. A normal day has about {sixteen hundred|1,600}.", .4), ("e3", "p:days", N, "And then, there is October {fourteenth|14th}.", .6),
 ("e4", "p:dup", N, "{Almost twelve hundred|1,197} rows are perfect copies. Same payment, same second, same everything.", .5),
 ("e5", "duo", B, "Tim. How many times did you load that file?", .45), ("e6", "tim", T, "It froze the first time. So... twice.", .7),
 ("e7", "p:dup2", N, "The worst night of the month was counted twice. Drop the copies, and the total falls to {one point nine million|$1,896,430}.", .5),
 ("e8", "mia3", M, "Done!", .3), ("e9", "teach2", S, "The copies are gone. But is every row a different payment?", .6),
 ("e10", "p:pair", N, "Look at this one. Two rows. The same payment ID. Less than a minute apart.", .4), ("e11", "p:pair", N, "The app lost its connection, so it tried again. The first try lost the amount. The second try has it.", .5),
 ("e12", "p:first", N, "{Seventeen hundred and fifty two|1,752} rows are like that. Mia's quick fix is to keep the first one.", .4), ("e13", "p:first", N, "But now, {forty six|46} stolen payments have no amount at all.", .5),
 ("e14", "sam4", S, "Why would you throw away the row that knows the answer?", .6),
 ("e15", "p:merge", N, "Better. Group the rows by payment ID. And in every column, keep the first value that is not blank.", .6), ("e16", "p:merge", N, "Now it is one row for one payment. Exactly {fifty thousand|50,000}.", .4), ("e17", "p:merge", N, "Missing amounts drop from {forty six|46} to {ten|10}. And the total is {one point seven million|$1,703,049}.", .6),
 ("e18", "p:coffee", M, "Wait, I found more. Same customer, same shop, same price, same day.", .4), ("e19", "sam5", S, "That's not a duplicate. That's a second coffee.", .8),
 ("e20", "p:coffee2", N, "So before you delete anything, ask one question. What makes a row unique? Here, it is the payment ID.", .7),

 ("f1", "clue3", N, "Clue number three. Missing values.", .5), ("f2", "p:blanks", N, "Some blanks are still there. Ages. States. Devices. And a few amounts.", .5),
 ("f3", "p:drop", N, "The fraud team fixed that with one word. {Drop N A|dropna}. Delete every row that has a blank.", .5), ("f4", "p:drop", N, "That is how they got {one point four million|$1,398,188}.", .45),
 ("f5", "p:drop2", N, "But look at what they deleted. {Twelve percent|12%} of the honest rows. And {forty six percent|46%} of the stolen ones.", .6),
 ("f6", "found2", M, "Why would stolen payments have more blanks?", .5), ("f7", "sam6", S, "Now you are asking the right question.", .6),
 ("f8", "p:device", N, "When the device is known, fewer than one payment in a hundred is stolen.", .4), ("f9", "p:device", N, "When the device is missing, it is almost one in ten.", .6),
 ("f10", "hacker2", N, "Maybe somebody is hiding their phone. That blank is not a hole in the data. That blank is a fingerprint.", .8),
 ("f11", "p:flag", N, "So don't fill it, and don't delete it. Turn it into a new column. Device missing, yes or no.", .6),
 ("f12", "p:mean", N, "And the {ten|10} stolen payments with no amount?", .3), ("f13", "p:mean", M, "Fill them with the average?", .45), ("f14", "p:mean", N, "The average payment is {a hundred and thirty three dollars|$133}. A typical stolen one is {almost twenty three hundred|$2,290}.", .5),
 ("f15", "sam7", S, "We never invent money. If we don't know, we say we don't know.", .8),

 ("g1", "clue4", N, "Clue number four. Impossible values.", .5), ("g2", "p:age", N, "The average customer of this bank is {eighteen|18} years old.", .7), ("g3", "p:age2", N, "So look at the smallest and the biggest value. Minus {nine hundred and ninety nine|999}. And {two hundred and twelve|212}.", .6),
 ("g4", "ben2", B, "The old system can't save a blank. So it writes minus {nine ninety nine|999}.", .5), ("g5", "p:age3", N, "It is a missing value, wearing a mask. More than {a thousand|1,000} of them.", .45),
 ("g6", "mia4", M, "And the customer who is {two hundred and twelve|212}? A vampire?", .4), ("g7", "sam8", S, "A typo.", .7),
 ("g8", "p:age4", N, "Turn impossible ages into real blanks, and the average customer is {forty one|41}.", .55), ("g9", "p:states", N, "Text columns lie too. {Twenty|20} different spellings, for {five|5} states.", .4), ("g10", "p:states", N, "Remove the spaces, use capital letters, and give every state one name.", .8),

 ("h1", "p:fall", N, "Now, follow the money. Mia's first number lost the app.", .3), ("h2", "p:fall", N, "Finance counted one night twice, and the retries too.", .3), ("h3", "p:fall", N, "And the fraud team deleted the evidence.", .6),
 ("h4", "amy2", A, "It's almost five. Do we have a number?", .5), ("h5", "report", M, "{One point seven million dollars, confirmed|$1,703,049, confirmed}. Plus {ten|10} stolen payments, where the amount is still unknown.", .5), ("h6", "report", A, "That, I can defend.", 1.0),
 ("i1", "desk", N, "So, before you trust any dataset, ask four questions.", .35), ("i2", "desk", N, "Are the types right?", .35), ("i3", "desk", N, "What makes a row unique?", .35), ("i4", "desk", N, "Why is it missing?", .35), ("i5", "desk", N, "And, is this value even possible?", .4), ("i6", "desk", N, "Take a screenshot. You will need it in your first job.", .8),
 ("j1", "work2", N, "One thing in this file is still strange. {Two hundred and thirty six|236} payments have a negative amount.", .35), ("j2", "work2", N, "Is it a mistake, or does it mean something? Find out, and tell me in the comments.", .7),
 ("j3", "city2", N, "The data is telling the truth now. In the next episode, we go after the thief.", .5), ("j4", "end", N, "Subscribe, so you don't miss it.", 9.0),
]
