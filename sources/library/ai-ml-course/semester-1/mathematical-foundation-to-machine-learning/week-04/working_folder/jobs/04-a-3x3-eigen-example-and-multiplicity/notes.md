# Facts for "A 3 by 3 example, and algebraic and geometric multiplicity"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- eigenvalue, eigenvector, eigenspace, the procedure, why eigenvalues add up to the trace and multiply to the determinant: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/
- PCA: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- determinant, minor, cofactor, expansion along a row: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/
- what row operations do to a determinant, $|A| = |A^\top|$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/
- echelon form, pivot, free variable: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/
- rank, $\rho$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/
- subspace, null space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- linear independence: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/
- span, dimension, rank-nullity theorem: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- symmetric matrices, perpendicular eigenspaces, perpendicular vectors inside $E_1$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/

## What problem this solves
- reminder: eigenvector of a square matrix $A$ = non-zero $x$ with $Ax = \lambda x$. $\lambda$, said "lambda": its eigenvalue (link: eigenvalue)
- 2 by 2 done in that earlier post. here 3 by 3: determinant needs more care, and one eigenvalue comes out twice
- repeated eigenvalue: two different counts
  1. how many times it is a root
  2. how many independent eigenvectors it has
- the two counts can differ
- machine learning: principal component analysis, PCA, turns many columns into a few new ones. uses the eigenvectors, with the largest eigenvalues, of a symmetric matrix built from the data (link: PCA)
- matrices here: square, real entries. $(2, 2, 1)$ in a line of text: the column vector with those entries

## The matrix and its characteristic equation

$$
A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}
$$

- $A$ is symmetric, equal to its own transpose. matters later, for the right angle and for the counts
- eigenvalues: the $\lambda$ for which $(A - \lambda I)x = 0$ has a solution other than $x = 0$ = the $\lambda$ with determinant 0
- $I$: 3 by 3 identity. $\lambda I$ changes only the diagonal. vertical bars: determinant

$$
\begin{aligned}
&|A - \lambda I| \\
&= \begin{vmatrix} 5 - \lambda & 4 & 2 \\ 4 & 5 - \lambda & 2 \\ 2 & 2 & 2 - \lambda \end{vmatrix} = 0
\end{aligned}
$$

- expanding at once: possible. gives a cubic, $-\lambda^3 + 12\lambda^2 - 21\lambda + 10$, then a root has to be guessed to factor it
- easier: make zeros in row 1 first

## Making zeros before expanding. Figure `simp`
- two operations, neither changes the determinant
- step 1, $R_1 \to R_1 - R_2$. new row 1:
  - $(5 - \lambda) - 4 = 1 - \lambda$
  - $4 - (5 - \lambda) = \lambda - 1$
  - $2 - 2 = 0$
- $1 - \lambda$ and $\lambda - 1$ add to 0. that suggests step 2
- step 2, $C_2 \to C_2 + C_1$, $C_2$: column 2. new column 2:
  - $(\lambda - 1) + (1 - \lambda) = 0$
  - $(5 - \lambda) + 4 = 9 - \lambda$
  - $2 + 2 = 4$

$$
\begin{vmatrix} 1 - \lambda & 0 & 0 \\ 4 & 9 - \lambda & 2 \\ 2 & 4 & 2 - \lambda \end{vmatrix}
$$

- `simp`: three panels, one determinant each. changed row boxed in the second, changed column boxed in the third. row 1 ends as $1 - \lambda$, 0, 0
- step 1 allowed: adding a multiple of one row to a different row leaves a determinant unchanged (link: row operations)
- question for the reader: rule was shown for rows. why may a column be used? does it change the determinant? -> answer, closed aside labelled Answers.: no change. $|A| = |A^\top|$ for every square matrix. columns of $A$ = rows of $A^\top$. adding column 1 to column 2 of a matrix = adding row 1 to row 2 of its transpose
- all three row rules hold for columns of a square matrix:
  - add a multiple of one column to a different column: determinant unchanged
  - swap two columns: sign changes
  - multiply one column by $k$: determinant times $k$

