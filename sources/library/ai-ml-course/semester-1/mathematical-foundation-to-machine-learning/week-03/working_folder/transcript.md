# Transcript: Lecture 3 recording (MFML week 3, 2026-11-21)

The recording made readable, joined from six cleaned parts. It finishes lecture 2 (subspaces, null space, independence, basis, dimension, rank-nullity) and then starts lecture 3 (norms, inner products, Cauchy-Schwarz). The transcript stops at 02:06 although the recording runs 2 h 51 min, and has a break from about 01:15 to 01:25. People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [Note for the writer: ...] slips and their corrections.

Notebook: the end of lecture 2 is on pages 4 to 7 of the week 2 notebook (written 21 Nov); lecture 3 is on pages 1 to 3 of the week 3 notebook. Part 3 read lecture 2 deck slides 23 to 36 from video frames.

## Part 1 of 6 (00:00:49 to 00:21:37)

This part finishes Lecture 2 before the week 3 topics begin. The instructor opens the week 2 notebook again, heads a new page "Lect 02 cont...d, 21/11/26", and teaches vector subspaces: why they matter for dimensionality reduction, the definition, the shortcut test with only two conditions, and three worked problems in $\mathbb{R}^2$ (the $y$-axis, which is a subspace; the line $x = 1$, which is not; and the square $-1 \le x \le 1$, $-1 \le y \le 1$, which is not). He then starts on the null space of a matrix, the solution set of a homogeneous linear system. The whole part is on notes page 4 of the week 2 notebook (`week-02/notes.pdf`, a page added in this lecture), with the null space heading at the top of notes page 5 of the same notebook. A few unclear words at the start, a stray name called out by a student and a request to mute are left out.

### Why vector subspaces matter

[00:01:39] The instructor welcomes the class to the continuation of Lecture 2. Vector spaces were covered last time; today's first topic is vector subspaces.

[00:02:34] Vector subspaces are essential in machine learning and in the data science process. In machine learning and data analysis one often performs dimensionality reduction, and dimensionality reduction is done with subspaces. That is why subspaces matter.

### Definition of a vector subspace (notes page 4 of the week 2 notebook)

[00:02:34] [notes page 4 of the week 2 notebook, headed "Lect 02 cont...d", 21/11/26] The instructor recalls that $(V, +, \cdot)$ is a vector space: a set with an addition and a scalar multiplication. Earlier examples were $\mathbb{R}^m$ and the set of $m \times n$ matrices. So $V$ may be $\mathbb{R}^m$ or any other vector space. Now let $U$ be a subset of $V$.

[00:03:35] $U$ is a subset of $V$ and $U$ is not the empty set, meaning $U$ has at least one element. Take the same structure, with $U$ in place of $V$ and the same operations. For $(V, +, \cdot)$ to be a vector space, $(V, +)$ must be an abelian group, and with respect to scalar multiplication it must satisfy three more conditions; together these are the eight conditions. With $U$ in place of $V$: if $(U, +)$ is abelian and the three scalar multiplication properties hold, then $U$ is a vector space in its own right. The page reads:

$$
U \subseteq V \text{ and } U \neq \phi, \text{ and } (V, +, \cdot) \text{ is a vector space; then } (U, +, \cdot) \text{ is a vector subspace if } (U, +, \cdot) \text{ is a vector space.}
$$

[00:05:34] $U$ is a vector space, but it sits inside $V$, so it is called a subspace of $V$. [on screen: in the margin, $(V, +, \cdot)$ with a circled 8 for its eight conditions, and $U \subseteq V$ with the same $+, \cdot$]

### The two-condition test

[00:05:34] When working with subspaces there is a simplification: there is no need to verify all eight conditions again. $V$ already satisfies all eight. So to check whether $U \subseteq V$ is a subspace, it is enough to check only two conditions.

[00:06:42] The page reads: to check that $(U, +, \cdot)$ is a subspace of $(V, +, \cdot)$ we need to check

- (a) $x, y \in U \Rightarrow x + y \in U$ (addition);
- (b) $\lambda \in \mathbb{R}, \ x \in U \Rightarrow \lambda x \in U$ (scalar multiplication).

By checking only these two, one can decide whether $U$ is a vector subspace or not.

### Subspaces of $\mathbb{R}^3$ and dimension

[00:06:42] [notes page 4, right side] The first example seen was that $\mathbb{R}^n$ is a vector space, meaning there are $n$ dimensions. For example, three dimensions: the $x$ direction, the $y$ direction and the $z$ direction.

[00:07:46] That is $\mathbb{R}^3$. A vector in $\mathbb{R}^3$ has three components, $x, y, z$, or written another way $x_1, x_2, x_3$:

$$
\begin{bmatrix} x \\ y \\ z \end{bmatrix}, \qquad \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}
$$

[on screen: a sketch of the $x$, $y$, $z$ axes, and $\mathbb{R}^2, \mathbb{R}$ circled with an arrow to $\mathbb{R}^3$] Inside $\mathbb{R}^3$, things like $\mathbb{R}^2$ or $\mathbb{R}$ may become subspaces of $\mathbb{R}^3$. The class now checks which sets are subspaces and which are not, using only the two conditions: $x + y \in U$, and $\lambda x \in U$ for $\lambda \in \mathbb{R}$ and $x \in U$.

### Problem 1: the $y$-axis in $\mathbb{R}^2$ is a subspace

[00:08:48] [notes page 4] Let $V = \mathbb{R}^2$ and let $U$ be the $y$-axis. $V = \mathbb{R}^2$ is the whole plane formed by the $x$-axis and the $y$-axis (whether one calls the axes $x, y$ or $x_1, x_2$). $U$ is only the points on the $y$-axis. [on screen: the $x$ and $y$ axes, with the $y$-axis drawn in green and labelled $U$, and a point $\begin{bmatrix} 0 \\ b \end{bmatrix}$ on it] $V = \mathbb{R}^2$ is a vector space; the question is whether $U$ is a subspace.

[Instructor asks] [00:09:54] What are the coordinates of a point on the $y$-axis?

[Class] [00:10:35] A student first says something like $(3, 0)$ [unclear: "three 0, 30, 40"]; the instructor says no, and the student corrects it to $(0, 3)$.

[00:10:42] The instructor agrees: zero, comma, something. The first coordinate is zero and the second is any real number, positive or negative. So

$$
U = \left\{ \begin{bmatrix} 0 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}.
$$

Condition (a): take two vectors $x = \begin{bmatrix} 0 \\ b_1 \end{bmatrix}$ and $y = \begin{bmatrix} 0 \\ b_2 \end{bmatrix}$ and add them:

$$
x + y = \begin{bmatrix} 0 \\ b_1 \end{bmatrix} + \begin{bmatrix} 0 \\ b_2 \end{bmatrix} = \begin{bmatrix} 0 \\ b_1 + b_2 \end{bmatrix}.
$$

[Instructor asks] [00:11:44] Does this new point belong to the $y$-axis?

[Class] [00:11:53] Several students say yes.

[00:11:55] The instructor confirms: the $x$ component has vanished, so the point lies on the $y$-axis, which means it belongs to $U$. The first condition is satisfied.

[00:12:01] Condition (b): take any real number $\lambda$ and multiply:

$$
\lambda x = \lambda \begin{bmatrix} 0 \\ b_1 \end{bmatrix} = \begin{bmatrix} 0 \\ \lambda b_1 \end{bmatrix} \in y\text{-axis} = U.
$$

Both conditions hold, so $U = \{y\text{-axis}\}$ is a subspace of $\mathbb{R}^2$.

### Problem 2: the line $x = 1$ is not a subspace

[00:12:35] [notes page 4] Next the instructor moves the $y$-axis one unit to the right. The new line passes through the point $1$ on the $x$-axis, and its equation is $x = 1$. Let $V = \mathbb{R}^2$ and $U = \{x = 1\}$. Is $U$ a subspace of $\mathbb{R}^2$? [on screen: vertical lines at $x = 0$, $x = 1$ (drawn in red, labelled $U$) and $x = 2$, with $\begin{bmatrix} 2 \\ b \end{bmatrix}$ written by the line $x = 2$]

[00:13:37] A remark on dimension before solving. $\mathbb{R}^2$ has two directions, the $x$ direction and the $y$ direction, while $U$ in Problem 1 (the $y$-axis) has only one direction, the $y$ direction. Since it has one direction, the dimension of $U$ is 1, and the dimension of $\mathbb{R}^2$ is 2. Likewise $\mathbb{R}^3$ has the $x$, $y$ and $z$ directions, so its dimension is 3. This is the link to dimensionality reduction mentioned at the start: the $y$-axis is a subspace of $\mathbb{R}^2$ with only one dimension, inside a space with two.

[Instructor asks] [00:14:40] Following the steps of Problem 1, can the class verify whether this new $U$ is a subspace? What does a point on this line look like?

[Class] [00:15:21] A student gives points with first coordinate 1 [unclear: "1314", perhaps $(1, 3)$ and $(1, 4)$].

[00:15:23] The instructor agrees: one, comma, some $b$, where $b$ can be any real number. So

$$
U = \left\{ \begin{bmatrix} 1 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}.
$$

Take $x = \begin{bmatrix} 1 \\ b_1 \end{bmatrix} \in U$ and $y = \begin{bmatrix} 1 \\ b_2 \end{bmatrix} \in U$. Both belong to $U$ because their first coordinate is 1.

[Instructor asks] What is $x + y$?

[Class] [00:16:11] A student answers: $2$ and $b_1 + b_2$.

$$
x + y = \begin{bmatrix} 1 \\ b_1 \end{bmatrix} + \begin{bmatrix} 1 \\ b_2 \end{bmatrix} = \begin{bmatrix} 2 \\ b_1 + b_2 \end{bmatrix}.
$$

[Instructor asks] [00:16:14] Does this belong to $U$?

[Class] [00:16:19] Students say no.

