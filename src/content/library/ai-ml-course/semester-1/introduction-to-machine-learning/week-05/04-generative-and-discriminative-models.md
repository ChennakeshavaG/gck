---
title: "Generative and discriminative models"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two ways a classifier can learn to pick a class: model each class, or model only the boundary."
---

In the [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/), the best class was the one with the largest [posterior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) $P(C_k \mid x)$, when every mistake counts the same. The probabilities there were given to us. Where does a model get $P(C_k \mid x)$ from? There are two routes, and they learn different things.

$C_k$ is class number $k$. In the running example, $C_1$ means "job" and $C_2$ means "no job." $x$ is the features of one candidate.

## Two ways to tell handwriting apart

Suppose two students want to tell the handwriting of Asha and Ravi apart.

The first student learns to write in both styles. Given a new page, they ask: which of the two styles would more likely produce this page? The second student learns only what differs between the two, for example that Asha loops the letter g and Ravi does not. Given a new page, the second student looks at the g.

Both students can name the writer. But only the first can also write a new page in either style. And only the first can say "this looks like neither of them," because the first student knows what each style looks like overall.

The first student is a **generative** model. The second is a **discriminative** model.

This analogy is not exact: a model learns numbers from rows of data, not a skill of the hand. But it captures the core difference in what each kind of model learns.

## The same candidates, two things learned

```figure
families
Eight candidates shown twice. Left: rings show where each class lies. Right: only the line between the classes.
```

The figure shows eight made-up candidates, four with a job (triangles, upper right) and four without (squares, lower left), with CGPA across and scaled IQ up. They are not the six candidates of the table further down. The same points appear in both panels.

On the left, the generative view: rings around each class show where its candidates lie. The model expects them to be most crowded at the centre (a cross) and to thin out further away. The rings are at one and two [standard deviations](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/). Nothing is drawn between the classes.

On the right, the discriminative view: only a [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) between the two classes. Nothing is said about where inside its own side a class lies.

```figure
routes
Two flows from training rows to a label. The generative route learns the likelihood and prior, then applies Bayes' rule. The discriminative route learns the posterior or the boundary directly.
```

The figure above outlines the two routes from training rows to a label. What is learned is highlighted. The generative route has one step more: Bayes' rule.

## The generative route: learn each class

A **generative model** learns how the features are spread inside each class, $p(x \mid C_k)$ (the [likelihood](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)), and how common each class is, $P(C_k)$ (the [prior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)). Together these give the joint distribution:

$$
p(x, C_k) = p(x \mid C_k)\,P(C_k)
$$

So it models the inputs as well as the label.

