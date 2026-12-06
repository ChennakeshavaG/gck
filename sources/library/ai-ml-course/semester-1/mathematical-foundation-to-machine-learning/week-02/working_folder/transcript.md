# Transcript: Lecture 2 (MFML week 2, 2026-11-15)

The lecture made readable, joined from six cleaned parts. People appear as "the instructor" and "a student". Questions are marked [Q] and [A]; questions put to the class are [Instructor asks] and [Class]. Mis-heard terms are corrected and marked [heard: ...]; doubtful words are [unclear: ...]; arithmetic slips carry [Note for the writer: ...].

Notebook: lecture 2 wrote in the week 1 notebook (pages 4 to 8) and then in the week 2 notebook (pages 1 to 3; pages 4 to 7 of that notebook were written in lecture 3).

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


## Part 2 of 6 (00:21:54 to 00:41:38)

This part works one exam-style problem in full and starts a second. The first, set up at the end of part 1, is the system $x + y + z = 3$, $2x + \lambda y + 3z = \mu$, $3x + 4y + 5z = 9$: find the values of $\lambda$ and $\mu$ for which it has a unique solution, many solutions, or no solution. The instructor recalls the rank conditions, reduces the augmented matrix to echelon form, and works the three cases one by one, in the week 1 notebook (notes pages 6 and 7 of `week-01/working_folder/notes`, and the top of notes page 8). A student asks why no row operation was done on the last column, and the instructor says such a question is certain to appear in the mid exam. He then turns to the Lecture 1 deck (slides 41 to 46): the system of four equations in five unknowns with a parameter $a$, reduced to echelon form by a row swap and row subtractions, and finds that the rank of the coefficient matrix is 3. The part ends while he is deciding what this means for the value of $a$.

### The three cases, recalled (notes page 6)

[00:21:54] [on screen: notes page 6, the summary box at the right] Before solving, the instructor recalls the rank conditions from lecture 1. For a system $Ax = b$ with augmented matrix $[A \mid b]$:

- If $\rho(A) = \rho(A \mid b)$, the system is consistent. Within this there are two sub-cases:
  - if this common rank equals the number of variables, a unique solution exists. Here the variables are $x, y, z$, so the number of variables is 3;
  - if it is not equal to the number of variables, there are many solutions.
- If $\rho(A) \neq \rho(A \mid b)$, there is no solution.

[00:22:58] He asks the class to keep these three cases in mind to solve the problem.

### The augmented matrix (notes page 6)

[00:22:58] He puts the system into matrix form. The first equation $x + y + z = 3$ gives the row $1, 1, 1$. He takes the third equation next, $3, 4, 5$, and leaves the second equation, the one with $\lambda$ and $\mu$, for the last row, so that $\lambda$ and $\mu$ sit in the final row. The right-hand side entries are $3$, $9$ and $\mu$:

$$
\begin{bmatrix} 1 & 1 & 1 \\ 3 & 4 & 5 \\ 2 & \lambda & 3 \end{bmatrix}
\begin{bmatrix} x \\ y \\ z \end{bmatrix}
=
\begin{bmatrix} 3 \\ 9 \\ \mu \end{bmatrix},
\qquad
[A \mid b] = \left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 3 & 4 & 5 & 9 \\ 2 & \lambda & 3 & \mu \end{array}\right]
$$

The part before the vertical line is the matrix $A$; the last column is $b$.

### Reducing to echelon form (notes page 7)

[00:24:03] [on screen: notes page 7] The 1 at the start of the first row is the key element (the pivot). Using it, the entries below it must be made zero. Row two starts with 3, so the operation is $R_2 \to R_2 - 3R_1$. Row three starts with 2, so the operation is $R_3 \to R_3 - 2R_1$ [heard: "R 2 - 2 R1"]. Row one stays the same.

Row two: the instructor multiplies the whole of row one by 3, giving $3, 3, 3, 9$, and subtracts: $3 - 3 = 0$, $4 - 3 = 1$, $5 - 3 = 2$, $9 - 9 = 0$. (He first says "9 minus 6 is 3", then corrects it to $9 - 9 = 0$.)

[00:25:07] Row three: row one times 2 is $2, 2, 2, 6$, and subtracting gives $2 - 2 = 0$, $\lambda - 2$, $3 - 2 = 1$, $\mu - 6$:

$$
\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & 1 & 2 & 0 \\ 0 & \lambda - 2 & 1 & \mu - 6 \end{array}\right]
$$

[Note for the writer: notes page 7 writes the second operation as $R_3 \to R_2 - 2R_1$ and the end of row 2 first as 3 (circled in red). The correct operation is $R_3 \to R_3 - 2R_1$, and the end of row 2 is $9 - 3 \cdot 3 = 0$; the next matrix on the page has 0 there.]

[00:25:26] Now the 1 in row two, column two is the key element, and the $\lambda - 2$ below it must become zero. To cancel $\lambda - 2$, row two is multiplied by $\lambda - 2$ and subtracted from row three:

$$R_3 \to R_3 - (\lambda - 2) R_2$$

Only row three changes; rows one and two stay the same. Entry by entry:

- first column: $0 - (\lambda - 2) \cdot 0 = 0$ (anything times zero is zero);
- second column: $(\lambda - 2) - (\lambda - 2) \cdot 1 = 0$;
- third column: $1 - 2(\lambda - 2) = 1 - 2\lambda + 4 = -2\lambda + 5$;
- [00:26:27] last column: $\mu - 6 - 0 \cdot (\lambda - 2) = \mu - 6$. Multiplying the zero at the end of row two by $\lambda - 2$ and subtracting changes nothing, so $\mu - 6$ stays.

$$
\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & -2\lambda + 5 & \mu - 6 \end{array}\right]
$$

Now the strategy is to find $\rho(A)$ and $\rho(A \mid b)$ for each case.

### Case (a): a unique solution (notes page 7)

[00:26:27] The task is to find the values of $\lambda$ and $\mu$ for which the system has a unique solution.

[00:27:42] A unique solution needs $\rho(A) = \rho(A \mid b) = $ the number of variables, which is 3 ($x, y, z$). So $\rho(A)$ must be 3 and $\rho(A \mid b)$ must be 3. The entry $-2\lambda + 5$ decides this.

[Instructor asks] [00:27:42] What must happen to $-2\lambda + 5$ to get $\rho(A) = 3$? Suppose it were 0: would the rank of $A$ be 3? [00:28:37] If it is 0, the matrix $A$ becomes

$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$

and what is its rank then?

[Class] [00:28:48] A student says there would be no leading entry in the third row.

[00:28:50] The instructor agrees: there would be no leading element there, and $\rho(A)$ would be only 2, because row one and row two are non-zero rows and row three is a zero row. To get $\rho(A) = 3$, this entry must not be zero:

$$-2\lambda + 5 \neq 0 \;\Rightarrow\; 2\lambda \neq 5 \;\Rightarrow\; \lambda \neq \tfrac{5}{2} = 2.5$$

So $\lambda$ can be any real number other than 2.5. If $\lambda$ were 2.5, the entry would become zero and $\rho(A)$ would not be 3.

[Instructor asks] [00:29:54] With $\lambda$ found, what can be said about $\mu - 6$? What happens if $\mu - 6 = 0$, and what if $\mu - 6 \neq 0$?

[Class] [00:30:46] A student says the rank of $A \mid b$ is three in either case.

[00:30:47] The instructor confirms: three only. Since $-2\lambda + 5$ is already non-zero, the whole third row is a non-zero row of the augmented matrix whether $\mu - 6$ is zero or not. So there is no condition on $\mu - 6$: it can be any real number, which means $\mu$ can be any real number, and $\rho(A \mid b) = 3$ as well.

Answer for (a): $\lambda \neq 2.5$, and $\mu$ any real number.

