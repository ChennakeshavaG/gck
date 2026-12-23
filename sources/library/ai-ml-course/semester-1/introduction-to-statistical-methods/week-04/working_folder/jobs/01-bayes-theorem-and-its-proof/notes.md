# Facts for "Bayes' theorem: turning a conditional probability round"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- chance of each possible cause once its effect is seen, from the chance of the effect under each cause. the statement, what each condition is for, how it differs from the law of total probability, the proof step by step

## Links (full addresses, use each once or more, never with a `#` part)
- Naive Bayes in a list of classifiers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- sample space, event, mutually exclusive, union, intersection: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- classical probability (a count over a count), axiom 3: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- conditional probability, reduced sample space: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- tree diagram: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- law of total probability, exhaustive, partition, its proof: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- noisy binary channel: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/
- word problems with the theorem (managers, rash, spam filter): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/
- names prior, likelihood, posterior: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- theorem from a table of counts (play or not play): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/

## Letters and examples other pages rely on, keep them
- $E_1, \dots, E_n$ the possible causes, $A$ the observed event. sum in the bottom over $j$
- the 100 sign-ins, figure `signins`

## What problem this solves
- a conditional probability has a direction. past data often give the direction opposite to the question
- records: how often a sign-in from each source is flagged, how often a spam email contains a given word
- question: this sign-in was flagged, where did it come from? this email contains the word, how likely is it spam?
- **Bayes' theorem**: from the chance of what was seen under each possible cause, to the chance of each cause once it has been seen
- use: prediction and forecasting from past data
- Naive Bayes classifiers (link): count how often each feature value appears with each class in the training data. Bayes' theorem turns those counts into the chance of each class given the features
- built on three ideas (links): conditional probability, multiplication rule, law of total probability

## A question already turned round once: the binary channel
- link: binary channel. a link carrying only 0s and 1s, noise can flip a signal
- known, chance of what is received given what was sent: sent 1 arrives as 1, 0.95. sent 0 arrives as 1, 0.1. share of signals sent that are 1s, 0.4, so 0s 0.6
- asked, the reverse: chance a 1 was sent, given a 1 is received
- from the definition of conditional probability. top by the multiplication rule, bottom by total probability

$$
\begin{aligned}
&P(\text{1 sent} \mid \text{1 received}) \\
&\quad = \frac{0.95 \times 0.4}{0.95 \times 0.4 + 0.1 \times 0.6} \\
&\quad = \frac{0.38}{0.44} \approx 0.864
\end{aligned}
$$

- the same recipe for any number of possible causes: Bayes' theorem

## The running example: 100 sign-ins. Figure `signins`
- a system records 100 sign-ins in a day. each came in one of four ways. some flagged as risky

| Way in | Event | Sign-ins | Flagged |
| --- | --- | --- | --- |
| web | $E_1$ | 50 | 5 |
| app | $E_2$ | 30 | 6 |
| API | $E_3$ | 10 | 9 |
| console | none | 10 | 0 |

- $A$: flagged, 20 in all
- `signins`: one square per sign-in, one band per way in, the 20 flagged squares filled, none in the console band
- one sign-in picked, each equally likely, so a probability is a count out of 100 (classical probability, link)
- $E_1$, $E_2$, $E_3$ **mutually exclusive**: no two share an outcome (link). reason: a sign-in comes in one way only
- the 10 console sign-ins in none of the three events, on purpose
- reminders for the proof (link): union $E_1 \cup E_2$, outcomes in either event or both. intersection $E_1 \cap E_2$, outcomes in both
- known, the flag rate of each way in, such as $P(A \mid E_3) = \frac{9}{10}$
- question for the reader, from the picture, before the formula: a sign-in was flagged, chance it came through the API?

## The statement
- conditions:
  - $E_1, E_2, \dots, E_n$ mutually exclusive events of a sample space $S$
  - each $P(E_i) > 0$
  - $A$ an event of $S$ with $P(A) > 0$
  - $A$ inside the union of the $E_i$: $A \subseteq E_1 \cup \dots \cup E_n$
