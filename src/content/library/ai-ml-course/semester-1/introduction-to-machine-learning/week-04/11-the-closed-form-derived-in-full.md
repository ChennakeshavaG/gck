---
title: "[Draft] The closed form solution, derived in full"
date: 2026-11-21
description: "Every line of algebra between the cost of a line and the formula for its best parameters, each with its reason and a check on five deliveries: once with sums and ordinary calculus, once with matrices, and why the point found is the lowest one."
---

Training a linear regression means finding the parameters $\theta$ with the lowest cost $J(\theta)$. [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) gives a formula that does this in one calculation, $\theta = (X^T X)^{-1} X^T y$, and derives it in a few lines. This page is the long version of that one. It has the same derivation with every line of algebra written out, the reason each line is allowed, and each step repeated on numbers small enough to check by hand. The steps between the main lines are added here from ordinary calculus and matrix algebra.

```figure
data
The five deliveries, and the line that the derivation has to arrive at.
```

The data is the five deliveries of that post: the distance in kilometres, $x$, and the time taken in minutes, $y$. Two lines are used all the way through. The best line is $\hat{y} = 1 + 2x$, so the derivation must end at $\theta_0 = 1$ and $\theta_1 = 2$. The trial line is $\hat{y} = 2 + x$, a line that is not the best one. Every formula for a slope of the cost is tested on the trial line, where the slopes are not zero and a mistake would show.

## What is being proved, and the plan

```figure
plan
The plan: from the cost to the best parameters in three moves, differentiate, set to zero, solve. Both routes make all three.
```

The cost of a line is half the average of its squared gaps ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)):

$$
J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

Here $n$ is the number of rows, $x^{(i)}$ and $y^{(i)}$ are the distance and the time of row $i$, and $h_\theta(x^{(i)}) = \theta_0 + \theta_1 x^{(i)}$ is the line's prediction for that row. The gap of row $i$ is the prediction minus the actual value, and it is written $u^{(i)}$ from here on. [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) calls the same quantity the error, with the same symbol:

$$
u^{(i)} = \theta_0 + \theta_1 x^{(i)} - y^{(i)}
$$

Two statements are proved.

1. The cost is lowest at $\theta = (X^T X)^{-1} X^T y$, where $X$ is the design matrix and $y$ the vector of actual values (both are described again where route two starts).
2. For one feature, that formula is the same as two plain formulas: the slope $\theta_1$ is the covariance of $x$ and $y$ divided by the variance of $x$, and the intercept is $\theta_0 = \bar{y} - \theta_1 \bar{x}$, where $\bar{x}$ and $\bar{y}$ are the means of the two columns.

The plan rests on one fact from [Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/): at the lowest point of a smooth curve the tangent is flat, so the slope is zero. The cost has one slope for each parameter, and at the lowest point all of them are zero. So the work is to write the cost, find its slope in each parameter, set each slope to zero, and solve the equations that result.

The plan is carried out twice. Route one uses sums and the calculus of one variable, for a line with two parameters. Route two uses matrices and covers any number of features. After that, one more argument shows that the point found is a minimum, since a slope of zero alone does not say so.

## Route one, with ordinary calculus and sums: one feature, two parameters

```figure
trial
The trial line, row by row. The two outlined sums are what the slopes of the cost are made of.
```

For one feature the cost, with the gap written in full, is

$$
J(\theta_0, \theta_1) = \frac{1}{2n} \sum_{i=1}^{n} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right)^2
$$

For the trial line the figure gives the squared gaps 1, 1, 4, 25 and 9, which add to 40, so $J = 40 / (2 \times 5) = 4$.

### Refresher: the sum sign

The sign $\sum$ means "add these up". $\sum_{i=1}^{n} a^{(i)}$ is $a^{(1)} + a^{(2)} + \ldots + a^{(n)}$: the letter $i$ takes each whole number from 1 to $n$ in turn, and the results are added. For the deliveries, $\sum_{i=1}^{5} x^{(i)} = 1 + 2 + 3 + 4 + 5 = 15$.

Three rules for sums are used below, named sum rules 1 to 3 to keep them apart from the derivative rules that follow. Each one rests on an ordinary law of arithmetic, so none of them changes a result: sum rule 1 on $c\,a + c\,b = c\,(a + b)$, sum rule 2 on adding numbers in any order, and sum rule 3 on what multiplying by $n$ means.

**Sum rule 1: a constant factor comes out of a sum.** Multiplying every term by $c$ and adding is the same as adding and then multiplying by $c$.

$$
\sum_{i=1}^{n} c\,a^{(i)} = c \sum_{i=1}^{n} a^{(i)}
$$

With $c = 2$ and the distances: $2 + 4 + 6 + 8 + 10 = 30$, and $2 \times 15 = 30$.

**Sum rule 2: a sum of sums splits.** Adding $a^{(i)} + b^{(i)}$ row by row is the same as adding all the $a$ and all the $b$ and then adding the two totals. The same holds with a minus sign.

$$
\sum_{i=1}^{n} \left( a^{(i)} + b^{(i)} \right) = \sum_{i=1}^{n} a^{(i)} + \sum_{i=1}^{n} b^{(i)}
$$

With the distances and the times: $5 + 5 + 10 + 15 + 15 = 50$, and $15 + 35 = 50$.

**Sum rule 3: a constant added $n$ times is $n$ times the constant.**

$$
\sum_{i=1}^{n} c = n\,c
$$

With $c = 7$ and five rows: $7 + 7 + 7 + 7 + 7 = 35 = 5 \times 7$.

A constant here is anything that is the same in every row: a plain number, or a parameter such as $\theta_0$.

### Refresher: the derivative of a square, and the chain rule

The derivative of a function is its slope: how fast the output changes when the input changes a little ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)). Five rules are needed, named derivative rules 1 to 5 below, and each can be checked from that meaning.

1. **A constant has derivative 0.** It does not change when the input changes.
2. **$c\,t$ has derivative $c$.** When $t$ grows by 1, $c\,t$ grows by $c$. For $5t$: from $t = 2$ to $t = 3$ it goes from 10 to 15.
3. **A constant factor stays in front.** $c\,f$ changes $c$ times as fast as $f$.
4. **The derivative of a sum is the sum of the derivatives.** The change of a total is the total of the changes of its parts.
5. **$t^2$ has derivative $2t$.** The reason is one line of algebra. Move $t$ by a small amount $h$:

$$
\begin{aligned}
(t + h)^2 - t^2 &= t^2 + 2th + h^2 - t^2 \\
&= 2th + h^2
\end{aligned}
$$

The change in the output, divided by the change $h$ in the input, is $2t + h$. As $h$ shrinks to nothing, that settles at $2t$. A check at $t = 3$: $3.01^2 = 9.0601$, a rise of 0.0601 over a run of 0.01, which is 6.01, close to $2 \times 3 = 6$.

The cost squares a gap, and the gap contains the parameters, so one more rule is needed. The **chain rule** covers a function inside a function: differentiate the outer one, differentiate the inner one, and multiply ([The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)). For a square whose inside $u$ depends on $t$:

$$
\frac{d}{dt}\, u^2 = 2u \, \frac{du}{dt}
$$

It is allowed because rates multiply. If $u$ changes 3 times as fast as $t$, and $u^2$ changes $2u$ times as fast as $u$, then $u^2$ changes $2u \times 3$ times as fast as $t$. For $u = 3t + 1$ at $t = 1$: $u = 4$ and the rule gives $2 \times 4 \times 3 = 24$. The check: at $t = 1.01$, $u = 4.03$ and $u^2 = 16.2409$, a rise of 0.2409 over a run of 0.01, which is 24.09.

The cost has two inputs, $\theta_0$ and $\theta_1$. A **partial derivative**, written with a curly $\partial$, is the slope along one input while the other is held fixed, and it is worked out like any derivative with the other input treated as a constant (the same post).

### The slope of the cost in $\theta_0$

**Step 1.** Derivative rule 3 keeps the constant $1/(2n)$ in front, and derivative rule 4 moves the derivative inside the sum, onto each row's squared gap:

$$
\frac{\partial J}{\partial \theta_0} = \frac{1}{2n} \sum_{i=1}^{n} \frac{\partial}{\partial \theta_0} \left( u^{(i)} \right)^2
$$

**Step 2.** The chain rule, with the gap $u^{(i)}$ as the inside:

$$
\frac{\partial}{\partial \theta_0} \left( u^{(i)} \right)^2 = 2\, u^{(i)}\, \frac{\partial u^{(i)}}{\partial \theta_0}
$$

**Step 3.** The derivative of the inside. The gap has three terms, and derivative rule 4 takes them one at a time:

$$
\begin{aligned}
\frac{\partial u^{(i)}}{\partial \theta_0} &= \frac{\partial}{\partial \theta_0} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) \\
&= 1 + 0 - 0 \\
&= 1
\end{aligned}
$$

The term $\theta_0$ is $1 \times \theta_0$, so derivative rule 2 gives 1. The term $\theta_1 x^{(i)}$ has no $\theta_0$ in it: $\theta_1$ is held fixed and $x^{(i)}$ is a number from the data, so it is a constant and derivative rule 1 gives 0. The term $y^{(i)}$ is also a number from the data.

**Step 4.** Put steps 2 and 3 into step 1:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_0} &= \frac{1}{2n} \sum_{i=1}^{n} 2\, u^{(i)} \times 1 \\
&= \frac{2}{2n} \sum_{i=1}^{n} u^{(i)} \\
&= \frac{1}{n} \sum_{i=1}^{n} u^{(i)}
\end{aligned}
$$

The second line takes the constant factor 2 out of the sum (sum rule 1). The third cancels it against the 2 of $2n$, which is the reason the cost is defined with a half.

So the slope of the cost in the intercept is the average of the gaps.

### The slope of the cost in $\theta_1$

Steps 1 and 2 are the same with $\theta_1$ in place of $\theta_0$. Step 3 changes, because a different term of the gap now holds the parameter:

$$
\begin{aligned}
\frac{\partial u^{(i)}}{\partial \theta_1} &= \frac{\partial}{\partial \theta_1} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) \\
&= 0 + x^{(i)} - 0 \\
&= x^{(i)}
\end{aligned}
$$

Now $\theta_0$ is the constant, and $\theta_1 x^{(i)}$ is a constant $x^{(i)}$ times $\theta_1$, so derivative rule 2 gives $x^{(i)}$. Step 4 then reads:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_1} &= \frac{1}{2n} \sum_{i=1}^{n} 2\, u^{(i)}\, x^{(i)} \\
&= \frac{1}{n} \sum_{i=1}^{n} u^{(i)}\, x^{(i)}
\end{aligned}
$$

The slope of the cost in the line's slope is the average of each gap times its row's distance. A row far along the $x$ axis is moved more by a change in $\theta_1$, so its gap counts for more.

### The same steps on numbers

One row first. The fourth delivery is 4 km in 11 minutes, and the trial line predicts $2 + 4 = 6$, so its gap is $-5$ and its squared gap is 25. Steps 2 and 3 say the squared gap changes with $\theta_1$ at the rate $2 \times (-5) \times 4 = -40$. The check: with $\theta_1 = 1.01$ the prediction is 6.04, the gap $-4.96$ and its square 24.6016, a fall of 0.3984 over a run of 0.01, which is $-39.84$.

Then all five rows. The outlined sums of the figure are $\sum u^{(i)} = -10$ and $\sum u^{(i)} x^{(i)} = -40$, so

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_0} &= \frac{-10}{5} = -2 \\
\frac{\partial J}{\partial \theta_1} &= \frac{-40}{5} = -8
\end{aligned}
$$

Both can be checked without any calculus, by moving one parameter a little and computing the cost again from its definition:

- The trial line $2 + x$ has a cost of 4.
- The line $2.01 + x$ has a cost of 3.98005, a change of $-0.01995$.
- The line $2 + 1.01x$ has a cost of 3.92055, a change of $-0.07945$.

Each change in the cost, divided by the step of 0.01, is the measured slope: $-1.995$ for the intercept and $-7.945$ for the line's slope. They are close to $-2$ and $-8$, and they get closer as the step shrinks. Both slopes are negative, so raising either parameter of the trial line lowers its cost.

## The two equations that come out (the normal equations), solved by hand

```figure
sums
The four sums that the two equations are built from.
```

At the lowest point both slopes are zero. Each condition is turned into an equation in $\theta_0$ and $\theta_1$ by taking the sum apart.

**The first equation**, from $\partial J / \partial \theta_0 = 0$:

$$
\begin{aligned}
\frac{1}{n} \sum_{i=1}^{n} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) &= 0 \\
\sum_{i=1}^{n} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) &= 0 \\
\sum_{i=1}^{n} \theta_0 + \sum_{i=1}^{n} \theta_1 x^{(i)} - \sum_{i=1}^{n} y^{(i)} &= 0 \\
n\,\theta_0 + \theta_1 \sum_{i=1}^{n} x^{(i)} - \sum_{i=1}^{n} y^{(i)} &= 0 \\
n\,\theta_0 + \theta_1 \sum_{i=1}^{n} x^{(i)} &= \sum_{i=1}^{n} y^{(i)}
\end{aligned}
$$

1. Line 1 is the slope from the section above, with the gap written in full, set to zero.
2. Line 2 multiplies both sides by $n$. Doing the same thing to both sides keeps an equation true, and $0 \times n$ is still 0.
3. Line 3 splits the sum into three sums (sum rule 2).
4. Line 4 uses sum rules 3 and 1. $\theta_0$ is the same in every row, so adding it $n$ times gives $n\,\theta_0$. $\theta_1$ is a constant factor, so it comes out of its sum.
5. Line 5 adds $\sum y^{(i)}$ to both sides, which moves the data to the right and leaves the unknowns on the left.

**The second equation**, from $\partial J / \partial \theta_1 = 0$:

$$
\begin{aligned}
\frac{1}{n} \sum_{i=1}^{n} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) x^{(i)} &= 0 \\
\sum_{i=1}^{n} \left( \theta_0 x^{(i)} + \theta_1 x^{(i)} x^{(i)} - x^{(i)} y^{(i)} \right) &= 0 \\
\theta_0 \sum_{i=1}^{n} x^{(i)} + \theta_1 \sum_{i=1}^{n} x^{(i)} x^{(i)} - \sum_{i=1}^{n} x^{(i)} y^{(i)} &= 0 \\
\theta_0 \sum_{i=1}^{n} x^{(i)} + \theta_1 \sum_{i=1}^{n} x^{(i)} x^{(i)} &= \sum_{i=1}^{n} x^{(i)} y^{(i)}
\end{aligned}
$$

