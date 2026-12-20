---
title: "[Draft] A tour of the networks this course covers"
date: 2026-10-25
description: "Each family of deep network is built for one shape of data: feedforward networks for rows of a table, convolutional networks for images, and recurrent networks, LSTMs and transformers for sequences. Each later family fixes a problem of the one before, which is the order the course follows."
---

A feedforward network ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)) reads a fixed list of numbers, one per input node, as separate columns. Much data has more shape than that. In an image, neighbouring pixels belong together. In a sentence, the order of the words carries the meaning, and the length changes from one sentence to the next. Each family of network in this course was built for one of these shapes, and each later family fixes a problem of the one before.

## The course in one picture

```figure
plan
The 16 sessions of the course in order. Sessions 6 to 13, highlighted, are the network families described below. The mid-semester exam covers sessions 1 to 8.
```

The first five sessions build the network of [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) from its smallest part: the artificial neuron, modelled loosely on a neuron of the brain; the perceptron, a single neuron that answers yes or no; networks with no hidden layer for regression and classification ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)); then layers stacked into a deep feedforward network. Sessions 6 to 13 are the families built for images and sequences, sessions 14 and 15 are about training any deep network well, and session 16 is a review.

Which family to use depends mostly on the shape of the input:

| Data | Example | Network |
| --- | --- | --- |
| A row of a table | the size, rooms and age of a house | feedforward network |
| An image | a photo | convolutional network (CNN), vision transformer |
| A sequence | a sentence, a share's daily prices | recurrent network (RNN), LSTM, transformer |

## CNNs: looking at an image a patch at a time

A colour photo of 224 by 224 pixels is 150,528 numbers ([Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/) counts them). Joined fully to a hidden layer of 1,000 nodes, that is about 150 million weights in the first layer alone, and the network has no idea which pixels are next to each other. A **convolutional neural network (CNN)** looks at a small patch at a time, with the same few weights everywhere.

```figure
cnn
A 3 by 3 kernel slides over an 8 by 8 image one pixel at a time and gives a 6 by 6 feature map. Pooling then shrinks the map to 3 by 3. A real image is 224 by 224 or larger.
```

The **kernel**, also called a **filter**, is a small grid of weights, here 3 by 3. Placed on the image, it multiplies each of its 9 weights by the pixel under it and adds the 9 products into one number. Then it moves one pixel along and does the same, row by row, until it has visited every position. The numbers it produces form a smaller grid, the feature map. This sliding and summing is **convolution**.

The kernel's weights are learned in training. A kernel whose weights match a vertical edge gives a large number wherever the patch under it holds one, so its feature map shows where the edges are. A convolution layer has many kernels, each learning a different feature, such as the edges and parts of the faces in [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/). Because one kernel is used at every position, its 9 weights find its feature anywhere in the image.

The idea is sometimes drawn as a few large tiles, say 16 in a 4 by 4 grid, each visited once. A real kernel is small and visits every position, moving by a fixed step called the stride. With a stride of 1, as in the figure, neighbouring positions overlap; a stride of 2 skips every other position and gives a smaller map.

```figure
pool
Pooling a 4 by 4 feature map in blocks of 2 by 2. Max pooling keeps the largest number of each block; average pooling keeps the mean.
```

**Pooling** shrinks a feature map. It cuts the map into blocks, usually 2 by 2, and replaces each block with one number: the largest (max pooling) or the mean (**average pooling**). A large number means the kernel found its feature there, so max pooling keeps the strongest signal of each block and drops its exact position. The map keeps a quarter of its numbers and most of what they said.

A CNN alternates the two, convolution then pooling, several times, and one or two fully connected layers at the end (every node joined to every node of the layer before, as in [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)) turn the last small grid into the answer. Each round makes the grid smaller and its features higher level, so the information is squeezed into less space: a few numbers near the end can say "there is a face here", where the input needed thousands of pixels.

## RNNs: reading a sequence in order

To predict the word after "I love to read", a network needs the words so far, in order, and the next sentence may be three words long or thirty.

```figure
rnn
An RNN reading "I love to read", drawn as one box per step. Each step passes its state to the next, and the last state is used to predict the next word.
```

A **recurrent neural network (RNN)** reads a sequence one item at a time and keeps a **state**, a list of numbers that sums up what it has read so far. At each step it combines the state with the next item to make a new state:

$$
h_t = f(h_{t-1}, x_t)
$$

Here $x_t$ is the item at step $t$, such as a word written as a list of numbers, $h_{t-1}$ is the state before that step, and $h_t$ is the state after it.

The four boxes are one cell drawn once per step, which is called unrolling. The same $f$, with the same weights, is used at every step, so one network reads a sequence of any length. In the chain of functions of [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) each layer had its own function; here one function is applied again and again:

$$
h_3 = f(f(f(h_0, x_1), x_2), x_3)
$$

where $h_0$ is a starting state, usually all zeros. In Java it is a loop that updates one variable:

```java
double[] state = new double[size];        // h0, all zeros
for (double[] word : sentence) {
    state = cell.apply(state, word);       // h_t = f(h_{t-1}, x_t)
}
double[] next = predict(state);           // scores for the next word
```

To predict tomorrow's closing price of a share, an RNN reads the closing prices of, say, the last 30 days, one per step: a time series ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)).

```figure
prices
Thirty closing prices, one a day. To predict day 31 the network may need what happened on day 1, thirty steps back.
```

A **long-term dependency** is an answer that depends on an item far back in the sequence: 30, 40 or 100 days back. What the RNN knows about day 1 has to survive 29 more updates of its state, and each update rewrites the whole state, so in practice a plain RNN uses the last few steps well and loses older ones. In training, the cause is the **vanishing gradient**: the correction for an early step is passed back through every later step and shrinks each time, until it changes nothing ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) explains it).

## LSTMs: adding a memory cell

