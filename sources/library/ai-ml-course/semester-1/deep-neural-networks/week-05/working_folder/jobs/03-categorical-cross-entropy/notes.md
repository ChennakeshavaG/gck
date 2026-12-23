# Facts for "Categorical cross-entropy: the loss for K classes"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- one output neuron per class, logits $Z = XW$, $W$ with one column per class, one-hot labels: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax, scores to probabilities, two classes = sigmoid of the gap, log-sum-exp, the example (0.659, 0.242, 0.099): /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- binary cross-entropy built step by step, its log penalty, maximum likelihood for two classes, one bowl in the weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- binary cross-entropy, first met; reminder about logs: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- the loss bowl, the word convex: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- exact test for convex: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- independent events, chances multiplied: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/

Later posts of this week, to be named as coming later:
- one mini-batch step by hand: same two examples, the gradient derived: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- the Iris model in code, its printed losses: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- softmax (link): $K$ scores to $K$ probabilities adding to 1. random starting weights: probabilities wrong
- training needs a loss: one number for how wrong. gradient descent makes it smaller
- $K$ classes: the loss = categorical cross-entropy. = binary cross-entropy of week 4 (link), two classes widened to $K$

## One bar is read. Figure `read`
- label of an example: one-hot vector $y$, $K$ entries, 1 at the true class, 0 elsewhere (link)
- prediction $\hat{y}$: same shape, $K$ entries, probability given to each class
- the loss pairs them entry by entry. label 0 everywhere but one place, so one pair counts
- loss of one example = minus the log of the probability given to the true class
- `read`: two bar charts, one scale. left: prediction 0.1, 0.8, 0.1. right: one-hot label 0, 1, 0. class 2 highlighted in both. below: loss $= -\log 0.8 = 0.22$
- $\log$ = natural logarithm throughout, as in week 4

## The binary loss, a reminder: rebuilt from its idea
- nothing to memorise: each part has a job. jobs known, formula can be written again
- built step by step in week 4 (link). first met in week 1 (link)

$$
\begin{aligned}
J = -\frac{1}{N} \sum_{i=1}^{N} \big[\, & y^{(i)} \log \hat{y}^{(i)} \\
& + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\big]
\end{aligned}
$$

- two true values: $y^{(i)}$ for class 1, $1 - y^{(i)}$ for class 0. one is 1, the other 0
- two predicted probabilities: $\hat{y}^{(i)}$ for class 1, $1 - \hat{y}^{(i)}$ for class 0. add to 1. 0.6 for class 1 leaves 0.4 for class 0
- log penalty on each probability: large when the probability is small. multiplied by its own class's true value, so it counts only for examples of that class. the two products added
- minus sign: log of a number between 0 and 1 is negative
- average over the $N$ examples
- categorical form: every job kept. only the number of classes changes

## The categorical form
- $K$ classes: $K$ true values, $K$ predicted probabilities per example. bracket of two terms becomes a sum of $K$ terms
- **categorical cross-entropy**:

$$
J(W) = -\frac{1}{N} \sum_{i=1}^{N} \sum_{k=1}^{K} y_k^{(i)} \log \hat{y}_k^{(i)}
$$

- $N$: number of examples. $K$: number of classes
- superscript $(i)$: which example. subscript $k$: which class
- $y_k^{(i)}$: entry $k$ of example $i$'s one-hot label. 1 if example $i$ is in class $k$, else 0
- $\hat{y}_k^{(i)}$: probability given to class $k$ for example $i$. one output of softmax
- $J(W)$, a function of the weights: $W$ = what training can change. every $\hat{y}$ comes from the logits $XW$ (the $K$ weighted sums, one score per class, link) through softmax. labels fixed by the data
- inner sum, $k$ from 1 to $K$: one example, across its classes. with the minus sign = that example's loss
- outer sum, $i$ from 1 to $N$: across the examples. $\frac{1}{N}$: total to average, as in the binary loss

### The double sum as a grid. Figure `grid`
- `grid`: one row per example, one column per class. each cell holds the two parts of one term: probability $\hat{y}_k^{(i)}$ and label entry $y_k^{(i)}$. row 1: 0.280 (label 1), 0.378 (0), 0.342 (0), row loss 1.273. row 2: 0.378 (0), 0.342 (1), 0.280 (0), row loss 1.073. mean of the row losses $J = 1.173$
- one-hot label = a mask: label 0, term 0, whatever the prediction (any probability above 0). one cell kept per row
- the two rows = first mini-batch of a later post (link, one step by hand), predictions from its starting weights

### In code
- double sum = double loop. Java, in full:

```java
double total = 0;
for (int i = 0; i < n; i++) {          // over examples
    for (int k = 0; k < K; k++) {      // over classes
        // clip at 1e-7: a chance that rounds to exactly 0 has log -Infinity,
        // and 0 * -Infinity is NaN in Java
        total += y[i][k] * Math.log(Math.max(yHat[i][k], 1e-7));
    }
}
double loss = -total / n;
```

- clip: any probability below $10^{-7}$ replaced by $10^{-7}$ before the log
- needed only in a computer: exact softmax of finite logits is never 0, but a tiny value can round to 0

## Only the true class counts
- exactly one entry of a one-hot label is 1, so the inner sum always comes down to one term. $t$ = true class of the example, $\ell$ = its loss:

$$
\ell = -\sum_{k=1}^{K} y_k \log \hat{y}_k = -\log \hat{y}_t
$$

- so the inner loop can be one lookup: `total += Math.log(yHat[i][trueClass[i]])`. `trueClass[i]` = index of the true class, from 0 in Java
- lookup never multiplies by a 0 label, so no NaN from $0 \times -\infty$. true class's probability of exactly 0 still needs the clip (log is $-\infty$)
- libraries have both forms: one takes one-hot labels, one called "sparse" takes the class number and does this lookup. same loss

### Four predictions, one label. Figure `curve`
- true class 2, label $(0, 1, 0)$:

| Prediction | $\hat{y}_1$ | $\hat{y}_2$ (true class) | $\hat{y}_3$ | Loss $-\log \hat{y}_2$ |
| --- | --- | --- | --- | --- |
| Good | 0.1 | **0.8** | 0.1 | 0.22 |
| Medium | 0.3 | **0.5** | 0.2 | 0.69 |
| Bad | 0.7 | **0.2** | 0.1 | 1.61 |
| Very bad | 0.9 | **0.05** | 0.05 | 3.00 |

- `curve`: loss $-\log p$ against $p$ = probability given to the true class, 0 to 1. four rings = the four rows. 0 at $p = 1$. steeper and steeper as $p$ falls towards 0
- sure and right costs nothing: $-\log 1 = 0$
- halving the true class's probability adds $\log 2 = 0.69$. 0.8 to 0.4, for example
- dividing it by 10 adds $\log 10 = 2.30$, always the same amount. 0.5 to 0.05: 0.69 to 3.00
- can be divided by 10 again and again, so no ceiling on the loss
- "very bad" row = a confident mistake: 0.9 to class 1, 0.05 to the true class. about 13 times the loss of the good prediction ($2.996 / 0.223 = 13.4$)
- growth is logarithmic: each tenfold drop in probability adds a fixed amount. an exponential would multiply the loss at each equal step. (same steps for the binary loss, link)

### What the other probabilities do
- loss reads one probability. the others matter through it: softmax makes all $K$ add to 1, so the true class's probability rises only if the total of the others falls
- how the wrong share is divided among the wrong classes: no effect on the loss. true class 1: $(0.3, 0.6, 0.1)$ and $(0.3, 0.35, 0.35)$ both cost $-\log 0.3 = 1.20$

## One batch, worked (the grid's numbers)
- example 1: true class 1, $\hat{y} = (0.280, 0.378, 0.342)$. example 2: true class 2, $\hat{y} = (0.378, 0.342, 0.280)$

$$
\begin{aligned}
\ell^{(1)} &= -\log 0.280 = 1.273 \\
\ell^{(2)} &= -\log 0.342 = 1.073 \\
J &= \tfrac{1}{2}(1.273 + 1.073) = 1.173
\end{aligned}
$$

- example 1 worse: its true class has the lowest of its three probabilities, 0.280, below the $\frac{1}{3}$ of a blind guess
- example 2: true class gets 0.342, a little above $\frac{1}{3}$
- poor on both: expected from small random starting weights
- later post (link, one step by hand): one gradient step from here, loss on the same two examples falls to 1.071

## A landmark: the loss of a blind guess
- blind guess: every class gets $\frac{1}{K}$. then every example's loss, whatever its class:

$$
-\log \frac{1}{K} = \log K
$$

- average of equal numbers, so $J = \log K$ too

| $K$ | $\log K$ |
| --- | --- |
| 2 | 0.693 |
| 3 | 1.099 |
| 10 | 2.303 |

- use, at the start of training: small random weights (inputs scaled, biases 0 or small) give logits near 0. softmax of logits near 0 gives probabilities near $\frac{1}{K}$. so first loss printed should be close to $\log K$
- Iris model of a later post (link, in code), three classes: 1.103 at its first epoch = the loss of its starting weights, before any update. beside $\log 3 = 1.099$
- first loss far above $\log K$: model starts confidently wrong. often weights too large, or labels that do not line up with the outputs
- the batch above, 1.173: a little above $\log 3$. its starting weights happen to favour the wrong classes for these two examples
- during training: average loss above $\log K$ = worse than giving every class the same probability. below $\log K$ is the least to ask, not proof of a good model

