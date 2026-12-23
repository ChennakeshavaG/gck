# Checked: 04-backpropagation-by-three-rules

Corrections:
- Update tables: seven new values were cut to three decimals (-0.4 "to -0.400" showed no change). All 20 now have five, and a line says so. Digits are plain text and the first heading is blank, so the tables fit at 320.
- Batch section: "divides every gradient m times too much" now says it divides by m twice.
- Week 5's E was called "the column of errors"; it is a matrix, one row per example.
- Code notes: "D at any point belongs to the layer W[l] leads into" is false after Rule 2 replaces D. Now "at the start of each step of the backward loop".
- Demo code: weights stored as W[k][j], into k from j, like the post (starting values, layer, rule2, move, comment). Stepped through: same numbers as before.
- Width: sizes table is two columns; one product and three formulas in the answers were split.

Verified: every number recomputed; the post's NumPy code prints 0.576979; figures same as the old post.

Open: nothing.
