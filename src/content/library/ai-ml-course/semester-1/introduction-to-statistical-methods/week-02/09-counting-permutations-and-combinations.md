---
title: "Counting: permutations and combinations"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Counting outcomes without listing them: the product rule, factorials, permutations when order matters, combinations when it does not, and how they give probabilities."
---

When outcomes are [equally likely and the sample space is finite](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), the probability of an event $E$ is the number of outcomes in $E$ divided by the total number of outcomes in the sample space $S$:

$$
P(E) = \frac{\text{outcomes in } E}{\text{outcomes in } S}
$$

For a single die you can list all six outcomes. For [two dice you can write out all 36 ordered pairs](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/). But a committee of 5 chosen from 12 people has 792 possible committees, and nobody is going to list them. Counting rules give the two numbers in that fraction without a list.

One question comes up every time: does the order of picking make a different outcome? Picking Alice then Bob for president and secretary is different from picking Bob then Alice. Picking Alice and Bob onto a committee is the same either way. The answer decides which formula to use.

## Choices made in steps: the product rule

Take four letters A, B, C, D. You have two places to fill, and no letter may be used twice. How many ordered pairs can you make?

```figure
tree
A tree showing 4 choices for the first place and, under each, the 3 remaining letters for the second place, giving 12 ordered pairs.
```

The first place can be filled in 4 ways. After each choice, 3 letters remain for the second place. That gives $4 \times 3 = 12$ ordered pairs, and every path down the tree ends at a different one.

This is the **product rule**: if the first step can be done in $a$ ways, and after each of those the second step can be done in $b$ ways, then both steps together can be done in $a \times b$ ways. For more steps, keep multiplying.

The condition is that the number of choices at the second step must be the same no matter what was chosen first. Which choices remain may differ (after A the remaining letters are B, C, D; after B they are A, C, D), but how many there are may not. When the number of second-step choices does depend on the first step, count each first-step case on its own and add them up.

Every path in the tree gives a different ordered pair, so nothing is counted twice. That is why the product gives an exact count.

When the same choice is allowed again, there are $n$ choices at each of $r$ steps, giving $n^r$ outcomes. A PIN of 4 digits: $10^4 = 10{,}000$. Five tosses of a coin: $2^5 = 32$ [sequences](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/). Two dice: $6 \times 6 = 36$ [ordered pairs](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).

## Factorial

To put all $n$ different objects in a row, with each used once, there are $n$ choices for the first place, $n - 1$ for the second, and so on down to 1. The product of all those is the **factorial**, defined for any whole number $n \ge 1$ (you may have met it in [Taylor polynomials](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/)):

$$
n! = n(n-1)(n-2) \cdots 3 \cdot 2 \cdot 1
$$

Some values: $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$.

The factorial has a useful recursive structure. Filling the first place takes $n$ choices, and what remains is a row of $n - 1$ objects, so $n! = n \times (n-1)!$ for $n \ge 1$. Applying the same idea again: $n! = n(n-1)(n-2)!$ for $n \ge 2$. This lets most of a fraction cancel. For instance:

$$
\begin{aligned}
\frac{12!}{7!}
  &= 12 \times 11 \times 10 \times 9 \times 8 \\
  &= 95{,}040
\end{aligned}
$$

We also define $0! = 1$. Substituting $n = 1$ into the recursive form gives $1! = 1 \times 0!$, which forces $0! = 1$. As a count it makes sense: there is one way to arrange nothing, the empty row.

Factorials grow fast. $20!$ is 2432902008176640000, which fits in a Java `long`. $21!$ does not. When computing by hand or in code, cancel before you multiply.

## Permutations: order matters

A **permutation** is an ordered pick of $r$ objects from $n$ different objects, with none used twice. AB and BA count as two different permutations.

By the product rule, there are $n$ choices for the first place, $n - 1$ for the second, and so on. The last place is the $r$-th, and by that point $r - 1$ objects have already been used, so $n - (r-1) = n - r + 1$ choices remain. That is $r$ factors in all. The product is $n!$ with its tail $(n-r)!$ divided away, for $0 \le r \le n$:

$$
\begin{aligned}
{}^nP_r &= n(n-1) \cdots (n-r+1) \\
&= \frac{n!}{(n-r)!}
\end{aligned}
$$

Picking 2 letters from 4: $\frac{4!}{2!} = \frac{24}{2} = 12$, the same 12 ordered pairs from the tree above.

When $r = n$ (all the objects in a row), ${}^nP_n = \frac{n!}{0!} = n!$, which is why we need $0! = 1$.

As an example: 10 runners compete for first, second and third place, with no ties. The number of possible results is ${}^{10}P_3 = 10 \times 9 \times 8 = 720$.

## Combinations: order does not matter

Take the same 10 runners, but now three are chosen for equal prizes. The order of the three names makes no difference. The 720 permutations count each group of three more than once, because they distinguish every rearrangement of the same three people.

A **combination** is a set of $r$ objects chosen from $n$ different objects, with none used twice and order ignored. AB and BA are one combination.

