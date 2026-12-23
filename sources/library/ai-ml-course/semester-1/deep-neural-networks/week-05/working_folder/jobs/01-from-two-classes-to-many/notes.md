# Facts for "From two classes to many: the multi-class model"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- three kinds of classification (binary, multi-class, multi-label), decision boundary for two classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/
- the sigmoid, logit, logistic regression as one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- binary cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- batch, stochastic, mini-batch: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- accuracy, precision, recall, F1, confusion matrix: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- linear regression as one neuron, what linear means: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- design matrix, column of ones: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- hidden layers bend the boundary: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/
- four parts of every learning problem: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- one-hot and label encoding of input columns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- decision boundary, first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- the two conditions for a valid probability function: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- line, plane, hyperplane: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/

Later posts of this week, to be named as coming later:
- softmax, argmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- one mini-batch step on these same matrices, with numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- the scores for many classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- the same model in TensorFlow: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/

## What problem this solves
- known (week 4): one of two classes
- many tasks: one of many. which digit a handwritten mark is. which of 1000 kinds of object a photo shows
- multi-class model = binary model widened: one output neuron per class in place of one neuron. training loop unchanged
- this post: the model and its matrices, up to the scores. rest of the week: softmax (scores to probabilities), categorical cross-entropy (how wrong they are), one mini-batch step by hand

## The binary model, a reminder. Figure `cycle`
- `cycle`: four boxes in a loop. data, model (highlighted), loss, update, back to data. arrows: sample, predict, gradient, next. multi-class uses the same loop. the model box changes most
- two classes, labels 0 and 1. one neuron. weighted sum $z = w^T x$, constant 1 as first input, so $w_0$ is the bias. sigmoid: $\hat{y} = \sigma(z)$ = probability of class 1 (link)
- loss for one example, binary cross-entropy (link):

$$
\begin{aligned}
\ell = -[\, & y \log \hat{y} \\
& + (1 - y) \log (1 - \hat{y}) \,]
\end{aligned}
$$

- $y$: true label, 0 or 1. $\hat{y}$: predicted probability of class 1
- gradient of the loss: how to change each weight. update: makes the change. then round again. aim: $\hat{y}$ closer to $y$
- three amounts of data per update (link):
  - batch: loss averaged over all $N$ examples, then one update
  - stochastic (SGD, stochastic gradient descent): one update per example. noisier path
  - mini-batch: batches of $B$ examples, one update per batch, loss averaged over the batch. $\frac{1}{B}$ where batch has $\frac{1}{N}$
  - $N = 1000$, $B = 4$: $1000 / 4 = 250$ mini-batches of 4 examples each. one pass over the data = 250 updates
- features on very different scales: gradient descent needs more steps to settle. so scale first (link)
- a trained classifier is judged with accuracy, precision, recall, F1, confusion matrix (link). a later post of this week extends each to many classes (link)

## What changes with K classes. Figure `digit`
- **multi-class classification**: each example in exactly one of $K$ classes, $K > 2$. an example that can carry several labels at once: multi-label, a different task (link)
- labels $1, 2, \dots, K$, or $0, 1, \dots, K - 1$ when counting starts at 0. both common. this post: from 1, except digits, whose classes are named 0 to 9
- output: one probability per class
- two classes: one number enough. class 1 gets $\hat{y} = 0.6$, class 0 gets $1 - 0.6 = 0.4$, since the two add to 1
- $K$ classes, same rule over all of them:

$$
\sum_{k=1}^{K} P(y = k \mid x) = 1
$$

- $P(y = k \mid x)$: probability that the label $y$ is class $k$, given the features $x$. sum over all $K$ classes. each probability also at least 0. = the two conditions for a valid probability function (link)
- handwritten digit: 0 to 9, $K = 10$. ten probabilities. prediction = class with the largest
- `digit`: bar chart, one bar per class, percent. classes 0 to 9: 2, 5, 15, 4, 3, 2, 1, 50, 3, 15. sum 100. class 7 tallest, so predicted 7
- this model far from sure: 7 gets half, 2 and 9 get 15 percent each
- rule that picks the largest: argmax, comes with softmax (link)

