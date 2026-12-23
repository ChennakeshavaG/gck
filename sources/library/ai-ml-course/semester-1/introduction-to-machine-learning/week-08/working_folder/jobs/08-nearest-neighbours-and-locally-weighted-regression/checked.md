# Checked: nearest neighbours and locally weighted regression

Before the draft, `notes.md` got: the worked question on mixed columns with Gower distance; one sentence that dividing by n moves no lowest point and only changes the size of the learning rate; scikit-learn's own warning about equally far rows (read in the documentation of version 1.9.1); "made-up numbers" for the bumps.

Corrections to the draft:

1. Scaling: "a column whose numbers happen to be large" dominates. It is the spread that counts: now "spread over a wide range".
2. Odd k rules out a tied vote only with two classes: added "and every vote counts the same".
3. scikit-learn's vote tie "alphabetical": now "comes first in sorted order".
4. k = n: added that the eight points are 4 to 4, so even that fails here.
5. Weighted vote: 1/1.41 squared was set equal to 0.5; now written with the square root of 2. In the k = 8 sum, 1/2.24 squared is now 1/5. The same in answer 1.
6. "Standard normal equations" (reads like the standard normal distribution): now "the usual normal equations".
7. Two tables had two columns and a three-column rule, so they did not become tables: mended.
8. Wide bandwidth "recovering" the single line: now "gives almost" it (414.13 against 414.12).
9. Java: said that `k` is a kernel weight there, not the number of neighbours, and what the five sums are.
10. The fraction for theta 0 was split in two: now a named numerator N over 2.184.
11. Answer 3 said 1/100 squared = 4: now both weights are multiplied by 200 squared first.
12. Two long formulas in the closed notes made the page scroll sideways: now on lines of their own. The plain mean of the four prices is shortened.
13. Figure `bumps`: empty margins cut from the viewBox, so its labels are large enough inside the closed note at 320.
14. Empty line added after the Answers label.

Every number was recomputed. The Java was run: 432.37, 427.25, 420.33, 414.13 for tau 100, 200, 400, 10,000.

Open:

- Week-02/05 and week-03/06 do not name nearest neighbours as a later topic, so no link was added. Places that could link here: week-02/05 "The value of k is chosen by a person"; week-02 page, "k-nearest neighbours is in the mid-sem syllabus".
- `terms.md` has no rows yet for this post: distance-weighted vote, k-nearest neighbours regression, Gower distance, locally weighted regression, kernel (weighting), bandwidth, radial basis function.
