# Transcript: Deep Neural Networks, week 5

Lecture held 2026-11-29, about 00:00:19 to 02:08:44: multi-class classification (recap of binary classification, one-hot labels, softmax, categorical cross-entropy and why it reduces to binary cross-entropy for two classes, a worked mini-batch SGD iteration, the computational graph and inference, underfitting and overfitting, multi-class metrics, and the two notebooks). Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "M page N" is the module PDF shared with week 4, `../module4-linear-nn-classification.pdf`, typed out in `../../week-04/working_folder/slides.md`; the notebook is in `../../week-04/working_folder/materials.md`.


---

## Part 1 of 6 (00:00:19 to 00:21:56)

This part opens the week 5 class. After a short word on the mid-sem syllabus and on solved problems still to come, the instructor recaps binary classification from week 4 using the summary picture and the key takeaways of the module 4 PDF (M pages 44 and 45): the single-neuron model with sigmoid, binary cross-entropy, SGD and the weight-update loop, batch, stochastic and mini-batch gradient descent, feature scaling, and the evaluation metrics. The instructor then starts multi-class classification (M pages 47 to 49): K classes, each example in exactly one class, probabilities that sum to 1 over all K classes, the handwritten digit example, other examples (ImageNet, news topics, speech), more complex decision boundaries, and one output neuron per class. The screen and recording checks are left out.

### Course notes

- [00:01:06] The instructor will share many solved problems for each mid-sem topic: basics, perceptron, regression with a single neuron, binary classification, multi-class classification, multi-layer perceptron (MLP) and convolutional neural networks (CNN). Going through them should be enough for the exam; for now the class should focus on understanding.
- [00:02:27] RNNs are not in the mid-sem syllabus; they come after the mid-sem [heard: post mixing]. The mid-sem syllabus runs up to convolutional neural networks.
- [00:02:50] Plan: finish classification today and, with luck, start the MLP. The remaining three classes before the mid-sem go to CNNs, which the instructor calls very important.
- [00:03:52] The instructor asks the class to attend live, and to stay with one section's instructor at least until the mid-sem rather than switching between sections, since each instructor teaches in a different way.
- [Q] [00:05:28] A student asks whether there will be an assignment for DNN. [A] Yes; the learning facilitators will post it on the portal.
- [Q] [00:05:44] A student asks whether the submission date will be after 5 December. [A] The instructor says the usual window is 10 days to two weeks from release.

### Questions before starting

[00:00:32] The instructor asks whether the class has gone through the previous lectures on regression and classification and looked at the problems. [Class] [00:00:58] A student says they have seen the lectures but not yet the problems.

[00:03:52] The instructor invites questions on anything from the last class (classification) or the one before (regression) before moving on to multi-class classification.

[Q] [00:02:16] A student says they have studied some topics on their own, including how RNNs work, but have not watched the recordings. [A] The instructor replies that RNNs are not needed for the mid-sem and will be covered later.

### Recap: binary classification, the model (M page 44)

[00:06:22] The instructor shows the one-picture summary of binary classification (M page 44). Binary classification is a two-class problem, with classes 0 and 1. One way to see where the 0 and 1 come from: take the continuous outputs of regression and map them, with a threshold, to either 0 or 1. This is binary classification, also known as logistic regression.

[00:07:14] The model works like any other neural network: the inputs are summed. In the worked example there was a single input x and a bias, so the model diagram has two input nodes, for w and b, and their sum gives

$$z = wx + b.$$

A sigmoid activation turns this value into a probability [heard: logits], and the output is the prediction $\hat{y}$.

### Recap: binary cross-entropy

[00:07:14] The loss was binary cross-entropy:

$$L = -\left[\, y \log \hat{y} + (1 - y)\log(1 - \hat{y}) \,\right].$$

The class spent a lot of time last week on why the loss has this form. [00:08:16] In short: y is the true class and $\hat{y}$ the predicted value. If the true class is 1 and it is predicted wrongly, the term $\log \hat{y}$ penalises it heavily. For the negative class, class 0, the true value is carried by $1 - y$, and a wrong prediction is penalised heavily through $\log(1 - \hat{y})$. The losses from class 0 and class 1 are added, and a negative sign is put in front. The instructor's reason for the sign: we want this loss to decrease. (The logs of numbers between 0 and 1 are negative, so the minus sign makes the loss positive; minimising it then pushes $\hat{y}$ towards the true class.)

### Recap: SGD and the training loop

[00:08:16] Next comes the gradient of the loss with respect to the weights and the bias. In the solved example from the last class, SGD (stochastic gradient descent) was used: the old weight $w_t$ is updated to the new weight $w_{t+1}$. With the new weights the process repeats, which is why the summary picture draws a circular loop: update the weights and bias, compute $\hat{y}$ again with them, compute the loss, update again.

[00:09:19] The final objective is to reduce the loss so that the prediction $\hat{y}$ comes as close as possible to the true value y. The instructor says this is the target of any kind of machine learning, neural networks included, and calls it the foundation.

### Recap: batch, stochastic and mini-batch gradient descent

[00:09:19] Last class also covered the types of gradient descent: batch, stochastic and mini-batch [heard: mini match].

[00:11:23] Batch gradient descent: take the losses from all the training instances, sum them, divide by the total number of instances N, then update the weights.

Stochastic gradient descent: take one random instance, compute its loss, and update the weights straight away with that loss. Because the weights are updated so often, each time from a single random example, the path is more erratic than in batch gradient descent, which uses the losses of all instances. [00:12:24] The instructor repeats the contrast: batch sums all the losses and divides by N; stochastic takes one example and updates at once from its loss.

Mini-batch gradient descent: take a batch of training examples, not all of them, and otherwise proceed as in batch gradient descent. The only difference from batch is that it uses a portion of the N instances set by the batch size. The instructor's example: N = 1000 training examples and batch size 4, so 1000 / 4 = 250, and the instructor describes breaking the 1000 examples into 250 for computing the losses and updating the weights after going through them. (As spoken this mixes the two numbers: with batch size B = 4 there are 250 mini-batches of 4 examples each, and the weights are updated after each batch of 4. M page 64 onwards defines B as the number of examples per update, typically 32 to 512.)

