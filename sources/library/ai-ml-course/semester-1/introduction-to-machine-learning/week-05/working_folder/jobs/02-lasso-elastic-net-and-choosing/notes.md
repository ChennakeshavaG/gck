# Facts for "Lasso, elastic net, and choosing a penalty"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed.

## Links (full addresses, use each at least once)
- post before: regularization, ridge cost, $\lambda$, ridge step, why $\theta_0$ is left out, very large $\lambda$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- L1 and L2 norms in depth; the circle and diamond picture of why lasso gives zeros, on the same four deliveries: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- the cost $J$ with its $1/2n$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- gradient descent, learning rate: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- partial derivatives, where the L1 and L2 norms first appear: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- mean squared error: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- polynomial of degree 15 and its columns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- feature selection: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- sparse data; few rows and many features (small n, large p): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- hyperparameter, validation set, test set: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- `Ridge` and `Lasso` in code, coordinate descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/
- `RidgeCV`, `LassoCV`, pipelines, and cross-validation for rows in time order: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/

## What problem this solves
- known from the post before: penalty on large weights added to the cost. model follows training rows less closely. can predict new rows better. strength $\lambda$
- ridge: penalty on squared weights. shrinks all, in general none exactly 0. so every feature stays in the model
- wanted sometimes: a model that uses only the features that matter
- **lasso**: penalty on the sizes of the weights, not squared. can set weights to exactly 0 = feature out of the model
- **elastic net**: both penalties together
- open question from the post before: how $\lambda$ is chosen. answered at the end

## Running example: four deliveries. Figure `data`
- two features, both scaled to mean 0, standard deviation 1 (link)
- distance $x_1$: $+1$ long trip, $-1$ short. van $x_2$: $+1$ van B, $-1$ van A. $y$: minutes

| Delivery | $y$ | Predicted, no penalty |
| --- | --- | --- |
| long, van B | 16 | 15 |
| long, van A | 12 | 13 |
| short, van B | 6 | 7 |
| short, van A | 6 | 5 |

- (the figure already holds this table: no need to print it again)
- best fit with no penalty: $h_\theta(x) = 10 + 4x_1 + 1x_2$. $\theta_1 = 4$ distance, $\theta_2 = 1$ van
- the van's 1 minute: maybe an accident of these four rows
- the two features are uncorrelated here: needed for the simple rules further down
- `data`: the table, and the two weights as bars

## The lasso cost: sum of absolute values. Figure `pen`
- absolute value: size of a number without its sign. $|-3| = 3$

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2 \\
& + \lambda \sum_{j=1}^{d} |\theta_j|
\end{aligned}
$$

- first part: usual cost over $n$ training rows (link), same as in ridge
- second part: absolute weights of the $d$ features added, times $\lambda$. $\lambda \ge 0$. $\lambda = 0$: plain linear regression
- sum from $j = 1$: $\theta_0$ not penalised, same reason as in ridge
- ridge penalty for comparison: $\frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2$. ridge has $\lambda/2$, lasso has $\lambda$: no square, so no 2 to cancel
- sum of absolute values = L1 norm of the weights. so lasso = **L1 regularization**, ridge = **L2 regularization** (squared L2 norm). depth: link
- **lasso** = least absolute shrinkage and selection operator
- features scaled first, as for ridge: one $\lambda$ for all weights
- `pen`: both penalties on one weight, $\lambda = 1$. $\theta^2/2$: bowl, flat near 0. $|\theta|$: V, slope of size 1 right down to the tip. equal at weights 2 and $-2$, both 2

### Why ridge is often tried first
- question worth asking: why squares at all, why not always absolute values?
- squares charge a large weight far more: weight 4, $\lambda = 1$: ridge $16/2 = 8$, lasso 4. ridge's push on it is 4, lasso's is 1. so steep slopes come down in fewer steps under ridge
- condition: only for weights larger than 1 in size is ridge's push the stronger one. below 1, lasso's push is stronger
- the square has a slope at every point, as gradient descent needs. absolute value: corner at 0, no slope there

## The sign function. Figure `sign`
- gradient descent: each weight takes a small step against the slope of the cost (link)
- slope of $\theta^2/2$: $\theta$. fades as the weight gets small
- slope of $|\theta|$: $+1$ for every positive weight, $-1$ for every negative weight. at 0 the two sides disagree: no slope
- **sign function** (also signum) puts 0 in the gap:

$$
\mathrm{sign}(\theta_j) =
\begin{cases}
-1 & \text{if } \theta_j < 0 \\
0 & \text{if } \theta_j = 0 \\
+1 & \text{if } \theta_j > 0
\end{cases}
$$

- `sign`: slope of each penalty against the weight. ridge: straight line, the weight itself. lasso: a step, $-1$, 0, $+1$
- lasso step. same short name as in the post before for the derivative of the fit part:

$$
g_j = \frac{1}{n}\sum_{i=1}^{n}\left(h_\theta(x^{(i)}) - y^{(i)}\right)x_j^{(i)}
$$

$$
\begin{aligned}
\theta_0 &\leftarrow \theta_0 - \alpha\, g_0 \\
\theta_j &\leftarrow \theta_j - \alpha\, g_j - \alpha\lambda\,\mathrm{sign}(\theta_j)
\end{aligned}
$$

- second line for $j = 1$ to $d$. $\alpha$: learning rate. $x_0^{(i)} = 1$. all updated at once from the old values
- question worth asking: absolute value in the penalty, so must the weight be positive? no. step uses its sign: positive weight pushed down, negative weight pushed up, both towards 0
- question worth asking: does the sign only decide between adding and subtracting? yes. amount always $\alpha\lambda$, however large the weight, however steep the cost
- weight exactly 0: sign 0, lasso part gone, only the fit part can move it

## Fixed step against shrinking step. Figure `steps`
- ridge step: weight times $(1 - \alpha\lambda)$, then the fit part
- `steps`: fit part left out, $\alpha\lambda = 0.1$, start 0.5, five steps
  - ridge, times 0.9: 0.5, 0.45, 0.405, 0.365, 0.328, 0.295. never reaches 0
  - lasso, minus 0.1: 0.5, 0.4, 0.3, 0.2, 0.1, 0
- fixed step can jump over 0: start 0.25, step 0.1: 0.25, 0.15, 0.05, $-0.05$, 0.05, $-0.05$, ... hops across 0 for ever. plain gradient descent lands on exactly 0 only by chance
- scikit-learn's `Lasso`: no gradient descent. coordinate descent: solves for one weight at a time, others held fixed, puts it at exactly 0 by the rule in the next part (link for code)

## Why the lowest point can sit at exactly 0. Figure `zero`
- weight settles where the pull of the fit and the pull of the penalty balance
- `zero`: cost against the van's weight, $\lambda = 1$. dashed bowl = fit part alone, lowest at 1 (its constant part left out). ridge: lowest point at 0.5. lasso: lowest point at the corner, 0
- here fit's pull on the van's weight $\theta_2$ = $1 - \theta_2$, upwards
  - ridge pulls down by $\lambda\theta_2 = \theta_2$. at 0 that is nothing, so the fit wins there. balance: $1 - \theta_2 = \theta_2$, so 0.5
  - lasso pulls down by $\lambda = 1$ at every positive weight. fit pulls up by less than 1 at every positive weight. so down to 0, and stays
- rule for lasso, any data: weight is 0 at the lowest cost when the fit's pull on it there, size of $g_j$ with $\theta_j = 0$ and the other weights at their final values, is at most $\lambda$
- rules for each weight when features are scaled AND uncorrelated. $t$ = its value with no penalty:
  - ridge divides: $\theta_j = \dfrac{t}{1 + \lambda}$
  - lasso: moves $t$ towards 0 by $\lambda$, stops at 0 if it gets there
- check at $\lambda = 1$: ridge $4/2 = 2$ and $1/2 = 0.5$. lasso $4 - 1 = 3$ and $1 - 1 = 0$
- lasso model: $h_\theta(x) = 10 + 3x_1$. van gone
- many weights at 0: **sparse** model. same word as for data that is mostly zeros (link)
- correlated features: neither rule holds as written. lasso still gives exact zeros
- deeper: the same fact as a picture of two weights at once, circle against diamond, same four deliveries: norms post (link)

## Ridge and lasso on ten weights. Figure `ten`, demo `weights`
- imagine ten scaled, uncorrelated features. weights with no penalty: 4, 1, $-3$, 0.5, 2, $-0.8$, 6, $-1.5$, 0.3, $-5$
- question to the reader before looking at the bottom row of the figure: which weights are 0 under lasso at $\lambda = 1$?
- `ten`: three rows of bars, $\lambda = 1$
  - ridge, all halved: 2, 0.5, $-1.5$, 0.25, 1, $-0.4$, 3, $-0.75$, 0.15, $-2.5$. none 0
  - lasso, each 1 nearer 0: 3, 0, $-2$, 0, 1, 0, 5, $-0.5$, 0, $-4$. features 2, 4, 6, 9 at 0: the four of size 1 or less
