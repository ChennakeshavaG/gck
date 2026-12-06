# Week 2 handwritten notebook, typed out

Mathematical Foundations for Machine Learning, semester 1, week 2. The lecturer's notebook,
15 pages, typed from the final version (`notes/`, from `notes.pdf`, last changed
2026-11-21 during lecture 3), compared page by page with the version as it stood after
lecture 2 on 2026-11-15 (`notes-on-the-day/`, from `notes-on-the-day.pdf`).

Lecture 2 (2026-11-15) did not start in this notebook. It began in the week 1 notebook,
pages 5 to 8 (solving systems with free variables, the $\lambda, \mu$ problem, homogeneous
systems, the start of the inverse of a matrix), already typed in
`week-01/working_folder/notes.md`. It then moved here, to page 1, under the heading
"Lect 2: 15/11/26". Lecture 3 (2026-11-21) carried on in this notebook from page 4, under
"Lect 02 cont...d 21/11/26". After page 7 the transcript has the lecturer close "Lecture
Two" and open the "Lecture 3 notes" (norms, inner products), which are not in this file.

| Page | Topic | Lecture |
| --- | --- | --- |
| 1 | Group: closure, associativity, neutral element, inverse, abelian; $(\mathbb{Z}, +)$ begun | 2 (2026-11-15) |
| 2 | $(\mathbb{Z}, +)$ finished; $(\mathbb{N}_0, +)$ and $(\mathbb{Z}, \cdot)$ are not groups; vectors begun | 2 |
| 3 | Vectors, polynomials and columns as elements of a vector space; the 8 properties | 2 |
| 4 | Vector subspaces: the two checks, three examples in $\mathbb{R}^2$ | 3 (2026-11-21) |
| 5 | Null space is a subspace (proof); trivial subspaces; linear combination and independence | 3 |
| 6 | Independence examples; basis of $\mathbb{R}^2$ and $\mathbb{R}^3$; generating set and span | 3 |
| 7 | Span; finding a basis from the echelon form | 3 |
| 8 to 15 | Blank | none |

How the two versions differ, in short:

- Pages 1, 2 and 3 are identical in both versions (byte for byte): all written in lecture 2.
- Pages 4, 5, 6 and 7 were blank after lecture 2 and were written in full in lecture 3.
- Pages 8 to 15 are blank in both versions.

Inks: pages 1 and 2 (top) are in red; the bottom of page 2 and all of page 3 in black.
Page 4 uses green for the definition, red for the checks and examples, black for some
working. Page 5 is red. Page 6 is red, then blue from the "Basis:" heading at the bottom.
Page 7 is blue (top) and magenta. Colour is noted only where it marks something.

## Page 1

Top right, underlined: "Lect 2: 15/11/26".

Heading, underlined: **Group:** Let $G$ be a non-empty set. (Above "$G$ be", a small
"$= \{\dots$" with an arrow running right [unclear: a set written out and dropped]. To the
right: $G \neq \{\dots\}$, that is, $G$ is not the empty set.)

A long curved bracket on the left joins items i) to iv). Each of i) to iv) has a slash
mark beside its number.

- i) **closure:** (underlined) $a, b \in G \Rightarrow a \otimes b \in G$.
- ii) **Ass...** (associativity) $a, b, c \in G \Rightarrow (a \otimes b) \otimes c = a \otimes (b \otimes c)$
- iii) **Neutral/Identity:** (underlined) $e \in G$. $\forall a \in G$, $a \otimes e = a$
  (an arc runs from the first $a$ over to the $a$ on the right).

Example under it:

$$\mathbb{N} = \{1, 2, \dots\}, \quad +$$

$a + (0) = a$ (a down arrow points at the 0, and a long curve runs from it back to the
start of $\mathbb{N}$, where 0 would have to be).

$0 \notin \mathbb{N}$. Neutral element doesn't exist in $\mathbb{N}$.
$\{0, 1, 2, \dots\}$ (underlined).

- iv) **Inverse:** (underlined) For an element $a \in G$, $\exists\, b \in G$ such that
  $a \otimes b = e$ ($e$ triple underlined).

