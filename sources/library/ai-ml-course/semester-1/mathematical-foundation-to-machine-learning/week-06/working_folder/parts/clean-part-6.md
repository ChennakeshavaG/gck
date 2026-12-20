## Part 6 of 7 (01:33:15 to 01:54:26)

This part finishes lecture 5. The instructor uses a picture of a photograph reconstructed at ranks 1 to 5 to show why matrix approximation saves memory, then splits the 2 by 3 example matrix from part 5 into a sum of two rank-one matrices, states the general rank-k approximation, compares the singular value decomposition (SVD) with the eigenvalue decomposition (EVD), and works one example of the spectral norm. He then previews the rest of the course (differentiation, gradients, gradient descent and its variants, duality and Lagrange multipliers, and the aim of the course, support vector machines) and opens lecture 6 on differentiation with the definition of the derivative as the slope of a tangent. Screens used: the one-page figure file Lecture_5_Matrix_Aproxmation_Fig.pdf, the handwritten notes Lecture_5_Matrix Approximation.pdf (2 pages) and Lecture_5_Spectral Norm.pdf (1 page), the session 5 notes PDF (page 7 of 15), the deck Lecture_5.pdf (pages 23 to 29 of 31), and the deck Lecture_6.pdf (pages 2 to 4 of 29).

### Why approximate a matrix: storing a picture

[01:33:15] [on screen: Lecture_5_Matrix_Aproxmation_Fig.pdf, page 1 of 1, a textbook figure titled "Figure 4.12 Image reconstruction with the SVD": (a) original image A, a black-and-white photograph of a stone monument; (b) to (f) rank-1 to rank-5 approximations $\hat{A}(1)$ to $\hat{A}(5)$, where the rank-k approximation is given by $\hat{A}(k) = \sum_{i=1}^{k} \sigma_i A_i$] The instructor continues the point begun at the end of part 5: a photograph stored in a computer takes a lot of memory, and the aim is to store it so that it takes the least space. A grey-scale picture can be put into matrix form: each pixel gets a number on a grey scale, with 0 as pure black and the top of the scale as pure white. [on screen: he draws a column running from 0 at the top to a number at the bottom that reads like 263 or 264 [unclear: the captions say "zero as the pure black and 264 as the pure white ... 263 up to", and he says the scale counts in powers of two, starting from 0, which is why it ends one below the count]] [Note for the writer: the usual grey scale is 8 bits, $2^8 = 256$ levels, numbered 0 (black) to 255 (white); this is very likely what was meant by "starting with zero, so it ends one less".] With this scale the picture becomes a matrix of pixel values.

[01:34:15] Taking this matrix, he expresses it first as a rank-one matrix: picture (b) is very blurred. Expressed as a rank-two matrix, picture (c) is a little more like the original (he circles the large dark stones), though still blurred. With the rank-5 approximation, picture (f), the objects in the original can be identified, even though some blur remains. Storing the full picture would take more space, so to avoid this one takes a matrix approximation. The rank-5 approximation is the sum of five rank-one matrices; the rank-4 is the sum of four, the rank-3 of three, the rank-2 of two, and the rank-1 is one rank-one matrix.

[01:35:18] This is what is called matrix approximation, and it helps optimise memory space.

### Worked example: a 2 by 3 matrix as a sum of rank-one matrices

[01:35:18] [on screen: briefly the session 5 notes PDF, page 7 of 15, showing $A = U\Sigma V^T$ with a $2\times 2$ matrix $U$, $\Sigma = \begin{bmatrix}\sqrt6&0&0\\0&1&0\end{bmatrix}$ ($2\times 3$) and a $3\times 3$ matrix $V^T$; then Lecture_5_Matrix Approximation.pdf, page 1 of 2, headed "Matrix Approximation"] The instructor returns to the decomposition built in part 5, $A = U\Sigma V^T$, with

$$
A = \begin{bmatrix}1&0&1\\-2&1&0\end{bmatrix}
= \underbrace{\begin{bmatrix}\tfrac{1}{\sqrt5}&\tfrac{2}{\sqrt5}\\[2pt]-\tfrac{2}{\sqrt5}&\tfrac{1}{\sqrt5}\end{bmatrix}}_{U}
\underbrace{\begin{bmatrix}\sqrt6&0&0\\0&1&0\end{bmatrix}}_{\Sigma}
\underbrace{\begin{bmatrix}\tfrac{5}{\sqrt{30}}&0&-\tfrac{1}{\sqrt6}\\[2pt]-\tfrac{2}{\sqrt{30}}&\tfrac{1}{\sqrt5}&-\tfrac{2}{\sqrt6}\\[2pt]\tfrac{1}{\sqrt{30}}&\tfrac{2}{\sqrt5}&\tfrac{1}{\sqrt6}\end{bmatrix}^{T}}_{V^T}.
$$

