## Part 4 of 7 (00:54:34 to 01:12:47)

This part works through first examples of partial derivatives (a sine and cosine function, then a cubic polynomial in two variables), defines the gradient as the row vector of partial derivatives and works one gradient example by hand and one from the deck, then turns to the rules of partial differentiation and the chain rule for a function of two variables that each depend on $t$, with a worked example from the deck. It ends as the instructor starts the extension where $x_1$ and $x_2$ each depend on two variables $t$ and $s$. The screen alternates between the notebook (`MFML_NSP1_26_Oct_SEM1_Session_6_N...`, pages 6 and 7 of 15) and the deck `Lecture_6.pdf` (pages 17 to 20 of 29). The part opens just after a short technical problem with the pen.

### Partial derivatives: two first examples

[00:54:34] [on screen: a blank page of `Lecture_6_differentiation formulas.pdf`, 1 of 1, while the pen does not write; the instructor then returns to notebook page 6 of 15] The instructor cancels the stuck page and goes back to the notebook. He writes a first function and a second one:

$$f = \sin x + \cos y, \qquad g = x^3 + y^3 + 3x^2y + 3xy^2 + x + y + 6.$$

[00:55:09] [on screen: notebook page 6] $f$ is a function of $x$ and $y$, and he asks for $\partial f/\partial x$, also written $f_x$. When differentiating with respect to $x$ there are only two variables, so $y$ is held constant. With $y$ constant, $\cos y$ is also a constant. The derivative of $\sin x$ is $\cos x$ and the derivative of a constant is 0:

$$f_x = \frac{\partial f}{\partial x} = \frac{\partial}{\partial x}(\sin x + \cos y) = \cos x + 0 = \cos x \quad (y \text{ constant}).$$

[00:56:09] [Instructor asks] What is $f_y$?

[00:56:13] [Class] A student first answers with $x$ [unclear: "I understand X"]; the instructor corrects it to minus sine of $y$, not of $x$, and the student agrees. Now $x$ is held constant, so $\sin x$ is a constant and its derivative is 0, and the derivative of $\cos y$ is $-\sin y$:

$$f_y = \frac{\partial f}{\partial y} = -\sin y \quad (x \text{ constant}).$$

[00:56:21] [on screen: notebook page 6, right-hand column] For $\partial g/\partial x$, $y$ is constant. Term by term: $x^3$ gives $3x^2$; $y^3$ is a constant and gives 0; in $3x^2y$ the 3 and the $y$ are constants and are written outside, and $x^2$ gives $2x$, so the term is $3y(2x)$; in $3xy^2$ the factor $3y^2$ is constant and $x$ gives 1, so the term is $3y^2(1)$; $x$ gives 1; $y$ gives 0; and 6 gives 0. On the board:

$$\frac{\partial g}{\partial x} = 3x^2 + 0 + 3y(2x) + 3y^2(1) + 1 + 0 + 0 = 3x^2 + 6xy + 3y^2.$$

[Note for the writer: the $+1$ from the $x$ term is written in the middle line but dropped in the last line on the board. The correct result is $\dfrac{\partial g}{\partial x} = 3x^2 + 6xy + 3y^2 + 1$.]

[Q] [00:57:17] A student asks whether the derivative of $y$ is 0 here.
[A] Yes: the derivative of $x$ is 1 and the derivative of $y$ is 0 when differentiating with respect to $x$, and the derivative of the constant 6 is also 0.

[00:57:25] [Instructor asks] What is $\partial g/\partial y$?

[00:57:42] [Class] A student works it term by term with the instructor's help: $x^3$ gives 0; $y^3$ gives $3y^2$; in $3x^2y$ the $3x^2$ is constant and $y$ gives 1, so $3x^2$; in $3xy^2$ the $3x$ is constant and $y^2$ gives $2y$, so $3x(2y)$; then $0 + 1 + 0$ for $x$, $y$ and 6. The student first says the 6 gives 6 and the instructor corrects it: 6 is a constant, so its derivative is 0.

