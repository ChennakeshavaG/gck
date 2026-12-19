## Part 3 of 6 (00:42:00 to 01:02:54)

This part shows in two dimensions what it means to learn the weights and the bias. The instructor draws two kinds of points in a plane and several candidate lines, picks the line with the least error, and explains that training means changing the weights and bias (the parameters) until the error is smallest. The objective of training a neural network is stated: minimise the loss by changing the parameters. The instructor then introduces the perceptron (Rosenblatt, 1958) and works through a perceptron for the two-input AND gate with chosen weights, w1 = 1, w2 = 1, b = -1.5, showing that it gets every row right and that its decision boundary is a straight line. The board work is on deck slide 2 (points, lines and the error formula) and slide 3 (the AND gate); the deck's slides are the instructor's handwritten board pages. The perceptron material follows the module PDF, M pages 22 to 28.

### Data points in a feature space (slide 2)

[00:42:00] The instructor goes a level deeper into what changing the w_i and b does, and asks the class to interrupt if anything is unclear. Take the XY plane and put some data points on it, of two distinct kinds: one set marked in sky blue, the other in green. These are just some random data points.

[00:43:03] The instructor explains what a data point is. With two features, x1 and x2, and a target y, the table on the board has rows such as x1 = 2, x2 = 3; x1 = 5, x2 = 3; x1 = 7, x2 = 3, each with its own y [unclear: the board's y column reads about 3, 4, 5; the values are not spoken]. In this feature space the first record is the point (2, 3), the next is the point (5, 3), and so on. If there are 100 such records, the data set is represented by 100 points: in the end, records are nothing but coordinates. With more features the data cannot be drawn in a 2D plane. Three features need three dimensions, and N features need an N-dimensional space. This space, where the features are represented, is the feature space. The data already carries a y for each point.

### Many candidate lines, one best model (slide 2)

[00:44:08] Because this is a supervised setting, at training time the input is x1, x2 and y, and the task is to predict y. For a linear model the mathematical equation itself is the model, and by changing the w_i and b the aim is to find the right model. The instructor draws several lines through the plane, each trying to separate the sky-blue dots from the green dots. They are five versions of the same model: the same equation with different parameters, that is, different values of the w_i and b, giving five different lines.

[Instructor asks] [00:45:13] Which of these lines separates the sky-blue dots from the green dots most precisely? The instructor points to one of them and asks whether the class agrees.

[Class] [00:45:41] A student agrees.

[00:45:45] That line is the most appropriate one for separating the green dots from the sky-blue dots. When the error between the actual y and the predicted y-hat is computed, it is smallest for this line, and that is why this model is chosen. But at the start nobody knows which model is the right one. So training begins with random w_i and b, random weights and biases. That might give a line that is nowhere close to separating the two kinds of dots, so it has a large error [heard: air]. The parameters are then changed, that is, learned, and after this learning the line comes closer. On the board the lines are numbered in the order they are found: 1 is the first random line, then 2,

[00:46:48] then 3, then 4, then 5 and 6. After all these tries, line 4 turns out to be the closest line possible: it gives the smallest error and separates the green dots from the sky-blue dots best, so it is the best model. The conclusion comes from the error being smallest for line 4. The instructor recalls the objective function, the error, from earlier: take y-hat minus y for each record, square it, add these up from i = 1 to n, and take the mean:

$$\text{error} = \frac{1}{n}\sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

[00:47:53] The objective is to minimise this. When the line is very close to the actual data, the deviations go down and the error is minimised; on the board it is marked as minimised for line 4, because line 4 separates the sky-blue and green dots most effectively. The search started from a line that was nowhere near, changed the weights and biases, came closer, then closer, and reached the best line. Lines 5 and 6 were also tried, but they deviated again and the error rose, so the search stopped at line 4. The point of the course is to learn how to get these different models,

[00:48:58] that is, how to change the weights and biases to get many versions of the same model [unclear: "of the same panic", probably "of the same pattern" or "the same form"]. This example uses a linear model, so each model is a line; not every model will be linear, and that comes later. Even for a linear model, getting the best line, or close to it, means changing the parameters. The inputs x cannot be changed: the pattern is being looked for in a given input, so the input stays fixed. The only freedom is to change the weights and biases, and this process of changing the weights and biases

[00:50:00] is what learning is. The w_i are the weights, b is the bias, and together the weights and biases are the parameters. (On the board: "How to modify these w_i's and b? Because my x_i's are often fixed, because my x_i's are my input features. w_i's are weights, b is bias: parameters.")

[Class] [00:50:15] A student says yes.

### The objective of training a neural network

[00:50:19] Like any other machine learning algorithm, the first objective of a neural network is to minimise the error function, which is the objective function. This is done by changing the parameters. The objective of training a neural network is to optimise the loss function by changing the parameters, and the parameters are the weights and biases attached to the nodes. Going back to the neuron diagram (slide 1, with inputs x1 to xn, weights w1 to wn and a bias b), training keeps changing w1 to wn and b, and changing these parameters

[00:51:24] makes the model better and better: it brings y-hat as close to y as possible. The instructor says the f(·) in the diagram (the function applied to the weighted sum, M page 12) will be explained later, at the end of the class. The instructor remarks that the class is now moving deeper into the theory.

### The perceptron (M page 22)

[00:51:24] The unit that takes the inputs and processes them is the perceptron [heard: perceptor].

[00:52:27] It processes the weighted inputs: it takes w1 x1 + w2 x2 + w3 x3 + b and processes that combined result. The question is how the perceptron works: what kind of data it can take in and what it can process. The perceptron is the simplest form of neural network. It was introduced by Rosenblatt in 1958, which shows how early the idea of a neural network came. The perceptron takes the input nodes as input, combines them, and the question is

[00:53:28] whether something meaningful can be learned from it, whether it can learn important features. To see what kind of data a perceptron can handle, the instructor takes logic gates.

### A perceptron for the AND gate (slide 3, M pages 26 to 28)

[00:53:28] Take a two-input AND gate with inputs x1, x2 and output y. The input rows are (0, 0), (0, 1), (1, 0), (1, 1), and the outputs of the AND gate are 0, 0, 0, 1:

| x1 | x2 | y |
|----|----|---|
| 0  | 0  | 0 |
| 0  | 1  | 0 |
| 1  | 0  | 0 |
| 1  | 1  | 1 |

The question is whether a perceptron can find a model, or a decision boundary,

[00:54:33] that clearly separates the zeros from the ones. Let the outputs 0 form class C0 and the output 1 form class C1. Seen this way it is a classification problem: a decision boundary is needed that separates C0 from C1. The instructor links this to the earlier example, where a line was needed to separate the sky-blue dots from the green dots. That line is a decision boundary, and it is called that because it takes a decision:

[00:55:36] the part above the line holds the sky-blue dots and the part below holds the green dots. In the same way, the question here is whether a perceptron can build a decision boundary that clearly separates class 0 (the rows whose output is 0) from class 1 (the row whose output is 1).

[00:55:36] The instructor draws the perceptron: inputs x1 and x2, and a bias b (from a constant input 1), with weights w1 and w2,

[00:56:39] all three going into the perceptron, whose output is y-hat. The predicted value y-hat should match y. The first step is to give random values to w1, w2 and b and check what the equation gives.

[00:57:44] Before that, the rule the perceptron uses for a two-class problem [heard: two plus problem]:

$$z = w_1 x_1 + w_2 x_2 + b$$

$$\hat{y} = \begin{cases} 1 & \text{if } z \ge 0 \\ 0 & \text{if } z < 0 \end{cases}$$

[00:58:45] So y-hat is 1 or 0 depending on the value of z that is computed. (M page 23 writes the classical form with outputs 1 and -1, and M page 25 notes that the logic gate examples use 0 and 1; both are valid.)

[00:58:45] The instructor takes w1 = 1, w2 = 1, b = -1.5. These are chosen at random: there is no training yet; the point is only to check how this perceptron performs. Row by row:

- Row 1, x1 = 0, x2 = 0: z1 = 1(0) + 1(0) + (-1.5) = 0 + 0 - 1.5 = -1.5.

[00:59:47]

- Row 2, x1 = 0, x2 = 1: z2 = 0 + 1 - 1.5 = -0.5.
- Row 3, x1 = 1, x2 = 0: z3 = 1 + 0 - 1.5 = -0.5.
- Row 4, x1 = 1, x2 = 1: z4 = 1 + 1 - 1.5 = 0.5.

By the rule, y-hat is 1 when z is greater than or equal to 0,

[01:00:52] and that happens only in row 4, so there y-hat = 1. In the other three rows y-hat = 0 [heard: Z]. Comparing y-hat with y: when both inputs are 1, y-hat is 1 and y is 1; in the other rows y-hat is 0 and y is 0. There is no difference between y and y-hat, so there is no error: the perceptron can separate the two classes of the AND gate. (M page 27 gives another solution, w0 = -1 for the bias, w1 = 0.75, w2 = 0.75.)

### The AND gate's decision boundary (slide 3, M page 28)

[01:00:52] The instructor plots the four inputs in a 2D plane:

[01:01:54] (0, 0), (0, 1), (1, 0) and (1, 1). The points (0, 0), (0, 1) and (1, 0) have output 0 and are marked in one colour; the point (1, 1) belongs to a different class [heard: different plus]

[01:02:54] and is marked differently. Now a straight line can easily be drawn that separates the three class-0 points from the class-1 point. So the model is a line: on one side is class 0, on the other side class 1, and this line is the model. This was achieved with a single perceptron, the basic building block of a neural network, which clearly separates the two classes of the AND gate [heard: end it]. The instructor asks if there are any questions; part 3 ends here, and the first reply opens part 4.