1. Line 1 is the second slope set to zero.
2. Line 2 multiplies both sides by $n$, and multiplies each of the three terms in the bracket by $x^{(i)}$ (the distributive law, $(a + b - c)\,x = ax + bx - cx$).
3. Line 3 splits the sum and takes the constants $\theta_0$ and $\theta_1$ out. This time $\theta_0$ is multiplied by $x^{(i)}$, which differs from row to row, so it comes out as a factor and no $n$ appears.
4. Line 4 adds $\sum x^{(i)} y^{(i)}$ to both sides.

These two are the **normal equations**. "Normal" is an old word in geometry for "at a right angle", and the name is explained where they come back in matrix form. They are two equations with two unknowns, and everything else in them is a sum over the data. With the four sums of the figure, and $n = 5$:

$$
\begin{aligned}
5\,\theta_0 + 15\,\theta_1 &= 35 \\
15\,\theta_0 + 55\,\theta_1 &= 125
\end{aligned}
$$

They are solved by removing one unknown. Multiplying the first equation by 3 makes its $\theta_0$ term equal to that of the second:

$$
\begin{aligned}
15\,\theta_0 + 45\,\theta_1 &= 105 \\
15\,\theta_0 + 55\,\theta_1 &= 125
\end{aligned}
$$

Subtracting the upper equation from the lower removes $\theta_0$. Subtracting equal amounts from both sides keeps the equation true:

$$
\begin{aligned}
(55 - 45)\,\theta_1 &= 125 - 105 \\
10\,\theta_1 &= 20 \\
\theta_1 &= 2
\end{aligned}
$$

Putting $\theta_1 = 2$ into the first equation:

$$
\begin{aligned}
5\,\theta_0 + 15 \times 2 &= 35 \\
5\,\theta_0 &= 5 \\
\theta_0 &= 1
\end{aligned}
$$

The line is $\hat{y} = 1 + 2x$. The second equation confirms it: $15 \times 1 + 55 \times 2 = 125$.

## The same result as formulas: slope as covariance over variance, intercept from the means

```figure
means
Top: each delivery compared with the two means. Bottom: the two sums that give the slope, 20 and 10.
```

Solving the two equations in symbols gives a formula for each parameter. The mean of a column is its total divided by the count ([Cleaning data and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)): $\bar{x} = \frac{1}{n} \sum x^{(i)}$ and $\bar{y} = \frac{1}{n} \sum y^{(i)}$, read "x bar" and "y bar". That post writes a mean as $\mu$; $\bar{x}$ and $\bar{y}$ are the same quantity, with the letter under the bar naming the column. Read the other way round, $\sum x^{(i)} = n\,\bar{x}$ and $\sum y^{(i)} = n\,\bar{y}$. For the deliveries $\bar{x} = 15 / 5 = 3$ and $\bar{y} = 35 / 5 = 7$. To keep the lines short, the sums below are written without their limits; each runs over the rows, $i = 1$ to $n$.

**The intercept.** Divide the first normal equation by $n$:

$$
\begin{aligned}
n\,\theta_0 + \theta_1 \sum x^{(i)} &= \sum y^{(i)} \\
\theta_0 + \theta_1 \frac{1}{n} \sum x^{(i)} &= \frac{1}{n} \sum y^{(i)} \\
\theta_0 + \theta_1 \bar{x} &= \bar{y} \\
\theta_0 &= \bar{y} - \theta_1 \bar{x}
\end{aligned}
$$

Line 2 divides both sides by $n$, line 3 names the two means, and line 4 subtracts $\theta_1 \bar{x}$ from both sides. Line 3 also says something about the best line: at $x = \bar{x}$ it predicts $\bar{y}$. The best line always passes through the point of the two means, here $(3, 7)$, which is why the lines through $(3, 7)$ were the ones worth comparing in [Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/).

**The slope.** Put that $\theta_0$ into the second normal equation:

$$
\begin{aligned}
\theta_0 \sum x^{(i)} + \theta_1 \sum x^{(i)} x^{(i)} &= \sum x^{(i)} y^{(i)} \\
(\bar{y} - \theta_1 \bar{x})\, n\,\bar{x} + \theta_1 \sum x^{(i)} x^{(i)} &= \sum x^{(i)} y^{(i)} \\
n\,\bar{x}\,\bar{y} - \theta_1\, n\,\bar{x}^2 + \theta_1 \sum x^{(i)} x^{(i)} &= \sum x^{(i)} y^{(i)} \\
\theta_1 \left( \sum x^{(i)} x^{(i)} - n\,\bar{x}^2 \right) &= \sum x^{(i)} y^{(i)} - n\,\bar{x}\,\bar{y} \\
\theta_1 &= \frac{\sum x^{(i)} y^{(i)} - n\,\bar{x}\,\bar{y}}{\sum x^{(i)} x^{(i)} - n\,\bar{x}^2}
\end{aligned}
$$

1. Line 2 replaces $\theta_0$ by $\bar{y} - \theta_1 \bar{x}$ and $\sum x^{(i)}$ by $n\,\bar{x}$.
2. Line 3 multiplies out the bracket.
3. Line 4 subtracts $n\,\bar{x}\,\bar{y}$ from both sides, then collects the two terms that hold $\theta_1$ and takes $\theta_1$ out as a common factor.
4. Line 5 divides both sides by the bracket. This is allowed only when the bracket is not zero, a condition that returns below.

On the deliveries:

$$
\begin{aligned}
\theta_1 &= \frac{125 - 5 \times 3 \times 7}{55 - 5 \times 9} = \frac{20}{10} = 2 \\
\theta_0 &= 7 - 2 \times 3 = 1
\end{aligned}
$$

**The same formula, written with distances from the means.** The top and the bottom of that fraction are each a sum of products of distances from the means. Multiply out the product for one row, then add over the rows:

$$
\begin{aligned}
&\sum (x^{(i)} - \bar{x})(y^{(i)} - \bar{y}) \\
&= \sum \left( x^{(i)} y^{(i)} - x^{(i)} \bar{y} - \bar{x}\, y^{(i)} + \bar{x}\,\bar{y} \right) \\
&= \sum x^{(i)} y^{(i)} - \bar{y} \sum x^{(i)} - \bar{x} \sum y^{(i)} + n\,\bar{x}\,\bar{y} \\
&= \sum x^{(i)} y^{(i)} - \bar{y}\, n\,\bar{x} - \bar{x}\, n\,\bar{y} + n\,\bar{x}\,\bar{y} \\
&= \sum x^{(i)} y^{(i)} - n\,\bar{x}\,\bar{y}
\end{aligned}
$$

1. Line 2 multiplies the two brackets: each term of the first times each term of the second, four products.
2. Line 3 splits the sum. The means are the same in every row, so they come out as factors, and the last term, a constant added $n$ times, becomes $n\,\bar{x}\,\bar{y}$.
3. Line 4 replaces $\sum x^{(i)}$ by $n\,\bar{x}$ and $\sum y^{(i)}$ by $n\,\bar{y}$.
4. Line 5 adds the three terms $-n\,\bar{x}\,\bar{y} - n\,\bar{x}\,\bar{y} + n\,\bar{x}\,\bar{y}$, which leaves one $-n\,\bar{x}\,\bar{y}$.

The result is the top of the fraction. The same steps with $x$ in place of $y$ give the bottom: $\sum (x^{(i)} - \bar{x})^2 = \sum x^{(i)} x^{(i)} - n\,\bar{x}^2$. So

$$
\theta_1 = \frac{\sum (x^{(i)} - \bar{x})(y^{(i)} - \bar{y})}{\sum (x^{(i)} - \bar{x})^2}
$$

The table in the figure works both sums out: the products add to 20 and the squares to 10, so $\theta_1 = 20 / 10 = 2$. The check on the identity itself: $125 - 5 \times 3 \times 7 = 20$ and $55 - 5 \times 9 = 10$.

Dividing the top and the bottom by $n$ changes nothing, and gives each a name. The **variance** of $x$ is the average squared distance of $x$ from its mean, the square of the standard deviation ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)); here it is $10 / 5 = 2$. The **covariance** of $x$ and $y$ is the average of the product of their distances from their means; here it is $20 / 5 = 4$. Many tools, such as numpy's `cov`, divide both by $n - 1$ instead, which gives 2.5 and 5 here. Both change by the same factor, so the slope is still $5 / 2.5 = 2$. A row adds a positive product when $x$ and $y$ are on the same side of their means, both above or both below, and a negative product when they are on opposite sides. So the covariance is positive when large $x$ tends to go with large $y$, negative when large $x$ goes with small $y$, and near zero when there is no such pattern. In the figure four deliveries are in the "both above" or "both below" corners and none in the other two.

$$
\theta_1 = \frac{\text{covariance of } x \text{ and } y}{\text{variance of } x} = \frac{4}{2} = 2
$$

The slope of the best line is how strongly $y$ moves with $x$, measured against how much $x$ itself varies.

## Route two, with matrices: writing every row's error at once

```figure
stack
The gap of every row from one matrix expression, for the trial line 2 + km.
```

Route one handled two parameters. With $d$ features there are $d + 1$ parameters and $d + 1$ equations, and writing them out one at a time does not scale. Matrices write them all at once. Three objects are needed, each explained in full in [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/):

- $X$, the design matrix, with one row per delivery, a first column of ones (the feature $x_0$ that multiplies $\theta_0$) and a column of distances. It is $5 \times 2$, and in general $n \times (d + 1)$.
- $\theta$, the column of parameters, $2 \times 1$, in general $(d + 1) \times 1$.
- $y$, the column of actual values, $5 \times 1$, in general $n \times 1$.

A matrix product works row by column: each entry of the result is a row of the left factor times a column of the right, multiplied pair by pair and added. Row $i$ of $X$ is $(1, x^{(i)})$, so row $i$ of $X\theta$ is $1 \times \theta_0 + x^{(i)} \times \theta_1$, the prediction for row $i$. Subtracting $y$ entry by entry gives the column of gaps, written $u$:

$$
u = X\theta - y
$$

The figure does this for the trial line, and its column of gaps is the gap row of the trial table: $-1, 1, -2, -5, -3$.

The cost needs the sum of the squared gaps. The **transpose** of a matrix, written with a raised $T$, turns its rows into columns, so the transpose of the column $u$ is the row $u^T$ with the same entries. A row times a column multiplies pair by pair and adds, so

$$
\begin{aligned}
u^T u &= u^{(1)} u^{(1)} + u^{(2)} u^{(2)} + \ldots + u^{(n)} u^{(n)} \\
&= \sum_{i=1}^{n} \left( u^{(i)} \right)^2
\end{aligned}
$$

For the trial line that is $1 + 1 + 4 + 25 + 9 = 40$. The cost is therefore

$$
J(\theta) = \frac{1}{2n} (X\theta - y)^T (X\theta - y)
$$

This is the cost of route one in other notation, with nothing added or dropped. To keep the constant out of the way, the sum of squared gaps is given its own name for the rest of the page:

$$
\begin{aligned}
S(\theta) &= (X\theta - y)^T (X\theta - y) \\
J(\theta) &= \frac{1}{2n}\, S(\theta)
\end{aligned}
$$

## Expanding $(X\theta - y)^T (X\theta - y)$ term by term

```figure
shapes
The four terms of the expansion as blocks, each with its rows at the left and its columns on top. In every product the columns of one block equal the rows of the next, and the result is one number.
```

The expansion needs two rules about transposes.

**The transpose of a sum is the sum of the transposes:** $(A + B)^T = A^T + B^T$, and the same with a minus sign. Adding entry by entry and then turning rows into columns gives the same grid as turning first and adding after.

**The transpose of a product is the product of the transposes in the opposite order:** $(AB)^T = B^T A^T$. A small case shows the rule and why the order has to turn round. Take $A$ with the rows $(1, 2)$ and $(3, 4)$ and $B$ the column $(5, 6)$, so that $AB$ has the entries $1 \times 5 + 2 \times 6 = 17$ and $3 \times 5 + 4 \times 6 = 39$:

$$
\begin{aligned}
AB &= \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \begin{bmatrix} 5 \\ 6 \end{bmatrix} = \begin{bmatrix} 17 \\ 39 \end{bmatrix} \\
(AB)^T &= \begin{bmatrix} 17 & 39 \end{bmatrix} \\
B^T A^T &= \begin{bmatrix} 5 & 6 \end{bmatrix} \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix} \\
&= \begin{bmatrix} 5 + 12 & 15 + 24 \end{bmatrix} \\
&= \begin{bmatrix} 17 & 39 \end{bmatrix}
\end{aligned}
$$

The other order, $A^T B^T$, would be a $2 \times 2$ matrix times a $1 \times 2$ row, and that product does not exist: the left factor has 2 columns and the right has 1 row.

The rule holds in general because both sides multiply the same pairs of numbers. Write entry $(i, j)$ for the entry in row $i$ and column $j$. Each line below is one step:

1. Entry $(i, j)$ of $(AB)^T$ is entry $(j, i)$ of $AB$, because the transpose turns rows into columns.
2. Entry $(j, i)$ of $AB$ is row $j$ of $A$ times column $i$ of $B$, by the row by column rule.
3. Entry $(i, j)$ of $B^T A^T$ is row $i$ of $B^T$ times column $j$ of $A^T$, by the same rule.
4. Row $i$ of $B^T$ is column $i$ of $B$, and column $j$ of $A^T$ is row $j$ of $A$.
5. So both entries multiply row $j$ of $A$ with column $i$ of $B$, pair by pair, and add. The order in which the two lists are written does not change the total, because $p\,q = q\,p$ for plain numbers.

Every entry agrees, so the two matrices are equal. On the example, entry $(1, 2)$ of $(AB)^T$ is entry $(2, 1)$ of $AB$: row 2 of $A$, $(3, 4)$, times column 1 of $B$, $(5, 6)$, which is $15 + 24 = 39$. Entry $(1, 2)$ of $B^T A^T$ is row 1 of $B^T$, $(5, 6)$, times column 2 of $A^T$, $(3, 4)$, which is $15 + 24 = 39$.

Now the expansion, one rule per line:

$$
\begin{aligned}
S(\theta) &= (X\theta - y)^T (X\theta - y) \\
&= \left( (X\theta)^T - y^T \right) (X\theta - y) \\
&= \left( \theta^T X^T - y^T \right) (X\theta - y) \\
&= \theta^T X^T X \theta - \theta^T X^T y \\
&\quad - y^T X \theta + y^T y
\end{aligned}
$$

