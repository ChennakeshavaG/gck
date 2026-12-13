# Check of 05-random-variables.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables.md`.
Checked against the writer brief, the topic map section `## 05-random-variables.md`,
`transcript.md` 01:33:26 to 01:48:00, `slides.md` slides 28, 29 and 31, and the linked posts
(ism week-02/04, week-02/06, week-04/05, week-05/01, week-05/06; ml week-02/07, week-02/08).
Browser: own tab at 375 by 812 and 320 by 700, light and dark; `figure-geometry.js` reports
no problems at 320 in either theme; no sideways scroll; the three `$$` formulas and the table
fit at 320 (252 and 280 px).

Result: 4 must fix, 5 suggestions.

## Must fix

1. **Line 67: the reason given for "cannot be listed" is false.** "Between any two heights
   lies another, so the values cannot be listed." The fractions also have another fraction
   between any two, and they can be listed (they are countable). Squeezing one value between
   two others does not make a set uncountable. Source: slide 29 says only "any value along a
   given interval". Fix: "A person's height can be any value in a range such as 150 cm to
   200 cm, filling the whole stretch with no gaps, so the values cannot be listed."

2. **Line 328: "The table counted there ... is their joint distribution" says the wrong
   thing, and says it as if new.** "Their" covers $X_1, \dots, X_n$ and $Y$, but the table
   post 01 counts (post 01 lines 54, 82) is $P(X_1, \dots, X_n \mid Y)$, one table per class:
   the joint distribution of the features within a class, which post 01 already names.
   Fix: "The table counted there for each class, a probability for every combination of the
   features' values, is the joint distribution of the features given the class, as that post
   calls it."

3. **Line 122: "Its table of eleven probabilities" points at a table that is not there.**
   Week 2 post 06 (lines 82 to 89) gives the eleven probabilities as a bar figure and one
   sentence, with no table. Fix: "Its eleven probabilities, drawn there as bars, were the
   distribution of a random variable."

4. **Line 345 (Test yourself 5): "question 2 of Five probability problems, worked" sends the
   reader to the wrong place.** That post's problems are Examples 1 to 5, and Example 2 is
   also about two dice (the sums), so a reader looks there. The "at least one 6" question is
   question 2 of its Test yourself (week-02/06 line 238). Fix: "Compare it with question 2
   of the Test yourself in [Five probability problems, worked](...)."

## Suggestions

5. **Line 141: the prediction is answered just above it.** The table at lines 133 to 139
   already shows 25 cells for "no sixes", so "predict which rule puts the most probability on
   a single value" has no work left. Fix: move the table below the demo, after line 324, or
   ask the question before the table.

6. **Demo: the default view is mostly empty space.** All rules share one bar scale
   (`MAXN = 25`, `TALL = 88`), which is right for comparing rules, but for the default rule,
   the sum, the tallest bar is 21 units high, leaving about 80 units blank between
   "P(X = x): cells out of 36" (y 260) and the bar tops; the pair number's bars are 3.5 units,
   a line. Fix: either say on the canvas "one scale for every rule", or move the label down to
   about y 290 so the gap closes. Nothing is wrong in what it draws.

7. **Line 37: `int x(Outcome o)` while the definition says real numbers.** The post's own
   marks in halves (line 65) would not fit an `int`. Fix: `double x(Outcome o)`.

8. **Line 47 says "Going through them by their sum"** but the order within one sum (by the
   first die) is only shown, never said, and the demo code relies on it. Fix: "by their sum,
   and within one sum by the first die".

9. **Overlap with week 2 post 06 (F).** The `sumgrid` figure (grid with sums, sum 7 filled,
   eleven bars with 7 filled) redraws that post's `sums` grid and bar figures almost exactly.
   It is the map's stand-in for the demo, so it can stay; consider one clause saying it is
   the same grid as there.

## Sections with nothing to report

