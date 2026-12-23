---
title: "Machine Learning: practice paper for the mid-sem"
date: 2026-12-23
description: "A 30-mark practice exam with worked answers, covering logistic regression, bias-variance, decision trees, classification metrics, log odds and regression trees."
---

This is a practice paper: 30 marks, six questions, two hours, closed book. You may use a calculator but no code. The shape follows the newest past papers (December 2025 had five questions of 3 to 10 marks, January 2026 had six of 2 to 8), with fresh questions and numbers.

The facts behind every question are on [Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/).

**How to use it.** Allow about four minutes per mark and work entirely on paper with the answers closed. Then open the answers and mark each step. The marks beside the steps follow the way official keys split them, so treat them as a guide. Convention: $\log$ means base 2 for entropy, natural log for logistic regression. Write the formula first, substitute the numbers, then give the result. Round only at the end.

Two spare questions sit after the main six. They are for a second sitting, because six questions cannot hold every topic. Spare A replaces question 1: it is a gradient step for a line with a ridge penalty, a kind of question asked in January 2026. Spare B replaces question 4: it covers the ROC curve and the Gini index, which none of the 8 past papers asked.

## The paper

### Question 1 (8 marks)

A shop predicts whether a visitor buys (1) or not (0) with logistic regression. The data are:

| Earlier orders | Minutes on site | Bought |
| --- | --- | --- |
| 2 | 10 | 0 |
| 4 | 20 | 1 |
| (missing) | 30 | 1 |
| 6 | 40 | 1 |

**(a)** Fill the missing value and justify your choice. **[1]**

**(b)** Replace both columns by their z-scores. Give the formula, the mean and the standard deviation of each. **[2]**

**(c)** With the z-scores as $x_1$ (orders) and $x_2$ (minutes), do one step of batch gradient descent from $\theta = (0.1, 0.5, 0.5)$ with learning rate 0.2. Use the mean over the rows. **[4]**

**(d)** What probability of buying does the updated model give the third visitor, and what does it mean? **[1]**

### Question 2 (3 marks)

A team predicts the energy use of a house with polynomial regression. RMSE on the training set and on a held-out validation set:

| Model | Training | Validation |
| --- | --- | --- |
| Degree 1 | 5.9 | 6.1 |
| Degree 3 | 2.8 | 3.1 |
| Degree 9 | 1.2 | 6.8 |

**(a)** Name the state of degree 1 and of degree 9 in terms of bias and variance, using the numbers. **[1]**

**(b)** A manager says: "Degree 9 has the lowest training error, so use it." Answer. **[1]**

**(c)** Give two changes that could make the degree 9 model do better on new houses, each with the reason. **[1]**

### Question 3 (8 marks)

The state of nine servers:

| Load | Cache | State |
| --- | --- | --- |
| Low | On | OK |
| Low | Off | OK |
| Low | On | OK |
| Mid | On | OK |
| Mid | Off | Slow |
| Mid | Off | Slow |
| High | On | Slow |
| High | Off | Down |
| High | Off | Down |

**(a)** Find the entropy of State. **[1]**

**(b)** Find the information gain of Load and of Cache, and choose the root. **[4]**

**(c)** Is the Mid branch pure? Grow it one question further and give the leaves. **[2]**

**(d)** A new server has high load, and its cache setting is not known. Classify it by majority in its branch. **[1]**

### Question 4 (5 marks)

Two models give the probability that a machine needs repair (+). Threshold 0.5: at or above it counts as +.

| True | Model 1 | Model 2 |
| --- | --- | --- |
| + | 0.81 | 0.66 |
| + | 0.72 | 0.35 |
| - | 0.58 | 0.30 |
| + | 0.64 | 0.20 |
| - | 0.22 | 0.55 |
| + | 0.38 | 0.71 |
| - | 0.45 | 0.12 |
| - | 0.15 | 0.41 |
| - | 0.61 | 0.09 |
| + | 0.55 | 0.48 |

