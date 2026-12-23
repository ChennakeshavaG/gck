# Checked: 05 The confusion matrix and every measure from it

Every number and question recomputed in Python, the code run (prints as shown). No number was wrong.

Corrections (was -> now):
- "F1 cares only about the positive class" -> false alarms still lower F1; only the count of true negatives has no effect.
- "Every measure depends on the choice of positive class" (twice) -> not accuracy, error rate or balanced accuracy.
- "Each measure is one count divided by a group" -> most are a share of a group (accuracy, F1 and balanced accuracy did not fit).
- Positive class "usually the rare one" -> often.
- Recall "starts from the people" -> from the rows (the example is machine parts).
- Weak evidence: "moving one row changes recall by 1/6" -> one more positive row found or missed.
- F1 stood in the table before it was named -> named in the list of measures, with its section to come.
- Case 3: "Let N = F1 P" was never used -> removed.
- Another threshold "gives" another matrix -> can give.
- Captions of matrix, cells, cars and cancer: added what filled, outlined, large and small marks mean.
- Symbols: TNR and FNR added. Validation post and the post on choosing a measure named without a link.

Changed for the brief:
- Model A at 0.5, 0.42 and 0.35 in one table (posts 06 and 07 use these values).
- Longer variants moved under "More worked questions", after the code: both classes from one matrix, other thresholds, missing cells, several models, three classes.
- The 12 parts are one table with a row per part. Seven more tables got shorter labels, or values without the leading zero, so none scrolls at 320.

Open: posts 04, 06 and 07 are named without links (see links-to-add.md).
