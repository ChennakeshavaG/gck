## Part 2 of 6 (00:19:20 to 00:40:17)

This part carries on from the loss function of a deep network at the end of Part 1. The instructor writes the chain rule for the gradient of the loss with respect to each layer's parameters, working backwards one layer at a time, and shows that each new gradient reuses the factors already computed for the layer after it: this reuse is what he calls backpropagation. He then introduces the computational table (a computation graph built from elementary functions and elementary operations), with two small examples, and works the example $f(x) = \sqrt{x^2 + e^{x^2}} + \cos(x^2 + e^{x^2})$ through the graph to get $\frac{df}{dx}$ step by step. The screen shows the handwritten notes PDF (window title "MFML_NSP1_26_Oct_SEM1_Session_6_Notes", pages 12 and 13 of 15), and briefly the deck Lecture_7.pdf, page 11 of 26 (slide titled "Example"). There are no student questions in this part.

### The loss and the parameters, layer by layer

[00:19:20] [on screen: notes PDF, page 12 of 15, under the heading "Back propagation and Automatic Differentiation". The top of the page still shows the direct derivative from Part 1: $f'(x) = \frac{1}{2\sqrt{x^2+e^{x^2}}}\left(2x + e^{x^2}\cdot 2x\right) - \sin(x^2+e^{x^2})\left(2x + e^{x^2}\cdot 2x\right)$.] The aim is to minimise the loss

$$L(\theta) = \lVert y - f_K(\theta, x) \rVert^2,$$

where $y$ is the labelled value and $f_K(\theta, x)$ is the value the network computes. The instructor writes the parameter set as

$$\theta = \{A_0, b_0,\ A_1, b_1,\ A_2, b_2,\ \dots,\ A_{K-1}, b_{K-1}\}.$$

Each $\theta_i$ is the pair of weight and bias of one layer: $\theta_0 = (A_0, b_0)$ for the first layer, $\theta_1 = (A_1, b_1)$ for the next, and so on down to $\theta_{K-2}$ and $\theta_{K-1}$ for the last layers.

### The chain rule from the last layer backwards

[00:20:23] [on screen: notes page 12, a chain drawn as $L \to f_K \to \theta_{K-1}$] $L$ is a function of $f_K$, and $f_K$ is a function of $\theta_{K-1}$. So the derivative needed to update $A_{K-1}$ and $b_{K-1}$ is

$$\frac{\partial L}{\partial \theta_{K-1}} = \frac{\partial L}{\partial f_K}\,\frac{\partial f_K}{\partial \theta_{K-1}}.$$

[00:21:30] One step further back the chain is $L \to f_K \to f_{K-1} \to \theta_{K-2}$: $L$ is a function of $f_K$, $f_K$ is a function of $f_{K-1}$, and $f_{K-1}$ is a function of $\theta_{K-2}$. To update $A_{K-2}$ and $b_{K-2}$ we need

$$\frac{\partial L}{\partial \theta_{K-2}} = \frac{\partial L}{\partial f_K}\,\frac{\partial f_K}{\partial f_{K-1}}\,\frac{\partial f_{K-1}}{\partial \theta_{K-2}}.$$

[00:22:31] [on screen: the factor $\frac{\partial L}{\partial f_K}$ is boxed in the first formula, with an arrow down to the same factor in the second] The instructor points out that $\frac{\partial L}{\partial f_K}$ was already evaluated in the step before, so it is reused here.

The next step back is $L \to f_K \to f_{K-1} \to f_{K-2} \to \theta_{K-3}$. [00:23:38] The reason this derivative is needed is the update rule for the weights of that layer, written on the right of the page:

$$A_{K-3}^{\text{new}} = A_{K-3}^{\text{old}} - \alpha\,\frac{\partial L}{\partial A_{K-3}},$$

where $\alpha$ is the learning rate [heard: lending parameter]. $A_{K-3}$ is part of $\theta_{K-3}$, so we need

$$\frac{\partial L}{\partial \theta_{K-3}} = \frac{\partial L}{\partial f_K}\,\frac{\partial f_K}{\partial f_{K-1}}\,\frac{\partial f_{K-1}}{\partial f_{K-2}}\,\frac{\partial f_{K-2}}{\partial \theta_{K-3}}.$$

[on screen: the first two factors boxed in red, the first three boxed in green, with an arrow down to $\frac{\partial L}{\partial \theta_{K-4}}$] The first two factors, $\frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}}$, were already evaluated for $\theta_{K-2}$ and are reused. In the same way, the first three factors here are reused in the next step, $\frac{\partial L}{\partial \theta_{K-4}}$.

