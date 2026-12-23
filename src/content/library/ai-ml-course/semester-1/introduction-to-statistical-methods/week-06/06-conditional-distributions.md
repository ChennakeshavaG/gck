---
title: "Conditional distributions: one variable given the other"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The probabilities of one variable when the other is already known, for discrete and continuous cases."
---

A [joint table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) tells you how often two values occur together. A [marginal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) tells you about one variable alone. But often one of the two is already known, and you want the other. A patient has a fever: is it flu? You need the probabilities of one variable, among the outcomes where the other has the known value.

## A patient with a fever

Let $D$ stand for disease (flu or no flu) and $S$ for symptom (fever or no fever). One patient is picked at random. Here is the joint probability table, with the symptom along the top:

| $D$ | fever | no fever |
| --- | --- | --- |
| flu | .30 | .10 |
| no flu | .10 | .50 |

The total is 1. The symptom can be seen: it is the **observed variable**. The disease is what you want to find: it is the **target variable**. These words appear in machine learning too, where the features are observed and the class is the target.

Before the next paragraph, try this yourself: the patient has a fever. Which cells in the table still count, and what do they add to?

Only the fever column matters now. Its two cells are 0.30 (flu) and 0.10 (no flu). Their sum is the marginal probability of a fever:

$$
\begin{aligned}
P(S = \text{fever})
  &= 0.30 + 0.10 \\
  &= 0.40
\end{aligned}
$$

Those two cells add to 0.40, not 1. To get a proper distribution, divide both by 0.40:

$$
\begin{aligned}
P(\text{flu} \mid \text{fever})
  &= \frac{0.30}{0.40} = 0.75 \\
P(\text{no flu} \mid \text{fever})
  &= \frac{0.10}{0.40} = 0.25
\end{aligned}
$$

Check: $0.75 + 0.25 = 1$. The second value also follows from $1 - 0.75$.

```figure
lift
The fever column taken from the table, its two numbers as a bar of length 0.40, and the same bar stretched to length 1 where they become 0.75 and 0.25.
```

Before the news, the probability of flu was $P(\text{flu}) = 0.30 + 0.10 = 0.40$. With a fever, it rises to 0.75. A fever makes flu more likely.

The numbers 0.30 and 0.75 answer different questions. 0.30 is the share of all patients who have both flu and a fever. 0.75 is the share of patients with a fever who have flu.

## The rule: joint over marginal

For events, [conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) is $P(A \mid B) = P(A \cap B) / P(B)$, and it needs $P(B) > 0$. The condition becomes the new whole. Take $X = x$ as $A$ and $Y = y$ as $B$, and you get the **conditional distribution** of $X$ given $Y = y$, for discrete $X$ and $Y$:

$$
f(x \mid y) = \frac{f(x, y)}{h(y)}
$$

This is defined only for a $y$ where $h(y) > 0$. Here $h$ is the marginal of $Y$, and $f(x \mid y)$ means $P(X = x \mid Y = y)$.

The other way round, only where $g(x) > 0$ (with $g$ the marginal of $X$):

$$
f(y \mid x) = \frac{f(x, y)}{g(x)}
$$

The numerator is always the joint, the same cell in both formulas. The denominator is the marginal of the variable **after** the bar.

On a table, this means: keep one row or one column, and divide it by its sum, as with a [table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/). One conditional distribution exists for every value of $y$ with $h(y) > 0$, and in each one $y$ is fixed while $x$ varies. If you think in SQL, it is like `WHERE symptom = 'fever'` and then looking at the shares of the rows that remain.

### It is a distribution

For a fixed $y$, the values $f(x \mid y)$ are never negative (a non-negative number over a positive one), and they add to 1:

$$
\sum_x \frac{f(x, y)}{h(y)}
  = \frac{h(y)}{h(y)} = 1
$$

That works because the cells of a column add to $h(y)$, by the definition of a marginal. So the conditional distribution is a [pmf](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) like any other.

One thing to watch: adding over the wrong variable, $\sum_y f(x \mid y)$, need not give 1. Each column was divided by its own sum, so the results from different columns have no reason to add to anything particular.

### Age given education

Here is the [age and education table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/), with age $y$ along the top:

| $x$ | 30 | 45 | 70 |
| --- | --- | --- | --- |
| 0 none | .01 | .02 | .05 |
| 1 primary | .03 | .06 | .10 |
| 2 secondary | .18 | .21 | .15 |
| 3 college | .07 | .08 | .04 |

You want the distribution of age among people with a college education, $f(y \mid 3)$. The condition is $x = 3$: the last row. Its sum is the marginal $g(3) = 0.07 + 0.08 + 0.04 = 0.19$. Divide each cell:

$$
\begin{aligned}
f(30 \mid 3)
  &= \tfrac{.07}{.19} \approx 0.3684 \\
f(45 \mid 3)
  &= \tfrac{.08}{.19} \approx 0.4211 \\
f(70 \mid 3)
  &= \tfrac{.04}{.19} \approx 0.2105
\end{aligned}
$$

These add to 1. Among everyone the age distribution is roughly .29, .37, .34. Among college graduates a smaller share is aged 70, and larger shares are aged 30 and 45.

### Which way round

Is $P(X = 3 \mid Y = 30)$ the same as $P(Y = 30 \mid X = 3)$?

No. The same cell, 0.07, sits on top of both fractions, but the denominators differ. College among those aged 30: $\frac{.07}{.29} \approx 0.241$. Aged 30 among college graduates: $\frac{.07}{.19} \approx 0.368$. They are equal only when the two marginals are equal, or when the cell is 0. In the flu table, $P(\text{fever} \mid \text{flu}) = \frac{.30}{.40} = 0.75$ happens to equal $P(\text{flu} \mid \text{fever})$, but only because $P(\text{flu})$ and $P(\text{fever})$ are both 0.40.

