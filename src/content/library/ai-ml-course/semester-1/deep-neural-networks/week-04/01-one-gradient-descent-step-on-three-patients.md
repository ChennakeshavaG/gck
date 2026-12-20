---
title: "[Draft] One step of gradient descent on three patients"
date: 2026-11-22
description: "One batch gradient descent step for a linear neuron with two features, written as two matrix products and then checked by its cost, which shows why unscaled features need care."
---

Week 3 wrote a gradient descent step as two matrix products and worked it on three houses; its first step by hand had one row, so the division by the number of rows did not show until [More than one row: where 1/N comes from](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/#more-than-one-row-where-1n-comes-from). Here the same step runs on a real problem: three patients and two measured features, one of them around 30 and the other around 90. The step is drawn as the two products, and then the cost is checked before and after, which shows what goes wrong when features are not scaled. A library that trains by gradient descent runs this arithmetic many times over. (scikit-learn's `LinearRegression` uses the closed form instead: [The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/).)

The Machine Learning subject works the same problem number by number, with three longer walks and a demo, in [One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/).

## The problem

```figure
patients
Three patients. The target y is the relative risk of coronary heart disease. Only BMI and diastolic pressure are used; systolic pressure and waist size stay in the table but not in the model.
```

The task is to predict the relative risk of coronary heart disease. The risk is taken to depend linearly on two of the four measurements only: BMI and diastolic pressure (in mm Hg).

## The model as one neuron

```figure
neuron
The model as one neuron with three inputs: the constant 1, BMI and diastolic pressure. Each connection carries its starting weight. The neuron adds the products and passes the sum on unchanged.
```

This is the linear neuron of [One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), with two features:

$$
\hat{y} = w_0 + w_1 \cdot \text{BMI} + w_2 \cdot \text{DP}
$$

Here $\hat{y}$ is the predicted risk, DP is diastolic pressure, $w_1$ and $w_2$ are the weights of the two features, and $w_0$ is the bias, the weight on the input $x_0$, which is 1 in every row. Putting the features the other way round ($w_1$ for DP) changes only the names; here $w_1$ is always the BMI weight.

Training needs a starting point and a step size. The bias starts at $w_0 = 5$, both feature weights at $-0.03$, and the learning rate is $\alpha = 0.02$ (the same thing as the $\eta$ of week 3: [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)).

With two features the model is a plane over the floor of BMI and DP ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)), and training tilts and lifts it towards the three patients.

## The cost and its gradient

The cost $J$ is half the mean squared error over the $m = 3$ rows ($m$ is the problem's name for the number of rows, the $N$ of the other posts), and the half cancels the 2 that the square brings down ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)). By the chain rule, the slope of each weight is the average over the rows of error times that weight's input, with input 1 for the bias ([Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/)). With the design matrix $X$ (one row per patient, a 1 in front) and the column of weights $w$, the three slopes are one product, the gradient $\nabla J$, the column of all three slopes ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/)):

$$
\nabla J = \frac{1}{m} X^T (Xw - y)
$$

Here the error is $\hat{y} - y = Xw - y$, as the problem writes it; week 3's $e = y - \hat{y}$ is its negative, so the minus sign that week 3 keeps in front of the gradient, $-X^T e / m$, moves into the error here, and the vector is the same ([The same rule with the error the other way round](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/#the-same-rule-with-the-error-the-other-way-round)). Each weight then moves against its slope: $w \leftarrow w - \alpha \nabla J$.

## The step, drawn

The first half of the step runs forward: every prediction, then every error, all from the starting weights.

```figure
forward
Forward. X times w gives the three predictions; patient 1's row gives 5 − 1.05 − 2.40 = 1.55. Subtracting the true values gives the errors: patients 1 and 3 are predicted too low, patient 2 too high.
```

The second half runs backward, from the errors to new weights. Each row of $X^T$ belongs to one weight, so it gives that weight's sum of error times input.

```figure
backward
Backward. X transpose times the errors gives one sum per weight. Divided by 3 they are the slopes; times 0.02 they are the steps; old minus step is the new weight, highlighted.
```