[00:13:28] The instructor says that, in other words, instead of dividing the total loss by N, mini-batch divides by a proportion of N set by B, and says it as "B by N" and "N by B". (The averaging factor for a mini-batch is $1/B$ in place of $1/N$; the spoken fraction is muddled.) N is the total number of instances and B the batch size.

### Recap: feature scaling and evaluation metrics (M page 45)

[00:10:21] Reading the key takeaways (M page 45): binary classification predicts discrete categories with $y \in \{0, 1\}$. The sigmoid activation

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

maps the linear output into probabilities. Logistic regression is the linear model plus the sigmoid: the same linear model as linear regression, with its output passed through the sigmoid to give a probability. Cross-entropy loss is the right objective for classification, and binary cross-entropy is the form used because there are two classes. SGD updates with one example at a time.

[00:13:28] Feature scaling is important because the loss function needs to converge. If the values of the features vary a lot in magnitude, some very large and some very small, the loss takes longer to converge. Scaling is done by normalisation or standardisation, depending on the process followed, and puts the features within a particular range, which helps convergence.

[00:14:28] The evaluation metrics covered were accuracy, precision, recall, F1 score and the confusion matrix. At the end of last class the class worked an example with true positives, true negatives, false positives and false negatives, and computed precision, recall, accuracy and F1 score from the confusion matrix. [00:15:30] This whole framework extends to multi-class classification.

### What multi-class classification is (M page 47)

[00:15:30] The fundamental difference from binary classification: the classes are no longer limited to two (0 and 1); there can be K classes, labelled 1, 2, 3, ..., K, or 0, 1, 2, ..., K - 1. Which labelling is used depends on whether you start counting the classes from 1 or from 0.

[00:15:30] The assumption is that each example belongs to exactly one class. [00:16:34] A training example cannot map to more than one class; if it could, the problem would not be multi-class classification. (M page 6 calls that case multi-label classification.)

[00:16:34] In logistic regression the probability distribution was over two classes. That is why, if one class has probability $\hat{y}$, the other has $1 - \hat{y}$, and the loss was built on this. [00:17:42] The instructor writes the binary loss again in the form $-[\, y_k \log \hat{y}_k + (1 - y_k)\log(1 - \hat{y}_k) \,]$ and says that if one class is predicted with $\hat{y}_k$, the other must be predicted with $1 - \hat{y}_k$. Since probabilities sum to 1, if one outcome has probability 60%, the other must have 100% - 60% = 40%.

In the same way, with K classes the probability distribution has to be over all K classes instead of two. So the probabilities must sum to 1 over all classes:

$$\sum_{k=1}^{K} P(y = k \mid x) = 1.$$

### Example: a handwritten digit (M page 47)

[00:18:44] The input is an image of a handwritten digit. A digit can only be 0 to 9, so there are 10 classes. The model gives a probability distribution over the 10 classes, and the digit is assigned to the class with the highest probability. The instructor's illustrative numbers: class 0 has 2%, class 1 has 5%, class 2 has 15%, class 7 has 50%. If class 7 has the highest probability, [00:19:47] the handwritten digit is taken to be a 7 [heard: number setting].

### More examples of multi-class classification (M page 48)

[00:19:47] Other examples:

- Image classification: a colour image, and ImageNet [heard: Imaginet] has 1000 object categories, so the classes run from $y_1$ to $y_{1000}$ (spoken as "Y1 to Y100", a slip). An image can belong to any one of these 1000 target labels [heard: levels], so the output is a probability distribution over 1000 classes. The number of target classes can be any number of object categories.
- Text classification: given a news article, the system identifies which topic category it falls under.
- [00:20:53] Speech recognition: the input is audio features. The instructor says the system identifies the language being spoken. (M page 48 gives the output as a phoneme class, one of the many phonemes in a language.)

### Decision boundaries and output neurons (M page 49)

[00:20:53] The instructor shows the picture of three classes in feature space (M page 49). In binary classification a simple decision boundary separated class 0 from class 1. Here the decision boundary becomes more complex, because it has to separate points of class 1, class 2 and class 3. As the number of target classes grows, the decision boundary, that is the model to be built, becomes harder and more complex. [00:21:56] For ImageNet, with 1000 classes, the decision boundary is very complex.

[00:21:56] One important point: the number of output neurons must increase. Binary classification had a single output neuron; multi-class classification has several. For a 10-class problem [heard: team class] there should be 10 output neurons, because each class gets its own predicted probability. You cannot know which class is correct until the probabilities for all of them have been computed.

(The part ends here, at 00:21:56, mid-explanation of why each class needs its own output neuron; part 2 continues.)

---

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

---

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

---

## Part 4 of 6 (01:02:58 to 01:20:49)

This part carries on with the multi-class worked example from the module PDF: one iteration of mini-batch stochastic gradient descent (SGD) on a tiny dataset of 4 points and 3 classes, with batch size 2 and learning rate 0.1. The instructor goes through the logits for the first mini-batch (M page 75), softmax applied to each row (M page 76), the error and the gradient (M page 77), and the weight update (M page 78). Students ask how softmax is applied, what "the entire batch" means, how the gradient leads to new weights, and why no log appears in the calculation. The instructor then walks the computational graph of one mini-batch step (M page 79) and the inference example where class 2 is predicted with 68.7% confidence (M pages 81 and 82). The part ends in the middle of an explanation of what training means.

### The first mini-batch: inputs and logits (M page 75)

[01:02:58] The instructor finishes setting up the first mini-batch. The batch size is 2, so the first two examples are taken. Each row of $X_B$ starts with a 1 for the bias ($x_0$), followed by the two features of that example: $(1, 2)$ for the first and $(2, 1)$ for the second. So

$$X_B = \begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 1 \end{bmatrix}.$$

The first two examples are in class 1 and class 2, so their one-hot labels are $(1, 0, 0)$ and $(0, 1, 0)$:

$$Y_B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}.$$

The logits are $Z_B = X_B W$, where $W$ is the weight matrix already initialised with small random values (M page 74):

$$W^{(0)} = \begin{bmatrix} 0.2 & 0.1 & -0.1 \\ 0.1 & -0.1 & 0.2 \\ -0.1 & 0.2 & 0.1 \end{bmatrix}.$$

