---
title: "[Draft] One step of mini-batch SGD, by hand"
date: 2026-11-29
description: "How one step of training a multi-class model changes every weight, worked with every number, and why the gradient of the loss has no log in it."
---

Training a multi-class model repeats one iteration many times: take a small batch of examples, predict a probability for every class, compare the predictions with the labels, and move every weight a little way downhill. The pieces were built one at a time in this week's earlier posts: the weight matrix in [From two classes to many: the multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/), softmax in [Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), and the loss in [Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). The loop itself is the one [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) ran for one sigmoid neuron, and [One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) worked a single step for linear regression. Worked once by hand, the iteration shows what each matrix in the update rule holds, why every shape fits, and whether the step made the model better.

## One iteration in one picture

```figure
graph
One iteration. The solid arrows run forward from the weights and the batch to the error and the loss. The dashed arrows run backward: X_B transpose times the error, divided by B, gives the gradient, and minus eta times the gradient is added to W.
```

The iteration has four stages:

1. **Forward pass.** Multiply the batch by the weights to get the logits (one score per class, as in [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)), and apply softmax to each row to get probabilities.
2. **Error.** Subtract the one-hot labels from the probabilities.
3. **Gradient.** Multiply the transposed batch by the error and average: $\nabla J$, the gradient, holds one slope for every weight.
4. **Update.** Move each weight against its slope, scaled by the learning rate $\eta$. The new $W$ is the $W$ of the next iteration.

The figure is a computational graph, the chain of values that [All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/#fig-graph) introduced for linear regression. The backward path starts at the error $E$ and not at the loss $J$, because the slope of each example's loss with respect to its logits turns out to be exactly its row of $E$. The section "Why no log appears" derives this.

## Mini-batch, iterations and epochs

Mini-batch gradient descent updates the weights after each batch of $B$ examples, from the average gradient of those examples. Batch gradient descent is the case $B = N$, all the examples at once, and stochastic gradient descent (SGD) is $B = 1$ ([Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) compares the three; so does [Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/)). Mini-batch with a small batch is often also called SGD, which is why the method has the name "mini-batch SGD".

Two words count the work. An **iteration** is one update of the weights, made from one mini-batch. An epoch is one pass over all $N$ examples ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)). With $N$ examples cut into batches of $B$, one epoch takes

$$
\text{iterations per epoch} = \left\lceil \frac{N}{B} \right\rceil
$$

The brackets round up to the next whole number, because a last batch that is not full still gets its own update. With $N = 60{,}000$ images and $B = 128$, $60000 / 128 = 468.75$, so one epoch is 469 iterations: 468 full batches and a last batch of $60000 - 468 \times 128 = 96$ images. Ten epochs are 4,690 updates. The worked example below has $N = 4$ and $B = 2$, so one epoch is 2 iterations.

The update for one mini-batch, written in full, is

$$
W^{(t+1)} = W^{(t)} - \frac{\eta}{B} \, X_B^T \left( \hat{Y}_B - Y_B \right)
$$

Here $t$ counts iterations, so $W^{(t)}$ is the weight matrix before iteration $t$ and $W^{(0)}$ the starting one. $\eta$ (eta) is the learning rate. $X_B$ holds the batch's inputs, one row per example with a 1 in front, so it is $B \times (d+1)$ for $d$ features. $\hat{Y}_B$ holds the predicted probabilities and $Y_B$ the one-hot labels, both $B \times K$ for $K$ classes. The weights $W$ are $(d+1) \times K$, one column per class.

As a training loop in Java, with a small matrix library assumed:

```java
double[][] W = randomNormal(d + 1, K, 0.0, 0.01);   // small random start
for (int epoch = 0; epoch < epochs; epoch++) {
    shuffle(rows, random);                         // a new order every epoch
    for (Batch b : batches(rows, B)) {             // ceil(N / B) batches
        double[][] Z = times(b.X, W);              // logits, B x K
        double[][] Yhat = softmaxEachRow(Z);       // probabilities, B x K
        double[][] E = minus(Yhat, b.Y);           // error, B x K
        double[][] grad = scale(times(transpose(b.X), E), 1.0 / b.size());
        W = minus(W, scale(grad, eta));            // one iteration
    }
    // optional: compute the loss on all rows to watch progress
}
```

Dividing by `b.size()` and not by a fixed `B` keeps the last, smaller batch an average too. The loss itself never appears in the loop: only its gradient is needed to update the weights, and the loss is computed separately when someone wants to watch it fall.

The batch size is a trade between steadiness and speed:

| Batch size | Gains | Costs |
| --- | --- | --- |
| Small, 32 to 64 | Fast iterations, many updates per epoch, often generalises well (does well on new data) | Noisy gradients, a graphics card left partly idle |
| Medium, 128 to 256 | A balance; the usual place to start | May need tuning |
| Large, 512 to 1024 | Steady gradients, a graphics card used fully, each epoch finishes sooner | More memory, fewer updates per epoch, slower to converge, may generalise worse |

Whatever the size, only one batch has to be in memory at a time, so a data set larger than memory can still be trained on.

## The setup: four points, three classes

The data set has four examples, each with two features and one of three classes:

| Example | $x_1$ | $x_2$ | Class |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 2 | 1 | 2 |
| 3 | 2 | 3 | 1 |
| 4 | 3 | 2 | 3 |

