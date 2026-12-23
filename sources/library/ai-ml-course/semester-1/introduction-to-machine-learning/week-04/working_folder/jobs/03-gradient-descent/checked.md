# Checked: 03-gradient-descent

Corrections to the draft:

1. The `ai` line taken out.
2. Update rule: "changes a parameter after each iteration" now "in each iteration".
3. Contour map: "moves towards lower cost, so towards the centre" had no condition, and a step need not point at the centre. Now "with a suitable learning rate the update lowers the cost, and a lower cost means a smaller ring".
4. Table of borders: "0 to 0.5" and "0.5 to 1" included their end points, which have rows of their own. Now "below 0.5" and "above 0.5, below 1". The short cells are full again ("overshoots, lands lower").
5. "Both sides of the update rule" was followed by one side only. The full rule is shown.
6. Table of three iterations scrolled at 320: the step number column is gone, one row for each iteration.
7. The derivative of J scrolled at 320: its left side is on a line of its own.
8. Demo: `touchcancel` listener added beside `touchend`.

All numbers recomputed. Figures are byte for byte the old ones; the demo differs only by item 8.
No page links to a heading of this post, so no other page changed.

Left open: the figure check at 320 names three close labels in unchanged figures (`map`: "5" and "km"; `fits`: "km" at the edge; `stop`: "by 0.75" and "by 0.19"). All are readable in the pictures.
