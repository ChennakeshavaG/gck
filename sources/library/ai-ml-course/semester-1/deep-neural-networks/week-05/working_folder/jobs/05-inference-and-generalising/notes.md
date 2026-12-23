# Facts for "Using the trained model, and learning that generalises"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- weight matrix $W$, logits, straight boundaries where two logits are equal, three regions: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax, argmax, softmax and the sigmoid for two classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- the loss, categorical cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- one training step, the four points, the starting weights $W^{(0)}$: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- one row held back from training: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- early stopping, when to stop: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/
- the binary model, sigmoid, threshold at 0.5: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- training, validation and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- a classification boundary bent round stray samples: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- underfitting and overfitting in regression, how to handle each: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- penalty on large weights, ridge: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- solving two equations by drawing or by elimination: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/
Next post:
- scoring a multi-class model on test rows: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/

## What problem this solves
- training sets the weights, one mini-batch step at a time (link). training stops: weights fixed
- then: inputs with no label. model must answer
- **inference**: computing the trained model's answer for a new input
- point of training: right answers on inputs never seen, as well as on the training rows. a model that manages this **generalises**
- two questions here: how the answer is computed; whether it can be trusted

## Inference in three steps. Figure `steps`
$$
\begin{aligned}
z &= W^T x_{\text{new}} \\
\hat{y} &= \operatorname{softmax}(z) \\
\hat{k} &= \arg\max_{k = 1, \dots, K} \hat{y}_k
\end{aligned}
$$

- $x_{\text{new}}$: new input, a column of $d + 1$ numbers: a 1 for the bias, then $d$ features
- $W$: trained weights, $(d + 1) \times K$, one column per class (link)
- $z$: $K$ logits, one score per class
- $\hat{y}$: $K$ probabilities, sum 1 (link)
- $\hat{k}$: predicted class, the position of the largest probability, not its value (link)
- features prepared exactly as in training: if training scaled them, same scaling with the training set's numbers
- the forward pass of training and nothing else. no label, so no error, no loss, no gradient, no update
- in code terms: trained $W$ a constant, inference a pure function of $x_{\text{new}}$. same input, same class every time (for this model: nothing random in it)
- many new inputs at once, one per row: $Z = X_{\text{new}} W$, softmax on each row, argmax on each row
- **confidence score**: probability given to the predicted class, $\hat{y}_{\hat{k}}$. whole vector $\hat{y}$: how the rest is shared out
- use of the score by a program: e.g. pass the input to a person when no class gets more than half
- class alone wanted: argmax of $z$ gives the same class, since softmax keeps the order of the logits. softmax needed for the probabilities

## A new input, worked. Figure `worked`
- $K = 3$ classes, 2 features. $x_1 = 2.5$, $x_2 = 1.8$, so $x = [1, 2.5, 1.8]^T$
- weights made up for this example, chosen to give simple logits (rows bias, $x_1$, $x_2$; columns classes 1, 2, 3):

$$
W = \begin{bmatrix} 1.1 & 0.1 & -0.6 \\ 0.4 & 0.6 & 0.2 \\ -0.5 & 0.5 & 0.5 \end{bmatrix}
$$

- step 1, one column of $W$ per logit:

$$
\begin{aligned}
z_1 &= 1.1 + 0.4 \times 2.5 - 0.5 \times 1.8 = 1.1 + 1.0 - 0.9 = 1.2 \\
z_2 &= 0.1 + 0.6 \times 2.5 + 0.5 \times 1.8 = 0.1 + 1.5 + 0.9 = 2.5 \\
z_3 &= -0.6 + 0.2 \times 2.5 + 0.5 \times 1.8 = -0.6 + 0.5 + 0.9 = 0.8
\end{aligned}
$$

- step 2:

$$
\begin{aligned}
e^{1.2} + e^{2.5} + e^{0.8} &\approx 3.32 + 12.18 + 2.23 = 17.73 \\
\hat{y} &\approx \left( \tfrac{3.32}{17.73},\ \tfrac{12.18}{17.73},\ \tfrac{2.23}{17.73} \right) \approx (0.187,\ 0.687,\ 0.126)
\end{aligned}
$$