To the right, separated by a vertical line, a side example:

$\mathbb{N}_0 =$ (the set above), with a circled $+$. A circle round the 0 of the set and
an arrow from it to:

$$2 + (-2) = 0$$

$-2 \notin \mathbb{N}_0$. Then a list of numbers and their inverses: $2, \; (-2)$ circled;
$3, \; (-3)$ circled; $4, \; -4$ [unclear: the last one is written over and underlined].

$(G, \otimes)$ (circled, with $\otimes$ circled inside) $\rightarrow$ i) to iv), and under
it, underlined: **Group**.

- v) **Abelian:** (underlined) $a \otimes b = b \otimes a$

$(G, \otimes)$ (in a curved bracket) **Abelian Group**. A long line under it runs across the
page.

**Show that** $(\mathbb{Z}, +)$ (circled) is an abelian [group]:

$$\mathbb{Z} = \{\dots, -3, -2, -1, 0, 1, 2, \dots\}$$

(an arrow points up at the 0.)

$\otimes = +$.

- i) **Closure:** (underlined) $a, b \in \mathbb{Z} \Rightarrow a + b \in \mathbb{Z}$.
  $\therefore \mathbb{Z}$ is closure under $+$.
- ii) **Associativity:** $a, b, c \in \mathbb{Z}$, $(a + b) + c = a + (b + c)$
- iii) (a crossed-out "Neutr") **Neutral/Identity:** (underlined, ticked)
  $\forall a \in \mathbb{Z}$, $a + (0) = a$, $0 \in \mathbb{Z}$ (underlined). A bracket joins
  $a + (0)$ and $a$.
  $\therefore$ Neutral element exists in $\mathbb{Z}$.

Same in both versions.

## Page 2

In red. The $(\mathbb{Z}, +)$ example from page 1, continued:

- iv) **Inverse:** (double underlined) $a \in \mathbb{Z}$, $a + (-a) = 0$. Arrows up from
  "$-a \in \mathbb{Z}$" to the $(-a)$ and to the 0.
  To the right: $2, \; -2$ and $-3, \; 3$.
  For each $a \in \mathbb{Z}$, $\exists\, -a \in \mathbb{Z}$.
- v) $\forall a, b \in \mathbb{Z}$, $a + b = b + a$. To the right: $-10, \; 2$ and
  $-10 + 2 = 2 + (-10)$.

$\therefore (\mathbb{Z}, +)$ is an abelian group.

Then in black.

**Q2:** (underlined) $\mathbb{N}_0 = \{0, 1, 2, \dots\}$ is a group under $+$ (the $+$
double underlined).

- i) **Closure:** (underlined) $a, b \in \mathbb{N}_0 \Rightarrow a + b \in \mathbb{N}_0$.
- ii) **Asso...** $(a + b) + c = a + (b + c)$ (a tick-like stroke after it)
- iii) **Neutral:** (underlined) $\forall a \in \mathbb{N}_0$, $a + (0) = a$,
  $0 \in \mathbb{N}_0$. A bracket under $a + (0) = a$.
- (a cross before it) iv) **Inverse:** (underlined) For $a \in \mathbb{N}_0$,
  $a + (-a) = 0$, $-a \notin \mathbb{N}_0$.

[check: this holds for every $a \neq 0$; 0 is its own inverse. One element without an
inverse is enough, so the conclusion stands.]

$\therefore (\mathbb{N}_0, +)$ is not a group.

A small scribbled cross under it.

**Q3:** (underlined) $(\mathbb{Z}, \cdot)$ is a group.

$$\mathbb{Z} = \{-18, \dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$$

(the 1 underlined; the $-18$ comes from the side working below.)

- i) **Closure:** (underlined) $a, b \in \mathbb{Z}$, $a \cdot b \in \mathbb{Z}$. To the
  right: $(-6) \times 3 = -18$.
- ii) **Associativity** $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ (a tick-like stroke
  after it)
- iii) **Identity Neutral:** $a \cdot (1) = a$ (a bracket under it), $1 \in \mathbb{Z}$
  (the 1 double underlined).
