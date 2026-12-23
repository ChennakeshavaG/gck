# Checked: gradient flow and the derivatives to remember

All numbers recomputed with NumPy. Corrections to the draft:

1. Factor below 1: "must shrink (or stay the same)" -> "must shrink".
2. Softmax rounding note divided the probability by the sum again (0.0954 / 1.5672 = 0.0609) -> 0.1496 / 1.5672 = 0.0954.
3. "tanh falls faster because it is steeper in the middle" (not the reason) -> "tanh flattens at a smaller z".
4. "Any backward pass needs no deriving" -> any that uses one of these four losses.
5. Summary: tanh and ReLU "slope up to 1, so only the weights change the size" -> true only where the slope is 1 (tanh at z = 0, ReLU for z > 0).
6. BCE: "nine times larger" -> said of the values in this table.
7. Two regression predictions: the sentence gave one prediction two targets -> one target each.
8. Link whose text was "link" -> the word Cross-entropy carries it.
9. Answer 6: the exponentials without subtracting 3 (2.718, 7.389, 20.086, sum 30.193) put back.
10. Caption of `softmax`: says p is the prediction and what exp is. Caption of `factors`: 3.375 is for ReLU, norm 1.5.
11. Deep link to the sigmoid's slope in week-04/03 put back.
12. Long inline formulas (BCE rows, answers 3 and 4) split, and a table heading shortened ("Max"): they scrolled at 320.
13. Figures: `softmax` highlight and rule widened (-0.765 touched the edge); `points` label 0.915 moved off the curve, and the label "slope -3" in `lossslopes`.

Left open: nothing.