| Task | Input | Output: one of |
| --- | --- | --- |
| Handwritten digits (MNIST) | $28 \times 28$ pixel image | 10 digits |
| Photos (ImageNet) | colour photo | 1000 kinds of object: cat, dog, car, plane |
| News articles | article text | politics, sports, technology, entertainment, business |
| Speech | audio features | the phonemes of a language |

- MNIST, ImageNet: public collections of labelled images, used to train and compare classifiers. 1000 = the widely used ImageNet version
- phoneme = one unit of sound. speech recognition labels each short stretch of audio with one of a language's few dozen phonemes
- which language a clip is spoken in: also multi-class, one class per language

## More classes, more boundaries. Figure `regions`
- decision boundary: border between the region a classifier calls one class and the region it calls another (links: supervised learning, week 4)
- two classes: one boundary
- `regions`: plane of two features $x_1$, $x_2$. class 1 triangles upper left, class 2 squares upper right, class 3 diamonds at the bottom. three straight boundaries, labelled $z_1 = z_2$, $z_1 = z_3$, $z_2 = z_3$, from one meeting point where all three scores are equal
- one boundary for every pair of regions that touch. here three: 1 and 2, 1 and 3, 2 and 3
- new point: class of the region it falls in
- $z_1 = z_2$ in the figure: scores of the two classes equal. scores come next; why the borders are straight, near the end of the post
- more classes, more borders to place. ImageNet's 1000 classes: very many, in a space with one axis per pixel value

## One output neuron per class. Figure `arch`
- one neuron gives one number. enough for two classes: the other probability follows
- $K$ classes: a number for every class needed before one can be picked. to call class 7 most likely, the other nine must have been scored too
- so one output neuron per class, $K$ in all
- `arch`: inputs 1, $x_1$, $x_2$, dots, $x_d$. every input joined to every one of the $K$ highlighted neurons $z_1$, $z_2$, dots, $z_K$. all $K$ logits into one softmax box. out: $\hat{y}_1$ to $\hat{y}_K$
- each output neuron = the binary neuron without its sigmoid. own weights times the inputs, added: one score $z_k$ for class $k$
- score = **logit**, the week 4 name for the value before the activation (link)
- logit: any real number, negative or above 1. so the $K$ logits are not yet probabilities
- **softmax**: takes all $K$ logits together, gives $K$ probabilities, each between 0 and 1, adding to 1. takes the sigmoid's place
- why it needs all of them at once: probability of one class depends on how its score compares with the others. worked in the next post (link)
- no hidden layer: inputs feed the output neurons directly, as in the binary model

## The data as a matrix. Figure `data`
- design matrix $X$, the same as in week 3 (link). one row per example, one column per feature, a column of ones in front for the bias to multiply

$$
X = \begin{bmatrix} 1 & x^{(1)}_1 & \cdots & x^{(1)}_d \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x^{(N)}_1 & \cdots & x^{(N)}_d \end{bmatrix}
$$

- size: $X \in \mathbb{R}^{N \times (d+1)}$, $N$ rows, $d + 1$ columns, real numbers
- $N$: number of examples. $d$: number of features. $x^{(i)}_j$: feature $j$ of example $i$
- more classes change nothing in $X$
- small made-up data set, three features, four examples:

| Example | $x_1, x_2, x_3$ | Class |
| --- | --- | --- |
| 1 | 1, 2, 3 | 1 |
| 2 | 7, 8, 9 | 2 |
| 3 | 10, 11, $-1$ | 3 |
| 4 | 1, $-1$, 5 | 1 |

- `data`: those four as the matrix $X$ (ones column highlighted) and the label vector $y$
- $N = 4$, $d = 3$: $X$ is $4 \times (3 + 1) = 4 \times 4$
- labels: $y = [1, 2, 3, 1]^T$, one class number per example. $T$ = transpose: the printed row stands for a column (link)

