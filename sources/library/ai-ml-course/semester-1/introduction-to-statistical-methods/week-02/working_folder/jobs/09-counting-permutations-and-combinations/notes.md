# Facts for "Counting: permutations and combinations"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- counting outcomes without listing them: the product rule, factorials, permutations when order matters, combinations when it does not. used for probabilities: a committee, faulty items in a sample, heads in a row of tosses

## Links (full addresses, use each once or more)
- sample space, event, mutually exclusive; the coin sequences: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- classical definition, addition of mutually exclusive events, complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- 36 ordered pairs of two dice, eleven sums not equally likely: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/
- independent events, product of the chances; the post before: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- drawing one at a time, second factor changed by the first draw: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- with and without replacement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- a number attached to each outcome, such as how many are faulty (random variable); taught later: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- factorial, where it is used in Taylor polynomials: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/

## Headings other pages rely on
- one heading worded exactly "Combinations: order does not matter"
- one heading worded exactly "Arrangements of heads and tails": a later post on the binomial distribution points to it

## What problem this solves
- reminder (link: three definitions): equally likely outcomes, finite $S$: $P(E)$ is outcomes in $E$ over outcomes in $S$
- one die or two dice: outcomes can be listed. committee of 5 from 12 people: 792 possible committees. nobody lists them
- counting rules give the two numbers of the fraction without a list
- question to settle every time: does the order of picking make a different outcome?

## Choices made in steps: the product rule. Figure `tree`
- four letters A, B, C, D. two places to fill, no letter used twice. question for the reader, before the figure: how many ordered pairs?
- `tree`: first place 4 choices, under each the 3 letters left, $4 \times 3 = 12$ ordered pairs
- **product rule**: first step can be done in $a$ ways, and after each of them the second step in $b$ ways: $a \times b$ ways to do both. more steps: multiply on
- condition: the number of choices at the second step is the same whatever was chosen first. which choices are left may differ (after A: B, C, D. after B: A, C, D), how many may not. when the number differs, count each case alone and add
- each pair counted once: every path down the tree ends in a different ordered pair
- same choice allowed again: $n$ choices at each of $r$ steps, $n \times n \times \dots = n^r$. PIN of 4 digits: $10^4 = 10000$. $5$ tosses of a coin: $2^5 = 32$ sequences. two dice: $6 \times 6 = 36$ (link: worked problems)

## Factorial
- all of $n$ different objects in a row, each used once: $n$ choices for the first place, $n - 1$ for the second, down to 1
- **factorial**, for a whole number $n \ge 1$, "n factorial" (link: Taylor polynomial):

$$
n! = n(n - 1)(n - 2) \cdots 3 \cdot 2 \cdot 1
$$

- $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$
- $n! = n \times (n - 1)!$, for $n \ge 1$: first place filled in $n$ ways, the rest is a row of $n - 1$. again: $n! = n(n - 1)(n - 2)!$ for $n \ge 2$. lets most of a fraction cancel: $\frac{12!}{7!} = 12 \times 11 \times 10 \times 9 \times 8 = 95040$
- $0! = 1$. $n = 1$ in the line above: $1! = 1 \times 0!$, so $0!$ has to be 1. as a count: one way to arrange nothing, the empty row
- grows fast. $20!$ is 2432902008176640000, fits a Java `long`. $21!$ does not. so cancel before multiplying

## Permutations: order matters
- **permutation**: an ordered pick of $r$ objects from $n$ different objects, none used twice. AB and BA are two permutations
- $r$ places, product rule: $n$ choices, then $n - 1$, down to $n - r + 1$ for the last. $r$ factors
- why the last factor is $n - r + 1$: $r - 1$ objects already used when the last place is filled
- the product is $n!$ with its tail $(n - r)!$ divided out, for $0 \le r \le n$:

$$
\begin{aligned}
{}^nP_r &= n(n - 1) \cdots (n - r + 1) \\
&= \frac{n!}{(n - r)!}
\end{aligned}
$$

