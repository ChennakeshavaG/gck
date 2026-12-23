# Facts for "Linear regression: the line, the hypothesis and its parameters"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up unless said. Row, column, feature, target, training, test set, overfitting already known to the reader: a short reminder each. Letters fixed, later posts use them: $\theta$, $h_\theta(x)$, $\hat{y}$, $J$, $n$ = number of rows, $d$ = number of features.

## Links (full addresses, use each once or more)
- data pre-processing: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- supervised learning, regression, intercept first met, predictions past the end of the data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- hypothesis and hypothesis space in general, classification, probability estimation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/
- $w$ and $b$, weighted sum, overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- loss, hyperparameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- the cost function, the next post: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- noise: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- sample and population: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- correlation is not cause: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- batch, mini-batch, online: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- closed form solution: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- polynomial regression and basis functions: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/

## The problem. Figure `houses`
- first model of this subject built in full. data taken as already prepared (link). work now: learn a pattern. simplest one: a straight line through the points
- regression = supervised learning (link) with a number as the target
- training data: $n$ pairs $(x^{(1)}, y^{(1)}), \ldots, (x^{(n)}, y^{(n)})$. $x^{(i)}$ = input of row $i$. $y^{(i)}$ = its target, a real number. raised number in brackets = row number, not a power
- wanted: a function giving a new row, never seen, a value as close to its true target as possible
- `houses`: size in square feet = $x$, price in thousands of dollars = $y$. 2104 and 460, 1416 and 232, 1534 and 315, 852 and 178. fifth house: 900 square feet, price unknown, to be predicted
- supervised, because every training row comes with its answer, the price
- other regression problems: temperature, stock price, gold price, right price for a product, exam marks, grade point average from hours of study
- answer can be a value no training row had
- other common targets (link: words of the textbook): a class such as Yes or No = classification. a probability per class = probability estimation

## Slope and intercept. Figures `parts`, `twonumbers`
- straight line = slope and intercept. school form $y = mx + c$
- $x$ = **independent variable**: given, not worked out from $y$. $y$ = **dependent variable**: value worked out from $x$
- in regression: feature = independent, target = dependent. names say which is predicted from which. they do not prove that $x$ causes $y$ (link: correlation)
- slope $m$ = change in $y$ when $x$ goes up by one = rise over run, between any two different points of the line. same everywhere on a straight line (not true of a curve)
- `parts`: $y = 0.5x + 1$. crosses the y axis at 1 = intercept. run 2 from $x$ = 2 to 4, rise 1 from $y$ = 2 to 3, slope 1/2 = 0.5
- calculus: rate of change = derivative $dy/dx$. for $mx + c$ it is $m$ at every $x$
- negative slope: line falls from left to right. used car: price falls as mileage (distance driven) rises, so $m$ below zero
- intercept $c$ = value of $y$ at $x = 0$, where the line crosses the vertical axis
- is the intercept $dy/dx$? no. $dy/dx$ is the slope
- `twonumbers`: top, slope 0.5, $c$ = 0, 1, 2: line moves up or down, does not turn. bottom, $c = 1$, $m$ = 0, 0.5, 1: line turns about the point where it crosses the y axis
- $m$ and $c$ known: $y$ for any $x$
- house prices: $m$ = price added per extra square foot. $c$ = price the line gives at size 0. no house has size 0, so $c$ there only places the line

## The same line as a hypothesis. Figure `flow`
- machine learning notation, on its own line: $h_\theta(x) = \theta_0 + \theta_1 x$
- $\theta$ = Greek letter theta. $\theta_0$ ("theta nought", or "theta zero") = intercept $c$. $\theta_1$ ("theta one") = slope $m$. same line, new letters
- earlier weeks (link): $\theta_0$ = bias $b$, $\theta_1$ = weight $w$
- $h_\theta(x)$ = prediction for input $x$ = $\hat{y}$ ("y hat"). $y$ = true target
- $h$ = **hypothesis** (link): a proposed function from feature to target, tested by the data. here every hypothesis is a line
- read aloud: "h with subscript theta, applied to x"
- why $x$ in the brackets and $\theta$ in the subscript: $x$ changes with every prediction. $\theta$ fixed once learned, decides which line $h$ is
- software comparison: $\theta$ = configuration, $x$ = request. same code for every request, settings decide the answer
- `flow`: training set to learning algorithm to two numbers, $\theta_0 = -42.8$, $\theta_1 = 0.23$. new house $x = 900$ into $h$: $-42.8 + 0.23 \times 900 = 164.2$, about 164 thousand dollars
- these two = the best line for the four houses of `houses`, rounded (least squares, the score of the next post)
- negative intercept: no harm, no house has size 0
- $\theta_0$, $\theta_1$ = parameters: learned in training. once fixed, $h$ is the model. prediction = one multiplication and one addition. the training rows are not needed to predict

