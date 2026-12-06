# Check: week-02/05-basis-span-and-dimension.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension.md`
Sources: R3 transcript 00:51:32 to 01:14:22 and 01:25:51 to 01:30:30 (`week-03/working_folder/transcript.md`, parts 3 to 5), week 2 notes pages 6 and 7, topic map section 05. No slide deck; slides 32 to 36 only as typed in the transcript.

## What was verified and is correct

- Every number recomputed by script: $(a,b)$ in the standard basis; $\lambda_2 = p - q$, $\lambda_1 = 2q - p$ for $x_1 = (1,1)$, $x_2 = (2,1)$; $(2,1) = 2(1,0) + (0,1)$; the $2 \times 3$ matrix, $c_3 = 2c_1 + c_2$, null space along $(-2,-1,1)$; $(3,4) \to 7/2, -1/2$; $(5,1) \to 3, 2$; $(2,6) \to 4, -2$; the general formula $\frac{a+b}{2}, \frac{a-b}{2}$; the row reduction of $(1,1),(1,-1)$ to the identity; the frames-reading $\mathbb{R}^3$ basis (determinant $-4.08$); the rebuilt $\mathbb{R}^4$ set (independent, misses $(0,0,0,1)$); the $\mathbb{R}^5$ example step by step (first entry of $x_4$ is $-1$, as corrected), pivots in columns 1, 2, 4, $x_3 = -x_1 + 2x_2$, null space along $(1,-2,1,0)$; the area table ($1000, 1500, 2000 \times 0.0929$); Test yourself 1 to 6. All right.
- The JavaScript `pivotColumns` was run: `[0, 1, 3]` for the example, `[0, 1]` for the $2 \times 3$ matrix, `[0, 2]` for Test 5. Right.
- Figure coordinates: `walk` (origin 50,104, unit 30), `combos` (origin 146,82, unit 22: rings at (3,2), (5,3), (-6,-3) exact), `grid` (both panels unit 21; (3,4) at 92,45 and 247,45; the slanted grid lines are exactly the lines $x - y \in \{-4,\dots,4\}$ and $x + y \in \{0,\dots,8\}$, even values only, so they pass through the lattice of $(1,1),(1,-1)$; the walk 3.5 along $(1,1)$ then $-0.5$ along $(1,-1)$ lands on the point), `yaxis` (unit 24, points at 2.5 and -1.5), `rn`, `find1`, `find2` (every matrix entry and every pivot box in place).
- **All eight figures belong to this post** (walk, combos, grow, grid, yaxis, rn, find1, find2): each uses this post's vectors and numbers and is named once in the prose. None comes from another post. `combos` uses $(1,1)$ and $(2,1)$, which L79 introduces for this purpose.
- Map corrections applied: independence alone is not enough (L106, L217, with the $n$ vectors in $\mathbb{R}^n$ case); rank-nullity with $n$ = number of columns (L260 to 263); nullity as dimension of the null space, and non-pivot columns are not "the vectors mapped to zero" (L270); row reduction to the identity is a test, not a conversion (L189); $x_4$ starts with $-1$; PCA against dropping combinations (L64); $\mathbb{R}^4$ set rebuilt and independent (L215); frames reading of the $\mathbb{R}^3$ bases (L198).
- Kept question about $(0,0)$ woven in at L32; the build-up for statement 3 (L121); ordered basis (L137); 10,000 features and 10 lakh examples (L56).
- Rules: no em or en dashes (minus signs are U+2212); no names; no lecture, instructor, class, slide or exam mention; tokens only in every figure. Plain-writing check: only prompts and Test yourself questions.

## Wrong or loose facts

1. **L64: PCA is not "met later in the course".** It is explained in the ML post [Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) (dated 2026-11-14, before this post; `terms.md` row 141). The phrase is also the post's only mention of "the course". Fix: "Principal component analysis (PCA) ([Feature engineering: binning and encoding](...week-03/07-feature-engineering-binning-and-encoding/)) also uses a basis, in a different way: ..."
2. **L7: "finding a basis is the exact way to see which columns carry the information".** Which columns are kept is a choice: in the area table either area column could go, and the pivot method keeps the leftmost. Fix: "finding a basis among the columns shows how many of them carry information, and which can be dropped without loss."
3. **L457, `grow`: the dashed $(2,1)$ arrow overshoots.** At unit 26 from (226.8, 76.4) the point $(2,1)$ is (278.8, 50.4); the path ends at (281, 49.3), while the other arrows in this figure end exactly on their points. Fix: `d="M226.8 76.4 L278.8 50.4"`.
4. **L245: "$\dim(U) = \dim(V)$ only when $U = V$".** True, but the map's correction asks for "if and only if" (01:11:15 note), and L248 argues only one direction. Small fix: "if and only if $U = V$".

## Missing content

5. **Week 1 post 06 is not linked** (map "Links": pivot column, free variable). "echelon form" (L121) and "free variable" (L255) appear with no link. Fix at L255: "each gives one free variable ([Echelon forms, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/))".
6. **01:26:02: the lead-in to "Finding a basis of a span" is missing.** The source recalls that a basis can be found from a generating set by dropping vectors, and calls row reduction the most suitable way. Fix, at L274: "A basis can be found from a generating set by dropping vectors that are combinations of the others; row reduction does this in one pass:".
7. **L139: the zero vector fact is not marked as added** (map: "Added beyond the lecture, marked as added"). The post must not mention the lecture, so in-post marking is not possible; make sure the writer's report lists it as an addition.