Here is the question that connects the two counts. Take 3 letters from A, B, C, D. There are ${}^4P_3 = 24$ ordered picks. How many different sets are there?

```figure
groups
All 24 ordered picks of 3 letters from A, B, C, D arranged in four rows. Each row holds the 6 orders of one set. 24 divided by 6 is 4 sets.
```

Each set of 3 letters appears in $3! = 6$ different orders among the 24 permutations. Every set contributes the same number of orders, because any set of $r$ objects can be arranged in $r!$ ways. So the number of permutations is $r!$ times the number of combinations:

$$
{}^nP_r = r! \times {}^nC_r
$$

Dividing both sides by $r!$, for $0 \le r \le n$:

$$
\binom{n}{r} = {}^nC_r
  = \frac{n!}{r!\,(n-r)!}
$$

The notations $\binom{n}{r}$ and ${}^nC_r$ both mean the same number, read "n choose r".

For the three equal prizes: $\frac{720}{3!} = \frac{720}{6} = 120$ groups.

To compute by hand, write $r$ factors on top going down from $n$, with $r!$ on the bottom:

$$
\begin{aligned}
\binom{12}{5}
  &= \frac{12 \times 11 \times 10
    \times 9 \times 8}{5 \times 4
    \times 3 \times 2 \times 1} \\
  &= \frac{95{,}040}{120} = 792
\end{aligned}
$$

That is the 792 committees from the opening paragraph.

### Values to know, and the check each one gives

A few special values are worth memorizing, partly because they serve as quick sanity checks.

$\binom{n}{n} = 1$: take all the objects, only one way. The formula gives $\frac{n!}{n!\,0!} = 1$, which again requires $0! = 1$.

$\binom{n}{0} = 1$: take nothing, one way.

$\binom{n}{1} = n$, not 1: one object to pick, and any of the $n$ can be the one. The formula gives $\frac{n!}{1!\,(n-1)!} = n$.

$\binom{n}{2} = \frac{n(n-1)}{2}$ for $n \ge 2$: the number of pairs. With 10 objects, that is 45 pairs.

$\binom{n}{r} = \binom{n}{n-r}$: choosing which $r$ to take is the same as choosing which $n - r$ to leave behind. So $\binom{10}{8} = \binom{10}{2} = 45$, which is much quicker to compute from the small side.

When $r$ is larger than $n$ there is no way to choose, and the count is 0.

### Which count fits

| Question | Count |
| --- | --- |
| order, no repeats | ${}^nP_r$ |
| no order, no repeats | $\binom{n}{r}$ |
| order, repeats allowed | $n^r$ |

Certain words point to order: "arrange", "first and second", "president and secretary", "password". Others point to no order: "choose", "committee", "sample", "a hand of cards".

When you are unsure, try this test: swap two of the picked objects. If that gives a different outcome, order matters.

Python has factorials, permutations and combinations in the standard library:

```python
from math import comb, factorial, perm

print(perm(4, 2))     # 12, ordered pairs from 4
print(comb(12, 5))    # 792, sets of 5 from 12
print(perm(12, 5) == factorial(5) * comb(12, 5))  # True
```

## Arrangements of heads and tails

A coin is tossed 5 times, giving $2^5 = 32$ sequences. How many of those sequences have exactly 2 heads?

Number the tosses 1 to 5. A sequence with 2 heads is completely determined by naming the 2 positions where the heads fall; the rest are tails. The order of naming does not matter: positions 1 and 3 give the same sequence as positions 3 and 1. So the question is: choose 2 positions out of 5, ignoring order. That is $\binom{5}{2} = \frac{5 \times 4}{2} = 10$.

```figure
strings
The ten sequences of 5 tosses with exactly 2 heads, each shown with the pair of positions where the heads fall.
```

Each pair of positions gives exactly one sequence, and each sequence appears exactly once. The objects being chosen are the positions, which are all different, even though the heads themselves look alike.

This idea is general. Whenever you have a row of $n$ places and each place is one of two kinds, the number of rows with exactly $k$ of the first kind is $\binom{n}{k}$. It works for success and failure, boy and girl, 1 and 0 in a bit string, and anything else with two kinds. $k$ can range from 0 to $n$.

All values of $k$ together account for every sequence: $1 + 5 + 10 + 10 + 5 + 1 = 32 = 2^5$. In general, $\binom{n}{0} + \binom{n}{1} + \cdots + \binom{n}{n} = 2^n$.

### Fair coin: exactly, at least, at most, both kinds

When a coin is fair and the tosses are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), the $2^n$ sequences are equally likely, so:

$$
P(\text{exactly } k \text{ heads})
  = \frac{\binom{n}{k}}{2^n}
$$

This holds only when each toss has a $\frac{1}{2}$ chance of heads.

Take 6 tosses. There are $2^6 = 64$ sequences. The counts for 0 through 6 heads are 1, 6, 15, 20, 15, 6, 1, adding to 64. The same numbers apply to a family of 6 children where boys and girls are equally likely and births are independent. Try each of these before reading the answer.