### Case (b): many solutions (notes page 7)

[00:31:44] For many solutions, $\rho(A) = \rho(A \mid b)$, but not equal to the number of variables: less than 3. So $\rho(A) \neq 3$ and $\rho(A \mid b) \neq 3$, while the two ranks are equal. Less than three here means two.

[Class] [00:32:16] A student says: 2.

[00:32:17] For the rank to be two, the entry $-2\lambda + 5$ must vanish, so $\lambda = 2.5$.

[Instructor asks] [00:32:17] And what about $\mu$ then?

[Class] [00:32:35] A student says $\mu - 6$ should also vanish.

[00:32:37] The instructor asks what would happen if it did not. If $-2\lambda + 5 = 0$ but $\mu - 6 \neq 0$, then $\rho(A) = 2$, but in the augmented matrix the third row is a non-zero row, so $\rho(A \mid b) = 3$. The ranks differ and no solution exists. So, for many solutions, $\mu - 6$ must also vanish: $\mu = 6$. Then the third row of the augmented matrix is entirely zero, rows one and two are non-zero, and $\rho(A) = \rho(A \mid b) = 2 < 3$, so there are infinitely many solutions.

Answer for (b): $\lambda = 2.5$ and $\mu = 6$.

### Case (c): no solution (notes pages 7 and 8)

[00:32:41] No solution means $\rho(A) \neq \rho(A \mid b)$.

[00:34:02] [on screen: notes page 7, the oval with $\mu - 6 = 0$ and $\mu - 6 \neq 0$ at the right] The instructor first goes back over the other combination.

[Instructor asks] [00:34:02] If $-2\lambda + 5 \neq 0$ and $\mu - 6 = 0$, what is the rank of $A$?

[Class] [00:34:12] A student first says the rank of $A$ is 2, then [00:34:16] corrects it to 3.

[00:34:18] The rank of $A$ is 3. [Instructor asks] And the rank of $A \mid b$? [Class] [00:34:29] A student says it is also 3. [00:34:30] The instructor agrees: the entry $-2\lambda + 5$ is non-zero, so the whole row is non-zero. That is why, in the unique-solution case, $\mu - 6$ could be any number.

Now the no-solution case. If $-2\lambda + 5 = 0$ and $\mu - 6 \neq 0$, then $\rho(A) = 2$, because the third row of $A$ is zero. But in the augmented matrix the third row is $0, 0, 0 \mid \mu - 6$, which is non-zero, so $\rho(A \mid b) = 3$. The two ranks are not equal, so no solution exists. For no solution, the rank of $A$ must be less than the rank of $A \mid b$. So:

$$-2\lambda + 5 = 0 \quad\text{and}\quad \mu - 6 \neq 0$$

[00:35:34] [on screen: top of notes page 8] That is, $\lambda = 2.5$ and $\mu \neq 6$: $\mu$ can be any real number other than 6.

[Note for the writer: all three answers check out. With $\lambda = 2.5$ the third row of $A$ is zero, and the third equation of the reduced system reads $0 = \mu - 6$, so it holds only for $\mu = 6$.]

Summary of the problem:

| Case | $\lambda$ | $\mu$ | Ranks |
|---|---|---|---|
| (a) unique solution | $\lambda \neq 2.5$ | any real number | $\rho(A) = \rho(A \mid b) = 3$ |
| (b) many solutions | $\lambda = 2.5$ | $\mu = 6$ | $\rho(A) = \rho(A \mid b) = 2$ |
| (c) no solution | $\lambda = 2.5$ | $\mu \neq 6$ | $\rho(A) = 2$, $\rho(A \mid b) = 3$ |

[Instructor asks] [00:35:34] Is the problem clear to everybody?

### Why $\mu - 6$ was left as it was

[Q] [00:35:54] A student asks the instructor to scroll down, and asks why no row operation was applied to $\mu - 6$ in row three: when $\lambda - 2$ was turned into 0, why was the last column of the augmented matrix not operated on? Should row operations not be applied to both the left-hand side and the right-hand side?

[A] [00:36:19] The instructor first recalls what echelon form is: the entries below each leading element must be zeros, while the other entries can be anything [the student describes it as zeros in the lower triangle]. Here the entry below the pivot in row two had to become zero, which is why row two was multiplied by $\lambda - 2$ (and not by anything to do with $\mu - 6$). [00:36:48] The operation was applied to the whole row, last column included: the last column works out as $\mu - 6 - 0 \cdot (\lambda - 2)$, because the last entry of row two is 0. All the steps have to be performed on the whole row, but luckily the entry was zero, so nothing changed and $\mu - 6$ stayed. The student says that answers it.

### A question of this kind in the mid exam

[00:37:24] The instructor says he will take one more problem of this kind. [00:37:45] Questions such as "find the values of $\lambda$ and $\mu$" will be asked in the examination: one such question is certain in the mid exam, so students should be careful with it. Follow the three cases discussed here:

- $\rho(A) = \rho(A \mid b) = $ number of variables: a unique solution;
- $\rho(A) = \rho(A \mid b) \neq $ number of variables: many solutions;
- $\rho(A) \neq \rho(A \mid b)$: no solution.

### The system with a parameter $a$ (slides 41 and 42)

[00:38:32] [on screen: slide 41] The next example is the one on the slides: a system where we seek all solutions for some $a \in \mathbb{R}$. There are four equations and five variables:

$$
\begin{aligned}
-2x_1 + 4x_2 - 2x_3 - x_4 + 4x_5 &= -3 \\
4x_1 - 8x_2 + 3x_3 - 3x_4 + x_5 &= 2 \\
x_1 - 2x_2 + x_3 - x_4 + x_5 &= 0 \\
x_1 - 2x_2 - 3x_4 + 4x_5 &= a
\end{aligned}
$$

[on screen: slide 42] It is put into augmented matrix form, row by row, with the right-hand side entries in the last column:

$$
\left[\begin{array}{ccccc|c}
-2 & 4 & -2 & -1 & 4 & -3 \\
4 & -8 & 3 & -3 & 1 & 2 \\
1 & -2 & 1 & -1 & 1 & 0 \\
1 & -2 & 0 & -3 & 4 & a
\end{array}\right]
$$

### Swapping rows 1 and 3 (slide 43)

[00:38:32] [on screen: slide 43] The first entry of row one is $-2$. If there were a 1 in place of the $-2$, the row operations would become very easy; working with $-2$ means multiplying by $-2$ every time, which is a nuisance. So the instructor swaps row one and row three, $R_1 \leftrightarrow R_3$. The whole row moves, including its right-hand side entry: row three, $1, -2, 1, -1, 1 \mid 0$, comes to the top, and row one goes to the third place.

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
4 & -8 & 3 & -3 & 1 & 2 \\
-2 & 4 & -2 & -1 & 4 & -3 \\
1 & -2 & 0 & -3 & 4 & a
\end{array}\right]
$$

### Clearing the first column (slides 44 and 45)

[00:39:33] [on screen: slide 44] To make the entries below the first pivot zero, three operations are applied:

$$R_2 \to R_2 - 4R_1, \qquad R_3 \to R_3 + 2R_1, \qquad R_4 \to R_4 - R_1$$

[on screen: slide 45] These three operations reduce the matrix to

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
0 & 0 & -1 & 1 & -3 & 2 \\
0 & 0 & 0 & -3 & 6 & -3 \\
0 & 0 & -1 & -2 & 3 & a
\end{array}\right]
$$

[Note for the writer: the instructor does not read out the entries; checked here. $R_2 - 4R_1$: $4 - 4 = 0$, $-8 + 8 = 0$, $3 - 4 = -1$, $-3 + 4 = 1$, $1 - 4 = -3$, $2 - 0 = 2$. $R_3 + 2R_1$: $-2 + 2 = 0$, $4 - 4 = 0$, $-2 + 2 = 0$, $-1 - 2 = -3$, $4 + 2 = 6$, $-3 + 0 = -3$. $R_4 - R_1$: $0, 0, -1, -2, 3, a$. All agree with slide 45.]