## The maths approach

8. **L153 to 168: the answer is visible under the question.** "Before reading on, find the numbers ... that give $(3, 4)$" is followed at once by the full working. Fix: keep the two equations visible and move the elimination lines (L165 to 166) and L170's numbers into an `**Answers.**` aside, or put the grid figure first and the working after the prompt in an aside. (The same applies to L295, where `find2` is directly below the prompt, but a figure there is acceptable.)
9. **L189: a row reduction narrated in prose, with two matrices inline.** Content rules say a matrix stands on its own. Fix: one `$$` block continuing L147 to 151: `\begin{bmatrix}1&1\\0&-2\end{bmatrix} \xrightarrow{R_2 \to R_2/(-2)} \begin{bmatrix}1&1\\0&1\end{bmatrix} \xrightarrow{R_1 \to R_1 - R_2} \begin{bmatrix}1&0\\0&1\end{bmatrix}`, and keep the two sentences of meaning.
10. **L86: solving for $(p, q)$ narrated inside a sentence.** Fix: an aligned `$$` block of the two equations and the two results, then the sentence "So $\{x_1, x_2\}$ is a generating set".
11. **L302: back-substitution for $x_3$ narrated in prose** ("row 2 needs 2 of column 2, and row 1 then needs $3 - 2 \cdot 2 = -1$"). Fix: a two-line aligned block, or a label in `find2` beside column 3; the `$$` check at L304 can stay.
12. **`find2` step 2 holds four operations in one panel** ($R_2 \div (-5)$, two subtractions, a swap); the research rule asks one operation per panel. Fix: split $R_2 \div (-5)$ into its own panel, or accept as is (the reader sees all four labels).

## Phone width (checked in the browser at 320 by 700)

13. **Eight display formulas scroll sideways at 320** (writer brief, step 3): L24 to 28 (two equations joined by `\qquad`, 360 px in a 252 px box), L46 to 50 (445), L73 to 75 (span definition, 439), L195 to 199 (two $\mathbb{R}^3$ bases, 352), L223 to 225 (379), L244 to 246 (485), L283 to 288 ($x_1$ to $x_4$, 420), L304 to 306 (270). Fix: split each `\qquad` pair into two blocks; put $x_1, x_2$ and $x_3, x_4$ on two lines; write the $\dim$ definition and L245 as two short lines in `aligned`.
14. **Two tables need a sideways swipe at 320:** the basis table at L99 (448 px in 280) and Symbols at L354 (338 in 280). Fix: shorter headers ("Set", "Spans", "Indep.", "Basis") and plain cells; in Symbols, fold "Said" into "Means" or drop it.

## The reader

15. **L511, `rn`: the label "[1 0 2 ; 0 1 1], 2 by 3"** uses a semicolon row notation the post never explains. Fix: "statement 3's 2 by 3 matrix".
16. **L145 and L207 use a fact stated only at L217** (that $n$ independent vectors in $\mathbb{R}^n$ always span it). Fix: move L217's second sentence to L145: "Two independent vectors in $\mathbb{R}^2$ always span it, so it is enough to check independence."
17. **Symbols table (L354) lacks $[\mathcal{A}]$ and $\sum_{i=1}^{k}$**, both introduced in the post. Fix: add them to the existing rows ("$\operatorname{span}[\mathcal{A}]$, $[\mathcal{A}]$") and one row for $\sum$.
18. **Test 3 repeats the body's $\mathbb{R}^4$ example** almost exactly (L215: standard-like vectors, missing $(0,0,0,1)$), so its answer is already on the page. Fix: use a different independent set of three in $\mathbb{R}^4$, for example $(1,1,0,0), (0,1,1,0), (0,0,1,1)$, which cannot give $(1,0,0,0)$.

## What could be cut without losing content

Prose is about 2,720 words up to Symbols (display TeX, figures and code left out), about 3,400 with Symbols, What to remember and Test yourself. Repeats that can go:

- **Captions that restate the prose:** `walk` caption (L21) repeats L17 and L30; `combos` caption (L83) repeats L79; `grow` caption (L94) and L121's "Built up one at a time ..." say the same build-up (keep one); `yaxis` caption (L237) and L240 both say "dimension counts vectors, not entries", as do the figure's labels and a What to remember bullet; `rn` caption (L267) repeats L257. About 120 words.
- **"Spans and independent, both needed" is said three times** (L106, L217 first sentence, and the table L99). Cut L217's first sentence once its second sentence moves up (finding 16).
- **L30 second sentence** ("Multiplying out and adding gives $(a, b)$ back") and **L38's first sentence** repeat the opening paragraph.
- **$x_3 = -x_1 + 2x_2$ is given three ways** (L302 prose, L304 check, L314 null space). Drop the prose derivation (finding 11).
- If the owner wants a split, the map's suggested seam is the "Dimension" heading (L219): the part before it is about 1,900 words.
