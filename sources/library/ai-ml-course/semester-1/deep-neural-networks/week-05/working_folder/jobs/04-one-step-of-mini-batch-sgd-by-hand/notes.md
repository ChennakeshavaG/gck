# Facts for "One step of mini-batch SGD, by hand"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the multi-class model: logits, one-hot rows, $W$ with one column per class: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax, row by row on a batch, same number added to every logit changes nothing: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy, the loss of this same batch, $\log K$ for a blind guess: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- batch, stochastic, mini-batch compared; the same loop by hand for one sigmoid neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- binary cross-entropy, its slope: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- squared error, its slope by the chain rule: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- design matrix, gradient in matrix form, computational graph for linear regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- starting weights, when to stop: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- epoch, first met: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- partial derivative, chain rule, a refresher: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- one step by hand for linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/
- the three kinds for linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- validation set: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/

Later posts of this week, to be named as coming later:
- using the trained weights on a new example, the regions these four points give: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- the pieces joined, the Iris model in TensorFlow: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- pieces so far, one post each: weight matrix, softmax, categorical cross-entropy (links)
- training = one iteration repeated many times: small batch in, probabilities out, compare with labels, move every weight a little downhill
- by hand once: what each matrix in the update rule holds, why every shape fits, whether the step made the model better
- same loop as for one sigmoid neuron (link), and for linear regression (link)

## One iteration in one picture. Figure `graph`
- four stages:
  1. forward pass: batch times weights = logits (one score per class). softmax on each row = probabilities
  2. error: probabilities minus one-hot labels
  3. gradient: transposed batch times error, averaged over the batch. $\nabla J$: one slope per weight
  4. update: each weight moved against its slope, scaled by the learning rate $\eta$. new $W$ = the $W$ of the next iteration
- `graph`: computational graph. solid arrows forward: $W$ and $X_B$ to $Z_B = X_B W$, softmax to $\hat{Y}_B$, with $Y_B$ to the error $E$ (highlighted) and to the loss $J$. dashed arrows backward: $E$ to the gradient $X_B^T E / B$, times $-\eta$, added to $W$: new $W$. in the figure $\eta$ is written "eta", the gradient "grad"
- computational graph: chain of values, first drawn for linear regression (link)
- backward path starts at $E$, not at $J$: slope of each example's loss in its logits is exactly its row of $E$. derived further down this post

## Mini-batch, iterations and epochs
- mini-batch gradient descent: one update after each batch of $B$ examples, from their average gradient
- batch gradient descent: $B = N$. stochastic (SGD): $B = 1$ (links)
- mini-batch with a small batch is often also called SGD. hence "mini-batch SGD"
- **iteration**: one update of the weights, from one mini-batch
- epoch: one pass over all $N$ examples (link)

$$
\text{iterations per epoch} = \left\lceil \frac{N}{B} \right\rceil
$$

- brackets: round up to the next whole number. a last batch that is not full gets its own update. (condition: the last small batch is kept, not dropped; some programs drop it, then round down)
- $N = 60{,}000$ images, $B = 128$: $60000 / 128 = 468.75$, so 469 iterations. 468 full batches, last batch $60000 - 468 \times 128 = 96$ images. ten epochs: 4,690 updates
- example below: $N = 4$, $B = 2$, 2 iterations per epoch
- update for one mini-batch:

$$
W^{(t+1)} = W^{(t)} - \frac{\eta}{B} \, X_B^T \left( \hat{Y}_B - Y_B \right)
$$

- $t$: counts iterations. $W^{(0)}$: starting weights. $W^{(t)}$: weights before iteration $t$ counted from 0
- $\eta$ (eta): learning rate
- $X_B$: the batch's inputs, one row per example, a 1 in front. $B \times (d+1)$ for $d$ features
- $\hat{Y}_B$: predicted probabilities. $Y_B$: one-hot labels. both $B \times K$ for $K$ classes
- $W$: $(d+1) \times K$, one column per class
- training loop, Java, small matrix library assumed, in full:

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

- `b.size()`, not a fixed `B`: last, smaller batch stays an average too
- loss itself never in the loop: update needs only its gradient. loss computed separately, to watch it fall
- batch size, usual pattern, not a law:

| Batch size | Gains | Costs |
| --- | --- | --- |
| Small, 32 to 64 | fast iterations, many updates per epoch, often does well on new data | noisy gradients, graphics card partly idle |
| Medium, 128 to 256 | a balance; the usual place to start | may need tuning |
| Large, 512 to 1024 | steady gradients, graphics card used fully, each epoch finishes sooner | more memory, fewer updates per epoch, often more epochs to converge, may do worse on new data |

- only one batch in memory at a time, so a data set larger than memory can still be trained on (batches read from disk). condition: $B$ smaller than $N$

## The setup: four points, three classes. Figure `setup`
| Example | $x_1$ | $x_2$ | Class |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 2 | 1 | 2 |
| 3 | 2 | 3 | 1 |
| 4 | 3 | 2 | 3 |

- $K = 3$, $d = 2$, $N = 4$. $\eta = 0.1$, $B = 2$
- question: are the classes the labels? -> yes. class of an example = its label = the answer the model must learn to give
- as matrices:

$$
X = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 2 \end{bmatrix}, \quad Y = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}
$$

- $X$: design matrix, constant 1 in front for the bias. $Y$: single 1 per row, in the column of the class
- both $4 \times 3$, for different reasons: $X$ has bias plus two features, $Y$ has three classes
- starting weights:

$$
W^{(0)} = \begin{bmatrix} 0.1 & -0.1 & 0.2 \\ 0.2 & 0.1 & -0.1 \\ -0.1 & 0.2 & 0.1 \end{bmatrix}
$$

- rows: bias, $x_1$, $x_2$. columns: classes 1, 2, 3
- `setup`: left, inputs 1, $x_1$, $x_2$ joined to $z_1$, $z_2$, $z_3$; right, $W^{(0)}$. column 1 highlighted = the three connections into $z_1$
- question: why $3 \times 3$? -> two separate reasons. three rows: each class's neuron learns a bias and one weight per feature. three columns: three classes, one logit each. four features, three classes: $5 \times 3$
- question: must starting weights lie between 0 and 1? -> no. small random numbers of either sign. for example a normal distribution, mean 0, standard deviation 0.01, as for the Iris weights (link, in code)
- why not large: large weights give large logits (unless inputs are tiny). softmax then puts nearly all probability on one class picked by chance. confidently wrong start, first iterations spent undoing it
- starting at zero: works for this model, no hidden layer, as for week 4's single neuron. fails once there are hidden layers: neurons of one layer all stay alike (link, starting weights)
- first mini-batch: examples 1 and 2. in practice rows shuffled at the start of each epoch, so which two come first is random. here in order, to follow the numbers

$$
X_B = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix}, \quad Y_B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}
$$

## Step 1: the logits. Figure `logits`
- $Z_B = X_B W^{(0)}$. each entry: one row of $X_B$ times one column of $W^{(0)}$, pair by pair, added
- `logits`: the three matrices with sizes. row 2 of $X_B$, column 2 of $W^{(0)}$, entry 0.3 highlighted: $1 \cdot (-0.1) + 2 \cdot 0.1 + 1 \cdot 0.2 = 0.3$
- example 1, row $(1, 1, 2)$:

$$
\begin{aligned}
z_1 &= 0.1 + 0.2 - 0.2 = 0.1 \\
z_2 &= -0.1 + 0.1 + 0.4 = 0.4 \\
z_3 &= 0.2 - 0.1 + 0.2 = 0.3
\end{aligned}
$$

- example 2, row $(1, 2, 1)$:

$$
\begin{aligned}
z_1 &= 0.1 + 0.4 - 0.1 = 0.4 \\
z_2 &= -0.1 + 0.2 + 0.2 = 0.3 \\
z_3 &= 0.2 - 0.2 + 0.1 = 0.1
\end{aligned}
$$

$$
Z_B = \begin{bmatrix} 0.1 & 0.4 & 0.3 \\ 0.4 & 0.3 & 0.1 \end{bmatrix}
$$

