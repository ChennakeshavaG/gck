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
