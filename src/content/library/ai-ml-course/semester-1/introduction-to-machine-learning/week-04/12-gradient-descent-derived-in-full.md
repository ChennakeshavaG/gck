---
title: "[Draft] Gradient descent, derived in full"
date: 2026-11-21
description: "Every line of algebra behind gradient descent, each with its reason and a check on five deliveries: the slope of the cost in each parameter, why a small step against the gradient lowers the cost, how large the learning rate may be, and why the walk ends where the closed form lands."
---

Gradient descent finds the parameters $\theta$ of a line by repeating one update: move every parameter a little way against the slope of the cost $J(\theta)$. [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) gives the idea, the update rule and the learning rate, and [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) derives the slope in a few lines. This page is the long version of those two posts. It has the same results with every line of algebra written out, the reason each line is allowed, and each step repeated on numbers small enough to check by hand. The steps between the main lines are added here from ordinary calculus.

```figure
data
The five deliveries with the trial line 2 + x, and, dashed, the best line 1 + 2x, where the walk has to end.
```

The data is the five deliveries of those posts: the distance in kilometres, $x$, and the time taken in minutes, $y$. Two lines are used all the way through. The trial line is $\hat{y} = 2 + x$, so $\theta_0 = 2$ and $\theta_1 = 1$. It does not fit yet, so its slopes are not zero, and every formula is tested on it. The best line is $\hat{y} = 1 + 2x$, so a walk that works must end at $\theta_0 = 1$ and $\theta_1 = 2$.

## What is being derived, and the plan

```figure
plan
The plan. Part one builds the gradient from one row upwards. Part two works out what a step against the gradient does to the cost.
```

The cost of a line is half the average of its squared errors ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)):

$$
J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

Here $n$ is the number of rows, $x^{(i)}$ and $y^{(i)}$ are the distance and the time of row $i$, and $h_\theta(x^{(i)}) = \theta_0 + \theta_1 x^{(i)}$ is the line's prediction for that row. The error of row $i$ is the prediction minus the actual value. It is written $u^{(i)}$, as in the post on the gradient:

$$
u^{(i)} = \theta_0 + \theta_1 x^{(i)} - y^{(i)}
$$

[The closed form solution, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/) calls the same quantity the gap, with the same symbol. For the trial line the five errors are $-1$, $1$, $-2$, $-5$ and $-3$.

Gradient descent repeats this update for every parameter $\theta_j$, where $\alpha$ is the learning rate and $:=$ means "becomes":

$$
\theta_j := \theta_j - \alpha \frac{\partial J}{\partial \theta_j}
$$

Four statements are derived.

1. The slope of the cost in a parameter is the average, over the rows, of error times that parameter's input: $\frac{1}{n} \sum u^{(i)} x_j^{(i)}$. All the slopes together are the gradient, $\frac{1}{n} X^T (X\theta - y)$.
2. A step against the gradient lowers the cost when the learning rate is small enough, and no other direction lowers it faster.
3. On the cost of a line with one parameter, a U-shaped curve, every step multiplies the distance to the lowest point by a fixed number. For the deliveries that number is $1 - 2\alpha$, so the walk converges for every $\alpha$ between 0 and 1 and diverges for every $\alpha$ above 1.
4. The walk can only come to rest where the gradient is zero, which is the point that the closed form solution computes.

The algebra uses two rules for sums and five rules for derivatives. They carry the names that the post on the closed form gives them, sum rules 1 and 2 and derivative rules 1 to 5, and that post gives the reason for each one. Here each rule is stated again where it is first used, with a check on numbers wherever the rule is not plain at a glance.

## The cost for one row first

The cost adds up over the rows, so the derivation starts with a single row. The factor $1/(2n)$ is $1/n$ times $1/2$, and a constant factor can be moved inside a sum (sum rule 1, which rests on $c\,a + c\,b = c\,(a + b)$):

$$
\begin{aligned}
J(\theta) &= \frac{1}{2n} \sum_{i=1}^{n} \left( u^{(i)} \right)^2 \\
&= \frac{1}{n} \cdot \frac{1}{2} \sum_{i=1}^{n} \left( u^{(i)} \right)^2 \\
&= \frac{1}{n} \sum_{i=1}^{n} \frac{1}{2} \left( u^{(i)} \right)^2
\end{aligned}
$$

Line 2 splits the factor in two. Line 3 moves the half inside the sum, onto each row. The quantity under the sum is given a name, the **row cost**:

$$
J^{(i)}(\theta) = \frac{1}{2} \left( u^{(i)} \right)^2
$$

The cost $J$ is then the mean of the row costs. For the trial line the row costs are half of 1, 1, 4, 25 and 9, which is 0.5, 0.5, 2, 12.5 and 4.5. They add to 20, and their mean is $20 / 5 = 4$, the cost of the trial line.

The row used for every one-row check is the fourth delivery, 4 km in 11 minutes. Its error is $\theta_0 + 4\theta_1 - 11$. On the trial line the prediction is $2 + 4 = 6$, the error is $6 - 11 = -5$, and the row cost is $25 / 2 = 12.5$.

### Refresher: a derivative is a slope

The derivative of a function at a point is the slope of its curve there: how far the output rises for each unit that the input moves, measured over a move so small that the curve is as good as straight ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)). It can always be estimated without any rule, by moving the input a little and dividing the change in the output by the move. For $f(t) = t^2$ at $t = 3$: moving $t$ to 3.01 moves $f$ from 9 to 9.0601, a rise of 0.0601 over a run of 0.01, which is a slope of 6.01. The exact slope is 6, and the estimate comes closer as the run shrinks. Every formula below is checked this way.

### Refresher: a partial derivative

The row cost has two inputs, $\theta_0$ and $\theta_1$, so it has two slopes. A **partial derivative**, written with a curly $\partial$, is the slope along one input while the others are held fixed, as in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). It is worked out like any derivative, with the other inputs treated as constants. For $f(a, b) = a^2 b$ at $a = 3$ and $b = 2$, where $f = 18$:

- Holding $b$ fixed, $f$ is $2a^2$, with slope $2 \times 2a = 12$. The check: $3.01^2 \times 2 = 18.1202$, a rise of 0.1202 over a run of 0.01, which is 12.02.
- Holding $a$ fixed, $f$ is $9b$, with slope 9. The check: $9 \times 2.01 = 18.09$, a rise of 0.09 over 0.01, which is 9.

## Its derivative with respect to $\theta_0$, step by step

```figure
chain
The row of 4 km in 11 minutes, as a chain. A change in a parameter reaches the row cost through the prediction and the error, and the rates along the way multiply.
```

The row cost is built in layers: the parameters give the prediction, the prediction gives the error, and the error gives the row cost. Each arrow in the figure is one layer, with the rate at which a change passes through it. The derivation below does the same in symbols. It needs four rules.

- **Derivative rule 1: a constant has derivative 0.** It does not change when the input changes.
- **Derivative rule 2: $c\,t$ has derivative $c$.** When $t$ grows by 1, $c\,t$ grows by $c$. For $4t$: from $t = 1$ to $t = 2$ it goes from 4 to 8.
- **Derivative rule 3: a constant factor stays in front.** $c\,f$ changes $c$ times as fast as $f$. With $f = t^2$ at $t = 3$, the slope of $f$ is 6 and the slope of $\frac{1}{2} t^2$ is 3. The check: $\frac{1}{2} \times 3.01^2 = 4.53005$, a rise of 0.03005 from 4.5 over a run of 0.01, which is 3.005.
- **Derivative rule 5: $t^2$ has derivative $2t$.** This is the power rule for a square. The check at $t = 3$ is the one in the refresher above: 6.01 against $2 \times 3 = 6$.

Derivative rule 4, on sums, comes in with the inner layer below.

The fifth tool is the **chain rule**, the rule for a function inside a function: differentiate the outer one, differentiate the inner one, and multiply. For a square whose inside $u$ depends on $t$:

$$
\frac{d}{dt}\, u^2 = 2u \, \frac{du}{dt}
$$

It is allowed because rates multiply. If $u$ changes 3 times as fast as $t$, and $u^2$ changes $2u$ times as fast as $u$, then $u^2$ changes $2u \times 3$ times as fast as $t$. For $u = 3t + 1$ at $t = 1$: $u = 4$, and the rule gives $2 \times 4 \times 3 = 24$. The check: at $t = 1.01$, $u = 4.03$ and $u^2 = 16.2409$, a rise of 0.2409 over a run of 0.01, which is 24.09.

[The closed form solution, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/) has the same refresher on the chain rule.

Now the row cost, differentiated in $\theta_0$ with $\theta_1$ held fixed:

$$
\begin{aligned}
\frac{\partial J^{(i)}}{\partial \theta_0} &= \frac{\partial}{\partial \theta_0} \left[ \frac{1}{2} \left( u^{(i)} \right)^2 \right] \\
&= \frac{1}{2} \, \frac{\partial}{\partial \theta_0} \left( u^{(i)} \right)^2 \\
&= \frac{1}{2} \cdot 2\, u^{(i)} \, \frac{\partial u^{(i)}}{\partial \theta_0} \\
&= u^{(i)} \, \frac{\partial u^{(i)}}{\partial \theta_0}
\end{aligned}
$$

1. Line 1 is the definition of the row cost.
2. Line 2 keeps the constant factor $\frac{1}{2}$ in front (derivative rule 3).
3. Line 3 is the chain rule. The outer function is the square, whose derivative is twice its inside (derivative rule 5). The inner function is the error, whose derivative is still to be found.
4. Line 4 multiplies $\frac{1}{2}$ by 2, which is 1.

The inner layer is the error. It is a sum of three terms, and **derivative rule 4** says that the derivative of a sum is the sum of the derivatives, because the change of a total is the total of the changes of its parts. The same holds with a minus sign.

$$
\begin{aligned}
\frac{\partial u^{(i)}}{\partial \theta_0} &= \frac{\partial}{\partial \theta_0} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) \\
&= \frac{\partial \theta_0}{\partial \theta_0} + \frac{\partial \left( \theta_1 x^{(i)} \right)}{\partial \theta_0} - \frac{\partial y^{(i)}}{\partial \theta_0} \\
&= 1 + 0 - 0 \\
&= 1
\end{aligned}
$$

1. Line 2 takes the three terms one at a time (derivative rule 4).
2. Line 3 gives each term its derivative. The term $\theta_0$ is $1 \times \theta_0$, so derivative rule 2 gives 1. The term $\theta_1 x^{(i)}$ has no $\theta_0$ in it: $\theta_1$ is held fixed and $x^{(i)}$ is a number from the data, so the term is a constant and derivative rule 1 gives 0. The term $y^{(i)}$ is also a number from the data, so it gives 0 as well.

Putting the inner layer into line 4 above:

$$
\frac{\partial J^{(i)}}{\partial \theta_0} = u^{(i)} \times 1 = u^{(i)}
$$

The slope of a row cost in the intercept is the error of that row.

On the fourth delivery the error is $-5$, so the formula says the row cost changes $-5$ times as fast as $\theta_0$. The check moves $\theta_0$ from 2 to 2.01: the prediction becomes 6.01, the error $-4.99$ and the row cost $4.99^2 / 2 = 12.45005$. That is a fall of 0.04995 from 12.5 over a run of 0.01, a slope of $-4.995$.

The sign carries the direction. A negative error means the line is below the dot. Raising the intercept lifts the line towards the dot, so the row cost falls as $\theta_0$ rises, and the slope is negative.

## With respect to $\theta_1$, and where the extra $x$ comes from

```figure
tilt
The same change of 1 made to each parameter of the line 2 + x. Raising the intercept lifts every prediction by 1. Raising the line's slope lifts the prediction at x km by x.
```

The outer layer does not depend on which parameter is being moved, so the first four lines are the same with $\theta_1$ in place of $\theta_0$:

$$
\frac{\partial J^{(i)}}{\partial \theta_1} = u^{(i)} \, \frac{\partial u^{(i)}}{\partial \theta_1}
$$

The inner layer changes, because a different term of the error now holds the parameter:

$$
\begin{aligned}
\frac{\partial u^{(i)}}{\partial \theta_1} &= \frac{\partial}{\partial \theta_1} \left( \theta_0 + \theta_1 x^{(i)} - y^{(i)} \right) \\
&= \frac{\partial \theta_0}{\partial \theta_1} + \frac{\partial \left( \theta_1 x^{(i)} \right)}{\partial \theta_1} - \frac{\partial y^{(i)}}{\partial \theta_1} \\
&= 0 + x^{(i)} - 0 \\
&= x^{(i)}
\end{aligned}
$$

Now $\theta_0$ is the one held fixed, so it is a constant and gives 0 (derivative rule 1). The term $\theta_1 x^{(i)}$ is the constant $x^{(i)}$ times $\theta_1$, so derivative rule 2 gives $x^{(i)}$. The term $y^{(i)}$ gives 0 as before. So

$$
\frac{\partial J^{(i)}}{\partial \theta_1} = u^{(i)} \, x^{(i)}
$$

The slope of a row cost in the line's slope is the error of that row times its distance.

The extra $x^{(i)}$ is the rate at which $\theta_1$ moves this row's prediction. The figure shows it: the intercept is added to every prediction as it is, so a change in it reaches every row at full size. The line's slope is multiplied by the distance first, so a change in it reaches the row at 4 km four times over and the row at 1 km once. A row with a large $x$ is moved further by a change in $\theta_1$, so its error counts for more in that parameter's slope.

On the fourth delivery the formula gives $-5 \times 4 = -20$. The check moves $\theta_1$ from 1 to 1.01: the prediction becomes $2 + 1.01 \times 4 = 6.04$, the error $-4.96$ and the row cost $4.96^2 / 2 = 12.3008$. That is a fall of 0.1992 over a run of 0.01, a slope of $-19.92$. The two results, $-5$ and $-20$, are the bottom lines of the chain figure. The first delivery, 1 km in 4 minutes, has an error of $3 - 4 = -1$, and both of its slopes are $-1$, because its distance is 1.

## From one row to all rows: the derivative of a sum

```figure
table
The trial line, row by row. The mean of the errors and the mean of error times km, outlined, are the two slopes of the cost. The last column is the row cost, and its mean is J.
```

The cost is the mean of the row costs, so its slope is built from theirs with two rules already used: a constant factor stays in front, and the derivative of a sum is the sum of the derivatives. Derivative rule 4 was stated for the three terms of an error. It holds for any number of terms, because a sum of $n$ terms is a sum of two terms, the first $n - 1$ and the last, and the rule can be applied again to the first part until single terms are left.

A check of derivative rule 4 on numbers, with $f(t) = t^2 + 5t$ at $t = 3$: the two parts have slopes 6 and 5, so the rule says 11. Moving $t$ to 3.01 moves $f$ from 24 to $9.0601 + 15.05 = 24.1101$, a rise of 0.1101 over a run of 0.01, which is 11.01.

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_0} &= \frac{\partial}{\partial \theta_0} \left[ \frac{1}{n} \sum_{i=1}^{n} J^{(i)} \right] \\
&= \frac{1}{n} \, \frac{\partial}{\partial \theta_0} \sum_{i=1}^{n} J^{(i)} \\
&= \frac{1}{n} \sum_{i=1}^{n} \frac{\partial J^{(i)}}{\partial \theta_0} \\
&= \frac{1}{n} \sum_{i=1}^{n} u^{(i)}
\end{aligned}
$$

1. Line 1 writes the cost as the mean of the row costs.
2. Line 2 keeps the constant $1/n$ in front (derivative rule 3). The number of rows does not change when a parameter changes.
3. Line 3 moves the derivative inside the sum, onto each row cost (derivative rule 4).
4. Line 4 puts in the slope of one row cost, from the section on $\theta_0$.

