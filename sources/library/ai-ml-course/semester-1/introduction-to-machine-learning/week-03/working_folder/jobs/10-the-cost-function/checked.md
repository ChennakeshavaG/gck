# Checked: 10-the-cost-function

Text:
1. "Line A is the lowest-cost line with its two parameters rounded to four decimal places": wrong for the intercept (also in the old post and notes.md). The best intercept is -0.8203. -0.8188 is worked out from the rounded slope, 10 - 0.1462 x 74. The post now says so; the cost is 2.51 either way.
2. "Exactly one lowest point" followed a sentence about any number of features. Now "For a line with one feature".
3. "For any other line the cost is the same kind of average": it is the MSE; the cost is half of it.
4. "No stray factor" in week 4: the 1/n stays. Now "no stray 2".
5. The loss "applied to a whole training set" set up a difference that is not there: the loss was defined on a set of rows. Cut.
6. "The whole curve has a closed form" clashed with "closed form solution". Now "can be written as one formula".
7. The answer for slope 2 stood before the demo. Moved after it.
8. "Clear removes the dots": the current one stays. Now "the earlier dots".
9. Raised (i) was used before it was explained. Explained at first use.
10. Caption `residuals`: "gap" (week 4's word for the opposite sign) is now "residual"; added that a line with end ticks marks a distance.
11. Caption `panels`: added that earlier points stay hollow.
12. Four-part table: put back "learned in training", "the SSE divided by 2n" and what the lowest J is over.
13. Took out a horizontal rule before Symbols; no other post in weeks 3 and 4 has one.

Figures (labels moved, nothing else):
14. `which`: "120" ran outside the drawing; "0" touched "20" at 320.
15. `residuals`: the last "-5" ran outside; now left of its line.
16. `panels`: "y" touched "slope 1".

Demo:
17. Added `touchcancel`.

All numbers recomputed. Headings "Residuals" and "The lowest point is the best line" kept, so the two DNN links work. No other page changed. Nothing open.
