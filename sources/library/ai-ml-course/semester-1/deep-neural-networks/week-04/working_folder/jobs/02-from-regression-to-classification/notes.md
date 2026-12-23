# Facts for "From regression to classification"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the coronary model, three patients, predicts a number: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/
- classification, regression, threshold on one feature, decision boundary, all introduced: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- text and images as rows of numbers; the kinds of output side by side: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- perceptron: weighted sum cut at 0; a predicted price cut into two classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- XOR, no straight line can split it: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- symbols for many examples, superscript $(i)$: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- least squares, sum of squared errors: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- outlier: an error or a true case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/

Later posts, to be named as coming later:
- sigmoid, logistic regression built (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- counting a classifier's mistakes: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- multi-class model, week 5: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/

## What problem this solves
- coronary model (link): a number out, relative risk of coronary heart disease, from BMI and diastolic blood pressure
- often a shorter answer is wanted: heart disease, yes or no
- **classifier**: a model that answers with one category from a fixed list
- this week: a classifier from a single neuron

## Continuous or discrete
- regression target **continuous**: any real value. three patients: 1.81, 1.22, 1.71. a new one could be 1.6 or 1.6034. other examples: price, temperature
- classification target **discrete**: one value from a short, fixed list. yes or no, spam or not spam
- **classification** (reminder, link): supervised learning, predicts a class from an example's features. as a function:

$$
f : \mathbb{R}^d \to \{1, 2, \dots, K\}
$$

- $\mathbb{R}^d$: all lists of $d$ real numbers. input $x$ = one example's $d$ features. $K$ = number of classes. output = one class number, 1 to $K$
- the numbers are names. in general class 3 is not "more" than class 2
- **class label**: the class recorded for a row, $y$. the model's guess $\hat{y}$ is a class label too
- Java: regression model = method returning a `double`, any value. classifier = method returning an `enum`, always one of the $K$ declared constants
- input: anything that becomes a row of numbers. text and images too (link)

| Problem | Input | Output | $K$ |
| --- | --- | --- | --- |
| Spam detection | email text, sender, attachments | spam or not spam | 2 |
| Medical diagnosis | symptoms, test results, medical history | disease present or absent | 2 |
| Image recognition | pixel values | what the image shows: cat, dog, car, and so on | one per kind of object |
| Sentiment analysis | text of a customer review | positive, negative or neutral | 3 |

## A threshold turns a regression into a classification. Figure `threshold`
- starts as regression: from years of work experience and hours of study per week, predict a student's final CGPA (average grade over the whole degree, scale of 10). trained on earlier students with known CGPA
- new question: only whether each student finishes above 8
- question for the reader before going on: how can the predicted CGPA become that yes or no?
- answer: split the range of the number. prediction above 8 = yes, all others = no. same model, not trained again, now used as a classifier
- the value where the range is cut: the **threshold** (reminder, link)
- three new predicted coronary risks, other patients than the three above: 1.2, 2.8, 3.2
- threshold 2.5, chosen for the example, not a medical limit. below 2.5: heart disease not expected. 2.5 or more: expected
- 1.2 no. 2.8 yes. 3.2 yes. only the side of the cut counts. two sides, $K = 2$
- two cuts, 2 and 3, any two different values would do: no, maybe, yes. 1.2 no, 2.8 maybe, 3.2 yes. $K = 3$
- in general $K - 1$ different cuts split one number into $K$ classes, in order. order is special to classes made this way: cat, dog, car have none
- `threshold`: the same three predictions on two number lines. top one cut at 2.5, bottom two cuts at 2 and 3
- perceptron post cut a predicted price the same way (link)
- limit: needs a recorded number behind the classes to train the regression on. many data sets hold only the class. an email: marked spam or not, no spam score ever recorded
- then the class has to be learned straight from the features: rest of this week

## Three kinds of classification. Figure `kinds`
- **binary**: exactly two classes, $K = 2$. labels usually $y \in \{0, 1\}$, the names 0 and 1 in place of 1 and 2. some books: $\{-1, +1\}$. spam, disease, fraud detection
- **multi-class**: $K > 2$, each example in exactly one class. handwritten digit, 0 to 9: ten classes. animal photos, cat, dog, tiger: three
- **multi-label**: each example can be in several classes at once. film genres action, comedy, horror, romance. exactly one genre per film would be multi-class with four classes. a film both action and comedy: a yes or no per genre, $(1, 1, 0, 0)$. another: topics of a document
- `kinds`: one label of each kind. email, $y = 1$, spam. handwritten digit, $y = 7$. film, $y = (1, 1, 0, 0)$
- multi-label close to multi-class with one change: a separate yes-or-no answer per label. not taken further here
- binary: rest of this week. multi-class: week 5 (link)

## Binary classification: class 1, class 0, a cut at 0.5
- class 1 = **positive class**. class 0 = **negative class**. positive = the class being looked for, not the good one. spam, disease present: positive
- data set: $N$ labelled examples:

$$
\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^{N}
$$

- $x^{(i)}$: features of example $i$. $y^{(i)}$: its label, 0 or 1. superscript in brackets = number of the example, not a power (link)
- the model is built to give a number $f(x)$ between 0 and 1: probability that $x$ is in class 1. here $f$ gives a probability, no longer the class itself as in the function above
- class from a threshold on it:

$$
\hat{y} =
\begin{cases}
1 & \text{if } f(x) \ge 0.5 \\
0 & \text{if } f(x) < 0.5
\end{cases}
$$

- question: what is this 0.5? a probability, 50 percent. two classes, chances add to 1, so at 0.5 or more class 1 is at least as likely as class 0
- 0.7 gives class 1. 0.3 gives class 0
- exactly 0.5: both equally likely. goes to class 1 only because the rule has $\ge$
- $\hat{y}$ here: the predicted class. from the next post on, $\hat{y}$ = the probability itself, class read from it with this same rule
- usual model: logistic regression, built in the next post (link). binary classification = the task. logistic regression = one model for it, despite "regression" in the name. the two names sometimes used as if the same

## The decision boundary. Figure `boundary`
- each example = a point, coordinates = its feature values
- decision boundary (reminder, link): border between the region called class 0 and the region called class 1
- for a model that gives a probability: points where $f(x) = 0.5$ exactly. above 0.5 on one side, below on the other. new example: class of the side it falls on
- logistic regression with two features: always a straight line. more features: a hyperplane (link). condition: at least one feature weight not 0. shown in the next post
- `boundary`: features $x_1$ across, $x_2$ up. squares class 0 upper left, triangles class 1 lower right. straight line between, "says 0" above it, "says 1" below. two hollow points on the wrong side, one of each class
- **misclassified**: a point the model gives the other class. the two hollow ones
- why it happens: the classes may overlap, or no straight line can split them, as with XOR (link)
- aim: a boundary with few mistakes. how to count them: last post of the week (link)

## Why a straight line cannot give probabilities. Figure `straight`
- first thing to try: labels 0 and 1 are numbers, so fit a line by least squares, read its output as $f(x)$
- seven students, one feature, hours studied. 1, 2, 3, 4 hours: failed, label 0. 6, 7, 8 hours: passed, label 1
- question before the figure: what does the fitted line give at 0 hours, at 10 hours?
- line, $x$ = hours:

$$
\hat{y} = 0.185x - 0.390
$$

- at 0 hours $-0.39$. at 10 hours 1.46
- crosses 0.5 at 4.8 hours. cut there, all seven right. so it works as a classifier here
- outputs not probabilities. on the training students themselves: $-0.21$ at 1 hour, $-0.02$ at 2 hours, 1.09 at 8 hours. a probability of $-0.21$ or 1.09 has no meaning
- cause: any line with a slope other than 0 keeps rising one way and falling the other. output covers all of $(-\infty, \infty)$. a probability must stay from 0 to 1
- `straight`: the seven students, the line, the shaded band from 0 to 1 it leaves at both ends

## One far example moves the boundary. Figure `outlier`
- second problem, less obvious. an eighth student: 20 hours, passed, label 1. a clear pass, nothing wrong in the data. far from the rest = an outlier, here a true case (link)
- least squares: the line with the smallest sum of squared errors (link)
- old line at 20 hours: 3.31, which is 2.31 above the label 1. squared: 5.33. the other seven squared errors together: 0.29
- so the fit tilts the line down towards the new point, takes larger errors on the others. total for eight students: 5.62 with the old line, 1.05 with the new
- new line:

$$
\hat{y} = 0.061x + 0.111
$$

- crosses 0.5 at 6.4 hours, was 4.8. student at 6 hours, a pass, now gets 0.48: called a fail. the other seven still right
- one more clear pass made the classifier worse. reason: least squares counts "above 1" as an error just as it counts "below 1", even when the class is right
- `outlier`: two panels, same scale. 7 students, crossing 4.8. 8 students, crossing 6.4, the wrong student hollow

## What is needed
- a function: any real number in, a value strictly between 0 and 1 out. rises as its input rises. flattens near 0 and near 1
- why flattening helps: a far example on its correct side already has an output close to its label, almost no error left, so little pull on the line. a far example on the wrong side still pulls
- linear part stays: weighted sum of the features, $wx + b$ with one feature ($w$ weight, $b$ bias), then passed through the function
- the function: the **sigmoid**, next post (link)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\mathbb{R}^d$ | "R d": all lists of $d$ real numbers |
| $d$ | "d": number of features |
| $K$ | "capital K": number of classes |
| $f(x)$ | "f of x": what the model gives for $x$; in binary classification, the probability of class 1 |
| $x^{(i)}$, $y^{(i)}$ | "x i", "y i": features and label of example $i$ |
| $\hat{y}$ | "y hat": the prediction; in the 0.5 rule, the predicted class |
| $\mathcal{D}$ | "D": the data set |
| $N$ | "capital N": number of examples |
| $\in$ | "is in": belongs to the set |
| $(-\infty, \infty)$ | "minus infinity to infinity": every real number |

## To remember
- regression: a continuous value. classification: one of $K$ classes, $f : \mathbb{R}^d \to \{1, \dots, K\}$
- threshold: predicted number into a class. one cut, two classes. $K - 1$ cuts, $K$ classes in order
- binary: two classes. multi-class: more than two, exactly one per example. multi-label: any number per example
- class 1 positive, class 0 negative. model gives the probability of class 1. class 1 when it is at least 0.5
- decision boundary: where the probability is exactly 0.5. points on the wrong side: misclassified
- straight line fitted to 0 and 1: values below 0 and above 1, and one far, correct example can move its boundary. a function that squeezes any number into 0 to 1 deals with both

## Test yourself
1. predicted CGPAs 7.6, 8.0, 8.3, 9.1. which are yes under "above 8"? which change under "8 or more"? then cuts at 7.5 and 8.5: low, middle, high -> above 8: 8.3 and 9.1. 8.0 is not above 8. "8 or more": 8.0 also yes. two cuts: 7.6, 8.0, 8.3 middle, 9.1 high, none low
2. regression, binary, multi-class or multi-label? (a) is a card payment fraud. (b) which of 26 letters a handwritten mark is. (c) tags of a news article from sport, politics, business, science. (d) tomorrow's rainfall in millimetres -> (a) binary. (b) multi-class, 26 classes, exactly one per mark. (c) multi-label: an article on a football club's finances is sport and business. (d) regression, an amount
3. line fitted to labels 0 and 1: $\hat{y} = 0.25x - 0.5$. output at $x = 0$, 4, 8? which are not probabilities? decision boundary? -> $-0.5$, 0.5, 1.5. $-0.5$ and 1.5 outside 0 to 1. boundary where $0.25x - 0.5 = 0.5$, so $x = 4$
4. eight students: in two sentences, why did a student at 20 hours who passed move the boundary to the right? -> old line gave 3.31 there, error 2.31, square 5.33, against 0.29 for all the others together. least squares lowers the slope to shrink that one error, and the new, flatter line reaches 0.5 later, at 6.4 hours
5. perceptron of week 2 cuts its weighted sum $z$ at 0 (link). what does a binary classifier of this post cut, at what value? what does its output tell that a perceptron's does not? -> cuts a probability, the model's chance of class 1, at 0.5. perceptron gives only the class. this output also says how sure the model is: 0.51 and 0.99 both class 1, very different. deeper: the sigmoid is 0.5 exactly when $z = 0$, so with the same weights both cuts land in the same place (link, next post)
6. draw from memory: two features, two classes, straight decision boundary, one misclassified point of each class. mark the side that says 1 -> like the figure `boundary`: line between the groups, one point of each class among the other class, "says 1" on the side of the positive class
