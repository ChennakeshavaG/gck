# Transcript: Lecture 4 recording (MFML week 4, 2026-11-22)

The recording made readable, joined from six cleaned parts. It finishes lecture 3 (metrics, angles, orthogonal matrices, orthonormal bases, Gram-Schmidt, elementary matrices and LU) and starts lecture 4 (decompositions, determinants) near the end. People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [Note for the writer: ...] slips and their corrections.

Notebook: the lecture 3 pages written on 22 Nov (after "Metric Space" on page 3 of the week 3 notebook) are not in the sources; the week 4 notebook starts at determinants.

## Part 1 of 6 (00:04:50 to 00:26:01)

This part finishes the material left over from lecture 3 before determinants begin. The instructor reopens the Lecture 3 notebook at the heading "Metric Space", dated 22/11/26, and defines the distance between two vectors as the norm of their difference, the three properties a metric must have (positive definite, symmetric, triangle inequality) and a metric space. He explains that a small distance between two features means they carry the same information. He then turns to angles and orthogonality: starting from the Cauchy-Schwarz inequality of lecture 3 he derives $\cos\theta = \frac{x^T y}{\|x\|\,\|y\|}$, and works out what the formula gives when the angle is 90, 0 and 180 degrees, with the example $(1,1)$ and $(1,-1)$. The screen shows notes page 3 of the week 3 notebook (week-03 `notes.pdf`), but only its heading "Metric Space" is in the exported file: everything written below it in this part is missing from the sources and is described as `[on screen: ...]`. No page of the week 4 notebook is on screen in this part. The greeting is left out.

### Back to lecture 3: metric spaces

[00:05:42] The instructor says the class stopped at metric spaces last time, and starts there: what a metric space is, how it behaves, and how it helps in understanding the data sets the class will see. He opens Lecture notes 3 [on screen: notes page 3 of the week 3 notebook, the heading "Metric Space" dated 22/11/26; the writing below the heading is not in the exported PDF].

### Inner product space and the distance between two vectors

[00:06:46] First a metric has to be defined. A metric is a measurement of distance: "metric" here means something like distance. Everything is defined only on vector spaces.

He takes an **inner product space**: a vector space together with the binary operation called the inner product. An inner product needs two vectors. He writes

$$\langle x, y \rangle = x^T y,$$

where $x$ is one vector and $y$ is another; the two slots in the angle brackets are the two components of the operation. With respect to this inner product the vector space is called an inner product space.

[00:07:47] Then he defines the metric, which is a distance. For two vectors $x$ and $y$ the distance between them is written $d(x, y)$ and is defined as the norm of their difference:

$$d(x, y) = \|x - y\|.$$

[heard: "norm of X minus 1", here and again a sentence later.] With this metric he next defines a metric space.

### Definition of a metric and a metric space

[00:08:52] Instead of writing all of that again, he writes the mapping

$$d : V \times V \to \mathbb{R}.$$

He explains why the domain is $V \times V$: $d$ takes two inputs, $x$ and $y$, an ordered pair, and $V \times V$ is the set of ordered pairs. $V \times V \times V$ would hold ordered triples $(x, y, z)$, and $V^n$ holds $n$ components. It is the same as writing $\mathbb{R}^n$: in $\mathbb{R}^2$ a point has two components, an ordered pair $(x_1, x_2)$; in $\mathbb{R}^3$ it has three, $(x, y, z)$ or $(x_1, x_2, x_3)$. Since $d$ uses an ordered pair, its domain is $V \times V$.

While writing out the mapping he says $d$ is "the norm of X minus norm Y". [Note for the writer: this is a slip of the tongue. The metric is $d(x,y) = \|x - y\|$, the norm of the difference, as defined a minute earlier. $\|x\| - \|y\|$ is a different quantity and can be negative; for example $x = (1, 0)$, $y = (2, 0)$ gives $\|x\| - \|y\| = -1$ while $\|x - y\| = 1$.]

A mapping $d : V \times V \to \mathbb{R}$ is called a **metric** [heard: "metric curve"] if it satisfies three properties.

**1. Positive definite.** [00:09:55] He reminds the class that he explained "positive definite" last time. The metric should always be greater than or equal to 0 ("actually, it should be every time positive"), for all $x, y \in V$:

$$d(x, y) \ge 0 \quad \text{for all } x, y \in V,$$

and if it is 0 then the two vectors are the same:

$$d(x, y) = 0 \iff x = y.$$

When the distance from $x$ to $y$ is 0, the vectors $x$ and $y$ coincide, so there is no distance between them. When $d$ satisfies these two conditions it is called positive definite. [Note for the writer: the precise statement is $d(x,y) \ge 0$, with $d(x,y) = 0$ exactly when $x = y$. So $d(x,y) > 0$ whenever $x \ne y$; "always positive" holds only for distinct vectors.]

**2. Symmetric.** The distance from $x$ to $y$ equals the distance from $y$ to $x$:

$$d(x, y) = d(y, x).$$

**3. Triangle inequality.** $d$ obeys the triangle inequality.

[00:10:57] He explains the triangle inequality with a story. Say $x$ is your home and $y$ is your office, and there is a straight way from one to the other. On the way you get a call from a friend at $z$ who asks to be picked up. Travelling from $x$ to $z$ and then from $z$ to the office $y$ is always longer than the straight way from home to office:

$$d(x, y) \le d(x, z) + d(z, y).$$

Sometimes this is called the **donkey's law**. [00:11:58] Somewhere there is a paper, and a donkey eats paper. If the path is straight, the donkey comes straight and eats it. But if the path bends, the total path the donkey follows is longer than the straight path. He then states it as: the distance from $x$ to $z$ is smaller than the distance from $x$ to $y$ plus $y$ to $z$; that is the triangle inequality [heard: "triangle input"].

[Note for the writer: the letters swap between the story and the final statement. In the story ($x$ home, $y$ office, $z$ friend) the inequality is $d(x,y) \le d(x,z) + d(z,y)$. The spoken version at 00:11:58, $d(x,z) \le d(x,y) + d(y,z)$, is the same rule with $y$ and $z$ renamed. Also, the detour is longer or equal, not always strictly longer: it is equal when the friend's place $z$ lies on the straight path between $x$ and $y$.]

**Metric space.** If the metric $d$ is positive definite, symmetric and obeys the triangle inequality, then the vector space $V$ together with $d$ is called a **metric space**, written $(V, d)$ [heard: "V gamma D"]. Whatever vector space is taken, $V$ together with $d$ is the metric space.

### Why the metric matters: similarity and redundancy

[00:13:00] The importance of the metric is that it evaluates the distance between $x$ and $y$. He sets out $x$, $y$, $z$ against $x$, $y$, $z$ and calls it a similarity matrix [on screen: a grid of distances between $x$, $y$, $z$, apparently with zeros on the diagonal; not in the sources] [unclear: the exact layout]. The distance from $x$ to $x$ is 0, from $y$ to $y$ is 0, and from $z$ to $z$ is 0. The value 0 means the two vectors are identical, so they are very similar.

- If the distance from $x$ to $y$ is very large, $x$ is not similar to $y$ and $y$ is not similar to $x$.
- If the distance from $x$ to $y$ is very small, almost 0, then $x$ and $y$ behave alike, so there is redundancy.

The metric is used this way to find redundancy between features. $(V, d)$ is called the metric space.

### Angles and orthogonality: why they matter

[00:13:00] He starts the next heading, angles and orthogonality [heard: "No angles and orthogonality"], and asks why they are so important.

[00:14:22] [on screen: the x-axis and y-axis drawn, with the unit vectors on each; not in the sources] On the x-axis the unit vector is $(1, 0)$ and on the y-axis it is $(0, 1)$. Last class the class saw that $(1, 0)$ and $(0, 1)$ form a basis of $\mathbb{R}^2$: any vector in $\mathbb{R}^2$ can be expressed as a linear combination of these two.

The angle between these two vectors is 90 degrees. He calls the first vector $a$ and the second $b$ and takes their dot product [heard: "the angle is a transpose B"; he means the dot product]:

$$a^T b = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} = 1 \cdot 0 + 0 \cdot 1 = 0.$$

When $a^T b = 0$ the angle between the two vectors is 90 degrees, which means they are not similar. [00:15:26] One carries its information in the x direction and the other in the y direction: they have perpendicular directions.

If two vectors have the same direction, they are parallel to each other. Then, as with the metric, one can see they are similar. If the metric is very small, $x$ and $y$ behave alike. In the same way, when two vectors are parallel, for example a feature $x$ and some feature $z$, they behave alike, so there is redundancy and one of the vectors can be deleted. To identify such cases, the class now studies angles and orthogonality.

### From the Cauchy-Schwarz inequality to the angle formula

[00:15:26] To find angles he uses the theorem proved last time, the **Cauchy-Schwarz inequality** [heard: "Cauchy squares inequality", "cost squares inequality"]. [00:16:40] [on screen: he scrolls back to the boxed result on notes page 3 of the week 3 notebook, the end of the proof that begins on notes page 2] The modulus of the inner product of two vectors $u$, $v$ is at most the product of their norms:

$$|\langle u, v \rangle| \le \|u\|\,\|v\|.$$

[Instructor asks] [00:16:40] He asks the class: if $|a| = 1$ and the modulus is removed, what is obtained? He asks students to unmute and answer, partly to check that they are able to unmute.

[00:17:44] No one answers, and he gives the answer himself. When $|a| = 1$, removing the modulus gives $a = +1$ or $a = -1$. In the same way, when $|a| = k$, removing the modulus gives $a = \pm k$: two values, $+k$ and $-k$. That is the case of equality. When there is an inequality, $|a| \le k$, then $a$ lies between those two values:

$$|a| \le k \iff -k \le a \le k.$$