Exactly 2 heads: $\frac{15}{64} \approx 0.234$.

At least 1 head: everything except TTTTTT. By the [complement rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), $1 - \frac{1}{64} = \frac{63}{64}$.

At most 4 heads: everything except 5 or 6 heads. $1 - \frac{6 + 1}{64} = \frac{57}{64} \approx 0.891$.

Both heads and tails appear: everything except the two sequences that are all alike. $1 - \frac{2}{64} = \frac{31}{32}$.

Adding counts for different values of $k$ works because "exactly 5 heads" and "exactly 6 heads" are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) events, and so on for every pair.

### When heads and tails are not equally likely

Suppose a coin has a 0.6 chance of heads and is tossed 5 times independently. What is the probability of exactly 2 heads?

The 32 sequences are no longer equally likely, so dividing a count by 32 would be wrong. But every sequence that has 2 heads and 3 tails is made of the same five factors, just multiplied in a different order. For instance, HHTTT has the chance $0.6 \times 0.6 \times 0.4 \times 0.4 \times 0.4$, and TTHTH has the same factors rearranged. Either way:

$$
0.6^2 \times 0.4^3 = 0.02304
$$

Multiplying the chances for all five tosses is valid because the tosses are [mutually independent, each unaffected by all the others](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/).

There are 10 such sequences, and no two can happen at the same time, so their chances add:

$$
10 \times 0.02304 = 0.2304
$$

The combination $\binom{n}{k}$ counts the sequences, and the powers give the chance of any single one. The [binomial distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) is built on exactly this idea.

## Probabilities by counting: a committee

A group has 8 men and 4 women. A committee of 5 is formed at random, with every set of 5 people equally likely. What is the probability that women are the majority?

A committee is a set, so the count is a combination. The total number of committees is $\binom{12}{5} = 792$.

For women to be a majority of 5, there must be at least 3. Since there are only 4 women in all, the possibilities are 3 women with 2 men, or 4 women with 1 man.

How many committees of each kind are there?

```figure
committee
The two kinds of majority-women committee. Three of 4 women and 2 of 8 men give 4 times 28 equals 112 committees. All 4 women and 1 of 8 men give 1 times 8 equals 8 committees.
```

Inside each case, multiply: by the product rule, every choice of women pairs with every choice of men. Between the two cases, add: no committee belongs to both.

$$
\begin{aligned}
\binom{4}{3}\binom{8}{2}
  &= 4 \times 28 = 112 \\
\binom{4}{4}\binom{8}{1}
  &= 1 \times 8 = 8
\end{aligned}
$$

$$
\begin{aligned}
P(\text{majority})
  &= \frac{112 + 8}{792} \\
  &= \frac{120}{792} = \frac{5}{33}
\end{aligned}
$$

That is about 0.152.

A useful check on each product: the lower numbers in the two combinations add to 5, the committee size, and the upper numbers add to 12, the total number of people.

A common mistake is to pick 3 women first, then fill the remaining 2 seats from the 9 people left: $4 \times \binom{9}{2} = 4 \times 36 = 144$, not 120. This overcounts because a committee with all 4 women gets counted 4 times, once for each woman who could have been the "extra" one among the remaining 9. Notice $112 + 4 \times 8 = 144$. The fix is to split into cases by the exact number of women.

## Two motors from ten

A small capsule needs 2 motors. Ten motors are made, but 2 of them are faulty (nobody knows which). Two are picked at random, with every pair equally likely.

The number of pairs is $\binom{10}{2} = 45$.

**(a) Both work?** Both must come from the 8 good motors: $\frac{\binom{8}{2}}{45} = \frac{28}{45} \approx 0.622$.

**(b) One works, the other does not?** Pick 1 of the 8 good and 1 of the 2 bad: $\frac{8 \times 2}{45} = \frac{16}{45} \approx 0.356$.

Both bad: only $\binom{2}{2} = 1$ pair, so $\frac{1}{45}$.

Check: $28 + 16 + 1 = 45$, so the three chances add to 1.

### Order on both sides, or on neither

You could also count with order: first motor and second motor, giving ${}^{10}P_2 = 90$ equally likely ordered pairs. Both good: $8 \times 7 = 56$, so $\frac{56}{90} = \frac{28}{45}$. One of each: good then bad gives $8 \times 2 = 16$, bad then good gives $2 \times 8 = 16$, so $\frac{32}{90} = \frac{16}{45}$. The answers are the same.

The reason is that every unordered pair appears exactly twice among the ordered pairs, so both the top and the bottom of the fraction double, and the ratio stays the same. The mistake to avoid is mixing: 16 (order ignored) over 90 (order counted) gives the wrong answer.

Picking one at a time without putting the first back, or picking both at once: same chances. One at a time: $\frac{8}{10} \times \frac{7}{9} = \frac{56}{90}$, using the [multiplication rule where the second factor changes because of the first draw](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/).

