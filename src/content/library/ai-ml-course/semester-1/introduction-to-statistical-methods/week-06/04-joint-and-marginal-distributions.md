---
title: "Joint and marginal distributions"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "When two random variables come from the same outcome, their joint distribution tells you what neither one can say alone."
---

So far we have worked with one [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) at a time: one [pmf](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/), one list of probabilities. But many questions are about two numbers from the same outcome. A person's age and education level. A request's size and its response time. A feature value and the class it belongs to.

Two separate pmfs cannot answer "how often do these two values occur together?" For that, you need a probability for every pair of values.

## Two numbers from one person

Pick one person at random from a population and record two things. Let $X$ be their education level: 0 for none, 1 for primary, 2 for secondary, 3 for college. Let $Y$ be their age group: 30, 45, or 70, read as three labels (young, middle, senior). Both numbers come from the same person: one outcome, two [random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/).

Here is every pair and its probability, with age along the top:

| $x$ | 30 | 45 | 70 |
| --- | --- | --- | --- |
| 0 none | .01 | .02 | .05 |
| 1 primary | .03 | .06 | .10 |
| 2 secondary | .18 | .21 | .15 |
| 3 college | .07 | .08 | .04 |

There are $4 \times 3 = 12$ cells, one per pair, and all 12 add to 1. Each cell is a [relative frequency](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/): the count of people in that cell divided by the count of everyone.

Reading the table: the probability that a person has college education and is in age group 30 is $P(X = 3, Y = 30) = 0.07$. No education and age group 30: $P(X = 0, Y = 30) = 0.01$.

If you think in SQL, this is a `GROUP BY education, age` where each count is divided by the total number of rows.

## The joint pmf

The **joint probability mass function** (joint pmf) is

$$
f(x, y) = P(X = x, Y = y)
$$

The comma means "and": both values at once, in the same outcome. Order matters in $f(3, 30)$: the first argument is the value of $X$, the second is the value of $Y$. You will also see it written $p(x, y)$.

The whole collection of pairs with their probabilities is called the **joint distribution**, or bivariate distribution (two variables).

A joint pmf must satisfy two conditions, both needed:

- $f(x, y) \ge 0$ for every pair.
- All values add to 1:

$$
\sum_x \sum_y f(x, y) = 1
$$

The double sum is a loop inside a loop, over every cell in the table. For a finite table the order of adding does not matter. If $X$ takes $m$ values and $Y$ takes $n$ values, the table has $m \times n$ cells. Some may be zero.

You may wonder: must $X$ and $Y$ be independent, as in two separate experiments? No. Any two random variables defined on the same experiment have a joint distribution, dependent or not. Independence is a special property that some joint distributions have. We will get to it further down.

## Marginal distributions

What is the probability of primary education, whatever the age? Which cells do you need?

The three cells in the primary row: ages 30, 45, and 70. A person belongs to exactly one age group, so these cells share no outcome, and we can use the [addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/):

$$
\begin{aligned}
P(X = 1) &= 0.03 + 0.06 + 0.10 \\
         &= 0.19
\end{aligned}
$$

Age does not matter, so we add along the entire row.

Going the other direction, down a column:

$$
\begin{aligned}
P(Y = 45) &= 0.02 + 0.06 \\
           &\quad + 0.21 + 0.08 \\
           &= 0.37
\end{aligned}
$$

```figure
margins
The joint table of education and age, with every row sum at the right and every column sum at the bottom. The primary row and its sum are filled. The age 45 column and its sum are in grey.
```

The row sums form the **marginal distribution** of $X$: the pmf of $X$ alone, recovered from the joint. The column sums form the marginal distribution of $Y$.

$$
\begin{aligned}
g(x) &= \sum_y f(x, y) \\
h(y) &= \sum_x f(x, y)
\end{aligned}
$$

In $g(x)$ you fix $x$ and sum over all values of $y$. In $h(y)$ you do the reverse. The variable you sum over disappears.

For this table: $g$ is .08, .19, .54, .19 and $h$ is .29, .37, .34. Each adds to 1. The name "marginal" comes from writing these sums in the margins of the table.

A single cell is a [joint probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), not a marginal one. A marginal is a pmf like any other: never negative (it is a sum of non-negative numbers) and adds to 1 (all cells, grouped by row or column). You can compute its [mean and variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) in the usual way.

As a check: the row sums add to 1, and so do the column sums.

In SQL terms, a marginal is `GROUP BY education` alone, dropping the second column from the grouping.

### The same table as areas

Each row of the joint table can be drawn as a strip whose height equals its marginal $g(x)$, and whose width is split in proportion to its three cells. The area of each block then equals its joint probability.

Before looking at the figure below, think about this: if age had nothing to do with education, where would the cuts fall in each row?

They would fall at the same places in every row: the first cut on the dashed line at 0.29, the second at $0.29 + 0.37 = 0.66$. But they do not.

```figure
blocks
A square of area 1 split into 12 blocks. The height of each row is its marginal. Within each row the width is split in proportion to its cells. The age 30 blocks are filled. A strip at the bottom shows everyone, cut at .29, .37, .34. A dashed line marks where .29 falls, and the row cuts do not line up with it.
```

The share of age 30 within each education level tells the story. For no education: $\frac{.01}{.08} = 0.125$. For primary: $\frac{.03}{.19} \approx 0.158$. For secondary: $\frac{.18}{.54} \approx 0.333$. For college: $\frac{.07}{.19} \approx 0.368$. In the whole population, 0.29. The shares differ across rows, so education tells something about age here.

## Reading a region

Any probability question about $X$ and $Y$ together is answered the same way: find the cells that satisfy the condition and add them.

$$
P(\text{condition}) = \sum_{\text{cells that fit}} f(x, y)
$$

Here is a small joint table with values of $y$ along the top:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1/8 | 1/4 | 1/8 |
| 1 | 1/8 | 1/4 | 1/8 | 0 |

Five questions. Before reading on, try to mark the cells for $X + Y \ge 2$.

**One cell.** $P(X = 1, Y = 2) = \frac{1}{8}$.

**A rectangle.** For $P(X \ge 1, Y \ge 2)$: $X \ge 1$ leaves $x = 1$. $Y \ge 2$ leaves $y = 2$ and $y = 3$. The two cells give $\frac{1}{8} + 0 = \frac{1}{8}$.

