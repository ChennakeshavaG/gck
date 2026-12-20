---
title: "[Draft] From regression to classification"
date: 2026-11-22
description: "A classifier answers with one class from a fixed list. A threshold can turn a predicted number into a class, a binary classifier cuts a probability at 0.5, and a straight line fitted to labels of 0 and 1 cannot be that probability."
---

The coronary model of [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/) predicts a number: a patient's relative risk of coronary heart disease, from their BMI and diastolic blood pressure. Often the answer wanted is shorter: whether the patient will get heart disease, yes or no. A model that answers with one category from a fixed list is a classifier, and this week builds one from a single neuron.

## Continuous or discrete

A regression target is **continuous**: it can take any real value. The three patients have risks of 1.81, 1.22 and 1.71, and a new patient could have 1.6 or 1.6034. A classification target is **discrete**: it takes one value from a short, fixed list, such as yes or no ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) introduces both kinds, and [Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/#fig-outputs) draws the two side by side).

**Classification** is supervised learning in which the model predicts a class from the features of an example. Written as a function:

$$
f : \mathbb{R}^d \to \{1, 2, \dots, K\}
$$

Here $\mathbb{R}^d$ is the set of all lists of $d$ real numbers, so the input $x$ is one example's $d$ features. $K$ is the number of classes, and the output is one of the class numbers 1 to $K$. The numbers only name the classes: in general, class 3 is not "more" than class 2. The value $y$ that a row's label holds is called its **class label**, and the model's guess $\hat{y}$ is a class label too.

A Java engineer meets the same split in a method's return type. A regression model is like a method that returns a `double`, and any value is possible. A classifier is like a method that returns an `enum`, so the answer is always one of the constants declared, and there are $K$ of them.

The input can be anything that becomes a row of numbers; text and images do, with each word or pixel as a feature ([Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/)). Four common problems:

| Problem | Input | Output | $K$ |
| --- | --- | --- | --- |
| Spam detection | the email's text, its sender, its attachments | spam or not spam | 2 |
| Medical diagnosis | symptoms, test results, medical history | disease present or absent | 2 |
| Image recognition | the pixel values of an image | what the image shows: cat, dog, car, and so on | one per kind of object |
| Sentiment analysis | the text of a customer review | positive, negative or neutral | 3 |

## A threshold turns a regression into a classification

Take a problem that starts as regression. From a student's years of work experience and hours of study per week, a model predicts the CGPA they will finish with (CGPA is the average grade over the whole degree, on a scale of 10). It is trained on earlier students, whose CGPA is known. Now change the question: only whether each student will finish above 8 is wanted. Before reading on, think how the predicted CGPA could be turned into that yes or no.

One way is to split the range of the number: every prediction above 8 becomes "yes" and every other one "no". The regression model has become a classifier without being trained again. The value where the range is cut is the threshold of [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/#one-feature-and-a-threshold). The figure does this to three new predicted coronary risks, 1.2, 2.8 and 3.2 (other patients than the three above).

```figure
threshold
The same three predictions, cut once and cut twice. One cut at 2.5 gives two classes; cuts at 2 and 3, chosen for the picture, give three.
```

With the threshold at 2.5, a risk below 2.5 means the patient is not expected to get heart disease and a risk of 2.5 or more means they are. So 1.2 becomes no, and 2.8 and 3.2 become yes. Only the side of the cut matters, and there are two sides, so $K = 2$. A second cut, at 2 and 3 in the figure (any two values would do), gives three ranges, such as no, maybe and yes, so $K = 3$. In general, $K - 1$ cuts split one number into $K$ classes in order. Classes made this way do have an order, unlike cat, dog and car.

[The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/#fig-cut) cut a predicted price the same way. This route needs a number behind the classes. Many data sets hold only the class: an email is marked spam or not spam, and no "spam score" was ever recorded. Then the model has to learn the class straight from the features, which is the subject of the rest of this week.

## Three kinds of classification

```figure
kinds
The label y for one example of each kind: an email, a handwritten digit and a film. Binary picks one of two, multi-class picks exactly one of many, and multi-label can pick any number.
```

- **Binary classification** has exactly two classes, so $K = 2$. The labels are usually written $y \in \{0, 1\}$: for two classes the names 0 and 1 are used in place of 1 and 2. Some books use $\{-1, +1\}$. Spam detection, disease diagnosis and fraud detection are binary.
- **Multi-class classification** has more than two classes, $K > 2$, and each example belongs to exactly one of them. A handwritten digit is one of 0 to 9, so recognising digits has ten classes; sorting photos of animals into cat, dog and tiger has three.
- **Multi-label classification** lets each example belong to several classes at once. Take four film genres: action, comedy, horror and romance. If every film had exactly one genre, this would be multi-class with four classes. A film can be both action and comedy, so its label is a yes or no for each genre, written here as $(1, 1, 0, 0)$.

Binary and multi-class classification are the two kinds covered here. Multi-label classification is close to multi-class with one change, that each label gets its own yes-or-no answer, so it needs no separate treatment. Binary classification is the rest of this week; multi-class is [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/), in week 5.

## Binary classification: class 1, class 0 and a cut at 0.5

In binary classification, class 1 is called the **positive class** and class 0 the **negative class**. Positive means the class being looked for, not the good one: "spam" and "disease present" are positive. The data set is $N$ labelled examples,

$$
\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^{N}
$$

where $x^{(i)}$ is the feature vector of example $i$, $y^{(i)}$ is its label, 0 or 1, and the superscript in brackets numbers the examples, as in [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/).

The model is built to give out a number $f(x)$ between 0 and 1: the probability that $x$ belongs to class 1. The class comes from a threshold on that number:

$$
\hat{y} =
\begin{cases}
1 & \text{if } f(x) \ge 0.5 \\
0 & \text{if } f(x) < 0.5
\end{cases}
$$

The 0.5 is a probability. The model says class 1 when it rates class 1 at least as likely as class 0, so 0.7 gives class 1 and 0.3 gives class 0. A model that gives exactly 0.5 cannot tell the two apart, and the rule sends it to class 1 because of the $\ge$. Here $\hat{y}$ is the predicted class; from [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) on, $\hat{y}$ names the probability itself and the class is read from it with this same rule.

The usual model for binary classification is called logistic regression, and [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) builds it. Binary classification is the task and logistic regression is one model for it, despite the "regression" in its name; the two names are sometimes used as if they meant the same thing.

Seen in the space of the features, the rule draws a line. Each example is a point whose coordinates are its feature values, as in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/#fig-twofeatures).

```figure
boundary
Two features, two classes: squares are class 0 and triangles class 1. The line is the decision boundary, and the two hollow points are on the wrong side of it.
```

The decision boundary is the border between the region the model calls class 0 and the region it calls class 1 ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/#a-second-feature-the-decision-boundary) introduced it). For a model that gives a probability, it is the set of points where $f(x) = 0.5$ exactly: on one side the probability is above 0.5, on the other below. A new example is classified by the side it falls on. For logistic regression this border is always a straight line, or a flat plane (a hyperplane) with more features, as [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) shows.

A boundary can leave some training points on the wrong side, as the two hollow ones here. Each is **misclassified**: the model gives it the other class. The classes may overlap, or no straight line may split them at all, as with the XOR gate in [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). The aim is a boundary with few mistakes, measured in [Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

## Why a straight line cannot give probabilities

The labels 0 and 1 are numbers, so the first thing to try is linear regression: fit a straight line to them by least squares and read its output as $f(x)$. Take seven students, with hours of study as the one feature. Four studied 1 to 4 hours and failed (label 0); three studied 6 to 8 hours and passed (label 1). Before looking, guess what the fitted line predicts at 0 hours and at 10 hours.

```figure
straight
The least squares line through labels of 0 and 1. It gives -0.39 at 0 hours and 1.46 at 10, outside the band where a probability can be.
```

The line is $\hat{y} = 0.185x - 0.390$, with $x$ the hours studied. It crosses 0.5 at 4.8 hours, so cut at 0.5 it classifies all seven students correctly. Its outputs are not probabilities, though. A sloping line keeps rising one way and falling the other, so its output covers every real number, $(-\infty, \infty)$. Even on the training data it gives $-0.21$ for the student at 1 hour and 1.09 for the student at 8 hours, and a probability of $-0.21$ or 1.09 has no meaning. A probability has to stay between 0 and 1.

The second problem is less obvious: one correct example far away can move the boundary. Add an eighth student who studied 20 hours and passed: a clear pass, with nothing wrong in the data.

```figure
outlier
One clear pass at 20 hours flattens the line and moves its 0.5 crossing from 4.8 to 6.4 hours. The student at 6 hours, a pass, is now called a fail.
```

Least squares picks the line with the smallest sum of squared distances to the labels ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). The old line predicts 3.31 at 20 hours, 2.31 above the label 1. That one error squared is 5.33, while the squared errors of all seven other students add up to 0.29. So the fit tilts the line down to get closer to the new point, accepting larger errors on the others: the new line is $\hat{y} = 0.061x + 0.111$, and its 0.5 crossing moves to 6.4 hours. The student who studied 6 hours now gets 0.48 and is classified as a fail. A student who was more clearly a pass made the classifier worse, because a straight line counts "more than 1" as an error just as it counts "less than 1".

What the model needs is a function that takes any real number and returns a value strictly between 0 and 1, that rises as its input rises, and that flattens out near 0 and near 1, so a far-away example cannot pull far on it. The linear part can stay: the model still computes a weighted sum of the features, $wx + b$ with one feature, and then passes it through that function. The function is the sigmoid, the subject of [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

## What to remember

- Regression predicts a continuous value; classification predicts one of $K$ classes, a function $f : \mathbb{R}^d \to \{1, \dots, K\}$.
- A threshold turns a predicted number into a class: one cut gives two classes, and $K - 1$ cuts give $K$ classes in order.
- Binary classification has two classes, multi-class more than two with exactly one per example, multi-label any number per example.
- In binary classification class 1 is positive and class 0 negative. The model gives the probability of class 1, and the class is 1 when that probability is at least 0.5.
- The decision boundary is where the probability is exactly 0.5. Points on the wrong side of it are misclassified.
- A straight line fitted to 0 and 1 gives values below 0 and above 1, and one far, correct example can move its boundary. A function that squeezes any number into the range 0 to 1 fixes both.

## Test yourself

1. A model predicts the CGPA of four students as 7.6, 8.0, 8.3 and 9.1. Which are "yes" under the rule "above 8"? Which change if the rule is "8 or more"? Then use two cuts, at 7.5 and 8.5, to sort them into low, middle and high.
2. Which kind of task is each: regression, binary, multi-class or multi-label classification? (a) Whether a card payment is fraud. (b) Which of the 26 letters a handwritten mark is. (c) The tags a news article gets from sport, politics, business and science. (d) Tomorrow's rainfall in millimetres.
3. A line fitted to labels of 0 and 1 is $\hat{y} = 0.25x - 0.5$. Work out its output at $x = 0$, 4 and 8, and say which are not probabilities. Where is its decision boundary?
4. In the eight-student example, explain in two sentences why a student at 20 hours, who passed, moved the boundary to the right instead of leaving it alone.
5. The perceptron of week 2 cut its weighted sum $z$ at 0 ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). What does a binary classifier cut, at what value, and what does its output tell you that a perceptron's output does not?
6. Draw from memory a plot of two features with two classes, a straight decision boundary, and one misclassified point of each class. Mark which side says 1.

> **Answers.**
>
> 1. Under "above 8", only 8.3 and 9.1 are yes; 8.0 is not above 8. Under "8 or more", 8.0 also becomes yes. With cuts at 7.5 and 8.5: 7.6, 8.0 and 8.3 are middle, 9.1 is high, and none is low.
> 2. (a) Binary. (b) Multi-class, with 26 classes and exactly one per mark. (c) Multi-label: an article about a football club's finances is both sport and business. (d) Regression: rainfall is an amount.
> 3. $-0.5$, 0.5 and 1.5. The values $-0.5$ and 1.5 are outside 0 to 1, so they are not probabilities. The boundary is where $0.25x - 0.5 = 0.5$, at $x = 4$.
> 4. The old line predicted 3.31 for that student, an error of 2.31 whose square, 5.33, was far larger than the 0.29 of all the other errors together. Least squares lowers the slope to shrink that one error, and a flatter line reaches 0.5 later, at 6.4 hours.
> 5. It cuts a probability, the model's chance of class 1, at 0.5. The perceptron outputs only the class; this classifier's output also says how sure it is, since 0.51 and 0.99 both give class 1 but mean very different things. The sigmoid of [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) is 0.5 exactly when $z = 0$, so both cuts land in the same place.
> 6. A drawing like the decision boundary figure above: a straight line between the two groups, one point of each class drawn among the other class, and the label "says 1" on the side of the positive class.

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
  <text class="fig-text" x="202.0" y="42" text-anchor="middle">2.8</text>
  <circle class="threshold-dot" cx="228.0" cy="52" r="4"/>
  <text class="fig-text" x="228.0" y="42" text-anchor="middle">3.2</text>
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
  <text class="fig-text" x="202.0" y="138" text-anchor="middle">2.8</text>
  <circle class="threshold-dot" cx="228.0" cy="148" r="4"/>
  <text class="fig-text" x="228.0" y="138" text-anchor="middle">3.2</text>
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
<svg viewBox="0 0 300 220" role="img" aria-label="Seven students: four who studied 1 to 4 hours and failed, drawn as squares at 0, and three who studied 6 to 8 hours and passed, drawn as triangles at 1. A straight line fitted to them by least squares runs from minus 0.39 at 0 hours to 1.46 at 10 hours. It is below 0 for the students at 1 and 2 hours and above 1 for the student at 8 hours, so it leaves the band from 0 to 1, the only values a probability can take, at both ends.">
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
<svg viewBox="0 0 300 282" role="img" aria-label="Two panels on the same scale, hours studied from 0 to 22. Top: the seven students, four fails at 1 to 4 hours and three passes at 6 to 8 hours, with the least squares line; it crosses 0.5 at 4.8 hours, and every student is on the right side. Bottom: the same seven plus one more pass at 20 hours. The line is much flatter and crosses 0.5 at 6.4 hours, so the student who studied 6 hours and passed now gets 0.48 and is called a fail.">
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
