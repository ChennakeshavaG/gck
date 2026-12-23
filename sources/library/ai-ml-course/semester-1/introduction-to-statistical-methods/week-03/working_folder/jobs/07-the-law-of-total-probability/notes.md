# Facts for "The law of total probability"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- overall chance of an event from its chance inside each group and the size of each group. conditions on the groups, the law, its proof line by line, the tree diagram, a gas station worked in full, the law run backwards for an unknown rate or share

## Links (full addresses, use each once or more)
- spam filter, false positive: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- distributivity rule: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- mean of a frequency table: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- sample space, union, intersection, exhaustive, mutually exclusive, explained there (the word partition is new here): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- axiom 3, addition rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events, against mutually exclusive: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- conditional probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- the 100 students on three circles, the distributive law of sets: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/
- tree diagram, first drawn. "second adult is right-handed": /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- the law with two pieces, a 0 sent or a 1 sent: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/
- Bayes' theorem, uses the weaker condition: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/

## What other pages rely on, keep
- the law and its conditions. the names exhaustive, mutually exclusive, partition
- the gas station: 40, 35, 25 percent. rates 30, 60, 50 percent. letters $A_1$ regular, $A_2$ plus, $A_3$ premium, $B$ fills the tank

## What problem this solves
- a chance is often known group by group, the overall chance is wanted
- a spam filter: rate of false positives (good mail wrongly sent to spam, link) measured for each source of mail, with each source's share of the good mail. the law gives the overall rate
- the same sum: denominator of Bayes' theorem (link)
- uses $P(B \mid A)$, chance of $B$ once $A$ is known to have happened (link: conditional probability), and $P(A \cap B) = P(B \mid A)\,P(A)$ (link: multiplication rule)

## The gas station, first by counting. Figure `mix`
- customers: 40 percent use regular gas, 35 percent plus, 25 percent premium
- of those using regular, only 30 percent fill the tank. of plus, 60 percent. of premium, 50 percent
- asked: chance that the next customer fills the tank. each rate known only inside its group, groups differ in size
- 200 customers: 80 regular, 70 plus, 50 premium
- question for the reader, before the figure: count the filled squares, what share of the 200 fill the tank
- `mix`: each block as wide as its share, filled as high as its rate: 3 of 10 rows, 6 of 10, 5 of 10
- $24 + 42 + 25 = 91$, share $\frac{91}{200} = 0.455$. each count is rate times group size: 24 is 30 percent of 80
- the law: this count for any number of groups, probabilities in place of counts

## The conditions. Figure `partition`
- the count works because every customer is in exactly one block
- $S$: the sample space, all outcomes. $\cup$ union, in either. $\cap$ intersection, in both. $\varnothing$ the empty set (link)
- `partition`: a die's six faces grouped three ways. top: each face in exactly one event. middle: 5 and 6 in no event. bottom: 3 in two events
- events $A_1, A_2, \dots, A_k$ are **exhaustive**: together they cover $S$, whatever the outcome at least one happens. middle row fails this

$$
A_1 \cup A_2 \cup \dots \cup A_k = S
$$

- **mutually exclusive**: every pair shares nothing, no two can happen together. bottom row fails this

$$
A_i \cap A_j = \varnothing \quad \text{for every } i \ne j
$$

- the condition is on every pair. $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$: no face common to all three, yet each pair shares a face, so not mutually exclusive
- both together: a **partition** of $S$, pieces with no gaps and no overlaps, every outcome in exactly one piece
- simplest partition into two: an event and its complement, $A$ and $A^c$
- on people: the 100 students (link). 47 play cricket, 41 football, 38 tennis, 10 all three, 20 none. three sports not a partition: they overlap, and 20 are in none. "plays football" and "does not play football": a partition. the eight regions of the three-circle Venn diagram, from "only cricket" to "no sport": a partition, each student in exactly one region

## The law. Figure `law`
- $A_1, \dots, A_k$ mutually exclusive and exhaustive, each with $P(A_i) > 0$. then for any event $B$:

$$
\begin{aligned}
P(B) &= P(B \mid A_1)\,P(A_1) \\
&\quad + P(B \mid A_2)\,P(A_2) \\
&\quad + \cdots \\
&\quad + P(B \mid A_k)\,P(A_k)
\end{aligned}
$$

- with $\sum$, sum of the terms as $i$ runs from 1 to $k$:

$$
P(B) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)
$$

- $P(A_i)$: size of group $i$ as a probability. $P(B \mid A_i)$: chance of $B$ inside that group, its rate. $P(B)$: chance of $B$ with no condition
- said aloud: "B given A 1 times A 1, plus B given A 2 times A 2, and so on"
- `law`: partition as strips that fill $S$, $B$ an oval across them. the strip lines cut $B$ into the pieces the law adds. $B$ does not reach $A_k$, an empty piece
- reading: a weighted average of the rates. the mean of a frequency table (link) multiplies each value by its frequency, adds, divides by the total. here values are the rates, weights are the sizes $P(A_i)$, which already add to 1
- so $P(B)$ is never below the smallest rate or above the largest. gas station: between 0.3 and 0.6
- wrong: the plain average $\frac{0.3 + 0.6 + 0.5}{3} \approx 0.467$, counts the small premium group as much as the large regular one
- same sum in software: a cache split over shards. each request goes to exactly one shard, so shards are a partition of the requests. overall hit rate = each shard's hit rate weighted by its share of requests

## The proof. Figure `proof`
- to remember: formula and conditions. the proof shows where each condition is used
- `proof`: five panels, one per step, new part of each step in the accent colour. panel 5 rewrites the piece in $A_2$, every piece treated the same way

$$
\begin{aligned}
B &= B \cap S \\
&= B \cap (A_1 \cup \dots \cup A_k) \\
&= (B \cap A_1) \cup \dots \cup (B \cap A_k)
\end{aligned}
$$

$$
\begin{aligned}
P(B) &= \textstyle\sum_{i=1}^{k} P(B \cap A_i) \\
&= \textstyle\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)
\end{aligned}
$$

- step 1: $B$ lies inside $S$, so the part of $B$ in $S$ is $B$ itself
- step 2: $A_i$ exhaustive, so $S$ replaced by their union. why $S$ is brought in at all: $B$ alone gives nothing to replace. the one use of exhaustive: the pieces miss no part of $B$
- step 3: distributive law of sets (link: Venn regions), intersection distributes over union. for any sets $X$, $Y$, $Z$: $Z \cap (X \cup Y)$ is $(Z \cap X) \cup (Z \cap Y)$. intersection in the part of multiplication, union in the part of addition, as in $c\,(a + b) = ca + cb$ (link: distributivity rule). applied again, holds for any finite number of sets. order inside an intersection does not matter, $B \cap A_i$ is $A_i \cap B$
- step 4: the pieces $B \cap A_i$ are mutually exclusive, so the probability of their union is the sum of theirs: axiom 3, applied again for $k$ events (link). the first sum is $P(B \cap A_1) + \dots + P(B \cap A_k)$. the one use of mutually exclusive: no correction term. for two events $X$, $Y$ that may overlap, the addition rule (same link) subtracts $P(X \cap Y)$ from $P(X) + P(Y)$, since both count the overlap
- step 5: definition $P(B \mid A_i) = \frac{P(B \cap A_i)}{P(A_i)}$, needs $P(A_i) > 0$, both sides times $P(A_i)$: $P(B \cap A_i) = P(B \mid A_i)\,P(A_i)$, the multiplication rule

## Why the pieces do not overlap. Figure `apart`
- likely doubt at step 4: $B$ reaches into several $A_i$, so how can its pieces share nothing?
- two events are enough. a point in both pieces would be in $A_1$ and in $A_2$. no such point

$$
\begin{aligned}
&(A_1 \cap B) \cap (A_2 \cap B) \\
&\quad = (A_1 \cap A_2) \cap B \\
&\quad = \varnothing \cap B = \varnothing
\end{aligned}
$$

- so the pieces are mutually exclusive whenever the $A_i$ are, whatever $B$ is
- `apart`: circles $A_1$, $A_2$ apart, $B$ across both, two filled pieces share nothing. middle of $B$ in neither circle, since two circles do not fill $S$. a partition leaves no such part

## What is assumed about B
- nothing. likely doubt: must $B$ be exclusive with the $A_i$, or exhaustive with them? no, both conditions are about the $A_i$ only
- $A_i$ fill $S$, so a non-empty $B$ meets at least one. some pieces may be empty (as in $A_k$ in the figure of the law), their terms are 0
- likely doubt: does a conditional probability mean $B$ depends on $A_i$? no. $P(A_i \cap B) = P(B \mid A_i)\,P(A_i)$ for any two events, dependent or not, as long as $P(A_i) > 0$
- an $A_i$ with probability 0 adds nothing, left out
- if $B$ is independent (link) of every $A_i$, each rate equals $P(B)$
- the proof uses mutually exclusive, a different property from independent

