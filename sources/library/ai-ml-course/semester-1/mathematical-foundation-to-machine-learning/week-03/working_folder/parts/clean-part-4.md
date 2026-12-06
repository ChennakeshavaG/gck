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