So $K = 3$ classes, $d = 2$ features and $N = 4$ examples. The learning rate is $\eta = 0.1$ and the batch size is $B = 2$. The class of each example is its label, the answer the model must learn to give. Written as one-hot rows, those labels form $Y$:

$$
X = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 2 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

$X$ is the design matrix: each row is one example, with the constant 1 in front for the bias. $Y$ has a single 1 in each row, in the column of that example's class: example 1 is class 1, example 2 class 2, example 3 class 1 again, example 4 class 3. Both are $4 \times 3$, but for different reasons: $X$ has bias plus two features, $Y$ has three classes.

```figure
setup
The model and its starting weights. Each column of W(0) belongs to one class: column 1 holds the weights on the three connections into z1. Softmax then turns z1, z2 and z3 into three probabilities.
```

$W^{(0)}$ is $3 \times 3$ for two separate reasons. It has three rows because each class's neuron learns three numbers: a bias and one weight per feature. It has three columns because there are three classes, one column of weights per logit $z_1$, $z_2$, $z_3$. With four features and three classes it would be $5 \times 3$.

The starting weights are small random numbers of either sign, not limited to the range 0 to 1, for example drawn from a normal distribution with mean 0 and standard deviation 0.01, as the Iris model in [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) does. Large weights give large logits, and softmax then puts nearly all the probability on one class picked by chance, so the model starts confidently wrong and the first iterations are spent undoing it. For this model, with no hidden layer, starting at zero works too, as week 4's single neuron did; zeros fail only once there are hidden layers ([Starting weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#starting-weights)).

The first mini-batch is examples 1 and 2. In practice the rows are shuffled at the start of each epoch, so which two come first is random; here they are taken in order to make the numbers easy to follow.

$$
X_B = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix}, \qquad Y_B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}
$$

## Step 1: the logits

```figure
logits
X_B times W(0). Each row of X_B meets each column of W(0) and gives one logit. Row 2, example 2, times column 2, class 2, gives 0.3.
```

Each entry of $Z_B$ is one row of $X_B$ times one column of $W^{(0)}$, multiplied pair by pair and added. All six:

$$
\begin{aligned}
z^{(1)} &= (0.1 + 0.2 - 0.2,\; -0.1 + 0.1 + 0.4,\; 0.2 - 0.1 + 0.2) = (0.1,\; 0.4,\; 0.3) \\
z^{(2)} &= (0.1 + 0.4 - 0.1,\; -0.1 + 0.2 + 0.2,\; 0.2 - 0.2 + 0.1) = (0.4,\; 0.3,\; 0.1)
\end{aligned}
$$

The superscript in brackets numbers the example, and the three entries are the logits of classes 1, 2 and 3. The first term of every sum is the bias, from the top row of $W^{(0)}$ (row 0), multiplied by the 1 at the front of each row of $X_B$. That column of ones is why no separate "$+ b$" is needed: $Z_B = X_B W^{(0)}$ already includes the biases.

The sizes check out: $X_B$ is $2 \times 3$ and $W^{(0)}$ is $3 \times 3$, so $Z_B$ is $2 \times 3$, one row per example and one column per class. Example 1's largest logit is class 2's, and example 2's is class 1's, so before any training the model would get both examples wrong.

## Step 2: softmax on each row

