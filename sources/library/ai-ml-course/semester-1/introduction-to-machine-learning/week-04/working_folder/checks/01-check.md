# Check: 01-finding-the-lowest-point.md

Checked against transcript 00:00:05 to 00:16:40 and 00:41:36 to 00:48:23 (the last answer
runs past 00:46:30), R slides 16 to 21 and 31 to 34, the topic map's section "## 01" and
"Shared terms", terms.md, week-03/09 and week-03/10, and `07-scoring-a-regression-model.md`.
Every number was recomputed with a script; the SVG paths of `lines`, `tangent`, `angle`,
`rule` and `bowl` were read back into data coordinates and checked against the real cost.

## What was recomputed and agrees

- Data: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10), the same five deliveries as post 07.
  Means 3 and 7. Least squares line 1 + 2x, SSE 10, J = 1, mean line SSE 50, J = 5, and
  5x - 8 with SSE 100, J = 10: all agree with post 07 (its lines 9, 54, 98, 138).
- Lines through (3, 7): squares 9, 16, 0, 16, 9 (slope 0), 1, 4, 0, 4, 1 (slope 2),
  25, 0, 0, 0, 25 (slope 4). J = 5, 1, 5. Sum of squares 10t^2 - 40t + 50, so
  J = (t - 2)^2 + 1 exactly.
- dJ/dt = 2(t - 2): -2 at 1, 0 at 2, +2 at 3, +4 at 4, -3 at 0.5. Difference quotients
  2.1 (3 to 3.1, J 2 to 2.21) and 2.01 (3 to 3.01) are right.
- tan: 0.577 (shown as 0.58, correct rounding), 1, 1.732, -1.732, -1, -0.577, 0. The
  corrected values past 90 degrees are right; the fan of lines in `angle` is drawn at the
  true angles.
- `lines`: all five dots, the three lines (slope 0, 2, 4 through (3, 7)) and the dashed
  curve match the data and J. `tangent` and `rule`: the curve, the tangents of slope -2,
  0, +2 through the right points, and the run 1 / rise 2 triangle are exact.
- `bowl`, contour map: the three rings evaluate to J = 1.99 to 2.01, 4.96 to 5.03 and 9.96
  to 10.04 on the real cost. Lowest point at (1, 2); start A (4, 1) has J = 2, start B
  (-8, 5) has J = 10; both lie on the dashed line theta_0 = 7 - 3 theta_1, the lines
  through (3, 7). The mean line (7, 0) lies on the J = 5 ring (answer 5 is right).
- `bowl`, 3D panel: the rings sit at heights 2, 5 and 10; a single quadratic form fits all
  ring points to within 0.06 of J; the dashed cut gives exactly (theta_1 - 2)^2 + 1 and
  the two outline curves are vertical sections through the lowest point. The panel is
  drawn from the real cost.
- Test yourself answers 1 to 7 are right.
- Demo: J and its slope are right; at t = 2 the rounding gives exactly 0 and the "flat"
  message. Line 303 (slope +4 at 4, 0 at 2) matches.
- Rules: no dashes, no mention of the lecture, slides or people, no questions outside
  Test yourself, tokens only in the figures. The demo's hex colours follow the approved
  week-02/09 practice for the always-dark canvas (atelier 04-blocks, line 73).
- figure-check: prose 2787 words (within the 2,800 aim), 8 figures, 1 demo.

## Wrong or loose facts

1. **Line 339 and line 367: "one valley and no local minima", "it has one minimum".**
   Convex means every local minimum is global, but the lowest point is single only when no
   feature can be worked out from the others (and n is large enough). Otherwise the bottom
   is a flat trough of equally good parameter values (the singular case of post 02).
   General knowledge; R slide 34 only says "no need to worry about local minima". Fix
   (line 367): "so it has no local minima, and any start reaches its lowest cost". Low.
2. **Line 80: "A slope of zero therefore does not say which of the two a point is."** A
   flat point can be neither: $x^3$ is flat at 0 and rises on both sides. Fix: "which of
   the two a point is, or whether it is either". Low.

## Missing content