[00:16:20] The instructor explains: a first coordinate of 2 means the point is on another line, the line $x = 2$, whose points are $(2, \text{something})$. The problem is about the line $x = 1$ only, but adding two of its points moves us to a different line. So $x + y \notin U$, and

$$
U = \left\{ \begin{bmatrix} 1 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\} \text{ is not a subspace.}
$$

[Note for the writer: the working is correct. A quicker way to see it, not said here: every subspace must contain the zero vector, and $(0, 0)$ is not on the line $x = 1$. The week 2 notebook states this rule at the bottom of notes page 5.]

### Problem 3: the square $-1 \le x \le 1$, $-1 \le y \le 1$ is not a subspace

[00:16:20] [notes page 4] Let $V = \mathbb{R}^2$ and

$$
U = \{ (x, y) \mid -1 \le x \le 1, \ -1 \le y \le 1 \}.
$$

[00:17:23] [on screen: the $x$ and $y$ axes with a shaded square from $-1$ to $+1$ on each axis, labelled $U$] $x$ varies from $-1$ to $+1$ and $y$ varies from $-1$ to $+1$, so $U$ is a square region. Is $U$ a subspace? The instructor asks the class to verify: take any two vectors, add them and see whether the sum belongs to the region. It must work for all possible vectors, not only the ones you happened to pick.

[00:18:27] If every sum (and every scalar multiple) stays in the region, it is a subspace; otherwise it is not.

[Class] [00:18:55] A student says it is not a subspace, because taking $(1, 1)$ and $(0.5, 0.5)$, the sum is $(1.5, 1.5)$.

[00:19:03] The instructor praises the answer and goes through it. The edges of the square are $x = +1$, $x = -1$, $y = -1$ and $y = +1$. The point $(1, 1)$ has $x = 1$ and $y = 1$, so it belongs to $U$; $(0.5, 0.5)$ is between $-1$ and $+1$ in both coordinates, so it belongs to $U$ too:

$$
\begin{bmatrix} 1 \\ 1 \end{bmatrix} \in U, \qquad \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} \in U.
$$

Adding them gives

$$
\begin{bmatrix} 1 \\ 1 \end{bmatrix} + \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} = \begin{bmatrix} 1.5 \\ 1.5 \end{bmatrix} \notin U,
$$

because the $x$ component 1.5 goes beyond 1, and so does the $y$ component. So the first condition fails.

[00:19:03] The second condition fails as well. Take $\lambda = 2$ and the point $(0.9, 0.8)$, which is in $U$:

$$
2 \begin{bmatrix} 0.9 \\ 0.8 \end{bmatrix} = \begin{bmatrix} 1.8 \\ 1.6 \end{bmatrix} \notin U.
$$

[00:20:08] So $U$ is not a subspace.

### The null space of a matrix (start; notes page 5 of the week 2 notebook)

[00:20:08] The instructor marks the next point as important: a subspace of particular interest [heard: "a particular intersection of"] is the null space of a matrix. Consider the homogeneous system of equations

$$
A x = \bar{0}.
$$

Solving it gives a solution vector $x$. The set of all solutions of this linear system is called the null space, and it is a subspace; the class will see why.

[00:21:17] [notes page 5 of the week 2 notebook] The instructor starts writing the definition: Null space: the solution set of a homogeneous linear system $A x = 0$ with $n$ unknowns $x = [x_1, x_2, \ldots, x_n]^T$ (the page goes on to say it is a subspace of $\mathbb{R}^n$).

[00:21:37] The part ends here, in the middle of writing this definition; the proof that it is a subspace follows in the next part.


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


## Part 3 of 6 (00:45:08 to 01:08:39)

This part continues linear independence from the end of lecture 2, using the Lecture 2 deck (a 41-page PDF on screen, not in the sources; slides 23 to 36 here). The instructor works the deck's example of four vectors built from four independent vectors $b_1, \dots, b_4$ and shows by row reduction that the new vectors are dependent. He recalls the rank of a matrix and the bound $\operatorname{rk}(A) \le \min(m, n)$, and reads the insight that more vectors than the number of $b_i$ must be dependent. He then starts the basis of a vector space: why a basis matters (a few vectors stand for infinitely many points; the link to dimensionality reduction and principal component analysis), the generating set, the span, the basis as the smallest generating set, the four equivalent characterizations of a basis, the standard (canonical) basis, and the fact that a basis is not unique. Worked pieces are on notes pages 6 and 7 of the week 2 notebook (pages added in this lecture). The frames of the video were used to read the slides; no slide picture is in the sources.

### New vectors made from independent vectors (Lecture 2 deck, slides 23 to 27)

[00:45:08] [on screen: Lecture 2 deck, slide 23, "More on linear independence"] The instructor recalls the set-up of slide 22: $b_1, b_2, \dots, b_k$ are already known to be linearly independent. From them he generates new vectors $x_1, x_2, \dots, x_m$, each a linear combination of the $b_i$ with its own constants:

$$x_1 = \sum_{i=1}^{k} \lambda_{i1} b_i, \qquad x_2 = \sum_{i=1}^{k} \lambda_{i2} b_i, \qquad \dots, \qquad x_m = \sum_{i=1}^{k} \lambda_{im} b_i$$

So $x_1 = \lambda_{11} b_1 + \lambda_{21} b_2 + \dots + \lambda_{k1} b_k$, $x_2$ uses another set of constants, and so on. The $b_i$ are independent; the question is whether the new vectors $x_j$ are independent as well, and he says checking this is very simple.

[00:45:08] [on screen: slide 26] The example on the slide is

$$\begin{aligned}
x_1 &= b_1 - 2b_2 + b_3 - b_4 \\
x_2 &= -4b_1 - 2b_2 + 4b_4 \\
x_3 &= 2b_1 + 3b_2 - b_3 - 3b_4 \\
x_4 &= 17b_1 - 10b_2 + 11b_3 + b_4
\end{aligned}$$

[00:46:10] He reads out the coefficients: in $x_1$ they are $1, -2, 1, -1$; in $x_2$ they are $-4$ for $b_1$, $-2$ for $b_2$, $0$ for $b_3$ (there is no $b_3$) and $4$ for $b_4$. It is given that $b_1$ to $b_4$ are linearly independent; the task is to check whether $x_1, x_2, x_3, x_4$ are.

[00:46:51] [on screen: slide 27] The method: take the coefficients of $x_1$ as the first column of a matrix, the coefficients of $x_2$ as the second column, those of $x_3$ as the third and those of $x_4$ as the fourth. So the task becomes checking whether these four column vectors are linearly independent:

$$\begin{bmatrix} 1 \\ -2 \\ 1 \\ -1 \end{bmatrix}, \quad
\begin{bmatrix} -4 \\ -2 \\ 0 \\ 4 \end{bmatrix}, \quad
\begin{bmatrix} 2 \\ 3 \\ -1 \\ -3 \end{bmatrix}, \quad
\begin{bmatrix} 17 \\ -10 \\ 11 \\ 1 \end{bmatrix}$$

Put together, the matrix is

$$A = \begin{bmatrix} 1 & -4 & 2 & 17 \\ -2 & -2 & 3 & -10 \\ 1 & 0 & -1 & 11 \\ -1 & 4 & -3 & 1 \end{bmatrix}$$

Then all that is needed is to check whether every column is a pivot column. As before, take the first element as the pivot and make the entries below it zero, then move to the next pivot and make the other entries in its column zero.

[00:47:54] [on screen: slide 29, "Example"] The reduced row echelon form on the slide is

$$B = \begin{bmatrix} 1 & 0 & 0 & -7 \\ 0 & 1 & 0 & -15 \\ 0 & 0 & 1 & -18 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

Row one has a pivot, row two has a pivot, row three has a pivot, and row four has no pivot element. The fourth column is not a pivot column, so the newly formed $x_1, x_2, x_3, x_4$ are not linearly independent: they are linearly dependent. This is how to check vectors generated from linearly independent vectors. The slide adds that there is a non-trivial way to combine the columns to get the zero vector: take 7 times the first column, add 15 times the second, add 18 times the third, and add the fourth.

[Note for the writer: checked. The fourth column equals $-7$ times the first, $-15$ times the second and $-18$ times the third: $-7(1) - 15(-4) - 18(2) = -7 + 60 - 36 = 17$; $-7(-2) - 15(-2) - 18(3) = 14 + 30 - 54 = -10$; $-7(1) - 15(0) - 18(-1) = -7 + 18 = 11$; $-7(-1) - 15(4) - 18(-3) = 7 - 60 + 54 = 1$. So $7x_1 + 15x_2 + 18x_3 + x_4 = 0$, which matches the slide. The row operations between $A$ and $B$ were not shown.]

### Rank of a matrix (slide 30)

