# Files compared with the posts: MFML week 5

Compared with posts 01 to 05 as they stood on 2026-12-23. Numbers were recomputed with a script.
A typed copy of all four files is in `notes.md`.

## Files read

- `notes.pdf`, 15 pages: 1 to 7 written (diagonal matrices, eigendecomposition, SVD of a 2 by 3
  matrix), 8 to 15 blank.
- `matrix-approximation.pdf`, 2 pages: the same matrix as a sum of rank 1 parts; rank-$k$.
- `matrix-approximation-figures.pdf`, 1 page: a textbook photo at ranks 1 to 5.
- `spectral-norm.pdf`, 1 page: definition, theorem, example $\begin{bmatrix} 1 & 2 \\ 3 & 4
  \end{bmatrix}$.

## Missing

No `must` in this week's posts. Every definition, method and example in the four files is
taught, with the same numbers. The determinant of a product, used on page 3, belongs in week 4
post 02 (see that week's comparison).

1. `small`, post 05. **Two ways to name the parts.** The handwritten pages write $A_i = \sigma_i
   u_i v_i^\top$, so $A = A_1 + \dots + A_r$. The textbook figure writes $A_i = u_i v_i^\top$, so
   $A = \sigma_1 A_1 + \dots + \sigma_r A_r$. The sums are the same. One sentence helps a reader
   who meets both.

2. `small`, post 02 or post 05. **A symmetric matrix as a sum** (reading sheet, Lay 7.1; not in
   these files). For orthonormal eigenvectors $q_i$: $A = \lambda_1 q_1 q_1^\top + \dots +
   \lambda_n q_n q_n^\top$, called the spectral decomposition. For post 02's matrix:
   $3.5 \cdot \tfrac12\begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix} + 1.5 \cdot
   \tfrac12\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2.5 & -1 \\ -1 & 2.5
   \end{bmatrix}$.

## Differs

- `notes.pdf` page 3, last step: the first factor is $\tfrac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1
  & 1 \end{bmatrix}$, which is not $P$. That product is $\begin{bmatrix} -2.5 & 1 \\ -1 & 2.5
  \end{bmatrix}$. Post 02 uses $P$ and gets $A$. The post is right.
- `spectral-norm.pdf`: $\lambda_1 = 29.73214$ and $\sigma_1 = 5.4527$. Right values: $\lambda_1 =
  29.86607$, $\sigma_1 = 5.46499$. Post 05 has 29.866 and 5.465. The post is right.
- Page 5: $\Sigma_{ii} = \sigma_i > 0$. Post 03 allows 0. The post is right.
- Page 5: $u_i = \tfrac{1}{\sigma_i}Av_i$ for $i = 1, \dots, m$. Post 03 limits it to
  $\sigma_i > 0$. The post is right. Page 6 uses it correctly, for $i = 1, 2$.
- Page 4: "singular matrix of $AA^T$". Post 03 says matrix of left singular vectors, and explains
  that "singular matrix" means something else. The post is right.
- Page 1: the inverse of $D$ is given with no condition. Post 01 adds that no diagonal entry may
  be 0. The post is right.

No wrong number or false statement was found in posts 01 to 05. One link is wrong: post 02, "What
it buys: the determinant", sends the reader to week 4 post 02 for the determinant of a product,
which is not there.

## Settled questions

- `index.md` says the notebook pages are not in the sources. They are now, with the matrix
  approximation and spectral norm files. Only the lecture 5 slides are missing.
- The two board errors the index describes, the first factor and 5.4527, are confirmed in the files.
- `index.md` says the root of the third eigenvalue "was labelled $\sigma_2$ on the board". The
  shared page 6 has $\sigma_3 = \sqrt0$, crossed out. The sentence can go.

## Still open

- The $AA^\top$ route in post 04. Page 5 says to find $V$ from $A^TA$ first and then $U$. That
  supports the main method. It says nothing about the other route or its marks. Suggested: keep
  the aside, and say in it that the exam wants the $A^TA$ route, which `index.md` already
  records.
- The three interactive demos: a design choice the files do not touch.

## Extra practice

- None. The files hold no problem that the posts lack.
