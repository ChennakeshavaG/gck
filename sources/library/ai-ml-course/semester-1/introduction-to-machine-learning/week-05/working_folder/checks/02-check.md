# Check: 02-lasso-elastic-net-and-choosing.md

Checked 2026-12-05 against transcript 00:27:30 to 00:38:38 and 00:43:00 to 00:50:30 (with
a few minutes either side), R slides 88 to 92, the week-05 topic map (section 02, Shared
terms), terms.md, the writer's brief, and post 01 as finished. Line numbers are those of
the post file.

## Numbers recomputed

Script: scratchpad `w5-02c/calc.py`. Every number below matches the post, its figures and
their aria-labels, unless a finding says otherwise.

| What | Recomputed | Post |
| --- | --- | --- |
| delivery fit, no penalty | theta0 10, theta1 4, theta2 1; predictions 15, 13, 7, 5 | yes |
| ridge, t/(1+lambda), lambda 1 | 2 and 0.5 | yes |
| lasso, move t by lambda, stop at 0, lambda 1 | 3 and 0 | yes |
| zero figure | ridge lowest at 0.5; lasso lowest at the corner 0; fit slope at 0 is 1 | yes (see F2) |
| pen and sign figures | curves and slopes on the stated scales | yes |
| steps figure | 0.5, 0.45, 0.405, 0.3645, 0.328, 0.295; lasso 0.5 down to 0 | yes |
| ten weights, lambda 1 | ridge halves; lasso 3, 0, -2, 0, 1, 0, 5, -0.5, 0, -4; four at 0 | yes |
| demo: smallest lambda keeping three | 3.0 (at 2.9 feature 3 is still -0.1); keeps 1, 7, 10; ridge divides by 4 | yes |
| elastic net, lambda 2 | r = 1: 1.33, 0.33; r = 0.5: 1.75, 0.25; r = 0: 3, 0 | yes |
| R 92, step 1 | predictions 1.55, 1.85, 1.10; errors -0.26, +0.63, -0.61; sums -0.24, -31.4, -11.65 | yes |
| R 92, step 1 weights | none 0.1793, 0.0477; ridge 0.1823, 0.0507; lasso 0.2793, 0.1477; theta0 5.0016 | yes |
| R 92, step 2 weights | none -35.47, -12.18; ridge -36.10, -12.40; lasso -55.87, -19.22 | yes |
| R 92, step 2 predictions | none 21.02, 20.54, 24.36; ridge 21.36, 20.85, 24.75; lasso 32.52, 31.04, 37.36 | "21 to 37" (see F4) |
| validation table, lasso lambda 1 | predictions 13, 13, 7, 7; every miss 1 | yes |
| lam figure, training MSE | 1, 3, 6, 11 at 0, 1, 2, 3 (1 + 2 lambda^2, then lambda^2 + 2) | yes, curve too |
| lam figure, held-back MSE | 3, 1, 2, 5; smooth minimum at exactly 1 | yes, curve too |
| all weights 0 | from lambda 4, flat at 10 | yes |
| Test yourself 1 and 2 | 2.5, -1, 0.2 and 4, -1, 0; -0.15 | yes |

figure-check: `prose: 2797 words; 9 figures; 1 demos`, inside the 2,800 aim. It flags
"Elastic net and its mix ratio" and "Choosing between L1 and L2" as having no visual.
plain-writing check: three question hits, all in Test yourself. No em or en dashes (the
figures use the minus sign U+2212). No mention of the lecture, the instructor, the class,
the slides or people. Canvas colours are hex, as the Atelier allows for the dark canvas.

## Wrong or imprecise facts