[00:48:52] [on screen: slide 30, with the instructor's writing on it] The instructor adds one more thing that can be checked. For a matrix $A$ of size $m \times n$ [heard: M by North], he asks what the rank of a matrix is, which he defined long back.

[Instructor asks] [00:48:52] What is the rank of a matrix equal to?

[Class] [00:49:18] A student says: the number of pivots.

[Instructor asks] [00:49:21] The number of pivot columns, or the number of non-zero rows?

[Class] [00:49:25] A student answers [unclear: "both"].

[00:49:27] The instructor says it is the number of non-zero rows, or equally the number of pivot columns. He writes on the slide: $\operatorname{rk}(A) = $ number of non-zero rows $=$ number of pivot columns.

He adds that every time,

$$\operatorname{rk}(A) \le \min(m, n)$$

For example, if $m = 10$ and $n = 5$, the minimum of $10$ and $5$ is $5$, so the rank of $A$ is $5$ or less, never more than $5$. If the size is $2 \times 3$, the minimum of $2$ and $3$ is $2$, so the rank is $2$ or less.

[00:50:29] The slide says that deciding whether the $m$ vectors $x_i$ are linearly independent came down to checking whether the columns of a $k \times m$ matrix are linearly independent, and that Gaussian elimination on this matrix gave its reduced row echelon form. For the $k \times m$ matrix, the instructor writes $\operatorname{rk} \le \min(k, m)$. Each column stands for one unknown (the coefficient multiplying $x_1$, $x_2$, $x_3$, $x_4$). If the rank is less than the number of columns, there are infinitely many solutions; if the rank equals the number of columns, there is a unique solution.

### Insight from the example (slide 31)

[00:50:29] [on screen: slide 31, "Insight from the example"] The insight: if $m > k$, there are more columns than rows. There can only be as many pivots as there are non-zero rows, so the number of pivots, and so the number of pivot columns, is limited by $k$. Then non-pivot columns are guaranteed. Each non-pivot column can be written in terms of the pivot columns to its left, which gives a non-trivial linear combination of the columns equal to the zero vector, and so the $m$ vectors $x_i$ are linearly dependent.

[00:51:32] The instructor sums up: when $m$ is greater than $k$, the pivot columns are fewer than the columns, so there are infinitely many solutions and the vectors are linearly dependent. By looking at this one can say whether the vectors are independent or dependent.

[Note for the writer: the slide says the number of pivot columns is "less than $k$". It should be "at most $k$": with $k$ rows there can be at most $k$ pivots, and since $m > k$ this is fewer than the $m$ columns, so at least one column has no pivot.]

### Why a basis matters (slide 32 and notes page 6)

[00:51:32] [on screen: slide 32, "Basis of vector space": does there exist a set of vectors in a vector space that spans the entire space, meaning any vector $v \in V$ can be generated as a linear combination of them? Is such a set unique to the vector space? Are all sets that can generate every vector of the space of the same size?] The instructor calls the basis of a vector space very, very important. He recalls what was just said: form a matrix, apply row operations and look at the pivot columns. The pivot columns are linearly independent; the non-pivot columns are linearly dependent. Linearly dependent means there is redundancy, so those columns can be discarded.

The basis is the scientific way to do this, and the concept is essential in principal component analysis (PCA). PCA is dimensionality reduction, and in dimensionality reduction only the basis of the given vector space is used. For a given vector space one has to find this basis. The basis is enough: it generates the entire vector space.

[00:52:52] [on screen: notes page 6 of the week 2 notebook, section "Basis"] Take $V = \mathbb{R}^2$, the vectors with two components:

$$V = \mathbb{R}^2 = \left\{ \begin{bmatrix} a \\ b \end{bmatrix} \;\middle|\; a, b \in \mathbb{R} \right\}$$

Take the vector $(1, 2)$. It can be written as

$$\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 2 \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

and not only this one: any vector $(a, b)$ can be written as

$$\begin{bmatrix} a \\ b \end{bmatrix} = a \begin{bmatrix} 1 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

Multiplying and adding gives back the same vector. The instructor asks the class for any other two-component vector.

[Q] [00:53:59] A student asks whether $(0, 0)$ can be taken too.

[A] [00:54:02] Yes, also: $(0, 0) = 0 \cdot (1, 0) + 0 \cdot (0, 1)$. Whatever the components are, they come in as the coefficients.

[00:54:04] So $\mathbb{R}^2$ holds infinitely many ordered pairs, infinitely many points, but any of them can be represented using only the two vectors in

$$B = \left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$$

Working with this set of two is enough instead of working with the infinitely many points of $\mathbb{R}^2$: keep these two vectors, and whatever ordered pair someone gives can be written as a linear combination of them. That is the strength of a basis. $B$ has only two vectors, so the dimension of $\mathbb{R}^2$ is 2 (the notes circle $\mathbb{R}^2$ and write 2 beside it).

[00:54:42] For $\mathbb{R}^3$ [heard: RQ] there are three such vectors,

$$\mathbb{R}^3: \left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}$$

and any ordered triple $(a, b, c)$ can be written as a linear combination of these three. Infinitely many vectors are expressed with only three. This is called a basis, and the instructor calls it a beautiful thing.

[00:55:46] The link to data: suppose a data set has 10,000 features and 10 lakh (1,000,000) examples [unclear: the captions say "10,00,000 features" once; the notes page writes "10K, 10L", read here as 10,000 features and 10 lakh examples]. He draws a table with columns for the features (notes page 6, right). Among the 10,000 features, if one can identify such columns, the remaining columns can be neglected: these columns give the best information about the data set and the rest are not that important. Deleting the rest makes the data set much smaller. That is the value of a basis.

[Note for the writer: dropping columns that are exact linear combinations of others is redundancy removal. PCA works a little differently: it finds a new basis (new directions built from all the features) and keeps the few directions that carry the most variation. The instructor links the two loosely here.]

### Generating set and span (slide 33 and notes pages 6 and 7)

[00:56:46] To define a basis, the instructor first needs a term that sounds new but whose idea is already known: the generating set.

[00:57:52] [on screen: notes page 6 of the week 2 notebook, blue heading "Basis: Generating set", then slide 33, "Generating set and basis"] He just showed that the whole of $\mathbb{R}^2$ is generated by only two vectors; those two vectors form a generating set. The definition on the slide: consider a vector space $V = (\mathcal{V}, +, \cdot)$ and a set of vectors

$$\mathcal{A} = \{x_1, x_2, \dots, x_k\} \subseteq V$$

taken from $V$ itself. If every vector $v \in V$ can be expressed as a linear combination of $x_1, x_2, \dots, x_k$ only, then $\mathcal{A}$ is called a generating set of $V$.

[00:58:54] For $V = \mathbb{R}^2$, any point can be expressed as a linear combination of only the two vectors $(1, 0)$ and $(0, 1)$; he calls them $b_1$ and $b_2$, or $x_1$ and $x_2$ (written on the slide). That set is a generating set: it is called generating because it generates all the elements of the vector space.

Next is the span [heard: path, pan]. The generating set $\mathcal{A}$ contains $x_1, x_2, \dots, x_k$. Take any linear combination of them, with the $\lambda_i$ any real numbers. The set of all linear combinations of the vectors in $\mathcal{A}$ is called the span of $\mathcal{A}$:

$$\operatorname{span}[\mathcal{A}] = \{ \lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k \mid \lambda_i \in \mathbb{R} \}$$

If $\mathcal{A}$ spans $V$, one writes $V = \operatorname{span}[\mathcal{A}]$.

[01:00:26] [on screen: notes page 6, bottom, and notes page 7, top] Example: let $\mathcal{A} = \{x_1, x_2\}$, only two vectors. Some linear combinations:

$$1 \cdot x_1 + 1 \cdot x_2, \qquad 1 \cdot x_1 + 2 x_2, \qquad 0 \cdot x_1 - 3 x_2, \qquad \dots$$

There are infinitely many such combinations. The set of all of them together, the first, the second, the third and so on, is written simply as

$$\operatorname{span}[\mathcal{A}] = \{ \lambda_1 x_1 + \lambda_2 x_2 \mid \lambda_1, \lambda_2 \in \mathbb{R} \} = [\mathcal{A}]$$

choosing $\lambda_1$ and $\lambda_2$ to be whatever real numbers one wants. This is the set of all linear combinations, the span, and $[\mathcal{A}]$ is the notation the class will use.

[01:01:27] So far: a generating set means only these vectors are "the heroes": they can generate every element of $V$. With the generating set, the span is defined as all possible linear combinations of these $k$ heroes.

### Basis as the smallest generating set (slide 34)

[01:01:27] [on screen: slide 34, "Basis as smallest generating set"] Now the basis. The slide: consider a vector space $V = (\mathcal{V}, +, \cdot)$ and $\mathcal{A} \subseteq \mathcal{V}$. A generating set $\mathcal{A}$ of $V$ is called minimal if there is no smaller set $\tilde{\mathcal{A}} \subset \mathcal{A} \subseteq \mathcal{V}$ that spans $V$. Every linearly independent generating set of $V$ is minimal and is called a basis of $V$.

The instructor explains: $\mathcal{A}$ is a generating set, since it produces every element of the vector space, so $\operatorname{span}[\mathcal{A}] = V$. On top of that it is the smallest. $\mathcal{A}$ has $k$ vectors.

[01:02:29] If any one vector, say the $i$th vector $x_i$, is removed, $k - 1$ vectors are left, and these $k - 1$ vectors cannot generate $V$; they cannot span $V$. Delete even one vector and the smaller set fails. So the smallest set that spans $V$, the smallest generating set, is called a basis. The instructor stresses that the basis is very important.

### Characterizations of a basis (slide 35)

[01:02:29] [on screen: slide 35, "Characterizations of a basis"] The following statements are equivalent (the instructor says they are all one and the same):

1. $\mathcal{B}$ is a basis of $V$.
2. $\mathcal{B}$ is a minimal generating set. Smallest generating set means minimal generating set, as just defined.
3. $\mathcal{B}$ is a maximal linearly independent set of vectors in $V$: adding any vector to it makes it a linearly dependent set.
4. Every vector $x \in V$ is a linear combination of vectors from $\mathcal{B}$, and every such linear combination is unique: if

$$x = \sum_{i=1}^{k} \lambda_i b_i = \sum_{i=1}^{k} \psi_i b_i,$$

then $\lambda_i = \psi_i$ for $1 \le i \le k$.

[01:03:29] For $\mathbb{R}^2$ the basis he gave is $\{(1, 0), (0, 1)\}$ (written on the slide). He adds that this is called an ordered basis: the order must not be changed. In the first vector the first element is 1; in the second vector the second element is 1. The order has to be stated.

[Instructor asks] [01:03:29] To show statement 3, he asks for one extra vector with two components, other than $(1, 0)$ and $(0, 1)$.

[Class] [01:04:24] A student offers $(2, 1)$.

[01:04:26] Put the three vectors as columns of a matrix:

$$\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}$$

In the first row the first column has the pivot; in the second row the second column has the pivot. The third column is a non-pivot column, so the three vectors together are linearly dependent (written on the slide: $\{(1,0), (0,1), (2,1)\}$ is linearly dependent). Adding even one vector to the basis makes the set dependent.

