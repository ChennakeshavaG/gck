---
title: "Building a small network by hand"
date: 2026-11-01
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Weights and biases for logic gates, truth tables, regions on a map, and multi-input XOR, all worked out without training."
---

We know that some truth tables, like [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), cannot be computed by a single neuron because no straight line separates the 1s from the 0s. We also know that [adding a hidden layer solves XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/), but the weights there were given, not found.

That leaves an open question. Given a different truth table, a logical rule, or a shape on a map, how do you find the weights without guessing and without training? The idea is the same one behind building a circuit from gates or a boolean expression from `&&`, `||` and `!`: break the problem into small parts with a known job, and join them in layers.

Every neuron in this post is a step neuron. It computes a weighted sum plus a bias, $z = w^\top x + b$, and outputs 1 (fires) when $z \ge 0$, otherwise 0. When $z = 0$ exactly, the neuron [fires](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/). [Later](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), we will find weights by training with backpropagation. Here, we find them by hand.

## One neuron as a gate

Consider an everyday example: a car buzzer that sounds when the engine is on and the seat belt is not fastened. Let $x_1 = 1$ mean the engine is on and $x_2 = 1$ mean the belt is fastened. The rule is $x_1$ AND NOT $x_2$.

There is a four-step method for turning any such rule into one neuron.

**Step 1.** Pick the weights from the rule. An input that appears as itself gets weight 1. An input with a NOT gets weight $-1$. An input the rule does not mention gets weight 0. For the buzzer, that gives weights 1 and $-1$.

**Step 2.** For every row of the truth table, compute the sum without the bias.

**Step 3.** The rows that must give 1 should have the larger sums. Place a cut halfway across the gap between the two groups. With the cut halfway, no row lands on $z = 0$, so the case $z = 0$ never has to be decided. Other cuts work too: for the buzzer, any value above 0 and up to 1 would do.

**Step 4.** Set the bias to minus the cut. Then $z \ge 0$ exactly when the sum reaches the cut.

Here is the buzzer worked out. The weights are 1, $-1$. The last column adds the bias found below, $b = -0.5$.

| $x_1$, $x_2$ | sum | want | $z$ |
| --- | --- | --- | --- |
| 0, 0 | 0 | 0 | $-0.5$ |
| 0, 1 | $-1$ | 0 | $-1.5$ |
| 1, 0 | 1 | 1 | $0.5$ |
| 1, 1 | 0 | 0 | $-0.5$ |

The largest sum that must give 0 is 0. The smallest sum that must give 1 is 1. Halfway between them is 0.5, so $b = -0.5$.

If the two groups of sums overlap with these weights, then either different weights are needed or one neuron is not enough.

```figure
cuts
The weighted sums before the bias, for three neurons. Squares are rows that must give 0, triangles are rows that must give 1. The vertical line is the cut, and the shaded side gives 1. The third line, with inputs -1 and 1, is explained further down.
```

### The bias for any AND, any OR

This four-step method gives a shortcut for AND and OR gates with any number of inputs (using inputs 0 and 1).

**AND** of several inputs, some with a NOT. Let $p$ be the number of inputs that appear without a NOT. The one row that fits the rule has every plain input at 1 (contributing $+1$ each) and every negated input at 0 (contributing 0 each), so the largest sum is $p$. Any other row is missing at least one plain 1 or has gained a $-1$, so its sum is at most $p - 1$. The cut goes at $p - 0.5$, and the bias is

$$
b = -(p - 0.5) = 0.5 - p
$$

**OR** of several inputs, some with a NOT. Let $q$ be the number of inputs that have a NOT. The one row that must give 0 has every plain input at 0 and every negated input at 1, so the smallest sum is $-q$. Any other row has at least one input changed from that pattern, and each change adds 1, so its sum is at least $-q + 1$. The cut goes at $-q + 0.5$, and the bias is

$$
b = q - 0.5
$$

Both formulas hold for any number of inputs. Inputs the rule does not mention have weight 0 and do not affect the count.

| Rule | weights | $b$ |
| --- | --- | --- |
| $x_1$ AND $x_2$<br>$p = 2$ | $1, 1$ | $-1.5$ |
| $x_1$ AND NOT $x_2$<br>$p = 1$ | $1, -1$ | $-0.5$ |
| $x_1$ AND $x_2$ AND $x_3$<br>$p = 3$ | $1, 1, 1$ | $-2.5$ |
| $x_1$ OR $x_2$<br>$q = 0$ | $1, 1$ | $-0.5$ |
| $x_1$ OR NOT $x_2$<br>$q = 1$ | $1, -1$ | $0.5$ |
| NOT $x_1$<br>$p = 0$ | $-1$ | $0.5$ |

The AND of two inputs matches the numbers in the [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), and the OR matches those in the [post on gates](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). For NOT $x_1$, the bias here is 0.5, which gives $z = 0.5$ for input 0 and $z = -0.5$ for input 1. The post on gates used $b = 0$, which gives $z = 0$ and $z = -1$. Both are right: $z = 0$ fires, so input 0 gives 1 either way. The 0.5 comes from putting the cut halfway.

NAND is the NOT of AND, and NOR is the NOT of OR. To negate a gate, multiply every weight and the bias by $-1$. NAND: weights $-1, -1$, $b = 1.5$. NOR: weights $-1, -1$, $b = 0.5$. This is safe because the halfway cut leaves no row at $z = 0$. A row at $z = 0$ would [stay at 0 and still give 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).

The same numbers come from the rules directly. NOR is NOT $x_1$ AND NOT $x_2$, so $p = 0$ and $b = 0.5$. NAND is NOT $x_1$ OR NOT $x_2$, so $q = 2$ and $b = 1.5$.

One more pattern: "at least $k$ of the inputs are 1" needs all weights 1, with a cut at $k - 0.5$ and $b = 0.5 - k$. AND is the case $k$ = all inputs, and OR is the case $k = 1$.

## When the inputs are $-1$ and 1

With [bipolar inputs](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), $-1$ stands for 0 and $1$ stands for 1. The weights come from the rule the same way, but the sums change, so the bias must be found again.

Take AND with weights 1, 1 and inputs $-1$ and 1. The sums over the four rows are $-2, 0, 0, 2$. The gap runs from 0 (must give 0) to 2 (must give 1), halfway is 1, so $b = -1$.

For OR with the same weights, the gap runs from $-2$ (must give 0) to 0 (must give 1), halfway is $-1$, so $b = 1$.

| Gate, weights | $b$, inputs 0, 1 | $b$, inputs $-1$, 1 |
| --- | --- | --- |
| AND<br>$1, 1$ | $-1.5$ | $-1$ |
| OR<br>$1, 1$ | $-0.5$ | $1$ |
| NAND<br>$-1, -1$ | $1.5$ | $1$ |
| NOR<br>$-1, -1$ | $0.5$ | $-1$ |
| NOT<br>$-1$ | $0.5$ | $0$ |