The same four lines with $\theta_1$ end in the slope of one row cost in $\theta_1$:

$$
\frac{\partial J}{\partial \theta_1} = \frac{1}{n} \sum_{i=1}^{n} u^{(i)} \, x^{(i)}
$$

With the error written out in full, these are the two formulas of the post on the gradient:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_0} &= \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) \\
\frac{\partial J}{\partial \theta_1} &= \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x^{(i)}
\end{aligned}
$$

The slope of the cost in the intercept is the mean error. The slope of the cost in the line's slope is the mean of error times distance.

On the trial line the table gives the two sums, $-10$ and $-40$:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_0} &= \frac{-10}{5} = -2 \\
\frac{\partial J}{\partial \theta_1} &= \frac{-40}{5} = -8
\end{aligned}
$$

Both can be checked without any calculus, by moving one parameter a little and working the cost out again from its definition. The line $2.01 + x$ has a cost of 3.98005, a change of $-0.01995$ from 4, and the line $2 + 1.01x$ has a cost of 3.92055, a change of $-0.07945$. Divided by the run of 0.01, the measured slopes are $-1.995$ and $-7.945$, close to $-2$ and $-8$. Both slopes are negative, so raising either parameter of the trial line lowers its cost.

## Where the half goes, and what would change without it

The half is used up in one place: line 4 of the derivation for one row, where it meets the 2 that the square brings down, and $\frac{1}{2} \times 2 = 1$. That is its only job. It is put into the cost so that the slope comes out as error times input, with no stray factor.

Without the half the cost would be the plain mean of the squared errors, which is $2J$. A constant factor stays in front of a derivative (derivative rule 3), so every slope would be twice as large:

$$
\frac{\partial}{\partial \theta_j} \left( 2J \right) = 2 \, \frac{\partial J}{\partial \theta_j}
$$

| | With the half | Without it |
| --- | --- | --- |
| Cost of the trial line | 4 | 8 |
| Its two slopes | $-2$, $-8$ | $-4$, $-16$ |
| Slopes at the best line | 0, 0 | 0, 0 |
| After one step | 2.2, 1.8 | 2.4, 2.6 |

The last row is the intercept and the line's slope after one step from the trial line with $\alpha = 0.1$: the lines $2.2 + 1.8x$ and $2.4 + 2.6x$. Three things follow from the table.

- **The lowest point does not move.** Twice zero is zero, so both costs have zero slopes at the same parameters. Halving every height of a surface leaves its lowest point where it was.
- **Every step is twice as long for the same $\alpha$.** The update subtracts $\alpha$ times the slope, and the slope has doubled. Gradient descent without the half and with a rate of $\alpha / 2$ makes exactly the steps of gradient descent with the half and a rate of $\alpha$.
- **The largest safe learning rate is halved.** The limits worked out later are limits on $\alpha$ times the curvature, the slope of the slope, which doubles as well, so the limits halve.

So the half changes the scale of $\alpha$ and nothing else. The lowest value of the cost changes too, from 1 to 2 for the deliveries, but gradient descent never uses the value of the cost, only its slopes.

The $1/n$ in front can be read the same way. Without it the slopes would be sums over the rows, $n$ times as large, and they would grow with every row added. A data set made of the same five deliveries twice has sums of $-20$ and $-80$ on the trial line, and means of $-2$ and $-8$, as before. Dividing by $n$ makes the slopes averages, so the slopes, and the learning rate that suits them, do not grow with the number of rows.

## The general parameter $\theta_j$, and the trick $x_0 = 1$

```figure
ones
The prediction for the delivery of 4 km as two products. The intercept is given an input that is always 1, so both parameters have the same form.
```

The two derivations above differ in one line, the derivative of the error, which came out as 1 for the intercept and as $x^{(i)}$ for the line's slope. One extra input turns them into a single derivation. Every row is given an input $x_0$ that is always 1, and the prediction becomes a sum of products, parameter times input ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). With $d$ features:

$$
\begin{aligned}
h_\theta(x^{(i)}) &= \sum_{k=0}^{d} \theta_k \, x_k^{(i)} \\
&= \theta_0 x_0^{(i)} + \theta_1 x_1^{(i)} + \ldots + \theta_d x_d^{(i)}
\end{aligned}
$$

Here $x_k^{(i)}$ is the value of feature $k$ in row $i$, and $x_0^{(i)} = 1$ in every row. The letter $k$ counts the terms of one prediction, and $i$ counts the rows. For the deliveries $d = 1$ and $x_1$ is the distance, so the sum is $\theta_0 \times 1 + \theta_1 x$, the line as before.

Let $\theta_j$ be any one of the parameters. The outer layer of the derivation is unchanged. The inner layer, written out for $d = 2$ and $j = 1$ so that every term can be seen:

$$
\begin{aligned}
&\frac{\partial}{\partial \theta_1} \left( \theta_0 x_0^{(i)} + \theta_1 x_1^{(i)} + \theta_2 x_2^{(i)} - y^{(i)} \right) \\
&= 0 + x_1^{(i)} + 0 - 0 \\
&= x_1^{(i)}
\end{aligned}
$$

The terms with $\theta_0$ and $\theta_2$ do not contain $\theta_1$. They are held fixed, so each is a constant and gives 0 (derivative rule 1). The one term that contains $\theta_1$ is the constant $x_1^{(i)}$ times $\theta_1$, and gives $x_1^{(i)}$ (derivative rule 2). The same happens for any $d$ and any $j$: every term with $k \neq j$ gives 0, the term with $k = j$ gives $x_j^{(i)}$, and $y^{(i)}$ gives 0.

$$
\frac{\partial u^{(i)}}{\partial \theta_j} = x_j^{(i)}
$$

The outer layer and the average over the rows then give one formula for every parameter:

$$
\frac{\partial J}{\partial \theta_j} = \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

For $j = 0$ the input is 1, and the formula is the mean error, the result for the intercept. For $j = 1$ it is the mean of error times distance. The factor $x_j^{(i)}$ is called the feature's contribution: it is how strongly row $i$ feels a change in $\theta_j$. The intercept no longer needs a derivation of its own, which is what the extra input is for.

A check with a third parameter. Suppose the model also had a column $x_2$ holding the distance squared, 1, 4, 9, 16 and 25, which [polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) adds to fit a curve. With $\theta_2 = 0$ the predictions and the errors of the trial line are unchanged, and the formula gives the slope for $\theta_2$ from the same five errors. The errors $-1$, $1$, $-2$, $-5$ and $-3$ times the squares 1, 4, 9, 16 and 25 are $-1$, $4$, $-18$, $-80$ and $-75$:

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_2} &= \frac{1}{5} \left( -1 + 4 - 18 - 80 - 75 \right) \\
&= \frac{-170}{5} = -34
\end{aligned}
$$

The three slopes are $-2$, $-8$ and $-34$. They grow with the size of the numbers in each column, which is one reason columns are brought to the same scale before gradient descent ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)).

Put into the update rule, the formula gives the step that the loop runs:

$$
\theta_j := \theta_j - \alpha \, \frac{1}{n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)}
$$

## All the partial derivatives at once: the gradient as $\frac{1}{n} X^T (X\theta - y)$

```figure
stack
Both slopes of the cost at the trial line from one list of errors. Each row of products is the errors times one column of the data, and its sum divided by 5 is one slope.
```

The **gradient** is the column that holds one partial derivative per parameter, in the same order as $\theta$, as in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). It is written $\nabla J$, read "nabla J"; the post on the closed form writes the same column as $\partial J / \partial \theta$. For two parameters:

$$
\nabla J = \begin{bmatrix} \partial J / \partial \theta_0 \\ \partial J / \partial \theta_1 \end{bmatrix}
$$

At the trial line it is $(-2, -8)$. Each entry answers one question: how fast the cost changes when that parameter alone is moved. A later section shows that the entries together also give the change in the cost for a move in any direction.

All the entries have the same form, the errors times one column of the data, added and divided by $n$. A matrix product does exactly that for every column at once. Three objects are needed, each explained in full in [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/):

- $X$, the design matrix, with one row per delivery, a first column of ones (the input $x_0$) and a column of distances. It is $5 \times 2$.
- $\theta$, the column of parameters, and $y$, the column of actual times.
- $X^T$, the transpose of $X$: its rows are the columns of $X$. It is $2 \times 5$, a row of ones above a row of distances.

A matrix product works row by column: each entry of the result is a row of the left factor times a column of the right, multiplied pair by pair and added. The derivation takes three steps.

**Step 1: the errors.** Row $i$ of $X$ is $(1, x^{(i)})$, so row $i$ of $X\theta$ is $1 \times \theta_0 + x^{(i)} \times \theta_1$, the prediction for row $i$. Subtracting $y$ entry by entry gives the column of errors:

$$
u = X\theta - y
$$

**Step 2: errors times each column, added.** Entry $j$ of $X^T u$ is row $j$ of $X^T$ times the column $u$. Row $j$ of $X^T$ is column $j$ of $X$, the values of input $j$ in every row. So

$$
\text{entry } j \text{ of } X^T u = \sum_{i=1}^{n} x_j^{(i)} \, u^{(i)}
$$

**Step 3: divide by $n$.** That sum, divided by $n$, is the formula for $\partial J / \partial \theta_j$ from the previous section. It holds for every $j$, so the whole column is

$$
\nabla J = \frac{1}{n} \, X^T (X\theta - y)
$$

For the trial line, with the errors of the figure:

$$
\begin{aligned}
\nabla J &= \frac{1}{5} \begin{bmatrix} 1 & 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 & 5 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \\ -2 \\ -5 \\ -3 \end{bmatrix} \\
&= \frac{1}{5} \begin{bmatrix} -10 \\ -40 \end{bmatrix} = \begin{bmatrix} -2 \\ -8 \end{bmatrix}
\end{aligned}
$$

The post on the closed form reaches the same expression by another road: it writes the whole cost with matrices, expands it and differentiates each term with matrix rules. Here the expression was put together entry by entry from the partial derivatives. The two agree, and both give $(-2, -8)$ on the trial line.

The matrix form is what a program runs. In Python with numpy, where `@` is the matrix product, one iteration of gradient descent is two lines:

```python
grad = X.T @ (X @ theta - y) / n   # every slope, from one list of errors
theta = theta - alpha * grad       # every parameter, updated together
```

That ends part one of the plan. Part two asks what the update does to the cost.

## Why step against the gradient: the cost after a small step, worked out

```figure
arrow
A close view of the contour map around the trial line. The two curves are the two sides of the ring of cost 4, which is too long and thin to fit in the frame. The gradient points straight out of the ring, towards higher cost, and the step of gradient descent goes the opposite way.
```

The update moves the parameters by $-\alpha$ times the gradient. Two things have to be shown: that a move in this direction lowers the cost, and that no other direction lowers it faster. Both come out of one exact formula for the cost after any move.

### The cost after any move

Move $\theta_0$ by an amount $a$ and $\theta_1$ by an amount $b$. The prediction for row $i$ was $\theta_0 + \theta_1 x^{(i)}$ and becomes $(\theta_0 + a) + (\theta_1 + b)\,x^{(i)}$, so it changes by

$$
w^{(i)} = a + b\,x^{(i)}
$$

The actual value $y^{(i)}$ does not change, so the error of the row changes by the same amount, from $u^{(i)}$ to $u^{(i)} + w^{(i)}$. The new row cost is half the square of that. The square of a sum of two numbers is found by multiplying it out:

$$
\begin{aligned}
(r + s)^2 &= (r + s)(r + s) \\
&= r\,r + r\,s + s\,r + s\,s \\
&= r^2 + 2rs + s^2
\end{aligned}
$$

Here $r$ and $s$ stand for any two numbers. A check with $r = -5$ and $s = 0.04$: $25 - 0.4 + 0.0016$ is 24.6016, which is $4.96^2$. Used on the new error, with $r = u^{(i)}$ and $s = w^{(i)}$:

$$
\begin{aligned}
&\frac{1}{2} \left( u^{(i)} + w^{(i)} \right)^2 \\
&= \frac{1}{2} \left( \left( u^{(i)} \right)^2 + 2\,u^{(i)} w^{(i)} + \left( w^{(i)} \right)^2 \right) \\
&= \frac{1}{2} \left( u^{(i)} \right)^2 + u^{(i)} w^{(i)} + \frac{1}{2} \left( w^{(i)} \right)^2
\end{aligned}
$$

The first term is the old row cost. The new cost is the mean of the new row costs. To keep the lines short, the sums below are written without their limits; each runs over the rows, $i = 1$ to $n$.

$$
\begin{aligned}
&J(\theta_0 + a,\, \theta_1 + b) \\
&= \frac{1}{n} \sum \left[ \frac{1}{2} \left( u^{(i)} \right)^2 + u^{(i)} w^{(i)} + \frac{1}{2} \left( w^{(i)} \right)^2 \right] \\
&= \frac{1}{n} \sum \frac{1}{2} \left( u^{(i)} \right)^2 + \frac{1}{n} \sum u^{(i)} w^{(i)} \\
&\quad + \frac{1}{n} \sum \frac{1}{2} \left( w^{(i)} \right)^2 \\
&= J(\theta_0, \theta_1) + \frac{1}{n} \sum u^{(i)} w^{(i)} \\
&\quad + \frac{1}{2n} \sum \left( w^{(i)} \right)^2
\end{aligned}
$$

1. The first step puts in the three terms of each new row cost.
2. The second step splits the sum into three sums. This is sum rule 2: adding row by row gives the same total as adding each kind of term separately, because numbers can be added in any order.
3. The third step names the first sum, which is the old cost, and takes the constant $\frac{1}{2}$ out of the last sum (sum rule 1).

The middle term holds the two slopes of the cost. With $w^{(i)} = a + b\,x^{(i)}$ written out:

$$
\begin{aligned}
&\frac{1}{n} \sum u^{(i)} w^{(i)} \\
&= \frac{1}{n} \sum u^{(i)} \left( a + b\,x^{(i)} \right) \\
&= \frac{1}{n} \sum \left( a\,u^{(i)} + b\,u^{(i)} x^{(i)} \right) \\
&= a \cdot \frac{1}{n} \sum u^{(i)} + b \cdot \frac{1}{n} \sum u^{(i)} x^{(i)} \\
&= a\,\frac{\partial J}{\partial \theta_0} + b\,\frac{\partial J}{\partial \theta_1}
\end{aligned}
$$

1. The first step writes $w^{(i)}$ out.
2. The second multiplies the bracket out.
3. The third splits the sum in two (sum rule 2) and takes out $a$ and $b$, which are the same in every row (sum rule 1).
4. The fourth recognises the two means: they are the slopes of the cost from part one.

Write $g_0$ and $g_1$ for the two slopes, the entries of the gradient. The result is the cost after any move, with nothing left out:

$$
\begin{aligned}
&J(\theta_0 + a,\, \theta_1 + b) \\
&= J(\theta_0, \theta_1) + a\,g_0 + b\,g_1 \\
&\quad + \frac{1}{2n} \sum \left( a + b\,x^{(i)} \right)^2
\end{aligned}
$$

It has two parts after the old cost. The **slope part**, $a\,g_0 + b\,g_1$, is each move times the slope in its parameter. The **square part** is half the mean of the squared changes in the predictions.

Two checks on the trial line, where $J = 4$, $g_0 = -2$ and $g_1 = -8$.

- With $a = 0.01$ and $b = 0$, every prediction changes by 0.01. The slope part is $0.01 \times (-2) = -0.02$ and the square part is $5 \times 0.0001 / 10 = 0.00005$. The formula gives $4 - 0.02 + 0.00005$, which is 3.98005, the cost of the line $2.01 + x$ found earlier.
- With $a = 0$ and $b = 0.01$, the predictions change by $0.01\,x^{(i)}$, whose squares add to $0.0001 \times 55 = 0.0055$. The slope part is $-0.08$ and the square part is 0.00055. The formula gives $4 - 0.08 + 0.00055$, which is 3.92055, the cost of the line $2 + 1.01x$.

