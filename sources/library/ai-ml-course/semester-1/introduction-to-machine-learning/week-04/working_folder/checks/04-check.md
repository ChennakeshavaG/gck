# Check: 04-the-gradient-and-the-full-algorithm.md

Checked against transcript 01:02:12 to 01:15:44, R slides 48 to 53, the topic map section
"## 04", Shared terms, terms.md, and posts 01, 03 and 07 of week 4. Line numbers are those
of the post file.

## Summary

- Wrong facts: 0. Every number recomputed by script agrees with the post.
- Missing content: 1 (small).
- Other findings: 10 (reader 4, consistency 3, links and terms 3).
- Figure `grad`: reads well at 375 in both themes. The "!" is a false alarm. No fix needed.

## What was recomputed (all agree)

Script: `/private/tmp/claude-502/-Users-keshava-13944--claude-spares-spare-9MTktF/cc4af1d9-b767-4881-913e-ad18afe55c10/scratchpad/w4-04c/check2.py`.

- Data: (1, 4), (2, 3), (3, 7), (4, 11), (5, 10). The same in posts 01, 03 and 07.
- Line 2 + x: errors −1, +1, −2, −5, −3; sum −10, mean −2; error times km −1, 2, −6,
  −20, −15, sum −40, mean −8. Gradient (−2, −8). J = 4.
- Update at α = 0.1: (2.2, 1.8), J = 1.22.
- One at a time: slope for θ1 at (2.2, 1) is −7.4, result (2.2, 1.74).
- Step length √0.68 = 0.8246, shown as 0.82. L1 of the step 1.0.
- Norms of (3, 4): L2 5, L1 7. Test yourself 3: (−6, 8) gives 14 and 10; the change
  (−0.03, 0.04) has L2 norm 0.05.
- Slices figure: J(θ0, 1) = (θ0 − 4)²/2 + 2, slope −2 at θ0 = 2; J(2, θ1) slope −8 at
  θ1 = 1. Curve points and both tangents match their pixel slopes.
- Chain: 2(3t + 1) × 3 = 24 at t = 1; 16 to 16.2409. Row figure: 4 × 1 × (−10) = −40.
- z-scores: μ = 3, σ = √2 = 1.414 (divides by n, as week-03/04 does); column −1.41,
  −0.71, 0, 0.71, 1.41. Best line 7 + 2.83z = 1 + 2x. Start 10 − x = 7 − 1.41z.
- Walks at α = 0.1 from 10 − x, stopping test "J below 1.01": km 195 steps (J = 1.0098 at
  195, 1.0102 at 194), standardized 33 steps (J = 1.0086). After 33 steps the km walk has
  J = 3.46 (scale figure label agrees).
- The km walk agrees with post 03: step 1 (10, −0.4), step 20 7.49 + 0.20x, step 60
  4.28 + 1.09x with J 1.98, step 300 1.05 + 1.98x with J 1.0003.
- Threshold ε = 0.05 on the parameter step: km stops at step 70 on 3.77 + 1.23x, J = 1.697;
  standardized stops at step 22, J = 1.087.
- Divergence: H = [[1, 3], [3, 11]], largest eigenvalue 11.83, limit 2/11.83 = 0.169.
  Metres: 1.8 × 10⁻⁷, "about 0.0000002" is fair.
- Standardized at α = 1: H is the identity, one step lands on (7, 2.83), J = 1.
- Demo: the ring maths (Cholesky of h11, h12, h22 = 1, 3, 11 and 1, 0, 1, rings at
  d^T H d = 2(c − 1), lowest cost 1) is correct. Ring 2 on the km map reaches ±3.32 in θ0,
  as drawn in the scale figure. On the slider, the first rate at which the km walk's J rises
  is 0.20 (it rises at step 1 and is lost at step 22); 0.05 to 0.15 never rise before
  both walks have arrived. The rate at which the standardized walk arrives in one step is
  1.00, the top of the slider. So the instructions at line 203 have answers the demo shows.
