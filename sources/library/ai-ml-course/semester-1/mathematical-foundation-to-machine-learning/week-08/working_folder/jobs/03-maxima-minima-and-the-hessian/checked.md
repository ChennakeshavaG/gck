# Checked: 03-maxima-minima-and-the-hessian

Every number was recomputed; none was wrong. The rules for three variables were tried on every
symmetric 3 by 3 matrix with whole-number entries from -2 to 2 (15,625 of them): no counterexample.

## notes.md, before the writer ran

- x^2 - y^2 + z^4, minors 2, -4, 0, was said to give no decision. Wrong: A_2 < 0 is enough for a saddle. Now said, with x^4 + y^2 - z^2 (minors 0, 0, 0) as the case where the minors say nothing and the eigenvalues show a saddle.
- Added: det H not 0 with a zero earlier minor is a saddle, with xy + z^2 as the example.
- det H = 0: now says when it is still a saddle, in the rules, the training section and "To remember". Question 4 (iii) now has its reason.

## The draft

1. Local minimum was defined only for stationary points, which made the reason for zero slopes circular. Now "A point (a, b) is".
2. D > 0: "Q > 0 everywhere" (and "Q < 0") now "for every step".
3. D < 0, first direction: h not 0 was missing.
4. "The function is a minimum" now "has a minimum at the origin".
5. Any number of variables: continuous "near it" was missing.
6. Why the maximum pattern alternates: said a maximum of f makes all minors of the Hessian of -f positive, which fails for -x^4 - y^4. Now it is the minimum test run on -f.
7. det H = 0, eigenvalues: "the test is not decided" now "the point"; the case of three or more variables without both signs was missing and is added.
8. Answer 4 (iii): "leaving room for" a zero eigenvalue now says why it must be zero.
9. Answer 7: each ring "at a higher value" now "higher as they get further out".
10. Captions of `surfaces`, `neighbours` and `mixed`: what solid, dashed, thick and shaded mean was missing.
11. Worked example: the pointer to the longer examples in the next post was missing.
12. Symbols: Q described in words (twice the second-order change in f).
13. Layout: the pair of functions is on two lines, the symbols table is narrower, and question 4 has separators. Nothing scrolls sideways at 375 or 320.

Left open: nothing.
