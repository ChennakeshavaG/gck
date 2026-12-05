# Check of 05-ridge-and-lasso-in-practice.md

Checked against: transcript 00:25:00 to 00:26:30, 01:07:00 to 01:20:00, 01:22:53, 01:40:08
to 01:41:41; W slides 16 and 25; lab.md notebook 3 cells 9 to 12; week 3 slides 84, 88, 89
and 90; week 5 posts 01 and 02; terms.md; post 04 of this folder.

Scripts (pure Python, no scikit-learn on this machine):
`/private/tmp/claude-502/-Users-keshava-13944--claude-spares-spare-9MTktF/cc4af1d9-b767-4881-913e-ad18afe55c10/scratchpad/c05/six.py` (six companies: exact ridge closed form with
fractions, lasso by coordinate descent), `.../c05/poly.py` (a line-by-line copy of
scikit-learn's Lasso coordinate descent, duality-gap test included, plus exact ridge on the
ten position levels), `.../c05/inv.py` (correlations and scale of the power columns).

## 1. Lambda and scikit-learn's `alpha`: the exact relation

Costs as printed on the week 3 slides:

- Ridge (slides 84, 88): $J = \frac{1}{2n}\,\text{SSE} + \frac{\lambda}{2}\sum_{j\ge1}\theta_j^2$
- Lasso (slide 89): $J = \frac{1}{2n}\,\text{SSE} + \lambda\sum_{j\ge1}|\theta_j|$

scikit-learn's documented objectives:

- `Ridge`: $\text{SSE} + \alpha\lVert w\rVert_2^2$
- `Lasso`: $\frac{1}{2n}\,\text{SSE} + \alpha\lVert w\rVert_1$

Multiplying a cost by a positive number does not move its minimum. Multiply the ridge cost
by $2n$: $\text{SSE} + n\lambda\sum\theta_j^2$. So **`Ridge` alpha $= n\lambda$**. The
lasso costs are identical term for term, so **`Lasso` alpha $= \lambda$**. Neither side
penalises the intercept (scikit-learn centres the data when `fit_intercept=True`), so the
match is complete. $n$ is the number of rows the model is fitted on: the training rows, and
inside cross-validation the rows of each training fold.

For completeness, elastic net (slide 90 and week 5 post 02, mix ratio $r$) against
`ElasticNet` ($\frac{1}{2n}\text{SSE} + \alpha\rho\lVert w\rVert_1 + \frac{\alpha(1-\rho)}{2}\lVert w\rVert_2^2$):
$\alpha = \lambda(1+r)/2$ and `l1_ratio` $\rho = (1-r)/(1+r)$. They agree at the ends only,
as week 5 post 02 line 308 says.

**Post 05 is right** on both (lines 59 and 239), and `Ridge(alpha=6)` is $\lambda = 1$ on
six rows. Its explanation skips one step (finding 6 below).

**Week 5 post 01, aside "Two alphas" (line 365):** right for `Ridge`, the class it names.
But it says "scikit-learn writes the cost without the $1/2n$ in front, so its `alpha`
matches $\lambda$ times the number of rows", which a reader will carry over to `Lasso`,
where it is false. Smallest fix: "scikit-learn's `Ridge` writes the cost without the $1/2n$
in front, so its `alpha` matches $\lambda$ times the number of rows; `Lasso` keeps the
$1/2n$, so there `alpha` is $\lambda$ itself." Week 5 post 02 never states the lasso
relation (line 380 only calls `alpha` "scikit-learn's name for $\lambda$"), so it does not
disagree.

## 2. The numbers: all recomputed, none differs

Six companies (all exact):

- Means 20, 30,000, 10; standard deviations 6, 3,000, 3 (divided by $n$, as
  `StandardScaler` does). All 18 scaled values in the `scale` figure match.
- The three columns are exactly uncorrelated: on the scaled columns $X^TX = 6I$. That is
  why the shortcuts in the post hold: ridge keeps $6/(6+\alpha)$ of each coefficient, and
  lasso moves each one $\alpha$ towards zero (soft thresholding).
- Plain fit 8, 6, 1, intercept 50. Ridge: alpha 0.1 gives 7.8689, 5.9016, 0.9836 (figure
  7.87, 5.90, 0.98); alpha 6 gives 4, 3, 0.5; alpha 12 gives 2.667, 2, 0.333; alpha 600
  gives 0.0792, 0.0594, 0.0099 (figure 0.08, 0.06, 0.01). Intercept 50 every time.
- Lasso by coordinate descent to convergence: alpha 1 gives 7, 5, 0; alpha 2 gives 6, 4, 0;
  alpha 6 gives 2, 0, 0; alpha 8 gives 0, 0, 0.
- Unscaled plain coefficients 1.333, 0.002, 0.333. Share kept by `Ridge(alpha=6)` on the
  recorded columns: 97.3%, 99.99999%, 90.0% (figure 97%, 100%, 90%).