He takes the first column of $U$, the first singular value $\sqrt6$, and the first column of $V$, which becomes a row because of the transpose. Then he adds the second column of $U$, the second singular value 1, and the second column of $V$ as a row:

$$
A = \sqrt6\begin{bmatrix}\tfrac{1}{\sqrt5}\\[2pt]-\tfrac{2}{\sqrt5}\end{bmatrix}\begin{bmatrix}\tfrac{5}{\sqrt{30}}&-\tfrac{2}{\sqrt{30}}&\tfrac{1}{\sqrt{30}}\end{bmatrix}
+ 1\cdot\begin{bmatrix}\tfrac{2}{\sqrt5}\\[2pt]\tfrac{1}{\sqrt5}\end{bmatrix}\begin{bmatrix}0&\tfrac{1}{\sqrt5}&\tfrac{2}{\sqrt5}\end{bmatrix}.
$$

[01:36:20] He says this is simple matrix multiplication. Multiplying the full product row by column, the third singular value position is zero, so anything multiplied by the zero entries of $\Sigma$ vanishes, and only the first column of $U$ with the first row of $V^T$ (scaled by $\sqrt6$) and the second column of $U$ with the second row of $V^T$ (scaled by 1) survive. One can multiply out the full product, or simply take it in this column-times-row way.

[01:37:23] Taking the factors $\tfrac{1}{\sqrt5}$ and $\tfrac{1}{\sqrt{30}}$ outside and multiplying (he writes a side note $\tfrac{1}{\sqrt{30}}$ as the factor taken out), the two terms are

$$
A = \begin{bmatrix}1&-\tfrac25&\tfrac15\\[2pt]-2&\tfrac45&-\tfrac25\end{bmatrix}
+ \begin{bmatrix}0&\tfrac25&\tfrac45\\[2pt]0&\tfrac15&\tfrac25\end{bmatrix}
= \begin{bmatrix}1&0&1\\-2&1&0\end{bmatrix}.
$$

Adding the two gives back $A$. [Note for the writer: checked. In the first term $\sqrt6\cdot\tfrac{1}{\sqrt5}\cdot\tfrac{1}{\sqrt{30}} = \tfrac{\sqrt6}{\sqrt{150}} = \tfrac{\sqrt6}{5\sqrt6} = \tfrac15$, so the term is $\tfrac15\begin{bmatrix}1\\-2\end{bmatrix}\begin{bmatrix}5&-2&1\end{bmatrix}$; the second is $\tfrac15\begin{bmatrix}2\\1\end{bmatrix}\begin{bmatrix}0&1&2\end{bmatrix}$. Both match the board and the sum is $A$.]

Each term has rank 1. For the first matrix, with rows $(1, -\tfrac25, \tfrac15)$ and $(-2, \tfrac45, -\tfrac25)$, apply $R_2 \to R_2 + 2R_1$: the second row becomes all zeros, so only one non-zero row remains and the rank is 1. Similarly the second matrix has rank 1 (its first row is twice its second). [on screen: "Rank is 1." written under each matrix, and below: "i.e., A can be expressed as sum of rk(1) matrices. i.e., A = sum of matrices of rk(1)."] So the matrix $A$ is expressed as a sum of rank-one matrices.

### The general statement: rank-k approximation

[01:37:23] [on screen: Lecture_5_Matrix Approximation.pdf, pages 1 to 2] What was done for this 2 by 3 matrix holds for a general matrix: $A$ can be expressed as a sum of rank-one matrices.

[01:38:25] Here $A = A_1 + A_2$, where $A_1 = \sqrt6\begin{bmatrix}1/\sqrt5\\-2/\sqrt5\end{bmatrix}\begin{bmatrix}\tfrac{5}{\sqrt{30}}&-\tfrac{2}{\sqrt{30}}&\tfrac{1}{\sqrt{30}}\end{bmatrix}$ and $A_2$ is formed in the same way. In general, suppose $A$ has rank $r$. Then

$$
A = A_1 + A_2 + \cdots + A_r, \qquad A_i = \sigma_i u_i v_i^T,
$$

