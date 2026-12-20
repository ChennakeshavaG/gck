# Transcript: recording of 13 Dec 2026 (MFML week 7)

The recording made readable, joined from seven cleaned parts. It teaches lecture 6 (differentiation rules, Taylor polynomials and series, partial derivatives, gradients, the chain rule, gradients of vector-valued functions and of matrices) and starts lecture 7 (useful gradient identities). People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [on screen: ...] what the board showed, read from the video; [Note for the writer: ...] slips and their corrections.

No notebook or deck for this recording is in the sources; the screen was read from video frames (Session 6 notebook, Lecture_6.pdf, Lecture_7.pdf, Gradient of Matrices.pdf).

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

## Part 2 of 7 (00:18:25 to 00:36:24)

This part works two problems on Taylor expansions. First, the Taylor polynomial $T_6$ of $f(x) = x^4$ about $x_0 = 1$ (deck Lecture_6.pdf, page 9 of 29, slide "Taylor Polynomial example"), worked on notebook page 4 of 15, then expanded back out to show it equals $x^4$ exactly. The instructor says this kind of problem will come in the mid-semester examination. Then the note that a Taylor series about $x_0 = 0$ is called the Maclaurin series, and the start of the Maclaurin series of $f(x) = \sin x + \cos x$, where the derivatives repeat every four steps. The screen shows the deck Lecture_6.pdf at first, then the instructor's handwritten notebook (window titled MFML_NSP1_26_Oct_SEM1_Session_6_N..., page 4 of 15) for the rest of the part.

### Taylor polynomial and Taylor series: the difference

[00:18:25] The instructor repeats the distinction from the end of part 1: if the sum is taken up to $n$ terms, it is the Taylor polynomial $T_n$; if it is extended up to infinity, it is the Taylor series.

### Worked example: the Taylor polynomial $T_6$ of $x^4$ about $x_0 = 1$

[00:18:25] [on screen: deck Lecture_6.pdf, page 9 of 29, slide "Taylor Polynomial example": consider the polynomial $f(x) = x^4$; find the Taylor polynomial $T_6$ evaluated at $x_0 = 1$; compute $f^{(k)}(1)$ for $k = 0, 1, 2, \dots, 6$.] The instructor explains the goal. The function is $x^4$, but he wants to express it in terms of something else. Here $x_0 = 1$, and every term of a Taylor polynomial or series has $(x - x_0)^k$, so here every term has $(x - 1)$. The challenge is to express $x^4$ in terms of powers of $(x - 1)$. He asks for $T_6$: in $T_n$, $n = 6$ means derivatives up to the sixth and powers up to $(x - 1)^6$.

[00:19:52] [on screen: notebook page 4 of 15] He writes the problem: construct the Taylor polynomial $T_6$ for $f(x) = x^4$ at $x_0 = 1$. Then

$$T_6 = \sum_{k=0}^{6} \frac{(x - x_0)^k}{k!} f^{(k)}(x_0) = f(1) + (x - 1) f'(1) + \frac{(x - 1)^2}{2!} f''(1) + \dots + \frac{(x - 1)^6}{6!} f^{(6)}(1).$$

[00:20:54] So the values needed are $f(1), f'(1), f''(1), \dots, f^{(6)}(1)$. He computes the derivatives, substituting $x = 1$ each time:

- $f(x) = x^4$, so $f(1) = 1^4 = 1$.
- $f'(x) = 4x^3$ (the power 4 comes down and the exponent drops by one, to 3), so $f'(1) = 4$.
- $f''(x) = 4 \cdot 3x^2$ (the 4 is already there, and $x^3$ differentiates to $3x^2$), so $f''(1) = 12$.
- [00:21:54] $f'''(x) = 12 \cdot 2x$ (since $x^2$ differentiates to $2x$), so $f'''(1) = 24$.
- $f^{(4)}(x) = 24 \cdot 1 = 24$, so $f^{(4)}(1) = 24$. He explains why $x$ differentiates to 1: $\frac{d}{dx} x = \frac{d}{dx} x^1 = 1 \cdot x^{1-1} = 1 \cdot x^0 = 1$. At the fourth derivative there is no $x$ left at all, so the value at 1 is 24.
- [00:22:57] $f^{(5)}(x) = 0$, because 24 is a constant and its derivative is zero; so $f^{(5)}(1) = 0$.
- $f^{(6)}(x) = 0$, so $f^{(6)}(1) = 0$.

Now all these values are put into the formula.

[Q] [00:23:23] A student asks how $f'(1)$ comes to 4 and $f''(1)$ to 12; the formula for $f'(x)$ itself is clear.
[A] The instructor explains that "at 1" means replacing $x$ by 1, because the point given is $x_0 = 1$: wherever there is an $x$, replace it by 1. The student says that settles it.

[00:23:55] Putting the values in:

$$x^4 = f(x) = 1 + (x - 1) \cdot 4 + \frac{(x - 1)^2}{2!} \cdot 12 + \frac{(x - 1)^3}{3!} \cdot 24 + \frac{(x - 1)^4}{4!} \cdot 24 + 0 + 0.$$

The remaining two terms (for $k = 5$ and $k = 6$) are zero.

### Why $T_6$ of $x^4$ is exact, not an approximation

[00:24:56] The instructor points out that the given function has power 4, but he asked for $T_6$, and 6 is more than 4. In that case the expansion is no longer an approximation: it is an exact representation of $x^4$, because the terms taken go up to $(x - 1)^4$, $(x - 1)^5$, $(x - 1)^6$. By contrast, if he asked for $T_3$ of $x^4$ (up to power 3, below the exponent 4), the result would be an approximation to $x^4$. The rule: if $n$ is less than the exponent, $T_n$ is an approximation; from $T_4$ onwards ($T_4$, $T_5$, $T_6$, or any higher polynomial) it is an exact representation of $x^4$.

[00:25:59] To let the class see this, he opens the brackets. He says this step is not needed for writing in the examination; it is for understanding. But a question may sometimes ask the student to justify the answer, and then this helps.

[00:27:03] [on screen: notebook page 4 of 15] The simplification of each term:

- $(x - 1) \cdot 4 = 4x - 4$.
- $\frac{12}{2!} = 6$, and $(x - 1)^2 = x^2 - 2x + 1$, so the term is $6(x^2 - 2x + 1)$.
- $3! = 3 \cdot 2 \cdot 1 = 6$ and $\frac{24}{6} = 4$; using $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$, the term is $4(x^3 - 3x^2 + 3x - 1)$.
- $4! = 24$, so the 24s cancel and the term is $(x - 1)^4$. With binomial coefficients, $(x - 1)^4 = x^4 - \binom{4}{1} x^3 + \binom{4}{2} x^2 - \binom{4}{3} x + 1 = x^4 - 4x^3 + 6x^2 - 4x + 1$, where $\binom{4}{2} = \frac{4 \cdot 3}{2} = 6$ and $\binom{4}{3} = 4$.

