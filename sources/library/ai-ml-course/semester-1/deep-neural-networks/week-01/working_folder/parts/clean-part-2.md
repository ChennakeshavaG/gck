## Part 2 of 7 (00:17:15 to 00:37:04)

This part continues the overview of the course modules listed on slide 4, with the instructor drawing as he talks. He explains what makes a neural network deep (more hidden layers between input and output, with ResNet 50 as an example), why a deep feedforward network is called feedforward (each layer is a function of the previous one), and gives first sketches of a convolutional neural network (a kernel moving over patches of an image), a recurrent neural network (next-word prediction and stock prices), the LSTM and its memory cell with three gates, and the start of attention and the transformer (the 2017 paper). It ends with a student's question about the size of the LSTM memory cell, whose answer runs on into part 3.

### What makes a neural network deep (slide 4)

[00:17:15] Continuing from part 1, the instructor explains that the number of hidden layers can grow. When there are many hidden layers in between, the distance between the input layer and the output layer becomes large. That is why neural networks with several hidden layers are called deep neural networks.

[00:17:15] The basic difference between a normal neural network and a deep neural network is this: a normal neural network has only one hidden layer, while a deep neural network can have several hidden layers between the input and the output layer. Deep learning can then be defined as an architecture of three or more layers. Three is the minimum because the smallest architecture has an input layer, a hidden layer and an output layer; this is a simple neural network, and it is the minimum one should follow.

[00:18:17] As the hidden layers increase (he draws H1, H2, H3, H4, H5, H6 and so on), the network is called a deep neural network. The more hidden layers there are, the deeper the network. He gives ResNet 50 as an example of a very deep network and says it is called ResNet 50 because there are 50 hidden layers between the input and output layer, which makes the architecture very deep. (Strictly, the 50 in ResNet 50 counts its weighted layers; the instructor described them as hidden layers.) Having a very large and growing number of hidden layers brings both advantages and disadvantages, which the course will cover.

### Why it is called a deep feedforward network (slide 4)

[00:19:19] The course will study the deep feedforward neural network, and the instructor asks why it is called feedforward. In the drawing (he points to a left and a right diagram), the input layer is connected to the first hidden layer, the first hidden layer to the second, the second to the third, and so on: the network progresses in one direction, and that is why it is feedforward.

[00:19:19] He writes it as functions. If the input is X (the inputs x_i) and the first hidden layer is H1, then H1 is a function of the input, H1 = f(X), because whatever H1 holds is a representation of the input.

[00:20:21] Then H2 is a function of H1, H2 = f(H1), because what was obtained in H1 is propagated into H2. In the same way, the n-th hidden layer is a function of the one before it, H_n = f(H_{n-1}). If the output layer is Y, then Y is a function of the last hidden layer [heard: "last chicken layer"]. So the contents of each layer are propagated into the next layer, and, mathematically, each layer becomes a function of the previous layer.

[00:21:22] That is what feedforward means: one layer is a function of the previous layer, the next layer is a function of that one, and so on. Information from the previous layer is gradually squeezed into the current layer and passed forward in one direction. There is no direct connection between the input and the output, as either diagram shows. The hidden layer is a function of the input layer, and the output is a function of the hidden layer.

[00:22:23] This is how information is passed forward from one layer to the next, and that is why the network is called a deep feedforward neural network.

### A first look at convolutional neural networks (slide 4)

[00:22:23] Next is the convolutional neural network (CNN). The instructor draws an image patch [heard: "image batch"] containing a dog. It is a simple RGB image (he jokes that he is no expert at drawing, so the picture is of "something", but it is an image).

[00:23:24] Say its dimension is 224 x 224; this is the basic RGB image. He divides the image into grids [heard: "Greeks"], a grid-like structure, 4 x 4 grids over the 224 x 224 image, so 16 patches in all. The reason for doing this is to break the big image into smaller patches, so that more emphasis is given to each specific part.

[00:24:25] He then describes a convolution filter, or kernel, of 4 x 4 that moves one patch at a time across the whole image: first over grid 1, then grid 2, grid 3, grid 4, then back to the start of the next row, and so on, until it has covered all 16 patches one by one. The advantage is that it extracts the most important features from the first grid, then the most important features from the second grid, and so on.

[00:25:26] After travelling through all the patches, the most important features are pooled and scaled down into a smaller image that holds the more important features of the original image. How this is done, what a CNN is, and how the kernel learns more enriched features from the original image will be covered in the CNN module in full detail. He says that for now it may be hard to follow what features are, how they are extracted and why enriching them matters; this is a rough idea for those who have already seen some neural network concepts.

