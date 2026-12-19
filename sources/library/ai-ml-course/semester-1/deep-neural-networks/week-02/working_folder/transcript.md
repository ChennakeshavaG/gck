# Transcript: Deep Neural Networks, week 2

Lecture held 2026-11-01, about 00:00:08 to 02:10:05: the artificial neuron and the perceptron. Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named, and the instructor is not given a pronoun. "Slide N" is `../slides.pptx` (pictures of the board), typed out in `slides.md`; "M page N" is `../edited-dt.pdf`, the module 2 deck, typed out in `materials.md`.


---

## Part 1 of 6 (00:00:08 to 00:21:10)

This part opens the week 2 lecture. The instructor recaps week 1 (supervised learning, features and labels, loss functions, why deep learning), waits a few minutes for latecomers, and gives advice on how to study the subject, which books to use and how it relates to the Machine Learning course. The lecture proper then starts: the difference between machine learning and deep learning is restated, the perceptron is named as the unit deep learning is built on, and the biological neuron is explained part by part (dendrites, soma, axon, synapses) with everyday examples of reflexes. The part ends with the idea that a neural network copies this structure, which is where its name comes from. The picture on screen for the neuron is the module 2 PDF, M page 8 (and M page 6 for the counts of neurons). The deck slides in `slides.pptx` are handwritten whiteboard pages that are not used in this part.

### Recap of week 1

[00:00:16] The instructor says the last class was an overview, and some may have found it overwhelming because so many ideas came up, from the start of the code to the end. It was only an overview of what the course will cover, with some basics of machine learning: the supervised setting, how training works, what loss functions are, how the loss function is optimised to get the desired result, what the ground truth [heard: ground rules] is, and what features and labels are. Today the course starts on its core topic, deep neural networks, from the very basics.

[00:01:18] From the last lecture the class should now know why deep learning is needed and what its advantages are over traditional machine learning algorithms, and what supervised learning is. Supervised and unsupervised learning will both come up again later; unsupervised learning was not stressed last time. In supervised learning the system knows the ground truth [heard: ground level], the label Y, and Y is fed in [heard: fade in] for training along with the features X, the inputs on which [unclear: "PCs that"] training is done.

### Advice on following one instructor

[00:03:16] While waiting for others to join, the instructor invites questions on the last lecture (none are asked) and gives a suggestion. Other professors also teach this course in other sections. A student who follows this instructor's classes should stay with them for a fair while, at least three or four classes, and not switch between lecturers from one day to the next, because each has a different way of teaching and switching makes the subject harder to follow. Students who already know machine learning and deep learning can judge which teaching style suits them and go to any lecture, but those new to the subject should stay with one teacher for some time to understand and absorb the ideas.

### How to study the subject

[Q] [00:05:32] A student says many in the class are new to nearly everything in this semester, deep learning included, and asks how to proceed: which books to use, how to divide time for the subject, and whether to start with the slides or a book.

[A] [00:05:58] The instructor answers from personal experience. When the instructor finished a BTech, long ago, these subjects had not yet developed; the instructor had a core computer science background (algorithms, mathematics) and learned machine learning after the field grew and the hype began [unclear: "in the late 2018, 90s"]. The advice is in levels:

- At this early stage, stick to the lectures (live and recorded) and the slides, because they start from zero. Reading the book from day one may leave much not understood.
- After three or four lectures, move slowly to the Ian Goodfellow book [heard: Jan Goodfellow, Yarn Goodfellow], *Deep Learning*, which the instructor calls the bible of deep learning [heard: planning]. It is the standard reference and explains the theory with many coding examples.
- At a third level, watch YouTube lectures from Stanford Online or Andrew Ng for deeper ideas.
- For any confusion, email the instructor; the ways to get in touch were given in the last class.

Some classes will include demonstrations of setting up and running a deep learning model, with a good deal of coding shown as topics are covered, so the class will get coding practice too.

[00:08:01] Since this is semester 1, the class is learning machine learning alongside deep learning, and should relate the two: their similarities and differences. Most of what is taught here also appears in Machine Learning, which may confuse at times. The instructor's view is that machine learning would ideally come in the first semester and deep learning in the second, so taking both together needs extra effort, even for working professionals. Extra effort in the first semester will make the rest of the course easy and will help in choosing electives in later semesters. Students often wonder why deep learning is needed at all when machine learning exists, and what the basic difference is: most ideas overlap, apart from the architecture, and that is what to look at.

