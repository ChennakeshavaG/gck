## Part 6 of 7 (01:38:15 to 02:00:11)

This part finishes the instructor's worked example of how a machine learning model trains, using the house price (price per square foot) example begun in part 5. She explains that training changes only the parameters (the coefficients) of a fixed model equation, compares it to teaching a child to write the letter A, and defines the mean squared error with a three-record example. She then says why deep learning is needed (very many features, patterns, nonlinearity) and how training a network with many hidden layers works backwards from the output, layer by layer, which is back propagation. It ends with a student's question on whether errors are computed for each hidden layer. No slide is clearly on screen in this part: the instructor appears to be writing and drawing on the screen (a whiteboard or annotations), and at 01:52:54 she scrolls back to the neural network drawing she made earlier. The ideas match slides 32 (objective function, loss function), 33 (learning algorithms) and 35 to 36 (parameters, training a model).

### Using the error to change the coefficients

[01:38:15] The part opens mid-example (carried over from part 5). The values of the features X1 and X2 for the third record are already known, along with the bias term, so the instructor substitutes them from the data set into the model's equation and gets a predicted value. The prediction differs from the actual value by 300 points (the actual price per square foot was 1500 and the model predicted 1200, as set up in part 5). What can be done about this error? A given algorithm always follows the same form of equation, so the only thing in her control is to change the coefficients of that equation.

[01:39:17] When she says "you have got an error, go back and change the parameters", the parameters are the coefficients of the original model equation. She changes the coefficients gradually and checks each time whether the predicted value of Y is coming close to 1500. Once it comes very close and the error margin has shrunk, she is satisfied with the training. That is what training means.

### Analogy: teaching a child to write the letter A

[01:39:17] The instructor compares training to teaching a child to write the letter A. There is a sample A to follow: the teacher knows what an A looks like and what it does not look like. The child starts from some first attempt.

[01:40:19] The child makes progress gradually. Because the teacher already knows what the ideal A looks like, the teacher can compare the child's output with the ideal, and the difference is the error. The teacher then tries to change how the child writes, and at some point the child's A comes closer and closer to the actual A. Then the teacher stops, is satisfied, and moves on to B. The same thing happens in a model: it starts with some random coefficients and adjusts them.

### Why the form of the equation is fixed for an algorithm

[01:41:23] The instructor explains why she keeps saying the equation is fixed for a particular algorithm. As she said at the start of the class, her teaching style may differ from that of the other eight professors teaching the course: they all teach the same content, each in a different way. In the same way, machine learning can make a prediction in different ways, and those different ways are the different algorithms. All of them try to find the price per square foot, but each does it differently, and each algorithm has its own specific form of equation.

[01:42:28] So when a particular algorithm is used, the form of its equation cannot be changed; only its parameters can. Here the parameters are the coefficients. The model in the example is linear because the powers of X1 and X2 are of degree one, so this is the equation of a linear model. The model as a whole cannot be changed, only its coefficients or parameters. Back to the analogy: a teacher can adjust their own teaching style a little but cannot swap it for someone else's.

[01:43:30] In their own way the teacher gives the child feedback, and the child comes close to the actual A, which is why the error matters. In the example the error is 300. Knowing this, one can tell by how much the coefficients must change to bring the prediction closer to 1500. Progressing like this over and over is training: machine learning training is trying to minimise the loss.

### The mean squared error, with a worked example

[01:43:30] As an example of a loss function the instructor gives the mean squared error [heard: "mean squared data"].

[01:44:36] For one record the error is the difference between the predicted value y-hat and the actual value y, and squaring it gives the squared error, (y-hat minus y) squared. With N records, i runs from 1 to N; add up the squared errors and divide by N to get the mean squared error, the mean of all the squared errors:

MSE = (1/N) * sum over i = 1 to N of (y-hat_i - y_i)^2

[01:44:36] Her example has three records with actual values y and predicted values y-hat:

- Record 1: actual y = 3, predicted y-hat = 3.2.
- Record 2: actual y = 2, predicted y-hat = 1.9.
- [01:45:37] Record 3: actual y = 5, predicted y-hat = 4.7.

The records can have any number of features; those do not matter here, only the y values and what the learning algorithm predicted. The sum adds the error for each record, for i = 1, 2, 3: (3.2 - 3)^2 + (1.9 - 2)^2 + (4.7 - 5)^2.

[01:46:40] There are three instances, so N = 3, and the sum is divided by 3. That value is the mean squared error. (The instructor does not work out the number: it is (0.04 + 0.01 + 0.09) / 3 = 0.14 / 3, about 0.047.)

### The objective: minimise the error

[01:46:40] This is the error function, and it gives some value, but the aim is to reduce the error, so the error function is also the objective function. The objective of any machine learning algorithm is this: there is an error function that measures the error between the actual and the predicted values, and the objective of training is to minimise that error with each training step. After computing the error she changes the parameters of the algorithm (she corrects herself: not the algorithm itself, its parameters) so that

[01:47:43] in the next iteration y-hat comes closer to y. When the error is within some epsilon, for example 0.001, she stops and says the result is satisfactory: the model has learned enough. These are the basics of machine learning.

### Why deep learning is needed

[01:47:43] Deep learning recognises patterns. When it is given an image, there is no table of raw data like the house price example. As she said earlier, the pixels are the features of an image. By going through the pixels (the features), the network learns which features are more important.

