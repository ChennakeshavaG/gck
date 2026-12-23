# Facts for "Generative and discriminative models"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- the six candidates, two stages, the two bell curves, choosing the larger posterior: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/
- decision boundary, the list of supervised methods: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- soft clustering, Gaussian mixture model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- k-nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- normal distribution (bell curve), standard deviation, outliers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- prior, likelihood, evidence, posterior: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- why Naive Bayes multiplies one factor per feature: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- Naive Bayes worked on a spam filter: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- decision trees in full, how one is read: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- generative adversarial network, two networks trained against each other: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/

Later, name without a link: the posts later this week on logistic regression.

## What problem this solves
- best choice of class: the one with the largest posterior $P(C_k \mid x)$ (link, previous post), when every mistake counts the same. there the probabilities were given
- where does a model get $P(C_k \mid x)$ from? two routes. what does each learn, and when is each the right choice?
- $C_k$: class number $k$. $C_1$ = job, $C_2$ = no job. $x$: the features of one candidate

## An everyday pair
- two students learn to tell the handwriting of Asha and Ravi apart
- first student: learns to write in both styles. new page: which of the two styles would more likely produce this page?
- second student: learns only what differs, for example Asha loops the g and Ravi does not. new page: looks at the g
- both can name the writer. only the first can also write a new page in either style. only the first can say "this looks like neither of them"
- first = generative. second = discriminative
- where the match fails: a model learns numbers from rows, not a skill of the hand

## Same candidates, two things learned. Figure `families`
- `families`: eight made-up candidates, four with a job (triangles, upper right), four without (squares, lower left). CGPA across, scaled IQ up. same points in both panels. not the six of the table
- left: rings = where the candidates of each class lie, thickest near the centre (cross), thinner outwards. rings at 1 and 2 standard deviations. nothing drawn between the classes
- right: only the line between them. nothing said about where inside its side a class lies
- `routes`: the two routes from training rows to a label. outlined in accent = what is learned. generative has one step more, Bayes' rule

## The generative route: learn each class. Figure `routes`
- **generative model**: learns how the features are spread inside each class, $p(x \mid C_k)$ (likelihood), and how common each class is, $P(C_k)$ (prior). together = the joint $p(x, C_k) = p(x \mid C_k)\,P(C_k)$. so it models the inputs as well as the label
- Bayes' rule (link) then gives the posterior:

$$
P(C_k \mid x) = \frac{p(x \mid C_k)\,P(C_k)}{p(x)}
$$

- evidence $p(x)$: how common this $x$ is over all classes: the numerators of all classes added up
- with $d$ features, $Y$ = the class. numerator $N = P(X_1, \dots, X_d \mid Y)\,P(Y)$:

$$
P(Y \mid X_1, \dots, X_d) = \frac{N}{P(X_1, \dots, X_d)}
$$

(too wide for a phone on one line: name the left side in words, or split with aligned before the equals sign)

- small $p$ for a density (a feature that is a number on a scale), capital $P$ for a probability

### Worked example: CGPA 7.5
- curves of the previous post, one feature, numbers made up: no job = bell curve centred at 6. job = centred at 8. both standard deviation 1. priors 0.5 each
- likelihoods at 7.5: job 0.3521, no job 0.1295
- times prior 0.5: 0.1760 and 0.0648. evidence: the sum, 0.2408
- posterior of job: $0.1760 / 0.2408 = 0.731$. above 0.5: job

### How the curves are learned from rows
- if the bell shape is assumed: prior = share of the rows in the class. centre = mean of the class's rows. spread = standard deviation. mostly counting and averaging
- small try, on the CGPA of the six candidates in the table of the previous post. job: 5.5, 8, 9. no job: 5, 6, 7.5
- priors $3/6 = 0.5$ each. centre of job: $22.5/3 = 7.5$. centre of no job: $18.5/3 = 6.17$
- with one shared spread and equal priors, the boundary is halfway between the centres: $(7.5 + 6.17)/2 = 6.83$
- three rows a class: far too few to trust. only shows the steps
- bell shape is an assumption. if the real spread has another shape (two humps, a long tail), the posterior comes out wrong. generative models may assume other shapes too