### Course notes

- [00:10:10] A student wrote in the chat that the course handout [heard: code send out] is not on Taxila (the course portal). The instructor will upload it to Teams after this class.

### Machine learning and deep learning, restated

[00:10:42] The difference between machine learning and deep learning was covered at length in the last class. In traditional programming the system is given the input (and the rules) and produces the output. In machine learning the system is given the outputs and learns from them what the mapping from input looks like. Deep learning differs from machine learning in its architecture: it learns the more important patterns from the features presented to it. When the number of features is large and the dataset itself is very complex, deep learning is used.

### The perceptron and the biological neuron

[00:11:46] Deep learning architecture is built on one unit, the perceptron. The perceptron closely resembles a biological neuron. The human nervous system is made of the brain, the neurons and the spinal cord, and the brain receives and processes signals through its basic units, biological neurons.

[00:11:46] The instructor's example: touching something to feel whether it is hot or cold. The neurons in the palm send a signal to the brain, the brain quickly works out that the object is hot, and it tells the hand to move away. The information travels through many neurons. One part of a neuron is the dendrite, which carries incoming information into the neuron. The neuron's cell body, commonly called the soma, processes the information it receives from the dendrites. Once the information is processed, the brain understands that it must instruct the neurons in the palm so the palm moves away from the hot object.

[00:13:50] The signal is passed on through the synapses: the connections between neurons are called synapses. When one thing sends information and another receives it, there must be input signals and output signals, and the output of one neuron is often the input of another. Seen as blocks: a block takes an input, processes it and gives an output, and if that output is fed into another block it becomes that block's input. The output of one block becomes the input of the next.

### The biological neuron structure (M page 8)

[00:14:53] The instructor shows the picture of a biological neuron (M page 8) and enlarges it. The red cell with a nucleus is the cell body, the soma; take it as a neuron in the brain. A human brain has about 10^10 neurons, and each neuron is connected to about 10^6 or 10^7 other neurons [the module PDF, M page 6, gives about 10^(4 to 5) connections per neuron], so the nervous system holds huge networks of neurons.

[00:15:54] The dendrites are where the signal comes into the cell body, which processes it. The axon transmits the output signal on to other neurons. The points through which other neurons receive the signal, where one neuron connects to the next, are the synapses. So there are four key components (as listed on M page 8):

- Dendrites: receive signals from other neurons.
- Cell body (soma): processes the incoming signals.
- Axon: transmits the output signal.
- Synapses: the connection points between neurons, where other neurons receive what was sent.

### Neurons and everyday intelligence

[00:16:55] All of this works by signals, so neurons must be able to hold some kind of intelligence. The instructor's examples of this reflex intelligence: walking on a road and moving aside when a vehicle comes towards you (you cannot just walk down the middle of the road); pulling your hand off a hot object; closing your eyes at once when there is a lot of dust in the air. These come from neurons continuously receiving and sending signals between the brain and the body part concerned. The nervous system is made of neurons, and each neuron has this structure: dendrites to receive signals, synapses to connect to other neurons, the axon as the link between neurons, and the cell body, the soma, which processes the information.

### From the biological neuron to the neural network

[00:17:59] If the same idea is turned into an architecture, that architecture should be able to:

1. receive an input signal;
2. process that input signal;
3. store some information, which gives it some kind of intelligence (what it has learned);
4. transmit that intelligence to the next node.

[00:19:04] If such an architecture can be copied into a computational one, it is very useful. That is why the idea of the biological neuron was carried over into what is called a neural network: an architecture that closely resembles the nervous system, the interconnection of neurons. Because it takes its architecture from the biological neuron, it is called a neural network. It needs input nodes, the ability to process what comes from the input nodes, the ability to store what it has learned, and the ability to pass what it has learned on to other nodes.

[00:20:07] When all the nodes in the network work in tandem, the network can process a piece of information. In the body, touching something hot leads to the quick decision to pull the hand away, and the whole process is carried out by neurons. In the same way, a system is presented with complex input. From it the system must understand what the input is about and what patterns are present in the input data, learn the most useful patterns after processing, and pass what it has learned on to other nodes as defined information. Finally, at the output, the features or information put into the architecture should be refined so that they can be used for some downstream task.

