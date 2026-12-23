# Facts for "Three definitions of probability, and the addition rule"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- three definitions: count of equally likely outcomes, fraction of trials, three rules any probability obeys. then the addition rule for "A or B", the complement rule, exactly one of two events

## Links (full addresses, use each once or more)
- random experiment, sample space, event, complement, union, intersection, mutually exclusive, exhaustive, Venn diagram; the post before: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- IID rows, and the law of large numbers used for a test score: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- week 1 page, where the chance of a 3 on a fair die was given as 1/6: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/
- "empirical", as in the empirical relationship of mean, median, mode: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- worked problems, among them which lists of numbers can be probabilities: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/
- independent events, a different idea from mutually exclusive: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- "A only" and "neither" on Venn regions, put to use: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/

## What problem this solves
- probability of an event: a number from 0 to 1, how likely the event is
- machine learning uses it from the start: test score of 92 percent, a probability measured from data. IID (independent and identically distributed) data, defined with probabilities (link: IID)
- where does the number come from? three answers: count equally likely outcomes. count how often the event happened. set down three rules any probability must obey
- reminders (link: post before): sample space $S$, set of all outcomes of a random experiment. event, a subset of $S$. $A^c$, outcomes not in $A$. $A \cup B$, in $A$ or $B$ or both. $A \cap B$, in both. mutually exclusive, no outcome shared

## The classical definition. Figure `classical`
- die, $S = \{1, 2, 3, 4, 5, 6\}$. question for the reader, before the figure: chance of an odd number? of a number less than 5?
- `classical`: the two events on the six faces. odd 3 of 6, $\frac{3}{6} = \frac{1}{2}$. less than 5: 4 of 6, $\frac{4}{6} = \frac{2}{3}$
- **classical definition**, when $S$ has a finite number of outcomes and every outcome is equally likely:

$$
P(E) = \frac{\text{outcomes in } E}{\text{outcomes in } S}
$$

- outcomes in $E$: favourable outcomes. outcomes in $S$: possible outcomes. favourable only means "belongs to the event", nobody has to want it
- chance of a 3 on a fair die, $\frac{1}{6}$ (link: week 1 page): same count, one favourable outcome
- fair die: a cube with its weight in the middle, no face favoured, so equally likely. no throw needed, the number comes from counting alone
- loaded die, weighted so 6 comes up more often: still six faces, count still says $\frac{1}{6}$ for a 6, and that is wrong
- no use either for questions with no equally likely cases, such as the chance that a request to a server fails

## The empirical definition. Figure `loaded`
- loaded die: roll many times, count the sixes
- question for the reader, before the figure: 600 rolls of a fair die, how far from 100 is the number of sixes likely to be?
- `loaded`: two dice, 600 rolls each, bars for the six counts, dashed line at 100 (what a chance of 1/6 would give). fair: 108, 91, 104, 89, 114, 94. loaded: 97, 81, 92, 99, 84, 147
- **empirical** probability, also **relative frequency**: the fraction of trials in which the event happened. trial: one run of the experiment

$$
\text{empirical} = \frac{\text{times } E \text{ occurred}}{\text{trials}}
$$

- "empirical": taken from observation (link: empirical relationship). another wording: the fraction of the time similar events happened in the past
- classical and empirical: the two kinds of **objective probability**, counts anyone can repeat and check. as against subjective probability, one person's degree of belief
- a 6 on the fair die: $\frac{94}{600} \approx 0.157$, near $\frac{1}{6} \approx 0.167$. on the loaded die: $\frac{147}{600} = 0.245$
- answer to the question: fair die's counts run from 89 to 114, none exactly 100. in 600 rolls of a fair die, one given face's count is within 9 of 100 in about 7 sets of rolls out of 10, within 18 in about 19 out of 20
- another 600 rolls, other counts. an empirical value is an estimate, it changes from one set of trials to the next
- server logs: 37 failed requests of 10,000, estimate 0.0037 of the chance that a request fails
- test score: 184 of 200 rows right, estimate 0.92 of the chance that the model gets a new row right

