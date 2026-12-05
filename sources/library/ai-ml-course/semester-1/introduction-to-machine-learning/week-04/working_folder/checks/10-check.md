# Check: 10-l1-and-l2-norms-in-depth.md

Checked against the topic map's "Going deeper" and section 10, "Shared terms", `terms.md`,
transcript 01:07:00 to 01:11:30, R slides 51, 85 and 88 to 91, and week-04 posts 04 and 07 and
week-05 posts 01 and 02. Length is not reported (the owner asked for a long post). All 957 lines
were read, figure and demo code included. Every number was recomputed by script; the ring, circle,
diamond and curve paths were parsed from the SVG and measured.

## What was recomputed and agrees

- Every norm in the prose, tables, figures and answers: (3, 4), (-3, 4), (1, 2, 2), (1, 1), (5, 0),
  (5, 1), (0.6, 0.8), (0.5, 0.5), (6, 8), (7, 1), (2, 2, 2, 2), (1, 1, 1, 5), (0, 0, 0, 8),
  (0.2, 0.8), (-0.03, 0.04), (-0.06, 0.08), (-6, 8), (2, 3, 6), (5, 12), (1.5, 1.5, 1.5, 1.5).
  Also 49 = 25 + 24, 25 = 9 + 16, 7 <= 7.07, 5 <= 5.20, the Lp table (4.50, 4.28, 4.02) and the
  p = 1/2 counter-example (1 and 4).
- Median and mean table (1, 2, 9): sums 8, 9, 10 and squared sums 50, 41, 38 (and 41 at c = 5).
- Residuals +1, -2, 0, +2, -1: L1 6, MAE 1.2, L2 3.16, RMSE 1.41, sqrt(5) x 3.16 = 7.07. These
  match post 07 (same residuals, actual minus predicted; same claim that RMSE is never below MAE;
  model A and B of its `outlier` figure for line 415).
- Stopping test: (2, 1) to (2.2, 1.8), step 0.82 against epsilon 0.05, matches post 04 line 157.
  The second step (1.5, 1.9) to (1.47, 1.94) is post 04's test question 3, used here with epsilon
  0.06 instead of 0.1: no contradiction.
- Lasso picture. With the four deliveries of week-05/02 and its cost (1/(2n) fit, lambda times the
  L1 norm), the fit part is exactly J_min + ((t1 - 4)^2 + (t2 - 1)^2) / 2 with J_min = 0.5 and the
  intercept at 10. Lasso at lambda = 2 gives (2, 0), as the post says, and the same lasso at
  lambda = 1 gives (3, 0), as week-05/02 says. The closest point of the radius 2 circle is
  2 (4, 1) / sqrt(17) = (1.9403, 0.4851). All table values (2.5, 3.25, 4.5, 4.25, 2.25) and the
  neighbour values 2.61, 2.81 (for (1.9, -0.1)), sqrt(3.99) = 1.9975 and 2.41 are right. The wedge
  rule t1 - 2 >= |t2| is the exact condition for the projection onto the L1 ball of radius 2 to be
  the corner; (3, 3) goes to (1, 1); answer 8 (distances 1.17 and 1.12) is right. Octahedron: 6
  corners, 12 edges, zero counts right.
- Slopes: 7.01, 5.006, 25.06 at 3.01; slopes 1, 0.60, 6.01 (shown as 6, fine as a rounded table).
  Ridge penalty lambda/2 theta_j^2 with slope lambda theta_j agrees with week-05/01 line 723 and
  R slide 88.
- Figures, read back from the SVG: `two` 44 px per unit, legs 3 and 4. `pyth` 3 x 3, 4 x 4 and a
  5 x 5 tilted grid on the outer side of the hypotenuse. `routes` every route 3 across and 4 up.
  `multi` 14 px per unit. `big` 8 px per unit. `tri` u = (3, 4), v = (4, -3), u + v = (7, 1) at
  30 px per unit. `stop` 0.05, 0.06 and 0.07 at 150, 174 and 198. `unit` and `family` points
  (0.6, 0.8), (0.5, 0.5), (1, 0), (1, 1) exactly on their shapes. `rings` top: cross at (4, 1),
  touching ring radius 2.236 (sqrt 5) passing exactly through the corner, closest L1 distance of
  that ring 68.4 px against the diamond's 68 (touches only at the corner). `rings` bottom: touching
  ring radius 2.123 = sqrt(17) - 2, its closest point 68.0 px from the centre (on the circle),
  touch dot at (1.941, 0.485). `kink` curves |a| + 1, sqrt(a^2 + 1), a^2 + 1 within 0.003 units.
