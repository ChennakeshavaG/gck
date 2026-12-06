## Part 3 of 6 (00:42:42 to 01:00:50)

This part finishes the Lecture 1 deck's worked example with the parameter $a$ (slides 47 to 49: when the system has no solution and when it has many, and its general solution), then turns to homogeneous systems $Ax = 0$: why they are always consistent, when the only solution is the zero (trivial) solution, and the worked example of slides 54 to 57. It ends with how to find the inverse of a square matrix by the Gauss-Jordan method, $[A \mid I_n] \to [I_n \mid A^{-1}]$. The notebook on screen is the week 1 notebook, notes page 8 of `week-01/working_folder/notes/` (typed in `week-01/working_folder/notes.md`, page 8, "Added later (lecture 2)"). No student asks a question in this part; one student answers a question put to the class.

### The example with the parameter $a$: no solution, or many

[00:42:42] [on screen: slides 47 to 49 of the Lecture 1 deck, the row-echelon form of the system of four equations in five unknowns $x_1, \dots, x_5$] The part opens mid-sentence, on the case of a unique solution [heard: Unix solution]. The instructor reminds the class that the number of variables here is 5, and that a unique solution needs $\rho(A) = \rho(A \mid b) =$ the number of variables. The row-echelon form (slide 47) is

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
0 & 0 & 1 & -1 & 3 & -2 \\
0 & 0 & 0 & 1 & -2 & 1 \\
0 & 0 & 0 & 0 & 0 & a+1
\end{array}\right]
$$

The rank of $A$ is 3 (three non-zero rows in the coefficient part). For the rank of the augmented matrix $[A \mid b]$ to be 3 as well, the last row must be all zeros.

[Instructor asks] [00:42:42] Must $a + 1$ be equal to 0 or not equal to 0 for this?

[Class] [00:43:17] A student says it should be zero.

[00:43:19] The instructor agrees: if $a + 1 = 0$, then $\rho(A) = 3$ and $\rho(A \mid b) = 3$, which gives $a = -1$. For no solution, $\rho(A)$ must differ from $\rho(A \mid b)$. Since $\rho(A)$ is already 3, $\rho(A \mid b)$ must not be 3, so $a + 1 \neq 0$, that is $a \neq -1$. Then the last row of $A$ is still a zero row, so $\rho(A) = 3$, but in $[A \mid b]$ the last row has the non-zero entry $a + 1$, so it is a non-zero row and $\rho(A \mid b) = 4$. [00:44:21] He then says that in this case infinitely many solutions exist.

[Note for the writer: this is a slip. With $a \neq -1$, $\rho(A) = 3 \neq 4 = \rho(A \mid b)$, so there is no solution; the instructor says so himself a moment later. Infinitely many solutions is the case $a = -1$.]

[00:44:21] The instructor goes back to the question on the slide, which asks for all possible solutions. He reads the rows back as equations (slide 47): the first row is $x_1 - 2x_2 + x_3 - x_4 + x_5 = 0$, the second is $x_3 - x_4 + 3x_5 = -2$ [heard: "X10X20X3X4XY ... is equal -2"], and so on, and the last row says $0 = a + 1$. If $a$ is some other number, say 3 or 4, the last equation becomes, for example, $0 = 5$, which is nonsense. So for solutions to exist, $a + 1$ must be 0, that is $a = -1$; when $a$ is anything other than $-1$, there is no solution, because the equations then contradict each other. [00:45:22] He says this is what he has written for the unique-solution and no-solution cases: how to find the value of $a$ in each.