- 2 of 4 letters: $\frac{4!}{2!} = \frac{24}{2} = 12$, the 12 of `tree`
- $r = n$: ${}^nP_n = \frac{n!}{0!} = n!$, all the objects in a row
- example: 10 runners, first, second and third place, no ties: ${}^{10}P_3 = 10 \times 9 \times 8 = 720$ results

## Combinations: order does not matter. Figure `groups`
- same 10 runners, three equal prizes: order of the three names makes no difference. 720 counts each group of three more than once
- **combination**: a set of $r$ objects chosen from $n$ different objects, none twice, order ignored. AB and BA are one combination
- question for the reader, before the figure: 3 letters from A, B, C, D, 24 ordered picks. how many different sets?
- `groups`: the 24 ordered picks in four rows, one row for each set, six orders in each row. $\frac{24}{6} = 4$
- why divide by $r!$: each set of $r$ objects can be put in order in $r!$ ways, so it stands $r!$ times among the permutations, every set the same number of times:

$$
{}^nP_r = r! \times {}^nC_r
$$

- both sides divided by $r!$, for $0 \le r \le n$:

$$
\binom{n}{r} = {}^nC_r = \frac{n!}{r!\,(n - r)!}
$$

- $\binom{n}{r}$ and ${}^nC_r$: two ways to write one number, "n choose r"
- three equal prizes: $\frac{720}{3!} = \frac{720}{6} = 120$ groups
- by hand: $r$ factors on top going down from $n$, $r!$ below:

$$
\begin{aligned}
\binom{12}{5} &= \frac{12 \times 11 \times 10 \times 9 \times 8}{5 \times 4 \times 3 \times 2 \times 1} \\
&= \frac{95040}{120} = 792
\end{aligned}
$$

### Values to know, and the check each one gives
- $\binom{n}{n} = 1$: all the objects taken, one way. formula: $\frac{n!}{n!\,0!} = 1$, needs $0! = 1$
- $\binom{n}{0} = 1$: nothing taken, one way
- $\binom{n}{1} = n$, not 1: one object, any of the $n$. formula: $\frac{n!}{1!\,(n - 1)!} = n$
- $\binom{n}{2} = \frac{n(n - 1)}{2}$, for $n \ge 2$: pairs. 10 objects, 45 pairs
- $\binom{n}{r} = \binom{n}{n - r}$: choosing the $r$ to take is choosing the $n - r$ to leave. $\binom{10}{8} = \binom{10}{2} = 45$, quicker by the small one
- $r$ larger than $n$: no way to choose, the count is 0

### Which count fits
- table, two columns:

| Question | Count |
| --- | --- |
| order matters, no repeats | ${}^nP_r$ |
| order does not matter, no repeats | $\binom{n}{r}$ |
| order matters, repeats allowed | $n^r$ |

- words: "arrange", "first and second", "president and secretary", "password": order. "choose", "committee", "sample", "a hand of cards": no order
- test when unsure: swap two of the picked objects. a different outcome? then order matters
- Python has both, run and checked:

```python
from math import comb, factorial, perm

print(perm(4, 2))     # 12, ordered pairs from 4
print(comb(12, 5))    # 792, sets of 5 from 12
print(perm(12, 5) == factorial(5) * comb(12, 5))  # True
```

## Arrangements of heads and tails. Figure `strings`
- coin tossed 5 times. question for the reader, before the figure: how many of the 32 sequences have exactly 2 heads?
- number the tosses 1 to 5. a sequence with 2 heads is fixed by naming the 2 positions where the heads fall, the rest are tails. order of naming does not matter: positions 1 and 3 is the same sequence as 3 and 1. so choose 2 positions of 5: $\binom{5}{2} = \frac{5 \times 4}{2} = 10$
- `strings`: the ten sequences, each with its pair of positions beside it. one pair, one sequence
- general: rows of $n$ places, each place one of two kinds, exactly $k$ of the first kind: $\binom{n}{k}$ rows. success and failure, boy and girl, 1 and 0 in a bit string. $k$ from 0 to $n$
- the objects chosen are the positions, all different, though the heads look alike
- all values of $k$ together give every sequence: $1 + 5 + 10 + 10 + 5 + 1 = 32 = 2^5$. in general the $\binom{n}{k}$ for $k = 0$ to $n$ add to $2^n$