### Back to the joint, and Bayes

Multiply up: $f(x, y) = f(x \mid y)\,h(y)$, where $h(y) > 0$. A conditional distribution for every $y$ with $h(y) > 0$, together with the marginal of $Y$, is enough to rebuild the whole joint. The two marginals alone are not enough, as the [post on joint and marginal distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) showed.

Put that product on top of the other conditional's fraction and you get [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/), for $g(x) > 0$ and $h(y) > 0$:

$$
f(y \mid x)
  = \frac{f(x \mid y)\,h(y)}{g(x)}
$$

Add both sides over $y$. The left side adds to 1, so the denominator $g(x)$ must equal the sum of the numerators. That gives the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/):

$$
g(x)
  = \sum_y f(x \mid y)\,h(y)
$$

summed over the $y$ with $h(y) > 0$. For densities the same formulas hold, with an integral in place of the sum.

## Independence, said again

$X$ and $Y$ are independent when, for every $x$ and every $y$ with $h(y) > 0$:

$$
f(x \mid y) = g(x)
$$

In words: the conditional equals the marginal, whatever the condition. Knowing $Y$ changes nothing about $X$. This is the same as $f(x, y) = g(x)\,h(y)$: divide both sides by $h(y)$ and you get the statement above. It works the other way too: $f(y \mid x) = h(y)$, for every $y$ and every $x$ with $g(x) > 0$.

Here are two tables from the [post on joint and marginal distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/). First, $y$ along the top:

| $x$ | 1 | 3 | 5 |
| --- | --- | --- | --- |
| 2 | .10 | .20 | .10 |
| 4 | .15 | .30 | .15 |

Divide each row by its sum. The row $x = 2$ sums to 0.40 and gives .25, .50, .25. The row $x = 4$ sums to 0.60 and gives .25, .50, .25. Both rows produce the same conditional distribution, and it matches the marginal of $Y$, which is .25, .50, .25. These variables are independent.

Now the [machines table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/), with $X$ from machine A and $Y$ from machine B counting defective items. Again $y$ along the top:

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 0 | .10 | .20 | .10 |
| 1 | .10 | .30 | .20 |

A quick check: $P(Y = 1 \mid X = 0) = \frac{.20}{.40} = 0.5$, and $P(Y = 1) = 0.5$. Does that mean they are independent?

```figure
alike
Each row of a table shown as a bar cut in proportion to the conditional probabilities. In the independent table the cuts line up. In the machines table the cuts shift from row to row. Dashed lines show where the marginal falls.
```

No. Row $x = 0$ gives .25, .50, .25. Row $x = 1$ gives $\frac{.10}{.60} \approx .17$, $.50$, $\frac{.20}{.60} \approx .33$. The marginal of $Y$ is .20, .50, .30. Only the middle value matches. For independence, **every** value must match. One agreement proves nothing.

When a third variable is involved, there is a different idea: $X$ and $Y$ may be [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) once $Z$ is known.

## Given a range: add first, divide after

The condition does not have to be a single value. It can be a range like $Y < 2$, and the rule for events still holds, for any condition whose probability is above 0:

$$
\begin{aligned}
&P(X \in A \mid Y \in B) \\
&\quad= \frac{P(X \in A,\, Y \in B)}
           {P(Y \in B)}
\end{aligned}
$$

Here $\in$ means "is in", and $A$ and $B$ are sets of values. The steps are:

1. Find the cells that satisfy the condition. Add them. That is the bottom.
2. Among those, find the cells that also satisfy the question. Add them. That is the top.
3. Divide.

Here is a table, with $x$ along the top:

| $y$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .05 | .25 | .05 | 0 |
| 1 | .05 | .15 | .05 | .05 |
| 2 | .10 | .15 | .10 | 0 |

You want $P(X < 2 \mid Y < 2)$ and $P(X < 2 \mid Y = 1)$.

For the first one, which cells go in the bottom, and which in the top?

```figure
range
Two rows of the table kept, summing to 0.65. Inside them, the four cells with x below 2 also meet the question and sum to 0.50. The grey cells count only in the 0.65. The third row is left out.
```

$Y < 2$ means rows 0 and 1. Their total is $0.35 + 0.30 = 0.65$. Among those, the cells with $X < 2$ (columns 0 and 1) add to $.05 + .25 + .05 + .15 = 0.50$.

$$
\begin{aligned}
P(X < 2 \mid Y < 2)
  &= \frac{0.50}{0.65} \\
  &= \frac{10}{13} \approx 0.769
\end{aligned}
$$

For the second:

$$
\begin{aligned}
P(X < 2 \mid Y = 1)
  &= \frac{.05 + .15}{.30} \\
  &= \frac{2}{3} \approx 0.667
\end{aligned}
$$

A common slip is averaging or adding the conditionals from the single rows. Row 0 gives $\frac{.30}{.35} = \frac{6}{7}$, and row 1 gives $\frac{2}{3}$. Their plain average is $\frac{16}{21} \approx 0.762$, which is not $\frac{10}{13}$. The rows have different sums, so they carry different weights. Add the cells first, then divide once.

Another slip: taking $P(X < 2 \mid Y < 2)$ as 0.50, the joint. That forgets to divide by the probability of the condition.

### Compromised servers

$X$ is the number of [compromised servers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) (0 to 3) and $Y$ is a severity score ($-1$ to 2). The joint pmf is $f(x, y) = \frac{x^2 + y + 1}{80}$ for those pairs, and 0 otherwise. You want $P(Y \ge 0 \mid X \ge 1)$.

It helps to write the cells multiplied by 80, with $y$ along the top:

| $x$ | -1 | 0 | 1 | 2 |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 2 | 3 |
| 1 | 1 | 2 | 3 | 4 |
| 2 | 4 | 5 | 6 | 7 |
| 3 | 9 | 10 | 11 | 12 |

Bottom ($X \ge 1$): rows 1, 2, and 3 add to $10 + 22 + 42 = 74$.

Top (also $Y \ge 0$): leave out the $y = -1$ column. $74 - (1 + 4 + 9) = 60$.

$$
\frac{60/80}{74/80}
  = \frac{60}{74}
  = \frac{30}{37} \approx 0.811
$$

The 80 cancels. The normalising constant is not needed for a conditional probability, as long as every cell carries the same one.

## When the condition is impossible

Here is a table with $y$ along the top. The cells were $k$, $2k$, or $3k$, with a total of $20k = 1$, so $k = 0.05$:

| $x$ | -1 | -2 | 3 |
| --- | --- | --- | --- |
| 0 | .05 | .10 | .10 |
| 1 | .10 | .05 | .05 |
| 2 | .05 | .10 | .05 |
| 3 | .15 | .15 | .05 |

You want $P(X < 2,\, Y < -3)$, then $P(X < 2 \mid Y < -3)$, then $P(X < 2 \mid Y < 3)$.

$Y$ takes only the values $-2$, $-1$, and 3. It is never below $-3$, so $P(Y < -3) = 0$.

The first is 0. That is a joint probability of something that cannot happen, and 0 is a perfectly fine answer.

The second is $\frac{0}{0}$, which is **undefined**. It is not 0. There are no outcomes to take a share of. The right answer is to say it is undefined, and explain why. Always check the denominator first, before doing any other work.

The third is straightforward. $P(Y < 3) = 0.35 + 0.40 = 0.75$. The cells that also have $X < 2$ add to $.05 + .10 + .10 + .05 = 0.30$.

$$
\frac{0.30}{0.75} = 0.40
$$

## Two continuous variables

The same rule works with [densities](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/), where $h(y) > 0$:

$$
f(x \mid y) = \frac{f(x, y)}{h(y)}
$$

This is the **conditional density** of $X$ given $Y = y$. And the other way: $f(y \mid x) = f(x, y) / g(x)$ where $g(x) > 0$.

For a fixed $y$, $f(x \mid y)$ is a [density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) in $x$: it is never negative, and its area is 1. Probability is the area under it:

$$
\begin{aligned}
&P(a < X < b \mid Y = y) \\
&\quad= \int_a^b f(x \mid y)\,dx
\end{aligned}
$$

Take the density $f(x, y) = \frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$, and 0 elsewhere (from the [previous post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/)). You want $f(x \mid y)$, then $P(X > 1 \mid Y = 0.1)$ and $P(X > 1 \mid Y = 0.5)$.

First, the marginal of $Y$. Integrate $x$ out:

$$
\begin{aligned}
h(y) &= \int_0^2 \frac{x + y}{3}\,dx \\
     &= \frac{2 + 2y}{3}
\end{aligned}
$$

for $0 < y < 1$. Now divide the joint by the marginal:

$$
\begin{aligned}
f(x \mid y) &= \frac{(x + y)/3}{(2 + 2y)/3} \\
&= \frac{x + y}{2(1 + y)}
\end{aligned}
$$

This holds for $0 < x < 2$, and is 0 for other $x$, with $y$ fixed anywhere in $(0, 1)$. State both ranges: the range of $x$ (where the density is nonzero) and the values of $y$ for which the formula is valid.

Along the line $y = 0.1$, the area under $f(x, 0.1)$ is $h(0.1) = \frac{2.2}{3} \approx 0.73$. What must be done to make it a density?

```figure
cut
The rectangle from above with stronger colour where the density is higher. A horizontal line at y = 0.1. Below it, the slice along that line with area 0.73. Below that, the same shape divided by 0.73, now with area 1.
```

Divide the slice by 0.73 so its area becomes 1. That is exactly what the formula does: it divides $f(x, y)$ by $h(y)$, rescaling the shape so it integrates to 1. The shape stays the same, but the curve sits a little taller.

Now integrate to get the probability for a general $y$:

$$
\begin{aligned}
&P(X > 1 \mid Y = y) \\
&\quad= \int_1^2
  \frac{x + y}{2(1 + y)}\,dx \\
&\quad= \frac{1.5 + y}{2(1 + y)}
\end{aligned}
$$

Plug in specific values. At $y = 0.1$: $\frac{1.6}{2.2} = \frac{8}{11} \approx 0.727$. At $y = 0.5$: $\frac{2}{3} \approx 0.667$. At $y = 0.9$: $\frac{2.4}{3.8} = \frac{12}{19} \approx 0.632$. The answer changes with $y$, so these two variables are not independent.

At $y = 0.5$, $h(0.5) = 1$, so dividing changes nothing there. The slice already has area 1. That is a coincidence of this particular $y$, not a general pattern.

The procedure for continuous conditionals: put the value of $y$ into $f(x \mid y)$, then integrate over $x$. Here $y$ is a number, not something being integrated.

### Dividing by a probability of 0?

You may wonder: for a continuous $Y$, the probability that $Y$ equals exactly 0.5 is [zero](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). So why is dividing by $h(0.5)$ allowed, when dividing by zero was not allowed for the impossible condition above?

The rule divides densities, not probabilities. $h(0.5) = 1$, which is well above 0. The intuition is this: think of $Y$ falling in a very thin band around 0.5. That band has a small probability, but it is above 0, so the ordinary rule for conditional probability of events works there. As the band shrinks, the answer it gives approaches the one from $f(x \mid y)$, as long as the densities have no jump at that point.

Where $h(y) = 0$, such as $y = 3$ for this density (which is zero outside $0 < y < 1$), the conditional density is undefined again.

### Given a range of a continuous variable