**(a)** Give TP, FN, FP and TN for each model. **[1.5]**

**(b)** Find precision, recall and F1 of each. **[2]**

**(c)** A missed repair costs 300, a needless visit costs 50. Which model costs less on these machines? Which way would you move the threshold of model 2, and why? **[1.5]**

### Question 5 (2 marks)

A company selects candidates with $z = -4 + 0.04\,s + 1.5\,n$, where $s$ is a test score (0 to 100) and $n$ the number of internships, and

$$
P(\text{selected})
= \frac{1}{1 + e^{-z}}
$$

Someone says: "The weight of $n$ is large and positive, so anyone with an internship is selected." Is this right? Use the log odds, and check it with a candidate who has $s = 60$ and $n = 1$.

### Question 6 (4 marks)

The price of a used car is modelled in two ways: a linear regression, and a regression tree grown without limits (a tree whose leaves give a number). For each model say whether it is strongly or less affected, with a short reason, when

**(a)** ten columns of random numbers are added to the training table. **[2]**

**(b)** a few cars with a mileage 20 times the usual are added, with correct prices. **[2]**

## Two spare questions

### Spare question A (8 marks), in place of question 1

Data: $(0, 1)$, $(1, 2)$, $(2, 5)$, $(3, 8)$. The model is $h = \theta_0 + \theta_1 x$, and the cost is

$$
\begin{aligned}
J &= \frac{1}{2m}\sum(h - y)^2 \\
  &\quad + \frac{\lambda}{2m}\,\theta_1^2
\end{aligned}
$$

with $m = 4$ and $\lambda = 2$. Start at $\theta_0 = 1$, $\theta_1 = 1$, learning rate 0.1.

**(a)** Write the two update rules for this cost. **[3]**

**(b)** Do one batch step. **[3]**

**(c)** Find the cost before and after. Did it fall? **[2]**

### Spare question B (5 marks), in place of question 4

**(a)** Seven rows sorted by score: 0.95 +, 0.85 -, 0.75 +, 0.65 +, 0.45 -, 0.35 -, 0.25 -. Give the false positive rate and the true positive rate at each threshold (at or above counts as +), and the threshold nearest to the point $(0, 1)$. **[3]**

**(b)** A node holds 7 Yes and 5 No. A CART question splits it into (6, 1) and (1, 4). Find the Gini index before, the weighted Gini after, and how far it falls. **[2]**

## Answers

### Answer 1

