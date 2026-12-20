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
