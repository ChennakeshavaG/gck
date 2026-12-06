## Part 2 of 6 (00:22:15 to 00:44:03)

This part finishes the vector space material carried over from lecture 2, written on notes page 5 and the top of notes page 6 of the week 2 notebook (`week-02/working_folder/notes/slide-05.png` and `slide-06.png`, pages added in this lecture). The instructor proves that the solution set of a homogeneous linear system $A\mathbf{x} = \mathbf{0}$ (the null space) is a subspace of $\mathbb{R}^n$, shows why the solution set of $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \neq \mathbf{0}$ is not, and notes the trivial subspaces. He then defines a linear combination and linear independence and dependence, works two small examples in $\mathbb{R}^2$, and shows how Gaussian elimination tells which columns (features) are independent and which are redundant, with two matrix examples whose working is not in the notebook pages. The part ends as he starts on new vectors built from $k$ independent vectors.

### The null space is a subspace of R^n

[00:22:15] [on screen: notes page 5 of the week 2 notebook] The theorem on the page: the solution set of a homogeneous linear system $A\mathbf{x} = \mathbf{0}$ with $n$ unknowns $\mathbf{x} = [x_1, x_2, \ldots, x_n]^T$ is a subspace of $\mathbb{R}^n$.

[Instructor asks] [00:22:15] How many components does $\mathbf{x}$ have here?

[Class] [00:22:20] $n$ components [heard: "ten components"].

[00:22:21] The instructor explains that the power of $\mathbb{R}$ depends on the number of components: with two components the solutions live in $\mathbb{R}^2$, with three in $\mathbb{R}^3$, and with $n$ in $\mathbb{R}^n$. This is what is to be proved.

Proof. The given homogeneous linear system is $A\mathbf{x} = \mathbf{0}$. If $\mathbf{x}_1$ is a solution, it has to satisfy the equation, so $A\mathbf{x}_1 = \mathbf{0}$. He gives a one-line reminder of what "a solution satisfies the equation" means: for $x + 2 = 0$, the solution is $x = -2$, and substituting $-2$ gives $0 = 0$. In the same way, replacing $\mathbf{x}$ by $\mathbf{x}_1$ must give zero. [00:23:21] If $\mathbf{x}_2$ is also a solution, then $A\mathbf{x}_2 = \mathbf{0}$.

The set in question is

$$
U = \{\mathbf{x} \mid A\mathbf{x} = \mathbf{0}\},
$$

the set of all vectors that solve the system. Take $\mathbf{x}_1, \mathbf{x}_2 \in U$. The first thing to check is whether $\mathbf{x}_1 + \mathbf{x}_2 \in U$. The condition for a vector to be in $U$ is that $A$ times it is zero, so one multiplies $\mathbf{x}_1 + \mathbf{x}_2$ by $A$ and opens the brackets:

$$
A(\mathbf{x}_1 + \mathbf{x}_2) = A\mathbf{x}_1 + A\mathbf{x}_2 = \mathbf{0} + \mathbf{0} = \mathbf{0}.
$$

[00:24:27] Since $A$ times this vector is zero, the vector belongs to $U$: $\mathbf{x}_1 + \mathbf{x}_2 \in U$. On the right of the page he writes the general rule he is using: if $A(\ \cdot\ ) = \mathbf{0}$, then whatever is in the brackets is in $U$.

The second check is scalar multiplication. For a real number $\lambda$, the scalar can be taken outside:

$$
A(\lambda \mathbf{x}_1) = \lambda (A\mathbf{x}_1) = \lambda \cdot \mathbf{0} = \mathbf{0},
$$

so $\lambda \mathbf{x}_1 \in U$. Both conditions hold, therefore $U$ is a subspace of $\mathbb{R}^n$.

[Q] [00:25:32] A student asks how the first condition (the sum) was done, and asks him to explain it again.