- first term of every sum = the bias, top row of $W^{(0)}$ (row 0) times the 1 in front. so no separate "$+ b$": column of ones already brings it in
- sizes: $2 \times 3$ times $3 \times 3$ gives $2 \times 3$. one row per example, one column per class
- example 1's largest logit: class 2 (true 1). example 2's: class 1 (true 2). untrained model wrong on both

## Step 2: softmax on each row
- each row on its own: one row = one example, needs its own three probabilities adding to 1 (link)
- example 1:

$$
\begin{aligned}
e^{0.1} &= 1.105 \\
e^{0.4} &= 1.492 \\
e^{0.3} &= 1.350 \\
\text{sum} &= 3.947
\end{aligned}
$$

$$
\hat{y}^{(1)} = \left( \tfrac{1.105}{3.947},\; \tfrac{1.492}{3.947},\; \tfrac{1.350}{3.947} \right) = (0.280,\; 0.378,\; 0.342)
$$

- superscript in brackets on $\hat{y}$ = which example. on $W$ = which iteration
- example 2: same three logits in another order, so same three probabilities in that order: $(0.378, 0.342, 0.280)$

$$
\hat{Y}_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.378 & 0.342 & 0.280 \end{bmatrix}
$$

- question: rows are examples or classes? -> rows examples, columns classes
- question: "the batch" = which rows? -> these two. batch gradient descent: all four rows. SGD: one. later steps keep the same shapes with $B$ rows in place of 2, so one formula covers all three kinds
- loss on this batch (link, the loss): $-\log 0.280 = 1.273$, $-\log 0.342 = 1.073$, mean $J = 1.173$. $\log$ = natural logarithm
- blind guess, $\frac{1}{3}$ each: $\log 3 = 1.099$. so a little worse than guessing

## Step 3: the error and the gradient. Figure `gradient`
- error: predictions minus labels, entry by entry:

$$
\begin{aligned}
E &= \hat{Y}_B - Y_B \\
&= \begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.378 & -0.658 & 0.280 \end{bmatrix}
\end{aligned}
$$

- 1 subtracted in one place per row, the true class: $0.280 - 1 = -0.720$, $0.342 - 1 = -0.658$. so that entry negative, the others positive
- negative: this class's probability should go up. positive: should go down
- each row adds to 0: $\hat{y}$ and one-hot $y$ both add to 1
- $E$ is not the loss. it is the slope of the loss in the logits
- transpose of $X_B$: rows = inputs (bias, $x_1$, $x_2$), columns = the two examples:

$$
X_B^T = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 2 & 1 \end{bmatrix}
$$

- gradient: $X_B^T E$ divided by $B = 2$:

$$
\begin{aligned}
\nabla J &= \frac{1}{2} \begin{bmatrix} -0.342 & -0.280 & 0.622 \\ 0.036 & -0.938 & 0.902 \\ -1.062 & 0.098 & 0.964 \end{bmatrix} \\
&= \begin{bmatrix} -0.171 & -0.140 & 0.311 \\ 0.018 & -0.469 & 0.451 \\ -0.531 & 0.049 & 0.482 \end{bmatrix}
\end{aligned}
$$

- laid out like $W$: rows bias, $x_1$, $x_2$. columns classes 1, 2, 3
- entry for input $j$, class $k$: slope of the batch loss for that weight = average over the batch of input $j$ times class $k$'s error
- `gradient`: half of $X_B^T$ times $E$. highlighted: row $x_1$ of $X_B^T$, column 1 of $E$, entry 0.018
- that entry: example 1 has $x_1 = 1$, class 1 error $-0.720$. example 2 has $x_1 = 2$, class 1 error 0.378:

$$
\begin{aligned}
\tfrac{1}{2}\left(1 \cdot (-0.720) + 2 \cdot 0.378\right) &= \tfrac{1}{2}(0.036) \\
&= 0.018
\end{aligned}
$$

- sizes: $3 \times 2$ times $2 \times 3$ gives $3 \times 3$, the shape of $W$. must hold: gradient subtracted from $W$ entry by entry
- inner size 2 = number of examples. product adds over it. so $X_B^T E$ = sum over the batch, $\frac{1}{B}$ makes it an average
- question: is $\nabla$ the same as delta? -> no. $\nabla J$, "nabla J" = gradient of $J$, all its slopes together, one per weight. $\nabla$ = capital delta upside down. $\Delta$ (delta) = a change in a quantity: $\Delta W = W^{(1)} - W^{(0)}$. the two meet in the update: $\Delta W = -\eta \nabla J$

