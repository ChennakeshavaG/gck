# Check: 03-a-zero-count-and-laplace-smoothing.md

Checked against `slides.md` (slides 15 to 18), `transcript.md` 00:35:40 to 00:57:24, the
topic map section, and the writer brief. Every number was recomputed with exact fractions.
The demo was read, run in the in-app browser at 375 wide (light) and 320 wide (dark), and
checked on five messages against an independent computation.

## Must fix

1. **The posterior division does not give the answer it states** (lines 160 to 169).
   The display divides the rounded terms: 0.0000103 / 0.001344 = 0.00766, which rounds to
   **0.0077**, not 0.0076; and 0.001334 / 0.001344 = 0.99256, which rounds to **0.9926**,
   not 0.9924. The stated 0.0076 and 0.9924 are right for the exact values (0.0076499 and
   0.9923501), but the exact values sit almost on the rounding boundary, so any rounded
   working shown on the page lands on the wrong side. A reader who checks the division gets
   a different number. Fix: show the working with enough figures, for example terms
   0.00001028 and 0.0013340, sum 0.0013443, quotients 0.00765 and 0.99235, then "about
   0.0076 and 0.9924"; or show the ratio form, $P(N \mid \cdot) = 1 / (1 + 129.72)$. The
   0.0075 and 0.9925 from the rounded products (line 171) are right as written.

2. **Caption of figure `before` is false** (line 73): "its four Money factors are the
   largest in the figure". The normal prior 17/24 = 0.708 in the same figure is larger than
   4/7 = 0.571. Fix: "its four Money factors are the largest word factors in the figure" (or
   "the largest in its row").

3. **Normal and spam do not keep the same marks across the week** (brief rule 4, "the same
   thing keeps the same mark ... across the week"). Post 02's `answer` figure fills normal
   with the accent and spam with muted; its `tally` figure marks normal with triangles and
   spam with squares. This post's `bars` figure does the opposite: spam (after smoothing)
   is the accent fill and normal is a hollow surface bar with a muted outline. Inside `bars`
   itself the winner is hollow before smoothing (normal, 1) and filled after (spam, 0.9924),
   so at 320 wide in dark the "before, normal 1" bar reads as an empty track. The demo uses a
   third scheme, normal blue and spam orange. Fix: pick one rule for the week and use it in
   `bars` (for example post 02's: normal accent, spam muted, both filled, each also labelled),
   and say in the demo's caption or prose which colour is which class (the canvas labels
   help, but the static bars should match post 02).

4. **The demo's message line is cut off at the right edge** when all four words appear two
   or more times. Seen at 375 wide with every count at 5: "message: Dear x5, Friend x5,
   Lunch x5, Mon" and the rest clipped (47 characters at 13 px monospace is about 367 canvas
   units on a 340 canvas). Fix: drop the "message: " prefix (the longest line is then about
   308 units), or use 12 px, or break the line after two words.

## Suggestions