## The law of large numbers. Figure `lln`, demo `toss`
- the first few trials can mislead. five tosses of a fair coin: 32 equally likely sequences, one is all heads, so all heads in 1 run out of 32. empirical probability of heads then $\frac{5}{5} = 1$, far from $\frac{1}{2}$. nothing wrong with the coin, five tosses too few
- `lln`: fraction of heads in three runs of 1,000 simulated tosses of a fair coin. wide swings over the first ten tosses, all close in on 0.5. highlighted run starts with five heads. runs end at 0.499, 0.533, 0.473
- **law of large numbers**: over a large number of independent trials, run the same way each time, the empirical probability of an event tends to its true probability, the event's actual chance (made exact under "Empirical and true")
- same law elsewhere (link: IID): a score on many independent test rows comes close to the model's true accuracy
- "tends to": comes close, for a coin seldom lands exactly on it. exactly 500 heads in 1,000 tosses: about 1 run in 40
- more tosses, near 0.5 more often. fraction from 0.45 to 0.55: about 73 runs in 100 after 100 tosses, more than 998 in 1,000 after 1,000 tosses
- the coin does not make up for an early run of heads. after five heads the next toss is still heads with chance $\frac{1}{2}$. the fraction comes back toward 0.5 because later tosses far outnumber the first five
- `toss`: starts after five heads in a row. each tap tosses as many again as there are so far, so the count doubles, 5, 10, 20, up to 10,240. line is the running fraction of heads, two grey lines at 0.45 and 0.55, true 0.5 dashed
- question for the reader, before the demo: how many tosses before the line stays between the two grey lines?
- answer, after the demo: in most runs the line leaves the band now and then over the first hundred or two hundred tosses. in 9 runs of 10 inside from about 400 on, nearly always from 1,000 on. each new run a different path, closing in on 0.5

## Empirical and true probability
- two different numbers
- **true probability**: the event's actual chance, a property of the coin or die and of the way it is thrown. usually unknown. the fraction from many trials estimates it
- theoretical probability: worked out from a model of the experiment, such as "the six faces are equally likely". experimental probability: seen in trials
- classical count: sure to give the true probability when the outcomes really are equally likely. when they are not, it can be wrong, as for a 6 on the loaded die
- counts of both dice are made up: fair die's to look like real rolls, loaded die's to match a true chance of 0.25 for a 6
- a 6 on each die:

| Die | Count | Rolls | True |
| --- | --- | --- | --- |
| fair | 1/6 | 0.157 | 1/6 |
| loaded | 1/6 | 0.245 | 0.25 |

- (if a three-column table is needed: fair and loaded as the two columns, count, rolls, true as rows)
- fair: all three close. loaded: only the rolls come near the truth
- two different methods. classical: counts outcomes, assumes equally likely, no trials. empirical: counts results, needs trials

## The axiomatic definition. Figure `axioms`
- gap left by both: neither says what a probability is in general. classical needs equally likely outcomes, empirical gives a new estimate for every set of trials
- events are sets. a probability as a number given to each set, obeying a few rules: then what is known about sets can be used on probabilities
- **axiom**: a rule assumed without proof, from which the rest of a theory is derived
- chosen with care, not at will: each holds for every count and every frequency, so what follows from them is true of real chances
- **probability**: a number $P(E)$ given to each event $E$ of a random experiment with sample space $S$, such that
  1. $P(S) = 1$
  2. $0 \le P(E) \le 1$ for every event $E$
  3. if $E_1 \cap E_2 = \varnothing$, then $P(E_1 \cup E_2) = P(E_1) + P(E_2)$
- keep these three numbers, other posts cite "axiom 1", "axiom 2", "axiom 3"
- $E_1$, $E_2$: any two mutually exclusive events. $\varnothing$: empty set, the null event, no outcomes
- `axioms`: axiom 1 and axiom 3 on the die. $S$ holds all six faces, 6 of 6. $E_1 = \{1, 2\}$, $E_2 = \{5\}$, no face shared, $\frac{2}{6} + \frac{1}{6} = \frac{3}{6}$, same as counting the 3 faces of the union
- axiom 1, why: some outcome of $S$ occurs on every trial
- axiom 2, both ends included because $\varnothing$ and $S$ are events too
- $P(\varnothing) = 0$ follows: $S$ and $\varnothing$ share no outcome, their union is $S$, axiom 3 gives $P(S) = P(S) + P(\varnothing)$
- axiom 3 again and again: any finite number of events, every pair mutually exclusive. three events, $E_1 \cup E_2$ shares nothing with $E_3$:

$$
\begin{aligned}
&P(E_1 \cup E_2 \cup E_3) \\
&= P(E_1 \cup E_2) + P(E_3) \\
&= P(E_1) + P(E_2) + P(E_3)
\end{aligned}
$$