Drawing [with replacement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) is different: the same motor can come twice. Then the $10^2 = 100$ ordered pairs are the equally likely outcomes, and unordered ones are not. The same reason applies to two dice: [$(2, 5)$ and $(5, 2)$ are two outcomes, but $(3, 3)$ is one](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).

## How many faulty items in a sample

A box holds 12 chips, 4 of which are faulty. Three chips are drawn without replacement, with every set of 3 equally likely. We want the chance of 0, 1, 2 and 3 faulty chips.

The total number of sets is $\binom{12}{3} = \frac{12 \times 11 \times 10}{6} = 220$.

To get exactly $k$ faulty chips, we choose $k$ from the 4 faulty ones and the remaining $3 - k$ from the 8 good ones. By the product rule, every choice of faulty chips pairs with every choice of good chips:

$$
P(k \text{ faulty})
  = \frac{\binom{4}{k}\binom{8}{3-k}}{\binom{12}{3}}
$$

This holds for $k = 0, 1, 2, 3$. Try filling in the four counts before looking at the table.

| $k$ | Sets | Chance |
| --- | --- | --- |
| 0 | $1 \times 56 = 56$ | 14/55 |
| 1 | $4 \times 28 = 112$ | 28/55 |
| 2 | $6 \times 8 = 48$ | 12/55 |
| 3 | $4 \times 1 = 4$ | 1/55 |

In the last row, $\binom{8}{0} = 1$: no good chip is taken, and there is exactly one way to take none.

Check: $56 + 112 + 48 + 4 = 220$, so the four chances add to 1. Always verify this before using the table.

```figure
faulty
Bar chart of the four counts. One faulty chip is the most common outcome, with 112 of the 220 sets.
```

Now some derived probabilities.

At most 1 faulty: add the cases $k = 0$ and $k = 1$.

$$
\frac{56 + 112}{220}
  = \frac{168}{220}
  = \frac{42}{55} \approx 0.764
$$

More than 0 and at most 2 faulty: $k = 1$ or $k = 2$.

$$
\frac{112 + 48}{220}
  = \frac{160}{220}
  = \frac{8}{11} \approx 0.727
$$

At least 1 faulty: the complement of none.

$$
1 - \frac{14}{55}
  = \frac{41}{55} \approx 0.745
$$

A list of values with their chances is the distribution of a [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/), here the number of faulty chips, usually called $X$. In that notation, "at most 1" is $P(X \le 1)$ and "1 or 2" is $P(0 < X \le 2)$.

The pattern generalizes. If there are $N$ items in total, $K$ of one kind, and $r$ are drawn without replacement, with every set of $r$ equally likely, the number of ways to get exactly $k$ of that kind is $\binom{K}{k}\binom{N-K}{r-k}$. The probability is that number divided by $\binom{N}{r}$. A value of $k$ that cannot happen (because there are not enough of one kind) gives a count of 0.

## Steps for counting problems

1. What is one outcome, and are the outcomes equally likely?
2. Does order matter? Make the same choice on the top and the bottom of the fraction.
3. Count all the outcomes.
4. Split the event into cases with no overlap ("exactly" cases). Multiply inside a case, add between cases. Or take the complement when that is shorter.
5. Check: all the cases together give the total.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $n!$ | "n factorial": $n(n-1) \cdots 1$, with $0! = 1$ |
| ${}^nP_r$ | "n P r": ordered picks of $r$ from $n$, no repeats |
| $\binom{n}{r}$ | "n choose r": sets of $r$ from $n$, order ignored, no repeats |
| $n$ | how many objects there are |
| $r$ | how many are picked |
| $k$ | how many of the picked ones are of the kind asked about |

## What to remember

- Choices in steps multiply, as long as the number of choices at each step does not depend on the earlier ones. Cases with no overlap add.
- Order matters: ${}^nP_r = \frac{n!}{(n-r)!}$. Order does not: divide by $r!$, giving $\binom{n}{r} = \frac{n!}{r!\,(n-r)!}$.
- $0! = 1$, $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$.
- $\binom{n}{k}$ is the number of sequences of $n$ tosses with exactly $k$ heads, because you are choosing the positions of the heads.
- Counting gives a probability only when the counted outcomes are equally likely.
- Use order on both sides of the fraction, or on neither.

## Test yourself

1. Five servers. (a) Pick a primary and a backup. (b) Pick two to patch tonight. How many ways each, and why do the answers differ?

2. Four digits in a row: how many PINs when digits may repeat? When they may not? How many sets of four different digits?

3. Committee of 4 from 6 men and 5 women, every set equally likely. What is the probability that women are the majority?

4. A box of 9 parts, 3 defective. Four drawn without replacement. What is the chance of each possible number of defectives? What is the chance of at most 1? Of 1 or 2?

5. Find the error: "10 bulbs, 3 faulty, 2 drawn without replacement. One good and one faulty in $3 \times 7 = 21$ ways, out of $10 \times 9 = 90$, so the chance is $\frac{21}{90}$."

6. Fair coin, 6 tosses. Probability of exactly 4 heads? Why is it the same as for exactly 2 heads?