and each $A_i$ is a rank-one matrix. [On the board he first writes the last index as $j$ and the captions also give "J"; he then corrects himself that the sum runs to $r$, the rank, and that one can stop earlier at some other index.] Each $A_i$ comes from multiplying $\sigma_i$, $u_i$ and $v_i^T$.

[01:39:26] [on screen: the notes, page 2, and then deck Lecture_5.pdf, pages 27 and 28 of 31, "Matrix Approximation continued"] Adding these rank-one matrices gives back the original matrix: the $r$ individual rank-one matrices are summed to obtain the rank-$r$ matrix $A$. So instead of handling a rank-$r$ matrix directly, one uses rank-one matrices $r$ times. If the sum does not run over all the matrices $A_i$, $i = 1, \dots, r$, but stops at an intermediate value $k$, one obtains a rank-$k$ approximation:

$$
\hat{A}(k) = \sum_{i=1}^{k} \sigma_i u_i v_i^T.
$$

Picture (f) is the rank-5 approximation; in general this is the rank-$k$ approximation, and this is what is called matrix approximation.

The deck page 27 of 31 reads: a matrix $A \in \mathbb{R}^{m\times n}$ of rank $r$ can be written as a sum of rank-1 matrices, $A = \sum_{i=1}^{r}\sigma_i u_i v_i^T$ [he writes "rank = r" beside it]; the diagonal structure of $\Sigma$ multiplies only matching left and right singular vectors $u_i v_i^T$ and scales them by the singular value $\sigma_i$; all terms $\sigma_i u_i v_j^T$ vanish for $i \ne j$ because $\Sigma$ is diagonal; any term for $i > r$ vanishes because the singular value is 0. Page 28 adds that to measure the difference between $A$ and its rank-k approximation, a norm is needed, introduced next.

[01:40:27] So there is no need to use all the eigenvalues and all the eigenvectors. Because the matrix is being approximated, one is satisfied with the approximation: it can explain the properties of the original picture, so there is no need to go back to the original matrix. He asks the class to remember how the rank-one matrices are constructed. Since $A$ has rank $r$, $A$ is the sum of $r$ such matrices.

[01:41:30] Instead of going up to $r$, one can stop at $k$ and be satisfied with that.

### Comparing SVD and EVD

[01:40:27] The instructor says the comparison between SVD and EVD can be asked in the examination.

[01:41:30] [on screen: deck Lecture_5.pdf, page 23 of 31, "Comparing SVD and EVD"; he writes $[\ ]_{m\times n}$ under SVD and $[\ ]_{n\times n}$ under EVD] EVD means eigenvalue decomposition. As said before, for the eigenvalue decomposition the matrix must be square; for the SVD it may be any $m\times n$ matrix. That is the first difference. The deck lists:

- The left-singular vectors of $A$ are eigenvectors of $AA^T$.
- The right-singular vectors of $A$ are eigenvectors of $A^TA$.
- The non-zero singular values of $A$ are the square roots of the non-zero eigenvalues of $A^TA$.
- The SVD always exists for any matrix in $\mathbb{R}^{m\times n}$.
- The eigendecomposition is only defined for square matrices in $\mathbb{R}^{n\times n}$, and only exists if a basis of eigenvectors of $\mathbb{R}^n$ can be found.

[01:42:32] [on screen: deck Lecture_5.pdf, page 24 of 31, the next comparison page: the vectors in $U$ and $V$ of the SVD are orthonormal; both decompositions are compositions of three linear mappings; in the SVD the domain and codomain can have different dimensions; in the SVD the left and right singular vector matrices are generally not inverse of each other] Other comparisons can be made. In the eigenvalue decomposition $A = PDP^{-1}$; in the singular value decomposition, $P$ becomes $U$, $P^{-1}$ becomes $V^T$, and $D$ becomes $\Sigma$. [on screen: he writes $A = PDP^{-1}$ with $U$, $\Sigma$, $V^T$ written under $P$, $D$, $P^{-1}$]

### The spectral norm of a matrix

[01:42:32] [on screen: deck Lecture_5.pdf, page 29 of 31, "Spectral Norm of a matrix"] One more concept is the spectral norm of a matrix. When an $n\times n$ matrix $A$ has eigenvalues $\lambda_1, \lambda_2, \dots, \lambda_n$ [heard: "Eigenfaces lambda one, lambda 2"], matrix approximation does not use all of them, only the first few.

