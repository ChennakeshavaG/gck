# Check: 04-angles-and-orthogonality.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality.md`
Sources: week-04 `transcript.md` 00:13:00 to 00:35:42 (R4), topic map section 04, week-01 writer brief.
Checked 2026-12-06.

Summary: 1 wrong fact (in code), 0 missing content, 3 maths-approach findings, 4 reader findings,
5 small rule or figure notes. All worked numbers recomputed by script and correct. All seven
figures belong to this post (none from another post). The demo classifies every grid pair
correctly (brute force over all 6,561 pairs on its -4 to 4 grid, zero vectors excluded).

## Wrong facts

1. **Line 115 to 116, the `angle` code returns NaN for some parallel pairs.** The comment says
   `c` is in [-1, 1], but rounding pushes it past 1: `angle([3, 3], [3, 3])`,
   `angle([3, 3], [6, 6])` and `angle([-3, -3], [3, 3])` all give `NaN` (80 such pairs with
   entries up to 4). The demo clamps (line 211); the snippet does not. Fix: line 115
   `const c = Math.max(-1, Math.min(1, dot(x, y) / (norm(x) * norm(y))));` and keep the comment.

## Missing content

None. Every point in R4 00:13:00 to 00:35:42 and every heading, kept exchange (00:26:34 parallel
remark, 00:27:57 zero vector) and correction in the map section is in the post: (1,0),(0,1) as a
basis with dot product 0; parallel features redundant, tied to the metric; |a| = 1 and |a| <= k;
dividing by the norms; sin and cos table with the small-angle reason and the fuller reason; the
formula in both notations; dot against transpose notation; the three cases with (1,1),(1,-1);
parallelogram law with two people pulling; zero vector; any number of inner products; the
diag(2,1) example with norms; the middle-matrix claim corrected.

## The maths approach

2. **Line 136 and line 144, the demo opens on the answer.** The prompt asks for a y perpendicular
   to x = (2, 1), but the default is `Y0 = [-1, 2]`, and (2,1)·(-1,2) = 0: the demo starts
   showing "90°: perpendicular". Fix: start y at a non-special point, such as `Y0 = [1, 3]`
   (dot product 5, about 45 degrees).
3. **Line 312 to 316, the zero-vector question is answered on the next line.** "Before reading
   on, work out x^T 0̄" is followed at once by the `$$` with the answer. Fix: put the `$$` line
   in an `**Answers.**` aside, or turn the sentence into a statement.
4. **Line 336 to 339 (figure `calc`, step 3), Ax is used without being shown.** Step 3 writes
   `(1, 1)·(2, 1)`, but (2, 1) = Ax is never computed; step 1 computes Ay, and the source works
   Ax out as its own line (00:32:33). Fix: step 3 note "3  length of x, Ax = (2, 1)", or a
   short step before it.

## The reader

5. **Line 382 and line 391, Test yourself 1 says "from x^T y alone", but the answers need more.**
   (b) needs the two norms to reach cos = -1, and (c) needs "not multiples". Fix: "Say which
   case each pair is" (drop "from x^T y alone"), or limit the question to "under, at or over 90
   degrees".
6. **Line 385 and 394, Test yourself 4 implies one answer, 0 degrees.** Two columns can carry
   the same information without being multiples: degrees Celsius and Fahrenheit, (21, 25, 30)
   and (69.8, 77, 86), are at about 3.4 degrees, not 0, because of the offset. Fix: ask for
   "two columns, one a multiple of the other", or add one sentence after line 32 that the angle
   catches redundancy by scaling only.
7. **Line 105, "the transpose the notation of matrices, which is how code writes it".** The
   snippet right below writes `dot(x, y)`, so the claim reads as contradicted. The source says
   matrix notation is the programming form (00:22:16); the map's correction for post 02 says
   the gain is vectorised library code. Fix: "which is how matrix libraries write it, for
   example `x.T @ y` in NumPy".
8. **Line 77, theta is used one sentence before it is named.** "Both sin θ and cos θ ..." comes
   before "Here θ, the Greek letter theta, is the angle." Fix: swap the two sentences.

## Rules, figures and the rest

9. **Without script**, the demo block shows its source code (site behaviour of `hide-code`, from
   `src/scripts/playground.js`), so line 136 "Drag either tip" sits above a code listing. The
   page still teaches: the `cases` figure and prose come first and the answer is in the aside.
   No fix needed in the post; noted for the owner.
10. **Figure `twoip`, lines 554 and 564:** the grid lines at x = 75 and x = 225 run through the
    labels "90°" and "109.5°" (figure-geometry, at 375 and 320). Fix: draw the vertical grid
    lines only below y = 90, or move the labels to x = 75 and 225 at y = 50, above the grid.
11. **Figure `sincos`:** three stroke widths (1, 1.5, 2); the visuals skill allows two. Fix:
    give the sine 2 or the cosine 1.5.
12. **Lines 34 and 308, "(added here ...)"** in the reader's text. No other week 1 or 2 post
    does this; the map marks additions for the owner. Confirm the convention with the owner, or
    drop the two markers and list the additions in the writer's report.
13. **Length:** 2,710 words of prose against the brief's 1,500 to 2,500. No cut is needed for
    accuracy; noted only.

Passed: no em or en dashes; no mention of lecture, instructor, class, slides or exams; no names;
no "not just X" family; questions in prose are all reader prompts with hidden answers or "Test
yourself"; tokens only in figures (the canvas hex colours and `12px monospace` follow the
Atelier rule that demos pick colours for the dark canvas); all six links resolve to existing
posts; terms follow `terms.md` (redundant feature linked) and Shared terms.

## Numbers recomputed

Price columns 559,011 apart ("about 560,000" ok); acos(-1/3) = 109.47 degrees; acos(1/3) =
70.53 degrees; acos(0.96) = 16.26 degrees; (-3,6)·(1,-2) = -15 with sqrt(45)·sqrt(5) = 15;
Ay = (-2, 1), x^T A y = -1, ||x||^2 = ||y||^2 = 3; Sx = (sqrt 2, 1), Sy = (-sqrt 2, 1) give cos
-1/3; x^T Q x = 0 for the 90 degree rotation. Figure coordinates: `sincos` curves and marks at
30 and 150 degrees, `cases` (scale 20), `para` (u = (3,1), v = (1,2), u + v = (4,3), scale 40),
`twoip` (left scale 40, right stretched by sqrt 2, arc between the vectors at radius 14) all
match their equations.
