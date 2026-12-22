# Checked: 03-the-singular-value-decomposition

The writing script said LOOK for one malformed link (correction 1). The draft was complete, so it was not run again.

Corrections:

1. The "positive semi-definite" link had a broken path through another subject. Now goes to MFML week 3, inner products.
2. "from Section B" pointed at a section of the notes, which the post does not have. Now names the heading "The eigenvalues are never negative".
3. The next post was said to need the filling-up step for V. V never needs it: all its columns come from A^T A. Now: the eigenvector for the zero eigenvalue is the last column of V and gives no column of U.
4. Description, and the case m not equal to n: "rotations" left out flips. Both now allow a flip.
5. "V^T does not undo U" fails for a symmetric positive semi-definite A, where U = V can be chosen. Now "in general".
6. Symmetric matrices: the absolute value rule "does not hold" for a general square matrix. Now "need not hold".
7. Freedom in U and V: "columns past r (where sigma_i = 0)" does not fit columns with no sigma_i. Now: they meet only zeros of Sigma.
8. The letter sigma: PCA was said to make the letter "a natural one". Now: only a way to remember the letter, as in the notes.
9. Caption of the three moves: a circle cannot be turned "axis-aligned". Now: v1 and v2 turn onto the axes.
10. Added from the notes: V itself in the worked example; why step 5 is skipped there; what a covariance matrix is; how to say the symbols, in the table.
11. Captions: what the blue outlines mean (first figure); the empty squares in Sigma are zeros too (second figure).

Numbers: every matrix, eigenvalue, product, angle and answer recomputed in Python; all correct as drafted.

Open: the topic map proposes an "edit A, see circle and ellipse" demo. It is not in the notes or the draft, and was not built.