[01:43:36] From $\lambda_1$, taking the square root, one gets $\sigma_1 = \sqrt{\lambda_1}$; from $\lambda_2$, $\sigma_2 = \sqrt{\lambda_2}$, and so on; only the first few are used. The eigenvalues are arranged in descending order, $\lambda_1 > \lambda_2 > \lambda_3 > \cdots$, with $\lambda_1$ the largest. The spectral norm [heard: "spectral norm method", "petrol one"] gives the largest of these: the largest singular value. [The captions also say it gives "the largest eigenvector"; what is meant is that it is tied to the largest eigenvalue and its eigenvector.]

[01:44:36] The deck reads: for $x \in \mathbb{R}^n$, $x \ne 0$, the spectral norm of a matrix $A \in \mathbb{R}^{m\times n}$ is defined as

$$
\|A\|_2 = \max_x \frac{\|Ax\|_2}{\|x\|_2},
$$

where $\|y\|_2$ is the Euclidean norm of $y$. Theorem: the spectral norm of a matrix $A$ is its largest singular value. That is, it gives the largest $\sigma_i$, which is the square root of the largest $\lambda_i$ (of $A^TA$).

### Worked example: spectral norm of a 2 by 2 matrix

[01:44:36] [on screen: Lecture_5_Spectral Norm.pdf, page 1 of 1, handwritten, headed "Lecture 05", with the definition and the theorem at the top] Example: find the spectral norm of

$$
A = \begin{bmatrix}1&2\\3&4\end{bmatrix}.
$$

The spectral norm is the largest singular value, the square root of the largest eigenvalue. The first step is to find $A^TA$. The instructor warns that in the examination students sometimes work with $AA^T$ by mistake: it must be $A^TA$, and working with $AA^T$ gets 0 marks. [on screen: he writes $AA^T$ in a circle with a cross]

[01:45:36] Transposing, rows become columns:

$$
A^TA = \begin{bmatrix}1&3\\2&4\end{bmatrix}\begin{bmatrix}1&2\\3&4\end{bmatrix} = \begin{bmatrix}10&14\\14&20\end{bmatrix}.
$$

The eigenvalues of $A^TA$ come from $\begin{vmatrix}10-\lambda&14\\14&20-\lambda\end{vmatrix} = 0$:

$$
(10-\lambda)(20-\lambda) - 14^2 = 0 \;\Rightarrow\; \lambda^2 - 30\lambda + 200 - 196 = 0 \;\Rightarrow\; \lambda^2 - 30\lambda + 4 = 0,
$$

$$
\lambda = \frac{30 \pm \sqrt{900 - 16}}{2} = \frac{30 \pm \sqrt{884}}{2} = \frac{30 \pm 29.73214}{2}.
$$

The notes give $\lambda_1 = \tfrac{59.73214}{2} = 29.73214$ and $\lambda_2 = 0.13393$; he reads these as "29 point something" and "0.1 something". Then $\sigma_1 = \sqrt{\lambda_1}$ and $\sigma_2 = \sqrt{\lambda_2}$; the largest singular value is the spectral norm of $A$.

[01:46:37] The notes give $\sigma_1 = \sqrt{\lambda_1} = 5.4527$ and $\sigma_2 = \sqrt{\lambda_2} = 0.36597$, so the spectral norm of $A$ is 5.4527. "Therefore the largest singular value is the spectral norm of A." [Note for the writer: slip on the notes. $\tfrac{59.73214}{2} = 29.86607$, not 29.73214 (the notes copied $\sqrt{884}$ instead of halving the sum). So $\lambda_1 = 15 + \sqrt{221} \approx 29.86607$, $\lambda_2 = 15 - \sqrt{221} \approx 0.13393$ (correct), $\sigma_1 = \sqrt{29.86607} \approx 5.4650$, $\sigma_2 \approx 0.36597$ (correct). The spectral norm is $\|A\|_2 \approx 5.4650$, not 5.4527 (which is $\sqrt{29.73214}$). Check: $\lambda_1 + \lambda_2 = 30 = \operatorname{tr}(A^TA)$, $\lambda_1\lambda_2 = 4 = \det(A^TA)$, and $\sigma_1\sigma_2 = 5.4650 \times 0.36597 \approx 2 = |\det A|$.]

He will share these notes for practice; this can also be asked in the examination, so be careful. For the steps: find $A^TA$, find its eigenvalues, and take the square root of the largest. Instead of the repeated application [unclear: he points to something on the deck described as a repeated application, probably an iterative method such as power iteration for the largest eigenvalue], simply follow this procedure to get the spectral norm. With this, lecture 5 is complete.

### Looking ahead: the rest of the course

