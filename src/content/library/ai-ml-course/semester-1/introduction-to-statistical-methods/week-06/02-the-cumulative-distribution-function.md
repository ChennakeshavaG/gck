---
title: "The cumulative distribution function"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A running total of the pmf that turns every range question into one subtraction."
---

## The problem with one value at a time

Many probability questions ask about a range, not a single value. What is the chance the sum of two dice is at most 5? That at most two patients in a sample are diabetic? That a server responds within 200 ms?

The [probability function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) (pmf) $f(x) = P(X = x)$ gives the probability of one value at a time. To answer a range question, you add up every $f(x)$ inside that range. A different range means adding from scratch.

If you have worked with prefix sums on an array, the idea here is the same. You compute the prefix sum once, and then `prefix[b] - prefix[a]` gives the sum of the elements after position `a` up to position `b`, with no loop. The function in this post does that for probabilities. The comparison stops in one place: an array has positions only at whole numbers, while this function has a value at every real number.

A statement like "95% of requests finish within 200 ms" is one value of such a function: 0.95 at 200 (made-up numbers). Time is continuous, which is the topic of the next post on [continuous random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). The definition, though, is the same.

## Definition

A [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) $X$ maps each outcome to a number. Capital $X$ is the variable; small $x$ is a particular number. The **cumulative distribution function** (CDF), also called the distribution function, is

$$
F(x) = P(X \le x)
$$

Capital $F$ is the running total. Small $f$ is the pmf. They are two different functions.

The phrase "at most $x$" means that $x$ itself is included. The CDF is defined for every real number $x$, including numbers that $X$ never takes. The same definition works for both discrete and continuous variables. This post covers the discrete case.

For a discrete variable, you add $f$ over every value that is at most $x$. This addition is valid because the events $X = x_1$, $X = x_2$, and so on share no outcome, so their probabilities add by the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/).

If $X$ takes values in increasing order $x_1 < x_2 < \dots < x_n$, with probabilities $f_1, f_2, \dots, f_n$, then

$$
\begin{aligned}
F(x_1) &= f_1 \\
F(x_2) &= f_1 + f_2 \\
F(x_3) &= f_1 + f_2 + f_3
\end{aligned}
$$

Each new total is just the total before it plus one new probability. There is no need to add from the start every time.

What is $F(x_n)$? It is 1, the total of all the probabilities.

## Two dice, added up

Let $X$ be the [sum of two fair dice](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/). There are 36 equally likely pairs, and no pair adds to 1, so $F(1) = 0$.

| $x$ | $f(x)$ | $F(x)$ |
|-----|---------|---------|
| 2 | $1/36$ | $1/36$ |
| 3 | $2/36$ | $3/36$ |
| 4 | $3/36$ | $6/36$ |
| 5 | $4/36$ | $10/36$ |
| 6 | $5/36$ | $15/36$ |
| 7 | $6/36$ | $21/36$ |
| 8 | $5/36$ | $26/36$ |
| 9 | $4/36$ | $30/36$ |
| 10 | $3/36$ | $33/36$ |
| 11 | $2/36$ | $35/36$ |
| 12 | $1/36$ | $1$ |

The first few rows show how each total builds on the last. $F(2) = \frac{1}{36}$. Then $F(3) = \frac{1 + 2}{36} = \frac{3}{36}$. Then $F(4) = \frac{3 + 3}{36} = \frac{6}{36}$. The fractions are left over 36 and not reduced, so that subtraction between any two rows stays easy.

Before looking at the figure below, ask yourself: at which sum does $F$ climb the most?

```figure
stairs
Bars of the probability function above, staircase of the cumulative distribution function below, both on the same vertical scale. The step at 7 is marked.
```

The answer is at 7, the tallest bar. The staircase climbs from $\frac{15}{36}$ to $\frac{21}{36}$ at that point, a step of $\frac{6}{36}$, exactly the height of the bar at 7. The staircase is steep where values are likely and shallow where they are rare.

## Between the values

No two dice add to 3.7. Does $F(3.7)$ have a value?

```figure
zoom
The staircase from 2 to 5, enlarged. At 3.7 a ring marks the height, which is 3/36, the same as at 3. Filled dots show the value at each whole number, hollow dots show the height of the flat part before the step.
```

Yes. $P(X \le 3.7)$ is the probability that the sum is 2 or 3, which is $\frac{3}{36}$, the same as $F(3)$. Notice that $f(3.7) = 0$, because no pair of dice adds to 3.7, but $F(3.7)$ is not zero.

The staircase is flat from 3 up to, but not including, 4. At 4 it jumps to $\frac{6}{36}$. At each step, $F$ takes the upper height, because $\le$ counts the value itself: $F(4) = \frac{6}{36}$. The lower height is $P(X < 4) = \frac{3}{36}$.

Far to the left, $F(0) = F(-5) = 0$. Far to the right, $F(20) = 1$.

## What every CDF does

No matter what random variable you are working with, the CDF has these properties.