So

$$x^4 = 1 + 4x - 4 + 6(x^2 - 2x + 1) + 4(x^3 - 3x^2 + 3x - 1) + x^4 - 4x^3 + 6x^2 - 4x + 1.$$

[00:28:09] He collects the terms power by power:

- Constants: $1 - 4 + 6 - 4 + 1 = 0$.
- $x$ terms: $4 - 12 + 12 - 4 = 0$.
- $x^2$ terms: $6 - 12 + 6 = 0$ (the $-12$ is $-3 \times 4$).
- [00:29:11] $x^3$ terms: $4 - 4 = 0$.
- $x^4$ terms: only one, with coefficient 1.

$$= (1 - 4 + 6 - 4 + 1) + x(4 - 12 + 12 - 4) + x^2(6 - 12 + 6) + x^3(4 - 4) + x^4(1) = x^4.$$

Everything else cancels to zero and only $x^4$ is left. So the right-hand side is an exact representation of $x^4$, but written so that every term involves $(x - 1)$. This is the point of the method: the function is expressed in a convenient form, in powers of $(x - x_0)$ for the chosen point, and that is the representation of the function as a Taylor series.

[00:30:12] Exam remark: the instructor tells the class to remember this procedure. One problem from this will certainly come in the mid-semester examination, and it is asked most of the time in the (end) examination too.

[Note for the writer: the captions garble the collection at 00:29:11 ("Six plus 17 plus 18 - 8 cancel"); the board shows the sums above, which check out: every coefficient except that of $x^4$ is zero. The general rule on the slide (page 8 of the deck, seen at the top of the frame at 00:18:40): a Taylor polynomial of degree $n$ is an exact representation of a polynomial $f$ of degree $k \le n$, since all derivatives $f^{(i)} = 0$ for $i > k$.]

### Note: the Maclaurin series is the Taylor series about 0

[00:30:12] Next comes a Taylor series problem: $f(x) = \sin x + \cos x$ at $x = 0$. First he writes an important note.

[00:31:09] [on screen: notebook page 4 of 15, "NOTE: Taylor series"] The Taylor series is the infinite expansion about $x = x_0$:

$$T_\infty(x) = \sum_{k=0}^{\infty} \frac{(x - x_0)^k}{k!} f^{(k)}(x_0),$$

with $k$ running from zero to infinity. If in particular $x_0 = 0$, the series becomes

$$T_\infty(x) = \sum_{k=0}^{\infty} \frac{x^k}{k!} f^{(k)}(0).$$

This is called the Maclaurin series [heard: McLaurin series]. [00:32:21] It is a special case of the Taylor series: the Taylor series at $x = 0$.

### Worked example: the Maclaurin series of $\sin x + \cos x$

[00:32:21] [on screen: notebook page 4 of 15] In this problem the series is evaluated at $x = 0$, so it is the Maclaurin series. The function is $f(x) = \sin x + \cos x$ (written on the board as $\cos x + \sin x$), and

$$T_\infty = \sum_{k=0}^{\infty} \frac{x^k}{k!} f^{(k)}(0).$$

Since $x_0$ is 0 itself, there is no need to write $x_0$; he writes 0 directly.

[00:33:24] The derivatives:

- $f(x) = \cos x + \sin x$, so $f(0) = \cos 0 + \sin 0 = 1 + 0 = 1$.
- $f'(x) = -\sin x + \cos x$ (the derivative of $\cos x$ is $-\sin x$, and of $\sin x$ is $\cos x$), so $f'(0) = -0 + 1 = 1$.

[00:34:27] He anticipates the question of how many derivatives to take. In the earlier problem $x^4$ was asked for $T_6$, so six derivatives were needed. Here the series is infinite, so derivatives would be needed infinitely many times. Instead, a pattern appears in the derivatives, and the task is to identify that pattern. So he takes the derivatives one after another:

- $f''(x) = -\cos x - \sin x$ (differentiating $-\sin x$ gives $-\cos x$; differentiating $\cos x$ gives $-\sin x$), so $f''(0) = -1 - 0 = -1$.
- [00:35:30] $f'''(x) = \sin x - \cos x$ (the derivative of $-\cos x$ is $+\sin x$; the derivative of $-\sin x$ is $-\cos x$), so $f'''(0) = 0 - 1 = -1$.
- $f^{(4)}(x) = \cos x + \sin x$ (the derivative of $\sin x$ is $\cos x$; the derivative of $-\cos x$ is $+\sin x$). This is $f(x)$ itself, so $f^{(4)}(0) = 1$ again.

[Instructor asks] What can be said about the fifth derivative $f^{(5)}(x)$?
[Class] [00:36:23] A student answers that it will be $f'(x)$.

[00:36:24] The instructor agrees: $f^{(5)}(x) = f'(x)$, so $f^{(5)}(0) = f'(0) = 1$. The values repeat, so the pattern is identified: $1, 1, -1, -1, 1, 1, \dots$

From the infinite series, $x^0 / 0! = 1$ times $f(0) = 1$ gives 1; then $x \cdot f'(0) = x \cdot 1$; then $\frac{x^2}{2!} f''(0)$ with $f''(0) = -1$; then $\frac{x^3}{3!}$ times $-1$; then $\frac{x^4}{4!}$ times 1:

$$\sin x + \cos x = 1 + x - \frac{x^2}{2!} - \frac{x^3}{3!} + \frac{x^4}{4!} + \dots$$

[Note for the writer: at 00:36:24 the instructor says "X into F dash of 1"; it should be $f'(0)$, which is 1, so the term $x$ is right. The pattern of signs repeats every four terms, $+, +, -, -$, so the series continues $+ \frac{x^5}{5!} - \frac{x^6}{6!} - \frac{x^7}{7!} + \dots$; it is the sum of the series for $\cos x$ ($1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots$) and for $\sin x$ ($x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$).]

The part ends mid-sentence while the series is being written out (after the $\frac{x^4}{4!}$ term); part 3 continues with the $x^5$ term.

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

## Part 5 of 7 (01:13:41 to 01:34:45)

This part finishes the chain rule for a function of two variables whose inner variables depend on two parameters $t$ and $s$, and writes both chain-rule results as a row vector times a matrix (deck Lecture_6.pdf, page 22). After a short break, the instructor contrasts real-valued and vector-valued functions, defines the gradient of a vector-valued function $f:\mathbb{R}^n \to \mathbb{R}^m$ as the $m \times n$ Jacobian matrix (notebook pages 7 and 8 of 15), and opens the example $f(x) = Ax$ (deck Lecture_6.pdf, page 26). The part ends as he goes to open a file with the worked example.

### The chain rule as a matrix product (one parameter)

[01:13:44] [on screen: notebook page 7 of 15, "Chain Rule in (P.D)"] Before going on, the instructor rewrites the one-parameter result from the end of the last part. For $f(x_1, x_2)$ with $x_1 = x_1(t)$ and $x_2 = x_2(t)$,

$$\frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} + \frac{\partial f}{\partial x_2}\frac{dx_2}{dt}
= \begin{bmatrix} \dfrac{\partial f}{\partial x_1} & \dfrac{\partial f}{\partial x_2} \end{bmatrix}
\begin{bmatrix} \dfrac{dx_1}{dt} \\[2mm] \dfrac{dx_2}{dt} \end{bmatrix}.$$

