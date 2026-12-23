# Facts for "Bayes' theorem worked: managers, a rash and a spam filter"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- word problems solved with Bayes' theorem: which manager given a bonus, flu or measles given a rash, a flagged email that is not spam, which machine made a defective bolt, a positive test for a rare disease. reading the wording into notation, then a tree, counts of imagined cases, the formula

## Links (full addresses, use each once or more, never with a `#` part)
- the theorem, its conditions, its proof: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- mutually exclusive, sample space, complement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- conditional probability, reduced sample space: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- steps for a question with "given": /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- law of total probability, the gas station: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- noisy binary channel, a conditional probability and its reverse: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/
- names prior, likelihood, posterior, and a demo that moves the prior: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- the theorem when the data is a table of counts: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- false positive, ham: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- recall, class imbalance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- precision: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- sensitivity as another name for recall: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/

## Letters and numbers other pages rely on, keep them
- managers: $E_1$, $E_2$, $E_3$, bonus $A$. rash: $F$, $M$, $R$. spam filter: $A$ flagged, $B$ spam, $B^c$ not spam
- the words "detection rate", in bold where explained

## What problem this solves
- a spam filter learns from past mail how often a word turns up in spam, and how often in ham (genuine mail, link)
- needed for a new email: the reverse, chance of spam given the words
- Bayes' theorem turns one conditional probability into the other
- here: five problems worked from start to finish, each with its own trap in the wording

## The theorem, short reminder (link: the theorem)
- $E_1, \dots, E_n$ mutually exclusive (link): no two happen together. each $P(E_i) > 0$. together they cover the observed event $A$. $P(A) > 0$

$$
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
$$

$$
P(A) = \sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)
$$

- $E_i$: the one event asked about. $A$: the event observed. $P(A \mid E_i)$: chance of $A$ once $E_i$ is known to have happened (link: conditional probability)
- top: $P(A \cap E_i)$, by the multiplication rule (link). bottom: $P(A)$, by the law of total probability (link)
- $j$ runs over all $n$ events. $i$ stays on the event asked about
- the week 3 posts: other letters for the same events, $A_1, \dots, A_k$ and $B$

## Reading a word problem
- the steps for a question with "given" (link), plus one check that Bayes' theorem needs
1. find the condition. "if" and "given" mark it. the event after "if" goes after the bar
2. name each event in words, give it a letter
3. every given number in notation. problems seldom say $P(A \mid B)$ outright: "the probability of a rash for measles" is $P(R \mid M)$, the chance of a rash among children with measles
4. check: the $E_i$ mutually exclusive, together covering $A$. the added step
5. fill in: the bottom once, then the top for each event asked about
- test for any percentage: the group it is a share of goes after the bar. "5 percent of machine A's bolts are defective": share of A's bolts, so $P(\text{defective} \mid A)$
- in every problem a given $P(A \mid E_i)$ stands beside the asked $P(E_i \mid A)$. in these five, different numbers each time
- a third way the data can come, a table of counts instead of percentages: link, table of counts

## Example 1: which manager, given a bonus. Figures `managers`, `appoint`
- X, Y, Z candidates for manager. chances $\frac49$, $\frac29$, $\frac13$. bonus scheme introduced with probability $\frac{3}{10}$ if X becomes manager, $\frac12$ if Y, $\frac45$ if Z
- (i) chance that the bonus scheme is introduced? (ii) it has been introduced: chance that X was appointed?
- for the reader to guess first: most likely manager once a bonus is known?

| Words | Notation |
| --- | --- |
| X, Y, Z becomes manager | $E_1$, $E_2$, $E_3$ |
| bonus scheme introduced | $A$ |
| X appointed, chance $\frac49$ | $P(E_1) = \frac49$ |
| bonus "if X becomes manager" | $P(A \mid E_1) = \frac{3}{10}$ |
| (ii) "it has been introduced", X | $P(E_1 \mid A)$ |

- also $P(E_2) = \frac29$, $P(E_3) = \frac13$, $P(A \mid E_2) = \frac12$, $P(A \mid E_3) = \frac45$
- mutually exclusive because only one person is appointed. the bonus sentence plays no part in that. a rule such as "a bonus whoever is appointed" would change only the numbers $P(A \mid E_i)$
- cover $A$, and every case: $\frac49 + \frac29 + \frac13 = 1$, one of them is always appointed
- `managers`: the tree. multiply along a path. X and a bonus $\frac49 \times \frac{3}{10} = \frac{6}{45}$. the three bonus paths, filled squares, set end to end in a bar of $\frac{23}{45}$, X's path 6 of those 23 parts. checks: branches from one point add to 1, such as $\frac{3}{10} + \frac{7}{10}$. six paths add to $\frac{45}{45}$

