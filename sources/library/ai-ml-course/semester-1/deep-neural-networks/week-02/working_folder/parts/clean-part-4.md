## Part 4 of 6 (01:03:57 to 01:26:53)

This part finishes the AND gate example worked on the whiteboard (slide 3) with questions on how the outputs Z1 to Z4 were found and how they are turned into predictions. The instructor then says the OR gate works the same way, and moves to the XOR gate (slide 4): its four points cannot be split by one line, so a single perceptron cannot handle it. Stacking hidden layers alone keeps the equation linear, so an activation function is needed to bring in non-linearity (back to the module deck, M page 12). The part ends with the start of an explanation of why this works: projecting the data into a higher dimensional space where it may become linearly separable (slide 5).

### AND gate: how Z1 to Z4 were found (slide 3)

[Q] [01:03:58] A student asks how the values Z1, Z2, Z3 and Z4 were obtained.

[A] [01:04:06] The instructor says it is simple: the values of x1 and x2 from each row of the truth table are put into the original equation, z = w1 x1 + w2 x2 + b. There are four records, so there are four values, Z1 to Z4, one per row. For the first record, x1 = 0 and its weight is 1, giving 0 x 1 = 0; x2 = 0 with weight 1 gives another 0; the bias was taken as -1.5, and the bias input is 1, so 1 x (-1.5) = -1.5. So Z1 = 0 + 0 - 1.5 = -1.5. The same is repeated for the other rows:

```text
Z1 = 0 + 0 - 1.5 = -1.5
Z2 = 0 + 1 - 1.5 = -0.5
Z3 = 1 + 0 - 1.5 = -0.5
Z4 = 1 + 1 - 1.5 =  0.5
```

(w1 = 1, w2 = 1, b = -1.5, as written on slide 3.)

[Q] [01:05:23] Another student checks that the weights were taken at random. (The instructor does not answer this directly; the next exchange covers it.)

[Q] [01:05:28] A student asks whether they have understood correctly: the predicted output y hat must satisfy the condition the instructor set, and training tries different weights until it arrives at weights that satisfy it.

[A] [01:05:42] The instructor agrees: this is what the training model is trying to do. It is trying to fit a line. The instructor adds that it is not always a line: the class will see shortly that a line cannot always find a clear decision boundary. But for any example the objective is to find the right model, the one that brings the error close to zero. By changing the weights and biases one gets any number of lines, and the best line among them [heard: baseline] is the model. So the purpose of training is to modify the w's and b's.

[Q] [01:06:51] A student asks: after putting x1 and x2 into the equation, the results Z1 to Z4 were -1.5, -0.5, -0.5 and +0.5. How was it concluded from this that there is no error, that y equals y hat?

[A] [01:07:18] The instructor points to the rule written on slide 3: when z >= 0, y hat = 1, and when z < 0, y hat = 0. So the first three values, which are negative, give y hat = 0, and the fourth, which is positive, gives y hat = 1. Comparing this y hat with the true y in the AND truth table, the y hat values match the real y values, which is why there is no error.

[Q] [01:07:52] The student follows up: the threshold rule (z >= 0 is class 1, z < 0 is class 0) has to be defined according to the problem being solved?

[A] [01:08:01] The instructor says yes, exactly.

[Q] [01:08:10] Another student puts their understanding into words and asks to be corrected if wrong. Given the AND gate as the problem, z = w1 x1 + w2 x2 + b is a linear equation set up from the assumptions about the problem. The condition (if z >= 0, y hat = 1) is also set from an understanding of the problem. Then one tries to find the w's and b that satisfy that assumption or hypothesis.

[A] [01:08:54] The instructor says this is exactly right.

### OR gate: left as an exercise

[01:08:56] The instructor concludes that a single perceptron solves the AND gate, and says the same can be done for the OR gate without repeating it in class; the class can work it out. Only the truth table changes a little.

[Instructor asks] [01:08:56] What is the OR truth table?

[Class] [01:09:39] A student answers: 0, 1, 1, 1 (the first row 0, the other three 1).

[01:09:44] The instructor says the same steps can be repeated for the OR table with different weights and biases, to check that the perceptron finds a decision boundary. It is clear that it will: three points are in one class and one point is in the other (one 0 and three 1s). So again one line, one model, can be fitted that clearly separates class 0 from class 1. The conclusion: when the data is linear, that is, when the data points can be separated by a single line, a single perceptron is enough.

### XOR gate: no line separates the classes (slide 4)

[Instructor asks] [01:10:59] What is the output of an XOR gate?

[Class] [01:11:13] A student answers: 0, 1, 1, 0.

[01:11:18] The instructor agrees. Put simply, when the two inputs are the same the output is 0, and when the inputs are different the output is 1. The instructor plots the four points (0, 0), (0, 1), (1, 0) and (1, 1) on slide 4. (0, 0) gives 0 and (1, 1) also gives 0; the other two points give 1. On the slide, C0 is marked as the blue points and C1 as the yellow points.

[Instructor asks] [01:12:21] Is it possible to draw a line that separates these two points from the other two, the blue points from the yellow points?

[Class] [01:13:04] One student says no; another says yes.

[01:13:05] The instructor says it is not possible, and this is what non-linearity means. Here the problem [heard: DRL problem] arises. For AND, a single perceptron could fit one line that clearly separated C0 and C1. Now, with the blue points as C0 and the yellow points as C1, no decision boundary in the form of a line can solve the problem. No line clearly separates C0 from C1, because the data is non-linear. The earlier case was a linear problem. So a simple perceptron is unable to handle non-linearity (written on slide 4).

