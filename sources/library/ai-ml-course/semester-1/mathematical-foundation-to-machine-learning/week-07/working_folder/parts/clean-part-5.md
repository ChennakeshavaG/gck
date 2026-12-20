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
