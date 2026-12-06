# Check: 01-why-linear-algebra.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra.md`
Sources: W1 transcript 00:06:58 to 00:07:59, 00:09:55 to 00:10:56, 00:11:45 to 00:18:18,
00:23:37 to 00:28:48; slide 1 (title only); no notes pages.
Checked 2026-12-06 against the checker brief.

## What was recomputed

A script (pure Python, exact fractions) checked every number:

- Even and odd: 16 = 2 x 8, 5 = 2 x 5/2, 5 = 2 x 2 + 1, 7 = 2 x 3 + 1, 8 = 2 x 4; labels 0, 1, 0, 1, 0, 1, 0, 1 in the `matrix` figure. All correct.
- `sales`: 12 + 30 = 42, 8 + 25 = 33, 20 + 14 = 34, 5 + 40 = 45. All correct.
- `lowrank`: the full house has rank 3 (rows 4 and 5 equal, row 2 = row 1 + row 4). The rank 1 grid is exactly column (0.75, 3, 3.75, 2.25, 2.25) times row (1, 3, 2, 3, 1), rounded and capped at 9; the middle entry 7.5 is drawn as 8. The rank 2 grid is 3(1,0,2,0,1) and 9(0,1,0,1,0) layers, with the 12 in the middle capped at 9; its rank is 2. Every `fill-opacity` equals value / 9. Both grids are the best approximations the SVD gives: squared error 243 and 81, equal to the sum of the dropped squared singular values (810, 162, 81). The figure is correct as drawn.
- 5 x (1,000 + 1,000) = 10,000, one hundredth of 1,000,000; 10 x (600 + 800) = 14,000 against 480,000, 2.9 percent. Correct.
- Links: every internal link target exists (MFML week-01 posts 02, 03, 04, 05, 07; ML week-01/01, week-01/05, week-02/06, week-03/02, week-03/07, week-04/02, week-04/03).

## Figures: do they belong to this post?

All five (`evenodd`, `matrix`, `map`, `sales`, `lowrank`) belong to this post's topic and numbers. None was meant for another post.

## Findings

### Wrong or loose facts

