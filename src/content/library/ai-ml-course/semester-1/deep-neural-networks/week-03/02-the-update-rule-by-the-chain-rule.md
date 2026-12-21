---
title: "[Draft] Gradient descent for one neuron, derived with the chain rule"
date: 2026-11-15
description: "The update rule for a linear neuron comes from its loss. The chain rule multiplies three small slopes, from the loss back to the weight, and gradient descent turns the result into one line: add the learning rate times the error times the input."
---

A single neuron for regression predicts a number as $\hat{y} = wx + b$: the input $x$ times a weight $w$, plus a bias $b$ ([One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)). The sum is passed out unchanged: no activation function bends it into a curve ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). Training has to find the $w$ and $b$ that make its predictions close to the targets. Gradient descent does this by changing $w$ and $b$ a little at a time, each time in the direction that lowers the error. The amount and direction of each change come from a derivative of the loss, and that derivative is worked out here, one small step at a time, with the chain rule. The same steps, repeated through more layers, are how every deep network is trained.

## The rule to be explained

The perceptron of week 2 learns with a rule that was not derived from a loss ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)):

$$
w_{\text{new}} = w_{\text{old}} + \eta \, e_i \, x_i, \qquad b_{\text{new}} = b_{\text{old}} + \eta \, e_i
$$

Here $e_i = y_i - \hat{y}_i$ is the error on example $i$ (its target minus its prediction), $x_i$ is that example's input (week 2 wrote $i$ for the feature; with one feature, $i$ here counts examples), and $\eta$ (the Greek letter eta) is the learning rate, a small positive number chosen before training. The bias update has no $x$ because the bias acts as a weight on an input that is always 1 ([week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#the-bias-as-one-more-weight), and [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/#fig-neuron)).

For a positive input, the rule raises the weight when the prediction was too low and lowers it when it was too high. The derivation below starts from a loss instead, finds which change of $w$ lowers that loss fastest, and ends at a formula of the same shape. The neuron here is linear: its output is $wx + b$, with no step after it, and that is what lets a derivative be taken. [Week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#where-the-input-belongs) reached the same gradient in two lines; here each link of the chain is taken on its own, with the half in the loss. With one feature, $x_i$ is simply the input of example $i$; with many features the notation $x_j^{(i)}$ of [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) takes over.

## Three quantities: prediction, error, loss

For one example $i$, three quantities are computed in order:

$$
\hat{y}_i = w x_i + b, \qquad e_i = y_i - \hat{y}_i, \qquad L_i = \tfrac{1}{2} e_i^2
$$

$\hat{y}_i$ is the prediction, $y_i$ the target from the data, $e_i$ the error, target minus prediction ([One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)), and $L_i$ the **loss** for that one example, a single number for how wrong the neuron was on it. The loss depends on the weight only through the error: $L_i = \ell(e_i)$, a function $\ell$ of $e_i$ alone.

The error is squared for two reasons. An error of $-2$ and an error of $+2$ are equally bad, and squaring makes both count as 4, so errors of opposite sign cannot cancel. Squaring also makes the loss a smooth bowl when it is plotted against the weight, which has one lowest point and a slope everywhere ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)). The half is there for convenience: step 1 below brings down a 2, and the half cancels it.

Over $N$ examples the losses are averaged into the cost $J = \frac{1}{2N} \sum_{i} e_i^2$ ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/); [All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) writes it in matrix form). Everything below is for one example, so the index $i$ could be dropped; it is kept to show that each quantity belongs to one row of the data.

## Why the derivative needs a chain

Gradient descent needs $\partial L_i / \partial w$: how fast the loss changes when the weight changes, with everything else held still. It cannot be read off the loss directly, because the formula for $L_i$ has no $w$ in it.

```figure
chain
The forward chain runs down (solid arrows): the weight gives the prediction, the prediction gives the error, the error gives the loss. Only the prediction holds w. The backward pass runs up (dashed arrows), and each link multiplies by its local derivative.
```

$L_i$ holds only $e_i$. $e_i$ holds $y_i$ and $\hat{y}_i$, but still no $w$. Only $\hat{y}_i = w x_i + b$ holds the weight. So the slope has to be passed back link by link: from the loss to the error, from the error to the prediction, and from the prediction to the weight.

