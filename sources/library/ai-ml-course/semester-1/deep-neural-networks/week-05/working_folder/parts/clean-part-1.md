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
