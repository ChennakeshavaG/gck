## Part 3 of 7 (00:37:25 to 00:53:38)

This part finishes the Taylor series of $\cos x + \sin x$ about $0$ and shows that it splits into the series of $\cos x$ and of $\sin x$. It then turns to differentiation rules and explains the chain rule with a picture of nested walls, works two examples ($\sin(e^x)$ and $(2x+1)^4$), and starts partial differentiation: the limit definitions of $\partial f/\partial x$ and $\partial f/\partial y$ for a function of two variables, and of $\partial f/\partial x_i$ for a function of $n$ variables. The screen moves between the instructor's handwritten notebook (window title MFML_NSP1_26_Oct_SEM1_Session_6_N..., pages 5 and 6 of 15), the deck Lecture_6.pdf (pages 12, 13 and 15 of 29) and a formula sheet Lecture_6_differentiation formulas.pdf. The part ends with a short screen problem.

### Taylor series of cos x + sin x, finished

[00:37:25] [on screen: notebook page 5 of 15] The previous part found the derivatives of $f(x) = \cos x + \sin x$ at $0$. The notebook shows them:

$$f(x) = \cos x + \sin x \Rightarrow f(0) = \cos 0 + \sin 0 = 1$$
$$f'(x) = -\sin x + \cos x \Rightarrow f'(0) = 0 + 1 = 1$$
$$f''(x) = -\cos x - \sin x \Rightarrow f''(0) = -1 - 0 = -1$$
$$f'''(x) = \sin x - \cos x \Rightarrow f'''(0) = -1$$
$$f^{(iv)}(x) = \cos x + \sin x = f(x) \Rightarrow f^{(iv)}(0) = 1$$
$$f^{(v)}(x) = f'(x) \Rightarrow f^{(v)}(0) = f'(0) = 1$$

So the values $1, 1, -1, -1$ repeat. Putting them into the Taylor series about $0$, $f(x) = \sum_k \frac{f^{(k)}(0)}{k!}x^k$, the notebook reads:

$$f(x) = 1 + x(1) + \frac{x^2}{2!}(-1) + \frac{x^3}{3!}(-1) + \frac{x^4}{4!}(1) + \frac{x^5}{5!}(1) + \frac{x^6}{6!}(-1) - \frac{x^7}{7!}(-1) + \cdots$$

The instructor says that from the pattern one can expect the next terms: the signs go two at a time, two plus and two minus, so the $x^6/6!$ term and the $x^7/7!$ term both carry a minus.

[Note for the writer: the notebook writes the seventh term as $-\frac{x^7}{7!}(-1)$, which would make it positive. With $f^{(7)}(0) = -1$ the term is $\frac{x^7}{7!}(-1) = -\frac{x^7}{7!}$. The full series is $1 + x - \frac{x^2}{2!} - \frac{x^3}{3!} + \frac{x^4}{4!} + \frac{x^5}{5!} - \frac{x^6}{6!} - \frac{x^7}{7!} + \cdots$, which is what the regrouping below needs. In the previous part's last line the captions also say "x into F dash of 1"; it is $x f'(0)$.]

The instructor then asks whether the class recognises the expansion of $\sin x$. He recalls the two standard series:

$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots$$
$$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots$$

The signs alternate in both. $\sin x$ has only the odd powers and $\cos x$ only the even powers (on the notebook he circles the exponents $2, 4, 6$ in the cosine series).

[00:38:26] He rearranges the series of $f$, collecting the even powers first and the odd powers after:

$$f(x) = \left(1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots\right) + \left(x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots\right)$$

The first bracket is the series of $\cos x$ and the second is the series of $\sin x$, so the series found is again $\cos x + \sin x$, as it should be. In the same way one can find the Taylor series of other functions.

### Differentiation rules and the chain rule

[00:39:30] [on screen: formula sheet Lecture_6_differentiation formulas.pdf, page 1 of 1, then deck Lecture_6.pdf page 12 of 29, slide 11/28] The instructor comes to the differentiation rules. The formula sheet lists standard derivatives, among them $\frac{d}{dx}x^n = nx^{n-1}$, $\frac{d}{dx}\sin x = \cos x$, $\frac{d}{dx}\cos x = -\sin x$, $\frac{d}{dx}\tan x = \sec^2 x$, $\frac{d}{dx}\cot x = -\csc^2 x$, $\frac{d}{dx}\sec x = \sec x \tan x$, $\frac{d}{dx}\csc x = -\csc x \cot x$, $\frac{d}{dx}e^x = e^x$ (boxed), $\frac{d}{dx}a^x = a^x \ln a$, $\frac{d}{dx}\ln|x| = \frac{1}{x}$, $\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1-x^2}}$, with a table of integrals beside them. The deck slide lists:

