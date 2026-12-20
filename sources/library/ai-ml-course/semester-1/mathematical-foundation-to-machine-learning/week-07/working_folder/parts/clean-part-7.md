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
