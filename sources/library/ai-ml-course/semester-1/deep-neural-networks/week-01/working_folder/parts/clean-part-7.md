## Part 7 of 7 (02:00:14 to 02:19:41)

The last part of the first class. It opens in the middle of the instructor's answer on why a neural network is called a black box, then takes a run of student questions on what a "model" is, what training means and what parameters are. The instructor sketches a small neural network with two inputs and a linear neuron, explains why non-linearity is needed and that the activation function (next class) brings it in, then goes quickly through the remaining slides: the performance-versus-data graph (slide 16), the timeline (slide 17), the applications and breakthroughs (slides 18 to 26), with a question on ChatGPT; the four core components of a deep learning problem, with mean squared error and binary cross entropy written out as loss functions (slides 28 to 36); and the kinds of learning problems (slides 38 to 40). The class closes with a preview of the next class.

### Why the hidden layers are not checked one by one (continued)

[02:00:14] Continuing the answer to a student's question from the previous part, the instructor says the question of whether one particular hidden layer is giving a better result does not arise. At no point does one get the information of what a hidden layer is predicting. One gets only the final output, and in the supervised setting that final output is compared with the ground truth in the data set. Based on that deviation, the error is back-propagated as he showed earlier: layer by layer, in the backward direction, the weights and biases of the hidden layers are modified. Mathematically one can check the parameters, but in reality, with many instances and many hidden layers, libraries such as scikit-learn [heard: Sdlc learn] do this automatically at run time. In class the problems will be done mathematically and the class will modify the parameters by hand, but in real life that is not possible.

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

[A] [02:03:59] Exactly the same thing happens there. The instructor says he is giving a brief overview of machine learning so that the class understands the training process. He will not teach these things again and again, but without the fundamentals of how a model is trained, deep learning cannot be understood. Fundamentally, one is modifying the equation by changing its parameters. He says these were very good questions.

### Parameters: coefficients and weights and biases

[Q] [02:04:41] Another student asks whether "parameters" means the coefficients.

[A] [02:04:45] Yes. In neural network terms, parameters means weights and biases, which the class will learn about in the next class. In machine learning the coefficients are modified; there are other kinds of parameters in nonlinear models, which he does not go into. Broadly: in machine learning training modifies the coefficients, and in deep learning it modifies the weights and biases. That is what training is all about. A given algorithm has a structured equation, and training modifies that equation, its weights and biases or its coefficients depending on the algorithm, fine-tuning it again and again to minimise the error.

[02:05:21] So, in strict terms, machine learning is an optimisation problem. The objective is to minimise the objective function, that is, to minimise the error [heard: minimize data]. In deep learning that minimisation is done by modifying the weights and biases.

### A first sketch of a neural network and the linear neuron

[02:05:21] The instructor draws what a neural network looks like, to be done properly in the next class. With two inputs, one hidden layer and an output, each layer is connected to the next (every neuron to every neuron of the next layer). The inputs are x1 and x2, and the network produces the prediction y bar (y-hat). So for two features this kind of structure is used to predict y bar.

[02:06:24] The neurons are assigned weights. Initially the weights are randomly initialised, and the training then modifies them. The neuron follows an equation of the form

y bar = w1 x1 + w2 x2 + b

where b is the bias (he also writes the bias as a weight on a constant input x0). This is the linear neuron model [heard: Linear Neural Model]. In general it comes down to

y bar = sum over i = 0 to n of w_i x_i, or equivalently sum over i = 1 to n of w_i x_i + b.

He says a neural network is nothing more than this at its core [unclear: "Neural Networks, nothing in CS still"].

### Why non-linearity is needed: the activation function

[Q] [02:07:59] A student asks a basic question: when one says linear, does that mean that on a graph the line never bends?

[A] [02:08:09] Yes, but in a neural network this will not stay so, and the reason comes in the next class. One of the major uses of a neural network is to introduce non-linearity. The equation is inherently linear, but for certain reasons that much linearity is not wanted, so some non-linearity is introduced into the equation using something called the activation function, taught in the next class. As the student said, a linear equation gives nothing beyond a straight line. That is not enough, because real data is not always linear. A decision boundary has to be constructed, and some data points cannot be separated by a plain straight line; a curved decision boundary may be needed (he draws one). So the equation must be equipped with some non-linearity, and that is what the activation function does. The equation is inherently linear, and the activation function brings in non-linearity.

### Why deep learning: performance against data (slide 16)

[02:09:22] On the graph on slide 16 (which he says he has annotated heavily), the performance of traditional machine learning rises only a little and levels off. With neural networks the performance increases many times over: the curves for a small, a medium and a large neural network rise higher and higher. Performance here means accuracy. Compared with normal machine learning, even a small neural network increases performance many fold. That is why deep learning is needed.

### Timeline and applications (slides 17 to 26)

[02:10:25] The timeline on slide 17 shows how deep learning architectures [heard: deep Linear architecture] evolved over the years. It is self-explanatory and the class can go through it themselves.

[02:10:25] There are many applications (slides 18 to 26). These will come up during the course, because while learning each topic there will be code demonstrations, and then the class will see the many different applications of deep learning. The slides are theoretical and self-explanatory: object detection, machine translation, AlphaGo, stock price prediction, voice recognition, and then ChatGPT. To understand the principles of these language models, one needs to understand transformers, because transformers are the building blocks of all large language models [heard: any kind of elements]. All of these are applications of deep neural networks. Beside each application the slide names the kind of neural network used, and the class can go through those.

[Q] [02:12:14] A student asks whether deep learning can be said to be the same as the ChatGPT model: one gives an input to a fully trained model.

[A] [02:12:28] Not exactly. Fundamentally it works on deep neural networks, but more precisely it works on transformers (he says transformer encoders). Transformers are themselves an outcome of deep neural networks, so indirectly deep neural networks are the basis of any language model such as ChatGPT. Deep neural networks evolved over the years through many forms into transformers, and transformers then became the building block of language models like ChatGPT.

### The core components of a deep learning problem (slides 28 to 36)

[02:13:16] Slide 28 lists the data, the model, the loss (objective) function and an algorithm to adjust the model's parameters to optimise the error. The instructor says he has already taught this: he teaches with pen and paper, and it lines up with the slide material by itself.

[02:13:16] On features and labels (slides 29 and 30): he has already explained the label (target) with an example. The table on the slide shows what features look like: bedrooms, location, square feet and an ID are the features, the X's, and the target is the Y.

[02:13:16] The objective function (slide 32) is the error function. He recalls the objective function he gave earlier, mean squared error:

MSE = (1/N) * sum over i = 1 to N of (y_i - y bar_i)^2

(he says "one by N root over" while writing it [unclear: he may have written it with a square root, which would be root mean squared error]).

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
