---
title: "Machine Learning: mid-sem revision"
date: 2026-12-23
description: "Every topic up to decision trees, in the order worth studying, each with the facts to know, one question with a full answer, and the mistake that costs marks."
---

This page covers the Machine Learning mid-semester exam: every topic up to and including decision trees, in the order worth studying. Each topic has the facts to know by heart, one practice question with a full worked answer, and the mistake that costs marks.

A full practice paper is on its own page: [Machine Learning: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/08-machine-learning-practice-paper/).

## The exam

The exam is on 3 January 2027. It is closed book, so the formulas come from memory. A calculator is allowed. No coding. It covers everything up to and including decision trees.

The counts below come from 8 past mid-sem papers, 2022-23 to January 2026, with 29 to 31 marks each. Where a paper names a length, it is 2 hours. The newest four are the regular and the makeup paper of the second semester of 2024-25, December 2025, and January 2026. December 2025 had 5 questions, January 2026 had 6.

The two newest papers are heavy on hand calculation: each has one gradient descent step, one information gain question and one confusion matrix question. The rest are short written reasons.

Two reading rules for the exam. A question that says CART means the Gini index with two-way splits. ID3 means information gain, and so does a question that names no measure.

Steps carry marks: write the formula, put the numbers in, then the result, then one sentence on what it means. Round only at the end.

## How the topics are rated

Every question part of the 8 papers was given the topic that earns its marks, split over two when both are needed. "Marks" is the average number of marks a paper gave the topic, where a paper that did not ask it counts as zero and the newest four papers count double. "Asked in" is the number of the 8 papers with the topic, and in brackets how many of the newest four.