- ridge in proportion: 6 loses 3, 0.3 loses 0.15. lasso takes the same 1 from each: more than a light weight has
- demo `weights`: same ten weights. outlines = no penalty, filled bars = at the chosen $\lambda$, 0 to 6 in steps of 0.1. drag along the track. buttons ridge, lasso, reset. line on top counts the weights at 0
- to try: smallest $\lambda$ at which lasso keeps only three features. then switch to ridge there
- answer after the demo: $\lambda = 3$. features 1, 7, 10 left, with 1, 3, $-2$. ridge at 3: every weight divided by 4, all ten still used

### Correlated features: a polynomial of degree 15
- degree 15 polynomial (link) on a few noisy points along a wave: overfits, some weights very large
- ridge, scikit-learn's `alpha` about $2 \times 10^{-7}$ (0.0000002): curve comes close to the wave. weights that large: even a tiny strength costs a lot. so the right size of the strength depends on the data
- heavy weights come down. small weight of feature 7 went up. reason: powers of $x$ strongly correlated, share the work. heavy ones shrink, a neighbour takes over part of it
- the divide rule: only for uncorrelated features
- ridge, all strengths tried: no weight at 0
- lasso, same data, at the strength shown: features 7 to 11 at 0. other ten of the 15 do the predicting

## Elastic net and the mix ratio
- question worth asking: why only one of the two penalties?
- both added. **mix ratio** $r$, 0 to 1, shares the strength between them. second hyperparameter beside $\lambda$

$$
\begin{aligned}
J(\theta) = {} & \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2 \\
& + r \frac{\lambda}{2} \sum_{j=1}^{d} \theta_j^2 \\
& + (1 - r) \frac{\lambda}{2} \sum_{j=1}^{d} |\theta_j|
\end{aligned}
$$

- $r = 1$: ridge only. $r = 0$: lasso only. between: a mix
- in this form the lasso part has $\lambda/2$, the lasso cost above has $\lambda$. so $r = 0$ at $\lambda = 2$ = plain lasso at strength 1
- deliveries at $\lambda = 2$:

| $r$ | Distance | Van |
| --- | --- | --- |
| 1, ridge | 1.33 | 0.33 |
| 0.5 | 1.75 | 0.25 |
| 0, lasso | 3 | 0 |

- how, for scaled uncorrelated features: first move $t$ towards 0 by $(1-r)\lambda/2$, stop at 0, then divide by $1 + r\lambda$. row $r = 0.5$: $(4 - 0.5)/2 = 1.75$, $(1 - 0.5)/2 = 0.25$
- elastic net can give exact zeros too, for any $r$ below 1 and $\lambda$ above 0: $r = 0.5$, $\lambda = 4$: distance $(4 - 1)/3 = 1$, van $(1 - 1)/3 = 0$
- why use it: highly correlated features. lasso tends to keep one of such a group and drop the rest, and which one can be chance. ridge part spreads the weight over the group
- small check, made-up data, 200 rows, two features that are almost copies (correlation 0.997), target built from what they share: `Lasso(alpha=0.5)` gives 2.44 and 0. `ElasticNet(alpha=0.5, l1_ratio=0.5)` gives 1.21 and 1.18
- scikit-learn: `ElasticNet(alpha=..., l1_ratio=...)`. `l1_ratio` = share of the LASSO penalty, the opposite way round from $r$: `l1_ratio=1` lasso only, `l1_ratio=0` ridge only
- its lasso part has no 1/2: so `l1_ratio` $= 1 - r$ only at the two ends, not between. row $r = 0.5$, $\lambda = 2$ of the table = `ElasticNet(alpha=1.5, l1_ratio=1/3)`

## Choosing between L1 and L2

| | Weights | Use when |
| --- | --- | --- |
| Ridge, L2 | all small, in general none 0 | most features help |
| Lasso, L1 | some exactly 0 | many are irrelevant |
| Elastic net | small, some 0 | features are correlated |

- L1: feature selection, and a model a person can read. the zeros fall on weak or irrelevant features
- L2: plain aim of less overfitting, every feature kept
- L2: smooth, plain gradient descent fits it. L1: corner at 0, plain gradient descent not efficient, other methods used (coordinate descent)

## Worked example: two steps by hand. Figure `bp`
- three patients. $x_1$ diastolic blood pressure (the lower of the two readings), $x_2$ body mass index (BMI), $y$ relative risk of coronary heart disease