7. Write all the sequences of 4 tosses with exactly 2 heads, with the positions of the heads beside each. Check the number with the formula.

> **Answers.**
>
> 1. (a) Order matters (primary is different from backup): $5 \times 4 = 20$. (b) A set of two, order ignored: $\frac{20}{2} = 10$. Each set of two gives two ordered pairs, so the ordered count is twice the unordered count.
>
> 2. Repeats allowed: $10^4 = 10{,}000$. No repeats: ${}^{10}P_4 = 10 \times 9 \times 8 \times 7 = 5{,}040$. Sets of four different digits (order ignored): $\frac{5{,}040}{24} = 210$.
>
> 3. Women are the majority of 4 when there are 3 women and 1 man, or 4 women. Three women and 1 man: $\binom{5}{3} \times 6 = 60$. Four women: $\binom{5}{4} = 5$. Total committees: $\binom{11}{4} = 330$. Probability: $\frac{65}{330} = \frac{13}{66} \approx 0.197$.
>
> 4. Total sets: $\binom{9}{4} = 126$. Counts: 0 defective: $1 \times 15 = 15$. 1 defective: $3 \times 20 = 60$. 2 defective: $3 \times 15 = 45$. 3 defective: $1 \times 6 = 6$. Sum: $15 + 60 + 45 + 6 = 126$. Chances: $\frac{5}{42}$, $\frac{10}{21}$, $\frac{5}{14}$, $\frac{1}{21}$. At most 1: $\frac{75}{126} = \frac{25}{42}$. 1 or 2: $\frac{105}{126} = \frac{5}{6}$. Note: 4 defectives cannot happen because there are only 3 in the box.
>
> 5. The 21 ignores order (sets), but the 90 counts order (first drawn, second drawn). Use the same convention on both sides: $\frac{21}{45} = \frac{7}{15}$, or equivalently $\frac{42}{90} = \frac{7}{15}$.
>
> 6. $\binom{6}{4} = 15$, so $\frac{15}{64}$. It equals the probability of exactly 2 heads because choosing 4 positions for heads is the same as choosing the remaining 2 positions for tails: $\binom{6}{4} = \binom{6}{2}$.
>
> 7. HHTT (positions 1, 2), HTHT (1, 3), HTTH (1, 4), THHT (2, 3), THTH (2, 4), TTHH (3, 4). That is 6 sequences, matching $\binom{4}{2} = \frac{4 \times 3}{2} = 6$.

## Figures