## Expanding along row 1. Figure `expand`
- two zeros in row 1: best row to expand along (link: expansion). entry 0 makes the whole term 0, whatever its cofactor. those minors need no working
- term left: $1 - \lambda$ times its minor, the 2 by 2 determinant left after striking out row 1 and column 1. sign of the first place: plus
- `expand`: entry $1 - \lambda$ boxed, its minor in a dashed box, terms 2 and 3 shown as 0

$$
\begin{aligned}
&|A - \lambda I| \\
&= (1 - \lambda)\,\big[(9 - \lambda)(2 - \lambda) - 8\big]
\end{aligned}
$$

- the bracket:

$$
\begin{aligned}
&(9 - \lambda)(2 - \lambda) - 8 \\
&= \lambda^2 - 11\lambda + 18 - 8 \\
&= \lambda^2 - 11\lambda + 10 \\
&= (\lambda - 10)(\lambda - 1)
\end{aligned}
$$

- characteristic polynomial of $A$:

$$
\begin{aligned}
&|A - \lambda I| \\
&= (1 - \lambda)(\lambda - 10)(\lambda - 1) \\
&= -(\lambda - 10)(\lambda - 1)^2
\end{aligned}
$$

  - minus sign: $1 - \lambda = -(\lambda - 1)$
- 0 at $\lambda = 10$ and $\lambda = 1$. 1 comes from two factors: a root twice, shown by the square
- eigenvalues, largest first: $\lambda = 10,\ 1,\ 1$
- two checks. true for every square matrix, each eigenvalue counted as often as it repeats, complex ones included (link back for the reason: trace, eigenvalues and eigenvectors)
  - sum = trace, sum of the diagonal: $10 + 1 + 1 = 12$, $5 + 5 + 2 = 12$
  - product = determinant: $10 \times 1 \times 1 = 10$
- determinant of $A$ itself, along row 1:

$$
\begin{aligned}
|A| &= 5(10 - 4) \\
&\quad - 4(8 - 4) \\
&\quad + 2(8 - 10) \\
&= 30 - 16 - 4 = 10
\end{aligned}
$$

## The eigenvector for 10. Figure `ten`
- solve $(A - 10I)x = 0$. $x$ has three entries $x_1, x_2, x_3$
- use the ORIGINAL $A - \lambda I$, never the matrix simplified for the determinant
  - reason: the column operation kept the determinant, but changed which vectors the matrix sends to 0
  - proof by numbers: simplified matrix at $\lambda = 10$ has first row $(-9, 0, 0)$. times $(2, 2, 1)$, the eigenvector found below: $-18$, not 0
- only the diagonal changes: $5 - 10 = -5$, $5 - 10 = -5$, $2 - 10 = -8$

$$
A - 10I = \begin{bmatrix} -5 & 4 & 2 \\ 4 & -5 & 2 \\ 2 & 2 & -8 \end{bmatrix}
$$

- right side all zeros, stays zero under row operations: no need to write it
- row operations, `ten`, five panels, changed rows boxed:
  - 1: $R_1 \to R_1 + 3R_3$, to get a 1 in the top left corner: $-5 + 6 = 1$, $4 + 6 = 10$, $2 - 24 = -22$. row $(1, 10, -22)$. a 1 there makes the rest easier
  - 2: $R_2 \to R_2 - 4R_1$: $(0, -45, 90)$. $R_3 \to R_3 - 2R_1$: $(0, -18, 36)$
  - 3: divide row 2 by $-45$, row 3 by $-18$: both $(0, 1, -2)$
  - 4: $R_3 \to R_3 - R_2$: $(0, 0, 0)$
- question for the reader: would $R_2 + R_1$ do as a first step? -> yes. gives $(-1, -1, 4)$, a change of sign makes it start with 1. any correct order of row operations gives the same solutions
- zero row = a check. eigenvalue makes $A - \lambda I$ singular, so every echelon form of it has at least one zero row. no zero row: the eigenvalue, or the arithmetic, is wrong
- pivots in columns 1 and 2. column 3 has none: $x_3$ free (link: free variable). put $x_3 = k$, any real number
- upwards: row 2 is $x_2 - 2x_3 = 0$, row 1 is $x_1 + 10x_2 - 22x_3 = 0$

$$
\begin{aligned}
x_2 &= 2x_3 = 2k \\
x_1 &= -10x_2 + 22x_3 \\
&= -20k + 22k = 2k
\end{aligned}
$$