The chain rule does exactly this (refreshed in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)): the slope through a chain is the product of the slopes of its links. The slope of one link, the output of one box against its own input with the rest of the chain ignored, is called a **local derivative**. For the weight there are three:

$$
\frac{\partial L_i}{\partial w} = \frac{\partial L_i}{\partial e_i} \cdot \frac{\partial e_i}{\partial \hat{y}_i} \cdot \frac{\partial \hat{y}_i}{\partial w}
$$

Written as fractions, the $\partial e_i$ and $\partial \hat{y}_i$ above and below seem to cancel and leave $\partial L_i / \partial w$. That is only a memory aid, since these are not ordinary fractions, but it is a reliable check that the chain is joined up correctly.

In code the loss is a function calling a function calling a function, `loss(error(predict(w, x, b), y))`. The chain rule takes one factor per call, starting from the outermost. This is the backward pass of week 1 for the smallest possible network. Week 6 runs the same chain through hidden layers, where each layer adds links (worked by hand in week 7).

## Step 1: the loss against the error

The loss is half the square of the error. The derivative of $e^2$ is $2e$, so

$$
\frac{\partial L_i}{\partial e_i} = \frac{\partial}{\partial e_i} \left( \tfrac{1}{2} e_i^2 \right) = \tfrac{1}{2} \cdot 2 e_i = e_i
$$

The 2 brought down by the square cancels the half, which is why the half is in the loss. The result is the error itself: a large error makes the loss climb steeply.

## Step 2: the error against the prediction

The error is defined as $e_i = y_i - \hat{y}_i$, so the first move is to replace $e_i$ by that definition. Then each term is differentiated with respect to $\hat{y}_i$:

$$
\frac{\partial e_i}{\partial \hat{y}_i} = \frac{\partial (y_i - \hat{y}_i)}{\partial \hat{y}_i} = 0 - 1 = -1
$$

The target $y_i$ comes from the data and does not move when the prediction moves. A partial derivative is the slope along one variable with every other variable held fixed, so $y_i$ counts as a constant here and its derivative is 0. The derivative of $-\hat{y}_i$ with respect to $\hat{y}_i$ is $-1$.

```figure
minus-one
With the target fixed at 5, the error is 5 minus the prediction: a straight line falling one unit for each unit the prediction rises. That slope, −1, is the local derivative of step 2.
```

The $-1$ has a plain meaning. When the prediction rises by 1, the error, target minus prediction, falls by 1. The line in the figure reaches zero error where the prediction equals the target.

## Step 3: the prediction against the weight and the bias

The prediction is $\hat{y}_i = w x_i + b$. Differentiating with respect to $w$, the term $w x_i$ gives $x_i$ and the bias, a constant here, gives 0. Differentiating with respect to $b$, the term $w x_i$ gives 0 and $b$ gives 1:

$$
\frac{\partial \hat{y}_i}{\partial w} = x_i, \qquad \frac{\partial \hat{y}_i}{\partial b} = 1
$$

A change in the weight moves the prediction by that change times the input. A change in the bias moves the prediction by exactly that change, because the bias is a weight on an input of 1.

## Multiplying the three

The chain rule multiplies the three local derivatives. For the bias the chain is the same except for its last link:

$$
\begin{aligned}
\frac{\partial L_i}{\partial w} &= e_i \cdot (-1) \cdot x_i = -e_i \, x_i = -(y_i - \hat{y}_i) \, x_i \\
\frac{\partial L_i}{\partial b} &= e_i \cdot (-1) \cdot 1 = -e_i = -(y_i - \hat{y}_i)
\end{aligned}
$$

These two results are the gradient of the loss for one example. Both carry a minus sign, from step 2. When the prediction is too low, $e_i$ is positive, so the slope for $b$ is negative, and for a positive input so is the slope for $w$: raising $b$, or $w$ when the input is positive, would lower the loss.

One example with numbers: $x = 2$, $y = 5$, and a neuron that starts at $w = 1$, $b = 0$.

