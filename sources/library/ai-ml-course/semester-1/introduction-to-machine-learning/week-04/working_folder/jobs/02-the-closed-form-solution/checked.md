# Checked: 02-the-closed-form-solution

Corrections to the draft:

1. Too few rows: for the row (1, 4), X^T X was given as rows (1, 1) and (1, 1). Now (1, 4) and (4, 16), determinant 16 - 16 = 0.
2. More equations than unknowns "means the equations contradict each other": now "usually".
3. Two middle terms: "each is the transpose of the other" was missing, so the reason did not hold. Added, and the line of the expansion with both terms is back.
4. "Slope in each direction" now "slope in each parameter".
5. The opposite sign of the gap in post 01 is now said once.
6. The flat line's gaps, squares, sum 50 and J = 5 added to the text above the `cost` figure.
7. Salary example: "the distances are the same" now "the years are the same numbers as the distances".
8. Text after the demo gave away the salary answer just before the reader is asked for it. Now it only says the demo draws that line.
9. Caption of `data`: the delivery is marked in all three (dots, X, y), not "both".
10. Table of slopes: three columns were too wide at 320. Now two, with the one-variable version beside each entry.
11. Demo: `touchcancel` listener added beside `touchend`.

All numbers recomputed with NumPy, including the pseudo inverse (1, 0.4, 0.8), nearly repeated columns, and questions 1 to 5.
The nine figures are byte for byte the old ones; the demo differs only by item 11.
No page links to a heading of this post.
