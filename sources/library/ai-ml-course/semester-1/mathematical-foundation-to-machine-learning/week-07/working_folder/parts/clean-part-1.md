## Part 1 of 7 (00:00:04 to 00:16:56)

This part opens the continuation of Lecture 6. The instructor recalls the rules of differentiation from the previous class (power rule, constants, constant multiple, sum and difference, product rule), adds the quotient rule, walks through a printed table of standard derivatives, works the derivative of $x^2 e^x$, and then introduces the Taylor polynomial and the Taylor series, with a remark that this topic is likely in the exams. The screen shows the handwritten notes file for session 6 (a PDF of 15 pages; pages 1 to 3 are shown in this part) and a one-page PDF of differentiation formulas. Greetings and a moment of checking attendance are left out. No student questions are asked in this part.

### Recap: the power rule and constants

[00:01:53] [on screen: a file folder listing the course files, then the session 6 notes PDF, page 2 of 15] The instructor says this is the continuation of Lecture 6, on differentiation and its formulas, and recalls what was done in the last class.

The power rule: to differentiate $x^n$, multiply by the exponent $n$ and subtract one from the exponent.

$$\frac{d}{dx}x^n = n\,x^{n-1}$$

For example, with $n = 3$:

$$\frac{d}{dx}x^3 = 3x^{3-1} = 3x^2$$

For the square root, the exponent is one half. Multiply by one half and subtract one from the exponent: $\tfrac12 - 1 = -\tfrac12$.

$$\frac{d}{dx}\sqrt{x} = \frac{d}{dx}x^{1/2} = \frac12 x^{-1/2} = \frac{1}{2\sqrt{x}}$$

The rule holds whatever the exponent is [on screen: the result $\frac{d}{dx}\sqrt{x} = \frac{1}{2\sqrt{x}}$ boxed and ticked].

[00:02:56] The instructor points out one thing to remember. With $n = 0$, $x^0$ is a constant, and the rule gives

$$\frac{d}{dx}x^0 = 0 \cdot x^{-1} = 0$$

So the derivative of any constant is zero: $\frac{d}{dx}(c) = 0$.

### Constant multiple rule

[00:02:56] [on screen: notes page 2] Next, a function $f(x)$ multiplied by a constant $c$. The instructor explains it with $c = 2$: $2f(x)$ means $f(x) + f(x)$.

[00:03:58] So the derivative of $2f(x)$ is the derivative of $f(x)$ plus the derivative of $f(x)$. Writing the derivative with a dash, $f'(x)$ (read "f dash"), this is two derivatives, $f'(x) + f'(x) = 2f'(x)$. The constant 2 is written outside and the function is differentiated. In general, $c\,f(x)$ means $f(x)$ repeated $c$ times, so the constant is taken outside:

$$\frac{d}{dx}\bigl(c\,f(x)\bigr) = c\,\frac{d}{dx}f(x)$$

### Sum and difference rule

[00:03:58] When two functions $f(x)$ and $g(x)$ are added, the derivative is the sum of their derivatives; [00:05:02] with a minus sign, it is the difference:

$$\frac{d}{dx}\bigl(f(x) \pm g(x)\bigr) = \frac{df}{dx} \pm \frac{dg}{dx}$$

### Product rule

[00:05:02] [on screen: notes page 3] When two functions are multiplied, the instructor uses the product rule. His example is $x^2 \cdot e^x$. Keep the first function as it is and differentiate the second, then swap the roles:

$$\frac{d}{dx}\bigl(f(x)\,g(x)\bigr) = f(x)\,\frac{d}{dx}g(x) + g(x)\,\frac{d}{dx}f(x)$$

For simplicity he writes it with circled numbers for the first and second function:

$$\frac{d}{dx}(\text{①}\,\text{②}) = \text{①}\,\frac{d}{dx}\text{②} + \text{②}\,\frac{d}{dx}\text{①}$$

[00:06:03] Give the first function as it is, take the derivative of the second, then change the roles of one and two: two times the derivative of one. This is the product rule.

He reminds the class that the basic principle, the definition of the derivative, was given in the first class on differentiation, and that the formulas were derived from it [on screen: notes page 1, a curve with points $x$ and $x+h$, and the boxed definition]:

$$\frac{d}{dx}f = \lim_{h \to 0}\frac{f(x+h) - f(x)}{h}$$

Page 1 also shows the start of the proof of $\frac{d}{dx}x^n$ for $n \in \mathbb{N}$ from this definition, using $f(x+h) = (x+h)^n$ and the factorisations $a^2 - b^2 = (a-b)(a+b)$ and $a^3 - b^3 = (a-b)(a^2 + ab + b^2)$.

### Quotient rule

[00:06:03] Before showing the table of formulas, the instructor introduces one more rule, for two functions in division, $\frac{f(x)}{g(x)}$ with $g(x) \neq 0$. [00:07:06] He calls the top the numerator (Nr) and the bottom the denominator (Dr). The derivative starts with the denominator: the denominator times the derivative of the numerator, minus the numerator times the derivative of the denominator (the roles swapped), all divided by the square of the denominator:

$$\frac{d}{dx}\left(\frac{\text{Nr}}{\text{Dr}}\right) = \frac{\text{Dr}\,\frac{d}{dx}\text{Nr} - \text{Nr}\,\frac{d}{dx}\text{Dr}}{(\text{Dr})^2}$$

### Table of standard derivatives

[00:07:06] [on screen: the one-page PDF "Lecture_6_differentiation formulas", derivatives on the left, integrals on the right] The instructor goes through the derivatives of the basic functions. The table reads:

$$\frac{d}{dx}k = 0, \qquad \frac{d}{dx}[f(x) \pm g(x)] = f'(x) \pm g'(x), \qquad \frac{d}{dx}[k\,f(x)] = k\,f'(x)$$

$$\frac{d}{dx}[f(x)g(x)] = f(x)g'(x) + g(x)f'(x), \qquad \frac{d}{dx}\left(\frac{f(x)}{g(x)}\right) = \frac{g(x)f'(x) - f(x)g'(x)}{[g(x)]^2}$$

$$\frac{d}{dx}f(g(x)) = f'(g(x))\cdot g'(x)$$

$$\frac{d}{dx}x^n = n x^{n-1}, \quad \frac{d}{dx}\sin x = \cos x, \quad \frac{d}{dx}\cos x = -\sin x, \quad \frac{d}{dx}\tan x = \sec^2 x$$

$$\frac{d}{dx}\cot x = -\csc^2 x, \quad \frac{d}{dx}\sec x = \sec x \tan x, \quad \frac{d}{dx}\csc x = -\csc x \cot x$$

He reads out that the derivative of $x^n$ was proved in class, the derivative of $\sin x$ is $\cos x$, and of $\cos x$ is $-\sin x$.

[00:08:10] A memory aid: among the trigonometric functions, those whose names start with "co" (cosine, cotangent, cosecant) have derivatives that start with a minus sign [on screen: a handwritten note beside the table, roughly "d/dx co... gives minus"]. So $\frac{d}{dx}\cos x$ and $\frac{d}{dx}\cot x$ both come out negative. He stresses this is only a shortcut for remembering: the minus does not come from the letter c. It comes out of the definition of the derivative; if the limit definition is applied to cosine, cotangent or cosecant, the minus appears.

[00:09:11] He reads that the derivative of $\sec x$ is $\sec x \tan x$. He then remarks that there is only one function whose derivative is the same function and whose integral is also the same function: $e^x$ [on screen: $\int e^x\,dx = e^x + C$ boxed in the integral column].

$$\frac{d}{dx}e^x = e^x, \qquad \int e^x\,dx = e^x + C$$

[Note for the writer: strictly, every constant multiple $c\,e^x$ (including the zero function) is its own derivative; the instructor means $e^x$ up to such a constant.]

He also reads the derivative of the inverse sine:

$$\frac{d}{dx}\sin^{-1}x = \frac{1}{\sqrt{1 - x^2}}$$

He says the class already knows these basic formulas.

### Worked example: the derivative of $x^2 e^x$

[00:09:11] [on screen: notes page 3] Using the product rule with $x^2$ as the first function and $e^x$ as the second: write the first as it is and differentiate the second, then swap the roles.

$$\frac{d}{dx}\bigl(x^2 e^x\bigr) = x^2\,\frac{d}{dx}e^x + e^x\,\frac{d}{dx}x^2$$

