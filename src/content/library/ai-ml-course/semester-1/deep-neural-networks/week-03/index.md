---
title: "Week 3"
description: "Linear regression as one neuron trained by gradient descent, derived, computed, and checked by hand."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/) ended with a problem: the step function inside the perceptron has no useful slope, so gradient descent cannot work with it. This week removes that step function. The same neuron, with the identity in its place, predicts a number instead of a class. That is linear regression written as a single neuron, and it is the smallest network that gradient descent can train.

The model and its update rule reuse linear regression, the cost function, and gradient descent from [Introduction to Machine Learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/). That subject writes $\theta$ and $\alpha$ where this week writes $w$ and $\eta$; short reminders and links are given along the way.

The week follows one path: the model and its symbols; the weight update derived with the chain rule for one example; the same update for all examples at once using matrices; the shape of the loss surface and the role of the learning rate; one neuron trained on real cars in TensorFlow; and finally, scoring the result and fixing training when it goes wrong.

Every number can still be checked by hand, because the network is a single neuron. Deep networks are trained by the same steps with a longer chain, which is what the later weeks build toward. [Week 4](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/) adds one more regression step by hand, on three patients, and then moves to classification with the sigmoid.

Read the pages in order.

## By the end of this week

- Write linear regression as one neuron with the identity activation; read $x_j^{(i)}$, $w$, $b$
- Derive the update for a weight and the bias with the chain rule: three local slopes multiplied
- Check a slope by nudging a weight a little
- Build the design matrix with its column of ones; compute $\hat{y} = Xw$ and the gradient $-(1/N)\,X^T e$; check the sizes
- Run one or two steps of batch gradient descent by hand and check that the cost fell
- Write the same loop in NumPy, and find a missing transpose, a missing division by $N$, or a wrong sign in it
- Say why the loss is half the squared error, and why it is a bowl for a linear neuron
- Say what a learning rate that is too small or too large does; find the largest safe rate for a simple bowl
- Set the perceptron rule beside gradient descent: same formula, different output, different origin
- Read a TensorFlow training loop: model, loss, gradient tape, update
- Compute MSE, RMSE, MAE, and $R^2$ for a few rows; say if an RMSE is acceptable; choose between two models
- Decide when to stop; scale features; work through a checklist when training goes wrong

## If your class notes say something else

- A linear model assumes a linear relationship between inputs and target. Class said "linearly separable", which is about classes. See [One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/).
- The board writes the error as $y - \hat{y}$, with a plus in the update. The slides write $\hat{y} - y$, with a minus. Both give the same step. Do not mix them. See [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).
- For five rows and two features, $X$ is 5 by 3 (a row per example, a column per feature plus the ones). Class said 3 by 5, which is $X^T$. See [All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).
- The predictions are the column $Xw$. The slides write the row $w^T X^T$: same numbers, but $y$ is a column, so use $Xw$. See [All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).
- A bowl-shaped loss leads to the lowest point only if the learning rate is small enough. Class said such functions converge, without this condition. See [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).
- Setting the derivative to zero and solving is the closed form. Gradient descent takes steps until the slope is near zero. See [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).
- The board's batch update has no $1/N$. With it, the step is the average over the rows. Without it, the learning rate has to be $N$ times smaller for the same step. See [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).
- The notebook predicts MPG from horsepower. Class said the reverse. See [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).
- The notebook's loss goes flat at 0.388 because training has converged: no straight line does better on those cars. Class suggested the learning rate may be too small. See [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).
- The notebook's loss has no half, so its gradient is twice this week's. See [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).
- Early stopping watches the validation loss. Class used the name for stopping when the training loss stops changing. See [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).
- Large starting weights do not by themselves make one linear neuron diverge; they cost epochs. The slides say they can cause divergence. Very large numbers can still overflow. See [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).
- Min-max scaling and standardization are two methods. Class first called min-max "standard scaling". See [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).
- A house's own price per square foot cannot be a feature: it needs the price being predicted. The average for other houses already sold nearby can. See [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).

## For the exam

This is session 3 of 8 for the closed-book mid-semester exam. Seven past mid-sem papers were looked at. In the two newest (December 2025, January 2026) one of the five 20-mark questions is on linear regression. The older papers have no linear regression question.

**One batch step by hand.** December 2025, 6 of 100, two rows. Write the predictions, the cost, the gradient, and the new weights. Class said up to two steps on a small data set. State the cost used: with $1/(2N)$ the gradient is $(1/N)\,X^T(\hat{y} - y)$; with $1/N$ the cost and the gradient both double.

**Code.** Both newest papers. Fill the blanks: `np.dot(X, w)`, `np.dot(X.T, error) / N`, `w - lr * gradient`. Or find three errors, fix each, and say what it does. Planted errors: the square missing in MSE, `X.T` missing, plus in the update. Class said there is no coding in the exam; these two papers had it, so practise it. First check how the program writes the error: with $\hat{y} - y$ the update has a minus.

**Learning rate and loss surface.** 6 of 7 papers, more than any other topic. Forms: update given weights with a small and a large rate and compare; steps on a function of one variable; the best and the largest rate from the curvature (how fast the slope changes); raw or scaled feature, which needs fewer epochs and why. For a bowl with curvature $c$, $1/c$ lands on the bottom in one step, and above $2/c$ it diverges. If asked for the change, give the change, not the new weight.

**Predict and judge.** December 2025. Predict from given weights and say if the answer is sensible (3 of 100). Is this RMSE acceptable (3 of 100): take the root, compare with the size of the target.

**Which model to deploy.** Both newest papers. For house prices on a public website (January 2026, 6 of 100) the marked answer picks the model that can be explained. Name one drawback.

**Computational graph.** 4 of 7 papers, none of the two newest. Values forward, local slopes backward, multiply along the path, add where a variable has two paths. The [matrix form post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/#one-step-as-a-computational-graph) draws one step this way.

**Ideas class said to expect:** what the learning rate does, why the error is squared, why the bowl helps, the perceptron against gradient descent, what a perceptron cannot do.

**From the slides' checklist:** a loss that goes up and down means the learning rate is too large. That is the answer to give. (With all rows at once and one standardized input, the loss of a linear neuron does not do this; it does with mini-batches and hidden layers.)

**Practise:** the [two steps on three houses](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/#two-steps-by-hand-on-three-houses), on paper; the NumPy loop from memory; the [one-point step](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/#one-step-by-hand) at rates 0.1 and 1; the [four scores on three rows](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#four-scores-on-one-small-example).

Then use [Deep Neural Networks: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/) (its Block 2 is linear regression and the learning rate), and the [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/) (its question 2 is linear regression).
