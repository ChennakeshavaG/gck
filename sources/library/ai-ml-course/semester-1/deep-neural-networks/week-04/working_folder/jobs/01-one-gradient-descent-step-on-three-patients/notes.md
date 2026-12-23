# Facts for "One step of gradient descent on three patients"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.
Short post: about 1,200 words before the figures' code. The figures carry the arithmetic, the text does not repeat every number in them.

## Links (full addresses, use each once or more)
Earlier posts:
- linear neuron, bias as the weight on a constant input 1, identity activation: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- slope of the loss by the chain rule; the same rule with the error the other way round: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- design matrix, predictions $Xw$, gradient as one product, two steps on three houses, NumPy loop: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- learning rate, divergence, the half in the cost, where $1/N$ comes from: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- epoch, one pass over the data: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/
- scaling features in this subject: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- same three patients, number by number, longer walks at several rates, a demo: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/
- closed form solution: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- standardizing a column: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- planes: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/

Later posts, to be named as coming later:
- slope of the same form for a classifier: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- batch, stochastic and mini-batch, a classifier's steps with numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/

## What problem this solves
- known (link, matrix form): one gradient descent step = two matrix products. worked there on three houses, one feature, small numbers
- here: the same step on patient data, two features, one around 30, the other around 90
- then a check of the cost before and after. shows what goes wrong when features are not scaled
- a library that trains by gradient descent repeats this kind of arithmetic many times
- scikit-learn's `LinearRegression` does not: solves for the best weights directly, no steps (link, closed form)
- the Machine Learning post has the same problem number by number (link)

## The problem. Figure `patients`
- three patients. target $y$ = relative risk of coronary heart disease
- four measurements: systolic pressure (SP), BMI, diastolic pressure (DP), waist. pressures in mm Hg
- given: the risk depends on BMI and DP only, linearly. SP and waist not used
- (BMI, DP, $y$): patient 1 (35, 80, 1.81). patient 2 (25, 80, 1.22). patient 3 (30, 100, 1.71)
- `patients`: the table, used columns highlighted, marked $x_1$ (BMI) and $x_2$ (DP), the other two greyed

## The model as one neuron. Figure `neuron`
- linear neuron (link, one neuron), $d = 2$ features:

$$
\hat{y} = w_0 + w_1 \cdot \text{BMI} + w_2 \cdot \text{DP}
$$

- $\hat{y}$: predicted risk. $w_1$, $w_2$: weights of BMI and DP. $w_0$: bias, weight on the input $x_0$, which is 1 in every row
- features the other way round ($w_1$ for DP): only the names change. here $w_1$ is always the BMI weight
- activation $f(z) = z$: the sum goes out unchanged
- `neuron`: three inputs 1, BMI, DP, each connection with its starting weight, output $\hat{y}$
- given: $w_0 = 5$, $w_1 = w_2 = -0.03$, learning rate $\eta = 0.02$. problems of this kind often write the learning rate as $\alpha$ (alpha): same thing
- two features: the model is a plane above the floor of BMI and DP (link, planes). training tilts and lifts it towards the three patients

## The cost and its gradient
- $N = 3$ rows. some books write $m$ for the number of rows
- cost $J$ = half the mean squared error. half cancels the 2 from the square (link, loss bowl):

$$
J = \frac{1}{2N} \sum_{i=1}^{N} \left( \hat{y}_i - y_i \right)^2
$$

- slope for one weight = average over the rows of error times that weight's input. bias: input 1 (link, chain rule)
- design matrix $X$: one row per patient, a 1 in front, $3 \times 3$ here. $w$: the three weights in a column, bias first
- gradient $\nabla J$ ("nabla J") = column of the three slopes (link, matrix form):

$$
\nabla J = \frac{1}{N} X^T (Xw - y)
$$

- $X^T$: $X$ with rows and columns swapped
- error here is $\hat{y} - y = Xw - y$, prediction minus target. week 3 used $e = y - \hat{y}$, its negative, and $-X^T e / N$. minus sign moves into the error, same vector (link, chain rule post has both side by side)
- update: every weight against its slope, all at once, $w \leftarrow w - \eta \nabla J$

## The step, drawn. Figures `forward`, `backward`
Forward: predictions, then errors, all from the starting weights
- predictions $Xw$: 1.55, 1.85, 1.10
- patient 1: $5 - 0.03 \times 35 - 0.03 \times 80 = 5 - 1.05 - 2.40 = 1.55$
- errors $\hat{y} - y$: $-0.26$, $0.63$, $-0.61$. patients 1 and 3 predicted too low, patient 2 too high
- `forward`: both calculations, patient 1's row and prediction highlighted

Backward: from the errors to new weights
- each row of $X^T$ belongs to one weight: ones, BMI values, DP values. row times errors = that weight's sum of error times input
- DP row: $80 \times (-0.26) + 80 \times 0.63 + 100 \times (-0.61) = -20.8 + 50.4 - 61.0 = -31.4$

| Weight | Sum | Slope (sum / 3) | Step (slope times 0.02) | New weight |
| --- | --- | --- | --- | --- |
| $w_0$ | $-0.24$ | $-0.08$ | $-0.0016$ | 5.0016 |
| $w_1$ | $-11.65$ | $-3.883$ | $-0.0777$ | 0.0477 |
| $w_2$ | $-31.40$ | $-10.467$ | $-0.2093$ | 0.1793 |

(this table is only for you: the figure `backward` already shows it, do not print it again)

- new = old minus step. for $w_2$: $-0.03 - (-0.2093) = 0.1793$
- all three slopes negative, so all three weights go up
- `backward`: the product, DP row highlighted, then the table of old weight, slope, step, new weight

