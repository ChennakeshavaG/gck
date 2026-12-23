# Facts for "A line as a classifier, and why it fails"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- probability first, then a decision at a cut, the six candidates, a higher or lower cut: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/
- discriminative models, two bell curves with a boundary halfway: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/
- decision boundary, threshold on one feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- hypothesis $h_\theta(x) = \theta^T x$, dot product, the added $x_0 = 1$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- sum of squared errors, best line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- outliers, which may be true values: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- iid (rows independent, from the same distribution): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- the same failure with hours of study, for a single neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/
- perceptron, a neuron that uses only the sign of a weighted sum: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- vectors at right angles have dot product 0: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/

Later, name without a link: the next post (the sigmoid), the post after it (the cost of logistic regression), week 6 (choosing a threshold, leave-one-out).

## What problem this solves
- linear regression already known and ready. labels 0 and 1 are numbers. can the same line classify?
- short answer: yes on easy data. it breaks when a row lies far out

## Fit a line to 0s and 1s, cut at 0.5. Figure `zeroone`
- made-up rows, one feature $x$: 1, 2, 3, 4 with $y = 0$. 6, 7, 8, 9 with $y = 1$. taken as iid (link), as for any regression
- **least squares regression** = another name for linear regression, nothing new: picks the line with the smallest sum of squared errors $\sum (y - \hat{y})^2$ (link)
- least squares line: $\hat{y} = -0.333 + 0.1667x$ (exactly $-1/3 + x/6$)
- rule, with threshold 0.5: $h_\theta(x) \ge 0.5$ gives class 1. $h_\theta(x) < 0.5$ gives class 0. $h_\theta(x) = \theta^T x$, still plain linear regression. the threshold is often written $\tau$
- where is the cut: solve $-1/3 + x/6 = 0.5$, so $x = 6 \times 0.8333 = 5$

| x | y | line says | class |
| --- | --- | --- | --- |
| 1 | 0 | -0.167 | 0 |
| 2 | 0 | 0 | 0 |
| 3 | 0 | 0.167 | 0 |
| 4 | 0 | 0.333 | 0 |
| 6 | 1 | 0.667 | 1 |
| 7 | 1 | 0.833 | 1 |
| 8 | 1 | 1 | 1 |
| 9 | 1 | 1.167 | 1 |

- all eight right
- gap: largest output of class 0 is 0.333, smallest of class 1 is 0.667. any threshold above 0.333 and up to 0.667 gets all eight right
- training still makes the squared error small. it never counts wrong classes. this is where the trouble comes from
- `zeroone`: squares label 0, triangles label 1. the line, the cut at 0.5 brought down to $x = 5$. tinted: called 1

### Is the threshold taken from the data, or picked?
- chosen to suit the problem and the data. 0.5 is only the usual default. how to choose one: week 6

## What is odd already
- $h_\theta(x)$ gets read as "estimated probability that $y = 1$ for this $x$": 0.7 as a 70% chance. only a reading: nothing in the fit makes the line's number a probability
- at $x = 9$ the line says 1.17, at $x = 1$ it says $-0.17$. no probability is above 1 or below 0
- a sloping line leaves the range 0 to 1 on both sides, for $x$ far enough out. only a flat line (slope 0) does not
- errors charged on right answers: at $x = 9$ the error is $1 - 1.167 = -0.167$, squared 0.028, although the row is well inside class 1
- "more than 1" costs as much as "less than 1" by the same amount

## One far row moves the line. Figure `farpoint`
- ninth row, $y = 1$, far to the right. an easy "yes". a true value, not an error (link, outliers)
- question to the reader first: old line already calls it 1. should it change anything? what will least squares do?

| Ninth row at | line | cut | wrong |
| --- | --- | --- | --- |
| none | $-0.333 + 0.1667x$ | 5.00 | 0 |
| 20 | $0.128 + 0.0641x$ | 5.80 | 0 |
| 30 | $0.289 + 0.0343x$ | 6.16 | 1 |

