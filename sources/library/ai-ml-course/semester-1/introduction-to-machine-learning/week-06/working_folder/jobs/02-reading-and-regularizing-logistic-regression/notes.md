# Facts for "Reading a logistic regression, and keeping its weights small"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- sigmoid $g$, odds, log odds, proof that the odds are multiplied by $e^{\theta_j}$, steep S for large weights: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/
- boundary, another threshold, cross entropy, the NOT gate's loss: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- ridge, the factor $(1 - \alpha\lambda)$, why $\theta_0$ is left out: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- lasso, sign function, zeros, choosing $\lambda$ on held-back rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/
- overfitting, early stopping: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- stochastic gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- hyperparameter, validation rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- a far row moves a least squares line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/
- decision tree: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/

Name without a link: the post before (gradient descent for logistic regression), and the later post of this week on validation and cross-validation.

## What problem this solves
- model trained: a list of numbers $\theta$. two questions
- what does it say about one candidate, and about each feature?
- what stops the weights from growing during training?

## Letters
- $m$ rows, $n$ features, $x_0 = 1$, $\theta$ listed with $\theta_0$ first. same as the post before. (the ridge and lasso posts: $n$ rows, $d$ features)
- $\theta_1, \dots, \theta_n$ = coefficients, also weights. $\theta_0$: the constant, intercept
- $h = g(\theta^T x)$, $g(z) = 1/(1 + e^{-z})$: probability of class 1

## One candidate. Figure `total`
- job offers. $x_1$ CGPA, $x_2$ IQ score divided by 15 (90 becomes 6). class 1: offered
- taken as given: $\theta = (0.4, 0.3, -0.45)$. candidate: CGPA 5, IQ 6

$$
\begin{aligned}
z &= 0.4 + 0.3 \times 5 - 0.45 \times 6 \\
&= 0.4 + 1.5 - 2.7 = -0.8 \\
h &= \frac{1}{1 + e^{0.8}} = 0.310
\end{aligned}
$$

- below 0.5: class 0, no offer. sign of $z$ alone gives that
- usual slip: losing the minus. $g(0.8) = 0.690$, the opposite answer
- `total`: the three parts laid end to end reach $-0.8$. then $h$ on a track from 0 to 1
- what CGPA would change the answer, IQ 6 kept? $z = 0$: $0.3 x_1 = 2.3$, $x_1 = 7.67$
- caution: these weights are an example. on the six training rows of the post before they get four right (rows 1 and 4, both offered, come out below 0.5)

### Another threshold: a spam filter
- one feature, length of the subject line. constant $-1.2$, coefficient 0.03. class 1: spam. call a mail spam only when $h \ge 0.7$. length 50?
- $z = -1.2 + 0.03 \times 50 = 0.3$. $h = 0.574$
- below 0.7: not spam. with the usual 0.5: spam. same model, same $h$, other cut
- length where $h$ reaches 0.7: $z = \ln(0.7/0.3) = 0.847$, length $= (0.847 + 1.2)/0.03 = 68.2$. for 0.5: 40
- 0.5 is the default, no law. a higher cut when a false alarm costs more

## What a coefficient means. Figure `factor`
- reminder: odds $= h/(1 - h) = e^z$. log odds $= z$ (link)
- one unit more of $x_j$, other features unchanged: $z$ goes up by $\theta_j$, odds multiplied by $e^{\theta_j}$
- CGPA: $e^{0.3} = 1.350$. odds up by 35%
- IQ: $e^{-0.45} = 0.638$. odds down by about 36%. a factor below 1 is a fall. usual slip: "odds increase by a factor of 0.638"
- negative weight on IQ: a property of these example numbers, no claim about real job offers
- question to the reader before the figure: CGPA from 5 to 6, odds up 35%. does the probability also go up by 35%?

| Candidate | odds | $h$ |
| --- | --- | --- |
| CGPA 5, IQ 6 | 0.449 | 0.310 |
| CGPA 6, IQ 6 | 0.607 | 0.378 |
| CGPA 5, IQ 7 | 0.287 | 0.223 |