**Most of the table.** $X \le 1, Y \le 2$ includes everything except the $y = 3$ column. By complement: $1 - (\frac{1}{8} + 0) = \frac{7}{8}$. By adding:

$$
\begin{aligned}
&0 + \tfrac{1}{8} + \tfrac{1}{4} \\
&+ \tfrac{1}{8} + \tfrac{1}{4}
  + \tfrac{1}{8} = \tfrac{7}{8}
\end{aligned}
$$

**A diagonal condition.** $X + Y \ge 2$ picks out cells $(0,2)$, $(0,3)$, $(1,1)$, $(1,2)$, $(1,3)$:

$$
\begin{aligned}
&\tfrac{1}{4} + \tfrac{1}{8}
  + \tfrac{1}{4} \\
&+ \tfrac{1}{8} + 0 = \tfrac{3}{4}
\end{aligned}
$$

This is not a rectangle. A condition on the sum must be tested cell by cell.

**Another rectangle.** $X \ge 1, Y \le 2$: $\frac{1}{8} + \frac{1}{4} + \frac{1}{8} = \frac{1}{2}$.

```figure
regions
Three copies of the table, with the cells for the second, third, and fourth questions filled.
```

## Independent random variables

Recall that two events $A$ and $B$ are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) when $P(A \cap B) = P(A)P(B)$.

Random variables $X$ and $Y$ are **independent** when, for **every** pair of values:

$$
f(x, y) = g(x)\,h(y)
$$

In words: every cell equals its row sum times its column sum. This is the same as saying each event $\{X = x\}$ is [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) of each event $\{Y = y\}$. The meaning: knowing one variable does not change the probabilities of the other.

**Testing the education table.** Check the first cell: $f(0, 30) = 0.01$. The product $g(0) \cdot h(30) = 0.08 \times 0.29 = 0.0232$. Not equal, so $X$ and $Y$ are not independent. Done. No other cell is needed.

The two verdicts require different amounts of work:

- To refuse independence: one failing cell is enough.
- To accept independence: every cell must match.
- One matching cell proves nothing.

### A table that is independent

Here is a joint table with $y$ along the top:

| $x$ | 1 | 3 | 5 |
| --- | --- | --- | --- |
| 2 | .10 | .20 | .10 |
| 4 | .15 | .30 | .15 |

The marginals are $g$: .4, .6 and $h$: .25, .5, .25. Check every product: $.4 \times .25 = .10$, $.4 \times .5 = .20$, $.6 \times .25 = .15$, $.6 \times .5 = .30$. All six match. These variables are independent.

### A table that is not

Defective items: $X$ is defects from machine A (0 or 1), $Y$ is defects from machine B (0, 1, or 2). Values of $y$ along the top:

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 0 | .10 | .20 | .10 |
| 1 | .10 | .30 | .20 |

Marginals: $g$ is .4, .6 and $h$ is .2, .5, .3.

The middle column looks promising: $f(0, 1) = 0.20$ and $0.4 \times 0.5 = 0.20$. Does that mean they are independent?

No. Check another cell: $f(0, 0) = 0.10$, but $0.4 \times 0.2 = 0.08$. The match in the middle column is a coincidence. Four of the six cells fail.

```figure
compare
Two joint tables. In each cell, the joint probability stands above the product of its row sum and column sum. In the first table all six agree. In the second, only the middle column agrees: the other four cells are filled to show the mismatch.
```

**A quick refusal.** If a cell is 0 but its row sum and column sum are both above 0, the product is above 0 and the cell cannot match it. In the eighths table from earlier: $f(0, 0) = 0$ but $g(0) \cdot h(0) = \frac{1}{2} \times \frac{1}{8} \ne 0$. However, having no zero cells does not mean independent.

**A shortcut for acceptance.** With the row and column sums already known, checking $(m-1)(n-1)$ cells is enough: all but the last row and last column. The rest follow by subtraction.

### What the marginals leave out

The joint distribution always gives both marginals. But the marginals do not give the joint, in general.

Consider the machines table above and compare it with a table of products: .08, .20, .12 in the first row and .12, .30, .18 in the second. Both tables have the same marginals (.4, .6 and .2, .5, .3), but different joint probabilities. Without knowing whether the variables are independent, the marginals alone are not enough.

Only when independence is known can you multiply the marginals to recover the joint.

**Storage cost.** An $m \times n$ joint table has $mn - 1$ free values (the last is fixed by the total summing to 1). With independence, you need only $(m-1) + (n-1)$ values: the two marginals, each minus one. For the education and age table: 11 values against 5. This gap grows fast with more variables, and it is the reason behind the [Naive Bayes assumption](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) of conditional independence within each class.

## Expected values from the joint

Back to the machines table ($X$: defects from A, $Y$: defects from B).

The [expected values](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) of $X$ and $Y$ come from the marginals alone:

$$
\begin{aligned}
E(X) &= 0(.4) + 1(.6) \\
     &= 0.6 \\
E(Y) &= 0(.2) + 1(.5) \\
     &+ 2(.3) = 1.1
\end{aligned}
$$

For a quantity computed from both variables, weight by the joint:

$$
E(XY) = \sum_x \sum_y
  x\,y\,f(x, y)
$$

Every cell where $x = 0$ or $y = 0$ contributes 0. The only cells left are $(1,1)$ and $(1,2)$:

$$
\begin{aligned}
E(XY) &= 1 \cdot 1 \cdot 0.30 \\
      &+ 1 \cdot 2 \cdot 0.20 \\
      &= 0.7
\end{aligned}
$$

Compare with $E(X)E(Y) = 0.6 \times 1.1 = 0.66$. That is not 0.7.

For [independent variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/), the product rule $E(XY) = E(X)E(Y)$ always holds. So finding $E(XY) \ne E(X)E(Y)$ is another proof of dependence. But the reverse is not true: equality of these two quantities does not prove independence.

**Check on the independent table.** $E(X) = 3.2$, $E(Y) = 3$, $E(XY) = 9.6 = 3.2 \times 3$.

**A sum of variables.** $E(X + Y) = E(X) + E(Y) = 1.7$ for the machines, independent or not. The [addition rule for expectation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) does not require independence.