The same applies to the inner product of $x$ and $y$. From the Cauchy-Schwarz inequality,

$$|\langle x, y \rangle| \le \|x\|\,\|y\|.$$

[00:18:48] Before removing the modulus, he divides both sides by $\|x\|$ and $\|y\|$:

$$\frac{|\langle x, y \rangle|}{\|x\|\,\|y\|} \le 1.$$

Just as $|a| \le 1$ gives $-1 \le a \le 1$, removing the modulus here gives

$$-1 \le \frac{\langle x, y \rangle}{\|x\|\,\|y\|} \le 1.$$

[Note for the writer: dividing by $\|x\|\,\|y\|$ needs both vectors to be nonzero. The angle between $x$ and $y$ is defined only for nonzero vectors.]

He points out that $\sin\theta$ lies between $-1$ and $+1$, and $\cos\theta$ also lies between $-1$ and $+1$, whatever $\theta$ is. [00:19:51] This quantity also lies between $-1$ and $+1$, so either $\sin\theta$ or $\cos\theta$ could be used, but most of the time only $\cos\theta$ is used. His reason: take $\theta = 0^\circ, 45^\circ, 90^\circ$.

| $\theta$ | $0^\circ$ | $45^\circ$ | $90^\circ$ |
| --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\frac{1}{\sqrt{2}}$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{1}{\sqrt{2}}$ | $0$ |

$\theta = 0$ means a very small angle. For a very small angle the sine gives almost 0, but the cosine gives 1. So when measuring small angles the cosine is the useful one, and the quantity is replaced by $\cos\theta$. [Note for the writer: the values in the table are correct. A further reason, not given in class: for angles between $0^\circ$ and $180^\circ$, $\cos\theta$ takes each value from $-1$ to $1$ exactly once, so the cosine fixes the angle uniquely and can be negative for obtuse angles. $\sin\theta$ is never negative on that range and repeats values ($\sin 30^\circ = \sin 150^\circ$), so it cannot tell an angle from its supplement.]

[00:20:51] Since this quantity lies between $-1$ and $+1$, as $\cos\theta$ does, and it gives the angle between the vectors, he writes

$$\cos\theta = \frac{\langle x, y \rangle}{\|x\|\,\|y\|}.$$

Because the inner product $\langle x, y \rangle$ is $x^T y$, this is also

$$\cos\theta = \frac{x^T y}{\|x\|\,\|y\|}.$$

From now on the class will use either form to find the angle between vectors $x$ and $y$. Some special cases follow from it.

### Case 1: $\theta = 90^\circ$, perpendicular vectors

[Instructor asks] [00:21:53] For $\theta = 90^\circ$, what happens to the vectors? He asks what $\cos 90^\circ$ is, and complains that the students are not opening their mouths.

[Class] [00:22:07] One student says one; another says zero; a third says "one, sorry, zero". The instructor confirms: zero.

[00:22:16] With $\cos 90^\circ = 0$ the formula gives

$$0 = \frac{x^T y}{\|x\|\,\|y\|},$$

and multiplying by the denominator gives

$$x^T y = 0.$$

So when the angle is 90 degrees, $x^T y = 0$. If $x$ is perpendicular to $y$, the condition is $x^T y = 0$, or equally $x \cdot y = 0$: transpose and dot can be used interchangeably. The dot is vector notation and the transpose is matrix notation. The matrix notation is what is used in programming, the computer-oriented form; the dot is the mathematical form. [00:23:17] If the dot product is 0, the vectors are perpendicular to each other.

**Example.** He checks whether $(1, 1)$ and $(1, -1)$ are perpendicular. [on screen: both vectors drawn on axes; $(1,1)$ points into the first quadrant and $(1,-1)$ has a positive x part and a negative y part, so it points below the x-axis; not in the sources] Drawn this way the angle between them can be seen to be 90 degrees. Then he verifies it with $x^T y$:

$$x^T y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 1 \cdot 1 + 1 \cdot (-1) = 1 - 1 = 0.$$

[00:24:18] Therefore $x$ and $y$ are perpendicular to each other: $x \perp y$. This is note 1.

### Case 2: $\theta = 0^\circ$, same direction

[00:24:18] Note 2 is the case $\theta = 180^\circ$ or $\theta = 0^\circ$; he takes $0^\circ$ first. When $\theta = 0^\circ$, $\cos 0^\circ = 1$, and the formula gives

$$1 = \frac{x^T y}{\|x\|\,\|y\|} \quad\Longrightarrow\quad x^T y = \|x\|\,\|y\|.$$

[00:25:20] [on screen: two pictures, labelled (a) and (b): in one the two vectors lie along the same line in the same direction, in the other they point in opposite directions; not in the sources] When $\theta = 0^\circ$ the two vectors coincide in the same direction. He calls the 180 degree case "parallel" as well.

### Case 3: $\theta = 180^\circ$, opposite directions

[00:25:20] When $\theta = 180^\circ$ [heard: "18 degrees"], one vector points one way and the other points the opposite way; the angle between them is 180 degrees.

[Instructor asks] He asks what $\cos 180^\circ$ is, and whether the students can recall it from their graduation.

[Class] [00:26:00] A student answers minus one. The instructor confirms: $\cos 180^\circ = -1$ [heard: "cos 1 is equal to -1"].

[00:26:01] With $\cos 180^\circ = -1$ the formula gives

$$-1 = \frac{x^T y}{\|x\|\,\|y\|} \quad\Longrightarrow\quad x^T y = -\|x\|\,\|y\|,$$

and then the angle is 180 degrees. These conditions, depending on the angle, are the things to keep in mind.

[The part ends at 00:26:01, after the 180 degree case; the instructor's summary of the angle cases may continue in part 2.]


## Part 2 of 6 (00:26:34 to 00:43:08)

This part continues from the angle between two vectors. It finishes the cases of 0 and 180 degrees with a student's remark on parallel vectors, shows that the zero vector is perpendicular to every vector, and then works an example showing that the angle between the same two vectors can change when the inner product changes: $x = (1,1)$ and $y = (-1,1)$ are perpendicular under $x^T y$ but not under $x^T A y$ with $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$. It then defines orthonormal vectors and the orthogonal matrix, with two examples, and asks why the rows of such a matrix are orthonormal when its columns are. The answer starts from the fact that a square matrix's left inverse equals its right inverse; the part ends as that proof is being set up. The instructor is writing in the lecture 3 notebook, on the pages after the heading "Metric Space" dated 22/11/26 (week 3 notes page 3). Those later pages are not in the sources, so what is written is described as [on screen: ...] from what is said. No determinant work (week 4 notes pages) appears in this part.

### Vectors at 0 and 180 degrees are parallel

[00:26:34] [Q] A student remarks that the 0 degree and 180 degree cases show the vectors are parallel, but they need not lie on top of each other: they could be apart, or meet.

[A] [00:26:42] The instructor agrees. He explains with the drawing [on screen: two arrows, one moved to lie parallel to the other]: he brought one vector across so it is parallel to the other, and as vectors these two are the same, because a vector keeps its meaning when it is moved parallel to itself. He links this to the parallelogram law: one vector points in one direction, another in a second direction; drawing a copy of each parallel to the other closes a parallelogram. If one person drags an object in the first direction and another person drags it in the second, the object moves along the diagonal, the resultant. Each side of the parallelogram and the side opposite it are one and the same vector. So, as the student said, at 0 or 180 degrees the vectors are parallel and need not coincide.

### The zero vector is perpendicular to every vector

[00:27:57] The instructor returns to the perpendicular case and adds one important point. The theorem says that if $x^T y = 0$, then $x$ is perpendicular to $y$.

[Instructor asks] He asks what $x^T \bar{0}$ gives, where $\bar{0}$ is the zero vector.

[Class] [00:28:25] A student answers: zero.

[00:28:28] The zero vector has all its components 0, so its dot product with any vector $x$ is 0:

$$x^T \bar{0} = x_1 \cdot 0 + x_2 \cdot 0 + \dots + x_n \cdot 0 = 0.$$

Since a dot product of 0 means the vectors are perpendicular, the zero vector (the null vector) is perpendicular to every vector.

### The angle depends on the inner product

[00:28:28] The instructor states an important fact to verify, depending on the angle:

> The angle between two vectors with respect to one inner product may not be equal to the angle with respect to another inner product.

[00:29:53] [Instructor asks] He asks how many inner products can be defined on a space, and answers it himself: any number of inner products can be defined.

[00:29:53] **Example.** Take $x = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and $y = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$ [heard: "H bar is 1 comma one"]. A similar example was done before (in part 1, the vectors $(1,1)$ and $(1,-1)$), but this one makes one more point. Find the angle between $x$ and $y$ when:

(a) the inner product is $\langle x, y \rangle = x^T y$;

(b) the inner product is $\langle x, y \rangle = x^T A y$, where $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.

[00:30:53] **Case (a).**

$$x^T y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \end{bmatrix} = 1 \cdot (-1) + 1 \cdot 1 = -1 + 1 = 0,$$

so $x$ is perpendicular to $y$: the angle is 90 degrees. The norms are not needed here: in $\cos\theta = \dfrac{\langle x, y\rangle}{\lVert x\rVert \, \lVert y\rVert}$ the numerator is 0, and 0 divided by anything is 0.

[00:31:59] **Case (b).** First multiply $A$ by $y$, keeping $x^T$ as it is:

$$A y = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} -1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \cdot (-1) + 0 \cdot 1 \\ 0 \cdot (-1) + 1 \cdot 1 \end{bmatrix} = \begin{bmatrix} -2 \\ 1 \end{bmatrix},$$

$$x^T A y = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} -2 \\ 1 \end{bmatrix} = -2 + 1 = -1.$$

