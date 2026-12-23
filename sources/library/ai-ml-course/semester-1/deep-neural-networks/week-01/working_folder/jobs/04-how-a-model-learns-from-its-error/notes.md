# Facts for "How a model learns from its error"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- classification, a classifier: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- parameter, coefficients, weights and bias of a linear model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- test set, judging a model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- encoding a word as numbers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- linear regression, $h_\theta(x)$, the hypothesis space: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- why errors are squared, the cost function $J$ with $\frac{1}{2n}$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- gradient descent, when to stop: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- all rows, one row or a few per update: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/
- MSE and RMSE as scores: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- polynomial regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- layers, a network as a chain of functions: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- features, labels, supervised learning: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- backpropagation, weights and biases of a network: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- the sigmoid: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- where the binary cross-entropy formula comes from, why not squared error: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- order of reading: all "introduction-to-machine-learning" posts and deep learning posts 01 and 03 of week-01 = earlier. the last three in this list = later, to be named as coming later

## What problem this solves
- a model starts out giving wrong answers. question: how does it get better, and what exactly changes inside it?
- answer, the same for a straight line and a deep network, a loop: predict. measure how far off with a loss function. change the model's numbers so the loss gets smaller. repeat
- known already for a straight line: gradient descent in the Machine Learning subject (link). a deep network learns the same way

## Data in, model out. Figure `pipeline`
- `pipeline`: two rows of boxes, arrows = "flows to". top, training: data into a learning algorithm, which holds a loss function inside it, a model comes out. bottom, in use: new input into the model, prediction $\hat{y}$ comes out
- **training**: the stage in which the learning algorithm builds the model from the data
- loss function: used by the learning algorithm to judge each attempt

## The example: price per square foot. Table, no figure
- task: predict the price per square foot of a home in Kolkata
- table, four columns:
| Row $i$ | Locality, $x_1$ | Size in sq ft, $x_2$ | Price per sq ft in rupees, $y_i$ |
| --- | --- | --- | --- |
| 1 | Dum Dum | 800 | $y_1 = 800$ |
| 2 | Garia | 750 | $y_2 = 1200$ |
| 3 | Jadavpur | 1100 | $y_3 = 1500$ |
| new | A | B | unknown: the model gives $\hat{y}$ |
- ask the reader before the table: which facts about a home would help predict its price?
- features: locality, size. label: price per square foot (link: features and labels). each row = features with their label, so supervised learning
- small number under $x$ counts features: $x_1$ locality, $x_2$ size, $d = 2$. small number under $y$ counts rows: $y_1$ to $y_3$, $N = 3$
- clash to warn of: in the post on features and labels, $x_i$ = the whole row $i$ of features. here $x_1$, $x_2$ = single features. the Machine Learning posts write a whole row as $x^{(i)}$, row number in brackets above. not needed again in this post
- **prediction**: written $\hat{y}$, said "y hat"

## Holding one row back. Figure `holdout`
- how to find out whether a model is any good: ask about a row whose answer is known to us, but which the model has not seen
- here: train on Dum Dum and Garia only. learning algorithm builds a function $f$. then ask for Jadavpur
- suppose it predicts 1200. true value 1500. error 300 rupees per square foot, too low. 1200 = supposed, for illustration, not computed from the two rows
- `holdout`: three steps. 1 train: the two training rows tinted, Jadavpur dashed, held back. 2 predict: $\hat{y} = 1200$. 3 compare: ring at 1200 and dot at 1500 on a scale, gap marked 300 too low
- learned function takes only the features: $\hat{y} = f(x)$
  - labels used in training only, to build $f$
  - written as $f(x_i, y_i)$, model would need the price in order to predict the price
- held-back row = a test set of one row (link: test set). real test sets hold many rows, one row says little
- like a test the code was not written from
- condition: honest only while the row stays out of training. parameters changed to shrink Jadavpur's 300 -> Jadavpur is being trained on, no longer a test
- done properly: errors on the training rows drive the changes. test row left untouched, scored only at the end

## The form stays, the numbers change. Figure `family`
- suppose training gave an equation of this form:

$$
\hat{y} = 2x_1 + 3x_2 + 1
$$

