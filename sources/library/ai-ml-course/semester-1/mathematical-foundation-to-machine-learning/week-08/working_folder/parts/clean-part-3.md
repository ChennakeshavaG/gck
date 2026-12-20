## Part 3 of 6 (00:40:17 to 00:58:55)

This part ends Lecture 7 and opens Lecture 8. The instructor sums up the worked chain-rule example from his notebook and why reusing the pieces is called automatic differentiation, then reads the deck Lecture_7.pdf from page 15 to page 24: the formal statement of automatic differentiation on a computation graph (input, intermediate and output variables, elementary functions and parent nodes), and the full derivation of backpropagation through one sigmoid layer (the sigmoid derivative, the diagonal Jacobian, the Hadamard product, and the gradients of the loss with respect to the weight matrix, the bias and the input). After a break of about seven minutes he opens the deck Lecture_8.pdf, says where the course is heading (support vector machines), and reads the first line of the introduction slide, which recalls the Taylor and Maclaurin series. The part ends in what sounds like a side conversation unrelated to the lecture, which is left out.

### The worked example, simplified, and why it is called automatic differentiation

[00:40:17] [on screen: notebook, MFML_NSP1_26_Oct_SEM1_Session_6_Notes, page 13 of 15] The screen shows the end of the worked chain-rule example from the previous part. The board reads, line by line (the intermediate variables are $a = x^2$, $b = e^{a}$, $c = a + b$, $d = \sqrt{c}$, $e = \cos c$, with $\partial d/\partial c = \frac{1}{2\sqrt{c}}$ and $\partial c/\partial a = 1$ written at the top):

$$
\frac{df}{dx} = 1\cdot(-\sin c)\left[1\cdot e^{a}\cdot 2x + 1\cdot 2x\right] + 1\cdot\frac{1}{2\sqrt{c}}\left[2x e^{a} + 2x\right]
$$

$$
= -\sin(a+b)\left[e^{x^2}+1\right]2x + \frac{1}{2\sqrt{a+b}}\left(e^{x^2}+1\right)2x
$$

$$
= -\sin\left(x^2+e^{x^2}\right)\left[e^{x^2}+1\right]2x + \frac{1}{2\sqrt{x^2+e^{x^2}}}\left(e^{x^2}+1\right)2x
$$

$$
= 2x\left[-\sin\left(x^2+e^{x^2}\right) + \frac{1}{2\sqrt{x^2+e^{x^2}}}\right]\left(e^{x^2}+1\right).
$$