With the same density, suppose you want $P(X > 1 \mid Y < 0.5)$. The condition $Y < 0.5$ has probability above 0, so the rule for events applies: a double integral over a single integral.

The top is the probability that both conditions hold:

$$
\begin{aligned}
&\int_1^2 \int_0^{0.5}
  \frac{x + y}{3}\,dy\,dx \\
&\text{inner: }
  \tfrac{1}{3}(0.5x + 0.125) \\
&\text{outer: }
  \tfrac{1}{3}(0.75 + 0.125)
  = \tfrac{7}{24}
\end{aligned}
$$

The bottom is the probability of the condition alone:

$$
\begin{aligned}
&\int_0^{0.5} \frac{2 + 2y}{3}\,dy \\
&\quad= \tfrac{1}{3}(1 + 0.25)
  = \tfrac{5}{12}
\end{aligned}
$$

Divide:

$$
\frac{7/24}{5/12}
  = \frac{7}{10} = 0.7
$$

Which tool to use: for a single value of a continuous variable, use $f(x \mid y)$. For a range, use $\frac{P(\text{both})}{P(\text{condition})}$.

### Exponential, and a shortcut

Consider $f(x, y) = \frac{k}{2}e^{-(2x + 3y)}$ for $x > 0$ and $y > 0$, and 0 elsewhere. Find $k$, determine whether the variables are independent, and compute $P(0 < X < 1.5 \mid 0 < Y < 2)$.

The integrals factor. $\int_0^{\infty} e^{-2x}\,dx = \frac{1}{2}$ and $\int_0^{\infty} e^{-3y}\,dy = \frac{1}{3}$. The total is $\frac{k}{2} \times \frac{1}{2} \times \frac{1}{3} = \frac{k}{12} = 1$, so $k = 12$ and $f = 6e^{-(2x + 3y)}$.

Rewrite: $6e^{-(2x + 3y)} = 2e^{-2x} \times 3e^{-3y}$. The marginals are $g(x) = 2e^{-2x}$ for $x > 0$ and $h(y) = 3e^{-3y}$ for $y > 0$. Each is an [exponential density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). Their product equals $f$ everywhere, so $X$ and $Y$ are independent.

The long way:

$$
\begin{aligned}
&P(0 < X < 1.5 \mid 0 < Y < 2) \\
&= \frac{(1 - e^{-3})(1 - e^{-6})}
        {1 - e^{-6}} \\
&= 1 - e^{-3} \approx 0.9502
\end{aligned}
$$

The short way: because the variables are independent, the condition on $Y$ drops out. $P(0 < X < 1.5) = 1 - e^{-3} \approx 0.9502$, the same answer with less work.

For comparison, the joint probability:

$$
\begin{aligned}
&P(0 < X < 1.5,\, 0 < Y < 2) \\
&= (1 - e^{-3})(1 - e^{-6}) \\
&\approx 0.9479
\end{aligned}
$$

Close, but it answers a different question.

The shortcut applies only after independence has been shown, and only when the question involves $X$ alone while the condition involves $Y$ alone. The conditional density here is $f(x \mid y) = 2e^{-2x}$ for $x > 0$. No $y$ appears in the formula or in the range: that is the sign of independence.

### The range may depend on the condition

The density $f(x, y) = 8xy$ on $0 < y < x < 1$, 0 elsewhere (from the [previous post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/)), has marginal $g(x) = 4x^3$ on $(0, 1)$.

$$
f(y \mid x)
  = \frac{8xy}{4x^3}
  = \frac{2y}{x^2}
$$

This holds for $0 < y < x$ only, with $0 < x < 1$. Notice that knowing $x$ limits the range of $y$: the conditional density is nonzero only up to $y = x$, not up to 1.

$$
\begin{aligned}
&P(Y < 0.3 \mid X = 0.6) \\
&= \int_0^{0.3}
  \frac{2y}{0.36}\,dy \\
&= \frac{0.09}{0.36} = 0.25
\end{aligned}
$$

## Three variables

Suppose two features $x_1$ and $x_2$ and a class $y$ each take the value 0 or 1. There are 8 combinations:

| $x_1$ | $x_2$ | $y$ | $P$ |
| --- | --- | --- | --- |
| 0 | 0 | 0 | .15 |
| 0 | 0 | 1 | .25 |
| 0 | 1 | 0 | .05 |
| 0 | 1 | 1 | .08 |
| 1 | 0 | 0 | .10 |
| 1 | 0 | 1 | .02 |
| 1 | 1 | 0 | .20 |
| 1 | 1 | 1 | .15 |

The total is 1. The same rule applies: find the rows that fit the condition (the bottom), find those that also fit the question (the top), and divide. A variable named nowhere in the question or condition: add over both of its values.

**Both features observed, predict the class.** $P(y = 1 \mid x_1 = 1, x_2 = 0)$: the condition matches rows with $x_1 = 1$, $x_2 = 0$, which have probabilities .10 and .02, summing to 0.12. The top (also $y = 1$) is 0.02.

$$
\frac{0.02}{0.12}
  = \tfrac{1}{6} \approx 0.167
$$

This is what a classifier that gives probabilities does: given the observed features, find the probability of each class.

**One feature given another.** $P(x_1 = 0 \mid x_2 = 1)$: $y$ is not named, so include all four rows where $x_2 = 1$. They add to $.05 + .08 + .20 + .15 = 0.48$. The rows that also have $x_1 = 0$ contribute $.05 + .08 = 0.13$.

$$
\frac{0.13}{0.48} \approx 0.2708
$$

**Both features given the class.** The four rows with $y = 0$ add to 0.50. Divided by 0.50, the conditional distribution over $(x_1, x_2)$ pairs (0,0), (0,1), (1,0), (1,1) is .30, .10, .20, .40. These add to 1.

