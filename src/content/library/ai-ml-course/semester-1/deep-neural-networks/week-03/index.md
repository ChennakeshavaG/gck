---
title: "Week 3"
description: "Linear regression as one neuron, its gradient descent update derived with the chain rule, the same step for all examples at once in matrix form, the loss bowl and the learning rate, the perceptron rule set beside gradient descent, one neuron trained in TensorFlow, and how to score and debug a regression model."
---

These notes build on weeks 1 and 2 of this subject and on the Machine Learning posts on linear regression, the cost function and gradient descent. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's third lecture, taught on 15 November.

By the end of the week you should be able to:

- write linear regression as one neuron with an identity output, and read the symbols $x_j^{(i)}$, $w$ and $b$
- derive the update for one weight and the bias with the chain rule, as three local slopes multiplied together
- build the design matrix with its column of ones, and compute $\hat{y} = Xw$ and the gradient $-\frac{1}{N}X^T e$ for a small data set
- run one or two steps of batch gradient descent by hand and check that the cost fell
- say why the loss is half the squared error, why that loss is a bowl, and what a learning rate that is too small or too large does
- set the perceptron rule beside the gradient descent rule, and say what is the same and what differs
- read a TensorFlow training loop: the model, the loss, the gradient tape and the update
- compute MSE, RMSE, MAE and $R^2$ for a few rows, and say what each one tells you
- choose a learning rate, decide when to stop, scale the features, and work through a checklist when training goes wrong

**Next:** week 4 opens with one more regression step worked by hand, then turns to classification.

## To check

Every page of this week is a draft until you approve it.

No handwritten notes were shared. The ten board slides are redrawn as figures; none is copied. The three-patient problem in this week's materials is worked in week 4, where the class worked it, and in the Machine Learning post [One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/).

Where the pages differ from what was said in class, on purpose:

- [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/): a linear model has a "linear relationship" between inputs and output (class said "linearly separable", which is about classes). The sum over features runs over $j = 1$ to $d$, not over the examples.
- [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/): the derivation is for a linear neuron. The perceptron's rule has the same shape, but its step output has no useful slope, so its rule cannot be derived this way. A minus sign lost on the board is restored. The week writes the error as target minus prediction and says once how weeks 1 and 2 write it.
- [All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/): the design matrix for five rows and two features is 5 by 3 (class said 3 by 5, which is its transpose). The predictions are the column $Xw$ (the deck writes a row times $X^T$, which gives the same numbers as a row). The contour picture uses a made-up stretched bowl, as its caption says.
- [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/): the one-point step lowers the loss by 75 percent (class said up to 80). A bowl-shaped loss is sure to be reached only with a small enough learning rate. Setting the derivative to zero is the closed form; gradient descent steps until the slope is near zero.
- [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/): the notebook predicts MPG from horsepower (class said the reverse). Its flat loss at 0.388 is convergence: it is the lowest loss a straight line can reach on these cars (class suggested the learning rate may be too small). XOR's printed prediction is 1 0 0 0. The perceptron rule is the LMS rule's shape applied to a step output, which no squared-error loss produces.
- [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/): early stopping watches the validation loss (class used the name for stopping when the training loss stops changing). A house's own price per square foot cannot be a feature, because it needs the price being predicted; the average for other houses in the locality can. Large starting weights cannot by themselves make one linear neuron diverge; they cost epochs (the deck says they can cause divergence). With batch descent on one linear neuron the loss does not rise and fall in turn. Min-max scaling and standardization are different methods (class first called min-max "standard scaling").

Added beyond the class, to confirm you want them:

- the identity activation and why it suits regression, a short Java loop for the dot product (page 01)
- the nudge check of a slope, the sign comparison table, the derivation framed as the first backward pass (page 02)
- a trial on the five-row table, the second iteration on the houses, the batch loop as pseudocode, the computational graph of one step (page 03)
- the absolute-error corner, the same step at other learning rates with its limit, where $\frac{1}{N}$ comes from, the best line for the three rows (page 04)
- the LMS (Widrow-Hoff) name, automatic differentiation, the same loop in plain NumPy, why the notebook starts at 1.020 and stops at 0.388, and a demo that trains one neuron live (page 05)
- the four scores worked on three rows, what an outlier does to MAE and RMSE, the z-score next to min-max, the four stopping rules applied to the notebook's curve (page 06)

Things a writer or checker was unsure of:

- Board slide 8's side table (rows (2, 5), (3, 6), (2, 4)) is rebuilt from partly unreadable ink; the spoken working agrees with it.
- The figures that use Greek letters write them in words (rate, gradient, sum), because the site's fonts do not have them.
- The demo on page 05 has been checked in a browser at phone width but not yet on a phone by touch.
- Most pages run over the 2,500 words aimed for; the fixers cut repeats between pages and stopped where cutting more would drop facts.

## Course notes

- The slides were shared at the break.
- What the exam asks from this module: up to two iterations of gradient descent on a small data set, the MSE over several instances, and questions on ideas (the learning rate, the squared error, the bowl, the perceptron against gradient descent, the perceptron's limits).
- There is no coding in the exam; coding is in the assignment.
- A sample problem with three or four instances, the notebooks, the slides and the board annotations are to be shared.
- Sample questions will follow each module, and personal notes after four lectures.
- Labs run through webinars and the virtual lab.
- Next class starts classification, with overfitting and underfitting.