- numbers 2, 3, 1: only to show the form. with a real size of 1100, $3x_2$ alone is 3300, so it does not give 1200. locality is a name, has to be turned into a number or numbers first (link: encoding). $x_1$ here = one number
- form, fixed: each feature times a number, added up, plus a constant
- **parameters**: the numbers the model learns, here 2, 3 and 1 (link). also called coefficients. 1 = the intercept
- called linear: each feature only to the first power, no two features multiplied together
- training changes 2, 3 and 1 to lower the error on the training rows. never the form
- familiar case: $y = mx + c$. change $m$: line turns. change $c$: line moves up or down. always still a straight line. a circle: change centre and radius, still a circle
- `family`: left panel, four straight lines with different $m$ and $c$, one highlighted. right panel, three circles with different centres and radii, one highlighted. each panel = one family
- **family of models**: all the models one form can give by changing only its parameters. same thing as the hypothesis space of the Machine Learning subject (link)
- **model**: the form with the trained numbers in it. the model is the equation itself
- each kind of model has its own form. linear regression:

$$
h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \dots + \theta_d x_d
$$

- $h_\theta(x)$: the prediction, the same as $\hat{y}$. $\theta_0$: intercept. $\theta_1$ to $\theta_d$: coefficients of the $d$ features
- house equation = this form with $d = 2$, $\theta_0 = 1$, $\theta_1 = 2$, $\theta_2 = 3$
- learning algorithm does not invent the form. **training a model** = finding the parameter values with which it fits the training data best, as measured by the loss
- training cannot rescue a wrong form. example: no straight line fits points on a curve. then the family has to change, two ways:
  - widen it: add terms such as $x^2$, as polynomial regression does (link)
  - choose a different kind of model
- Java comparison: form = a method whose code is fixed and which reads a few constants from configuration. training rewrites the configuration, never the code. small code block, copy exactly:

```java
// the form: fixed code. w1, w2 and b: the parameters
double predict(double x1, double x2) {
    return w1 * x1 + w2 * x2 + b;   // now 2, 3 and 1
}
```

## Measuring the error: mean squared error. Figure `mse`
- heading must be exactly "Measuring the error: mean squared error" (another post links to it)
- many rows, many errors -> one number needed
- usual choice when the model predicts a number, **mean squared error**, MSE:

$$
\text{MSE} = \frac{1}{N} \sum_{i=1}^{N} \left( \hat{y}_i - y_i \right)^2
$$

- $N$ rows. $\hat{y}_i$ prediction for row $i$. $y_i$ its true value
- steps: error of each row, predicted minus true. square it. add up. divide by $N$, an average, so the result does not grow only because there are more rows
- why square (link: why errors are squared): errors above and below the truth would cancel when added. a large error counts for much more: twice the error, four times the square
- worked example, three rows, only true and predicted values needed, never the features:
| row | $y$ | $\hat{y}$ | $\hat{y} - y$ | squared |
| --- | --- | --- | --- | --- |
| 1 | 3 | 3.2 | $+0.2$ | 0.04 |
| 2 | 2 | 1.9 | $-0.1$ | 0.01 |
| 3 | 5 | 4.7 | $-0.3$ | 0.09 |
- sum 0.14. MSE $= 0.14 / 3 \approx 0.047$
- `mse`: the same table drawn, so no need to type the table again. each squared error is a square whose side is the error. last, highlighted: a square with the mean area, 0.047
- error of 0.3 gives 0.09 of the 0.14, about 64%: the largest error dominates
- MSE has no square root. its square root = **root mean squared error**, RMSE, in the units of $y$ (link: scores). here $\sqrt{0.14 / 3} \approx 0.216$ = side of the highlighted square
- cost function $J$ of linear regression: same sum divided by $2n$, $n$ = number of rows there, as $N$ here (link). so $J$ = half the MSE. halving every value does not move the lowest point -> same best parameters

## The objective: make the loss small. Figure `loop`
- names for the function that measures the error: error function, **loss function**, cost function, **objective function**. used here for one idea: one number for how badly the model is doing
- deeper: some books keep "loss" for one row, "cost" for the average over all rows
- convention: lower is better. a score where higher is better, such as accuracy: put a minus sign in front, then lower is better
- learning = improving at a task over time. the loss measures the improvement
- objective of training: make the loss as small as possible. so learning = an optimisation problem: find the parameter values where the loss is lowest
- `loop`: six boxes. design the model. predict on data. measure the loss. check: loss small enough? yes -> stop. no -> update parameters, arrow back up to predict on data
- start: usually random parameters
- houses: each pass measures the error on Dum Dum and Garia, moves the parameters to shrink it. Jadavpur scored once, at the end
- when to stop, two tests:
  - loss below a small threshold $\epsilon$, said "epsilon", such as 0.001. size set by how much error the task can accept. fails when the family cannot get that low: the loss never reaches it
  - common test: compare the loss before and after a pass, stop when it changes by less than $\epsilon$ (link: gradient descent, when to stop)