## Step 4: the update. Figure `update`
$$
\begin{aligned}
W^{(1)} &= W^{(0)} - 0.1 \, \nabla J \\
&= \begin{bmatrix} 0.117 & -0.086 & 0.169 \\ 0.198 & 0.147 & -0.145 \\ -0.047 & 0.195 & 0.052 \end{bmatrix}
\end{aligned}
$$

- one entry in full: bias of class 1: $0.1 - 0.1 \times (-0.171) = 0.117$
- each weight moves against its slope, by a tenth of it. negative slope raises the weight, positive lowers it
- `update`: grid of $W^{(1)}$, each cell with its change from $W^{(0)}$ and an arrow. class 1 column highlighted. each row of changes adds to 0
- class 1 column: bias $+0.017$, $x_1$ weight $-0.002$, $x_2$ weight $+0.053$
- example 1, true class 1, has $x_1 = 1$, $x_2 = 2$. its class 1 logit rises by (changes before rounding to three decimals)

$$
0.0171 - 0.0018 + 2 \times 0.0531 = 0.1215
$$

- from 0.1 to 0.222
- class 2 column: $x_1$ weight $+0.047$. example 2, true class 2, has $x_1 = 2$
- in general, each example adds to column $k$'s change its input row times $(y_k - \hat{y}_k)$: towards the examples of class $k$, away from the others

## Checking the step: the loss before and after. Figure `helped`
- question before the figure: should the loss on these two examples fall? should the model now get them right?
- `helped`: bars, probability given to the true class, before and after. example 1: 0.280 to 0.316. example 2: 0.342 to 0.372. dashed line at $\frac{1}{3}$. batch loss 1.173, then 1.071
- with $W^{(1)}$, the same two examples:

| Example | Logits | Probabilities |
| --- | --- | --- |
| 1 | 0.222, 0.451, 0.127 | 0.316, 0.397, 0.287 |
| 2 | 0.467, 0.403, $-0.070$ | 0.396, 0.372, 0.232 |

$$
\begin{aligned}
J &= \tfrac{1}{2} \left( -\log 0.3156 - \log 0.3718 \right) \\
&= \tfrac{1}{2}(1.153 + 0.989) = 1.071
\end{aligned}
$$

- answer: loss fell, 1.173 to 1.071. no predicted class changed: example 1 still largest at class 2, example 2 still at class 1. both still near $\frac{1}{3}$
- one small step moves the weights only a little. loss on all four examples: 1.272 to 1.263
- condition: a step lowers the loss of its own batch when $\eta$ is small enough. loss on the other examples may go either way

## Why no log appears
- question: loss has a log, step 3 has none. was categorical cross-entropy used? -> yes, through its gradient, which is all gradient descent needs. log is in 1.173 and 1.071. it cancels when the loss is differentiated
- one example, true class $t$, loss $\ell = -\log \hat{y}_t$. log of a fraction = log of top minus log of bottom. $\log e^{z_t} = z_t$:

$$
\begin{aligned}
\ell &= -\log \frac{e^{z_t}}{\sum_c e^{z_c}} \\
&= -z_t + \log \sum_{c=1}^{K} e^{z_c}
\end{aligned}
$$

- slope in one logit $z_k$, the others held fixed (partial derivative, link):
  - first term $-z_t$: slope $-1$ if $k = t$, else 0. = $-y_k$ for the one-hot label
  - second term: log of a sum $u = \sum_c e^{z_c}$. slope of $\log u$ is $1/u$. chain rule: times slope of $u$ in $z_k$, which is $e^{z_k}$, only one term of the sum holds $z_k$

$$
\begin{aligned}
\frac{\partial \ell}{\partial z_k} &= -y_k + \frac{e^{z_k}}{\sum_c e^{z_c}} \\
&= \hat{y}_k - y_k
\end{aligned}
$$

- the fraction = softmax again. log gone, prediction minus label left
- example 1: $(0.280 - 1, 0.378, 0.342) = (-0.720, 0.378, 0.342)$ = row 1 of $E$
- last link, logit to weight:

$$
z_k = w_{0,k} + w_{1,k} x_1 + w_{2,k} x_2
$$

- only $z_k$ holds $w_{j,k}$. slope of $z_k$ in $w_{j,k}$: $x_j$, with $x_0 = 1$ for the bias. chain rule:

$$
\frac{\partial \ell}{\partial w_{j,k}} = x_j \, (\hat{y}_k - y_k)
$$

- batch loss = average of the examples' losses, so its slope = average of their slopes. $X_B^T E$ adds $x_j (\hat{y}_k - y_k)$ over the examples. back to step 3:

$$
\nabla J = \frac{1}{B} X_B^T (\hat{Y}_B - Y_B)
$$

- same form, error times input, in three models:
  - linear output, squared error with the half in front (link, week 3; there the error is $y - \hat{y}$, with a plus in the update: same step)
  - sigmoid, binary cross-entropy (link)
  - softmax, categorical cross-entropy
- why: for sigmoid and softmax the slope of the output function cancels against the slope of the log. for a linear output that slope is 1, nothing to cancel
- condition: these pairs only. squared error on a sigmoid output keeps an extra factor $\hat{y}(1 - \hat{y})$

## The whole run in NumPy
- the four steps as code, same four points, same $W^{(0)}$, first batch = the batch worked above
- program in full, one block:

```python
import numpy as np

def softmax(Z):
    Z = Z - np.max(Z, axis=1, keepdims=True)      # largest logit of each row
    E = np.exp(Z)
    return E / np.sum(E, axis=1, keepdims=True)   # each row adds to 1

def loss(X, Y, W):
    Y_hat = softmax(X @ W)
    return -np.mean(np.sum(Y * np.log(Y_hat), axis=1))

X = np.array([[1, 1, 2], [1, 2, 1], [1, 2, 3], [1, 3, 2]])
labels = np.array([1, 2, 1, 3])
K = 3
Y = np.eye(K)[labels - 1]                         # one-hot rows, (N, K)
W = np.array([[0.1, -0.1, 0.2],
              [0.2, 0.1, -0.1],
              [-0.1, 0.2, 0.1]])                  # (d+1, K)
eta, B, epochs = 0.1, 2, 100

for epoch in range(epochs):
    for start in range(0, len(X), B):
        X_B = X[start:start + B]
        Y_B = Y[start:start + B]
        before = loss(X_B, Y_B, W)
        Y_hat = softmax(X_B @ W)                  # (B, K)
        grad = X_B.T @ (Y_hat - Y_B) / len(X_B)   # (d+1, K), same as W
        W = W - eta * grad
        if epoch == 0:
            print(f"batch loss {before:.4f} -> {loss(X_B, Y_B, W):.4f}")
            print(np.round(W, 3))

print(f"after {epochs} epochs, J on all: {loss(X, Y, W):.4f}")
pred = np.argmax(softmax(X @ W), axis=1) + 1      # classes count from 1
print("predicted:", pred, "true:", labels)
```

- prints:

```text
batch loss 1.1729 -> 1.0712
[[ 0.117 -0.086  0.169]
 [ 0.198  0.147 -0.145]
 [-0.047  0.195  0.052]]
batch loss 1.4539 -> 1.0895
[[ 0.132 -0.131  0.199]
 [ 0.209  0.034 -0.044]
 [ 0.018  0.081  0.101]]
after 100 epochs, J on all: 0.3014
predicted: [1 2 1 3] true: [1 2 1 3]
```

- "batch loss a -> b": loss on that batch before the update, and after it. first line = 1.173 and 1.071 worked by hand, with a fourth decimal. first matrix = $W^{(1)}$
- second pair of lines: batch of examples 3 and 4, starting from $W^{(1)}$
- line by line, step to code:

| Step | Code |
| --- | --- |
| logits, softmax | `softmax(X_B @ W)` |
| error | `Y_hat - Y_B` |
| gradient | `X_B.T @ (...) / len(X_B)` |
| update | `W = W - eta * grad` |
| predicted class | `np.argmax(..., axis=1) + 1` |