[Instructor asks] [00:21:10] Is it clear how neural architecture evolved from biological neurons, how the biological neuron structure resembles the computational neural architecture, and why the name is neural networks? Any questions? (The part ends here, on this question, before any reply.)

---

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

---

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

---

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

---

## Part 5 of 6 (01:24:47 to 01:46:50)

This part explains why hidden layers let a neural network handle data that a straight line cannot split. The instructor describes the hidden layer as projecting each input point into a higher dimensional space, in the hope that the points become linearly separable there. A long exchange with one student follows on whether a neural network "converts non-linear to linear", and the instructor sets this against non-linear and non-parametric models such as decision trees. A second student asks whether neural networks only classify; the instructor explains classification and regression, with house prices as the example, and shows that the perceptron's threshold on z turned a regression output into a classification. The part ends with why neural networks are used at all: data with a very large number of features, such as images. No deck slide can be identified for this stretch: the deck's slides are pictures with no text, and the instructor appears to be talking over the board rather than a slide.

### Linearity, non-linearity and projecting to a higher dimension

[01:24:47] The instructor takes a feature vector with two features, X1 and X2, and a target Y that takes the values 0 and 1. The values of X1 and X2 are such that no linear decision boundary can be drawn to separate the two values of Y. The first idea that comes to mind is to project X1 and X2 into some other space, and hope that in that space the data becomes linearly separable.

[01:25:50] The instructor stresses the word "hope": there is no guarantee that the projected data will be linearly separable. The inputs are not changed. The same data point is represented in another, possibly much higher, dimension. For example, take the point (2, 3) [heard: a.23] in the X1, X2 plane. Projecting it into an N dimensional space means that space has N features, which are engineered from the original ones. So the same point, (2, 3) in 2D, might become a point with coordinates such as 490 [unclear: the captions give "49000" and then "490"], minus 1, and so on up to some value XN such as 100.

[01:26:53] The point itself stays the same; it is only represented in a higher dimensional space. The purpose is that a point set that is not linearly separable in the 2D plane may become linearly separable once projected higher. The instructor says this is exactly what the hidden layer does: it takes the input, projects it into another, higher dimensional space, and tries to create a decision boundary there that separates the classes linearly.

[01:27:54] Without a hidden layer the model is the plane W1 X1 + W2 X2 + B, which is linear. The hidden layer applies a suitable transformation function, the activation function, and so projects the point (X1, X2) into some N dimensional space, hoping the data becomes separable. One hidden layer does this once; a second hidden layer may separate the points further. The more hidden layers, the more non-linearity they introduce and the better they can separate the points. Separating the points means telling them apart, and telling them apart means understanding the patterns in the data.

[01:28:55] So hidden layers address non-linearity by projecting points into a higher dimension, in the hope that points which were not linearly separable in two dimensions become so. Sometimes, because the data is complex, even three or four dimensions are not enough, and the points have to be projected higher still. As a result, the decision boundary, which was a straight line, can bend into curved shapes (the instructor draws several on the board). Much more complex decision boundaries become possible.

[01:29:59] These let the model separate many data points. Real-life data is mostly non-linear, so non-linearity has to be introduced: through activation functions and by projecting the data points into higher dimensional spaces, hoping that at some point they are linearly separable. The instructor then sums up what a neural network is: a linear model with some modifications. Linear models are stacked one after another, non-linearity is introduced into them through activation functions, and the input points are projected to other points in space.

[01:30:59] By doing so, the hope is that data which is not linearly separable in lower dimensions becomes linearly separable in some N dimensional space. That is the objective.

### Does a neural network turn non-linear data into linear?

[Q] [01:31:24] A student checks their understanding: non-linearity cannot be used directly, so it has to be converted to linearity, and the methods are different mathematical ways of doing that.
[A] [01:31:42] The instructor asks whether the student means non-linearity to linearity or the other way round.

[Q] [01:31:47] The student explains: real cases are all non-linear, and since machine learning or AI only recognises a linear way to separate things, the non-linear data has to be converted to linear before the process continues. Is that what the instructor is saying?
[A] [01:32:09] The instructor agrees, but adds that these are often still called non-linear models, because their architecture is not a straight line.

[Q] [01:32:26] The student says that within the model, it is still doing the conversion, projecting the non-linear to linear.
[A] [01:32:32] The instructor does not fully agree at this point, because sometimes one starts with a non-linear model in the first place.