### (i)
- a bonus comes along three paths, one per manager. paths mutually exclusive, so add. each path a product, multiplication rule. together the law of total probability, as with the three kinds of fuel at the gas station (link)

$$
\begin{aligned}
P(A) &= P(E_1 \cap A) \\
&\quad + P(E_2 \cap A) \\
&\quad + P(E_3 \cap A) \\
&= \tfrac49 \cdot \tfrac{3}{10} + \tfrac29 \cdot \tfrac12 \\
&\quad + \tfrac13 \cdot \tfrac45 \\
&= \tfrac{6}{45} + \tfrac{5}{45} + \tfrac{12}{45} \\
&= \tfrac{23}{45} \approx 0.511
\end{aligned}
$$

- part (i): the bottom of Bayes' theorem, asked for on its own

### (ii)
- given numbers run from manager to bonus. the question runs from bonus back to manager
- easy misreading: "the chance of a bonus if X becomes manager". that is $P(A \mid E_1) = \frac{3}{10}$, already given. asked: $P(E_1 \mid A)$, the bonus is the condition

$$
\begin{aligned}
P(E_1 \mid A) &= \frac{P(A \mid E_1)\,P(E_1)}{P(A)} \\
&= \frac{6/45}{23/45} \\
&= \frac{6}{23} \approx 0.261
\end{aligned}
$$

- bottom written as $P(A)$ or as the sum of three products: same number. $P(A)$ says what it is, the sum says how to compute it
- same bottom for every manager, only the top changes. Y: $\frac{5}{45}$, $P(E_2 \mid A) = \frac{5}{23} \approx 0.217$. Z: $\frac{12}{45}$, $P(E_3 \mid A) = \frac{12}{23} \approx 0.522$
- check: $\frac{6 + 5 + 12}{23} = 1$, one of the three was appointed
- most likely manager after a bonus: Z, although X was the most likely to be appointed. Z brings a bonus four times in five
- picking the most probable cause: compare the tops only, 6, 5, 12, because the bottom is the same

### By counting. `appoint`
- 90 imagined appointments at the same chances. X 40, bonus in $\frac{3}{10}$ of them, 12. Y 20, bonus 10. Z 30, bonus 24. all bonuses 46
- `appoint`: 90 squares, ten to a row, filled squares brought a bonus, 46 filled, 12 under X
- $\frac{12}{46} = \frac{6}{23}$. counting only the filled squares: the condition shrinks the sample space, the reduced sample space (link: conditional probability)

## Example 2: flu or measles, given a rash. Figures `rash`, `children`
- children who fall sick in a neighbourhood: 90 percent flu, 10 percent measles, no other disease. rash with probability 0.95 for measles, 0.08 for flu. a child develops a rash. chance the child has flu?
- for the reader to guess first: near 0.9, near 0.5 or near 0.1?
- $F$ flu, $M$ measles, $R$ shows a rash. $P(F) = 0.9$, $P(M) = 0.1$, $P(R \mid F) = 0.08$, $P(R \mid M) = 0.95$. asked $P(F \mid R)$
- "probability of a rash for flu": chance of a rash among children with flu, illness is the condition. "if a child develops a rash": $R$ after the bar
- sample space: the sick children. $F$, $M$ mutually exclusive, each child counted under one illness. no other disease, so they cover every sick child, so they cover $R$
- `rash`: the tree. rash paths 0.072 through flu, 0.095 through measles, close in size although flu is nine times as common. flu's share of the bar about 0.431

$$
\begin{aligned}
P(R) &= P(R \mid F)\,P(F) \\
&\quad + P(R \mid M)\,P(M) \\
&= 0.08 \times 0.9 \\
&\quad + 0.95 \times 0.1 \\
&= 0.072 + 0.095 \\
&= 0.167
\end{aligned}
$$

$$
\begin{aligned}
P(F \mid R) &= \frac{P(R \mid F)\,P(F)}{P(R)} \\
&= \frac{0.072}{0.167} \approx 0.431
\end{aligned}
$$

