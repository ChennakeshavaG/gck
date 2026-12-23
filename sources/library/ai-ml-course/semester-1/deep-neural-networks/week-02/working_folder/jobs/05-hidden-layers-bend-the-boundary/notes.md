# Facts for "How hidden layers bend the boundary"

Fragments on purpose: facts only, no wording to reuse. All numbers exact, recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- XOR, linearly separable, why no line works, activation function, sigmoid, stacked linear layers collapse: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- the perceptron, the step, AND weights, a record as a point, a line from its equation, a threshold turning a number into a class: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- OR weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/
- representation, hidden layer, why it is called feedforward, chain of functions, MLP: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- an image as numbers, features: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- why deep learning, the backward pass: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- planes and hyperplanes: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- decision boundary: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- decision tree first named, hyperparameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- k-nearest neighbours, instance-based against model-based: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- hyperparameters, choosing them: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/

Later posts, to be named as coming later:
- new columns made by hand, such as $x^2$, for linear regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/
- decision trees in full, their boundary: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- logistic regression as one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- another XOR network with other weights, what a hidden layer adds: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/
- backpropagation explained: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- backpropagation worked by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/

## What problem this solves
- known (link, XOR): one perceptron = one straight line. no line splits the four points of XOR
- known fix: a hidden layer whose neurons pass their sums through an activation function
- puzzle: what has bending some sums to do with a better boundary? nothing obvious
- answer: look at what a hidden layer does to the points. it moves them

## What a hidden layer does to the points. Figure `pipeline`
- each hidden neuron: one number for every input point
- layer of $m$ hidden neurons: each point becomes a list of $m$ numbers = new coordinates for the same point
- output neuron: can draw only one straight line (flat cut). draws it in the new coordinates, never sees the old ones
- hidden layer has put the classes where a flat cut splits them: network gets every point right
- code comparison: hidden layer = a `map` stage, each record becomes a record with new fields. output neuron = a boolean test on the new fields
- `pipeline`: three boxes, top to bottom. input: no line splits. hidden layer, highlighted: moves each point. output neuron: draws one line

## New coordinates for old points. Figure `ring`
- a record = a point, its feature values the coordinates (link, perceptron)
- new features can be computed from old ones. $(2, 3)$, each coordinate squared: $(4, 9)$. add the product $2 \times 3 = 6$ as well: $(4, 9, 6)$. each computed feature = one more coordinate. $m$ computed features = a point in $m$ dimensions
- often called **projecting** the data to a new space. exact word: mapping. a projection in mathematics goes to the same or fewer dimensions
- input does not change. its **representation**, the list of numbers that describes it, does (link, what deep learning is)
- data no line splits in the input space may be split by a flat cut in the new space
- question to the reader, before the figure: squares near the centre, triangles in a ring around them. what one number computed from $x_1$ and $x_2$ tells them apart? -> squared distance from the centre, $x_1^2 + x_2^2$
- `ring`: left: squares inside a ring of triangles, no straight line splits them. right: the same points, each lifted to the height $x_1^2 + x_2^2$, seen from the side. flat cut at height 1.6. dashed circle on the left = the same cut seen from above
- squares near the centre: heights all below 0.64. triangles far: all at least 2.4. any flat cut between works, 1.6 is one
- 2 coordinates became 3: $x_1$, $x_2$, height. in three dimensions one neuron draws a flat plane (link, hyperplanes)
- no guarantee: new coordinates can leave the classes as mixed as before. complex data may need many more than three or four
- the hope: points become **linearly separable**, splittable by one flat cut (link, XOR). training adjusts the move as far as the network and the data allow
- linear regression, same trick by hand (link, later): a person picks new columns such as $x^2$ or $\log x$ (needs $x > 0$), model fits a straight line to them. hidden layer: new coordinates come from its weights, so training picks them

## XOR with one hidden layer. Figure `xornet`
- XOR: 1 when exactly one of two inputs is 1
- two hidden neurons are enough. every neuron here is a step neuron: gives 1 = **fires** when its sum is 0 or more, else 0 (link, perceptron)
- `xornet`: inputs $x_1$, $x_2$ on the left, hidden $h_1$ (OR) and $h_2$ (AND) in the middle, highlighted, output on the right. input weights all 1. output weights 1 and $-1$, bias $-0.5$

