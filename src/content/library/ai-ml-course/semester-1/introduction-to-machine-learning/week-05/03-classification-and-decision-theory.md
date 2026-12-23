---
title: "Classification as a decision"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A model gives a probability for each class, but a class still has to be chosen. How to make that choice, and why some mistakes are unavoidable."
---

Many models that classify do two things. First they work out how probable each class is. Then they pick a class. Those two steps can be set up separately, and the second one has its own effect on how many mistakes are made. This post is about the second step: once you have the probabilities, how do you turn them into a label, and what does "best" mean here?

The next post of this week covers the two ways to get the probability itself (generative and discriminative models).

## The target is a class

In [regression, the model predicts a number on a scale. In classification, it predicts a label from a fixed list](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). Both are supervised: the right answer is known for every training row.

When there are two labels, it is called **binary classification**: $y \in \{0, 1\}$. When there are more than two, it is **multi-class classification**.

Here is a running example that will come back in later posts. Six candidates have been interviewed. Each has two features: $x_1$ is their CGPA, and $x_2$ is their IQ, scaled to about the same size as the CGPA. The label $y$ is 1 if a job was offered, 0 if not.

| Row | CGPA $x_1$ | IQ $x_2$ | Job $y$ |
| --- | --- | --- | --- |
| 1 | 5.5 | 6.7 | 1 |
| 2 | 5 | 7 | 0 |
| 3 | 8 | 6 | 1 |
| 4 | 9 | 7 | 1 |
| 5 | 6 | 8 | 0 |
| 6 | 7.5 | 7.3 | 0 |

The raw IQ scores of the six candidates are 100, 105, 90, 105, 120 and 110. The raw range runs from 90 to 120, and it has been brought onto 6 to 8 with [min-max scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). The standard formula $(x - x_{\min})/(x_{\max} - x_{\min})$ maps every value between the minimum and the maximum to the range 0 to 1. To land on 6 to 8 instead, multiply by the new width 2 and add the new start 6:

$$
6 + 2\,\frac{\text{IQ} - 90}{30}
$$

For a raw IQ of 100: $(100 - 90)/30 = 10/30 = 0.333$, then $6 + 2 \times 0.333 = 6.67$, written as 6.7 in the table. For a raw IQ of 110: $(110 - 90)/30 = 0.667$, then $6 + 2 \times 0.667 = 7.33$, written as 7.3.

Why scale at all? When columns sit on very different scales, gradient descent usually needs more steps to converge.

A [third kind of target](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/) is a probability between 0 and 1. Many classifiers produce a probability first and then a class. For example, suppose a model says the probability of class A is 0.3 and the probability of class B is 0.7. The two add to 1. The point goes to B, the larger one. The two probabilities themselves are a soft answer, like the soft assignments in [soft clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). Picking B is the hard answer.

## Two stages

Classification happens in two stages.

The **inference stage** (also called learning, or induction) uses the training rows to learn how probable each class is. What it learns is either the joint probability $p(x, C_k)$ or the posterior $P(C_k \mid x)$. Here $C_k$ stands for class number $k$: $C_1$ is job ($y = 1$) and $C_2$ is no job ($y = 0$). The joint $p(x, C_k)$ says how common this $x$ and this class are together. The posterior $P(C_k \mid x)$ is the probability of the class, given this $x$.

The **decision stage** (also called deduction) applies the trained model to a candidate and turns the probability into a label. **Decision theory** is about how to make that choice well, once the probabilities are known.

Between the two stages, the model is checked. The rows were [split into training and test parts before training. If the training and test errors are both acceptable, with no sign of overfitting or underfitting, the model is frozen and its parameters no longer change](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). New rows get the same pre-processing as the training rows. In this example that means using the same 90 and 120 from the training data in the IQ formula, not new extremes.

Suppose three candidates are waiting for a label, with features $(x_1, x_2)$: (3, 4), (7, 6) and (5.5, 8).

Here are the trained model's probabilities for the six original rows, and the label that comes from cutting at 0.5 ("assign 1 when the probability is 0.5 or more"):

| Row | $P(\text{job} \mid x)$ | Label | True $y$ |
| --- | --- | --- | --- |
| 1 | 0.80 | 1 | 1 |
| 2 | 0.40 | 0 | 0 |
| 3 | 0.75 | 1 | 1 |
| 4 | 0.95 | 1 | 1 |
| 5 | 0.35 | 0 | 0 |
| 6 | 0.40 | 0 | 0 |

The probabilities are given here. How a model finds them is the subject of later posts.

Take row 2 as an example. Its features are the vector $x = (5, 7)$. The model gives $P(\text{job} \mid x) = 0.4$, so $P(\text{no job} \mid x) = 0.6$. The larger one is "no job", so the label is 0. At a cut of 0.5, all six labels match the true $y$.

```figure
stages
Top: six training rows go into a model. Bottom: candidate (5, 7) goes into the same model, giving probability 0.4, cut at 0.5, label 0.
```

### What if the cut changes?

Before reading on, try this: using the same probabilities, move the cut to 0.78. Which rows get label 1?

Only the probabilities 0.80 and 0.95 reach 0.78, so rows 1 and 4 get label 1. Rows 2, 3, 5 and 6 get label 0. But row 3 has a probability of 0.75, which is below 0.78, and its true label is 1. That is now a mistake: 5 out of 6 are right instead of 6 out of 6.

Notice that the model did not change. Only the decision changed. This is exactly why the two stages can be set separately. A high cut can still be the right choice when a wrong offer costs much more than a missed candidate.

## A rule cuts the line into regions

To see what a decision rule does geometrically, start with one feature only: CGPA. The rule is simple: predict "job" if CGPA is greater than 7, otherwise predict "no job".

A **decision region** $R_k$ is the set of all $x$ values that get assigned to class $C_k$. Here $R_1$ is everything above 7 (job) and $R_2$ is 7 and below (no job). The **[decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)** is the edge between regions. With one feature and one cut, the boundary is a single point: 7.

A **mistake** (or misclassification) happens when an $x$ whose true class is one class falls in the region of another.

Apply the rule to the six rows. CGPA values 5, 5.5 and 6 are at or below 7: no job. CGPA values 7.5, 8 and 9 are above 7: job. That gets four right and two wrong. The wrong ones are row 1 (CGPA 5.5, actually had a job) and row 6 (CGPA 7.5, actually had no job).

Before looking at the figure, think about this: can you find another single cut on the CGPA axis that gets all six right?

```figure
cutline
Two copies of the CGPA axis with six candidates. Triangles are job, squares are no job, outlines mark wrong labels. The tinted side is called job. Cut at 7: two wrong. Cut at 7.75: one wrong.
```

The answer is no. Row 1 (CGPA 5.5, job) sits below row 5 (CGPA 6, no job) and row 6 (CGPA 7.5, no job). Any cut that calls 5.5 a job also calls 6 and 7.5 a job, which makes those two wrong. The best a single cut can do is one mistake: any cut from 7.5 up to just below 8 leaves only row 1 wrong.

For the three new candidates, the rule says: CGPA 3 is not above 7, CGPA 7 is not above 7, and CGPA 5.5 is not above 7. All three are "no job".

With two features, the table's probabilities and a cut at 0.5 got all six right. The second feature helped.

## Two overlapping curves

Six rows are few. Imagine a very large number of candidates instead. Count how many have each CGPA, separately for the two classes. You would see two humps.