```html figure=tree
<svg viewBox="0 0 300 154" role="img" aria-label="A tree for filling two places from the letters A, B, C and D. The first place has 4 choices. Under each of them the second place has the 3 letters that are left. That makes 4 times 3, 12 ordered pairs.">
  <style>.tree-cell { fill: var(--surface); stroke: var(--line); } .tree-on { fill: var(--accent); } .tree-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="8" y="14">first place: 4 choices</text>
  <path class="fig-line" d="M42 48 L20 84"/>
  <path class="fig-line" d="M42 48 L42 84"/>
  <path class="fig-line" d="M42 48 L64 84"/>
  <path class="fig-line" d="M114 48 L92 84"/>
  <path class="fig-line" d="M114 48 L114 84"/>
  <path class="fig-line" d="M114 48 L136 84"/>
  <path class="fig-line" d="M186 48 L164 84"/>
  <path class="fig-line" d="M186 48 L186 84"/>
  <path class="fig-line" d="M186 48 L208 84"/>
  <path class="fig-line" d="M258 48 L236 84"/>
  <path class="fig-line" d="M258 48 L258 84"/>
  <path class="fig-line" d="M258 48 L280 84"/>
  <g data-count="4"><rect class="tree-on" x="29" y="24" width="26" height="24" rx="3" data-item/><rect class="tree-on" x="101" y="24" width="26" height="24" rx="3" data-item/><rect class="tree-on" x="173" y="24" width="26" height="24" rx="3" data-item/><rect class="tree-on" x="245" y="24" width="26" height="24" rx="3" data-item/></g>
  <text class="fig-text tree-onnum" x="42" y="40" text-anchor="middle">A</text>
  <rect class="tree-cell" x="11" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="20" y="99" text-anchor="middle">B</text>
  <rect class="tree-cell" x="33" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="42" y="99" text-anchor="middle">C</text>
  <rect class="tree-cell" x="55" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="64" y="99" text-anchor="middle">D</text>
  <text class="fig-text tree-onnum" x="114" y="40" text-anchor="middle">B</text>
  <rect class="tree-cell" x="83" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="92" y="99" text-anchor="middle">A</text>
  <rect class="tree-cell" x="105" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="114" y="99" text-anchor="middle">C</text>
  <rect class="tree-cell" x="127" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="136" y="99" text-anchor="middle">D</text>
  <text class="fig-text tree-onnum" x="186" y="40" text-anchor="middle">C</text>
  <rect class="tree-cell" x="155" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="164" y="99" text-anchor="middle">A</text>
  <rect class="tree-cell" x="177" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="186" y="99" text-anchor="middle">B</text>
  <rect class="tree-cell" x="199" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="208" y="99" text-anchor="middle">D</text>
  <text class="fig-text tree-onnum" x="258" y="40" text-anchor="middle">D</text>
  <rect class="tree-cell" x="227" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="236" y="99" text-anchor="middle">A</text>
  <rect class="tree-cell" x="249" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="258" y="99" text-anchor="middle">B</text>
  <rect class="tree-cell" x="271" y="84" width="18" height="22" rx="3"/>
  <text class="fig-text" x="280" y="99" text-anchor="middle">C</text>
  <text class="fig-note" x="8" y="126">second place: 3 letters left</text>
  <text class="fig-text" x="8" y="146">4 x 3 = 12 ordered pairs</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 186" role="img" aria-label="All 24 ordered picks of three letters from A, B, C and D, in four rows of six. Each row holds the six orders of one set: ABC, ABD, ACD and BCD. 24 orders divided by 6 leaves 4 sets.">
  <style>.groups-cell { fill: var(--surface); stroke: var(--line); } .groups-on { fill: var(--accent); } .groups-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="8" y="14">chosen</text>
  <text class="fig-note" x="70" y="14">its 3! = 6 orders</text>
  <rect class="groups-on" x="8" y="24" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="41" text-anchor="middle">ABC</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="24" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="24" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="41" text-anchor="middle">ABC</text>
  <text class="fig-note" x="123.5" y="41" text-anchor="middle">ACB</text>
  <text class="fig-note" x="160.5" y="41" text-anchor="middle">BAC</text>
  <text class="fig-note" x="197.5" y="41" text-anchor="middle">BCA</text>
  <text class="fig-note" x="234.5" y="41" text-anchor="middle">CAB</text>
  <text class="fig-note" x="271.5" y="41" text-anchor="middle">CBA</text>
  <rect class="groups-on" x="8" y="58" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="75" text-anchor="middle">ABD</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="58" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="58" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="75" text-anchor="middle">ABD</text>
  <text class="fig-note" x="123.5" y="75" text-anchor="middle">ADB</text>
  <text class="fig-note" x="160.5" y="75" text-anchor="middle">BAD</text>
  <text class="fig-note" x="197.5" y="75" text-anchor="middle">BDA</text>
  <text class="fig-note" x="234.5" y="75" text-anchor="middle">DAB</text>
  <text class="fig-note" x="271.5" y="75" text-anchor="middle">DBA</text>
  <rect class="groups-on" x="8" y="92" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="109" text-anchor="middle">ACD</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="92" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="92" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="109" text-anchor="middle">ACD</text>
  <text class="fig-note" x="123.5" y="109" text-anchor="middle">ADC</text>
  <text class="fig-note" x="160.5" y="109" text-anchor="middle">CAD</text>
  <text class="fig-note" x="197.5" y="109" text-anchor="middle">CDA</text>
  <text class="fig-note" x="234.5" y="109" text-anchor="middle">DAC</text>
  <text class="fig-note" x="271.5" y="109" text-anchor="middle">DCA</text>
  <rect class="groups-on" x="8" y="126" width="46" height="26" rx="3"/>
  <text class="fig-text groups-onnum" x="31" y="143" text-anchor="middle">BCD</text>
  <g data-count="6"><rect class="groups-cell" x="70" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="107" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="144" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="181" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="218" y="126" width="33" height="26" rx="3" data-item/><rect class="groups-cell" x="255" y="126" width="33" height="26" rx="3" data-item/></g>
  <text class="fig-note" x="86.5" y="143" text-anchor="middle">BCD</text>
  <text class="fig-note" x="123.5" y="143" text-anchor="middle">BDC</text>
  <text class="fig-note" x="160.5" y="143" text-anchor="middle">CBD</text>
  <text class="fig-note" x="197.5" y="143" text-anchor="middle">CDB</text>
  <text class="fig-note" x="234.5" y="143" text-anchor="middle">DBC</text>
  <text class="fig-note" x="271.5" y="143" text-anchor="middle">DCB</text>
  <text class="fig-text" x="8" y="178">24 orders / 6 = 4 sets</text>
</svg>
```