- `@`: matrix product. `*`: entry by entry
- `np.eye(K)[labels - 1]`: rows of the identity matrix picked by class number = one-hot rows. $-1$ because Python counts from 0
- `axis=1`: along each row, across the classes. `keepdims=True`: keeps the row sums as a column, $B \times 1$, so each row is divided by its own sum
- subtracting the largest logit first: output unchanged, nothing overflows (link, softmax)
- loss: `Y * np.log(Y_hat)` keeps one entry per row. sum over classes, mean over examples, minus sign
- no clip before the log: probabilities here never come near 0. a general program clips, or works from the logits (link, the loss)
- `len(X_B)`, not `B`: right for a smaller last batch too
- rows taken in order here, so the numbers match the hand work. real training shuffles each epoch: `order = rng.permutation(len(X))`, then batches cut from `order`. `rng = np.random.default_rng(0)`
- after 100 epochs (200 updates): all four training points right, loss 0.3014, down from 1.272. says nothing about new points (link, generalising)
- after the first epoch: all four points called class 1, 2 of 4 right, loss on all four 1.138

### Slips and what each one does
Each tried on the program above.

| Slip | What happens |
| --- | --- |
| `argmin` for `argmax` | training the same, but picks the least likely class: 0 of 4 right |
| `W + eta * grad` | climbs: first batch 1.1729 -> 1.2888 |
| `Y_B - Y_hat` with the minus kept | the same climb |
| no minus sign in the loss | prints $-1.1729$; the weights are still right |
| `axis=0` in the softmax sum | columns add to 1, not rows; first loss printed 0.7994 |
| `X_B @ (Y_hat - Y_B)`, transpose missing | error: sizes $2 \times 3$ and $2 \times 3$ do not fit |
| `keepdims=True` left out of the sum | error here: sizes (2, 3) and (2,) do not fit |
| no division by `len(X_B)` | a step $B$ times too large, 2 times here |

- `Y_B - Y_hat` is right only with a plus in the update
- `keepdims` left out when $B = K$: no error, wrong numbers. sizes happen to fit

## What happens next, and when to stop
- second iteration: next mini-batch, examples 3 and 4, with $W^{(1)}$. same four steps. nothing set up again. ends the first epoch
- next epoch: rows shuffled, cut into two new batches. pairs differ from epoch to epoch
- a step serves its own batch: after the second iteration loss on examples 1 and 2 is 1.186, up from 1.071, while loss on all four went 1.263 to 1.138
- question: when does it stop? -> the step never says. rule chosen in advance:
  - a fixed number of epochs
  - loss falls by less than a small amount from one epoch to the next
  - early stopping: hold back a validation set, rows not used for training (link). loss on it after each epoch. stop when it starts to rise (in practice, has not improved for a few epochs). keep the weights of the best epoch