An **LSTM**, short for long short-term memory, is an RNN that carries a second list of numbers from step to step, the **memory cell**, which changes only through three gates.

```figure
lstm
One step of an LSTM. The memory runs across the top. The forget gate and the input gate change it, and the output gate reads it to make the new state.
```

- The **forget gate** decides which part of the memory to drop, because it is no longer needed.
- The **input gate** decides which part of the new input to add to the memory.
- The **output gate** decides which part of the memory to pass on as the new state, the output of this step.

Each gate is a small layer with its own learned weights. It reads the current input and the previous state, and gives a number between 0 (block) and 1 (let through) for every number in the memory. The memory changes only by these controlled edits, and is not rewritten in full as an RNN's state is, so it can carry something from step 1 to step 100, and the correction in training shrinks less on its way back. An LSTM reduces the long-term dependency problem and the vanishing gradient, without removing them. Session 10 also covers the **GRU** (gated recurrent unit), a simpler gated cell with two gates and no separate memory.

This raises two questions: how big the memory cell is, and whether it grows as it takes in more of the sequence.

```figure
cellsize
The memory of an LSTM at three moments. The length stays the same; only the numbers change.
```

The memory cell is a vector, a list of numbers, whose length is a **hyperparameter**: a setting chosen before training and not learned ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). A few hundred numbers is common. As the LSTM reads, the forget gate clears room and the input gate overwrites numbers with new information. The text read grows and the memory does not, so the cell keeps what matters and drops the rest. In Java terms it is a `double[256]` rewritten in place, never an `ArrayList` that grows.

The same holds across the layers of any network, a different direction from the time steps above: in a network of two hidden layers, $h_2 = f_2(f_1(x))$, the second layer holds what it needs of the input without holding the input itself, much as a final-year student builds on earlier years without resitting their exams.

## Attention and transformers

Two problems remain with an LSTM. Its one memory of fixed size still has to hold everything about a long sequence, so old details get squeezed out. And it is slow: step $t$ needs $h_{t-1}$, so a sentence of 100 words takes 100 steps one after another, while a GPU, built to do thousands of calculations at once, mostly waits.

**Attention** lets each position of a sequence look straight at the other positions, instead of receiving them through a chain of states. In a decoder such as GPT, a position looks only at the earlier ones.

```figure
attention
To predict the next word, an RNN reaches the first word only through every step in between. With attention, the prediction looks at every earlier word directly, and all four links are computed at the same time.
```

For each position, attention scores the positions it can see for how relevant they are and takes a weighted mix of them (how the scores are computed is session 11), so a word 100 places back is as easy to use as the one just before. All positions are computed in parallel, which makes training on huge amounts of text practical. The figure draws only the links into the last box; in a real network every word has such links.

A **transformer** is a network built from attention layers, with small feedforward layers between them, and no recurrence. It was introduced in 2017 in the paper "Attention Is All You Need". It has two halves: an **encoder**, which reads the input and turns each word into a representation, and a **decoder**, which produces the output one word at a time. Translation uses both. **BERT** (2018) uses only the encoder; the GPT models behind ChatGPT use only the decoder. A **vision transformer** cuts an image into a grid of patches, often 16 by 16 pixels each, and treats each patch as a word, so the picture of large tiles fits it better than it fits a CNN.

Transformers are the strongest models for language today, and very large: BERT's base version has about 110 million weights, GPT-3 has 175 billion. Training one from scratch takes a great deal of data, time and computing power, so it is usually avoided:

- A pre-trained model is one already trained on a very large general collection of data, as BERT was on books and Wikipedia.
- Transfer learning reuses a pre-trained model for a new task in place of training from scratch ([Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/) teaches it in full). A related idea, domain adaptation, adjusts a model trained on one kind of data, such as news, to another, such as medical notes.
- Fine-tuning is the training step of transfer learning: train the pre-trained model a little more on a small data set for the new task.

A large transformer also needs much computing power to run, so much current research is on making it smaller and faster for the same results; no design has replaced it so far.

ChatGPT is a large language model (LLM), a transformer decoder with many layers, trained on a very large amount of text and then fine-tuned to hold a conversation. A transformer is a deep neural network, so ChatGPT is a system built with deep learning; deep learning is the field and the method.

## Training any deep network well

Sessions 14 and 15 apply to every family above. **Optimisation**, session 14, is about training faster and more reliably: its goal, what makes it hard for a deep network, a review of gradient descent ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)) in its stochastic and minibatch forms, and variants that adjust the step as training goes, named here only: momentum, AdaGrad, RMSProp, AdaDelta and Adam. How well a deep model trains also depends on the choice of activation functions and of hyperparameters, such as the learning rate.

