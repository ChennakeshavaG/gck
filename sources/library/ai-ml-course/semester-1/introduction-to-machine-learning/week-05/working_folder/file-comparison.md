# File comparison: Machine Learning, week 5

Checked 2026-12-23. The printed text of the two decks was compared by machine, and the pages of the revised deck were looked at as pictures for the handwriting.

## Files read

- `slides.pdf`, 80 pages, and `slides-revised.pdf`, 76 pages. Classification, logistic regression, metrics, class imbalance, several classes. Weeks 5 and 6.
- `lab/Regularization_Interactive_Lab.ipynb`. Fits polynomials to 20 noisy points of a sine curve, with sliders for the degree and the penalty.
- `lab/Regularization_Lab_Manual.pdf`, 8 pages. How to use it.
- `lab/Regularization_Lab.html`. The same lab in a browser.

Page numbers below: `r` means the revised deck, `s` the first one.

## What the revision changed

- **Four pages are gone**: s69 to s71 (linear regression exercises, already in the week 3 deck) and s79 (the derivative of the sigmoid, now worked by hand on r37). `status.md` lists only the first three.
- **One page moved**: the gradient descent algorithm for linear and logistic regression side by side, from s35 to r40.
- **It is the annotated copy.** The lecturer's handwriting is on r14, r15, r17, r21 to r24, r30 to r34, r37, r40, most of r42 to r63, r67 to r70 and r72 to r76. The printed text is otherwise the same.
- Three pages that were blank or nearly blank now teach something: r43 (preparing text), r51 (splits, cross-validation and the confusion matrix) and r54 (metric formulas).

## Missing

Week 5 taught s4 to s33. **No post covers them yet.** Posts 03 to 06 are planned in `topic-map.md` and not written. All four are `must`.

1. **`03-classification-and-decision-theory.md`** (`must`). Regression against classification. Two stages: find the probability of each class, then decide. Decision regions, the misclassification rate, and choosing the class with the largest probability given the input. Bayes' rule: P(C given x) = P(x given C) P(C) / P(x).
2. **`04-generative-and-discriminative-models.md`** (`must`). Generative: learn P(x given C) and P(C), then use Bayes' rule (naive Bayes). Discriminative: learn P(C given x) directly (logistic regression). r17 has the two words written on the comparison.
3. **`05-from-a-line-to-logistic-regression.md`** (`must`). A straight line cut at 0.5 moves when one far point is added. The sigmoid 1/(1 + e^(-z)) turns any number into one between 0 and 1. r24 has the derivation by hand: p = sigmoid(z), so p/(1 - p) = e^z (the odds), so ln(p/(1 - p)) = z = theta0 + theta1 x1 + ... (the log odds).
4. **`06-logistic-regression-boundary-and-cost.md`** (`must`).
   - The boundary is where theta^T x = 0: above it the probability is over 0.5, below it under 0.5 (r15). Example: -3 + x1 + x2 >= 0, the line x1 + x2 = 3. Squared terms give a curved boundary.
   - Squared error on a sigmoid is not convex. The cost of one row is -log(h) when y = 1 and -log(1 - h) when y = 0.
   - Together: J = -(1/n) sum [ y log h + (1 - y) log(1 - h) ]. r31 has a table of y, prediction and cost: a sure right answer costs 0, since log 1 = 0. r33 marks which curve belongs to which class.

From s34 on, the deck was taught in week 6. The handwriting on those pages is listed here so that the week 6 posts can use it.

- r30: the training loop in six steps, linear (MSE) beside logistic (cross-entropy).
- r37: the derivative of the sigmoid, by the quotient rule: s'(z) = s(z)(1 - s(z)).
- r42, r43: text to numbers. Remove special characters, make lower case, split into words, drop stop words, replace synonyms, stem (playing, play, playful become play), lemmatize (the dictionary form), tag parts of speech.
- r44: z = 0.1 + 2.5(3) - 5(2) - 1.2(1) + 0.5(3) + 2(0) + 0.7(4.19) = 0.833, so P(positive) = 0.70 and P(negative) = 0.30. Checked.
- r45: one gradient descent step, alpha 0.3, all weights 0.5. New weights 0.35, -0.42, -0.61. The slide prints 0.4, -0.4, -0.6. Checked.
- r46: z = 0.4 + 0.3(5) - 0.45(6) = -0.8, probability 0.31, so the answer is no. One more point of CGPA multiplies the odds by e^0.3 = 1.35. One more unit of IQ multiplies them by e^(-0.45) = 0.638.
- r47: the penalty is added to the cross-entropy cost in the same way as in regression.
- r51: 100 rows into 70, 10 and 20 for training, validation and test. The strength of the penalty is chosen on validation rows. k-fold uses the training rows in turn.
- r53, r54, r57: the metrics. Disease screening wants few false negatives, a spam filter few false positives.
- r59, r63: the ROC curve. The ideal corner has a false positive rate of 0 and a true positive rate of 1. A random model has an area of 0.5. r63 builds the table row by row.
- r67, r68: class imbalance and SMOTE.
- r73, r74: several classes. One against all: n classifiers, take the largest score (0.2, 0.7, 0.1 gives class 2). One against one: n(n - 1)/2 classifiers and a vote. For 4 classes that is 4 against 6.

