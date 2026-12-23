---
title: "Deep Neural Networks: practice paper for the mid-sem"
date: 2026-12-23
description: "A 100-mark, five-question practice paper covering the perceptron, linear regression, logistic regression, softmax and deep networks, with full worked answers."
---

This is a full practice paper: 100 marks, 2 hours, closed book, five questions of 20 marks each. It follows the shape of the two most recent mid-semester papers (December 2025 and January 2026), which between them asked you to fill blanks in code and to find errors in code. This paper mixes both: questions 1 and 4 have errors to find, questions 2, 3 and 5 have blanks to fill.

Neither of those papers had a convolution question, so this one does not either. CNNs are in the syllabus, though, so practise them on [the topics page](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-7-convolutional-networks).

How to use it: take a pen, paper, and a calculator if your exam allows one. Give yourself 24 minutes per question. If you prefer two sittings, do questions 1 to 3 in one and 4 and 5 in the next. Keep the answers closed until you have finished the question, then mark it part by part.

The revision page that covers every topic behind this paper, with what you need to know by heart, is [Deep Neural Networks: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/).

**Conventions for the whole paper:** the step function gives 1 when $z \ge 0$. $w_0$ is the bias. All logarithms are natural. Classes are numbered from 0.

## Question 1: perceptron

**(a) [6 marks]** A perceptron has weights $w_0 = -0.2$, $w_1 = 0.4$, $w_2 = 0.5$. One training example has $x_1 = 2$, $x_2 = -1$, with true label 0. The learning rate is $\eta = 0.2$.

Compute $z$, the output, and the new weights after a single update if the example is misclassified. Then check the same example again with the new weights.

**(b) [6 marks]**

**(i) [3 marks]** A perceptron that predicts which customers leave reaches 80% training accuracy and stays there: 200 more epochs change nothing. What does this suggest about the data, and what would you try next?

**(ii) [3 marks]** For each of NOR, "x1 or not x2", and XOR, say whether a single perceptron can compute it. Where it can, give a set of weights that works.

**(c) [8 marks]** The program below should train a perceptron on labelled data and return the share of rows it classifies correctly. It has 3 logical errors. For each one, name the line and what is wrong, write the corrected line, and say what happens during training if all three errors are left in.

```python
import numpy as np

def train(X, y, lr=0.1, epochs=20):
    # X: (N, d+1), first column is 1
    w = np.zeros(X.shape[1])
    for epoch in range(epochs):
        for i in range(len(y)):
            z = np.dot(X[i], w)
            y_pred = 1 if z >= 0 else 0
            error = y_pred - y[i]
            w = w + lr * error
    return w

def accuracy(X, y, w):
    preds = (np.dot(X, w) >= 0).astype(int)
    return np.sum(preds == y)
```