- step 3: largest is the second, $\hat{k} = 2$. class 2, confidence 0.687 = 68.7%
- other two share 31.3%: leans clearly to class 2, not sure of it
- question: are the features 2.5 and 1.8 themselves "part of" class 2? -> no. feature = a measurement of the input. class = one label for the input as a whole. training: examples with known labels, weights adjusted until inputs like the class 2 examples scored highest for class 2. those weights = the learned rule. inference = that rule applied to an input never seen. here class 2 scores highest

## Learning and being tested
- a student: worked problems, then marked on questions not seen before. marks show what was understood, not what was memorised
- a model, side by side:

| A student | A model |
| --- | --- |
| lessons and worked problems | training examples with their labels |
| the principles understood | the learned weights |
| a new question paper | test examples, kept out of training |
| the marks | the score on the test examples |

- **generalisation**: doing well on data never seen in training. score on a held-back test set = the estimate of it (link)
- condition: test rows stay out of training and out of every choice made about the model. same idea as the single row held back (link)

## Generalising, on the four points. Figure `regions`, then demo `epochs`
- the tiny data set of the one-step post (link):

| $x_1$ | $x_2$ | class |
| --- | --- | --- |
| 1 | 2 | 1 |
| 2 | 1 | 2 |
| 2 | 3 | 1 |
| 3 | 2 | 3 |

- the model = a function from $(x_1, x_2)$ to a class. answers for every point of the plane, not only the four
- $(5, 10)$: not in the data. trained model still names a class
- training used here: start $W^{(0)}$ of the one-step post, batches of 2 in fixed order (examples 1 and 2, then 3 and 4), $\eta = 0.1$. epoch: one pass through all the training rows
- `regions`: plane after 500 epochs, three regions. every training point in the region of its own class. $(5, 10)$ in class 1's region
- **decision region**: the set of points the model calls one class. borders: decision boundaries, straight, where two logits are equal (link)
- regions settle as training goes on:

| epochs | loss on the four points | points right | $(5, 10)$ called |
| --- | --- | --- | --- |
| 1 | 1.138 | 2 of 4 | class 1 |
| 10 | 0.831 | 3 of 4 | class 1 |
| 50 | 0.433 | 3 of 4 | class 1 |
| 100 | 0.301 | 4 of 4 | class 1 |
| 500 | 0.089 | 4 of 4 | class 1 |

- epoch 1: every training point called class 1, so the class 2 and class 3 points wrong. class 3 point right by epoch 10, class 2 point by epoch 100
- after that: loss keeps falling, because the probabilities of the true classes keep growing towards 1. predicted classes of the four points no longer change

Demo `epochs`:
- slider: 1, 10, 50, 100, 500 epochs. starts at 500. plane coloured by class, class number written in each region. wrongly classified training point = red outline. loss and points right at the top
- new point: hollow ring, starts at $(5, 10)$. tap the plot or drag the ring. its class and three probabilities are printed below
- guess first: region of the new point after 1 epoch, when the model has barely started
- seen: class 1 at all five stops, though the regions turn a long way. after 1 epoch class 1 holds the right side of the plane. after 500 it holds everything above a rising line

What the model found:
- class 1 points: $x_2$ larger than $x_1$. other two: $x_2$ smaller. a pattern that fits all four
- $(5, 10)$: $x_2$ far larger than $x_1$. class 1, probability above 0.9999 at 500 epochs

Why that probability is no proof:
- it depends on two things: how far the point lies from the boundaries, and how large the weights are
- weights keep growing here as training goes on (condition: straight boundaries can split the training points without a mistake). so the probability climbs with no new information
- shown by numbers: from epoch 10 to epoch 500 the distance from $(5, 10)$ to the nearest boundary, the one with class 3, falls from 4.8 to 2.2. probability of class 1 rises from 0.954 to 0.99999
- four points cannot settle it. another model, also linear, also right on all four: class 3 to the right of the vertical line $x_1 = 2.5$, class 1 to its left, class 2 at the bottom. it calls $(5, 10)$ class 3. checked with logits $z = (0,\ 15 - 10x_2,\ 10x_1 - 25)$: four points right, $(5, 10)$ gives $(0, -85, 25)$
- training loss says nothing here either: it keeps falling the longer training runs
- only labelled points never trained on measure generalising. more training data (of the same kind as the inputs to come) leaves less to guesses like this one