Building up: $\{(1, 0)\}$, a set with one element, is linearly independent. $\{(1, 0), (0, 1)\}$, with two elements, is linearly independent. With three elements, the extra vector makes the set linearly dependent.

[01:05:29] So as the set grows, two vectors is the most it can hold while staying linearly independent; add one more and it becomes dependent. That is what "maximal linearly independent set, such that adding a vector makes it dependent" means. All these statements are the same thing. Statement 4 says every vector $x \in V$ is a linear combination of the vectors in $\mathcal{B}$ and that combination is unique: if $x = \sum \lambda_i b_i = \sum \psi_i b_i$, then necessarily $\lambda_i = \psi_i$. That is a unique representation. He asks the class to keep an eye on this.

### A basis is not unique (slide 36)

[01:05:29] [on screen: slide 36, "Basis is not unique"] The basis is not unique. He asks the class what the basis for $\mathbb{R}^2$ was.

[01:06:34] $\{(1, 0), (0, 1)\}$ is a basis, and it is called the standard basis or the canonical basis (written on the slide). Why standard: the first is the unit vector along the x-axis, $(1, 0)$, and the second is the unit vector along the y-axis, $(0, 1)$, both written as column vectors.

Now take the two vectors $(1, 1)$ and $(1, -1)$. These also form a basis. The conditions for a basis of $\mathbb{R}^2$: the vectors must be linearly independent, and there must be two of them, with two components. To check independence, see whether all the columns are pivot columns.

[01:07:37] Make the entry below the first pivot zero:

$$\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \xrightarrow{R_2 \to R_2 - R_1} \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}$$

The first column has a pivot and the second column has a pivot, so both columns are pivot columns and the vectors are linearly independent (written on the slide as L.I.).

One can also check that any $(a, b)$ can be expressed as a linear combination of these vectors. Take a new point, $(3, 4)$, and check whether

$$\begin{bmatrix} 3 \\ 4 \end{bmatrix} = \lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$

has a solution. Simplifying gives one value for $\lambda_1$ and another for $\lambda_2$ (the slide shows $\lambda_1 = ?$, $\lambda_2 = ?$; he does not solve it), and in the same way any vector of $\mathbb{R}^2$ can be expressed. So other sets are also bases: the basis is not unique, but the standard basis is unique.

[Note for the writer: $\lambda_1 + \lambda_2 = 3$ and $\lambda_1 - \lambda_2 = 4$ give $\lambda_1 = \tfrac{7}{2}$ and $\lambda_2 = -\tfrac{1}{2}$. Check: $\tfrac{7}{2}(1, 1) - \tfrac{1}{2}(1, -1) = (3, 4)$. In general $(a, b) = \tfrac{a + b}{2}(1, 1) + \tfrac{a - b}{2}(1, -1)$.]

[01:08:39] He adds that every basis can be converted into the standard basis. From $\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}$, divide $R_2$ by $-2$ to get $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, then use the second row to make the entry above it zero ($R_1 \to R_1 - R_2$) and get $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ again, the standard basis. So $\{(1, 1), (1, -1)\}$ is another form of the basis, and in that way the basis is not unique.

[Note for the writer: what the row reduction shows is that the matrix with columns $(1, 1)$ and $(1, -1)$ reduces to the identity, that is, both columns are pivot columns, so the two vectors form a basis of $\mathbb{R}^2$. Row operations change the vectors, so the two sets are different bases of the same space, not the same basis written differently.]

For $\mathbb{R}^3$, the slide gives the standard or canonical basis

$$\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$$

and two more bases:

$$\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \qquad \text{and} \qquad \begin{bmatrix} 0.5 \\ 0.8 \\ 0.4 \end{bmatrix}, \begin{bmatrix} 1.8 \\ 0.3 \\ 0.3 \end{bmatrix}, \begin{bmatrix} -2.2 \\ -3.3 \\ 1.5 \end{bmatrix}$$

The instructor says these three vectors, and not only those, also form a basis, so a basis is not unique for any vector space.

[Note for the writer: both sets are independent. The first matrix is upper triangular with ones on the diagonal (determinant 1). For the second, the determinant of the matrix with these columns is $0.5(0.45 + 0.99) - 1.8(1.2 + 1.32) - 2.2(0.24 - 0.12) = 0.72 - 4.536 - 0.264 = -4.08 \ne 0$.]

[01:08:39] He then turns to a set that is not a basis and asks why it is not a basis. The part ends here, mid-sentence; the example continues in part 4.


## Part 4 of 6 (01:06:34 to 01:14:22)

This short part finishes the topic of a basis and starts dimension. The instructor explains why $\{(1,0)^\top, (0,1)^\top\}$ is called the standard (canonical) basis of $\mathbb{R}^2$, shows that $\{(1,1)^\top, (1,-1)^\top\}$ is another basis by row reduction, and concludes that a basis is not unique while the standard basis is. He goes over other bases of $\mathbb{R}^3$ and a set of three vectors in $\mathbb{R}^4$ that is not a basis. He then defines the dimension of a vector space as the number of vectors in a basis, compares the dimension of a subspace with that of the whole space, states the rank-nullity theorem in terms of pivot and non-pivot columns, and shows that the y-axis has dimension 1. The part ends with a five-minute break. Throughout this part the screen shows a slide deck on basis and dimension that is not in the sources [on screen: the basis and dimension deck]; no notes page is written on here. The last notebook writing before it is the "Basis: Generating set, Span[A]" heading at the bottom of notes page 6 of the week 2 notebook, and the next is notes page 7 of the week 2 notebook (part 5). The transcript has no speech between 01:14:22 and 01:25:51 (the break).

### The standard basis of $\mathbb{R}^2$

[01:06:34] [on screen: the basis and dimension deck] The part opens mid-answer to the question that ends part 3 (what is the basis of $\mathbb{R}^2$?): the basis is

$$
\left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\},
$$

and this is called the standard basis, or the canonical basis.

[Instructor asks] Why are these called the standard basis? He answers himself: think of the first component as the x component and the second as the y component. On the x-axis the unit vector is $(1, 0)$, and on the y-axis the unit vector is $(0, 1)$. So the first basis vector is the column vector $(1,0)^\top$ and the second is the column vector $(0,1)^\top$.

### Another basis of $\mathbb{R}^2$: $(1,1)$ and $(1,-1)$

[01:06:34] The instructor now takes the two vectors $(1,1)^\top$ and $(1,-1)^\top$ and says that this set is also a basis of $\mathbb{R}^2$.

[Instructor asks] Why is this a basis? What are the conditions to form a basis? He answers himself: the vectors must be linearly independent, and (here, for $\mathbb{R}^2$) there should be two of them, each with two components.

To check linear independence, he puts the vectors as the columns of a matrix and checks whether all the columns are pivot columns. The entry under the first pivot must be made zero, so he subtracts row 1 from row 2:

$$
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\xrightarrow{R_2 \to R_2 - R_1}
\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}
$$

([01:07:37] row 2 becomes $1 - 1 = 0$ and $-1 - 1 = -2$.) The first column has a pivot and the second column also has a pivot, so both columns are pivot columns, and therefore the two vectors are linearly independent.

[01:07:37] The other thing to verify is that every vector $(a, b)$ of $\mathbb{R}^2$ can be expressed as a linear combination of these two vectors. He takes a new point, $(3, 4)$, as an example, and asks whether it can be written as

$$
\lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}.
$$

Simplifying gives one value for $\lambda_1$ and another for $\lambda_2$, and with these two values the combination gives $(3, 4)$. This means any vector of $\mathbb{R}^2$ can be expressed in this way. He does not work out the values aloud.

[Note for the writer: the system is $\lambda_1 + \lambda_2 = 3$ and $\lambda_1 - \lambda_2 = 4$. Adding gives $2\lambda_1 = 7$, so $\lambda_1 = 7/2$ and $\lambda_2 = 3 - 7/2 = -1/2$. Check: $\tfrac{7}{2}(1,1) - \tfrac{1}{2}(1,-1) = (3, 4)$. In general $(a, b) = \tfrac{a+b}{2}(1,1) + \tfrac{a-b}{2}(1,-1)$.]

So the standard basis is not the only basis; other sets are also bases. The basis is not unique, but the standard basis is unique.

### Every basis can be row reduced to the standard basis

[01:08:39] The instructor says every basis can be converted into the standard basis. He continues the row reduction from above. After the first step the matrix was $\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}$. Dividing row 2 by $-2$ gives

$$
\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}
\xrightarrow{R_2 \to R_2 / (-2)}
\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix},
$$

and then using this new row 2 to make the entry above it zero gives

$$
\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}
\xrightarrow{R_1 \to R_1 - R_2}
\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.
$$

So the standard basis is obtained again. In his words, the standard basis is "another form" of $(1,1)$ and $(1,-1)$, and in that way the basis is not unique.

[Note for the writer: the arithmetic is right. What the row reduction shows is that the matrix with columns $(1,1)^\top$ and $(1,-1)^\top$ is row equivalent to the identity matrix, that is, it has a pivot in every column and every row and is invertible. Row operations change the column vectors themselves, so the columns of the reduced matrix are not the original basis vectors; the reduction is a test that the set is a basis, not a way of turning one basis into another set of the same vectors.]

### Bases of $\mathbb{R}^3$, and a set in $\mathbb{R}^4$ that is not a basis

[01:08:39] [on screen: the deck, with the canonical basis of $\mathbb{R}^3$ and two further sets of three vectors] For $\mathbb{R}^3$, the instructor says, the standard or canonical basis is

$$
\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}.
$$

He points at two other sets of three vectors on the slide and says these also work as bases of $\mathbb{R}^3$, and not only those. In that way the basis is not unique for any vector space. He does not read out the entries.

[Note for the writer: the deck appears to follow the textbook Mathematics for Machine Learning (Deisenroth, Faisal and Ong), Example 2.16. There the two other bases of $\mathbb{R}^3$ are $\{(1,0,0)^\top, (1,1,0)^\top, (1,1,1)^\top\}$ and $\{(0.5,0.8,0.4)^\top, (1.8,0.3,0.3)^\top, (-2.2,-1.3,3.5)^\top\}$. These entries are not read out in the transcript, so they are a guess about what was on screen.]