### The staircase and the last row (slides 45 and 46)

[00:39:33] The first row has its pivot in column 1, the second row has its pivot in column 3, and the third row starts $0, 0, 0$ and has its non-zero leading element in column 4. [00:40:36] But the fourth row has its leading element in column 3, to the left of the third row's pivot. The instructor reminds the class that the pivots must follow only one direction, a staircase moving to the right; a leading element must not sit to the left of the one above it. To avoid that, one either swaps rows or makes that entry zero. He makes it zero, using the rows above: on the slide the operation is $R_4 \to R_4 - R_2 - R_3$.

[on screen: slide 46]

$$
\left[\begin{array}{ccccc|c}
1 & -2 & 1 & -1 & 1 & 0 \\
0 & 0 & -1 & 1 & -3 & 2 \\
0 & 0 & 0 & -3 & 6 & -3 \\
0 & 0 & 0 & 0 & 0 & a+1
\end{array}\right]
$$

[Note for the writer: checked. $R_4 - R_2 - R_3$: $-1 - (-1) - 0 = 0$, $-2 - 1 - (-3) = 0$, $3 - (-3) - 6 = 0$, and on the right $a - 2 - (-3) = a + 1$.]

### The rank of the coefficient matrix (slide 46)

[00:40:36] Now the first row has a non-zero leading element, the second row has one, the third row has one, and the fourth row has no non-zero element in the coefficient part. Columns 1, 3 and 4 are pivot columns [unclear: "pivot column, pivot column, and this is Q"]. So the rank of $A$ is the number of pivot columns, 3. Counting the other way gives the same: rows one, two and three are non-zero rows, and in row four every entry of $A$ is 0, so it is a zero row. $\rho(A) = 3$.

### What the rank means for this system

[00:41:38] For all possible solutions: a unique solution is not possible, because $\rho(A) = 3$ while there are five variables, $x_1, x_2, x_3, x_4, x_5$. The condition for many solutions is $\rho(A) = \rho(A \mid b)$ but not equal to the number of variables. If $\rho(A \mid b)$ is not 3, no solution exists. There is no possibility of a unique solution, because $\rho(A)$ is 3.

[The part ends here, mid-sentence; the next part continues with the value of $a$: the last entry $a + 1$ decides whether $\rho(A \mid b)$ is 3.]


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


## Part 4 of 6 (01:01:12 to 01:22:17)

This part finishes the Lecture 1 material with two worked examples of the Gauss-Jordan method for the inverse of a matrix: one $3 \times 3$ matrix that has an inverse, worked step by step, and one that does not. A student asks whether the determinant can be used instead. After a five-minute break (01:08:55 to 01:15:43) the instructor starts Lecture 2: why vector spaces matter (an image and a data set as matrices whose columns are vectors), what a binary operation is, with addition and subtraction on the natural numbers as the examples, and what a structure is. The worked examples are shown on a slide deck that is not in the sources (the instructor says it was shared in the last class); only the first two rows of the first matrix are written in the notebook, at the bottom of notes page 8 of the week 1 notebook. The vector space and binary operation material is not on any notes page in the sources: the week 2 notebook starts with groups, which come in part 5.

### Gauss-Jordan inverse: a matrix that has an inverse

[01:01:12] [on screen: a slide deck not in the sources, with the worked example; the first two rows, $1 \; -1 \; -2$ and $2 \; -3 \; -5$, are also at the bottom of notes page 8 of the week 1 notebook] The instructor sets the exercise: find the inverse of $A$ if it exists. For this example he confirms that $A^{-1}$ exists, and asks the class to find it. The matrix is

$$A = \begin{bmatrix} 1 & -1 & -2 \\ 2 & -3 & -5 \\ -1 & 3 & 5 \end{bmatrix}.$$

[Note for the writer: the third row is not read out; $-1 \; 3 \; 5$ is worked back from the step $R_3 \to R_3 + R_1$ below, where the instructor reads the results $0$, $2$, $3$. The whole calculation checks out with this row.]

He draws a vertical line, writes the whole of $A$ on its left, and, since $A$ is $3 \times 3$, writes the $3 \times 3$ identity matrix on its right:

$$[A \mid I_3] = \left[\begin{array}{ccc|ccc} 1 & -1 & -2 & 1 & 0 & 0 \\ 2 & -3 & -5 & 0 & 1 & 0 \\ -1 & 3 & 5 & 0 & 0 & 1 \end{array}\right].$$

[01:02:13] The $1$ in the top left corner is the pivot. Using it, the two entries below it ($2$ and $-1$) are made zero with $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 + R_1$. Each operation is applied to the whole row, on both sides of the line at the same time.

- $R_2 - 2R_1$: on the left $2 - 2 = 0$, $-3 + 2 = -1$, $-5 + 4 = -1$; on the right $0 - 2 = -2$, $1 - 0 = 1$, $0 - 0 = 0$.
- $R_3 + R_1$: on the left $-1 + 1 = 0$, $3 - 1 = 2$, $5 - 2 = 3$; on the right $0 + 1 = 1$, $0 + 0 = 0$, $1 + 0 = 1$.

$$\left[\begin{array}{ccc|ccc} 1 & -1 & -2 & 1 & 0 & 0 \\ 0 & -1 & -1 & -2 & 1 & 0 \\ 0 & 2 & 3 & 1 & 0 & 1 \end{array}\right]$$

[01:03:17] Before the next step he multiplies $R_2$ by $-1$ to make its entries positive: $-1, -1$ become $1, 1$, $-2$ becomes $2$, and $1$ becomes $-1$.

$$\left[\begin{array}{ccc|ccc} 1 & -1 & -2 & 1 & 0 & 0 \\ 0 & 1 & 1 & 2 & -1 & 0 \\ 0 & 2 & 3 & 1 & 0 & 1 \end{array}\right]$$

The $1$ in the middle of $R_2$ is now the key element (the pivot). The aim is to reach the identity matrix on the left, so the entries above and below it are made zero with $R_1 \to R_1 + R_2$ and $R_3 \to R_3 - 2R_2$. $R_2$ is not changed and is written as it is.

[01:04:17]

- $R_1 + R_2$: on the left $1 + 0 = 1$, $-1 + 1 = 0$, $-2 + 1 = -1$; on the right $1 + 2 = 3$, $0 - 1 = -1$, $0 + 0 = 0$.
- $R_3 - 2R_2$: on the left $2 - 2 = 0$ (and $0$ in the first place), $3 - 2 = 1$; on the right $1 - 4 = -3$, $0 - (-2) = 2$, $1 - 0 = 1$.

$$\left[\begin{array}{ccc|ccc} 1 & 0 & -1 & 3 & -1 & 0 \\ 0 & 1 & 1 & 2 & -1 & 0 \\ 0 & 0 & 1 & -3 & 2 & 1 \end{array}\right]$$

In the same way, the last pivot is used to make the two entries above it zero. The left side is then the identity matrix, and the other matrix, on the right, is the inverse of $A$. He reads it as $0, 1, 1$ / $5, -3, -1$ / $-3, 2, 1$ [heard: "011 and 5 - 3 - 1 - 2 one"]:

$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & 1 & 1 \\ 0 & 1 & 0 & 5 & -3 & -1 \\ 0 & 0 & 1 & -3 & 2 & 1 \end{array}\right], \qquad A^{-1} = \begin{bmatrix} 0 & 1 & 1 \\ 5 & -3 & -1 \\ -3 & 2 & 1 \end{bmatrix}.$$

