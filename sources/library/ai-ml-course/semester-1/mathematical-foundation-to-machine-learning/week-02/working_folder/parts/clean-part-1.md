## Part 1 of 6 (00:01:03 to 00:20:54)

This part opens lecture 2 by finishing lecture 1. The instructor recaps the rank test for a system $Ax = b$ and the lecture 1 example with a unique solution, then solves the slide 30 system $\begin{pmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{pmatrix} x = \begin{pmatrix} 42 \\ 8 \end{pmatrix}$ in the notebook: it is already in reduced row echelon form, $x_3$ and $x_4$ are free, the ranks show infinitely many solutions, and the solution set is written as a particular solution plus multiples of two vectors. Two students ask about the free variables and about the particular and general solutions. The part ends as a new problem with two unknown parameters is set. The work is on notes pages 4 to 6 of the week 1 notebook (`week-01/working_folder/notes/slide-04.png` to `slide-06.png`); no slide is on screen. The wait before the start is left out.

### Course logistics

- [00:02:12] Only one class of this course has been held so far. The class before it was missed because of a clash: an extra class of another course was arranged at the same time.
- [00:05:27] Today's date is the 15th (notes page 5: 15/11/26). One extra class will be scheduled to catch up; the class needs it before they can attempt the quizzes and the assignments. The instructor asks the class to cooperate.

### Recap: rank and the number of solutions

[00:02:12] In the last class the instructor defined the elementary row operations and used them to find the rank of a matrix. The rank tells whether a system is consistent or inconsistent. Inconsistent means no solution exists, and that is the case $\rho(A) \neq \rho(A \mid b)$, where $A \mid b$ is the augmented matrix [heard: "rank of D", "rank of V" for rank of $A$].

[00:03:14] When $\rho(A) = \rho(A \mid b)$, two cases arise:

- if $\rho(A) = \rho(A \mid b) =$ the number of variables, there is exactly one solution;
- if $\rho(A) = \rho(A \mid b) \neq$ the number of variables, there are infinitely many solutions.

### Recap: the lecture 1 example (notes page 4)

[00:03:14] [notes page 4] He goes back to the problem done last class with this test. Row operations were applied to the given matrix with the aim of making the two entries below the first pivot zero. Then the next leading entry became the key element (the pivot), and it was used to reduce the entry below it to zero. The result is in echelon form: each row has its first non-zero element, and the entries below it are zero.

[00:04:16] Each first non-zero element is called a pivot element; there are three pivots ($1$, $-2$, $3$ on notes page 4). The columns that hold pivots are the pivot columns, and the other columns are the free columns [heard: "three columns"]. Pivots are counted in $A$ only, not in $b$. So $\rho(A) = 3$ and $\rho(A \mid b) = 3$, and the number of variables is 3 (the three columns are for $x, y, z$, that is $x_1, x_2, x_3$). The ranks equal the number of variables, so a unique solution exists.

### The slide 30 example: lecture 1 continued (notes page 5)

[00:04:16] [notes page 5, bottom half, boxed "Lect 01 cont...d"] He now writes a second example, the same matrix as in the deck (slide 30), and heads the page "Lecture 1 continued". [00:05:27] The variable matrix is $(x_1, x_2, x_3, x_4)^T$:

$$
\begin{pmatrix} 1 & 0 & 8 & -4 \\ 0 & 1 & 2 & 12 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}
=
\begin{pmatrix} 42 \\ 8 \end{pmatrix}
$$

The first step is to write the augmented matrix:

[00:06:22]
$$
[A \mid b] = \left(\begin{array}{cccc|c} 1 & 0 & 8 & -4 & 42 \\ 0 & 1 & 2 & 12 & 8 \end{array}\right)
$$

There is nothing to do: the matrix is already in echelon form. In the first row the first non-zero element is the 1, and below it is 0; in the second row the first non-zero element is the 1 in the second column. He adds that it is also in reduced row echelon form. [Note for the writer: this is right; both pivots are 1 and the entry above the second pivot is 0.]

