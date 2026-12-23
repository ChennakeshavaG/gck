# Facts for "A tour of the networks this course covers"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- layers, hidden layer, fully connected, depth, feedforward network, chain of functions, edges then parts then faces: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- counting the 150,528 numbers of a photo, pixels as features: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- vanishing gradient, backpropagation, why deep learning took off only recently: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- XOR problem: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- one linear neuron trained on squared error: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/
- convolution worked out number by number: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- kernels on colour images: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride and output size in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- transfer learning in full: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/
- unstructured data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- regression and classification: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- hyperparameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- time series: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- gradient descent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- overfitting, underfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- penalty on large weights, ridge regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- order of reading: the "introduction-to-machine-learning" posts and "What deep learning is" = earlier posts. every other deep learning post linked here = later post, to be named as coming later

## What problem this solves
- reminder: feedforward network = information goes one way, input to output (link). reads a fixed number of inputs, one per input node, each as a separate number
- much data has more shape than that
  - image: neighbouring pixels belong together
  - sentence: order of the words carries meaning, length changes from one sentence to the next
- each family of network: built for one shape of data
- each family answers a problem of an earlier one:
  - CNN: too many weights, and no sense of neighbours, when a feedforward network reads an image
  - RNN: a feedforward network has no fixed place for a sequence of changing length
  - LSTM: an RNN loses what it read long ago
  - transformer: an LSTM has one memory of fixed size, and works one step at a time
- this post: a first look at each. details in later posts

## The course in one picture. Figure `plan`
- `plan`: 16 sessions top to bottom. sessions 6 to 13 highlighted = network families for images and sequences, the ones described in this post
- sessions 1 to 5: build a feedforward network from its smallest part
  - artificial neuron, modelled loosely on a neuron of the brain
  - perceptron: single neuron, answers yes or no
  - linear networks = no hidden layer, for regression and for classification (link)
  - layers stacked: deep feedforward network
- 6 CNNs. 7 and 8 deep CNNs, transfer learning. 9 RNNs. 10 LSTMs, deep RNNs. 11 attention. 12 transformers. 13 vision transformers
- 14 optimisation, 15 regularisation: training any deep network well. 16 review
- which family: depends mostly on the shape of the input. table, three columns:
| data | example | network |
| --- | --- | --- |
| row of a table | size, rooms, age of a house | feedforward network |
| image | a photo | convolutional network (CNN), vision transformer |
| sequence | a sentence, a share's daily prices | recurrent network (RNN), LSTM, transformer |

## CNNs. Figure `cnn`, then figure `pool`
- problem: colour photo, 224 by 224 pixels, 3 colour values each: $224 \times 224 \times 3 = 150{,}528$ numbers (link: counted there)
  - fully connected (every node joined to every node of the next layer, link) to a hidden layer of 1,000 nodes: 150,528,000 weights, about 150 million, in the first layer alone
  - and nothing tells the network which pixels are neighbours
- **convolutional neural network (CNN)**: looks at a small patch at a time, same few weights at every place
- `cnn`: 8 by 8 image, 3 by 3 kernel at the top left, dashed outline one pixel to the right = next position. feature map 6 by 6. pooling makes it 3 by 3. small on purpose, a real image is 224 by 224 or so
- **kernel**, also called **filter**: small grid of weights, here 3 by 3, 9 weights
- at one position: each weight times the pixel under it, 9 products added, one number
- then moves one pixel along, same again, row by row, every position where it fits
- the numbers, laid out in the same order: a new grid, the **feature map**
- this sliding, multiplying and adding: **convolution** (link: by hand, number by number)
- why 6 by 6: kernel 3 wide, image 8 wide, it can start at columns 1 to 6. $8 - 3 + 1 = 6$. same for rows
- the 9 weights: for an image with one number per pixel, as drawn. colour image, 3 numbers per pixel: 3 by 3 weights for each of the 3 colours, 27 (link: channels)
- kernel's weights: learned in training, nobody chooses them
- example: weights that match a vertical edge -> large number where the patch holds such an edge -> feature map shows where those edges are
- one kernel used at every position: finds its feature anywhere in the image, with the same 9 weights
- a convolution layer has many kernels, each with its own feature map, each learning a different feature. early layers: edges. later layers: parts of a face (link: What deep learning is)
- **stride**: number of pixels the kernel moves each time. stride 1, as in the figure: neighbouring positions overlap. stride 2: skips every other position, smaller map (link: stride)
- a picture met elsewhere: image cut into a few large tiles, say 16 in a 4 by 4 grid, each visited once. a CNN kernel is usually much smaller than such a tile and visits every position, overlapping. the tile picture fits a vision transformer better (see transformers)
- **pooling**: shrinks a feature map. cuts it into blocks, usually 2 by 2, no overlap. each block becomes one number
  - **max pooling**: the largest of the block
  - **average pooling**: the mean of the block
