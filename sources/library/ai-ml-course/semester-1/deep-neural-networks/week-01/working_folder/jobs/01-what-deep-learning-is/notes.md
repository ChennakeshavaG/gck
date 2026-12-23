# Facts for "What deep learning is: layers, depth and where it sits"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- machine learning, AI, data science, feature = one column of the data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- supervised learning, inputs with their right answers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- weights and bias of a linear model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- a row as a point, one axis per feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- feature construction, the BMI example: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- linear regression, its parameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/
- the cost function (loss): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- a layer of neurons as linear equations: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/
- convolutional networks (CNNs), recurrent networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- why deep learning is needed, one node in detail, the bend, backpropagation, vanishing gradient: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- the perceptron: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- ResNet and its shortcuts: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/
- order of reading: the "introduction-to-machine-learning" posts linked here and the mathematics post = earlier posts. the other deep learning posts linked here = later posts, to be named as coming later

## What problem this solves
- reminder: machine learning = a program built from examples, instead of rules written by hand (link)
- deep learning: the part of machine learning where that program is a neural network with many layers
- used in most current systems that recognise images or speech, translate text, answer questions in a chat
- "deep": one thing only, the number of layers

## Where deep learning sits. Figure `fields`
- artificial intelligence (AI): widest field. making computers do tasks that need intelligence when people do them
  - some AI learns nothing from data. example: finding the shortest route on a map by searching
- machine learning: the part of AI that learns from data
- **artificial neural networks**, short: neural networks. one family of machine learning models, built from many small connected units
- deep learning: the part of neural networks with many layers of those units
- inside one box = inside every box around it. so most of the Machine Learning subject carries over: training, the loss (link: cost function), gradient descent (link), overfitting (link). new: the network itself
- data science: separate field, overlaps these. uses parts of AI, machine learning, neural networks, deep learning. also takes in maths, statistics, probability, programming, data structures, databases, optimisation
  - neither data science nor machine learning holds the other. data science without machine learning: a sales report. machine learning too has much that data science does not use
- `fields`: four nested boxes, AI outside, deep learning innermost. dashed box: data science, overlaps the inner three, reaches outside AI

## Three definitions
- table, three rows:
| field | what it does | example |
| --- | --- | --- |
| AI | makes machines do tasks that need human intelligence | robot cleaning a room |
| Machine learning | learns a task from experience = from data | spam filter learned from labelled emails |
| Deep learning | learns with neural networks of many layers, to recognise patterns | finding a face in a photo |
- each row: one way of doing the row above
- "recognise patterns": the part that sets deep learning apart. network finds for itself which combinations of the raw input matter. example: which pixels together make an eye. why images, sound, text need this: link, post on why deep learning
- fuller definition, **deep learning**: machine learning with artificial neural networks, several layers of processing, extracting progressively higher-level features from the data
- reminder: feature = one column of the data, one thing recorded about every case (link)
- other common definitions add: inspired by the neurons of the brain. learns by example, as all machine learning does

## A network is built in layers. Figure `layers`
- simple units: **nodes**, also called neurons. arranged in **layers**. each node holds one number
- nodes of a layer: read the numbers of the layer before, compute their own from them, pass those on
- example network: predicts the price of a house from size, number of rooms, age
- `layers`: 3 input nodes (size, rooms, age), 4 hidden nodes, 1 output node (price). every node of one layer joined to every node of the next. labels above: in the data, not in data, in the data. arrow below: forward
- line between two nodes = **connection**: node on the right uses the value of the node on the left. no arrowhead on the lines, information always left to right, shown by the one arrow under the network
- **input layer**: holds the input, one node per feature. computes nothing, passes the values on
- **output layer**: gives the answer, $\hat{y}$, said "y hat", here the predicted price
- **hidden layer**: any layer between the two
- why "hidden": its values never appear in the data
  - data set for supervised learning (link): inputs and right outputs. gives values for the input layer. in training, gives the right values for the output layer to be compared with
  - values in between: worked out by the network. nothing in the data says what they should be
- **representation**: the values a hidden layer holds for one input. a new description of that input
  - four hidden nodes: each house becomes four numbers = a point in a space with four axes (link: row as a point)
  - that space: the **latent space**. latent = hidden
