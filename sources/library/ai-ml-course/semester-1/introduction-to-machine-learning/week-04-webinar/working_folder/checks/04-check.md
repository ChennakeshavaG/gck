# Check: 04-polynomial-regression-in-python.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/04-polynomial-regression-in-python.md` (870 lines).
Sources: transcript 00:19:33 to 00:25:02, 01:01:51 to 01:11:14, 01:41:52 to 01:45:20; W slides 19 to 24; `lab.md` notebook 3; `lab/Positions_Salary.csv`.

How the numbers were checked: every fit was recomputed by exact least squares in fractions from `Positions_Salary.csv` (read as text), for degrees 1 to 9 on the ten rows, and for degrees 1 to 6 on the made-up noisy salaries with levels 2, 5 and 8 held back. The demo's own JavaScript (`fit`, `predict`) was run in Node for each degree to see what it displays. Scripts: scratchpad `w4w-04/calc.py`, `split.py`, `demo.js`. The notebooks were not run.

## Wrong facts and numbers

1. **Lines 458 to 470: the code does not do what the figure `held` shows, and run as written it picks the wrong degree.** The figure uses the made-up noisy salaries (65, 25, 90, ...) with levels 2, 5 and 8 held back. The code splits the real salaries `y` with `train_test_split(test_size=0.3, random_state=0)`, which holds back three rows chosen by the seed (by my reading of scikit-learn's shuffle, levels 3, 5 and 9; not run). On the real salaries the held-back $R^2$ is highest at degree 5 or 6, not 4, whichever rows are held back:
   - levels 3, 5, 9 held back: 0.859, 0.678, 0.890, 0.976, **0.995**, 0.994 for degrees 1 to 6;
   - levels 2, 5, 8 held back: -0.793, 0.402, 0.911, 0.924, 0.992, **0.997**.
   So a reader who runs the loop and follows line 470 ("the degree with the highest $R^2$ on the held-back rows is the one to keep") keeps degree 5 or 6, against the figure's lesson. This is what line 447 itself predicts for noise-free salaries. Smallest fix: run the loop on the noisy salaries and the same three held-back levels as the figure (for example `y_noisy = np.array([65, 25, 90, 65, 135, 120, 220, 280, 530, 975]) * 1000`, with `test = [1, 4, 7]` as row positions), so the code and the figure agree; or say in one sentence that on the real, nearly noise-free salaries the loop favours degree 5 or 6.

2. **Lines 463 to 467 overwrite `powers` and `curve`, and post 05 relies on `powers`.** The loop reassigns `powers` (it ends as `PolynomialFeatures(degree=6)`) and `curve`. Post 05 (lines 135, 140, 170) says "`x_poly` and `powers` are the ones made there" and calls `powers.transform([[6.5]])` on models fitted to the five columns of `x_poly`. After post 04's code has run, that gives seven columns and `predict` fails. `lab.md` ("Things done loosely", item 5) lists reusing names as loose practice. Fix: new names inside the loop, such as `p` and `model`, or `powers_d` and `curve_d`.

3. **Line 441: "190" for degree 2 at level 6.5.** Exact: 189,498. The demo shows "level 6.5: 189". Fix: 189.

4. **Line 441: "and close to 172 after that".** Degree 6 gives 174 (174,193), degree 7 gives 172, degree 8 gives 171, degree 9 gives 172. The demo shows 174, 172, 171, 172. Fix: "174 at degree 6, and 171 to 172 from degree 7".

5. **Line 439: "from degree 5 it is within 0.0002 of 1".** Degree 5: $R^2$ = 0.999797, so 1 minus $R^2$ is 0.000203, just over 0.0002. The demo shows 0.9998. Fix: "from degree 5 it shows 0.9998 or more".

6. **Line 441: "-94 thousand for level 0.5" as an example of the curves leaving the chart.** The demo's chart runs from -200 to 1,200 thousand, so -94 lies inside it. Degree 9 leaves the chart at the low end only below about level 0.3; at level 0 it is -680 thousand. The other numbers check: degree 9 gives 3,555 at level 11, degree 4 gives 1,781 at level 11. Fix: "and -680 thousand for level 0".

7. **Figure `resid`, line 866 label "+160" and line 830 aria-label "plus 160".** The line's residual at level 1 is 45,000 - (-114,455) = 159,455, which rounds to +159. The other nine residuals in the aria-label are right (84, 13, -48, -99, -140, -171, -152, -33, 387). Fix: +159 in both places.

8. **Line 485: the log route is credited to a post that says something else.** The link goes to "When a line does not fit" (week-04/08), which takes the log of an input column ($\log x$) and says (its line 84) that "as far as possible only the inputs are transformed, and the target $y$ is left alone". This post takes the log of the target, the salary. Taking the log of the target is standard and correct here, but the link does not support it and seems to contradict it. A log-salary line also fits worse than the degree 4 curve: $R^2$ 0.86 in salary units and 208 thousand at level 6.5 (my computation), so "a second route" reads as an equal one. Smallest fix: "a straight line fitted to the logarithm of the salary, the target, is a second route, though a rougher one here", and either drop the link or say that the linked post applies the same idea to an input column.

9. **Line 55: "In Java terms `x` is a `double[10][1]`".** `Level` is read as whole numbers, so `x` is `int64` like `y`. Fix: `long[10][1]`.

## Missing content

10. **01:44:07: the end of the answer to "several features means polynomial?"** It adds that the features of a multiple regression should not be correlated with each other (the rest of the answer is unclear in the transcript). Line 483 has the first half of that answer and not this point. Fix: one sentence at line 483, for example "Its features should also not be strongly correlated with one another", or leave it out and note that the transcript is unclear there.

11. **01:45:07: the question whether a pipeline should be one file or several.** The recording ends before the answer. It fits post 06 or the week page better than this post; no change needed here, noted for the main session.

Everything else in the range is in the post: the slides' reason a line fails (cost stays high, line 88); the line-first steps of W slide 24 (lines 9 to 13); the bluff problem with the 160K claim (line 17); the corrected formulas of W slides 19 and 22 (lines 115 to 121, with $\theta$ and $M$ as in week-04/08); "linear" being about the coefficients; degree 4 as one example, trial and error, the degree 10 against 2 answer, noise and outliers, lowering the degree when it overfits (lines 196, 443); the quadratic remark (line 123); `fit_transform` on new data corrected to `transform` (line 190); the fine grid for a smooth curve (lines 155 to 167); the marks example corrected to multiple regression (line 483). Every map heading and kept question is present. The regularization exchange at 01:07 is left to post 05 with a link (line 472), which matches the map.

## Order of terms and the reader

12. **Line 481 explains "residual" in full.** `terms.md` gives it to week-03/10 "The cost function". Fix: keep the short definition, add the link.

13. **Line 190: "A transformer is fitted once".** "Transformer" in scikit-learn's sense (a step with `fit` and `transform`: `PolynomialFeatures`, a scaler, an encoder) is not explained. Fix: one clause, "A transformer, a step with `fit` and `transform` such as `PolynomialFeatures` or a scaler, is fitted once".

14. **Line 196: "The way to choose is trial and error: try several degrees, plot each fit and compare."** This is given as the method, then lines 439 and 456 show that the fit on the ten rows cannot choose and held-back rows must. A reader takes the first statement as the answer. Fix: "Trial and error is where it starts: ...", and say that the section below shows what the comparison must be made on.

15. **Line 192: "The claim of 160 thousand agrees with the curve, so it is believable."** Line 441 then shows the answer for 6.5 runs from 133 (degree 3) to 175 (degree 5) depending on the degree. Fix (optional): "agrees with the curves of degree 4 and above (159 to 175 thousand)".

16. **Line 196: "The degree is a setting chosen before fitting".** This is the definition of a hyperparameter (`terms.md`, week-02/06). Optional: name it and link it.

17. **Line 443: "outliers"** has no reminder. `terms.md` gives it to week-03/01, which is not written yet, so a plain-text reminder is enough.

No overlap at length with the finished posts. `read_csv` and `iloc` (line 55), `fit` (line 80) and `score` (line 470) each get one clause and a link to post 01. `fit_transform` (line 107) is explained only as it applies to `PolynomialFeatures`, which this post owns. The rule "fit once on training rows, then only `transform`" (line 190) matches post 06 line 158 and post 03 line 100. Held-back rows and cross-validation (lines 449 to 470) stay short and link post 06; the only conflict is the code in finding 1.

## The trial's lessons

18. **Picture before formula, line 145.** The degree 4 formula comes at line 145 and the figure `curve` only at line 150. The other formulas follow their figures (line 82 after `line`, line 115 after `powers`). Fix: move the `curve` figure above the code block at line 129.

19. **Length.** figure-check: "prose: 2806 words", just over the 2,800 aim. Fixing finding 15 adds words; cut a repeat elsewhere (for example the second Java or SQL comparison, or line 155's sentence, which line 167 repeats in part).

One data set runs through the post. The noisy salaries are the same ten rows with each error listed, which keeps to the lesson. Worked tables show their inputs (`powers`, `held`). The data are drawn first (`data`). Notation is $\hat{y}$, $\theta_j$, $d$, $M$, as in week 3 and week-04/08.

## Rules

Nothing found. No mention of the lecture, the instructor, the class or the slides; no names; no em or en dashes (line 867 uses a minus sign, U+2212); no questions in the prose (the "?" hits are in demo code and Test yourself); the plain-writing check reports no counts. The demo's colours and fonts are written directly, which the Atelier allows for the dark canvas, as in the week 2 demos. Figures use tokens and shared classes.

## Checked and correct

- Line: slope 80,878.79, intercept -195,333.33; -114 thousand at level 1; 387 thousand short at level 10; $R^2$ 0.669; RMSE 163 thousand (163,389); one level adds 5 thousand at the bottom and 500 at the top.
- Degree 4: coefficients 0, -211,002.33, 94,765.44, -15,463.29, 890.15, intercept 184,166.67; $R^2$ 0.997 (0.99739); RMSE 14.5 thousand (14,503); 53 thousand at level 1, 32 at level 2.
- Level 6.5: 330,378.79 and 158,862.45; the row 1, 6.5, 42.25, 274.625, 1785.0625; the row 1, 3, 9, 27, 81.
- Demo display by degree (run in Node): $R^2$ 0.6690, 0.9162, 0.9812, 0.9974, 0.9998, 0.9999, then 1.0000; RMSE 163.4, 82.2, 38.9, 14.5, 4.0, 2.0, 1.4, 0.7, 0.0; level 6.5: 330, 189, 133, 159, 175, 174, 172, 171, 172. Exact least squares agrees with every value.
- Noisy rows: each error is 15 to 30 thousand (+20, -25, +30, -15, +25, -30, +20, -20, +30, -25). RMSE on the fitted rows: 173.9, 70.8, 27.9, 19.0, 5.2, 0.0; on the held-back rows: 140.5, 97.7, 61.4, 31.1, 77.9, 67.4. The figure's 174, 71, 28, 19, 5, 0 and 141, 98, 61, 31, 78, 67 are right; "more than doubles at degree 5" is right.
- Figure coordinates for `data`, `line`, `curve`, `predict`, `resid` and `held` match the numbers on their scales. Answer 3 uses the rounded line from the question (451,699 and -151,699), which agrees with the exact 451,697 to within rounding.