It is always between 0 and 1, because it is a probability. It never falls: for $a < b$, $F(b)$ counts everything $F(a)$ counts, and possibly more. It may stay flat, but it never goes down. It goes to 0 on the far left and to 1 on the far right. For a variable that takes a finite list of values, it is exactly 0 below the smallest value and exactly 1 from the largest value onward. With an endless list of values, or a continuous variable, it may only get closer and closer to 1.

For a discrete variable, the CDF is a staircase. Each step sits at a value $x$ and has height $P(X = x)$. The function is flat between neighbouring values. For a continuous variable, the CDF climbs with no jumps, which is the topic of [the next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/).

These properties make the CDF useful as a quick check on your work. If a running total falls, that means a negative probability somewhere. If the last total is not 1, there is a slip in the addition or in the probabilities themselves.

At each jump, the CDF takes the upper height. This is called being continuous from the right. These properties together (never falls, limits of 0 and 1, continuous from the right) are enough to characterize a CDF: every function with all three properties is the CDF of some random variable.

One more use: you can read the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) off the staircase. The usual choice is the smallest $x$ with $F(x) \ge \frac{1}{2}$. For the two dice, $F(6) = \frac{15}{36} < \frac{1}{2}$ and $F(7) = \frac{21}{36} \ge \frac{1}{2}$, so the median is 7. If $F$ is exactly $\frac{1}{2}$ along a flat part, every number from its start to the next step is a median, and this rule picks the smallest of them.

## Reading probabilities off the CDF

Three formulas turn CDF values into probabilities. They hold for every random variable, discrete or continuous.

**A range.** For $a < b$:

$$
P(a < X \le b) = F(b) - F(a)
$$

The reason: "at most $b$" splits into "at most $a$" and "above $a$, at most $b$." These two parts do not overlap, so $F(b) = F(a) + P(a < X \le b)$. Rearranging gives the formula.

**A tail.** $P(X > a) = 1 - F(a)$, because "at most $a$" and "more than $a$" cover everything and add to 1.

**A single value.** $P(X = x)$ is the height of the step at $x$. Where there is no step, it is 0. For a discrete variable, this means you can recover the pmf from the CDF by subtraction, so $F$ and $f$ hold the same information: each gives the other.

For the two dice, $P(X = 7) = F(7) - F(6)$, which is $\frac{21 - 15}{36} = \frac{6}{36}$.

Here is a question before the next figure. The difference $F(8) - F(4)$ counts which sums? Is 4 one of them?

```figure
interval
The staircase with the steps at 5, 6, 7 and 8 highlighted. The height climbed is 20/36. The value 4 is marked as excluded, 8 as included.
```

The sums counted are 5, 6, 7, and 8. The value 4 is out, because $F(4)$ already contains the probability of 4, and it is subtracted away. The height climbed is $\frac{26}{36} - \frac{6}{36} = \frac{20}{36}$. You can check from the bars: $\frac{4 + 5 + 6 + 5}{36} = \frac{20}{36}$.

### Which end is counted

You need to be careful with $<$ and $\le$. For a discrete variable they can differ by exactly the step at that value.

In general, $P(X < a) = F(a) - P(X = a)$.

When $X$ takes only whole numbers and $a$ is whole, "less than $a$" is the same as "at most $a - 1$", so $P(X < a) = F(a - 1)$. This shortcut does not work for a variable with values such as 0.5.

The safest method: write out the values you want, then take $F$ at the last value wanted minus $F$ at the value just before the first value wanted.

Here is the full table for the two dice, where every value is a whole number.

| Wanted | From $F$, and its value |
|--------|-------------------------|
| $5 \le X \le 8$ | $F(8) - F(4)$, which is $20/36$ |
| $5 < X \le 8$ | $F(8) - F(5)$, which is $16/36$ |
| $5 \le X < 8$ | $F(7) - F(4)$, which is $15/36$ |
| $5 < X < 8$ | $F(7) - F(5)$, which is $11/36$ |
| $X \ge 9$ | $1 - F(8)$, which is $10/36$ |
| $X > 9$ | $1 - F(9)$, which is $6/36$ |

The row $P(5 \le X \le 8)$ needs $F(4)$, not $F(5)$: since 5 is wanted, it must not be subtracted.

## Worked example: two patients out of four

Four patients: A and C are diabetic, B and D are not. Two are picked at random for a study, and every pair is equally likely. Let $X$ be the number of diabetic patients picked. We want the pmf, the CDF, the mean, and the variance.

The possible values of $X$ are 0, 1, and 2. How many pairs are there? List them. Order does not matter: AB and BA are the same pair.

```figure
patients
The six pairs grouped by how many diabetic patients each contains. BD has zero, AB, AD, BC and CD have one, AC has two.
```

The six pairs are AB, AC, AD, BC, BD, CD. Of these, BD has 0 diabetic patients, AB, AD, BC and CD have 1, and AC has 2.

