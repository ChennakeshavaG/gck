# Transcript: recording of 20 Dec 2026 (MFML week 8)

The recording made readable, joined from six cleaned parts. It finishes lecture 7 (gradient identities, backpropagation, automatic differentiation, a sigmoid layer) and teaches lecture 8 (mean value theorem, Rolle's theorem, Taylor series in two variables, maxima and minima with the Hessian). People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [on screen: ...] what the board showed, read from the video; [Note for the writer: ...] slips and their corrections.

No notebook or deck for this recording is in the sources; the screen was read from video frames (Session 6 and Session 8 notebooks, Lecture_7.pdf, Lecture_8.pdf).

## Part 1 of 6 (00:02:01 to 00:18:52)

This part opens Lectures 7 and 8. The instructor finishes the useful identities for computing gradients from the previous class, deriving the gradient of the quadratic form $x^T B x$ with the product rule and then the gradient of $(x - As)^T W (x - As)$ with respect to $s$ with the chain rule. He then starts backpropagation and automatic differentiation: a single-variable function whose derivative by memorised rules is messy, the idea of breaking it into simpler functions, the multi-layer neural network as a chain of functions, the squared loss over all weights and biases, and the chain rule written layer by layer back from the loss. The screen moves between the deck Lecture_7.pdf (pages 4, 7, 8 and 9 of 26) and the instructor's handwritten notebook (MFML_NSP1_26_Oct_SEM1_Session_6_Notes, page 11 of 15). Greetings are left out, and about two and a half minutes around 00:14:30 to 00:16:57 are lost to an interruption on the instructor's side (the meeting window is on screen, microphone muted).

### Where the last class stopped

[00:02:01] [on screen: deck Lecture_7.pdf, page 4 of 26, "Useful Identities for Computing Gradients"] The instructor welcomes the class to Lecture Seven and Eight. In the last class they were discussing the gradients of some identities; the first ones on the slide were already done (he ticks them):

$$\frac{\partial x^T a}{\partial x} = a^T, \qquad \frac{\partial a^T x}{\partial x} = a^T, \qquad \frac{\partial a^T X b}{\partial X} = a b^T,$$

and the two that remain are

$$\frac{\partial x^T B x}{\partial x} = x^T (B + B^T), \qquad \frac{\partial}{\partial s}(x - As)^T W (x - As) = -2 (x - As)^T W A \quad \text{for symmetric } W.$$

### The gradient of the quadratic form $x^T B x$

[00:02:01] [on screen: deck Lecture_7.pdf, page 4, with handwriting above the identities] Here $x$ is a column vector with $n$ rows and one column, $x_{n \times 1}$, so $x^T$ is $1 \times n$. For the product $x^T B x$ to make sense, $B$ must be an $n \times n$ matrix.

The instructor says he will use the first two identities. He recalls the product rule:

$$\frac{\partial (u v)}{\partial x} = u \frac{\partial v}{\partial x} + v \frac{\partial u}{\partial x}.$$

[00:03:01] He treats $x^T B x$ as a product of two parts, $u = x^T$ and $v = Bx$, interchanging the roles of $u$ and $v$ as convenient. The board reads

$$\frac{\partial}{\partial x} x^T B x = \left(\frac{\partial}{\partial x} x^T\right)(Bx) + (x^T B)\frac{\partial x}{\partial x}.$$

For the first term he uses the identity $\frac{\partial x^T a}{\partial x} = a^T$ with $a = Bx$: differentiating $x^T$ times something with respect to $x$ gives that something transposed, so the first term is $(Bx)^T$. In the second term the factor in front of $x$ is $x^T B$, and the derivative of $x$ with respect to $x$ is [00:04:02] one (the identity), so the second term is $x^T B$. Since $(Bx)^T = x^T B^T$,

$$\frac{\partial}{\partial x} x^T B x = (Bx)^T + x^T B = x^T B^T + x^T B = x^T (B^T + B).$$

He boxes this result: $x^T(B^T + B)$. He remarks that terms of the form $x^T B x$ turn up often.

[Note for the writer: the working is correct in the convention the deck uses, where the gradient of a scalar with respect to a column vector is a row vector. When $B$ is symmetric the result is $2x^T B$.]

### The gradient of $(x - As)^T W (x - As)$ with respect to $s$

[00:04:02] The instructor says the next identity comes from the same result: replace $x$ by $x - As$ in $x^T B x$ and the same kind of answer follows. [00:05:04] The claim to prove is

$$\frac{\partial}{\partial s} (x - As)^T W (x - As) = -2 (x - As)^T W A,$$

which students can verify easily, but he will work it. He restates what was just derived, $\frac{\partial}{\partial x} x^T B x = x^T (B + B^T)$.

[00:06:24] [on screen: notebook, page 11 of 15] He writes the identity at the top of the page with the condition that $W$ is symmetric, and asks whether the class knows what symmetric means (no reply is recorded; he explains it below). The first step is to convert the derivative with respect to $s$ into a derivative with respect to $(x - As)$ times the derivative of $(x - As)$ with respect to $s$. He recalls the chain rule, written at the side of the page: if $x$ is a function of $y$ and $y$ is a function of $t$ (drawn as $x \to y \to t$), then

$$\frac{\partial x}{\partial t} = \frac{\partial x}{\partial y}\,\frac{\partial y}{\partial t}.$$

[00:07:28] Applying it:

$$\frac{\partial}{\partial s} = \frac{\partial}{\partial (x - As)} \cdot \frac{\partial (x - As)}{\partial s}.$$

Differentiating $x - As$ with respect to $s$: $x$ does not depend on $s$, so its derivative is $0$; the derivative of $As$ is $A$. So $\frac{\partial (x - As)}{\partial s} = 0 - A = -A$, and

$$\frac{\partial}{\partial s}(x - As)^T W (x - As) = \frac{\partial}{\partial (x - As)}\Big[(x - As)^T W (x - As)\Big] \cdot (-A).$$

He boxes the derivative with respect to $(x - As)$ and says it has exactly the shape of [00:08:29] $\frac{\partial}{\partial x} x^T B x$, with $x - As$ in place of $x$ and $W$ in place of $B$. So by the result just derived,

$$= (x - As)^T (W + W^T)(-A).$$

He then uses that $W$ is symmetric: symmetric means $W^T = W$, so $W + W^T = 2W$ and

$$= -2 (x - As)^T W A.$$

He says these identities are used most of the time when deriving results for machine learning.

[Note for the writer: the last line on the notebook page reads $-2(x - As)^T A$, with the $W$ left out. The correct result, as on the slide, is $-2(x - As)^T W A$, since $(x - As)^T (W + W^T)(-A) = (x - As)^T (2W)(-A)$.]

### Why backpropagation and automatic differentiation are needed

[00:09:31] [on screen: notebook, page 11, under the heading "Back propagation and Automatic Differentiation"] The instructor says they now come back to backpropagation and automatic differentiation, and will see why they are important. Suppose a larger, complex function must be differentiated.

[00:10:20] His example is a complex function of a single variable:

$$f(x) = \sqrt{x^2 + e^{x^2}} + \cos\left(x^2 + e^{x^2}\right).$$

He asks for its derivative $f'(x) = \frac{d}{dx} f(x)$ and works it by the usual rules. The derivative of the square root of $g$ is $\frac{1}{2\sqrt{g}}$, here $\frac{1}{2\sqrt{x^2 + e^{x^2}}}$, and that is only the derivative of the root. Inside the root is another function, whose derivative is $2x + e^{x^2} \cdot 2x$. The derivative of cosine is minus sine (a trigonometric rule), and again it is multiplied by the derivative of the inner function, $2x + e^{x^2} \cdot 2x$. So

$$f'(x) = \frac{1}{2\sqrt{x^2 + e^{x^2}}}\left(2x + e^{x^2} \cdot 2x\right) - \sin\left(x^2 + e^{x^2}\right)\left(2x + e^{x^2} \cdot 2x\right).$$

He calls this complicated and not algorithmic: [00:11:26] the formulas were memorised and applied, with no systematic approach.

[Note for the writer: the derivative is correct. Factored, $f'(x) = 2x\left(1 + e^{x^2}\right)\left(\frac{1}{2\sqrt{x^2 + e^{x^2}}} - \sin\left(x^2 + e^{x^2}\right)\right)$.]

### Breaking a complex function into simpler ones

[00:11:26] [on screen: notebook, page 11 and the next page] Looking carefully, the instructor points out that $x^2 + e^{x^2}$ appears everywhere: under the root, inside the cosine, and in both inner derivatives. So the complex function should be divided into simpler pieces. He writes

$$g = x^2 + e^{x^2}, \qquad f = \sqrt{g}, \qquad h = \cos g,$$

so the first term becomes $\sqrt{g}$, the second becomes $\cos g$, and the whole function is $f + h$, each piece a simple function of the one before. The aim is to divide the complex function into simpler functions; the derivatives of the simpler functions help greatly. He says he gives this complex example because of what follows for neural networks.

### A neural network with many layers as a chain of functions

[00:12:26] [on screen: deck Lecture_7.pdf, page 7 of 26, "Backpropagation and Automatic Differentiation", "In neural networks with multiple layers"] The slide shows a chain: input $x$, then a layer with parameters $A_0, b_0$, output $f_1$, then a layer with $A_1, b_1$, and so on up to a layer with $A_{K-2}, b_{K-2}$ giving $f_{K-1}$, a layer with $A_{K-1}, b_{K-1}$ giving $f_K$, and finally the loss $L$.

The instructor walks through it. The input layer takes $x$. $A_0$ is the weight matrix and $b_0$ the bias matrix for the first hidden layer, and they are what is common with the example above (the parameters that are passed along). When $x$ is fed to the neurons of the first hidden layer, its output is $f_1$. Then $f_1$ becomes the input to the second hidden layer, which has its own neurons and its own $A_1, b_1$, and so on to the output $f_K$.

[00:13:27] The slide gives the rule for one layer:

$$f_i(x_{i-1}) = \sigma(A_{i-1} x_{i-1} + b_{i-1}),$$

where $x_{i-1}$ is the output of layer $i - 1$ and $\sigma$ is an activation function. He writes the input $x$ as $x_0$. For the first hidden layer this formula works with $x_0$; for the second hidden layer the input is the previous layer's output, so $x_{i-1}$ can be replaced by $f_{i-1}$.

[on screen: deck Lecture_7.pdf, page 8 of 26, "Backpropagation"] The next slide writes this out. To train these models, the gradient of the loss function $L$ with respect to all model parameters $\theta_j = \{A_j, b_j\}$, $j = 1, \dots, K$, and with respect to the inputs of each layer, must be computed. Consider

$$f_0 := x, \qquad f_i := \sigma_i(A_{i-1} f_{i-1} + b_{i-1}), \quad i = 1, \dots, K.$$

### The loss over all the parameters

[00:14:30] [on screen: deck Lecture_7.pdf, page 8] The last layer gives the computed values, and the data give the labelled values $y$. The parameters $\theta$ collect the weight and bias of every layer: $A_0, b_0$ for the first hidden layer, $A_1, b_1$ for the second, and so on.

[The recording breaks here for about two and a half minutes; the instructor apologises for the inconvenience when he returns.]

[00:16:57] [on screen: deck Lecture_7.pdf, page 8] The task, as the slide puts it, is to find $\theta_j = \{A_j, b_j\}$, $j = 1, \dots, K - 1$, such that

$$L(\theta) = \lVert y - f_K(\theta, x) \rVert^2$$

is minimum, where $\theta = \{A_0, b_0, \dots, A_{K-1}, b_{K-1}\}$. The instructor marks the loss as the L2 norm (squared). This loss should be minimum, and while minimising it the parameters, the $A_i$ and the $b_i$, are updated. That is where backpropagation and automatic differentiation come in.

[Note for the writer: the slide's index ranges do not agree with each other: $\theta$ runs from $A_0, b_0$ to $A_{K-1}, b_{K-1}$, so the parameters are $\theta_j$ for $j = 0, \dots, K - 1$, while the slide says $j = 1, \dots, K$ in one line and $j = 1, \dots, K - 1$ in the next.]

### The chain rule from the loss back through the layers

[00:16:57] To see it, the instructor reads the dependencies off the diagram. [00:17:58] $L$ is a function of $f_K$; $f_K$ is a function of $A_{K-1}$ and $b_{K-1}$ (that is, $\theta_{K-1}$), and also of $f_{K-1}$; $f_{K-1}$ is a function of $f_{K-2}$; and so on back through the network. These dependencies are what must be taken into account.

[on screen: deck Lecture_7.pdf, page 9 of 26, "Backpropagation", "Using the chain rule, we get"] The slide shows the result:

$$\frac{\partial L}{\partial \theta_{K-1}} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial \theta_{K-1}},$$

$$\frac{\partial L}{\partial \theta_{K-2}} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}}\frac{\partial f_{K-1}}{\partial \theta_{K-2}},$$