## Underfitting and overfitting. Figure `fits`
- two opposite failures, both met with regression (link)
- `fits`: same 16 training points, three models. squares under an arch, triangles above, one stray triangle among the squares. filled = right, outline = wrong
  - top: straight line, too simple, 6 wrong
  - middle: smooth arch, follows the pattern, misses only the stray triangle, 1 wrong
  - bottom: wiggly curve, bends round the stray triangle, 0 wrong
- **underfitting**: model too simple for the pattern, or trained too little. no straight line can follow an arch. wrong on many training points, wrong on new points in the same way
- **overfitting**: model follows its training rows so closely that it fits their noise as well as their pattern. noise: the part of the data that does not come from the pattern. stray triangle most likely noise: mislabelled, or measured badly. every new square that falls inside the dip will be called a triangle
- a child made to memorise every page of one textbook: recites every answer, does badly on a paper worded a little differently. overfitted
- a child taught too little: cannot answer the paper at all. underfitted
- the aim: the child in between, who learned the principles and applies them to new questions. finding that balance: one of the central problems of machine learning

Causes, and what more data does:
- overfitting: model too flexible for the data it has, or trained too long on the same rows. a large amount of data is not a cause
- more training examples usually reduce it: a flexible model has more points to agree with, less room to bend round a few
- too little data makes overfitting easier
- underfitting: model too simple, or stopped too early. more data does not cure it. a more flexible model, better features or more training does
- usual sign of overfitting: high accuracy on the training set, much lower on the test set
- usual sign of underfitting: low on both, and close
- a low accuracy on both can also mean classes that truly overlap in these features. then a more flexible model does not help
- remedies in full (link); classification boundary round stray samples (link)

| | training accuracy | test accuracy | what helps |
| --- | --- | --- | --- |
| underfitted | low | low, close to training | more flexible model, more training |
| generalises | high | high, close to training | |
| overfitted | high | much lower | more data, simpler model, regularization |