### Backpropagation as an algorithmic approach

[00:24:41] This step-by-step procedure is the algorithmic approach called backpropagation. We compute $\frac{\partial L}{\partial \theta_{K-1}}$, then $\frac{\partial L}{\partial \theta_{K-2}}$, then $\frac{\partial L}{\partial \theta_{K-3}}$, and finally $\frac{\partial L}{\partial \theta_i}$. When we evaluate $\frac{\partial L}{\partial \theta_{i+1}}$, the computations can be reused to compute $\frac{\partial L}{\partial \theta_i}$: whatever was evaluated for $\theta_{i+1}$ is used again for $\theta_i$. [00:25:42] The next question is how this algorithmic approach is used to differentiate a complicated function, and for that the instructor first introduces the computational table.

### The computational table

[00:25:50] [on screen: deck Lecture_7.pdf, page 11 of 26, slide "Example": $f(x) = \sqrt{x^2 + \exp(x^2)} + \cos(x^2 + \exp(x^2))$; let $a = x^2$, $b = \exp(a)$, $c = a + b$, $d = \sqrt{c}$, $e = \cos(c)$, so $f = d + e$; with a graph of nodes $x \to (\cdot)^2 \to a$, $a \to \exp(\cdot) \to b$, $a$ and $b$ into $+$ giving $c$, $c \to \sqrt{\cdot} \to d$, $c \to \cos(\cdot) \to e$, $d$ and $e$ into $+$ giving $f$.] The instructor shows the slide and then goes back to the notes to build the idea from the start.

[00:26:19] [on screen: notes page 12, heading "Computational Table"] A very simple case: $z = x + y$ [heard: Z is equal to x + 1]. Here $z$ is the output and $x$ and $y$ are the inputs. The inputs are the variables. Functions such as sine or the exponential are elementary functions, and the addition is an elementary operation. In the drawing, the elementary functions and operations go in square boxes [heard: square brackets] and the variables in circles. Drawn this way, $x$ and $y$ go into a $+$ box, which produces $z$. This drawing is called the computational table.

[00:27:22] A second example: $z = x + \sin x + e^y$. The inputs are only $x$ and $y$. Applying the elementary function sine to $x$ gives $\sin x$; applying the exponential to $y$ gives $e^y$. Adding these, and also $x$ itself, gives $z$. [on screen: $x \to [\sin] \to$, $y \to [e] \to$, and a curved line from $x$ straight into the $+$ box, all three entering $+$ and producing $z$.]

[00:28:24] Just as, for the network, we wrote $L$ as a function of $f_K$, $f_K$ as a function of $f_{K-1}$, $f_{K-1}$ as a function of $f_{K-2}$ and $f_{K-2}$ as a function of $\theta_{K-3}$ by looking at the diagram, the computational table shows, for example to find $\frac{\partial z}{\partial x}$, that $z$ is a function of something, that something is a function of other things, and so on down to $x$.

### Worked example: $\frac{df}{dx}$ through the computational table

[00:28:24] [on screen: notes page 13 of 15] The instructor returns to the function from Part 1:

$$f = \sqrt{x^2 + e^{x^2}} + \cos\left(x^2 + e^{x^2}\right).$$

[00:29:25] The only input variable is $x$. He introduces intermediate variables:

$$a = x^2,\qquad b = e^{a}\ (= e^{x^2}),\qquad c = a + b\ (= x^2 + e^{x^2}),$$
$$d = \sqrt{c},\qquad e = \cos c,\qquad [00{:}30{:}25]\ \ f = d + e.$$

[00:30:43] [on screen: the graph drawn by hand: $x \to [(\cdot)^2] \to a$; $a \to [\exp(\cdot)] \to b$; $a$ and $b$ into $[+] \to c$; $c \to [\sqrt{\ }]$ (labelled sqrt) $\to d$; $c \to [\cos(\cdot)] \to e$; $d$ and $e$ into $[+] \to f$] Reading the graph: to $x$ we apply the squaring function and get $a$. To $a$ we apply the exponential and get $b$. Adding $a$ and $b$ (an elementary operation) gives $c$. [00:31:46] From $c$ there are two branches: the square root function (written sqrt) gives $d$, and the trigonometric function cosine gives $e$. Adding $d$ and $e$ gives the final function $f$.