$$
x = \begin{bmatrix} 2k \\ 2k \\ k \end{bmatrix} = k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
$$

- $k = 1$: eigenvector $(2, 2, 1)$. every non-zero multiple is one too
- check:

$$
\begin{aligned}
A \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} &= \begin{bmatrix} 10 + 8 + 2 \\ 8 + 10 + 2 \\ 4 + 4 + 2 \end{bmatrix} \\
&= \begin{bmatrix} 20 \\ 20 \\ 10 \end{bmatrix} = 10 \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
\end{aligned}
$$

- question for the reader: $R_1 \to R_1 + 3R_3$ changes the matrix. why do the solutions stay the same? -> answer, closed aside labelled Answers.: $x$ that makes rows 1 and 3 equal to 0 also makes row 1 plus 3 times row 3 equal to 0. step can be undone: subtract 3 times row 3 again. no solution gained, none lost

## The eigenvectors for 1. Figure `one`
- 1 is listed twice but is one value: system solved once. again the original matrix. diagonal: $5 - 1 = 4$, $5 - 1 = 4$, $2 - 1 = 1$

$$
A - I = \begin{bmatrix} 4 & 4 & 2 \\ 4 & 4 & 2 \\ 2 & 2 & 1 \end{bmatrix}
$$

- rows 1 and 2 equal, row 3 half of row 1
- $R_2 \to R_2 - R_1$ and $R_3 \to 2R_3 - R_1$: rows 2 and 3 both become $(0, 0, 0)$
  - $R_3 \to 2R_3 - R_1$ doubles row 3 on the way. would double a determinant. here a system is being solved: multiplying a row by a non-zero number keeps the solutions
- one equation left, $4x_1 + 4x_2 + 2x_3 = 0$. halved: $2x_1 + 2x_2 + x_3 = 0$
- pivot in column 1 only. $x_2$, $x_3$ both free: $x_2 = c_1$, $x_3 = c_2$, any real numbers

$$
x_1 = -c_1 - \tfrac12 c_2
$$

- `one`: start, then steps 1 to 3. step 4 left to the reader: split the solution into a $c_1$ part and a $c_2$ part. ask this before the answer
- answer to step 4, closed aside labelled Answers.:

$$
\begin{aligned}
&\begin{bmatrix} -c_1 - \tfrac12 c_2 \\ c_1 \\ c_2 \end{bmatrix} \\
&= \begin{bmatrix} -c_1 \\ c_1 \\ 0 \end{bmatrix} + \begin{bmatrix} -\tfrac12 c_2 \\ 0 \\ c_2 \end{bmatrix} \\
&= -c_1 \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} - \frac{c_2}{2} \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}
\end{aligned}
$$

  - why take out $-\tfrac{c_2}{2}$: no fraction left in the vector. $-\tfrac{c_2}{2} \times 1 = -\tfrac12 c_2$. $-\tfrac{c_2}{2} \times 0 = 0$. $-\tfrac{c_2}{2} \times (-2) = c_2$
- every solution: a combination of $(1, -1, 0)$ and $(1, 0, -2)$. these two: independent eigenvectors for 1
- check, both come back unchanged, as $\lambda = 1$ needs:

$$
\begin{aligned}
A \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} &= \begin{bmatrix} 5 - 4 \\ 4 - 5 \\ 2 - 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} \\
A \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} &= \begin{bmatrix} 5 - 4 \\ 4 - 4 \\ 2 - 4 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}
\end{aligned}
$$

- neither a multiple of the other: for two non-zero vectors, that is linear independence (link: independence)

## A line and a plane. Figure `spaces`
- eigenspace $E_\lambda$, said "E lambda": all solutions of $(A - \lambda I)x = 0$ = all eigenvectors for $\lambda$, and the zero vector = null space of $A - \lambda I$ (link: null space)
- zero vector: not an eigenvector. needed in the set for a subspace, closed under adding and scaling

$$
E_{10} = \left\{ k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} : k \in \mathbb{R} \right\}
$$

$$
\begin{aligned}
E_1 = \Big\{\, & s \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + t \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} \\
& : s, t \in \mathbb{R} \Big\}
\end{aligned}
$$

