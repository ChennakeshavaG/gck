# Check: 07-feature-engineering-binning-and-encoding.md

Checked against transcript 01:12:36 to 01:26:33 (and a few minutes either side), M2 slides
44 to 56, the topic map section "## 07", "Shared terms", terms.md and the writer brief.

## Numbers recomputed

Every worked number was recomputed with a script (scratchpad `w3-07check/v.py`). All agree
with the post, its figures (SVG coordinates included) and the demo:

- 24 values, sorted as in the post; W = 28 / 3 = 9.33; edges 53, 62.33, 71.67, 81; counts
  3, 11, 10; rounding the edges to 62 and 72 moves no value.
- Equal depth 3 bins: 8, 8, 8; spans 53 to 67 (14), 68 to 73 (5), 75 to 81 (6).
- 4 equal width bins of 7: 3, 2, 11, 8. 4 equal depth bins of 6: the 67s split 1 and 2, the
  70s split 2 and 2 (line 107 and line 327 are right).
- Bin formula: 70 gives 1.82, bin 2; 81 gives 4. sqrt(24) = 4.90; Sturges 5.58.
- With 150 added: W = 32.33, edges 85.33 and 117.67, counts 24, 0, 1. Equal depth 8, 8, 9
  (the demo's rule would give 9, 8, 8; both are "about the same", nothing in the prose
  depends on it).
- 4 equal depth edges against post 04's quartile rule: Q1 67, Q2 70, Q3 75.5, the same cuts.
- BMI 22.86, 29.41, 20.31; GPA 8.24, 7.12, 4.42; difference 56; sqrt 2 = 1.41.
- Test yourself 1: [4, 14) 4 8 9; [14, 24) 15 21 21; [24, 34] the other six; depth 4 each.
  Test yourself 4: 1000 / 300 = 3.3 ones per column; 300 / 1000 = 0.3.
- COVID figure: ages and shapes give 0 of 4, 0 of 3, 2 of 10, 5 of 7; bar widths 20 and
  71.43 on a 100 scale; positions match 3 units per year.

No numeric error found.

## Wrong or doubtful facts

1. **Line 65.** "Some learning algorithms also work better with discrete columns, among them
   decision trees, the random forests built from them, and k-nearest neighbours." M2 slide 51
   says these "prefer discrete features"; "work better" is stronger than the source, and as
   general knowledge it does not hold well: decision trees split a continuous column at a
   threshold on their own, and k-nearest neighbours measures distance on numbers, so binning
   usually loses detail for both. Smallest fix: "Some learning algorithms are often run on
   discrete columns, among them ..." or keep the slide's word: "Some learning algorithms are
   said to prefer discrete columns, among them ...".
2. **Line 41.** "so construction is done by a person." Line 39 has just named polynomial
   expansion, which a tool does mechanically (square every column). The two lines pull
   against each other. Smallest fix: "so choosing which column to construct is usually done
   by a person." (M2 slide 49: "business logic from the domain".)
3. **Line 16.** "Binning and encoding are the two transformations used most." Not in the
   sources and not something that can be stated as fact. Smallest fix: "Binning and encoding
   are two common transformations."
4. **Line 331.** "It is also called dummy encoding." M2 slide 56 does say "One Hot/ Dummy
   Encoding", but in statistics and in some tools (pandas `drop_first`, R) "dummy encoding"
   means the k - 1 column form, which line 338 then describes separately. Smallest fix: move
   the name to line 338: "some tools keep $k - 1$ columns for $k$ categories, often called
   dummy encoding."
5. **Lines 45 and 52, figure `transform`.** The slide's third form is "S1-isComplete"
   (M2 slide 50) and the transcript says "whether the student has completed the course (the
   semester) or not" (01:15:45). The post turns this into "passed", with a made-up pass mark.
   The caption labels the numbers as made up, so this is a reading, not an error; flag only
   if the owner wants the source's word: "completed" in place of "passed".

## Missing content

