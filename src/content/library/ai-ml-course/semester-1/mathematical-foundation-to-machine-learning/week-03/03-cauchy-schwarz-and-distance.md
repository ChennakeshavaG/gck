---
title: "[Draft] The Cauchy-Schwarz inequality, distance and metrics"
date: 2026-11-21
description: "Why the inner product of two vectors is never larger than their lengths multiplied, how the proof works step by step, how a distance is built from a norm, and the three rules every distance keeps."
---

An inner product measures how far two vectors point the same way, and a norm measures how long one vector is ([post 01](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) and [post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)). The Cauchy-Schwarz inequality ties the two together: the size of an inner product is never larger than the two lengths multiplied. That bound is what lets the angle between two vectors be defined, and with it the cosine similarity used to compare documents ([post 04](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/)). A norm also gives a distance between two vectors. Distance is how k-means groups rows ([unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) and how [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) finds the closest stored samples; here it also finds two features that carry the same information.

## The size of an inner product

Take $u = (3, 4)$, whose length is 5. Before looking at the figure, choose a vector $v$ of length 5 that makes $u \cdot v$ as large as you can, and one that makes it as negative as you can.

```figure
cs-four
The same u against four vectors v of length 5. Turning v changes the inner product, but its size never passes 25, the two lengths multiplied. It reaches 25 only when v lies along u, the same way or the opposite way (in the top row v lies on top of u).
```

The same holds for every pair of vectors, in any number of dimensions, and for every inner product:

$$
|\langle x, y \rangle| \le \|x\| \, \|y\|
$$

This is the **Cauchy-Schwarz inequality**. $\langle x, y \rangle$ is the inner product of $x$ and $y$; for the dot product it is $x^\top y$. The single bars on the left are the absolute value: the size of the number, with its sign dropped. $\|x\|$ is the length of $x$ that the inner product gives, $\|x\| = \sqrt{\langle x, x \rangle}$ (post 02).

In the top and bottom rows both sides are 25, so the sign is "less than or equal". They are equal exactly when one vector is a multiple of the other.

## The idea of the proof: a gap that is never negative

The proof looks at the gap $u - \alpha v$ between the tip of $u$ and a point $\alpha v$ on the line through $v$, where $\alpha$, said "alpha", is any real number. Its squared length, $\|u - \alpha v\|^2$, is never negative, whatever $\alpha$ is.

```figure
cs-proof
Left: three gaps from u = (3, 4) to the line of v = (4, 3), 2.69, 1.4 and 2.2 long. The shortest meets the line at a right angle. Right: the squared gap for every alpha, a parabola that never goes below zero. Its lowest point, 1.96, is at alpha = 0.96.
```

Here the squared gap is $25 - 48\alpha + 25\alpha^2$, a parabola that opens upwards. For any $u$ and $v$ it is $a\alpha^2 + b\alpha + c$ with $a = \|v\|^2$, $b = -2\,u^\top v$ and $c = \|u\|^2$ (step 2 below), and such a parabola is lowest at $\alpha = -b/(2a)$:

$$
\alpha = \frac{u^\top v}{\|v\|^2} = \frac{24}{25} = 0.96
$$

The proof writes the gap out at this lowest point; that even the lowest point is not below zero turns into the inequality.

## The proof, step by step

The proof is written for the dot product, so the inner product is $u^\top v$ and $\|u\|^2 = u^\top u$. It assumes $v \ne 0$, since step 3 divides by $\|v\|^2$; if $v = 0$, both sides are 0 and there is nothing to prove. Each panel is one step, with its reason under it and, where one term changes, that term boxed.

$$
\begin{aligned}
&\textbf{1}\quad \|u - \alpha v\|^2 \ge 0 \\
&\text{for every real } \alpha\text{: a length} \\
&\text{is never negative}
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{2}\quad \|u - \alpha v\|^2 \\
&= (u - \alpha v)^\top (u - \alpha v) \\
&= (u^\top - \alpha v^\top)(u - \alpha v) \\
&= \boxed{u^\top u - \alpha\, u^\top v} \\
&\qquad \boxed{- \alpha\, v^\top u + \alpha^2\, v^\top v} \ge 0 \\
&\text{transpose term by term:} \\
&\alpha^\top = \alpha \text{ as } \alpha \text{ is a number;} \\
&\text{multiply out, } \alpha \text{ to the front}
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{3}\quad \text{choose } \alpha = \frac{u^\top v}{\|v\|^2} \\
&\text{the lowest point of the} \\
&\text{parabola; allowed as } v \ne 0
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{4}\quad \|u\|^2 - \frac{(u^\top v)^2}{\|v\|^2} \\
&\qquad - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \\
&\qquad + \boxed{\frac{(u^\top v)^2}{\|v\|^4}\,\|v\|^2} \ge 0 \\
&\text{put } \alpha \text{ in, with} \\
&u^\top u = \|u\|^2,\ v^\top v = \|v\|^2
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{5}\quad \|u\|^2 - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \ge 0 \\
&\text{the last term is } \frac{(u^\top v)^2}{\|v\|^2}\text{,} \\
&\text{the second with the other} \\
&\text{sign: the two cancel}
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{6}\quad \|u\|^2 \|v\|^2 \\
&\qquad - (u^\top v)(v^\top u) \ge 0 \\
&\text{multiply by } \|v\|^2\text{; it is positive,} \\
&\text{so } \ge \text{ stays } \ge
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{7}\quad \|u\|^2 \|v\|^2 \\
&\qquad - (u^\top v)\boxed{(u^\top v)^\top} \ge 0 \\
&\|u\|^2 \|v\|^2 - \boxed{|u^\top v|^2} \ge 0 \\
&\text{write } v^\top u \text{ as } (u^\top v)^\top\text{; a number} \\
&\text{times itself is its size squared}
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{8}\quad |u^\top v|^2 \le \|u\|^2 \|v\|^2 \\
&a - b \ge 0 \text{ means } b \le a
\end{aligned}
$$

$$
\begin{aligned}
&\textbf{9}\quad |u^\top v| \le \|u\| \, \|v\| \\
&\text{take square roots; both sides} \\
&\text{are } \ge 0\text{, so the order stays}
\end{aligned}
$$

Since $u^\top v = \langle u, v \rangle$, step 9 is the Cauchy-Schwarz inequality, $|\langle u, v \rangle| \le \|u\| \, \|v\|$.

One question on step 7: why may $v^\top u$ be written as $(u^\top v)^\top$, and why is $(u^\top v)(u^\top v)^\top$ the square of $u^\top v$?

> **Answers.**
>
> The transpose of a product is the product of the transposes in the other order: $(ab)^\top = b^\top a^\top$. So $(u^\top v)^\top = v^\top (u^\top)^\top = v^\top u$. And $u^\top v$ is a single number (a 1 by 1 matrix), which is its own transpose, so the product is $(u^\top v)^2$, which equals $|u^\top v|^2$.

Now a second pair to finish yourself: $u = (1, 2)$ and $v = (3, 1)$. Steps 1 to 3 give $u^\top v = 5$, $\|v\|^2 = 10$ and $\alpha = 0.5$. Find the gap $u - 0.5v$ and its squared length, check that it equals $\|u\|^2 - (u^\top v)^2 / \|v\|^2$, and check the inequality.

> **Answers.**
>
> $u - 0.5v$ is $(1 - 1.5,\ 2 - 0.5)$, which is $(-0.5, 1.5)$, with squared length $0.25 + 2.25 = 2.5$. The formula gives $5 - 25/10 = 2.5$, the same. The inequality: $|5| \le \sqrt5 \, \sqrt{10} = \sqrt{50} \approx 7.07$. The gap is also at right angles to $v$: $(-0.5)(3) + (1.5)(1) = 0$.

### What the proof used, and what $\alpha v$ is

The proof used three facts about $u^\top v$: it can be multiplied out like a product (step 2), $v^\top u = u^\top v$ (step 7), and $\langle a, a \rangle = \|a\|^2 \ge 0$ (step 1). These are the three properties every inner product has: bilinear, symmetric and positive definite (post 02). So the same nine steps, with $\langle u, v \rangle$ written wherever $u^\top v$ stands, prove the inequality for any inner product, for example $x^\top A y$ with a symmetric positive definite $A$.

The chosen $\alpha$ makes the gap meet $v$ at a right angle:

$$
\begin{aligned}
v^\top (u - \alpha v) &= v^\top u - \alpha \|v\|^2 \\
&= u^\top v - u^\top v = 0
\end{aligned}
$$

so $\alpha v$ is the projection of $u$ on $v$ (post 02), the point of the line closest to $u$. When the shortest gap has length 0, the tip of $u$ is on the line, so $u = \alpha v$; that is the equal case, one vector a multiple of the other.

## Distance between two vectors

With a norm, the distance between two vectors is the length of their difference:

$$
d(x, y) = \|x - y\|
$$

$d(x, y)$ is the distance from $x$ to $y$, and $x - y$ is the arrow that joins the tip of $y$ to the tip of $x$.

```figure
cs-dist
The distance between x = (1, 3) and y = (4, −1) is the length of x − y, the highlighted segment between their tips: 5. The difference of their lengths is −0.96.
```

In an inner product space (a vector space with an inner product, post 02) the norm comes from the inner product, so $d(x, y) = \sqrt{\langle x - y, x - y \rangle}$. With the dot product this is the ordinary straight-line distance, the Euclidean distance of machine learning. With another inner product the same two vectors can be a different distance apart.

The difference of the norms, $\|x\| - \|y\|$, ignores direction and can be negative: $x = (1, 0)$ and $y = (2, 0)$ give $-1$, while their distance is $\|x - y\| = 1$.

A distance takes two vectors and gives one real number. Written as a mapping:

$$
d : V \times V \to \mathbb{R}
$$

$V$ is the vector space, $\mathbb{R}$ the real numbers, and $V \times V$, said "V cross V", is the set of ordered pairs $(x, y)$ of vectors of $V$, so $(x, y)$ and $(y, x)$ are different pairs. It works like $\mathbb{R}^2$, whose points are ordered pairs of numbers; $V \times V \times V$ holds triples of vectors, and $V^n$ lists of $n$ vectors. A Java method `double d(Vector x, Vector y)` has the same shape: two arguments in a fixed order, one number back.

## What makes a distance a metric

A **metric** is a function of two vectors that behaves the way a distance should. A mapping $d : V \times V \to \mathbb{R}$ is a metric when, for all $x$, $y$ and $z$ in $V$:

$$
\begin{aligned}
&\textbf{1}\ \text{positive definite:} \\
&\quad d(x, y) \ge 0, \text{ and} \\
&\quad d(x, y) = 0 \iff x = y \\
&\textbf{2}\ \text{symmetric:} \\
&\quad d(x, y) = d(y, x) \\
&\textbf{3}\ \text{triangle inequality:} \\
&\quad d(x, y) \le d(x, z) + d(z, y)
\end{aligned}
$$

The arrow $\iff$ is said "if and only if": each side implies the other. Rule 1 says a distance is never negative and is zero only from a vector to itself. Rule 2 says the way there is as long as the way back.

Rule 3 is easiest to see as a journey. Say $x$ is home, $y$ is the office, and on the way a friend at $z$ asks to be picked up. Going through the friend's place is never shorter than going straight to the office.

```figure
cs-tri
Top: the detour through the friend's place z is 11.40 against 8 for the straight way. Bottom: when z lies on the straight way, the detour is exactly as long, 8.
```

The same rule is sometimes called the donkey's law: a donkey walking to a sheet of paper it wants to eat goes straight to it, because any bend in the path makes the walk longer. It is also written $d(x, z) \le d(x, y) + d(y, z)$, the same rule with $y$ and $z$ renamed.

The distance $\|x - y\|$ keeps all three rules, and each follows from a rule of the norm in post 01. Rule 1: a norm is positive definite, so $\|x - y\| = 0$ only when $x - y = 0$. Rule 2: $\|y - x\| = \|-(x - y)\|$, which is $|-1| \, \|x - y\|$. Rule 3: put $a = x - z$ and $b = z - y$ into the triangle inequality of the norm, $\|a + b\| \le \|a\| + \|b\|$; then $a + b = x - y$.

Each rule matters on its own; each row here breaks one:

| Candidate | Breaks | Because |
| --- | --- | --- |
| $\lvert x_1 - y_1 \rvert$ on $\mathbb{R}^2$ | rule 1 | $(1, 0)$ and $(1, 5)$ differ but get 0 |
| time to cycle between two places | rule 2 | uphill takes longer than downhill |
| $\lVert x - y \rVert^2$ | rule 3 | on a line, 0 to 2 gives 4, but 0 to 1 to 2 gives $1 + 1$ |

The last row is the squared distance, which is the squared error of regression. It is a good loss to minimise, but it is not a metric.

A vector space together with a metric is a **metric space**, written $(V, d)$. Every inner product space is a metric space, with $d(x, y) = \|x - y\|$.

## Distances between features

A feature of a data set is a column, a vector with one entry per row, so two features have a distance. Here are three features recorded at three times: $x$ and $y$ are the temperatures (°C) from two sensors placed side by side, and $z$ is the humidity (%).

| Reading | $x$ | $y$ | $z$ |
| --- | --- | --- | --- |
| 1 | 20 | 20 | 60 |
| 2 | 22 | 23 | 55 |
| 3 | 25 | 25 | 40 |

Before looking at the grid, guess which two features are closest, then work out $d(x, y)$.

```figure
cs-grid
Every distance between the three features. x and y are 1 apart, much closer than either is to z. The diagonal is 0 because each feature is 0 from itself, and the grid is the same on both sides of the diagonal because distance is symmetric.
```

Two features a small distance apart carry nearly the same information, so one of them is redundant and can be dropped ([redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). A grid like this is sometimes called a similarity matrix, but its entries are distances, where small means alike, so "distance matrix" is the clearer name. A distance depends on units: $z$ is far from $x$ partly because humidity runs in the tens, so features are usually put on a common scale first. And two features can be redundant without being close: the same temperatures doubled, $(40, 44, 50)$, are far from $x$ yet carry the same information. The angle between the two is 0, which is how post 04 catches that case.

The grid is a double loop over the features:

```js
// Each feature is an array: one value per reading.
const features = {
  x: [20, 22, 25],
  y: [20, 23, 25],
  z: [60, 55, 40],
};

// d(a, b) = length of a - b, the Euclidean distance.
function distance(a, b) {
  const sumOfSquares = a.reduce((s, ai, i) => s + (ai - b[i]) ** 2, 0);
  return Math.sqrt(sumOfSquares);
}

// grid[p][q] is the distance from feature p to feature q.
function distanceGrid(features) {
  const grid = {};
  for (const p in features) {
    grid[p] = {};
    for (const q in features) {
      grid[p][q] = distance(features[p], features[q]);
    }
  }
  return grid;
}

distanceGrid(features).x.y; // 1
distanceGrid(features).x.z; // 53.98 (rounded)
```

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\langle x, y \rangle$ | "inner product of x and y" | any inner product; $x^\top y$ for the dot product |
| $\lvert a \rvert$ | "size of a" | the absolute value of a number |
| $\lVert x \rVert$ | "norm of x" | the length of $x$ |
| $\alpha$ | "alpha" | a real number that scales $v$ |
| $d(x, y)$ | "d of x, y" | the distance from $x$ to $y$ |
| $V \times V$ | "V cross V" | all ordered pairs of vectors of $V$ |
| $\iff$ | "if and only if" | each side implies the other |
| $(V, d)$ | "V, d" | a metric space |

## What to remember

- Cauchy-Schwarz: $|\langle x, y \rangle| \le \|x\| \, \|y\|$, for every pair of vectors and every inner product; equal exactly when one vector is a multiple of the other.
- The proof: the squared gap $\|u - \alpha v\|^2$ is never negative; write it out at its lowest point, $\alpha = \langle u, v \rangle / \|v\|^2$, and simplify. It needs $v \ne 0$, and $\alpha v$ is the projection of $u$ on $v$.
- $v^\top u = (u^\top v)^\top = u^\top v$, because $(ab)^\top = b^\top a^\top$ and a number is its own transpose.
- Distance is the norm of the difference, $d(x, y) = \|x - y\|$, never the difference of norms.
- A metric is positive definite, symmetric, and keeps the triangle inequality. A vector space with a metric is a metric space, $(V, d)$.
- In a grid of distances between features, a small entry means two features carry nearly the same information.

## Test yourself

1. For $u = (1, 2, 2)$ and $v = (2, 0, 1)$, check the Cauchy-Schwarz inequality. Then find the $\alpha$ of step 3 and the squared gap $\|u - \alpha v\|^2$.
2. Which of these are metrics on $\mathbb{R}^2$, and for each that is not, which rule fails? (a) $\|x - y\|_1$, the $L_1$ norm of the difference. (b) $3\|x - y\|$. (c) $\|x - y\|^2$. (d) $\|x\| + \|y\|$.
3. Find the error: "For $u = (1, 1)$ and $v = (2, 2)$, Cauchy-Schwarz says $u \cdot v$ must be smaller than $\|u\| \, \|v\|$."
4. Sketch three points $x$, $y$, $z$ for which $d(x, y) = d(x, z) + d(z, y)$, and three for which it is a strict inequality.
5. Build the grid of distances for $x = (0, 0)$, $y = (3, 4)$ and $z = (6, 8)$. Which rule of a metric holds with equality here, and why?
6. From post 01: find the $L_1$ and the $L_2$ distance between $(2, 5)$ and $(-1, 1)$.

> **Answers.**
>
> 1. $u \cdot v = 2 + 0 + 2 = 4$, $\|u\| = 3$, $\|v\| = \sqrt5$, and $4 \le 3\sqrt5 \approx 6.71$. $\alpha = 4/5 = 0.8$, the gap is $u - 0.8v = (-0.6, 2, 1.2)$, and its squared length is $0.36 + 4 + 1.44 = 5.8$, the same as $\|u\|^2 - 16/5 = 9 - 3.2$.
> 2. (a) Yes: the $L_1$ norm is a norm, so the norm of the difference is a metric. (b) Yes: multiplying a metric by a positive number keeps all three rules. (c) No: rule 3 fails, as for 0, 1 and 2 on a line. (d) No: rule 1 fails, since $d(x, x) = 2\|x\|$ is not 0 for $x \ne 0$.
> 3. Here $u \cdot v = 4$ and $\|u\| \, \|v\| = \sqrt2 \, \sqrt8 = 4$: the two sides are equal. The inequality says "less than or equal", and equality happens because $v = 2u$.
> 4. Equality: $z$ anywhere on the straight segment from $x$ to $y$. Strict: $z$ anywhere off that segment.
> 5. $d(x, y) = 5$, $d(y, z) = 5$, $d(x, z) = 10$, zeros on the diagonal, and the grid is the same on both sides of it. The triangle inequality is an equality, $10 = 5 + 5$, because $y$ lies on the straight way from $x$ to $z$.
> 6. The difference is $(3, 4)$. $L_1$: $3 + 4 = 7$. $L_2$: $\sqrt{9 + 16} = 5$.

## Figures

```html figure=cs-four
<svg viewBox="0 0 300 270" role="img" aria-label="Four pairs of vectors, each with lengths 5 and 5, so the lengths multiplied give 25 every time. u is (3, 4) in every row. With v = (3, 4) the inner product is 25; with v = (4, 3) it is 24; with v = (-4, 3) it is 0; with v = (-3, -4) it is -25, size 25. No bar passes 25.">
<style>.cs-four-u { stroke: var(--fg); stroke-width: 1.5; } .cs-four-v { stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 2; } .cs-four-bar { fill: var(--accent); } .cs-four-track { fill: none; stroke: var(--muted); }</style>
<text class="fig-note" x="8" y="14">‖u‖ ‖v‖ = 25 in every row</text>
<path class="fig-line" d="M8 50 H60 M34 24 V76"/>
<path class="cs-four-u" d="M34 50 L47.2 32.4"/>
<path class="cs-four-v" d="M34 50 L47.2 32.4"/>
<text class="fig-note" x="96" y="36">v = (3, 4), same way</text>
<rect class="cs-four-track" x="96" y="44" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="44" width="150" height="14" data-value="25" data-dim="w"/>
<text class="fig-text" x="252" y="55">25</text>
<path class="fig-line" d="M8 78 H292"/>
<path class="fig-line" d="M8 112 H60 M34 86 V138"/>
<path class="cs-four-u" d="M34 112 L47.2 94.4"/>
<path class="cs-four-v" d="M34 112 L51.6 98.8"/>
<text class="fig-note" x="96" y="98">v = (4, 3), 16 degrees apart</text>
<rect class="cs-four-track" x="96" y="106" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="106" width="144" height="14" data-value="24" data-dim="w"/>
<text class="fig-text" x="252" y="117">24</text>
<path class="fig-line" d="M8 140 H292"/>
<path class="fig-line" d="M8 174 H60 M34 148 V200"/>
<path class="cs-four-u" d="M34 174 L47.2 156.4"/>
<path class="cs-four-v" d="M34 174 L16.4 160.8"/>
<text class="fig-note" x="52" y="158">u</text><text class="fig-note" x="14" y="158" text-anchor="end">v</text>
<text class="fig-note" x="96" y="160">v = (−4, 3), at right angles</text>
<rect class="cs-four-track" x="96" y="168" width="150" height="14"/>
<text class="fig-text" x="252" y="179">0</text>
<path class="fig-line" d="M8 202 H292"/>
<path class="fig-line" d="M8 236 H60 M34 210 V262"/>
<path class="cs-four-u" d="M34 236 L47.2 218.4"/>
<path class="cs-four-v" d="M34 236 L20.8 253.6"/>
<text class="fig-note" x="96" y="222">v = (−3, −4), opposite ways</text>
<rect class="cs-four-track" x="96" y="230" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="230" width="150" height="14" data-value="25" data-dim="w"/>
<text class="fig-text" x="252" y="241">−25</text>
</svg>
```

```html figure=cs-proof
<svg viewBox="0 0 300 168" role="img" aria-label="Left: u = (3, 4) and the line through v = (4, 3). Three gaps from the tip of u to points alpha v on the line, for alpha 0.5, 0.96 and 1.3, have lengths 2.69, 1.4 and 2.2. The shortest, at alpha 0.96, meets the line at a right angle. Right: the squared gap, 25 - 48 alpha + 25 alpha squared, as a parabola. Its lowest point is 1.96 at alpha 0.96, above zero.">
<style>.cs-proof-u { stroke: var(--fg); stroke-width: 1.5; } .cs-proof-v { stroke: var(--muted); stroke-width: 1.5; } .cs-proof-gap { stroke: var(--muted); stroke-dasharray: 3 2; } .cs-proof-best { stroke: var(--accent); stroke-width: 2; } .cs-proof-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cs-proof-pt { fill: var(--accent); } .cs-proof-pto { fill: var(--bg); stroke: var(--muted); }</style>
<path class="fig-line" d="M12 113.4 H141.8 M18.6 120 V12.2"/>
<path class="cs-proof-v" d="M18.6 113.4 L141.8 21"/>
<path class="cs-proof-u" d="M18.6 113.4 L84.6 25.4"/>
<text class="fig-text" x="80.6" y="21.4" text-anchor="end">u</text>
<path class="cs-proof-gap" d="M84.6 25.4 L62.6 80.4"/>
<circle class="cs-proof-pto" cx="62.6" cy="80.4" r="2.5"/>
<path class="cs-proof-best" d="M84.6 25.4 L103.1 50"/>
<circle class="cs-proof-pt" cx="103.1" cy="50" r="2.5"/>
<path class="cs-proof-gap" d="M84.6 25.4 L133 27.6"/>
<circle class="cs-proof-pto" cx="133" cy="27.6" r="2.5"/>
<text class="fig-text" x="88" y="54" text-anchor="middle">1.4</text>
<text class="fig-note" x="152" y="68" text-anchor="end">line of v</text>
<text class="fig-note" x="12" y="150">gaps from u to the line of v</text>
<path class="fig-line" d="M176 14 V120 H292"/>
<path class="cs-proof-curve" d="M176 18.1 L178.9 25.7 L181.8 33.1 L184.7 40.1 L187.6 46.8 L190.5 53.1 L193.4 59.2 L196.3 64.9 L199.2 70.3 L202.1 75.3 L205 80 L207.9 84.4 L210.8 88.5 L213.7 92.3 L216.6 95.7 L219.5 98.8 L222.4 101.6 L225.3 104 L228.2 106.1 L231.1 107.9 L234 109.4 L236.9 110.5 L239.8 111.4 L242.7 111.8 L245.6 112 L248.5 111.8 L251.4 111.4 L254.3 110.5 L257.2 109.4 L260.1 107.9 L263 106.1 L265.9 104 L268.8 101.6 L271.7 98.8 L274.6 95.7 L277.5 92.3 L280.4 88.5 L283.3 84.4 L286.2 80 L289.1 75.3 L292 70.3"/>
<circle class="cs-proof-pto" cx="212.2" cy="90.4" r="3"/>
<circle class="cs-proof-pt" cx="245.6" cy="112" r="3"/>
<circle class="cs-proof-pto" cx="270.2" cy="100.2" r="3"/>
<text class="fig-text" x="245.6" y="98" text-anchor="middle">1.96</text>
<text class="fig-note" x="172" y="22.1" text-anchor="end">25</text>
<text class="fig-note" x="172" y="124" text-anchor="end">0</text>
<text class="fig-note" x="245.6" y="134" text-anchor="middle">0.96</text>
<text class="fig-note" x="292" y="148" text-anchor="end">alpha</text>
<text class="fig-note" x="292" y="22" text-anchor="end">squared gap</text>
</svg>
```

```html figure=cs-dist
<svg viewBox="0 0 300 152" role="img" aria-label="x = (1, 3) and y = (4, -1) drawn from the origin. The segment joining their tips is x minus y, of length 5: the distance. Beside it, the lengths 3.16 and 4.12, whose difference, -0.96, is not a distance.">
<style>.cs-dist-arrow { stroke: var(--fg); stroke-width: 1.5; } .cs-dist-d { stroke: var(--accent); stroke-width: 2; }</style>
<path class="fig-line" d="M20 105.6 H152.6 M33 12 V147.2"/>
<path class="cs-dist-arrow" d="M33 105.6 L59 27.6 M33 105.6 L137 131.6"/>
<path class="cs-dist-d" d="M59 27.6 L137 131.6"/>
<path class="cs-dist-d" d="M55 30.6 L63 24.6"/>
<path class="cs-dist-d" d="M133 134.6 L141 128.6"/>
<text class="fig-text" x="53" y="31.6" text-anchor="end">x</text>
<text class="fig-text" x="143" y="143.6">y</text>
<text class="fig-text" x="106" y="75.6">5</text>
<text class="fig-text" x="190" y="30">‖x − y‖ = 5</text>
<text class="fig-note" x="190" y="58">‖x‖ = 3.16</text>
<text class="fig-note" x="190" y="76">‖y‖ = 4.12</text>
<text class="fig-note" x="190" y="104">‖x‖ − ‖y‖</text>
<text class="fig-note" x="190" y="122">= −0.96</text>
<text class="fig-note" x="190" y="140">not a distance</text>
</svg>
```

```html figure=cs-tri
<svg viewBox="0 0 300 236" role="img" aria-label="Two panels. Top: home x at (0, 0), office y at (8, 0), friend z at (3, 4). The straight way is 8; the detour through z is 5 plus 6.40, which is 11.40. Bottom: z at (3, 0), on the straight way. The detour is 3 plus 5, which is 8, equal to the straight way.">
<style>.cs-tri-straight { stroke: var(--fg); stroke-width: 1.5; } .cs-tri-detour { stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .cs-tri-pt { fill: var(--fg); }</style>
<path class="cs-tri-straight" d="M46 132 H254"/>
<path class="cs-tri-detour" d="M46 132 L124 28 L254 132"/>
<text class="fig-note" x="79" y="80" text-anchor="end">5</text>
<text class="fig-note" x="195" y="80">6.40</text>
<text class="fig-note" x="150" y="146" text-anchor="middle">8</text>
<text class="fig-text" x="124" y="20" text-anchor="middle">friend z</text>
<circle class="cs-tri-pt" cx="46" cy="132" r="3"/>
<circle class="cs-tri-pt" cx="254" cy="132" r="3"/>
<circle class="cs-tri-pt" cx="124" cy="28" r="3"/>
<text class="fig-note" x="38" y="136" text-anchor="end">x</text>
<text class="fig-note" x="262" y="136">y</text>
<text class="fig-note" x="8" y="164">5 + 6.40 = 11.40, more than 8</text>
<path class="cs-tri-straight" d="M46 196 H254"/>
<path class="cs-tri-detour" d="M46 191 H254"/>
<text class="fig-text" x="124" y="184" text-anchor="middle">z</text>
<text class="fig-note" x="85" y="210" text-anchor="middle">3</text>
<text class="fig-note" x="189" y="210" text-anchor="middle">5</text>
<circle class="cs-tri-pt" cx="46" cy="196" r="3"/>
<circle class="cs-tri-pt" cx="254" cy="196" r="3"/>
<circle class="cs-tri-pt" cx="124" cy="196" r="3"/>
<text class="fig-note" x="38" y="200" text-anchor="end">x</text>
<text class="fig-note" x="262" y="200">y</text>
<text class="fig-note" x="8" y="228">3 + 5 = 8, the same as 8</text>
<path class="fig-line" d="M8 172 H292"/>
</svg>
```

```html figure=cs-grid
<svg viewBox="0 0 300 160" role="img" aria-label="A 3 by 3 grid of distances between the features x, y and z. The diagonal is 0. x to y is 1 both ways and is marked closest. x to z is 53.98 and y to z is 53.38.">
<style>.cs-grid-cell { fill: none; stroke: var(--line); } .cs-grid-near { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
<text class="fig-text" x="92" y="20" text-anchor="middle">x</text>
<text class="fig-text" x="156" y="20" text-anchor="middle">y</text>
<text class="fig-text" x="220" y="20" text-anchor="middle">z</text>
<text class="fig-text" x="50" y="47" text-anchor="end">x</text>
<rect class="cs-grid-cell" x="60" y="28" width="64" height="30"/>
<text class="fig-note" x="92" y="47" text-anchor="middle">0</text>
<rect class="cs-grid-near" x="124" y="28" width="64" height="30"/>
<text class="fig-text" x="156" y="47" text-anchor="middle">1</text>
<rect class="cs-grid-cell" x="188" y="28" width="64" height="30"/>
<text class="fig-note" x="220" y="47" text-anchor="middle">53.98</text>
<text class="fig-text" x="50" y="77" text-anchor="end">y</text>
<rect class="cs-grid-near" x="60" y="58" width="64" height="30"/>
<text class="fig-text" x="92" y="77" text-anchor="middle">1</text>
<rect class="cs-grid-cell" x="124" y="58" width="64" height="30"/>
<text class="fig-note" x="156" y="77" text-anchor="middle">0</text>
<rect class="cs-grid-cell" x="188" y="58" width="64" height="30"/>
<text class="fig-note" x="220" y="77" text-anchor="middle">53.38</text>
<text class="fig-text" x="50" y="107" text-anchor="end">z</text>
<rect class="cs-grid-cell" x="60" y="88" width="64" height="30"/>
<text class="fig-note" x="92" y="107" text-anchor="middle">53.98</text>
<rect class="cs-grid-cell" x="124" y="88" width="64" height="30"/>
<text class="fig-note" x="156" y="107" text-anchor="middle">53.38</text>
<rect class="cs-grid-cell" x="188" y="88" width="64" height="30"/>
<text class="fig-note" x="220" y="107" text-anchor="middle">0</text>
<text class="fig-note" x="60" y="140">x and y: closest, 1 apart</text>
<text class="fig-note" x="60" y="158">diagonal: each with itself, 0</text>
</svg>
```
