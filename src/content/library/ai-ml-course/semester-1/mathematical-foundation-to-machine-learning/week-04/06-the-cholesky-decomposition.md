---
title: "[Draft] The Cholesky decomposition"
date: 2026-12-06
description: "Factoring a symmetric positive definite matrix into a lower triangular matrix times its transpose."
---

Factoring a whole number into primes is familiar: $6 = 2 \times 3$. Matrices can be factored too. We have already seen [LU decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/), which writes a square matrix as a product of a lower triangular and an upper triangular matrix (some matrices need their rows swapped first). The Cholesky decomposition is a tighter version of the same idea, available when the matrix has two special properties, and it was [named in an earlier post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/).

## The two conditions

The Cholesky decomposition applies to a square matrix $A$ that is:

1. **Symmetric:** $A^\top = A$. The matrix equals its own [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), so the entry in row $i$, column $j$ is the same as the entry in row $j$, column $i$.

2. **Positive definite:** $\mathbf{x}^\top A \mathbf{x} > 0$ for every non-zero vector $\mathbf{x}$. This quantity, the [quadratic form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), is strictly greater than zero. The weaker condition "at least zero" is called positive semi-definite, and it is not enough here.

When both conditions hold, there is a [lower triangular](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) matrix $L$ with positive diagonal entries such that:

$$
A = L L^\top
$$

$L$ is called the Cholesky factor. The requirement that diagonal entries be positive is what makes $L$ unique: without it, you could flip the sign of any column of $L$ and the product $L L^\top$ would stay the same, giving more than one valid factorization.

## A 2 by 2 example

Take $A$ with rows $(2, 3)$ and $(3, 5)$.

**Is it symmetric?** The off-diagonal entries are both 3, so $A^\top = A$. Yes.

**Is it positive definite?** Let $\mathbf{x} = (a, b)$ and compute the quadratic form:

$$
\mathbf{x}^\top A \mathbf{x}
  = 2a^2 + 6ab + 5b^2
$$

This does not look obviously positive. The trick is to complete the square. Group the terms so that each group is a perfect square:

$$
\begin{aligned}
&2a^2 + 6ab + 5b^2 \\
  &= (a^2 + 2ab + b^2) \\
  &\quad + (a^2 + 4ab + 4b^2) \\
  &= (a + b)^2 + (a + 2b)^2
\end{aligned}
$$

A sum of two squares is never negative. It is zero only when both squares are zero, which means $a + b = 0$ and $a + 2b = 0$ at the same time. Subtracting the first from the second gives $b = 0$, and then $a = 0$. So $\mathbf{x}^\top A \mathbf{x} > 0$ for every non-zero $\mathbf{x}$. The matrix is positive definite.

**Finding L.** We want a lower triangular $L$ with rows $(l_{11}, 0)$ and $(l_{21}, l_{22})$. Write out the product $L L^\top$:

$$
L L^\top =
\begin{bmatrix}
l_{11}^2 & l_{11} l_{21} \\
l_{21} l_{11} & l_{21}^2 + l_{22}^2
\end{bmatrix}
$$

Now compare this entry by entry with $A$. The matrix is symmetric, so positions $(1, 2)$ and $(2, 1)$ give the same equation. That leaves three comparisons for three unknowns, which we can solve one at a time, top to bottom:

```figure
match
Matching entries of A with those of L times its transpose, and solving each in order.
```

**Comparison 1:** $l_{11}^2 = 2$, so $l_{11} = \sqrt{2}$ (taking the positive root).

**Comparison 2:** $l_{21} \cdot l_{11} = 3$, so $l_{21} = 3 / \sqrt{2}$.

**Comparison 3:** $l_{21}^2 + l_{22}^2 = 5$. We already know $l_{21}^2 = 9/2$, so $l_{22}^2 = 5 - 9/2 = 1/2$, giving $l_{22} = 1/\sqrt{2}$.

**Quick check.** Multiply $L L^\top$ back out: $\sqrt{2} \times \sqrt{2} = 2$, $\sqrt{2} \times 3/\sqrt{2} = 3$, and $9/2 + 1/2 = 5$. The original matrix is recovered.

## What positive definite looks like

The quadratic form $\mathbf{x}^\top A \mathbf{x}$ assigns a number to every point $(a, b)$. Drawing contour lines of that number, like the height lines on a map, gives a picture of the matrix.