[Bayes' rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) then turns the joint into the posterior. A lowercase $p$ is used for a density (a feature that is a number on a scale) and an uppercase $P$ for a probability:

$$
\begin{aligned}
P(C_k \mid x)
&= \frac{p(x \mid C_k)\,P(C_k)}
       {p(x)}
\end{aligned}
$$

The [evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) $p(x)$ is how common this $x$ is over all classes: the numerators of all classes added up.

With $d$ features and $Y$ standing for the class, let $N$ be the numerator $P(X_1, \dots, X_d \mid Y)\,P(Y)$. The posterior is:

$$
\begin{aligned}
& P(Y \mid X_1, \dots, X_d) \\
& \quad = \frac{N}
              {P(X_1, \dots, X_d)}
\end{aligned}
$$

### Worked example: CGPA 7.5

Using the [two bell curves from the previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/), with one feature and made-up numbers: "no job" is a [bell curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) centred at 6, "job" is a bell curve centred at 8, both with standard deviation 1, and both priors are 0.5.

The likelihoods at CGPA 7.5 are 0.3521 for job and 0.1295 for no job. Multiply each by its prior of 0.5 to get the numerator of Bayes' rule: $0.3521 \times 0.5 = 0.1760$ for job and $0.1295 \times 0.5 = 0.0648$ for no job. The evidence is their sum: $0.1760 + 0.0648 = 0.2408$.

The posterior of job is:

$$
0.1760 / 0.2408 = 0.731
$$

This is above 0.5, so the prediction is "job."

### How the curves are learned from rows

If a bell shape is assumed, the numbers to learn are straightforward: the prior is the share of training rows in the class, the centre is the mean of the class's rows, and the spread is the standard deviation. This is mostly counting and averaging.

A small try, using the CGPA values of the [six candidates from the table in the previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/). Job: 5.5, 8, 9. No job: 5, 6, 7.5.

The priors are $3/6 = 0.5$ each. The centre for job is $22.5 / 3 = 7.5$. The centre for no job is $18.5 / 3 = 6.17$.

With one shared spread and equal priors, the decision boundary falls halfway between the two centres:

$$
(7.5 + 6.17) / 2 = 6.83
$$

Three rows per class is far too few to trust. This only shows the steps.

The bell shape is an assumption. If the real spread has another shape (two humps, a long tail), the posterior comes out wrong. Generative models may assume other shapes too, but every assumed shape is a commitment.

### Several features: Naive Bayes

Learning $p(x \mid C_k)$ for many features at once is hard when rows are few. [Naive Bayes](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) handles this by assuming that the features are [independent inside each class](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/), so the likelihood becomes a product with one factor per feature:

$$
\begin{aligned}
& P(x_1, \dots, x_d \mid C_k) \\
& \quad = P(x_1 \mid C_k) \\
& \quad \times \cdots \\
& \quad \times P(x_d \mid C_k)
\end{aligned}
$$

This product times $P(C_k)$ is not yet the posterior: it still needs to be divided by the evidence. But the evidence is the same divisor for every class, so when the goal is only to pick the class with the largest posterior, the division can be left out.

### Making new rows

The name "generative" comes from the fact that the model can generate rows.

Step 1: draw a class according to its prior. Step 2: draw $x$ from that class's curve.

By hand, with priors 0.5 and the bell curves above: a coin flip gives "job." A bell curve with centre 0 and spread 1 gives the random number 0.4. Scale it: $8 + 1 \times 0.4 = 8.4$. That is a new row: (CGPA 8.4, job). A second flip gives "no job," and the random number is $-1.2$: $6 + (-1.2) = 4.8$. Another new row: (CGPA 4.8, no job).

In Java:

```java
record Candidate(double cgpa, int job) {}

static Candidate make(Random r) {
  // the prior: half the candidates have a job
  int job = r.nextDouble() < 0.5 ? 1 : 0;
  // the likelihood: centre 8 or 6, spread 1
  double centre = job == 1 ? 8 : 6;
  double cgpa = centre + 1.0 * r.nextGaussian();
  return new Candidate(cgpa, job);
}
```

The call `nextGaussian()` returns a random number from the bell curve with centre 0 and spread 1. Run this 100,000 times and about half the rows will have a job, with their mean CGPA close to 8.

Rows made this way are called **synthetic data**. They are useful for creating more training rows or for running tests without real people's data. But they hold only what the model learned: a wrong assumed shape gives wrong rows.

### Seeing that a row is unlike every class

The evidence $p(x)$ is known too. For these two curves with equal priors, it is half of each curve's height, added together.

A question before looking at the answer: a candidate with CGPA 2. What does the posterior say, and should it be believed?

```figure
unlike
The curve of p(x) over CGPA. A candidate at 7.5 sits on the high part. A candidate at 2 sits on the floor.
```

The posterior of job at CGPA 2 is 0.00005. So the model says "no job," almost certain. But look at $p(2) = 0.00007$. At 7.5 it was 0.24, about 3,600 times as high. Only about 16 in a million candidates would have a CGPA of 2 or less under these curves.

The posterior compares the two classes only with each other. CGPA 2 is far from 8 and far from 6, but less far from 6, so "no job" wins. The evidence $p(x)$ tells a different story: this candidate fits neither class.

The rule is: flag a row when $p(x)$ is below a chosen limit. A person chooses the limit. Finding rare rows by estimating $p(x)$ is [outlier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) detection by **density estimation**.

This works only when the model can give the value of $p(x)$. Bell curves and Naive Bayes can. A [generative adversarial network](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) (GAN, two networks trained against each other) can make rows but gives no density.

### Examples of generative models

- **Naive Bayes**: classification.
- **Mixture of Gaussians**, also called a [Gaussian mixture model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): one bell curve per cluster, with no labels. This is a [clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) model.
- **Generative adversarial network** (GAN): makes new images and other data.

## The discriminative route: learn the difference

A **discriminative model** learns $P(C_k \mid x)$ directly, or only the boundary. It has no $p(x \mid C_k)$, no prior learned separately, and no Bayes' rule step. All the training effort goes to the one question asked: which class?

For a linear model with features $x_1, \dots, x_d$ and parameters $\theta_0, \dots, \theta_d$, the boundary is:

$$
\begin{aligned}
\theta_0 + \sum_i \theta_i x_i
  &\ge 0 : \text{ class } 1 \\
\theta_0 + \sum_i \theta_i x_i
  &< 0 : \text{ class } 0
\end{aligned}
$$

Worked with one feature: let $\theta_0 = -14$ and $\theta_1 = 2$. For CGPA 7.5: $-14 + 2 \times 7.5 = 1$, which is $\ge 0$, so class 1 (job). For CGPA 6: $-14 + 2 \times 6 = -2$, which is $< 0$, so class 0 (no job). The sum is 0 at CGPA 7: that is the boundary.

A straight boundary holds only for linear models. [Decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/), [nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), and neural networks can draw other shapes.

A discriminative model cannot make new rows, because it does not know how the rows of a class are spread. For the same reason, it cannot say that a row is unlike both classes.

### Examples of discriminative models

- **Logistic regression**, and a **neural network classifier** with a probability output: give a probability.
- **Support vector machine** (SVM): a basic SVM gives only a class or a side, not a probability. It looks for the boundary with the widest gap between the classes.
- **[Decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/)**: names a class, and can give a rough probability too (the share of each class in the leaf).
- **[k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)**: names a class, and can give a rough probability (the share among the $k$ neighbours).

Notice that some discriminative models give probabilities and some do not. The two families differ in what is learned, not in whether a probability comes out.

## A decision tree is discriminative too

A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) is a set of learned if/else questions, one feature each. It draws boundaries and stores nothing about how the rows of a class are spread.

Here is an example tree on the [six candidates from the previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/). $x_1$ is CGPA, $x_2$ is IQ scaled to 6 to 8. Job is 1, no job is 0.

| Row | CGPA, IQ | Job |
| --- | --- | --- |
| 1 | 5.5, 6.7 | 1 |
| 2 | 5, 7 | 0 |
| 3 | 8, 6 | 1 |
| 4 | 9, 7 | 1 |
| 5 | 6, 8 | 0 |
| 6 | 7.5, 7.3 | 0 |

The tree as rules, in Java:

```java
static int job(double cgpa, double iq) {
  if (cgpa > 6) {
    return iq >= 7 ? 1 : 0;
  } else {
    return iq >= 7 ? 0 : 1;
  }
}
```

Before looking at the figure, run the six rows through these rules yourself. How many does the tree get right?

