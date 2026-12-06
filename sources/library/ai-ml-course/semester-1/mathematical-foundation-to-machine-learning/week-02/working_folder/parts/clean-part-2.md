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
