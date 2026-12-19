## Part 3 of 6 (00:42:18 to 01:02:31)

This part finishes the numerical softmax example (M page 59), then moves to the categorical cross-entropy loss (M page 61). The instructor writes the binary cross-entropy (BCE) loss and the categorical cross-entropy (CCE) loss one above the other on the PowerPoint version of the module, explains how to remember both without memorising, and shows that the CCE reduces to the BCE when there are two classes (M page 63). The instructor then sets up the worked mini-batch example: the architecture, the tiny data set, the design matrix X, the one-hot labels Y, the randomly initialised weight matrix W and the hyperparameters (M pages 73 and 74), and begins the first mini-batch (M page 75). The part ends while the instructor is reading out the first mini-batch's inputs.

### The softmax example, worked to the end (M page 59)

[00:42:18] The instructor maps the logits z = [2.0, 1.0, 0.1] for K = 3 classes onto the formula: e^{z_1} = e^{2.0} ≈ 7.39, e^{z_2} = e^{1.0} ≈ 2.72, e^{z_3} = e^{0.1} ≈ 1.11 [heard: 1.1]. These are then normalised using the softmax [heard: softmath]. The denominator is the sum of the three exponentials:

$$\sum_{j=1}^{3} e^{z_j} = 7.39 + 2.72 + 1.11 = 11.22$$

and each output is its exponential divided by this sum:

$$\hat{y}_1 = \frac{7.39}{11.22} \approx 0.659, \quad \hat{y}_2 = \frac{2.72}{11.22} \approx 0.242 \ \text{[heard: 0.4242]}, \quad \hat{y}_3 = \frac{1.11}{11.22} \approx 0.099$$

The values are normalised over the three classes: added together, 0.659 + 0.242 + 0.099 = 1.

[Instructor asks] [00:42:18] As per these values, which class has the highest probability?