6. **Line 24, selection.** The transcript adds that whether to drop or impute a column with
   missing values depends on the problem (01:14:44). The post only says such columns are
   dropped. Smallest fix: "and columns missing most of their values, when filling them
   ([Cleaning data, and missing values](.../week-03/03-cleaning-data-and-missing-values/))
   would be guesswork."
7. **Map tool not built as planned.** The map asks for a side-by-side of the same values
   binned both ways with the counts per bin. The post has separate `width` and `depth`
   figures and makes the comparison in prose (line 105); the demo can toggle the two. Fine
   if the writer chose this; the owner may want to know.
8. **M2 slide 51 and 52, small bullets.** "To improve the value spread" (binning) and "Good
   data scaling" (equal depth) are not stated. Line 116's "equal depth follows where the
   values are" covers the second loosely. Naive Bayes and minimum distance classifiers from
   the slide 51 list are left out, reasonably, since neither has been taught. No fix needed
   unless the owner wants the slide's list in full.

All map headings are present (the map's "Extraction and PCA" is the post's "Extraction and
selection"). All four kept questions are answered: the edge 62 (line 84), round against
square brackets (line 84), dropping the original column (line 338), strings against
numbers and the ICU study (lines 63 and 67). Both "Added" items are in (lines 94 and
346 to 353). The 28 / 3 = 9.33 correction is applied.

## Order of terms and links

9. **Line 20.** $n$ and $p$ appear with no reminder of what they stand for. Smallest fix:
   "far more columns than rows, small $n$ (rows), large $p$ (columns), ...". Later the post
   uses $n$ for the number of values (line 94), $N$ for bins (line 71) and $k$ for categories
   (line 338), each defined where it appears, so only line 20 needs it.
10. **Terms from weeks 1 and 2 used with no reminder link** (terms.md asks for a one-line
    reminder and a link):
    - line 56: discrete, continuous (week-02/08-types-of-attribute);
    - line 65: decision trees (week-01/01-what-machine-learning-is), random forests
      (week-02/02-reinforcement-learning); the link on that sentence covers only k-nearest
      neighbours;
    - line 331: categorical (week-02/08-types-of-attribute; it is linked two sections later,
      line 353);
    - line 353: Euclidean distance (week-01/06-unsupervised-learning);
    - line 340: sparse (week-02/09, linked at line 20; the inline "almost all zeros" may be
      enough).
11. **Line 67.** Label encoding is used before its section, with "(below)". Acceptable as a
    forward reference; noted only.

All nine link targets exist and are posts of weeks 1 to 3. Feature extraction's two
meanings are handled (line 22), so the clash with terms.md is explained, not a slip.

## The reader

12. **Figure `outlier`, caption and line 116.** The equal depth counts 8, 8, 9 appear only
    in the figure's aria-label and boxes; the prose says "still splits the real values into
    groups". Fine as is; noted because the reader sees a 9 that no sentence explains (the
    25th value goes to the top bin).

No skipped step found in the binning working: the width formula, every edge, the brackets
and the floor formula are each explained.

## Rules

13. **Line 94, "Sturges' rule".** A person's name, through the name of a rule. The brief
    forbids names of people; this is a standard term, so it is the owner's call. Smallest
    fix if wanted: "another rule, $1 + \log_2 n$, gives about 5.6, so 6."
14. **Length.** figure-check reports 2,716 words of prose; the brief asks for about 2,000 to
    2,500.
15. **figure-check "?" lines.** Section "Extraction and selection" has no visual (the `kinds`
    figure covers it in part); `kinds` has 6 full-contrast labels; labels "W = (81 - 53) / 3
    = 9.33" (24 characters) and "depth = 24 / 3 = 8" (18) are over 16.

Clean on the rest: no mention of the lecture, instructor, class or slides; no exam or
course administration; no em or en dashes; no "not just X, it's Y"; no rhetorical question
outside Test yourself (the checker's four hits are all Test yourself questions); figures
use tokens only. The demo writes colours and pixel fonts directly, which is the site's
convention for the dark canvas (Atelier 04-blocks, visuals skill line 304), so not a
finding.