| Diastolic | BMI | Risk |
| --- | --- | --- |
| 80 | 35 | 1.81 |
| 80 | 25 | 1.22 |
| 100 | 30 | 1.71 |

- (the figure holds this table too, with predictions and errors)
- start $\theta_0 = 5$, $\theta_1 = \theta_2 = -0.03$. $\alpha = 0.02$, $\lambda = 5$, $n = 3$. $\alpha\lambda = 0.1$, ridge factor 0.9
- first prediction: $5 - 0.03 \times 80 - 0.03 \times 35 = 1.55$. error = prediction minus truth $= 1.55 - 1.81 = -0.26$. other two: 1.85, error $+0.63$. 1.10, error $-0.61$
- errors times diastolic, added: $-20.8 + 50.4 - 61 = -31.4$. fit part $-\frac{0.02}{3} \times (-31.4) = +0.2093$
- errors times BMI, added: $-9.1 + 15.75 - 18.3 = -11.65$. fit part $+0.0777$
- errors added: $-0.24$. $\theta_0$: $5 + 0.0016 = 5.0016$, same in all three
- `bp`: this first step for $\theta_1$, three ways
  - none: $-0.03 + 0.2093 = 0.1793$
  - ridge: $-0.03 \times 0.9 + 0.2093 = 0.1823$
  - lasso: sign of $-0.03$ is $-1$, lasso part $-0.1 \times (-1) = +0.1$. $-0.03 + 0.1 + 0.2093 = 0.2793$
- after step 1:

| | $\theta_1$ | $\theta_2$ |
| --- | --- | --- |
| None | 0.1793 | 0.0477 |
| Ridge | 0.1823 | 0.0507 |
| Lasso | 0.2793 | 0.1477 |

- step 2: weights now positive, both penalties push down. ridge multiplies by 0.9, lasso takes 0.1. fit part far larger than either
- predictions now between about 20 and 37, true risks below 2
- no penalty: predictions 21.02, 20.54, 24.36. errors times diastolic add to 5,347.6. fit part for $\theta_1$: $-35.65$
- after step 2 ($\theta_0$: none 4.5937, ridge 4.5867, lasso 4.3604):

| | $\theta_1$ | $\theta_2$ |
| --- | --- | --- |
| None | $-35.47$ | $-12.18$ |
| Ridge | $-36.10$ | $-12.40$ |
| Lasso | $-55.87$ | $-19.22$ |

- meaning: weights blowing up, not settling. learning rate much too large for unscaled features near 100. no penalty repairs that
- two steps say nothing about which penalty is better. scaled columns: a workable step, and one $\lambda$ fair to every feature

## Lasso to pick features: the gene study. Figure `genes`
- lasso = a feature selection method (link), done while fitting
- study of breast cancer: features = human genes, target = the cancer. a person has about 20,000 genes, a study far fewer patients: few rows, many features (link). genes must be filtered with care
- 15 genes for illustration, none correlated with another
- `genes`: lasso keeps weights on genes 1 to 6 and 11 to 13. genes 7 to 10, 14, 15 at 0
- kept: the genes that help predict this cancer. a weight shows help in predicting, not proof of a cause
- weight 0: does not help here, given the others. may matter for something else
- with correlated features a 0 is weaker evidence: a dropped feature may be a near copy of a kept one
- when to read the weights: after training has stopped. a step changes the cost by less than the threshold $\epsilon$ (epsilon), and errors on training and unseen rows are acceptable
- weights at 0, or very close to 0 when fitted by gradient descent: features to drop
- question worth asking: is lasso applied to the test data to see which weights shrank? no. weights come from the training rows. scoring unseen rows does not change them

## How the strength is chosen. Figure `lam`
- $\lambda$: hyperparameter, set before training, not learned (link)
- training error cannot choose it: lowest at $\lambda = 0$ always, since a penalty can only move the weights away from the closest fit
- so: some rows held back = validation set. train at several strengths, score each on those rows, keep the lowest error
- four more deliveries held back. $\hat{y}$ = lasso at $\lambda = 1$: $10 + 3x_1$

| Delivery | $y$ | $\hat{y}$ |
| --- | --- | --- |
| long, van B | 14 | 13 |
| long, van A | 12 | 13 |
| short, van B | 6 | 7 |
| short, van A | 8 | 7 |

- each missed by 1: mean squared error 1
- mean squared error (penalty not counted in it) at each strength:

| $\lambda$ | Training | Held back |
| --- | --- | --- |
| 0 | 1 | 3 |
| 1 | 3 | 1 |
| 2 | 6 | 2 |
| 3 | 11 | 5 |

- `lam`: both curves. training only rises. held-back lowest at $\lambda = 1$
- at 0: van's weight still in. in the held-back rows the two vans average the same, 10 minutes: van's minute was an accident of the training rows
- past 1: penalty cuts into the distance weight, model underfits
- from $\lambda = 4$: every weight 0, flat line at 10
- a very large strength in general: ridge weights close to 0, lasso weights exactly 0
- scikit-learn's name for the strength is `alpha`. `Lasso`: same number as $\lambda$ here. `Ridge`: `alpha` $= n\lambda$ (post before)

### Cross-validation
- few rows: chosen $\lambda$ depends on which rows happened to be held back
- **cross-validation**: makes the choice depend less on that chance
  - training rows split into $k$ parts of about equal size, often 5 (parts also called folds)
  - each part is held back once, model trained on the other $k - 1$ parts
  - $k$ errors averaged, for each $\lambda$
  - $\lambda$ with the lowest average chosen. model trained once more, on all the training rows
  - test set scores that model once, at the end
- rows in time order: parts cut in time order, trained only on earlier rows (link)
- scikit-learn: `LassoCV` (5 parts unless told otherwise), `RidgeCV` (holds back one row at a time unless given `cv=5`)

## Remember
- lasso adds $\lambda$ times the sum of absolute weights = L1 norm. $\theta_0$ left out
- lasso part of a step: $\alpha\lambda\,\mathrm{sign}(\theta_j)$, fixed amount towards 0. ridge: weight times $(1 - \alpha\lambda)$
- scaled, uncorrelated features: ridge divides every weight by $1 + \lambda$, lasso takes $\lambda$ off each and stops at 0
- lasso: sparse model, selects features
- elastic net: both. $r = 1$ ridge, $r = 0$ lasso. suits correlated features
- $\lambda$: by the error on held-back rows or by cross-validation. never by the training error, never by the test set

## Symbols
- $\theta_j$: "theta j". weight of feature $j$. $\theta_0$: intercept, not penalised
- $|\theta_j|$: "absolute value of theta j". its size without the sign
- $\lambda$: "lambda". strength of the penalty
- $\alpha$: "alpha". learning rate. (not scikit-learn's `alpha`)
- $\mathrm{sign}(\theta_j)$: "sign of theta j". $-1$, 0 or $+1$
- $g_j$: "g j". derivative of the fit part for weight $j$
- $r$: "r". mix ratio of elastic net
- $t$: "t". value of a weight with no penalty
- $n$, $d$: number of training rows, number of features
- $\hat{y}$, $h_\theta(x)$: "y hat", "h theta of x". prediction
- $k$: "k". number of parts in cross-validation
- in the figures: "strength" = $\lambda$

## Test yourself
1. scaled, uncorrelated features. weights with no penalty 5, $-2$, 0.4. weights under ridge and under lasso at $\lambda = 1$?
   - ridge 2.5, $-1$, 0.2. lasso 4, $-1$, 0
2. weight $-0.4$, learning rate 0.1, strength 2, fit part of the step adds 0.05. weight after one lasso step?
   - sign $-1$. lasso part $-0.1 \times 2 \times (-1) = +0.2$. $-0.4 + 0.05 + 0.2 = -0.15$
3. which penalty: (a) 2,000 features, 100 rows, need to know which features matter. (b) 20 features that all help, model overfits. (c) features in tightly correlated groups
   - (a) lasso: irrelevant weights to 0. (b) ridge: shrinks all, removes none. (c) elastic net: weight shared across a group
4. why can the test set not choose $\lambda$, and which rows do? (link: workflow post)
   - a score on rows that helped to choose a setting tends to look better than the model does on new rows. validation set, or cross-validation on the training rows
5. draw $|\theta|$ and $\theta^2/2$ from memory, mark the slope of each near 0. which gives exact zeros, and why?
   - $|\theta|$: V, slope of size 1 up to its tip. $\theta^2/2$: bowl, flat at the bottom. lasso: its pull towards 0 stays the same however small the weight. ridge's pull fades
6. deliveries, elastic net, $r = 0.5$, $\lambda = 4$. the two weights?
   - move by $(1 - 0.5) \times 4/2 = 1$, divide by $1 + 0.5 \times 4 = 3$. distance $3/3 = 1$, van 0
