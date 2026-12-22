# Checked: 05-low-rank-approximation-and-the-spectral-norm

The writing script finished on the first run.

Corrections:

1. Figure `photo`: its style said `photomedia (prefers-color-scheme: dark)`, so on a phone set to dark, with no theme chosen on the site, the picture showed as a negative. Now `@media`. Fixed in the post only; `figures.md` still has it.
2. Figures `nsteps` and `stretch` called the matrix A; the post calls it B. Now B, also in the text for screen readers. `figures.md` still has A.
3. Symbols table: the norm bars came out single, because a table reads `\|` as `|`. Now `\lVert ... \rVert`.
4. Entry of a layer left out sigma_i, and used k for a column number. Now sigma_i times the p-th entry times the q-th entry.
5. v_3 "has singular value zero": Sigma has only two. Now: it meets the all-zero third column of Sigma.
6. "The first terms removed are the smallest, and the copy stays close": the first removed is the largest one left out, and close is not guaranteed. Now: the ones left out are the smallest, and closeness depends on their size.
7. Positive singular values and rank at least 1 are now stated.
8. Eckart-Young: "every rank-k matrix" is now "every matrix of rank at most k". The formula for the error now has 1 <= k < r. "No closer" kept.
9. "Some vectors get stretched, some get shrunk" is not true of every matrix. Now "may".
10. Ellipse picture: now said for a 2 by 2 matrix.
11. Table of directions "confirms" the norm: now "fits".
12. Symmetric matrices were "the exception"; they are not the only ones. Now one case where the two agree up to sign.
13. "You cannot write down" the characteristic equation: now "solving it is not practical".
14. Power iteration: "a factor of 200" is now "more than 200, compared with the v_1 component" (the ratio is 223).
15. Rank 2 boat: "nothing you would call a boat" did not fit the figure. Now: the dark shapes are there, their edges are lost.
16. Boat errors used ||A|| for the boat; A is the 2 by 3 matrix. Now "the picture's own spectral norm".
17. Rounded roots had = signs, now approximately equal. Bytes: 400,200 is exact, "about" removed.
18. Answer 2: transpose missing on the row. Answer 5: "uses A^T A, not A" is now "the eigenvalues of".
19. Summary: the error is now said to be in the spectral norm, for k < r.
20. "Layer" in the gradient sentence is now "network layer".
21. Added from the notes: rank 2 row in the storage table; where the picture comes from, 16 shades, values cut to 0 and 255; how to say the symbols; P to U, D to Sigma, P^-1 to V^T.
22. Layout: the table of directions and the SVD table were wider than the screen. Directions are now whole numbers, with the stretch defined as ||Bx|| / ||x||.

Numbers recomputed with numpy; all correct as drafted. The boat's exact pixels are not in the job folder: the 16-shade version gives close singular values (3521, 658, 392) and the same average error at rank 5, about 6.

Open: nothing.
