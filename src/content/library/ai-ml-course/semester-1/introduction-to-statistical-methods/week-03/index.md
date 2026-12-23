---
title: "Week 3"
description: "The chance of one event once another is known: from a formula, a table of counts and a Venn diagram; then independent events worked on problems, and the law of total probability."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

Last week covered [events, the addition rule, independent events, and counting](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/), where every chance was worked out with nothing known about the outcome. This week, something is known, and the chance changes.

Three ideas run through the week, each building on the one before: conditional probability (the chance of one event once another is known to have happened), independence applied to worked problems, and the law of total probability (an overall chance assembled from the chance inside each group). These matter for machine learning. A spam filter gives the chance of spam given the words in a message. Recall and precision are two conditional probabilities with the condition turned round. The chance of a whole table of rows is a product only when the rows are independent. Next, [Week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/) introduces Bayes' theorem, which turns a condition round using the multiplication rule on top and total probability underneath. The last page of this week already does it once, on a noisy channel.

## By the end of this week

- Say what $P(B \mid A)$ means; find it by the formula, or by counting inside the condition
- Say why it is never above 1, and why the complement rule and every other rule still hold inside a condition
- Tell $P(B \mid A)$ from $P(A \mid B)$: same top, different bottom
- Turn a question with "given" in it into notation: find the condition, name the events in words, write it, then use the formula
- Read the chance of both, and both conditional probabilities, off a table of counts
- Write the chance of three or more events together as a chain of conditional probabilities, and derive that rule
- Say why three events that are independent in pairs need not be independent all together
- Find the region on top of the fraction in a Venn diagram: one event inside another, "only A", a union, a complement
- With three events, find at least one, exactly one, exactly two, at least two, none, and conditionals whose condition is a union, an intersection or a complement
- Say how independence is known (from how the draws are made, from the problem, or from the numbers) before multiplying
- Work draws without replacement on a tree; say why draws from a large group are nearly independent
- Find at least two of three independent events whose chances differ
- State the law of total probability with its two conditions, prove it, and read it as a weighted average
- Run that law backwards: the total is known, a rate or two shares are not
- Say why a received 1 was sent as a 1 with chance 0.864, although a sent 1 arrives as a 1 with chance 0.95

## If your class notes say something else

- When news of $A$ changes the chance of $B$, the events are dependent. Class once called them independent. Read $P(B \mid A)$ as "B given A", where class read "B by A"; the slash in $P(B/A)$ means "given". [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)
- Writing $P(A \cap B)$ as $P(A)\,P(B \mid A)$ needs $P(A) > 0$. Class said $P(B)$. One handwritten line has $P(A)\,P(A \mid B)$; it should be $P(A)\,P(B \mid A)$. [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)
- Ace given a heart: the slide works out a heart given an ace, $1/4$. The answer to the question asked is $1/13$. [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)
- Class dropped the condition in $P(C \mid A \cap B)$ because $C$ is independent of $A$ and of $B$. That is not enough: $C$ must be independent of the event $A \cap B$. [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/)
- Loan table, part (a): the answer is 0.85, from the counts. The slide gets it from 0.59 / 0.69, but those rounded numbers give 0.86. [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/)
- Shopping survey, a male given enjoys shopping: $136/360 = 0.378$. The slide prints 0.56, close to the reverse question, $136/240 = 0.567$. [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/)
- Three adults picked from 300, of whom 272 are right-handed: all three are left-handed with chance 0.00081, so at least one is right-handed with chance $1 - 0.00081$. Class said 0.008. Without replacement, "all three right-handed" is one path through the tree. Class weighed two branches. [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/)
- Mutually exclusive means every pair shares nothing. One slide asks only that all of them together share nothing. [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/)
- The last factor of the law is $P(A_k)$. Class said "probability of $B_k$". [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/)
- Tools from three machines, 96 percent good: the second and third shares are 0.65 and 0.05. The slide prints 0.164, which gives 0.970, not 0.96. [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/)
- Noisy channel: $0.38/0.44 = 0.864$. The slide prints 0.863. [A noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/)
- The slide's Bayes formulas have misprints. $P(A \mid B)$ is $\frac{P(A)\,P(B \mid A)}{P(B)}$. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/)
- Two practice answers on the slides leave out the condition. They are worked only here:
  - A class has 70 percent boys, 30 percent girls; 5 percent of the boys and 3 percent of the girls are irregular. The chance that an irregular student is a girl: $0.009/0.044 = 0.205$. The slide gives 0.009, the chance of irregular and a girl.
  - Machines A, B, C make 60, 30, 10 percent of the items; 2, 3, 4 percent of theirs are defective. An item is found defective. The chance that B or C made it: $0.013/0.025 = 0.52$. The slide gives 0.4, the chance before anything is found.

