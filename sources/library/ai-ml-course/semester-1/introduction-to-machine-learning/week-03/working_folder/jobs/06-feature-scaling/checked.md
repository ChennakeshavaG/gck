# Corrections to the draft

1. Min-max: "tells rows apart in nothing" was not a sentence. Now "does not tell any rows apart".
2. Z-score: did not say how sigma is found. Now: divide by n, not n - 1, as scikit-learn does (checked by running it; the demo does the same).
3. Largest value: "the result runs from 0 to 1" was wrong, the smallest need not be 0. Now "every result lies between 0 and 1".
4. Largest value: values "far from zero" crowd near 1 only if they are also close to each other. Condition added, here and in "Which scaler to use".
5. Largest value: "like min-max, one value sets the scale" was wrong, min-max uses two. Now only the squeezing is compared with min-max.
6. Decimal: a value can change j by more than one. "By a factor of ten" is now "ten times smaller, or more".
7. Table of scalers: missing facts added below it (ranges hold for the fitted rows, z-scores have no fixed range, 0 stays 0).
8. Row normalization: was an open section with an aside. Now a closed "Deeper".
9. Row normalization: "compared by the share of each word" is true for L1 only. Now "the proportions of their words can be compared".
10. Answers 1, 2 and 4: formulas too wide for a phone, split in two.

terms.md: rows added for scaling by the largest value, robust scaling, row normalization.

Open: nothing.