### Fair coin: exactly, at least, at most, both kinds
- fair coin, tosses independent (link: independent events): the $2^n$ sequences are equally likely. $P(\text{exactly } k \text{ heads}) = \binom{n}{k} / 2^n$. only for a chance of $\frac{1}{2}$ on each toss
- 6 tosses, $2^6 = 64$ sequences. counts for 0 to 6 heads: 1, 6, 15, 20, 15, 6, 1, sum 64
- questions for the reader, one by one. same numbers for a family of 6 children, boys and girls equally likely and births independent
  - exactly 2 heads: $\frac{15}{64} \approx 0.234$
  - at least 1 head: everything but TTTTTT, complement rule, $1 - \frac{1}{64} = \frac{63}{64}$
  - at most 4 heads: everything but 5 or 6 heads, $1 - \frac{6 + 1}{64} = \frac{57}{64} \approx 0.891$
  - both heads and tails appear: everything but the two sequences all alike, $1 - \frac{2}{64} = \frac{31}{32}$
- exactly one count to add for each $k$, adding is allowed because "exactly 5 heads" and "exactly 6 heads" are mutually exclusive

### When heads and tails are not equally likely
- coin with chance 0.6 of heads, 5 independent tosses, exactly 2 heads. sequences not equally likely now, so counting over 32 is wrong
- each sequence with 2 heads and 3 tails has the same chance, whatever the order: the same five factors multiplied, $0.6^2 \times 0.4^3 = 0.02304$. HHTTT: $0.6 \times 0.6 \times 0.4 \times 0.4 \times 0.4$. TTHTH: same factors in another order
- multiplying for all five tosses: needs them mutually independent, each toss unaffected by all the others (link: multiplication rule)
- ten such sequences, no two can happen together, so add: $10 \times 0.02304 = 0.2304$
- $\binom{n}{k}$ counts the sequences, the powers give the chance of one. a later post builds the binomial distribution on this

## Probabilities by counting: a committee. Figure `committee`
- 8 men, 4 women. committee of 5, every set of 5 people equally likely. probability that women are the majority?
- order: a committee is a set, so combinations. all: $\binom{12}{5} = 792$
- majority of 5: 3 or more. only 4 women, so 3 women and 2 men, or 4 women and 1 man
- question for the reader, before the figure: how many committees of each kind?
- `committee`: 3 of 4 women and 2 of 8 men, $4 \times 28 = 112$. 4 of 4 women and 1 of 8 men, $1 \times 8 = 8$
- inside a case multiply: product rule, each choice of women goes with every choice of men. between cases add: no committee is in both

$$
\begin{aligned}
\binom{4}{3}\binom{8}{2} &= 4 \times 28 = 112 \\
\binom{4}{4}\binom{8}{1} &= 1 \times 8 = 8
\end{aligned}
$$

$$
P(\text{majority}) = \frac{112 + 8}{792} = \frac{120}{792} = \frac{5}{33}
$$

- about 0.152
- check on each product: the lower numbers add to 5, the size of the committee. the upper ones add to 12, all the people
- common mistake: 3 women first, then any 2 of the 9 people left: $4 \times \binom{9}{2} = 4 \times 36 = 144$, not 120. a committee with all 4 women is counted 4 times, once for each woman who could be the "extra" one. $112 + 4 \times 8 = 144$. split into cases by the exact number of women instead

