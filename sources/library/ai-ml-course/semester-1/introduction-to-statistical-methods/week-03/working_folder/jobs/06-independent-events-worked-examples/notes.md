# Facts for "Independent events, worked: two bags, drawing with and without replacement, and spam features"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- when the chances of several events may be multiplied. worked on cards from two bags, people picked with and without putting them back, two features of an email, three students taking an exam

## Links (full addresses, use each once or more)
- spam filter, false positive: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- Naive Bayes named as a classifier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- IID rows, product of the rows' chances: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- stochastic gradient descent, sampling with replacement: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- complement rule, addition rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independence, the product test, the two-dice grid, mutually exclusive events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- conditional probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule, mutual against pairwise independence: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- explorer, "at least two" from given overlaps: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- complement written with a bar: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/
- conditional independence: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/

## What other pages rely on, keep
- the 300 adults, 272 right-handed. the tree diagram, defined and first drawn here. the sum for "the second adult is right-handed"
- the spam features, 0.6 and 0.4, independent over all email
- the definition of mutually independent for $n$ events
- example numbers run across the week: here example 4, example 5, example 6. the three students are not numbered

## What problem this solves
- a spam filter judges an email by several features, such as the word "offer" or a suspicious link (link: spam filter)
- a model is trained on a table of rows. rows IID (independent and identically distributed): chance of the whole table is the product of the rows' chances (link: IID)
- multiplying plain chances gives the right answer only for independent events. so first question in every problem: are they independent?
- three ways to know: from how the draws are made (separate bags, picks put back). from the problem stating it. from checking the numbers with the product test

## Independence, a reminder
- the test is taught already (link: independence). here only what the examples use
- **independent**: one event happening does not change the probability of the other
- $P(A \mid B)$, chance of $A$ given that $B$ happened (link: conditional probability). $P(A)$, the unconditional probability, chance with no condition
- in conditional form, first line needs $P(B) > 0$, second needs $P(A) > 0$:

$$
\begin{aligned}
P(A \mid B) &= P(A) \\
P(B \mid A) &= P(B)
\end{aligned}
$$

- from the first line, with the definition of conditional probability, both sides times $P(B)$:

$$
\begin{aligned}
\frac{P(A \cap B)}{P(B)} &= P(A) \\
P(A \cap B) &= P(A)\,P(B)
\end{aligned}
$$

- name: **multiplication rule for independent events**. the general multiplication rule $P(A \cap B) = P(B)\,P(A \mid B)$ with the condition dropped (link: multiplication rule). same formula as the product rule for table rows (link: IID)
- $n$ events: chance of all of them is the product of their $n$ chances when they are **mutually independent**: every group of two or more passes the product test, the pairs, the threes, up to the whole set. pairs alone are not enough (link: multiplication rule)

## Example 4: one card from each of two bags. Figure `bags`
- bag 1, five letter cards: I, L, J, A, U. bag 2, six: L, R, H, E, C, A. one card picked at random from each bag
- asked: (a) the letters are J and R, J from bag 1 and R from bag 2. (b) both letters are L. (c) both letters are vowels
- question for the reader, before the figure: work out all three
- `bags`: all 30 pairs, bag 1 across, bag 2 down, vowels sorted first in each bag. J and R one cell, L and L one cell, both vowels a block of 3 columns by 2 rows
- by counting: 30 equally likely pairs, so each answer is a number of cells over 30
- by multiplying, (a), with $J$ "the card from bag 1 is J" and $R$ "the card from bag 2 is R":

$$
\begin{aligned}
P(J \cap R) &= P(J)\,P(R) \\
&= \tfrac{1}{5} \times \tfrac{1}{6} = \tfrac{1}{30}
\end{aligned}
$$

- why multiplying is allowed: separate bags, the card from bag 1 has no effect on the card from bag 2, so independent
- (b) each bag holds exactly one L: $\frac{1}{5} \times \frac{1}{6} = \frac{1}{30}$ again
- (c) vowels in bag 1: I, A, U, three of 5. in bag 2: E, A, two of 6

