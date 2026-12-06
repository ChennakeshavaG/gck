# Check: week-01/03-what-a-vector-is.md

Post: `src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is.md`
Sources read: transcript W1 00:35:14 to 00:44:49 (and either side), slides 2 and 3, notes page 1,
topic map section 03 and Shared terms, terms.md, writer's brief, week-02/02 (for the forward link).

## Verified, no finding

Recomputed by script, all correct:

- cols figure: 48+2, 85+3, 92+3, 30+1 = 50, 88, 95, 31; 1.1 times the costs = 52.8, 93.5, 101.2, 33.
- poly figure and line 93: (-1, 3, 1) + (2, 1, -3) = (1, 4, -2); 2 times (-1, 3, 1) = (-2, 6, 2).
- Line 99 to 101: (x^2 + 1) + (-x^2 + x) = x + 1.
- Lines 110 to 122: the matrix sum [3 1; 4 4] and 3 times the matrix [3 6; 0 9].
- Line 150 to 154: (1, 2) + (2, 0) = (3, 2).
- Every answer at lines 82 and 195 to 200 (sum x + 5, then -2x - 10; (4, 0) + (0, 2) = (4, 2) gives 8; the
  failing cases in 1(a), 1(d), (b), (c), 5).
- Figure coordinates: arrow (length line offset 10 units perpendicular, ends 35.5, 95.1 and
  179.5, 23.1; arc end 72.2, 87.9 at the arrow's 26.6 degree angle); point (30 units per step,
  P at 130, 68); nonex ((1, 0), (0, 1), (1, 1) at 20 units per step; (2, 1) at 265, 60 and
  (-2, -1) at 185, 100, the dashed line passes through the origin 225, 80).
- The listed correction (scalar may be zero) is made, with the aside at line 58.
- Rules: no em or en dashes, no mention of lecture, instructor, class or slides, no names, no
  direct colour, size or font in any figure. The two questions the plain-writing check flags
  (lines 78 and 191) are the sorting question the brief asks for and a Test yourself item.
- Links: all six targets exist.

## Wrong facts or reasoning

1. **Line 56, repeated at line 179.** "A collection closed under adding and scaling, together
   with those two operations, is a vector space." Closure alone does not make a vector space;
   the post itself says at line 163 that eight rules are needed, and week-02/02 lists them.
   The two statements contradict each other. Source: slide 3 ("leads to the idea of a vector
   space"), transcript 00:38:37 ("not yet defined a vector space formally"), map Shared terms
   ("vector space (named only)"). Fix at 56: "The place where such vectors live is called a
   **vector space**; closure is its first requirement, and the full list of rules comes in week
   2." At 179: "Such a collection is where vectors live, a vector space, once the rules of week
   2 also hold."

2. **Line 157, and in a weaker form lines 93 and 124.** The section concludes "So the school
   vectors pass the closure test" from one sum. Test yourself answer 4 (line 198) says "One
   example that works shows nothing about every pair". The post breaks its own rule. Lines 93
   and 124 also argue from one example, though line 124 and the poly caption give the general
   reason (entry by entry, column by column). Fix at 157: "This holds for any two arrows,
   since adding two columns of two numbers entry by entry always gives a column of two
   numbers, and so does scaling one." At 93, add: "This works for any two: the sum of
   $a_1x^2 + b_1x + c_1$ and $a_2x^2 + b_2x + c_2$ is $(a_1 + a_2)x^2 + (b_1 + b_2)x + (c_1 + c_2)$."

3. **Line 163.** "The full definition adds eight rules": week-02/02 (its table, line 30)
   counts closure under adding as rule 1 of the eight, so closure is inside the eight, not
   before them. Fix: "The full definition has eight rules, closure under adding the first of
   them, such as ..."

4. **Line 58 and line 179.** "every vector space must contain the zero vector" follows from
   scaling by 0 only when the collection has at least one member; under the post's
   closure-only definition, the empty collection passes. Low. Fix at line 40: "Take a
   collection of objects, with at least one member, and call it $A$."

## Missing content

5. **Lines 22 and 29.** The features are named $x_1$, $x_2$, $x_3$ (bedrooms, toilets,
   distance) with cost last, the notation the course uses for features. Source: transcript
   00:36:32; notes page 1 table header "#x1, #x2, x3, ..., y: cost". Fix: one clause at line
   22, "the features $x_1$ (bedrooms), $x_2$ (toilets), $x_3$ (distance) and the cost".

6. **Line 40.** Slide 3 ends: the idea of closure leads to the vector space, "which underlies
   much of machine learning". The post gives the question but not why it matters. Low. Fix:
   add to line 163 or 40 one sentence that the data, weights and features of every model are
   vectors in this sense.

## Order of terms and links

7. **Line 191 (Test 6).** The brief asks for one question from an earlier post; this one is
   drawn from post 04, which comes after this one, and uses "solutions", a post 04 term. The
   points on a line $x + 2y = 4$ were met in post 02. Fix: "From post 02 of this week: are the
   points on the line $x + 2y = 4$ closed under adding? The points on $x + 2y = 0$?", linked
   to 02.

8. **Line 293 (nonex figure) and line 190.** "first quadrant" appears in the figure heading
   and in Test 5 but is never explained; the caption (line 64) says "the points with no
   negative coordinate". Fix the caption: "Right: the first quadrant, the points with no
   negative coordinate."

9. **Line 86.** "degree" is used ("degree at most 2", "exactly 2") without a one-line
   reminder. Fix: "(the degree is the highest power of $x$ with a coefficient other than 0)".

## The reader

10. **Line 159.** "One house of the table above is a column of four numbers": in the house
    figure a house is a row. Fix: "One house, a row of the table above, written as a column
    of four numbers, is a point in four dimensions."

11. **Line 33 (cols caption) and the cols figure.** The fees column appears from nowhere; it is
    not in the house table, and a reader looks for it there. Fix the caption: "Step 1 adds a
    made-up fees column (one more number per house) to the cost column".

12. **Line 173 (Symbols).** The "Said" column gives only "i hat" for $\hat{i}, \hat{j}, \hat{k}$.
    Fix: "i hat, j hat, k hat".

## The maths approach

13. **Lines 147 to 157.** Adding arrows tip to tail is described in prose ("The arrow from O to
    (1, 2), followed by an arrow 2 units to the right, ends at (3, 2)") with no picture: the
    algebra stands without its picture. Smallest fix: change the example to
    $\begin{bmatrix} 3 \\ 0 \end{bmatrix} + \begin{bmatrix} 0 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$,
    which the point figure already draws (3i then 2j, tip to tail), and say so in one
    sentence. Otherwise add a small tip-to-tail panel.

14. **Lines 106 to 124.** The matrix section has no figure (figure-check flags it). The TeX
    shows both operations in one step each, so this is low; a colour link between the
    entries added (as in the poly figure) would match the other sections. Optional.

## Rules

None found.
