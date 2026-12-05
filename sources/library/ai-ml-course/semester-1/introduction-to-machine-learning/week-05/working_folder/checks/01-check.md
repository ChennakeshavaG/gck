# Check: 01-regularization-and-ridge-regression.md

Checked 2026-12-05 against transcript 00:04:30 to 00:27:30 and 00:38:38 to 00:43:00, R slides
75 to 88, the week-05 topic map (section 01, Shared terms), terms.md and the writer's brief.
Line numbers are those of the post file.

## Numbers recomputed

Scripts in the checker's scratchpad (`w5-01-check/plants.py`, `w5-01-check/demo.js`, the
demo code run unchanged in node). Every number below matches the post, its figures and
their aria-labels.

| What | Recomputed | Post |
| --- | --- | --- |
| steep line 1.5x through (1.0, 1.5), (1.6, 2.4) | slope 1.5, intercept 0 | yes |
| test SSE, steep | 0.09 + 0.36 + 0.49 = 0.94 (misses 0.3, 0.6, 0.7) | yes |
| test SSE, 0.6 + x | 0.01 + 0.01 + 0.01 = 0.03 | yes |
| costs, no constant factors, lambda 1 | 2.25 and 1.05 | yes |
| costs, lambda 0 | 0 and 0.05 | yes |
| costs with 1/2n and 1/2, n = 2 | 1.125 and 0.5125 | yes |
| best line, lambda 0 (full cost) | slope 1.5, test SSE 0.94 | yes |
| best line, lambda 0.045 | slope 1.000, intercept 0.65, test SSE 0.0475 | yes (0.05) |
| best line, lambda 1 | slope 0.1239, intercept 1.789, test SSE 3.1497 | yes (0.12, 3.15) |
| best line, lambda 1e10 | flat at 1.95, test SSE 4.0675 | yes (4.07) |
| gradient step 1 (alpha 0.1, lambda 1) | misses 0, slope 1.5 x 0.9 = 1.35 | yes |
| gradient step 2 | misses 0.15, 0.24 at slope 1.35; 1.215 + 0.0267 = 1.2417 | yes (1.24) |
| degree demo, errors | d1 0.253 / 0.220, d3 0.088 / 0.044, d4 0.083 / 0.051, d6 0.036 / 0.071, d9 0.000 / 0.811 | yes |
| degree demo, largest weight | 2.75 at d3, 778 at d9 | yes |
| lambda demo | lowest test 0.051 at 0.001, weight 3.23; at 100: 0.677 / 0.683, weight 0.00 | yes |
| Test yourself 1, 2, 4 | 4 and 1.25; 0.2 and 0.3; 1.94; R-squared 0 | yes |

