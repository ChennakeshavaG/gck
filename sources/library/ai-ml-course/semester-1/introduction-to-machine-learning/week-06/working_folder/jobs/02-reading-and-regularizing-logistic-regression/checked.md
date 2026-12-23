# Checked: 02 Reading a logistic regression, and keeping its weights small

All numbers recomputed in Python (scikit-learn for C): no number was wrong.

Corrections (was -> now):
- "It is always cheaper to be surer" -> only while every row is on its right side.
- Large weights "fit the training rows perfectly ... this is overfitting" -> follow them closely, and do worse on new rows.
- L2 "makes all weights smaller" -> smaller as a group (one weight can grow). L1 zeros: only when lambda is large enough.
- The factor "shrinks each weight": only when alpha times lambda is between 0 and 1.
- "A larger lambda means the sum of squared weights never rises" -> as lambda grows, in the L2 form.
- 0.45 against 0.3 were compared as if scaled -> "if these came from scaled features".
- "No, for three reasons" -> three steps of one argument.
- NOT gate, "form with lambda/m" -> the penalty lambda/(2m) times w1 squared, which adds 0.5 to the slope.
- Early stopping "weights start small" -> when training starts from small weights.
- Noise columns "do better in training, worse on new rows" -> typically.
- Tree in the table -> "Tree, unpruned". Linear regression on sales: said what the price is compared with.
- Step 2 of the exercise: said that the factor multiplies the unrounded weights.
- Test answers 1, 3, 6: long formulas split; "largest safe alpha" -> largest for a factor of at least 0.
- "What to remember": falls for ever -> only with no penalty. L1 can zero, not does.

Changed for the brief:
- The forms of the penalty are now a table (what stands in front, factor), with how to tell which one a question means.
- One row at a time is a closed "Deeper" note.
- The odds table is gone: the figure beside it holds the same numbers.
- Post 01 is linked. Two tables shortened and formulas split so that nothing scrolls at 320.

Open: the later post on validation and cross-validation is named without a link (see links-to-add.md).