- check: $0.449 \times 1.350 = 0.607$. $0.449 \times 0.638 = 0.287$ (0.286 from the rounded numbers)
- no: $h$ rose by 0.068, from 0.310 to 0.378, about 22% of its old value. the 35% belongs to the odds
- `factor`: those three rows as bars, dashed line = the first candidate's odds (the figure holds the table: no need to print both)
- several units: factors multiply. 3 CGPA points: $e^{0.9} = 2.46$, not 3 times 35%
- the factor is the same wherever the candidate starts. the change in $h$ is not
- $e^{\theta_j}$ of the coefficient = odds ratio, odds after over odds before
- how to read it in one line: "with IQ unchanged, one more CGPA point multiplies the odds of an offer by 1.35"
- about what the model says, no proof that CGPA causes offers

### Is a bigger coefficient a more important feature?
- only comparable when the features share one scale
- IQ on its raw scale (100, not 6.7): coefficient $-0.45/15 = -0.03$, factor per raw point 0.970. same model, same predictions, coefficient 15 times smaller
- so scale first (link), then compare sizes without the sign: 0.45 against 0.3. even then strongly correlated features share their weight, so a size can mislead

### Does a large positive coefficient guarantee class 1?
- worked question: features Age, CGPA, IQ, Height. a student: "large positive $\theta_2$ on CGPA, so high-CGPA candidates are always selected". right?
- no. answer in three lines:
  1. $\ln\frac{h}{1 - h} = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \theta_3 x_3 + \theta_4 x_4$ (long: break it)
  2. large $\theta_2$: more CGPA raises this sum, others unchanged
  3. class 1 needs the whole sum $\ge 0$. low constant, or other features with negative parts, can keep it below 0, so $h < 0.5$
- small case with the model above: CGPA 9, IQ 8: $0.4 + 2.7 - 3.6 = -0.5$, $h = 0.378$, no offer

## Why the weights grow. Figure `grow`
- four rows, one feature: $x = -2, -1$ class 0. $x = 1, 2$ class 1. $h = g(\theta x)$, the constant stays 0 here by symmetry
- $x = 0$ separates the classes perfectly, for any positive $\theta$
- cost at some weights, cross entropy, mean of four rows:

| $\theta$ | $h$ at $x = 1$ | $J$ |
| --- | --- | --- |
| 1 | 0.731 | 0.2201 |
| 2 | 0.881 | 0.0725 |
| 4 | 0.982 | 0.0092 |
| 8 | 0.9997 | 0.0002 |

- every answer right in all four. doubling the weight: same boundary, surer, lower cost. always cheaper to be surer
- so no lowest point at a finite weight. $J$ falls towards 0, never arrives
- gradient descent, start 0, $\alpha = 1$, mean slopes:

| Steps | $\theta$ | $J$ |
| --- | --- | --- |
| 10 | 2.10 | 0.065 |
| 100 | 4.02 | 0.0091 |
| 1,000 | 6.23 | 0.00098 |
| 10,000 | 8.52 | 0.0001 |

- slower and slower, no end
- general, any number of features: whenever some boundary has every training row strictly on its right side, multiplying all of $\theta$ (constant too) by a number above 1 lowers the cost. the word: **linearly separable** rows
- classes that overlap: a sure wrong row costs a lot, so growth stops at a finite weight. nearly separable rows: finite, can still be very large
- many features and few rows: separable more easily, even with noise columns

### What is wrong with large weights?
- steep sigmoid (link): almost certain right beside the boundary. $x = 0.1$: $\theta = 1$ gives 0.525. $\theta = 100$ gives almost 1
- a small change in a row then turns a sure no into a sure yes
- fits the training rows, noise included: overfitting (link). condition: "large" depends on the units of the feature

## Add a penalty
- same idea as ridge and lasso (links): cost = cross entropy + charge for the size of the weights. $\mathrm{CE}(\theta)$ below = the cross entropy

$$
\begin{aligned}
\text{L2: } & \mathrm{CE}(\theta) + \frac{\lambda}{2}\sum_{j=1}^{n}\theta_j^2 \\
\text{L1: } & \mathrm{CE}(\theta) + \lambda\sum_{j=1}^{n}|\theta_j|
\end{aligned}
$$

