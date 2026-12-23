# Corrections to the draft

1. `ai` line in the front matter: removed; it is added at commit.
2. Introduction, "each setting becomes a straight line": now says this is for a neuron with two inputs.
3. `candidates` caption: the order of the line numbers was missing; added.
4. "The weighted sum plus bias has two inputs", and the output rule given as the reason for two classes: now two inputs give two weights and a bias, and two classes give the 0 or 1 rule.
5. The second weights' line, x1 + x2 = 4/3 (dashed in `andline`), was missing; added.
6. Crossing of the x2 axis was given as "bias divided by w2", without the minus sign; now says -b/w2.
7. "Whatever its weights" one straight boundary, against the case of both weights 0 above it: now "Whatever those weights are".
8. Demo text called reset a truth table; now the reset button goes back to the start.
9. Four parts table had three rows and cut cells; the learning algorithm row and the full Data and Objective cells are back.
10. Symbols: C0 and C1 were "the two classes"; now says which outputs each holds.
11. `cut` caption: 3500, 5000, 3000 now have commas, as in the text.
12. Conditions table scrolled at 320; z and the condition are now one column.
13. Demo `line`: `zOf` rounds z to 0.01, so an exact 0 gives output 1. Not to 0.1, the slider step: the plot's corners are at -0.5 and 1.5, where z has halves of a step, and 0.1 would shift the drawn line. All 102,541 slider settings, 4 rows each: shown z and output agree in every one (260 rows were wrong before).
14. Figure `step`: the label "y-hat = 1" touched the axis label at 320; moved 30 units right.

Links: week-04/02 points to `#fig-cut`, which is kept. Nothing left open.