Epochs:
- one update that reads every row = one step of batch gradient descent = one epoch, one pass over the data (link)
- ten repeats, each from the newest weights = ten epochs

## The check: the cost after the step. Figure `after`
- the arithmetic gives the new weights. it does not say whether the plane fits better
- question to the reader before the answer: did the cost go down?
- before:

$$
\begin{aligned}
J &= \frac{(-0.26)^2 + 0.63^2 + (-0.61)^2}{2 \times 3} \\
&= \frac{0.8366}{6} = 0.1394
\end{aligned}
$$

- after: predictions 21.02, 20.54, 24.36. true values 1.81, 1.22, 1.71. errors 19.21, 19.32, 22.65. cost 209.2
- cost went up, from 0.14 to 209
- `after`: one line per patient on a scale of risk. true value (dot), prediction before (grey ring) next to it, prediction after (accent ring) about 20 too high. jump split into the part from the BMI weight (short) and from the DP weight (long)
- step went past the lowest point of the cost, landed much higher on the other side
- a second step at the same rate: cost about 6 million (5.96 million). training diverges (link, learning rate)
- signs of a rate that is too large: the cost of batch descent rises after a step. condition: batch descent with the right gradient. (a wrong sign in the update also makes it rise)

Why:
- DP is 80 to 100. each error is multiplied by DP, so here the slope for $w_2$ is the largest of the three
- each prediction then multiplies the change in $w_2$, 0.2093, by DP again
- that alone raises the predictions by 16.7, 16.7 and 20.9. all true values below 2
- BMI weight adds 1.9 to 2.7. bias adds 0.0016
- large inputs count twice: once in the slope, once in the prediction

Two fixes. arithmetic of the step is the same in both:
- smaller learning rate. from these starting weights on these three rows, the cost falls at every step only for $\eta$ below about 0.000235. progress then very slow. at 0.0001: cost 0.1394, 0.1323 after 1 step, 0.1315 after 100 steps (link, Machine Learning post, walks at several rates)
- scaled features. BMI and DP brought to a common scale before training, such as standardizing: each column to mean 0 and standard deviation 1 (links, feature scaling, both posts). then neither feature dominates the slopes because of its units, and a much larger rate is safe
  - check on these patients: both columns standardized, starting from the same plane, $\eta = 0.5$: cost 0.1394 to 0.0349 in one step, a quarter. limit on the rate for these scaled columns is 2, against 0.000235 for the raw ones
  - condition: "a much larger rate", still not any rate

What comes next:
- a classifier is trained by the same update, slope of the same form, error times input. model and loss differ. (condition: sigmoid output with binary cross-entropy) (links, week 4 later posts)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $N$, $d$ | "capital N", "d": number of rows (3), number of features (2) |
| $X$ | "X": the design matrix, one row per patient, a 1 in front |
| $X^T$ | "X transpose": rows and columns swapped |
| $y$, $\hat{y}$ | "y", "y hat": true risk, predicted risk |
| $w_0$, $w_1$, $w_2$ | "w zero", "w one", "w two": bias, BMI weight, DP weight |
| $J$ | "J": the cost, half the mean squared error |
| $\nabla J$ | "nabla J": the gradient, one slope per weight |
| $\eta$ | "eta": the learning rate, also written $\alpha$ |

## To remember
- one batch step, forward then backward: $\hat{y} = Xw$, errors $\hat{y} - y$, slopes $X^T(\hat{y} - y)$ divided by $N$, then $w \leftarrow w - \eta$ times the slopes. bias: input 1
- one update over all rows = one epoch of batch gradient descent
- compute the cost before and after a step. here 0.14 to 209: rate 0.02 too large for unscaled inputs of 80 to 100
- fix: a much smaller rate, or scaled features

## Test yourself
1. both features divided by 100: BMI 0.35, 0.25, 0.30, DP 0.80, 0.80, 1.00. which starting weights give the same three predictions as before? from them one step with $\eta = 0.02$. does the cost fall? -> $w = (5, -3, -3)$: feature 100 times smaller, weight 100 times larger. errors unchanged. sums $-0.24$, $-0.1165$, $-0.314$. slopes $-0.08$, $-0.03883$, $-0.10467$. new weights 5.0016, $-2.99922$, $-2.99791$. predictions 1.5535, 1.8535, 1.1039. cost 0.13943 to 0.13906, falls. the rate that blew up on the raw features is safe here, progress slow
2. same model, 1,000 patients. sizes of $X$, $w$, $X^T(\hat{y} - y)$? what are the sums divided by? -> $1000 \times 3$, $3 \times 1$, $3 \times 1$, one sum per weight. divided by $N = 1000$
3. the update on the three patients repeated ten times: how many epochs, how many updates? weights updated after each patient instead: how many updates in one epoch? -> ten epochs, ten updates, batch descent updates once per pass. three updates per epoch: stochastic gradient descent (link, later post)
4. draw the neuron from memory: inputs, starting weights, what it does with the sum. mark the bias and the input it multiplies -> inputs 1, BMI, DP. weights 5, $-0.03$, $-0.03$. adds the three products, passes the sum on unchanged (identity activation), so $\hat{y}$ is the sum. bias $w_0 = 5$, multiplies the constant 1
5. after the step every prediction is about 20 too high. without working out numbers: sign of each slope in the second step, and which way each weight moves? -> all three errors positive, all inputs positive, so all three slopes positive, all three weights go down. the errors are far larger than at the start (about 20 against 0.6), so the step back is far longer than the first one, past the lowest point again. new weights 4.594, $-12.18$, $-35.47$, predictions about $-3{,}100$ to $-3{,}900$
