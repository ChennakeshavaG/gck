# Check of 08-linear-regression-the-setup.md

Checked against the writer's brief, the topic map section "## 08", transcript 01:32:10 to
01:54:59, R slides 3 to 10, `terms.md` and the plain-writing guide. Every worked number,
every figure's coordinates and both fitted curves were recomputed with a script
(scratchpad `w3-08check/`). Post 09 was read for agreement with 08.

Summary: 1 fact that misleads, 0 wrong facts, 2 small gaps in coverage, 4 on order of
terms, 5 on the reader, 3 on rules, 7 on agreement with post 09.

## What was verified and is correct

- `houses`: the four slide houses (2104/460, 1416/232, 1534/315, 852/178) plotted at the
  right places; dashed line at 900.
- `parts`: y = 0.5x + 1 drawn exactly; run 2 from x = 2 to 4, rise 1 from y = 2 to 3.
- `twonumbers`: top lines all slope 0.5 with c = 0, 1, 2; bottom lines all pass through
  (0, 1) with m = 0, 0.5, 1.
- `space`: the twelve dots are exactly the demo's twelve houses. Lines A to D match the
  stated (slope, intercept) pairs in both panels. A (50, 0.15) has the lowest SSE of the
  four (4,308 against 23,378, 79,438 and 216,488) and is close to the least squares line
  for these houses (55.4 + 0.148x, SSE 4,250), so "Line A follows the houses best" holds.
- `shape`: the straight line is the least squares line of the twelve points (8.21 at 1979,
  3.45 at 2020) and the curve is the least squares quadratic (1.72 at 2020). The residual
  signs are below, below, then eight above, then below, below: "below at both ends and
  above in the middle" is true. Year ticks and "last data" (2012) are right.
- `bestfit`: 40 sales (34 small plus 6 large). The solid line is the least squares line of
  the six, the dashed line that of all forty, both to two decimals. The top line passes
  between the two same-size houses.
- `dot`: 3 + 6 + 3.5 + 6 = 18.5; 18.5 lakh = 18,50,000.
- Test yourself answers 1 (40, 0.2, 340), 3 (9, and 7 with x0 = 0), 5 (eleven numbers),
  6: all correct.
- Demo: sliders reach the least squares line (about 55 and 0.15); the ring and the hollow
  dot behave as the prose at lines 77 and 275 says. Canvas hex colours and px fonts are
  allowed (Atelier 04-blocks line 73: the canvas is dark in both themes).
- Corrections in place: x0 = 1 (line 343 to 349), with the reason 0 would fail; no mention
  that the lecture said 0. The slide's clash of n for features (R slide 9) is avoided by
  using d. "Y would not be a linear equation" (01:54:51) is handled correctly: line 309 says
  a polynomial is still fitted the same way, as a sum of parameters times values.
- Kept questions all present: intercept is not dy/dx (line 29, answer 6), why x in brackets
  and theta in the subscript (line 50), why only a best fit (lines 313 to 326), can
  y = mx + c fit a polynomial (line 311). Supervised or not (line 16), classification
  against regression (table, line 286), other regression problems (line 16) also present.
- Links: every target is a post of weeks 1 to 3 and exists.
- No em or en dashes, no "not just X" family, no names, no mention of the lecture, class or
  slides. The only question marks in prose are in Test yourself.

## Facts

1. **Line 52 to 57, figure `flow` (lines 506 to 534).** The figure shows the training set
   going into the learning algorithm and coming out as theta0 = 20, theta1 = 0.18, and the
   caption says "Training turns the houses into two numbers". Least squares on these four
   houses gives theta0 = -42.8, theta1 = 0.230 (prediction for 900: 164, not 182). Line 57
   does say "The values in the figure were chosen for the example", but the figure and the
   caption present them as what training produced, and a reader who checks will find
   otherwise. 20 + 0.18x is also a poor line for the twelve houses of `space` (SSE 11,573
   against 4,308 for line A). Source: R slide 8 (the four rows); own computation.
   Smallest fix, either: (a) use the least squares values, theta0 = -42.8 and theta1 = 0.23,
   giving -42.8 + 0.23 x 900 = 164.2, so y-hat = 164; this also shows the negative
   intercept that line 36 mentions; or (b) keep 20 and 0.18 and change the caption to "If
   training turned the houses into these two numbers, the new house of 900 square feet
   would get a price of 182 thousand dollars."

## Missing content

2. **Line 57.** R slide 8 names the parts: theta_i are the parameters and h is the model,
   and writes the hypothesis also as y = h(x | theta). The post never says that h, once its
   thetas are fixed, is the model. Smallest fix: add to line 57 "Once they are fixed, h is
   the model."
3. **Line 285, figure `targets` (line 586 to 594).** The weather row on R slide 6 has six
   features: sky, air temperature, altitude, wind, water, forecast. The figure and its
   aria-label list five and leave out altitude. Smallest fix: add "altitude" to the figure
   and the aria-label, or leave as is (the caption does not claim the list is complete).

Left out on purpose and rightly: the car mileage example (01:35:33; the houses replace
it), the migrants example (01:49:07), the "hyper parameters" slip (01:50:49).

## Order of terms

4. **Lines 27 to 29.** `terms.md` gives "intercept" as first explained in
   week-01/05-supervised-learning (symbol b), and the map's Shared terms says "intercept
   (reminder)". Week 1 post 05 (line 425) already explains slope and intercept. The post
   explains the intercept again in full, in bold, with no link back. Smallest fix: add
   "([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/))"
   after "where the line crosses the vertical axis" on line 29, and drop the bold.