```figure
tree
The decision tree on the six candidates. Triangles are job, squares are no job. Outlined shapes are wrong. Numbers show which row of the table ends in each leaf.
```

Row 1: CGPA 5.5 is not above 6, IQ 6.7 is below 7, so the tree returns 1. The label is 1: right. Row 2: not above 6, IQ 7 or more, returns 0. Label 0: right. Row 3: CGPA 8 is above 6, IQ 6 is below 7, returns 0. Label is 1: wrong. Row 4: above 6, IQ 7, returns 1. Label 1: right. Row 5: CGPA 6 is not above 6, IQ 8 is 7 or more, returns 0. Label 0: right. Row 6: above 6, IQ 7.3, returns 1. Label is 0: wrong.

Four of six right.

Try three new candidates. (CGPA 3, IQ 4): not above 6, IQ below 7, gives 1 (job). (CGPA 7, IQ 6): above 6, IQ below 7, gives 0 (no job). (CGPA 5.5, IQ 8): not above 6, IQ 7 or more, gives 0 (no job).

The candidate at (3, 4) gets "job," even though they are lower than every training row on both features. The tree does not notice: it only asks its two questions. This is what it means to have no model of how each class is spread.

This tree is made up to show the form. How a tree is grown from rows so that it fits them well is covered in the [week 7 posts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).

## Both routes can end at the same boundary

Take the same two bell curves with equal priors. The ratio of the posteriors simplifies because $p(x)$ cancels (it is the same denominator for both classes), the equal priors cancel, and because the two spreads are the same the constant in front of each bell curve cancels too. Only the exponents remain. Taking the natural logarithm:

$$
\begin{aligned}
& \ln \frac{P(C_1 \mid x)}
           {P(C_2 \mid x)} \\
&= \frac{(x-6)^2 - (x-8)^2}{2} \\
&= \frac{4x - 28}{2} \\
&= 2(x - 7)
\end{aligned}
$$

$\ln$ is the natural logarithm: it undoes raising $e$ to a power. The squares expand as $x^2 - 12x + 36$ minus $x^2 - 16x + 64$. The $x^2$ terms cancel because the two spreads are equal, leaving $4x - 28$.

The two posteriors add to 1. Call the posterior of job $P$. Then $P/(1-P) = e^{2(x-7)}$. Solving for $P$:

$$
\begin{aligned}
P(C_1 \mid x)
&= \frac{1}
        {1 + e^{-2(x-7)}}
\end{aligned}
$$

Check at CGPA 7.5: $2 \times 0.5 = 1$, so $1/(1 + e^{-1}) = 1/1.3679 = 0.731$. This is the same answer we got by Bayes' rule.

At CGPA 7: $1/(1 + 1) = 0.5$, the boundary.

```figure
scurve
Top: the two bell curves, crossing at CGPA 7. Bottom: the posterior of job, an S-shaped curve passing 0.5 at 7 and 0.731 at 7.5.
```

Now notice that $2(x - 7) = -14 + 2x$. Those are exactly the $\theta_0 = -14$ and $\theta_1 = 2$ from the discriminative example above. Logistic regression assumes this S-shaped curve from the start and learns $\theta_0$ and $\theta_1$ straight from the rows, with no bell curves. The posts later this week on logistic regression will show how.

The conditions for this result are specific: both classes must be bell curves with the same spread. With unequal spreads, the $x^2$ terms do not cancel, the curve takes a different shape, and there can be two boundaries instead of one. With unequal priors, the result is still an S, only shifted.

The implication does not run the other way. An S-shaped posterior does not prove that the classes are bell curves. Logistic regression assumes less than the generative model does.

On real rows the two routes usually give slightly different boundaries, even when both assumptions hold, because they fit different things.

## Side by side, and which to choose

| Generative | Discriminative |
| --- | --- |
| learns $p(x \mid C)$ and $P(C)$ | learns $P(C \mid x)$ or the boundary |
| can make new rows | cannot make new rows |
| can flag a row unlike all classes, if it gives $p(x)$ | cannot flag such a row |
| usually assumes a shape for each class | assumes no shape for each class |
| few rows: often good, if the shape is about right | few rows: often needs more |
| many rows, only the label matters: often less accurate | many rows, only the label matters: usually the choice |

When training rows are few, the assumed shape of a generative model leaves few numbers to learn. If the assumption is about right, that is a head start. The assumption is seldom exactly right, though, and more rows do not repair it. The discriminative model does not carry that assumption, so with many rows it is often the more accurate one.

These are tendencies, not laws. The practical advice is to try both and compare on rows kept out of training.

One clarification: "no shape for each class" does not mean no assumptions at all. Logistic regression, for example, assumes a straight boundary in the features it is given.

### Worked example: job applications

A company wants to sort job applications into good and bad. It also wants to find applicants who lie, as [outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), by density estimation. Which kind of classifier?

Sorting alone: either kind would do. But outlier detection by density estimation needs $p(x \mid y)$, the density of applications inside each class $y$. From the likelihoods and the priors, the evidence is:

$$
p(x) = \sum_y p(x \mid y)\,P(y)
$$

An outlier is an application with a very small density $p(x)$. A discriminative model learns only $P(y \mid x)$ and never has $p(x \mid y)$, so it cannot do this.

The answer is generative, because density estimation needs $p(x \mid y)$.