Given $y = 1$, the other four rows also sum to 0.50. The conditional distribution is .50, .16, .04, .30.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $f(x \mid y)$ | "f of x given y", conditional pmf or density of $X$ when $Y = y$; also written $f_{X \mid Y}(x \mid y)$ |
| $f(y \mid x)$ | "f of y given x" |
| $\mid$ | "given"; what stands after it is known |
| $f(x, y)$ | "f of x and y", the joint |
| $g(x)$ | "g of x", the marginal of $X$; also $f_X(x)$ |
| $h(y)$ | "h of y", the marginal of $Y$; also $f_Y(y)$ |
| $\in$ | "is in" |

## What to remember

- Conditional = joint divided by the marginal of the variable after the bar.
- On a table: keep the row or column, divide by its sum. The result adds to 1.
- For a range: add the cells first, divide once.
- If the probability of the condition is 0, the conditional is undefined, not 0. But a single value of a continuous variable is fine wherever $h(y) > 0$.
- Independent means every conditional equals the marginal. One match proves nothing.

## Test yourself

**1.** With $y$ along the top, find $P(X = 1 \mid Y = 2)$ and $P(Y = 1 \mid X = 1)$.

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | .11 | .09 | .01 | .07 |
| 1 | .09 | .11 | .06 | .01 |
| 2 | .01 | .06 | .11 | .04 |
| 3 | .07 | .01 | .04 | .11 |

**2.** With $x$ along the top, find $P(Y = 2 \mid X < 2)$.

| $y$ | 1 | 2 |
| --- | --- | --- |
| 1 | .15 | .15 |
| 2 | .20 | .20 |
| 3 | .05 | .10 |
| 4 | .05 | .10 |

**3.** From the table with $x = 2, 4$ and $y = 1, 3, 5$ earlier in this post, find $P(Y = 3 \mid X = 4)$. Which number could have been read off without dividing, and why?

**4.** $X$ and $Y$ are independent. $X$ takes $-1, 0, 1, 2$ with probabilities .25, .15, .35, .25. $Y$ takes $0, 1, 2, 3$ with probabilities .1, .2, .3, .4. Find $P(X < 1 \mid Y < 2)$ both ways.

**5.** For $f(x, y) = \frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$, and 0 elsewhere, find $f(y \mid x)$, then $P(Y > 0.5 \mid X = 1)$.

**6.** Find the error: "$Y$ is never above 5, so $P(X = 1 \mid Y > 5) = 0$."

**7.** Which fits: joint, marginal, or conditional? (a) The share of all patients who have both flu and a fever. (b) The share of fever patients who have flu. (c) The share of patients with a fever.

**8.** From memory: draw the flu table, mark what is kept for $P(\text{fever} \mid \text{no flu})$, and find it.

**9.** For $f(x, y) = e^{-(x + y)}$ on $x > 0$, $y > 0$, and 0 elsewhere, find $P(X < 2 \mid Y < 5)$.

> **Answers.**
>
> **1.** Column $y = 2$ adds to .22: $\frac{.06}{.22} \approx 0.2727$. Row $x = 1$ adds to .27: $\frac{.11}{.27} \approx 0.4074$.
>
> **2.** $X < 2$ means $X = 1$, the first column. Its sum is .45. $\frac{.20}{.45} = \frac{4}{9} \approx 0.444$.
>
> **3.** $\frac{.30}{.60} = 0.5$. The marginal $P(Y = 3) = 0.5$, so you could read it off without dividing, because the two variables are independent and the conditional equals the marginal.
>
> **4.** Long way: the joint probability of $X < 1$ and $Y < 2$ is $P(X < 1) \times P(Y < 2)$, which is $0.40 \times 0.30 = 0.12$. Divide by $P(Y < 2) = 0.30$: $\frac{0.12}{0.30} = 0.4$. Short way: independence, so the condition on $Y$ drops out. $P(X < 1) = 0.25 + 0.15 = 0.4$.
>
> **5.** $g(x) = \frac{2x + 1}{6}$ on $(0, 2)$. $f(y \mid x) = \frac{2(x + y)}{2x + 1}$ for $0 < y < 1$. At $x = 1$: $\frac{2(1 + y)}{3}$. Integrate from 0.5 to 1: $\frac{2}{3}(0.5 + 0.375) = \frac{7}{12} \approx 0.583$.
>
> **6.** The condition $Y > 5$ has probability 0, so $P(X = 1 \mid Y > 5)$ is undefined, not 0. The joint $P(X = 1, Y > 5)$ is 0.
>
> **7.** (a) Joint. (b) Conditional. (c) Marginal.
>
> **8.** The "no flu" row: .10 and .50, sum .60. $\frac{.10}{.60} = \frac{1}{6} \approx 0.167$.
>
> **9.** $e^{-(x + y)} = e^{-x} \times e^{-y}$, the product of the two marginals, so $X$ and $Y$ are independent and the condition drops out: $P(X < 2) = 1 - e^{-2} \approx 0.8647$.

## Figures