[01:08:39] [Instructor asks] Then the slide shows a set that is not a basis: why is it not a basis? [unclear: he says "not a basis, why it is not a basis C?"; "C" may be a label on the slide.]

[01:09:40] The example is a set of vectors in $\mathbb{R}^4$. $\mathbb{R}^4$ means each vector has four components (he counts them: one, two, three, four). But there are only three vectors in the set.

[01:10:08] He suggests taking the first, second and third vectors and applying the usual check (row reduction) to verify whether they are linearly independent. He says they may not be linearly independent, and if they are not, they cannot form a basis. He repeats the conditions for a basis:

1. The first condition is linear independence. He says that for most of the problems this is the sufficient condition to verify whether a set is a basis.
2. The second condition: when working in $\mathbb{R}^4$, there should be four vectors. Here there are only three, so the fourth component cannot be produced. A fourth vector should be there.

By looking at these things, he concludes, the set does not form a basis. [He says "is not forming the linearly independent"; from the context he means it is not a basis.]

[Note for the writer: two corrections. (1) Linear independence alone is not sufficient for a basis in general: the set must also span the space. For exactly $n$ vectors in $\mathbb{R}^n$, linear independence is enough, which is probably what "most of the problems" means. (2) If the slide is the textbook's example, the set is $A = \{(1,2,3,4)^\top, (2,-1,0,2)^\top, (1,1,0,-4)^\top\}$, which IS linearly independent: from $\lambda_1(1,2,3,4) + \lambda_2(2,-1,0,2) + \lambda_3(1,1,0,-4) = 0$, the third component gives $3\lambda_1 = 0$, so $\lambda_1 = 0$; then $2\lambda_2 + \lambda_3 = 0$ and $-\lambda_2 + \lambda_3 = 0$ give $\lambda_2 = \lambda_3 = 0$. It fails to be a basis only because three vectors cannot span $\mathbb{R}^4$ (for example $(1,0,0,0)^\top$ is not a combination of them). "The fourth component cannot be produced" is better put as: a fourth independent direction cannot be produced.]

### Dimension of a vector space

[01:10:08] The instructor moves to dimension. The dimension (dimensionality) of a vector space is the number of vectors in a basis.

$$
\dim(V) = \text{number of vectors in a basis of } V.
$$

[01:11:15] If $U$ is a subspace of $V$, the number of vectors in a basis of $U$ may be smaller than the number of vectors in a basis of $V$. So $\dim(U)$ is smaller than (or equal to) $\dim(V)$ when $U$ is a subspace of $V$, and if $U = V$, then $\dim(U) = \dim(V)$:

$$
U \subseteq V \implies \dim(U) \le \dim(V), \qquad \dim(U) = \dim(V) \text{ when } U = V.
$$

[Note for the writer: for finite-dimensional spaces the textbook statement is $\dim(U) = \dim(V)$ if and only if $U = V$.]

### The rank-nullity theorem

[01:11:15] Next is a theorem, the rank-nullity theorem. When a matrix $A$ is reduced with row operations, the pivot columns and the non-pivot columns can be identified. The number of pivot columns plus the number of non-pivot columns equals the dimension of the vector space $V$ [he says "for $V$, we are having", referring to the slide].

[01:12:16] The pivot columns give the rank of $A$: the rank of $A$ equals the number of pivot columns. The non-pivot columns give the nullity. He explains the name: the nullity is about vectors that are mapped to zero, the vectors which, when multiplied by $A$, give the zero vector. Rank plus nullity gives the dimension of the vector space:

$$
\operatorname{rank}(A) + \operatorname{nullity}(A) = \text{number of pivot columns} + \text{number of non-pivot columns}.
$$

[Note for the writer: precisely, for an $m \times n$ matrix $A$, $\operatorname{rank}(A) + \dim(\ker A) = n$, the number of columns, which is the dimension of the domain $\mathbb{R}^n$ (the space the vectors $x$ in $Ax$ live in). The nullity is the dimension of the null space $\{x : Ax = 0\}$ (from part 1); it equals the number of non-pivot columns because each non-pivot column gives one free variable in the solution of $Ax = 0$. The non-pivot columns themselves are not the vectors mapped to zero.]

### The y-axis has dimension 1

[01:12:16] He says "one second" and turns to an example of the dimension of a vector space.

[01:13:19] Take the y-axis. The points on the y-axis are of the form $(0, b)$, where $b$ can be any real number. Taking $b = 1$ gives $(0, 1)$, and this one vector is enough to produce all the points of the y-axis:

$$
\text{y-axis} = \left\{ \begin{bmatrix} 0 \\ b \end{bmatrix} : b \in \mathbb{R} \right\} = \operatorname{span}\left\{ \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}, \qquad \begin{bmatrix} 0 \\ b \end{bmatrix} = b \begin{bmatrix} 0 \\ 1 \end{bmatrix}.
$$

The basis vector has two components, but only one vector is needed, so the dimension of the y-axis is 1. This follows from the definition he has written: the dimension is the number of vectors in the basis, not the number of components. To represent the y-axis, only $(0, 1)$ is needed: the x component is 0 and the y component is 1.

[01:14:22] So there is only one vector in the basis, and the dimension of this vector space is 1.

[Note for the writer: this matches the remark in the textbook that the dimension of a space is not the number of components of its vectors.]

### Break

[01:14:22] The instructor says he will come to finding a basis next. He mentions this is his third class since the morning, and briefly looks at a message [unclear: something about "check subspace"].

- Logistics: this class runs from 4:30 to 6:30; the instructor gives a five-minute break here, and the class resumes at 01:25:51 (part 5) with finding a basis.

[The part ends here, at the break; the next speech in the transcript is at 01:25:51.]


## Part 5 of 6 (01:25:51 to 01:44:16)

This part starts after the break. The instructor finishes Lecture 2 with one worked example: finding a basis of the subspace spanned by four vectors in $\mathbb{R}^5$ by row reducing the matrix of those vectors and keeping the original columns that hold pivots (notes page 7 of the week 2 notebook). He then starts Lecture 3 on a new notebook page (notes page 1 of the week 3 notebook, headed "Lecture 03, 21/11/26"): the length of a vector, the $p$-norm with the Manhattan ($L_1$) and Euclidean ($L_2$) norms as special cases, the formal definition of a norm as a function with three properties, the dot product written as $x^\top y$, and the three properties that make an operation an inner product. The welcome back after the break and a check that the class could see the screen are left out.

### Finding a basis with the row echelon form (notes page 7 of the week 2 notebook)

[01:26:02] The instructor recalls that a basis can be found from a generating set and its span, as shown before the break, but that of the three approaches the row echelon form is the most suitable. The method: write the vectors as the columns of a matrix $A$, the original matrix. Apply row operations to bring $A$ to echelon form. In the echelon form, identify the pivot columns. Then go back to the original matrix $A$ and take the columns in the same positions. Those columns, separated out from the original matrix, form a basis.

[01:27:10] He gives an example with four vectors $x_1, x_2, x_3, x_4$, each with five components. The question is whether these four vectors form a basis of the subspace $U$ they span, and if not, which of them do. He explains that $U$ is a subspace of $\mathbb{R}^5$: the vectors have five components, but to fill $\mathbb{R}^5$ one would need five vectors, and there are only four, so what they produce is a subspace. The task is to find which of the vectors form a basis of it.

[01:28:19] The vectors are the columns of the original matrix (notes page 7 of the week 2 notebook):

$$
x_1 = \begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix},\quad
x_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix},\quad
x_3 = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix},\quad
x_4 = \begin{bmatrix} -1 \\ 8 \\ -5 \\ -6 \\ 1 \end{bmatrix},
\qquad
A = \begin{bmatrix}
1 & 2 & 3 & -1 \\
2 & -1 & -4 & 8 \\
-1 & 1 & 3 & -5 \\
-1 & 2 & 5 & -6 \\
-1 & -2 & -3 & 1
\end{bmatrix}
$$

[Note for the writer: the instructor reads the first entry of $x_4$ as 1, and the notebook page shows 1 in the top right corner of $A$. It must be $-1$: every later step on the page uses $-1$ (the first row of the next matrix ends in $-1$, and $8 - 2(-1) = 10$, $-5 + (-1) = -6$, $-6 + (-1) = -7$, $1 + (-1) = 0$ give the fourth column shown). With $+1$ the fourth column after the first step would be $6, -4, -5, 2$ instead. This is the example of finding a basis from the Mathematics for Machine Learning textbook, where $x_4 = [-1, 8, -5, -6, 1]^\top$.]

[01:28:19] Using the 1 in the top left corner as the pivot, he makes the remaining entries of the first column zero ($R_2 \to R_2 - 2R_1$, $R_3 \to R_3 + R_1$, $R_4 \to R_4 + R_1$, $R_5 \to R_5 + R_1$). He reads the result out column by column: first column $1, 0, 0, 0, 0$; second $2, -5, 3, 4, 0$; third $3, -10, 6, 8, 0$; fourth $-1, 10, -6, -7, 0$:

$$
\sim
\begin{bmatrix}
1 & 2 & 3 & -1 \\
0 & -5 & -10 & 10 \\
0 & 3 & 6 & -6 \\
0 & 4 & 8 & -7 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

[Note for the writer: checked. Second row $(2, -1, -4, 8) - 2(1, 2, 3, -1) = (0, -5, -10, 10)$; third row $(-1, 1, 3, -5) + (1, 2, 3, -1) = (0, 3, 6, -6)$; fourth row $(-1, 2, 5, -6) + (1, 2, 3, -1) = (0, 4, 8, -7)$; fifth row $(-1, -2, -3, 1) + (1, 2, 3, -1) = (0, 0, 0, 0)$.]