1. Line 2 uses the transpose of a sum on the first bracket.
2. Line 3 uses the transpose of a product: $(X\theta)^T = \theta^T X^T$.
3. Line 4 multiplies the brackets as plain numbers are multiplied, where $(a - b)(c - d)$ is $ac - ad - bc + bd$: each term of the first bracket times each term of the second. This is the distributive law, which matrices obey. The one thing matrices do not allow is swapping the two factors of a product, so in every term the factor from the first bracket stays on the left.

The figure checks that each of the four terms is a single number. Reading the first row of blocks from the left, the sizes are $1 \times 2$, $2 \times 5$, $5 \times 2$ and $2 \times 1$. Each product is allowed because the columns of one factor equal the rows of the next, and the result keeps the rows of the first factor and the columns of the last: $1 \times 1$.

The same four terms on the trial line, $\theta = (2, 1)$. Its predictions $X\theta$ are $3, 4, 5, 6, 7$.

The first term is the row of predictions times the column of predictions, so it adds each prediction squared. The second and third each add prediction times actual value, row by row. The fourth adds each actual value squared.

$$
\begin{aligned}
\theta^T X^T X \theta &= 9 + 16 + 25 + 36 + 49 = 135 \\
\theta^T X^T y &= 12 + 12 + 35 + 66 + 70 = 195 \\
y^T X \theta &= 12 + 12 + 35 + 66 + 70 = 195 \\
y^T y &= 16 + 9 + 49 + 121 + 100 = 295
\end{aligned}
$$

So $S = 135 - 195 - 195 + 295 = 40$, the sum of squared gaps found directly in the figure of the previous section.

## Why the two middle terms are equal (a number is its own transpose)

```figure
mid
The two middle terms for the trial line. The same two pairs of numbers are multiplied in both, so both are 195.
```

The two middle terms, $\theta^T X^T y$ and $y^T X \theta$, are each $1 \times 1$. Transposing a $1 \times 1$ matrix does nothing: there is one row and one column, and swapping them leaves the same single number. So each of the two terms equals its own transpose. Take the transpose of the second one with the product rule, applied to its three factors in turn:

$$
\begin{aligned}
y^T X \theta &= \left( y^T X \theta \right)^T \\
&= \theta^T \left( y^T X \right)^T \\
&= \theta^T X^T \left( y^T \right)^T \\
&= \theta^T X^T y
\end{aligned}
$$

1. Line 1: a single number is its own transpose.
2. Line 2: the product rule with $y^T X$ as the first factor and $\theta$ as the second, so $\theta^T$ comes to the front.
3. Line 3: the product rule again, on $y^T X$.
4. Line 4: transposing twice gives back the original, $(y^T)^T = y$. Rows become columns and then rows again.

The two middle terms are the same number, and the expansion has that number subtracted twice:

$$
S(\theta) = \theta^T X^T X \theta - 2\,\theta^T X^T y + y^T y
$$

The figure shows why with numbers. $y^T X$ is the row $(35, 125)$ and $X^T y$ is the column with the same two entries, so both products multiply 35 by $\theta_0$ and 125 by $\theta_1$ and add. On the trial line both are 195, and $S = 135 - 2 \times 195 + 295 = 40$.

## Differentiating each term, with each rule first proved on a 2 by 2 case

```figure
grid
The first term written out for the five deliveries: every cell is one number of the 2 by 2 matrix times the parameter of its row and the parameter of its column. The outline holds the three cells that contain the intercept parameter.
```

The cost now has three terms, and its slope is needed in every parameter at once. The **gradient**, written $\partial S / \partial \theta$, is the column that holds one partial derivative per parameter, in the same order as $\theta$. The post on the gradient linked above writes the same column with the sign $\nabla$, read "nabla": its $\nabla J$ is the $\partial J / \partial \theta$ of this page. For two parameters:

$$
\frac{\partial S}{\partial \theta} = \begin{bmatrix} \partial S / \partial \theta_0 \\ \partial S / \partial \theta_1 \end{bmatrix}
$$

The gradient of a sum of terms is the sum of their gradients, by derivative rule 4 applied to each entry. So each term is differentiated on its own. Three rules do it. Each is first worked out on a case with two parameters, where every product can be written in full, and then proved for any number.

### Rule A: a term with no $\theta$ has gradient zero

$y^T y$ is built from the data alone: for the deliveries it is the number 295 whatever $\theta$ is. A constant has derivative 0 in every parameter (derivative rule 1), so its gradient is the column of zeros.

### Rule B: the gradient of $\theta^T a$ is $a$

Here $a$ is a fixed column, with entries $a_0$ and $a_1$ in the case of two parameters. Written out:

$$
\theta^T a = \begin{bmatrix} \theta_0 & \theta_1 \end{bmatrix} \begin{bmatrix} a_0 \\ a_1 \end{bmatrix} = a_0 \theta_0 + a_1 \theta_1
$$

The two partial derivatives, by derivative rule 2 for the term that holds the parameter and derivative rule 1 for the other:

$$
\begin{aligned}
\frac{\partial}{\partial \theta_0} \left( a_0 \theta_0 + a_1 \theta_1 \right) &= a_0 + 0 = a_0 \\
\frac{\partial}{\partial \theta_1} \left( a_0 \theta_0 + a_1 \theta_1 \right) &= 0 + a_1 = a_1
\end{aligned}
$$

Stacked into a column, they are $a$ itself:

$$
\frac{\partial}{\partial \theta} \left( \theta^T a \right) = \begin{bmatrix} a_0 \\ a_1 \end{bmatrix} = a
$$

In general, with parameters $\theta_0$ to $\theta_d$, the product is the sum $\theta^T a = \sum_{k=0}^{d} a_k \theta_k$. Differentiating in one parameter $\theta_j$, every term with $k \neq j$ is a constant and gives 0, and the one term $a_j \theta_j$ gives $a_j$. So entry $j$ of the gradient is $a_j$ for every $j$, and the gradient is $a$. This is the one-variable rule "$c\,t$ has derivative $c$" with a column in place of the number $c$.

In the cost, $a$ is $X^T y$. For the deliveries $X^T y = (35, 125)$, so $\theta^T X^T y = 35\,\theta_0 + 125\,\theta_1$, and its gradient is $(35, 125)$.

### Rule C: the gradient of $\theta^T A \theta$ is $(A + A^T)\theta$

Here $A$ is a fixed square matrix. For two parameters, write its entries as $p, q, r, s$. First the product $A\theta$, then the row $\theta^T$ times it:

$$
\begin{aligned}
A\theta &= \begin{bmatrix} p & q \\ r & s \end{bmatrix} \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} = \begin{bmatrix} p\,\theta_0 + q\,\theta_1 \\ r\,\theta_0 + s\,\theta_1 \end{bmatrix} \\
\theta^T A \theta &= \theta_0 (p\,\theta_0 + q\,\theta_1) + \theta_1 (r\,\theta_0 + s\,\theta_1) \\
&= p\,\theta_0^2 + q\,\theta_0 \theta_1 + r\,\theta_1 \theta_0 + s\,\theta_1^2 \\
&= p\,\theta_0^2 + (q + r)\,\theta_0 \theta_1 + s\,\theta_1^2
\end{aligned}
$$

The third line has four terms, one for each entry of $A$: the entry times the parameter of its row times the parameter of its column. That is the grid of the figure. The last line merges the two middle terms, because $\theta_1 \theta_0 = \theta_0 \theta_1$ for plain numbers.

Now the partial derivatives. In $\theta_0$, with $\theta_1$ treated as a constant:

$$
\begin{aligned}
&\frac{\partial}{\partial \theta_0} \left( p\,\theta_0^2 + (q + r)\,\theta_0 \theta_1 + s\,\theta_1^2 \right) \\
&= 2p\,\theta_0 + (q + r)\,\theta_1 + 0
\end{aligned}
$$

The first term is a constant $p$ times a square, so derivative rules 3 and 5 give $2p\,\theta_0$. The second is the constant $(q + r)\,\theta_1$ times $\theta_0$, so derivative rule 2 gives $(q + r)\,\theta_1$. The third has no $\theta_0$. In $\theta_1$ the same reasoning gives

$$
\begin{aligned}
&\frac{\partial}{\partial \theta_1} \left( p\,\theta_0^2 + (q + r)\,\theta_0 \theta_1 + s\,\theta_1^2 \right) \\
&= 0 + (q + r)\,\theta_0 + 2s\,\theta_1
\end{aligned}
$$

Stack the two and read the column as a matrix times $\theta$:

$$
\begin{aligned}
\frac{\partial}{\partial \theta} \left( \theta^T A \theta \right) &= \begin{bmatrix} 2p\,\theta_0 + (q + r)\,\theta_1 \\ (q + r)\,\theta_0 + 2s\,\theta_1 \end{bmatrix} \\
&= \begin{bmatrix} 2p & q + r \\ q + r & 2s \end{bmatrix} \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} \\
&= \left( \begin{bmatrix} p & q \\ r & s \end{bmatrix} + \begin{bmatrix} p & r \\ q & s \end{bmatrix} \right) \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} \\
&= (A + A^T)\,\theta
\end{aligned}
$$

Line 2 can be checked by multiplying it out, which gives line 1 back. Line 3 splits the matrix into two that add up to it, entry by entry: $p + p$, $q + r$, $r + q$, $s + s$. The second of the two is $A$ with its rows turned into columns, which is $A^T$.

A matrix that equals its own transpose is called **symmetric**: its entries mirror each other across the diagonal, so $q = r$ in the 2 by 2 case. For a symmetric $A$ the rule becomes

$$
\frac{\partial}{\partial \theta} \left( \theta^T A \theta \right) = (A + A)\,\theta = 2A\theta
$$

This is the one-variable rule "$c\,t^2$ has derivative $2c\,t$" with a matrix in place of the number $c$.

The general proof follows the same grid. With parameters $\theta_0$ to $\theta_d$ and $A_{jk}$ for the entry of $A$ in row $j$ and column $k$, the product is one term per cell of the grid:

$$
\theta^T A \theta = \sum_{j=0}^{d} \sum_{k=0}^{d} A_{jk}\, \theta_j\, \theta_k
$$

To differentiate in one parameter $\theta_m$, sort the cells into four groups. The last column is each group's derivative in $\theta_m$:

| Cells | Their term | Derivative |
| --- | --- | --- |
| not in row $m$ or column $m$ | no $\theta_m$ | 0 |
| in row $m$, $k \neq m$ | $A_{mk}\, \theta_m \theta_k$ | $A_{mk}\, \theta_k$ |
| in column $m$, $j \neq m$ | $A_{jm}\, \theta_j \theta_m$ | $A_{jm}\, \theta_j$ |
| the cell in both | $A_{mm}\, \theta_m^2$ | $2 A_{mm}\, \theta_m$ |

The outline in the figure is row 0 and column 0, the case $m = 0$. The last derivative is two copies of $A_{mm} \theta_m$. One copy completes the row group, which then runs over every $k$, and the other completes the column group, which then runs over every $j$:

$$
\frac{\partial}{\partial \theta_m} \left( \theta^T A \theta \right) = \sum_{k=0}^{d} A_{mk}\, \theta_k + \sum_{j=0}^{d} A_{jm}\, \theta_j
$$

The first sum is row $m$ of $A$ times $\theta$, which is entry $m$ of $A\theta$. The second is column $m$ of $A$ times $\theta$, and column $m$ of $A$ is row $m$ of $A^T$, so it is entry $m$ of $A^T\theta$. This holds for every $m$, so the whole gradient is $A\theta + A^T\theta = (A + A^T)\theta$.

### Why $X^T X$ is symmetric

In the cost, $A$ is $X^T X$. Its transpose, by the product rule and then the double transpose:

$$
(X^T X)^T = X^T (X^T)^T = X^T X
$$

It equals itself, so $X^T X$ is symmetric for any $X$, and the short form of rule C applies. For the deliveries $X^T X$ has the rows $(5, 15)$ and $(15, 55)$, and the two 15s are the mirrored pair.

### The three rules on the deliveries

With the numbers of the deliveries, the three terms of $S$ are ordinary expressions in $\theta_0$ and $\theta_1$. The first comes from the grid, the second from rule B, the third is 295:

$$
\begin{aligned}
S(\theta) &= 5\,\theta_0^2 + 30\,\theta_0 \theta_1 + 55\,\theta_1^2 \\
&\quad - 2\,(35\,\theta_0 + 125\,\theta_1) + 295
\end{aligned}
$$

A check on the trial line, $\theta_0 = 2$ and $\theta_1 = 1$: $20 + 60 + 55 - 390 + 295 = 40$. Differentiating this expression with the five derivative rules:

$$
\begin{aligned}
\frac{\partial S}{\partial \theta_0} &= 10\,\theta_0 + 30\,\theta_1 - 70 \\
\frac{\partial S}{\partial \theta_1} &= 30\,\theta_0 + 110\,\theta_1 - 250
\end{aligned}
$$

The matrix rules give the same two lines without writing the expression out. Rule C on the first term gives $2 X^T X \theta$, rule B with derivative rule 3 (the constant $-2$ stays in front) on the second gives $-2 X^T y$, and rule A on the third gives zero:

$$
\begin{aligned}
\frac{\partial S}{\partial \theta} &= 2 X^T X \theta - 2 X^T y \\
&= 2 \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix} \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} - 2 \begin{bmatrix} 35 \\ 125 \end{bmatrix} \\
&= \begin{bmatrix} 10\,\theta_0 + 30\,\theta_1 - 70 \\ 30\,\theta_0 + 110\,\theta_1 - 250 \end{bmatrix}
\end{aligned}
$$

### The gradient of the cost

$J$ is $S$ divided by $2n$, and a constant factor stays in front (derivative rule 3):

$$
\begin{aligned}
\frac{\partial J}{\partial \theta} &= \frac{1}{2n} \left( 2 X^T X \theta - 2 X^T y \right) \\
&= \frac{1}{n} \left( X^T X \theta - X^T y \right) \\
&= \frac{1}{n}\, X^T (X\theta - y)
\end{aligned}
$$

Line 2 cancels the 2 against the 2 of $2n$, as in route one. Line 3 takes the common left factor $X^T$ out of both terms, the distributive law read backwards. It also regroups $X^T X \theta$ as $X^T (X\theta)$. Moving the brackets of a matrix product is allowed; swapping its factors is not.

