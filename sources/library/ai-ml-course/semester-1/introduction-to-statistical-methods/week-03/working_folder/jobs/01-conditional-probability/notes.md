# Facts for "Conditional probability: the chance of B once A is known"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- how news that one event happened changes the chance of another. notation $P(B \mid A)$, the formula, the condition as the new sample space, the product form, independence in these terms

## Links (full addresses, use each once or more)
- spam filter, false negative: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- classifier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- confidence of a rule, "milk, then eggs": /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- sample space, event, intersection, complement, Venn diagram: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- classical count, the three axioms, complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent and dependent events, the product test: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- next post, product form for three or more events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- the two directions on a table of loan defaults: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- conditions built from several events, complement inside a condition: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/

## Heading another page relies on
- one heading worded exactly "Shrinking the sample space": another page links to it. figure `shrink`, the bound of 1 and the complement rule inside a condition go under it

## What problem this solves
- spam filter: looks at the words in a mail, works out how likely it is spam (link). that number: the chance of one event once another is known to have happened
- so far, mostly the classical count: equally likely outcomes, favourable over all (link: three definitions). assumes nothing is known about the outcome
- often something is known: partial information arrives after the probabilities were first assigned, and they should be revised
- met once already, without notation or rules (link: independent events): one fair die, share of $A = \{1, 2, 3, 4\}$ also in $B = \{1, 2, 5\}$, 2 of the 4 faces
- first of three ideas this week: conditional probability, independent events, law of total probability (link). together the footing for Bayes' theorem, week 4
- reminders (link: sample spaces and events): $S$, sample space, all possible outcomes. event, a subset of $S$. $A \cap B$, outcomes in both

## News changes a probability. Figure `news`
- clinic, made-up numbers, small enough to count: 20 people, same symptoms. 8 have a disease. blood test: negative for 11, positive for 9
- question for the reader, before the figure: test negative. chance of the disease drops to zero, drops part of the way, or stays?
- `news`: the 20 people drawn twice, one square each. rows by test, 11 negative on top, 9 positive below. filled square: has the disease. above, all 20, 8 filled. below, only the 11 negatives in a box count, 1 filled
- the counts:

| Test | Ill | Not ill | All |
| --- | --- | --- | --- |
| Negative | 1 | 10 | 11 |
| Positive | 7 | 2 | 9 |
| All | 8 | 12 | 20 |

- before the test: $\frac{8}{20} = 0.4$. after a negative test: only the 11 negatives count, 1 has the disease, $\frac{1}{11}$, about 0.09
- answer: part of the way. not zero because blood tests make mistakes. 1 of the 8 ill people tested negative: a false negative (link). the test acts as a classifier, sorting each case into a class (link)
- the test does not change whether the person is ill, settled before the blood was drawn. it changes the *probability* given to the disease: new information about which outcome happened
- news of $A$ changes the probability of $B$: the two are dependent. news changes nothing: independent (link)

## The notation
- **conditional probability** of $B$ given $A$: the probability that $B$ happens when $A$ is known to have happened. written $P(B \mid A)$, read "the probability of $B$ given $A$"
- after the bar, $A$: **conditioning event**, the news. before the bar, $B$: the event asked about
- clinic: $A$ "the test is negative", $B$ "the person has the disease", $P(B \mid A) = \frac{1}{11}$. same letters all through, except where another example names its own
- **unconditional probability** of $B$: plain $P(B)$, no condition. clinic 0.4
- other ways in books: $P(B/A)$, the slash means "given", not division, still read "B given A", not "B by A". $\mathbb{P}$ for $P$, same thing

## The formula. Figure `formula`
- from the clinic: 1 person in both, over 11 in the condition. top and bottom each over the 20 people: chance of both over chance of the condition
- $P(A \cap B)$: chance both happen. many books write $P(A \text{ and } B)$, as the figures do
- definition, for $P(A) > 0$:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

- clinic, the 20s cancel and the count is left:

$$
\begin{aligned}
P(B \mid A) &= \frac{1/20}{11/20} \\
&= \frac{1}{11}
\end{aligned}
$$

- other way round, how likely $A$ is once $B$ happened, for $P(B) > 0$:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

- how to remember both: top always the intersection, bottom the probability of the event after the bar
- $A \cap B$ and $B \cap A$: the same set, so one top for both
- bottom must be above 0: dividing by 0 has no meaning, the conditional probability is then not defined by this formula
- `formula`: the two formulas, one above the other. same top. each bottom underlined with the event after its bar

