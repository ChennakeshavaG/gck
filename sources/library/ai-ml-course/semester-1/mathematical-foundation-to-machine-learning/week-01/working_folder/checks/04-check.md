# Check: 04-systems-of-equations-and-their-solutions.md

Checked 2026-12-06 against `briefs/checker.md`, the writer's brief (including the 15 rules from
the maths research), the topic map section for post 04, transcript W1 00:46:48 to 01:08:35
(read from 00:44:49 to 01:09:36), slides 4 to 17, notes page 1, and `terms.md`.

Line numbers are lines of the post file. Mentions of posts 02, 05 and 07 in plain words are on
purpose and are not findings.

## What was verified and is correct

Every worked number was recomputed with a script (exact fractions):

- Furniture: (2, 3, 1) gives 9, 8, 7, 11 in the four rows; the first three rows alone give
  (2, 3, 1); rank of A and of [A | b] are both 3. Step panels: labour − 2 × wood is
  −3x2 − x3 = −10, machine − wood is −x2 + x3 = −2; their sum −4x2 = −12; x2 = 3, x3 = 1,
  x1 = 2. The code's `[3, 2, 1]` gives 8 in the wood row, as the comment says.
- x − 2y = 4, x + 2y = 2 gives (3, −1/2); eq 2 − eq 1 gives 4y = −2. Parallel pair leaves
  0 = 2; coinciding pair leaves 0 = 0.
- Slide 9 system: ranks 2 and 3 (no solution), sum − third = 0 = 4. Slide 10 system: (1, 1, 1),
  each panel of `uniq` correct; the alternative route (eq 1 − eq 3 gives x1 = 1) correct.
  Slide 11 variant (third = 5): ranks 2 and 2, a line. Direction (3, −1, −2) = n1 × n2, at
  right angles to all three normals (0, 0, 0).
- Slide 14 pair: (1, 1/4). Slide 16: 5/4 against 10. Four-unknown system: eq 3 − (eq 1 + eq 2)
  leaves 0 = 5; ranks 2 and 3.
- Test yourself: Q1 (a) one line, (b) (3, 2), (c) none; Q2 (3, 2) with its check; Q5 system has
  ranks 2 and 3 and no two normals are multiples; Q6 three and three. All answers correct.
- Figures: every plotted line was recomputed from its equation and its axis ticks: `elim` (all
  three panels), `three` (all three panels), `oneline` (line ends, the four points and the
  off-line point (2, 3)), `again` (panels A, B, C, including the ring at (1, 1/4)), `plane`
  ((1, 1, 1) projects to (152.07, 135.67), drawn at (152.1, 135.7)). Each drawn crossing sits
  at its computed point. `tent`: the three highlighted lines all have direction (90, −55), so
  they are parallel; the three leader lines end inside the faces they name. `edge`: the
  triangle's corners are the real crossings of its three lines; panel 3's two lines are
  parallel.
- Demo: `caseOf` is right (x + 2y = 4 against x + by = c: parallel exactly when b = 2; same
  line when also c = 4). b steps of 0.5 land exactly on 2. b = 0 draws the vertical line
  x = c and gives the point (c, (c − 4)/(−2)), which is right. Near-parallel settings
  (b = 1.5, 2.5) give one point, marked "off the plot" when outside. The default crosses at
  (4, 0), as line 79 says; "−0" is printed as 0. Elimination text (b − 2)y = c − 4 is right
  for every b, including d = ±1. Canvas hex colours follow the Atelier's rule for demos.
- No em or en dashes; no mention of the lecture, instructor, class, slides, exam or people;
  no colour, size or font written directly in any figure; front matter matches the brief.
- Corrections in the map are all applied: x + 2y = 6 (not 10), the graphing-tool slip not
  repeated, slide 9's planes shown as not parallel (lines 340 to 354, tent and edge figures).
- Kept questions (00:53:06, 00:55:05, 00:56:19) are woven in as the reader's own attempts
  (lines 42 and 59). Every "Added" item of the map is present (0 = 2 against 0 = 0, the
  four-row check, the over-determined note, regression).
- Research rules: one fully worked example in 2D and one in 3D, then a faded one (`solve`,
  hidden answer), then a whole problem in Test yourself (rule 4); one "why is this step
  allowed" prompt per worked example, each with a short hidden answer (rule 5); the `third`
  figure is a clean contrasting set differing in one equation (rule 6); a loop in code after
  the check (rule 10); the post ends with what holds for n unknowns (rule 2); Test yourself
  has all six kinds: which case (Q1), a number (Q2), a sketch (Q3), find the error (Q4), build
  an example (Q5), one from an earlier post (Q6) (rule 15). Misconceptions exposed: "0 = 0
  means no solution" (Q4, `three`), "no solution means parallel" (tent, line 340, Q5),
  "infinitely many means any values" (line 75, `oneline`), "three equations in three unknowns
  give one answer" (`third`, line 338, What to remember).