Multiplying gives the slide's

$$Z_B = \begin{bmatrix} 0.1 & 0.4 & 0.3 \\ 0.4 & 0.2 & 0.1 \end{bmatrix}.$$

[Instructor asks] Is it clear how $Z_B$ is obtained? [Class] [01:03:55] A student says yes.

[01:03:55] The instructor adds that because $X_B$ already holds the column of 1s for the bias, there is no need to compute the bias term separately: $Z_B$ is just $X_B$ multiplied by $W$.

(Note from the cleaner: the first row of $Z_B$ checks out against $W^{(0)}$. Working the second row by hand gives $(0.3, 0.1, 0.4)$, not the slide's $(0.4, 0.2, 0.1)$. The instructor does not mention this.)

### Softmax applied to each row (M page 76)

[Instructor asks] [01:03:55] How are the softmax values for example 1, 0.280, 0.378 and 0.342, obtained from the logits?

[Class] [01:04:48] A student says by summing up [unclear: "ADAK", possibly "the exponentials"]; another says it is the transformation.

[01:04:51] The instructor works it out. For the first logit, 0.1, the value is

$$\frac{e^{0.1}}{e^{0.1} + e^{0.4} + e^{0.3}} \approx 0.280.$$

For 0.4 it is $e^{0.4} / (e^{0.1} + e^{0.4} + e^{0.3}) \approx 0.378$, and for 0.3 it is $e^{0.3} / (e^{0.1} + e^{0.4} + e^{0.3}) \approx 0.342$. In the same way, example 2 gives $\hat{y}^{(2)} \approx (0.387, 0.315, 0.298)^T$. The slide writes it with a transpose because the class wants it as a row. The instructor asks the class to keep track of the shape of each matrix, and of when a transpose is taken and when it is not, because in the end every matrix multiplication must be valid.

[01:05:58] $\hat{y}^{(1)}$ comes from the softmax of the first row of $Z_B$, and $\hat{y}^{(2)}$ from the softmax of the second row. For the whole batch the two are stacked:

$$\hat{Y}_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.387 & 0.315 & 0.298 \end{bmatrix}.$$

Softmax is applied to each row. There are two rows because the batch size is 2. [The instructor says "there are two classes" here; the two rows are the two examples, whose true classes are class 1 and class 2.]

[01:07:00] The true labels are already known: $y^{(1)} = (1, 0, 0)$ and $y^{(2)} = (0, 1, 0)$. The predicted values are $(0.280, 0.378, 0.342)$ for the first example and the second row for the second example, whose true class is class 2.

[Q] [01:07:28] A student asks to go back to the previous slide. $X_B$ is 2 by 3 and $W$ is 3 by 3 [the student says "3 into two"], so the product is a 2 by 3 matrix. Is softmax applied to that matrix per row, or some other way?

[A] [01:07:52] Per row. These are the logits that were computed. For the first example (the instructor says "class one") softmax is applied to the first row, and for the second example to the second row. The slide says so: apply softmax to each row. The student confirms it is per row.

[Q] [01:08:32] A student checks: the rows are not classes, are they? After the multiplication they are the predicted values for each of the inputs.

[A] [01:08:43] The instructor says the matrix at the top ($Z_B$) holds the logits, and the bottom one ($\hat{Y}_B$) holds the predictions. Put in one line: the example whose label is $(1, 0, 0)$ is predicted as $(0.280, 0.378, 0.342)$. The student sums up that softmax is applied to the raw predicted values to normalise them, and the instructor agrees.

[Q] [01:09:22] A student asks about the last line on the slide, "for the entire batch". Does the entire batch still mean only this mini-batch, the first two examples?

[A] [01:09:45] Yes. Because two examples were taken, $\hat{Y}_B$ has two rows. With batch gradient descent, all four examples would be used and there would be four rows. With SGD, only one training example would be taken instead of two, and softmax would be computed for that one row only.

### The error and the gradient (M page 77)

[01:10:21] Next the instructor computes what is called the loss here, the difference between the predictions and the labels, $\hat{Y}_B - Y_B$ (the captions have the subtraction in both orders; the slide has $\hat{Y}_B - Y_B$):

$$\hat{Y}_B - Y_B = \begin{bmatrix} 0.280 & 0.378 & 0.342 \\ 0.387 & 0.315 & 0.298 \end{bmatrix} - \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} -0.720 & 0.378 & 0.342 \\ 0.387 & -0.685 & 0.298 \end{bmatrix}.$$

The gradient for the mini-batch, from the formula (M page 68), is

$$\nabla J = \frac{1}{B} X_B^T (\hat{Y}_B - Y_B).$$

$B$ is the batch size. Two instances were taken, so the factor is $\frac{1}{2}$: the gradient is averaged over the examples in the batch.

[01:11:25] $X_B^T$ is the transpose of $X_B$:

$$X_B^T = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 2 & 1 \end{bmatrix}.$$

The subscript $B$ is there because only the two instances of this batch are used. After the matrix multiplication the result is the gradient. The instructor stresses that the symbol is the gradient, nabla (an inverted delta), $\nabla J$. The slide's result is

$$\nabla J \approx \begin{bmatrix} -0.024 & -0.496 & 0.469 \\ -0.167 & -0.154 & 0.320 \\ -0.527 & 0.036 & 0.491 \end{bmatrix}.$$

(Note from the cleaner: these are the rows that the update on M page 78 uses. Working $\frac{1}{2} X_B^T(\hat{Y}_B - Y_B)$ by hand gives the rows in a different order, bias row first: $(-0.167, -0.154, 0.320)$, $(0.027, -0.496, 0.469)$, $(-0.527, 0.036, 0.491)$. The instructor does not mention this.)

### The weight update (M page 78)

[01:12:26] The gradient is multiplied by the learning rate and subtracted from the old weights to give the new weights. The update rule is

$$W_{\text{new}} = W_{\text{old}} - \eta \nabla J, \qquad W^{(1)} = W^{(0)} - \eta \nabla J,$$

with learning rate $\eta = 0.1$ [heard: "lining rate", "planning and object"]. $W^{(0)}$ is the initial random weight matrix. After the update,

