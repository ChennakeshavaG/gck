# Facts for "Classification as a decision"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
Earlier posts:
- classification, regression, a threshold on one feature, decision boundary: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- training, testing, when a model is good enough, the workflow: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- min-max scaling, also onto a range other than 0 to 1: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- three kinds of target (class, number, probability): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/
- normal distribution (bell curve), standard deviation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- hard and soft clustering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- prior, likelihood, evidence, posterior in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- the multiplication rule for a joint probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/

Later, name without a link: the next post of this week, on the two ways to get the probability (generative and discriminative models).

## What problem this solves
- a model gives a probability for each class. a class still has to be chosen. how? and why are some mistakes unavoidable, whatever the choice?

## The target is a class
- regression: predicts a number on a scale. classification: predicts a label from a fixed list. both supervised: the right answer is known for the training rows (link)
- two labels: **binary classification**, $y \in \{0, 1\}$. more than two: **multi-class classification**
- running example, used again in later posts: six candidates after an interview. $x_1$ = CGPA. $x_2$ = IQ, scaled. $y$ = 1 job offered, 0 not offered

| Row | CGPA $x_1$ | IQ $x_2$ | Job $y$ |
| --- | --- | --- | --- |
| 1 | 5.5 | 6.7 | 1 |
| 2 | 5 | 7 | 0 |
| 3 | 8 | 6 | 1 |
| 4 | 9 | 7 | 1 |
| 5 | 6 | 8 | 0 |
| 6 | 7.5 | 7.3 | 0 |

- raw IQ of rows 1 to 6: 100, 105, 90, 105, 120, 110. raw range 90 to 120 brought onto 6 to 8 with min-max scaling (link), so that it is of the same size as CGPA
- min-max: $(x - x_{\min})/(x_{\max} - x_{\min})$ gives 0 to 1. times the new width 2, plus the new start 6: $6 + 2\,(\text{IQ} - 90)/30$
- raw 100: $10/30 = 0.333$, then $6 + 2 \times 0.333 = 6.67$, written 6.7. raw 110: 7.33, written 7.3
- why scale: with columns on very different scales gradient descent usually needs more steps
- third kind of target: a probability between 0 and 1 (link). many classifiers produce this first, then a class
- small example: probability of class A 0.3, of class B 0.7. add to 1. point goes to B, the larger one. the two probabilities themselves = a soft answer, as in soft clustering (link). picking B = the hard answer

## Two stages: find the probability, then decide. Figure `stages`
- **inference stage** (also learning, or induction): from the training rows, learn how probable each class is. either the joint probability $p(x, C_k)$, or the posterior $P(C_k \mid x)$
- $C_k$: class number $k$. here $C_1$ = job ($y = 1$), $C_2$ = no job ($y = 0$)
- $p(x, C_k)$: joint: this $x$ and this class together. $P(C_k \mid x)$: the class, given this $x$
- **decision stage** (also deduction): apply the model to a candidate, turn the probability into a label
- **decision theory**: how to make that choice well, once the probabilities are known
- between the two stages: rows split into training and test part. training and test errors both acceptable, no sign of overfitting or underfitting: model is frozen, its parameters no longer change (link, workflow)
- new rows get the same pre-processing as the training rows: the same 90 and 120 in the IQ formula, not new ones
- candidates waiting for a label, $(x_1, x_2)$: (3, 4), (7, 6), (5.5, 8)
- a trained model's probabilities for the six rows, and the label from a cut at 0.5 ("1 when the probability is 0.5 or more"):

| Row | $P(\text{job} \mid x)$ | Label at 0.5 | True $y$ |
| --- | --- | --- | --- |
| 1 | 0.80 | 1 | 1 |
| 2 | 0.40 | 0 | 0 |
| 3 | 0.75 | 1 | 1 |
| 4 | 0.95 | 1 | 1 |
| 5 | 0.35 | 0 | 0 |
| 6 | 0.40 | 0 | 0 |