## For the exam

Counts below are from 13 past mid-semester papers, 30 marks each. Closed book. Any calculator except a programmable one is allowed. Write the steps: they carry marks.

### Conditional probability

In 8 of the 13 papers, including one of the newest four, for 3 to 5 marks.

- Given a union or an intersection (6 papers). $A$ lies inside $A \cup B$, so $P(A \mid A \cup B)$ is $\frac{P(A)}{P(A \cup B)}$. Also: $P(A \mid A \cap B) = 1$ and $P(A^c \mid A \cap B) = 0$. One key gives 1 mark for each.
- Conditionals given both ways, find the rest (2 papers). First $P(A \cap B)$, which is $P(A)\,P(B \mid A)$. Then $P(B)$, which is $\frac{P(A \cap B)}{P(A \mid B)}$.
- Both directions from a table of counts (1 paper).
- If the condition has chance 0, write "not defined". One paper asked this with mutually exclusive events.
- Do not multiply $P(A)\,P(B)$ unless the question says the events are independent.

### Total probability

With Bayes' theorem in 11 of the 13 papers, for 2 to 5 marks; by itself in 2 of them. The Bayes half is in [Week 4](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/). Keys give marks for naming the events and writing the given numbers in notation (1 or 2 marks), and 2 marks for the total. State it for events that are mutually exclusive and exhaustive.

### Three events

In 4 papers, for 2 to 5 marks.

- At least one: add the singles, take away the pairs, add the centre.
- Exactly two: add the pairs, take away 3 times the centre.
- Only $A$: start from $P(A)$, take away $P(A \cap B)$ and $P(A \cap C)$, add the centre.
- December 2025 ran it backwards: the chance of none was given and $P(A)$ was asked. It also called the events independent, which its own numbers contradict, so do not multiply there.

Posts: [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) and, for practice, [Conditional probability explorer](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/).

### Independent events

In 5 of the 13 papers, none of the newest four, for 3 or 4 marks. You are asked for the chance of both, of one, or of neither. If the question does not say independent, write that you assume it. The complements are independent too. True or false on independent against mutually exclusive is in [Week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

### Practise by hand

1. $P(A) = \frac{1}{3}$, $P(B) = \frac{1}{2}$, $P(A \cap B) = \frac{1}{4}$. Find $P(A \mid B)$, $P(B \mid A)$, $P(A^c \mid B^c)$, $P(B^c \mid A^c)$ and $P(A \mid B^c)$.

2. $P(A) = 0.4$, $P(B \mid A) = 0.3$, $P(A \mid B) = 0.6$. Find $P(A \cap B)$, $P(B)$, $P(A \cup B)$ and $P(A \mid A \cup B)$.

3. Three events have chances 0.5, 0.4 and 0.3 for $A$, $B$ and $C$. The pairs have 0.2 for $A \cap B$, 0.15 for $A \cap C$ and 0.1 for $B \cap C$. All three together have 0.05. Find the chance of at least one, of exactly two, and of only $A$.

4. Glassware is packed by A, B and C in the ratio 6 : 5 : 7. Of what they pack, 10.4, 19.2 and 20.3 percent is broken. Find the chance that a piece is broken, and the chance that a broken piece was packed by C.

> **Answers.**
>
> 1. $\frac{1}{2}$, $\frac{3}{4}$, $\frac{5}{6}$, $\frac{5}{8}$, $\frac{1}{6}$.
>
> 2. 0.12, 0.2, 0.48, 0.833.
>
> 3. 0.8, 0.3, 0.2.
>
> 4. The shares are $\frac{6}{18}$, $\frac{5}{18}$ and $\frac{7}{18}$. Broken: 0.167. Packed by C, given broken: 0.473.

All topics, ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/). A full paper to try: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
