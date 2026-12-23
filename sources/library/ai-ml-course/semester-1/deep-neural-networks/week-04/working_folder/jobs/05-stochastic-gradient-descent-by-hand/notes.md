# Facts for "Batch, stochastic and mini-batch, and SGD worked by hand"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the post before: binary cross-entropy, its slope $(\hat{y} - y)\,x$, why the sigmoid's slope cancels, the bowl: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- the sigmoid, logistic regression as one neuron, the constant input 1 for the bias, the 0.5 threshold: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- one batch step by hand for linear regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/
- design matrix, gradient in matrix form, computational graph and NumPy loop for linear regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- the update rule, the error written the other way round: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- learning rate, bowl: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- epoch and update: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- when to stop, scaling features in this subject: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- the perceptron rule, one example at a time: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- the three kinds for linear regression, shuffling, the last batch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- online learning: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- a penalty on large weights: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/

Later posts, to be named as coming later:
- scoring a classifier, moving the threshold (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- a step of mini-batch SGD by hand, many classes (week 5): /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- why large inputs make the sigmoid saturate, this neuron in TensorFlow (week 5): /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- neuron complete: weighted sum, sigmoid, binary cross-entropy (BCE) as the loss. slope of the loss for one example $(\hat{y} - y)\,x$ (link, post before)
- update rule, same as before:

$$
w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial J}{\partial w}
$$

- $\eta$ (eta): learning rate. $\partial J / \partial w$: gradient, the slope of the cost $J$ for each weight
- same rule for any loss with a slope: mean squared error for regression, BCE for two classes, categorical cross-entropy for many (week 5)
- left open by the rule: how many examples go into one gradient before the weights move
- here: the three answers. then two updates by hand, one example each. then the same updates in NumPy

## Three kinds, one difference. Figure `strip`
- same gradient formula in all three. only difference: when the weights are updated (link, the three kinds for linear regression)
- **batch gradient descent**: average the gradients of all $N$ records, then one update (link, matrix form)
- **stochastic gradient descent (SGD)**: one record picked at random, update at once from that record alone, then another. "stochastic" = random
- **mini-batch gradient descent**: records cut into batches of $B$ records. $B$: **batch size**. one update per batch, from the average gradient of its records
- gradient descent worked in week 3 and on the three patients (links): batch. perceptron rule of week 2 (link): already one example at a time, like SGD
- epoch: one pass over all $N$ records (link)
- 100 records: an epoch = 1 update for batch, 100 for SGD, 4 for mini-batch with $B = 25$
- `strip`: one pass over 100 records, cut three ways. highlighted part = what one update reads. short marks under a strip = updates

## Why batch is slow and SGD is noisy. Figure `paths`
- question: a million records. how much work before batch makes its first move? -> $\hat{y} - y$ for all million, average, one update. every small move costs a full pass. SGD: a million updates in the same pass
- many records alike: most of the batch pass computes nearly the same slope again
- `paths`: the three kinds on one bowl from above, rings of equal cost. batch smooth to the minimum. SGD zigzags, keeps moving around the minimum. mini-batch wobbles a little
- batch: **deterministic**. same data, same starting weights, same learning rate: same path every time
- cost of this neuron: one bowl (link, post before). so batch with a small enough learning rate lowers the cost at every update, slowly
- SGD: **noisy** path. one record's slope = only an estimate of the average slope. different random picks, different path
- near the minimum, fixed learning rate: SGD updates do not shrink to nothing, unless every single record's slope does. so it ends close to the bottom, not on it. accepted for speed
- made-up illustration: final loss 0.08 batch, 0.09 mini-batch, 0.10 SGD
- one SGD update: quick, one record. usually more updates than batch, but can get near the minimum in fewer passes: $N$ updates a pass against 1

| SGD gains | SGD costs |
| --- | --- |
| fast update: one record | path not smooth |
| little memory: one record at a time, data too large to hold still trains | more sensitive to the learning rate |
| **online learning**: update as each new record arrives (link) | may keep moving around the minimum |
| noise can carry training out of a narrow dip, thought to help on new data | more care in choosing settings |
| scales to very large data | |