1. **Line 108: gradient direction.** "changes the weights and biases in the direction the gradient gives". Gradient descent steps against the gradient (the gradient points uphill). Source: general maths; ML week-04/03. Fix: "in the direction opposite to the gradient".
2. **Line 118: what a library does with dependent columns.** "the library either stops with an error about a singular matrix or returns very large weights". Many libraries do neither: scikit-learn's `LinearRegression` and NumPy's `lstsq` quietly return one of the infinitely many weight sets (the one with the smallest weights). The example is added (the transcript at 00:09:55 only says a bug explained in maths terms satisfies the client). Fix: "...the library stops with an error about a singular matrix, returns very large weights that swing with small changes in the data, or quietly picks one of infinitely many sets of weights."
3. **Figure `evenodd`, line 173: the train bracket misses row 6.** `M66 33 H60 V129 H66` ends at y 129, but row 6 is drawn with its baseline at y 144 (glyphs about 136 to 144). Row 6 sits between the two brackets, so the figure shows five training rows while the caption says six. Fix: `M66 33 H60 V147 H66`, and move the "train" label (line 174) to y 93 to stay centred. (In `matrix`, line 200, the test bracket starts at y 144, a little below the top of row 7's glyphs at about 140; `M94 141` is cleaner.)
4. **Line 104: rank 5 on a 1,000 by 1,000 photograph.** "at rank 5 the objects in a photograph can usually be recognised" generalises one example (00:14:48, a textbook picture where the objects could be identified at rank 5). For a large photograph rank 5 is usually crude. Fix: "and in a simple photograph the main objects can often be made out at rank 5".
5. **Line 91: "which machine learning uses more than any other".** The source (00:11:45) stresses the SVD as very important; "more than any other" is a stronger claim than the source or the field supports. Fix: "which is among the most used in machine learning".
6. **Line 87: angle and rising together.** Two columns that rise and fall together have a small angle only once each column's mean is subtracted; with raw positive data every pair of columns has an angle under 90 degrees, and (1, 2, 3) against (3, 2, 1) is still only 44 degrees apart. Fix: add "once each column's average is subtracted" after "drawn as an arrow".

### Missing content

None of substance. Every point in the four transcript stretches is in the post: course outcome and maths as the backbone (line 116), the interviewer or client and the bug (line 116), each part of the course with its reason (lines 68 to 112), the even or odd program with the colon rule, the spreadsheet, 0 and 1, the $2m$ and $2m + 1$ pattern, train and test rows, the matrix definition and the timetable. All three visuals the map asks for are built, and all four map links are present. (The post writes $2m + 1$ where the source said $2n + 1$, to keep $n$ for the program's input; that is a good change.)

### Order of terms and the reader

7. **Line 38: "label 0" and "label 1" before 0 and 1 are introduced.** The table still says yes and no here; writing the answer as 1 for yes and 0 for no comes at line 46, and "label" is defined at line 53. Fix: "$7 = 2 \times 3 + 1$, odd, so no, and $8 = 2 \times 4$, even, so yes."
8. **Lines 118 and 127: transpose, inverse and singular unexplained.** $X^T X$, "the inverse" and "a singular matrix" appear with no reminder. Shared terms puts transpose in 05 and inverse in 11; the ML post week-04/02 used them. Fix: one clause each, for example "($X^T$, said X transpose, is $X$ with rows and columns swapped; the inverse undoes a matrix the way 1/2 undoes 2, and a singular matrix is one with no inverse)".
9. **Line 112: SVMs and their terms.** "Support vector machines (SVMs) are classifiers from the Machine Learning subject": the ML posts so far do not cover SVMs (`terms.md` has no entry), so this reads as a reminder of something not yet met. Primal and dual forms, KKT conditions, kernels (line 112) and convex optimization (line 108) are named with no gloss. Fix: "SVMs are classifiers that draw the widest possible gap between two classes; the Machine Learning subject teaches them later", and one sentence saying these terms are named here and taught when their turn comes (as line 91 does for decompositions).
10. **Line 102: the rank 1 product is narrated in prose.** "the column ... times the row ..., its middle entry is $3.75 \times 2 = 7.5$" is a calculation told in a sentence. Fix: put it on its own as a `$$` outer product (the column, times the row, equals the grid), or write the column down the left of the rank 1 grid and the row above it in the figure.
11. **Figure `lowrank`: numbers on mid-grey cells are hard to read.** Cells with value 3 and 4 carry muted text (`fig-note`): contrast 2.8 and 2.1 in light, 2.4 and 1.8 in dark (computed from the tokens). Cells 0 to 2 are 3.2 or more, and cells 5 to 9 (`lowrank-on`) 3.6 or more. Fix: give the "3" and "4" labels full-contrast `fig-text` (fg on those cells is 7.9 and 5.9 in light, 4.2 and 3.2 in dark).
12. **Figure `map` against the prose.** The figure pairs "optimization" with "PCA, SVMs", while the prose puts optimization with vector calculus (heading at line 106) and PCA and SVMs under their own heading. Two right-hand entries ("split into parts", "smaller images") say what the tool does, not the machine learning use the caption promises. Fix: rows "vector calculus, optimization -> train by gradients" and "PCA, SVMs -> fewer columns, classifiers"; "decompositions, SVD -> compress, find structure".
13. **Line 55: "Each row is one class".** In a post about machine learning, where "class" also means a category, this is ambiguous. Fix: "Each row is one session".

### Rules and form

14. **Length.** 2,594 words of prose by `figure-check.py`, a little over the brief's 1,500 to 2,500.
15. **Test yourself mix (brief rule 15).** There is no sketch or build-an-example question. A cheap addition: "Build a three-column table in which one column is a linear combination of the other two with numbers other than 1."
16. No em or en dashes, no rhetorical questions outside Test yourself (the checker's four hits are all there), no "not just X" pattern, no mention of the lecture, instructor or slides, and no colour, size or font written in a figure (`stroke-dasharray` and `fill-opacity` are used as in the approved ML posts).
