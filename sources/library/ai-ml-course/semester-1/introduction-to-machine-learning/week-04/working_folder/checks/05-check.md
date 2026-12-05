# Check: 05-one-step-by-hand.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand.md`
Sources: transcript 01:13:39 to 01:27:20, R slides 53 to 57.
Script: plain Python (no numpy on this machine), every number recomputed from the slide's
data (BMI 35, 25, 30; diastolic 80, 80, 100; risk 1.81, 1.22, 1.71; start 5, -0.03, -0.03).

## The writer's finding: verified

| Quantity | Script | Post |
| --- | --- | --- |
| predictions | 1.55, 1.85, 1.10 | same |
| errors | -0.26, 0.63, -0.61 | same |
| sums (x 1, x BMI, x diastolic) | -0.24, -11.65, -31.40 | same |
| divided by 3 | -0.08, -3.8833, -10.4667 | same |
| times 0.02 | -0.0016, -0.07767, -0.20933 | same |
| new values | 5.0016, 0.047667, 0.179333 | 5.0016, 0.0477, 0.1793 |
| J before | 0.8366 / 6 = 0.13943 | 0.14 |
| predictions after | 21.0166, 20.5399, 24.3649 | 21.02, 20.54, 24.36 |
| J after 1 step | 209.2332 | 209.23 |
| J after 2 steps | 5,962,734 | 5.96 million |
| J after 10 steps, rate 0.02 | 2.61 x 10^42 | 10^42 |
| largest rate for which one step lowers J | 0.0002356 | "below about 0.00023" |
| largest rate that converges (2 / largest eigenvalue of X^T X / n) | 0.0002355 | (not stated) |
| rate 0.0001: J after 1, 10, 100 steps | 0.13226, 0.13202, 0.13148; falls every step | 0.1323, 0.1320, 0.1315 |
| rate 0.0001: one step from the start | 5.000008, -0.0296117, -0.0289533 | same (Answer 2) |
| exact fit | -1.035 + 0.059 x1 + 0.00975 x2; row 1 = -1.035 + 2.065 + 0.78 = 1.81 | same |
| standard deviations (divided by n) | 4.0825, 9.4281 | 4.08, 9.43 |
| standardized weights | 0.24087, 0.09192; ratio 2.62 (as measured 6.05) | 0.241, 0.092; 2.6 (six times) |
| scaled walk, rate 0.5: J after 1, 10 steps | 0.034858, 1.33 x 10^-7; ratio exactly 0.25 per step | 0.0349, 0.0000001, a quarter |
| diastolic in units ten times larger | weight 0.0975 | same |
| move of theta_2 over move of theta_0 | 130.8 | 130 times |
| rise in each prediction from theta_2's change | 16.7 to 20.9 | 17 to 21 |

Also checked: the condition number of X^T X / n is about 1.2 million (eigenvalues 8493 and
0.0072), so "a narrow valley" is right; the scaled walk shrinks by exactly a quarter
because the two standardized columns happen to be uncorrelated here, so X^T X / n is the
identity (the post does not generalize this, which is correct). All bar and point
positions in the figures match their values (moved: 720 units per 1; scale: 600 per 1;
errors: 223.85 per 1). Answers 1, 2 and 6 recomputed and correct.

**Stated correctly and plainly.** Lines 99 to 106 say what happened (J rose from 0.14 to
209.23), why (theta_2 times 80 or 100 lifts every prediction by about 20), and what it
means (0.02 is too large for these unscaled columns; the arithmetic is still correct;
computing J before and after is how a wrong rate is found). Nobody is said to be wrong.

**Agrees with post 04.** Post 04 (lines 195 to 199) says unscaled columns make a narrow
valley, the rate must suit the steep direction or the walk diverges, and a rate small
enough to be safe then creeps along the floor; standardized columns let a larger rate go
straight in. Post 05's three walks show exactly those three cases on the patients: 0.02
diverges, 0.0001 is safe but creeps (0.1315 after 100 steps), standardized at 0.5 is fast.
Both posts use the standard deviation divided by n (post 04: sigma about 1.41 for 1 to 5;
post 05: 4.08 and 9.43). Post 03 (line 140) already tells the reader to print J each
iteration and lower alpha if it rises, which matches line 106.

