---
title: "A line as a classifier, and why it fails"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Using a least squares line to classify, the sign rule, nearest class means, and how one far row moves the cut."
---

You already have a tool that fits a line to data: [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/). Labels like 0 and 1 are numbers, so you can feed them to the same line. The question is whether the result is a good classifier. The short answer: yes, on easy data. It breaks when a row lies far from the rest.

## Fit a line to 0s and 1s

Take eight made-up rows with one feature $x$. Four have label 0, four have label 1.

| x | y |
|---|---|
| 1, 2, 3, 4 | 0 |
| 6, 7, 8, 9 | 1 |

We treat them as [independent draws from the same distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), the same assumption we make for any regression. **Least squares regression** is just another name for linear regression: pick the line with the smallest [sum of squared errors](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) $\sum (y - \hat{y})^2$. Nothing new.

The least squares line turns out to be

$$
\hat{y} = -\tfrac{1}{3} + \tfrac{x}{6}
$$

which is $\hat{y} = -0.333 + 0.1667x$. The [hypothesis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) is $h_\theta(x) = \theta^T x$, the same dot product with the added $x_0 = 1$.

To turn the line into a classifier, pick a threshold $\tau$. The usual default is 0.5:

- $h_\theta(x) \ge 0.5$: predict class 1.
- $h_\theta(x) < 0.5$: predict class 0.

This is the idea from [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): a [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), here a threshold on one feature.

Where is the cut? Solve $-1/3 + x/6 = 0.5$. That gives $x/6 = 5/6$, so $x = 5$. Every point with $x \ge 5$ is called class 1; every point with $x < 5$ is called class 0.

| x | y | line output | predicted |
|---|---|-------------|-----------|
| 1 | 0 | -0.167 | 0 |
| 2 | 0 | 0.000 | 0 |
| 3 | 0 | 0.167 | 0 |
| 4 | 0 | 0.333 | 0 |
| 6 | 1 | 0.667 | 1 |
| 7 | 1 | 0.833 | 1 |
| 8 | 1 | 1.000 | 1 |
| 9 | 1 | 1.167 | 1 |

All eight are right. There is a comfortable gap: the largest output of class 0 is 0.333, and the smallest output of class 1 is 0.667, so any threshold between those two values gets all eight right.

```figure
zeroone
Squares are label 0, triangles label 1. The fitted line crosses 0.5 at x = 5. The tinted region to the right is called class 1.
```

The threshold is chosen to suit the problem and the data. 0.5 is only the usual default. How to choose a better one is [a topic for week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).

### What is odd already

You might read $h_\theta(x) = 0.7$ as "a 70% chance that $y = 1$." That is only a reading. Nothing in the least squares fit makes the output a probability.

Look at the ends of the table. At $x = 9$ the line gives 1.167, and at $x = 1$ it gives $-0.167$. No probability is above 1 or below 0. A sloping line always leaves the range 0 to 1 on both sides, once $x$ is far enough out. Only a flat line (slope zero) can stay inside.

There is a second oddity. At $x = 9$, the true label is 1 and the output is 1.167. The error is $1 - 1.167 = -0.167$, squared to 0.028. The row is well inside class 1, clearly correct, yet the cost function still charges it. Being above 1 costs just as much as being below 1 by the same amount.

Training makes the squared error small. It never counts wrong classes. That gap between the two aims is where the trouble comes from.

## One far row breaks it

Add a ninth row: $x = 30$, $y = 1$. It is a triangle far to the right, deep on its own side, an easy "yes." It is an outlier, a row far from the rest, but a true value and not an error (an outlier is [checked before it is removed](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)).

Before you look at the figure, think about this: the old line already calls $x = 30$ class 1. Should the new row change anything? What will least squares do?

The old line at $x = 30$ gives $-1/3 + 30/6 = 4.667$. The error is $1 - 4.667 = -3.667$, squared to 13.444. That single squared error is enormous. The other eight rows together contribute only 0.333. The total is 13.78.

Least squares will flatten the line to bring that big error down. With the ninth row at 30, the new line is

$$
\hat{y} = 0.289 + 0.0343x
$$

At $x = 30$ this gives 1.32, much closer to 1. The total squared error of all nine rows drops to 1.50, much smaller than 13.78. Least squares is doing exactly what it was told: minimize squared error. The cost fell. But look at the cut.

| ninth row at | cut | wrong rows |
|---|---|---|
| (none) | 5.00 | 0 |
| 20 | 5.80 | 0 |
| 30 | 6.16 | 1 |

With the ninth row at 20 the line is $\hat{y} = 0.128 + 0.0641x$: the cut has moved, but every row is still right. With the ninth row at 30, the cut has moved past $x = 6$. The new line at $x = 6$ gives $0.289 + 0.0343 \times 6 = 0.495$, which is below 0.5. The triangle at $x = 6$, true label 1, is now called class 0.