| $x$ | $f(x)$ | $F(x)$ |
|-----|---------|---------|
| 0 | $1/6$ | $1/6$ |
| 1 | $4/6$ | $5/6$ |
| 2 | $1/6$ | $1$ |

As a check on $f(0)$, you can [multiply along the draws](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/): the first patient is not diabetic with probability $\frac{2}{4}$, then the second with $\frac{1}{3}$, giving $\frac{2}{4} \times \frac{1}{3} = \frac{1}{6}$.

From the CDF, $F(1) = \frac{5}{6}$: the probability of at most one diabetic patient.

The [expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) is

$$
\begin{aligned}
E(X) &= 0 \cdot \tfrac{1}{6}
  + 1 \cdot \tfrac{4}{6}
  + 2 \cdot \tfrac{1}{6} \\
&= 0 + \tfrac{4}{6}
  + \tfrac{2}{6} = 1
\end{aligned}
$$

For the variance, recall that $V(X) = E(X^2) - \mu^2$, the average squared distance from the mean $\mu = E(X)$ (covered in [the post before this one](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/), on the variance of a random variable).

$$
\begin{aligned}
E(X^2) &= 0 + 1 \cdot \tfrac{4}{6}
  + 4 \cdot \tfrac{1}{6} \\
&= \tfrac{8}{6} = \tfrac{4}{3}
\end{aligned}
$$

$$
V(X) = \tfrac{4}{3} - 1^2 = \tfrac{1}{3}
$$

The mean and variance come from $f$, not from $F$. Never weight the values by the running totals.

## Worked example: find k first

A random variable $X$ takes values 0, 1, 2, 3, 4 with probabilities $k, 2k, 3k, 2k, k$. We are not told what $X$ counts. We want $k$, $P(X < 3)$, $P(0 < X < 4)$, the CDF, the mean, and the variance.

The [probabilities must add to 1](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/):

$$
k + 2k + 3k + 2k + k = 9k = 1
$$

so $k = \frac{1}{9}$. Every probability is positive, so the pmf is valid.

The pmf is $\frac{1}{9}, \frac{2}{9}, \frac{3}{9}, \frac{2}{9}, \frac{1}{9}$.

The CDF at 0, 1, 2, 3, 4 is $\frac{1}{9}, \frac{3}{9}, \frac{6}{9}, \frac{8}{9}, 1$.

For the range probabilities:

$P(X < 3) = F(2) = \frac{6}{9} = \frac{2}{3}$. The value 3 is not counted. Had the question been $P(X \le 3)$, the answer would add $\frac{2}{9}$, giving $\frac{8}{9}$.

Let $N = P(0 < X < 4)$. The values wanted are 1, 2, and 3.

$$
\begin{aligned}
N &= F(3) - F(0) \\
&= \tfrac{8}{9} - \tfrac{1}{9}
  = \tfrac{7}{9}
\end{aligned}
$$

This matches $2k + 3k + 2k = 7k = \frac{7}{9}$.

The mean:

$$
\begin{aligned}
E(X) &= 0 + 2k + 6k \\
&\quad + 6k + 4k \\
&= 18k = 2
\end{aligned}
$$

The pmf is symmetric about 2, so the mean had to be 2.

For the variance:

$$
\begin{aligned}
E(X^2) &= 0 + 2k + 12k \\
&\quad + 18k + 16k \\
&= 48k = \tfrac{16}{3}
\end{aligned}
$$

$$
V(X) = \tfrac{16}{3} - 2^2 = \tfrac{4}{3}
$$

The standard deviation is $\sqrt{\frac{4}{3}} \approx 1.155$.

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $X$ | "X", a random variable |
| $x$ | "x", any real number at which $F$ is read, or one value of $X$ in $f(x)$ |
| $f(x)$ | "f of x", probability that $X = x$ |
| $F(x)$ | "capital F of x", probability that $X$ is at most $x$ |
| $a$, $b$ | "a", "b", two numbers, ends of a range |
| $E(X)$ or $\mu$ | "expected value of X" or "mu", the mean |
| $V(X)$ | "variance of X" |
| $k$ | "k", constant to be found |

## What to remember

- $F(x) = P(X \le x)$, defined for every real $x$, with $x$ itself included.
- It never falls, and goes from 0 on the far left to 1 on the far right. For a discrete variable it is the running total of the pmf: a staircase, with the step at $x$ equal to $P(X = x)$.
- $P(a < X \le b) = F(b) - F(a)$. The value $a$ is out, $b$ is in. $P(X > a) = 1 - F(a)$.
- For a discrete variable, $<$ and $\le$ differ by the step at that value. Write out the values wanted before subtracting.
- Subtract neighbouring totals to get the pmf back.

## Test yourself

1. $X$ takes 0, 1, 2, 3, with $F = 0.2, 0.5, 0.9, 1$. Find the pmf, $P(X \ge 2)$, $P(1 \le X \le 2)$, and $E(X)$.

