# Checked: 06-scoring-the-model-and-practical-tips

Corrections:
- Car program: said its training loss "includes the half". It is a plain mean of squares, which is why R-squared is 1 - 0.388.
- Rent sections: now say that the numbers are invented.
- Two models: "same rents" read as the rent model above, whose RMSE differs. Now two new models; the quoted weights are "something like".
- Scaling: "scaled features produce a round bowl" had no condition. Now standardized and uncorrelated, in the text and the `contours` caption; "far rounder than raw" is now "usually".
- Scaling question: said "the same rent model" (two inputs, 400 to 1,500). Now a model with one input, area.
- Scaling and best predictions: added that the model has a bias.
- Starting weights: "the same factor" is now "the same factors" (one per direction).
- `stop` caption: says what the rings are.
- Checklist: "or not at all" put back in the slow row.
- Error sign: the last sentence on the plus sign was muddled. Now: y - y_hat in `grad` with no minus in front, then a plus in the update.
- Links to data leakage (week 4) and overfitting (week 5) point at their headings again.
- Width: two long inline formulas set on their own lines, the learning rate table and checklist cells shortened. Nothing scrolls at 320.

Checked: every number recomputed; both code blocks and the four slips run from the finished post
(7.5, 1.51; -1.833; size error; rising cost). Figures are byte for byte the old ones.

Open:
- Figures kept as they were: in `stop` the last axis label runs slightly past the drawing's edge, and in `loop`
  "gradient" sits very close to "J: squared error" at 320. Both can be read.
