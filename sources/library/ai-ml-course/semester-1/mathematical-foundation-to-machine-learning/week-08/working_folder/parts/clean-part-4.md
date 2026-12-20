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