2. Two dice. Using the table of $F$: find $P(X < 4)$, $P(4 \le X \le 10)$, $F(10.5)$, $F(1)$, and $F(20)$.

3. $X$ takes only 1, 2, 3. Which of these could be the values of $F$ at those points?
   (a) 0.3, 0.7, 1
   (b) 0.4, 0.3, 1
   (c) 0.2, 0.6, 0.9

4. Find the error: "Two dice, $P(3 \le X \le 6)$ is $F(6) - F(3)$, which is $\frac{15 - 3}{36} = \frac{12}{36}$."

5. $X$ takes only 1, 2, 3, with $F(1) = k$, $F(2) = 3k$, $F(3) = 6k$. Find $k$, the pmf, $E(X)$, and $V(X)$.

6. Five patients: A and C are diabetic, B, D and E are not. Three are picked at random. Let $X$ be the number of diabetic patients picked. Find the pmf, CDF, $E(X)$, and $V(X)$.

7. From memory: sketch the CDF of one fair coin, where $X = 0$ for tails and $X = 1$ for heads. What is $F(0.5)$?

> **Answers.**
>
> 1. Subtract neighbours: pmf is 0.2, 0.3, 0.4, 0.1. $P(X \ge 2) = 1 - F(1) = 0.5$. $P(1 \le X \le 2)$ is $F(2) - F(0) = 0.7$. $E(X)$ is $0 + 0.3 + 0.8 + 0.3 = 1.4$.
>
> 2. $P(X < 4) = F(3) = \frac{3}{36}$. $P(4 \le X \le 10)$ is $F(10) - F(3)$, which is $\frac{33 - 3}{36} = \frac{30}{36}$. $F(10.5) = F(10) = \frac{33}{36}$, because $F$ is flat between 10 and 11. $F(1) = 0$. $F(20) = 1$.
>
> 3. Only (a), with pmf 0.3, 0.4, 0.3. In (b), $F$ falls from 0.4 to 0.3, which would need $f(2) = -0.1$. In (c), $F$ ends at 0.9, but it must reach 1 at the largest value.
>
> 4. The value 3 is wanted but was subtracted. The correct calculation is $F(6) - F(2) = \frac{15 - 1}{36} = \frac{14}{36}$. Check from the bars: $\frac{2 + 3 + 4 + 5}{36} = \frac{14}{36}$.
>
> 5. The last value of $F$ is 1, so $6k = 1$ and $k = \frac{1}{6}$. Do not add the three $F$ values: only the pmf adds to 1. The pmf is $\frac{1}{6}, \frac{2}{6}, \frac{3}{6}$. $E(X) = \frac{1 + 4 + 9}{6} = \frac{7}{3}$. $E(X^2) = \frac{1 + 8 + 27}{6} = 6$. $V(X) = 6 - \frac{49}{9} = \frac{5}{9}$.
>
> 6. There are 10 groups of three: picking three is the same as choosing the two to leave out, and five patients make 10 pairs. Groups with 0 diabetic: BDE (1 group). Groups with 2 diabetic: A, C, and one of B, D, E (3 groups). The other 6 groups have 1 diabetic. Pmf: 0.1, 0.6, 0.3. CDF: 0.1, 0.7, 1. $E(X) = 0 + 0.6 + 0.6 = 1.2$. $E(X^2) = 0 + 0.6 + 1.2 = 1.8$. $V(X) = 1.8 - 1.44 = 0.36$.
>
> 7. The staircase is 0 to the left of 0, jumps by $\frac{1}{2}$ at 0, stays flat at $\frac{1}{2}$ until 1, jumps by $\frac{1}{2}$ at 1, and stays at 1 from then on. $F(0.5) = \frac{1}{2}$, because no outcome falls between 0 and 1.

## Figures