$$W^{(1)} = \begin{bmatrix} 0.202 & 0.150 & -0.147 \\ 0.117 & -0.085 & 0.168 \\ -0.047 & 0.196 & 0.051 \end{bmatrix}.$$

For example, the second row, which started as $(0.1, -0.1, 0.2)$, is now $(0.117, -0.085, 0.168)$. This is how the weights change.

[01:13:30] The same computation is repeated again and again, checking when the loss is at its lowest. What was shown is one iteration of mini-batch SGD. In the second iteration another 2 instances are taken from the four (the instructor says a random two; the slide says the next mini-batch, examples 3 and 4, with the updated weights). There is no need to initialise the weights again, because $W^{(1)}$ is already there. The process continues until the error converges.

[Q] [01:14:17] A student asks whether the formula only calculates delta J.

[A] [01:14:27] Yes, it computes the gradient of $J$. The instructor asks the class not to call it delta, because delta is the upright triangle $\Delta$; the inverted delta, $\nabla$, is the gradient. The student says that was the confusion: it was not clear how the weights get updated, and now it is clear that this is the gradient, which is then scaled and subtracted.

[Q] [01:14:58] A student asks why no log is used here.

[A] [01:15:07] The instructor says the gradient here is done in matrix form, to keep the working simple. When the loss is worked in its logarithmic form, the log of $\hat{y}$ appears; if the calculation is not put in matrix form, the log formula has to be used. Here everything is converted into matrix form, which is why the calculation is this simple. (Note from the cleaner: M page 68 gives $\frac{1}{B} X_B^T(\hat{Y}_B - Y_B)$ as the gradient of categorical cross-entropy with softmax. The log is in the loss itself; it drops out when the loss is differentiated.)

### Computational graph for one mini-batch step (M page 79)

[01:16:12] The instructor sums up the cycle using the graph on M page 79. Start with the weights $W$ and the batch $X_B$. Compute $Z_B$. Apply softmax to get $\hat{Y}_B$. Subtract the labels to get the error. From the error compute the gradient. Update the weights, and with the updated weights repeat the whole process.

[Instructor asks] When does this stop? (The question is left for later; a student comes in with a question.)

[Q] [01:17:03] A student asks whether it is fair to say that loss functions can be used differently. In matrix form the difference between $\hat{y}$ and $y$ is used directly; in another form the error can be penalised through the log for each class; but in the end $X^T$ is multiplied by some factor.

[A] [01:17:22] Yes. In this example categorical cross-entropy [heard: categorical loss entropy] was not used as such, which is why no log is visible. The example is there to show how the weights are updated in mini-batch SGD and how the gradient is computed. Categorical cross-entropy is the loss function for this model, and the instructor will gradually show an example that uses it. What was computed here is still a loss function whose gradient was taken. The student sums up that the only difference is the way the error is penalised and the rest is the same, and the instructor agrees: this example was shown because someone had asked how the computation goes.

[01:18:32] [Instructor asks] Is everyone following? [Class] Two students say yes.

[01:18:42] The instructor explains how the module is built: it goes concept by concept, as separate pieces, and as the course proceeds the pieces add up to the overall picture. Once they are joined, the ideas will become easier to connect.

### Inference: predicting a class (M pages 81 and 82)

[01:18:42] The next slides repeat the same process for a new input. The only new point is why the answer is class 2. For the new input, the logits are $z = W^T x = (1.2, 2.5, 0.8)^T$. Softmax gives

$$\hat{y} = \left(\frac{3.32}{17.73}, \frac{12.18}{17.73}, \frac{2.23}{17.73}\right) \approx (0.187, 0.687, 0.126),$$

since $e^{1.2} \approx 3.32$, $e^{2.5} \approx 12.18$, $e^{0.8} \approx 2.23$ and their sum is 17.73. The predicted class is the one with the largest probability, $\hat{k} = \arg\max_k \hat{y}_k = 2$.

[01:19:47] The model is most confident that the input is class 2, because its prediction is 0.687, that is 68.7%. This is how the output is read: compute $W^T x$, apply softmax to get $\hat{y}$, and the predicted class is the one with the highest confidence.

[Q] [01:20:25] A student asks whether this means all the given features are part of class 2.

[A] [01:20:49] No. In the dataset there are known values of $y$. Training tries to work out why an example belongs to class 2. Only if the model understands why something is class 2 can it predict whether a new, unknown example falls in class 2. The instructor compares training to being shown a pattern and working out how to remember it. (The part ends here, in the middle of this explanation; part 5 continues it.)

---

## Part 5 of 6 (01:21:52 to 01:38:59)

This part finishes the instructor's answer to a student's question from the end of part 4 (why the model is trained on labelled examples) with an analogy between training a model and preparing a student for an exam. It returns to the tiny four-point training set of the multi-class worked example (M pages 73 and 74) to say what generalising to a new point means, then explains underfitting and overfitting with the story of a child memorising a class 3 book, and names regularization as the remedy, to come later. A school example of solving two equations graphically is used to describe how a model learns from known points. Then the class moves to evaluation metrics for multi-class classification (M pages 84 to 86): accuracy, the K by K confusion matrix, one-vs-all per-class metrics and averaging, and the 3-class confusion matrix example, with its accuracy of 84.7 percent. The instructor starts computing precision and recall for class 1 with the class. There are no student questions in this part.

### Training as preparation for an exam

[01:21:52] (Continuing the answer from part 4.) If the model can remember a pattern by some mathematical means, then when an unknown pattern is given to it, it can map that pattern to the knowledge it already has. To explain how machine learning works, the instructor takes a completely different setting. Teaching the class how softmax works, how sigmoid works, how classification and regression work is like the training given to a machine learning model. The students try to understand what they are learning and the principle behind it, and so they are trained in a particular way. In the examination they will be given a new problem, and they have to apply what they learned to solve it.

[01:22:53] Their result shows how well they were trained. Machine learning is the same: the machine is taught what the pattern is, and when it is presented with unknown examples it uses what it has learned to predict which class a test example maps to. In the exam, a student looks at a problem and works out which part of the training is needed to solve it.

[01:23:53] How well that goes depends on how well the student learned during training. In the same way, the model is first trained and is then expected to generalise when it is presented with unknown inputs.