- **A. Facts (other than 1 to 3).** Every number recomputed: $6^2 = 36$; pair numbering
  (1,1) 1, (1,2) 2, (2,1) 3, (1,3) 4, (2,2) 5, (3,1) 6, as the code sorts it and as the demo
  shows; the five distributions, each out of 36: pair number 1 each; sum
  1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1; larger face $2k - 1$: 1, 3, 5, 7, 9, 11; sixes 25, 10, 1;
  first die 6 each; all add to 36. The demo, tried at 375 wide on all five buttons, draws
  exactly these on the grid and in the bars, with the rule's value in each cell. Answers 1 to
  6 are right (1/8, 3/8, 3/8, 1/8; 3/36 = 1/12; ten half-star values; 5/36 and 11/36;
  11/36). Figures `maps`, `notrv`, `kinds`, `rvdist`, `onecell`, `sumgrid`: coordinates,
  filled cells (sum 7 on the anti-diagonal, first die 1 as the first column), bar heights
  (12 units per cell) and aria-labels match the prose.
- **B. Missing.** Every heading and all five kept questions of the map are in, as are the
  three corrections (6^n, "countable", probability 0 for one exact value). Nothing of
  substance in 01:34:35 to 01:47:38 is left out.
- **C. Order of terms.** Clean: sample space and event linked at line 7, $\mathbb{R}$ and the
  arrow explained, "countable" explained, "joint distribution" linked to post 01.
- **D. The reader.** Clean.
- **E. Site rules.** Clean: three front matter fields, no lecture talk or names, links use the
  week's file names (01 and 06 exist), no hex or font sizes in SVG figures; the demo's hex
  colours follow the site's rule that canvas demos choose colours for the dark canvas.
- **The page before any script runs.** Makes sense: the `sumgrid` figure and the table at
  lines 133 to 139 carry every distribution the demo shows; without the script the demo's
  code shows as a code block, as the site does for every demo.

## The two choices the caller asked about

- **"Exactly 160 cm" for the lecture's unclear 130.6 or 136 cm** loses nothing. The point
  (one exact value of a continuous random variable has probability 0) does not depend on
  the number, and 160 lies inside slide 29's own range of 150 cm to 200 cm, which 130.6 and
  136 do not, so it fits the figure's axis better than either.
- **Slide 31's numbering over slide 28's ink** loses nothing. The post matches slide 31 for
  every pair it lists (1 to 6), slide 28's "(1, 2) - 3, (2, 1) - 4" is marked unclear in
  `slides.md`, and line 47 says any order and any start (100 to 135) give a random variable,
  which covers both the ink and the spoken order.

## Unsure

- Whether finding 4 should be a suggestion: the reader would probably find the right
  question in the end, but Example 2 is a likely wrong first stop.
- `onecell`'s right grid has no number on its column of six; the caption and label "6 of 36
  cells" carry it, which seemed enough.

## Fixes applied

1. Applied as proposed: the height sentence now says the values fill the range with no gaps, so they cannot be listed. The false reason (another value between any two) is gone.
2. Applied, with the wording matched to week 5 post 01 line 54, which says "the joint distribution of the features in the class": "The table counted there for each class, a probability for every combination of the features' values, is the joint distribution of the features in the class, as that post calls it."
3. Applied as proposed: "Its eleven probabilities, drawn there as bars, were the distribution of a random variable." Checked against week 2 post 06: a bar figure (`sums`) and one sentence, no table.
4. Applied as proposed: "question 2 of the Test yourself in Five probability problems, worked". Checked: week 2 post 06, Test yourself question 2 is "at least one die shows a 6".
5. Applied: the table moved below the demo, introduced by "Counting the cells for each value gives these, each count out of 36". The prediction now comes before any count is shown. The page still makes sense with no script: the `sumgrid` figure and the table carry every distribution.
6. Applied the first option: the canvas says "fixed scale" at the right of the bar label (same line, y 260), and the sentence before the demo says the bars share one fixed scale so heights compare from rule to rule. Declined the second option, moving the label to y 290: the number-of-sixes bar (25 cells) reaches y 288 with its count at y 283, so the label would collide with it.
7. Applied: `double x(Outcome o)`.
8. Applied: "Going through them by their sum, and within one sum by the first die, gives ...".
9. Applied: one sentence after finding 3's fix, "The figure below redraws that post's grid and bars."

Checks after the fixes: figure-check has no "!" lines (prose 2,796 words by its count, was 2,741); plain-writing check has no hits; `figure-geometry.js` reports no problems at 375 and 320 in light and dark, no sideways scroll, formulas and the table fit at 320; the demo was tried on "sum" and "sixes". `npm test`: only "every link leads somewhere" fails, on links to week 3 posts being written now; none of the failing links is in this post.