[A] [00:25:40] The instructor repeats the two conditions for a subspace: for two vectors in $U$, check that their sum is in $U$; for a real number and a vector in $U$, check that the multiple is in $U$. [00:26:05] For the sum, he takes the two vectors $\mathbf{x}_1, \mathbf{x}_2$ in $U$ and multiplies $\mathbf{x}_1 + \mathbf{x}_2$ by $A$. Whenever $A$ times some vector is zero, that vector must be in $U$; that is the definition of $U$. [00:26:46] Opening the brackets gives $A\mathbf{x}_1 + A\mathbf{x}_2$; each term is zero because $\mathbf{x}_1$ and $\mathbf{x}_2$ are solutions; $\mathbf{0} + \mathbf{0} = \mathbf{0}$; so $A(\mathbf{x}_1 + \mathbf{x}_2) = \mathbf{0}$ and $\mathbf{x}_1 + \mathbf{x}_2 \in U$. The student says it is clear.

### Is the solution set of Ax = b a subspace?

[Instructor asks] [00:27:06] The solution set of $A\mathbf{x} = \mathbf{0}$ is a subspace. What about $A\mathbf{x} = \mathbf{b}$: is its solution set a subspace of $\mathbb{R}^n$? Where does it fail? [on screen: notes page 5, the question "Is $A\mathbf{x} = \mathbf{b}$ a subspace of $\mathbb{R}^n$?"]

[Class] [00:27:40] Students say it is not possible. [00:27:59] One student explains: $A(\mathbf{x}_1 + \mathbf{x}_2)$ will not be equal to $\mathbf{0}$; it will be equal to $\mathbf{b}$, and that is why it fails.

[00:28:09] The instructor does not accept this reason as stated. If $A(\mathbf{x}_1 + \mathbf{x}_2)$ were equal to $\mathbf{b}$, then $\mathbf{x}_1 + \mathbf{x}_2$ would belong to the solution set $U$ of $A\mathbf{x} = \mathbf{b}$; earlier the right side was zero and that is what was checked, and if it is $\mathbf{b}$ that would be fine. On the right of the page he writes $A(\mathbf{x}_1 + \mathbf{x}_2) = \mathbf{b}$, $\mathbf{x}_1 + \mathbf{x}_2 \in U$. He says he will come back to it through a property of vector spaces.

[Note for the writer: the student's reason is in fact correct when worked through. If $A\mathbf{x}_1 = \mathbf{b}$ and $A\mathbf{x}_2 = \mathbf{b}$, then $A(\mathbf{x}_1 + \mathbf{x}_2) = A\mathbf{x}_1 + A\mathbf{x}_2 = \mathbf{b} + \mathbf{b} = 2\mathbf{b}$, which is not $\mathbf{b}$ when $\mathbf{b} \neq \mathbf{0}$, so the sum of two solutions is not a solution and closure under addition fails. The instructor's own argument below (the zero vector is missing) is a second, equally valid reason.]

[00:28:51] Two notes, written under "Note" on page 5:

1. For a vector space $V$, the trivial subspaces are the null subspace and the vector space $V$ itself. [on screen: the page writes them as $\phi, V$.] [Note for the writer: the trivial subspaces are the zero subspace $\{\mathbf{0}\}$ and $V$. The symbol $\phi$ on the page (the empty set) is a slip: the empty set is not a subspace, because, by the instructor's own second note, a subspace must contain the zero vector.]
2. A vector space must contain at least one element, and that element must be the zero element $(0, 0, \ldots, 0)$. In the same way, a subspace $U$ must contain at least the zero vector $\bar{\mathbf{0}}$.

[00:29:52] For $A\mathbf{x} = \mathbf{b}$ the zero element does not exist in the solution set. The reason: $A$ times the zero vector is always the zero vector,

$$
A \cdot \mathbf{0} = A \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix},
$$

but here the right side is $\mathbf{b} = [b_1, b_2, \ldots, b_m]^T \neq \mathbf{0}$. If every $b_i$ were zero, the system would be $A\mathbf{x} = \mathbf{0}$ again, the earlier case. Since $\mathbf{b}$ is not zero, the zero solution does not belong to the solution set. The zero vector is the additive identity element; that identity element does not exist in $U$, so the solution set of $A\mathbf{x} = \mathbf{b}$ cannot be a subspace of the vector space.

### Linear combination, linear independence and dependence

