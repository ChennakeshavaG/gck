---
title: "How a model learns from its error"
date: 2026-10-25
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The training loop behind both a straight line and a deep network: predict, measure the loss, update the parameters, repeat."
---

A model starts out giving wrong answers. It might predict a home's price hundreds of rupees off, or miss the word "Alexa" half the time. The question is: how does it get better, and what exactly changes inside it?

The answer is the same whether the model is a straight line or a deep network. It is a loop: predict, measure how far off with a loss function, change the model's numbers so the loss gets smaller, and repeat. If you have worked through [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) in the Machine Learning subject, you have already seen this loop for a straight line. A deep network learns the same way.

## Data in, model out

A model does not appear from nowhere. It is built from data, in a stage called **training**: a learning algorithm takes in examples and produces a model. The learning algorithm uses a loss function to judge each attempt at a model and steer toward a better one.

Once training is done, the model is used on its own. A new input goes in, and a prediction $\hat{y}$ (said "y hat") comes out.

```figure
pipeline
Training: data flows into a learning algorithm, which holds a loss function inside it, and a model comes out. In use: a new input flows into the model, and a prediction comes out.
```

## The example: price per square foot

Suppose you want to predict the price per square foot of a home in Kolkata. Before looking at any model, ask yourself: which facts about a home would help predict its price? In the table, prices are in rupees per square foot.

| Row $i$ | Locality $x_1$ | Size in sq ft $x_2$ | Price $y_i$ |
| --- | --- | --- | --- |
| 1 | Dum Dum | 800 | 800 |
| 2 | Garia | 750 | 1200 |
| 3 | Jadavpur | 1100 | 1500 |
| new | A | B | $\hat{y}$ |

Locality and size are the [features](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/). Price per square foot is the label. Each row pairs features with their label, so this is [supervised learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/).

The small number under $x$ counts features: $x_1$ is locality, $x_2$ is size, and $d = 2$ features in total. The small number under $y$ counts rows: $y_1 = 800$, $y_2 = 1200$ and $y_3 = 1500$, with $N = 3$ rows. The last row is a new home whose price is unknown, so the model gives $\hat{y}$ for it.

A note on subscripts: in the [earlier post on features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/), $x_i$ means the whole row $i$ of features. Here, $x_1$ and $x_2$ name single features. The Machine Learning posts write a whole row as $x^{(i)}$, with the row number in brackets above. That notation is not needed again in this post.

## Holding one row back