```html figure=strings
<svg viewBox="0 0 300 168" role="img" aria-label="The ten sequences of five tosses that hold exactly two heads. Beside each is the pair of positions where the heads fall: 1 and 2, 1 and 3, 1 and 4, 1 and 5, 2 and 3, 2 and 4, 2 and 5, 3 and 4, 3 and 5, 4 and 5.">
  <style>.strings-cell { fill: var(--surface); stroke: var(--line); } .strings-on { fill: var(--accent); } .strings-onnum { fill: var(--bg); }</style>
  <text class="fig-note" x="8" y="14">5 tosses, 2 heads: 10 sequences</text>
  <rect class="strings-on" x="8" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="38" text-anchor="middle">H</text>
  <rect class="strings-on" x="28" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="37" y="38" text-anchor="middle">H</text>
  <rect class="strings-cell" x="48" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="57" y="38" text-anchor="middle">T</text>
  <rect class="strings-cell" x="68" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="38" text-anchor="middle">T</text>
  <rect class="strings-cell" x="88" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="38" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="38">1, 2</text>
  <rect class="strings-on" x="8" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="66" text-anchor="middle">H</text>
  <rect class="strings-cell" x="28" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="37" y="66" text-anchor="middle">T</text>
  <rect class="strings-on" x="48" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="57" y="66" text-anchor="middle">H</text>
  <rect class="strings-cell" x="68" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="66" text-anchor="middle">T</text>
  <rect class="strings-cell" x="88" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="66" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="66">1, 3</text>
  <rect class="strings-on" x="8" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="94" text-anchor="middle">H</text>
  <rect class="strings-cell" x="28" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="37" y="94" text-anchor="middle">T</text>
  <rect class="strings-cell" x="48" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="57" y="94" text-anchor="middle">T</text>
  <rect class="strings-on" x="68" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="77" y="94" text-anchor="middle">H</text>
  <rect class="strings-cell" x="88" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="94" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="94">1, 4</text>
  <rect class="strings-on" x="8" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="17" y="122" text-anchor="middle">H</text>
  <rect class="strings-cell" x="28" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="37" y="122" text-anchor="middle">T</text>
  <rect class="strings-cell" x="48" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="57" y="122" text-anchor="middle">T</text>
  <rect class="strings-cell" x="68" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="122" text-anchor="middle">T</text>
  <rect class="strings-on" x="88" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="97" y="122" text-anchor="middle">H</text>
  <text class="fig-note" x="114" y="122">1, 5</text>
  <rect class="strings-cell" x="8" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="17" y="150" text-anchor="middle">T</text>
  <rect class="strings-on" x="28" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="37" y="150" text-anchor="middle">H</text>
  <rect class="strings-on" x="48" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="57" y="150" text-anchor="middle">H</text>
  <rect class="strings-cell" x="68" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="77" y="150" text-anchor="middle">T</text>
  <rect class="strings-cell" x="88" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="97" y="150" text-anchor="middle">T</text>
  <text class="fig-note" x="114" y="150">2, 3</text>
  <rect class="strings-cell" x="156" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="38" text-anchor="middle">T</text>
  <rect class="strings-on" x="176" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="185" y="38" text-anchor="middle">H</text>
  <rect class="strings-cell" x="196" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="205" y="38" text-anchor="middle">T</text>
  <rect class="strings-on" x="216" y="24" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="225" y="38" text-anchor="middle">H</text>
  <rect class="strings-cell" x="236" y="24" width="18" height="20" rx="3"/>
  <text class="fig-note" x="245" y="38" text-anchor="middle">T</text>
  <text class="fig-note" x="262" y="38">2, 4</text>
  <rect class="strings-cell" x="156" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="66" text-anchor="middle">T</text>
  <rect class="strings-on" x="176" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="185" y="66" text-anchor="middle">H</text>
  <rect class="strings-cell" x="196" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="205" y="66" text-anchor="middle">T</text>
  <rect class="strings-cell" x="216" y="52" width="18" height="20" rx="3"/>
  <text class="fig-note" x="225" y="66" text-anchor="middle">T</text>
  <rect class="strings-on" x="236" y="52" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="245" y="66" text-anchor="middle">H</text>
  <text class="fig-note" x="262" y="66">2, 5</text>
  <rect class="strings-cell" x="156" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="94" text-anchor="middle">T</text>
  <rect class="strings-cell" x="176" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="185" y="94" text-anchor="middle">T</text>
  <rect class="strings-on" x="196" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="205" y="94" text-anchor="middle">H</text>
  <rect class="strings-on" x="216" y="80" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="225" y="94" text-anchor="middle">H</text>
  <rect class="strings-cell" x="236" y="80" width="18" height="20" rx="3"/>
  <text class="fig-note" x="245" y="94" text-anchor="middle">T</text>
  <text class="fig-note" x="262" y="94">3, 4</text>
  <rect class="strings-cell" x="156" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="122" text-anchor="middle">T</text>
  <rect class="strings-cell" x="176" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="185" y="122" text-anchor="middle">T</text>
  <rect class="strings-on" x="196" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="205" y="122" text-anchor="middle">H</text>
  <rect class="strings-cell" x="216" y="108" width="18" height="20" rx="3"/>
  <text class="fig-note" x="225" y="122" text-anchor="middle">T</text>
  <rect class="strings-on" x="236" y="108" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="245" y="122" text-anchor="middle">H</text>
  <text class="fig-note" x="262" y="122">3, 5</text>
  <rect class="strings-cell" x="156" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="165" y="150" text-anchor="middle">T</text>
  <rect class="strings-cell" x="176" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="185" y="150" text-anchor="middle">T</text>
  <rect class="strings-cell" x="196" y="136" width="18" height="20" rx="3"/>
  <text class="fig-note" x="205" y="150" text-anchor="middle">T</text>
  <rect class="strings-on" x="216" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="225" y="150" text-anchor="middle">H</text>
  <rect class="strings-on" x="236" y="136" width="18" height="20" rx="3"/>
  <text class="fig-text strings-onnum" x="245" y="150" text-anchor="middle">H</text>
  <text class="fig-note" x="262" y="150">4, 5</text>
</svg>
```

