## Part 2 of 6 (00:22:57 to 00:43:57)

This part sets up the multi-class model from the module PDF. The instructor writes the data in matrix form, with the column of ones for the bias (M page 52), and shows the two ways to write the labels, integer encoding and one-hot encoding (M pages 52 and 53), with a small made-up data set of four instances. The instructor then counts the parameters in the weight matrix (M page 54), draws the architecture with K output neurons and softmax (M page 55), defines softmax and lists its properties (M pages 57 and 58), answers a student's question on what Z is, and works the numerical softmax example (M page 59). The part ends as the instructor turns to the categorical cross-entropy loss and a student asks about the exam.

### Data in matrix form (M page 52)

[00:22:57] Before solving the multi-class problem, the instructor writes the data in matrix form. There are d features, x_1 to x_d, and the superscript marks the instance. There are N instances, so the first row runs from x_1^(1) to x_d^(1) and the last row from x_1^(N) to x_d^(N). As in the earlier discussion, the leftmost column is all ones: that column is for the bias, which gets a constant input of 1. So

$$X \in \mathbb{R}^{N \times (d+1)}$$

N rows for the N instances, and d + 1 columns: d features plus one extra column to hold the bias.

### Class labels: integer encoding (M page 52)

[00:24:02] What has to be found is the target, y. If the classes are 1, 2, 3, 4 up to K, y can be written as a vector of class numbers, for example

$$y = [3\ 1\ 2\ 1\ 3]^T$$

[00:25:03] This means there are five instances: instance 1 is in class 3, instance 2 in class 1, instance 3 in class 2, instance 4 in class 1 and instance 5 in class 3. These are the true labels [heard: two labels].

### A small data set written this way

[00:25:03] The instructor then shows how a real data set looks in this form, with three features x_1, x_2, x_3 and four instances. The numbers as spoken are hard to follow; the best reading is [unclear: instance 1 is (1, 2, 3) with class 1; instance 2 is (7, 8, 9) with class 2; instance 3 is (10, 11, -1) with class 3; instance 4 is (1, -1, 5) with class 1]. [00:26:10] The true y is then written as [1, 2, 3, 1]^T. The input matrix is

```text
X = | 1   1   2   3 |
    | 1   7   8   9 |
    | 1  10  11  -1 |
    | 1   1  -1   5 |
```

[00:27:11] Its size is N x (d + 1). Here N = 4 instances, d = 3 features, and the bias adds one column of ones, so d + 1 = 3 + 1 = 4 and X is 4 x 4. This is X, and the true labels form y.

### One-hot encoding (M page 53)

[00:27:11] The labels can also be turned into an N x K matrix, which is preferred for computation. [00:28:11] Writing the classes as 3, 1, 2, 1, 3, that is, simply numbering them 1, 2, 3, 4 and so on, is label encoding (integer encoding). For computing the sums, the classes are converted to one-hot encoding, a kind of binary encoding by position. With K = 4 classes:

- class 1: [1, 0, 0, 0]
- class 2: [0, 1, 0, 0]
- class 3: [0, 0, 1, 0]
- class 4: [0, 0, 0, 1]

Only the position of the class holds a 1 and every other position is 0, so the instructor calls it position encoding or one-hot encoding.

[00:29:13] The reason for converting the labels 1, 2, 3, 4 into one-hot vectors is the computation: this form of Y is what lets the losses be calculated, because the loss needs matrix multiplication and matrix subtraction, and all these computations are on matrices. Labels left as 1, 2, 3, 4 do not work in matrix operations.

### The weight matrix and the number of parameters (M page 54)

[00:30:18] The target of learning is every weight: w_{0,1}, w_{0,2} up to w_{0,K} in the first row, down to w_{d,1}, w_{d,2} up to w_{d,K} in the last row. So the weights for x_1 to x_d are found for each of the K classes [heard: K number of instances]. The number of parameters the system learns equals the size of this weight matrix, since each entry has to be learned. Going back to the matrix, there is a weight for each x, and these are collected in W:

$$W \in \mathbb{R}^{(d+1) \times K}$$

[00:31:21] All these weights and biases have to be learned, so the number of parameters is the size of W, which is (d + 1) x K [heard: D + 1 + K number of parameters, or D + 1 + N number of parameters]. (The slide gives the total as (d + 1) x K.)

### The multi-class architecture (M page 55)

[00:31:21] The model architecture: a d-dimensional input x_1, x_2 up to x_d (the features), plus an input of 1 for the bias. From these the model computes the logits z_1 to z_K. In the binary case the model only computed the sigmoid, giving the probability of class 1 against class 0. [00:32:23] Now this is extended to K classes, so softmax is used as the activation in place of the sigmoid. It gives a probability for each of the K classes, ŷ_1 to ŷ_K, and the predicted class is the one with the highest probability.