- 0.167: chance that a sick child shows a rash. the answer if that were the question, here what the top is divided by
- why so far below 0.9: a rash about twelve times as likely with measles as with flu, 0.95 against 0.08. why not near 0: so many flu children that their small rash rate still gives 0.072, near 0.095
- `children`: 1,000 imagined sick children. 900 flu, 8 percent of them, 72, with a rash. 100 measles, 95 with a rash. filled squares 167, two thin rows of the flu block and nearly all of the measles block. $\frac{72}{167} \approx 0.431$

## Example 3: a spam filter. Figures `spam`, `emails`
- half of all emails are spam. a filter claims to detect 99 percent of spam emails. false positive rate, the chance that an email that is not spam is flagged as spam, 5 percent. an email is flagged. chance it is not spam? a guess first
- $A$ flagged as spam. $B$ is spam. $B^c$ is not spam, the complement of $B$, every outcome not in $B$ (link)
- $A$ and $B$ different: $A$ what the filter says, $B$ what the email is. a flagged email may be genuine, a spam email may get through
- not spam is ham. false positive: a genuine email flagged as spam (link)

| Words | Notation |
| --- | --- |
| half of all emails are spam | $P(B) = P(B^c) = 0.5$ |
| detects 99 percent of spam | $P(A \mid B) = 0.99$ |
| not spam but flagged, 5 percent | $P(A \mid B^c) = 0.05$ |
| flagged, chance it is not spam | $P(B^c \mid A)$ |

- an email is spam or not, no third kind: $P(B) + P(B^c) = 1$
- worry: are the two given numbers the wrong way round, is 99 percent the chance that a flagged email is spam? no. 99 percent of spam emails are caught, a share of the spam emails, so spam is the condition: $P(A \mid B)$
- $P(A \mid B)$, the share of spam emails the filter catches: its **detection rate**, called recall in machine learning (link)
- `spam`: the tree. flagged paths 0.495 through spam, a thin 0.025 through not spam

$$
\begin{aligned}
P(A) &= P(A \mid B)\,P(B) \\
&\quad + P(A \mid B^c)\,P(B^c) \\
&= 0.99 \times 0.5 \\
&\quad + 0.05 \times 0.5 \\
&= 0.495 + 0.025 \\
&= 0.52
\end{aligned}
$$

$$
\begin{aligned}
P(B^c \mid A) &= \frac{P(A \mid B^c)\,P(B^c)}{P(A)} \\
&= \frac{0.025}{0.52} = \frac{5}{104} \\
&\approx 0.048
\end{aligned}
$$

- only because $P(B) = P(B^c)$: the 0.5 cancels, $\frac{0.05}{0.05 + 0.99} = \frac{5}{104}$. about 1 flagged email in 21 is genuine
- `emails`: 1,000 imagined emails. 495 of the 500 spam flagged, 25 of the 500 not spam flagged, a thin strip. $\frac{25}{520} = \frac{5}{104}$
- the rest of the flagged emails, the spam among them: the filter's precision (link). left for "Test yourself"
- detection rate and precision: one conditional probability and its reverse, same kind of pair as in the binary channel (link)

## Example 4: which machine made the defective bolt. No figure, a table
- a factory's bolts: machine A makes 25 percent, B 35, C 40. defective: 5 percent of A's, 4 percent of B's, 2 percent of C's. a bolt is picked at random
- (i) what percentage of all bolts is defective? (ii) the bolt is defective: chance that A made it? (iii) chance that A did not make it? (iv) most likely machine?
- the traps: "not made by", and percentages of two kinds. 25 percent is a share of all bolts, $P(A)$. 5 percent is a share of A's bolts, $P(D \mid A)$
- $A$, $B$, $C$: made by that machine. $D$: defective. each bolt from one machine, so mutually exclusive. shares add to 100 percent, so all bolts covered

| Machine | Share × rate | Given $D$ |
| --- | --- | --- |
| A | 0.0125 | $\frac{25}{69}$, 0.362 |
| B | 0.0140 | $\frac{28}{69}$, 0.406 |
| C | 0.0080 | $\frac{16}{69}$, 0.232 |

$$
\begin{aligned}
P(D) &= 0.25 \times 0.05 \\
&\quad + 0.35 \times 0.04 \\
&\quad + 0.40 \times 0.02 \\
&= 0.0125 + 0.0140 + 0.0080 \\
&= 0.0345
\end{aligned}
$$