> **Answers.**
>
> **(a)** The known values in the orders column are 2, 4, 6. The mean is 4 and the median is 4. This is a number column with no far-off values, so either one works. Fill the missing value with 4. **[1]**
>
> **(b)** The z-score formula is $z = (x - \mu) / \sigma$. **[0.5]**
>
> **Orders** (values 2, 4, 4, 6): the mean is $\mu = 4$. The squared distances from the mean are 4, 0, 0, 4, so the variance is $8 / 4 = 2$ and $\sigma = 1.414$. The z-scores are:
>
> $$
> \begin{aligned}
> &{-1.414},\; 0,\; 0,\; 1.414
> \end{aligned}
> $$
>
> **[0.75]**
>
> **Minutes** (values 10, 20, 30, 40): the mean is 25. The squared distances are 225, 25, 25, 225, so the variance is $500 / 4 = 125$ and $\sigma = 11.18$. The z-scores are:
>
> $$
> \begin{aligned}
> &{-1.342},\; {-0.447}, \\
> &\;\; 0.447,\; 1.342
> \end{aligned}
> $$
>
> **[0.75]**
>
> Both variances are divided by the number of rows, as in the December 2025 key (population standard deviation). Dividing by one less (sample standard deviation) gives other values, so state which you use.
>
> **(c)** The parameter vector is $\theta = (\theta_0, \theta_1, \theta_2)$ where $\theta_0$ is the intercept. For each row, compute $z = \theta_0 + \theta_1 x_1 + \theta_2 x_2$, then $h = 1/(1 + e^{-z})$, then the error $h - y$.
>
> | Row | z, h | Error h - y |
> | --- | --- | --- |
> | 1 | -1.278, 0.2179 | 0.2179 |
> | 2 | -0.124, 0.4691 | -0.5309 |
> | 3 | 0.324, 0.5802 | -0.4198 |
> | 4 | 1.478, 0.8143 | -0.1857 |
>
> **[1 for z and h]** **[1 for the errors]**
>
> For example, row 1:
>
> $$
> \begin{aligned}
> z &= 0.1 + 0.5(-1.414) \\
>   &\quad + 0.5(-1.342) \\
>   &= -1.278
> \end{aligned}
> $$
>
> Now find the gradient of the cost with respect to each parameter. For the intercept, sum the errors. For $\theta_1$, sum the products of error and $x_1$. For $\theta_2$, sum the products of error and $x_2$.
>
> Sum of errors: $-0.9185$.
>
> Error times $x_1$:
>
> $$
> \begin{aligned}
> &0.2179 \times (-1.414) \\
> &+ (-0.1857) \times 1.414 \\
> &= -0.5708
> \end{aligned}
> $$
>
> (The two middle rows have $x_1 = 0$, so they contribute nothing.)
>
> Error times $x_2$:
>
> $$
> \begin{aligned}
> &{-0.2924} + 0.2373 \\
> &- 0.1877 - 0.2492 \\
> &= -0.4920
> \end{aligned}
> $$
>
> (Unrounded: $-0.4919$.)
>
> Divide each sum by 4 (the number of rows) to get the slopes: $-0.2296$, $-0.1427$, $-0.1230$. **[1 for the slopes]**
>
> Update each parameter by subtracting the learning rate times its slope. Because the slopes are negative, all three parameters increase:
>
> $$
> \begin{aligned}
> \theta_0 &= 0.1 + 0.2 \times 0.2296 \\
>          &= 0.1459 \\
> \theta_1 &= 0.5 + 0.0285 \\
>          &= 0.5285 \\
> \theta_2 &= 0.5 + 0.0246 \\
>          &= 0.5246
> \end{aligned}
> $$
>
> **[1 for the update]**
>
> **(d)** The third visitor has $x_1 = 0$ and $x_2 = 0.447$:
>
> $$
> \begin{aligned}
> z &= 0.1459 + 0 \\
>   &\quad + 0.5246 \times 0.447 \\
>   &= 0.380
> \end{aligned}
> $$
>
> So $h = 0.594$. **[0.5]** The model gives a 59% chance of buying, which is class 1 at the 0.5 threshold. Before the step it was 0.580, so the update moved the probability slightly toward the true label of 1. **[0.5]**

### Answer 2

> **Answers.**
>
> **(a)** Degree 1: both errors are high and close together (5.9 vs 6.1, a gap of only 0.2). This means high bias and low variance: the model underfits because a straight line cannot capture the pattern. **[0.5]**
>
> Degree 9: the training error is low (1.2) but the validation error is much higher (6.8), a gap of 5.6. This means low bias and high variance: the model overfits because it has followed the noise in the training rows. **[0.5]**
>
> **(b)** No. Degree 9 has the lowest training error because it follows the noise of its training rows, but on new rows it is the worst of the three models. The right choice is to pick the model with the lowest validation error: degree 3, with 3.1. **[1]**
>
> **(c)** Any two of the following (0.5 each):
>
> - **Ridge or lasso:** forces the coefficients to stay small, which makes the curve smoother and reduces overfitting.
> - **More training rows of the same kind:** with more data the noise averages out and the model cannot memorise individual points so easily.
> - **Early stopping:** stop training when the validation error starts to rise, so the model does not reach the point of overfitting.
>
> Cross-validation can find the problem and help choose the right setting, but it is not a cure by itself.

### Answer 3