[00:42:18] It is $\hat{y}_1$, so the predicted output is class 1, because it is associated with the highest probability (the slide's step 4: $\arg\max_k \hat{y}_k = 1$).

### Categorical cross-entropy: the loss function (M page 61)

[00:43:28] The next step is the loss function, the categorical cross-entropy [heard: categorical loss entropy]. The instructor moves to the PowerPoint version to explain it in more detail, because the PDF cannot be written on.

[Q] [00:43:57] A student asks whether all these formulas need to be remembered, and whether they will be asked in the exam.

[A] [00:44:05] The instructor says these formulas will be needed now, to compute the sums (the worked problems), and goes on to the categorical cross-entropy. (The following explanation is the instructor's answer on how to remember them without memorising.)

### Writing the BCE loss from the concept

[00:44:23] Above the CCE, the instructor first writes the binary cross-entropy loss again:

$$\text{BCE} = -\frac{1}{N}\sum_{i=1}^{N}\left[ y_i \log \hat{y}_i + (1 - y_i)\log(1 - \hat{y}_i) \right]$$

The instructor repeats that there is nothing to memorise here. In each term one factor is the true class and the other is the predicted class.

[00:45:25] How to remember it: $y_i$ is the true label for class 1, and $1 - y_i$ is the true label for class 0. If the true value for class 1 is y, then for class 0 it must be 1 - y, because the problem is binary. Likewise for the predictions: if one class is predicted with probability 0.6 (60%), the other gets 1 - 0.6, because this is binary; this is logistic regression [heard: logistic dictation]. The log terms do the penalising. $y_i$ is the true value, $\hat{y}_i$ the predicted one.

[00:46:30] If the predicted value is wrong and deviates a lot from the true one, the class 1 prediction is penalised with $\log \hat{y}_i$. If the true class is the other one and the prediction is wrong, it is penalised with $\log(1 - \hat{y}_i)$. These are the penalising parts. Each penalty is multiplied by its true label and the two losses are added together. That is how to remember it. The instructor says nothing here was memorised: it was written from the concept. It is probability: if one is y, the other is 1 - y.

[00:47:27] The predicted value for the positive class is $\hat{y}_i$, so it is penalised with $\log \hat{y}_i$; the prediction for the other class is $1 - \hat{y}_i$, so it is penalised with $\log(1 - \hat{y}_i)$. The losses from the positive class and the negative class (class 1 and class 0) are added up. Doing this for N instances means summing over i = 1 to N, adding the errors from all the instances, and dividing by N.

### Writing the CCE loss, and what the two sums mean

[00:47:27] The categorical cross-entropy is the same up to this point: it starts with $-\frac{1}{N}$.

[00:48:31] Then come two sums, one over i = 1 to N and one over k = 1 to K:

$$\text{CCE} = J(W) = -\frac{1}{N}\sum_{i=1}^{N}\sum_{k=1}^{K} y_k^{(i)} \log \hat{y}_k^{(i)}$$

The minus sign is there for the same reason as in the BCE. $y_k^{(i)}$ is the true label for the k-th class. If something goes wrong for the k-th class, it is penalised with $\log \hat{y}_k^{(i)}$, where $\hat{y}_k$ is the predicted probability for the k-th class.

[00:49:35] So penalising means taking the log: the true label is multiplied by the log of the predicted value, $y_k^{(i)} \log \hat{y}_k^{(i)}$. The sum over i = 1 to N covers the N instances, and dividing by N averages it. The loss must also be summed across all the classes, because in multi-class classification there are K classes; that is where the second sum comes from. Small k runs from 1 to capital K, the number of classes, and N is the number of instances.

[00:50:39] That is why there are two summations. The subscript k is for the classes and the superscript (i) is for the instances. The 1/N is there because the average error is wanted: the losses are summed and then divided by N, the same as in the BCE. The instructor says this is the only difference between BCE and CCE [heard: CC].

### CCE with K = 2 is the BCE (M page 63)

[00:50:39] The instructor says that when K = 2, that is, two classes, this formula reduces to the BCE.

[00:51:44] Starting again from the CCE (written for one instance, with the sum over k = 1 to K of $y_k \log \hat{y}_k$ and the minus sign), take a two-class problem, K = 2. Call the two classes' labels $y_1$ and $y_2$.

[00:52:46] With K = 2, only $y_1$ and $y_2$ appear in place of $y_k$. Expanding the sum gives

$$-\left[ y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2 \right]$$

This is what the general formula simplifies to for K = 2.

[Q] [00:53:24] A student asks whether this is done only after applying one-hot encoding.

[A] [00:53:31] The instructor says the problem will come later: for now, the point is to understand how the categorical cross-entropy and binary cross-entropy losses are related. A solved example will be done in class, and that will make it clear.

[Instructor asks] [00:53:54] Does the class agree that the CCE formula in terms of K reduces, for K = 2, to the formula underlined in green, $-[y_1 \log \hat{y}_1 + y_2 \log \hat{y}_2]$?

[Class] [00:54:17] Several students say yes.

[00:54:25] Now, since there are two classes, this is logistic regression. If $y_2 = y$, then $y_1$ must be $1 - y$: in logistic regression, if one output is y, the other is 1 - y. The same holds for the predictions: replace one predicted value with $\hat{y}$ and the other with $1 - \hat{y}$. (The instructor says "Y1 hat with Y hat and Y2 hat with 1 minus Y hat", the reverse of $y_2 = y$ said just before; the slide pairs $y_2 = y$ with $\hat{y}_2 = \hat{y}$ and $y_1 = 1 - y$ with $\hat{y}_1 = 1 - \hat{y}$.) The result is

$$-\left[ y \log \hat{y} + (1 - y)\log(1 - \hat{y}) \right]$$

which is again the binary cross-entropy loss. So the categorical cross-entropy is exactly equivalent to the binary cross-entropy for K = 2.

[00:55:26] The CCE is the general form, and the BCE is its case for K = 2. Everything comes from these formulas [heard: formulites].

[Q] [00:55:52] A student says the formulas for binary and categorical are clear, but asks how the loss penalises in reality, and starts to give an example.

[A] [00:56:02] The instructor says a problem will be done now, and that will make it clear.

### The worked example: architecture and data set (M page 73)

[00:56:16] The instructor goes straight to the problem and draws its architecture: two inputs, x1 and x2, plus an input for the bias, connected to three outputs z1, z2, z3, which go through the softmax (SM) to give $\hat{y}_1$, $\hat{y}_2$, $\hat{y}_3$. This is how the problem is formulated, and the instructor asks whether there is any doubt about the architecture diagram. [Class] A student says no doubt.

[Q] [00:57:00] A student asks whether the classes here are the labels.

[A] [00:57:04] The instructor says yes.

[00:57:04] The data set (M page 73) has four points, each with two features and a class:

| x1 | x2 | Class |
|----|----|-------|
| 1  | 2  | 1     |
| 2  | 1  | 2     |
| 2  | 3  | 1     |
| 3  | 2  | 3     |

(The captions read the values out as a run of digits; the table is from M page 73.)

### The design matrix X, the weights and Y (M page 74)

[00:57:04] From the data set, the matrix X is built with a column of 1s for the bias in front of x1 and x2:

$$X = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \\ 1 & 2 & 3 \\ 1 & 3 & 2 \end{bmatrix} \in \mathbb{R}^{4\times 3}$$

[Class] [00:57:41] Students agree.

[00:57:44] The weights are W0, W1, W2. [00:58:01] The outputs are Y1, Y2, Y3.

[00:58:14] There are three outputs because there are K = 3 classes. There are d = 2 features and N = 4, because there are four training examples. The learning rate is η = 0.1, and the batch size is B = 2.

[00:58:14] The instructor recalls what happens in mini-batch gradient descent: not all the instances are taken, only as many as the batch size. With a batch size of 2, any two instances are taken at random to calculate the weights. In batch gradient descent, all four instances would be taken to compute the loss and the gradient. [00:59:14] Because this is mini-batch with a batch size of 2, two of the four instances are taken. In stochastic gradient descent, one random instance would be taken to compute the loss and then the gradient. The instructor checks that this is clear. [Class] Students say yes.

[00:59:38] The instructor says the problem is now set up. The PowerPoint version is not in the right format here, so the instructor goes back to the PDF (M page 74), which shows the same thing as was written in the PowerPoint.

[01:00:12] This is X. The labels Y have been converted into one-hot labels [heard: levels]:

$$Y = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

This is a three-class problem, encoded by position: the first example is class 1, so the first position is 1 and the others 0; the second is class 2, so the second position is 1; the third is class 1 again, so back to 1 0 0; the fourth is class 3, so the third position is 1.

[01:00:12] So there is X and there is Y, and the weight matrix is initialised randomly. Just as random weights were taken in linear regression, random weights are taken here. The weight matrix on M page 74 is

$$W^{(0)} = \begin{bmatrix} 0.2 & 0.1 & -0.1 \\ 0.1 & -0.1 & 0.2 \\ -0.1 & 0.2 & 0.1 \end{bmatrix} \in \mathbb{R}^{3\times 3}$$

These values are random and could be anything.

[Q] [01:01:15] A student says that when initialising, the weights should be between 0 and 1.

[A] [01:01:21] The instructor says the weight values are mostly taken as fractions. Do not take weight values like 1, 2, 3; take them as fractions such as 0.1, 0.2, 0.3 or -0.1, as small as possible (so negative values are allowed, as in $W^{(0)}$). That is how the weights are initialised.

[01:01:25] Why is W 3 × 3? The instructor says three weights are learned: one for the bias and two for the two features. (That gives the three rows; the three columns are the three classes, one column of weights per output z1, z2, z3.)

### The first mini-batch (M page 75)

[01:01:25] Only two examples are taken, because the batch size is 2 and this is mini-batch. The mini-batch input is

$$X_B = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix}$$

The 1 in each row comes from the bias term, x0, and (1, 2) and (2, 1) are the first two instances. (The slide says these are the first two examples after shuffling.)

[01:02:31] The instructor reads the rows out again: 1, 1, 2 and 1, 2, 1. The part ends here, mid-explanation; part 4 continues with $Y_B$ and the logits $Z_B = X_B W$.