A caution: a small density says "unusual," not "lying." A person checks. And a lie that looks ordinary is not found this way.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x$ | "x": the features of one candidate |
| $C_k$ | "C k": class number $k$. $C_1$ job, $C_2$ no job |
| $p(x \mid C_k)$ | "p of x given C k": the likelihood, how $x$ is spread inside the class |
| $P(C_k)$ | "P of C k": the prior, how common the class is |
| $P(C_k \mid x)$ | "P of C k given x": the posterior |
| $p(x)$ | "p of x": the evidence, how common this $x$ is over all classes |
| $\theta_0, \theta_i$ | "theta nought, theta i": parameters of a linear boundary |
| $d$ | "d": the number of features |
| $\ln$ | "natural log": the power of $e$ that gives a number |

## What to remember

- A generative model learns each class ($p(x \mid C)$ and $P(C)$) and then uses Bayes' rule.
- A discriminative model learns $P(C \mid x)$ or the boundary directly.
- Only a generative model can make new rows. If it also gives a density, it can flag a row unlike every class.
- The split is about what is learned, not about whether a probability comes out.
- Equal-spread bell curves lead to the S-shaped curve of logistic regression.
- Only the label matters and rows are many: usually discriminative. Few rows and a believable shape: often generative. New rows, or outliers by density, wanted: generative.

## Test yourself

1. Sort into the two kinds: Naive Bayes, logistic regression, k-nearest neighbours, a decision tree, a Gaussian mixture model. Which one works without labels?

2. Using the curves of this post with equal priors, the likelihoods at CGPA 6.5 are 0.1295 for job and 0.3521 for no job. What is the posterior of job by Bayes' rule, and by the S-curve formula?

3. Priors 0.5, curves of this post. The class drawn is "no job" and the random number from the standard bell curve is 1.5. What new row is produced? Why can a decision tree not do this?

4. A hospital wants to sort scans into healthy and ill, and to be told when a scan looks like neither. It has 5,000 labelled scans. What does the second wish need?

5. Using the tree of this post, what labels does it give for (CGPA 6.5, IQ 7) and (CGPA 6, IQ 7)?

6. A colleague says: "This tree gives 0.8 for class 1, so it is generative." Is that right?

7. Draw from memory: two groups of points, twice. Add what a generative model learns to one drawing and what a discriminative model learns to the other.

> **Answers.**
>
> 1. Generative: Naive Bayes, Gaussian mixture model. Discriminative: logistic regression, k-nearest neighbours, decision tree. The Gaussian mixture model works without labels: it is a clustering model.
>
> 2. By Bayes' rule: $0.1295 \times 0.5 = 0.0648$ for job and $0.3521 \times 0.5 = 0.1760$ for no job. Evidence: $0.0648 + 0.1760 = 0.2408$. Posterior of job: $0.0648 / 0.2408 = 0.269$. By the S-curve: at 6.5, $2(6.5 - 7) = -1$, so $1/(1 + e^{1}) = 0.269$. Prediction: no job.
>
> 3. $6 + 1 \times 1.5 = 7.5$: the new row is (CGPA 7.5, no job). A decision tree stores questions and labels, not how the CGPA is spread in a class, so it cannot draw from a class's distribution.
>
> 4. A density $p(x)$, so a generative model that gives one (perhaps beside a discriminative model for the label).
>
> 5. (6.5, 7): CGPA above 6, IQ 7 or more, returns 1 (job). (6, 7): CGPA 6 is not above 6, IQ 7 or more, returns 0 (no job).
>
> 6. No. The 0.8 is the share of class 1 in the leaf, an estimate of $P(C \mid x)$. The tree has learned nothing about $p(x \mid C)$. A probability output does not make a model generative.
>
> 7. First drawing: rings around each group with a cross at its centre (what a generative model learns). Second drawing: a line between the two groups (what a discriminative model learns).

## Figures

```html figure=families
<svg viewBox="0 0 300 206" role="img" aria-label="The same eight candidates twice, CGPA across and scaled IQ up: four with a job, triangles at the upper right, and four without, squares at the lower left. Left, generative: rings round each class show where its candidates lie, with a cross at its centre. Right, discriminative: a single slanted line between the two classes, and nothing about where inside its side a class lies.">
  <style>.families-pt { fill: var(--muted); } .families-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .families-cross { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8.5" y="18.0">generative</text>
  <rect class="fig-box" x="8.5" y="28.5" width="136" height="136" rx="4"/>
  <ellipse class="families-ring" cx="45.8" cy="117.2" rx="14.0" ry="12.0"/>
  <ellipse class="families-ring" cx="45.8" cy="117.2" rx="28.1" ry="24.0"/>
  <path class="families-cross" d="M41.8 117.2 h8 M45.8 113.2 v8"/>
  <ellipse class="families-ring" cx="105.0" cy="74.8" rx="14.0" ry="12.0"/>
  <ellipse class="families-ring" cx="105.0" cy="74.8" rx="28.1" ry="24.0"/>
  <path class="families-cross" d="M101.0 74.8 h8 M105.0 70.8 v8"/>
  <rect class="families-pt" x="22.4" y="113.7" width="7.2" height="7.2"/>
  <path class="families-pt" d="M85.3 69.9 L89.9 78.4 L80.7 78.4 Z"/>
  <rect class="families-pt" x="40.0" y="130.7" width="7.2" height="7.2"/>
  <path class="families-pt" d="M102.8 86.9 L107.4 95.4 L98.2 95.4 Z"/>
  <rect class="families-pt" x="44.4" y="96.6" width="7.2" height="7.2"/>
  <path class="families-pt" d="M107.2 52.9 L111.8 61.4 L102.6 61.4 Z"/>
  <rect class="families-pt" x="61.9" y="113.7" width="7.2" height="7.2"/>
  <path class="families-pt" d="M124.8 69.9 L129.4 78.4 L120.2 78.4 Z"/>
  <text class="fig-note" x="45.8" y="154.7" text-anchor="middle">no job</text>
  <text class="fig-note" x="105.0" y="40.7" text-anchor="middle">job</text>
  <text class="fig-note" x="76.5" y="180.0" text-anchor="middle">across: CGPA</text>
  <text class="fig-text" x="155.5" y="18.0">discriminative</text>
  <rect class="fig-box" x="155.5" y="28.5" width="136" height="136" rx="4"/>
  <path class="families-ring" d="M280.7 155.5 L164.1 36.5"/>
  <rect class="families-pt" x="169.4" y="113.7" width="7.2" height="7.2"/>
  <path class="families-pt" d="M232.3 69.9 L236.9 78.4 L227.7 78.4 Z"/>
  <rect class="families-pt" x="187.0" y="130.7" width="7.2" height="7.2"/>
  <path class="families-pt" d="M249.8 86.9 L254.4 95.4 L245.2 95.4 Z"/>
  <rect class="families-pt" x="191.4" y="96.6" width="7.2" height="7.2"/>
  <path class="families-pt" d="M254.2 52.9 L258.8 61.4 L249.6 61.4 Z"/>
  <rect class="families-pt" x="208.9" y="113.7" width="7.2" height="7.2"/>
  <path class="families-pt" d="M271.8 69.9 L276.4 78.4 L267.2 78.4 Z"/>
  <text class="fig-note" x="192.8" y="154.7" text-anchor="middle">no job</text>
  <text class="fig-note" x="256.0" y="40.7" text-anchor="middle">job</text>
  <text class="fig-note" x="223.5" y="180.0" text-anchor="middle">across: CGPA</text>
  <text class="fig-note" x="8.5" y="196.0">up: IQ, scaled</text>
</svg>
```

