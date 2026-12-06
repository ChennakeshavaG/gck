# Check: 05-matrices-and-row-operations.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations.md`
Sources read: transcript W1 01:07:32 to 01:28:47 and 01:40:01 to 01:42:44; slides 18 to 21, 25 to 29, 38 to 40; notes pages 2 and 3; topic map section 05 and Shared terms; writer brief; post 04 (furniture numbers) and post 07 (back substitution); ML week-04 post 11 (transpose).

Recomputed by script: the `times` example, both elimination runs (2 by 2 and furniture), the three operations in `ops`, the `kitsfirst` step and both answer routes, the matrix sum and scalar multiple, the AB / (AB)^T / B^T A^T / A^T B^T check, all six Test yourself answers, and the line coordinates in `steps2` and `zero` (every line passes through its equation's points at x = -1 and x = 5 or 7; crossings at (3, -1/2); the four dots in `zero` lie on x - 2y = 4). All correct. The JS `eliminate` was run on extra cases: see F1.

Figures: all ten (`cols`, `rowcol`, `kitsmatrix`, `steps2`, `ops`, `zero`, `gen3`, `parts`, `kitsfirst`, `transpose`) belong to this post: each uses this post's systems (x - 2y = 4, x + 2y = 2; the furniture table; the one-solution system from post 04, introduced as such at line 158) and its topic. No figure from another post. Every figure named in the prose has code, and every block of code is named.

Counts: wrong facts 3; missing content 3; order of terms 4; reader and maths approach 5; rules 1.

## Wrong facts

**F1. Lines 204 to 222: the `eliminate` code does not always reach an echelon form, and breaks on tall systems.** Line 200 says the result is an echelon form; the code says it works on any augmented matrix. Run by script:
- A column with no usable entry: `[[1,2,3,1],[2,4,7,2],[3,6,1,3]]` gives `[[1,2,3,1],[0,0,1,0],[0,0,-8,0]]`. Rows 2 and 3 have their leading entries in the same column: not echelon. Cause: after `continue`, the next column looks for its key element from row `col`, so a row is skipped.
- A first column of zeros: `[[0,1,2,3],[0,2,5,1]]` comes back unchanged, not echelon.
- More equations than columns (the post's own topic, m > n, like the furniture system): with 5 rows and 2 unknowns the loop runs `col` up to 4, past the last column, and the last row becomes `NaN`. Cause: `n = M.length` counts rows, but is used as the number of columns.
- Exact `!== 0` on decimals: the four-row furniture system ends with `1.2e-15` where the true value is 0, so the row reads as 0 = c, not 0 = 0.
Source: general mathematics (map section 06 heading 1: the staircase for any matrix). Smallest fix: keep a separate pivot row counter that moves down only when a key element is found, loop `col` over the columns of A (`M[0].length - 1`), stop when the rows run out, and either compare with a small tolerance or say in a comment that it assumes exact numbers. Or narrow the claim: "for a square system where every key element can be found", and leave the general case to 06.

**F2. Line 290: "Both rules appear in the formula ... $(X^T X)^{-1} X^T y$".** The formula contains a transpose and an inverse, but neither product rule appears in it, and the inverse rule cannot be used on $(X^TX)^{-1}$: $X$ is not square and has no inverse, so $(X^TX)^{-1} \neq X^{-1}(X^T)^{-1}$. A reader who has just learned $(AB)^{-1} = B^{-1}A^{-1}$ is likely to try exactly that. Source: general mathematics; ML week-04 post 11 lines 422 to 443 use $(AB)^T = B^TA^T$ in the derivation, not the inverse rule. Smallest fix: "The transpose and the inverse both appear in the formula ...; the transpose rule is used to derive it. The inverse rule does not split $(X^TX)^{-1}$, because $X$ is not square and has no inverse of its own."

**F3. Line 62: "$IA = AI = A$" with one $I$.** For a rectangular $A$ ($m \times n$, $m \neq n$) the two identity matrices have different sizes. Source: slide 21, $I_m A = A I_n = A$. Smallest fix: "for an $m \times n$ matrix $A$, $I_m A = A I_n = A$, where $I_m$ is the $m \times m$ identity", or limit the sentence to square $A$.

## Missing content

**M1. W1 01:08:35: why matrices come in.** The lecture says that the theory of matrices tells whether a system has a solution and, if so, whether it is unique or there are infinitely many. Line 7 gives the procedure as the reason, but not this. Smallest fix: one sentence in the opening, with a link forward to 07.

**M2. Slide 18: a row vector is a $1 \times n$ matrix.** Line 104 gives only the column vector ($n \times 1$). Smallest fix: add "and a row is a $1 \times n$ matrix".

**M3. Slides 21 and 27 (refresher scope in the map).** Distributivity, $(A + B)C = AC + BC$ and $A(C + D) = AC + AD$, and the scalar rules $(\lambda\psi)A = \lambda(\psi A)$, $\lambda(AB) = (\lambda A)B = A(\lambda B)$, $(\lambda + \psi)A = \lambda A + \psi A$, $\lambda(A + B) = \lambda A + \lambda B$ are not in the post. Only $(\lambda A)^T = \lambda A^T$ (line 271) and associativity (line 62) are. Smallest fix: one line after line 69 listing them, or the coordinator rules them out of scope.

## Order of terms

**T1. Line 131: back substitution is defined in bold here, but Shared terms gives it to 07, and 07 defines it again in bold (07 line 120).** Two full definitions. Smallest fix: keep one. Either 05 keeps the definition and 07 changes to a reminder with a link back, or 05 drops the bold and links forward to 07.

**T2. Line 62: identity matrix defined in bold; Shared terms gives "identity matrix $I_n$" to 11.** Smallest fix: keep the one-line use here, take the bold off, and add "(defined in 11)", or move the term to 05 in the map and have 11 remind.

**T3. Line 64: scalar defined in bold; Shared terms gives it to 03.** Smallest fix: drop the bold and add a link to 03.

**T4. Symbols table (lines 294 to 307) leaves out $\mathbb{R}^{m \times n}$ (line 104) and $c_{ij}$ (line 62).** "The general system" also brings in four new symbols at once ($a_{ij}$, $b_i$, $m \times n$, $\mathbb{R}^{m \times n}$), above the brief's limit of two per section. Smallest fix: add the two rows to the table; $\mathbb{R}^{m \times n}$ could move to its own sentence after the square and rectangular paragraph.

## The reader and the maths approach

**R1. `steps2` and `zero`: the two lines are not labelled, so the colour link is broken.** Equation 2 is drawn dashed in accent and equation 1 solid, but neither the equations column (all plain) nor any label says which line is which. The reader has to work it out from slopes. Source: brief, "How the maths is shown" 2 and 3, and rule 9 (always a label as well). Smallest fix: put a small label at the end of each line ("eq 1", "eq 2"), or draw the equation 2 text and row in the same accent class as its line.

**R2. Lines 20 and 124: "Before looking at the figure ..., write the column for x" and "work out the new row 2" are followed straight away by the figure that shows the answer.** Line 142's question (why halving did not change the solution) is already answered by the `steps2` caption, line 128: "the numbers change, but the line stays where it is". Source: checker brief point 5. Smallest fix: move the "Before looking" prompts after a line break and say "then check against the figure", or take "the line stays where it is" out of the caption.

**R3. Line 131: back substitution is narrated in prose** ("The last equation gives $y = -\tfrac12$, and putting it into the first gives $x = 4 + 2y = 3$"). Source: brief, "every system ... and derivation step between `$$` lines". Smallest fix: two aligned TeX lines, $2y = -1 \Rightarrow y = -\tfrac12$ and $x = 4 + 2y = 3$.

**R4. Line 237: the back substitution in the answer uses $-x_2 + x_3 = -2$, which is a row only on the swap route.** On the route with fractions, row 2 is $-3x_2 - x_3 = -10$, and $-x_2 + x_3 = -2$ is no longer in the matrix. Both give $x_2 = 3$, but a reader following the first route will not find that equation. Smallest fix: "Back substitution (swap route): ...; with fractions, $-3x_2 - x_3 = -10$ gives the same $x_2 = 3$."

**R5. Length.** About 2,620 words of prose outside figures, code and display TeX (figure-check counts 3,348 with TeX). The brief asks for 1,500 to 2,500. Places to trim without losing content: line 288's analogy plus its last sentence, the second half of line 165, and line 180.

## Rules

**U1. Lines 171, 175 (caption) and 178: contrast and slogan patterns.** "has been removed, not changed" (171), "not only the crossing point" (175), and the closing line "A row operation may change an equation; it may never remove one." (178) is a slogan. Source: brief, "No slogans", and the "not X, Y" family in the plain-writing guide. Smallest fix: 171 "so the equation it stood for has been removed"; 175 "every point of the first line now counts as a solution"; 178 drop the last sentence (line 171 already says it).

No other rule breaks: no em or en dashes, no mention of the lecture, instructor, class or slides, no names, no rhetorical questions outside Test yourself (the one at line 142 is the allowed step prompt), only tokens in the figures, and every link points to an existing post or to a file name in the brief.
