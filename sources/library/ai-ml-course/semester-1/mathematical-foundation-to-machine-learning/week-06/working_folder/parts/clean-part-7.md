## Part 7 of 7 (01:55:33 to 02:09:01)

This part is the start of lecture 6, on differentiation. The instructor restates the definition of the derivative as a limit, uses it to prove that the derivative of $x^n$ is $n x^{n-1}$ (with the factorisation of $a^n - b^n$ worked out with the class), applies the rule to $x^5$, $x^{-2}$ and $\sqrt{x}$, and then shows a one-page sheet of standard differentiation and integration formulas. He closes with logistics: an extra class next Saturday, and the files he shares on Teams. The screen shows the notebook file MFML_NSP1_26_Oct_SEM1_Session_6_Notes (headed "Lecture 06, 6/12/26"), pages 1 and 2 of 15, then the PDF "differentiation formulas.pdf", then the Session 5 notes and the Teams chat as files are shared.

### The derivative as a limit

[01:55:33] [on screen: Session 6 notes, page 1, headed "Lecture 06, 6/12/26"; the instructor writes $\frac{df}{dx}$] The instructor recalls how the derivative is defined. The derivative of $f$ with respect to $x$ is written $\frac{df}{dx}$ or $\frac{d}{dx} f$, and it is defined as

$$\frac{d}{dx} f = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}.$$

As he explained before (end of part 6), there is a point at $x$ and a point at $x + h$ on the graph, and the slope between them is approximated by the straight line through the two points (the chord) [heard: Bayes strike line]. As $h$ approaches 0, the point B at $x + h$ moves towards the point A at $x$, and the chord becomes the tangent. So this limit is the formula used to find the derivative of a function; geometrically it is the slope of the tangent.

### Worked example: the derivative of $x^n$ from the definition

[01:56:35] [on screen: Session 6 notes, page 1: "To find $\frac{d}{dx}(x^n)$, $n \in \mathbb{N}$"] The task is to find $\frac{d}{dx} x^n$ where $n$ is a natural number. Here $f(x) = x^n$, so $f(x+h) = (x+h)^n$. Putting this into the definition:

$$\frac{d}{dx} f = \lim_{h \to 0} \frac{(x+h)^n - x^n}{h}.$$

[01:57:43] To simplify the numerator, the instructor asks how to factor $a^n - b^n$. He builds the pattern from small powers:

$$a^2 - b^2 = (a - b)(a + b),$$
$$a^3 - b^3 = (a - b)(a^2 + ab + b^2),$$
$$a^4 - b^4 = (a - b)(a^3 + a^2 b + a b^2 + b^3).$$

Multiplying out the two brackets gives back the left side in each case.

[Instructor asks] Looking at these, can the class write $a^5 - b^5$?

[01:58:55] [Class] A student starts: $a - b$ times $a^4 + a^3 b + \dots$, and offers $b^3 a^2$ as a later term; the instructor corrects it to $a b^3$. The student then states the rule: the power of $a$ goes down by one each term and the power of $b$ goes up by one. The instructor confirms:

$$a^5 - b^5 = (a - b)(a^4 + a^3 b + a^2 b^2 + a b^3 + b^4).$$

[01:59:24] In the second bracket the powers of $a$ run 4, 3, 2, 1, 0 and the powers of $b$ run 0, 1, 2, 3, 4. For power 5 the bracket starts at power 4, one less than the power. [Note for the writer: the general form is $a^n - b^n = (a - b)(a^{n-1} + a^{n-2} b + a^{n-3} b^2 + \dots + b^{n-1})$, with $n$ terms in the second bracket.]

With $a = x + h$ and $b = x$, the limit becomes

$$\lim_{h \to 0} \frac{\big((x+h) - x\big)\big((x+h)^{n-1} + (x+h)^{n-2} x + (x+h)^{n-3} x^2 + \dots + x^{n-1}\big)}{h}.$$

In the first bracket $x$ and $-x$ cancel, leaving $h$, and that $h$ cancels the $h$ in the denominator:

[02:00:26] [on screen: Session 6 notes, page 1, bottom]

$$= \lim_{h \to 0} \Big[(x+h)^{n-1} + (x+h)^{n-2} x + (x+h)^{n-3} x^2 + \dots + x^{n-1}\Big].$$

[02:00:50] Now there is no danger of a $\frac{0}{0}$ form, or of anything divided by 0: there is no $h$ left in the denominator. So $h = 0$ can be put in directly without difficulty:

$$= x^{n-1} + x^{n-2} \cdot x + x^{n-3} \cdot x^2 + \dots + x^{n-1}.$$

When the bases are equal the powers are added, so every term is $x^{n-1}$:

$$= x^{n-1} + x^{n-1} + x^{n-1} + \dots + x^{n-1}.$$

[02:01:52] [on screen: Session 6 notes, page 2] How many such terms are there? In $a^2 - b^2$ the second bracket has two terms, in $a^3 - b^3$ three, in $a^4 - b^4$ four, in $a^5 - b^5$ five. So here the second bracket has $n$ terms, and the same quantity repeated $n$ times gives $n x^{n-1}$. This is the formula from now on (boxed on the page):