[Note for the writer: this matches $f(x) = \sqrt{x^2+e^{x^2}} + \cos\left(x^2+e^{x^2}\right)$, the standard example of this kind. Check: $\frac{d}{dx}\left(x^2+e^{x^2}\right) = 2x + 2x e^{x^2} = 2x\left(1+e^{x^2}\right)$, so $f'(x) = 2x\left(1+e^{x^2}\right)\left[\frac{1}{2\sqrt{x^2+e^{x^2}}} - \sin\left(x^2+e^{x^2}\right)\right]$. The board is correct.]

The instructor says this is the simplified form. It looks lengthy, but it is the algorithmic way. It is algorithmic because a piece evaluated once, such as $\partial a/\partial x$, or the whole bracket $\left(e^{x^2}+1\right)2x$, is used twice: whatever has been evaluated earlier is used again in the steps that follow. That reuse is why the method is called automatic differentiation. The pieces are evaluated separately and then combined.

### Formalization of automatic differentiation

[00:40:17] [on screen: deck Lecture_7.pdf, page 15 of 26, "Formalization of Automatic Differentiation"] The slide reads: let $x_1, \dots, x_d$ be the input variables, $x_{d+1}, \dots, x_{D-1}$ the intermediate variables, and $x_D$ the output variable. Then

$$
x_i = g_i\left(x_{\mathrm{Pa}(x_i)}\right),
$$

where the $g_i$ are elementary functions, also called forward propagation functions, and $x_{\mathrm{Pa}(x_i)}$ is the set of parent nodes of the variable $x_i$ in the graph.

The instructor explains: instead of a single input variable there are now $x_1, x_2, \dots, x_d$. These inputs go through the hidden layers, the same activation function is applied, and the values $x_{d+1}$ to $x_{D-1}$ are the intermediate variables.

[00:41:21] [on screen: the same page, with a sketch drawn beside it: an input node, boxes for the hidden layers, and an output node] He compares this with the network sketch from earlier: $x$ is the input variable, the first hidden layer gives $f_1$, the second hidden layer gives $f_2$. These $f_1, f_2, \dots$ are what the slide calls $x_{d+1}$ up to $x_{D-1}$, the intermediate variables. The last one, $f_K$, is the output variable; on the slide it is $x_D$. The whole scenario is written as $x_i$ equal to an elementary function $g_i$ applied to its parent nodes. He recalls the earlier example where, for an elementary function, $d$ and $e$ are the nodes coming from $c$: for $d$ and $e$, the node $c$ is a parent. $\mathrm{Pa}$ stands for parental.

[00:42:21] [on screen: the same page; the instructor writes $z = x + y$ with nodes $x$ and $y$] He gives an example: $z = x + y$. Here $x$ and $y$ are input variables, the elementary operation is plus, and it produces $z$. For this $z$, $x$ (and $y$) are the parent nodes. So by taking the parent nodes and applying the elementary function $g_i$, one gets $x_i$.

[00:42:21] [on screen: deck Lecture_7.pdf, page 16 of 26, "Formalization of Automatic Differentiation", continued] The slide reads: now,

$$
f = x_D \;\Rightarrow\; \frac{\partial f}{\partial x_D} = 1.
$$

For the other variables, using the chain rule,

$$
\frac{\partial f}{\partial x_i} = \sum_{x_j:\, x_i \in \mathrm{Pa}(x_j)} \frac{\partial f}{\partial x_j}\,\frac{\partial x_j}{\partial x_i} = \sum_{x_j:\, x_i \in \mathrm{Pa}(x_j)} \frac{\partial f}{\partial x_j}\,\frac{\partial g_j}{\partial x_i}.
$$

The slide adds that the last equation is the back propagation of the gradient through the computation graph, and that for neural network training the error of the prediction with respect to the label is propagated back.

The instructor explains that $f$ is the final output variable $x_D$, so $\partial f/\partial x_D = 1$. Then $\partial f/\partial x_i$ is $\partial f/\partial x_j$ times $\partial x_j/\partial x_i$, where $x_j$ runs over the nodes that have $x_i$ as a parent. Since $x_j$ has already been defined as $g_j$ of its parents, $\partial x_j/\partial x_i$ can be written as $\partial g_j/\partial x_i$.

[00:43:22] This is called the formulation of automatic differentiation, and it is what helps in backpropagation and other things.

### Backpropagation through a sigmoid layer: the set-up

[00:43:22] [on screen: deck Lecture_7.pdf, page 17 of 26, "Backpropagation Through a Sigmoid Layer: A Complete Derivation"; the instructor sketches an input layer feeding a hidden layer] The slide reads: consider a standard neural-network layer

$$
Z = Ax + b, \qquad (1)
$$

$$
a = \sigma(Z), \qquad (2)
$$

where $x \in \mathbb{R}^n$ is the input column vector, $A \in \mathbb{R}^{m\times n}$ is the weight matrix, $b \in \mathbb{R}^m$ is the bias vector, $Z, a \in \mathbb{R}^m$ are the pre-activation and activation vectors, and $\sigma(z) = \frac{1}{1+e^{-z}}$ is the sigmoid function.

The instructor says this looks simple. There is an input layer $x_1, x_2, x_3$ and a hidden layer. When the input layer is fed to the first hidden layer, with weight matrix $A$ and bias $b$, one evaluates $Z = Ax + b$; this is the weight matrix times the input [unclear: "W double transpose", likely $W^{\mathsf T}x$ in another common notation]. After evaluating $Z$, the activation function, here the sigmoid, is applied, giving $a = \sigma(Z)$.

### The derivative of the sigmoid

[00:44:23] [on screen: deck Lecture_7.pdf, page 17 of 26; the instructor writes $a = \sigma(z)$ and $\dfrac{\partial \sigma(z)}{\partial x} = \,?$] The sigmoid function is $\sigma(z) = \frac{1}{1+e^{-z}}$.

[Instructor asks] What is the derivative of $\sigma(z)$? What does it give?

He answers it himself. For each neuron, $a_i = \sigma(Z_i)$. The students will have met this in their machine learning course: differentiating $\frac{1}{1+e^{-z}}$ and simplifying gives $\sigma(z)\left(1-\sigma(z)\right)$.

[on screen: deck Lecture_7.pdf, page 18 of 26, "Continued"] The slide reads: let the loss function be Loss, a scalar. Define the backpropagated error signals

$$
\delta^{(a)} = \frac{\partial\,\mathrm{Loss}}{\partial a}, \qquad (3)
$$

$$
\delta^{(Z)} = \frac{\partial\,\mathrm{Loss}}{\partial Z}. \qquad (4)
$$

For each coordinate, $a_i = \sigma(Z_i)$ and $\sigma'(z) = \sigma(z)\left(1-\sigma(z)\right)$. Thus

$$
\frac{\partial a_i}{\partial Z_i} = a_i\left(1-a_i\right).
$$

The instructor stresses that since $a_i = \sigma(Z_i)$, the derivative is $a_i(1-a_i)$, and this is the thing to keep in mind.

[Note for the writer: the check is $\sigma(z) = (1+e^{-z})^{-1}$, so $\sigma'(z) = \frac{e^{-z}}{(1+e^{-z})^2} = \frac{1}{1+e^{-z}}\cdot\frac{e^{-z}}{1+e^{-z}} = \sigma(z)\left(1-\sigma(z)\right)$, since $1-\sigma(z) = \frac{e^{-z}}{1+e^{-z}}$. Correct as stated.]

### The Jacobian of the activation is diagonal

[00:45:24] [on screen: deck Lecture_7.pdf, page 19 of 26, "Continued"] The slide reads: since the sigmoid function is applied elementwise, $a_i = \sigma(Z_i)$, so $a_i$ depends only on $Z_i$ and not on $Z_j$ for $j \ne i$. Therefore

$$
\frac{\partial a_i}{\partial Z_j} = 0 \quad \text{for } i \ne j.
$$

The instructor explains: with the sigmoid activation $a = \sigma(Z)$, differentiating $a_i$ with respect to $Z_i$ gives $\sigma(Z_i)\left(1-\sigma(Z_i)\right) = a_i(1-a_i)$. Differentiating $a_i$ with respect to some other $Z_j$ gives 0, because $a_i$ has no $Z_j$ component in it. So the answer is 0 for $i \ne j$.

[00:45:24] [on screen: deck Lecture_7.pdf, page 20 of 26, "Continued"] He recalls that the gradient of a vector with respect to a vector is a matrix. The slide reads: the Jacobian matrix of $a$ with respect to $Z$ is

$$
\frac{\partial a}{\partial Z} =
\begin{bmatrix}
\dfrac{\partial a_1}{\partial Z_1} & \dfrac{\partial a_1}{\partial Z_2} & \cdots & \dfrac{\partial a_1}{\partial Z_m}\\[2mm]
\dfrac{\partial a_2}{\partial Z_1} & \dfrac{\partial a_2}{\partial Z_2} & \cdots & \dfrac{\partial a_2}{\partial Z_m}\\
\vdots & \vdots & \ddots & \vdots\\
\dfrac{\partial a_m}{\partial Z_1} & \dfrac{\partial a_m}{\partial Z_2} & \cdots & \dfrac{\partial a_m}{\partial Z_m}
\end{bmatrix}.
$$

Since $\frac{\partial a_i}{\partial Z_j} = 0$ for $i \ne j$ and $\frac{\partial a_i}{\partial Z_i} = a_i(1-a_i)$, the Jacobian becomes

$$
\frac{\partial a}{\partial Z} =
\begin{bmatrix}
a_1(1-a_1) & 0 & \cdots & 0\\
0 & a_2(1-a_2) & \cdots & 0\\
\vdots & \vdots & \ddots & \vdots\\
0 & 0 & \cdots & a_m(1-a_m)
\end{bmatrix}.
$$

[00:46:25] The instructor goes through the entries: in $\partial a_1/\partial Z_1$ both suffixes are 1, and when the suffixes are the same the entry is $a_1(1-a_1)$. The entries $\partial a_1/\partial Z_2$ and the other off-diagonal ones vanish to 0. Only the diagonal elements remain: for $i = j$ the entry is $a_i(1-a_i)$, for $i \ne j$ it is 0.

He explains why it is called $J$: the Jacobian is the collection of all first-order partial derivatives. Here only the diagonal elements remain, the others vanish, and the diagonal holds $a_i(1-a_i)$.

### The chain rule from the loss to the pre-activation, and the Hadamard product

[00:46:25] [on screen: deck Lecture_7.pdf, page 21 of 26, "Continued"; the instructor writes the chain $L - a - Z - A,\ b$ beside it] The slide reads: in compact form,

$$
\frac{\partial a}{\partial Z} = \operatorname{diag}\left(a \odot (1-a)\right).
$$

Applying the chain rule componentwise,

$$
\frac{\partial\,\mathrm{Loss}}{\partial Z_i} = \frac{\partial\,\mathrm{Loss}}{\partial a_i}\,\frac{\partial a_i}{\partial Z_i}.
$$

Remark: $\odot$ is the Hadamard product (also called the element-wise product): for two vectors of the same size it is defined by multiplying corresponding entries.

The instructor explains the chain. The loss $L$ is a function of the activation $a$, the activation is a function of $Z$, and $Z$ is a function of $A$ and $b$. [00:47:29] To differentiate from $L$ to $Z$, $a$ sits in between, so one takes $\frac{\partial L}{\partial a}\cdot\frac{\partial a}{\partial Z}$, and the $\partial a/\partial Z$ just found is used here.

The symbol $\odot$ is called the Hadamard product [heard: "a multiplication", "automatic multiplication"], which means element-wise multiplication. His example: for the vectors $(1, 2)$ and $(3, 4)$, the element-wise product is $1\times 3 = 3$ and $2\times 4 = 8$, giving $(3, 8)$. Ordinary matrix multiplication of two such columns is not possible, but they can still be multiplied element by element. [00:48:32]

[Note for the writer: the captions give "one into three, two into four, eight", so only the second product, 8, is said aloud. The full result is $(1,2)\odot(3,4) = (3, 8)$. A $2\times 1$ column times a $2\times 1$ column is not defined as a matrix product, which is the point being made.]

### Gradients with respect to the weights, the bias and the input

[00:48:32] [on screen: deck Lecture_7.pdf, page 22 of 26, "Continued"; the instructor writes $\partial L/\partial Z$ beside $\delta^{(Z)}$] The slide reads: stacking these gives the vector relation

$$
\delta^{(Z)} = \delta^{(a)} \odot a \odot (1-a).
$$

We have $Z = Ax + b$. Each component satisfies

$$
Z_i = \sum_{j=1}^{n} A_{ij}x_j + b_i.
$$

The instructor says $\delta^{(Z)}$ means $\partial L/\partial Z$, and it is written in this way.

[on screen: deck Lecture_7.pdf, page 23 of 26, "Continued"; beside it the chain $L - a - Z - A,\ b$ and $\frac{\partial L}{\partial a}\cdot\frac{\partial a}{\partial Z}\cdot\frac{\partial Z}{\partial A}$] The slide reads: and

$$
\frac{\partial Z_i}{\partial A_{ij}} = x_j.
$$

Thus by the chain rule,

$$
\frac{\partial\,\mathrm{Loss}}{\partial A_{ij}} = \frac{\partial\,\mathrm{Loss}}{\partial Z_i}\,x_j.
$$

In matrix form,

$$
\frac{\partial\,\mathrm{Loss}}{\partial A} = \delta^{(Z)}x^{\mathsf T}.
$$

The instructor sums up: the loss is a function of the activation, the activation is a function of $Z$, and $Z$ is a function of both $A$ and $b$. So one needs $\partial L/\partial a$, then $\partial a/\partial Z$, then $\partial Z/\partial A$, and this gives $\partial L/\partial A = \delta^{(Z)}x^{\mathsf T}$. $\partial L/\partial b$ is also required.

[00:49:33] [on screen: deck Lecture_7.pdf, page 24 of 26, "Continued"] The slide reads: the gradients with respect to the bias and the input are

$$
\frac{\partial\,\mathrm{Loss}}{\partial b} = \delta^{(Z)}, \qquad \frac{\partial\,\mathrm{Loss}}{\partial x} = A^{\mathsf T}\delta^{(Z)}.
$$

He says $\partial L/\partial b$ follows in the same way, and that all of this is called backpropagation [heard: "Project"]. These are the things the students will see in their machine learning course when they implement it.

[Note for the writer: the shapes check out. $\delta^{(Z)} \in \mathbb{R}^m$ and $x \in \mathbb{R}^n$, so $\delta^{(Z)}x^{\mathsf T}$ is $m\times n$, the shape of $A$. Since $\partial Z_i/\partial b_i = 1$, $\partial\,\mathrm{Loss}/\partial b = \delta^{(Z)}$. Since $\partial Z_i/\partial x_j = A_{ij}$, $\partial\,\mathrm{Loss}/\partial x_j = \sum_i A_{ij}\delta^{(Z)}_i$, which is $A^{\mathsf T}\delta^{(Z)}$, a vector in $\mathbb{R}^n$.]

[00:49:33] With this, Lecture 7 is complete. The instructor calls a two-minute break and says he will continue with Lecture 8 after it. (The class resumes at 00:56:38.)

### Lecture 8: where the course is heading

[00:56:38] [on screen: deck Lecture_8.pdf, page 1 of 21, title slide "MFML and MFDS"] The instructor welcomes the class back and starts Lecture 8 [heard: "lecture 18"]. He states the aim: the course is heading towards support vectors, that is, classification with support vector machines. Everything from Lecture 1 to Lecture 8 is the basic, fundamental material needed for the support vector machine, and Lecture 8 is part of that too.

### Introduction: recalling the Taylor and Maclaurin series

[00:57:26] [on screen: deck Lecture_8.pdf, page 3 of 21, "Introduction"; the instructor writes $x = a$ and, boxed, $x = 0$ above it, and ticks the first two bullets] The slide reads:

- We introduced the Taylor/MacLaurin series, partial derivatives and gradients.
- We are interested now in some aspects of Taylor's series which we have not discussed.
- Specifically, we will delve into the theory of Taylor series and derive the remainder term for a truncated Taylor series.
- We shall also develop the Taylor's series in two variables and motivate the derivation of the Hessian matrix, which plays a huge role in data science, especially in neural network cost function minimization.

The instructor recalls that the last class covered the Taylor series and the Maclaurin series [heard: "McLaurin"]. The Taylor series is taken about a general point $x = a$; taken about the particular point $x = 0$, the Taylor series becomes the Maclaurin series. He starts to say what will be seen next.

[00:58:20] The rest of the part is speech that does not belong to the lecture (it sounds like a side conversation or call about times and a customer, with no mathematical content), and it is left out. The part ends here, at 00:58:55, before the lecture picks up again.