When the move shrinks, the slope part and the square part shrink at different speeds. The slope part is proportional to the move, and the square part to the square of the move. A move ten times smaller has a slope part ten times smaller and a square part a hundred times smaller: for $a = 0.001$ they are $-0.002$ and 0.0000005. So for a small enough move the slope part decides whether the cost goes up or down. The square part is a sum of squares, so it is never negative: it can only add to the cost.

### The direction that makes the slope part negative

The slope part is negative for certain if each move has the opposite sign to its slope. The simplest such choice is the update rule itself, a move of $-\alpha$ times each slope:

$$
\begin{aligned}
a &= -\alpha\,g_0, \qquad b = -\alpha\,g_1 \\
a\,g_0 + b\,g_1 &= -\alpha\,g_0^2 - \alpha\,g_1^2 \\
&= -\alpha \left( g_0^2 + g_1^2 \right)
\end{aligned}
$$

A square is never negative and $\alpha$ is positive, so the slope part is negative unless both slopes are zero. This is the reason for the minus sign in the update rule. Each parameter also does the right thing on its own: where its slope is positive it is lowered, and where its slope is negative it is raised, as the post on gradient descent shows with a slope of $+1.73$ and a slope of $-1.73$.

On the trial line $g_0^2 + g_1^2 = 4 + 64 = 68$, so the slope part of a step is $-68\alpha$.

### No direction of the same length does better

Many moves have a negative slope part. On the trial line, raising the intercept alone does, and so does raising the line's slope alone. The move against the gradient is the one with the most negative slope part among all moves of the same length. The length of a move $(a, b)$ is its L2 norm, $\sqrt{a^2 + b^2}$ ([The L1 and L2 norms, in depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/)). The proof rests on one identity, which holds for any four numbers:

$$
\begin{aligned}
&(a\,g_0 + b\,g_1)^2 + (a\,g_1 - b\,g_0)^2 \\
&= (a^2 + b^2)(g_0^2 + g_1^2)
\end{aligned}
$$

It is checked by multiplying out the two squares on the left with the rule for $(r + s)^2$:

$$
\begin{aligned}
(a\,g_0 + b\,g_1)^2 &= a^2 g_0^2 + 2\,a\,b\,g_0\,g_1 + b^2 g_1^2 \\
(a\,g_1 - b\,g_0)^2 &= a^2 g_1^2 - 2\,a\,b\,g_0\,g_1 + b^2 g_0^2
\end{aligned}
$$

Added together, the two middle terms cancel, and the four terms that remain are $a^2 g_0^2 + a^2 g_1^2 + b^2 g_0^2 + b^2 g_1^2$. Multiplying out $(a^2 + b^2)(g_0^2 + g_1^2)$ gives the same four terms. A check with the move $(1, 0)$ and the gradient $(-2, -8)$: the left side is $(-2)^2 + (-8)^2 = 68$ and the right side is $1 \times 68$.

The second square on the left is never negative. Leaving it out can only make the left side smaller:

$$
(a\,g_0 + b\,g_1)^2 \le (a^2 + b^2)(g_0^2 + g_1^2)
$$

Write $L$ for the length of the move and $\|\nabla J\|_2$ for the length of the gradient, $\sqrt{g_0^2 + g_1^2}$. The inequality says the square of the slope part is at most $L^2$ times $\|\nabla J\|_2^2$. A number whose square is at most $m^2$ lies between $-m$ and $m$, so

$$
a\,g_0 + b\,g_1 \ge -L\,\|\nabla J\|_2
$$

No move of length $L$ has a slope part below that. The move against the gradient reaches it. A move of length $L$ against the gradient is $(a, b) = -\frac{L}{\|\nabla J\|_2}\,(g_0, g_1)$, and its slope part is

$$
\begin{aligned}
a\,g_0 + b\,g_1 &= -\frac{L}{\|\nabla J\|_2} \left( g_0^2 + g_1^2 \right) \\
&= -\frac{L}{\|\nabla J\|_2}\, \|\nabla J\|_2^2 \\
&= -L\,\|\nabla J\|_2
\end{aligned}
$$

So the direction against the gradient is the direction of steepest descent, and the direction of the gradient itself is the direction of steepest climb. On the trial line $\|\nabla J\|_2 = \sqrt{68} \approx 8.25$. Three moves of length 0.01, with the change in cost that each one makes:

- The intercept only, a move of $(0.01, 0)$: the slope part is $-0.02$, and the cost changes by $-0.01995$.
- The line's slope only, a move of $(0, 0.01)$: the slope part is $-0.08$, and the cost changes by $-0.07945$.
- Against the gradient, a move of $(0.0024, 0.0097)$: the slope part is $-0.0825$, and the cost changes by $-0.0819$.

The third move is the gradient $(-2, -8)$ with its signs turned round, divided by its length 8.25 and multiplied by 0.01.

The proof above is for two parameters. The same statement holds for any number of parameters. It is the Cauchy-Schwarz inequality of linear algebra.

### The gradient is at right angles to the contour ring

A contour ring joins the points of equal cost ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)). Along the ring the cost does not change. For a small enough move the slope part decides the change, so in the direction in which the ring runs the slope part must be zero: $a\,g_0 + b\,g_1 = 0$. On the trial line that direction is $(4, -1)$: $4 \times (-2)$ is $-8$, $(-1) \times (-8)$ is $+8$, and the two add to 0. Two directions whose pair by pair products add to zero are at right angles to each other. This is a fact of geometry, used here without proof, as the post on the closed form uses it for the name of the normal equation. So the gradient crosses its ring at a right angle, on a map that uses the same scale on both axes, as the figure shows, and the step of gradient descent, which is the gradient turned round, does too.

### The cost after one step of gradient descent

Putting the move of gradient descent, $a = -\alpha g_0$ and $b = -\alpha g_1$, into the formula for the cost after any move gives the cost after one step. The change in the prediction of row $i$ is $w^{(i)} = -\alpha \left( g_0 + g_1 x^{(i)} \right)$, and its square is $\alpha^2 \left( g_0 + g_1 x^{(i)} \right)^2$:

$$
\begin{aligned}
J_{\text{after}} &= J - \alpha \left( g_0^2 + g_1^2 \right) \\
&\quad + \alpha^2 \cdot \frac{1}{2n} \sum \left( g_0 + g_1 x^{(i)} \right)^2
\end{aligned}
$$

On the trial line $g_0 + g_1 x^{(i)}$ is $-2 - 8x^{(i)}$, which is $-10$, $-18$, $-26$, $-34$ and $-42$ for the five rows. The squares are 100, 324, 676, 1156 and 1764, they add to 4020, and $4020 / 10 = 402$. So

$$
J_{\text{after}} = 4 - 68\,\alpha + 402\,\alpha^2
$$

With $\alpha = 0.1$ this is $4 - 6.8 + 4.02 = 1.22$. The post on the gradient makes this step by hand: the line moves to $2.2 + 1.8x$ and the cost falls from 4 to 1.22.

## Why the step must be small: the one-parameter bowl solved exactly

The cost after one step from the trial line is $4 - 68\alpha + 402\alpha^2$. Decide what happens to it as $\alpha$ grows from 0 before looking at the figure.

```figure
after
The cost after one step from the trial line, for every learning rate up to 0.2. The dashed straight line is what the slope alone predicts. The curve is what happens.
```

The slope part, $-68\alpha$, is the dashed straight line: the fall that the gradient promises. The square part, $402\alpha^2$, bends the curve away from it. Three rates show the three outcomes. In the table, "fall" is the size of the slope part, $68\alpha$, and "rise" is the square part, $402\alpha^2$. The cost after the step is 4, minus the fall, plus the rise.

| Rate | Fall | Rise | Cost |
| --- | --- | --- | --- |
| 0.02 | 1.36 | 0.16 | 2.80 |
| 0.1 | 6.8 | 4.02 | 1.22 |
| 0.2 | 13.6 | 16.08 | 6.48 |

At a small rate the square part is slight and the cost falls nearly as far as the slope promises. At 0.1 the square part has taken back more than half of the promised fall. At 0.2 it is larger than the slope part, and the cost rises from 4 to 6.48. The gradient describes the surface at one point only. A long step leaves the neighbourhood where that description holds.

The step lowers the cost when the two parts add to less than zero:

$$
\begin{aligned}
-68\,\alpha + 402\,\alpha^2 &< 0 \\
402\,\alpha^2 &< 68\,\alpha \\
402\,\alpha &< 68 \\
\alpha &< \frac{68}{402} \approx 0.169
\end{aligned}
$$

Line 2 adds $68\alpha$ to both sides. Line 3 divides both sides by $\alpha$, which keeps the direction of the inequality because $\alpha$ is positive. Line 4 divides by 402. So from the trial line a first step lowers the cost for every rate below about 0.169, and raises it for every rate above.

That limit belongs to one step from one point. To see what a rate does over a whole walk, the walk has to be solved, and with one parameter it can be solved exactly.

### The bowl

The one-parameter case is the one that the post on gradient descent uses: lines that pass through $(3, 7)$, the mean distance and the mean time. Such a line predicts $\hat{y} = 7 + \theta_1 (x - 3)$, and its slope $\theta_1$ is its only parameter. For one row, write $p = x - 3$ for its distance measured from 3 km and $q = y - 7$ for its time measured from 7 minutes. The row index is left off $p$ and $q$ to keep the lines short.

| km | p | q | p times q |
| --- | --- | --- | --- |
| 1 | $-2$ | $-3$ | 6 |
| 2 | $-1$ | $-4$ | 4 |
| 3 | 0 | 0 | 0 |
| 4 | 1 | 4 | 4 |
| 5 | 2 | 3 | 6 |

The squares of $p$ add to $4 + 1 + 0 + 1 + 4 = 10$, the products add to 20, and the squares of $q$ add to $9 + 16 + 0 + 16 + 9 = 50$. The error of a row is $7 + \theta_1 p - y$, which is $\theta_1 p - q$. The cost:

$$
\begin{aligned}
J(\theta_1) &= \frac{1}{2n} \sum \left( \theta_1 p - q \right)^2 \\
&= \frac{1}{2n} \sum \left( \theta_1^2 p^2 - 2\,\theta_1 p\,q + q^2 \right) \\
&= \frac{1}{2n} \left( \theta_1^2 \sum p^2 - 2\,\theta_1 \sum p\,q + \sum q^2 \right) \\
&= \frac{1}{10} \left( 10\,\theta_1^2 - 40\,\theta_1 + 50 \right) \\
&= \theta_1^2 - 4\,\theta_1 + 5 \\
&= \left( \theta_1^2 - 4\,\theta_1 + 4 \right) + 1 \\
&= (\theta_1 - 2)^2 + 1
\end{aligned}
$$

1. Line 2 multiplies out the square by the rule for the square of a sum, with a minus sign on the second number.
2. Line 3 splits the sum and takes out $\theta_1^2$ and $-2\theta_1$, which are the same in every row (sum rules 2 and 1).
3. Line 4 puts in the three sums, 10, 20 and 50, and $n = 5$.
4. Line 5 divides each term by 10.
5. Line 6 writes 5 as $4 + 1$. Line 7 recognises $\theta_1^2 - 4\theta_1 + 4$ as $(\theta_1 - 2)^2$, by the same rule for a square read backwards. This is called completing the square.

The curve is a U with its lowest point at $\theta_1 = 2$, where the cost is 1. Its slope, by derivative rules 5, 2, 1 and 4 on line 5:

$$
\frac{dJ}{d\theta_1} = 2\,\theta_1 - 4 = 2\,(\theta_1 - 2)
$$

The $d$ is the plain $d$ of an ordinary derivative, because there is one parameter. A check against the formula of part one: at $\theta_1 = 0$ every prediction is 7, the errors are $-q$, and the mean of error times the input $p$ is $-20 / 5 = -4$, which is $2 \times (0 - 2)$.

### One step, exactly

The update rule on this curve, with $\theta_{\text{old}}$ for the value before a step and $\theta_{\text{new}}$ for the value after it:

$$
\begin{aligned}
\theta_{\text{new}} &= \theta_{\text{old}} - \alpha \cdot 2\,(\theta_{\text{old}} - 2) \\
\theta_{\text{new}} - 2 &= (\theta_{\text{old}} - 2) - 2\alpha\,(\theta_{\text{old}} - 2) \\
\theta_{\text{new}} - 2 &= (1 - 2\alpha)\,(\theta_{\text{old}} - 2)
\end{aligned}
$$

1. Line 1 is the update rule with the slope of this curve put in.
2. Line 2 subtracts 2 from both sides, so that each side measures a distance from the lowest point.
3. Line 3 takes out the common factor $\theta_{\text{old}} - 2$: one of it minus $2\alpha$ of it is $(1 - 2\alpha)$ of it.

Every step multiplies the distance to the lowest point by $1 - 2\alpha$. The start does not appear in that factor, and neither does the number of steps already made. After $k$ steps the distance has been multiplied $k$ times, so with $\theta_{\text{start}}$ for the starting value and $\theta_k$ for the value after $k$ steps:

$$
\theta_k - 2 = (1 - 2\alpha)^k \, (\theta_{\text{start}} - 2)
$$

With $\alpha = 0.25$ the factor is 0.5, and from the flat line, $\theta_1 = 0$:

| Step | Line's slope | Distance from 2 |
| --- | --- | --- |
| 0 | 0 | $-2$ |
| 1 | 1 | $-1$ |
| 2 | 1.5 | $-0.5$ |
| 3 | 1.75 | $-0.25$ |

Each row can be checked from the update rule: at $\theta_1 = 1$ the slope of $J$ is $2 \times (1 - 2) = -2$, and $1 - 0.25 \times (-2) = 1.5$. The cost is $(\theta_1 - 2)^2 + 1$, which is 5, 2, 1.25 and 1.0625 at these four points. Its height above the lowest cost, $J - 1$, is the square of the distance, so it is multiplied by $(1 - 2\alpha)^2$ each step: 4, 1, 0.25, 0.0625.

## The largest learning rate that still converges

```figure
decay
The distance from the lowest point after each step, for four learning rates, on one scale. A bar below the line means the slope is still under 2, and a bar above means the walk has jumped past it.
```

The walk converges when the distance $(1 - 2\alpha)^k (\theta_{\text{start}} - 2)$ shrinks towards zero as $k$ grows. A walk that starts exactly at 2 is already there, so take a start that is not 2. Multiplying again and again by a number shrinks towards zero exactly when the size of that number is below 1: $0.5^k$ and $(-0.5)^k$ shrink, $1^k$ stays at 1, $(-1)^k$ flips between 1 and $-1$ for ever, and $1.2^k$ and $(-1.2)^k$ grow without limit. So the walk converges exactly when

$$
-1 < 1 - 2\alpha < 1
$$

Each half is solved on its own:

$$
\begin{aligned}
1 - 2\alpha &< 1 & \qquad -1 &< 1 - 2\alpha \\
-2\alpha &< 0 & \qquad 2\alpha &< 2 \\
\alpha &> 0 & \qquad \alpha &< 1
\end{aligned}
$$

On the left, line 2 subtracts 1 from both sides, and line 3 divides by $-2$. Dividing an inequality by a negative number turns it round, as $-4 < 0$ becomes $2 > 0$. On the right, line 2 adds $2\alpha$ and 1 to both sides, and line 3 divides by 2. So on this curve the walk converges for every learning rate between 0 and 1. The sign of the factor decides how.