- Demo: L1, L2 and ratio computed correctly; the largest diamond (L1 = 10 at (5, 5)) and circle fit
  inside the clip and above the buttons; the four buttons give (3, 4) 7 and 5, (5, 0), (1, 1),
  (-4, 3) 7 and 5. Hex colours are allowed in a canvas demo (Atelier 04-blocks line 73).
- Coverage: every heading, tool and worked number of map section 10 is in the post, including the
  three properties of a norm on numbers and both inequalities with reasons. The transcript's
  homework pointer (L2 against overfitting, L1 for feature selection and a readable model) is in
  interview question 4 and test question 7. The epsilon question at 01:09:54 (a hyperparameter
  from the domain or from trial and error) is covered in post 04 line 159, so nothing is missing.
- No em or en dashes, no "not just X" pattern, no rhetorical questions in the prose; the
  plain-writing checker reports no hits. All links point to posts that exist or are listed.

## Wrong or loose facts

1. **Line 400: the demo's closing sentence describes the diagonal case backwards.** It says that
   on the diagonals "the circle bulges furthest outside that side" of the diamond. On a diagonal
   the circle is tangent to the diamond's side at the dot and lies entirely inside the diamond.
   For (3, 3): L2 is 4.24, and the diamond's side x + y = 6 is 6 / sqrt(2) = 4.24 from the centre,
   the same as the circle's radius. (On an axis it is the other way: the diamond sits inside the
   circle and touches it at its four corners.) A reader who tries the demo sees the opposite of
   the sentence. Fix: "It is largest, 1.41, on the diagonals, where the circle fits inside the
   diamond and touches the middle of its side at the dot."

2. **Line 668 (interview question 7): the sign function is given as the cure for the hopping,
   and it is the cause.** "Plain gradient descent hops back and forth across 0, so lasso is fitted
   with the sign function or by solving for one weight at a time." The sign-function step is the
   plain gradient step that hops (week-05/02 lines 60 to 82: the fixed step can jump over 0, and
   scikit-learn avoids this by solving for one weight at a time). Fix: "The sign function fills
   the missing slope, but a fixed step then hops back and forth across 0, so lasso is usually
   fitted by solving for one weight at a time."

3. **Line 597: "a weak weight reaches 0 and the corner holds it there" is not what plain gradient
   descent does.** With the sign function, a weight near 0 is pushed by a fixed amount each step
   and hops across 0 (week-05/02 line 82); it lands on exactly 0 only by chance. What is exact is
   that the lowest point of the cost sits at the corner, and that a method solving one weight at a
   time sets it to 0. Fix: "...so the lowest point of the cost can sit at a weight of exactly 0,
   at the corner, and a method that solves for one weight at a time puts it there."

4. **Line 417: the "almost free beside a large one" argument holds for the L2 norm, and ridge
   uses its square.** "A penalty on the L2 norm therefore has little to gain from removing a small
   weight" is true for a penalty on the norm itself and for a budget on it (the circle of the lasso
   section, line 560, where it is used correctly). The ridge penalty is lambda/2 times the squared
   norm, and there a weight of size s costs s^2 / 2 whatever the other weights are: (5, 0) to
   (5, 1) raises the square from 25 to 26, by the full 1, the same as L1. The conclusion still
   holds for ridge, for a different reason (s^2 is tiny when s is small). Fix: add after the
   sentence: "Under the square that ridge uses, a weight s costs s squared whatever the others
   are, which is also tiny when s is small."

5. **Lines 529 to 535: the fit formula is true only with the intercept at its best value, and the
   reader cannot check it.** The formula holds when theta_0 = 10, which it is in every fit here
   because both features have mean 0 and the intercept is not penalised; the post does not say so.
   The step that makes it true (each column is plus or minus 1, so its squares add to n = 4, and
   the two columns are uncorrelated, so the cross term is 0; 1/(2n) times n gives the 1/2) is
   skipped, and J_min is not given (it is 0.5). Fix: one sentence: "With the intercept at its best
   value, 10, and because each feature column is plus or minus 1 and the two are uncorrelated, the
   fit part of the cost at any other pair of weights is (formula), where J_min = 0.5."

6. **Lines 117 and 147: "the product of every pair of different entries" should be the product of
   their sizes, and "the products" means twice the products.** Line 117 says "twice the product of
   every pair of different entries. Every product is 0 or more." A product of two entries can be
   negative; it is the product of their sizes, |v_i| |v_j|, that is 0 or more (line 105 says
   "product of sizes" for two entries). Line 147 and line 153 then call the doubled terms "the
   products" ("the products add to 16"; the products themselves add to 8). Fix: line 117 "twice the
   product of the sizes of every pair of entries. Every such product is 0 or more."; line 147 "Twice
   the products together are at most..."; line 153 "twice the products add to 16".

