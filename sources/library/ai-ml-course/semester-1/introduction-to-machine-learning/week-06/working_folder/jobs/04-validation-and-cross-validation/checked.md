# Checked: 04 A score you can trust: validation and cross-validation

Every number and question recomputed in Python, both code blocks run (they print as shown). Leave-one-out on six points: training error 0, leave-one-out error 1/3. Columns chosen on noise: 0.90 against 0.47.

Corrections (was -> now):
- "alpha never appears in the gradient step" -> it is a fixed number there; the validation rows are what never appear in it.
- Hyperparameters "are not inside the formula", "governing how the fitting is done" -> not learned from the rows, someone or a search chooses them (a threshold does not govern fitting, and alpha and lambda do stand in formulas).
- Average with two and ten folds: standard deviation 0.007 and 0.0008, from three redraws only -> 0.005 and 0.003, from 25 redraws.
- "A scaling leak alone usually changes the score only a little" -> measured: at most 0.002 on 569 patients (20 redraws), up to 0.03 with 30 patients.
- A random split "may leave few approved rows" (960 of 12,000: unlikely) -> the number is left to chance, and the risk grows with a rarer class and a smaller part.
- Stratified folds "for every classifier" -> except rows in time order and rows that belong together. Shares are kept as closely as whole rows allow.
- Leave-one-out "always the same" -> unless the training uses random numbers.
- A point judged by a model it helped to build "gets help" -> tends to.
- Folds "equal-sized" -> of about equal size. "That happens when" -> tends to happen when.
- "Not only prevent overfitting" -> a penalty that is too strong causes underfitting.
- L1 table: the question (which lambda, L1 or L2) added before the answer; "many weights" go to zero; L2 "tends to" share.
- Iris: the model named (logistic regression). Symbols: p added.
- The trap of leave-one-out is now a closed "Deeper" part.
- Not restored: the claim that stratified folds halve the spread of recall.

Links made live: week-06 posts 02, 05 and 06, week-05 post 05 (leave-one-out). Rows taken out of links-to-add.md.

Open: the ROC post is named without a link. The table over k keeps the lab's averages of three redraws; 25 redraws give 0.974, 0.976, 0.977, 0.979, 0.979.