- each connection carries a **weight**: number learned in training, like the weight a linear model has for each feature (link)
- what one node of a hidden or output layer does, three steps:
  - multiplies each value of the layer before by the weight of its connection
  - adds the results, plus one number of its own, the **bias**
  - usually bends the sum with a function, the **activation function** (links: layer of neurons in the mathematics post. one node in detail in the later post)
- **fully connected**: every node of a layer joined to every node of the next, as in this figure
- count here: $3 \times 4 + 4 \times 1 = 16$ connections
- in this network no connection straight from input layer to output layer. everything passes through the hidden layer

## What makes a network deep. Figure `depth`
- `depth`: same input (3 nodes) and output (1 node), with 1, 2 and 6 hidden layers, 3 nodes each, one scale. labels: 3 layers, shallow. 4 layers, deep. 8 layers, deep. all layers counted in these labels, input included
- **deep**: more than one hidden layer
- smallest network that has a hidden layer: three layers, input, one hidden, output. called shallow
- networks with no hidden layer exist too: only input and output, for example a single perceptron. not deep
- second hidden layer -> **deep neural network**. no upper limit, each further hidden layer makes it deeper
- **depth**: number of layers that compute something = hidden layers + output layer. "layers that model the data" in some definitions, the same thing. input layer only holds the data, so usually left out
- a definition met elsewhere, "three or more layers": agrees with "more than one hidden layer" when the input layer is not counted (2 hidden + output = 3)
- counting every layer: shallow = 3, deep = 4 or more
- real example: ResNet-50, published 2015, recognises what is in an image. 50 layers with weights = 49 convolution layers + 1 fully connected output layer. so 50 is not the number of hidden layers
  - convolution layer: kind of layer built for images (link: tour)
  - same family, for the same kind of task: up to 152 layers (link: ResNet)
- more layers: network can build more complex features. also harder to train. one reason: the vanishing gradient (link: later post)

## What each layer learns. Figure `features`
- meaning of "progressively higher-level features"
- reminder: a person can build a new feature from others, BMI from weight and height. name: feature construction (link)
- each hidden node does the same kind of thing: computes a new feature from the values of the layer before. difference: nobody writes its formula. training chooses the weights, so training chooses which features the hidden layers compute
- `features`: network trained on photos of faces. four panels: input pixels, layer 1 short edges, layer 2 parts (eye, nose, mouth), a later layer whole faces
- each layer builds on the one before: edges found among pixels, edges combined into parts, parts combined into a face
- condition: seen in image networks, mostly convolutional ones, when their layers are examined after training. a simplified picture
- nobody told the network to look for edges. found because they help give the right answer
- other networks, such as the house price one: also build features on features, but hidden features harder to name
- so: a deep network learns a series of representations of its input. in a trained network, each tends to be more useful for the task than the one before
- nothing about the input is added on the way: a layer sees only what the layer before passed on. training pushes each layer to keep what helps the task, drop the rest, pass it on in a form the next layer can use

## Why it is called feedforward. Figure `chain`
- **feedforward network**: information moves one way only, input, each hidden layer in turn, output. never back to an earlier layer
- in the plain networks drawn here: each layer reads only the layer just before it
- names: deep feedforward network. fully connected and with at least one hidden layer: **multi-layer perceptron (MLP)**
- perceptron: a single node with a yes or no output (link, later post)
- each layer reads only the one before -> its values are a function of that layer's values
- symbols: $x$ input values. $h_1$ values of the first hidden layer, $h_2$ of the second, up to $h_n$, the last of $n$ hidden layers. $x$ and every $h_k$: lists of numbers (vectors), one number per node
- layer by layer:

$$
\begin{aligned}
h_1 &= f_1(x) \\
h_2 &= f_2(h_1) \\
&\;\;\vdots \\
h_n &= f_n(h_{n-1}) \\
\hat{y} &= f_{n+1}(h_n)
\end{aligned}
$$

- $h_1$ put inside $f_2$: $h_2 = f_2(f_1(x))$, in terms of $x$ alone
- `chain`: boxes top to bottom, input $x$, $h_1$, $h_2$, dots, $h_n$, output $\hat{y}$, each with its function beside it. bottom line: $h_2 = f_2(f_1(x))$
- every function put inside the next, whole network = one function of the input:

$$
\hat{y} = f_{n+1}(\cdots f_2(f_1(x))\cdots)
$$