- only the fit part changed: cross entropy in place of squared error. penalties exactly as before
- from $j = 1$: $\theta_0$ not penalised. $\lambda \ge 0$
- L2 = ridge: smaller weights, in general none exactly 0. L1 = lasso: some exactly 0, those features drop out
- step with L2. $s_j$ = mean slope of the post before:

$$
\begin{aligned}
s_j &= \frac{1}{m}\sum_{i=1}^{m}(h^{(i)} - y^{(i)})\,x_j^{(i)} \\
\theta_0 &\leftarrow \theta_0 - \alpha\, s_0 \\
\theta_j &\leftarrow \theta_j(1 - \alpha\lambda) - \alpha\, s_j
\end{aligned}
$$

- last line for $j \ge 1$. all from the old $\theta$
- step with L1: $\theta_j \leftarrow \theta_j - \alpha s_j - \alpha\lambda\,\mathrm{sign}(\theta_j)$ (link)
- now being surer costs something. growth stops where the gain in fit equals the charge

### The same four rows with a penalty
| $\lambda$, L2 | $\theta$ | $h$ at $x = 1$ |
| --- | --- | --- |
| 0 | no end | towards 1 |
| 0.025 | 2.28 | 0.907 |
| 0.25 | 1.01 | 0.732 |
| 2.5 | 0.24 | 0.560 |

- `grow`: $\alpha = 1$. no penalty: still rising after 10,000 steps. 0.025 and 0.25: flat after about 100 steps or fewer. steps on a scale where each mark is ten times the last
- 2.5 is not in the figure: at $\alpha = 1$ the factor is $1 - 2.5 = -1.5$ and the weight jumps from side to side, further each time. found with $\alpha = 0.1$
- L1 on the same rows: 0.025 gives 3.04, 0.25 gives 1.01, and from 0.75 upwards exactly 0. 0.75 = size of the slope of the cross entropy at $\theta = 0$ (rule in the lasso post)
- larger $\lambda$: the sum of squared weights at the lowest cost never rises. less overfitting. too large: weights near 0, $h$ near one constant value for every row, underfitting
- $\lambda = 2.5$: classes still right at 0.5 here, but the model is unsure of everything
- $\lambda$: hyperparameter, by the score on validation rows (link). more careful form: later post of this week

### Three ways to write the factor
- here: $\frac{\lambda}{2}\sum\theta_j^2$ beside the mean cost, factor $1 - \alpha\lambda$
- also common: $\frac{\lambda}{2m}\sum\theta_j^2$, factor $1 - \alpha\lambda/m$
- also: $\lambda\sum\theta_j^2$, no half: factor $1 - 2\alpha\lambda$
- same idea, other $\lambda$ for the same model. write down the form before computing

### In scikit-learn: C
```python
from sklearn.linear_model import LogisticRegression

model = LogisticRegression(C=1.0)
```

- $C$: inverse of the strength. small $C$ = strong penalty. large $C$ = weak. a different name from the `alpha` of `Ridge` and `Lasso`, and the opposite direction
- against the L2 form here: $\lambda = 1/(C\,m)$. checked on the four rows: $C = 10, 1, 0.1$ gave 2.28, 1.01, 0.24
- L2 penalty is ON unless turned off, with $C = 1$: the default model is no plain logistic regression
- so scale the features first, as for ridge: all weights share one charge

## Worked: NOT gate with a penalty
- from the post before: $w = (0, 1)$, $\eta = 1$, summed slopes 0.231 and 0.731. now L2 with $\lambda = 1$. $w$ is $\theta$, $\eta$ is $\alpha$
- form: total loss $+ \frac{\lambda}{2}w_1^2$, constant not penalised, so slope for $w_1$ gains $\lambda w_1 = 1$

$$
\begin{aligned}
w_0 &= 0 - 0.231 = -0.231 \\
w_1 &= 1 - (0.731 + 1 \times 1) \\
&= -0.731
\end{aligned}
$$