- escaping a narrow dip: not for this neuron, one bowl, no smaller dips. matters for deep networks, whose cost has many

## Mini-batch, the kind used in practice
- average over $B$ records: much steadier slope than one record, far cheaper than all $N$. path close to batch's, small wobble
- used for nearly all neural network training
- question: how are the batches picked? -> fix $B$ first. one size for the whole run. not a batch of 5, then 8, then 16
- 100 records: $B = 25$ gives 4 batches, $B = 10$ gives 10, $B = 5$ gives 20
- common sizes 16, 32, 64, 128, 256. larger ones when the machine has more memory. powers of 2 by convention, suits how graphics cards lay out memory. any size works
- records shuffled each epoch, before the cut. $N$ not a multiple of $B$: last batch smaller, or dropped (link, linear regression)
- another way to pick at random: draw a record at every step. one can come up twice before another comes up once. both ways are called SGD
- SGD as a Java loop, small vector library assumed, shuffle each epoch then each record once. in full:

```java
double[] w = new double[d + 1];                    // start at zero
for (int epoch = 0; epoch < epochs; epoch++) {
    Collections.shuffle(rows, random);             // a new order every epoch
    for (Row r : rows) {
        double yHat = sigmoid(dot(w, r.x));        // forward pass
        double e = yHat - r.y;                     // error
        for (int j = 0; j <= d; j++) {
            w[j] -= eta * e * r.x[j];              // slope e * x_j, one step
        }
    }
    // optional: compute J(w) on all rows to watch progress
}
```

- error here $e = \hat{y} - y$, prediction minus label, so a minus in the update. week 3: $y - \hat{y}$, so a plus. same step (link, update rule)
- `r.x[0]` is the constant 1, so the bias is updated in the same loop
- mini-batch: only the inner loop changes. add up $e \cdot x$ over $B$ rows, divide by $B$, then update. batch: the same with $B = N$

## The worked example: four students
| Student | Hours, $x_1$ | Passed, $y$ |
| --- | --- | --- |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| 3 | 3 | 1 |
| 4 | 4 | 1 |

- question: why a column of ones in $X$? -> the input that the bias $w_0$ multiplies. so $z = w_0 \cdot 1 + w_1 x_1$ is one dot product (link, sigmoid post)

$$
X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{bmatrix}, \quad y = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}
$$

- $w = (w_0, w_1)$, bias first. $N = 4$, $\eta = 0.5$, start $w^{(0)} = (0, 0)$. superscript on $w$ counts updates
- both weights 0: every $z = 0$, every $\hat{y} = \sigma(0) = 0.5$
- question: 0.5 because there are two classes? -> no. from the formula: $e^0 = 1$, so $\sigma(0) = 1/(1 + 1) = 0.5$
- loss of each student $-\log 0.5 = 0.693$, so cost on all four $J = 0.693$. $\log$ = natural logarithm
- starting at zero is fine for a single neuron like this one, not for a network with hidden layers

## Step 1, on student 1. Figure `step1`
- first pick: student 1. 1 hour, failed. $x = (1, 1)$, $y = 0$
- four moves in every SGD step: forward pass, error, gradient, update
- `step1`: the four moves with all numbers, new weights highlighted

$$
\begin{aligned}
z &= 0 \cdot 1 + 0 \cdot 1 = 0 \\
\hat{y} &= \sigma(0) = 0.5 \\
e &= 0.5 - 0 = 0.5 \\
e\,x &= 0.5 \times (1, 1) = (0.5, 0.5) \\
w^{(1)} &= (0, 0) - 0.5 \times (0.5, 0.5) \\
&= (-0.25, -0.25)
\end{aligned}
$$

- forward pass and error: one number each. gradient: that one error times each input = one slope per weight
- bias input always 1, so its slope = the error itself. weight on hours: error times hours
- effect on all four, scores $z = -0.25 - 0.25\,x_1$:

| Student | $z$ | $\hat{y}$ |
| --- | --- | --- |
| 1 | $-0.5$ | 0.378 |
| 2 | $-0.75$ | 0.321 |
| 3 | $-1$ | 0.269 |
| 4 | $-1.25$ | 0.223 |

- all four fell from 0.5. students 3 and 4 passed and should have risen. model now says everyone fails