[Q] [01:32:45] The student asks whether it depends on the case.
[A] [01:32:47] Yes. In this case the student's view holds: a neural network is itself a linear model into which non-linearity is introduced. But it is quite possible to start with a non-linear model to fit the data. So it is not true that every model is linear and is made non-linear so the data becomes linearly separable. In many cases one starts with a non-linear model.

[Q] [01:33:29] The student takes an overall view: what is being done is to establish a mathematical equation that applies whether the data is linear or non-linear. Is that the intention?
[A] [01:33:43] Mathematically, yes. The mathematical objective is to minimise the objective function, which is the error function. Doing this, one always ends up with a mathematical equation, so all models are essentially mathematical equations.

[01:34:08] The instructor adds that there are non-linear models and linear models, and parametric and non-parametric models. In parametric models the parameters are adjusted. In other models the parameters cannot be adjusted directly; they are chosen by the system itself. These are non-parametric models. So not every model follows the route of starting linear, introducing non-linearity and making the data linearly separable, and not every model has its parameters adjusted. Decision trees are an example of a non-parametric model: there one does not control the parameters, only the hyperparameters. Hyperparameters come up in the Machine Learning course, and the instructor will also teach them in this course.

[01:35:08] Still, for neural networks at this stage, the student's interpretation is fine: the neural model is essentially linear, it is transformed using a transformation or activation function, and the input points are projected into a different space where they become linearly separable.

[01:36:09] The hope is that data not linearly separable in the lower dimension becomes so in the higher dimension. For understanding how a neural network works, this concept is enough. For machine learning in general the answer is no, because one can start with non-linear modelling.

### Classification and regression

[Q] [01:36:40] A student asks whether a neural network always does classification: when the data is separated, the model does not predict an exact value, it only draws a boundary and decides whether a point is in class A or class B.
[A] [01:37:04] The instructor says no. Class A and class B come from classification, but a neural network can also do regression; a future lecture covers how. The student has this impression because the examples used so far to show how a neural network works (the AND, OR and XOR gates) were about drawing a decision boundary between data points. The instructor then gives an overview of classification and regression.

[01:37:04] The same kind of model can predict house prices from features such as location and number of bedrooms. House prices for an area are continuous values: a price might be 520 rupees per square foot, or as high as 3,500 or 5,000 rupees per square foot. Discrete values, by contrast, take one of a fixed set of values: 0 and 1; or minus 1, 0 and 1; or 0, 1, 2 and 3.

[01:39:13] Because the number of possible values is fixed, these are discrete. Classification is the task of mapping each output to one of a distinct set of classes. The set {0, 1} is a two class problem, {minus 1, 0, 1} a three class problem, and {0, 1, 2, 3} a four class problem. A continuous target, by contrast, can be any real value, for example 3,200.50 [unclear: given as "3200.50 Pais"; perhaps rupees and paise] or 720 rupees.

[01:40:20] For continuous values, regression is used. The instructor's point is that the base is regression: classification is regression whose output is capped into a distinct set of values. In the earlier worked example, the values of z that came out were continuous [unclear: the instructor reads them as "1.50, minus 0.5, minus 1.5"; the AND gate example in part 3, with W1 = 1, W2 = 1, B = minus 1.5, gave z = minus 1.5, minus 0.5, minus 0.5 and 0.5]. That regression output became a classification through one condition: when z < 0, output 0; when z >= 0, output 1.

[01:41:22] So the continuous values were mapped to 0 and 1. In the same way, a regression problem that takes a whole range of continuous real values can be capped into classes. The instructor asks the class to imagine a condition on price.

[01:42:03] (A student suggests labelling high prices "premium" or similar.) The instructor sets the condition: if price < 3,000, output 0; if price >= 3,000, output 1. All prices below 3,000 map to 0 and all prices at or above 3,000 map to 1, so the same problem turns from a regression problem into a classification problem. Had the perceptron example simply output the z values themselves, it would have been a regression problem. The aim there was to find two classes, 0 and 1, which is why the threshold condition was given: z >= 0 gives 1 and z < 0 gives 0.

[01:43:08] So the problem was turned into classification, even though the raw output was continuous; the instructor points back to the board, where the actual z values are. If those values themselves were wanted, it would be regression. Because that problem cared about the class, not the value, the output was mapped. Neural networks can do both: when the continuous values matter, use regression; when only discrete classes matter, map the same output to the required set of classes, and it becomes classification.