[Note for the writer: in this example no value of $a$ gives a unique solution. The coefficient part has a zero fourth row, so $\rho(A) = 3$ always, which is less than the 5 variables. The two cases are $a = -1$ (infinitely many solutions) and $a \neq -1$ (no solution). The instructor's wording at 00:44:21 runs "unique solution" and "many solutions" together for $a = -1$; it is the many-solutions case.]

### The general solution for $a = -1$

[00:45:22] [on screen: slide 49] For $a = -1$ the last row vanishes entirely, $\rho(A) = \rho(A \mid b)$, and there are many solutions. They are given by the set on slide 49:

$$
\left\{ x \in \mathbb{R}^5 : x =
\begin{bmatrix} 2 \\ 0 \\ -1 \\ 1 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 2 \\ 0 \\ -1 \\ 2 \\ 1 \end{bmatrix},
\ \lambda_1, \lambda_2 \in \mathbb{R} \right\}
$$

The instructor points out that the set bracket is missing on the slide. He explains why it says $x \in \mathbb{R}^5$: there are 5 variables, $x_1, x_2, x_3, x_4, x_5$, so a solution has 5 components.

As in the last class, he picks out the pivot columns: $x_1$, $x_3$ and $x_4$ are pivot columns [heard: pure column]; $x_2$ and $x_5$ [heard: XY] are free variables. [00:46:28] Because there are free variables, set $x_2 = \lambda$ and $x_5 = \mu$, any real numbers. They need not be called $\lambda$ and $\mu$: $x_2 = a$, $x_5 = b$ or any other names will do. Solving with these and then separating the $\lambda$ terms from the $\mu$ terms gives the general solution. Every time, the solution has to be written in this form (a particular solution plus multiples of vectors).

[Note for the writer: check of slide 49 with $x_2 = \lambda$, $x_5 = \mu$. From slide 47: $x_4 = 1 + 2\mu$; $x_3 = -2 + x_4 - 3\mu = -1 - \mu$; $x_1 = 2x_2 - x_3 + x_4 - x_5 = 2\lambda + (1 + \mu) + (1 + 2\mu) - \mu = 2 + 2\lambda + 2\mu$. So $x = (2, 0, -1, 1, 0) + \lambda (2, 1, 0, 0, 0) + \mu (2, 0, -1, 2, 1)$, which is the slide's set with $\lambda_1 = \lambda$, $\lambda_2 = \mu$.]

[00:46:28] He reminds the class that the reduced row-echelon form [heard: Row it learn form] was discussed in the last class (slide 53). [on screen: slide 54] He notes that the next matrix comes from a system $Ax = 0$, and stops to explain what that kind of system is.

### Homogeneous and non-homogeneous systems

[00:46:28] [on screen: notes page 8 of the week 1 notebook, the red writing in the top half] So far the class has dealt with $Ax = b$. For $Ax = b$ they form the augmented matrix $[A \mid b]$, apply row operations, and compare $\rho(A)$ with $\rho(A \mid b)$. [00:47:33] A system $Ax = b$ is called non-homogeneous [unclear: the captions mask a word here; he says it "is said to be inhomogeneous"].

[00:48:04] A homogeneous system of equations is $Ax = 0$. In $Ax = b$, the right-hand side $b$ can be thought of as an external force. The instructor makes a joke of it: a married person always has an external force on them (a husband from the wife, a wife from the husband), so married people are non-homogeneous, while the unmarried have no external force, apart from the boss, so they are homogeneous. The point is that in a homogeneous system the right-hand side entries are all 0.

For $Ax = 0$ there is no need to build the augmented matrix, because the right-hand side is the zero vector,

$$
Ax = \mathbf{0} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{bmatrix},
$$

so it is enough to look at $\rho(A)$ alone. An all-zero column does not change the rank: [00:49:05] adding, subtracting or multiplying rows can never produce a non-zero entry in it. So $\rho(A) = \rho(A \mid \mathbf{0})$ every time. The case "no solution" only arises when $\rho(A) \neq \rho(A \mid b)$, which can happen when $b$ holds some non-zero numbers; that is when a system is inconsistent. For a homogeneous system that case never arises, so a homogeneous system is consistent every time: [00:50:22] there exists at least one solution. (Back to the joke: the unmarried can always find at least one solution, the married sometimes cannot, and mathematics says the same.)

Whether $\rho(A)$ equals the number of variables or not still matters, and it splits into two cases:

- If $\rho(A)$ equals the number of variables, there is a unique solution, and that unique solution is the zero solution, $x = \mathbf{0}$. The zero solution is called the trivial solution.
- [00:51:24] If $\rho(A)$ is not equal to the number of variables, there are many solutions.

[00:51:24] The instructor asks the class to remember this, because it is used again for eigenvalues and eigenvectors [heard: Eigenfaces and Eigenvector], which come in lecture four or five. On notes page 8 he writes "(Eigenvalues)" beside the boxed second case.

### Worked example: solving $Ax = 0$ (slides 54 to 57)

[00:51:24] [on screen: slide 54] The example is a homogeneous system $Ax = 0$ with

$$
A = \begin{bmatrix}
1 & 3 & 0 & 0 & 3 \\
0 & 0 & 1 & 0 & 9 \\
0 & 0 & 0 & 1 & -4
\end{bmatrix}.
$$

There is no point in taking the augmented matrix, since $b$ is already 0: its column would stay all zeros whatever row operations are applied. [00:52:24] Applying row operations is also unnecessary here, as the matrix is already in echelon form: the first row, second row and third row each have a pivot, so columns 1, 3 and 4 are pivot columns and columns 2 and 5 are not. The rank of $A$ is the number of non-zero rows, 3. The variables are $x_1, x_2, x_3, x_4, x_5$, five of them, so the rank is not equal to the number of variables and many solutions exist, as he has just said. $x_2$ and $x_5$ are free variables. He sets $x_2 = a$ and $x_5 = b$.

[00:52:24] He reads the rows as equations, starting from the bottom:

- Third row: $0x_1 + 0x_2 + 0x_3 + x_4 - x_5 = 0$, and since $x_5 = b$, $x_4 = b$. [Note for the writer: the third row is $x_4 - 4x_5 = 0$, so $x_4 = 4b$. The instructor corrects the $-4$ at 00:54:31.]
- [00:53:24] The next row up: $0x_1 + 0x_2 + x_3 + 9x_5 = 0$, so with $x_5 = b$, $x_3 = -9b$. (He calls it the third row; it is the second.)
- First row: $x_1 + 3x_2 + 3x_3 = 0$, and with $x_2 = a$, $x_1 = -3a - 3b$. [Note for the writer: the first row is $x_1 + 3x_2 + 3x_5 = 0$, not $3x_3$; with $x_2 = a$ and $x_5 = b$ this gives $x_1 = -3a - 3b$, as he says.]

Putting these together:

$$
\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \\ x_5 \end{bmatrix}
=
\begin{bmatrix} -3a - 3b \\ a \\ -9b \\ 4b \\ b \end{bmatrix}
$$

(he reads the fourth entry as $b$ at first, and says the last entry is $b$ [heard: "X1 is also B"]).

[00:54:31] He collects all the $a$ terms ($-3a$ in the first entry, $a$ in the second, no $a$ anywhere else) and all the $b$ terms ($-3b$, nothing in the second entry, $-9b$, then the fourth and fifth entries), and takes $-a$ and $-b$ out as common factors:

$$
x = -a \begin{bmatrix} 3 \\ -1 \\ 0 \\ 0 \\ 0 \end{bmatrix} - b \begin{bmatrix} 3 \\ 0 \\ 9 \\ -4 \\ -1 \end{bmatrix}.
$$

While reading out the second vector he first says $(3, 0, 9, -1, -1)$, then corrects himself: the $-4$ was missed, the fourth entry is $-4b$ in $x$, and the vector is $(3, 0, 9, -4, -1)$. [00:55:37] So $(3, -1, 0, 0, 0)$ is one solution and $(3, 0, 9, -4, -1)$ is another (slides 55 and 56), and the solution set (slide 57) is

$$
\left\{ x \in \mathbb{R}^5 : x =
\lambda_1 \begin{bmatrix} 3 \\ -1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 3 \\ 0 \\ 9 \\ -4 \\ -1 \end{bmatrix},
\ \lambda_1, \lambda_2 \in \mathbb{R} \right\}
$$

where $\lambda_1$ and $\lambda_2$ are any two real numbers. He stresses that the answer must be written as this set.

[Note for the writer: check. With $x_4 = 4b$ the $b$ part of $x$ is $(-3b, 0, -9b, 4b, b) = -b(3, 0, 9, -4, -1)$, and the $a$ part is $(-3a, a, 0, 0, 0) = -a(3, -1, 0, 0, 0)$, so $\lambda_1 = -a$, $\lambda_2 = -b$. The instructor does not say this renaming aloud. $A(3, -1, 0, 0, 0)^T$: row 1 $3 - 3 = 0$, rows 2 and 3 give 0. $A(3, 0, 9, -4, -1)^T$: row 1 $3 + 0 - 3 = 0$, row 2 $9 - 9 = 0$, row 3 $-4 + 4 = 0$. Both are solutions. Unlike the $a = -1$ example, there is no particular-solution vector: for $Ax = 0$ the zero vector plays that part.]

[on screen: the working at 00:52:24 to 00:55:37 is not on the slides as typed or on any notes page in the sources; the instructor appears to read it from something written on screen, since he says the $-4$ "is something we missed".]

### Finding the inverse of a matrix: the Gauss-Jordan method

[00:55:37] Another important application of Gaussian elimination is the Gauss-Jordan method, a new method derived from it. [00:56:44] It is very helpful for finding the inverse of a matrix.

The inverse of a matrix does not always exist. For a number such as 2, the inverse is $2^{-1} = \frac{1}{2}$; for a number $a$ it is $a^{-1} = \frac{1}{a}$. This is not possible every time: if $a = 0$, something divided by 0 is undefined, so 0 has no reciprocal. In the same way, not every matrix has an inverse $A^{-1}$; the instructor says very few matrices have one. [Note for the writer: "very few" is loose. The precise point is that some square matrices (those with determinant 0) have no inverse.]

[00:57:42] [on screen: notes page 8 of the week 1 notebook, the green writing, "To find Inverse of a matrix A"] Which matrices have an inverse? The inverse of $A$ exists if and only if $\det(A) \neq 0$; or, equivalently, the number of pivot columns of $A$ equals the number of variables; or, equivalently, all the columns of $A$ are pivot columns [heard: pure columns]. All three say the same thing. [00:58:45] $\det(A) \neq 0$ means that every column is a pivot column and no column is a free column. Only then does the inverse [heard: universe] exist.

To find the inverse: augment $A$ with $I$, the identity matrix, to get $[A \mid I_n]$. The instructor reminds the class what the identity matrix is: the $2 \times 2$ identity, written $I_2$, has 2 rows and 2 columns, and $I_3$ is $3 \times 3$; the identity is always square.

$$
I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}_{2 \times 2}, \qquad
I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}_{3 \times 3}
$$

[00:59:46] To find an inverse, $A$ must always be a square matrix, $n \times n$, and then $I_n$ is used. Apply row operations to $A$ to bring it to reduced row-echelon form, which turns $A$ into $I_n$. Every row operation applied to $A$ must be applied at the same time to $I_n$. When the left part has become $I_n$, the right part has become some other matrix $B$:

$$
[A \mid I_n] \;\Rightarrow\; [I_n \mid B],
$$

and $B$ is the inverse of $A$. The instructor calls this a very simple concept. (Slides 61 and 62 of the deck give the reason: each column of $A^{-1}$ solves $Ax = e_i$; he does not show them in this part.)

[01:00:50] He says he will give one example of this before moving on to the other lecture. [on screen: at the foot of notes page 8, the start of the example, two rows $1 \; -1 \; -2$ and $2 \; -3 \; -5$ with no brackets.]

The part ends here, as the instructor is about to start the inverse example.
