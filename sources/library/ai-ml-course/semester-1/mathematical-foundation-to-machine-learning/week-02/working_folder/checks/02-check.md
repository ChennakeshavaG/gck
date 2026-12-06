# Check: 02-vector-spaces.md ("[Draft] Vector spaces: the eight rules")

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces.md`
Sources: week-02 `transcript.md` 01:45:45 to 02:04:37 (lines 820 to 942), `notes.md` pages 2 and 3, topic map section 02.
No slide deck for this lecture.

## Summary

- Wrong facts: 0 in the maths. 1 caption whose count does not match the post's own numbering.
- Missing content: 4.
- The rest: 11.
- Figures: all five (`ops`, `rulepics`, `kinds`, `degree`, `table`) belong to this post. Their
  topics and numbers match the post and the sources. None was meant for another post.

Every worked number was recomputed by script and is correct: $a + b = 3\hat{i} + 0\hat{j}$; the
polynomial sum and multiple, and their coefficient tuples; $(x^2 + x) + (-x^2 + 1) = x + 1$;
$2(x + y) = (6, 0)$; $A + I$; the 2 by 2 sum and multiple in `kinds`; $AB$, $BA$, $A + B$;
Test yourself 2 and 4. In `rulepics` (17 units per step) every arrow starts and ends where its
vector says, including $2(a + b)$ at $(6, 0)$ and $3a$ at $(3, 3)$. All corrections in the map
are carried: $b = 2\hat{i} - \hat{j}$, degree at most 2, the zero matrix, "vector space" rather
than "abelian group", closure under scaling, a scalar may be 0. The kept question (01:57:04) is
there, at lines 64 to 68. There are no em or en dashes, no names, no mention of the lecture or
instructor, and no rhetorical questions outside Test yourself. Every link target exists.

## Wrong facts

1. **Line 44 (caption of `rulepics`):** the caption says "Four of the rules". By the post's own
   numbering (table, lines 28 to 38) the panels show three rules: rule 5, rule 4, and rule 6 in
   both its forms. It is four only in the 4 + 4 count. Fix: "Three of the rules (distributivity
   in both its forms)" or "Four rules of the 4 + 4 count".

## Missing content

2. **Lines 42 to 45, `rulepics`:** the map asks for the eight rules as a card "with one example
   each in $\mathbb{R}^2$ drawn as arrows". The figure draws four panels. Closure, associativity
   of $+$, associativity of scaling and $1 \cdot x = x$ have no picture. The zero vector is shown
   only as a ring in the inverse panel. Fix: add the missing panels (for example
   $(a + b) + c = a + (b + c)$ as two arrow paths, and $2(3a) = 6a$), or say in one sentence
   that the other rules have no interesting picture in the plane.
3. **Lines 26, 139, 150, 192:** the post names "post 01 of this week", "week 1 post 05"
   (transpose), "week 1 post 02" ($\mathbb{R}^n$) and "week 1 post 11" (identity matrix) as
   plain text. The map's Links list wants them linked, and the brief says a reminder gets a
   link. All three week 1 posts exist and explain the term (05 line 241, 02 line 116, 11 line
   19). Fix: turn each into a link.
4. **Line 132:** the transcript (01:57:28) names the two-component and three-component
   collections $\mathbb{R}^2$ and $\mathbb{R}^3$. The post says "the plane" and "the points of
   space" and gives only $\mathbb{R}^n$ (line 150). Fix: add "$\mathbb{R}^2$" and
   "$\mathbb{R}^3$" after "the plane" and "the points of space".
5. **Line 40:** Shared terms gives "additive identity" to this post. The term never appears.
   Fix: "$0$ is the **zero vector**, also called the additive identity, ...".

## The rest

6. **Lines 192 to 199 (an answer shown before the reader can try):** "Before reading on, find
   $A + O$ and $A + I$" is followed at once by the worked answers. Fix: move the `aligned` block
   into an `**Answers.**` aside, as lines 64 to 68 do.
7. **Line 111 (the answer is given away):** the question asks whether polynomials of degree
   exactly 2 form a vector space. The heading at line 99 ("Polynomials of degree at most 2") and
   the `kinds` box label at line 361 ("polynomials, degree at most 2"), both above it, already
   give the answer. Fix: call the heading "Polynomials" and the box "polynomials". Line 118 can
   then state the answer.
8. **`rulepics` (lines 297 to 327), a broken style link:** the dashed stroke (`rulepics-w`)
   means $b$ in panels 1 and 3, but $-a$ in panel 2 and $2a$ in panel 4. A reader matching
   styles reads $2a$ as a $b$-arrow. Fix: keep dashes for $b$ and its multiples only. Draw $-a$
   and $2a$ solid, or say in the caption that the dashed arrow is "the second arrow added".
9. **`rulepics` line 328:** the label "1a" at x = 166 runs to about x = 179. That crosses the
   panel's y-axis at x = 178.4 (line 324). Fix: put it at x = 160, or use
   `text-anchor="end"` at x = 173.
10. **`rulepics` lines 325 to 327:** in panel 4 the arrows are moved 3.5 units to each side of
    the origin, so $1a$ and $3a$ do not start at the origin, unlike the other three panels.
    This is fine as a drawing choice, but nothing says so. Fix: the caption adds "drawn side by
    side", or the shift is dropped.
11. **Lines 20 and 146, rules:** "in this course the scalars are always real numbers" and "the
    course often writes $(2, 3)$" refer to the course. Fix: "here the scalars are always real
    numbers"; "these notes often write $(2, 3)$".
12. **Line 120, the reader:** "$a$ is $(2, 3, 2)$, $b$ is $(0, 1, -3)$" does not say which
    coefficient goes in which place. Fix: "listing $(c_2, c_1, c_0)$, $a$ is ...".
13. **Lines 196 and 204, the reader:** $A$ is $\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ at
    line 196 and a different matrix at line 204. (Also, $x$ is a vector in most sections and the
    polynomial variable at lines 101 to 120, and $a$, $b$ are arrows and then polynomials. That
    follows the source and needs no fix.) Fix: call the second pair $C$ and $D$.
14. **Line 210, the maths approach:** $AB$ and $BA$ are given as results with no working. A
    reader checking by hand has nothing to compare against. Fix: one line under it, for example
    "top left of $AB$: $1 \cdot 1 + 1 \cdot 1 = 2$; of $BA$: $1 \cdot 1 + 0 \cdot 0 = 1$".
15. **Length:** `figure-check.py` counts 2,880 words of prose, above the brief's 1,500 to 2,500.
    The Symbols table and the two rule tables account for some of it. Fix: none needed if the
    tables are the excess. Otherwise trim line 7 (five links in one paragraph) and line 146.
16. **`table` figure (lines 422 to 457):** the house data (bedrooms 2, 3, 1; cost 40, 65, 30)
    differs from the house table of week 1 post 03 (bedrooms 2, 3, 4, 1; cost 48, 85, 92, 30).
    Fix: reuse that post's first three rows so the series keeps one data set.

`figure-check.py` "?" lines: labels of 17 to 20 characters in `rulepics` and `kinds`, and 8
full-contrast labels in `rulepics`. These are minor and were not counted above. The sections
"Proof for columns of n numbers" and "Matrices of one size" have no figure, but each has a table
or aligned TeX steps, which the map allows for the proof. `plain-writing` check: only the Test
yourself questions are flagged.

The browser geometry check was not run. Label positions were checked from coordinates only.