- $f_1$: what the first hidden layer computes from the input. $f_k$: what hidden layer $k$ computes from the layer before. $f_{n+1}$: what the output layer computes from the last hidden layer
- why numbered: each layer has its own weights, so its own function
- number of functions in the chain: $n + 1$, one per layer that computes = the depth
- shorter notation, one letter for all: $h_2 = f(f(x))$. loose shorthand. read literally: one function applied twice, same weights. in fact each layer has its own function
- same shape as a pipeline of stages in Java, each stage reads only the output of the stage before:

```java
Function<double[], double[]> network = layer1.andThen(layer2).andThen(output);
double[] yHat = network.apply(x);  // output.apply(layer2.apply(layer1.apply(x)))
```

- difference: in code a person writes each stage. in a network the form of each stage is fixed beforehand, training sets its weights and biases
- **forward pass**: computing an answer, input to output. feedforward describes this
- training also sends information the other way: error measured at the output, passed back through the layers, used to correct the weights. method: **backpropagation** (link: later post)
- network trained this way still feedforward: when it computes an answer, nothing flows back
- shortcuts: some deep networks add connections that skip over a few layers. a layer then reads the one before it and one further back. ResNet = residual network, its shortcuts are called residual connections (link). still feedforward: shortcuts point forward too. the simple chain above does not describe such a network, a layer there has more than one source
- networks that do feed values back, to read a sentence one word at a time: recurrent networks (link: tour)

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x$ | "x": the input values, one per feature |
| $\hat{y}$ | "y hat": the network's answer |
| $n$ | "n": the number of hidden layers |
| $h_k$ | "h k": the values of hidden layer $k$ |
| $f_k$ | "f k": what hidden layer $k$ computes from the layer before |
| $f_{n+1}$ | "f n plus one": what the output layer computes |

## To remember
- AI holds machine learning, holds neural networks, holds deep learning. data science overlaps them, reaches outside AI
- layers: input, one or more hidden (a network with none exists too), output. data gives values for the input layer and, in training, the right answers for the output layer, never for a hidden layer: the reason for the name
- values of a hidden layer for one input: a representation, a point in the latent space
- more than one hidden layer: deep. depth = layers that compute = hidden + output
- each layer computes new features from the layer before. in image networks: edges, then parts, then faces
- plain feedforward network: one direction, a chain of functions, one per layer that computes

## Test yourself
1. input layer, four hidden layers, output layer. how many layers when all are counted? depth? deep? -> 6 layers. depth 5: four hidden + output. deep: more than one hidden layer
2. place each in the figure of nested fields: a chess program that searches moves by fixed rules, a linear regression that predicts house prices, a network with one hidden layer, ResNet-50, a dashboard of monthly sales -> chess: AI outside machine learning, learns nothing from data. linear regression: machine learning outside neural networks. one hidden layer: neural network outside deep learning, shallow. ResNet-50: deep learning. dashboard: data science outside AI
3. two hidden layers of one node each, $f_1(x) = 2x + 1$, $f_2(h) = 3h$, $f_3(h) = h - 4$. find $h_1$, $h_2$, $\hat{y}$ for $x = 2$, then $\hat{y}$ as one function of $x$ -> $h_1 = 5$, $h_2 = 15$, $\hat{y} = 11$. $\hat{y} = 3(2x + 1) - 4 = 6x - 1$. check: $6 \times 2 - 1 = 11$. three straight-line functions in a chain = one straight line, so a network built only from such functions fits only straight lines (flat planes with more inputs). real layers add a bend for that reason (link: later post)
4. what is wrong: "A feedforward network cannot learn from its errors, because nothing in it goes backwards." -> feedforward describes computing an answer. learning is a separate step: error measured at the output, passed back through the layers to correct the weights, backpropagation. both true of the same network
5. draw from memory: fully connected, 2 inputs, two hidden layers of 3 nodes each, 1 output. mark the hidden layers, count the connections -> columns of 2, 3, 3, 1 nodes, middle two hidden. $2 \times 3 + 3 \times 3 + 3 \times 1 = 18$
6. in linear regression, which numbers does training change, and to achieve what? which numbers play that part in a neural network? -> the parameters: intercept $\theta_0$, said "theta zero", and weights $\theta_1, \theta_2, \dots$. changed to make the cost $J$ as small as possible (links: linear regression, gradient descent). in a network: the weights on the connections and the bias of each node
