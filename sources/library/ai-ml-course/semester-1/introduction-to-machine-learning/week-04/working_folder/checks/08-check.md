# Check: 08-polynomial-regression-and-basis-functions.md

Checked against transcript 01:46:00 to 02:00:00, R slides 68 to 72, the topic map's section
"## 08" and "Shared terms", terms.md, and the writer's brief. Every fit was recomputed
with exact fractions (normal equations solved in rational numbers), and the demo's own
`fit` and `predict` were run in node for degrees 0 to 9.

## What was recomputed and agrees

- Data: hours 1 to 10, depths 6, 7, 9, 8, 6, 3, 2, 1, 3, 5. Mean 5, total sum of squares 64.
- SSE by degree: 64, 34.90, 34.14, 3.11, 3.11, 0.85, 0.66, 0.39, 0.33, 0. The post's 64,
  34.9, 34.1, 3.1 and 0 are right, and "the SSE never rises" is right.
- Straight line: theta = (8.267, -0.594). Seven residuals are above 1.5 m (caption, line 13).
  The readings at hours 3 to 5 are above the line and those at hours 6 to 8 are below it
  (line 18). Residuals at hours 2 and 9 are -0.08 and +0.08 (line 42).
- Cubic: theta = (0.5, 6.6171, -1.6160, 0.1002). Largest residual 1.07, and no residual is
  0 ("within about 1 m", "through none exactly", line 43).
- Prediction at hour 9.5: cubic 3.459 (miss 0.54), degree 9 8.084 (miss 4.08) (lines 60, 63).
- Hour-5 reading changed to 7: cubic 3.46 to 3.43, degree 9 8.1 to 10.68 (line 66).
- Misses on the new reading by degree: 1.00, 1.38, 1.08, 0.54, 0.54, 0.13, 0.17, 0.37,
  0.84, 4.08. Below 1 m from degree 3 to degree 8 (line 417).
- Line 150: 8.06 with the rounded parameters (8.07 unrounded), so "about 8.1" holds.
- Answer 1 (8.48, residual 0.52) is right for the theta given in the question. Answer 3
  (3 + log x), answer 5 (MSE 6.4 and 0.31, R-squared 0 and 0.951) are right.
- The demo's numbers match the exact values at every degree. Scaling hours onto -1 to 1
  before taking powers does not change the fit, because the same polynomials result.
- Figure coordinates: every dot, the line in `tide`, all four curves in `four`, both
  curves and the miss bar in `new`, both panels of `log` (2 + 2 log x), the `cols` table
  and the `basis` curves (Gaussian width s = 0.2, centres -0.6, 0 and 0.6) match the data.

## Wrong facts

1. **Line 49: the printed cubic does not reproduce the post's own predictions.** Rounding
   theta_3 from 0.1002 to 0.1 matters at large x, because it multiplies x³. With the printed
   parameters the prediction at hour 9.5 is 2.92 (the post says 3.5), and at hour 10 it
   is 4.7 (the true fit gives 5.27). A reader who checks the `new` figure with this
   equation gets a different number. Source: recompute above. Smallest fix: print
   $0.5 + 6.617x - 1.616x^2 + 0.1002x^3$, or add "(predictions in this post use the
   unrounded values)". If the parameters change, update line 150, line 429 and answer 1
   to match (answer 1 becomes 8.51, residual 0.49).

2. **Line 96: "Both are in Feature engineering, binning and encoding" is wrong for the
   interaction.** That post (week-03/07) covers one hot encoding but never mentions
   interactions or a product of two columns. Smallest fix: "The fourth row is one hot
   encoding, in [Feature engineering, binning and encoding](...week-03/07...). The fifth is
   an interaction between variables: a column made by multiplying two others, so that the
   effect of $x_1$ can depend on the value of $x_2$." Optionally link feature construction,
   [Data pre-processing: the whole picture](.../week-03/02-data-pre-processing-the-whole-picture/).

3. **Line 548, aria-label of `new`: "swings up to 8.1 metres between hours 9 and 10".** The
   degree 9 curve peaks at 9.2 m (at hour 9.7) between hours 9 and 10. 8.1 m is its value
   at hour 9.5. Smallest fix: "predicts 8.1 metres at hour 9.5, a miss of 4.1".

## Missing content

4. **Line 117: the salaries of the experience example are left out.** R slides 70 and 71
   give salaries 2, 3, 4, 5, 6 lakhs beside years 1 to 5 and x² 1 to 25 (01:57:00). The
   owner wants every number in the range in the post. Smallest fix: add "and salaries of
   2 to 6 lakhs". If added, note that these salaries lie on a straight line in x, so the
   example shows how a column is made and does not show squaring helping.

