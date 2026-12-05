# Check: 03-gradient-descent.md

Checked against transcript 00:36:52 to 00:41:36 and 00:46:30 to 01:03:00 (Parts 2 end, 3 and
4 start), R slides 29, 30 and 35 to 48, topic map section 03 and Shared terms, terms.md,
posts 01, 02 and 07 of week 4, and the scikit-learn page for `SGDRegressor` (version 1.9.1).

## Numbers recomputed (scripts in the scratchpad): all correct

- **The data.** x = 1..5 km, y = 4, 3, 7, 11, 10 minutes, the same five deliveries as post 01
  (line 18, figure `lines`), post 02 (figure of X and y, demo `ys`) and post 07 (line 9). Best
  line 1 + 2x with J = 1 (post 01 line 329, post 02 line 182, post 07 line 9). Flat line at 7:
  J = 5 (post 02 line 100). All agree with the post.
- **Cost along lines through (3, 7).** Gaps 3 - 2t, 4 - t, 0, t - 4, 2t - 3; SSE = 10t^2 - 40t + 50;
  J = SSE/10 = (t - 2)^2 + 1, slope 2(t - 2). Without the half: 2(t - 2)^2 + 2, slope 4(t - 2),
  lowest value 2 (= post 07's MSE of 2). Lines 20 and 57 correct.
- **Three steps at rate 0.25** (with the half, as the post defines J): 0 -> 1 -> 1.5 -> 1.75,
  slopes of J -4, -2, -1, J 5 -> 2 -> 1.25 -> 1.0625, step widths 1, 0.5, 0.25. Line 76 and
  figure `steps` correct. Without the half the same rate would land on 2 in one step
  (0 - 0.25 x (-8) = 2); the post does not use that version anywhere, so no clash.
- **Rate 0.05:** after 10 steps t = 1.3026, J = 1.486 (post: 1.30, 1.49). **Rate 0.25:** after 10
  steps t = 1.998, J = 1.000004 (post: 1.00). **Rate 1.1:** t = 4.4, -0.88, 5.456; J = 5, 6.76,
  9.294, 12.944 (post: 6.76, 9.29, 12.9; slopes 4.4, -0.88, 5.46). Lines 125 to 127 and 149,
  figures `rates` and `fits` correct.
- **Borders.** Update gives t - 2 -> (1 - 2 alpha)(t - 2). Below 0.5: factor in (0, 1), stops
  short. 0.5: factor 0, lands on 2 (line 428). 0.5 to 1: factor in (-1, 0), overshoots, lower.
  1: factor -1, 0 <-> 4 at J = 5 for ever. Above 1: |factor| > 1, diverges. "A steeper curve has
  smaller borders": for J = c(t - 2)^2 the border is 1/c. Table at line 131 correct.
- **Two-parameter path at rate 0.1 from (10, -1).** Start J = 10 (gaps 5, 5, 0, -5, -5).
  Step 1: (10, -0.4) (the theta_0 gradient is 0 at the start, so the first step is straight up,
  as figure `map` draws it). theta_1 crosses 0 at step 14. Step 20: (7.49, 0.20), J 4.84.
  Step 60: (4.28, 1.09), J 1.98. Step 300: (1.055, 1.985), J 1.0003. Line 108 correct.
  The narrow valley is real: the Hessian [[1, 3], [3, 11]] has eigenvalues 11.8 and 0.17.
- **Stopping, epsilon 0.01, rate 0.25.** Falls 3, 0.75, 0.1875, 0.0469, 0.0117, 0.0029: step 5
  still falls by more than 0.01, step 6 by 0.003. Line 441 and figure `stop` correct.
- **Test yourself.** Q1: 3 (J 2), 2.5 (J 1.25). Q2: 3, 1.5, 2.25, slopes -4, +2, -1. Q4: falls
  3, 0.75, 0.1875, 0.047, stops at step 4. All answers correct.
- **Figures.** Coordinates read back from the SVG for every plotted point: start (tangent of
  slope -4 through (0, 5)), half (both curves), steps, minus (tangents of slope -2 and +2 through
  (1, 2) and (3, 2)), map (lines, path points at steps 20, 60, 300, and one point on each ring
  gives J = 2, 5, 10), rates (crosses and the arrow towards (5.456, 12.94)), fits (lines through
  (3, 7), clipped correctly), stop. No figure contradicts the prose.
- **Demo.** J = (t - 2)^2 + 1, slope 2(t - 2), update t - rate x slope, start t = 0, rates 0.05
  to 1.2 in steps of 0.05. Rate 0.5 reaches 2 in one step; 0.55 to 0.95 jump past and settle;
  1.0 gives exactly 4 and J = 5 (the "same height" message fires, since the arithmetic is exact);
  1.05 is the smallest rate on the track that makes J grow. Line 151's three tasks all have
  answers on the track. Line drawn through (3, 7) correctly.
- **scikit-learn claim (line 140).** Correct. `SGDRegressor` has `eta0`, "The initial learning
  rate for the 'constant', 'invscaling' or 'adaptive' schedules", default 0.01; the default
  schedule `invscaling` lowers the rate from there, so "default starting rate" is the right
  wording. See finding 6 on the name `alpha`.

The map's correction (theta_0 about 250, line 114) is in. The added items (fog, alpha as a
hyperparameter with a link, steps that shrink by themselves) are in.

