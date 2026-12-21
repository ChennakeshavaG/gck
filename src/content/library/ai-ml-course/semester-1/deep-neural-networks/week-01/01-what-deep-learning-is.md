---
title: "[Draft] What deep learning is: layers, depth and where it sits"
date: 2026-10-25
description: "Deep learning is machine learning done with neural networks that have more than one hidden layer. Each layer computes new features from the layer before, so the whole network is a chain of functions from the input to the answer."
---

Machine learning builds a program from examples instead of writing its rules by hand ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). Deep learning is the part of machine learning in which that program is a neural network with many layers. Most current systems that recognise images or speech, translate text or answer questions in a chat are built this way. The word "deep" refers to one thing about these networks: how many layers they have.

## Where deep learning sits

```figure
fields
Each field holds the next: artificial intelligence, machine learning, neural networks, deep learning. Data science, the dashed box, overlaps the inner three and reaches outside AI.
```

Artificial intelligence (AI) is the widest field: making computers do tasks that need intelligence when people do them. Some of AI learns nothing from data, such as a program that finds the shortest route on a map by searching. Machine learning is the part of AI that learns from data. **Artificial neural networks**, called neural networks for short, are one family of machine learning models, built from many small connected units. Deep learning is the part of neural networks that uses many layers of those units.

Everything inside a box is also inside the boxes around it. So deep learning uses most of what the Machine Learning subject teaches: training, the loss ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), gradient descent ([Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)) and overfitting ([Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)) all carry over, and what is new is the network itself.

Data science is a separate field that overlaps these. It uses parts of AI, machine learning, neural networks and deep learning, and it also takes in maths, statistics, probability, programming, data structures, databases and optimisation. Neither field holds the other: data science has much that is not machine learning, such as a sales report, and machine learning has much that data science does not use.

## Three definitions

| Field | What it does | Example |
| --- | --- | --- |
| AI | Makes machines do tasks that need human intelligence | a robot that cleans a room |
| Machine learning | Learns to do a task from experience, that is, from data | a spam filter learned from labelled emails |
| Deep learning | Learns with neural networks of many layers, to recognise patterns | finding a face in a photo |

Each row is one way of doing the row above it. "Recognise patterns" is the part that sets deep learning apart: the network finds for itself which combinations of the raw input matter, such as which pixels together make an eye (why that is needed for images, sound and text is in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

A longer definition gives more detail: **deep learning** is machine learning with artificial neural networks in which several layers of processing extract progressively higher-level features from the data. A feature is one column of the data, one thing recorded about every case ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). Other common definitions add that the networks were inspired by the neurons of the brain, and that deep learning learns by example, as all machine learning does.

## A network is built in layers

An artificial neural network is built from simple units called **nodes** (also called neurons), arranged in **layers**. Each node holds one number. The nodes of a layer read the numbers of the layer before, compute their own numbers from them, and pass those on. A small network that predicts the price of a house from its size, number of rooms and age looks like this:

```figure
layers
A network with three layers. Every node of one layer is joined to every node of the next. The data gives the values of the input layer and, in training, of the output layer, but never of the hidden layer.
```

A line between two nodes is a **connection**: the node on the right uses the value of the node on the left. A connection is drawn without an arrowhead, because information always moves from left to right, as the arrow under the network shows.

The **input layer** holds the input, one node per feature: here size, rooms and age. It computes nothing and only passes the values on. The **output layer** gives the answer, written $\hat{y}$ ("y hat"), here the predicted price. A **hidden layer** is any layer between the two.

A layer is called hidden because its values never appear in the data. A data set for supervised learning holds the inputs and the right outputs ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)), so both ends of the network can be checked against it. The values in between are worked out by the network, and nothing in the data says what they should be. The values a hidden layer holds for one input are a new description of that input, called a **representation**. With four hidden nodes, each house becomes four numbers, a point in a space with four axes ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). That space is called the **latent space**: "latent" means hidden.

