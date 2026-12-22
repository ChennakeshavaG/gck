---
title: "[Draft] Backpropagation: the chain rule run backwards through the layers"
date: 2026-12-13
description: "How the chain rule, applied from the loss back through every layer, gives every gradient a training step needs, without computing any slope twice."
---

Training a neural network means adjusting its weights and biases so that its output gets closer to the right answer. Each adjustment needs a slope: how much the loss changes when a particular weight changes. A network with many layers has many weights, and the loss is a long chain of functions, one inside another. Writing out a derivative by hand is possible for a short formula, but no use when the chain is dozens of layers deep.

What we want is a fixed procedure a program can follow, one that finds every slope and never works out the same one twice. That procedure is backpropagation. Before we get to the network, a smaller function will show why the procedure is needed and where its two main ideas come from.

## A function that repeats itself

Consider a function of one variable:

$$
\begin{aligned}
f(x) &= \sqrt{x^2 + e^{x^2}} \\
      &\quad + \cos(x^2 + e^{x^2})
\end{aligned}
$$

One input, one output. To differentiate it, you would use the [usual derivative rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) for roots, cosines, and exponentials, together with the [chain rule for one variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/). The square root gives $\frac{1}{2\sqrt{\cdot}}$ times the inner derivative. The cosine gives $-\sin$ times the inner derivative. The inner part $x^2 + e^{x^2}$ has derivative $2x + 2x e^{x^2}$, because $e^{x^2}$ has slope $e^{x^2} \cdot 2x$. Put it all together:

$$
\begin{aligned}
f'(x) &= \frac{1}{2\sqrt{x^2 + e^{x^2}}}
  (2x + 2x e^{x^2}) \\
  &\quad - \sin(x^2 + e^{x^2}) \\
  &\qquad \cdot (2x + 2x e^{x^2})
\end{aligned}
$$

This is correct for every real $x$: the expression under the root is at least 1 (since $e^{x^2} \geq 1$), so it is never zero and the fraction is always defined.

But there are two troubles. First, every rule was picked by eye, one after another. There is no fixed procedure. Second, the same inner derivative $2x + 2x e^{x^2}$ was worked out twice.

Before reading on: which sub-expression appears more than once inside $f(x)$ itself? It is $x^2 + e^{x^2}$, sitting in both the root and the cosine.

```figure
split
The function written out in full with the repeated sub-expression marked in both places, and then rewritten with that part named g.
```

Name that repeated part $g$:

$$
\begin{aligned}
g &= x^2 + e^{x^2} \\
f &= \sqrt{g} + \cos g
\end{aligned}
$$

Each piece is simple, its derivative known. The derivative of $g$ by $x$ is:

$$
\frac{dg}{dx} = 2x + 2x e^{x^2}
  = 2x(1 + e^{x^2})
$$

The variable $g$ feeds two terms in $f$, so the [slopes from both paths add](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/):

$$
\frac{df}{dg} = \frac{1}{2\sqrt{g}}
  - \sin g
$$

Then by the chain rule:

$$
\begin{aligned}
\frac{df}{dx}
  &= \frac{df}{dg}\,\frac{dg}{dx} \\
  &= \left(\frac{1}{2\sqrt{g}}
  - \sin g\right) \\
  &\quad \cdot 2x(1 + e^{x^2})
\end{aligned}
$$

This is the same answer as the long form, but $\frac{dg}{dx}$ is worked out once.

A quick check at $x = 1$, with values rounded: $g = 3.7183$, $f = 1.0900$. The two terms of $\frac{df}{dg}$ are $0.2593$ and $0.5453$ (from unrounded values), giving $\frac{df}{dg} = 0.8045$. And $\frac{dg}{dx} = 7.4366$, so the product is $5.9831$. Nudging $x$ by a tiny amount and computing the rise confirms $5.9831$.

Two ideas to carry forward from here: cut a hard function into simple pieces, and keep a slope once it is found.

## A network is a chain of layers

A neural network applies one layer after another. Write $f_0 = x$ for the input. Layer $i$ takes the output of the previous layer and produces:

$$
f_i = \sigma_i(A_{i-1} f_{i-1} + b_{i-1})
$$

for $i = 1, \ldots, K$. Here $A_{i-1}$ is the weight matrix, $b_{i-1}$ is the bias vector, and $\sigma_i$ is the [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) of layer $i$, applied to each entry of its input. $K$ is the number of layers, and $f_K$ is the network's output.

Notice the index shift: the parameters used by layer $i$ carry the number $i - 1$. So $A_0$ and $b_0$ are used to make $f_1$.

The sizes work out as follows. If $f_{i-1}$ has $n_{i-1}$ entries and $f_i$ has $n_i$ entries, then $A_{i-1}$ is $n_i \times n_{i-1}$ and $b_{i-1}$ is $n_i \times 1$.

For two layers, the whole network written as one formula is:

$$
\begin{aligned}
f_2 = \sigma_2(&A_1 \sigma_1(A_0 x + b_0) \\
  &+ b_1)
\end{aligned}
$$

One function inside another. This is the same structure described in the earlier post on the [full backward pass by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), where $W^{[i]}$ stands for $A_{i-1}$, $b^{[i]}$ for $b_{i-1}$, and $a^{[i]}$ for $f_i$.

Write $\theta_j = (A_j, b_j)$ for the parameters of one layer, and $\theta = \{A_0, b_0, A_1, b_1, \ldots, A_{K-1}, b_{K-1}\}$ for all of them, with $j = 0, \ldots, K-1$.

```figure
layers
The chain from the input x through layers f1 to fK and on to the loss L, with each set of parameters entering its own layer and the label y entering the loss.
```

## The loss, and why every slope is needed

Let $y$ be the label: the right answer in the data for this input $x$. The network produces $f_K(\theta, x)$. The loss measures how far off it is:

$$
L(\theta) = \lVert y - f_K(\theta, x) \rVert^2
$$

This is the squared [L2 norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) of the error: the squared differences added up. It is a single number, never negative. (We use one example here. With many examples, the losses are added or averaged, and the gradients combine the same way.)

The data $x$ and $y$ are fixed. What training changes is $\theta$. The aim is to find $\theta$ that makes $L$ small, the smallest if possible. [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) does this one step at a time:

$$
A_j^{\text{new}} = A_j^{\text{old}}
  - \alpha\,\frac{\partial L}{\partial A_j}