- `pool`: 4 by 4 map, rows 1 3 0 2, 2 8 4 2, 5 1 3 3, 0 2 1 1. cut into four blocks. top left block and its results highlighted
  - top left block 1, 3, 2, 8: max 8. mean $(1 + 3 + 2 + 8)/4 = 14/4 = 3.5$
  - top right 0, 2, 4, 2: max 4, mean 2. bottom left 5, 1, 0, 2: max 5, mean 2. bottom right 3, 3, 1, 1: max 3, mean 2
  - max result: rows 8 4 and 5 3. average result: rows 3.5 2 and 2 2
- why max pooling makes sense: large number = kernel found its feature there. keeps the strongest signal of the block, drops its exact position inside the block
- 2 by 2 blocks: a quarter of the numbers left (16 -> 4)
- whole CNN: convolution, pooling, convolution, pooling, several times. then usually one or two fully connected layers turn the last small grids into the answer
- each round: grid gets smaller, features get higher level. information squeezed into less space. a few numbers near the end can say "there is a face here", the input needed thousands of pixels for it

## RNNs. Figure `rnn`, then figure `prices`
- task: predict the word after "I love to read". needs the words so far, in order. next sentence may have three words or thirty. likely answer here: "books"
- **recurrent neural network (RNN)**: reads a sequence one item at a time, keeps a **state**
- **state**: list of numbers, sums up what was read so far
- `rnn`: four boxes, $h_1$ to $h_4$, words I, love, to, read entering from below, arrow from each box to the next, last state predicts the next word
- each step: old state and next item combined into a new state

$$
h_t = f(h_{t-1}, x_t)
$$

- $x_t$: item at step $t$, such as a word written as a list of numbers. $h_{t-1}$: state before the step. $h_t$: state after it
- four boxes = one cell drawn once per step. name: **unrolling**
- same $f$, same weights, at every step -> one network reads a sequence of any length
- difference from a feedforward chain (link: What deep learning is): there each layer has its own function. here one function again and again. three steps written out:

$$
h_3 = f(f(f(h_0, x_1), x_2), x_3)
$$

- $h_0$: starting state, usually all zeros
- in Java, a loop that updates one variable. copy exactly:

```java
double[] state = new double[size];        // h0, all zeros
for (double[] word : sentence) {
    state = cell.apply(state, word);       // h_t = f(h_{t-1}, x_t)
}
double[] next = predict(state);           // scores for the next word
```

- second example: tomorrow's closing price of a share from the last 30 days' closing prices, one per step. a time series (link)
- `prices`: 30 dots, one a day, hollow dot with a question mark = day 31, dashed curve from day 1 to day 31
- **long-term dependency**: answer depends on an item far back in the sequence, 30, 40, 100 days back
- why hard for a plain RNN: what it knows about day 1 must survive 29 more updates (days 2 to 30). each update rewrites the whole state. in practice: uses recent steps well, loses older ones
- why training does not repair it: **vanishing gradient**. correction for an early step is passed back through every later step. usually shrinks at each, so after many steps almost nothing is left, and the network hardly learns to use early items (link: later post)