## What goes wrong without each condition. Figure `fail`
- one die, $B = \{3, 4\}$, $P(B) = \frac26$. question for the reader, before the figure: the sum of the law for each of three groupings
- groupings: $\{1,2,3\}$ and $\{4,5,6\}$. $\{1,2,3\}$ and $\{3,4,5,6\}$. $\{1,2\}$ and $\{4,5,6\}$
- `fail` holds the three with their sums. partition: $\frac16 + \frac16 = \frac26$, right
- overlap: $\frac16 + \frac26 = \frac36$. the 3 is in both pieces, counted twice. too large by $P(B \cap A_1 \cap A_2) = \frac16$, the correction of the addition rule
- gap: $0 + \frac16 = \frac16$. the 3 is in no piece. too small
- in general: events that cover $S$ but overlap count every outcome of $B$ at least once, sum at least $P(B)$. mutually exclusive events that leave a gap count each at most once, sum at most $P(B)$
- both faults together can cancel, so a sum equal to $P(B)$ does not prove a partition. $A_1 = \{1, 2, 3\}$, $A_2 = \{3, 5, 6\}$, same $B$: both pieces are $\{3\}$, sum $\frac26 = P(B)$, yet 3 counted twice, 4 missed
- a true partition, sum exact. the 100 students, one picked at random: $B$ plays cricket, $A_1$ plays football, $A_2$ does not play football. columns $A_1$ and $A_2$ are the two pieces of the partition

|  | $A_1$ | $A_2$ | all |
| --- | --- | --- | --- |
| $B$ | 20 | 27 | 47 |
| all | 41 | 59 | 100 |

$$
\begin{aligned}
P(B) &= P(B \mid A_1)\,P(A_1) \\
&\quad + P(B \mid A_2)\,P(A_2) \\
&= \tfrac{20}{41} \times \tfrac{41}{100} + \tfrac{27}{59} \times \tfrac{59}{100} \\
&= \tfrac{20}{100} + \tfrac{27}{100} = \tfrac{47}{100}
\end{aligned}
$$

## A weaker condition that also gives the sum (deeper). Figure `cover`
- exhaustive is used once, in step 2, only so that every outcome of $B$ is in some $A_i$
- so the sum still equals $P(B)$ when the $A_i$ are mutually exclusive and their union contains $B$, even if part of $S$ is left out
- `cover`: $A_1 = \{1, 2\}$, $A_2 = \{3, 4\}$, faces 5 and 6 left out. $B = \{1, 3\}$: $P(B \mid A_1) = \frac12$, $P(A_1) = \frac26$, same for $A_2$. sum $\frac16 + \frac16 = \frac26 = P(B)$
- with $B = \{1, 5\}$ and the same events: sum $\frac16$ against $P(B) = \frac26$, the 5 is in no $A_i$
- a partition's union is all of $S$, contains every $B$ at once. so the law is stated for a partition
- Bayes' theorem (link) asks only that the union of its events contains the event seen, and its proof uses this weaker form

## The tree diagram. Figure `tree`
- **tree diagram** (link: first drawn there): a branch for each result of a stage, labelled with its probability given the stages before. **leaf**: end of a path, holds the product of the branches along it
- first stage: the partition. second stage: $B$ or not
- `tree`: start is $S$. first $P(A_i)$, then $P(B \mid A_i)$. only branches ending in $B$ drawn
- leaf of the path through $A_i$ is $P(A_i \cap B)$ by the multiplication rule. adding the leaves that end in $B$ is the law
- first branches add to 1, because the $A_i$ are a partition
- "second adult is right-handed" (link: same post as the tree) was this law already, partition: first pick right-handed or left-handed