$$\frac{\partial L}{\partial \theta_{K-3}} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}}\frac{\partial f_{K-1}}{\partial f_{K-2}}\frac{\partial f_{K-2}}{\partial \theta_{K-3}},$$

$$\frac{\partial L}{\partial \theta_i} = \frac{\partial L}{\partial f_K}\frac{\partial f_K}{\partial f_{K-1}} \cdots \frac{\partial f_{i+2}}{\partial f_{i+1}}\frac{\partial f_{i+1}}{\partial \theta_i}.$$

The instructor asks the class to wait a minute while he deals with something on his side, and at [00:18:52] says he will read these through with them. The part ends here; the explanation of these chain-rule lines continues in part 2.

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

## Part 4 of 6 (00:59:11 to 01:19:29)

This part is the start of Lecture 8 proper. After about three minutes in which the instructor is busy with something off the lecture (the captions are noise and the screen stays on page 3 of the Lecture 8 deck), he recalls the Taylor series in one variable, opens a fresh notebook for Lecture 8, and uses it to state the mean value theorem and Rolle's theorem, with their pictures and the condition that the function be continuous and differentiable. He says that repeated use of Rolle's theorem gives the Taylor series, then writes the Taylor series in two variables up to the third-order terms, and its other form with $x = a + h$, $y = b + k$. The part ends as he starts on maxima and minima. The screen shows the deck Lecture_8.pdf (pages 3, 6 and 11 of 21) and the new notebook file for session 8 (notebook pages 1 and 2 of 15). No student questions are asked in this part.