- Sum rule: $(f(x) + g(x))' = f'(x) + g'(x)$
- Quotient rule: $\left(\frac{f(x)}{g(x)}\right)' = \frac{f'(x)g(x) - f(x)g'(x)}{(g(x))^2}$
- Chain rule: $(g(f(x)))' = (g \circ f)'(x) = g'(f(x))f'(x)$

He says he has given only a few rules, such as what to do when functions are multiplied. Next is composition. When $f$ and $g$ are functions, $f \circ g$ means $f(g(x))$: $f$ is a function of $g$, and $g$ is a function of $x$. For example $\sin(e^x)$: $e^x$ is one elementary function and $\sin$ is another. The derivative of $e^x$ is $e^x$ and the derivative of $\sin x$ is $\cos x$, but here the sine is applied to $e^x$ in place of $x$. Such functions are differentiated with the chain rule.

[00:40:31] The instructor stresses that the chain rule is essential and very important: it is what backward propagation (backpropagation) in machine learning uses.

[00:40:31] [on screen: notebook page 5 of 15] He explains it with a story. Let $z = f(g(x))$. The operator $\frac{d}{dx}$ is the hero, and $x$ is the heroine. The hero must reach the heroine, but her father has built a great wall $g$ around $x$, and around $g$ another wall $f$. [on screen: a dot $x$ inside a circle $g$, inside a larger circle $f$] [00:41:34] To reach $x$ the hero must break $f$ first, then $g$, then reach $x$. So first the derivative of $f$ with respect to $g$ (because $f$ is a function of $g$), then the derivative of $g$ with respect to $x$, then the derivative of $x$ with respect to $x$, which is $1$:

$$\frac{df}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}\cdot\frac{dx}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}\,(1)$$

The notebook shows the dependency as $f \to g \to x$.

[00:42:39] So when $f$ is a function of $g$ and $g$ is a function of $x$, and we want $\frac{df}{dx}$:

$$\frac{df}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}$$

This is the chain rule.

### Example: the derivative of sin(e^x)

[00:42:39] [on screen: notebook page 5 of 15] Find $\frac{d}{dx}\sin(e^x)$. The instructor first writes $f = \sin x$, $g = e^x$, crosses it out, and sets instead

$$g = e^x, \qquad f = \sin g,$$

so that $f \to g \to x$: $f$ is a function of $g$, and $g$ is a function of $x$.

[00:43:45] Then

$$\frac{df}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}, \qquad \frac{df}{dg} = \frac{d}{dg}\sin g = \cos g, \qquad \frac{dg}{dx} = \frac{d}{dx}e^x = e^x.$$

[00:44:46] Therefore

$$\frac{df}{dx} = \cos g \cdot e^x = (\cos e^x)\, e^x.$$

He warns against writing this as cos of $e^x$ squared. In $\cos\theta$ the cosine acts on its argument $\theta$ only; a factor written after it does not go inside. So $\cos(e^x)\cdot e^x$ is the cosine of $e^x$, multiplied by $e^x$. [on screen: $\cos(\theta)$ circled, as a reminder that only $\theta$ is inside the cosine]

### Example: the derivative of (2x + 1)^4

[00:44:46] [on screen: deck Lecture_6.pdf page 13 of 29, slide 12/28, "Compute the derivative of function $h(x) = (2x+1)^4$"] The slide writes $h(x) = (2x+1)^4 = g(f(x))$ with $f(x) = 2x + 1$ and $g(f) = f^4$. The instructor writes beside it

$$f = 2x + 1, \qquad g = f^4.$$

[00:45:48] This time the names are the other way round from the first example: $g$ is a function of $f$, and $f$ is a function of $x$ ($g \to f \to x$). Whatever the letters, one must identify which function sits inside which. Then

$$\frac{dg}{dx} = \frac{dg}{df}\cdot\frac{df}{dx}.$$

First, $\frac{dg}{df} = \frac{d}{df}f^4$. Since $\frac{d}{dx}x^4 = 4x^3$, with $f$ in place of $x$:

$$\frac{dg}{df} = 4f^3.$$

[00:46:50] Next, $\frac{df}{dx} = \frac{d}{dx}(2x + 1) = 2$, since the derivative of $2x$ is $2$ and the derivative of $1$ is $0$. Therefore

