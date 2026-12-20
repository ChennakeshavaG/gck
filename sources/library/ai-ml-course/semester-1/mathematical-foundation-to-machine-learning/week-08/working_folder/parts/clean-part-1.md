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