- Test yourself 1: errors −3, −1, −4, −7, −5, mean −4; times x mean −14; new (0.4, 2.4).
  Test yourself 2: −12.

## The derivation against R slide 49, line by line

- Slide's start, ∂/∂θj [1/(2n) Σi (Σk θk xk(i) − y(i))²]: line 56, the same.
- Slide: 1/(2n) is a constant, brought to the front; post Step 1 (line 61) says that, and
  adds that the derivative of a sum is the sum of the derivatives. Correct.
- Slide: bracket labelled u, chain rule ∂/∂x(u²) = 2u du/dx; post Step 2 (line 67) and the
  chain rule section (line 41, d/dt). Same rule, letter changed. Correct.
- Slide: (1/(2n)) · 2 [Σk θk xk(i) − y] · ∂/∂θj(θk xk). The slide's last factor is loose
  (it differentiates one term θk xk). Post Step 3 (line 73) gives the correct version:
  y(i) and every term with k ≠ j are constants, only θj xj(i) remains, derivative xj(i).
- Slide: the 2 cancels the 2 in 1/(2n), leaving 1/n [ ... ] · xj. Post Step 4 (line 79). The
  slide drops Σi in its later lines; the post keeps it, as R slides 50 and 51 do. This is
  the right repair.
- Slide: boxed θj = θj − α (1/n)[hθ(x) − y] · xj, with θ0: xj = 1, θ1: x1. Post line 97 and
  line 100, with Σi kept. Correct.
- Slide labels: hθ(x) / ŷ over the sum (post line 82 and line 111); "feature contribution"
  under xj (post line 85). Both present.

## Findings

### Missing content

1. **Line 111: the two-feature prediction of R slide 53 is not written.** The slide and
   01:14:42 give hθ(x) = ŷ = w0 + w1 x1 + w2 x2 with three update equations. The post says
   "A model with two features has three such equations" (line 100) and names w_j and w_j'
   (line 111), but never shows the prediction those three equations use. Smallest fix: end
   line 111 with "for two features the prediction is $\hat{y} = w_0 + w_1 x_1 + w_2 x_2$."

### Reader

2. **Lines 48 to 51 against lines 89 to 92: the row figure's −40 and the table's −20 for the
   same row are not reconciled.** The row figure ends "4 × 1 × (−10) = −40", the slope of
   that row's squared error. The grad table gives that row −20 (error times km), and its
   column sum is also −40. A reader checking one against the other sees −40 twice for two
   different things and a factor of 2 nowhere explained. Smallest fix: one sentence after
   Step 4 (line 85): "In the row figure the 4 km row's squared error changes at −40; with
   the 1/(2n) in front it adds −40/10 = −4 to the slope of J, the same as its −20 in the
   table divided by 5."
3. **Line 157: "so this walk goes on" with no ε given.** The step is 0.82 long, but no
   threshold has been named yet, so the reader cannot tell why it goes on. Smallest fix:
   "with $\epsilon = 0.05$ this walk goes on" (0.05 is the value used at line 201).
4. **Line 159: the examples give ε as a percentage, while the test of line 154 measures a
   change in the parameters.** "A margin of 20 percent" and "even 1 percent" come from
   01:10:35, but ε at line 154 is in the units of θ, not a percent. A reader may try to set
   ε = 0.2. Smallest fix: "it states how much error the application can accept, and so how
   tight ε must be: a rough screening test might accept a margin of 20 percent, ..."
5. **Figure `length` (lines 709 to 734): the two axes use different scales.** Across, 0.2
   is 80 units (400 per 1); up, 0.8 is 160 units (200 per 1). The step is drawn at about
   63 degrees where its true angle is 76 degrees, in the one figure whose point is a
   straight-line length. Smallest fix: use 200 per 1 on both axes (2.2 at x = 140,
   2.4 at x = 180) or note "axes not to the same scale" in the caption.

### Consistency

6. **Demo line 348 against line 195: the demo's arrival test is J < 1.005, the prose's is
   J < 1.01.** With 1.005 the standardized walk shows "has arrived" at step 36 (not 33),
   and the km walk at step 215 (not 195). A reader tapping "10 steps" sees the message at
   40, not after 33. Smallest fix: `return cost(wk, now(wk)) < 1.01;` and the comment above
   it "within 0.01 of the lowest cost".