```figure
farpoint
The old line is dashed and steep, with its cut at x = 5. The new line is flatter, with its cut at 6.16. The outlined triangle at x = 6 is now on the wrong side.
```

Squared error fell. Mistakes rose. The data got clearer for a person, and the classifier got worse. This is what people mean when they say that least squares is sensitive to outliers, or not robust.

How far is "far" in this data? With the ninth row at 25, the cut lands exactly at 6. Any further and $x = 6$ is wrong.

Could a different threshold save the classifier? With the ninth row at 30, the output at $x = 4$ is 0.426 and at $x = 6$ it is 0.495, so a threshold of 0.45 gets all nine right. But the gap has shrunk from 0.333 to 0.069, and the right threshold now depends on where far rows happen to lie. The default of 0.5 no longer means "the middle."

The same thing happens on the other side: a far class 0 row to the left pushes the cut left. (Here we are talking about far rows on their own correct side. A far row with the wrong label, or one that lies on the old line, is a different case.)

### Two features, same failure

The problem is not special to one dimension. The rows below are made up too, with two features each.

```figure
cluster
Left: 8 squares and 8 triangles with two boundaries, least squares and logistic, almost on top of each other. Right: 4 more triangles far to the lower right. The least squares boundary turns flatter and two triangles, outlined, are now wrong. The logistic boundary has not moved.
```

On the left, the [least squares](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) boundary and the logistic regression boundary (the model of the next post) nearly coincide. Either would do. On the right, four more triangles appear far to the lower right, deep on their own side. The least squares boundary rotates and misclassifies two triangles. The logistic boundary has barely moved.

Why does logistic regression hold steady? Its cost for a row that is far out on its own correct side is almost zero, so such a row pulls hardly at all. That cost function is the subject of the post after next. The condition matters: this holds for far rows on their own correct side. A far row with the wrong label does pull logistic regression too.

(The logistic fit here uses a very small penalty of 0.01 on the weights. When a line separates the classes completely, the weights of logistic regression would otherwise grow without bound. That is a deeper topic.)

### Three reasons not to cut a linear regression at 0.5

1. The output leaves the range 0 to 1, so it is not a probability.
2. One far row on the correct side flattens the line and moves the cut, which can turn right rows wrong.
3. The squared error charges confident, correct answers.

The aim is still to reduce the squared error, because it is linear regression with the same cost. That is the trouble: small squared error is not the same as few mistakes.

The [same failure appears with hours of study](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/), when a single neuron tries to classify the same way.

## Only the sign matters: a linear discriminant function

Instead of fitting a line and then choosing a threshold, there is a simpler framing. All you need from the weighted sum is its sign.

A **discriminant function** takes $x$ and gives one of $K$ classes directly, with no probability.

A **linear discriminant function** for two classes is

$$
f(x) = w_0 + w^T x
$$

where $w_0$ is a single number and $w$ has one weight per feature. This is the same sum as $\theta_0 + \theta_1 x_1 + \dots$, written with different letters. Here $w_0$ is kept apart from $w$.

The rule: predict $\hat{y} = +1$ when $f(x) \ge 0$, and $\hat{y} = -1$ otherwise. This is written $\hat{y} = \text{sign}(f(x))$, with zero counted as $+1$. The labels $\{-1, +1\}$ and $\{0, 1\}$ are two codings of the same two classes.

There is no threshold to choose separately: it is absorbed into $w_0$.

To see the connection, start from the earlier rule $\theta_0 + \theta_1 x \ge 0.5$, which is the same as $(\theta_0 - 0.5) + \theta_1 x \ge 0$. For the eight rows that gives $-0.833 + 0.1667x$. Multiply by 6 (a positive number, so no sign changes): $-5 + x$. This is zero at $x = 5$; at $x = 6$ it is $+1$; at $x = 4$ it is $-1$. Multiplying $f$ by any positive number changes no sign, so it gives the same classifier. A negative multiplier swaps the two classes.

The **boundary** is the set of all $x$ where $w_0 + w^T x = 0$. With one feature that is a point. With two features it is a line. With three it is a plane. Beyond three it is a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/). The condition is that $w$ is not all zeros; if $w = 0$, every $x$ gets the same class.

A model of this kind is called a **linear classifier**. A [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) uses the same rule: a neuron that uses only the sign of a weighted sum.

The sign rule says how a line classifies. It does not say how to find good $w$. Least squares is one way, with the fault described above. And a line that splits real classes perfectly is rare: classes overlap, so some rows end up on the wrong side, whatever the line.

### Worked example

Let $w_0 = -6$ and $w = (1, 2)$, so $f(x) = -6 + x_1 + 2x_2$.

The point $(4, 3)$: $f = -6 + 4 + 6 = 4$, positive, so class $+1$.