## Two motors from ten
- a small capsule needs 2 motors. 10 made, 2 of them will not work, nobody knows which. 2 picked at random, each pair equally likely. (a) both work? (b) one works and the other does not?
- pairs: $\binom{10}{2} = 45$
- (a) both from the 8 good: $\frac{\binom{8}{2}}{45} = \frac{28}{45} \approx 0.622$
- (b) one of the 8 good, one of the 2 bad: $\frac{8 \times 2}{45} = \frac{16}{45} \approx 0.356$
- both bad: $\binom{2}{2} = 1$ pair, $\frac{1}{45}$. check: $28 + 16 + 1 = 45$

### Order on both sides, or on neither
- same question with order, first motor and second motor: ${}^{10}P_2 = 90$ ordered pairs, equally likely too. both good: $8 \times 7 = 56$, $\frac{56}{90} = \frac{28}{45}$. one of each: good then bad $8 \times 2 = 16$, bad then good $2 \times 8 = 16$, $\frac{32}{90} = \frac{16}{45}$. same answers
- why: every pair stands twice among the ordered pairs, top and bottom of the fraction both double
- mistake: 16 over 90, order ignored on top and counted below
- picking one by one without putting back, or both at once: same chances. one by one: $\frac{8}{10} \times \frac{7}{9} = \frac{56}{90}$ (link: multiplication rule)
- drawing with replacement is different: the same motor can come twice. then the $10^2 = 100$ ordered pairs are the equally likely outcomes, and unordered ones are not. same reason that two dice need 36 ordered pairs: (2, 5) and (5, 2) are two outcomes, (3, 3) is one (link: worked problems. link: with and without replacement)

## How many faulty items in a sample. Figure `faulty`
- box of 12 chips, 4 faulty. 3 drawn without replacement, every set of 3 equally likely. find the chance of 0, 1, 2 and 3 faulty chips. then at most 1 faulty. then 1 or 2 faulty. then at least 1 faulty
- all sets: $\binom{12}{3} = \frac{12 \times 11 \times 10}{6} = 220$
- exactly $k$ faulty: $k$ from the 4 faulty, the other $3 - k$ from the 8 good, product rule:

$$
P(k \text{ faulty}) = \frac{\binom{4}{k}\binom{8}{3 - k}}{\binom{12}{3}}
$$

- for $k$ = 0, 1, 2, 3
- question for the reader: fill in the four counts. then the table and figure

| Faulty $k$ | Sets | Chance |
| --- | --- | --- |
| 0 | $1 \times 56 = 56$ | 14/55 |
| 1 | $4 \times 28 = 112$ | 28/55 |
| 2 | $6 \times 8 = 48$ | 12/55 |
| 3 | $4 \times 1 = 4$ | 1/55 |

- $\binom{8}{0} = 1$ in the last row: no good chip taken, one way
- check: $56 + 112 + 48 + 4 = 220$, so the four chances add to 1. do this before using the table
- `faulty`: the four counts as bars, 1 faulty the most common
- at most 1: 0 or 1, $\frac{56 + 112}{220} = \frac{168}{220} = \frac{42}{55} \approx 0.764$
- more than 0 and at most 2: 1 or 2, $\frac{112 + 48}{220} = \frac{160}{220} = \frac{8}{11} \approx 0.727$
- at least 1: complement of none, $1 - \frac{14}{55} = \frac{41}{55} \approx 0.745$
- a list of values with their chances: the distribution of a random variable, here the number of faulty chips, usually $X$. "at most 1" is then $P(X \le 1)$, "1 or 2" is $P(0 < X \le 2)$ (link: random variables)
- general, $N$ items of which $K$ are of one kind, $r$ drawn without replacement: $\binom{K}{k}\binom{N - K}{r - k}$ over $\binom{N}{r}$. a $k$ that cannot happen gives a count of 0

