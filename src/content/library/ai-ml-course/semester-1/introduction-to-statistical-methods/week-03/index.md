---
title: "Week 3"
description: "Conditional probability, the chance of one event once another is known to have happened: its formula and why it never passes 1, the multiplication rule, questions worked on a table of counts and on Venn diagrams with two and three events, independent events with and without replacement, and the law of total probability, used on a gas station and a noisy binary channel."
---

These notes assume you have read [week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/): sample spaces and events, the three definitions of probability, the addition rule and independent events. Read the pages in order. The week holds lecture 3, taught on 14 November. Pages 1 to 4 are about conditional probability, page 5 is an explorer of 49 cases on the three sports of page 4 to practise on, page 6 works problems on independent events, and pages 7 and 8 are about the law of total probability, which week 4 needs for Bayes' theorem.

By the end of the week you should be able to:

- say what $P(B \mid A)$ means, find it with the formula $\frac{P(A \cap B)}{P(A)}$ or as a count in the reduced sample space, and explain why a negative blood test lowers the chance of a disease without taking it to zero
- say why a conditional probability is never more than 1 (its top is a part of its bottom), and why every rule of probability, the complement rule among them, holds inside a condition
- tell $P(B \mid A)$ from $P(A \mid B)$: the same top, divided by the chance of a different event, so the two are far apart when one condition is much larger than the other
- write the chance that three or more events all happen as a chain of conditional probabilities, read it as a path (land in the first event, then in the next given that you are inside the first), and derive the rule from the definition by cancelling each denominator against the factor before it
- say why three events that are independent in pairs need not be mutually independent, using two coins
- solve a question with "given" in it in four steps: find the condition, name the events in words, write the question in notation, then use the formula
- read the chance of both events and the two conditional probabilities off a contingency table, by dividing one cell by the grand total, its row total or its column total
- find the region on top of the fraction in a Venn diagram, including one event inside another, $P(A \cap B') = P(A) - P(A \cap B)$, and "at least one" as the union
- with three events, find a conditional probability whose condition is a union, an intersection or a complement: rewrite the set first, with the distributive law or De Morgan's law, then use the addition and complement rules, and say why the long result still lies between 0 and 1
- write "exactly one", "exactly two", "at least two" and "at most one" of three events in the seven base probabilities, counting each region the right number of times
- multiply chances when events are independent, and say how independence is known: from separate bags, from picks put back, from the problem stating it, or from checking the numbers
- work picks made without replacement on a tree diagram, and say why picks from a large group are nearly independent
- state the law of total probability with its conditions on the events $A_i$, prove it one line at a time, and read the answer as a weighted average of the rates
- say what each condition does in the proof: exhaustive events leave no part of $B$ out, and mutually exclusive ones let the pieces be added with no correction; without the first the sum can come out too small, without the second too large
- turn a word problem into conditional probabilities, find the chance of what is observed by total probability, and turn the condition round to find the chance of its cause, as Bayes' theorem does in week 4
- say why the chance that a received 1 was sent as a 1, 0.864, is lower than the chance that a sent 1 arrives as a 1, 0.95: the two are shares of different wholes

Four pages have demos:

- [Conditional probability on a table of counts: loan defaults by age](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/): tap an age group or the no or yes heading to make it the condition, and watch the same cell divided by the condition's total and by everyone.
- [Conditional probability with Venn regions: a subset, two credit cards and three sports](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/): in Pick a case, tap a case, such as cricket given football or tennis, to see its top filled and its condition outlined on three circles, with the counts and the share.
- [Conditional probability explorer: three events, 49 cases](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/): tap any of 49 cases on the same 100 students to see its regions, its counts and its working from the seven base probabilities.
- [Independent events, worked: two bags, drawing with and without replacement, and spam features](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/): change the size of the group and watch the gap between picking with and without replacement shrink.

**Next:** [week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/): Bayes' theorem, its proof and its use on word problems and on a table of counts, then conditional independence.

## To check

Every page of this week is a draft until it is approved. The voice was approved on week 1's [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The lecturer shared no slides, so the slides were read off the recording, with the red ink written on them typed out.

Where the pages differ from what was said in class, on purpose:

- [Conditional probability: the chance of B once A is known](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): when news that $A$ happened changes the chance of $B$, the two events are dependent; class once called that case independent. $P(B \mid A)$ is read "B given A", as the slide says, where class read it "B by A", and the slash in the slides' $P(B/A)$ means "given". The form $P(A \cap B) = P(A)\,P(B \mid A)$ needs $P(A) \ne 0$; class said $P(B) \ne 0$, which goes with the other form.
- [The multiplication rule: the chance of several events together](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): class said the rule would not be derived formally; the page derives it by the cancellation the drawing in class showed. Class dropped the condition in $P(C \mid A \cap B)$ because $C$ is independent of $A$ and of $B$; that needs $C$ independent of $A \cap B$, which independence in pairs does not give, as two coins show.
- [Conditional probability on a table of counts: loan defaults by age](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/): the young who did not default are 10,503; 3,586 was read, which is the number who did. The chance of both is over everyone, 46,687; 38,130 was written first and struck out, and $\frac{27368}{38130}$ is in fact the answer to part (b). The page keeps the slide's letters, $A$ for not defaulting and $B$ for middle-aged, which class first used the other way round. Part (a) is 0.85 from the counts; dividing the rounded 0.59 by 0.69 gives 0.86. $P(A)$ is 0.82, said once as 80.
- [Conditional probability with Venn regions: a subset, two credit cards and three sports](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/): the answers 0.0833 (example 2) and 0.5 (part a) were not said aloud and are worked out. The bottom of part (b) is $P(A)$, said once as $P(B)$. The top of part (c) is $P(B) - P(A \cap B)$, said as "probability of B minus probability of A". The sentences that interpret parts (b) to (d), which the task asks for, were not said, and the page gives them.
- [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/): with a second L card in bag 1 the draws stay independent, as said in class, but the chance of two Ls changes to $\frac{1}{18}$. One pick is right-handed with chance 0.9067, heard as "5907"; cubing the rounded 0.907 gives 0.746, against the exact 0.7453. "1 minus 0.008" was said; it is 1 minus 0.00081. Without replacement, "all three right-handed" follows one path, where class weighed two branches. Slide 20's bar over the whole of $P(A \cup B)$ belongs over the event, and the page writes $P((A \cup B)^c)$.
- [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/): the last factor of the law is $P(A_k)$, said as "probability of $B_k$". Intersection distributes over union; class first said it the other way round. Mutually exclusive needs every pair to share nothing, as slide 22 has it; slide 23 asks only that all of them together share nothing. The start of slide 24's tree, labelled $B$, is the whole sample space. Slide 22's ink $P(A \cap A_1)$ should read $P(B \cap A_1)$. Nothing is assumed about $B$, including whether it depends on the $A_i$, which the answers in class left loose. Class said the proof fails without exhaustive events; the page says it does, and that the same sum holds when the events only cover $B$, the form week 4's Bayes' theorem uses.
- [A noisy binary channel: total probability, and turning a condition round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/): a sent 1 arrives as a 1 with probability 0.95, read once as 0.9. The answers 0.44 and 0.864 were not said aloud; slide 30 gives 0.863, and $\frac{0.38}{0.44} = 0.8636$ rounds to 0.864.

Added beyond the class, to confirm you want them:

- a clinic of 20 people with made-up counts, 8 with a disease and 1 false negative, as the running example; conditioning as a SQL `WHERE` clause; and the complement rule inside a condition (page 01)
- 100 sign-ins, made up, as the running example for the rule, with a fourth event for the rule on $n$ events; the name chain rule of probability, told apart from the chain rule of calculus; a query planner that multiplies the shares of a city and a PIN code as if they were independent; pairwise and mutual independence with two coins; two aces from a deck; and the rule inside a condition, which week 4 uses for Naive Bayes (page 02)
- the name contingency table and the `GROUP BY` that makes one; two more questions on the loan table, worked under Answers; recall and precision as the same pair of directions; and the demo (page 03)
- the complement rule as a check on part (b); the Java `removeAll` for taking one set from another; and why parts (a) to (c) all come out at 0.5: the two cards are independent (page 04)
- the chance with a second L card; example 5 without replacement worked in full on a tree, with the second adult's chance by total probability; why a large group is nearly independent, with a figure and the demo; the complement check on the spam features and its derivation; what flagging 76 percent of email means; a line on Naive Bayes; and answers to the three practice problems of slide 21 (page 06)
- 200 customers drawn as a grid; a false positive rate by source of mail; the name partition; the law read as a weighted average, with a cache split over shards; the section on the weaker condition, shown on one die; the full gas station tree; and three mixes of customers in one figure in place of the proposed slider demo (page 07)
- the tree, the 100 signals and the table of the four outcomes laid out like a confusion matrix; the channel's recall and precision; an alert on a sign-in service; and an answer to the question on real uses, which class put off (page 08)

Things a writer or checker was unsure of:

- Page 08 writes $P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$ for the channel, as class did, and names Bayes' theorem without stating it in general. Say if that formula already counts as stating it.
- Page 07 takes the gas station's shares adding to 100 percent as showing that the three kinds of gas are exhaustive. Strictly, that shows their union has probability 1, which is all the law needs.
- Page 04's Venn regions use a faint accent fill in the dark theme, with a dashed outline as the second cue, and its 0.25 labels sit close to the arcs at 375 wide.
- Page 04 says the examples are numbered across the week, with example 1 the loan table, but page 03 never calls its table example 1.
- Pages 03, 06 and 07 run long: about 2,950, 2,600 and 2,830 words of prose, against the 2,000 to 2,500 aimed for. Page 04 is longer still; see below.
- Page 04's demo, Pick a case, follows the light or dark theme, and the Atelier says demos do not. Say which should change.

The loan table in page 03 is drawn as a figure, with the age groups down the rows, because as a table it needed a sideways swipe at 320 wide.

After the pages were written from the recording and the transcript, your study chat about this lecture was folded into five of them. The pages never mention it: each point it raised is taught where it comes up. What went where:

- Page 01: why a conditional probability never passes 1 (the overlap is a part of the condition); why every rule of probability holds inside a condition (the chances given one event meet the three axioms); and $P(A \mid B)$ against $P(B \mid A)$ on cricket and football players, the same top over two different wholes.
- Page 02: the rule read as a path, first land in $A$, then in $B$ given that you are inside $A$; and the three-event rule checked on the 100 students who play cricket, football and tennis, in two orders.
- Page 04: a new section on three events, on the same 100 students: conditions that are a union, a complement or both; why the distributive law comes before the addition rule, so the union never "turns into" an intersection; De Morgan's law; why a long expression still cannot pass 1; and the demo Pick a case, of the kind your chat built.
- Page 07: what each condition does in the proof, what goes wrong without each (the sum too small or too large), which groupings are a partition and which are not, and the law checked on the students, with football and no football as the partition.
- Page 08: the channel drawn as areas in a square of area 1, and a section on why 0.864 is lower than 0.95.

Added in that revision from neither the class nor your chat as it stood, to confirm you want them:

- the cricket and football example uses 50, 10 and 8 students; the chat's 80, 10 and 8 make the two sports independent, since 0.8 times 0.1 is 0.08, so knowing one would tell nothing about the other (page 01)
- the reason 0.864 is below 0.95, in full: a 0 flips twice as often as a 1 is lost, and 0s are sent 1.5 times as often, so the 0.06 of false 1s is three times the 0.02 of lost 1s; the chat gave only the second half, that 0s are sent more often (page 08)
- the Java tests `a && (b || c)` and `!a && !b` for the distributive law and De Morgan's law (page 04), and a die where an overlap and a gap cancel, so a sum equal to $P(B)$ does not prove a partition (page 07)

Page 04 is about 3,150 words, of which the three-event section is about 760. Its checker judged that the section would read better as a page of its own. You decided on 14 December to keep it in page 04.

Every question asked in class is answered in a page or under Course notes.

Changed on 20 December:

- [Conditional probability explorer: three events, 49 cases](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/) was rebuilt from your own explorer, with all 49 of its cases, each drawn, counted and worked out. Two things did not carry over: its Shuffle button, which drew new counts, and its fixed colours; the page uses the site's colours and follows the light or dark theme. The table names each region in place of the A, B and C tick columns and the probability column. It is the first page on the site whose figure carries its own script. It needs a finger test on a phone.
- Week 2's [Try it on one die](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/#try-it-on-one-die) section and the clinic figure in [page 01](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) were reworked after you read them, with a table of the clinic's counts added under the figure.

All four demos need to be tried with a finger on a phone. Pick a case on page 04 and the explorer on page 05 are new and have been tapped only in a desktop browser at phone widths.

## Course notes

- A student asked whether screenshots of the slides may be taken. The lecture went on, which suggests yes.
- The case without replacement in example 5 was left for the class and is worked in full on [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/), as are the practice problems of slide 21. Go through the other examples and the exercise problems in the deck.
- The lecture closed with a summary: conditional probability, independent events and total probability. The next class is on Bayes' theorem, called a very important theorem.
- Printouts of the slides are not allowed in the EC-2 exam, which is closed book. The comprehensive exam is open book: the operations team will hand out the slides, watermarked, to print and bring.
- Any calculator except a programmable one is allowed, scientific ones included. This settles what [week 2's notes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/) left unclear.
- In the exam, write one or two steps that show how the answer was reached; the steps carry marks.
- The EC-2 exam covers the first eight lectures. EC-3 covers the whole course, all 16 lectures.
- The class discusses the course in a messaging group where question papers are shared, which confuses some students. The advice: discuss among yourselves, write to the lecturer or the section's learning facilitator with a problem, and practise the problems, since a new idea that seems understood is soon forgotten without practice.
- The slides are on Taxila, the course site. The copies with ink on them were not saved this time and will be uploaded from the next class on.