- one pass of the loop may read all the rows, or a fresh handful of them (link: all rows, one row or a few)
- comparison, short: teaching a child to write the letter A. teacher knows a correct A, compares each attempt with it, corrects the next one. close enough -> stop, on to B

## The four parts of every deep learning problem. Figure `wake`
- true of every machine learning problem in these posts that is trained this way, not only deep learning
- **wake word**: the word that switches on a voice assistant, such as "Alexa" or "Hey Siri". wake word model: listens to a short audio clip, answers whether the word was said
- `wake`: sound wave, audio clip, into a box "wake word model", out comes yes / no
- table, three columns:
| Part | House prices | Wake word |
| --- | --- | --- |
| **Data**: examples to learn from | the rows of the table | labelled audio clips |
| **Model**: turns data into predictions | $\hat{y} = 2x_1 + 3x_2 + 1$ | a deep network |
| **Objective**: how badly the model is doing | mean squared error | binary cross-entropy (next section) |
| **Learning algorithm**: adjusts the parameters to make the objective small | gradient descent | gradient descent, with slopes from backpropagation (last section) |
- `pipeline` at the top already shows these four: data, learning algorithm with the loss inside, model
- a model may take in one type of data and give out another. sound in, yes or no out. face recognition: photo in, yes or no out
- deep model does this by many transformations in a row, a chain of functions (link: layers)
- to build a wake word model: pin down the input and the output exactly. choose a family of models. collect many clips, each labelled: holds the wake word or not. train
- same family suits "Alexa" and "Hey Siri": similar tasks. same form, different clips, so different parameters at the end

## A loss for yes or no: binary cross-entropy. Figure `bce`
- heading must be exactly "A loss for yes or no: binary cross-entropy" (another post links to it)
- wake word model answers yes or no = a classifier (link). label $y$: 1 for yes, 0 for no. output $\hat{y}$: number between 0 and 1, the predicted chance of yes
- reminder, logarithms: $\log$ here = natural logarithm. $\log 1 = 0$. log of a number between 0 and 1 is negative, falls without limit as the number nears 0
  - $\log 0.9 = -0.105$, $\log 0.5 = -0.693$, $\log 0.1 = -2.303$
- idea first: loss of a row = minus the log of the chance the model gave to the right answer. right answer given a chance near 1: loss near 0. given a chance near 0: very large loss
  - row with $y = 1$: loss $-\log \hat{y}$
  - row with $y = 0$: loss $-\log(1 - \hat{y})$, where $1 - \hat{y}$ = predicted chance of no
- both in one formula, averaged over the rows, **binary cross-entropy**, BCE:

$$
\text{BCE} = -\frac{1}{N} \sum_{i=1}^{N} \left[ y_i \log \hat{y}_i + (1 - y_i) \log (1 - \hat{y}_i) \right]
$$

- $y_i$ label of row $i$, $\hat{y}_i$ predicted chance of yes for that row
- for any one row only one term counts, the other is multiplied by 0. $y_i = 1$: second term gone. $y_i = 0$: first term gone
- minus sign in front: logs are negative, the minus makes the loss positive. without it lower would no longer mean better
- `bce`: loss of one row against $\hat{y}$ from 0 to 1. highlighted curve, $y = 1$: near 0 at $\hat{y} = 1$, grows without limit towards $\hat{y} = 0$. other curve, $y = 0$: its mirror image. marked points: 0.105 (yes at 0.9), 0.223 (no at 0.2), 2.303 (yes at 0.1)
- worked example, two rows:
  - row 1: $y = 1$, $\hat{y} = 0.9$. loss $-\log 0.9 = 0.105$
  - row 2: $y = 0$, $\hat{y} = 0.2$, so chance of no 0.8. loss $-\log 0.8 = 0.223$
  - BCE $= (0.105 + 0.223) / 2 = 0.164$
- row 1 given $\hat{y} = 0.1$ instead, a confident wrong answer: loss $-\log 0.1 = 2.303$, about 22 times 0.105
- why not MSE, two reasons:
  - label 0 or 1 and $\hat{y}$ between 0 and 1: squared error of a row never passes 1. confident wrong answer costs far less than under BCE, which has no limit. for the row above, $y = 1$, $\hat{y} = 0.1$: squared error 0.81, BCE 2.303
  - when $\hat{y}$ comes from a **sigmoid**, an S-shaped function that squeezes any number into 0 to 1 (link, later): MSE gives a loss surface (loss plotted against the parameters) with flat stretches, where gradient descent barely moves and training stalls