The general formula for bipolar inputs: let $m$ be the number of inputs the rule names. For AND, the fitting pattern gives sum $m$ (because a negated input that fits contributes $(-1) \times (-1) = 1$, the same as a plain one that fits). Any other pattern gives at most $m - 2$, so $b = -(m - 1) = 1 - m$. For OR, $b = m - 1$. A NOT changes the sign of a weight, and so which row fits, but not the bias.

The buzzer with bipolar inputs: weights $1, -1$, $m = 2$, $b = -1$.

Mixing up the two columns is a trap. If you use the OR bias for 0 and 1, which is $-0.5$, with inputs $-1$ and 1, the rows with one $-1$ and one 1 get $z = -0.5$ and give 0. The neuron computes AND, not OR. In a network where inputs and hidden outputs are all $-1$ and 1, every neuron needs biases from the right-hand column.

For the rest of this post, every neuron outputs 0 or 1, and the inputs are 0 and 1 too until we reach regions of the plane.

## Any truth table, one hidden layer

Here is a method that works for every truth table with at least one 1 in the output. The idea: a neuron can recognize one row. Build one such neuron for each row whose output is 1. Then ask the output neuron: did any of them fire?

**Step 1.** Mark the rows whose output is 1.

**Step 2.** For each marked row, build one hidden neuron. It computes an AND over all inputs: weight 1 where the row has a 1, weight $-1$ where the row has a 0. The bias is $b = 0.5 - p$, where $p$ is the number of 1s in that row.

**Step 3.** The output neuron is an OR of the hidden neurons: all weights 1, $b = -0.5$.

Each hidden neuron fires on its own row only, so at most one fires at a time.

### A worked example

| $x_1$, $x_2$, $x_3$ | $y$ |
| --- | --- |
| 0, 0, 0 | 0 |
| 0, 0, 1 | 1 |
| 0, 1, 0 | 0 |
| 0, 1, 1 | 0 |
| 1, 0, 0 | 1 |
| 1, 0, 1 | 0 |
| 1, 1, 0 | 1 |
| 1, 1, 1 | 0 |