**F1. Line 310: the `l1_ratio` mapping holds only at the ends.** scikit-learn's
`ElasticNet` minimises (1/2n) SSE + alpha * l1_ratio * sum|theta| + (alpha/2) * (1 -
l1_ratio) * sum theta^2. Its lasso part has no 1/2, while the formula at line 294 (R slide
90) has (1 - r) lambda/2. So with `alpha` = lambda and `l1_ratio` = 1 - r, the ridge parts
agree and scikit-learn's lasso part is twice the post's. `l1_ratio=1` is lasso and
`l1_ratio=0` is ridge, as the post says, but `ElasticNet(alpha=2, l1_ratio=0.5)` does not
give the 1.75 and 0.25 of the table. Also, `alpha=0.1` is not tied to anything, and a
reader may read it as the table's lambda. Smallest fix: after "so it is 1 - r", add
"scikit-learn's `alpha` is lambda, and it writes the lasso part without the 1/2, so
between the ends its numbers differ from the formula above."

**F2. Line 533 (zero figure aria-label): the costs 0.25 and 0.5 leave out a constant.**
With theta1 held, the fit part as the van's weight changes is 0.5 + (theta2 - 1)^2 / 2: the
four training misses of 1 give a floor of 0.5. The figure draws (theta2 - 1)^2 / 2, lowest
at 0, which is fine for the shape, but "the cost is 0.25" and "0.5" are the parts that
depend on the van's weight, not the cost. Smallest fix: in the aria-label, say "the part of
the cost that changes with the van's weight", or drop the two cost values.

**F3. Line 82: how scikit-learn's `Lasso` reaches 0 is described loosely.** `Lasso` does
not take gradient steps. It uses coordinate descent: it solves for one weight at a time and
sets it to exactly 0 when the fit's pull on that weight is no more than lambda (the rule at
line 93). The effect the post describes is right. Smallest fix: "Library code such as
scikit-learn's `Lasso` solves for one weight at a time and sets it to exactly 0 when the
fit's pull is no stronger than lambda."

**F4. Line 353: "between 21 and 37".** The step-2 predictions run from 20.54 (no penalty,
patient 2) to 37.36 (lasso, patient 3). Smallest fix: "between about 20 and 37".

**F5. Line 386: `RidgeCV` does not split into k parts by default.** With no `cv` given it
uses an efficient leave-one-out search (each row held back in turn, so k is the number of
rows) over a given list of strengths (default 0.1, 1, 10). `LassoCV` uses 5 parts by
default and picks its own list. Both refit on all rows at the chosen strength, as the post
says. The sentence is not wrong; if wanted: "`LassoCV` uses 5 parts by default; `RidgeCV`
holds back one row at a time unless given `cv=5`."

## Where post 01 and post 02 disagree

**X1. The name "cross-validation".** Post 01 line 173 (prose line, the paragraph before the
lambda demo): "try several values and keep the one with the lowest error on rows held back
from training. That search, cross-validation, is in the post on lasso". Post 02 lines 368
and 386 call that search a validation set, and keep cross-validation for the k-part
version. Post 02 is the one that matches terms.md ("validation set", week-02/06) and the
standard use. Smallest fix, in post 01: "That search, and cross-validation, are in the post
on lasso linked above."

**X2. Ridge at a very large lambda.** Post 01 (the "A very large and a very small lambda"
section): "With a very large one, such as 10^10, the weights are forced to zero". Post 02
line 384: "ridge's coefficients come out close to 0 and lasso's exactly 0". Post 01 itself
says elsewhere that ridge never reaches exactly zero. Post 02 is right. Smallest fix, in
post 01: "the weights are forced almost to zero".