> **Answers.**
>
> **(a)** The State column has 4 OK, 3 Slow, 2 Down out of 9. Entropy measures how mixed a set is. It uses one term per class: $-(p \log_2 p)$.
>
> $$
> \begin{aligned}
> H &= -\tfrac{4}{9}\log_2 \tfrac{4}{9}
>    - \tfrac{3}{9}\log_2 \tfrac{3}{9} \\
>   &\quad - \tfrac{2}{9}\log_2 \tfrac{2}{9} \\
>   &= 0.520 + 0.528 + 0.482 \\
>   &= 1.530 \text{ bits}
> \end{aligned}
> $$
>
> A value above 1 is possible here because there are three classes; the maximum for three classes is $\log_2 3 = 1.585$. **[1]**
>
> **(b)** First, find the entropy of each subset created by splitting on a feature.
>
> | Value | OK, Slow, Down | Entropy |
> | --- | --- | --- |
> | Low | 3, 0, 0 | 0 |
> | Mid | 1, 2, 0 | 0.918 |
> | High | 0, 1, 2 | 0.918 |
> | On | 3, 1, 0 | 0.811 |
> | Off | 1, 2, 2 | 1.522 |
>
> **Information gain of Load:** the weighted average entropy of the three Load groups is
>
> $$
> \begin{aligned}
> &\tfrac{3}{9} \times 0
>  + \tfrac{3}{9} \times 0.918 \\
> &+ \tfrac{3}{9} \times 0.918
>  = 0.612
> \end{aligned}
> $$
>
> Gain $= 1.530 - 0.612 = 0.918$. **[1.5]**
>
> **Information gain of Cache:** the weighted average entropy of the two Cache groups is
>
> $$
> \begin{aligned}
> &\tfrac{4}{9} \times 0.811
>  + \tfrac{5}{9} \times 1.522 \\
> &= 1.206
> \end{aligned}
> $$
>
> Gain $= 1.530 - 1.206 = 0.324$. **[2]**
>
> Load has the higher gain, so it becomes the root. **[0.5]**
>
> **(c)** The Mid branch has 1 OK and 2 Slow, so it is not pure (entropy 0.918). **[0.5]**
>
> Only these three rows are considered from here, and Cache is the only feature left. **[0.5]** Splitting on Cache: On gives OK (pure), Off gives Slow (pure). The gain is 0.918, and both leaves are decided. **[1]**
>
> **(d)** The High branch holds 1 Slow and 2 Down. The majority class is Down. **[1]**

### Answer 4

> **Answers.**
>
> **(a)** There are 5 positives and 5 negatives.
>
> **Model 1:** at threshold 0.5, the predictions for the ten rows are +, +, +, +, -, -, -, -, +, +. Comparing with the true labels: TP = 4 (the positives predicted as +), FN = 1 (the positive at 0.38), FP = 2 (the negatives at 0.58 and 0.61), TN = 3.
>
> **Model 2:** predictions are +, -, -, -, +, +, -, -, -, -. So TP = 2 (the positives at 0.66 and 0.71), FN = 3, FP = 1 (the negative at 0.55), TN = 4. **[1.5]**
>
> **(b)** Precision is $\text{TP}/(\text{TP} + \text{FP})$, recall is $\text{TP}/(\text{TP} + \text{FN})$, and $F_1$ is their harmonic mean.
>
> **Model 1:**
>
> $$
> \begin{aligned}
> \text{Prec} &= 4/6 = 0.667 \\
> \text{Rec}  &= 4/5 = 0.800
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> F_1 &= \frac{2 \times 0.667 \times 0.800}
>              {1.467} \\
>     &= 0.727
> \end{aligned}
> $$
>
> **[1]**
>
> **Model 2:**
>
> $$
> \begin{aligned}
> \text{Prec} &= 2/3 = 0.667 \\
> \text{Rec}  &= 2/5 = 0.400 \\
> F_1 &= 0.500
> \end{aligned}
> $$
>
> **[1]**
>
> Both models have the same precision, but model 1 finds twice as many of the actual positives.
>
> **(c)** Each missed repair (FN) costs 300, each needless visit (FP) costs 50.
>
> $$
> \begin{aligned}
> \text{Model 1} &= 1 \times 300
>   + 2 \times 50 \\
>   &= 400 \\
> \text{Model 2} &= 3 \times 300
>   + 1 \times 50 \\
>   &= 950
> \end{aligned}
> $$
>
> Model 1 costs less. **[1]**
>
> To improve model 2, lower its threshold. That way more machines are called +, fewer repairs are missed, and a miss costs six times as much as a needless visit, so trading a few extra visits for fewer misses is worthwhile. **[0.5]**