- probabilities are given here. how a model finds them: later posts
- row 2 as a vector: $x = (5, 7)$. $P(\text{job} \mid x) = 0.4$, so $P(\text{no job} \mid x) = 0.6$. larger one: no job, label 0
- all six right at 0.5
- `stages`: top: six training rows into a model. bottom: candidate (5, 7) into the same model, probability 0.4, cut at 0.5, label 0

### Worked example: another cut
- question to the reader first: same probabilities, cut at 0.78. which rows get 1?
- 0.80 and 0.95 reach 0.78: rows 1 and 4 get 1. rows 2, 3, 5, 6 get 0
- row 3 has 0.75, below 0.78, true label 1: now a mistake. 5 of 6 right
- the model did not change. only the decision did. so the stages can be set separately
- a high cut can still be wanted, when a wrong offer costs much more than a missed candidate

## A rule cuts the line into regions. Figure `cutline`
- one feature only, CGPA, so that it can be drawn on a line. rule: job if CGPA > 7, else no job
- **decision region** $R_k$: all the $x$ values that are given to class $C_k$. here $R_1$ = everything above 7 (job), $R_2$ = 7 and below (no job)
- **decision boundary**: the edge between regions (link). with one feature and one cut: a single point, 7
- **mistake**, or misclassification: an $x$ whose true class is one class lies in the region of another
- rule on the six rows: 5 no, 5.5 no, 6 no, 7.5 job, 8 job, 9 job. four right. wrong: row 1 (5.5, had a job) and row 6 (7.5, had no job)
- question to the reader before the figure: can another cut get all six right?
- `cutline`: two copies of the CGPA axis. triangles: job. squares: no job. outline: wrong. tinted side: called job. cut at 7: 2 wrong. cut at 7.75: 1 wrong
- answer: no. any cut from 7.5 up to just below 8 leaves one mistake, row 1. the best any single cut does here. row 1 (5.5, job) lies below row 5 (6, no job) and row 6 (7.5, no job): a cut that calls 5.5 a job calls 6 and 7.5 a job too
- rule on the three new candidates: CGPA 3, 7 and 5.5: all no job. 7 is not greater than 7
- with two features the table's probabilities, cut at 0.5, got all six right: the second feature helped

## Two overlapping curves
- six rows are few. think of a very large number of candidates: count how many have each CGPA, separately for job and no job. two humps
- made-up curves, chosen for easy numbers, not fitted to the six rows: no job = bell curve centred at 6. job = bell curve centred at 8. both standard deviation 1. half of the candidates in each class
- bell curve = normal distribution (link)
- curve drawn for class $k$: the joint $p(x, C_k) = p(x \mid C_k)\,P(C_k)$ (multiplication rule, link). $p(x \mid C_k)$ = how CGPA is spread inside the class, area 1. $P(C_k)$ = share of the class, 0.5. so each drawn curve has area 0.5, both together 1
- height of a curve at one $x$ is not a probability. an area under it is: the share of all candidates in that class with CGPA in that stretch
- small $p$ for heights (densities), capital $P$ for probabilities
- curves overlap: some with CGPA below 7 have a job, some above 7 have none

## The probability of a mistake. Figure `twocurves`
- cut at 7. two kinds of mistake:
  - job missed: has a job in truth, lies in $R_2$, called no job
  - wrongly offered: has no job in truth, lies in $R_1$, called job

$$
\begin{aligned}
p(\text{mistake}) = {} & \int_{R_1} p(x, C_2)\,dx \\
& + \int_{R_2} p(x, C_1)\,dx
\end{aligned}
$$

- integral = area under a curve. $\int_{R_1}$: only the part of the area that lies above region $R_1$
- first term: no-job curve over the job region = wrongly offered. second: job curve over the no-job region = job missed
- `twocurves`: both curves, cut at 7, the two areas shaded, 0.079 each
- $0.0793 + 0.0793 = 0.1587$ (unrounded sum). in 1,000 candidates about 159 mistakes, about 79 of each kind
- also called the **misclassification rate**, when measured as the share of rows that are wrong
- question worth asking: do these limits leave out part of each curve? yes, on purpose. job curve over $R_1$ and no-job curve over $R_2$ = the candidates classified correctly. $1 - 0.1587 = 0.8413$