### A pause before the lecture resumes

[00:59:11] From 00:59:11 to about 01:02:30 the captions are only noise (stray words, no lecture content). The screen shows deck Lecture_8.pdf, page 3 of 21 (slide "Introduction", 1/20 in the deck's own count), with the instructor's handwritten mark $x = a$ and a boxed $x = 0$ beside the first bullet, showing that the Taylor series at $x = 0$ is the Maclaurin series. The slide's bullets: Lecture 7 introduced the Taylor and Maclaurin series, partial derivatives and gradients; Lecture 8 looks at aspects of the Taylor series not yet discussed; it goes into the theory of the Taylor series and derives the remainder term for a truncated Taylor series; and it develops the Taylor series in two variables and motivates the Hessian matrix, which plays a large role in data science, especially in minimising the cost function of a neural network. Nothing of substance is said in this stretch. [unclear: around 01:01:42 the instructor mutters something about a certificate and ending something; it does not seem to be about the lecture]

### What the Taylor series is for, recalled

[01:02:37] [on screen: deck Lecture_8.pdf, page 3] The instructor asks what the use of the Taylor series (or Maclaurin series) is, and says this lecture will show it, and also how the Taylor series is developed. He adds that the development (the derivation) of the Taylor series is not necessary for the students; he has already said how a Taylor series is defined:

$$f(x) \approx f(a) + (x - a)\, f'(a) + \frac{(x - a)^2}{2!}\, f''(a) + \cdots$$

Here $f(x)$ is the given function and $x = a$ is the point where it is expanded. Taking the series up to the first-derivative term only approximates the function linearly (by a straight line). Taking it up to the second-derivative term approximates the curve $f(x)$ by a quadratic curve. Taking it up to the third-order derivative approximates the curve by a cubic polynomial, and so on.

[01:03:40] He says that the mean value theorem is related to this, and that the Taylor series is derived from it, and turns to show it. From about 01:04:00 to 01:05:40 he sets up a new notebook file (a save dialog is on screen, in the course folder); nothing is said.

### The Taylor series of $f(x)$ at $x = a$

[01:05:41] [on screen: notebook for session 8, page 1, headed "Lect 08, 20/12/26"] The instructor writes the heading "Taylor series of $f(x)$ at $x = a$":

$$f(x) \approx f(a) + (x - a) \left.\frac{df}{dx}\right|_{x=a} + \frac{(x - a)^2}{2!}\, f''(a) + \cdots$$

continuing up to infinity. He says that this series is developed by using the mean value theorem.

### The mean value theorem

[01:06:31] [on screen: notebook page 1, heading "Mean-value theorem"] The instructor explains the idea with a curve: he approximates the curve by a tangent, which means taking the same Taylor series but only up to the first-order derivative, $f(a) + (x - a) f'(a)$. That is a straight line. From the Taylor series he writes

$$f(x) = f(a) + (x - a)\, f'(c),$$

where the derivative is now taken at some point $c$ instead of at $a$.

[01:07:36] He then puts $x = b$:

$$f(b) = f(a) + (b - a)\, f'(c),$$

and rearranges it to

$$f'(c) = \frac{f(b) - f(a)}{b - a}.$$

This is called the mean value theorem.

[Note for the writer: this "derivation" from a Taylor series truncated with the derivative at $c$ is a heuristic way to remember the theorem, as the instructor presents it. The truncated series with $f'(c)$ in place of $f'(a)$ is exactly the mean value theorem (the Taylor expansion with the Lagrange remainder for $n = 1$), so it cannot prove it; the theorem itself is proved from Rolle's theorem.]

[01:07:36] He explains the picture. [on screen: notebook page 1, a curve over the $x$-axis with points $a$ and $b$ marked, the points $(a, f(a))$ and $(b, f(b))$ on the curve, a chord joining them, and a tangent parallel to the chord at a point $c$ between $a$ and $b$] The point on the curve above $a$ is $(a, f(a))$ and the point above $b$ is $(b, f(b))$.

[01:08:38] The straight line through these two points has slope

$$\frac{f(b) - f(a)}{b - a}.$$

The theorem says this slope equals $f'(c)$ for some point $c$ between $a$ and $b$: somewhere between $a$ and $b$ there is a point $c$ where the tangent to the curve is parallel to this line. That is the mean value theorem. The notebook labels it: $f'(c)$ is the slope of the tangent to the curve, and it equals the slope of the straight line.

[01:09:38] In words: the slope of the tangent at $c$ equals the slope of the straight line passing through the two points.

### Rolle's theorem

[01:09:38] [on screen: notebook page 1, written "$f(a) = f(b) = ?$" and a second sketch, a curve whose ends at $a$ and $b$ are at the same height, labelled $f(a) = f(b)$] The instructor asks what happens if $f(a) = f(b)$. In the first picture $f(b)$ was a little above $f(a)$, so they were not equal; in the new picture the function has the same value at $a$ and at $b$.

[01:10:40] Then the numerator of the mean value theorem is zero:

$$f'(c) = \frac{0}{b - a} = 0.$$

$f'(c)$ is the slope of the tangent, so a zero slope means the tangent is parallel to the $x$-axis. The notebook writes, boxed: $f'(c) = 0$, "tangent parallel to the $x$-axis". He draws a horizontal tangent at the top of a hump, and also a small U-shaped curve with a horizontal tangent at its bottom. Tangents parallel to the $x$-axis occur at a maximum point or at a minimum point, he says. This is why, to find a maximum or a minimum, the first-order derivative is set equal to zero. This result is called Rolle's theorem.

[Note for the writer: a horizontal tangent does not occur only at a maximum or minimum. For $f(x) = x^3$, $f'(0) = 0$ but $x = 0$ is neither (an inflection point). Setting $f' = 0$ finds the candidates, the stationary points; a second test then decides. The lecture comes to this test for two variables in the next part.]

[01:11:42] [on screen: notebook heading "Rolle's theorem" added over the second sketch] So this is the mean value theorem, and the repeated application of Rolle's theorem produces the Taylor series.

### Continuity and differentiability are needed

[01:11:42] [on screen: deck Lecture_8.pdf, page 6 of 21 (5/20)] The slide says the requirement that $f$ be differentiable in the mean value theorem is needed, because the theorem is not valid for functions that are not differentiable, and shows a graph: a tent shape over $[a, b]$ with a sharp peak. The instructor has written beside it: "$f$ is continuous but not differentiable over $(a, b)$." He calls the sharp peak a cusp. At the cusp the function is not differentiable, so one cannot talk about $f'(c)$ there. The function is continuous but not smooth: there is a very sharp peak. Differentiable means a smooth function, with no sharp edges. So for the mean value theorem two conditions are essential: the function must be continuous, and it must be differentiable. He asks the students to remember this.

[Note for the writer: the standard statement is $f$ continuous on the closed interval $[a, b]$ and differentiable on the open interval $(a, b)$; Rolle's theorem adds $f(a) = f(b)$. The tent's peak is usually called a corner rather than a cusp, though the lecture uses "cusp".]

[01:11:42] He repeats that by repeated application of Rolle's theorem [heard: Taylor Roll's theorem] the Taylor series can be developed. [on screen: deck Lecture_8.pdf, page 11 of 21 (slide "Development of Taylor's series"), scrolled past without being read out: since $F^{(n)}(c) = f^{(n)}(c) - P^{(n)}(c)$, $F^{(n)}(c) = f^{(n)}(c) - n!\,a_n = f^{(n)}(c) - \frac{n!}{(b-a)^n}\left(f(b) - \sum_{k=0}^{n-1} \frac{f^{(k)}(a)}{k!}(b-a)^k\right) = 0$; rearranging gives the Taylor series with a remainder term, $f(b) = \sum_{k=0}^{n-1} \frac{f^{(k)}(a)}{k!}(b-a)^k + \frac{f^{(n)}(c)}{n!}(b-a)^n$; the last term is the remainder term, to be used when the series is truncated at a certain number of terms.]

### The Taylor series in one variable, once more

[01:12:46] [on screen: notebook page 1, below a dividing line, "T-S: $f(x)$, $x = a$"] The instructor says the Taylor series in two variables is very important for the students, and first recalls the one-variable series once more. For a given function $f(x)$ at the point $x = a$:

$$f(x) = f(a) + (x - a)\, f'(a) + \frac{(x - a)^2}{2!}\, f''(a) + \frac{(x - a)^3}{3!}\, f'''(a) + \cdots$$

This is the Taylor series in one variable: only $x$ is there.

### The Taylor series in two variables

[01:13:49] The instructor says the students now need the Taylor series in two variables, and how to write it is very important.

[01:14:17] [on screen: notebook page 1, heading "Taylor series in two variables"] Let the given function be $f(x, y)$. Before, there was only the point $x = a$; now there are $x = a$ and $y = b$, the point $(a, b)$, and the function $f(x, y)$ is approximated near $(a, b)$. The series is built just like the one-variable one. The first term becomes $f(a, b)$ in place of $f(a)$. Then comes $(x - a)$ times the partial derivative $\partial f / \partial x$ evaluated at $(a, b)$, which is the term for the variable $x$; the same is done for $y$, giving $(y - b)$ times $\partial f / \partial y$ at $(a, b)$.

[01:15:19] Next comes the $\frac{1}{2!}$ term. Like the $\frac{(x - a)^2}{2!}$ term before, there is $\frac{1}{2!}$ times $(x - a)^2$ times the second-order partial derivative with respect to $x$, at $(a, b)$; plus $2 (x - a)(y - b)$ times $\frac{\partial^2 f}{\partial x\, \partial y}$; plus $(y - b)^2$ times $\frac{\partial^2 f}{\partial y^2}$, all at the point $(a, b)$. Earlier there was only one second-order derivative; here all possible second-order derivatives must be taken: $\frac{\partial^2 f}{\partial x^2}$, $\frac{\partial^2 f}{\partial y^2}$, and the mixed one with respect to $x$ and $y$.

[01:16:20] The third term is $\frac{1}{3!}$ times $(x - a)^3$ times the third-order partial derivative with respect to $x$, plus three more terms. To get the coefficients, the instructor points to the expansion of $(x + y)^3$, which he writes at the side of the notebook:

$$(x + y)^3 = x^3 + 3x^2 y + 3x y^2 + y^3.$$

The $x^3$ term matches $(x - a)^3$; the $3x^2 y$ term matches $3 (x - a)^2 (y - b)$ times $\frac{\partial^3 f}{\partial x^2\, \partial y}$ (differentiated twice with respect to $x$ and once with respect to $y$); the $3 x y^2$ term matches $3 (x - a)(y - b)^2$ times $\frac{\partial^3 f}{\partial x\, \partial y^2}$; [01:17:23] and the $y^3$ term matches $(y - b)^3$ times $\frac{\partial^3 f}{\partial y^3}$. The higher terms follow in the same way. [on screen: notebook pages 1 and 2] The full series as written:

$$
\begin{aligned}
f(x, y) = f(a, b) &+ (x - a) \left.\frac{\partial f}{\partial x}\right|_{(a,b)} + (y - b) \left.\frac{\partial f}{\partial y}\right|_{(a,b)} \\
&+ \frac{1}{2!} \left\{ (x - a)^2 \frac{\partial^2 f}{\partial x^2} + 2 (x - a)(y - b) \frac{\partial^2 f}{\partial x\, \partial y} + (y - b)^2 \frac{\partial^2 f}{\partial y^2} \right\}_{(a,b)} \\
&+ \frac{1}{3!} \left\{ (x - a)^3 \frac{\partial^3 f}{\partial x^3} + 3 (x - a)^2 (y - b) \frac{\partial^3 f}{\partial x^2\, \partial y} + 3 (x - a)(y - b)^2 \frac{\partial^3 f}{\partial x\, \partial y^2} + (y - b)^3 \frac{\partial^3 f}{\partial y^3} \right\}_{(a,b)} + \cdots
\end{aligned}
$$

[Note for the writer: the coefficients check out. The second-order bracket follows $(x + y)^2 = x^2 + 2xy + y^2$ and the third-order one follows $(x + y)^3$, as the instructor says; in general the $n$-th order bracket is $\frac{1}{n!}\left((x-a)\partial_x + (y-b)\partial_y\right)^n f$ at $(a, b)$. The captions at 01:16:20 garble the second third-order derivative ("by Y square"); the board and the binomial pattern give $\frac{\partial^3 f}{\partial x^2 \partial y}$ for the $3(x-a)^2(y-b)$ term.]

**Exam remark.** [01:17:23] The instructor says that in the examination the students will get one problem on the Taylor series in two variables, and asks them to be careful with it.

### The other form: $x = a + h$, $y = b + k$

[01:17:23] [on screen: notebook page 2, heading "Other forms"] The Taylor series in two variables can be written in different forms. The instructor takes $x = a + h$ and $y = b + k$.

[01:18:25] [on screen: notebook page 2, a sketch in the $xy$-plane with the point $(a, b)$ and the point $(x, y)$, the horizontal gap $h$ and the vertical gap $k$ marked] He explains the sketch: $(a, b)$ is one point and $(x, y)$ is the other. On the $x$-axis, $a$ and $x$ are a distance $h$ apart; on the $y$-axis, $b$ and $y$ are a distance $k$ apart. To get $x$ one adds $h$ to $a$; to get $y$ one adds $k$ to $b$. So the series becomes a series for $f(a + h, b + k)$, and from the sketch $x - a = h$ and $y - b = k$ (both boxed on the notebook).

[01:19:29] So wherever $x - a$ and $y - b$ appear, they are replaced by $h$ and $k$. Writing $f_x$, $f_y$ for the first partial derivatives and $f_{xx}$, $f_{xy}$, $f_{yy}$ for the second ones:

$$f(a + h, b + k) = f(a, b) + h\, f_x(a, b) + k\, f_y(a, b) + \frac{1}{2!} \left\{ h^2 f_{xx} + 2hk\, f_{xy} + k^2 f_{yy} \right\}_{(a,b)} + \cdots$$

[the captions garble this line as "F double dash of X to HK into FXY"; the board shows the form above]

### Toward maxima and minima

[01:19:29] [on screen: notebook page 2, "Max/min → the first order partial derivatives ..."] The instructor turns to maximisation and minimisation. As he said before, for a maximum or a minimum the first-order derivatives must vanish (be zero). The part ends here, mid-thought; the next part continues with the first-order partial derivatives set to zero in this series.

## Part 5 of 6 (01:20:44 to 01:41:40)

This part derives the second-derivative test for maxima and minima of a function of two variables from the Taylor series in two variables, names the saddle point, introduces the Hessian matrix (for two and three variables) and the leading-minor test for any number of variables, and works one example, $f(x,y) = x^3 + 2xy - 2x - 4y$, whose only stationary point turns out to be a saddle point. The screen shows the instructor's handwritten notebook, a PDF titled MFML_NSP1_26_Oct_SEM1_Session_8_N... (the title is cut off), pages 2 to 4 of 15. The part ends as the second example begins.

### From the Taylor series to the sign of $f(a+h, b+k) - f(a,b)$

[01:20:44] [on screen: notebook page 2] Picking up from the Taylor series in the form with $x = a+h$, $y = b+k$ (end of Part 4):

$$f(a+h, b+k) = f(a,b) + h f_x(a,b) + k f_y(a,b) + \frac{1}{2!}\left\{h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}\right\}_{(a,b)} + \cdots$$