[00:30:54] [on screen: notes page 5, bottom, headed "Linear Combination, (In)Dependence"] The instructor calls this simple. Take $k$ vectors $\bar{\mathbf{x}}_1, \bar{\mathbf{x}}_2, \ldots, \bar{\mathbf{x}}_k$ and $k$ scalars $\lambda_1, \lambda_2, \ldots, \lambda_k \in \mathbb{R}$. Multiply the first vector by $\lambda_1$, the second by $\lambda_2$, and so on up to the $k$th by $\lambda_k$, and add:

$$
\lambda_1 \mathbf{x}_1 + \lambda_2 \mathbf{x}_2 + \cdots + \lambda_k \mathbf{x}_k.
$$

[00:31:27] This is called a linear combination. The scalars can be any real numbers. [00:32:31] Vectors multiplied by scalars and added: that is all a linear combination is.

The important case is when a linear combination gives the zero vector:

$$
\lambda_1 \mathbf{x}_1 + \lambda_2 \mathbf{x}_2 + \cdots + \lambda_k \mathbf{x}_k = \mathbf{0} = \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix}.
$$

Each $\mathbf{x}_i$ is a column vector, and the zero vector is the column vector whose every component is zero. Fortunately or unfortunately, multiplying by some lambdas and adding can sometimes give the zero vector.

[Instructor asks] [00:32:31] Can you imagine one possibility, the trivial one, in which this gives zero?

[Class] [00:33:32] When all the lambdas are zero.

[00:33:38] If the only way to get zero is $\lambda_1 = \lambda_2 = \cdots = \lambda_k = 0$, the vectors $\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_k$ are said to be linearly independent.

#### Example 1: (1, 1) and (2, 1) are independent

[00:33:38] [on screen: notes page 6, top] Take

$$
\mathbf{x}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \qquad \mathbf{x}_2 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}.
$$

Then

$$
\lambda_1 \mathbf{x}_1 + \lambda_2 \mathbf{x}_2 = \lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \bar{\mathbf{0}}
$$

if and only if $\lambda_1 = 0 = \lambda_2$. For every other choice of $\lambda_1, \lambda_2$ the sum is not zero; only this one choice gives zero, so $\mathbf{x}_1, \mathbf{x}_2$ are linearly independent (written "L.I." on the page).

[00:34:39] He says the reason for the words "only possible" will become clear from a second example, and then (at [00:35:20]) works this first one out. Adding the two vectors component by component,

$$
\begin{bmatrix} \lambda_1 + 2\lambda_2 \\ \lambda_1 + \lambda_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.
$$

The zero vector here has two components, so the first component is zero and the second is zero:

$$
\lambda_1 + 2\lambda_2 = 0, \qquad \lambda_1 + \lambda_2 = 0.
$$

[00:36:23] From the second, $\lambda_1 = -\lambda_2$. Or subtract the second equation from the first to cancel $\lambda_1$: $2\lambda_2 - \lambda_2 = \lambda_2 = 0$. Substituting $\lambda_2 = 0$ into the second equation gives $\lambda_1 = 0$. So only the zero choice works. On the page he draws two crossing lines beside this: the two equations meet at a single point.

#### Example 2: (1, 1) and (2, 2) are dependent

[00:34:39] Now take $(1, 1)$ and $(2, 2)$:

$$
\lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 2 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.
$$

[Instructor asks] [00:34:39] One combination is the trivial one, $\lambda_1 = 0 = \lambda_2$. Can you give one more combination that gives zero?

[Class] [00:35:19] $-2$ and $1$.

[00:35:20] Exactly: $\lambda_1 = -2$, $\lambda_2 = 1$ gives $-2(1, 1) + 1(2, 2) = (0, 0)$. Here there are two possibilities, so these vectors are not linearly independent. For independence only the one zero choice may appear; for the first example no such second choice can be found.

[00:36:23] Writing out the components for this example gives

$$
\lambda_1 + 2\lambda_2 = 0, \qquad \lambda_1 + 2\lambda_2 = 0,
$$

the same equation twice. He recalls the rule from lecture 1: when two lines intersect at a point there is one solution; when they are parallel there is no solution; when they are the same line there are infinitely many solutions. These two equations are one and the same, so there are infinitely many solutions. Besides $(-2, 1)$, for example $\lambda_1 = -6$, $\lambda_2 = 3$ also gives zero, and so do infinitely many other combinations.

