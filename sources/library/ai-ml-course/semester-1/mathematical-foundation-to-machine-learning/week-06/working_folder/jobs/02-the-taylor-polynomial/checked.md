# Checked: 02-the-taylor-polynomial

Corrections:

1. Why the factorial: only the lower derivatives of (x - x0)^k were said to be zero at x0. Now all the others, lower and higher; the matching needs both.
2. What to remember: "gets better with higher n" is not true for every function. Now: the error shrinks faster than (x - x0)^n as x approaches x0, which says nothing about far away.
3. "Each additional order buys accuracy": not true in general (a zero term adds nothing). Now "In this example", up to order 4.
4. Error of T_3: "a number larger than 1 grows" missed negative numbers. Now "in absolute value", and "the fourth power" instead of "a power".
5. Choice of centre: "changes" the polynomial. Now "can change", since for n at least d it is the same polynomial for every centre.
6. Gradient descent: the step "always looks like an improvement". Now "unless the slope is already zero". A learning rate that is too large "can make" it overshoot.
7. Low-rank comparison: "captures most of the information near the point (or rank)" is not true in general. Now: the first few pieces stand in for the whole, and those left out are the error.
8. Square root of 4.1: T_2 error "75 times smaller". Now 80 (80.2 from unrounded values).
9. Tangent: the gap growing further away is now said of this picture only.
10. Linearisation is now defined: replacing f by its tangent near x0.
11. Derivative table: "Each row" comes from the row above. Now "Each row after the first".
12. Added from the notes: the bar notation for f''(x0), and f(x) is approximately T_n(x) for x near x0.
13. Caption of `degrees` did not say which curve is which. Now the Taylor polynomials are named as the blue ones.
14. Width at 375 and 320: the term table lost its Power column (each power is still in its term); the matching formula and the opened brackets are split over lines; answers 1 and 2 are reworded to avoid a long formula.

All numbers, derivatives, table values, bar ends and answers recomputed with Python: right, except item 8.

Open: nothing.