- single outcomes of a finite $S$: mutually exclusive, together make up $S$, so their probabilities add to 1. fair die: six times $\frac{1}{6}$. loaded die, 0.15 for each of faces 1 to 5, 0.25 for a 6: $5 \times 0.15 + 0.25 = 1$, a valid probability, which the classical count could not give (link: worked problems, more lists checked)
- both earlier definitions obey the three rules: count of $S$ over itself is 1. a count is between none and all. counts of sets with nothing in common add
- software picture: axioms as the contract of a Java interface. any assignment of numbers to events that meets it is a probability. classical count and empirical fraction: two implementations. the contract does not say which number an event gets

## Probability as a scale. Figure `scale`
- axiom 2: every probability on one line from 0 to 1
- `scale`: events of one fair die. a 7 at 0, impossible. a 6 at 1/6. odd at 1/2, as likely as not. less than 5 at 2/3. a face from 1 to 6 at 1, certain
- further right, more likely. near 0, rare. 0.5, just as likely to happen as not

## The addition rule. Figure `addition`
- another post links to a heading worded exactly "The addition rule": use those words as the heading
- question for the reader, before the figure: chance of a number that is odd or less than 5, by adding the two chances? check the answer against axiom 2
- $A$ odd $\{1, 3, 5\}$, $B$ less than 5 $\{1, 2, 3, 4\}$, overlap $\{1, 3\}$
- $\frac{3}{6} + \frac{4}{6} = \frac{7}{6}$, more than 1, ruled out by axiom 2. overlap counted twice
- `addition`: three steps on one Venn diagram. $P(A) = \frac{3}{6}$. adding $P(B) = \frac{4}{6}$ gives $\frac{7}{6}$, 1 and 3 counted twice. minus the overlap $\frac{2}{6}$ gives $\frac{5}{6}$, each of the five faces 1 to 5 counted once
- **addition rule**, for any two events:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

- die: $\frac{3}{6} + \frac{4}{6} - \frac{2}{6} = \frac{5}{6}$
- why, from axiom 3. "$B$ only": outcomes of $B$ not in $A$, the event $B \cap A^c$. $A \cup B$ splits into $A$ and $B$ only, nothing shared. $B$ splits into $A \cap B$ and $B$ only, nothing shared. axiom 3 on each split:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B \text{ only}) \\
P(B) &= P(A \cap B) + P(B \text{ only})
\end{aligned}
$$

- second line taken from the first:

$$
\begin{aligned}
&P(A \cup B) - P(B) \\
&= P(A) - P(A \cap B)
\end{aligned}
$$

- $P(B)$ moved across: the rule
- mutually exclusive: $A \cap B = \varnothing$, $P(A \cap B) = 0$, rule becomes axiom 3, $P(A \cup B) = P(A) + P(B)$. odd and even on one die: $\frac{1}{2} + \frac{1}{2} = 1$

## The complement rule. Figure `complement`
- $A$ and $A^c$ share no outcome, together make up $S$. axiom 3, then axiom 1:

$$
\begin{aligned}
P(A) + P(A^c) &= P(A \cup A^c) \\
&= P(S) = 1
\end{aligned}
$$

- **complement rule**, for any event, either way round: $P(A^c) = 1 - P(A)$, $P(A) = 1 - P(A^c)$
- `complement`: $A$ a 6, complement the faces 1 to 5, $1 - \frac{1}{6} = \frac{5}{6}$
- useful when the complement is easier to count. three tosses of a fair coin, 8 equally likely sequences, HHH to TTT. "at least one head": 7 of them. complement "no heads": only TTT. $1 - \frac{1}{8} = \frac{7}{8}$

## Only one of two events. Figure `exactlyone`
- the four regions of a Venn diagram with two circles: $A$ only, both, $B$ only, neither. no two share an outcome, together $S$, so their probabilities add to 1
- "$A$ only": $A$ happens, $B$ does not, $A \cap B^c$. $A$ splits into $A \cap B$ and $A$ only, nothing shared, so by axiom 3, for any two events:

$$
\begin{aligned}
&P(A \cap B^c) \\
&= P(A) - P(A \cap B)
\end{aligned}
$$

- "exactly one of the two": $A$ only or $B$ only, no outcome shared, so add: $P(A) - P(A \cap B)$ and $P(B) - P(A \cap B)$. for any two events:

$$
\begin{aligned}
&P(\text{exactly one}) \\
&= P(A) + P(B) - 2P(A \cap B)
\end{aligned}
$$

- why 2 here and 1 in the addition rule: "at least one" keeps the overlap, counted once. "exactly one" leaves it out altogether, and $P(A) + P(B)$ holds it twice
- also: exactly one = $P(A \cup B) - P(A \cap B)$
- neither and not both, two different events, both from the complement rule:
  - neither: outside both circles, the complement of the union. $P(\text{neither}) = 1 - P(A \cup B)$
  - not both: everything except the overlap, the complement of the intersection. $P(\text{not both}) = 1 - P(A \cap B)$. includes neither, $A$ only, $B$ only
- **De Morgan's laws**, the set facts behind the two:

$$
\begin{aligned}
A^c \cap B^c &= (A \cup B)^c \\
A^c \cup B^c &= (A \cap B)^c
\end{aligned}
$$

- in Java: `!a && !b` same test as `!(a || b)`. `!a || !b` same test as `!(a && b)`
- the same regions with conditions on them: link, Venn regions

### Worked: two services from one company
- households in a suburb: 60 percent get internet from the cable company, 80 percent get television from it, 50 percent both. one household picked at random. at least one of the two services? exactly one?
- $A$ internet, $P(A) = 0.6$. $B$ television, $P(B) = 0.8$. $P(A \cap B) = 0.5$
- at least one is the union: $0.6 + 0.8 - 0.5 = 0.9$
- question for the reader, before the figure: what goes in each of the four regions?
- `exactlyone`: the four regions with their numbers, internet only 0.1, both 0.5, television only 0.3, neither 0.1. the two "only" regions shaded
- internet only $0.6 - 0.5 = 0.1$. television only $0.8 - 0.5 = 0.3$. exactly one $0.1 + 0.3 = 0.4$. formula: $0.6 + 0.8 - 2 \times 0.5 = 0.4$
- neither $1 - 0.9 = 0.1$. not both $1 - 0.5 = 0.5$
- check: $0.1 + 0.5 + 0.3 + 0.1 = 1$

### Worked: the two events from their union and overlap
- given $P(A \cup B) = \frac{7}{8}$, $P(A \cap B) = \frac{1}{4}$, $P(A^c) = \frac{5}{8}$. find $P(A)$, $P(B)$, $P(A \cap B^c)$
- complement rule: $P(A) = 1 - \frac{5}{8} = \frac{3}{8}$
- addition rule turned round, $P(B) = P(A \cup B) - P(A) + P(A \cap B)$: $\frac{7}{8} - \frac{3}{8} + \frac{2}{8} = \frac{6}{8} = \frac{3}{4}$
- $A$ only: $\frac{3}{8} - \frac{2}{8} = \frac{1}{8}$

### Worked: the largest product
- $A$ and $B$ mutually exclusive, and $A \cup B = S$ (exhaustive). largest possible $P(A)\,P(B)$?
- axiom 3 and axiom 1: $P(A) + P(B) = P(S) = 1$. so with $p = P(A)$, $P(B) = 1 - p$. $B$ is $A^c$
- product $p(1 - p)$, $p$ from 0 to 1:

$$
p(1 - p) = \frac{1}{4} - \left(p - \frac{1}{2}\right)^2
$$

- the square is never below 0, and is 0 only at $p = \frac{1}{2}$. largest product $\frac{1}{4}$, when both chances are $\frac{1}{2}$, as for odd and even on a fair die
- values: $p = 0.1$ gives 0.09, $p = 0.3$ gives 0.21, $p = 0.5$ gives 0.25, $p = 0.7$ gives 0.21
- this product is not $P(A \cap B)$, which is 0 here, since the two are mutually exclusive. the product equals $P(A \cap B)$ only for independent events (link: independent)

## The three definitions side by side
- classical: needs equally likely outcomes. gives an exact value, no trials. fails when outcomes are not equally likely
- empirical: needs trials or records. gives an estimate that varies between sets of trials. poor when trials are few
- axiomatic: needs only the three rules. says what every probability obeys. gives no number for a particular event
- true probability is none of the three: the value the empirical fraction tends to, and the value the classical count gives when its condition holds
- next: worked problems on the axioms and the addition rule (link). independent events, a different idea from mutually exclusive ones (link)