For a maximum or minimum the first-order partial derivatives vanish at $(a,b)$, so the two first-order terms drop out (on screen they are struck through with a green 0 above each). The instructor keeps terms only up to the second order and ignores everything from the third order onwards. Moving $f(a,b)$ to the left side:

$$f(a+h, b+k) - f(a,b) = \frac{1}{2!}\left\{h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}\right\}_{(a,b)}$$

[01:21:44] [on screen: notebook page 2, two sketches: a bowl-shaped curve with its lowest point at $(a,b)$ and a nearby point $(a+h, b+k)$; and a cap-shaped curve with its highest point at $(a,b)$ and a nearby point $(a+h, b+k)$] The instructor explains what each case means. The point $(x, y)$ near $(a,b)$ is $(a+h, b+k)$, with $x = a+h$ and $y = b+k$. In the bowl picture (a minimum at $(a,b)$), $f(a+h, b+k)$ is the larger value and $f(a,b)$ the smaller, so the difference "large minus small" is always positive: on screen, $f(a+h,b+k)$ is labelled "large", $f(a,b)$ "small", and the difference "$> 0$". [Note for the writer: the instructor says "for maximization" while describing this picture, but the picture and the inequality are those of a minimum, and he writes them down as the minimum case a moment later.]

[01:22:46] In the cap picture (a maximum at $(a,b)$), $f(a,b)$ is the larger value and $f(a+h, b+k)$ the smaller, so the difference is less than 0.