- (crossed out with a large cross) iv) **Inverse:** (underlined)
  $a \cdot \left(\tfrac{1}{a}\right) = 1$ ($a$, $\tfrac{1}{a}$ and 1 each underlined).
  $\tfrac{1}{a} \notin \mathbb{Z}$. To the right: $2, \; \tfrac{1}{2} \notin \mathbb{Z}$.

[check: $\tfrac{1}{a} \notin \mathbb{Z}$ holds for every $a$ other than $1$ and $-1$, and 0
has no inverse at all. The page reaches no written conclusion; the transcript gives it:
$(\mathbb{Z}, \cdot)$ is not a group.]

A horizontal line across the page.

**Vector:** (underlined) $\bar{a}$

To the right, a sketch: $x$ and $y$ axes from origin $O$, an arrow $\bar{r}$ from $O$ to
the point $(2, 3)$, with $2i$ along the $x$ axis and $3j$ up the side. Beside it:
$\bar{a} = 2i + 3j$ (underlined).

Same in both versions.

## Page 3

In black. The vector from page 2:

$$(2, 3) \Rightarrow 2i + 3j \Rightarrow \begin{bmatrix} 2 \\ 3 \end{bmatrix} \text{ column Vector}$$

(the $(2, 3)$ underlined with arrows from $x$ to $i$ and from $y$ to $j$; the column
vector underlined, with an arrow pointing up at it.)

$$\bar{a} = i + j, \quad \bar{b} = 2i - j.$$

$$\bar{a} + \bar{b} = (i + j) + (2i - j) = 3i + 0j \in \text{vect...}$$

(a bracket under the two brackets being added.)

$$\lambda \cdot \bar{a} = \lambda(i + j) = \lambda i + \lambda j \text{ is a vector}$$

**For example:** (underlined)

$$a = 2x^2 + 3x + 2$$
$$b = x - 3.$$

$$a + b = 2x^2 + 4x - 1 \in$$

($a + b$ and the result double underlined; a long curve runs from the "$\in$" to the oval
on the right.)

$$\lambda a = 3(2x^2 + 3x + 2) = 6x^2 + 9x + 6$$

(a 3 is written under the $\lambda$ and over the coefficient, so $\lambda = 3$; a long curve
runs from the result to the oval.)

All three check: $2x^2 + 3x + 2 + x - 3 = 2x^2 + 4x - 1$, and
$3(2x^2 + 3x + 2) = 6x^2 + 9x + 6$.

To the right, a large oval full of dots (a set). Arrows run into it from $a$, $b$, from
$a + b$ (circled) and from $\lambda a$ (underlined), and from the polynomial results on
the left. A slanted stroke cuts across its top right.

$$\begin{bmatrix} 2 \\ 3 \end{bmatrix} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}$$

$$\lambda \begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 2\lambda \\ 3\lambda \end{bmatrix}$$ (underlined)

To the right of these, an oval holding three small column vectors with an arrow, beside a
sketch of $x$ and $y$ axes (column vectors in the plane). Under that, a sketch of a data
table with four columns and a down arrow over each (each column a vector).

Bottom left, ticked: an oval holding two small column vectors, beside a sketch of three
axes $x$, $y$, $z$.

$$\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}^T \rightarrow [x_1, x_2, \dots, x_n] \qquad (x_1, x_2, \dots, x_n)$$

(a column, transposed to a row, and written as a tuple.)

The summary, with braces:

- $(V, \oplus)$ ($+$ circled): abelian, (5) circled
- $(V, \cdot)$: Distr, Asso, iden: 3

The two braces lead to: (8) circled. $(V, +, \cdot)$ is a vector space (underlined).

Note: the 8 counts closure under $+$ as one of the 5 group properties, and counts
distributivity as one property, though it has two forms
($\lambda(x + y) = \lambda x + \lambda y$ and $(\lambda + \psi)x = \lambda x + \psi x$).

Bottom: $a + (0) = a$ and $a \cdot (1)$ (the two neutral elements: 0 for $+$, 1 for
$\cdot$).