5. **An overclaim about why the count is 0** (line 94 "Lunch is missing from spam only
   because 7 spam emails are a small sample"; line 372 "The count is 0 because the sample is
   small"). The data cannot show that spam never mentions lunch is false; it may be. The
   brief's lesson on "always, never" applies. Fix: "most likely because", "may be 0 only
   because".

6. **aria-labels say "circled" where the figure draws a box** (`before`, line 431: "The
   0/7 factor is circled"; `after`, line 485: "The 1/11 factor ... is circled"). Both draw an
   accent-outlined rectangle. Fix: "outlined" or "boxed". (The `table` figure does draw a
   circle, so its label is right.)

7. **The demo prints 0.098 for the Dear Friend normal term** where post 02 prints 0.0980
   (`String(Number(v.toPrecision(3)))` strips the trailing zero). Fix: use
   `v.toPrecision(3)` directly so it shows 0.0980.

8. **"Posteriors" is used (line 24) one paragraph before its reminder link** (line 26, Prior,
   likelihood, posterior and evidence). Fix: move that link to the first use on line 24.

9. **Length.** Prose outside formulas and code is about 2,800 words by a rough count, above
   the 2,000 to 2,500 aimed for. Nothing in it is padding that stands out; the "When
   smoothing is needed" and "A zero count is not a missing value" sections could each lose a
   sentence if the owner wants it shorter.

## Section by section

- **A. Facts.** Apart from findings 1 and 2, every number checks: $\frac{17}{24} \cdot
  \frac{3}{17} \cdot (\frac{1}{17})^4 = \frac{1}{668168} = 1.50 \times 10^{-6}$; spam 0;
  posteriors 1 and 0; the smoothed table (rows 12, 8, 5, 7; columns 21, 11; 32) and both
  columns adding to 1 ($\frac{21}{21}$, $\frac{11}{11}$); $\frac{2}{194481} = 1.03 \times
  10^{-5}$ and $\frac{625}{468512} = 0.001334$; ratio 129.7 ("about 130 times", line 142);
  usual priors $1.11 \times 10^{-5}$ and $0.00113$; three Moneys $2.54 \times 10^{-5}$
  unsmoothed, $\frac{1}{9261} = 1.08 \times 10^{-4}$ and $\frac{125}{42592} = 2.93 \times
  10^{-3}$ smoothed, posterior 0.965; Money only 0.0311 against $8.5 \times 10^{-6}$,
  posterior 0.9997; Dear Friend 0.892, smoothed with email priors 0.857; Dear $\frac{8}{17}
  \approx 0.47$ to $\frac{9}{21} \approx 0.43$; $\alpha = 2$ answer ($\frac{2}{15}$,
  $\frac{6}{15}$, column $\frac{15}{15}$). The `bars` widths are right (0.0076 x 172 =
  1.31, 0.9924 x 172 = 170.69). The `smoothed` boxes sit on the total column and total row.
  The corrections in the map are all carried: four Moneys, the denominator is not 0, the
  classifier does decide, the two ways of taking the priors, $0.00001 + 0.00133$, $P(L,
  M^4)$ in full.
- **Demo.** The code multiplies the email prior by $\frac{N_{ic} + \alpha}{N_c + 4\alpha}$
  once per occurrence, which is right. Checked on screen against my own numbers: Lunch +
  4 Money at $\alpha = 0$ ($1.50 \times 10^{-6}$, 0, 1.0000), $\alpha = 0.5$ ($5.07 \times
  10^{-6}$, 0.00101, 0.9950), $\alpha = 1$ ($1.11 \times 10^{-5}$, 0.00113, 0.9903), Dear +
  Friend at $\alpha = 0$ (0.098, 0.0119, 0.8917), all words 5 at $\alpha = 1$ ($3.83 \times
  10^{-14}$, $1.05 \times 10^{-14}$, 0.7843): all match. The prose after it (0.16, 0.48,
  0.82, 0.96, 0.99) matches. Hit areas are 54 by 46, fine for touch. Hex colours and px fonts
  in the canvas follow the site's convention for demos (Atelier: the canvas stays dark in
  both themes). Before any script runs, the four static figures and the prose around the
  canvas carry the whole argument, so the page makes sense without it.
- **B. Missing.** Nothing of substance. Every kept question (00:41:04, 00:43:12, 00:43:35,
  00:44:13, 00:49:09, 00:49:21, 00:50:53, 00:51:41) is answered where it arises, and the
  student's first suggestion $P(L \mid N)$ (00:39:07) is on line 26. On what the writer left
  out: the hand-copied added slide was only a working surface, nothing was lost; the caption
  mishearings carry no content; the exam wording kept its substance ("used when a problem
  asks for it", line 108; "needed only when the probabilities themselves are asked for",
  line 154); no lecture is named. "$P(N)$ is usually written last" is kept as line 63.
- **C. Order of terms.** Clean apart from finding 8.
- **D. The reader.** Clean. The deny-overrides analogy is short, comes after the plain
  explanation and fits this reader.
- **E. Site rules.** Clean. Three front matter fields; no colour, size or font in the SVG
  figures; no `text` blocks; no mention of the lecture, slides, exam or people; every link
  uses a valid file name (week 3 links point at `07-the-law-of-total-probability`, which is in
  the writer brief's list). No formula overflows at 320 (the widest inline one, the sum on
  line 160, is 269 of 280 px).
- **F. Overlap.** Clean. The general formula is one paragraph with a link to post 04; post
  02's Test question 4 (Lunch alone) points here rather than repeating it.

## Unsure

- Whether the owner wants the week's normal and spam marks to follow post 02 (normal
  accent) or "accent marks the winner"; post 02's `answer` figure fits both readings, since
  normal wins there.