### Stacking hidden layers alone stays linear (slide 4)

[01:14:06] The basic problem is now clear: how can the equation w1 x1 + w2 x2 + b be turned into something non-linear? One idea is to stack layers again and again by adding a hidden layer.

[01:15:08] Even then the equation is linear. The instructor draws an input layer, a hidden layer and an output layer on slide 4: an input x goes to a hidden node h, which goes to the output y. As seen in the previous class, if the layers are x, h and y, then h is a function of x, h = f(x), and y is a function of h, y = f(h). So in turn y is a function of a function of x, y = f(f(x)). That is how the layers are related.

[01:16:11] If hidden layers are simply stacked one after another, what happens to the equation? The first layer gives w1 x1 + b1. That is the input from the previous layer to the next weight, w2, the new weight for the hidden layer. So the output is

```text
y hat = w2 (w1 x1 + b1) + b2
```

and this is again linear.

[01:17:13] Since w1 x1 + b1 is the input to the hidden node, call it h1: h1 = w1 x1 + b1. The output is then y hat = w2 h1 + b2, which is again a linear equation: w1 x1 + b1 has just been replaced by h1, because the input to h1 was nothing but w1 x1 + b1 from the input layer. So merely increasing the number of hidden layers will not solve non-linearity.

[Instructor asks] [01:17:13] Does the class agree, and is it clear how the expression was reduced from one form to the other using this relationship? Any questions? (No one asks.)

[01:18:14] The instructor sums up. The perceptron was very simple: it had no hidden layer. To address non-linearity in the data, one might try simply adding one hidden layer and checking whether that solves it. It does not, because the result is again a linear form of the same equation.

### The activation function brings in non-linearity (M page 12)

[01:19:18] To introduce non-linearity, something called the activation function is needed. A few minutes earlier the instructor had said this would be explained later; now the instructor goes back to the deck (M page 12). Beyond the perceptron, one more block, f(.), has been added before the output y hat. On the output z, the activation function is applied.

[01:20:22] The values from the activation function are then passed on to the output. In a simple perceptron this block was not there; here it introduces non-linearity. So in a complete neural network, the value z = w1 x1 + w2 x2 + ... + wn xn + b must be transformed by some non-linear activation function to get y hat:

```text
z = w1 x1 + w2 x2 + ... + wn xn + b
y hat = f(z)
```

The activation function can be a sigmoid function, a hyperbolic tangent (tanh) function, or ReLU; there are different kinds.

[01:21:23] The instructor links this to the AND example: there, y hat was set to 1 when z >= 0 and to 0 when z < 0, and that rule was chosen according to the problem. In the same way, choosing a suitable activation function maps the input into a particular range. Perhaps the values should lie between 0 and 1, perhaps between -1 and +1, perhaps they should be converted into probabilities. To convert them into probabilities, sigmoid is used, because it ranges between 0 and 1, and a probability also lies between 0 and 1.

[01:22:28] Other needs call for other functions. The instructor first says ReLU gives values between -1 and +1, then corrects this: ReLU gives max(0, z) (the instructor's earlier wording, "the max of the value and one" and cutting values below one, is a slip for max(0, z)). Tanh gives values between -1 and +1. Sigmoid gives values between 0 and 1. So depending on the type of problem, the suitable activation function is chosen, which keeps the values within certain bounds:

```text
sigmoid:  output between 0 and 1
tanh:     output between -1 and +1   [heard: 10 hyperbolic]
ReLU:     max(0, z)
```

### Why does this solve non-linearity? Projecting to a higher dimension (slide 5)

[01:23:31] The instructor raises the obvious objection: hidden layers are added and the values are capped, but merely capping the values and adding hidden layers may not solve non-linearity, so why claim it does? To answer that, one must ask what linearity and non-linearity are, which is an important point.

[01:23:31] The instructor checks whether the pace is too fast. Students say it is fine.

[01:24:27] The instructor starts on linearity and non-linearity with a feature vector (slide 5). Suppose there are two features, x1 and x2, and the goal is to predict y, which can be 0 or 1 (written on slide 5 as y -> 0/1, with the linear form w1 x1 + w2 x2 + b). But the values of x1 and x2 are such that no linear decision boundary can separate the different values of y.

[01:24:47] The first idea that comes to mind is to project x1 and x2 into some other space [heard: plane] and hope that in that space the data becomes linearly separable.

[01:25:50] The instructor stresses the word "hope": there is no guarantee that projecting the data into another space will make it linearly separable. The inputs are not changed; the same data point is projected into some other dimension, perhaps a high dimensional space. For example, take the point (2, 3) with features x1 and x2. Projecting it into an n-dimensional space means that space has n features. So the same point, (2, 3) in the 2D plane, can become something like 4, 9, 0, 0, ... in other features that are engineered.

[01:26:53] In the other space, the same point can be written with coordinates such as (4, 9, 0, -1, ..., x_n = 10) (slide 5 shows vectors like these; the instructor reads the last value as 100). The point stays the same; it has only been projected into a higher dimensional space. The purpose is that the data is not linearly separable in the 2D plane, but in the higher dimensional space the hope is that it becomes linearly separable. The hidden layer does exactly this: it takes the input, projects it into some other higher dimensional space, and tries to... (The part ends here, mid-sentence; part 5 continues the explanation.)