## LSTMs. Figure `lstm`, then figure `cellsize`
- **LSTM** = long short-term memory. a kind of RNN. carries a second list of numbers from step to step: the **memory cell**
- three **gates** control it: two change it, one reads it
- `lstm`: one step. memory runs across the top. forget gate and input gate sit on it, output gate below reads it, gives the new state. current word and previous state feed all three gates
- **forget gate**: which part of the memory to drop, no longer needed
- **input gate**: which part of the new information to add to the memory
- **output gate**: which part of the memory to pass on as the new state, the output of this step
- a gate: small layer with its own learned weights. reads the current input and the previous state. gives one number between 0 (block) and 1 (let through) for every number in the memory
- why it helps: an RNN's state is rewritten in full each step. LSTM memory is only edited, so something can last from step 1 to step 100 when the gates let it. the correction in training shrinks less on the way back
- condition: reduces long-term dependency and vanishing gradient problems. does not remove them
- **GRU** (gated recurrent unit): simpler gated cell, two gates, no separate memory. named only, part of session 10
- question kept: how big is the memory cell, and does it grow as it takes in more of the sequence?
- answer: a vector (list of numbers) of a fixed length. length = **hyperparameter**, a setting chosen before training, not learned (link). a few hundred numbers is common. never grows while reading
- `cellsize`: memory of 4 numbers at three moments, changed numbers highlighted. after word 1: 0.0, 0.3, -0.2, 0.0. after word 2: 0.5, 0.3, -0.2, 0.1. after word 50: 0.5, -0.6, 0.9, 0.1. same length each time
- text read grows, memory does not. forget gate clears room, input gate writes new information in. so it has to keep what matters, drop the rest
- Java: a `double[256]` updated in place, never an `ArrayList` that grows
- same idea from layer to layer of a feedforward network (a different direction: layers, not time steps). $h_2 = f_2(f_1(x))$: second hidden layer holds what it needs of the input, not the input itself. analogy: a final-year student uses what earlier years taught, does not sit their exams again. the exams do not pile up

## Attention and transformers. Figure `attention`
- two problems left with an LSTM
  - memory of fixed size must hold everything about a long sequence: old details squeezed out
  - slow: step $t$ needs $h_{t-1}$. sentence of 100 words = 100 steps, one after another. a GPU does thousands of calculations at once, here mostly waits
- **attention**: each position of a sequence looks straight at other positions, no chain of states between them
- for each position: scores the positions it can see for how relevant they are, takes a weighted mix of them. how scores are computed: session 11
- `attention`: same five boxes twice, I, love, to, read, question mark. top row, RNN: arrows only from each to the next. bottom row, attention: curved arrow from every earlier word straight to the question mark. only the links into the last box are drawn, in a real network every word has such links
- a word 100 places back: reached in one step, same as the word just before
- which positions: in a decoder such as GPT, a word uses only itself and earlier words. in an encoder such as BERT, every word, before and after
- in training, all positions computed in parallel. makes training on huge amounts of text practical. when a decoder writes text, still one word at a time, each new word depends on the ones before
- **transformer**: network built from attention layers with small feedforward layers between them, no recurrence. 2017, paper "Attention Is All You Need"
- original design: two halves. **encoder** reads the input, turns each word into a representation (list of numbers describing it). **decoder** produces the output one word at a time. translation uses both
- encoder only: **BERT**, 2018. decoder only: the **GPT** models behind ChatGPT
- **vision transformer**: cuts an image into a grid of patches, often 16 by 16 pixels each, treats each patch as a word. here the picture of large tiles is right
- question kept: are transformers the best there is, and is training so many weights efficient?
  - strongest models for language today. can be very large: BERT base about 110 million weights, GPT-3 175 billion
  - from scratch: a great deal of data, time, computing power. usually avoided
  - **pre-trained model**: already trained on a very large general collection. BERT: books and Wikipedia
  - **transfer learning**: reuse a pre-trained model for a new task, instead of training from scratch (link)
  - **fine-tuning**: the usual training step of transfer learning. train the pre-trained model a little more, on a small data set for the new task
  - related, domain adaptation: adjust a model trained on one kind of data, such as news, to another, such as medical notes
  - a large one also needs much computing power to run. much research: smaller and faster for the same results. may lead to simpler designs. none has replaced it widely so far