## Step 2, on student 3. Figure `step2`
- second pick: student 3. 3 hours, passed. $x = (1, 3)$, $y = 1$
- question before the figure: error positive or negative? will the two weights rise or fall?
- `step2`: same layout as `step1`

$$
\begin{aligned}
z &= -0.25 - 0.25 \times 3 = -1 \\
\hat{y} &= \sigma(-1) = 0.269 \\
e &= 0.269 - 1 = -0.731 \\
e\,x &= (-0.731, -2.193) \\
w^{(2)} &= (0.116, 0.847)
\end{aligned}
$$

- prediction too low for a pass: error negative. subtracting a negative gradient raises both weights
- weight on hours rises three times as much as the bias: its input is 3
- effect on all four:

| Student | $z$ | $\hat{y}$ |
| --- | --- | --- |
| 1 | 0.962 | 0.724 |
| 2 | 1.809 | 0.859 |
| 3 | 2.655 | 0.934 |
| 4 | 3.502 | 0.971 |

- (weights kept unrounded between steps. with the rounded weights the third decimal of $z$ differs a little)

## Checking progress after two steps. Figure `twosteps`
- heading "Checking progress after two steps" must stay exactly so: two other posts link to it
- `twosteps`: the four predictions at the start, after step 1, after step 2. squares failed, triangles passed. filled = right side of 0.5, accent outline = wrong side
- students 1 and 2, who failed, did not move towards 0: now 0.724 and 0.859, further away than at the start. all four predicted to pass
- why. step on student $i$ changes the weights by $-\eta e\,(1, h_i)$. $h_i$: hours of student $i$. $e$: that student's error. so the score of any student $k$ changes by:

$$
\Delta z_k = -\eta \, e \, (1 + h_i h_k)
$$

- $\Delta$ (delta): change in. 1 comes from the bias, $h_i h_k$ from the weight on hours
- hours positive, so $1 + h_i h_k$ positive. sign of $e$ alone sets the direction, for all four. $e = 0.5$ in step 1: every score fell. $e = -0.731$ in step 2: every score rose. only the size differs, larger for more hours
- score up, prediction up: the sigmoid always increases
- deeper: several features. $h_i h_k$ becomes the dot product of the two students' features. factor still positive while every feature is zero or more
- deeper: predictions split only when that dot product is below $-1$ for some row. needs features that can be negative, for example hours measured from the average. then one step moves some up, others down
- each step helped the student it used: student 1's loss 0.693 to 0.474. student 3's 1.313 to 0.068
- cost on all four: 0.693, then 0.919 after step 1, then 0.836 after step 2
- normal for SGD: a step serves one example, can make the others worse. cost on all the data goes up and down from step to step, falls over many steps. condition: learning rate not too large

## Over many epochs. Figures `loss`, `epochs`
- repeatable run: every epoch in the order 1, 3, 2, 4. first two updates = the two steps above. (real SGD: new order each epoch)
- `loss`: cost on all four after each of the first 20 updates, five epochs. jumps at every update. highlighted = end of each epoch
- end of epoch 1: 0.969, higher than the start. then 0.829, 0.703, 0.599, 0.514
- `epochs`: the curve after epochs 1, 5, 11, 50. dashed line 0.5. the two who failed come below it one at a time. all four right after epoch 11
- weights and cost:

| After epoch | $w = (w_0, w_1)$ | Cost, right |
| --- | --- | --- |
| 1 | $(-0.019, 1.168)$ | 0.969, 2 of 4 |
| 5 | $(-1.648, 1.375)$ | 0.514, 3 of 4 |
| 11 | $(-3.159, 1.577)$ | 0.277, 4 of 4 |
| 50 | $(-6.874, 2.727)$ | 0.122, 4 of 4 |

