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