## The gas station with the law. Figure `station`
- $A_1$ uses regular, $A_2$ plus, $A_3$ premium. $B$ fills the tank
- check the conditions: a customer buys one kind, so mutually exclusive. $40 + 35 + 25 = 100$ percent, so exhaustive
- reading the rate: "of those using regular, only 30 percent fill their tanks" is not that a regular customer always fills or never fills. it is a chance of 0.3 for a customer known to use regular: $P(B \mid A_1) = 0.3$
- $P(B \mid A_2) = 0.6$, $P(B \mid A_3) = 0.5$. $P(A_1) = 0.4$, $P(A_2) = 0.35$, $P(A_3) = 0.25$
- question for the reader, before the figure: the three products and their sum
- `station`: all six paths. three boxed leaves end in $B$, add to 0.455. all six add to 1

$$
\begin{aligned}
P(B) &= 0.3 \times 0.4 + 0.6 \times 0.35 \\
&\quad + 0.5 \times 0.25 \\
&= 0.12 + 0.21 + 0.125 \\
&= 0.455
\end{aligned}
$$

- same as the 200 squares. check: "not B" leaves $0.28 + 0.14 + 0.125 = 0.545 = 1 - 0.455$
- two-piece use of the law: a noisy binary channel (link)

## The answer depends on the mix. Figure `mixes`
- same three rates, three mixes of customers. all regular 0.3. the station's mix 0.455. all plus 0.6
- `mixes`: each part as wide as its share, filled as high as its rate. line is $P(B)$, the fill levelled out across the bar. moves with the mix, stays between 0.3 and 0.6

## The law run backwards. Figure `backwards`
- new kind of question: the total $P(B)$ is given, one number inside the sum is missing. write the law with a letter for the missing number, solve the equation for it
- nothing new is needed: one equation, one unknown
- first case, a rate is missing. the gas station in another month, same shares 0.4, 0.35, 0.25. regular 0.3 and plus 0.6 as before, premium's rate not known. overall 48 percent of customers filled the tank. let $r = P(B \mid A_3)$

$$
\begin{aligned}
0.12 + 0.21 + 0.25\,r &= 0.48 \\
0.25\,r &= 0.15 \\
r &= 0.6
\end{aligned}
$$

- dividing by the group's share needs $P(A_3) > 0$. result must lie from 0 to 1. here the total could only be from 0.33 ($r = 0$) to 0.58 ($r = 1$), any other total means a wrong number somewhere
- second case, shares are missing. one kind of tool made on three machines. machine 1 makes 30 percent of the tools, machines 2 and 3 the other 70 percent between them. not defective: 98 percent of machine 1's tools, 95 of machine 2's, 97 of machine 3's. what shares must machines 2 and 3 make so that a tool picked at random is not defective with probability 0.96?
- $A_i$: the tool came from machine $i$. $B$: the tool is not defective. each tool comes from one machine, so a partition
- two shares unknown, but one letter is enough: the shares of a partition add to 1. $P(A_2) = x$, so $P(A_3) = 0.7 - x$
- `backwards`: the tree with $x$ and $0.7 - x$ on two first branches, leaves 0.294, $0.95x$, $0.97(0.7 - x)$. it shows the answer, so any question to the reader comes before it

$$
\begin{aligned}
&0.98 \times 0.3 + 0.95\,x \\
&\quad + 0.97\,(0.7 - x) = 0.96 \\
&0.294 + 0.95\,x \\
&\quad + 0.679 - 0.97\,x = 0.96 \\
&0.973 - 0.02\,x = 0.96 \\
&x = \tfrac{0.013}{0.02} = 0.65
\end{aligned}
$$

- machine 2 makes 65 percent, machine 3 makes $0.7 - 0.65 = 0.05$, 5 percent
- check by running the law forwards: $0.294 + 0.6175 + 0.0485 = 0.96$
- does the size make sense: the 70 percent must supply $0.96 - 0.294 = 0.666$, a rate of $\frac{0.666}{0.7} \approx 0.951$ over the two machines. very near machine 2's 0.95, so nearly all of it from machine 2
- when it can be solved: the two unknown groups need different rates. with equal rates $x$ cancels: any split gives the same total. and $x$ must come out from 0 to 0.7: totals from 0.959 (all of the 70 percent from machine 2) to 0.973 (all from machine 3) can be reached, no others

## Symbols
- $S$, "the sample space": all possible outcomes
- $A_1, \dots, A_k$, "A 1 to A k": the groups, a partition of $S$
- $P(A_i)$, "probability of A i": size of group $i$
- $P(B \mid A_i)$, "probability of B given A i": the rate of $B$ inside group $i$
- $P(B)$, "probability of B": overall chance of $B$
- $\cup$, "or". $\cap$, "and". $\varnothing$, "the empty set"
- $\sum_{i=1}^{k}$, "sum for i from 1 to k"