$$
\begin{aligned}
P(\text{both vowels}) &= \tfrac{3}{5} \times \tfrac{2}{6} \\
&= \tfrac{6}{30} = \tfrac{1}{5}
\end{aligned}
$$

- why counting and multiplying agree: an event about bag 1 alone is a set of columns, an event about bag 2 alone a set of rows. $a$ columns cross $b$ rows in $a \times b$ cells, chance $\frac{ab}{30} = \frac{a}{5} \times \frac{b}{6}$. same as the two-dice grid (link: independence)

## A second L card in bag 1. Figure `twol`
- change: bag 1 gets a second L card, six cards in all. does the answer to (b) change? question for the reader, before the figure
- `twol`: 36 cells, two of them L and L
- still independent, bags still separate, so still multiply. but the chance of an L from bag 1 goes from 1 in 5 to 2 in 6

$$
P(\text{both L}) = \tfrac{2}{6} \times \tfrac{1}{6} = \tfrac{2}{36} = \tfrac{1}{18}
$$

- two separate questions: independence decides whether chances may be multiplied. the cards in each bag decide what the chances are
- "both letters are L": one L from each bag. two L cards from bag 1 is not a possible result, only one card is taken from each bag

## With and without replacement. Figure `group`
- several people picked one after another from one group. is each put back?
- **with replacement**: the person picked goes back before the next pick, so the same person can be picked again. every pick from the same full group, so the picks are independent. like separate bags, each with a copy of the whole group
- **without replacement**: the person picked stays out, so no one is picked twice. group shrinks by one at each pick, 300, 299, 298. each pick depends on the picks before it
- usual reading when a problem says nothing about putting back: people or items picked together, or one after another, stay out, so without replacement
- `group`: the 300 adults of the next example (272 right-handed) after a right-handed first pick, put back against kept out
- with: total stays 300, right-handed stays 272, same chance $\frac{272}{300}$ at every pick
- without: chance at the second pick is $\frac{271}{299}$ after a right-handed first pick, $\frac{272}{299}$ after a left-handed one. the chance changes with what came before: dependent

## Example 5: three adults, with replacement
- 300 adults, 272 right-handed. three picked at random, with replacement. asked: (a) all three right-handed. (b) all three left-handed. (c) at least one right-handed
- each adult counted as right-handed or left-handed, no third kind
- "with replacement" makes the three picks independent
- one pick right-handed: $\frac{272}{300} \approx 0.9067$. left-handed: $300 - 272 = 28$ adults, $\frac{28}{300} \approx 0.0933$, also $1 - \frac{272}{300}$ by the complement rule (link)
- $A$, $B$, $C$: the first, second, third adult picked is right-handed

$$
\begin{aligned}
P(A \cap B \cap C) &= \left(\tfrac{272}{300}\right)^3 \\
&\approx 0.7453 \\
P(\text{all three left}) &= \left(\tfrac{28}{300}\right)^3 \\
&\approx 0.00081
\end{aligned}
$$

- (c): "at least one right-handed" is the complement of "all three left-handed". three adults either include a right-handed one or include none

$$
\begin{aligned}
&P(\text{at least one right}) \\
&\quad = 1 - P(\text{all three left}) \\
&\quad \approx 1 - 0.00081 \approx 0.9992
\end{aligned}
$$

- round only at the end. 0.907 cubed is about 0.746, a little above the exact 0.7453. 0.9 cubed is 0.729, too far off
- a size check: a number below 0.1 has a cube below $0.1^3 = 0.001$, so $0.093^3$ is about 0.0008, not 0.008