The last line is the two slopes of route one, written at once. $X^T$ has a row of ones and a row of distances, and $X\theta - y$ is the column of gaps $u$. The row of ones times $u$ adds the gaps, $\sum u^{(i)}$. The row of distances times $u$ adds each gap times its distance, $\sum u^{(i)} x^{(i)}$. For the trial line:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta} &= \frac{1}{5} \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \\ -2 \\ -5 \\ -3 \end{bmatrix} \\
&= \frac{1}{5} \begin{bmatrix} -10 \\ -40 \end{bmatrix} = \begin{bmatrix} -2 \\ -8 \end{bmatrix}
\end{aligned}
$$

These are the slopes $-2$ and $-8$ that route one found and that the table of small steps confirmed. The two expressions for $\partial S / \partial \theta$ above give $20 + 30 - 70 = -20$ and $60 + 110 - 250 = -80$ on the trial line, and dividing by $2n = 10$ gives $-2$ and $-8$ again.

## Setting the gradient to zero: the normal equation

```figure
best
The best line, in the same table as the trial line. Both outlined sums are 0.
```

At the lowest point every entry of the gradient is zero:

$$
\begin{aligned}
\frac{1}{n} \left( X^T X \theta - X^T y \right) &= 0 \\
X^T X \theta - X^T y &= 0 \\
X^T X \theta &= X^T y
\end{aligned}
$$

Line 2 multiplies both sides by $n$. The 0 on the right is a column of zeros, and it stays one. Line 3 adds $X^T y$ to both sides. The result is the **normal equation**. It is one matrix equation that holds $d + 1$ ordinary equations, one per row.

The form before the brackets were multiplied out explains the name. The normal equation is $X^T (X\theta - y) = 0$: every row of $X^T$, which is a column of $X$, times the column of gaps, gives zero. Two columns whose pair by pair products add to zero are at right angles to each other, which the old word "normal" means. So at the best $\theta$ the column of gaps is at right angles to every column of $X$. The figure shows the two products for the best line: the gaps $-1, 2, 0, -2, 1$ add to 0, and the gaps times the distances, $-1, 4, 0, -8, 5$, also add to 0.

## Solving it: when the inverse exists

```figure
spread
The same five times at five different distances, and at one distance. With every delivery at 3 km, every line through (3, 7) has the same cost, and the formula has nothing to choose between them.
```

The normal equation has $\theta$ multiplied by the matrix $X^T X$. With plain numbers, $5t = 20$ is solved by dividing both sides by 5, which is the same as multiplying by $1/5$, the number that turns 5 into 1. Matrices have no division, but some have a matrix that plays the part of $1/5$.

The **identity matrix** $I$ has ones on its diagonal and zeros elsewhere, and multiplying by it changes nothing, as multiplying by 1 does. The **inverse** of a square matrix $A$ is the matrix $A^{-1}$ for which $A^{-1} A = I$. For a 2 by 2 matrix it is

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

The letters $a, b, c, d$ here are the four entries of any 2 by 2 matrix. The formula is proved by multiplying the matrix on its right by the original matrix:

$$
\begin{aligned}
&\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \begin{bmatrix} a & b \\ c & d \end{bmatrix} \\
&= \begin{bmatrix} da - bc & db - bd \\ -ca + ac & -cb + ad \end{bmatrix} \\
&= \begin{bmatrix} ad - bc & 0 \\ 0 & ad - bc \end{bmatrix}
\end{aligned}
$$

The result is the identity with $ad - bc$ in place of each 1. Dividing by $ad - bc$ turns it into the identity, which is what the fraction in front of the formula does. The number $ad - bc$ is the **determinant**. The formula divides by it, so it gives no answer when the determinant is 0. No other matrix is an inverse then either, and the reason takes three steps.

First, a matrix whose determinant is 0 turns some column other than zero into the zero column. Multiply it by the column $(d, -c)$:

$$
\begin{aligned}
\begin{bmatrix} a & b \\ c & d \end{bmatrix} \begin{bmatrix} d \\ -c \end{bmatrix} &= \begin{bmatrix} ad - bc \\ cd - dc \end{bmatrix} \\
&= \begin{bmatrix} ad - bc \\ 0 \end{bmatrix}
\end{aligned}
$$

When $ad - bc = 0$ both entries are 0. If $c$ and $d$ are both 0, the column $(d, -c)$ is itself zero, and the column $(b, -a)$ does the same job: the matrix turns it into $(ab - ba, cb - da)$, which is $(0, -(ad - bc))$, again the zero column. If all four entries are 0, the matrix turns every column into zero. Call the matrix $A$ and the column other than zero $v$, so that $Av = 0$.

Second, suppose some matrix $N$ were an inverse, $NA = I$. Then, using that the brackets of a matrix product can be moved:

$$
\begin{aligned}
v &= I\,v \\
&= (NA)\,v \\
&= N\,(Av) \\
&= N\,0 \\
&= 0
\end{aligned}
$$

Third, that says $v$ is the zero column, and $v$ was chosen not to be. So no such $N$ exists. In words: $A$ turns two different columns, $v$ and the zero column, into the same result, and no matrix can turn one result back into two. This argument works for a square matrix of any size: a matrix that turns a column other than zero into zero has no inverse.

A check on a matrix that comes up below, when every delivery is at 3 km: the rows $(5, 15)$ and $(15, 45)$, with determinant $5 \times 45 - 15 \times 15 = 225 - 225 = 0$. The column $(d, -c)$ is $(45, -15)$, and the matrix turns it into $(225 - 225, 675 - 675)$, which is $(0, 0)$.

For the deliveries the determinant of $X^T X$ is $5 \times 55 - 15 \times 15 = 275 - 225 = 50$, and

$$
\begin{aligned}
(X^T X)^{-1} &= \frac{1}{50} \begin{bmatrix} 55 & -15 \\ -15 & 5 \end{bmatrix} \\
&= \begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}
\end{aligned}
$$

Multiplying it by $X^T X$ must give the identity, and it does:

$$
\begin{aligned}
&\begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix} \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix} \\
&= \begin{bmatrix} 5.5 - 4.5 & 16.5 - 16.5 \\ -1.5 + 1.5 & -4.5 + 5.5 \end{bmatrix} \\
&= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

Now the solving, one line at a time:

$$
\begin{aligned}
X^T X \theta &= X^T y \\
(X^T X)^{-1} (X^T X)\, \theta &= (X^T X)^{-1} X^T y \\
I\, \theta &= (X^T X)^{-1} X^T y \\
\theta &= (X^T X)^{-1} X^T y
\end{aligned}
$$

1. Line 2 multiplies both sides by $(X^T X)^{-1}$, on the left of each side. Both sides get the same factor in the same position, so the equation stays true. The position has to be stated because the order of a matrix product cannot be swapped.
2. Line 3 uses the definition of the inverse: $(X^T X)^{-1} (X^T X) = I$.
3. Line 4 uses $I\theta = \theta$.

With the numbers:

$$
\begin{aligned}
\theta &= \begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix} \begin{bmatrix} 35 \\ 125 \end{bmatrix} \\
&= \begin{bmatrix} 38.5 - 37.5 \\ -10.5 + 12.5 \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix}
\end{aligned}
$$

Two things in this step are easy to get wrong.

- **The order of a product cannot be swapped.** With $A$ having the rows $(1, 2)$ and $(3, 4)$, and $B$ the rows $(0, 1)$ and $(1, 0)$, $AB$ has the rows $(2, 1)$ and $(4, 3)$, and $BA$ has the rows $(3, 4)$ and $(1, 2)$. So $(X^T X)^{-1}$ is placed on the left on both sides, next to the $X^T X$ it removes.
- **The inverse cannot be split into $X^{-1} (X^T)^{-1}$.** Only a square matrix can have an inverse, and $X$ is $5 \times 2$. $X^T X$ is $2 \times 2$, so it can have one, and it has to be inverted as a whole.

**When the inverse exists.** For one feature the determinant of $X^T X$, written $\det$ below, can be worked out in symbols, and it turns into a quantity from route one:

$$
\begin{aligned}
\det &= n \sum x^{(i)} x^{(i)} - \left( \sum x^{(i)} \right)^2 \\
&= n \sum x^{(i)} x^{(i)} - (n\,\bar{x})^2 \\
&= n \left( \sum x^{(i)} x^{(i)} - n\,\bar{x}^2 \right) \\
&= n \sum (x^{(i)} - \bar{x})^2
\end{aligned}
$$

1. Line 1 is $ad - bc$ for the matrix with the rows $(n, \sum x^{(i)})$ and $(\sum x^{(i)}, \sum x^{(i)} x^{(i)})$.
2. Line 2 replaces $\sum x^{(i)}$ by $n\,\bar{x}$.
3. Line 3 takes the common factor $n$ out: $(n\,\bar{x})^2 = n \times n\,\bar{x}^2$.
4. Line 4 uses the identity proved in route one, $\sum (x^{(i)} - \bar{x})^2 = \sum x^{(i)} x^{(i)} - n\,\bar{x}^2$.

For the deliveries this is $5 \times 10 = 50$. It is $n$ times a sum of squares, so it is zero in exactly one case: every $x^{(i)}$ equals the mean, which means all the distances are the same. This is the bracket that route one divided by, so both routes fail in the same case and for the same reason. In the right panel of the figure every delivery is at 3 km. $X^T X$ then has the rows $(5, 15)$ and $(15, 45)$, and its determinant is $225 - 225 = 0$. Every line through $(3, 7)$ predicts 7 minutes at 3 km, so they all have the same gaps and the same cost, and no single line is the best.

With more features the condition is the same idea in general form: $X^T X$ has an inverse when no column of $X$ is a weighted sum of the other columns, that is, numbers times other columns, added (for example 3 times one column, or one column plus another). That also needs at least as many rows as parameters. Here the column of distances was 3 times the column of ones. A column worked out from another by a rule that is not a weighted sum is allowed. [When a line does not fit: polynomial regression and basis functions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) adds $x^2$ as a column worked out from $x$ and fits it with this same formula. On the deliveries the squares 1, 4, 9, 16, 25 are not $a$ times the ones plus $b$ times the distances: such a column rises by the same amount $b$ from each row to the next, and the squares rise by 3, 5, 7 and 9. The proof that this is the right condition needs the argument for the minimum, so it comes after that argument. What to do when the inverse does not exist is in [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/).

## Why this point is a minimum and not a maximum or a saddle

```figure
kinds
Three kinds of flat point, each cut in two directions. Only at a minimum does the surface rise in every direction.
```

A gradient of zero says the surface is flat at $\theta$, and a flat point can be of three kinds. At a minimum the surface rises in every direction. At a maximum it falls in every direction. At a saddle it rises in some directions and falls in others, like the middle of a horse's saddle. The normal equation alone does not say which kind it has found, so one more argument is needed: a direct comparison of the cost at the solution with the cost at any other point.

Let $\theta^*$ be the solution of the normal equation and $u^* = X\theta^* - y$ its column of gaps. Any other parameter vector can be written as $\theta^* + v$, where $v$ is the column of differences. For the trial line, $v = (2, 1) - (1, 2) = (1, -1)$. The gaps at $\theta^* + v$:

$$
\begin{aligned}
X(\theta^* + v) - y &= X\theta^* + Xv - y \\
&= (X\theta^* - y) + Xv \\
&= u^* + Xv
\end{aligned}
$$

Line 1 multiplies out the bracket, and line 2 changes the order of an addition. So moving the parameters by $v$ moves the gaps by $Xv$. The sum of squared gaps at the new point:

$$
\begin{aligned}
S(\theta^* + v) &= (u^* + Xv)^T (u^* + Xv) \\
&= \left( u^{*T} + (Xv)^T \right) (u^* + Xv) \\
&= u^{*T} u^* + u^{*T} X v \\
&\quad + (Xv)^T u^* + (Xv)^T (Xv) \\
&= S(\theta^*) + 2\,(Xv)^T u^* + (Xv)^T (Xv) \\
&= S(\theta^*) + 2\,v^T X^T u^* + (Xv)^T (Xv) \\
&= S(\theta^*) + (Xv)^T (Xv)
\end{aligned}
$$

1. Line 2 is the transpose of a sum.
2. Line 3 multiplies the brackets, four products, keeping the order of the factors.
3. Line 4 names the first term, which is the sum of squared gaps at $\theta^*$, and merges the two middle terms. They are single numbers and each is the transpose of the other, exactly as in the expansion above.
4. Line 5 is the transpose of a product, $(Xv)^T = v^T X^T$.
5. Line 6 is where the normal equation is used. In its first form it says $X^T u^* = X^T (X\theta^* - y) = 0$, so the whole middle term is $2\,v^T$ times a column of zeros, which is 0.

What remains, $(Xv)^T (Xv)$, is a column times itself: the sum of the squares of the entries of $Xv$. A sum of squares is never negative. So for every $v$,

$$
S(\theta^* + v) \ge S(\theta^*)
$$

No point has a lower cost than $\theta^*$. That rules out a maximum and a saddle, and it also shows the minimum is global: the comparison holds for every $v$, however large.

On the trial line, $Xv$ has the entries $1 - x^{(i)}$, which are $0, -1, -2, -3, -4$, and their squares add to $0 + 1 + 4 + 9 + 16 = 30$. The best line has $S = 10$ (the last row of its table), so the argument predicts $10 + 30 = 40$ for the trial line, which is its sum of squared gaps. The middle term can be checked too: the best line's gaps $-1, 2, 0, -2, 1$ times $0, -1, -2, -3, -4$ give $0 - 2 + 0 + 6 - 4 = 0$.

```figure
bowl
The cost of every line, seen from above. The contours close around one lowest point, and the cost rises in every direction away from it.
```

**What "positive" means for $X^T X$.** The extra cost can be written with $X^T X$ by moving the brackets: $(Xv)^T (Xv) = v^T X^T X v$. For the trial line,

$$
\begin{aligned}
&\begin{bmatrix} 1 & -1 \end{bmatrix} \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} \\
&= \begin{bmatrix} 1 & -1 \end{bmatrix} \begin{bmatrix} -10 \\ -40 \end{bmatrix} \\
&= -10 + 40 = 30
\end{aligned}
$$

