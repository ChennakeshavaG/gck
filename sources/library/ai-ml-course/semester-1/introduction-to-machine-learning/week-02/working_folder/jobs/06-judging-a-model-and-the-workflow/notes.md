# Facts for "Judging a model, and the machine learning workflow"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Model, feature, label, class, classification, regression, training, accuracy, test set, confusion matrix, recall, class imbalance, k-nearest neighbours, parameters, overfitting are already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- performance measure P, handwriting and spam examples; hyperparameters, first mention: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- when machine learning is the right choice; false positives; interpretability, first mention: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- accuracy, test set, class imbalance with 9,900 and 100 reviews, confusion matrix, recall, exploratory data analysis, stratified split: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- supervised learning, regression, used car table with mileage as fuel economy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- number of clusters K given before clustering starts: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- retraining as new data arrives: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- k-nearest neighbours, parameters, overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- cleaning and preparing data, step 3 in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- linear regression, the setup: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- the loss for a line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- regularization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- decision trees: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- precision, recall and F1 in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/

## What problem this solves
- before anyone relies on a trained model, two questions: how often are its answers right? can a person see why it gave them?
- the two often pull against each other
- accuracy alone can make a model that learned nothing look good
- judging = step 7 of the machine learning workflow: from deciding whether to use machine learning at all, to a final score on data the model has never seen
- data split three ways before training: what makes that score trustworthy

## Accuracy and interpretability. Figures `readable`, `tradeoff`
- no one kind of model is best for every problem
- most of the effort in choosing: deciding what to learn from the data. that question decides which models are worth trying
- **accuracy**: share of predictions that are correct. 80 right of 100 = 80 percent. the performance measure P of the handwriting and spam examples (link). also used loosely for how well a model performs
- **interpretability**: how easily a person can see why a model gave a particular answer
- `readable`: four kinds of model, easiest to read at the top, hardest at the bottom. accent = the parts a person can read: one slope, one path of questions from the top box to an answer. forest: twelve small trees, an arrow carries their answers to the vote. network: layers of units, every unit joined to every unit of the next layer
  - linear regression, one feature: price of a car from mileage. each extra unit of mileage changes the predicted price by the same amount, the slope $w$
  - decision tree: follow its questions to the answer
  - random forest: often hundreds of trees, each built from a different random sample of the data. answers combined by a vote. one tree can be read, the whole forest cannot be followed by hand: too many trees
  - deep neural network: many layers of simple connected units, often millions of numbers. no reason a person can follow
- question for the reader, before `tradeoff`: where would a method that is both accurate and easy to read sit?
- `tradeoff`: accuracy to the right, interpretability upward. from top left to bottom right: linear regression, decision tree, nearest neighbours, random forest, deep neural network. dashed box at the top right = high on both, rarely reached. random forest is the closest to that corner
- the chart is an opinion: no experiment measured the positions, no units on either axis. nearest neighbours placed below the forest, although its vote can be shown to a person
- on hard problems: the easiest methods to interpret tend to be the least accurate, the most accurate the hardest to interpret. a tendency, not a law
- on one data set the order can change: small, simple table, a straight line can do as well as a deep network
- where a method high on both exists for the problem: choose it. otherwise give up some of one for the other
- nearest neighbours: previous post (link). decision trees: later (link)

## Black boxes. Figure `wolves`
- **black box**: a model whose reasons cannot be seen. what goes in and what comes out are visible, nothing of how one leads to the other. usual example: deep neural networks
- high score from a black box: harder to trust, two reasons
- reason 1: a model can be right for the wrong reason
  - 2016 experiment: image classifier trained to tell wolves from husky dogs
  - question for the reader, before `wolves` (before its last row): what did it learn?
  - every training wolf stood on snow, no training husky did. it learned the snow
  - `wolves`: training photos: wolf on snow, husky without snow. test photos of the same kind: both answered right. last row, snow marked: husky on snow, model says wolf, wrong
  - an explanation method, which shows the part of a photo the model relied on, pointed at the snow
  - researchers chose the training photos that way on purpose: to see whether people would spot the flaw once shown the model's reasons
  - test set of the same kind of photos: scores such a model well. with a black box nothing shows the flaw until a husky in the snow comes along
