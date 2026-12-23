# Checked: Symmetric matrices and the spectral theorem

Every number, matrix, eigenvector and answer recomputed with Python: all correct in the draft.

## Corrected
- `ai` line: removed, the subject's page carries it.
- Description: said symmetric matrices "always" have perpendicular eigenvectors, and promised machine learning content the post does not have. Now: real symmetric, "can be given" perpendicular eigenvectors, and what the post covers.
- Subspace: said the eigenspace is a subspace because it includes zero. Now: it is one like every null space, and would not be without the zero vector.
- Repeated eigenvalue: first sentence read as true for any matrix. Now says "of a real symmetric matrix", and that it follows from the theorem.
- $A = Q\Lambda Q^\top$: read as if only some real symmetric matrices qualify. Now: every one, with orthonormal eigenvectors as the columns of $Q$.
- $\det M = \det M^\top$: "proved earlier" was too strong (post 02 proves only the 2 by 2 case in full). Now "a property from an earlier post".
- Answer 2: "$x^\top x$ is useless for complex vectors" now says it cannot serve as a squared length.
- Answer 4: one zero value was given as the reason for positive semidefinite. Now it only rules out positive definite, and $(2x_1 + x_2)^2 \ge 0$ gives semidefinite.
- Question on $(1, 0)$ and $A^\top$: the eigenvectors of $A^\top$ were listed before the question. Moved after it.
- Three formulas in sentences made the page scroll sideways at 375 and 320: two split over lines, the one in answer 2 shortened.
- Figure `gs`: two divider lines ran through the $v_1$ labels. Moved down 6 units (the old post had the same fault).

## Added from the notes
- What can go wrong for a general matrix (complex eigenvalues, any angle, too few eigenvectors).
- Real entries until complex ones are brought in; $(1, 0)$ in a line means a column vector.
- Only a square matrix has a determinant.
- What $N(\cdot)$ means, and what $a_k$, $b_k$ are in $|x_k|^2$.
- Caption of `pd`: why half the circle is enough.
- $[2]$ as the 1 by 1 matrix that is Hermitian.

## Open
- `look.cjs` still reports two labels in `pd` and a line in `complex` at the edge of the drawing. Both show whole in the pictures. Unchanged from the old post.