```html figure=stairs
<svg viewBox="0 0 300 340" role="img" aria-label="Two panels on one scale. Above, bars for the sum of two dice, 1/36 at 2 rising to 6/36 at 7 and back to 1/36 at 12. Below, the staircase of the running total from 0 to 1. Its step at 7 goes from 15/36 to 21/36, as tall as the bar at 7.">
  <style>.stairs-bar { fill: var(--muted); } .stairs-on { fill: var(--accent); } .stairs-tread { stroke: var(--fg); stroke-width: 2; } .stairs-rise { stroke: var(--muted); stroke-dasharray: 2 3; } .stairs-dot { fill: var(--fg); } .stairs-hot { fill: none; stroke: var(--accent); stroke-width: 3; } .stairs-guide { stroke: var(--accent); stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="12">f(x): the bars</text>
  <rect class="stairs-bar" x="57.4" y="59" width="12" height="5" data-value="1" data-dim="h"/>
  <text class="fig-note" x="63.4" y="80" text-anchor="middle">2</text>
  <rect class="stairs-bar" x="77.8" y="54" width="12" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="83.8" y="80" text-anchor="middle">3</text>
  <rect class="stairs-bar" x="98.2" y="49" width="12" height="15" data-value="3" data-dim="h"/>
  <text class="fig-note" x="104.2" y="80" text-anchor="middle">4</text>
  <rect class="stairs-bar" x="118.6" y="44" width="12" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="124.6" y="80" text-anchor="middle">5</text>
  <rect class="stairs-bar" x="139" y="39" width="12" height="25" data-value="5" data-dim="h"/>
  <text class="fig-note" x="145" y="80" text-anchor="middle">6</text>
  <rect class="stairs-on" x="159.4" y="34" width="12" height="30" data-value="6" data-dim="h"/>
  <text class="fig-note" x="165.4" y="80" text-anchor="middle">7</text>
  <rect class="stairs-bar" x="179.8" y="39" width="12" height="25" data-value="5" data-dim="h"/>
  <text class="fig-note" x="185.8" y="80" text-anchor="middle">8</text>
  <rect class="stairs-bar" x="200.2" y="44" width="12" height="20" data-value="4" data-dim="h"/>
  <text class="fig-note" x="206.2" y="80" text-anchor="middle">9</text>
  <rect class="stairs-bar" x="220.6" y="49" width="12" height="15" data-value="3" data-dim="h"/>
  <text class="fig-note" x="226.6" y="80" text-anchor="middle">10</text>
  <rect class="stairs-bar" x="241" y="54" width="12" height="10" data-value="2" data-dim="h"/>
  <text class="fig-note" x="247" y="80" text-anchor="middle">11</text>
  <rect class="stairs-bar" x="261.4" y="59" width="12" height="5" data-value="1" data-dim="h"/>
  <text class="fig-note" x="267.4" y="80" text-anchor="middle">12</text>
  <text class="fig-note" x="43" y="80" text-anchor="middle">1</text>
  <line class="fig-line" x1="35" y1="64" x2="287.8" y2="64"/>
  <text class="fig-text" x="165.4" y="28" text-anchor="middle">6/36</text>
  <text class="fig-text" x="8" y="108">F(x): the staircase</text>
  <line class="fig-line" x1="35" y1="316" x2="287.8" y2="316"/>
  <line class="stairs-tread" x1="35" y1="316" x2="63.4" y2="316"/>
  <line class="stairs-rise" x1="63.4" y1="316" x2="63.4" y2="311"/>
  <line class="stairs-tread" x1="63.4" y1="311" x2="83.8" y2="311"/>
  <circle class="stairs-dot" cx="63.4" cy="311" r="3"/>
  <line class="stairs-rise" x1="83.8" y1="311" x2="83.8" y2="301"/>
  <line class="stairs-tread" x1="83.8" y1="301" x2="104.2" y2="301"/>
  <circle class="stairs-dot" cx="83.8" cy="301" r="3"/>
  <line class="stairs-rise" x1="104.2" y1="301" x2="104.2" y2="286"/>
  <line class="stairs-tread" x1="104.2" y1="286" x2="124.6" y2="286"/>
  <circle class="stairs-dot" cx="104.2" cy="286" r="3"/>
  <line class="stairs-rise" x1="124.6" y1="286" x2="124.6" y2="266"/>
  <line class="stairs-tread" x1="124.6" y1="266" x2="145" y2="266"/>
  <circle class="stairs-dot" cx="124.6" cy="266" r="3"/>
  <line class="stairs-rise" x1="145" y1="266" x2="145" y2="241"/>
  <line class="stairs-tread" x1="145" y1="241" x2="165.4" y2="241"/>
  <circle class="stairs-dot" cx="145" cy="241" r="3"/>
  <line class="stairs-hot" x1="165.4" y1="241" x2="165.4" y2="211"/>
  <line class="stairs-tread" x1="165.4" y1="211" x2="185.8" y2="211"/>
  <circle class="stairs-dot" cx="165.4" cy="211" r="3"/>
  <line class="stairs-rise" x1="185.8" y1="211" x2="185.8" y2="186"/>
  <line class="stairs-tread" x1="185.8" y1="186" x2="206.2" y2="186"/>
  <circle class="stairs-dot" cx="185.8" cy="186" r="3"/>
  <line class="stairs-rise" x1="206.2" y1="186" x2="206.2" y2="166"/>
  <line class="stairs-tread" x1="206.2" y1="166" x2="226.6" y2="166"/>
  <circle class="stairs-dot" cx="206.2" cy="166" r="3"/>
  <line class="stairs-rise" x1="226.6" y1="166" x2="226.6" y2="151"/>
  <line class="stairs-tread" x1="226.6" y1="151" x2="247" y2="151"/>
  <circle class="stairs-dot" cx="226.6" cy="151" r="3"/>
  <line class="stairs-rise" x1="247" y1="151" x2="247" y2="141"/>
  <line class="stairs-tread" x1="247" y1="141" x2="267.4" y2="141"/>
  <circle class="stairs-dot" cx="247" cy="141" r="3"/>
  <line class="stairs-rise" x1="267.4" y1="141" x2="267.4" y2="136"/>
  <line class="stairs-tread" x1="267.4" y1="136" x2="287.8" y2="136"/>
  <circle class="stairs-dot" cx="267.4" cy="136" r="3"/>
  <text class="fig-note" x="43" y="332" text-anchor="middle">1</text>
  <text class="fig-note" x="63.4" y="332" text-anchor="middle">2</text>
  <text class="fig-note" x="83.8" y="332" text-anchor="middle">3</text>
  <text class="fig-note" x="104.2" y="332" text-anchor="middle">4</text>
  <text class="fig-note" x="124.6" y="332" text-anchor="middle">5</text>
  <text class="fig-note" x="145" y="332" text-anchor="middle">6</text>
  <text class="fig-note" x="165.4" y="332" text-anchor="middle">7</text>
  <text class="fig-note" x="185.8" y="332" text-anchor="middle">8</text>
  <text class="fig-note" x="206.2" y="332" text-anchor="middle">9</text>
  <text class="fig-note" x="226.6" y="332" text-anchor="middle">10</text>
  <text class="fig-note" x="247" y="332" text-anchor="middle">11</text>
  <text class="fig-note" x="267.4" y="332" text-anchor="middle">12</text>
  <text class="fig-note" x="32" y="320" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="140" text-anchor="end">1</text>
  <text class="fig-note" x="32" y="230" text-anchor="end">1/2</text>
  <line class="stairs-guide" x1="165.4" y1="86" x2="165.4" y2="205"/>
  <text class="fig-text" x="175.4" y="230">step 6/36</text>
  <text class="fig-note" x="157.4" y="215" text-anchor="end">21/36</text>
  <text class="fig-note" x="137" y="245" text-anchor="end">15/36</text>
</svg>
```