Same in both versions.

## Page 4

Blank in the on-the-day version. Everything below was written in lecture 3.

### Added later (lecture 3, 2026-11-21)

Top right, in green, in a box: "Lect 02 cont...d", and under it, boxed: "21/11/26".

In green, heading underlined: **Vector Subspaces:** $\mathcal{U} \subseteq V$ & $\mathcal{U} \neq \phi$
and $(V, +, \cdot)$ is a vector space, then $(\mathcal{U}, +, \cdot)$ is also a vector
subspace (the word "sub" squeezed in above) if $(\mathcal{U}, +, \cdot)$ is a vector space
(underlined).

To the right, in green: $(V, +, \cdot)$ (underlined twice) with a circled 8 and an arrow,
and under it $\mathcal{U} \subseteq V$, $+, \cdot$, with a down arrow.

In red: To check $(\mathcal{U}, +, \cdot)$ is a subspace of $(V, +, \cdot)$ we need to
check (a brace on the left, a slash through each label):

- (a) $x, y \in \mathcal{U} \Rightarrow x + y \in \mathcal{U}$.
- (b) $\lambda \in \mathbb{R}$, $x \in \mathcal{U} \Rightarrow \lambda x \in \mathcal{U}$.
  ($\lambda x$ is written over a first try and underlined.)

To the right, separated by a vertical line: $\mathbb{R}^n \rightarrow$ is a vector space.
A sketch of three axes $x$, $y$, $z$, with $\begin{bmatrix} x \\ y \\ z \end{bmatrix}$ and
$\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$ under it. Beside the axes, $\mathbb{R}^3$
with an arrow from an oval holding "$\mathbb{R}^2, \mathbb{R}$" (the smaller spaces inside
$\mathbb{R}^3$). Further down on the right, $\mathbb{R}^3$ (underlined) with a circled 3 (its
dimension).

**Ex: (1)** (circled, underlined) $V = \mathbb{R}^2$ ($\mathbb{R}^2$ circled) is a vector
space.

Now $\mathcal{U} = y$-axis.

$$\therefore \mathcal{U} = \left\{ \begin{bmatrix} 0 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}$$

A sketch: $x$ axis (labelled $x$, circled) and the $y$ axis drawn over in green, labelled
$y$ (circled) at the top and $\mathcal{U}$ (in green, circled) at the bottom. A dot on the
$y$ axis labelled $\begin{bmatrix} 0 \\ b \end{bmatrix}$, and $\mathbb{R}^2$ in a circle.

(a) $x = \begin{bmatrix} 0 \\ b_1 \end{bmatrix}$, $y = \begin{bmatrix} 0 \\ b_2 \end{bmatrix}$:

$$x + y = \begin{bmatrix} 0 \\ b_1 \end{bmatrix} + \begin{bmatrix} 0 \\ b_2 \end{bmatrix} = \begin{bmatrix} 0 \\ b_1 + b_2 \end{bmatrix} \in y\text{-axis} \in \mathcal{U}.$$

(a small cross over the 0 of the result; the result double underlined; a red tick to the
left.)

(b) (a red tick) $\lambda \in \mathbb{R}$:

$$\lambda x = \lambda \begin{bmatrix} 0 \\ b_1 \end{bmatrix} = \begin{bmatrix} 0 \\ \lambda b_1 \end{bmatrix} \in y\text{-axis} \in \mathcal{U}.$$

$\therefore \mathcal{U} = \{y\text{-axis}\}$ is a subspace.

**(2)** (circled) $V = \mathbb{R}^2$: (a crossed-out mark) $\mathcal{U} = \{x = 1\}$. Is
$\mathcal{U}$ a subspace of $\mathbb{R}^2$.

To the right, a sketch: the $x$ axis, the $y$ axis (black, with a red line drawn beside
it), a red vertical line through $x = 1$ labelled "$x = 1$" with a dot on it and
$\mathcal{U}$ (circled) at its foot, and a wavy black vertical line further right through
$x = 2$ with an arrow pointing to it and $\begin{bmatrix} 2 \\ 3 \end{bmatrix}$ beside it.
[unclear: a small "4." at the foot of the left line.]