[01:44:13] Two later lectures cover how neural networks are used for regression and for classification. The student confirms the question is answered.

### Why neural networks rather than ordinary machine learning

[Q] [01:44:39] The same student asks what the difference is between an ordinary machine learning model and a neural network, since the instructor said a regression problem can be converted to classification with a neural network.
[A] [01:44:57] The instructor says that conversion is possible with ordinary machine learning too. The fundamental difference is that neural networks handle non-linearity better on complex data sets with many features. An ordinary data set has at most something like X1 to X3000 features. A very complex data set is something like an image, where each pixel is a feature.

[01:46:00] Take an image of size 224 x 224 [heard: 224 plus 224] with three channels, red, green and blue. Across the three channels each pixel carries information, so each is a feature, and the total number of features is huge (224 x 224 x 3 = 150,528; the instructor does not state the figure). An ordinary machine learning algorithm may not handle this properly.

[01:46:37] So when the feature set becomes very complex, when the number of features grows many times over, and when more refined information about features is needed, one switches to a neural network. The student says this is clear.

(The part ends here, at 01:46:50, at the end of this answer; part 6 opens with the instructor asking for further questions and reviewing the slides.)

---

## Part 6 of 6 (01:46:54 to 02:10:05)

The last part of the class. After a final call for questions, the instructor walks back through the module 2 deck (M pages 8 to 48) to check that everything on it has been covered: the biological neuron, weights and biases, the activation function, the comparison of biological and artificial neurons with its point about parallel computation, hidden layers, applications, the perceptron and the logic gates (with a warning about the deck writing the bias as w0), the XOR problem and curved decision boundaries, and the objective function. The instructor then gives a first look at how a perceptron learns: the weight update rule with a learning rate, sketched on the whiteboard (deck slide 7), and the idea of gradient descent down a bowl-shaped error curve. The class ends with what comes next and one student question about shared notes.

### Recap of the deck: the neuron, weights and the activation function (M pages 8 to 13)

[01:46:54] The instructor asks if there are any more questions, then says the class will check today's work against the slides so that everyone can relate the slides to what was covered, and anything missed will be covered now. The class began by drawing the analogy between the biological neuron and the perceptron, which is where the name "neural network" comes from: the structure of a biological neuron (M page 8), what a perceptron looks like, and what a neural network looks like.

[01:47:57] Then came weights and biases and how they are written, and the main topic of the day, the activation function and why it is needed. The comparison of biological and artificial neurons (M page 13) is very theoretical and the class should read it on their own. The one point the instructor stresses is parallel computation. A neural network also computes in parallel: it does not compute w1x1 first, then w2x2, then w3x3. All of these are computed at the same time, layer by layer, which is why the sum is written as a single expression, summation of w_i x_i plus b. This makes all the nodes of a layer learn at the same time [heard: "at the center"]. Until all of them are computed, the activation function cannot fire: the activation function is applied only once the sum of w_i x_i plus b is ready, so the nodes have to work simultaneously.

### Recap: hidden layers (M page 15)

[01:48:57] Hidden layers were covered today and in the last class. They are placed between input and output to bring in non-linearity. An activation function is applied on each hidden layer so that the inputs are projected into a higher dimensional space, and so that each hidden layer learns something meaningful from the input features. If the first hidden layer is H1, then H1 = f(x); H2 = f(H1); H3 = f(H2); and finally [01:50:01] y = f(H3). So every layer is indirectly related to all the others, because each layer depends on the layer before it.

### Recap: applications (M page 17)

[01:50:01] The deck lists applications such as image classification and financial prediction. The instructor does not dwell on them, because neural networks are used almost everywhere, and the class will see them later through code: how an image is classified and how a prediction is made. Financial prediction, for example the price of a given stock tomorrow, gives a continuous value, so it is [01:51:03] a regression problem, and neural networks can handle it. Image classification, deciding whether an input image shows a dog, a cat or a tiger, is a classification problem, and neural networks handle that too. Both are covered in detail later, because the handout has two separate lectures: neural networks for regression and neural networks for classification.

### Recap: the connectionist model and the perceptron (M pages 19 to 31)

