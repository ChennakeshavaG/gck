# Checked: 02-the-eigendecomposition

Corrections:

1. "A^2 has the same eigenvectors as A" can fail in general (A^2 may have more, for example with eigenvalues 1 and -1). Now: every eigenvector of A is also one of A^2, with its eigenvalue squared.
2. "A flip or a rotation preserves lengths and angles, but only because P is orthogonal" had the reason on the wrong thing. Now: P is a flip or a rotation only because it is orthogonal.
3. Table, symmetric row: P^{-1} = P^T had no condition. The line above the table now says it is for a P with orthonormal columns.
4. "All matrices in this post are real" was missing. Added.
5. The question "is P given in a problem, or found?" was missing. Added after the three steps.
6. (1, 0) under A^k heads for 45 degrees below the axis, "the line through (-1, 1)". Now names (1, -1) first and says it is the same line.
7. Caption of the three moves figure: now says which arrow is p1, which is p2, and what the slanted line is.
8. Caption of the last figure: now says each ellipse is shrunk to the same long axis, what the arrow is and what the numbers are.
9. A stray space in (-1)(- 1).

Layout, for 375 and 320 wide: table headers and cells shortened; the A^2 calculation split into two lines and a result.

Numbers: all matrices, inverses, products, powers, angles, ratios and answers recomputed in Python; all correct as drafted.

Title: the superscript in P⁻¹ shows properly in the heading font.

Open: at 320 wide the colon after "eigendecomposition" in the title drops to the next line. Title left as it is.