5. **Lines 88 to 94: "Basis expansions" from R slide 70 is not in the table.** It is
   listed on the slide as its own kind of input, with "onehot coding" inked under it
   (01:53:24 to 01:55:30). The post's basis function section covers the idea, so one
   phrase is enough: for example, add to the "Several powers" row "(a basis expansion)".

6. **01:49:00, the earlier quadratic example.** The transcript recalls an example where a
   quadratic curve fitted the data better than a straight line. week-03/09 has that
   quadratic. Smallest fix: one clause at line 7, "as the quadratic in [Linear regression:
   the setup] showed".

## Order of terms and links

7. **Line 41: "least squares" is used without explanation.** week-03/10 line 344 defines
   it. Smallest fix: at line 18, "...the smallest sum of squared errors (SSE) that a
   straight line can have on these readings, the least squares line ([The cost
   function](...))".

8. **Line 69: overfitting is defined and linked only to post 09.** terms.md says
   week-02/05 explains it first. Smallest fix: also link
   [Instance-based and model-based learning](.../week-02/05-instance-based-and-model-based-learning/)
   at "That is overfitting".

9. **Line 73: "data pre-processing" and "feature transformation" appear without links.**
   terms.md gives week-03/02 and week-03/07. Smallest fix: link each where it first appears.

10. **Line 96: "one-hot encoding" is spelled differently from week-03/07, which writes "one
    hot encoding".** Smallest fix: drop the hyphen.

## The reader

11. **Line 115: in $\phi_j(x) = x_j$ the j means something new.** One sentence earlier, x
    was a single hour and $x^j$ was a power. Here $x_j$ is feature j of a row with
    several features. Smallest fix: "Plain linear regression with $d$ features $x_1$ to
    $x_d$ is its simplest case, $\phi_j(x) = x_j$: ...".

12. **Line 115: "also called the bias".** This is correct (terms.md, week-02/05). But
    post 09 uses "bias" for something different, and a reader may join the two. Smallest
    fix: add "(a different sense from the bias of [Bias, variance and overfitting])".

13. **Line 417: the demo shows two things the prose does not prepare the reader for.**
    Degree 4 gives exactly the same SSE and miss as degree 3 (3.11 and 0.54), because the
    fitted x⁴ term comes out at almost 0. The miss on the new reading is smallest at
    degree 5 (0.13), not at degree 3. A reader may think the demo is broken, or doubt the
    choice of degree 3. Smallest fix: "Degree 4 gives the same curve as degree 3 on this
    data. The miss is smallest at degree 5, 0.13 m; one new reading is too few to choose
    a degree by..."

14. **Line 439, answer 2.** The question asks why ten readings "taken at ten different
    hours" can always be fitted. The answer leaves out that different hours are what
    make the ten equations solvable. Smallest fix: "...ten equations in ten unknowns. When
    the hours are all different, these equations have exactly one solution."

## The trial's lessons

15. **Lines 24 to 26: the formula comes before the picture.** The polynomial formula
    appears before any curve has been drawn. The `tide` figure shows only the line, and
    the `four` figure comes at line 36. Smallest fix: move the "four" figure and its
    paragraph to before the formula, or move the formula to after the figure.

16. **Length.** figure-check gives `prose: 2857 words`. The brief aims for 2,800 or less on
    that line. Cut about 60 words. Candidates: line 67 (reason 3 repeats line 30), and
    line 52, which restates the bullets above it.

17. **Data sets.** Besides the tide readings there are the index lookups (line 75), the
    years of experience (line 117) and the column in Test yourself 3. The log example
    needs data of another shape, and the experience example comes from the slide, so each
    has a reason. Noted only.

## Rules

No breaks found. There are no em or en dashes; the two "−" signs (lines 122, 715) are
minus signs. There is no mention of the lecture, the instructor, the class, the slides, or
any names. The only questions are in "Test yourself". The figures use tokens only. The
demo's hex colours follow the Atelier rule that canvas demos choose their colours for a
dark canvas.

## Coverage confirmed

Every heading in the map's section is present. The kept question (01:56:15, do log and
exponential transforms lower the degree) is answered at line 84. The correction (the
degree 3 equation is cubic) is made. The addition (linear in the parameters, so the
closed form and gradient descent still work) is at lines 145 to 162. All four map tools
and the demo are built. Also covered: the "approximate or exact" question (01:52:04)
leading to complexity and retraining, minimising J without driving it to 0, transforming
only the inputs, trial and error checked with the evaluation measures, phi_0 = 1 as the
bias, applying a sigmoid to the whole column, and global against local basis functions.