```figure
bowl
Contour maps of the quadratic form for a positive definite matrix (left) and a non-positive-definite one (right).
```

On the left is our example matrix. The contour lines are closed ovals around the origin, like looking down into a bowl. The lowest point of the bowl is zero, at the origin. At the point $(1, -1)$, the height is 1.

On the right is a different symmetric matrix, with rows $(1, 2)$ and $(2, 1)$. Its quadratic form is $a^2 + 4ab + b^2$. At the point $(1, -1)$, the value is $1 - 4 + 1 = -2$, which is below zero. The contour map shows a saddle: the surface dips below zero in two wedge-shaped regions. This matrix is symmetric but not positive definite. Its eigenvalues are 3 and $-1$, and that negative eigenvalue is the giveaway.

What happens if you try the Cholesky decomposition on it anyway? The first step gives $l_{11} = 1$, the second gives $l_{21} = 2$, and the third requires $l_{22}^2 = 1 - 4 = -3$. There is no real square root. The method stops, which is exactly the signal that the matrix is not positive definite.

## Moving to 3 by 3

A 3 by 3 symmetric matrix has 9 entries, but symmetry means only 6 are different (the three above the diagonal repeat the three below). The lower triangular matrix $L$ also has 6 unknowns. So there are 6 equations in 6 unknowns, and the key observation is that if you work through them column by column, each equation has exactly one new unknown.

```figure
order
The order in which to solve for the entries of L in the 3 by 3 case. Each cell shows which entry it determines.
```

The formulas, in solving order, are:

$$
\begin{aligned}
l_{11} &= \sqrt{a_{11}} \\
l_{21} &= a_{21} / l_{11} \\
l_{31} &= a_{31} / l_{11}
\end{aligned}
$$

$$
\begin{aligned}
l_{22} &= \sqrt{a_{22} - l_{21}^2} \\
l_{32} &= (a_{32} - l_{31} l_{21}) / l_{22} \\
l_{33} &= \sqrt{a_{33} - l_{31}^2 - l_{32}^2}
\end{aligned}
$$

These are just the entry-by-entry comparisons, solved in order. You do not need to memorize the formulas: comparing entries of $A$ with those of $L L^\top$ and solving from the top left is easier, and it gives the same thing.

**Practice problem.** Try this one yourself before looking at the answer. Decompose $A$ with rows $(25, 15, 5)$, $(15, 13, 11)$, and $(5, 11, 21)$.

> **Answers.**
>
> From column 1: $l_{11} = \sqrt{25} = 5$, then $l_{21} = 15/5 = 3$, then $l_{31} = 5/5 = 1$.
>
> From column 2: $l_{22} = \sqrt{13 - 9} = 2$, then $l_{32} = (11 - 3)/2 = 4$.
>
> From column 3: $l_{33} = \sqrt{21 - 1 - 16} = 2$.
>
> So $L$ has rows $(5, 0, 0)$, $(3, 2, 0)$, and $(1, 4, 2)$.

## Testing whether a matrix is positive definite

For a 2 by 2 matrix, completing the square is manageable. For a 3 by 3 matrix, completing the square in three variables gets tedious. There are two faster ways. Both are for symmetric matrices, so check symmetry first.

**Run the Cholesky decomposition.** If every number that appears under a square root is positive, the matrix is positive definite, and you get $L$ as a bonus. If any of them is zero or negative, the matrix is not positive definite. This is a practical test: you try to factor and see whether it works.

**Check the leading principal minors.** Compute the [determinants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) of the top-left $1 \times 1$, $2 \times 2$, and $3 \times 3$ blocks of $A$. If all of them are positive, $A$ is positive definite.

For the practice matrix above: the $1 \times 1$ determinant is 25; the $2 \times 2$ determinant is $25 \times 13 - 15^2 = 325 - 225 = 100$; and the full $3 \times 3$ determinant, expanded along the first row, is

$$
\begin{aligned}
\det A &= 25 \times 152 - 15 \times 260 \\
&\quad + 5 \times 100 \\
&= 400
\end{aligned}
$$

All three are positive, so the matrix is positive definite. The factor $L$ gives the same determinant: $\det A = (\det L)^2$, and the determinant of a triangular matrix is the product of its diagonal entries, so $(5 \times 2 \times 2)^2 = 400$.

## Why it is useful