```html figure=lift
<svg viewBox="0 0 300 246" role="img" aria-label="The table of flu and fever with its fever column filled: 0.30 and 0.10. Below, the two numbers as one bar of length 0.40, and the same bar stretched to length 1, where they become 0.75 and 0.25.">
  <style>.lift-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .lift-grey { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); } .lift-frame { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="135" y="16" text-anchor="middle">fever</text>
  <text class="fig-note" x="195" y="16" text-anchor="middle">no fever</text>
  <text class="fig-note" x="8" y="43">flu</text>
  <text class="fig-note" x="8" y="73">no flu</text>
  <rect class="lift-on" x="105" y="24" width="60" height="30"/>
  <text class="fig-text" x="135" y="43" text-anchor="middle">0.30</text>
  <rect class="lift-frame" x="165" y="24" width="60" height="30"/>
  <text class="fig-note" x="195" y="43" text-anchor="middle">0.10</text>
  <rect class="lift-grey" x="105" y="54" width="60" height="30"/>
  <text class="fig-text" x="135" y="73" text-anchor="middle">0.10</text>
  <rect class="lift-frame" x="165" y="54" width="60" height="30"/>
  <text class="fig-note" x="195" y="73" text-anchor="middle">0.50</text>
  <line class="fig-line" x1="135" y1="88" x2="135" y2="104"/>
  <path class="fig-arrowhead" d="M135 110 L131 103 L139 103 Z"/>
  <rect class="lift-on" x="92" y="118" width="60" height="30"/>
  <rect class="lift-grey" x="152" y="118" width="20" height="30"/>
  <text class="fig-text" x="122" y="137" text-anchor="middle">0.30</text>
  <text class="fig-text" x="162" y="163" text-anchor="middle">0.10</text>
  <text class="fig-note" x="8" y="130">fever</text>
  <text class="fig-note" x="8" y="144">total 0.40</text>
  <rect class="lift-on" x="92" y="192" width="150" height="30"/>
  <rect class="lift-grey" x="242" y="192" width="50" height="30"/>
  <text class="fig-text" x="167" y="211" text-anchor="middle">0.75</text>
  <text class="fig-text" x="267" y="211" text-anchor="middle">0.25</text>
  <text class="fig-note" x="8" y="204">divided</text>
  <text class="fig-note" x="8" y="218">total 1</text>
  <text class="fig-note" x="167" y="237" text-anchor="middle">flu</text>
  <text class="fig-note" x="267" y="237" text-anchor="middle">no flu</text>
  <line class="fig-line" x1="132" y1="154" x2="132" y2="180"/>
  <path class="fig-arrowhead" d="M132 186 L128 179 L136 179 Z"/>
</svg>
```

```html figure=range
<svg viewBox="0 0 300 162" role="img" aria-label="A 3 by 4 joint table. The rows y = 0 and y = 1 are kept and sum to 0.65. Inside them the cells with x = 0 or x = 1 are in the accent colour and sum to 0.50; the other kept cells are grey. The row y = 2 is left out.">
  <style>.range-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .range-grey { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); } .range-frame { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="30">y</text>
  <text class="fig-note" x="57" y="30" text-anchor="middle">x = 0</text>
  <text class="fig-note" x="103" y="30" text-anchor="middle">1</text>
  <text class="fig-note" x="149" y="30" text-anchor="middle">2</text>
  <text class="fig-note" x="195" y="30" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="59">0</text>
  <rect class="range-on" x="34" y="40" width="46" height="30"/>
  <text class="fig-text" x="57" y="59" text-anchor="middle">.05</text>
  <rect class="range-on" x="80" y="40" width="46" height="30"/>
  <text class="fig-text" x="103" y="59" text-anchor="middle">.25</text>
  <rect class="range-grey" x="126" y="40" width="46" height="30"/>
  <text class="fig-text" x="149" y="59" text-anchor="middle">.05</text>
  <rect class="range-grey" x="172" y="40" width="46" height="30"/>
  <text class="fig-text" x="195" y="59" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="89">1</text>
  <rect class="range-on" x="34" y="70" width="46" height="30"/>
  <text class="fig-text" x="57" y="89" text-anchor="middle">.05</text>
  <rect class="range-on" x="80" y="70" width="46" height="30"/>
  <text class="fig-text" x="103" y="89" text-anchor="middle">.15</text>
  <rect class="range-grey" x="126" y="70" width="46" height="30"/>
  <text class="fig-text" x="149" y="89" text-anchor="middle">.05</text>
  <rect class="range-grey" x="172" y="70" width="46" height="30"/>
  <text class="fig-text" x="195" y="89" text-anchor="middle">.05</text>
  <text class="fig-note" x="8" y="119">2</text>
  <rect class="range-frame" x="34" y="100" width="46" height="30"/>
  <text class="fig-note" x="57" y="119" text-anchor="middle">.10</text>
  <rect class="range-frame" x="80" y="100" width="46" height="30"/>
  <text class="fig-note" x="103" y="119" text-anchor="middle">.15</text>
  <rect class="range-frame" x="126" y="100" width="46" height="30"/>
  <text class="fig-note" x="149" y="119" text-anchor="middle">.10</text>
  <rect class="range-frame" x="172" y="100" width="46" height="30"/>
  <text class="fig-note" x="195" y="119" text-anchor="middle">0</text>
  <line class="fig-line" x1="230" y1="42" x2="230" y2="98"/>
  <line class="fig-line" x1="226" y1="42" x2="234" y2="42"/>
  <line class="fig-line" x1="226" y1="98" x2="234" y2="98"/>
  <text class="fig-note" x="240" y="66">sum</text>
  <text class="fig-text" x="240" y="81">0.65</text>
  <text class="fig-note" x="240" y="119">left out</text>
  <text class="fig-text" x="34" y="152">x below 2: sum 0.50</text>
</svg>
```