```html figure=routes
<svg viewBox="0 0 300 258" role="img" aria-label="Two flows from training rows to a label. Generative: the rows give p(x | C) and P(C), Bayes' rule turns them into P(C | x), and that gives the label. Discriminative: the rows give P(C | x) or the boundary directly, and that gives the label.">
  <defs><marker id="routes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <text class="fig-text" x="76.0" y="18.0" text-anchor="middle">generative</text>
  <text class="fig-text" x="224.0" y="18.0" text-anchor="middle">discriminative</text>
  <rect id="routes-rowsl-box" class="fig-box" x="8.5" y="28.5" width="136" height="28" rx="4"/>
  <text class="fig-note" x="76.5" y="46.0" text-anchor="middle">training rows</text>
  <rect id="routes-rowsr-box" class="fig-box" x="156.5" y="28.5" width="136" height="28" rx="4"/>
  <text class="fig-note" x="224.5" y="46.0" text-anchor="middle">training rows</text>
  <rect id="routes-learnl-box" class="fig-box fig-focus" x="8.5" y="80.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="76.5" y="99.5" text-anchor="middle">learned:</text>
  <text class="fig-text" x="76.5" y="114.5" text-anchor="middle">p(x | C), P(C)</text>
  <rect id="routes-bayes-box" class="fig-box" x="8.5" y="150.5" width="136" height="46" rx="4"/>
  <text class="fig-note" x="76.5" y="169.5" text-anchor="middle">by Bayes' rule:</text>
  <text class="fig-note" x="76.5" y="184.5" text-anchor="middle">P(C | x)</text>
  <rect id="routes-learnr-box" class="fig-box fig-focus" x="156.5" y="150.5" width="136" height="46" rx="4"/>
  <text class="fig-text" x="224.5" y="169.5" text-anchor="middle">learned: P(C|x)</text>
  <text class="fig-text" x="224.5" y="184.5" text-anchor="middle">or the boundary</text>
  <rect id="routes-labl-box" class="fig-box" x="8.5" y="220.5" width="136" height="28" rx="4"/>
  <text class="fig-note" x="76.5" y="238.0" text-anchor="middle">label</text>
  <rect id="routes-labr-box" class="fig-box" x="156.5" y="220.5" width="136" height="28" rx="4"/>
  <text class="fig-note" x="224.5" y="238.0" text-anchor="middle">label</text>
  <path class="fig-line" d="M76.5 56.5 V80" marker-end="url(#routes-arrow)" data-to="routes-learnl-box"/>
  <path class="fig-line" d="M76.5 126.5 V150" marker-end="url(#routes-arrow)" data-to="routes-bayes-box"/>
  <path class="fig-line" d="M76.5 196.5 V220" marker-end="url(#routes-arrow)" data-to="routes-labl-box"/>
  <path class="fig-line" d="M224.5 56.5 V150" marker-end="url(#routes-arrow)" data-to="routes-learnr-box"/>
  <path class="fig-line" d="M224.5 196.5 V220" marker-end="url(#routes-arrow)" data-to="routes-labr-box"/>
</svg>
```