## The two directions differ. Figures `twoways`, `apart`
- `twoways`: the one person who is ill and tested negative, ringed, is the top of both. a share of the 11 negatives, $\frac{1}{11}$. a share of the 8 ill, $\frac{1}{8}$
- clinic: $P(B \mid A) = \frac{1}{11}$, chance of the disease after a negative test. $P(A \mid B) = \frac{1}{8}$, share of ill people the test misses
- when $P(A \cap B) > 0$: divide one by the other, tops cancel,

$$
\frac{P(A \mid B)}{P(B \mid A)} = \frac{P(A)}{P(B)}
$$

- so, with an overlap above 0: equal only if $P(A) = P(B)$. far apart when one condition is much more likely than the other
- 100 students: 50 play cricket, 10 play football, 8 play both. in this example $A$ is cricket, $B$ is football
- question for the reader, before the figure: which is larger, the chance that a footballer plays cricket, or that a cricketer plays football?
- `apart`: two Venn pictures, each keeps only the condition, as the box did in `news`. given $B$, the whole is the 10 footballers. given $A$, the 50 cricketers. same 8 on top. regions: 42 cricket only, 8 both, 2 football only, 48 neither. circles to scale with each other, the box not

$$
\begin{aligned}
P(A \mid B) &= \tfrac{8}{10} = 0.8 \\
P(B \mid A) &= \tfrac{8}{50} = 0.16
\end{aligned}
$$

- nearly every footballer plays cricket, few cricketers play football. ratio $0.8 / 0.16 = 5$, same as $P(A) / P(B) = 0.5 / 0.1$
- reading one for the other: a common mistake (link: loan table)
- the mistake on cards: one card from a shuffled deck of 52, all equally likely. asked: the chance of an ace, given that the card is a heart. condition: heart, 13 cards. both: the ace of hearts, 1 card

$$
\begin{aligned}
P(\text{ace} \mid \text{heart}) &= \frac{1/52}{13/52} = \frac{1}{13} \\
P(\text{heart} \mid \text{ace}) &= \frac{1/52}{4/52} = \frac{1}{4}
\end{aligned}
$$

- $\frac{1}{4}$ is the wrong direction for that question: it divides by the 4 aces, so it answers "a heart, given an ace". check: the bottom is the event after "given"
- direction met before (link: confidence of a rule). confidence of "X, then Y": of the baskets that hold X, the share that also hold Y, a conditional probability. "milk, then eggs" 3 of 4, "eggs, then milk" 3 of 3: same 3 baskets with both, over the 4 with milk, over the 3 with eggs

## Shrinking the sample space. Figure `shrink`
- conditioning on $B$: taking it as known that $B$ happened. outcomes outside $B$ are excluded
- **reduced sample space**: $B$, now the whole. also called the new effective sample space
- `shrink`: the clinic as two Venn pictures, $A$ the 11 negatives, $B$ the 8 ill. regions: 10 in $A$ only, 1 in both, 7 in $B$ only, 2 in neither. top: overlap against the whole $S$, 1 of 20, $P(A \cap B)$. bottom: outside $B$ excluded, same overlap against $B$, 1 of 8, $P(A \mid B)$
- here the condition is $B$, the disease. conditioning on $A$ works the same way, the 11 negatives as the whole
- dividing by $P(B)$: rescales so that $B$ counts as the whole, probability 1. in the clinic $\frac{1/20}{8/20} = \frac{1}{8}$
- $P(A \cap B)$ is a share of $S$: its bottom is $P(S) = 1$, so not written. conditioning on $B$ keeps this top, the overlap, and changes the whole from $S$ to $B$. the top is $P(A \cap B)$, never $P(A)$
- equally likely outcomes, at least one in $A$: $P(B \mid A)$ is the count in both over the count in $A$. without equally likely outcomes, use probabilities, not counts
- some books write $\Omega$, capital omega, for the sample space

### Never more than 1
- $A \cap B$ is a part of $B$, so $0 \le P(A \cap B) \le P(B)$. divide by $P(B) > 0$:

$$
0 \le P(A \mid B) \le 1
$$

- 1 when $B$ lies wholly inside $A$. 0 when the two share no outcome
- same for conditions built from several events, however long the formula (link: Venn regions)