## A joint pmf given as a formula

When the joint pmf is given as a formula rather than a table, the method is: evaluate it at every pair, add all the values, find the constant that makes the total 1, then check that no value is negative. Writing the table first makes everything easier.

### Compromised servers

Let $X$ be the number of servers compromised (0 to 3) and $Y$ a severity score ($-1$ to 2). The joint pmf is $f(x, y) = c(x^2 + y + 1)$, with 0 for all other pairs. We want $c$, $P(X = 1, Y \ge 0)$, and whether $X$ and $Y$ are independent.

First, compute $x^2 + y + 1$ in each cell. Values of $y$ along the top:

| $x$ | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 2 | 3 |
| 1 | 1 | 2 | 3 | 4 |
| 2 | 4 | 5 | 6 | 7 |
| 3 | 9 | 10 | 11 | 12 |

Row sums: 6, 10, 22, 42. Grand total: 80. Setting $80c = 1$ gives $c = \frac{1}{80}$. Every cell is non-negative, so this is a valid pmf.

Note that $Y$ can take a negative value ($-1$), but that is a value of the variable, not a probability. No probability is negative here.

For the region:

$$
\begin{aligned}
P(X = 1, Y \ge 0)
  &= \frac{2 + 3 + 4}{80} \\
  &= \frac{9}{80}
\end{aligned}
$$

For independence, try the quick refusal. The cell $f(0, -1) = 0$, but $g(0) = \frac{6}{80}$ and $h(-1) = \frac{14}{80}$ are both above 0. Their product is above 0, so it cannot equal the cell. Not independent.

### A product formula

Let $f(x, y) = cxy$ for $x = 1, 2, 3$ and $y = 1, 2$, with 0 elsewhere.

The total of $xy$ is $(1 + 2 + 3)(1 + 2) = 18$, because $xy$ summed over all pairs factors into separate sums. So $c = \frac{1}{18}$.

The marginals:

$$
\begin{aligned}
g(x) &= \frac{x(1 + 2)}{18}
      = \frac{x}{6} \\
h(y) &= \frac{y(1 + 2 + 3)}{18}
      = \frac{y}{3}
\end{aligned}
$$

for $x = 1, 2, 3$ and $y = 1, 2$ respectively.

Check: $g(x)h(y) = \frac{xy}{18} = f(x,y)$ for every pair. Independent.

There is a general pattern here. When $f(x, y)$ factors as (something in $x$ only) times (something in $y$ only), over a "full rectangle" of pairs where every listed $x$ goes with every listed $y$, the variables are independent. A sum like $x^2 + y + 1$ does not factor this way, which is why the servers example was not independent.

## Building the table yourself

### From independent marginals: multiply

If you are told that $X$ and $Y$ are independent and given their marginals, you can build the joint table by multiplying. Without independence, the joint cannot be found from the marginals.

**Small example.** $X$ takes values 1, 2 with probabilities .7, .3. $Y$ takes values $-2$, 5, 8 with probabilities .3, .5, .2. The first row is $.7 \times .3 = .21$, $.7 \times .5 = .35$, $.7 \times .2 = .14$. The second row is .09, .15, .06. Check: the rows add to .7 and .3.

**Larger example.** $X$ and $Y$ are independent. $X$ takes values $-1, 0, 1, 2$ with probabilities .25, .15, .35, .25. $Y$ takes values 0, 1, 2, 3 with probabilities .1, .2, .3, .4.

The joint table, in thousandths for readability, with $y$ along the top:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| -1 | 25 | 50 | 75 | 100 |
| 0 | 15 | 30 | 45 | 60 |
| 1 | 35 | 70 | 105 | 140 |
| 2 | 25 | 50 | 75 | 100 |

For instance, $f(-1, 0) = .25 \times .1 = 0.025$.

Now find $P(X < 1, Y < 2)$. The four cells are $(-1, 0)$, $(-1, 1)$, $(0, 0)$, $(0, 1)$:

$$
\begin{aligned}
&0.025 + 0.05 \\
&+ 0.015 + 0.03 = 0.12
\end{aligned}
$$

There is a shorter way. Because $X$ and $Y$ are independent, we can multiply marginal probabilities for any condition on $X$ alone combined with any condition on $Y$ alone:

$$
\begin{aligned}
&P(X < 1)\,P(Y < 2) \\
&= 0.4 \times 0.3 = 0.12
\end{aligned}
$$

This shortcut works for conditions that separate $X$ and $Y$. It does not work for a condition that mixes them, such as $X + Y \ge 2$.

### From an experiment: three coin tosses

Toss a fair coin three times. Let $X$ be the number of tails. Let $Y$ be the payoff: win 3 if the first tail is on toss 1, win 2 if on toss 2, win 1 if on toss 3, and lose 2 (so $Y = -2$) if there is no tail.

To build the joint pmf, list all 8 equally likely outcomes, write the pair $(x, y)$ for each, and collect equal pairs.

| Outcome | $x$ | $y$ |
| --- | --- | --- |
| HHH | 0 | -2 |
| HHT | 1 | 1 |
| HTH | 1 | 2 |
| THH | 1 | 3 |
| HTT | 2 | 2 |
| THT | 2 | 3 |
| TTH | 2 | 3 |
| TTT | 3 | 3 |

Before looking at the figure, can you spot which pair comes from two different outcomes?

The pair $(2, 3)$ comes from both THT and TTH. It gets probability $\frac{2}{8}$. The other six non-empty cells each get $\frac{1}{8}$. Nine of the 16 cells are 0.

```figure
tosses
The eight outcomes placed in their cells by number of tails and payoff, with sums at the edges. The cell for 2 tails and payoff 3 holds two outcomes: THT and TTH.
```

The marginal of $X$: $g$ is $\frac{1}{8}, \frac{3}{8}, \frac{3}{8}, \frac{1}{8}$. The marginal of $Y$ for values $-2, 1, 2, 3$: $h$ is $\frac{1}{8}, \frac{1}{8}, \frac{2}{8}, \frac{4}{8}$.

The [expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) of $X$:

$$
E(X) = \frac{0+3+6+3}{8} = 1.5
$$