[01:23:09] [on screen: notebook page 2] He writes the two facts to keep in mind:

- For a minimum at $(a,b)$: $f(a+h, b+k) - f(a,b) > 0$.
- For a maximum at $(a,b)$: $f(a+h, b+k) - f(a,b) < 0$.

From these two facts he now derives the conditions.

### Completing the square

[01:23:09] [on screen: notebook page 2] He calls the expression in the bracket $Q(c)$:

$$Q(c) = h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}.$$

[01:24:09] He multiplies both sides by $f_{xx}$:

$$f_{xx}\,Q(c) = h^2 f_{xx}^2 + 2hk\, f_{xx} f_{xy} + k^2 f_{xx} f_{yy}.$$

To make a perfect square $a^2 + 2ab + b^2$ out of the first two terms, with $a = h f_{xx}$ and $b = k f_{xy}$, he needs $b^2 = (k f_{xy})^2$, which is not there, so he adds and subtracts it:

$$= h^2 f_{xx}^2 + 2(h f_{xx})(k f_{xy}) + (k f_{xy})^2 - (k f_{xy})^2 + k^2 f_{xx} f_{yy}.$$

[01:25:09] The first three terms make a square:

$$f_{xx}\,Q(c) = (h f_{xx} + k f_{xy})^2 + k^2\left[f_{xx} f_{yy} - f_{xy}^2\right].$$