| Rate | Factor | The walk |
| --- | --- | --- |
| below 0.5 | 0 to 1 | stops short each step, converges |
| 0.5 | 0 | lands on 2 in one step |
| 0.5 to 1 | $-1$ to 0 | jumps past and lands closer, converges |
| 1 | $-1$ | jumps past and lands as far away, never settles |
| above 1 | below $-1$ | jumps past and lands further away, diverges |

A positive factor keeps the walk on one side of the lowest point. A negative factor changes the sign of the distance at every step, so the walk lands on alternate sides. The four strips of the figure are the factors 0.9, 0.5, $-0.5$ and $-1.2$. With $\alpha = 1.1$ the distance goes $-2$, $2.4$, $-2.88$, $3.456$, and the cost goes 5, 6.76, 9.29, 12.94.

### Any bowl with one parameter

The same three lines work for any U-shaped curve of the form

$$
J(t) = \frac{c}{2}\,(t - t^*)^2 + m
$$

Here $t$ is the parameter, $t^*$ is where the lowest point is, $m$ is the lowest cost, and $c$ is a positive number that says how sharply the curve bends. The slope is $c\,(t - t^*)$, by the chain rule with the inside $t - t^*$, and one step gives

$$
t_{\text{new}} - t^* = (1 - \alpha c)\,(t_{\text{old}} - t^*)
$$

The walk converges exactly when $-1 < 1 - \alpha c < 1$, which is $0 < \alpha < 2 / c$ by the same two solutions as above. The number $c$ is the slope of the slope: the slope $c\,(t - t^*)$ rises by $c$ for each unit of $t$. It is the second derivative of the curve, the derivative of its derivative, and is often called the **curvature**. For the deliveries $c = 2$ and the limit is $2 / 2 = 1$. A more sharply bent curve has a larger $c$ and a smaller limit, so the rate that suits one data set can make another diverge. Without the half in the cost, $c$ would be 4 and the limit 0.5.

### With two parameters

With the intercept and the line's slope both free, the same argument runs with a matrix in place of the number $c$. Write $\theta^*$ for the best parameters, $(1, 2)$, and $H$ for the matrix $\frac{1}{n} X^T X$. For the deliveries $X^T X$ has the rows $(5, 15)$ and $(15, 55)$, so $H$ has the rows $(1, 3)$ and $(3, 11)$. The gradient can be written with the distance from the lowest point:

$$
\begin{aligned}
\nabla J &= \frac{1}{n}\, X^T (X\theta - y) \\
&= \frac{1}{n} \left( X^T X \theta - X^T y \right) \\
&= \frac{1}{n} \left( X^T X \theta - X^T X \theta^* \right) \\
&= \frac{1}{n}\, X^T X\, (\theta - \theta^*) \\
&= H\,(\theta - \theta^*)
\end{aligned}
$$

1. Line 2 multiplies the bracket out. Matrix products obey the distributive law.
2. Line 3 uses the normal equation, $X^T X \theta^* = X^T y$, which the post on the closed form derives: it is the statement that the gradient is zero at $\theta^*$.
3. Line 4 takes the common left factor $X^T X$ out, and line 5 names $\frac{1}{n} X^T X$.

A check on the trial line, where $\theta - \theta^*$ is $(2 - 1, 1 - 2)$, which is $(1, -1)$: the first row of $H$ gives $1 - 3 = -2$ and the second gives $3 - 11 = -8$, the gradient. This is the one-parameter slope $c\,(t - t^*)$ with a matrix where the curvature was. One step is then

$$
\begin{aligned}
\theta_{\text{new}} - \theta^* &= (\theta_{\text{old}} - \theta^*) - \alpha\,H\,(\theta_{\text{old}} - \theta^*) \\
&= (I - \alpha H)\,(\theta_{\text{old}} - \theta^*)
\end{aligned}
$$

Here $I$ is the identity matrix, which leaves a column unchanged. Every step multiplies the distance from the lowest point by the matrix $I - \alpha H$.

A matrix does not shrink every direction by the same amount. $H$ has two special directions, each of which it only stretches:

$$
\begin{aligned}
\begin{bmatrix} 1 & 3 \\ 3 & 11 \end{bmatrix} \begin{bmatrix} 0.267 \\ 0.964 \end{bmatrix} &= \begin{bmatrix} 3.159 \\ 11.405 \end{bmatrix} \\
&\approx 11.83 \begin{bmatrix} 0.267 \\ 0.964 \end{bmatrix} \\
\begin{bmatrix} 1 & 3 \\ 3 & 11 \end{bmatrix} \begin{bmatrix} 0.964 \\ -0.267 \end{bmatrix} &= \begin{bmatrix} 0.163 \\ -0.045 \end{bmatrix} \\
&\approx 0.169 \begin{bmatrix} 0.964 \\ -0.267 \end{bmatrix}
\end{aligned}
$$

Each product can be checked by hand. In the first, $0.267 + 3 \times 0.964$ is 3.159 and $3 \times 0.267 + 11 \times 0.964$ is 11.405, and on the other side $11.83 \times 0.267$ is 3.159. The numbers are rounded to three places, so the last digits can differ by one. Such directions are called the **eigenvectors** of the matrix and the two stretch factors, 11.83 and 0.169, its **eigenvalues**. How they are found is a topic of linear algebra; they are $6 \pm \sqrt{34}$. They are the two curvatures of the bowl. Across the narrow valley of the contour map, along $(0.267, 0.964)$, the cost bends sharply. Along the valley floor, along $(0.964, -0.267)$, it is nearly flat.

A distance that lies along one of the two directions keeps its direction, because a step multiplies it by one number: $1 - 11.83\alpha$ across the valley and $1 - 0.169\alpha$ along it. These are two copies of the one-parameter factor $1 - \alpha c$. Any distance can be split into a part along each direction, since the two directions do not lie on one line, and a matrix product handles each part separately. On the trial line:

$$
\begin{aligned}
\begin{bmatrix} 1 \\ -1 \end{bmatrix} &= -0.697 \begin{bmatrix} 0.267 \\ 0.964 \end{bmatrix} \\
&\quad + 1.231 \begin{bmatrix} 0.964 \\ -0.267 \end{bmatrix}
\end{aligned}
$$

Each amount is $(1, -1)$ times its direction, multiplied pair by pair and added, because the two directions are at right angles and each has length 1: $0.267 - 0.964 = -0.697$ and $0.964 + 0.267 = 1.231$.

The check, one entry at a time, with the numbers rounded to three places:

$$
\begin{aligned}
&-0.697 \times 0.267 + 1.231 \times 0.964 \\
&= -0.186 + 1.187 = 1.001 \\
&-0.697 \times 0.964 + 1.231 \times (-0.267) \\
&= -0.672 - 0.329 = -1.001
\end{aligned}
$$

With $\alpha = 0.1$ the two factors are $1 - 1.183 = -0.183$ and $1 - 0.0169 = 0.983$. One step multiplies each amount by its factor: $-0.697$ becomes 0.128 and 1.231 becomes 1.210. The new distance is

$$
\begin{aligned}
&0.128 \begin{bmatrix} 0.267 \\ 0.964 \end{bmatrix} + 1.210 \begin{bmatrix} 0.964 \\ -0.267 \end{bmatrix} \\
&= \begin{bmatrix} 1.20 \\ -0.20 \end{bmatrix}
\end{aligned}
$$

That is the line $2.2 + 1.8x$ measured from $(1, 2)$, the step made by hand before.

The walk converges when both factors are between $-1$ and 1. The sharper curvature gives the tighter limit:

$$
\alpha < \frac{2}{11.83} \approx 0.169
$$

This limit is 2 divided by the larger eigenvalue, and it equals the smaller eigenvalue, 0.169, only because for these deliveries the two eigenvalues multiply to 2: $(6 + \sqrt{34})(6 - \sqrt{34}) = 36 - 34 = 2$.

This is the "about 0.17" of the post on the gradient. It agrees with the limit of 0.169 found above for the first step from the trial line, because the gradient there points almost straight across the valley.

The two factors also explain the slow walk along the valley. With $\alpha = 0.1$ the part across the valley is multiplied by $-0.183$ and is almost gone after two steps. The part along the valley is multiplied by 0.983, so each step removes under 2 percent of it, and it takes about 270 steps to bring it down to a hundredth. A larger rate would shorten the walk along the valley, but the limit of 0.169 set by the other direction forbids it. Scaled features bring the two curvatures close together, which removes this conflict; the post on the gradient shows the two walks side by side.

## Why the steps shrink on their own

```figure
shrink
Three steps of the walk with a learning rate of 0.25. The slope of J halves from one point to the next, and so does the step.
```

The learning rate stays the same through the whole walk, and the steps get shorter anyway. A step is minus the learning rate times the slope, and the slope depends on where the walk is. On the bowl of the deliveries the slope is $2\,(\theta_1 - 2)$, twice the distance from the lowest point, so step number $k + 1$ is

$$
\begin{aligned}
\theta_{k+1} - \theta_k &= -\alpha \cdot 2\,(\theta_k - 2) \\
&= -2\alpha\,(1 - 2\alpha)^k\,(\theta_{\text{start}} - 2)
\end{aligned}
$$

Line 2 puts in the distance after $k$ steps from the section before. The step is a fixed multiple, $2\alpha$, of the distance that is left. The distance is multiplied by $1 - 2\alpha$ at every step, so the steps are too. With $\alpha = 0.25$ from $\theta_1 = 0$ the steps are 1, 0.5, 0.25 and so on, each half of the one before.

With a rate up to 0.5 every step goes the same way, and the steps add up to the whole distance without passing it. With a rate between 0.5 and 1 each step passes the lowest point and lands on the other side, closer than before. In both cases the total moved after $k$ steps is

$$
\begin{aligned}
&\theta_k - \theta_{\text{start}} \\
&= (\theta_k - 2) - (\theta_{\text{start}} - 2) \\
&= (1 - 2\alpha)^k\,(\theta_{\text{start}} - 2) - (\theta_{\text{start}} - 2) \\
&= \left( 1 - (1 - 2\alpha)^k \right) (2 - \theta_{\text{start}})
\end{aligned}
$$

The first step adds and subtracts 2. The second puts in the distance after $k$ steps. The third takes out the common factor and turns both signs round. With $\alpha = 0.25$ from 0, three steps have moved $(1 - 0.125) \times 2 = 1.75$, which is $1 + 0.5 + 0.25$. As $k$ grows, $(1 - 2\alpha)^k$ shrinks towards zero and the total approaches $2 - \theta_{\text{start}}$, the full distance to the lowest point.

The walk never arrives exactly, unless the factor is 0. A number that is not zero, multiplied by itself any number of times, is still not zero. So a stopping rule has to end the walk. With $\alpha = 0.25$ from 0, the distance is below 0.01 after 8 steps, since $2 \times 0.5^8 = 0.0078$.

With two parameters a step is $-\alpha \nabla J$, and its length is the learning rate times the length of the gradient:

$$
\| \theta_{\text{new}} - \theta_{\text{old}} \|_2 = \alpha\,\| \nabla J \|_2
$$

This is the quantity that the convergence test of the post on the gradient compares with the threshold $\epsilon$. So that test is a test on the size of the gradient. On the trial line with $\alpha = 0.1$ the first step is $0.1 \times \sqrt{68} \approx 0.82$ long. The gradient is $H\,(\theta - \theta^*)$, which shrinks to zero as $\theta$ approaches $\theta^*$, so the steps shrink here too: the first four are 0.82, 0.15, 0.034 and 0.020 long.

A short step does not prove that the lowest point is near. With $\epsilon = 0.05$ this walk stops after its third step, at the line $2.13 + 1.69x$ with a cost of 1.12. The part of the distance across the valley is gone by then, and what is left lies along the valley floor, where the gradient is small because the floor is nearly flat. The parameters are still more than 1 away from $(1, 2)$, though the cost is already close to 1.

## Why both parameters must use the old values

The formula for the cost after one step was derived for a move of $-\alpha g_0$ and $-\alpha g_1$, with both slopes measured at the same point. The gradient is a description of the surface at one point, and every result of part two, the fall of $\alpha (g_0^2 + g_1^2)$, the factor $I - \alpha H$ and the limit on the rate, rests on a step made of that one gradient. So the loop computes every slope from the old parameters and only then changes any of them. The post on the gradient calls this the simultaneous update.

One iteration from the trial line with $\alpha = 0.1$, made three ways:

| Order | New line | $J$ |
| --- | --- | --- |
| both from the old values | $2.2 + 1.8x$ | 1.22 |
| $\theta_0$ first, then $\theta_1$ | $2.2 + 1.74x$ | 1.16 |
| $\theta_1$ first, then $\theta_0$ | $1.96 + 1.8x$ | 1.10 |

In the second row the intercept moves to 2.2 first. The slope for $\theta_1$ is then measured on the line $2.2 + x$, whose errors are $-0.8$, $1.2$, $-1.8$, $-4.8$ and $-2.8$. Times the distances they are $-0.8$, $2.4$, $-5.4$, $-19.2$ and $-14$, which add to $-37$, so the slope is $-7.4$ where the gradient had $-8$, and $\theta_1$ becomes 1.74. In the third row $\theta_1$ moves to 1.8 first, and the slope for $\theta_0$ on the line $2 + 1.8x$ is $+0.4$ where the gradient had $-2$.

The three results differ, and the two one-at-a-time results depend on the order in which the parameters are listed. Here both happen to land a little lower than the simultaneous step. Updating one parameter at a time is a method of its own, a form of coordinate descent, and it is not the method derived above: its steps are not steps along the gradient, so the formulas above do not describe it. In a program meant to run gradient descent it is still a bug, as the post on the gradient says, because the program then runs a different method from the one it claims to. Worked as in the table, with the errors computed again from the data after each parameter moves, it also costs more per iteration. A program can avoid that extra work, because a move of $\delta$ in $\theta_j$ changes each error by $\delta$ times that row's $x_j^{(i)}$: in the second row, the move of 0.2 in $\theta_0$ turns the errors $-1$, $1$, $-2$, $-5$ and $-3$ into $-0.8$, $1.2$, $-1.8$, $-4.8$ and $-2.8$. The simultaneous update computes the errors once, and the two lines of numpy above use that one list for every parameter.

## Where the walk stops is where the closed form lands

```figure
meet
Two routes to one point. The closed form solves the equation "gradient = 0". Gradient descent walks until its steps, which are multiples of the gradient, have shrunk to nothing.
```

The update leaves the parameters where they are exactly when the step is zero:

$$
\begin{aligned}
\theta_{\text{new}} &= \theta_{\text{old}} \\
\alpha\,\nabla J &= 0 \\
\nabla J &= 0 \\
\frac{1}{n}\, X^T (X\theta - y) &= 0 \\
X^T X \theta &= X^T y
\end{aligned}
$$

1. Line 2 holds because $\theta_{\text{new}} = \theta_{\text{old}} - \alpha \nabla J$.
2. Line 3 divides by $\alpha$, which is not zero.
3. Line 4 writes the gradient out.
4. Line 5 multiplies by $n$, multiplies the bracket out and moves $X^T y$ to the right.

The last line is the normal equation. The post on the closed form solves it, $\theta = (X^T X)^{-1} X^T y$, and shows that its solution is the lowest point of the cost and, when the inverse exists, the only one. So gradient descent has one resting place, and it is the point that the closed form computes. For the deliveries it is $(1, 2)$. The errors of the line $1 + 2x$ are $-1$, $2$, $0$, $-2$ and $1$, which add to 0. Times the distances they are $-1$, $4$, $0$, $-8$ and $5$, which also add to 0. Both slopes are zero, and the update changes nothing.