7. **Scale figure, line 813: "J = 1.01" after 33 steps, while line 195 says the walk needs
   33 steps "to bring J below 1.01".** The true value is 1.0086. Smallest fix: label
   "J = 1.009" (or the km label's style "J < 1.01").
8. **Line 151: "The threshold is usually applied to the parameters."** Post 03 (its line
   441) teaches the threshold on the change in cost, and both forms are in common use (the
   transcript at 01:02:12 describes the cost form, R slide 51 the parameter form).
   "Usually" is not supported. Smallest fix: "The threshold can also be applied to the
   parameters."

### Links and terms

9. **Line 53: link text "Linear regression: the setup" does not match the post's title**,
   "Linear regression: the line, the hypothesis and its parameters". Post 03 has the same
   text. Smallest fix: use the real title, or keep the short form in both if the owner
   prefers it.
10. **Line 151: "epochs" is used with no reminder or link.** Post 03 defines it (its line
    440). Smallest fix: "after a fixed number of epochs (passes over the data, [Gradient
    descent](.../week-04/03-gradient-descent/))", or move the existing post 03 link here.
11. **Lines 190 and 505: "rings" of the cost and contour maps are used with no link to
    post 01**, which owns cost surface and contour line in Shared terms. Smallest fix: in
    the scale caption or line 195, "the rings of the contour map ([Finding the lowest
    point](.../week-04/01-finding-the-lowest-point/))".

## Overlap with post 03

- Nothing in post 04 repeats at length what post 03 owns. The short reminders are fine:
  ":=" means "becomes" (line 100), the three stopping rules in one sentence (line 151), ε
  and α as hyperparameters (line 159), and "a small rate times a tiny slope is a very short
  step" (line 195).
- Post 04's start and path for the scaling walks (10 − x at α = 0.1) are post 03's map walk,
  and the numbers agree (see above). The main example line 2 + x is new to post 04 and is
  used consistently.
- The other way round, for the main session: post 03 lines 46 to 55 sketch the derivation
  and define **partial derivative** in bold. Shared terms gives partial derivative to post
  04, which defines it in full at line 25. Post 03's line 55 should be cut to a one-line
  reminder with the existing forward reference. This is a fix in post 03, not here.

## Figure `grad` and the open "!"

At 375 by 812, in light and in dark, the table renders 305 pixels wide with 11 pixel labels
and no sideways scroll. Five evenly spaced columns, clear header rule, the two boxed means
stand out. It reads well. The 19 "word labels" are the numbers of a table (the minus sign
makes figure-check count them as words), which is the form the check itself recommends. No
fix is needed. If the "!" must go for the record, the smallest change is to leave the figure
as it is and note the false alarm.

## Rules

- No em or en dashes (the figures use the minus sign U+2212). No mention of the lecture,
  instructor, class, slides, exam or homework. No names. No rhetorical questions outside
  "Test yourself" (plain-writing check: one hit, inside Test yourself, allowed).
- Figures use tokens only. The demo's hex colours and pixel fonts follow the site rule that
  canvas demos choose colours for a dark canvas (atelier/04-blocks.md), as post 03 does.
- Notation matches week 3: $y^{(i)}$, $h_\theta(x^{(i)})$, $\theta_j$, $n$, $d$, $\alpha$,
  $\epsilon$, $\mu$. Corrections listed in the map are in: epsilon (not eta), thetas (not
  alphas).
- Picture before formula in every section with a formula. The last section, "What else
  affects convergence", is a list with no figure, which suits it.
- Length: figure-check `prose:` 2,796 words, at the 2,800 limit. Any addition above should
  be paid for by a cut.
- Coverage of the map: every heading and the kept question (01:09:54, ε as a constant:
  line 159) are present. "Added" items present: L1 and L2 worked on one vector, gradient
  named as the vector of partial derivatives.
