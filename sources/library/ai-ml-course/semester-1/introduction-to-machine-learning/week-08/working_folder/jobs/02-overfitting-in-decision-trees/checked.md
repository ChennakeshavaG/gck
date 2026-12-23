# Checked

1. Front matter: the writer added an `ai` line. Removed; it is added at commit.
2. Two links went to a post that does not exist (`06-...-with-id3`). Now `06-using-and-judging-a-decision-tree`.
3. Opening: ID3 splits until every leaf is pure. Added: or no columns are left.
4. Wind gain: 0.918 - 0.667 was printed as 0.252. Now 0.252, worked out before rounding.
5. Shapes tree: the other rule for the empty Black branch (1 of 4 right) was missing. Added.
6. Experiment: added that all its results are simulated.
7. Experiment: "best binary cut one column at a time" was wrong. Now one binary cut at a time, the most useful first.
8. `regions` caption: added what the triangles, squares and tint mean, and that about 100 of 1,040 points are drawn.
9. "Textbook experiments": now one textbook's run of the same recipe.
10. More training rows: now says noisy classes need limits however many rows there are.
11. Useless columns: "looks good by luck" now "often looks good".
12. The 40% and 0.922 count ties, so "beats Income" was wrong. Now "gains as much as Income or more".
13. The trouble came back "at every level". Now in the deep nodes.
14. A cut "uses only the order of the values". Now: choosing the cut does; the threshold itself is a value.
15. Three models: said what the noise columns are; a deep node "can pick" one; the shared sign (training score up, new rows down) now belongs to noise columns only, not outliers.
16. Logistic regression's boundary linked to the decision tree post. Link removed.
17. Pruning: a repeated sentence removed.
18. `min_impurity_decrease`: now says the node's gain is multiplied by its share of rows first.
19. Two trees table: header now says accuracy; B's limits say "at most" and "at least".
20. Summary: added conditions for perfect training rows, for the error curve ("usually") and for outliers (they keep their place in the order).
21. Question 4 names the ten loans, and its answer gives both sides of the 97.5 cut. Answer 7 says size, not depth.
22. Small table labels: "about 129", "depth 4, 25 rows".

Checked by running: the simulation again (every error, disagreement and limit figure matches), both tennis trees, the shapes tree, the income cuts, the 48 of 120 count, question 4.

Looked at by eye at 320 light and 375 dark: all five figures. `noisy` and `redrawn` are over the label limit but clear, with no overlaps; kept as they are.

Left open: the link to post 03, in `links-to-add.md`.