7. **Lines 86, 523 and 663 use equality cases for k entries that the k-entry proofs never state.**
   The equality cases are shown only for two entries (lines 115 and 145). Line 523 relies on "every
   miss has the same size" for five entries, and line 663 on "only one entry is not 0" for any k.
   Both follow from the proofs (all pair terms 0; every pair of the same size) but are not said.
   Fix: after line 117 add "So the two are equal only when at most one entry is not 0." After
   line 151 add "Equality needs every pair to have the same size, so all the entries the same size."
   In line 663 write "when at most one entry is not 0" (the zero vector also gives equality).

8. **Line 145: "2 = sqrt(2) x 1.41" writes an equality with a rounded number.** sqrt(2) x 1.41 is
   1.994. Fix: "2 = sqrt(2) x sqrt(2)".

9. **Line 429: "takes it 1 further from the two values below it".** At c = 2 one value (1) is below
   c and one (2) is equal to it. Fix: "the two values at or below it".

10. **Line 419 and question 11: the median rule needs an odd count.** For an even number of values
    every number between the two middle values gives the same lowest sum of gaps. The example has
    three values, so nothing shown is wrong. Fix (optional): "for a list of odd length, the median".

11. **Lines 437 to 443 and 466: two properties are shown on numbers only, or by appeal to a
    picture.** Property 2 has no general reason, though one line gives it: |c v_j| = |c| |v_j|, and
    the root of c^2 times a sum is |c| times the root of the sum. The L2 triangle inequality rests
    on "one side of a triangle is never longer than the other two"; for k entries this is still
    valid because u, v and u + v lie in one plane, but the post does not say so. The map asked only
    for each property "shown on numbers", so this is low. Fix (optional): add the one-line reason
    for property 2, and "any two vectors lie in one flat plane, so the triangle picture holds for
    any number of entries" to line 466.

## Missing content

None. Every heading, tool, worked number and fact of map section 10 is present (see above).

## The reader and order of terms

12. **Line 529: the deliveries are named and not shown.** "The four deliveries of that page", "a
    weight for the distance and a weight for the van": the reader is not told that each feature
    is plus or minus 1 or what the four rows are, so finding 5's formula cannot be checked here.
    Fix: one sentence giving the coding (long +1, short -1; van B +1, van A -1) and the fit
    10 + 4 x_1 + 1 x_2, or a link to the `data` figure of week-05/02.

13. **Line 419: mean and median get full definitions and no link.** `terms.md` gives both to
    week-03/03 (Cleaning data and missing values). Fix: keep the one-line reminder, add the link.

14. **Line 21: "the residuals of a model" with no reminder or link.** The residual (actual minus
    predicted) is defined in week-03/10; the first link to that post comes at line 478. Fix: "the
    residuals of a model (actual minus predicted, [The cost function](...)), one entry per row".

15. **Line 568: "a partial derivative"** is a Shared term of post 04; the post explains it in a
    phrase but gives no link at that point. Fix: link "partial derivative" to post 04.

16. **Lines 656 and 664 ("sparse model", "sparse weights") and line 665 ("elastic net")** are
    used with no reminder; both are defined in week-05/02. Fix: "a sparse model, one with many
    weights at 0," and "elastic net, which adds both penalties ([Lasso...](...))".

## Trial lessons and rules

17. **Picture after formula, twice.** The triangle inequality formula (line 447) comes before its
    figure `tri` (line 451), and the fit formula (line 531) before `rings` (line 539). Fix: move the
    `tri` figure above line 445's formula; for the rings, the formula can follow the figure and the
    table.

18. **Line 14: "The course names the two norms..." and "further than the course did".** The map
    asks the opening to say the material is added, so this may be intended; "the course" is close
    to the banned mention of the lecture or class. Fix (if wanted): "The two norms first appear in
    [post 04]... Most of this page is added from standard mathematics."

19. **Several data sets.** Besides (3, 4), the post works (1, 2, 2), the list 1, 2, 9, the bar lists,
    post 07's residuals and week-05/02's deliveries. The borrowed ones keep their source posts'
    numbers, which the brief asked for; noted only because the trial preferred one set.

Not findings: test question 1 repeats post 04's test question 3 ((-6, 8)); the axis path in `unit`
is drawn twice on purpose (under and over the diamond's fill); figure-check reports only long labels
and sections without a visual, no "!" lines.
