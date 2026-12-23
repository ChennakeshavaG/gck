---
title: "Week 3"
description: "Conditional probability, independence in practice, and the law of total probability."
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
- Say why a received 1 was sent as a 1 with chance 0.864, although a sent 1 arrives with chance 0.95

## If your class notes say something else

- Events are dependent, not independent, when news of A changes the chance of B. Read $P(B \mid A)$ as "B given A"; the slash in $P(B/A)$ means "given". [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)
- The form $P(A \cap B) = P(A)\,P(B \mid A)$ needs $P(A) > 0$, not $P(B) > 0$. One handwritten line has $P(A)\,P(A \mid B)$; it should be $P(A)\,P(B \mid A)$. [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)
- Ace given a heart: the slide works out a heart given an ace, $1/4$. The answer to the question asked is $1/13$. [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/)
- Dropping the condition in $P(C \mid A \cap B)$ because C is independent of A and of B is not enough: C must be independent of $A \cap B$ together. [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/)
- Loan table, part (a): 0.85, from the counts. Dividing the rounded 0.59 by 0.69 gives 0.86. [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/)
- Shopping survey, a male given enjoys shopping: $136/360 = 0.378$. The slide prints 0.56, close to the reverse question, $136/240 = 0.567$. [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/)
- Three picks, all left-handed: 0.00081, so at least one right-handed is $1 - 0.00081$. The slide said 0.008. Without replacement, "all three right-handed" is one path; the slide weighed two branches. [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/)
- Mutually exclusive means every pair shares nothing. One slide asks only that all of them together share nothing. [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/)
- The last factor of the law is $P(A_k)$, not $P(B_k)$. [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/)
- Tools from three machines, 96 percent good: the second and third shares are 0.65 and 0.05. The slide prints 0.164, which gives 0.970, not 0.96. [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/)
- Noisy channel: $0.38/0.44 = 0.864$. The slide prints 0.863. [A noisy binary channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/)
- The slide's Bayes formulas have misprints. The correct form is $P(A \mid B) = P(A)\,P(B \mid A) / P(B)$. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/)
- Two practice answers on the slides leave out the condition (no post works them):
  - 70 percent boys, 30 percent girls; 5 percent of the boys and 3 percent of the girls are irregular. That an irregular student is a girl: $0.009/0.044 = 0.205$. The slide gives 0.009, the chance of irregular and a girl.
  - Machines A, B, C make 60, 30, 10 percent of the items; 2, 3, 4 percent of theirs are defective. An item is found defective. That B or C made it: $0.013/0.025 = 0.52$. The slide gives 0.4, the chance before anything is found.

## For the exam

Counts below are from 13 past mid-semester papers, 30 marks each. Closed book. Any calculator except a programmable one is allowed. Write the steps: they carry marks.

### Conditional probability

In 8 of the 13 papers, including one of the newest four, for 3 to 5 marks.

- Given a union or an intersection (6 papers). A lies inside $A \cup B$, so $P(A \mid A \cup B) = P(A) / P(A \cup B)$. Also: $P(A \mid A \cap B) = 1$ and $P(\bar{A} \mid A \cap B) = 0$. One key step, 1 mark each.
- Conditionals given both ways, find the rest (2 papers). First $P(A \cap B) = P(A)\,P(B \mid A)$, then $P(B) = P(A \cap B) / P(A \mid B)$.
- Both directions from a table of counts (1 paper).
- If the condition has chance 0, write "not defined". One paper asked this with mutually exclusive events.
- Do not multiply $P(A)\,P(B)$ unless independence is given.

### Total probability

With Bayes' theorem in 11 of the 13 papers, for 2 to 5 marks; by itself in 2 of them. The Bayes half is in Week 4. Keys give marks for naming the events and writing the given numbers in notation (1 or 2 marks), and 2 marks for the total. State it for events that are mutually exclusive and exhaustive.

### Three events

In 4 papers, for 2 to 5 marks.

- At least one: add the singles, take away the pairs, add the centre.
- Exactly two: add the pairs, take away 3 times the centre.
- Only A: $P(A) - P(A \cap B) - P(A \cap C) + P(\text{all three})$.
- December 2025 ran it backwards: the chance of none was given and $P(A)$ was asked. It also called the events independent, which its own numbers contradict, so do not multiply there.

Posts: [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/) and, for practice, [Conditional probability explorer](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/).

### Independent events

In 5 of the 13 papers, none of the newest four, for 3 or 4 marks. Both, one, neither. If the question does not say independent, write that you assume it. The complements are independent too. True or false on independent against mutually exclusive is in [Week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/).

### Practise by hand

- $P(A) = 1/3$, $P(B) = 1/2$, $P(A \cap B) = 1/4$. Find $P(A \mid B)$, $P(B \mid A)$, $P(\bar{A} \mid \bar{B})$, $P(\bar{B} \mid \bar{A})$, $P(A \mid \bar{B})$.

> **Answers.** 1/2, 3/4, 5/6, 5/8, 1/6.

- $P(A) = 0.4$, $P(B \mid A) = 0.3$, $P(A \mid B) = 0.6$. Find both, $P(B)$, $A \cup B$, and $P(A \mid A \cup B)$.

> **Answers.** 0.12, 0.2, 0.48, 0.833.

- Three events: singles 0.5, 0.4, 0.3; $A \cap B$ 0.2, $A \cap C$ 0.15, $B \cap C$ 0.1; all three 0.05. At least one, exactly two, only A.

> **Answers.** 0.8, 0.3, 0.2.

- Glassware packed by A, B, C in the ratio 6 : 5 : 7, with 10.4, 19.2 and 20.3 percent broken. The chance that a piece is broken, and that a broken one was packed by C. The shares are 6/18, 5/18, 7/18.

> **Answers.** 0.167, 0.473.

All topics ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/). A full paper to try: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