```html figure=zoom
<svg viewBox="0 0 300 220" role="img" aria-label="The staircase from 2 to 5, enlarged. It is flat between whole numbers, so at 3.7 it is still at 3/36, the height it reached at 3. At 4 a filled dot sits at 6/36 and a hollow dot at 3/36.">
  <style>.zoom-tread { stroke: var(--fg); stroke-width: 2; } .zoom-rise { stroke: var(--muted); stroke-dasharray: 2 3; } .zoom-dot { fill: var(--fg); } .zoom-hot { fill: none; stroke: var(--accent); stroke-width: 3; } .zoom-guide { stroke: var(--accent); stroke-dasharray: 3 3; } .zoom-open { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .zoom-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2.5; }</style>
  <text class="fig-text" x="8" y="12">F(x) between the values</text>
  <line class="fig-line" x1="30" y1="194" x2="290" y2="194"/>
  <line class="zoom-tread" x1="30" y1="194" x2="50" y2="194"/>
  <line class="zoom-rise" x1="50" y1="194" x2="50" y2="178"/>
  <line class="zoom-tread" x1="50" y1="178" x2="121" y2="178"/>
  <line class="zoom-rise" x1="121" y1="178" x2="121" y2="146"/>
  <line class="zoom-tread" x1="121" y1="146" x2="192" y2="146"/>
  <line class="zoom-rise" x1="192" y1="146" x2="192" y2="98"/>
  <line class="zoom-tread" x1="192" y1="98" x2="263" y2="98"/>
  <line class="zoom-rise" x1="263" y1="98" x2="263" y2="34"/>
  <line class="zoom-tread" x1="263" y1="34" x2="290" y2="34"/>
  <circle class="zoom-open" cx="50" cy="194" r="3.5"/>
  <circle class="zoom-dot" cx="50" cy="178" r="3.5"/>
  <text class="fig-note" x="50" y="211" text-anchor="middle">2</text>
  <text class="fig-note" x="42" y="182" text-anchor="end">1/36</text>
  <circle class="zoom-open" cx="121" cy="178" r="3.5"/>
  <circle class="zoom-dot" cx="121" cy="146" r="3.5"/>
  <text class="fig-note" x="121" y="211" text-anchor="middle">3</text>
  <circle class="zoom-open" cx="192" cy="146" r="3.5"/>
  <circle class="zoom-dot" cx="192" cy="98" r="3.5"/>
  <text class="fig-note" x="192" y="211" text-anchor="middle">4</text>
  <text class="fig-note" x="184" y="102" text-anchor="end">6/36</text>
  <circle class="zoom-open" cx="263" cy="98" r="3.5"/>
  <circle class="zoom-dot" cx="263" cy="34" r="3.5"/>
  <text class="fig-note" x="263" y="211" text-anchor="middle">5</text>
  <text class="fig-note" x="255" y="38" text-anchor="end">10/36</text>
  <text class="fig-note" x="113" y="150" text-anchor="end">3/36</text>
  <line class="zoom-guide" x1="170.7" y1="193" x2="170.7" y2="153"/>
  <circle class="zoom-ring" cx="170.7" cy="146" r="5"/>
  <text class="fig-text" x="170.7" y="211" text-anchor="middle">3.7</text>
  <text class="fig-text" x="201" y="150">F(3.7) = 3/36</text>
</svg>
```