### Answer 5

> **Answers.**
>
> Not right. The coefficient 1.5 means that one additional internship adds 1.5 to the log odds, which multiplies the odds by $e^{1.5} \approx 4.48$. That is a large boost, but it does not by itself fix the outcome: the whole sum $z$ decides the class. **[1]**
>
> Check with $s = 60$ and $n = 1$:
>
> $$
> \begin{aligned}
> z &= -4 + 0.04(60) + 1.5(1) \\
>   &= -4 + 2.4 + 1.5 \\
>   &= -0.1
> \end{aligned}
> $$
>
> $$
> P = \frac{1}{1 + e^{0.1}} = 0.475
> $$
>
> This is below 0.5, so the candidate is not selected at the 0.5 threshold, despite having an internship. **[1]**

### Answer 6

> **Answers.**
>
> **(a)** (0.5 for the effect, 0.5 for the reason, per model)
>
> **Linear regression:** affected. The model assigns small but nonzero weights to the random columns in order to fit coincidental patterns. This reduces the training error slightly but increases the error on new rows.
>
> **Regression tree without limits:** strongly affected. Deep nodes hold few rows, and among many columns some random column will look useful by chance. Everything below that split depends on a meaningless choice, so the tree overfits more severely than the linear model does.
>
> **(b)** (0.5 for the effect, 0.5 for the reason, per model)
>
> **Linear regression:** strongly affected. The cost function squares the errors, and rows that sit far out in $x$ exert a strong pull on the fitted slope. A mileage 20 times the usual produces a large lever arm.
>
> **Regression tree:** less affected, and only locally. A tree split uses only the order of the values, not their magnitude, so a mileage 20 times larger lands on the same side of the split as before. Without depth limits, such extreme rows may end up in leaves of their own, but they do not distort the rest of the tree. The January 2026 key called a tree moderately to strongly affected by outliers, so write your reason next to the effect.

### Answer A