### Several features: Naive Bayes
- $p(x \mid C_k)$ for many features at once is hard to learn from few rows
- **Naive Bayes** (link): assumes that the features are independent inside each class, so the likelihood is a product, one factor per feature:

$$
\begin{aligned}
& P(x_1, \dots, x_d \mid C_k) \\
& \quad = P(x_1 \mid C_k) \times \cdots \times P(x_d \mid C_k)
\end{aligned}
$$

- this product times $P(C_k)$ is not yet the posterior: still to be divided by the evidence. same divisor for every class, so for picking the largest class it can be left out

### Making new rows
- why "generative": it can generate rows
- step 1: draw a class by its prior. step 2: draw $x$ from that class's curve
- by hand, priors 0.5: coin gives job. bell curve with centre 0 and spread 1 gives the random number 0.4. $8 + 1 \times 0.4 = 8.4$: new row (CGPA 8.4, job). second: coin gives no job, random number $-1.2$: $6 - 1.2 = 4.8$: new row (4.8, no job)
- in Java, tested:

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

- `nextGaussian()`: a random number from the bell curve with centre 0, spread 1
- 100,000 rows made this way: about half with a job, mean CGPA of those close to 8
- such rows are called **synthetic data**. use: more rows for training, tests without real people's data. they hold only what the model learned: a wrong assumed shape gives wrong rows

### Seeing that a row is unlike every class. Figure `unlike`
- the evidence $p(x)$ is known too: for these curves, half of each curve's height, added
- question to the reader first: a candidate with CGPA 2. what does the posterior say, and should it be believed?
- posterior of job at 2: 0.00005 (0.0000454). so "no job", almost certain
- $p(2) = 0.00007$ (0.0000669). at 7.5 it is 0.24, about 3,600 times as high. only about 16 in a million candidates have a CGPA of 2 or less under these curves
- posterior compares the two classes only with each other. 2 is far from 8 and from 6, less far from 6. $p(x)$ says it fits neither
- `unlike`: curve of $p(x)$, a new candidate at 7.5 on the high part, a new candidate at 2 on the floor
- rule: flag a row when $p(x)$ is below a chosen limit. a person chooses the limit. finding rare rows by estimating $p(x)$ = outlier detection by **density estimation**
- condition: the model must be able to give the value of $p(x)$. bell curves and Naive Bayes can. a generative adversarial network cannot: it makes rows, gives no density

### Examples of generative models
- Naive Bayes: classification
- mixture of Gaussians = Gaussian mixture model (link): one bell curve per cluster. no labels: clustering
- generative adversarial network, GAN (link): makes new images and other data. named only

## The discriminative route: learn the difference
- **discriminative model**: learns $P(C_k \mid x)$ directly, or only the boundary. no $p(x \mid C_k)$, no prior learned separately, no Bayes' rule step
- all the training effort goes to the one question asked: which class
- boundary of a linear model, features $x_1, \dots, x_d$, parameters $\theta_0, \dots, \theta_d$:

$$
\begin{aligned}
\theta_0 + \sum_i \theta_i x_i \ge 0 &: \text{ class } 1 \\
\theta_0 + \sum_i \theta_i x_i < 0 &: \text{ class } 0
\end{aligned}
$$

- worked, one feature: $\theta_0 = -14$, $\theta_1 = 2$. CGPA 7.5: $-14 + 15 = 1 \ge 0$, class 1, job. CGPA 6: $-14 + 12 = -2 < 0$, class 0. the sum is 0 at CGPA 7: the boundary
- straight boundary only for linear models. trees, nearest neighbours, neural networks can draw other shapes
- cannot make new rows: does not know how the rows of a class are spread. cannot say that a row is unlike both classes, for the same reason
- examples: logistic regression, support vector machine (SVM: looks for the boundary with the widest gap between the classes), decision tree, neural network classifier, k-nearest neighbours (link)
- two kinds inside the family:
  - gives a probability: logistic regression, neural network with a probability output
  - gives only a class or a side: a basic SVM