[00:32:33] To find the angle, use $\cos\theta = \dfrac{\langle x, y\rangle}{\lVert x\rVert \, \lVert y\rVert}$. The numerator is found; the denominator needs the norms, and under this inner product the norm comes from the same definition: $\lVert x \rVert^2 = \langle x, x \rangle = x^T A x$.

$$A x = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad \lVert x \rVert^2 = x^T A x = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 + 1 = 3,$$

so $\lVert x \rVert = \sqrt{3}$.

[00:33:36] Similarly,

$$\lVert y \rVert^2 = y^T A y = \begin{bmatrix} -1 & 1 \end{bmatrix} \begin{bmatrix} -2 \\ 1 \end{bmatrix} = (-1)(-2) + 1 \cdot 1 = 2 + 1 = 3,$$

so $\lVert y \rVert = \sqrt{3}$.

[00:34:38] Therefore

$$\cos\theta = \frac{-1}{\sqrt{3}\,\sqrt{3}} = -\frac{1}{3},$$

so $\theta \neq 90^\circ$. In case (a) the angle was 90 degrees; here $\cos\theta$ is not 0, so the angle is neither 0 nor 90 degrees. With respect to the new inner product, $x$ and $y$ are no longer orthogonal, although they were before. This is the claim: the angle with respect to one inner product may differ from the angle with respect to another.

[Note for the writer: the arithmetic is right. $\theta = \arccos(-1/3) \approx 109.47^\circ$. Also $A = \operatorname{diag}(2,1)$ is symmetric and positive definite, which is why $x^T A y$ is a valid inner product here.]

[00:34:38] The instructor then says the matrix in the middle matters: when it is positive definite and symmetric the formula gives an inner product, and when it is an orthogonal matrix the angle will be the same under both inner products. [00:35:42] He says he will now define the orthogonal matrix and show how it keeps the same angle. At one point he says that this matrix $A$ is the orthogonal matrix and that $x$ stays perpendicular to $y$; in the next part he corrects this, saying the columns of $\operatorname{diag}(2,1)$ do not have length 1, so it is not orthonormal, and that is why the angle changed.

[Note for the writer: two things are mixed here. (1) $\operatorname{diag}(2,1)$ is not an orthogonal matrix: its columns are perpendicular but the first has length 2. (2) What an orthogonal matrix $Q$ preserves is the angle after transforming both vectors, $\langle Qx, Qy\rangle = x^T Q^T Q y = x^T y$. It does not mean that the inner product $x^T Q y$ gives the same angle as $x^T y$; in general $x^T Q y$ is not even an inner product, since an inner product needs a symmetric positive definite matrix, and the only matrix that is both orthogonal and symmetric positive definite is $I$. Part 3 states and proves the correct property, length and angle preserved under $x \mapsto Ax$.]

### Orthonormal vectors and the orthogonal matrix

[00:35:42] **Orthogonal matrix.** An orthogonal matrix is a square matrix, $n$ rows and $n$ columns. Write its columns as column 1, column 2, ..., column $n$. Each column must be perpendicular to every other column. One more property must hold as well: the length of each column vector must be 1.

[00:36:44] So a square matrix is an orthogonal matrix if and only if its columns are orthonormal.

**Orthonormal** means two properties together:

1. orthogonal: the vectors are perpendicular to each other;
2. the length (norm) of each vector is 1.

[00:37:45] The instructor stresses the simple terminology: orthogonal vectors that also satisfy the second property are called orthonormal. If the columns are orthonormal, the matrix is called an orthogonal matrix (the name is "orthogonal matrix" even though the condition is orthonormal columns).

[00:38:35] [Q] A student asks to repeat the second point: what must the length of each vector be?

[A] [00:38:44] The length of each vector must be 1 (unity).

[00:38:44] **Example 1.** $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, with first column $x = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and second column $y = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$.

$$x^T y = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} = 0,$$

so they are perpendicular. The length of the first is $\sqrt{1^2 + 0^2} = 1$, the length of the second is $\sqrt{0^2 + 1^2} = 1$. The columns are orthonormal, so this is an orthogonal matrix.

[00:38:44] What to observe: when the columns of a square matrix are orthonormal, the rows are orthonormal too. This holds for any example.

[00:40:03] **Example 2.**

$$A = \begin{bmatrix} \tfrac{1}{\sqrt{2}} & \tfrac{1}{\sqrt{2}} \\[2pt] \tfrac{1}{\sqrt{2}} & -\tfrac{1}{\sqrt{2}} \end{bmatrix}.$$

The first column is $\left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right)$ and the second column is $\left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right)$. Taking rows instead, the first row is $\left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right)$ [heard: "one by root 4"] and the second row is $\left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right)$. The dot product of the two columns, and of the two rows, is

$$\tfrac{1}{\sqrt{2}} \cdot \tfrac{1}{\sqrt{2}} + \tfrac{1}{\sqrt{2}} \cdot \left(-\tfrac{1}{\sqrt{2}}\right) = \tfrac{1}{2} - \tfrac{1}{2} = 0,$$

so they are perpendicular. The length of each is

$$\sqrt{\left(\tfrac{1}{\sqrt{2}}\right)^2 + \left(\tfrac{1}{\sqrt{2}}\right)^2} = \sqrt{\tfrac{1}{2} + \tfrac{1}{2}} = 1,$$

half plus half is one. [00:41:04] So when the columns are orthonormal, the rows are orthonormal as well.

[Note for the writer: this matrix is symmetric, so its rows are the same as its columns and the example does not by itself show anything beyond the columns. A non-symmetric example such as the rotation $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ shows rows and columns are different vectors yet both orthonormal.]

### Why the rows are orthonormal when the columns are

[00:41:04] [Instructor asks] The instructor puts the question: if the columns of a square matrix are orthonormal, why are its rows orthonormal too? First he asks the class to recall what orthonormal means.

[Class] [00:41:48] Students answer: the length is one, and the vectors are perpendicular.

[00:41:51] The instructor confirms: perpendicular, and length one.

[00:42:06] The answer is that the left inverse equals the right inverse. Multiplying a matrix $A$ by another matrix $B$ on the left acts on the rows; multiplying on the right acts on the columns. Because the left inverse of a square matrix equals its right inverse, when the columns are orthonormal the rows will also be orthonormal. This follows from the fact that, for a square matrix, the left inverse is the same as the right inverse, which he will now show.

[00:43:08] He sets up the proof: let $A$ be a square matrix, and let $B$ and $C$ be matrices such that $B$ is the left inverse of $A$ and $C$ is the right inverse [heard: "P is the left one. And she is the writer"], so that $BA = I$ and $AC = I$.

[Note for the writer: the full argument, which part 3 completes, is $B = BI = B(AC) = (BA)C = IC = C$. Linking it to orthonormal rows: orthonormal columns means $A^T A = I$, so $A^T$ is a left inverse of $A$. For a square matrix a left inverse is also a right inverse, so $A A^T = I$, and the entries of $A A^T$ are the dot products of the rows of $A$ with each other, so the rows are orthonormal. Strictly, the step $B = C$ assumes a right inverse $C$ exists; for a square matrix this follows from $BA = I$ (for example, $\det B \det A = 1$ so $A$ is invertible).]

The part ends here, mid-proof: the next part continues with $BA = I$ and multiplying on the right by $C$.


## Part 3 of 6 (00:43:52 to 01:06:27)

This part continues the topic of orthogonal matrices, which carries on from lecture 3 and from the inner products at the start of this lecture. The instructor finishes the proof that a left inverse of a square matrix equals its right inverse, and uses it to explain why the rows of an orthogonal matrix are orthonormal when its columns are. He shows that the inverse of an orthogonal matrix is its transpose, proves that multiplying by an orthogonal matrix keeps lengths and angles unchanged, and gives the 2D rotation matrix as an example. He then defines an orthonormal basis, gives several for $\mathbb{R}^2$ and $\mathbb{R}^3$ to show it is not unique, and introduces the Gram-Schmidt process as the tool that turns any basis into an orthonormal one. The instructor writes throughout, but none of this is in the notebook files in the sources: page 3 of the week 3 notebook ends with the heading "Metric Space" dated 22/11/26, and notes page 1 of the week 4 notebook starts with determinants. What he writes is described from what he says. No deck is on screen.

### Left inverse equals right inverse

[00:43:52] [on screen: the instructor's notebook, a page not in the sources] The part opens in the middle of a proof begun at the end of part 2. Let $A$ be a square matrix, $B$ a left inverse of $A$ and $C$ a right inverse of $A$. When a matrix is multiplied by its inverse the result is the identity, so

$$BA = I \quad \text{(B is the left inverse)}, \qquad AC = I \quad \text{(C is the right inverse)}.$$

[00:43:52] He multiplies $BA = I$ on the right by $C$. On the right side, $IC = C$, because the identity matrix times a matrix is that matrix. On the left side the brackets can be moved, because matrix multiplication is associative: $(BA)C = B(AC)$. Since $AC = I$, this is $BI = B$. So

$$B = BI = B(AC) = (BA)C = IC = C,$$

[00:44:53] and the left inverse equals the right inverse. Because of this, when the columns of a square matrix are orthonormal, its rows are orthonormal too.

[Note for the writer: the step from "left inverse equals right inverse" to "the rows are orthonormal" is not spelled out in the lecture. It goes like this. Orthonormal columns means $A^\top A = I$, so $A^\top$ is a left inverse of $A$. By the result above, $A^\top$ is then also the right inverse: $AA^\top = I$. The $(i, j)$ entry of $AA^\top$ is the dot product of row $i$ with row $j$, so $AA^\top = I$ says the rows are orthonormal. Part 2 explained this as "multiplying on the left affects the rows, multiplying on the right affects the columns".]

### Orthogonal matrix: definition, and the inverse is the transpose

[00:44:53] The instructor calls the next point very important: what happens when a matrix is orthonormal.

[00:45:35] He writes the definition of an orthogonal matrix [heard: "Outhogonal matrix", "Upper vertex"]. A square matrix $A$ is orthogonal when its columns are orthonormal, which means two things:

1. The columns are orthogonal, that is, perpendicular to each other.
2. [00:46:06] The length of each column is 1 [heard: "Strength of each vector is field"].

For such a matrix, both $AA^\top$ and $A^\top A$ give the identity matrix. He verifies this on the example from part 2:

$$A = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\[2pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix}, \qquad A^\top = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\[2pt] \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \end{bmatrix}.$$

The transpose turns each row into a column. Multiplying row by column:

- first row times first column: $\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} = \frac{1}{2} + \frac{1}{2} = 1$;
- first row times second column: $\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}} \cdot \left(-\frac{1}{\sqrt{2}}\right) = \frac{1}{2} - \frac{1}{2} = 0$;
- the other off-diagonal entry is also 0, and the last diagonal entry is $\frac{1}{2} + \frac{1}{2} = 1$.

