---
title: "Week 5"
description: "Classification with many classes: one output neuron per class, softmax, categorical cross-entropy, one step of mini-batch SGD worked by hand, using the trained model and learning that generalises, multi-class metrics, and the whole module side by side and in code."
---

These notes build on weeks 3 and 4 of this subject: gradient descent for one neuron, the sigmoid, binary cross-entropy and SGD. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's fifth lecture, taught on 29 November, which finishes the module on linear networks.

By the end of the week you should be able to:

- build the multi-class model: one-hot labels, a weight matrix with one column per class, and the logits $Z = XW$
- say why its decision boundaries stay straight, and count its parameters, $(d + 1) \times K$
- compute softmax for a few logits, say why it uses exponentials, and say why adding the same number to every logit changes nothing
- compute categorical cross-entropy for a batch, and show that with two classes it is binary cross-entropy
- run one step of mini-batch SGD by hand: logits, softmax, error, gradient and update, and check that the loss fell
- say why the gradient is $\hat{y} - y$ with no log in it
- use a trained model on a new input, and tell underfitting from overfitting
- build a multi-class confusion matrix, score each class one against the rest, and compute macro and weighted averages and top-K accuracy
- set regression, binary and multi-class classification side by side, and read the notebook's breast cancer and Iris models

**Next:** week 6 adds hidden layers: deep feedforward networks and backpropagation.

## To check

Every page of this week is a draft until you approve it.

No handwritten notes were shared, and the week had no deck of its own: it uses pages 44 to 99 of week 4's module deck. None of its pictures is copied.

Where the pages differ from what was said in class or printed in the deck, on purpose:

- [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/): the parameter count is $(d + 1) \times K$, a product (class said $d + 1 + K$). A mini-batch of 4 from 1,000 rows gives 250 updates per pass, each averaged over the 4. The speech example follows the deck (a phoneme is the output). The three-class boundaries are redrawn as three lines meeting at one point: the deck's T shape cannot come from this model, and the page says why. Softmax is not linear but keeps the order of the logits, so the boundaries stay straight (class said softmax makes the output nonlinear). The four-row data set is the best reading of an unclear stretch of the recording (00:25:03); nothing later depends on its values.
- [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/): the comparison of $\hat{y}$ with the one-hot label is made by the loss; $\hat{y} - y$ appears as its gradient (class described it as the loss). Softmax outputs lie strictly between 0 and 1 (the deck once writes [0, 1]).
- [Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/): the loss grows logarithmically, not exponentially. Binary cross-entropy's bracket of two terms is the sum for two classes (class called the second sum the only difference). The Iris notebook's 1.103 is the loss of its starting weights.
- [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/): the deck's worked step has slips, and the page uses the corrected chain throughout. In the deck, row 2 of the logits is wrong (it should be 0.4, 0.3, 0.1), row 2 of the softmax output and of the error follow from it, one gradient entry is printed as −0.024 where it should be +0.027, and so the deck's new weights differ. The approved map suggested an aside in the page naming these slips; it was taken out, because the pages never refer to the slides, and the list is here instead. The transcript's copy of the starting weights has two rows swapped; the page uses the deck's. Categorical cross-entropy is used in the step, through its gradient (class said it was not used as such). Small random starting weights are explained with the right reason (a confidently wrong start); the map's "softmax saturates" holds only for confidently right examples.
- [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/): overfitting comes from a model too flexible for its data or trained too long, and more data usually reduces it (class said too many examples cause it). Batch normalization is a training aid with a mild regularizing side effect; weight decay, early stopping and dropout are the usual regularizers. The two-points example is given in its clean form.
- [Scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/): class 1's precision is 45/52 = 0.865 and its recall 45/50 = 0.90 (they were swapped in class). The cat, dog and tiger counts follow the first set given (10, 40, 30). With every class at one third, the page shows what happens to the scores instead of the answer given in class.
- [Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/): the notebook's bias starts at 0, not 1. The deck's sanity checks are reworded where they were loose ("a tiny data set should reach 100 percent" holds only if a straight boundary can split it). The loss curves are drawn from the printed values only.

Added beyond the class, to confirm you want them:

- the MNIST parameter count, the size check for $Z = XW$, and why the boundaries stay straight (page 01)
- why exponentials, the probability ratio $e^{z_i - z_j}$, softmax's slopes, the stable softmax, and a demo that moves the logits (page 02)
- the blind-guess landmark $\log K$, the K = 2 derivation, why the loss is convex for this model (page 03)
- the loss before and after the step, the gradient derived, the second mini-batch as an exercise (page 04)
- the training run on the four points to epoch 500, decision regions, and a demo that trains and classifies a new point (page 05)
- the folded one-against-the-rest tables, the tie case, weighted recall equal to accuracy (page 06)
- what clipping prevents, why `reshape(-1, 1)` matters, the label encoding of the breast cancer data, and a mini-batch loop (page 07)

New figure marks to confirm:

- a third class is drawn as a diamond, beside the triangle and square (pages 01 and 05)
- labels set along a slanted line (page 01)
- a probability vector drawn as one bar split into its class shares (page 02)

Things a writer or checker was unsure of:

- Most pages run over the 2,500 words aimed for; the fixers cut repeats and stopped where cutting more would drop facts.
- The demos have been checked in a browser at phone width but not yet on a phone by touch.

## Course notes

- Solved mid-sem problems will come for each topic. See also [Deep Neural Networks: what the mid-sem asks](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/).
- The mid-sem runs up to CNNs; RNNs come after it.
- The plan for the remaining classes was given at the start: deep feedforward networks and backpropagation, then CNNs.
- Attend live, and stay with one section.
- The assignment is on the portal, with a submission window of ten days to two weeks.
- The earlier problems are uploaded on Teams.
- The lecturer checked at the start whether the class had worked the problems. The class ended early.