The columns belong to $x_1$, $x_2$, $x_3$ and $x_4$. The pivot columns [heard: "pure columns"] can now be identified: there is a pivot in the first column and one in the second column, [00:07:22] so those two are pivot columns. [00:07:37] The free columns are $x_3$ and $x_4$ (on notes page 5, $x_1$ and $x_2$ are ticked and $x_3$, $x_4$ crossed).

### Free variables and back substitution (notes page 5)

[00:07:37] Because $x_3$ and $x_4$ are free, each can be set to any real number. He first says $x_3 = c_1$, then settles on

$$
x_3 = \lambda, \qquad x_4 = \mu, \qquad \lambda, \mu \in \mathbb{R}.
$$

He rewrites the system in $Ax = b$ form beside it (notes page 5, right). From the second row, multiply the row by the variables: $0 \cdot x_1 + 1 \cdot x_2 + 2x_3 + 12x_4 = 8$. [00:08:38] The values of $x_3$ and $x_4$ are known, so

$$
x_2 + 2\lambda + 12\mu = 8 \quad\Rightarrow\quad x_2 = 8 - 2\lambda - 12\mu.
$$

From the first row, multiply again by the variables: $1 \cdot x_1 + 0 \cdot x_2 + 8x_3 - 4x_4 = 42$. Substituting $x_3$ and $x_4$:

$$
x_1 + 8\lambda - 4\mu = 42 \quad\Rightarrow\quad x_1 = 42 - 8\lambda + 4\mu.
$$

[Note for the writer: both check. Row 1: $(42 - 8\lambda + 4\mu) + 8\lambda - 4\mu = 42$. Row 2: $(8 - 2\lambda - 12\mu) + 2\lambda + 12\mu = 8$.]

### The rank test on this example (notes page 5)

[Instructor asks] [00:09:45] What is the rank of $A$ here, read from the augmented matrix? [No reply is recorded; he answers himself.]

The rank is the number of pivot columns, or the number of non-zero rows; both definitions were given. [He says "number of non-pivot columns" once; he means pivot columns.] Only $x_1$ and $x_2$ are pivot columns, and only two rows are non-zero, so $\rho(A) = 2$. In the same way $\rho(A \mid b) = 2$. The two ranks are equal, so the system is consistent. That alone does not say whether there is one solution or infinitely many.

[00:10:47] To decide, compare with the number of variables. There are 4 variables, and $2 \neq 4$, so infinitely many solutions exist. [00:11:18] This is the statement written after the matrix (notes page 5, right):

$$
\rho(A) = \rho(A \mid b) = 2 \neq 4 = \text{number of variables} \;\Rightarrow\; \exists \text{ infinitely many solutions.}
$$

### Writing the infinitely many solutions as one set (notes page 6)

[00:11:18] [notes page 6, top] He now finds those infinitely many solutions. Collecting the values just found:

$$
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}
=
\begin{pmatrix} 42 - 8\lambda + 4\mu \\ 8 - 2\lambda - 12\mu \\ \lambda \\ \mu \end{pmatrix}
$$

The numbers 42 and 8 carry no $\lambda$ or $\mu$, so he separates them out. He explains the step with a small aside (notes page 6, top right): a vector with entries $a - b$ and $a + b$ splits into two vectors,

$$
\begin{pmatrix} a - b \\ a + b \end{pmatrix} = \begin{pmatrix} a \\ a \end{pmatrix} + \begin{pmatrix} -b \\ b \end{pmatrix},
$$

[00:12:23] and adding the two again gives back the same vector; the split is a simplified way of writing it. In the same way he splits the solution vector into three parts. First the plain numbers: 42, 8, and nothing in the third and fourth rows, which hold only $\lambda$ and $\mu$. Then all the $\lambda$ terms: $-8\lambda$, $-2\lambda$, $\lambda$, and 0 in the fourth row, which has no $\lambda$. Then all the $\mu$ terms: $4\mu$, $-12\mu$, 0, and $\mu$:

$$
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}
=
\begin{pmatrix} 42 \\ 8 \\ 0 \\ 0 \end{pmatrix}
+
\begin{pmatrix} -8\lambda \\ -2\lambda \\ \lambda \\ 0 \end{pmatrix}
+
\begin{pmatrix} 4\mu \\ -12\mu \\ 0 \\ \mu \end{pmatrix}
$$

