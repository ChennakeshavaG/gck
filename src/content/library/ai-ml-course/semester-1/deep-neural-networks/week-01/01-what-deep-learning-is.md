---
title: "What deep learning is: layers, depth and where it sits"
date: 2026-10-25
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Neural networks, layers, depth, feedforward chains, and where deep learning fits among AI, machine learning and data science."
---

## The problem deep learning solves

[Machine learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) builds a program from examples, instead of from rules written by hand. Deep learning is the part of machine learning where that program is a neural network with many layers. The word "deep" means one thing only: the number of layers.

Deep learning is behind most current systems that recognise images or speech, translate text, or answer questions in a chat. To see why it needs so many layers, it helps to know where it sits among the fields around it.

## Where deep learning sits

Artificial intelligence (AI) is the widest field: making computers do tasks that need intelligence when people do them. Some AI learns nothing from data. Finding the shortest route on a map by searching is AI, but it has no training step and no data set.

[Machine learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is the part of AI that learns from data. **Artificial neural networks**, or just neural networks, are one family of machine learning models, built from many small connected units. Deep learning is the part of neural networks where those units are arranged in many layers.

In the figure below, each box sits inside every box around it, so most of what the Machine Learning subject covers carries over to deep learning: training, the [loss](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/), [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). What is new is the network itself.

[Data science](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is a separate field that overlaps these. It uses parts of AI, machine learning, neural networks and deep learning. It also takes in maths, statistics, probability, programming, data structures, databases and optimisation. Neither data science nor machine learning holds the other. Data science without machine learning: a sales report built from a database query. Machine learning, in turn, has much that data science does not use.

```figure
fields
Four nested boxes from AI to deep learning, with data science overlapping them and reaching outside AI.
```

| Field | What it does | Example |
| --- | --- | --- |
| AI | Makes machines do tasks that need human intelligence | Robot cleaning a room |
| ML | Learns a task from experience, that is, from data | Spam filter learned from labelled emails |
| DL | Learns with neural networks of many layers, to recognise patterns | Finding a face in a photo |

Each row is one way of doing the row above it. "Recognise patterns" is the part that sets deep learning apart: the network finds for itself which combinations of the raw input matter. For a photo, that means discovering which pixels together make an eye, without being told. Images, sound and text all need this ability, which is [why deep learning is needed](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

A fuller definition: **deep learning** is machine learning with artificial neural networks, several layers of processing, extracting progressively higher-level [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) from the data. (A feature is one column of the data, one thing recorded about every case.) Some common definitions add that neural networks are inspired by the neurons of the brain, and that deep learning learns by example, as all machine learning does.

## A network is built in layers

The simple units of a network are called **nodes**, also called neurons. They are arranged in **layers**, and each node holds one number. The nodes of a layer read the numbers of the layer before them, compute their own numbers from those values, and pass them on.

Consider a small network that predicts the price of a house from its size, number of rooms and age.

```figure
layers
Three input nodes (size, rooms, age), four hidden nodes and one output node (price), fully connected, with an arrow showing the forward direction.
```

A line between two nodes is a **connection**: the node on the right uses the value of the node on the left. The lines have no arrowheads, because information always moves left to right, as the arrow under the network shows.

**Input layer.** Holds the input, one node per feature. It computes nothing; it only passes the values on.

**Output layer.** Gives the answer, $\hat{y}$ ("y hat"), here the predicted price.

**Hidden layer.** Any layer between those two. Its values never appear in the data, which is why it is called hidden. In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), the data set has inputs and right outputs. That gives values for the input layer. During training, it also gives the right values for the output layer, so the network's answer can be compared with them. The values in between are worked out by the network. Nothing in the data says what they should be.

The values a hidden layer holds for one input are called a **representation**: a new description of that input. Four hidden nodes means each house becomes four numbers, which is [a point in a space with four axes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/). That space is called the **latent space**. Latent means hidden.

Each connection carries a **weight**: a number learned in training, like the [weight a linear model has for each feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). What one node of a hidden or output layer does breaks into three steps:

1. Multiply each value from the layer before by the weight of its connection.
2. Add the results together, plus one number of its own, the **bias**.
3. Usually bend the sum with a function, the **activation function**.

Step 1 and step 2 are the same thing a [layer of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) does. Step 3, the bend, is what makes the network able to learn curves instead of only straight lines. The [single-node detail](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) in a later post works through the first two steps with numbers, then explains the bend.

When every node of a layer is joined to every node of the next, the network is **fully connected**. The figure above is fully connected. The connection count is $3 \times 4 + 4 \times 1 = 16$. Notice that no connection runs straight from the input layer to the output layer. Everything passes through the hidden layer.

## What makes a network deep

A network is **deep** when it has more than one hidden layer.

The smallest network that has a hidden layer has three layers: input, one hidden, output. It is called **shallow**. Networks with no hidden layer exist too: only an input and an output, for example a single [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) (covered in a later post). Those are not deep.

Add a second hidden layer and the network becomes a **deep neural network**. There is no upper limit; each further hidden layer makes it deeper.

```figure
depth
Three networks with the same input and output: one hidden layer (shallow, 3 layers), two hidden layers (deep, 4 layers), six hidden layers (deep, 8 layers). These counts include the input layer.
```

**Depth** is the number of layers that compute something: hidden layers plus the output layer. Some definitions say "layers that model the data", which means the same thing. The input layer only holds the data, so it is usually left out of the count. A definition sometimes met elsewhere, "three or more layers," agrees with "more than one hidden layer" when the input layer is not counted (2 hidden + 1 output = 3). Counting every layer including the input: shallow is 3, deep is 4 or more.

A real example: ResNet-50, published in 2015, recognises what is in an image. It has 50 layers with weights: 49 [convolution layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) (a kind of layer built for images) and 1 fully connected output layer. So 50 is not the number of hidden layers. The same family includes networks of [up to 152 layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).

More layers let the network build more complex features. They also make it harder to train. One reason is the [vanishing gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), discussed in a later post.

## What each layer learns

The fuller definition said "progressively higher-level features." Here is what that means.

A person can build a new feature from existing ones: BMI from weight and height, an example of [feature construction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/). Each hidden node does the same kind of thing: it computes a new feature from the values of the layer before it. The difference is that nobody writes its formula. Training chooses the weights, so training chooses which features the hidden layers compute.

```figure
features
A network trained on photos of faces: from input pixels through short edges (layer 1), parts like eyes and noses (layer 2), to whole faces in a later layer.
```

Each layer builds on the one before: edges found among pixels, edges combined into parts, parts combined into a face. This pattern has been seen in image networks, mostly [convolutional ones](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/), when their layers are examined after training. It is a simplified picture, but it captures the idea well. Nobody told the network to look for edges. It found them because they help give the right answer.

Other networks, such as the house-price one, also build features on features, but the hidden features are harder to name in everyday terms.

A deep network learns a series of representations of its input. In a trained network, each representation tends to be more useful for the task than the one before it. Nothing about the input is added along the way: a layer sees only what the layer before passed on. Training pushes each layer to keep what helps the task, drop the rest, and pass it on in a form the next layer can use.

## Why it is called feedforward

A **feedforward network** is one where information moves in one direction only: input, each hidden layer in turn, output. While it computes an answer, nothing is sent back to an earlier layer.

In the plain networks drawn above, each layer reads only the layer just before it. That means its values are a function of that layer's values. Write $x$ for the input values, $h_1$ for the values of the first hidden layer, $h_2$ for the second, and so on up to $h_n$ for the last of $n$ hidden layers. Each of these is a list of numbers (a vector), one number per node. Layer by layer:

$$
\begin{aligned}
h_1 &= f_1(x) \\
h_2 &= f_2(h_1) \\
&\;\;\vdots \\
h_n &= f_n(h_{n-1}) \\
\hat{y} &= f_{n+1}(h_n)
\end{aligned}
$$

Here $f_1$ is what the first hidden layer computes from the input, $f_k$ is what hidden layer $k$ computes from the layer before, and $f_{n+1}$ is what the output layer computes from the last hidden layer. Each layer has its own weights, so each has its own function. That is why the functions are numbered.

Because $h_1$ depends only on $x$, you can put it inside $f_2$: $h_2 = f_2(f_1(x))$. That gives $h_2$ in terms of $x$ alone.

```figure
chain
Boxes from input x through hidden layers h1, h2, ..., hn to output y-hat, each labelled with its function. Highlighted at the bottom: h2 equals f2 of f1 of x.
```

Put every function inside the next, and the whole network becomes one function of the input:

$$
\hat{y} = f_{n+1}(\cdots
  f_2(f_1(x))\cdots)
$$

The number of functions in the chain is $n + 1$, one per layer that computes. That is the depth.

You may sometimes see a shorter notation, $h_2 = f(f(x))$, with one letter for all the functions. This is loose shorthand. Read literally, it says one function applied twice with the same weights. In fact each layer has its own function.

The chain has the same shape as a pipeline of stages in Java, where each stage reads only the output of the stage before:

```java
Function<double[], double[]> network = layer1.andThen(layer2).andThen(output);
double[] yHat = network.apply(x);  // output.apply(layer2.apply(layer1.apply(x)))
```

The difference: in code a person writes each stage. In a network the form of each stage is fixed beforehand, and training sets its weights and biases.

**Forward pass.** Computing an answer, input to output, is called the forward pass. "Feedforward" describes this direction.

Training also sends information the other way: the error measured at the output is passed back through the layers and used to correct the weights. That method is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) (covered in a later post). A network trained this way is still feedforward: when it computes an answer, nothing flows back.

### Names for these networks

A deep network of this kind is called a **deep feedforward network**. A feedforward network that is fully connected and has at least one hidden layer, deep or shallow, is called a **multi-layer perceptron (MLP)**. The name comes from the [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), a single node with a yes-or-no output, described in a later post.

### Shortcuts and other directions

Some deep networks add connections that skip over a few layers. A layer then reads the one before it and also one further back. ResNet (residual network) works this way; its skips are called [residual connections](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/). These networks are still feedforward: shortcuts point forward too. The simple chain of functions above does not describe such a network, because there a layer has more than one source.

Networks that do feed values back, to read a sentence one word at a time, are called [recurrent networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) (a later topic).

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $x$ | "x": the input values, one per feature |
| $\hat{y}$ | "y hat": the network's answer |
| $n$ | "n": the number of hidden layers |
| $h_k$ | "h k": the values of hidden layer $k$ |
| $f_k$ | "f k": what hidden layer $k$ computes from the layer before |
| $f_{n+1}$ | "f n plus one": what the output layer computes |

## What to remember

- AI holds machine learning, holds neural networks, holds deep learning. Data science overlaps them and reaches outside AI.
- Layers: input, one or more hidden (a network with none exists too), output. The data gives values for the input layer and, in training, the right answers for the output layer. It never gives values for a hidden layer: that is the reason for the name.
- The values of a hidden layer for one input are a representation, a point in the latent space.
- More than one hidden layer means deep. Depth = layers that compute = hidden + output.
- Each layer computes new features from the layer before. In image networks: edges, then parts, then faces.
- In a plain feedforward network information moves in one direction, and the network is a chain of functions, one per layer that computes.

## Test yourself

1. A network has an input layer, four hidden layers and an output layer. How many layers when all are counted? What is the depth? Is it deep?

2. Place each of these in the nested-fields figure: a chess program that searches moves by fixed rules, a [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) that predicts house prices, a network with one hidden layer, ResNet-50, a dashboard of monthly sales.

3. A network has two hidden layers of one node each. $f_1(x) = 2x + 1$, $f_2(h) = 3h$, $f_3(h) = h - 4$. Find $h_1$, $h_2$ and $\hat{y}$ for $x = 2$. Then write $\hat{y}$ as one function of $x$.

4. What is wrong with this statement? "A feedforward network cannot learn from its errors, because nothing in it goes backwards."

5. Draw from memory: fully connected, 2 inputs, two hidden layers of 3 nodes each, 1 output. Mark the hidden layers and count the connections.

6. In [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), which numbers does training change, and to achieve what? Which numbers play the same part in a neural network?

> **Answers.**
>
> 1. Six layers in all. Depth is 5: four hidden plus the output. It is deep, because it has more than one hidden layer.
>
> 2. Chess program: AI, outside machine learning (it learns nothing from data). Linear regression: machine learning, outside neural networks. One hidden layer: neural network, outside deep learning (shallow). ResNet-50: deep learning, the innermost box. Dashboard: data science, outside AI.
>
> 3. $h_1 = 2(2) + 1 = 5$. $h_2 = 3(5) = 15$. $\hat{y} = 15 - 4 = 11$. As one function: $\hat{y} = 3(2x + 1) - 4 = 6x - 1$. Check: $6 \times 2 - 1 = 11$. Three straight-line functions in a chain give one straight line, so a network built only from such functions can fit only straight lines (or flat planes with more inputs). Real layers add a [bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) for that reason.
>
> 4. "Feedforward" describes how the network computes an answer: input to output, one direction. Learning is a separate step. The error measured at the output is passed back through the layers to correct the weights, using backpropagation. Both are true of the same network.
>
> 5. Columns of 2, 3, 3 and 1 nodes. The two middle columns are the hidden layers. Connections: $2 \times 3 + 3 \times 3 + 3 \times 1 = 18$.
>
> 6. The [parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/): intercept $\theta_0$ ("theta zero") and weights $\theta_1, \theta_2, \dots$ Training changes them to make the [cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) $J$ as small as possible, using [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). In a neural network: the weights on the connections and the bias of each node.

## Figures

```html figure=fields
<svg viewBox="0 0 300 249" role="img" aria-label="Four nested boxes: artificial intelligence holds machine learning, which holds neural networks, which holds deep learning, the innermost box. A dashed box, data science, overlaps machine learning, neural networks and deep learning, and reaches outside artificial intelligence, where it also holds maths, statistics and databases.">
  <style>.fields-dl { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .fields-ds { stroke-dasharray: 5 3; }</style>
  <rect class="fig-line" x="8.5" y="8.5" width="184" height="232" rx="6"/>
  <rect class="fig-line" x="20.5" y="36.5" width="160" height="192" rx="6"/>
  <rect class="fig-line" x="32.5" y="64.5" width="136" height="152" rx="6"/>
  <rect class="fields-dl" x="44.5" y="92.5" width="112" height="112" rx="6"/>
  <rect class="fig-line fields-ds" x="116.5" y="124.5" width="175" height="98" rx="6"/>
  <text class="fig-note" x="16" y="26">Artificial intelligence</text>
  <text class="fig-note" x="28" y="54">Machine learning</text>
  <text class="fig-note" x="40" y="82">Neural networks</text>
  <text class="fig-text" x="52" y="110">Deep learning</text>
  <text class="fig-text" x="200" y="146">Data science</text>
  <text class="fig-note" x="200" y="168">maths,</text>
  <text class="fig-note" x="200" y="182">statistics,</text>
  <text class="fig-note" x="200" y="196">databases</text>
</svg>
```

```html figure=layers
<svg viewBox="0 0 300 228" role="img" aria-label="A small neural network drawn left to right. An input layer of three nodes, size, rooms and age, which come from the data. A hidden layer of four nodes, highlighted, whose values are not in the data. An output layer of one node, price, which is in the data during training. Every input node is joined to every hidden node, and every hidden node to the output node. An arrow under the network points forward, from input to output.">
  <style>.layers-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .layers-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .layers-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="layers-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="60" y="20" text-anchor="middle">in the data</text>
  <text class="fig-note" x="150" y="20" text-anchor="middle">not in data</text>
  <text class="fig-note" x="240" y="20" text-anchor="middle">in the data</text>
  <path class="layers-wire" d="M69.8 62 L140.2 48 M69.8 66 L140.2 80 M68.6 69.1 L141.4 112.9 M67.1 71.1 L142.9 146.9 M68.6 94.9 L141.4 51.1 M69.8 98 L140.2 84 M69.8 102 L140.2 116 M68.6 105.1 L141.4 148.9 M67.1 128.9 L142.9 53.1 M68.6 130.9 L141.4 87.1 M69.8 134 L140.2 120 M69.8 138 L140.2 152 M158.6 51.1 L231.4 94.9 M159.8 84 L230.2 98 M159.8 116 L230.2 102 M158.6 148.9 L231.4 105.1"/>
  <circle class="layers-node" cx="60" cy="64" r="10"/>
  <circle class="layers-node" cx="60" cy="100" r="10"/>
  <circle class="layers-node" cx="60" cy="136" r="10"/>
  <circle class="layers-hid" cx="150" cy="46" r="10"/>
  <circle class="layers-hid" cx="150" cy="82" r="10"/>
  <circle class="layers-hid" cx="150" cy="118" r="10"/>
  <circle class="layers-hid" cx="150" cy="154" r="10"/>
  <circle class="layers-node" cx="240" cy="100" r="10"/>
  <text class="fig-note" x="44" y="68" text-anchor="end">size</text>
  <text class="fig-note" x="44" y="104" text-anchor="end">rooms</text>
  <text class="fig-note" x="44" y="140" text-anchor="end">age</text>
  <text class="fig-note" x="256" y="104">price</text>
  <text class="fig-text" x="60" y="186" text-anchor="middle">input layer</text>
  <text class="fig-text" x="150" y="186" text-anchor="middle">hidden layer</text>
  <text class="fig-text" x="240" y="186" text-anchor="middle">output layer</text>
  <path class="fig-line" d="M60 202 H240" marker-end="url(#layers-arrow)"/>
  <text class="fig-note" x="150" y="220" text-anchor="middle">forward</text>
</svg>
```

```html figure=depth
<svg viewBox="0 0 300 216" role="img" aria-label="Three networks stacked, drawn to the same scale and starting at the same left edge. Each has an input layer of three nodes and one output node. The first has 1 hidden layer, 3 layers in all, and is shallow. The second has 2 hidden layers, 4 layers in all, and is deep. The third has 6 hidden layers, 8 layers in all, and is deep; it reaches almost across the figure. Hidden layers are highlighted.">
  <style>.depth-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .depth-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.2; } .depth-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.2; }</style>
  <text class="fig-text" x="8" y="16">1 hidden: shallow</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">3 layers</text>
  <path class="depth-wire" d="M28.5 30 L55.5 30 M28.2 31.6 L55.8 42.4 M27.6 32.8 L56.4 55.2 M28.2 42.4 L55.8 31.6 M28.5 44 L55.5 44 M28.2 45.6 L55.8 56.4 M27.6 55.2 L56.4 32.8 M28.2 56.4 L55.8 45.6 M28.5 58 L55.5 58 M64.2 31.6 L91.8 42.4 M64.5 44 L91.5 44 M64.2 56.4 L91.8 45.6"/>
  <circle class="depth-node" cx="24" cy="30" r="4.5"/>
  <circle class="depth-node" cx="24" cy="44" r="4.5"/>
  <circle class="depth-node" cx="24" cy="58" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="30" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="44" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="58" r="4.5"/>
  <circle class="depth-node" cx="96" cy="44" r="4.5"/>
  <text class="fig-text" x="8" y="88">2 hidden: deep</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">4 layers</text>
  <path class="depth-wire" d="M28.5 102 L55.5 102 M28.2 103.6 L55.8 114.4 M27.6 104.8 L56.4 127.2 M28.2 114.4 L55.8 103.6 M28.5 116 L55.5 116 M28.2 117.6 L55.8 128.4 M27.6 127.2 L56.4 104.8 M28.2 128.4 L55.8 117.6 M28.5 130 L55.5 130 M64.5 102 L91.5 102 M64.2 103.6 L91.8 114.4 M63.6 104.8 L92.4 127.2 M64.2 114.4 L91.8 103.6 M64.5 116 L91.5 116 M64.2 117.6 L91.8 128.4 M63.6 127.2 L92.4 104.8 M64.2 128.4 L91.8 117.6 M64.5 130 L91.5 130 M100.2 103.6 L127.8 114.4 M100.5 116 L127.5 116 M100.2 128.4 L127.8 117.6"/>
  <circle class="depth-node" cx="24" cy="102" r="4.5"/>
  <circle class="depth-node" cx="24" cy="116" r="4.5"/>
  <circle class="depth-node" cx="24" cy="130" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="102" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="116" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="130" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="102" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="116" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="130" r="4.5"/>
  <circle class="depth-node" cx="132" cy="116" r="4.5"/>
  <text class="fig-text" x="8" y="160">6 hidden: deep</text>
  <text class="fig-note" x="292" y="160" text-anchor="end">8 layers</text>
  <path class="depth-wire" d="M28.5 174 L55.5 174 M28.2 175.6 L55.8 186.4 M27.6 176.8 L56.4 199.2 M28.2 186.4 L55.8 175.6 M28.5 188 L55.5 188 M28.2 189.6 L55.8 200.4 M27.6 199.2 L56.4 176.8 M28.2 200.4 L55.8 189.6 M28.5 202 L55.5 202 M64.5 174 L91.5 174 M64.2 175.6 L91.8 186.4 M63.6 176.8 L92.4 199.2 M64.2 186.4 L91.8 175.6 M64.5 188 L91.5 188 M64.2 189.6 L91.8 200.4 M63.6 199.2 L92.4 176.8 M64.2 200.4 L91.8 189.6 M64.5 202 L91.5 202 M100.5 174 L127.5 174 M100.2 175.6 L127.8 186.4 M99.6 176.8 L128.4 199.2 M100.2 186.4 L127.8 175.6 M100.5 188 L127.5 188 M100.2 189.6 L127.8 200.4 M99.6 199.2 L128.4 176.8 M100.2 200.4 L127.8 189.6 M100.5 202 L127.5 202 M136.5 174 L163.5 174 M136.2 175.6 L163.8 186.4 M135.6 176.8 L164.4 199.2 M136.2 186.4 L163.8 175.6 M136.5 188 L163.5 188 M136.2 189.6 L163.8 200.4 M135.6 199.2 L164.4 176.8 M136.2 200.4 L163.8 189.6 M136.5 202 L163.5 202 M172.5 174 L199.5 174 M172.2 175.6 L199.8 186.4 M171.6 176.8 L200.4 199.2 M172.2 186.4 L199.8 175.6 M172.5 188 L199.5 188 M172.2 189.6 L199.8 200.4 M171.6 199.2 L200.4 176.8 M172.2 200.4 L199.8 189.6 M172.5 202 L199.5 202 M208.5 174 L235.5 174 M208.2 175.6 L235.8 186.4 M207.6 176.8 L236.4 199.2 M208.2 186.4 L235.8 175.6 M208.5 188 L235.5 188 M208.2 189.6 L235.8 200.4 M207.6 199.2 L236.4 176.8 M208.2 200.4 L235.8 189.6 M208.5 202 L235.5 202 M244.2 175.6 L271.8 186.4 M244.5 188 L271.5 188 M244.2 200.4 L271.8 189.6"/>
  <circle class="depth-node" cx="24" cy="174" r="4.5"/>
  <circle class="depth-node" cx="24" cy="188" r="4.5"/>
  <circle class="depth-node" cx="24" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="60" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="96" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="132" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="132" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="132" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="168" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="168" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="168" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="204" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="204" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="204" cy="202" r="4.5"/>
  <circle class="depth-hid" cx="240" cy="174" r="4.5"/>
  <circle class="depth-hid" cx="240" cy="188" r="4.5"/>
  <circle class="depth-hid" cx="240" cy="202" r="4.5"/>
  <circle class="depth-node" cx="276" cy="188" r="4.5"/>
</svg>
```

```html figure=features
<svg viewBox="0 0 300 108" role="img" aria-label="Four small panels left to right, joined by arrows. Input: a grid of pixels. Layer 1: short edges at different angles. Layer 2: parts built from edges, an eye, a nose and a mouth. A later layer: a whole face, highlighted.">
  <style>.features-px { fill: var(--fg); } .features-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linecap: round; } .features-face { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-linecap: round; } .features-dot { fill: var(--accent); }</style>
  <defs><marker id="features-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="38" y="16" text-anchor="middle">input</text>
  <text class="fig-note" x="38" y="100" text-anchor="middle">pixels</text>
  <rect class="fig-box" x="82.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="112" y="16" text-anchor="middle">layer 1</text>
  <text class="fig-note" x="112" y="100" text-anchor="middle">edges</text>
  <rect class="fig-box" x="156.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="186" y="16" text-anchor="middle">layer 2</text>
  <text class="fig-note" x="186" y="100" text-anchor="middle">parts</text>
  <rect class="fig-box fig-focus" x="230.5" y="24.5" width="60" height="60" rx="4"/>
  <text class="fig-text" x="260" y="16" text-anchor="middle">later layer</text>
  <text class="fig-note" x="260" y="100" text-anchor="middle">faces</text>
  <path class="fig-line" d="M71 54.5 H80" marker-end="url(#features-arrow)"/>
  <path class="fig-line" d="M145 54.5 H154" marker-end="url(#features-arrow)"/>
  <path class="fig-line" d="M219 54.5 H228" marker-end="url(#features-arrow)"/>
  <rect class="features-px" x="14" y="30" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="22" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="30" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="38" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="46" y="30" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="54" y="30" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="14" y="38" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="30" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="38" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="46" y="38" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="54" y="38" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="46" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="46" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="30" y="46" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="38" y="46" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="46" y="46" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="54" y="46" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="54" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="54" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="30" y="54" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="38" y="54" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="46" y="54" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="54" y="54" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="62" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="22" y="62" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="30" y="62" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="38" y="62" width="7" height="7" fill-opacity="0.75"/>
  <rect class="features-px" x="46" y="62" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="54" y="62" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="14" y="70" width="7" height="7" fill-opacity="0.08"/>
  <rect class="features-px" x="22" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="30" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="38" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="46" y="70" width="7" height="7" fill-opacity="0.3"/>
  <rect class="features-px" x="54" y="70" width="7" height="7" fill-opacity="0.08"/>
  <path class="features-ink" d="M91 40 L103 40 M112 46 L112 34 M122.8 44.2 L131.2 35.8 M101.2 72.2 L92.8 63.8 M106.8 71 L117.2 65 M132.2 71 L121.8 65"/>
  <path class="features-ink" d="M164 42 Q172 34 180 42 Q172 50 164 42 Z"/>
  <circle class="features-px" cx="172" cy="42" r="2"/>
  <path class="features-ink" d="M200 34 L196 50 L203 50"/>
  <path class="features-ink" d="M174 66 Q186 76 198 66"/>
  <ellipse class="features-face" cx="260" cy="55" rx="19" ry="25"/>
  <path class="features-face" d="M248 47 Q253 43 258 47 Q253 51 248 47 Z M262 47 Q267 43 272 47 Q267 51 262 47 Z"/>
  <path class="features-face" d="M261 51 L258 60 L263 60"/>
  <path class="features-face" d="M252 67 Q260 73 268 67"/>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 284" role="img" aria-label="A chain of boxes from top to bottom, joined by arrows: input x, hidden h1, hidden h2, dots for the layers in between, hidden hn, output y-hat. Beside each box is what it computes: h1 = f1(x), h2 = f2(h1), hn = fn(hn-1), y-hat = fn+1(hn). At the bottom, highlighted: h2 = f2(f1(x)).">
  <style>.chain-sum { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .chain-dot { fill: var(--muted); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-x" x="20.5" y="9.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="26" text-anchor="middle">input x</text>
  <rect class="fig-box" id="chain-h1" x="20.5" y="53.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="70" text-anchor="middle">hidden h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="70">h<tspan dy="3">1</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">1</tspan><tspan dy="-3">(x)</tspan></text>
  <rect class="fig-box" id="chain-h2" x="20.5" y="97.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="114" text-anchor="middle">hidden h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="114">h<tspan dy="3">2</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">2</tspan><tspan dy="-3">(h</tspan><tspan dy="3">1</tspan><tspan dy="-3">)</tspan></text>
  <rect class="fig-box" id="chain-hn" x="20.5" y="169.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="186" text-anchor="middle">hidden h<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="124" y="186">h<tspan dy="3">n</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">n</tspan><tspan dy="-3">(h</tspan><tspan dy="3">n-1</tspan><tspan dy="-3">)</tspan></text>
  <rect class="fig-box" id="chain-y" x="20.5" y="213.5" width="80" height="26" rx="4"/>
  <text class="fig-note" x="60" y="230" text-anchor="middle">output ŷ</text>
  <text class="fig-text" x="124" y="230">ŷ = f<tspan dy="3">n+1</tspan><tspan dy="-3">(h</tspan><tspan dy="3">n</tspan><tspan dy="-3">)</tspan></text>
  <path class="fig-line" d="M60 35.5 V53.5" marker-end="url(#chain-arrow)" data-to="chain-h1"/>
  <path class="fig-line" d="M60 79.5 V97.5" marker-end="url(#chain-arrow)" data-to="chain-h2"/>
  <path class="fig-line" d="M60 123.5 V136"/>
  <circle class="chain-dot" cx="60" cy="141" r="1.5"/>
  <circle class="chain-dot" cx="60" cy="146" r="1.5"/>
  <circle class="chain-dot" cx="60" cy="151" r="1.5"/>
  <path class="fig-line" d="M60 156 V169.5" marker-end="url(#chain-arrow)" data-to="chain-hn"/>
  <path class="fig-line" d="M60 195.5 V213.5" marker-end="url(#chain-arrow)" data-to="chain-y"/>
  <rect class="chain-sum" x="96.5" y="252.5" width="164" height="24" rx="4"/>
  <text class="fig-text" x="178" y="269" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"> = f</tspan><tspan dy="3">2</tspan><tspan dy="-3">(f</tspan><tspan dy="3">1</tspan><tspan dy="-3">(x))</tspan></text>
</svg>
```