```html figure=alike
<svg viewBox="0 0 300 288" role="img" aria-label="Two sets of bars, each bar cut into the probabilities of the three y values. In the independent table every row is cut at the same places, 0.25, 0.50, 0.25. In the machines table the row x = 0 is cut 0.25, 0.50, 0.25 and the row x = 1 is cut 0.17, 0.50, 0.33.">
  <style>.alike-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .alike-frame { fill: none; stroke: var(--muted); } .alike-guide { fill: none; stroke: var(--fg); stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="16">independent: cuts line up</text>
  <text class="fig-note" x="8" y="56">x = 2</text>
  <rect class="alike-on" x="70" y="40" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="97.5" y="56" text-anchor="middle">.25</text>
  <rect class="alike-frame" x="125" y="40" width="110" height="24" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="180" y="56" text-anchor="middle">.50</text>
  <rect class="alike-frame" x="235" y="40" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="262.5" y="56" text-anchor="middle">.25</text>
  <text class="fig-note" x="8" y="86">x = 4</text>
  <rect class="alike-on" x="70" y="70" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="97.5" y="86" text-anchor="middle">.25</text>
  <rect class="alike-frame" x="125" y="70" width="110" height="24" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="180" y="86" text-anchor="middle">.50</text>
  <rect class="alike-frame" x="235" y="70" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="262.5" y="86" text-anchor="middle">.25</text>
  <text class="fig-note" x="8" y="122">all</text>
  <rect class="alike-on" x="70" y="106" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="97.5" y="122" text-anchor="middle">.25</text>
  <rect class="alike-frame" x="125" y="106" width="110" height="24" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="180" y="122" text-anchor="middle">.50</text>
  <rect class="alike-frame" x="235" y="106" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="262.5" y="122" text-anchor="middle">.25</text>
  <line class="alike-guide" x1="125" y1="36" x2="125" y2="134"/>
  <line class="alike-guide" x1="235" y1="36" x2="235" y2="134"/>
  <text class="fig-text" x="8" y="162">dependent: cuts move</text>
  <text class="fig-note" x="8" y="202">x = 0</text>
  <rect class="alike-on" x="70" y="186" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="97.5" y="202" text-anchor="middle">.25</text>
  <rect class="alike-frame" x="125" y="186" width="110" height="24" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="180" y="202" text-anchor="middle">.50</text>
  <rect class="alike-frame" x="235" y="186" width="55" height="24" data-value="0.2500" data-dim="w"/>
  <text class="fig-text" x="262.5" y="202" text-anchor="middle">.25</text>
  <text class="fig-note" x="8" y="232">x = 1</text>
  <rect class="alike-on" x="70" y="216" width="36.67" height="24" data-value="0.1667" data-dim="w"/>
  <text class="fig-text" x="88.33" y="232" text-anchor="middle">.17</text>
  <rect class="alike-frame" x="106.67" y="216" width="110" height="24" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="161.67" y="232" text-anchor="middle">.50</text>
  <rect class="alike-frame" x="216.67" y="216" width="73.33" height="24" data-value="0.3333" data-dim="w"/>
  <text class="fig-text" x="253.33" y="232" text-anchor="middle">.33</text>
  <text class="fig-note" x="8" y="268">all</text>
  <rect class="alike-on" x="70" y="252" width="44" height="24" data-value="0.2000" data-dim="w"/>
  <text class="fig-text" x="92" y="268" text-anchor="middle">.20</text>
  <rect class="alike-frame" x="114" y="252" width="110" height="24" data-value="0.5000" data-dim="w"/>
  <text class="fig-text" x="169" y="268" text-anchor="middle">.50</text>
  <rect class="alike-frame" x="224" y="252" width="66" height="24" data-value="0.3000" data-dim="w"/>
  <text class="fig-text" x="257" y="268" text-anchor="middle">.30</text>
  <line class="alike-guide" x1="114" y1="182" x2="114" y2="280"/>
  <line class="alike-guide" x1="224" y1="182" x2="224" y2="280"/>
</svg>
```