This is the same 30. A plain number $c$ is positive when $c\,t^2$ is above zero for every $t$ other than 0, and then the curve $c\,t^2$ is a U. A symmetric matrix $A$ is called **positive definite** when $v^T A v$ is above zero for every $v$ other than the zero column, and then the surface $v^T A v$ is a bowl. $X^T X$ can never give a negative number, because $v^T X^T X v$ is a sum of squares. It gives zero only when every entry of $Xv$ is zero. For the deliveries the entries of $Xv$ are $v_0 + v_1 x^{(i)}$; being zero at $x = 1$ and at $x = 2$ needs $v_0 + v_1 = 0$ and $v_0 + 2v_1 = 0$, and subtracting gives $v_1 = 0$ and then $v_0 = 0$. So for the deliveries every other point costs strictly more, and the lowest point is the only one.

**When the lowest point is the only one, in general.** The same equation, $S(\theta^* + v) = S(\theta^*) + (Xv)^T (Xv)$, gives the condition for any data, where $\theta^*$ is a solution of the normal equation. A point $\theta^* + v$ with $v$ other than zero costs exactly as much as $\theta^*$ when $(Xv)^T (Xv) = 0$. A sum of squares is 0 only when every square is 0, so that happens when $Xv$ is the zero column. Otherwise the point costs strictly more. So the lowest point is the only one exactly when $Xv = 0$ happens only for $v = 0$.

That condition is the same as the condition for the inverse. Two steps show it.

**Step 1: $Xv = 0$ for some $v$ other than zero exactly when a column of $X$ is a weighted sum of the others.** Row $i$ of $Xv$ is row $i$ of $X$ times $v$: $v_0$ times the row's first entry, plus $v_1$ times its second, and so on. Taken over all rows, $Xv$ is $v_0$ times the first column of $X$, plus $v_1$ times the second column, and so on. If $Xv = 0$ and some $v_j$ is not zero, move the term $v_j$ times column $j$ to the other side and divide by $-v_j$: column $j$ equals the other columns, each times $-v_k / v_j$, added. The other way round, if column $j$ equals the other columns times numbers $w_k$, added, take $v_j = -1$ and $v_k = w_k$ for the rest, and $Xv = 0$. With every delivery at 3 km the distances are 3 times the ones, so $v = (3, -1)$, and each row of $Xv$ is $3 \times 1 - 1 \times 3 = 0$.

**Step 2: $Xv = 0$ for some $v$ other than zero exactly when $X^T X$ has no inverse.** If $Xv = 0$, then $X^T X v = X^T 0 = 0$. So $X^T X$ turns a column other than zero into zero, and by the argument in the section on the inverse it has no inverse. The other way round, if $X^T X$ has no inverse, it turns some $v$ other than zero into zero. For a 2 by 2 matrix that $v$ is the column $(d, -c)$ or $(b, -a)$ found in that section. For a larger square matrix it is a standard fact of linear algebra, not proved here, that a matrix with no inverse turns some column other than zero into zero. Then

$$
\begin{aligned}
(Xv)^T (Xv) &= v^T X^T X v \\
&= v^T 0 \\
&= 0
\end{aligned}
$$

and a sum of squares that is 0 has every entry 0, so $Xv = 0$. With every delivery at 3 km and $v = (3, -1)$: $X^T X v$ has the entries $5 \times 3 - 15 = 0$ and $15 \times 3 - 45 = 0$, and $Xv$ is 0 in every row, as in step 1.

So three statements are the same: $X^T X$ has an inverse; $Xv = 0$ only for $v = 0$; no column of $X$ is a weighted sum of the others. When they hold, the lowest point is the only one. When they fail, moving the intercept up by 3 and the slope down by 1 (in the 3 km case) changes no prediction, so it changes no cost.

In one variable this is the familiar test. For the lines through $(3, 7)$ the cost is $J(\theta_1) = (\theta_1 - 2)^2 + 1$, the square has the positive factor 1 in front, and the curve is a U with its lowest point at 2. $X^T X$ does for all the parameters together what that positive factor does for one. When $X^T X$ has no inverse, the $v$ with $Xv = 0$ is a direction along which the bowl has a flat valley, and many points share the lowest cost: the right panel of the earlier figure.

## The two routes give the same numbers: checked on the five deliveries

```figure
same
The normal equation of the five deliveries, with each number named. Its two rows are the two equations of route one.
```

The entries of $X^T X$ and $X^T y$ are the sums of route one. Each entry of $X^T X$ is a column of $X$ times a column of $X$, and each entry of $X^T y$ is a column of $X$ times $y$:

| Product | In sums | Deliveries |
| --- | --- | --- |
| ones times ones | $n$ | 5 |
| ones times distances | $\sum x^{(i)}$ | 15 |
| distances times distances | $\sum x^{(i)} x^{(i)}$ | 55 |
| ones times $y$ | $\sum y^{(i)}$ | 35 |
| distances times $y$ | $\sum x^{(i)} y^{(i)}$ | 125 |

Multiplying out the matrix equation row by row gives $5\theta_0 + 15\theta_1 = 35$ and $15\theta_0 + 55\theta_1 = 125$, the two normal equations of route one. So the two routes solve the same equations, and they have to agree.

The formulas agree as well. Applying the 2 by 2 inverse in symbols:

$$
\begin{aligned}
\begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} &= \frac{1}{\det} \begin{bmatrix} \sum x^{(i)} x^{(i)} & -\sum x^{(i)} \\ -\sum x^{(i)} & n \end{bmatrix} \begin{bmatrix} \sum y^{(i)} \\ \sum x^{(i)} y^{(i)} \end{bmatrix} \\
\theta_1 &= \frac{n \sum x^{(i)} y^{(i)} - \sum x^{(i)} \sum y^{(i)}}{n \sum x^{(i)} x^{(i)} - \left( \sum x^{(i)} \right)^2} \\
&= \frac{n \sum x^{(i)} y^{(i)} - n\,\bar{x}\; n\,\bar{y}}{n \sum x^{(i)} x^{(i)} - n\,\bar{x}\; n\,\bar{x}} \\
&= \frac{\sum x^{(i)} y^{(i)} - n\,\bar{x}\,\bar{y}}{\sum x^{(i)} x^{(i)} - n\,\bar{x}^2}
\end{aligned}
$$

1. Line 1 is $\theta = (X^T X)^{-1} X^T y$ with the inverse formula: the two diagonal entries swapped, the sign of the other two changed, all divided by the determinant, written $\det$ as before.
2. Line 2 is the second row of that product: $-\sum x^{(i)}$ times $\sum y^{(i)}$, plus $n$ times $\sum x^{(i)} y^{(i)}$.
3. Line 3 replaces $\sum x^{(i)}$ by $n\,\bar{x}$ and $\sum y^{(i)}$ by $n\,\bar{y}$.
4. Line 4 divides the top and the bottom by $n$.

The last line is the slope formula of route one. On the numbers, line 2 gives the slope, and the first row of the product gives the intercept:

$$
\begin{aligned}
\theta_1 &= \frac{5 \times 125 - 15 \times 35}{50} = \frac{625 - 525}{50} = 2 \\
\theta_0 &= \frac{55 \times 35 - 15 \times 125}{50} = \frac{1925 - 1875}{50} = 1
\end{aligned}
$$

| Route | $\theta_0$ | $\theta_1$ |
| --- | --- | --- |
| two equations, solved by hand | 1 | 2 |
| means, covariance, variance | 1 | 2 |
| the matrix formula | 1 | 2 |

## What the formula hides: cost, and when it fails

The formula is short to write, and three things are folded into it.

**It hides the amount of arithmetic.** For the deliveries $X^T X$ is 2 by 2 and the whole calculation fits on a page. With $d$ features it is $(d + 1) \times (d + 1)$. Forming it takes about $n \times d^2$ multiplications, and inverting it about $d^3$ steps, so the work grows fast with the number of features. The figures are worked out in [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), and the choice between this formula and a step by step method in [Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/).

**It hides a condition.** Every route divided by something: route one by $\sum (x^{(i)} - \bar{x})^2$, route two by the determinant. When a column of $X$ is a weighted sum of the others, or there are fewer rows than parameters, that quantity is zero, the inverse does not exist, and the lowest cost is shared by many $\theta$.

**It depends on this cost and this model.** Two facts made the algebra close. The cost is a sum of squares, so its slope is a plain multiple of the gap. The prediction is a weighted sum of the parameters, so the gap's slope in a parameter is a number from the data. Together they make the slope equations linear in $\theta$, and linear equations can be solved by an inverse. With a different cost, or a model in which the parameters sit inside a curve, setting the slopes to zero still describes the lowest point, but the equations that come out usually cannot be solved for $\theta$ by algebra. Then the parameters are found step by step, which uses the same gradient $\frac{1}{n} X^T (X\theta - y)$ derived here. That derivation is the subject of the post Gradient descent, derived in full.

The factor $1/(2n)$ never affected the answer. It multiplies the whole gradient, and a gradient is zero at the same $\theta$ whether or not it is multiplied by a positive constant. It was cancelled when the gradient was set to zero in both routes.

## What to remember

- The plan: write the cost, then differentiate it in each parameter, set each slope to zero and solve.
- With sums: $\partial J / \partial \theta_0$ is the average gap and $\partial J / \partial \theta_1$ is the average of gap times $x$. Setting both to zero gives the two normal equations, in which everything but $\theta_0$ and $\theta_1$ is a sum over the data.
- For one feature, $\theta_1$ is the covariance of $x$ and $y$ over the variance of $x$, and $\theta_0 = \bar{y} - \theta_1 \bar{x}$. The best line passes through $(\bar{x}, \bar{y})$.
- With matrices: $S = \theta^T X^T X \theta - 2\,\theta^T X^T y + y^T y$. The gradient of $\theta^T a$ is $a$, and the gradient of $\theta^T A \theta$ is $(A + A^T)\theta$, which is $2A\theta$ for a symmetric $A$.
- The gradient of the cost is $\frac{1}{n} X^T (X\theta - y)$. Zero gradient is the normal equation $X^T X \theta = X^T y$, and multiplying on the left by the inverse gives $\theta = (X^T X)^{-1} X^T y$.
- The point is a minimum because $S(\theta^* + v) = S(\theta^*) + (Xv)^T (Xv)$, and a sum of squares is never negative.
- The inverse exists when no column of $X$ is a weighted sum of the others, and then the lowest point is the only one. For one feature that means the $x$ values are not all equal.

## Test yourself

1. Three rows have $x$ of 1, 2, 3 and $y$ of 2, 3, 7. Work out the four sums, write the two normal equations and solve them. Then find the slope a second way, from the distances from the means.
2. For the flat line $\hat{y} = 7$ on the five deliveries, find both slopes of the cost twice: from the sums of the gaps, and from $\frac{1}{n} X^T (X\theta - y)$.
3. Take $A$ with the rows $(1, 2)$ and $(4, 3)$, which is not symmetric. Write $\theta^T A \theta$ out in $\theta_0$ and $\theta_1$, differentiate it, and decide which of $2A\theta$ and $(A + A^T)\theta$ matches.
4. The flat line of question 2 is the best line plus $v = (6, -2)$. Work out $Xv$ and use it to find the flat line's sum of squared gaps without computing its gaps.
5. Which kind of flat point does each have at zero, a minimum, a maximum or a saddle: (a) $t^2$; (b) $-t^2$; (c) $\theta_0^2 - \theta_1^2$?
6. Draw from memory the four blocks of $\theta^T X^T X \theta$ for 5 rows and one feature, with their sizes, and say why the product is one number.
7. For the lines through $(3, 7)$ the cost curve has a slope of $+2$ at $\theta_1 = 3$. Say which way $\theta_1$ should move, and why.

> **Answers.**
>
> 1. The sums are $\sum x = 6$, $\sum y = 12$, $\sum x x = 14$, $\sum x y = 2 + 6 + 21 = 29$, with $n = 3$. The equations are $3\theta_0 + 6\theta_1 = 12$ and $6\theta_0 + 14\theta_1 = 29$. Twice the first is $6\theta_0 + 12\theta_1 = 24$; subtracting it from the second gives $2\theta_1 = 5$, so $\theta_1 = 2.5$ and $\theta_0 = (12 - 15) / 3 = -1$. The second way: the means are 2 and 4, the distances from them are $-1, 0, 1$ and $-2, -1, 3$, the products add to $2 + 0 + 3 = 5$ and the squares to 2, so $\theta_1 = 5 / 2 = 2.5$ and $\theta_0 = 4 - 2.5 \times 2 = -1$.
> 2. The gaps are $3, 4, 0, -4, -3$. They add to 0, so $\partial J / \partial \theta_0 = 0$. Times the distances they are $3, 8, 0, -16, -15$, which add to $-20$, so $\partial J / \partial \theta_1 = -20 / 5 = -4$. With matrices, $X^T X \theta$ is $(35, 105)$ and $X^T y$ is $(35, 125)$. Their difference is $(0, -20)$, and dividing by 5 gives $(0, -4)$.
> 3. $\theta^T A \theta = \theta_0^2 + 6\,\theta_0 \theta_1 + 3\,\theta_1^2$. Its partial derivatives are $2\theta_0 + 6\theta_1$ and $6\theta_0 + 6\theta_1$. $A + A^T$ has the rows $(2, 6)$ and $(6, 6)$, which matches. $2A\theta$ would give $2\theta_0 + 4\theta_1$ and $8\theta_0 + 6\theta_1$, which does not: the short form needs a symmetric matrix.
> 4. $Xv$ has the entries $6 - 2x^{(i)}$: $4, 2, 0, -2, -4$. Their squares add to 40, so the flat line's sum of squared gaps is $10 + 40 = 50$, and its cost is $50 / 10 = 5$.
> 5. (a) A minimum. (b) A maximum. (c) A saddle: along $\theta_0$ it is a U and along $\theta_1$ an upside-down U.
> 6. A flat $1 \times 2$ row, a $2 \times 5$ block, a $5 \times 2$ block and a $2 \times 1$ column. The columns of each equal the rows of the next, and the result has the rows of the first and the columns of the last, $1 \times 1$.
> 7. Down, towards 2. A positive slope means the cost rises to the right, so the lowest point is to the left ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)).

## Figures