## To remember
- partition: exhaustive (union is $S$) and mutually exclusive (every pair shares nothing)
- for a partition and any event $B$: $P(B) = \sum_{i} P(B \mid A_i)\,P(A_i)$
- a weighted average of the rates, weights the group sizes, so from the smallest rate to the largest
- proof: $B = B \cap S$. $S$ replaced by the union. distributive law cuts $B$ into pieces. pieces do not overlap, so they add. each piece is $P(B \mid A_i)\,P(A_i)$
- exhaustive: no part of $B$ missed, a gap can make the sum too small. mutually exclusive: no part counted twice, an overlap can make it too large
- nothing assumed about $B$, including whether it depends on the $A_i$
- tree: multiply along each path, add the paths that end in $B$
- backwards: total known, one rate or share missing: write the sum with a letter, solve, check forwards

## Test yourself
1. three machines make 50, 30, 20 percent of a factory's items, faulty 1, 2, 5 percent of the time. chance that a random item is faulty? check that it lies where it must -> $A_i$ made by machine $i$, $B$ faulty. $0.01 \times 0.5 = 0.005$, $0.02 \times 0.3 = 0.006$, $0.05 \times 0.2 = 0.010$, $P(B) = 0.021$. between 0.01 and 0.05. a partition: each item from one machine, shares add to 100 percent
2. find the error: "The gas station's rates are 0.3, 0.6 and 0.5, so the chance that a customer fills the tank is their average, about 0.467." -> plain average weights the kinds equally, but regular has 40 percent of customers, premium 25. weighted: $0.12 + 0.21 + 0.125 = 0.455$
3. one throw of a die, partition or not, and which condition fails: (a) $\{1, 2\}$, $\{3, 4, 5\}$, $\{6\}$. (b) odd $\{1, 3, 5\}$, prime $\{2, 3, 5\}$, $\{4, 6\}$. (c) $\{1, 2, 3\}$, $\{4, 5\}$ -> (a) partition. (b) not mutually exclusive, 3 and 5 are both odd and prime. it is exhaustive. (c) not exhaustive, 6 in neither. it is mutually exclusive
4. the 100 students: $A_1$ plays cricket, $A_2$ plays football, $B$ plays tennis. 19 play cricket and tennis, 17 football and tennis, 10 all three. sum of the law, against $P(B) = 0.38$? who is counted twice, who is missed? -> each product is the chance of both events: $P(B \cap A_1) = 0.19$, $P(B \cap A_2) = 0.17$, sum 0.36, short of 0.38. both conditions fail. the 10 who play all three counted twice, adding 0.10. those who play only tennis missed: $38 - (19 + 17 - 10) = 12$, losing 0.12. $0.38 + 0.10 - 0.12 = 0.36$
5. $A_1$, $A_2$ two events of a partition, each with probability above 0. independent? -> no. $P(A_1 \cap A_2) = 0$, but $P(A_1)\,P(A_2) > 0$. dependent (link: independent events, any two mutually exclusive events with positive probabilities)
6. draw the gas station tree from memory, a number on every branch and leaf, mark the leaves that add to $P(B)$ -> first 0.4, 0.35, 0.25. then fill or not: 0.3 and 0.7, 0.6 and 0.4, 0.5 and 0.5. leaves 0.12 and 0.28, 0.21 and 0.14, 0.125 and 0.125, adding to 1. fill leaves add to 0.455
7. a cache has two shards, every request goes to exactly one. shard 1 answers 90 percent of its requests from the cache, shard 2 answers 60 percent. overall hit rate 0.78. what share of requests goes to shard 1? -> share $x$: $0.9x + 0.6(1 - x) = 0.78$, so $0.6 + 0.3x = 0.78$, $x = 0.6$. check: $0.54 + 0.24 = 0.78$

## Figures, where they help
- `mix`: after its question. `partition`: before the two definitions. `law`: after the formula. `proof`: before the two displays of the proof. `apart`: at the doubt on step 4. `fail`: after its question. `cover`: with the weaker condition. `tree`: after the reminder of a tree diagram. `station`: after its question. `mixes`: after the worked answer. `backwards`: after the three machines are set up with $x$
