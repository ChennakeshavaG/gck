# Checked: 06-choosing-a-measure-and-handling-imbalance

Before the draft, in `notes.md`: the letter k had three uses. Now r is the price of a miss in false alarms, c numbers a class, and nearest neighbours has no letter. The answer pattern gives the measure's value and says what it does not show.

Corrections to the draft:

1. Calling everything positive "catches nothing useful": it catches every positive. Now: its calls tell you nothing.
2. FPR and FNR were used without a reminder: one line each added.
3. "Seven of its ten picks" (model A picks 65): now "about seven of every ten picks".
4. Precision, recall and specificity "are counts": now "computed from counts", and the calls "can" change.
5. Lowering the threshold costs precision: now "usually".
6. Threshold 0.1 "the lowest cost": now "of these four thresholds".
7. True to false calls: the text said the whole ratio is 50 at every size. Only recall / FPR is. Formula set on its own, the two fractions explained.
8. Neighbours "never raises a false alarm": now "raised no false alarm on this data".
9. A stratified split was said to avoid drifting to the common class: it does not. Reworded.
10. 950 x 0.526 "= 500": now "about".
11. "Plain weights" cost 818,000: now "no weights".
12. Class weights and the cost formula: added that a threshold searched on validation rows is still safe.
13. Summary, threshold formula: added "right calls cost nothing", otherwise search.
14. Two links from the notes were missing (DNN week 4 post 06, week 5 post 06): added.
15. The `ai` line taken out (it is added at commit).
16. Width at 320: five wide tables split or shortened, the 380,000 formula and the 136,000 answer broken up.

All numbers recomputed; the code was run and prints 0.11, 818000, 556000.

Open: the posts on validation (04) and on the ROC curve (07) are named without a link, in `links-to-add.md`.
