# Checked: 08 More than two classes

Every table, sum, vote, average and answer recomputed in Python; the code block run in scikit-learn 1.9.1, it prints as shown. Macro 0.654, 0.606, 0.624 and micro 0.87 are right.

Looked up in the official scikit-learn documentation:
- One-vs-rest was the default of `LogisticRegression` until version 0.22 (0.21 page, `multi_class`): kept, version added.
- `OneVsOneClassifier` takes the most votes and breaks a tie by adding normalized confidence scores: kept, but these are `decision_function` values (log odds here), not probabilities, so the winner of a tie can differ from the hand rule (about 6% of random three-way ties). The post now says so.
- `liblinear` takes two classes only, and is deprecated from 1.10: added.

Corrections (was -> now):
- One-vs-one, "largest output" called a habit that does not carry over -> two rules, vote and largest output, both used in books, with the row where they disagree and the row where they agree. Named in the main text and in What to remember too.
- "All three work for any two-class classifier" -> the first two (softmax is its own model).
- A decision tree "splits until every leaf is pure" -> a leaf can hold any of the classes.
- One-vs-rest has fewer models -> with more than three classes.
- Micro precision equals accuracy: "only when each row has exactly one true class and gets exactly one predicted class", also in the slips and What to remember.
- Class in the middle: why the slope is 0, and that the numbers use scikit-learn's default penalty.
- Missing facts added: the cross in the figure is a class; some books write n for K.
- Six worked examples near the end and the fruit table start closed.
- Five tables and one formula were too wide at 320: columns dropped or shortened, the fractions moved into a sentence.

Open: the post on the ROC curve says "a later post of this week" for several classes; it can now link here.