## The best boundary is where the curves cross. Figure `cuts`
- question to the reader first: move the cut from 7 to 8. one kind of mistake falls, one rises. does the total fall?

| Cut | Job missed | Wrongly offered | p(mistake) |
| --- | --- | --- | --- |
| 6 | 0.0114 | 0.2500 | 0.2614 |
| 7 | 0.0793 | 0.0793 | 0.1587 |
| 8 | 0.2500 | 0.0114 | 0.2614 |

- cuts at 6.5 and 7.5: 0.1877 each
- `cuts`: same curves three times. grey = area under both curves, 0.159, same in every panel. accent = extra area, 0.103, for a cut at 6 or 8. none at 7
- 7 to 8: wrongly offered falls by 0.068, job missed rises by 0.171. net 0.1027 more. between 7 and 8 the job curve is the higher one, and those candidates are now called no job
- **optimal decision boundary** $x_0 = \arg\min p(\text{mistake})$: the cut with the smallest probability of a mistake. "arg min" = the input at which the smallest value is reached, not that value. here $x_0 = 7$. any other cut, such as $\hat{x} = 8$, is a decision boundary too, only a worse one
- condition: curves that cross once, as here (same spread). curves that cross twice, as bell curves of different spread usually do: best regions need two boundaries, one class in the middle
- condition: every mistake counts the same. if one kind costs more, the best cut moves away from the crossing (deeper)
- grey area 0.1587: no cut removes it. the classes overlap in this feature: at the same CGPA some have a job and some do not. a further or better feature can lower it. the CGPA alone cannot
- regression makes a cost small. here the quantity made small is the probability of a mistake

## Choose the class with the larger posterior
- same result without drawing a boundary: at each $x$, whichever class is not chosen is the mistake made there. so choose the class with the higher curve, and the lower one is what is lost
- higher curve = larger posterior:

$$
\begin{aligned}
& p(x, C_1) > p(x, C_2) \\
\Leftrightarrow\ & P(C_1 \mid x)\,p(x) > P(C_2 \mid x)\,p(x) \\
\Leftrightarrow\ & P(C_1 \mid x) > P(C_2 \mid x)
\end{aligned}
$$

- line 2: each joint written as posterior times $p(x)$. line 3: $p(x)$ is the same on both sides and positive (where candidates exist), so dividing by it keeps the inequality
- **rule**: give each $x$ to the class with the largest posterior $P(C_k \mid x)$. smallest possible probability of a mistake, if the probabilities are the true ones and every mistake counts the same. holds for any number of classes
- a model's probabilities are estimates: rule then only as good as the estimates
- two classes: posteriors add to 1, so the larger one is the one above 0.5. this is where the cut at 0.5 comes from. exactly 0.5: a tie, either class gives the same probability of a mistake
- three classes with posteriors 0.40, 0.35, 0.25: the first is chosen, although it is below 0.5
- two ways to classify, same aim: fix a boundary and look at the side, or compare posteriors at the point. with the true probabilities and the best boundary they give the same labels
- is the posterior just the conditional probability $P(C \mid x)$? yes: the class given the data. Bayes' rule (link):

$$
P(C_k \mid x) = \frac{p(x \mid C_k)\,P(C_k)}{p(x)}
$$

- posterior = likelihood times prior, over evidence. likelihood $p(x \mid C_k)$: how common this $x$ is inside the class. prior $P(C_k)$: how common the class is before $x$ is seen. evidence $p(x)$: how common this $x$ is over all classes, $p(x) = p(x, C_1) + p(x, C_2)$

### Worked example: CGPA 7.5
- likelihoods: job $p(7.5 \mid C_1) = 0.3521$, no job $p(7.5 \mid C_2) = 0.1295$ (heights of bell curves half a unit from 8, and 1.5 from 6)
- times the priors 0.5: 0.1760 and 0.0648. evidence: their sum 0.2408
- posterior of job: $0.1760 / 0.2408 = 0.731$. no job 0.269. choose job
- equal priors cancel: $0.3521 / (0.3521 + 0.1295) = 0.731$. only when the priors are equal
- same way: at 7 the posterior of job is 0.5, the boundary. at 6.5 it is 0.269, no job

