# Check: 12-gradient-descent-derived-in-full.md

Checked against the topic map's "Going deeper" and section 12, "Shared terms", transcript
00:36:52 to 00:41:36 and 00:53:35 to 01:09:54, R slides 29, 30 and 44 to 51, and week-04
posts 03, 04, 06 and 11. Length is not reported (the owner asked for a long post). All 1,678
lines were read, figure code and demo code included. Every number was recomputed by script
(scratchpad `c12/check.py` and `c12/paths.py`); the contour curves of `arrow` and the curve of
`after` were parsed from the SVG and measured point by point.

Every line of every derivation follows from the line before by the rule it names, and every
rule is stated correctly. The findings below are the exceptions: one general statement that
is false for part of its range, one claim about cost that is false in general, and places
where a reader could stall.

## What was recomputed and agrees

- Data and lines: errors of 2 + x are -1, 1, -2, -5, -3; row costs 0.5, 0.5, 2, 12.5, 4.5, sum
  20, J = 4; best line (1, 2) with errors -1, 2, 0, -2, 1 (both sums 0) and J = 1.
- One row (4 km): prediction 6, error -5, row cost 12.5; slopes -5 and -20; finite steps
  12.45005 (-4.995) and 12.3008 (-19.92). Refresher checks 6.01, 12.02, 9, 3.005, 24.09, 11.01.
- All rows: sums -10 and -40, gradient (-2, -8); J(2.01, 1) = 3.98005 and J(2, 1.01) = 3.92055.
- Without the half: cost 8, slopes -4 and -16, step to (2.4, 2.6); lowest cost 2. Doubled data:
  sums -20 and -80, means unchanged.
- Squared-distance column: products -1, 4, -18, -80, -75, slope -34.
- X^T u = (-10, -40), divided by 5 gives (-2, -8).
- Cost after a move: J + a g0 + b g1 + (1/2n) sum (a + b x)^2, derived correctly; checks
  3.98005 and 3.92055; a = 0.001 gives -0.002 and 0.0000005.
- Steepest direction: the identity (a g0 + b g1)^2 + (a g1 - b g0)^2 = (a^2 + b^2)(g0^2 + g1^2)
  is right, and so are the bound and the case of equality. Unit move (0.0024, 0.0097), slope
  part -0.0825, actual change -0.0819; |grad| = 8.25. The general claim (any number of
  parameters, Cauchy-Schwarz, length measured by the L2 norm) is correct and correctly labelled
  as not proved here.
- (4, -1) is at right angles to (-2, -8).
- One step: g0 + g1 x = -10, -18, -26, -34, -42; squares sum 4020; 4020 / 10 = 402;
  J = 4 - 68 alpha + 402 alpha^2. Table 2.80 (2.8008), 1.22, 6.48 all match a direct step.
  Limit 68 / 402 = 0.16915.
- Bowl: p, q table, sums 10, 20, 50; J = (theta1 - 2)^2 + 1; slope 2(theta1 - 2); check at 0
  gives -4. Recurrence factor 1 - 2 alpha; table 0, 1, 1.5, 1.75 with costs 5, 2, 1.25, 1.0625;
  convergence for 0 < alpha < 1; alpha = 1.1 gives -2, 2.4, -2.88, 3.456 and costs 5, 6.76, 9.29,
  12.94. General bowl: factor 1 - alpha c, limit 2 / c; c = 2 for the deliveries, 4 without
  the half.
- Two parameters: X^T X = (5, 15; 15, 55), H = (1, 3; 3, 11), H (1, -1) = (-2, -8); eigenvalues
  6 +- sqrt(34) = 11.8310 and 0.16905; eigenvectors (0.267, 0.964) and (0.964, -0.267); products
  3.159, 11.405 and 0.163, -0.045; split -0.697 and 1.231 (exact -0.6966 and 1.2303); factors at
  0.1 are -0.183 and 0.983; new amounts 0.128 and 1.210, giving (1.20, -0.20); limit
  2 / 11.83 = 0.16905; about 270 steps (270.1); gradient at the trial line within 1.5 degrees
  of the steep eigenvector, so the one-step limit and the walk limit agree as claimed.
- Walk at 0.1: step lengths 0.82, 0.15, 0.034, 0.020; with epsilon = 0.05 it stops after step 3
  at (2.128, 1.692), J = 1.1157, still 1.17 from (1, 2). Table rows at steps 10, 100, 300 all
  match (2.000 + 1.723x, 1.091; 1.216 + 1.940x, 1.004; 1.007 + 1.998x, 1.000).
- One at a time: theta0 first gives (2.2, 1.74), errors -0.8, 1.2, -1.8, -4.8, -2.8, products
  sum -37, slope -7.4, J = 1.1558; theta1 first gives (1.96, 1.8), slope for theta0 +0.4,
  J = 1.1048. Both lower than 1.22, as stated.