```html figure=tree
<svg viewBox="0 0 300 242" role="img" aria-label="A decision tree on the six candidates. First question: CGPA above 6? If yes, IQ 7 or more gives job (row 4 right, row 6 wrong) and IQ below 7 gives no job (row 3 wrong). If no, IQ 7 or more gives no job (rows 2 and 5 right) and IQ below 7 gives job (row 1 right). Four of six are right.">
  <style>.tree-ok { fill: var(--muted); } .tree-wrong { fill: none; stroke: var(--accent); stroke-width: 1.8; }</style>
  <defs><marker id="tree-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <rect id="tree-root-box" class="fig-box" x="104.5" y="8.5" width="92" height="28" rx="4"/>
  <text class="fig-text" x="150.5" y="26.0" text-anchor="middle">CGPA &gt; 6?</text>
  <rect id="tree-il-box" class="fig-box" x="26.5" y="78.5" width="98" height="28" rx="4"/>
  <text class="fig-text" x="75.5" y="96.0" text-anchor="middle">IQ &gt;= 7?</text>
  <rect id="tree-ir-box" class="fig-box" x="176.5" y="78.5" width="98" height="28" rx="4"/>
  <text class="fig-text" x="225.5" y="96.0" text-anchor="middle">IQ &gt;= 7?</text>
  <path class="fig-line" d="M130.5 36.5 L75.5 78" marker-end="url(#tree-arrow)" data-to="tree-il-box"/>
  <path class="fig-line" d="M170.5 36.5 L225.5 78" marker-end="url(#tree-arrow)" data-to="tree-ir-box"/>
  <text class="fig-note" x="92.0" y="56.0" text-anchor="end">yes</text>
  <text class="fig-note" x="209.0" y="56.0">no</text>
  <rect id="tree-leaf0-box" class="fig-box" x="8.5" y="148.5" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M55.5 106.5 L41.5 148" marker-end="url(#tree-arrow)" data-to="tree-leaf0-box"/>
  <text class="fig-note" x="40.0" y="128.0" text-anchor="end">yes</text>
  <text class="fig-text" x="41.5" y="164.0" text-anchor="middle">job</text>
  <path class="tree-ok" d="M28.5 175.2 L34.0 185.4 L23.0 185.4 Z"/>
  <text class="fig-note" x="28.5" y="203.0" text-anchor="middle">4</text>
  <rect class="tree-wrong" x="50.0" y="176.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="54.5" y="203.0" text-anchor="middle">6</text>
  <rect id="tree-leaf1-box" class="fig-box" x="81.5" y="148.5" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M95.5 106.5 L114.5 148" marker-end="url(#tree-arrow)" data-to="tree-leaf1-box"/>
  <text class="fig-note" x="113.5" y="128.0">no</text>
  <text class="fig-text" x="114.5" y="164.0" text-anchor="middle">no job</text>
  <path class="tree-wrong" d="M114.5 175.2 L120.0 185.4 L109.0 185.4 Z"/>
  <text class="fig-note" x="114.5" y="203.0" text-anchor="middle">3</text>
  <rect id="tree-leaf2-box" class="fig-box" x="153.5" y="148.5" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M205.5 106.5 L186.5 148" marker-end="url(#tree-arrow)" data-to="tree-leaf2-box"/>
  <text class="fig-note" x="187.5" y="128.0" text-anchor="end">yes</text>
  <text class="fig-text" x="186.5" y="164.0" text-anchor="middle">no job</text>
  <rect class="tree-ok" x="169.0" y="176.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="173.5" y="203.0" text-anchor="middle">2</text>
  <rect class="tree-ok" x="195.0" y="176.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="199.5" y="203.0" text-anchor="middle">5</text>
  <rect id="tree-leaf3-box" class="fig-box" x="226.5" y="148.5" width="66" height="64" rx="4"/>
  <path class="fig-line" d="M245.5 106.5 L259.5 148" marker-end="url(#tree-arrow)" data-to="tree-leaf3-box"/>
  <text class="fig-note" x="261.0" y="128.0">no</text>
  <text class="fig-text" x="259.5" y="164.0" text-anchor="middle">job</text>
  <path class="tree-ok" d="M259.5 175.2 L265.0 185.4 L254.0 185.4 Z"/>
  <text class="fig-note" x="259.5" y="203.0" text-anchor="middle">1</text>
  <text class="fig-note" x="8.0" y="232.0">outline: wrong. numbers: rows</text>
</svg>
```