How do you find out whether a model is any good? You ask it about a row whose answer you already know, but which the model has not seen during training. This is the idea behind a [test set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

Here, train on Dum Dum and Garia only. The learning algorithm builds a function $f$ from those two rows. Then ask it for Jadavpur.

Suppose it predicts 1200. The true value is 1500, so the error is 300 rupees per square foot, too low. The learned function takes only the features as input: $\hat{y} = f(x)$. Labels are used in training only, to build $f$. If you wrote $f(x_i, y_i)$, the model would need the price in order to predict the price.

```figure
holdout
Three steps. Train on two rows, with Jadavpur held back. Predict: the model gives 1200 for Jadavpur. Compare: on a price scale, the prediction 1200 sits 300 below the true value 1500.
```

One held-back row is a test set of one row. Real test sets hold many rows, because one row says little. Think of it like a test your code was not written from.

There is an important condition: this is honest only while the row stays out of training. If you change the parameters to shrink Jadavpur's error of 300, then Jadavpur is being trained on and is no longer a test. Done properly, errors on the training rows drive the changes. The test row is left untouched and scored only at the end.

## The form stays, the numbers change

Suppose training gave an equation of this form:

$$
\hat{y} = 2x_1 + 3x_2 + 1
$$

These numbers are only to show the form. With a real size of 1100, $3x_2$ alone is 3300, so this equation would not give 1200. Also, locality is a name, so it has to be [turned into a number or numbers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) first. Here, $x_1$ stands for one number.

The form is fixed: each feature times a number, added up, plus a constant. The numbers 2, 3, and 1 are the [**parameters**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) the model has learned. They are also called coefficients. The constant 1 is the intercept.

This is called linear because each feature appears only to the first power, and no two features are multiplied together.

Training changes 2, 3, and 1 to lower the error on the training rows. It never changes the form. Think of the familiar equation $y = mx + c$. Change $m$ and the line turns. Change $c$ and the line moves up or down. But it is always still a straight line. For a circle, you change the centre and the radius, but it is always still a circle.

```figure
family
Left panel: four straight lines with different slopes and intercepts, one highlighted. Right panel: three circles with different centres and radii, one highlighted. Each panel shows one family of models.
```

A **family of models** is all the models one form can give by changing only its parameters. This is the same thing as the [hypothesis space](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) from the Machine Learning subject. A **model** is the form with the trained numbers in it. The model is the equation itself.

Each kind of model has its own form. For [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/):

$$
\begin{aligned}
h_\theta(x) &= \theta_0 + \theta_1 x_1 \\
             &\quad + \theta_2 x_2 \\
             &\quad + \dots + \theta_d x_d
\end{aligned}
$$

Here $h_\theta(x)$ is the prediction, the same thing as $\hat{y}$. $\theta_0$ is the intercept. $\theta_1$ through $\theta_d$ are the coefficients of the $d$ features. The house equation is this form with $d = 2$, $\theta_0 = 1$, $\theta_1 = 2$, $\theta_2 = 3$.

The learning algorithm does not invent the form. **Training a model** means finding the parameter values with which it fits the training data best, as measured by the loss.

Training cannot rescue a wrong form. No straight line fits points on a curve. When no member of the family fits, there are two ways forward:

- Widen the family by adding terms such as $x^2$, as [polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) does.
- Choose a different kind of model entirely.

If you think in Java: the form is a method whose code is fixed, and which reads a few constants from configuration. Training rewrites the configuration, never the code.

```java
// the form: fixed code. w1, w2 and b: the parameters
double predict(double x1, double x2) {
    return w1 * x1 + w2 * x2 + b;   // now 2, 3 and 1
}
```

## Measuring the error: mean squared error

When a model predicts a number and there are many rows, you need to boil all the individual errors down to a single number. The usual choice is the **mean squared error**, or MSE:

$$
\begin{aligned}
\text{MSE} &= \frac{1}{N}
  \sum_{i=1}^{N}
  ( \hat{y}_i - y_i )^2
\end{aligned}
$$

$N$ is the number of rows, $\hat{y}_i$ is the prediction for row $i$, and $y_i$ is its true value.

The steps, and why each one is done:

1. For each row, compute the error: predicted minus true.
2. Square it. This keeps errors above and below the truth from [cancelling when added](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/). It also makes a large error count for much more: twice the error gives four times the square.
3. Add up all the squares.
4. Divide by $N$ to get an average, so the result does not grow only because there are more rows.

Here is a worked example with three rows. Only the true and predicted values matter here, never the features:

| $y$ | $\hat{y}$ | $\hat{y} - y$ | squared |
| --- | --- | --- | --- |
| 3 | 3.2 | $+0.2$ | 0.04 |
| 2 | 1.9 | $-0.1$ | 0.01 |
| 5 | 4.7 | $-0.3$ | 0.09 |

The sum of the squares is 0.14. Dividing by 3 gives $\text{MSE} = 0.14 / 3 \approx 0.047$.

```figure
mse
Each squared error drawn as a square whose side is the error. The last, highlighted square has the mean area, 0.047.
```

Notice that the error of 0.3 gives 0.09 of the total 0.14, about 64 percent. The largest error dominates, because squaring makes large errors count for more.

MSE has no square root in it. Its square root is the **root mean squared error**, or [RMSE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/), which comes out in the same units as $y$. Here $\sqrt{0.14 / 3} \approx 0.216$, the side of the highlighted square.

The [cost function $J$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) of linear regression uses the same sum divided by $2n$, where $n$ is the number of rows there, the same as $N$ here. So $J$ is half the MSE. Halving every value does not move the lowest point, so the best parameters are the same.

## The objective: make the loss small

The function that measures the error goes by several names: error function, **loss function**, cost function, **objective function**. They all point to one idea: a single number for how badly the model is doing.

Some books keep "loss" for one row and "cost" for the average over all rows, but in practice the terms are used loosely. The convention is that lower is better. A score where higher is better, such as accuracy, can be turned into a loss by putting a minus sign in front.

Learning means improving at a task over time. The loss measures the improvement. The objective of training is to make the loss as small as possible. So learning is an optimisation problem: find the parameter values where the loss is lowest.

```figure
loop
The training loop. Design the model, predict on data, measure the loss, check whether the loss is small enough. Yes: stop. No: update the parameters, then back to predict on data.
```

Training usually starts with random parameters. For the house example, each pass through the loop measures the error on Dum Dum and Garia, then moves the parameters to shrink it. Jadavpur is scored once, at the end.

When to stop? Two common tests:

- The loss drops below a small threshold $\epsilon$ (said "epsilon"), such as 0.001. The size of $\epsilon$ depends on how much error the task can accept. This fails when the family cannot get that low: the loss never reaches $\epsilon$.
- Compare the loss before and after a pass. Stop when it changes by [less than $\epsilon$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).

One pass of the loop may read [all the rows, or a fresh handful of them](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/).

A short comparison: think of teaching a child to write the letter A. The teacher knows a correct A, compares each attempt with it, and corrects the next one. Close enough, and the child stops and moves on to B.

## The four parts of every problem

Every machine learning problem trained this way has four parts. To see them side by side, consider a second example alongside the house prices.

A **wake word** is the word that switches on a voice assistant, such as "Alexa" or "Hey Siri". A wake word model listens to a short audio clip and answers whether the word was said.

```figure
wake
An audio clip, drawn as a sound wave, flows into a wake word model, which gives out yes or no.
```

The four parts, and what each one does:

- **Data**: the examples to learn from.
- **Model**: turns data into predictions.
- **Objective**: says how badly the model is doing.
- **Learning algorithm**: adjusts the parameters to make the objective small.

| Part | House prices | Wake word |
| --- | --- | --- |
| Data | rows of the table | labelled audio clips |
| Model | the linear equation above | a deep network |
| Objective | mean squared error | binary cross-entropy |
| Algorithm | gradient descent | gradient descent |

Binary cross-entropy is explained in the next section. In the deep network, gradient descent gets its slopes from backpropagation, which the last section describes.

The first figure in this post already shows these four: data, learning algorithm with the loss inside it, and the model that comes out.

A model may take in one type of data and give out another. Sound in, yes or no out. Face recognition: photo in, yes or no out. A deep model does this by many transformations in a row, [a chain of functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

To build a wake word model, you pin down the input and the output exactly, choose a family of models, collect many clips each labelled as holding the wake word or not, and train. The same family suits "Alexa" and "Hey Siri": they are similar tasks. The form is the same, the clips differ, and so the parameters at the end differ.

## A loss for yes or no: binary cross-entropy

The wake word model answers yes or no, which makes it a [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). Its label $y$ is 1 for yes and 0 for no. Its output $\hat{y}$ is a number between 0 and 1: the predicted chance of yes.

MSE worked for predicting a price, but a yes-or-no problem usually uses a different loss. Before the formula, two things about logarithms. Here $\log$ means the natural logarithm. Its key values: $\log 1 = 0$. The log of a number between 0 and 1 is negative, and it falls without limit as the number nears 0.

- $\log 0.9 = -0.105$
- $\log 0.5 = -0.693$
- $\log 0.1 = -2.303$

The idea is simple: the loss of a row is minus the log of the chance the model gave to the right answer. If the right answer was given a chance near 1, the loss is near 0. If it was given a chance near 0, the loss is very large.

- For a row with $y = 1$: the loss is $-\log \hat{y}$.
- For a row with $y = 0$: the loss is $-\log(1 - \hat{y})$, where $1 - \hat{y}$ is the predicted chance of no.

Both cases fit into one formula. Averaged over all rows, this is **binary cross-entropy**, or BCE:

$$
\begin{aligned}
\text{BCE} &= -\frac{1}{N}
  \sum_{i=1}^{N} \big[ y_i \log \hat{y}_i \\
  &\quad + (1 - y_i) \log(1 - \hat{y}_i) \big]
\end{aligned}
$$

$y_i$ is the label of row $i$, and $\hat{y}_i$ is the predicted chance of yes for that row.

For any single row, only one of the two terms counts. When $y_i = 1$, the second term is multiplied by 0 and vanishes. When $y_i = 0$, the first term is multiplied by 0 and vanishes. The minus sign in front is there because the logs are negative, and the minus makes the loss positive. Without it, lower would no longer mean better.

```figure
bce
Loss of one row plotted against the predicted chance of yes. The highlighted curve is for a row whose answer is yes: near 0 at the right end, rising without limit toward the left. The other curve, for a row whose answer is no, is its mirror image. Marked points: 0.105 for yes at 0.9, 0.223 for no at 0.2, and 2.303 for yes at 0.1.
```

A worked example with two rows:

- Row 1: $y = 1$, $\hat{y} = 0.9$. Loss is $-\log 0.9 = 0.105$.
- Row 2: $y = 0$, $\hat{y} = 0.2$, so the chance of no is 0.8. Loss is $-\log 0.8 = 0.223$.
- BCE $= (0.105 + 0.223) / 2 = 0.164$.

Now suppose row 1 had been given $\hat{y} = 0.1$ instead, a confident wrong answer. Its loss would be $-\log 0.1 = 2.303$, about 22 times the loss of 0.105. Binary cross-entropy punishes confident mistakes severely.

Why not use MSE here? Two reasons.

First, the label is 0 or 1 and $\hat{y}$ is between 0 and 1, so the squared error of a single row never passes 1. A confident wrong answer costs far less than under BCE, which has no upper limit. For the row above with $y = 1$ and $\hat{y} = 0.1$: the squared error is 0.81, while BCE gives 2.303.

Second, when $\hat{y}$ comes from a [**sigmoid**](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), an S-shaped function that squeezes any number into the range 0 to 1 (covered in a later post): MSE gives a loss surface (the loss plotted against the parameters) with flat stretches where [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) barely moves, and training stalls.

MSE for a yes-or-no problem is possible but a poor choice. BCE is the usual one. Where the formula comes from is explained in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

## The learning algorithm

A **learning algorithm** is the procedure that searches for the parameter values that make the loss smallest. The most common one in deep learning is [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): from the current parameters, take a small step in the direction that lowers the loss fastest, and repeat.

The [parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) of a neural network are the weights on the connections and a bias for each node after the input layer. The constant 1 in the house equation plays the part of a bias. Machine learning says coefficients and intercept; networks say weights and biases.

[**Backpropagation**](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) works out the slope for each weight and bias, meaning how the loss changes as that number changes. Gradient descent then uses those slopes to update them. These are two separate jobs, covered in a later post.

A network's form is fixed when its [layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) and connections are chosen. The hidden layers' functions, $h_1 = f_1(x)$ and the rest, keep their form. Only the weights and biases inside them change. So training a deep network is the same as training the line: the same loop, with many more parameters.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_1, x_2$ | "x one", "x two": the first and second feature |
| $d$ | "d": the number of features |
| $N$ | "N": the number of rows |
| $y_i$ | "y i": the true value, or label, of row $i$ |
| $\hat{y}_i$ | "y hat i": the prediction for row $i$ |
| $f$ | "f": the function the model has learned |
| $\theta_0, \theta_1, \dots$ | "theta zero", "theta one": the parameters of linear regression |
| $\sum_{i=1}^{N}$ | "sum over i from 1 to N": add up over all the rows |
| $\epsilon$ | "epsilon": a small threshold for stopping |
| $\log$ | "log": here the natural logarithm |

## What to remember

- Training: data in, model out. In use: $\hat{y} = f(x)$, features only.
- Test: keep rows out of training, never tune on them, score them at the end.
- A model is the equation. The form is fixed; training changes only the parameters: coefficients in machine learning, weights and biases in a network. If no member of the family fits, widen the family (add terms such as $x^2$) or choose another kind of model.
- MSE is the mean of the squared errors. True 3, 2, 5 and predicted 3.2, 1.9, 4.7 give 0.047.
- Lower loss is better. The loop: predict, measure, check, update, until the loss is small enough or has nearly stopped changing.
- Four parts: data, model, objective, learning algorithm. For yes or no the objective is usually binary cross-entropy. The algorithm is usually gradient descent, and in a network the slopes come from backpropagation.

## Test yourself

1. True values 4, 1, 6. Predictions 5, 1, 4. Find the MSE and RMSE.

2. BCE of two rows: a "no" predicted at $\hat{y} = 0.9$, and a "yes" predicted at $\hat{y} = 0.5$. Which row costs more, and why?

3. A model is a straight line, $\hat{y} = mx + c$. For each case, can training fix it, or must the family change? (a) Every prediction is 300 too low. (b) The line rises while the data falls. (c) The points lie on a curve that bends back down.

4. A model is trained on all three rows of the house table, then scored on the same three rows, and the error is 0. Why does this say little about a new home?

5. A network is a chain of [layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), each a function of the one before. What does training change in it, and what does it leave alone?

6. Draw the training loop from memory: six boxes, and where each answer of the check leads.

> **Answers.**
>
> 1. Errors: 1, 0, $-2$. Squares: 1, 0, 4. MSE $= 5/3 \approx 1.667$. RMSE $= \sqrt{5/3} \approx 1.291$.
>
> 2. The "no" at 0.9: $-\log(1 - 0.9)$, which is $-\log 0.1 = 2.303$. The "yes" at 0.5: $-\log 0.5 = 0.693$. BCE $= 2.996 / 2 \approx 1.498$. The first row costs more: a wrong answer given a chance of 0.9 is a confident mistake. At 0.5 the model was only unsure.
>
> 3. (a) Training: raise $c$ by 300. (b) Training: $m$ becomes negative, $c$ changes to match. (c) The family must change. No straight line follows a curve that bends back down. Add a term such as $x^2$, or choose a different kind of model.
>
> 4. The model has already seen those answers. With locality coded as one number, the form has three parameters, and three parameters can usually fit three rows exactly, whatever the rows say. An honest test uses a row held back from training, never tuned on.
>
> 5. Training changes the parameters: weights on the connections, and the bias of each node after the input layer. It leaves the form: the number of layers, the nodes in each, and how they are connected.
>
> 6. Design the model, predict on data, measure the loss, check "loss small enough?". Yes: stop. No: update parameters, then back to predict on data.

## Figures

```html figure=pipeline
<svg viewBox="0 0 300 180" role="img" aria-label="Two rows of boxes joined by arrows. Training: data flows into a learning algorithm, which holds a loss function inside it, and the learning algorithm gives out a model. In use: a new input flows into the model, which gives out a prediction, y-hat.">
  <style>.pipeline-loss { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">training</text>
  <rect class="fig-box" id="pipeline-data" x="8.5" y="44.5" width="52" height="32" rx="4"/>
  <text class="fig-note" x="34.5" y="64.5" text-anchor="middle">data</text>
  <rect class="fig-box" id="pipeline-algo" x="80.5" y="24.5" width="136" height="72" rx="4"/>
  <text class="fig-text" x="148.5" y="44" text-anchor="middle">learning algorithm</text>
  <rect class="pipeline-loss" x="98.5" y="56.5" width="100" height="28" rx="4"/>
  <text class="fig-text" x="148.5" y="74.5" text-anchor="middle">loss function</text>
  <rect class="fig-box" id="pipeline-model" x="236.5" y="44.5" width="56" height="32" rx="4"/>
  <text class="fig-text" x="264.5" y="64.5" text-anchor="middle">model</text>
  <path class="fig-line" d="M60.5 60.5 H80.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-algo"/>
  <path class="fig-line" d="M216.5 60.5 H236.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-model"/>
  <text class="fig-note" x="8" y="124">in use</text>
  <rect class="fig-box" x="8.5" y="136.5" width="92" height="32" rx="4"/>
  <text class="fig-note" x="54.5" y="156.5" text-anchor="middle">new input</text>
  <rect class="fig-box" id="pipeline-model2" x="120.5" y="136.5" width="56" height="32" rx="4"/>
  <text class="fig-note" x="148.5" y="156.5" text-anchor="middle">model</text>
  <rect class="fig-box" id="pipeline-pred" x="196.5" y="136.5" width="96" height="32" rx="4"/>
  <text class="fig-note" x="244.5" y="156.5" text-anchor="middle">prediction ŷ</text>
  <path class="fig-line" d="M100.5 152.5 H120.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-model2"/>
  <path class="fig-line" d="M176.5 152.5 H196.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-pred"/>
</svg>
```

```html figure=holdout
<svg viewBox="0 0 300 256" role="img" aria-label="Three steps, top to bottom. Step 1: a table of three localities; Dum Dum, 800 square feet, 800 rupees per square foot, and Garia, 750, 1200, are used for training; Jadavpur, 1100, 1500, is held back. Step 2: the model predicts Jadavpur's price: y-hat is 1200. Step 3: on a price scale, the prediction 1200 sits 300 below the true value 1500.">
  <style>.holdout-train { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); } .holdout-back { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .holdout-pred { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .holdout-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .holdout-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="16">1. train</text>
  <text class="fig-note" x="124" y="36" text-anchor="end">size</text>
  <text class="fig-note" x="192" y="36" text-anchor="end">price</text>
  <rect class="holdout-train" x="8.5" y="42.5" width="192" height="38" rx="4"/>
  <rect class="holdout-back" x="8.5" y="83.5" width="192" height="20" rx="4"/>
  <text class="fig-text" x="16" y="58">Dum Dum</text>
  <text class="fig-text" x="124" y="58" text-anchor="end">800</text>
  <text class="fig-text" x="192" y="58" text-anchor="end">800</text>
  <text class="fig-text" x="16" y="75">Garia</text>
  <text class="fig-text" x="124" y="75" text-anchor="end">750</text>
  <text class="fig-text" x="192" y="75" text-anchor="end">1200</text>
  <text class="fig-note" x="16" y="97">Jadavpur</text>
  <text class="fig-note" x="124" y="97" text-anchor="end">1100</text>
  <text class="fig-note" x="192" y="97" text-anchor="end">1500</text>
  <text class="fig-note" x="212" y="97">held back</text>
  <text class="fig-text" x="8" y="128">2. predict</text>
  <text class="fig-note" x="16" y="152">Jadavpur</text>
  <text class="fig-note" x="124" y="152" text-anchor="end">1100</text>
  <rect class="holdout-pred" x="136.5" y="138.5" width="64" height="20" rx="4"/>
  <text class="fig-text" x="168.5" y="152.5" text-anchor="middle">ŷ = 1200</text>
  <text class="fig-text" x="8" y="184">3. compare</text>
  <path class="fig-line" d="M40 228.5 H280"/>
  <path class="fig-line" d="M40 225.5 V231.5"/>
  <path class="fig-line" d="M88 225.5 V231.5"/>
  <path class="fig-line" d="M136 225.5 V231.5"/>
  <path class="fig-line" d="M184 225.5 V231.5"/>
  <path class="fig-line" d="M232 225.5 V231.5"/>
  <path class="fig-line" d="M280 225.5 V231.5"/>
  <path class="fig-line fig-focus" d="M88 208.5 H232 M88 204.5 V212.5 M232 204.5 V212.5" data-value="300"/>
  <text class="fig-text" x="160" y="200" text-anchor="middle">300 too low</text>
  <circle class="holdout-ring" cx="88" cy="228.5" r="4.5"/>
  <circle class="holdout-dot" cx="232" cy="228.5" r="4.5"/>
  <text class="fig-note" x="88" y="248" text-anchor="middle">ŷ = 1200</text>
  <text class="fig-note" x="232" y="248" text-anchor="middle">y = 1500</text>
</svg>
```

```html figure=family
<svg viewBox="0 0 300 184" role="img" aria-label="Two panels side by side. Left, lines: four straight lines with different slopes and intercepts, one highlighted; every one is still a straight line. Right, circles: three circles with different centres and radii, one highlighted; every one is still a circle.">
  <style>.family-one { fill: none; stroke: var(--muted); stroke-width: 1.5; } .family-hi { fill: none; stroke: var(--accent); stroke-width: 2.5; } .family-fill { fill: var(--accent); fill-opacity: 0.14; }</style>
  <text class="fig-text" x="76.5" y="18" text-anchor="middle">lines</text>
  <text class="fig-text" x="224.5" y="18" text-anchor="middle">circles</text>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="120" rx="4"/>
  <rect class="fig-box" x="156.5" y="28.5" width="136" height="120" rx="4"/>
  <path class="family-one" d="M8.5 141.3 L124.7 28.5"/>
  <path class="family-one" d="M8.5 46.5 L144.5 106.5"/>
  <path class="family-one" d="M8.5 70.5 L144.5 52.5"/>
  <path class="family-hi" d="M8.5 126.9 L144.5 72.9"/>
  <circle class="family-one" cx="250" cy="110" r="22"/>
  <circle class="family-one" cx="186" cy="126" r="12"/>
  <circle class="family-fill" cx="204" cy="72" r="28"/>
  <circle class="family-hi" cx="204" cy="72" r="28"/>
  <text class="fig-note" x="76.5" y="166" text-anchor="middle">any m and c</text>
  <text class="fig-note" x="224.5" y="166" text-anchor="middle">any centre, radius</text>
</svg>
```

```html figure=mse
<svg viewBox="0 0 300 300" role="img" aria-label="A worked table of three rows. Row 1: actual 3, predicted 3.2, error plus 0.2, drawn as a square of side 0.2 with area 0.04. Row 2: actual 2, predicted 1.9, error minus 0.1, a square of area 0.01. Row 3: actual 5, predicted 4.7, error minus 0.3, a square of area 0.09. Below, highlighted: the mean square, 0.14 divided by 3, about 0.047.">
  <style>.mse-sq { fill: var(--muted); fill-opacity: 0.18; } .mse-edge { fill: none; stroke: var(--muted); } .mse-mean { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="28" y="16" text-anchor="middle">y</text>
  <text class="fig-note" x="76" y="16" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="132" y="16" text-anchor="middle">ŷ − y</text>
  <text class="fig-note" x="176" y="16">squared error</text>
  <text class="fig-note" x="28" y="66" text-anchor="middle">3</text>
  <text class="fig-note" x="76" y="66" text-anchor="middle">3.2</text>
  <text class="fig-text" x="132" y="66" text-anchor="middle">+0.2</text>
  <rect class="mse-sq" x="176.5" y="42" width="40" height="40" data-value="40" data-dim="w"/>
  <rect class="mse-edge" x="176.5" y="42" width="40" height="40"/>
  <text class="fig-text" x="250" y="66">0.04</text>
  <text class="fig-note" x="28" y="134" text-anchor="middle">2</text>
  <text class="fig-note" x="76" y="134" text-anchor="middle">1.9</text>
  <text class="fig-text" x="132" y="134" text-anchor="middle">−0.1</text>
  <rect class="mse-sq" x="176.5" y="120" width="20" height="20" data-value="20" data-dim="w"/>
  <rect class="mse-edge" x="176.5" y="120" width="20" height="20"/>
  <text class="fig-text" x="250" y="134">0.01</text>
  <text class="fig-note" x="28" y="202" text-anchor="middle">5</text>
  <text class="fig-note" x="76" y="202" text-anchor="middle">4.7</text>
  <text class="fig-text" x="132" y="202" text-anchor="middle">−0.3</text>
  <rect class="mse-sq" x="176.5" y="168" width="60" height="60" data-value="60" data-dim="w"/>
  <rect class="mse-edge" x="176.5" y="168" width="60" height="60"/>
  <text class="fig-text" x="250" y="202">0.09</text>
  <path class="fig-line" d="M8 236.5 H292"/>
  <text class="fig-note" x="16" y="260">sum 0.14</text>
  <text class="fig-text" x="16" y="280">MSE = 0.14 / 3</text>
  <rect class="mse-mean" x="176.5" y="246.4" width="43.2" height="43.2"/>
  <text class="fig-text" x="250" y="272">0.047</text>
</svg>
```

```html figure=loop
<svg viewBox="0 0 300 240" role="img" aria-label="A loop of boxes from top to bottom: design the model, predict on the data, measure the loss, then a check: is the loss small enough? Yes leads to stop. No leads to update the parameters, and an arrow runs from there back up to predict on the data.">
  <style>.loop-check { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="loop-design" x="40.5" y="8.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="26.5" text-anchor="middle">design the model</text>
  <rect class="fig-box" id="loop-predict" x="40.5" y="56.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="74.5" text-anchor="middle">predict on data</text>
  <rect class="fig-box" id="loop-measure" x="40.5" y="104.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="122.5" text-anchor="middle">measure the loss</text>
  <rect class="loop-check" id="loop-check" x="40.5" y="152.5" width="160" height="28" rx="4"/>
  <text class="fig-text" x="120.5" y="170.5" text-anchor="middle">loss small enough?</text>
  <rect class="fig-box" id="loop-update" x="40.5" y="200.5" width="160" height="28" rx="4"/>
  <text class="fig-note" x="120.5" y="218.5" text-anchor="middle">update parameters</text>
  <path class="fig-line" d="M120.5 36.5 V56.5" marker-end="url(#loop-arrow)" data-to="loop-predict"/>
  <path class="fig-line" d="M120.5 84.5 V104.5" marker-end="url(#loop-arrow)" data-to="loop-measure"/>
  <path class="fig-line" d="M120.5 132.5 V152.5" marker-end="url(#loop-arrow)" data-to="loop-check"/>
  <path class="fig-line" d="M120.5 180.5 V200.5" marker-end="url(#loop-arrow)" data-to="loop-update"/>
  <text class="fig-note" x="128" y="194">no</text>
  <path class="fig-line" d="M40.5 214.5 H20.5 V70.5 H40.5" marker-end="url(#loop-arrow)" data-to="loop-predict"/>
  <rect class="fig-box" id="loop-stop" x="228.5" y="152.5" width="60" height="28" rx="4"/>
  <text class="fig-text" x="258.5" y="170.5" text-anchor="middle">stop</text>
  <path class="fig-line" d="M200.5 166.5 H228.5" marker-end="url(#loop-arrow)" data-to="loop-stop"/>
  <text class="fig-note" x="214.5" y="160" text-anchor="middle">yes</text>
</svg>
```

```html figure=wake
<svg viewBox="0 0 300 84" role="img" aria-label="A sound wave, labelled audio clip, flows into a box, the wake word model, which gives out yes or no.">
  <style>.wake-wave { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linejoin: round; } .wake-box { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="wake-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="wake-wave" d="M10 36 L12 37.4 L14 34.6 L16 34.9 L18 37.4 L20 35.9 L22 32.5 L24 40.8 L26 41.3 L28 23.3 L30 37.9 L32 44.6 L34 31.7 L36 34.6 L38 39.6 L40 34.5 L42 26.8 L44 47.1 L46 41.3 L48 22.9 L50 38.7 L52 40 L54 33.9 L56 35.3 L58 39.9 L60 34 L62 31.4 L64 40.2 L66 36.6 L68 34.9 L70 36"/>
  <text class="fig-note" x="40" y="72" text-anchor="middle">audio clip</text>
  <path class="fig-line" d="M76 36.5 H92.5" marker-end="url(#wake-arrow)" data-to="wake-model"/>
  <rect class="wake-box" id="wake-model" x="92.5" y="20.5" width="120" height="32" rx="4"/>
  <text class="fig-text" x="152.5" y="40.5" text-anchor="middle">wake word model</text>
  <path class="fig-line" d="M212.5 36.5 H232.5" marker-end="url(#wake-arrow)"/>
  <text class="fig-text" x="238" y="40.5">yes / no</text>
</svg>
```

```html figure=bce
<svg viewBox="0 0 300 224" role="img" aria-label="The loss for one row against the predicted chance of yes, y-hat, from 0 to 1. The highlighted curve, for a row whose answer is yes, falls from about 3 near y-hat = 0 to 0 at y-hat = 1. The other curve, for a row whose answer is no, is its mirror image. Marked: 0.105 for yes at y-hat 0.9, 0.223 for no at y-hat 0.2, and 2.303 for yes at y-hat 0.1.">
  <style>.bce-yes { fill: none; stroke: var(--accent); stroke-width: 2; } .bce-no { fill: none; stroke: var(--muted); stroke-width: 1.5; } .bce-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M44.5 28 V188.5 H288"/>
  <path class="fig-line" d="M41 136.5 H44.5" />
  <path class="fig-line" d="M41 84.5 H44.5" />
  <path class="fig-line" d="M41 32.5 H44.5" />
  <text class="fig-note" x="36" y="192" text-anchor="end">0</text>
  <text class="fig-note" x="36" y="140" text-anchor="end">1</text>
  <text class="fig-note" x="36" y="88" text-anchor="end">2</text>
  <text class="fig-note" x="36" y="36" text-anchor="end">3</text>
  <text class="fig-note" x="44" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="164" y="204" text-anchor="middle">0.5</text>
  <text class="fig-note" x="284" y="204" text-anchor="middle">1</text>
  <text class="fig-note" x="164" y="220" text-anchor="middle">ŷ, predicted chance of yes</text>
  <text class="fig-note" x="52" y="24">loss</text>
  <path class="bce-no" d="M44 188 L47.8 187.2 L51.6 186.3 L55.4 185.5 L59.2 184.6 L63 183.7 L66.8 182.8 L70.6 181.9 L74.4 181 L78.2 180 L82 179 L85.8 178 L89.6 177 L93.4 176 L97.2 175 L101 173.9 L104.8 172.8 L108.6 171.7 L112.4 170.6 L116.2 169.4 L120 168.2 L123.8 167 L127.6 165.7 L131.4 164.4 L135.2 163.1 L139 161.8 L142.8 160.4 L146.6 159 L150.4 157.5 L154.2 156 L158 154.5 L161.8 152.9 L165.6 151.2 L169.4 149.5 L173.2 147.8 L177 146 L180.8 144.1 L184.6 142.1 L188.4 140.1 L192.2 138 L196 135.8 L199.8 133.5 L203.6 131.1 L207.4 128.6 L211.2 125.9 L215 123.2 L218.8 120.2 L222.6 117.1 L226.4 113.8 L230.2 110.2 L234 106.4 L237.8 102.3 L241.6 97.8 L245.4 92.9 L249.2 87.5 L253 81.5 L256.8 74.7 L260.6 66.8 L264.4 57.6 L268.3 46.4 L272.1 32"/>
  <path class="bce-yes" d="M55.9 32 L59.7 46.4 L63.6 57.6 L67.4 66.8 L71.2 74.7 L75 81.5 L78.8 87.5 L82.6 92.9 L86.4 97.8 L90.2 102.3 L94 106.4 L97.8 110.2 L101.6 113.8 L105.4 117.1 L109.2 120.2 L113 123.2 L116.8 125.9 L120.6 128.6 L124.4 131.1 L128.2 133.5 L132 135.8 L135.8 138 L139.6 140.1 L143.4 142.1 L147.2 144.1 L151 146 L154.8 147.8 L158.6 149.5 L162.4 151.2 L166.2 152.9 L170 154.5 L173.8 156 L177.6 157.5 L181.4 159 L185.2 160.4 L189 161.8 L192.8 163.1 L196.6 164.4 L200.4 165.7 L204.2 167 L208 168.2 L211.8 169.4 L215.6 170.6 L219.4 171.7 L223.2 172.8 L227 173.9 L230.8 175 L234.6 176 L238.4 177 L242.2 178 L246 179 L249.8 180 L253.6 181 L257.4 181.9 L261.2 182.8 L265 183.7 L268.8 184.6 L272.6 185.5 L276.4 186.3 L280.2 187.2 L284 188"/>
  <text class="fig-text" x="66" y="40">y = 1</text>
  <text class="fig-note" x="262" y="40" text-anchor="end">y = 0</text>
  <circle class="bce-ring" cx="260" cy="182.5" r="4"/>
  <text class="fig-text" x="260" y="172.5" text-anchor="middle">0.105</text>
  <circle class="bce-ring" cx="92" cy="176.4" r="4"/>
  <text class="fig-text" x="92" y="166.4" text-anchor="middle">0.223</text>
  <circle class="bce-ring" cx="68" cy="68.3" r="4"/>
  <text class="fig-text" x="77" y="72.3" text-anchor="start">2.303</text>
</svg>
```
