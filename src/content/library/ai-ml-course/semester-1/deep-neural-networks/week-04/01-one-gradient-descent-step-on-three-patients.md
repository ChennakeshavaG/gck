---
title: "One step of gradient descent on three patients"
date: 2026-11-22
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "One gradient descent step on two medical features, checking the cost before and after, and seeing what happens when inputs are not scaled."
---

In the [matrix-form post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), we saw that one gradient descent step is two matrix products. We worked it there on three houses with one feature and small numbers. Here we do the same step on patient data with two features, one around 30 and the other around 90, and then check whether the cost actually went down. It does not, and the reason is worth seeing.

A library that trains a model by gradient descent repeats this kind of arithmetic many times per training run. scikit-learn's `LinearRegression` skips it entirely: it solves for the best weights directly, with no steps at all ([closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The same problem is worked number by number, with longer walks at several learning rates and a demo, in the [Machine Learning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/).

## The three patients

Three patients have four measurements each: systolic pressure (SP), BMI, diastolic pressure (DP), and waist. Both pressures are in mm Hg. The target $y$ is the relative risk of coronary heart disease. We are told that the risk depends linearly on BMI and DP only. SP and waist are not used.

| Patient | BMI ($x_1$) | DP ($x_2$) | Risk $y$ |
|---|---|---|---|
| 1 | 35 | 80 | 1.81 |
| 2 | 25 | 80 | 1.22 |
| 3 | 30 | 100 | 1.71 |

```figure
patients
Three patients with four measurements each. BMI and diastolic pressure are highlighted as the two features. Systolic pressure and waist are greyed out.
```

## The model

This is a [linear neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) (identity activation, $f(z) = z$) with $d = 2$ features:

$$
\hat{y} = w_0 + w_1 \cdot \text{BMI}
  + w_2 \cdot \text{DP}
$$

$\hat{y}$ is the predicted risk. $w_1$ and $w_2$ are the weights on BMI and DP. $w_0$ is the bias, the weight on the constant input $x_0 = 1$ that every row carries. The activation is the identity, so the weighted sum goes out unchanged.

If you assigned $w_1$ to DP instead of BMI, only the labels would change. Here $w_1$ is always the BMI weight.

```figure
neuron
A single neuron with three inputs: the constant 1, BMI, and diastolic pressure. Each connection carries its starting weight. The neuron adds the products and passes the sum through f(z) = z.
```

The starting weights are $w_0 = 5$, $w_1 = -0.03$, $w_2 = -0.03$, and the learning rate is $\eta = 0.02$. (Problems of this kind often write the learning rate as $\alpha$ instead of $\eta$. Same thing.)