**The demo.** The code computes what the post says: simultaneous updates with 1/n, J with
1/(2n), the scaled walk started on the same plane rewritten for standardized columns
(population standard deviation), and `measured()` converts the scaled parameters back
correctly (theta_0 - theta_1 mu_1 / sigma_1 - theta_2 mu_2 / sigma_2, theta_1 / sigma_1,
theta_2 / sigma_2). The rate 0.02 walk shows J = 209.23, 5.96 million, 1.7 x 10^11, then
stops at step 4 (J = 4.8 x 10^15 passes the 10^12 limit) with "J grows without limit". The
0.0001 walk falls every step with "J is falling, very slowly". The scaled walk reaches
"the plane meets all three rows" (J below 0.0001) after 6 steps.

## Wrong or loose facts

1. **Line 357: the reason given for theta_2 being the largest weight is incomplete.** "θ2
   = 0.1793 is the largest weight only because the step went too far." Even with the safe
   rate 0.0001, one step moves theta_2 furthest (by 0.00105, against 0.00039 for theta_1),
   because diastolic pressure has the largest numbers, which line 95 itself says. The
   too-long step explains the size of 0.1793; the column's scale explains why it is the
   largest. Fix: "θ2 = 0.1793 is the largest weight because diastolic pressure has the
   largest values and the step went too far. It says nothing about diastolic pressure."
2. **Line 106: "below about 0.00023" cuts the threshold short.** The largest rate for which
   one step lowers J is 0.0002356, and the largest that converges in the long run is
   0.0002355. Rates from 0.00023 to 0.000235 also work. Fix: "below about 0.00024" (or
   "about 0.000235").
3. **Line 114: "10^42" reads as an exact table value, and the demo cannot reach it.** J
   after 10 steps at 0.02 is 2.6 x 10^42, and the demo stops that walk at step 4. Fix:
   "2.6 × 10^42" in the table, or "over 10^42"; optionally say in line 122 that the demo
   stops a walk once J passes a million million.

## Missing content

None found. Every item in 01:13:39 to 01:27:20 is in the post: the update equations with
w = theta = beta (line 29), the questions on what 0.02, y, x1, x2 and -0.03 are, including
the mix-up of -0.03 with the intercept (lines 22 to 27), starting values given so none is
random (line 29), predictions first for all rows, other orders allowed (line 39), the
three updates, the direction question (line 93), "how many iterations is unknown" (line
97), coefficient size as importance with the two conditions (lines 353 to 360), both
student questions (lines 364 to 368 and line 31), and the slide's answer reconciled (line
84: 0.047666 truncated reads 0.0476). The notebook's 0.68 is silently 0.63, as the map
asks.

## The rest

4. **Line 366: "epochs" is used without a gloss.** The term is taught in post 06 (not yet
   written); post 04 line 151 glosses it as "passes over all the rows". Fix: "set a number
   of epochs (passes over all the rows), say 200".
5. **Picture before formula, two places.** The update rule (lines 33 to 35) comes before
   the `updates` figure that works it (line 70), and the J formula (lines 61 to 66) before
   the `cost` figure. The update rule is a reminder from post 04, so this is mild. Fix, if
   wanted: move the J formula to just after the `cost` figure, where the check is made.
6. **The `updates` figure shows products without their factors.** The "× BMI" column shows
   -9.10, 15.75, -18.30 but not 35, 25, 30 (they are in the `data` figure, several screens
   up). The `predict` figure does show its factors. Fix: column heads "× BMI 35, 25, 30"
   style, or cells written "−0.26×35" on a line above the product, as `predict` does.
7. **figure-check "!" lines.** `predict` (16 word labels) and `updates` (28) are flagged.
   Both are tables drawn in SVG, so the counts are cells; for the main session to judge.
   Output: prose 2,469 words (inside the 2,800 aim), 7 figures, 1 demo; "Who does this in
   practice" has no visual. plain-writing check: no hits.
8. **For the owner, not the post: the topic map's plan for 05 assumes J falls.** The map
   says "Added: the cost J before and after the step, to show it fell" and a demo "showing
   J falling", and writes 0.0476. The post correctly departs from all three: J rises, the
   demo shows rising, falling slowly and falling fast, and the post gives 0.0477 with the
   truncation explained.

No findings on rules: no dashes, no mention of the lecture, instructor, class or slides,
no names, no rhetorical questions outside "Test yourself", no "not just X" pattern.
Figures use tokens only. The demo's hex colours and pixel fonts follow the site's rule for
canvas demos (Atelier `04-blocks.md` line 73: the canvas stays dark in both themes and
demos choose colours for it). Links all point to existing posts or posts in the writer's
list. Notation (y^(i), h_theta, alpha, 1/(2n)) matches week 3.