The term inside the first bracket may be negative or positive, but it is squared, so the first term is always positive (on screen: "+ve value"). The factor $k^2$ is also always positive. So the sign depends on the term in the square bracket, $f_{xx} f_{yy} - f_{xy}^2$, and whether it is greater or less than 0 has to be checked.

### The conditions for a minimum and a maximum

[01:26:14] [on screen: notebook page 3] For a minimum, $f(a+h,b+k) - f(a,b) > 0$, which means $Q(c) > 0$. Then $f_{xx}\,Q(c) > 0$ holds if and only if $f_{xx} > 0$: since $Q(c)$ is already positive, and positive times negative is negative (on screen: $(-)(+) = -$), the product can only be positive if $f_{xx}$ is positive. And since the right side is the positive square plus $k^2$ times the bracket, the bracket should also be positive.

[01:27:16] [on screen: notebook page 3, boxed] So for a minimum:

$$f_{xx} > 0 \quad\text{and}\quad f_{xx} f_{yy} - f_{xy}^2 > 0.$$

Arguing the same way for a maximum:

$$f_{xx} < 0 \quad\text{and}\quad f_{xx} f_{yy} - f_{xy}^2 > 0.$$

[Note for the writer: the instructor's argument runs from "$Q > 0$" to the conditions. The standard direction is the reverse: if $f_{xx} > 0$ and $f_{xx} f_{yy} - f_{xy}^2 > 0$, the right side is positive for every $(h,k) \neq (0,0)$ (if $k = 0$ the square $(h f_{xx})^2$ is positive), so $f_{xx}Q > 0$, so $Q > 0$, so $(a,b)$ is a minimum. If $f_{xx} < 0$ with the same bracket positive, $f_{xx}Q > 0$ forces $Q < 0$, a maximum. The conditions are correct as written.]

[01:28:19] The instructor stresses that in both cases $f_{xx} f_{yy} - f_{xy}^2$ must be greater than 0. If it comes out negative, something is wrong [heard: something is fishing] with a claimed maximum or minimum. The sign of $f_{xx}$ decides between them: $f_{xx} > 0$ for a minimum, $f_{xx} < 0$ for a maximum.

### The undecided case and the saddle point

[01:28:52] [on screen: notebook page 3] If $f_{xx} f_{yy} - f_{xy}^2 = 0$ at $(a,b)$, another test is required.

[01:29:13] If $f_{xx} f_{yy} - f_{xy}^2 < 0$ at $(a,b)$, then $(a,b)$ has a particular name: it is a saddle point. The instructor sums up the four cases to keep in mind:

- $f_{xx} > 0$ and $f_{xx} f_{yy} - f_{xy}^2 > 0$: minimum.
- $f_{xx} < 0$ and $f_{xx} f_{yy} - f_{xy}^2 > 0$: maximum.
- $f_{xx} f_{yy} - f_{xy}^2 = 0$: some other test is required.
- $f_{xx} f_{yy} - f_{xy}^2 < 0$: saddle point.

### The Hessian matrix

[01:30:16] [on screen: notebook page 3] The expression $f_{xx} f_{yy} - f_{xy}^2$ can be written as a determinant:

$$\begin{vmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{vmatrix} = f_{xx} f_{yy} - f_{xy}^2.$$

The matrix

$$\begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}$$

is called the Hessian matrix: the collection of the second-order partial derivatives.

[01:31:13] [on screen: the matrix with rows and columns labelled $x$, $y$] He shows how to fill it: label the rows and the columns by the variables. Row $x$, column $x$ gives $f_{xx}$; row $x$, column $y$ gives $f_{xy}$; row $y$, column $x$ is again $f_{xy}$; row $y$, column $y$ gives $f_{yy}$. This is a $2 \times 2$ matrix.

[Q] [01:31:13] A student asks what happens with three variables.

[A] With three variables $x$, $y$, $z$, the rows and columns are labelled $x$, $y$, $z$, and the Hessian is the $3 \times 3$ matrix

$$\begin{bmatrix} f_{xx} & f_{xy} & f_{xz} \\ f_{xy} & f_{yy} & f_{yz} \\ f_{xz} & f_{yz} & f_{zz} \end{bmatrix}.$$

These are the Hessian matrices [heard: SN matrices], $2 \times 2$ for two variables and $3 \times 3$ for three.

### Maxima and minima using the Hessian matrix: leading minors

[01:32:14] [on screen: notebook page 3, heading "Using Hessian Matrix: max and min"] The instructor turns to finding maxima and minima with the Hessian matrix. [unclear: a short exchange here, possibly a student asking whether the Hessian is used for this.] For two variables, the two quantities ($f_{xx}$ and the determinant) are both positive for a minimum; for a maximum the first is negative and the second positive.

[01:32:30] In general, write the Hessian as

$$\begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & & & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix},$$

where $a_{11} = f_{xx}$, $a_{12} = f_{xy}$, and so on. For a minimum:

$$|a_{11}| > 0, \qquad \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix} > 0, \qquad \begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix} > 0, \ \ldots$$

[01:33:36] The instructor explains which determinants are meant: each one is taken from the top-left corner, always starting from $a_{11}$. Starting from $a_{11}$ one builds the first $2 \times 2$, the first $3 \times 3$, the first $4 \times 4$ matrix, and so on. Not every $2 \times 2$ submatrix is checked, only the first $2 \times 2$ and only the first $3 \times 3$. If all of these determinants are positive, the point is a minimum.

For a maximum the signs alternate: the first determinant $|a_{11}| < 0$, the $2 \times 2$ one $> 0$, the $3 \times 3$ one $< 0$, and so on, minus, plus, minus, plus. Then the point is a maximum.

[01:34:38] Exam remark: most of the time the examination asks to find the maximum and minimum of a given function using the Hessian matrix.

### Worked example 1: $f(x,y) = x^3 + 2xy - 2x - 4y$

[01:34:38] [on screen: notebook page 4] Problem: find the maxima and the minima of $f(x,y) = x^3 + 2xy - 2x - 4y$ using the Hessian matrix. [Note for the writer: the instructor first reads the last term as "$-2y$" and works with it briefly, then corrects it to $-4y$, which is what the notebook shows; use $-4y$.]

[01:36:03] The Hessian is the collection of second-order partial derivatives, so those have to be found; and for a maximum or minimum the first-order partial derivatives are zero. So first:

$$\frac{\partial f}{\partial x} = 3x^2 + 2y - 2 = 0, \qquad \frac{\partial f}{\partial y} = 2x - 4 = 0.$$

[01:37:03] [on screen: notebook page 4, the first attempt struck through] With the misread term $-2y$, the second equation was $2x - 2 = 0$, giving $x = 1$, and then $3 + 2y - 2 = 0$ gave $y = -\tfrac{1}{2}$, the point $(1, -\tfrac12)$. [Note for the writer: the captions give $y = \tfrac12$, but $1 + 2y = 0$ gives $y = -\tfrac12$, which matches the notebook's struck-through $(1, -1/2)$. This attempt is discarded anyway.] The instructor then corrects the term to $-4y$: $2x - 4 = 0$ gives $x = 2$.

[01:38:25] Putting $x = 2$ into the first equation: $3 \cdot 4 + 2y - 2 = 0$, so $10 + 2y = 0$ and $y = -5$. The only stationary point is $(x,y) = (2, -5)$.

Now the second-order partial derivatives, the Hessian matrix, usually written $H$:

$$H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}.$$

- $f_{xx}$: from $f_x = 3x^2 + 2y - 2$, $f_{xx} = 6x$; at $(2,-5)$ this is $12$.

[01:39:30]

- $f_{xy} = \dfrac{\partial}{\partial y}(f_x) = \dfrac{\partial}{\partial y}(3x^2 + 2y - 2) = 2$, with no variable left to substitute.
- $f_{yy}$: $f_y = 2x - 4$ has no $y$ in it, so $f_{yy} = 0$.

So at $(2,-5)$:

$$H = \begin{bmatrix} 12 & 2 \\ 2 & 0 \end{bmatrix}.$$

The leading determinants:

$$A_1 = |12| = 12 > 0, \qquad A_2 = \begin{vmatrix} 12 & 2 \\ 2 & 0 \end{vmatrix} = 0 - 4 = -4 < 0.$$

[01:40:35] The instructor points out that $A_2$ should not be negative for a maximum or a minimum: for a minimum, with $A_1 > 0$, $A_2$ would also have to be greater than 0, and then the function would have a minimum at $(2,-5)$. Since $A_2 < 0$, the point $(2,-5)$ is a saddle point: the function has neither a maximum nor a minimum there. (Arithmetic checked: $f_x(2,-5) = 12 - 10 - 2 = 0$, $f_y(2,-5) = 0$, determinant $12 \cdot 0 - 2^2 = -4$.)

### Worked example 2 (begins)

[01:40:35] [on screen: notebook page 4, "Find the ..."] The instructor starts one more example.

[01:41:40] He remarks that the maximum and minimum values are called the extreme values. The part ends here; the second example continues in Part 6.

## Part 6 of 6 (01:42:01 to 01:57:15)

This part finishes the lecture with two worked examples. The first finds the extreme values of $f(x,y) = x^3 + y^3 - 3x - 12y + 20$: four stationary points, and the Hessian test applied at two of them (one minimum, one saddle point), with the other two left to the students. The second writes the Taylor series of $f(x,y) = x^2 + 2xy + y^3$ about the point $(1, 2)$, which ends after the third-order terms. The instructor closes by saying that questions on Taylor series and Hessian matrices will certainly be in the exam. The screen shows the instructor's handwritten notebook for session 8, a PDF open in the browser, pages 5 and 6 of 15 (other tabs open: Lecture_7.pdf and Lecture_8.pdf). The screen goes dark for about a minute near 01:51 while the instructor's laptop battery runs low.

### Extreme values of $x^3 + y^3 - 3x - 12y + 20$

[01:41:40] [on screen: notebook page 4 of 15, end of the previous example, then a new heading] Under the heading "Find the extreme values of $f(x,y) = \dots$", the instructor notes that the maximum and minimum values together are called the extreme values.

[01:42:01] [on screen: notebook page 5 of 15] The function is

$$f(x,y) = x^3 + y^3 - 3x - 12y + 20.$$

[Note for the writer: the constant at the end of the function is handwritten and small; it reads as $+20$. It does not change any derivative, the stationary points or their types, only the values of $f$.]

The method is the same as before: first find the first-order partial derivatives and set them to zero.

$$f_x = 3x^2 - 3, \qquad f_x = 0 \;\Rightarrow\; 3x^2 - 3 = 0 \;\Rightarrow\; x^2 = 1 \;\Rightarrow\; x = \pm 1.$$

[01:42:27] Then

$$f_y = 3y^2 - 12 \;[\text{heard: } 3 \text{ by square minus student}], \qquad f_y = 0 \;\Rightarrow\; 3y^2 - 12 = 0 \;\Rightarrow\; y^2 = 4 \;\Rightarrow\; y = \pm 2.$$

[Note for the writer: the instructor says "three Y square minus 2 is equal to 0" while working, but the board shows $3y^2 - 12$, and $y^2 = 4$ follows from that.]

There are two possibilities for $x$ and two for $y$, so four combinations in all:

$$(x, y) = (1, 2),\ (1, -2),\ (-1, 2),\ (-1, -2).$$

The instructor contrasts this with the previous example, where there was only one stationary point, $(2, -5)$; here there are four.

[01:43:29] At each of these four points the Hessian matrix has to be evaluated, so the second-order partial derivatives are needed:

- $f_{xx} = 6x$, from $f_x = 3x^2 - 3$.
- $f_{xy} = 0$: $f_x$ has no $y$ term, so differentiating it with respect to $y$ gives zero (and likewise $f_y$ has no $x$ term).
- $f_{yy} = 6y$.

**At $(1, 2)$.** $f_{xx} = 6$, $f_{xy} = 0$, $f_{yy} = 12$, because the $y$ value is 2. The Hessian matrix is

$$H = \begin{bmatrix} 6 & 0 \\ 0 & 12 \end{bmatrix}.$$

[01:44:31] $A_1$, the determinant of the one-by-one matrix, is $|6| = 6 > 0$. $A_2$, by cross multiplication, is $6 \times 12 - 0 = 72 > 0$. Since both determinants are positive, $f$ has a minimum at $(1, 2)$.

[Note for the writer: $f(1,2) = 1 + 8 - 3 - 24 + 20 = 2$, the minimum value, if the constant is $+20$. The instructor does not compute it.]

**At $(1, -2)$.** $f_{xx}$ is again 6, because $x = 1$. $f_{xy} = 0$, with no variable left in it. $f_{yy} = -12$, not $+12$, because here the $y$ value is $-2$. The Hessian matrix is

$$H = \begin{bmatrix} 6 & 0 \\ 0 & -12 \end{bmatrix}.$$