$$
\begin{aligned}
h_1 &= \text{step}(x_1 + x_2 - 0.5) \\
h_2 &= \text{step}(x_1 + x_2 - 1.5) \\
\hat{y} &= \text{step}(h_1 - h_2 - 0.5)
\end{aligned}
$$

- $x_1$, $x_2$: inputs. $h_1$, $h_2$: outputs of the hidden neurons. $\hat{y}$: the network's answer
- $h_1$: OR weights 1, 1, bias $-0.5$ (link, how a perceptron learns). $h_2$: AND weights 1, 1, bias $-1.5$ (link, perceptron)
- output says 1 only when $h_1$ fires and $h_2$ does not: at least one input is 1, but not both = XOR. why the numbers: $h_1$ alone gives $1 - 0.5 = 0.5$. a firing $h_2$ takes 1 off, $-0.5$
- question first, before the tables: work out $h_1$, $h_2$, $\hat{y}$ for the corner $(1, 1)$

Step 1, the hidden layer. inputs into the two sums, then the step on each:

| Corner | sums of $h_1$, $h_2$ | $(h_1, h_2)$ |
| --- | --- | --- |
| (0, 0) | $-0.5$, $-1.5$ | (0, 0) |
| (0, 1) | $0.5$, $-0.5$ | (1, 0) |
| (1, 0) | $0.5$, $-0.5$ | (1, 0) |
| (1, 1) | $1.5$, $0.5$ | (1, 1) |

Step 2, the output neuron. reads only $(h_1, h_2)$:

| $(h_1, h_2)$ | output sum | $\hat{y}$ |
| --- | --- | --- |
| (0, 0) | $0 - 0 - 0.5 = -0.5$ | 0 |
| (1, 0), two corners | $1 - 0 - 0.5 = 0.5$ | 1 |
| (1, 1) | $1 - 1 - 0.5 = -0.5$ | 0 |

- XOR wants 0, 1, 1, 0 for the corners in order: all four right
- weights set by hand: shows that a working network exists. finding them by training = backpropagation, the backward pass that works out how each weight should change (link, week 1). week 6 explains it, week 7 works it by hand (links)
- other weights do it too: week 6 has another XOR network (link)
- why two hidden neurons, not one: one hidden step neuron gives 0 or 1 from one straight line. output reads only that number, so it can keep the two sides or swap them, never bend the line. true for a network where the output reads only the hidden layer

## The corners in both spaces. Figure `xorspaces`, then demo `thresholds`
- $(h_1, h_2)$ = the corner's new coordinates. draw both spaces side by side
- `xorspaces`: triangles = corners where XOR gives 1, squares = where it gives 0. left, input space: no line splits. right, hidden space: both triangles together at (1, 0), squares at (0, 0) and (1, 1), one line splits
- only one corner moves: (0, 1) goes to (1, 0), on top of the other triangle. squares keep their coordinates
- output line: output sum set to zero, $h_1 - h_2 - 0.5 = 0$. solved for $h_2$ (link, perceptron, how to draw a line from its equation): $h_2 = h_1 - 0.5$. slope 1, crosses the $h_1$ axis at 0.5
- both squares on its upper left, answer 0. the triangles' point on its lower right, answer 1

### Demo `thresholds`
- the same network, one slider for each hidden threshold. $h_1$ fires when $x_1 + x_2$ reaches the first, $h_2$ when it reaches the second. sliders $-0.5$ to 2.5, steps of 0.1. bias = minus the threshold
- left panel: input space, solid line for $h_1$, dashed line for $h_2$, band where the network says 1 shaded. right panel: hidden space with the output line, fixed. below: one row per corner, where it lands, what the network says, what XOR wants. a wrong corner is drawn as an outline
- starts with thresholds 0.5 and 2.5. no corner's sum reaches 2.5, so $h_2$ never fires, network = one OR neuron, 3 of 4 right. (1, 1) wrong: lands on the triangles' point
- to try: move $h_2$'s slider down until all four are right. then: how far can each slider go before a corner turns wrong?
- after the demo, the answer: $h_1$: any threshold above 0 and up to 1. $h_2$: any above 1 and up to 2. why: corner sums are 0, 1, 1, 2. $h_1$ must stay off at 0 and fire at 1. $h_2$ must stay off at 1 and fire at 2. sum equal to the threshold fires
- many settings solve XOR, as many solve AND