## With two classes it is binary cross-entropy. Figure `pairs`
- categorical = general form. binary = the case $K = 2$
- one example, $K = 2$, sum written out:

$$
\begin{aligned}
\ell &= -\sum_{k=1}^{2} y_k \log \hat{y}_k \\
&= -\left[\, y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2 \,\right]
\end{aligned}
$$

- $y_1$, $y_2$: the two entries of the one-hot label. one is 1, the other 0. add to 1, so $y_1 = 1 - y_2$
- question: does this need one-hot labels? -> $y_1$ and $y_2$ are the one-hot entries, and the step needs them to add to 1, which one-hot entries always do
- predictions the same: softmax makes $\hat{y}_1 + \hat{y}_2 = 1$
- binary loss stores one label $y$ and one probability $\hat{y}$: here the class 2 entries. class 2 here = the class labelled 1 in the binary model. class 1 here = the class labelled 0
- `pairs`: two rows (label, prediction), two columns (class 1, class 2). label row: $1 - y$, $y$. prediction row: $1 - \hat{y}$, $\hat{y}$. each row adds to 1. class 2 column highlighted: the one the binary loss keeps
- put in $y_2 = y$, $y_1 = 1 - y$, $\hat{y}_2 = \hat{y}$, $\hat{y}_1 = 1 - \hat{y}$:

$$
\begin{aligned}
\ell &= -\left[\, y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2 \,\right] \\
&= -\left[\, (1 - y) \log (1 - \hat{y}) + y \log \hat{y} \,\right] \\
&= -\left[\, y \log \hat{y} + (1 - y) \log (1 - \hat{y}) \,\right]
\end{aligned}
$$

- last line = binary cross-entropy for one example. last step: the two terms swapped, nothing else
- each true value with the probability of its own class: $y$ with $\hat{y}$, $1 - y$ with $1 - \hat{y}$. $y$ paired with $1 - \hat{y}$ would reward a small probability for the true class
- number check: class 2 example, label $(0, 1)$, prediction $(0.3, 0.7)$

- categorical:

$$
-[\, 0 \times \log 0.3 + 1 \times \log 0.7 \,] = 0.357
$$

- binary:

$$
-[\, 1 \times \log 0.7 + 0 \times \log 0.3 \,] = 0.357
$$

- binary line: $y = 1$, $\hat{y} = 0.7$
- model side: softmax over two logits gives $\hat{y}_2 = \sigma(z_2 - z_1)$ (link, softmax). so a two-output softmax model can give the same predictions as one sigmoid neuron, and then its loss is the same. one output is the cheaper way to write it

| | Binary cross-entropy | Categorical cross-entropy |
| --- | --- | --- |
| Task | two classes | $K$ classes |
| Label $y$ | 0 or 1 | one-hot vector, $K$ entries |
| Prediction $\hat{y}$ | one probability, for the class labelled 1 | $K$ probabilities adding to 1 |
| Output activation | sigmoid | softmax |
| Loss of one example | $-\log$ of the true class's probability | $-\log$ of the true class's probability |

- last row the same for both: one loss

## Why this loss
Four reasons.
- **It is maximum likelihood.**
  - $\hat{y}_t$ = probability the model gave the right answer. examples treated as independent: probability of all the right answers together = product of the $\hat{y}_t$ (link, independent events) = the likelihood of the weights
  - log of a product = sum of the logs. so $J$ = minus the log of the likelihood, divided by $N$
  - smallest $J$ = largest likelihood. choosing the weights that make the observed labels most likely = maximum likelihood (two-class version in week 4, link)
  - the batch: $0.280 \times 0.342 = 0.0958$, $-\log(0.0958) / 2 = 1.173$, the same $J$
- **It punishes confident mistakes hard.** no ceiling, so very sure of a wrong class = large loss
- **No smaller dips, for this week's linear model.** (reasoning below: deeper)
  - $J(W)$ convex in $W$ (word: link, loss bowl. exact test, a straight segment between any two points of the graph lies on or above it: link, cost function)
  - convex: any low point it has is the lowest. no smaller dips where gradient descent could stop. same as binary cross-entropy for one neuron (link)
  - deeper: loss of one example in terms of its logits:

$$
\ell = \log \sum_{j=1}^{K} e^{z_j} - z_t
$$

  - deeper: from $-\log$ of the softmax fraction: log of the bottom minus log of the top, and $\log e^{z_t} = z_t$
  - deeper: first part, log-sum-exp: convex in the logits (a standard result). second part: a straight line. so $\ell$ convex in the logits
  - deeper: logits $z = W^T x$ = a straight-line function of the weights. convex function of a straight-line function: convex. average of convex functions: convex. so $J(W)$ convex
  - condition: no hidden layers. with hidden layers, not convex in all the weights
  - deeper: convex does not mean exactly one best $W$. same vector added to every column of $W$: same number added to every logit of an example, so same probabilities, same $J$ (link, softmax)