## Labels as one-hot rows. Figure `onehot`
- **integer encoding**, also **label encoding**: one class number per example, as in $y$
- **one-hot encoding**: label of one example as a row of $K$ entries. 1 in the position of its class, 0 everywhere else. same idea as for input columns (link)
- $K = 4$: class 1 = $(1, 0, 0, 0)$, class 2 = $(0, 1, 0, 0)$, class 3 = $(0, 0, 1, 0)$, class 4 = $(0, 0, 0, 1)$
- all $N$ labels: matrix $Y \in \{0, 1\}^{N \times K}$. $N$ rows, $K$ columns, every entry 0 or 1
- `onehot`: labels 3, 1, 2, 1, 3 with $K = 4$. five rows, four columns. single 1 per row, highlighted. column 4 all zeros
- question before the figure: labels 3, 1, 2, 1, 3, but $K = 4$. what does column 4 look like?
- answer: all zeros, none of these examples is in class 4. number of columns = $K$, set by the problem, whichever classes the examples at hand contain
- the four-example data set, $K = 3$:

$$
Y = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}
$$

- three reasons for one-hot:
  - no false order. as numbers, class 3 larger than class 1, class 2 their average. cat, dog, tiger have no such order. one-hot: every class at the same distance from every other
  - same shape as the output. softmax: each example a row of $K$ probabilities adding to 1. one-hot row: also $K$ numbers adding to 1 = the probability distribution with everything on the true class. $\hat{Y}$ (predictions) and $Y$ (labels) both $N \times K$
  - so comparing them = matrix arithmetic. loss compares $\hat{Y}$ and $Y$ entry by entry (link, categorical cross-entropy). training step uses $\hat{Y} - Y$ directly (link, one step by hand). a class number such as 3 minus a row of probabilities: no useful meaning
- Java: integer encoding = `ordinal()` of an enum constant, brings an order the constants may not have. one-hot row = an `EnumSet` holding exactly one constant, stored as one bit per constant
- deep learning libraries: one call, such as `tf.one_hot` in TensorFlow (link, in code)

## The weight matrix: one column per class. Figure `columns`
- each output neuron: own weights, one per input, bias included. all $K$ neurons in one matrix, one column per class:

$$
W = \begin{bmatrix} w_{0,1} & w_{0,2} & \cdots & w_{0,K} \\ w_{1,1} & w_{1,2} & \cdots & w_{1,K} \\ \vdots & \vdots & \ddots & \vdots \\ w_{d,1} & w_{d,2} & \cdots & w_{d,K} \end{bmatrix}
$$

- size: $W \in \mathbb{R}^{(d+1) \times K}$
- $w_{j,k}$: multiplies input $j$ in the neuron of class $k$. first index = row = input. second = column = class
- row 0: biases of all $K$ classes, because input 0 is the constant 1
- column $k$, written $w_k$: every weight of class $k$'s neuron = that class's own linear model
- `columns`: two features, three classes. column 2 of $W$ highlighted, and the three connections into $z_2$ it sits on. 9 connections, 9 weights
- binary model: one column, the vector $w$. here $K$ columns side by side
- every entry is learned:

$$
\text{parameters} = (d + 1) \times K
$$

- why a product: each of the $K$ neurons has $d + 1$ weights of its own
- $d = 2$, $K = 3$: $3 \times 3 = 9$, as in the figure, one per connection
- four-example data set, $d = 3$, $K = 3$: $4 \times 3 = 12$
- handwritten digits, $28 \times 28 = 784$ features, $K = 10$: $785 \times 10 = 7850$

## Logits: one product scores every class. Figure `shapes`
- one example, inputs in a column $x = [1, x_1, \dots, x_d]^T$. logit of class $k$:

$$
\begin{aligned}
z_k &= w_k^T x \\
&= w_{0,k} + w_{1,k} x_1 + \cdots + w_{d,k} x_d
\end{aligned}
$$