```html figure=cut
<svg viewBox="0 0 300 404" role="img" aria-label="The rectangle x from 0 to 2, y from 0 to 1, in stronger colour where the density (x + y)/3 is higher, with a level line at y = 0.1. Below it, the density along that line, a rising edge with area 0.73. Below that, the same shape divided by 0.73, a little taller, with area 1.">
  <style>.cut-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .cut-cell { fill: var(--accent); } .cut-frame { fill: none; stroke: var(--muted); } .cut-curve { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="44" y="16">f(x, y) from above</text>
  <rect class="cut-cell" x="44" y="114" width="22" height="22" fill-opacity="0.053"/>
  <rect class="cut-cell" x="44" y="92" width="22" height="22" fill-opacity="0.107"/>
  <rect class="cut-cell" x="44" y="70" width="22" height="22" fill-opacity="0.160"/>
  <rect class="cut-cell" x="44" y="48" width="22" height="22" fill-opacity="0.213"/>
  <rect class="cut-cell" x="44" y="26" width="22" height="22" fill-opacity="0.267"/>
  <rect class="cut-cell" x="66" y="114" width="22" height="22" fill-opacity="0.107"/>
  <rect class="cut-cell" x="66" y="92" width="22" height="22" fill-opacity="0.160"/>
  <rect class="cut-cell" x="66" y="70" width="22" height="22" fill-opacity="0.213"/>
  <rect class="cut-cell" x="66" y="48" width="22" height="22" fill-opacity="0.267"/>
  <rect class="cut-cell" x="66" y="26" width="22" height="22" fill-opacity="0.320"/>
  <rect class="cut-cell" x="88" y="114" width="22" height="22" fill-opacity="0.160"/>
  <rect class="cut-cell" x="88" y="92" width="22" height="22" fill-opacity="0.213"/>
  <rect class="cut-cell" x="88" y="70" width="22" height="22" fill-opacity="0.267"/>
  <rect class="cut-cell" x="88" y="48" width="22" height="22" fill-opacity="0.320"/>
  <rect class="cut-cell" x="88" y="26" width="22" height="22" fill-opacity="0.373"/>
  <rect class="cut-cell" x="110" y="114" width="22" height="22" fill-opacity="0.213"/>
  <rect class="cut-cell" x="110" y="92" width="22" height="22" fill-opacity="0.267"/>
  <rect class="cut-cell" x="110" y="70" width="22" height="22" fill-opacity="0.320"/>
  <rect class="cut-cell" x="110" y="48" width="22" height="22" fill-opacity="0.373"/>
  <rect class="cut-cell" x="110" y="26" width="22" height="22" fill-opacity="0.427"/>
  <rect class="cut-cell" x="132" y="114" width="22" height="22" fill-opacity="0.267"/>
  <rect class="cut-cell" x="132" y="92" width="22" height="22" fill-opacity="0.320"/>
  <rect class="cut-cell" x="132" y="70" width="22" height="22" fill-opacity="0.373"/>
  <rect class="cut-cell" x="132" y="48" width="22" height="22" fill-opacity="0.427"/>
  <rect class="cut-cell" x="132" y="26" width="22" height="22" fill-opacity="0.480"/>
  <rect class="cut-cell" x="154" y="114" width="22" height="22" fill-opacity="0.320"/>
  <rect class="cut-cell" x="154" y="92" width="22" height="22" fill-opacity="0.373"/>
  <rect class="cut-cell" x="154" y="70" width="22" height="22" fill-opacity="0.427"/>
  <rect class="cut-cell" x="154" y="48" width="22" height="22" fill-opacity="0.480"/>
  <rect class="cut-cell" x="154" y="26" width="22" height="22" fill-opacity="0.533"/>
  <rect class="cut-cell" x="176" y="114" width="22" height="22" fill-opacity="0.373"/>
  <rect class="cut-cell" x="176" y="92" width="22" height="22" fill-opacity="0.427"/>
  <rect class="cut-cell" x="176" y="70" width="22" height="22" fill-opacity="0.480"/>
  <rect class="cut-cell" x="176" y="48" width="22" height="22" fill-opacity="0.533"/>
  <rect class="cut-cell" x="176" y="26" width="22" height="22" fill-opacity="0.587"/>
  <rect class="cut-cell" x="198" y="114" width="22" height="22" fill-opacity="0.427"/>
  <rect class="cut-cell" x="198" y="92" width="22" height="22" fill-opacity="0.480"/>
  <rect class="cut-cell" x="198" y="70" width="22" height="22" fill-opacity="0.533"/>
  <rect class="cut-cell" x="198" y="48" width="22" height="22" fill-opacity="0.587"/>
  <rect class="cut-cell" x="198" y="26" width="22" height="22" fill-opacity="0.640"/>
  <rect class="cut-cell" x="220" y="114" width="22" height="22" fill-opacity="0.480"/>
  <rect class="cut-cell" x="220" y="92" width="22" height="22" fill-opacity="0.533"/>
  <rect class="cut-cell" x="220" y="70" width="22" height="22" fill-opacity="0.587"/>
  <rect class="cut-cell" x="220" y="48" width="22" height="22" fill-opacity="0.640"/>
  <rect class="cut-cell" x="220" y="26" width="22" height="22" fill-opacity="0.693"/>
  <rect class="cut-cell" x="242" y="114" width="22" height="22" fill-opacity="0.533"/>
  <rect class="cut-cell" x="242" y="92" width="22" height="22" fill-opacity="0.587"/>
  <rect class="cut-cell" x="242" y="70" width="22" height="22" fill-opacity="0.640"/>
  <rect class="cut-cell" x="242" y="48" width="22" height="22" fill-opacity="0.693"/>
  <rect class="cut-cell" x="242" y="26" width="22" height="22" fill-opacity="0.747"/>
  <rect class="cut-frame" x="44" y="26" width="220" height="110"/>
  <line class="cut-curve" x1="44" y1="125" x2="264" y2="125"/>
  <text class="fig-note" x="36" y="30" text-anchor="end">1</text>
  <text class="fig-note" x="36" y="85" text-anchor="end">y</text>
  <text class="fig-note" x="36" y="129" text-anchor="end">0.1</text>
  <line class="fig-line" x1="154" y1="142" x2="154" y2="162"/>
  <path class="fig-arrowhead" d="M154 168 L150 161 L158 161 Z"/>
  <text class="fig-note" x="44" y="172">the slice</text>
  <path class="cut-on" d="M44 256 L44 253.67 L264 207 L264 256 Z"/>
  <line class="fig-line" x1="44" y1="256" x2="44" y2="182"/>
  <line class="fig-line" x1="44" y1="256" x2="268" y2="256"/>
  <line class="fig-line" x1="41" y1="186" x2="47" y2="186"/>
  <text class="fig-note" x="36" y="190" text-anchor="end">1</text>
  <text class="fig-note" x="36" y="260" text-anchor="end">0</text>
  <text class="fig-text" x="222.2" y="242" text-anchor="middle">area 0.73</text>
  <line class="fig-line" x1="209" y1="264" x2="209" y2="284"/>
  <path class="fig-arrowhead" d="M209 290 L205 283 L213 283 Z"/>
  <text class="fig-note" x="44" y="294">divided by 0.73</text>
  <path class="cut-on" d="M44 378 L44 374.82 L264 311.18 L264 378 Z"/>
  <line class="fig-line" x1="44" y1="378" x2="44" y2="304"/>
  <line class="fig-line" x1="44" y1="378" x2="268" y2="378"/>
  <line class="fig-line" x1="41" y1="308" x2="47" y2="308"/>
  <text class="fig-note" x="36" y="312" text-anchor="end">1</text>
  <text class="fig-note" x="36" y="382" text-anchor="end">0</text>
  <text class="fig-text" x="222.2" y="364" text-anchor="middle">area 1</text>
  <text class="fig-note" x="44" y="396" text-anchor="middle">0</text>
  <text class="fig-note" x="154" y="396" text-anchor="middle">1</text>
  <text class="fig-note" x="264" y="396" text-anchor="middle">2</text>
  <text class="fig-note" x="209" y="396" text-anchor="middle">x</text>
</svg>
```