- then, for each $i$ from 1 to $n$:

$$
\begin{aligned}
&P(E_i \mid A) \\
&\quad = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)}
\end{aligned}
$$

- $E_i$: the one event asked about. $A$: the event observed
- $P(E_i)$: chance of $E_i$ before anything is observed. $P(A \mid E_i)$: chance of observing $A$ when $E_i$ holds
- sum in the bottom: over all of $E_1$ to $E_n$, with its own index letter $j$, because $i$ is already taken by the one event on top
- the week 3 post on total probability: same roles, other letters. $A_1, \dots, A_k$ there are $E_1, \dots, E_n$ here, $B$ there is $A$ here

### What each condition is for
- $P(E_i) > 0$: $P(A \mid E_i)$ is $P(A \cap E_i) / P(E_i)$, no division by zero
- $P(A) > 0$: same reason, $P(E_i \mid A)$ divides by $P(A)$
- mutually exclusive, and $A$ inside the union: both used in the proof to find $P(A)$

### On the sign-ins
- $P(E_1) = 0.5$, $P(E_2) = 0.3$, $P(E_3) = 0.1$. flag rates 0.1, 0.2, 0.9
- products $P(A \mid E_j)\,P(E_j)$: $0.1 \times 0.5 = 0.05$. $0.2 \times 0.3 = 0.06$. $0.9 \times 0.1 = 0.09$. the one for $E_3$ on top

$$
\begin{aligned}
&P(E_3 \mid A) \\
&\quad = \frac{0.09}{0.05 + 0.06 + 0.09} \\
&\quad = \frac{0.09}{0.20} = 0.45
\end{aligned}
$$

- check by counting: 9 of the 20 filled squares

## Reading the formula
- left side: the definition of conditional probability. event after the bar is the one known to have happened, its probability goes in the bottom

$$
P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)}
$$

- easy slip: reading this fraction as $P(A \mid E_i)$. dividing by $P(A)$ makes $A$ the condition, so it is $P(E_i \mid A)$
- right side: the same top and the same bottom, written in terms that are known
- top, the multiplication rule: $P(A \mid E_i) = P(A \cap E_i) / P(E_i)$, both sides times $P(E_i)$, gives $P(A \cap E_i) = P(A \mid E_i)\,P(E_i)$
- bottom, $P(A)$ by total probability: one term for each $E_j$
- is the bottom the total probability? yes, of this one event $A$. another observed event, another number. here 0.20, the share of all sign-ins that were flagged
- the parts on the sign-ins. fourth row the top of the fraction, fifth row the bottom. keep the short middle column: the table must fit a narrow phone

| Part | Share of | Share |
| --- | --- | --- |
| $P(E_3 \mid A)$ | the 20 flagged | $\dfrac{9}{20}$ |
| $P(A \mid E_3)$ | the 10 API | $\dfrac{9}{10}$ |
| $P(E_3)$ | all 100 | $\dfrac{10}{100}$ |
| $P(A \cap E_3)$ | all 100 | $\dfrac{9}{100}$ |
| $P(A)$ | all 100 | $\dfrac{20}{100}$ |

## What changes from total probability. Figure `conditions`
- same picture for both: mutually exclusive events, $A$ lying across them. mutually exclusive needed by both, so not the difference
- law of total probability as stated in week 3: also **exhaustive**, the union is the whole sample space, $E_1 \cup \dots \cup E_n = S$
- Bayes' theorem: only $A$ inside the union
- `conditions`: the same strips and the same oval $A$ twice. top, strips fill $S$. bottom, $S$ larger than the strips, a margin of $S$ in no $E_i$, $A$ wholly inside the strips

| | Total prob. | Bayes |
| --- | --- | --- |
| $E_i$ mutually exclusive | yes | yes |
| union of the $E_i$ | all of $S$ | contains $A$ |
| gives | $P(A)$ | $P(E_i \mid A)$ |