### Every rule of probability holds inside a condition (deeper)
- fixed condition $B$, $P(B) > 0$: the numbers $P(E \mid B)$, one for each event $E$, meet the three axioms (link: three definitions)
- axiom 1: $P(S \mid B) = 1$, since $S \cap B = B$
- axiom 2: each $P(E \mid B)$ between 0 and 1, shown above
- axiom 3: $E$, $F$ share no outcome, so $E \cap B$ and $F \cap B$ share none either. together they make up $(E \cup F) \cap B$. their probabilities add:

$$
\begin{aligned}
&P(E \cup F \mid B) \\
&= \frac{P((E \cup F) \cap B)}{P(B)} \\
&= \frac{P(E \cap B) + P(F \cap B)}{P(B)} \\
&= P(E \mid B) + P(F \mid B)
\end{aligned}
$$

- the other rules are derived from the axioms, so each holds with the same condition after the bar in every term

### The complement rule inside a condition
- $B^c$, complement of $B$, outcomes not in $B$. clinic: the person does not have the disease
- for $P(A) > 0$, condition $A$, the negative test:

$$
\begin{aligned}
P(B^c \mid A) &= 1 - P(B \mid A) \\
&= 1 - \tfrac{1}{11} = \tfrac{10}{11}
\end{aligned}
$$

- check by count: 10 of the 11 negatives are not ill
- the condition stays the same on both sides
- the Venn regions post uses this rule and writes $B'$ for the complement, as many books do (link)

### As a database query
- conditioning is a `WHERE` clause. 20 people as rows. unconditional: share of all rows with the disease. conditional: same share over the rows that pass the filter

```sql
-- P(disease) = 8/20 = 0.4
SELECT AVG(CASE WHEN has_disease
                THEN 1.0 ELSE 0.0 END)
FROM people;

-- P(disease | negative) = 1/11
SELECT AVG(CASE WHEN has_disease
                THEN 1.0 ELSE 0.0 END)
FROM people
WHERE test_result = 'negative';
```

- same table in both. only the rows being counted change

## The product form
- each formula times its bottom, the chance of both:

$$
\begin{aligned}
P(A \cap B) &= P(A)\,P(B \mid A) \\
&= P(B)\,P(A \mid B)
\end{aligned}
$$

- first form needs $P(A) \ne 0$, since it came from dividing by $P(A)$. second needs $P(B) \ne 0$
- clinic, both give the one person in both events:

$$
\begin{aligned}
P(A)\,P(B \mid A) &= \tfrac{11}{20} \times \tfrac{1}{11} = \tfrac{1}{20} \\
P(B)\,P(A \mid B) &= \tfrac{8}{20} \times \tfrac{1}{8} = \tfrac{1}{20}
\end{aligned}
$$

- when useful: a conditional probability is known directly, the chance of both is wanted. blood test: often known are the share of people with the disease, 0.4, and the share of them the test misses, $\frac{1}{8}$. ill and negative: $0.4 \times \frac{1}{8} = 0.05$
- two-event case of the **multiplication rule**. three events and any number: next post (link)

## Independence, seen through conditioning
- the product test for independence (link: independent events): $P(A \cap B) = P(A)\,P(B)$. derived there from the share of $A$ that is in $B$. in the new notation, for $P(A) > 0$: news of $A$ leaves the chance of $B$ as it was, $P(B \mid A) = P(B)$, so the first product form becomes $P(A)\,P(B)$
- question for the reader: news of $B$ leaves the chance of $A$ as it was. what does the second form $P(B)\,P(A \mid B)$ become?
- answer, for $P(B) > 0$: $P(A \mid B) = P(A)$, so the same product:

$$
\begin{aligned}
P(A \cap B) &= P(B)\,P(A \mid B) \\
&= P(B)\,P(A)
\end{aligned}
$$

- some books define independence by $P(A \mid B) = P(A)$. for $P(B) > 0$, says the same as the product test
- product test has no division, so it still works when a probability is 0. reason it is used as the test
- independent events: conditional probability still exists and can be worked out. it equals the unconditional one. conditioning has no effect on it
- the card example: $P(\text{ace} \mid \text{heart}) = \frac{1}{13}$, and $P(\text{ace}) = \frac{4}{52} = \frac{1}{13}$. equal, so independent
- clinic, the opposite: $P(B \mid A) = \frac{1}{11}$, $P(B) = 0.4$, dependent. product test agrees: $\frac{11}{20} \times \frac{8}{20} = 0.22$, against $P(A \cap B) = \frac{1}{20} = 0.05$
- a blood test is useful only because of this dependence. result independent of the disease: every patient's chance stays 0.4