$$

and the same for $b_j$. The number $\alpha$ is the [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/), a small positive value. So before each update, we need $\frac{\partial L}{\partial A_j}$ and $\frac{\partial L}{\partial b_j}$ for every layer. Write $\frac{\partial L}{\partial \theta_j}$ as shorthand for this pair.

## The chain rule from the loss back

Read the dependencies off the chain: $L$ depends on $f_K$; $f_K$ depends on $\theta_{K-1}$ and $f_{K-1}$; $f_{K-1}$ depends on $\theta_{K-2}$ and $f_{K-2}$; and so on down to $x$.

For the last layer, the chain has only two factors:

$$
\frac{\partial L}{\partial \theta_{K-1}}
  = \frac{\partial L}{\partial f_K}\,
    \frac{\partial f_K}{\partial \theta_{K-1}}
$$

One layer back, a third factor appears:

$$
\begin{aligned}
\frac{\partial L}{\partial \theta_{K-2}}
  &= \frac{\partial L}{\partial f_K}\,
     \frac{\partial f_K}{\partial f_{K-1}} \\
  &\quad \cdot
     \frac{\partial f_{K-1}}
       {\partial \theta_{K-2}}
\end{aligned}
$$

Which factor here was already found when we handled $\theta_{K-1}$? It is $\frac{\partial L}{\partial f_K}$, the first factor. We can reuse it.

Two layers back, the chain grows by one more factor:

$$
\begin{aligned}
\frac{\partial L}{\partial \theta_{K-3}}
  &= \frac{\partial L}{\partial f_K}\,
     \frac{\partial f_K}{\partial f_{K-1}}\,
     \frac{\partial f_{K-1}}
       {\partial f_{K-2}} \\
  &\quad \cdot
     \frac{\partial f_{K-2}}
       {\partial \theta_{K-3}}
\end{aligned}
$$

The first two factors, already multiplied together for $\theta_{K-2}$, are reused.

```figure
reuse
Four rows of factors, one row per parameter set. The reused factors at the start of each row are marked; each row after the first has two new factors and reuses all earlier ones.
```

In general, for $i = 0, \ldots, K-1$:

$$
\begin{aligned}
\frac{\partial L}{\partial \theta_i}
  &= \frac{\partial L}{\partial f_K}\,
     \frac{\partial f_K}{\partial f_{K-1}}
     \cdots \\
  &\quad \cdot
     \frac{\partial f_{i+2}}
       {\partial f_{i+1}}\,
     \frac{\partial f_{i+1}}
       {\partial \theta_i}
\end{aligned}
$$

That is $K - i + 1$ factors. When $i = K - 1$ there are only the first and the last, with no middle factors.

All but the last factor multiply together to give $\frac{\partial L}{\partial f_{i+1}}$: the slope of the loss by that layer's output. This leads to two short rules:

**Carry back** (propagate the slope one layer earlier):

$$
\frac{\partial L}{\partial f_i}
  = \frac{\partial L}{\partial f_{i+1}}\,
    \frac{\partial f_{i+1}}{\partial f_i}
$$

**Branch off to the parameters** (get the gradient for $\theta_i$, the parameters of layer $i + 1$):

$$
\frac{\partial L}{\partial \theta_i}
  = \frac{\partial L}{\partial f_{i+1}}\,
    \frac{\partial f_{i+1}}
      {\partial \theta_i}
$$

After the first step back from the loss, every subsequent layer needs only two new local factors: one for each rule. Everything else is reused from the layer that came after it.

This is backpropagation: start at the loss, go back one layer at a time, keep the running product, and reuse it for the next layer. The chain rule was [applied to a single neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) in an earlier post; here it covers the whole network.

Note that $\frac{\partial L}{\partial f_i}$ is also the slope by the input of layer $i + 1$. At the very end, $\frac{\partial L}{\partial x} = \frac{\partial L}{\partial f_0}$, which is not needed to update $\theta$. One more carry back gives it if it is wanted.

One thing to keep clear: backpropagation finds the gradients. [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) makes the update. They are two separate things.

**Conditions.** Every $\sigma_i$ must have a derivative at the value it receives. ReLU has no derivative at exactly 0; programs pick a value there, usually 0. Each $\theta_i$ enters only layer $i + 1$, and each layer feeds only the next one. If a layer feeds two places, there is [one product for each path, and they are added](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/).

## Worked with numbers

