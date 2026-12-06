# Check: 08-particular-and-general-solutions.md

Checked 2026-12-06 against W2 transcript 00:01:03 to 00:20:01, week-01 notes pages 4 to 6,
slides 30 to 37, the topic map section for 08 and "Shared terms". Line numbers are those of
the post file.

Recomputed with a script: every number in the prose, TeX, the eight figures, the demo and
the answers. All correct apart from finding 1. Figure coordinates checked: the columns
walks close at the origin (scale 17 a unit), the 3D line in `shapes` passes through
(5/2, 1/2, 0) and its arrow ends at (1, 1, 1), the two sample rings in `shapes` sit at
(0, -1) and (-1, 2) of the sheet's grid, and every λ and μ glyph in `back`, `split`,
`factor` and `samples` sits at the end of its text run.

Figures belong to this post: all eight (`rref`, `back`, `split`, `factor`, `samples`,
`columns`, `shapes`, `contrast`) and the demo use this post's numbers (the slide 30 system,
slide 11's set from 07, 07's echelon form). None comes from another post.

## Wrong facts

1. **Line 19: "A rank is never more than $n$".** False for $\rho(A \mid b)$, which has
   $n + 1$ columns and can reach $n + 1$ (slide 9's system: $\rho(A \mid b) = 3$ with
   $\rho(A) = 2$; for $x = 1$, $x = 2$, $\rho(A \mid b) = 2 > n = 1$). Also "not equal to
   $n$" has nothing to refer to: the table says $< n$; the $\neq$ form is the recap's
   (W2 00:03:14, notes page 5). Fix: "$\rho(A)$ is never more than $n$, so when the two
   ranks are equal, 'not equal to $n$', as the test is often written, means less than $n$."

## Rule breaks the caller named

2. **Line 21: aside "The class notes differ."** Names the class notes, which the post
   must never mention. Post 08's map section asks only that the recap use $(1, 1, 1)$;
   the aside about the slip belongs to 07, which already has it without naming anyone
   ("A slip to watch for", 07 line 118). Fix: delete the aside. Line 162 already says that
   $(1, 1, 1)$ and $(\tfrac52, \tfrac12, 0)$ lie on one line.
