## Part 3 of 7 (00:37:17 to 00:55:51)

Deep Neural Networks, week 1, held 2026-10-25. This part is mostly questions from the class during the overview of the course's module structure (slide 4). The instructor finishes a short answer on the memory cell of an LSTM: what its input, forget and output gates do, and why the stored information does not grow as it passes through the layers, with a schooling analogy and pooling in a CNN as a second example. Then come questions on whether transformers are the most efficient model (answered with transfer learning and the research on optimising transformers) and on how much mathematics the course needs (partial derivatives, the chain rule, matrix and vector operations). The instructor then explains regularization briefly and walks through the course handout session by session, up to optimization (session 14). The part starts mid-answer and ends mid-walkthrough.

### The gates of the LSTM memory cell (slide 4)

[00:37:17] This continues the answer to a student's question from the previous part about the memory cell of an LSTM (long short-term memory network) and how large it is. The instructor has just named the three gates: the input gate, the forget gate and the output gate. The input gate determines how much information enters the next hidden layer. Each gate has its own mechanism for deciding this, because as information is propagated through the hidden layers it becomes enriched.

[00:37:17] To explain "enriched", the instructor uses schooling. A child starts school in standard one and is promoted class by class. By class 10 the child has a lot of information: knowledge is gained gradually going up through the classes.

[00:38:10] A student remarks that the size of the information has increased. The instructor says he will come to that.

[00:38:16] In the same way, the first hidden layer [heard: fast hidden layer] has less information. Moving sequentially through the network, the information becomes more enriched, so on reaching the output there is a lot of information. In machine learning terms this is an enriched feature. The initial layers do not hold much information, but as the network learns and the data moves through the hidden layers, the information becomes richer. If a memory cell is attached to each of these layers, it gradually stores more and more of the relevant information from the previous layer, because the forget gate is already forgetting what is not so relevant.

[00:39:17] So by the final layer, the forget gate [heard: forget rate gate] has discarded most of the irrelevant information, and only the most meaningful and useful information is passed out of that layer. The output gate propagates the enriched information to the next layer. In short: the input is what the cell gets from the previous layer, the output is what it passes to the next layer, and the forget gate helps it remember only the relevant things and discard the rest.

### Why the memory does not grow

[Q] [00:40:12] A student asks: if the information becomes enriched, its size has obviously increased, so does that affect the memory cell as well? Does the size of the memory grow?

[A] [00:40:22] The instructor says no: keeping the size down is what the forget gate is for. He recalls the earlier description of a deep feed forward network: mathematically the first hidden layer is a function of the input, $h_1 = f(x)$ [heard: FXI], and the second hidden layer is a function of the first, $h_2 = f(h_1)$. Written out, $h_1$ is itself a function of $x$, so $h_2 = f(f(x))$ [heard: FXA]. The information from earlier layers is already squeezed into the later one. The student says this is understood.

[00:41:21] He returns to the schooling analogy. Moving from class one to class 5, or from first year to fourth year of a BTech, in fourth year a student sits only the exams for fourth year. Nobody goes back and sits the first, second or third year exams again, because what was learned in those years is already included in the fourth-year concepts. So the number of examinations never keeps increasing.

[00:42:04] For example, a student might sit 16 exams across two semesters in one year, 14 in the next, 12 in the next, and 10 plus a project in the final year. The 16, 14 and 12 are already squeezed into the student's knowledge by the final year; the exams are not added up. The same happens in the network: the information from the previous layer is squeezed into this one, so there is no question of the memory size increasing. Rather, the information is squeezed into a smaller space. The student says this is clear.

### Pooling in a CNN: information squeezed into a smaller space

[00:42:53] The instructor says this will become clearer as the course goes on. He recalls the convolutional neural network (CNN) described a few minutes earlier: a convolutional kernel moves across the entire image and collects features from each image patch. After that comes a step called pooling, which reduces the dimension, and the information is enriched into a smaller space. So the size is not increasing; it is decreasing. There are separate pooling approaches, such as taking the maximum value or taking the average of the values. A CNN is built as a convolution layer followed by a pooling layer, then another convolution layer followed by another pooling layer, and so on. This way the information is squeezed and enriched as it moves through the network.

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

He calls this the partial derivative.

[Q] [00:52:10] The student says that, as far as they understand from the mathematics class, calculus comes up only around the eighth module or class, so they may need it before then.

[A] [00:52:28] The instructor says the basic mathematics this course needs he will show in class himself, so there is no need to worry: partial derivatives and backpropagation are things he will do in class.

### Regularization, briefly

[00:52:48] The last part of the course is regularization for deep models. In machine learning one often meets the terms overfitting and underfitting, which he will discuss in a few minutes. Neither underfitting nor overfitting is wanted; the model should be able to deal with both, particularly overfitting. The way to reduce overfitting is a technique called regularization: regularization helps the model mitigate overfitting.

### The course plan, from the handout

[00:53:48] This is how the course progresses across the 16 sessions. The instructor opens the course handout, already open on his machine. Up to the topic of deep convolutional networks is covered before the mid-semester exam: transfer learning and fine-tuning for transfer learning, in lecture 8, is the last topic in the mid-semester exam.

[00:54:50] The instructor goes through the sessions:

- Session 1 (today): the introduction.
- Session 2: the artificial neuron and the perceptron, what an artificial neural network looks like and what a perceptron is.
- Sessions 3 and 4: linear neural networks for regression and for classification.
- Session 5: deep feed forward neural networks.
- Session 6: convolutional neural networks (CNN).
- Sessions 7 and 8: deep convolutional neural networks. This is the end of the mid-semester portion.
- After the mid-semester exam: recurrent neural networks (RNN), then LSTM [heard: LSD M, LSD], including the gated memory cell that a student asked about.

[00:55:51] The gated memory cell, with its input, output and forget gates, and its structure, is why the instructor avoided answering that question in detail earlier: it comes in session 10, and many concepts are needed before it can be answered. He skipped it on purpose.

- Session 10: LSTM and deep recurrent neural networks [unclear: he says "Deep Neural Networks"; the handout's title for session 10 is Deep Recurrent Neural Networks].
- Session 11: attention, then the transformer.
- Then the vision transformer [heard: Fission transformer], or ViT. There are two types of transformer: the normal transformer, used for NLP (natural language processing) tasks, and the vision transformer, used for computer vision [heard: computer Fission] tasks.
- Then optimization of deep models (the part continues with this item).

### Course notes

- The course has 16 sessions; the mid-semester exam covers sessions 1 to 8, up to transfer learning and fine-tuning (lecture 8).
- The course handout will be shared on the Teams platform for anyone who does not have it.

The part ends mid-walkthrough, as the instructor reaches the optimization topic; part 4 continues with the list of optimization algorithms.