- a tree and nearest neighbours name a class, and can give a rough probability too: the share of each class in the leaf, or among the k neighbours
- so the families differ in what is learned, not in whether a probability comes out

## A decision tree is discriminative too. Figure `tree`
- a set of learned if / else questions, one feature each (link). draws boundaries, stores nothing about how the rows of a class are spread
- example tree on the six candidates of the previous post. $x_1$ = CGPA, $x_2$ = IQ scaled to 6 to 8. job 1, no job 0

| Row | CGPA, IQ | Job |
| --- | --- | --- |
| 1 | 5.5, 6.7 | 1 |
| 2 | 5, 7 | 0 |
| 3 | 8, 6 | 1 |
| 4 | 9, 7 | 1 |
| 5 | 6, 8 | 0 |
| 6 | 7.5, 7.3 | 0 |

- the tree as rules, tested:

```java
static int job(double cgpa, double iq) {
  if (cgpa > 6) {
    return iq >= 7 ? 1 : 0;
  } else {
    return iq >= 7 ? 0 : 1;
  }
}
```

- question to the reader before the figure: run the six rows. how many right?
- row 1: CGPA not above 6, IQ below 7: 1, right. row 2: not above 6, IQ 7: 0, right. row 3: above 6, IQ 6: 0, label 1, wrong. row 4: above 6, IQ 7: 1, right. row 5: 6 is not above 6, IQ 8: 0, right. row 6: above 6, IQ 7.3: 1, label 0, wrong
- four of six right
- `tree`: triangles job, squares no job, outline wrong, numbers = rows of the table, in the leaf where each ends
- new candidates (CGPA, IQ): (3, 4) gives 1. (7, 6) gives 0. (5.5, 8) gives 0
- (3, 4) gets a job: lower than every training row on both features, and the tree does not notice. it only asks its two questions
- this tree is made up to show the form. how a tree is grown from rows, so that it fits them well: week 7 posts (link)

## Both routes can end at the same boundary. Figure `scurve`
- same two bell curves, equal priors. ratio of the posteriors: $p(x)$ cancels, equal priors cancel, only the likelihood ratio is left. same spread: the constant in front of each bell curve cancels too

$$
\begin{aligned}
& \ln \frac{P(C_1 \mid x)}{P(C_2 \mid x)} \\
&= \frac{(x-6)^2 - (x-8)^2}{2} \\
&= \frac{4x - 28}{2} \\
&= 2(x - 7)
\end{aligned}
$$

- $\ln$ = natural logarithm, undoes $e$ to a power. squares: $x^2 - 12x + 36$ minus $x^2 - 16x + 64$: the $x^2$ cancels, because the spreads are equal
- the two posteriors add to 1. call the posterior of job $P$: $P/(1-P) = e^{2(x-7)}$. solve for $P$:

$$
P(C_1 \mid x) = \frac{1}{1 + e^{-2(x-7)}}
$$

- check at 7.5: $2 \times 0.5 = 1$. $1/(1 + e^{-1}) = 1/1.3679 = 0.731$. same as by Bayes' rule
- at 7: $1/(1+1) = 0.5$, the boundary
- $2(x - 7) = -14 + 2x$: exactly the $\theta_0 = -14$, $\theta_1 = 2$ of the discriminative example
- logistic regression assumes this S-shaped curve from the start and learns $\theta_0$ and $\theta_1$ straight from the rows, with no bell curves (posts later this week)
- `scurve`: top: what the generative model learned. bottom: the posterior from it, S-shaped, 0.5 where the curves cross at 7, 0.731 at 7.5
- conditions: both classes bell curves with the same spread. unequal spreads: $x^2$ stays, a different curve, often two boundaries. unequal priors: still an S, only shifted
- not the other way round: an S-shaped posterior does not prove that the classes are bell curves. logistic regression assumes less
- on real rows the two routes usually give slightly different boundaries, even when both assumptions hold: they fit different things