```html figure=interval
<svg viewBox="0 0 300 254" role="img" aria-label="The staircase for the sum of two dice. The steps at 5, 6, 7 and 8 are highlighted. Together they climb from 6/36, the height at 4, to 26/36, the height at 8, a rise of 20/36.">
  <style>.interval-tread { stroke: var(--fg); stroke-width: 2; } .interval-rise { stroke: var(--muted); stroke-dasharray: 2 3; } .interval-dot { fill: var(--fg); } .interval-hot { fill: none; stroke: var(--accent); stroke-width: 3; } .interval-guide { stroke: var(--accent); stroke-dasharray: 3 3; } .interval-gap { fill: none; stroke: var(--accent); stroke-width: 2; } .interval-out { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .interval-in { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">X above 4, up to 8</text>
  <line class="fig-line" x1="35" y1="212" x2="287.8" y2="212"/>
  <line class="interval-tread" x1="35" y1="212" x2="63.4" y2="212"/>
  <line class="interval-rise" x1="63.4" y1="212" x2="63.4" y2="207"/>
  <line class="interval-tread" x1="63.4" y1="207" x2="83.8" y2="207"/>
  <circle class="interval-dot" cx="63.4" cy="207" r="3"/>
  <line class="interval-rise" x1="83.8" y1="207" x2="83.8" y2="197"/>
  <line class="interval-tread" x1="83.8" y1="197" x2="104.2" y2="197"/>
  <circle class="interval-dot" cx="83.8" cy="197" r="3"/>
  <line class="interval-rise" x1="104.2" y1="197" x2="104.2" y2="182"/>
  <line class="interval-tread" x1="104.2" y1="182" x2="124.6" y2="182"/>
  <circle class="interval-dot" cx="104.2" cy="182" r="3"/>
  <line class="interval-hot" x1="124.6" y1="182" x2="124.6" y2="162"/>
  <line class="interval-tread" x1="124.6" y1="162" x2="145" y2="162"/>
  <circle class="interval-dot" cx="124.6" cy="162" r="3"/>
  <line class="interval-hot" x1="145" y1="162" x2="145" y2="137"/>
  <line class="interval-tread" x1="145" y1="137" x2="165.4" y2="137"/>
  <circle class="interval-dot" cx="145" cy="137" r="3"/>
  <line class="interval-hot" x1="165.4" y1="137" x2="165.4" y2="107"/>
  <line class="interval-tread" x1="165.4" y1="107" x2="185.8" y2="107"/>
  <circle class="interval-dot" cx="165.4" cy="107" r="3"/>
  <line class="interval-hot" x1="185.8" y1="107" x2="185.8" y2="82"/>
  <line class="interval-tread" x1="185.8" y1="82" x2="206.2" y2="82"/>
  <circle class="interval-dot" cx="185.8" cy="82" r="3"/>
  <line class="interval-rise" x1="206.2" y1="82" x2="206.2" y2="62"/>
  <line class="interval-tread" x1="206.2" y1="62" x2="226.6" y2="62"/>
  <circle class="interval-dot" cx="206.2" cy="62" r="3"/>
  <line class="interval-rise" x1="226.6" y1="62" x2="226.6" y2="47"/>
  <line class="interval-tread" x1="226.6" y1="47" x2="247" y2="47"/>
  <circle class="interval-dot" cx="226.6" cy="47" r="3"/>
  <line class="interval-rise" x1="247" y1="47" x2="247" y2="37"/>
  <line class="interval-tread" x1="247" y1="37" x2="267.4" y2="37"/>
  <circle class="interval-dot" cx="247" cy="37" r="3"/>
  <line class="interval-rise" x1="267.4" y1="37" x2="267.4" y2="32"/>
  <line class="interval-tread" x1="267.4" y1="32" x2="287.8" y2="32"/>
  <circle class="interval-dot" cx="267.4" cy="32" r="3"/>
  <text class="fig-note" x="43" y="228" text-anchor="middle">1</text>
  <text class="fig-note" x="63.4" y="228" text-anchor="middle">2</text>
  <text class="fig-note" x="83.8" y="228" text-anchor="middle">3</text>
  <text class="fig-note" x="104.2" y="228" text-anchor="middle">4</text>
  <text class="fig-note" x="124.6" y="228" text-anchor="middle">5</text>
  <text class="fig-note" x="145" y="228" text-anchor="middle">6</text>
  <text class="fig-note" x="165.4" y="228" text-anchor="middle">7</text>
  <text class="fig-note" x="185.8" y="228" text-anchor="middle">8</text>
  <text class="fig-note" x="206.2" y="228" text-anchor="middle">9</text>
  <text class="fig-note" x="226.6" y="228" text-anchor="middle">10</text>
  <text class="fig-note" x="247" y="228" text-anchor="middle">11</text>
  <text class="fig-note" x="267.4" y="228" text-anchor="middle">12</text>
  <text class="fig-note" x="32" y="216" text-anchor="end">0</text>
  <text class="fig-note" x="32" y="36" text-anchor="end">1</text>
  <text class="fig-note" x="32" y="126" text-anchor="end">1/2</text>
  <line class="interval-guide" x1="127.6" y1="182" x2="275.4" y2="182"/>
  <line class="interval-guide" x1="209.2" y1="82" x2="275.4" y2="82"/>
  <path class="interval-gap" d="M267.4 182 V82 M262.4 182 H272.4 M262.4 82 H272.4"/>
  <text class="fig-text" x="258.4" y="136" text-anchor="end">20/36</text>
  <text class="fig-note" x="177.8" y="86" text-anchor="end">F(8) = 26/36</text>
  <text class="fig-note" x="96.2" y="186" text-anchor="end">6/36</text>
  <line class="interval-hot" x1="104.2" y1="240" x2="185.8" y2="240"/>
  <circle class="interval-out" cx="104.2" cy="240" r="4"/>
  <circle class="interval-in" cx="185.8" cy="240" r="4"/>
  <text class="fig-note" x="94.2" y="244" text-anchor="end">4 out</text>
  <text class="fig-note" x="195.8" y="244">8 in</text>
</svg>
```