## Names (table, two columns)
- numbers the model learns: parameters, model parameters, regression coefficients, coefficients, weights, thetas ($\theta$), betas ($\beta$). $w$ and $b$ in weeks 1 and 2
- one number for how badly a line fits: cost function, loss function, error function, objective function. the loss of an earlier post (link)
- caveat: some books keep "loss" for one row's error and "cost" for the average over all rows
- caveat: "weights" often leaves out the intercept
- thetas are not hyperparameters (link). hyperparameters: set before training starts

## Hypothesis space. Figure `space`, demo `line`
- any pair $\theta_0$, $\theta_1$ gives a line. infinitely many lines, each one a hypothesis
- `space`: twelve houses, not the four above. top: four lines. bottom: same four as points, slope across, intercept up. A: intercept 50, slope 0.15. B: 180, 0.08. C: 100, 0.2. D: 300, 0.02. A follows the houses best of the four
- one line = one point on axes of slope and intercept
- **hypothesis space** = all the hypotheses a learning algorithm can choose from (link, in general). straight line, one feature: every pair $(\theta_0, \theta_1)$, the whole plane
- training = search of this space for the line that fits best. needs a score for every line = the cost function $J(\theta)$ (link: next post). one number for how far predictions are from true targets. smaller = better fit
- space also limits the result: an algorithm that can only draw straight lines never returns a curve
- demo `line`: same twelve houses. two sliders, $\theta_0$ from 0 to 300 and $\theta_1$ from 0 to 0.3. starts at 250 and 0.02, far too flat. ring = where the line meets the price axis. hollow dot = prediction for a new house of 900 square feet
- to ask before the demo: which slider turns the line, which lifts it? then bring the line through the middle of the houses. how many settings look about as good?
- after the demo: $\theta_0$ lifts and lowers. $\theta_1$ turns the line about the ring. several settings look reasonable by eye and give the new house different prices. so a computed score is needed

## When a straight line is the wrong shape. Figure `shape`
- straight line: $y$ changes by the same amount, $\theta_1$, for each step of one in $x$. some data does not
- `shape`: twelve made-up points, 1979 to 2012, shaped like the record of Arctic sea ice. nearly level, then falling faster. straight line against a curve with an $x^2$ term. for 2020: line 3.5, curve 1.7
- points below the line at both ends, above it in the middle. a pattern, not random scatter on both sides. sign that the shape of the hypothesis is wrong. no choice of $\theta_0$, $\theta_1$ bends a line
- curve needs powers of the feature, on its own line: $h_\theta(x) = \theta_0 + \theta_1 x + \theta_2 x^2$. $x^2$ = feature squared. $\theta_2$ = third parameter, sets how much and which way it bends. $\theta_2 = 0$: a straight line again
- hypothesis made of powers of $x$ = polynomial. fitting one = **polynomial regression**
- terms made from the feature, such as $x^2$, $x^3$ = **basis functions** (link: week 4)
- still a sum of parameters, each multiplied by a value worked out from $x$. so fitted the same way as a line, with $x^2$ as one more column
- can $y = mx + c$ fit data shaped like a polynomial of degree 2 or more? no, no term that bends
- risk: with enough terms, and rows that all have different $x$, a curve passes through every training point and overfits (link)
- here one extra term fits the points better than the line. both predictions past the last year less safe than predictions inside the data (link)

## Why only a best fit. Figure `bestfit`
- real data: in practice no line passes through every point. aim = the line that fits best, not an exact one. two reasons
- reason 1: target depends on things the data does not hold. price depends on size, and on nearness of a park, safety of the area, much else. size the only feature: houses of one size have different prices, a line gives one price per size. points scatter round any line. part of the price from unrecorded causes looks like noise to the model (link)
- reason 2: data is only a sample. never every house ever sold. all listings on a property website: still a sample, not the whole population of sales (link). another sample gives a slightly different line. best line for the sample = an estimate of the line for all the data, never seen
- `bestfit`: top, two houses of the same size, one near a park and dearer, one with no park. line passes between. bottom, solid line fitted to six sales, dashed line fitted to all forty. different slopes
- so the aim: the $\theta$s that bring the line as close as possible to the points, close as measured by the cost function