- (table is wide: four short columns, or give the lines in words below a three-column table)
- wrong at 30: $x = 6$, true label 1. new line says $0.289 + 0.0343 \times 6 = 0.495$, below 0.5: called 0
- why the line moves: old line at $x = 30$ says 4.67. error 3.67, squared 13.44. the other eight rows together: 0.33. total 13.78
- new line at 30 says 1.32. total squared error of all nine rows 1.50. much smaller, so least squares takes it, though one row is now wrong
- so: squared error fell, mistakes rose. two different aims
- the far row was right before. the data got clearer for a person and the classifier got worse
- `farpoint`: dashed old line, accent new line, cuts at 5 and 6.16. outlined triangle: $x = 6$, now called 0
- how far is far, in this data: with the ninth row at 25 the cut is exactly 6. further than 25: $x = 6$ is wrong
- could another threshold save it? here yes: at 30 the outputs are 0.426 at $x = 4$ and 0.495 at $x = 6$, so 0.45 gets all nine right. but the gap has shrunk from 0.333 to 0.069, and the right threshold now depends on where far rows happen to lie. 0.5 no longer means "the middle"
- same thing with a far class 0 row on the left: cut moves left
- a far row that lies on the wrong side, or on the old line, is a different case. here: far out on its own right side

### Two features: the same failure. Figure `cluster`
- made-up rows: 8 squares (class 0) upper left, 8 triangles (class 1) to their lower right. two boundaries drawn: least squares cut at 0.5, and logistic regression (the model of the next post)
- left: the two boundaries almost coincide. both get all 16 right. either would do
- right: 4 more triangles, far to the lower right, deep on their own side. least squares boundary turns flatter: 2 triangles wrong (outlined). logistic boundary: not moved, all 20 right
- why logistic stays: its cost for a row far out on the right side is almost 0, so such a row pulls hardly at all (post after next)
- condition: holds for far rows on their own right side. a far row with the wrong label does pull logistic regression too
- logistic fit here with a very small penalty (0.01) on the weights: when a line separates the classes completely, the weights would otherwise grow without end (deeper)

### Answering "why not cut a linear regression at 0.5?" Three reasons
- output leaves the range 0 to 1, so it is not a probability
- one far row moves the cut, and right rows become wrong
- squared error charges confident right answers

### Is the aim still to reduce the squared error?
- yes: it is linear regression, same cost. that is the trouble: small squared error is not the same as few mistakes

## Only the sign matters: a linear discriminant function. Figure `sides`
- **discriminant function**: takes $x$ and gives one of $K$ classes directly. no probability
- **linear discriminant function**, two classes:

$$
f(x) = w_0 + w^T x
$$

- $w_0$ one number, $w$ one weight per feature. same sum as $\theta_0 + \theta_1 x_1 + \dots$, other letters. here $w_0$ is kept apart from $w$
- rule: $\hat{y} = +1$ if $f(x) \ge 0$, else $\hat{y} = -1$. written $\hat{y} = \text{sign}(f(x))$, with 0 counted as $+1$
- labels $\{0, 1\}$ and $\{-1, +1\}$: two codings of the same two classes
- no threshold to choose separately: it is inside $w_0$
- from "cut at 0.5" to "sign": $\theta_0 + \theta_1 x \ge 0.5$ is the same as $(\theta_0 - 0.5) + \theta_1 x \ge 0$. for the eight rows: $-0.833 + 0.1667x$. times 6: $-5 + x$. zero at 5. at $x = 6$: $+1$. at $x = 4$: $-1$
- multiplying $f$ by a positive number changes no sign, so the same classifier. a negative number swaps the two classes
- boundary: all $x$ with $w_0 + w^T x = 0$. a point with one feature, a line with two, a plane with three, a **hyperplane** beyond (link). condition: $w$ not all zeros. with $w = 0$ every $x$ gets the same class
- a model of this kind = a **linear classifier**