- reason 2: in many jobs the reason is part of the answer
  - a refused loan, a sign-in blocked as suspicious: customer or auditor will ask why. a slightly less accurate model whose answers can be explained is often the better choice there
  - nobody will ask why, such as the next song to play: the more accurate model usually wins

## When accuracy misleads. Figure `catsdogs`
- class imbalance: one class far more common than another. seen with 9,900 positive and 100 negative reviews (link)
- here: 50 animals, 45 cats, 5 dogs. question for the reader, before `catsdogs`: accuracy of a model that calls every animal a cat?
- `catsdogs`: the same 50 animals twice. triangles = cats, squares = dogs, filled square = a dog the model missed
  - "always cat": right on 45 cats. $45/50 = 0.90$, 90 percent. dogs found: 0 of 5
  - second model: calls one animal a dog, rightly. $46/50 = 0.92$, 92 percent. dogs found: 1 of 5
  - finding a dog adds only two points of accuracy
- **majority-class baseline**: a rule that always gives the most common class. never looks at the features. its accuracy = that class's share of the rows scored, here 90 percent
- so a real model has to do well above the baseline before accuracy alone shows it learned anything. the rarer the rare class, the higher the baseline (two classes)
- table, three columns, data / baseline / rare cases found:
  - 45 cats, 5 dogs / 90% / none of the 5 dogs
  - 9,900 positive, 100 negative reviews / 99% / none of the 100 negative
  - 1 card payment in 50,000 is fraud / 99.998% / no fraud
- counts for each class show what accuracy hides, as the confusion matrix did (link)
- recall for dogs = share of the dogs found: 0 of 5, then 1 of 5
- **precision** for dogs = share of the animals called dogs that really are dogs. second model: 1 of 1. falls when cats are wrongly called dogs (false positives, link). "always cat" calls nothing a dog: 0 of 0, so precision for dogs has no value
- **F1 score**: precision and recall combined into one number. in full elsewhere (link)
- any of the three could replace accuracy on the horizontal axis of the accuracy and interpretability chart

## The workflow. Figure `workflow`
- **machine learning workflow**: the series of steps in building a model. in outline four stages: data, training, a model, predictions. in practice seven steps, and the last can send you back
- `workflow`: seven steps in a column, arrows to what comes next. from step 7: "good enough" leads out to using the model. "train again" back to step 5. "fix the data" back to step 3
- step 1, use machine learning at all? three checks:
  - there is a pattern to find
  - the problem cannot be solved analytically: no known formula, no rules that can be written down
  - there is data that shows the pattern
  - counterexample: has an access token expired? a comparison of two timestamps, nothing to train
  - more on this (link)
- step 2: gather the data
- step 3: clean, visualize
  - fix gaps, typing errors, odd values. put the data in the form the model expects (link)
  - look at it before trusting it: exploratory data analysis (link)
  - drop a column that is different on nearly every row, such as a name or an ID: it cannot help on a new row
  - steps 2 and 3 usually take most of the time
- step 4: choose a model. three choices:
  - the kind of model: interpretability needed, weighed against performance seen
  - how its mistakes are counted: the **loss**, one number for how wrong the model is on a set of rows, smaller is better
  - what keeps it simple: **regularization**, an extra penalty added to the loss that keeps the model simple (link)
- step 5: optimization = the training itself. search for the parameter values that make the loss on the training rows as small as possible. parameter = a number the model learns, such as the slope of a line
- step 6: hyperparameter search. **hyperparameter** = a setting chosen before training, which training does not change, such as the number of neighbours in k-nearest neighbours. train the model with several settings, keep the best
- step 7: analyse. score the model. look at which rows it gets wrong, and why
- good enough: the model leaves the loop and is used
- not good enough:
  - back to step 5: training or settings need more work
  - back to step 3: mistakes point at the data, such as wrongly typed labels, or a kind of example that is missing
