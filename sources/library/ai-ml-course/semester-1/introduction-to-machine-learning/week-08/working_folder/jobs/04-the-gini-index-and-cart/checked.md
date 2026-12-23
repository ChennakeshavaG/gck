# Corrections: 04 The Gini index and CART

All numbers recomputed in Python (loan tree, tennis root and second node, parcel tree, the split where Gini and entropy disagree). The Java and scikit-learn code was run: results as printed.

- Marital Status: said the three married borrowers are the three owners. Wrong: married are rows 2, 4, 9, owners are rows 1, 4, 7. Only the counts match.
- Root: the link on "information gain of 0.281" went to week 7 post 04; now week 8 post 01, which has that number.
- `ranked` caption: said "all candidate splits"; now names the five it shows.
- Three "Deeper" asides stood open; now closed notes.
- Fewer groupings: said the two cuts are "exactly what we tried", but three groupings were tried; now {Single} alone did not need measuring. The rule now says the lowest weighted Gini is reached by a cut in that order. Tested against every grouping on 1,500 random two-class columns, no failure, for Gini and entropy. Three or more classes: ordering by one class's share can miss the best (it did in 21% to 41% of random cases).
- Added closed note: CART when the target is a number (four rows, squared error 404 to 4).
- Added closed note: how CART prunes the loan tree (price per leaf 0.15 on training error, 0.21 in scikit-learn, confirmed by running it). Alpha added to the symbols.
- "in this course" taken out of the note on reading problems.
- Pruning: two links in a row to the same post; one kept.

Other files: `links-to-add.md`, one row for post 05.

Open: nothing.