So z = W^T x is the linear step, and applying the softmax [heard: stop max] activation makes the output nonlinear. In neural networks, nonlinear activation functions are needed to build a representation space in which a linear decision boundary can become a nonlinear one.

[00:33:24] The model is still called linear because W^T x is a linear combination of the weights and the bias with the inputs, the same formula as linear regression.

### The softmax function (M page 57)

[00:33:24] The sigmoid was 1 / (1 + e^{-z}). For softmax, first e^{z_k} is computed for each logit, and then it is divided by the sum e^{z_1} + e^{z_2} + ... + e^{z_K}. [00:34:26] This normalizes across all the classes, so the result is a probability distribution over the K classes. With logits z_1, z_2, ..., z_K:

$$\text{softmax}(z)_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}$$

For three logits z_1, z_2, z_3 [heard: 3 logics]:

$$\text{softmax}(z_1) = \frac{e^{z_1}}{e^{z_1} + e^{z_2} + e^{z_3}}, \quad \text{softmax}(z_2) = \frac{e^{z_2}}{e^{z_1} + e^{z_2} + e^{z_3}}$$

and so on. [00:35:29] The value for class k is the predicted probability of class k, ŷ_k. The probabilities sum to 1, because the denominator sums e^z over all K classes, which normalizes them.

### Properties of softmax (M page 58)

[00:36:29] Since the probabilities sum to 1, the class k with the highest ŷ_k is the predicted [heard: credit 10] class. The properties:

1. The distribution sums to 1 over the K classes.
2. Each output lies between 0 and 1, since the outputs form a probability distribution: the total cannot exceed 1, so each ŷ_k is between 0 and 1.
3. It preserves order: if z_i > z_j, then ŷ_i > ŷ_j, because every value is divided by the same sum.
4. It is translation invariant: softmax(z) = softmax(z + c) for any constant c. [00:37:32] Shifting every z by the same constant c does not change the output.
5. It is differentiable, for the same reason the sigmoid is: softmax uses the same principle, extended to K classes.
6. When K = 2, softmax reduces to the sigmoid. The class will also see later that the loss for softmax, the categorical cross-entropy loss [heard: categorical loss entropy loss], reduces to binary cross-entropy when K = 2.

### Question: what Z is

[Q] [00:38:40] A student asks to confirm that the Z inside softmax(Z) is the linear combination of the weights and bias with the input features.

[A] [00:38:52] Yes: Z = W^T x. [00:39:05] The instructor points back to the earlier slide where z was defined (M page 56), and adds that it is written there in matrix form.

[Q] [00:39:38] The student goes on: in every model so far, one z was computed from the linear combination and an activation was applied on top of it. In multi-class classification there are several z values, softmax is applied to them to get a probability for each, and the input goes to whichever class has the greatest probability. Is that right?

[A] [00:40:10] Yes, that is exactly it. To spell it out: softmax(z_2) = e^{z_2} / (e^{z_1} + e^{z_2} + ... + e^{z_K}), [00:40:49] and in the same way softmax(z_K) = e^{z_K} / (e^{z_1} + e^{z_2} + ... + e^{z_K}). softmax(z_1) gives ŷ_1, softmax(z_2) gives ŷ_2, up to ŷ_K. The true values y_1, y_2, ..., y_K are already known (the one-hot labels), so there are true values and predicted values side by side, [00:41:56] and the loss is computed by comparing them: y_1 against ŷ_1, y_2 against ŷ_2, and so on. (The instructor says y_1 minus ŷ_1 here; the loss actually used, categorical cross-entropy, comes next.)

### Softmax worked example (M page 59)

[00:42:18] The numbers on the slide: logits z = [2.0, 1.0, 0.1] for K = 3 classes.

- Exponentials: e^{z_1} = e^{2.0} ≈ 7.39, e^{z_2} = e^{1.0} ≈ 2.72, e^{z_3} = e^{0.1} ≈ 1.11.
- Sum (the denominator): 7.39 + 2.72 + 1.11 = 11.22.
- Normalize with softmax [heard: softmath]: ŷ_1 = 7.39 / 11.22 ≈ 0.659, ŷ_2 = 2.72 / 11.22 ≈ 0.242 [heard: 0.4242], ŷ_3 = 1.11 / 11.22 ≈ 0.099.

The three values add to 1: 0.659 + 0.242 + 0.099 = 1. The highest probability is ŷ_1, so the predicted class is class 1.

### Turning to the loss (M page 61)

[00:43:28] Next comes the loss function, the categorical cross-entropy [heard: categorical loss entropy]. The instructor switches from the PDF to a PPT to explain it in more detail, because the PDF cannot be written on.

[Q] [00:43:57] A student asks whether all these formulas have to be memorized, and whether they will be asked in the exam.

(The part ends here, on the student's question; the answer is at the start of part 3.)
