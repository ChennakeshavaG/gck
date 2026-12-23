---
title: "Week 5"
description: "Classification with many classes: softmax, categorical cross-entropy, one step of mini-batch SGD by hand, and how to score the model."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 4](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/) worked with two classes: one sigmoid neuron, binary cross-entropy, SGD by hand, and the scores of a classifier. This week moves to more than two classes. One output neuron per class replaces the single neuron, softmax takes the place of the sigmoid, and categorical cross-entropy takes the place of binary cross-entropy. The training loop stays the same. With two classes, softmax reduces to the sigmoid and the new loss reduces to the old one, so week 4's model is a special case of this week's.

A small data set (four points, three classes) is trained by hand, then in NumPy, then used to ask what the model says about a new point. The week closes the part of the course on networks without a hidden layer. Its last post sets regression, two classes and many classes side by side, and reads two TensorFlow programs. The limit of all these models: the decision boundaries are straight. [Week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/) adds hidden layers, which let the boundary bend, and backpropagation, which trains them. The output layer and loss from this week stay in use there.

Pages build on each other, so read in order and do the calculations with pen and paper. Note that the batch size is written $B$ this week; week 6 writes it $m$, because $B$ names a layer there.

## By the end of this week

- Build the multi-class model: one-hot labels, a weight matrix with one column per class, logits $Z = XW$; count its parameters, $(d + 1) \times K$.
- Say why its decision boundaries stay straight.
- Work out softmax for a few logits, say why it uses exponentials, and why adding the same number to every logit changes nothing.
- Work out categorical cross-entropy for one example and for a batch, and show that for two classes it is binary cross-entropy.
- Know the loss of a blind guess, $\log K$, and use it to judge a first loss.
- Run one step of mini-batch SGD by hand (logits, softmax, error, gradient, update) and check that the loss fell.
- Derive the slope of the loss in the logits, $\hat{y} - y$, and say where the log went.
- Write softmax regression in NumPy, and find a planted mistake in such a program.
- Use a trained model on a new input, and say why a high probability is no proof.
- Tell underfitting from overfitting by the training and test scores, and name a remedy for each.
- Read a confusion matrix with many classes: precision and recall per class, macro and weighted average, top-K accuracy.
- Choose between two models by the mistake that costs more.
- Pick the output layer, loss and scores for regression, two classes and many classes.

## If your class notes say something else

- The parameter count is a product, $(d + 1) \times K$, not a sum. See [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).
- The three straight boundaries between three classes usually meet at one point. The T shape on the slide is something this model cannot give exactly. See [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).
- The loss grows logarithmically as the true class's probability falls, not exponentially: each tenfold drop adds 2.30. See [Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/).
- $\hat{y} - y$ is the slope of the loss in the logits, not the loss itself. The loss is minus the log of the true class's probability. See [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).
- Categorical cross-entropy is used in the hand-worked step, through its gradient. Class said it was not. See [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).
- The worked step on the slides has slips. Row 2 of the logits is (0.4, 0.3, 0.1), not (0.4, 0.2, 0.1). Row 2 of softmax is (0.378, 0.342, 0.280), not (0.387, 0.315, 0.298). The gradient entry for $x_1$ and class 1 is 0.018, not $-0.024$. The new weights on the slide follow from the wrong values, so they differ a little too. See [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).
- All-zero starting weights work for these models without a hidden layer. The advice "avoid zeros" is needed once there are hidden layers, because neurons of one layer would then stay alike. See [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).
- Overfitting comes from a model too flexible for its data, or trained too long. More data usually reduces it. Too many examples do not cause it. See [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/).
- Batch normalization is mainly for faster, more stable training. The usual regularizers are weight decay, early stopping and dropout. See [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/).
- For class 1 in the 3 by 3 table, precision is 45/52 = 0.865 (column) and recall is 45/50 = 0.90 (row). Class had them swapped. See [Scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).
- In the notebook the biases start at 0, not 1. See [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/).

## For the exam

Softmax and its loss appeared in 5 of the 7 past mid-sem papers looked at. The two newest (December 2025 and January 2026, 100 marks each) each gave one whole question of 20 marks to softmax regression: a hand calculation, a table to read, and code. The December paper also had a choice between two models.

**Forms seen:**

- Logits given (3 or 5 of them): probabilities, predicted class, right or wrong, loss, and in one paper what the size of the loss says. In three papers, 6 and 8 of 100 marks in the newest two. Steps that earn: exponentials, their sum, the divisions, the largest one named, minus the log of the true class.
- Precision, recall or accuracy from a table with 3 or 4 classes, and what a mix-up between two classes means. In both newest papers, 6 of 100 each.
- Which of two models to deploy. Say which mistake costs more, use the given numbers, choose, name one drawback. In both newest papers.
- Softmax regression in NumPy: fill the blanks (5 marks, December 2025) or find 3 errors and fix them (6 marks, January 2026). Blanks: the softmax sum with `axis=1, keepdims=True`, the logits, the gradient, the update, `argmax`. Planted errors: the wrong axis in the softmax sum, the minus of the loss missing, `argmin`. The program and a table of such slips are in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).
- The derivation of the slope of categorical cross-entropy in the logits: one older paper, 5 of 30 marks. Carry it to $\hat{y}_k - y_k$ for every class; one key stops early, at $-y_k(1 - \hat{y}_k)$.
- High training score, low test score: name it and name a remedy (two older papers). Few or many features for 500 rows, which generalises better (December 2025).
- Short: what softmax is for, and whether a two-class task can use it (yes, with two outputs; one sigmoid output does the same).
- One paper printed a sigmoid output with binary loss for a 5-class task. The answer has to say that 5 outputs with softmax are needed.

**Mistakes that cost marks:**

- Taking the loss of the predicted class in place of the true one.
- Counting classes from 1 when the paper counts from 0.
- Using log base 10. Log means the natural log.
- Mixing up row and column in the table.
- Counting the biases, or leaving them out, without reading what the paper says.

**Practise with pen and paper:**

- Softmax and the loss for three logits.
- The second mini-batch, question 6 of [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).
- The scores in question 1 and the choice in question 7 of [Scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).
- The NumPy program, written from memory.

All topics with practice questions: [Deep Neural Networks: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/). A full paper against the clock: [Deep Neural Networks: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/); its question 4 is on this week.