When the left side becomes the identity matrix, the right side is the inverse. This procedure is called the Gauss-Jordan method.

[Note for the writer: the last step is not spoken; it is $R_1 \to R_1 + R_3$ (giving $1, 0, 0 \mid 0, 1, 1$) and $R_2 \to R_2 - R_3$ (giving $0, 1, 0 \mid 5, -3, -1$). The result is correct: $A A^{-1} = I_3$. For example, row 1 of $A$ times column 1 of $A^{-1}$ is $0 - 5 + 6 = 1$, and row 3 of $A$ times column 3 is $-1 - 3 + 5 = 1$; all off-diagonal products are $0$.]

### Logistics

[01:05:20] The slide deck with these examples was shared in the last class.

### Gauss-Jordan inverse: a matrix with no inverse

[01:05:20] [on screen: the same deck, not in the sources] A second problem: find the inverse of a given $3 \times 3$ matrix if it exists; otherwise it cannot be found. [unclear: the matrix is not read out] As before, the matrix is augmented with $I_3$ and the same row operations are applied. The first pivot makes the two entries below it zero, and the right side changes at the same time. Then the second pivot is used to make the entries above and below it zero.

[01:06:21] At this point the third diagonal entry should be $1$, but it is $0$. So the left side cannot be turned into the identity, and $A$ has no inverse. This is why the question says "if it exists". In the first problem the instructor had confirmed that the inverse exists; here it does not.

[Note for the writer: the matrix of this example is not in any source, so its steps cannot be checked. A zero where the last pivot should be means the matrix has fewer than 3 pivot columns, so its rank is less than 3 and $\det A = 0$, which fits the rule on notes page 8 of the week 1 notebook: the inverse exists if and only if $\det A \neq 0$, that is, all columns are pivot columns.]

With this, Lecture 1 is complete: this is the general procedure for finding the inverse of a matrix. The class takes a five-minute break before Lecture 2.

[Q] [01:07:28] A student asks about the second problem: if the question does not name a method, can they take the determinant directly to check whether the inverse exists?

[A] No. The instructor says they will not get marks, because this method is the one to follow in the examination. The scripts are evaluated by teaching assistants [heard: "LAs, TS"], not by the faculty, and they mark according to their instructions. The student confirms that only this method is to be followed [unclear: the student names the method, heard as "Gousebaig"; probably Gauss-Jordan]. The instructor agrees: the question states when this method is to be used.

### Why vector spaces: images and data sets as matrices

[01:15:43] [on screen: probably a Lecture 2 deck, not in the sources] After the break the instructor closes the Lecture 1 deck and starts Lecture 2.

[01:16:04] He recaps: Lecture 1 covered the solution of systems of linear equations, and the last session covered how to find the inverse of a matrix by row operations, using the row echelon form. Lecture 2 is about vector spaces, which he calls very interesting and very useful for every computer science branch.

His example is an image. An image is made of pixels; a pixel is the smallest element of a picture. In a black and white photo, $0$ stands for pure black and $1$ for pure white. Between them a pixel can be a little black, a little white, or deep black, depending on the scale, so the numbers vary from $0$ to $1$, or from $0$ to $255$ [heard: "zero to 250. Five", "0 to fifty-five"]. The $0$ to $255$ scale is generally used for colour pictures. For his example he takes $0$ to $9$ for black and white: $0$ is pure black, $9$ is pure white, and a value in between is a mix of black and white.

[01:17:06] When the picture is converted into these numbers it becomes a data set, and the data set is a matrix. Each column of that matrix is a vector. The same is true of any data set kept in rows and columns:

[01:18:10] it is a matrix, each column is called a feature, and the column is a feature vector. To understand how these columns behave, and to find which columns are redundant, vector spaces help a lot.

### What a vector space is, roughly

[01:18:10] Roughly speaking, a vector space is a space where vectors live [heard: "leave"]. Mathematically, it has to satisfy some properties: it must have a structure. A structure means it has some binary operation.

### Binary operations

[01:18:10] The binary operation is written with a general symbol, a circle with a cross in it, $\otimes$, read "circle cross". It can stand for addition, subtraction, division, multiplication, exponentiation or any other operation. [01:19:11] He compares this to the way a variable $x$ stands for numbers such as $1, 2, 3$: in the same way $\otimes$ stands for any operation.

Example: let $N = \{1, 2, 3, \dots\}$ be the set of natural numbers, and take $\otimes$ to be addition, $+$. [01:20:15] Take any two natural numbers, for example $a = 11$ and $b = 5$. Then $11 + 5 = 16$, and $16$ is also a natural number. Whenever two natural numbers are added the result is a natural number, so $+$ is a binary operation on $N$.

[01:20:37] Now take $\otimes$ to be subtraction, $-$. [Instructor asks] Is $-$ a binary operation on $N$? To decide, use the same test that was used for $+$: take any two elements of the set, apply the operation, and check that the result is again an element of the set.

[01:21:37] With $11$ and $5$: $11 - 5 = 6$, and $6 \in N$. But reversing them, $5 - 11 = -6$. [Instructor asks] Is $-6$ in $N$ [heard: "Is minus 16 in belongs to the CM?"]?

[Class] [01:22:16] No.

[01:22:17] Only the natural numbers $1, 2, 3, \dots$ belong to $N$; negative numbers do not. Another example: for addition, $2 + 2 = 4 \in N$, but $2 - 2 = 0$, which is not in $N$. So subtraction is not a binary operation on $N$.

[Note for the writer: the instructor says "one, two, three, zero" while listing the natural numbers, but then uses $0 \notin N$ in the $2 - 2$ example. On notes page 1 of the week 2 notebook he writes $N = \{1, 2, \dots\}$ and, separately, $N_0 = \{0, 1, 2, \dots\}$, so in this course $0$ is not a natural number. The example $5 - 11 = -6 \notin N$ is the clearer one.]

Definition: an operation is a binary operation on a set if, for any two elements (operands) of the set, the result of the operation also belongs to that set. Otherwise it is not a binary operation. A set together with its binary operation (or operations) is called a structure. Using this, the vector space will be defined. (The part ends here; the next part starts with groups, which lead to vector spaces.)


## Part 5 of 6 (01:23:22 to 01:41:02)

This part defines a group, the step the instructor takes before defining a vector space. He gives the four group properties (closure, associativity, a neutral or identity element, an inverse element) and a fifth, the abelian property, testing the identity and inverse properties on the natural numbers $\mathbb{N}$ and on $\mathbb{N}_0 = \{0, 1, 2, \dots\}$. He then works through the first exercise, showing that the integers under addition, $(\mathbb{Z}, +)$, form an abelian group, answers students' questions on how this will be asked in the exam, and starts the second exercise, whether $(\mathbb{N}_0, +)$ is a group. The screen shows the week 2 notebook throughout: week 2 notes page 1 (`week-02/working_folder/notes/slide-01.png`, headed "Lect 2: 15/11/26"), and at the end the top of week 2 notes page 2. No slide of the Lecture 1 deck is on screen. The instructor calling on a student by name and a stray remark from a student are left out.

### Why groups come before vector spaces

[01:23:22] Before defining the vector space, the class has to talk about groups: the group concept is what leads to vector spaces. A group is not just any collection of objects. A collection is called a group only when it satisfies certain properties.

[01:24:13] Group theory is essential in several areas of computer science, especially cryptography, and also fields such as computer graphics. In cryptography the group concepts are very important.

### The four group properties (week 2 notes page 1)

[01:24:13] The instructor recalls the binary operation from just before (the end of part 4): combining two elements of a set must give an element of the same set. In a group this is called the **closure** property [heard: "closer"]. Closure means: take any two elements of the set $G$, perform the operation on them, written $\otimes$ [heard: "circle cross"], and the result must belong to $G$.