## From one feature to many
- one feature = **simple linear regression**. mostly a teaching case. real data sets nearly always have many features
- examples: house price from size, location, age. income from education, skills, experience, age. marks from hours in the library, group discussions, assignments done, quizzes attended
- $d$ features, one term each: $h_\theta(x) = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_d x_d$ (long: break over lines) = **multiple linear regression**
- small low number counts features: $x_1$ = first feature of a row, up to $x_d$. raised number in brackets still counts rows: $x_j^{(i)}$ = feature $j$ of row $i$
- prediction = weighted sum of the features (link) plus $\theta_0$
- two features: hypothesis = a flat plane above the floor of $x_1$ and $x_2$
- four kinds, a list:
  - simple linear: $\theta_0 + \theta_1 x$
  - multiple linear: $\theta_0 + \theta_1 x_1 + \cdots + \theta_d x_d$
  - simple polynomial: $\theta_0 + \theta_1 x + \theta_2 x^2$
  - multiple polynomial: $\theta_0 + \theta_1 x_1 + \theta_2 x_1^2 + \theta_3 x_2 + \cdots$

## Reading a coefficient, worked example (no figure)
- $\theta_j$ = change in the prediction when $x_j$ goes up by one and every other feature stays the same. true for a hypothesis with one separate term per feature. not when a feature appears in two terms, such as $x$ and $x^2$
- training decides whether it is large or small, positive or negative
- made-up model, price in thousands of dollars, $x_1$ = size in square feet, $x_2$ = age in years: $\hat{y} = 50 + 0.2 x_1 - 1.5 x_2$
- 0.2: one more square foot, same age: price up 0.2 thousand = 200 dollars. 100 more square feet: 20 thousand
- $-1.5$: one year older, same size: price down 1.5 thousand dollars
- a statement about the model's predictions, not proof of cause (link: correlation)
- 1,000 square feet, 10 years old: $50 + 200 - 15 = 235$ thousand dollars
- change of unit: size in hundreds of square feet. value 10 in place of 1,000, 100 times smaller. coefficient 100 times larger, 20 in place of 0.2. $20 \times 10 = 200$, same as $0.2 \times 1000$. prediction still 235
- rule: feature divided by $k$ (not zero), coefficient multiplied by $k$, no prediction changes. holds for least squares, the plain fit of this post and the next. with a penalty on the size of the weights (later) a refit can change predictions
- does the larger coefficient matter more? not from the size alone. 1.5 larger than 0.2, but units differ: per year, per square foot. sizes 1,000 to 2,500 square feet move the price by $0.2 \times 1500 = 300$ thousand. ages 0 to 30 move it by $1.5 \times 30 = 45$ thousand. size moves the prediction more in this data
- fair comparison of coefficient sizes: features on one scale first (link: feature scaling), signs ignored

## The dot product form. Figure `dot`
- every term = a $\theta$ times an $x$, except $\theta_0$. give it its own: extra feature $x_0 = 1$ in every row. $\theta_0 x_0 = \theta_0$, prediction unchanged
- on its own line: $h_\theta(x) = \sum_{j=0}^{d} \theta_j x_j = \theta^T x$. $\sum$ = add up, $j$ from 0 to $d$. $d + 1$ terms, $d + 1$ parameters
- $x_0$ must be 1. were it 0, the term vanishes: no intercept, prediction 0 whenever all features are 0, every line through the origin
- **dot product**: two lists of the same length, multiply pair by pair, add. $(1, 2) \cdot (3, 4) = 1 \times 3 + 2 \times 4 = 11$
- $\theta = (\theta_0, \ldots, \theta_d)$ and $x = (x_0, \ldots, x_d)$ written as columns = vectors. $T$ = transpose, turns the column $\theta$ into a row. row times column = this sum of products
- worked row, income in lakh rupees a year (a lakh = 100,000). $x_1$ = years of study after school, $x_2$ = soft skills score out of 10, $x_3$ = years of work. $\theta = (3, 1.5, 0.5, 1.2)$. person: $x_1 = 4$, $x_2 = 7$, $x_3 = 5$, so $x = (1, 4, 7, 5)$. reader works out $\theta^T x$ before the figure
- `dot`: products 3, 6, 3.5, 6. sum 18.5. outlined first column = the extra feature, always 1, so intercept 3 added as it is
- 18.5 lakh = 18,50,000 rupees a year
- in code, one loop over two arrays of the same length. code block in full:

```java
// x[0] is always 1, so theta[0] is added as it is.
double predict(double[] theta, double[] x) {
  double sum = 0;
  for (int j = 0; j < theta.length; j++) {
    sum += theta[j] * x[j];
  }
  return sum;
}
```

## What follows
- simple or multiple: learning = finding the $\theta$s that make the cost $J(\theta)$ as small as possible. next post sets up the cost (link)
- two ways to find them: a direct formula, the closed form solution (link). gradient descent (link), which improves them step by step, in batch, mini-batch or online form (link)
- then basis functions for relationships that are not straight lines (link)

## Symbols (table, two columns)
- $n$: "n", number of training rows
- $d$: "d", number of features
- $x^{(i)}$, $y^{(i)}$: "x i", "y i", input and true target of row $i$
- $x_j$: "x j", feature $j$ of a row. $x_0$ always 1
- $m$, $c$: slope and intercept, school form
- $\theta_0$: "theta nought", intercept
- $\theta_1$: "theta one", slope with one feature. $\theta_j$: "theta j", coefficient of feature $j$
- $h_\theta(x)$: "h theta of x", the hypothesis' prediction for $x$
- $\hat{y}$: "y hat", the same prediction
- $\theta^T x$: "theta transpose x", dot product of parameters and features
- $J(\theta)$: "J of theta", the cost of a line

## To remember
- regression: supervised, target a number. linear regression with one feature: a straight line
- $y = mx + c$: $m$ = change in $y$ per step of one in $x$, $dy/dx$. $c$ = $y$ at $x = 0$
- $h_\theta(x) = \theta_0 + \theta_1 x$: same line. $\theta_0$ intercept, $\theta_1$ slope. parameters, learned in training
- every pair of $\theta$s = one line. all of them = hypothesis space. cost function scores each, training picks the lowest
- a straight line cannot follow a curve. polynomial regression adds terms such as $x^2$
- unrecorded causes and sampling: even the best line misses most points
- coefficient = change in the prediction per unit of its feature, others held fixed. new unit: new coefficient, same predictions. compare sizes only on one scale
- $d$ features and $x_0 = 1$: $\theta^T x$, $d + 1$ parameters

## Test yourself
1. line through (0, 40) and (1000, 240), size across, price up. $\theta_0$, $\theta_1$? price for size 1500? -> 40, where it meets the price axis. $(240 - 40)/1000 = 0.2$. $40 + 0.2 \times 1500 = 340$
2. $\theta = (2, 0.5, -1, 3)$, three features 4, 1, 2. $\theta^T x$? and if $x_0$ were wrongly 0? -> $x = (1, 4, 1, 2)$: $2 + 2 - 1 + 6 = 9$. with $x_0 = 0$ intercept drops out: 7
3. rent of a flat from area alone. even the best line misses most flats by a lot. two reasons no line can be exact -> rent depends on things not recorded: floor, view, neighbourhood. flats of one area have different rents. and the flats are only a sample, so their best line is only an estimate
4. (link: instance-based and model-based) multiple linear regression, 10 features, trained and saved to a file. what must the file hold? -> eleven numbers, $\theta_0$ to $\theta_{10}$: intercept and one weight per feature. no training rows
5. sketch $y = 0.5x + 1$. then $c$ changed to 3. then $m$ changed to 1, $c$ back at 1. which change alters $dy/dx$? -> second line parallel to the first, 2 higher. third crosses the y axis at the same point, 1, twice as steep. only the change of $m$: $dy/dx$ is the slope
6. income model of the dot product example, $\theta = (3, 1.5, 0.5, 1.2)$. what does 1.2 mean? work counted in months in place of years: what does it become, and the person's prediction? is work the feature that matters least or most, from these numbers alone? -> one more year of work, same study and skills score: 1.2 lakh more. months: value 12 times larger, 60 for 5, coefficient $1.2/12 = 0.1$, $0.1 \times 60 = 6$ as before, still 18.5. cannot tell: features have different units, put them on one scale first