- $k$, $s$, $t$: any real numbers, 0 included. $\mathbb{R}$: the real numbers
- eigenvectors in $E_{10}$: $k \neq 0$. in $E_1$: $s$ and $t$ not both 0. one of them may be 0: $s = 0$, $t = 1$ gives $(1, 0, -2)$
- letters $s$, $t$ and not $\lambda$: $\lambda$ already names the eigenvalue
- $E_{10}$: a line through the origin. $E_1$: a plane through the origin, $2x_1 + 2x_2 + x_3 = 0$, the one equation left after row reduction
- `spaces`: left, plane $E_1$ seen edge on, as a line, $E_{10}$ crossing at a right angle. right, tilted: $E_1$ a flat patch holding $(1, -1, 0)$ and $(1, 0, -2)$, $E_{10}$ through it, dashed where behind
- why a right angle: $(2, 2, 1)$ = the coefficients of the plane's equation. $x$ in $E_1$ exactly when its dot product with $(2, 2, 1)$ is 0
- the two eigenvectors for 1 not at a right angle to each other: dot product $1 \times 1 + (-1) \times 0 + 0 \times (-2) = 1$
- eigenspaces of two different eigenvalues perpendicular: true for every real symmetric matrix, as $A$ is. not true for square matrices in general. reason, and how to pick two perpendicular vectors inside $E_1$ (link: symmetric matrices)

## Algebraic and geometric multiplicity. Figure `count`
- **algebraic multiplicity** of an eigenvalue: number of times it is a root of the characteristic polynomial = the power of its factor. in $-(\lambda - 10)(\lambda - 1)^2$: 1 for 10, 2 for 1
- **geometric multiplicity** of an eigenvalue: number of linearly independent eigenvectors it has = dimension of $E_\lambda$. 1 for 10, a line. 2 for 1, a plane
- word independent needed: every non-zero multiple of an eigenvector is another one, so each eigenvalue has infinitely many eigenvectors
- how to count: free unknowns in $(A - \lambda I)x = 0$ = columns without a pivot
- `count`: echelon forms of $A - 10I$ and $A - I$ side by side. pivots boxed, free columns dashed. $3 - 2 = 1$ free, $3 - 1 = 2$ free
- $n \times n$ matrix, $\lambda$ an eigenvalue:

$$
\dim E_\lambda = n - \rho(A - \lambda I)
$$

  - $\dim E_\lambda$, said "dimension of E lambda": the geometric multiplicity. $\rho$, said "rho": rank, number of pivots (link: rank)
  - = rank-nullity theorem applied to $A - \lambda I$ (link: rank-nullity): number of free columns = dimension of the null space
  - $\rho(A - 10I) = 2$: $3 - 2 = 1$. $\rho(A - I) = 1$: $3 - 1 = 2$
- the counts agree here for both eigenvalues. not always
- for every eigenvalue of every square matrix:

$$
1 \le \text{geometric} \le \text{algebraic}
$$

  - at least 1: an eigenvalue always has an eigenvector
  - at most the algebraic one: stated here without a proof
  - consequence: algebraic multiplicity 1 forces geometric multiplicity 1
- in code, for a small matrix with a real eigenvalue. rank = pivots found by elimination, geometric multiplicity = $n$ minus rank:

```js
// The rank of a matrix: reduce it to echelon form and count the pivots.
function rank(m) {
  const a = m.map(row => row.slice());           // work on a copy
  const rows = a.length, cols = a[0].length;
  let r = 0;                                      // the next pivot row
  for (let c = 0; c < cols && r < rows; c++) {
    // find a row at or below r with a non-zero entry in column c
    let p = r;
    while (p < rows && Math.abs(a[p][c]) < 1e-9) p++;
    if (p === rows) continue;                     // no pivot: c is a free column
    [a[r], a[p]] = [a[p], a[r]];                  // swap it up
    for (let i = r + 1; i < rows; i++) {          // clear the entries below
      const f = a[i][c] / a[r][c];
      for (let j = c; j < cols; j++) a[i][j] -= f * a[r][j];
    }
    r++;
  }
  return r;
}

// Geometric multiplicity: n minus the rank of A - lambda I.
function geometricMultiplicity(A, lambda) {
  const n = A.length;
  const shifted = A.map((row, i) => row.map((v, j) => (i === j ? v - lambda : v)));
  return n - rank(shifted);
}

const A = [[5, 4, 2], [4, 5, 2], [2, 2, 2]];
geometricMultiplicity(A, 10); // 1
geometricMultiplicity(A, 1);  // 2
geometricMultiplicity([[0, 1], [0, 0]], 0); // 1, though 0 is a double root
```

  - `1e-9`: computer arithmetic rounds, so a tiny number counts as 0