[01:47:39] The instructor says that from lecture 5 the class has started enjoying the course, since lectures 1 and 2 were more abstract.

[01:47:58] A student agrees that those were new to them [unclear: the student says only "New to"]. The instructor says the coming material is closer to what students know from earlier studies. From lecture 6 onwards it is very similar to BTech or MTech level work: differentiation. Students know differentiation of a single-variable function and perhaps a two-variable function. From two-variable functions the course moves to vectors, $f(\bar x, \bar y)$, and vector differentiation. Vector differentiation gives the gradient. Once the gradient is introduced, the course can discuss gradient descent methods, and then the challenges in gradient descent.

[01:48:59] [Instructor asks] Do the students know the boosted [unclear: probably "improved" or "advanced"] algorithms of gradient descent, the advanced forms of gradient descent? [Class] A student says no. [01:49:16] The instructor names RMSProp [heard: "RM is from", "RMS from"] and Adam optimisation, which students may have met somewhere; the course will see how to reach these from gradient descent.

After gradient descent comes duality, as in operations research, where Lagrange multipliers are introduced. After Lagrange multipliers the course moves towards its actual aim: the support vector machine (SVM) [heard: "support vector mission"]. He separates this from lecture 5's SVD, the singular value decomposition. Support vector machines classify data into predefined categories:

[01:50:17] a positive class or a negative class, a yes class or a no class, a 0 class or a 1 class; for example, whether a cell is cancerous, benign or malignant. SVMs help identify such things. So the aim of the course is SVMs, approached step by step.

### Lecture 6: the derivative as the slope of a tangent

[01:50:17] [on screen: deck Lecture_6.pdf, page 2 of 29, title page "ZC416 Mathematical Foundations for Machine Learning / Data Science, Topic: #6 Differentiation"; he writes G-D and O-R (gradient descent, operations research) and $f(x)$, $f(x,y)$, $f(\bar x, \bar y)$ beside the title; then page 3, "Introduction": many algorithms in machine learning optimise an objective function with respect to a set of model parameters that control how well a model explains the data, so finding good parameters is an optimisation problem; examples are linear regression, curve fitting by optimising linear weight parameters to maximise the likelihood, and neural-network auto-encoders for dimensionality reduction and data compression] The instructor starts lecture 6 with how differentiation of a given function $f(x)$ is defined.

[01:51:18] [on screen: deck Lecture_6.pdf, page 4 of 29: "For $h > 0$, the derivative of $f$ at $x$ is defined as the limit $\frac{df}{dx} = \lim_{h\to0}\frac{f(x+h)-f(x)}{h}$. The derivative of $f$ points in the direction of steepest ascent of $f$." He draws a curve $y = f(x)$ with the points $(x, f(x))$ and $(x+h, f(x+h))$ marked] For the value $x$, the point on the curve is $(x, f(x))$. Very near it there is another point with $x$-coordinate $x + h$ and $y$-coordinate $f(x+h)$. He joins them with a straight line: the curve is approximated by this straight line, and the line has a slope. The two points are $(x, f(x))$

[01:52:18] and $(x+h, f(x+h))$. With $(x_1, y_1)$ and $(x_2, y_2)$, the slope is $\frac{y_2 - y_1}{x_2 - x_1}$:

$$
\text{slope} = \frac{f(x+h) - f(x)}{(x+h) - x} = \frac{f(x+h) - f(x)}{h}.
$$

Here $h$ is the gap between the points. [Instructor asks] What happens if $h$ is decreased? Earlier it was $h$; take $h/2$, for example from $h = 1$ to $h = 0.5$. The second point moves closer and a new straight line is drawn.

[01:53:17] [Class] A student answers that the slope becomes the tangent. [01:53:20] The instructor says excellent. As $h$ is decreased gradually and approaches 0, the chord becomes a tangent, and the formula gives the slope of the tangent. [on screen: he circles the formula and writes "slope of tangent" beside it, notes $h \to 0$ and $h = 1$, $h = \tfrac12$ under the sketch, and draws the chords closing in on the tangent] So, geometrically, differentiation of a function evaluates the slope of a tangent, and this formula is used to find the derivative of a function. The next example is to compute the derivative of $x^n$.

[01:54:07] He pauses to open the lecture 6 notes. [01:54:26] [on screen: a file-save dialog listing the course folder, including "Lecture 6 Notes_Matrix differentiation", "Lecture 6 Notes_Vector differentiation" and "Lecture_6_differentiation formulas"] The part ends here, as he opens the lecture 6 notes, before the derivative of $x^n$ is worked.