Softmax is applied to each row of $Z_B$ on its own, because each row is one example and each example needs its own three probabilities that add to 1 ([the batch figure in Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#fig-batch) draws this). For example 1:

$$
\begin{aligned}
e^{0.1} &= 1.105, \quad e^{0.4} = 1.492, \quad e^{0.3} = 1.350, \quad \text{sum} = 3.947 \\
\hat{y}^{(1)} &= \left( \tfrac{1.105}{3.947},\; \tfrac{1.492}{3.947},\; \tfrac{1.350}{3.947} \right) = (0.280,\; 0.378,\; 0.342)
\end{aligned}
$$

Example 2's logits are the same three numbers in a different order, so its probabilities are too: $\hat{y}^{(2)}$ is $(0.378, 0.342, 0.280)$. Stacked as rows, one per example:

$$
\hat{Y}_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.378 & 0.342 & 0.280 \end{bmatrix}
$$

"The batch" here means these two rows. Batch gradient descent would put all four examples through the same steps, so $Z$ and $\hat{Y}$ would have four rows. SGD would take one example, and they would have one row. Every later step keeps the same shapes with $B$ rows in place of 2, which is why one formula covers all three kinds.

The loss on this batch is 1.173, worked in [Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/): each example's loss is minus the log of the chance its true class got, $-\log 0.280 = 1.273$ for example 1 and $-\log 0.342 = 1.073$ for example 2, and $J$ is their mean.

## Step 3: the error and the gradient

The error is the predictions minus the labels, entry by entry:

$$
E = \hat{Y}_B - Y_B = \begin{bmatrix} 0.280 - 1 & 0.378 & 0.342 \\ 0.378 & 0.342 - 1 & 0.280 \end{bmatrix} = \begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.378 & -0.658 & 0.280 \end{bmatrix}
$$

The one-hot label subtracts 1 in exactly one place per row, the true class, so that entry is negative and the others are positive. A negative entry says "this class's probability should go up"; a positive one says "this one should go down". Each row adds to 0, because both $\hat{y}$ and the one-hot $y$ add to 1.

The gradient multiplies the transpose of $X_B$ by $E$ and divides by $B = 2$. The transpose $X_B^T$ has the columns of $X_B$ as its rows, so its rows are inputs (bias, $x_1$, $x_2$) and its columns are the two examples:

$$
X_B^T = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 2 & 1 \end{bmatrix}
$$

```figure
gradient
Half of X_B transpose times E. Each entry pairs one input across the two examples with one class's errors. The highlighted entry, the slope for the weight from x1 into class 1, is 0.018.
```

$$
\nabla J = \frac{1}{2} \begin{bmatrix} -0.342 & -0.280 & 0.622 \\ 0.036 & -0.938 & 0.902 \\ -1.062 & 0.098 & 0.964 \end{bmatrix} = \begin{bmatrix} -0.171 & -0.140 & 0.311 \\ 0.018 & -0.469 & 0.451 \\ -0.531 & 0.049 & 0.482 \end{bmatrix}
$$

The rows are bias, $x_1$ and $x_2$, and the columns are classes 1, 2 and 3, exactly like $W$. Entry $(j, k)$ is the slope of the batch loss for the weight from input $j$ into class $k$: the average over the batch of input $j$ times class $k$'s error. For the highlighted entry, example 1 has $x_1 = 1$ and a class 1 error of $-0.720$, example 2 has $x_1 = 2$ and a class 1 error of $0.378$, so

$$
\tfrac{1}{2}\left(1 \cdot (-0.720) + 2 \cdot 0.378\right) = \tfrac{1}{2}(0.036) = 0.018
$$

The sizes check: $X_B^T$ is $3 \times 2$ and $E$ is $2 \times 3$, so the product is $3 \times 3$, the same shape as $W$. That has to hold, since the update subtracts the gradient from $W$ entry by entry, one slope per weight. The inner size, 2, is the number of examples, and the product adds over it, so $X_B^T E$ sums each slope over the batch and $\frac{1}{B}$ turns the sum into an average.

As in week 3 ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/#the-gradient-for-every-weight-at-once)), $\nabla J$, read nabla J, is the gradient of $J$: the collection of all its slopes, one for each weight. The symbol $\nabla$ is an upside-down capital delta. The upright $\Delta$ (delta) means something different, a change in a quantity, as in $\Delta W = W^{(1)} - W^{(0)}$. The two meet in the update: $\Delta W = -\eta \nabla J$.

## Step 4: the update

$$
W^{(1)} = W^{(0)} - 0.1 \, \nabla J = \begin{bmatrix} 0.117 & -0.086 & 0.169 \\ 0.198 & 0.147 & -0.145 \\ -0.047 & 0.195 & 0.052 \end{bmatrix}
$$

Each weight moves against its slope by a tenth of it. A negative slope raises the weight and a positive one lowers it.

```figure
update
The new weights, with each weight's change from W(0) underneath. Class 1's column, highlighted, rises most in its x2 weight.
```

Reading class 1's column shows what the step did. Its bias rose by 0.017, its $x_1$ weight fell by 0.002 and its $x_2$ weight rose by 0.053. Example 1, whose true class is 1, has $x_2 = 2$, so its class 1 logit rises by

$$
0.0171 - 0.0018 + 2 \times 0.0531 = 0.1215
$$

(using the changes before rounding), from 0.1 to 0.222. Class 2's column does the same for example 2: its $x_1$ weight rises by 0.047, and example 2, of class 2, has $x_1 = 2$. Each class's weights move towards the examples of that class and away from the examples of other classes.

## Checking the step: the loss before and after

One step cannot say how far training has to go, but it can say whether this step helped. Before looking at the figure, decide: should the loss on these two examples fall, and should the model now get them right?

```figure
helped
The chance the model gives each example's true class, before and after the step. Both rise, and the batch loss falls from 1.173 to 1.071. Both are still close to a blind guess of one third.
```

With $W^{(1)}$, the same two examples get the logits $(0.222, 0.451, 0.127)$ and $(0.467, 0.403, -0.070)$, and softmax gives $(0.316, 0.397, 0.287)$ and $(0.396, 0.372, 0.232)$. Example 1's true class rose from 0.280 to 0.316, and example 2's from 0.342 to 0.372. The batch loss is

$$
J = \tfrac{1}{2} \left( -\log 0.3156 - \log 0.3718 \right) = \tfrac{1}{2}(1.153 + 0.989) = 1.071
$$

down from 1.173. The step lowered the loss on the examples it used. It did not yet change any answer: example 1 still has class 2 as its largest probability, and example 2 still has class 1. One small step at $\eta = 0.1$ moves the weights only a little, and the full loss on all four examples moves from 1.272 to 1.263.

## Why no log appears

The loss has a log in it, and the gradient in step 3 has none. The log disappears when the loss is differentiated: the gradient of categorical cross-entropy through softmax, with respect to the logits, is simply $\hat{y} - y$. So the update above does use categorical cross-entropy. It uses the loss through its gradient, which is all that gradient descent needs, and the log was there all along in the 1.173 and the 1.071.

For one example with true class $t$, the loss is $\ell = -\log \hat{y}_t$, and softmax gives $\hat{y}_t$ as $e^{z_t}$ divided by the sum of $e^{z_c}$ over all classes $c$. The log of a fraction is the log of the top minus the log of the bottom, and $\log e^{z_t} = z_t$, so

$$
\ell = -\log \frac{e^{z_t}}{\sum_c e^{z_c}} = -z_t + \log \sum_{c=1}^{K} e^{z_c}
$$

Now take the slope with respect to one logit $z_k$, holding the others fixed (a partial derivative, refreshed in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)). The first term, $-z_t$, has slope $-1$ if $k = t$ and 0 otherwise, which is $-y_k$ for the one-hot label. The second term is the log of a sum $u = \sum_c e^{z_c}$. The slope of $\log u$ is $1/u$, and by the chain rule it is multiplied by the slope of $u$ with respect to $z_k$, which is $e^{z_k}$, since only one term of the sum contains $z_k$. Together:

$$
\frac{\partial \ell}{\partial z_k} = -y_k + \frac{e^{z_k}}{\sum_c e^{z_c}} = \hat{y}_k - y_k
$$

The fraction is softmax again, so the log has gone and only the prediction minus the label is left. For example 1 this is $(0.280 - 1, 0.378, 0.342)$, which is $(-0.720, 0.378, 0.342)$, row 1 of $E$.

The last link goes from a logit to a weight. The logit

$$
z_k = w_{0,k} + w_{1,k} x_1 + w_{2,k} x_2
$$

is the only one that contains $w_{j,k}$, and its slope with respect to $w_{j,k}$ is $x_j$ (with $x_0 = 1$ for the bias). By the chain rule:

$$
\frac{\partial \ell}{\partial w_{j,k}} = x_j \, (\hat{y}_k - y_k)
$$

Input $j$ times class $k$'s error is entry $(j, k)$ of the column $x$ times the row $(\hat{y} - y)^T$. The batch loss is the average of the examples' losses, so its slope is the average of their slopes, and $X_B^T E$ adds these products over the examples, which gives back the gradient of step 3:

$$
\nabla J = \frac{1}{B} X_B^T (\hat{Y}_B - Y_B)
$$

This is the same form as before. Squared error with a linear output, in [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), and binary cross-entropy with the sigmoid, in [Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-chain), both gave error times input (week 3 wrote the error the other way round, $y - \hat{y}$, with a plus in the update). Each loss is paired with the output function whose slope cancels it, and the error, prediction minus label, is what is left. The losses differ in how they score a wrong answer; the gradient has the same shape in all three.

## What happens next, and when to stop

The second iteration takes the next mini-batch, examples 3 and 4, with $W^{(1)}$, and repeats the four steps. Nothing is set up again: $W^{(1)}$ is the starting point. That ends the first epoch. The next epoch shuffles the four rows and cuts them into two new batches, so the pairs differ from epoch to epoch. Test yourself question 6 works the second iteration.

Training goes on for many epochs. The step itself never says when to stop, so a stopping rule is chosen in advance:

- a fixed number of epochs;
- stop when the loss falls by less than a small amount from one epoch to the next;
- early stopping: hold back a validation set, rows not used for training ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), measure the loss on it after each epoch, and stop when it starts to rise, keeping the weights from the best epoch.

[Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#when-to-stop) goes through these rules for one neuron. They carry over unchanged.

[Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) uses the trained weights on a new example.

Each post of this week takes one piece of the method on its own; [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) joins the pieces into one picture.

## What to remember

- One iteration of mini-batch SGD: logits $Z_B = X_B W$; softmax on each row; error $E = \hat{Y}_B - Y_B$; gradient $\frac{1}{B} X_B^T E$; update: the new $W$ is $W - \eta \nabla J$.
- An iteration is one update from one mini-batch; an epoch is one pass over all the data, $\lceil N/B \rceil$ iterations.
- Shapes: $X_B$ is $B \times (d+1)$, $Z_B$, $\hat{Y}_B$ and $E$ are $B \times K$, and $\nabla J$ is $(d+1) \times K$, the shape of $W$.
- Rows of $Z_B$, $\hat{Y}_B$ and $E$ are examples; columns are classes. Softmax works on each row.
- The slope of categorical cross-entropy through softmax with respect to the logits is $\hat{y} - y$, so the log disappears from the gradient. The loss is still the one being minimised.
- Start from small random weights of either sign. Check the step by computing the loss before and after.

## Test yourself

1. A data set has $N = 1000$ examples and the batch size is $B = 32$. How many iterations make one epoch, and how many examples are in the last batch?
2. From the numbers in step 3, compute the gradient entry for the weight from $x_2$ into class 3. Check it against the matrix.
3. Add up each row of $\nabla J$. What do you get, and why must it come out that way?
4. Give the shapes of $X_B$, $E$ and $\nabla J$ for this data set with SGD ($B = 1$), and with batch gradient descent ($B = 4$). Which one stays the same, and why?
5. For one sigmoid neuron with binary cross-entropy, the slope for weight $w_j$ is $(\hat{y} - y) x_j$ ([Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)). Which entry of the multi-class gradient plays the same part, and what has changed?
6. Work the second iteration: examples 3 and 4 with $W^{(1)}$. Find the logits, then the new weights $W^{(2)}$.
7. Draw the computational graph of one iteration from memory, with the forward and the backward arrows, and write what each box holds.

> **Answers.**
>
> 1. $1000 / 32 = 31.25$, so $\lceil 31.25 \rceil = 32$ iterations: 31 full batches of 32 hold 992 examples, and the last batch holds 8.
> 2. Example 1 has $x_2 = 2$ and a class 3 error of 0.342; example 2 has $x_2 = 1$ and 0.280. So
>
>    $$
>    \tfrac{1}{2}(2 \times 0.342 + 1 \times 0.280) = \tfrac{1}{2}(0.964) = 0.482
>    $$
>
>    which is the bottom right entry.
> 3. Each row adds to 0 (bias row: $-0.171 - 0.140 + 0.311 = 0$). Each row of $E$ adds to 0, because $\hat{y}$ and the one-hot $y$ both add to 1, and each entry of row $j$ of the gradient is input $j$ times one class's errors, averaged over the same examples. So the sum across classes is input $j$ times a sum of zeros. The update therefore never moves all three logits up or down together, a move that softmax would ignore anyway ([Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) shows the shift property); it only shifts the classes against each other.
> 4. SGD: $X_B$ is $1 \times 3$, $E$ is $1 \times 3$, $\nabla J$ is $3 \times 3$. Batch: $X_B$ is $4 \times 3$, $E$ is $4 \times 3$, $\nabla J$ is $3 \times 3$. The gradient keeps the shape of $W$ whatever $B$ is, because the product $X_B^T E$ adds over the examples, the inner size.
> 5. Entry $(j, k)$ of the gradient, $x_j(\hat{y}_k - y_k)$ averaged over the batch, has the same form. What changed is that there are $K$ outputs, so each input has $K$ weights and $K$ errors, and the error comes from softmax instead of the sigmoid.
> 6. Logits with $W^{(1)}$: example 3 gets $(0.373, 0.793, 0.034)$ and example 4 gets $(0.618, 0.745, -0.163)$. $W^{(2)}$ has rows $(0.132, -0.131, 0.199)$, $(0.210, 0.034, -0.044)$, $(0.018, 0.081, 0.101)$. The loss on examples 3 and 4 falls from 1.454 to 1.089. On all four examples the loss goes 1.272, 1.263, 1.138 over the epoch's two iterations.
> 7. Forward, solid: $W$ and $X_B$ give $Z_B = X_B W$; softmax gives $\hat{Y}_B$; $\hat{Y}_B$ with $Y_B$ gives both the error $E = \hat{Y}_B - Y_B$ and the loss $J$. Backward, dashed: $E$ times $X_B^T$, divided by $B$, gives the gradient; minus $\eta$ times the gradient is added to $W$ to give the new $W$. Compare with the first figure.

## Figures

```html figure=graph
<svg viewBox="0 0 300 284" role="img" aria-label="One iteration of mini-batch SGD as a computational graph. On the left, solid arrows run down a chain of boxes: W and the batch X_B; the logits Z_B = X_B W; softmax gives Y-hat_B. The labels Y_B come in from the left and join Y-hat_B, and the pair feeds two boxes: the error E = Y-hat_B minus Y_B, highlighted, straight below, and the loss J at the bottom, reached by a line down the left side. On the right, dashed accent arrows run backward: from the error box to the gradient, X_B transpose times E over B; from the gradient, times minus eta and added to W, up to the new W, highlighted.">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="100.5" y="14" text-anchor="middle">forward</text>
  <text class="fig-note" x="238.5" y="14" text-anchor="middle">backward</text>
  <rect class="fig-box" id="graph-b0" x="36.5" y="22.5" width="128" height="38" rx="4"/>
  <text class="fig-note" x="100.5" y="38.0" text-anchor="middle">W, the weights</text>
  <text class="fig-note" x="100.5" y="53.0" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3"></tspan>, the batch</text>
  <rect class="fig-box" id="graph-b1" x="36.5" y="82.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="99.5" text-anchor="middle">Z<tspan dy="3">B</tspan><tspan dy="-3"></tspan> = X<tspan dy="3">B</tspan><tspan dy="-3"></tspan> W</text>
  <rect class="fig-box" id="graph-b2" x="36.5" y="134.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="151.5" text-anchor="middle">softmax: Ŷ<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="graph-hi" id="graph-b3" x="36.5" y="186.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="100.5" y="203.5" text-anchor="middle">E = Ŷ<tspan dy="3">B</tspan><tspan dy="-3"></tspan> − Y<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" id="graph-b4" x="36.5" y="238.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="255.5" text-anchor="middle">loss J</text>
  <path class="fig-line" d="M100.5 60.5 V82.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="fig-line" d="M100.5 108.5 V134.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="fig-line" d="M100.5 160.5 V186.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="fig-line" d="M8 173.5 H100.5"/>
  <path class="fig-line" d="M22 173.5 V251.5 H36.5" marker-end="url(#graph-arrow)" data-to="graph-b4"/>
  <circle class="fig-arrowhead" cx="22" cy="173.5" r="2.5"/>
  <circle class="fig-arrowhead" cx="100.5" cy="173.5" r="2.5"/>
  <text class="fig-note" x="8" y="167">Y<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="graph-hi" id="graph-w" x="184.5" y="22.5" width="108" height="38" rx="4"/>
  <text class="fig-text" x="238.5" y="38" text-anchor="middle">new W</text>
  <text class="fig-text" x="238.5" y="53" text-anchor="middle">W − eta × grad</text>
  <rect class="fig-box" id="graph-g" x="184.5" y="238.5" width="108" height="26" rx="4"/>
  <text class="fig-text" x="238.5" y="255.5" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3">ᵀ</tspan>E / B</text>
  <text class="fig-note" x="238.5" y="280" text-anchor="middle">gradient</text>
  <path class="graph-back" d="M164.5 199.5 H210 V238.5" marker-end="url(#graph-head)" data-to="graph-g"/>
  <path class="graph-back" d="M270 238.5 V60.5" marker-end="url(#graph-head)" data-to="graph-w"/>
  <text class="fig-note" x="264" y="150" text-anchor="end">× (−eta)</text>
</svg>
```

```html figure=setup
<svg viewBox="0 0 300 196" role="img" aria-label="On the left, the network: inputs 1, x1 and x2, each joined to three output neurons z1, z2 and z3. The connections into z1 and the neuron z1 are highlighted. On the right, the starting weights W(0), 3 rows by 3 columns: rows for the inputs 1, x1 and x2, columns for the classes 1, 2 and 3. Row 1 is 0.1, minus 0.1, 0.2; row x1 is 0.2, 0.1, minus 0.1; row x2 is minus 0.1, 0.2, 0.1. Column 1, highlighted, holds 0.1, 0.2 and minus 0.1, the weights on the connections into z1.">
  <style>.setup-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .setup-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .setup-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .setup-hiw { fill: none; stroke: var(--accent); stroke-width: 1.5; } .setup-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="setup-wire" d="M38.6 57.6 L107.4 94.4 M36.2 60.8 L109.8 139.2 M40.0 100.0 L106.0 100.0 M38.6 105.6 L107.4 142.4 M38.6 142.4 L107.4 105.6 M40.0 148.0 L106.0 148.0"/>
  <path class="setup-hiw" d="M40.0 52.0 L106.0 52.0 M38.6 94.4 L107.4 57.6 M36.2 139.2 L109.8 60.8"/>
  <circle class="setup-node" cx="28" cy="52" r="12"/>
  <text class="fig-note" x="28" y="56" text-anchor="middle">1</text>
  <circle class="setup-node" cx="28" cy="100" r="12"/>
  <text class="fig-note" x="27" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="28" cy="148" r="12"/>
  <text class="fig-note" x="27" y="152" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-hid" cx="118" cy="52" r="12"/>
  <text class="fig-text" x="117" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="118" cy="100" r="12"/>
  <text class="fig-note" x="117" y="104" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="118" cy="148" r="12"/>
  <text class="fig-note" x="117" y="152" text-anchor="middle">z<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="176" y="18">W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">class</text>
  <text class="fig-note" x="160" y="38" text-anchor="middle">input</text>
  <text class="fig-text" x="196" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="38" text-anchor="middle">3</text>
  <rect class="setup-col" x="179" y="44" width="34" height="112" rx="3"/>
  <path class="fig-line" d="M180 44 H176 V156 H180 M292 44 H296 V156 H292"/>
  <text class="fig-note" x="160" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="196" y="64" text-anchor="middle">0.1</text>
  <text class="fig-note" x="236" y="64" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="276" y="64" text-anchor="middle">0.2</text>
  <text class="fig-note" x="159" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="196" y="104" text-anchor="middle">0.2</text>
  <text class="fig-note" x="236" y="104" text-anchor="middle">0.1</text>
  <text class="fig-note" x="276" y="104" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="159" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="196" y="144" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="236" y="144" text-anchor="middle">0.2</text>
  <text class="fig-note" x="276" y="144" text-anchor="middle">0.1</text>
  <text class="fig-note" x="196" y="176" text-anchor="middle">class 1 weights</text>
  <text class="fig-note" x="292" y="192" text-anchor="end">top row: biases</text>
  <text class="fig-note" x="73" y="184" text-anchor="middle">eta = 0.1, B = 2</text>
</svg>
```

```html figure=logits
<svg viewBox="0 0 300 168" role="img" aria-label="X_B times W(0) equals Z_B. X_B is 2 by 3, with rows 1, 1, 2 and 1, 2, 1. W(0) is 3 by 3, with rows 0.1, minus 0.1, 0.2; 0.2, 0.1, minus 0.1; minus 0.1, 0.2, 0.1. Z_B is 2 by 3, with rows 0.1, 0.4, 0.3 and 0.4, 0.3, 0.1. Row 2 of X_B, column 2 of W(0) and the entry 0.3 of Z_B in row 2, column 2 are highlighted: 1 times minus 0.1 plus 2 times 0.1 plus 1 times 0.2 is 0.3.">
  <style>.logits-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="logits-hi" x="15" y="68" width="58" height="18" rx="3"/>
  <rect class="logits-hi" x="132" y="38" width="30" height="57" rx="3"/>
  <rect class="logits-hi" x="242" y="68" width="24" height="18" rx="3"/>
  <path class="fig-line" d="M16 46 H12 V90 H16 M72 46 H76 V90 H72"/>
  <path class="fig-line" d="M104 37 H100 V99 H104 M192 37 H196 V99 H192"/>
  <path class="fig-line" d="M218 46 H214 V90 H218 M290 46 H294 V90 H290"/>
  <text class="fig-text" x="44" y="24" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="148" y="24" text-anchor="middle">W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="254" y="24" text-anchor="middle">Z<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="63" text-anchor="middle">2</text>
  <text class="fig-text" x="24" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="64" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="54" text-anchor="middle">0.1</text>
  <text class="fig-text" x="147" y="54" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="178" y="54" text-anchor="middle">0.2</text>
  <text class="fig-note" x="116" y="72" text-anchor="middle">0.2</text>
  <text class="fig-text" x="147" y="72" text-anchor="middle">0.1</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="116" y="90" text-anchor="middle">−0.1</text>
  <text class="fig-text" x="147" y="90" text-anchor="middle">0.2</text>
  <text class="fig-note" x="178" y="90" text-anchor="middle">0.1</text>
  <text class="fig-note" x="228" y="63" text-anchor="middle">0.1</text>
  <text class="fig-note" x="254" y="63" text-anchor="middle">0.4</text>
  <text class="fig-note" x="280" y="63" text-anchor="middle">0.3</text>
  <text class="fig-note" x="228" y="81" text-anchor="middle">0.4</text>
  <text class="fig-text" x="254" y="81" text-anchor="middle">0.3</text>
  <text class="fig-note" x="280" y="81" text-anchor="middle">0.1</text>
  <text class="fig-note" x="88" y="72" text-anchor="middle">×</text>
  <text class="fig-note" x="205" y="72" text-anchor="middle">=</text>
  <text class="fig-note" x="44" y="118" text-anchor="middle">2 × 3</text>
  <text class="fig-note" x="148" y="118" text-anchor="middle">3 × 3</text>
  <text class="fig-note" x="254" y="118" text-anchor="middle">2 × 3</text>
  <text class="fig-note" x="150" y="142" text-anchor="middle">row 2 times column 2:</text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">1·(−0.1) + 2·0.1 + 1·0.2 = 0.3</text>
</svg>
```

```html figure=gradient
<svg viewBox="0 0 300 232" role="img" aria-label="One half times X_B transpose times E gives the gradient. X_B transpose is 3 by 2, with rows 1, 1; 1, 2; 2, 1. E is 2 by 3, one row per example: minus 0.720, 0.378, 0.342 for example 1 and 0.378, minus 0.658, 0.280 for example 2. The gradient is 3 by 3, rows bias, x1, x2 and columns classes 1, 2, 3: minus 0.171, minus 0.140, 0.311; 0.018, minus 0.469, 0.451; minus 0.531, 0.049, 0.482. Highlighted: row x1 of X_B transpose, which is 1, 2, column 1 of E, and the gradient entry 0.018: 1 times minus 0.720 plus 2 times 0.378, halved.">
  <style>.gradient-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="gradient-hi" x="46" y="59" width="40" height="18" rx="3"/>
  <rect class="gradient-hi" x="112" y="47" width="42" height="38" rx="3"/>
  <path class="fig-line" d="M48 37 H44 V99 H48 M84 37 H88 V99 H84"/>
  <path class="fig-line" d="M112 46 H108 V90 H112 M246 46 H250 V90 H246"/>
  <text class="fig-note" x="22" y="72" text-anchor="middle">1/2 ×</text>
  <text class="fig-text" x="66" y="24" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3">ᵀ</tspan></text>
  <text class="fig-text" x="180" y="24" text-anchor="middle">E</text>
  <text class="fig-note" x="56" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="54" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="76" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="56" y="90" text-anchor="middle">2</text>
  <text class="fig-note" x="76" y="90" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">×</text>
  <text class="fig-text" x="133" y="63" text-anchor="middle">−0.720</text>
  <text class="fig-note" x="180" y="63" text-anchor="middle">0.378</text>
  <text class="fig-note" x="226" y="63" text-anchor="middle">0.342</text>
  <text class="fig-note" x="256" y="63">ex 1</text>
  <text class="fig-text" x="133" y="81" text-anchor="middle">0.378</text>
  <text class="fig-note" x="180" y="81" text-anchor="middle">−0.658</text>
  <text class="fig-note" x="226" y="81" text-anchor="middle">0.280</text>
  <text class="fig-note" x="256" y="81">ex 2</text>
  <text class="fig-note" x="20" y="166" text-anchor="middle">=</text>
  <text class="fig-note" x="100" y="130" text-anchor="middle">class 1</text>
  <text class="fig-note" x="160" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="130" text-anchor="middle">3</text>
  <rect class="gradient-hi" x="79" y="157" width="42" height="18" rx="3"/>
  <path class="fig-line" d="M74 136 H70 V196 H74 M246 136 H250 V196 H246"/>
  <text class="fig-note" x="62" y="152" text-anchor="end">bias</text>
  <text class="fig-note" x="100" y="152" text-anchor="middle">−0.171</text>
  <text class="fig-note" x="160" y="152" text-anchor="middle">−0.140</text>
  <text class="fig-note" x="220" y="152" text-anchor="middle">0.311</text>
  <text class="fig-note" x="62" y="170" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="100" y="170" text-anchor="middle">0.018</text>
  <text class="fig-note" x="160" y="170" text-anchor="middle">−0.469</text>
  <text class="fig-note" x="220" y="170" text-anchor="middle">0.451</text>
  <text class="fig-note" x="62" y="188" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="100" y="188" text-anchor="middle">−0.531</text>
  <text class="fig-note" x="160" y="188" text-anchor="middle">0.049</text>
  <text class="fig-note" x="220" y="188" text-anchor="middle">0.482</text>
  <text class="fig-text" x="8" y="130">gradient</text>
  <text class="fig-note" x="150" y="210" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"> row times class 1 column:</tspan></text>
  <text class="fig-text" x="150" y="226" text-anchor="middle">(1·(−0.72) + 2·0.378)/2 = 0.018</text>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 192" role="img" aria-label="The new weights W(1) as a 3 by 3 grid, rows bias, x1, x2 and columns classes 1, 2, 3, each cell with its change from W(0). Bias row: 0.117 up 0.017, minus 0.086 up 0.014, 0.169 down 0.031. Row x1: 0.198 down 0.002, 0.147 up 0.047, minus 0.145 down 0.045. Row x2: minus 0.047 up 0.053, 0.195 down 0.005, 0.052 down 0.048. Column 1, class 1, is highlighted.">
  <style>.update-cell { fill: none; stroke: var(--muted); } .update-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="update-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">W<tspan dy="-4">(1)</tspan><tspan dy="4"></tspan>, and the change from W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="95.0" y="36" text-anchor="middle">class 1</text>
  <text class="fig-note" x="173.0" y="36" text-anchor="middle">class 2</text>
  <text class="fig-note" x="251.0" y="36" text-anchor="middle">class 3</text>
  <rect class="update-col" x="56.5" y="44.5" width="78" height="120"/>
  <text class="fig-note" x="48" y="68" text-anchor="end">bias</text>
  <text class="fig-text" x="95.0" y="61" text-anchor="middle">0.117</text>
  <text class="fig-text" x="101.0" y="77" text-anchor="middle">+0.017</text>
  <path class="fig-line" d="M73.0 79 V68" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="44.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="61" text-anchor="middle">−0.086</text>
  <text class="fig-note" x="179.0" y="77" text-anchor="middle">+0.014</text>
  <path class="fig-line" d="M151.0 79 V68" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="44.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="61" text-anchor="middle">0.169</text>
  <text class="fig-note" x="257.0" y="77" text-anchor="middle">−0.031</text>
  <path class="fig-line" d="M229.0 67 V78" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="48" y="108" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="95.0" y="101" text-anchor="middle">0.198</text>
  <text class="fig-text" x="101.0" y="117" text-anchor="middle">−0.002</text>
  <path class="fig-line" d="M73.0 107 V118" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="84.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="101" text-anchor="middle">0.147</text>
  <text class="fig-note" x="179.0" y="117" text-anchor="middle">+0.047</text>
  <path class="fig-line" d="M151.0 119 V108" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="84.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="101" text-anchor="middle">−0.145</text>
  <text class="fig-note" x="257.0" y="117" text-anchor="middle">−0.045</text>
  <path class="fig-line" d="M229.0 107 V118" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="48" y="148" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="95.0" y="141" text-anchor="middle">−0.047</text>
  <text class="fig-text" x="101.0" y="157" text-anchor="middle">+0.053</text>
  <path class="fig-line" d="M73.0 159 V148" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="124.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="141" text-anchor="middle">0.195</text>
  <text class="fig-note" x="179.0" y="157" text-anchor="middle">−0.005</text>
  <path class="fig-line" d="M151.0 147 V158" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="124.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="141" text-anchor="middle">0.052</text>
  <text class="fig-note" x="257.0" y="157" text-anchor="middle">−0.048</text>
  <path class="fig-line" d="M229.0 147 V158" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="150" y="184" text-anchor="middle">each row of changes adds to 0</text>
</svg>
```

```html figure=helped
<svg viewBox="0 0 300 188" role="img" aria-label="Bars of the chance the model gives each example's true class, before and after the step, on one scale from 0. Example 1, true class 1: 0.280 before, 0.316 after. Example 2, true class 2: 0.342 before, 0.372 after. A dashed line marks one third, the chance of a blind guess. The after bars are highlighted. The batch loss falls from 1.173 to 1.071.">
  <style>.helped-before { fill: none; stroke: var(--muted); stroke-width: 1.5; } .helped-after { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .helped-third { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="20">example 1, true class 1</text>
  <rect class="helped-before" x="72" y="28" width="112.0" height="16" data-value="0.28" data-dim="w"/>
  <rect class="helped-after" x="72" y="50" width="126.4" height="16" data-value="0.316" data-dim="w"/>
  <text class="fig-note" x="66" y="40" text-anchor="end">before</text>
  <text class="fig-text" x="66" y="62" text-anchor="end">after</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">0.280</text>
  <text class="fig-text" x="292" y="62" text-anchor="end">0.316</text>
  <text class="fig-note" x="8" y="92">example 2, true class 2</text>
  <rect class="helped-before" x="72" y="100" width="136.8" height="16" data-value="0.342" data-dim="w"/>
  <rect class="helped-after" x="72" y="122" width="148.8" height="16" data-value="0.372" data-dim="w"/>
  <text class="fig-note" x="66" y="112" text-anchor="end">before</text>
  <text class="fig-text" x="66" y="134" text-anchor="end">after</text>
  <text class="fig-note" x="292" y="112" text-anchor="end">0.342</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">0.372</text>
  <path class="fig-line" d="M72 24 V144"/>
  <path class="helped-third" d="M205.3 24 V144"/>
  <text class="fig-note" x="205.3" y="158" text-anchor="middle">1/3</text>
  <text class="fig-note" x="72" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="182" text-anchor="middle">batch loss 1.173, then 1.071</text>
</svg>
```