- without penalty $w_1$ was 0.269
- $\eta\lambda = 1$: factor 0, the old weight is wiped out in one step. here lucky, since NOT needs a negative $w_1$
- new $h$: 0.442 for input 0 (wanted 1), 0.276 for input 1 (wanted 0). total loss without the penalty part 1.139, down from 2.006
- form with $\lambda/m$, $m = 2$: $w_1 = 1 - 0.731 - 0.5 = -0.231$. so state the form

## Short questions, worked
1. L2 logistic regression overfits. "decreasing $\lambda$ reduces overfitting": true or false? false. smaller $\lambda$, weaker charge, larger weights, more overfitting. raise it
2. punish large coefficients without setting them to 0: which? L2, ridge. charge fades as the weight nears 0
3. choose features by the penalty: which? L1, lasso. steady push, weak features end at exactly 0
4. parameters or hyperparameters? $\theta_0, \dots, \theta_n$: parameters, learned from the rows. $\alpha$, $\lambda$, number of steps, threshold: hyperparameters, set by a person or by a search on validation rows

### House prices: what is wrong with this model?
- price above or below the median, 1,000 rows, 15 features

| | Training | Validation |
| --- | --- | --- |
| accuracy | 0.94 | 0.70 |
| log loss | 0.15 | 0.55 |

- two weights 85 and $-72$. a small change in the rows moves them a lot
- issue: overfitting, high variance. evidence: gap 0.24 in accuracy, 0.40 in log loss, huge unstable weights
- why: rows nearly separable, with several features and noise. log loss keeps falling as weights grow, nothing charges for size
- remedies with the reason: L2 or L1 penalty, growth costs. **early stopping**: stop where the validation loss starts to rise while the training loss still falls (link). weights start small and grow with the steps, so fewer steps = smaller weights. more rows: harder to separate by accident. fewer features: less room for noise
- wrong here: a smaller $\lambda$, or more features

### Noise columns and far rows: line, logistic regression, tree
- setting: is a house sale high (1) or low (0), from area and age. linear regression predicts the price itself, then compared. decision tree: a chain of yes or no questions on features (link)
- data set A: two columns of random noise added. all three do better in training, worse on new rows
- data set B: far rows added, area ten times the usual, labels still correct

| Model | A: noise columns | B: far rows |
| --- | --- | --- |
| Linear | affected | strongly |
| Logistic | affected | less |
| Tree, unpruned | strongly | moderately |

- reasons A: linear and logistic give the noise columns small weights that fit accidents. a penalty reduces it. unpruned tree keeps splitting, and deep down, with few rows left, a noise column often looks like the best split
- reasons B: linear: error squared, a far row pulls the whole line. logistic: a far row deep on the model's right side has $h$ near 1 or 0, cost and slope almost 0. condition: on the right side. a far row on the wrong side pulls hard. tree: a split asks only "above or below", so order counts, size of the gap does not. but it may spend a split on the few far rows

## The whole exercise: two steps with a strong penalty. Figure `boom`
- six job rows of the post before:

| Row | $x_1$, $x_2$ | $y$ |
| --- | --- | --- |
| 1 | 5.5, 6.7 | 1 |
| 2 | 5, 7 | 0 |
| 3 | 8, 6 | 1 |
| 4 | 9, 7 | 1 |
| 5 | 6, 8 | 0 |
| 6 | 7.5, 7.3 | 0 |

- $\alpha = 0.8$, $\theta = (-0.1, 0.2, -0.5)$, $\lambda = 10$, L2, form $\lambda/2$. asked: update rules, two steps, cost each time, what CGPA does, and the candidate CGPA 9, IQ 5
- update rules: $\alpha\lambda = 8$, factor $1 - 8 = -7$:

$$
\begin{aligned}
\theta_0 &\leftarrow \theta_0 - 0.8\, s_0 \\
\theta_1 &\leftarrow -7\,\theta_1 - 0.8\, s_1 \\
\theta_2 &\leftarrow -7\,\theta_2 - 0.8\, s_2
\end{aligned}
$$