- **Simple slope with softmax.** slope of one example's loss with respect to logit $k$:

$$
\frac{\partial \ell}{\partial z_k} = \hat{y}_k - y_k
$$

  - predicted probability minus label. no log left after differentiating. always between $-1$ and $1$, so never blows up
  - derived and used in a later post (link, one step by hand)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $K$, $k$ | "capital K", "k": the number of classes; one class |
| $N$ | "capital N": the number of examples |
| $y$ | "y": the label. one-hot vector for $K$ classes; 0 or 1 in the binary loss |
| $y_k^{(i)}$ | "y k of example i": 1 if example $i$ is in class $k$, else 0 |
| $\hat{y}_k^{(i)}$ | "y hat k of example i": probability given to class $k$ for example $i$ |
| $t$ | "t": the true class of an example |
| $\hat{y}_t$ | "y hat t": probability given to the true class |
| $\ell$, $\ell^{(i)}$ | "ell", "ell of example i": loss of one example |
| $J(W)$ | "J of W": the cost, the average loss, as a function of the weights |
| $W$ | "capital W": all weights, one column per class |
| $X$ | "capital X": inputs of all examples, one row each |
| $z_k$ | "z k": the logit, or score, of class $k$ |
| $\log$ | "log": the natural logarithm |
| $\sum_{i=1}^{N} \sum_{k=1}^{K}$ | "the sum over i, then over k": over all examples, and for each over all classes |
| $\sigma$ | "sigma": the sigmoid |
| $\frac{\partial \ell}{\partial z_k}$ | "the partial derivative of ell with respect to z k": slope of the loss in one logit |

## To remember
- two sums in $J(W)$: inner over $K$ classes = one example's loss. outer with $\frac{1}{N}$ = average over examples
- one-hot label: loss of an example $= -\log \hat{y}_t$
- 0 for sure and right. no ceiling. each tenfold drop in the true class's probability adds 2.30. logarithmic growth, not exponential
- every class at $\frac{1}{K}$: loss $\log K$. 0.693 for two, 1.099 for three. first loss should be near it when starting weights are small
- $K = 2$ with $y_2 = y$, $y_1 = 1 - y$, $\hat{y}_2 = \hat{y}$, $\hat{y}_1 = 1 - \hat{y}$: binary cross-entropy
- minimising it = maximum likelihood. convex for a linear model. with softmax, slope in each logit $\hat{y}_k - y_k$

## Test yourself
1. prediction $(0.2, 0.5, 0.3)$, true class 3: loss? and if the true class were 2? -> class 3: $-\log 0.3 = 1.204$. class 2: $-\log 0.5 = 0.693$. only the true class's probability enters, so same prediction, different cost for a different label
2. true class 1. A: $(0.4, 0.5, 0.1)$. B: $(0.4, 0.3, 0.3)$. larger loss? which predicts the right class? -> same loss, $-\log 0.4 = 0.916$: both give class 1 0.4, how the rest is shared is ignored. B predicts class 1, right, 0.4 its largest. A predicts class 2. loss and predicted class measure different things
3. model for the 10 digits, first loss printed 4.6. what is expected from small random weights? what does 4.6 suggest? -> about $\log 10 = 2.303$, each digit near 0.1. 4.6 is twice that: confidently wrong from the start. weights too large, or labels not lined up with the outputs. a probability of about 0.01 for the true class gives 4.6
4. label $(0, 1)$, prediction $(0.25, 0.75)$. categorical cross-entropy? same example in binary terms, binary cross-entropy? -> categorical: $-[0 \times \log 0.25 + 1 \times \log 0.75] = 0.288$. binary: $y = 1$, $\hat{y} = 0.75$, $-[1 \times \log 0.75 + 0 \times \log 0.25] = 0.288$. same
5. draw from memory the grid of the double sum, two examples, three classes. mark the cells that add nothing. what is done with each row? -> two rows (examples), three columns (classes). in each row the two cells with label 0 add nothing. true class's cell gives $\log \hat{y}_t$. row loss $-\log \hat{y}_t$. row losses averaged: $J$
6. from the softmax post (link): logits $(2.0, 1.0, 0.1)$ give $(0.659, 0.242, 0.099)$. loss if the true class is 1? if it is 2? -> class 1: $-\log 0.659 = 0.417$. class 2: $-\log 0.242 = 1.419$ (from the three-decimal probabilities)
