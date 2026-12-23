# What the course expects for lectures 1 to 8, and which post teaches it

Checked on 2026-12-23 against `expectations-lectures-1-to-8.xlsx` and `reading-and-practice.xlsx`.
"w4 / 03" means week 4, post 03. Weeks 4 to 6 and most of week 7 were checked by reading. Weeks 1
to 3 and 8 were checked by their headings, a search for each term, and the passages it found.

## Expectations list

| Lecture | Item | Post | Covered? |
| --- | --- | --- | --- |
| 1 | Classify the solution of a linear system | w1 / 04, 07, 09 | yes |
| 1 | Gaussian elimination, pivot and non-pivot columns | w1 / 05, 06, 07, 08, 10 | yes |
| 1 | Gauss-Jordan method for the inverse | w1 / 11 | yes |
| 2 | Check whether a set is a group | w2 / 01 | yes |
| 2 | Check whether a set is a field | w2 / 02, a remark | **no: `must`, gap 1** |
| 2 | Check whether a set is a vector space over a field | w2 / 02 | over the real numbers only, gap 1 |
| 2 | Is a non-empty subset a subspace | w2 / 03 | yes |
| 2 | Linear dependence and independence by row reduction | w2 / 04 | yes |
| 2 | Generating set, span, basis, dimension | w2 / 05 | yes |
| 3 | Verify that a function is a norm | w3 / 01 | yes |
| 3 | Bilinear mapping and symmetry in an inner product space | w3 / 02 | yes |
| 3 | Prove and use Cauchy-Schwarz and the triangle inequality | w3 / 03 (also 01) | yes |
| 3 | Angle between two vectors in an inner product space | w3 / 04 | yes |
| 3 | Gram-Schmidt | w3 / 06 | yes |
| 4 | Basic properties of the determinant | w4 / 01, 02 | **partly: `must`, gap 2** |
| 4 | Eigenvalues and eigenvectors of a matrix | w4 / 03, 04 | yes |
| 4 | Basic properties of eigenvalues and eigenvectors | w4 / 03, 04, 05 | yes, two small facts to add (gap 3) |
| 4 | Application of the spectral theorem | w4 / 05; w5 / 02 | yes |
| 4 | Application of the Cholesky decomposition | w4 / 06 | yes |
| 5 | Diagonalization and similarity | w5 / 01, 02 | yes |
| 5 | SVD of a matrix | w5 / 03, 04 | yes |
| 5 | Best low-rank approximation | w5 / 05 | yes |
| 6 | Differentiation of a function of one variable | w6 / 01, 04 | yes |
| 6 | Taylor polynomial and Taylor series | w6 / 02, 03 | yes |
| 6 | Partial derivatives and gradients | w6 / 05, 06 | yes |
| 6 | Gradients of vector-valued functions | w6 / 07 | yes |
| 7 | Backpropagation and automatic differentiation | w7 / 02, 03 | yes |
| 7 | Neural network computation | w7 / 02, 04 | yes |
| 7 | Backpropagation through a sigmoid layer | w7 / 04 | yes |
| 8 | Mean value theorem, and how the Taylor series develops from it | w8 / 01 | yes |
| 8 | Taylor series in two variables | w8 / 02 | yes |
| 8 | Maxima and minima with the Hessian and higher-order differentials | w8 / 03, 04 | yes; higher orders only in part (gap 4) |

## Gaps

**1. `must`, week 2 post 02 (or a short section at the end of post 01): what a field is, and how to
check one.** The post says only that a field is a set where the four operations stay inside. A
question can ask "is this set a field?", so the reader needs the full list. A set $F$ with $+$ and
$\cdot$ is a field when:

- $(F, +)$ is an abelian group, with identity 0;
- $F$ without 0 is an abelian group under $\cdot$, with identity 1, and $1 \ne 0$;
- multiplication distributes over addition: $a(b + c) = ab + ac$.

| Set, usual $+$ and $\cdot$ | Field? | Why |
| --- | --- | --- |
| $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ | yes | every non-zero number has an inverse in the set |
| $\mathbb{Z}$ | no | 2 has no inverse: $\tfrac12$ is not an integer |
| $\mathbb{N}_0$ | no | 1 has no additive inverse |
| $\{0, 1\}$, remainders after dividing by 2 | yes | $1 + 1 = 0$, $1 \cdot 1 = 1$ |
| $\{0, 1, 2, 3\}$, remainders after dividing by 4 | no | 2 times 0, 1, 2, 3 gives 0, 2, 0, 2, never 1 |

Vector space over a field $F$: the scalars come from $F$, and the same eight rules apply. The field
matters. $\mathbb{R}^n$ is a vector space over $\mathbb{R}$ and over $\mathbb{Q}$, but not over
$\mathbb{C}$ with the usual scaling: $i \cdot (1, 0)$ is not in $\mathbb{R}^2$. $\mathbb{Q}^n$ is not
a vector space over $\mathbb{R}$: $\sqrt2 \cdot (1, 0)$ leaves the set.

**2. `must`, week 4 post 02:** $\det(AB) = \det A \det B$, $\det(A^{-1}) = 1/\det A$, $\det(kA) = k^n
\det A$. Full content in `week-04/working_folder/file-comparison.md`.

**3. `small`, week 4 post 03:** eigenvalues of a triangular matrix, of $A^k$ and of $A^{-1}$. Same file.