**Sol:** $V = \mathbb{R}^2$ is a v-s.

$$\mathcal{U} = \left\{ \begin{bmatrix} 1 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}.$$

$$x = \begin{bmatrix} 1 \\ b_1 \end{bmatrix} \in \mathcal{U}, \quad y = \begin{bmatrix} 1 \\ b_2 \end{bmatrix} \in \mathcal{U} \Rightarrow x + y = \begin{bmatrix} 1 \\ b_1 \end{bmatrix} + \begin{bmatrix} 1 \\ b_2 \end{bmatrix} = \begin{bmatrix} 2 \\ b_1 + b_2 \end{bmatrix} \notin \mathcal{U}.$$

(the 1 at the top of $x$ and of $y$ circled.)

$\mathcal{U} = \left\{ \begin{bmatrix} 1 \\ b \end{bmatrix} \;\middle|\; b \in \mathbb{R} \right\}$
is not a subspace.

**(3)** (circled) $V = \mathbb{R}^2$,
$\mathcal{U} = \{(x, y) \mid -1 \le x \le 1, \; -1 \le y \le 1\}$.

A sketch: $x$ and $y$ axes, the square from $-1$ to $+1$ on each axis drawn in red and
hatched, with a small curl near the origin; $\mathbb{R}^2$ beside it.

In red, to the right:

$$\begin{bmatrix} 1 \\ 1 \end{bmatrix} \in \mathcal{U}; \quad \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} \in \mathcal{U}.$$

$$\begin{bmatrix} 1.5 \\ 1.5 \end{bmatrix} \notin \mathcal{U}. \qquad \lambda = 2: \; 2 \begin{bmatrix} 0.9 \\ 0.8 \end{bmatrix} = \begin{bmatrix} 1.8 \\ 1.6 \end{bmatrix} \notin \mathcal{U}.$$

is not a subspace.

(The $\begin{bmatrix} 1.5 \\ 1.5 \end{bmatrix}$ is the sum of the first two, as a student
says in the transcript. Both checks recompute: $1 + 0.5 = 1.5$, $2 \times 0.9 = 1.8$,
$2 \times 0.8 = 1.6$.)

The rest of the page is empty.

## Page 5

Blank in the on-the-day version. Everything below was written in lecture 3.

### Added later (lecture 3, 2026-11-21)

In red.

**Nullspace:** (underlined) The sol$^n$ set of a homogeneous linear (the word "linear"
squeezed in above) system $Ax = 0$ (triple underlined) with $n$ unknowns
$x = [x_1, x_2, \dots, x_n]^T$ (boxed and underlined, with an arrow) is a subspace of
$\mathbb{R}^n$.

**Proof:** (underlined) Given H-L-system is $Ax = 0$ (a tick-like stroke after it).

- if $x_1$ is a solution $\Rightarrow Ax_1 = 0$ (underlined)
- if $x_2$ " " $\Rightarrow Ax_2 = 0$ (double underlined)

$$\mathcal{U} = \{ x \mid Ax = 0 \}$$

($\mathcal{U}$ and $Ax = 0$ underlined; an arc runs from $Ax = 0$ back to $x$.)

$x_1, x_2 \in \mathcal{U} \rightarrow x_1 + x_2 \in \mathcal{U}$? (the question mark heavy,
$x_1 + x_2$ heavily underlined)

(ticked)

$$A(x_1 + x_2) = Ax_1 + Ax_2 = 0 + 0.$$
$$A(x_1 + x_2) = 0.$$
$$\rightarrow x_1 + x_2 \in \mathcal{U}.$$

$$A(\lambda x_1) = \lambda(Ax_1) = \lambda 0 = 0$$
$$\lambda x_1 \in \mathcal{U}$$

$\therefore \mathcal{U}$ is a subspace of $\mathbb{R}^n$ //.

To the right of the proof, separated by a vertical line:

- $x, y \in \mathcal{U}$; $\lambda$, $+$. In an oval: $x + y \in \mathcal{U}$,
  $\lambda x \in \mathcal{U}$ (the two checks from page 4).
