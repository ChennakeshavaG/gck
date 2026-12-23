---
title: "A tour of the networks this course covers"
date: 2026-10-25
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A first look at four families of neural network: CNN, RNN, LSTM and transformer, what problem each one solves, and where they are used."
---

A [feedforward network](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) reads a fixed number of inputs, one per input node, each as a separate number. Information goes one way, from input to output. That works well when the data is a single row of a table: the size, number of rooms and age of a house, for example.

Much data has more shape than that. In an image, neighbouring pixels belong together. In a sentence, the order of the words carries meaning, and the length changes from one sentence to the next. Each family of network we will meet is built for one shape of data, and each one answers a problem left by an earlier family.

This post is a first look at each family. The details come in later posts.

## The road ahead

The course runs over 16 sessions. The first five build a feedforward network from its smallest part: the artificial neuron, modelled loosely on a neuron of the brain; the perceptron, a single neuron that answers yes or no; linear networks with no hidden layer, for [regression and classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/); and then [layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) stacked into a deep feedforward network. Sessions 14 and 15 cover optimisation and regularisation, which apply to every family. Session 16 is a review.

Sessions 6 through 13, highlighted in the figure below, are the network families for images and sequences.

```figure
plan
Sixteen sessions from top to bottom, with sessions 6 to 13 highlighted: the network families for images and sequences.
```

Which family you reach for depends mostly on the shape of the input.

| Data | Network |
| --- | --- |
| Table row: the size, rooms and age of a house | Feedforward |
| Image: a photo | CNN, vision transformer |
| Sequence: a sentence, a share's daily prices | RNN, LSTM, transformer |

Here is the chain of problems and answers that connects them:

- **CNN**: a feedforward network has too many weights, and no sense of neighbours, when it reads an image.
- **RNN**: a feedforward network has no fixed place for a sequence of changing length.
- **LSTM**: an RNN loses what it read long ago.
- **Transformer**: an LSTM has one memory of fixed size and works one step at a time.

## Convolutional neural networks (CNNs)

### The weight problem

Consider a colour photo of 224 by 224 pixels with 3 colour values each. That is $224 \times 224 \times 3 = 150{,}528$ numbers (counted in [the data-and-features post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/)). If you connect every one of those inputs to a [hidden layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) of 1,000 nodes in a [fully connected](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) network (every node joined to every node of the next layer), the first layer alone has 150,528,000 weights, about 150 million. And nothing in that arrangement tells the network which pixels are neighbours.

A **convolutional neural network (CNN)** solves both problems by looking at a small patch at a time and reusing the same few weights at every position.

### Kernels and feature maps

The key piece is the **kernel**, also called a **filter**: a small grid of weights, often 3 by 3, so just 9 weights. At one position on the image, each weight is multiplied by the pixel under it. The 9 products are added to give a single number. The kernel then moves one pixel along and does the same thing again, row by row, at every position where it fits. The numbers that come out, laid out in the same spatial order, form a new grid called the **feature map**.

This sliding, multiplying and adding is called **convolution** (worked through number by number in [a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)).

```figure
cnn
An 8 by 8 image with a 3 by 3 kernel at the top left and a dashed outline one pixel to the right showing its next position. The kernel produces a 6 by 6 feature map, which pooling shrinks to 3 by 3. The image is small on purpose: a real one is 224 by 224 or so.
```

Why is the feature map 6 by 6? A kernel 3 wide on an image 8 wide can start at columns 1 through 6. The formula is $8 - 3 + 1 = 6$, and the same applies to rows.

The 9 weights hold for an image with one number per pixel, as drawn above. A colour image has 3 numbers per pixel, so the kernel uses 3 by 3 weights for each of the 3 colour channels, giving 27 weights in total (covered in [the channels post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)).

The kernel's weights are learned during training; nobody chooses them by hand. A kernel whose weights happen to match a vertical edge will produce a large number wherever the patch under it contains such an edge. Its feature map, then, is a picture of where vertical edges are. Because the same kernel is used at every position, it can find its feature anywhere in the image with the same 9 weights.