The first factor is a row: it is the gradient of $f$. The second is a column of the derivatives of $x_1$ and $x_2$ with respect to $t$. Multiplying the row by the column gives back the same sum, so $df/dt$ can be written as the gradient of $f$ times the column of derivatives.

### The chain rule when $x_1$ and $x_2$ depend on $t$ and $s$

[01:13:48] [on screen: notebook page 7, "Extension": $f(x_1, x_2)$, $x_1 = x_1(t, s)$, $x_2 = x_2(t, s)$, with a tree from $f$ to $x_1, x_2$ and from each of them to both $t$ and $s$] Now $f$ is a function of $x_1$ and $x_2$, and each of $x_1$, $x_2$ depends on two variables $t$ and $s$. Because the last variables are no longer a single variable, the derivative is written with the partial sign, $\partial f/\partial t$. There are two paths from $f$ to $t$: through $x_1$ and through $x_2$. So

$$\frac{\partial f}{\partial t} = \frac{\partial f}{\partial x_1}\frac{\partial x_1}{\partial t} + \frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial t}.$$

The same holds for $s$, again with two paths:

$$\frac{\partial f}{\partial s} = \frac{\partial f}{\partial x_1}\frac{\partial x_1}{\partial s} + \frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial s}.$$

[01:14:53] [on screen: deck Lecture_6.pdf, page 22, "and the gradient is obtained by the matrix multiplication"] Combining the two, the matrix form is

$$\frac{df}{d(s,t)} = \frac{\partial f}{\partial x}\,\frac{\partial x}{\partial (s,t)}
= \begin{bmatrix} \dfrac{\partial f}{\partial x_1} & \dfrac{\partial f}{\partial x_2} \end{bmatrix}
\begin{bmatrix} \dfrac{\partial x_1}{\partial s} & \dfrac{\partial x_1}{\partial t} \\[2mm] \dfrac{\partial x_2}{\partial s} & \dfrac{\partial x_2}{\partial t} \end{bmatrix}.$$

The first factor is the gradient of $f$ and the second is a matrix of the partial derivatives of $x_1$, $x_2$. The instructor tells the class to multiply these out and compare: the two entries of the product are exactly the two expressions for $\partial f/\partial s$ and $\partial f/\partial t$ above.

[Note for the writer: the deck orders the columns as $s$ then $t$, so the product is $\begin{bmatrix} \partial f/\partial s & \partial f/\partial t \end{bmatrix}$; the notebook wrote $t$ first. Either order works as long as it is used consistently.]

He then announces the next topic, gradients of vector-valued functions: so far the class has seen the gradient only of functions that return a single number. A break of about five minutes follows (01:15:54 to 01:23:00).

### Real-valued and vector-valued functions

[01:23:00] [on screen: notebook page 7, below a line: "Real Valued Function" on the left, "Vector Valued Function" on the right] The instructor asks what makes a function vector-valued rather than real-valued. Both kinds are functions of $x_1, x_2$.

- Real-valued: for example $f(x_1, x_2) = x_1^2 + x_1 x_2$. At $x_1 = 1$, $x_2 = 2$, $f(1, 2) = 1^2 + 1 \cdot 2 = 1 + 2 = 3$. The result is a real number, so this is called a real-valued function.
- Vector-valued: $f(x_1, x_2) = \begin{bmatrix} f_1 \\ f_2 \end{bmatrix}$. Here the result is not a real number but a $2 \times 1$ column vector. This is called a vector-valued function.

So far the class has found gradients of real-valued functions; now it needs the gradient of vector-valued functions.

[01:25:04] [on screen: notebook page 7, a picture of two sets with an arrow $f$ between them] The domain is $\mathbb{R}^n$: a vector $x$ in it is a column with $n$ components $x_1, x_2, \dots, x_n$, and another vector $y$ also has $n$ components. The function $f$ sends these into the codomain $\mathbb{R}^m$, where each image has $m$ components:

$$f(x) = \begin{bmatrix} f_1(x) \\ f_2(x) \\ \vdots \\ f_m(x) \end{bmatrix}, \qquad
f(y) = \begin{bmatrix} f_1(y) \\ f_2(y) \\ \vdots \\ f_m(y) \end{bmatrix}.$$

### The gradient of a vector-valued function: the Jacobian

[01:27:56] [on screen: notebook page 7] He writes the setting out formally: for $x \in \mathbb{R}^n$, $x$ can be considered as

$$x = \begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} \in \mathbb{R}^n,$$

and the image of $x$ under $f$ is $f(x) \in \mathbb{R}^m$, that is,

$$f(x) = \begin{bmatrix} f_1(x) \\ f_2(x) \\ \vdots \\ f_m(x) \end{bmatrix}.$$

[01:28:56] [on screen: notebook page 8 of 15, "Now, what will be the gradient of f"] For a real-valued function of $x = (x_1, \dots, x_n)$ the gradient was the row

$$\nabla f(x) = \begin{bmatrix} \dfrac{\partial f}{\partial x_1} & \dfrac{\partial f}{\partial x_2} & \cdots & \dfrac{\partial f}{\partial x_n} \end{bmatrix},$$

of size $1 \times n$. The same pattern is used now, but $f$ is a column vector. Take the first entry, $\partial f/\partial x_1$. Since $f$ is the column with entries $f_1, \dots, f_m$, each component is differentiated with respect to $x_1$:

$$\frac{\partial f}{\partial x_1} = \frac{\partial}{\partial x_1}\begin{bmatrix} f_1 \\ f_2 \\ \vdots \\ f_m \end{bmatrix}
= \begin{bmatrix} \dfrac{\partial f_1}{\partial x_1} \\[2mm] \dfrac{\partial f_2}{\partial x_1} \\ \vdots \\ \dfrac{\partial f_m}{\partial x_1} \end{bmatrix}.$$

[01:30:03] [Instructor asks] What is the second entry? He asks the class twice; no answer is recorded, and he gives it: every component is differentiated with respect to $x_2$, giving the column $\partial f_1/\partial x_2, \partial f_2/\partial x_2, \dots, \partial f_m/\partial x_2$. The same is done up to $x_n$.