3. **Car price example, R slide 20 (00:09:44 to 00:10:46). The writer's judgement holds,
   and the point is already in the post.** The slide's model is CarPrice = 1 + w Mileage
   (intercept fixed at 1) and its error is the sum of absolute errors. For that model the
   error against w is a sum of V shapes $|1 + w x - y|$, so it is convex and cannot be
   wavy; with squared errors it is a parabola. Recomputed on the slide's four rows
   (mileage 9.8, 9.12, 9.5, 10; price 10.48, 1.75, 6.95, 2.51): the errors at w = 0.05,
   0.25, 0.75 are 15.77, 13.13, 15.39 (slide: 15.3, 12.4, 15.7), and the only minimum is
   at w = 0.626, error 13.06, not at 0.25. The slide's curve is a sketch, not computed.
   What was said is only that each value of theta_1 gives one point and that the curve
   has several minima and maxima, the aim being the global one. The post carries both:
   `lines` (one line, one point on the cost curve) and `valleys` (a curve with several
   valleys, global against local). Recommendation: keep the car data out (wrong numbers, a
   second data set, against the trial's lessons). To leave nothing out, add after line 312
   one sentence: "The cost can also be measured with the sizes of the errors in place of
   their squares; for a straight line that curve is convex too, so a curve with several
   valleys, like the lower one in the figure, comes from models other than a line." Two
   smaller pieces of the same slide could go with it: label the axes of `valleys` (see 12),
   and say once that a curve may have many minima but only one lowest value (the slide's
   box: "many maximas and minimas in an interval" but "only one maximum and one minimum").
4. **Convexity defined, R slide 21.** The slide's definition (the straight segment between
   any two points of the graph lies on or above it, with the chord picture) is in range.
   Line 339 argues "a sum of convex functions is convex" for a surface, but the post only
   reminds the reader that convex means "a single U" (line 7). Fix: at line 339, one line
   of reminder with the segment definition and a link to week-03/10, which defines it in
   full (its line 360).
5. **Just past 90 degrees (ink on R slide 19, 00:05:14).** The ink's "minus infinity"
   belongs just after 90 degrees, as the transcript note says. Line 68 says only that the
   slope is negative past 90. Fix: add "Just past 90 degrees it is a very large negative
   number." Low.
6. **Theta and the angle (00:07:15).** The answer to the question said theta is "the angle
   the line makes with the data". The correct version is not in the post: the line's own
   slope $\theta_1$ is the tan of the angle the fitted line makes with the $x$ axis, by the
   same rule as the tangent. Fix: one sentence at the end of the tan section (line 69).
   Low.
7. **Steps towards the centre (R slide 21 ink, 00:14:53).** The ink draws a chain of steps
   from the start to the centre of the rings; the `bowl` map shows starts but no walk.
   Either add three or four crosses from B towards the lowest point, or end line 331 with
   "The walk inward is the subject of the post Gradient descent." Low.

## Order of terms and links

8. **Line 45: the slope of a straight line is explained again** (rise over run, a falling
   line negative). terms.md gives slope to week-03/09. Fix: keep the two sentences as the
   reminder and add the link to week-03/09 there. Low.
9. **Line 18: $\hat{y}$ appears with no reminder**, and line 318 names the independent and
   dependent variable without the week-03/09 link. Fix: "the prediction $\hat{y}$" at line
   18; link at line 318. Low.

## The reader

10. **Line 28: "Worked for any slope, the sum of squares is $10\theta_1^2 - 40\theta_1 + 50$"
    skips the step.** A reader cannot check it from the table. Fix: one sentence: each gap
    is $(y - 7) - \theta_1 (x - 3)$; the $y - 7$ are -3, -4, 0, 4, 3 and the $x - 3$ are
    -2, -1, 0, 1, 2; their squares and products add to 50, 20 and 10, so the sum is
    $50 - 2 \times 20\,\theta_1 + 10\theta_1^2$.
11. **Line 49: "The derivative of a square $u^2$ is $2u$"** is with respect to $u$. Add that
    $\theta_1 - 2$ grows one for one with $\theta_1$, so the slope of $J$ is
    $2(\theta_1 - 2)$. Low.
12. **`valleys` has no axis labels.** The point is said in the caption, but neither axis is
    named. Fix: "a parameter" along the bottom and "cost J" up the side of each panel
    (this also carries R slide 20's "weight" and "training error").
13. **A and B mean two different things.** Start A and B in `valleys` (line 312) are not
    start A and B in `bowl` (line 331). Fix: rename one pair, for example start 1 and
    start 2 in `valleys`. Low.
14. **Line 331: "five times the error of A".** It is five times the cost J (10 against 2).
    Fix: "five times the cost of A". Low.
15. **`rows` labels the third column "tasks"**; the prose (line 350) and the aria label say
    assignments solved. Fix: label "assign." or "solved". Low.

## Rules

16. **Line 394: `H253.20000000000002`**, a float left in the SVG path. Harmless; round to
    253.2. Cosmetic.

## Coverage that is present

Every heading and tool of the map's section is in the post, with both corrections (the
sign change at a minimum, line 80; the tan values, lines 66 to 69 and `angle`) and both
additions (no local minima for linear regression, line 339; contour lines as a height
map, line 329). All four kept questions are in place: 00:07:08 at line 82, 00:44:21 at
line 327, 00:44:34 at lines 343 to 358, the third axis at line 327. The class exchange at
00:09:23 is the prediction prompt at line 86. Trial by trial and error, the start setting
the speed, and the names for parameters (00:10:46, 00:11:50) are at lines 314 to 318;
the hill-and-valley walk and domain knowledge (00:41:36 to 00:43:42) at line 341; d
features and d + 1 parameters (00:14:53) at line 335.