- Penalty sums 101 and 15. Plain predictions 35, 46, 46, 55, 68, 50; residuals $-2$, 1, 2,
  0, $-1$, 0; SSE 10; RMSE 1.291. Test question 2: 64, 57, 62. Test question 3: marketing
  in thousands gives a plain coefficient of 2, and `Ridge(alpha=6)` then keeps 90% of it
  instead of almost 100%.
- Every bar length and square side in the `cost`, `units`, `ridge` and `lasso` figures is
  in proportion to its value.

Ten position levels (the copy of scikit-learn's algorithm reproduces the notebook's stored
output exactly, which confirms the copy):

- `Lasso(alpha=0.1)`, 1,000 rounds, recorded columns: prediction 136,029.2956, duality gap
  5.088e+09, tolerance 8.066e+07, not converged. Gap / tolerance = 63.1.
- Run to the end: 376,749 rounds (post: about 377,000), prediction 158,861.09 (post:
  158,861). Plain degree 4 fit: 158,862.45.
- Scaled, alpha 0.1: 222,017 rounds (post: about 222,000). Scaled, alpha 1,000: 243 rounds
  (post: 243), well under 1,000, so `max_iter=10000` in the code at line 167 is not needed,
  though it does no harm.
- `Ridge(alpha=0.1)`, recorded columns, exact: 149,764.3457.
- The round counts are not stored outputs. They come from the coordinate descent loop as
  scikit-learn has long written it; a later release that changes the loop or its stopping
  test would give other counts. "About" covers this.

## 3. Findings, most important first

### Wrong or inexact facts

1. **Line 217 and the code at 219 to 230: the model is not loaded once.** The prose says "A
   serving program loads the file once and calls `predict` for each request", then shows a
   Streamlit script. Streamlit runs the whole script again from the top every time a widget
   changes, so this `joblib.load` runs on every input. Source: standard Streamlit
   behaviour. Smallest fix: load through a cached function,
   `@st.cache_resource` above `def load_model(): return joblib.load("profit_model.joblib")`,
   then `model = load_model()`, with one sentence that the decorator keeps the loaded model
   between reruns.

2. **Lines 140 and 170: `poly_regs` is not defined anywhere in the posts.** It is the
   notebook's name. Post 04 creates the same object as `powers`
   (`powers = PolynomialFeatures(degree=4)`, post 04 line 102) and uses
   `powers.transform([[6.5]])`. Smallest fix: write `powers` in both places, and say once
   that `x_poly` and `powers` are those of the polynomial post.

3. **Line 147: the warning comes from `fit`, not with the prediction.** "With the prediction
   comes a `ConvergenceWarning`" places it on the wrong call; scikit-learn raises it in
   `Lasso.fit`. The notebook shows both in one cell's output, which explains the slip
   (lab.md, cell 11). Smallest fix: "`fit` also prints a `ConvergenceWarning`".

4. **Line 79 and the `scale` figure: which standard deviation.** The figure's 6, 3,000 and 3
   divide by $n$, as `StandardScaler` does. A reader checking by hand with pandas `.std()`,
   or with the $n - 1$ form, gets 6.57, 3,286 and 3.29, and none of the later numbers come
   out. Smallest fix, at line 79: "`StandardScaler` divides by $n$, not $n - 1$, when it
   computes the standard deviation."

5. **Line 85 caption: "marketing, in dollars, is not shrunk at all".** It keeps 99.99999%.
   Smallest fix: "is hardly shrunk".

6. **Line 59: the reason given for `alpha` = $\lambda n$ skips a step.** It says only that
   `Ridge` leaves out the $1/2n$. Leaving out $1/2n$ alone would give $2n \cdot \lambda/2$;
   the reader has to see the $\lambda/2$ too. Smallest fix: "Multiply the ridge post's cost
   by $2n$: the squared errors lose their $1/2n$, and $\lambda/2$ becomes $n\lambda$. So
   `Ridge`'s `alpha` is $\lambda$ times the number of rows it is fitted on."

7. **Lines 4 and 9: "with one setting, `alpha`".** The post itself later uses `max_iter`
   (lines 131, 167). Smallest fix: "one main setting".

8. **Lines 111 and 182: `Ridge` "always finishes" / "directly".** True of the default
   solver on a dense table (Cholesky). Other `Ridge` solvers (`sag`, `saga`, `sparse_cg`,
   `lbfgs`) are loops with `max_iter` and `tol`. Smallest fix: "with its default solver,
   `Ridge` computes its answer directly".

9. **Line 131: "Lasso has no direct formula".** Line 127 has just given one (move each
   coefficient towards zero by `alpha`) for these uncorrelated columns. Smallest fix: "Lasso
   has no direct formula in general".

10. **Line 129: a phone number column "gets a zero from lasso".** Only once `alpha` is
    larger than the chance link between that column and the target. Smallest fix: "usually
    gets a zero from lasso".

### Missing content

