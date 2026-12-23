# Corrections to the draft

1. The two curves of the loss "do not" add up to a bowl: false, their sum is one. Now: they are never added for one example, and what must be a bowl is $J$ in the weights.
2. Squared-error slice, right side: said to level off, as if in the picture. Now it is still rising at the edge (slope 0.023 at weight 7) and levels off mostly beyond it.
3. Figure `bowl`: "flat at the ends" is now "flat on the left", "levels off" is "still rising"; description and caption match. The lower "0" moved up 4 units: it touched "-2" at 320.
4. Figure `switch`: "loss = -[" moved 3 units left; it touched the next label at 320.
5. Five examples: now says the losses come from the rounded predictions (unrounded: 0.513, 1.620, 1.037).
6. Chain figure text: "each arrow" carries a local slope. Only the dashed ones do.
7. Perfectly split data: the cost falls "as the weights grow". Now "as training makes the weights grow", since not every growth lowers it.
8. BCE slope "largest there": now "largest in size" (it is negative).
9. Build figure: nothing is highlighted in step 1. Now "from step 2 on".
10. Loss table: "CCE", "chance of 1", "chance each" were unexplained. Full names now, in two columns.
11. Slope table: "Ratio" was unexplained. Now in brackets, explained in the text, with which rows are confidently wrong and nearly right.
12. Positive class 1 and negative class 0 were never named. Added.
13. Links to the week 1 curves and the five examples go to the figures themselves.
14. Symbols table heading: "How to say it, and what it means".
15. Six formulas and the five-example table made narrower: nothing scrolls sideways at 320.
16. `ai` line taken out; it is added at commit.

All numbers recomputed with NumPy.

# Open

Nothing.