- all $K$ at once: $z = W^T x$, a column of $K$ logits. why the transpose: columns of $W$ become rows, so row $k$ of $W^T$ meets $x$ and gives $z_k$
- worked: $d = 2$, $K = 3$, made-up weights, $x_1 = 2$, $x_2 = 1$, so $x = [1, 2, 1]^T$:

$$
W = \begin{bmatrix} 0.5 & 0 & 0 \\ 1 & 0.5 & -1 \\ -1 & 1 & 0.5 \end{bmatrix}
$$

$$
\begin{aligned}
z_1 &= 0.5 + 1 \cdot 2 - 1 \cdot 1 = 1.5 \\
z_2 &= 0 + 0.5 \cdot 2 + 1 \cdot 1 = 2 \\
z_3 &= 0 - 1 \cdot 2 + 0.5 \cdot 1 = -1.5
\end{aligned}
$$

  - each logit reads one column of $W$: bias from row 0, then the two feature weights
  - scores 1.5, 2, $-1.5$. one negative, sum 2: not probabilities
  - class 2 largest. softmax will keep it the largest
- many examples, rows of $X$:

$$
Z = XW \in \mathbb{R}^{N \times K}
$$

- row $i$ of $Z$: the $K$ logits of example $i$ = its $z = W^T x$, laid on its side
- entry $(i, k)$: row $i$ of $X$ times column $k$ of $W$ = score of class $k$ for example $i$
- `shapes`: sizes for the four-example data set. $4 \times 4$ times $4 \times 3$ gives $4 \times 3$. row 2 of $X$ and column 3 of $W$ highlighted, giving one cell of $Z$: logit of class 3 for example 2
- inner sizes must match: $X$ has $d + 1$ columns, $W$ has $d + 1$ rows
- same matrices filled with numbers in a later post (link, one step by hand)

## Why it is still a linear model
- each logit = weighted sum of the inputs, same form as linear regression (link)
- softmax comes after the sums. softmax itself not linear. its only job here: scores into probabilities. never changes which score is largest. so predicted class = class with the largest logit
- boundary between classes $i$ and $j$: points where the two scores are equal, $z_i = z_j$, and no other class scores higher:

$$
\begin{aligned}
w_i^T x &= w_j^T x \\
(w_i - w_j)^T x &= 0
\end{aligned}
$$

- one linear equation in the features (condition: the two classes differ in at least one feature weight, else there is no boundary between them). two features: a line. three: a plane. in general: a hyperplane (link)
- a region = where one class's score beats all others. its edges = pieces of such lines. so straight
- three classes, two features: the three lines usually meet at one point, all three scores equal there, as in the figure of three regions
- classes in a row: boundaries are two parallel lines, nothing meets
- deeper: exact T impossible. T = one boundary straight across the plane, a second standing on it
  - in a T two boundaries lie on one line, say $z_1 = z_3$ and $z_2 = z_3$
  - where both hold, $z_1 = z_2$ holds too. so the third boundary is that same line, cannot stand across it
  - a shape close to a T: possible
- limit of the model: classes wrapped around one another, or in several separate patches: straight boundaries cannot split them
- then: hidden layers with a nonlinear activation between inputs and output neurons, boundary can bend (link). later weeks add them to the multi-class model
- every learning problem has four parts (link, week 1). both classifiers side by side. the activation belongs to the model, given its own row here:

| Part | Binary | Multi-class |
| --- | --- | --- |
| Data | labels 0 or 1 | labels 1 to $K$, one-hot rows of $Y$ |
| Model | one neuron, vector $w$ | $K$ neurons, matrix $W$ |
| Activation | sigmoid | softmax |
| Objective | binary cross-entropy | categorical cross-entropy |
| Learning algorithm | SGD, one example per update | mini-batch SGD |