Each connection carries a **weight**, a number learned in training, as a linear model has a weight for each feature ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). A node multiplies each value of the layer before by the weight of its connection, adds the results and a number of its own, and usually bends the sum with a function called the activation function (the section "A layer of neurons is a set of linear equations" in [Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) works through one node in detail.

When every node of a layer is joined to every node of the next, as here, the layers are **fully connected**. No connection runs from the input layer straight to the output layer: everything passes through the hidden layer.

## What makes a network deep

```figure
depth
The same input and output with 1, 2 and 6 hidden layers, drawn to one scale. Each hidden layer adds a column, so the path from input to output gets longer.
```

A network is **deep** when it has more than one hidden layer. The smallest network with a hidden layer has three layers (input, one hidden, output) and is called shallow. With a second hidden layer it becomes a **deep neural network**, and there is no upper limit: each further hidden layer makes it deeper.

The **depth** of a network is the number of layers that model the data, which are the layers that compute something: the hidden layers and the output layer. The input layer only holds the data, so it is usually left out of the count. A definition that says a deep network has "three or more layers" matches the rule above when the input layer is not counted. Counting every layer, a shallow network has three and a deep one four or more.

Networks in use are much deeper than these. ResNet-50, a network published in 2015 that recognises what is in an image, has 50 layers with weights: 49 convolution layers (a kind of layer built for images, introduced in [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/)) and one fully connected output layer. The same family goes up to 152 layers. More layers let a network build more complex features, and they also make it harder to train (one reason, the vanishing gradient, is in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

## What each layer learns

```figure
features
In a network trained on photos of faces, the first hidden layer responds to short edges, the next to parts built from edges, and a later one to whole faces.
```

This is what "progressively higher-level features" means. In the Machine Learning subject a feature is a column of the data, and a person can build a new one from others, such as BMI from weight and height; that is called feature construction ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)). Each hidden node does the same: it computes a new feature from the values of the layer before. The difference is that nobody writes its formula. Training chooses the weights, and so it chooses which features the hidden layers compute.

Each layer builds on the one before. In the figure the first hidden layer finds short edges among the pixels, the next combines edges into parts such as an eye or a mouth, and a later one combines parts into a face. This is what is seen in image networks, mostly convolutional networks (the kind built for images), when their layers are examined after training: nobody told the network to look for edges, and it found them because they help it give the right answer. Other networks, such as the house price network above, also build features layer on layer, but their hidden features are harder to name.

So a deep network learns a series of representations of its input, each more useful for the task than the one before. Nothing is added to the input on the way: each layer keeps what helps with the task, drops the rest, and passes it on in a form the next layer can use.

## Why it is called feedforward

The networks drawn so far are **feedforward networks**: information moves in one direction only, from the input through each hidden layer to the output, and never back to an earlier layer. Each layer reads only the layer just before it. A deep network of this kind is called a deep feedforward network, or a multi-layer perceptron (MLP). The perceptron, a single node with a yes or no output, comes early in this subject.

Because each layer reads only the one before, its values are a function of that layer's values. Write $x$ for the input values, $h_1$ for the values of the first hidden layer, $h_2$ for the second, and so on up to $h_n$ for the last of $n$ hidden layers. The figure shows each layer as a function of the one before, and at the bottom $h_2$ written in terms of $x$ alone.

```figure
chain
Each layer is a function of the layer before. Put each function inside the next and the whole network is one function of the input.
```

Putting every layer's function inside the next gives the whole network as one function:

$$
\hat{y} = f_{n+1}(f_n(\cdots f_2(f_1(x))\cdots))
$$

Here $f_1$ is what the first hidden layer computes from the input, $f_k$ is what layer $k$ computes from the layer before it, and $f_{n+1}$ is what the output layer computes from the last hidden layer. The input $x$ and each $h_k$ are lists of numbers (vectors), one number per node. Each layer has its own weights, so each has its own function, and that is why the functions are numbered.

The chain holds $n + 1$ functions, one per layer that computes, and that number is the depth of the network. A shorter notation writes one letter for all of them, as in $h_2 = f(f(x))$. This is a loose shorthand: read literally, it applies one function twice with the same weights, while each layer has its own function.