Having one resting place does not by itself show that the walk gets there. That comes from the factors: the distance from $(1, 2)$ is multiplied at every step by $1 - 11.83\alpha$ in one direction and by $1 - 0.169\alpha$ in the other, and for any rate below 0.169 both are smaller than 1 in size. So from any start the distance shrinks towards zero. From the trial line with $\alpha = 0.1$:

| Step | Line | $J$ |
| --- | --- | --- |
| 0 | $2 + x$ | 4 |
| 1 | $2.2 + 1.8x$ | 1.22 |
| 10 | $2.000 + 1.723x$ | 1.091 |
| 100 | $1.216 + 1.940x$ | 1.004 |
| 300 | $1.007 + 1.998x$ | 1.000 |

The two methods differ in how they reach the point. The closed form computes it exactly, in one calculation whose work grows fast with the number of features. Gradient descent approaches it and is stopped when it is close enough. [Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) sets the two side by side.

When the inverse does not exist, the cost has many lowest points, and gradient descent still comes to rest on one of them. Which one depends on the start. With every delivery at 3 km, the slope for $\theta_1$ is the mean of error times 3, which is 3 times the slope for $\theta_0$. Every gradient is then a multiple of $(1, 3)$, so every step moves the point along that one direction. From the trial line the walk moves along $(2 + s,\, 1 + 3s)$ until the mean error is zero, which is at $s = 0.2$, the line $2.2 + 1.6x$. From the line with both parameters at 0 it ends at $0.7 + 2.1x$. Both predict 7 minutes at 3 km and have the same cost.

In the demo, the map shows the cost seen from above, with a small ring at its lowest point, $(1, 2)$. Tap "step" for one update. The numbers under the map are the quantities derived above: the point the step starts from, the two slopes of $J$ there, the move, and the point where it lands with its cost. From the line $2 + x$ at a rate of 0.10 the first step prints the slopes $-2$ and $-8$ and lands on $(2.2, 1.8)$ with a cost of 1.22. Then find the largest rate at which $J$ falls on every step, and watch the length of the move as the walk goes on. "10 steps" moves faster, "back" takes one step back, and the start button changes the starting line.

```js canvas title="Each step, with its numbers" size=340x490 hide-code
// Gradient descent on the five deliveries, with both parameters free:
// the intercept t[0] and the line's slope t[1]. Each press of "step"
// applies the update once, and the numbers of that step are written out:
// where it started, the two slopes of J there, the move, and where it landed.
var xs = [1, 2, 3, 4, 5], ys = [4, 3, 7, 11, 10], n = 5;

// The error of every row for the line t[0] + t[1] * km.
function errors(t) {
  return xs.map(function (x, i) { return t[0] + t[1] * x - ys[i]; });
}
// The cost: half the mean of the squared errors.
function cost(t) {
  var s = 0;
  errors(t).forEach(function (u) { s += u * u; });
  return s / (2 * n);
}
// The gradient: the mean error, and the mean of error times km.
function grad(t) {
  var u = errors(t), g0 = 0, g1 = 0;
  for (var i = 0; i < n; i++) { g0 += u[i]; g1 += u[i] * xs[i]; }
  return [g0 / n, g1 / n];
}

var starts = [
  { name: '2 + x',  t: [2, 1] },
  { name: '10 - x', t: [10, -1] },
  { name: '7',      t: [7, 0] },
];
var startAt = 0;
var RMIN = 0.02, RMAX = 0.24, RSTEP = 0.02;
var rate = 0.1;
var path = [starts[0].t];   // every point of the walk so far

// Layout, in canvas units: the map, the numbers, three rows of buttons.
var MX = 30, MY = 12, MW = 296, MH = 140, UNIT = 20;
var A0 = -3, C0 = -2;        // the map starts at intercept -3, slope -2
var NY = 190;                // first line of the numbers
var BY = [330, 382, 434], BH = 44;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', NOW = '#f2a65a', OFF = '#4a4e5c';

function mx(a) { return MX + (a - A0) * UNIT; }
function my(c) { return MY + MH - (c - C0) * UNIT; }
function now() { return path[path.length - 1]; }
// The walk has left for good once the cost is past a million.
function lost() { return cost(now()) > 1e6; }

function restart() { path = [starts[startAt].t]; }
function setRate(v) {
  v = Math.round(v / RSTEP) * RSTEP;
  v = Math.max(RMIN, Math.min(RMAX, v));
  v = Math.round(v * 100) / 100;
  if (v !== rate) { rate = v; restart(); }
}
function step() {
  if (lost()) return;
  var t = now(), g = grad(t);
  // The update rule. Both slopes were measured at the old point.
  path.push([t[0] - rate * g[0], t[1] - rate * g[1]]);
}

var buttons = [
  { label: 'rate lower',  act: function () { setRate(rate - RSTEP); }, x: 12,  row: 0, w: 152 },
  { label: 'rate higher', act: function () { setRate(rate + RSTEP); }, x: 176, row: 0, w: 152 },
  { label: 'start',       act: function () { startAt = (startAt + 1) % starts.length; restart(); }, x: 12, row: 1, w: 152 },
  { label: 'start again', act: restart, x: 176, row: 1, w: 152 },
  { label: 'back',        act: function () { path.pop(); }, x: 12, row: 2, w: 98 },
  { label: 'step',        act: step, x: 121, row: 2, w: 98 },
  { label: '10 steps',    act: function () { for (var i = 0; i < 10; i++) step(); }, x: 230, row: 2, w: 98 },
];
function isOff(b) {
  if (b.label === 'rate lower') return rate <= RMIN;
  if (b.label === 'rate higher') return rate >= RMAX;
  if (b.label === 'start again' || b.label === 'back') return path.length === 1;
  if (b.label === 'step' || b.label === '10 steps') return lost();
  return false;
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var b = buttons.find(function (b) {
    var y = BY[b.row];
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= y && pos.y <= y + BH;
  });
  if (!b) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!isOff(b)) b.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

// A number short enough to print, whatever its size.
function show(v, places) {
  var a = Math.abs(v);
  if (a >= 10000) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  return v.toFixed(places);
}
function pair(p, places, signed) {
  function one(v) { return (signed && v >= 0 ? '+' : '') + show(v, places); }
  return '(' + one(p[0]) + ', ' + one(p[1]) + ')';
}
function near(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

// One contour ring of the cost, at the height "level". The cost is a
// bowl with its lowest point, 1, at (1, 2). Its rings are ellipses whose
// two axes lie along the directions d1 and d2, with half-lengths set by
// the curvatures c1 and c2 of the bowl along them.
var c1 = 11.831, c2 = 0.16905;
var d1 = [0.26693, 0.96371], d2 = [0.96371, -0.26693];
function ring(level) {
  var r1 = Math.sqrt(2 * (level - 1) / c1), r2 = Math.sqrt(2 * (level - 1) / c2);
  ctx.beginPath();
  for (var i = 0; i <= 120; i++) {
    var a = i / 120 * Math.PI * 2;
    var p = 1 + r1 * Math.cos(a) * d1[0] + r2 * Math.sin(a) * d2[0];
    var q = 2 + r1 * Math.cos(a) * d1[1] + r2 * Math.sin(a) * d2[1];
    if (i === 0) ctx.moveTo(mx(p), my(q)); else ctx.lineTo(mx(p), my(q));
  }
  ctx.stroke();
}

function draw() {
  var i, t = now(), j = cost(t);
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The map: the frame, a few ticks, the rings, the path.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(MX + 0.5, MY + 0.5, MW, MH);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [0, 5, 10].forEach(function (a) { ctx.fillText(String(a), mx(a), MY + MH + 15); });
  ctx.textAlign = 'right';
  [0, 2, 4].forEach(function (c) { ctx.fillText(String(c), MX - 5, my(c) + 4); });
  ctx.save();
  ctx.beginPath();
  ctx.rect(MX, MY, MW, MH);
  ctx.clip();
  ctx.strokeStyle = OFF;
  [2, 5, 15, 40].forEach(ring);
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText('intercept', MX + MW - 6, MY + MH - 7);
  ctx.textAlign = 'left';
  ctx.fillText("line's slope", MX + 6, MY + 15);
  // The lowest point, (1, 2), as a small ring.
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(mx(1), my(2), 5, 0, Math.PI * 2);
  ctx.stroke();
  // The path. Far points are pulled in so the browser is not asked to
  // draw at huge coordinates; only the last 200 steps are drawn.
  var first = Math.max(0, path.length - 201);
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (i = first; i < path.length; i++) {
    var x = mx(near(path[i][0], -60, 60)), y = my(near(path[i][1], -60, 60));
    if (i === first) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = TEXT;
  for (i = first; i < path.length - 1; i++) {
    ctx.beginPath();
    ctx.arc(mx(near(path[i][0], -60, 60)), my(near(path[i][1], -60, 60)), 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = NOW;
  ctx.beginPath();
  ctx.arc(mx(near(t[0], -60, 60)), my(near(t[1], -60, 60)), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // The numbers. Before the first step they describe the move that
  // "step" will make; after it, the step just made.
  var made = path.length > 1;
  var from = made ? path[path.length - 2] : t;
  var g = grad(from);
  var move = [-rate * g[0], -rate * g[1]];
  var len = Math.sqrt(move[0] * move[0] + move[1] * move[1]);
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = LINE;
  ctx.fillText('rate ' + rate.toFixed(2), 16, NY);
  ctx.textAlign = 'right';
  ctx.fillText('step ' + (path.length - 1), w - 16, NY);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText((made ? 'from   ' : 'at     ') + pair(from, 3) + '  J ' + show(cost(from), 3), 16, NY + 22);
  ctx.fillText('slopes ' + pair(g, 3), 16, NY + 42);
  ctx.fillText('move   ' + pair(move, 3, true), 16, NY + 62);
  ctx.fillStyle = DIM;
  ctx.fillText('       = -rate x slopes, length ' + show(len, 3), 16, NY + 82);
  ctx.fillStyle = NOW;
  if (made) ctx.fillText('to     ' + pair(t, 3) + '  J ' + show(j, 3), 16, NY + 102);
  ctx.fillStyle = DIM;
  var msg;
  if (!made) msg = 'tap step to make this move';
  else if (lost()) msg = 'J has grown without limit: start again';
  else {
    var fall = cost(from) - j;
    if (fall < 0) msg = 'J rose by ' + show(-fall, 3) + ': the rate is too large';
    else if (len < 0.0005) msg = 'the steps have almost stopped';
    else msg = 'J fell by ' + (fall < 0.0005 ? 'less than 0.001' : show(fall, 3));
  }
  ctx.fillText(msg, 16, NY + 124);

  // The buttons.
  buttons.forEach(function (b) {
    var off = isOff(b), y = BY[b.row];
    ctx.strokeStyle = off ? OFF : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, y + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    var label = b.label === 'start' ? 'start: ' + starts[startAt].name : b.label;
    ctx.fillText(label, b.x + b.w / 2, y + 27);
  });
}

draw();
```

At a rate of 0.16 the walk still converges, jumping across the valley at every step. At 0.18 the cost rises, because the factor across the valley is $1 - 11.83 \times 0.18 = -1.13$.

## What changes when only some rows are used

```figure
rows
The slopes that each row gives alone, and the mean of the five, ringed. The gradient is the pair of means, and no single row gives both.
```

Batch gradient descent, the kind derived so far, reads every row for every update. Stochastic gradient descent reads one row, and mini-batch gradient descent a small group ([Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/)). In the derivation, only the step from one row to all rows changes.

The gradient is the mean of the row gradients. From the sections on one row, row $i$ alone gives the slopes $u^{(i)}$ and $u^{(i)} x^{(i)}$, and the cost's slopes are the means of those over all $n$ rows. A mini-batch takes the mean over a set $B$ of $m$ rows:

$$
\frac{1}{m} \sum_{i \in B} u^{(i)} \, x_j^{(i)}
$$

With one row in $B$ the sum and the $1/m$ disappear, and the update is $\theta_j := \theta_j - \alpha\,u^{(i)} x_j^{(i)}$. Everything up to the row gradient is unchanged: the chain rule, the inner derivative and the extra $x$.

On the trial line the five row gradients are $(-1, -1)$, $(1, 2)$, $(-2, -6)$, $(-5, -20)$ and $(-3, -15)$, the last two columns of the table of the trial line.

- The mean of all five is $(-2, -8)$, the gradient.
- Row 4 alone gives $(-5, -20)$, more than twice as long.
- Row 2 alone gives $(1, 2)$, which points the other way.
- Rows 1 and 2 together give the means $(0, 0.5)$.

A row drawn at random, each with the same chance, gives one of the five, and the average over the five possible draws is the gradient. So a one-row gradient is right on average and off on most single draws.

What is lost is the guarantee of part two. A step along a row gradient is the exact gradient step for that row's cost, so for a small rate it lowers that row's cost. For the cost of all the rows, the slope part of the move is $a\,g_0 + b\,g_1$, with the move made from the row's slopes and $g_0$, $g_1$ from all the rows. With row 2 and $\alpha = 0.1$ the move is $(-0.1, -0.2)$. Its slope part is $-0.1 \times (-2)$ plus $-0.2 \times (-8)$, which is $0.2 + 1.6 = 1.8$, a positive number. The line becomes $1.9 + 0.8x$. The cost of row 2 falls from 0.5 to 0.125, and the cost of all the rows rises from 4 to 6.085.

The resting place is lost as well. At the best line the gradient is zero, but the row gradients are not: the errors there are $-1$, $2$, $0$, $-2$ and $1$, so the rows give $(-1, -1)$, $(2, 4)$, $(0, 0)$, $(-2, -8)$ and $(1, 5)$. They add to zero, and each one alone still moves the line. A walk that reads one row at a time with a fixed rate therefore keeps moving around the lowest point and does not settle on it, as that post shows.

## What to remember

- The row cost is half the squared error. Its slope in a parameter is the error times that parameter's input: the chain rule gives the error, and the inner derivative gives the input.
- The cost is the mean of the row costs, so its slope in $\theta_j$ is $\frac{1}{n} \sum u^{(i)} x_j^{(i)}$, the mean of error times input. With $x_0 = 1$ this covers the intercept. All the slopes at once are $\nabla J = \frac{1}{n} X^T (X\theta - y)$.
- The half cancels the 2 of the square. Without it every slope doubles, which is the same as doubling $\alpha$.
- The cost after a move $(a, b)$ is the old cost, plus the slope part $a\,g_0 + b\,g_1$, plus a square part that is never negative. A move of $-\alpha$ times the gradient has the slope part $-\alpha (g_0^2 + g_1^2)$, the most negative for its length.
- The square part grows with $\alpha^2$, so a step that is too long raises the cost. From the trial line the cost after one step is $4 - 68\alpha + 402\alpha^2$.
- On the bowl $(\theta_1 - 2)^2 + 1$ every step multiplies the distance to 2 by $1 - 2\alpha$. The walk converges for $0 < \alpha < 1$, and in general for $0 < \alpha < 2 / c$, where $c$ is the curvature. With two parameters the sharper of the two curvatures sets the limit, 0.169 for the deliveries.
- The steps shrink because the slope shrinks, and the walk rests only where the gradient is zero, which is the solution of the normal equation.
- All slopes are computed from the old parameters. With one row or a few rows the slope is right only on average, and a step can raise the cost.

## Test yourself