> **Answers.**
>
> **(a)** The weighted sum is:
>
> $$
> \begin{aligned}
> z &= -0.2 + 0.4 \cdot 2 \\
>   &\quad + 0.5 \cdot (-1) \\
>   &= -0.2 + 0.8 - 0.5 \\
>   &= 0.1
> \end{aligned}
> $$
>
> Since $z \ge 0$, the output is 1. The true label is 0, so the prediction is wrong.
>
> The error is $y - \hat{y} = 0 - 1 = -1$. Each weight changes by $\eta \cdot \text{error} \cdot x_i$:
>
> $$
> \begin{aligned}
> w_0 &= -0.2 + 0.2(-1)(1) \\
>     &= -0.4 \\
> w_1 &= 0.4 + 0.2(-1)(2) \\
>     &= 0.0 \\
> w_2 &= 0.5 + 0.2(-1)(-1) \\
>     &= 0.7
> \end{aligned}
> $$
>
> The negative input $x_2 = -1$ reverses the direction of the change for $w_2$.
>
> Check with new weights:
>
> $$
> \begin{aligned}
> z &= -0.4 + 0 \cdot 2 \\
>   &\quad + 0.7 \cdot (-1) \\
>   &= -1.1
> \end{aligned}
> $$
>
> Output is 0, which matches the label.
>
> **(b)(i)** Most likely no flat boundary separates the two groups: the data is not linearly separable, or some labels are noisy. More epochs or a different learning rate will not help. Try engineering new features, or use a network with a hidden layer and a non-linear activation.
>
> **(b)(ii)** NOR: yes. Weights $(0.5, -1, -1)$, bias first. This gives $z$ values 0.5, $-0.5$, $-0.5$, $-1.5$ for inputs (0,0), (0,1), (1,0), (1,1), which is 1, 0, 0, 0.
>
> "x1 or not x2": yes. The output should be 0 only for (0, 1). Weights $(0.5, 1, -1)$ give $z$ values 0.5, $-0.5$, 1.5, 0.5, which is 1, 0, 1, 1.
>
> XOR: no. Its positive examples sit on opposite corners of the input square, and no single straight line can separate them.
>
> **(c)** Three errors:
>
> 1. `error = y_pred - y[i]`: the update rule adds the error times the input, so the error should be `y[i] - y_pred`. As written, every update moves the weights the wrong way. (Alternatively, keep the line and subtract in the update.)
>
> 2. `w = w + lr * error`: the input $X[i]$ is missing. The correct line is `w = w + lr * error * X[i]`. As written, all weights shift by the same amount regardless of which features the row has.
>
> 3. `np.sum(preds == y)`: this counts how many rows are right, not the share. The correct expression is `np.mean(preds == y)`.
>
> If all three stay: on the OR gate, the three weights stay equal and grow every epoch, reaching $(2, 2, 2)$ after 20 epochs. Every row is then called class 1, and `accuracy` returns 3 (the count of correct rows), which looks impossible for a share. With all three corrected, the program finishes at $(-0.1, 0.1, 0.1)$ on OR with accuracy 1.0.

## Question 2: linear regression

**(a) [6 marks]** You have two rows: $(x=1, y=3)$ and $(x=3, y=9)$. The initial weights are $w_0 = 1$, $w_1 = 1$. The learning rate is $\eta = 0.1$. The cost function is:

$$
J = \frac{1}{2N}
    \sum(\hat{y} - y)^2
$$

Perform one step of batch gradient descent: compute the predictions, the cost, the gradient for each weight, and the new weights. Then find the cost after the step.

**(b) [5 marks]** The program below trains a linear regression model with gradient descent. Write only the expression that fills each blank.

```python
import numpy as np

def train(X, y, lr=0.05, epochs=1000):
    # X: (N, d+1), first column is 1
    N, D = X.shape
    w = np.zeros(D)
    for epoch in range(epochs):
        y_pred = ______________   # Blank 1
        error = y_pred - y
        J = ______________        # Blank 2
        grad = ______________     # Blank 3
        w = ______________        # Blank 4
    return w

def rmse(X, y, w):
    error = np.dot(X, w) - y
    return ______________         # Blank 5
```

**(c) [6 marks]** A delivery model predicts how many minutes a delivery will take. Its weights are $w_0 = 12$, $w_1 = 3$ (per kilometre), $w_2 = 1.5$ (per item).

**(i) [3 marks]** Predict the delivery time for 5 km and 4 items. What do $w_0$ and $w_1$ mean in this context?

**(ii) [3 marks]** The test MSE is 16. Find the RMSE. Is the model good enough to show customers an estimated arrival time?

**(d) [3 marks]** The same model was trained with three learning rates. The cost at epochs 1, 10 and 20:

| Rate | Epoch 1 | Epoch 10 | Epoch 20 |
| --- | --- | --- | --- |
| A | 90 | 88 | 86 |
| B | 90 | 20 | 6 |
| C | 90 | 310 | 1,100 |

Describe each run and choose a rate.