This is the shape of a pipeline of stages in Java, where each stage reads only the output of the stage before:

```java
Function<double[], double[]> network = layer1.andThen(layer2).andThen(output);
double[] yHat = network.apply(x);  // output.apply(layer2.apply(layer1.apply(x)))
```

The difference is where the stages come from. In code a person writes each stage. In a network the form of each stage is fixed, and training sets its weights.

Feedforward describes how the network computes an answer, which is called the **forward pass**. Training also sends information the other way: the error is measured at the output and passed back through the layers to correct the weights. That method is called backpropagation ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)). A network trained this way is still feedforward, because when it computes an answer nothing flows back.

Some deep networks add shortcuts that skip over a few layers, so that a layer reads the one before it and also one further back. ResNet, short for residual network, is named after these shortcuts. Such a network is still feedforward, because the shortcuts point forward too. Networks that do feed values back, to read a sentence one word at a time, are recurrent networks, part of [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).

## What to remember

- AI holds machine learning, which holds neural networks, which hold deep learning. Data science overlaps them and reaches outside AI.
- A neural network has an input layer, one or more hidden layers and an output layer. The data gives values for the input layer and, in training, the output layer, but never for a hidden layer, which is why it is called hidden.
- The values of a hidden layer for one input are a representation of that input, a point in the latent space.
- A network with more than one hidden layer is deep. Its depth counts the layers that compute: the hidden layers and the output layer.
- Each layer computes new features from the layer before, so higher layers hold higher-level features: edges, then parts, then faces.
- In a feedforward network information moves one way, and the whole network is a chain of functions, $\hat{y} = f_{n+1}(f_n(\cdots f_1(x)\cdots))$.

## Test yourself

1. A network has an input layer, four hidden layers and an output layer. Say how many layers it has when every layer is counted, what its depth is, and whether it is deep.
2. Place each of these in the figure of nested fields: a chess program that searches moves by fixed rules, a linear regression that predicts house prices, a network with one hidden layer, ResNet-50, and a dashboard of monthly sales.
3. A network has two hidden layers of one node each, with $f_1(x) = 2x + 1$, $f_2(h) = 3h$ and $f_3(h) = h - 4$. Work out $h_1$, $h_2$ and $\hat{y}$ for $x = 2$. Then write $\hat{y}$ as one function of $x$.
4. "A feedforward network cannot learn from its errors, because nothing in it goes backwards." Say what is wrong with this sentence.
5. Draw from memory a fully connected network with 2 inputs, two hidden layers of 3 nodes each and 1 output. Mark the hidden layers, and count the connections.
6. In linear regression, which numbers does training change, and what does it change them to achieve? Name the numbers that play the same part in a neural network.

> **Answers.**
>
> 1. Six layers in all. Its depth is 5: four hidden layers and the output layer. It is deep, because it has more than one hidden layer.
> 2. The chess program is AI outside machine learning, since it learns nothing from data. The linear regression is machine learning outside neural networks. The network with one hidden layer is a neural network outside deep learning: it is shallow. ResNet-50 is deep learning. The sales dashboard is data science outside AI.
> 3. $h_1 = 5$, $h_2 = 15$ and $\hat{y} = 11$. As one function, $\hat{y} = 3(2x + 1) - 4 = 6x - 1$, and $6 \times 2 - 1 = 11$ checks it. Three straight-line functions in a chain give one straight line, so a network built only from them could fit nothing but straight lines. Real layers add a bend for that reason ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).
> 4. Feedforward describes how an answer is computed, from the input forward to the output. Learning is a separate step: the error is measured at the output and passed back through the layers to correct the weights (backpropagation). Both are true of the same network.
> 5. Four columns of nodes: 2, 3, 3 and 1, with the two middle columns hidden. Connections: $2 \times 3 + 3 \times 3 + 3 \times 1 = 18$.
> 6. Training changes the parameters, the intercept $\theta_0$ and the weights $\theta_1, \theta_2, \dots$, to make the cost $J$ as small as it can ([Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). In a neural network the same part is played by the weights on the connections and the number each node adds.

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