- MSE for yes or no: possible, but a poor choice. BCE: the usual one
- where the formula comes from: later post (link)

## The learning algorithm. No figure
- **learning algorithm**: procedure that searches for the parameter values that make the loss smallest
- most common in deep learning: gradient descent. from the current parameters, a small step in the direction that lowers the loss fastest. repeat (link)
- parameters of a neural network: the weights on the connections, and a bias for each node after the input layer. constant 1 in the house equation plays the part of a bias. machine learning says coefficients and intercept, networks say weights and biases
- **backpropagation**: works out the slope for each weight and bias = how the loss changes as that number changes. gradient descent then uses the slopes to change them. two separate jobs (link: later post)
- a network's form: fixed when its layers and connections are chosen (link: layers). hidden layers' functions, $h_1 = f_1(x)$ and the rest, keep their form. only the weights and biases inside them change
- so training a deep network = the same as for the line: same loop, many more parameters

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_1, x_2$ | "x one", "x two": the first and second feature |
| $d$ | "d": the number of features |
| $N$ | "N": the number of rows |
| $y_i$ | "y i": the true value, or label, of row $i$ |
| $\hat{y}_i$ | "y hat i": the prediction for row $i$ |
| $f$ | "f": the function the model has learned |
| $\theta_0, \theta_1, \dots$ | "theta zero", "theta one": the parameters of linear regression |
| $\sum_{i=1}^{N}$ | "sum over i from 1 to N": add up over all the rows |
| $\epsilon$ | "epsilon": a small threshold for stopping |
| $\log$ | "log": here the natural logarithm |

## To remember
- training: data in, model out. in use: $\hat{y} = f(x)$, features only
- test: keep rows out of training, never tune on them, score them at the end
- model = the equation. form fixed, training changes only the parameters: coefficients in machine learning, weights and biases in a network. no member of the family fits: widen the family (terms such as $x^2$) or choose another kind of model
- MSE = mean of the squared errors. true 3, 2, 5, predicted 3.2, 1.9, 4.7: 0.047
- lower loss is better. loop: predict, measure, check, update, until the loss is small enough or has nearly stopped changing
- four parts: data, model, objective, learning algorithm. yes or no: objective usually binary cross-entropy. algorithm usually gradient descent, in a network with slopes from backpropagation

## Test yourself
1. true values 4, 1, 6. predictions 5, 1, 4. find MSE and RMSE -> errors 1, 0, $-2$. squares 1, 0, 4. MSE $= 5/3 \approx 1.667$. RMSE $= \sqrt{5/3} \approx 1.291$
2. BCE of two rows: a no predicted at $\hat{y} = 0.9$, a yes predicted at $\hat{y} = 0.5$. which row costs more, and why? -> no at 0.9: $-\log(1 - 0.9) = -\log 0.1 = 2.303$. yes at 0.5: $-\log 0.5 = 0.693$. BCE $= 2.996 / 2 \approx 1.498$. first row costs more: wrong answer given a chance of 0.9, a confident mistake. at 0.5 the model was only unsure
3. model is a straight line, $\hat{y} = mx + c$. can training fix it, or must the family change? (a) every prediction is 300 too low. (b) the line rises while the data falls. (c) the points lie on a curve that bends back down -> (a) training, raise $c$ by 300. (b) training, $m$ becomes negative, $c$ changes to match. (c) family must change: no straight line follows such a curve. add a term such as $x^2$, or choose a different kind of model
4. a model is trained on all three rows of the house table, then scored on the same three rows, error 0. why does this say little about a new home? -> it has already seen those answers. also: with locality coded as one number, the form has three parameters, and three parameters can usually fit three rows exactly, whatever the rows say. honest test: a row held back from training, never tuned on
5. a network is a chain of layers, each a function of the one before (link: layers). what does training change in it, what does it leave? -> changes the parameters: weights on the connections, bias of each node after the input layer. leaves the form: number of layers, nodes in each, how they are connected
6. draw the training loop from memory: six boxes, and where each answer of the check leads -> design the model, predict on data, measure the loss, check "loss small enough?". yes: stop. no: update parameters, then back to predict on data