Is this joint independent? No. $f(0, 3) = 0$, but $g(0) = \frac{1}{8}$ and $h(3) = \frac{4}{8}$, both above 0. Having no tails and winning 3 cannot happen together.

## What comes next

Later posts this week cover [joint densities](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/) (two continuous variables) and [conditional distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/06-conditional-distributions/), which let you ask "given that $X$ has this value, what is the distribution of $Y$?"

## Symbols

| Symbol | How to say it |
| --- | --- |
| $f(x, y)$ | "f of x and y", joint pmf |
| $P(X\!=\!x, Y\!=\!y)$ | "probability that X is x and Y is y", the comma is "and" |
| $g(x)$ | "g of x", marginal pmf of $X$ (a row sum here); also written $p(x)$ or $f_X(x)$ |
| $h(y)$ | "h of y", marginal pmf of $Y$ (a column sum here); also $p(y)$ or $f_Y(y)$ |
| $\sum_x \sum_y$ | "sum over x and over y", every cell |
| $E(XY)$ | "expected value of X times Y" |
| $c$, $k$, $K$ | constant to be found |
| $m$, $n$ | number of values of $X$, of $Y$ |

## What to remember

- A joint pmf gives one probability per pair. No value is negative, and they all add to 1.
- A marginal distribution: add over the other variable. The result is a pmf.
- Probability of a region: find the cells that satisfy the condition, add them.
- Independent means every cell equals its row sum times its column sum. One failure refuses. One match proves nothing.
- The joint always gives the marginals. The marginals give the joint only when independence is known.
- $E(XY)$ needs the joint, unless $X$ and $Y$ are known to be independent. $E(X)$ and $E(Y)$ need only the marginals.

## Test yourself

**1.** The table below has an unknown $k$, with $x$ along the top. Find $k$, the marginal of $X$, and the marginal of $Y$.

| $y$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .15 | .30 | .05 | 0 |
| 1 | .05 | .15 | $2k$ | .05 |
| 2 | 0 | .05 | .10 | $k$ |

**2.** Find both marginals and the mean and [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) of $X$, with $y$ along the top:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .11 | .09 | .01 | .07 |
| 1 | .09 | .11 | .06 | .01 |
| 2 | .01 | .06 | .11 | .04 |
| 3 | .07 | .01 | .04 | .11 |

**3.** $f(x, y) = c(x^2 + y^2)$ for $x = -1, 0, 1, 3$ and $y = -1, 2, 3$, 0 elsewhere. Find $c$, $P(X = 0, Y \le 2)$, $P(X \le 1, Y > 2)$, and $P(X \ge 2 - Y)$.

**4.** $f(x, y) = K(2x + 3y)$ for $x = 0, 1, 2$ and $y = 1, 2, 3$, 0 elsewhere. Find $K$, both marginals, $P(X = 2, Y \le 2)$, the pmf of $X + Y$, and whether $X$ and $Y$ are independent.

**5.** All cells in 64ths, with $x$ along the top. Find $P(X \le 1)$, $P(Y \le 3)$, and $P(X \le 1, Y \le 3)$.

| $y$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 1 | 0 | 4 | 2 |
| 2 | 0 | 4 | 2 |
| 3 | 2 | 8 | 1 |
| 4 | 4 | 8 | 1 |
| 5 | 4 | 8 | 0 |
| 6 | 6 | 8 | 2 |

**6.** Valid joint pmf? Independent? Values of $x$ along the top:

| $y$ | 1 | 2 |
| --- | --- | --- |
| 1 | .15 | .15 |
| 2 | .20 | .20 |
| 3 | .05 | .10 |
| 4 | .05 | .10 |

**7.** Find the error: "$P(X = 0, Y = 1)$ equals $P(X = 0)P(Y = 1)$ in the machines table, so $X$ and $Y$ are independent."

**8.** Which requires the joint distribution, and which needs only the marginals? (a) $E(X + Y)$, (b) $E(XY)$, (c) $P(X = Y)$.

**9.** From memory: draw a 2 by 3 joint table of your own, with its margins, for two independent variables.

> **Answers.**
>
> **1.** The known cells add to 0.90. So $0.90 + 3k = 1$, giving $k = \frac{1}{30}$. No cell is negative. Marginal of $X$ (columns): .20, .50, $\frac{13}{60}$, $\frac{1}{12}$. Marginal of $Y$ (rows): .50, $\frac{19}{60}$, $\frac{11}{60}$.
>
> **2.** The table is symmetric, so both marginals are the same: .28, .27, .22, .23. $E(X) = .27 + .44 + .69 = 1.4$. $E(X^2) = .27 + .88 + 2.07 = 3.22$. $V(X) = 3.22 - 1.96 = 1.26$. Same for $Y$.
>
> **3.** Values of $x^2 + y^2$, one row for each $x = -1, 0, 1, 3$, with $y = -1, 2, 3$ along the row: 2, 5, 10; 1, 4, 9; 2, 5, 10; 10, 13, 18. Total 89, so $c = \frac{1}{89}$. $P(X = 0, Y \le 2) = \frac{1 + 4}{89} = \frac{5}{89}$. $P(X \le 1, Y > 2) = \frac{10 + 9 + 10}{89} = \frac{29}{89}$. $P(X \ge 2 - Y)$ is the same as $X + Y \ge 2$. The cells that fail it are $(-1, -1)$, $(-1, 2)$, $(0, -1)$ and $(1, -1)$, with values 2, 5, 1, 2, so $P = \frac{89 - 10}{89} = \frac{79}{89}$.
>
> **4.** Values of $2x + 3y$, one row for each $x = 0, 1, 2$, with $y = 1, 2, 3$ along the row: 3, 6, 9; 5, 8, 11; 7, 10, 13. Total 72, so $K = \frac{1}{72}$. Marginal of $X$: $\frac{18}{72}$, $\frac{24}{72}$, $\frac{30}{72}$. Marginal of $Y$: $\frac{15}{72}$, $\frac{24}{72}$, $\frac{33}{72}$. $P(X = 2, Y \le 2) = \frac{7 + 10}{72} = \frac{17}{72}$. The pmf of $X + Y$: values 1 through 5 with probabilities $\frac{3}{72}$, $\frac{11}{72}$, $\frac{24}{72}$, $\frac{21}{72}$, $\frac{13}{72}$ (collect cells whose $x + y$ are equal). Not independent: $f(0, 1) = \frac{3}{72} = \frac{4}{96}$, but $\frac{18}{72} \times \frac{15}{72} = \frac{5}{96}$.
>
> **5.** $P(X \le 1) = \frac{16 + 40}{64} = \frac{7}{8}$. $P(Y \le 3) = \frac{6 + 6 + 11}{64} = \frac{23}{64}$. $P(X \le 1, Y \le 3)$: the six cells are 0, 4, 0, 4, 2 and 8, which add to 18, so it is $\frac{18}{64} = \frac{9}{32}$.
>
> **6.** No cell is negative and the total is 1, so it is a valid joint pmf. Marginal of $X$: .45, .55. Marginal of $Y$: .30, .40, .15, .15. Check the first cell: $f(1, 1) = 0.15$, but $0.45 \times 0.30 = 0.135$. Not independent.
>
> **7.** One matching cell does not prove independence. Every cell must match, and $f(0, 0) = 0.10 \ne 0.08 = g(0)h(0)$.
>
> **8.** (a) Marginals are enough: $E(X + Y) = E(X) + E(Y)$. (b) The joint is needed, unless $X$ and $Y$ are known to be independent. (c) The same as (b): you need $P(X = k, Y = k)$ for each value $k$ they share, and those are joint probabilities.
>
> **9.** Pick any two pmfs, write them in the margins, and multiply into the cells. Check that the cells add back to the margins.

