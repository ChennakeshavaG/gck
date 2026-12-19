## Part 2 of 6 (00:22:08 to 00:40:54)

This part maps the artificial neuron in the module deck onto the biological neuron (M pages 10 and 11): inputs as features, the lines as dendrites, the neuron as the cell body, the output as the axon. It then introduces the weights and the bias. The instructor explains the bias through two straight lines, y = mx and y = mx + c, drawn on the board (slide 1), and answers two student questions on why the bias is needed. The part ends with the general form of the neuron's output, y-hat as a weighted sum plus the bias (slide 2), and the question of how to change the weights and the bias, since the inputs are fixed.

### The artificial neuron compared with the biological neuron

[00:22:08] The instructor says the class will come back to the pen-and-paper method later, but starts from the module deck (M page 10, then M page 11). The circles on the left are the input nodes, x_1, x_2, ..., x_n. Each is one feature, so there are n features. Compared with the biological neuron, these are the inputs, and the lines from them are the dendrites. The node N that they feed is the brain cell: it receives the signals from the dendrites and processes the information, so it plays the part of the cell body.

[00:23:08] There is also something called the activation function, which is missing from this picture; the class will learn about it later. The instructor likens it to the synapses. The link after the neuron is the axon [heard: axiom], and y-hat is the output. So this picture closely resembles a biological neuron. As said earlier, the human body has about 10^10 neurons, and the connections are of the order of 10^6 or 10^7: each received signal is connected with many neurons across the body. (M page 6 gives about 10^(4 to 5) connections per neuron.) In the same way, a neural network can be made as deep as needed by adding hidden layers, which for now the instructor calls intermediate layers.

[00:24:10] One can put in as many intermediate layers as the purpose needs. The input can be very complex, so the number of features n can be very large. The network processes the input and tries to find the pattern in it, that is, what information the x's carry. The x's are the inputs, the objective is to find a meaningful pattern in them, and those meaningful patterns are the y's. This is why the structure closely resembles biological neurons. Next: how are these connections set up?

### Weights

[00:25:12] The connections carry parameters known as weights (M page 11). Each input has its own weight: x_1 has weight w_1, x_2 has w_2, x_3 has w_3, and so on up to x_n with the nth weight w_n. The total input received at the neuron is

x_1 w_1 + x_2 w_2 + ... + x_n w_n.

The inputs are fixed, because the inputs are known: x_1 has a particular value, and so on.

[00:26:16] So x_1, x_2, ..., x_n each have a known value, but what w_1, w_2, ..., w_n should be is not known.

### The bias, explained with two straight lines

[00:26:16] The instructor points to one more node besides x_1, x_2, ..., x_n in the diagram: a node with a constant input of 1, whose weight is written b. This b is the bias. To show why it is needed, the instructor turns to the equation of a straight line and writes two line equations on the board (slide 1): y = mx, and the same line with the same slope and the same x, modified to y = mx + c.

[00:27:28] [Instructor asks] What is the fundamental difference between these two lines when drawn? There are only y and x, and a point is represented in two dimensions, on the xy plane. (The instructor first says x_1, x_2, then settles on x and y because y is in use.)

[Class] [00:28:43] A student answers that the first line passes through zero and the second passes through c.

[00:28:50] The instructor agrees. For y = mx, when x is 0, y is 0, so the line always passes through the origin. For y = mx + c, even when x is 0, the value of y depends on c. That c is the intercept.

[00:29:08] Now back to the neural network. Its output was written as

y-hat = w_1 x_1 + w_2 x_2 + ... + w_n x_n.

Modify it to

y-hat = w_1 x_1 + w_2 x_2 + ... + w_n x_n + 1 * b.

This b is the bias, added to the normal input.

[00:30:12] The two neuron equations match the two line equations: the first matches y = mx and the second matches y = mx + c, and b is the intercept of the neuron's equation. It makes sure that even when x_1, x_2, ..., x_n are all 0, the output is not forced to zero, and it changes the orientation of the output line. Without it, whenever the inputs are zero the line always passes through one fixed point, and that is a bias the instructor wants to avoid. The aim is to give the line more degrees of freedom, so that it can move around.

