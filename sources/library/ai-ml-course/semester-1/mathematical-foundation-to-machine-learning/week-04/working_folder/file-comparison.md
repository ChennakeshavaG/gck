# Files compared with the posts: MFML week 4

Compared with posts 01 to 06 as they stood on 2026-12-23. Numbers were recomputed with a script.

## Files read

- `notes-revised.pdf`, 15 pages. Pages 1 to 12 are the notebook already typed in `notes.md`.
  Pages 13 to 15 were blank there and are now written:
  - 13: eigenvectors of different eigenvalues of a symmetric matrix are orthogonal, with proof.
  - 14: trace and determinant from the eigenvalues; Cholesky, example $\begin{bmatrix} 2 & 3 \\
    3 & 5 \end{bmatrix}$ begins.
  - 15: its $L$, and a 3 by 3 practice problem.
- `notes.pdf`, 15 pages: the older copy, through `notes.md`.

## Missing

1. `must`, post 02. **The determinant of a product.** Pages 13 to 15 do not use it, but week 5
   notes page 3 does, and "basic properties of determinant" is on the expectations list. Week 5
   post 02 links to post 02 for this rule, and post 02 does not have it. It is only in an answer
   at the end of post 01. Post 02 needs a short section, for square $A$ and $B$ of one size:
   - $\det(AB) = \det A \det B$. Example: $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$,
     $\det A = -2$; $B = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, $\det B = 3$;
     $AB = \begin{bmatrix} 4 & 5 \\ 10 & 11 \end{bmatrix}$, determinant $44 - 50 = -6$.
   - $\det(A^{-1}) = 1/\det A$, from $\det A \det A^{-1} = \det I = 1$. Here $-\tfrac12$.
   - $\det(kA) = k^n \det A$. It is now only in answer 4 of post 02.
   - Warning: $\det(A + B)$ is not $\det A + \det B$. Here $A + B = \begin{bmatrix} 3 & 3 \\ 4 & 6
     \end{bmatrix}$ has determinant 6, while $-2 + 3 = 1$.

2. `small`, post 03. Two eigenvalue facts, for the expectation "basic properties of eigenvalues":
   - The eigenvalues of a triangular matrix are its diagonal entries. Now only in answers (post
     04, answer 6, and week 5 post 01, answer 5).
   - If $Ax = \lambda x$, then $A^k x = \lambda^k x$, and $A^{-1}x = \tfrac{1}{\lambda}x$ when
     $A$ has an inverse. Week 5 post 02 shows both, through
     $PD^kP^{-1}$ and $PD^{-1}P^{-1}$, but week 4 does not.

Everything else on pages 1 to 15 is taught. The proof on page 13 is in post 05, "Perpendicular
eigenvectors, proved with the same tool", and so is its closing line about a basis of
$\mathbb{R}^n$. Both came with the rewrite of
post 05, not yet committed when this was checked. Trace and determinant from the eigenvalues: post 03.
Cholesky, both conditions, $L$ and the practice problem: post 06.

## Differs

- Page 13, last line: "eigenvectors of a symmetric matrix are real". It should say eigenvalues.
  Post 05 is right.
- Page 14: a sum of two squares "$\ge 0$", so $A$ is positive definite. That needs $> 0$ for
  every $x \ne 0$. Post 06 shows it: both squares are 0 only when $a = b = 0$. The post is right.
- Page 9: $E_{10}$ written with $k \ne 0$. Page 10: $E_1$ with both coefficients non-zero. An
  eigenspace contains 0, and one coefficient of an eigenvector in $E_1$ may be 0. Post 04 is right.
- Page 11: $\|x\|^2$ written with a square root. Post 05 is right.

No wrong number or false statement was found in posts 01 to 06. The one fault is the link in item 1.

## Settled questions

- None. The index has one open question, the missing lecture 4 deck. It is still missing.

## Still open

- The deck. The posts do not depend on it.
- Small fix in `index.md`, "Added beyond the class": "(page 01)" is printed twice.

## Extra practice

- Page 15, Cholesky of $\begin{bmatrix} 25 & 15 & 5 \\ 15 & 13 & 11 \\ 5 & 11 & 21 \end{bmatrix}$:
  already in post 06, with the right answer, rows $(5, 0, 0)$, $(3, 2, 0)$, $(1, 4, 2)$.