## Figures

```html figure=margins
<svg viewBox="0 0 300 232" role="img" aria-label="The joint table of education and age. Row sums 0.08, 0.19, 0.54, 0.19 stand at the right, column sums 0.29, 0.37, 0.34 at the bottom, and both sets add to 1.">
  <style>.margins-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }  .margins-cell { fill: var(--surface); stroke: var(--muted); }  .margins-down { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); }  .margins-sum { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="154" y="14" text-anchor="middle">age y</text>
  <text class="fig-note" x="8" y="34">education x</text>
  <text class="fig-note" x="270" y="34" text-anchor="middle">sum</text>
  <text class="fig-note" x="110" y="34" text-anchor="middle">30</text>
  <text class="fig-note" x="154" y="34" text-anchor="middle">45</text>
  <text class="fig-note" x="198" y="34" text-anchor="middle">70</text>
  <text class="fig-note" x="8" y="63">0 none</text>
  <rect class="margins-cell" x="88" y="44" width="44" height="30"/>
  <text class="fig-text" x="110" y="63" text-anchor="middle">0.01</text>
  <rect class="margins-down" x="132" y="44" width="44" height="30"/>
  <text class="fig-text" x="154" y="63" text-anchor="middle">0.02</text>
  <rect class="margins-cell" x="176" y="44" width="44" height="30"/>
  <text class="fig-text" x="198" y="63" text-anchor="middle">0.05</text>
  <rect class="margins-sum" x="250" y="44" width="40" height="30"/>
  <text class="fig-text" x="270" y="63" text-anchor="middle">0.08</text>
  <text class="fig-note" x="8" y="93">1 primary</text>
  <rect class="margins-on" x="88" y="74" width="44" height="30"/>
  <text class="fig-text" x="110" y="93" text-anchor="middle">0.03</text>
  <rect class="margins-on" x="132" y="74" width="44" height="30"/>
  <text class="fig-text" x="154" y="93" text-anchor="middle">0.06</text>
  <rect class="margins-on" x="176" y="74" width="44" height="30"/>
  <text class="fig-text" x="198" y="93" text-anchor="middle">0.10</text>
  <rect class="margins-on" x="250" y="74" width="40" height="30"/>
  <text class="fig-text" x="270" y="93" text-anchor="middle">0.19</text>
  <text class="fig-note" x="8" y="123">2 secondary</text>
  <rect class="margins-cell" x="88" y="104" width="44" height="30"/>
  <text class="fig-text" x="110" y="123" text-anchor="middle">0.18</text>
  <rect class="margins-down" x="132" y="104" width="44" height="30"/>
  <text class="fig-text" x="154" y="123" text-anchor="middle">0.21</text>
  <rect class="margins-cell" x="176" y="104" width="44" height="30"/>
  <text class="fig-text" x="198" y="123" text-anchor="middle">0.15</text>
  <rect class="margins-sum" x="250" y="104" width="40" height="30"/>
  <text class="fig-text" x="270" y="123" text-anchor="middle">0.54</text>
  <text class="fig-note" x="8" y="153">3 college</text>
  <rect class="margins-cell" x="88" y="134" width="44" height="30"/>
  <text class="fig-text" x="110" y="153" text-anchor="middle">0.07</text>
  <rect class="margins-down" x="132" y="134" width="44" height="30"/>
  <text class="fig-text" x="154" y="153" text-anchor="middle">0.08</text>
  <rect class="margins-cell" x="176" y="134" width="44" height="30"/>
  <text class="fig-text" x="198" y="153" text-anchor="middle">0.04</text>
  <rect class="margins-sum" x="250" y="134" width="40" height="30"/>
  <text class="fig-text" x="270" y="153" text-anchor="middle">0.19</text>
  <rect class="margins-sum" x="88" y="194" width="44" height="30"/>
  <text class="fig-text" x="110" y="213" text-anchor="middle">0.29</text>
  <rect class="margins-down" x="132" y="194" width="44" height="30"/>
  <text class="fig-text" x="154" y="213" text-anchor="middle">0.37</text>
  <rect class="margins-sum" x="176" y="194" width="44" height="30"/>
  <text class="fig-text" x="198" y="213" text-anchor="middle">0.34</text>
  <text class="fig-note" x="8" y="213">sum</text>
  <rect class="margins-sum" x="250" y="194" width="40" height="30"/>
  <text class="fig-text" x="270" y="213" text-anchor="middle">1</text>
  <line class="fig-line" x1="222" y1="89" x2="243" y2="89"/>
  <path class="fig-arrowhead" d="M249 89 L242 85 L242 93 Z"/>
  <line class="fig-line" x1="154" y1="166" x2="154" y2="187"/>
  <path class="fig-arrowhead" d="M154 193 L150 186 L158 186 Z"/>
</svg>
```