[00:31:17] For one set of values of the coefficients w_1, w_2, ..., w_n the line lies one way, for another set it lies another way, and so on (slide 1 shows a fan of lines). As discussed in the last class, these models are all linear, so every one of them is a line; changing the weights, the coefficients, changes the orientation of the line. With the bias, none of these lines has to pass through the origin.

[00:32:17] Without the bias, at x = 0 the output y is always 0, so every line, whatever the weights, passes through the origin (slide 1 also shows a fan of lines all starting at the origin). The model would follow a stereotyped pattern: when the inputs are zero, the line is forced through the origin. Adding the bias term removes that bias and widens the range of lines the model can take. That is why the equation has a bias term b. The input on the bias is simply given as 1.

[00:33:23] Giving it 1 is the norm; no other value is used. So the architecture becomes: inputs x_1, x_2, x_3, plus a constant 1 with weight b; x_1 with weight w_1, x_2 with weight w_2, x_3 with weight w_3, all feeding one node (drawn at the left of slide 1). They all connect to it because the aim is to bring together all the information from the input nodes, and the result is then passed on [unclear: a word heard as a name; possibly "to the output" or "to the activation"].

[Instructor asks] [00:34:23] Does anyone have a question on why the bias is needed, and why the plain equation without it is not used?

[Q] [00:34:39] A student suggests it is needed because the data may point more towards one direction, or be weighted more in one dimension, and the bias balances that.

[A] [00:34:56] The instructor says that is a more technical point, and a different one. Without the bias, the system is forced to follow a particular pattern; with it, nothing is forced. Balancing how the weights are distributed, that is, how much importance to give each of x_1, x_2, ..., x_n, is something else, which the class will learn later. Weight distribution matters, but for it one needs to adjust all of w_1, w_2, ..., w_n as well as the bias, and there are particular techniques for adjusting the weights.

[Q] [00:35:52] Another student checks: the bias is added so that the line does not pass through the origin? The instructor confirms: when the input is 0, the line does not have to pass through the origin. The student asks: if the input becomes zero the line passes through the origin, but what is wrong with that? How does it affect anything?

[A] [00:36:15] The instructor says there is no problem as such; the point is to remove that built-in bias. In a practical setting, consider why one would need the output when x is 0. It means the features have no value and give no information, so there is little point in predicting y. Mathematically the student is right, but at the next level of thinking, x = 0 means the features carry nothing.

[00:37:11] So there is normally no interest in predicting y for that case. Only if one explicitly needs y at x = 0 does it become meaningful, and then the bias can be removed. Normally it is not needed, so the more general form is used. If the zero case does occur, the equation still handles it: the coefficient becomes zero.

[00:37:52] In that case b comes out as 0, and the equation turns back into the plain one. Putting b = 0 in the neuron's equation, or c = 0 in y = mx + c, gives back the first form. The reverse is not possible: starting from the form without the bias, there is no way to reach the second. So the second equation accommodates the first, and the equation should be kept as flexible as possible.

[00:38:55] It is the more general form.

[00:39:01] The student says it is like being free to make it one's own choice.

[00:39:08] The instructor agrees: that is the flexibility being added. The second equation can accommodate the first, but the first cannot accommodate the second unless the bias term is put in. Case 1 cannot handle case 2, but case 2 can always handle case 1, so choose case 2, which covers all the cases. The student says it is understood.

### The general form, and what can be changed

[00:39:49] The instructor asks for further questions and says these are very basic concepts worth spending time on: with them clear, the later lectures can move faster, and they will also help when the class learns linear regression in the Machine Learning course. Relating this to the last lecture, the general form of the output is (slide 2)

y-hat = sum_{i=1}^{n} w_i x_i + b,

where n is the number of features and b is the bias [heard: Beased up].

[00:40:54] The main question is how to modify these w_i's and b (slide 2: "How to modify these w_i's and b?"). The reason is that the x_i's are often fixed, because the x_i's are the input features, and the input features do not change. So the only things that can be changed are the w's and b. (Slide 2 labels the w_i's as weights and b as bias, together the parameters.) The part ends here; part 3 continues with what happens when the w_i's and b are changed.