- Normal equation derivation from zero step: correct. All deliveries at 3 km: walks end at
  2.2 + 1.6x and 0.7 + 2.1x, both predicting 7.
- Rows: row gradients (-1, -1), (1, 2), (-2, -6), (-5, -20), (-3, -15); rows 1 and 2 mean
  (0, 0.5); row-2 step to (1.9, 0.8), slope part 1.8, row-2 cost 0.5 to 0.125, total cost
  6.085; best-line row gradients sum to zero.
- Demo: rate steps of 0.02 from 0.02 to 0.24. At 0.16 J falls on every one of 200 steps from
  all three starts; at 0.18 it rises at step 1 (from 2 + x) or step 2 (from 10 - x and 7).
  Factor at 0.18 is -1.13. Contour rings in the demo use the right half-lengths,
  sqrt(2 (level - 1) / c). First step from 2 + x at 0.10 prints (-2, -8) and (2.2, 1.8), J 1.22.
- Answers 1 to 8: all correct (Q3: 880 / 10 = 88, 4.28 both ways, limit 16 / 88 = 0.18;
  Q4: 3.5, 5.75, 4.625; Q5: 0.1, 0.9, 1.1).
- Figures read from the SVG: `data` dots and both lines exact to the axis scales; `tilt` every
  gap; `table`, `stack`, `chain`, `ones` every cell; `arrow` on equal scales, lowest point
  (1, 2), trial dot (2, 1), gradient and step arrows exactly 0.1 times (-2, -8) and (2, 8), and
  both curves at J = 4.00 within 0.011; `after` curve within 0.006 of 4 - 68a + 402a^2, its
  three rings and the dashed line exact, lowest near 0.085; `decay` every bar; `shrink` every
  position and slope; `rows` every dot and both means.
- Agreement with other posts: symbols u^(i) (post 04 "error", post 11 "gap"), nabla J against
  post 11's dJ/dtheta, rule names (post 11's sum rules 1 and 2 and derivative rules 1 to 5,
  with the same content), the step to 2.2 + 1.8x and 1.22 (post 04), "about 0.17" (post 04),
  plus and minus 1.73 and the bowl through (3, 7) (post 03), the factor table (post 03), the
  stochastic account (post 06). No contradiction found.
- Rules: no em or en dashes, no mention of the lecture, the class or the slides, no names, no
  question in the prose, no hard-coded colour in a figure (the demo's colours follow the
  Atelier rule for the dark canvas). The plain-writing checker reports nothing.

## Wrong or loose statements

1. **Line 840: "The steps add up to the whole distance and never pass it."** True only for
   0 < alpha <= 0.5. For 0.5 < alpha < 1 the factor is negative and every step passes the
   lowest point, as the table at lines 702 to 708 says. Source: the post's own recurrence.
   Fix: "With a rate up to 0.5 the steps add up to the whole distance and never pass it."

2. **Line 868: "It also costs more per iteration, because the errors have to be worked out
   again after each parameter moves."** Not true in general. When theta_j moves by delta,
   each error changes by delta times x_j^(i), so the errors are updated with n
   multiplications, and a full sweep over all parameters costs about the same as one batch
   gradient (n (d + 1) products). Fix: "Done naively, by working the errors out again after
   each parameter moves, it costs more per iteration." Or delete the sentence. The name
   "coordinate descent" is fair; "a form of coordinate descent" would be exact, since the
   name also covers versions that minimise along each parameter fully.

3. **Line 47, and line 1196.** "On a cost curve with one parameter, every step multiplies the
   distance to the lowest point by a fixed number" holds for a U of the form
   (c/2)(t - t*)^2 + m, which every one-parameter linear regression cost is, and not for any
   curve. "Converges for every alpha below 1" should read "between 0 and 1". Fix: "On the
   cost of a line with one parameter, a U-shaped curve, ..." and "for every alpha between 0
   and 1".

4. **Line 261: "The limits worked out later on this page are limits on alpha times a
   slope."** The limit is on alpha times the curvature, the slope of the slope (line 726:
   alpha c < 2). The conclusion (the limit halves) is right. Fix: "are limits on alpha times
   the curvature, the slope of the slope, which doubles as well".

5. **Figure `shrink`, line 1513, and its aria label: "a step is 0.25 × the slope of J".** The
   step is minus 0.25 times the slope: the slopes are negative and the steps positive. Fix:
   "a step is −0.25 × the slope of J", and "minus 0.25 times" in the aria label.

## Missing content