### What the model learns from the training set (M pages 73 and 74)

[01:23:53] The instructor goes back to the tiny dataset of the multi-class worked example (M page 73, with the bias column x0 added in the design matrix on M page 74: four examples, features x1 and x2, classes 1, 2 and 3). Because this is supervised learning, the classes are given with the data so that the model can be trained. From this data the neural network learns the pattern, the relationship between x0, x1, x2 and the classes 1, 2 and 3.

[01:24:56] Ultimately the model is trying to find a function: a model is nothing but a function, learned from the features it is shown. Suppose it is given x1 = 5 and x2 = 10. That point is not in the training examples; (5, 10) is an entirely new example. For (5, 10) the model should be able to predict whether it is in class 1, 2 or 3. That is the objective: the four data points are used to train, and once the model has learned enough it is given new points such as (5, 10) [unclear: the other example points the instructor names, heard as "5 - 1" and "10 to"] and left to predict the target class.

### Underfitting and overfitting

[01:25:57] Sometimes the number of training examples is not enough, and the model must be given more so that it can properly understand the pattern. The instructor will come to underfitting and overfitting [heard: under feet and over feet] later, but in short: if the model is given too few training examples, it underfits, because it does not understand the pattern. If it is given a huge number of training examples, it tends to memorise them, and it overfits; a model that has memorised does not generalise. (This is what was said. The usual account in the course material ties overfitting to a model that fits its training data too closely, often a model too complex for the data, rather than to having many examples; more data usually reduces overfitting.)

[01:25:57] The analogy: a parent takes a class 3 book and makes the child memorise every concept in it.

[01:26:58] Then the child gets a question paper that does not match what was memorised. The child will not do well, because the child memorised everything taught but does not generalise. When the question paper varies even a little, the child fails badly. That is not wanted. The child has overfitted: the child has memorised every training example, every data point, so any small deviation in the question paper from what was memorised causes trouble. The same thing happens in machine learning.

[01:27:58] Overfitting is not wanted. The other way round, if the child is taught too little, the child cannot generalise either, because the concepts given are not enough to sit the exam. That child is underfitted. A machine learning model is the same: with too few training examples it does not generalise, because it underfits; with too many it tends to memorise, and again it does not generalise, which is overfitting. A balance has to be struck between underfitting and overfitting, and keeping that balance is the greatest challenge in machine learning.

### Regularization, to come later

[01:27:58] Once a model has overfitted, some kind of regularization is applied to the weights to reduce the problem of overfitting. This will be done for neural networks too. There are several regularization techniques, such as batch normalization and early stopping, which the class will learn about in the near future.

[01:28:59] For now the class should understand that the right balance has to be found between underfitting and overfitting: the model should not be given so few data points that it underfits, and it should not be allowed to memorise all the training examples so that it fails to generalise on the test data. The number of instances given to the model should strike the right balance between the degree of underfitting and the degree of overfitting.

### Learning from known points, like solving equations graphically

[01:30:02] The objective is to ask what information is obtained from training, and to form the model from that information: a model that maps one function.

[01:30:15] In a very simple form, the class can recall from secondary school how to solve equations graphically. Take two equations:

```text
Y = X1 + 3 X2
Y = 2 X1 - X2
```

These two equations are used to solve for X1 and X2. For each pair of values of X1 and X2 there is a value of Y.

[01:31:22] When X1 = 0 and X2 = 0, Y = 0. When X1 = 1 and X2 = 1, the first equation gives Y = 1 + 3 = 4. In this way X1 and X2 are used to plot Y: one graph is plotted, another graph is plotted, and then the pair is solved for X1 and X2. The same thing happens with a model: it is given some known points, then some unknown points, and it finds the solution, as the graphs do. The model is made to understand how the data points behave in the feature space,

[01:32:25] and then it is given unknown data points, the test data, and left to predict. That lets the class evaluate how the model behaves on unknown data. The instructor notes that this example (M page 73) was already done.

### Evaluation metrics for multi-class classification (M page 84)

[01:32:25] Evaluation metrics for multi-class classification are almost the same as for binary classification, apart from a few things. Accuracy is already known: the number of correct predictions divided by N. In the binary case the number of correct predictions is true positives plus true negatives, and N is all the predictions, TP + TN + FN + FP:

```text
Accuracy = (TP + TN) / (TP + TN + FP + FN)
```

[01:33:31] The confusion matrix is a K by K matrix. The entry in row i and column j is the number of examples of class i that were predicted as class j. Two further things are needed for multi-class evaluation, beyond the usual precision, recall and accuracy: the one-vs-all strategy, which computes the metrics for each class separately, and averaging across the classes, by a macro average or a weighted average.

### The 3-class confusion matrix example (M page 85)

[01:33:31] The example on M page 85 is a confusion matrix for three classes, with the actual class on the rows and the predicted class on the columns:

```text
                 Predicted
                 Class 1  Class 2  Class 3
Actual Class 1      45        3        2
Actual Class 2       5       38        7
Actual Class 3       2        4       44
```

[01:34:34] Anyone who attended the last class will know what this means. The diagonal elements are the true predictions [heard: two classes, two predictions], where the actual and predicted classes are the same, which is why they are marked in green. Reading the first row: 45 examples are actually class 1 and predicted as class 1, so 45 correct predictions. 3 are actually class 1 but predicted as class 2, three misclassifications. 2 are actually class 1 but predicted as class 3, another two misclassifications. Adding along a row gives the total number of instances of that class. There are 50 examples per class:

[01:35:39] 45 + 3 + 2 = 50, 5 + 38 + 7 = 50 and 2 + 4 + 44 = 50, so every row sums to 50. Adding down a column gives the number of predictions for that class: how many data points were predicted as class 1, as class 2 and as class 3. So the column sums count predictions per class and the row sums count instances per class.

[01:35:39] Accuracy is then easy. The true predictions are 45 + 38 + 44 = 127. Dividing by the total number of instances, 50 per class, so 150:

```text
Accuracy = (45 + 38 + 44) / 150 = 127 / 150 = 0.847, or 84.7%
```

### Per-class precision and recall (M page 86)