## Regularization, named
(keep "Regularization, named" as this section's heading)
- **regularization**: any change to training that keeps a model from fitting its training rows too closely
- best known kind: penalty for large weights added to the loss. training then prefers smaller weights, a smoother model (link, ridge). used for neural networks too
- usual methods with networks:

| Method | What it does |
| --- | --- |
| weight decay | the ridge penalty on the weights, added to the loss |
| early stopping | stops training when the loss on held-back validation rows starts to rise (link) |
| dropout | switches off a random set of nodes at each training step, so no node can rely on a few others. at inference every node is used |

- batch normalization: often named beside these. rescales the values inside a network, for each mini-batch, so that each layer receives inputs with a steady mean and spread. main purpose: faster, more stable training. mild regularizing effect as well
- deeper: in inference batch normalization uses averages of the mean and spread saved during training, so one input's answer does not depend on the others beside it

## Learning from known points. Figure `points`
- simplest case: straight line $y = wx + b$. two unknowns: slope $w$, intercept $b$. two known points with different $x$ fix both
- through $(1, 3)$ and $(3, 7)$: $w = (7 - 3) / (3 - 1) = 2$. then $3 = 2 \cdot 1 + b$, so $b = 1$. line $y = 2x + 1$
- new $x = 5$: $y = 11$. a point never given
- two features: rule of the form $y = w_1x_1 + w_2x_2$. known rows $(x_1, x_2, y) = (1, 1, 4)$ and $(2, -1, -1)$
  - equations: $w_1 + w_2 = 4$, $2w_1 - w_2 = -1$
  - add them: $3w_1 = 3$, so $w_1 = 1$, $w_2 = 3$. rule $y = x_1 + 3x_2$
  - solving such systems (link)
- training: same job, larger scale. taken from the training rows: the weights. form plus weights = the model
- many rows, many weights, noise in real rows: usually no weights fit every row exactly (when rows far outnumber weights). so gradient descent looks for weights with a small loss over all training rows. test rows then show how well they predict points never given

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_{\text{new}}$ | "x new": a new input, a 1 and then $d$ features |
| $d$, $K$ | "d", "capital K": number of features, number of classes |
| $W$ | "capital W": the trained weights, $(d + 1) \times K$ |
| $z$ | "z": the $K$ logits |
| $\hat{y}$ | "y hat": the $K$ probabilities |
| $\hat{k}$ | "k hat": the predicted class |
| $\hat{y}_{\hat{k}}$ | "y hat at k hat": the confidence score |
| $X_{\text{new}}$ | "capital X new": many new inputs, one per row |
| $\eta$ | "eta": the learning rate |

## To remember
- inference: $z = W^T x_{\text{new}}$, softmax, argmax. no label, loss or update
- confidence score = probability of the predicted class. $z = (1.2, 2.5, 0.8)$: class 2 with 0.687. a high score is not proof of a right answer
- generalising = right on inputs never trained on. measured by the score on held-back test rows, not by the training loss
- decision regions of a linear multi-class model: straight borders, where two logits are equal
- underfitting: too simple or trained too little, wrong on training and new rows alike. overfitting: too flexible or trained too long, fits the noise, high training accuracy and much lower test accuracy. more data usually reduces overfitting
- regularization curbs overfitting. usual kinds for networks: weight decay, early stopping, dropout

## Test yourself
1. trained three-class model, logits $z = (0.5, -1.0, 2.0)$. $\hat{y}$, class, confidence score? -> $e^{0.5} \approx 1.65$, $e^{-1.0} \approx 0.37$, $e^{2.0} \approx 7.39$, sum 9.41. $\hat{y} \approx (0.175, 0.039, 0.786)$. class 3, confidence 0.786
2. three models, training and test accuracy: A 99% and 70%, B 62% and 60%, C 91% and 89%. which is overfitted, underfitted, generalises? one change for each of the first two? (say in the question: another model reaches about 90% on this same task, so B's score can be beaten) -> A overfitted: high training, much lower test. more training data, simpler model or regularization. B underfitted: both low and close. more flexible model or more training; more data will not fix it. C generalises: both high and close
3. after 500 epochs $(5, 10)$ is class 1 with probability above 0.9999. why not good evidence? what would be? -> probability depends on distance from the boundaries and the size of the weights, and the weights keep growing the longer training runs. four points leave many sets of boundaries that fit all of them, and some call $(5, 10)$ another class. good evidence: labelled points like $(5, 10)$, never trained on, and how often the model gets them right
4. steps of inference in the binary model (link, sigmoid)? how is the class chosen? -> one logit $z = w^T x$ (weighted sum plus bias). sigmoid: probability $\hat{y}$ of class 1. threshold 0.5: class 1 if $\hat{y} \geq 0.5$, else class 0. softmax over two classes whose logits differ by $z$, then argmax: same answer (apart from an exact tie)
5. line through $(1, 4)$ and $(3, 2)$. slope, intercept, $y$ at $x = 6$? -> slope $(2 - 4) / (3 - 1) = -1$. $4 = -1 \cdot 1 + b$, so $b = 5$. $y = -x + 5$. at 6: $y = -1$

## Figures and demo (names, what each shows, where it helps)
- `steps`: four boxes top to bottom: new input x, logits, softmax, argmax. first section, at its start
- `worked`: table of logits, exponentials, sum 17.73, then three bars 0.187, 0.687, 0.126, class 2 highlighted. with the worked input
- `regions`: the plane after 500 epochs, three regions, four training points, new point $(5, 10)$. before the table of epochs
- demo `epochs`: the same plane at five epoch counts, with a movable new point. after the table of epochs
- `fits`: three panels, too simple, about right, too wiggly. start of the underfitting and overfitting section
- `points`: two known points, the line through them, $y = 11$ read off at $x = 5$. start of the known points section
