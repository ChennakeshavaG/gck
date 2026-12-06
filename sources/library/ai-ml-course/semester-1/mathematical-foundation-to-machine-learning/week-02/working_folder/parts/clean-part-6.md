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