$$\frac{\partial g}{\partial y} = 0 + 3y^2 + 3x^2 + 3x(2y) + 0 + 1 + 0 = 3y^2 + 3x^2 + 6xy + 1.$$

(The board first shows $3y^2 + 3x^2 + 6$ and is then corrected to $3y^2 + 3x^2 + 6xy + 1$, which is right.)

### The gradient

[00:58:15] [on screen: notebook page 6] Having evaluated partial derivatives, the instructor defines the gradient. He recalls that long ago he described $\dfrac{df}{dx}$, the ordinary derivative, where $f$ is a function of $x$ alone. For a curve, the derivative at a point is the slope of the tangent at that point [on screen: a sketched curve with a tangent line, labelled "slope of this tangent"].

[00:59:17] When $f$ is a function of two variables, $x, y$ or $x_1, x_2$, there are two partial derivatives, $\partial f/\partial x_1$ and $\partial f/\partial x_2$. Put together as a row vector, one row and two columns, they form the gradient:

$$\left[\frac{\partial f}{\partial x_1}, \ \frac{\partial f}{\partial x_2}\right] = \text{gradient}, \quad \text{a } 1 \times 2 \text{ row vector}.$$

Physically, instead of the slope of a straight line (a tangent line), this describes a tangent plane: it gives the slope of a plane [on screen: the tangent line on the sketch redrawn as a small plane].

[00:59:17] When $f$ is a function of a column vector $\mathbf{x}$ with $n$ components, $\mathbf{x} = [x_1, x_2, \ldots, x_n]^T$, the gradient is written with the symbol nabla, $\nabla$, read "del":

$$\nabla f = \nabla_{\mathbf{x}} f = \left[\frac{\partial f}{\partial x_1}, \ \frac{\partial f}{\partial x_2}, \ \ldots, \ \frac{\partial f}{\partial x_n}\right].$$

[01:00:19] The gradient of $f$ with respect to $\mathbf{x}$ (where $\mathbf{x}$ has components $x_1, \ldots, x_n$) is the row of the partial derivatives with respect to $x_1$, then $x_2$, up to $x_n$, arranged in a row.

### Gradient example: $f(x, y) = (x + 2y^3)^2$

[01:01:22] [on screen: notebook page 6] The instructor writes $f(x, y) = (x + 2y^3)^2$ and asks for

$$\nabla_{(x,y)} f = \left[\frac{\partial f}{\partial x}, \ \frac{\partial f}{\partial y}\right],$$

a row vector with two components.

[01:02:01] For $\partial f/\partial x$ he uses the chain rule, the same chain rule as before: the outer square gives $2(x + 2y^3)^{2-1}$, times the derivative of the inner function. With respect to $x$, $x$ gives 1 and $2y^3$ gives 0:

$$\frac{\partial f}{\partial x} = 2(x + 2y^3)^{2-1} \cdot \frac{\partial}{\partial x}(x + 2y^3) = 2(x + 2y^3)(1) = 2(x + 2y^3).$$

[01:03:05] For $\partial f/\partial y$, again the outer power gives $2(x + 2y^3)$, and the inner derivative with respect to $y$: $x$ gives 0 and $2y^3$ gives $2 \cdot 3y^2 = 6y^2$:

$$\frac{\partial f}{\partial y} = 2(x + 2y^3) \cdot \frac{\partial}{\partial y}(x + 2y^3) = 2(x + 2y^3)(6y^2) = 12y^2(x + 2y^3).$$

[01:03:05] [on screen: notebook page 7 of 15] Therefore

$$\nabla_{(x,y)} f = \left[\, 2(x + 2y^3), \ \ 12y^2(x + 2y^3) \,\right].$$

This is how partial derivatives and the gradient are found.

### Gradient example from the deck: $f(x_1, x_2) = x_1^2 x_2 + x_1 x_2^3$