[01:24:13] **Associativity.** Take three elements $x, y, z$. First perform the operation on $x$ and $y$, and operate the result with $z$. [01:25:16] Alternatively, first perform the operation on $y$ and $z$, and operate the result with $x$. Whichever way it is done, the result does not change. With addition: adding $a$ and $b$ first and then $c$ gives the same result as adding $b + c$ first and then adding $a$. The instructor describes this as the bracket being moved between the elements without the result changing.

[Note for the writer: at 01:25:16 the instructor also says that associativity means "the operation can be interchanged" between the elements. Changing the order of the elements is commutativity, the fifth (abelian) property below. Associativity is only about where the brackets go: $(a \otimes b) \otimes c = a \otimes (b \otimes c)$, with $a, b, c$ kept in the same order.]

[01:25:16] **Neutral element.** [Instructor asks] With respect to addition, which number must be added to $a$ to get $a$ itself? [01:26:16] He asks again and invites the class to unmute and answer. [01:26:59] [Class] A student starts to reply [unclear]. [01:27:01] The instructor gives the answer: zero. For multiplication, $a$ has to be multiplied by some number to get $a$ itself, and that number is 1. So 0 in the case of addition and 1 in the case of multiplication are the **neutral elements**. In general the neutral element is written $e$: it may be 0, it may be 1, or something else depending on the operation. The element $e$ must come from the set $G$ itself, and it must work for every element: $x \otimes e = x$ for all $x \in G$. When the operation is addition, $a + e = a$; when it is multiplication, $a \cdot e = a$. This element is also called the **identity element**.

[Note for the writer: at 01:27:01 the instructor says "here that element is 0, here the element is 0" for both cases; from what he said just before, the second is 1 (the identity for multiplication).]

[01:27:01] **Inverse element.** For addition the identity element is 0, so for each $a$, $a$ plus something should equal the identity element. [01:28:01] For multiplication, $a$ times something should equal the identity element.

[01:28:35] The instructor now writes the definition on the notebook page headed Lecture 2 [heard: "Lecture tool"] (week 2 notes page 1). Let $G$ be a non-empty set, $G \neq \{\}$, meaning $G$ has some elements.

1. **Closure:** take any two elements of $G$, apply the operation, and the result is also in $G$: $a, b \in G \Rightarrow a \otimes b \in G$.
2. **Associativity:** take three elements $a, b, c$ (or $x, y, z$). Bracket $a$ and $b$ [heard: "Rock it on the ab"] and operate with $c$, or operate $a$ with the result of $b \otimes c$: the result is equal. $a, b, c \in G \Rightarrow (a \otimes b) \otimes c = a \otimes (b \otimes c)$.
3. **Neutral or identity element** (the instructor stresses this one is very important). [01:29:39] $G$ may have a few elements or many. Whatever the operation, there must be a certain element such that performing the operation of any element $a$ with it gives the same $a$. That element is called $e$, and $e$ must also belong to $G$: there is $e \in G$ with $a \otimes e = a$ for all $a \in G$.
4. **Inverse element:** for an element $a \in G$ there exists another element $b \in G$ such that $a \otimes b = e$.

[Note for the writer: the notebook and the lecture give the identity and inverse one-sided, $a \otimes e = a$ and $a \otimes b = e$. The standard definition asks for both sides: $a \otimes e = e \otimes a = a$ and $a \otimes b = b \otimes a = e$. For the commutative examples in this lecture ($+$ and $\cdot$ on numbers) the two are the same.]

### Testing the identity and inverse on the natural numbers (week 2 notes page 1)

[01:29:39] Example: the set of natural numbers $\mathbb{N} = \{1, 2, 3, \dots\}$ with the operation $+$. Take a number $a$. The number that must be added to $a$ to get $a$ is 0, since $a + 0 = a$. But 0 does not belong to $\mathbb{N}$: the natural numbers start at 1. So the neutral element does not exist in $\mathbb{N}$, [01:30:48] and the identity property [heard: "duty element"] fails for $\mathbb{N}$ under plus [heard: "place"].

[01:30:48] The fourth condition is the inverse element [heard: "universal element"]. Still with the operation plus, the instructor now includes 0 with the natural numbers and calls this set $\mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$ [heard: "N naught", "North"]. Now 0 is present, and it is the identity element. Take 2: some element has to be added to 2 to get the identity element 0, so the element added must be $-2$, since $2 + (-2) = 0$. If $-2$ belongs to $\mathbb{N}_0$, the inverse element exists. [01:31:50] If $-2$ is not in $\mathbb{N}_0$, the inverse property does not hold for $\mathbb{N}_0$. Negative numbers do not belong to $\mathbb{N}_0$, so the inverse property fails: $-2 \notin \mathbb{N}_0$.

[01:31:50] The inverse belongs to each element separately: for 2 the inverse is $-2$, for 3 it is $-3$, for 4 it is $-4$. Each element has its own inverse. The identity element is different: there is only one identity element for all the elements. The instructor adds that it may be any number (two, three, four), but there is only one.

[Note for the writer: the point to keep is that one identity element serves every element of the group, while each element has its own inverse. "It may be any number" should be read as "it depends on the set and the operation" (0 for addition, 1 for multiplication); for a given group and operation it is a fixed element, not a free choice.]

[01:31:50] He restates the inverse property: for an element $a \in G$ there should exist another element $b \in G$ such that [01:32:52] $a \otimes b$ is the identity element. Then $b$ is called the inverse element of $a$.

### Groups and abelian groups (week 2 notes page 1)

[01:32:52] A set $G$ with an operation $\otimes$, written $(G, \otimes)$, that satisfies properties (i) to (iv) is called a **group**.

[01:32:52] There is a fifth property, the **abelian property**: performing $a \otimes b$ or $b \otimes a$ gives the same result, $a \otimes b = b \otimes a$. A group that also has this extra property is called an **abelian group**.

### Exercise 1: $(\mathbb{Z}, +)$ is an abelian group (week 2 notes pages 1 and 2)

[01:32:52] The instructor writes the exercise: show that $(\mathbb{Z}, +)$ is an abelian group. [01:33:54] $\mathbb{Z}$ is the set of integers: the negative integers, zero and the positive integers [heard: "negative naturals. Zero positive initial"], $\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, \dots\}$. The operation is $\otimes = +$.

[01:33:54] [Instructor asks] Is this closed under addition, yes or no, and why? He asks the class to talk.

[Q] [01:34:37] A student says they do not understand the question.

[A] [01:34:41] The task is to check whether $(\mathbb{Z}, +)$ is a group, and in fact to show that it is an abelian group. That means checking all five conditions: closure, associativity, neutral element, inverse [heard: "universe"] and the abelian property.

[01:34:41] **(i) Closure.** [Instructor asks] Take any two integers and add them: is the result an integer or some other number? [01:35:43] [Class] A student answers: an integer. [01:35:44] The instructor agrees: integer only. Take any two integers $a, b \in \mathbb{Z}$; then $a + b \in \mathbb{Z}$. Therefore $\mathbb{Z}$ is closed under $+$ [heard: "Ajit is closer"].

[01:35:44] **(ii) Associativity.** Take any three integers $a, b, c$ and add them in either grouping: the result does not change, $(a + b) + c = a + (b + c)$. The students can take any three integers and check. So associativity is satisfied.

[01:35:44] **(iii) Neutral or identity element.** [01:36:47] [Instructor asks] For every $a \in \mathbb{Z}$, what must be added to $a$ so that $a$ does not change? [01:37:02] [Class] A student answers zero [heard: "Minus 0"]. [01:37:04] The instructor says the next thing is to check whether 0 belongs to $\mathbb{Z}$. [01:37:11] [Class] A student says yes. [01:37:12] 0 is in $\mathbb{Z}$, so $a + 0 = a$ for all $a \in \mathbb{Z}$ with $0 \in \mathbb{Z}$: the neutral element exists in $\mathbb{Z}$, and this property is satisfied.

