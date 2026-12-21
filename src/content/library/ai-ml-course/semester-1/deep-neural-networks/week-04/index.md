---
title: "Week 4"
description: "One more regression step worked on three patients, then classification: thresholds and the kinds of classification, the sigmoid and logistic regression as one neuron, binary cross-entropy and its gradient, stochastic gradient descent worked by hand, and how to judge a classifier."
---

These notes build on weeks 1 to 3 of this subject, especially week 3's gradient descent for one neuron and its matrix form. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's fourth lecture, taught on 22 November.

By the end of the week you should be able to:

- run one batch gradient descent step on a small table in matrix form, check the cost after it, and say why unscaled features make it blow up
- tell regression from classification by the target, and binary, multi-class and multi-label classification apart
- say why a straight line cannot give probabilities, and what the sigmoid does instead
- write logistic regression as one neuron, compute its output for a few inputs, and read off the class
- derive the sigmoid's slope, $\sigma(z)(1 - \sigma(z))$, and say why it is at most 0.25
- compute binary cross-entropy for a few predictions, build its formula from its two penalties, and say why squared error is a poor loss for a yes or no output
- derive the one-neuron gradient, $(\hat{y} - y)x$, with the chain rule
- tell batch, stochastic and mini-batch gradient descent apart, and run two steps of SGD by hand
- build a confusion matrix, compute accuracy, precision, recall and F1, and say which mistake matters more for a given task

**Next:** week 5 finishes classification with many classes: softmax, categorical cross-entropy and one mini-batch step by hand.

## To check

Every page of this week is a draft until you approve it.

No handwritten notes were shared. The class was taught from a copy of the module deck written on by hand, which was not shared; the pages use the plain PDF of the same deck. None of its pictures is copied.

Where the pages differ from what was said in class or printed in the deck, on purpose:

- [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/): kept short, because the Machine Learning post [One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) already works the arithmetic. The page adds the cost after the step (0.139 to 209) and why. With two features the model is a plane, not a line. Only libraries that train by gradient descent do this arithmetic; scikit-learn's `LinearRegression` uses the closed form. The page keeps the problem's own symbols ($\alpha$, $m$, $\hat{y} - y$) and says once how they match week 3's.
- [From regression to classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/): binary classification is the task and logistic regression one model for it (the class called them the same thing). The two cuts for three classes are made up for the picture.
- [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/): the minus sign in $e^{-z}$ is there so the curve rises; it has nothing to do with gradients flowing backwards. The rule is $\sigma(z) \ge 0.5$, which is the same as $z \ge 0$ (the class wrote "z ≥ 0.5"). The table of five examples uses the corrected $z$ column. The sigmoid's output lies strictly between 0 and 1 (the deck once writes [0, 1]).
- [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/): $\hat{y}$ is the predicted chance of class 1, not the class predicted. Squared error fails here because of the sigmoid: it gives almost no slope when the model is confidently wrong. It is the cost in the weights that is one bowl, not "the two curves add up to a bowl". The loss grows without limit, logarithmically (the deck says exponentially).
- [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/): the deck and the class said one step moves two examples towards 0; in fact each step moved all four predictions the same way, and the page shows why. Batch sizes are usually powers of 2 by convention, and the last batch may be smaller (the class said a multiple of 4, all the same size). The scores after step 2 use the deck's printed values.
- [Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/): the ten points have two false positives (the class first said one). Accuracy is fair when the classes are about equally common and says little when one is rare (the class said it is never a proper measure on its own). The sigmoid scores of the ten points are made up so the counts come out as in class.

Added beyond the class, to confirm you want them:

- the cost check after the step and the rate limit (page 01)
- a least squares line through 0 and 1 labels moved by one far example (page 02)
- the logit as log-odds, the sigmoid's slope derived, a demo that moves the weight and the bias (page 03)
- convexity in the weights, maximum likelihood, the slope table against squared error, the gradient derived (page 04)
- the run over 50 epochs with batch descent compared, a demo that steps SGD on four students (page 05)
- F1 as a harmonic mean, the threshold as the reason precision and recall pull against each other, data leakage, and a demo that moves the threshold (page 06)

Things a writer or checker was unsure of:

- Most pages run over the 2,500 words aimed for, counting What to remember and Test yourself; the fixers cut repeats and stopped where cutting more would drop facts.
- The demos have been checked in a browser at phone width but not yet on a phone by touch.

## Course notes

- The three-patient kind of problem can come in the exam; rework it and check it against the solution document. Logistic regression with its metrics is asked every year: see [Deep Neural Networks: what the mid-sem asks](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/).
- Listen to each lecture more than once, and ask anything, in class or outside it. A numerical problem was promised (the SGD example on page 05).
- The PDF of the module shows the numerical example more cleanly than the copy used in class.
- Plan to the mid-sem: finish classification, then backpropagation for the multilayer network, then CNNs. Classes 6 to 8 end the mid-sem syllabus.
- Before week 5, read about the softmax function and the categorical cross-entropy loss. The next class also takes up validation and test sets, the train and test split, and regularization.
- Ask at the start if the recording has not been started.
