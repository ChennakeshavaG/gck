# Check: 02-linear-equations-lines-planes-hyperplanes.md

Checked 2026-12-06 against `briefs/checker.md`. Post:
`src/content/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes.md`
(646 lines; figure-check: 2,769 words of prose, 9 figures, 1 demo).

Sources read: topic map section 02 and Shared terms; transcript W1 00:28:48 to 00:35:14 and
00:44:49 to 00:46:48 (with a few minutes either side); slides 4 and 17; notes page 1;
`terms.md`; writer's brief; ln skill (reader, questions); visuals skill; content CLAUDE.md.

## Summary

| Kind | Count |
| --- | --- |
| Wrong or loose facts | 3 (all minor precision; no wrong number found) |
| Missing content | 0 |
| Figure and demo defects | 2 |
| Reader | 3 |
| Order of terms and links | 3 |
| Maths approach | 1 |
| Rules and style | 2 |
| Unlisted correction (for the record) | 1 |

Every worked number was recomputed by script (sums for all twelve classifier points, the
two prose values, the intercepts of $x + 2y + 2z = 4$ and $x + 2y + 4z = 8$, the five
Test yourself answers, the sorting answers, and every drawn coordinate in `line`, `room`,
`tilt`, `split`, `powers` and `match`). All agree. The demo's maths is correct (details
under "Demo" below).

## Figures: do they belong to this post?

All nine figure blocks (`powers`, `line`, `room`, `tilt`, `edge`, `kinds`, `split`,
`layer`, `match`) are named once in the prose, defined once under `## Figures`, and each
is about this post's topic with this post's numbers. None belongs to another post. The
`line` figure uses $x + 2y = 4$, which also appears in notes page 1's parallel and
same-line pair (post 04), but here it is used for a single line and matches the question
on line 61, so it is in place.

## Wrong or loose facts

1. **Line 38: "some term has a power other than 1".** A constant term (such as $d$) would
   count under this wording, since it holds no unknown. Line 31 and line 404 restrict the
   test to terms that hold an unknown; line 38 drops that. Source: general mathematics;
   notes page 1 ("the variables should have exponent 1"). Fix: "An equation in which some
   term with an unknown has a power other than 1 is called nonlinear."
2. **Line 70: "changing $a$ or $b$ turns it".** False when the other coefficient is 0:
   in $0x + by = c$, changing $b$ only moves the horizontal line $y = c/b$; likewise
   changing $a$ when $b = 0$. Fix: "changing $a$ or $b$ (while the other is not 0) turns
   it", or "changing the ratio of $a$ to $b$ turns it".
3. **Figure `kinds`, third row: "lives in R^n"** beside $ax + by + cz + dw = e$, which has
   exactly four unknowns and lives in $\mathbb{R}^4$. Source: transcript 00:34:14 (four
   variables). Fix: label the row "lives in R^4 and up", or keep R^n and change the
   example to $a_1x_1 + \dots + a_nx_n = d$.

## Missing content