- question kept: is ChatGPT deep learning?
  - ChatGPT: a system built on a **large language model (LLM)** = very large network trained on text to predict the next word. here a transformer decoder with many layers. trained on a very large amount of text, then fine-tuned to hold a conversation
  - transformer = deep neural network. so yes, built with deep learning. deep learning = the field and the method, ChatGPT = one system made with it

## Training any deep network well
- sessions 14 and 15, apply to every family above
- **optimisation**: training faster and more reliably. what makes it hard for a deep network, gradient descent again (link), its stochastic and minibatch forms (each step uses one example, or a small group, instead of all the data)
  - variants that change how each step is taken, names only here: momentum, AdaGrad, RMSProp, AdaDelta, Adam
  - also matters for how well a deep model trains: choice of activation functions, of hyperparameters such as the learning rate
- **regularisation**: reduces overfitting. overfitting = fits training data so closely that it does badly on new data. underfitting = too simple to fit even the training data (link)
  - one method: penalty on large weights, as in ridge regression (link). in a network usually called weight decay
  - **dropout**, made for networks: at each training step switches off a random set of nodes, so the network cannot lean on any one. only in training

## Where these networks are used. Figure `timeline`
- `timeline`: 1940 to 2025, top to bottom. filled dots = ideas taught in this course. hollow dots = GANs, ChatGPT. dates: 1943 artificial neuron, 1958 perceptron, 1969 XOR problem, 1974 backpropagation, 1980s early RNNs, 1989 LeNet (a CNN), 1997 LSTM, 2012 AlexNet, 2014 GANs, 2017 transformer, 2018 BERT, 2022 ChatGPT. early ideas far apart, after 2010 every year or two
- GAN = generative adversarial network, two networks trained against each other, one makes fake examples, one tries to spot them. not taught in this course
- not in the figure, two early ideas worth knowing:
  - 1949, Hebbian learning rule: connection between two units that are active together grows stronger
  - 1960, ADALINE: single linear neuron trained on squared error (link: one neuron for regression). MADALINE: several of them together
- not in the figure, later: 2006 deep belief networks, an early way to train networks of many layers. 2020 GPT-3. 2024 sixth generation of TPU, Google's chip made for neural networks. 2025 AlphaGenome, a model that predicts what a change in DNA does
- XOR problem: a single perceptron cannot learn even some very simple patterns (link: later post). interest faded after it
- backpropagation: method that trains a network of many layers (link: later post). described 1974, in wide use from the 1980s
- 2012: AlexNet, deep CNN trained on GPUs, won the ImageNet challenge, then the main contest in image recognition, by a wide margin. progress sped up after it. why it took until then: link, post on why deep learning
- applications. table of three columns only:
| application | input, then output | network |
| --- | --- | --- |
| real estate | house features, price | feedforward |
| photo tagging | image, text | CNN |
| object detection | image, boxes around objects | CNN |
| speech recognition | audio, transcript | RNN |
| translation | English text, French text | RNN |
| self-driving car | camera images, radar, other sensors, then where cars, objects and signals are | hybrid, several kinds combined |
- object detection can also find an object inside another object's box: a car in the box around a truck
- RNN for speech and translation: the classic answer. most such systems built today use transformers
- 2016: a speech recogniser matched professional human transcribers. Google Translate moved to a neural network. AlphaGo beat a top champion at Go. 2017: AlphaZero taught itself chess, shogi and Go by playing against itself
- other tasks: tomorrow's weather from satellite images and past weather. answering a question written in free text. outlining every person in a photo. recommending products a user would like but not find by browsing
- what these tasks share
  - input mostly unstructured data = does not fit a table with fixed columns (link)
  - link from input to answer, such as pixels to "cat", too complicated to write as rules
  - patterns can change over time, so the program has to be trained again on new data

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_t$ | "x t": the item read at step $t$ |
| $h_t$ | "h t": the state after step $t$ |
| $h_{t-1}$ | "h t minus one": the state before step $t$ |
| $h_0$ | "h zero": the starting state, usually all zeros |
| $f$ | "f": the one function an RNN uses at every step |
| $f_1$, $f_2$ | "f one", "f two": in a feedforward network, what each layer computes, one function per layer |