## Back in the input space, the boundary is bent. Figure `band`
- to see the output's line in the input space: for every input point, on which side of the line do its hidden coordinates land?
- XOR network: $\hat{y} = 1$ when $h_1$ fires and $h_2$ does not: $x_1 + x_2$ at least 0.5 and less than 1.5
- check points: (0.2, 0.2), sum 0.4: $h = (0, 0)$, answer 0. (0.5, 0.5), sum 1: $h = (1, 0)$, answer 1. (0.9, 0.9), sum 1.8: $h = (1, 1)$, answer 0
- boundary = two parallel lines, $x_1 + x_2 = 0.5$ and $x_1 + x_2 = 1.5$. band between them answers 1
- `band`: left: the shaded band between two parallel lines, two straight cuts. right: a sketch, two interleaved crescents ("two moons") with a smooth curve between, the kind of boundary a network with more hidden neurons can draw
- one straight line in the hidden space = a boundary in the input space that is not one straight line
- **nonlinear** or curved **decision boundary**: a boundary that is not one straight line (or flat surface). decision boundary = border between the regions given to each class (link, supervised learning)
- ring, same thing: flat cut at height 1.6 = the circle $x_1^2 + x_2^2 = 1.6$ in the input plane, radius $\sqrt{1.6} \approx 1.26$
- XOR boundary: made of straight pieces, output jumps from 0 to 1, because the step jumps
- smooth activation such as the sigmoid, a smooth step from 0 to 1 (link, XOR): output changes gradually, boundary can curve
- more hidden neurons: more pieces to bend with. more hidden layers: bend the bends again. so shapes like two moons come within reach
- deeper: universal approximation theorem. one hidden layer with a bend such as the sigmoid, enough neurons, output a plain weighted sum: comes as close as wanted to any continuous function over a bounded range of inputs, range including its ends. says such a network exists. does not say how many neurons, nor that training finds it

## The whole network as a chain
- most real data is nonlinear in this sense: no single flat cut is enough. so the bend is needed
- network = linear models one after another, a bend after each
- each hidden layer: weighted sums of the layer before (the linear model), bend, passes on new coordinates. three hidden layers:

$$
\begin{aligned}
\mathbf{h}_1 &= f_1(\mathbf{x}) \\
\mathbf{h}_2 &= f_2(\mathbf{h}_1) \\
\mathbf{h}_3 &= f_3(\mathbf{h}_2) \\
\hat{y} &= f_4(\mathbf{h}_3)
\end{aligned}
$$

- bold $\mathbf{h}_1$ here = all the values of hidden layer 1. before, plain $h_1$ = one neuron. say so. $\mathbf{x}$: all the inputs. $f_1$ to $f_4$: one layer each, its own weighted sums and bend. texts often write one letter $f$ for all, and still mean different functions
- each layer reads only the one before. through the chain it depends on all before it (link, what deep learning is, why it is called feedforward)
- **multilayer perceptron** (MLP): feedforward, fully connected, one or more hidden layers. fully connected = every neuron reads every value of the layer before. the XOR network is a very small one
- name comes from the perceptron, but hidden neurons usually have a smooth or ReLU bend, not the step

## The bend matters, not the number of dimensions. Figure `nobend`
- "projecting to a higher dimension": two points make it exact

First point:
- new space has as many dimensions as the layer has neurons. can be more than the input (ring lift by hand: 2 to 3), the same (XOR network: 2 to 2), or fewer
- XOR network succeeds because of the step, not the count
- question first: take the step out, each hidden neuron passes its sum on unchanged. where do the four corners land? -> $h_1 = x_1 + x_2 - 0.5$, $h_2 = x_1 + x_2 - 1.5$

| Corner | $(h_1, h_2)$, no step |
| --- | --- |
| (0, 0) | $(-0.5, -1.5)$ |
| (0, 1) and (1, 0) | $(0.5, -0.5)$ |
| (1, 1) | $(1.5, 0.5)$ |