```html figure=patients
<svg viewBox="0 0 300 216" role="img" aria-label="The six pairs from patients A, B, C and D, where A and C are diabetic. One pair, BD, has none. Four pairs, AB, AD, BC and CD, have one. One pair, AC, has two.">
  <style>.patients-yes { fill: var(--accent); } .patients-no { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="12">The six pairs, by diabetic count</text>
  <rect class="fig-box" x="22" y="114" width="64" height="26" rx="4"/>
  <circle class="patients-no" cx="40" cy="127" r="10"/>
  <text class="fig-text" x="40" y="131" text-anchor="middle">B</text>
  <circle class="patients-no" cx="68" cy="127" r="10"/>
  <text class="fig-text" x="68" y="131" text-anchor="middle">D</text>
  <text class="fig-note" x="54" y="163" text-anchor="middle">X = 0</text>
  <text class="fig-text" x="54" y="180" text-anchor="middle">1/6</text>
  <rect class="fig-box" x="118" y="114" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="136" cy="127" r="10"/>
  <text class="fig-text" x="136" y="131" text-anchor="middle" style="fill: var(--bg)">A</text>
  <circle class="patients-no" cx="164" cy="127" r="10"/>
  <text class="fig-text" x="164" y="131" text-anchor="middle">B</text>
  <rect class="fig-box" x="118" y="86" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="136" cy="99" r="10"/>
  <text class="fig-text" x="136" y="103" text-anchor="middle" style="fill: var(--bg)">A</text>
  <circle class="patients-no" cx="164" cy="99" r="10"/>
  <text class="fig-text" x="164" y="103" text-anchor="middle">D</text>
  <rect class="fig-box" x="118" y="58" width="64" height="26" rx="4"/>
  <circle class="patients-no" cx="136" cy="71" r="10"/>
  <text class="fig-text" x="136" y="75" text-anchor="middle">B</text>
  <circle class="patients-yes" cx="164" cy="71" r="10"/>
  <text class="fig-text" x="164" y="75" text-anchor="middle" style="fill: var(--bg)">C</text>
  <rect class="fig-box" x="118" y="30" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="136" cy="43" r="10"/>
  <text class="fig-text" x="136" y="47" text-anchor="middle" style="fill: var(--bg)">C</text>
  <circle class="patients-no" cx="164" cy="43" r="10"/>
  <text class="fig-text" x="164" y="47" text-anchor="middle">D</text>
  <text class="fig-note" x="150" y="163" text-anchor="middle">X = 1</text>
  <text class="fig-text" x="150" y="180" text-anchor="middle">4/6</text>
  <rect class="fig-box" x="214" y="114" width="64" height="26" rx="4"/>
  <circle class="patients-yes" cx="232" cy="127" r="10"/>
  <text class="fig-text" x="232" y="131" text-anchor="middle" style="fill: var(--bg)">A</text>
  <circle class="patients-yes" cx="260" cy="127" r="10"/>
  <text class="fig-text" x="260" y="131" text-anchor="middle" style="fill: var(--bg)">C</text>
  <text class="fig-note" x="246" y="163" text-anchor="middle">X = 2</text>
  <text class="fig-text" x="246" y="180" text-anchor="middle">1/6</text>
  <line class="fig-line" x1="12" y1="146" x2="288" y2="146"/>
  <circle class="patients-yes" cx="16" cy="200" r="6"/>
  <text class="fig-note" x="28" y="204">diabetic</text>
  <circle class="patients-no" cx="126" cy="200" r="6"/>
  <text class="fig-note" x="138" y="204">not diabetic</text>
</svg>
```