- predictions for students 1 to 4 at those moments: epoch 1: 0.759, 0.910, 0.970, 0.991. epoch 5: 0.432, 0.751, 0.922, 0.979. epoch 11: 0.171, 0.499, 0.828, 0.959. epoch 50: 0.016, 0.195, 0.787, 0.983. (at most three columns per table: a second table or a list)
- epoch 11: student 2 at 0.499, just under 0.5
- decision boundary: where $z = 0$, at $x_1 = -w_0 / w_1$ hours. 2.0 after epoch 11, 2.52 after epoch 50, about 2.5 from then on: halfway between the two pairs
- same 50 passes with batch, same rate: 50 updates, $w = (-2.544, 1.180)$, cost 0.314. SGD: 200 updates, cost 0.122
- these four can be split perfectly: any boundary between 2 and 3 hours gets all right. then the cost has no lowest point. larger weights = steeper S = every prediction closer to its label = cost closer to 0. weights grow as long as training runs
- 200 epochs: $w = (-11.46, 4.60)$, cost 0.048
- in practice: stop after a set number of epochs, or when the cost hardly falls (link, when to stop). or a penalty on large weights keeps them finite (link, regularization)
- scale the features first when they are large, for this neuron too: large inputs give large scores, where the sigmoid is flat (link, week 5). hours 1 to 4: small enough as they are

## The same neuron in NumPy
- one training function covers all three kinds: $B = 1$ is SGD, $B = N$ is batch, between is mini-batch
- same four students, same $\eta = 0.5$, order 1, 3, 2, 4. first two SGD updates = steps 1 and 2 above
- program in full, one block:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def cost(X, y, w):
    y_hat = sigmoid(X @ w)
    return -np.mean(y * np.log(y_hat)
                    + (1 - y) * np.log(1 - y_hat))

def predict(X, w, threshold=0.5):
    return (sigmoid(X @ w) >= threshold).astype(int)

def train(X, y, order, eta, B, epochs, show=0):
    w = np.zeros(X.shape[1])               # (d+1,)
    updates = 0
    for epoch in range(epochs):
        for start in range(0, len(X), B):
            rows = order[start:start + B]
            X_B, y_B = X[rows], y[rows]
            y_hat = sigmoid(X_B @ w)       # (B,)
            error = y_hat - y_B            # (B,)
            grad = X_B.T @ error / len(y_B)    # (d+1,)
            w = w - eta * grad
            updates += 1
            if updates <= show:
                print(f"update {updates}:", np.round(w, 3),
                      f"J = {cost(X, y, w):.3f}")
    return w

X = np.array([[1, 1], [1, 2], [1, 3], [1, 4]])
y = np.array([0, 0, 1, 1])
order = np.array([0, 2, 1, 3])             # students 1, 3, 2, 4

print(f"start: J = {cost(X, y, np.zeros(2)):.3f}")
for name, B in [("SGD", 1), ("batch", 4)]:
    print(name)
    train(X, y, order, 0.5, B, 1, show=2)
    w = train(X, y, order, 0.5, B, 50)
    print("50 epochs:", np.round(w, 3),
          f"J = {cost(X, y, w):.3f}")
    print("predicted:", predict(X, w), "true:", y)