[01:31:10] Arranging these columns side by side gives a matrix:

$$\nabla f(x) = \frac{df}{dx} = \begin{bmatrix}
\dfrac{\partial f_1}{\partial x_1} & \dfrac{\partial f_1}{\partial x_2} & \cdots & \dfrac{\partial f_1}{\partial x_n} \\[2mm]
\dfrac{\partial f_2}{\partial x_1} & \dfrac{\partial f_2}{\partial x_2} & \cdots & \dfrac{\partial f_2}{\partial x_n} \\
\vdots & \vdots & & \vdots \\
\dfrac{\partial f_m}{\partial x_1} & \dfrac{\partial f_m}{\partial x_2} & \cdots & \dfrac{\partial f_m}{\partial x_n}
\end{bmatrix}_{m \times n}.$$

The first column holds the derivatives with respect to $x_1$, the second those with respect to $x_2$, and the last those with respect to $x_n$.

[01:32:13] It has $m$ rows and $n$ columns. For a real-valued function the gradient was a $1 \times n$ vector; for a vector-valued function it is an $m \times n$ matrix, when the domain is $\mathbb{R}^n$ and the codomain is $\mathbb{R}^m$. This matrix is called the Jacobian: the collection of all the first-order partial derivatives. Each column of it is $\partial f/\partial x_i$.

### Example: the gradient of $f(x) = Ax$

[01:33:20] [on screen: deck Lecture_6.pdf, page 26, "Functions"] The instructor opens an example: $f(x) = Ax$, where $A$ is a rectangular $m \times n$ matrix and $x$ has $n$ components. Multiplying an $m \times n$ matrix by an $n \times 1$ vector gives an $m \times 1$ vector, so $f(x) \in \mathbb{R}^m$. The task is to find the derivative of $f$ with respect to $x$, that is, the gradient of $f$ with respect to $x$.

The slide on screen reads: given $f(x) = Ax$, $f(x) \in \mathbb{R}^M$, $A \in \mathbb{R}^{M \times N}$, $x \in \mathbb{R}^N$. Since $f: \mathbb{R}^N \to \mathbb{R}^M$, it follows that $df/dx \in \mathbb{R}^{M \times N}$. To compute the gradient, find the partial derivatives of $f$ with respect to $x_j$:

$$f_i(x) = \sum_{j=1}^{N} A_{ij} x_j \implies \frac{\partial f_i}{\partial x_j} = A_{ij}, \tag{21}$$

and the gradient, using the Jacobian, is

$$\frac{df}{dx} = \begin{bmatrix} \dfrac{\partial f_1}{\partial x_1} & \cdots & \dfrac{\partial f_1}{\partial x_N} \\ \vdots & & \vdots \\ \dfrac{\partial f_M}{\partial x_1} & \cdots & \dfrac{\partial f_M}{\partial x_N} \end{bmatrix}
= \begin{bmatrix} A_{11} & \cdots & A_{1N} \\ \vdots & & \vdots \\ A_{M1} & \cdots & A_{MN} \end{bmatrix} = A \in \mathbb{R}^{M \times N}. \tag{22}$$

[Note for the writer: the slide writes the sum index as $i = 1$ to $N$; it should be $j = 1$ to $N$, since the sum runs over the entries $x_j$ of $x$ for a fixed row $i$. Written as above.]

[01:34:25] The instructor says he has this example worked out and goes to share it [on screen: a file explorer, the instructor's course folders]. The part ends here; the worked example continues in part 6.

## Part 6 of 7 (01:35:03 to 01:57:17)

This part finishes Lecture 6 and opens Lecture 7. The instructor works the example $f(\mathbf{x}) = A\mathbf{x}$ and shows that its gradient with respect to $\mathbf{x}$ is the matrix $A$ itself, first starting from a page of a separate PDF (Gradient of Matrices.pdf) and then on a fresh notebook page. He then goes through the deck example of a composite function $h(t) = (f \circ g)(t)$ with $f(\mathbf{x}) = \exp(x_1 x_2^2)$, writing out the chain rule but leaving the final evaluation to the class. That ends Lecture 6. He opens the Lecture 7 deck (back propagation and automatic differentiation), introduces the list of useful identities for computing gradients, and proves the first two, $\frac{\partial}{\partial \mathbf{x}}(\mathbf{x}^T\mathbf{a}) = \mathbf{a}^T$ and $\frac{\partial}{\partial \mathbf{x}}(\mathbf{a}^T\mathbf{x}) = \mathbf{a}^T$. He starts the proof of the third, $\frac{\partial}{\partial X}(\mathbf{a}^T X \mathbf{b}) = \mathbf{a}\mathbf{b}^T$, and the part ends partway through it. One logistics exchange about an extra class at 1:30 is kept in a line.

Windows on screen: the PDF Gradient of Matrices.pdf (page 2 of 4), the deck Lecture_6.pdf (page counter 26 and 27 of 29), the instructor's notebook PDF MFML_NSP1_26_Oct_SEM1_Session_6_N... (pages 8, 9 and 10 of 15), and the deck Lecture_7.pdf (pages 3 and 4 of 26).

### Worked example: the gradient of $f(\mathbf{x}) = A\mathbf{x}$

[01:35:03] [on screen: Gradient of Matrices.pdf, page 2 of 4, a handwritten worked example headed "Let $f = A\bar{x}$ where $A \in \mathbb{R}^{m\times n}$ and $\bar{x} \in \mathbb{R}^n$, then find $\frac{df}{dA}$"] The instructor introduces the example: $A$ is an $m \times n$ matrix, $\mathbf{x}$ has $n$ components, $f = A\mathbf{x}$, and the task is to find the gradient of $f$. He writes $A$ with $m$ rows and $n$ columns,

$$A = \begin{bmatrix} A_{11} & A_{12} & \cdots & A_{1n} \\ A_{21} & A_{22} & \cdots & A_{2n} \\ \vdots & & & \vdots \\ A_{m1} & A_{m2} & \cdots & A_{mn} \end{bmatrix}, \qquad \bar{x} = \begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix}.$$

Multiplying row into column gives

$$f = A\bar{x} = \begin{bmatrix} A_{11}x_1 + A_{12}x_2 + \cdots + A_{1n}x_n \\ A_{21}x_1 + A_{22}x_2 + \cdots + A_{2n}x_n \\ \vdots \\ A_{m1}x_1 + A_{m2}x_2 + \cdots + A_{mn}x_n \end{bmatrix}.$$

He points out that each row, for all its plus signs, is one single number, so the result has $m$ rows and one column: it is $m \times 1$.

[01:36:04] He names the first row $f_1$, the second $f_2$, and the $m$-th row $f_m$, so $f = (f_1, f_2, \ldots, f_m)^T$ is an $m \times 1$ matrix. A general element is