## Example 5 without replacement, as a tree. Figure `tree`
- same group, same three questions, picks kept out. now each chance is conditional on the picks before
- **tree diagram**: start point $S$, the whole sample space. one branch for each possible result of the first pick. from the end of each, one branch for each result of the second pick, and so on. each branch carries its probability given the results on the path leading to it. lines only show which result follows which
- `tree`: first two picks. R right-handed, L left-handed. each leaf, the end of a path, is the product along its path. R then R boxed. the four leaves 0.822, 0.085, 0.085, 0.008 add to 1
- multiplying along a path is the multiplication rule $P(A \cap B) = P(A)\,P(B \mid A)$: R then R is $\frac{272}{300} \times \frac{271}{299} \approx 0.822$
- (a) one path only, third factor $\frac{270}{298}$: 270 right-handed left among 298

$$
\begin{aligned}
P(A \cap B \cap C) &= \tfrac{272}{300} \times \tfrac{271}{299} \\
&\quad \times \tfrac{270}{298} \\
&\approx 0.7445
\end{aligned}
$$

- why top and bottom both drop by one: the group loses one person, and that person was right-handed
- the branch $\frac{272}{299}$, after a left-handed first pick, plays no part in (a): in "all three right-handed" every earlier pick was right-handed. no two cases to weigh
- (b), (c), along the path L, L, L:

$$
\begin{aligned}
&P(\text{all three left}) \\
&\quad = \tfrac{28}{300} \times \tfrac{27}{299} \times \tfrac{26}{298} \\
&\quad \approx 0.00074 \\
&P(\text{at least one right}) \\
&\quad \approx 1 - 0.00074 = 0.99926
\end{aligned}
$$

- a question that needs both branches: "the second adult picked is right-handed", event $B$, first pick left open. two paths end in it, R then R, L then R. their chances add, since the paths cannot both happen

$$
\begin{aligned}
P(B) &= \tfrac{272}{300} \cdot \tfrac{271}{299} + \tfrac{28}{300} \cdot \tfrac{272}{299} \\
&= \tfrac{272 \times (271 + 28)}{300 \times 299} \\
&= \tfrac{272}{300}
\end{aligned}
$$

- same as the chance at the first pick. still dependent: $P(B \mid A) = \frac{271}{299}$ is not $\frac{272}{300}$. over both cases together, the second adult is right-handed as often as the first
- adding the paths that end in an event: the law of total probability (link)

## Why a large group is nearly independent. Figure `gap`, demo `replace`
- 300 adults, (a) with 0.7453, without 0.7445: differ by less than 0.001
- how much one person taken out changes the next pick depends on the size of the group
- a family of groups to compare: nine in ten right-handed, three picks, all right-handed. with replacement $0.9^3 = 0.729$ at every size
- question for the reader, before the figure: guess the gap for a group of 10
- `gap`: groups of 10, 50, 300. without: 0.700, 0.724, 0.728. gaps 0.029, 0.005, 0.0008
- group of 10, 9 right-handed: $\frac{9}{10} \times \frac{8}{9} \times \frac{7}{8} = 0.700$. one person out of 10 changes the shares a good deal, one out of 300 hardly at all
- use: a sample drawn without replacement from a data set much larger than the sample is treated as if its rows were independent, as IID asks (link: IID). condition: few picks compared with the size of the group
- replacement used on purpose: stochastic gradient descent, in the form taught in its post, puts each row back and may draw it again (link)
- demo `replace`: slider for the group size, 10 to 300 in steps of 10, so nine in ten is a whole number. two bars, with (grey) and without (blue), and the gap in numbers
- question before the demo: the smallest group on the slider with a gap below 0.01
- after the demo: gap 0.029 at 10, 0.013 at 20, 0.009 at 30, the first below 0.01. 0.0008 at 300, too small to see on the bars

