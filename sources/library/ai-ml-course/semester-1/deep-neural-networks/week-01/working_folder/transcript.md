# Transcript: Deep Neural Networks, week 1

Lecture held 2026-10-25, 00:00:07 to 02:19:41: the first class of the subject. It covers how the course runs and its plan (the course handout), an overview of deep networks (feedforward, CNN, RNN, LSTM, attention and transformers), definitions of AI, ML and DL, datasets and features, a first worked example of learning from error (house prices, mean squared error), why deep learning is needed, the parameters of a network and the activation function, the timeline and uses of deep learning, the four core components (data, model, objective function, optimisation), and the kinds of learning. Made readable from `../transcript.vtt` in seven parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "Slide N" is the week's deck, `../slides.pptx`, typed out in `slides.md`. Much of the class was drawn on a board that the transcript cannot show.



---

## Part 1 of 7 (00:00:07 to 00:16:11)

Deep Neural Networks, week 1, the first class of the subject, held 2026-10-25. This part opens the course. The instructor says how the instructor teaches and how to reach the instructor, walks through the evaluation components (slide 6), and starts on the plan of the course module by module (slide 4): why and where deep learning is used, the artificial neuron and the perceptron, linear neural networks for regression and classification, and the deep feedforward network. While describing that last module the instructor explains what makes a network "deep": an input layer, one or more hidden layers (the latent space) and an output layer. The greeting, the instructor's self-introduction and the trouble with unmuting students are left out.

### How the class will run

[00:00:58] The instructor says that the instructor normally unmutes all participants so that the session is interactive, and students can interrupt the instructor at any time with questions. The instructor could not unmute anyone from the instructor's side today; a student points out that students can unmute themselves, and the instructor says that is fine.

[00:02:07] The instructor says the class should be interesting for someone completely new to the field, because it starts from a very basic level. The instructor expects students to be taking the machine learning course at the same time, so they will learn deep learning alongside machine learning. Students with some background in the field should also find it interesting.

[00:03:12] The instructor asks students to attend regularly. Recordings exist, but a student who only watches them misses the discussions and the chance to get queries resolved in class. [unclear: a remark about students being new to the BITS Pilani programme]

### Course notes (slide 6)

[00:04:08] The instructor goes straight to the evaluation components and schedule. One line each:

- BITS Pilani has three evaluation components, EC 1, EC 2 and EC 3.
- EC 1: Quiz I (5%) and Quiz II (5%), the practice lab Assignment I (10%) and the situated learning Assignment II (10%). A 5% weightage means 5 marks. EC 1 totals 30 marks.
- The timings on the slide (pre-midsem, post-midsem) are tentative. The faculty of the course decide when each quiz and assignment happens, and its weightage, depending on how much of the syllabus has been covered. They are published in Taxila.
- EC 2: the mid-semester exam, 30%, syllabus sessions 1 to 8 (it comes after the 8th session). It is closed book: no material is allowed.
- EC 3: the comprehensive exam, 40%, open book, syllabus sessions 1 to 16 [heard: 1 to 60] (the whole course). The three components add up to 100.
- What "open book" means and how the exams are run will be discussed later in the course.

### The instructor's teaching method

[00:07:18] The instructor explains the instructor's pedagogy [heard: PADMANABHUNI]. The instructor will not go through the slides one after another, because what is already written on the slides students can read for themselves. About 70% of the teaching will be by pen and paper, and about 30% from the slides. Whatever the instructor teaches by pen and paper will stay aligned with the slides and the course handout [heard: quotes handout], so students should not be confused by the difference.

[00:08:19] For a few of the modules (not all) the instructor will hand out notes, because the slides are sometimes not very deep. To learn a topic properly, students need to follow books and notes as well, and the instructor will provide those.

[00:09:20] If a student cannot follow this way of teaching, they can tell the instructor and the instructor can change it, for example by going by the slides. The instructor says students have not complained about the method so far.

[00:10:24] Several professors teach this course in parallel sections, each in their own style. A student who prefers another professor's style is free to join that section. The instructor is open to suggestions.

### Course notes: how to contact the instructor

[00:10:24] The instructor writes the instructor's email address on screen [unclear: an email address; the captions give "In DC Maine"]; it is also on the instructor's Taxila page.

- [00:11:25] Contact order: first a message on Teams. If there is no reply in 24 hours, an email to the instructor's official BITS address. If there is still no reply in 24 hours, and only in extremely urgent cases, a WhatsApp message with the query. Students should not message on WhatsApp first. The instructor expects to reply well before that.

### The plan of the course (slide 4)

[00:12:28] The instructor turns to what the 16 lectures will cover.

[00:13:29] The first module, today's topic: what deep learning is, why it is needed, and where it is applied, that is, when the ideas of deep learning come into play.

[00:13:29] Next, the artificial neuron: how biological neurons are linked to artificial neural networks. Deep learning and artificial neural networks are seen as analogous to the human brain and its neurons, and the module looks at how the two structures match and how the power of the brain's neurons is used in artificial neural networks.

[00:14:30] Then the perceptron, the smallest unit of a deep learning system: how a perceptron works, how perceptrons work in tandem to form a deep neural network, and how they are the building blocks of any kind of artificial neural network.

[00:14:30] Then linear neural networks. Neural networks can perform regression and classification, like the machine learning algorithms students are meeting in the machine learning course. [00:15:08] There students learn that machine learning algorithms are of two main types, depending on whether they classify or predict a value. In the same way, regression and classification can both be implemented with a neural network, and the course covers how to do each with a linear neural network.

### What makes a neural network deep

[00:15:08] Then the course moves to the feedforward neural network, which goes deeper, meaning it has more and more layers in between. The instructor asks why deep learning is called deep. The most basic form of a neural network has three layers: an input layer, then a hidden layer, then an output layer [heard: the word "output" is lost in the captions; the instructor names input and output layers in the next sentence]. The hidden layer between input and output is called the latent space. The instructor says this is only an overview class and everything will be covered in detail.

[00:16:11] A network becomes deep when the number of hidden layers increases. The minimum number of hidden layers between the input and output layers is one, which makes the minimum number of layers three. In a very deep neural network the number of hidden layers can grow much larger.

(The part ends here, in the middle of this explanation; part 2 continues it at 00:17:15.)

---

## Part 2 of 7 (00:17:15 to 00:37:04)

This part continues the overview of the course modules listed on slide 4, with the instructor drawing as the instructor talks. The instructor explains what makes a neural network deep (more hidden layers between input and output, with ResNet 50 as an example), why a deep feedforward network is called feedforward (each layer is a function of the previous one), and gives first sketches of a convolutional neural network (a kernel moving over patches of an image), a recurrent neural network (next-word prediction and stock prices), the LSTM and its memory cell with three gates, and the start of attention and the transformer (the 2017 paper). It ends with a student's question about the size of the LSTM memory cell, whose answer runs on into part 3.

### What makes a neural network deep (slide 4)

[00:17:15] Continuing from part 1, the instructor explains that the number of hidden layers can grow. When there are many hidden layers in between, the distance between the input layer and the output layer becomes large. That is why neural networks with several hidden layers are called deep neural networks.

[00:17:15] The basic difference between a normal neural network and a deep neural network is this: a normal neural network has only one hidden layer, while a deep neural network can have several hidden layers between the input and the output layer. Deep learning can then be defined as an architecture of three or more layers. Three is the minimum because the smallest architecture has an input layer, a hidden layer and an output layer; this is a simple neural network, and it is the minimum one should follow.

[00:18:17] As the hidden layers increase (the instructor draws H1, H2, H3, H4, H5, H6 and so on), the network is called a deep neural network. The more hidden layers there are, the deeper the network. The instructor gives ResNet 50 as an example of a very deep network and says it is called ResNet 50 because there are 50 hidden layers between the input and output layer, which makes the architecture very deep. (Strictly, the 50 in ResNet 50 counts its weighted layers; the instructor described them as hidden layers.) Having a very large and growing number of hidden layers brings both advantages and disadvantages, which the course will cover.