[01:51:03] The connectionist model (M pages 19 and 20) is about how the neurons are connected to each other. Then comes the perceptron, the simplest form of artificial neuron, introduced in 1958 (M page 22). The truth table for the AND gate (M pages 26 and 27) was already taught in class and the class can check it.

[01:52:04] The deck picks different weights from the ones the instructor used. It does not matter which weights are chosen, because they start out random. That is why the deck says "one solution": there can be many solutions with different weights and biases. The deck writes the bias as w0. The instructor explains the convention: w0 is the same as b, a weight of its own, and its input x0 is always 1. The deck mixes the two notations, since its diagram shows an input of 1 with weight b while its equation uses w0 and x0, so the class may follow the instructor's examples to avoid confusion. In the term w0x0, w0 is the weight that plays the part of b, and x0 is 1.

[01:53:11] The AND gate is linearly separable (M page 28); the instructor showed this in class by drawing a line that separates the dots. The OR gate (M pages 29 to 31), which the instructor left to the class, works the same way: its data points are the mirror image of the AND gate's, since AND has three 0s and one 1 while OR has three 1s and one 0. So it is linearly separable too, and the dotted line in the figure, which is the model, separates the blue dots from the red dot. Again the deck gives one solution in terms of w0, w1 and w2. The instructor repeats: do not be confused, w0 and b are the same thing, and [01:54:14] x0 is always fixed at 1, so the bias term can be read as an input x0 whose value is always 1, with weight w0.

### Recap: the NOT gate (M pages 33 and 34)

[01:54:14] The deck then has "How does a perceptron learn?" (M page 33). The instructor will not teach that today, because perceptron learning needs the neural network learning process first, and it is not essential at this point since the perceptron here is not yet learning anything. Still, the instructor will give an idea of it before the end of the class, because it is on the slides. The NOT gate (M page 34) works the same way as the others. The deck calls the weighted sum h where the instructor used z: if z >= 0 the output is 1, and if z < 0 the output is 0. z and h are the same thing.

[01:55:16] The NOT gate is also linearly separable: the threshold line separates the blue dot from the red dot [heard: "Rapop"].

### Recap: XOR and curved decision boundaries (M pages 41 to 46)

[01:55:16] For XOR (M pages 41 and 42), no single straight line can separate the points. Different lines can be tried, and none of them separates the two kinds of points. The class also covered linearly and non-linearly separable data (M pages 45 and 46), and the instructor thinks the class now has a fair idea of what non-linearity is. [01:56:20] In the figure, one data set is linearly separable, and the other is not, so no straight line works and a curved line separates the red and blue points. This was possible because the data was separated in a higher dimensional space.

[01:56:20] The instructor adds one point forgotten earlier. Once the data points have been transformed into a higher dimensional space and made linearly separable there, they have to be projected back to the original space; they cannot be left there. [01:57:22] When the data is projected back, the separating line is no longer straight in the lower dimension: it becomes a curve [heard: "cut line"]. So the data is linearly separable in the higher dimension, and back in the original dimension the decision boundary that separates the red [01:58:27] and blue points is a curve.

### Recap: what has to be learned (M pages 47 and 48)

[01:58:27] The parameters w0, w1, w2 have to be learned (M page 47). For that there is an objective function, the loss function: the deviation of the desired output, or target, from the computed output. The deck calls the target t; it is the ground truth [heard: "ground proof"], which the instructor has been calling y. So the deviation between y and y-hat is what is minimised. The inputs x are the features, the columns, and the target output t (or y) is the required label, the ideal output. M page 48 repeats the same thing. That is what was learned today.

### A first look at how a perceptron learns: the update rule (deck slide 7)

[01:59:29] Before ending, the instructor gives a brief idea of learning, because it is on the slides. It will be covered in detail with neural network training, when the class solves the XOR problem and sees how hidden layers and activation functions solve it, and when gradient descent is taught, probably in the next class. That is why the instructor deliberately did not cover it yet. There is no need to understand it in detail now.

[01:59:29] The deck has something called the learning rate, eta [heard: "meter"], which will be taught in detail next class. Take the parameters to be updated: [02:00:31] b (which is the same as w0), w1 and w2. They start with random values; call the current value of w0 its old value. Then the new value is:

w0_new = w0_old + eta * (dE/dw0)

where eta is the learning rate and dE/dw0 is the partial derivative of the error with respect to w0. That is the formula for updating the weight.

