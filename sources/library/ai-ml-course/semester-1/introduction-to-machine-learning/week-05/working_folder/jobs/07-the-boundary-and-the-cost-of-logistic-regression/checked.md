# Checked: 07-the-boundary-and-the-cost-of-logistic-regression

Corrections, draft to post:

1. Question (d), "J cannot be 0": the draft said false first. Now true for every finite theta, with the reason; J only comes as close to 0 as you like on separable data; then one line on the answer a marker expects (false). The introduction says (a) to (c) take the 0 as exact.
2. "The cost keeps falling toward 0 as the weights grow": now says J is strictly above 0 for every finite theta, and the condition (every row strictly on its own side, theta multiplied up). Also in the summary.
3. Summary "0.693 means predicting 0.5 for every row": the converse is false. Now "predicting 0.5 for every row scores 0.693".
4. NOT gate, "one step of training fixes the direction": one step lowers w1 and need not change its sign. Reworded.
5. AND gate, "all three classes are correct": four inputs.
6. A far row on its own side "has h near 1": only for class 1. Now the probability of its true class.
7. Height of the hump 0.283: it is 0.282 (0.28250 rounded down from 0.282498; the slip is in notes.md too).
8. "About 22 times more": 22 times as much.
9. Penalty called the fix for a complicated boundary too: now penalty for overfitting, another model for a complicated boundary. The question about ridge and lasso put back as a question.
10. Another threshold: "shifted by the log odds" (not a distance), "more rows" and "fewer rows" (may be the same number) reworded.
11. Product terms "produce" irregular shapes: "can produce". The straight boundary in four features now refers to the circle's model.
12. "A perfect fit is often overfitting": "can be a sign of".
13. The two-row example is now closed, as "Deeper"; its broken sentence mended.
14. "Not just which side it picks" reworded. The one-row formula aligned properly. The `ai` line taken out (added at commit).
15. Too wide at 320: the six-candidate table (now y, h, p, cost), the squared-features formula, one formula in the NOT gate.

Checked and right: all other numbers (Python), the five figures at 375 and 320 and in light and dark, links. Letters: posts 03 to 06 use no letter for the number of rows, and 06 uses n for the last feature, so m for rows fits; the line on the regression posts is there once.

Open: nothing.