```html figure=data
<svg viewBox="0 0 300 196" role="img" aria-label="Five deliveries as dots: 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. The best line, 1 plus 2 times the distance, runs up through them.">
  <style>.data-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .data-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .data-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 160 H280 M36 160 V18"/>
  <path class="fig-line" d="M76 160 V164"/>
  <text class="fig-note" x="76" y="176" text-anchor="middle">1</text>
  <path class="fig-line" d="M116 160 V164"/>
  <text class="fig-note" x="116" y="176" text-anchor="middle">2</text>
  <path class="fig-line" d="M156 160 V164"/>
  <text class="fig-note" x="156" y="176" text-anchor="middle">3</text>
  <path class="fig-line" d="M196 160 V164"/>
  <text class="fig-note" x="196" y="176" text-anchor="middle">4</text>
  <path class="fig-line" d="M236 160 V164"/>
  <text class="fig-note" x="236" y="176" text-anchor="middle">5</text>
  <path class="fig-line" d="M32 102.5 H36"/>
  <text class="fig-note" x="29" y="106.5" text-anchor="end">5</text>
  <path class="fig-line" d="M32 45 H36"/>
  <text class="fig-note" x="29" y="49" text-anchor="end">10</text>
  <text class="fig-note" x="42" y="24">min</text>
  <text class="fig-note" x="280" y="190" text-anchor="end">km</text>
  <path class="fig-line fig-focus" d="M46.0 142.8 L256.0 22"/>
  <circle class="data-dot" cx="76" cy="114" r="3.5"/>
  <circle class="data-dot" cx="116" cy="125.5" r="3.5"/>
  <circle class="data-dot" cx="156" cy="79.5" r="3.5"/>
  <circle class="data-dot" cx="196" cy="33.5" r="3.5"/>
  <circle class="data-dot" cx="236" cy="45" r="3.5"/>
  <text class="fig-note" x="76" y="105" text-anchor="middle">(1, 4)</text>
  <text class="fig-note" x="126" y="129.5">(2, 3)</text>
  <text class="fig-note" x="149" y="73.5" text-anchor="end">(3, 7)</text>
  <text class="fig-note" x="186" y="35.5" text-anchor="end">(4, 11)</text>
  <text class="fig-note" x="246" y="57">(5, 10)</text>
  <text class="fig-text" x="196" y="118">best line</text>
  <text class="fig-note" x="196" y="132">1 + 2 × km</text>
</svg>
```

```html figure=plan
<svg viewBox="0 0 300 218" role="img" aria-label="A flow of four boxes joined by arrows. The cost J of a line; differentiate; the slope of J in each parameter; set each slope to 0; one equation per parameter; solve; the best parameters.">
  <style>.plan-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .plan-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .plan-end { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="plan-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="plan-box0" x="8" y="8" width="240" height="28" rx="4"/>
  <text class="fig-note" x="18" y="26">the cost J of a line</text>
  <path class="fig-line" d="M40 36 V66" marker-end="url(#plan-arrow)" data-to="plan-box1"/>
  <text class="fig-note" x="52" y="55">differentiate</text>
  <rect class="fig-box" id="plan-box1" x="8" y="66" width="240" height="28" rx="4"/>
  <text class="fig-note" x="18" y="84">the slope of J in each parameter</text>
  <path class="fig-line" d="M40 94 V124" marker-end="url(#plan-arrow)" data-to="plan-box2"/>
  <text class="fig-note" x="52" y="113">set each slope to 0</text>
  <rect class="fig-box" id="plan-box2" x="8" y="124" width="240" height="28" rx="4"/>
  <text class="fig-note" x="18" y="142">one equation per parameter</text>
  <path class="fig-line" d="M40 152 V182" marker-end="url(#plan-arrow)" data-to="plan-box3"/>
  <text class="fig-note" x="52" y="171">solve</text>
  <rect class="plan-end" id="plan-box3" x="8" y="182" width="240" height="28" rx="4"/>
  <text class="fig-text" x="18" y="200">best parameters</text>
</svg>
```

```html figure=trial
<svg viewBox="0 0 300 144" role="img" aria-label="A table for the line 2 plus 1 times km. Km: 1, 2, 3, 4, 5. Minutes: 4, 3, 7, 11, 10. Prediction: 3, 4, 5, 6, 7. Gap, prediction minus minutes: −1, 1, −2, −5, −3, which add to −10. Km times gap: −1, 2, −6, −20, −15, which add to −40. Gap times gap: 1, 1, 4, 25, 9, which add to 40.">
  <style>.trial-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .trial-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14">line: 2 + 1 × km</text>
  <text class="fig-note" x="276" y="14" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 20 H292"/>
  <text class="fig-note" x="8" y="36">km</text>
  <text class="fig-note" x="112" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="36" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="54">minutes</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="144" y="54" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">7</text>
  <text class="fig-note" x="208" y="54" text-anchor="middle">11</text>
  <text class="fig-note" x="240" y="54" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="72">prediction</text>
  <text class="fig-note" x="112" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="144" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="208" y="72" text-anchor="middle">6</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">7</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-text" x="8" y="98">gap</text>
  <text class="fig-note" x="112" y="98" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="98" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="98" text-anchor="middle">-2</text>
  <text class="fig-note" x="208" y="98" text-anchor="middle">-5</text>
  <text class="fig-note" x="240" y="98" text-anchor="middle">-3</text>
  <text class="fig-text" x="276" y="98" text-anchor="middle">-10</text>
  <text class="fig-text" x="8" y="116">km × gap</text>
  <text class="fig-note" x="112" y="116" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="116" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="116" text-anchor="middle">-6</text>
  <text class="fig-note" x="208" y="116" text-anchor="middle">-20</text>
  <text class="fig-note" x="240" y="116" text-anchor="middle">-15</text>
  <text class="fig-text" x="276" y="116" text-anchor="middle">-40</text>
  <text class="fig-note" x="8" y="134">gap × gap</text>
  <text class="fig-note" x="112" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="134" text-anchor="middle">4</text>
  <text class="fig-note" x="208" y="134" text-anchor="middle">25</text>
  <text class="fig-note" x="240" y="134" text-anchor="middle">9</text>
  <text class="fig-note" x="276" y="134" text-anchor="middle">40</text>
  <rect class="fig-line fig-focus" x="259" y="85" width="34" height="36" rx="3"/>
</svg>
```

```html figure=best
<svg viewBox="0 0 300 144" role="img" aria-label="A table for the line 1 plus 2 times km. Km: 1, 2, 3, 4, 5. Minutes: 4, 3, 7, 11, 10. Prediction: 3, 5, 7, 9, 11. Gap, prediction minus minutes: −1, 2, 0, −2, 1, which add to 0. Km times gap: −1, 4, 0, −8, 5, which add to 0. Gap times gap: 1, 4, 0, 4, 1, which add to 10.">
  <style>.best-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .best-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14">line: 1 + 2 × km</text>
  <text class="fig-note" x="276" y="14" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 20 H292"/>
  <text class="fig-note" x="8" y="36">km</text>
  <text class="fig-note" x="112" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="36" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="54">minutes</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="144" y="54" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">7</text>
  <text class="fig-note" x="208" y="54" text-anchor="middle">11</text>
  <text class="fig-note" x="240" y="54" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="72">prediction</text>
  <text class="fig-note" x="112" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="144" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="176" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="208" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">11</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-text" x="8" y="98">gap</text>
  <text class="fig-note" x="112" y="98" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="98" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="98" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="98" text-anchor="middle">-2</text>
  <text class="fig-note" x="240" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="276" y="98" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="116">km × gap</text>
  <text class="fig-note" x="112" y="116" text-anchor="middle">-1</text>
  <text class="fig-note" x="144" y="116" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="116" text-anchor="middle">-8</text>
  <text class="fig-note" x="240" y="116" text-anchor="middle">5</text>
  <text class="fig-text" x="276" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="134">gap × gap</text>
  <text class="fig-note" x="112" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="134" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="134" text-anchor="middle">0</text>
  <text class="fig-note" x="208" y="134" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="276" y="134" text-anchor="middle">10</text>
  <rect class="fig-line fig-focus" x="259" y="85" width="34" height="36" rx="3"/>
</svg>
```

