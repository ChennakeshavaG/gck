---
title: "From regression to classification"
date: 2026-11-22
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A regression model gives a number; a classifier picks a category. A threshold connects them, but a straight line has problems that need a new kind of function."
---

The [coronary heart disease model](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/) takes BMI and diastolic blood pressure and gives back a number: a relative risk score. For the three patients in that post the scores were 1.81, 1.22 and 1.71. A new patient might get 1.6, or 1.6034, or any other real value.

But often the question is shorter: does this person have heart disease, yes or no?

A model that answers with one category from a fixed list is called a **classifier**. This post is about what classifiers do, how a regression model can become one, and why a straight line fitted to class labels runs into trouble. The fix, a function called the sigmoid, comes in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

## Continuous targets, discrete targets

A regression target is **continuous**: it can be any real value. The three coronary risk scores, 1.81, 1.22 and 1.71, are examples. So are a house price in rupees and tomorrow's temperature in degrees.

A classification target is **discrete**: it is one value from a short, fixed list. "Spam" or "not spam." "Disease present" or "disease absent." The model does not get to invent a new category at test time. [Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/#fig-outputs) draws the two kinds of output side by side.

[Classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is supervised learning where the model predicts a class from an example's features. Written as a function:

$$
f : \mathbb{R}^d \to \{1, 2, \dots, K\}
$$

$\mathbb{R}^d$ is the set of all lists of $d$ real numbers. The input $x$ is one example's $d$ features. $K$ is the number of classes. The output is a single class number, from 1 to $K$.

The numbers 1 through $K$ are names, not quantities. In general, class 3 is not "more" than class 2.

A **class label** is the class recorded for a row, written $y$. The model's prediction $\hat{y}$ is a class label too.

If you think in Java: a regression model is a method that returns a `double`, which could be anything. A classifier is a method that returns an `enum`, always one of the $K$ declared constants.

The input can be anything that becomes a row of numbers. [Text and images count](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/), once they are converted to numerical features.

| Problem and its input | Output and $K$ |
|---|---|
| **Spam detection:** email text, sender, attachments | spam or not spam, $K = 2$ |
| **Medical diagnosis:** symptoms, test results, medical history | disease present or absent, $K = 2$ |
| **Image recognition:** pixel values | what the image shows: cat, dog, car, and so on; $K$ is one per kind of object |
| **Sentiment analysis:** text of a customer review | positive, negative or neutral, $K = 3$ |

## A threshold turns a number into a class

Suppose you already have a regression model. It was trained to predict a student's final CGPA (cumulative grade point average on a scale of 10) from years of work experience and hours of study per week, using earlier students whose CGPA is known.

Now someone asks a different question: does this student finish above 8?

Before reading on, think about it: how can a predicted CGPA become that yes-or-no answer?

The answer is simple. Split the range of the number. If the prediction is above 8, say yes. Otherwise, say no. The same model, not retrained, is now used as a classifier.

The value where you cut the range is the [threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/#one-feature-and-a-threshold). The [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/#fig-cut) cut a predicted price the same way.

Take three new predicted coronary risks (different patients from the three above): 1.2, 2.8 and 3.2. Set a threshold at 2.5 (chosen for this example, not a medical limit). Below 2.5: heart disease not expected. At 2.5 or above: expected.

- 1.2 is below the threshold: no.
- 2.8 is at or above: yes.
- 3.2 is at or above: yes.

Only which side of the cut a prediction falls on matters. Two sides, two classes, $K = 2$.

Now use two cuts instead, at 2 and 3 (any two different values would work):

- 1.2 is below 2: no.
- 2.8 is between 2 and 3: maybe.
- 3.2 is at or above 3: yes.

Three regions, three classes, $K = 3$.

```figure
threshold
Three predicted coronary risks on two number lines. The top line has one cut at 2.5, making two classes. The bottom line has two cuts at 2 and 3, making three classes.
```

In general, $K - 1$ different cuts split one number into $K$ ordered classes. Classes made this way always have an order. Categories like cat, dog and car have none.

There is a limit to this approach. It needs a recorded number behind the classes so that you can train the regression model on it. Many data sets hold only the class. An email is marked spam or not spam; no one ever recorded a spam score. When only the class is available, the model has to learn the class straight from the features. That is the rest of this week.

## Three kinds of classification

**Binary classification** has exactly two classes, $K = 2$. The labels are usually written $y \in \{0, 1\}$, using 0 and 1 in place of 1 and 2. (Some books use $\{-1, +1\}$ instead.) Spam detection, disease diagnosis and fraud detection are all binary.

**Multi-class classification** has $K > 2$ classes, with each example in exactly one of them. Recognising a handwritten digit is a ten-class problem (0 through 9). Sorting animal photos into cat, dog and tiger is a three-class problem.

**Multi-label classification** allows each example to belong to several classes at once. Think of film genres: action, comedy, horror, romance. If each film had exactly one genre, that would be multi-class with four classes. But a film can be both action and comedy. The label is then a yes-or-no per genre, like $(1, 1, 0, 0)$. Tagging a document with its topics works the same way.

```figure
kinds
One example of each kind. Binary: an email labelled spam, y equals 1. Multi-class: a handwritten digit, y equals 7. Multi-label: a film tagged action and comedy, y equals (1, 1, 0, 0).
```

Multi-label classification is close to multi-class with one change: a separate yes-or-no answer per label. It is not taken further here. Binary classification is the focus for the rest of this week. Multi-class follows in [week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/).

## Binary classification: class 1, class 0 and a cut at 0.5

In binary classification, class 1 is called the **positive class** and class 0 the **negative class**. "Positive" means the class being looked for, not the good one. Spam is positive. Disease present is positive.

A data set of $N$ labelled examples is written:

$$
\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^{N}
$$

$x^{(i)}$ is the features of example $i$, and $y^{(i)}$ is its label, 0 or 1. The [superscript in brackets](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) is the number of the example, not a power.

The model is built to output a number $f(x)$ between 0 and 1: the probability that $x$ belongs to class 1. Notice that $f$ now gives a probability, not the class itself as in the function at the top of this post.

The class comes from a threshold on that probability:

$$
\hat{y} =
\begin{cases}
1 & \text{if } f(x) \ge 0.5 \\
0 & \text{if } f(x) < 0.5
\end{cases}
$$

Why 0.5? It is a probability: 50 percent. There are two classes, and their probabilities add to 1. When $f(x)$ is 0.5 or more, class 1 is at least as likely as class 0, so the model picks class 1.

An output of 0.7 gives class 1. An output of 0.3 gives class 0. Exactly 0.5 means both classes are equally likely; it goes to class 1 only because the rule uses $\ge$ rather than $>$.

A note on $\hat{y}$: in the rule above it is the predicted class, 0 or 1. From the next post on, $\hat{y}$ will mean the probability itself, with the class read from it by the same rule.

The usual model for this task is logistic regression, built in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/). Binary classification is the task; logistic regression is one model for it. The two names are sometimes used as if they mean the same thing, despite "regression" appearing in the model's name.

## The decision boundary

Each example is a point whose coordinates are its feature values. The [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/#a-second-feature-the-decision-boundary) is the border between the region the model calls class 0 and the region it calls class 1.

For a model that outputs a probability, the decision boundary is the set of points where $f(x) = 0.5$ exactly. On one side the probability is above 0.5; on the other it is below. A new example gets the class of the side it falls on.

When logistic regression uses two features, the decision boundary is always a straight line, provided at least one feature weight is not zero. With more features, under the same condition, it is a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/). The next post shows why.

```figure
boundary
Two features, two classes. Squares for class 0 sit upper left, triangles for class 1 sit lower right. A straight decision boundary runs between them, with two hollow points on the wrong side, one of each class.
```

A point that the model assigns to the wrong class is called **misclassified**. The two hollow points in the figure are misclassified. This can happen because the classes overlap in feature space, or because no straight line can separate them, as with [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

The aim is a boundary with few mistakes. How to count them precisely is the [last post of the week](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

## Why a straight line cannot give probabilities

The first thing you might try: since the labels are 0 and 1, and those are numbers, fit a straight line by [least squares](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) and read its output as $f(x)$.

Take seven students with one feature, hours studied. Those who studied 1, 2, 3 or 4 hours failed (label 0). Those who studied 6, 7 or 8 hours passed (label 1). The least-squares line is:

$$
\hat{y} = 0.185x - 0.390
$$

Before looking at the figure: what does this line give at 0 hours? At 10 hours?

At 0 hours it gives $-0.39$. At 10 hours it gives $1.46$. It crosses 0.5 at 4.8 hours. If you cut there, all seven students are classified correctly. So as a classifier it works here.

But the outputs are not probabilities. On the training students themselves: at 1 hour the model gives $-0.21$, at 2 hours $-0.02$, and at 8 hours $1.09$. A probability of $-0.21$ or $1.09$ has no meaning.

The cause is fundamental. Any line with a nonzero slope keeps rising in one direction and falling in the other. Its output covers all of $(-\infty, \infty)$. A probability must stay between 0 and 1.

```figure
straight
Seven students and the fitted line. The line leaves the shaded band from 0 to 1 at both ends, reaching minus 0.39 at 0 hours and 1.46 at 10 hours.
```

## One far example moves the boundary

There is a second problem, less obvious. Add an eighth student: 20 hours studied, passed, label 1. This is a clear pass, nothing wrong with the data. It is far from the rest, which makes it an [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/), but here it is a true case.

Least squares finds the line with the smallest [sum of squared errors](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/). The old line gives 3.31 at 20 hours, which is 2.31 above the label of 1. Squared, that is 5.33. The seven other squared errors together add up to only 0.29.

That single point dominates the total error. So the fit tilts the line down towards the new point, accepting larger errors on the others to shrink the one enormous error. The total sum of squared errors drops from 5.62 with the old line to 1.05 with the new one.

The new line is:

$$
\hat{y} = 0.061x + 0.111
$$

It crosses 0.5 at 6.4 hours, up from 4.8. The student at 6 hours, who passed, now gets a predicted value of 0.48 and is called a fail. The other seven are still correct.

One more student who clearly passed made the classifier worse. The reason: least squares counts "above 1" as an error just as it counts "below 1", even when the class is already right.

```figure
outlier
Two panels on the same scale. Top: seven students, the line crosses 0.5 at 4.8 hours and every student is on the right side. Bottom: eight students, the line crosses 0.5 at 6.4 hours and the student at 6 hours is now misclassified.
```

## What is needed

Both problems point to the same requirement. We need a function that takes any real number as input and gives a value strictly between 0 and 1 as output. It should rise as its input rises, and flatten out near 0 and near 1.

The flattening is what solves the outlier problem. A far example on its correct side already has an output close to its label, so there is almost no error left and almost no pull on the line. A far example on the wrong side still pulls.

The linear part stays: a weighted sum of the features, $wx + b$ with one feature ($w$ is the weight, $b$ the bias), is computed first and then passed through the new function.

That function is the **sigmoid**, and logistic regression is the model that uses it. Both are built in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $\mathbb{R}^d$ | "R d": all lists of $d$ real numbers |
| $d$ | "d": number of features |
| $K$ | "capital K": number of classes |
| $f(x)$ | "f of x": the model's output for $x$; in binary classification, the probability of class 1 |
| $x^{(i)}$, $y^{(i)}$ | "x i", "y i": features and label of example $i$ |
| $\hat{y}$ | "y hat": the prediction; in the 0.5 rule, the predicted class |
| $\mathcal{D}$ | "D": the data set |
| $N$ | "capital N": number of examples |
| $\in$ | "is in": belongs to the set |
| $(-\infty, \infty)$ | "minus infinity to infinity": every real number |

## What to remember

- Regression gives a continuous value. Classification gives one of $K$ classes, $f : \mathbb{R}^d \to \{1, \dots, K\}$.
- A threshold turns a predicted number into a class. One cut gives two classes. $K - 1$ cuts give $K$ classes, in order.
- Binary: two classes. Multi-class: more than two, exactly one per example. Multi-label: any number per example.
- Class 1 is positive, class 0 is negative. The model gives the probability of class 1, and picks class 1 when it is at least 0.5.
- The decision boundary is where the probability is exactly 0.5. Points on the wrong side are misclassified.
- A straight line fitted to labels 0 and 1 gives values below 0 and above 1, and one far, correct example can shift its boundary. A function that squeezes any number into the range 0 to 1 deals with both problems.

## Test yourself

1. Predicted CGPAs: 7.6, 8.0, 8.3, 9.1. Under the rule "above 8," which students get yes? Which answer changes under "8 or more"? Then use two cuts, at 7.5 and 8.5, to sort into low, middle and high.

2. Regression, binary, multi-class, or multi-label? (a) Is a card payment fraud? (b) Which of 26 letters is a handwritten mark? (c) Tags of a news article from sport, politics, business, science. (d) Tomorrow's rainfall in millimetres.

3. A line fitted to labels 0 and 1 gives $\hat{y} = 0.25x - 0.5$. What is the output at $x = 0$, 4 and 8? Which outputs are not valid probabilities? Where is the decision boundary?

4. In the eight-student example, explain in two sentences why a student at 20 hours who passed moved the decision boundary to the right.

5. The [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) cuts its weighted sum $z$ at 0. What does a binary classifier from this post cut, and at what value? What does its output tell you that a perceptron's output does not?

6. Draw from memory: two features, two classes, a straight decision boundary, one misclassified point of each class. Mark the side that says 1.

> **Answers.**
>
> 1. "Above 8" means strictly greater than 8: yes for 8.3 and 9.1 only. 8.0 is not above 8. Under "8 or more," 8.0 also gets yes. Two cuts at 7.5 and 8.5: 7.6 is middle (between 7.5 and 8.5), 8.0 is middle, 8.3 is middle, 9.1 is high (above 8.5). None are low.
>
> 2. (a) Binary: fraud or not fraud, two classes. (b) Multi-class: 26 classes, exactly one per mark. (c) Multi-label: an article on a football club's finances is both sport and business. (d) Regression: the output is a continuous amount, not a class.
>
> 3. At $x = 0$: $-0.5$. At $x = 4$: $0.5$. At $x = 8$: $1.5$. The values $-0.5$ and $1.5$ are outside the range 0 to 1 and cannot be probabilities. The decision boundary is where $0.25x - 0.5 = 0.5$, which gives $x = 4$.
>
> 4. The old line gave 3.31 at 20 hours, an error of 2.31, squared to 5.33, against only 0.29 for all seven other students combined. Least squares lowered the slope to shrink that one large error, and the flatter line does not reach 0.5 until 6.4 hours instead of 4.8.
>
> 5. A binary classifier cuts a probability, the model's estimated chance of class 1, at 0.5. A perceptron gives only the class (0 or 1), while this model's output also says how confident it is: 0.51 and 0.99 are both class 1 but very different levels of certainty. (Going deeper: the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) equals 0.5 exactly when $z = 0$, so with the same weights both cuts land in the same place.)
>
> 6. The drawing should look like the decision boundary figure: a line between two groups, one point of each class on the wrong side of the line, and the side of the positive class (class 1) marked "says 1."

## Figures

```html figure=threshold
<svg viewBox="0 0 300 182" role="img" aria-label="Two number lines of predicted risk from 0 to 4, one above the other, with the same three predictions, 1.2, 2.8 and 3.2. Top: one cut at 2.5 makes two classes; 1.2 is no, 2.8 and 3.2 are yes. Bottom: two cuts, at 2 and 3, make three classes; 1.2 is no, 2.8 is maybe and 3.2 is yes.">
  <style>.threshold-yes { fill: var(--accent); fill-opacity: 0.14; } .threshold-maybe { fill: var(--muted); fill-opacity: 0.14; } .threshold-cut { fill: none; stroke: var(--accent); stroke-width: 2; } .threshold-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="12">one cut: K = 2</text>
  <rect class="threshold-yes" x="182.5" y="28" width="97.5" height="32"/>
  <path class="fig-line" d="M20 52.5 H280"/>
  <path class="threshold-cut" d="M182.5 26 V62"/>
  <text class="fig-text" x="182.5" y="22" text-anchor="middle">2.5</text>
  <circle class="threshold-dot" cx="98.0" cy="52" r="4"/>
  <text class="fig-note" x="98.0" y="42" text-anchor="middle">1.2</text>
  <circle class="threshold-dot" cx="202.0" cy="52" r="4"/>
  <text class="fig-text" x="199.0" y="42" text-anchor="middle">2.8</text>
  <circle class="threshold-dot" cx="228.0" cy="52" r="4"/>
  <text class="fig-text" x="231.0" y="42" text-anchor="middle">3.2</text>
  <text class="fig-note" x="101.25" y="76" text-anchor="middle">no</text>
  <text class="fig-note" x="231.25" y="76" text-anchor="middle">yes</text>
  <text class="fig-text" x="8" y="108">two cuts: K = 3</text>
  <rect class="threshold-maybe" x="150" y="124" width="65" height="32"/>
  <rect class="threshold-yes" x="215" y="124" width="65" height="32"/>
  <path class="fig-line" d="M20 148.5 H280"/>
  <path class="threshold-cut" d="M150 122 V158"/>
  <text class="fig-text" x="150" y="118" text-anchor="middle">2</text>
  <path class="threshold-cut" d="M215 122 V158"/>
  <text class="fig-text" x="215" y="118" text-anchor="middle">3</text>
  <circle class="threshold-dot" cx="98.0" cy="148" r="4"/>
  <text class="fig-note" x="98.0" y="138" text-anchor="middle">1.2</text>
  <circle class="threshold-dot" cx="202.0" cy="148" r="4"/>
  <text class="fig-text" x="199.0" y="138" text-anchor="middle">2.8</text>
  <circle class="threshold-dot" cx="228.0" cy="148" r="4"/>
  <text class="fig-text" x="231.0" y="138" text-anchor="middle">3.2</text>
  <text class="fig-note" x="85.0" y="172" text-anchor="middle">no</text>
  <text class="fig-note" x="182.5" y="172" text-anchor="middle">maybe</text>
  <text class="fig-note" x="247.5" y="172" text-anchor="middle">yes</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 178" role="img" aria-label="Three rows, one per kind of classification. Binary: an email, two boxes, not spam and spam, with spam chosen, so y = 1. Multi-class: a handwritten digit, ten boxes 0 to 9, with exactly one, 7, chosen, so y = 7. Multi-label: a film, four boxes, action, comedy, horror and romance, with two chosen, action and comedy, so y = (1, 1, 0, 0).">
  <style>.kinds-box { fill: var(--surface); stroke: var(--muted); } .kinds-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">binary</text>
  <text class="fig-text" x="292" y="14" text-anchor="end">y = 1</text>
  <rect class="kinds-box" x="8.5" y="22.5" width="139.0" height="24" rx="3"/>
  <text class="fig-note" x="78.0" y="38.5" text-anchor="middle">not spam</text>
  <rect class="kinds-on" x="152.5" y="22.5" width="139.0" height="24" rx="3"/>
  <text class="fig-text" x="222.0" y="38.5" text-anchor="middle">spam</text>
  <text class="fig-text" x="8" y="76">multi-class</text>
  <text class="fig-text" x="292" y="76" text-anchor="end">y = 7</text>
  <rect class="kinds-box" x="8.5" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="20.4" y="100.5" text-anchor="middle">0</text>
  <rect class="kinds-box" x="37.3" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="49.2" y="100.5" text-anchor="middle">1</text>
  <rect class="kinds-box" x="66.1" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="78.0" y="100.5" text-anchor="middle">2</text>
  <rect class="kinds-box" x="94.9" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="106.8" y="100.5" text-anchor="middle">3</text>
  <rect class="kinds-box" x="123.7" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="135.6" y="100.5" text-anchor="middle">4</text>
  <rect class="kinds-box" x="152.5" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="164.4" y="100.5" text-anchor="middle">5</text>
  <rect class="kinds-box" x="181.3" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="193.2" y="100.5" text-anchor="middle">6</text>
  <rect class="kinds-on" x="210.1" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-text" x="222.0" y="100.5" text-anchor="middle">7</text>
  <rect class="kinds-box" x="238.9" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="250.8" y="100.5" text-anchor="middle">8</text>
  <rect class="kinds-box" x="267.7" y="84.5" width="23.8" height="24" rx="3"/>
  <text class="fig-note" x="279.6" y="100.5" text-anchor="middle">9</text>
  <text class="fig-text" x="8" y="138">multi-label</text>
  <text class="fig-text" x="292" y="138" text-anchor="end">y = (1, 1, 0, 0)</text>
  <rect class="kinds-on" x="8.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-text" x="42.0" y="162.5" text-anchor="middle">action</text>
  <rect class="kinds-on" x="80.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-text" x="114.0" y="162.5" text-anchor="middle">comedy</text>
  <rect class="kinds-box" x="152.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-note" x="186.0" y="162.5" text-anchor="middle">horror</text>
  <rect class="kinds-box" x="224.5" y="146.5" width="67.0" height="24" rx="3"/>
  <text class="fig-note" x="258.0" y="162.5" text-anchor="middle">romance</text>
</svg>
```

```html figure=boundary
<svg viewBox="0 0 300 232" role="img" aria-label="A scatter plot with feature x1 across and feature x2 up. Class 0, squares, sits to the upper left and class 1, triangles, to the lower right. A straight line, the decision boundary, runs diagonally between them: the side above it says 0 and the side below it says 1. Two points are on the wrong side and drawn hollow: one triangle among the squares and one square among the triangles.">
  <style>.boundary-mark { fill: var(--fg); } .boundary-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; } .boundary-line { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <path class="fig-line" d="M44 20 V196 H288"/>
  <path class="boundary-line" d="M68 187.5 L284 34.5"/>
  <rect class="boundary-mark" x="68.8" y="86.6" width="8" height="8"/>
  <rect class="boundary-mark" x="92.8" y="45.8" width="8" height="8"/>
  <rect class="boundary-mark" x="107.2" y="113.8" width="8" height="8"/>
  <rect class="boundary-mark" x="116.8" y="56.0" width="8" height="8"/>
  <rect class="boundary-mark" x="78.4" y="134.2" width="8" height="8"/>
  <rect class="boundary-mark" x="160.0" y="49.2" width="8" height="8"/>
  <rect class="boundary-mark" x="136.0" y="28.8" width="8" height="8"/>
  <path class="boundary-mark" d="M192.8 157.0 L197.8 166.5 L187.8 166.5 z"/>
  <path class="boundary-mark" d="M212.0 116.2 L217.0 125.7 L207.0 125.7 z"/>
  <path class="boundary-mark" d="M240.8 140.0 L245.8 149.5 L235.8 149.5 z"/>
  <path class="boundary-mark" d="M188.0 177.4 L193.0 186.9 L183.0 186.9 z"/>
  <path class="boundary-mark" d="M264.8 112.8 L269.8 122.3 L259.8 122.3 z"/>
  <path class="boundary-mark" d="M269.6 153.6 L274.6 163.1 L264.6 163.1 z"/>
  <path class="boundary-mark" d="M226.4 174.0 L231.4 183.5 L221.4 183.5 z"/>
  <path class="boundary-wrong" d="M154.4 89.0 L159.4 98.5 L149.4 98.5 z"/>
  <rect class="boundary-wrong" x="232.0" y="79.8" width="8" height="8"/>
  <text class="fig-note" x="154.4" y="82" text-anchor="middle">wrong side</text>
  <text class="fig-note" x="236.0" y="108" text-anchor="middle">wrong side</text>
  <text class="fig-text" x="53.6" y="23.2">says 0</text>
  <text class="fig-text" x="284" y="188" text-anchor="end">says 1</text>
  <text class="fig-note" x="278" y="30.5" text-anchor="end">boundary</text>
  <text class="fig-note" x="288" y="214" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="20" y="30">x<tspan dy="3">2</tspan></text>
</svg>
```

```html figure=straight
<svg viewBox="0 0 300 226" role="img" aria-label="Seven students: four who studied 1 to 4 hours and failed, drawn as squares at 0, and three who studied 6 to 8 hours and passed, drawn as triangles at 1. A straight line fitted to them by least squares runs from minus 0.39 at 0 hours to 1.46 at 10 hours. It is below 0 for the students at 1 and 2 hours and above 1 for the student at 8 hours, so it leaves the band from 0 to 1, the only values a probability can take, at both ends.">
  <style>.straight-band { fill: var(--muted); fill-opacity: 0.14; } .straight-mark { fill: var(--fg); } .straight-fit { fill: none; stroke: var(--accent); stroke-width: 2; } .straight-end { fill: var(--accent); }</style>
  <rect class="straight-band" x="44" y="64" width="240" height="80"/>
  <path class="fig-line" d="M44 24 V184 H284"/>
  <path class="fig-line" d="M39 144 H44 M39 104.0 H44 M39 64 H44"/>
  <text class="fig-note" x="35" y="148" text-anchor="end">0</text>
  <text class="fig-note" x="35" y="108.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="35" y="68" text-anchor="end">1</text>
  <path class="fig-line" d="M44 184 V189 M92 184 V189 M140 184 V189 M188 184 V189 M236 184 V189 M284 184 V189"/>
  <text class="fig-note" x="44" y="202" text-anchor="middle">0</text>
  <text class="fig-note" x="92" y="202" text-anchor="middle">2</text>
  <text class="fig-note" x="140" y="202" text-anchor="middle">4</text>
  <text class="fig-note" x="188" y="202" text-anchor="middle">6</text>
  <text class="fig-note" x="236" y="202" text-anchor="middle">8</text>
  <text class="fig-note" x="284" y="202" text-anchor="middle">10</text>
  <text class="fig-note" x="164" y="216" text-anchor="middle">hours studied</text>
  <text class="fig-note" x="52" y="20">ŷ</text>
  <text class="fig-text" x="280" y="100" text-anchor="end">probabilities</text>
  <text class="fig-text" x="280" y="114" text-anchor="end">0 to 1</text>
  <path class="straight-fit" d="M44 175.2 L284 27.3"/>
  <rect class="straight-mark" x="64.0" y="140.0" width="8" height="8"/>
  <rect class="straight-mark" x="88.0" y="140.0" width="8" height="8"/>
  <rect class="straight-mark" x="112.0" y="140.0" width="8" height="8"/>
  <rect class="straight-mark" x="136.0" y="140.0" width="8" height="8"/>
  <path class="straight-mark" d="M188.0 59.0 L193.0 68.5 L183.0 68.5 z"/>
  <path class="straight-mark" d="M212.0 59.0 L217.0 68.5 L207.0 68.5 z"/>
  <path class="straight-mark" d="M236.0 59.0 L241.0 68.5 L231.0 68.5 z"/>
  <circle class="straight-end" cx="44" cy="175.2" r="3"/>
  <circle class="straight-end" cx="284" cy="27.3" r="3"/>
  <text class="fig-text" x="58" y="181">-0.39, below 0</text>
  <text class="fig-text" x="266" y="22" text-anchor="end">1.46, above 1</text>
</svg>
```

```html figure=outlier
<svg viewBox="0 0 300 288" role="img" aria-label="Two panels on the same scale, hours studied from 0 to 22. Top: the seven students, four fails at 1 to 4 hours and three passes at 6 to 8 hours, with the least squares line; it crosses 0.5 at 4.8 hours, and every student is on the right side. Bottom: the same seven plus one more pass at 20 hours. The line is much flatter and crosses 0.5 at 6.4 hours, so the student who studied 6 hours and passed now gets 0.48 and is called a fail.">
  <style>.outlier-mark { fill: var(--fg); } .outlier-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; } .outlier-fit { fill: none; stroke: var(--accent); stroke-width: 2; } .outlier-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .outlier-grid { fill: none; stroke: var(--line); }</style>
  <text class="fig-text" x="8" y="14">7 students</text>
  <path class="outlier-grid" d="M44 50 H286 M44 75.0 H286 M44 100 H286"/>
  <path class="fig-line" d="M44 24 V125.0 H286"/>
  <text class="fig-note" x="38" y="104" text-anchor="end">0</text>
  <text class="fig-note" x="38" y="79.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38" y="54" text-anchor="end">1</text>
  <path class="outlier-fit" d="M44 119.5 L156.4 25.0"/>
  <path class="outlier-cut" d="M97.0 75.0 V125.0"/>
  <text class="fig-text" x="102.0" y="119.0">4.8</text>
  <rect class="outlier-mark" x="51.0" y="96.0" width="8" height="8"/>
  <rect class="outlier-mark" x="62.0" y="96.0" width="8" height="8"/>
  <rect class="outlier-mark" x="73.0" y="96.0" width="8" height="8"/>
  <rect class="outlier-mark" x="84.0" y="96.0" width="8" height="8"/>
  <path class="outlier-mark" d="M110.0 45.0 L115.0 54.5 L105.0 54.5 z"/>
  <path class="outlier-mark" d="M121.0 45.0 L126.0 54.5 L116.0 54.5 z"/>
  <path class="outlier-mark" d="M132.0 45.0 L137.0 54.5 L127.0 54.5 z"/>
  <path class="fig-line" d="M44 125.0 V130.0 M99 125.0 V130.0 M154 125.0 V130.0 M209 125.0 V130.0 M264 125.0 V130.0"/>
  <text class="fig-text" x="8" y="136">8 students</text>
  <path class="outlier-grid" d="M44 172 H286 M44 197.0 H286 M44 222 H286"/>
  <path class="fig-line" d="M44 146 V247.0 H286"/>
  <text class="fig-note" x="38" y="226" text-anchor="end">0</text>
  <text class="fig-note" x="38" y="201.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="38" y="176" text-anchor="end">1</text>
  <path class="outlier-fit" d="M44 216.5 L286.0 149.3"/>
  <path class="outlier-cut" d="M114.1 197.0 V247.0"/>
  <text class="fig-text" x="119.1" y="241.0">6.4</text>
  <rect class="outlier-mark" x="51.0" y="218.0" width="8" height="8"/>
  <rect class="outlier-mark" x="62.0" y="218.0" width="8" height="8"/>
  <rect class="outlier-mark" x="73.0" y="218.0" width="8" height="8"/>
  <rect class="outlier-mark" x="84.0" y="218.0" width="8" height="8"/>
  <path class="outlier-wrong" d="M110.0 167.0 L115.0 176.5 L105.0 176.5 z"/>
  <path class="outlier-mark" d="M121.0 167.0 L126.0 176.5 L116.0 176.5 z"/>
  <path class="outlier-mark" d="M132.0 167.0 L137.0 176.5 L127.0 176.5 z"/>
  <path class="outlier-mark" d="M264.0 167.0 L269.0 176.5 L259.0 176.5 z"/>
  <text class="fig-note" x="119" y="160">now 0.48: fail</text>
  <path class="fig-line" d="M44 247.0 V252.0 M99 247.0 V252.0 M154 247.0 V252.0 M209 247.0 V252.0 M264 247.0 V252.0"/>
  <text class="fig-note" x="44" y="265.0" text-anchor="middle">0</text>
  <text class="fig-note" x="99" y="265.0" text-anchor="middle">5</text>
  <text class="fig-note" x="154" y="265.0" text-anchor="middle">10</text>
  <text class="fig-note" x="209" y="265.0" text-anchor="middle">15</text>
  <text class="fig-note" x="264" y="265.0" text-anchor="middle">20</text>
  <text class="fig-note" x="286" y="279.0" text-anchor="end">hours</text>
</svg>
```
