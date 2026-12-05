# Check of 05-sampling-and-imbalanced-data.md

Checked against transcript 00:55:57 to 01:08:23, M2 slides 38 to 40, the topic map section
"## 05", terms.md and week-01/03. All worked numbers recomputed with a script (scratchpad
`w3-05check/nums.py`): 2000/8000 = 1/4, 500/8000 = 1/16, k = 40/8 = 5, 20/520 = 3.8 percent,
196 and 4 of 200, 198/200 = 99 percent, 440 rows lost, 5 to 1, 49 to 1, the test answers
(240 and 60; 880 rows; 980/20 = 49). All correct. Figure labels checked against their
coordinates: `ways` (8 picked in each panel; systematic 3, 8, 13 ...; stratified 4, 2, 1, 1
from groups of 20, 10, 5, 5; cluster one group of 8), `spread` (small samples 15 to 50
percent, large 27.2 to 32.4, flawed 13.0 to 17.0, true line at 30), `always` (198 and 2),
`resample` (49 + 5 + 49 triangles, 44 faint, 48 copies), `synth` (the joined neighbour is the
nearest rare row; the new row sits at t = 0.45 on the line). All correct. The `shape` dots
were rendered and show the six shapes at 8000 and 2000 and broken shapes at 500.

## Wrong or overstated facts

1. **Line 309**, "no algorithm works it out". The source (01:08:15) is hedged: "not as such,
   as far as she has noticed". As general knowledge the statement is too strong: when
   resampling for training, the class ratio is commonly chosen like a hyperparameter, by
   trying several and scoring each on validation rows. Fix: "How much imbalance to build in
   follows from the idea being tested: it is chosen, not computed, and given to the program
   that makes the data as a setting."
2. **Line 294**, "Synthetic data is rows made by a program from the real rows". Too narrow, and
   it clashes with line 309, where synthetic data carries "a new pattern ... that does not
   exist yet" (01:07:24). Synthetic data is made by a program, often modelled on real rows
   but also from a simulation or a stated pattern. Fix: "rows made by a program, not
   recorded from real cases, usually modelled on real rows."
3. **Line 237**, "More rows remove sampling noise". More rows reduce it (slide 38: "Increase
   sampling size"; line 228 itself says "makes the error smaller"). Fix: "More rows reduce
   sampling noise".
4. **Line 290**, "Week 1 lists two other remedies". Week-01/03 lines 173 to 177 list four
   besides resampling: collect more rare rows, weight the classes, split in a stratified way,
   judge by per-class results. Fix: "Week 1 lists other remedies too, among them ..."
5. **Line 32**, "The demo holds the same 8,000 points." The demo's points are a different
   random draw from the figure's (decoded the figure path and regenerated the demo data: only
   about 27 percent of positions coincide, about what chance gives on the shapes). Fix: "The
   demo holds 8,000 points made the same way."

## Missing content

6. **Line 241**, the four ways are presented as the whole set. At 01:01:04 the source says
   these are only a few of the kinds of sampling. Fix: heading or first sentence "Four common
   ways to pick", or add "There are other kinds; these four are the common ones."

Everything else in the range is in the post: instance selection, rare disease against
transaction volume, the representative subspace with 8000 / 2000 / 500, the slide 38 lines on
training, validation and test sets, sampling noise and sampling bias, the four methods,
strata as class, the 500 bananas and 20 apples, the 20 percent per cluster idea (taught as
proportional stratified, as the owner decided), 490 against 10, "always look at the class
distribution", and all four kept questions (198 against 2; terabytes; baseline on real data
and no mixing; is synthetic data safe; how much imbalance).

## Order of terms and links

7. **Line 290**, "recall" is used with no reminder and no link (terms.md: week-01/03; only
   answer 5 explains it). Fix: "judging the model by its recall on the rare class (the share
   of rare cases it finds), not by accuracy alone", and make "Week 1" a link to
   week-01/03-when-the-data-is-wrong.
8. **Lines 277 to 290**, "under sampling" and "over sampling" are two words; week-01/03 line 174
   writes "oversampling" and "undersampling". One spelling across the course; the main session
   picks which, and terms.md should carry it.
9. **Lines 17 and 273**, link text "Judging a model, and the workflow"; the post's title is
   "Judging a model, and the machine learning workflow". Fix the link text.
10. **Line 9** (for the main session, not the writer): the post uses "sample" for a set of rows
    and says so plainly, while terms.md has "sample: one row". The post handles it well;
    terms.md needs the second meaning at handover. Also new here for terms.md: instance
    selection, representative sample, sampling noise, sampling bias, strata, proportional
    stratified sampling, SMOTE.

All link targets are posts of weeks 1 to 3 and exist.

## The reader

11. **Captions of `always` (line 270), `resample` (line 283) and `synth` (line 298)**: none says
    which mark is which class. Only the aria-labels say triangles are "no" (common) and squares
    "yes" (rare). Fix: add "Triangles are no, squares are yes." to the `always` and `resample`
    captions, and "Squares are the rare class." to `synth`.
12. **Line 228**, "Below 500 the pattern is lost" against caption line 27 "at 500 they break up"
    and the `shape` panel label "shapes hard to count". Fix: "At 500 and below the pattern is
    lost".
13. **Line 250**, "every 7th row falls on the same day of the week" holds only with one row per
    day. Fix: "in daily sales records, one row per day, every 7th row ...".
14. **Line 275**, "a univariate look at one column, like a box plot": a box plot is for a number
    column, and a class column is counted, so "like" may suggest drawing a box plot of classes.
    Fix: "a univariate look at one column, as a box plot is for a number column".

## Rules

No findings. No em or en dashes, no curly quotes, no mention of the lecture, instructor, class
or slides, no names, no exam or course administration, no "not just X" family, no slogans.
The six questions the plain-writing checker flags are all in "Test yourself". Figures use
tokens only. The demo's hex colours and pixel fonts follow the site's rule for canvas demos
(atelier 04-blocks, line 73: the canvas stays dark and demos choose colours for it), as every
other week 2 and 3 demo does.

## For information

- Prose is 2,573 words, a little over the 2,000 to 2,500 asked for.
- figure-check.py: "? section 'Why work on a sample' has no visual"; no "!" lines; labels
  11.2 px at 375 and 9.2 px at 320.
- The topic map said the post "notes what the lecture called them" for the sampling
  correction; the writer brief says not to mention that anyone was wrong. The post follows the
  brief, which is right.