## The procedure, a numbered list of five steps
Works for any square matrix.
1. form $A - \lambda I$: subtract $\lambda$ from each diagonal entry
2. set $|A - \lambda I| = 0$. adding a multiple of one row or column to another can make zeros first. expand along the row or column with the most zeros
3. solve for $\lambda$, list the roots, repeats included, largest first (when they are real). check: sum = trace, product = determinant
4. for each different $\lambda$: solve $(A - \lambda I)x = 0$ by row reduction, with the original $A - \lambda I$. split the solution into one vector per free unknown: these are independent eigenvectors
5. they span $E_\lambda$. dimension $n - \rho(A - \lambda I)$ = geometric multiplicity, never more than the algebraic multiplicity from step 3

## When eigenvectors run short. Figure `shear`
- question: does every $n \times n$ matrix have $n$ independent eigenvectors? no
- it always has $n$ eigenvalues, counted with repeats, complex ones included
- smallest example, $N$:

$$
\begin{aligned}
N &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \\
N - \lambda I &= \begin{bmatrix} -\lambda & 1 \\ 0 & -\lambda \end{bmatrix} \\
|N - \lambda I| &= (-\lambda)^2 - 1 \times 0 \\
&= \lambda^2
\end{aligned}
$$

- $\lambda^2 = 0$: $\lambda = 0, 0$. algebraic multiplicity 2
- $\lambda = 0$: system $Nx = 0$. row 1: $0 \cdot x_1 + 1 \cdot x_2 = 0$, so $x_2 = 0$. row 2 says nothing
- pivot: the 1 in column 2. column 1 has no pivot: $x_1$ free, $x_1 = k$
- all solutions $k(1, 0)$. one independent eigenvector, geometric multiplicity 1. agrees with $2 - \rho(N - 0I) = 2 - 1 = 1$
- **defective** matrix: square matrix with an eigenvalue whose geometric multiplicity is less than its algebraic multiplicity = $n \times n$ matrix without $n$ independent eigenvectors (complex eigenvalues and eigenvectors allowed in the count). $N$ defective, $A$ not
- $|N| = 0$, but a zero determinant is not the cause. two matrices show it:
  - $S$, determinant 1, still defective. $|S - \lambda I| = (1 - \lambda)^2$: eigenvalue 1, algebraic multiplicity 2. $S - I = N$: same single line of eigenvectors, $k(1, 0)$, geometric multiplicity 1

$$
S = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}
$$

  - 2 by 2 zero matrix, determinant 0, not defective. eigenvalue 0 twice, every non-zero vector an eigenvector, two independent ones: 2 and 2
- `shear`: the unit square under $N$ and under $S$. $N$ flattens it onto the $x_1$ axis: vectors on the $x_1$ axis go to 0 (eigenvalue 0), all others land on that axis. $S$ slants it: points slide parallel to the $x_1$ axis, points on the axis stay (eigenvalue 1). in both, the $x_1$ axis is the only line through the origin mapped into itself, so the only line of eigenvectors
- table, alg. = algebraic multiplicity, geo. = geometric multiplicity:

| matrix | det | $\lambda$ | alg. | geo. |
| --- | --- | --- | --- | --- |
| $A$ | 10 | 10 | 1 | 1 |
| $A$ | 10 | 1 | 2 | 2 |
| $N$ | 0 | 0 | 2 | 1 |
| $S$ | 1 | 1 | 2 | 1 |
| zero | 0 | 0 | 2 | 2 |

- det column: no pattern. counts agree and differ with det 0, agree and differ with det not 0
- two conditions, each enough for the counts to agree for every eigenvalue:
  1. real symmetric matrix, such as $A$ (link: symmetric matrices)
  2. $n$ different eigenvalues: each algebraic multiplicity is 1, so each geometric one, between 1 and 1, is 1