- the two formulas in the same letters:

$$
\begin{gathered}
P(A) = \textstyle\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j) \\
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
\end{gathered}
$$

- do the strips have to fill the sample space? no. "events of a sample space $S$": each $E_i$ a subset of $S$. mutually exclusive: no overlaps. the union may leave part of $S$ out
- a larger box round the strips is then $S$. margin between the boxes: outcomes in no $E_i$. in the sign-ins, the console band

### Why the weaker condition costs nothing
- the $E_i$ only cover $A$: add one event, everything outside them, $E_{n+1} = S \setminus (E_1 \cup \dots \cup E_n)$, the outcomes of $S$ in no $E_i$
- $E_1, \dots, E_{n+1}$: mutually exclusive and exhaustive, together a **partition** of $S$ (link)
- if $P(E_{n+1}) > 0$, it can join the list in the theorem. if its probability is 0, leave it out
- $A$ shares nothing with $E_{n+1}$, so $P(A \cap E_{n+1}) = 0$, sum unchanged
- sign-ins: the console band as $E_4$, $P(A \mid E_4) = 0$
- so: same formula for events that only cover $A$ as for a partition
- in the later problems of this week the events are exhaustive anyway: three candidates for manager, $\frac49 + \frac29 + \frac13 = 1$. flu or measles. spam or not spam (link: word problems). play or not play (link: table of counts)

## The proof, step by step. Figure `proof`
- the proof of total probability (link) with a different start. there: the event equals itself intersected with $S$, then $S$ replaced by the union, which needs exhaustive events. here: $A$ lies inside the union, so $A$ equals $A$ intersected with the union at once
- `proof`: five steps on the 20 flagged sign-ins, a row of 20 squares each time. step 1, each group of squares in one band, none in the console. step 2, cut into pieces of 5, 6, 9. step 3, $5 + 6 + 9 = 20$, $P(A) = 0.20$. step 4, each piece is its band's flag rate times the band's share of all sign-ins: 0.05, 0.06, 0.09. step 5, one piece over the sum, $0.09 / 0.20 = 0.45$
- notation: $\bigcup_{i=1}^{n} E_i$ short for $E_1 \cup \dots \cup E_n$. $\sum_{i=1}^{n}$, a sum of $n$ terms
- steps 1 to 4, the bottom of the fraction, one line each:

$$
\begin{aligned}
A &= A \cap \textstyle\left[ \bigcup_{i=1}^{n} E_i \right] \\
&= \textstyle\bigcup_{i=1}^{n} (A \cap E_i) \\
P(A) &= \textstyle\sum_{i=1}^{n} P(A \cap E_i) \\
&= \textstyle\sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)
\end{aligned}
$$

- reason 1: $A \subseteq \bigcup E_i$. a set intersected with a set that contains it is the set itself
- reason 2: intersection distributes over union. $A \cap (E_1 \cup E_2)$ is the same set as $(A \cap E_1) \cup (A \cap E_2)$, same for any number of sets. cuts $A$ into one piece per $E_i$
- reason 3: pieces do not overlap, because the $E_i$ do not. for $i \ne j$: $(A \cap E_i) \cap (A \cap E_j) = A \cap (E_i \cap E_j) = \varnothing$, the empty set. so the probability of the union is the sum of the probabilities: axiom 3 (link), used for $n$ mutually exclusive events
- reason 4: multiplication rule, once per piece, each $P(E_i) > 0$
- step 5: one piece over the sum. the piece $P(A \cap E_i)$ by the same multiplication rule. $P(A) > 0$ allows the division

$$
\begin{aligned}
&P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)} \\
&\quad = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)}
\end{aligned}
$$

- where each condition is used: covering $A$, step 1. mutually exclusive, step 3
- without them: a part of $A$ outside every $E_i$ would be missing from the sum. an outcome of $A$ in two of the $E_i$ would be counted twice