## Findings

### Facts (none is a wrong number)

1. **Line 443, convergence.** "Reaching that point is called **convergence**." Line 437 has
   just said the walk "never arrives", and line 129 already defines converging as settling at
   the lowest point. The change in cost falling under epsilon is the test that stands in for
   convergence, not convergence itself. Source: transcript 01:02:12 (epsilon is the threshold
   at which one stops); slide 44 "Repeat until convergence". Fix: "Stopping there is taken as
   convergence: the walk has settled close enough to the lowest point." and drop the second bold.
2. **Line 428, "with more than one parameter, no single rate does it for all of them."** Too
   absolute. One rate lands on the minimum in one step whenever the cost is equally curved in
   every direction (for example after suitable scaling); it fails for the deliveries because
   their two curvatures differ about seventy-fold. Fix: "in general no single rate does it".
3. **Line 131, row "between 0.5 and 1".** At exactly 0.5 there is no overshoot (line 428 says
   so). Fix: "above 0.5, below 1", or add a row "exactly 0.5 | lands on the bottom | done in one
   step".

### Missing content

None of substance. Every heading and kept question of the map's section is in: thetas as
beta and w (line 9, 00:36:52), the half and its derivative (00:37:55 to 00:39:34), the minimum
value and "only the slope matters" (line 59, 00:40:34), the random start as bottleneck and as
a check (lines 24 and 31, 00:48:54), inside or outside (line 99, 00:49:56), theta_1 not zero at
the centre (line 112, 00:52:16), the 1.73 example (line 95, 00:54:24), alpha as hyperparameter
and step size (00:55:28 to 00:56:29), the repeated step-size question with both answers (line
118, 00:57:18 to 00:58:19), Goldilocks and 0.01 (00:58:19, 01:00:49), trial over several rates
(00:59:21), slides 47 and 48, and the three stopping rules (01:01:10 to 01:02:12). The student
data (CGPA) example at 00:46:30 to 00:48:54 is in post 01 ("What this is for on real data"),
which is the right place.

4. **Small gap, 00:59:21.** "Someone who only uses the libraries may not know which steps happen
   behind them" is reduced to "inside a library" (line 7). Optional fix: add to line 7 "and a
   library hides the steps, which is why they are worth knowing."

### Order of terms and links