**X3. scikit-learn's `alpha` for ridge.** Post 01's aside "Two alphas" says `alpha` in
`Ridge(alpha=1.0)` is lambda. With the cost both posts use, (1/2n) SSE + (lambda/2) sum
theta^2, scikit-learn's `Ridge` minimises SSE + alpha sum theta^2, so its `alpha` is n times
lambda. For `Lasso` the two match exactly; for `ElasticNet` see F1. Post 02 leans on the
aside at lines 310 and 384. This is a post 01 point; one clause there would cover it ("for
`Ridge`, scikit-learn leaves out the 1/2n, so its `alpha` is n times lambda").

**X4. A plain-text post name.** Post 02 line 36: "(The gradient, and the full algorithm)".
Post 01 (L2 norm section): "(The gradient and the full algorithm)". The week-04 map title
is "The gradient, worked out, and the full algorithm". Pick one form for both.

Symbols agree: lambda, alpha as the learning rate, theta_j, d, n, x_j^(i), J(theta), the
same ridge cost and the same (1 - alpha lambda) step. The two posts use different running
examples (plants in 01, deliveries in 02); each is consistent inside itself.

**Repeats.** No long repeats. Two short overlaps: the ridge step "times 0.9, never reaches
0" (post 01's shrink figure and closing paragraph; post 02's steps figure and line 82), and
"a very large lambda flattens the model" (post 01's lambda section; post 02 line 384). Both
are one or two sentences in post 02 and serve its comparison with lasso; no change needed.

## Missing content

**M1. Lines 343 to 349: the step-2 table shows no inputs.** The trial's lesson is that
every worked table shows its inputs. Step 1 has them in the bp figure; step 2 gives only
the resulting weights, so the reader cannot check -35.47 or see why the weights swing. theta0
after step 2 is not given either (none 4.5937, ridge 4.5867, lasso 4.3604). Smallest fix:
one line before the table, for no penalty: "At the start of step 2 the predictions are
21.02, 20.54 and 24.36, the errors times diastolic add to 5,347.6, and the fit part is
-35.65"; and a theta0 column or a sentence for step 2.

**M2. Kept question 00:38:38 (more numerical examples) has no explicit place.** The answer
was that the slides have no more, and the demo has some. The post's demo and the ten-weight
figure cover the substance, so this may be fine as it is. If the owner wants it visible:
one sentence before the demo.

**M3. Kept question 00:47:17 is answered only by implication.** The student asked whether
lasso is applied to the test data to see which weights shrank; line 364 gives the correct
version ("The unseen rows only check the error"). It would be plainer to say it directly:
"The weights come from the training rows; scoring the test rows does not change them."

Everything else in the range is in the post: why L2 first (student's steep-slope answer
and the derivative reason), the sign function and both sign questions, elastic net and r,
the L1/L2 table (with the "irrelevant" correction), R 92 with diastolic and BMI only, the
degree-15 demo with 2 x 10^-7, feature 7 rising (with a correct reason), ridge never at 0,
lasso zeroing 7 to 11, the gene study with "not useless", and a very large `alpha`.

## The rest

**O1. Line 292: the elastic net formula comes before any picture.** figure-check flags the
section. The lambda = 2 table follows the formula. Smallest fix: move the table above the
formula, or add a small figure of the three r values as bars.

**O2. Lines 16, 34 and 60: theta0 is not penalised, said three times.** Smallest fix: drop
the clause at line 16 ("The intercept theta0 = 10 is never penalised, as in ridge.").

**O3. Lines 143 and 171: the demo's tap targets are small at 320 wide.** Buttons are 44
canvas units tall and the track band 42 units, about 37 px and 36 px when the 340-unit
canvas is drawn 288 px wide. Post 01's demos use 54 units for both, so a target stays 44
px. Smallest fix: `BH = 54` (with `BY = h - 60`) and a track band of 54 units, moving the
track and feature numbers up as needed.

**O4. Line 362: "about 22,000 genes".** Week-02/09 says 20,000 genes. Both are estimates
(about 20,000 protein-coding genes is the usual figure). Smallest fix: "about 20,000",
to match week-02/09.

**O5. Lines 310 and 384: `alpha` in code with no reminder that it is lambda.** A reader who
skipped post 01 may read it as the learning rate. Smallest fix: "a very large `alpha` (the
code's name for lambda)".

**O6. Line 384: "mean squared error" with no link.** terms.md places it in week-03/10,
which the post links at line 34 for the cost. Optional: link it here or add "(the squared
misses averaged)".

Order of terms otherwise holds: sparse, L1 norm, sign function, hyperparameter,
validation set, cross-validation and feature selection are each explained or linked where
first used, with the words of terms.md and Shared terms. All links point to week 2 and 3
posts on disk, week-04/08, or week-05/01.