## Example 6: two independent spam features. Figure `square`
- a model to predict whether an email is spam, two features. $A$: the email contains the word "offer". $B$: it contains a suspicious link. over all email $P(A) = 0.6$, $P(B) = 0.4$. stated: the two are independent
- how independence is known here: only because it is stated. no separate bags, no picks put back. for features of real email it cannot be read off their meaning: it has to be stated or checked against the numbers before multiplying
- asked: chance that an email contains (a) both. (b) either or both. (c) neither. question for the reader, before the figure
- `square`: all email as a square of area 1, cut at 0.6 across for "offer", at 0.4 down for a link. each piece is width times height because the features are independent. both 0.24, link only 0.16, offer only 0.36, neither 0.24. total 1
- (a) $P(A \cap B) = 0.6 \times 0.4 = 0.24$, top left piece
- (b) $A \cup B$, addition rule (link):

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
&\quad - P(A \cap B) \\
&= 0.6 + 0.4 - 0.24 \\
&= 0.76
\end{aligned}
$$

- overlap taken off once: $P(A) + P(B)$ counts the piece "both" twice. in the square, every piece but "neither": $0.24 + 0.16 + 0.36 = 0.76$
- (c) complement of either or both:

$$
\begin{aligned}
P((A \cup B)^c) &= 1 - P(A \cup B) \\
&= 1 - 0.76 = 0.24
\end{aligned}
$$

- $(A \cup B)^c$: the emails outside $A \cup B$. also written with a bar over the event, $\overline{A \cup B}$ (link: complement with a bar)
- (c) a second way: complements of independent events are independent too, so $P(A^c)\,P(B^c) = 0.4 \times 0.6 = 0.24$, bottom right piece. the reason, for independent $A$ and $B$, first step the complement rule (in neither means outside $A \cup B$):

$$
\begin{aligned}
&P(A^c \cap B^c) \\
&\quad = 1 - P(A \cup B) \\
&\quad = 1 - P(A) - P(B) \\
&\qquad + P(A)\,P(B) \\
&\quad = (1 - P(A))\,(1 - P(B)) \\
&\quad = P(A^c)\,P(B^c)
\end{aligned}
$$

- one event and the complement of the other are independent too: in the square, offer only is $0.6 \times 0.6 = 0.36$, link only $0.4 \times 0.4 = 0.16$. in general:

$$
\begin{aligned}
P(A \cap B^c) &= P(A) - P(A)\,P(B) \\
&= P(A)\,(1 - P(B)) \\
&= P(A)\,P(B^c)
\end{aligned}
$$

- the rule "flag an email as spam if either feature is present" flags 76 percent of all email, by (b). no share of email that is spam is given, so nothing yet on how many flags are right. a genuine email (ham) with "offer" is flagged too, a false positive (link)
- Naive Bayes classifier (link: named there) makes a different assumption: features conditionally independent given the class label, so independent within spam alone and within ham alone (link: conditional independence). here: independent over all email together. either can hold without the other

## At least two of three: three students and an exam. Figure `pass`
- a new kind of question: at least two of three independent events whose chances differ
- three students write an examination. $A$, $B$, $C$: student A, B, C passes. $P(A) = \frac{1}{4}$, $P(B) = \frac{1}{2}$, $P(C) = \frac{1}{3}$
- assumption, to be said: the three results are mutually independent. chances of passing alone do not settle it, and without it none of the products below is allowed
- mutually independent events stay mutually independent when any of them is replaced by its complement. same reason as for two events in example 6. so pass and fail chances multiply along any path. chances of failing: $\frac{3}{4}$, $\frac{1}{2}$, $\frac{2}{3}$
- asked: (a) all three pass. (b) at least one passes. (c) at least two pass. question for the reader, before the figure
- `pass`: tree with eight paths, one student per stage. independent, so the branches of a stage carry the same chances whatever came before, unlike the tree of picks without replacement. leaves in 24ths, the four paths with two or three passes boxed: $1 + 2 + 1 + 3 = 7$ of 24
- (a) $P(A \cap B \cap C) = \frac{1}{4} \times \frac{1}{2} \times \frac{1}{3} = \frac{1}{24}$
- (b) complement of "all three fail":