- $h_2$ always 1 less than $h_1$: all on the line $h_2 = h_1 - 1$. triangles between the two squares
- a straight line crosses that diagonal at most once (unless it is the diagonal itself). so it cannot have the triangles on one side and both squares on the other. no output weights help
- `nobend`: the hidden space without the step. four corners on one dashed diagonal, order square, triangles, square. a short straight cut crosses it once: one square stays on the triangles' side
- with the old output weights: sum is $h_1 - h_2 - 0.5 = 0.5$ for every point. says 1 everywhere, 2 of 4 right
- general: hidden layer without a bend, however many neurons: a weighted sum of weighted sums is one weighted sum (plus a constant). boundary in the input space still one flat cut, a straight line for two inputs (link, XOR, with numbers)

Second point:
- nothing is projected back to the input space. network runs forward only: point in, hidden coordinates, one output
- bent boundary in the input space = the set of input points whose hidden coordinates land on the edge between the output neuron's two answers. with steps: where the answer switches
- output is in a space of its own: a class or a number, not a point of the input space

## Does a network turn nonlinear data into linear data?
- question to raise. for a neural network used to classify: yes, as a picture. linear model, bend, again and again. output layer draws a flat boundary in the space of the last hidden layer. so the network moves the data until it is linearly separable, as far as it can, then splits it
- still called a nonlinear model: the function from input to output is not a straight line
- for machine learning in general: no. many models are nonlinear from the start, no linear stage
  - decision tree: learned, nested yes-or-no questions, like nested `if` / `else` (link; in full later, link). one feature against a threshold per question: cuts the input space into boxes
  - k-nearest neighbours: vote of the $k$ nearest stored points (link)
- shared by all: a trained model = a function from inputs to an answer
- most are chosen by making an error measure small. network: gradient descent on its loss. decision tree: each split picked so that the groups it makes are purer, each holding mostly one class
- exception: k-nearest neighbours fits nothing, keeps the rows

## Parametric and non-parametric models
- question: what does training fix?
- **parametric model**: number of parameters set by its form, before any data is seen. training adjusts their values. perceptron with two inputs: 3 (two weights, one bias), on four rows or four million
- **non-parametric model**: number not set beforehand. what it holds can grow with the data. does not mean "no parameters". decision tree: more rows, room for more splits. k-nearest neighbours: keeps every row
- a tree's splits are learned from the data. the person sets **hyperparameters**, settings chosen before training (links)

Parametric:

| Model | Training sets | The person sets |
| --- | --- | --- |
| Perceptron | weights, bias | learning rate |
| Linear regression | one weight per column, intercept | which columns |
| Neural network | all weights and biases | layers, neurons, activation, learning rate |

Non-parametric:

| Model | Training sets | The person sets |
| --- | --- | --- |
| Decision tree | splits: feature, threshold, how many | greatest depth |
| k-nearest neighbours | nothing, stores the rows | $k$ |

- not the same split as instance-based against model-based (link): k-nearest neighbours: instance-based and non-parametric. decision tree: model-based, answers from the tree without the rows, and still non-parametric
- deeper: a greatest depth puts a cap on a tree's size. depth 4 with yes-or-no splits: at most $1 + 2 + 4 + 8 = 15$ splits. still called non-parametric: which splits, and how many up to the cap, come from the data
- neural network: parametric, though its parameters can number in the millions

## When a network is worth it
- question: ordinary machine learning can do many of the same jobs, so why a network? a threshold turns any regression output into classes (link, perceptron)
- difference: networks tend to do better on nonlinear patterns in data with very many features, given enough data
- size: large table, perhaps a few thousand columns. colour image, 224 by 224 pixels: $224 \times 224 \times 3 = 150{,}528$ numbers, one per pixel per colour channel, each a feature (link, data). patterns spread across many of them (link, why deep learning)
- worth considering when:
  - very many input dimensions: raw sensor readings, pixels, sound
  - noisy data, many errors in it
  - output is a class, a number, or a list of numbers
  - form of the function from input to output unknown
  - nobody needs to read why the model answered as it did. a network is a black box: data holds no right answers for the hidden values, so they cannot be checked against it