The point $(1, 1)$: $f = -6 + 1 + 2 = -3$, negative, so class $-1$.

The point $(2, 2)$: $f = -6 + 2 + 4 = 0$. On the boundary, so $+1$ by the tie-breaking rule.

The boundary is $x_1 + 2x_2 = 6$. It passes through $(0, 3)$ and $(6, 0)$.

**The weight vector is at right angles to the boundary.** The direction along the boundary from $(0, 3)$ to $(6, 0)$ is $(6, -3)$. Its [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) with $w = (1, 2)$ is $6 - 6 = 0$. [Two vectors whose dot product is zero are perpendicular.](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/)

This is true in general. Take any two points $p$ and $q$ on the boundary. Both satisfy $w^T p = -w_0$ and $w^T q = -w_0$, so $w^T(p - q) = 0$. The vector from one boundary point to another is always perpendicular to $w$.

**The weight vector points toward the $+1$ side.** A step along $w$ adds $w^T w > 0$ to $f$, so $f$ grows. From $(2, 2)$ on the boundary to $(3, 4)$: $f$ goes from 0 to 5.

**$w_0$ shifts the boundary without turning it.** Change $w_0$ from $-6$ to $-4$ and the boundary becomes $x_1 + 2x_2 = 4$, a parallel line, nearer to the origin. The direction, set by $w$, stays the same.

With one feature and a negative weight, the $+1$ side is on the left. For example, $f(x) = 5 - x$ gives $+1$ for $x \le 5$.

For a point not on the boundary, the distance to the boundary is $\lvert f(x) \rvert / \lVert w \rVert$. Here $\lVert w \rVert = \sqrt{1^2 + 2^2} = \sqrt{5} \approx 2.236$. For $(4, 3)$: $4 / 2.236 = 1.79$.

```figure
sides
The boundary from (0, 3) to (6, 0). The arrow w = (1, 2) starts on the boundary at a right angle and points to the tinted +1 side. The points (4, 3) and (1, 1) are marked with their values of f.
```

## A boundary straight from the class means

Least squares is one way to find $w$. Here is a second, done by hand with no fitting at all: compute the mean of each class, then give each point to the class whose mean is nearer.

Let $a$ be the mean of the positive class and $b$ the mean of the negative class. The boundary is the set of points equally far from $a$ and $b$. Set the squared distances equal and expand:

$$
\begin{aligned}
\lVert x - a \rVert^2
  &= \lVert x - b \rVert^2
\end{aligned}
$$

Expanding both sides, the $x^T x$ term appears on the left and on the right, so it cancels. What remains is linear in $x$:

$$
2(a - b)^T x
  = \lVert a \rVert^2 - \lVert b \rVert^2
$$

Because $x^T x$ cancelled, the boundary is a straight line (or plane, or hyperplane), not a curve. When the left side is larger than the right, $x$ is nearer to $a$, so it is positive.

Reading off the discriminant form: $w = 2(a - b)$ and $w_0 = \lVert b \rVert^2 - \lVert a \rVert^2$.

The boundary passes through the midpoint of the two means, at right angles to the line joining them, as long as the two means differ.

### Worked example: seven points

Positive (triangles): $(-2,-1)$, $(-1,-1)$, $(1,-1)$, $(2,-1)$.
Negative (squares): $(0,0)$, $(-2,4)$, $(2,4)$.

Before working through it, try this: find the boundary and the training error (the fraction of training points that are wrong).

**Positive mean.** $x_1$: $(-2 - 1 + 1 + 2)/4 = 0$. $x_2$: $(-1 - 1 - 1 - 1)/4 = -1$. So $a = (0, -1)$.

**Negative mean.** $x_1$: $(0 - 2 + 2)/3 = 0$. $x_2$: $(0 + 4 + 4)/3 = 8/3 \approx 2.67$. So $b = (0,\; 8/3)$.

The two means share the same $x_1$, so they differ only in $x_2$. The boundary is the horizontal line halfway between them:

$$
x_2 = \frac{-1 + 8/3}{2} = \frac{5}{6}
  \approx 0.83
$$

The same result comes from the formula. $a - b = (0, -11/3)$, so $w = (0, -22/3)$ and the boundary equation is $-\frac{22}{3} x_2 = \lVert a \rVert^2 - \lVert b \rVert^2$. Working the right side: $\lVert a \rVert^2 = 1$ and $\lVert b \rVert^2 = 64/9$, so $1 - 64/9 = -55/9$. Dividing: $x_2 = (-55/9) / (-22/3) = 5/6$.

Positive is below (because $a$ is below) and negative is above.