[01:36:41] Per-class metrics: the precision for class k is the true positives for class k divided by the true positives plus the false positives for class k:

```text
Precision_k = TP_k / (TP_k + FP_k)
Recall_k    = TP_k / (TP_k + FN_k)
```

[Instructor asks] [01:36:41] Using this formula, someone should find the precision for class 1,

[01:37:18] and someone else the recall for class 1. Precision depends on false positives and recall on false negatives. That is why the two formulas are the same except for the denominator: precision adds the false positives, and recall has FN in place of FP. The instructor shows the two formulas, suggests the class take a screenshot, and goes back to the confusion matrix.

[Instructor asks] [01:38:21] For the precision of class 1, how many true positives are there for class 1?

[Class] [01:38:31] Two students answer 45.

[Instructor asks] [01:38:35] The instructor agrees: precision is 45 / (45 + FP_k). What is the number of false positives for class 1?

[Class] [01:38:46] One student answers 5 + 2 = 7. Another answers 3 + 2 = 5.

[01:38:52] The instructor takes the second answer: precision for class 1 is 45 / 50. [Class] A student says 0.9. (By the slide's layout, with actual classes on the rows, the false positives for class 1 are the other entries in the class 1 column, 5 + 2 = 7, as the first student said. So the precision for class 1 is 45 / 52, about 0.865, and 45 / 50 = 0.9 is the recall, since 3 + 2 = 5 are the false negatives in the class 1 row. In part 6 the instructor gives recall as 45 / 52, so the two values end up swapped.)

[Instructor asks] [01:38:59] Similarly for recall, only the false negatives are needed. How many false negatives are there for class 1? (The part ends here, before the answer; part 6 picks it up.)

---

## Part 6 of 6 (01:39:21 to 02:08:44)

This last part finishes the evaluation metrics for multi-class classification: recall for class 1 on the 3-class confusion matrix, the F1 score per class, macro and weighted averaging (with a question on what happens when the model gives every class the same probability), and top-K accuracy (M pages 85 to 88). The instructor then runs through the module summary and comparison tables (M pages 89 to 97) and closes with the module notebook: a single sigmoid neuron on the Breast Cancer Wisconsin dataset and a softmax classifier on the Iris dataset. The class ends with a pointer to the next lectures. The goodbyes at the end are left out.

### Recall and F1 for class 1 (M pages 85 and 86)

[01:39:21] The class is still working the per-class metrics on the 3-class confusion matrix from M page 85 (rows are the actual class, columns the predicted class):

```text
                 Predicted 1   Predicted 2   Predicted 3
Actual class 1        45             3             2
Actual class 2         5            38             7
Actual class 3         2             4            44
```

The instructor checks a count of 7 with the class [heard: "This is saving, right?"] and writes the result as 45 divided by 52. (Note for the reader: at the end of part 5 the precision for class 1 was worked as 45/50 = 0.9, and here 45/52 appears for recall. With rows as the actual class, as on M page 85, the false positives for class 1 are the rest of column 1, 5 + 2 = 7, so precision for class 1 = 45 / (45 + 7) = 45/52, about 0.865; the false negatives for class 1 are the rest of row 1, 3 + 2 = 5, so recall for class 1 = 45 / (45 + 5) = 45/50 = 0.9. The two seem to have been swapped in the live working.)

[01:39:28] With the precision and recall for class 1 known, the F1 score for class k is the harmonic mean of the precision and recall for class k (M page 86):

$$F1_k = 2 \cdot \frac{\text{Precision}_k \times \text{Recall}_k}{\text{Precision}_k + \text{Recall}_k}$$

### Averaging strategies: macro average (M page 87)

[01:39:28] To get one number for the whole model, the per-class metrics are combined. The first strategy is the macro average, a simple average across classes. For macro precision, the precision is computed for each class (class 1 as above, then class 2 and class 3) and the simple average is taken:

$$\text{Precision}_{\text{macro}} = \frac{1}{K}\sum_{k=1}^{K} \text{Precision}_k$$

This shows how the model performs over all the classes. [01:40:29] The instructor first says "weighted average" and corrects it: macro precision is the simple average of the precision values, not a weighted one.

[Q] [01:40:42] A student asks: what if the model predicts all the classes as equal, for example 0.33 each, summing to one, so class 1, class 2 and class 3 get the same probability?

[A] [01:40:56] The instructor says the macro precision then comes out the same. The student asks whether the prediction would then be taken as right. [01:41:10] The instructor says nothing can be assumed: the calculation is purely mathematical and depends on what the model has output. If the precision and recall values look dubious, the mathematics cannot be changed, because the precision and recall come from the model itself. The fix is to go back to the model: check and modify its parameters, look into the training, try other methods.

### Weighted average and class imbalance (M page 87)

[01:42:09] The second strategy is the weighted average, where each class gets a weight according to its frequency. The macro average is useful when there is no class imbalance, as in the class example, where each of the three classes had 50 instances, so all classes are treated equally. In real life the classes often do not appear equally often in the training examples. For example, a model is shown images of cats, dogs and tigers, and there are 10 images of cats, 40 of dogs and 30 of tigers. [01:43:09] The macro average is then not a good method, because the class frequencies differ. Instead, the precision of a more frequent class is given more weight: say a weight of 0.6 for the class with the highest frequency, 0.3 for the class with moderate frequency and 0.1 for the class with the least frequency. Each class's precision is multiplied by its weight and the results added. When the average carries a weight factor that depends on class frequency, it becomes the weighted precision:

$$\text{Precision}_{\text{weighted}} = \sum_{k=1}^{K} w_k \cdot \text{Precision}_k, \qquad w_k = \frac{N_k}{N}$$

[01:44:14] Usually the weight is w_k = N_k / N, the number of examples of class k over the total. The instructor's numbers here: 40 tiger images, 20 cat images and 10 dog images, so N = 40 + 20 + 10 = 70. The weight for cat is 10/70, for tiger 40/70 and for dog 30/70. (The counts change during the example: first 10 cats, 40 dogs and 30 tigers, then 40 tigers, 20 cats and 10 dogs, and the weights given do not add to 1. The method is the point: w_k is the count of class k divided by the total count.) The weighted average accounts for class imbalance, where the classes appear in the training examples with different frequencies.

### Top-K accuracy (M page 88, with the inference example on M page 82)

[01:45:18] The last metric is top-K accuracy: a prediction counts as correct if the true class is among the model's top K predictions.

$$\text{Top-K Accuracy} = \frac{1}{N}\sum_{i=1}^{N} \left[\, y^{(i)} \in \text{Top-K}(\hat{y}^{(i)}) \,\right]$$

To make it concrete the instructor goes back to the inference example (M page 82), where the softmax output was class 1: 0.187, class 2: 0.687, class 3: 0.126. Class 2, with 68.7% confidence, has the highest probability, so it is the top-1 prediction. The top-2 predictions are class 2 with 68.7% and class 1 with 18.7%. [01:46:23] The top-3 predictions add class 3 with 12.6%. Listing the top predictions shows how confident the model is.

[01:46:23] Sometimes the logits are very close, so the probabilities for y1, y2 and y3 come out nearly equal [unclear: numbers written on screen, around 0.32 to 0.34 each], with y2 slightly the highest. [01:47:23] Top-1 accuracy takes y2 as the target class. But the model is almost equally confident about the other two classes: it is confused, since the probabilities are so close. Taking y2 blindly as the target class can miss that nuance. These are the cases where top-2 or top-3 predictions are used, [01:48:26] to see what the other possible target classes are in this distribution.

### Summary of multi-class classification (M page 89) and implementation tips (M pages 91 and 92)

[01:48:26] The summary of multi-class classification (M page 89): the process is the same as for binary classification, with one change: one-hot encoding turns the classes into matrix form. Softmax is applied, the cross-entropy loss is computed across all K classes, then the gradient, [01:49:27] and the steps repeat until the loss is at its minimum. The implementation tips and debugging pages (M pages 91 and 92) are left for the class to check themselves.

### Comparing identity, sigmoid and softmax (M page 94) and the loss functions (M page 95)

[01:49:27] Comparing the three activations (M page 94):

- The identity function, f(z) = z, means no activation: the model is purely linear, so it is used in regression (linear regression). Regression values can be any real value from minus infinity to plus infinity.
- Logistic regression (binary classification) uses the sigmoid, which maps values from minus infinity to plus infinity into probabilities between 0 and 1.
- [01:50:28] Multi-class classification uses softmax [heard: "software"].

The loss functions page (M page 95) lists for each case what the loss penalises, what the prediction is, what the target output is and what type of output it gives. The instructor says everything is collected there.

### Gradient descent variants (M page 96)

[01:51:34] Batch gradient descent uses all N examples per update; stochastic gradient descent uses one training example; mini-batch uses a part of the data of size B, the batch size.

### Comparison of linear models (M page 97)

[01:51:34] This page shows how regression, binary classification and multi-class classification differ, and the instructor leaves it for self-study since all the concepts have been covered:

- Loss: regression uses mean squared error, logistic regression uses binary cross-entropy, multi-class uses categorical cross-entropy [heard: "categorical loss entropy"].
- Evaluation: regression [heard: "integration"] uses MSE, RMSE and R squared [heard: "MAC, RNAC, and R-squared"]; [01:52:35] binary uses accuracy, precision and recall; multi-class uses the confusion matrix and top-K, and also macro precision and weighted precision.
- Learning: regression can use batch gradient descent or SGD; binary uses SGD or mini-batch; multi-class mostly uses mini-batch SGD, which is why the multi-class worked example was based on mini-batch SGD. In an earlier class the binary classification problem was done with SGD and the regression problem with batch gradient descent; that problem is uploaded on the Teams platform.
- [01:53:43] The last row gives examples of when each technique is used; the instructor does not go into it.

This completes Module 4.

### Notebook demo: binary classification on Breast Cancer Wisconsin

[01:54:41] The instructor opens the notebook `module4_classification_breast_cancer_iris.ipynb`, which has two problems: binary classification and multi-class classification. The binary problem uses the Breast Cancer Wisconsin dataset: whether a person has breast cancer or not, a purely binary task. All cells are run first, then explained.

[01:55:42] Cell starting `# Breast Cancer Wisconsin dataset is loaded automatically through scikit-learn.`:

```python
data = load_breast_cancer()
X, y = data.data.astype("float32"), data.target.astype("float32")

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train = scaler.fit_transform(X_train).astype("float32")
X_test = scaler.transform(X_test).astype("float32")

X_train_tf = tf.constant(X_train)
y_train_tf = tf.constant(y_train.reshape(-1, 1))
X_test_tf = tf.constant(X_test)
y_test_tf = tf.constant(y_test.reshape(-1, 1))
```

X is the feature matrix (the feature vectors) and y the labels. The train test split uses test_size = 0.2 because, as said repeatedly, the whole dataset cannot be used for training if the class wants to check how the model generalises: 20% is kept aside for testing and 80% is used for training. [01:56:46] The split gives four matrices: X_train, the feature vectors for 80% of the data; X_test, the feature vectors for the other 20%; y_train, the label vector for the training instances; and y_test, the label vector for the test instances.

The data is scaled with the standard scaler [heard: "standard scalar"], because scaling helps the model converge: there should be no erratic values in the feature vectors. [01:57:48] X_train goes through fit_transform and X_test only through transform, because X_test does not take part in training, while X_train does. Either way, the feature vectors in both the training set and the test set are scaled.

The labels are reshaped with reshape(-1, 1). The instructor's reason is that the bias is not of interest here and this is for only one neuron [unclear: reasoning partly lost]. (In the code, reshape(-1, 1) turns the label vector into a single column, to match the shape of the neuron's output.)