- fit the list: speech recognition, image classification, financial prediction

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_1$, $x_2$ | "x one", "x two": the inputs |
| $m$ | "m": number of hidden neurons = number of new coordinates |
| $h_1$, $h_2$ | "h one", "h two": outputs of the two hidden neurons |
| $\text{step}(z)$ | "step of z": 1 when $z \ge 0$, else 0 |
| $\hat{y}$ | "y hat": the network's answer |
| $\mathbf{x}$ | "x", bold: all the inputs as one list |
| $\mathbf{h}_1$, $\mathbf{h}_2$ | "h one", "h two", bold: all the values of hidden layer 1, of layer 2 |
| $f_1$, $f_2$ | "f one", "f two": what a whole layer does, sums and bend |

## To remember
- hidden layer: new coordinates for every input point, one per hidden neuron. output neuron: one flat cut in those coordinates
- moving the data carries no guarantee. the hope is linearly separable classes, training adjusts the move
- XOR: one hidden layer of two. $h_1$ = OR (bias $-0.5$), $h_2$ = AND (bias $-1.5$), $\hat{y} = \text{step}(h_1 - h_2 - 0.5)$
- straight line in the hidden space = bent boundary in the input space. more neurons, more layers: more complex boundaries possible
- the bend does the work, not the number of dimensions. no activation function: any number of hidden neurons still gives one straight boundary
- parametric: number of parameters fixed by the form. non-parametric, such as a decision tree or k-nearest neighbours: can grow with the data

## Test yourself
1. XOR network, bias of $h_2$ changed from $-1.5$ to $-2.5$. trace the four corners. which is now wrong, where does it land in the hidden space? -> sums $-2.5, -1.5, -1.5, -0.5$, so $h_2 = 0$ for every corner. $\hat{y} = \text{step}(h_1 - 0.5) = h_1$, which is OR. (1, 1) gives 1, XOR wants 0. lands at (1, 0), on the two triangles, so no output line could separate it from them
2. $h_1 = \text{step}(x_1 - x_2 - 0.5)$, $h_2 = \text{step}(x_2 - x_1 - 0.5)$, $\hat{y} = \text{step}(h_1 + h_2 - 0.5)$. where does each corner land? is it XOR? -> (0, 0): both sums $-0.5$, lands (0, 0), gives 0. (1, 0): sums 0.5 and $-1.5$, lands (1, 0), gives 1. (0, 1): sums $-1.5$ and 0.5, lands (0, 1), gives 1. (1, 1): both sums $-0.5$, lands (0, 0), gives 0. yes, XOR. this time the two squares share a point, the triangles are on two others
3. ring figure, flat cut moved to height 4. shape of the boundary in the input plane? which side is (1, 1.5) on? -> circle of radius 2 around the centre, $x_1^2 + x_2^2 = 4$. height $1 + 2.25 = 3.25$, below 4, inside the circle, the squares' side
4. 2 inputs, 100 hidden neurons with no activation function, a step at the output. can it learn XOR? why? -> no. each hidden value = weighted sum of the inputs plus a constant. output's sum = weighted sum of those = again one weighted sum of $x_1$ and $x_2$ plus a constant. at most one straight line in the input space, no straight line splits XOR. in the 100-dimensional hidden space all points lie on one flat piece of at most two dimensions, a flat copy of the input square: no flat cut splits XOR there either
5. parametric or not, and what does training set? (a) logistic regression on 5 features, one neuron, weighted sum through a sigmoid (link). (b) k-nearest neighbours, $k = 7$. (c) decision tree, greatest depth 4. (d) fully connected network, 2 inputs, 4 hidden neurons, 1 output: count the parameters -> (a) parametric: 5 weights and a bias, 6 numbers. (b) non-parametric: training stores the rows, the person sets $k$. (c) non-parametric: training picks the splits, up to the depth allowed. (d) parametric: $2 \times 4 + 4 \times 1 = 12$ weights, $4 + 1 = 5$ biases, 17 in all
6. from memory: XOR's input space and hidden space, the corners in each, where each goes, the output line -> input: squares (0, 0), (1, 1), triangles (0, 1), (1, 0). hidden: (0, 0) stays, both triangles at (1, 0), (1, 1) stays. output line $h_1 - h_2 = 0.5$, diagonal, between (1, 0) and the two squares