## Symbols
- $S$: sample space, all possible outcomes
- $P(E)$, "P of E": the probability of the event $E$
- $\varnothing$, "the empty set": the null event, probability 0
- $A^c$, "A complement" or "not A": outcomes of $S$ not in $A$
- $A \cup B$, "A union B" or "A or B": in $A$ or $B$ or both
- $A \cap B$, "A intersection B" or "A and B": in both
- $A \cap B^c$, "A and not B": $A$ only

## To remember
- classical: outcomes in $E$ over outcomes in $S$, only when all are equally likely. no trials
- empirical: times $E$ occurred over trials. an estimate that changes between sets of trials
- law of large numbers: independent trials run the same way, as they grow the fraction tends to the true probability. close, seldom exact
- axioms: $P(S) = 1$. $0 \le P(E) \le 1$. mutually exclusive events add. single outcomes of a finite $S$ add to 1
- addition rule: $P(A) + P(B) - P(A \cap B)$, overlap counted twice. no overlap, minus term is 0
- complement rule: $P(A^c) = 1 - P(A)$
- $A$ only: $P(A) - P(A \cap B)$. exactly one: $P(A) + P(B) - 2P(A \cap B)$
- neither: $1 - P(A \cup B)$. not both: $1 - P(A \cap B)$

## Test yourself
1. one card from a shuffled deck of 52. probability of red or a face card (jack, queen, king)? -> 26 red, 12 face cards, 6 both (red jacks, queens, kings). $\frac{26}{52} + \frac{12}{52} - \frac{6}{52}$, which is $\frac{32}{52} = \frac{8}{13} \approx 0.62$
2. which definition gives each number, or is it no probability at all? (a) 37 of last month's 10,000 requests failed, so the chance that the next one fails is estimated at 0.0037. (b) a fair die shows a number above 4 with chance $\frac{1}{3}$. (c) a coin with $P(\text{heads}) = 0.6$, $P(\text{tails}) = 0.5$ -> (a) empirical, an estimate of the true chance. (b) classical, faces 5 and 6 of six equally likely. (c) not a probability: heads and tails mutually exclusive and make up $S$, by axioms 1 and 3 they add to 1, but $0.6 + 0.5 = 1.1$
3. find the error: "By the law of large numbers, a fair coin tossed 1,000 times gives exactly 500 heads." -> the fraction tends to 0.5, so it is close to 0.5 after 1,000 tosses. exactly 500 heads in only about 1 run in 40
4. two dice, 36 equally likely pairs. by the complement rule, probability that they show different numbers? -> complement "same number on both", (1, 1) to (6, 6), 6 pairs. $1 - \frac{6}{36} = \frac{30}{36} = \frac{5}{6}$
5. a model gets 184 of 200 test rows right. which definition gives 0.92? what does the law of large numbers say about 2,000 rows from the same source? -> empirical, 184 of 200 trials. with 2,000 independent rows the score tends to be closer to the true accuracy, a better estimate, still not exact
6. draw the Venn diagram of $A$ even, $B$ more than 3 on one die, six faces in their regions. $P(A \cup B)$ by counting, then by the addition rule? -> $A = \{2, 4, 6\}$, $B = \{4, 5, 6\}$, $A \cap B = \{4, 6\}$. 2 in $A$ only, 5 in $B$ only, 1 and 3 outside both. $A \cup B = \{2, 4, 5, 6\}$, $\frac{4}{6}$. rule: $\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$
7. $P(A) = P(B)$. the chance that both happen is $\frac{1}{6}$, and the chance that neither happens is also $\frac{1}{6}$. find $P(A \cup B)$, $P(A)$, the chance of not both, the chance of exactly one -> $P(A \cup B) = 1 - \frac{1}{6} = \frac{5}{6}$. addition rule: $\frac{5}{6} = 2P(A) - \frac{1}{6}$, so $2P(A) = 1$, $P(A) = \frac{1}{2}$. not both: $1 - \frac{1}{6} = \frac{5}{6}$. exactly one: $\frac{1}{2} + \frac{1}{2} - \frac{2}{6} = \frac{2}{3}$. check: $\frac{2}{3} + \frac{1}{6} + \frac{1}{6} = 1$

## Figures and demo, where they help
- `classical`: classical definition. `loaded`: empirical. `lln`, then demo `toss`: law of large numbers. `axioms`: the three rules. `scale`: scale. `addition`: addition rule. `complement`: complement rule. `exactlyone`: the two services