## How to remember it. Figure `tree`
- top: reverse the condition. $E_i$ given $A$ on the left becomes $A$ given $E_i$, times $P(E_i)$. bottom: the same product added up for every $E_j$
- tree diagram (link): first branches the $E_i$ with their probabilities. second branches $A$ or not $A$, given each one. multiply along a path for its leaf
- `tree`: the sign-ins, console now drawn as $E_4$ so that every sign-in has a branch. $A$ leaves 0.05, 0.06, 0.09, 0. not-$A$ leaves 0.45, 0.24, 0.01, 0.10. all eight add to 1. $A$ leaves add to 0.20
- $A$ leaves: the possible tops of the fraction. their sum: the bottom
- forwards: the chance of each path. backwards from the $A$ leaves: $A$ known, only paths ending in $A$ still possible, $P(E_i \mid A)$ is one $A$ leaf's share of all the $A$ leaves. $E_3$: $0.09 / 0.20 = 0.45$
- shares of the four ways in add to 1: every flagged sign-in came in one of the four ways
- the channel's tree read backwards: the 0.38 leaf's share of the two leaves ending in a received 1, $0.38 + 0.06 = 0.44$, gives 0.864
- names in machine learning (link: names post): $P(E_i)$ **prior**, $P(A \mid E_i)$ **likelihood**, $P(E_i \mid A)$ **posterior**. only named here

## The mistake to avoid. Figure `reversed`
- $P(A \mid E_i)$ and $P(E_i \mid A)$: different questions, in general different numbers. sign-ins: $P(A \mid E_3) = 0.9$, $P(E_3 \mid A) = 0.45$
- `reversed`: the same 100 sign-ins twice, the same 9 squares filled. top, whole is the 10 API sign-ins, outlined. bottom, whole is the 20 flagged sign-ins, outlined
- same top, the 9 both flagged and through the API. different whole: the event after the bar, the reduced sample space (link: conditional probability)
- word problems: the sentence giving $P(A \mid E_1)$ can sound like the question about $P(E_1 \mid A)$. managers example (link: word problems): given $P(A \mid E_1) = \frac{3}{10}$, asked $P(E_1 \mid A)$

### The same turn on call
- testing gives $P(\text{alert} \mid \text{compromised})$, how often a compromised account trips an alert
- wanted by the person on call: $P(\text{compromised} \mid \text{alert})$
- compromised accounts rare: most alerts can come from healthy accounts, even if the alert catches nearly every compromised one
- Bayes' theorem needs three numbers for this: the alert rate on compromised accounts, how rare compromise is, the alert rate on healthy accounts

## Symbols (table of two columns: the symbol, then how to say it and what it means)
- $E_i$, "E i": one of the $n$ possible causes, the one asked about
- $A$: the event observed
- $P(E_i \mid A)$, "probability of E i given A": chance of that cause once $A$ is seen
- $P(A \mid E_i)$, "probability of A given E i": chance of $A$ when that cause holds
- $A \cap E_i$, "A and E i", intersection: outcomes in both
- $\bigcup_{i=1}^{n} E_i$, "union of E i, i from 1 to n": outcomes in at least one of them
- $A \subseteq \bigcup E_i$, "A is inside the union": every outcome of $A$ is in some $E_i$
- $\sum_{j=1}^{n}$, "sum over j from 1 to n"
- $S \setminus D$, "S without D": outcomes of $S$ not in $D$
- $\varnothing$, "the empty set": no outcomes

## To remember
- gives $P(E_i \mid A)$ from the $P(A \mid E_j)$ and the $P(E_j)$: chance of each cause once the effect is seen
- top: reverse the condition, $P(A \mid E_i)\,P(E_i)$, which is $P(A \cap E_i)$. bottom: $P(A)$, the same product summed over every $E_j$
- conditions: $E_i$ mutually exclusive, each $P(E_i) > 0$. $P(A) > 0$. $A$ inside the union. the $E_i$ need not fill $S$
- proof: $A = A \cap \bigcup E_i = \bigcup (A \cap E_i)$. pieces do not overlap, so their probabilities add. each piece by the multiplication rule
- on a tree: one $A$ leaf's share of all the $A$ leaves
- $P(A \mid E_i)$ and $P(E_i \mid A)$: same top, different whole, the event after the bar