## Findings

### Wrong or loose facts

1. **Line 49: the reason given for elimination is not true as written.** "Each step replaces
   the equations by new ones that are true at exactly the same points." The new equation
   x = 3 on its own is true along a whole vertical line, not at the same points as the pair.
   What stays the same is the solution set of the system: the new equation together with one
   of the old ones is true at exactly the points where both old ones are. The `elim` figure
   draws it correctly (both old lines are kept). Source: general mathematics; the reason is
   the post's own addition. Smallest fix: "Each step keeps one equation and adds a new one
   made from the pair. The new pair is true at exactly the same points as the old pair, which
   is why each new line passes through the crossing point."

2. **Lines 468 and 491, and the Q4 answer (line 510): "0 = 0 means one equation repeated the
   others".** For two equations this is right (one is a multiple of the other), but as a
   general rule it is loose: 0 = 0 means the equation is a combination of the others, and the
   post's own `third` figure shows the case where the third equation is the sum of the first
   two, not a repeat of either. Source: slide 11 (third equation = sum of the first two);
   general mathematics. Smallest fix: in lines 468 and 491, "0 = 0 means one equation added
   nothing new: it can be made from the others". Q4's answer can stay as it is (it is about a
   pair).

### Missing content

3. **W1 00:46:48: the remark that problems like the furniture one matter later for
   optimization is not in the post**, and neither is the lecture's framing (make as many
   kits as the stock allows; the most profit). The post follows slide 5's framing (use the
   stock exactly), which is the correct one for an exact system, so no correction is needed,
   only the forward pointer. Smallest fix: one sentence after line 11 or line 400: "When the
   stock only has to not be exceeded, the question becomes choosing the best mix, which is an
   optimization problem met later in the course."

4. **W1 00:47:48: "machine time is limited because a machine cannot run without stopping"** is
   not in the post. Owner's rule: nothing said is left out. Smallest fix: a clause in line
   11: "four resources (wood, labour, machine time, which is limited because a machine cannot
   run all the time, and shipping)".

5. **Slide 8's question is not asked as a question** (map heading 6: "slide 8's question,
   does a system always have a solution"). Line 321 gives the answer at once. Minor. Smallest
   fix: open the section with "Not every system has a solution." or name the question in the
   heading ("Does a system always have a solution?" is a heading, so it is not a rhetorical
   question in prose).

### Order of terms

6. **Line 468: "hyperplane" is used with no reminder.** It is defined in post 02 (Shared
   terms). Smallest fix: "is a hyperplane (the flat shape a linear equation gives in four or
   more unknowns; post 02 of this week) in a space of fifty dimensions".

7. **Line 468: "some unknowns stay free"** uses the idea of a free variable, defined in post
   06, with no gloss. Smallest fix: "infinitely many if some unknowns stay free, able to take
   any value while the others follow from them".