### Worked example: $w_0 = -6$, $w = (1, 2)$
- $f(x) = -6 + x_1 + 2x_2$
- (4, 3): $-6 + 4 + 6 = 4$, so $+1$
- (1, 1): $-6 + 1 + 2 = -3$, so $-1$
- (2, 2): $-6 + 2 + 4 = 0$: on the boundary, $+1$ by the rule
- boundary: $x_1 + 2x_2 = 6$. through (0, 3) and (6, 0)
- $w$ is at right angles to the boundary: from (0, 3) to (6, 0) the direction is $(6, -3)$. dot product with $(1, 2)$: $6 - 6 = 0$ (link)
- in general: two points $p$, $q$ on the boundary have $w^T p = w^T q = -w_0$, so $w^T(p - q) = 0$
- $w$ points to the $+1$ side: a step along $w$ adds $w^T w > 0$ to $f$. from (2, 2) to (3, 4): $f$ goes from 0 to 5
- $w$ sets the direction of the boundary, $w_0$ shifts it without turning it. $w_0 = -4$ instead: $x_1 + 2x_2 = 4$, parallel, nearer the origin
- with one feature and a negative weight, the $+1$ side is on the left: $f(x) = 5 - x$ gives $+1$ for $x \le 5$
- deeper: distance of a point from the boundary $= |f(x)| / \lVert w \rVert$. $\lVert w \rVert = \sqrt{5} = 2.236$. for (4, 3): $4 / 2.236 = 1.79$
- `sides`: tinted $+1$ side, $w$ drawn from the boundary at a right angle, the points (4, 3) and (1, 1)
- a perceptron (link) uses this same rule
- the sign rule says how a line classifies. it does not say how to find good $w$. least squares is one way, with the fault above
- a line that splits real classes perfectly is rare: classes overlap. some rows then lie on the wrong side, whatever the line

## A boundary straight from the class means. Figure `means`
- a second way to get a linear classifier, by hand, no fitting: mean of each class, then give a point to the class whose mean is nearer
- $a$ = mean of the positive class, $b$ = mean of the negative class
- boundary = all points equally far from $a$ and $b$. square both distances and multiply out: $x^T x$ appears on both sides and cancels:

$$
\begin{aligned}
\lVert x - a \rVert^2 &= \lVert x - b \rVert^2 \\
2(a - b)^T x &= \lVert a \rVert^2 - \lVert b \rVert^2
\end{aligned}
$$

- linear, because the $x^T x$ cancels. left side larger than right side: nearer to $a$, positive
- as a discriminant: $w = 2(a - b)$, $w_0 = \lVert b \rVert^2 - \lVert a \rVert^2$
- the boundary passes through the midpoint of the two means, at right angles to the line joining them. condition: the two means differ

### Worked example: seven points
- positive: $(-2,-1)$, $(-1,-1)$, $(1,-1)$, $(2,-1)$. negative: $(0,0)$, $(-2,4)$, $(2,4)$
- question to the reader: find the boundary and the training error (share of the training points that are wrong)
- positive mean: $x_1$: $(-2-1+1+2)/4 = 0$. $x_2$: $-4/4 = -1$. so $a = (0, -1)$
- negative mean: $x_1$: $(0-2+2)/3 = 0$. $x_2$: $(0+4+4)/3 = 8/3 = 2.67$. so $b = (0, 8/3)$
- quick way: the means differ only in $x_2$, so the boundary is the level line halfway: $x_2 = (-1 + 8/3)/2 = 5/6 = 0.83$
- same by the formula: $a - b = (0, -11/3)$. $-\frac{22}{3}x_2 = 1 - \frac{64}{9} = -\frac{55}{9}$. $x_2 = 5/6$
- positive below ($a$ is below), negative above
- check: four positives at $x_2 = -1$: below, right. $(-2, 4)$ and $(2, 4)$: above, right. $(0, 0)$: 0 is below 5/6, called positive, wrong. distance to $a$ is 1, to $b$ 2.67
- training error: $1/7 = 14.3\%$
- `means`: triangles positive, squares negative, crosses the two means, accent the boundary, outlined square wrong
- what happens when one point at a time is left out, and the boundary found again: week 6
- when it works well: classes are round clouds of similar spread, and about equally common. two bell curves of equal spread and equal priors had their boundary halfway between the centres too (link, previous post)
- when it fails: one class much more spread out than the other, long stretched clouds, one class much rarer. means use no information about spread
- not a cure for far rows: a mean moves too. the one-feature rows with the ninth at 30: mean of class 0 is 2.5, mean of class 1 is $60/5 = 12$. boundary 7.25. $x = 6$ and $x = 7$ both wrong. without the ninth: means 2.5 and 7.5, boundary 5