$$f_i = A_{i1}x_1 + A_{i2}x_2 + \cdots + A_{iq}x_q + \cdots + A_{in}x_n.$$

[on screen: the PDF continues with $\frac{\partial f_i}{\partial A_{iq}} = x_q$ for $q = 1, \ldots, n$] He begins to differentiate $f_i$ with respect to some $x_q$: the derivatives of the terms in $x_1$ and $x_2$ are 0 and the derivative of $x_q$ is 1. [01:36:45] He then stops and corrects himself: the example on that page is for $\frac{\partial f}{\partial A}$ (the derivative with respect to the matrix), and what is wanted now is $\frac{\partial f}{\partial \mathbf{x}}$. He decides to write the example out afresh.

[01:37:48] [on screen: Lecture_6.pdf, page 26 of 29, "Given $f(x) = Ax$, $f(x) \in \mathbb{R}^M$, $A \in \mathbb{R}^{M\times N}$, $x \in \mathbb{R}^N$. Since $f: \mathbb{R}^N \to \mathbb{R}^M$, it follows that $df/dx \in \mathbb{R}^{M\times N}$. To compute the gradient we determine the partial derivatives of $f$ w.r.t. $x_j$", equations (21) and (22), with handwritten notes $\frac{d}{dx}f = \nabla_x f = ?$, $Ax$ is $m \times 1$, and $f_i(x) = A_{i1}x_1 + A_{i2}x_2 + \cdots + A_{in}x_n$] He recalls what $f_i$ is:

$$f_i(\mathbf{x}) = A_{i1}x_1 + A_{i2}x_2 + \cdots + A_{in}x_n = \sum_{j=1}^{N} A_{ij}x_j.$$

Differentiating with respect to $x_j$: the derivative of the $x_1$ term is 0, of the $x_2$ term 0, and somewhere in between is the term $A_{ij}x_j$, whose derivative with respect to $x_j$ is $A_{ij}$, since $x_j$ differentiates to 1. So

$$\frac{\partial f_i}{\partial x_j} = A_{ij}. \tag{21}$$

From the first row ($i = 1$): $j = 1$ gives $A_{11}$, $j = 2$ gives $A_{12}$, then $A_{13}, \ldots, A_{1n}$. So the result is the same matrix $A$ again.

[Note for the writer: the deck's equation (21) writes the sum as $\sum_{i=1}^{N} A_{ij}x_j$; the summation index should be $j$, as $f_i(\mathbf{x}) = \sum_{j=1}^{N} A_{ij}x_j$.]

[01:38:51] [on screen: notebook page 8 of 15] To fix the conclusion he solves the problem on the notebook. He writes $A$ again as the $m \times n$ matrix with rows $A_{11}, A_{12}, \ldots, A_{1n}$; $A_{21}, A_{22}, \ldots, A_{2n}$; down to $A_{m1}, \ldots, A_{mn}$; $\mathbf{x}$ as the column vector $(x_1, x_2, \ldots, x_n)^T$; and $f = A\mathbf{x}$. [01:39:53] Multiplying row into column,

$$f = A\mathbf{x} = \begin{bmatrix} A_{11} & A_{12} & \cdots & A_{1n} \\ A_{21} & A_{22} & \cdots & A_{2n} \\ \vdots & & & \vdots \\ A_{m1} & A_{m2} & \cdots & A_{mn} \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} = \begin{bmatrix} A_{11}x_1 + A_{12}x_2 + \cdots + A_{1n}x_n \\ A_{21}x_1 + A_{22}x_2 + \cdots + A_{2n}x_n \\ \vdots \\ A_{m1}x_1 + A_{m2}x_2 + \cdots + A_{mn}x_n \end{bmatrix} = \begin{bmatrix} f_1 \\ f_2 \\ \vdots \\ f_m \end{bmatrix}_{m\times 1}.$$

[01:40:24] Now $\frac{df}{d\mathbf{x}} = \frac{d}{d\mathbf{x}}(A\mathbf{x})$ is wanted. Here $\mathbf{x}$ has $n$ components $x_1, \ldots, x_n$, and $f$ is the column $(f_1, \ldots, f_m)^T$. Differentiating $f_1$ with respect to $x_1$, then $x_2$, and so on gives the first row; $f_2$ gives the second row $\frac{\partial f_2}{\partial x_1}, \frac{\partial f_2}{\partial x_2}, \ldots, \frac{\partial f_2}{\partial x_n}$; [01:41:28] and the last row is $\frac{\partial f_m}{\partial x_1}, \ldots, \frac{\partial f_m}{\partial x_n}$:

$$\frac{df}{d\mathbf{x}} = \begin{bmatrix} \frac{\partial f_1}{\partial x_1} & \frac{\partial f_1}{\partial x_2} & \cdots & \frac{\partial f_1}{\partial x_n} \\ \frac{\partial f_2}{\partial x_1} & \frac{\partial f_2}{\partial x_2} & \cdots & \frac{\partial f_2}{\partial x_n} \\ \vdots & & & \vdots \\ \frac{\partial f_m}{\partial x_1} & \frac{\partial f_m}{\partial x_2} & \cdots & \frac{\partial f_m}{\partial x_n} \end{bmatrix}_{m\times n}.$$

[on screen: notebook page 9 of 15] He takes the general element $\frac{\partial f_i}{\partial x_j}$, in the $i$-th row and $j$-th column, and asks what $f_i$ is. [01:42:33] $f_1$ is the first row $A_{11}x_1 + A_{12}x_2 + \cdots$, $f_2$ the second row $A_{21}x_1 + A_{22}x_2 + \cdots$, and the $i$-th row is

$$\frac{\partial f_i}{\partial x_j} = \frac{\partial}{\partial x_j}\left(A_{i1}x_1 + A_{i2}x_2 + \cdots + A_{ij}x_j + \cdots + A_{in}x_n\right) = A_{ij},$$

because the derivatives of all the other terms are 0 and the derivative of $x_j$ is 1. The rule to remember: the suffixes are $i$ and $j$, and the answer is $A_{ij}$. For suffixes 1 and 1:

[Instructor asks] What is $\frac{\partial f_1}{\partial x_1}$?

[01:43:25] [Class] $A_{11}$.

[01:43:26] Then suffixes 1 and 2 give $A_{12}$, up to $A_{1n}$, and so on for every row. So

$$\frac{d}{d\mathbf{x}}(A\mathbf{x}) = \begin{bmatrix} A_{11} & A_{12} & \cdots & A_{1n} \\ A_{21} & A_{22} & \cdots & A_{2n} \\ \vdots & & & \vdots \\ A_{m1} & A_{m2} & \cdots & A_{mn} \end{bmatrix} = A \in \mathbb{R}^{m\times n}, \tag{22}$$