Take $K = 3$ layers, one neuron in each layer, so every quantity is a single number. The activation is ReLU everywhere: $\sigma(z) = \max(0, z)$, with [slope 1 where $z > 0$ and slope 0 where $z < 0$](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

The data: $x = 2$, $y = 4$. The weights and biases: $A_0 = 1$, $b_0 = 1$; $A_1 = 3$, $b_1 = -7$; $A_2 = 2$, $b_2 = 1$.

**Forward pass.** Compute each layer's weighted sum and output:

| layer | weighted sum | output |
|-------|-------------|--------|
| 1 | $1 \cdot 2 + 1 = 3$ | $f_1 = 3$ |
| 2 | $3 \cdot 3 - 7 = 2$ | $f_2 = 2$ |
| 3 | $2 \cdot 2 + 1 = 5$ | $f_3 = 5$ |

The loss is $L = (4 - 5)^2 = 1$. All three weighted sums are positive, so every ReLU passes its input through and every ReLU slope is 1.

When a layer's weighted sum is positive (so the ReLU slope is 1), the local slopes simplify to:

$$
\begin{aligned}
\frac{\partial f_{i+1}}{\partial f_i}
  &= A_i \\
\frac{\partial f_{i+1}}{\partial A_i}
  &= f_i \\
\frac{\partial f_{i+1}}{\partial b_i}
  &= 1
\end{aligned}
$$

**Backward pass.** Start at the loss. The [gradient of the squared error](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/) gives:

$$
\begin{aligned}
\frac{\partial L}{\partial f_3}
  &= -2(y - f_3) \\
  &= -2(4 - 5) = 2
\end{aligned}
$$

Layer 3 (branch off to parameters):

$$
\begin{aligned}
\frac{\partial L}{\partial A_2}
  &= 2 \cdot f_2 = 2 \cdot 2 = 4 \\
\frac{\partial L}{\partial b_2}
  &= 2 \cdot 1 = 2
\end{aligned}
$$

Carry back through layer 3:

$$
\frac{\partial L}{\partial f_2}
  = 2 \cdot A_2 = 2 \cdot 2 = 4
$$

Layer 2 (branch off):

$$
\begin{aligned}
\frac{\partial L}{\partial A_1}
  &= 4 \cdot f_1 = 4 \cdot 3 = 12 \\
\frac{\partial L}{\partial b_1}
  &= 4
\end{aligned}
$$

Carry back through layer 2:

$$
\frac{\partial L}{\partial f_1}
  = 4 \cdot A_1 = 4 \cdot 3 = 12
$$

What are $\frac{\partial L}{\partial A_0}$ and $\frac{\partial L}{\partial b_0}$? The slope by $f_1$ is 12, so: $12 \cdot x = 12 \cdot 2 = 24$ and $12 \cdot 1 = 12$.

Carry back once more: $\frac{\partial L}{\partial x} = 12 \cdot A_0 = 12$.

```figure
numbers
Forward values across the top, backward slopes in the middle with the multiplier at each step, and the six gradients by A and b at the bottom.
```

**Check by nudging.** Change $A_0$ from 1 to 1.001 and rerun the forward pass: $f_1 = 3.002$, $f_2 = 2.006$, $f_3 = 5.012$, $L = (4 - 5.012)^2 = 1.024144$. The rise per unit change is $\frac{1.024144 - 1}{0.001} = 24.144$, close to our gradient of 24. The small gap is because the nudge is finite, not infinitesimal.

**One update.** With learning rate $\alpha = 0.001$, all six gradients are found first from the old values, then all six parameters change together:

$$
\begin{aligned}
A_0 &= 0.976 \quad b_0 = 0.988 \\
A_1 &= 2.988 \quad b_1 = -7.004 \\
A_2 &= 1.996 \quad b_2 = 0.998
\end{aligned}
$$

New output: $f_3 = 4.5523$, $L = 0.3051$ (rounded), down from 1.

What happens with a larger step? At $\alpha = 0.01$, the weighted sum of layer 2 becomes $-0.128$, so ReLU outputs 0, $f_3 = 0.98$, and $L = 9.1204$, up from 1. The [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) matters: too large and the loss can jump up instead of down.

**Memory cost.** The values $f_1$, $f_2$, $f_3$ from the forward pass are needed again on the way back. So the forward pass runs first, its outputs are stored, and then the backward pass uses them. The cost of the method is memory for those stored values. This reuse of stored results is [memoisation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

## Why backwards

What would happen if we computed each chain separately, without reusing the running product? For $\theta_{K-1}$ there is 1 multiplication of factors, for $\theta_{K-2}$ there are 2, and so on down to $K$ for $\theta_0$. The total is $1 + 2 + \cdots + K = \frac{K(K+1)}{2}$. With reuse, the last layer costs 1, and each of the other $K - 1$ layers costs 2 (one multiplication for each of the two rules), giving $2K - 1$. (These counts are multiplications of whole factors, with every single factor already found, treating each $\theta_i$ as one item.)

| $K$ | separately | with reuse |
|-----|-----------|------------|
| 3 | 6 | 5 |
| 10 | 55 | 19 |
| 100 | 5050 | 199 |

Separately, the cost grows like $K^2$. With reuse, it grows like $K$.

But why start from the loss end and not from the parameter end? Consider starting at the other end. The chain for $\theta_i$ begins with $\frac{\partial f_{i+1}}{\partial \theta_i}$, which is different for every $i$. A running product started there serves only that one $\theta_i$. With $K$ layers, that means $K$ separate running products, and no sharing.

All $K$ chains share the loss end: they all start with $\frac{\partial L}{\partial f_K}$. A running product started there serves all of them. That is the reason for going backwards.

There is a second reason when layers are wide, with many neurons. The output of layer $i$ is a vector $f_i$, so $\frac{\partial f_{i+1}}{\partial f_i}$ is a [Jacobian matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/), of size $n_{i+1} \times n_i$. But $L$ is one number, so $\frac{\partial L}{\partial f_{i+1}}$ is a [row vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), $1 \times n_{i+1}$. Multiplying a row by a matrix gives a row again:

$$
(1 \times n_{i+1})(n_{i+1} \times n_i)
  = 1 \times n_i
$$

With $n = 100$ neurons in each layer, a row-times-matrix multiplication takes $100^2 = 10{,}000$ number multiplications. A matrix-times-matrix multiplication would take $100^3 = 1{,}000{,}000$. Going backwards, the product carried back is always a row, never a full matrix.

This advantage depends on there being one output number, the loss. With few inputs and many outputs, the other direction can be cheaper.

The [order of factors matters with matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/): the loss end goes on the left. With single numbers, any order works.

## Deeper: the factors for wide layers

The first factor in the backward pass, from the [squared-error gradient identity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/), is:

$$
\frac{\partial L}{\partial f_K}
  = -2(y - f_K)^\top
$$

a row of size $1 \times n_K$.

For a layer with several neurons and an activation applied entry by entry, the Jacobian of layer $i + 1$ by its input is:

$$
\frac{\partial f_{i+1}}{\partial f_i}
  = D A_i
$$

where $D$ is a diagonal matrix whose diagonal entries are the activation slopes of layer $i + 1$ at the values they received.

Write $e = \frac{\partial L}{\partial f_{i+1}} D$, a row. Then the [gradients by the bias and the weight matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) are:

$$
\begin{aligned}
\frac{\partial L}{\partial b_i} &= e \\
\frac{\partial L}{\partial A_i}
  &= e^\top f_i^\top
\end{aligned}
$$

The first is a row, so it is turned into a column before it is subtracted from $b_i$. The matrix $e^\top f_i^\top$ is an [outer product](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) and has the same shape as $A_i$. Written with $e$, the slope of the loss by each weighted sum, the same procedure is the [three rules of backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/). A shorter account is in the [first look at how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

## Symbols

| Symbol | Meaning |
|--------|---------|
| $x = f_0$ | input |
| $f_i$ | output of layer $i$ |
| $K$ | number of layers |
| $A_{i-1}, b_{i-1}$ | weights, bias of layer $i$ |
| $\sigma_i$ | activation of layer $i$ |
| $\theta_j = (A_j, b_j)$ | parameters of one layer |
| $\theta$ | all parameters |
| $y$ | label (true answer) |
| $L$ | loss |
| $\alpha$ | learning rate |
| $n_i$ | entries in $f_i$ |

In the opening example, $f$ is the whole function of $x$ and $g$ is its repeated part. From the network section onward, $f_i$ is a layer's output.

## What to remember

- Cut a hard function into simple pieces; name what repeats.
- The slope of the loss by a layer's output is carried back one layer at a time, one factor each.
- The gradient by a layer's parameters is that slope times one more local factor.
- Run the forward pass first to get the values, then the backward pass.
- The shared part of all the chains is at the loss end: that is the reason for going backwards.
- Backpropagation finds the gradients; gradient descent uses them.

## Test yourself

1. $K = 5$. Write the chain of factors for $\frac{\partial L}{\partial \theta_2}$. Which factors are reused from the chain for $\theta_3$?

2. Two layers, one neuron each, ReLU. $x = 2$, $y = 1$, $A_0 = 2$, $b_0 = -1$, $A_1 = 1$, $b_1 = 1$. Find $f_1$, $f_2$, $L$, and the four gradients.

3. $K = 20$. How many factor multiplications, separately and with reuse?

4. In the worked three-layer network, suppose the weighted sum of layer 2 were negative instead. Which gradients would be 0, and why?

5. $h(x) = (x^3 + 1)^2 + e^{x^3 + 1}$. Name the repeated part and find $h'(x)$ with its derivative worked out once.

6. A network's loss gradient is known for every weight, but no weight has changed yet. Which step is done and which is missing?

7. From memory: draw the chain $x, f_1, f_2, f_3, L$ with $\theta_0, \theta_1, \theta_2$ entering, and mark the path from $L$ back to $\theta_0$.

> **Answers.**
>
> 1. $\frac{\partial L}{\partial \theta_2} = \frac{\partial L}{\partial f_5}\frac{\partial f_5}{\partial f_4}\frac{\partial f_4}{\partial f_3}\frac{\partial f_3}{\partial \theta_2}$. The first two factors are reused from the chain for $\theta_3$; the last two are new.
>
> 2. $f_1 = \max(0, 2 \cdot 2 - 1) = 3$. $f_2 = \max(0, 1 \cdot 3 + 1) = 4$. $L = (1 - 4)^2 = 9$. Start: $\frac{\partial L}{\partial f_2} = -2(1 - 4) = 6$. By $A_1$: $6 \cdot 3 = 18$. By $b_1$: $6$. Carry back: $\frac{\partial L}{\partial f_1} = 6 \cdot 1 = 6$. By $A_0$: $6 \cdot 2 = 12$. By $b_0$: $6$.
>
> 3. Separately: $\frac{20 \cdot 21}{2} = 210$. With reuse: $2 \cdot 20 - 1 = 39$.
>
> 4. The ReLU slope of layer 2 is 0, so $\frac{\partial f_2}{\partial f_1} = 0$. This zero is a factor in the chains for $\theta_1$ and $\theta_0$, making all four gradients $\frac{\partial L}{\partial A_1}$, $\frac{\partial L}{\partial b_1}$, $\frac{\partial L}{\partial A_0}$, $\frac{\partial L}{\partial b_0}$ equal to 0. Also $f_2 = 0$, so $\frac{\partial L}{\partial A_2} = \frac{\partial L}{\partial f_3} \cdot f_2 = 0$. The gradient $\frac{\partial L}{\partial b_2}$ need not be 0.
>
> 5. Let $g = x^3 + 1$. Then $h = g^2 + e^g$ and $h'(x) = (2g + e^g) \cdot 3x^2$.
>
> 6. Backpropagation is done. The gradient descent update is missing.
>
> 7. The path runs back through $L$, $f_3$, $f_2$, $f_1$ to $\theta_0$, giving four factors.

## Figures

```html figure=split
<svg viewBox="0 0 300 200" role="img" aria-label="Panel 1: the function written out, the square root of x² + e to the x², plus the cosine of the same x² + e to the x²; both copies are marked. Panel 2: x gives g, g gives the square root of g and cosine g, and these two are added to give f.">
  <style>.split-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .split-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="split-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="132.0" width="34.0" height="30.0"/>
  <rect class="fig-box" x="156.0" y="106.0" width="54.0" height="30.0"/>
  <rect class="fig-box" x="156.0" y="158.0" width="54.0" height="30.0"/>
  <rect class="fig-box" x="254.0" y="132.0" width="34.0" height="30.0"/>
  <rect class="split-hot" x="30.0" y="30.0" width="72.0" height="30.0"/>
  <rect class="split-hot" x="166.0" y="30.0" width="72.0" height="30.0"/>
  <rect class="split-hot" x="80.0" y="132.0" width="34.0" height="30.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  written out in full</text>
  <text class="fig-text" x="14.4" y="49.0" xml:space="preserve"> (</text>
  <path class="split-sym" d="M14.4 45.4 L15.8 44.6 L17.8 49.6 L20.4 39.6"/>
  <text class="fig-text" x="39.6" y="49.0" xml:space="preserve">x² + e<tspan dy="-4">x²</tspan></text>
  <text class="fig-text" x="106.7" y="49.0" xml:space="preserve">)</text>
  <text class="fig-text" x="121.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-text" x="135.8" y="49.0" xml:space="preserve">cos(</text>
  <text class="fig-text" x="175.6" y="49.0" xml:space="preserve">x² + e<tspan dy="-4">x²</tspan></text>
  <text class="fig-text" x="242.7" y="49.0" xml:space="preserve">)</text>
  <text class="fig-text" x="12.0" y="92.0" xml:space="preserve">2  the repeated part named g</text>
  <text class="fig-text" x="25.7" y="151.0" xml:space="preserve">x</text>
  <text class="fig-text" x="93.7" y="151.0" xml:space="preserve">g</text>
  <text class="fig-text" x="176.4" y="125.0" xml:space="preserve"> g</text>
  <path class="split-sym" d="M176.4 121.4 L177.8 120.6 L179.8 125.6 L182.4 115.6"/>
  <text class="fig-text" x="166.5" y="177.0" xml:space="preserve">cos g</text>
  <text class="fig-text" x="267.7" y="151.0" xml:space="preserve">f</text>
  <path class="fig-line" d="M50.0 147.0 L76.0 147.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M118.0 143.0 L152.0 124.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M118.0 151.0 L152.0 170.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M214.0 124.0 L250.0 143.0" marker-end="url(#split-tip)"/>
  <path class="fig-line" d="M214.0 170.0 L250.0 151.0" marker-end="url(#split-tip)"/>
  <text class="fig-note" x="12.0" y="184.0" xml:space="preserve">g = x² + e<tspan dy="-4">x²</tspan></text>
  <text class="fig-note" x="261.1" y="124.0" xml:space="preserve">add</text>
</svg>
```

```html figure=layers
<svg viewBox="0 0 300 186" role="img" aria-label="The input x feeds f1, then further layers, then f K−1, f K and the loss L. Below, θ0 enters f1, θ K−2 enters f K−1, θ K−1 enters f K, and the label y enters L. Values go forward, left to right; gradients go back, right to left.">
  <style>.layers-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .layers-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <defs><marker id="layers-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="52.0" width="26.0" height="30.0"/>
  <rect class="fig-box" x="62.0" y="52.0" width="30.0" height="30.0"/>
  <rect class="fig-box" x="136.0" y="52.0" width="44.0" height="30.0"/>
  <rect class="fig-box" x="204.0" y="52.0" width="32.0" height="30.0"/>
  <rect class="fig-box" x="260.0" y="52.0" width="28.0" height="30.0"/>
  <rect class="fig-box" x="260.0" y="110.0" width="28.0" height="28.0"/>
  <rect class="layers-hot" x="58.0" y="110.0" width="38.0" height="28.0"/>
  <rect class="layers-hot" x="139.0" y="110.0" width="38.0" height="28.0"/>
  <rect class="layers-hot" x="201.0" y="110.0" width="38.0" height="28.0"/>
  <path class="fig-line" d="M12.0 30.0 L288.0 30.0" marker-end="url(#layers-tip)"/>
  <text class="fig-note" x="12.0" y="20.0" xml:space="preserve">values go forward</text>
  <text class="fig-text" x="21.7" y="71.0" xml:space="preserve">x</text>
  <text class="fig-text" x="70.4" y="71.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="144.8" y="71.0" xml:space="preserve">f<tspan dy="4">K−1</tspan></text>
  <text class="fig-text" x="213.4" y="71.0" xml:space="preserve">f<tspan dy="4">K</tspan></text>
  <text class="fig-text" x="270.7" y="71.0" xml:space="preserve">L</text>
  <path class="fig-line" d="M41.0 67.0 L59.0 67.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M95.0 67.0 L107.0 67.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="110.7" y="71.0" xml:space="preserve">…</text>
  <path class="fig-line" d="M121.0 67.0 L133.0 67.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M183.0 67.0 L201.0 67.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M239.0 67.0 L257.0 67.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="70.4" y="128.0" xml:space="preserve"> <tspan dy="4">0</tspan></text>
  <path class="layers-sym" d="M71.4 124.0 C71.4 118.6 76.0 118.6 76.0 124.0 C76.0 129.4 71.4 129.4 71.4 124.0 M71.4 124.0 L76.0 124.0"/>
  <path class="fig-line" d="M77.0 107.0 L77.0 85.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="144.8" y="128.0" xml:space="preserve"> <tspan dy="4">K−2</tspan></text>
  <path class="layers-sym" d="M145.8 124.0 C145.8 118.6 150.4 118.6 150.4 124.0 C150.4 129.4 145.8 129.4 145.8 124.0 M145.8 124.0 L150.4 124.0"/>
  <path class="fig-line" d="M158.0 107.0 L158.0 85.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="206.8" y="128.0" xml:space="preserve"> <tspan dy="4">K−1</tspan></text>
  <path class="layers-sym" d="M207.8 124.0 C207.8 118.6 212.4 118.6 212.4 124.0 C212.4 129.4 207.8 129.4 207.8 124.0 M207.8 124.0 L212.4 124.0"/>
  <path class="fig-line" d="M220.0 107.0 L220.0 85.0" marker-end="url(#layers-tip)"/>
  <text class="fig-text" x="270.7" y="128.0" xml:space="preserve">y</text>
  <path class="fig-line" d="M274.0 107.0 L274.0 85.0" marker-end="url(#layers-tip)"/>
  <path class="fig-line" d="M288.0 158.0 L12.0 158.0" marker-end="url(#layers-tip)"/>
  <text class="fig-note" x="175.8" y="176.0" xml:space="preserve">gradients go back</text>
</svg>
```

```html figure=reuse
<svg viewBox="0 0 300 338" role="img" aria-label="Four rows of factors to be multiplied, for θ K−1, θ K−2, θ K−3 and θ K−4. They hold 2, 3, 4 and 5 factors. The marked factors at the start of each row, 0, 1, 2 and 3 of them, were already multiplied for the row above; the last two in rows 2 to 4 are new.">
  <style>.reuse-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .reuse-sym { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="12.0" y="30.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="66.0" y="30.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="66.0" y="114.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="120.0" y="114.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="120.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="174.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="174.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="fig-box" x="228.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="12.0" y="114.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="12.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="66.0" y="198.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="12.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="66.0" y="282.0" width="48.0" height="46.0"/>
  <rect class="reuse-hot" x="120.0" y="282.0" width="48.0" height="46.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  for  <tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M59.2 14.0 C59.2 8.6 63.8 8.6 63.8 14.0 C63.8 19.4 59.2 19.4 59.2 14.0 M59.2 14.0 L63.8 14.0"/>
  <text class="fig-note" x="182.4" y="18.0" xml:space="preserve">nothing to reuse</text>
  <text class="fig-text" x="29.4" y="46.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 39.0 C31.6 37.4 35.1 37.2 35.1 42.0 C35.1 44.6 34.0 46.0 32.5 46.0 C31.1 46.0 30.4 45.0 30.4 43.8 C30.4 42.2 31.5 41.1 32.8 41.1 C34.0 41.1 34.9 42.0 35.0 43.0"/>
  <path class="fig-line" d="M18.0 54.0 L54.0 54.0"/>
  <text class="fig-text" x="26.1" y="67.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 60.0 C28.3 58.4 31.8 58.2 31.8 63.0 C31.8 65.6 30.7 67.0 29.2 67.0 C27.8 67.0 27.1 66.0 27.1 64.8 C27.1 63.2 28.2 62.1 29.5 62.1 C30.7 62.1 31.6 63.0 31.7 64.0"/>
  <text class="fig-text" x="80.1" y="46.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 39.0 C82.3 37.4 85.8 37.2 85.8 42.0 C85.8 44.6 84.7 46.0 83.2 46.0 C81.8 46.0 81.1 45.0 81.1 43.8 C81.1 42.2 82.2 41.1 83.5 41.1 C84.7 41.1 85.6 42.0 85.7 43.0"/>
  <path class="fig-line" d="M72.0 54.0 L108.0 54.0"/>
  <text class="fig-text" x="73.5" y="67.0" xml:space="preserve">  <tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 60.0 C75.7 58.4 79.2 58.2 79.2 63.0 C79.2 65.6 78.1 67.0 76.6 67.0 C75.2 67.0 74.5 66.0 74.5 64.8 C74.5 63.2 75.6 62.1 76.9 62.1 C78.1 62.1 79.0 63.0 79.1 64.0 M81.1 63.0 C81.1 57.6 85.7 57.6 85.7 63.0 C85.7 68.4 81.1 68.4 81.1 63.0 M81.1 63.0 L85.7 63.0"/>
  <text class="fig-text" x="12.0" y="102.0" xml:space="preserve">2  for  <tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M59.2 98.0 C59.2 92.6 63.8 92.6 63.8 98.0 C63.8 103.4 59.2 103.4 59.2 98.0 M59.2 98.0 L63.8 98.0"/>
  <text class="fig-note" x="189.0" y="102.0" xml:space="preserve">1 reused, 2 new</text>
  <text class="fig-text" x="29.4" y="130.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 123.0 C31.6 121.4 35.1 121.2 35.1 126.0 C35.1 128.6 34.0 130.0 32.5 130.0 C31.1 130.0 30.4 129.0 30.4 127.8 C30.4 126.2 31.5 125.1 32.8 125.1 C34.0 125.1 34.9 126.0 35.0 127.0"/>
  <path class="fig-line" d="M18.0 138.0 L54.0 138.0"/>
  <text class="fig-text" x="26.1" y="151.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 144.0 C28.3 142.4 31.8 142.2 31.8 147.0 C31.8 149.6 30.7 151.0 29.2 151.0 C27.8 151.0 27.1 150.0 27.1 148.8 C27.1 147.2 28.2 146.1 29.5 146.1 C30.7 146.1 31.6 147.0 31.7 148.0"/>
  <text class="fig-text" x="80.1" y="130.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 123.0 C82.3 121.4 85.8 121.2 85.8 126.0 C85.8 128.6 84.7 130.0 83.2 130.0 C81.8 130.0 81.1 129.0 81.1 127.8 C81.1 126.2 82.2 125.1 83.5 125.1 C84.7 125.1 85.6 126.0 85.7 127.0"/>
  <path class="fig-line" d="M72.0 138.0 L108.0 138.0"/>
  <text class="fig-text" x="73.5" y="151.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 144.0 C75.7 142.4 79.2 142.2 79.2 147.0 C79.2 149.6 78.1 151.0 76.6 151.0 C75.2 151.0 74.5 150.0 74.5 148.8 C74.5 147.2 75.6 146.1 76.9 146.1 C78.1 146.1 79.0 147.0 79.1 148.0"/>
  <text class="fig-text" x="127.5" y="130.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M128.9 123.0 C129.7 121.4 133.2 121.2 133.2 126.0 C133.2 128.6 132.1 130.0 130.6 130.0 C129.2 130.0 128.5 129.0 128.5 127.8 C128.5 126.2 129.6 125.1 130.9 125.1 C132.1 125.1 133.0 126.0 133.1 127.0"/>
  <path class="fig-line" d="M126.0 138.0 L162.0 138.0"/>
  <text class="fig-text" x="127.5" y="151.0" xml:space="preserve">  <tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M128.9 144.0 C129.7 142.4 133.2 142.2 133.2 147.0 C133.2 149.6 132.1 151.0 130.6 151.0 C129.2 151.0 128.5 150.0 128.5 148.8 C128.5 147.2 129.6 146.1 130.9 146.1 C132.1 146.1 133.0 147.0 133.1 148.0 M135.1 147.0 C135.1 141.6 139.7 141.6 139.7 147.0 C139.7 152.4 135.1 152.4 135.1 147.0 M135.1 147.0 L139.7 147.0"/>
  <text class="fig-text" x="12.0" y="186.0" xml:space="preserve">3  for  <tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M59.2 182.0 C59.2 176.6 63.8 176.6 63.8 182.0 C63.8 187.4 59.2 187.4 59.2 182.0 M59.2 182.0 L63.8 182.0"/>
  <text class="fig-note" x="189.0" y="186.0" xml:space="preserve">2 reused, 2 new</text>
  <text class="fig-text" x="29.4" y="214.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 207.0 C31.6 205.4 35.1 205.2 35.1 210.0 C35.1 212.6 34.0 214.0 32.5 214.0 C31.1 214.0 30.4 213.0 30.4 211.8 C30.4 210.2 31.5 209.1 32.8 209.1 C34.0 209.1 34.9 210.0 35.0 211.0"/>
  <path class="fig-line" d="M18.0 222.0 L54.0 222.0"/>
  <text class="fig-text" x="26.1" y="235.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 228.0 C28.3 226.4 31.8 226.2 31.8 231.0 C31.8 233.6 30.7 235.0 29.2 235.0 C27.8 235.0 27.1 234.0 27.1 232.8 C27.1 231.2 28.2 230.1 29.5 230.1 C30.7 230.1 31.6 231.0 31.7 232.0"/>
  <text class="fig-text" x="80.1" y="214.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 207.0 C82.3 205.4 85.8 205.2 85.8 210.0 C85.8 212.6 84.7 214.0 83.2 214.0 C81.8 214.0 81.1 213.0 81.1 211.8 C81.1 210.2 82.2 209.1 83.5 209.1 C84.7 209.1 85.6 210.0 85.7 211.0"/>
  <path class="fig-line" d="M72.0 222.0 L108.0 222.0"/>
  <text class="fig-text" x="73.5" y="235.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 228.0 C75.7 226.4 79.2 226.2 79.2 231.0 C79.2 233.6 78.1 235.0 76.6 235.0 C75.2 235.0 74.5 234.0 74.5 232.8 C74.5 231.2 75.6 230.1 76.9 230.1 C78.1 230.1 79.0 231.0 79.1 232.0"/>
  <text class="fig-text" x="127.5" y="214.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M128.9 207.0 C129.7 205.4 133.2 205.2 133.2 210.0 C133.2 212.6 132.1 214.0 130.6 214.0 C129.2 214.0 128.5 213.0 128.5 211.8 C128.5 210.2 129.6 209.1 130.9 209.1 C132.1 209.1 133.0 210.0 133.1 211.0"/>
  <path class="fig-line" d="M126.0 222.0 L162.0 222.0"/>
  <text class="fig-text" x="127.5" y="235.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M128.9 228.0 C129.7 226.4 133.2 226.2 133.2 231.0 C133.2 233.6 132.1 235.0 130.6 235.0 C129.2 235.0 128.5 234.0 128.5 232.8 C128.5 231.2 129.6 230.1 130.9 230.1 C132.1 230.1 133.0 231.0 133.1 232.0"/>
  <text class="fig-text" x="181.5" y="214.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M182.9 207.0 C183.7 205.4 187.2 205.2 187.2 210.0 C187.2 212.6 186.1 214.0 184.6 214.0 C183.2 214.0 182.5 213.0 182.5 211.8 C182.5 210.2 183.6 209.1 184.9 209.1 C186.1 209.1 187.0 210.0 187.1 211.0"/>
  <path class="fig-line" d="M180.0 222.0 L216.0 222.0"/>
  <text class="fig-text" x="181.5" y="235.0" xml:space="preserve">  <tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M182.9 228.0 C183.7 226.4 187.2 226.2 187.2 231.0 C187.2 233.6 186.1 235.0 184.6 235.0 C183.2 235.0 182.5 234.0 182.5 232.8 C182.5 231.2 183.6 230.1 184.9 230.1 C186.1 230.1 187.0 231.0 187.1 232.0 M189.1 231.0 C189.1 225.6 193.7 225.6 193.7 231.0 C193.7 236.4 189.1 236.4 189.1 231.0 M189.1 231.0 L193.7 231.0"/>
  <text class="fig-text" x="12.0" y="270.0" xml:space="preserve">4  for  <tspan dy="4">K−4</tspan></text>
  <path class="reuse-sym" d="M59.2 266.0 C59.2 260.6 63.8 260.6 63.8 266.0 C63.8 271.4 59.2 271.4 59.2 266.0 M59.2 266.0 L63.8 266.0"/>
  <text class="fig-note" x="189.0" y="270.0" xml:space="preserve">3 reused, 2 new</text>
  <text class="fig-text" x="29.4" y="298.0" xml:space="preserve"> L</text>
  <path class="reuse-sym" d="M30.8 291.0 C31.6 289.4 35.1 289.2 35.1 294.0 C35.1 296.6 34.0 298.0 32.5 298.0 C31.1 298.0 30.4 297.0 30.4 295.8 C30.4 294.2 31.5 293.1 32.8 293.1 C34.0 293.1 34.9 294.0 35.0 295.0"/>
  <path class="fig-line" d="M18.0 306.0 L54.0 306.0"/>
  <text class="fig-text" x="26.1" y="319.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M27.5 312.0 C28.3 310.4 31.8 310.2 31.8 315.0 C31.8 317.6 30.7 319.0 29.2 319.0 C27.8 319.0 27.1 318.0 27.1 316.8 C27.1 315.2 28.2 314.1 29.5 314.1 C30.7 314.1 31.6 315.0 31.7 316.0"/>
  <text class="fig-text" x="80.1" y="298.0" xml:space="preserve"> f<tspan dy="4">K</tspan></text>
  <path class="reuse-sym" d="M81.5 291.0 C82.3 289.4 85.8 289.2 85.8 294.0 C85.8 296.6 84.7 298.0 83.2 298.0 C81.8 298.0 81.1 297.0 81.1 295.8 C81.1 294.2 82.2 293.1 83.5 293.1 C84.7 293.1 85.6 294.0 85.7 295.0"/>
  <path class="fig-line" d="M72.0 306.0 L108.0 306.0"/>
  <text class="fig-text" x="73.5" y="319.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M74.9 312.0 C75.7 310.4 79.2 310.2 79.2 315.0 C79.2 317.6 78.1 319.0 76.6 319.0 C75.2 319.0 74.5 318.0 74.5 316.8 C74.5 315.2 75.6 314.1 76.9 314.1 C78.1 314.1 79.0 315.0 79.1 316.0"/>
  <text class="fig-text" x="127.5" y="298.0" xml:space="preserve"> f<tspan dy="4">K−1</tspan></text>
  <path class="reuse-sym" d="M128.9 291.0 C129.7 289.4 133.2 289.2 133.2 294.0 C133.2 296.6 132.1 298.0 130.6 298.0 C129.2 298.0 128.5 297.0 128.5 295.8 C128.5 294.2 129.6 293.1 130.9 293.1 C132.1 293.1 133.0 294.0 133.1 295.0"/>
  <path class="fig-line" d="M126.0 306.0 L162.0 306.0"/>
  <text class="fig-text" x="127.5" y="319.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M128.9 312.0 C129.7 310.4 133.2 310.2 133.2 315.0 C133.2 317.6 132.1 319.0 130.6 319.0 C129.2 319.0 128.5 318.0 128.5 316.8 C128.5 315.2 129.6 314.1 130.9 314.1 C132.1 314.1 133.0 315.0 133.1 316.0"/>
  <text class="fig-text" x="181.5" y="298.0" xml:space="preserve"> f<tspan dy="4">K−2</tspan></text>
  <path class="reuse-sym" d="M182.9 291.0 C183.7 289.4 187.2 289.2 187.2 294.0 C187.2 296.6 186.1 298.0 184.6 298.0 C183.2 298.0 182.5 297.0 182.5 295.8 C182.5 294.2 183.6 293.1 184.9 293.1 C186.1 293.1 187.0 294.0 187.1 295.0"/>
  <path class="fig-line" d="M180.0 306.0 L216.0 306.0"/>
  <text class="fig-text" x="181.5" y="319.0" xml:space="preserve"> f<tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M182.9 312.0 C183.7 310.4 187.2 310.2 187.2 315.0 C187.2 317.6 186.1 319.0 184.6 319.0 C183.2 319.0 182.5 318.0 182.5 316.8 C182.5 315.2 183.6 314.1 184.9 314.1 C186.1 314.1 187.0 315.0 187.1 316.0"/>
  <text class="fig-text" x="235.5" y="298.0" xml:space="preserve"> f<tspan dy="4">K−3</tspan></text>
  <path class="reuse-sym" d="M236.9 291.0 C237.7 289.4 241.2 289.2 241.2 294.0 C241.2 296.6 240.1 298.0 238.6 298.0 C237.2 298.0 236.5 297.0 236.5 295.8 C236.5 294.2 237.6 293.1 238.9 293.1 C240.1 293.1 241.0 294.0 241.1 295.0"/>
  <path class="fig-line" d="M234.0 306.0 L270.0 306.0"/>
  <text class="fig-text" x="235.5" y="319.0" xml:space="preserve">  <tspan dy="4">K−4</tspan></text>
  <path class="reuse-sym" d="M236.9 312.0 C237.7 310.4 241.2 310.2 241.2 315.0 C241.2 317.6 240.1 319.0 238.6 319.0 C237.2 319.0 236.5 318.0 236.5 316.8 C236.5 315.2 237.6 314.1 238.9 314.1 C240.1 314.1 241.0 315.0 241.1 316.0 M243.1 315.0 C243.1 309.6 247.7 309.6 247.7 315.0 C247.7 320.4 243.1 320.4 243.1 315.0 M243.1 315.0 L247.7 315.0"/>
</svg>
```

```html figure=numbers
<svg viewBox="0 0 300 300" role="img" aria-label="Forward: x = 2, f1 = 3, f2 = 2, f3 = 5, L = 1. Backward from L: the slope of L by f3 is 2, by f2 is 4, by f1 is 12, by x is 12, each found from the one to its right by multiplying by 2, 2, 3 and 1. The gradients by A are 24, 12, 4 for layers 1, 2, 3, and by b are 12, 4, 2.">
  <style>.numbers-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="numbers-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="73.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="134.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="195.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="256.0" y="48.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="12.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="256.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="fig-box" x="67.0" y="228.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="67.0" y="262.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="128.0" y="228.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="128.0" y="262.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="189.0" y="228.0" width="44.0" height="28.0"/>
  <rect class="fig-box" x="189.0" y="262.0" width="44.0" height="28.0"/>
  <rect class="numbers-hot" x="73.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="numbers-hot" x="134.0" y="138.0" width="32.0" height="28.0"/>
  <rect class="numbers-hot" x="195.0" y="138.0" width="32.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  forward: the values</text>
  <text class="fig-note" x="24.7" y="40.0" xml:space="preserve">x</text>
  <text class="fig-text" x="24.7" y="66.0" xml:space="preserve">2</text>
  <text class="fig-note" x="82.4" y="40.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="85.7" y="66.0" xml:space="preserve">3</text>
  <text class="fig-note" x="143.4" y="40.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="146.7" y="66.0" xml:space="preserve">2</text>
  <text class="fig-note" x="204.4" y="40.0" xml:space="preserve">f<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="207.7" y="66.0" xml:space="preserve">5</text>
  <text class="fig-note" x="268.7" y="40.0" xml:space="preserve">L</text>
  <text class="fig-text" x="268.7" y="66.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M47.0 62.0 L70.0 62.0" marker-end="url(#numbers-tip)"/>
  <path class="fig-line" d="M108.0 62.0 L131.0 62.0" marker-end="url(#numbers-tip)"/>
  <path class="fig-line" d="M169.0 62.0 L192.0 62.0" marker-end="url(#numbers-tip)"/>
  <path class="fig-line" d="M230.0 62.0 L253.0 62.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="12.0" y="108.0" xml:space="preserve">2  backward: the slope of L</text>
  <text class="fig-note" x="24.7" y="130.0" xml:space="preserve">x</text>
  <text class="fig-text" x="21.4" y="156.0" xml:space="preserve">12</text>
  <text class="fig-note" x="82.4" y="130.0" xml:space="preserve">f<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="82.4" y="156.0" xml:space="preserve">12</text>
  <text class="fig-note" x="143.4" y="130.0" xml:space="preserve">f<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="146.7" y="156.0" xml:space="preserve">4</text>
  <text class="fig-note" x="204.4" y="130.0" xml:space="preserve">f<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="207.7" y="156.0" xml:space="preserve">2</text>
  <text class="fig-note" x="268.7" y="130.0" xml:space="preserve">L</text>
  <text class="fig-text" x="268.7" y="156.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M70.0 152.0 L47.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="51.9" y="144.0" xml:space="preserve">×1</text>
  <path class="fig-line" d="M131.0 152.0 L108.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="112.9" y="144.0" xml:space="preserve">×3</text>
  <path class="fig-line" d="M192.0 152.0 L169.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="173.9" y="144.0" xml:space="preserve">×2</text>
  <path class="fig-line" d="M253.0 152.0 L230.0 152.0" marker-end="url(#numbers-tip)"/>
  <text class="fig-text" x="234.9" y="144.0" xml:space="preserve">×2</text>
  <text class="fig-text" x="12.0" y="198.0" xml:space="preserve">3  the six gradients</text>
  <text class="fig-note" x="65.9" y="220.0" xml:space="preserve">layer 1</text>
  <text class="fig-text" x="82.4" y="246.0" xml:space="preserve">24</text>
  <text class="fig-text" x="82.4" y="280.0" xml:space="preserve">12</text>
  <text class="fig-note" x="126.9" y="220.0" xml:space="preserve">layer 2</text>
  <text class="fig-text" x="143.4" y="246.0" xml:space="preserve">12</text>
  <text class="fig-text" x="146.7" y="280.0" xml:space="preserve">4</text>
  <text class="fig-note" x="187.9" y="220.0" xml:space="preserve">layer 3</text>
  <text class="fig-text" x="207.7" y="246.0" xml:space="preserve">4</text>
  <text class="fig-text" x="207.7" y="280.0" xml:space="preserve">2</text>
  <text class="fig-note" x="12.0" y="246.0" xml:space="preserve">by A</text>
  <text class="fig-note" x="12.0" y="280.0" xml:space="preserve">by b</text>
</svg>
```