So $AA^\top = I$. [Note for the writer: this $A$ is symmetric, so $A^\top = A$ here; the check is correct.]

When $A$ is orthogonal,

$$AA^\top = A^\top A = I, \qquad \text{so} \qquad A^{-1} = A^\top.$$

[00:47:10] There is no need to compute the inverse of an orthogonal matrix: its transpose is its inverse. The instructor calls this another advantage and asks the class to keep it in mind. He repeats the terms: the matrix is called orthogonal, its columns are called orthonormal, and orthonormal means orthogonal with each length equal to 1.

### Why the earlier matrix changed the angle

[00:47:10] Earlier in the lecture (part 2) the class compared two inner products on the same pair of vectors, $x = (1, 1)$ and $y = (-1, 1)$: the ordinary $x^\top y$, under which they are perpendicular, and $x^\top A y$ with $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$, under which the angle came out different. The instructor explains that this $A$ is not orthonormal. The dot product of its columns may be 0, but the lengths are not 1: the first column $(2, 0)$ has length 2 and the second $(0, 1)$ has length 1. [00:48:12] Because the columns do not have length 1, the angle changes. When an orthogonal matrix is used in place of that $A$, he says, the angle is preserved: whatever the angle between $x$ and $y$ was, $x^\top A y$ gives the same angle.

[Note for the writer: as stated, this claim is not right, and the proof that follows shows something different. For $x^\top A y$ to be an inner product, $A$ must be symmetric and positive definite, and the only matrix that is both orthogonal and symmetric positive definite is $I$. A rotation matrix, for example, is not symmetric, so $x^\top R y$ is not an inner product. What is true, and what the proof below shows, is that transforming both vectors by an orthogonal matrix, $x \mapsto Ax$ and $y \mapsto Ay$, keeps their lengths and the angle between them under the ordinary dot product. This is how textbook 1 (Mathematics for Machine Learning, section 3.4) states it.]

### Orthogonal matrices preserve length and angle

[00:48:12] He writes this down as an important property:

> Transformations by an orthogonal matrix preserve lengths and angles.

[00:48:54] He stresses the wording: the matrix is called orthogonal, not orthonormal, but its columns are orthonormal; this must be remembered.

He sets it up as follows. With the inner product defined as $x^\top x$, this is the dot product and gives the length. [Note for the writer: $x^\top x = \|x\|^2$, the square of the length.] When the vector is transformed by an orthogonal matrix $A$, the same length comes out, [00:49:57] and the angle between $x$ and $y$ before the transformation equals the angle after it.

He adds a remark: orthonormal matrices are also used in quantum computing, where only such matrices are used to operate on the vectors. [Note for the writer: in quantum computing these are unitary matrices, the complex version of orthogonal matrices.]

**Length.** [00:49:57] Let $\bar{x}$ be a vector; its length is $\|x\|$. Transform it by $A$ and find the length of $A\bar{x}$. [00:51:00] To simplify, he takes the square:

$$\|Ax\|^2 = (Ax)^\top (Ax),$$

because $\|x\|^2 = x^\top x$ with $Ax$ in the place of $x$. Taking the transpose of a product reverses the order, $(Ax)^\top = x^\top A^\top$, and the brackets between the matrices can be moved:

$$\|Ax\|^2 = x^\top A^\top A x = x^\top (A^\top A) x.$$

[00:52:02] Since $A$ is orthogonal, $A^\top A = I$, as just discussed, and a vector multiplied by the identity stays the same:

$$\|Ax\|^2 = x^\top I x = x^\top x = \|x\|^2.$$

The left side is $\|Ax\|^2$ and the right side is $\|x\|^2$. Removing the squares, $\|Ax\| = \|x\|$: when $A$ is orthogonal, the length of $Ax$ equals the length of $x$.

**Angle.** [00:52:02] The angle $\theta$ between $x$ and $y$ is given by

$$\cos\theta = \frac{\langle x, y\rangle}{\|x\|\,\|y\|}.$$

He checks the angle between $Ax$ and $Ay$:

$$\cos\theta' = \frac{\langle Ax, Ay\rangle}{\|Ax\|\,\|Ay\|}$$

[heard: "Pass data", "cost data" for $\cos\theta$]. [00:53:02] He takes the numerator first:

$$\langle Ax, Ay\rangle = (Ax)^\top (Ay) = x^\top A^\top A y = x^\top I y = x^\top y = \langle x, y\rangle,$$

again applying the transpose to the product, moving the brackets, and using $A^\top A = I$. [00:54:05] For the denominator, the length result above gives $\|Ax\| = \|x\|$ and $\|Ay\| = \|y\|$. So

$$\cos\theta' = \frac{\langle x, y\rangle}{\|x\|\,\|y\|} = \cos\theta.$$

[Note for the writer: in words the instructor says the norm of $Ax$ "is nothing but $x$"; he means $\|Ax\| = \|x\|$.] Transforming the vectors by the orthogonal matrix $A$ preserves both the angle and the length. This is the property to take away.

### Rotation matrices

[00:54:05] [on screen: the 2D rotation matrix, written by the instructor; not in the sources] He calls this kind of matrix a rotation, an orthonormal matrix, and shows the 2D rotation:

$$R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

[unclear: the matrix itself is not read out; the form above matches every value he substitutes below.]

[00:55:06] **$\theta = 0$.** $\cos 0 = 1$ and $\sin 0 = 0$, so the minus sign does nothing ($-0 = 0$) and

$$R(0) = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

These two columns are orthonormal.

**$\theta = 90^\circ$.** $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, so

$$R(90^\circ) = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.$$

He draws the axes. The point $(1, 0)$ is rotated through $90^\circ$ and lands on $(0, 1)$, on the $y$-axis; the point $(0, 1)$ is rotated and lands on $(-1, 0)$, on the negative $x$-axis. [00:56:08] So varying $\theta$ gives the rotation matrix through the angle $\theta$.

**$\theta = 45^\circ$.** $\cos 45^\circ = \frac{1}{\sqrt{2}}$ and $\sin 45^\circ = \frac{1}{\sqrt{2}}$ [heard: "Sign 45 is root 2"], with the minus sign in the top right:

$$R(45^\circ) = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\[2pt] \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}.$$

He marks the points $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ and $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ and says the angle between them is again $90^\circ$, "so this is a rotation matrix with 90 degrees".

[Note for the writer: $\sin 45^\circ = \frac{1}{\sqrt{2}}$, not $\sqrt{2}$. And $R(45^\circ)$ is a rotation through $45^\circ$, not $90^\circ$: it sends $(1, 0)$ to $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ and $(0, 1)$ to $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$. What is $90^\circ$ is the angle between those two columns, as for every orthogonal matrix: the dot product is $-\frac{1}{2} + \frac{1}{2} = 0$.]

### Orthonormal basis

[00:56:08] Next comes the orthonormal basis. The instructor reminds the class, as he said before, that a basis is what dimensionality reduction relies on.

[00:57:10] $\mathbb{R}^2$ is an infinite set: any ordered pair can be taken, so there are infinitely many ordered pairs. Yet every element of this infinite set can be expressed as a linear combination of only two vectors, $(1, 0)$ and $(0, 1)$. Such a set is called a basis. To represent $\mathbb{R}^2$ it is enough to keep these two vectors. However big the data set of ordered pairs, two vectors are enough: the infinitely many vectors are reduced to two. That is how the dimensionality is reduced: many columns are left out and [00:58:11] only two are kept. [unclear: he says "we made them into only two rows. So, 2 columns."]

When this basis is orthonormal it is called an orthonormal basis. He points out the difference in naming: a matrix with orthonormal columns is called an orthogonal matrix, but a basis is a set, not a matrix, so for a basis one says orthonormal basis.

[00:59:19] [Instructor asks] [on screen: two questions, written or shown; not in the sources] (1) Can you immediately think of an orthonormal basis of $\mathbb{R}^n$? (2) Is an orthonormal basis for a vector space unique?

[01:00:09] He answers for $\mathbb{R}^2$ first. The basis just given, $(1, 0)$ and $(0, 1)$, is orthonormal. So is

$$\left\{ \tfrac{1}{\sqrt{2}}(1, 1),\ \tfrac{1}{\sqrt{2}}(1, -1) \right\} = \left\{ \left(\tfrac{1}{\sqrt{2}}, \tfrac{1}{\sqrt{2}}\right), \left(\tfrac{1}{\sqrt{2}}, -\tfrac{1}{\sqrt{2}}\right) \right\}.$$

He writes one more [unclear: it contains $\frac{1}{\sqrt{2}}$ and $-\frac{1}{\sqrt{2}}$; possibly $\left(\frac{1}{\sqrt{2}}, -\frac{1}{\sqrt{2}}\right)$ and $\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$, or a sign-changed version of the pair above]. An orthonormal basis for $\mathbb{R}^2$ has two vectors with two components each. Since several work, the orthonormal basis is not unique.