$$\frac{d}{dx} x^n = n \, x^{n-1}.$$

### Other derivatives and the power rule in use

[02:01:52] [Instructor asks] What is $\frac{d}{dx} \sin x$? He asks the class to recall it from memory, without going to ChatGPT.

[02:03:02] [Class] A student answers [unclear: "of silence", likely "cos x"]. The instructor confirms: $\frac{d}{dx} \sin x = \cos x$. This too can be proved from the same limit definition. [on screen: Session 6 notes, page 2: $\frac{d}{dx} \sin x = \cos x$]

[02:03:04] [Instructor asks] Using $\frac{d}{dx} x^n = n x^{n-1}$, what is $\frac{d}{dx} x^5$?

[02:03:33] [Class] A student answers $5 x^4$. The instructor confirms:

$$\frac{d}{dx} x^5 = 5 x^4.$$

[02:03:43] [Instructor asks] What is $\frac{d}{dx} x^{-2}$? The instructor works it: wherever there is $n$, replace it by $-2$:

$$\frac{d}{dx} x^{-2} = (-2) x^{-2-1} = (-2) x^{-3} = -\frac{2}{x^3}.$$

Then $\frac{d}{dx} \sqrt{x}$ [heard: root DX]. Since $\sqrt{x} = x^{1/2}$, take $n = \frac{1}{2}$:

$$\frac{d}{dx} \sqrt{x} = \frac{d}{dx}\big(x^{1/2}\big) = \frac{1}{2} x^{\frac{1}{2} - 1} = \frac{1}{2} x^{-1/2} = \frac{1}{2} \cdot \frac{1}{x^{1/2}} = \frac{1}{2\sqrt{x}}.$$

The minus sign in the power is what puts $x^{1/2}$ in the denominator. [Note for the writer: the proof above covers natural numbers $n$ only; here the instructor applies the same rule to $n = -2$ and $n = \frac{1}{2}$ without proving it for those cases. The results are correct.]

### The sheet of differentiation and integration formulas

[02:04:54] [on screen: "differentiation formulas.pdf", page 1 of 1, two columns headed Differentiation Formulas and Integration Formulas] The instructor shows a sheet of standard formulas. Any standard BTech-level higher engineering mathematics textbook gives these on its first page, with the matching integrals. The differentiation column reads:

1. $\frac{d}{dx} k = 0$ (the derivative of a constant is 0).
2. $\frac{d}{dx}[f(x) \pm g(x)] = f'(x) \pm g'(x)$ (functions in addition).
3. $\frac{d}{dx}[k \cdot f(x)] = k \cdot f'(x)$.
4. $\frac{d}{dx}[f(x) g(x)] = f(x) g'(x) + g(x) f'(x)$ (functions in multiplication: the product rule).
5. $\frac{d}{dx}\left(\frac{f(x)}{g(x)}\right) = \frac{g(x) f'(x) - f(x) g'(x)}{[g(x)]^2}$.
6. $\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)$.
7. $\frac{d}{dx} x^n = n x^{n-1}$.
8. $\frac{d}{dx} \sin x = \cos x$.

The integration column visible on screen reads: $\int dx = x + C$; $\int x^n \, dx = \frac{x^{n+1}}{n+1} + C$; $\int \frac{dx}{x} = \ln|x| + C$; $\int e^x \, dx = e^x + C$; $\int a^x \, dx = \frac{1}{\ln a} a^x + C$; $\int \ln x \, dx = x \ln x - x + C$; $\int \sin x \, dx = -\cos x + C$. The rest of the sheet is below the visible area.

These rules will be discussed in the next class, with problems solved. After them, the Taylor series and the Taylor polynomial will be discussed in the next class.

### Logistics

[02:05:55] Logistics: an extra class will be held next Saturday. Classes cannot be held on weekdays because the students are working professionals and may complain, and no extra class is held on Sunday, the day of the regular class.

[Q] [02:06:40] A student asks whether the extra class is next Saturday.
[A] The instructor confirms: the coming Saturday.

[Q] [02:06:47] A student asks whether the material shown in class (not the formula sheet, but what the instructor has shown) will be available to them on Teams.
[A] Yes, the instructor will share it on Teams.

[02:07:16] Logistics: [on screen: the Session 5 notes, page 7 of 15, then a file picker and the Teams chat] The instructor shares on Teams the notebook pages for lecture 4 and lecture 5 (with the spectral norm problem and the rank problem), the matrix approximation figure, the spectral norm file and the differentiation formula sheet. He does not share the lecture 6 deck yet. [Note for the writer: the files selected in the picker are MFML_NSP1_26_Oct_SEM1_Session_4_Notes and Session_5_Notes; the chat then lists Lecture_5_Matrix Approximation and Lecture_5_Spectral Norm.]

[02:09:01] The class ends at about 10:30, since the students have another class. This is the end of the recording.