For the rest of this post, the curves are made up for easy numbers, not fitted to the six rows. They are a separate example from the table of probabilities above too, so the two will not give the same numbers. The "no job" class follows a bell curve centred at 6 and the "job" class follows a bell curve centred at 8, both with standard deviation 1. Half the candidates are in each class. The bell curve is the [normal distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

The curve drawn for class $k$ shows the joint probability $p(x, C_k)$, which by the [multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) is:

$$
p(x, C_k) = p(x \mid C_k)\,P(C_k)
$$

Here $p(x \mid C_k)$ is how CGPA is spread inside class $k$, a density curve with area 1. $P(C_k)$ is the share of that class, 0.5 for both. So each drawn curve has area 0.5, and the two together have area 1.

One thing to be careful about: the height of a curve at a single point $x$ is not a probability. An area under it is. That area gives the share of all candidates who are in that class and have a CGPA in that stretch. In this post, a small $p$ is used for heights (densities) and a capital $P$ for probabilities. The one exception is $p(\text{mistake})$ below, which is a probability but is usually written with a small $p$.

Because the curves overlap, some candidates with CGPA below 7 do have a job, and some with CGPA above 7 do not. That overlap is the source of mistakes.

## The probability of a mistake

Place the cut at 7. Two kinds of mistake can happen:

- **Job missed:** a candidate who truly has a job lies in $R_2$ and is called "no job".
- **Wrongly offered:** a candidate who truly has no job lies in $R_1$ and is called "job".

The total probability of a mistake is the sum of two integrals (areas under a curve):

$$
\begin{aligned}
p(\text{mistake})
&= \int_{R_1} p(x, C_2)\,dx \\
&\quad + \int_{R_2} p(x, C_1)\,dx
\end{aligned}
$$

The notation $\int_{R_1}$ means "only the part of the area that lies above region $R_1$." The first term takes the no-job curve over the job region: those are the wrongly offered. The second term takes the job curve over the no-job region: those are the jobs missed.

```figure
twocurves
Both bell curves with the cut at 7. The tail of the job curve to the left of 7, area 0.079, is jobs missed. The tail of the no-job curve to the right of 7, area 0.079, is wrongly offered.
```

The two shaded areas are 0.0793 each. Their sum, added before rounding, is $0.1587$. In 1,000 candidates that is about 159 mistakes, roughly 79 of each kind. This share of rows that are wrong is also called the **misclassification rate**.

A question worth asking: do those integrals leave out part of each curve? Yes, on purpose. The job curve over $R_1$ and the no-job curve over $R_2$ account for the candidates classified correctly. Their total is $1 - 0.1587 = 0.8413$.

## The best boundary is where the curves cross

What happens when the cut moves? Before looking at the numbers, try to predict: if the cut moves from 7 to 8, one kind of mistake falls and one rises. Does the total fall? In the table, "Missed" is jobs missed, "Wrong" is wrongly offered, and "Total" is $p(\text{mistake})$, the sum of the two.

| Cut | Missed | Wrong | Total |
| --- | --- | --- | --- |
| 6 | 0.011 | 0.250 | 0.261 |
| 7 | 0.079 | 0.079 | 0.159 |
| 8 | 0.250 | 0.011 | 0.261 |

Cuts at 6.5 and 7.5 each give a total of 0.188.

```figure
cuts
The same two curves three times. Grey is the area under both curves, 0.159, the same in every panel. Highlighted is the extra area, 0.103, present with the cut at 6 or 8 but absent at 7.
```

Moving the cut from 7 to 8: "wrongly offered" falls by 0.068, but "job missed" rises by 0.171. The net change is 0.103 more mistakes, not fewer. Between CGPA 7 and 8 the job curve is the higher one, and all those candidates are now called "no job".

The **optimal decision boundary** is the cut that gives the smallest probability of a mistake:

$$
x_0 = \arg\min\, p(\text{mistake})
$$

The notation $\arg\min$ means "the input at which the smallest value is reached", not that value itself. Here $x_0 = 7$, the place where the two curves cross. Any other cut, such as $\hat{x} = 8$, is still a decision boundary, only a worse one.

This holds under two conditions. First, the two curves cross only once, as they do here (same spread). Bell curves with different spreads usually cross twice, and the best decision then needs two boundaries, with one class in the middle. Second, every mistake counts the same. If one kind of mistake costs more than the other, the best cut shifts away from the crossing.

The grey area in the figure, 0.1587, is the area under both curves. No cut can remove it. It is there because the classes overlap in this feature: at the same CGPA, some candidates have a job and some do not. A further or better feature could lower it, but CGPA alone cannot.

In regression, the goal is to make a cost (like squared error) small. Here the quantity made small is the probability of a mistake.

## Choose the class with the larger posterior

There is another way to reach the same answer, without drawing a boundary first. At each point $x$, whichever class you do not choose is the mistake you make there. So choose the class whose curve is higher, and the lower curve represents what you lose.

"Higher curve" is the same as "larger posterior". To see why, write out the comparison:

$$
\begin{aligned}
& p(x, C_1) > p(x, C_2) \\
\Leftrightarrow\
& P(C_1 \mid x)\,p(x) \\
& \quad > P(C_2 \mid x)\,p(x) \\
\Leftrightarrow\
& P(C_1 \mid x) > P(C_2 \mid x)
\end{aligned}
$$

In the second line, each joint is written as the posterior times $p(x)$. In the third line, $p(x)$ is the same on both sides and positive wherever candidates exist, so dividing by it keeps the inequality.

This gives the **rule**: assign each $x$ to the class with the largest posterior $P(C_k \mid x)$. This produces the smallest possible probability of a mistake, provided the probabilities are the true ones and every mistake counts the same. The rule holds for any number of classes.

In practice, a model's probabilities are estimates. The rule is then only as good as those estimates.

For two classes the posteriors add to 1, so the larger one is whichever is above 0.5. That is where the cut at 0.5 comes from. When the posteriors are exactly 0.5, it is a tie, and either class gives the same probability of a mistake. With three classes and posteriors 0.40, 0.35 and 0.25, the first class is chosen, even though 0.40 is below 0.5.

So there are two ways to classify, both aiming at the same thing: fix a boundary and check which side the point is on, or compare posteriors at the point. With the true probabilities and the optimal boundary, they give the same labels.

### The posterior through Bayes' rule

Is the posterior just the conditional probability $P(C \mid x)$? Yes: it is the probability of the class given the data. By [Bayes' rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/):

$$
P(C_k \mid x)
= \frac{p(x \mid C_k)\,P(C_k)}
       {p(x)}
$$

The posterior equals the likelihood times the prior, divided by the evidence. The likelihood $p(x \mid C_k)$ tells you how common this $x$ is inside class $k$. The prior $P(C_k)$ is how common the class is before $x$ is seen. The evidence $p(x)$ is how common this $x$ is across all classes:

$$
p(x) = p(x, C_1) + p(x, C_2)
$$

### Worked example: CGPA 7.5

The likelihoods come from the bell curves. At CGPA 7.5, the job curve (centred at 8) gives $p(7.5 \mid C_1) = 0.3521$, and the no-job curve (centred at 6) gives $p(7.5 \mid C_2) = 0.1295$.

Multiply each by its prior of 0.5:

- Job: $0.3521 \times 0.5 = 0.1760$
- No job: $0.1295 \times 0.5 = 0.0648$

The evidence is their sum: $0.1760 + 0.0648 = 0.2408$.

The posterior of job is $0.1760 / 0.2408 = 0.731$. The posterior of no job is 0.269. Choose job.

When the priors are equal, they cancel. You can go straight to the likelihoods: $0.3521 / (0.3521 + 0.1295) = 0.731$. This shortcut works only when the priors are equal.

The same calculation at CGPA 7 gives a posterior of 0.5 for job: exactly the boundary. At CGPA 6.5, the posterior of job is 0.269: no job.

## When one class is rarer

Take the same two bell curves inside each class, but now only 20% of candidates get a job: $P(C_1) = 0.2$ and $P(C_2) = 0.8$.

The job curve is scaled by 0.2 and the no-job curve by 0.8. At CGPA 7, where the likelihoods are equal, the no-job curve is four times as high. The posterior of job at 7 is now 0.2, not 0.5. The decision: no job.

The curves now cross further to the right, at the point where the job likelihood is four times the no-job likelihood. The ratio of the likelihoods is $e^{2(x - 7)}$. Setting $e^{2(x - 7)} = 4$ and solving gives:

$$
x = 7 + \frac{\ln 4}{2} = 7.69
$$

where $\ln$ is the natural logarithm. The ratio comes from the bell curves, both with spread 1: dividing $e^{-(x-8)^2/2}$ by $e^{-(x-6)^2/2}$ gives the exponent

$$
\begin{aligned}
& \frac{(x-6)^2 - (x-8)^2}{2} \\
&= 2x - 14 \\
&= 2(x - 7)
\end{aligned}
$$

With the cut at 7.69, the probability of a mistake is 0.112. With the cut left at 7, it is 0.159. The shifted boundary is better.

```figure
priors
Top: half get a job, curves cross at 7. Bottom: 1 in 5 gets a job, curves cross at 7.69, with a dashed line at the old crossing of 7.
```

A rarer class needs stronger evidence from $x$ before it is chosen.

As a check, go back to CGPA 7.5. The likelihoods are the same as before (0.3521 and 0.1295), but the priors are now 0.2 and 0.8:

$$
\begin{aligned}
0.3521 \times 0.2 &= 0.0704 \\
0.1295 \times 0.8 &= 0.1036 \\
\frac{0.0704}{0.0704 + 0.1036} &= 0.405
\end{aligned}
$$

That is below 0.5: now the decision is no job. With equal priors it was 0.731, job.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x$ | "x": the features of one candidate, here often only the CGPA |
| $y$ | "y": the true label, 1 job, 0 no job |
| $C_k$ | "C k": class number $k$; $C_1$ job, $C_2$ no job |
| $R_k$ | "R k": the decision region of class $C_k$ |
| $p(x, C_k)$ | "p of x and C k": the joint, height of the curve of class $k$ at $x$ |
| $p(x \mid C_k)$ | "p of x given C k": the likelihood |
| $P(C_k)$ | "P of C k": the prior, the share of the class |
| $P(C_k \mid x)$ | "P of C k given x": the posterior |
| $p(x)$ | "p of x": the evidence |
| $x_0$ | "x nought": the optimal boundary |
| $\hat{x}$ | "x hat": any chosen boundary |
| $\arg\min$ | "arg min": the input that gives the smallest value |

## What to remember

- Classification predicts a label from a fixed list. It has two stages: find the probability, then decide.
- A decision rule divides the inputs into decision regions. The edge between them is the decision boundary.
- The probability of a mistake is each class's curve area lying in the other class's region, added up.
- That probability is smallest where the curves cross (when they cross once), and the area under both curves always remains.
- The same rule at a point: choose the class with the largest posterior. For two classes, that means above 0.5.
- When one class is rarer, the boundary moves so that its region shrinks.
- All of this assumes every mistake counts the same.

## Test yourself

1. Five candidates have $P(\text{job} \mid x)$ = 0.55, 0.62, 0.30, 0.90, 0.48. What labels do they get at a cut of 0.5, and at a cut of 0.6?

2. Apply the rule "job if CGPA > 5.25" to the six rows of the training table. Which rows are wrong?

3. Using the curves from this post (equal priors, standard deviation 1), the likelihoods at CGPA 6.5 are 0.1295 for job and 0.3521 for no job. What is the posterior of job, and which class is chosen?

4. A candidate has CGPA 7, but only 1 in 10 candidates get a job. The likelihoods are equal at 0.2420 each. What is the posterior of job?

5. The cut moves from 7 to 6. Which kind of mistake falls, which rises, and why is the total larger?

6. Draw from memory the two bell curves with the cut at 7. Shade the two mistake areas and name them. Which part could no cut remove?

> **Answers.**
>
> 1. At 0.5: 1, 1, 0, 1, 0. At 0.6: 0, 1, 0, 1, 0. Only the first candidate changes.
>
> 2. Rows 5 (CGPA 6) and 6 (CGPA 7.5): both are called "job" but had none. That is 2 mistakes, the same number as the cut at 7.
>
> 3. The likelihoods add to $0.1295 + 0.3521 = 0.4816$. The posterior of job is $0.1295 / 0.4816 = 0.269$. No job.
>
> 4. The equal likelihoods cancel. The posterior equals the prior: 0.1. No job.
>
> 5. "Job missed" falls from 0.079 to 0.011. "Wrongly offered" rises from 0.079 to 0.250. Between CGPA 6 and 7 the no-job curve is the higher one, and all of that stretch is now called "job." Total: 0.261, against 0.159.
>
> 6. The shaded tail of the job curve to the left of 7 is "job missed." The shaded tail of the no-job curve to the right of 7 is "wrongly offered." Together they form the area under both curves, 0.159, which no cut can remove.

## Figures

```html figure=cutline
<svg viewBox="0 0 300 228" role="img" aria-label="Two copies of a CGPA axis from 4 to 10 with six candidates. Offered a job, triangles: 5.5, 8 and 9. Not offered, squares: 5, 6 and 7.5. With the cut at 7, everything to the right is called job, and two candidates are wrong: the triangle at 5.5 and the square at 7.5. With the cut at 7.75 only the triangle at 5.5 is wrong.">
  <style>.cutline-side { fill: var(--accent); fill-opacity: 0.12; } .cutline-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cutline-ok { fill: var(--muted); } .cutline-wrong { fill: none; stroke: var(--accent); stroke-width: 1.8; }</style>
  <text class="fig-text" x="8.0" y="18.0">cut at 7: 2 wrong</text>
  <rect class="cutline-side" x="150.0" y="24" width="140.0" height="48"/>
  <path class="fig-line" d="M10 72.5 H290 M18.0 72 v4 M62.0 72 v4 M106.0 72 v4 M150.0 72 v4 M194.0 72 v4 M238.0 72 v4 M282.0 72 v4"/>
  <path class="cutline-cut" d="M150.0 24 V72"/>
  <path class="cutline-wrong" d="M84.0 42.5 L89.5 52.4 L78.5 52.4 Z"/>
  <rect class="cutline-ok" x="57.5" y="57.5" width="9.0" height="9.0"/>
  <path class="cutline-ok" d="M194.0 42.5 L199.5 52.4 L188.5 52.4 Z"/>
  <path class="cutline-ok" d="M238.0 42.5 L243.5 52.4 L232.5 52.4 Z"/>
  <rect class="cutline-ok" x="101.5" y="57.5" width="9.0" height="9.0"/>
  <rect class="cutline-wrong" x="167.5" y="57.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="144.0" y="38.0" text-anchor="end">no job</text>
  <text class="fig-text" x="283.0" y="38.0" text-anchor="end">job</text>
  <text class="fig-note" x="18.0" y="88.0" text-anchor="middle">4</text>
  <text class="fig-note" x="62.0" y="88.0" text-anchor="middle">5</text>
  <text class="fig-note" x="106.0" y="88.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="88.0" text-anchor="middle">7</text>
  <text class="fig-note" x="194.0" y="88.0" text-anchor="middle">8</text>
  <text class="fig-note" x="238.0" y="88.0" text-anchor="middle">9</text>
  <text class="fig-note" x="282.0" y="88.0" text-anchor="middle">10</text>
  <text class="fig-text" x="8.0" y="130.0">cut at 7.75: 1 wrong</text>
  <rect class="cutline-side" x="183.0" y="136" width="107.0" height="48"/>
  <path class="fig-line" d="M10 184.5 H290 M18.0 184 v4 M62.0 184 v4 M106.0 184 v4 M150.0 184 v4 M194.0 184 v4 M238.0 184 v4 M282.0 184 v4"/>
  <path class="cutline-cut" d="M183.0 136 V184"/>
  <path class="cutline-wrong" d="M84.0 154.5 L89.5 164.4 L78.5 164.4 Z"/>
  <rect class="cutline-ok" x="57.5" y="169.5" width="9.0" height="9.0"/>
  <path class="cutline-ok" d="M194.0 154.5 L199.5 164.4 L188.5 164.4 Z"/>
  <path class="cutline-ok" d="M238.0 154.5 L243.5 164.4 L232.5 164.4 Z"/>
  <rect class="cutline-ok" x="101.5" y="169.5" width="9.0" height="9.0"/>
  <rect class="cutline-ok" x="167.5" y="169.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="177.0" y="150.0" text-anchor="end">no job</text>
  <text class="fig-text" x="283.0" y="150.0" text-anchor="end">job</text>
  <text class="fig-note" x="18.0" y="200.0" text-anchor="middle">4</text>
  <text class="fig-note" x="62.0" y="200.0" text-anchor="middle">5</text>
  <text class="fig-note" x="106.0" y="200.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="200.0" text-anchor="middle">7</text>
  <text class="fig-note" x="194.0" y="200.0" text-anchor="middle">8</text>
  <text class="fig-note" x="238.0" y="200.0" text-anchor="middle">9</text>
  <text class="fig-note" x="282.0" y="200.0" text-anchor="middle">10</text>
  <text class="fig-note" x="290.0" y="220.0" text-anchor="end">CGPA</text>
  <path class="cutline-ok" d="M16.0 210.5 L21.5 220.4 L10.5 220.4 Z"/>
  <text class="fig-note" x="26.0" y="220.0">job</text>
  <rect class="cutline-ok" x="61.5" y="211.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="76.0" y="220.0">no job</text>
  <rect class="cutline-wrong" x="129.5" y="211.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="144.0" y="220.0">outline: wrong</text>
</svg>
```

```html figure=stages
<svg viewBox="0 0 300 234" role="img" aria-label="Two stages. Stage 1, inference: six training rows, each with x and the job label y, go into a model. Stage 2, decision: one candidate, x = (5, 7), goes into the same model, which gives P(job | x) = 0.4. That is cut at 0.5, and the label is 0, no job.">
  <style>.stages-split { fill: none; stroke: var(--line); }</style>
  <defs><marker id="stages-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <text class="fig-text" x="8.0" y="18.0">1. inference: learn</text>
  <rect id="stages-rows-box" class="fig-box" x="8.5" y="28.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="74.0" y="45.0" text-anchor="middle">6 training rows</text>
  <text class="fig-note" x="74.0" y="60.0" text-anchor="middle">x and job y</text>
  <rect id="stages-model-box" class="fig-box" x="188.5" y="28.5" width="104" height="40" rx="4"/>
  <text class="fig-text" x="240.0" y="52.0" text-anchor="middle">model</text>
  <path class="fig-line" d="M140.5 48.5 H188" marker-end="url(#stages-arrow)" data-to="stages-model-box"/>
  <path class="stages-split" d="M8 84.5 H292"/>
  <text class="fig-text" x="8.0" y="104.0">2. decision: apply and cut</text>
  <rect id="stages-x-box" class="fig-box" x="8.5" y="114.5" width="132" height="40" rx="4"/>
  <text class="fig-note" x="74.0" y="131.0" text-anchor="middle">one candidate</text>
  <text class="fig-note" x="74.0" y="146.0" text-anchor="middle">x = (5, 7)</text>
  <rect id="stages-same-box" class="fig-box" x="188.5" y="114.5" width="104" height="40" rx="4"/>
  <text class="fig-note" x="240.0" y="138.0" text-anchor="middle">same model</text>
  <path class="fig-line" d="M140.5 134.5 H188" marker-end="url(#stages-arrow)" data-to="stages-same-box"/>
  <rect id="stages-prob-box" class="fig-box" x="188.5" y="184.5" width="104" height="40" rx="4"/>
  <text class="fig-note" x="240.0" y="201.0" text-anchor="middle">P(job | x)</text>
  <text class="fig-text" x="240.0" y="216.0" text-anchor="middle">0.4</text>
  <path class="fig-line" d="M240.5 154.5 V184" marker-end="url(#stages-arrow)" data-to="stages-prob-box"/>
  <rect id="stages-label-box" class="fig-box fig-focus" x="8.5" y="184.5" width="104" height="40" rx="4"/>
  <text class="fig-note" x="60.0" y="201.0" text-anchor="middle">label</text>
  <text class="fig-text" x="60.0" y="216.0" text-anchor="middle">0, no job</text>
  <path class="fig-line" d="M188.5 204.5 H113" marker-end="url(#stages-arrow)" data-to="stages-label-box"/>
  <text class="fig-note" x="150.0" y="197.0" text-anchor="middle">cut at</text>
  <text class="fig-note" x="150.0" y="219.0" text-anchor="middle">0.5</text>
</svg>
```

```html figure=twocurves
<svg viewBox="0 0 300 244" role="img" aria-label="Two bell curves over CGPA with area 0.5 each: no job, centred at 6, and job, centred at 8. They cross at 7, where the cut stands. The tail of the job curve left of 7, area 0.079, is jobs missed. The tail of the no-job curve right of 7, area 0.079, is jobs wrongly offered.">
  <style>.twocurves-err { fill: var(--accent); fill-opacity: 0.35; } .twocurves-job { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twocurves-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .twocurves-lead { fill: none; stroke: var(--muted); }</style>
  <path class="twocurves-err" d="M12.0 160.0 L15.5 160.0 L18.9 160.0 L22.3 160.0 L25.8 160.0 L29.2 160.0 L32.7 160.0 L36.2 160.0 L39.6 160.0 L43.0 160.0 L46.5 160.0 L49.9 160.0 L53.4 159.9 L56.8 159.9 L60.3 159.9 L63.8 159.8 L67.2 159.7 L70.7 159.6 L74.1 159.4 L77.6 159.2 L81.0 158.9 L84.4 158.6 L87.9 158.1 L91.3 157.5 L94.8 156.7 L98.2 155.8 L101.7 154.6 L105.2 153.2 L108.6 151.5 L112.1 149.4 L115.5 147.0 L118.9 144.3 L122.4 141.1 L125.8 137.4 L129.3 133.4 L132.8 128.9 L136.2 124.1 L139.7 118.9 L143.1 113.4 L146.6 107.7 L150.0 101.9 L150.0 160.0 L146.6 160.0 L143.1 160.0 L139.7 160.0 L136.2 160.0 L132.8 160.0 L129.3 160.0 L125.8 160.0 L122.4 160.0 L118.9 160.0 L115.5 160.0 L112.1 160.0 L108.6 160.0 L105.2 160.0 L101.7 160.0 L98.2 160.0 L94.8 160.0 L91.3 160.0 L87.9 160.0 L84.4 160.0 L81.0 160.0 L77.6 160.0 L74.1 160.0 L70.7 160.0 L67.2 160.0 L63.8 160.0 L60.3 160.0 L56.8 160.0 L53.4 160.0 L49.9 160.0 L46.5 160.0 L43.0 160.0 L39.6 160.0 L36.2 160.0 L32.7 160.0 L29.2 160.0 L25.8 160.0 L22.3 160.0 L18.9 160.0 L15.5 160.0 L12.0 160.0 Z"/>
  <path class="twocurves-err" d="M150.0 101.9 L153.4 107.7 L156.9 113.4 L160.3 118.9 L163.8 124.1 L167.2 128.9 L170.7 133.4 L174.2 137.4 L177.6 141.1 L181.1 144.3 L184.5 147.0 L187.9 149.4 L191.4 151.5 L194.9 153.2 L198.3 154.6 L201.8 155.8 L205.2 156.7 L208.6 157.5 L212.1 158.1 L215.6 158.6 L219.0 158.9 L222.4 159.2 L225.9 159.4 L229.4 159.6 L232.8 159.7 L236.2 159.8 L239.7 159.9 L243.1 159.9 L246.6 159.9 L250.1 160.0 L253.5 160.0 L256.9 160.0 L260.4 160.0 L263.9 160.0 L267.3 160.0 L270.8 160.0 L274.2 160.0 L277.6 160.0 L281.1 160.0 L284.6 160.0 L288.0 160.0 L288.0 160.0 L284.6 160.0 L281.1 160.0 L277.6 160.0 L274.2 160.0 L270.8 160.0 L267.3 160.0 L263.9 160.0 L260.4 160.0 L256.9 160.0 L253.5 160.0 L250.1 160.0 L246.6 160.0 L243.1 160.0 L239.7 160.0 L236.2 160.0 L232.8 160.0 L229.4 160.0 L225.9 160.0 L222.4 160.0 L219.0 160.0 L215.6 160.0 L212.1 160.0 L208.6 160.0 L205.2 160.0 L201.8 160.0 L198.3 160.0 L194.9 160.0 L191.4 160.0 L187.9 160.0 L184.5 160.0 L181.1 160.0 L177.6 160.0 L174.2 160.0 L170.7 160.0 L167.2 160.0 L163.8 160.0 L160.3 160.0 L156.9 160.0 L153.4 160.0 L150.0 160.0 Z"/>
  <path class="fig-line" d="M10 160.5 H290 M46.5 160 v4 M81.0 160 v4 M115.5 160 v4 M150.0 160 v4 M184.5 160 v4 M219.0 160 v4 M253.5 160 v4"/>
  <path class="fig-line" d="M12.0 158.9 L15.5 158.6 L18.9 158.1 L22.3 157.5 L25.8 156.7 L29.2 155.8 L32.7 154.6 L36.2 153.2 L39.6 151.5 L43.0 149.4 L46.5 147.0 L49.9 144.3 L53.4 141.1 L56.8 137.4 L60.3 133.4 L63.8 128.9 L67.2 124.1 L70.7 118.9 L74.1 113.4 L77.6 107.7 L81.0 101.9 L84.4 96.1 L87.9 90.5 L91.3 85.1 L94.8 80.0 L98.2 75.5 L101.7 71.6 L105.2 68.5 L108.6 66.1 L112.1 64.7 L115.5 64.3 L118.9 64.7 L122.4 66.1 L125.8 68.5 L129.3 71.6 L132.8 75.5 L136.2 80.0 L139.7 85.1 L143.1 90.5 L146.6 96.1 L150.0 101.9 L153.4 107.7 L156.9 113.4 L160.3 118.9 L163.8 124.1 L167.2 128.9 L170.7 133.4 L174.2 137.4 L177.6 141.1 L181.1 144.3 L184.5 147.0 L187.9 149.4 L191.4 151.5 L194.9 153.2 L198.3 154.6 L201.8 155.8 L205.2 156.7 L208.6 157.5 L212.1 158.1 L215.6 158.6 L219.0 158.9 L222.4 159.2 L225.9 159.4 L229.4 159.6 L232.8 159.7 L236.2 159.8 L239.7 159.9 L243.1 159.9 L246.6 159.9 L250.1 160.0 L253.5 160.0 L256.9 160.0 L260.4 160.0 L263.9 160.0 L267.3 160.0 L270.8 160.0 L274.2 160.0 L277.6 160.0 L281.1 160.0 L284.6 160.0 L288.0 160.0"/>
  <path class="twocurves-job" d="M12.0 160.0 L15.5 160.0 L18.9 160.0 L22.3 160.0 L25.8 160.0 L29.2 160.0 L32.7 160.0 L36.2 160.0 L39.6 160.0 L43.0 160.0 L46.5 160.0 L49.9 160.0 L53.4 159.9 L56.8 159.9 L60.3 159.9 L63.8 159.8 L67.2 159.7 L70.7 159.6 L74.1 159.4 L77.6 159.2 L81.0 158.9 L84.4 158.6 L87.9 158.1 L91.3 157.5 L94.8 156.7 L98.2 155.8 L101.7 154.6 L105.2 153.2 L108.6 151.5 L112.1 149.4 L115.5 147.0 L118.9 144.3 L122.4 141.1 L125.8 137.4 L129.3 133.4 L132.8 128.9 L136.2 124.1 L139.7 118.9 L143.1 113.4 L146.6 107.7 L150.0 101.9 L153.4 96.1 L156.9 90.5 L160.3 85.1 L163.8 80.0 L167.2 75.5 L170.7 71.6 L174.2 68.5 L177.6 66.1 L181.1 64.7 L184.5 64.3 L187.9 64.7 L191.4 66.1 L194.9 68.5 L198.3 71.6 L201.8 75.5 L205.2 80.0 L208.6 85.1 L212.1 90.5 L215.6 96.1 L219.0 101.9 L222.4 107.7 L225.9 113.4 L229.4 118.9 L232.8 124.1 L236.2 128.9 L239.7 133.4 L243.1 137.4 L246.6 141.1 L250.1 144.3 L253.5 147.0 L256.9 149.4 L260.4 151.5 L263.9 153.2 L267.3 154.6 L270.8 155.8 L274.2 156.7 L277.6 157.5 L281.1 158.1 L284.6 158.6 L288.0 158.9"/>
  <path class="twocurves-cut" d="M150.0 24 V160"/>
  <text class="fig-text" x="150.0" y="18.0" text-anchor="middle">cut at 7</text>
  <text class="fig-note" x="10.0" y="36.0">R<tspan dy="3">2</tspan><tspan dy="-3">: say no job</tspan></text>
  <text class="fig-note" x="290.0" y="36.0" text-anchor="end">R<tspan dy="3">1</tspan><tspan dy="-3">: say job</tspan></text>
  <text class="fig-note" x="113.5" y="58.0" text-anchor="middle">no job</text>
  <text class="fig-text" x="186.5" y="58.0" text-anchor="middle">job</text>
  <text class="fig-note" x="46.5" y="176.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="176.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="176.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="176.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="176.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="176.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="176.0" text-anchor="middle">10</text>
  <path class="twocurves-lead" d="M136.2 150 V188 M163.8 150 V188"/>
  <text class="fig-text" x="142.2" y="202.0" text-anchor="end">job missed</text>
  <text class="fig-text" x="142.2" y="217.0" text-anchor="end">0.079</text>
  <text class="fig-text" x="157.8" y="202.0">wrongly offered</text>
  <text class="fig-text" x="157.8" y="217.0">0.079</text>
  <text class="fig-note" x="10.0" y="236.0">across: CGPA</text>
</svg>
```

```html figure=cuts
<svg viewBox="0 0 300 342" role="img" aria-label="The same two bell curves three times, with the cut at 6, 7 and 8. The grey area under both curves, 0.159, is the same each time. With the cut at 6 or at 8 there is an extra highlighted area of 0.103 between the curves, so the chance of a mistake is 0.261. With the cut at 7 there is no extra area, and it is 0.159.">
  <style>.cuts-both { fill: var(--muted); fill-opacity: 0.3; } .cuts-extra { fill: var(--accent); fill-opacity: 0.75; } .cuts-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <text class="fig-text" x="8.0" y="18.0">cut at 6</text>
  <text class="fig-text" x="292.0" y="18.0" text-anchor="end">mistakes 0.261</text>
  <path class="cuts-both" d="M12.0 92.0 L18.9 92.0 L25.8 92.0 L32.7 92.0 L39.6 92.0 L46.5 92.0 L53.4 92.0 L60.3 91.9 L67.2 91.8 L74.1 91.6 L81.0 91.3 L87.9 90.8 L94.8 89.9 L101.7 88.5 L108.6 86.5 L115.5 83.6 L122.4 79.8 L129.3 74.8 L136.2 68.8 L143.1 61.9 L150.0 54.5 L156.9 61.9 L163.8 68.8 L170.7 74.8 L177.6 79.8 L184.5 83.6 L191.4 86.5 L198.3 88.5 L205.2 89.9 L212.1 90.8 L219.0 91.3 L225.9 91.6 L232.8 91.8 L239.7 91.9 L246.6 92.0 L253.5 92.0 L260.4 92.0 L267.3 92.0 L274.2 92.0 L281.1 92.0 L288.0 92.0 L288.0 92.0 L281.1 92.0 L274.2 92.0 L267.3 92.0 L260.4 92.0 L253.5 92.0 L246.6 92.0 L239.7 92.0 L232.8 92.0 L225.9 92.0 L219.0 92.0 L212.1 92.0 L205.2 92.0 L198.3 92.0 L191.4 92.0 L184.5 92.0 L177.6 92.0 L170.7 92.0 L163.8 92.0 L156.9 92.0 L150.0 92.0 L143.1 92.0 L136.2 92.0 L129.3 92.0 L122.4 92.0 L115.5 92.0 L108.6 92.0 L101.7 92.0 L94.8 92.0 L87.9 92.0 L81.0 92.0 L74.1 92.0 L67.2 92.0 L60.3 92.0 L53.4 92.0 L46.5 92.0 L39.6 92.0 L32.7 92.0 L25.8 92.0 L18.9 92.0 L12.0 92.0 Z"/>
  <path class="cuts-extra" d="M115.5 30.2 L117.2 30.2 L118.9 30.5 L120.7 30.9 L122.4 31.4 L124.1 32.1 L125.8 32.9 L127.6 33.8 L129.3 34.9 L131.0 36.1 L132.8 37.4 L134.5 38.8 L136.2 40.4 L137.9 41.9 L139.7 43.6 L141.4 45.3 L143.1 47.1 L144.8 48.9 L146.6 50.8 L148.3 52.6 L150.0 54.5 L150.0 54.5 L148.3 56.4 L146.6 58.2 L144.8 60.1 L143.1 61.9 L141.4 63.7 L139.7 65.4 L137.9 67.1 L136.2 68.8 L134.5 70.4 L132.8 71.9 L131.0 73.4 L129.3 74.8 L127.6 76.1 L125.8 77.4 L124.1 78.6 L122.4 79.8 L120.7 80.8 L118.9 81.8 L117.2 82.8 L115.5 83.6 Z"/>
  <path class="fig-line" d="M10 92.5 H290 M46.5 92 v4 M81.0 92 v4 M115.5 92 v4 M150.0 92 v4 M184.5 92 v4 M219.0 92 v4 M253.5 92 v4"/>
  <path class="fig-line" d="M12.0 91.3 L15.5 91.1 L18.9 90.8 L22.3 90.4 L25.8 89.9 L29.2 89.3 L32.7 88.5 L36.2 87.6 L39.6 86.5 L43.0 85.2 L46.5 83.6 L49.9 81.8 L53.4 79.8 L56.8 77.4 L60.3 74.8 L63.8 71.9 L67.2 68.8 L70.7 65.4 L74.1 61.9 L77.6 58.2 L81.0 54.5 L84.4 50.8 L87.9 47.1 L91.3 43.6 L94.8 40.4 L98.2 37.4 L101.7 34.9 L105.2 32.9 L108.6 31.4 L112.1 30.5 L115.5 30.2 L118.9 30.5 L122.4 31.4 L125.8 32.9 L129.3 34.9 L132.8 37.4 L136.2 40.4 L139.7 43.6 L143.1 47.1 L146.6 50.8 L150.0 54.5 L153.4 58.2 L156.9 61.9 L160.3 65.4 L163.8 68.8 L167.2 71.9 L170.7 74.8 L174.2 77.4 L177.6 79.8 L181.1 81.8 L184.5 83.6 L187.9 85.2 L191.4 86.5 L194.9 87.6 L198.3 88.5 L201.8 89.3 L205.2 89.9 L208.6 90.4 L212.1 90.8 L215.6 91.1 L219.0 91.3 L222.4 91.5 L225.9 91.6 L229.4 91.7 L232.8 91.8 L236.2 91.9 L239.7 91.9 L243.1 91.9 L246.6 92.0 L250.1 92.0 L253.5 92.0 L256.9 92.0 L260.4 92.0 L263.9 92.0 L267.3 92.0 L270.8 92.0 L274.2 92.0 L277.6 92.0 L281.1 92.0 L284.6 92.0 L288.0 92.0"/>
  <path class="fig-line" d="M12.0 92.0 L15.5 92.0 L18.9 92.0 L22.3 92.0 L25.8 92.0 L29.2 92.0 L32.7 92.0 L36.2 92.0 L39.6 92.0 L43.0 92.0 L46.5 92.0 L49.9 92.0 L53.4 92.0 L56.8 91.9 L60.3 91.9 L63.8 91.9 L67.2 91.8 L70.7 91.7 L74.1 91.6 L77.6 91.5 L81.0 91.3 L84.4 91.1 L87.9 90.8 L91.3 90.4 L94.8 89.9 L98.2 89.3 L101.7 88.5 L105.2 87.6 L108.6 86.5 L112.1 85.2 L115.5 83.6 L118.9 81.8 L122.4 79.8 L125.8 77.4 L129.3 74.8 L132.8 71.9 L136.2 68.8 L139.7 65.4 L143.1 61.9 L146.6 58.2 L150.0 54.5 L153.4 50.8 L156.9 47.1 L160.3 43.6 L163.8 40.4 L167.2 37.4 L170.7 34.9 L174.2 32.9 L177.6 31.4 L181.1 30.5 L184.5 30.2 L187.9 30.5 L191.4 31.4 L194.9 32.9 L198.3 34.9 L201.8 37.4 L205.2 40.4 L208.6 43.6 L212.1 47.1 L215.6 50.8 L219.0 54.5 L222.4 58.2 L225.9 61.9 L229.4 65.4 L232.8 68.8 L236.2 71.9 L239.7 74.8 L243.1 77.4 L246.6 79.8 L250.1 81.8 L253.5 83.6 L256.9 85.2 L260.4 86.5 L263.9 87.6 L267.3 88.5 L270.8 89.3 L274.2 89.9 L277.6 90.4 L281.1 90.8 L284.6 91.1 L288.0 91.3"/>
  <path class="cuts-cut" d="M115.5 22 V92"/>
  <text class="fig-note" x="292.0" y="52.0" text-anchor="end">extra 0.103</text>
  <path class="fig-line" d="M132.8 48 H214"/>
  <text class="fig-text" x="8.0" y="122.0">cut at 7</text>
  <text class="fig-text" x="292.0" y="122.0" text-anchor="end">mistakes 0.159</text>
  <path class="cuts-both" d="M12.0 196.0 L18.9 196.0 L25.8 196.0 L32.7 196.0 L39.6 196.0 L46.5 196.0 L53.4 196.0 L60.3 195.9 L67.2 195.8 L74.1 195.6 L81.0 195.3 L87.9 194.8 L94.8 193.9 L101.7 192.5 L108.6 190.5 L115.5 187.6 L122.4 183.8 L129.3 178.8 L136.2 172.8 L143.1 165.9 L150.0 158.5 L156.9 165.9 L163.8 172.8 L170.7 178.8 L177.6 183.8 L184.5 187.6 L191.4 190.5 L198.3 192.5 L205.2 193.9 L212.1 194.8 L219.0 195.3 L225.9 195.6 L232.8 195.8 L239.7 195.9 L246.6 196.0 L253.5 196.0 L260.4 196.0 L267.3 196.0 L274.2 196.0 L281.1 196.0 L288.0 196.0 L288.0 196.0 L281.1 196.0 L274.2 196.0 L267.3 196.0 L260.4 196.0 L253.5 196.0 L246.6 196.0 L239.7 196.0 L232.8 196.0 L225.9 196.0 L219.0 196.0 L212.1 196.0 L205.2 196.0 L198.3 196.0 L191.4 196.0 L184.5 196.0 L177.6 196.0 L170.7 196.0 L163.8 196.0 L156.9 196.0 L150.0 196.0 L143.1 196.0 L136.2 196.0 L129.3 196.0 L122.4 196.0 L115.5 196.0 L108.6 196.0 L101.7 196.0 L94.8 196.0 L87.9 196.0 L81.0 196.0 L74.1 196.0 L67.2 196.0 L60.3 196.0 L53.4 196.0 L46.5 196.0 L39.6 196.0 L32.7 196.0 L25.8 196.0 L18.9 196.0 L12.0 196.0 Z"/>
  <path class="fig-line" d="M10 196.5 H290 M46.5 196 v4 M81.0 196 v4 M115.5 196 v4 M150.0 196 v4 M184.5 196 v4 M219.0 196 v4 M253.5 196 v4"/>
  <path class="fig-line" d="M12.0 195.3 L15.5 195.1 L18.9 194.8 L22.3 194.4 L25.8 193.9 L29.2 193.3 L32.7 192.5 L36.2 191.6 L39.6 190.5 L43.0 189.2 L46.5 187.6 L49.9 185.8 L53.4 183.8 L56.8 181.4 L60.3 178.8 L63.8 175.9 L67.2 172.8 L70.7 169.4 L74.1 165.9 L77.6 162.2 L81.0 158.5 L84.4 154.8 L87.9 151.1 L91.3 147.6 L94.8 144.4 L98.2 141.4 L101.7 138.9 L105.2 136.9 L108.6 135.4 L112.1 134.5 L115.5 134.2 L118.9 134.5 L122.4 135.4 L125.8 136.9 L129.3 138.9 L132.8 141.4 L136.2 144.4 L139.7 147.6 L143.1 151.1 L146.6 154.8 L150.0 158.5 L153.4 162.2 L156.9 165.9 L160.3 169.4 L163.8 172.8 L167.2 175.9 L170.7 178.8 L174.2 181.4 L177.6 183.8 L181.1 185.8 L184.5 187.6 L187.9 189.2 L191.4 190.5 L194.9 191.6 L198.3 192.5 L201.8 193.3 L205.2 193.9 L208.6 194.4 L212.1 194.8 L215.6 195.1 L219.0 195.3 L222.4 195.5 L225.9 195.6 L229.4 195.7 L232.8 195.8 L236.2 195.9 L239.7 195.9 L243.1 195.9 L246.6 196.0 L250.1 196.0 L253.5 196.0 L256.9 196.0 L260.4 196.0 L263.9 196.0 L267.3 196.0 L270.8 196.0 L274.2 196.0 L277.6 196.0 L281.1 196.0 L284.6 196.0 L288.0 196.0"/>
  <path class="fig-line" d="M12.0 196.0 L15.5 196.0 L18.9 196.0 L22.3 196.0 L25.8 196.0 L29.2 196.0 L32.7 196.0 L36.2 196.0 L39.6 196.0 L43.0 196.0 L46.5 196.0 L49.9 196.0 L53.4 196.0 L56.8 195.9 L60.3 195.9 L63.8 195.9 L67.2 195.8 L70.7 195.7 L74.1 195.6 L77.6 195.5 L81.0 195.3 L84.4 195.1 L87.9 194.8 L91.3 194.4 L94.8 193.9 L98.2 193.3 L101.7 192.5 L105.2 191.6 L108.6 190.5 L112.1 189.2 L115.5 187.6 L118.9 185.8 L122.4 183.8 L125.8 181.4 L129.3 178.8 L132.8 175.9 L136.2 172.8 L139.7 169.4 L143.1 165.9 L146.6 162.2 L150.0 158.5 L153.4 154.8 L156.9 151.1 L160.3 147.6 L163.8 144.4 L167.2 141.4 L170.7 138.9 L174.2 136.9 L177.6 135.4 L181.1 134.5 L184.5 134.2 L187.9 134.5 L191.4 135.4 L194.9 136.9 L198.3 138.9 L201.8 141.4 L205.2 144.4 L208.6 147.6 L212.1 151.1 L215.6 154.8 L219.0 158.5 L222.4 162.2 L225.9 165.9 L229.4 169.4 L232.8 172.8 L236.2 175.9 L239.7 178.8 L243.1 181.4 L246.6 183.8 L250.1 185.8 L253.5 187.6 L256.9 189.2 L260.4 190.5 L263.9 191.6 L267.3 192.5 L270.8 193.3 L274.2 193.9 L277.6 194.4 L281.1 194.8 L284.6 195.1 L288.0 195.3"/>
  <path class="cuts-cut" d="M150.0 126 V196"/>
  <text class="fig-text" x="8.0" y="226.0">cut at 8</text>
  <text class="fig-text" x="292.0" y="226.0" text-anchor="end">mistakes 0.261</text>
  <path class="cuts-both" d="M12.0 300.0 L18.9 300.0 L25.8 300.0 L32.7 300.0 L39.6 300.0 L46.5 300.0 L53.4 300.0 L60.3 299.9 L67.2 299.8 L74.1 299.6 L81.0 299.3 L87.9 298.8 L94.8 297.9 L101.7 296.5 L108.6 294.5 L115.5 291.6 L122.4 287.8 L129.3 282.8 L136.2 276.8 L143.1 269.9 L150.0 262.5 L156.9 269.9 L163.8 276.8 L170.7 282.8 L177.6 287.8 L184.5 291.6 L191.4 294.5 L198.3 296.5 L205.2 297.9 L212.1 298.8 L219.0 299.3 L225.9 299.6 L232.8 299.8 L239.7 299.9 L246.6 300.0 L253.5 300.0 L260.4 300.0 L267.3 300.0 L274.2 300.0 L281.1 300.0 L288.0 300.0 L288.0 300.0 L281.1 300.0 L274.2 300.0 L267.3 300.0 L260.4 300.0 L253.5 300.0 L246.6 300.0 L239.7 300.0 L232.8 300.0 L225.9 300.0 L219.0 300.0 L212.1 300.0 L205.2 300.0 L198.3 300.0 L191.4 300.0 L184.5 300.0 L177.6 300.0 L170.7 300.0 L163.8 300.0 L156.9 300.0 L150.0 300.0 L143.1 300.0 L136.2 300.0 L129.3 300.0 L122.4 300.0 L115.5 300.0 L108.6 300.0 L101.7 300.0 L94.8 300.0 L87.9 300.0 L81.0 300.0 L74.1 300.0 L67.2 300.0 L60.3 300.0 L53.4 300.0 L46.5 300.0 L39.6 300.0 L32.7 300.0 L25.8 300.0 L18.9 300.0 L12.0 300.0 Z"/>
  <path class="cuts-extra" d="M150.0 262.5 L151.7 260.6 L153.4 258.8 L155.2 256.9 L156.9 255.1 L158.6 253.3 L160.3 251.6 L162.1 249.9 L163.8 248.4 L165.5 246.8 L167.2 245.4 L169.0 244.1 L170.7 242.9 L172.4 241.8 L174.2 240.9 L175.9 240.1 L177.6 239.4 L179.3 238.9 L181.1 238.5 L182.8 238.2 L184.5 238.2 L184.5 291.6 L182.8 290.8 L181.1 289.8 L179.3 288.8 L177.6 287.8 L175.9 286.6 L174.2 285.4 L172.4 284.1 L170.7 282.8 L169.0 281.4 L167.2 279.9 L165.5 278.4 L163.8 276.8 L162.1 275.1 L160.3 273.4 L158.6 271.7 L156.9 269.9 L155.2 268.1 L153.4 266.2 L151.7 264.4 L150.0 262.5 Z"/>
  <path class="fig-line" d="M10 300.5 H290 M46.5 300 v4 M81.0 300 v4 M115.5 300 v4 M150.0 300 v4 M184.5 300 v4 M219.0 300 v4 M253.5 300 v4"/>
  <path class="fig-line" d="M12.0 299.3 L15.5 299.1 L18.9 298.8 L22.3 298.4 L25.8 297.9 L29.2 297.3 L32.7 296.5 L36.2 295.6 L39.6 294.5 L43.0 293.2 L46.5 291.6 L49.9 289.8 L53.4 287.8 L56.8 285.4 L60.3 282.8 L63.8 279.9 L67.2 276.8 L70.7 273.4 L74.1 269.9 L77.6 266.2 L81.0 262.5 L84.4 258.8 L87.9 255.1 L91.3 251.6 L94.8 248.4 L98.2 245.4 L101.7 242.9 L105.2 240.9 L108.6 239.4 L112.1 238.5 L115.5 238.2 L118.9 238.5 L122.4 239.4 L125.8 240.9 L129.3 242.9 L132.8 245.4 L136.2 248.4 L139.7 251.6 L143.1 255.1 L146.6 258.8 L150.0 262.5 L153.4 266.2 L156.9 269.9 L160.3 273.4 L163.8 276.8 L167.2 279.9 L170.7 282.8 L174.2 285.4 L177.6 287.8 L181.1 289.8 L184.5 291.6 L187.9 293.2 L191.4 294.5 L194.9 295.6 L198.3 296.5 L201.8 297.3 L205.2 297.9 L208.6 298.4 L212.1 298.8 L215.6 299.1 L219.0 299.3 L222.4 299.5 L225.9 299.6 L229.4 299.7 L232.8 299.8 L236.2 299.9 L239.7 299.9 L243.1 299.9 L246.6 300.0 L250.1 300.0 L253.5 300.0 L256.9 300.0 L260.4 300.0 L263.9 300.0 L267.3 300.0 L270.8 300.0 L274.2 300.0 L277.6 300.0 L281.1 300.0 L284.6 300.0 L288.0 300.0"/>
  <path class="fig-line" d="M12.0 300.0 L15.5 300.0 L18.9 300.0 L22.3 300.0 L25.8 300.0 L29.2 300.0 L32.7 300.0 L36.2 300.0 L39.6 300.0 L43.0 300.0 L46.5 300.0 L49.9 300.0 L53.4 300.0 L56.8 299.9 L60.3 299.9 L63.8 299.9 L67.2 299.8 L70.7 299.7 L74.1 299.6 L77.6 299.5 L81.0 299.3 L84.4 299.1 L87.9 298.8 L91.3 298.4 L94.8 297.9 L98.2 297.3 L101.7 296.5 L105.2 295.6 L108.6 294.5 L112.1 293.2 L115.5 291.6 L118.9 289.8 L122.4 287.8 L125.8 285.4 L129.3 282.8 L132.8 279.9 L136.2 276.8 L139.7 273.4 L143.1 269.9 L146.6 266.2 L150.0 262.5 L153.4 258.8 L156.9 255.1 L160.3 251.6 L163.8 248.4 L167.2 245.4 L170.7 242.9 L174.2 240.9 L177.6 239.4 L181.1 238.5 L184.5 238.2 L187.9 238.5 L191.4 239.4 L194.9 240.9 L198.3 242.9 L201.8 245.4 L205.2 248.4 L208.6 251.6 L212.1 255.1 L215.6 258.8 L219.0 262.5 L222.4 266.2 L225.9 269.9 L229.4 273.4 L232.8 276.8 L236.2 279.9 L239.7 282.8 L243.1 285.4 L246.6 287.8 L250.1 289.8 L253.5 291.6 L256.9 293.2 L260.4 294.5 L263.9 295.6 L267.3 296.5 L270.8 297.3 L274.2 297.9 L277.6 298.4 L281.1 298.8 L284.6 299.1 L288.0 299.3"/>
  <path class="cuts-cut" d="M184.5 230 V300"/>
  <text class="fig-note" x="8.0" y="260.0">extra 0.103</text>
  <path class="fig-line" d="M86 256 H167.2"/>
  <text class="fig-note" x="46.5" y="316.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="316.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="316.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="316.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="316.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="316.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="316.0" text-anchor="middle">10</text>
  <text class="fig-note" x="150.0" y="334.0" text-anchor="middle">CGPA</text>
</svg>
```

```html figure=priors
<svg viewBox="0 0 300 276" role="img" aria-label="Two panels over the same CGPA axis. Top: half of the candidates get a job, the two curves are equally tall and cross at 7. Bottom: 1 in 5 gets a job, the no-job curve is four times as tall as the job curve, and they cross at 7.69. A dashed line marks the old crossing at 7.">
  <style>.priors-job { fill: none; stroke: var(--fg); stroke-width: 1.5; } .priors-cut { fill: none; stroke: var(--accent); stroke-width: 1.8; } .priors-old { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .priors-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.8; }</style>
  <text class="fig-text" x="8.0" y="18.0">half get a job</text>
  <text class="fig-text" x="292.0" y="18.0" text-anchor="end">crossing at 7</text>
  <path class="fig-line" d="M10 104.5 H290 M46.5 104 v4 M81.0 104 v4 M115.5 104 v4 M150.0 104 v4 M184.5 104 v4 M219.0 104 v4 M253.5 104 v4"/>
  <path class="fig-line" d="M12.0 103.4 L15.5 103.3 L18.9 103.0 L22.3 102.7 L25.8 102.3 L29.2 101.8 L32.7 101.2 L36.2 100.5 L39.6 99.6 L43.0 98.5 L46.5 97.3 L49.9 95.8 L53.4 94.1 L56.8 92.2 L60.3 90.1 L63.8 87.8 L67.2 85.3 L70.7 82.6 L74.1 79.7 L77.6 76.8 L81.0 73.8 L84.4 70.7 L87.9 67.8 L91.3 65.0 L94.8 62.3 L98.2 60.0 L101.7 58.0 L105.2 56.3 L108.6 55.1 L112.1 54.4 L115.5 54.1 L118.9 54.4 L122.4 55.1 L125.8 56.3 L129.3 58.0 L132.8 60.0 L136.2 62.3 L139.7 65.0 L143.1 67.8 L146.6 70.7 L150.0 73.8 L153.4 76.8 L156.9 79.7 L160.3 82.6 L163.8 85.3 L167.2 87.8 L170.7 90.1 L174.2 92.2 L177.6 94.1 L181.1 95.8 L184.5 97.3 L187.9 98.5 L191.4 99.6 L194.9 100.5 L198.3 101.2 L201.8 101.8 L205.2 102.3 L208.6 102.7 L212.1 103.0 L215.6 103.3 L219.0 103.4 L222.4 103.6 L225.9 103.7 L229.4 103.8 L232.8 103.8 L236.2 103.9 L239.7 103.9 L243.1 103.9 L246.6 104.0 L250.1 104.0 L253.5 104.0 L256.9 104.0 L260.4 104.0 L263.9 104.0 L267.3 104.0 L270.8 104.0 L274.2 104.0 L277.6 104.0 L281.1 104.0 L284.6 104.0 L288.0 104.0"/>
  <path class="priors-job" d="M12.0 104.0 L15.5 104.0 L18.9 104.0 L22.3 104.0 L25.8 104.0 L29.2 104.0 L32.7 104.0 L36.2 104.0 L39.6 104.0 L43.0 104.0 L46.5 104.0 L49.9 104.0 L53.4 104.0 L56.8 103.9 L60.3 103.9 L63.8 103.9 L67.2 103.8 L70.7 103.8 L74.1 103.7 L77.6 103.6 L81.0 103.4 L84.4 103.3 L87.9 103.0 L91.3 102.7 L94.8 102.3 L98.2 101.8 L101.7 101.2 L105.2 100.5 L108.6 99.6 L112.1 98.5 L115.5 97.3 L118.9 95.8 L122.4 94.1 L125.8 92.2 L129.3 90.1 L132.8 87.8 L136.2 85.3 L139.7 82.6 L143.1 79.7 L146.6 76.8 L150.0 73.8 L153.4 70.7 L156.9 67.8 L160.3 65.0 L163.8 62.3 L167.2 60.0 L170.7 58.0 L174.2 56.3 L177.6 55.1 L181.1 54.4 L184.5 54.1 L187.9 54.4 L191.4 55.1 L194.9 56.3 L198.3 58.0 L201.8 60.0 L205.2 62.3 L208.6 65.0 L212.1 67.8 L215.6 70.7 L219.0 73.8 L222.4 76.8 L225.9 79.7 L229.4 82.6 L232.8 85.3 L236.2 87.8 L239.7 90.1 L243.1 92.2 L246.6 94.1 L250.1 95.8 L253.5 97.3 L256.9 98.5 L260.4 99.6 L263.9 100.5 L267.3 101.2 L270.8 101.8 L274.2 102.3 L277.6 102.7 L281.1 103.0 L284.6 103.3 L288.0 103.4"/>
  <path class="priors-cut" d="M150.0 34 V104"/>
  <circle class="priors-ring" cx="150.0" cy="73.8" r="5"/>
  <text class="fig-note" x="81.5" y="58.0" text-anchor="end">no job</text>
  <text class="fig-text" x="210.5" y="58.0">job</text>
  <text class="fig-note" x="46.5" y="120.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="120.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="120.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="120.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="120.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="120.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="120.0" text-anchor="middle">10</text>
  <text class="fig-text" x="8.0" y="148.0">1 in 5 gets a job</text>
  <text class="fig-text" x="292.0" y="148.0" text-anchor="end">crossing at 7.69</text>
  <path class="fig-line" d="M10 234.5 H290 M46.5 234 v4 M81.0 234 v4 M115.5 234 v4 M150.0 234 v4 M184.5 234 v4 M219.0 234 v4 M253.5 234 v4"/>
  <path class="fig-line" d="M12.0 233.1 L15.5 232.8 L18.9 232.4 L22.3 231.9 L25.8 231.3 L29.2 230.5 L32.7 229.5 L36.2 228.3 L39.6 226.9 L43.0 225.2 L46.5 223.2 L49.9 220.9 L53.4 218.2 L56.8 215.2 L60.3 211.8 L63.8 208.1 L67.2 204.1 L70.7 199.7 L74.1 195.2 L77.6 190.4 L81.0 185.6 L84.4 180.8 L87.9 176.1 L91.3 171.5 L94.8 167.4 L98.2 163.6 L101.7 160.3 L105.2 157.7 L108.6 155.8 L112.1 154.6 L115.5 154.2 L118.9 154.6 L122.4 155.8 L125.8 157.7 L129.3 160.3 L132.8 163.6 L136.2 167.4 L139.7 171.5 L143.1 176.1 L146.6 180.8 L150.0 185.6 L153.4 190.4 L156.9 195.2 L160.3 199.7 L163.8 204.1 L167.2 208.1 L170.7 211.8 L174.2 215.2 L177.6 218.2 L181.1 220.9 L184.5 223.2 L187.9 225.2 L191.4 226.9 L194.9 228.3 L198.3 229.5 L201.8 230.5 L205.2 231.3 L208.6 231.9 L212.1 232.4 L215.6 232.8 L219.0 233.1 L222.4 233.3 L225.9 233.5 L229.4 233.7 L232.8 233.8 L236.2 233.8 L239.7 233.9 L243.1 233.9 L246.6 233.9 L250.1 234.0 L253.5 234.0 L256.9 234.0 L260.4 234.0 L263.9 234.0 L267.3 234.0 L270.8 234.0 L274.2 234.0 L277.6 234.0 L281.1 234.0 L284.6 234.0 L288.0 234.0"/>
  <path class="priors-job" d="M12.0 234.0 L15.5 234.0 L18.9 234.0 L22.3 234.0 L25.8 234.0 L29.2 234.0 L32.7 234.0 L36.2 234.0 L39.6 234.0 L43.0 234.0 L46.5 234.0 L49.9 234.0 L53.4 234.0 L56.8 234.0 L60.3 234.0 L63.8 234.0 L67.2 233.9 L70.7 233.9 L74.1 233.9 L77.6 233.8 L81.0 233.8 L84.4 233.7 L87.9 233.6 L91.3 233.5 L94.8 233.3 L98.2 233.1 L101.7 232.9 L105.2 232.6 L108.6 232.2 L112.1 231.8 L115.5 231.3 L118.9 230.7 L122.4 230.1 L125.8 229.3 L129.3 228.5 L132.8 227.5 L136.2 226.5 L139.7 225.4 L143.1 224.3 L146.6 223.1 L150.0 221.9 L153.4 220.7 L156.9 219.5 L160.3 218.4 L163.8 217.3 L167.2 216.4 L170.7 215.6 L174.2 214.9 L177.6 214.4 L181.1 214.2 L184.5 214.1 L187.9 214.2 L191.4 214.4 L194.9 214.9 L198.3 215.6 L201.8 216.4 L205.2 217.3 L208.6 218.4 L212.1 219.5 L215.6 220.7 L219.0 221.9 L222.4 223.1 L225.9 224.3 L229.4 225.4 L232.8 226.5 L236.2 227.5 L239.7 228.5 L243.1 229.3 L246.6 230.1 L250.1 230.7 L253.5 231.3 L256.9 231.8 L260.4 232.2 L263.9 232.6 L267.3 232.9 L270.8 233.1 L274.2 233.3 L277.6 233.5 L281.1 233.6 L284.6 233.7 L288.0 233.8"/>
  <path class="priors-old" d="M150.0 164 V234"/>
  <path class="priors-cut" d="M173.9 164 V234"/>
  <circle class="priors-ring" cx="173.9" cy="215.0" r="5"/>
  <text class="fig-note" x="67.5" y="188.0" text-anchor="end">no job</text>
  <text class="fig-text" x="210.5" y="210.0">job</text>
  <text class="fig-note" x="46.5" y="250.0" text-anchor="middle">4</text>
  <text class="fig-note" x="81.0" y="250.0" text-anchor="middle">5</text>
  <text class="fig-note" x="115.5" y="250.0" text-anchor="middle">6</text>
  <text class="fig-note" x="150.0" y="250.0" text-anchor="middle">7</text>
  <text class="fig-note" x="184.5" y="250.0" text-anchor="middle">8</text>
  <text class="fig-note" x="219.0" y="250.0" text-anchor="middle">9</text>
  <text class="fig-note" x="253.5" y="250.0" text-anchor="middle">10</text>
  <text class="fig-note" x="150.0" y="268.0" text-anchor="middle">CGPA</text>
</svg>
```