[01:37:12] **(iv) Inverse.** (week 2 notes page 2) For $a \in \mathbb{Z}$, some element must be added to get the neutral element, which is 0. For $a$ that element is $-a$: $a + (-a) = 0$. When $a$ is 2, $-2$ is added; when $a$ is $-3$, 3 is added. Now verify whether $-a$ belongs to $\mathbb{Z}$. [01:38:01] [Class] A student says it belongs to $\mathbb{Z}$ [heard: "the Dbms"]. [01:38:03] $-a \in \mathbb{Z}$: for each $a \in \mathbb{Z}$ there exists $-a \in \mathbb{Z}$. So the inverse property is satisfied.

[01:38:03] **(v) Abelian property** [heard: "50 property"]. Take any two integers and compute $a + b$ and $b + a$: does the result change? [Instructor asks] Take $-10$ and $2$: is $-10 + 2$ the same as $2 + (-10)$? [01:38:46] [Class] A student says it is the same. [01:38:47] The result is the same: addition can be done as $a + b$ or as $b + a$ without changing the result. So for all $a, b \in \mathbb{Z}$, $a + b = b + a$, and therefore $(\mathbb{Z}, +)$ is an abelian group.

[Check: $-10 + 2 = -8$ and $2 + (-10) = -8$. Correct.]

[Q] [01:39:10] A student asks whether, in the exam, they will be given $\mathbb{Z}$ and have to check that it satisfies all five conditions.

[A] [01:39:20] Yes, the conditions have to be verified.

### Exercise 2: is $(\mathbb{N}_0, +)$ a group? (week 2 notes page 2)

[01:39:20] The second question: $\mathbb{N}_0 = \{0, 1, 2, 3, \dots\}$, from zero through the positive integers. Is it a group under addition? The class has to verify. First, closure: take any two elements of $\mathbb{N}_0$ and add them; the result should be in $\mathbb{N}_0$ only.

[Note for the writer: at 01:39:20 the instructor says "take any two real numbers"; he means any two elements of $\mathbb{N}_0$, and corrects himself to natural numbers in the same sentence.]

[Q] [01:40:21] A student asks whether the question will say that the group is under addition or under multiplication.

[A] [01:40:33] Yes: in the examination the question will be asked exactly this way, giving the set and saying "check whether this is a group under the operation plus". [01:40:39] The student checks that the operation is also given. [01:40:41] The instructor confirms. Without the operation given, some students might take addition, some multiplication, some subtraction, and the answer must be the same for everybody. [01:40:57] The student confirms that for this question they check addition.

[01:41:02] For addition, is $\mathbb{N}_0$ a group? To verify it, the first thing to establish is closure. On the notebook (week 2 notes page 2) the instructor has written: Q2: $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ is a group under $+$; (i) closure: $a, b \in \mathbb{N}_0 \Rightarrow a + b \in \mathbb{N}_0$.

[The part ends here, at 01:41:02, mid-way through Exercise 2: closure for $\mathbb{N}_0$ has just been stated. The remaining properties (associativity, neutral element, and the failing inverse) follow in part 6.]


## Part 6 of 6 (01:41:23 to 02:07:26)

This part finishes the group examples, then defines a vector space. The instructor completes question 2, showing that $(\mathbb{N}_0, +)$ is not a group because inverses are missing, and works question 3, showing that $(\mathbb{Z}, \cdot)$ is not a group for the same reason. He then defines a vector space from an abelian group plus three properties of scalar multiplication (eight properties in all), explains what a vector is with arrows in the plane, polynomials and column vectors, ties column vectors to the feature columns of a data set, and proves that $\mathbb{R}^n$ is a vector space; he says the set of $m \times n$ matrices is one too. The part ends with plans for an extra class and the sharing of the day's notes. On screen: notes page 2 (from question 2 onward) and notes page 3 of the week 2 notebook (`notes.pdf`), and a slide deck for lecture 2 that is not in the sources, which holds the definition of a vector space and the proofs for $\mathbb{R}^n$ and for matrices [on screen: the lecture 2 deck].

[Note for the writer: the two notebook folders in `working_folder` appear to be swapped. The PDF `notes-on-the-day.pdf` has three written pages (pages 1 to 3, lecture 2), and `notes.pdf` has seven (pages 4 to 7 were written in lecture 3, headed "Lect 02 cont...d, 21/11/26"). In `working_folder`, `notes/` holds three pages and `notes-on-the-day/` holds seven, which is the other way round. Also, the PNGs have transparent backgrounds with no visible ink when viewed directly; this part was read from the PDFs rendered on white.]

### Question 2: is $(\mathbb{N}_0, +)$ a group? (the end of the check)

[01:41:26] [on screen: notes page 2, question 2: $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ is a group under $+$] Closure was checked at the end of part 5. For associativity: take any three numbers in $\mathbb{N}_0$; however they are added, the result does not change, so $(a+b)+c = a+(b+c)$ and associativity holds.

Third, the neutral element. For every $a \in \mathbb{N}_0$, under the operation $+$, the element that leaves $a$ unchanged is $0$: $a + 0 = a$. And $0$ belongs to $\mathbb{N}_0$. [01:41:53] A student agrees that it belongs. [01:41:58] So the neutral element exists.

[01:42:02] Fourth, the inverse. For $a \in \mathbb{N}_0$, some element must be added to get the neutral element $0$.

[Instructor asks] [01:42:14] What must be added? [Class] [01:42:16] A student answers: minus $a$.

[01:42:17] So $a + (-a) = 0$. [Instructor asks] Does $-a$ belong to $\mathbb{N}_0$? [Class] [01:42:18] A student says it does not.

[01:42:21] $-a \notin \mathbb{N}_0$, so the inverse condition fails, and therefore $(\mathbb{N}_0, +)$ is not a group. [01:42:34] Since it is not a group, there is no need to check the fifth condition (commutativity).

### Question 3: is $(\mathbb{Z}, \cdot)$ a group?

[01:42:34] [on screen: notes page 2, question 3: $(\mathbb{Z}, \cdot)$ is a group] One more problem: $\mathbb{Z}$, the set of integers [heard: "set of indices"], with the operation dot.

[Q] [01:42:54] A student asks whether the dot means multiplication.

[A] [01:42:56] Yes, multiplication.

[01:42:56] $\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$, and the operation is multiplication.

1. **Closure.** Take any two integers $a, b \in \mathbb{Z}$ and multiply them: is $a \cdot b$ an integer or something else? For example, $(-6) \times 3 = -18$, and $-18$ is in the set. [01:43:56] Any two integers multiplied give an integer, so closure holds.
2. **Associativity.** Take three elements. First multiply $a$ and $b$ and then multiply by $c$; or first multiply $b$ and $c$ and then multiply by $a$. [Instructor asks] Does the result change? [Class] [01:44:27] A student says it is the same. [01:44:29] So $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ and associativity holds.
3. **Identity (neutral element).** The operation is multiplication, so $a$ times something must give back the same $a$. That element is $1$: $a \cdot 1 = a$. [01:44:52] The class answers one. [01:44:57] [Instructor asks] Does $1$ belong to $\mathbb{Z}$? [Class] [01:45:02] Yes. [01:45:03] So the neutral element exists.
4. **Inverse.** Whatever element is taken, it must be multiplied by some other element to get the identity element, which is $1$. That other element is called the inverse of the first. [Instructor asks] What is it here? [Class] [01:45:33] A student answers $1/a$ [heard: "Mumbai", "one bye"]. [01:45:37] So $a \cdot \frac{1}{a} = 1$; for $2$ the inverse would be $\frac{1}{2}$. [Instructor asks] Does $\frac{1}{2}$ belong to $\mathbb{Z}$? [Class] [01:45:44] No. [01:45:45] So $\frac{1}{a} \notin \mathbb{Z}$, the inverse does not exist, the fourth property fails, and $(\mathbb{Z}, \cdot)$ is not a group.