the same matrix $A$. He asks the class to keep this example in mind; it is the gradient of a vector-valued function.

### Example: gradient of a composite function $h(t) = (f \circ g)(t)$

[01:43:26] [on screen: Lecture_6.pdf, page 27 of 29 (slide numbered 26/28): "Consider the function $h: \mathbb{R} \to \mathbb{R}$, $h(t) = (f\circ g)(t)$ with $f(x) = \exp(x_1 x_2^2)$,

$$x = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = g(t) = \begin{bmatrix} t\cos t \\ t\sin t \end{bmatrix} \tag{23}$$

and compute the gradient of $h$ w.r.t. $t$. Since $f: \mathbb{R}^2 \to \mathbb{R}$ and $g: \mathbb{R} \to \mathbb{R}^2$ we note that

$$\frac{\partial f}{\partial x} \in \mathbb{R}^{1\times 2} \quad\text{and}\quad \frac{\partial g}{\partial t} \in \mathbb{R}^{2\times 1}" \tag{24}$$]

The instructor says this is the same idea seen just before: a composition $f \circ g$ of $t$, with $f(\mathbf{x}) = e^{x_1 x_2^2}$, a very simple example. $\mathbf{x}$ has two components, and both are functions of $t$. [01:44:28] The task is to find $\frac{dh}{dt}$. He describes $h$ as a function of $g$ and $f$; $f$ is a function of $x_1, x_2$, and $x_1, x_2$ are functions of $t$, so $g$ is also a function of $t$ (it could equally be written as a function of $x_1, x_2$). [on screen: he draws a dependency tree, $h$ branching to $f$ and $g$, these branching to $x_1$ and $x_2$, and these to $t$]

[01:46:39] [on screen: the chain rule written in red under equation (24)] To find $\frac{dh}{dt}$ he follows every path from $h$ down to $t$: $h$ to $f$, $f$ to $x_1$, $x_1$ to $t$; then $f$ to $x_2$, $x_2$ to $t$; and similarly through $g$:

$$\frac{dh}{dt} = \frac{\partial h}{\partial f}\frac{\partial f}{\partial x_1}\frac{\partial x_1}{\partial t} + \frac{\partial h}{\partial f}\frac{\partial f}{\partial x_2}\frac{\partial x_2}{\partial t} + \frac{\partial h}{\partial g}\frac{\partial g}{\partial x_1}\frac{\partial x_1}{\partial t} + \frac{\partial h}{\partial g}\frac{\partial g}{\partial x_2}\frac{\partial x_2}{\partial t}.$$

[01:47:42] He tells the class to evaluate these partial derivatives and substitute them to get the final answer. He does not work the final answer on screen.

[Note for the writer: the tree with $h$ depending on both $f$ and $g$ is muddled. Here $h(t) = f(g(t))$: $g$ supplies $x_1 = t\cos t$ and $x_2 = t\sin t$, and $f$ is applied to them, so there is one chain $t \to (x_1, x_2) \to f$ and no separate $\frac{\partial h}{\partial g}$ terms. The chain rule is

$$\frac{dh}{dt} = \frac{\partial f}{\partial \mathbf{x}}\frac{\partial \mathbf{x}}{\partial t} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt} + \frac{\partial f}{\partial x_2}\frac{dx_2}{dt},$$

a $1\times 2$ row times a $2 \times 1$ column, as equation (24) indicates. With $\frac{\partial f}{\partial x_1} = x_2^2 e^{x_1x_2^2}$, $\frac{\partial f}{\partial x_2} = 2x_1x_2 e^{x_1x_2^2}$, $\frac{dx_1}{dt} = \cos t - t\sin t$ and $\frac{dx_2}{dt} = \sin t + t\cos t$:

$$\frac{dh}{dt} = e^{x_1x_2^2}\left[x_2^2(\cos t - t\sin t) + 2x_1x_2(\sin t + t\cos t)\right], \quad x_1 = t\cos t,\ x_2 = t\sin t.$$]

### End of Lecture 6 and the plan for Lecture 7

[01:47:42] This completes Lecture 6. [on screen: Lecture_7.pdf, page 3 of 26: "In last lecture, we discussed about differentiation of univariate functions, partial differentiation, gradients and gradients of vector valued functions. Now, we will discuss back propagation and automatic differentiation."] Lecture 7 builds only on these things: partial derivatives, second-order derivatives and so on. It will discuss back propagation and automatic differentiation, both based on partial derivatives.

[01:48:43] He recalls saying at the start of Lecture 6 that partial derivatives and gradients lead to gradient descent. Before gradient descent, the course will show where partial derivatives are used: in back propagation and forward propagation in a neural network, and in automatic differentiation. Before that comes one more important point: some useful identities for derivatives.

### Useful identities for computing gradients

[01:48:43] [on screen: Lecture_7.pdf, page 4 of 26, "Useful identities for computing gradients":

- $\frac{\partial \mathbf{x}^T\mathbf{a}}{\partial \mathbf{x}} = \mathbf{a}^T$
- $\frac{\partial \mathbf{a}^T\mathbf{x}}{\partial \mathbf{x}} = \mathbf{a}^T$
- $\frac{\partial \mathbf{a}^T X \mathbf{b}}{\partial X} = \mathbf{a}\mathbf{b}^T$
- $\frac{\partial \mathbf{x}^T B \mathbf{x}}{\partial \mathbf{x}} = \mathbf{x}^T(B + B^T)$
- $\frac{\partial}{\partial \mathbf{s}}(\mathbf{x} - A\mathbf{s})^T W (\mathbf{x} - A\mathbf{s}) = -2(\mathbf{x} - A\mathbf{s})^T W A$ for symmetric $W$.]

He takes the first: $\mathbf{x}$ and $\mathbf{a}$ are both vectors with $n$ components, each $n \times 1$ [on screen: handwritten "$x, a$: $n\times 1$, $n \times 1$; $x^T a =$"]. Then $\mathbf{x}^T$ is $1 \times n$ and $\mathbf{a}$ is $n \times 1$, so the multiplication is compatible, [01:49:49] and the result is a real number. The derivative of this real number with respect to $\mathbf{x}$ is $\mathbf{a}^T$: in $\mathbf{x}^T\mathbf{a}$ it is $\mathbf{x}$ that carries the transpose, but the derivative comes out as $\mathbf{a}^T$. These identities will be used in neural networks, in back propagation and automatic differentiation, where the class will see them at work. They are called derivative identities, and he proceeds to prove them.

### Logistics: an extra class at 1:30

[01:50:46] [Instructor asks] Can the class attend an extra class today at 1:30? [Class] A student says there are assignment submissions due. The instructor explains that the scheduling office would not create a class on the same day when he asked last week, and that he requested a slot on Saturday without success. The student says nothing else is scheduled at 1:30, only the assignment submissions. (Logistics: a possible extra class today at 1:30 pm; assignment submissions are due the same day.)