None of substance. The derivation parts of the range (R slides 30 and 49 to 51, transcript
00:38:34 to 00:40:34 and 01:02:12 to 01:09:26) are all in the post: the half and why it does
not move the minimum, the chain rule with u, y as a constant, the 2 cancelling, the sum over
k from 0 to d, x_j as the feature contribution, x_0 = 1, the update for theta_j, the stored
errors for a simultaneous update, the L2 test on the step. Every heading and tool in the
map's section 12 is present.

The rest of the range is told in posts 03 and 04 and is left out here, which suits a post
that builds on them: theta, beta and w as names for the parameters (slide 29), the
Goldilocks choice and the 0.01 starting rate, the three learning-rate panels (slide 48),
accuracy and epochs as stopping rules, the epsilon examples from the domain, and the remark
that a simultaneous update gives the convergence test (01:07:23, in post 04 at line 151).

## The reader

6. **Lines 768, 801 to 807, 896, 1196: the limit 0.169 and the small eigenvalue 0.169 look
   like one number.** The post quotes the eigenvalues 11.83 and 0.169, then the limit
   2 / 11.83 = 0.169, then "1 - 0.169 alpha ... for any rate below 0.169". The two are equal
   only because the eigenvalues multiply to 1 x 11 - 3 x 3 = 2 for this data, so 2 / 11.83 is
   the other eigenvalue. A reader will take the limit to be the small eigenvalue. Fix, after
   line 805: "The limit happens to equal the smaller eigenvalue, 0.169, because for these
   deliveries the two eigenvalues multiply to 2. The two numbers have different jobs: the
   larger eigenvalue sets the limit, and the smaller one sets how slowly the walk moves along
   the valley."

7. **Line 774: where -0.697 and 1.231 come from is not said.** The post checks the split but
   gives no way to find it. Fix, one sentence: "Each amount is (1, -1) times its direction,
   multiplied pair by pair and added, because the two directions are at right angles and each
   has length 1: 0.267 - 0.964 = -0.697 and 0.964 + 0.267 = 1.231."

8. **Line 549: the right angle shows only on a map with equal scales.** The figure `arrow` is
   drawn on equal scales (its aria label says so); the prose does not say the angle depends
   on it. Post 04's `scale` figure makes the same point by drawing "on one scale". Fix: add
   "on a map that uses the same scale on both axes" after "crosses its ring at a right angle".

9. **Lines 80 and 333: "partial derivative" and "gradient" are set in bold as new terms.**
   "Shared terms" gives both to post 04, which defines them (post 04, line 29). A refresher is
   in the plan, but each should carry a link back. Fix: add "as in [The gradient, worked out,
   and the full algorithm](...04...)" to each.

10. **Line 50 promises a numeric check for every rule; three have none.** Sum rule 1 (line
    54), sum rule 2 (line 438) and derivative rule 1 (line 94) are stated without one. Fix:
    either add a one-line check to each sum rule (post 11, lines 71 and 79, has them), or
    change line 50 to "with a check on numbers where it helps".

11. **Test yourself 7 (line 1208) gives no rate or gradient, but the answer (line 1219) uses
    0.1 x sqrt(68).** Fix: "An iteration from the trial line with alpha = 0.1 moves the
    parameters by (0.2, 0.8)."

12. **Line 868 against post 04.** No contradiction: post 04 (line 120 and answer 4) says the
    one-at-a-time version measures the second slope on a line "neither the old one nor the
    new one" and "breaks the simultaneous update"; post 12 says it is another method that
    here lands lower. A reader of both may wonder why post 04 treats it as a bug. Optional
    fix, one sentence: "In a program meant to run gradient descent it is still a bug, as the
    post on the gradient says, because the program then runs a different method from the one
    it claims to."

## Overlap with post 11

13. **Lines 101 to 107 repeat post 11, lines 110 to 116, almost word for word** (the chain rule,
    "rates multiply", u = 3t + 1, 24.09). Line 76's check of t^2 at 3 is post 11's check for
    derivative rule 5, and lines 94 to 97 restate post 11's rule list. The derivation of the
    two partial derivatives also appears at length in both posts; for post 12 that is the
    plan (its headings), and it takes a different route, through the row cost. The repeated
    refresher text is the owner's call: the plan asks for refreshers at the point of use, but
    a reminder of each rule plus a link to post 11 for the reasons would be shorter. Nothing
    that post 11 proves (the matrix rules, the minimum argument, the inverse) is proved again
    here; post 12 links to it for those.

## Rules

14. **"This page" at lines 7, 261, 768, 868 and 910.** The writer's brief rules out talk about
    the post itself. These are mild (post 11 does the same twice) and the owner may accept
    them. Fix where wanted: line 7 "It has the same results..." (drop "This page is the long
    version of those two posts"); line 768 "is linear algebra not covered here".