### A first look at recurrent neural networks (slide 4)

[00:26:26] Next the recurrent neural network (RNN). An RNN is a sequential flow of information in which the model learns from the previous state. Example: predicting the next word in a sequence. Given "I love to read", the system should predict the next word; a possible answer is "deep learning" ("I love to read deep learning" or "I love to learn deep learning").

[00:27:28] The system first reads "I", then "love" [heard: "loves"], then "to", then "read". It uses this contextual relationship, what the previous words were, to predict the next word in the sequence. That is basically what an RNN does.

[00:27:28] A second example, from time series analysis: to predict tomorrow's price of a particular stock, the model learns the stock's closing prices over the last 30 days [heard: "30 years", corrected by the instructor to days] and uses that to predict the price on the next trading day.

[00:28:31] The RNN uses the information of the previous day, and tries to take in the information of all 30 days, but there are bottlenecks, which the course will cover, when that dependency is long. This is called a long-term dependency: the prediction depends on the values of the last 30, 40 or 100 days, so the current predicted value depends on results from long ago. The RNN tries to use the data for the previous day to predict the stock price for the next day.

### LSTM and its memory cell (slide 4)

[00:29:35] Then the course moves to the LSTM [heard: "LSD" throughout], which is not written on the slide. An RNN faces the long-term dependency problem because it has no memory. The LSTM adds a memory cell to the recurrent network. The LSTM is itself an RNN, with a memory cell designed into it. (He first says "memory gate", then corrects himself: it is a memory cell, not a memory gate.) The memory cell has three gates: the input gate, the forget gate and the output gate.

[00:30:39] The input gate reads the current input. The forget gate keeps only the important things from the previous input and forgets the rest: the network decides which part of the unnecessary information it has been carrying in memory must be forgotten. The output gate gives out the relevant information: what came in, minus what is no longer needed. Adding this memory cell to the RNN makes it an LSTM.

[00:30:39] The advantage: in an RNN there is the long-term dependency problem, which he links to the vanishing gradient problem.

[00:31:40] Long-term dependency means that to predict tomorrow's stock price the network must remember the data for the previous 30 days. Those 30 days stretch far back, so the current prediction depends on results from long ago, and it is hard for the network to keep this dependency. In real life the dependency can grow many times over: it may need to remember six months of data. The information an RNN has may not be enough, because it stores nothing; like any other neural network it only has the information from the previous layer. The LSTM aims to solve this problem a little, because at every step it has a memory cell that takes the input,

[00:32:43] forgets what is irrelevant, and passes the most relevant things forward to the next layer through the output gate. So it improves the RNN by adding the memory cell, and reduces the long-term dependency, or vanishing gradient, problem to some extent. How this is done will be covered in the module on RNNs and LSTMs.

### Toward attention and transformers (slide 4)

[00:32:43] Next come the attention mechanism and the transformer. The LSTM has some memory and handles long-term dependency better, but one memory cell is still not enough to remember many things.

[00:33:43] Even when it does remember, it becomes very slow, because this kind of network is sequential: each step depends fully on the previous one. Until processing in the previous layer is done, the information cannot be passed forward to the next layer, since the next layer is a function of the previous layer (as seen for feedforward networks). Passing information along again and again must follow a sequential pattern. The overhead of remembering information over a deep network and over a long stretch of time gives rise to the vanishing gradient problem, which the course will cover in detail. These were the problems the LSTM still had; it was very slow.

[00:34:44] The next step came in 2017 with a groundbreaking research paper, "Attention Is All You Need" [heard: "attention is all we need"], a landmark in deep learning. The attention mechanism attends [heard: "attain"] to all the previous information at the same time, which brings parallelism into the system. That is one advantage: earlier the process was only sequential, but the attention mechanism says that the current output, before going forward or giving any meaningful information, must attend to all the other neighbouring

[00:35:45] (the sentence breaks off when a student unmutes.)

### Question: the size of the LSTM memory cell

[Q] [00:35:57] A student asks, about the memory cell, for an example to build a mental picture of it: what would its size be, and how is the size of the memory cell decided?

[A] [00:36:16] The instructor says a full answer would mean teaching RNNs and LSTMs in this class, which is beyond the scope of this lecture; it is in the syllabus and will be discussed in more detail in that module. In brief, he draws the memory cell. The main idea is that it stores only the relevant information from the previous layer and lets go of the unnecessary information. It has three gates: the input gate, the forget gate

[00:37:04] and the output gate. (The part ends here, mid-answer; the instructor goes on to explain the input gate in part 3.)