[Instructor asks] Can anyone give an orthonormal basis for $\mathbb{R}^3$?

[01:01:11] [Class] A student answers: the identity matrix of order three [heard: "Identity matrix D by three"].

[01:01:13] The instructor agrees: the columns $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$ form a basis. He then gives another set and says it is also an orthonormal basis:

$$(1, 0, 0), \qquad \tfrac{1}{\sqrt{2}}(1, 1, 0), \qquad \tfrac{1}{\sqrt{3}}(1, 1, 1).$$

Each vector must be divided by its length to make the length 1. The length of $(1, 1, 0)$ is $\sqrt{1^2 + 1^2} = \sqrt{2}$, so it is multiplied by $\frac{1}{\sqrt{2}}$. The length of $(1, 1, 1)$ is $\sqrt{1^2 + 1^2 + 1^2} = \sqrt{3}$, so it is multiplied by $\frac{1}{\sqrt{3}}$. $(1, 0, 0)$ already has length 1.

[Note for the writer: these three vectors have length 1 and are linearly independent, but they are not orthogonal, so they are not an orthonormal basis. For example $(1, 0, 0) \cdot \frac{1}{\sqrt{2}}(1, 1, 0) = \frac{1}{\sqrt{2}} \neq 0$, and $\frac{1}{\sqrt{2}}(1, 1, 0) \cdot \frac{1}{\sqrt{3}}(1, 1, 1) = \frac{2}{\sqrt{6}} \neq 0$. A correct second orthonormal basis of $\mathbb{R}^3$ is $(1, 0, 0)$, $\frac{1}{\sqrt{2}}(0, 1, 1)$, $\frac{1}{\sqrt{2}}(0, 1, -1)$. Applying the Gram-Schmidt process, introduced at the end of this part, to the set he wrote gives the standard basis $(1, 0, 0), (0, 1, 0), (0, 0, 1)$.]

[01:02:14] The basis $(1, 0, 0), (0, 1, 0), (0, 0, 1)$ is called the canonical or standard basis; the others are other bases, so the basis is not unique. In the same way one can write down $\mathbb{R}^4$, $\mathbb{R}^5$, and for $\mathbb{R}^n$ the columns of the $n \times n$ identity matrix, as the student said.

**Definition.** [01:02:14] Consider an $n$-dimensional vector space $V$ with basis vectors $b_1, b_2, \ldots, b_n$. If, for all $i$ and $j$,

$$\langle b_i, b_j \rangle = 0 \ \text{ for } i \neq j, \qquad \langle b_i, b_i \rangle = 1,$$

[01:03:15] then the basis is called an orthonormal basis (ONB). The first condition says the vectors are orthogonal to each other; the second says each has length 1. In short, the vectors are perpendicular to each other and each has length 1.

[01:03:15] [Instructor asks] When a set is called a basis, what properties must it satisfy? The class discussed this the day before.

[01:04:18] The instructor gives the first: it must be linearly independent. [01:04:35] [Class] A student adds that it must be able to represent any vector in the space. [01:04:37] The instructor agrees: the second property is that it spans, $\operatorname{span}\{b_1, \ldots, b_n\} = V$. He says that generally the second condition is not checked; the first, linear independence, is mandatory. So when the vectors are linearly independent, their pairwise dot products are 0 and each length is 1, the set is an orthonormal basis. He asks the class to remember the definition.

[Note for the writer: skipping the span check is justified because $n$ linearly independent vectors in an $n$-dimensional space always span it. Also, nonzero vectors that are pairwise orthogonal are always linearly independent, so for an orthonormal set of $n$ vectors in an $n$-dimensional space both basis conditions hold automatically.]

### Gram-Schmidt: from a basis to an orthonormal basis

[01:05:24] [Instructor asks] [on screen: a question, written or shown; not in the sources] Given a basis, can we find a useful tool to convert it into an orthonormal basis (ONB)? [unclear: the captions are garbled here; "useful tool" and "ONB" are clear]

The answer is yes. The tool is the Gram-Schmidt orthogonalization process [heard: "Gram-Smith Orthogonalization Process"].

[01:06:27] He writes the heading Gram-Schmidt orthogonalization and asks what it is. (The part ends here, as he begins to explain the process; the next part continues from this point.)


## Part 4 of 6 (01:06:50 to 01:23:18)

This part teaches the Gram-Schmidt orthogonalization process as the instructor runs it: put the basis vectors into the columns of a matrix $A$, row reduce the augmented matrix $[A^T A \mid A^T]$ until the left side is upper triangular, read off the rows of the right side as orthogonal vectors, and divide each by its length to get an orthonormal basis (ONB). It starts by recalling how the inverse was found by Gauss-Jordan elimination, gives the procedure in four steps with strong warnings about the exam, and works one example in $\mathbb{R}^2$ with the basis $(3,1)$, $(2,2)$. The part ends as the class goes on a five minute break, with the reason why the method works promised for after the break. The work is written in the notebook on screen, but none of the notebook pages in `notes/` (for week 4, or the three pages for week 3) holds this procedure or this example; the matrices below are rebuilt from what is said and checked by hand.

### The idea: an augmented matrix, as for the inverse

[01:06:50] [on screen: a notebook page with the Gram-Schmidt process, not among the notes pages] The instructor continues from the question at the end of part 3: given a basis, can it be turned into an orthonormal basis? The tool is the Gram-Schmidt orthogonalization process [heard: "Rounds with auto correlation", "Gram-Smith orthocorrelation"]. In a question, a basis $B = \{b_1, b_2, \dots, b_n\}$ is given. From it one matrix $A$ is formed: the first vector is the first column, the second vector the second column, and so on. Since there are $n$ vectors of length $n$, $A$ is a square $n \times n$ matrix [heard: "an N cross N vector", "a spare matrix"].

He asks the class to recall how the inverse of a matrix was found in an earlier lecture, by Gauss-Jordan elimination [heard: "universal, how you we evaluated"]. [01:07:54] There, the augmented matrix $[A \mid I]$ was formed, and row operations were applied until the left side became $I$. The same operations turn the right side into some matrix $B$, and that $B$ is the inverse of $A$:

$$[A \mid I] \;\longrightarrow\; [I \mid A^{-1}].$$

The Gram-Schmidt procedure here works in a similar way. Starting from $[A \mid I]$, he multiplies on the left by $A^T$, so the left side becomes $A^T A$ and the right side becomes $A^T I = A^T$. That gives the augmented matrix

$$[A^T A \mid A^T].$$

[01:08:56] Row operations are applied to this matrix until the left side is upper triangular. As the left side becomes upper triangular, the right side changes with it, and when it is done, the rows of the right side are orthogonal to each other. [Note for the writer: the instructor says the rows are "orthonormal" here, but they are only orthogonal; in the example he divides each by its length afterwards to make them unit vectors.] He says he will now write the working procedure for the Gram-Schmidt orthogonalization process.

### The procedure in four steps

[01:09:55] The instructor writes the process step by step.

- **Step 1.** [01:10:24] Put the given vectors of the basis into the columns to form a matrix $A$.
- **Step 2.** [01:11:15] Construct the augmented matrix $[A^T A \mid A^T]$.
- **Step 3.** [01:12:16] Perform row operations on the augmented matrix [heard: "RAO operations"] and reduce [unclear: "And that red says, too"] the left side to an upper triangular matrix [heard: "upper tinder", "upper render"].
- **Step 4.** [01:13:13] When the left side is upper triangular, the rows of the right side matrix of the augmented matrix form an orthogonal basis; dividing each row by its length gives the ONB [heard: "From the ONB Outhogonal Basis"].

**Exam warning.** [01:11:15] The instructor stresses that $A^T A$ must be on the left and $A^T$ on the right. In exams, students casually take $A A^T$ and $A^T$, or change the order, and that gets 0 marks. One question on this will come in the examination. The teaching assistants who mark the papers are strict: if the first step is set up wrongly, every later step is wrong, and they give zero.

### Worked example: an ONB for $\mathbb{R}^2$ from $(3,1)$ and $(2,2)$

[01:14:11] The example: in $\mathbb{R}^2$, take the basis

$$B = \left\{ \begin{bmatrix} 3 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 2 \end{bmatrix} \right\}$$

and find the ONB [heard: "ONP"].

**Step 1.** The given vectors become the columns of $A$, and $A^T$ is found by turning the first row into the first column and the second row into the second column:

$$A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \qquad A^T = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}.$$

[01:15:12] **The order of the product.** To form $A^T A$, the first factor is $A^T = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}$ and the second is $A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}$. The instructor warns again that students often write $A^T A$ but multiply in the reverse order, get a different matrix, and then argue with the learning facilitator (the other professor who evaluates) that they did it correctly and were given too few marks. Keep the order in mind.

[01:16:15] **Computing $A^T A$**, row into column:

$$A^T A = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix} \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 9 + 1 & 6 + 2 \\ 6 + 2 & 4 + 4 \end{bmatrix} = \begin{bmatrix} 10 & 8 \\ 8 & 8 \end{bmatrix}.$$

The instructor first says the last entry is $4 + 2 = 6$.

[Q] [01:16:45] A student asks whether that entry should be 8.

[A] [01:16:49] The instructor agrees: $2 \cdot 2 + 2 \cdot 2 = 4 + 4 = 8$, so the entry is 8.

**Step 2.** [01:16:49] The augmented matrix is

$$[A^T A \mid A^T] = \left[\begin{array}{cc|cc} 10 & 8 & 3 & 1 \\ 8 & 8 & 2 & 2 \end{array}\right].$$