- warning sign before any arithmetic: a factor outside 0 to 1. size above 1: the shrink part itself makes weights grow. ask the reader first: what will a factor of $-7$ do?

### Step 1
| Row | $z$ | $h$, error |
| --- | --- | --- |
| 1 | -2.35 | 0.087, -0.913 |
| 2 | -2.6 | 0.069, 0.069 |
| 3 | -1.5 | 0.182, -0.818 |
| 4 | -1.8 | 0.142, -0.858 |
| 5 | -2.9 | 0.052, 0.052 |
| 6 | -2.25 | 0.095, 0.095 |

- sums (unrounded errors): $-2.372$, $-17.911$, $-15.432$. means: $-0.395$, $-2.985$, $-2.572$

$$
\begin{aligned}
\theta_0 &= -0.1 + 0.316 = 0.216 \\
\theta_1 &= -1.4 + 2.388 = 0.988 \\
\theta_2 &= 3.5 + 2.058 = 5.558
\end{aligned}
$$

### Step 2
- $z$: 42.9, 44.1, 41.5, 48.0, 50.6, 48.2. every $h$ is 1 to many decimals
- errors: 0 for rows 1, 3, 4. 1 for rows 2, 5, 6. sums: 3, $5 + 6 + 7.5 = 18.5$, $7 + 8 + 7.3 = 22.3$. means 0.5, 3.083, 3.717

$$
\begin{aligned}
\theta_0 &= 0.216 - 0.4 = -0.184 \\
\theta_1 &= -6.917 - 2.467 = -9.384 \\
\theta_2 &= -38.903 - 2.973 = -41.876
\end{aligned}
$$

### The cost
- short cut for a surely wrong row: $y = 0$ and large $z$: cost $-\ln(1 - h) \approx z$. $y = 1$ and very negative $z$: cost $\approx -z$. a calculator that rounds $h$ to 1 would give $\ln 0$
- after step 1: $(44.06 + 50.61 + 48.20)/6 = 23.81$. after step 2: rows 1, 3, 4 wrong, $z$ = -332.4, -326.5, -377.8: $1036.7/6 = 172.8$
- penalty part $5(\theta_1^2 + \theta_2^2)$: at the start $5 \times 0.29 = 1.45$

| After step | cross entropy | with penalty |
| --- | --- | --- |
| 0 | 1.054 | 2.504 |
| 1 | 23.81 | 183.1 |
| 2 | 172.8 | 9,381 |

- the cost explodes. steps far too large
- `boom`: cost with penalty on a scale where each mark is ten times the last. same start, same $\lambda = 10$, rate 0.8 against 0.01 (factor 0.9): 2.50, 1.97, 1.60, falls. one change: the rate

### What may be read off the result?
- CGPA: weight $-9.384$ after step 2, so $e^{-9.384} = 0.00008$: one more CGPA point would almost wipe out the odds. arithmetic right, conclusion worthless: training has not settled. after step 1 the sign was plus
- candidate (9, 5): $z = -0.184 - 84.455 - 209.382 = -294.0$, $h$ about 0: "no", with full certainty, from weights that mean nothing
- all six rows also called 0 after step 2, all six called 1 after step 1
- read coefficients only after the cost has stopped falling
- repair: smaller $\alpha$, scaled features, smaller $\lambda$. $\alpha = 0.01$, $\lambda = 0.1$: cost with penalty 1.068, 0.918, 0.801

### Is the penalty to blame?
- partly. no penalty, same $\alpha = 0.8$: $\theta$ = (0.216, 2.588, 1.558), then (-0.184, 0.122, -1.416). cross entropy 1.054, 13.88, 4.285. jumps too, less wildly. candidate: $z = -6.17$, $h = 0.002$
- form $\lambda/(2m)$: factor $1 - 8/6 = -0.333$: (0.216, 2.322, 2.224), then (-0.184, -3.241, -3.715). cross entropy 15.5, then 24.4. same lesson