- like debugging: run, see what went wrong, change one thing, run again
- a whole project is wider:
  - before step 1: understand the domain. what the data means, what is already known, what the goal is
  - after step 7: deployment. put the model to use, retrain it as new data arrives (link)
  - goal or data changes: start again from the top

## Data, training, testing. Figure `split`
- every machine learning problem has three parts:
  1. data representation: data in a form a learning method can take, usually a table of features with a label (label: supervised learning only)
  2. parameter optimization = training: finding the parameter values that fit the training data
  3. model evaluation and selection = testing: scoring models on data they were not trained on, choosing between them
- parameters and hyperparameters: training finds the first. the second are fixed before it starts
- three hyperparameters: number of neighbours $k$ in k-nearest neighbours. number of clusters $K$, which many clustering methods are given before they start (link). depth of a decision tree, the greatest number of questions it may ask in a row
- training and hyperparameter search are different steps: training runs once for one setting. the search runs training once per setting and compares the results: an outer loop, a whole training run inside each turn
- software comparison: choosing a thread pool size. same load test with 8, 16, 32 threads, keep the fastest. each load test = one training run
- scores that compare settings must come from rows the model was not trained on. so before any training: labelled rows shuffled, split into three sets
- **training set**: what the model learns from. its parameters, or for k-nearest neighbours the stored rows
- **validation set**: compares settings, or different kinds of model, each trained on the training set. the best is kept
- **test set**: held back until every choice is made. scores the chosen model once. that score is the one reported
- `split`: a bar, training 60%, validation 20%, test 20%. below, a dashed box = the loop over settings: training run on the training set, score on the validation set. then keep the best, score once on the test set, report. one common split. others are used too, such as 70, 15, 15
- **generalization**: doing well on data never seen in training. the test score estimates it, when the test rows are like the rows the model will meet

## A search for k, in numbers. Figure `search`
- 1,000 labelled rows, split 600, 200, 200. made-up numbers, typical pattern
- question for the reader, before `search`: to pick $k$, trust the scores on the training rows or on the validation rows?
- accuracy in percent, training / validation:
  - k = 1: 100 / 84
  - k = 3: 95 / 88
  - k = 5: 93 / 91
  - k = 7: 92 / 89
- `search`: one line per setting. left end = validation accuracy, right end = training accuracy. best validation score 91 picks k = 5. then k = 5 scored once on the 200 test rows: 89
- training scores would have picked k = 1, the worst of the four on the validation rows
- why k = 1 gets 100: every training row is its own nearest neighbour, so it is looked up (as long as no two identical rows carry different labels)
- **overfitted** (link): far better on training rows than on rows not seen. learned details of its training data that do not carry over. widest gap here: k = 1, 16 points
- report the test score, 89 percent. a little below the best validation score, 91. normal: the best of four scores on the same 200 rows is partly luck, and the test rows played no part in the choice
- so the test set is used once. settings changed until the test score looks good = the test set has become part of the choosing, its score overstates how the model will do on new data
- software comparison: code changed over and over until one test suite passes. that suite no longer shows how the code behaves on other inputs

## The same loop in code
- split, fit, score, on real data. runs as it is once scikit-learn is installed, the data comes with the library, no download
- iris data: 150 flowers, three species, 50 of each: setosa, versicolor, virginica. four features: length and width of two parts of the flower, sepal and petal, in cm. label = species. so classification with three classes
- `X` = features, `y` = labels
- `train_test_split`: shuffles the rows, cuts them in two. called twice: 30 test rows first, then 30 validation rows from the remaining 120. leaves 90 to train on: 60, 20, 20 percent
- `stratify=y`: keeps each class's share the same in both parts, as nearly as whole rows allow (link, stratified split). here 10 flowers of each species in the test rows. matters most when a class has few rows
- `random_state=4`: fixes the shuffle, so that a second run gives the same split. without it the scores change from run to run
- `fit` = training. `score` = accuracy. every scikit-learn classifier has both, so another method can be swapped in by changing the lines that import and create the model. then its settings are other ones: `n_neighbors` belongs to k-nearest neighbours