> **Answers.**
>
> **(a)** Predictions: $\hat{y}_1 = 1 + 1 = 2$, $\hat{y}_2 = 1 + 3 = 4$. Errors: $2 - 3 = -1$ and $4 - 9 = -5$.
>
> $$
> J = \frac{1 + 25}{4} = 6.5
> $$
>
> The gradient for the bias sums the errors and divides by $N$:
>
> $$
> \begin{aligned}
> g_0 &= \frac{-1 + (-5)}{2} = -3 \\
> g_1 &= \frac{-1 \cdot 1 + (-5) \cdot 3}{2} \\
>     &= -8
> \end{aligned}
> $$
>
> New weights: $w_0 = 1 - 0.1(-3) = 1.3$, $w_1 = 1 - 0.1(-8) = 1.8$.
>
> New predictions: $1.3 + 1.8 = 3.1$ and $1.3 + 5.4 = 6.7$. Errors: $0.1$ and $-2.3$.
>
> $$
> J = \frac{0.01 + 5.29}{4} = 1.325
> $$
>
> The cost fell from 6.5 to 1.325, so the step went the right way.
>
> **(b)**
>
> 1. `np.dot(X, w)`
> 2. `np.mean(error ** 2) / 2`
> 3. `np.dot(X.T, error) / N`
> 4. `w - lr * grad`
> 5. `np.sqrt(np.mean(error ** 2))`
>
> Run on rows $x = 1, 2, 3$ with $y = 3, 5, 7$, this gives $w = (1.00, 2.00)$. For Blank 2, leaving out the half is accepted only if Blank 3 matches, since doubling the cost doubles the gradient. State which cost you are using.
>
> **(c)(i)**
>
> $$
> \begin{aligned}
> \hat{y} &= 12 + 3 \cdot 5 \\
>         &\quad + 1.5 \cdot 4 \\
>         &= 12 + 15 + 6 = 33
> \end{aligned}
> $$
>
> 33 minutes. $w_0 = 12$ is the fixed time before distance and items matter (packing, handing over). $w_1 = 3$ means each extra kilometre adds 3 minutes, with the number of items held fixed.
>
> **(c)(ii)** RMSE is $\sqrt{16} = 4$ minutes, about 12% of a typical 33-minute delivery. Good enough for a window like "30 to 40 minutes", but not for a promise to the minute. The RMSE measures a typical error; individual deliveries can miss by more.
>
> **(d)** A is too small: the cost falls, but crawls. B falls fast and steadily: a good fit. C is too large: each step overshoots and the cost grows, so the model diverges. Choose B. A rate slightly above B could be tried, but it must stay well below C.

## Question 3: logistic regression

**(a) [6 marks]** A logistic regression model has weights $(0.1, -0.4, 0.6)$, bias first. One row has $x_1 = 1.5$, $x_2 = 2$, with label 1. The learning rate is $\eta = 0.1$.

Compute $z$, the predicted probability, the gradient for each weight, and the new weights.

**(b) [5 marks]** The program below trains a logistic regression model with mini-batches and computes recall. Write only the expression that fills each blank.

```python
import numpy as np

def sigmoid(z):
    return ______________         # Blank 1

def train(X, y, B=2, lr=0.5, epochs=200):
    # X: (N, d+1), first column is 1
    N, D = X.shape
    w = np.zeros(D)
    for epoch in range(epochs):
        order = np.random.permutation(N)
        for i in range(0, N, B):
            idx = ______________  # Blank 2
            Xb, yb = X[idx], y[idx]
            p = sigmoid(np.dot(Xb, w))
            grad = ____________   # Blank 3
            w = w - lr * grad
    return w

def recall(y, preds):
    TP = np.sum((preds == 1) & (y == 1))
    FN = ______________           # Blank 4
    return ______________         # Blank 5
```

**(c) [6 marks]** A model warns of machine breakdowns. Of 2,000 machines, 100 break down (the positive class). At threshold 0.5 the counts are: TP 70, FN 30, FP 190, TN 1,710.

**(i) [3 marks]** Compute the accuracy, precision and recall. Compare the accuracy with a model that simply never warns.

**(ii) [3 marks]** The threshold is raised to 0.7. What happens to false positives, false negatives, and recall? Is that a good direction here?

**(d) [3 marks]** At threshold 0.3 the same model gives TP 88, FN 12, FP 480, TN 1,420. A missed breakdown costs 9,000 rupees, and inspecting a flagged machine costs 300 rupees. Which threshold, 0.5 or 0.3, should be used?