```html figure=blocks
<svg viewBox="0 0 300 290" role="img" aria-label="A square of area 1 cut into 12 blocks, one per cell of the age and education table. The part of each row aged 30 grows from an eighth for no education to over a third for college, so the cuts do not line up with 0.29, the share of 30 in everyone.">
  <style>.blocks-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }  .blocks-cell { fill: var(--surface); stroke: var(--muted); }  .blocks-guide { stroke: var(--fg); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="93.25" y="16" text-anchor="middle">30</text>
  <text class="fig-note" x="133" y="16" text-anchor="middle">45</text>
  <text class="fig-note" x="225.75" y="16" text-anchor="middle">70</text>
  <text class="fig-note" x="8" y="16">age</text>
  <text class="fig-note" x="8" y="36.96">none 0.08</text>
  <rect class="blocks-on" x="80" y="24" width="26.5" height="17.92"/>
  <text class="fig-text" x="84" y="36.96">.01</text>
  <rect class="blocks-cell" x="106.5" y="24" width="53" height="17.92"/>
  <text class="fig-text" x="110.5" y="36.96">.02</text>
  <rect class="blocks-cell" x="159.5" y="24" width="132.5" height="17.92"/>
  <text class="fig-text" x="163.5" y="36.96">.05</text>
  <text class="fig-note" x="8" y="60.2">primary</text>
  <text class="fig-note" x="8" y="74.2">0.19</text>
  <rect class="blocks-on" x="80" y="41.92" width="33.47" height="42.56"/>
  <text class="fig-text" x="84" y="67.2">.03</text>
  <rect class="blocks-cell" x="113.47" y="41.92" width="66.95" height="42.56"/>
  <text class="fig-text" x="117.47" y="67.2">.06</text>
  <rect class="blocks-cell" x="180.42" y="41.92" width="111.58" height="42.56"/>
  <text class="fig-text" x="184.42" y="67.2">.10</text>
  <text class="fig-note" x="8" y="141.96">secondary</text>
  <text class="fig-note" x="8" y="155.96">0.54</text>
  <rect class="blocks-on" x="80" y="84.48" width="70.67" height="120.96"/>
  <text class="fig-text" x="84" y="148.96">.18</text>
  <rect class="blocks-cell" x="150.67" y="84.48" width="82.44" height="120.96"/>
  <text class="fig-text" x="154.67" y="148.96">.21</text>
  <rect class="blocks-cell" x="233.11" y="84.48" width="58.89" height="120.96"/>
  <text class="fig-text" x="237.11" y="148.96">.15</text>
  <text class="fig-note" x="8" y="223.72">college</text>
  <text class="fig-note" x="8" y="237.72">0.19</text>
  <rect class="blocks-on" x="80" y="205.44" width="78.11" height="42.56"/>
  <text class="fig-text" x="84" y="230.72">.07</text>
  <rect class="blocks-cell" x="158.11" y="205.44" width="89.26" height="42.56"/>
  <text class="fig-text" x="162.11" y="230.72">.08</text>
  <rect class="blocks-cell" x="247.37" y="205.44" width="44.63" height="42.56"/>
  <text class="fig-text" x="251.37" y="230.72">.04</text>
  <rect class="blocks-on" x="80" y="262" width="61.48" height="20"/>
  <text class="fig-text" x="84" y="276">.29</text>
  <rect class="blocks-cell" x="141.48" y="262" width="78.44" height="20"/>
  <text class="fig-text" x="145.48" y="276">.37</text>
  <rect class="blocks-cell" x="219.92" y="262" width="72.08" height="20"/>
  <text class="fig-text" x="223.92" y="276">.34</text>
  <text class="fig-note" x="8" y="276">everyone</text>
  <line class="blocks-guide" x1="141.48" y1="24" x2="141.48" y2="262"/>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 312" role="img" aria-label="Three copies of one 2 by 4 joint table with different cells filled. X at least 1 and Y at least 2 totals 1/8. X at most 1 and Y at most 2 totals 7/8. X plus Y at least 2 totals 3/4.">
  <style>.regions-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }  .regions-cell { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="17">X at least 1, Y at least 2</text>
  <text class="fig-text" x="272" y="17" text-anchor="end">total 1/8</text>
  <text class="fig-note" x="90" y="34" text-anchor="middle">y = 0</text>
  <text class="fig-note" x="142" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="194" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="246" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="56" y="57" text-anchor="end">x = 0</text>
  <rect class="regions-cell" x="64" y="40" width="52" height="26"/>
  <text class="fig-note" x="90" y="57" text-anchor="middle">0</text>
  <rect class="regions-cell" x="116" y="40" width="52" height="26"/>
  <text class="fig-note" x="142" y="57" text-anchor="middle">1/8</text>
  <rect class="regions-cell" x="168" y="40" width="52" height="26"/>
  <text class="fig-note" x="194" y="57" text-anchor="middle">1/4</text>
  <rect class="regions-cell" x="220" y="40" width="52" height="26"/>
  <text class="fig-note" x="246" y="57" text-anchor="middle">1/8</text>
  <text class="fig-note" x="56" y="83" text-anchor="end">x = 1</text>
  <rect class="regions-cell" x="64" y="66" width="52" height="26"/>
  <text class="fig-note" x="90" y="83" text-anchor="middle">1/8</text>
  <rect class="regions-cell" x="116" y="66" width="52" height="26"/>
  <text class="fig-note" x="142" y="83" text-anchor="middle">1/4</text>
  <rect class="regions-on" x="168" y="66" width="52" height="26"/>
  <text class="fig-text" x="194" y="83" text-anchor="middle">1/8</text>
  <rect class="regions-on" x="220" y="66" width="52" height="26"/>
  <text class="fig-text" x="246" y="83" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="123">X at most 1, Y at most 2</text>
  <text class="fig-text" x="272" y="123" text-anchor="end">total 7/8</text>
  <text class="fig-note" x="90" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="194" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="246" y="140" text-anchor="middle">3</text>
  <text class="fig-note" x="56" y="163" text-anchor="end">0</text>
  <rect class="regions-on" x="64" y="146" width="52" height="26"/>
  <text class="fig-text" x="90" y="163" text-anchor="middle">0</text>
  <rect class="regions-on" x="116" y="146" width="52" height="26"/>
  <text class="fig-text" x="142" y="163" text-anchor="middle">1/8</text>
  <rect class="regions-on" x="168" y="146" width="52" height="26"/>
  <text class="fig-text" x="194" y="163" text-anchor="middle">1/4</text>
  <rect class="regions-cell" x="220" y="146" width="52" height="26"/>
  <text class="fig-note" x="246" y="163" text-anchor="middle">1/8</text>
  <text class="fig-note" x="56" y="189" text-anchor="end">1</text>
  <rect class="regions-on" x="64" y="172" width="52" height="26"/>
  <text class="fig-text" x="90" y="189" text-anchor="middle">1/8</text>
  <rect class="regions-on" x="116" y="172" width="52" height="26"/>
  <text class="fig-text" x="142" y="189" text-anchor="middle">1/4</text>
  <rect class="regions-on" x="168" y="172" width="52" height="26"/>
  <text class="fig-text" x="194" y="189" text-anchor="middle">1/8</text>
  <rect class="regions-cell" x="220" y="172" width="52" height="26"/>
  <text class="fig-note" x="246" y="189" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="229">X + Y at least 2</text>
  <text class="fig-text" x="272" y="229" text-anchor="end">total 3/4</text>
  <text class="fig-note" x="90" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="246" text-anchor="middle">1</text>
  <text class="fig-note" x="194" y="246" text-anchor="middle">2</text>
  <text class="fig-note" x="246" y="246" text-anchor="middle">3</text>
  <text class="fig-note" x="56" y="269" text-anchor="end">0</text>
  <rect class="regions-cell" x="64" y="252" width="52" height="26"/>
  <text class="fig-note" x="90" y="269" text-anchor="middle">0</text>
  <rect class="regions-cell" x="116" y="252" width="52" height="26"/>
  <text class="fig-note" x="142" y="269" text-anchor="middle">1/8</text>
  <rect class="regions-on" x="168" y="252" width="52" height="26"/>
  <text class="fig-text" x="194" y="269" text-anchor="middle">1/4</text>
  <rect class="regions-on" x="220" y="252" width="52" height="26"/>
  <text class="fig-text" x="246" y="269" text-anchor="middle">1/8</text>
  <text class="fig-note" x="56" y="295" text-anchor="end">1</text>
  <rect class="regions-cell" x="64" y="278" width="52" height="26"/>
  <text class="fig-note" x="90" y="295" text-anchor="middle">1/8</text>
  <rect class="regions-on" x="116" y="278" width="52" height="26"/>
  <text class="fig-text" x="142" y="295" text-anchor="middle">1/4</text>
  <rect class="regions-on" x="168" y="278" width="52" height="26"/>
  <text class="fig-text" x="194" y="295" text-anchor="middle">1/8</text>
  <rect class="regions-on" x="220" y="278" width="52" height="26"/>
  <text class="fig-text" x="246" y="295" text-anchor="middle">0</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 320" role="img" aria-label="Two joint tables. In each cell the joint probability stands above the product of its row sum and column sum. In the first all six agree. In the second only the middle column agrees: 0.10 against 0.08 and 0.12, 0.10 against 0.12, 0.20 against 0.18.">
  <style>.compare-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }  .compare-cell { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="17">all six match</text>
  <text class="fig-note" x="273" y="36" text-anchor="middle">sum</text>
  <text class="fig-note" x="85" y="36" text-anchor="middle">y = 1</text>
  <text class="fig-note" x="85" y="134" text-anchor="middle">0.25</text>
  <text class="fig-note" x="151" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="151" y="134" text-anchor="middle">0.50</text>
  <text class="fig-note" x="217" y="36" text-anchor="middle">5</text>
  <text class="fig-note" x="217" y="134" text-anchor="middle">0.25</text>
  <text class="fig-note" x="44" y="134" text-anchor="end">sum</text>
  <text class="fig-note" x="44" y="65" text-anchor="end">x = 2</text>
  <text class="fig-note" x="273" y="65" text-anchor="middle">0.40</text>
  <rect class="compare-cell" x="52" y="42" width="66" height="38"/>
  <text class="fig-text" x="85" y="58" text-anchor="middle">0.10</text>
  <text class="fig-note" x="85" y="72" text-anchor="middle">0.10</text>
  <rect class="compare-cell" x="118" y="42" width="66" height="38"/>
  <text class="fig-text" x="151" y="58" text-anchor="middle">0.20</text>
  <text class="fig-note" x="151" y="72" text-anchor="middle">0.20</text>
  <rect class="compare-cell" x="184" y="42" width="66" height="38"/>
  <text class="fig-text" x="217" y="58" text-anchor="middle">0.10</text>
  <text class="fig-note" x="217" y="72" text-anchor="middle">0.10</text>
  <text class="fig-note" x="44" y="103" text-anchor="end">4</text>
  <text class="fig-note" x="273" y="103" text-anchor="middle">0.60</text>
  <rect class="compare-cell" x="52" y="80" width="66" height="38"/>
  <text class="fig-text" x="85" y="96" text-anchor="middle">0.15</text>
  <text class="fig-note" x="85" y="110" text-anchor="middle">0.15</text>
  <rect class="compare-cell" x="118" y="80" width="66" height="38"/>
  <text class="fig-text" x="151" y="96" text-anchor="middle">0.30</text>
  <text class="fig-note" x="151" y="110" text-anchor="middle">0.30</text>
  <rect class="compare-cell" x="184" y="80" width="66" height="38"/>
  <text class="fig-text" x="217" y="96" text-anchor="middle">0.15</text>
  <text class="fig-note" x="217" y="110" text-anchor="middle">0.15</text>
  <text class="fig-text" x="8" y="183">four of six fail</text>
  <text class="fig-note" x="273" y="202" text-anchor="middle">sum</text>
  <text class="fig-note" x="85" y="202" text-anchor="middle">y = 0</text>
  <text class="fig-note" x="85" y="300" text-anchor="middle">0.20</text>
  <text class="fig-note" x="151" y="202" text-anchor="middle">1</text>
  <text class="fig-note" x="151" y="300" text-anchor="middle">0.50</text>
  <text class="fig-note" x="217" y="202" text-anchor="middle">2</text>
  <text class="fig-note" x="217" y="300" text-anchor="middle">0.30</text>
  <text class="fig-note" x="44" y="300" text-anchor="end">sum</text>
  <text class="fig-note" x="44" y="231" text-anchor="end">x = 0</text>
  <text class="fig-note" x="273" y="231" text-anchor="middle">0.40</text>
  <rect class="compare-on" x="52" y="208" width="66" height="38"/>
  <text class="fig-text" x="85" y="224" text-anchor="middle">0.10</text>
  <text class="fig-text" x="85" y="238" text-anchor="middle">not 0.08</text>
  <rect class="compare-cell" x="118" y="208" width="66" height="38"/>
  <text class="fig-text" x="151" y="224" text-anchor="middle">0.20</text>
  <text class="fig-note" x="151" y="238" text-anchor="middle">0.20</text>
  <rect class="compare-on" x="184" y="208" width="66" height="38"/>
  <text class="fig-text" x="217" y="224" text-anchor="middle">0.10</text>
  <text class="fig-text" x="217" y="238" text-anchor="middle">not 0.12</text>
  <text class="fig-note" x="44" y="269" text-anchor="end">1</text>
  <text class="fig-note" x="273" y="269" text-anchor="middle">0.60</text>
  <rect class="compare-on" x="52" y="246" width="66" height="38"/>
  <text class="fig-text" x="85" y="262" text-anchor="middle">0.10</text>
  <text class="fig-text" x="85" y="276" text-anchor="middle">not 0.12</text>
  <rect class="compare-cell" x="118" y="246" width="66" height="38"/>
  <text class="fig-text" x="151" y="262" text-anchor="middle">0.30</text>
  <text class="fig-note" x="151" y="276" text-anchor="middle">0.30</text>
  <rect class="compare-on" x="184" y="246" width="66" height="38"/>
  <text class="fig-text" x="217" y="262" text-anchor="middle">0.20</text>
  <text class="fig-text" x="217" y="276" text-anchor="middle">not 0.18</text>
</svg>
```