### Proof: $\frac{d}{d\mathbf{x}}(\mathbf{x}^T\mathbf{a}) = \mathbf{a}^T$

[01:51:49] [on screen: notebook page 9 of 15, in green] Let $\mathbf{x}$ be an $n$-component column vector (he writes it as $\bar{x}$ to mark it as a column vector), and $\mathbf{a}$ also a column vector with $n$ components. Then

$$\mathbf{x}^T\mathbf{a} = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix} \begin{bmatrix} a_1 \\ a_2 \\ \vdots \\ a_n \end{bmatrix} = x_1a_1 + x_2a_2 + \cdots + x_na_n,$$

a single number. [01:52:51] So

$$\frac{d}{d\mathbf{x}}(\mathbf{x}^T\mathbf{a}) = \frac{d}{d\mathbf{x}}(x_1a_1 + x_2a_2 + \cdots + x_na_n) = \frac{d}{d(x_1, x_2, \ldots, x_n)}(x_1a_1 + x_2a_2 + \cdots + x_na_n).$$

Since $\mathbf{x}$ has components $x_1, \ldots, x_n$ and the expression is a single quantity, the gradient is found by differentiating the whole expression with respect to each component in turn. With respect to $x_1$ the result is $a_1$, because $x_2, x_3, \ldots, x_n$ are constants then. With respect to $x_2$ it is its coefficient $a_2$, and so on to $a_n$:

$$\frac{d}{d\mathbf{x}}(\mathbf{x}^T\mathbf{a}) = \begin{bmatrix} a_1 & a_2 & a_3 & \cdots & a_n \end{bmatrix}.$$

This follows from the definition of the gradient. [01:53:54] Since $\mathbf{a}$ is a column vector, this row vector is $\mathbf{a}^T$:

$$\frac{d}{d\mathbf{x}}(\mathbf{x}^T\mathbf{a}) = \mathbf{a}^T.$$

The point to keep in mind: when they are column vectors, $\mathbf{x}$ carries the transpose in the expression, but in the derivative it is $\mathbf{a}$ that gets the transpose.

### The second identity: $\frac{d}{d\mathbf{x}}(\mathbf{a}^T\mathbf{x}) = \mathbf{a}^T$

[01:53:54] The next one, $\mathbf{a}^T\mathbf{x}$, also gives $\mathbf{a}^T$. He compares it with the one-variable case: $\frac{d}{dx}(2x) = 2$, because $x$ differentiates to 1 and the 2 stays. In the same way, differentiating $\mathbf{a}^T\mathbf{x}$ with respect to $\mathbf{x}$ leaves $\mathbf{a}^T$. Alternatively, the same steps as in the previous proof give the row vector $(a_1, a_2, \ldots, a_n)$, which is $\mathbf{a}^T$.

[Note for the writer: $\mathbf{a}^T\mathbf{x} = a_1x_1 + \cdots + a_nx_n$ is the same number as $\mathbf{x}^T\mathbf{a}$, so the two identities have the same derivative.]

### Proof begun: $\frac{\partial}{\partial X}(\mathbf{a}^T X\mathbf{b}) = \mathbf{a}\mathbf{b}^T$

[01:54:58] He moves to the third identity, $\mathbf{a}^T X\mathbf{b}$ [heard: X transpose XB, A transpose XB], whose derivative with respect to the matrix $X$ is $\mathbf{a}\mathbf{b}^T$. He says it is very simple. [on screen: notebook page 10 of 15, in red, headed $\frac{\partial}{\partial x}(a^T x b) = ab^T$] Let

$$\mathbf{a} = (a_1, a_2, \ldots, a_m)^T, \qquad X = \begin{bmatrix} x_{11} & x_{12} & \cdots & x_{1n} \\ x_{21} & x_{22} & \cdots & x_{2n} \\ \vdots & & & \vdots \\ x_{m1} & x_{m2} & \cdots & x_{mn} \end{bmatrix}_{m\times n}, \qquad \mathbf{b} = (b_1, \ldots, b_n)^T,$$

so $\mathbf{a}$ has $m$ components and $\mathbf{b}$ has $n$.

[01:56:15] In $\mathbf{a}^T X\mathbf{b}$ he takes $X\mathbf{b}$ first and then multiplies by $\mathbf{a}^T$. This is the dot product of $\mathbf{a}$ with the vector $X\mathbf{b}$:

$$\mathbf{a}^T X\mathbf{b} = \mathbf{a}^T(X\mathbf{b}) = \sum_{i=1}^{m} a_i\,(X\mathbf{b})_i,$$

where $(X\mathbf{b})_i$ is the $i$-th component of $X\mathbf{b}$. Multiplying $X$ by $\mathbf{b}$,

$$(X\mathbf{b})_i = \sum_{j=1}^{n} x_{ij}b_j.$$

[01:57:17] So

$$\mathbf{a}^T X\mathbf{b} = \sum_{i=1}^{m} a_i (X\mathbf{b})_i = \sum_{i=1}^{m} a_i \sum_{j=1}^{n} x_{ij}b_j,$$

with one summation inside another. The part ends here, mid-proof: the next part continues with the double sum and differentiates with respect to an element $x_{kl}$.

## Part 7 of 7 (01:57:59 to 02:05:38)

This part finishes the proof that the derivative of $a^T X b$ with respect to the matrix $X$ is $a b^T$, worked on the instructor's notebook (window MFML_NSP1_26_Oct_SEM1_Session_6_N..., pages 10 and 11 of 15). The instructor then shows where the class has reached in the deck Lecture_7.pdf (the list of gradient identities on page 4, and the backpropagation slides from page 7), says how much of lecture 7 is done, and closes with logistics: the next class, the notes being sent, and the mid-semester exam scope.

### Derivative of $a^T X b$ with respect to a matrix $X$ (continued)

[01:57:59] [on screen: notebook page 10 of 15] Recap of the set-up from the previous part: $a$ is a column vector with $m$ components $a_1, \dots, a_m$, $X$ is an $m \times n$ matrix with entries $x_{ij}$, and $b$ is a column vector with $n$ components $b_1, \dots, b_n$. The notebook shows the expansion built so far:

$$
a^T X b = a^T (Xb) = \sum_{i=1}^{m} a_i (Xb)_i, \qquad (Xb)_i = \sum_{j=1}^{n} x_{ij} b_j,
$$

so

$$
a^T X b = \sum_{i=1}^{m} a_i \sum_{j=1}^{n} x_{ij} b_j = \sum_{i} \sum_{j} a_i \, x_{ij} \, b_j .
$$

The instructor now differentiates this double sum with respect to one general entry $x_{kl}$ of $X$ (circled on the notebook):

