# Facts for "The closed form solution: the best line from one formula"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each at least once)
- slope of the cost, zero slope at the lowest point, the same five deliveries, the curve $(\theta_1 - 2)^2 + 1$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/
- the full derivation, every line of algebra with its reason, on the same five deliveries, plus the proof that the point is a minimum: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/
- the cost $J(\theta)$, residual, convex: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- hypothesis, $x_0 = 1$, dot product, $\theta^T x$, independent and dependent variable: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- a matrix, and the row times column rule, slowly: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- the inverse of a square matrix of any size, by hand, and when none exists: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/
- one slope per parameter, partial derivatives, gradient: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- IID, independence between rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- small n, large p, and the curse of dimensionality: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- feature engineering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- scikit-learn's `LinearRegression` in use: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/
- the step by step method: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- choosing between the formula and stepping: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/

## What problem this solves
- training a linear regression = estimating the parameters $\theta$ with the lowest cost $J(\theta)$. $J$: half the mean squared gap between prediction and true value (reminder, link)
- at the lowest point the slope of the cost is zero (link)
- for linear regression with squared errors, "slope of $J$ is zero" can be solved exactly, by algebra
- **closed form solution**: a formula giving the parameters in a fixed number of operations. no starting guess, no search
- uses matrix products and one inverse
- example throughout: five deliveries, $x$ distance in km, $y$ time in minutes: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10)

## The idea: slope of the cost to zero, then solve. Figure `flat`
- one parameter first. lines through $(3, 7)$, the mean distance and mean time. cost, worked out in the earlier post: $J(\theta_1) = (\theta_1 - 2)^2 + 1$
- slope of that curve: $2(\theta_1 - 2)$. set to zero: $2(\theta_1 - 2) = 0$, so $\theta_1 = 2$. one equation, one unknown, no search
- a full line has two parameters: intercept $\theta_0$, slope $\theta_1$. the cost has a slope in each. both zero: two equations, two unknowns
- $d$ features: $d + 1$ parameters, $d + 1$ equations. matrices write and solve them all together
- zero slope could in general also be a maximum. here always a minimum: this cost is convex, for any data (link)
- `flat`: cost against the line's slope, U with its bottom at slope 2, cost 1, flat tangent there

## The data as a matrix and a vector. Figure `data`
- **matrix**: a grid of numbers. size written rows × columns: 5 rows, 2 columns is 5 × 2 (link)
- **vector**: a matrix with one column
- times go into the vector $y$, one entry per delivery: 5 × 1. for $n$ rows, $n \times 1$
- features go into $X$, the **design matrix**: one row per delivery, one column per feature
- distance alone would make $X$ $n \times 1$. it gets a second column, all ones (next part)
- any table splits this way. $n$ students: hours studied (5, 8, 20, ...) and CGPA, a grade average (5, 7.5, 8, ...). which is the independent variable? hours studied, goes into $X$. CGPA depends on the hours: dependent variable, goes into $y$ (link for the two terms)
- `data`: left, the five dots. right, $X$ (columns x0 of ones, x1 of distances) and $y$. the fourth delivery, 4 km in 11 minutes, marked in all three: a dot, the row (1, 4) of $X$, the entry 11 of $y$
- the figure already shows the ones column x0: say that it is explained next

## The column of ones. Figure `product`
- hypothesis for one feature: $\hat{y} = \theta_0 + \theta_1 x$. a weighted sum of the inputs, but $\theta_0$ multiplies nothing
- fix: a feature $x_0$ equal to 1 in every row. $\theta_0 \times 1 = \theta_0$, prediction unchanged (reminder, link)
- so $X$ is $n \times 2$. parameters: the vector $\theta$, 2 × 1, entries $\theta_0$, $\theta_1$
- matrix product, reminder: entry of $AB$ = a row of $A$ with a column of $B$, multiplied pair by pair and added (a dot product)
- so $A$ needs as many columns as $B$ has rows. $n \times m$ times $m \times p$ gives $n \times p$. inner sizes match, outer sizes stay

$$
\begin{aligned}
\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \begin{bmatrix} 5 \\ 6 \end{bmatrix} &= \begin{bmatrix} 1 \times 5 + 2 \times 6 \\ 3 \times 5 + 4 \times 6 \end{bmatrix} \\
&= \begin{bmatrix} 17 \\ 39 \end{bmatrix}
\end{aligned}
$$

- $X$ 5 × 2 times $\theta$ 2 × 1: 5 × 1, the size of $y$. one prediction per delivery:

$$
\hat{y} = X\theta
$$

- row 4 of $X$ is (1, 4): gives $\theta_0 + 4\theta_1$, the prediction for 4 km
- one row alone: $\theta^T x^{(i)}$, a single number. $x^{(i)}$: row $i$ written as a column
- **vectorization**: all rows written as one matrix product in place of a loop. shorter equations, faster code: a matrix library runs the product in optimised native code, no Java or Python loop over rows and features
- `product`: X times θ, each row giving one prediction, row 4 marked, sizes 5 × 2, 2 × 1, 5 × 1 with the inner numbers matching

## From one feature to $d$. Figure `sizes`
- real data: many features, $X$ grows wide. column $x_0$, then $d$ feature columns, each with its own $\theta$
- $X$: $n \times (d + 1)$. $\theta$: $(d + 1) \times 1$. $X\theta$: $n \times 1$
- often written loosely as $n \times d$ and $d \times 1$, the ones column left unsaid
- entry by entry:

$$
h_\theta(x^{(i)}) = \sum_{j=0}^{d} \theta_j x_j^{(i)}
$$

- $h_\theta(x^{(i)})$: the prediction for row $i$, same as entry $i$ of $\hat{y}$
- $j$ runs over columns, the independent variables. for students: hours studied in the library, classes attended, assignments solved
- raised $(i)$ runs over rows, the observations: one student each. an index, not a power
- `sizes`: X wide, θ short, ŷ tall. row i and column j marked

## A tiny example: three rows, two unknowns
- three rows, $x_1$ of 5, 3, 2 and $y$ of 6, 8, 9. $X$ and $y$ known, $\theta$ not. two parameters because one feature plus the intercept

$$
\begin{bmatrix} 1 & 5 \\ 1 & 3 \\ 1 & 2 \end{bmatrix} \begin{bmatrix} \theta_0 \\ \theta_1 \end{bmatrix} = \begin{bmatrix} 6 \\ 8 \\ 9 \end{bmatrix}
$$

- multiplied out, one equation per row:

$$
\begin{aligned}
\theta_0 + 5\theta_1 &= 6 \\
\theta_0 + 3\theta_1 &= 8 \\
\theta_0 + 2\theta_1 &= 9
\end{aligned}
$$

- first minus second removes $\theta_0$: $2\theta_1 = -2$, so $\theta_1 = -1$. then $\theta_0 = 6 + 5 = 11$
- third equation, not used yet, agrees: $11 - 2 = 9$. only because these three points lie on one line
- more equations than unknowns: usually they contradict each other. the five deliveries do not lie on one line, so no $\theta$ satisfies all five equations
- hence the aim: the $\theta$ with the lowest cost, in place of an exact solution

## The cost in matrix form. Figure `cost`
- starting point:

$$
J(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

- vector $X\theta - y$: the gap of every row, prediction minus actual. the residual (actual minus prediction) with its sign turned. squaring removes the difference
- the earlier post on the lowest point takes the gap the other way, actual minus prediction. here prediction minus actual, the order in $X\theta - y$. say it once
- sum of squared gaps = the gap vector's dot product with itself. a dot product as a matrix product: a row times a column. so one copy has to be turned into a row
- **transpose** $A^T$: rows become columns

$$
\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}^T = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}
$$

- transpose of a column is a row. so

$$
J(\theta) = \frac{1}{2n} (X\theta - y)^T (X\theta - y)
$$

- sizes: $1 \times n$ times $n \times 1$ is 1 × 1, a single number
- `cost`: the flat line at 7 minutes. gaps 3, 4, 0, -4, -3. squares 9, 16, 0, 16, 9, sum 50. $J = 50 / (2 \times 5) = 5$

## The formula, step by step (short version). Figure `zero`
- every line with its reason is in the full derivation post (link here, early). here the main steps only
- step 1, multiply out the brackets. $2n$ moved to the left to keep it out of the way:

$$
\begin{aligned}
2n J(\theta) &= (X\theta - y)^T (X\theta - y) \\
&= \theta^T X^T X \theta - y^T X \theta \\
&\quad - \theta^T X^T y + y^T y \\
&= \theta^T X^T X \theta - 2\theta^T X^T y + y^T y
\end{aligned}
$$

  - rule used: $(AB)^T = B^T A^T$, order reversed. so $(X\theta)^T = \theta^T X^T$. then like $(a - b)(a - b)$
  - the two middle terms: each 1 × 1, each the transpose of the other. a single number is its own transpose, so they are equal and merge