```html figure=sums
<svg viewBox="0 0 300 102" role="img" aria-label="A table of the five deliveries and four sums. x, the km: 1, 2, 3, 4, 5, sum 15. y, the minutes: 4, 3, 7, 11, 10, sum 35. x times x: 1, 4, 9, 16, 25, sum 55. x times y: 4, 6, 21, 44, 50, sum 125. There are n = 5 rows.">
  <style>.sums-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .sums-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14">n = 5 rows</text>
  <text class="fig-note" x="276" y="14" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 20 H292"/>
  <text class="fig-note" x="8" y="36">x (km)</text>
  <text class="fig-note" x="112" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="36" text-anchor="middle">5</text>
  <text class="fig-text" x="276" y="36" text-anchor="middle">15</text>
  <text class="fig-note" x="8" y="54">y (minutes)</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="144" y="54" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="54" text-anchor="middle">7</text>
  <text class="fig-note" x="208" y="54" text-anchor="middle">11</text>
  <text class="fig-note" x="240" y="54" text-anchor="middle">10</text>
  <text class="fig-text" x="276" y="54" text-anchor="middle">35</text>
  <text class="fig-note" x="8" y="72">x × x</text>
  <text class="fig-note" x="112" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="144" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="208" y="72" text-anchor="middle">16</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">25</text>
  <text class="fig-text" x="276" y="72" text-anchor="middle">55</text>
  <text class="fig-note" x="8" y="90">x × y</text>
  <text class="fig-note" x="112" y="90" text-anchor="middle">4</text>
  <text class="fig-note" x="144" y="90" text-anchor="middle">6</text>
  <text class="fig-note" x="176" y="90" text-anchor="middle">21</text>
  <text class="fig-note" x="208" y="90" text-anchor="middle">44</text>
  <text class="fig-note" x="240" y="90" text-anchor="middle">50</text>
  <text class="fig-text" x="276" y="90" text-anchor="middle">125</text>
  <rect class="fig-line fig-focus" x="259" y="23" width="34" height="72" rx="3"/>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 266" role="img" aria-label="Top: the five deliveries with a dashed line at the mean distance, 3 km, and at the mean time, 7 minutes. The two lines cross at the point 3, 7. Two dots are above both means and two are below both. Bottom: a table. x minus 3: −2, −1, 0, 1, 2. y minus 7: −3, −4, 0, 4, 3. Their product: 6, 4, 0, 4, 6, sum 20. x minus 3, squared: 4, 1, 0, 1, 4, sum 10.">
  <style>.means-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .means-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .means-dot { fill: var(--fg); } .means-dash { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .means-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M60 140 H288 M60 140 V16"/>
  <path class="fig-line" d="M98 140 V144"/>
  <text class="fig-note" x="98" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M136 140 V144"/>
  <text class="fig-note" x="136" y="156" text-anchor="middle">2</text>
  <path class="fig-line" d="M174 140 V144"/>
  <text class="fig-note" x="174" y="156" text-anchor="middle">3</text>
  <path class="fig-line" d="M212 140 V144"/>
  <text class="fig-note" x="212" y="156" text-anchor="middle">4</text>
  <path class="fig-line" d="M250 140 V144"/>
  <text class="fig-note" x="250" y="156" text-anchor="middle">5</text>
  <path class="fig-line" d="M56 90 H60"/>
  <text class="fig-note" x="53" y="94" text-anchor="end">5</text>
  <path class="fig-line" d="M56 40 H60"/>
  <text class="fig-note" x="53" y="44" text-anchor="end">10</text>
  <text class="fig-note" x="66" y="22">min</text>
  <text class="fig-note" x="288" y="156" text-anchor="end">km</text>
  <path class="means-dash" d="M174 140 V20 M60 70 H288"/>
  <circle class="means-dot" cx="98" cy="100" r="3.5"/>
  <circle class="means-dot" cx="136" cy="110" r="3.5"/>
  <circle class="means-dot" cx="174" cy="70" r="3.5"/>
  <circle class="means-dot" cx="212" cy="30" r="3.5"/>
  <circle class="means-dot" cx="250" cy="40" r="3.5"/>
  <circle class="means-ring" cx="174" cy="70" r="7"/>
  <text class="fig-text" x="184" y="86">means (3, 7)</text>
  <text class="fig-note" x="222" y="60">both above</text>
  <text class="fig-note" x="66" y="86">both below</text>
  <text class="fig-note" x="284" y="178" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 184 H292"/>
  <text class="fig-note" x="8" y="200">x - 3</text>
  <text class="fig-note" x="98" y="200" text-anchor="middle">-2</text>
  <text class="fig-note" x="136" y="200" text-anchor="middle">-1</text>
  <text class="fig-note" x="174" y="200" text-anchor="middle">0</text>
  <text class="fig-note" x="212" y="200" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="200" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="218">y - 7</text>
  <text class="fig-note" x="98" y="218" text-anchor="middle">-3</text>
  <text class="fig-note" x="136" y="218" text-anchor="middle">-4</text>
  <text class="fig-note" x="174" y="218" text-anchor="middle">0</text>
  <text class="fig-note" x="212" y="218" text-anchor="middle">4</text>
  <text class="fig-note" x="250" y="218" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="236">product</text>
  <text class="fig-note" x="98" y="236" text-anchor="middle">6</text>
  <text class="fig-note" x="136" y="236" text-anchor="middle">4</text>
  <text class="fig-note" x="174" y="236" text-anchor="middle">0</text>
  <text class="fig-note" x="212" y="236" text-anchor="middle">4</text>
  <text class="fig-note" x="250" y="236" text-anchor="middle">6</text>
  <text class="fig-text" x="284" y="236" text-anchor="middle">20</text>
  <text class="fig-note" x="8" y="254">(x - 3)²</text>
  <text class="fig-note" x="98" y="254" text-anchor="middle">4</text>
  <text class="fig-note" x="136" y="254" text-anchor="middle">1</text>
  <text class="fig-note" x="174" y="254" text-anchor="middle">0</text>
  <text class="fig-note" x="212" y="254" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="254" text-anchor="middle">4</text>
  <text class="fig-text" x="284" y="254" text-anchor="middle">10</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 190" role="img" aria-label="The matrix X, with rows 1 1, 1 2, 1 3, 1 4 and 1 5, times the column theta, 2 and 1, minus the column y, 4, 3, 7, 11, 10, gives the column of gaps: −1, 1, −2, −5, −3. The sizes are 5 by 2, 2 by 1, 5 by 1 and 5 by 1. Each gap times itself, added: 1 + 1 + 4 + 25 + 9 = 40.">
  <style>.stack-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .stack-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M16 30 H12 V124 H16 M58 30 H62 V124 H58"/>
  <text class="fig-note" x="27" y="45" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="45" text-anchor="middle">1</text>
  <text class="fig-note" x="27" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="63" text-anchor="middle">2</text>
  <text class="fig-note" x="27" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="81" text-anchor="middle">3</text>
  <text class="fig-note" x="27" y="99" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="99" text-anchor="middle">4</text>
  <text class="fig-note" x="27" y="117" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="117" text-anchor="middle">5</text>
  <path class="fig-line" d="M80 57 H76 V97 H80 M100 57 H104 V97 H100"/>
  <text class="fig-note" x="90" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="90" y="90" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="81" text-anchor="middle">-</text>
  <path class="fig-line" d="M138 30 H134 V124 H138 M162 30 H166 V124 H162"/>
  <text class="fig-note" x="150" y="45" text-anchor="middle">4</text>
  <text class="fig-note" x="150" y="63" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="81" text-anchor="middle">7</text>
  <text class="fig-note" x="150" y="99" text-anchor="middle">11</text>
  <text class="fig-note" x="150" y="117" text-anchor="middle">10</text>
  <text class="fig-note" x="182" y="81" text-anchor="middle">=</text>
  <path class="fig-line fig-focus" d="M202 30 H198 V124 H202 M230 30 H234 V124 H230"/>
  <text class="fig-text" x="216" y="45" text-anchor="middle">-1</text>
  <text class="fig-text" x="216" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="216" y="81" text-anchor="middle">-2</text>
  <text class="fig-text" x="216" y="99" text-anchor="middle">-5</text>
  <text class="fig-text" x="216" y="117" text-anchor="middle">-3</text>
  <text class="fig-note" x="37" y="20" text-anchor="middle">X</text>
  <g transform="translate(90 15.6) skewX(-12)"><ellipse class="stack-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="stack-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="150" y="20" text-anchor="middle">y</text>
  <text class="fig-text" x="216" y="20" text-anchor="middle">gaps</text>
  <text class="fig-note" x="37" y="142" text-anchor="middle">5 × 2</text>
  <text class="fig-note" x="90" y="142" text-anchor="middle">2 × 1</text>
  <text class="fig-note" x="150" y="142" text-anchor="middle">5 × 1</text>
  <text class="fig-note" x="216" y="142" text-anchor="middle">5 × 1</text>
  <text class="fig-note" x="8" y="166">each gap times itself, added:</text>
  <text class="fig-note" x="8" y="182">1 + 1 + 4 + 25 + 9</text>
  <text class="fig-text" x="134" y="182">= 40</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 296" role="img" aria-label="Four rows of blocks, one for each term of the expansion. Each block is drawn with its number of rows at its left and its number of columns on top. Row 1: theta transposed, 1 by 2; X transposed, 2 by 5; X, 5 by 2; theta, 2 by 1. Row 2: theta transposed, 1 by 2; X transposed, 2 by 5; y, 5 by 1. Row 3: y transposed, 1 by 5; X, 5 by 2; theta, 2 by 1. Row 4: y transposed, 1 by 5; y, 5 by 1. In every row the columns of each block equal the rows of the next, and the product is 1 by 1, one number.">
  <style>.shapes-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .shapes-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .shapes-blk { fill: var(--surface); stroke: var(--muted); } .shapes-one { fill: var(--accent); stroke: var(--accent); } .shapes-sep { fill: none; stroke: var(--line); }</style>
  <rect class="shapes-blk" x="30" y="20" width="12" height="6"/>
  <text class="fig-note" x="36" y="16" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="27" text-anchor="end">1</text>
  <g transform="translate(33 39.6) skewX(-12)"><ellipse class="shapes-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="shapes-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="36.6" y="39">T</text>
  <rect class="shapes-blk" x="68" y="20" width="30" height="12"/>
  <text class="fig-note" x="83" y="16" text-anchor="middle">5</text>
  <text class="fig-note" x="64" y="30" text-anchor="end">2</text>
  <text class="fig-note" x="80" y="50" text-anchor="middle">X</text>
  <text class="fig-note" x="83.6" y="45">T</text>
  <rect class="shapes-blk" x="124" y="20" width="12" height="30"/>
  <text class="fig-note" x="130" y="16" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="39" text-anchor="end">5</text>
  <text class="fig-note" x="130" y="68" text-anchor="middle">X</text>
  <rect class="shapes-blk" x="162" y="20" width="6" height="12"/>
  <text class="fig-note" x="165" y="16" text-anchor="middle">1</text>
  <text class="fig-note" x="158" y="30" text-anchor="end">2</text>
  <g transform="translate(165 45.6) skewX(-12)"><ellipse class="shapes-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="shapes-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="188" y="30" text-anchor="middle">=</text>
  <rect class="shapes-one" x="212" y="20" width="6" height="6"/>
  <text class="fig-note" x="215" y="16" text-anchor="middle">1</text>
  <text class="fig-note" x="208" y="27" text-anchor="end">1</text>
  <path class="shapes-sep" d="M8 72 H292"/>
  <g transform="translate(0 -72)">
  <text class="fig-note" x="10" y="174" text-anchor="middle">-</text>
  <rect class="shapes-blk" x="30" y="164" width="12" height="6"/>
  <text class="fig-note" x="36" y="160" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="171" text-anchor="end">1</text>
  <g transform="translate(33 183.6) skewX(-12)"><ellipse class="shapes-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="shapes-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="36.6" y="183">T</text>
  <rect class="shapes-blk" x="68" y="164" width="30" height="12"/>
  <text class="fig-note" x="83" y="160" text-anchor="middle">5</text>
  <text class="fig-note" x="64" y="174" text-anchor="end">2</text>
  <text class="fig-note" x="80" y="194" text-anchor="middle">X</text>
  <text class="fig-note" x="83.6" y="189">T</text>
  <rect class="shapes-blk" x="124" y="164" width="6" height="30"/>
  <text class="fig-note" x="127" y="160" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="183" text-anchor="end">5</text>
  <text class="fig-note" x="127" y="212" text-anchor="middle">y</text>
  <text class="fig-note" x="150" y="174" text-anchor="middle">=</text>
  <rect class="shapes-one" x="174" y="164" width="6" height="6"/>
  <text class="fig-note" x="177" y="160" text-anchor="middle">1</text>
  <text class="fig-note" x="170" y="171" text-anchor="end">1</text>
  </g>
  <path class="shapes-sep" d="M8 144 H292"/>
  <g transform="translate(0 72)">
  <text class="fig-note" x="10" y="102" text-anchor="middle">-</text>
  <rect class="shapes-blk" x="30" y="92" width="30" height="6"/>
  <text class="fig-note" x="45" y="88" text-anchor="middle">5</text>
  <text class="fig-note" x="26" y="99" text-anchor="end">1</text>
  <text class="fig-note" x="42" y="116" text-anchor="middle">y</text>
  <text class="fig-note" x="45.6" y="111">T</text>
  <rect class="shapes-blk" x="86" y="92" width="12" height="30"/>
  <text class="fig-note" x="92" y="88" text-anchor="middle">2</text>
  <text class="fig-note" x="82" y="111" text-anchor="end">5</text>
  <text class="fig-note" x="92" y="140" text-anchor="middle">X</text>
  <rect class="shapes-blk" x="124" y="92" width="6" height="12"/>
  <text class="fig-note" x="127" y="88" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="102" text-anchor="end">2</text>
  <g transform="translate(127 117.6) skewX(-12)"><ellipse class="shapes-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="shapes-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="150" y="102" text-anchor="middle">=</text>
  <rect class="shapes-one" x="174" y="92" width="6" height="6"/>
  <text class="fig-note" x="177" y="88" text-anchor="middle">1</text>
  <text class="fig-note" x="170" y="99" text-anchor="end">1</text>
  </g>
  <path class="shapes-sep" d="M8 216 H292"/>
  <text class="fig-note" x="10" y="246" text-anchor="middle">+</text>
  <rect class="shapes-blk" x="30" y="236" width="30" height="6"/>
  <text class="fig-note" x="45" y="232" text-anchor="middle">5</text>
  <text class="fig-note" x="26" y="243" text-anchor="end">1</text>
  <text class="fig-note" x="42" y="260" text-anchor="middle">y</text>
  <text class="fig-note" x="45.6" y="255">T</text>
  <rect class="shapes-blk" x="86" y="236" width="6" height="30"/>
  <text class="fig-note" x="89" y="232" text-anchor="middle">1</text>
  <text class="fig-note" x="82" y="255" text-anchor="end">5</text>
  <text class="fig-note" x="89" y="284" text-anchor="middle">y</text>
  <text class="fig-note" x="112" y="246" text-anchor="middle">=</text>
  <rect class="shapes-one" x="136" y="236" width="6" height="6"/>
  <text class="fig-note" x="139" y="232" text-anchor="middle">1</text>
  <text class="fig-note" x="132" y="243" text-anchor="end">1</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">one number</text>
</svg>
```

```html figure=mid
<svg viewBox="0 0 300 144" role="img" aria-label="Two products for the line 2 plus km. Top: the row y transposed times X, which is 35, 125, times the column theta, 2 and 1, gives 70 + 125 = 195. Bottom: the row theta transposed, 2, 1, times the column X transposed times y, 35 and 125, gives 70 + 125 = 195. The two results are the same number.">
  <style>.mid-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .mid-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="54" y="20" text-anchor="middle">y</text>
  <text class="fig-note" x="58" y="15">T</text>
  <text class="fig-note" x="68" y="20" text-anchor="middle">X</text>
  <g transform="translate(130 15.6) skewX(-12)"><ellipse class="mid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="mid-thn" d="M-2.2 0 H2.2"/></g>
  <path class="fig-line" d="M28 36 H24 V54 H28 M92 36 H96 V54 H92"/>
  <text class="fig-note" x="44" y="49" text-anchor="middle">35</text>
  <text class="fig-note" x="76" y="49" text-anchor="middle">125</text>
  <path class="fig-line" d="M116 26 H112 V64 H116 M144 26 H148 V64 H144"/>
  <text class="fig-note" x="130" y="41" text-anchor="middle">2</text>
  <text class="fig-note" x="130" y="58" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="49">= 70 + 125</text>
  <text class="fig-text" x="238" y="49">= 195</text>
  <path class="fig-line" d="M8 76 H292"/>
  <g transform="translate(58 87.6) skewX(-12)"><ellipse class="mid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="mid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="61.6" y="87">T</text>
  <text class="fig-note" x="123" y="92" text-anchor="middle">X</text>
  <text class="fig-note" x="127" y="87">T</text>
  <text class="fig-note" x="137" y="92" text-anchor="middle">y</text>
  <path class="fig-line" d="M28 108 H24 V126 H28 M92 108 H96 V126 H92"/>
  <text class="fig-note" x="44" y="121" text-anchor="middle">2</text>
  <text class="fig-note" x="76" y="121" text-anchor="middle">1</text>
  <path class="fig-line" d="M116 98 H112 V136 H116 M144 98 H148 V136 H144"/>
  <text class="fig-note" x="130" y="113" text-anchor="middle">35</text>
  <text class="fig-note" x="130" y="130" text-anchor="middle">125</text>
  <text class="fig-note" x="160" y="121">= 70 + 125</text>
  <text class="fig-text" x="238" y="121">= 195</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 160" role="img" aria-label="A 2 by 2 grid. Its rows are labelled theta 0 and theta 1, and so are its columns. The cells hold the numbers 5, 15, 15 and 55, and under each number the two parameters it is multiplied by: 5 with theta 0 times theta 0, 15 with theta 0 times theta 1, 15 with theta 1 times theta 0, and 55 with theta 1 times theta 1. The first row and the first column are outlined: the three cells that contain theta 0.">
  <style>.grid-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .grid-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .grid-cell { fill: var(--surface); stroke: var(--muted); }</style>
  <g transform="translate(133 21.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="136.3" y="28.5">0</text>
  <g transform="translate(72 56.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="75.3" y="63.5">0</text>
  <rect class="grid-cell" x="96" y="34" width="84" height="46"/>
  <text class="fig-text" x="138" y="52" text-anchor="middle">5</text>
  <g transform="translate(116 65.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="119.3" y="72.5">0</text>
  <text class="fig-note" x="138" y="70" text-anchor="middle">×</text>
  <g transform="translate(150 65.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.3" y="72.5">0</text>
  <rect class="grid-cell" x="180" y="34" width="84" height="46"/>
  <text class="fig-text" x="222" y="52" text-anchor="middle">15</text>
  <g transform="translate(200 65.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="203.3" y="72.5">0</text>
  <text class="fig-note" x="222" y="70" text-anchor="middle">×</text>
  <g transform="translate(234 65.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="237.3" y="72.5">1</text>
  <g transform="translate(217 21.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="220.3" y="28.5">1</text>
  <g transform="translate(72 102.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="75.3" y="109.5">1</text>
  <rect class="grid-cell" x="96" y="80" width="84" height="46"/>
  <text class="fig-text" x="138" y="98" text-anchor="middle">15</text>
  <g transform="translate(116 111.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="119.3" y="118.5">1</text>
  <text class="fig-note" x="138" y="116" text-anchor="middle">×</text>
  <g transform="translate(150 111.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="153.3" y="118.5">0</text>
  <rect class="grid-cell" x="180" y="80" width="84" height="46"/>
  <text class="fig-text" x="222" y="98" text-anchor="middle">55</text>
  <g transform="translate(200 111.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="203.3" y="118.5">1</text>
  <text class="fig-note" x="222" y="116" text-anchor="middle">×</text>
  <g transform="translate(234 111.6) skewX(-12)"><ellipse class="grid-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="grid-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="237.3" y="118.5">1</text>
  <rect class="fig-line fig-focus" x="93" y="31" width="174" height="52" rx="3"/>
  <rect class="fig-line fig-focus" x="93" y="31" width="90" height="98" rx="3"/>
  <text class="fig-note" x="8" y="61">row</text>
  <text class="fig-note" x="180" y="12" text-anchor="middle">column</text>
  <text class="fig-note" x="150" y="150" text-anchor="middle">term = number × row × column</text>
</svg>
```

