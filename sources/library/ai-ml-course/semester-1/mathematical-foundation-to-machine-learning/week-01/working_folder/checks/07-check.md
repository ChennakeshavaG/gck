# Check: 07-rank-and-how-many-solutions.md

Checked 2026-12-06 against transcript W1 01:42:08 to 02:02:35, slides 9 to 12, notes pages 3
(bottom), 4 and 5 (top), the topic map section for 07 and "Shared terms", terms.md, and
the writer's brief.

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions.md`

## Summary

| Kind | Count |
| --- | --- |
| Wrong facts | 0 |
| Wrong or misleading wording | 2 |
| Missing content | 0 |
| Order of terms and notation | 4 |
| The reader | 3 |
| The maths approach | 3 |
| Rules | 0 |

Every worked number was recomputed with a script (exact fractions): the reduction of $A$,
the augmented run (rows $(0,-2,1 \mid -1)$, $(0,0,3 \mid 3)$, ranks 3 and 3), back
substitution to $(1,1,1)$, the slip point $(\tfrac52,\tfrac12,0)$ (satisfies equations 1
and 2, gives $\tfrac12$ in equation 3), both "other cases" runs (last rows
$(0,0,0 \mid -4)$ and $(0,0,0 \mid 0)$, ranks 2/3 and 2/2), the general solution and all
three table rows, and every Test yourself answer (Q1 ranks 2 and 3, Q2 rank 2, Q4 ranks 2
and 3, Q5, Q6). All correct. The why2d plot was checked against its equations: on a scale
of 10 units per 1, $x$ from $-1$ to 7 and $y$ from $-1.5$ to 3.5, every drawn line end lies
on its line ($x - 2y = 4$, $x + 2y = 2$, $x + 2y = 4$, $x + 2y = 6$), and the ringed point
(54, 62) is $(3, -\tfrac12)$. The proc sketches are right: parallel pair of equal slope,
crossing pair meeting at the ringed (152, 189), same line drawn twice.

The JavaScript `howManySolutions` was run on 19 cases: the three systems of the post, the
three 2D pairs, a zero leading coefficient (needs a swap), a column of zeros (consistent
and inconsistent), a near-parallel pair (slope differing by $10^{-7}$: correctly one
solution), float data built as row sums (correct both ways), Test yourself Q2, Q5, Q6, an
all-zero matrix, and a lone $0 = 1$ row. All classified correctly except one edge case
(finding R3 below).

**Figures and the shared scratchpad.** The post has eight figures: sys, reduce, rank, proc,
why2d, aug, back, cases. Each is named by exactly one `figure` block, each has a code block,
and there is no code block without a placement. Every one shows this post's systems or
post 04's three 2D pairs, with this post's numbers. No foreign figure is left.

## Wrong or misleading wording

**W1. Line 82: "not equal to $n$" quotes a line the post does not show.** "The rank of $A$
cannot exceed $n$, so 'not equal to $n$' in the second line always means smaller." The
post's own list (line 79) and the proc figure say "$< n$", never "$\neq n$". The $\neq$ form
is the one on notes page 4 and at 01:53:54, which the post does not give, so the sentence
points at nothing the reader has seen.
Fix: "The rank of $A$ cannot exceed $n$, so when the ranks are equal and not equal to $n$,
they are smaller than $n$: that is why the second line can say $< n$."

**W2. Line 58: "the matrix on the right" is a matrix the reader has not met yet.** "Before
reduction, the matrix on the right had the third row $(2, 0, 3)$ and no zero row". The rank
figure's right-hand matrix is the reduced coefficient matrix of the systems in "The other
two cases" (line 149), introduced 90 lines later; its unreduced second row was also
$(1, -1, 2)$, not the $(0, -2, 1)$ shown. A reader cannot check the claim at this point.
Fix: "The matrix on the right is the coefficient matrix of a system met below, in 'The other
two cases'. Before reduction its rows were $(1, 1, 1)$, $(1, -1, 2)$, $(2, 0, 3)$, with no
zero row, yet its rank is 2."

## Missing content

None. Every point of 01:42:08 to 02:02:35 is in the post: $A$ reduced by
$R_2 \to R_2 - R_1$ and $R_3 \to 2R_3 + R_2$ with the reason for the multiple (01:46:17);
the two definitions of rank and the zero row (01:48:25, 01:49:03); $\operatorname{rk}$ and
$\rho$; the three-step procedure and the cases with "consistent: at least one" (01:52:36 to
01:53:54); the tie to the 2D pictures and the student's surprise at "parallel means no
solution" (01:54:41, answered at line 97); the augmented run with $2 - 3 = -1$ (01:55:43,
02:00:08); back substitution; the solution set and why $\mathbb{R}^3$, $\mathbb{R}^n$
later as vector spaces (02:01:16); the systems promised for next time (02:02:07, heading
8). Slides 11 and 12 (pivot variables, the answer in terms of $x_3$) are covered at lines
158 to 175. The slip is handled as the writer's brief decides: the correct working, and an
aside that does not say anyone was wrong. The map's optional step-through demo was not
built; the map says "possibly", so this is not a gap.

## Order of terms and notation

**T1. Lines 62 and 120 (and the JS): $Ax = b$, where the writer's brief and post 05 write
$AX = b$.** The brief's notation decision: "unknowns $X$ (column)", and post 05 builds and
names "$AX = b$" (its heading, line 30, and its symbols table). Post 07 switches to
lower-case $x$ without saying what $x$ is (line 62 is its first use). Source: writer brief,
"Decisions the owner has made"; post 05 line 9.
Fix: write $AX = b$ at line 62, or add "($x$ is the column of unknowns, written $X$ in post
05)".

**T2. Line 120: back substitution is defined in bold as new, but post 05 already defines
it.** Post 05 line 131: "Working back up from the last equation like this is **back
substitution**." The map's Shared terms list it under 07, so the two posts disagree.
Fix: "This is back substitution ([post 05](...05-matrices-and-row-operations/))", without
bold; or tell the owner the map's Shared terms row needs moving.

**T3. Section "Writing the solution set" (lines 139 to 145) brings in three new symbols at
once:** $\bar{x}$, $\in$, and the set braces with $\mid$ ("such that"). Writer's brief rule
8: at most two new symbols per section. Each is explained well; the count is the only
issue.
Fix: introduce $\bar{x}$ at line 120 or 141 ("the column of unknowns, written $\bar{x}$")
before the set, leaving two new ones in this section.

**T4. Line 7: $X^TX$ uses $X$ for the data matrix**, while this subject's notation uses $X$
for the column of unknowns (brief; post 05). The ML link makes the meaning clear, so this
matters least.
Fix: "needs $X^TX$ (with $X$ the data matrix, as in that post) to have an inverse".

## The reader

**R1. Line 11 gives the answer, $(1, 1, 1)$, before the reader is asked to work it out.**
"Post 04 solved it ... and found $(1, 1, 1)$." Line 130 then says "Find $x_3$ from the last
row before looking", but the reader already knows $x_3 = 1$. Writer's brief, "The reader
works before reading"; checker item 5.
Fix: "Post 04 solved it by combining equations by hand and found its one solution."

**R2. back figure, step 4 (code line 568): the check of the first equation reads "3 = 3",
not "1 + 1 + 1 = 3".** The other two checks substitute the values ("1 − 1 + 2 = 2",
"1 + 1 = 2"), and the aria-label says "1 plus 1 plus 1 is 3", so the drawn check for
equation 1 shows no substitution.
Fix: label "1 + 1 + 1 = 3,  1 − 1 + 2 = 2,  1 + 1 = 2" (33 characters, already over the
note limit), or split step 4 into one line per equation.

**R3. JS function, lines 196 and 207: a fixed tolerance of $10^{-12}$ treats very small
coefficients as zero.** `howManySolutions([[1e-13,1e-13,1e-13],[1e-13,2e-13,1e-13]])`, a
system with one solution, returns "infinitely many". Not wrong for the post's examples,
but a reader who copies the function meets it.
Fix: one comment line: "// entries smaller than 1e-12 count as zero; scale the rows first
if the data is very small".

## The maths approach

**M1. The 3D systems appear without their pictures.** The example system (three planes
meeting at $(1,1,1)$, slide 10) and the two systems of "The other two cases" (three planes
meeting in three parallel lines; three planes through one line) are shown only as
equations and matrices. The only pictures are the 2D pairs (why2d, proc). Writer's brief,
"Algebra and picture side by side"; checker item 5. Post 04 has these pictures.
Fix: at line 11 and line 149, name and link post 04's figures ("drawn in post 04 as three
planes meeting at one corner", "as three planes meeting in parallel lines, and as three
planes through one line"); or add one small-multiples figure reusing post 04's sketches.

**M2. cases figure: 29 word labels**, against the house limit of about 14
(`figure-check.py` gives "!"). Most are the $x_1$ / $x_3$ headings and step notes.
Fix: head the columns "= 1" and "= 5" only (the equation is in the caption and line 149),
and move "start: only row 3 differs" into the caption.

**M3. Prose length: 2,867 words** by `figure-check.py`, above the brief's 1,500 to 2,500.
Candidates to cut: line 82's paragraph (keep only the first two sentences), and line 160,
which restates what the cases caption and lines 156 to 158 have shown.

Colour links: no post of the series so far (04 to 06) colours the unknowns, so none is
broken here.

## Rules

No breaks found. No mention of the lecture, instructor, class or slides; no names; no
dashes; no curly quotes; no "not just X" family; no colour, size or font written in a
figure (all marks use tokens and `fig-` classes; ids and classes start with the figure's
name). The one question in the prose outside Test yourself (line 39) is the allowed
"why is this step allowed" prompt, with a hidden answer. Every link target exists (posts
02, 04, 05, 06, 08 and ml/week-04/02-the-closed-form-solution).