- step 2, the slope. $\partial J / \partial \theta$: the vector holding the slope of $J$ in each parameter, the other parameters held still (link, gradient post)
  - each term behaves like its one-variable version

| Term | One variable | Slope |
| --- | --- | --- |
| $\theta^T X^T X \theta$ | $a\theta^2$, slope $2a\theta$ | $2X^T X\theta$ |
| $\theta^T X^T y$ | $b\theta$, slope $b$ | $X^T y$ |
| $y^T y$ | a constant | 0 |

  - condition for the first row: the matrix in the middle equals its own transpose. $X^T X$ always does
  - put together and divided by $2n$: the 2 cancels

$$
\begin{aligned}
\frac{\partial J}{\partial \theta} &= \frac{1}{n} \left( X^T X \theta - X^T y \right) \\
&= \frac{1}{n} X^T (X\theta - y)
\end{aligned}
$$

- what $X^T (X\theta - y)$ is, for the deliveries: $X^T$ has a row of ones and a row of distances. so two sums: the gaps added plainly, and the gaps each times its distance. the figure's two sums
- flat line: sums 0 and -20. divided by $n = 5$: slopes 0 and $-4$. negative in $\theta_1$, so raising $\theta_1$ lowers the cost
- best line $1 + 2x$: gaps -1, 2, 0, -2, 1. sums 0 and 0. both slopes zero
- `zero`: these two tables, flat line above, best line below
- step 3, slope to zero (the factor $1/n$ drops out). the **normal equation**:

$$
X^T X \theta = X^T y
$$

- step 4, solve. to get $\theta$ alone, undo the multiplication by $X^T X$: needs an inverse
  - **inverse** of a square matrix $A$: the matrix $A^{-1}$ with $A^{-1} A = I$. $I$, the identity matrix: ones on the diagonal, zeros elsewhere. multiplying by $I$ changes nothing, like multiplying by 1
  - only square matrices can have one, and not all of them do. $X$ itself is usually not square. $X^T X$ always is, $(d + 1) \times (d + 1)$
  - 2 × 2 rule (this size only; other sizes: link):

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

  - swap the diagonal pair, change the sign of the other two, divide by $ad - bc$. (this $d$ is an entry, not the number of features)
  - $ad - bc$: the **determinant**. if 0, division impossible: no inverse
  - multiply both sides on the left by $(X^T X)^{-1}$. left side becomes $I\theta = \theta$:

$$
\theta = (X^T X)^{-1} X^T y
$$

- condition: $X^T X$ has an inverse (last part of the post)
- one product gives the whole vector, $\theta_0$ to $\theta_d$. put in $X$ and $y$, nothing else needed

## Worked example 1: the five deliveries. Figure `steps`
1. $X^T X$: 2 × 2 however many rows. entries: number of rows 5, sum of distances 15 (twice), sum of squared distances 55

$$
X^T X = \begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}
$$

2. $X^T y$: sum of times 35, sum of distance times time $4 + 6 + 21 + 44 + 50 = 125$
3. determinant $5 \times 55 - 15 \times 15 = 275 - 225 = 50$. swap 5 and 55, change the sign of both 15s, divide by 50:

$$
(X^T X)^{-1} = \begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}
$$

4. multiply by $X^T y$:

$$
\begin{aligned}
\theta_0 &= 1.1 \times 35 - 0.3 \times 125 = 1 \\
\theta_1 &= -0.3 \times 35 + 0.1 \times 125 = 2
\end{aligned}
$$

- line $\hat{y} = 1 + 2x$, cost $J = 1$. the same best line as in the earlier posts
- `steps`: the four steps drawn, one product at a time

## Worked example 2: experience and salary. Figure `salary`
- five employees. years of experience 1, 2, 3, 4, 5. salary 2, 3, 4, 5, 6 lakh rupees a year (1 lakh = 100,000)
- independent variable: experience. to estimate: salary
- $X$ is the same as for the deliveries, so $X^T X$ and its inverse are already done
- reader's turn, before the figure: work out $X^T y$ and $\theta$
- $X^T y$: 20 and $2 + 6 + 12 + 20 + 30 = 70$

$$
\begin{aligned}
\theta_0 &= 1.1 \times 20 - 0.3 \times 70 = 1 \\
\theta_1 &= -0.3 \times 20 + 0.1 \times 70 = 1
\end{aligned}
$$