With two features the model is a plane hovering above a floor of BMI and DP ([planes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). Training tilts and lifts it towards the three target values.

## The cost and its gradient

We have $N = 3$ rows (some books write $m$ for the number of rows). The cost $J$ is half the mean squared error. The half is there to cancel the 2 that comes from squaring, which keeps the gradient clean ([the loss bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)):

$$
J = \frac{1}{2N}
  \sum_{i=1}^{N}
  (\hat{y}_i - y_i)^2
$$

The slope of $J$ with respect to one weight is the average, over all rows, of the error times that weight's input. For the bias, the input is always 1 ([the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/)).

Write all three patients as the [design matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) $X$, with a column of ones in front, so $X$ is $3 \times 3$ here. Put the three weights in a column vector $w$, bias first. The gradient, the column of all three slopes, is:

$$
\nabla J = \frac{1}{N}
  X^T (Xw - y)
$$

$X^T$ is $X$ with its rows and columns swapped. The error here is $\hat{y} - y = Xw - y$, prediction minus target. The [chain-rule post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) started from $e = y - \hat{y}$, its negative, and the matrix-form post wrote $-X^T e / N$. The minus sign moves into the error; the resulting vector is the same.

The update rule adjusts every weight against its own slope, all at once:

$$
w \leftarrow w - \eta \, \nabla J
$$

## Forward: predictions and errors

Multiply $X$ by $w$ to get the three predictions. For patient 1:

$$
\begin{aligned}
\hat{y}_1 &= 5 - 0.03 \times 35 \\
  &\quad - 0.03 \times 80 \\
  &= 5 - 1.05 - 2.40 \\
  &= 1.55
\end{aligned}
$$

The three predictions are 1.55, 1.85, and 1.10. Subtract the true values to get the errors: $-0.26$, $0.63$, $-0.61$. Patients 1 and 3 are predicted too low; patient 2 too high.

```figure
forward
The matrix product X times w gives the predictions. Patient 1's row is highlighted: 5 minus 1.05 minus 2.40 equals 1.55. Below, predictions minus true values give the three errors.
```

## Backward: from errors to new weights

Each row of $X^T$ belongs to one weight: the first row is all ones (for the bias), the second is the BMI values, and the third is the DP values. Multiplying a row by the error column gives that weight's total of error-times-input.

Take the DP row as an example:

$$
\begin{aligned}
&80 \times (-0.26) \\
&+ 80 \times 0.63 \\
&+ 100 \times (-0.61) \\
&= -20.8 + 50.4 - 61.0 \\
&= -31.4
\end{aligned}
$$

Each sum is divided by $N = 3$ to get the slope, then multiplied by $\eta = 0.02$ to get the step. The new weight is the old weight minus the step. For $w_2$: $-0.03 - (-0.2093) = 0.1793$.

All three slopes are negative, so all three weights go up.

```figure
backward
X transpose times the errors gives the sums. The diastolic row is highlighted. Below, a table shows each weight's old value, slope, step, and new value.
```

## Epochs

One update that reads every row is one step of batch gradient descent. It is also one [epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/), one complete pass over the data. Ten repetitions of this, each starting from the newest weights, would be ten epochs.

## Did the cost go down?

The arithmetic gives us new weights. It does not tell us whether the plane fits the data any better. Before reading on: do you expect the cost to fall?

The cost before the step uses the errors we already computed. Add their squares, then divide by $2N$:

$$
\begin{aligned}
&(-0.26)^2 + 0.63^2 + (-0.61)^2 \\
&\quad = 0.8366 \\
J &= \frac{0.8366}{2 \times 3} = 0.1394
\end{aligned}
$$

After the step, the new weights give predictions of 21.02, 20.54, and 24.36. The true values are still 1.81, 1.22, and 1.71. The errors are now 19.21, 19.32, and 22.65. The cost: 209.2.

The cost went from 0.14 to 209. The step flew past the lowest point of the cost surface and landed much higher on the other side. A second step at the same rate brings the cost to about 5.96 million. Training [diverges](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

A sign that the learning rate is too large: the cost of batch descent rises after a step. (This assumes you computed the gradient correctly. A wrong sign in the update also makes the cost rise.)

```figure
after
One scale of risk from 0 to 25. In each row the true value (dot) and the before-step prediction (grey ring) sit close together near 1 to 2. The after-step prediction (accent ring) is around 21 to 24. Each jump is split into a short BMI part and a long diastolic part.
```

## Why the step explodes

DP values are 80 to 100. Each error is multiplied by DP to form the slope for $w_2$, so here that slope is the largest of the three in size. Each prediction then multiplies the change in $w_2$ (which is 0.2093) by DP again. That alone raises the predictions by 16.7, 16.7, and 20.9. All true values are below 2.

The BMI weight adds another 1.9 to 2.7. The bias adds 0.0016.

Large inputs count twice: once when they amplify the slope, and once when the changed weight is multiplied back by the same large input in the next prediction.

## Two fixes

The forward and backward arithmetic is exactly the same in both cases. Only the numbers going in change.

**A smaller learning rate.** From these starting weights on these three rows, the cost falls at every step only for $\eta$ below about 0.000235. Progress is then very slow. At $\eta = 0.0001$: cost 0.1394, then 0.1323 after 1 step, 0.1315 after 100 steps. The [Machine Learning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) shows walks at several rates on the same data.

**Scaled features.** Bring BMI and DP to a common scale before training, for example by [standardizing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) each column to mean 0 and standard deviation 1 ([also covered here](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/)). Then neither feature dominates the slopes because of its units, and a much larger rate is safe.

A check on these patients: both columns standardized, starting from the same plane, $\eta = 0.5$. The cost drops from 0.1394 to 0.0349 in one step, a quarter of what it was. The upper limit on the rate for these scaled columns is about 2, against 0.000235 for the raw ones. A larger rate is safe, but not any rate.

## What comes next

A classifier with a sigmoid output and binary cross-entropy loss is trained by the same update: the slope has the same form, error times input. The model and the loss function differ. The [later post on binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) derives the slope; a [later post on stochastic gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) walks through a classifier's steps with numbers, covering batch, stochastic, and mini-batch variants.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $N$, $d$ | "capital N", "d": number of rows (3), number of features (2) |
| $X$ | "X": the design matrix, one row per patient, a 1 in front |
| $X^T$ | "X transpose": rows and columns swapped |
| $y$, $\hat{y}$ | "y", "y hat": true risk, predicted risk |
| $w_0$, $w_1$, $w_2$ | "w zero", "w one", "w two": bias, BMI weight, DP weight |
| $J$ | "J": the cost, half the mean squared error |
| $\nabla J$ | "nabla J": the gradient, one slope per weight |
| $\eta$ | "eta": the learning rate, also written $\alpha$ |

## What to remember

- One batch step, forward then backward: predictions $\hat{y} = Xw$, errors $\hat{y} - y$, slopes $X^T(\hat{y} - y)$ divided by $N$, then $w \leftarrow w - \eta \,\nabla J$. The bias input is always 1.
- One update over all rows is one epoch of batch gradient descent.
- Compute the cost before and after a step. Here it went from 0.14 to 209: a rate of 0.02 is far too large for unscaled inputs of 80 to 100.
- Fix: use a much smaller rate, or scale the features first.

## Test yourself

1. Both features divided by 100: BMI becomes 0.35, 0.25, 0.30 and DP becomes 0.80, 0.80, 1.00. Which starting weights give the same three predictions as before? From those weights, take one step with $\eta = 0.02$. Does the cost fall?

2. Same model, 1,000 patients. What are the sizes of $X$, $w$, and $X^T(\hat{y} - y)$? What are the sums divided by?

3. The update on the three patients repeated ten times: how many epochs, and how many weight updates? If instead the weights were updated after each patient, how many updates in one epoch?

4. Draw the neuron from memory: inputs, starting weights, what it does with the sum. Mark the bias and the input it multiplies.

5. After the step every prediction is about 20 too high. Without working out the numbers: what is the sign of each slope in the second step, and which way does each weight move?

> **Answers.**
>
> 1. $w = (5,\; -3,\; -3)$. Each feature is 100 times smaller, so its weight must be 100 times larger to give the same product. The errors are unchanged, so the cost before the step is still 0.1394. The sums are $-0.24$, $-0.1165$, $-0.314$. The slopes are $-0.08$, $-0.03883$, $-0.10467$. New weights: 5.0016, $-2.99922$, $-2.99791$. Predictions: 1.5535, 1.8535, 1.1039. Cost: 0.13906. It falls. The same rate that blew up on the raw features is safe here, though progress is slow.
>
> 2. $X$ is $1000 \times 3$, $w$ is $3 \times 1$, $X^T(\hat{y} - y)$ is $3 \times 1$ (one sum per weight). Divided by $N = 1000$.
>
> 3. Ten epochs, ten updates. Batch descent updates once per pass. With per-patient updates: three updates per epoch. That is [stochastic gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).
>
> 4. Inputs: 1, BMI, DP. Weights: $w_0 = 5$, $w_1 = -0.03$, $w_2 = -0.03$. The neuron adds the three products and passes the sum on unchanged (identity activation), so $\hat{y}$ is the sum. The bias is $w_0 = 5$, and it multiplies the constant input 1.
>
> 5. All three errors are positive (predictions too high). All inputs are positive (the constant 1, BMI, and DP). So every product of error times input is positive, every slope is positive, and every weight goes down. The errors are far larger than at the start (about 20 against about 0.6), so the step back is far longer than the first step, overshooting past the lowest point again. The new weights would be approximately 4.594, $-12.18$, $-35.47$, giving predictions around $-3{,}100$ to $-3{,}900$.

## Figures

```html figure=patients
<svg viewBox="0 0 300 140" role="img" aria-label="A table of three patients. Columns: systolic pressure, BMI, diastolic pressure, waist, and risk y. Patient 1: 140, 35, 80, 100, 1.81. Patient 2: 120, 25, 80, 80, 1.22. Patient 3: 130, 30, 100, 60, 1.71. The BMI and diastolic columns are highlighted and named x1 and x2. Systolic and waist are greyed and marked not used.">
  <style>.patients-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="patients-hi" x="106" y="24" width="84" height="84" rx="4"/>
  <text class="fig-note" x="30" y="40" text-anchor="middle">patient</text>
  <text class="fig-note" x="82" y="40" text-anchor="middle">SP</text>
  <text class="fig-text" x="170" y="40" text-anchor="middle">DP</text>
  <text class="fig-text" x="126" y="40" text-anchor="middle">BMI</text>
  <text class="fig-note" x="216" y="40" text-anchor="middle">waist</text>
  <text class="fig-text" x="266" y="40" text-anchor="middle">risk y</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="30" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="82" y="66" text-anchor="middle">140</text>
  <text class="fig-text" x="170" y="66" text-anchor="middle">80</text>
  <text class="fig-text" x="126" y="66" text-anchor="middle">35</text>
  <text class="fig-note" x="216" y="66" text-anchor="middle">100</text>
  <text class="fig-text" x="266" y="66" text-anchor="middle">1.81</text>
  <text class="fig-note" x="30" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="82" y="84" text-anchor="middle">120</text>
  <text class="fig-text" x="170" y="84" text-anchor="middle">80</text>
  <text class="fig-text" x="126" y="84" text-anchor="middle">25</text>
  <text class="fig-note" x="216" y="84" text-anchor="middle">80</text>
  <text class="fig-text" x="266" y="84" text-anchor="middle">1.22</text>
  <text class="fig-note" x="30" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="82" y="102" text-anchor="middle">130</text>
  <text class="fig-text" x="170" y="102" text-anchor="middle">100</text>
  <text class="fig-text" x="126" y="102" text-anchor="middle">30</text>
  <text class="fig-note" x="216" y="102" text-anchor="middle">60</text>
  <text class="fig-text" x="266" y="102" text-anchor="middle">1.71</text>
  <text class="fig-note" x="82" y="128" text-anchor="middle">not used</text>
  <text class="fig-text" x="170" y="128" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="126" y="128" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="216" y="128" text-anchor="middle">not used</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 204" role="img" aria-label="One neuron drawn left to right. Three input nodes: the constant 1, x1 which is BMI, and x2 which is DP. Each joins the neuron by a connection carrying its starting weight: w0 = 5, w1 = −0.03, w2 = −0.03. The neuron, highlighted, adds the products and applies f(z) = z. Its output is y-hat. An arrow under the drawing points forward.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-sig { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M60.1 32.8 L185.8 82.4 M61 92 L184 92 M60.1 151.2 L185.8 101.6 M236 92 L258 92"/>
  <circle class="neuron-node" cx="48" cy="28" r="13"/>
  <circle class="neuron-node" cx="48" cy="92" r="13"/>
  <circle class="neuron-node" cx="48" cy="156" r="13"/>
  <text class="fig-note" x="48" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="96" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="46" y="160" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="30" y="96" text-anchor="end">BMI</text>
  <text class="fig-note" x="30" y="160" text-anchor="end">DP</text>
  <text class="fig-text" x="112" y="34" text-anchor="middle">w<tspan dy="3">0</tspan><tspan dy="-3"> = 5</tspan></text>
  <text class="fig-text" x="122" y="84" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"> = −0.03</tspan></text>
  <text class="fig-text" x="112" y="158" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"> = −0.03</tspan></text>
  <circle class="neuron-n" cx="210" cy="92" r="26"/>
  <path class="neuron-wire" d="M210 66 V118"/>
  <path class="neuron-sig" d="M202 85 H192 L198 92 L192 99 H202"/>
  <text class="fig-text" x="222" y="96" text-anchor="middle">f</text>
  <text class="fig-note" x="210" y="136" text-anchor="middle">f(z) = z</text>
  <text class="fig-text" x="264" y="96">ŷ</text>
  <path class="fig-line" d="M48 180 H264" marker-end="url(#neuron-arrow)"/>
  <text class="fig-note" x="156" y="198" text-anchor="middle">forward</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 224" role="img" aria-label="Top: X times w equals y-hat. X has rows 1 35 80, 1 25 80, 1 30 100. w is 5, −0.03, −0.03. y-hat is 1.55, 1.85, 1.10. Row 1 and the first prediction are highlighted: 5 − 1.05 − 2.40 = 1.55. Bottom: y-hat minus y equals the errors: 1.55 − 1.81 = −0.26, 1.85 − 1.22 = 0.63, 1.10 − 1.71 = −0.61.">
  <style>.forward-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="58" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="146" y="16" text-anchor="middle">w</text>
  <text class="fig-text" x="214" y="16" text-anchor="middle">ŷ</text>
  <rect class="forward-hi" x="18" y="31" width="84" height="18" rx="3"/>
  <rect class="forward-hi" x="198" y="31" width="32" height="18" rx="3"/>
  <path class="fig-line" d="M18 26 H14 V90 H18 M102 26 H106 V90 H102"/>
  <path class="fig-line" d="M128 26 H124 V90 H128 M164 26 H168 V90 H164"/>
  <path class="fig-line" d="M198 26 H194 V90 H198 M230 26 H234 V90 H230"/>
  <text class="fig-text" x="30" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="44" text-anchor="middle">35</text>
  <text class="fig-text" x="88" y="44" text-anchor="middle">80</text>
  <text class="fig-note" x="30" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="62" text-anchor="middle">25</text>
  <text class="fig-note" x="88" y="62" text-anchor="middle">80</text>
  <text class="fig-note" x="30" y="80" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="80" text-anchor="middle">30</text>
  <text class="fig-note" x="88" y="80" text-anchor="middle">100</text>
  <text class="fig-text" x="146" y="44" text-anchor="middle">5</text>
  <text class="fig-text" x="146" y="62" text-anchor="middle">−0.03</text>
  <text class="fig-text" x="146" y="80" text-anchor="middle">−0.03</text>
  <text class="fig-note" x="115" y="62" text-anchor="middle">×</text>
  <text class="fig-note" x="181" y="62" text-anchor="middle">=</text>
  <text class="fig-text" x="214" y="44" text-anchor="middle">1.55</text>
  <text class="fig-note" x="214" y="62" text-anchor="middle">1.85</text>
  <text class="fig-note" x="214" y="80" text-anchor="middle">1.10</text>
  <text class="fig-text" x="150" y="112" text-anchor="middle">5 − 1.05 − 2.40 = 1.55</text>
  <text class="fig-text" x="60" y="144" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="130" y="144" text-anchor="middle">y</text>
  <text class="fig-text" x="214" y="144" text-anchor="middle">error ŷ − y</text>
  <path class="fig-line" d="M46 154 H42 V218 H46 M74 154 H78 V218 H74"/>
  <path class="fig-line" d="M116 154 H112 V218 H116 M144 154 H148 V218 H144"/>
  <path class="fig-line" d="M196 154 H192 V218 H196 M232 154 H236 V218 H232"/>
  <text class="fig-note" x="60" y="172" text-anchor="middle">1.55</text>
  <text class="fig-note" x="60" y="190" text-anchor="middle">1.85</text>
  <text class="fig-note" x="60" y="208" text-anchor="middle">1.10</text>
  <text class="fig-note" x="95" y="190" text-anchor="middle">−</text>
  <text class="fig-note" x="130" y="172" text-anchor="middle">1.81</text>
  <text class="fig-note" x="130" y="190" text-anchor="middle">1.22</text>
  <text class="fig-note" x="130" y="208" text-anchor="middle">1.71</text>
  <text class="fig-note" x="170" y="190" text-anchor="middle">=</text>
  <text class="fig-text" x="214" y="172" text-anchor="middle">−0.26</text>
  <text class="fig-text" x="214" y="190" text-anchor="middle">0.63</text>
  <text class="fig-text" x="214" y="208" text-anchor="middle">−0.61</text>
  <text class="fig-note" x="244" y="172">low</text>
  <text class="fig-note" x="244" y="190">high</text>
  <text class="fig-note" x="244" y="208">low</text>
</svg>
```

```html figure=backward
<svg viewBox="0 0 300 248" role="img" aria-label="Top: X transpose times the errors equals the sums. X transpose has rows 1 1 1, 35 25 30, 80 80 100. The errors are −0.26, 0.63, −0.61. The sums are −0.24, −11.65, −31.40. The DP row is highlighted: −20.8 + 50.4 − 61.0 = −31.4. Bottom: a table with one row per weight. w0: old 5, slope −0.08, step −0.0016, new 5.0016. w1: old −0.03, slope −3.883, step −0.0777, new 0.0477. w2: old −0.03, slope −10.467, step −0.2093, new 0.1793. The new column is highlighted.">
  <style>.backward-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="56" y="16" text-anchor="middle">X<tspan dy="-5">T</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="142" y="16" text-anchor="middle">error</text>
  <text class="fig-text" x="222" y="16" text-anchor="middle">sums</text>
  <rect class="backward-hi" x="16" y="67" width="86" height="18" rx="3"/>
  <rect class="backward-hi" x="198" y="67" width="48" height="18" rx="3"/>
  <path class="fig-line" d="M16 26 H12 V90 H16 M102 26 H106 V90 H102"/>
  <path class="fig-line" d="M124 26 H120 V90 H124 M160 26 H164 V90 H160"/>
  <path class="fig-line" d="M198 26 H194 V90 H198 M246 26 H250 V90 H246"/>
  <text class="fig-note" x="28" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="28" y="62" text-anchor="middle">35</text>
  <text class="fig-note" x="56" y="62" text-anchor="middle">25</text>
  <text class="fig-note" x="86" y="62" text-anchor="middle">30</text>
  <text class="fig-text" x="28" y="80" text-anchor="middle">80</text>
  <text class="fig-text" x="56" y="80" text-anchor="middle">80</text>
  <text class="fig-text" x="86" y="80" text-anchor="middle">100</text>
  <text class="fig-note" x="113" y="62" text-anchor="middle">×</text>
  <text class="fig-note" x="142" y="44" text-anchor="middle">−0.26</text>
  <text class="fig-note" x="142" y="62" text-anchor="middle">0.63</text>
  <text class="fig-note" x="142" y="80" text-anchor="middle">−0.61</text>
  <text class="fig-note" x="179" y="62" text-anchor="middle">=</text>
  <text class="fig-note" x="222" y="44" text-anchor="middle">−0.24</text>
  <text class="fig-note" x="222" y="62" text-anchor="middle">−11.65</text>
  <text class="fig-text" x="222" y="80" text-anchor="middle">−31.40</text>
  <text class="fig-text" x="150" y="112" text-anchor="middle">−20.8 + 50.4 − 61.0 = −31.4</text>
  <text class="fig-note" x="52" y="150" text-anchor="middle">old w</text>
  <text class="fig-note" x="118" y="150" text-anchor="middle">sum ÷ 3</text>
  <text class="fig-note" x="186" y="150" text-anchor="middle">× 0.02</text>
  <text class="fig-text" x="258" y="150" text-anchor="middle">new w</text>
  <path class="fig-line" d="M8 158 H292"/>
  <rect class="backward-hi" x="230" y="162" width="56" height="54" rx="3"/>
  <text class="fig-note" x="8" y="176">w<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="194">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="212">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="52" y="176" text-anchor="middle">5</text>
  <text class="fig-note" x="52" y="194" text-anchor="middle">−0.03</text>
  <text class="fig-note" x="52" y="212" text-anchor="middle">−0.03</text>
  <text class="fig-note" x="118" y="176" text-anchor="middle">−0.08</text>
  <text class="fig-note" x="118" y="194" text-anchor="middle">−3.883</text>
  <text class="fig-note" x="118" y="212" text-anchor="middle">−10.467</text>
  <text class="fig-note" x="186" y="176" text-anchor="middle">−0.0016</text>
  <text class="fig-note" x="186" y="194" text-anchor="middle">−0.0777</text>
  <text class="fig-note" x="186" y="212" text-anchor="middle">−0.2093</text>
  <text class="fig-text" x="258" y="176" text-anchor="middle">5.0016</text>
  <text class="fig-text" x="258" y="194" text-anchor="middle">0.0477</text>
  <text class="fig-text" x="258" y="212" text-anchor="middle">0.1793</text>
  <text class="fig-note" x="150" y="240" text-anchor="middle">new w = old w − 0.02 × slope</text>
</svg>
```

```html figure=after
<svg viewBox="0 0 300 200" role="img" aria-label="Three rows, one per patient, on one scale of risk from 0 to 25. In each row the true value, a dot, and the prediction before the step, a grey ring, sit together near 1.2 to 1.9. The prediction after the step, an accent ring, is at 21.02 for patient 1, 20.54 for patient 2 and 24.36 for patient 3. In row 1 the jump is split into a short BMI part, about 2.7, and a long diastolic part, about 16.7, highlighted.">
  <style>.after-row { stroke: var(--line); stroke-width: 1; } .after-true { fill: var(--fg); } .after-old { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .after-new { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .after-bmi { fill: none; stroke: var(--muted); stroke-width: 1.5; } .after-dp { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="36">patient</text>
  <text class="fig-text" x="62" y="36">true and before</text>
  <text class="fig-text" x="248" y="36" text-anchor="middle">after</text>
  <path class="after-row" d="M56 52 H284 M56 92 H284 M56 132 H284"/>
  <text class="fig-note" x="28" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="28" y="96" text-anchor="middle">2</text>
  <text class="fig-note" x="28" y="136" text-anchor="middle">3</text>
  <path class="after-bmi" d="M70.1 52 H94.9 M70.1 47 V57 M94.9 47 V57"/>
  <path class="after-dp" d="M94.9 52 H247.7 M247.7 47 V57"/>
  <path class="after-bmi" d="M72.9 92 H90.6 M90.6 87 V97"/>
  <path class="after-dp" d="M90.6 92 H243.3 M243.3 87 V97"/>
  <path class="after-bmi" d="M66.0 132 H87.3 M87.3 127 V137"/>
  <path class="after-dp" d="M87.3 132 H278.2 M278.2 127 V137"/>
  <text class="fig-note" x="82" y="72" text-anchor="middle">BMI</text>
  <text class="fig-text" x="171" y="72" text-anchor="middle">diastolic</text>
  <circle class="after-old" cx="70.1" cy="52" r="4.5"/>
  <circle class="after-true" cx="72.5" cy="52" r="2.5"/>
  <circle class="after-new" cx="247.7" cy="52" r="4.5"/>
  <circle class="after-old" cx="72.9" cy="92" r="4.5"/>
  <circle class="after-true" cx="67.1" cy="92" r="2.5"/>
  <circle class="after-new" cx="243.3" cy="92" r="4.5"/>
  <circle class="after-old" cx="66.0" cy="132" r="4.5"/>
  <circle class="after-true" cx="71.6" cy="132" r="2.5"/>
  <circle class="after-new" cx="278.2" cy="132" r="4.5"/>
  <path class="fig-line" d="M56 156 H284 M56 156 V160 M101.6 156 V160 M147.2 156 V160 M192.8 156 V160 M238.4 156 V160 M284 156 V160"/>
  <text class="fig-note" x="56" y="174" text-anchor="middle">0</text>
  <text class="fig-note" x="101.6" y="174" text-anchor="middle">5</text>
  <text class="fig-note" x="147.2" y="174" text-anchor="middle">10</text>
  <text class="fig-note" x="192.8" y="174" text-anchor="middle">15</text>
  <text class="fig-note" x="238.4" y="174" text-anchor="middle">20</text>
  <text class="fig-note" x="284" y="174" text-anchor="middle">25</text>
  <text class="fig-note" x="170" y="192" text-anchor="middle">relative risk</text>
</svg>
```