One update that reads every row is one epoch of batch gradient descent, one pass over the data ([The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/#epochs-one-pass-over-the-data)). Repeating it ten times, each time from the newest weights, is ten epochs.

## The check: the cost after the step

The arithmetic says how the weights moved, and nothing about whether the plane now fits better. Before reading on, decide whether the cost went down. The cost before the step comes from the three errors:

$$
J = \frac{(-0.26)^2 + 0.63^2 + (-0.61)^2}{2 \times 3} = \frac{0.8366}{6} = 0.1394
$$

With the new weights the predictions are 21.02, 20.54 and 24.36, against true values between 1.2 and 1.8, and the cost is 209.2.

```figure
after
Each patient on one scale of risk. Before the step each prediction (grey ring) sits next to the true value (dot). After it, each prediction (accent ring) is about 20 too high. Most of the jump comes from the diastolic weight.
```

The step went far past the lowest point of the cost and landed much higher on the other side. A step that raises the cost is the first sign that training diverges ([The learning rate sets the size of each step](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/#the-learning-rate-sets-the-size-of-each-step)), and here a second step takes the cost to about 6 million.

The reason is the size of the inputs. Each error is multiplied by DP, 80 to 100, so the slope of $w_2$ is the largest, and every prediction then multiplies the change in $w_2$ by DP again. That alone raises each prediction by 16.7 to 20.9, while the true values are all below 2.

There are two fixes, and the arithmetic of the step stays the same in both:

- **A smaller learning rate.** On these three rows the cost falls at every step only when $\alpha$ is below about 0.000235, and progress at such a rate is very slow. The Machine Learning post walks both rates step by step in [The next steps](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/#the-next-steps).
- **Scaled features.** Bring BMI and DP to a common scale before training, for example by standardizing each column to mean 0 and standard deviation 1 ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/)). Then no input dominates the slopes, and a much larger rate is safe.

A classifier is trained by the same update, with a slope of the same form; only the model and the loss differ ([Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), worked with numbers in [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)).

## What to remember

- One batch step is forward then backward: $\hat{y} = Xw$, errors $\hat{y} - y$, slopes $X^T(\hat{y} - y)$ divided by $m$, then $w \leftarrow w - \alpha$ times the slopes. For the bias the input is 1.
- One update over all rows is one epoch of batch gradient descent.
- Compute the cost before and after a step. Here it rose from 0.14 to 209: the rate is too large for unscaled inputs of size 80 to 100.
- The fix is a much smaller rate, or scaled features.

## Test yourself

1. Divide both features by 100, so BMI is 0.35, 0.25, 0.30 and DP is 0.80, 0.80, 1.00. Which starting weights give the same three predictions as before? From them, do one step with $\alpha = 0.02$, and say whether the cost falls.
2. The same model is trained on 1,000 patients. Give the sizes of $X$, $w$ and $X^T(\hat{y} - y)$, and say what number the sums are divided by.
3. The update above is repeated ten times. How many epochs is that, and how many updates? If the weights were instead updated after each patient, how many updates would one epoch hold?
4. Draw the neuron of this problem from memory: its inputs, its starting weights, and what it does with the sum. Mark which weight is the bias and what input it multiplies.

> **Answers.**
>
> 1. $w = (5, -3, -3)$: each feature is 100 times smaller, so its weight must be 100 times larger. The errors are unchanged, so the sums are $-0.24$, $-0.1165$ and $-0.314$, the slopes $-0.08$, $-0.03883$ and $-0.10467$, and the new weights $5.0016$, $-2.99922$ and $-2.99791$. The predictions become 1.5535, 1.8535 and 1.1039, and the cost falls from 0.13943 to 0.13906. The rate that blew up on the raw features is safe here, though progress is slow.
> 2. $X$ is $1000 \times 3$, $w$ is $3 \times 1$, and $X^T(\hat{y} - y)$ is $3 \times 1$, one sum per weight. The sums are divided by $m = 1000$.
> 3. Ten epochs and ten updates: batch descent updates once per pass. Updating after each patient gives three updates per epoch, which is stochastic gradient descent ([Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)).
> 4. Three inputs: 1, BMI and DP, with weights 5, $-0.03$ and $-0.03$. The neuron adds the three products and passes the sum on unchanged (the identity activation), so $\hat{y}$ is the sum. The bias is $w_0 = 5$, and it multiplies the constant input 1.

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
  <text class="fig-note" x="28" y="80" text-anchor="middle">80</text>
  <text class="fig-note" x="56" y="80" text-anchor="middle">80</text>
  <text class="fig-note" x="86" y="80" text-anchor="middle">100</text>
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
