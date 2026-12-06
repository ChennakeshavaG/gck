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