Figure coordinates checked against the data for `two`, `zoom`, `cost`, `slope`, `norm`,
`lambda` and `shrink`: points, lines, bar lengths and tick positions agree with their labels.
The ridge update puts $\lambda\theta_j$ inside the $\alpha$ bracket, which is correct (R slide
88 prints it outside; the slide's rewritten form agrees with the post).

## Wrong facts

None found.

## Missing content

1. **Line 18 to 20.** R slide 82, shown at 00:09:39, gives the causes: overfitting comes
   from features that are noisy or unrelated to the target, underfitting from features that
   do not capture the pattern. The post does not say this. Fix: one clause in each of the
   degree 1 and degree 9 bullets.
2. **Line 18.** At 00:05:59 an underfitted model is described as one that hardly learns from
   its training data. Small; could join the degree 1 bullet ("the model barely uses what the
   training rows show").

## Reader

3. **Line 740.** "In step 2 the slope shrinks to 1.215. The line now passes under both
   plants, by 0.15 and 0.24". The misses 0.15 and 0.24 belong to the line at the start of
   step 2 (slope 1.35); a line of slope 1.215 would miss by 0.285 and 0.456. The arithmetic
   is right, the order of the sentences suggests otherwise. Fix: "At the start of step 2 the
   line, slope 1.35, passes under both plants by 0.15 and 0.24, so the data part is 0.027.
   The shrink takes 1.35 to 1.215, and the slope ends at 1.24."
4. **Line 424 to 427, figure `lambda` middle panel.** The ridge line for lambda 0.045 is
   0.65 + x (test SSE 0.05). The "flatter line" of figures `two`, `zoom` and `cost` is
   0.6 + x (test SSE 0.03). Both have slope 1, so a reader comparing the figures sees one line
   with two test errors. Fix: label the panel "0.65 + x" and add a clause: "the best line of
   slope 1 passes through the middle of the two plants, 0.05 above the flatter line used
   earlier".
5. **Line 427, figure `lambda` bottom panel.** In the worked example $\lambda = 1$ makes the
   slope 1 line cheaper than the steep one; in this figure $\lambda = 1$ gives a slope of
   0.12. Both are correct (the worked example compares two given lines and leaves out the
   constant factors; the figure finds the best line with them), but the post does not say
   why the same $\lambda$ gives such different lines. Fix: one sentence: "The worked example
   only compared two lines; the best line at $\lambda = 1$ is flatter still, and with the
   factors put back the penalty counts twice as much against the fit."
6. **Line 313 to 317.** The table defines bias and variance of a model, which
   [Bias, variance and overfitting] (week-04/09, line 64) already explains. Its bias
   definition differs: week-04/09 says "how far predictions are from the pattern, on average
   over many training sets"; this post says "off on average, because it is too simple". Fix:
   use week-04/09's wording and link it, keeping the bias term row as the new part.
7. **Line 431.** "ten times larger at each stop": the first step is 0 to 1e-7. Fix: "after
   0, ten times larger at each stop".
8. **Line 728 and 738.** Gradient descent and the partial derivative are used with no
   reminder of where they were explained (week-04/03 and week-04/04, not written yet). Fix:
   name the posts in plain text as line 412 does.
9. **Line 18 to 19.** "high bias, low variance" is used before the section that explains it
   (line 309). The link at line 7 covers it in part. Low; could say "(explained below)".

## Trial lessons

10. **Two data sets, decimals.** The worked examples use the five plants and the demos use
    the wave data; the plant numbers are decimals (1.0, 1.6, 1.5, 2.4). The decimals follow
    the source example (misses 0.1 and 0.2, slopes 1.5 and 1) and the map asks for the
    degree demo, so this is a note, not a fault.
11. Picture before formula: kept every time (`zoom` before the ridge cost, `norm` before the
    L2 form, `shrink` before the update). Worked table shows its inputs. Notation matches
    week 3 ($y^{(i)}$, $h_\theta$, $n$, $d$). Prose is 2,799 on the figure-check line, at
    the 2,800 limit.

## Rules

12. **Line 330.** "The example for the rest of this page" talks about the post itself. Fix:
    "The running example is five plants".
13. **Both demos** draw their own slider on the canvas instead of a native range input (the
    visuals skill asks for one). The track's hit band is 42 units and the buttons 44 units
    tall; at 320 wide the canvas is drawn about 0.82 to scale, so both are near 35 px, under
    the 44 px rule. Taps worked in the test below.
14. No em or en dashes, no mention of the lecture, the instructor, the class or the slides,
    no names, no questions outside "Test yourself", no colour, size or font written in a
    figure (the canvas colours are allowed by the Atelier).

## Browser check (light, 375 by 812 and 320 by 700)

- No sideways scroll at either width: the page's scroll width equals the viewport (375,
  320). All nine figures sit inside the column (35 to 285 at 320). Both tables fit (280 of
  280 at 320). `figure-geometry.js`: "No problems found" at both widths once the demos had
  started.
- Three display formulas are wider than their box and scroll inside it (overflow auto), so
  nothing runs past the edge, but each needs a sideways swipe: the ridge cost (line 355;
  347 against 307 px at 375, 252 at 320), the two worked costs (line 387; 318 against 307,
  252), and the ridge update (line 732; 381 against 307, 252). Shortening `\text{flatter}`
  to `\text{flat}` in line 388 might bring that one inside at 375; the other two would need
  splitting, which is the owner's call.
- Demo "Change the degree": draws at both widths; "more" stepped 1 to 2 to 3 (degree 3:
  training 0.09, test 0.04, largest weight 2.8), and a tap on the track jumped to degree 7.
- Demo "Change lambda": draws at both widths; a tap on the track went to 0.001 (0.06, 0.05,
  weight 3.2) and to 100 (0.68, 0.68, weight 0.0, flat line).

## Coverage that is in place

All eleven headings of the map's section are present (the first as the opening paragraph).
All four kept questions are answered where they arise: bias term (line 311 to 319),
variance from statistics (321), why add the penalty (373), the update from the derivative
(728). The correction on the constant factors is made (383, 392). The three additions are
in: `alpha` in scikit-learn (364), Tikhonov (362), scaling before a penalty (403).
