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