```figure
pass
Panel 1 runs forward and writes each value on its node. Panel 2 runs backward over the same chain: each node now holds the slope of L with respect to it, found by multiplying the slope on its right by the local derivative on the arrow.
```

Forward, $\hat{y} = 1 \times 2 + 0 = 2$, $e = 5 - 2 = 3$ and $L = \frac{1}{2} \times 3^2 = 4.5$. Backward, the slope of $L$ with respect to itself is 1; times $e = 3$ gives 3 at the error; times $-1$ gives $-3$ at the prediction; times $x = 2$ gives $\partial L / \partial w = -6$, and times 1 gives $\partial L / \partial b = -3$.

A slope can be checked by nudging. If $\partial L / \partial w = -6$, raising $w$ by a small amount should lower the loss by about 6 times that amount. Raise $w$ from 1 to 1.01: then $\hat{y} = 2.02$, $e = 2.98$ and $L = \frac{1}{2} \times 2.98^2 = 4.4402$. The loss fell by 0.0598, close to $6 \times 0.01 = 0.06$. The small difference is there because the loss is a curve, and the slope holds exactly only at $w = 1$. [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/#fig-minus) draws this loss as a curve, with its slope of $-6$ at $w = 1$.

## The update rule

The gradient says how the loss changes; the update rule turns that into a change of the parameters. Training starts from weights and a bias that are random (or zero) and almost certainly do not fit the data. The only way to a better fit is to change them, and the gradient says which way is downhill. Gradient descent moves each parameter a small step against its slope ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)):

$$
w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial L_i}{\partial w}, \qquad b_{\text{new}} = b_{\text{old}} - \eta \, \frac{\partial L_i}{\partial b}
$$

The symbol $\eta$ in front of each slope is the learning rate, which sets how long each step is. This subject writes $\eta$; the Machine Learning posts and week 1 write $\alpha$ for the same number. How to choose it, and what goes wrong when it is too small or too large, is in [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/). The minus sign makes the step go downhill: a negative slope means the loss falls as the parameter rises, so the parameter is raised.

Putting in the two slopes, the minus sign of the rule meets the minus sign of the gradient, and two minus signs make a plus:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}} - \eta \cdot \big( -(y_i - \hat{y}_i) \, x_i \big) = w_{\text{old}} + \eta \, (y_i - \hat{y}_i) \, x_i \\
b_{\text{new}} &= b_{\text{old}} - \eta \cdot \big( -(y_i - \hat{y}_i) \big) = b_{\text{old}} + \eta \, (y_i - \hat{y}_i)
\end{aligned}
$$

This has the same shape as the perceptron's formula from the start, but here it comes from the loss of a linear neuron. The perceptron passes its output through a step, whose slope is 0, so its own rule cannot be derived this way; [week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#why-the-perceptron-rule-is-not-gradient-descent) and [The perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) explain the difference. In words: each weight moves by the learning rate times the error times its own input, and the bias by the learning rate times the error. In the example, with $\eta = 0.1$, the weight becomes $1 + 0.1 \times 3 \times 2 = 1.6$ and the bias $0 + 0.1 \times 3 = 0.3$. [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/#one-step-by-hand) works this step in full and shows the loss falling from 4.5 to 1.125.

One step is not the end. With the new weight and bias the neuron predicts again, measures the error again and takes another step. The steps repeat until the error is as small as it will get. The whole procedure, from the loss through its slopes to the repeated steps, is the gradient descent algorithm, and the two formulas above are its **update rules**: they say how each parameter is updated.

## The same rule with the error the other way round

The error can also be written prediction minus target, $e = \hat{y} - y$. The Machine Learning posts and many books do this. This week's posts use target minus prediction; week 1 and [week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#where-the-input-belongs) write the loss with prediction minus target, which gives the same number. The two give the same update:

| | $e = y - \hat{y}$ (these posts) | $e = \hat{y} - y$ |
| --- | --- | --- |
| Loss $\frac{1}{2}e^2$ | $\frac{1}{2}(y - \hat{y})^2$ | the same number |
| Step 1, $\partial L / \partial e$ | $y - \hat{y}$ | $\hat{y} - y$ |
| Step 2, $\partial e / \partial \hat{y}$ | $-1$ | $+1$ |
| Step 3, $\partial \hat{y} / \partial w$ | $x$ | $x$ |
| Gradient $\partial L / \partial w$ | $-(y - \hat{y})\,x$ | $(\hat{y} - y)\,x$, the same number |
| Update | $w + \eta(y - \hat{y})\,x$ | $w - \eta(\hat{y} - y)\,x$, the same step |

