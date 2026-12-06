# Check: 03-subspaces-and-the-null-space.md ("[Draft] Subspaces, and the null space of a matrix")

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space.md`
Sources: week-03 `transcript.md` 00:00:49 to 00:30:54 (lines 7 to 240), week-02 `notes.md` pages 4 and 5, topic map section 03.
No slide deck for this lecture.

## Summary

- Wrong facts: 0.
- Missing content: 2 (both small).
- The rest: 13 (3 on the maths approach, 5 on the reader and order of terms, 2 on rules, 3 notes).
- Figures: all six (`flat`, `through`, `yaxis`, `xone`, `square`, `nullb`) belong to this post.
  Each shows this post's own sets and numbers; none was meant for another post.

What was checked and found correct:

- Every worked number, recomputed by script: $(1.8, 0.9) = 0.9 \cdot (2, 1)$; the $y$-axis sum
  and multiple; $(1, b_1) + (1, b_2) = (2, b_1 + b_2)$ and $2u = (2, 2b_1)$; $(1,1) + (0.5,0.5)
  = (1.5,1.5)$ and $2(0.9,0.8) = (1.8,1.6)$; with $A = \begin{bmatrix} 1 & 2 \\ 2 & 4
  \end{bmatrix}$: $A(2,-1) = A(-4,2) = A(-2,1) = 0$, $A(4,0) = A(0,2) = (4,8)$, $A(4,2) =
  (8,16) = 2b$; Test yourself 1, 2 ($(2,-1,-1)$ on $x_1 + x_2 + x_3 = 0$), 4 and 5.
- Every figure coordinate. `flat`: the dashed line passes through the origin with slope 1/2,
  all six dots lie on it, the ringed dot is $t = 0.9$ (60 units per $t$). `through`: each line
  and the plane are centred on their panel's origin. `yaxis` (28 units per step): $u$, $v$,
  $u + v = 2.5$ and $-2u = -2$ sit where the text says. `xone` (46 per step): $x = 1$, $x = 2$,
  $u = (1,1)$, $v = (1,2)$, $u + v = (2,3)$ all correct. `square` (30 per step): the square,
  both pairs and both results correct. `nullb` (26 per step): $x + 2y = 0$ passes the origin,
  $u$, $v$, $u + v$ are on it; $x + 2y = 4$ passes $p = (4,0)$ and $q = (0,2)$; the dashed
  $x + 2y = 8$ passes $(0,4)$, $(8,0)$ and $p + q = (4,2)$.
- The demo. Membership tests for the four sets are right ($y$-axis, $x = 1$, square with a
  tolerance on the edge, the two axes). Points are snapped to tenths and $\lambda$ to halves;
  an exhaustive run over all snapped square sums found no rounding misclassification, and
  $-0$ is handled in both the test and the printed text. The "holds 0" line is right for all
  four sets. The two-axes default, $(1,0) + (0,1) = (1,1)$ OUT, matches the prose.
- The `findFailure` snippet, run in Node: `null`, then check a with $[1,1] + [1,1] = [2,2]$
  twice, exactly as the comments say.
- Without script: the prose before the demo (line 159) states what it shows, including the
  two-axes result, and the static `square` figure precedes it, so the page reads without it.
- Corrections in the map, all carried: trivial subspaces are $\{0\}$ and $V$ (lines 483 to
  487); $x = 1$ fails at once on the origin (line 123); both reasons for $Ax = b$ (lines 459 to
  479); $\mathbb{R}^2$ is not a subset of $\mathbb{R}^3$, a plane through the origin is a copy
  (line 82).
- The kept question (00:25:32) is met by the stepped proof with a reason per line and the
  "expand" prompt (lines 424 to 446). The $(3,0)$ against $(0,3)$ exchange (00:10:35) is at
  line 90; the $x + 2 = 0$ reminder (00:22:21) at line 420; the rule "$A(\;) = 0$ means in $U$"
  (00:24:27) at line 448; "must work for all vectors" (00:17:23) at line 69.
- No em or en dashes, no names, no mention of the lecture, instructor, class or slides; no
  rhetorical questions outside the prompts and Test yourself. Every link target exists.
  Figures use tokens only; the demo's hex colours follow the Atelier rule for the dark canvas.

## Wrong facts

None.

## Missing content

1. **Line 22.** The source says $V$ may be $\mathbb{R}^m$ or any other vector space, such as
   the set of $m \times n$ matrices (00:02:34). The post only ever uses $\mathbb{R}^2$ and
   $\mathbb{R}^3$, so a reader may think subspaces live only in $\mathbb{R}^n$. Fix: one clause
   after the definition, "$V$ can be any vector space, $\mathbb{R}^m$ or the $m \times n$
   matrices of the previous post".
2. **Lines 63 and 473.** The source's reason for $Ax = b$ (00:29:52) is that the zero vector
   is the additive identity, and without it the set cannot be an abelian group under
   addition. The post says "every subspace holds the zero vector" but never ties this to rule 3
   (the additive identity, Shared terms, post 02). Fix: in the table row, "zero vector (rule 3,
   the additive identity)".

## The rest

### Maths approach

3. **Lines 121 to 123.** The reader is asked to "decide with the quick first check" before
   reading on, and the answer is the very next sentence. Fix: put "The origin $(0,0)$ has
   $x = 0$ ... not a subspace" in a `**Answers.**` aside, then continue with the longer route.
4. **Lines 150 to 157.** "Before looking at the figure, find two points of the square whose sum
   is outside it", but the figure and its caption (line 154, which gives both pairs and both
   results) follow at once. Fix: put line 157's first two sentences in an `**Answers.**` aside
   and place the `square` figure after it, or shorten the caption to "Two failures in the
   square" until after the answer.
5. **Lines 452 to 455.** The `nullb` figure sits at the end of the null space section, and its
   caption gives $b = (4,8)$, $x + 2y = 4$ and $x + 2y = 8$ before the text (line 471) has
   introduced $b$, $p$ or $q$. Fix: move the figure to just after line 471, where line 481
   ("In the figure ...") already refers to it. This also gives the section "Solutions of
   Ax = b" its picture (`figure-check.py` reports it has none).

### The reader and order of terms

6. **Lines 86, 518 and 527.** Test yourself 3 asks for "one subspace of each dimension from 0
   to 3", and its answer says the origin has dimension 0, but the dimension section only gives
   dimensions 1, 2 and 3. Fix: add to line 86 "The origin alone has no direction, so
   $\{0\}$ has dimension 0."
7. **Line 86.** "the number of independent directions": "independent" is defined only in
   post 04. Fix: "the number of different directions" (the map asks for "the number of
   directions"), or add the link to post 04.
8. **Line 157.** "every bounded set except $\{0\}$": "bounded" is not explained. Fix: "every set
   that fits inside some square around the origin (a bounded set), except $\{0\}$".
9. **Line 479.** "$b_1, \dots, b_m$": $m$ is not said. Fix: "(one entry for each of the $m$ rows
   of $A$)". Also line 420 uses $[x_1, \dots, x_n]^T$ without a word on $T$; a half-line
   reminder ("$T$, the transpose, stands the row up as a column") would help, and $x^T$ could
   join the Symbols table.
10. **Line 57.** Closure is linked to week 1 post 03 only. Shared terms put the formal closure
    in week 2 post 01 ("Binary operations and groups"), which is the version (a) and (b) use.
    Fix: link post 01 as well, or instead.

### Rules

11. **Line 7.** "The subspace met most often in this course is the null space": a mention of
    the course, and a claim no source makes. Fix: "A subspace that comes up again and again is
    the null space of a matrix".
12. **Length.** `figure-check.py` counts 3,584 words of prose; the brief asks for about 1,500 to
    2,500. No content is redundant enough to name as an error; the owner may want it trimmed.

### Notes

13. **Figure `nullb`, line 681.** The label "x + 2y = 8" at (196, 180) sits about 54 units above
    its dashed line (the line is at $y = 234$ there), in empty space. Fix: place it beside the
    dashed line, clear of it and of the "p + q" label.
14. **Figures `xone` (line 635) and `nullb` (line 686).** The origin is drawn as a ring, the same
    mark the post uses for computed results ($u + v$, $2w$); the visual language keeps the ring
    for a computed point. Fix, if wanted: a small cross or a hollow square for "0 is not on it".
15. **Site behaviour, not this post.** `hide-code` is applied by `src/scripts/playground.js`
    (line 197), so with scripts off the reader sees the demo's full source (about 220 lines)
    under line 159. The prose still carries the point. Shared by every lecture demo; for the
    owner.