## Steps for such a problem
1. what is one outcome, and are the outcomes equally likely?
2. order or no order? same choice on top and below
3. count all the outcomes
4. split the event into cases with no overlap, "exactly" cases. multiply inside a case, add between cases. or take the complement when that is shorter
5. check: all the cases together give the total

## Symbols
- $n!$, "n factorial": $n(n - 1) \cdots 1$, with $0! = 1$
- ${}^nP_r$, "n P r": ordered picks of $r$ from $n$, no repeats
- $\binom{n}{r}$ or ${}^nC_r$, "n choose r" or "n C r": sets of $r$ from $n$, order ignored, no repeats
- $n$: how many objects there are. $r$: how many are picked
- $k$: how many of the picked ones are of the kind asked about

## To remember
- choices in steps multiply, when the number of choices at each step does not depend on the earlier ones. cases with no overlap add
- order matters: ${}^nP_r = \frac{n!}{(n - r)!}$. order does not: divide by $r!$, $\binom{n}{r} = \frac{n!}{r!\,(n - r)!}$
- $0! = 1$, $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$
- $\binom{n}{k}$: number of sequences of $n$ tosses with exactly $k$ heads, by choosing the positions of the heads
- counting gives a probability only when the counted outcomes are equally likely
- order on both sides of the fraction, or on neither

## Test yourself
1. five servers. (a) pick a primary and a backup. (b) pick two to patch tonight. how many ways each, and why do they differ? -> (a) order matters, $5 \times 4 = 20$. (b) a set, $\frac{20}{2} = 10$. each set of two gives two orders
2. four digits in a row: how many PINs when digits may repeat, and when they may not? how many sets of four different digits? -> $10^4 = 10000$. ${}^{10}P_4 = 10 \times 9 \times 8 \times 7 = 5040$. $\frac{5040}{24} = 210$
3. committee of 4 from 6 men and 5 women, every set equally likely. probability that women are the majority? -> 3 women and 1 man: $\binom{5}{3} \times 6 = 60$. 4 women: $\binom{5}{4} = 5$. all: $\binom{11}{4} = 330$. $\frac{65}{330} = \frac{13}{66} \approx 0.197$
4. a box of 9 parts, 3 defective. 4 drawn without replacement. chance of each possible number of defectives? at most 1? 1 or 2? -> all $\binom{9}{4} = 126$. 0: $1 \times 15 = 15$. 1: $3 \times 20 = 60$. 2: $3 \times 15 = 45$. 3: $1 \times 6 = 6$. sum 126. chances $\frac{5}{42}$, $\frac{10}{21}$, $\frac{5}{14}$, $\frac{1}{21}$. at most 1: $\frac{75}{126} = \frac{25}{42}$. 1 or 2: $\frac{105}{126} = \frac{5}{6}$. 4 defectives cannot happen, there are only 3
5. find the error: "10 bulbs, 3 faulty, 2 drawn without replacement. one good and one faulty in $3 \times 7 = 21$ ways, out of $10 \times 9 = 90$, so the chance is $\frac{21}{90}$." -> 21 ignores order, 90 counts it. $\frac{21}{45} = \frac{7}{15}$, or $\frac{42}{90}$
6. fair coin, 6 tosses. probability of exactly 4 heads? why is it the same as for exactly 2? -> $\binom{6}{4} = 15$, $\frac{15}{64}$. choosing 4 positions for heads is choosing the 2 for tails, $\binom{6}{4} = \binom{6}{2}$
7. draw all the sequences of 4 tosses with exactly 2 heads, positions beside each. check the number with the formula -> HHTT, HTHT, HTTH, THHT, THTH, TTHH. positions 1 2, 1 3, 1 4, 2 3, 2 4, 3 4. $\binom{4}{2} = \frac{4 \times 3}{2} = 6$

## Figures, where they help
- `tree`: product rule, after the question. `groups`: combinations, after the question. `strings`: arrangements of heads and tails, after the question. `committee`: the committee, after the question. `faulty`: the faulty chips, with the table