**4. `small`, week 8 post 03: when the second derivative is 0.** The post says the test cannot
decide, and gives $x^3$ and $x^4$. It does not give the rule for one variable. At a stationary point
$a$, find the first derivative that is not 0, of order $n$. If $n$ is even, $a$ is a minimum when
$f^{(n)}(a) > 0$ and a maximum when $f^{(n)}(a) < 0$. If $n$ is odd, it is neither. Example: $x^4$ at 0
has $f^{(4)}(0) = 24 > 0$, a minimum; $x^3$ has $f'''(0) = 6$, $n = 3$, neither. With two variables
and $D = 0$, the post's advice to look at values near the point stands.

## Reading and practice sheet

The sheet gives topics in blocks and does not number the lectures. The books are not in the sources,
so the table says whether the topic is taught. The numbered exercises were not checked one by one.

| Topic | Sections | Post | Covered? |
| --- | --- | --- | --- |
| Systems of linear equations | Lay 1.1; Deisenroth 2.1, 2.3 | w1 / 04, 05, 07, 08 | yes |
| Row reduction, echelon forms | Lay 1.2 | w1 / 05, 06 | yes |
| Solution sets | Lay 1.5 | w1 / 08, 10 | yes |
| Matrices | Deisenroth 2.2 | w1 / 05, 11 | yes |
| Inverse of a matrix | Lay 2.2 | w1 / 11; w3 / 07 | yes |
| Vector spaces, subspaces | Lay 4.1; Deisenroth 2.4 | w2 / 01, 02, 03 | yes, except fields (gap 1) |
| Linear independence, bases | Lay 1.7, 4.3; Deisenroth 2.5 | w2 / 04, 05 | yes |
| Dimension | Lay 4.5 | w2 / 05 | yes |
| Rank | Lay 4.6 | w1 / 07; w2 / 05 | partly: `small`, gap 5 |
| Norms | Deisenroth 3.1 | w3 / 01 | yes |
| Inner products | Lay 6.1; Deisenroth 3.2 | w3 / 02 | yes; orthogonal complement: `small`, gap 5 |
| Lengths, distances | Deisenroth 3.3 | w3 / 02, 03 | yes |
| Angles, orthogonality | Deisenroth 3.4 | w3 / 04, 05 | yes |
| Orthogonal sets, orthonormal basis | Lay 6.2; Deisenroth 3.5 | w3 / 05, 06 | yes |
| Gram-Schmidt | Lay, given as 6.5 | w3 / 06 | yes |
| Determinants, trace | Lay 3.1; Deisenroth 4.1 | w4 / 01, 02, 03 | yes, except gap 2 |
| Eigenvalues, eigenvectors | Lay 5.1; Deisenroth 4.2 | w4 / 03, 04 | yes |
| Cholesky | Deisenroth 4.3 | w4 / 06 | yes |
| Eigendecomposition, diagonalization | Lay 5.3; Deisenroth 4.4 | w5 / 01, 02 | yes |
| Diagonalization of symmetric matrices | Lay 7.1 | w4 / 05; w5 / 02 | yes; as a sum: `small`, week 5 comparison |
| SVD | Lay 7.4; Deisenroth 4.5 | w5 / 03, 04 | yes |
| Matrix approximation | Deisenroth 4.6 | w5 / 05 | yes |
| Differentiation | Deisenroth 5.1 | w6 / 01 to 04 | yes |
| Partial derivatives | Deisenroth 5.2; Thomas 14.3 | w6 / 05, 06 | yes |
| Directional derivatives, gradient vectors | Thomas 14.5 | w6 / 05 | gradient yes; directional derivative none: `small`, week 6 comparison |
| Gradients of vector-valued functions | Deisenroth 5.3 | w6 / 07 | yes |
| Gradients of matrices | Deisenroth 5.4 | w7 / 01 | one-number output only: `small`, week 6 comparison |
| Taylor and Maclaurin series | Thomas 10.8 | w6 / 02, 03 | yes |
| Extreme values, saddle points | Thomas 14.7 | w8 / 03, 04 | yes |
| Backpropagation, automatic differentiation | Deisenroth 5.6; Goodfellow 6.5 | w7 / 02, 03, 04 | yes |
| Linearization, one variable | Thomas 3.9 | w6 / 02 | yes |
| Linearization, several variables | Thomas 14.6 | w6 / 05, as the tangent plane | yes; the word is missing |

The rows after these (gradient descent, constrained optimization, principal component analysis,
support vector machines) belong to later lectures. In the row for Thomas 14.7 the exercise list
reads 11326: the spreadsheet turned a list such as "1, 13, 26" into one number.

**5. `small`, week 2 post 05: column space, row space, orthogonal complement.** The post finds a basis
of a span and of the null space, but never uses these names.

- Column space of $A$: the span of its columns. Basis: the pivot columns of the original $A$.
- Row space of $A$: the span of its rows. Basis: the non-zero rows of an echelon form.
- Both have dimension equal to the rank.
- The null space holds exactly the vectors at right angles to every row, so it is the orthogonal
  complement of the row space.

Example: $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 7 \end{bmatrix}$ has echelon form rows $(1, 2, 3)$,
$(0, 0, 1)$. Column space basis $(1, 2)$, $(3, 7)$. Row space basis $(1, 2, 3)$, $(0, 0, 1)$. Null
space basis $(-2, 1, 0)$, which is at right angles to both rows. Rank 2.