[01:29:23] Working further with the second column to make the entries below it zero, he writes the final matrix:

$$
\sim
\begin{bmatrix}
1 & 2 & 3 & -1 \\
0 & 1 & 2 & -2 \\
0 & 0 & 0 & 1 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

[Note for the writer: the steps he skips, all checked: divide the second row by $-5$ to get $(0, 1, 2, -2)$; then third row $(0, 3, 6, -6) - 3(0, 1, 2, -2) = (0, 0, 0, 0)$ and fourth row $(0, 4, 8, -7) - 4(0, 1, 2, -2) = (0, 0, 0, 1)$; swap the zero row and the row $(0, 0, 0, 1)$ to reach the matrix above.]

[01:29:23] The pivots are in the first column (first row), the second column (second row) and the fourth column (third row). The third column has no pivot. So the pivot columns are the first, second and fourth, which means $x_1$, $x_2$ and $x_4$; not $x_3$. [on screen: notes page 7 of the week 2 notebook, with $x_1$, $x_2$ and $x_4$ ticked above the columns and the third column crossed out]

[01:30:30] Therefore $x_1, x_2, x_4$ form a basis of $U$, and $x_3$ can be left out. [Note for the writer: so $\dim U = 3$. One can check that $x_3 = -x_1 + 2x_2$: $-(1, 2, -1, -1, -1) + 2(2, -1, 1, 2, -2) = (3, -4, 3, 5, -3)$, which is why it adds nothing.] With this the instructor completes Lecture 2.

### Lecture 3 begins: the length of a vector (notes page 1)

[01:30:30] The instructor starts Lecture 3 straight away and opens the Lecture 3 notebook (notes page 1, headed "Lecture 03, 21/11/26").

[01:31:29] He explains what the lecture is about. This part is analytical geometry, which he describes as very simple: it deals with the usual vectors met before, such as $a\hat{i} + b\hat{j}$. For such a vector one evaluates its length or magnitude, and from it forms the unit vector. Given two vectors $a_1\hat{i} + b_1\hat{j}$ and $a_2\hat{i} + b_2\hat{j}$, one can ask for the angle between them. These are the things to be discussed now, and they also help to identify redundancy.

[01:31:29] Write $\bar{r} = a\hat{i} + b\hat{j}$. Up to intermediate level (class 10 + 2) and at BTech level the length of this vector is written $|\bar{r}|$, the square root of the $\hat{i}$ coefficient squared plus the $\hat{j}$ coefficient squared:

$$
|\bar{r}| = \sqrt{a^2 + b^2}.
$$

[01:32:32] Now two extra bars are used, $\|\bar{r}\|$, and this is called the **norm**. The norm is again the length of the vector. This is one kind of length; different lengths of vectors can also be defined. He names the Manhattan norm, the Euclidean norm and, more generally, the $p$-th norm.

### The p-norm, with the Manhattan and Euclidean norms (notes page 1)

[01:34:19] Let $\bar{x}$ be a vector with $n$ components, $\bar{x} = (x_1, x_2, \ldots, x_n)$, written otherwise as a column vector [heard: caller letter] (notes page 1). Its $p$-norm [heard: it norm] is the first component to the power $p$, plus the second component to the power $p$, and so on up to the $n$-th component to the power $p$, with the whole sum raised to the power $\frac{1}{p}$. This is called the $p$-norm [heard: Python]:

$$
\|\bar{x}\|_p = \left( |x_1|^p + |x_2|^p + \cdots + |x_n|^p \right)^{1/p}.
$$

[Note for the writer: the instructor says the whole sum is raised to the power "one by two"; the notebook writes $\frac{1}{p}$, which is correct. The notebook also writes the general formula without absolute value signs, $(x_1^p + \cdots + x_n^p)^{1/p}$, but puts them in for $p = 1$ and $p = 2$; the standard definition uses $|x_i|^p$.]

[01:34:19] **$p = 1$: the Manhattan norm.** Manhattan is a city [unclear: he starts to say where, and something about a data space]. Putting $p = 1$, each component is raised to the power 1 and the whole to the power $\frac{1}{1}$, which leaves just the absolute values (the positive values) of the components:

$$
\|\bar{x}\|_1 = \left( |x_1|^1 + |x_2|^1 + \cdots + |x_n|^1 \right)^{1/1} = |x_1| + |x_2| + \cdots + |x_n|.
$$

[01:35:22] **$p = 2$: the Euclidean norm**, also called the $L_2$ norm [heard: EL do not]. This is the norm used in machine learning to build the loss function; most of the time it is the $L_2$ norm that is used. Substituting $p = 2$:

$$
\|\bar{x}\|_2 = \left( |x_1|^2 + |x_2|^2 + \cdots + |x_n|^2 \right)^{1/2} = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2}.
$$

[01:36:24] He repeats that this $L_2$ norm is the one used most of the time in machine learning [heard: visual learning] and deep learning [unclear: "learnings"].

### The L2 norm as the distance from the origin (notes page 1)

[01:36:24] The $L_2$ norm is the same as the distance from the origin. Take the origin $0 = (0, 0, \ldots, 0)$ with $n$ zeros, and $\bar{x} = (x_1, x_2, \ldots, x_n)$. By the formula for the distance between two points,

$$
\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2 + \cdots + (x_n - 0)^2},
$$

which is again the $L_2$ norm. So the $L_2$ norm is the distance of the vector from the origin, and this is called the norm.

### A norm is a function

[01:36:24] The norm is a function. Example: $\bar{x} = (1, 2)$. Its $L_2$ norm is the first component squared plus the second component squared, under a square root:

$$
\|\bar{x}\|_2 = \sqrt{1^2 + 2^2} = \sqrt{5}.
$$

This is a real number. The input is a vector and the output is a real number, so the norm maps vectors to real numbers.

[01:37:27] He then reads the formal definition [on screen: a definition of a norm, not in the notebook, apparently from a deck or the textbook]. A norm on a vector space $V$ is a function, written with double bars,

$$
\|\cdot\| : V \to \mathbb{R}, \qquad x \mapsto \|x\|,
$$

which assigns to each vector $x$ its length $\|x\|$, such that for all $\lambda \in \mathbb{R}$ and $x, y \in V$ the following three properties hold. If they hold, the function is called a norm.

[01:37:27] 1. **Absolutely homogeneous:** $\|\lambda x\| = |\lambda| \, \|x\|$. Multiplying $x$ by $\lambda$ and then taking the length gives the same value as taking the length of $x$ and multiplying it by the positive value $|\lambda|$.

[01:38:28] 2. **Triangle inequality:** $\|x + y\| \le \|x\| + \|y\|$. The sum of the lengths of the individual vectors is greater than or equal to the length of their combination.

[01:38:28] 3. **Positive definite:** $\|x\| \ge 0$, and $\|x\| = 0$ if and only if $x = 0$. The length of a vector is always positive, and it is zero only for the zero vector: if $\bar{x}$ has only zero components, its length is $\sqrt{0^2 + 0^2 + \cdots + 0^2} = 0$. [Note for the writer: the instructor says the length is "greater than 0" every time; the property is $\|x\| \ge 0$, with $\|x\| > 0$ for every nonzero $x$.]

[01:38:28] A function on the vector space $V$ that satisfies these three properties is called a norm. From this the $L_2$ norm has been introduced.

### The dot product, as a vector product and as a matrix product (notes page 1)

[01:39:33] Next comes the inner product, which is defined so that it gives a norm. In computer terminology it is written $x^\top y$; in mathematics it is written $x \cdot y$.

[Instructor asks] [01:39:33] Take $x = \hat{i} + \hat{j}$ and $y = \hat{i} - 2\hat{j}$. From previous knowledge, what is $x \cdot y$, the dot product?

[01:40:34] The instructor works it: multiply the $\hat{i}$ components together and the $\hat{j}$ components together:

$$
(\hat{i} + \hat{j}) \cdot (\hat{i} - 2\hat{j}) = (1)(1) + (1)(-2) = 1 - 2 = -1.
$$

[01:40:34] Now the same with $x^\top y$. The vector $\hat{i} + \hat{j}$ is the column vector $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and $\hat{i} - 2\hat{j}$ is the column vector $\begin{bmatrix} 1 \\ -2 \end{bmatrix}$. In $x^\top y$, $x^\top$ is a row vector and $y$ stays a column vector, and matrix multiplication gives

$$
x^\top y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ -2 \end{bmatrix} = (1)(1) + (1)(-2) = -1,
$$

the same answer. The first is the vector notation and the second the matrix notation. The matrix notation is what is used when working with algorithms: algorithms use only this transpose form. His reason is the number of for loops: operating in the first way needs two for loops, while the matrix way needs only one, and decreasing the number of for loops decreases the computational expense. [Note for the writer: kept as said. A dot product of two $n$-vectors is a single sum over $i$ in either notation; the practical gain of writing $x^\top y$ is that matrix and vector operations are carried out by fast library routines (vectorised code) instead of hand-written loops.]

[01:41:35] He warns that $x^\top y$ will haunt [heard: hunt] the students throughout the course, up to Lecture 16 at the end of the sessions: how $x^\top y$ is defined will keep coming back.

[01:42:12] The dot product in general (notes page 1). Let $x$ be a column vector with $n$ components and $y$ a vector with the same number $n$ of components; the number of components must be the same. Then

$$
x = [x_1, x_2, \ldots, x_n]^\top, \quad y = [y_1, y_2, \ldots, y_n]^\top,
$$

$$
x^\top y = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}
\begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}
= x_1 y_1 + x_2 y_2 + \cdots + x_n y_n = \sum_{i=1}^{n} x_i y_i .
$$

Component by component: $x_1$ times $y_1$, plus $x_2$ times $y_2$, and so on up to $x_n y_n$; for $i = 1$ the term is $x_1 y_1$, for $i = 2$ it is $x_2 y_2$, and so on. This is called the inner product, here the dot product.

### What makes an operation an inner product