## Side by side, and which to choose

| | Generative | Discriminative |
| --- | --- | --- |
| learns | $p(x \mid C)$ and $P(C)$ | $P(C \mid x)$ or the boundary |
| makes new rows | yes | no |
| flags a row unlike all classes | yes, if it can give $p(x)$ | no |
| assumes a shape for each class | usually | no |
| few training rows | often good, if the shape is about right | often needs more |
| many rows, only the label matters | often less accurate | usually the choice |

- reason for few rows: an assumed shape leaves few numbers to learn. when it is about right, that is a head start
- reason for many rows: the assumption is seldom exactly right, and more rows do not repair it. the discriminative model does not carry it
- tendencies, not laws: try both and compare on rows kept out of training
- "no shape for each class" does not mean no assumptions: logistic regression assumes a straight boundary in the features it is given

### Worked example: job applications
- task: sort job applications into good and bad. also find applicants who lie, as outliers, by density estimation. which kind of classifier?
- sorting alone: either kind would do
- outliers by density estimation: needs $p(x \mid y)$, how applications are spread inside each class $y$. from it and the priors: $p(x) = \sum_y p(x \mid y)\,P(y)$. outlier = an application with a very small density
- a discriminative model learns only $P(y \mid x)$. never has $p(x \mid y)$
- answer: generative, because density estimation needs $p(x \mid y)$
- care: a small density says "unusual", not "lying": a person checks. a lie that looks ordinary is not found this way

## Symbols
| symbol | how to say it, and what it means |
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

## To remember
- generative: learns each class, $p(x \mid C)$ and $P(C)$, then Bayes' rule
- discriminative: learns $P(C \mid x)$ or the boundary directly
- only a generative model can make new rows, and flag a row unlike every class (if it gives a density)
- the split is about what is learned, not about whether a probability comes out
- equal-spread bell curves lead to the S-shaped curve of logistic regression
- only the label matters and rows are many: usually discriminative. few rows and a believable shape, or new rows or outliers wanted: generative

## Test yourself
1. sort into the two kinds: Naive Bayes, logistic regression, k-nearest neighbours, a decision tree, a Gaussian mixture. which one works without labels? -> generative: Naive Bayes, Gaussian mixture. discriminative: logistic regression, k-nearest neighbours, decision tree. the mixture has no labels: a clustering model
2. curves of this post, equal priors. CGPA 6.5: likelihoods 0.1295 for job, 0.3521 for no job. posterior of job by Bayes' rule, and by the S-curve? -> $0.1295/0.4816 = 0.269$. $1/(1 + e^{1}) = 0.269$. no job
3. priors 0.5, curves of this post. the class drawn is no job and the random number is 1.5. which new row? why can a decision tree not do this? -> $6 + 1.5 = 7.5$: (7.5, no job). a tree stores questions and labels, not how the CGPA is spread in a class
4. a hospital wants to sort scans into healthy and ill, and to be told when a scan looks like neither. 5,000 labelled scans. what does the second wish need? -> a density $p(x)$, so a generative model that gives one (perhaps beside a discriminative one for the label)
5. the tree of this post: labels for (6.5, 7) and (6, 7)? -> (6.5, 7): above 6, IQ 7 or more: 1. (6, 7): not above 6, IQ 7 or more: 0
6. a colleague says: "this tree gives 0.8 for class 1, so it is generative." right? -> no. 0.8 is the share of class 1 in the leaf, an estimate of $P(C \mid x)$. nothing learned about $p(x \mid C)$
7. draw from memory: two groups of points, twice. add what a generative model learns to one and what a discriminative model learns to the other -> rings round each group, with its centre. a line between the groups