[00:31:46] The task is to evaluate $\frac{df}{dx}$. [00:32:47] [on screen: the dependency chain drawn backwards: $f \to d$ and $f \to e$, both into $c$; $c \to a \to x$ and $c \to b \to a$, with the part from $c$ to $x$ boxed] $f$ is a function of $d$ and $e$. Both $d$ and $e$ are functions of $c$. $c$ is a function of $a$ and $b$; $b$ again is a function of $a$; and $a$ is a function of $x$. So there are many paths from $f$ to $x$: [00:33:48] $f \to d \to c \to a \to x$, $f \to d \to c \to b \to a \to x$, and the same two paths through $e$. Where two paths leave a node, their contributions are added. Following the paths:

$$\frac{df}{dx} = \frac{\partial f}{\partial e}\,\frac{\partial e}{\partial c}\left[\frac{\partial c}{\partial b}\,\frac{\partial b}{\partial a}\,\frac{\partial a}{\partial x} + \frac{\partial c}{\partial a}\,\frac{\partial a}{\partial x}\right] + \frac{\partial f}{\partial d}\,\frac{\partial d}{\partial c}\left[\frac{\partial c}{\partial b}\,\frac{\partial b}{\partial a}\,\frac{\partial a}{\partial x} + \frac{\partial c}{\partial a}\,\frac{\partial a}{\partial x}\right].$$

[Note for the writer: on the board the first term is written $\frac{\partial f}{\partial e}\cdot\frac{\partial c}{\partial c}$; the second factor should be $\frac{\partial e}{\partial c}$, as spoken and as used in the substitution below.]

[00:34:50] What is being done is to express the complex function in terms of simpler functions. The bracket from $c$ down to $x$ is the same in both terms.

[00:35:53] The individual derivatives, from $f = d + e$, $d = \sqrt{c}$, $e = \cos c$, $c = a + b$, $b = e^a$, $a = x^2$:

$$\frac{\partial f}{\partial e} = 1,\qquad \frac{\partial f}{\partial d} = 1,\qquad \frac{\partial e}{\partial c} = -\sin c,\qquad [00{:}36{:}56]\ \ \frac{\partial d}{\partial c} = \frac{1}{2\sqrt{c}},$$
$$\frac{\partial c}{\partial b} = 1,\qquad \frac{\partial c}{\partial a} = 1,\qquad \frac{\partial b}{\partial a} = e^{a},\qquad \frac{\partial a}{\partial x} = 2x.$$

The instructor says this may seem time-consuming, but it is a very algorithmic, procedural way. Putting the values in:

[00:38:03]
$$\frac{df}{dx} = 1\cdot(-\sin c)\left[1\cdot e^{a}\cdot 2x + 1\cdot 2x\right] + 1\cdot\frac{1}{2\sqrt{c}}\left[2x e^{a} + 2x\right].$$

Since $c = a + b$ and $a = x^2$, take $2x$ out of each bracket:

$$= -\sin(a+b)\left[e^{x^2} + 1\right]2x + \frac{1}{2\sqrt{a+b}}\left(e^{x^2} + 1\right)2x.$$

[00:39:04] With $a = x^2$ and $b = e^{a} = e^{x^2}$:

$$= -\sin\left(x^2 + e^{x^2}\right)\left[e^{x^2} + 1\right]2x + \frac{1}{2\sqrt{x^2 + e^{x^2}}}\left(e^{x^2} + 1\right)2x.$$

[Note for the writer: while speaking, the instructor once says $b$ is $e^x$; he means $e^{x^2}$, which is what he writes. On the board the third line shows $[e^{x^2}+1]\,x$ in the first term; it should be $[e^{x^2}+1]\,2x$, as in the line above it.]

Taking the common factor $2x\left(e^{x^2}+1\right)$ out [on screen: notes page 13, final line]:

$$\frac{df}{dx} = 2x\left[-\sin\left(x^2 + e^{x^2}\right) + \frac{1}{2\sqrt{x^2 + e^{x^2}}}\right]\left(e^{x^2} + 1\right).$$

[Note for the writer: checked. This equals the direct derivative at the top of notes page 12, since $2x + e^{x^2}\cdot 2x = 2x\left(e^{x^2}+1\right)$.]

The part ends here as the instructor finishes writing the factored form; Part 3 opens with "this is the simplified form" and explains why the method counts as automatic differentiation.
