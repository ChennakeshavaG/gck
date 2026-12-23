# Checked: 05-stochastic-gradient-descent-by-hand

Corrections to the draft:

1. The losses 0.08 / 0.09 / 0.10 were "a rough illustration"; now "a made-up illustration".
2. The score formula was for "any other student k"; it holds for the student used too: "any student k".
3. Epoch 50 said "predictions more confident"; student 3 falls from 0.828 to 0.787. Now: student 2 is well below 0.5.
4. "Training never calls `cost`": `train` does call it to print. Now: the updates never use it.
5. Answer 8: an incomplete-cost gradient "would push every row towards class 1". Now: only class 1 rows move the weights, always towards class 1.
6. Demo: added that a new learning rate starts the training again.
7. Slip table, sigmoid missing in `predict`: added "these four stay right, others may not".
8. Slip table: four tables with the same header joined into one.
9. Several features, and the missing transpose with B = 2, moved to "Deeper" asides.
10. Width at 320: epoch table narrowed; answer 6 set as a split formula; answer 1's weights split.
11. Figure `twosteps`: viewBox height 322 to 328, the bottom labels were cut slightly at 320.

Checked by running: the NumPy program from the post prints exactly the output shown; every slip in the
table; the exam answers; the B = 2 run; the 1000-update incomplete-cost run; 400 random demo runs per rate.

Open: "Deeper" asides show open. The site closes only asides labelled "Answers."