This is how one checks whether a set with an operation is a group.

[Note for the writer: strictly, $\frac{1}{a}$ is an integer for $a = 1$ and $a = -1$, and $0$ has no inverse at all. One element without an inverse in $\mathbb{Z}$ (such as $2$) is enough to show the property fails, which is what the example with $2$ does.]

### The definition of a vector space

[01:45:45] Next the instructor defines a vector space, using the definition of an abelian group. As he said earlier, a vector space is a space where vectors live.

[01:46:07] [on screen: the lecture 2 deck, the definition of a real-valued vector space] Take a set $V$ with some elements. On $V$ two operations are applied: $+$ and $\cdot$. The $+$ is called the inner operation, and the $\cdot$ (multiplication by a real number) is called the outer operation. With respect to the inner operation, $(V, +)$ must be an abelian group, as just seen. With respect to the outer operation $\cdot$, three properties must hold: distributivity, associativity, and the existence of a neutral element.

[01:47:08] **Distributivity.** For a real number $\lambda$ and two vectors $x, y$:

$$\lambda \cdot (x + y) = \lambda \cdot x + \lambda \cdot y$$

[heard: "lambda X into lambda Y"]. The instructor calls this the left distributivity. The other (right) distributivity, for real numbers $\lambda, \psi$:

$$(\lambda + \psi) \cdot x = \lambda \cdot x + \psi \cdot x$$

**Associativity.** Take two real numbers. Multiplying the vector first by $\psi$ and then by $\lambda$ gives the same as multiplying it by the product $\lambda\psi$, with the bracket moved:

$$\lambda \cdot (\psi \cdot x) = (\lambda \psi) \cdot x$$

[01:47:51] It is like the earlier case $a(bc) = (ab)c$: if the two results are the same, associativity holds. Here $x, y$ are vectors and $\lambda, \psi$ are real numbers.

**Neutral element.** The neutral element is $1$. Multiplying a vector by a number should give the same vector, so that number must be $1$: $1 \cdot x = x$.

[01:48:48] So, for an abelian group there are five properties: closure, associativity, identity, inverse, and the abelian (commutative) property. Along with these, scalar multiplication adds three more: distributivity, associativity, and the neutral element. If $V$ satisfies these eight properties, it is called a vector space; otherwise it is not.

### What a vector is

[01:48:48] Before the example, the instructor defines a vector. [Instructor asks] What is a vector, as the class has met it so far? [Class] [01:49:43] A student says: a column. [01:49:51] Another says they do not know.

[01:49:53] In physics, from graduation, a vector is a physical quantity with a direction and a magnitude. [01:50:12] [on screen: notes page 2, bottom, the point $(2, 3)$ drawn with an arrow from the origin $O$] Mathematically: take the point $(2, 3)$ and the origin $O$; along the $x$ axis it is $2$, along the $y$ axis it is $3$. The vector $\overline{OR}$ to that point is $2\hat{i}$ along the $x$ axis plus $3\hat{j}$ along the $y$ axis, with $\hat{i}$ and $\hat{j}$ the unit vectors:

$$\overline{OR} = 2\hat{i} + 3\hat{j}$$

[01:50:28] [on screen: notes page 3, top] The point $(2, 3)$ is written as $2\hat{i} + 3\hat{j}$: $2$ is the $x$ component and $3$ the $y$ component. It can also be written as a column, the column vector

$$\begin{bmatrix} 2 \\ 3 \end{bmatrix}$$

These are vectors too. And not only these: polynomials can also be vectors.

[01:50:28] Why call them vectors? Take $\bar{a} = \hat{i} + \hat{j}$ and $\bar{b} = \hat{i} - \hat{j}$ [on screen: notes page 3 writes $\bar{b} = 2\hat{i} - \hat{j}$]. [01:51:39] Adding $\hat{i}$ components and $\hat{j}$ components gives

$$\bar{a} + \bar{b} = (\hat{i} + \hat{j}) + (2\hat{i} - \hat{j}) = 3\hat{i} + 0\hat{j},$$

which is again a vector. Multiplying $\bar{a}$ by $\lambda$ gives $\lambda \bar{a} = \lambda(\hat{i} + \hat{j}) = \lambda\hat{i} + \lambda\hat{j}$, again a vector.

[Note for the writer: the instructor says $\bar{b} = \hat{i} - \hat{j}$, but the notebook has $\bar{b} = 2\hat{i} - \hat{j}$. Only the written one gives $3\hat{i} + 0\hat{j}$; with $\bar{b} = \hat{i} - \hat{j}$ the sum would be $2\hat{i} + 0\hat{j}$.]

[01:52:05] [on screen: notes page 3, a drawing of a collection (an oval) of objects, with arrows showing $\bar{a}$, $\bar{b}$, $\bar{a} + \bar{b}$ and $\lambda\bar{a}$ all landing inside it] Taking these two things together: there is a collection with some objects in it. Earlier the objects were $\bar{a}$ and $\bar{b}$, arrows. Now take some other kind of object. Take two objects from the collection; if $a + b$ belongs to the same kind of objects, and scalar multiplication also stays in the collection, then the objects in the collection are called vectors.

**Polynomials.** [01:52:05] [on screen: notes page 3, "For example"] Take

$$a = 2x^2 + 3x + 2, \qquad b = x - 3.$$

[01:53:08] Here the collection holds only quadratic expressions. Adding: there is no $x^2$ in $b$, so $2x^2$ stays; $3x + x = 4x$; $2 - 3 = -1$:

$$a + b = 2x^2 + 4x - 1,$$

again quadratic, so it belongs to the same collection. Multiplying $a$ by a scalar $\lambda$, say $\lambda = 3$:

$$3(2x^2 + 3x + 2) = 6x^2 + 9x + 6$$

[heard: "90 X"], again a quadratic polynomial. [01:54:10] Adding polynomials gives the same kind of polynomial, and multiplying by a number gives the same kind of object, so polynomials are vectors too.

[Note for the writer: the arithmetic is right. Strictly, the collection that works is the polynomials of degree at most 2 (with real coefficients), and the instructor's own $b = x - 3$ is of degree 1. Polynomials of exactly degree 2 are not closed: $x^2 + (-x^2) = 0$, and $0 \cdot a = 0$, neither of which is quadratic.]

**Two-component and three-component columns.** [01:54:10] [on screen: notes page 3]

$$\begin{bmatrix} 2 \\ 3 \end{bmatrix} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}, \qquad \lambda \begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 2\lambda \\ 3\lambda \end{bmatrix}$$

The result again has two components. Here the objects are only two-component vectors; the instructor draws them as a collection beside the $x$ and $y$ axes. If the objects are three-component vectors, there are three dimensions, $x$, $y$ and $z$ [on screen: notes page 3, a collection of three-component columns beside $x$, $y$, $z$ axes], and they also become vectors.

### Why this matters for data

[01:55:12] [on screen: notes page 3, a table with arrows pointing down its columns] This representation is useful because, as said in lecture 1 (the feature columns of a data set), the columns of a data set are column vectors. A column may have two components, or three (three dimensions $x$, $y$, $z$), or $n$ components $x_1, x_2, \dots, x_n$. Using the transpose, the column can be written as a row vector:

$$\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}^{T} = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}, \quad \text{or as } (x_1, x_2, \dots, x_n).$$

Likewise the point $(2, 3)$ can be put as a column vector. Sometimes, for convenience, the row structure is used, but most of the time the course will write $(2, 3)$.