**Regularisation**, session 15, reduces overfitting, where a model fits its training data so closely that it does badly on new data; underfitting is the opposite, a model too simple to fit even the training data ([Fitting too little and too much](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). One method is the penalty on large weights of ridge regression ([Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)), called weight decay in a network; others exist only for networks, such as dropout, which during training switches off a random set of nodes at each step so the network cannot lean on any one of them.

## Where these networks are used

```figure
timeline
Milestones of neural networks. Filled dots are ideas this course teaches. The early ideas are decades apart; after 2010 results come every year or two.
```

The ideas are old, as the timeline shows. The XOR problem showed that a single perceptron cannot learn even some very simple patterns (session 2), and interest faded. Backpropagation, the method that trains a network of many layers, came into wide use in the 1980s. Progress sped up after AlexNet, a deep CNN trained on GPUs, won the ImageNet challenge, the main contest in image recognition, by a wide margin in 2012. Why it took until then is in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

| Application | Input | Output | Network |
| --- | --- | --- | --- |
| Real estate | house features | price | feedforward |
| Photo tagging | image | text | CNN |
| Object detection | image | boxes around objects | CNN |
| Speech recognition | audio | transcript | RNN |
| Translation | English text | French text | RNN |
| Self-driving car | camera images, radar, other sensors | where other cars, objects and signals are | hybrid, several kinds combined |

Most translation and speech recognition systems built today use transformers in place of RNNs. In 2016 a speech recogniser matched professional human transcribers, Google Translate moved to a neural network, and AlphaGo beat a world champion at Go; AlphaZero then taught itself chess, shogi and Go. ChatGPT followed in 2022.

Other tasks of the kind: predicting tomorrow's weather from satellite images and past weather, answering a question written in free text, outlining every person in a photo, recommending products a user would not find by browsing. Their input is unstructured data, which does not fit a table with fixed columns ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). The link from input to answer, such as from pixels to "cat", is too complicated to write as rules. And the patterns change over time, so the program has to keep learning.

## What to remember

- Each family of network suits one shape of data: feedforward networks rows of a table, CNNs images, RNNs, LSTMs and transformers sequences.
- A CNN slides a small kernel of learned weights over every position of an image to make a feature map, and pooling shrinks the map by keeping the largest number (or the mean) of each block. Convolution and pooling layers alternate.
- An RNN reads a sequence one item at a time with one cell, $h_t = f(h_{t-1}, x_t)$. It struggles with long-term dependencies, and in training with the vanishing gradient.
- An LSTM adds a memory cell of fixed length, changed only through the forget, input and output gates. The cell never grows; its contents change.
- Attention lets each position look directly at the other positions (in a decoder such as GPT, only at the earlier ones), so long-range links are easy and all positions are computed in parallel. A transformer is built from attention layers; BERT uses its encoder and GPT its decoder.
- Transformers are very large, so they are usually pre-trained once and then fine-tuned for a new task (transfer learning).

## Test yourself

1. Pick a network family for each, and say why: (a) predicting whether a loan will be repaid from 20 columns of an application form; (b) finding tumours in X-ray images; (c) suggesting the next word as someone types; (d) forecasting tomorrow's electricity demand from hourly readings of the past month.
2. Pool this 4 by 4 feature map in blocks of 2 by 2, first with max pooling and then with average pooling. Its rows are 2 0 1 1, 4 6 3 1, 0 0 5 9, 2 2 7 3.
3. A 3 by 3 kernel moves over an 8 by 8 image. How many positions does it visit with a stride of 1, and how big is the feature map? What changes with a stride of 2?
4. "An LSTM's memory cell must grow as the sequence gets longer, or it would run out of room." Say what is wrong with this sentence.
5. Give two reasons a transformer handles long text better than an LSTM. Then say why most people fine-tune a pre-trained transformer and do not train one from scratch.
6. Draw an RNN unrolled over the words "the cat sat". As it reads the three words, what is used again at every step, and what is new at each step? Then compare it with a feedforward network of depth 3 (two hidden layers and the output layer), $\hat{y} = f_3(f_2(f_1(x)))$, from [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/): what is the same, and what is different?

> **Answers.**
>
> 1. (a) A feedforward network: the input is one row of a table. (b) A CNN, or a vision transformer: the input is an image. (c) An RNN, an LSTM or a transformer: the input is a sequence of words and its order matters; a transformer is the usual choice today. (d) An LSTM or a transformer: hourly readings of a month are a time series about 720 steps long, too long a dependency for a plain RNN.
> 2. The blocks are 2 0 4 6, 1 1 3 1, 0 0 2 2 and 5 9 7 3. Max pooling gives the rows 6 3 and 2 9. Average pooling gives the rows 3 1.5 and 1 6.
> 3. With a stride of 1 the kernel can start at columns 1 to 6 and rows 1 to 6, so it visits $6 \times 6 = 36$ positions and the feature map is 6 by 6. With a stride of 2 it starts at columns 1, 3 and 5 (column 7 would run past the edge) and the same rows, so 9 positions and a 3 by 3 map.
> 4. The cell's length is a hyperparameter, fixed before training, so it never grows. The forget gate clears room and the input gate overwrites numbers, so the cell keeps only what matters.
> 5. Attention reaches every earlier word in one step, so nothing has to survive a long chain of updates, where an LSTM squeezes everything into one memory of fixed size. And no position waits for the one before, so all are computed in parallel. A transformer has hundreds of millions of weights or more, so training one from scratch needs a huge data set and much computing power; fine-tuning a pre-trained one needs a small data set and a short run.
> 6. Three boxes in a row, one per word, each word entering its box from below and the state passing from box to box. The function $f$ and its weights are used again at every step. What is new at each step is the word $x_t$ and the state $h_t$ it produces. Both are a chain of functions, each step reading the result of the one before. In the feedforward network each layer has its own function and weights, and the input enters once, at the start. In the RNN one function with one set of weights is used at every step, and a new input enters at each step, which is why it can read a sequence of any length.

## Figures

```html figure=plan
<svg viewBox="0 0 300 370" role="img" aria-label="The sessions of the course from top to bottom: 1 introduction; 2 the artificial neuron and the perceptron; 3 and 4 linear networks; 5 deep feedforward networks; 6 CNNs; 7 and 8 deep CNNs and transfer learning; then a dashed line, the mid-semester exam; 9 RNNs; 10 LSTMs and deep RNNs; 11 attention; 12 transformers; 13 vision transformers; 14 optimisation; 15 regularisation; 16 review. Sessions 6 to 13, the network families, are highlighted.">
  <style>.plan-on { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .plan-mid { stroke-dasharray: 5 3; }</style>
  <rect class="fig-box" x="44.5" y="8.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="22" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="22">introduction</text>
  <rect class="fig-box" x="44.5" y="32.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="46" text-anchor="end">2</text>
  <text class="fig-note" x="54" y="46">neuron, perceptron</text>
  <rect class="fig-box" x="44.5" y="56.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="70" text-anchor="end">3, 4</text>
  <text class="fig-note" x="54" y="70">linear networks</text>
  <rect class="fig-box" x="44.5" y="80.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="94" text-anchor="end">5</text>
  <text class="fig-note" x="54" y="94">deep feedforward</text>
  <rect class="plan-box plan-on" x="44.5" y="104.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="118" text-anchor="end">6</text>
  <text class="fig-note" x="54" y="118">CNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="128.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="142" text-anchor="end">7, 8</text>
  <text class="fig-note" x="54" y="142">deep CNNs, transfer learning</text>
  <text class="fig-text" x="54" y="166">mid-sem exam</text>
  <path class="fig-line plan-mid" d="M144 162.5 H284"/>
  <rect class="plan-box plan-on" x="44.5" y="174.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="188" text-anchor="end">9</text>
  <text class="fig-note" x="54" y="188">RNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="198.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="212" text-anchor="end">10</text>
  <text class="fig-note" x="54" y="212">LSTMs, deep RNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="222.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="236" text-anchor="end">11</text>
  <text class="fig-note" x="54" y="236">attention</text>
  <rect class="plan-box plan-on" x="44.5" y="246.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="260" text-anchor="end">12</text>
  <text class="fig-note" x="54" y="260">transformers</text>
  <rect class="plan-box plan-on" x="44.5" y="270.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="284" text-anchor="end">13</text>
  <text class="fig-note" x="54" y="284">vision transformers</text>
  <rect class="fig-box" x="44.5" y="294.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="308" text-anchor="end">14</text>
  <text class="fig-note" x="54" y="308">optimisation</text>
  <rect class="fig-box" x="44.5" y="318.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="332" text-anchor="end">15</text>
  <text class="fig-note" x="54" y="332">regularisation</text>
  <rect class="fig-box" x="44.5" y="342.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="356" text-anchor="end">16</text>
  <text class="fig-note" x="54" y="356">review of sessions 1 to 15</text>
</svg>
```

```html figure=cnn
<svg viewBox="0 0 300 146" role="img" aria-label="An image of 8 by 8 pixels with a 3 by 3 kernel highlighted at its top left corner and a dashed outline one pixel to the right, where it moves next. The kernel slides to every position, giving a feature map of 6 by 6 numbers; its top left number, highlighted, comes from the kernel position shown. Pooling then shrinks the 6 by 6 feature map to 3 by 3.">
  <style>.cnn-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 1; } .cnn-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .cnn-next { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 3 2; }</style>
  <defs><marker id="cnn-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <g data-count="64"><rect class="cnn-cell" data-item x="8.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="28.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="8.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="18.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="28.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="38.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="48.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="58.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="68.5" y="98.5" width="10" height="10"/><rect class="cnn-cell" data-item x="78.5" y="98.5" width="10" height="10"/></g>
  <rect class="cnn-k" x="8.5" y="28.5" width="30" height="30"/>
  <rect class="cnn-next" x="18.5" y="28.5" width="30" height="30"/>
  <g data-count="36"><rect class="cnn-cell" data-item x="128.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="38.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="48.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="58.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="68.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="78.5" width="10" height="10"/><rect class="cnn-cell" data-item x="128.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="138.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="148.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="158.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="168.5" y="88.5" width="10" height="10"/><rect class="cnn-cell" data-item x="178.5" y="88.5" width="10" height="10"/></g>
  <rect class="cnn-k" x="128.5" y="38.5" width="10" height="10"/>
  <g data-count="9"><rect class="cnn-cell" data-item x="240.5" y="53.5" width="10" height="10"/><rect class="cnn-cell" data-item x="250.5" y="53.5" width="10" height="10"/><rect class="cnn-cell" data-item x="260.5" y="53.5" width="10" height="10"/><rect class="cnn-cell" data-item x="240.5" y="63.5" width="10" height="10"/><rect class="cnn-cell" data-item x="250.5" y="63.5" width="10" height="10"/><rect class="cnn-cell" data-item x="260.5" y="63.5" width="10" height="10"/><rect class="cnn-cell" data-item x="240.5" y="73.5" width="10" height="10"/><rect class="cnn-cell" data-item x="250.5" y="73.5" width="10" height="10"/><rect class="cnn-cell" data-item x="260.5" y="73.5" width="10" height="10"/></g>
  <text class="fig-text" x="48" y="18" text-anchor="middle">image</text>
  <text class="fig-text" x="158" y="18" text-anchor="middle">feature map</text>
  <text class="fig-text" x="255" y="18" text-anchor="middle">pooled</text>
  <text class="fig-note" x="48" y="124" text-anchor="middle">8 by 8</text>
  <text class="fig-note" x="48" y="138" text-anchor="middle">kernel 3 by 3</text>
  <text class="fig-note" x="158" y="124" text-anchor="middle">6 by 6</text>
  <text class="fig-note" x="255" y="124" text-anchor="middle">3 by 3</text>
  <path class="fig-line" d="M92 68 H124" marker-end="url(#cnn-arrow)"/>
  <path class="fig-line" d="M192 68 H236" marker-end="url(#cnn-arrow)"/>
  <text class="fig-note" x="214" y="60" text-anchor="middle">pool</text>
  <text class="fig-note" x="108" y="60" text-anchor="middle">slide</text>
</svg>
```

```html figure=pool
<svg viewBox="0 0 300 160" role="img" aria-label="A 4 by 4 feature map split into four blocks of 2 by 2. Its rows are 1 3 0 2, 2 8 4 2, 5 1 3 3, 0 2 1 1. Max pooling keeps the largest number of each block: 8, 4, 5, 3. Average pooling keeps the mean of each block: 3.5, 2, 2, 2. The top left block, 1 3 2 8, and its results 8 and 3.5 are highlighted.">
  <style>.pool-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .pool-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1; } .pool-split { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <defs><marker id="pool-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="pool-on" x="8.5" y="22.5" width="28" height="28"/>
  <text class="fig-text" x="22" y="40" text-anchor="middle">1</text>
  <rect class="pool-on" x="36.5" y="22.5" width="28" height="28"/>
  <text class="fig-text" x="50" y="40" text-anchor="middle">3</text>
  <rect class="pool-cell" x="64.5" y="22.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="40" text-anchor="middle">0</text>
  <rect class="pool-cell" x="92.5" y="22.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="40" text-anchor="middle">2</text>
  <rect class="pool-on" x="8.5" y="50.5" width="28" height="28"/>
  <text class="fig-text" x="22" y="68" text-anchor="middle">2</text>
  <rect class="pool-on" x="36.5" y="50.5" width="28" height="28"/>
  <text class="fig-text" x="50" y="68" text-anchor="middle">8</text>
  <rect class="pool-cell" x="64.5" y="50.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="68" text-anchor="middle">4</text>
  <rect class="pool-cell" x="92.5" y="50.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="68" text-anchor="middle">2</text>
  <rect class="pool-cell" x="8.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="22" y="96" text-anchor="middle">5</text>
  <rect class="pool-cell" x="36.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="50" y="96" text-anchor="middle">1</text>
  <rect class="pool-cell" x="64.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="96" text-anchor="middle">3</text>
  <rect class="pool-cell" x="92.5" y="78.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="96" text-anchor="middle">3</text>
  <rect class="pool-cell" x="8.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="22" y="124" text-anchor="middle">0</text>
  <rect class="pool-cell" x="36.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="50" y="124" text-anchor="middle">2</text>
  <rect class="pool-cell" x="64.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="78" y="124" text-anchor="middle">1</text>
  <rect class="pool-cell" x="92.5" y="106.5" width="28" height="28"/>
  <text class="fig-note" x="106" y="124" text-anchor="middle">1</text>
  <path class="pool-split" d="M64.5 22 V134 M8 78.5 H120"/>
  <rect class="pool-on" x="180.5" y="8.5" width="28" height="28"/>
  <text class="fig-text" x="194" y="26" text-anchor="middle">8</text>
  <rect class="pool-cell" x="208.5" y="8.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="26" text-anchor="middle">4</text>
  <rect class="pool-cell" x="180.5" y="36.5" width="28" height="28"/>
  <text class="fig-note" x="194" y="54" text-anchor="middle">5</text>
  <rect class="pool-cell" x="208.5" y="36.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="54" text-anchor="middle">3</text>
  <text class="fig-text" x="244" y="40">max</text>
  <rect class="pool-on" x="180.5" y="84.5" width="28" height="28"/>
  <text class="fig-text" x="194" y="102" text-anchor="middle">3.5</text>
  <rect class="pool-cell" x="208.5" y="84.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="102" text-anchor="middle">2</text>
  <rect class="pool-cell" x="180.5" y="112.5" width="28" height="28"/>
  <text class="fig-note" x="194" y="130" text-anchor="middle">2</text>
  <rect class="pool-cell" x="208.5" y="112.5" width="28" height="28"/>
  <text class="fig-note" x="222" y="130" text-anchor="middle">2</text>
  <text class="fig-text" x="244" y="116">average</text>
  <path class="fig-line" d="M126 64 L174 40" marker-end="url(#pool-arrow)"/>
  <path class="fig-line" d="M126 92 L174 108" marker-end="url(#pool-arrow)"/>
  <text class="fig-note" x="64" y="14" text-anchor="middle">feature map</text>
  <text class="fig-note" x="8" y="152">4 by 4, in blocks of 2 by 2</text>
</svg>
```

```html figure=rnn
<svg viewBox="0 0 300 156" role="img" aria-label="An RNN unrolled over the words I, love, to, read. Each word enters a box from below; the boxes are the states h1 to h4. An arrow carries each state to the next box. From h4 an arrow points up to the next word, still to be predicted. The four boxes are the same cell with the same weights, used once per word.">
  <style>.rnn-cell { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="rnn-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="rnn-cell" id="rnn-c1" x="18.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="40" y="74" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M40 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c1"/>
  <text class="fig-note" x="40" y="124" text-anchor="middle">I</text>
  <path class="fig-line" d="M62.5 70.5 H86" marker-end="url(#rnn-arrow)" data-to="rnn-c2"/>
  <rect class="rnn-cell" id="rnn-c2" x="86.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="108" y="74" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M108 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c2"/>
  <text class="fig-note" x="108" y="124" text-anchor="middle">love</text>
  <path class="fig-line" d="M130.5 70.5 H154" marker-end="url(#rnn-arrow)" data-to="rnn-c3"/>
  <rect class="rnn-cell" id="rnn-c3" x="154.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="176" y="74" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M176 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c3"/>
  <text class="fig-note" x="176" y="124" text-anchor="middle">to</text>
  <path class="fig-line" d="M198.5 70.5 H222" marker-end="url(#rnn-arrow)" data-to="rnn-c4"/>
  <rect class="rnn-cell" id="rnn-c4" x="222.5" y="56.5" width="44" height="28" rx="4"/>
  <text class="fig-text" x="244" y="74" text-anchor="middle">h<tspan dy="3">4</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M244 110 V85" marker-end="url(#rnn-arrow)" data-to="rnn-c4"/>
  <text class="fig-note" x="244" y="124" text-anchor="middle">read</text>
  <path class="fig-line" d="M244 56 V34" marker-end="url(#rnn-arrow)"/>
  <text class="fig-text" x="244" y="24" text-anchor="middle">next word?</text>
  <text class="fig-note" x="74" y="50" text-anchor="middle">state</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">same weights at every step</text>
</svg>
```

```html figure=prices
<svg viewBox="0 0 300 148" role="img" aria-label="Thirty dots, the closing price of a share on days 1 to 30, joined by a line. A hollow dot marked with a question mark on day 31 is the price to predict. A dashed curve runs from day 1, highlighted, to day 31: the prediction may depend on a value 30 steps back.">
  <style>.prices-line { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .prices-dot { fill: var(--muted); } .prices-on { fill: var(--accent); } .prices-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .prices-arc { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <defs><marker id="prices-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M14 108 H290"/>
  <polyline class="prices-line" points="20.0,46.0 28.4,48.0 36.8,52.0 45.2,50.0 53.6,44.0 62.0,50.0 70.4,56.0 78.8,52.0 87.2,58.0 95.6,60.0 104.0,56.0 112.4,62.0 120.8,58.0 129.2,62.0 137.6,68.0 146.0,74.0 154.4,72.0 162.8,70.0 171.2,76.0 179.6,80.0 188.0,86.0 196.4,82.0 204.8,80.0 213.2,86.0 221.6,82.0 230.0,88.0 238.4,92.0 246.8,86.0 255.2,80.0 263.6,76.0"/>
  <g data-count="30"><circle class="prices-on" data-item cx="20.0" cy="46.0" r="3"/><circle class="prices-dot" data-item cx="28.4" cy="48.0" r="2.2"/><circle class="prices-dot" data-item cx="36.8" cy="52.0" r="2.2"/><circle class="prices-dot" data-item cx="45.2" cy="50.0" r="2.2"/><circle class="prices-dot" data-item cx="53.6" cy="44.0" r="2.2"/><circle class="prices-dot" data-item cx="62.0" cy="50.0" r="2.2"/><circle class="prices-dot" data-item cx="70.4" cy="56.0" r="2.2"/><circle class="prices-dot" data-item cx="78.8" cy="52.0" r="2.2"/><circle class="prices-dot" data-item cx="87.2" cy="58.0" r="2.2"/><circle class="prices-dot" data-item cx="95.6" cy="60.0" r="2.2"/><circle class="prices-dot" data-item cx="104.0" cy="56.0" r="2.2"/><circle class="prices-dot" data-item cx="112.4" cy="62.0" r="2.2"/><circle class="prices-dot" data-item cx="120.8" cy="58.0" r="2.2"/><circle class="prices-dot" data-item cx="129.2" cy="62.0" r="2.2"/><circle class="prices-dot" data-item cx="137.6" cy="68.0" r="2.2"/><circle class="prices-dot" data-item cx="146.0" cy="74.0" r="2.2"/><circle class="prices-dot" data-item cx="154.4" cy="72.0" r="2.2"/><circle class="prices-dot" data-item cx="162.8" cy="70.0" r="2.2"/><circle class="prices-dot" data-item cx="171.2" cy="76.0" r="2.2"/><circle class="prices-dot" data-item cx="179.6" cy="80.0" r="2.2"/><circle class="prices-dot" data-item cx="188.0" cy="86.0" r="2.2"/><circle class="prices-dot" data-item cx="196.4" cy="82.0" r="2.2"/><circle class="prices-dot" data-item cx="204.8" cy="80.0" r="2.2"/><circle class="prices-dot" data-item cx="213.2" cy="86.0" r="2.2"/><circle class="prices-dot" data-item cx="221.6" cy="82.0" r="2.2"/><circle class="prices-dot" data-item cx="230.0" cy="88.0" r="2.2"/><circle class="prices-dot" data-item cx="238.4" cy="92.0" r="2.2"/><circle class="prices-dot" data-item cx="246.8" cy="86.0" r="2.2"/><circle class="prices-dot" data-item cx="255.2" cy="80.0" r="2.2"/><circle class="prices-dot" data-item cx="263.6" cy="76.0" r="2.2"/></g>
  <circle class="prices-new" cx="272.0" cy="76.0" r="3.5"/>
  <text class="fig-text" x="272.0" y="66.0" text-anchor="middle">?</text>
  <path class="prices-arc" d="M20.0 40.0 Q146.0 -10 270.0 54.0" marker-end="url(#prices-arrow)"/>
  <text class="fig-note" x="20.0" y="124" text-anchor="middle">day 1</text>
  <text class="fig-text" x="272.0" y="124" text-anchor="middle">day 31</text>
  <text class="fig-note" x="150" y="140" text-anchor="middle">closing price, one dot a day</text>
</svg>
```

```html figure=lstm
<svg viewBox="0 0 300 160" role="img" aria-label="One step of an LSTM. The memory, highlighted, runs across the top from left to right. On it sit the forget gate, which drops part of what the memory holds, and the input gate, which adds new information. Below, the output gate reads the memory and gives the new state. The current word and the previous state feed all three gates.">
  <style>.lstm-mem { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <defs><marker id="lstm-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="lstm-mem" d="M8 48 H290" marker-end="url(#lstm-arrow)"/>
  <rect class="fig-box" id="lstm-f" x="66.5" y="36.5" width="60" height="24" rx="4"/>
  <text class="fig-text" x="96.5" y="52.5" text-anchor="middle">forget</text>
  <rect class="fig-box" id="lstm-i" x="146.5" y="36.5" width="60" height="24" rx="4"/>
  <text class="fig-text" x="176.5" y="52.5" text-anchor="middle">input</text>
  <rect class="fig-box" id="lstm-o" x="216.5" y="84.5" width="64" height="24" rx="4"/>
  <text class="fig-text" x="248.5" y="100.5" text-anchor="middle">output</text>
  <path class="fig-line" d="M262.5 48.5 V84" marker-end="url(#lstm-arrow)" data-to="lstm-o"/>
  <path class="fig-line" d="M24 130.5 H232.5 V109" marker-end="url(#lstm-arrow)" data-to="lstm-o"/>
  <path class="fig-line" d="M96.5 130.5 V61" marker-end="url(#lstm-arrow)" data-to="lstm-f"/>
  <path class="fig-line" d="M176.5 130.5 V61" marker-end="url(#lstm-arrow)" data-to="lstm-i"/>
  <path class="fig-line" d="M264.5 109 V136" marker-end="url(#lstm-arrow)"/>
  <text class="fig-note" x="8" y="24">memory in</text>
  <text class="fig-note" x="292" y="24" text-anchor="end">memory out</text>
  <text class="fig-note" x="96.5" y="24" text-anchor="middle">drops</text>
  <text class="fig-note" x="176.5" y="24" text-anchor="middle">adds</text>
  <text class="fig-note" x="24" y="148">word + previous state</text>
  <text class="fig-note" x="264.5" y="152" text-anchor="middle">new state</text>
</svg>
```

```html figure=cellsize
<svg viewBox="0 0 300 146" role="img" aria-label="The memory cell of an LSTM drawn as a row of 4 numbers at three moments: after word 1 it holds 0.0, 0.3, -0.2, 0.0; after word 2 it holds 0.5, 0.3, -0.2, 0.1; after word 50 it holds 0.5, -0.6, 0.9, 0.1. The row has the same length every time; the numbers that changed since the row above are highlighted.">
  <style>.cellsize-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .cellsize-on { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1; }</style>
  <path class="fig-line" d="M104.5 22 V18 H280.5 V22"/>
  <text class="fig-note" x="192" y="12" text-anchor="middle">length fixed before training</text>
  <text class="fig-note" x="96" y="47" text-anchor="end">after word 1</text>
  <rect class="cellsize-cell" x="104.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="126" y="47" text-anchor="middle">0.0</text>
  <rect class="cellsize-cell" x="148.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="170" y="47" text-anchor="middle">0.3</text>
  <rect class="cellsize-cell" x="192.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="214" y="47" text-anchor="middle">-0.2</text>
  <rect class="cellsize-cell" x="236.5" y="32.5" width="44" height="22"/>
  <text class="fig-note" x="258" y="47" text-anchor="middle">0.0</text>
  <text class="fig-note" x="96" y="79" text-anchor="end">after word 2</text>
  <rect class="cellsize-on" x="104.5" y="64.5" width="44" height="22"/>
  <text class="fig-text" x="126" y="79" text-anchor="middle">0.5</text>
  <rect class="cellsize-cell" x="148.5" y="64.5" width="44" height="22"/>
  <text class="fig-note" x="170" y="79" text-anchor="middle">0.3</text>
  <rect class="cellsize-cell" x="192.5" y="64.5" width="44" height="22"/>
  <text class="fig-note" x="214" y="79" text-anchor="middle">-0.2</text>
  <rect class="cellsize-on" x="236.5" y="64.5" width="44" height="22"/>
  <text class="fig-text" x="258" y="79" text-anchor="middle">0.1</text>
  <text class="fig-note" x="96" y="111" text-anchor="end">after word 50</text>
  <rect class="cellsize-cell" x="104.5" y="96.5" width="44" height="22"/>
  <text class="fig-note" x="126" y="111" text-anchor="middle">0.5</text>
  <rect class="cellsize-on" x="148.5" y="96.5" width="44" height="22"/>
  <text class="fig-text" x="170" y="111" text-anchor="middle">-0.6</text>
  <rect class="cellsize-on" x="192.5" y="96.5" width="44" height="22"/>
  <text class="fig-text" x="214" y="111" text-anchor="middle">0.9</text>
  <rect class="cellsize-cell" x="236.5" y="96.5" width="44" height="22"/>
  <text class="fig-note" x="258" y="111" text-anchor="middle">0.1</text>
  <text class="fig-note" x="192" y="138" text-anchor="middle">real cells: hundreds of numbers</text>
</svg>
```

```html figure=attention
<svg viewBox="0 0 300 156" role="img" aria-label="Two rows of the same five boxes: I, love, to, read, and a question mark for the next word. In the top row, labelled RNN, arrows join each word only to the next, so information reaches the question mark one step at a time. In the bottom row, labelled attention, a curved arrow runs from every earlier word straight to the question mark; these arrows are highlighted.">
  <style>.attention-q { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .attention-arc { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="attention-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">RNN: step by step</text>
  <rect class="fig-box" id="attention-a0" x="10.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="34.5" y="42.5" text-anchor="middle">I</text>
  <rect class="fig-box" id="attention-a1" x="68.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="92.5" y="42.5" text-anchor="middle">love</text>
  <rect class="fig-box" id="attention-a2" x="126.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="150.5" y="42.5" text-anchor="middle">to</text>
  <rect class="fig-box" id="attention-a3" x="184.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="208.5" y="42.5" text-anchor="middle">read</text>
  <rect class="attention-q" id="attention-a4" x="242.5" y="26.5" width="48" height="24" rx="4"/>
  <text class="fig-text" x="266.5" y="42.5" text-anchor="middle">?</text>
  <path class="fig-line" d="M59 38.5 H68" marker-end="url(#attention-arrow)" data-to="attention-a1"/>
  <path class="fig-line" d="M117 38.5 H126" marker-end="url(#attention-arrow)" data-to="attention-a2"/>
  <path class="fig-line" d="M175 38.5 H184" marker-end="url(#attention-arrow)" data-to="attention-a3"/>
  <path class="fig-line" d="M233 38.5 H242" marker-end="url(#attention-arrow)" data-to="attention-a4"/>
  <text class="fig-text" x="8" y="80">attention: all at once</text>
  <rect class="fig-box" id="attention-b0" x="10.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="34.5" y="138.5" text-anchor="middle">I</text>
  <rect class="fig-box" id="attention-b1" x="68.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="92.5" y="138.5" text-anchor="middle">love</text>
  <rect class="fig-box" id="attention-b2" x="126.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="150.5" y="138.5" text-anchor="middle">to</text>
  <rect class="fig-box" id="attention-b3" x="184.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-note" x="208.5" y="138.5" text-anchor="middle">read</text>
  <rect class="attention-q" id="attention-b4" x="242.5" y="122.5" width="48" height="24" rx="4"/>
  <text class="fig-text" x="266.5" y="138.5" text-anchor="middle">?</text>
  <path class="attention-arc" d="M34.5 122 C34.5 72 249 72 249 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
  <path class="attention-arc" d="M92.5 122 C92.5 81 260 81 260 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
  <path class="attention-arc" d="M150.5 122 C150.5 90 271 90 271 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
  <path class="attention-arc" d="M208.5 122 C208.5 99 282 99 282 122" marker-end="url(#attention-arrow)" data-to="attention-b4"/>
</svg>
```

```html figure=timeline
<svg viewBox="0 0 300 408" role="img" aria-label="A timeline from 1940 at the top to 2025 at the bottom. Filled dots, the ideas this course teaches: the first artificial neuron, by McCulloch and Pitts, 1943, the perceptron 1958, the XOR problem 1969, backpropagation 1974, early RNNs in the 1980s, LeNet, a CNN, 1989, LSTM 1997, the transformer 2017 and BERT 2018. Hollow dots, not taught as topics: AlexNet 2012, GANs 2014 and ChatGPT 2022. Long gaps early on; the events crowd together after 2010.">
  <style>.timeline-on { fill: var(--accent); stroke: var(--accent); } .timeline-off { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .timeline-lead { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 1; }</style>
  <path class="fig-line" d="M40.5 16 V396"/>
  <path class="fig-line" d="M36 60.7 H40"/>
  <text class="fig-note" x="32" y="64.7" text-anchor="end">1950</text>
  <path class="fig-line" d="M36 172.5 H40"/>
  <text class="fig-note" x="32" y="176.5" text-anchor="end">1975</text>
  <path class="fig-line" d="M36 284.2 H40"/>
  <text class="fig-note" x="32" y="288.2" text-anchor="end">2000</text>
  <path class="fig-line" d="M36 396.0 H40"/>
  <text class="fig-note" x="32" y="400.0" text-anchor="end">2025</text>
  <path class="timeline-lead" d="M43 29.4 L78 25.4"/>
  <circle class="timeline-on" cx="40.5" cy="29.4" r="2.4"/>
  <text class="fig-note" x="82" y="29.4">1943</text>
  <text class="fig-text" x="122" y="29.4">artificial neuron</text>
  <path class="timeline-lead" d="M43 96.5 L78 92.5"/>
  <circle class="timeline-on" cx="40.5" cy="96.5" r="2.4"/>
  <text class="fig-note" x="82" y="96.5">1958</text>
  <text class="fig-text" x="122" y="96.5">perceptron</text>
  <path class="timeline-lead" d="M43 145.6 L78 141.6"/>
  <circle class="timeline-on" cx="40.5" cy="145.6" r="2.4"/>
  <text class="fig-note" x="82" y="145.6">1969</text>
  <text class="fig-text" x="122" y="145.6">XOR problem</text>
  <path class="timeline-lead" d="M43 168.0 L78 164.0"/>
  <circle class="timeline-on" cx="40.5" cy="168.0" r="2.4"/>
  <text class="fig-note" x="82" y="168.0">1974</text>
  <text class="fig-text" x="122" y="168.0">backpropagation</text>
  <path class="timeline-lead" d="M43 221.6 L78 215.9"/>
  <circle class="timeline-on" cx="40.5" cy="221.6" r="2.4"/>
  <text class="fig-note" x="82" y="219.9">1980s</text>
  <text class="fig-text" x="122" y="219.9">early RNNs</text>
  <path class="timeline-lead" d="M43 235.1 L78 232.9"/>
  <circle class="timeline-on" cx="40.5" cy="235.1" r="2.4"/>
  <text class="fig-note" x="82" y="236.9">1989</text>
  <text class="fig-text" x="122" y="236.9">LeNet, a CNN</text>
  <path class="timeline-lead" d="M43 270.8 L78 266.8"/>
  <circle class="timeline-on" cx="40.5" cy="270.8" r="2.4"/>
  <text class="fig-note" x="82" y="270.8">1997</text>
  <text class="fig-text" x="122" y="270.8">LSTM</text>
  <path class="timeline-lead" d="M43 337.9 L78 320.4"/>
  <circle class="timeline-off" cx="40.5" cy="337.9" r="2.4"/>
  <text class="fig-note" x="82" y="324.4">2012</text>
  <text class="fig-note" x="122" y="324.4">AlexNet</text>
  <path class="timeline-lead" d="M43 346.8 L78 337.4"/>
  <circle class="timeline-off" cx="40.5" cy="346.8" r="2.4"/>
  <text class="fig-note" x="82" y="341.4">2014</text>
  <text class="fig-note" x="122" y="341.4">GANs</text>
  <path class="timeline-lead" d="M43 360.2 L78 354.4"/>
  <circle class="timeline-on" cx="40.5" cy="360.2" r="2.4"/>
  <text class="fig-note" x="82" y="358.4">2017</text>
  <text class="fig-text" x="122" y="358.4">transformer</text>
  <path class="timeline-lead" d="M43 364.7 L78 371.4"/>
  <circle class="timeline-on" cx="40.5" cy="364.7" r="2.4"/>
  <text class="fig-note" x="82" y="375.4">2018</text>
  <text class="fig-text" x="122" y="375.4">BERT</text>
  <path class="timeline-lead" d="M43 382.6 L78 388.4"/>
  <circle class="timeline-off" cx="40.5" cy="382.6" r="2.4"/>
  <text class="fig-note" x="82" y="392.4">2022</text>
  <text class="fig-note" x="122" y="392.4">ChatGPT</text>
</svg>
```