```html figure=tosses
<svg viewBox="0 0 300 208" role="img" aria-label="The eight outcomes of three tosses placed by number of tails and payoff. Seven of the sixteen cells hold an outcome. The cell for 2 tails and payoff 3 holds two, THT and TTH. Every other cell is 0.">
  <style>.tosses-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }  .tosses-cell { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="152" y="14" text-anchor="middle">payoff y</text>
  <text class="fig-note" x="8" y="34">tails x</text>
  <text class="fig-note" x="276" y="34" text-anchor="middle">sum</text>
  <text class="fig-note" x="77" y="34" text-anchor="middle">-2</text>
  <text class="fig-note" x="77" y="198" text-anchor="middle">1/8</text>
  <text class="fig-note" x="127" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="127" y="198" text-anchor="middle">1/8</text>
  <text class="fig-note" x="177" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="177" y="198" text-anchor="middle">2/8</text>
  <text class="fig-note" x="227" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="227" y="198" text-anchor="middle">4/8</text>
  <text class="fig-note" x="36" y="65" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="65" text-anchor="middle">1/8</text>
  <rect class="tosses-on" x="52" y="44" width="50" height="34"/>
  <text class="fig-text" x="77" y="65" text-anchor="middle">HHH</text>
  <rect class="tosses-cell" x="102" y="44" width="50" height="34"/>
  <text class="fig-note" x="127" y="65" text-anchor="middle">0</text>
  <rect class="tosses-cell" x="152" y="44" width="50" height="34"/>
  <text class="fig-note" x="177" y="65" text-anchor="middle">0</text>
  <rect class="tosses-cell" x="202" y="44" width="50" height="34"/>
  <text class="fig-note" x="227" y="65" text-anchor="middle">0</text>
  <text class="fig-note" x="36" y="99" text-anchor="middle">1</text>
  <text class="fig-note" x="276" y="99" text-anchor="middle">3/8</text>
  <rect class="tosses-cell" x="52" y="78" width="50" height="34"/>
  <text class="fig-note" x="77" y="99" text-anchor="middle">0</text>
  <rect class="tosses-on" x="102" y="78" width="50" height="34"/>
  <text class="fig-text" x="127" y="99" text-anchor="middle">HHT</text>
  <rect class="tosses-on" x="152" y="78" width="50" height="34"/>
  <text class="fig-text" x="177" y="99" text-anchor="middle">HTH</text>
  <rect class="tosses-on" x="202" y="78" width="50" height="34"/>
  <text class="fig-text" x="227" y="99" text-anchor="middle">THH</text>
  <text class="fig-note" x="36" y="133" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="133" text-anchor="middle">3/8</text>
  <rect class="tosses-cell" x="52" y="112" width="50" height="34"/>
  <text class="fig-note" x="77" y="133" text-anchor="middle">0</text>
  <rect class="tosses-cell" x="102" y="112" width="50" height="34"/>
  <text class="fig-note" x="127" y="133" text-anchor="middle">0</text>
  <rect class="tosses-on" x="152" y="112" width="50" height="34"/>
  <text class="fig-text" x="177" y="133" text-anchor="middle">HTT</text>
  <rect class="tosses-on" x="202" y="112" width="50" height="34"/>
  <text class="fig-text" x="227" y="126" text-anchor="middle">THT</text>
  <text class="fig-text" x="227" y="140" text-anchor="middle">TTH</text>
  <text class="fig-note" x="36" y="167" text-anchor="middle">3</text>
  <text class="fig-note" x="276" y="167" text-anchor="middle">1/8</text>
  <rect class="tosses-cell" x="52" y="146" width="50" height="34"/>
  <text class="fig-note" x="77" y="167" text-anchor="middle">0</text>
  <rect class="tosses-cell" x="102" y="146" width="50" height="34"/>
  <text class="fig-note" x="127" y="167" text-anchor="middle">0</text>
  <rect class="tosses-cell" x="152" y="146" width="50" height="34"/>
  <text class="fig-note" x="177" y="167" text-anchor="middle">0</text>
  <rect class="tosses-on" x="202" y="146" width="50" height="34"/>
  <text class="fig-text" x="227" y="167" text-anchor="middle">TTT</text>
  <text class="fig-note" x="8" y="198">sum</text>
</svg>
```