### Why it is called a deep feedforward network (slide 4)

[00:19:19] The course will study the deep feedforward neural network, and the instructor asks why it is called feedforward. In the drawing (the instructor points to a left and a right diagram), the input layer is connected to the first hidden layer, the first hidden layer to the second, the second to the third, and so on: the network progresses in one direction, and that is why it is feedforward.

[00:19:19] The instructor writes it as functions. If the input is X (the inputs x_i) and the first hidden layer is H1, then H1 is a function of the input, H1 = f(X), because whatever H1 holds is a representation of the input.

[00:20:21] Then H2 is a function of H1, H2 = f(H1), because what was obtained in H1 is propagated into H2. In the same way, the n-th hidden layer is a function of the one before it, H_n = f(H_{n-1}). If the output layer is Y, then Y is a function of the last hidden layer [heard: "last chicken layer"]. So the contents of each layer are propagated into the next layer, and, mathematically, each layer becomes a function of the previous layer.

[00:21:22] That is what feedforward means: one layer is a function of the previous layer, the next layer is a function of that one, and so on. Information from the previous layer is gradually squeezed into the current layer and passed forward in one direction. There is no direct connection between the input and the output, as either diagram shows. The hidden layer is a function of the input layer, and the output is a function of the hidden layer.

[00:22:23] This is how information is passed forward from one layer to the next, and that is why the network is called a deep feedforward neural network.

### A first look at convolutional neural networks (slide 4)

[00:22:23] Next is the convolutional neural network (CNN). The instructor draws an image patch [heard: "image batch"] containing a dog. It is a simple RGB image (the instructor jokes that the instructor is no expert at drawing, so the picture is of "something", but it is an image).

[00:23:24] Say its dimension is 224 x 224; this is the basic RGB image. The instructor divides the image into grids [heard: "Greeks"], a grid-like structure, 4 x 4 grids over the 224 x 224 image, so 16 patches in all. The reason for doing this is to break the big image into smaller patches, so that more emphasis is given to each specific part.

[00:24:25] The instructor then describes a convolution filter, or kernel, of 4 x 4 that moves one patch at a time across the whole image: first over grid 1, then grid 2, grid 3, grid 4, then back to the start of the next row, and so on, until it has covered all 16 patches one by one. The advantage is that it extracts the most important features from the first grid, then the most important features from the second grid, and so on.

[00:25:26] After travelling through all the patches, the most important features are pooled and scaled down into a smaller image that holds the more important features of the original image. How this is done, what a CNN is, and how the kernel learns more enriched features from the original image will be covered in the CNN module in full detail. The instructor says that for now it may be hard to follow what features are, how they are extracted and why enriching them matters; this is a rough idea for those who have already seen some neural network concepts.

### A first look at recurrent neural networks (slide 4)

[00:26:26] Next the recurrent neural network (RNN). An RNN is a sequential flow of information in which the model learns from the previous state. Example: predicting the next word in a sequence. Given "I love to read", the system should predict the next word; a possible answer is "deep learning" ("I love to read deep learning" or "I love to learn deep learning").

[00:27:28] The system first reads "I", then "love" [heard: "loves"], then "to", then "read". It uses this contextual relationship, what the previous words were, to predict the next word in the sequence. That is basically what an RNN does.

[00:27:28] A second example, from time series analysis: to predict tomorrow's price of a particular stock, the model learns the stock's closing prices over the last 30 days [heard: "30 years", corrected by the instructor to days] and uses that to predict the price on the next trading day.

[00:28:31] The RNN uses the information of the previous day, and tries to take in the information of all 30 days, but there are bottlenecks, which the course will cover, when that dependency is long. This is called a long-term dependency: the prediction depends on the values of the last 30, 40 or 100 days, so the current predicted value depends on results from long ago. The RNN tries to use the data for the previous day to predict the stock price for the next day.

### LSTM and its memory cell (slide 4)

[00:29:35] Then the course moves to the LSTM [heard: "LSD" throughout], which is not written on the slide. An RNN faces the long-term dependency problem because it has no memory. The LSTM adds a memory cell to the recurrent network. The LSTM is itself an RNN, with a memory cell designed into it. (The instructor first says "memory gate", then corrects themself: it is a memory cell, not a memory gate.) The memory cell has three gates: the input gate, the forget gate and the output gate.

[00:30:39] The input gate reads the current input. The forget gate keeps only the important things from the previous input and forgets the rest: the network decides which part of the unnecessary information it has been carrying in memory must be forgotten. The output gate gives out the relevant information: what came in, minus what is no longer needed. Adding this memory cell to the RNN makes it an LSTM.

[00:30:39] The advantage: in an RNN there is the long-term dependency problem, which the instructor links to the vanishing gradient problem.

[00:31:40] Long-term dependency means that to predict tomorrow's stock price the network must remember the data for the previous 30 days. Those 30 days stretch far back, so the current prediction depends on results from long ago, and it is hard for the network to keep this dependency. In real life the dependency can grow many times over: it may need to remember six months of data. The information an RNN has may not be enough, because it stores nothing; like any other neural network it only has the information from the previous layer. The LSTM aims to solve this problem a little, because at every step it has a memory cell that takes the input,

[00:32:43] forgets what is irrelevant, and passes the most relevant things forward to the next layer through the output gate. So it improves the RNN by adding the memory cell, and reduces the long-term dependency, or vanishing gradient, problem to some extent. How this is done will be covered in the module on RNNs and LSTMs.

### Toward attention and transformers (slide 4)

[00:32:43] Next come the attention mechanism and the transformer. The LSTM has some memory and handles long-term dependency better, but one memory cell is still not enough to remember many things.

[00:33:43] Even when it does remember, it becomes very slow, because this kind of network is sequential: each step depends fully on the previous one. Until processing in the previous layer is done, the information cannot be passed forward to the next layer, since the next layer is a function of the previous layer (as seen for feedforward networks). Passing information along again and again must follow a sequential pattern. The overhead of remembering information over a deep network and over a long stretch of time gives rise to the vanishing gradient problem, which the course will cover in detail. These were the problems the LSTM still had; it was very slow.

[00:34:44] The next step came in 2017 with a groundbreaking research paper, "Attention Is All You Need" [heard: "attention is all we need"], a landmark in deep learning. The attention mechanism attends [heard: "attain"] to all the previous information at the same time, which brings parallelism into the system. That is one advantage: earlier the process was only sequential, but the attention mechanism says that the current output, before going forward or giving any meaningful information, must attend to all the other neighbouring

[00:35:45] (the sentence breaks off when a student unmutes.)

### Question: the size of the LSTM memory cell

[Q] [00:35:57] A student asks, about the memory cell, for an example to build a mental picture of it: what would its size be, and how is the size of the memory cell decided?

[A] [00:36:16] The instructor says a full answer would mean teaching RNNs and LSTMs in this class, which is beyond the scope of this lecture; it is in the syllabus and will be discussed in more detail in that module. In brief, the instructor draws the memory cell. The main idea is that it stores only the relevant information from the previous layer and lets go of the unnecessary information. It has three gates: the input gate, the forget gate

[00:37:04] and the output gate. (The part ends here, mid-answer; the instructor goes on to explain the input gate in part 3.)

---

## Part 3 of 7 (00:37:17 to 00:55:51)

Deep Neural Networks, week 1, held 2026-10-25. This part is mostly questions from the class during the overview of the course's module structure (slide 4). The instructor finishes a short answer on the memory cell of an LSTM: what its input, forget and output gates do, and why the stored information does not grow as it passes through the layers, with a schooling analogy and pooling in a CNN as a second example. Then come questions on whether transformers are the most efficient model (answered with transfer learning and the research on optimising transformers) and on how much mathematics the course needs (partial derivatives, the chain rule, matrix and vector operations). The instructor then explains regularization briefly and walks through the course handout session by session, up to optimization (session 14). The part starts mid-answer and ends mid-walkthrough.