5. **Line 57.** "parameters" is bolded as a new term, but `terms.md` has it from
   week-02/05 (w, b). The link on line 46 is close by, so this is small. Smallest fix: drop
   the bold.
6. **Line 75.** "cost function" is bolded and defined in one line; Shared terms gives it to
   09. The link to 09 is there, so the one-line meaning is right; only the bold suggests a
   full definition. Smallest fix: drop the bold.
7. **Line 9 against line 336.** Line 9 numbers rows with a subscript, (x_1, y_1) to
   (x_n, y_n) (as R slide 7 does). Line 336 then gives the subscript to features and moves
   rows to a superscript x^(i). The switch is explained, but a reader meets the subscript
   meaning two different things in one post, and post 09 uses only the superscript.
   Smallest fix: write line 9 as $(x^{(1)}, y^{(1)}), \ldots, (x^{(n)}, y^{(n)})$ with "the
   raised number in brackets counts rows; it is not a power", and shorten line 336 to "In it
   the small number counts features."

## The reader

8. **Line 279.** "A supervised model can learn three kinds of target" reads as if there are
   only three. Other kinds exist (rankings, several labels per row). Smallest fix: "Three
   kinds of target are common, and they differ in what the learned function returns".
9. **Line 59 to 64, names table.** "Each list names one thing" is right for this post, but
   many books use "loss" for the error on one row and "cost" for the average over all rows,
   and "objective function" for whatever is being optimised (which can include a
   regularization penalty, met in week-02/06). Optional fix: add after the table "Some books
   keep loss for one row and cost for the average over the rows; here they are the same
   number."
10. **Line 380, What to remember.** "the cost function picks the best one": the cost
    function scores every line, and training picks the one with the lowest score (as line 75
    and post 09 line 7 say). Smallest fix: "the cost function scores each one, and training
    picks the lowest".
11. **Figure `targets` line 605.** "C1 0.3, C2 0.5, C3 0.2": C1 is not explained in the
    figure (the table says "class 1"). figure-check also flags it at 22 characters.
    Smallest fix: "class 2: 0.5 (top)", or keep and let the table explain.
12. **Line 315.** "No line passes through every point of real data, whatever its thetas" is
    stated as absolute. Smallest fix: "With real data, no line passes through every point."
    (Taste-level; skip if preferred.)

## Rules

13. **Length.** figure-check reports 2,978 words of prose; the brief asks for about 2,000 to
    2,500. Places that repeat: line 29 last two sentences and answer 6 repeat the
    intercept/dy/dx point; line 373 repeats post 09's "What comes next" (see 19).
14. **figure-check "?" lines:** `twonumbers` has 8 full-contrast labels and `flow` 10 (keep
    fig-text for what carries the point); `targets` line 605 and `dot` line 763 have labels of
    22 characters (aim 16). No "!" lines.
15. **Line 7.** "The posts before it got the data ready" makes earlier posts the subject.
    Minor. Smallest fix: "Data pre-processing gets the data ready ([link])."

## Agreement with post 09

16. **09 line 7, link text.** 09 links to 08 as "Linear regression: the setup"; 08's title is
    "Linear regression: the line, the hypothesis and its parameters". Fix in 09: use the full
    title as the link text.
17. **Row index.** 08 line 9 uses a subscript for rows; 09 (lines 53 to 56, 67 to 70) uses
    the superscript (i) and explains it again. See finding 7; with that fix the two agree, and
    09 line 56 can stay as the place the superscript is used in a formula.
18. **theta0, theta1 are b and w, said three times.** 08 line 46 and 08 line 379, then 09
    line 7 ("The intercept theta0 and the slope theta1 are the b and w of weeks 1 and 2"). The
    owner asked for it once. Smallest fix: drop the sentence from 09 line 7 (the link to 08 is
    already there).
19. **Closed form and gradient descent named twice.** 08 line 373 and 09 "What comes next"
    (line 357) both name the two methods; Shared terms gives them to 09. Smallest fix: cut 08
    line 373 to "Learning a linear regression, simple or multiple, means finding the thetas
    that make the cost as small as possible: [The cost function](...) sets up that cost."
20. **"Looking cannot decide" said twice.** 08 line 275 (several settings look reasonable by
    eye, a computed score is needed) and 09 lines 11 to 18 (lines A and B, looking cannot
    settle it). Each is short, so this is light. Optional: 09 line 18 can open "As the demo in
    the previous post showed, looking cannot settle it" and drop its second sentence.
21. **Labels A and B reused.** 08 `space` calls the best house line "A"; 09 calls the tip
    lines "A" and "B". Different data, no clash of numbers, but two consecutive posts with a
    "line A" for different things. Optional: rename 08's lines to 1 to 4, or leave.
22. **Same symbols and names otherwise.** h_theta(x), theta0 as intercept, theta1 as slope,
    y-hat, n rows, "the loss of week-02/06", "cost function" as one number smaller for a
    better fit: the two posts agree. The software analogy (08 line 50: theta is configuration,
    x is the request; 09 line 95: the rows are a fixed set of requests, J is a benchmark) is
    consistent and builds on 08. y-hat is introduced in 08 line 46 and introduced again in 09
    line 29; a reminder there is fine.

Side check of 09's numbers (not asked, done because the script was open): line A
0.1462x - 0.8188 is the least squares line of the six meals to four decimals
(-0.8203, 0.14622), so 09's "no line has a lower cost" holds; SSE 30.07 unrounded and
line B SSE 42.48 are correct.