**Step 3, first row operation.** The left side must be reduced to upper triangular form with elementary row operations. The calculation is easiest when the first entry is 1, so the instructor divides the first row by 10, $R_1 \to \tfrac{1}{10} R_1$: $10/10 = 1$, $8/10 = 0.8$, $3/10 = 0.3$, $1/10 = 0.1$. The second row $8, 8, 2, 2$ stays the same [heard: "EI to EI to 21"]:

$$\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 8 & 8 & 2 & 2 \end{array}\right].$$

[01:17:49] **Second row operation.** The 1 is now the pivot element, and it is used to make the 8 below it zero: $R_2 \to R_2 - 8 R_1$. The first entry becomes $8 - 8 = 0$. The second entry is $8 - 8 \times 0.8 = 8 - 6.4$.

[Instructor asks] What is $8 - 6.4$?

[Class] [01:18:25] 1.6.

[01:18:27] On the right side the same operation gives $2 - 8 \times 0.3 = -0.4$ and $2 - 8 \times 0.1 = 1.2$ [heard: "minus 0.4 and 0.2"]:

$$\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 0 & 1.6 & -0.4 & 1.2 \end{array}\right].$$

[Note for the writer: the captions give the last entry as "0.2"; the correct value is $2 - 0.8 = 1.2$, and the next step's 0.75 confirms that 1.2 was used.]

**Third row operation.** The second diagonal entry should be 1, so $R_2 \to \tfrac{1}{1.6} R_2$. Row 1 does not change. In row 2: $1.6 / 1.6 = 1$, and $-0.4 / 1.6 = -4/16 = -1/4 = -0.25$.

[Instructor asks] What is $4/16$?

[Class] [01:19:08] [unclear: a short reply, heard as "Sem"]

[01:19:09] So $-0.25$, and $1.2 / 1.6 = 0.75$ [heard: "0.74"]:

$$\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 0 & 1 & -0.25 & 0.75 \end{array}\right].$$

The left side is now in row echelon form [heard: "royal clan form"]: ones on the diagonal and zeros below it.

**Step 4, reading off the vectors.** As said in step 4, the rows of the right side matrix are the new vectors. The first row becomes the first column vector and the second row becomes the second column vector:

$$u_1 = \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}, \qquad u_2 = \begin{bmatrix} -0.25 \\ 0.75 \end{bmatrix}.$$

The instructor first reads the first vector as $0.3$ and $0.5$, then corrects it at 01:20:11 to $0.1$ [unclear: the reason he gives sounds like "because 3 and 0.4"].

[01:20:11] **Checking orthogonality.** These two vectors form an orthogonal basis, but not yet an orthonormal one [heard: "OK, to not RO and B, they form the orthogonal only"]. To verify that they are orthogonal, take the dot product:

$$u_1 \cdot u_2 = 0.3 \times (-0.25) + 0.1 \times 0.75 = -0.075 + 0.075 = 0.$$

So they are orthogonal to each other.

**Making them unit vectors.** The length of each vector should be 1, so each vector is divided by its norm. [01:21:14] For $u_1$:

$$\lVert u_1 \rVert = \sqrt{0.3^2 + 0.1^2},$$

which the instructor evaluates as $\sqrt{0.03 + 0.01} = \sqrt{4/100} = 2/10 = 0.2$, and so the unit vector is $\dfrac{u_1}{\lVert u_1 \rVert} = \dfrac{1}{0.2} \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}$. Dividing by the norm gives a unit vector: the two vectors are already perpendicular, and now their lengths become 1.

[Note for the writer: $0.3^2 = 0.09$, not $0.03$. The correct working is $\lVert u_1 \rVert = \sqrt{0.09 + 0.01} = \sqrt{0.1} = \dfrac{1}{\sqrt{10}} \approx 0.316$, so
$$\frac{u_1}{\lVert u_1 \rVert} = \sqrt{10} \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix} = \frac{1}{\sqrt{10}} \begin{bmatrix} 3 \\ 1 \end{bmatrix} \approx \begin{bmatrix} 0.949 \\ 0.316 \end{bmatrix}.$$
The instructor's $\tfrac{1}{0.2}(0.3, 0.1) = (1.5, 0.5)$ has length $\sqrt{2.5} \approx 1.58$, so it is not a unit vector.]

[01:22:17] For $u_2 = (-0.25, 0.75)$ the same is done: find $\lVert u_2 \rVert$ as a square root of the sum of squares, then divide $u_2$ by it to get a unit vector. The instructor does not carry out the numbers. The two unit vectors together form the orthonormal basis.

[Note for the writer: $\lVert u_2 \rVert = \sqrt{0.0625 + 0.5625} = \sqrt{0.625} \approx 0.791$, and
$$\frac{u_2}{\lVert u_2 \rVert} = \frac{1}{\sqrt{10}} \begin{bmatrix} -1 \\ 3 \end{bmatrix} \approx \begin{bmatrix} -0.316 \\ 0.949 \end{bmatrix}.$$
So the ONB is $\left\{ \tfrac{1}{\sqrt{10}}(3, 1),\ \tfrac{1}{\sqrt{10}}(-1, 3) \right\}$. This is the same answer as the classical Gram-Schmidt formula: $e_1 = (3,1)/\sqrt{10}$, and $(2,2) - \big((2,2)\cdot e_1\big) e_1 = (2,2) - 0.8\,(3,1) = (-0.4, 1.2)$, which is exactly row 2 of the right side before it was divided by 1.6. Normalising $(-0.4, 1.2)$ gives $(-1,3)/\sqrt{10}$.]

### Summary of the procedure, and why it works (left for after the break)

[01:22:17] The instructor sums up. Take the augmented matrix $[A^T A \mid A^T]$ and apply row operations, taking care of the diagonal: the diagonal elements must be 1 and the elements below the diagonal must be 0. When that is reached, take the right side matrix. [01:23:18] Its first row gives the first vector and its second row the second vector (row becomes column because the right side is a transpose, $A^T$). Divide each vector by its norm; the unit vectors together form the orthonormal basis. This is an important procedure, and one question on it will certainly come in the examination.

He then raises the question of why these rows come out orthogonal, which comes down to how the elementary row operations work, and says this will be discussed after a five minute break.

[Note for the writer: a short reason, in case the instructor's explanation after the break is thin. Each row operation used (scaling a row, adding a multiple of an upper row to a lower row) is a left multiplication by a lower triangular matrix, so all of them together are one invertible lower triangular matrix $L$ with $L\,A^T A = U$ (upper triangular) and right side $R = L A^T$. Then $R R^T = L A^T A L^T = U L^T$, a product of two upper triangular matrices, so it is upper triangular. But $R R^T$ is also symmetric, so it must be diagonal. A diagonal $R R^T$ means the rows of $R$ have zero dot products with each other: they are orthogonal.]

The part ends mid-sentence as the instructor announces what will be discussed after the break ("we will be discussing about the what I"); part 5 continues the sentence with "elementary operations".


## Part 5 of 6 (01:24:21 to 01:42:04)

This part closes the material carried over from lecture 3. After a break, a student asks how the unit vectors were found in the Gram-Schmidt example from the previous part (the basis $(3,1)$, $(2,2)$ of $\mathbb{R}^2$), and the instructor explains the unit vector and where $u_1$ comes from. He then explains what a row operation does in matrix terms: the same operation applied to the identity matrix gives an elementary matrix $E$, and multiplying $A$ on the left by $E$ gives the same result as the row operation. Chaining such matrices reduces $A$ to an upper triangular matrix $U$, and this leads to the LU decomposition $A = LU$, which he says will be taken up with the decomposition of matrices. He ends by saying lecture 3 is complete. No page of this week's notebook matches this part: the week 4 notebook starts at determinants (notes page 1 of week-04/working_folder/notes), and the Gram-Schmidt and elementary matrix pages of the lecture 3 notebook are not in the sources. What is on screen is described in `[on screen: ...]`.

### Break

[01:24:21] The instructor finishes the sentence begun at the end of part 4: after the break the class will look at elementary operations, how these operations help, how they modify a matrix, and what new concepts come out of that. He gives a five minute break. The class resumes at 01:34:00.

- Logistics: a five minute break, 01:24 to 01:34.

### Question: the unit vectors in the Gram-Schmidt example

[01:34:06] [on screen: the notebook page with the Gram-Schmidt example from part 4, scrolled back up]

For reference, the example from part 4: the basis vectors $(3,1)$ and $(2,2)$ are put in the columns of

$$
A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \qquad
A^T = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}, \qquad
A^T A = \begin{bmatrix} 10 & 8 \\ 8 & 8 \end{bmatrix},
$$

and row reducing the augmented matrix $[\,A^T A \mid A^T\,]$ gave

$$
\left[\begin{array}{cc|cc} 1 & 0.8 & 0.3 & 0.1 \\ 0 & 1 & -0.25 & 0.75 \end{array}\right],
$$

so $u_1 = (0.3,\ 0.1)$ and $u_2 = (-0.25,\ 0.75)$, which were then divided by their norms.

[Q] [01:34:10] A student asks the instructor to scroll up to the previous example: how did $u_1$ become $u_1$ divided by its length, with the factor $\frac{1}{0.2}$? The student says the $0.2$ is clear, but not the $\frac{1}{0.2}$.

[A] [01:34:29] The instructor takes a simpler vector, $\mathbf{v} = \mathbf{i} + 2\mathbf{j}$ [unclear: the captions read "I + 2 J known known things. This is Eva"]. To find the unit vector of any vector, divide the vector by its length. The length is

$$
\|\mathbf{v}\| = \sqrt{1^2 + 2^2} = \sqrt{5},
$$

so the vector is divided by $\sqrt{5}$, its length [heard: Lenta]:

$$
\hat{\mathbf{v}} = \frac{\mathbf{v}}{\|\mathbf{v}\|} = \frac{1}{\sqrt{5}}\,(\mathbf{i} + 2\mathbf{j}).
$$

In the same way $u_1$ is multiplied by $\frac{1}{\|u_1\|}$, which is where the factor $\frac{1}{0.2}$ came from.

[Q] [01:35:08] The student says the division is clear, but asks how $u_1$ itself was obtained.

[A] [01:35:13] The instructor points to the right hand block of the reduced augmented matrix. $u_1$ [heard: You won] is read from there: the first row becomes the first column, the second row becomes the second column, because the right hand block came from $A^T$ and the transpose turns rows into columns. So $u_1$ is the first row, $(0.3,\ 0.1)$ [heard: 0.3 and 0.21]. The student says this is now understood.

[Note for the writer: the norm of $u_1$ was wrong in part 4 and the student accepted it here. $\|u_1\| = \sqrt{0.3^2 + 0.1^2} = \sqrt{0.09 + 0.01} = \sqrt{0.1} \approx 0.316$, not $\sqrt{0.04} = 0.2$. So the factor is $\frac{1}{\sqrt{0.1}}$, not $\frac{1}{0.2}$, and

$$
\hat{u}_1 = \frac{(0.3,\ 0.1)}{\sqrt{0.1}} = \left(\tfrac{3}{\sqrt{10}},\ \tfrac{1}{\sqrt{10}}\right) \approx (0.949,\ 0.316).
$$

For the second vector, $\|u_2\| = \sqrt{0.0625 + 0.5625} = \sqrt{0.625} \approx 0.791$, and

$$
\hat{u}_2 = \frac{(-0.25,\ 0.75)}{\sqrt{0.625}} = \left(-\tfrac{1}{\sqrt{10}},\ \tfrac{3}{\sqrt{10}}\right) \approx (-0.316,\ 0.949).
$$

Check: $\hat{u}_1 \cdot \hat{u}_2 = -\tfrac{3}{10} + \tfrac{3}{10} = 0$ and both have length 1, so $\{\hat{u}_1, \hat{u}_2\}$ is an orthonormal basis. Also, in part 4 the second row of the right hand block after $R_2 \to R_2 - 8R_1$ is $(2 - 8(0.3),\ 2 - 8(0.1)) = (-0.4,\ 1.2)$; dividing by $1.6$ gives $(-0.25,\ 0.75)$, which matches the $0.75$ written.]

### Row operations as elementary matrices

[01:35:35] The instructor returns to the procedure. When row operations are applied to the augmented matrix $[\,A^T A \mid A^T\,]$, something happens in matrix terms, and this leads to another concept: elementary transformations.

[on screen: a notebook page split into two halves, a general $3 \times 3$ matrix on the left and the identity matrix on the right]

He takes a general $3 \times 3$ matrix

$$
A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}
$$

and, beside it, the identity matrix

$$
I = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.
$$

[01:36:38] The row operation is $R_2 \to R_2 - 2R_1$. Only $R_2$ changes; $R_1$ and $R_3$ stay the same [unclear: "ARTHIYA remains the same", probably "R3 remains the same"]. Applied to $A$:

$$
\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} - 2a_{11} & a_{22} - 2a_{12} & a_{23} - 2a_{13} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.
$$

Whatever operation is performed on $A$ must be performed on $I$ as well. The matrix obtained from $I$ is called an elementary matrix, written $E_1$. Its first and third rows stay as they were; the second row becomes $(0 - 2,\ 1 - 0,\ 0 - 0) = (-2,\ 1,\ 0)$:

$$
E_1 = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.
$$

[01:37:48] Now he multiplies $E_1 A$, row into column:

- First row of $E_1$, $(1, 0, 0)$, into the first, second and third columns of $A$ gives $a_{11}$, $a_{12}$, $a_{13}$.
- Second row, $(-2, 1, 0)$, into the first column gives $-2a_{11} + a_{21}$; into the second column, $-2a_{12} + a_{22}$; into the third column, $-2a_{13} + a_{23}$.
- Third row, $(0, 0, 1)$, gives $a_{31}$, $a_{32}$, $a_{33}$.

$$
E_1 A = \begin{bmatrix} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}
= \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} - 2a_{11} & a_{22} - 2a_{12} & a_{23} - 2a_{13} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.
$$

[01:38:57] The two matrices are one and the same: $a_{21} - 2a_{11}$ matches $a_{21} - 2a_{11}$, $a_{22} - 2a_{12}$ matches $a_{22} - 2a_{12}$, and so on. So performing a row operation on $A$ is the same as multiplying $A$ on the left by the elementary matrix of that operation.

Similarly, a further operation on $R_3$ is applied to the identity matrix to give a second elementary matrix $E_2$ [heard: U2], and the product $E_2 E_1 A$ gives the same matrix as applying both row operations to $A$.

### From elementary matrices to the LU decomposition

[01:38:57] The aim of these operations is to use the pivot elements to make the entries below them zero, that is, to nullify the lower triangle and turn $A$ into an upper triangular matrix. That upper triangular matrix is $A$ multiplied by $E_1$, then by $E_2$, then by $E_3$, and so on up to some $E_m$ [heard: EM]:

$$
E_m \cdots E_2 E_1 A = U.
$$

[01:39:59] The instructor points out that applying $E_1$ leaves the upper triangular entries of the identity unchanged: only entries below the diagonal get new values. So $E_1$ is a lower triangular matrix, $E_2$ is another lower triangular matrix, and so on; all of them are lower triangular. He writes their product as $L^{-1}$:

$$
L^{-1} = E_m \cdots E_2 E_1, \qquad L^{-1} A = U.
$$

Multiplying both sides on the left by $L$, and using $L L^{-1} = I$, gives

$$
A = LU.
$$

This is called the LU decomposition [heard: composition].

[01:41:04] He repeats the chain once more: the elementary matrix for $R_2 \to R_2 - 2R_1$ times $A$ gives the same matrix as the row operation; multiplying $E_1$, $E_2$, $E_3$ on the left gives $L^{-1}A$, which is upper triangular, $L^{-1}A = U$; multiplying by $L$ gives $A = L U$, the LU decomposition.

[Note for the writer: two facts the argument relies on and the instructor did not state. A product of lower triangular matrices is lower triangular, and the inverse of an invertible lower triangular matrix is lower triangular, so $L = (E_m \cdots E_1)^{-1} = E_1^{-1} \cdots E_m^{-1}$ is lower triangular, with ones on its diagonal when only operations of the form $R_i \to R_i - c R_j$ ($j < i$) are used. The inverse of $E_1$ simply flips the sign of the multiplier:
$E_1^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.
In the Gram-Schmidt example the first step divided $R_1$ by 10, which is a scaling, so $L$ there would not have a unit diagonal. "Multiply with L on either side" in the captions means multiplying both sides of the equation on the left by $L$.]

### What comes next

[01:41:04] The instructor says the decomposition of matrices will be covered in a coming class, in "Lecture 4" as he puts it, and there the class will come back to $A = LU$ and the other decompositions of matrices.

- Course plan: decomposition of matrices, including $A = LU$, is to be covered in a later lecture.

[01:42:04] He says that, so far, lecture 3 is complete. The part ends here; part 6 opens with the instructor starting a new page of notes for lecture 4 and a student question on whether proving $A = LU$ will come in the exam.


## Part 6 of 6 (01:42:31 to 02:04:34)

This part closes lecture 3 and opens lecture 4. A student asks whether $A = LU$ will be asked as a proof in the exam, and the instructor says which kinds of question to expect, naming the Gram-Schmidt process as a near-certain exam question. He then introduces lecture 4, matrix decomposition, with a deck on screen: $A = LU$ as a factorization like writing a number as a product of primes, and Cholesky decomposition $A = LL^T$ as what is coming at the end of the lecture. After asking whether the class already knows determinants from Lecture 0, he starts a new notebook page (notes page 1 of `notes/slide-01.png`, headed "Determinant of a Square Matrix, Lecture 04, 22/11/26"): the determinant exists only for square matrices and is a real number, the $2 \times 2$ formula $ad - bc$, minors and cofactors with a $3 \times 3$ example, and the definition of the determinant by expanding along a row, checked on a $2 \times 2$ matrix (notes page 2 of `notes/slide-02.png`, the green writing at the top). He ends by listing what comes next: the $3 \times 3$ determinant, properties of determinants, eigenvalues and eigenvectors, and the eigenvalue and singular value decompositions in Lecture 5. A last remark gives the mid-semester syllabus. The red writing lower on notes page 2 (expanding along the second row, and the note on swapping rows) is not spoken in this part and probably belongs to the next lecture.

### Will $A = LU$ be asked in the exam?

[01:42:31] The instructor asks the class to take a fresh page of notes for what follows.

[Q] [01:42:41] A student asks whether $A = LU$ will come in the exam as something to prove.

[A] [01:42:48] The instructor says a problem on it can be asked. Most of the time proofs are not asked, though "most of the time" does not mean every time. Problems on $A = LU$ may well be asked.

[01:43:12] He adds that the Gram-Schmidt orthogonalization process [heard: Gram-Smith] is close to compulsory: most of the time teachers include one question on it, worked the way it was done in class. There are two procedures for it, and the class follows only this one, the one done with $A^T A$ [unclear: he says "A transpose A, this A transpose only we follow"]. The other procedure, of a projection type, is not discussed here.

### Lecture 4: matrix decomposition

[01:43:12] [on screen: the Lecture 4 deck, on matrix decomposition; the slides are not in the sources] The instructor moves to Lecture 4, matrix decomposition.

[01:44:13] The class has already met $A = LU$, where $A$ is an $n \times n$ square matrix, $L$ is a lower triangular matrix and $U$ is an upper triangular matrix. In a lower triangular matrix the elements above the diagonal are zero; in an upper triangular matrix the elements below the diagonal are zero.