$$\frac{dg}{dx} = 4f^3 \cdot 2 = 8f^3 = 8(2x + 1)^3.$$

The slide gives the same: $f'(x) = 2$, $g'(f) = 4f^3$, $h'(x) = g'(f)f'(x) = (4f^3)\cdot 2 = 8(2x+1)^3$. [heard: "288 F cube" for $2 \cdot 4 = 8$, $8f^3$]

[Instructor asks] whether the class is following the chain rule. [Class] A student says yes.

### Partial differentiation

[00:47:51] [on screen: notebook page 6 of 15, heading "Partial Differentiation"] The instructor moves on to partial differentiation and the gradient. He says this is important: from here on the course moves towards gradient descent.

[00:48:23] So far the functions have been $y = f(x)$, a function of the single variable $x$, differentiated with $\frac{d}{dx}$. Now $f$ is a function of two or more variables, for example $z = f(x, y)$. Then we take partial derivatives: we differentiate partially with respect to $x$, and partially with respect to $y$. When differentiating partially with respect to $x$, the other variables are held constant; [00:49:26] when differentiating partially with respect to $y$, the other variables are held constant. [on screen: $\frac{\partial}{\partial x}$, $y$ constant; $\frac{\partial}{\partial y}$, $x$ constant]

He recalls the single-variable definition, boxed on the page:

$$\frac{d}{dx}f = \lim_{h \to 0}\frac{f(x + h) - f(x)}{h}$$

and updates it for two variables:

$$f_x = \frac{\partial z}{\partial x} = \frac{\partial f}{\partial x} = \lim_{h \to 0}\frac{f(x + h, y) - f(x, y)}{h}$$

Here $y$ is not changed: it is the same in both terms, while $x$ becomes $x + h$. [00:50:29] So only $x$ is differentiated and $y$ is a constant (written "y const" in green under the limit), and one differentiates as usual with a constant present.

The notation $f_x$ (f with subscript $x$) means $\frac{\partial f}{\partial x}$, and $f_y$ means $\frac{\partial f}{\partial y}$:

$$f_y = \frac{\partial f}{\partial y} = \lim_{k \to 0}\frac{f(x, y + k) - f(x, y)}{k}$$

Here $k$ is the increment in $y$, and $x$ stays constant.

### Partial derivatives of a function of n variables

[00:51:29] [on screen: deck Lecture_6.pdf page 15 of 29, "Partial derivatives and gradients"] The slide's definition: for a function $f : \mathbb{R}^n \to \mathbb{R}$, $x \mapsto f(x)$, $x \in \mathbb{R}^n$, of $n$ variables $x_1, \ldots, x_n$, the partial derivatives are

$$\frac{\partial f}{\partial x_1} = \lim_{h \to 0}\frac{f(x_1 + h, x_2, \ldots, x_n) - f(x_1, x_2, \ldots, x_n)}{h}$$
$$\frac{\partial f}{\partial x_2} = \lim_{h \to 0}\frac{f(x_1, x_2 + h, \ldots, x_n) - f(x_1, x_2, \ldots, x_n)}{h}$$
$$\vdots$$
$$\frac{\partial f}{\partial x_n} = \lim_{h \to 0}\frac{f(x_1, x_2, \ldots, x_n + h) - f(x_1, x_2, \ldots, x_n)}{h}$$

The instructor explains that $x$ now has $n$ components $x_1, x_2, \ldots, x_n$. Earlier there were two, $(x, y)$, and one could equally call them $(x_1, x_2)$ (he writes $(x, y)$ and $(x_1, x_2)$ beside the slide). For $\frac{\partial f}{\partial x_1}$ only $x_1$ is incremented and $x_2, \ldots, x_n$ stay constant; this is written $f_{x_1}$. For $f_{x_2} = \frac{\partial f}{\partial x_2}$ only $x_2$ changes, and $x_1, x_3, \ldots, x_n$ are constants; and so on.

### Start of a first example, then a screen problem

[00:52:35] [on screen: notebook page 6 of 15] The instructor says he will do one or two simple problems on partial differentiation and then go to the gradient. He starts writing an example $f = \sin x + \cos$ [the notebook shows "f = sin x + co" when the writing stops; the next part continues it as $f = \sin x + \cos y$]. The screen then stops responding to his pen, and he waits for the technical problem to clear (00:53:12 to 00:53:38).

The part ends here, during the screen problem, before the example is worked.