[00:10:12] The derivative of $e^x$ is $e^x$ and the derivative of $x^2$ is $2x$, so

$$\frac{d}{dx}\bigl(x^2 e^x\bigr) = x^2 e^x + e^x \cdot 2x$$

[Check: correct; it can also be written $e^x(x^2 + 2x)$.]

The rest of the basic formulas follow the same way, and the class can go through them. That was the differentiation covered last week, including the power rule $n x^{n-1}$.

### Taylor polynomial: why and what

[00:10:12] The instructor moves on to the Taylor polynomial and the Taylor series.

[00:11:45] [on screen: notes page 3, heading "Taylor Polynomial"] Why do we need it? Suppose $f(x)$ is a very complex function. We do not need the whole complex function; we want it in a simpler form. The Taylor polynomial gives that simpler form: the function is approximated near a chosen point, written $x = x_0$ (it could also be called $x = 1$ or $x = a$; he uses $x_0$) [on screen: $f(x) \to x = x_0$, with $x = 1$ and $x = a$ circled as alternatives]. First evaluate $f$ at $x_0$, then add the further terms:

[00:12:46]

$$f(x) \approx f(x_0) + (x - x_0)\,\frac{df}{dx}\bigg|_{x_0} + \frac{(x - x_0)^2}{2!}\,f''(x)\bigg|_{x_0} + \frac{(x - x_0)^3}{3!}\,f'''(x)\bigg|_{x_0} + \cdots + \frac{(x - x_0)^n}{n!}\,f^{(n)}(x)\bigg|_{x_0}$$

He points out that the power and the factorial always match in each term (cube with $3!$ and the third derivative, and so on). Stopping at the $n$th term gives the Taylor polynomial [heard: "title for one"].

What the degree means:

- $n = 1$: the function is linearised. [00:13:50] At the point $x_0$ on the curve of $f(x)$, the function is replaced by a straight line [on screen: a wavy curve labelled $f(x)$ with a line touching it at $x_0$].
- $n = 2$: the function is approximated by a quadratic.
- $n = 3$: the function is approximated by a cubic polynomial.

This is called the Taylor polynomial.

### Taylor polynomial in summation form

[00:13:50] He writes the same thing with a sum:

$$f(x) \approx \sum_{k=0}^{n} \frac{(x - x_0)^k}{k!}\,f^{(k)}(x_0)$$

Here $f^{(k)}$ means the function differentiated $k$ times, evaluated at $x_0$. He reminds the class that $0! = 1$ [on screen: $0! = 1$ boxed].

[00:14:53] Exam remark: the instructor says this is one of the important topics, and questions on it can be expected in the exams, mid-semester or end-semester. Teachers usually set questions on the Taylor series or Taylor polynomial: they may give a function and ask for its Taylor polynomial or its Taylor series, so the class should take care with this topic.

Expanding the sum term by term:

- $k = 0$: $(x - x_0)^0 = 1$, $0! = 1$, and the zeroth derivative means the function is not differentiated, so the term is $f(x_0)$.
- $k = 1$: [00:15:55] $\frac{(x - x_0)}{1!}$ times the first derivative.
- $k = 2$: $\frac{(x - x_0)^2}{2!}$ times the second derivative.

and so on up to $n$:

$$f(x) \approx f(x_0) + \frac{(x - x_0)}{1!}f'(x_0) + \frac{(x - x_0)^2}{2!}f''(x_0) + \cdots$$

### Taylor polynomial and Taylor series

[00:15:55] [on screen: the heading changed to "Taylor Polynomial / Series"] When the expansion stops at $n$, it is a polynomial, the Taylor polynomial [heard: "Taylor Power Large"]. When $n$ goes to infinity, with infinitely many terms, it is called the Taylor series. [00:16:56] Stopping at the $n$th term gives the $n$th-order Taylor polynomial; continuing to infinity gives the Taylor series:

$$f(x) = \sum_{k=0}^{\infty} \frac{(x - x_0)^k}{k!}\,f^{(k)}(x_0)$$

The instructor says they will now do a problem on this, and pauses to turn down the fan. (The part ends here; the worked problem, the Taylor polynomial $T_6$ of $f(x) = x^4$ at $x_0 = 1$, starts in part 2.)