```

- prints:

```text
start: J = 0.693
SGD
update 1: [-0.25 -0.25] J = 0.919
update 2: [0.116 0.847] J = 0.836
50 epochs: [-6.874  2.727] J = 0.122
predicted: [0 0 1 1] true: [0 0 1 1]
batch
update 1: [0.   0.25] J = 0.625
50 epochs: [-2.544  1.18 ] J = 0.314
predicted: [0 0 1 1] true: [0 0 1 1]
```

- each update line: new weights, then the cost on all four. SGD lines: $(-0.25, -0.25)$ and 0.919, $(0.116, 0.847)$ and 0.836, as by hand
- batch update 1: $(0, 0.25)$, cost 0.625. all four rows in one gradient, cost falls (worked by hand in a question below)
- `50 epochs` lines: 200 SGD updates, 50 batch updates. costs 0.122 and 0.314
- with $B = 2$: first update also $(0, 0.25)$. after 50 epochs, 100 updates: $w = (-3.958, 1.611)$, cost 0.228. between the two
- step to code:

| Step | Code |
| --- | --- |
| score, sigmoid | `sigmoid(X_B @ w)` |
| error | `y_hat - y_B` |
| gradient | `X_B.T @ error / len(y_B)` |
| update | `w = w - eta * grad` |
| predicted class | `(... >= threshold).astype(int)` |

- `@`: matrix product. `np.dot(X, w)` does the same here. `*`: entry by entry
- `X.shape[1]`: number of columns, $d + 1$. one weight per column, bias first
- shapes: `X_B` $B \times (d+1)$. `y_hat`, `y_B`, `error` $B$ numbers. `grad` $d + 1$ numbers, same as `w`
- `X_B.T @ error`: row $j$ of $X_B^T$ holds input $j$ for every row of the batch, so the product adds error times input over the batch. `/ len(y_B)` makes it an average (link, matrix form)
- in matrix form:

$$
w \leftarrow w - \frac{\eta}{B} \, X_B^T (\hat{y}_B - y_B)
$$

- `len(y_B)`, not `B`: still an average when the last batch is smaller
- `order[start:start + B]`: row numbers of one batch. rows counted from 0, so 0, 2, 1, 3 = students 1, 3, 2, 4
- fixed order only so the numbers match the hand work. real training: new order at the start of each epoch, `order = rng.permutation(len(X))` with `rng = np.random.default_rng(0)` made once
- `cost`: $-\frac{1}{N}$ times the sum of both terms. `np.mean` does the sum and the $\frac{1}{N}$. training never uses it: only its gradient. printed to watch progress
- compared with week 3's linear loop (link): the sigmoid around `X @ w`, and BCE for the cost. gradient and update lines the same
- predicted class: 1 when $\hat{y} \ge 0.5$. `astype(int)`: True to 1, False to 0. raising the threshold gives fewer 1s (link, next post)
- right on the four training rows. says nothing about new students (link, next post)
- $\hat{y}$ rounded to exactly 0 or 1 by the computer: $\log 0$, cost becomes inf or nan. does not happen in this run. general programs clip first: `np.clip(y_hat, 1e-12, 1 - 1e-12)`

### Slips and what each one does
Each tried on the program above. The training data and settings unchanged.

| Slip | What happens |
| --- | --- |
| `w + eta * grad` | climbs: batch cost 0.693 -> 0.875 after one update, 80.4 after 50 |
| `y_B - y_hat` with the minus kept | the same climb |
| `y_hat + y_B` for the error | never negative, so both weights only fall; all four predicted to fail |
| `X_B @ error`, transpose missing | SGD and batch stop with an error: sizes do not fit |
| `1 - np.exp(-z)` in the sigmoid | divides by 0 at $z = 0$; weights become infinite at once |
| `np.exp(z)` in the sigmoid | the S is turned over; the updates climb |
| sigmoid left out of `y_hat` | numbers outside 0 to 1; the weights blow up at this rate |
| no minus sign in the cost | prints $-0.693$; the weights are still right |
| one half of the cost missing | starts at 0.347, not 0.693; more below |
| no division by `len(y_B)` | a step $B$ times too large; no effect at $B = 1$ |
| `<` for `>=` in `predict` | every class swapped: 0 of 4 right |
| `X @ w >= 0.5`, sigmoid missing in `predict` | cuts at chance 0.622, not 0.5; these four stay right, others may not |

- which sign is right depends on the error. $\hat{y} - y$: minus in the update. $y - \hat{y}$: plus. look at the error line before the update line. perceptron rule: $y - \hat{y}$ and a plus (link)
- transpose missing with $B = 2$: `X_B` is $2 \times 2$, sizes happen to fit, no error message, wrong gradient. (first update right by coincidence, second already different: $(-0.021, 0.363)$, correct is $(-0.088, 0.208)$.) condition for silence: $B = d + 1$
- half of the cost missing, two cases:
  - only $y \log \hat{y}$ kept, gradient line written out as here: weights unchanged, only the printed number is wrong. failed students cost nothing in it
  - gradient taken from that incomplete cost, as a library does automatically: only passed students push. every push is towards 1. nothing penalises a high chance for a failed student. 1000 batch updates: predictions 0.947, 0.994, 0.999, 1.000, everyone passes, while the incomplete cost looks excellent, 0.0002. true cost 2.01
  - so without the $(1 - y)\log(1 - \hat{y})$ half the model leans to class 1. without the other half, to class 0
- quick check of any such program, starting at zero weights: first cost $\log 2 = 0.693$, whatever the labels

## Try it. Demo `sgd`
- same neuron, same four students, canvas
- buttons: "one step" picks a student at random, updates from that one. "one epoch" shuffles the four, one step on each. "start again". learning rate track 0.05 to 4, starts at 0.5. a new rate starts again
- upper panel: curve and four predictions. orange squares failed, blue triangles passed. filled = right, red outline = wrong. lower panel: cost on all four after every update
- to try: before each "one step", predict which way all four predictions will move. then "one epoch" until all four are filled, count the epochs. then rates 4 and 0.05, compare the cost lines
- to expect (400 random runs each): at 0.5, all four right first after about 7 to 14 epochs. at 0.05: about 80 epochs, cost line creeps down with small bumps. at 4: about 3 to 13 epochs, but the cost jumps far above its start on the way (off the top of the panel, which ends at 1.5)

## One step as a computational graph. Figure `graph`
- `graph`: step 2 with its values. solid arrows forward: $w$ and $x$ to $z = -1$, sigmoid to $\hat{y} = 0.269$, with $y = 1$ to the error $e = -0.731$, and the loss 1.313. dashed arrows backward: $e$ times $x$ = gradient. gradient times $-\eta$, plus the old $w$ = new $w$, highlighted. in the figure $\eta$ is written "eta"
- backward path starts at $e$, not at the loss: slope of the loss times slope of the sigmoid = exactly $e$ (link, post before)
- week 3's graph for linear regression (link) with one box more, the sigmoid. signs the other way round there, error was $y - \hat{y}$
- week 3's graph: all $N$ examples at once. one SGD step: one example. so each step is much cheaper
- next in this line: a mini-batch step with many classes (link, week 5)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $N$, $B$ | "capital N", "capital B": records in the data, records in one batch |
| $d$ | "d": number of features |
| $\eta$ | "eta": the learning rate |
| $w^{(t)}$ | "w at t": the weights after $t$ updates |
| $w_0$, $w_1$ | "w zero", "w one": the bias, the weight on hours |
| $z$ | "z": the weighted sum, the score |
| $\sigma(z)$ | "sigma of z": the sigmoid |
| $\hat{y}$ | "y hat": the predicted chance of class 1 |
| $e$ | "e": the error, $\hat{y} - y$. in $e^{-z}$ it is the number 2.718 |
| $J$ | "J": the cost, average loss over all $N$ records |
| $\partial J / \partial w$ | "partial J by partial w": the gradient, one slope per weight |
| $h_i$ | "h i": hours of student $i$ |
| $\Delta z_k$ | "delta z k": change in the score of student $k$ |
| $X_B$, $y_B$ | "X B", "y B": inputs and labels of one batch, one row per record |

## To remember
- three kinds, same gradient, different moment of update: after all $N$ records, after one random record, after each batch of $B$
- batch: smooth, deterministic, slow on large data. SGD: fast updates, little memory, learns online, noisy, keeps moving around the minimum. mini-batch, $B$ usually a power of 2: the usual choice
- one SGD step: forward pass, error $e = \hat{y} - y$, gradient $e\,x$, update $w \leftarrow w - \eta\, e\, x$
- one positive feature: one step moves every prediction the same way. cost on all the data can rise after a step, falls over epochs when the rate is not too large
- four students: all right after epoch 11, boundary settles near 2.5 hours. data that can be split perfectly: weights grow without end, so training is stopped
- code: `1 + np.exp(-z)`, both halves of the cost with a minus in front, `X.T @ (y_hat - y) / N`, minus in the update, `>= 0.5`. first cost from zero weights: 0.693

## Test yourself
1. third SGD step from $w^{(2)} = (0.116, 0.847)$ on student 2 (2 hours, failed). $\hat{y}$, error, gradient, $w^{(3)}$? first: which way will all four predictions move? -> failed and predicted above 0: error positive, all four fall. $z = 0.116 + 0.847 \times 2 = 1.810$. $\hat{y} = 0.859$. error 0.859. gradient $(0.859, 1.719)$. $0.116 - 0.430 = -0.314$. $0.847 - 0.859 = -0.012$. $w^{(3)} = (-0.314, -0.012)$. ($-0.013$ when $w^{(2)}$ is not rounded.) predictions 0.419, 0.416, 0.413, 0.410: everyone now predicted to fail
2. mini-batch, $B = 2$, order 1, 3, 2, 4. updates per epoch? who shares a batch? first update from $w = (0, 0)$, $\eta = 0.5$? -> two. students 1 and 3, then 2 and 4. errors in the first batch 0.5 and $-0.5$. bias slope: average, 0. weight slope: $(0.5 \times 1 - 0.5 \times 3)/2 = -0.5$. $w = (0, 0.25)$. same as the full batch step (next question): with these numbers the pair happens to average out like all four
3. one batch step on all four from $w = (0, 0)$, $\eta = 0.5$. compare with SGD's step 1 -> errors 0.5, 0.5, $-0.5$, $-0.5$. bias slope 0. weight slope $(0.5 + 1 - 1.5 - 2)/4 = -0.5$. $w = (0, 0.25)$. cost 0.693 to 0.625. four gradients for one update that lowered the cost. SGD: one gradient, cost up to 0.919
4. which kind fits, and why? (a) sign-in events arriving one at a time. (b) ten million images on a graphics card. (c) 500 rows, every run must give exactly the same weights -> (a) SGD: updates from each record as it arrives, online learning. (b) mini-batch: data does not fit in memory at once, a batch of say 64 uses the card well, steadier slope than one image. (c) batch: deterministic with the same start, and a full pass over 500 rows is cheap
5. step 1 used a student who failed, yet the chances of the two who passed fell too. why? what data would let one step move some up and others down? -> every score changes by $-\eta e (1 + h_i h_k)$, hours positive, so all changes have the sign of $-e$. $e = 0.5$: all fell. features that can be negative, for example hours measured from the average: the dot product can fall below $-1$ for some rows, those move the other way
6. two features and a bias. $w = (-1, 0.5, 0.25)$, one example with $x_1 = 2$, $x_2 = 4$, $y = 1$, $\eta = 0.1$. score, chance, gradient, new weights? class at threshold 0.5, and at 0.8? -> $x = (1, 2, 4)$

$$
\begin{aligned}
z &= -1 + 1 + 1 = 1 \\
\hat{y} &= \sigma(1) = 0.731 \\
e &= 0.731 - 1 = -0.269 \\
e\,x &= (-0.269, -0.538, -1.076) \\
w &= (-0.973, 0.554, 0.358)
\end{aligned}
$$

class 1 at 0.5, class 0 at 0.8. (classes from the chance before the update.) loss of this example 0.313 to 0.190 after the step
7. fill the five blanks:

```python
def sigmoid(z):
    return ______