### The gates of the LSTM memory cell (slide 4)

[00:37:17] This continues the answer to a student's question from the previous part about the memory cell of an LSTM (long short-term memory network) and how large it is. The instructor has just named the three gates: the input gate, the forget gate and the output gate. The input gate determines how much information enters the next hidden layer. Each gate has its own mechanism for deciding this, because as information is propagated through the hidden layers it becomes enriched.

[00:37:17] To explain "enriched", the instructor uses schooling. A child starts school in standard one and is promoted class by class. By class 10 the child has a lot of information: knowledge is gained gradually going up through the classes.

[00:38:10] A student remarks that the size of the information has increased. The instructor says the instructor will come to that.

[00:38:16] In the same way, the first hidden layer [heard: fast hidden layer] has less information. Moving sequentially through the network, the information becomes more enriched, so on reaching the output there is a lot of information. In machine learning terms this is an enriched feature. The initial layers do not hold much information, but as the network learns and the data moves through the hidden layers, the information becomes richer. If a memory cell is attached to each of these layers, it gradually stores more and more of the relevant information from the previous layer, because the forget gate is already forgetting what is not so relevant.

[00:39:17] So by the final layer, the forget gate [heard: forget rate gate] has discarded most of the irrelevant information, and only the most meaningful and useful information is passed out of that layer. The output gate propagates the enriched information to the next layer. In short: the input is what the cell gets from the previous layer, the output is what it passes to the next layer, and the forget gate helps it remember only the relevant things and discard the rest.

### Why the memory does not grow

[Q] [00:40:12] A student asks: if the information becomes enriched, its size has obviously increased, so does that affect the memory cell as well? Does the size of the memory grow?

[A] [00:40:22] The instructor says no: keeping the size down is what the forget gate is for. The instructor recalls the earlier description of a deep feed forward network: mathematically the first hidden layer is a function of the input, $h_1 = f(x)$ [heard: FXI], and the second hidden layer is a function of the first, $h_2 = f(h_1)$. Written out, $h_1$ is itself a function of $x$, so $h_2 = f(f(x))$ [heard: FXA]. The information from earlier layers is already squeezed into the later one. The student says this is understood.

[00:41:21] The instructor returns to the schooling analogy. Moving from class one to class 5, or from first year to fourth year of a BTech, in fourth year a student sits only the exams for fourth year. Nobody goes back and sits the first, second or third year exams again, because what was learned in those years is already included in the fourth-year concepts. So the number of examinations never keeps increasing.

[00:42:04] For example, a student might sit 16 exams across two semesters in one year, 14 in the next, 12 in the next, and 10 plus a project in the final year. The 16, 14 and 12 are already squeezed into the student's knowledge by the final year; the exams are not added up. The same happens in the network: the information from the previous layer is squeezed into this one, so there is no question of the memory size increasing. Rather, the information is squeezed into a smaller space. The student says this is clear.

### Pooling in a CNN: information squeezed into a smaller space

[00:42:53] The instructor says this will become clearer as the course goes on. The instructor recalls the convolutional neural network (CNN) described a few minutes earlier: a convolutional kernel moves across the entire image and collects features from each image patch. After that comes a step called pooling, which reduces the dimension, and the information is enriched into a smaller space. So the size is not increasing; it is decreasing. There are separate pooling approaches, such as taking the maximum value or taking the average of the values. A CNN is built as a convolution layer followed by a pooling layer, then another convolution layer followed by another pooling layer, and so on. This way the information is squeezed and enriched as it moves through the network.

### Are transformers the most efficient model?

[Q] [00:44:10] A student says the instructor showed the list of model types, and what they read is that the transformer is the latest and greatest model so far. Transformers have the largest number of parameters of all the models. Is this the most efficient way of solving problems, or will it evolve further from here?

[A] [00:44:45] The instructor agrees with the point and, since the student has read a little about transformers, answers specifically. There are the ideas of transfer learning [heard: transparent learning] and domain adaptation. Transfer learning is a way of not having to train a transformer from scratch every time. Models like BERT [heard: bar] are already pre-trained on a large corpus. In transfer learning one loads that previously trained model and fine-tunes it for one's own downstream task. So although a transformer has a great many parameters to train, training it from scratch can be avoided by taking a pre-trained transformer such as BERT and fine-tuning it.

[00:45:51] In most cases this mitigates the problem of training a transformer-like architecture from scratch, so one need not worry that every training run updates all those weights and biases. Having said that, transformers consist of many encoder layers and many decoder layers, so they need a considerable amount of computational resources. That is a bottleneck. At present the work is on optimizing the transformer rather than on something new, though nobody can say that nothing new will come.

[00:46:53] New things may well evolve with time, but researchers are concentrating on optimizing existing transformers: reducing their computational time and using their power more effectively. This optimization work is going on across the industry. While doing it, there is a good chance that something more advanced will be invented or discovered: when there is a need to optimize, the work may produce architectures that are simpler than the transformer yet do the same kind of task. For now, the research is about optimization and handling transformers efficiently.

[00:48:06] That is why the course has a topic on the optimization of deep models. Training a deep neural network from scratch on a very big data set takes a lot of time and computational resources. The course will cover how to optimize deep models using different activation functions and different optimization techniques, and how to tune the hyperparameters, which often determine how well a deep model performs. There are several techniques for optimizing deep models, and the class will learn them.

### How much mathematics the course needs

[Q] [00:48:58] A student asks how much mathematics the syllabus, or at least the first few modules, will need, and whether they should cover it in their mathematics classes in the meantime or do something themselves.

[Instructor asks] [00:49:17] Before answering, the instructor asks which four subjects the class is taking this semester.

[Class] [00:49:25] The student answers: machine learning, mathematics, deep learning, and a fourth subject [unclear: the captions give "stSemAIMLstudentsdocs"; probably Introduction to Statistical Methods].

[A] [00:49:32] The instructor says that is good: the class is already learning the basics of machine learning and the foundations of mathematics, and whatever mathematics and basic concepts this course needs are covered in those other subjects. Nothing beyond that is needed.

[Q] [00:49:55] The student asks whether, when the course reaches some mathematics, the instructor will brush it up or give the basic concept.

[A] [00:50:04] The instructor says yes. Mathematics is needed to learn how backpropagation works, that is, how a neural network trains, which the class will do in detail around the fourth module. The basic mathematics needed is partial derivatives. Backpropagation works like this: the weights and biases are already initialized; based on the error function, one takes partial derivatives step by step, propagates them backwards and corrects the weights and biases. That is the mathematics the course requires. The other part is basic matrix operations: matrix multiplication, vectors, and the dot product.