| Topic | Asked in | Marks |
| --- | --- | --- |
| [Information gain, ID3](#building-a-tree-by-information-gain) | 7 (3) | 4.0 |
| [Overfitting, bias, variance](#overfitting-bias-and-variance) | 6 (4) | 3.4 |
| [Confusion matrix](#the-confusion-matrix-and-its-measures) | 6 (3) | 2.7 |
| [Gradient descent](#gradient-descent) | 6 (3) | 2.1 |
| [Ridge and lasso](#ridge-and-lasso) | 7 (3) | 2.0 |
| [Linear regression](#linear-regression) | 5 (2) | 1.9 |
| [Kinds of learning](#kinds-of-learning) | 4 (2) | 1.8 |
| [Meaning of logistic regression](#what-logistic-regression-means) | 5 (3) | 1.8 |
| [Entropy](#entropy) | 4 (3) | 1.8 |
| [Choosing a measure](#choosing-a-measure-threshold-or-model) | 4 (3) | 1.5 |
| [Logistic regression by hand](#logistic-regression-by-hand) | 2 (1) | 1.5 |
| [Data quality](#data-quality) | 4 (2) | 1.5 |
| [Feature scaling](#feature-scaling) | 3 (2) | 1.4 |
| [Validation](#training-validation-and-test-sets) | 2 (1) | 0.8 |
| [Overfitting in trees](#overfitting-in-trees) | 2 (1) | 0.7 |
| [Class centres](#class-centres-and-the-best-decision) | 2 (0) | 0.6 |
| [Thresholds, gain ratio](#thresholds-gain-ratio-and-gaps) | 1 (1) | 0.3 |
| [Gini index, CART](#the-gini-index-and-cart) | 0 (0) | 0 |
| [ROC curve](#the-roc-curve) | 0 (0) | 0 |
| [More than two classes](#more-than-two-classes) | 0 (0) | 0 |
| [Nearest neighbours](#nearest-neighbours) | 0 (0) | 0 |

The rows are small pieces of larger subjects. Decision trees as a whole were in all 8 papers, 6.8 marks on average. Scoring a classifier (matrix, choosing, validation) was in all 8, 5.0 on average. Logistic regression was in 7, 3.3 on average.

The kinds of learning and the full table of data faults were in neither of the two newest papers. A count says what past papers did, nothing about the next one.

## An order to study in

The sittings below start with the most valuable topics, placed so that one topic does not need another that comes later. Each sitting uses only what comes before it. With two days, do five sittings a day. With more days, do two a day and repeat the questions that went wrong.

In every sitting: read the facts, do the question on paper with the answer closed, then open it.

| Sitting | Topics | Marks |
| --- | --- | --- |
| 1 | Entropy, information gain | 5.8 |
| 2 | Confusion matrix, choosing | 4.2 |
| 3 | Linear regression, gradient descent | 4.0 |
| 4 | Overfitting, ridge and lasso | 5.4 |
| 5 | Logistic regression | 3.3 |
| 6 | Data quality, scaling | 2.9 |
| 7 | Kinds of learning, validation | 2.6 |
| 8 | The rest of decision trees | 1.0 |
| 9 | Class centres, ROC, many classes | 0.6 |
| 10 | The practice paper | |
| 11 | Nearest neighbours | 0 |

The first five sittings carried about 23 of the 30 marks of an average paper. The first seven carried about 28.

Sitting 4 comes after sitting 3, though it has more marks, because a ridge question can ask for a gradient step.

If time runs out: after sitting 5, the quickest gains are the z-score (sitting 6) and the table of three models against noise and outliers (sitting 8). The first was asked in December 2025 and the second in January 2026.

It was said in class that all of decision trees is in the exam. So sitting 8 is worth one small example of each method, although its marks in past papers are few.

## Sitting 1: entropy and information gain

### Entropy

Entropy was asked in 4 of 8 papers, three of the newest four. It carries 1 to 2 marks as the first step of a tree question, and 6 marks when a paper (2024-25) asked it alone.

**Know by heart.** Entropy measures how mixed the classes of a group are. If $p_i$ is the share of class $i$ in the group, then

$$
H(S) = -\sum_i p_i \log_2 p_i
$$

On a calculator, $\log_2 x = \ln x / \ln 2$.

A pure group has entropy 0. Two equal classes give entropy 1. With $k$ equal classes the entropy is $\log_2 k$, the largest value for $k$ classes, so with three classes it can be above 1. The convention $0 \log_2 0 = 0$ is used.

Entropy depends on the shares only, not on the size of the group. Its unit is bits.

The information (surprise) in one event of probability $p$ is $-\log_2 p$. Rare events carry more information. A fixed-length code for $k$ classes needs $\lceil \log_2 k \rceil$ bits, rounded up to a whole number.

**Practice question.** (a) A group has 6 Yes and 2 No. What is the entropy?

(b) With 5 classes, how many bits does a fixed-length code need, and what is the entropy when all classes are equally common?

(c) Four classes with shares 0.5, 0.25, 0.125, 0.125. What is the entropy? Compare it with four equal classes.

(d) What is the information in an event with $p = 0.1$ and one with $p = 0.9$?

> **Answers.**
>
> (a) The shares are 0.75 and 0.25. Each contributes $-p \log_2 p$:
>
> $$
> \begin{aligned}
> H &= 0.75 \times 0.415 \\
>   &\quad + 0.25 \times 2 \\
>   &= 0.811 \text{ bits}
> \end{aligned}
> $$
>
> (b) $\log_2 5 = 2.32$, so the code needs 3 bits. The entropy is 2.32 bits, because all five shares are equal.
>
> (c)
>
> $$
> \begin{aligned}
> H &= 0.5 \times 1 \\
>   &\quad + 0.25 \times 2 \\
>   &\quad + 0.125 \times 3 \\
>   &\quad + 0.125 \times 3 \\
>   &= 1.75 \text{ bits}
> \end{aligned}
> $$
>
> Four equal classes give $\log_2 4 = 2$ bits. The 1.75 is below 2 because uneven shares are easier to guess.
>
> (d) $-\log_2 0.1 = 3.32$ bits and $-\log_2 0.9 = 0.152$ bits. The rare event tells more.

**The mistake that costs marks.** Using $\ln$ or $\log_{10}$ and not dividing by the log of 2.

**Read again.** [Entropy: how mixed a group is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).

### Building a tree by information gain

Information gain was asked in 7 of 8 papers, three of the newest four, for 4 to 7 marks as a full question. The kinds that have appeared: choose the root from a small table of 8 to 15 rows (4 papers); the gain of one split from class counts only (2); one branch, is it pure, what to ask next (1); which of two columns separates better without the full calculation (1); the class of a new row (1).

**Know by heart.** The weighted entropy after asking column A is

$$
\sum_v \frac{\lvert S_v \rvert}
{\lvert S \rvert} H(S_v)
$$

where $S_v$ is the set of rows with value $v$. Gain is $H(S)$ minus the weighted entropy. Low entropy is good, high gain is good. The column with the highest gain is asked.

The ID3 steps, with the usual marks: entropy of the class column (1 mark); for each column, the entropy of each value group, the weighted entropy and the gain (1 to 1.5 marks per column); name the root (0.5 marks); draw the tree with a class on every leaf (0.5 marks).

Below the root, use only the rows that reach the branch, with their own entropy. Stop when the branch is pure, no column is left (use the majority class), or no rows are left (use the majority of the parent).

In the January 2026 key, 6 marks were given for one split from counts: parent entropy 1.5 marks, children 2, weighted entropy 1, gain 1, one sentence on whether the split is good 0.5. There the gain was 0.048: a poor split.

Short facts asked once: a tree needs no numbers in place of categories, because entropy only counts rows. With $n$ yes-or-no columns, $2^{2^n}$ distinct trees are possible, which is 65,536 for $n = 4$.

**Practice question.** (a) Ten support tickets:

| Channel | Time | Escalated |
| --- | --- | --- |
| Phone | Day | Yes |
| Phone | Night | Yes |
| Phone | Day | Yes |
| Phone | Night | No |
| Email | Day | No |
| Email | Night | Yes |
| Email | Day | No |
| Chat | Day | No |
| Chat | Night | No |
| Chat | Day | No |

(i) Entropy of Escalated. (ii) The gain of each column, and the root. (iii) The tree of depth 1. (iv) Is the Email branch pure? What would you ask next there? (v) Classify a new ticket (Phone, Night) by the tree of depth 1.

(b) A node with 10 of class 1 and 6 of class 2 is split into (8, 1) and (2, 5). Find the gain and say whether the split is good.

> **Answers.**
>
> (a) (i) 4 Yes, 6 No. The shares are 0.4 and 0.6:
>
> $$
> \begin{aligned}
> H &= -0.4 \log_2 0.4 \\
>   &\quad - 0.6 \log_2 0.6 \\
>   &= 0.971
> \end{aligned}
> $$
>
> (ii) The counts and entropies by value:
>
> | Value | Yes, No | Entropy |
> | --- | --- | --- |
> | Phone | 3, 1 | 0.811 |
> | Email | 1, 2 | 0.918 |
> | Chat | 0, 3 | 0 |
> | Day | 2, 4 | 0.918 |
> | Night | 2, 2 | 1 |
>
> Channel weighted entropy:
>
> $$
> \begin{aligned}
> &0.4 \times 0.811 \\
> &+ 0.3 \times 0.918 \\
> &+ 0 = 0.600
> \end{aligned}
> $$
>
> Channel gain: $0.971 - 0.600 = 0.371$.
>
> Time weighted entropy:
>
> $$
> \begin{aligned}
> &0.6 \times 0.918 \\
> &+ 0.4 \times 1 = 0.951
> \end{aligned}
> $$
>
> Time gain: $0.971 - 0.951 = 0.020$.
>
> Channel is the root, because its gain is higher.
>
> (iii) Phone: Yes (3 of 4). Email: No (2 of 3). Chat: No (3 of 3).
>
> (iv) No, the Email branch is not pure: its entropy is 0.918. Only its three rows count. Among them, Day has two No, Night has one Yes, so splitting on Time makes both groups pure. The gain is 0.918.
>
> (v) The Phone leaf says Yes.
>
> (b) Parent: 10 and 6 out of 16. Its entropy is 0.954. The child (8, 1) has entropy 0.503. The child (2, 5) has entropy 0.863. The weighted entropy is
>
> $$
> \begin{aligned}
> &\tfrac{9}{16} \times 0.503 \\
> &+ \tfrac{7}{16} \times 0.863 \\
> &= 0.661
> \end{aligned}
> $$
>
> The gain is $0.954 - 0.661 = 0.294$, about 31% of the parent's entropy: a useful split.

**The mistake that costs marks.** Giving the weighted entropy as the gain, or adding the entropies of the groups without their weights. For a tied leaf, say that it is a tie. In the 2023-24 regular paper the key prints a gain of 0.8333 where its table gives 0.5; the root is the same.

**Read again.** [What a decision tree is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), [Choosing the first question by weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/), [Information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/), [Growing the whole tree with ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/), [Using and judging a decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).

## Sitting 2: scoring a classifier

### The confusion matrix and its measures

The confusion matrix was asked in 6 of 8 papers, three of the newest four, for 1.5 to 5 marks. The kinds: precision and recall of both classes from a given matrix (3 papers); build the matrix first, from probabilities at threshold 0.5 or from a story (2); several models side by side (2).

**Know by heart.** Name the positive class first. TP is the number of positives called positive. FN is the positives missed. FP is the negatives called positive (false alarms). TN is the negatives called negative.

Precision is $\frac{TP}{TP + FP}$: of the rows called positive, how many truly are. Recall (also called sensitivity) is $\frac{TP}{TP + FN}$: of the real positives, how many were found. Specificity is $\frac{TN}{TN + FP}$. Accuracy is $TP + TN$ over all rows. The F1 score is

$$
F_1 = \frac{2PR}{P + R}
$$

For the negative class, swap the roles: precision is $\frac{TN}{TN + FN}$, recall is $\frac{TN}{TN + FP}$.

A quick check: the four counts add to all rows.

**Practice question.** (a) 500 mails, 80 are spam. A filter marks 60 of the spam mails, and 15 good mails by mistake. Give the matrix, accuracy, precision, recall, F1 and specificity for spam, then precision and recall of the good mails. One sentence on what they mean.

(b) Six rows, threshold 0.5: true classes +, +, +, -, -, - with probabilities 0.9, 0.4, 0.7, 0.6, 0.2, 0.3. Count TP, FN, FP, TN.

> **Answers.**
>
> (a) TP = 60, FN = $80 - 60 = 20$, FP = 15, TN = $420 - 15 = 405$. Total 500.
>
> Accuracy: $465 / 500 = 0.93$.
>
> Precision: $60 / 75 = 0.8$.
>
> Recall: $60 / 80 = 0.75$.
>
> $$
> F_1 = \frac{1.2}{1.55} = 0.774
> $$
>
> Specificity: $405 / 420 = 0.964$.
>
> Good mails: precision $405 / 425 = 0.953$, recall $405 / 420 = 0.964$.
>
> When the filter says spam it is right 4 times in 5, and one spam mail in four gets through.
>
> (b) At threshold 0.5, a probability at or above 0.5 is called positive. The second positive (true +, probability 0.4) is missed, and the first negative (true -, probability 0.6) is called positive. TP = 2, FN = 1 (the 0.4 row), FP = 1 (the 0.6 row), TN = 2.

**The mistake that costs marks.** Swapping precision and recall. Precision divides by what the model called positive, recall by what is positive.

**Read again.** [The confusion matrix and every measure from it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/), [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

### Choosing a measure, threshold or model

This was asked in 4 of 8 papers, three of the newest four, for about 2 marks each time and up to 6.5. The kinds: which model, given the costs or a rare class (2 papers); when precision or recall counts more, with a case for each (1); the total cost and which way to move the threshold (1); show that a measure changes with the threshold (1).

**Know by heart.** When a miss is costly (disease screening, fraud detection), you want high recall. When a false alarm is costly (blocking a good payment, putting a good mail in the spam folder), you want high precision. When both matter, use F1.

Total cost is

$$
\text{FN} \times c_{\text{miss}}
+ \text{FP} \times c_{\text{alarm}}
$$

Lowering the threshold calls more rows positive: recall goes up or stays the same, and false alarms go up or stay the same. Precision usually falls.

With a rare class, accuracy misleads. If only 8% of the rows are positive, always predicting "no" gives 92% accuracy. Compare every accuracy with that baseline. In one 2024-25 question, choosing on accuracy alone earned no marks.

**Practice question.** 1,000 machine parts, 40 are faulty (positive). Model A: TP 36, FN 4, FP 90, TN 870. Model B: TP 24, FN 16, FP 10, TN 950. (a) Accuracy, precision and recall of both. What accuracy does "always good" have?

(b) A missed fault costs 500, a false alarm costs 20. Total cost of each model. Which do you choose?

(c) For model B, which way do you move the threshold?

(d) Give one case where precision counts more.

> **Answers.**
>
> (a) Model A: accuracy $906/1000 = 0.906$, precision $36/126 = 0.286$, recall $36/40 = 0.9$. Model B: accuracy $974/1000 = 0.974$, precision $24/34 = 0.706$, recall $24/40 = 0.6$. Always predicting "good": $960/1000 = 0.96$, which beats A and finds no fault.
>
> (b) Model A:
>
> $$
> 4 \times 500 + 90 \times 20 = 3800
> $$
>
> Model B:
>
> $$
> 16 \times 500 + 10 \times 20 = 8200
> $$
>
> Choose A, although its accuracy is lower, because its total cost is less than half of B's.
>
> (c) Lower it: more parts are called faulty, so fewer faults are missed. The extra false alarms are cheap here.
>
> (d) A filter that deletes mails: a good mail lost costs more than one spam mail let through.

**The mistake that costs marks.** Choosing a model without saying which mistake is costly. In one 2024-25 paper the key's reason does not fit its choice, so state the cost you assume and argue from it.

**Read again.** [Choosing the measure, the threshold and what to do about rare classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/), [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/), [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

## Sitting 3: linear regression and gradient descent

### Linear regression

Linear regression was asked in 5 of 8 papers, two of the newest four, from 1 mark for a short part to 7 for a full fit. The kinds: a least squares fit by hand (2 papers, both before 2024-25: two basis functions with two points; $y = e^{\alpha x}$ after taking logs); what a coefficient and a unit mean (December 2025, 3 parts of 1 mark); sizes of the matrices (1); R-squared to choose among models (1).

**Know by heart.** The model is $\hat{y} = \theta_0 + \theta_1 x$. For one feature, the least squares formulas are

$$
\begin{aligned}
\theta_1 &= \frac{\sum (x - \bar{x})(y - \bar{y})}
{\sum (x - \bar{x})^2} \\[6pt]
\theta_0 &= \bar{y} - \theta_1 \bar{x}
\end{aligned}
$$

For a line through the origin, $y = wx$:

$$
w = \frac{\sum xy}{\sum x^2}
$$

The closed form for multiple features is $\theta = (X^T X)^{-1} X^T y$. With $m$ rows and $d$ features, $X$ is $m \times (d + 1)$ because of the column of ones, $\theta$ is $(d+1) \times 1$, and $y$ is $m \times 1$.

Scores: SSE is the sum of squared errors. MSE = SSE / $m$. RMSE is its square root. MAE is the mean of the absolute errors. R-squared is

$$
R^2 = 1 - \frac{SSE}
{\sum (y - \bar{y})^2}
$$

the share of the variation explained. Judge these scores on test rows, not training rows.

A coefficient is the change in the prediction for one unit more of its feature, the others held fixed. Changing the unit of a feature rescales the coefficient and changes no prediction. The sizes of two coefficients can be compared only when the features are on one scale.

**Practice question.** (a) Points (1, 2), (2, 4), (3, 5), (4, 9): fit the line, give SSE, RMSE, MAE and R-squared, predict at $x = 6$.

(b) The relationship is $y = e^{\alpha x}$, and $\ln y$ is 0.5, 1.1, 1.4 at $x$ = 1, 2, 3. Find the best $\alpha$ for $\ln y$.

(c) A rent model: rent = 5000 + 30 $\times$ area in square metres $-$ 200 $\times$ age in years. What do 30 and $-200$ mean? What is the area coefficient if area is in square feet (1 square metre = 10.764 square feet)? Does age count more because 200 is larger?

(d) 50 rows, 6 features: sizes of $X$, $\theta$, $y$.

> **Answers.**
>
> (a) The means are $\bar{x} = 2.5$ and $\bar{y} = 5$.
>
> $$
> \begin{aligned}
> &\sum (x - \bar{x})(y - \bar{y}) \\
> &= 4.5 + 0.5 + 0 + 6 \\
> &= 11
> \end{aligned}
> $$
>
> $$
> \sum (x - \bar{x})^2 = 5
> $$
>
> So $\theta_1 = 11/5 = 2.2$ and $\theta_0 = 5 - 5.5 = -0.5$.
>
> Predictions: 1.7, 3.9, 6.1, 8.3. Errors (true minus predicted): 0.3, 0.1, $-1.1$, 0.7.
>
> $$
> \begin{aligned}
> \text{SSE} &= 0.09 + 0.01 \\
>   &\quad + 1.21 + 0.49 \\
>   &= 1.8
> \end{aligned}
> $$
>
> MSE = 0.45, so RMSE = $\sqrt{0.45} = 0.671$. MAE = $2.2/4 = 0.55$.
>
> $$
> \begin{aligned}
> \sum (y - \bar{y})^2
> &= 9 + 1 + 0 + 16 \\
> &= 26
> \end{aligned}
> $$
>
> $R^2 = 1 - 1.8/26 = 0.931$.
>
> At $x = 6$: $-0.5 + 13.2 = 12.7$.
>
> (b) After taking logs, it is a line through the origin: $\ln y = \alpha x$, so
>
> $$
> \begin{aligned}
> \alpha &= \frac{\sum x \ln y}{\sum x^2} \\[4pt]
> &= \frac{0.5 + 2.2 + 4.2}{14} \\[4pt]
> &= \frac{6.9}{14} = 0.493
> \end{aligned}
> $$
>
> (c) One square metre more adds 30 to the rent at the same age. One year more takes off 200 at the same area. Per square foot the coefficient is $30/10.764 = 2.79$, and every predicted rent stays the same. No: the units differ, so scale the features before comparing.
>
> (d) $X$ is $50 \times 7$, $\theta$ is $7 \times 1$, $y$ is $50 \times 1$.

**The mistake that costs marks.** Forgetting the column of ones ($50 \times 6$ instead of $50 \times 7$). December 2025 asked which feature counts more in a house price with coefficients 200 (area) and 5 (age). The key says area, because 200 is larger than 5. Write that, and add that a fair comparison needs both features on one scale.

**Read again.** [Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/), [The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), [Scoring a regression model: MAE, MSE, RMSE and R-squared](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/), [When a line does not fit: polynomial regression and basis functions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/), [The closed form solution, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/), [Simple linear regression in Python, start to finish](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/01-simple-linear-regression-in-python/), [Multiple regression in Python: encoding, coefficients and which features to keep](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/), [Polynomial regression in Python: the bluff detector](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/).

### Gradient descent

Gradient descent was asked in 6 of 8 papers, three of the newest four, for 1 to 3 marks per part and 8 marks for the whole ridge question of January 2026. The kinds: one step by hand (January 2026 for a line, two more papers for logistic regression); the learning rate (2 papers); gradient descent or closed form for very large data (1); what a large and a near-zero slope say (1); true or false on minima (1).

**Know by heart.** The cost function for a line with $m$ rows is

$$
J = \frac{1}{2m}\sum (h - y)^2
$$

where $h = \theta_0 + \theta_1 x$. The partial derivatives (slopes) are

$$
\begin{aligned}
\frac{\partial J}{\partial \theta_0}
  &= \frac{1}{m}\sum (h - y) \\[6pt]
\frac{\partial J}{\partial \theta_1}
  &= \frac{1}{m}\sum (h - y)\,x
\end{aligned}
$$

The update rule: new $\theta_j$ = old $\theta_j$ $-$ $\alpha$ $\times$ slope, both parameters together.

The order of work in a step: predictions $h$, errors $h - y$, their sum, the sum of error times $x$, divide by $m$, update.

The learning rate $\alpha$ controls the step size. Too small: many steps to converge. Too large: a step jumps over the lowest point and the cost can rise. The fix is to lower $\alpha$.

The squared-error cost of linear regression is convex: it has no local minimum other than the global one.

The closed form gives the exact answer with no learning rate, but inverting the matrix costs about $d^3$ operations for $d$ features. With hundreds of thousands of features, use gradient descent instead.

A large slope means that a small change of this parameter still changes the cost a lot, so it is not at its best value yet. A slope near zero means that it is near its best value for now, or that its feature has little effect.

**Practice question.** (a) Points (1, 3), (2, 4), (3, 8). Start with $\theta_0 = 1$, $\theta_1 = 1$, $\alpha = 0.1$. Do one batch step, and give the cost before and after. (b) The cost goes 3, 9, 40. What is wrong and what do you do? (c) 200,000 features: closed form or gradient descent?

> **Answers.**
>
> (a) Predictions: $h$ = 2, 3, 4. Errors: $-1$, $-1$, $-4$. Sum of errors: $-6$. Sum of error times $x$: $-1 - 2 - 12 = -15$.
>
> Slopes: $-6/3 = -2$ and $-15/3 = -5$.
>
> $$
> \begin{aligned}
> \theta_0 &= 1 - 0.1(-2) = 1.2 \\
> \theta_1 &= 1 - 0.1(-5) = 1.5
> \end{aligned}
> $$
>
> Cost before:
>
> $$
> \frac{1 + 1 + 16}{6} = 3
> $$
>
> New predictions: 2.7, 4.2, 5.7. New errors: $-0.3$, 0.2, $-2.3$.
>
> Cost after:
>
> $$
> \frac{0.09 + 0.04 + 5.29}{6} = 0.903
> $$
>
> It fell, so the step went in the right direction.
>
> (b) The learning rate is too large. Make it smaller, for example a tenth.
>
> (c) Gradient descent. Inverting a matrix of 200,001 by 200,001 takes too long and too much memory.

**The mistake that costs marks.** Using the new $\theta_0$ while computing the slope for $\theta_1$. All slopes come from the old values. Second: losing the $1/m$ divisor.

**Read again.** [Finding the lowest point: slope, minima and the cost surface](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/), [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), [One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/), [Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/), [Gradient descent, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/).

## Sitting 4: overfitting and its cure

### Overfitting, bias and variance

Overfitting was asked in 6 of 8 papers, all of the newest four, for 2 to 6 marks. The kinds: name the problem from two errors and give fixes (5 papers); how early stopping helps (2); why more data did not help (1); zero training cost and new rows (1); the three-model table under [Overfitting in trees](#overfitting-in-trees) (1).

**Know by heart.**

| | Underfits | Overfits |
| --- | --- | --- |
| Training error | high | low |
| New rows | high, close to it | much higher |
| Name | high bias | high variance |
| Cure | richer model | simpler model |

Cures for overfitting: more rows, fewer features or a lower degree, [ridge or lasso](#ridge-and-lasso), early stopping. Cures for underfitting: more features, a higher degree, a smaller penalty.

Early stopping means you stop training when the validation error starts to rise while the training error still falls. [Cross-validation](#training-validation-and-test-sets) measures the problem and chooses the setting; it does not change a model by itself.

If more data did not help, the new rows may come from another distribution or be noisy, or the model may still be too complex for them.

Always write both numbers and the gap: several keys give the marks for that.

**Practice question.** Three models for a delivery time, errors (RMSE) in minutes:

| Model | Training | Validation |
| --- | --- | --- |
| A | 41 | 43 |
| B | 6 | 39 |
| C | 17 | 20 |

(a) Name the state of A and B from the numbers. (b) One cure for each. (c) Which model do you use? (d) "B has the lowest training error, so take B." Answer in two sentences. (e) The training rows of B are doubled and its validation error stays at 39. Give one possible reason.

> **Answers.**
>
> (a) A: both errors are high, gap only 2. It underfits (high bias). B: training 6 against validation 39, gap 33. It overfits (high variance).
>
> (b) A: add more features or a higher degree. B: add ridge or lasso, or use a lower degree.
>
> (c) C: it has the lowest validation error and a small gap.
>
> (d) A complex model can learn the noise of its own rows, so a low training error says little. New rows decide, and there B is nearly as bad as A.
>
> (e) The added rows come from another source or are noisy, or B is still too complex for the number of rows.

**The mistake that costs marks.** Offering more rows or a stronger penalty for a model that underfits. It needs a richer model.

**Read again.** [Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), [When a line does not fit: polynomial regression and basis functions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/), [Polynomial regression in Python: the bluff detector](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python/).

### Ridge and lasso

Ridge and lasso were asked in 7 of 8 papers, three of the newest four, mostly 1 to 2 marks per part and 5 in one paper. The kinds: which way to move $\lambda$ (3 papers); which penalty selects features or only shrinks (4); write both costs (1); the penalty inside a gradient step (2).

**Know by heart.** Ridge (L2) adds $\lambda \sum \theta_j^2$ to the cost. All weights shrink, but in general none becomes exactly 0. Lasso (L1) adds $\lambda \sum \lvert \theta_j \rvert$. Some weights become exactly 0, so it selects features. The intercept $\theta_0$ is not in the penalty sum.

Larger $\lambda$ means smaller weights, less variance, more bias. If the model overfits, raise $\lambda$. If it underfits, lower it. At $\lambda = 0$ there is no penalty. At very large $\lambda$, only $\theta_0$ is left. Choose $\lambda$ on validation rows.

Books put different constants before the penalty. Use the cost that the question prints. January 2026 printed $\frac{\lambda}{2m}\theta_1^2$, whose slope with respect to $\theta_1$ is $\frac{\lambda}{m}\theta_1$. That slope is added to the slope of $\theta_1$ only.

**Practice question.** (a) The same three points and start as the gradient descent question: (1, 3), (2, 4), (3, 8), $\theta_0 = \theta_1 = 1$, $\alpha = 0.1$. Now add $\frac{\lambda}{2m}\theta_1^2$ to the cost with $\lambda = 3$. Do one step, and give the cost before and after.

(b) A ridge model has almost equal, high errors on training and validation rows. Which way do you move $\lambda$?

(c) 300 columns, about 20 useful: ridge or lasso, and why?

> **Answers.**
>
> (a) Errors are $-1$, $-1$, $-4$ as before. The slope for $\theta_0$ is still $-2$. The slope for $\theta_1$ now includes the penalty term:
>
> $$
> -5 + \frac{3}{3} \times 1 = -4
> $$
>
> New parameters:
>
> $$
> \begin{aligned}
> \theta_0 &= 1 - 0.1(-2) = 1.2 \\
> \theta_1 &= 1 - 0.1(-4) = 1.4
> \end{aligned}
> $$
>
> Cost before (with penalty):
>
> $$
> 3 + \frac{3}{6} \times 1 = 3.5
> $$
>
> New errors: $-0.4$, 0, $-2.6$.
>
> $$
> \begin{aligned}
> &\frac{0.16 + 0 + 6.76}{6} \\
> &+ 0.5 \times 1.96 \\
> &= 1.153 + 0.98 = 2.133
> \end{aligned}
> $$
>
> It fell, and $\theta_1$ grew less than without the penalty (which gave 1.5).
>
> (b) High bias (both errors high, small gap), so lower $\lambda$ to let the model fit more.
>
> (c) Lasso: it sets the weights of many useless columns to exactly 0. Ridge keeps all 300.

**The mistake that costs marks.** Penalising $\theta_0$, or saying that ridge sets weights to 0.

**Read again.** [Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/), [Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/), [The L1 and L2 norms, in depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/), [Ridge and Lasso in practice, and the steps of a regression task](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/), [Reading a logistic regression, and keeping its weights small](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).

## Sitting 5: logistic regression

### What logistic regression means

This topic was asked in 5 of 8 papers, three of the newest four, for 1 to 4.5 marks. The kinds: coefficients as log odds, with the derivation (1 paper, 3 marks); a large coefficient guarantees nothing (January 2026, 2 marks); sketch the sigmoid for weights 1, 10, 100 (1 paper, 4 marks); statements about zero cost (1); why weights grow (1).

**Know by heart.** The sigmoid function takes the linear combination $z = \theta^T x$ and outputs a probability:

$$
p = \frac{1}{1 + e^{-z}}
$$

This is the probability of class 1. At $z = 0$ it gives 0.5, so at threshold 0.5 the sign of $z$ decides the class.

The derivation: dividing $p$ by $1 - p$ gives $e^z$, so

$$
\ln \frac{p}{1 - p} = \theta^T x
$$

The left side is the log odds. One unit more of $x_j$, the others fixed, adds $\theta_j$ to the log odds and multiplies the odds by $e^{\theta_j}$.

A sketch of the sigmoid for three weights: all curves pass through 0.5 at $x = 0$. With $w = 1$ the curve is a gentle S. With $w = 10$ it is steep. With $w = 100$ it is almost a step function. Large weights make the model very sure close to the boundary, which is a sign of overfitting. A penalty keeps them small.

When a boundary separates the training classes perfectly, the log loss keeps falling as the weights grow, so without a penalty they grow without end.

Zero cost would mean every training probability equals its label. With finite weights the cost only comes close to 0. A 2023-24 key says it can be 0; give that answer with the remark that it only approaches 0 with finite weights. Even at zero cost, new rows can still be wrong.

**Practice question.** A loan is repaid (class 1) with $z = -1 + 0.5a - 1.2b$, where $a$ is years in the job and $b$ is late payments. (a) Probability for $a = 6$, $b = 1$.

(b) One late payment more: what happens to the odds and to the probability?

(c) "The weight of $a$ is positive, so many years always mean a repaid loan." Right or wrong?

(d) Describe the sigmoid $\sigma(wx)$ for $w = 1$ and $w = 100$, and say which one warns of overfitting.

> **Answers.**
>
> (a) $z = -1 + 3 - 1.2 = 0.8$, so $p = 1/(1 + e^{-0.8}) = 0.690$.
>
> (b) The odds are multiplied by $e^{-1.2} = 0.301$, which cuts them to less than a third. The new $z = -0.4$, giving $p = 0.401$, so the predicted class changes at threshold 0.5.
>
> (c) Wrong. More years raise the log odds, but the whole sum decides. With $a = 6$ and $b = 2$, $z = -1 + 3 - 2.4 = -0.4$ and $p = 0.401$, which is below 0.5.
>
> (d) Both pass through 0.5 at $x = 0$. With $w = 1$ the curve rises slowly. With $w = 100$ it jumps from 0 to 1 almost at once. The $w = 100$ curve is the warning sign of overfitting.

**The mistake that costs marks.** Reading a coefficient as a change in the probability. It is a change in the log odds.

**Read again.** [The sigmoid, the odds and the log odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/), [The boundary and the cost of logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/), [Reading a logistic regression, and keeping its weights small](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).

### Logistic regression by hand

This was asked in 2 of 8 papers, one of the newest four, for 6 to 7 marks each time: a NOT gate with two rows (2022-23); five teams with four parameters (December 2025). The parts: one step (4 marks), the log loss (1 to 1.5 marks), the probability of one row and what it means (1 mark), the step with a penalty (1.5 marks).

**Know by heart.** The slope has the same form as linear regression, $\frac{1}{m}\sum (h - y)x_j$, but now $h = \frac{1}{1 + e^{-z}}$. For $\theta_0$, the feature is $x_0 = 1$.

The log loss of one row is $-\ln h$ when $y = 1$ and $-\ln(1 - h)$ when $y = 0$. The cost $J$ is their mean. Use the natural log.

The columns to write in a step: $z$, $h$, the error $h - y$, the error times each feature. Then take sums, divide by $m$, and update. All computations use the old parameters.

The 2022-23 key adds the slopes without dividing by $m$; December 2025 divides. Read the question, and write which convention you use.

**Practice question.** Three rows: $x$ = 0, 1, 2 with $y$ = 0, 1, 1. Start with $\theta_0 = -1$, $\theta_1 = 1$, $\alpha = 0.5$, mean slopes. (a) One batch step.

(b) Mean log loss before and after.

(c) Probability for $x = 2$ after the step, and its meaning.

(d) The step with $\frac{\lambda}{2m}\theta_1^2$ added to the cost, $\lambda = 3$.

> **Answers.**
>
> The table of values before the step:
>
> | x, y | z, h | Error |
> | --- | --- | --- |
> | 0, 0 | -1, 0.2689 | 0.2689 |
> | 1, 1 | 0, 0.5 | -0.5 |
> | 2, 1 | 1, 0.7311 | -0.2689 |
>
> (a) Sum of errors: $-0.5$. Sum of error times $x$: $-0.5 - 0.5379 = -1.0379$. Mean slopes: $-0.1667$ and $-0.3460$.
>
> $$
> \begin{aligned}
> \theta_0 &= -1 + 0.5(0.1667) \\
>   &= -0.9167 \\[4pt]
> \theta_1 &= 1 + 0.5(0.3460) \\
>   &= 1.1730
> \end{aligned}
> $$
>
> (b) Before: for the first row $1 - h = 0.7311$, and $-\ln 0.7311 = 0.3133$. For the second, $-\ln 0.5 = 0.6931$. For the third, $-\ln 0.7311 = 0.3133$. Mean: 0.440.
>
> After: new $z$ values are $-0.9167$, 0.2563, 1.4293. New $h$ values are 0.2856, 0.5637, 0.8068. Losses: 0.3363, 0.5732, 0.2147. Mean: 0.375. It fell.
>
> (c) The probability is 0.807. The model gives this row an 81% chance of being class 1.
>
> (d) The penalty slope is $\frac{\lambda}{m}\theta_1 = \frac{3}{3} \times 1 = 1$. The slope for $\theta_1$ becomes $-0.3460 + 1 = 0.6540$.
>
> $$
> \begin{aligned}
> \theta_1 &= 1 - 0.5(0.6540) \\
>   &= 0.6730
> \end{aligned}
> $$
>
> $\theta_0$ is not penalised, so its new value is the same as in (a), $-0.9167$.

**The mistake that costs marks.** Using the old parameters for a question that says "after the iteration", or using $\log_{10}$ in the loss instead of $\ln$.

**Read again.** [The boundary and the cost of logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/), [Gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/), [Reading a logistic regression, and keeping its weights small](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/), [Is this review positive? Logistic regression on text](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/03-sentiment-analysis-with-logistic-regression/).

## Sitting 6: the data

### Data quality

Data quality was asked in 4 of 8 papers, two of the newest four, for 3 to 5 marks when the question asks for a table with at least five or six faults (3 papers) and 1 mark for filling one gap (December 2025). No code is asked.

**Know by heart.** Half of the marks are for the fault, half for the fix, so write them in pairs.

| Fault | Fix |
| --- | --- |
| Gap | mean, median or mode; or drop the row |
| Impossible or far value | check the source; correct, or treat as a gap |
| Mixed dates or units | one format, one unit |
| Two spellings of one category | map to one |
| Duplicate rows | keep one; if they differ, check the source |
| Two columns saying the same | drop one |

When filling a number: use the mean when no value is far from the rest, the median when one value is far from the rest. For a category: use the mode.

Noise is random error. An outlier is a value far from the rest, and it can be true, so look before removing it.

More words that may be needed: nominal (names with no order), ordinal (ordered categories), interval (no true zero, such as degrees Celsius), ratio (true zero). Outlier fences are $Q_1 - 1.5\,IQR$ and $Q_3 + 1.5\,IQR$. One-hot encoding gives a 0/1 column per category; coding them as 1, 2, 3 would invent an order. Equal-width bins have the same width, equal-depth bins the same count. A stratified sample keeps the share of each group.

**Practice question.** (a) Find six faults and a fix for each:

| ID | Joined | Team | Pay |
| --- | --- | --- | --- |
| 1 | 3 Jan | Sales | 52000 |
| 2 | 10/01 | Sales | 48000 |
| 3 | 14 Feb | SLS | 50 k |
| 4 | 1 Mar | HR | |
| 5 | 9 Mar | HR | -49000 |
| 1 | 3 Jan | Sales | 52000 |

(b) Fill the gap in 5, 8, (gap), 6, 41 and say why.

> **Answers.**
>
> (a) Six faults with their fixes:
>
> 1. Row 2 has another date format: write all dates in one format.
> 2. "SLS" and "Sales" are one team: map to Sales.
> 3. "50 k" is not written like the others: write 50000.
> 4. Pay of ID 4 is missing: fill with the median of the valid values, 50000, or ask the source.
> 5. Pay of $-49000$ is impossible: check the source, otherwise treat it as missing.
> 6. ID 1 is there twice: keep one.
>
> (b) The mean is 15. The median is 7. The value 41 pulls the mean above all the others, so fill with 7.

**The mistake that costs marks.** Naming the faults and giving no fix.

**Read again.** [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/), [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/), [Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/), [Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/), [Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/), [Finding outliers: the IQR and the 3 sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), [Sampling, and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/), [Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), [Multiple regression in Python: encoding, coefficients and which features to keep](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/), [From a notebook to a full pipeline: what the session did not reach](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/).

### Feature scaling

Feature scaling was asked in 3 of 8 papers, two of the newest four, for 2 to 4.5 marks. The kinds: z-scores of two columns by hand (December 2025, 3 marks); true or false reasons for scaling (2024-25 makeup); why scale before gradient descent (1).

**Know by heart.** The z-score is

$$
\frac{x - \mu}{\sigma}
$$

It gives the column a mean of 0 and a standard deviation of 1. Min-max scaling is

$$
\frac{x - \min}{\max - \min}
$$

which puts the values between 0 and 1. The December 2025 key divides by the number of rows in $\sigma$, not by one less. Say which convention you use.

Why scale: with features on one scale, gradient descent needs fewer steps, and one large column does not rule the distances. Scaling does not guarantee the global minimum, does not make $X^T X$ invertible, and there is no local minimum to escape in linear regression.

The mean, standard deviation, min and max come from the training rows and are used unchanged for new rows.

A decision tree on number columns needs no scaling, because only the order of the values counts.

**Practice question.** Training column: 4, 6, 8, 10, 12. (a) Z-scores. (b) Min-max values. (c) A new row has 14: its two scaled values. (d) True or false, with a reason: "Scaling makes gradient descent reach the global minimum."

> **Answers.**
>
> (a) Mean is 8. Squared distances from the mean: 16, 4, 0, 4, 16. Sum 40. Variance $40/5 = 8$, so $\sigma = 2.828$.
>
> Z-scores: $-1.414$, $-0.707$, 0, 0.707, 1.414.
>
> (b) Min is 4, max is 12, range is 8. Values: 0, 0.25, 0.5, 0.75, 1.
>
> (c) Z-score: $(14 - 8)/2.828 = 2.121$. Min-max: $(14 - 4)/8 = 1.25$, which is above 1. That is allowed for a new row.
>
> (d) False. Scaling only makes the steps fewer and more even. Reaching the lowest cost depends on a convex cost function and a suitable learning rate.

**The mistake that costs marks.** Computing the mean and $\sigma$ again with the new rows included.

**Read again.** [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/).

## Sitting 7: kinds of learning and validation

### Kinds of learning

This was asked in 4 of 8 papers, two of the newest four but not the newest two, for 2 to 5 marks. The kinds: name the kind for short cases, with a reason (2 papers); E, T and P for weather data, then a technique for rainfall in mm (2, the same question); a Go system that learned from human games, then from rewards (2, the same question: supervised, then reinforcement).

**Know by heart.** In supervised learning, every row has a label. If the label is a class, it is classification; if the label is a number, it is regression. In unsupervised learning, there are no labels, and the program looks for groups. In reinforcement learning, an agent acts and gets rewards. Semi-supervised learning uses a few labelled rows and many without a label.

E, T, P: a program learns if its performance P at task T gets better with experience E. T is what it must do, P is how the result is scored, E is the data it learns from.

Measures for classification: accuracy, precision, recall, F1. For regression: MSE, RMSE, MAE, $R^2$.

A few k-means words: a centre is the mean of its group. SSE is the sum of squared distances to the centre. The elbow in the curve of SSE against $k$ suggests the number of clusters. Batch learning trains on all data at once; online learning updates as rows arrive.

**Practice question.** (a) Name the kind of learning, with a reason: 1. Group shoppers by what they buy, no groups given. 2. Minutes until a parcel arrives, from past deliveries. 3. A robot arm that gets a point for each part it places. 4. X-ray pictures marked ill or healthy by doctors.

(b) A program marks support messages as urgent or not, from 20,000 old messages marked by staff. Give T, P, E and two measures.

> **Answers.**
>
> (a)
>
> 1. Unsupervised, clustering: there are no labels.
> 2. Supervised, regression: the label is a number (minutes).
> 3. Reinforcement: the feedback is a reward for an action.
> 4. Supervised, classification: the label is a class (ill or healthy).
>
> (b) T: decide whether a message is urgent. P: the share of new messages marked right, or recall of the urgent ones. E: the 20,000 marked messages. Two measures: recall and precision, which are better than accuracy if urgent messages are rare.

**The mistake that costs marks.** Writing "supervised" without saying classification or regression, or without the reason. Giving accuracy as a measure for a number.

**Read again.** [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/), [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/), [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), [Choosing a clustering, and the rest of unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/), [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/), [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/), [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/), [The workflow on one example, and the words of the textbook](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/).

### Training, validation and test sets

Validation was asked in 2 of 8 papers, one of the newest four, for 3 marks each time: leave-one-out by hand (2022-23); a stratified split and why the test set stays untouched (2024-25).

**Know by heart.** Training rows fit the model. Validation rows choose the settings (such as $\lambda$ or the degree). Test rows judge once at the end. Using test rows earlier leaks information and the score comes out too good.

A stratified split keeps the share of each class in every part. It is needed when one class is rare.

In k-fold cross-validation, the data is split into $k$ parts, each held back once, and the $k$ scores are averaged. Leave-one-out is $k$ equal to the number of rows.

Scaling and filling are learned from the training rows of each round only.

**Practice question.** Class A: $x$ = 1, 2, 6. Class B: $x$ = 8, 10, 12. Rule: the class with the nearer mean. (a) Boundary and training error.

(b) Leave-one-out error.

(c) 1,000 rows, 5% positive, split 60/20/20 percent, stratified: positives in each part?

(d) How many models does 5-fold cross-validation train for 4 values of $\lambda$?

> **Answers.**
>
> (a) Means are 3 and 10. The boundary is their midpoint, 6.5. No training row is on the wrong side, so the training error is 0.
>
> (b) Each row is left out in turn. The class mean changes when its row is removed.
>
> | Out | Boundary | Predicted |
> | --- | --- | --- |
> | 1 | 7 | A |
> | 2 | 6.75 | A |
> | 6 | 5.75 | B, wrong |
> | 8 | 7 | B |
> | 10 | 6.5 | B |
> | 12 | 6 | B |
>
> For example, without 6 the mean of A is 1.5, so the boundary is $(1.5 + 10)/2 = 5.75$, and 6 lies on the side of B. Error: $1/6 = 0.167$. The training error of 0 was too kind.
>
> (c) 50 positives total. In the 60% part: 30. In each 20% part: 10.
>
> (d) For each of the 4 values, 5 folds, so 20 models. Then one more on all training rows with the best $\lambda$: 21 in all.

**The mistake that costs marks.** Testing the left-out row on the old boundary. Its class mean changes when it is left out.

**Read again.** [A score you can trust: validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/), [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), [From a notebook to a full pipeline: what the session did not reach](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/).

## Sitting 8: the rest of decision trees

### Overfitting in trees

This was asked in 2 of 8 papers, one of the newest four: why judging a tree on its training rows is a mistake (2023-24, 2 marks); noise columns and outliers for three models (January 2026, 6 marks, shared with overfitting). Pruning and description length were not asked in the 8 papers.

**Know by heart.** A tree without limits gets its training rows right, noise included, unless equal rows have different classes. So the training score says nothing about new rows. Measure the error on held-back rows.

The January 2026 paper asked how three models handle noise columns and outliers:

| Model | Noise columns | Outliers |
| --- | --- | --- |
| Line | affected | strongly |
| Logistic | affected | less |
| Tree | strongly | locally |

The reasons: for noise columns, the line and logistic regression give them small wrong weights, while a tree in its small nodes picks one that looks good by chance. For outliers (labels correct): the square in the cost makes one far row pull the line hard; the sigmoid flattens far out, so logistic regression is affected less; a cut of a tree uses only the order of the values, so a far value moves it little, but an odd row can get a leaf of its own. The key calls the tree's outlier effect moderate to strong: give the reason with your answer.

Pre-pruning stops the tree early by a limit on depth, rows in a leaf, or gain. Post-pruning (reduced error pruning): grow the full tree, then from the bottom up replace a question by a leaf with the majority class of its training rows, if the error on held-back rows does not rise. On a tie this rule prunes, because the smaller tree is as good. The rule given in class prunes only when the error falls. Write down which one you use.

Minimum description length: bits of the tree plus bits of its errors, smallest total wins. A question costs $\log_2(\text{columns})$ bits, a leaf costs $\lceil \log_2(\text{classes}) \rceil$ bits, and an error costs $\log_2(\text{rows})$ bits.

**Practice question.** (a) Tree A without limits: 99% on training, 71% on test rows. Tree B, depth 4, at least 25 rows per leaf: 86% and 83%. Which overfits, which do you use, and why do the limits help?

(b) A node got 5 Yes and 2 No training rows. Its question "Night?" makes two pure leaves: Night says No, not Night says Yes. Five held-back rows reach it: Night with Yes, Yes, No; not Night with Yes, No. Should you prune?

(c) 32 rows, 8 columns, 2 classes. Tree 1: 2 questions, 3 leaves, 3 errors. Tree 2: 5 questions, 6 leaves, 1 error. Which has the shorter description?

> **Answers.**
>
> (a) A overfits: the gap is 28 points, against 3 for B. Use B. Every leaf rests on at least 25 rows, so no single row makes its own rule.
>
> (b) With the question: two of the Night rows are wrong and one of the not-Night rows is wrong, so 3 errors in 5. As a leaf it says Yes (5 against 2 in training): the two No rows are wrong, 2 errors in 5. The error falls, so prune.
>
> (c) A question costs $\log_2 8 = 3$ bits. A leaf costs 1 bit. An error costs $\log_2 32 = 5$ bits.
>
> Tree 1: $2(3) + 3(1) + 3(5) = 24$ bits.
>
> Tree 2: $5(3) + 6(1) + 1(5) = 26$ bits.
>
> Tree 1 is shorter.

**The mistake that costs marks.** Taking the class of the new leaf from the held-back rows. It comes from the training rows; the held-back rows only measure the error.

**Read again.** [Overfitting in decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/), [Pre-pruning and post-pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/), [Minimum description length](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/06-minimum-description-length/), [Using and judging a decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).

### Thresholds, gain ratio and gaps

This was asked in 1 of 8 papers (2024-25 makeup, 2 marks: the weakness of information gain and its fix). Thresholds on a number column and gaps in a tree were not asked.

**Know by heart.** For a number column: sort the values, cut halfway between neighbours where the class changes, and take the cut with the highest gain. The column can be asked again lower down with another cut.

Information gain favours columns with many values. An ID column gives pure groups of one row, so it gets the full parent entropy as gain, and teaches nothing. The fix (C4.5) is the gain ratio: gain divided by split information. Split information is the entropy of the group sizes. For $n$ groups of one row, that is $\log_2 n$. It weakens the pull and does not always remove it, so leave ID columns out by hand.

Gaps while growing a tree (C4.5): compute gain from the rows with a known value, then multiply by the share of known rows. While predicting: send the row down every branch with the branch's share of rows as weight, and add the weights by class. A simpler approach is to fill with the most common value first.

**Practice question.** (a) Six test scores: 10 No, 14 No, 20 Yes, 26 Yes, 30 Yes, 36 No. What is the best threshold?

(b) 20 rows. Column P has four values with 5 rows each, gain 0.5. Column Q has two values with 10 rows each, gain 0.4. Which wins by gain, which by gain ratio?

(c) 2 of 10 rows have no value in a column. The 8 known rows give a gain of 0.5. What is the gain by C4.5?

> **Answers.**
>
> (a) The class changes between 14 and 20, and between 30 and 36. The candidate cuts are 17 and 33. The parent has 3 Yes and 3 No: entropy 1.
>
> At 17: left is 2 No, entropy 0. Right is (3 Yes, 1 No), entropy 0.811. Weighted:
>
> $$
> \tfrac{4}{6} \times 0.811 = 0.541
> $$
>
> Gain: $1 - 0.541 = 0.459$.
>
> At 33: left is (3 Yes, 2 No), entropy 0.971. Right is 1 No, entropy 0. Weighted:
>
> $$
> \tfrac{5}{6} \times 0.971 = 0.809
> $$
>
> Gain: $1 - 0.809 = 0.191$. The best threshold is 17.
>
> (b) By gain: P wins (0.5 against 0.4). Split information of P: $\log_2 4 = 2$. Split information of Q: $\log_2 2 = 1$. Gain ratios: $0.5/2 = 0.25$ and $0.4/1 = 0.4$. By gain ratio: Q wins.
>
> (c) $0.8 \times 0.5 = 0.4$.

**The mistake that costs marks.** Using the class counts in the split information. It uses only the sizes of the groups.

**Read again.** [Splitting on many categories and on numbers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/), [Gain ratio: when a column has too many values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/), [Missing values in a decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/07-missing-values-in-a-decision-tree/).

### The Gini index and CART

This was not asked in the 8 papers.

**Know by heart.** The Gini index is $G = 1 - \sum_i p_i^2$. A pure group has Gini 0. Two equal classes give 0.5, the largest value for two classes. Low is good. The weighted Gini is each group's Gini times its share of the rows, added together. There is no logarithm.

CART uses the Gini index and two-way splits only. A column with $k$ values is put into two groups, $2^{k-1} - 1$ ways to try.

**Practice question.** A column has values A, B, C with counts (Yes, No): A is (3, 0), B is (2, 1), C is (1, 3). (a) Gini of the node. (b) Which two-way split does CART choose, and how far does Gini fall?

> **Answers.**
>
> (a) The node has 6 Yes and 4 No out of 10:
>
> $$
> G = 1 - 0.36 - 0.16 = 0.48
> $$
>
> (b) There are three two-way splits:
>
> | Split | Ginis | Weighted |
> | --- | --- | --- |
> | A, or B and C | 0, 0.490 | 0.343 |
> | B, or A and C | 0.444, 0.490 | 0.476 |
> | C, or A and B | 0.375, 0.278 | 0.317 |
>
> For the last row: C is (1, 3), so its Gini is $1 - 1/16 - 9/16 = 0.375$. A and B together are (5, 1), so their Gini is $1 - 25/36 - 1/36 = 0.278$. The weighted Gini is
>
> $$
> \begin{aligned}
> &0.4 \times 0.375 \\
> &+ 0.6 \times 0.278 = 0.317
> \end{aligned}
> $$
>
> That is the lowest, so CART chooses C against the rest. Gini falls by $0.48 - 0.317 = 0.163$.

**The mistake that costs marks.** Splitting three ways in a CART question, or using entropy there.

**Read again.** [The Gini index and CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/).

## Sitting 9: class centres, ROC and many classes

### Class centres and the best decision

This was asked in 2 of 8 papers, both older: class centres, the boundary halfway between them and the training error (2022-23, 5 marks); generative or discriminative when outliers must be found (2023-24, 2 marks).

**Know by heart.** The centre of a class is the mean of its points, column by column. The boundary goes through the midpoint of the two centres, at right angles to the line that joins them. With centres $a$ and $b$, the weight vector is $w = a - b$, and the boundary satisfies $w \cdot (x - \text{midpoint}) = 0$.

A generative model learns how each class looks: $p(x \mid C)$ and $P(C)$. It can make new rows and find outliers. A discriminative model learns $P(C \mid x)$ or the boundary directly (logistic regression is an example).

The best decision, when all mistakes cost the same: the class with the largest posterior, which is the largest $P(C)\,p(x \mid C)$.

**Practice question.** Class +: (1, 2), (3, 2), (2, 5). Class $-$: (6, 7), (8, 5), (7, 9). (a) The centres.

(b) The boundary.

(c) Class of (5, 4).

(d) Training error.

(e) $P(C_1) = 0.9$, $P(C_2) = 0.1$. For one $x$, $p(x \mid C_1) = 0.2$ and $p(x \mid C_2) = 0.9$. Which class?

(f) A bank wants to find applications unlike any seen before. Generative or discriminative?

> **Answers.**
>
> (a) Class + centre: (2, 3). Class $-$ centre: (7, 7).
>
> (b) $w = (2 - 7, 3 - 7) = (-5, -4)$. Midpoint: (4.5, 5). The boundary is
>
> $$
> 5x_1 + 4x_2 = 42.5
> $$
>
> Class + is the side below 42.5, since (2, 3) gives $10 + 12 = 22$.
>
> (c) $5(5) + 4(4) = 25 + 16 = 41$, which is below 42.5: class +.
>
> (d) The + points give 13, 23, 30. The $-$ points give 58, 60, 71. All are on the correct side: 0 errors.
>
> (e) Posteriors are proportional to: $0.9 \times 0.2 = 0.18$ for $C_1$ and $0.1 \times 0.9 = 0.09$ for $C_2$. Choose $C_1$, with posterior $0.18/0.27 = 0.667$, although the likelihood alone favours $C_2$.
>
> (f) Generative: it has a density $p(x)$, and a very low value marks an odd row.

**The mistake that costs marks.** Leaving out the prior $P(C)$ in the decision.

**Read again.** [Classification as a decision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/), [Generative and discriminative models](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/), [A line as a classifier, and why it fails](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/).

### The ROC curve

This was not asked in the 8 papers. It was said in class to practise an ROC table with a threshold to choose.

**Know by heart.** Each threshold gives one point on the ROC curve. Across the horizontal axis: false positive rate, $\frac{FP}{FP + TN}$. Up the vertical axis: true positive rate, which is recall. Sort the rows by score, highest first. A positive row moves the point up by $1/\text{positives}$, a negative row moves it right by $1/\text{negatives}$. Rows with the same score move together and give one point.

AUC is the area under the curve: the chance that a random positive scores above a random negative. A perfect model gives 1, a random coin gives 0.5. The area belongs to the whole curve, not to one threshold.

To choose a threshold from the curve: pick the point nearest to (0, 1), with distance $\sqrt{FPR^2 + (1 - TPR)^2}$, or the point with the smallest total cost.

**Practice question.** Scores and classes: 0.9 +, 0.8 +, 0.7 $-$, 0.6 +, 0.5 $-$, 0.4 +, 0.3 $-$, 0.2 $-$. (a) FPR and TPR at each threshold (score at or above it counts as positive). (b) AUC. (c) The threshold nearest to (0, 1).

> **Answers.**
>
> (a) There are 4 positives and 4 negatives, so each step is 0.25.
>
> | Threshold | FPR | TPR |
> | --- | --- | --- |
> | 0.9 | 0 | 0.25 |
> | 0.8 | 0 | 0.5 |
> | 0.7 | 0.25 | 0.5 |
> | 0.6 | 0.25 | 0.75 |
> | 0.5 | 0.5 | 0.75 |
> | 0.4 | 0.5 | 1 |
> | 0.3 | 0.75 | 1 |
> | 0.2 | 1 | 1 |
>
> (b) Using strips of width 0.25 with heights 0.5, 0.75, 1, 1:
>
> $$
> 0.25 \times 3.25 = 0.8125
> $$
>
> By counting pairs: of 16 pairs of one positive and one negative, 13 are in the right order. $13/16 = 0.8125$.
>
> (c) At threshold 0.6: distance is $\sqrt{0.25^2 + 0.25^2} = 0.354$. At thresholds 0.8 and 0.4 the distance is 0.5. So the best threshold is 0.6.

**The mistake that costs marks.** Giving rows with the same score a point each instead of one combined point.

**Read again.** [The ROC curve and the area under it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/).

### More than two classes

This was not asked in the 8 papers.

**Know by heart.** One-vs-all (one-vs-rest): train $K$ models, each one class against all others, and take the class with the largest output. One-vs-one: a model for every pair, $K(K-1)/2$ models, and the class with the most votes wins. Softmax: one model whose $K$ probabilities add to 1.

Macro average: the mean of the measure over the classes, so a weak rare class shows. Micro average: pool all counts together.

**Practice question.** Four classes A, B, C, D. (a) How many models for each scheme? (b) One-vs-all outputs 0.35, 0.62, 0.48, 0.20: the class? (c) One-vs-one winners: AB: A, AC: C, AD: A, BC: C, BD: B, CD: C. The class? (d) Recalls of three classes are 0.9, 0.8, 0.4: the macro average.

> **Answers.**
>
> (a) One-vs-all: 4 models. One-vs-one: $4 \times 3 / 2 = 6$ models.
>
> (b) B, because 0.62 is the largest. The outputs come from separate models, so they need not add to 1.
>
> (c) Votes: A gets 2, B gets 1, C gets 3, D gets 0. The class is C.
>
> (d) $(0.9 + 0.8 + 0.4)/3 = 0.7$. The 0.4 pulls it down.

**The mistake that costs marks.** Writing $K$ models for one-vs-one instead of $K(K-1)/2$.

**Read again.** [More than two classes: one-vs-all and one-vs-one](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/08-more-than-two-classes/).

## Sitting 10: the practice paper

Take the [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/08-machine-learning-practice-paper/): two hours, no notes, a calculator. Mark it step by step. Go back to the sections that went wrong.

## Sitting 11: nearest neighbours

### Nearest neighbours

The course handout puts this topic in session 7. The official list for the mid-sem ends at decision trees. None of the 8 past mid-sems asked it. End-sem papers often do. So: know how to classify one point by hand, and leave the rest for the end-sem.

**Know by heart.** Store the rows. For a new point, compute the distance to every stored row, take the $k$ nearest, and use their majority vote (for a number: their mean). The Euclidean distance is $\sqrt{\sum (a_j - b_j)^2}$. [Scale the features](#feature-scaling) first.

Small $k$: high variance. Large $k$: high bias. Choose $k$ on validation rows. An odd $k$ avoids a tied vote with two classes. A weighted vote counts each neighbour as $1/d^2$.

This is a lazy method: no training happens, and all the work is at prediction time. Locally weighted regression fits a new line for each query, with near rows given more weight by $e^{-d^2/(2\tau^2)}$; $\tau$ sets how far "near" reaches.

**Practice question.** Rows of class S: (2, 3), (1, 1), (4, 0). Rows of class L: (3, 5), (5, 4), (6, 8). Query point: (3, 3). (a) Class for $k$ = 1, 3, 5. (b) $k = 3$ with weights $1/d^2$.

> **Answers.**
>
> Squared distances from (3, 3):
>
> (2, 3) S: 1. (3, 5) L: 4. (5, 4) L: 5. (1, 1) S: 8. (4, 0) S: 10. (6, 8) L: 34.
>
> (a) $k = 1$: nearest is (2, 3) S. Class S.
>
> $k = 3$: the three nearest are S, L, L. Class L.
>
> $k = 5$: S appears three times, L twice. Class S.
>
> (b) With $k = 3$, the total weight for S is $1/1 = 1$. For L it is $1/4 + 1/5 = 0.45$. Class S, because the nearest row is much closer.

**The mistake that costs marks.** Forgetting to scale, so that the column with large numbers decides alone.

**Read again.** [Nearest neighbours and locally weighted regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/08-nearest-neighbours-and-locally-weighted-regression/), [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).