[01:48:45] For example, to detect the eye of a cat, or the tail of a cat, in an image: which pixels matter most for finding the tail of the cat, or the eye of a dog? Those pixels are the important features and have to be extracted somehow. The error arises the same way: the tail looks one way but the system detected something else, so one goes back, makes changes and checks again. The idea in deep learning is to recognise the pattern: what the eye of a dog looks like, what the tail of a cat looks like, what the colour pattern in dog images is.

[01:49:46] The feature set is also far larger and more complex: it has many more dimensions. Even a 224 by 224 image has 224 x 224 features [heard: "224 plus 224"], one per pixel (50,176). A table with that many columns is hard to imagine. As she said earlier, in text each word is a feature, so think how many distinct words there are in a paragraph: the feature space is very large in the world of words and in the world of vision. Ordinary machine learning problems have perhaps 200, 300 or 500 features, not more. When there are this many features, a model cannot simply go through the features one by one, update and learn.

[01:50:46] Instead it has to understand the pattern and generalise from it [heard: "extrapolate"]: what important information it is getting from these pixels. That is why deep learning is needed. The first reason is that real life has very many features. A second reason is nonlinearity: data in real life is not always linear. What linearity and nonlinearity mean will be covered in the next class; for now, remember that deep learning is needed to handle nonlinearity in the data, to handle a lot of features, and to recognise patterns in complex data sets, which is why it is used over

[01:51:50] machine learning. These are the reasons for studying deep learning.

### Training a neural network: back propagation

[01:51:50] How a machine learning model trains is important, and the same idea is used to train deep learning models. In a neural network, though, there is not a single layer: there are many hidden layers, and the parameters of every hidden layer have to be updated, so it is a long process. Suppose there are three or four hidden layers and the output is not as expected. She scrolls back to the neural network she drew earlier in the class.

[01:52:54] In that drawing, the output is not satisfactory: the network gives y-hat and it deviates from the actual y. A loss function says how much y-hat deviates from y. The parameters then have to be updated: first the last hidden layer H_N, then H_(N-1), then H_(N-2), and so on until H_1, and then the input side. Then the network learns again, which means one more feed forward pass. Making these adjustments, layer by layer from the output backwards, is back propagation. In the machine learning example she adjusted the prediction directly by changing the parameters of a single equation, but in a neural network that cannot be done directly.

[01:53:56] It has to be done step by step because of the hidden layers in between. The way the network was built explains why: each hidden layer is a function of the previous layer. So the later layers are adjusted first, and only then the earlier ones. That is why it is called back propagation: the network computes forwards but is updated in the opposite direction. This also shows why the vanishing gradient problem can arise, and why long-term dependency becomes a problem, when there are many hidden layers: in a very deep network one has to go backwards and change a great many parameters,

[01:54:59] that is, many weights and biases in each hidden layer, before reaching the input. After that the network feeds forward again, computes the output again, and checks how far the new y-hat is from the ideal y, using the loss function. The main objective in any machine learning or deep learning algorithm is to minimise the error, so the objective function is the error function. The more the error is minimised, the more successful the model.

### Questions on parameters and hidden layers

[Q] [01:55:49] A student says that for the house price example with features X1 and X2 it seems simple: work out the error and adjust until it meets the criteria. [The question is cut off; the instructor answers on the fixed form of the model.]

[A] [01:56:11] The instructor repeats the one point to remember: each machine learning algorithm has its own form. Linear regression is one algorithm, and the course will also cover linear neural network models. In linear regression the hypothesis is h_theta(x) = theta_0 + theta_1 x_1 + theta_2 x_2 + ... + theta_n x_n. That is how she wrote her equation, 2 x_1 + 3 x_2 plus a bias term, say 1, because there were two features x_1 and x_2. (In part 5 she gave the example equation as 3 x_1 + 2 x_2 + x_0; the coefficients are swapped here, which does not affect the point.) This was the y-hat, and the pattern of the equation cannot be changed: all linear equations take the same form.

[01:57:13] For example, when drawing a circle, the basic equation of a circle cannot change. Every straight line follows y = mx + c; if the equation departs from that, it is no longer a straight line. Changing m and c changes the orientation (and position) of the line, but it is still a straight line. In the same way, for a fixed model one can change only its orientation, not its basic character, which is why only the parameters can change. Changing the parameters is what training does whenever there is a deviation.

[01:58:11] One changes the parameters and checks whether the error has gone down. It can also happen that linear regression itself cannot solve the problem; then one changes the algorithm.

[Q] [01:58:30] The student confirms that here the parameters are changed to reach the best solution, the one with the smallest error, and the instructor agrees. The student then asks about hidden layers: suppose there are layers H1, H2, H3 and H2 already gives exactly the right information with no error. What happens to it during back propagation?

[A] [01:58:55] The instructor says errors are not computed for each hidden layer. Errors are always computed at the output layer. There is no way to know whether a particular hidden layer is right, because there is no information about the hidden layers: the data set holds only the values of X and Y. So one cannot check whether a hidden layer gives an answer that is correct or error-free. The error is always calculated at the output, by comparing

[01:59:39] the ideal y with the predicted y, and there is no other way to learn exactly which parameters the hidden layers have learnt. That is why neural networks are often called a black box: what exactly each hidden layer has learned cannot be found out, only what the final output is. Then the hidden layers are adjusted; since each hidden layer is a function of the previous layer, they are adjusted along the way without knowing exactly what parameters they learned.

[02:00:11] The student says okay. The part ends here, at the close of this exchange.
