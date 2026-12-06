# Check: 11-the-inverse-by-gauss-jordan.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan.md` (825 lines; prose 3,052 words; 7 figures, no demo).

Sources read: W2 transcript 00:55:37 to 01:08:55 (`week-02/working_folder/transcript.md`, lines 564 to 652), week 1 notebook page 8 (green), slides 22 to 25 and 58 to 62, topic map section 11 and Shared terms, terms.md (no entry for inverse, identity or determinant).

## What was recomputed (exact fractions in a script, and the post's JS run in node)

All correct:

- $A = [1,-1,-2;\ 2,-3,-5;\ -1,3,5]$: the row 3 the writer rebuilt, $(-1, 3, 5)$, is the only row with $R_3 + R_1 = (0, 2, 3)$, the result read out at 01:02:13. All seven steps of gja, gjb and gjc match a fresh run entry by entry, on both halves. $A^{-1} = [0,1,1;\ 5,-3,-1;\ -3,2,1]$, the inverse read out in the transcript (01:04:17). $AA^{-1} = A^{-1}A = I_3$; $\det A = -1$ (table, line 209).
- $B = [1,-1,-2;\ 2,-3,-5;\ -1,3,4]$ (the writer's own second matrix): $\det B = 0$, rank 2, row 3 $= 3R_1 - 2R_2$ (line 205). After the same steps 1 to 5 the last row is $(0, 0, 0 \mid -3, 2, 1)$ and the right halves of A and B agree (figure pair). Step 2 gives $(0, 2, 2)$ against $(0, 2, 3)$ (line 203). The failure matches what the transcript describes for the unread second matrix (01:05:20 to 01:06:21: first pivot clears below, second pivot clears above and below, then the third diagonal entry is 0). The post says nothing about the original matrix, as the map asks. The post's `inverse(B)` returns `null`.
- Column check in figure cols: $A(0, 5, -3)^T = (1, 0, 0)^T$, with each row's products correct.
- $A^{-1}(-2, -6, 7)^T = (1, 1, 1)^T$, with each partial product correct (line 181).
- Prose entries: row 3 times column 3 $= 1$, row 1 times column 2 $= 0$ (line 175).
- Deliveries matrix $[5, 15;\ 15, 55]$: determinant 50, inverse $[1.1, -0.3;\ -0.3, 0.1]$, the same as the ML post (week-04/02, lines 177 to 180). $5 \cdot 1.1 - 15 \cdot 0.3 = 1$ (line 40). Fade steps 1 and 2, and the hidden steps 3 and 4 (line 225).
- The 2 × 2 product $AB = (ad - bc) I_2$ (line 74), the $(1, 2), (2, 4)$ pattern (line 58), and the 2 × 3 times 3 × 2 example (line 50).
- The JS output comments (lines 254 to 256), including the float result `[[1.0999999999999999, -0.30000000000000004], [-0.3, 0.1]]`.
- Test yourself 1 to 6: all answers correct (TY2 inverse $[1,-1;\ -1,2]$; TY4 determinant 0; TY5 $\det = k - 6$).
- Figure path matches slide 60's order. Every boxed 0 sits at the entry that step clears.

Figures: all seven (gja, gjb, gjc, pair, path, cols, fade) belong to this post and use its own numbers. None came from another post's scratchpad. Rings and boxes sit on the right rows and columns.

## Wrong or imprecise facts (3)

1. **Line 108**, method step 4: "If a column has no pivot, which shows as a row of zeros on the left". This is imprecise. When the method reaches a column with no pivot, that column holds 0 at the pivot place and only zeros below it. A zero row on the left need not exist yet: for rows $(1,1,1), (1,1,2), (1,1,3)$, column 2 has no pivot after column 1, but no row is zero. The code (line 239) also stops at that moment, not at a zero row. Fix: "If the pivot place and every entry below it are 0, the column has no pivot and $A$ has no inverse (carried on, the left half ends with a row of zeros)."
2. **Line 50**, condition (a): the example shows only that this one pair of matrices fails in the other order. It does not show that a non-square matrix can never have an inverse. Fix: add one clause, such as "and no choice works: the 3 × 3 product is built from only 2 rows, so it has at most 2 pivots, never the 3 of $I_3$." (Source: general fact; slide 22 and the transcript at 00:59:46 only say that $A$ must be square.)
3. **Line 301**, Test yourself 3 answer: "The rule holds only for a diagonal matrix". It needs a diagonal matrix with no 0 on the diagonal. Fix: "only for a diagonal matrix with no zero on its diagonal".

## Missing content (0)

Every heading in the map's section is covered: Gauss-Jordan as a use of elimination; $2^{-1}$ and 0; the 2 × 2 case and $ad - bc$; the three tests from notes page 8; $I_2$, $I_3$, $I_n$ and why $A$ must be square; $[A \mid I] \to [I \mid A^{-1}]$ with slides 61 and 62's reason and slide 60's path; the full example, checked; the matrix with no inverse; the determinant question. Every exchange in the range is in the post. The transcript's "very few matrices have an inverse" is corrected without comment (line 99). The steps that were never spoken, $R_1 + R_3$ and $R_2 - R_3$, are shown (gjc). The course administration at 01:05:20 and the exam answer at 01:07:28 are left out, as the map says.

## Order of terms and links (1)

4. **Lines 97, 158 to 205, Symbols**: the post writes the unknowns as lower-case $x$ ($Ax = 0$, $Ax = e_i$). The writer's brief ("Decisions the owner has made", notation) fixes them as $X$, a column. Slides 61 and 62 use $\mathbf{x}$, so this is a choice to confirm against posts 05 and 10, not an error. Fix: follow whatever 05 and 10 settled on.

Every link resolves to an existing post: ML week-04/02; MFML week-01 05, 06, 07, 10; week-04 01 and 02. No term is used before it is explained. Determinant is named, given for 2 × 2 only, and linked to week 4, as Shared terms says.

## The reader (3)

5. **Lines 196 and 203**: "At which step does the run first differ from the run on A" is ambiguous. B's row 3 differs from A's before step 1, so "from the start" is also a fair answer, while the post's answer is "step 2". Fix: "At which step does a row that changes first come out different from the run on A".
6. **Figure gja, line 336**: the label "pivot" sits at R2's height (y=56), but the ringed pivot is in R1 (y=40). Fix: set y="40".
7. **Lines 35 to 37 and 216**: the answer to the "Your turn" exercise is printed before the reader starts it, both in the opening example and in the prompt itself. As a value to compare against this is defensible. If the exercise should be worked cold, drop the numbers from line 216 and say "compare with the inverse at the top of the post".

## The maths approach (3)

8. **Figures gja, gjb, gjc, pair**: the map's visuals ask for the left half and the right half "in two colours". Both halves use the same styling; only the changed row is set apart, with a box and full contrast. Fix: give the right-half cells their own class (for example `var(--accent)` text, or a tinted background on the right block), keeping the box as the second cue.
9. **Figure check**: `figure-check.py` gives "!" on gja (22 word labels), gjb (16) and gjc (15), which the writer's brief says to fix. Most of the count is the R1, R2 and R3 row labels repeated in every panel, plus the "clears the ..." notes. Fix: keep R1 to R3 on the first panel of each figure only, or move them into the caption.
10. **Length**: the prose is 3,052 words, against the brief's 1,500 to 2,500. The ln skill lets length follow depth, so this is for the owner to judge. The 2 × 2 section (lines 66 to 85) and "Can the determinant be used instead?" (line 263) repeat each other most.

## Rules (2)

11. **Line 261**: the heading "Can the determinant be used instead?" is a question in prose (the plain-writing check flags it). It is the kept question, so it may stay, or become "Using the determinant instead".
12. **Line 85**: "Determinants of larger matrices are taught in week 4" leans toward course wording. Fix: "Determinants of larger matrices are the subject of week 4".

Clean: no em or en dashes, no mention of the lecture, instructor, class, slides, exam or people. Figure colours and fonts use tokens only (the `stroke-width` values are line weights, as in approved posts). Front matter has exactly the allowed fields. Questions outside Test yourself are the allowed worked-example prompts (lines 127, 150, 196).