[01:58:51] The cell prints the counts: 30 input features (the instructor says the dataset has 30 features, x1 to x30 [heard: "50 features"]), 455 training samples (80% of the data) and 114 test samples, so the dataset has 455 + 114 = 569 instances in total.

```text
Input features: 30
Training samples: 455
Test samples: 114
```

[01:58:51] Cell starting `# Single sigmoid neuron.`:

```python
w = tf.Variable(tf.random.normal([X_train.shape[1], 1], stddev=0.01), dtype=tf.float32)
b = tf.Variable(tf.zeros([1], dtype=tf.float32))

def sigmoid(z):
    return tf.sigmoid(z)

def binary_cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0 - eps)
    return -tf.reduce_mean(
        y_true * tf.math.log(y_prob)
        + (1.0 - y_true) * tf.math.log(1.0 - y_prob)
    )
```

The sigmoid activation is used because this is binary classification, and the activation in logistic regression is the sigmoid. [01:59:53] w is the weight vector and b the bias. The instructor says the bias is all ones, every value of the bias vector set to one. (The code sets b with tf.zeros, so the bias actually starts at zero.) The weights are drawn at random according to their shape with a standard deviation of 0.01 (the instructor calls this a standard scaling; it is a small random normal initialisation, as on M page 91). The sigmoid is applied to z, which is w transpose x plus b, written Xw + b. The loss is the binary cross-entropy, the same formula as before: y_true times log of y hat, plus (1 - y_true) times log of (1 - y hat), [02:00:54] with a minus sign in front, and the mean taken (sum, then divide by the number of instances) to give the average BCE loss.