y_pred = sigmoid(np.dot(X_batch, weights))
gradient = np.dot(______, ______) / len(y_batch)
weights = weights ______ lr * gradient
classes = (sigmoid(np.dot(X, weights)) ______).astype(int)
```

-> `1 / (1 + np.exp(-z))`. `X_batch.T`, `y_pred - y_batch`. `-`. `>= 0.5`. (`lr`: the learning rate)
8. three lines of this loop are wrong. find them, fix them, say what each one does:

```python
y_hat = sigmoid(X @ w)
J = -np.mean(y * np.log(y_hat))
grad = X.T @ (y_hat + y) / len(y)
w = w + eta * grad
```

-> line 2: add `+ (1 - y) * np.log(1 - y_hat)` inside the mean. class 0 rows cost nothing without it. here only the printed number is wrong, since the gradient is written out. a gradient taken from this cost would push every row towards class 1. line 3: `y_hat - y`. with a plus the error is never negative, so it cannot say "too low". line 4: `w - eta * grad`. a plus climbs the cost
9. draw the computational graph of one SGD step from memory, with step 1's values -> forward: $w = (0, 0)$, $x = (1, 1)$ give $z = 0$. sigmoid $\hat{y} = 0.5$. with $y = 0$, error $e = 0.5$, loss 0.693. backward: $e$ times $x$ = gradient $(0.5, 0.5)$. $w - 0.5 \times (0.5, 0.5)$ = new $w = (-0.25, -0.25)$