- (i) 3.45 percent. between the smallest rate, 2, and the largest, 5, as a weighted average must be
- (ii) $P(A \mid D) = \frac{0.0125}{0.0345} = \frac{25}{69} \approx 0.362$
- (iii) "not A", given $D$: $1 - P(A \mid D) = \frac{44}{69} \approx 0.638$. condition $D$ stays the same on both sides: $P(A^c \mid D) = 1 - P(A \mid D)$. same number by adding B and C, $\frac{28 + 16}{69}$, allowed because the machines are mutually exclusive
- slip: $1 - P(D \mid A) = 0.95$ is the share of A's bolts that are good, a different question
- (iv) B, largest product, 0.0140. neither the worst rate (A) nor the largest share (C)
- counts: 2,000 bolts. A 500, 25 defective. B 700, 28. C 800, 16. 69 defective in all
- one share changed, rates the same: A 45 percent, B 35, C 20. products 0.0225, 0.0140, 0.0040, total 0.0405. $P(A \mid D) = \frac{0.0225}{0.0405} = \frac59 \approx 0.556$. bottom must be worked out again: every term is in it

## Example 5: a positive test for a rare disease. Figure `test`
- a disease that 0.5 percent of people have, 1 in 200. test **sensitivity** 90 percent, **specificity** 96 percent. one person picked at random from everyone tests positive. chance they are ill? for the reader to guess first
- sensitivity: chance of a positive test for someone who is ill, $P(+ \mid D)$. same idea as detection rate and recall (link: judging a classifier)
- specificity: chance of a negative test for someone who is well, $P(- \mid D^c)$
- $D$ ill, $D^c$ well, $+$ positive, $-$ negative. $P(D) = 0.005$, $P(D^c) = 0.995$, $P(+ \mid D) = 0.90$, $P(- \mid D^c) = 0.96$. asked $P(D \mid +)$
- the number that is not given: the false positive rate, $P(+ \mid D^c) = 1 - 0.96 = 0.04$. a well person tests positive or negative, so these two add to 1
- the trap: $1 - 0.90 = 0.10$ is $P(- \mid D)$, ill people the test misses, not in this sum. one minus applies inside one group, the event after the bar stays the same. used by mistake it gives about 0.043

$$
\begin{aligned}
P(+) &= 0.90 \times 0.005 \\
&\quad + 0.04 \times 0.995 \\
&= 0.0045 + 0.0398 \\
&= 0.0443
\end{aligned}
$$

$$
P(D \mid +) = \frac{0.0045}{0.0443} \approx 0.102
$$

- `test`: 10,000 people. top bar, the 50 ill a sliver beside 9,950 well. below, one square per positive: 45 ill (90 percent of 50), 398 well (4 percent of 9,950). $\frac{45}{443} \approx 0.102$
- about 1 positive in 10 is ill, although the test catches 90 percent of ill people. well people so many that their 4 percent is nearly nine times the 45
- still a big move: 0.005 to 0.102, about twenty times
- a negative result: missed ill 5, negative well 9,552. $P(D \mid -) = \frac{5}{9557} \approx 0.0005$
- same test on a group where 10 percent are ill, such as people with symptoms (assuming the same sensitivity and specificity there): $\frac{0.09}{0.09 + 0.036} = \frac57 \approx 0.714$. same test, another starting share, another answer

### The same shape with a tiny starting share: a fingerprint
- partial print at a crime scene. chance that a random innocent person matches: 1 in 100,000. the culprit surely matches. the culprit is one of 400,000 residents, before the match each equally likely. one resident is found to match. chance this resident is the culprit, on the match alone?
- $G$ culprit, $M$ match. $P(G) = \frac{1}{400000}$, not given outright, from "one of 400,000". $P(M \mid G) = 1$. $P(M \mid G^c) = \frac{1}{100000}$
- counts: 1 culprit who matches. of 399,999 others, about 4 match by chance. so about 1 in 5, $P(G \mid M) \approx \frac{1}{1 + 4} = 0.2$
- trap: "1 in 100,000" is $P(M \mid G^c)$, a match given innocent. not the chance of innocent given a match, which is about 0.8

## The problems side by side. Figure `shift`
- same parts in each: mutually exclusive events with chances $P(E_i)$. an observed event with a chance under each. the bottom $P(A)$. one $P(E_i \mid A)$ asked
- chance of the asked event before and after what was observed:

| Asked | Before | After |
| --- | --- | --- |
| X, given a bonus | 0.444 | 0.261 |
| flu, given a rash | 0.9 | 0.431 |
| not spam, given flagged | 0.5 | 0.048 |
| A, given defective | 0.25 | 0.362 |
| ill, given positive | 0.005 | 0.102 |

