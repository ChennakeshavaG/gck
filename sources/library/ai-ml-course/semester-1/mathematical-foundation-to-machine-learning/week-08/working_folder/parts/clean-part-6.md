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