[Instructor asks] [00:12:23] Is it clear to everybody? He invites the class to unmute. [Class] [00:13:17] A student says yes.

[Q] [00:13:23] A student asks him to explain again why $x_3$ is taken as $\lambda$ and $x_4$ as $\mu$.

[A] [00:13:29] He asks whether the student followed the idea of pivot columns; [00:13:36] the student says that part is clear. [00:13:39] The columns without a pivot belong to the free variables. A free variable can take any value: 0, 1, 2, $-1$, $-2$, 1.5, anything. That is why he takes a general real number $\lambda$ for $x_3$; $x_4$ is also a non-pivot column, so it is free too, and any real number $\mu$ can be taken for it.

[Q] [00:14:18] The student checks: so now $x_1$ and $x_2$ are being written in terms of the real numbers that were assumed?

[A] [00:14:25] Yes. [00:14:27] And those numbers can be any numbers.

[00:14:32] He takes $\lambda$ out of the second vector as a factor, with a minus sign, and $\mu$ out of the third:

$$
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}
=
\begin{pmatrix} 42 \\ 8 \\ 0 \\ 0 \end{pmatrix}
- \lambda \begin{pmatrix} 8 \\ 2 \\ -1 \\ 0 \end{pmatrix}
+ \mu \begin{pmatrix} 4 \\ -12 \\ 0 \\ 1 \end{pmatrix}
$$

[heard: "Four -2 and zero" for the $\mu$ vector; notes page 6 has $(4, -12, 0, 1)$.]

[00:14:58] To write the solution set without the minus sign he names $-\lambda = \lambda_1$ (notes page 6, right). The solution set is

$$
\left\{ \begin{pmatrix} 42 \\ 8 \\ 0 \\ 0 \end{pmatrix}
+ \lambda_1 \begin{pmatrix} 8 \\ 2 \\ -1 \\ 0 \end{pmatrix}
+ \mu \begin{pmatrix} 4 \\ -12 \\ 0 \\ 1 \end{pmatrix}
\;\middle|\; \lambda_1, \mu \in \mathbb{R} \right\}
$$

Here $\lambda_1$ and $\mu$ can be any real numbers, in any combination: for example $\lambda_1 = 0$, $\mu = 1$. [00:16:00] Varying $\lambda_1$ and $\mu$ over the real numbers gives infinitely many possibilities, and that is exactly the statement written earlier: infinitely many solutions exist. He gives more choices, $\lambda_1 = 0$, $\mu = -1$, and $\lambda_1 = -1$ with $\mu$ anything (notes page 6 writes $\lambda_1 = 0, \mu = -1$ and $\lambda_1 = -1, \mu = 2$). Each combination of $\lambda_1$ and $\mu$ gives one solution.

[Note for the writer: the two choices on notes page 6 worked out. With $\lambda_1 = 0, \mu = -1$: $x = (38, 20, 0, -1)^T$; check $38 - 4(-1) = 42$ and $20 + 12(-1) = 8$. With $\lambda_1 = -1, \mu = 2$: $x = (42, -18, 1, 2)^T$; check $42 + 8 - 8 = 42$ and $-18 + 2 + 24 = 8$. Slide 37 writes the same set with $\lambda_2 (-4, 12, 0, -1)^T$, which is $-1$ times the instructor's $\mu$ vector; the set is the same.]

### Particular and general solutions

[Q] [00:16:33] A student asks why the last three or four steps were needed: could the values of $\lambda$ and $\mu$ not be fixed in the equations themselves?

[A] [00:16:48] If $\lambda$ is set to some value, that gives one particular solution, but someone else may take another value, for example $\lambda = 3$. So the answer must stay in terms of $\lambda$ and $\mu$; no particular value is substituted. Substituting a particular value for $\lambda$ and $\mu$ gives a particular solution. He names the parts of the solution set: the constant vector $(42, 8, 0, 0)^T$ is called the **particular solution**, and the two terms with $\lambda_1$ and $\mu$ are called the **general solutions** (notes page 6 labels them "particular soln" and "general solns").

[Note for the writer: slide 37 and textbook 1 use the words differently. There the general solution is the whole set: the particular solution plus every linear combination of the solutions of $Ax = 0$, here $(8, 2, -1, 0)^T$ and $(-4, 12, 0, -1)^T$.]

[Q] [00:17:37] The student asks: so the system must be solved in the general form, and only then, with $\lambda$ and $\mu$ in it, can it be called infinitely many solutions?

[A] [00:17:50] Yes, exactly.

### Contrast with the unique-solution example (notes pages 4 and 5)

[00:17:57] [notes page 5, top] He contrasts this with the lecture 1 example. Its final matrix had a pivot in the first, second and third columns, so all three columns are pivot columns and $\rho(A) = 3$. For $\rho(A \mid b)$, count the non-zero rows: the third row is non-zero because of the 3 in it (a row is a zero row only when every entry is zero). So $\rho(A \mid b) = 3$ as well. Both ranks equal the number of variables, so by the rule a unique solution exists.

To find it, the system is written again in $Ax = b$ form. This $A$ is the transformed matrix after the row operations, not the original capital $A$:

$$
\begin{pmatrix} 1 & 1 & 1 \\ 0 & -2 & 1 \\ 0 & 0 & 3 \end{pmatrix}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}
=
\begin{pmatrix} 3 \\ -1 \\ 0 \end{pmatrix}
$$