- caution: in a feedforward network $h_2$ = values of the second hidden layer. in an RNN $h_2$ = state after step 2

## To remember
- shape of the data picks the family: feedforward, rows of a table. CNN, images. RNN, LSTM, transformer, sequences
- CNN: small kernel of learned weights slid over every position gives a feature map. pooling shrinks it, largest or mean of each block. the two alternate
- RNN: one item at a time, one cell, $h_t = f(h_{t-1}, x_t)$. weak at long-term dependencies, partly because of the vanishing gradient in training
- LSTM: adds a memory cell of fixed length, changed through forget and input gates, read through the output gate. contents change, length does not
- attention: each position looks straight at others (in a decoder, only itself and earlier ones), computed in parallel in training. transformer: built from attention layers. BERT its encoder, GPT its decoder
- large transformers: usually pre-trained once, then fine-tuned for a new task (transfer learning)

## Test yourself
1. pick a family for each, say why: (a) whether a loan will be repaid, from 20 columns of an application form. (b) finding tumours in X-ray images. (c) suggesting the next word as someone types. (d) tomorrow's electricity demand from hourly readings of the past month -> (a) feedforward: one row of a table. (b) CNN, or vision transformer: image. (c) RNN, LSTM or transformer: sequence, order matters, transformer the usual choice today. (d) LSTM or transformer: time series, $30 \times 24 = 720$ steps, too long for a plain RNN to use the early readings well
2. pool a 4 by 4 feature map in 2 by 2 blocks, max then average. rows 2 0 1 1, 4 6 3 1, 0 0 5 9, 2 2 7 3 -> blocks 2 0 4 6, 1 1 3 1, 0 0 2 2, 5 9 7 3. max: rows 6 3 and 2 9. average: rows 3 1.5 and 1 6
3. 3 by 3 kernel over an 8 by 8 image. how many positions with stride 1, how big the feature map? with stride 2? -> stride 1: starts at columns 1 to 6, rows 1 to 6, $6 \times 6 = 36$ positions, map 6 by 6. stride 2: starts at columns 1, 3, 5 (column 7 would run past the edge), same rows, 9 positions, map 3 by 3
4. what is wrong: "An LSTM's memory cell must grow as the sequence gets longer, or it would run out of room." -> length is a hyperparameter, fixed before training. forget gate clears room, input gate writes new numbers in. it keeps part of what it read, not all
5. two reasons a transformer handles long text better than an LSTM. then: why most people fine-tune a pre-trained one -> attention reaches every earlier word in one step, nothing has to survive a long chain of updates in one memory of fixed size. in training no position waits for the one before, all in parallel. from scratch: about 110 million weights even in BERT base, so a huge data set and much computing power. fine-tuning: small data set, short run
6. draw an RNN unrolled over "the cat sat". what is used again at every step, what is new? compare with a feedforward network of depth 3 (two hidden layers and the output layer), $\hat{y} = f_3(f_2(f_1(x)))$ (link: What deep learning is) -> three boxes in a row, one word entering each from below, state passing from box to box. used again: $f$ and its weights. new: word $x_t$, state $h_t$. same: both a chain of functions, each reads the result of the one before. different: feedforward has its own function and weights per layer, input enters once, at the start. RNN has one function, a new input at each step, so it can read a sequence of any length