[00:51:05] These will be taught in the mathematics class. Anyone who wants to learn on their own can follow Khan Academy [heard: Khan's Academy] or YouTube videos to brush up on backpropagation and partial derivatives. The chain rule will be needed for partial derivatives, so the class should revise how a derivative is taken with the chain rule.

[00:51:39] The instructor recalls the chain rule. Suppose one wants the derivative of $x$ with respect to $z$, and $x$ is not directly connected to $z$ but goes through $y$. Then one computes

$$\frac{dx}{dz} = \frac{dx}{dy} \cdot \frac{dy}{dz}.$$

The instructor calls this the partial derivative.

[Q] [00:52:10] The student says that, as far as they understand from the mathematics class, calculus comes up only around the eighth module or class, so they may need it before then.

[A] [00:52:28] The instructor says the basic mathematics this course needs the instructor will show in class themself, so there is no need to worry: partial derivatives and backpropagation are things the instructor will do in class.

### Regularization, briefly

[00:52:48] The last part of the course is regularization for deep models. In machine learning one often meets the terms overfitting and underfitting, which the instructor will discuss in a few minutes. Neither underfitting nor overfitting is wanted; the model should be able to deal with both, particularly overfitting. The way to reduce overfitting is a technique called regularization: regularization helps the model mitigate overfitting.

### The course plan, from the handout

[00:53:48] This is how the course progresses across the 16 sessions. The instructor opens the course handout, already open on the instructor's machine. Up to the topic of deep convolutional networks is covered before the mid-semester exam: transfer learning and fine-tuning for transfer learning, in lecture 8, is the last topic in the mid-semester exam.

[00:54:50] The instructor goes through the sessions:

- Session 1 (today): the introduction.
- Session 2: the artificial neuron and the perceptron, what an artificial neural network looks like and what a perceptron is.
- Sessions 3 and 4: linear neural networks for regression and for classification.
- Session 5: deep feed forward neural networks.
- Session 6: convolutional neural networks (CNN).
- Sessions 7 and 8: deep convolutional neural networks. This is the end of the mid-semester portion.
- After the mid-semester exam: recurrent neural networks (RNN), then LSTM [heard: LSD M, LSD], including the gated memory cell that a student asked about.

[00:55:51] The gated memory cell, with its input, output and forget gates, and its structure, is why the instructor avoided answering that question in detail earlier: it comes in session 10, and many concepts are needed before it can be answered. The instructor skipped it on purpose.

- Session 10: LSTM and deep recurrent neural networks [unclear: the instructor says "Deep Neural Networks"; the handout's title for session 10 is Deep Recurrent Neural Networks].
- Session 11: attention, then the transformer.
- Then the vision transformer [heard: Fission transformer], or ViT. There are two types of transformer: the normal transformer, used for NLP (natural language processing) tasks, and the vision transformer, used for computer vision [heard: computer Fission] tasks.
- Then optimization of deep models (the part continues with this item).

### Course notes

- The course has 16 sessions; the mid-semester exam covers sessions 1 to 8, up to transfer learning and fine-tuning (lecture 8).
- The course handout will be shared on the Teams platform for anyone who does not have it.

The part ends mid-walkthrough, as the instructor reaches the optimization topic; part 4 continues with the list of optimization algorithms.

---

## Part 4 of 7 (00:56:51 to 01:19:43)

This part finishes the walk through the course handout (the optimisation algorithms and regularisation at the end of the course), then answers student questions on where the course material is shared, which books and resources to use, and how the exams are run, including a caution about strictly proctored online exams and false positives. The lecture then returns to the slides: the definitions of deep learning (slide 10), the Venn diagram of AI, machine learning, neural networks, deep learning and data science (slide 11), and the short definitions of AI, ML and DL (slide 12). It ends as the instructor starts to explain why deep learning is needed, beginning with what a data set is.

### The end of the course plan (course handout)

[00:56:51] Continuing through the handout, the instructor lists the optimisation algorithms for deep models that come late in the course: AdaGrad [heard: Ada Grad], RMSProp [heard: RMS Pro], AdaDelta and Adam [heard: Adam RMS Pro]. (The handout lists the gradient descent variants as SGD, momentum, Adagrad, RMSProp and Adam.) The course ends with regularisation. That completes the course handout.

### Where course material is shared

[Q] [00:57:20] A student says the course handout section on Taxila [heard: Takshila] has a link that does not work, and asks whether the instructor can share it.

[A] [00:57:32] The instructor shows how the instructor will share material in Teams. In the course's main channel, click on the instructor's name (since the student is in the instructor's class), then on "Shared". The folder is empty for now, but the instructor will post all the instructor's notes, the slides the instructor uses, the course handout and anything else important there. After each class a "Recording" folder appears there with the recording of that class, saved automatically. The instructor will create folders such as "Lecture 1 PPT", "Lecture 1 notes", "Course handout". Posting on Taxila is the job of the teaching assistants (the learning facilitators assigned to the course), who will post the slides and the handout there; the instructor themself posts only in the instructor's Teams channel.

[00:59:49] The instructor asks whether the class has followed the first hour: how the course will progress, the module structure and the evaluation components. [Class] A student says yes.

### How to approach the course: books and resources

[Q] [01:00:31] A student asks how to approach the course now that it is starting: should they focus on the books, or are there other resources?

[A] [01:00:43] The instructor gives two views. For learning beyond the course, there is one very important book, which the instructor calls the Bible of deep learning: *Deep Learning* by Ian Goodfellow (the reference book on slide 5). It is huge, around 1,000 to 1,200 pages, possibly more in the latest edition, but it is the book to refer to for clearing concepts. Beyond that, for anyone who wants to become an expert, there are online lectures: Stanford Online, and the lectures of Andrew Ng [heard: Andrew N.G.]. For brushing up mathematics, Khan Academy [heard: Khans Academy]. For the exam, nothing else is needed: follow the instructor, listen to the instructor's lectures, go through the BITS slides and the instructor's notes. That is sufficient.

### Course notes

- [01:03:17] Exams are pen and paper.
- [01:03:37] Students currently outside India take the exam online; students in India take it at BITS-designated exam centres.
- [01:04:00] Answers are written on paper; students photograph their answer scripts and upload the photos to an exam portal, where the learning facilitators evaluate them. Students in India also hand their scripts to the invigilator. Evaluation and results all happen in the portal.
- [01:05:05] Online exams are strictly proctored. If unfair means are detected, the paper is cancelled, the decision is final, and the instructor cannot help.

### A caution about proctoring and false positives

[01:06:08] The instructor stresses that students taking the exam online, from home or office, are not in an easier position: proctoring is very strict. In a previous semester this happened to one of the instructor's students, a very good student. Because these exams are proctored automatically, there are many false positives. The instructor explains the term, which the class will meet properly in machine learning: an AI detection system may decide that a student has cheated, used unfair means, when in reality the student has not. The system flags a positive (cheating) that is false. So AI systems can produce false positives, and students should be very careful.

[Q] [01:08:43] A student asks how the proctoring system works, and describes their own experience: sitting in a quiet room for such an exam, a garbage collector came by with a loudspeaker, the system detected the noise and stopped the exam, and a human came in, heard the explanation and let the student continue.

[A] [01:09:15] The instructor says that will happen. When the system flags a student, a human proctor may interrupt the exam and ask for an explanation. If the student can explain the case to the proctor, that is fine. If the student knows in advance that, say, garbage is collected at that time, it is good to tell the proctor beforehand that noise may happen. If the student does not know, they can explain when the proctor intervenes. Whatever is within a student's control, they should follow; for what is not, the only way is to talk to the proctors.

### Definitions of deep learning (slide 10)

[01:10:24] The instructor does not go into detail, since the slide has it. Deep learning is a type of machine learning based on artificial neural networks in which multiple layers of processing are used to extract progressively higher level features from data. This is what the lecture has been saying throughout: the features get richer as one moves up the layers. The key point is multiple layers. The slide says a deep network has three or more layers. The instructor recalls that with exactly one hidden layer between the input and output layers there are three layers, the minimum possible architecture for a neural network. When the number of hidden layers increases, it becomes a deep neural network. The minimum is three; there is no maximum. Deep learning gets its name from adding more layers to learn from the data. The purpose of the hidden layers between input and output is to get more, additional information about the features, that is, to learn about the data. The instructor says the instructor will come back to why.

### Where deep learning sits: the Venn diagram (slide 11)

[01:12:26] The instructor asks the class to study the Venn diagram of how these fields relate. Artificial intelligence is the outer circle, the mother of everything. Machine learning is a part of AI, but not the whole of it. Neural networks are a part of machine learning, and deep learning is a part of neural networks. This course studies that innermost area. (The slide adds that AI also includes many approaches that involve no learning at all.)

[01:13:28] So there will be some overlap between this course and the Machine Learning course the class is taking, and this course needs most of the knowledge gained there, because deep learning is a subset of machine learning. Machine learning is the superset: it touches some of the concepts learned here, and whatever is learned here is already within machine learning, plus something more.

[01:13:28] People often confuse machine learning and deep learning with data science, but data science is a different circle. The instructor extends the machine learning circle and the data science circle on the slide. The overlap, marked in green [heard: Martin Green], is machine learning and deep learning; data science also takes in part of AI. The whole data science circle covers parts of machine learning, neural networks, deep learning and AI, plus other things. Those other things include mathematics, statistics, probability, data structures, databases and optimisation. Beyond data science there is still much in machine learning, neural networks, deep learning and AI that data science does not cover, but data science touches all of these. The instructor says these basics must be clear to anyone doing an M.Tech, or people will think they have learned many things without knowing the basics.

### Short definitions of AI, ML and DL (slide 12)

[01:17:39] The instructor reads the generic definitions. Artificial intelligence is the science of making things smart: the aim is to make machines perform human tasks (the slide's example is a robot cleaning a room). Machine learning is an approach to AI: the machine learns to perform tasks through learning by experience. Deep learning is a technique for implementing machine learning to recognise patterns, and the instructor stresses "recognise patterns" as the important part.

### Why deep learning is needed: starting from a data set

[01:17:39] The instructor raises the question: if almost everything can be done with machine learning, why is deep learning needed at all? The instructor says this is very important, and the instructor will now explain why DL is needed beyond ML, along with the basics of the learning process.

[01:18:41] The instructor starts from a data set, using database tables, which the class already knows. In a schema there are entities, and entities have attributes. In plain terms, entities are tables and attributes are the columns of the tables. To explain it to a non-technical person, one would say there are tables and each table stores a particular kind of information; a table is part of some schema, and its columns are its attributes.

[01:19:43] The instructor draws an analogy with object-oriented programming: entities are like classes, and attributes are like the class members. Just as the members determine how a class behaves, the attributes determine what an entity is about. For example, if the entity (table) is a student, the student table will have the student ID, the name of the student, and so on. The part ends here, mid-sentence, as the instructor lists the columns of the student table.

---

## Part 5 of 7 (01:17:39 to 01:37:11)

This part opens on the definitions of AI, machine learning and deep learning (slide 12) and the question of why deep learning is needed at all. The instructor then leaves the slides and builds the idea of a dataset from database tables and object-oriented classes: entities, attributes, instances, and how these become a dataset and its features. Features are shown for three kinds of data: tables, text and images, with a note on how many features an image has. The rest of the part is a worked example on house prices in three locations, used to introduce the notation x_i and y_i, supervised learning, the prediction y-hat, holding back a record to test the model, the error between prediction and actual value, and how that error changes the model's parameters. From about 01:18 the instructor appears to be explaining on a board rather than from a slide; no slide matches that material directly.

### AI, machine learning and deep learning (slide 12)

[01:17:39] The instructor reads the general definitions on slide 12. Artificial intelligence is the science of making things smart; its aim is to make machines perform human tasks. Machine learning is an approach to AI: the machine learns, or performs tasks, through learning by experience. Deep learning is a technique for implementing machine learning to recognise patterns, and the instructor stresses that recognising patterns is the important part. The instructor then raises a question: if almost everything can be done with machine learning, why is deep learning needed at all? The instructor says this is very important and that the instructor will explain it, starting with the basics of the learning process and why both DL [heard: EL] and ML are needed.

### Datasets, from database tables and classes

[01:18:41] The instructor starts from what the class already knows about databases. A schema has entities, and each entity has attributes. In layman's terms, thinking along the lines of a schema, the entities are the tables and the attributes are the columns of the tables. To explain this to a non-technical person, one would say that there are tables and each table stores a particular kind of information. A table is part of some schema.

[01:19:43] The instructor draws a second analogy with object-oriented programming. The entities are like classes, and the attributes are like the members of those classes. The members of a class determine how the class behaves; in the same way, the attributes determine what the entity is about. For example, if the table, or entity, is Student, it will have the student ID, the name of the student,

[01:20:44] the roll number, which course the student is doing, what qualification the student has, and in which organisation the student works. These are all student-related information.

An instance here is a record: the information about one student. It is called an instance because this record, or object, holds information about one particular student, and that information is enough to conclude that this student belongs to the entity. Whatever the attributes of the entity are,

[01:21:45] the instance follows those attributes, those characteristics. In the same way, instantiating a class means defining an object, and that object carries all the properties of the class. The object's behaviour can be modified, and records can be modified too. The constraint is that an object cannot be modified in a way that loses the features of the members, or attributes, of its class. Likewise, nothing can be inserted into the database that does not keep to the constraints of the attributes.

### Datasets and features

[01:22:46] The instructor says this much is known from earlier study. Now picture a table holding a great deal of information, several hundreds or thousands of records about one theme. In machine learning terms, that is a dataset. The attributes that define the contents of the dataset, and which uniquely identify its contents, are known in machine learning as the features.

[01:23:46] So, from the dataset's point of view, the columns are the features: the features are the columns present in the dataset.

The instructor then anticipates an objection: does this mean machine learning and deep learning only process tabular data? The answer is no. Then what are the features for other data? The instructor takes an NLP task with the sentence mentioned at the start of the class, "I love to learn deep learning". What are the features there? Or take the image of a dog, also mentioned earlier: what are its features? Neither fits the definition just given, that the columns are the features, because a dataset does not always have to be in tabular form.

[01:24:50] In tabular data, the columns are the features. In NLP, or word processing, the individual words, called tokens, are the features. In images, each pixel is a feature.

[01:25:50] It follows that when machine learning is used for an image task, the number of features is very, very large. If the image is 224 by 224 [heard: 224 plus 224], imagine the number of pixels in it (224 x 224 = 50,176 per channel), and each pixel carries some meaningful information about the whole image. In the table, the columns carried the information about the dataset. An image is made up of a great many pixels, and the pixels together form the image. The meaningful information in an image is in its pixels:

[01:26:54] each pixel carries part of the information, and that is why the pixels are the features. In the same way, in an NLP task each word or token is a feature, because each carries some information about the sentence; the information captured from the sentence is located in its words.

### How a learning algorithm works: inputs, training, output

[01:26:54] The instructor outlines how a normal deep learning algorithm works. Certain inputs are given to the algorithm. Based on these inputs,

[01:27:57] the model learns [unclear: "Wa. Model we learn"]. This learning phase is called training. Then the model gives an output.

### Worked example: predicting house prices

[01:27:57] The instructor asks the model to predict the housing price for a particular location.

[Instructor asks] What could the features be for that?

[Class] [01:28:41] Students call out size [heard: chize], area, and price.

[01:28:44] The instructor agrees and keeps the example small. By "area" the instructor means the location. The training data has three locations, Dum Dum, Garia [heard: Goria] and Jadavpur (neighbourhoods of Kolkata), with sizes of 800, 750 and 1100 square feet, and so on. For each there is a price per square foot: 800, 1200 and 1500 rupees per square foot. As a table:

| Location | Square feet | Price per square foot (rupees) |
|---|---|---|
| Dum Dum | 800 | 800 |
| Garia | 750 | 1200 |
| Jadavpur | 1100 | 1500 |

[01:29:47] This is the training data, with three locations. The features are the location (or area) and the number of square feet required; from these comes the price per square foot. Now the instructor gives the system a new location, call it A, and a number of square feet, call it B, and the system tries to predict the price per square foot for that location, given how much space is required [heard: regret]. That, the instructor says, is what prediction is about.

### Notation: features x_i, labels y_i

[01:29:47] The features (location, square feet, and so on) are written as x's. [01:30:54] Here there are two features, so they are x_1 and x_2; in general, x_i. The labels are written y. There are three records here, so y_1, y_2, y_3. So the features are x_1 and x_2, written x_i in general, where i runs from 1 to n, with n = 2 because there are two features, location and square feet. The labels [heard: Lebens, levels] are the final thing to be predicted, the y's. There are three labels,

[01:31:58] that is, three values to be seen: y_1, y_2, y_3 are the labels.

### Supervised learning and the prediction y-hat

[01:31:58] The input is x_i, and the model learns from x_i and y_i, so the pairs (x_i, y_i) are the input: the dataset given to the model includes the labels as well. This is called supervised learning: the features and the labels are both given while training the algorithm. A set of (x_i, y_i) pairs is fed into the model, the model learns from them, and then it tries to predict something,

[01:33:00] written y-hat. For example, for a new location the price is unknown: that value is y-hat, the thing being predicted.

### Holding back a record to test the model

[01:33:00] The instructor then looks at it another way, and asks the class to follow carefully. The dataset already has two features and three records. Although the third value is known, the instructor will not send it for training: the instructor truncates the dataset, so that of the three records available, only two are sent to the model in (x_i, y_i) form.

[01:34:02] The model comes up with some equation, some function. The instructor writes that y-hat is a function of x and y: \hat{y}_i = f(x_i, y_i), because that is what was given as input. (The instructor writes the inputs of the function as x_i and y_i; in the usual notation the learned function takes x as input, \hat{y} = f(x), with the labels used only during training.) Substituting values into this equation gives a value of \hat{y}_i, since all the values it needs are already known.

[01:35:05] That value is the prediction. Nothing else is given: two inputs, meaning two records, go into the model, and whatever equation it forms after learning is f. Substituting known values into the final equation gives \hat{y}_i.

Say the prediction comes out as 1200. Now the instructor reveals what was held back:

[01:36:05] the actual value was 1500, but the model predicted 1200. From the two earlier records it predicted 1200, though the instructor already had the true value and kept it out on purpose, to test how the model would perform. Comparing the prediction \hat{y}_i with the original y_i shows a deviation of 300 rupees in the price per square foot.

### Using the error to adjust the parameters

[01:36:05] Not satisfied with this prediction, the instructor tells the model that the error is 300, and that based on this error

[01:37:11] it must modify its learning: it must change its parameters [unclear: "Baptists", most likely "parameters"], which ensures that the equation f is modified. The equation obtained at first is changed, but not completely: the form of the equation is fixed for a particular model, and only the parameters change. For example, suppose the equation obtained for y-hat is \hat{y} = 3x_1 + 2x_2 + x_0.

(The part ends here, mid-explanation, just after this example equation is written; part 6 continues it.)

---

## Part 6 of 7 (01:38:15 to 02:00:11)

This part finishes the instructor's worked example of how a machine learning model trains, using the house price (price per square foot) example begun in part 5. The instructor explains that training changes only the parameters (the coefficients) of a fixed model equation, compares it to teaching a child to write the letter A, and defines the mean squared error with a three-record example. The instructor then says why deep learning is needed (very many features, patterns, nonlinearity) and how training a network with many hidden layers works backwards from the output, layer by layer, which is back propagation. It ends with a student's question on whether errors are computed for each hidden layer. No slide is clearly on screen in this part: the instructor appears to be writing and drawing on the screen (a whiteboard or annotations), and at 01:52:54 the instructor scrolls back to the neural network drawing the instructor made earlier. The ideas match slides 32 (objective function, loss function), 33 (learning algorithms) and 35 to 36 (parameters, training a model).

### Using the error to change the coefficients

[01:38:15] The part opens mid-example (carried over from part 5). The values of the features X1 and X2 for the third record are already known, along with the bias term, so the instructor substitutes them from the data set into the model's equation and gets a predicted value. The prediction differs from the actual value by 300 points (the actual price per square foot was 1500 and the model predicted 1200, as set up in part 5). What can be done about this error? A given algorithm always follows the same form of equation, so the only thing in the instructor's control is to change the coefficients of that equation.

[01:39:17] When the instructor says "you have got an error, go back and change the parameters", the parameters are the coefficients of the original model equation. The instructor changes the coefficients gradually and checks each time whether the predicted value of Y is coming close to 1500. Once it comes very close and the error margin has shrunk, the instructor is satisfied with the training. That is what training means.

### Analogy: teaching a child to write the letter A

[01:39:17] The instructor compares training to teaching a child to write the letter A. There is a sample A to follow: the teacher knows what an A looks like and what it does not look like. The child starts from some first attempt.

[01:40:19] The child makes progress gradually. Because the teacher already knows what the ideal A looks like, the teacher can compare the child's output with the ideal, and the difference is the error. The teacher then tries to change how the child writes, and at some point the child's A comes closer and closer to the actual A. Then the teacher stops, is satisfied, and moves on to B. The same thing happens in a model: it starts with some random coefficients and adjusts them.

### Why the form of the equation is fixed for an algorithm

[01:41:23] The instructor explains why the instructor keeps saying the equation is fixed for a particular algorithm. As the instructor said at the start of the class, the instructor's teaching style may differ from that of the other eight professors teaching the course: they all teach the same content, each in a different way. In the same way, machine learning can make a prediction in different ways, and those different ways are the different algorithms. All of them try to find the price per square foot, but each does it differently, and each algorithm has its own specific form of equation.

[01:42:28] So when a particular algorithm is used, the form of its equation cannot be changed; only its parameters can. Here the parameters are the coefficients. The model in the example is linear because the powers of X1 and X2 are of degree one, so this is the equation of a linear model. The model as a whole cannot be changed, only its coefficients or parameters. Back to the analogy: a teacher can adjust their own teaching style a little but cannot swap it for someone else's.

[01:43:30] In their own way the teacher gives the child feedback, and the child comes close to the actual A, which is why the error matters. In the example the error is 300. Knowing this, one can tell by how much the coefficients must change to bring the prediction closer to 1500. Progressing like this over and over is training: machine learning training is trying to minimise the loss.

### The mean squared error, with a worked example

[01:43:30] As an example of a loss function the instructor gives the mean squared error [heard: "mean squared data"].

[01:44:36] For one record the error is the difference between the predicted value y-hat and the actual value y, and squaring it gives the squared error, (y-hat minus y) squared. With N records, i runs from 1 to N; add up the squared errors and divide by N to get the mean squared error, the mean of all the squared errors:

MSE = (1/N) * sum over i = 1 to N of (y-hat_i - y_i)^2

[01:44:36] The instructor's example has three records with actual values y and predicted values y-hat:

- Record 1: actual y = 3, predicted y-hat = 3.2.
- Record 2: actual y = 2, predicted y-hat = 1.9.
- [01:45:37] Record 3: actual y = 5, predicted y-hat = 4.7.

The records can have any number of features; those do not matter here, only the y values and what the learning algorithm predicted. The sum adds the error for each record, for i = 1, 2, 3: (3.2 - 3)^2 + (1.9 - 2)^2 + (4.7 - 5)^2.

[01:46:40] There are three instances, so N = 3, and the sum is divided by 3. That value is the mean squared error. (The instructor does not work out the number: it is (0.04 + 0.01 + 0.09) / 3 = 0.14 / 3, about 0.047.)

### The objective: minimise the error

[01:46:40] This is the error function, and it gives some value, but the aim is to reduce the error, so the error function is also the objective function. The objective of any machine learning algorithm is this: there is an error function that measures the error between the actual and the predicted values, and the objective of training is to minimise that error with each training step. After computing the error the instructor changes the parameters of the algorithm (the instructor corrects themself: not the algorithm itself, its parameters) so that

[01:47:43] in the next iteration y-hat comes closer to y. When the error is within some epsilon, for example 0.001, the instructor stops and says the result is satisfactory: the model has learned enough. These are the basics of machine learning.

### Why deep learning is needed

[01:47:43] Deep learning recognises patterns. When it is given an image, there is no table of raw data like the house price example. As the instructor said earlier, the pixels are the features of an image. By going through the pixels (the features), the network learns which features are more important.

[01:48:45] For example, to detect the eye of a cat, or the tail of a cat, in an image: which pixels matter most for finding the tail of the cat, or the eye of a dog? Those pixels are the important features and have to be extracted somehow. The error arises the same way: the tail looks one way but the system detected something else, so one goes back, makes changes and checks again. The idea in deep learning is to recognise the pattern: what the eye of a dog looks like, what the tail of a cat looks like, what the colour pattern in dog images is.

[01:49:46] The feature set is also far larger and more complex: it has many more dimensions. Even a 224 by 224 image has 224 x 224 features [heard: "224 plus 224"], one per pixel (50,176). A table with that many columns is hard to imagine. As the instructor said earlier, in text each word is a feature, so think how many distinct words there are in a paragraph: the feature space is very large in the world of words and in the world of vision. Ordinary machine learning problems have perhaps 200, 300 or 500 features, not more. When there are this many features, a model cannot simply go through the features one by one, update and learn.

[01:50:46] Instead it has to understand the pattern and generalise from it [heard: "extrapolate"]: what important information it is getting from these pixels. That is why deep learning is needed. The first reason is that real life has very many features. A second reason is nonlinearity: data in real life is not always linear. What linearity and nonlinearity mean will be covered in the next class; for now, remember that deep learning is needed to handle nonlinearity in the data, to handle a lot of features, and to recognise patterns in complex data sets, which is why it is used over

[01:51:50] machine learning. These are the reasons for studying deep learning.

### Training a neural network: back propagation

[01:51:50] How a machine learning model trains is important, and the same idea is used to train deep learning models. In a neural network, though, there is not a single layer: there are many hidden layers, and the parameters of every hidden layer have to be updated, so it is a long process. Suppose there are three or four hidden layers and the output is not as expected. The instructor scrolls back to the neural network the instructor drew earlier in the class.

[01:52:54] In that drawing, the output is not satisfactory: the network gives y-hat and it deviates from the actual y. A loss function says how much y-hat deviates from y. The parameters then have to be updated: first the last hidden layer H_N, then H_(N-1), then H_(N-2), and so on until H_1, and then the input side. Then the network learns again, which means one more feed forward pass. Making these adjustments, layer by layer from the output backwards, is back propagation. In the machine learning example the instructor adjusted the prediction directly by changing the parameters of a single equation, but in a neural network that cannot be done directly.

[01:53:56] It has to be done step by step because of the hidden layers in between. The way the network was built explains why: each hidden layer is a function of the previous layer. So the later layers are adjusted first, and only then the earlier ones. That is why it is called back propagation: the network computes forwards but is updated in the opposite direction. This also shows why the vanishing gradient problem can arise, and why long-term dependency becomes a problem, when there are many hidden layers: in a very deep network one has to go backwards and change a great many parameters,

[01:54:59] that is, many weights and biases in each hidden layer, before reaching the input. After that the network feeds forward again, computes the output again, and checks how far the new y-hat is from the ideal y, using the loss function. The main objective in any machine learning or deep learning algorithm is to minimise the error, so the objective function is the error function. The more the error is minimised, the more successful the model.

### Questions on parameters and hidden layers

[Q] [01:55:49] A student says that for the house price example with features X1 and X2 it seems simple: work out the error and adjust until it meets the criteria. [The question is cut off; the instructor answers on the fixed form of the model.]

[A] [01:56:11] The instructor repeats the one point to remember: each machine learning algorithm has its own form. Linear regression is one algorithm, and the course will also cover linear neural network models. In linear regression the hypothesis is h_theta(x) = theta_0 + theta_1 x_1 + theta_2 x_2 + ... + theta_n x_n. That is how the instructor wrote the equation, 2 x_1 + 3 x_2 plus a bias term, say 1, because there were two features x_1 and x_2. (In part 5 the instructor gave the example equation as 3 x_1 + 2 x_2 + x_0; the coefficients are swapped here, which does not affect the point.) This was the y-hat, and the pattern of the equation cannot be changed: all linear equations take the same form.

[01:57:13] For example, when drawing a circle, the basic equation of a circle cannot change. Every straight line follows y = mx + c; if the equation departs from that, it is no longer a straight line. Changing m and c changes the orientation (and position) of the line, but it is still a straight line. In the same way, for a fixed model one can change only its orientation, not its basic character, which is why only the parameters can change. Changing the parameters is what training does whenever there is a deviation.

[01:58:11] One changes the parameters and checks whether the error has gone down. It can also happen that linear regression itself cannot solve the problem; then one changes the algorithm.

[Q] [01:58:30] The student confirms that here the parameters are changed to reach the best solution, the one with the smallest error, and the instructor agrees. The student then asks about hidden layers: suppose there are layers H1, H2, H3 and H2 already gives exactly the right information with no error. What happens to it during back propagation?

[A] [01:58:55] The instructor says errors are not computed for each hidden layer. Errors are always computed at the output layer. There is no way to know whether a particular hidden layer is right, because there is no information about the hidden layers: the data set holds only the values of X and Y. So one cannot check whether a hidden layer gives an answer that is correct or error-free. The error is always calculated at the output, by comparing

[01:59:39] the ideal y with the predicted y, and there is no other way to learn exactly which parameters the hidden layers have learnt. That is why neural networks are often called a black box: what exactly each hidden layer has learned cannot be found out, only what the final output is. Then the hidden layers are adjusted; since each hidden layer is a function of the previous layer, they are adjusted along the way without knowing exactly what parameters they learned.

[02:00:11] The student says okay. The part ends here, at the close of this exchange.

---

## Part 7 of 7 (02:00:14 to 02:19:41)

The last part of the first class. It opens in the middle of the instructor's answer on why a neural network is called a black box, then takes a run of student questions on what a "model" is, what training means and what parameters are. The instructor sketches a small neural network with two inputs and a linear neuron, explains why non-linearity is needed and that the activation function (next class) brings it in, then goes quickly through the remaining slides: the performance-versus-data graph (slide 16), the timeline (slide 17), the applications and breakthroughs (slides 18 to 26), with a question on ChatGPT; the four core components of a deep learning problem, with mean squared error and binary cross entropy written out as loss functions (slides 28 to 36); and the kinds of learning problems (slides 38 to 40). The class closes with a preview of the next class.

### Why the hidden layers are not checked one by one (continued)

[02:00:14] Continuing the answer to a student's question from the previous part, the instructor says the question of whether one particular hidden layer is giving a better result does not arise. At no point does one get the information of what a hidden layer is predicting. One gets only the final output, and in the supervised setting that final output is compared with the ground truth in the data set. Based on that deviation, the error is back-propagated as the instructor showed earlier: layer by layer, in the backward direction, the weights and biases of the hidden layers are modified. Mathematically one can check the parameters, but in reality, with many instances and many hidden layers, libraries such as scikit-learn [heard: Sdlc learn] do this automatically at run time. In class the problems will be done mathematically and the class will modify the parameters by hand, but in real life that is not possible.

[02:01:15] The student says it is clear.

### What a model is, and what training means

[Q] [02:01:28] A student refers to the previous slide, where there were several features and two were chosen for the house-price example: size and location (area). When those two are passed to a function such as the linear regression function, the instructor uses the word "model". What exactly is the model?

[A] [02:01:54] The model is the equation itself. Mathematically speaking, this equation is the model.

[Q] [02:02:06] The student asks whether the equation is derived by the algorithm and the parameters.

[A] [02:02:13] Yes: the objective of the algorithm is to find the correct equation. In any machine learning or deep learning algorithm, one equation is found. A model, mathematically, is nothing but maths: it is an equation.

[Q] [02:02:43] The student asks how the equations written as f(h), f(h1) and so on [unclear: the hidden-layer functions from the earlier slide] are modified.

[A] [02:02:54] There are several algorithms for this. For regression there is gradient descent, which modifies the parameters; the class will learn these equations as it goes through the algorithms. In neural networks the same thing is achieved with back propagation.

[Q] [02:03:19] The student sums up: as a developer, the objective is to pass the features in and choose an algorithm, which produces one mathematical equation, called the model, and the model should have a minimal error rate. So when one says "training the model", is it the equation that is being trained?

[A] [02:03:37] Exactly. Training the model means, mathematically, fine-tuning the parameters of the equation.

[Q] [02:03:56] The student asks whether the same happens in deep learning.

[A] [02:03:59] Exactly the same thing happens there. The instructor says the instructor is giving a brief overview of machine learning so that the class understands the training process. The instructor will not teach these things again and again, but without the fundamentals of how a model is trained, deep learning cannot be understood. Fundamentally, one is modifying the equation by changing its parameters. The instructor says these were very good questions.

### Parameters: coefficients and weights and biases

[Q] [02:04:41] Another student asks whether "parameters" means the coefficients.

[A] [02:04:45] Yes. In neural network terms, parameters means weights and biases, which the class will learn about in the next class. In machine learning the coefficients are modified; there are other kinds of parameters in nonlinear models, which the instructor does not go into. Broadly: in machine learning training modifies the coefficients, and in deep learning it modifies the weights and biases. That is what training is all about. A given algorithm has a structured equation, and training modifies that equation, its weights and biases or its coefficients depending on the algorithm, fine-tuning it again and again to minimise the error.

[02:05:21] So, in strict terms, machine learning is an optimisation problem. The objective is to minimise the objective function, that is, to minimise the error [heard: minimize data]. In deep learning that minimisation is done by modifying the weights and biases.

### A first sketch of a neural network and the linear neuron

[02:05:21] The instructor draws what a neural network looks like, to be done properly in the next class. With two inputs, one hidden layer and an output, each layer is connected to the next (every neuron to every neuron of the next layer). The inputs are x1 and x2, and the network produces the prediction y bar (y-hat). So for two features this kind of structure is used to predict y bar.

[02:06:24] The neurons are assigned weights. Initially the weights are randomly initialised, and the training then modifies them. The neuron follows an equation of the form

y bar = w1 x1 + w2 x2 + b

where b is the bias (the instructor also writes the bias as a weight on a constant input x0). This is the linear neuron model [heard: Linear Neural Model]. In general it comes down to

y bar = sum over i = 0 to n of w_i x_i, or equivalently sum over i = 1 to n of w_i x_i + b.

The instructor says a neural network is nothing more than this at its core [unclear: "Neural Networks, nothing in CS still"].

### Why non-linearity is needed: the activation function

[Q] [02:07:59] A student asks a basic question: when one says linear, does that mean that on a graph the line never bends?

[A] [02:08:09] Yes, but in a neural network this will not stay so, and the reason comes in the next class. One of the major uses of a neural network is to introduce non-linearity. The equation is inherently linear, but for certain reasons that much linearity is not wanted, so some non-linearity is introduced into the equation using something called the activation function, taught in the next class. As the student said, a linear equation gives nothing beyond a straight line. That is not enough, because real data is not always linear. A decision boundary has to be constructed, and some data points cannot be separated by a plain straight line; a curved decision boundary may be needed (the instructor draws one). So the equation must be equipped with some non-linearity, and that is what the activation function does. The equation is inherently linear, and the activation function brings in non-linearity.

### Why deep learning: performance against data (slide 16)

[02:09:22] On the graph on slide 16 (which the instructor says the instructor has annotated heavily), the performance of traditional machine learning rises only a little and levels off. With neural networks the performance increases many times over: the curves for a small, a medium and a large neural network rise higher and higher. Performance here means accuracy. Compared with normal machine learning, even a small neural network increases performance many fold. That is why deep learning is needed.

### Timeline and applications (slides 17 to 26)

[02:10:25] The timeline on slide 17 shows how deep learning architectures [heard: deep Linear architecture] evolved over the years. It is self-explanatory and the class can go through it themselves.

[02:10:25] There are many applications (slides 18 to 26). These will come up during the course, because while learning each topic there will be code demonstrations, and then the class will see the many different applications of deep learning. The slides are theoretical and self-explanatory: object detection, machine translation, AlphaGo, stock price prediction, voice recognition, and then ChatGPT. To understand the principles of these language models, one needs to understand transformers, because transformers are the building blocks of all large language models [heard: any kind of elements]. All of these are applications of deep neural networks. Beside each application the slide names the kind of neural network used, and the class can go through those.

[Q] [02:12:14] A student asks whether deep learning can be said to be the same as the ChatGPT model: one gives an input to a fully trained model.

[A] [02:12:28] Not exactly. Fundamentally it works on deep neural networks, but more precisely it works on transformers (the instructor says transformer encoders). Transformers are themselves an outcome of deep neural networks, so indirectly deep neural networks are the basis of any language model such as ChatGPT. Deep neural networks evolved over the years through many forms into transformers, and transformers then became the building block of language models like ChatGPT.

### The core components of a deep learning problem (slides 28 to 36)

[02:13:16] Slide 28 lists the data, the model, the loss (objective) function and an algorithm to adjust the model's parameters to optimise the error. The instructor says the instructor has already taught this: the instructor teaches with pen and paper, and it lines up with the slide material by itself.

[02:13:16] On features and labels (slides 29 and 30): the instructor has already explained the label (target) with an example. The table on the slide shows what features look like: bedrooms, location, square feet and an ID are the features, the X's, and the target is the Y.

[02:13:16] The objective function (slide 32) is the error function. The instructor recalls the objective function the instructor gave earlier, mean squared error:

MSE = (1/N) * sum over i = 1 to N of (y_i - y bar_i)^2

(the instructor says "one by N root over" while writing it [unclear: the instructor may have written it with a square root, which would be root mean squared error]).

[02:14:21] Another objective function, very commonly used for classification in deep neural networks, is binary cross entropy [heard: bc]:

BCE = -(1/N) * sum over i = 1 to N of [ y_i log(y bar_i) + (1 - y_i) log(1 - y bar_i) ]

(the loss for one example, summed over the examples and divided by N). These are different loss functions.

[02:15:22] In regression the first loss function is minimised; in classification, the second. The objective is to minimise these loss functions; they are the objective functions. All of this will be covered in detail.

[02:15:22] Learning algorithms (slide 33): gradient descent [heard: GUDDI and descent]. Someone asked earlier how the parameters get updated; gradient descent is an algorithm the class will learn for updating the parameters, the weights and biases. Gradient descent is also used in neural networks, through back propagation, to modify the weights and biases.

[02:15:22] How to create a model (slides 35 and 36): build a model, check whether it is good enough, otherwise get feedback, update the parameters (update the model), and repeat until the error is small enough. The class has already seen this. Training the model is nothing more than this loop of finalising the parameters. If the class goes through the lecture once more, it will be clear what training means.

### Kinds of learning problems (slides 38 to 40)

[02:16:24] Supervised learning, already discussed: both the x_i and the y_i, the features and the labels, are given as input. In unsupervised learning only the x_i are given, not the y_i, and the model is asked to find what pattern the data follows; it is not told the labels, which is why it is unsupervised.

[02:17:25] Reinforcement learning is a separate subject, taught next semester. It is a trial and error method, also called a reward and punishment method, used to minimise the error. This course focuses mainly on supervised learning. To remember: in unsupervised learning the model is given only the X's (features) without the Y's (labels); in supervised learning both the features and the labels are input, as in the example shown.

[02:17:25] Regression and classification come later; their objective functions were shown above. In regression the predictions are continuous values; in classification the predictions are discrete. That is the primary difference, to be covered in more detail.

### Next class

[02:18:28] The instructor closes the class. The next class starts on deep neural networks proper: the perceptron and how an artificial neural network (ANN) works. Meanwhile the class should go through this lecture.

### Course notes

- [02:18:28] The recording can be watched again.
- [02:18:28] How to reach the instructor with problems is written in the communication channel; follow what is posted there.
- [02:12:11] The instructor has another class shortly after this one, so the last questions were kept short.

The part ends at the close of the lecture; nothing is cut off.