8. **Q5 (lines 502 and 511) writes the three unknowns as x, y, z.** The owner's notation for
   this week is x1, x2, x3, with x, y only for two unknowns (writer's brief, "Decisions").
   Smallest fix: write the answer's system as $x_1 + x_2 + x_3 = 1$, $x_1 - x_2 = 0$,
   $2x_1 + x_3 = 5$.

### The reader

9. **Line 347: "that direction keeps every left side unchanged, since 3 − 1 − 2 = 0, ..."** is
   compressed: the step from "the left side of the direction is 0" to "moving along it stays
   on the plane" is not said. Smallest fix: "Moving from any point by (3, −1, −2) adds
   3 − 1 − 2 = 0 to the first left side, 3 + 1 − 4 = 0 to the second and 6 + 0 − 6 = 0 to the
   third, so a point on any of the planes stays on it: each plane contains that direction."

10. **The Symbols table (lines 479 to 484) is incomplete** (rule 8: list the post's symbols in
    one table). Missing: $a_1, \dots, a_{50}$ and $b_1$ (line 462), and the demo's $b$ and
    $c$ (line 79). Smallest fix: add two rows: "$a_1 \dots a_{50}$, $b_1$ | 'a one', 'b one' |
    the fixed numbers of one equation" and "$b$, $c$ (demo) | | the second line's
    coefficient of y and its right side".

### The maths approach

11. **Line 340: the question's answer is already given before the reader can try it.** The
    section has just shown that the middle system has no solution (lines 321 to 335), and the
    sentence before the question says none of its planes is parallel to another. So "decide
    whether three planes can have no point in common when no two of them are parallel" is
    answered by the text above it. Brief, "What to check" 5. Smallest fix: ask the question
    before showing that the system has no solution (for example right after the system at
    line 329: "Before working it, decide: can three planes have no common point when no two
    of them are parallel?"), or change it to a prediction the text has not answered: "Before
    looking at the next figure, picture how three planes can each meet the other two and
    still share no point."

12. **The `three` figure is not a one-number contrast, and its caption overstates it**
    (rule 6). Panel 1 uses a different pair (x − 2y = 4, x + 2y = 2) from panels 2 and 3
    (which keep x + 2y = 4), and the step differs between panels (eq 2 − eq 1, then
    eq 2 − 2 × eq 1), yet the caption (line 63) says "The same elimination step on three
    pairs". Smallest fix: caption "The same kind of step on three pairs"; better, make panel
    1 keep x + 2y = 4 with a second equation that crosses it (for example x − 2y = 0, which
    meets it at (2, 1)), so all three panels share the first line and only the second
    changes, as the demo already does.

13. **Two calculations are narrated in prose or TeX instead of step panels** (brief, "How the
    maths is shown" 1; rule 13). (a) Lines 445 to 454: the slide 14 pair is solved in an
    `aligned` block and sentences, and slide 16's division by 4 in prose. (b) Line 331
    narrates the slide 9 elimination (sum, then 0 = 4) that the `third` figure shows just
    below it. Smallest fix: (a) add a two-step panel under the `again` figure (A: add, then
    put x1 = 1 back; C: divide by 4, compare 5/4 with 10) and keep one sentence per case;
    (b) cut line 331 to the reason that no picture shows ("One amount cannot be both, as a
    price of five lakh rupees cannot equal a price of one lakh") and let the figure carry the
    working.

14. **The `again` figure breaks the line-style link and changes scale without saying so.**
    The equation 4x1 + 4x2 = 5 is the dashed accent line in panels A and B but the solid line
    in panel C (`again-a`, line 927), so the same equation changes look between panels
    (rule 9). Panel C also uses 5 units per step against 23.3 in A and B (visuals skill:
    panels meant to be compared share one scale); its ticks say 10, but nothing else marks the
    change. No line carries its equation, and the ring at (1, 1/4) has no label. Smallest fix:
    draw 4x1 + 4x2 = 5 as `again-b` in panel C and x1 + x2 = 10 as `again-a`; add the note
    "other scale" under C; label the ring "(1, 1/4)".

15. **One colour per unknown (rule 9) is not applied.** Nothing in the post links x1, x2, x3
    by colour across table, equations and figures. This needs tokens the site does not have
    (visuals skill: class colours and colour-linked words wait for the owner), so it is the
    owner's call, not a fix for the writer. Recorded so the owner sees it.

16. **The misconception "linear means a straight line" is not exposed** (research, "Applied to
    the first post": five misconceptions; this is the only one without a figure, pair or
    question here). Lines 36 and 305 imply it. Post 02 may carry it; if not, smallest fix: add
    to line 305 "so 'linear' describes the form of the equation, not a straight line: in three
    unknowns the shape is flat but it is a plane".

17. **Definitions do not follow rule 12's shape** (question, examples, non-example, formal
    statement, sorting question) for "system of linear equations" and "solution" (line 36).
    The research says this matters from week 2, so this is low. No fix needed unless the
    owner wants it now.

### Rules and style

18. **Line 338: a "does not X; Y does" contrast**, a member of the "not X, it's Y" family the
    owner's rules forbid. "The count of equations does not decide the case; what the
    equations leave after elimination does." Smallest fix: "What decides the case is what the
    equations leave after elimination."

19. **Prose is about 2,720 words** (`figure-check.py`), above the brief's 1,500 to 2,500. Fixes
    13 (b) and cutting lines 66 and 68 to the reasons only (the `three` panels already show
    0 = 2 and 0 = 0) bring it closer.

20. **Small tidy-ups from `figure-check.py`:** the step titles in `model` are 23 and 24
    characters (aim 16): "1  name the unknowns", "2  row to equation". Unused classes
    `uniq-ask`, `book-pt` and `book-lead` are defined but never used.

## Counts

- Wrong or loose facts: 2 (1, 2)
- Missing content: 3 (3, 4, 5)
- Order of terms: 3 (6, 7, 8)
- The reader: 2 (9, 10)
- The maths approach: 7 (11 to 17; 15 and 17 are for the owner)
- Rules and style: 3 (18, 19, 20)