[02:01:36] This must also be multiplied by x_i. For w0 the input is x0, and x0 = 1 because the bias input is 1. So the rule reads w0_old plus eta times the derivative with respect to w0, times x0. The error function is the objective function seen earlier; it can also be called the loss function. The instructor first says the derivative of the weight with respect to the error, then corrects it to the opposite: the partial derivative of the loss (error) function with respect to w0. In the same way:

w1_new = w1_old + eta * (dE/dw1) * x1

[02:02:40] w2_new = w2_old + eta * (dE/dw2) * x2

This is how each weight is updated. w0 is the bias, so the first rule updates b, the second updates w1 and the third updates w2. w0, w1 and w2 start as randomly initialised weights, and during neural network training they are updated. The objective is to update the weights and biases until the model is [02:03:43] right.

[02:03:43] The instructor goes over it again. The new weight is the old (initialised) weight plus eta, a constant called the learning rate, for example 0.001 (the whiteboard reads 0.01 or 0.001 [unclear: 0.001 as spoken]). What the learning rate is will be taught later; this is an overview. The learning rate multiplies the partial derivative of the loss (error) function with respect to w0, because w0 is the parameter being found, and that is multiplied by the input that goes with w0, which is x0. For w1_new it is w1_old plus eta times the derivative of the error function with respect to w1, multiplied by x1. [02:04:44] The same is repeated up to the last weight:

wn_new = wn_old + eta * (dE/dwn) * xn

These are the fundamentals of how weights and biases are learned, and the class will learn them in more detail later.

(Note for the writer: as spoken and written on the whiteboard, the rule has a plus sign and multiplies the derivative by x_i. Gradient descent proper subtracts the gradient, w_new = w_old - eta * dE/dw, and the input x_i is already inside dE/dw. The perceptron rule on M page 33 is w_i_new = w_i_old + eta (t - y-hat) x_i, which is where the plus sign and the x_i come from. The instructor's mid-sentence "this should be opposite" may refer to the sign, or to the order of "weight with respect to error". Check against the next lecture before writing it up.)

### Gradient descent and the learning rate (deck slide 7)

[02:04:44] Think of the error function as a convex bowl. If the error starts high up on the side of the bowl, it descends step by step until it reaches the bottom, the minimum (the instructor first says the local minimum [heard: "local meaning"], then just the minimum). The error converges at that point. If the starting point is the top of a hill and the minimum is the bottom of the hill, [02:05:46] the error gradually descends and converges. This algorithm is called gradient descent. The partial derivative is the slope, and the algorithm uses the slope to decide how to move. The learning rate is the step size: how big a step is taken each time on the way down to the minimum, the rate at which the curve is descended, or the proportion of the slope used to slide down. The learning rate is an important hyperparameter: [02:06:51] it sets how fast or how slow the descent is. If the learning rate is too high, the minimum may be missed: the steps are so large that the point never reaches the bottom and the error jumps from one side to the other. If it is too low, the descent crawls and barely moves, so training becomes very slow. So the learning rate has to be chosen carefully, to give the right step towards the minimum. That is why the learning rate is needed. There is the old value, the new value, and the gradient of the error used to update it. The gradient is the partial derivative of the loss function with respect to the weights and biases.

[02:07:52] One example of a loss function, seen earlier, is:

E = (1/n) * sum_{i=1}^{n} (y-hat_i - y_i)^2

(the instructor says y-bar [heard: "Y bar"] but means y-hat, as the whiteboard shows). The partial derivative of this is taken with respect to each weight. y-hat is w0x0 + w1x1 + w2x2, and y is known for each instance. So it is possible to take the partial derivative with respect to w0, w1 and w2: there is no unknown in the equation, because y-hat is written out in terms of the weights and the inputs, and y is given.

### Course notes

[02:08:53] Next class: gradient descent, then regression and classification. Meanwhile the class should go through the lecture recording and the notes.

[02:08:53] The instructor will upload the annotations used in class for anyone who finds them useful.

### Closing question

[Q] [02:09:34] A student asks, as the class ends, why the shared section in Teams has only the recording for the previous lecture and no notes or slides [heard: "BPE"; unclear: likely "PPT"].

[A] [02:09:47] The instructor did not share them because very little was covered in that class, and will share them today.

[02:10:05] The class ends here; the transcript ends with the goodbyes, so nothing is cut at the end of this part.