> **Answers.**
>
> **(a)** The cost has two terms: the usual mean squared error and a ridge penalty on $\theta_1$ only. The factor $1/2$ in front is a convenience that cancels the 2 from squaring when you take the derivative.
>
> The partial derivative with respect to $\theta_0$ is:
>
> $$
> \frac{\partial J}{\partial \theta_0}
> = \frac{1}{m}\sum(h - y)
> $$
>
> **[1]** The penalty term does not involve $\theta_0$, so it contributes nothing.
>
> The partial derivative with respect to $\theta_1$ is:
>
> $$
> \begin{aligned}
> \frac{\partial J}{\partial \theta_1}
> &= \frac{1}{m}\sum(h - y)\,x \\
> &\quad + \frac{\lambda}{m}\,\theta_1
> \end{aligned}
> $$
>
> **[1]**
>
> The update rule for both parameters is $\theta_j := \theta_j - 0.1 \times \text{slope}$, where both parameters are updated from their old values. **[1]**
>
> **(b)** Predictions from $h = 1 + 1 \cdot x$ at each point: $h = 1, 2, 3, 4$. The true values are $1, 2, 5, 8$, so the errors $h - y$ are $0, 0, -2, -4$. **[1]**
>
> Sum of errors: $-6$. Sum of error times $x$: the first two are 0, and $-4 - 12 = -16$.
>
> Slopes:
>
> $$
> \begin{aligned}
> \frac{\partial J}{\partial \theta_0}
>   &= -6/4 = -1.5 \\
> \frac{\partial J}{\partial \theta_1}
>   &= -16/4
>     + \tfrac{2}{4}(1) \\
>   &= -4 + 0.5 = -3.5
> \end{aligned}
> $$
>
> **[1]**
>
> New parameters:
>
> $$
> \begin{aligned}
> \theta_0 &= 1 - 0.1(-1.5) = 1.15 \\
> \theta_1 &= 1 - 0.1(-3.5) = 1.35
> \end{aligned}
> $$
>
> **[1]**
>
> **(c)** Cost before the step (using the old errors $0, 0, -2, -4$):
>
> $$
> \begin{aligned}
> J &= \frac{0 + 0 + 4 + 16}{8}
>    + \frac{2}{8}(1)^2 \\
>   &= 2.5 + 0.25 = 2.75
> \end{aligned}
> $$
>
> **[1]**
>
> Cost after the step: the new model is $h = 1.15 + 1.35x$, giving $h = 1.15, 2.50, 3.85, 5.20$. Errors: $0.15, 0.50, -1.15, -2.80$. Squared errors: $0.0225, 0.25, 1.3225, 7.84$, sum $9.435$.
>
> $$
> \begin{aligned}
> J &= \frac{9.435}{8}
>    + \frac{2}{8}(1.35)^2 \\
>   &= 1.179 + 0.456 \\
>   &= 1.635
> \end{aligned}
> $$
>
> The cost fell from 2.75 to 1.635: the step improved the model. **[1]**

### Answer B

> **Answers.**
>
> **(a)** There are 3 positives and 4 negatives. Each positive that crosses the threshold raises the true positive rate (TPR) by $1/3$; each negative raises the false positive rate (FPR) by $1/4$. Walk from the highest score down:
>
> | Threshold | FPR | TPR |
> | --- | --- | --- |
> | 0.95 | 0 | 0.33 |
> | 0.85 | 0.25 | 0.33 |
> | 0.75 | 0.25 | 0.67 |
> | 0.65 | 0.25 | 1 |
> | 0.45 | 0.5 | 1 |
> | 0.35 | 0.75 | 1 |
> | 0.25 | 1 | 1 |
>
> **[2]**
>
> The ideal point is $(0, 1)$: no false positives and all true positives found. At threshold 0.65 the point is $(0.25, 1)$, so the distance is 0.25. The next candidate is 0.75, at $(0.25, 0.67)$:
>
> $$
> \begin{aligned}
> d &= \sqrt{0.25^2 + 0.333^2} \\
>   &= 0.417
> \end{aligned}
> $$
>
> So the threshold nearest to $(0, 1)$ is 0.65. **[1]**
>
> **(b)** The Gini index before the split, with 7 Yes and 5 No out of 12:
>
> $$
> \begin{aligned}
> G &= 1 - (7/12)^2 - (5/12)^2 \\
>   &= 0.486
> \end{aligned}
> $$
>
> **[0.5]**
>
> After the split, the two groups are (6 Yes, 1 No) with 7 items and (1 Yes, 4 No) with 5 items:
>
> $$
> \begin{aligned}
> G_L &= 1 - \tfrac{36}{49}
>          - \tfrac{1}{49}
>       = 0.245 \\
> G_R &= 1 - \tfrac{1}{25}
>          - \tfrac{16}{25}
>       = 0.320
> \end{aligned}
> $$
>
> **[0.5]**
>
> The weighted Gini after the split is:
>
> $$
> \begin{aligned}
> &\tfrac{7}{12} \times 0.245
>  + \tfrac{5}{12} \times 0.320 \\
> &= 0.276
> \end{aligned}
> $$
>
> **[0.5]**
>
> The Gini index falls by $0.486 - 0.276 = 0.210$. **[0.5]**