[01:43:14] To define an inner product in general, an operation has to satisfy some conditions. He first says two, then lists three: bilinearity, the symmetric property and the positive definite property.

[01:43:14] 1. **Bilinear.**

[01:43:14] 2. **Symmetric.** He recalls that a matrix is symmetric when $A^\top = A$. Here symmetric means the operation gives the same result in either order: $\langle x, y \rangle = \langle y, x \rangle$.

[01:43:14] 3. **Positive definite.** When the operation is applied to $x$ with itself, the result is greater than 0: $\langle x, x \rangle > 0$ for $x \neq 0$, and $\langle x, x \rangle = 0$ if and only if $x = 0$, the zero vector.

[01:44:16] An operation, written $\Omega$, that is bilinear, symmetric and positive definite is called an inner product. A vector space $V$ together with an inner product defined on it, $(V, \langle \cdot, \cdot \rangle)$, is called an inner product space. He tells the class this is not a big issue and there is nothing to worry about in symmetric positive definite matrices: he will explain them very simply. [Note for the writer: the instructor names bilinearity without saying what it means. It means the operation is linear in each argument when the other is held fixed: $\langle \lambda x + \psi y, z \rangle = \lambda \langle x, z \rangle + \psi \langle y, z \rangle$, and the same in the second argument.]

[01:44:16] The part ends here, as he turns to symmetric positive definite matrices (heading "Symmetric, PSD matrices" at the bottom of notes page 1); the explanation continues in part 6.


## Part 6 of 6 (01:45:06 to 02:06:12)

This part finishes the topic of symmetric positive definite matrices and the inner product, then moves to length and the Cauchy-Schwarz inequality. The instructor first finds the coordinates of the point $(2, 1)$ with respect to the basis $\{(1,1), (1,-1)\}$, then checks a matrix built from that basis for symmetry and positive definiteness, and shows a second example in which the inner product is written as $\hat{x}^\top A \hat{y}$ with $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$. He then defines length from the inner product, states the Cauchy-Schwarz inequality and proves it step by step. He closes with what comes in the next class (metric space, orthonormal basis, Gram-Schmidt) and answers one question about a transpose step in the proof. On screen: notes pages 1 (bottom), 2 and 3 of the week 3 notebook (`notes/slide-01.png` to `slide-03.png`); from 01:48 to 01:49 and from 01:52 to 01:56 he also reads from material that is not in the sources, probably a slide deck. The lecture ends in this part; the transcript stops at 02:06:12.

### Coordinates of a point with respect to a new basis

[01:45:06] [notes page 1 of the week 3 notebook, bottom, under the heading "Symmetric, PSD matrices"] The instructor returns to the heading he wrote for symmetric positive definite matrices (he says "PSD, positive definite"; see the note below). As he said before, a point $(a, b)$ can be expressed as a linear combination of the canonical basis, also called the standard or ordered basis:

$$
\begin{bmatrix} a \\ b \end{bmatrix} = a \begin{bmatrix} 1 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \end{bmatrix}.
$$

The point $(a, b)$ is written as a column vector; $a$ is called the $x$ coordinate and $b$ the $y$ coordinate.

[Note for the writer: PSD usually stands for positive semi-definite ($x^\top A x \ge 0$ for every $x$). What the instructor defines and tests in this part is positive definite ($x^\top A x > 0$ for every $x \neq 0$), which is the property an inner product needs. He uses "PSD" for positive definite throughout, here and on notes page 2.]

[01:46:09] For example, take the point $(2, 1)$. With respect to the standard basis,

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

and the coefficients 2 and 1 are called the coordinates of the point. Now he keeps the same point but changes the basis to $\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ -1 \end{bmatrix} \right\}$. To find the coordinates of $(2, 1)$ in this basis, express it as a linear combination of these two vectors:

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} \lambda_1 + \lambda_2 \\ \lambda_1 - \lambda_2 \end{bmatrix}.
$$

So $\lambda_1 + \lambda_2$ equals the first component, 2, and [01:47:10] [notes page 2, top] $\lambda_1 - \lambda_2$ equals the second component, $+1$:

$$
\begin{aligned}
\lambda_1 + \lambda_2 &= 2 \\
\lambda_1 - \lambda_2 &= 1
\end{aligned}
$$

Adding the two equations cancels $\lambda_2$: $2\lambda_1 = 3$, so $\lambda_1 = 3/2$. Substituting back, $\lambda_2 = 2 - 3/2 = 1/2$. Therefore

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = \frac{3}{2} \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \frac{1}{2} \begin{bmatrix} 1 \\ -1 \end{bmatrix},
$$

and $\left( \tfrac{3}{2}, \tfrac{1}{2} \right)$ are the coordinates of $(2, 1)$ with respect to the new basis $\{(1, 1), (1, -1)\}$.

[Check: $\tfrac{3}{2}(1,1) + \tfrac{1}{2}(1,-1) = (2, 1)$. Correct.]

[01:48:13] This is how to find the coordinates of a point with respect to two different bases. With respect to the standard basis, the coordinates of $(2, 1)$ are $(2, 1)$ itself. With the basis changed to $(1, 1)$ and $(1, -1)$, there is no question of whether these form a basis: they are linearly independent and [unclear: they span the plane] [heard: "they can express the things that is damn shift"], so they form a basis. With respect to this basis, $(2, 1)$ is expressed with the coefficients $3/2$ and $1/2$, and these are its coordinates in the new basis.

### The inner product through a matrix, and the positive definite test

[01:48:13] [on screen: apparently a slide, not in the sources] Using this simple idea, the instructor says, the inner product can be written with a matrix $A$:

$$
\langle x, y \rangle = \hat{x}^\top A \hat{y},
$$

where $\hat{x}$ is the coordinate vector of $x$ and $\hat{y}$ the coordinate vector of $y$ [01:49:13] with respect to some ordered basis $B$, not necessarily the canonical basis. With respect to that basis we can express the matrix $A$, and this matrix $A$ is a symmetric, positive definite matrix.

[01:49:13] [notes page 2] He takes as his matrix the one for the basis $(1,1)$, $(1,-1)$:

$$
A = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}.
$$

To check that it is symmetric, take the transpose: $A^\top = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = A$, the same matrix, so $A$ is symmetric.

[01:50:16] To check that it is positive definite, take a vector $a = [a_1, a_2]^\top$ and check whether $a^\top A a > 0$ (he also writes the general form $x^\top A x > 0$ beside it, and "A is PSD"):

$$
a^\top A a = [a_1, a_2] \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} \begin{bmatrix} a_1 \\ a_2 \end{bmatrix}.
$$

Row into column first: $A a = \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix}$. Then row into column again:

$$
\begin{aligned}
a^\top A a &= [a_1, a_2] \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix} = a_1(a_1 + a_2) + a_2(a_1 - a_2) \\
&= a_1^2 + a_1 a_2 + a_1 a_2 - a_2^2 \\
&= a_1^2 + 2a_1 a_2 + a_2^2 - 2a_2^2 \\
&= (a_1 + a_2)^2 - 2a_2^2.
\end{aligned}
$$

[01:51:17] He writes $(a_1 + a_2)^2 - 2a_2^2 > 0$, then pauses as if something is off [unclear: "No, this is somewhere it is"] and moves on.

[Note for the writer: the algebra is right, but the conclusion does not hold. $(a_1 + a_2)^2 - 2a_2^2$ is not positive for every nonzero $a$: for $a = (0, 1)$ it is $1 - 2 = -1$. So $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is symmetric but not positive definite (its determinant is $-2$, its eigenvalues are $\pm\sqrt{2}$); it is indefinite. Also, the matrix in $\langle x, y \rangle = \hat{x}^\top A \hat{y}$ is not the matrix whose columns are the basis vectors: its entries are $A_{ij} = \langle b_i, b_j \rangle$. For the basis $(1,1), (1,-1)$ under the dot product, $A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$, which is symmetric positive definite. Check with the coordinates found above: $x = (2,1)$ has $\hat{x} = (3/2, 1/2)$, and $\hat{x}^\top A \hat{x} = 2 \cdot \tfrac{9}{4} + 2 \cdot \tfrac{1}{4} = 5 = 2^2 + 1^2$. The post should not present $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ as positive definite.]

[01:52:01] The rule, he says, is that this quantity must be greater than 0 every time. If $x^\top A x > 0$ every time, the matrix $A$ is called positive definite; this structure, $x^\top A x$, is always what we take and multiply out as above. If it is not greater than 0, the matrix is not positive definite. That is how to decide about whatever matrix $A$ is given.

[Note for the writer: "every time" means for every nonzero vector $x$; for $x = 0$ the value is always 0.]

### An inner product written with a symmetric positive definite matrix

[01:52:01] [on screen: apparently a slide, not in the sources; the example below is not in the notes] With respect to the standard basis $e_1 = (1, 0, \dots, 0)$, $e_2 = (0, 1, 0, \dots, 0)$, ..., $e_n = (0, \dots, 0, 1)$, the inner product is $x^\top A x$ [meaning $x^\top A y$] with $A$ the identity matrix, and the identity matrix is symmetric, positive definite, everything. So the dot product is the case $A = I$.

He then takes a different basis, $\left\{ \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$ [heard: "a 1101, one 101"], and the point $x = (2, 1)$. It can be expressed as 2 times the first vector and $-1$ times the second:

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 1 \end{bmatrix} - 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

[01:53:04] so $\hat{x} = (2, -1)$ is the coordinate vector of the point $(2, 1)$. For $y = (1, 2)$, using the same two vectors, $(1, 2)$ is 1 times the first plus 1 times the second:

$$
\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix},
$$

so $\hat{y} = (1, 1)$.

[Check: $2(1,1) - (0,1) = (2,1)$ and $(1,1) + (0,1) = (1,2)$. Both correct.]

The inner product is then $\langle x, y \rangle = \hat{x}^\top A \hat{y}$, where the matrix he has taken is

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}.
$$

To check that this matrix is positive definite, take $a = [a_1, a_2]^\top$ and multiply row into column:

$$
[a_1, a_2] \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} = [\,2a_1 + a_2,\; a_1 + 3a_2\,],
$$

[01:54:05] and multiplying again by $\begin{bmatrix} a_1 \\ a_2 \end{bmatrix}$:

$$
\begin{aligned}
a^\top A a &= a_1(2a_1 + a_2) + a_2(a_1 + 3a_2) \\
&= 2a_1^2 + a_1 a_2 + a_1 a_2 + 3a_2^2 \\
&= 2a_1^2 + 2a_1 a_2 + 3a_2^2.
\end{aligned}
$$

Now he splits the terms: take one $a_1^2$, the $2a_1 a_2$ and one $a_2^2$ to make a perfect square; what remains is one $a_1^2$ and two $a_2^2$:

$$
a^\top A a = (a_1 + a_2)^2 + a_1^2 + 2a_2^2.
$$

A whole square always gives a non-negative value, and each term here is a square, so the sum is positive everywhere [for $a \neq 0$]. Therefore the matrix $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ is symmetric and positive definite; that is what this example sets out to verify.

[Check: $(a_1 + a_2)^2 + a_1^2 + 2a_2^2 = 2a_1^2 + 2a_1 a_2 + 3a_2^2$. Correct. The sum is 0 only when $a_1 = a_2 = 0$.]

[Note for the writer: the instructor does not compute the inner product itself. With his numbers, $A\hat{y} = (2 + 1, 1 + 3) = (3, 4)$ and $\hat{x}^\top A \hat{y} = 2 \cdot 3 + (-1) \cdot 4 = 2$. Note also that this $A$ is an arbitrary symmetric positive definite matrix, so it defines a new inner product; it is not the dot product seen through the basis $(1,1), (0,1)$. For the dot product the matrix would be $A_{ij} = b_i^\top b_j = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$, giving $\hat{x}^\top A \hat{y} = (2, -1) \cdot (3, 2) = 4 = (2,1) \cdot (1,2)$.]

[01:55:07] So the inner product $\langle x, y \rangle$ can be expressed as the coordinate vector of $x$, times a matrix, times the coordinate vector of $y$. The coordinates come from expressing $x$ (and likewise $y$) as a linear combination of another basis, and the matrix $A$ is symmetric and positive definite [he says "PSD, positive definite"]. The inner product can be defined in this way too; he asks the class to keep this point in mind.

### Length from the inner product

[01:55:07] [on screen: apparently a slide, not in the sources] Next, lengths and distances, which he calls very simple. Using the inner product we can define length. The norm satisfies

$$
\|x\|^2 = x^\top x = \langle x, x \rangle,
$$

so removing the square,

$$
\|x\| = \sqrt{\langle x, x \rangle}.
$$

[01:56:09] In an inner product vector space, this induced norm satisfies the Cauchy-Schwarz inequality [heard: "cos squares inequality", "cosine squares inequality"]: the absolute value of the inner product is less than or equal to the norm of $x$ times the norm of $y$,

$$
|\langle x, y \rangle| \le \|x\| \, \|y\|.
$$

This has to be proved.

### Proof of the Cauchy-Schwarz inequality

[01:56:09] [notes page 2, bottom, under the heading "Cauchy-Schwarz Inequality"] With about four minutes left in the session, he proves it. Let $u$ and $v$ be two vectors, and consider the vector $u - \alpha v$. [01:57:24] Working with the length of $u - \alpha v$ lets him "play a little bit" with the mathematics. The length of $u - \alpha v$ is its norm $\|u - \alpha v\|$, and a norm is always greater than or equal to 0:

$$
\|u - \alpha v\| \ge 0.
$$

He takes the square of this length. As he said a moment ago (he writes $\|a\|^2 = a^\top a$ at the side), the squared norm is $x^\top x$, the inner product of $x$ with itself; removing the square gives the square root. [01:58:25] So

$$
\begin{aligned}
\|u - \alpha v\|^2 &= (u - \alpha v)^\top (u - \alpha v) \\
&= (u^\top - \alpha v^\top)(u - \alpha v).
\end{aligned}
$$

Applying the transpose to the whole bracket gives $u^\top - \alpha v^\top$. Strictly this would be $v^\top \alpha^\top$, but $\alpha$ is a real number, so its transpose is itself and the order does not matter. Multiplying out ($u^\top$ times $u$; $\alpha$ is a number and goes outside, giving $\alpha\, u^\top v$; then $\alpha\, v^\top u$; then $\alpha^2 v^\top v$):

$$
\|u - \alpha v\|^2 = u^\top u - \alpha\, u^\top v - \alpha\, v^\top u + \alpha^2\, v^\top v \ge 0.
$$

He asks the class to remember that this is greater than or equal to 0 every time, because it is the length of a vector, a norm, [01:59:27] and a norm is always $\ge 0$.

Now he chooses

$$
\alpha = \frac{u^\top v}{\|v\|^2}
$$

and replaces $\alpha$ by this quantity wherever it appears. Using $u^\top u = \|u\|^2$ and $v^\top v = \|v\|^2$:

$$
\|u - \alpha v\|^2 = \|u\|^2 - \frac{u^\top v}{\|v\|^2}\, u^\top v - \frac{u^\top v}{\|v\|^2}\, v^\top u + \left( \frac{u^\top v}{\|v\|^2} \right)^2 \|v\|^2 \ge 0.
$$

[02:00:33] [notes page 3] Simplifying each term: $u^\top v \cdot u^\top v = (u^\top v)^2$, and in the last term $\|v\|^4$ in the denominator times $\|v\|^2$ leaves $\|v\|^2$:

$$
\|u\|^2 - \frac{(u^\top v)^2}{\|v\|^2} - \frac{(u^\top v)(v^\top u)}{\|v\|^2} + \frac{(u^\top v)^2}{\|v\|^2} \ge 0.
$$

The second term (with a minus) and the fourth term (with a plus) are the same, so they cancel. [02:01:35] What is left is

$$
\|u\|^2 - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \ge 0.
$$

Multiplying through by $\|v\|^2$:

$$
\|u\|^2 \|v\|^2 - (u^\top v)(v^\top u) \ge 0.
$$

For the second factor he writes $v^\top u$ as the transpose of $u^\top v$:

$$
\|u\|^2 \|v\|^2 - (u^\top v)(u^\top v)^\top \ge 0,
$$

and this product is the modulus of $u^\top v$, squared:

$$
\|u\|^2 \|v\|^2 - |u^\top v|^2 \ge 0.
$$

[02:02:36] He first writes this with an equals sign, then corrects himself: since the expression is greater than or equal to 0, moving the term across gives "smaller than or equal to". At the side he writes the reason: $a - b \ge 0$ means $a \ge b$, that is $b \le a$. So

$$
|u^\top v|^2 \le \|u\|^2 \|v\|^2,
$$

and removing the squares (taking square roots of both sides),

$$
|u^\top v| \le \|u\| \, \|v\|.
$$

He reminds the class once again that $a^\top b$ is the inner product of $a$ and $b$, $a^\top b = \langle a, b \rangle$ (circled on notes page 3), so this reads

$$
|\langle u, v \rangle| \le \|u\| \, \|v\|.
$$

[02:03:36] This is the Cauchy-Schwarz inequality [heard: "cosine squares inequality"], and the norm satisfies it.

[Note for the writer: the steps and the algebra are correct. Two points the instructor leaves out. First, the choice $\alpha = u^\top v / \|v\|^2$ and the multiplication by $\|v\|^2$ need $v \neq 0$; multiplying by $\|v\|^2 > 0$ keeps the direction of the inequality. If $v = 0$, both sides are 0 and the inequality holds trivially. Second, $u^\top v$ is a single number, so $(u^\top v)^\top = u^\top v$ and $(u^\top v)(v^\top u) = (u^\top v)^2 = |u^\top v|^2$. The proof is written for the dot product $u^\top v$; the same steps work for any inner product with $\langle u, v \rangle$ in place of $u^\top v$. This choice of $\alpha$ is the one that makes $\alpha v$ the projection of $u$ onto $v$, which links to orthogonal projections later.]

### What comes next

[02:03:36] The next class is tomorrow morning [22 November 2026; notes page 3 has the heading "Metric Space" and the date 22/11/26 below the proof]. It will start with the metric space. After the metric space comes a property that is important for the class: from it the orthonormal basis is defined. The orthonormal basis will help in principal component analysis (PCA), so the class will see how to get an orthonormal basis. There is one more theorem, Gram-Schmidt orthogonalization [heard: "Gram-Smith"], which will also be covered tomorrow, [unclear: "in the Lecture 3 itself"], starting with the metric space.

- Logistics: the next class is tomorrow morning, 22 November; the instructor will share the notes he has written ("whatever I have written") tomorrow.

### Question on the transpose step

[Instructor asks] [02:04:37] If anyone has any doubt, please let him know.

[Q] [02:04:41] A student asks about the step where, for $v^\top u$, the instructor wrote $(u^\top v)^\top$, and asks him to explain it on the page just shown.

[A] [02:04:57] The instructor finds the step and explains with the rule for the transpose of a product, which he writes in a box on notes page 3: $(ab)^\top = b^\top a^\top$. [02:05:10] So when there is $a^\top b$, it can be written as $(b^\top a)^\top$:

$$
a^\top b = (b^\top a)^\top.
$$

That is how the step is reached. The student says yes and thanks him.

[Check: with $a = v$ and $b = u$, $v^\top u = (u^\top v)^\top$, which is the step in the proof. Correct.]

### Close of the lecture

[02:05:27] Tomorrow the remaining part will be completed, starting with the definition of the metric space. [02:05:46] The instructor asks again for any doubts, and tells the class that if he is moving a little fast they can stop him and ask him to go slower. [Instructor asks] Should he close the lecture here? [Class] [02:06:06] A student says yes, and students thank him.

The part ends here, at 02:06:12, with the end of the lecture. The transcript stops here, although the recording runs to 2 h 51 min.