None. Every heading of the map's section 02 is in the post: the definition (power 1, joined
by plus or minus, not multiplied; $y^2 = 4ax$, $x^2 = 4ay$, $ax + by + cxy = d$ with the
powers in $xy$ adding to 2), the line in $\mathbb{R}^2$, the room corner, the razor blade
(with the map's correction applied, line 98), the hyperplane in four or more unknowns, the
classifier, and the three-neuron layer rewritten as $W_1x - \hat{y}_1 + b_1 = 0$ and matched
with $ax + by + c = 0$ ($a = W_1$, $b = -1$, $c = b_1$). Slide 17 (planes only) is line 105.
The map's additions ($\mathbb{R}^n$, the general hyperplane, the activation function) are
all present. There are no kept questions in this range.

## Figure and demo defects

4. **Figure `line`, lines 481 and 483: the axis label "y" collides with the equation label.**
   `<text class="fig-note" x="50" y="28">y</text>` and
   `<text class="fig-text" x="50" y="32">x + 2y = 4</text>` start at the same x, 4 units
   apart, with 11-unit text, so they overprint. Fix: move the equation label to sit beside
   the line it names, for example `x="140" y="122"` below the right end of the line, or move
   "y" to `x="50" y="22"` and the equation to `y="40"` right of the axis top (re-run
   figure-geometry after).
5. **Demo, line 301: the last text line is clipped.** "bars: wrong points; dot: none" is drawn
   at baseline 458 in 12 px type on a canvas 460 tall; the descenders of p, g and ; fall
   below 460. Fix: `size=340x468`, or draw the line at `ST + 50`.

## Reader

6. **Lines 148 to 150: the demo's numbers do not match the figure's, and the post does not
   say why.** The figure's boundary is $x_1 + x_2 - 7 = 0$ ($w_1 = w_2 = 1$, $b = -7$). The
   demo sets $w_1 = \cos(\text{turn})$, $w_2 = \sin(\text{turn})$, so the same line reads
   "0.71·x1 + 0.71·x2 − 4.95 = 0", and 4.95 is not on the shift grid (step 0.5; the nearest,
   5, still separates). A reader who tries to rebuild the figure's line will see different
   numbers. Fix, one sentence in line 148: "Multiplying $w_1$, $w_2$ and $b$ by the same
   number gives the same line, so the demo keeps $w_1^2 + w_2^2 = 1$: the figure's line
   shows up as about $0.71x_1 + 0.71x_2 - 5 = 0$."
7. **Line 387: $z$ in $\max(0, z)$ is not explained and clashes with the third unknown $z$**
   used throughout the post. Fix: "such as $\max(0, s)$, where $s$ is the neuron's weighted
   sum, which turns every negative $s$ into 0" (or name it in words).
8. **Line 125: "features" gets no reminder or link.** `terms.md` lists feature (ml/week-01/01).
   The brief asks for a one-line reminder and a link for such terms. Fix: "two features
   (columns of the data, [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/))".

## Order of terms and links

9. **Figure `kinds` (line 111) shows "R^n" before line 116 defines $\mathbb{R}^n$.** Fix:
   move the definition sentence ("$\mathbb{R}^n$, said "R n", is ...") above the figure, or
   follows from fix 3.
10. **Line 385: link text "post 04".** Line 105 links the same post by its title; "post 04"
    names the post by number, which reads as talk about the series. Fix: use the title,
    or "[solving such systems](...)".
11. **Line 7: "every neuron of a network starts by computing a linear equation".** A neuron
    computes a weighted sum (a linear expression); the equation is what the output
    satisfies. Fix: "starts by computing a weighted sum, which makes a linear equation".

All seven link targets exist or are in the writer's brief list: ml week-03/09,
ml week-01/05, ml week-02/05, MFML 04 (twice), MFML 05.

## Maths approach

12. **Line 132: a calculation is narrated in prose.** "For the square at (6, 4) the value
    is 6 + 4 − 7 = 3 ... for the triangle at (1, 1) it is 1 + 1 − 7 = −5". The `split`
    figure does not show these values. Fix: write "3" beside the square at (6, 4) and "−5"
    beside the triangle at (1, 1) in `split` (square rect at 176,70; triangle apex at 50,135)
    and drop the sentence, or keep it as a two-line `aligned` block.

Otherwise the approach is followed: a question before the `line` figure, a sorting question
for the definition with a non-example per condition, the plane-as-line and
through-the-origin misconceptions each exposed, a fill-in for neuron 2 with hidden answer,
a symbols table, and a Test yourself that mixes a number, a which-class, a find-the-error,
a build-an-example and a question from the ML subject. No colour links are used, so none
can break.

## Rules and style

13. **Length: 2,769 words of prose,** above the brief's 1,500 to 2,500. The demo code is
    not counted. Fix: trim where a figure already carries the point (for example line 81's
    first sentence and line 98 repeat what `room` and `edge` show).
14. **Figure-check "?" lines:** labels over 16 characters in `powers` (1), `line` (3),
    `kinds` (3) and `match` (3); 7 full-contrast labels in `powers` and 10 in `match`.
    None is a "!" line. Fix if wanted: make the step titles in `match` ("2  subtract ŷ1
    from both sides", "3  match with ax + by + c = 0") `fig-note`, and shorten the `kinds`
    titles to "2: a line", "3: a plane", "4+: a hyperplane".

No mention of the lecture, instructor, class or slides; no names; no exam or course
administration; no em or en dashes; no "not just X, it's Y"; no rhetorical questions outside
Test yourself (the checker's two hits are Test yourself questions 4 and 5). Figures use
tokens only. The demo writes hex colours and `px monospace` fonts, which the visuals skill
allows for canvas demos ("canvas demos choose colours for the dark canvas"; the class
colours `#7895d8` and `#f2a65a` are the ones it names), and matches the other demos.

## Unlisted correction (for the record)

15. **Line 81: "The floor and the walls together do not make the space; they are flat
    surfaces inside it."** The transcript (00:32:07) says these planes "together create a
    three-dimensional real space". The post's version is the correct one; it is not in the
    map's Corrections list, so add it there.

## Demo

- Maths checked by script. Boundary $w_1x_1 + w_2x_2 + b = 0$ with
  $(w_1, w_2) = (\cos t, \sin t)$ and $b = -\text{shift}$; the point of the line nearest
  the origin, $p_0 = \text{shift}\cdot w$, and the direction $(-w_2, w_1)$ are right, and the
  shading falls on the $+w$ side, the value-above-0 side, as its label says.
- Start (turn 90, shift 3, the flat line $x_2 = 3$): 3 of 12 wrong. Settings with none
  wrong exist: turn 0 to 60 degrees, for example turn 45 with shift 4.5 to 6. Turn 75 and up
  always leaves at least one wrong, so the task is solvable and not trivial.
- Edge cases: at turn 0, 90 and 180 one weight is 0 (the readout rounds $\sin 180°$ to 0);
  a value of exactly 0 counts as wrong, which agrees with Test yourself answer 2 (a tie needs
  a rule). The bars count with the other slider held, as line 148 says.
- Touch: each track takes taps in a band 52 units tall (over 44 px at 320 wide); a touch
  elsewhere scrolls. The sliders are drawn on the canvas, not native range inputs, but a tap
  on a track moves the knob, which is what the visuals rule asks of a range input.
- Without script: line 148 and the `split` figure (a working boundary with the sign on each
  side) carry the idea, so the page reads correctly. The rendered HTML (dev server) has the
  demo as a `figure.demo` holding the code, as for every demo on the site. Note that
  `split` already shows one answer to the demo's task; the demo's unit weights (finding 6)
  keep it from being a copy, but the reader is not asked to predict first.