He compares this with factorizing a number into primes. The number 6 factorizes as $2 \times 3$; the number 12 as $2^2 \times 3$, where 2 and 3 are primes. In the same way a matrix $A$ can be written as a lower triangular matrix times an upper triangular matrix. This is called matrix decomposition, or matrix factorization.

[01:45:14] The LU decomposition is the first one discussed. Pointing to the end of the slides, he says Cholesky decomposition [heard: Chelosky, and later Taylor's decomposition] will come at the end of this lecture. It is similar to $A = LU$, but the upper triangular factor is $L^T$: when $L$ is lower triangular, its transpose is upper triangular, so $U$ is replaced by $L^T$:

$$A = L L^T.$$

For this to hold, $A$ has to satisfy two conditions, which will be discussed later. [Note for the writer: the two conditions are not named in this part. In the standard statement, a real matrix has a Cholesky decomposition when it is symmetric and positive definite.]

### Determinant and trace: skip or explain?

[01:45:14] He mentions that the determinant and trace were covered in Lecture 0.

[01:46:17] [Instructor asks] He asks whether the class has studied the determinant and trace of a matrix. If they have, he can skip it rather than spend time on it again; otherwise he will explain it.

[Class] [01:46:48] A student asks him to explain.

[Q] [01:46:52] The instructor answers a question that is not in the captions (probably from the chat) about why a norm is taken [unclear: "why we are taking norm of X2 that norm", perhaps why the 2-norm of $x$ is used].

[A] He says the norm tells the length of the vector. [unclear: the rest of the answer is not in the captions.] He then asks again whether the determinant is needed, since Lecture 0 covered it, and goes ahead with it.

### The determinant of a square matrix

[01:48:03] [notes page 1 of `notes/slide-01.png`, top] The determinant exists only for square matrices. For a rectangular matrix there is no determinant. For example, the matrix

$$\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}$$

has two rows and three columns, so its determinant does not exist [on screen: this matrix is written and crossed out, marked $2 \times 3$].

The determinant is a scalar: it gives a number, a real number [heard: neural number]. For a square matrix $A$ ($n \times n$) the determinant is written $|A|$ or $\det(A)$ [heard: settlement of]. The single bars are the determinant. They are not the norm: the norm is written with double bars, $\|A\|$ [heard: normal; on screen: $\|A\|$ written beside $|A|$ to show the difference].

### The determinant of a $2 \times 2$ matrix

[01:49:06] [notes page 1, "Det. of 2x2 matrix"] For the $2 \times 2$ matrix

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix},$$

[Instructor asks] the instructor asks the class to recall the determinant.

[Class] [01:49:35] A student answers: $a$ times $d$ minus $c$ times $b$.

[01:49:39] The instructor confirms: $\det(A) = ad - bc$, usually called cross multiplication. Using this, he wants to define determinants of larger matrices, $3 \times 3$ and $4 \times 4$. Before that he introduces minors and cofactors [heard: minus and cofactors].

### Minors

[01:50:13] [notes page 1, "Minors and Cofactors"] Consider a square matrix $A = [a_{ij}]$ with $n$ rows and $n$ columns:

$$A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix}.$$

He points out a difference: the determinant is about a matrix, but minors and cofactors are about the elements of a matrix.

[01:50:13] The minor of an element $a_{ij}$ (the element in row $i$, column $j$) is written $M_{ij}$ [01:51:18] and is defined as

$$M_{ij} = \text{the determinant of the submatrix of } A \text{ obtained by deleting the } i\text{th row and the } j\text{th column}.$$

[01:51:38] Example with a $3 \times 3$ matrix:

$$A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}.$$

[01:52:41] Take the element $a_{13}$, in the first row and third column. Its minor $M_{13}$ is the determinant of what is left after deleting the first row and the third column [on screen: the first row and third column struck through]. Four elements remain, $a_{21}, a_{22}, a_{31}, a_{32}$, a $2 \times 2$ matrix, and its determinant is found by cross multiplication:

$$M_{13} = \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix} = a_{21} a_{32} - a_{31} a_{22}.$$

[01:53:42] [Instructor asks] He asks a student to explain how to find the minor of $a_{32}$.

[Class] [01:54:08] A student answers $a_{11} a_{33} - a_{31} a_{13}$.

[01:54:16] The instructor works it through [heard: A13, meaning $a_{32}$]. For $a_{32}$, remove the third row and the second column [on screen: the third row and second column shaded in blue on the matrix]. Four elements remain, and the minor is their determinant:

$$M_{32} = \begin{vmatrix} a_{11} & a_{13} \\ a_{21} & a_{23} \end{vmatrix}.$$

[Note for the writer: the student's answer, $a_{11} a_{33} - a_{31} a_{13}$, is the minor of $a_{22}$ (delete row 2 and column 2). The minor of $a_{32}$ is $M_{32} = a_{11} a_{23} - a_{21} a_{13}$. The instructor does not say the student was wrong; he works out the correct submatrix instead, and does not expand it on the page.]

### Cofactors

[01:54:41] [notes page 1, "Cofactors of an element"] The cofactor of an element $a_{ij}$ is written $C_{ij}$, C for cofactor. It is the minor $M_{ij}$ multiplied by $(-1)$ raised to the power of the row number plus the column number:

$$C_{ij} = (-1)^{i+j} M_{ij}.$$

[01:55:43] [Instructor asks] He asks for the cofactor of $a_{11}$. Here $i = 1$ and $j = 1$, and removing the first row and first column leaves $a_{22}, a_{23}, a_{32}, a_{33}$:

$$C_{11} = (-1)^{1+1} \begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix}.$$

He asks what $(-1)^{1+1}$ gives.

[Class] [01:56:43] Positive.

[01:56:47] Since $(-1)^2 = 1$, the cofactor of $a_{11}$ is simply $M_{11}$.

For $a_{12}$: $1 + 2 = 3$, and $(-1)^3 = -1$. Removing the first row and second column leaves $a_{21}, a_{23}, a_{31}, a_{33}$, so

$$C_{12} = (-1)^{1+2} M_{12} = -\begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix}.$$

This cofactor gets a minus sign.

For $a_{13}$: $1 + 3 = 4$, and $-1$ to an even power is $+1$, so

$$C_{13} = (-1)^{1+3} M_{13} = M_{13}.$$

In this way the minor and the cofactor of every element can be found.

### The determinant defined through cofactors

[01:57:51] [notes page 1, bottom, "Determinant of a matrix A", continued at the top of notes page 2 of `notes/slide-02.png`] Now the instructor defines the determinant of a matrix using cofactors, which he calls very important.

[01:58:17] Let $A$ be an $n \times n$ square matrix. [01:58:39] The determinant of $A$, written $|A|$, is defined [heard: different] as follows.

**(i) If $n = 1$.** [01:58:53] $A$ is a $1 \times 1$ matrix with one element, $A = [a_{11}]$, and $|A| = a_{11}$.

[Instructor asks] He asks: if $A = [-2]$, what is the determinant of $A$?

[Class] [01:59:23] Minus 2.

[01:59:24] The instructor confirms: $|A| = |-2| = -2$. Even though it is written with bars, this is the determinant and not the modulus. The modulus turns a negative number into a positive one; the determinant of $[-2]$ is $-2$. He asks the class to remember this point.

**(ii) If $n > 1$.** For $2 \times 2$, $3 \times 3$, $4 \times 4$ and larger matrices, take any row of the matrix, say the $i$th row, with elements $a_{i1}, a_{i2}, \dots, a_{in}$ [02:00:28]. Multiply each element of that row by its own cofactor and add the products. That sum is the determinant:

$$|A| = a_{i1} C_{i1} + a_{i2} C_{i2} + \cdots + a_{in} C_{in}.$$

The row may be the first, the second, the third or any other row.

### Checking the definition on a $2 \times 2$ matrix

[02:00:28] [notes page 2, top, green] Take

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

[02:01:31] and expand along the first row. The first element is $a = a_{11}$ and the second is $b = a_{12}$, so

$$|A| = a\, C_{11} + b\, C_{12}.$$

- $C_{11} = (-1)^{1+1} M_{11}$. $(-1)^2$ gives plus, and removing the first row and first column leaves only $d$, so $C_{11} = M_{11} = d$.
- $C_{12} = (-1)^{1+2} M_{12}$. $(-1)^3$ gives minus, and removing the first row and second column leaves only $c$, so $C_{12} = -c$.

[02:02:32] Putting these in:

$$|A| = a\,d + b\,(-c) = ad - bc.$$

This is the same cross multiplication formula the student gave, now obtained from the definition. [The arithmetic checks.]

(At 02:01:31 the instructor asks the class to stay one more minute before going to their other class; it is 10:24.)

### What comes next

[02:02:32] In the next class the instructor will do the determinant of a $3 \times 3$ matrix. After that come problems on factorization, and before that, how the determinant behaves, for example what happens when rows are changed (interchanged). Then eigenvalues and eigenvectors [heard: Eigenfaces and eigenvectors] and the characteristic polynomial, which he calls a very, very important topic for the class.

[02:03:35] Using eigenvalues and eigenvectors there are further decompositions: the eigenvalue decomposition (eigendecomposition) and the singular value decomposition [heard: single value decomposition], in Lecture 5.

[02:03:35] He asks whether anyone has a doubt and whether he should close.

[Class] [02:04:28] A student says yes and thanks him.

### Mid-semester syllabus

[Q] [02:04:34] A student asks (the question is not in the captions, probably in the chat) what the mid-semester syllabus is.

[A] The course has 16 sessions. The mid-semester exam (midterm) comes after the 8th lecture and covers half the syllabus, up to session 8.

[The recording ends here, at 02:04:34.]