$$
\begin{aligned}
&P(\text{at least one passes}) \\
&\quad = 1 - \tfrac{3}{4} \times \tfrac{1}{2} \times \tfrac{2}{3} \\
&\quad = 1 - \tfrac{6}{24} = \tfrac{3}{4}
\end{aligned}
$$

- (c) at least two means exactly two or all three. exactly two can happen in three ways, by who fails. each way is a product of two passes and one fail. the ways cannot happen together, so they add

| Who passes | Product | Chance |
| --- | --- | --- |
| A and B, not C | $\frac{1}{4} \times \frac{1}{2} \times \frac{2}{3}$ | $\frac{2}{24}$ |
| A and C, not B | $\frac{1}{4} \times \frac{1}{2} \times \frac{1}{3}$ | $\frac{1}{24}$ |
| B and C, not A | $\frac{3}{4} \times \frac{1}{2} \times \frac{1}{3}$ | $\frac{3}{24}$ |

$$
\begin{aligned}
P(\text{exactly two}) &= \tfrac{2 + 1 + 3}{24} = \tfrac{1}{4} \\
P(\text{at least two}) &= \tfrac{6}{24} + \tfrac{1}{24} \\
&= \tfrac{7}{24} \approx 0.292
\end{aligned}
$$

- the fail factor must be there. $P(A)\,P(B) = \frac{1}{8}$ is "A and B pass, whatever C does", which already includes all three passing
- so adding the three pair products counts "all three" three times: $\frac{1}{8} + \frac{1}{12} + \frac{1}{6} = \frac{9}{24}$. it should count once, so take it away twice: $\frac{9}{24} - \frac{2}{24} = \frac{7}{24}$. a check on the answer. the explorer uses this form when the overlaps are given (link)
- "at least one" is short by the complement: only one case to leave out. for "at least two" the complement has four cases (none, or exactly one), no shorter here: $\frac{6}{24} + \frac{2 + 6 + 3}{24} = \frac{17}{24}$, and $1 - \frac{17}{24} = \frac{7}{24}$

## Three more problems, for the reader, answers in a closed "Answers." aside
1. a jar: 5 red, 6 blue, 2 white marbles. two picked. chance both red, (a) with replacement, (b) without -> 13 marbles. (a) $\left(\frac{5}{13}\right)^2 = \frac{25}{169} \approx 0.148$. (b) $\frac{5}{13} \times \frac{4}{12} = \frac{5}{39} \approx 0.128$: after a red, 4 red remain among 12
2. a batch of 6,400 light bulbs, 80 defective. twelve picked without replacement. chance all twelve are good -> 6320 good. product of twelve fractions, $\frac{6320}{6400}$, $\frac{6319}{6399}$, down to $\frac{6309}{6389}$, about 0.860. with replacement $0.9875^{12}$, also about 0.860: batch so large that twelve out barely changes the share
3. survey of 100 flights from a city's two airports, 20 departed late. 45 from airport A, 9 of them late. 55 from airport B, 11 late. one flight picked at random: "departs from airport A" and "departs late" independent? -> $P(A) = 0.45$, $P(\text{late}) = 0.20$, $P(A \cap \text{late}) = 0.09$. $0.45 \times 0.20 = 0.09$, independent. as shares: 9 of 45 and 11 of 55 are both 20 percent, so the airport does not change the chance. independence known from the numbers, the third way

## Symbols
- $P(A \mid B)$, "probability of A given B": chance of $A$ once $B$ has happened
- $A \cap B$, "A and B": both happen
- $A \cup B$, "A or B": at least one happens
- $A^c$, "A complement": $A$ does not happen
- $S$, "the sample space": all possible outcomes, the start of a tree