1. For the line $\hat{y} = x$ ($\theta_0 = 0$, $\theta_1 = 1$) and the fifth delivery, 5 km in 10 minutes, give the error, the row cost and both slopes of the row cost.
2. Write out, line by line and with the rule used on each line, the derivative of $\frac{1}{2} (\theta_0 + \theta_1 x - y)^2$ with respect to $\theta_1$.
3. The flat line $\hat{y} = 7$ has a cost of 5 on the five deliveries, and its gradient is $(0, -4)$. Use the formula for the cost after one step to predict the cost after a step with $\alpha = 0.1$, then check it by working out the cost of the new line from its errors. Give the largest rate at which this first step lowers the cost.
4. A cost with one parameter is $J(t) = 3\,(t - 5)^2 + 2$. Give its slope, the factor that one step multiplies the distance to 5 by, and the learning rates for which the walk converges. From $t = 8$ with $\alpha = 0.25$, give $t$ after each of three steps.
5. Three walks on the bowl of the deliveries print $\theta_1 - 2$ after each step. A: $-2$, $-1.6$, $-1.28$. B: $-2$, $1.6$, $-1.28$. C: $-2$, $2.4$, $-2.88$. Give the learning rate of each and say which converge.
6. From the trial line $2 + x$, make one stochastic update with the first delivery (1 km, 4 minutes) and $\alpha = 0.1$. Give the new line. Then say why a one-row update can raise the cost of all the rows when a batch update with the same small rate cannot.
7. An iteration from the trial line with $\alpha = 0.1$ moves the parameters by $(0.2, 0.8)$. Give the L2 norm and the L1 norm of that move, and say what the L2 norm equals in terms of $\alpha$ and the gradient.
8. Draw from memory a contour ring with a point on it, the gradient at that point and the step of gradient descent, and mark the angle between the gradient and the ring.

> **Answers.**
>
> 1. The prediction is 5, so the error is $5 - 10 = -5$ and the row cost is $25 / 2 = 12.5$. The slope in $\theta_0$ is the error, $-5$. The slope in $\theta_1$ is the error times the distance, $-5 \times 5 = -25$.
> 2. Write $u$ for $\theta_0 + \theta_1 x - y$. Line 1: $\frac{1}{2} \cdot \frac{\partial}{\partial \theta_1} u^2$, because a constant factor stays in front (derivative rule 3). Line 2: $\frac{1}{2} \cdot 2u \cdot \frac{\partial u}{\partial \theta_1}$, the chain rule with derivative rule 5 for the square. Line 3: $u \cdot \frac{\partial u}{\partial \theta_1}$, because the half and the 2 give 1. Line 4: the inner derivative is $0 + x - 0 = x$, by derivative rules 4, 1 and 2. Result: $u\,x$, the error times $x$.
> 3. $g_0^2 + g_1^2 = 16$. The values $g_0 + g_1 x$ are $-4$, $-8$, $-12$, $-16$ and $-20$, with squares that add to 880, and $880 / 10 = 88$. So the cost after the step is $5 - 16 \times 0.1 + 88 \times 0.01$, which is $5 - 1.6 + 0.88 = 4.28$. The check: the new line is $7 + 0.4x$, with errors $3.4$, $4.8$, $1.2$, $-2.4$ and $-1$. Their squares add to 42.8, and $42.8 / 10 = 4.28$. The step lowers the cost while $88\alpha < 16$, so for $\alpha$ below about 0.18.
> 4. The slope is $6\,(t - 5)$, so the curvature is 6 and the factor is $1 - 6\alpha$. The walk converges for $0 < \alpha < 2 / 6$, about 0.33. With $\alpha = 0.25$ the factor is $-0.5$: the distance goes 3, $-1.5$, $0.75$, $-0.375$, so $t$ goes 8, 3.5, 5.75, 4.625.
> 5. The factor is the second distance divided by the first. A: 0.8, so $1 - 2\alpha = 0.8$ and $\alpha = 0.1$. It converges from one side. B: $-0.8$, so $\alpha = 0.9$. It converges, jumping past 2 at every step. C: $-1.2$, so $\alpha = 1.1$. It diverges.
> 6. The error of the first delivery is $3 - 4 = -1$, so its row gradient is $(-1, -1)$ and the new line is $2.1 + 1.1x$. A one-row step follows the slopes of one row cost. Its slope part for the cost of all the rows is $a\,g_0 + b\,g_1$ with the move taken from that row, and it is positive when the row's gradient points away from the gradient of all the rows. A batch step is made of the gradient of all the rows, so its slope part is $-\alpha (g_0^2 + g_1^2)$, which is negative, and a small rate keeps the square part below it.
> 7. L2: $\sqrt{0.04 + 0.64}$, which is $\sqrt{0.68} \approx 0.82$. L1: $0.2 + 0.8 = 1.0$. The L2 norm of a step is $\alpha$ times the L2 norm of the gradient: $0.1 \times \sqrt{68}$.
> 8. A closed ring with a point on it, an arrow from the point straight out of the ring for the gradient, and an arrow from the point straight into the ring for the step. The gradient meets the ring at a right angle.

## Figures

```html figure=data
<svg viewBox="0 0 300 176" role="img" aria-label="Five deliveries as dots: 1 km in 4 minutes, 2 km in 3, 3 km in 7, 4 km in 11 and 5 km in 10. The trial line, 2 plus 1 times km, runs below most of the dots. The best line, 1 plus 2 times km, is dashed and passes among them.">
  <style>.data-dot { fill: var(--fg); } .data-best { stroke-dasharray: 4 3; }</style>
  <path class="fig-line" d="M30 152 H262 M30 152 V14"/>
  <path class="fig-line" d="M26 97 H30"/>
  <text class="fig-note" x="23" y="101" text-anchor="end">5</text>
  <path class="fig-line" d="M26 42 H30"/>
  <text class="fig-note" x="23" y="46" text-anchor="end">10</text>
  <path class="fig-line" d="M70 152 V156"/>
  <text class="fig-note" x="70" y="168" text-anchor="middle">1</text>
  <path class="fig-line" d="M110 152 V156"/>
  <text class="fig-note" x="110" y="168" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 152 V156"/>
  <text class="fig-note" x="150" y="168" text-anchor="middle">3</text>
  <path class="fig-line" d="M190 152 V156"/>
  <text class="fig-note" x="190" y="168" text-anchor="middle">4</text>
  <path class="fig-line" d="M230 152 V156"/>
  <text class="fig-note" x="230" y="168" text-anchor="middle">5</text>
  <text class="fig-note" x="36" y="20">minutes</text>
  <text class="fig-note" x="262" y="168" text-anchor="end">km</text>
  <path class="fig-line data-best" d="M38 136.6 L250 20"/>
  <text class="fig-note" x="255" y="24">1 + 2x</text>
  <path class="fig-line fig-focus" d="M38 127.8 L250 69.5"/>
  <text class="fig-text" x="255" y="73.5">2 + x</text>
  <circle class="data-dot" cx="70" cy="108" r="3.5"/>
  <circle class="data-dot" cx="110" cy="119" r="3.5"/>
  <circle class="data-dot" cx="150" cy="75" r="3.5"/>
  <circle class="data-dot" cx="190" cy="31" r="3.5"/>
  <circle class="data-dot" cx="230" cy="42" r="3.5"/>
</svg>
```

```html figure=tilt
<svg viewBox="0 0 300 268" role="img" aria-label="Two panels, each with the line 2 plus km and a changed line. Top: the intercept is raised by 1, to 3 plus km, and the prediction rises by 1 minute at every distance. Bottom: the line's slope is raised by 1, to 2 plus 2 times km, and the prediction rises by 1 minute at 1 km, 2 at 2 km, 3 at 3 km, 4 at 4 km and 5 at 5 km.">
  <style>.tilt-gap { stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">intercept + 1</text>
  <text class="fig-note" x="284" y="100" text-anchor="end">every prediction: +1</text>
  <path class="fig-line" d="M40 108 H284 M40 108 V22"/>
  <path class="fig-line" d="M84 108 V112"/>
  <text class="fig-note" x="84" y="124" text-anchor="middle">1</text>
  <path class="fig-line" d="M128 108 V112"/>
  <text class="fig-note" x="128" y="124" text-anchor="middle">2</text>
  <path class="fig-line" d="M172 108 V112"/>
  <text class="fig-note" x="172" y="124" text-anchor="middle">3</text>
  <path class="fig-line" d="M216 108 V112"/>
  <text class="fig-note" x="216" y="124" text-anchor="middle">4</text>
  <path class="fig-line" d="M260 108 V112"/>
  <text class="fig-note" x="260" y="124" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="124" text-anchor="end">km</text>
  <path class="fig-line" d="M40 93.6 L277.6 54.7"/>
  <path class="fig-line fig-focus" d="M40 86.4 L277.6 47.5"/>
  <path class="fig-line tilt-gap" d="M84 86.4 V79.2 M81 86.4 H87 M81 79.2 H87"/>
  <text class="fig-text" x="84" y="74.2" text-anchor="middle">+1</text>
  <path class="fig-line tilt-gap" d="M128 79.2 V72 M125 79.2 H131 M125 72 H131"/>
  <text class="fig-text" x="128" y="67" text-anchor="middle">+1</text>
  <path class="fig-line tilt-gap" d="M172 72 V64.8 M169 72 H175 M169 64.8 H175"/>
  <text class="fig-text" x="172" y="59.8" text-anchor="middle">+1</text>
  <path class="fig-line tilt-gap" d="M216 64.8 V57.6 M213 64.8 H219 M213 57.6 H219"/>
  <text class="fig-text" x="216" y="52.6" text-anchor="middle">+1</text>
  <path class="fig-line tilt-gap" d="M260 57.6 V50.4 M257 57.6 H263 M257 50.4 H263"/>
  <text class="fig-text" x="260" y="45.4" text-anchor="middle">+1</text>
  <text class="fig-text" x="8" y="148">line's slope + 1</text>
  <text class="fig-note" x="284" y="234" text-anchor="end">prediction at x km: +x</text>
  <path class="fig-line" d="M40 242 H284 M40 242 V156"/>
  <path class="fig-line" d="M84 242 V246"/>
  <text class="fig-note" x="84" y="258" text-anchor="middle">1</text>
  <path class="fig-line" d="M128 242 V246"/>
  <text class="fig-note" x="128" y="258" text-anchor="middle">2</text>
  <path class="fig-line" d="M172 242 V246"/>
  <text class="fig-note" x="172" y="258" text-anchor="middle">3</text>
  <path class="fig-line" d="M216 242 V246"/>
  <text class="fig-note" x="216" y="258" text-anchor="middle">4</text>
  <path class="fig-line" d="M260 242 V246"/>
  <text class="fig-note" x="260" y="258" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="258" text-anchor="end">km</text>
  <path class="fig-line" d="M40 227.6 L277.6 188.7"/>
  <path class="fig-line fig-focus" d="M40 227.6 L277.6 149.8"/>
  <path class="fig-line tilt-gap" d="M84 220.4 V213.2 M81 220.4 H87 M81 213.2 H87"/>
  <text class="fig-text" x="84" y="208.2" text-anchor="middle">+1</text>
  <path class="fig-line tilt-gap" d="M128 213.2 V198.8 M125 213.2 H131 M125 198.8 H131"/>
  <text class="fig-text" x="128" y="193.8" text-anchor="middle">+2</text>
  <path class="fig-line tilt-gap" d="M172 206 V184.4 M169 206 H175 M169 184.4 H175"/>
  <text class="fig-text" x="172" y="179.4" text-anchor="middle">+3</text>
  <path class="fig-line tilt-gap" d="M216 198.8 V170 M213 198.8 H219 M213 170 H219"/>
  <text class="fig-text" x="216" y="165" text-anchor="middle">+4</text>
  <path class="fig-line tilt-gap" d="M260 191.6 V155.6 M257 191.6 H263 M257 155.6 H263"/>
  <text class="fig-text" x="260" y="150.6" text-anchor="middle">+5</text>
</svg>
```

```html figure=table
<svg viewBox="0 0 300 176" role="img" aria-label="A table of the five deliveries for the line 2 plus km. Columns: km, minutes, prediction, error, error times km, and the cost of the row, half the error squared. Row 1: 1, 4, 3, −1, −1, 0.5. Row 2: 2, 3, 4, 1, 2, 0.5. Row 3: 3, 7, 5, −2, −6, 2. Row 4: 4, 11, 6, −5, −20, 12.5. Row 5: 5, 10, 7, −3, −15, 4.5. The errors add to −10 and their mean is −2. The errors times km add to −40 and their mean is −8. The row costs add to 20 and their mean is 4, the cost J.">
  <style>.table-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="26" y="16" text-anchor="middle">km</text>
  <text class="fig-note" x="70" y="16" text-anchor="middle">min</text>
  <text class="fig-note" x="120" y="16" text-anchor="middle">2 + km</text>
  <text class="fig-note" x="172" y="16" text-anchor="middle">error</text>
  <text class="fig-note" x="224" y="16" text-anchor="middle">× km</text>
  <text class="fig-note" x="274" y="16" text-anchor="middle">cost</text>
  <path class="fig-line" d="M8 24 H292"/>
  <g data-item><text class="fig-note" x="26" y="42" text-anchor="middle">1</text><text class="fig-note" x="70" y="42" text-anchor="middle">4</text><text class="fig-note" x="120" y="42" text-anchor="middle">3</text><text class="fig-note" x="172" y="42" text-anchor="middle">-1</text><text class="fig-note" x="224" y="42" text-anchor="middle">-1</text><text class="fig-note" x="274" y="42" text-anchor="middle">0.5</text></g>
  <g data-item><text class="fig-note" x="26" y="60" text-anchor="middle">2</text><text class="fig-note" x="70" y="60" text-anchor="middle">3</text><text class="fig-note" x="120" y="60" text-anchor="middle">4</text><text class="fig-note" x="172" y="60" text-anchor="middle">1</text><text class="fig-note" x="224" y="60" text-anchor="middle">2</text><text class="fig-note" x="274" y="60" text-anchor="middle">0.5</text></g>
  <g data-item><text class="fig-note" x="26" y="78" text-anchor="middle">3</text><text class="fig-note" x="70" y="78" text-anchor="middle">7</text><text class="fig-note" x="120" y="78" text-anchor="middle">5</text><text class="fig-note" x="172" y="78" text-anchor="middle">-2</text><text class="fig-note" x="224" y="78" text-anchor="middle">-6</text><text class="fig-note" x="274" y="78" text-anchor="middle">2</text></g>
  <g data-item><text class="fig-note" x="26" y="96" text-anchor="middle">4</text><text class="fig-note" x="70" y="96" text-anchor="middle">11</text><text class="fig-note" x="120" y="96" text-anchor="middle">6</text><text class="fig-note" x="172" y="96" text-anchor="middle">-5</text><text class="fig-note" x="224" y="96" text-anchor="middle">-20</text><text class="fig-note" x="274" y="96" text-anchor="middle">12.5</text></g>
  <g data-item><text class="fig-note" x="26" y="114" text-anchor="middle">5</text><text class="fig-note" x="70" y="114" text-anchor="middle">10</text><text class="fig-note" x="120" y="114" text-anchor="middle">7</text><text class="fig-note" x="172" y="114" text-anchor="middle">-3</text><text class="fig-note" x="224" y="114" text-anchor="middle">-15</text><text class="fig-note" x="274" y="114" text-anchor="middle">4.5</text></g>
  <path class="fig-line" d="M8 122 H292"/>
  <text class="fig-note" x="120" y="138" text-anchor="middle">sum</text>
  <text class="fig-note" x="172" y="138" text-anchor="middle">-10</text>
  <text class="fig-note" x="224" y="138" text-anchor="middle">-40</text>
  <text class="fig-note" x="274" y="138" text-anchor="middle">20</text>
  <text class="fig-note" x="120" y="162" text-anchor="middle">mean</text>
  <rect class="table-cell" x="150" y="147" width="44" height="22" rx="4"/>
  <rect class="table-cell" x="202" y="147" width="44" height="22" rx="4"/>
  <text class="fig-text" x="172" y="162" text-anchor="middle">-2</text>
  <text class="fig-text" x="224" y="162" text-anchor="middle">-8</text>
  <text class="fig-note" x="274" y="162" text-anchor="middle">4</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 144" role="img" aria-label="The two entries of the gradient for the line 2 plus km. The errors of the five rows are −1, 1, −2, −5 and −3. Multiplied by the row of ones they stay the same, add to −10, and divided by 5 give −2. Multiplied by the row of distances, 1 to 5, they give −1, 2, −6, −20 and −15, which add to −40, and divided by 5 give −8.">
  <style>.stack-cell { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="240" y="14" text-anchor="middle">sum</text>
  <text class="fig-note" x="276" y="14" text-anchor="middle">÷ 5</text>
  <text class="fig-note" x="8" y="34">errors</text>
  <text class="fig-text" x="92" y="34" text-anchor="middle">-1</text>
  <text class="fig-text" x="120" y="34" text-anchor="middle">1</text>
  <text class="fig-text" x="148" y="34" text-anchor="middle">-2</text>
  <text class="fig-text" x="176" y="34" text-anchor="middle">-5</text>
  <text class="fig-text" x="204" y="34" text-anchor="middle">-3</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-note" x="8" y="62">ones</text>
  <text class="fig-note" x="92" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="204" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="80">products</text>
  <text class="fig-note" x="92" y="80" text-anchor="middle">-1</text>
  <text class="fig-note" x="120" y="80" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="80" text-anchor="middle">-2</text>
  <text class="fig-note" x="176" y="80" text-anchor="middle">-5</text>
  <text class="fig-note" x="204" y="80" text-anchor="middle">-3</text>
  <text class="fig-note" x="240" y="80" text-anchor="middle">-10</text>
  <rect class="stack-cell" x="258" y="65" width="36" height="22" rx="4"/>
  <text class="fig-text" x="276" y="80" text-anchor="middle">-2</text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-note" x="8" y="110">km</text>
  <text class="fig-note" x="92" y="110" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="110" text-anchor="middle">2</text>
  <text class="fig-note" x="148" y="110" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="110" text-anchor="middle">4</text>
  <text class="fig-note" x="204" y="110" text-anchor="middle">5</text>
  <text class="fig-note" x="8" y="128">products</text>
  <text class="fig-note" x="92" y="128" text-anchor="middle">-1</text>
  <text class="fig-note" x="120" y="128" text-anchor="middle">2</text>
  <text class="fig-note" x="148" y="128" text-anchor="middle">-6</text>
  <text class="fig-note" x="176" y="128" text-anchor="middle">-20</text>
  <text class="fig-note" x="204" y="128" text-anchor="middle">-15</text>
  <text class="fig-note" x="240" y="128" text-anchor="middle">-40</text>
  <rect class="stack-cell" x="258" y="113" width="36" height="22" rx="4"/>
  <text class="fig-text" x="276" y="128" text-anchor="middle">-8</text>
</svg>
```

