---
title: "Week 3"
description: "Conditional probability, the chance of one event once another is known to have happened: its formula, the multiplication rule, questions worked on a table of counts and on Venn diagrams, independent events with and without replacement, and the law of total probability, used on a gas station and a noisy binary channel."
---

These notes assume you have read [week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/): sample spaces and events, the three definitions of probability, the addition rule and independent events. Read the pages in order. The week holds lecture 3, taught on 14 November. Pages 1 to 4 are about conditional probability, page 5 works problems on independent events, and pages 6 and 7 are about the law of total probability, which week 4 needs for Bayes' theorem.

By the end of the week you should be able to:

- say what $P(B \mid A)$ means, find it with the formula $\frac{P(A \cap B)}{P(A)}$ or as a count in the reduced sample space, and explain why a negative blood test lowers the chance of a disease without taking it to zero
- tell $P(B \mid A)$ from $P(A \mid B)$: the same top, divided by the chance of a different event
- write the chance that three or more events all happen as a chain of conditional probabilities, and derive the rule from the definition by cancelling each denominator against the factor before it
- say why three events that are independent in pairs need not be mutually independent, using two coins
- solve a question with "given" in it in four steps: find the condition, name the events in words, write the question in notation, then use the formula
- read the chance of both events and the two conditional probabilities off a contingency table, by dividing one cell by the grand total, its row total or its column total
- find the region on top of the fraction in a Venn diagram, including one event inside another, $P(A \cap B') = P(A) - P(A \cap B)$, and "at least one" as the union
- multiply chances when events are independent, and say how independence is known: from separate bags, from picks put back, from the problem stating it, or from checking the numbers
- work picks made without replacement on a tree diagram, and say why picks from a large group are nearly independent
- state the law of total probability with its conditions on the events $A_i$, prove it one line at a time, and read the answer as a weighted average of the rates
- turn a word problem into conditional probabilities, find the chance of what is observed by total probability, and turn the condition round to find the chance of its cause, as Bayes' theorem does in week 4

Two pages have demos:

- [Conditional probability on a table of counts: loan defaults by age](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/): tap an age group or the no or yes heading to make it the condition, and watch the same cell divided by the condition's total and by everyone.
- [Independent events, worked: two bags, drawing with and without replacement, and spam features](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/): change the size of the group and watch the gap between picking with and without replacement shrink.

**Next:** [week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/): Bayes' theorem, its proof and its use on word problems and on a table of counts, then conditional independence.

## To check

Every page of this week is a draft until it is approved. The voice was approved on week 1's [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The lecturer shared no slides, so the slides were read off the recording, with the red ink written on them typed out.

Where the pages differ from what was said in class, on purpose:

- [Conditional probability: the chance of B once A is known](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/): when news that $A$ happened changes the chance of $B$, the two events are dependent; class once called that case independent. $P(B \mid A)$ is read "B given A", as the slide says, where class read it "B by A", and the slash in the slides' $P(B/A)$ means "given". The form $P(A \cap B) = P(A)\,P(B \mid A)$ needs $P(A) \ne 0$; class said $P(B) \ne 0$, which goes with the other form.
- [The multiplication rule: the chance of several events together](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/): class said the rule would not be derived formally; the page derives it by the cancellation the drawing in class showed. Class dropped the condition in $P(C \mid A \cap B)$ because $C$ is independent of $A$ and of $B$; that needs $C$ independent of $A \cap B$, which independence in pairs does not give, as two coins show.
- [Conditional probability on a table of counts: loan defaults by age](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/): the young who did not default are 10,503; 3,586 was read, which is the number who did. The chance of both is over everyone, 46,687; 38,130 was written first and struck out, and $\frac{27368}{38130}$ is in fact the answer to part (b). The page keeps the slide's letters, $A$ for not defaulting and $B$ for middle-aged, which class first used the other way round. Part (a) is 0.85 from the counts; dividing the rounded 0.59 by 0.69 gives 0.86. $P(A)$ is 0.82, said once as 80.
- [Conditional probability with Venn regions: a subset and two credit cards](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/): the answers 0.0833 (example 2) and 0.5 (part a) were not said aloud and are worked out. The bottom of part (b) is $P(A)$, said once as $P(B)$. The top of part (c) is $P(B) - P(A \cap B)$, said as "probability of B minus probability of A". The sentences that interpret parts (b) to (d), which the task asks for, were not said, and the page gives them.
- [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/): with a second L card in bag 1 the draws stay independent, as said in class, but the chance of two Ls changes to $\frac{1}{18}$. One pick is right-handed with chance 0.9067, heard as "5907"; cubing the rounded 0.907 gives 0.746, against the exact 0.7453. "1 minus 0.008" was said; it is 1 minus 0.00081. Without replacement, "all three right-handed" follows one path, where class weighed two branches. Slide 20's bar over the whole of $P(A \cup B)$ belongs over the event, and the page writes $P((A \cup B)^c)$.
- [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/): the last factor of the law is $P(A_k)$, said as "probability of $B_k$". Intersection distributes over union; class first said it the other way round. Mutually exclusive needs every pair to share nothing, as slide 22 has it; slide 23 asks only that all of them together share nothing. The start of slide 24's tree, labelled $B$, is the whole sample space. Slide 22's ink $P(A \cap A_1)$ should read $P(B \cap A_1)$. Nothing is assumed about $B$, including whether it depends on the $A_i$, which the answers in class left loose. Class said the proof fails without exhaustive events; the page says it does, and that the same sum holds when the events only cover $B$, the form week 4's Bayes' theorem uses.
- [A noisy binary channel: total probability, and turning a condition round](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-binary-channel/): a sent 1 arrives as a 1 with probability 0.95, read once as 0.9. The answers 0.44 and 0.864 were not said aloud; slide 30 gives 0.863, and $\frac{0.38}{0.44} = 0.8636$ rounds to 0.864.

Added beyond the class, to confirm you want them:

- a clinic of 20 people with made-up counts, 8 with a disease and 1 false negative, as the running example; conditioning as a SQL `WHERE` clause; and the complement rule inside a condition (page 01)
- 100 sign-ins, made up, as the running example for the rule, with a fourth event for the rule on $n$ events; the name chain rule of probability, told apart from the chain rule of calculus; a query planner that multiplies the shares of a city and a PIN code as if they were independent; pairwise and mutual independence with two coins; two aces from a deck; and the rule inside a condition, which week 4 uses for Naive Bayes (page 02)
- the name contingency table and the `GROUP BY` that makes one; two more questions on the loan table, worked under Answers; recall and precision as the same pair of directions; and the demo (page 03)
- the complement rule as a check on part (b); the Java `removeAll` for taking one set from another; and why parts (a) to (c) all come out at 0.5: the two cards are independent (page 04)
- the chance with a second L card; example 5 without replacement worked in full on a tree, with the second adult's chance by total probability; why a large group is nearly independent, with a figure and the demo; the complement check on the spam features and its derivation; what flagging 76 percent of email means; a line on Naive Bayes; and answers to the three practice problems of slide 21 (page 05)
- 200 customers drawn as a grid; a false positive rate by source of mail; the name partition; the law read as a weighted average, with a cache split over shards; the section on the weaker condition, shown on one die; the full gas station tree; and three mixes of customers in one figure in place of the proposed slider demo (page 06)
- the tree, the 100 signals and the table of the four outcomes laid out like a confusion matrix; the channel's recall and precision; an alert on a sign-in service; and an answer to the question on real uses, which class put off (page 07)

Things a writer or checker was unsure of:

- Page 07 writes $P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$ for the channel, as class did, and names Bayes' theorem without stating it in general. Say if that formula already counts as stating it.
- Page 06 takes the gas station's shares adding to 100 percent as showing that the three kinds of gas are exhaustive. Strictly, that shows their union has probability 1, which is all the law needs.
- Page 04's Venn regions use a faint accent fill in the dark theme, with a dashed outline as the second cue, and its 0.25 labels sit close to the arcs at 375 wide.
- Page 04 says the examples are numbered across the week, with example 1 the loan table, but page 03 never calls its table example 1.
- Pages 03 and 05 run long: about 2,950 and 2,600 words of prose, against the 2,000 to 2,500 aimed for.

The loan table in page 03 is drawn as a figure, with the age groups down the rows, because as a table it needed a sideways swipe at 320 wide.

A conversation you had about this lecture was to be folded in, and has not arrived yet. The pages are written from the recording and the transcript only.

Every question asked in class is answered in a page or under Course notes.

Both demos need to be tried with a finger on a phone.

## Course notes

- A student asked whether screenshots of the slides may be taken. The lecture went on, which suggests yes.
- The case without replacement in example 5 was left for the class and is worked in full on [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/), as are the practice problems of slide 21. Go through the other examples and the exercise problems in the deck.
- The lecture closed with a summary: conditional probability, independent events and total probability. The next class is on Bayes' theorem, called a very important theorem.
- Printouts of the slides are not allowed in the EC-2 exam, which is closed book. The comprehensive exam is open book: the operations team will hand out the slides, watermarked, to print and bring.
- Any calculator except a programmable one is allowed, scientific ones included. This settles what [week 2's notes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/) left unclear.
- In the exam, write one or two steps that show how the answer was reached; the steps carry marks.
- The EC-2 exam covers the first eight lectures. EC-3 covers the whole course, all 16 lectures.
- The class discusses the course in a messaging group where question papers are shared, which confuses some students. The advice: discuss among yourselves, write to the lecturer or the section's learning facilitator with a problem, and practise the problems, since a new idea that seems understood is soon forgotten without practice.
- The slides are on Taxila, the course site. The copies with ink on them were not saved this time and will be uploaded from the next class on.