- salary = 1 + years. data exactly linear: starts from 1, each year adds 1. every row fits, $J = 0$
- the figure multiplies in another order: $(X^T X)^{-1} X^T$ first, a 2 × 5 matrix from $X$ alone, then times $y$. same $\theta$: grouping of a matrix product may change, order of the factors may not
- its rows: 0.8, 0.5, 0.2, -0.1, -0.4 and -0.2, -0.1, 0, 0.1, 0.2. each row is a set of weights on the five salaries. row 1: $1.6 + 1.5 + 0.8 - 0.5 - 2.4 = 1$. row 2: $-0.4 - 0.3 + 0 + 0.5 + 1.2 = 1$

### Two questions readers ask
- is all the training data used together in one equation? yes. every training row is inside $X$ and $y$
- so nothing is repeated, one calculation? yes. no starting value, no setting to tune
- exact (up to the computer's rounding), because it comes from the condition "slope is zero" itself. exact means the lowest cost possible for a line, not that the line passes through every point

## Demo `closed`
- five dots of the deliveries, fitted line, thin lines for the gaps. drag a dot up or down, or tap it and use "down" and "up" (whole minutes, 0 to 14)
- the formula runs again on every change. shown: intercept, slope, cost $J$, sum of y, sum of x times y
- starts at intercept 1, slope 2, $J$ 1, sums 35 and 125
- to try: dots at 2, 3, 4, 5, 6 give the salary line, intercept 1, slope 1, $J$ 0
- after it: moving a dot changes only $X^T y$. $X^T X$ and its inverse depend on the distances alone

## When the formula cannot be used. Figure `singular`
- **singular** matrix: square, determinant 0, no inverse. example rows (1, 2) and (2, 4): $1 \times 4 - 2 \times 2 = 0$. second row is twice the first
- the matrix to check is $X^T X$, not $X$
- two causes:
- **a redundant feature**: a column that can be worked out as a weighted sum of the other columns, the ones column included (link)
  - figure: $x_1$ the distance, $x_2$ twice the distance. $1 + 2x_1 + 0x_2$ and $1 + 0x_1 + 1x_2$ give the same five predictions
  - weight can be moved from $x_1$ to $x_2$, half as much, with no prediction changing. endlessly many $\theta$ share the lowest cost, so no formula can name "the" best one
  - cure: remove the column
  - only weighted sums count. $x^2$ is worked out from $x$ too, and is allowed when $x$ takes at least three different values
  - about independence between columns. IID is about independence between rows, a different thing (link)
  - deeper: columns that nearly repeat each other: an inverse exists, but the determinant is close to 0 and small changes in the data or rounding move $\theta$ a lot
- **too few rows**: fewer rows than parameters, $n < d + 1$: $X^T X$ is always singular
  - one delivery, two parameters: every line through that dot has cost 0. for the row (1, 4), $X^T X$ has rows (1, 4) and (4, 16), determinant $16 - 16 = 0$
  - at least as many rows as parameters: needed, not enough by itself (a redundant column still breaks it)
  - in practice $n$ far larger than $d$. keeping the number of features in check: part of feature engineering (link)
  - more columns than rows: "small n, large p", where the curse of dimensionality is felt most (link)
- `singular`: top, the 2 × 2 example. bottom, the table with the repeated column

### The pseudo inverse
- when $X^T X$ is singular and the columns have to stay: the **pseudo inverse** of $X$, takes the place of the whole $(X^T X)^{-1} X^T$, not only of the inverse
- exists for every matrix. equal to $(X^T X)^{-1} X^T$ whenever that inverse exists
- otherwise: among all $\theta$ with the lowest cost, gives the one whose entries have the smallest sum of squares
- on the repeated column above, $\theta = (1, 0.4, 0.8)$: $0.4x_1 + 0.8 \times 2x_1 = 2x_1$, the same predictions, 3, 5, 7, 9, 11
- the data is not changed
- Python, `@` is the matrix product, `.T` the transpose:

```python
import numpy as np
theta = np.linalg.inv(X.T @ X) @ X.T @ y   # the formula as written
theta = np.linalg.pinv(X) @ y              # the pseudo inverse
```

- in practice nobody types the formula: scikit-learn's `LinearRegression` finds the same lowest-cost $\theta$ directly, by a route that never forms the inverse. the work is choosing that method (link)

## When it costs too much
- first cost, forming $X^T X$: about $n \times d^2$ multiplications. 500 rows, 20 features: about 200,000
- grows in step with the rows. 5 million rows, a common size for real data, still 20 features: about 2 billion
- second cost, the inverse: about $d^3$ steps, whatever the number of rows. the usual method clears $d$ columns, clearing one changes up to $d$ rows, each row has $d$ numbers
- (exactly $d + 1$ in place of $d$. makes no difference at these sizes)

| Features $d$ | Numbers in $X^T X$ | Steps to invert |
| --- | --- | --- |
| 20 | 400 | 8,000 |
| 1,000 | 1 million | 1 billion |
| 100,000 | 10 billion | $10^{15}$ |

- 100,000 features: $X^T X$ alone is 80 GB at 8 bytes a number. inverting it: a long time even on a powerful computer
- some texts say the inverse takes about $n^3$ steps. there $n$ has to mean the size of the matrix being inverted. here that size is set by the features, not the rows: many features make the inverse slow, many rows only make $X^T X$ slower to form
- so: suits a modest number of features. with very many, parameters found step by step (link gradient descent; link the comparison post)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $n$, $d$ | number of rows, number of features |
| $X$ | "capital X": the design matrix, $n \times (d + 1)$, first column ones |
| $\theta$ | "theta": the vector of parameters, $(d + 1) \times 1$ |
| $y$, $\hat{y}$ | "y", "y hat": the true values, the predictions, both $n \times 1$ |
| $x_j^{(i)}$ | "x j of row i": feature $j$ of row $i$ |
| $J(\theta)$ | "J of theta": the cost, half the mean squared gap |
| $A^T$ | "A transpose": rows turned into columns |
| $A^{-1}$ | "A inverse": undoes multiplying by $A$ |
| $I$ | "the identity": ones on the diagonal, zeros elsewhere |
| $\partial J / \partial \theta$ | "partial J by theta": the slope of the cost in each parameter |

## To remember
- slope of $J$ set to zero and solved for $\theta$. exact, all data together, nothing repeated
- $X$ is $n \times (d + 1)$, first column ones. $X\theta$: the vector of predictions
- normal equation $X^T X \theta = X^T y$. solution $\theta = (X^T X)^{-1} X^T y$
- $X^T X$ must have an inverse: no redundant columns, and at least as many rows as parameters, in practice many more. otherwise remove features or use the pseudo inverse
- inverse costs about $d^3$ steps: suits few features

## Test yourself
1. three rows, $x$ of 1, 2, 3 and $y$ of 2, 4, 6. $X^T X$, its inverse, $X^T y$, $\theta$? -> $X^T X$ rows (3, 6) and (6, 14), determinant $42 - 36 = 6$. inverse: rows (14, -6) and (-6, 3), each divided by 6. $X^T y = (12, 28)$. $\theta_0 = (168 - 168)/6 = 0$, $\theta_1 = (-72 + 84)/6 = 2$. line $\hat{y} = 2x$
2. the fifth delivery took 15 minutes, not 10. new best line, using the inverse already found? -> $X^T y$ becomes (40, 150). $\theta_0 = 1.1 \times 40 - 0.3 \times 150 = -1$. $\theta_1 = -0.3 \times 40 + 0.1 \times 150 = 3$. $\hat{y} = 3x - 1$
3. the line $\hat{y} = 2 + x$ on the deliveries. gaps, the two sums in $X^T (X\theta - y)$, the two slopes of $J$, and which way to move each parameter? -> gaps -1, 1, -2, -5, -3. sums -10 and -40. divided by 5: -2 and -8. both negative: raise both
4. closed form or another choice? (a) 2,000 rows, 10 features (b) a million rows, 200,000 features (c) one column with a price in rupees and another with the same price in paise (100 paise = 1 rupee) -> (a) closed form, $X^T X$ is 11 × 11. (b) gradient descent, the inverse would take about $200{,}000^3 = 8 \times 10^{15}$ steps. (c) redundant columns, $X^T X$ singular: drop one, or use the pseudo inverse
5. a table with 8 rows and 12 features. why does the formula fail, and what helps? -> 13 parameters, only 8 rows: $X^T X$ is 13 × 13 and singular. fewer features, more rows, or the pseudo inverse
6. draw from memory the blocks $X$, $\theta$ and $y$ for $n$ rows and $d$ features, with sizes, and mark the column of ones -> wide block $X$, $n \times (d + 1)$, first column ones. short $\theta$, $(d + 1) \times 1$. tall $y$, $n \times 1$