**Check.** The four positives at $x_2 = -1$: below 0.83, correct. The negatives at $(-2, 4)$ and $(2, 4)$: above 0.83, correct. The negative at $(0, 0)$: $x_2 = 0$ is below 0.83, so it is called positive. That is wrong. Its distance to $a$ is 1, and its distance to $b$ is 2.67, so it really is closer to $a$.

**Training error:** 1 out of 7, which is $1/7 \approx 14.3\%$.

```figure
means
Triangles are positive, squares negative. Crosses mark the two class means. The boundary is a horizontal line at x2 = 0.83. The outlined square at (0, 0) is on the wrong side.
```

What happens when one point at a time is left out and the boundary is found again: that is [leave-one-out](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/), a topic for week 6.

### When the nearest-mean boundary works, and when it fails

It works well when the classes are round clouds with similar spread and roughly equal numbers of points. That matches the case of [two bell curves of equal spread with the boundary halfway between the centres](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/).

It can fail when one class is much more spread out than the other, when the clouds are long and stretched, or when one class is much rarer. The means carry no information about spread.

And it is not a cure for far rows. The mean moves too. Go back to the one-feature rows: class 0 at 1, 2, 3, 4 and class 1 at 6, 7, 8, 9. The means are 2.5 and 7.5, and the boundary is at 5. Now add the ninth row, $y = 1$ at $x = 30$. The class 1 mean jumps to $60/5 = 12$, and the boundary moves to $(2.5 + 12)/2 = 7.25$. Both $x = 6$ and $x = 7$ are now wrong. Without the far row: zero mistakes. With it: two.

## What is still missing

The weighted sum $\theta^T x$ is not going away. What changes is what comes after it.

