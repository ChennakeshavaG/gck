# Checked: 07-elementary-matrices-and-lu

1. Description and opening: A = LU was stated for any square matrix, or with no condition. Both now say that no row swap is needed.
2. L inverse: "Rows 1 and 2 hold the negated multipliers" was wrong, since -3 is in row 3. Now "Entries (2, 1) and (3, 2)".
3. Diagonal of M: 0.1 and 0.625 were called "the reciprocals from the two scaling steps". They are the numbers those steps multiply by; the reciprocals belong on the diagonal of L. Now worded so.
4. What to remember: "Downward elimination makes every E lower triangular" lacked its condition. Now "without swaps".
5. Caption of `subst`: said "side by side", but the two parts are stacked. Now "one above the other".
6. Caption of `why`: did not say what the grey squares are. Now "Grey squares stand for any number."
7. Code: now says that the names match the panels as well as the algebra.
8. Two pairs of matrices (A and U; L inverse and L) were too wide for a phone. Now one above the other.
9. Figure `eone`: the subscripts of the changed row crossed the edge of its box. Box and rows given more room.
10. Figure `ell`: a label ran outside the drawing. The labels on the right moved left.
11. A stray horizontal line before Symbols removed.

All numbers recomputed with exact fractions in Python, and the code block run in Node: no errors. Compared with the old post: nothing right is lost. No page links to a heading of this post.

Open:
- The figure fixes (9, 10) are in the post only. figures.md still has the old code.