```html figure=arrow
<svg viewBox="0 0 300 218" role="img" aria-label="The cost seen from above, drawn against the intercept, from −1 to 5, and the line's slope, from 0 to 3.5, on equal scales. The lowest point is at intercept 1 and slope 2, where J is 1. The ring of cost 4 around it is so long and thin that only its two sides fit in the frame, as two curves that run from upper left to lower right. The line 2 plus km, at intercept 2 and slope 1, lies on the lower side. From it the gradient, (−2, −8), points down and a little left, straight out of the ring. The step of gradient descent points the opposite way, up and a little right, into the ring, to intercept 2.2 and slope 1.8.">
  <defs><marker id="arrow-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="arrow-head2" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="arrow-fill" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.arrow-fill { fill: var(--accent); } .arrow-low { fill: none; stroke: var(--fg); } .arrow-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 182 H288 M36 182 V14"/>
  <path class="fig-line" d="M86.4 182 V186"/>
  <text class="fig-note" x="86.4" y="198" text-anchor="middle">0</text>
  <path class="fig-line" d="M170.4 182 V186"/>
  <text class="fig-note" x="170.4" y="198" text-anchor="middle">2</text>
  <path class="fig-line" d="M254.4 182 V186"/>
  <text class="fig-note" x="254.4" y="198" text-anchor="middle">4</text>
  <path class="fig-line" d="M32 165.2 H36"/>
  <text class="fig-note" x="29" y="169.2" text-anchor="end">0</text>
  <path class="fig-line" d="M32 123.2 H36"/>
  <text class="fig-note" x="29" y="127.2" text-anchor="end">1</text>
  <path class="fig-line" d="M32 81.2 H36"/>
  <text class="fig-note" x="29" y="85.2" text-anchor="end">2</text>
  <path class="fig-line" d="M32 39.2 H36"/>
  <text class="fig-note" x="29" y="43.2" text-anchor="end">3</text>
  <text class="fig-note" x="288" y="212" text-anchor="end">intercept</text>
  <path class="fig-line" d="M136.4 52.4 L140.6 53.5 L144.8 54.7 L149 55.9 L153.2 57.1 L157.4 58.3 L161.5 59.5 L165.7 60.7 L169.9 62 L174 63.2 L178.1 64.4 L182.2 65.6 L186.3 66.9 L190.4 68.1 L194.5 69.4 L198.5 70.6 L202.5 71.9 L206.5 73.2 L210.5 74.4 L214.5 75.7 L218.4 77 L222.3 78.2 L226.1 79.5 L230 80.8 L233.8 82 L237.5 83.3 L241.3 84.6 L245 85.8 L248.7 87.1 L252.3 88.4 L255.9 89.6 L259.4 90.9 L263 92.1 L266.4 93.4 L269.9 94.7 L273.3 95.9 L276.6 97.1 L279.9 98.4 L283.2 99.6 L286.4 100.8 M287 147.8 L283.8 147.3 L280.6 146.8 L277.3 146.2 L273.9 145.6 L270.6 145 L267.1 144.4 L263.7 143.8 L260.2 143.1 L256.6 142.4 L253 141.8 L249.4 141 L245.8 140.3 L242.1 139.6 L238.3 138.8 L234.6 138 L230.8 137.2 L226.9 136.4 L223.1 135.6 L219.2 134.7 L215.3 133.8 L211.3 132.9 L207.4 132 L203.4 131.1 L199.4 130.2 L195.3 129.3 L191.3 128.3 L187.2 127.3 L183.1 126.3 L179 125.3 L174.9 124.3 L170.7 123.3 L166.6 122.2 L162.4 121.2 L158.2 120.1 L154.1 119 L149.9 117.9 L145.7 116.8 L141.5 115.7 L137.3 114.6 L133 113.5 L128.8 112.3 L124.6 111.2 L120.4 110 L116.2 108.9 L112 107.7 L107.8 106.5 L103.6 105.3 L99.4 104.1 L95.3 102.9 L91.1 101.7 L86.9 100.4 L82.8 99.2 L78.7 98 L74.6 96.8 L70.5 95.5 L66.4 94.3 L62.3 93 L58.3 91.8 L54.3 90.5 L50.3 89.2 L46.3 88 L42.3 86.7 L38.4 85.4 M37.6 27.7 L41.5 28.6 L45.5 29.5 L49.4 30.4 L53.4 31.3 L57.4 32.2 L61.5 33.1 L65.5 34.1 L69.6 35.1 L73.7 36.1 L77.8 37.1 L81.9 38.1 L86.1 39.1 L90.2 40.2 L94.4 41.2 L98.6 42.3 L102.7 43.4 L106.9 44.5 L111.1 45.6 L115.3 46.7 L119.5 47.8 L123.8 48.9 L128 50.1 L132.2 51.2 L136.4 52.4"/>
  <circle class="arrow-low" cx="128.4" cy="81.2" r="4"/>
  <path class="fig-line" d="M170.4 123.2 L162 156.8" marker-end="url(#arrow-head)"/>
  <path class="fig-line fig-focus" d="M170.4 123.2 L178.8 89.6" marker-end="url(#arrow-head2)"/>
  <circle class="arrow-dot" cx="170.4" cy="123.2" r="3"/>
  <text class="fig-text" x="188" y="100">the step</text>
  <text class="fig-note" x="154" y="164" text-anchor="end">gradient (−2, −8)</text>
  <text class="fig-note" x="292" y="26" text-anchor="end">lowest: J = 1</text>
  <path class="fig-line" d="M230 30 L132.4 78.2"/>
  <text class="fig-note" x="180" y="123">2 + x</text>
  <text class="fig-note" x="262" y="84.9" text-anchor="middle">J = 4</text>
  <text class="fig-note" x="262" y="159.5" text-anchor="middle">J = 4</text>
  <text class="fig-note" x="42" y="22">line's slope</text>
</svg>
```

```html figure=after
<svg viewBox="0 0 300 196" role="img" aria-label="The cost after one step from the line 2 plus km, drawn against the learning rate from 0 to 0.2. A dashed level line marks the cost before the step, 4. A dashed straight line falls from 4 at the rate 68 per unit of learning rate: the change that the slope alone predicts. The true cost is a curve that leaves 4 along that line, bends upwards, is lowest near a rate of 0.085, and crosses 4 again near 0.17. Three rates are marked: 0.02 gives 2.80, 0.1 gives 1.22 and 0.2 gives 6.48.">
  <style>.after-ring { fill: var(--bg); stroke: var(--accent); } .after-dash { stroke-dasharray: 4 3; }</style>
  <path class="fig-line" d="M40 160 H288 M40 160 V16"/>
  <path class="fig-line" d="M36 120 H40"/>
  <text class="fig-note" x="33" y="124" text-anchor="end">2</text>
  <path class="fig-line" d="M36 80 H40"/>
  <text class="fig-note" x="33" y="84" text-anchor="end">4</text>
  <path class="fig-line" d="M36 40 H40"/>
  <text class="fig-note" x="33" y="44" text-anchor="end">6</text>
  <path class="fig-line" d="M62 160 V164"/>
  <text class="fig-note" x="62" y="176" text-anchor="middle">0.02</text>
  <path class="fig-line" d="M150 160 V164"/>
  <text class="fig-note" x="150" y="176" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M260 160 V164"/>
  <text class="fig-note" x="260" y="176" text-anchor="middle">0.2</text>
  <text class="fig-note" x="288" y="190" text-anchor="end">learning rate</text>
  <text class="fig-note" x="46" y="22">J after one step</text>
  <path class="fig-line after-dash" d="M40 80 H288"/>
  <text class="fig-note" x="284" y="94" text-anchor="end">before: 4</text>
  <path class="fig-line after-dash" d="M40 80 L104.7 160"/>
  <path class="fig-line fig-focus" d="M40 80 L42.8 83.3 L45.5 86.6 L48.3 89.7 L51 92.8 L53.8 95.7 L56.5 98.6 L59.3 101.3 L62 104 L64.8 106.5 L67.5 109 L70.3 111.3 L73 113.6 L75.8 115.7 L78.5 117.8 L81.3 119.7 L84 121.5 L86.8 123.3 L89.5 124.9 L92.3 126.5 L95 127.9 L97.8 129.2 L100.5 130.5 L103.3 131.6 L106 132.7 L108.8 133.6 L111.5 134.4 L114.3 135.2 L117 135.8 L119.8 136.3 L122.5 136.8 L125.3 137.1 L128 137.3 L130.8 137.5 L133.5 137.5 L136.3 137.4 L139 137.3 L141.8 137 L144.5 136.6 L147.3 136.2 L150 135.6 L152.8 134.9 L155.5 134.2 L158.3 133.3 L161 132.3 L163.8 131.2 L166.5 130.1 L169.3 128.8 L172 127.4 L174.8 125.9 L177.5 124.4 L180.3 122.7 L183 120.9 L185.8 119 L188.5 117.1 L191.3 115 L194 112.8 L196.8 110.5 L199.5 108.2 L202.3 105.7 L205 103.1 L207.8 100.4 L210.5 97.6 L213.3 94.8 L216 91.8 L218.8 88.7 L221.5 85.5 L224.3 82.2 L227 78.8 L229.8 75.4 L232.5 71.8 L235.3 68.1 L238 64.3 L240.8 60.4 L243.5 56.4 L246.3 52.3 L249 48.2 L251.8 43.9 L254.5 39.5 L257.3 35 L260 30.4 L262.8 25.7 L265.5 20.9"/>
  <circle class="after-ring" cx="62" cy="104" r="4"/>
  <circle class="after-ring" cx="150" cy="135.6" r="4"/>
  <circle class="after-ring" cx="260" cy="30.4" r="4"/>
  <text class="fig-text" x="70" y="100">2.80</text>
  <text class="fig-text" x="150" y="126.6" text-anchor="middle">1.22</text>
  <text class="fig-text" x="252" y="34.4" text-anchor="end">6.48</text>
  <text class="fig-note" x="112" y="156">slope alone: 4 − 68 × rate</text>
</svg>
```