5. **Line 50, the partial derivative sign.** $\partial J / \partial \theta$ is used here, and
   only explained at line 78 ("the slope of J when only theta_j changes"). Fix: at line 46 add
   "($\partial$ marks the slope of J when one parameter changes and the others stay fixed;
   below it gets a fuller line)", or move line 78's sentence up.
6. **Line 140, `SGDRegressor`.** The post writes the learning rate as alpha, and scikit-learn's
   `SGDRegressor` also has a parameter named `alpha`, which is the regularization strength, not
   the learning rate. A reader who opens the library will set the wrong one. Fix: "the default
   starting rate of scikit-learn's `SGDRegressor` (its `eta0`; its `alpha` is something else)".
7. **Line 110, feature scaling.** A term from week 3 (terms.md: week-03/06-feature-scaling),
   with no link or reminder. Fix: link "Feature scaling" to
   `/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/`.
8. **Line 110, "(the same later post)".** It points back to line 55, three sections earlier.
   Fix: name it: "(the post The gradient, worked out, and the full algorithm)".
9. **Line 439, accuracy and classifier.** Used without reminder or link (terms.md:
   week-01/03 and week-01/05). Low. Fix: link "accuracy" to week-01/03-when-the-data-is-wrong.
10. **Line 440, epoch.** Shared terms give "epoch" to post 06; the post defines it in one
    sentence because it needs it here. That is reasonable while 06 is unwritten; when 06 is
    written, one of the two should become a reminder.

All seven links resolve to posts that exist and are in the allowed list.

### Repeats of what post 01 or 02 owns

Nothing is explained at length. Three short repeats, each one to three sentences:
- Line 9 (theta also beta, w, coefficients, weights) repeats post 01 line 320. The transcript
  puts it in this post's range (00:36:52), so keeping one line is fine.
- Line 31 (several valleys against a convex cost) restates post 01's "Local and global minima"
  and "Why a convex cost is good news". Optional: add a link to post 01 there.
- Line 46 (derivative of u^2 is 2u) repeats post 01 line 49 in one clause. Fine as a reminder.
Line 20 handles J and its slope well: it states them and points to post 01 for the working.

### The reader

11. **Lines 125 and 140, 0.05.** The same rate is "too small" at line 125 and "another" common
    first try at line 140. Line 138 explains that borders depend on the curve, but the two
    lines are far apart. Fix at line 140: "0.05 is another (too small for the deliveries, whose
    curve is gentle)".
12. **Line 57, the half and the learning rate.** The half also halves every slope, so with the
    same alpha each step is half as long; the borders in the table would be 0.25 and 0.5
    without it. Not wrong as written, but a reader may conclude the half changes nothing for
    gradient descent. Optional fix: "It also halves the slope, so the learning rates in this
    post assume the half."
13. **Line 151, demo.** Changing the rate restarts the walk from the flat line (code line 192),
    which the prose does not say. Fix: add "A new rate starts the walk again."

### Trial lessons and rules

- One whole-number data set throughout; the house example is one sentence (line 114). Picture
  before formula in every section. Notation $y^{(i)}$, $\hat{y}$, $\theta_0$, $\theta_1$, $\alpha$,
  $\epsilon$ as in week 3. No "week 3" or "last week". Prose 2,798 words on figure-check's line
  (limit about 2,800): at the limit.
- No mention of the lecture, instructor, class or slides; no names; no exam matters; no em or
  en dashes; no "not just X, it's Y"; questions only in Test yourself (plain-writing check: two
  hits, both lines 457 and 458 in Test yourself).
- The demo writes hex colours (line 175). This is the site's convention for canvas demos (the
  canvas stays dark in both themes, atelier/04-blocks.md line 73; the approved week-02/09 does
  the same), so it is not a finding. Figures use tokens only.
- figure-check gives only "?" notes on label length (13 labels of 19 to 24 characters, the
  worked sums such as "1.5 − 0.25 × (−1) = 1.75" and the panel titles); no "!" lines.