## When one class is rarer, the boundary moves. Figure `priors`
- same two bell curves inside each class. now only 20% of candidates get a job: $P(C_1) = 0.2$, $P(C_2) = 0.8$
- job curve scaled by 0.2, no-job curve by 0.8. at 7 the likelihoods are equal, so the no-job curve is four times as high there. posterior of job at 7: 0.2, not 0.5. choose no job
- curves now cross further right: where the job likelihood is four times the other. ratio of the likelihoods here is $e^{2(x-7)}$. $e^{2(x-7)} = 4$ gives $x = 7 + \ln(4)/2 = 7.69$. $\ln$ = natural logarithm
- where the ratio comes from (deeper): bell curves of spread 1: $e^{-(x-8)^2/2}$ over $e^{-(x-6)^2/2}$. exponent: $((x-6)^2 - (x-8)^2)/2 = 2x - 14$
- mistakes with the cut at 7.69: 0.112. with the cut left at 7: 0.159
- `priors`: top: half get a job, crossing at 7. bottom: 1 in 5, crossing at 7.69, dashed line = the old place
- a rarer class needs stronger evidence from $x$ before it is chosen
- check with 7.5: likelihoods as before, priors 0.2 and 0.8: $0.0704 / (0.0704 + 0.1036) = 0.405$. below 0.5: now no job. with equal priors it was 0.731, job

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x$ | "x": the features of one candidate, here often only the CGPA |
| $y$ | "y": the true label, 1 job, 0 no job |
| $C_k$ | "C k": class number $k$. $C_1$ job, $C_2$ no job |
| $R_k$ | "R k": the decision region of class $C_k$ |
| $p(x, C_k)$ | "p of x and C k": the joint, height of the curve of class $k$ at $x$ |
| $p(x \mid C_k)$ | "p of x given C k": the likelihood |
| $P(C_k)$ | "P of C k": the prior, the share of the class |
| $P(C_k \mid x)$ | "P of C k given x": the posterior |
| $p(x)$ | "p of x": the evidence |
| $x_0$ | "x nought": the optimal boundary |
| $\hat{x}$ | "x hat": any chosen boundary |
| $\arg\min$ | "arg min": the input that gives the smallest value |

## To remember
- classification: a label from a fixed list. two stages: find the probability, then decide
- a rule divides the inputs into decision regions. the edge = the decision boundary
- p(mistake) = each class's area lying in the other class's region, added up
- smallest where the curves cross (when they cross once), and the area under both curves always remains
- same rule at a point: choose the largest posterior. two classes: above 0.5
- rarer class: the boundary moves so that its region shrinks
- all of this with mistakes that count the same

## Test yourself
1. five candidates with $P(\text{job} \mid x)$ = 0.55, 0.62, 0.30, 0.90, 0.48. labels at a cut of 0.5, and at 0.6? -> at 0.5: 1, 1, 0, 1, 0. at 0.6: 0, 1, 0, 1, 0. only the first changes
2. rule "job if CGPA > 5.25" on the six rows of the table. which rows are wrong? -> rows 5 (6) and 6 (7.5): called job, had none. 2 mistakes, as many as the cut at 7
3. curves of this post, equal priors, at CGPA 6.5: likelihoods 0.1295 for job, 0.3521 for no job. posterior of job, and the class? -> $0.1295 / 0.4816 = 0.269$. no job
4. same candidate at CGPA 7, but only 1 in 10 get a job. likelihoods equal, 0.2420 each. posterior of job? -> equal likelihoods cancel, posterior = prior = 0.1. no job
5. cut moved from 7 to 6. which kind of mistake falls, which rises, and why is the total larger? -> job missed falls, 0.0793 to 0.0114. wrongly offered rises, 0.0793 to 0.25. between 6 and 7 the no-job curve is the higher one, and all of that stretch is now called job. total 0.2614 against 0.1587
6. draw from memory the two curves with the cut at 7. shade the two areas of mistakes and name them. which part could no cut remove? -> shaded tail of the job curve left of 7 = job missed, tail of the no-job curve right of 7 = wrongly offered. together the area under both curves, 0.159, which no cut removes