- `shift`: the first three problems only. pairs of bars, top before, bottom after. the asked part highlighted, it shrinks in all three. in the bolt and test problems the asked part grows
- when it grows: the observed event is more likely under $E_i$ than overall, $P(A \mid E_i) > P(A)$. when it shrinks: less likely, $P(A \mid E_i) < P(A)$. from $P(E_i \mid A) / P(E_i) = P(A \mid E_i) / P(A)$. X: $0.3 < 0.511$, falls. machine A: $0.05 > 0.0345$, rises
- two things decide each answer: how common each $E_i$ is to begin with, $P(E_i)$, and how likely the observed event is under each, $P(A \mid E_i)$. the first can matter as much as the second
- rash points hard at measles, flu so common that it keeps 43 percent
- the same filter if spam were 1 percent of email: 10,000 emails, 99 of the 100 spam flagged, 495 of the 9,900 genuine flagged. five of every six flagged emails genuine
- the starting share is called the prior, with a demo that moves it (link: names). a small starting share for one class: class imbalance, seen from the side of the data (link)

## Deeper (optional, closed by default)
- only the ratios of the products matter. multiply every $P(E_i)$ by the same positive number: it cancels, the $P(E_i \mid A)$ stay the same. this is why the 0.5 cancelled in the spam filter
- so counts, percentages or shares can go in the place of $P(E_i)$ if all are on the same scale. $P(A)$ itself does need true probabilities

## Symbols (table of two columns: the symbol, then how to say it and what it means)
- $E_i$, "E i": one of the possible causes, the one asked about
- $A$, "A": the event observed (in the bolt problem, machine A)
- $P(E_i)$, "probability of E i": its chance before anything is observed
- $P(A \mid E_i)$, "probability of A given E i": chance of what was observed when that cause holds
- $P(E_i \mid A)$, "probability of E i given A": chance of that cause once $A$ is seen
- $B^c$, "B complement": $B$ does not happen
- $A \cap E_i$, "A and E i": both happen
- $\sum_{j=1}^{n}$, "sum over j from 1 to n"
- $+$, $-$, "positive", "negative": the two test results

## To remember
- name the events, every given number in notation. after the bar: the event after "if" or "given", and the group a percentage is a share of
- check: $E_i$ mutually exclusive and covering $A$
- bottom: $P(A)$, in a tree the sum of the paths ending in $A$. same for every $E_i$
- top: for $P(E_i \mid A)$ it is $P(A \mid E_i)\,P(E_i)$
- a given $P(A \mid E_1)$, such as $\frac{3}{10}$, is not the answer to $P(E_1 \mid A)$
- answers over all the $E_i$ add to 1, so "not from E i" is $1 - P(E_i \mid A)$
- most probable cause: the largest top
- a test: false positive rate is $1 -$ specificity, not $1 -$ sensitivity
- counts of imagined cases give whole numbers
- how common each $E_i$ is to begin with can matter as much as the evidence

## Test yourself
1. example 1, bonus scheme not introduced: chance that X was appointed? -> $P(A^c \mid E_1) = \frac{7}{10}$, $P(A^c) = 1 - \frac{23}{45} = \frac{22}{45}$. top $\frac49 \times \frac{7}{10} = \frac{14}{45}$. $\frac{14}{22} = \frac{7}{11} \approx 0.636$. in the 90 appointments: 44 without a bonus, 28 of them X's
2. example 2: (a) chance that a child with a rash has measles? (b) chance that a child with no rash has flu? -> (a) $\frac{0.095}{0.167} \approx 0.569$, also $1 - 0.431$. (b) no-rash paths 0.828 and 0.005, $P(R^c) = 0.833$, $\frac{0.828}{0.833} \approx 0.994$
3. example 3: chance that a flagged email really is spam? name of this number for a classifier, name of the 0.99? -> $\frac{0.495}{0.52} = \frac{99}{104} \approx 0.952$, also $1 - \frac{5}{104}$. precision. the 0.99, $P(A \mid B)$, is the detection rate, or recall
4. find the error: "The filter catches 99 percent of spam, so a flagged email is spam with probability 0.99." then the chance a flagged email is spam if 10 percent of email were spam, same filter -> 0.99 is $P(A \mid B)$, a share of spam. the sentence uses it as $P(B \mid A)$, a share of flagged emails. flagged paths $0.99 \times 0.1 = 0.099$, $0.05 \times 0.9 = 0.045$, $P(A) = 0.144$, $\frac{0.099}{0.144} = 0.6875$. in 1,000 emails: 99 spam and 45 genuine flagged
5. the gas station (link): 40 percent of customers buy regular, 35 plus, 25 premium. 30, 60, 50 percent of these fill the tank. a customer filled the tank. chance they bought regular? chance they did not? -> $0.12 + 0.21 + 0.125 = 0.455$. $\frac{0.12}{0.455} \approx 0.264$. not regular: $1 - 0.264 = 0.736$
6. tree of example 2 from memory, a number on every branch and at the end of every path, rash paths marked, check that four paths add to 1 -> flu 0.9, measles 0.1. under flu rash 0.08, no rash 0.92. under measles 0.95, 0.05. paths 0.072, 0.828, adding to 0.9. 0.095, 0.005, adding to 0.1. rash paths 0.072 and 0.095