```html figure=spread
<svg viewBox="0 0 300 188" role="img" aria-label="Two panels. Left: the five deliveries at 1 to 5 km with their one best line; the determinant of X transposed times X is 50. Right: five deliveries all at 3 km, with times 4, 3, 7, 11 and 10, and three different lines through the point 3 km, 7 minutes. The three lines have the same cost, and the determinant is 0.">
  <style>.spread-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .spread-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .spread-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M16 132 H136 M16 132 V24"/>
  <path class="fig-line" d="M36 132 V136"/>
  <text class="fig-note" x="36" y="147" text-anchor="middle">1</text>
  <path class="fig-line" d="M76 132 V136"/>
  <text class="fig-note" x="76" y="147" text-anchor="middle">3</text>
  <path class="fig-line" d="M116 132 V136"/>
  <text class="fig-note" x="116" y="147" text-anchor="middle">5</text>
  <path class="fig-line fig-focus" d="M21 118.5 L126 24"/>
  <circle class="spread-dot" cx="36" cy="96" r="3"/>
  <circle class="spread-dot" cx="56" cy="105" r="3"/>
  <circle class="spread-dot" cx="76" cy="69" r="3"/>
  <circle class="spread-dot" cx="96" cy="33" r="3"/>
  <circle class="spread-dot" cx="116" cy="42" r="3"/>
  <path class="fig-line" d="M168 132 H288 M168 132 V24"/>
  <path class="fig-line" d="M188 132 V136"/>
  <text class="fig-note" x="188" y="147" text-anchor="middle">1</text>
  <path class="fig-line" d="M228 132 V136"/>
  <text class="fig-note" x="228" y="147" text-anchor="middle">3</text>
  <path class="fig-line" d="M268 132 V136"/>
  <text class="fig-note" x="268" y="147" text-anchor="middle">5</text>
  <path class="fig-line" d="M178 114 L278 24"/>
  <path class="fig-line" d="M178 69 L278 69"/>
  <path class="fig-line" d="M178 35.2 L278 102.8"/>
  <circle class="spread-dot" cx="228" cy="96" r="3"/>
  <circle class="spread-dot" cx="228" cy="105" r="3"/>
  <circle class="spread-dot" cx="228" cy="69" r="3"/>
  <circle class="spread-dot" cx="228" cy="33" r="3"/>
  <circle class="spread-dot" cx="228" cy="42" r="3"/>
  <text class="fig-text" x="74" y="14" text-anchor="middle">distances differ</text>
  <text class="fig-text" x="226" y="14" text-anchor="middle">all at 3 km</text>
  <text class="fig-note" x="74" y="164" text-anchor="middle">one best line</text>
  <text class="fig-note" x="226" y="164" text-anchor="middle">these lines tie</text>
  <text class="fig-note" x="74" y="180" text-anchor="middle">determinant 50</text>
  <text class="fig-note" x="226" y="180" text-anchor="middle">determinant 0</text>
  <text class="fig-note" x="136" y="147" text-anchor="end">km</text>
  <text class="fig-note" x="288" y="147" text-anchor="end">km</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 190" role="img" aria-label="Three rows, each showing a surface cut in two directions through a point where it is flat. Minimum: both cuts are U shapes, so the point is the lowest in both directions. Maximum: both cuts are upside-down U shapes. Saddle: one cut is a U and the other an upside-down U, so the point is lowest in one direction and highest in the other.">
  <style>.kinds-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .kinds-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .kinds-low { fill: var(--accent); } .kinds-dot { fill: var(--fg); } .kinds-sep { fill: none; stroke: var(--line); }</style>
  <text class="fig-note" x="140" y="14" text-anchor="middle">one direction</text>
  <text class="fig-note" x="236" y="14" text-anchor="middle">another</text>
  <text class="fig-text" x="8" y="54">minimum</text>
  <path class="fig-line fig-focus" d="M110 34 Q140 82 170 34"/>
  <path class="fig-line" d="M126 58 H154"/>
  <circle class="kinds-low" cx="140" cy="58" r="3"/>
  <path class="fig-line fig-focus" d="M206 34 Q236 82 266 34"/>
  <path class="fig-line" d="M222 58 H250"/>
  <circle class="kinds-low" cx="236" cy="58" r="3"/>
  <path class="kinds-sep" d="M8 78 H292"/>
  <text class="fig-note" x="8" y="110">maximum</text>
  <path class="fig-line" d="M110 122 Q140 74 170 122"/>
  <path class="fig-line" d="M126 98 H154"/>
  <circle class="kinds-dot" cx="140" cy="98" r="3"/>
  <path class="fig-line" d="M206 122 Q236 74 266 122"/>
  <path class="fig-line" d="M222 98 H250"/>
  <circle class="kinds-dot" cx="236" cy="98" r="3"/>
  <path class="kinds-sep" d="M8 134 H292"/>
  <text class="fig-note" x="8" y="166">saddle</text>
  <path class="fig-line" d="M110 146 Q140 194 170 146"/>
  <path class="fig-line" d="M126 170 H154"/>
  <circle class="kinds-dot" cx="140" cy="170" r="3"/>
  <path class="fig-line" d="M206 178 Q236 130 266 178"/>
  <path class="fig-line" d="M222 154 H250"/>
  <circle class="kinds-dot" cx="236" cy="154" r="3"/>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 198" role="img" aria-label="The cost seen from above, drawn against the intercept, from −5 to 7, and the line's slope, from 0 to 4. Three closed contour lines, long and thin, ring the lowest point at intercept 1 and slope 2, where J is 1. The contours are at J = 1.5, 2.5 and 4. The line 2 plus km, at intercept 2 and slope 1, sits on the outer contour, where J is 4.">
  <style>.bowl-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .bowl-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .bowl-low { fill: var(--accent); } .bowl-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M40 160 H290 M40 160 V20"/>
  <path class="fig-line" d="M60.8 160 V164"/>
  <text class="fig-note" x="60.8" y="176" text-anchor="middle">-4</text>
  <path class="fig-line" d="M102.5 160 V164"/>
  <text class="fig-note" x="102.5" y="176" text-anchor="middle">-2</text>
  <path class="fig-line" d="M144.2 160 V164"/>
  <text class="fig-note" x="144.2" y="176" text-anchor="middle">0</text>
  <path class="fig-line" d="M185.8 160 V164"/>
  <text class="fig-note" x="185.8" y="176" text-anchor="middle">2</text>
  <path class="fig-line" d="M227.5 160 V164"/>
  <text class="fig-note" x="227.5" y="176" text-anchor="middle">4</text>
  <path class="fig-line" d="M269.2 160 V164"/>
  <text class="fig-note" x="269.2" y="176" text-anchor="middle">6</text>
  <path class="fig-line" d="M36 125 H40"/>
  <text class="fig-note" x="33" y="129" text-anchor="end">1</text>
  <path class="fig-line" d="M36 90 H40"/>
  <text class="fig-note" x="33" y="94" text-anchor="end">2</text>
  <path class="fig-line" d="M36 55 H40"/>
  <text class="fig-note" x="33" y="59" text-anchor="end">3</text>
  <text class="fig-note" x="290" y="192" text-anchor="end">intercept</text>
  <text class="fig-note" x="46" y="14">line's slope</text>
  <path class="fig-line" d="M213.8 112.7 L213.8 111.8 L213.4 110.7 L212.6 109.4 L211.4 108 L209.9 106.4 L208.1 104.8 L205.9 103 L203.4 101.1 L200.7 99.1 L197.6 97.1 L194.3 95 L190.8 92.9 L187.1 90.7 L183.2 88.6 L179.2 86.4 L175.1 84.3 L170.9 82.2 L166.6 80.2 L162.4 78.3 L158.1 76.4 L153.9 74.6 L149.8 73 L145.8 71.5 L142 70.1 L138.3 68.9 L134.9 67.9 L131.6 67 L128.6 66.3 L125.9 65.8 L123.5 65.4 L121.4 65.3 L119.7 65.3 L118.3 65.5 L117.2 65.9 L116.5 66.5 L116.2 67.3 L116.2 68.2 L116.6 69.3 L117.4 70.6 L118.6 72 L120.1 73.6 L121.9 75.2 L124.1 77 L126.6 78.9 L129.3 80.9 L132.4 82.9 L135.7 85 L139.2 87.1 L142.9 89.3 L146.8 91.4 L150.8 93.6 L154.9 95.7 L159.1 97.8 L163.4 99.8 L167.6 101.7 L171.9 103.6 L176.1 105.4 L180.2 107 L184.2 108.5 L188 109.9 L191.7 111.1 L195.1 112.1 L198.4 113 L201.4 113.7 L204.1 114.2 L206.5 114.6 L208.6 114.7 L210.3 114.7 L211.7 114.5 L212.8 114.1 L213.5 113.5 L213.8 112.7 Z"/>
  <path class="fig-line" d="M249.6 129.4 L249.5 127.7 L248.8 125.8 L247.4 123.6 L245.4 121.2 L242.8 118.5 L239.6 115.6 L235.9 112.5 L231.6 109.2 L226.8 105.8 L221.5 102.3 L215.8 98.7 L209.7 95 L203.3 91.2 L196.6 87.5 L189.6 83.8 L182.4 80.1 L175.2 76.5 L167.8 73 L160.4 69.6 L153.1 66.4 L145.8 63.4 L138.7 60.6 L131.8 58 L125.1 55.6 L118.8 53.5 L112.8 51.7 L107.2 50.2 L102 48.9 L97.3 48 L93.2 47.4 L89.5 47.2 L86.5 47.2 L84 47.6 L82.2 48.3 L81 49.3 L80.4 50.6 L80.5 52.3 L81.2 54.2 L82.6 56.4 L84.6 58.8 L87.2 61.5 L90.4 64.4 L94.1 67.5 L98.4 70.8 L103.2 74.2 L108.5 77.7 L114.2 81.3 L120.3 85 L126.7 88.8 L133.4 92.5 L140.4 96.2 L147.6 99.9 L154.8 103.5 L162.2 107 L169.6 110.4 L176.9 113.6 L184.2 116.6 L191.3 119.4 L198.2 122 L204.9 124.4 L211.2 126.5 L217.2 128.3 L222.8 129.8 L228 131.1 L232.7 132 L236.8 132.6 L240.5 132.8 L243.5 132.8 L246 132.4 L247.8 131.7 L249 130.7 L249.6 129.4 Z"/>
  <path class="fig-line" d="M284.6 145.7 L284.5 143.4 L283.5 140.6 L281.6 137.5 L278.8 134.1 L275.1 130.3 L270.6 126.2 L265.3 121.8 L259.2 117.2 L252.4 112.4 L244.9 107.4 L236.9 102.2 L228.2 97 L219.1 91.8 L209.6 86.5 L199.8 81.2 L189.7 76 L179.4 70.9 L169 66 L158.5 61.2 L148.1 56.7 L137.9 52.4 L127.8 48.4 L118 44.7 L108.6 41.4 L99.6 38.4 L91.1 35.8 L83.2 33.7 L75.9 31.9 L69.3 30.6 L63.4 29.8 L58.3 29.4 L54 29.5 L50.5 30 L47.9 31 L46.2 32.5 L45.4 34.3 L45.5 36.6 L46.5 39.4 L48.4 42.5 L51.2 45.9 L54.9 49.7 L59.4 53.8 L64.7 58.2 L70.8 62.8 L77.6 67.6 L85.1 72.6 L93.1 77.8 L101.8 83 L110.9 88.2 L120.4 93.5 L130.2 98.8 L140.3 104 L150.6 109.1 L161 114 L171.5 118.8 L181.9 123.3 L192.1 127.6 L202.2 131.6 L212 135.3 L221.4 138.6 L230.4 141.6 L238.9 144.2 L246.8 146.3 L254.1 148.1 L260.7 149.4 L266.6 150.2 L271.7 150.6 L276 150.5 L279.5 150 L282.1 149 L283.8 147.5 L284.6 145.7 Z"/>
  <circle class="bowl-low" cx="165" cy="90" r="4"/>
  <circle class="bowl-dot" cx="185.8" cy="125" r="3"/>
  <text class="fig-text" x="292" y="34" text-anchor="end">lowest: J = 1</text>
  <path class="fig-line" d="M177 39 L166 85"/>
  <text class="fig-note" x="48" y="150">line 2 + km: J = 4</text>
  <path class="fig-line" d="M168 142 L181.8 127"/>
</svg>
```

```html figure=same
<svg viewBox="0 0 300 144" role="img" aria-label="The normal equation of the five deliveries with each number named. The 2 by 2 matrix holds 5, the number of rows; 15, the sum of x, twice; and 55, the sum of x times x. It multiplies the column theta 0, theta 1. On the right is the column 35, the sum of y, and 125, the sum of x times y.">
  <style>.same-th { fill: none; stroke: var(--fg); stroke-width: 1.1; } .same-thn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <path class="fig-line" d="M108 50 H104 V96 H108 M160 50 H164 V96 H160"/>
  <text class="fig-text" x="120" y="68" text-anchor="middle">5</text>
  <text class="fig-text" x="146" y="68" text-anchor="middle">15</text>
  <text class="fig-text" x="120" y="88" text-anchor="middle">15</text>
  <text class="fig-text" x="146" y="88" text-anchor="middle">55</text>
  <path class="fig-line" d="M176 50 H172 V96 H176 M194 50 H198 V96 H194"/>
  <g transform="translate(181 63.6) skewX(-12)"><ellipse class="same-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="same-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="184.3" y="70.5">0</text>
  <g transform="translate(181 81.6) skewX(-12)"><ellipse class="same-thn" cx="0" cy="0" rx="2.2" ry="4.6"/><path class="same-thn" d="M-2.2 0 H2.2"/></g>
  <text class="fig-note" x="184.3" y="88.5">1</text>
  <text class="fig-note" x="210" y="78" text-anchor="middle">=</text>
  <path class="fig-line" d="M226 50 H222 V96 H226 M258 50 H262 V96 H258"/>
  <text class="fig-text" x="242" y="68" text-anchor="middle">35</text>
  <text class="fig-text" x="242" y="88" text-anchor="middle">125</text>
  <text class="fig-note" x="8" y="16">rows, n</text>
  <path class="fig-line" d="M40 20 L114 57"/>
  <text class="fig-note" x="118" y="16">sum of x</text>
  <path class="fig-line" d="M146 20 V56"/>
  <text class="fig-note" x="8" y="134">sum of x</text>
  <path class="fig-line" d="M50 124 L112 91"/>
  <text class="fig-note" x="104" y="134">sum of x × x</text>
  <path class="fig-line" d="M146 124 V92"/>
  <text class="fig-note" x="292" y="16" text-anchor="end">sum of y</text>
  <path class="fig-line" d="M260 20 L246 57"/>
  <text class="fig-note" x="292" y="134" text-anchor="end">sum of x × y</text>
  <path class="fig-line" d="M256 124 L246 92"/>
</svg>
```