## What is still missing
- an output between 0 and 1 that can be read as a probability: the next post, the sigmoid
- a cost that does not punish easy, right rows: the post after it
- the weighted sum $\theta^T x$ is kept. logistic regression puts it through the sigmoid
- only a discriminant and no probability: enough when only the class is wanted. not enough when the cut must move with the cost of a mistake (link, post on decisions)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $h_\theta(x)$ | "h theta of x": the output of the model, here $\theta^T x$ |
| $\hat{y}$ | "y hat": the prediction, a number for the line, a class for the sign rule |
| $\tau$ | "tau": the threshold |
| $f(x)$ | "f of x": the discriminant function |
| $w$ | "w": the weights, one per feature. at right angles to the boundary |
| $w_0$ | "w nought": the constant that shifts the boundary |
| $w^T x$ | "w transpose x": the dot product, each weight times its feature, added |
| $a$, $b$ | "a", "b": the means of the positive and the negative class |
| $\lVert a \rVert$ | "norm of a": the length of $a$ |

## To remember
- a least squares line on 0/1 labels, cut at 0.5, can classify when no row lies far out
- its output is not a probability: it goes below 0 and above 1
- a far, right row flattens the line and moves the cut: squared error falls, mistakes can rise
- linear discriminant: the sign of $w_0 + w^T x$. $w$ at right angles to the boundary, pointing to $+1$. $w_0$ shifts it
- nearest class mean: boundary halfway between the means
- still needed: a probability, and a cost that leaves easy rows alone

## Test yourself
1. line $\hat{y} = -0.2 + 0.15x$, cut at 0.5. where is the cut? class and output at $x = 4$ and $x = 10$? what is wrong with the second output? -> $0.7/0.15 = 4.67$. at 4: 0.4, class 0. at 10: 1.3, class 1, but no probability
2. $f(x) = 4 - 2x_1 + x_2$. classes of (1, 1), (3, 1), (2, 0)? in which direction does $w$ point? -> $3$: $+1$. $-1$: $-1$. $0$: $+1$, on the boundary. $w = (-2, 1)$: left and up, the $+1$ side
3. eight rows of this post, and a ninth with $y = 0$ at $x = -20$. guess: which way does the cut move, and which row becomes wrong? -> left, to 3.84. $x = 4$ (label 0) is now called 1. mirror image of the ninth row at 30
4. positive points (3, 3), (5, 3). negative (1, 1), (3, 1). boundary by nearest mean, and training error? -> means (4, 3) and (2, 1). $2(2, 2)^T x = 25 - 5 = 20$, so $x_1 + x_2 = 5$. sums 6, 8 above, 2, 4 below: all right, error 0
5. a colleague wants to delete the far row at $x = 30$ as an outlier. is that a good repair? -> it brings the cut back to 5, but the row is true and its label is right. an outlier is checked before it is deleted. the fault is in the cost, and new far rows will come
6. a bank wants to refuse a loan when the chance of default is above 10%. is a discriminant function enough? -> no. it gives a class and no probability. a model of the probability is needed, then a cut at 0.1
7. draw from memory the 0 and 1 rows with the old line, then a far row with the new line. mark both cuts and the row that becomes wrong -> steep line, cut at 5. flatter line, cut a little right of 6. the row at $x = 6$