## More problems, for practice (a section of its own after "Test yourself", all seven, with its own closed answers)
1. two groups compete for the seats on a company's board. first wins with probability 0.6, second 0.4. a new product is introduced with probability 0.8 if the first wins, 0.3 if the second. chance that it is introduced? -> total probability only: $0.48 + 0.12 = 0.60$
2. a fire in a tall building, one of two causes. short circuit, probability 0.8. gas cylinder explosion, 0.2. chance of a fire 0.30 given a short circuit, 0.95 given an explosion. most probable cause of the fire, with the reason? (take the two as mutually exclusive, no other cause) -> products 0.24 and 0.19, total 0.43. short circuit $\frac{24}{43} \approx 0.558$, explosion $\frac{19}{43} \approx 0.442$. short circuit, although an explosion is much more likely to start a fire: it is four times as common
3. an academician, a businessman or a politician becomes vice chancellor with chances 0.5, 0.3, 0.2. research is promoted with probability 0.8, 0.6, 0.4 under each. research has been promoted. chance that the academician was appointed? -> $0.40 + 0.18 + 0.08 = 0.66$. $\frac{0.40}{0.66} = \frac{20}{33} \approx 0.606$
4. four technicians handle 20, 60, 15 and 5 percent of breakdowns. their repairs are incomplete 1 time in 20, 1 in 10, 1 in 10, 1 in 20. a repair was incomplete. chance that the first technician did it? -> $0.01 + 0.06 + 0.015 + 0.0025 = 0.0875$. $\frac{0.01}{0.0875} = \frac{4}{35} \approx 0.114$. above the 5 percent error rate, below the 20 percent share
5. 70 percent of light aircraft that disappear in flight are later discovered. of the discovered, 60 percent have an emergency locator. of those not discovered, 90 percent do not. an aircraft has disappeared. (a) it has a locator: chance it will not be discovered? (b) it has none: chance it will be discovered? -> not discovered and with a locator: $0.3 \times 0.1$, because 90 percent have none. $P(\text{locator}) = 0.42 + 0.03 = 0.45$. (a) $\frac{0.03}{0.45} = \frac{1}{15} \approx 0.067$. (b) $P(\text{none}) = 0.28 + 0.27 = 0.55$, $\frac{0.28}{0.55} = \frac{28}{55} \approx 0.509$
6. firms V and W may bid for a road job. V has bid. W bids with probability $\frac34$. V gets the job with probability $\frac34$ if W does not bid, $\frac13$ if W does. (a) chance that V gets the job? (b) V got it: chance that W did not bid? -> $P(\text{W does not bid}) = \frac14$. (a) $\frac14 \cdot \frac34 + \frac34 \cdot \frac13 = \frac{3}{16} + \frac{4}{16} = \frac{7}{16}$. (b) $\frac{3/16}{7/16} = \frac37 \approx 0.429$
7. one test of example 5, group where 2 percent are ill: chance that a person with a positive test is ill? -> $0.9 \times 0.02 = 0.018$, $0.04 \times 0.98 = 0.0392$, total 0.0572. $\frac{0.018}{0.0572} \approx 0.315$

## Figures, where they help
- `managers`: before part (i). `appoint`: with counting, example 1. `rash`: before the sums of example 2. `children`: after its answer. `spam`: before the sums of example 3. `emails`: after its answer. `test`: after the reader's guess in example 5, beside the counts. `shift`: with the side by side table
