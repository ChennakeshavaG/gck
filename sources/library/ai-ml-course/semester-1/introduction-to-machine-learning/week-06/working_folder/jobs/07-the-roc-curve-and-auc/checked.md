# Checked: 07 The ROC curve and the area under it

Every table, area, pair count, distance and precision recomputed in Python (own script, and scikit-learn); the code block run, it prints as shown.

The tie worked out again: the three rows at 0.85 are cut together, so the threshold 0.85 gives TP 3, FP 3, point (0.6, 0.6). Area 0.56 (trapezoids, 14 of 25 pairs, and `roc_auc_score`). Nearest reachable point to (0, 1) is (0, 0.4), threshold 0.93, distance 0.6. The point (0.2, 0.6) with area 0.60 cannot be reached by any threshold.

Corrections (was -> now):
- "= 0.458... wait, that is worse, not better" left in the text -> reversing turns an AUC of a into 1 - a, and helps only below 0.5.
- Model D: "three negatives scored highest" -> two.
- "concordant pairs", never explained (twice) -> pairs in which the positive scores higher.
- Repeated negatives: FPR stays because it "looks only at the negatives" -> also because every negative is repeated equally often.
- "the same relative scores" -> each copy has the same score as the original.
- A coin lands on the diagonal -> on average.
- "Each point on the curve is a threshold" -> each plotted point (the points along a line between them are not).
- A curve through (0, 1) on test rows: "the ideal" added.
- Precision-recall figure: its values with 40 negatives (0.23, 0.375, 0.13) added, they were missing.
- Answer 1: the area formula split, it made the page scroll sideways at 320.
- Two extra worked examples start closed, each with its question first. The one with tied rows stays open under its own heading: it is the only place ties are explained, and its figure gets too small inside a closed part.

Links made live: week-06 posts 04, 05 and 06 (two places), week-07 post 06. The rows are out of `links-to-add.md`.

Open: the random forest fraud figures (AUC 0.910, 41 caught, 71 false alarms) come from the lab record and were not run again; the arithmetic built on them is right.