A convolution layer has many kernels, each with its own feature map, each learning a different feature. Early layers tend to learn [edges; later layers learn parts, then whole faces](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

### Stride

The **stride** is the number of pixels the kernel moves each time. Stride 1, as in the figure above, means neighbouring positions overlap. Stride 2 skips every other position and gives a smaller map. The full formula for the output size is worked out in [a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).

You may have seen a picture elsewhere of an image cut into a few large tiles, say 16 in a 4 by 4 grid, each visited once. A CNN kernel is usually much smaller than such a tile and visits every position, with overlap. The tile picture fits a vision transformer better (see the transformer section below).

### Pooling

After convolution, **pooling** shrinks the feature map. It cuts the map into blocks, usually 2 by 2 with no overlap, and replaces each block with a single number.

- **Max pooling** keeps the largest number in the block.
- **Average pooling** keeps the mean.

```figure
pool
A 4 by 4 feature map split into four blocks of 2 by 2. Max pooling and average pooling shown side by side, with the top left block highlighted.
```

Take the top left block: 1, 3, 2, 8.

- Max: 8.
- Average: $(1 + 3 + 2 + 8)/4 = 14/4 = 3.5$.

The other three blocks give max 4, 5, 3 and average 2, 2, 2. So the max-pooled result has rows 8 4 and 5 3, while the average-pooled result has rows 3.5 2 and 2 2.

Why does max pooling make sense? A large number means the kernel found its feature at that spot. Max pooling keeps the strongest signal in each block and drops the exact position inside the block. With 2 by 2 blocks, only a quarter of the numbers survive (16 become 4).

### Putting it together

A whole CNN alternates convolution and pooling several times. After several rounds, the grid is small and the features are high-level. At the end, one or two fully connected layers usually turn the last small grids into the final answer. Each round squeezes information into less space: a few numbers near the end can say "there is a face here," where the input needed thousands of pixels.

## Recurrent neural networks (RNNs)

### Reading a sequence

Suppose the task is to predict the word after "I love to read." The network needs the words so far, in order. The next sentence might have three words or thirty. A feedforward network has no natural place for a sequence of changing length.

A **recurrent neural network (RNN)** reads a sequence one item at a time and keeps a **state**: a list of numbers that sums up everything read so far. At each step the old state and the next item are combined into a new state:

$$
h_t = f(h_{t-1}, x_t)
$$

Here $x_t$ is the item at step $t$ (such as a word written as a list of numbers), $h_{t-1}$ is the state before the step, and $h_t$ is the state after it. The function $f$ and its weights are the same at every step, which is what lets one network read a sequence of any length.

```figure
rnn
Four boxes labelled h1 through h4, one per word of "I love to read." Each word enters from below; each state passes to the next box. The last state predicts the next word.
```

The four boxes in the figure are the same cell drawn once per step. This is called **unrolling**. Written out for three steps:

$$
h_3 = f(f(f(h_0, x_1), x_2), x_3)
$$

The starting state $h_0$ is usually all zeros.

Compare this with a [feedforward chain of functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), where each layer has its own function. Here one function is applied again and again, with a new input at each step.

In Java this is a loop that updates one variable:

```java
double[] state = new double[size];        // h0, all zeros
for (double[] word : sentence) {
    state = cell.apply(state, word);       // h_t = f(h_{t-1}, x_t)
}
double[] next = predict(state);           // scores for the next word
```

### Long-term dependencies

A second example: predict tomorrow's closing price of a share from the last 30 days' closing prices, one per step. This is a [time series](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

```figure
prices
Thirty dots showing the daily closing price of a share, with a hollow dot and question mark on day 31. A dashed arc from day 1 to day 31 shows that the prediction may depend on a value 30 steps back.
```

A **long-term dependency** arises when the answer depends on an item far back in the sequence, 30, 40 or 100 days back.

This is hard for a plain RNN. What it knows about day 1 must survive 29 more updates as days 2 through 30 are read. Each update rewrites the whole state, so in practice the network uses recent steps well and loses older ones.

Training does not repair this. The reason is the **vanishing gradient**: the correction for an early step is passed back through every later step during [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). It usually shrinks at each step, so after many steps almost nothing is left, and the network hardly learns to use early items. (More on this in a later post.)

## LSTMs

### A memory that is edited, not rewritten

An **LSTM** (long short-term memory) is a kind of RNN. Besides the state passed from step to step, it carries a second list of numbers: the **memory cell**. Three **gates** control it.

```figure
lstm
One step of an LSTM. The memory runs across the top. The forget gate drops part of it, the input gate adds new information, and the output gate below reads it and gives the new state.
```

- The **forget gate** decides which parts of the memory to drop because they are no longer needed.
- The **input gate** decides which parts of the new information to add to the memory.
- The **output gate** decides which parts of the memory to pass on as the new state, the output of this step.

Each gate is a small layer with its own learned weights. It reads the current input and the previous state, and produces one number between 0 (block) and 1 (let through) for every number in the memory.

Why does this help? In a plain RNN the state is rewritten in full at every step. An LSTM's memory is only edited: the forget gate clears what is stale, the input gate writes what is new. Something stored at step 1 can survive to step 100, as long as the gates let it through. The correction signal in training also shrinks less on the way back through such a path.

This reduces the long-term dependency and vanishing gradient problems. It does not remove them entirely.

A related design is the **GRU** (gated recurrent unit): a simpler gated cell with two gates and no separate memory. It is covered in session 10.

### How big is the memory?

You might wonder whether the memory cell grows as it takes in more of the sequence. It does not. The memory is a vector (a list of numbers) of a fixed length. That length is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) chosen before training, not learned. A few hundred numbers is common. The length never grows while reading.

```figure
cellsize
The memory cell, shown as a row of 4 numbers, at three moments: after word 1, after word 2 and after word 50. Changed numbers are highlighted. The row has the same length every time.
```

As the text grows, the memory does not. The forget gate clears room, and the input gate writes new information in. The cell has to keep what matters and drop the rest. In Java terms, it is a `double[256]` updated in place, never an `ArrayList` that grows.

The same idea appears from a different direction in a feedforward network, where it is [layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), not time steps, that compress information. The second hidden layer $h_2 = f_2(f_1(x))$ holds what it needs of the input, not the input itself. Think of a final-year student who uses what earlier years taught but does not sit those exams again. The exams do not pile up.

## Attention and transformers

### Two problems left

Even an LSTM has limits. Its memory of fixed size must hold everything about a long sequence, so old details get squeezed out. And it is slow: step $t$ needs $h_{t-1}$, so a sentence of 100 words means 100 steps, one after another. A GPU can do thousands of calculations at once, but here it mostly waits.

### Attention

**Attention** addresses both problems. Each position of a sequence looks straight at other positions, with no chain of states in between. For each position, it scores the positions it can see for how relevant they are and takes a weighted mix of them. (How the scores are computed is the subject of session 11.)

```figure
attention
Two rows of the same five boxes: four words and a question mark for the next word. In the RNN row, arrows run only from each box to the next. In the attention row, curved arrows run from every earlier word straight to the last position.
```

A word 100 places back is reached in one step, the same as the word just before. The figure draws only the links into the last box; in a real network every word has such links.

Which positions can be seen depends on the design. In a decoder such as GPT, a word uses only itself and earlier words. In an encoder such as BERT, every word can attend to every other word, before and after.

During training, all positions are computed in parallel, which makes training on huge amounts of text practical. When a decoder writes text, it still produces one word at a time, because each new word depends on the ones before.

### The transformer

A **transformer** is a network built from attention layers with small feedforward layers between them, and no recurrence at all. It was introduced in 2017 in the paper "Attention Is All You Need."

The original design has two halves. The **encoder** reads the input and turns each word into a representation (a list of numbers describing it). The **decoder** produces the output one word at a time. Translation uses both halves.

Encoder only: **BERT**, released in 2018. Decoder only: the **GPT** models behind ChatGPT.

### Vision transformers

A **vision transformer** cuts an image into a grid of patches, often 16 by 16 pixels each, and treats each patch as a word. Here the picture of large tiles, mentioned earlier in the CNN section, is the right one.

### Do you need to train from scratch?

The strongest models for language today are transformers. They can be very large: BERT base has about 110 million weights; GPT-3 has 175 billion. Training one from scratch takes a great deal of data, time and computing power, and is usually avoided.

Instead, a **pre-trained model** that has already been trained on a very large general collection (BERT was trained on books and Wikipedia) can be reused. **Transfer learning** means reusing a pre-trained model for a new task instead of starting from scratch (covered in detail in [a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/)). The usual training step of transfer learning is **fine-tuning**: train the pre-trained model a little more, on a small data set for the new task.

A related idea is domain adaptation: adjust a model trained on one kind of data, such as news, to another, such as medical notes.

A large model also needs much computing power just to run. There is active research into making them smaller and faster for the same results, which may lead to simpler designs, but nothing has replaced the transformer widely so far.

### Is ChatGPT deep learning?

ChatGPT is a system built on a **large language model (LLM)**: a very large network trained on text to predict the next word. Under the hood it is a transformer decoder with many layers, trained on a very large amount of text and then fine-tuned to hold a conversation. A transformer is a deep neural network, so yes, ChatGPT is built with deep learning. Deep learning is the field and the method; ChatGPT is one system made with it.

## Training any deep network well

Sessions 14 and 15 apply to every family above.

**Optimisation** is about training faster and more reliably, and about what makes that hard for a deep network. The core tool is [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), along with its stochastic and minibatch forms (where each step uses one example, or a small group, instead of all the data). Variants that change how each step is taken include momentum, AdaGrad, RMSProp, AdaDelta and Adam (only the names for now). The choice of activation functions and of [hyperparameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) such as the learning rate also matters a great deal.

**Regularisation** reduces [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) (fitting the training data so closely that the model does badly on new data; underfitting is the opposite, too simple to fit even the training data). One method is a [penalty on large weights, as in ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). In a network this is usually called weight decay. **Dropout**, made specifically for networks, switches off a random set of nodes at each training step, so the network cannot lean on any single one. Dropout is used only during training.

## Where these networks are used

```figure
timeline
A timeline from the 1940s to 2025, with ideas taught in this course marked as filled dots and other milestones as hollow dots.
```

The early ideas are far apart; after 2010 something new arrives every year or two. One of the hollow dots, the GAN (generative adversarial network) of 2014, is two networks trained against each other: one makes fake examples and the other tries to spot them. This course does not teach it.

Two early ideas not shown in the figure are worth knowing. In 1949, the Hebbian learning rule proposed that a connection between two units that are active together grows stronger. In 1960, ADALINE was a [single linear neuron trained on squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/). MADALINE, from the same group, put several of them together.

The [XOR problem](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) in 1969 showed that a single perceptron cannot learn even some very simple patterns, and interest in the field faded. [Backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), described in 1974 and in wide use from the 1980s, gave a method that could train networks of many layers. Also not shown in the figure: 2006 saw deep belief networks, an early way to train networks of many layers; 2020 brought GPT-3; 2024, the sixth generation of TPU, Google's chip made for neural networks; and 2025, AlphaGenome, a model that predicts what a change in DNA does.

In 2012, AlexNet, a deep CNN trained on GPUs, won the ImageNet challenge (then the main contest in image recognition) by a wide margin. Progress sped up after it. [Why it took until 2012](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) to get there is a story of data, hardware and algorithms coming together.

In 2016, a speech recogniser matched professional human transcribers, Google Translate moved to a neural network, and AlphaGo beat a top champion at Go. In 2017, AlphaZero taught itself chess, shogi and Go by playing against itself.

### Applications

| Application: input, then output | Network |
| --- | --- |
| Real estate: house features, then price | Feedforward |
| Photo tagging: image, then text | CNN |
| Object detection: image, then boxes around objects | CNN |
| Speech recognition: audio, then transcript | RNN |
| Translation: English text, then French text | RNN |
| Self-driving car: camera images, radar and other sensors, then where cars, objects and signals are | Hybrid (several kinds combined) |

Object detection can find an object inside another object's box: a car in the box around a truck. The RNN entries for speech and translation are the classic answer; most such systems built today use transformers.

Other tasks include predicting tomorrow's weather from satellite images and past weather, answering a question written in free text, outlining every person in a photo, and recommending products a user would like but would not find by browsing.

What these tasks share:

- The input is mostly [unstructured data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) (it does not fit a table with fixed columns).
- The link from input to answer (such as [pixels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/) to "cat") is too complicated to write as rules.
- Patterns can change over time, so the program has to be trained again on new data.

## Symbols

| Symbol | How to say it, what it means |
| --- | --- |
| $x_t$ | "x t": the item read at step t |
| $h_t$ | "h t": the state after step t |
| $h_{t-1}$ | "h t minus one": the state before step t |
| $h_0$ | "h zero": the starting state, usually all zeros |
| $f$ | "f": the one function an RNN uses at every step |
| $f_1$, $f_2$ | "f one", "f two": in a feedforward network, what each layer computes, one function per layer |

Note: in a feedforward network, $h_2$ means the values of the second hidden layer. In an RNN, $h_2$ means the state after step 2.

## What to remember

- The shape of the data picks the family: feedforward for rows of a table, CNN for images, RNN, LSTM or transformer for sequences.
- A CNN slides a small kernel of learned weights over every position to produce a feature map. Pooling shrinks it by keeping the largest or the mean of each block. The two alternate.
- An RNN reads one item at a time with one cell: $h_t = f(h_{t-1}, x_t)$. It is weak at long-term dependencies, partly because of the vanishing gradient in training.
- An LSTM adds a memory cell of fixed length, changed through forget and input gates, read through the output gate. The contents change; the length does not.
- Attention lets each position look straight at others (in a decoder, only itself and earlier ones), computed in parallel during training. A transformer is built from attention layers. BERT is its encoder side, GPT its decoder side.
- Large transformers are usually pre-trained once, then fine-tuned for a new task (transfer learning).

## Test yourself

1. Pick a family for each task and say why. (a) Whether a loan will be repaid, from 20 columns of an application form. (b) Finding tumours in X-ray images. (c) Suggesting the next word as someone types. (d) Tomorrow's electricity demand from hourly readings of the past month.

2. Pool this 4 by 4 feature map in 2 by 2 blocks, first with max pooling, then with average pooling. Rows: 2 0 1 1, then 4 6 3 1, then 0 0 5 9, then 2 2 7 3.

3. A 3 by 3 kernel slides over an 8 by 8 image. How many positions does it land on, and how big is the feature map, with stride 1? With stride 2?

4. What is wrong with this claim? "An LSTM's memory cell must grow as the sequence gets longer, or it would run out of room."

5. Give two reasons a transformer handles long text better than an LSTM. Then: why do most people fine-tune a pre-trained transformer instead of training one from scratch?

6. Draw an RNN unrolled over "the cat sat." What is reused at every step, and what is new? Compare with a feedforward network of [depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) 3 (two hidden layers and the output layer), $\hat{y} = f_3(f_2(f_1(x)))$.

> **Answers.**
>
> 1. (a) Feedforward: one row of a table, fixed columns. (b) CNN, or a vision transformer: the input is an image. (c) RNN, LSTM or transformer: a sequence where order matters; the transformer is the usual choice today. (d) LSTM or transformer: a time series with $30 \times 24 = 720$ steps, too long for a plain RNN to use the early readings well.
>
> 2. The four 2 by 2 blocks are: top left 2, 0, 4, 6; top right 1, 1, 3, 1; bottom left 0, 0, 2, 2; bottom right 5, 9, 7, 3. Max pooling gives rows 6 3 and 2 9. Average pooling gives rows 3 1.5 and 1 6.
>
> 3. Stride 1: the kernel can start at columns 1 through 6 and rows 1 through 6, so $6 \times 6 = 36$ positions and a 6 by 6 feature map. Stride 2: it starts at columns 1, 3, 5 (column 7 would run past the edge), same for rows, so $3 \times 3 = 9$ positions and a 3 by 3 map.
>
> 4. The length of the memory cell is a hyperparameter, fixed before training. It never grows. The forget gate clears room and the input gate writes new numbers in. The cell keeps part of what it has read, not all of it.
>
> 5. Attention reaches every earlier word in one step; nothing has to survive a long chain of updates in a memory of fixed size. During training, no position waits for the one before, so all positions are computed in parallel. Training from scratch is usually avoided because even BERT base has about 110 million weights, so it needs a huge data set and a great deal of computing power. Fine-tuning needs only a small data set and a short run.
>
> 6. Three boxes in a row. Each word ("the", "cat", "sat") enters its box from below; the state passes from each box to the next. Reused at every step: the function $f$ and its weights. New at each step: the word $x_t$ and the resulting state $h_t$. Both the RNN and the feedforward network are chains of functions, where each reads the result of the one before. The difference: the feedforward network has its own function and weights per layer, and the input enters once at the start. The RNN has one function reused at every step and takes a new input each time, so it can read a sequence of any length.

## Figures

```html figure=plan
<svg viewBox="0 0 300 348" role="img" aria-label="The sessions of the course from top to bottom: 1 introduction; 2 the artificial neuron and the perceptron; 3 and 4 linear networks; 5 deep feedforward networks; 6 CNNs; 7 and 8 deep CNNs and transfer learning; 9 RNNs; 10 LSTMs and deep RNNs; 11 attention; 12 transformers; 13 vision transformers; 14 optimisation; 15 regularisation; 16 review. Sessions 6 to 13, the network families, are highlighted.">
  <style>.plan-on { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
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
  <text class="fig-text" x="54" y="118">CNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="128.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="142" text-anchor="end">7, 8</text>
  <text class="fig-text" x="54" y="142">deep CNNs, transfer learning</text>
  <rect class="plan-box plan-on" x="44.5" y="152.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="166" text-anchor="end">9</text>
  <text class="fig-text" x="54" y="166">RNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="176.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="190" text-anchor="end">10</text>
  <text class="fig-text" x="54" y="190">LSTMs, deep RNNs</text>
  <rect class="plan-box plan-on" x="44.5" y="200.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="214" text-anchor="end">11</text>
  <text class="fig-text" x="54" y="214">attention</text>
  <rect class="plan-box plan-on" x="44.5" y="224.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="238" text-anchor="end">12</text>
  <text class="fig-text" x="54" y="238">transformers</text>
  <rect class="plan-box plan-on" x="44.5" y="248.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="262" text-anchor="end">13</text>
  <text class="fig-text" x="54" y="262">vision transformers</text>
  <rect class="fig-box" x="44.5" y="272.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="286" text-anchor="end">14</text>
  <text class="fig-note" x="54" y="286">optimisation</text>
  <rect class="fig-box" x="44.5" y="296.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="310" text-anchor="end">15</text>
  <text class="fig-note" x="54" y="310">regularisation</text>
  <rect class="fig-box" x="44.5" y="320.5" width="240" height="20" rx="4"/>
  <text class="fig-note" x="36" y="334" text-anchor="end">16</text>
  <text class="fig-note" x="54" y="334">review of sessions 1 to 15</text>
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
<svg viewBox="0 0 300 408" role="img" aria-label="A timeline from 1940 at the top to 2025 at the bottom. Filled dots, the ideas this course teaches: the first artificial neuron, by McCulloch and Pitts, 1943, the perceptron 1958, the XOR problem 1969, backpropagation 1974, early RNNs in the 1980s, LeNet, a CNN, 1989, LSTM 1997, AlexNet 2012, the transformer 2017 and BERT 2018. Hollow dots, not taught as topics: GANs 2014 and ChatGPT 2022. Long gaps early on; the events crowd together after 2010.">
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
  <circle class="timeline-on" cx="40.5" cy="337.9" r="2.4"/>
  <text class="fig-note" x="82" y="324.4">2012</text>
  <text class="fig-text" x="122" y="324.4">AlexNet</text>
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