## Test yourself
1. sign-ins: $P(E_1 \mid A)$ and $P(E_2 \mid A)$ with the formula, each checked by counting squares. do the shares of the four ways in add to 1? -> $0.05 / 0.20 = 0.25$, 5 of 20 squares. $0.06 / 0.20 = 0.30$, 6 of 20. with 0.45 for the API and 0 for the console: $0.25 + 0.30 + 0.45 + 0 = 1$
2. find the error: "90 percent of API sign-ins are flagged, so 90 percent of flagged sign-ins came through the API." -> 90 percent is $P(A \mid E_3)$, a share of the 10 API sign-ins. the other is $P(E_3 \mid A) = 9/20 = 0.45$, a share of the 20 flagged. same top, 9, different wholes
3. the binary channel: sent 0 arrives as 0 with probability 0.9, sent 1 arrives as 0 with probability 0.05. now 70 percent of signals sent are 1s, not 40. a 0 is received. chance a 0 was sent? -> 30 percent 0s. top $0.9 \times 0.3 = 0.27$. bottom adds the flipped 1s: $0.27 + 0.05 \times 0.7 = 0.27 + 0.035 = 0.305$. $0.27 / 0.305 \approx 0.885$. with 40 percent 1s: $0.54 / 0.56 \approx 0.964$. same error rates, fewer 0s sent, so a received 0 is less likely to have been sent as 0
4. one fair die, $E_1 = \{1, 2\}$, $E_2 = \{3, 4\}$. (a) $A = \{1, 3\}$: do the conditions hold? $P(E_1 \mid A)$ with the formula, checked by counting. (b) $A = \{1, 5\}$: which condition fails, what goes wrong if the formula is used anyway? -> (a) yes. nothing shared, each $\frac13$, $P(A) = \frac26 > 0$, $A$ inside $\{1, 2, 3, 4\}$. not exhaustive, 5 and 6 left out, not needed. $P(A \mid E_1) = P(A \mid E_2) = \frac12$, each product $\frac12 \times \frac13 = \frac16$, $P(E_1 \mid A) = \frac{1/6}{1/6 + 1/6} = \frac12$. counting: one of the two faces of $A$, the 1, is in $E_1$. (b) 5 in no $E_i$, $A$ not inside the union. formula gives $\frac{1/6}{1/6 + 0} = 1$. true value $\frac{1/6}{2/6} = \frac12$. the sum misses the 5: $\frac16$, not $P(A) = \frac26$
5. sketch $S$, three strips $E_1$, $E_2$, $E_3$ that do not fill it, and an $A$ the theorem allows. shade the part of $A$ whose share of $A$ is $P(E_2 \mid A)$ -> box $S$, smaller rectangle inside cut into three strips, a margin outside them. $A$ wholly inside the rectangle, crossing the strips. shaded: the piece of $A$ in the $E_2$ strip
6. from memory: the four lines that prove $P(A) = \sum_{i} P(A \mid E_i)\,P(E_i)$, with the reason for each -> $A = A \cap \bigcup E_i$, $A$ inside the union. $= \bigcup (A \cap E_i)$, intersection distributes over union. $P(A) = \sum P(A \cap E_i)$, pieces do not overlap, axiom 3. $= \sum P(A \mid E_i)\,P(E_i)$, multiplication rule for each piece

## Figures, where they help
- `signins`: with the sign-in example, before the reader's question. `conditions`: with the comparison to total probability. `proof`: before the proof in symbols. `tree`: with how to remember it. `reversed`: with the mistake to avoid