[01:04:09] [on screen: deck `Lecture_6.pdf`, page 17 of 29] The deck asks for the partial derivatives of $f(x_1, x_2) = x_1^2 x_2 + x_1 x_2^3$ and then the gradient. There are two variables, so $\partial f/\partial x_1$ and $\partial f/\partial x_2$ are needed. For $\partial f/\partial x_1$: $x_1^2$ gives $2x_1$ with $x_2$ constant written outside, and $x_1$ gives 1, leaving $x_2^3$:

$$\frac{\partial f(x_1, x_2)}{\partial x_1} = 2x_1x_2 + x_2^3 \quad (11)$$

$$\frac{\partial f(x_1, x_2)}{\partial x_2} = x_1^2 + 3x_1x_2^2 \quad (12)$$

[01:05:10] Writing these in a row gives the gradient, which the deck writes as

$$\frac{df}{dx} = \left[\frac{\partial f(x_1,x_2)}{\partial x_1}, \ \frac{\partial f(x_1,x_2)}{\partial x_2}\right] = \left[\,2x_1x_2 + x_2^3, \ \ x_1^2 + 3x_1x_2^2\,\right] \in \mathbb{R}^{1 \times 2} \quad (13)$$

The instructor calls this very simple.

### Rules of partial differentiation

[01:05:10] [on screen: deck page 18 of 29] The basic rules of partial differentiation are the same as those for ordinary differentiation, covered earlier. Whatever derivatives exist for elementary functions in ordinary differentiation hold for partial differentiation too: $\dfrac{d}{dx}\sin x = \cos x$ and likewise $\dfrac{\partial}{\partial x}\sin x = \cos x$. Products such as $f(x)g(x)$ are handled in the same way. The deck notes that when derivatives are taken with respect to vectors $x \in \mathbb{R}^n$, the gradients involve vectors and matrices, and matrix multiplication is not commutative, so the order matters. The deck lists:

$$\text{Product rule:} \quad \frac{\partial}{\partial x}\big(f(x)g(x)\big) = \frac{\partial f}{\partial x}g(x) + f(x)\frac{\partial g}{\partial x} \quad (14)$$

$$\text{Sum rule:} \quad \frac{\partial}{\partial x}\big(f(x) + g(x)\big) = \frac{\partial f}{\partial x} + \frac{\partial g}{\partial x} \quad (15)$$

$$\text{Chain rule:} \quad \frac{\partial}{\partial x}(g \circ f)(x) = \frac{\partial}{\partial x}\big(g(f(x))\big) = \frac{\partial g}{\partial f}\frac{\partial f}{\partial x} \quad (16)$$

[01:06:12] The product rule is the familiar one; for a sum the same formula applies, and for a difference a minus is written. Some changes appear in the chain rule: it has the same shape, but partial derivatives replace ordinary ones.

### Chain rule when $x_1$ and $x_2$ depend on $t$

[01:06:12] [on screen: deck page 19 of 29] The deck considers a function $f$ of two variables $x_1, x_2$, where $x_1(t)$ and $x_2(t)$ are themselves functions of $t$. The instructor writes beside it $f = f(x_1, x_2)$, $x_1, x_2 \to t$. The goal is $df/dt$, the derivative of $f$ with respect to $t$.

[01:07:44] [on screen: notebook page 7, heading "Chain Rule in (P.D)" (partial differentiation): $f(x_1, x_2)$, $x_1 = x_1(t)$, $x_2 = x_2(t)$, then $df/dt = ?$] He draws a path diagram: $f$ branches to $x_1$ and to $x_2$, and each of those leads to $t$.

[Instructor asks] How many different paths are there to travel from $f$ to $t$?

[01:08:28] [Class] A student replies [unclear: the reply is only "Okay"]. The instructor answers: two paths, $f \to x_1 \to t$ or $f \to x_2 \to t$.

[01:08:31] Along the first path, $f$ is a function of $x_1$ and $x_1$ is a function of $t$, giving $\dfrac{\partial f}{\partial x_1}\dfrac{dx_1}{dt}$. Because $f$ is a function of two variables, its derivative is partial; but $x_1$ is a function of $t$ only, so $dx_1/dt$ is an ordinary derivative. Along the second path, likewise, $\dfrac{\partial f}{\partial x_2}\dfrac{dx_2}{dt}$. The "or" between the two paths becomes a plus:

$$\frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} + \frac{\partial f}{\partial x_2}\frac{dx_2}{dt}.$$

[01:09:36] [on screen: notebook page 7, with $P(A \text{ or } B) = P(A \cup B)$ and $P(A) + P(B)$ written at the side] He links this to the Statistical Methods course the class is also taking: the probability of $A$ or $B$ is the probability of $A \cup B$. When dealing with sets, "or" is a union; when dealing with numbers, "or" becomes addition, and a probability is a number, so it is written as a plus. The same happens here: "or" between the two paths becomes a plus.

[Note for the writer: $P(A \cup B) = P(A) + P(B)$ holds only when $A$ and $B$ are mutually exclusive; in general $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The analogy is the instructor's way to remember why the paths are added.]

[01:09:36] [on screen: deck page 19] The deck writes the general rule in matrix form:

$$\frac{df}{dt} = \left[\frac{\partial f}{\partial x_1} \ \ \frac{\partial f}{\partial x_2}\right] \begin{bmatrix} \dfrac{\partial x_1(t)}{\partial t} \\[2ex] \dfrac{\partial x_2(t)}{\partial t} \end{bmatrix} = \frac{\partial f}{\partial x_1}\frac{\partial x_1}{\partial t} + \frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial t} \quad (17)$$

where $d$ denotes the gradient and $\partial$ partial derivatives. The instructor draws the two-path diagram again under it.

### Chain rule example: $f = x_1^2 + 2x_2$, $x_1 = \sin t$, $x_2 = \cos t$

[01:09:36] [on screen: deck page 20 of 29, "Example"] Consider $f(x_1, x_2) = x_1^2 + 2x_2$, where $x_1 = \sin t$ and $x_2 = \cos t$. Both are functions of $t$.

[01:10:41] The instructor draws the diagram again: $f$ to $x_1$ and to $x_2$, each to $t$, so $df/dt$ has two paths, joined by a plus (he circles the plus sign on the slide). The pieces, written beside the slide:

$$\frac{\partial f}{\partial x_1} = 2x_1, \qquad \frac{\partial f}{\partial x_2} = 2,$$

$$\frac{dx_1}{dt} = \cos t, \qquad \frac{dx_2}{dt} = -\sin t.$$

He changes the slide's $\partial x_1/\partial t$ to $dx_1/dt$: because $x_1$ is a function of $t$ alone, ordinary differentiation applies, so $d$ can be written instead of $\partial$. The derivative of $\sin t$ is $\cos t$ and the derivative of $\cos t$ is $-\sin t$. The slide's working:

$$\frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} + \frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial t} = 2\sin t\,\frac{\partial \sin t}{\partial t} + 2\,\frac{\partial \cos t}{\partial t} = 2\sin t\cos t - 2\sin t = 2\sin t(\cos t - 1),$$

which is the derivative of $f$ with respect to $t$. (Checked: $2\sin t \cdot \cos t + 2(-\sin t) = 2\sin t(\cos t - 1)$.) He reminds the class to take care how these are written.

### Extension: $x_1$ and $x_2$ depend on $t$ and $s$

[01:11:44] [on screen: notebook page 7, heading "Extension": $f(x_1, x_2)$, $x_1 = x_1(t, s)$, $x_2 = x_2(t, s)$] Now $f$ is a function of $x_1, x_2$ and each of $x_1, x_2$ is a function of two variables, $t$ and $s$. He draws $f$ to $x_1$ and $x_2$, and each of these to $t$ and, in another colour, to $s$.

[01:12:47] [Instructor asks] What is $\partial f/\partial t$? He points out that here one does not write $df/dt$. Before, the last variable was a single variable, so it was $df/dt$; now there are two variables at the end, so it must be $\partial f/\partial t$. How many paths are there from $f$ to $t$?

The part ends here, with the question still open (part 5 opens with the answer, two paths).