Is a hidden layer actually needed here? Yes. Rows (0, 0, 1) and (1, 0, 0) must give 1, and their inputs add to (1, 0, 1). Rows (0, 0, 0) and (1, 0, 1) must give 0, and their inputs also add to (1, 0, 1). For a single neuron, the first pair's $z$ values must sum to at least 0, and the second pair's must sum to less than 0. But equal input totals give equal $z$ totals. That is a contradiction, so no single neuron can do it. This is the same argument used to show that [XOR needs more than one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

Three rows have output 1, so we build three hidden neurons.

| Row | weights | $b$ |
| --- | --- | --- |
| $h_1$: 0, 0, 1<br>$p = 1$ | $-1, -1, 1$ | $-0.5$ |
| $h_2$: 1, 0, 0<br>$p = 1$ | $1, -1, -1$ | $-0.5$ |
| $h_3$: 1, 1, 0<br>$p = 2$ | $1, 1, -1$ | $-1.5$ |

The output is

$$
\hat{y} = \text{step}(
h_1 + h_2 + h_3 - 0.5)
$$

```figure
rownet
Three inputs feed three highlighted hidden neurons, one per row with output 1, connected to a single OR output. Solid wires have weight 1, dashed wires have weight -1.
```

Before looking at the full check, try this: what are $h_1$, $h_2$, $h_3$ for the input row (1, 0, 1)?

> **Answers.** The middle input is 0, so only the first and third weights count. $h_1$: $z = -1 + 1 - 0.5 = -0.5$, does not fire. $h_2$: $z = 1 - 1 - 0.5 = -0.5$, does not fire. $h_3$: $z = 1 - 1 - 1.5 = -1.5$, does not fire. The output sum is $0 - 0.5 = -0.5$, so $\hat{y} = 0$. That matches the table.

Here is the check of every row. The middle column has the sums of $h_1$, $h_2$, $h_3$, and under them what the three neurons give.

| Row | hidden sums, then outputs | $\hat{y}$ |
| --- | --- | --- |
| 0, 0, 0 | $-0.5, -0.5, -1.5$<br>0, 0, 0 | 0 |
| 0, 0, 1 | $0.5, -1.5, -2.5$<br>1, 0, 0 | 1 |
| 0, 1, 0 | $-1.5, -1.5, -0.5$<br>0, 0, 0 | 0 |
| 0, 1, 1 | $-0.5, -2.5, -1.5$<br>0, 0, 0 | 0 |
| 1, 0, 0 | $-1.5, 0.5, -0.5$<br>0, 1, 0 | 1 |
| 1, 0, 1 | $-0.5, -0.5, -1.5$<br>0, 0, 0 | 0 |
| 1, 1, 0 | $-2.5, -0.5, 0.5$<br>0, 0, 1 | 1 |
| 1, 1, 1 | $-1.5, -1.5, -0.5$<br>0, 0, 0 | 0 |

The output sum is $-0.5$ when no hidden neuron fires and $0.5$ when exactly one fires. The [depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) is 2: one hidden layer and one output layer, with inputs not counted. The [width](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) (the number of neurons in the widest hidden layer) is 3. There are 4 neurons in total.

Written as a formula, with a bar for NOT:

$$
\begin{aligned}
y &= \bar{x}_1\bar{x}_2 x_3 \\
  &+ x_1\bar{x}_2\bar{x}_3 \\
  &+ x_1 x_2\bar{x}_3
\end{aligned}
$$

Each product is an AND, and each plus is an OR. This is called a **sum of products**: one hidden neuron per product.

With $d$ inputs, the truth table has $2^d$ rows, so this method can use up to $2^d$ hidden neurons. That grows fast.

## Fewer neurons for the same table

### Rows that combine

Two rows with output 1 that differ in only one input can be covered by a single neuron. The differing input does not matter for those rows, so it gets weight 0.

In our example, rows (1, 0, 0) and (1, 1, 0) differ in $x_2$ only. Together they represent $x_1$ AND NOT $x_3$, with weights $1, 0, -1$, $p = 1$, $b = -0.5$. Row (0, 0, 1) differs from each of the others in at least two inputs, so it stays alone: weights $-1, -1, 1$, $b = -0.5$.

The output is an OR of two hidden neurons. That gives 3 neurons in place of 4, with depth 2 and width 2. All eight rows still check out. A group of 4 or 8 rows combines the same way when the rows show every combination of two or three inputs and agree on all the others. Those two or three inputs drop out.

### Few rows with 0

When a table is mostly 1s, it is cheaper to target the rows with output 0. For each such row, build one hidden neuron that gives 0 on that row only and 1 everywhere else. That neuron is an OR: weight 1 where the row has a 0, weight $-1$ where the row has a 1. If $q$ is the number of 1s in the row, $b = q - 0.5$. The output neuron is an AND of the hidden neurons.

For example, suppose a three-input table has output 0 only for rows (0, 1, 0) and (1, 0, 1). Then $h_1$ has weights $1, -1, 1$ and $b = 0.5$, and $h_2$ has weights $-1, 1, -1$ and $b = 1.5$. The output AND has weights $1, 1$ and $b = -1.5$. That is 3 neurons in place of 7 (six rows with output 1, plus the output).

### One neuron that counts

Before building a network, it is worth asking: can one neuron do this?

Majority of three inputs gives 1 when at least two inputs are 1. The row-by-row method produces 4 hidden neurons and an output, totalling 5. After combining rows, three ANDs of two inputs feed an OR, totalling 4. But counting does it in one neuron: weights $1, 1, 1$, $b = -1.5$. The sums 0, 1, 2, 3 give $z = -1.5, -0.5, 0.5, 1.5$. This works because the output depends only on how many inputs are 1 and switches exactly once as that count grows.

## A logical expression, layer by layer

When the function is given as a logical expression with brackets, work from the innermost brackets outwards. Each bracket that holds a single AND, or a single OR, becomes one neuron. (If a bracket mixes AND and OR, add inner brackets first, so that each holds one kind.) A bracket's neuron sits one layer after the last thing it reads. A NOT does not need its own neuron: it becomes a minus sign on the weight that reads the value, and the bias is counted with the same $p$ or $q$ as before.

### Two levels of brackets

Take $y$ = ($x_1$ OR $x_2$) AND NOT ($x_2$ AND $x_3$).

The first hidden layer holds the two inner brackets. $h_1$ computes $x_1$ OR $x_2$: weights $1, 1, 0$, $b = -0.5$. $h_2$ computes $x_2$ AND $x_3$: weights $0, 1, 1$, $b = -1.5$.

The output computes $h_1$ AND NOT $h_2$: weights $1, -1$, $p = 1$, $b = -0.5$. This is the buzzer rule again, and it is also the output neuron of the [XOR network](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).

| Row | $h_1$ | $h_2$ | output $z$ | $\hat{y}$ |
| --- | --- | --- | --- | --- |
| 0, 0, 0 | 0 | 0 | $-0.5$ | 0 |
| 0, 0, 1 | 0 | 0 | $-0.5$ | 0 |
| 0, 1, 0 | 1 | 0 | $0.5$ | 1 |
| 0, 1, 1 | 1 | 1 | $-0.5$ | 0 |
| 1, 0, 0 | 1 | 0 | $0.5$ | 1 |
| 1, 0, 1 | 1 | 0 | $0.5$ | 1 |
| 1, 1, 0 | 1 | 0 | $0.5$ | 1 |
| 1, 1, 1 | 1 | 1 | $-0.5$ | 0 |

That is 3 neurons at depth 2. The row-by-row method would need 4 hidden neurons and the output.

### Three levels of brackets

Now take $y$ = (($x_1$ AND $x_2$) OR $x_3$) AND NOT $x_4$.

Layer 1: $h_1$ computes $x_1$ AND $x_2$, weights $1, 1$, $b = -1.5$.

Layer 2: $k$ computes $h_1$ OR $x_3$, weights $1, 1$, $b = -0.5$.

Layer 3: $\hat{y}$ computes $k$ AND NOT $x_4$, weights $1, -1$, $b = -0.5$.

Here $x_3$ is read in layer 2 and $x_4$ in layer 3. If wires may skip layers, that is 3 neurons and we are done.

If each layer may read only the layer before it (the usual fully connected layout), inputs must be carried forward. A pass-on neuron, with weight 1 and $b = -0.5$, outputs 1 for input 1 and 0 for input 0. We need one for $x_3$ in layer 1, one for $x_4$ in layer 1, and one for $x_4$ again in layer 2. That brings the total to 6 neurons.

Another approach: multiply out the brackets. The expression becomes ($x_1$ AND $x_2$ AND NOT $x_4$) OR ($x_3$ AND NOT $x_4$). Now $h_1$ has weights $1, 1, 0, -1$ and $b = -1.5$, and $h_2$ has weights $0, 0, 1, -1$ and $b = -0.5$. The output is an OR. That is 3 neurons at depth 2, with no wire skips.

<details class="answers">
<summary>Deeper: one neuron is enough for this rule</summary>

This particular rule even fits a single neuron with weights $1, 1, 2, -3$ and $b = -1.5$. Brackets in a rule do not prove that layers are needed.

</details>

## A region of the plane

So far the inputs have been 0 or 1. Now let them be any numbers: a point $(x_1, x_2)$ on a map.

Suppose a shop delivers inside a triangle on the map. The network should give 1 for a point inside and 0 outside. One step neuron draws [one straight line, with 1 on one side and 0 on the other](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/). So we need one hidden neuron per edge.

**Step 1.** For each edge, write the equation of its line in the form $w_1 x_1 + w_2 x_2 + b = 0$, with everything moved to one side.

**Step 2.** Check which side gives 1: substitute one point known to be inside. If $z > 0$, keep the signs. If $z < 0$, multiply all three numbers ($w_1$, $w_2$, $b$) by $-1$. This only works with a point that is not on the line.

**Step 3.** For a shape without a dent, such as a triangle or a rectangle, the output is an AND of all the edges. With $m$ edges, the output weights are all 1 and $b = 0.5 - m$.

### A triangle

Take a triangle with corners (1, 1), (5, 1), (3, 5), and use (3, 2) as an inside point.

**Edge 1**, from (1, 1) to (5, 1): the line is $x_2 = 1$. Try $x_2 - 1$: at (3, 2) that gives 1, which is positive, so keep it. Weights: $0, 1$, bias $-1$.

**Edge 2**, from (1, 1) to (3, 5): the slope is $(5 - 1)/(3 - 1) = 2$, so the line is $x_2 = 2x_1 - 1$. Try $x_2 - 2x_1 + 1$: at (3, 2) that gives $2 - 6 + 1 = -3$, which is negative. Turn the signs: $2x_1 - x_2 - 1$. Weights: $2, -1$, bias $-1$.

**Edge 3**, from (5, 1) to (3, 5): the slope is $(5 - 1)/(3 - 5) = -2$, so the line is $x_2 = -2x_1 + 11$. Try $x_2 + 2x_1 - 11$: at (3, 2) that gives $2 + 6 - 11 = -3$, negative again. Turn the signs: $-2x_1 - x_2 + 11$. Weights: $-2, -1$, bias $11$.

The network:

$$
\begin{aligned}
h_1 &= \text{step}(x_2 - 1) \\
h_2 &= \text{step}(
  2x_1 - x_2 - 1) \\
h_3 &= \text{step}(
  -2x_1 - x_2 + 11) \\
\hat{y} &= \text{step}(
  h_1 + h_2 + h_3 - 2.5)
\end{aligned}
$$

Let us check a few points. Here $z_1$, $z_2$, $z_3$ are the weighted sums of the three hidden neurons.

| Point | $z_1, z_2, z_3$ | $\hat{y}$ |
| --- | --- | --- |
| (3, 2), inside | $1, 3, 3$ | 1 |
| (3, 0.4), below | $-0.6, 4.6, 4.6$ | 0 |
| (1, 3), left | $2, -2, 6$ | 0 |
| (5, 3), right | $2, 6, -2$ | 0 |
| (3, 1), on edge 1 | $0, 4, 4$ | 1 |

Each outside point fails exactly one edge, so each edge is tested on its own. Points on the edge count as inside because $z = 0$ fires.

```figure
edges
The three edge lines, with the region where all three neurons fire shaded. The triangle mark is the inside point. Each square is a point just past one edge.
```

This network has 4 neurons, depth 2, and width 3. If you want the outside of the triangle (1 outside, 0 inside), change the output to a NAND: weights $-1, -1, -1$ and $b = 2.5$.

<details class="answers">
<summary>Deeper: leaving an edge out of the region</summary>

If an edge should be excluded, build the opposite side (all three numbers times $-1$, which includes the edge itself) and give it weight $-1$ in the output: with $-1$ on one of three edges, $p = 2$, so the output bias becomes $-1.5$.

</details>

A **convex region** is one where the straight segment between any two of its points stays inside. Triangles and rectangles are convex, and so is any shape without a dent or a hole. An AND of edge neurons always gives a convex region. A convex region with straight edges is the AND of its edges.

### A region with a dent

Consider an L shape with corners (1, 1), (6, 1), (6, 3), (3, 3), (3, 5), (1, 5). It is not convex: the points (6, 3) and (3, 5) are both inside, but the midpoint (4.5, 4) is not.

Taking an AND of all six edges gives only the square from 1 to 3 in both coordinates, which is wrong. The fix is to cut the region into convex pieces (overlap allowed) and take their union. Rectangle A runs from $x_1 = 1$ to 6, $x_2 = 1$ to 3. Rectangle B runs from $x_1 = 1$ to 3, $x_2 = 1$ to 5. The L is A OR B.

The first hidden layer has one neuron per edge. Two edges are shared by both pieces, so there are 6 neurons in place of 8.

| Condition | $w_1, w_2, b$ | used by |
| --- | --- | --- |
| $h_1$: $x_1 \ge 1$ | $1, 0, -1$ | A, B |
| $h_2$: $x_2 \ge 1$ | $0, 1, -1$ | A, B |
| $h_3$: $x_1 \le 6$ | $-1, 0, 6$ | A |
| $h_4$: $x_2 \le 3$ | $0, -1, 3$ | A |
| $h_5$: $x_1 \le 3$ | $-1, 0, 3$ | B |
| $h_6$: $x_2 \le 5$ | $0, -1, 5$ | B |

The second hidden layer has one AND per piece:

$$
\begin{aligned}
A &= \text{step}(h_1 + h_2 \\
  &\quad + h_3 + h_4 - 3.5) \\
B &= \text{step}(h_1 + h_2 \\
  &\quad + h_5 + h_6 - 3.5)
\end{aligned}
$$

Each AND neuron has weight 0 on the edges it does not use. The output is an OR:

$$
\hat{y} = \text{step}(A + B - 0.5)
$$

| Point | $h_1$ to $h_6$ | $A$, $B$ | $\hat{y}$ |
| --- | --- | --- | --- |
| (5, 2) | 1, 1, 1, 1, 0, 1 | 1, 0 | 1 |
| (2, 4) | 1, 1, 1, 0, 1, 1 | 0, 1 | 1 |
| (2, 2) | 1, 1, 1, 1, 1, 1 | 1, 1 | 1 |
| (4, 4), dent | 1, 1, 1, 0, 0, 1 | 0, 0 | 0 |

```figure
union
The L-shaped region outlined, with rectangle A, rectangle B, and their overlap shaded separately. A square in the dent gives 0.
```

This takes 9 neurons, depth 3, and width 6. The same three-layer pattern works for any region made of a limited number of convex pieces with straight edges, including separate (disconnected) pieces: edges in the first layer, AND in the second, OR in the third.

## XOR of many inputs

Here is an everyday example: a hall light controlled by several switches. All down means off. Flipping any one switch changes the light. The light is on when an **odd** number of switches are up.

XOR of $n$ inputs gives 1 when the number of 1s is odd. For two inputs, this is the [XOR we have seen already](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). It is also called odd **parity**.

### One hidden layer

Exactly half of the $2^n$ rows have an odd number of 1s. (Fix all inputs but the last. Exactly one value of the last input makes the count odd.) That is $2^{n-1}$ rows, and the row-by-row method gives each one a hidden neuron. The output is an OR. The total is $2^{n-1} + 1$ neurons at depth 2.

No rows combine: two rows that differ in one input have one odd and one even count, so they never both have output 1.

For $n = 3$, the rows with output 1 are (0, 0, 1), (0, 1, 0), (1, 0, 0), and (1, 1, 1). The hidden weights are $-1, -1, 1$; then $-1, 1, -1$; then $1, -1, -1$; then $1, 1, 1$. The biases are $-0.5, -0.5, -0.5, -2.5$. The output weights are $1, 1, 1, 1$ with $b = -0.5$. That is 5 neurons.

### Two-input XOR blocks

XOR of all the inputs can be done two values at a time, in any order: the light only cares about odd or even.

One [two-input XOR block](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) uses 3 neurons across 2 layers (an OR, an AND, and an output neuron that computes "first AND NOT second"). Each block turns two values into one. Going from $n$ values down to one takes $n - 1$ blocks, for a total of $3(n - 1)$ neurons.

The number of layers depends on how the blocks are joined.

**In pairs**, like a knockout tournament: the number of values roughly halves each round. That takes $\lceil \log_2 n \rceil$ rounds and $2\lceil \log_2 n \rceil$ layers, where $\lceil \; \rceil$ means round up to a whole number.

**One after another**, in a chain: $n - 1$ blocks in a row, $2(n - 1)$ layers.

```figure
xortree
Four inputs processed in two arrangements of three XOR blocks: in pairs using 4 layers, and one after another using 6 layers.
```

As a quick check of the paired arrangement with $x = (1, 0, 1, 1)$: $1$ XOR $0 = 1$, then $1$ XOR $1 = 0$, then $1$ XOR $0 = 1$. Three 1s is odd, so the answer should be 1, and it is.

The one-after-another arrangement always requires an input to wait and be read in a later layer (for $n \ge 3$). The paired arrangement does too, unless $n$ is a power of 2 (2, 4, 8, 16, and so on). The count $3(n - 1)$ assumes that such an input may skip layers. If it may not, pass-on neurons are added and the count goes up.

| $n$ | one layer | blocks | block layers |
| --- | --- | --- | --- |
| 2 | 3 | 3 | 2 |
| 3 | 5 | 6 | 4 |
| 4 | 9 | 9 | 4 |
| 5 | 17 | 12 | 6 |
| 8 | 129 | 21 | 6 |
| 10 | 513 | 27 | 8 |

The second column counts neurons with one hidden layer, the third counts neurons in blocks, and the last gives the layers when the blocks are joined in pairs. All counts include the output neuron. The two methods are equal at $n = 4$. From $n = 5$ onward, blocks need fewer neurons, and the gap widens fast: the one-hidden-layer count doubles with each input, while the block count grows by 3. That is depth in place of width.

XNOR of $n$ inputs is the opposite: 1 when the number of 1s is even. It has the same neuron counts (also $2^{n-1}$ rows with output 1). In blocks, just change the signs on the last output neuron to weights $-1, 1$ and $b = 0.5$.

### A count belongs to its construction

The counts above belong to these two specific constructions, not to XOR itself. Always state the construction with any count you give. Smaller networks for the same XOR exist, and two of them are below.

<details class="answers">
<summary>Deeper: merged blocks</summary>

The OR and AND of a two-input XOR block produce $h_1$ and $h_2$, and $h_1 - h_2$ is already 0 or 1, equal to the block's answer. So the next block can read $h_1$ with weight 1 and $h_2$ with weight $-1$ directly, without the third neuron. Only the last block keeps its output neuron. That gives $2(n - 1) + 1$ neurons and, in pairs, $\lceil \log_2 n \rceil + 1$ layers. For $n = 3$: 5 instead of 6. For $n = 4$: 7 instead of 9. As before, an input that waits is assumed to skip layers.

</details>

<details class="answers">
<summary>Deeper: a hidden layer that counts</summary>

Use one hidden layer of $n$ neurons, all with input weights 1. Neuron $j$ fires when at least $j$ inputs are 1, with $b = 0.5 - j$. The output weights alternate $1, -1, 1, -1, \ldots$ with $b = -0.5$. That is $n + 1$ neurons in total. For $n = 4$, only 5 neurons. For $n = 2$, this is exactly the [known XOR network](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).

Why counting works: if $c$ inputs are 1, the first $c$ hidden neurons fire. The alternating sum $1 - 1 + 1 - \cdots$ over $c$ terms is 1 when $c$ is odd and 0 when $c$ is even.

</details>

## Checking the finished network

A finished network should be checked before you trust it.

For a truth table, go through every row, not just the rows with output 1. Record the hidden sums, hidden outputs, output sum, $\hat{y}$, and the wanted value. Test each hidden neuron on its own first: does it fire only on its intended rows?

For a region, test one point inside, one point just past each edge, one point in each dent, and one point on an edge.

Always count: how many neurons in every layer (including the output), the depth, and the width.

You can also check by program. Here is the row-by-row network from earlier.

```python
import numpy as np
from itertools import product

def step(z):
    return (z >= 0).astype(int)

X = np.array(list(product([0, 1], repeat=3)))
W = np.array([[-1, -1, 1], [1, -1, -1], [1, 1, -1]])
b = np.array([-0.5, -0.5, -1.5])

H = step(X @ W.T + b)
y_hat = step(H @ np.ones(3) - 0.5)
for x, h, y in zip(X, H, y_hat):
    print(x, h, y)
```

`X` is all eight input rows. `W` has one row of weights per hidden neuron. `H` holds the hidden outputs, one row per input.

```text
[0 0 0] [0 0 0] 0
[0 0 1] [1 0 0] 1
[0 1 0] [0 0 0] 0
[0 1 1] [0 0 0] 0
[1 0 0] [0 1 0] 1
[1 0 1] [0 0 0] 0
[1 1 0] [0 0 1] 1
[1 1 1] [0 0 0] 0
```

### Common mistakes

Here are the traps to watch for.

**$p$ counted wrong.** $p$ is the number of 1s in the row, not the number of inputs. Row (1, 1, 0) with $b = -2.5$ never fires. With $b = -0.5$, it fires on four rows: (0, 1, 0), (1, 0, 0), (1, 1, 0), and (1, 1, 1).

**Cut and bias mixed up.** A cut of 1.5 means $b = -1.5$, not $+1.5$.

**Biases for 0-and-1 inputs used with $-1$-and-1 inputs.** Each has its own formula.

**Edge on the wrong side.** Substitute the inside point into every edge neuron.

**One AND over a shape with a dent.** An AND of edges always gives a convex region.

**AND at the output of a truth-table network.** The row neurons never fire together, so an AND of two or more of them always gives 0. The output must be OR.

**No step on the hidden neurons.** Without the step function, the [layers collapse into one](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

**Output neuron left out of the count**, or a count given without naming which construction it comes from.

**A row on $z = 0$ exactly.** In this post, that gives 1. Under a rule "1 when $z > 0$" it would give 0. For a gate or a truth table, the halfway cut avoids the question. For a region, points on an edge do have $z = 0$.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $z$ | "z": a neuron's weighted sum, bias included |
| $b$ | "b": the bias, minus the cut |
| $p$ | "p": in an AND, how many inputs have no NOT; for a row, how many 1s |
| $q$ | "q": in an OR, how many inputs have a NOT |
| $m$ | "m": how many inputs a neuron's rule names, or how many edges a region has |
| $d$ | "d": number of inputs of the network |
| $n$ | "n": number of inputs of an XOR |
| $h_1, h_2$ | "h one", "h two": outputs of hidden neurons |
| $\bar{x}_1$ | "x one bar": NOT $x_1$ |
| $\hat{y}$ | "y hat": the network's answer |
| $\lceil \log_2 n \rceil$ | "log base two of n, rounded up": how many rounds of pairing bring $n$ values down to one |

## What to remember

- **One neuron:** weights 1, $-1$ or 0 from the rule, list the sums, cut halfway, bias = minus the cut.
- **Inputs 0 and 1:** AND $b = 0.5 - p$, OR $b = q - 0.5$. **Inputs $-1$ and 1:** AND $b = 1 - m$, OR $b = m - 1$.
- **Any truth table:** one hidden neuron per row with output 1, then an OR. Combine rows that differ in one input.
- **Expression:** innermost brackets first, NOT = a minus sign on the weight.
- **Region:** one neuron per edge, AND for a convex piece, OR over the pieces when the shape has a dent.
- **XOR of $n$ inputs:** $2^{n-1} + 1$ neurons with one hidden layer, one per row. $3(n - 1)$ neurons in two-input blocks, if an input may skip layers, and $2\lceil \log_2 n \rceil$ layers when paired.
- **Checking:** every row of the truth table, or a point past every edge.

## Test yourself

1. Build one neuron for $x_1$ OR NOT $x_2$ OR $x_3$. Find the weights and bias for inputs 0 and 1, then for inputs $-1$ and 1. Which row gives output 0?

2. Four inputs, output 1 only for (0, 0, 1, 1), (0, 1, 1, 1), (1, 0, 0, 0), (1, 1, 0, 0). Build the network row by row: give the weights, biases, depth, and width. Then find a smaller network.

3. A region of the plane with $x_1$ from 2 to 6, $x_2 \ge 1$, and $x_1 + x_2 \le 9$. Find the weights and biases for every neuron. Test the points (3, 3), (5, 5), and (6, 3).

4. XOR of 7 inputs. How many neurons with one hidden layer (one per row)? How many neurons and layers using two-input blocks in pairs, if an input may skip layers? How many neurons with one hidden layer that counts (the deeper note above)?

5. Which of these needs a hidden layer? (a) At least three of five inputs are 1. (b) Exactly one of two inputs is 1. (c) $x_1$ AND NOT $x_2$ AND NOT $x_3$. (d) A point inside a circle, given $x_1$ and $x_2$.

6. From memory, write the XOR network from the previous post: the OR neuron, the AND neuron, and the output neuron ("first AND NOT second"). Give all weights and biases. Then trace the input (1, 1) through the network.

> **Answers.**
>
> 1. Weights $1, -1, 1$. For inputs 0 and 1: $q = 1$, $b = 0.5$. Only row (0, 1, 0) gives 0: $z = 0 - 1 + 0 + 0.5 = -0.5$. For inputs $-1$ and 1: $m = 3$, $b = m - 1 = 2$. Row $(-1, 1, -1)$: sum $= -1 - 1 - 1 = -3$, $z = -3 + 2 = -1$, gives 0. Every other row has sum at least $-1$, so $z \ge -1 + 2 = 1$.
>
> 2. Row by row: $h_1$ for (0, 0, 1, 1): weights $-1, -1, 1, 1$, $b = -1.5$. $h_2$ for (0, 1, 1, 1): weights $-1, 1, 1, 1$, $b = -2.5$. $h_3$ for (1, 0, 0, 0): weights $1, -1, -1, -1$, $b = -0.5$. $h_4$ for (1, 1, 0, 0): weights $1, 1, -1, -1$, $b = -1.5$. Output: weights $1, 1, 1, 1$, $b = -0.5$. Depth 2, width 4, 5 neurons. Smaller: the first two rows differ in $x_2$ only, combine to $-1, 0, 1, 1$, $b = -1.5$. The last two also differ in $x_2$ only, combine to $1, 0, -1, -1$, $b = -0.5$. Output is OR. 3 neurons, width 2.
>
> 3. Four edges. $h_1$: $x_1 \ge 2$, so $z_1 = x_1 - 2$. $h_2$: $x_1 \le 6$, so $z_2 = -x_1 + 6$. $h_3$: $x_2 \ge 1$, so $z_3 = x_2 - 1$. $h_4$: $x_1 + x_2 \le 9$, so $z_4 = -x_1 - x_2 + 9$. Output: weights $1, 1, 1, 1$, $b = -3.5$. Point (3, 3): $z = 1, 3, 2, 3$, all fire, answer 1. Point (5, 5): $z = 3, 1, 4, -1$, $h_4$ fails, answer 0. Point (6, 3): $z = 4, 0, 2, 0$, a corner, $z = 0$ fires, answer 1. 5 neurons total.
>
> 4. One hidden layer: $2^6 + 1 = 65$. In blocks: $3 \times 6 = 18$ neurons, $2 \times 3 = 6$ layers. Counting: $7 + 1 = 8$ neurons.
>
> 5. (a) No hidden layer needed: weights all 1, $b = -2.5$. (b) Yes: this is XOR. (c) No hidden layer needed: weights $1, -1, -1$, $b = -0.5$. (d) Yes: one step neuron draws one straight line, and no single line has the inside of a circle on one side and everything else on the other. With step neurons, more and more straight edges can come close to a circle, but a limited number of them never matches it exactly.
>
> 6. $h_1$ (OR): weights $1, 1$, $b = -0.5$. $h_2$ (AND): weights $1, 1$, $b = -1.5$. Output ($h_1$ AND NOT $h_2$): weights $1, -1$, $b = -0.5$. Tracing (1, 1): $h_1$: $z = 1 + 1 - 0.5 = 1.5$, fires, $h_1 = 1$. $h_2$: $z = 1 + 1 - 1.5 = 0.5$, fires, $h_2 = 1$. Output: $z = 1 - 1 - 0.5 = -0.5$, does not fire, $\hat{y} = 0$.

## Figures

```html figure=cuts
<svg viewBox="0 0 300 310" role="img" aria-label="Three number lines of the weighted sum before the bias. Squares are rows that must give 0, triangles rows that must give 1. Buzzer: squares at -1, 0 and 0, triangle at 1, cut at 0.5, so the bias is -0.5. AND with inputs 0 and 1: squares at 0, 1 and 1, triangle at 2, cut at 1.5, bias -1.5. AND with inputs -1 and 1: squares at -2, 0 and 0, triangle at 2, cut at 1, bias -1.">
  <style>.cuts-one { fill: var(--fg); } .cuts-zero { fill: var(--muted); } .cuts-yes { fill: var(--accent); fill-opacity: 0.14; } .cuts-cut { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="16">buzzer, inputs 0 and 1</text>
  <rect class="cuts-yes" x="177" y="40" width="113" height="36"/>
  <path class="fig-line" d="M10 76.5 H290"/>
  <path class="cuts-cut" d="M177 40 V81"/>
  <text class="fig-text" x="177" y="34" text-anchor="middle">b = −0.5</text>
  <rect class="cuts-zero" x="91" y="62" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="62" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="48" width="10" height="10"/>
  <path class="cuts-one" d="M204 61 L210 71.8 L198 71.8 Z"/>
  <path class="fig-line" d="M42 76 v4"/>
  <text class="fig-note" x="42" y="93" text-anchor="middle">−2</text>
  <path class="fig-line" d="M96 76 v4"/>
  <text class="fig-note" x="96" y="93" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 76 v4"/>
  <text class="fig-note" x="150" y="93" text-anchor="middle">0</text>
  <path class="fig-line" d="M204 76 v4"/>
  <text class="fig-note" x="204" y="93" text-anchor="middle">1</text>
  <path class="fig-line" d="M258 76 v4"/>
  <text class="fig-note" x="258" y="93" text-anchor="middle">2</text>
  <text class="fig-text" x="8" y="120">AND, inputs 0 and 1</text>
  <rect class="cuts-yes" x="231" y="144" width="59" height="36"/>
  <path class="fig-line" d="M10 180.5 H290"/>
  <path class="cuts-cut" d="M231 144 V185"/>
  <text class="fig-text" x="231" y="138" text-anchor="middle">b = −1.5</text>
  <rect class="cuts-zero" x="145" y="166" width="10" height="10"/>
  <rect class="cuts-zero" x="199" y="166" width="10" height="10"/>
  <rect class="cuts-zero" x="199" y="152" width="10" height="10"/>
  <path class="cuts-one" d="M258 165 L264 175.8 L252 175.8 Z"/>
  <path class="fig-line" d="M42 180 v4"/>
  <text class="fig-note" x="42" y="197" text-anchor="middle">−2</text>
  <path class="fig-line" d="M96 180 v4"/>
  <text class="fig-note" x="96" y="197" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 180 v4"/>
  <text class="fig-note" x="150" y="197" text-anchor="middle">0</text>
  <path class="fig-line" d="M204 180 v4"/>
  <text class="fig-note" x="204" y="197" text-anchor="middle">1</text>
  <path class="fig-line" d="M258 180 v4"/>
  <text class="fig-note" x="258" y="197" text-anchor="middle">2</text>
  <text class="fig-text" x="8" y="224">AND, inputs −1 and 1</text>
  <rect class="cuts-yes" x="204" y="248" width="86" height="36"/>
  <path class="fig-line" d="M10 284.5 H290"/>
  <path class="cuts-cut" d="M204 248 V289"/>
  <text class="fig-text" x="204" y="242" text-anchor="middle">b = −1</text>
  <rect class="cuts-zero" x="37" y="270" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="270" width="10" height="10"/>
  <rect class="cuts-zero" x="145" y="256" width="10" height="10"/>
  <path class="cuts-one" d="M258 269 L264 279.8 L252 279.8 Z"/>
  <path class="fig-line" d="M42 284 v4"/>
  <text class="fig-note" x="42" y="301" text-anchor="middle">−2</text>
  <path class="fig-line" d="M96 284 v4"/>
  <text class="fig-note" x="96" y="301" text-anchor="middle">−1</text>
  <path class="fig-line" d="M150 284 v4"/>
  <text class="fig-note" x="150" y="301" text-anchor="middle">0</text>
  <path class="fig-line" d="M204 284 v4"/>
  <text class="fig-note" x="204" y="301" text-anchor="middle">1</text>
  <path class="fig-line" d="M258 284 v4"/>
  <text class="fig-note" x="258" y="301" text-anchor="middle">2</text>
</svg>
```

```html figure=rownet
<svg viewBox="0 0 300 276" role="img" aria-label="A network drawn left to right: inputs x1, x2, x3, three hidden neurons and one output. Solid wires have weight 1, dashed wires weight -1. h1 has weights -1, -1, 1 and bias -0.5 and fires only on row 0, 0, 1. h2 has weights 1, -1, -1 and bias -0.5 and fires only on row 1, 0, 0. h3 has weights 1, 1, -1 and bias -1.5 and fires only on row 1, 1, 0. The output is an OR: weights 1, bias -0.5.">
  <style>.rownet-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .rownet-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .rownet-wire { fill: none; stroke: var(--muted); stroke-width: 1.5; } .rownet-neg { stroke-dasharray: 4 3; }</style>
  <path class="rownet-wire rownet-neg" d="M41 44 L137 44"/>
  <path class="rownet-wire rownet-neg" d="M39.7 98.3 L138.3 49.7"/>
  <path class="rownet-wire" d="M37.3 154.9 L140.7 53.1"/>
  <path class="rownet-wire" d="M161.5 50.1 L250.5 97.9"/>
  <path class="rownet-wire" d="M39.7 49.7 L138.3 98.3"/>
  <path class="rownet-wire rownet-neg" d="M41 104 L137 104"/>
  <path class="rownet-wire rownet-neg" d="M39.7 158.3 L138.3 109.7"/>
  <path class="rownet-wire" d="M163 104 L249 104"/>
  <path class="rownet-wire" d="M37.3 53.1 L140.7 154.9"/>
  <path class="rownet-wire" d="M39.7 109.7 L138.3 158.3"/>
  <path class="rownet-wire rownet-neg" d="M41 164 L137 164"/>
  <path class="rownet-wire" d="M161.5 157.9 L250.5 110.1"/>
  <circle class="rownet-node" cx="28" cy="44" r="13"/>
  <text class="fig-note" x="27" y="48" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <circle class="rownet-node" cx="28" cy="104" r="13"/>
  <text class="fig-note" x="27" y="108" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <circle class="rownet-node" cx="28" cy="164" r="13"/>
  <text class="fig-note" x="27" y="168" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <circle class="rownet-hid" cx="150" cy="44" r="13"/>
  <text class="fig-text" x="149" y="48" text-anchor="middle">h<tspan dy="3">1</tspan></text>
  <circle class="rownet-hid" cx="150" cy="104" r="13"/>
  <text class="fig-text" x="149" y="108" text-anchor="middle">h<tspan dy="3">2</tspan></text>
  <circle class="rownet-hid" cx="150" cy="164" r="13"/>
  <text class="fig-text" x="149" y="168" text-anchor="middle">h<tspan dy="3">3</tspan></text>
  <circle class="rownet-node" cx="262" cy="104" r="13"/>
  <text class="fig-note" x="262" y="108" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">one per row</text>
  <text class="fig-text" x="262" y="82" text-anchor="middle">OR</text>
  <text class="fig-note" x="262" y="132" text-anchor="middle">b = −0.5</text>
  <path class="rownet-wire" d="M40 197.5 H66"/>
  <text class="fig-note" x="72" y="201">weight 1</text>
  <path class="rownet-wire rownet-neg" d="M158 197.5 H184"/>
  <text class="fig-note" x="190" y="201">weight −1</text>
  <text class="fig-note" x="40" y="226">h<tspan dy="3">1</tspan><tspan dy="-3"> fires on 0, 0, 1; b = −0.5</tspan></text>
  <text class="fig-note" x="40" y="244">h<tspan dy="3">2</tspan><tspan dy="-3"> fires on 1, 0, 0; b = −0.5</tspan></text>
  <text class="fig-note" x="40" y="262">h<tspan dy="3">3</tspan><tspan dy="-3"> fires on 1, 1, 0; b = −1.5</tspan></text>
</svg>
```

```html figure=edges
<svg viewBox="0 0 300 282" role="img" aria-label="A plane with x1 from 0 to 6 and x2 from 0 to 6. Three straight lines, edge 1, edge 2 and edge 3, enclose a shaded triangle with corners (1,1), (5,1) and (3,5). The triangle mark at (3,2) lies inside all three edges. Three squares lie outside, each past one edge: (3,0.4) below edge 1, (1,3) left of edge 2, (5,3) right of edge 3.">
  <style>.edges-one { fill: var(--fg); } .edges-zero { fill: var(--muted); } .edges-yes { fill: var(--accent); fill-opacity: 0.14; } .edges-cut { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="fig-box" x="28.5" y="32.5" width="228" height="228"/>
  <path class="edges-yes" d="M66 222 L218 222 L142 70 Z"/>
  <text class="fig-note" x="28" y="275" text-anchor="middle">0</text>
  <text class="fig-note" x="66" y="275" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="275" text-anchor="middle">2</text>
  <text class="fig-note" x="142" y="275" text-anchor="middle">3</text>
  <text class="fig-note" x="180" y="275" text-anchor="middle">4</text>
  <text class="fig-note" x="218" y="275" text-anchor="middle">5</text>
  <text class="fig-note" x="256" y="275" text-anchor="middle">6</text>
  <text class="fig-note" x="22" y="226" text-anchor="end">1</text>
  <text class="fig-note" x="22" y="188" text-anchor="end">2</text>
  <text class="fig-note" x="22" y="150" text-anchor="end">3</text>
  <text class="fig-note" x="22" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="22" y="74" text-anchor="end">5</text>
  <text class="fig-note" x="22" y="36" text-anchor="end">6</text>
  <text class="fig-note" x="266" y="262">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="38" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="edges-cut" d="M28 222 L256 222 M47 260 L161 32 M237 260 L123 32"/>
  <text class="fig-text" x="102.1" y="241.2" text-anchor="middle">edge 1</text>
  <text class="fig-text" x="94.5" y="123.2" text-anchor="end">edge 2</text>
  <text class="fig-text" x="189.5" y="123.2">edge 3</text>
  <path class="edges-one" d="M142 178 L148 188.8 L136 188.8 Z"/>
  <text class="fig-text" x="142" y="174" text-anchor="middle">3,2</text>
  <rect class="edges-zero" x="137" y="239.8" width="10" height="10"/>
  <text class="fig-note" x="152" y="248.8">3,0.4</text>
  <rect class="edges-zero" x="61" y="141" width="10" height="10"/>
  <text class="fig-note" x="57" y="164" text-anchor="middle">1,3</text>
  <rect class="edges-zero" x="213" y="141" width="10" height="10"/>
  <text class="fig-note" x="227" y="164" text-anchor="middle">5,3</text>
</svg>
```

```html figure=union
<svg viewBox="0 0 300 258" role="img" aria-label="A plane with x1 from 0 to 7 and x2 from 0 to 6. An L-shaped region, shaded and outlined, is made of two overlapping rectangles. A runs from x1 = 1 to 6 and x2 = 1 to 3; B runs from x1 = 1 to 3 and x2 = 1 to 5. They share the square from 1 to 3 both ways. Six dashed lines continue the six edges. A square mark in the notch at (4, 4) is outside both rectangles and gives 0.">
  <style>.union-one { fill: var(--fg); } .union-zero { fill: var(--muted); } .union-yes { fill: var(--accent); fill-opacity: 0.14; } .union-cut { fill: none; stroke: var(--accent); stroke-width: 2; } .union-ext { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <rect class="fig-box" x="28.5" y="32.5" width="238" height="204"/>
  <path class="union-yes" d="M62 202 L232 202 L232 134 L62 134 Z"/>
  <path class="union-yes" d="M62 202 L130 202 L130 66 L62 66 Z"/>
  <text class="fig-note" x="28" y="251" text-anchor="middle">0</text>
  <text class="fig-note" x="62" y="251" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="251" text-anchor="middle">2</text>
  <text class="fig-note" x="130" y="251" text-anchor="middle">3</text>
  <text class="fig-note" x="164" y="251" text-anchor="middle">4</text>
  <text class="fig-note" x="198" y="251" text-anchor="middle">5</text>
  <text class="fig-note" x="232" y="251" text-anchor="middle">6</text>
  <text class="fig-note" x="266" y="251" text-anchor="middle">7</text>
  <text class="fig-note" x="22" y="206" text-anchor="end">1</text>
  <text class="fig-note" x="22" y="172" text-anchor="end">2</text>
  <text class="fig-note" x="22" y="138" text-anchor="end">3</text>
  <text class="fig-note" x="22" y="104" text-anchor="end">4</text>
  <text class="fig-note" x="22" y="70" text-anchor="end">5</text>
  <text class="fig-note" x="22" y="36" text-anchor="end">6</text>
  <text class="fig-note" x="276" y="238">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="38" y="20" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="union-ext" d="M62 236 L62 32 M28 202 L266 202 M232 236 L232 32 M28 134 L266 134 M130 236 L130 32 M28 66 L266 66"/>
  <path class="union-cut" d="M62 202 L232 202 L232 134 L130 134 L130 66 L62 66 Z"/>
  <text class="fig-text" x="181" y="172" text-anchor="middle">A only</text>
  <text class="fig-text" x="96" y="104" text-anchor="middle">B only</text>
  <text class="fig-text" x="96" y="172" text-anchor="middle">both</text>
  <rect class="union-zero" x="159" y="95" width="10" height="10"/>
  <text class="fig-note" x="174" y="104">gives 0</text>
</svg>
```

```html figure=xortree
<svg viewBox="0 0 300 300" role="img" aria-label="Two ways to join three two-input XOR blocks for four inputs. Top, in pairs: x1 and x2 go into one block, x3 and x4 into another, side by side in layers 1 and 2; their outputs go into a third block in layers 3 and 4, which gives the answer. Bottom, one after another: x1 and x2 into the first block, its output and x3 into the second, its output and x4 into the third, using layers 1 to 6.">
  <style>.xortree-box { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="xortree-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">in pairs: 4 layers</text>
  <text class="fig-note" x="22" y="42" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M34 38 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b1"/>
  <text class="fig-note" x="22" y="66" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M34 62 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b1"/>
  <text class="fig-note" x="22" y="102" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M34 98 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b2"/>
  <text class="fig-note" x="22" y="126" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <path class="fig-line" d="M34 122 H70" marker-end="url(#xortree-arrow)" data-to="xortree-b2"/>
  <rect class="xortree-box" id="xortree-b1" x="70" y="36" width="54" height="28" rx="4"/>
  <text class="fig-text" x="97" y="54" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b2" x="70" y="96" width="54" height="28" rx="4"/>
  <text class="fig-text" x="97" y="114" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b3" x="176" y="66" width="54" height="28" rx="4"/>
  <text class="fig-text" x="203" y="84" text-anchor="middle">XOR</text>
  <path class="fig-line" d="M124 50 H150 V73 H176" marker-end="url(#xortree-arrow)" data-to="xortree-b3"/>
  <path class="fig-line" d="M124 110 H150 V87 H176" marker-end="url(#xortree-arrow)" data-to="xortree-b3"/>
  <path class="fig-line" d="M230 80 H266" marker-end="url(#xortree-arrow)"/>
  <text class="fig-text" x="276" y="84" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="97" y="146" text-anchor="middle">layers 1, 2</text>
  <text class="fig-note" x="203" y="146" text-anchor="middle">layers 3, 4</text>
  <text class="fig-text" x="8" y="184">one after another: 6 layers</text>
  <text class="fig-note" x="16" y="214" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="16" y="238" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M26 210 H46" marker-end="url(#xortree-arrow)" data-to="xortree-b4"/>
  <path class="fig-line" d="M26 234 H46" marker-end="url(#xortree-arrow)" data-to="xortree-b4"/>
  <rect class="xortree-box" id="xortree-b4" x="46" y="208" width="54" height="28" rx="4"/>
  <text class="fig-text" x="73" y="226" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b5" x="126" y="208" width="54" height="28" rx="4"/>
  <text class="fig-text" x="153" y="226" text-anchor="middle">XOR</text>
  <rect class="xortree-box" id="xortree-b6" x="206" y="208" width="54" height="28" rx="4"/>
  <text class="fig-text" x="233" y="226" text-anchor="middle">XOR</text>
  <path class="fig-line" d="M100 222 H126" marker-end="url(#xortree-arrow)" data-to="xortree-b5"/>
  <path class="fig-line" d="M180 222 H206" marker-end="url(#xortree-arrow)" data-to="xortree-b6"/>
  <path class="fig-line" d="M260 222 H276" marker-end="url(#xortree-arrow)"/>
  <text class="fig-text" x="285" y="226" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="153" y="272" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M153 258 V236" marker-end="url(#xortree-arrow)" data-to="xortree-b5"/>
  <text class="fig-note" x="233" y="272" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <path class="fig-line" d="M233 258 V236" marker-end="url(#xortree-arrow)" data-to="xortree-b6"/>
  <text class="fig-note" x="73" y="290" text-anchor="middle">1, 2</text>
  <text class="fig-note" x="153" y="290" text-anchor="middle">3, 4</text>
  <text class="fig-note" x="233" y="290" text-anchor="middle">5, 6</text>
</svg>
```