[00:19:00] From the third row: $0 \cdot x_1 + 0 \cdot x_2 + 3x_3 = 0$, so $x_3 = 0$. From the second row: $0 \cdot x_1 - 2x_2 + x_3 = -1$; with $x_3 = 0$ this gives $x_2 = \tfrac{1}{2}$ [heard: "X2 is equal off"]. From the first row, $x_1 = 5$ [heard; notes page 5 has $x_1 = 5/2$].

[Note for the writer: two slips. First, as recorded in the week 1 transcript, the third entry of $b$ should be 3, not 0: $R_3 \to 2R_3 + R_2$ gives $2 \cdot 2 + (-1) = 3$. Then $x_3 = 1$, $x_2 = 1$, $x_1 = 1$, which satisfies the original system. Second, even with the $b$ as written, the first row gives $x_1 + \tfrac{1}{2} + 0 = 3$, so $x_1 = \tfrac{5}{2}$, not 5; the captions may have dropped "by 2".]

So $x_1$, $x_2$ and $x_3$ each have one value. In the new problem, by contrast, only two columns are pivot columns, for $x_1$ and $x_2$; the columns of $x_3$ and $x_4$ are not. That is why infinitely many solutions exist there. [00:20:01] To get them, any real number is assumed for each free variable, and the final solution set is the one written above:

$$
\left\{ x \in \mathbb{R}^4 \;\middle|\; x = \begin{pmatrix} 42 \\ 8 \\ 0 \\ 0 \end{pmatrix}
+ \lambda_1 \begin{pmatrix} 8 \\ 2 \\ -1 \\ 0 \end{pmatrix}
+ \mu \begin{pmatrix} 4 \\ -12 \\ 0 \\ 1 \end{pmatrix},\; \lambda_1, \mu \in \mathbb{R} \right\}
$$

with $(42, 8, 0, 0)^T$ the particular solution and the other two terms the general solutions. This is how the general solution is written.

### A system with two unknown parameters (notes page 6)

[00:20:01] The elementary transformations have already been defined. Before solving "this problem", he wants to give one more problem, and will come back to this one afterwards. [unclear: which problem "this one" is; it may be the next item in the deck, slides 38 onward on the algorithmic way of solving.]

[00:20:54] [notes page 6, bottom] The new system is

$$
\begin{aligned}
x + y + z &= 3 \\
2x + \lambda y + 3z &= \mu \\
3x + 4y + 5z &= 9
\end{aligned}
$$

The question: find the values of $\lambda$ and $\mu$ (from the second equation) when the system has a unique solution. [Notes page 6 lists three cases: (a) a unique solution, (b) many solutions, (c) no solution.] [Note for the writer: this $\lambda$ and $\mu$ are new parameters of the system, unrelated to the free-variable values of the previous example.]

The part ends here, mid-sentence, as the question is being set; part 2 continues with it.
