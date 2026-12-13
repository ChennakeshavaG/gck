# Check: 02-the-multiplication-rule.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule.md`
(line numbers are the post's). Sources: transcript 00:11:46 to 00:17:48, slide 06 with its
ink, topic map section `## 02-the-multiplication-rule.md`. Measured in the browser at 320
wide (own tab, closed after).

Summary: 3 must fix, 10 suggestions. Every number is right. The running example (100, 40,
20, 5, 4), the three figures, the cancellation, the n-event rule, the two-coin table, the
two aces and all five answers check out. The problems are one loose sentence about
independence, and widths at 320.

## Numbers recomputed (all correct)

- Running example: $\frac{40}{100} \cdot \frac{20}{40} \cdot \frac{5}{20} = \frac{5}{100}$; with
  $D$, $\cdot \frac{4}{5} = \frac{4}{100}$. Line 40: $P(B) = \frac{25}{100}$ against
  $P(B \mid A) = \frac{20}{40}$, so the events are dependent, as the line says. Only 5
  attempts with a new country lie outside $A$, which nothing else in the post contradicts.
- `chain`: circles A (62,42), B (98,42), C (80,72), r 28. The "40" at (47,46) lies in A only.
  The "20" at (80,38) lies in A and B, outside C (18.4, 18.4 and 34 from the centres). The
  "5" at (80,58) lies in all three (24.1, 24.1, 14); the triple region at x 80 runs from y 44
  to 63.4, so the digit fits. Panel 2 hatches A and fills $A \cap B$. Panel 3 hatches
  $A \cap B$ and fills $A \cap B \cap C$. The labels and the product line match the prose,
  and so does the aria-label.
- `shrink`: widths 270, 108, 54, 13.5, 10.8 are 100, 40, 20, 5, 4 percent of 270. The labels
  match the prose.
- `deck`: 52 cards with data-item (4 rows of 13), then 51 (12 + 39), with 4 and 3 aces. The
  empty slot has no data-item. Everything fits in the 300 width.
- Cancellation (lines 55 to 63): correct. The condition $P(A \cap B) > 0$ (which gives
  $P(A) > 0$) is right, and the n-event condition $P(A_1 \cap \cdots \cap A_{n-1}) > 0$
  (line 91) is right.
- Any order (line 93): correct, since the intersection is the same set in every order
  (see Unsure 1 on the conditions).
- Two coins: $A = \{HH, HT\}$, $B = \{HH, TH\}$, $C = \{HH, TT\}$. Every pair meets only in HH,
  $\frac{1}{4} = \frac{1}{2} \cdot \frac{1}{2}$, so the three are pairwise independent.
  $P(A \cap B \cap C) = \frac{1}{4} \ne \frac{1}{8}$, so they are not mutually independent.
  $P(C \mid A \cap B) = 1$. Verified by enumeration.
- Lines 149 to 160: the derivation that mutual independence drops the condition is correct,
  and so is the "every group of two or more" definition for $n$ events.
- Two aces: $\frac{4}{52} \cdot \frac{3}{51} = \frac{12}{2652} = \frac{1}{221} = 0.004525
  \approx 0.0045$.
- Answers: 1. 0.09. 2. $\frac{1716}{132600} = \frac{11}{850} = 0.01294 \approx 0.0129$.
  4. $\frac{1}{169} = 0.005917 \approx 0.0059$. 3 and 5 are right.
- Line 193: $P(A \mid E)\,P(B \mid A \cap E) = \frac{P(A \cap E)}{P(E)} \cdot
  \frac{P(A \cap B \cap E)}{P(A \cap E)} = P(A \cap B \mid E)$, so "the same cancellation"
  is right.

## Must fix

1. **Line 99 repeats the step the map lists as a correction, in plain words (A. / D.).**
   "For independent events every condition in the rule drops out: ... $P(C \mid A \cap B)$
   is $P(C)$". At this point the only independence the reader has met is the two-event
   product test, which the same paragraph has just restated. Under that meaning the
   sentence is the lecture's loose step at 00:12:46, which the map's "Corrections to carry"
   says needs mutual independence. Lines 110 and 129 to 147 then show it fails, so the post
   contradicts itself two paragraphs later. What to remember (line 201) has it right. Fix:
   "For mutually independent events (defined below) every condition drops out", or move the
   plain-product display after the pairwise/mutual part.

2. **The two-coin table needs a sideways swipe at 320 (E., writer brief "a table fits a phone
   320 wide").** Lines 131 to 136: measured, the table is 301 px wide in a 280 px column (it
   scrolls). The headers carry the words ("$A$: first heads" and so on), and line 129 has
   just defined the three letters. Fix: make the headers "Outcome | $A$ | $B$ | $C$", or put
   the meanings in a one-line key above the table.

3. **Four `$$` formulas overflow sideways at 320 (E., writer brief "must not overflow
   sideways at 320").** Measured scrollWidth against 252 px: the three-event rule, lines 33
   to 38 (260); the two fractions, lines 46 to 51 (255); the n-event rule, lines 80 to 89
   (254); the two aces, lines 171 to 178 (261). Post 01, measured the same way, has none.
   Fixes: split line 36 after $P(B \mid A)$ onto a `\quad \times P(C \mid A \cap B)` line,
   as lines 83 to 87 do; in 46 to 51, put each fraction on its own line under its left side,
   or drop the `\\[6pt]`-spaced pair onto four lines; in 80 to 89, use `\quad` for `\qquad`;
   in 171 to 178, put `= \frac{12}{2652}` and `= \frac{1}{221}` on separate lines.

## Suggestions

4. **The `shrink` figure's last two steps cannot be seen at phone width (D.).** On one scale
   the C bar is 13.5 units and the D bar 10.8. At 320 that is about 11 px against 9 px, so
   the 4-of-5 share that the four-event step is about is invisible, and only the label
   carries it. Fix: draw the 100 sign-ins as a 10 by 10 grid of squares (the writer brief's
   "strip of 100 little squares") with 40, 20, 5 and 4 countable, or redraw each step's
   earlier bar at full width so that every share is visible.

5. **One more figure is worth having, in "When the events are independent" (B., map visual
   rules 1 and 6).** Pairwise against mutual is the only misconception in the post, and the
   only idea shown by a table and prose alone. A 2 by 2 grid of the four outcomes, first coin
   by rows and second by columns, shows $A$ as the top row, $B$ as the left column and $C$ as
   the diagonal HH, TT. Each pair meets in the one cell HH, and all three meet in that same
   cell, so the triple overlap is as big as a pair overlap: $\frac{1}{4}$, not
   $\frac{1}{8}$. "Why the rule holds" needs no figure: `chain` already shows both
   fractions, and the cancellation is algebra, with the counts version in one sentence
   (line 65). "The rule inside a condition" needs none either: it is a forward pointer, and
   week 4's `proof` and `proofend` figures draw it.

6. **Query-planner analogy (D.): it helps, but it stops short of the rule.** Line 108 is
   accurate: planners such as PostgreSQL multiply per-column selectivities by default, and
   411001 is a Pune PIN code. It also suits this reader. But it says only that the product
   is wrong. It does not say what is right, which is this post's rule:
   $P(\text{city})\,P(\text{pin} \mid \text{city})$. "Far larger" holds only when Pune is a
   small share of the rows: the gap is a factor of 1 over Pune's share. Fix: add "The right
   share is $P(\text{Pune})\,P(411001 \mid \text{Pune})$, which is just $P(411001)$, larger
   than the product by a factor of 1 over Pune's share of the rows."

7. **The IID point is made twice, and the acronym is used before it is expanded (C. / F.).**
   Line 7 opens with it, and line 108 makes it again in full. The map asks for one line.
   "IID" appears in line 7's link text and is expanded only at line 108. Fix: keep the
   opening (expand IID there) and cut line 108's first sentence to a clause, or the reverse.

8. **Line 180 says the draws without replacement are dependent but never shows the
   comparison (D.).** Dependence needs $P(A_2 \mid A_1) = \frac{3}{51}$ against
   $P(A_2) = \frac{4}{52}$. The post never says $P(A_2)$ is still $\frac{4}{52}$ without
   replacement ($\frac{4}{52} \cdot \frac{3}{51} + \frac{48}{52} \cdot \frac{4}{51} =
   \frac{1}{13}$). Answer 4's "$P(A_2)$ is also $\frac{4}{52}$" may then read as true only
   with replacement. Fix: one sentence: "Before any card is seen, the second card is an ace
   with chance $\frac{4}{52}$, the same as the first (the law of total probability in post
   06 gives it); knowing the first was an ace lowers it to $\frac{3}{51}$."

9. **Week 4's `05-conditional-independence` writes the conditioned rule in other letters and
   for $n$ events (mismatch).** Line 193 says week 4 uses "this form, with the class of a row
   as $E$". Week 4 (its lines 110 to 115 and 160 to 170) writes the class as $Y$, uses a
   comma for "and", takes the order the other way, $P(X_1, X_2 \mid Y) =
   P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$, and relies on the conditioned rule for $n$ events.
   This post states the conditioned form for two events only. Its content covers all of
   this ("the rule still holds", line 184, and "any order", line 93). Fix at line 193: "for
   any number of events too. [Conditional independence] uses it with the class written $Y$
   in place of $E$." Nothing else week 4 or week 5 says about this post is missing: the
   two-event form $P(B)\,P(A \mid B)$ (line 18), "independence in pairs is not enough" with
   the same three coin events (week 4 line 84), and $P(A \cap E_i)$ by the rule (week 5
   line 20) are all here.

10. **Overlap with post 01's "The product form" (F.), in detail.** Lines 13 to 22 repeat post
    01 lines 124 to 131: the same two-line display, $P(A)\,P(B \mid A) = P(B)\,P(A \mid B)$,
    the same two conditions ($P(A) \ne 0$ and $P(B) \ne 0$), and the same point that both
    orders give one number. That is about 70 words and one display. Post 01 also ends its
    section by pointing here, so the hand-off is clean. The repeat is short, and it is the
    starting point of this post, and "either event can go first" feeds line 93, so keeping
    the display is reasonable. Fix if wanted: keep the display, cut the conditions sentence
    to "as [Conditional probability] showed, each needs its condition above 0", and keep
    "Either event can go first." No other overlap of length: post 05 line 31 defines mutual
    independence for $n$ events in the same words as line 160 (one sentence, consistent).
    Week 2's product test is one line with a link.

11. **Line 95's last clause contradicts itself (D.).** "The two share only the name, since
    each multiplies a chain of factors". Multiplying a chain of factors is more than a shared
    name. Fix: "The two are different rules; both are named for a chain of factors multiplied
    together."

12. **The `chain` figure writes "P(C | A and B)" while the prose and the other panels use
    symbols (D.).** Line 268. The intersection sign fits at that width ("P(C | A∩B) = 5/20"
    is shorter than the current two lines). Fix: use ∩, or say once in the caption that
    "and" stands for ∩.

13. **Line 160 "For $n$ events, mutually independent means ..." and line 99 could link the
    definition forward to post 05**, which uses the same definition (its line 31) for the
    three adults. Optional.

## Sections that are clean

- B. Missing: the whole transcript range is covered: the slip at 00:11:46 is corrected
  silently, the kept question at 00:14:05 is woven in (line 44), the class's two
  denominators are the two fractions, "how to remember it", the fourth circle, and "for
  general events use the full rule". Every "added" item of the map is present, and so is
  every link it lists.
- E. Site rules: four front matter fields at most (three used); tokens only in the three
  figures; no character drawing, no `text` block, no mention of the lecture or people;
  every link uses a listed file name.
- C. Order of terms: clean apart from IID (item 7).
- Prose is about 2,280 words, within the brief's range.

## Unsure

1. Line 93, "any order": every order gives the same product only when each order's
   conditioning events have probability above 0. If $P(A \cap B \cap C) = 0$ but
   $P(A \cap B) > 0$, an order such as $C, B, A$ can need an undefined $P(A \mid C \cap B)$.
   It is probably not worth a sentence for this reader. A clause "whenever every factor is
   defined" would cover it.
2. Line 71, "the Venn diagram gets one more circle": four circles cannot show all 16 regions
   of four events. For the chain only the nested intersection matters, so the line is fine
   as it stands. I left it out of the findings.
3. The 3 to 9 px display overflows in item 3 were measured with scrollWidth in the in-app
   browser. I did not compare a screenshot to see whether a bracket is visibly clipped.

## Fixes applied

Each finding was checked against the transcript (00:11:46 to 00:17:48), the topic map and,
for 9, week 4's `05-conditional-independence`. All held. Measured afterwards at 320 wide.

1. Applied. "For mutually independent events (defined below) every condition in the rule
   drops out".
2. Applied. Headers are now "Outcome | $A$ | $B$ | $C$" (the letters are defined in the
   sentence above). The table is 237 px wide in the 280 px column at 320, no scroll.
3. Applied. Three-event rule split after $P(B \mid A)$ onto a `\qquad \times` line; the two
   fractions on four lines; the n-event rule uses `\quad` throughout; two aces puts
   $P(A_1 \cap A_2)$, $\frac{12}{2652}$ and $\frac{1}{221}$ each on its own line (with only
   the item 3 split it still measured 261, so the first line was split too). All twelve
   `$$` blocks now measure scrollWidth 252 in a 252 px box at 320; page scrollWidth 320.
4. Applied. `shrink` redrawn as four step panels of unit squares, one per sign-in, 20 to a
   row, same square size in every panel: 100 with 40 filled, 40 with 20, 20 with 5, 5 with
   4, each with its conditional probability; coordinates from a script, `data-count` on
   each group. Prose ("one square for each attempt", "For the squares") and caption updated.
5. Applied. New figure `coins` after the table: a 2 by 2 grid, first coin down and second
   across; A the top row (solid outline), B the left column (dashed outline), C the filled
   diagonal, HH in the accent; notes "pairs: only HH, 1/4 = 1/2 × 1/2" and "all three: only
   HH, 1/4, not 1/8". Coordinates from a script.
6. Applied. The planner's product is written as $P(\text{Pune})\,P(411001)$, the true share
   as $P(\text{Pune})\,P(411001 \mid \text{Pune})$, which is $P(411001)$; the planner is low
   by a factor of Pune's share, so "far too low when Pune is a small part of the table".
7. Applied. IID is expanded in the opening paragraph; the later passage is cut to "This is
   the product for a table of IID rows."
8. Applied. One sentence: before any card is seen the second card is an ace with chance
   4/52, by the law of total probability (linked), and knowing the first was an ace lowers
   it to 3/51. The later second link to post 06 in the same paragraph became plain text.
9. Applied. "The proof is the same cancellation, and the same holds for any number of
   events, taken in any order. [Conditional independence] uses it ..., with the class of a
   row as the fixed event, written $Y$ there in place of $E$."
10. Declined. The conditions sentence is short, says which condition each line needs, and
    the derivation later relies on the same conditions; this report itself calls keeping
    it reasonable.
11. Applied. "...a function inside a function; both are named for a chain of factors
    multiplied together."
12. Applied in its second form. The intersection sign is not in the site's figure fonts
    (`figure-check.py` reports "∩ (U+2229) is not in the site's fonts"), so the first form
    of the fix is wrong. The labels keep "A and B", and the `chain` caption now says
    "In the labels, "A and B" is the intersection of A and B." The new `shrink` notes write
    "P(C | A and B)" and "P(D | A, B and C)" to match.
13. Applied. Line 160 links to post 05, which uses the same definition.

Unsure 1 also taken: "Each order gives a different chain of factors and, whenever every
factor is defined, the same product".

Checks: `figure-check.py` no "!" lines; plain-writing check no hits; `figure-geometry.js`
"No problems found" at 375 and 320, light and dark; `npm test` 27 of 27 pass. Prose about
2,260 words including Test yourself.