3. **Line 332: aside "Words in the class notes."** Same rule. (The topic map asks for this
   line, W2 00:16:48, notes page 6; the owner's rule overrides it.) Fix: delete it, or,
   with no source named: "> **A word used two ways.** The two direction terms alone are
   sometimes called general solutions. Here the general solution is the whole set."

## Unlisted correction (the writer must list it)

4. **Line 135: "The rank test already says 'infinitely many' before any solving".** W2
   00:17:37 to 00:17:50: the student asks whether the system must be solved in general
   form before it can be called infinitely many, and the answer is "Yes, exactly". The
   post gives the correct version (the ranks decide; the general form lists the
   solutions), which the rules allow, but the topic map does not list this correction.
   Fix: none in the post; add it to the writer's report and the map's Corrections.

## Missing content

5. **Slide 30's first bullet** (added material): two equations in four unknowns is
   underconstrained, so infinitely many solutions are expected. Not in the post. Fix: one
   sentence after line 25.
6. **Slide 36's remark**: the first two columns $(1, 0)$ and $(0, 1)$ can make any
   two-entry vector, which is why $c_3$ and $c_4$ can each be built from them. Fix: half a
   sentence at line 347.
7. **W2 00:17:57**: a row counts as non-zero when any entry, $b$ included, is non-zero
   (the contrast example's third row is non-zero "because of the 3"), and the $A$ in the
   back substitution is the reduced matrix, not the original. Neither is said. Fix: one
   sentence under the `contrast` figure (line 386).

## Display and demo

8. **Display formulas overflow at 320 wide** (measured in the browser): the solution set
   at lines 117 to 124 (270 px in 252), the columns equation at lines 336 to 343 (348 in
   252; it also overflows at 375: 348 in 307) and the general solution at lines 365 to 369
   (268 in 252). The writer's brief says none may. Fix: break the columns equation over two
   `aligned` lines ($x_1 c_1 + x_2 c_2$ / $+ x_3 c_3 + x_4 c_4 = b$, with the columns shown
   in a line above), and put the third term of each solution formula on a second
   `aligned` line.
9. **Demo, lines 186 and 267: text collides.** Row 2's result line is drawn at y = 336
   and the "λ1 = ..." slider label at y = LT - 14 = 346. At 375 wide the two lines overlap
   (seen in a screenshot). Fix: `var LT = 372, MT = 440;` (the canvas is 470 tall, so it
   fits) or draw the row 2 result at y = 330.
10. **Demo maths: correct.** $x = (42 + 8\lambda_1 + 4\mu,\ 8 + 2\lambda_1 - 12\mu,\
    -\lambda_1,\ \mu)$ matches line 119; both rows always give 42 and 8; the task "make
    $x_2 = 0$" can be done on the 0.5 grid ($\lambda_1 = 2, \mu = 1$ or
    $\lambda_1 = -1, \mu = 0.5$). Without script the page still reads: the `samples` and
    `shapes` figures before it carry the same content, and the code block shows in place
    of the canvas. The hex colours and `px monospace` fonts follow the dark-canvas rule in
    Atelier (`04-blocks.md` line 73), as posts 02, 04 and 09 do; not counted as a finding.

## Terms, notation and the reader

11. **Lines 7, 330, 407: "combination" before it is explained.** Linear combination is
    defined in week 2 post 04. Fix: at line 7, "plus any sum of multiples of a few fixed
    directions"; at line 330, "every sum of multiples of solutions of $Ax = 0$".
12. **Line 330 and on: $AX = b$ and $Ax = 0$ in one sentence.** Capital $X$ (the owner's
    notation) and lower-case $x$ (the solution vector, line 84) name the same column.
    Fix: one clause at line 84, "$x$ is the column of unknowns $X$ written out", or use one
    letter throughout.
13. **Line 413: $[1\ 0\ 3 \mid 2;\ 0\ 1\ {-1} \mid 4]$.** The semicolon as a row break is
    not explained anywhere in the post. Fix: show the matrix as a `$$` array.
14. **Symbols table (line 390): $t$ is missing.** It is used in the answers at lines 155,
    422 and 427. Fix: add a row "$t$ / "t" / any value of the one free unknown".
15. **Line 363: a derivation in prose.** "$A(x - p) = b - b = 0$" is a calculation in a
    sentence. Fix: put it as a second `aligned` block under lines 356 to 361.

## Rules (other)

16. **Line 373: an open "Why not?" prompt** (it is slide 37's question, so it stays). The
    writer's brief, rule 5, asks for at most one prompt per worked example, about one
    step. Low. Fix: "Starting from $(38, 20, 0, -1)$ instead of $(42, 8, 0, 0)$: does the
    set change?"
17. **Prose length: 2,647 words** (figure-check), over the brief's 2,500. Low. The two
    asides in findings 2 and 3 account for about 70.

Checked and clean: no em or en dashes; no "not just X" family; no lecture, instructor,
slide or people named; tokens only in all eight figures; every link target exists (03, 06,
07, 10, ML week-04/02); all four kept questions are in place (lines 54, 61, 135, 135);
the map's corrections are applied (renaming $-\lambda = \lambda_1$ shown; slide 37's
$(-4, 12, 0, -1)$ and $(4, -12, 0, 1)$ both shown and said to give one set; $x_1 = 5$ not
repeated). Test yourself answers 1, 2 and 6 recomputed and correct.

## Counts

Wrong facts 1; rule breaks named by the caller 2; unlisted correction 1; missing content
3; display and demo 2 (plus 1 clean demo note); terms, notation and reader 5; other rules 2.