$$
\frac{\partial\, a^T X b}{\partial x_{kl}} = \frac{\partial}{\partial x_{kl}} \sum_{i} \sum_{j} a_i \, x_{ij} \, b_j .
$$

[01:59:00] He explains why only one term survives. Every $x_{ij}$ other than $x_{kl}$ is treated as a constant, so its term differentiates to 0. Only the term with $i = k$ and $j = l$ remains; the derivative of $x_{kl}$ with respect to itself is 1, and its coefficient is $a_k b_l$. So

$$
\frac{\partial\, a^T X b}{\partial x_{kl}} = a_k b_l .
$$

[Note for the writer: the captions say "BM" in places for $b_l$ [heard: AKBM, ABM]; the notebook writes $a_k b_l$, and that is correct.]

[01:59:00] [on screen: notebook page 10 of 15] He then writes the full derivative with respect to the matrix $X$. Since $X$ is the whole $m \times n$ matrix

$$
X = \begin{bmatrix} x_{11} & x_{12} & \cdots & x_{1n} \\ \vdots & & & \vdots \\ x_{m1} & x_{m2} & \cdots & x_{mn} \end{bmatrix},
$$

the derivative of the scalar $a^T X b$ with respect to $X$ is the $m \times n$ matrix of its partial derivatives with respect to each entry, laid out in the same positions:

[02:00:08] 

$$
\frac{\partial\, a^T X b}{\partial X} =
\begin{bmatrix}
\dfrac{\partial\, a^T X b}{\partial x_{11}} & \dfrac{\partial\, a^T X b}{\partial x_{12}} & \cdots & \dfrac{\partial\, a^T X b}{\partial x_{1n}} \\[2ex]
\dfrac{\partial\, a^T X b}{\partial x_{21}} & \dfrac{\partial\, a^T X b}{\partial x_{22}} & \cdots & \dfrac{\partial\, a^T X b}{\partial x_{2n}} \\
\vdots & & & \vdots \\
\dfrac{\partial\, a^T X b}{\partial x_{m1}} & \dfrac{\partial\, a^T X b}{\partial x_{m2}} & \cdots & \dfrac{\partial\, a^T X b}{\partial x_{mn}}
\end{bmatrix}.
$$

[02:01:36] Using the result for a general entry, the derivative with respect to $x_{kl}$ is $a_k b_l$. So the entry for $x_{11}$ is $a_1 b_1$, for $x_{12}$ it is $a_1 b_2$, and so on up to $a_1 b_n$; the second row is $a_2 b_1, a_2 b_2, \dots, a_2 b_n$; the last row is $a_m b_1, a_m b_2, \dots, a_m b_n$:

$$
\frac{\partial\, a^T X b}{\partial X} =
\begin{bmatrix}
a_1 b_1 & a_1 b_2 & \cdots & a_1 b_n \\
a_2 b_1 & a_2 b_2 & \cdots & a_2 b_n \\
\vdots & & & \vdots \\
a_m b_1 & a_m b_2 & \cdots & a_m b_n
\end{bmatrix}.
$$

[02:02:38] [on screen: notebook page 11 of 15] The instructor first calls this $a^T b$, then corrects himself: it is $a b^T$ (the notebook shows a crossed-out first attempt, then $a b^T$). He explains why. $a$ is a column vector with $m$ components, and $b^T$ is a row vector with $n$ components, so $a b^T$ is an $m \times n$ matrix (an outer product):

$$
a b^T = \begin{bmatrix} a_1 \\ a_2 \\ \vdots \\ a_m \end{bmatrix} \begin{bmatrix} b_1 & b_2 & \cdots & b_n \end{bmatrix}.
$$

Multiplying the first row of $a$ into each column of $b^T$ gives $a_1 b_1, a_1 b_2, \dots, a_1 b_n$, which is the first row above; the second row of $a$ gives $a_2 b_1, a_2 b_2, \dots, a_2 b_n$; and so on to the last row. So the whole matrix is exactly $a b^T$, which is what was to be proved:

$$
\frac{\partial\, a^T X b}{\partial X} = a b^T .
$$

[Note for the writer: the working checks out. $a^T X b$ is a scalar, $X$ is $m \times n$, and the derivative laid out in the shape of $X$ is $m \times n$, matching $a b^T$ ($m \times 1$ times $1 \times n$).]

### Where the class has reached in lecture 7

[02:03:39] [on screen: deck Lecture_7.pdf, page 4 of 26] The deck page lists the gradient identities being proved:

- $\dfrac{\partial\, x^T a}{\partial x} = a^T$
- $\dfrac{\partial\, a^T x}{\partial x} = a^T$
- $\dfrac{\partial\, a^T X b}{\partial X} = a b^T$
- $\dfrac{\partial\, x^T B x}{\partial x} = x^T (B + B^T)$
- $\dfrac{\partial}{\partial s} (x - As)^T W (x - As) = -2 (x - As)^T W A$ for symmetric $W$.

The first three carry the instructor's ticks and handwritten working from the earlier parts (including $\frac{\partial}{\partial x} 2x = 2 \cdot 1 = 2$ as the scalar analogy). The last two are not proved in this recording. [Note for the writer: the transcript does not say whether the last two identities will be proved in class or left to the students.]

[02:04:04] [Q] A student asks whether the class has covered half of lecture 7 or a quarter.

[A] [on screen: deck Lecture_7.pdf, page 7 of 26, "Backpropagation and Automatic Differentiation", a multi-layer network diagram $x \to f_1 \to \cdots \to f_{K-1} \to f_K \to L$ with parameters $A_0, b_0$ up to $A_{K-1}, b_{K-1}$, and $f_i(x_{i-1}) = \sigma(A_{i-1} x_{i-1} + b_{i-1})$, where $x_{i-1}$ is the output of layer $i-1$ and $\sigma$ is an activation function] The instructor says about a third of lecture 7 is done, more than a quarter. From this slide onwards the rest of the deck is a single topic spread over many slides, the computation graph [heard: computational table] for backpropagation, and he expects it to take 25 to 30 minutes.

[02:04:38] A student remarks that the class is going at a good speed, and suggests that for the remaining half lecture an extra half hour may be needed some time. The instructor agrees.

### Logistics

- [02:03:39] The instructor is travelling by car from one state to another at the time of the next class, so that class will not be held; students should not join it.
- [02:04:53] He will send the notebook pages written in today's class (the files) when he reaches home.
- [02:05:08] [Instructor asks] When is the mid-semester exam? [Class] A student says it starts on 26 December, the fourth Saturday and Sunday.
- [02:05:29] The mid-semester exam covers lectures 1 to 8. The instructor says there is enough time and nothing to worry about: lecture 8 will be covered before then.

The recording ends here, at 02:05:38, at the close of the class.