## To remember
- independent: $P(A \mid B) = P(A)$ (for $P(B) > 0$), so $P(A \cap B) = P(A)\,P(B)$. multiply plain chances only for independent events, known from how the draws are made, from being stated, or from checking the numbers
- separate bags, picks with replacement: independent, every pick from the same unchanged group
- without replacement: each pick depends on those before. tree, each branch given the path so far, multiply along a path
- "all three right-handed": one path. "the second is right-handed": two paths added, same answer as for the first pick
- group large compared with the number of picks: picks without replacement nearly independent. why rows from a large table are treated as independent
- "at least one": 1 minus "none". complements of independent events are independent
- "at least two of three": each way of exactly two, with its fail factor, plus all three

## Test yourself
1. one card from each bag of example 4 (bag 1: I, L, J, A, U. bag 2: L, R, H, E, C, A). chance that exactly one of the two letters is a vowel -> vowel from bag 1 only, or from bag 2 only, cannot both happen, so add. $\frac{3}{5} \times \frac{4}{6} = \frac{12}{30}$. $\frac{2}{5} \times \frac{2}{6} = \frac{4}{30}$. sum $\frac{16}{30} = \frac{8}{15}$
2. independent, nearly independent or clearly dependent: (a) a row drawn at random from a table of 10 rows, put back, drawn again. (b) two cards from bag 1 of example 4, the first not put back. (c) two customers drawn without replacement from a table of 50,000 -> (a) independent, both draws from the same 10 rows. (b) clearly dependent, four cards left after the first, so the chances change. (c) nearly independent, one of 50,000 out barely changes the shares
3. find the error: "Without replacement, the chance that the second adult picked is right-handed is $\frac{271}{299}$." -> that is $P(B \mid A)$, given a right-handed first pick. first pick left open, both paths count: $\frac{272}{300} \cdot \frac{271}{299}$ plus $\frac{28}{300} \cdot \frac{272}{299}$, total $\frac{272}{300}$
4. two independent features, $P(A) = 0.3$, $P(B) = 0.5$. chance of neither, two ways -> complements: $0.7 \times 0.5 = 0.35$. union: $P(A \cap B) = 0.15$, $P(A \cup B) = 0.3 + 0.5 - 0.15 = 0.65$, $1 - 0.65 = 0.35$
5. $P(A) = 0.5$, $P(B) = 0.4$, mutually exclusive. $P(A \cap B)$? independent? -> 0, cannot happen together (link: independence). product $0.5 \times 0.4 = 0.2$, not 0, so dependent
6. draw the tree for two marbles picked without replacement from a jar of 5 red and 8 others. label every branch. chance that exactly one is red. check that the four paths add to 1 -> first: red $\frac{5}{13}$, other $\frac{8}{13}$. after red: red $\frac{4}{12}$, other $\frac{8}{12}$. after other: red $\frac{5}{12}$, other $\frac{7}{12}$. paths over 156: red red 20, red other 40, other red 40, other other 56, total 156. exactly one red $\frac{80}{156} = \frac{20}{39} \approx 0.513$
7. three backup jobs run tonight, their results mutually independent. chances of finishing: $\frac{1}{2}$, $\frac{2}{3}$, $\frac{3}{4}$. chance that at least two finish? that at least one does? -> all three: $\frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} = \frac{6}{24}$. exactly two: not the third $\frac{1}{2} \times \frac{2}{3} \times \frac{1}{4} = \frac{2}{24}$. not the second $\frac{1}{2} \times \frac{1}{3} \times \frac{3}{4} = \frac{3}{24}$. not the first $\frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} = \frac{6}{24}$. sum $\frac{11}{24}$. at least two: $\frac{11}{24} + \frac{6}{24} = \frac{17}{24} \approx 0.708$. at least one: $1 - \frac{1}{2} \times \frac{1}{3} \times \frac{1}{4} = \frac{23}{24}$

## Figures and demo, where they help
- `bags`: after the three questions of example 4. `twol`: after the question on the second L. `group`: after the two definitions. `tree`: after the definition of a tree diagram. `gap`: after the guess for a group of 10. demo `replace`: after its question. `square`: after the three questions of example 6. `pass`: after the three questions on the students