> **Answers.**
>
> **(a)**
>
> $$
> \begin{aligned}
> z &= 0.1 - 0.4(1.5) \\
>   &\quad + 0.6(2) \\
>   &= 0.1 - 0.6 + 1.2 \\
>   &= 0.7
> \end{aligned}
> $$
>
> The predicted probability is $\hat{y} = \sigma(0.7) = 0.668$.
>
> The error is $\hat{y} - y = 0.668 - 1 = -0.332$. The gradient for each weight is the error times the input:
>
> $$
> \begin{aligned}
> g_0 &= -0.332 \cdot 1 = -0.332 \\
> g_1 &= -0.332 \cdot 1.5 = -0.498 \\
> g_2 &= -0.332 \cdot 2 = -0.664
> \end{aligned}
> $$
>
> New weights (subtracting $\eta$ times the gradient):
>
> $$
> \begin{aligned}
> w_0 &= 0.1 + 0.033 = 0.133 \\
> w_1 &= -0.4 + 0.050 = -0.350 \\
> w_2 &= 0.6 + 0.066 = 0.666
> \end{aligned}
> $$
>
> With the new weights the probability on this row rises to 0.719, which is closer to the label of 1. The step went the right way.
>
> **(b)**
>
> 1. `1 / (1 + np.exp(-z))`
> 2. `order[i:i + B]`
> 3. `np.dot(Xb.T, p - yb) / len(yb)` (divide by the batch's own length, because the last batch may be shorter than $B$)
> 4. `np.sum((preds == 0) & (y == 1))`
> 5. `TP / (TP + FN)`
>
> **(c)(i)** Accuracy: $(70 + 1710) / 2000 = 89\%$. Precision: $70 / (70 + 190) = 70/260 = 26.9\%$. Recall: $70 / (70 + 30) = 70/100 = 70\%$.
>
> A model that never warns scores $1900/2000 = 95\%$ accuracy and catches no breakdowns at all. So accuracy is misleading when only 5% of examples are positive.
>
> **(c)(ii)** Raising the threshold means fewer warnings. False positives fall or stay the same. False negatives rise or stay the same. Recall falls or stays the same. This is not a good direction when a missed breakdown is the costly mistake.
>
> **(d)** Total cost at threshold 0.5: missed breakdowns plus inspections of flagged machines. At 0.5, the flagged count is $\text{TP} + \text{FP} = 260$.
>
> $$
> \begin{aligned}
> C_{0.5} &= 30 \times 9{,}000 \\
>         &\quad + 260 \times 300 \\
>         &= 270{,}000 + 78{,}000 \\
>         &= 348{,}000
> \end{aligned}
> $$
>
> At 0.3, the flagged count is $88 + 480 = 568$.
>
> $$
> \begin{aligned}
> C_{0.3} &= 12 \times 9{,}000 \\
>         &\quad + 568 \times 300 \\
>         &= 108{,}000 + 170{,}400 \\
>         &= 278{,}400
> \end{aligned}
> $$
>
> Use 0.3: it is cheaper by 69,600 rupees, even though its accuracy is only 75.4%. The drawback is 568 inspections instead of 260, so check that there are enough people to do them.

## Question 4: softmax regression

**(a) [8 marks]** A four-class softmax model produces logits $(0.4, 1.9, -0.3, 1.1)$ for one example. The true class is 3.

**(i) [4 marks]** Compute the exponentials, their sum, the four probabilities, and the predicted class.

**(ii) [4 marks]** Compute the loss. How does it compare with the loss of a blind guess over four classes, and what does that tell you?

**(b) [6 marks]** The confusion matrix below is from a 4-class model that sorts 500 support tickets. True classes are in rows, predicted classes in columns.

| True | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 0 | 110 | 6 | 3 | 1 |
| 1 | 8 | 95 | 32 | 5 |
| 2 | 2 | 28 | 100 | 10 |
| 3 | 0 | 4 | 11 | 85 |

**(i) [4 marks]** Find the overall accuracy, and the precision and recall of class 2. Name the TP, FP and FN you use.

**(ii) [2 marks]** What stands out between classes 1 and 2, and what would you do about it?

**(c) [6 marks]** The program below has 3 logical errors. For each one, name the line, explain what is wrong, and write the correction. Then say what `predict` returns if the third error is left in.

```python
import numpy as np

def softmax(Z):
    # Z: (N, K), one row per example
    E = np.exp(Z)
    return E / np.sum(E)

def step(X, Y, W, lr):
    # Y: (N, K), one-hot
    P = softmax(np.dot(X, W))
    grad = np.dot(X.T, Y - P) / len(Y)
    return W - lr * grad

def predict(X, W):
    P = softmax(np.dot(X, W))
    return np.max(P, axis=1)
```

> **Answers.**
>
> **(a)(i)** The exponentials:
>
> $$
> \begin{aligned}
> e^{0.4} &= 1.492 \\
> e^{1.9} &= 6.686 \\
> e^{-0.3} &= 0.741 \\
> e^{1.1} &= 3.004
> \end{aligned}
> $$
>
> Sum: $11.923$. Each probability is its exponential divided by the sum:
>
> $$
> (0.125,\; 0.561,\; 0.062,\; 0.252)
> $$
>
> The predicted class is 1 (the highest probability). The true class is 3, so the prediction is wrong.
>
> **(a)(ii)** The loss is the negative log of the true class's probability:
>
> $$
> -\ln 0.252 = 1.378
> $$
>
> A blind guess over four classes assigns probability $1/4$ to each, giving a loss of $\ln 4 = 1.386$. The model's loss is almost the same: on this example it is no better than guessing. The true class got about a quarter of the probability mass, while more than half went to class 1. The loss would be even larger if the model were more confident about class 1 at the expense of class 3.
>
> **(b)(i)** The diagonal sum is $110 + 95 + 100 + 85 = 390$. Accuracy is $390/500 = 78\%$.
>
> For class 2: TP is 100 (row 2, column 2). FP is the rest of column 2: $3 + 32 + 11 = 46$. FN is the rest of row 2: $2 + 28 + 10 = 40$.
>
> Precision is $100/146 = 68.5\%$ and recall is $100/140 = 71.4\%$.
>
> **(b)(ii)** 32 tickets of class 1 are predicted as class 2, and 28 of class 2 are predicted as class 1. The model confuses the two. Look at those 60 tickets, add features or training examples that separate the two categories, or merge the classes if the same team handles both.
>
> **(c)** Three errors:
>
> 1. `np.sum(E)` adds every element in the whole batch into one number. It should sum across columns (classes) for each row separately: `np.sum(E, axis=1, keepdims=True)`. As written, the rows of the output add to 1 all together, not each to 1. Four rows of equal logits would give each row a sum of 0.25.
>
> 2. `Y - P` in the gradient: because the update subtracts $\text{lr} \times \text{grad}$, the gradient should be `P - Y`, not `Y - P`. As written, the update climbs: small steps raise the loss instead of lowering it.
>
> 3. `np.max(P, axis=1)` returns the largest probability in each row, not the class. The correct call is `np.argmax(P, axis=1)`. If this error stays, `predict` returns numbers like 0.45 instead of class labels, and comparing those with integer labels gives an accuracy near 0.

## Question 5: deep network

**(a) [6 marks]** A network has two inputs, a hidden layer of two ReLU neurons, and one sigmoid output neuron. The input is $x = (0.4, 1.0)$, label 0.

The hidden weight matrix $W^{[1]}$ has one row per hidden neuron: $(1.0, -0.8)$ and $(0.5, 0.6)$. The hidden biases are $b^{[1]} = (0.1, 0.2)$. The output weights are $W^{[2]} = (0.7, -1.5)$, with output bias $b^{[2]} = 0.5$.

Compute both hidden $z$ values, the activations after ReLU, the output, and the binary cross-entropy loss.

**(b) [5 marks]** The program below performs one training step for a network with one hidden ReLU layer and a sigmoid output. In it, `W1` has one column per hidden neuron, the transpose of the matrix in part (a). Write only the expression that fills each blank.

```python
import numpy as np

def step(X, Y, W1, b1, W2, b2, lr):
    # X: (N, d), Y: (N, 1), labels 0 or 1
    # W1: (d, m), W2: (m, 1)
    N = X.shape[0]
    Z1 = np.dot(X, W1) + b1
    A1 = np.maximum(0, Z1)
    Z2 = ______________           # Blank 1
    A2 = 1 / (1 + np.exp(-Z2))
    dZ2 = ______________          # Blank 2
    dW2 = np.dot(A1.T, dZ2) / N
    db2 = np.mean(dZ2, axis=0)
    dZ1 = np.dot(dZ2, W2.T) * (_____)  # Blank 3
    dW1 = ______________          # Blank 4
    db1 = np.mean(dZ1, axis=0)
    W1, b1 = W1 - lr * dW1, b1 - lr * db1
    W2, b2 = W2 - lr * dW2, ______    # Blank 5
    return W1, b1, W2, b2
```

**(c) [6 marks]** Design a network that predicts from 30 measurements whether a loan is repaid, using 8,000 past loans as training data.

**(i) [4 marks]** State the layers, activations, loss function and training method, with a reason for each choice.

**(ii) [2 marks]** Count the network's parameters and compare with the number of training rows.

**(d) [3 marks]** A hearing aid must decide within 10 ms whether a sound is speech. Network A has 3,000 parameters, runs in 4 ms, and reaches 92% accuracy. Network B has 40,000 parameters, runs in 18 ms, and reaches 94%. Which would you deploy, and what would make you change your mind?

> **Answers.**
>
> **(a)** Hidden neuron 1:
>
> $$
> \begin{aligned}
> z_1 &= 1.0(0.4) - 0.8(1.0) \\
>     &\quad + 0.1 \\
>     &= 0.4 - 0.8 + 0.1 \\
>     &= -0.3
> \end{aligned}
> $$
>
> ReLU of $-0.3$ is 0: neuron 1 is off.
>
> Hidden neuron 2:
>
> $$
> \begin{aligned}
> z_2 &= 0.5(0.4) + 0.6(1.0) \\
>     &\quad + 0.2 \\
>     &= 0.2 + 0.6 + 0.2 \\
>     &= 1.0
> \end{aligned}
> $$
>
> ReLU of 1.0 is 1.0.
>
> Output neuron:
>
> $$
> \begin{aligned}
> z &= 0.7(0) + (-1.5)(1.0) \\
>   &\quad + 0.5 \\
>   &= -1.0
> \end{aligned}
> $$
>
> $\hat{y} = \sigma(-1.0) = 0.269$.
>
> The label is 0, so the binary cross-entropy uses the $(1 - \hat{y})$ term:
>
> $$
> -\ln(1 - 0.269) = 0.313
> $$
>
> Note that neuron 1 is off, so in the backward pass its weights would receive no gradient.
>
> **(b)**
>
> 1. `np.dot(A1, W2) + b2`
> 2. `A2 - Y`
> 3. `Z1 > 0`
> 4. `np.dot(X.T, dZ1) / N`
> 5. `b2 - lr * db2`
>
> These can be checked by nudging every parameter by a small amount: the step follows the measured slopes.
>
> **(c)(i)** Input layer: 30 features (the measurements). Two hidden layers: 16 and 8 neurons. Output layer: 1 neuron. Hidden activation: ReLU, because its slope is 1 when active, so the activation itself does not shrink the gradient. Output activation: sigmoid, because the task is binary and the output should be the probability of repayment. Loss: binary cross-entropy, which pairs naturally with a sigmoid output and penalises confident wrong predictions. Training: mini-batch gradient descent with a batch size of 64, which is steady enough for 8,000 rows and faster than full-batch. Scale the 30 input measurements first so that no feature dominates.
>
> **(c)(ii)** Count each layer's weights and biases:
>
> $$
> \begin{aligned}
> &16 \times (30 + 1) = 496 \\
> &8 \times (16 + 1) = 136 \\
> &1 \times (8 + 1) = 9 \\
> &\text{Total: } 641
> \end{aligned}
> $$
>
> With 8,000 rows, that is about 12 rows per parameter: reasonable, but watch the validation loss for overfitting.
>
> **(d)** A. Network B runs in 18 ms, which breaks the 10 ms limit, so its 2 extra accuracy points cannot be used. A also needs less memory and less battery, which matters in a hearing aid. Change of mind: if B can be compressed or pruned to run under 10 ms while keeping its accuracy lead, or if the device moves to a faster chip with a looser latency budget.

## After marking

The marks you lost point to specific blocks of the revision page. Use them to focus your review:

- Question 1 (perceptron): [Block 1](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-1-the-perceptron)
- Question 2 (linear regression): [Block 2](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-2-linear-regression)
- Questions 3 and 4 (logistic and softmax regression): [Block 3](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-3-logistic-regression-and-softmax)
- The confusion matrix, precision/recall, cost and deployment parts: [Block 4](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-4-scoring)
- Question 5 (deep network): [Block 5](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-5-the-deep-network)
- All the code questions (blanks and errors): [Block 6](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-6-code)