The loss is the same either way, because a number and its negative have the same square. So the gradient and the update are the same as well. Only the place of the minus sign changes: with target minus prediction it appears in step 2, and with prediction minus target it stays in the update rule.

## What an update does to the line

With one input, the neuron $\hat{y} = wx + b$ is a straight line with slope $w$ and intercept $b$ ([week 2 draws it](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/#fig-fans)). Changing the two parameters moves the line in two different ways.

```figure
move
Left: with the bias fixed, a different weight tilts the line about the point where it meets the vertical axis. Right: with the weight fixed, a different bias lifts the line without tilting it. The highlighted line is the same in both panels.
```

Each pair of values for $w$ and $b$ is one candidate line through the data, and each candidate has its own errors, the vertical gaps between the points and the line (one is drawn in the fitted-line figure of [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/#fig-fit)). The best line is the one whose errors are smallest. Gradient descent finds it by moving from one candidate to the next, a small tilt and lift at each step.

```figure
steps
Six points and the line after 0, 1, 3 and 1,000 updates, with a learning rate of 0.02. J is the average loss over the six points. The early updates mostly tilt the line; the bias catches up slowly.
```

Here each update uses all six points: the six slopes for $w$ are averaged, and so are the six for $b$, before one step is taken ([All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) writes this average as a single matrix product). From a flat line the first update tilts it up, because every point lies above the line and the points with large $x$ give large slopes for $w$. After 1,000 updates the line is $\hat{y} = 0.91x + 0.97$, very close to the best line for these points, $\hat{y} = 0.909x + 0.987$. The same walk is drawn in the Machine Learning notation, on a contour map of the cost, in [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).

## The rule holds beyond this neuron

Nothing in the three steps depended on there being one input or on these numbers. The derivation needs only a loss that can be differentiated and a prediction built from the weights, so it holds for linear regression in machine learning and for any neuron trained this way. It extends in three directions:

- **More features.** With inputs $x_1, \ldots, x_d$, step 3 gives $\partial \hat{y} / \partial w_j = x_j$ for each weight, so each weight moves by $\eta \, e \, x_j$, its own input times the shared error. [All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) does all of them at once.
- **Another loss or activation.** Step 1 changes when the loss changes, and an activation function ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)) adds one more link to the chain, its own slope. The chain rule stays.
- **Hidden layers.** A deeper network makes the chain longer, with more links for each layer, and running it backward is backpropagation (week 6, worked by hand in week 7).

The update for one neuron looks the same as the perceptron rule of [week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). How the two relate, and where they really differ, is in [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/). The same result reached with sums over all rows and the letter $\theta$ is in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) and [Gradient descent, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/).

## What to remember

- For one example: $\hat{y} = wx + b$, $e = y - \hat{y}$, $L = \frac{1}{2}e^2$. The loss holds no $w$, so its slope with respect to $w$ is found through a chain.
- The three local derivatives: $\partial L / \partial e = e$, $\partial e / \partial \hat{y} = -1$, $\partial \hat{y} / \partial w = x$ (and $\partial \hat{y} / \partial b = 1$).
- Their product: $\partial L / \partial w = -(y - \hat{y})\,x$ and $\partial L / \partial b = -(y - \hat{y})$.
- Gradient descent steps against the slope, $w \leftarrow w - \eta \, \partial L / \partial w$, which becomes $w \leftarrow w + \eta (y - \hat{y})\,x$ and $b \leftarrow b + \eta (y - \hat{y})$.
- Writing the error as $\hat{y} - y$ moves the minus sign from step 2 into the update rule; the update itself is the same.

## Test yourself

1. A neuron has $w = 2$, $b = -1$ and sees one example with $x = 3$, $y = 4$. Work out $\hat{y}$, $e$, $L$, $\partial L / \partial w$ and $\partial L / \partial b$. Then take one step with $\eta = 0.1$ and give the new prediction.
2. In the worked example ($x = 2$, $y = 5$, $w = 1$, $b = 0$), predict from $\partial L / \partial b$ how much the loss changes when $b$ is raised from 0 to 0.01. Then compute the new loss and compare.
3. A colleague writes the error as $e = \hat{y} - y$ and gets $+1$ in step 2. Say whether this is a mistake, and give their update rule for $w$.
4. Week 1's chain used the loss $E = (\hat{y} - y)^2$, with no half. Redo the derivation for one neuron with that loss: what are $\partial E / \partial w$ and the update rule, and how do they compare with the ones above?
5. One example has input $x = 0$. Which of $w$ and $b$ does the update change, and why?
6. Draw from memory the chain from $w$ to $L$. Write the local derivative beside each link, and for $x = 2$, $y = 5$, $w = 1$, $b = 0$ write the value and the slope of $L$ on each node.

> **Answers.**
>
> 1. $\hat{y} = 2 \times 3 - 1 = 5$, $e = 4 - 5 = -1$, $L = 0.5$. $\partial L / \partial w = -e\,x = 3$ and $\partial L / \partial b = -e = 1$. The prediction was too high, so both slopes are positive and both parameters go down: $w = 2 - 0.1 \times 3 = 1.7$ and $b = -1 - 0.1 \times 1 = -1.1$. The new prediction is $1.7 \times 3 - 1.1 = 4.0$, exactly the target, so the new loss is 0. That exact hit is a coincidence of these numbers; usually one step only brings the prediction closer.
> 2. $\partial L / \partial b = -3$, so the loss should fall by about $3 \times 0.01 = 0.03$. With $b = 0.01$: $\hat{y} = 2.01$, $e = 2.99$, $L = 4.47005$, a fall of 0.02995.
> 3. It is not a mistake. Their loss is the same number, their step 1 gives $\hat{y} - y$, and the product is $(\hat{y} - y)\,x$, the same gradient as $-(y - \hat{y})\,x$. Their update is $w \leftarrow w - \eta(\hat{y} - y)\,x$, the same step as $w + \eta(y - \hat{y})\,x$.
> 4. Steps 1 and 2 together become $\partial E / \partial \hat{y} = 2(\hat{y} - y)$, and step 3 is still $x$, so $\partial E / \partial w = 2(\hat{y} - y)\,x$. The update is $w \leftarrow w - 2\eta(\hat{y} - y)\,x$: the same direction, twice as long. Dropping the half is the same as doubling the learning rate.
> 5. Only $b$. The weight's update is $\eta \, e \, x$, which is 0 when $x = 0$: a weight on an input of zero had no effect on the prediction, so it gets no share of the blame. The bias's update, $\eta \, e$, has no $x$ in it and still moves.
> 6. Four nodes in a row, $w \to \hat{y} \to e \to L$, with $b$ also feeding $\hat{y}$. Local derivatives: $x$ (and 1 for $b$), $-1$, $e$. Forward values: $w = 1$, $b = 0$, $\hat{y} = 2$, $e = 3$, $L = 4.5$. Slopes of $L$: 1 at $L$, 3 at $e$, $-3$ at $\hat{y}$, $-6$ at $w$, $-3$ at $b$.

## Figures

```html figure=chain
<svg viewBox="0 0 300 214" role="img" aria-label="A chain of four boxes from top to bottom: w; y-hat = wx + b; e = y minus y-hat; L = one half e squared. Solid arrows point down between the boxes, the forward pass. Dashed arrows point up, the backward pass, each marked with the local derivative it multiplies by: from L to e, times e; from e to y-hat, times minus 1; from y-hat to w, times x. Beside the boxes: y-hat holds w; e holds y-hat but no w; L holds e but no w.">
  <style>.chain-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-tip { fill: var(--accent); } .chain-d { fill: var(--accent); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="chain-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="chain-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-w" x="20.5" y="10.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="27.5" text-anchor="middle">w</text>
  <rect class="fig-box" id="chain-yhat" x="20.5" y="66.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="83.5" text-anchor="middle">ŷ = wx + b</text>
  <rect class="fig-box" id="chain-e" x="20.5" y="122.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="139.5" text-anchor="middle">e = y − ŷ</text>
  <rect class="fig-box" id="chain-l" x="20.5" y="178.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="195.5" text-anchor="middle">L = ½e²</text>
  <path class="fig-line" d="M48 36.5 V66.5" marker-end="url(#chain-arrow)" data-to="chain-yhat"/>
  <path class="fig-line" d="M48 92.5 V122.5" marker-end="url(#chain-arrow)" data-to="chain-e"/>
  <path class="fig-line" d="M48 148.5 V178.5" marker-end="url(#chain-arrow)" data-to="chain-l"/>
  <path class="chain-back" d="M82 66.5 V36.5" marker-end="url(#chain-head)" data-to="chain-w"/>
  <path class="chain-back" d="M82 122.5 V92.5" marker-end="url(#chain-head)" data-to="chain-yhat"/>
  <path class="chain-back" d="M82 178.5 V148.5" marker-end="url(#chain-head)" data-to="chain-e"/>
  <text class="fig-note" x="124" y="28">the weight</text>
  <text class="fig-text chain-d" x="124" y="56">× x</text>
  <text class="fig-text" x="124" y="84">holds w</text>
  <text class="fig-text chain-d" x="124" y="112">× (−1)</text>
  <text class="fig-note" x="124" y="140">holds ŷ, no w</text>
  <text class="fig-text chain-d" x="124" y="168">× e</text>
  <text class="fig-note" x="124" y="196">holds e, no w</text>
</svg>
```

```html figure=pass
<svg viewBox="0 0 300 230" role="img" aria-label="Two panels of the same chain: w and b feed y-hat, which gives e, which gives L. Panel 1, forward: w = 1, b = 0, with x = 2 on the link, give y-hat = 2; with y = 5, e = 3; and L = one half e squared = 4.5. Panel 2, backward, with dashed arrows pointing left: the slope of L is 1 at L, times 3 gives 3 at e, times minus 1 gives minus 3 at y-hat, times 2 gives minus 6 at w, and times 1 gives minus 3 at b.">
  <style>.pass-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pass-g { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .pass-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .pass-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .pass-tip { fill: var(--accent); }</style>
  <defs><marker id="pass-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="pass-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">1  forward: the values</text>
  <path class="pass-wire" d="M49.4 48 L102.6 64 M49.4 88 L102.6 72 M130 68 H182 M210 68 H262"/>
  <text class="fig-note" x="76" y="40" text-anchor="middle">x = 2</text>
  <text class="fig-note" x="156" y="60" text-anchor="middle">y = 5</text>
  <text class="fig-note" x="236" y="60" text-anchor="middle">½e²</text>
  <circle class="pass-node" cx="36" cy="44" r="14"/>
  <text class="fig-text" x="36" y="48" text-anchor="middle">1</text>
  <circle class="pass-node" cx="36" cy="92" r="14"/>
  <text class="fig-text" x="36" y="96" text-anchor="middle">0</text>
  <circle class="pass-node" cx="116" cy="68" r="14"/>
  <text class="fig-text" x="116" y="72" text-anchor="middle">2</text>
  <circle class="pass-node" cx="196" cy="68" r="14"/>
  <text class="fig-text" x="196" y="72" text-anchor="middle">3</text>
  <circle class="pass-node" cx="276" cy="68" r="14"/>
  <text class="fig-text" x="276" y="72" text-anchor="middle">4.5</text>
  <text class="fig-note" x="16" y="48" text-anchor="end">w</text>
  <text class="fig-note" x="16" y="96" text-anchor="end">b</text>
  <text class="fig-note" x="116" y="98" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="196" y="98" text-anchor="middle">e</text>
  <text class="fig-note" x="276" y="98" text-anchor="middle">L</text>
  <path class="fig-line" d="M8 114 H292"/>
  <text class="fig-note" x="8" y="134">2  backward: slope of L</text>
  <path class="pass-back" d="M262 186 H210" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M182 186 H130" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M102.6 182 L49.4 166" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M102.6 190 L49.4 206" marker-end="url(#pass-head)"/>
  <text class="fig-text" x="236" y="178" text-anchor="middle">× 3</text>
  <text class="fig-text" x="156" y="178" text-anchor="middle">× (−1)</text>
  <text class="fig-text" x="76" y="160" text-anchor="middle">× 2</text>
  <text class="fig-text" x="76" y="222" text-anchor="middle">× 1</text>
  <circle class="pass-g" cx="36" cy="162" r="14"/>
  <text class="fig-text" x="36" y="166" text-anchor="middle">−6</text>
  <circle class="pass-g" cx="36" cy="210" r="14"/>
  <text class="fig-text" x="36" y="214" text-anchor="middle">−3</text>
  <circle class="pass-g" cx="116" cy="186" r="14"/>
  <text class="fig-text" x="116" y="190" text-anchor="middle">−3</text>
  <circle class="pass-g" cx="196" cy="186" r="14"/>
  <text class="fig-text" x="196" y="190" text-anchor="middle">3</text>
  <circle class="pass-g" cx="276" cy="186" r="14"/>
  <text class="fig-text" x="276" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="16" y="166" text-anchor="end">w</text>
  <text class="fig-note" x="16" y="214" text-anchor="end">b</text>
  <text class="fig-note" x="116" y="216" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="196" y="216" text-anchor="middle">e</text>
  <text class="fig-note" x="276" y="216" text-anchor="middle">L</text>
</svg>
```

```html figure=minus-one
<svg viewBox="0 0 300 210" role="img" aria-label="The error e plotted against the prediction y-hat, with the target y held at 5. The points lie on a straight line, e = 5 minus y-hat, falling from e = 5 at y-hat = 0 to e = 0 at y-hat = 5. At y-hat = 2 the error is 3. A small step drawn on the line shows y-hat rising by 1 and e falling by 1: the slope is minus 1.">
  <style>.minus-one-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .minus-one-guide { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; } .minus-one-dot { fill: var(--accent); } .minus-one-step { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 170 H208 M40 170 V14"/>
  <path class="minus-one-guide" d="M100 80 V170 M100 80 H40"/>
  <path class="minus-one-line" d="M40 20 L190 170"/>
  <path class="minus-one-step" d="M100 80 H130 V110"/>
  <circle class="minus-one-dot" cx="100" cy="80" r="3.5"/>
  <text class="fig-text" x="115" y="73" text-anchor="middle">+1</text>
  <text class="fig-text" x="136" y="99">−1</text>
  <text class="fig-text" x="67" y="24">e = 5 − ŷ</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">y = 5, fixed</text>
  <text class="fig-note" x="100" y="186" text-anchor="middle">2</text>
  <text class="fig-note" x="190" y="186" text-anchor="middle">5</text>
  <text class="fig-note" x="32" y="84" text-anchor="end">3</text>
  <text class="fig-note" x="32" y="24" text-anchor="end">5</text>
  <text class="fig-note" x="214" y="174">ŷ</text>
  <text class="fig-note" x="46" y="20">e</text>
  <text class="fig-note" x="145" y="202" text-anchor="middle">prediction ŷ</text>
</svg>
```

```html figure=move
<svg viewBox="0 0 300 168" role="img" aria-label="Two panels of straight lines on the same axes. Left, change w: three lines start from the same point b = 1 on the vertical axis and fan out with weights 0, 0.5 and 1, so changing the weight tilts the line. Right, change b: three parallel lines with weight 0.5 and biases 0, 1 and 2, so changing the bias lifts the line. The line with w = 0.5 and b = 1 is highlighted in both.">
  <style>.move-mid { fill: none; stroke: var(--accent); stroke-width: 1.5; } .move-alt { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .move-b { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">change w: tilts</text>
  <path class="fig-line" d="M28 140 H144 M28 140 V24"/>
  <path class="move-alt" d="M28 112 L140 112"/>
  <path class="move-mid" d="M28 112 L140 56"/>
  <path class="move-alt" d="M28 112 L112 28"/>
  <text class="fig-note" x="84" y="158" text-anchor="middle">b stays 1</text>
  <circle class="move-b" cx="28" cy="112" r="3"/>
  <text class="fig-note" x="22" y="116" text-anchor="end">b</text>
  <text class="fig-text" x="156" y="16">change b: lifts</text>
  <path class="fig-line" d="M176 140 H292 M176 140 V24"/>
  <path class="move-alt" d="M176 140 L288 84"/>
  <path class="move-mid" d="M176 112 L288 56"/>
  <path class="move-alt" d="M176 84 L288 28"/>
  <text class="fig-note" x="232" y="158" text-anchor="middle">w stays 0.5</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 264" role="img" aria-label="Four small panels of the same six points, each with the line of the current weight and bias. Start: w = 0, b = 0, a flat line along the bottom, J = 9.92. After 1 update: w = 0.34, b = 0.08, the line has tilted up, J = 4.64. After 3 updates: w = 0.74, b = 0.18, J = 1.06. After 1,000 updates: w = 0.91, b = 0.97, the line runs through the points, J = 0.03.">
  <style>.steps-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="144" y="18" text-anchor="end">J 9.92</text>
  <text class="fig-note" x="8" y="34">w 0.00, b 0.00</text>
  <path class="fig-line" d="M16 124 H142 M16 124 V41"/>
  <path class="steps-line" d="M16 124 L135 124"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="33" cy="103.3" r="2.5"/><circle data-item class="steps-dot" cx="50" cy="88.3" r="2.5"/><circle data-item class="steps-dot" cx="67" cy="84.9" r="2.5"/><circle data-item class="steps-dot" cx="84" cy="67.7" r="2.5"/><circle data-item class="steps-dot" cx="101" cy="64.2" r="2.5"/><circle data-item class="steps-dot" cx="118" cy="48.1" r="2.5"/></g>
  <text class="fig-text" x="156" y="18">1 update</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">J 4.64</text>
  <text class="fig-note" x="156" y="34">w 0.34, b 0.08</text>
  <path class="fig-line" d="M164 124 H290 M164 124 V41"/>
  <path class="steps-line" d="M164 123 L283 95.3"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="181" cy="103.3" r="2.5"/><circle data-item class="steps-dot" cx="198" cy="88.3" r="2.5"/><circle data-item class="steps-dot" cx="215" cy="84.9" r="2.5"/><circle data-item class="steps-dot" cx="232" cy="67.7" r="2.5"/><circle data-item class="steps-dot" cx="249" cy="64.2" r="2.5"/><circle data-item class="steps-dot" cx="266" cy="48.1" r="2.5"/></g>
  <text class="fig-text" x="8" y="146">3 updates</text>
  <text class="fig-note" x="144" y="146" text-anchor="end">J 1.06</text>
  <text class="fig-note" x="8" y="162">w 0.74, b 0.18</text>
  <path class="fig-line" d="M16 252 H142 M16 252 V169"/>
  <path class="steps-line" d="M16 249.9 L135 190.5"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="33" cy="231.3" r="2.5"/><circle data-item class="steps-dot" cx="50" cy="216.3" r="2.5"/><circle data-item class="steps-dot" cx="67" cy="212.9" r="2.5"/><circle data-item class="steps-dot" cx="84" cy="195.7" r="2.5"/><circle data-item class="steps-dot" cx="101" cy="192.2" r="2.5"/><circle data-item class="steps-dot" cx="118" cy="176.1" r="2.5"/></g>
  <text class="fig-text" x="156" y="146">1,000 updates</text>
  <text class="fig-note" x="292" y="146" text-anchor="end">J 0.03</text>
  <text class="fig-note" x="156" y="162">w 0.91, b 0.97</text>
  <path class="fig-line" d="M164 252 H290 M164 252 V169"/>
  <path class="steps-line" d="M164 240.9 L283 167.4"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="181" cy="231.3" r="2.5"/><circle data-item class="steps-dot" cx="198" cy="216.3" r="2.5"/><circle data-item class="steps-dot" cx="215" cy="212.9" r="2.5"/><circle data-item class="steps-dot" cx="232" cy="195.7" r="2.5"/><circle data-item class="steps-dot" cx="249" cy="192.2" r="2.5"/><circle data-item class="steps-dot" cx="266" cy="176.1" r="2.5"/></g>
</svg>
```