11. **Line 189 onwards, the steps: the first spoken step is missing.** The answer at
    01:16:44 lists importing the packages and modules first, then loading. The figure and
    answer 6 start at "Load the file". Smallest fix: one sentence before the figure ("The
    script starts by importing the libraries; then:") or a first box.

12. **Streamlit is not part of scikit-learn.** Line 196 says there is nothing more to
    install, which is right for `Ridge`, `Lasso` and `StandardScaler`; Streamlit
    (01:41:01) has to be installed (`pip install streamlit`). Smallest fix: half a sentence
    at line 232.

13. **00:25:02, how linear and polynomial forms differ** ($aX + b$ against
    $aX + bX^2 + cX^3$). The map gives 00:25:00 to 00:26:00 to this post, but this question
    is about post 04's topic. It is in neither post as a question (a search of post 04
    found no such passage). Owner to decide where it goes; post 04 is the natural home.

14. **Map plan, not met on purpose:** the map asked for Ridge and Lasso code on the 50
    companies data. The post uses six made-up companies instead, which follows the trial's
    lesson of one whole-number data set. No fix needed; the owner should know.

### Terms, agreement with week 5, the reader

15. **Line 196: EDA is explained again without a link.** terms.md gives its first post as
    week-01/03 (`03-when-the-data-is-wrong`). Smallest fix: link "exploratory data
    analysis (EDA)" to that post.

16. **Names against week 5 posts 01 and 02.** Week 5 calls $\lambda$ the **regularization
    strength** (post 01 line 361, in bold) and calls $\theta_j$ weights; post 05 says
    "penalty strength" (table at line 52) and "coefficients" throughout, and never says the
    two words name the same thing. Smallest fix: table cell "regularization strength", and
    at line 42 "$\theta_j$ is the coefficient (the weight, in the ridge and lasso posts) of
    feature $j$".

17. **Line 135: "The columns $x$ to $x^4$".** `x_poly` also holds the column of ones (post
    04 lines 108 to 109). It does no harm (centring turns it into zeros), but the sentence
    contradicts post 04. Smallest fix: "The columns 1, $x$, ..., $x^4$".

18. **`steps` figure (line 191) and answer 6:** "Fit the model" comes before "Choose alpha
    by cross-validation". Cross-validation fits many models on the training rows and the
    chosen one is fitted again on all of them, so the order reads backwards. Smallest fix:
    one box "Choose alpha by cross-validation, then fit", or swap the two boxes.

19. **Line 200: adjusted R-squared** "lowered a little for every feature added" is loose:
    the amount depends on the number of rows and on how much R-squared the feature adds.
    Smallest fix: "R-squared adjusted for the number of features, so that it rises only when
    a new feature improves the fit by more than chance would".

20. **Answer 3 (line 257):** the reason given ("a larger coefficient costs more") is the
    intuition; the numbers would make it checkable. Smallest fix: add "`Ridge(alpha=6)` now
    keeps 90% of it instead of almost all".

21. **Line 185, `ElasticNet` with `l1_ratio=0`:** scikit-learn's documentation advises
    `Ridge` for that case, as the solver is not reliable for `l1_ratio` near 0. Optional
    half sentence; not wrong as written.

### Rules and the trial's lessons

22. No mention of the lecture, the instructor, the class or the slides; no names, no exam
    or course administration; no em or en dashes; no rhetorical questions in the prose; no
    "not just X, it's Y". `plain-writing` check: no hits. The minus sign in the caption at
    line 65 is U+2212, not a dash.
23. Figures use tokens only (`var(--muted)`, `var(--accent)`, fill opacity as a number).
    Ids and classes start with the figure's name.
24. Picture before formula: the `cost` figure comes before the formulas. Worked tables show
    their inputs (`data` and `scale`). Notation $y^{(i)}$, $\hat{y}^{(i)}$, $\theta_j$,
    $\lambda$, $\alpha$ as in week 3.
25. A second data set (the ten position levels, with decimals) appears in the convergence
    section. It is needed to show the notebook's own warning, so this is noted and not
    marked as a fault.
26. Length: figure-check reports `prose: 2795 words`, at the 2,800 limit. Its "?" lines:
    four sections without a visual ("Why regularize", "Lambda in the formulas", "When Lasso
    warns", "Ridge or Lasso"), and labels over 16 characters in six figures.
27. Every link targets a post of weeks 2 to 5 or of this folder that is in the writer's
    list, and every target file exists.

## Checked and correct

The two cost formulas as scikit-learn writes them (lines 37 to 38); intercept not
penalised; LASSO spelled out; L1 and L2; shrinkage and lower variance (W slide 25); the four
ranges of the setting (01:12:17); the notebook's predictions and warning text (lab.md cell
11); gap as an upper bound on how far the cost is from its minimum; the three remedies the
warning suggests; `fit_transform` and `transform`, `mean_` and `scale_`; `coef_` and
`intercept_`; `max_iter` default 1,000; `ElasticNet` `l1_ratio` ends; `RidgeCV` and
`LassoCV`; `joblib` installed with scikit-learn, `joblib.dump` and `joblib.load`;
`st.number_input`, `st.write`, `streamlit run app.py`; the API answer (01:41:41); the
regularization-removes-features remark corrected for ridge (01:22:53); MSE, MAE, RMSE,
R-squared, adjusted R-squared and stepwise regression (W slide 16); the learning rate is
not an argument of either class.