[02:00:54] Cell starting `eta = 0.05`:

```python
eta = 0.05
epochs = 300
loss_history = []

for epoch in range(1, epochs + 1):
    with tf.GradientTape() as tape:
        logits = X_train_tf @ w + b
        y_prob = sigmoid(logits)
        loss = binary_cross_entropy(y_train_tf, y_prob)

    dw, db = tape.gradient(loss, [w, b])

    # Gradient descent update
    w.assign_sub(eta * dw)
    b.assign_sub(eta * db)

    loss_history.append(float(loss))

    if epoch == 1 or epoch % 50 == 0:
        print(f"Epoch {epoch:3d} | Binary cross-entropy: {float(loss):.6f}")
```

The learning rate eta is 0.05 and there are 300 epochs, so the weights are updated 300 times. In each epoch the logits are computed as Xw + b from X_train, the probabilities as the sigmoid of the logits, and the loss by calling the binary cross-entropy function on the actual y_train and the predicted values. [02:01:57] Then the gradients dw and db are found: the partial derivative of the loss with respect to the weights and with respect to the bias. The update subtracts eta times dw from the old weights (and eta times db from the bias). The loss is printed every 50 epochs and falls steadily, from about 0.7 at epoch 1 to about 0.08 at epoch 300.

```text
Epoch   1 | Binary cross-entropy: 0.702820
Epoch  50 | Binary cross-entropy: 0.167524
...
Epoch 300 | Binary cross-entropy: 0.087279
```

[02:02:58] Cell starting `test_probs = sigmoid(X_test_tf @ w + b)`:

```python
test_probs = sigmoid(X_test_tf @ w + b).numpy().ravel()
test_preds = (test_probs >= 0.5).astype(int)

accuracy = np.mean(test_preds == y_test)
print(f"Breast Cancer test accuracy: {accuracy:.4f}")
```

The test probabilities come from the sigmoid on the test set. A probability of 0.5 or more is taken as class 1, otherwise class 0. The test accuracy is 97.37% (0.9737). The next cell (`plt.figure(figsize=(6, 4))`) plots the loss over the epochs: high at first, much lower after 300 epochs.

### Notebook demo: multi-class classification on Iris

[02:02:58] The multi-class problem uses the Iris dataset, a three-class problem with three types of flower: setosa, versicolor [heard: "varsicular"] and virginica. The process is the same, except that the activation is now softmax [heard: "Sock Max"], so the instructor does not go through the detailed calculation again.

[02:04:29] Cell starting `# Iris dataset is loaded automatically through scikit-learn.`: the same 80% train, 20% test split and the same scaling, with num_classes = 3. Of the 150 instances, 120 are training samples and 30 test samples.

```text
Classes: ['setosa' 'versicolor' 'virginica']
Training samples: 120
Test samples: 30
```

Cell starting `# Three output neurons, one for each Iris class.`:

```python
W = tf.Variable(
    tf.random.normal([X_train.shape[1], num_classes], stddev=0.01),
    dtype=tf.float32
)
B = tf.Variable(tf.zeros([num_classes], dtype=tf.float32))

def softmax(z):
    z = z - tf.reduce_max(z, axis=1, keepdims=True)
    return tf.exp(z) / tf.reduce_sum(tf.exp(z), axis=1, keepdims=True)

def cross_entropy(y_true, y_prob, eps=1e-7):
    y_prob = tf.clip_by_value(y_prob, eps, 1.0)
    one_hot = tf.one_hot(y_true, depth=num_classes)
    return -tf.reduce_mean(
        tf.reduce_sum(one_hot * tf.math.log(y_prob), axis=1)
    )
```

The softmax function returns e to the z divided by the sum of e to the z over all K classes. [02:05:46] The categorical cross-entropy function multiplies the one-hot encoded true labels by the log of the predicted probabilities: the true classes have to be one-hot encoded, which is what tf.one_hot does, and that one-hot vector times the log of the predicted probabilities, summed and averaged with a minus sign, is what the function returns.

Cell starting `eta = 0.1`: this time the learning rate is 0.1, with 300 epochs, and the training loop is the same as before. [02:06:52] The loss falls from about 1.09 (the printed value is 1.103) to 0.21 over 300 epochs, and the test accuracy is 90% (0.9000). The last cell plots how the loss fell over the 300 iterations.

```text
Epoch   1 | Cross-entropy: 1.103062
...
Epoch 300 | Cross-entropy: 0.212444
Iris test accuracy: 0.9000
```

(Note for the reader: both training loops compute the gradient on all of X_train in every epoch, so the demo uses batch gradient descent, although the slides recommend mini-batch SGD for multi-class.)

[02:06:52] This is the demo of how scikit-learn and this Python (TensorFlow) code use the sigmoid for binary classification and softmax for multi-class classification. The instructor asks for questions; there are none.

### What comes next

[02:07:57] The next class starts the multi-layer perceptron in detail: how the gradient is updated through the hidden layer. So far the class has dealt with one neuron and no hidden layer; from the next class it deals with hidden neurons. Over the next three lectures the course will finish the multi-layer perceptron and convolutional neural networks.

### Course notes

- [02:07:57] The class ends a little early because the instructor has another class at 1:30.

The part ends at the close of the lecture.