```html figure=scurve
<svg viewBox="0 0 300 304" role="img" aria-label="Two charts over one CGPA axis from 3 to 11. Above: the bell curves of no job, centred at 6, and of job, centred at 8, crossing at 7. Below: the posterior of job, an S-shaped curve that rises from near 0, passes 0.5 at 7 and 0.731 at 7.5, and flattens near 1.">
  <style>.scurve-job { fill: none; stroke: var(--fg); stroke-width: 1.5; } .scurve-s { fill: none; stroke: var(--accent); stroke-width: 2; } .scurve-cut { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .scurve-dot { fill: var(--accent); }</style>
  <path class="scurve-cut" d="M162.0 38 V138 M162.0 164 V262"/>
  <text class="fig-text" x="8.0" y="18.0">learned: CGPA in each class</text>
  <path class="fig-line" d="M34.0 123.1 L37.2 122.7 L40.4 122.3 L43.6 121.8 L46.8 121.1 L50.0 120.3 L53.2 119.3 L56.4 118.1 L59.6 116.6 L62.8 114.8 L66.0 112.7 L69.2 110.2 L72.4 107.4 L75.6 104.2 L78.8 100.7 L82.0 96.8 L85.2 92.6 L88.4 88.0 L91.6 83.2 L94.8 78.3 L98.0 73.2 L101.2 68.1 L104.4 63.2 L107.6 58.4 L110.8 54.0 L114.0 50.1 L117.2 46.7 L120.4 43.9 L123.6 41.9 L126.8 40.6 L130.0 40.2 L133.2 40.6 L136.4 41.9 L139.6 43.9 L142.8 46.7 L146.0 50.1 L149.2 54.0 L152.4 58.4 L155.6 63.2 L158.8 68.1 L162.0 73.2 L165.2 78.3 L168.4 83.2 L171.6 88.0 L174.8 92.6 L178.0 96.8 L181.2 100.7 L184.4 104.2 L187.6 107.4 L190.8 110.2 L194.0 112.7 L197.2 114.8 L200.4 116.6 L203.6 118.1 L206.8 119.3 L210.0 120.3 L213.2 121.1 L216.4 121.8 L219.6 122.3 L222.8 122.7 L226.0 123.1 L229.2 123.3 L232.4 123.5 L235.6 123.6 L238.8 123.7 L242.0 123.8 L245.2 123.9 L248.4 123.9 L251.6 123.9 L254.8 124.0 L258.0 124.0 L261.2 124.0 L264.4 124.0 L267.6 124.0 L270.8 124.0 L274.0 124.0 L277.2 124.0 L280.4 124.0 L283.6 124.0 L286.8 124.0 L290.0 124.0"/>
  <path class="scurve-job" d="M34.0 124.0 L37.2 124.0 L40.4 124.0 L43.6 124.0 L46.8 124.0 L50.0 124.0 L53.2 124.0 L56.4 124.0 L59.6 124.0 L62.8 124.0 L66.0 124.0 L69.2 124.0 L72.4 123.9 L75.6 123.9 L78.8 123.9 L82.0 123.8 L85.2 123.7 L88.4 123.6 L91.6 123.5 L94.8 123.3 L98.0 123.1 L101.2 122.7 L104.4 122.3 L107.6 121.8 L110.8 121.1 L114.0 120.3 L117.2 119.3 L120.4 118.1 L123.6 116.6 L126.8 114.8 L130.0 112.7 L133.2 110.2 L136.4 107.4 L139.6 104.2 L142.8 100.7 L146.0 96.8 L149.2 92.6 L152.4 88.0 L155.6 83.2 L158.8 78.3 L162.0 73.2 L165.2 68.1 L168.4 63.2 L171.6 58.4 L174.8 54.0 L178.0 50.1 L181.2 46.7 L184.4 43.9 L187.6 41.9 L190.8 40.6 L194.0 40.2 L197.2 40.6 L200.4 41.9 L203.6 43.9 L206.8 46.7 L210.0 50.1 L213.2 54.0 L216.4 58.4 L219.6 63.2 L222.8 68.1 L226.0 73.2 L229.2 78.3 L232.4 83.2 L235.6 88.0 L238.8 92.6 L242.0 96.8 L245.2 100.7 L248.4 104.2 L251.6 107.4 L254.8 110.2 L258.0 112.7 L261.2 114.8 L264.4 116.6 L267.6 118.1 L270.8 119.3 L274.0 120.3 L277.2 121.1 L280.4 121.8 L283.6 122.3 L286.8 122.7 L290.0 123.1"/>
  <path class="fig-line" d="M34 124.5 H290"/>
  <text class="fig-note" x="92.0" y="66.0" text-anchor="end">no job</text>
  <text class="fig-text" x="232.0" y="66.0">job</text>
  <text class="fig-text" x="8.0" y="154.0">by Bayes' rule: P(job | x)</text>
  <path class="fig-line" d="M34 262.5 H290 M34.5 172 V262 M30 172.5 h4 M30 217.5 h4 M34.0 262 v4 M66.0 262 v4 M98.0 262 v4 M130.0 262 v4 M162.0 262 v4 M194.0 262 v4 M226.0 262 v4 M258.0 262 v4 M290.0 262 v4"/>
  <path class="scurve-s" d="M34.0 262.0 L37.2 262.0 L40.4 262.0 L43.6 261.9 L46.8 261.9 L50.0 261.9 L53.2 261.9 L56.4 261.9 L59.6 261.9 L62.8 261.8 L66.0 261.8 L69.2 261.7 L72.4 261.7 L75.6 261.6 L78.8 261.5 L82.0 261.4 L85.2 261.3 L88.4 261.1 L91.6 260.9 L94.8 260.7 L98.0 260.4 L101.2 260.0 L104.4 259.6 L107.6 259.1 L110.8 258.5 L114.0 257.7 L117.2 256.8 L120.4 255.8 L123.6 254.5 L126.8 253.0 L130.0 251.3 L133.2 249.2 L136.4 246.9 L139.6 244.2 L142.8 241.2 L146.0 237.8 L149.2 234.1 L152.4 230.1 L155.6 225.9 L158.8 221.5 L162.0 217.0 L165.2 212.5 L168.4 208.1 L171.6 203.9 L174.8 199.9 L178.0 196.2 L181.2 192.8 L184.4 189.8 L187.6 187.1 L190.8 184.8 L194.0 182.7 L197.2 181.0 L200.4 179.5 L203.6 178.2 L206.8 177.2 L210.0 176.3 L213.2 175.5 L216.4 174.9 L219.6 174.4 L222.8 174.0 L226.0 173.6 L229.2 173.3 L232.4 173.1 L235.6 172.9 L238.8 172.7 L242.0 172.6 L245.2 172.5 L248.4 172.4 L251.6 172.3 L254.8 172.3 L258.0 172.2 L261.2 172.2 L264.4 172.1 L267.6 172.1 L270.8 172.1 L274.0 172.1 L277.2 172.1 L280.4 172.1 L283.6 172.0 L286.8 172.0 L290.0 172.0"/>
  <text class="fig-note" x="27.0" y="266.0" text-anchor="end">0</text>
  <text class="fig-note" x="27.0" y="221.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="27.0" y="176.0" text-anchor="end">1</text>
  <circle class="scurve-dot" cx="178.0" cy="196.2" r="4"/>
  <text class="fig-text" x="188.0" y="205.2">0.731 at 7.5</text>
  <text class="fig-note" x="34.0" y="279.0" text-anchor="middle">3</text>
  <text class="fig-note" x="66.0" y="279.0" text-anchor="middle">4</text>
  <text class="fig-note" x="98.0" y="279.0" text-anchor="middle">5</text>
  <text class="fig-note" x="130.0" y="279.0" text-anchor="middle">6</text>
  <text class="fig-note" x="162.0" y="279.0" text-anchor="middle">7</text>
  <text class="fig-note" x="194.0" y="279.0" text-anchor="middle">8</text>
  <text class="fig-note" x="226.0" y="279.0" text-anchor="middle">9</text>
  <text class="fig-note" x="258.0" y="279.0" text-anchor="middle">10</text>
  <text class="fig-note" x="290.0" y="279.0" text-anchor="middle">11</text>
  <text class="fig-note" x="34.0" y="295.0">across: CGPA</text>
</svg>
```