```html figure=decay
<svg viewBox="0 0 300 258" role="img" aria-label="Four bar strips on one scale. Each shows the distance of the line's slope from 2, the lowest point, at the start and after each step, starting 2 below. With a learning rate of 0.05 each step multiplies the distance by 0.9, and after six steps it is still 1.06 below. With 0.25 the factor is 0.5: the bars halve, 2, 1, 0.5, 0.25. With 0.75 the factor is −0.5: the bars halve and change side each step. With 1.1 the factor is −1.2: the bars change side and grow, 2, 2.4, 2.88, 3.46, 4.15.">
  <style>.decay-bar { fill: var(--muted); } .decay-up { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="12">rate 0.05: each step × 0.9</text>
  <path class="fig-line" d="M52 24 H284"/>
  <text class="fig-note" x="46" y="28" text-anchor="end">0</text>
  <rect class="decay-bar" x="61" y="24" width="18" height="14.000" data-value="2" data-dim="h"/>
  <rect class="decay-bar" x="93" y="24" width="18" height="12.600" data-value="1.8" data-dim="h"/>
  <rect class="decay-bar" x="125" y="24" width="18" height="11.340" data-value="1.62" data-dim="h"/>
  <rect class="decay-bar" x="157" y="24" width="18" height="10.206" data-value="1.458" data-dim="h"/>
  <rect class="decay-bar" x="189" y="24" width="18" height="9.185" data-value="1.3122" data-dim="h"/>
  <rect class="decay-bar" x="221" y="24" width="18" height="8.267" data-value="1.18098" data-dim="h"/>
  <rect class="decay-bar" x="253" y="24" width="18" height="7.440" data-value="1.06288" data-dim="h"/>
  <text class="fig-note" x="8" y="62">rate 0.25: each step × 0.5</text>
  <path class="fig-line" d="M52 74 H284"/>
  <text class="fig-note" x="46" y="78" text-anchor="end">0</text>
  <rect class="decay-bar" x="61" y="74" width="18" height="14.000" data-value="2" data-dim="h"/>
  <rect class="decay-bar" x="93" y="74" width="18" height="7.000" data-value="1" data-dim="h"/>
  <rect class="decay-bar" x="125" y="74" width="18" height="3.500" data-value="0.5" data-dim="h"/>
  <rect class="decay-bar" x="157" y="74" width="18" height="1.750" data-value="0.25" data-dim="h"/>
  <rect class="decay-bar" x="189" y="74" width="18" height="0.875" data-value="0.125" data-dim="h"/>
  <rect class="decay-bar" x="221" y="74" width="18" height="0.438" data-value="0.0625" data-dim="h"/>
  <rect class="decay-bar" x="253" y="74" width="18" height="0.219" data-value="0.03125" data-dim="h"/>
  <text class="fig-note" x="8" y="112">rate 0.75: each step × (−0.5)</text>
  <path class="fig-line" d="M52 132 H284"/>
  <text class="fig-note" x="46" y="136" text-anchor="end">0</text>
  <rect class="decay-bar" x="61" y="132" width="18" height="14.000" data-value="2" data-dim="h"/>
  <rect class="decay-up" x="93" y="125.000" width="18" height="7.000" data-value="1" data-dim="h"/>
  <rect class="decay-bar" x="125" y="132" width="18" height="3.500" data-value="0.5" data-dim="h"/>
  <rect class="decay-up" x="157" y="130.250" width="18" height="1.750" data-value="0.25" data-dim="h"/>
  <rect class="decay-bar" x="189" y="132" width="18" height="0.875" data-value="0.125" data-dim="h"/>
  <rect class="decay-up" x="221" y="131.563" width="18" height="0.438" data-value="0.0625" data-dim="h"/>
  <rect class="decay-bar" x="253" y="132" width="18" height="0.219" data-value="0.03125" data-dim="h"/>
  <text class="fig-note" x="8" y="170">rate 1.1: each step × (−1.2)</text>
  <path class="fig-line" d="M52 206 H284"/>
  <text class="fig-note" x="46" y="210" text-anchor="end">0</text>
  <rect class="decay-bar" x="61" y="206" width="18" height="14.000" data-value="2" data-dim="h"/>
  <rect class="decay-up" x="93" y="189.200" width="18" height="16.800" data-value="2.4" data-dim="h"/>
  <rect class="decay-bar" x="125" y="206" width="18" height="20.160" data-value="2.88" data-dim="h"/>
  <rect class="decay-up" x="157" y="181.808" width="18" height="24.192" data-value="3.456" data-dim="h"/>
  <rect class="decay-bar" x="189" y="206" width="18" height="29.030" data-value="4.1472" data-dim="h"/>
  <text class="fig-note" x="70" y="250" text-anchor="middle">0</text>
  <text class="fig-note" x="102" y="250" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="250" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="250" text-anchor="middle">3</text>
  <text class="fig-note" x="198" y="250" text-anchor="middle">4</text>
  <text class="fig-note" x="230" y="250" text-anchor="middle">5</text>
  <text class="fig-note" x="262" y="250" text-anchor="middle">6</text>
  <text class="fig-note" x="8" y="250">step</text>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 150" role="img" aria-label="A number line for the line's slope, from 0 to 2. A walk with a learning rate of 0.25 starts at 0 and moves to 1, 1.5 and 1.75: steps of 1, 0.5 and 0.25. Under each point is the slope of the cost there: −4, −2, −1 and −0.5, and 0 at the lowest point, 2. Each step is minus 0.25 times the slope at the point it leaves.">
  <defs><marker id="shrink-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.shrink-low { fill: none; stroke: var(--accent); } .shrink-pt { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="14">a step is -0.25 × the slope of J</text>
  <path class="fig-line" d="M22 64 H284"/>
  <path class="fig-line" d="M30 46 H148" marker-end="url(#shrink-head)"/>
  <text class="fig-text" x="90" y="38" text-anchor="middle">1</text>
  <path class="fig-line" d="M150 46 H208" marker-end="url(#shrink-head)"/>
  <text class="fig-text" x="180" y="38" text-anchor="middle">0.5</text>
  <path class="fig-line" d="M210 46 H238" marker-end="url(#shrink-head)"/>
  <text class="fig-text" x="225" y="38" text-anchor="middle">0.25</text>
  <circle class="shrink-pt" cx="30" cy="64" r="3.5"/>
  <circle class="shrink-pt" cx="150" cy="64" r="3.5"/>
  <circle class="shrink-pt" cx="210" cy="64" r="3.5"/>
  <circle class="shrink-pt" cx="240" cy="64" r="3.5"/>
  <circle class="shrink-low" cx="270" cy="64" r="5"/>
  <text class="fig-note" x="30" y="84" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="84" text-anchor="middle">1</text>
  <text class="fig-note" x="210" y="84" text-anchor="middle">1.5</text>
  <text class="fig-note" x="240" y="84" text-anchor="middle">1.75</text>
  <text class="fig-note" x="270" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="30" y="104" text-anchor="middle">-4</text>
  <text class="fig-text" x="150" y="104" text-anchor="middle">-2</text>
  <text class="fig-text" x="210" y="104" text-anchor="middle">-1</text>
  <text class="fig-text" x="240" y="104" text-anchor="middle">-0.5</text>
  <text class="fig-note" x="270" y="104" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="126">upper numbers: the line's slope</text>
  <text class="fig-note" x="8" y="142">lower numbers: the slope of J</text>
</svg>
```

```html figure=rows
<svg viewBox="0 0 300 136" role="img" aria-label="Two number lines from −22 to 4. Top: the slope for the intercept that each row gives alone, its error: −5, −3, −2, −1 and 1, with their mean, −2, ringed. Bottom: the slope for the line's slope that each row gives alone, its error times km: −20 for row 4, −15, −6, −1, and 2 for row 2, with their mean, −8, ringed. No single row gives −8.">
  <style>.rows-dot { fill: var(--fg); } .rows-mean { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">slope for the intercept, by row</text>
  <path class="fig-line" d="M30 42 H290"/>
  <path class="fig-line" d="M50 42 V46"/>
  <text class="fig-note" x="50" y="58" text-anchor="middle">-20</text>
  <path class="fig-line" d="M150 42 V46"/>
  <text class="fig-note" x="150" y="58" text-anchor="middle">-10</text>
  <path class="fig-line" d="M250 42 V46"/>
  <text class="fig-note" x="250" y="58" text-anchor="middle">0</text>
  <circle class="rows-dot" cx="240" cy="42" r="3.5"/>
  <circle class="rows-dot" cx="260" cy="42" r="3.5"/>
  <circle class="rows-dot" cx="230" cy="42" r="3.5"/>
  <circle class="rows-dot" cx="200" cy="42" r="3.5"/>
  <circle class="rows-dot" cx="220" cy="42" r="3.5"/>
  <circle class="rows-mean" cx="230" cy="42" r="7"/>
  <text class="fig-text" x="230" y="30" text-anchor="middle">mean −2</text>
  <text class="fig-note" x="8" y="84">for the line's slope, by row</text>
  <path class="fig-line" d="M30 112 H290"/>
  <path class="fig-line" d="M50 112 V116"/>
  <text class="fig-note" x="50" y="128" text-anchor="middle">-20</text>
  <path class="fig-line" d="M150 112 V116"/>
  <text class="fig-note" x="150" y="128" text-anchor="middle">-10</text>
  <path class="fig-line" d="M250 112 V116"/>
  <text class="fig-note" x="250" y="128" text-anchor="middle">0</text>
  <circle class="rows-dot" cx="240" cy="112" r="3.5"/>
  <circle class="rows-dot" cx="270" cy="112" r="3.5"/>
  <circle class="rows-dot" cx="190" cy="112" r="3.5"/>
  <circle class="rows-dot" cx="50" cy="112" r="3.5"/>
  <circle class="rows-dot" cx="100" cy="112" r="3.5"/>
  <circle class="rows-mean" cx="170" cy="112" r="7"/>
  <text class="fig-text" x="170" y="100" text-anchor="middle">mean −8</text>
  <text class="fig-note" x="50" y="100" text-anchor="middle">row 4</text>
  <text class="fig-note" x="270" y="100" text-anchor="middle">row 2</text>
</svg>
```

```html figure=plan
<svg viewBox="0 0 300 264" role="img" aria-label="The plan as six boxes in a chain, in two parts. Part one: the cost of one row, then its slope in each parameter, then the gradient, which is the average slope over the rows. Part two: a step against the gradient, then how large the step may be, then where the walk stops.">
  <defs><marker id="plan-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="plan-b0" x="8" y="8" width="232" height="28" rx="4"/>
  <text class="fig-note" x="18" y="26">the cost of one row</text>
  <path class="fig-line" d="M40 36 V52" marker-end="url(#plan-arrow)" data-to="plan-b1"/>
  <rect class="fig-box" id="plan-b1" x="8" y="52" width="232" height="28" rx="4"/>
  <text class="fig-note" x="18" y="70">its slope in each parameter</text>
  <path class="fig-line" d="M40 80 V96" marker-end="url(#plan-arrow)" data-to="plan-b2"/>
  <rect class="fig-box fig-focus" id="plan-b2" x="8" y="96" width="232" height="28" rx="4"/>
  <text class="fig-text" x="18" y="114">the gradient</text>
  <text class="fig-note" x="104" y="114">= the average slope</text>
  <path class="fig-line" d="M40 124 V140" marker-end="url(#plan-arrow)" data-to="plan-b3"/>
  <rect class="fig-box" id="plan-b3" x="8" y="140" width="232" height="28" rx="4"/>
  <text class="fig-note" x="18" y="158">a step against the gradient</text>
  <path class="fig-line" d="M40 168 V184" marker-end="url(#plan-arrow)" data-to="plan-b4"/>
  <rect class="fig-box" id="plan-b4" x="8" y="184" width="232" height="28" rx="4"/>
  <text class="fig-note" x="18" y="202">how large the step may be</text>
  <path class="fig-line" d="M40 212 V228" marker-end="url(#plan-arrow)" data-to="plan-b5"/>
  <rect class="fig-box" id="plan-b5" x="8" y="228" width="232" height="28" rx="4"/>
  <text class="fig-note" x="18" y="246">where the walk stops</text>
  <path class="fig-line" d="M252 8 V124 M248 8 H252 M248 124 H252"/>
  <text class="fig-note" x="258" y="62">part</text>
  <text class="fig-note" x="258" y="76">one</text>
  <path class="fig-line" d="M252 140 V256 M248 140 H252 M248 256 H252"/>
  <text class="fig-note" x="258" y="194">part</text>
  <text class="fig-note" x="258" y="208">two</text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 296" role="img" aria-label="A chain for the delivery of 4 km in 11 minutes and the line 2 plus 1 times km. Two boxes at the top, the intercept 2 and the line's slope 1, both lead to the prediction, 2 + 1 times 4 = 6. The prediction changes 1 times as fast as the intercept and 4 times as fast as the line's slope, because this row has 4 km. The error, 6 − 11 = −5, changes as fast as the prediction. The row cost, half of the error squared, 12.5, changes −5 times as fast as the error. So the row cost changes 1 times 1 times −5 = −5 times as fast as the intercept, and 4 times 1 times −5 = −20 times as fast as the line's slope.">
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-a" x="8" y="8" width="132" height="28" rx="4"/>
  <text class="fig-note" x="18" y="26">intercept: 2</text>
  <rect class="fig-box" id="chain-b" x="160" y="8" width="132" height="28" rx="4"/>
  <text class="fig-note" x="170" y="26">line's slope: 1</text>
  <path class="fig-line" d="M24 36 V78" marker-end="url(#chain-arrow)" data-to="chain-p"/>
  <text class="fig-note" x="34" y="61">1 times as fast</text>
  <path class="fig-line" d="M176 36 V78" marker-end="url(#chain-arrow)" data-to="chain-p"/>
  <text class="fig-note" x="186" y="61">4 times as fast</text>
  <rect class="fig-box" id="chain-p" x="8" y="78" width="284" height="28" rx="4"/>
  <text class="fig-note" x="18" y="96">prediction: 2 + 1 × 4 = 6</text>
  <path class="fig-line" d="M24 106 V148" marker-end="url(#chain-arrow)" data-to="chain-e"/>
  <text class="fig-note" x="34" y="131">1 times as fast</text>
  <rect class="fig-box" id="chain-e" x="8" y="148" width="284" height="28" rx="4"/>
  <text class="fig-note" x="18" y="166">error: 6 − 11 = −5</text>
  <path class="fig-line" d="M24 176 V218" marker-end="url(#chain-arrow)" data-to="chain-c"/>
  <text class="fig-note" x="34" y="201">−5 times as fast</text>
  <rect class="fig-box" id="chain-c" x="8" y="218" width="284" height="28" rx="4"/>
  <text class="fig-note" x="18" y="236">row cost: half of 25 = 12.5</text>
  <text class="fig-note" x="8" y="268">intercept: 1 × 1 × (−5) =</text>
  <text class="fig-text" x="180" y="268">−5</text>
  <text class="fig-note" x="8" y="286">line's slope: 4 × 1 × (−5) =</text>
  <text class="fig-text" x="200" y="286">−20</text>
</svg>
```

```html figure=ones
<svg viewBox="0 0 300 124" role="img" aria-label="The prediction of the line 2 plus 1 times km for the delivery of 4 km, written as two products: the intercept 2 times an input that is always 1, plus the line's slope 1 times the input 4 km, which is 6. Each input is the rate at which its parameter moves the prediction.">
  <style>.ones-one { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="fig-box" x="24" y="30" width="40" height="28" rx="4"/>
  <text class="fig-note" x="44" y="48" text-anchor="middle">2</text>
  <text class="fig-note" x="74" y="48" text-anchor="middle">×</text>
  <rect class="ones-one" x="84" y="30" width="40" height="28" rx="4"/>
  <text class="fig-text" x="104" y="48" text-anchor="middle">1</text>
  <text class="fig-note" x="139" y="48" text-anchor="middle">+</text>
  <rect class="fig-box" x="154" y="30" width="40" height="28" rx="4"/>
  <text class="fig-note" x="174" y="48" text-anchor="middle">1</text>
  <text class="fig-note" x="204" y="48" text-anchor="middle">×</text>
  <rect class="fig-box" x="214" y="30" width="40" height="28" rx="4"/>
  <text class="fig-note" x="234" y="48" text-anchor="middle">4</text>
  <text class="fig-note" x="264" y="48">= 6</text>
  <text class="fig-note" x="44" y="20" text-anchor="middle">intercept</text>
  <text class="fig-note" x="174" y="20" text-anchor="middle">line's slope</text>
  <text class="fig-text" x="104" y="76" text-anchor="middle">input: always 1</text>
  <text class="fig-note" x="234" y="76" text-anchor="middle">input: 4 km</text>
  <text class="fig-note" x="8" y="100">an input is how fast its</text>
  <text class="fig-note" x="8" y="116">parameter moves the prediction</text>
</svg>
```

```html figure=meet
<svg viewBox="0 0 300 140" role="img" aria-label="Two boxes, gradient descent with many small steps and the closed form with one calculation, both lead to one box: the point where the gradient is 0, the line 1 plus 2 times km. Gradient descent stops moving there, and the closed form solves for it.">
  <defs><marker id="meet-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="meet-gd" x="8" y="8" width="132" height="44" rx="4"/>
  <text class="fig-note" x="74" y="26" text-anchor="middle">gradient descent</text>
  <text class="fig-note" x="74" y="42" text-anchor="middle">many small steps</text>
  <rect class="fig-box" id="meet-cf" x="160" y="8" width="132" height="44" rx="4"/>
  <text class="fig-note" x="226" y="26" text-anchor="middle">closed form</text>
  <text class="fig-note" x="226" y="42" text-anchor="middle">one calculation</text>
  <path class="fig-line" d="M74 52 V104" marker-end="url(#meet-arrow)" data-to="meet-zero"/>
  <text class="fig-note" x="82" y="72">it stops moving here</text>
  <path class="fig-line" d="M226 52 V104" marker-end="url(#meet-arrow)" data-to="meet-zero"/>
  <text class="fig-note" x="218" y="92" text-anchor="end">it solves for this</text>
  <rect class="fig-box fig-focus" id="meet-zero" x="40" y="104" width="220" height="28" rx="4"/>
  <text class="fig-text" x="52" y="122">gradient 0</text>
  <text class="fig-note" x="128" y="122">at the line 1 + 2x</text>
</svg>
```