**Solving systems of equations.** To solve $A\mathbf{x} = \mathbf{b}$, first decompose $A = L L^\top$. Then solve $L\mathbf{y} = \mathbf{b}$ by forward substitution, and $L^\top \mathbf{x} = \mathbf{y}$ by back substitution. This is the same two-step approach as [LU decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/), but because symmetry gives the second factor for free (it is $L^\top$), Cholesky uses about half the arithmetic of LU for a large matrix.

**Generating random samples.** Suppose you need random vectors whose entries have a specific pattern of covariance. The covariance matrix $S$ (a table of how much each pair of entries varies together) is always symmetric. It is also positive definite unless one entry is always an exact linear combination of the others, plus a constant. When it is, decompose $S = L L^\top$, generate a vector $\mathbf{z}$ of independent standard normal values, and form $L\mathbf{z}$. The result has the covariance structure you wanted. This comes up often in simulations and in machine learning when sampling from multivariate normal distributions.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $A$ | A symmetric positive definite matrix |
| $L$ | The Cholesky factor: lower triangular, positive diagonal |
| $A = L L^\top$ | The Cholesky decomposition |
| $l_{ij}$ | Entry in row $i$, column $j$ of $L$ |
| $\mathbf{x}^\top A \mathbf{x}$ | The quadratic form of $A$ |

## What to remember

- The Cholesky decomposition writes a symmetric positive definite matrix as $A = L L^\top$, where $L$ is lower triangular with positive diagonal entries.
- Find $L$ by comparing entries of $A$ with $L L^\top$ and solving from the top left, column by column.
- If zero or a negative number appears under a square root during the process, the matrix is not positive definite.
- Cholesky costs about half the work of a general LU decomposition, because symmetry supplies the upper triangular factor.

## Test yourself

1. Decompose $A$ with rows $(4, 2)$ and $(2, 5)$.

2. Is the matrix with rows $(1, 3)$ and $(3, 4)$ positive definite?

3. A symmetric matrix has 9 entries, but the Cholesky decomposition uses only 6 comparisons. Why not 9?

4. Using the Cholesky factor from question 1, find $\det A$.

5. Solve $A\mathbf{x} = \mathbf{b}$ where $A$ has rows $(4, 2)$ and $(2, 5)$ and $\mathbf{b} = (8, 12)$, using the Cholesky factor from question 1.

> **Answers.**
>
> **1.** $l_{11} = \sqrt{4} = 2$, $l_{21} = 2/2 = 1$, $l_{22} = \sqrt{5 - 1} = 2$. So $L$ has rows $(2, 0)$ and $(1, 2)$.
>
> **2.** Try the decomposition: $l_{11} = 1$, $l_{21} = 3$, then $l_{22}^2 = 4 - 9 = -5$. No real square root, so the matrix is not positive definite.
>
> **3.** Because the matrix is symmetric. The entry at $(1, 2)$ is the same as the entry at $(2, 1)$, so positions above the diagonal repeat those below. Only 6 of the 9 entries are independent.
>
> **4.** The determinant of $L$ is the product of its diagonal: $2 \times 2 = 4$. Since $A = L L^\top$, $\det A = (\det L)^2 = 16$. You can verify: $4 \times 5 - 2 \times 2 = 16$.
>
> **5.** First solve $L\mathbf{y} = \mathbf{b}$: $2y_1 = 8$, so $y_1 = 4$; $y_1 + 2y_2 = 12$, so $y_2 = 4$. Then solve $L^\top \mathbf{x} = \mathbf{y}$: $2x_1 + x_2 = 4$ and $2x_2 = 4$, so $x_2 = 2$ and $x_1 = 1$. The solution is $\mathbf{x} = (1, 2)$.

## Figures

