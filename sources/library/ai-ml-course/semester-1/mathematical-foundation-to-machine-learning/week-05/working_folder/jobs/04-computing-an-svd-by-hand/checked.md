# Checked: 04-computing-an-svd-by-hand

The writing script finished on the first run.

Corrections:

1. Other route, V from U: the two formulas read "divided by root 6 root 5 = root 30 -> v1", which is not an equation. Now v1 = (5, -2, 1)/(root 6 root 5) = (5, -2, 1)/root 30, and v2 likewise. Added "for sigma_i > 0 only".
2. What to remember: gave only u_i = A v_i / sigma_i, even when starting from A A^T, and for "any" matrix. Now also v_i = A^T u_i / sigma_i, for positive sigma_i, with missing columns filled in.
3. Ellipse: said it is filled, and not an outline, because A has rank 2. Now: rank 2 gives a filled ellipse, rank 1 would give a line segment.
4. Caption of the block figure: said "both are zero or multiplied by zero"; v3 is not zero. Now: every entry of v3 is multiplied by zero.
5. Determinant check was circular (a zero eigenvalue used to show the determinant is 0). Now: expanding along row 3 gives -1 + 1 = 0.
6. Length of U's columns: "squared length 5, divided by root 5: length 1". Now: length root 5, divided by root 5, is 1.
7. "sigma_3 = 0", though Sigma has only two diagonal places. Now: the square root of lambda_3 is 0.
8. Answer 5: "Gram-Schmidt if more than one"; a 2 by 50 matrix always has at least 48. The condition is gone.
9. Added from the notes: no eigendecomposition for A; how to say the symbols; what the arrows in the plane figure are.
10. Layout: six displayed formulas split over more lines, two inline ones broken up. They were wider than the screen at 320 or 375.

Numbers: the matrices, eigenvalues, products and answers recomputed with sympy; all correct as drafted.

Open: nothing.