- $A(\;) = 0 \rightarrow \mathcal{U}$ (a circle drawn for the empty bracket).
- $A(\;) = 0$, $(\;) \in \mathcal{U}$.

Top right, a side example: $0 = 0$; $x + 2 = 0$, with an arrow to an oval holding
$x = -2$.

A long arrow runs from the question below up to the proof.

**Q:** (underlined) Is $Ax = b$ (the $b$ written over another mark; underlined) a subspace
of $\mathbb{R}^n$?

To the right, the working for this question:

$$Ax = 0 \searrow \quad Ax = b$$

$$A(x_1 + x_2) = (b) \quad (b \text{ circled})$$

$$x_1 + x_2 \in \mathcal{U} \quad (\text{a crossed-out } \mathbb{R} \text{ before } \mathcal{U})$$

[check: if $Ax_1 = b$ and $Ax_2 = b$, then $A(x_1 + x_2) = Ax_1 + Ax_2 = 2b$, not $b$. So
for $b \neq 0$, $x_1 + x_2$ is not in the solution set. In the transcript the lecturer
leaves this line and answers the question with note 2 below instead: the zero vector is
not a solution of $Ax = b$ when $b \neq 0$, since $A\bar{0} = \bar{0} \neq b$, so the
solution set of $Ax = b$ is not a subspace.]

Lower on the right:

$$b = \begin{bmatrix} b_1 \\ \vdots \\ b_m \end{bmatrix}$$

with a small 0 written by each entry, and $Ax = b$ with the $b$ overwritten by 0 and
circled, underlined: if every $b_i$ is 0, the system is $Ax = 0$ again.

**NOTE:** (underlined)

1. For v-s. $V$, the trivial subspaces are $\phi$, $V$. ($\phi$ double underlined, $V$
   underlined.)

   [check: the trivial subspaces are $\{\bar{0}\}$ (the zero subspace) and $V$. The empty
   set is not a subspace: a subspace must be non-empty and contain $\bar{0}$, as point 2
   says. The transcript has "null subspace and the vector space itself".]

2. In a v-s at least $(0, 0, \dots, 0)$ (circled, underlined). $\parallel^{ly}$
   (similarly) In subspace $\mathcal{U}$ at least $\bar{0}$ exists.

$$A \cdot 0 = 0$$
$$A \cdot \begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ \vdots \end{bmatrix}$$

(the 0 at the top of the result written over.)

A horizontal line across the page.

**Linear Combination - (In)Dependence** (written as one heading)

$\bar{x}_1, \bar{x}_2, \dots, \bar{x}_k$ are vectors. A curved arrow joins this line to
the next: $\lambda_1, \lambda_2, \dots, \lambda_k \in \mathbb{R}$.

- (ticked) $\lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k$ is a linear combination.
- (ticked) $\lambda_1 x_1 + \lambda_2 x_2 + \dots + \lambda_k x_k = \bar{0}$
  $\begin{bmatrix} 0 \\ \vdots \\ 0 \end{bmatrix}$ (short marks above and below the
  $\lambda$s and $x$s).
- (ticked) $\lambda_1 = 0 = \lambda_2 = \dots = \lambda_k$ (underlined) $\rightarrow$
  $x_1, x_2, \dots, x_k$ are Linear Independent.

## Page 6

Blank in the on-the-day version. Everything below was written in lecture 3.

### Added later (lecture 3, 2026-11-21)

In red. First example:

$$\underset{x_1}{\begin{bmatrix} 1 \\ 1 \end{bmatrix}}, \quad \underset{x_2}{\begin{bmatrix} 2 \\ 1 \end{bmatrix}}$$

$$\lambda_1 x_1 + \lambda_2 x_2 = \lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 2 \\ 1 \end{bmatrix} = \bar{0}$$

(underlined) iff $\lambda_1 = 0 = \lambda_2$.

$x_1, x_2$: L.I. (linearly independent)

Working on the right:

$$\begin{bmatrix} \lambda_1 + 2\lambda_2 \\ \lambda_1 + \lambda_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