An output between 0 and 1 that can honestly be read as a probability: that is the sigmoid, the subject of the next post. With a probability in hand, the decision comes second, [at a cut that can be set higher or lower](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/#what-if-the-cut-changes), as it was for the six job candidates.

A cost function that does not punish easy, correct rows: the post after that.

When only the class is wanted, a discriminant function with no probability is enough. It is not enough when the [cost of a mistake depends on which class is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/), because then the cut must move, and you need a probability to move it with.

Logistic regression is a [discriminative model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/): it puts $\theta^T x$ through the sigmoid and learns the boundary directly.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $h_\theta(x)$ | "h theta of x": the model output, here $\theta^T x$ |
| $\hat{y}$ | "y hat": the prediction, a number for the line, a class for the sign rule |
| $\tau$ | "tau": the threshold |
| $f(x)$ | "f of x": the discriminant function |
| $w$ | "w": the weights, one per feature; at right angles to the boundary |
| $w_0$ | "w nought": the constant that shifts the boundary |
| $w^T x$ | "w transpose x": the dot product, each weight times its feature, summed |
| $a$, $b$ | "a", "b": the means of the positive and the negative class |
| $\lVert a \rVert$ | "norm of a": the length of $a$ |

## What to remember

- A least squares line on 0/1 labels, cut at 0.5, can classify when no row lies far out.
- Its output is not a probability: it goes below 0 and above 1.
- A far, correct row flattens the line and moves the cut. Squared error falls, but mistakes can rise.
- Linear discriminant: the sign of $w_0 + w^T x$. The vector $w$ is at right angles to the boundary and points toward $+1$. The scalar $w_0$ shifts the boundary.
- Nearest class mean: the boundary is halfway between the means.
- Still needed: a probability output, and a cost that leaves easy rows alone.

## Test yourself

1. The line is $\hat{y} = -0.2 + 0.15x$, with the cut at 0.5. Where is the cut? What are the class and output at $x = 4$ and at $x = 10$? What is wrong with the second output?

2. $f(x) = 4 - 2x_1 + x_2$. What class does the sign rule give to $(1, 1)$, $(3, 1)$, and $(2, 0)$? In which direction does $w$ point?

3. Take the eight rows from this post, and add a ninth with $y = 0$ at $x = -20$. Guess before computing: which way does the cut move, and which row becomes wrong?

4. Positive points $(3, 3)$ and $(5, 3)$. Negative points $(1, 1)$ and $(3, 1)$. Find the nearest-mean boundary and the training error.

5. A colleague wants to delete the far row at $x = 30$ as an outlier. Is that a good repair?

6. A bank wants to refuse a loan when the chance of default is above 10%. Is a discriminant function enough?

7. Draw from memory: the 0 and 1 rows with the old line, then the far row with the new line. Mark both cuts and the row that becomes wrong.

> **Answers.**
>
> 1. Solve $-0.2 + 0.15x = 0.5$, so $x = 0.7 / 0.15 = 4.67$. At $x = 4$: output is $-0.2 + 0.6 = 0.4$, class 0. At $x = 10$: output is $-0.2 + 1.5 = 1.3$, class 1, but 1.3 is not a valid probability.
>
> 2. At $(1, 1)$: $4 - 2 + 1 = 3$, positive, class $+1$. At $(3, 1)$: $4 - 6 + 1 = -1$, negative, class $-1$. At $(2, 0)$: $4 - 4 + 0 = 0$, on the boundary, class $+1$ by the rule. The weight vector $w = (-2, 1)$ points left and up, toward the $+1$ side.
>
> 3. The cut moves left, to about 3.84. The row at $x = 4$ (label 0) is now called class 1. This is the mirror image of adding the ninth row at $x = 30$ on the other side.
>
> 4. Positive mean: $(4, 3)$. Negative mean: $(2, 1)$. Then $a - b = (2, 2)$ and $w = 2(2, 2) = (4, 4)$. The right side: $\lVert a \rVert^2 - \lVert b \rVert^2 = 25 - 5 = 20$, so $4x_1 + 4x_2 = 20$, which simplifies to $x_1 + x_2 = 5$. Check the sums: $(3,3)$ gives 6, $(5,3)$ gives 8, both above 5, positive, correct. $(1,1)$ gives 2, $(3,1)$ gives 4, both below 5, negative, correct. Training error is 0.
>
> 5. It brings the cut back to 5, but the row is a true value with the correct label. An outlier should be [checked](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/) before it is deleted. The fault is in the cost function, not in the data, and new far rows will come.
>
> 6. No. A discriminant function gives a class, not a probability. The bank needs a model that outputs the probability of default, then a cut at 0.1.
>
> 7. The old line is steep, crossing 0.5 at $x = 5$. The new line is flatter, crossing 0.5 a little past $x = 6$. The row at $x = 6$ (label 1) is now on the wrong side of the cut.

## Figures

```html figure=zeroone
<svg viewBox="0 0 300 240" role="img" aria-label="Eight rows: squares at x = 1, 2, 3, 4 with label 0, triangles at 6, 7, 8, 9 with label 1. The least squares line rises through them, from -0.17 at x = 1 to 1.17 at x = 9, and reaches 0.5 at x = 5. Left of 5 a row is called 0, right of 5 it is called 1.">
  <style>.zeroone-pt { fill: var(--muted); } .zeroone-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .zeroone-side { fill: var(--accent); fill-opacity: 0.1; } .zeroone-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .zeroone-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .zeroone-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="zeroone-side" x="165.0" y="30" width="127.0" height="171"/>
  <path class="fig-line" d="M40 170.0 H292 M40 60.0 H292"/>
  <path class="fig-line" d="M40.5 30 V201 M36 170.0 h4 M36 115.0 h4 M36 60.0 h4"/>
  <path class="zeroone-old" d="M40 115.0 H165.0 V201"/>
  <path class="zeroone-hot" d="M55.0 195.7 L280.0 30.7"/>
  <rect class="zeroone-pt" x="61.0" y="166.0" width="8.0" height="8.0"/>
  <rect class="zeroone-pt" x="86.0" y="166.0" width="8.0" height="8.0"/>
  <rect class="zeroone-pt" x="111.0" y="166.0" width="8.0" height="8.0"/>
  <rect class="zeroone-pt" x="136.0" y="166.0" width="8.0" height="8.0"/>
  <path class="zeroone-pt" d="M190.0 54.8 L195.0 64.0 L185.0 64.0 Z"/>
  <path class="zeroone-pt" d="M215.0 54.8 L220.0 64.0 L210.0 64.0 Z"/>
  <path class="zeroone-pt" d="M240.0 54.8 L245.0 64.0 L235.0 64.0 Z"/>
  <path class="zeroone-pt" d="M265.0 54.8 L270.0 64.0 L260.0 64.0 Z"/>
  <text class="fig-note" x="65.0" y="216.0" text-anchor="middle">1</text>
  <text class="fig-note" x="90.0" y="216.0" text-anchor="middle">2</text>
  <text class="fig-note" x="115.0" y="216.0" text-anchor="middle">3</text>
  <text class="fig-note" x="140.0" y="216.0" text-anchor="middle">4</text>
  <text class="fig-text" x="165.0" y="216.0" text-anchor="middle">5</text>
  <text class="fig-note" x="190.0" y="216.0" text-anchor="middle">6</text>
  <text class="fig-note" x="215.0" y="216.0" text-anchor="middle">7</text>
  <text class="fig-note" x="240.0" y="216.0" text-anchor="middle">8</text>
  <text class="fig-note" x="265.0" y="216.0" text-anchor="middle">9</text>
  <text class="fig-note" x="31.0" y="174.0" text-anchor="end">0</text>
  <text class="fig-note" x="31.0" y="119.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="31.0" y="64.0" text-anchor="end">1</text>
  <text class="fig-text" x="102.5" y="22.0" text-anchor="middle">called 0</text>
  <text class="fig-text" x="227.5" y="22.0" text-anchor="middle">called 1</text>
  <text class="fig-text" x="202.5" y="112.8">fitted line</text>
  <text class="fig-note" x="165.0" y="234.0" text-anchor="middle">x</text>
</svg>
```

```html figure=farpoint
<svg viewBox="0 0 300 200" role="img" aria-label="The same eight rows and a ninth, a triangle with label 1 at x = 30. The old line is steep and reaches 0.5 at x = 5. The new line is flatter and reaches 0.5 at x = 6.16. The triangle at x = 6, outlined, is now left of the cut and is called 0.">
  <style>.farpoint-pt { fill: var(--muted); } .farpoint-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .farpoint-side { fill: var(--accent); fill-opacity: 0.1; } .farpoint-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .farpoint-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .farpoint-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M34 150.0 H292 M34 60.0 H292 M34.5 26 V176 M30 150.0 h4 M30 105.0 h4 M30 60.0 h4"/>
  <path class="farpoint-old" d="M34 105.0 H292"/>
  <path class="farpoint-old" d="M39.0 171.0 L115.3 33.0"/>
  <path class="farpoint-hot" d="M34.0 124.0 L291.3 28.3"/>
  <path class="farpoint-old" d="M75.5 105.0 V176"/>
  <path class="farpoint-hot" d="M85.1 105.0 V176"/>
  <rect class="farpoint-pt" x="38.9" y="146.6" width="6.8" height="6.8"/>
  <rect class="farpoint-pt" x="47.2" y="146.6" width="6.8" height="6.8"/>
  <rect class="farpoint-pt" x="55.5" y="146.6" width="6.8" height="6.8"/>
  <rect class="farpoint-pt" x="63.8" y="146.6" width="6.8" height="6.8"/>
  <path class="farpoint-pt" d="M92.1 55.6 L96.3 63.4 L87.9 63.4 Z"/>
  <path class="farpoint-pt" d="M100.4 55.6 L104.6 63.4 L96.2 63.4 Z"/>
  <path class="farpoint-pt" d="M108.7 55.6 L112.9 63.4 L104.5 63.4 Z"/>
  <path class="farpoint-pt" d="M283.0 55.6 L287.2 63.4 L278.8 63.4 Z"/>
  <path class="farpoint-wrong" d="M83.8 55.2 L88.4 63.7 L79.2 63.7 Z"/>
  <text class="fig-note" x="25.0" y="154.0" text-anchor="end">0</text>
  <text class="fig-note" x="25.0" y="109.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="25.0" y="64.0" text-anchor="end">1</text>
  <text class="fig-note" x="121.3" y="37.9">old line</text>
  <text class="fig-text" x="183.4" y="86.4">new line</text>
  <text class="fig-note" x="293.0" y="78.0" text-anchor="end">x = 30</text>
  <text class="fig-note" x="72.5" y="190.0" text-anchor="end">5</text>
  <text class="fig-text" x="88.1" y="190.0">6.16</text>
  <text class="fig-text" x="75.8" y="54.0" text-anchor="end">x = 6</text>
</svg>
```

```html figure=cluster
<svg viewBox="0 0 300 200" role="img" aria-label="Two scatter plots with the boundary of least squares and of logistic regression. Left, 8 squares at the upper left and 8 triangles at the lower right: the two boundaries almost coincide. Right, 4 more triangles far to the lower right: the least squares boundary turns flatter and leaves 2 triangles, outlined, on the wrong side. The logistic boundary has not moved.">
  <style>.cluster-pt { fill: var(--muted); } .cluster-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cluster-side { fill: var(--accent); fill-opacity: 0.1; } .cluster-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .cluster-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cluster-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8.0" y="18.0">8 and 8 rows</text>
  <rect class="fig-box" x="8.5" y="28.5" width="138" height="138" rx="4"/>
  <path class="cluster-strong" d="M10.1 114.9 L117.1 30.2"/>
  <path class="cluster-hot" d="M10.1 115.4 L118.6 30.2"/>
  <rect class="cluster-pt" x="15.6" y="83.4" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="20.9" y="62.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="31.5" y="74.9" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="36.8" y="51.5" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="47.5" y="63.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="52.8" y="46.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="62.3" y="53.7" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="71.9" y="42.0" width="6.0" height="6.0"/>
  <path class="cluster-pt" d="M37.7 114.2 L41.5 121.3 L33.9 121.3 Z"/>
  <path class="cluster-pt" d="M50.5 96.2 L54.3 103.2 L46.7 103.2 Z"/>
  <path class="cluster-pt" d="M54.7 111.1 L58.5 118.1 L50.9 118.1 Z"/>
  <path class="cluster-pt" d="M65.3 85.6 L69.1 92.6 L61.5 92.6 Z"/>
  <path class="cluster-pt" d="M69.6 102.6 L73.4 109.6 L65.8 109.6 Z"/>
  <path class="cluster-pt" d="M78.1 70.7 L81.9 77.7 L74.3 77.7 Z"/>
  <path class="cluster-pt" d="M84.4 89.8 L88.2 96.9 L80.6 96.9 Z"/>
  <path class="cluster-pt" d="M95.0 64.3 L98.8 71.4 L91.2 71.4 Z"/>
  <text class="fig-text" x="154.0" y="18.0">4 rows more</text>
  <rect class="fig-box" x="154.5" y="28.5" width="138" height="138" rx="4"/>
  <path class="cluster-strong" d="M156.1 114.9 L263.1 30.2"/>
  <path class="cluster-hot" d="M156.1 103.0 L288.8 54.6"/>
  <rect class="cluster-pt" x="161.6" y="83.4" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="166.9" y="62.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="177.5" y="74.9" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="182.8" y="51.5" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="193.5" y="63.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="198.8" y="46.2" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="208.3" y="53.7" width="6.0" height="6.0"/>
  <rect class="cluster-pt" x="217.9" y="42.0" width="6.0" height="6.0"/>
  <path class="cluster-pt" d="M183.7 114.2 L187.5 121.3 L179.9 121.3 Z"/>
  <path class="cluster-pt" d="M196.5 96.2 L200.3 103.2 L192.7 103.2 Z"/>
  <path class="cluster-pt" d="M200.7 111.1 L204.5 118.1 L196.9 118.1 Z"/>
  <path class="cluster-pt" d="M211.3 85.6 L215.1 92.6 L207.5 92.6 Z"/>
  <path class="cluster-pt" d="M215.6 102.6 L219.4 109.6 L211.8 109.6 Z"/>
  <path class="cluster-wrong" d="M224.1 70.7 L227.9 77.7 L220.3 77.7 Z"/>
  <path class="cluster-pt" d="M230.4 89.8 L234.2 96.9 L226.6 96.9 Z"/>
  <path class="cluster-wrong" d="M241.0 64.3 L244.8 71.4 L237.2 71.4 Z"/>
  <path class="cluster-pt" d="M266.5 142.9 L270.3 149.9 L262.7 149.9 Z"/>
  <path class="cluster-pt" d="M272.9 134.4 L276.7 141.4 L269.1 141.4 Z"/>
  <path class="cluster-pt" d="M275.0 149.3 L278.8 156.3 L271.2 156.3 Z"/>
  <path class="cluster-pt" d="M281.4 140.8 L285.2 147.8 L277.6 147.8 Z"/>
  <text class="fig-note" x="274.0" y="127.8" text-anchor="middle">new</text>
  <path class="cluster-hot" d="M8 187.5 h20"/>
  <text class="fig-text" x="34.0" y="191.0">least squares</text>
  <path class="cluster-strong" d="M154 187.5 h20"/>
  <text class="fig-note" x="180.0" y="191.0">logistic</text>
</svg>
```

```html figure=sides
<svg viewBox="0 0 300 200" role="img" aria-label="The plane of x1 and x2 with the boundary -6 + x1 + 2 x2 = 0, a line from (0, 3) to (6, 0). The arrow w = (1, 2) starts on the boundary at a right angle and points to the +1 side, which is tinted. The point (4, 3) has f = 4 and lies on the +1 side; (1, 1) has f = -3 and lies on the -1 side.">
  <style>.sides-pt { fill: var(--muted); } .sides-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sides-side { fill: var(--accent); fill-opacity: 0.1; } .sides-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sides-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sides-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <path class="sides-side" d="M34 86 L214 176 H274 V26 H34 Z"/>
  <path class="fig-line" d="M34.5 26 V176.5 H274 M94 176 v4 M154 176 v4 M214 176 v4 M274 176 v4 M34 146 h-4 M34 116 h-4 M34 86 h-4 M34 56 h-4 M34 26 h-4"/>
  <path class="sides-hot" d="M34 86 L214 176"/>
  <defs><marker id="sides-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <path class="sides-strong" d="M94 116 L124 56" marker-end="url(#sides-arrow)"/>
  <path class="sides-strong" d="M102.0 120.0 l4.02 -8.05 l-8.05 -4.02"/>
  <path class="sides-pt" d="M154.0 80.8 L159.0 90.0 L149.0 90.0 Z"/>
  <rect class="sides-pt" x="60.0" y="142.0" width="8.0" height="8.0"/>
  <text class="fig-text" x="163.0" y="90.0">(4, 3): f = 4</text>
  <text class="fig-text" x="44.0" y="164.0">(1, 1): f = -3</text>
  <text class="fig-text" x="130.0" y="58.0">w = (1, 2)</text>
  <text class="fig-text" x="172.0" y="150.0">f = 0</text>
  <text class="fig-text" x="211.0" y="38.0">+1 side</text>
  <text class="fig-text" x="44.0" y="123.0">-1 side</text>
  <text class="fig-note" x="34.0" y="192.0" text-anchor="middle">0</text>
  <text class="fig-note" x="94.0" y="192.0" text-anchor="middle">2</text>
  <text class="fig-note" x="154.0" y="192.0" text-anchor="middle">4</text>
  <text class="fig-note" x="214.0" y="192.0" text-anchor="middle">6</text>
  <text class="fig-note" x="274.0" y="192.0" text-anchor="middle">8</text>
  <text class="fig-note" x="25.0" y="150.0" text-anchor="end">1</text>
  <text class="fig-note" x="25.0" y="120.0" text-anchor="end">2</text>
  <text class="fig-note" x="25.0" y="90.0" text-anchor="end">3</text>
  <text class="fig-note" x="25.0" y="60.0" text-anchor="end">4</text>
  <text class="fig-note" x="25.0" y="30.0" text-anchor="end">5</text>
  <text class="fig-note" x="244.0" y="192.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="34.0" y="16.0" text-anchor="middle">x2</text>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 232" role="img" aria-label="Seven points. Positives, triangles, at (-2, -1), (-1, -1), (1, -1), (2, -1), with mean (0, -1). Negatives, squares, at (0, 0), (-2, 4), (2, 4), with mean (0, 2.67). The boundary is the level line halfway between the means, at x2 = 0.83. The square at (0, 0), outlined, lies below it, on the positive side, so it is wrong.">
  <style>.means-pt { fill: var(--muted); } .means-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .means-side { fill: var(--accent); fill-opacity: 0.1; } .means-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .means-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .means-wrong { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="means-side" x="44" y="135.0" width="180" height="73.0"/>
  <path class="fig-line" d="M44.5 24 V208.5 H224 M74 208 v4 M104 208 v4 M134 208 v4 M164 208 v4 M194 208 v4 M44 190 h-4 M44 160 h-4 M44 130 h-4 M44 100 h-4 M44 70 h-4 M44 40 h-4"/>
  <path class="means-old" d="M134 190 V80.0"/>
  <path class="means-hot" d="M44 135.0 H224"/>
  <path class="means-pt" d="M74.0 184.8 L79.0 194.0 L69.0 194.0 Z"/>
  <path class="means-pt" d="M104.0 184.8 L109.0 194.0 L99.0 194.0 Z"/>
  <path class="means-pt" d="M164.0 184.8 L169.0 194.0 L159.0 194.0 Z"/>
  <path class="means-pt" d="M194.0 184.8 L199.0 194.0 L189.0 194.0 Z"/>
  <rect class="means-pt" x="70.0" y="36.0" width="8.0" height="8.0"/>
  <rect class="means-pt" x="190.0" y="36.0" width="8.0" height="8.0"/>
  <rect class="means-wrong" x="129.6" y="155.6" width="8.8" height="8.8"/>
  <path class="means-strong" d="M129 185.0 l10 10 m0 -10 l-10 10"/>
  <path class="means-strong" d="M129 75.0 l10 10 m0 -10 l-10 10"/>
  <text class="fig-text" x="142.0" y="84.0">mean</text>
  <text class="fig-text" x="142.0" y="181.0">mean</text>
  <text class="fig-text" x="230.0" y="132.0">x2 = 0.83</text>
  <text class="fig-text" x="230.0" y="165.0">called</text>
  <text class="fig-text" x="230.0" y="180.0">positive</text>
  <text class="fig-text" x="144.0" y="164.0">(0, 0)</text>
  <text class="fig-note" x="230.0" y="44.0">negative</text>
  <text class="fig-note" x="74.0" y="224.0" text-anchor="middle">-2</text>
  <text class="fig-note" x="104.0" y="224.0" text-anchor="middle">-1</text>
  <text class="fig-note" x="134.0" y="224.0" text-anchor="middle">0</text>
  <text class="fig-note" x="164.0" y="224.0" text-anchor="middle">1</text>
  <text class="fig-note" x="194.0" y="224.0" text-anchor="middle">2</text>
  <text class="fig-note" x="35.0" y="194.0" text-anchor="end">-1</text>
  <text class="fig-note" x="35.0" y="164.0" text-anchor="end">0</text>
  <text class="fig-note" x="35.0" y="134.0" text-anchor="end">1</text>
  <text class="fig-note" x="35.0" y="104.0" text-anchor="end">2</text>
  <text class="fig-note" x="35.0" y="74.0" text-anchor="end">3</text>
  <text class="fig-note" x="35.0" y="44.0" text-anchor="end">4</text>
  <text class="fig-note" x="44.0" y="16.0" text-anchor="middle">x2</text>
  <text class="fig-note" x="232.0" y="224.0">x1</text>
</svg>
```
