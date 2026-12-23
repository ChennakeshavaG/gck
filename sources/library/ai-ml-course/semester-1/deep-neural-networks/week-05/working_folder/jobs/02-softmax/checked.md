# Checked: 02-softmax

All numbers recomputed with NumPy. Figures and the demo are the same, byte for byte, as in the old post.

## Corrections

1. The `ai` line: taken out (added at commit).
2. "Bars in steps 2 and 3 have the same shape ... tallest": now "panels 2 and 3 of the figure have the same lengths ... longest" (step 2 is the sum, and the bars are horizontal).
3. Argmax had lost its meaning: added "the argument that gives the largest value".
4. Property table, two classes: "the sigmoid" is now "the sigmoid of $z_1 - z_2$".
5. "The first two properties are exactly the two conditions": now "meet" them (softmax is above 0, the condition is at least 0).
6. Demo text: button names now match the demo ("×2 all", "÷2 all"); "−1 all" returns to the starting logits; the slider is moved to the right (moved left, its bar shrinks); the top line showing the sum of 1 is mentioned again.
7. Slopes with cross-entropy: "the gradient" is now "the gradient with respect to the logits".
8. "One sigmoid neuron gives the same predictions": now "can give" (its weights must equal $w_1 - w_2$).
9. "In every model before this one, one value of z": now "in the regression and binary models before this one, the output layer had one value" (week 2 had hidden layers).
10. "A real number is stored as a double": now "often" (TensorFlow uses 32 bits by default).
11. A probability rounded to 0 "is harmless": now "harmless here" (it is not harmless inside a log).
12. Links point at the exact section again: the two conditions, very small numbers, the sigmoid's figure.
13. For 320 wide: the shift table has two columns, the slope example is split over lines, and the formula in answer 4 is in two parts.

## Other pages

The four targets other pages link to are kept: The slope, Computing it safely, Two classes: softmax is the sigmoid, and the batch figure. No other file changed.

## Open

- The figure script reports the labels in `model` (and `shift` at 320) as past the edge of a box. The figures are unchanged from the old post; in the picture of `model` the labels are readable beside the box.