## Symbols
- $S$, "the sample space": all possible outcomes. some books $\Omega$, "omega"
- $P(B)$, "P of B": unconditional probability of $B$
- $P(B \mid A)$, "probability of B given A": chance of $B$ once $A$ is known to have happened. also written $P(B/A)$
- $A \cap B$, "A intersection B" or "A and B": both happen
- $B^c$, "B complement" or "not B": outcomes not in $B$. some books $B'$

## To remember
- $P(B \mid A)$: chance of $B$ once $A$ is known to have happened, "B given A". $A$ the conditioning event. $P(B)$ unconditional
- $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ for $P(A) > 0$: intersection on top, event after the bar below
- the condition is the new sample space: given $A$, the 11 negatives. given $B$, the 8 ill. equally likely outcomes: count in both over count in the condition
- $P(B \mid A)$ and $P(A \mid B)$: same top, different bottoms, in general different. 8 of 10 footballers play cricket, 8 of 50 cricketers play football
- between 0 and 1, the top is a part of the bottom. every rule of probability holds inside a condition, such as $P(B^c \mid A) = 1 - P(B \mid A)$
- $P(A \cap B) = P(A)\,P(B \mid A)$ for $P(A) \ne 0$, and $P(B)\,P(A \mid B)$ for $P(B) \ne 0$
- for $P(A) > 0$: independent exactly when $P(B \mid A) = P(B)$. the product form is then $P(A)\,P(B)$

## Test yourself
1. clinic, test positive. chance of the disease? against 0.4? -> the 9 positives are the new sample space, 7 ill, $\frac{7}{9}$, about 0.78. up from 0.4: news can raise a probability as well as lower it
2. find the error: "Of the 8 people with the disease, 1 tested negative, so the chance of disease given a negative test is $\frac{1}{8}$." -> bottom must be the event after the bar, the negative test, 11 people. right answer $\frac{1}{11}$. $\frac{1}{8}$ is $P(\text{negative} \mid \text{disease})$, the other direction
3. one fair die. $A = \{2, 4, 6\}$, even. $B = \{4, 5, 6\}$. $P(B \mid A)$ by counting in the reduced sample space, then by the formula. independent? -> given $A$: $\{2, 4, 6\}$, 4 and 6 are in $B$, $\frac{2}{3}$. formula: $P(A \cap B) = P(\{4, 6\}) = \frac{2}{6}$, $P(A) = \frac{3}{6}$, $\frac{2/6}{3/6} = \frac{2}{3}$. $P(B) = \frac{1}{2}$, the news raises it, dependent
4. $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$. $P(B \mid A)$, $P(A \mid B)$, independent? could $P(A \cap B)$ have been 0.45? -> $\frac{0.2}{0.5} = 0.4 = P(B)$. $\frac{0.2}{0.4} = 0.5 = P(A)$. independent, product test agrees, $0.5 \times 0.4 = 0.2$. 0.45 impossible: $A \cap B$ is a part of $B$, at most $P(B) = 0.4$. it would give $P(A \mid B) = \frac{0.45}{0.4} = 1.125$, more than 1
5. 30 percent of the mail a filter sees contains the word "free". 60 percent of those mails are spam. share of all mail that contains "free" and is spam? which product form? -> $A$ "contains free", $B$ "spam". $P(A)\,P(B \mid A) = 0.3 \times 0.6 = 0.18$. first form: the 60 percent is a share of the mails with "free"
6. from memory, draw the two Venn pictures of conditioning on $B$: overlap against the whole sample space, then $B$ as the new sample space. write the fraction each shows -> top: box $S$, two overlapping circles, only the overlap shaded, $P(A \cap B)$. bottom: everything outside $B$ excluded, overlap shaded inside $B$, $\frac{P(A \cap B)}{P(B)} = P(A \mid B)$

## Next
- three events and more, the multiplication rule (link: next post)

## Figures, where they help
- `news`: after the clinic question. `formula`: with the two formulas. `twoways`: right after, the two directions in the clinic. `apart`: after the cricket and football question. `shrink`: the condition as the new sample space