- neither is necessary: the counts can agree without them

## Symbols
Two columns: symbol, then how to say it and what it means.

| symbol | how to say it, and what it means |
| --- | --- |
| $\lambda$ | "lambda": an eigenvalue |
| $E_\lambda$ | "E lambda": the eigenspace of $\lambda$, every $x$ with $(A - \lambda I)x = 0$ |
| $C_2$ | "C two": column 2, in a column operation |
| $\rho(M)$ | "rho of M": the rank of $M$, its number of pivots |
| $\dim E_\lambda$ | "dimension of E lambda": the geometric multiplicity of $\lambda$ |
| $k$, $s$, $t$ | any real numbers, in a solution or an eigenspace |
| $c_1$, $c_2$ | "c one", "c two": the values given to the free unknowns |

## To remember
- determinant of a square matrix: columns follow the row rules, because $|A| = |A^\top|$. eigenvectors: from the original $A - \lambda I$, never from a matrix changed by column operations
- correct eigenvalue: every echelon form of $A - \lambda I$ has at least one zero row
- this $A$: $\lambda = 10, 1, 1$. $E_{10}$ the line through $(2, 2, 1)$. $E_1$ the plane $2x_1 + 2x_2 + x_3 = 0$, spanned by $(1, -1, 0)$ and $(1, 0, -2)$
- eigenspace holds the zero vector. its non-zero members are the eigenvectors
- algebraic multiplicity: counts a root. geometric: counts independent eigenvectors, $n - \rho(A - \lambda I)$. always $1 \le$ geometric $\le$ algebraic
- the two can differ, as for $N$ and $S$: a defective matrix. the determinant does not decide it

## Test yourself
1. eigenvalue 2 of $B$ and of $C$: algebraic and geometric multiplicity? which matrix is defective?

$$
B = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix},
\quad
C = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}
$$

   -> both $(2 - \lambda)^2$: algebraic 2. $B - 2I$ zero matrix, rank 0, geometric $2 - 0 = 2$. $C - 2I$ has rows $(0, 1)$, $(0, 0)$, rank 1, geometric $2 - 1 = 1$. $C$ defective
2. $4 \times 4$ matrix $M$ has eigenvalue 3, $M - 3I$ has rank 2. geometric multiplicity of 3? what can be said about its algebraic multiplicity? -> $4 - 2 = 2$. algebraic at least 2, at most 4
3. find the error. for the eigenvectors of $A$ for $\lambda = 1$, someone puts $\lambda = 1$ into the matrix simplified for the determinant, rows $(1 - \lambda, 0, 0)$, $(4, 9 - \lambda, 2)$, $(2, 4, 2 - \lambda)$, and finds the solution $(2, -1, 0)$. is it an eigenvector of $A$? what went wrong? -> no. $A(2, -1, 0) = (10 - 4,\ 8 - 5,\ 4 - 2) = (6, 3, 2)$, not a multiple of $(2, -1, 0)$. $C_2 \to C_2 + C_1$ kept the determinant and changed the solutions. use the original $A - I$
4. is $(1, 1, -4)$ an eigenvector of $A$? for which eigenvalue? write it with the two eigenvectors for 1 -> yes, $\lambda = 1$. $A(1, 1, -4) = (5 + 4 - 8,\ 4 + 5 - 8,\ 2 + 2 - 8) = (1, 1, -4)$. in the plane: $2 + 2 - 4 = 0$. $= -(1, -1, 0) + 2(1, 0, -2)$
5. sketch $E_{10}$ and $E_1$ from memory, with the three eigenvectors, and mark the right angle -> plane through the origin holding $(1, -1, 0)$ and $(1, 0, -2)$, these two not at a right angle to each other. line through the origin along $(2, 2, 1)$, meeting the plane at a right angle
6. build a $3 \times 3$ matrix whose only eigenvalue is 2, algebraic multiplicity 3, geometric multiplicity 1 -> one example, others possible:

$$
T = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{bmatrix}
$$

   characteristic polynomial $(2 - \lambda)^3$, since a triangular determinant is the product of its diagonal. $T - 2I$ has rows $(0, 1, 0)$, $(0, 0, 1)$, $(0, 0, 0)$, rank 2, geometric $3 - 2 = 1$