```html figure=match
<svg viewBox="0 0 300 206" role="img" aria-label="The matrix A with rows 2, 3 and 3, 5 set equal to L times L transpose, whose entries are l11 squared, l11 l21, l21 l11, and l21 squared plus l22 squared. Three comparisons follow in order. 1: l11 squared is 2, so l11 is root 2. 2: l21 l11 is 3, so l21 is 3 over root 2. 3: l21 squared plus l22 squared is 5, so l22 is 1 over root 2.">
  <style>.match-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="fig-line" d="M14 12 h-4 V68 h4 M70 12 h4 V68 h-4"/>
  <text class="fig-note" x="28" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="56" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="28" y="58" text-anchor="middle">3</text>
  <text class="fig-note" x="56" y="58" text-anchor="middle">5</text>
  <text class="fig-note" x="92" y="45" text-anchor="middle">=</text>
  <path class="fig-line" d="M114 12 h-4 V68 h4 M286 12 h4 V68 h-4"/>
  <text class="fig-text" x="148" y="32" text-anchor="middle">l<tspan dy="3">11</tspan><tspan dy="-3">²</tspan></text>
  <text class="fig-note" x="232" y="32" text-anchor="middle">l<tspan dy="3">11</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">21</tspan></text>
  <text class="fig-text" x="148" y="58" text-anchor="middle">l<tspan dy="3">21</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">11</tspan></text>
  <text class="fig-text" x="232" y="58" text-anchor="middle">l<tspan dy="3">21</tspan><tspan dy="-3">²</tspan> + l<tspan dy="3">22</tspan><tspan dy="-3">²</tspan></text>
  <text class="fig-note" x="42" y="86" text-anchor="middle">A</text>
  <text class="fig-note" x="200" y="86" text-anchor="middle">L times its transpose</text>
  <rect class="match-box" x="176" y="100" width="114" height="26" rx="3"/>
  <text class="fig-text" x="10" y="117">1</text>
  <text class="fig-note" x="34" y="117">l<tspan dy="3">11</tspan><tspan dy="-3">²</tspan> = 2</text>
  <text class="fig-text" x="233" y="117" text-anchor="middle">l<tspan dy="3">11</tspan><tspan dy="-3"> = root 2</tspan></text>
  <rect class="match-box" x="176" y="134" width="114" height="26" rx="3"/>
  <text class="fig-text" x="10" y="151">2</text>
  <text class="fig-note" x="34" y="151">l<tspan dy="3">21</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">11</tspan><tspan dy="-3"> = 3</tspan></text>
  <text class="fig-text" x="233" y="151" text-anchor="middle">l<tspan dy="3">21</tspan><tspan dy="-3"> = 3/root 2</tspan></text>
  <rect class="match-box" x="176" y="168" width="114" height="26" rx="3"/>
  <text class="fig-text" x="10" y="185">3</text>
  <text class="fig-note" x="34" y="185">l<tspan dy="3">21</tspan><tspan dy="-3">²</tspan> + l<tspan dy="3">22</tspan><tspan dy="-3">²</tspan> = 5</text>
  <text class="fig-text" x="233" y="185" text-anchor="middle">l<tspan dy="3">22</tspan><tspan dy="-3"> = 1/root 2</tspan></text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 236" role="img" aria-label="The 3 by 3 product of L and its transpose, lower half only, numbered in solving order down the columns. 1: l11 squared, finds l11. 2: l21 l11, finds l21. 3: l31 l11, finds l31. 4: l21 squared plus l22 squared, finds l22. 5: l31 l21 plus l32 l22, finds l32. 6: l31 squared plus l32 squared plus l33 squared, finds l33. The three cells above the diagonal repeat the ones below.">
  <style>.order-box { fill: var(--surface); stroke: var(--accent); } .order-rep { fill: none; stroke: var(--line); }</style>
  <rect class="order-box" x="8" y="8" width="92" height="70" rx="3"/>
  <text class="fig-text" x="16" y="25">1</text>
  <text class="fig-text" x="92" y="25" text-anchor="end">l<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="54" y="55" text-anchor="middle">l<tspan dy="3">11</tspan><tspan dy="-3">²</tspan></text>
  <rect class="order-rep" x="104" y="8" width="92" height="70" rx="3"/>
  <text class="fig-note" x="150" y="47" text-anchor="middle">same as 2</text>
  <rect class="order-rep" x="200" y="8" width="92" height="70" rx="3"/>
  <text class="fig-note" x="246" y="47" text-anchor="middle">same as 3</text>
  <rect class="order-box" x="8" y="82" width="92" height="70" rx="3"/>
  <text class="fig-text" x="16" y="99">2</text>
  <text class="fig-text" x="92" y="99" text-anchor="end">l<tspan dy="3">21</tspan></text>
  <text class="fig-note" x="54" y="129" text-anchor="middle">l<tspan dy="3">21</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">11</tspan></text>
  <rect class="order-box" x="104" y="82" width="92" height="70" rx="3"/>
  <text class="fig-text" x="112" y="99">4</text>
  <text class="fig-text" x="188" y="99" text-anchor="end">l<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="150" y="121" text-anchor="middle">l<tspan dy="3">21</tspan><tspan dy="-3">²</tspan></text>
  <text class="fig-note" x="150" y="139" text-anchor="middle">+ l<tspan dy="3">22</tspan><tspan dy="-3">²</tspan></text>
  <rect class="order-rep" x="200" y="82" width="92" height="70" rx="3"/>
  <text class="fig-note" x="246" y="121" text-anchor="middle">same as 5</text>
  <rect class="order-box" x="8" y="156" width="92" height="70" rx="3"/>
  <text class="fig-text" x="16" y="173">3</text>
  <text class="fig-text" x="92" y="173" text-anchor="end">l<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="54" y="203" text-anchor="middle">l<tspan dy="3">31</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">11</tspan></text>
  <rect class="order-box" x="104" y="156" width="92" height="70" rx="3"/>
  <text class="fig-text" x="112" y="173">5</text>
  <text class="fig-text" x="188" y="173" text-anchor="end">l<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="150" y="195" text-anchor="middle">l<tspan dy="3">31</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">21</tspan></text>
  <text class="fig-note" x="150" y="213" text-anchor="middle">+ l<tspan dy="3">32</tspan><tspan dy="-3"> · </tspan>l<tspan dy="3">22</tspan></text>
  <rect class="order-box" x="200" y="156" width="92" height="70" rx="3"/>
  <text class="fig-text" x="208" y="173">6</text>
  <text class="fig-text" x="284" y="173" text-anchor="end">l<tspan dy="3">33</tspan></text>
  <text class="fig-note" x="246" y="195" text-anchor="middle">l<tspan dy="3">31</tspan><tspan dy="-3">²</tspan> + l<tspan dy="3">32</tspan><tspan dy="-3">²</tspan></text>
  <text class="fig-note" x="246" y="213" text-anchor="middle">+ l<tspan dy="3">33</tspan><tspan dy="-3">²</tspan></text>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 204" role="img" aria-label="Two contour maps with a across and b up. Left, 2 a squared plus 6 a b plus 5 b squared: closed ovals around the origin, and the value at the point 1, minus 1 is 1. Right, a squared plus 4 a b plus b squared: open curves, with two shaded wedges where the value is below zero, and the value at 1, minus 1 is minus 2.">
  <style>.bowl-neg { fill: var(--accent); fill-opacity: 0.16; stroke: none; } .bowl-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M10 100 H138 M74 36 V164"/>
  <text class="fig-note" x="143" y="104" text-anchor="middle">a</text>
  <text class="fig-note" x="74" y="31" text-anchor="middle">b</text>
  <path class="fig-line fig-focus" d="M81.1 100.0 L79.7 99.1 L78.2 98.2 L76.8 97.2 L75.3 96.3 L73.9 95.5 L72.4 94.6 L71.0 93.7 L69.5 92.9 L68.1 92.1 L66.7 91.4 L65.3 90.7 L64.0 90.0 L62.7 89.4 L61.5 88.8 L60.3 88.2 L59.2 87.8 L58.1 87.3 L57.1 86.9 L56.2 86.6 L55.3 86.3 L54.6 86.1 L53.9 86.0 L53.3 85.9 L52.8 85.9 L52.4 85.9 L52.0 86.0 L51.8 86.1 L51.7 86.3 L51.6 86.6 L51.7 86.9 L51.8 87.3 L52.1 87.8 L52.4 88.2 L52.9 88.8 L53.4 89.4 L54.0 90.0 L54.7 90.7 L55.5 91.4 L56.3 92.1 L57.3 92.9 L58.3 93.7 L59.3 94.6 L60.5 95.5 L61.7 96.3 L62.9 97.2 L64.2 98.2 L65.6 99.1 L66.9 100.0 L68.3 100.9 L69.8 101.8 L71.2 102.8 L72.7 103.7 L74.1 104.5 L75.6 105.4 L77.0 106.3 L78.5 107.1 L79.9 107.9 L81.3 108.6 L82.7 109.3 L84.0 110.0 L85.3 110.6 L86.5 111.2 L87.7 111.8 L88.8 112.2 L89.9 112.7 L90.9 113.1 L91.8 113.4 L92.7 113.7 L93.4 113.9 L94.1 114.0 L94.7 114.1 L95.2 114.1 L95.6 114.1 L96.0 114.0 L96.2 113.9 L96.3 113.7 L96.4 113.4 L96.3 113.1 L96.2 112.7 L95.9 112.2 L95.6 111.8 L95.1 111.2 L94.6 110.6 L94.0 110.0 L93.3 109.3 L92.5 108.6 L91.7 107.9 L90.7 107.1 L89.7 106.3 L88.7 105.4 L87.5 104.5 L86.3 103.7 L85.1 102.8 L83.8 101.8 L82.4 100.9 Z"/>
  <path class="fig-line fig-focus" d="M88.1 100.0 L85.3 98.2 L82.5 96.3 L79.6 94.5 L76.7 92.7 L73.8 90.9 L70.8 89.2 L67.9 87.5 L65.0 85.9 L62.2 84.3 L59.4 82.8 L56.7 81.4 L54.0 80.0 L51.4 78.7 L49.0 77.6 L46.6 76.5 L44.3 75.5 L42.2 74.6 L40.2 73.9 L38.4 73.2 L36.7 72.7 L35.1 72.3 L33.8 72.0 L32.6 71.8 L31.6 71.7 L30.7 71.8 L30.1 72.0 L29.6 72.3 L29.4 72.7 L29.3 73.2 L29.4 73.9 L29.7 74.6 L30.2 75.5 L30.9 76.5 L31.7 77.6 L32.8 78.7 L34.0 80.0 L35.4 81.4 L37.0 82.8 L38.7 84.3 L40.5 85.9 L42.6 87.5 L44.7 89.2 L47.0 90.9 L49.4 92.7 L51.9 94.5 L54.4 96.3 L57.1 98.2 L59.9 100.0 L62.7 101.8 L65.5 103.7 L68.4 105.5 L71.3 107.3 L74.2 109.1 L77.2 110.8 L80.1 112.5 L83.0 114.1 L85.8 115.7 L88.6 117.2 L91.3 118.6 L94.0 120.0 L96.6 121.3 L99.0 122.4 L101.4 123.5 L103.7 124.5 L105.8 125.4 L107.8 126.1 L109.6 126.8 L111.3 127.3 L112.9 127.7 L114.2 128.0 L115.4 128.2 L116.4 128.3 L117.3 128.2 L117.9 128.0 L118.4 127.7 L118.6 127.3 L118.7 126.8 L118.6 126.1 L118.3 125.4 L117.8 124.5 L117.1 123.5 L116.3 122.4 L115.2 121.3 L114.0 120.0 L112.6 118.6 L111.0 117.2 L109.3 115.7 L107.5 114.1 L105.4 112.5 L103.3 110.8 L101.0 109.1 L98.6 107.3 L96.1 105.5 L93.6 103.7 L90.9 101.8 Z"/>
  <path class="bowl-neg" d="M224.0 100.0 L288.0 117.1 L288.0 164.0 L241.1 164.0 Z"/>
  <path class="bowl-neg" d="M224.0 100.0 L160.0 82.9 L160.0 36.0 L206.9 36.0 Z"/>
  <path class="fig-line" d="M160 100 H288 M224 36 V164"/>
  <text class="fig-note" x="293" y="104" text-anchor="middle">a</text>
  <text class="fig-note" x="224" y="31" text-anchor="middle">b</text>
  <path class="fig-line fig-focus" d="M280.2 113.0 L260.3 106.6 L252.8 103.9 L248.6 102.1 L245.8 100.9 L243.7 99.8 L242.1 99.0 L240.8 98.3 L239.7 97.6 L238.8 97.1 L238.0 96.5 L237.2 96.0 L236.6 95.6 L236.0 95.1 L235.4 94.7 L234.9 94.3 L234.5 93.9 L234.0 93.5 L233.6 93.2 L233.2 92.8 L232.8 92.4 L232.4 92.0 L232.0 91.6 L231.6 91.2 L231.2 90.8 L230.8 90.4 L230.5 90.0 L230.1 89.5 L229.7 89.1 L229.3 88.6 L228.9 88.0 L228.4 87.4 L228.0 86.8 L227.5 86.0 L226.9 85.2 L226.4 84.3 L225.7 83.2 L225.0 81.9 L224.2 80.3 L223.1 78.2 L221.9 75.4 L220.1 71.2 L217.4 63.7 L211.0 43.8 L211.0 43.8"/>
  <path class="fig-line fig-focus" d="M167.8 87.0 L187.7 93.4 L195.2 96.1 L199.4 97.9 L202.2 99.1 L204.3 100.2 L205.9 101.0 L207.2 101.7 L208.3 102.4 L209.2 102.9 L210.0 103.5 L210.8 104.0 L211.4 104.4 L212.0 104.9 L212.6 105.3 L213.1 105.7 L213.5 106.1 L214.0 106.5 L214.4 106.8 L214.8 107.2 L215.2 107.6 L215.6 108.0 L216.0 108.4 L216.4 108.8 L216.8 109.2 L217.2 109.6 L217.5 110.0 L217.9 110.5 L218.3 110.9 L218.7 111.4 L219.1 112.0 L219.6 112.6 L220.0 113.2 L220.5 114.0 L221.1 114.8 L221.6 115.7 L222.3 116.8 L223.0 118.1 L223.8 119.7 L224.9 121.8 L226.1 124.6 L227.9 128.8 L230.6 136.3 L237.0 156.2 L237.0 156.2"/>
  <path class="fig-line fig-focus" d="M287.9 110.1 L277.0 105.8 L270.1 102.9 L265.3 100.6 L261.7 98.8 L258.8 97.3 L256.4 95.9 L254.4 94.7 L252.7 93.6 L251.2 92.6 L249.8 91.6 L248.6 90.7 L247.4 89.9 L246.4 89.0 L245.4 88.2 L244.4 87.5 L243.6 86.7 L242.7 85.9 L241.9 85.2 L241.1 84.4 L240.3 83.7 L239.6 82.9 L238.8 82.1 L238.1 81.3 L237.3 80.4 L236.5 79.6 L235.8 78.6 L235.0 77.6 L234.1 76.6 L233.3 75.4 L232.4 74.2 L231.4 72.8 L230.4 71.3 L229.3 69.6 L228.1 67.6 L226.7 65.2 L225.2 62.3 L223.4 58.7 L221.1 53.9 L218.2 47.0 L213.9 36.1 L213.9 36.1"/>
  <path class="fig-line fig-focus" d="M160.1 89.9 L171.0 94.2 L177.9 97.1 L182.7 99.4 L186.3 101.2 L189.2 102.7 L191.6 104.1 L193.6 105.3 L195.3 106.4 L196.8 107.4 L198.2 108.4 L199.4 109.3 L200.6 110.1 L201.6 111.0 L202.6 111.8 L203.6 112.5 L204.4 113.3 L205.3 114.1 L206.1 114.8 L206.9 115.6 L207.7 116.3 L208.4 117.1 L209.2 117.9 L209.9 118.7 L210.7 119.6 L211.5 120.4 L212.2 121.4 L213.0 122.4 L213.9 123.4 L214.7 124.6 L215.6 125.8 L216.6 127.2 L217.6 128.7 L218.7 130.4 L219.9 132.4 L221.3 134.8 L222.8 137.7 L224.6 141.3 L226.9 146.1 L229.8 153.0 L234.1 163.9 L234.1 163.9"/>
  <path class="fig-line fig-focus" d="M242.3 161.2 L238.7 145.4 L237.2 137.7 L236.4 132.9 L236.0 129.6 L235.7 127.1 L235.6 125.2 L235.6 123.6 L235.6 122.2 L235.6 121.1 L235.7 120.1 L235.8 119.3 L236.0 118.5 L236.1 117.8 L236.3 117.2 L236.5 116.7 L236.7 116.2 L237.0 115.7 L237.2 115.3 L237.5 114.9 L237.8 114.5 L238.1 114.1 L238.5 113.8 L238.9 113.5 L239.3 113.2 L239.7 113.0 L240.2 112.7 L240.7 112.5 L241.2 112.3 L241.8 112.1 L242.5 112.0 L243.3 111.8 L244.1 111.7 L245.1 111.6 L246.2 111.6 L247.6 111.6 L249.2 111.6 L251.1 111.7 L253.6 112.0 L256.9 112.4 L261.7 113.2 L269.4 114.7 L285.2 118.3 L285.2 118.3"/>
  <path class="fig-line fig-focus" d="M205.7 38.8 L209.3 54.6 L210.8 62.3 L211.6 67.1 L212.0 70.4 L212.3 72.9 L212.4 74.8 L212.4 76.4 L212.4 77.8 L212.4 78.9 L212.3 79.9 L212.2 80.7 L212.0 81.5 L211.9 82.2 L211.7 82.8 L211.5 83.3 L211.3 83.8 L211.0 84.3 L210.8 84.7 L210.5 85.1 L210.2 85.5 L209.9 85.9 L209.5 86.2 L209.1 86.5 L208.7 86.8 L208.3 87.0 L207.8 87.3 L207.3 87.5 L206.8 87.7 L206.2 87.9 L205.5 88.0 L204.7 88.2 L203.9 88.3 L202.9 88.4 L201.8 88.4 L200.4 88.4 L198.8 88.4 L196.9 88.3 L194.4 88.0 L191.1 87.6 L186.3 86.8 L178.6 85.3 L162.8 81.7 L162.8 81.7"/>
  <path class="fig-line fig-focus" d="M248.5 163.4 L248.0 159.2 L247.6 155.8 L247.4 152.8 L247.2 150.3 L247.1 148.1 L247.1 146.2 L247.1 144.5 L247.2 143.0 L247.3 141.6 L247.4 140.3 L247.5 139.1 L247.7 138.0 L247.9 137.0 L248.1 136.1 L248.4 135.3 L248.6 134.5 L248.9 133.7 L249.2 133.0 L249.5 132.3 L249.8 131.7 L250.1 131.1 L250.5 130.5 L250.8 130.0 L251.2 129.5 L251.6 129.0 L252.1 128.5 L252.5 128.1 L253.0 127.6 L253.5 127.2 L254.0 126.8 L254.5 126.5 L255.1 126.1 L255.7 125.8 L256.3 125.5 L257.0 125.2 L257.7 124.9 L258.5 124.6 L259.3 124.4 L260.1 124.1 L261.0 123.9 L262.0 123.7 L263.1 123.5 L264.3 123.4 L265.6 123.3 L267.0 123.2 L268.5 123.1 L270.2 123.1 L272.1 123.1 L274.3 123.2 L276.8 123.4 L279.8 123.6 L283.2 124.0 L287.4 124.5 L287.4 124.5"/>
  <path class="fig-line fig-focus" d="M199.5 36.6 L200.0 40.8 L200.4 44.2 L200.6 47.2 L200.8 49.7 L200.9 51.9 L200.9 53.8 L200.9 55.5 L200.8 57.0 L200.7 58.4 L200.6 59.7 L200.5 60.9 L200.3 62.0 L200.1 63.0 L199.9 63.9 L199.6 64.7 L199.4 65.5 L199.1 66.3 L198.8 67.0 L198.5 67.7 L198.2 68.3 L197.9 68.9 L197.5 69.5 L197.2 70.0 L196.8 70.5 L196.4 71.0 L195.9 71.5 L195.5 71.9 L195.0 72.4 L194.5 72.8 L194.0 73.2 L193.5 73.5 L192.9 73.9 L192.3 74.2 L191.7 74.5 L191.0 74.8 L190.3 75.1 L189.5 75.4 L188.7 75.6 L187.9 75.9 L187.0 76.1 L186.0 76.3 L184.9 76.5 L183.7 76.6 L182.4 76.7 L181.0 76.8 L179.5 76.9 L177.8 76.9 L175.9 76.9 L173.7 76.8 L171.2 76.6 L168.2 76.4 L164.8 76.0 L160.6 75.5 L160.6 75.5"/>
  <circle class="bowl-dot" cx="94" cy="120" r="3.5"/>
  <circle class="bowl-dot" cx="244" cy="120" r="3.5"/>
  <text class="fig-text" x="74" y="16" text-anchor="middle">2a² + 6ab + 5b²</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">a² + 4ab + b²</text>
  <text class="fig-note" x="74" y="182" text-anchor="middle">at (1, −1): 1</text>
  <text class="fig-note" x="224" y="182" text-anchor="middle">at (1, −1): −2</text>
  <text class="fig-note" x="74" y="198" text-anchor="middle">never below 0</text>
  <text class="fig-note" x="224" y="198" text-anchor="middle">shaded: below 0</text>
</svg>
```