$$\lambda_1 + 2\lambda_2 = 0$$
$$\lambda_1 + \lambda_2 = 0$$

(a line under the pair; the $\lambda_1$ terms struck through as they cancel; a curved arrow
from the result back up.) In an oval: $\lambda_2 = 0$, $\lambda_1 = 0$.

Beside it, a sketch of two lines crossing at one point (one solution). Under it:
$x_1, x_2, \dots, x_5, \dots, x_{100}$ with a curved arrow (any number of vectors).

Checks: subtracting gives $\lambda_2 = 0$, then $\lambda_1 = 0$. Correct.

Second example, circled twice: $\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 2 \end{bmatrix}$
, followed by "not L.I." (A long curve runs from this oval over to the right-hand working.)

$$\lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 2 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$ (underlined)

$\lambda_1 = 0 = \lambda_2$ (underlined), and, in an oval, $\lambda_1 = -2, \lambda_2 = 1$
(underlined). Both are solutions.

(ticked) $\lambda_1 + 2\lambda_2 = 0$, followed by a double line and a cross.
(ticked) $\lambda_1 + 2\lambda_2 = 0$, followed by a struck-out line (the second equation is
the same as the first and drops out).

On the left, curved arrows lead from the equation to: $\lambda_1 = -6$ (the 6 circled),
$\lambda_2 = 3$ (ticked).

A coefficient matrix, its two columns each circled: $\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$,
the 1 boxed (pivot), the second column crossed (not a pivot column), with arrows above.

$$\lambda_2 = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix} \rightarrow \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$$

(the 1 in row 2 circled; in the second matrix the first 1 is boxed with a down arrow over
it, and a cross over the second column.) [unclear: "$\lambda_2 =$" before the matrix; the
matrix is the coefficient matrix of the two equations, and $\lambda_2$ is the free
variable.]

$$\lambda_2 = c.$$
$$\lambda_1 = -2c.$$

In an oval, underlined: $(-2c, c)$. To the right: $-4, 2$ (underlined) and $-6, 3$ (sample
solutions, for $c = 2$ and $c = 3$).

Checks: $-2 + 2 \times 1 = 0$, $-6 + 2 \times 3 = 0$, $-4 + 2 \times 2 = 0$. All correct.

A horizontal line across the page.

$$\lambda_1 x_1 + \dots + \lambda_k x_k = \bar{0} \qquad \boxed{\lambda_1 = 0 = \lambda_2 = \dots \lambda_k}$$

$x_1 \dots x_k$ are L.I.

A horizontal line across the page.

**Basis:** (underlined) $V = \mathbb{R}^2 = \left\{ \begin{bmatrix} a \\ b \end{bmatrix} \;\middle|\; a, b \in \mathbb{R} \right\}$.
($\mathbb{R}^2$ underlined in blue.)

On the left, $\mathbb{R}^2$ circled several times. Beside it, $\mathbb{R}$ with a circled 2
as its power, and a larger circled 2 under it, double underlined (the dimension).

$$\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 2 \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

(an arrow from the set above down to $\begin{bmatrix} 1 \\ 2 \end{bmatrix}$; a blue stroke
after the line.)

$$0 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 0 \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

$$\begin{bmatrix} a \\ b \end{bmatrix} = a \begin{bmatrix} 1 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$

(underlined.) In a red box inside a blue oval:

$$B = \left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}$$ (double underlined)

A large question mark to the right.

$$\mathbb{R}^3 = \left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}$$

(circled several times, with a down arrow over each vector. [unclear: the last entries of
the third vector are covered by the circles; read as $(0, 0, 1)$, the standard basis.] As
written, the line says $\mathbb{R}^3$ equals this set; it means this set is a basis of
$\mathbb{R}^3$.)

$$(a, b, c) \quad \begin{bmatrix} a \\ b \\ c \end{bmatrix} =$$

(double underlined; the line stops here.)

On the right, under the $B$ box: $\begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix}$
(underlined), then "10K; 10L" over a sketch of a data table with several columns and rows.
(The transcript: a data set with 10,000 features and 10,00,000 examples.)