```html figure=unlike
<svg viewBox="0 0 300 178" role="img" aria-label="The curve of p(x), both classes together, over CGPA from 1 to 11. It is high, about 0.24, between 6.5 and 7.5 and nearly 0 below 3. A new candidate at 7.5 has p(x) = 0.24. A new candidate at 2 has p(x) = 0.00007.">
  <style>.unlike-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .unlike-far { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .unlike-near { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8.0" y="18.0">p(x): how common each CGPA is</text>
  <path class="unlike-curve" d="M10.0 134.0 L12.8 134.0 L15.6 134.0 L18.4 134.0 L21.2 134.0 L24.0 134.0 L26.8 134.0 L29.6 134.0 L32.4 134.0 L35.2 134.0 L38.0 134.0 L40.8 134.0 L43.6 133.9 L46.4 133.9 L49.2 133.9 L52.0 133.8 L54.8 133.8 L57.6 133.7 L60.4 133.5 L63.2 133.3 L66.0 133.1 L68.8 132.8 L71.6 132.4 L74.4 131.9 L77.2 131.3 L80.0 130.5 L82.8 129.5 L85.6 128.3 L88.4 126.9 L91.2 125.2 L94.0 123.2 L96.8 120.8 L99.6 118.2 L102.4 115.1 L105.2 111.7 L108.0 107.9 L110.8 103.8 L113.6 99.4 L116.4 94.7 L119.2 89.8 L122.0 84.7 L124.8 79.6 L127.6 74.5 L130.4 69.5 L133.2 64.6 L136.0 60.1 L138.8 55.9 L141.6 52.1 L144.4 48.7 L147.2 45.8 L150.0 43.4 L152.8 41.5 L155.6 40.0 L158.4 38.9 L161.2 38.2 L164.0 37.7 L166.8 37.4 L169.6 37.3 L172.4 37.2 L175.2 37.2 L178.0 37.2 L180.8 37.2 L183.6 37.2 L186.4 37.3 L189.2 37.4 L192.0 37.7 L194.8 38.2 L197.6 38.9 L200.4 40.0 L203.2 41.5 L206.0 43.4 L208.8 45.8 L211.6 48.7 L214.4 52.1 L217.2 55.9 L220.0 60.1 L222.8 64.6 L225.6 69.5 L228.4 74.5 L231.2 79.6 L234.0 84.7 L236.8 89.8 L239.6 94.7 L242.4 99.4 L245.2 103.8 L248.0 107.9 L250.8 111.7 L253.6 115.1 L256.4 118.2 L259.2 120.8 L262.0 123.2 L264.8 125.2 L267.6 126.9 L270.4 128.3 L273.2 129.5 L276.0 130.5 L278.8 131.3 L281.6 131.9 L284.4 132.4 L287.2 132.8 L290.0 133.1"/>
  <path class="fig-line" d="M10 134.5 H290 M10.0 134 v4 M38.0 134 v4 M66.0 134 v4 M94.0 134 v4 M122.0 134 v4 M150.0 134 v4 M178.0 134 v4 M206.0 134 v4 M234.0 134 v4 M262.0 134 v4 M290.0 134 v4"/>
  <circle class="unlike-near" cx="192.0" cy="37.7" r="4.5"/>
  <circle class="unlike-far" cx="38.0" cy="134.0" r="4.5"/>
  <path class="fig-line" d="M38.0 128 V104"/>
  <text class="fig-text" x="14.0" y="82.0">new, at 2:</text>
  <text class="fig-text" x="14.0" y="97.0">0.00007</text>
  <text class="fig-note" x="203.0" y="36.7">new: 0.24</text>
  <text class="fig-note" x="10.0" y="151.0" text-anchor="middle">1</text>
  <text class="fig-note" x="38.0" y="151.0" text-anchor="middle">2</text>
  <text class="fig-note" x="66.0" y="151.0" text-anchor="middle">3</text>
  <text class="fig-note" x="94.0" y="151.0" text-anchor="middle">4</text>
  <text class="fig-note" x="122.0" y="151.0" text-anchor="middle">5</text>
  <text class="fig-note" x="150.0" y="151.0" text-anchor="middle">6</text>
  <text class="fig-note" x="178.0" y="151.0" text-anchor="middle">7</text>
  <text class="fig-note" x="206.0" y="151.0" text-anchor="middle">8</text>
  <text class="fig-note" x="234.0" y="151.0" text-anchor="middle">9</text>
  <text class="fig-note" x="262.0" y="151.0" text-anchor="middle">10</text>
  <text class="fig-note" x="290.0" y="151.0" text-anchor="middle">11</text>
  <text class="fig-note" x="10.0" y="168.0">across: CGPA</text>
</svg>
```