### One row at a time (deeper)
- stochastic gradient descent (link): one row per step, no mean. rows 1 to 4 in order (any random choice is allowed), no penalty, $\alpha = 0.8$. first step: error of row 1 is $-0.913$, so $\theta_0 = -0.1 + 0.730 = 0.630$

| Row used | $\theta$ after it | cross entropy, all rows |
| --- | --- | --- |
| 1 | (0.630, 4.217, 4.393) | 29.6 |
| 2 | (-0.170, 0.217, -1.207) | 3.23 |
| 3 | (0.628, 6.595, 3.577) | 33.9 |
| 4 | unchanged | 33.9 |

- row 4: $h$ is 1 to many decimals, label 1, error 0, nothing moves
- jumps after every row. candidate after row 4: $z = 77.9$, $h$ about 1: "yes", where the batch steps said no. another sign that nothing has settled
- with the penalty, factor $-7$ each step: weights in the thousands after four rows ($\theta_1 = -1138$, $\theta_2 = -3187$)

## Slips to avoid
- $e^{\theta_j}$ read as a change in the probability
- factor below 1 called an increase
- coefficient sizes compared on different scales
- $\theta_0$ penalised
- $\lambda$ the wrong way round, or $C$ read as $\lambda$
- coefficients read before training has settled

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum $\theta^T x$, the log odds |
| $h$ | "h": the output $g(z)$, probability of class 1 |
| $e^{\theta_j}$ | "e to the theta j": what the odds are multiplied by for one unit more of $x_j$ |
| $\lambda$ | "lambda": strength of the penalty |
| $C$ | "C": scikit-learn's inverse of the strength |
| $\alpha$, $\eta$ | "alpha", "eta": learning rate |
| $s_j$ | "s j": mean slope of the cross entropy for $\theta_j$ |
| $m$, $n$ | number of rows, number of features |

- in the figures $\lambda$ is written "lambda", $\alpha$ is "rate"

## To remember
- one candidate: $z$, then $h$, then the cut. sign of the whole sum decides
- one unit more of $x_j$, others unchanged: odds times $e^{\theta_j}$. the probability changes by an amount that depends on the start
- separable rows: cross entropy falls for ever as weights grow. overconfident model
- penalty stops it. L2 shrinks, L1 also zeros. larger $\lambda$ = smaller weights. $C$ runs the other way
- step with L2: weight times $(1 - \alpha\lambda)$, then the usual step. a factor outside 0 to 1: lower $\alpha$

## Test yourself
1. $\theta = (-3, 0.5, -0.2)$, row (4, 2): $z$, $h$, odds, class at 0.5? then $x_1$ one larger: new odds and $h$? -> $-1.4$, 0.198, 0.247, class 0. odds times $e^{0.5} = 1.649$: 0.407, $h = 0.289$
2. "coefficient 0.7 on years of experience: each year adds 70% to the chance of an offer." two mistakes? -> it is about the odds, not the chance. and $e^{0.7} = 2.01$: odds about double, not plus 70%
3. two rows, $x = 1, y = 1$ and $x = 3, y = 0$. $\theta = (0, 0.5)$, $\alpha = 0.5$, $\lambda = 0.4$, mean slopes, L2 with $\lambda/2$. new $\theta$? -> $h$: 0.622, 0.818. errors $-0.378$, 0.818. means: 0.220, 1.038. $\theta_0 = -0.110$. $\theta_1 = 0.5 \times 0.8 - 0.519 = -0.119$
4. training accuracy 1.00, validation 0.72, weights still growing after 10,000 steps. what is happening, two repairs? -> training rows separable, weights grow without end, overfitting. penalty, early stopping, more rows
5. `LogisticRegression(C=100)` overfits. raise or lower $C$? -> lower: $C$ is the inverse of the strength
6. $\alpha = 0.5$, $\lambda = 6$: factor? what will the weights do? largest $\alpha$ that keeps the factor from going below 0? -> $1 - 3 = -2$: sign turns, size doubles from the shrink part each step. $\alpha = 1/6$
7. draw from memory weight against steps for separable rows, with no penalty and with two strengths -> one rising for ever, ever more slowly. two that level off, the larger $\lambda$ lower
