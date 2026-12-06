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