- same rules as for one neuron (link, when to stop)
- next post: trained weights on a new example (link). last post of the week joins the pieces (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $N$, $B$ | "capital N", "capital B": examples in the data set, examples in one mini-batch |
| $K$, $d$ | "capital K", "d": number of classes, number of features |
| $\lceil N/B \rceil$ | "the ceiling of N over B": round up |
| $\eta$ | "eta": the learning rate |
| $W^{(t)}$ | "W at t": the weights after $t$ iterations, $(d+1) \times K$ |
| $X_B$ | "X B": the batch's inputs, $B \times (d+1)$ |
| $Z_B$ | "Z B": the batch's logits, $B \times K$ |
| $Y_B$, $\hat{Y}_B$ | "Y B", "Y hat B": one-hot labels, predicted probabilities, $B \times K$ |
| $E$ | "capital E": the error, $\hat{Y}_B - Y_B$ |
| $X_B^T$ | "X B transpose": rows and columns swapped |
| $J$, $\ell$ | "J", "ell": average loss of the batch, loss of one example |
| $\nabla J$ | "nabla J": the gradient, one slope per weight, the shape of $W$ |
| $\Delta W$ | "delta W": the change in $W$ |
| $\hat{y}^{(i)}$ | "y hat of example i": its row of probabilities |
| $w_{j,k}$ | "w j k": weight of input $j$ for class $k$ |
| $z_k$, $z_t$ | "z k", "z t": logit of class $k$, of the true class |
| $\frac{\partial \ell}{\partial z_k}$ | "the partial derivative of ell with respect to z k": slope of the loss in one logit |

## To remember
- one iteration: $Z_B = X_B W$; softmax on each row; $E = \hat{Y}_B - Y_B$; $\nabla J = \frac{1}{B} X_B^T E$; new $W$ is $W - \eta \nabla J$
- iteration = one update from one mini-batch. epoch = one pass over the data = $\lceil N/B \rceil$ iterations
- shapes: $X_B$ is $B \times (d+1)$. $Z_B$, $\hat{Y}_B$, $E$ are $B \times K$. $\nabla J$ is $(d+1) \times K$, the shape of $W$
- rows examples, columns classes
- slope of the loss through softmax, in the logits: $\hat{y} - y$. no log left. loss still the thing made smaller
- start: small random weights of either sign. check a step: loss before and after
- code: `axis=1` with `keepdims=True`, minus in the update, `argmax` for the class

## Test yourself
1. $N = 1000$, $B = 32$. iterations per epoch? examples in the last batch? -> $1000 / 32 = 31.25$, so 32. 31 full batches hold 992, last holds 8
2. from step 3's numbers: gradient entry for the weight from $x_2$ into class 3? -> example 1 has $x_2 = 2$, class 3 error 0.342. example 2 has $x_2 = 1$, 0.280. bottom right entry:

$$
\tfrac{1}{2}(2 \times 0.342 + 1 \times 0.280) = \tfrac{1}{2}(0.964) = 0.482
$$

3. add up each row of $\nabla J$. result, and why? -> 0 (bias row: $-0.171 - 0.140 + 0.311 = 0$). each row of $E$ adds to 0. entry $(j, k)$ = input $j$ times class $k$'s error, averaged. so sum across classes = average of input $j$ times 0. so the update never moves all three logits up or down together, which softmax would ignore anyway (link, softmax). it shifts the classes against each other
4. shapes of $X_B$, $E$, $\nabla J$ here with SGD ($B = 1$), and with batch ($B = 4$)? which stays the same, why? -> SGD: $1 \times 3$, $1 \times 3$, $3 \times 3$. batch: $4 \times 3$, $4 \times 3$, $3 \times 3$. gradient keeps the shape of $W$: the product adds over the examples, the inner size
5. one sigmoid neuron with binary cross-entropy: slope for $w_j$ is $(\hat{y} - y) x_j$ (link). which multi-class entry plays the same part, what changed? -> entry $(j, k)$, $x_j(\hat{y}_k - y_k)$ averaged over the batch. $K$ outputs, so each input has $K$ weights and $K$ errors. error from softmax, not the sigmoid
6. second iteration: examples 3 and 4 with $W^{(1)}$. logits? then $W^{(2)}$? -> (more than three decimals kept between steps) example 3: $(0.373, 0.793, 0.034)$. example 4: $(0.618, 0.745, -0.163)$. probabilities $(0.309, 0.471, 0.220)$ and $(0.386, 0.438, 0.177)$. $W^{(2)}$ rows $(0.132, -0.131, 0.199)$, $(0.209, 0.034, -0.044)$, $(0.018, 0.081, 0.101)$. loss on examples 3 and 4: 1.454 to 1.089. on all four, over the epoch: 1.272, 1.263, 1.138
7. three blanks to fill, and say what breaks if the first is 0:

```python
S = np.sum(E, axis=___, keepdims=True)
grad = X_B.T @ (______) / len(X_B)
pred = np.______(Y_hat, axis=1)
```

-> `1`, `Y_hat - Y_B`, `argmax`. with `axis=0` each column adds to 1 in place of each row, so an example's three numbers are no longer probabilities. (`E` in this code: the exponentials inside softmax, not the error)
8. draw the graph of one iteration from memory, forward and backward arrows, what each box holds -> forward, solid: $W$ and $X_B$ give $Z_B = X_B W$; softmax gives $\hat{Y}_B$; with $Y_B$ it gives the error $E = \hat{Y}_B - Y_B$ and the loss $J$. backward, dashed: $X_B^T E / B$ = gradient; times $-\eta$, added to $W$ = new $W$. compare with the first figure
