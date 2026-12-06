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