A blue line across the page. Then in blue:

**Basis:** (underlined)

**Generating Set:** (underlined)

$$\mathcal{A} = \{x_1, x_2\}.$$

Span$[\mathcal{A}]$.

To the right, a crossed-out "$\lambda_1 x$...", then a list of combinations, each
underlined:

$$1 \cdot x_1 + 1 \cdot x_2, \quad 1 \cdot x_1 + 2x_2, \quad 0x_1 - 3x_2, \quad \vdots$$

In an oval: $\{-, -, -, \dots\}$ (the set of all such combinations).

## Page 7

Blank in the on-the-day version. Everything below was written in lecture 3.

### Added later (lecture 3, 2026-11-21)

In blue:

$$\text{Span } \mathcal{A} = \{ \lambda_1 x_1 + \lambda_2 x_2 \mid \lambda_1, \lambda_2 \in \mathbb{R} \} = [\mathcal{A}]$$

($\lambda_1 x_1 + \lambda_2 x_2$ double underlined.)

In magenta: **Find a basis:** (underlined)

$$\begin{bmatrix} 1 & 2 & 3 & 1 \\ 2 & -1 & -4 & 8 \\ -1 & 1 & 3 & -5 \\ -1 & 2 & 5 & -6 \\ -1 & -2 & -3 & 1 \end{bmatrix} \sim \begin{bmatrix} 1 & 2 & 3 & -1 \\ 0 & -5 & -10 & 10 \\ 0 & 3 & 6 & -6 \\ 0 & 4 & 8 & -7 \\ 0 & 0 & 0 & 0 \end{bmatrix} \sim \begin{bmatrix} 1 & 2 & 3 & -1 \\ 0 & 1 & 2 & -2 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

The columns are the vectors $x_1, x_2, x_3, x_4$ (from the transcript: "I'm having X1, X2,
X3, X4, and it is having 5 components").

- First matrix: the 1 at the top left boxed.
- Second matrix: the $-5$ boxed (the next pivot); the 3 below it is written over another
  mark.
- Third matrix: the three pivots boxed (the 1 in row 1, column 1; the 1 in row 2, column 2;
  the 1 in row 3, column 4). Column 3 is enclosed in a long narrow loop with a cross above
  it (not a pivot column); in it, the 3 of row 1 and the 2 of row 2 are written over.
  Above the columns: $x_1$, $x_2$ and $x_4$, each with a slash or tick.

[check: the top right entry of the first matrix is written 1, but it must be $-1$. The
second matrix has $-1$ there, and its row 2 ends in 10, which is $8 - 2 \times (-1)$; with
1 it would be $8 - 2 = 6$. With $-1$ all the rest recomputes:
$R_2 - 2R_1 = (0, -5, -10, 10)$, $R_3 + R_1 = (0, 3, 6, -6)$,
$R_4 + R_1 = (0, 4, 8, -7)$, $R_5 + R_1 = (0, 0, 0, 0)$; then $R_2 / (-5) = (0, 1, 2, -2)$,
$R_3 - 3R_2 = (0, 0, 0, 0)$, $R_4 - 4R_2 = (0, 0, 0, 1)$, and the zero rows go to the
bottom. The vectors are those of the standard textbook example:
$x_4 = (-1, 8, -5, -6, 1)^T$.]

$x_1, x_2, \& \; x_4 \rightarrow$ forms a basis of $\mathcal{U}$.

(Correct: the pivot columns are 1, 2 and 4, so the original vectors $x_1, x_2, x_4$ form a
basis of the subspace $\mathcal{U}$ of $\mathbb{R}^5$ that the four vectors span.)

The rest of the page is empty.

## Page 8

Blank. Same in both versions.

## Page 9

Blank. Same in both versions.

## Page 10

Blank. Same in both versions.

## Page 11

Blank. Same in both versions.

## Page 12

Blank. Same in both versions.

## Page 13

Blank. Same in both versions.

## Page 14

Blank. Same in both versions.

## Page 15

Blank. Same in both versions.