- neither has a hidden layer
- last row = the choice made in these posts. either classifier can be trained with any of the three kinds. mini-batch: steadier than one example at a time, cheaper per update than all $N$

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $K$ | "capital K": the number of classes |
| $k$ | "k": one class |
| $N$, $B$ | "capital N", "capital B": examples in the data set, examples in one mini-batch |
| $d$ | "d": the number of features |
| $P(y = k \mid x)$ | "the probability that y is k, given x" |
| $\sum_{k=1}^{K}$ | "the sum over k from 1 to K": add over all classes |
| $X$ | "capital X": inputs of all examples, $N \times (d+1)$, ones in front |
| $x^{(i)}_j$ | "x j of example i": feature $j$ of example $i$ |
| $y$ | "y": the true label; for a whole data set, the column of class numbers |
| $Y$, $\hat{Y}$ | "capital Y", "capital Y hat": one-hot labels, predicted probabilities, both $N \times K$ |
| $W$ | "capital W": all weights, $(d+1) \times K$ |
| $w_k$ | "w k": column $k$ of $W$, the weights of class $k$ |
| $w_{j,k}$ | "w j k": weight of input $j$ for class $k$ |
| $z_k$ | "z k": the logit, or score, of class $k$ |
| $Z$ | "capital Z": all logits, $N \times K$ |
| $\hat{y}_k$ | "y hat k": predicted probability of class $k$ |

## To remember
- multi-class: exactly one of $K > 2$ classes. a probability per class, adding to 1. prediction = the largest
- one output neuron per class. each gives a logit $z_k$, a weighted sum. softmax turns the $K$ logits into probabilities
- $X$ is $N \times (d+1)$, ones for the bias. labels: class numbers $y$, or one-hot $Y$, $N \times K$: no false order, same shape as the output
- $W$ is $(d+1) \times K$. row 0 biases, column $k$ the weights of class $k$. $(d+1) \times K$ parameters
- one example: $z = W^T x$. many: $Z = XW$, one row of $K$ logits per example
- linear model: boundary between two classes where their logits are equal. a line, plane or hyperplane

## Test yourself
1. Iris data set: 4 features, 3 kinds of flower. parameters of the multi-class linear model? of a binary model on the same features? -> $(4 + 1) \times 3 = 15$. binary: one neuron, $4 + 1 = 5$
2. one-hot matrix for the labels 2, 5, 1 with $K = 5$ -> three rows of five entries: $(0, 1, 0, 0, 0)$, $(0, 0, 0, 0, 1)$, $(1, 0, 0, 0, 0)$
3. logits $(2.0, -1.0, 0.5)$ for one example. which class? are these probabilities? -> class 1, largest logit. no: one is negative, sum 1.5, not 1. softmax turns them into probabilities, class 1 stays largest
4. mini-batch of 32 images, 784 pixels each, 10 classes. sizes of $X_B$ (the batch's rows, with the ones column), $W$, $Z_B = X_B W$? -> $32 \times 785$, $785 \times 10$, $32 \times 10$: one row of 10 logits per image
5. binary, multi-class or multi-label? (a) which of 12 kinds of fruit a photo shows. (b) every topic a news article touches. (c) whether a sign-in attempt is suspicious -> (a) multi-class, exactly one of 12. (b) multi-label, an article can be about sports and business at once. (c) binary
6. labels kept as the numbers 1, 2, 3, model with one output trained to predict them, as in regression. two things that go wrong -> false order: output 2 sits between 1 and 3, so class 2 becomes a middle ground, and mixing up 1 and 3 costs more than mixing up 1 and 2 (squared error 4 against 1). and no probability per class, so the model cannot say how sure it is
7. draw from memory the model for $d = 2$, $K = 3$. count the connections. mark the weights of column 1 of $W$ -> three input nodes (1, $x_1$, $x_2$), three output neurons, $3 \times 3 = 9$ connections. column 1 = the three into $z_1$: $w_{0,1}$ from the 1, $w_{1,1}$ from $x_1$, $w_{2,1}$ from $x_2$
8. from week 4: binary model gives $\hat{y} = 0.7$. probability of class 0? why is one output neuron enough for two classes? -> $1 - 0.7 = 0.3$. the two must add to 1, so one number fixes both, and one neuron gives it
