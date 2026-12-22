# Checked: 04-finding-extreme-values-worked

Every number was recomputed with Python; none was wrong. The statement of the test agrees with
03-maxima-minima-and-the-hessian, including A_2 = 0 (not decided).

1. Maximum pattern: said it is not "both diagonal entries negative", which contradicts the fast method below it (with f_xy = 0 that is a maximum). Now: not "A_1 and A_2 both negative".
2. Opening: claimed to show "every place" a mistake "would cost you a point or a saddle". Now "where mistakes are easy to make".
3. Step 1: "no other point can be an extreme" now limited to points inside where both slopes exist.
4. Step 4: A_2 is the D of the previous post; that was missing. A_2 = 0 now says another method is needed, such as looking at values, as post 03 does.
5. Conditions: "no boundary" is assumed by the procedure, not by the test.
6. Mixed partials: equal "as it must" now has its condition, continuous second derivatives.
7. Quick saddle case: "at a point" now "at a stationary point".
8. Two level lines crossing as the shape of a saddle: now for a saddle with A_2 < 0. Others can look different.
9. Example 1 against 2: "y depended on x, so there was only one pair" was not the reason. Now each x came with its own y.
10. "For large x" now "far from 0 on either side", since x = -10 is used.
11. To remember: A_2 = 0 added; free pairing needs one equation in x only and the other in y only; the diagonal rule now excepts a 0.
12. Answer 1: why positive definite gives a global minimum was missing; added with a link.
13. Captions: `procedure` (shaded boxes, when A_1 is needed), `crossing` (thin lines are higher, exactly four times), `landscape` (each thick line crosses itself; it read as if the two crossed each other), `slice` (the second dot, and the saddle is a top in this slice only).
14. Layout: f(-1, -2) and the function in question 1 are split over two lines, so nothing scrolls sideways at 320.

Left open: nothing.
