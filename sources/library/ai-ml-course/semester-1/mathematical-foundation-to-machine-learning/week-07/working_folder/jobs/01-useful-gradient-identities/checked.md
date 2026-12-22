# Checked: 01-useful-gradient-identities

Corrections:

1. Description said all five are "worked out from components"; identity 5 uses the chain rule. Now "worked out step by step".
2. "The method is the same every time" was too strong. Now "The basic method is the same", and the later identities also reuse the earlier ones.
3. Table, last row said "see Identity 5" twice. Now r^T W r and -2 r^T W A, with r = x - As stated just below. Headings are now Formula / By / Gradient, so the table fits at 320.
4. Shapes: added that the gradient by a matrix is new in this post (missing from the notes' facts).
5. Caption of `shapes` said each gradient has "the shape of the variable"; a column's gradient is a row. Now a row for a vector, the shape of X for the matrix. It also says five expressions, the first two sharing a line.
6. Column-layout warning: "and so on" replaced by the missing third case, -2 A^T W (x - As).
7. Identity 1: the row a^T was in round brackets, which the post uses for columns. Now square brackets.
8. Identity 4: "is a single number, so B must be square" had the reason wrong. Now B must be square because x appears on both sides.
9. Gradient descent "to reach that minimum" promised too much. Now "to move towards that minimum".
10. Normal equations: added that the solution is the s with the smallest weighted error.
11. Two inline formulas scrolled the page sideways at 375 and 320 (the B + B^T number check, question 6). Now display formulas over several lines.

All numbers recomputed and correct. Tests: 28 pass. No sideways scroll at 375 or 320.

Open: nothing.