- The demo's "both terms are 0: no decision" branch cannot be reached with this table (every
  normal count is above 0). It does no harm.
- The transcript's "the new values must be used, never the old ones" (00:53:27) sits beside
  the post's statement that keeping the email priors is the more common way (line 156). The
  post frames it as a choice, which is correct; it does not contradict the lecture outright.

## Fixes applied

1. Applied, with a change to the suggested numbers. The exact posteriors are 0.0076499 and
   0.9923501, so the spam posterior sits 0.0000001 from the boundary: the suggested working
   (0.0013340 over 0.0013443) gives 0.99234, which rounds to 0.9923, not 0.9924. The display
   now shows the sum and both quotients with ten decimal places (0.0000102838 +
   0.0013340107 = 0.0013442945; quotients 0.00764996 and 0.99235004, so 0.0076 and 0.9924),
   with one sentence saying why so many digits are shown. The inline sum, which was too long
   for a sentence at this length, moved into the display. The 0.0075 and 0.9925 sentence
   stays as it was.
2. Applied: the `before` caption now says "the largest word factors in the figure".
3. Applied. `bars` now follows post 02's `answer` figure: normal filled with the accent,
   spam filled with muted, both filled, each labelled; the aria-label and caption say so.
   The demo no longer uses blue and orange or any colour written directly: it reads
   `--bg`, `--surface`, `--fg`, `--muted`, `--line`, `--accent` and `--font-mono` from the
   page's computed styles on every draw, paints its own background with `--bg`, and redraws
   after a click anywhere on the page (the theme switch) and when the device theme changes.
   Normal is the accent and spam muted, with the class name beside every bar and number; the
   posterior track is an outline. The prose before the demo says which colour is which.
   Note: no other demo on the site does this yet (the week 2 demo also uses hex colours on
   the always-dark canvas, as Atelier describes); this demo now follows the page theme.
4. Applied: the "message: " prefix is dropped. With every count at 5 the line reads in full
   at 375 and 320.
5. Applied: "may be missing from spam only because" (line 94) and "most likely because the
   sample is small" (missing-value section). Checked against the transcript: no source
   claims spam never mentions lunch.
6. Applied: both aria-labels now say "outlined".
7. Applied: `v.toPrecision(3)` directly; the demo shows 0.0980 for Dear Friend at alpha 0.
8. Applied: the Prior, likelihood, posterior and evidence link moved to the first use of
   "posteriors".
9. Applied in part: about 90 words cut where a sentence repeated a figure or a neighbour
   (the repeated "same amount into every cell", the totals sentence under the smoothed table,
   "Smoothing is needed when...", "That solves a different problem", the filter sentence).
   No content lost. Prose is now about 2,520 words by a count that includes link text.

Checks: figure-check no "!" lines; plain-writing check only the earlier hits (a cross-reference
and the questions of Test yourself); figure-geometry clean at 375 and 320, light and dark;
no sideways scroll at 320; the demo tried in both themes (Lunch with four Moneys, Dear Friend
0.0980 / 0.8917, every word at 5 with alpha 1: 0.7843).
`npm test`: 26 of 27 pass. The site-build test stops on week 3 `02-the-multiplication-rule.md`
(figure "chain" used but its block not found), a post another agent is rewriting now; it
failed the same way on four runs. This post renders on the dev server with no error.