From the lab: nothing `must`. Posts `01` and `02` teach everything it shows. `small`: with more noise the best penalty is larger. For ridge, over 30 random data sets, the middle value of the best alpha was 0.00002 at noise 0.05, 0.001 at 0.25 and 0.02 at 0.5. Post `01`.

## Differs

No existing post disagrees with these files. Faults in the revised deck, for whoever writes posts from it:

| Page | It says | What is right |
| --- | --- | --- |
| r14 | the naive Bayes product equals the probability | It is proportional to it. P(x) was dropped |
| r21 | points at the "bottom left" | They are at the lower right |
| r24, r46 | "odds ratio" for p/(1 - p) | Those are the odds. e^0.3 on r46 is an odds ratio |
| r46, by hand | a unit of IQ increases the offer by 0.637 | It multiplies the odds by 0.638, so it lowers them |
| r46, by hand | sigmoid(0.8) | sigmoid(-0.8) = 0.31 |
| r51, by hand | FP = 10 | FN = 10, for the accuracy of 990/1000 beside it |
| r59, by hand | the origin is (0, 1) | (0, 0) |
| r63 | three columns for the tied score 0.85 | One threshold, one point: at 0.85 or above, TP 3 and FP 3, so (0.6, 0.6) |
| r67 | title "Sigmoid Function", class labels swapped | The slide is about imbalance. The rare class should be the positive one |
| r68 | SMOTE is in scikit-learn | It is in the `imbalanced-learn` package |
| r70 | accuracy 96.40% | (90 + 9560)/10000 = 96.50% |

In the lab notebook, part 3 chooses each alpha by the lowest test error, so its scores are too good. Its own closing note says to use cross-validation.

## Settled questions

The week page lists none. From the topic map: the lab confirms that scikit-learn calls lambda `alpha`, and that the course chooses it by cross-validation (`RidgeCV`, `LassoCV`, `GridSearchCV`).

## Still open

- Whether posts 03 to 06 are written before the week 6 posts, which build on them.

## Extra practice

From the lab, run with scikit-learn 1.9.1, seed 7, noise 0.25. RMSE is given as training / test.

- At which degree does the test error start to rise? Degree 1: 0.583 / 0.506. Degree 3: 0.221 / 0.261. Degree 6: 0.181 / 0.258, the lowest. Degree 7: 0.176 / 0.400. Degree 15: 0.165 / 0.990.
- Can the training error rise with the degree? In theory no. The run shows tiny rises (0.167 to 0.171 from degree 9 to 12), which come from rounding in the solver.
- Ridge at degree 15: alpha 1e-10 gives 0.164 / 1.120 (overfitted), 4.6e-6 gives 0.179 / 0.264 (best), 100 gives 0.646 / 0.648 (underfitted). The largest weight falls from 3015 with no penalty to 11.4 at the best alpha.
- Lasso at degree 20: how many weights are 0 at the best alpha? 7 of 20. At degree 15: 10 of 15.

From the revised deck, for week 6:

- r69: logistic regression by gradient descent, alpha 0.8, weights (-0.1, 0.2, -0.5), penalty 10, rows (CGPA, IQ, offer) = (5.5, 6.7, 1), (5, 7, 0), (8, 6, 1), (9, 7, 1), (6, 8, 0), (7.5, 7.3, 0). Worked with the ridge update of the week 3 deck, theta(1 - alpha x lambda) minus the step:
  - Start: cross-entropy 1.054. After step 1: (0.216, 0.988, 5.558), cross-entropy 23.8. After step 2: (-0.184, -9.384, -41.876), cross-entropy 172.8.
  - The loss grows. alpha x lambda = 8, so each step multiplies the old weights by -7. The candidate (9, 5) gets a probability of 0, but these weights mean nothing. The lesson is that alpha is far too large.
  - With no penalty: (0.216, 2.588, 1.558) with loss 13.9, then (-0.184, 0.122, -1.416) with loss 4.28. The loss is still above its start. The candidate gets 0.002, so no.
- r70: the cancer table, TP 90, FN 210, FP 140, TN 9560. Precision 0.391, recall 0.30, F1 0.340, error rate 0.035, accuracy 0.965. Good for the accuracy trap.