[01:45:35] $A_1 = |6| > 0$, positive again. $A_2 = 6 \times (-12) - 0 = -72 < 0$. The instructor boxes this line and marks it with a cross. When $A_2$ is less than 0 the point is a saddle point, so $(1, -2)$ is a saddle point. He repeats the rule as he gave it earlier: $A_2$ cannot be less than 0; it should be positive every time for a maximum or a minimum.

[Note for the writer: the full rule for two variables, which the instructor states only in part here: if $A_2 = f_{xx}f_{yy} - f_{xy}^2 > 0$ and $A_1 = f_{xx} > 0$, the point is a minimum; if $A_2 > 0$ and $A_1 < 0$, a maximum; if $A_2 < 0$, a saddle point; if $A_2 = 0$, the test decides nothing.]

The instructor leaves the remaining two points for the students to check. This is the way to find the maxima and minima of a function.

[Note for the writer: the two points left to the students. At $(-1, 2)$: $f_{xx} = -6$, $f_{yy} = 12$, $H = \begin{bmatrix} -6 & 0 \\ 0 & 12 \end{bmatrix}$, $A_2 = -72 < 0$, a saddle point. At $(-1, -2)$: $f_{xx} = -6$, $f_{yy} = -12$, $H = \begin{bmatrix} -6 & 0 \\ 0 & -12 \end{bmatrix}$, $A_1 = -6 < 0$, $A_2 = 72 > 0$, a maximum, with $f(-1,-2) = -1 - 8 + 3 + 24 + 20 = 38$ if the constant is $+20$.]

### Taylor series of $x^2 + 2xy + y^3$ about $(1, 2)$

[01:46:39] [on screen: notebook page 5 of 15, a new heading] One more thing: the Taylor series [heard: Terra series] expansion in two variables. The heading reads "Find the Taylor series expansion of $f(x,y) = x^2 + 2xy + y^3$ at $(x_0, y_0) = (1, 2)$."

[01:47:34] The general Taylor expansion in two variables has already been given. First take the given function at the given point $(x_0, y_0) = (1, 2)$:

$$f(1, 2) = 1 + 4 + 8 = 13.$$

[on screen: notebook page 6 of 15] Then the first-order partial derivatives, evaluated at $(1, 2)$:

$$f_x = 2x + 2y, \qquad f_x(1,2) = 2 + 4 = 6.$$

[Note for the writer: the instructor first says 5, then corrects himself to 6; the board shows a 5 overwritten with 6. The correct value is 6.]

[01:48:37]

$$f_y = 2x + 3y^2, \qquad f_y(1,2) = 2 + 3 \times 4 = 2 + 12 = 14.$$

The second-order partial derivatives:

$$f_{xx} = 2, \qquad f_{xy} = 2, \qquad f_{yy} = 6y, \quad f_{yy}(1,2) = 12.$$

[Note for the writer: the captions say $f_{yy}$ at $(1,2)$ "is equal to two"; the board shows $= 12$, which is correct ($6 \times 2$), and the later working uses 12.]

The third-order partial derivatives: since $f_{xx} = 2$ is a constant, $f_{xxx} = 0$. Only $f_{yyy}$ remains, and it equals 6.

[01:49:38] The other third-order partial derivatives vanish. [Note for the writer: $f_{xxy} = 0$ and $f_{xyy} = 0$, because $f_{xx} = 2$ and $f_{xy} = 2$ are constants.] All fourth-order and higher derivatives are zero as well.

The Taylor series is then written out [on screen: notebook page 6 of 15]:

$$f(x,y) = f(x_0,y_0) + (x - x_0) f_x(x_0,y_0) + (y - y_0) f_y(x_0,y_0)$$
$$+ \frac{1}{2!}\Big\{ (x-x_0)^2 f_{xx} + 2(x-x_0)(y-y_0) f_{xy} + (y-y_0)^2 f_{yy} \Big\}$$
$$+ \frac{1}{3!}\Big\{ 0 + 0 + 0 + (y-y_0)^3 f_{yyy} \Big\}_{(x_0, y_0)} + \cdots$$

[01:52:26] (The screen was dark for a short while because the laptop battery was low.)

[01:52:53] In the third-order bracket every term is zero except the one with $(y - y_0)^3$, multiplied by the third derivative $f_{yyy}$ at $(x_0, y_0)$. [Note for the writer: the full third-order bracket is $(x-x_0)^3 f_{xxx} + 3(x-x_0)^2(y-y_0) f_{xxy} + 3(x-x_0)(y-y_0)^2 f_{xyy} + (y-y_0)^3 f_{yyy}$; the board writes the first three terms simply as zeros.] Now substitute $f(x_0,y_0) = 13$ and the derivative values, with $x - x_0 = x - 1$ and $y - y_0 = y - 2$:

[01:53:55]

$$f(x,y) = 13 + (x-1)\,6 + (y-2)\,14 + \frac{1}{2!}\Big\{ (x-1)^2 \cdot 2 + 2(x-1)(y-2) \cdot 2 + (y-2)^2 \cdot 12 \Big\}$$
$$+ \frac{1}{3!}\Big\{ 0 + 0 + 0 + (y-2)^3 \cdot 6 \Big\} + 0 + 0 + \cdots$$

[01:55:01] From the fourth order onwards everything is zero. Simplifying: every term inside the second-order bracket has a factor 2, which cancels the $\frac{1}{2!}$; and $3! = 6$ cancels the 6 in the last term. So

$$f(x,y) = 13 + 6(x-1) + 14(y-2) + (x-1)^2 + 2(x-1)(y-2) + 6(y-2)^2 + (y-2)^3.$$

[Note for the writer: checked by expanding with $u = x - 1$, $v = y - 2$: $x^2 = u^2 + 2u + 1$, $2xy = 2uv + 4u + 2v + 4$, $y^3 = v^3 + 6v^2 + 12v + 8$; the sum is $13 + 6u + 14v + u^2 + 2uv + 6v^2 + v^3$, which matches. Because $f$ is a polynomial of degree 3, the series ends and is exact.]

[01:56:01] This is the expansion of $f(x,y)$: the given function is expressed in terms of powers of $(x - 1)$ and $(y - 2)$, about the other point $(1, 2)$.

### Close of lecture 8

[01:56:01] With this, lecture 8 is complete. Exam remark: questions on Taylor series and on Hessian matrices will certainly come in the exam; the instructor asks the students to go through these carefully, as they will help them score good marks. He asks whether anyone has doubts so far; no question is asked in the recording.

[01:57:15] The lecture ends here; the transcript ends with the instructor's goodbye.