[00:37:26] In matrix form, the coefficient matrix is reduced by making the entry below the first pivot zero:

$$
\begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix} \xrightarrow{R_2 - R_1} \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}.
$$

The first column (for $\lambda_1$) is the pivot column with pivot element 1; the second column (for $\lambda_2$) is not a pivot column. For a non-pivot column the variable is set to an arbitrary real number: $\lambda_2 = c$. Then $\lambda_1 + 2c = 0$ gives $\lambda_1 = -2c$, so every solution has the form

$$
(\lambda_1, \lambda_2) = (-2c, c), \qquad c \in \mathbb{R}.
$$

With $c = 2$ this is $(-4, 2)$; with $c = 3$ it is $(-6, 3)$; any number can be substituted for $c$. All these choices satisfy the equations, so $(1, 1)$ and $(2, 2)$ are not linearly independent, while the first pair $(1, 1)$, $(2, 1)$ is. [Note for the writer: the instructor's words here run together ("these two are not linearly independent. Yes, these are linearly independent"); from the context the first sentence is about $(1,1),(2,2)$ and the second about $(1,1),(2,1)$. Checks: $-4 + 2 \cdot 2 = 0$ and $-6 + 2 \cdot 3 = 0$.]

#### The definition in general

[00:38:27] [on screen: notes page 6, the boxed definition below the examples] Finally: if

$$
\lambda_1 \mathbf{x}_1 + \lambda_2 \mathbf{x}_2 + \cdots + \lambda_k \mathbf{x}_k = \bar{\mathbf{0}}
$$

has only one possibility, $\lambda_1 = 0 = \lambda_2 = \cdots = \lambda_k$, and no other possibility exists, then $\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_k$ are linearly independent. If that is not the case, that is, if other choices of the lambdas (with some lambdas non-zero) also make the whole sum zero, they are said to be linearly dependent. [00:38:27] [The instructor here says "All lambda is equal to 0 linear dependent"; this is a slip of the tongue for "independent", as the boxed definition on the page shows.]

### Why it matters: redundant features

[00:39:28] What is the use of linear dependence and independence? To identify which features in a data set matter. Suppose a data set has features $X_1, X_2, \ldots, X_{100}$ [on screen: notes page 6, right side, $x_1, x_2, \ldots, x_5, \ldots, x_{100}$ with an arrow from $x_5$ to $x_2$]. After row reduction, the pivot columns are the linearly independent columns and the non-pivot columns are the linearly dependent ones [the instructor says "not linearly dependent" here; from the rest of the explanation he means dependent]. Linearly dependent means a column depends on some other column. For example, $X_5$ may depend on $X_2$. In the reduced matrix $\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$ obtained above, the first column is a pivot and the second is not, so the second column depends on the first: it can be expressed as a linear combination of it. Such a column can be erased. This is called redundancy, and to avoid redundancy one must know which columns are linearly independent and which are linearly dependent.

### Testing independence with Gaussian elimination

[00:40:29] To work this out there is a method already shown: Gaussian elimination. Row-reduce, and the pivot columns are linearly independent while the non-pivot columns are linearly dependent.

#### Example 3: a 2 by 3 matrix with one redundant column

[00:40:29] [on screen: a worked example not found in the notebook pages; the numbers below are read from the spoken working, see the note] To make the entry below the first pivot zero, the operation is $R_2 \to R_2 - 2R_1$: $2 - 2 = 0$, $4 - 4 = 0$ [heard: "24 - 40"], $4 - 6 = -2$. The working fits the matrix

$$
\begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 4 \end{bmatrix} \xrightarrow{R_2 - 2R_1} \begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & -2 \end{bmatrix}.
$$

In the first row the first non-zero element is in column 1; in the second row the entries are $0, 0$ and then the non-zero element $-2$ in column 3. So columns 1 and 3 are pivot columns [heard: "pure columns"] and column 2 is a non-pivot column. The non-pivot column can be expressed as a linear combination of the pivot columns to its left (not of all the pivot columns). In the reduced matrix column 1 is $(1, 0)$ and column 2 is $(2, 0)$: multiplying column 1 by two gives column 2. [00:41:30] In the original matrix too, column 2 is $(2, 4) = 2 \times (1, 2)$, two times the first column.

The rule to remember: for a non-pivot column, look at the pivot columns to its left; a combination of those pivot columns expresses the non-pivot column. Here column 1 is linearly independent, column 3 is linearly independent, and column 2 is linearly dependent. So the second feature can be discarded: the first and third features are enough to study the data set.

[Note for the writer: the matrix above is reconstructed from the spoken row operation ($2-2=0$, $4-4=0$, $4-6=-2$) and the statement that column 2 is twice column 1; the instructor's screen is not in the sources. The reconstruction is consistent with everything said: $R_2 - 2R_1 = (2-2,\ 4-4,\ 4-6) = (0, 0, -2)$, and column 3, $(3, 4)$, is not a multiple of $(1, 2)$, so columns 1 and 3 are independent.]

#### Example 4: three vectors in R^4, all independent

[00:41:30] [on screen: a worked example not found in the notebook pages] Another example: three vectors $\mathbf{x}_1, \mathbf{x}_2, \mathbf{x}_3$, each with four components. To check whether they are linearly independent, [00:42:31] put the first vector as the first column, the second as the second column and the third as the third column, giving a $4 \times 3$ matrix. Use the first pivot to make the three entries below it zero, then use the next pivot to reduce the entries below it, and so on. Then identify the pivot columns.

[Instructor asks] [00:42:31] Are all the columns pivot columns? Which columns are pivot columns?

[Class] [00:43:02] [unclear: a student's reply, not made out]

[00:43:03] From the first row, the first entry is non-zero, so column 1 is a pivot column. In the second row the first entry is 0 and the next is non-zero, so column 2 is a pivot column. In the third row the first two entries are $0, 0$ and the third is non-zero, so column 3 is a pivot column. All columns are pivot columns. The fourth row is all zeros, but that does not matter: the question is only about the columns. Since every column is a pivot column, all the vectors are linearly independent.

He adds a "what if": had the third entry of the third row also vanished, there would be no pivot in column 3. Then the first two columns would be linearly independent and the third would be dependent; all three vectors taken together would be linearly dependent, because one of them depends on the others. Discarding the third, the set of the first two would be linearly independent. [00:44:03] Luckily, in the actual example all three columns are pivot columns, so the given vectors are linearly independent.

[Note for the writer: the numbers of this example are not in the transcript or the notebook. The description (three vectors in $\mathbb{R}^4$, a staircase of three pivots, a zero fourth row, all independent) matches Example 2.14 of textbook 1, *Mathematics for Machine Learning*, where $\mathbf{x}_1 = (1, 2, -3, 4)$, $\mathbf{x}_2 = (1, 1, 0, 2)$, $\mathbf{x}_3 = (-1, -2, 1, 1)$ reduce to $\begin{bmatrix} 1 & 1 & -1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$. This is a likely source, not a confirmed one; check before using those numbers.]

**Exam remark.** [00:44:03] In the examination the students may be given vectors $\mathbf{x}_1$ to $\mathbf{x}_k$ and asked to check whether they are linearly independent. The method is simple: write $\mathbf{x}_1$ as the first column, $\mathbf{x}_2$ as the second column, up to $\mathbf{x}_k$ as the $k$th column; apply elementary row operations; then check whether all the columns are pivot columns. If all are pivot columns, the vectors are linearly independent; otherwise they are linearly dependent.

### New vectors from k independent vectors

[00:44:03] One more point. Suppose $\mathbf{b}_1, \mathbf{b}_2, \ldots, \mathbf{b}_k$ are $k$ vectors that are already linearly independent. New vectors are generated from them; the first is

$$
\mathbf{x}_1 = \lambda_1 \mathbf{b}_1 + \lambda_2 \mathbf{b}_2 + \cdots + \lambda_k \mathbf{b}_k,
$$

obtained by multiplying the $\mathbf{b}$'s by lambdas and adding.

[The part ends here, mid-explanation; part 3 continues with $\mathbf{x}_2$ built from the same $\mathbf{b}$'s with other constants.]