```python
from sklearn.datasets import load_iris
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)

# hold back 30 test rows, then 30 validation rows
X_rest, X_test, y_rest, y_test = train_test_split(
    X, y, test_size=30, stratify=y, random_state=4)
X_train, X_val, y_train, y_val = train_test_split(
    X_rest, y_rest, test_size=30, stratify=y_rest,
    random_state=4)

best_score, best_model = 0, None
for k in [1, 3, 5, 7, 9]:
    model = KNeighborsClassifier(n_neighbors=k)
    model.fit(X_train, y_train)
    train = model.score(X_train, y_train)
    val = model.score(X_val, y_val)
    print(f"k={k} train {train:.3f} val {val:.3f}")
    if val > best_score:
        best_score, best_model = val, model

# every choice is made: use the test rows, once
print("kept k =", best_model.n_neighbors)
print(f"test {best_model.score(X_test, y_test):.3f}")
pred = best_model.predict(X_test)
print(confusion_matrix(y_test, pred))
```

- what it prints (scikit-learn 1.9.1):

```text
k=1 train 1.000 val 0.933
k=3 train 0.989 val 0.933
k=5 train 0.989 val 0.933
k=7 train 0.989 val 0.967
k=9 train 0.989 val 0.933
kept k = 7
test 0.933
[[10  0  0]
 [ 0  8  2]
 [ 0  0 10]]
```

- reading it:
  - baseline: three classes of equal size, so always giving one class scores 1/3, about 33 percent. all the scores are far above it
  - k = 1: 1.000 on the training rows again, same reason as before
  - k = 7 has the best validation score: $29/30 \approx 0.967$. the other four: $28/30 \approx 0.933$. a difference of one flower, so thin evidence for 7. one row out of 30 is worth about 3.3 points. larger validation sets separate settings better
  - test score: $28/30 \approx 0.933$, a little below the best validation score. the one to report
  - another `random_state` gives another split, other scores, and can pick another k
- confusion matrix with three classes: rows = true species, columns = predicted species, both in the order setosa, versicolor, virginica. diagonal = right answers, $10 + 8 + 10 = 28$. off the diagonal = mistakes: two versicolor called virginica
  - recall for versicolor: along its row, $8/10 = 0.8$
  - precision for virginica: down its column, $10/12 \approx 0.83$
  - both mistakes fall on the same pair of classes. the 93 percent does not show that

## A worked case: car price from mileage. Figure `line`
- a very small job through the steps: price of a car from its mileage. mileage = fuel economy in kilometres per litre (link), so a higher mileage can mean a higher price
- price = a number, so regression, a kind of supervised learning
- table, two columns, step / for the car prices:
  - Objective / Predict price from mileage
  - Data / A survey, or past purchases
  - Preprocess / Mileage as the feature $x$, price as the label $y$. split into training and test sets
  - Explore / Plot price against mileage
  - Form of the model / A straight line: linear regression
  - Scoring / How far predictions are from true prices: the loss
  - Optimize / Find the line with the smallest loss
  - Evaluate / Score it on unseen cars: generalization
- plain linear regression: no hyperparameters to tune. with one kind of model and nothing to choose, no validation set needed
- four cars, no units given. table, three columns, car / mileage $x$ / price $y$: A 9.8, 10.48. B 9.12, 1.75. C 9.5, 6.95. D 10, 2.51
- four rows: far too few to learn from, or to split. a real data set: hundreds of cars, more features, such as age, make, condition. the table shows only the shape of the data: one feature, one label
- the model that comes out = an equation:

$$
\hat{y} = w x + b
$$

- $x$ mileage. $\hat{y}$ predicted price, the hat tells a prediction from the true price $y$. $w$ slope: change in predicted price for one more unit of mileage. $b$ intercept: predicted price at $x = 0$
- `line`: the parts of the equation on a made-up line through made-up cars, not the four in the table. one extra unit of mileage raises the prediction by w. line crosses the price axis at b. for one car: dot = true price y, ring on the line = predicted price, gap between them = that car's error
- training chooses $w$ and $b$ to bring the line as close as possible to the training points. the loss turns all the training cars' errors into one number
- two parameters = the whole model. a prediction = one multiplication, one addition
- how "close" is measured, how $w$ and $b$ are found: later (links: the setup, the cost function)

## Tools
- methods rarely written from scratch: open source libraries have them
- table, three columns, library / language / what it has:
  - scikit-learn / Python / classic methods: classification, regression, clustering, preprocessing, dimensionality reduction (many features turned into fewer), tools for choosing between models
  - PyTorch / Python / neural networks. started at Meta (then Facebook)
  - TensorFlow / Python / neural networks. from Google
  - Weka / Java / classic methods, run from menus or called from Java code
- Weka: quick for trying a method, but its menus do the steps for you. in the Python libraries each step of the workflow is code you write and can read: better for practice

## Symbols
- $x$: "x": the feature, mileage
- $y$: "y": the true price, the label
- $\hat{y}$: "y hat": the predicted price
- $w$: "w": the slope
- $b$: "b": the intercept
- $k$: "k": how many nearest neighbours vote
- $K$: "capital K": the number of clusters
- in the code, `X` and `y`: the table of features, the column of labels

## To remember
- accuracy = share of predictions that are correct. interpretability = how easily a person can see why. on hard problems they tend to trade against each other. the chart is an opinion
- a black box can be right for the wrong reason, and cannot say why it answered
- compare any accuracy with the majority-class baseline. count the answers for each class
- the workflow loops from step 7 back to step 5 or step 3 until the results are good enough
- parameters: learned in training. hyperparameters: set before it. validation set picks the settings, test set scores the final model once

## Test yourself
1. test set of 200 emails, 20 are spam. a filter marks every email as not spam. accuracy? spam caught? -> right on the 180 genuine ones: $180/200 = 0.9$, 90 percent. none of the 20
2. 95 percent accuracy on a test set where 95 percent of the rows are class A. what to look at before calling it good? -> the answers on the other class: confusion matrix, or recall for class B. always answering A also scores 95 percent, so the score alone does not show that it learned anything
3. parameter or hyperparameter: slope $w$ of a regression line, number of neighbours $k$, number of clusters $K$ given to a clustering method, intercept $b$? -> $w$, $b$ parameters: training learns them. $k$, $K$ hyperparameters: chosen before training
4. ten values of $k$ tried, the one with the best test score kept, that score reported. what is wrong, what instead? -> the test set was used to choose. the score is the best of ten tries on those rows, tends to overstate how the model will do on new data. choose $k$ on a validation set, score the chosen model once on the test set
5. draw the seven steps from memory, with the arrows that lead back. then: in step 7 most mistakes are on rows whose labels were typed wrongly. back to which step? -> seven steps in order, arrows from step 7 back to step 5 (train again) and step 3 (fix the data), and on to using the model when good enough. here step 3: training again on wrong labels would learn the same mistakes
6. a bank must tell customers why a loan was refused. small decision tree 88 percent, deep neural network 91 percent. which, and why? -> usually the tree. a reason is needed for each refusal, and it can be read off the tree's questions. three points of accuracy do not make up for answers that cannot be explained
7. in the code's confusion matrix, what is the recall for virginica, and the precision for versicolor? -> recall $10/10 = 1$: all ten virginica found. precision $8/8 = 1$: all eight called versicolor are versicolor