```html figure=committee
<svg viewBox="0 0 300 196" role="img" aria-label="The two kinds of committee of five with more women than men. Three of the 4 women and two of the 8 men: 4 times 28, 112 committees. All 4 women and one of the 8 men: 1 times 8, 8 committees.">
  <style>.committee-on { fill: var(--accent); stroke: var(--accent); } .committee-off { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">3 women, 2 men</text>
  <text class="fig-note" x="8" y="40">women</text>
  <g data-count="4"><circle class="committee-on" cx="60" cy="36" r="6" data-item/><circle class="committee-on" cx="78" cy="36" r="6" data-item/><circle class="committee-on" cx="96" cy="36" r="6" data-item/><circle class="committee-off" cx="114" cy="36" r="6" data-item/></g>
  <text class="fig-note" x="208" y="40">4 ways</text>
  <text class="fig-note" x="8" y="66">men</text>
  <g data-count="8"><circle class="committee-on" cx="60" cy="62" r="6" data-item/><circle class="committee-on" cx="78" cy="62" r="6" data-item/><circle class="committee-off" cx="96" cy="62" r="6" data-item/><circle class="committee-off" cx="114" cy="62" r="6" data-item/><circle class="committee-off" cx="132" cy="62" r="6" data-item/><circle class="committee-off" cx="150" cy="62" r="6" data-item/><circle class="committee-off" cx="168" cy="62" r="6" data-item/><circle class="committee-off" cx="186" cy="62" r="6" data-item/></g>
  <text class="fig-note" x="208" y="66">28 ways</text>
  <text class="fig-text" x="208" y="86">4 x 28 = 112</text>
  <text class="fig-text" x="8" y="114">4 women, 1 man</text>
  <text class="fig-note" x="8" y="140">women</text>
  <g data-count="4"><circle class="committee-on" cx="60" cy="136" r="6" data-item/><circle class="committee-on" cx="78" cy="136" r="6" data-item/><circle class="committee-on" cx="96" cy="136" r="6" data-item/><circle class="committee-on" cx="114" cy="136" r="6" data-item/></g>
  <text class="fig-note" x="208" y="140">1 way</text>
  <text class="fig-note" x="8" y="166">men</text>
  <g data-count="8"><circle class="committee-on" cx="60" cy="162" r="6" data-item/><circle class="committee-off" cx="78" cy="162" r="6" data-item/><circle class="committee-off" cx="96" cy="162" r="6" data-item/><circle class="committee-off" cx="114" cy="162" r="6" data-item/><circle class="committee-off" cx="132" cy="162" r="6" data-item/><circle class="committee-off" cx="150" cy="162" r="6" data-item/><circle class="committee-off" cx="168" cy="162" r="6" data-item/><circle class="committee-off" cx="186" cy="162" r="6" data-item/></g>
  <text class="fig-note" x="208" y="166">8 ways</text>
  <text class="fig-text" x="208" y="186">1 x 8 = 8</text>
</svg>
```

```html figure=faulty
<svg viewBox="0 0 300 192" role="img" aria-label="Bars for the number of faulty chips among 3 drawn from 12 chips of which 4 are faulty. Of the 220 sets, 56 have none, 112 have one, 48 have two and 4 have three.">
  <style>.faulty-bar { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">sets of 3 chips, out of 220</text>
  <rect class="faulty-bar" x="34" y="94" width="34" height="56" data-value="56" data-dim="h"/>
  <text class="fig-text" x="51" y="88" text-anchor="middle">56</text>
  <text class="fig-note" x="51" y="166" text-anchor="middle">0</text>
  <rect class="faulty-bar" x="100" y="38" width="34" height="112" data-value="112" data-dim="h"/>
  <text class="fig-text" x="117" y="32" text-anchor="middle">112</text>
  <text class="fig-note" x="117" y="166" text-anchor="middle">1</text>
  <rect class="faulty-bar" x="166" y="102" width="34" height="48" data-value="48" data-dim="h"/>
  <text class="fig-text" x="183" y="96" text-anchor="middle">48</text>
  <text class="fig-note" x="183" y="166" text-anchor="middle">2</text>
  <rect class="faulty-bar" x="232" y="146" width="34" height="4" data-value="4" data-dim="h"/>
  <text class="fig-text" x="249" y="140" text-anchor="middle">4</text>
  <text class="fig-note" x="249" y="166" text-anchor="middle">3</text>
  <path class="fig-line" d="M16 150 H284"/>
  <text class="fig-note" x="150" y="184" text-anchor="middle">faulty chips among the 3</text>
</svg>
```