### Eight properties in all

[01:56:14] [on screen: notes page 3, bottom: $(V, +)$ abelian, 5; $(V, \cdot)$: distributivity, associativity, identity, 3; together 8, so $(V, +, \cdot)$ is a vector space] This is the concept of vectors. All the vectors living together is called a vector space, and it must satisfy the eight properties: $(V, +)$ abelian, five properties; with respect to $(V, \cdot)$, distributivity, associativity and identity (neutral element), three properties. Then $(V, +, \cdot)$ is called a vector space.

[Q] [01:57:04] A student asks how this works, since some properties seem to be common: the five properties include a neutral element (identity), and the three also include an identity.

[A] [01:57:17] The identity among the five is with respect to $+$, and with respect to $+$ the identity is $0$. With respect to multiplication the identity is $1$. [on screen: notes page 3, bottom: $a + (0) = a$ and $a \cdot (1)$] The instructor calls it a good question.

### Proof that $\mathbb{R}^n$ is a vector space

[01:57:28] [on screen: the lecture 2 deck, the example of $n$-tuples] $x$ is a column vector with $n$ components and $y$ is another with $n$ components. Addition is component by component: the first element added to the first, the second to the second, and so on to the $n$th [heard: "entanglement"]. Scalar multiplication multiplies every component by $\lambda$:

$$x + y = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} + \begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix} = \begin{bmatrix} x_1 + y_1 \\ x_2 + y_2 \\ \vdots \\ x_n + y_n \end{bmatrix}, \qquad \lambda \cdot x = \begin{bmatrix} \lambda x_1 \\ \lambda x_2 \\ \vdots \\ \lambda x_n \end{bmatrix}$$

With two components $x$ and $y$, the vector belongs to $\mathbb{R}^2$: the $x$ axis and the $y$ axis. With three components $x, y, z$, it belongs to $\mathbb{R}^3$: three directions. [01:58:29] With $n$ components it belongs to $\mathbb{R}^n$ [heard: "R power M"]. $\mathbb{R}^n$ means the $n$-dimensional space: all vectors with $n$ components lie in $\mathbb{R}^n$. The task is to show that $\mathbb{R}^n$, with this addition and scalar multiplication, is a vector space. The deck states it as: consider the $n$-tuples [heard: "N double"] $\mathbb{R}^n$, and define vector addition $+$ and scalar multiplication $\cdot$ as above.

[01:59:30] To prove it is a vector space, $(\mathbb{R}^n, +)$ must satisfy the five properties (be an abelian group), and scalar multiplication must satisfy the three.

1. **Closure.** Add any two vectors with $n$ components: the result also has $n$ components, so it belongs to $\mathbb{R}^n$. Closure holds.
2. **Associativity.** First add $y$ and $z$, then add $x$: $x + (y + z)$. Each component, $x_1, y_1, z_1$ and so on, is a real number, [02:00:30] and real numbers can be added in any order: first $x$ and $y$, then $z$. So the brackets can be moved, component by component, and $x + (y + z) = (x + y) + z$. Associativity holds.
3. **Identity.** Clearly $\bar{0} = (0, 0, \dots, 0)$, $n$ zeros, is the identity element: $\bar{x} + \bar{0} = \bar{x}$, and $\bar{0} \in \mathbb{R}^n$.
4. **Inverse.** For $x = (x_1, x_2, \dots, x_n)$ the inverse is $-x = (-x_1, -x_2, \dots, -x_n)$. These are real numbers too, so $-x \in \mathbb{R}^n$ and the inverse exists. [02:01:32] Four properties are satisfied.
5. **Abelian.** Add $x$ and $y$. The components $x_1, x_2, \dots, y_1, y_2, \dots, y_n$ are real numbers, and real numbers can be added either way, $a + b = b + a$. So component by component $x_i + y_i = y_i + x_i$, and $x + y = y + x$. So $(\mathbb{R}^n, +)$ is abelian [heard: "a billion"].

**Distributivity.** For a real number $\lambda$ and two vectors, prove $\lambda \cdot (\bar{x} + \bar{y}) = \lambda \cdot \bar{x} + \lambda \cdot \bar{y}$ (and then the other one). $\bar{x} + \bar{y}$ is the addition already written. [02:02:35] By the definition of scalar multiplication, each component is multiplied by $\lambda$. Then separate the $x$ terms and the $y$ terms and take $\lambda$ common from each:

$$\lambda \cdot (\bar{x} + \bar{y}) = \begin{bmatrix} \lambda(x_1 + y_1) \\ \vdots \\ \lambda(x_n + y_n) \end{bmatrix} = \begin{bmatrix} \lambda x_1 + \lambda y_1 \\ \vdots \\ \lambda x_n + \lambda y_n \end{bmatrix} = \lambda \begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} + \lambda \begin{bmatrix} y_1 \\ \vdots \\ y_n \end{bmatrix} = \lambda \cdot \bar{x} + \lambda \cdot \bar{y}$$

The second distributivity, $(\lambda + \psi) \cdot \bar{x} = \lambda \cdot \bar{x} + \psi \cdot \bar{x}$, is proved the same way.

**Associativity.** With two scalars and one vector, $\lambda \cdot (\psi \cdot \bar{x}) = (\lambda\psi) \cdot \bar{x}$; this can be proved very easily the same way.

**Neutral element.** For a vector $\bar{x}$ the neutral element is $1$, which belongs to the real numbers: $1 \cdot \bar{x} = \bar{x}$.

All eight properties are satisfied, therefore it is an abelian group; [02:03:35] the instructor corrects himself: it is a vector space.

### The $m \times n$ matrices form a vector space

[02:03:35] [on screen: the lecture 2 deck, the set of $m \times n$ matrices with matrix addition and scalar multiplication] The set of all $m \times n$ matrices ($m$ rows and $n$ columns), with the addition and scalar multiplication defined there, can be proved to be a vector space in the same way. It satisfies closure and associativity; the identity is the zero matrix, all entries $0$ [the instructor calls it the identity matrix]; the inverse of $A$ is $-A$, with the negatives of the entries; and $A + B = B + A$, so it is abelian. The remaining properties can be proved too.

[02:03:35] He adds a remark: for multiplication of matrices, in general $AB \neq BA$, but $A + B = B + A$ holds every time for matrix addition.

[Note for the writer: the identity element for matrix addition is the zero matrix $0_{m \times n}$, not the identity matrix $I$. The instructor says "identity matrix" while meaning the additive identity, which he describes as the matrix of zeros.]

[02:04:37] So the two examples considered, the set of $n$-component vectors $\mathbb{R}^n$ and the set of matrices, both satisfy the properties: they are vector spaces.

### Extra class and the day's notes

- [02:04:37] The instructor proposes an extra class on a weekday evening, after 7 or 7:30 pm, because from this week the class has assignments and quizzes [heard: "pieces"] to attend, and asking students to write the examination without covering the syllabus would be wrong. He will mail the operations team and ask for one extra class on Tuesday, Thursday or Friday; Monday and Wednesday he has fixed meetings. Students say they can attend after office.

[Q] [02:06:02] A student asks whether it would be just one day, since their office ends at 9 pm.

[A] [02:06:14] Only one day, not every day.

[Q] [02:06:20] A student asks that it be scheduled early, so they can plan to come.

[A] [02:06:33] The instructor will inform them: whenever he schedules it, a mail will be sent, so they will come to know.

- [02:06:51] The instructor shares what he wrote today for reference: two documents, "Lecture 1 continued" and "Lecture 2". He says they are short but important, and asks the class to go through them.

[Q] [02:07:21] A student says another lecture has already started and asks whether they can leave.

[A] [02:07:24] Yes, they can go; there is no need to stay.

The part ends here, at the end of the lecture.


