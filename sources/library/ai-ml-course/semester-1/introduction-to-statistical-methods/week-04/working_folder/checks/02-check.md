# Check: 02-bayes-theorem-worked-examples.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples.md`
Checked against: topic map section `## 02-bayes-theorem-worked-examples.md`, transcript 00:31:19 to 00:59:09, slides 06 to 11, writer brief.

What was redone: every number in the prose, tables, answers and figures. All correct:
23/45, 6/23, 5/23, 12/23, the six path values (6, 14, 5, 5, 12, 3 over 45), 0.072, 0.095,
0.167, 0.431, 0.569, 0.833, 0.994, 0.495, 0.025, 0.52, 5/104, 99/104, 1 in 21, 11.875
("about twelve times"), 7/11 from 28 of 44, 0.6875, 495/594 = 5/6, and the gas station
(numbers match week 3 slides: 0.455, 0.264). Figure counts checked from the code: appoint
has 12/28, 10/10, 24/6 squares; children has 36 x 25 = 900 flu with 2 rows (72) filled and
4 x 25 = 100 measles with 95 filled; emails has 500 + 500 with 495 and 25 filled; pattern
origins line up with the rects. Bar widths in managers, rash, spam and shift match the
fractions of 284. All links point at files that exist or at week 3 file names in the
writer brief (week 3 posts not written yet, as expected). No dashes, four front matter
fields, no mention of the lecture or people, no character drawing, tokens only.

## Must fix

1. **Line 58: "used here as that post uses it on the three kinds of fuel at a gas station".**
   "That post" has no antecedent: the last post named before it is
   [Conditional probability on a table of counts] at line 23, so the reader is sent to the
   wrong place. The law of total probability was linked once, at line 19, forty lines up.
   Fix: "the [law of total probability](.../week-03/06-the-law-of-total-probability/), used here
   as that post uses it on ...".

2. **Line 47: "a bonus 'when any of them is appointed' would change $A$".** The event $A$
   (the bonus is introduced) stays the same; what such a sentence changes is the numbers
   $P(A \mid E_i)$ (all would become 1). Source: transcript 00:44:14 to 00:44:50, where the
   answer is only that one person can be manager. Fix: "would change the numbers
   $P(A \mid E_i)$ and leave $E_1$, $E_2$, $E_3$ as mutually exclusive as before."

## Suggestions

3. **Line 205 to 213, the summary (the writer's first departure).** The map asked for the
   events, the prior numbers, the conditional numbers, the answer and what surprised.
   Events, before, after and the surprise (line 220) are all there, and the shift figure is
   a good addition. What is lost is the evidence numbers $P(A \mid E_i)$ side by side, and
   line 222's point ("how strongly the evidence points") leans on them. Fix: one sentence
   under the table: "The evidence numbers were $\frac{3}{10}, \frac12, \frac45$; 0.08 and
   0.95; 0.99 and 0.05."

4. **Figure `shift` (line 552 on).** No label on the figure says which bar is before and which
   after, or which pair is which problem; only the caption does. The pairs can be told apart
   by their words (X, flu, spam), but "before" and "after" cannot. Fix: a small `fig-note`
   "before" / "after" above or beside each pair, or "before" above the first pair only.

5. **Line 170: "the share of the true cases that the filter catches".** "True cases" can be
   read as "true positives". Fix: "the share of spam emails that the filter catches".

6. **Line 203: "the same pair of conditional probabilities ... that A noisy binary channel
   shows".** The channel's pair is about bits sent and received, so it is the same kind of
   pair, not the same pair. Fix: "the same kind of pair, one conditional probability and its
   reverse, that ... shows".

7. **Line 19 and line 9: two week 2 and week 3 terms with no link.** "the multiplication rule"
   (line 19, again at line 58) has no link to `week-03/02-the-multiplication-rule`, and
   "mutually exclusive" (line 9) has no reminder or link to
   `week-02/04-experiments-sample-spaces-and-events`. Line 47 explains mutual exclusivity in
   context, so this is minor. Fix: link the first use of each.

8. **Line 159: "a false positive is a case flagged that is really fine".** Line 151 already
   defined the false positive rate in plainer words, and "a case ... really fine" is vague.
   Fix: "and a false positive is a genuine email flagged as spam" (keep the link).

9. **Overlap with post 03, line 41 there.** Post 03 repeats the flu point almost word for word
   ("nine times as common", "about twelve times as likely", 0.431), and its table figure
   uses the same 1,000 children. Post 02 lines 140 and 222 make the same point. Short, so
   not serious; post 03 could refer back to post 02's rash example in one clause instead.

## The writer's two departures

- **Summary table and figure:** nothing of substance lost apart from the evidence numbers
  (finding 3). The three-column table fits 320, and the shift figure shows the moves better
  than a fourth column would.
- **Self-test Q1 (X given no bonus, 7/11) in place of $P(E_2 \mid A) = 5/23$:** nothing lost.
  $\frac{5}{23}$ is worked in full at line 88, so asking for it again would only repeat the
  text. Q1 tests the same skill with one extra step (complements), and its answer is right
  both by formula and by the 90 imagined appointments (28 of 44). The map's other two
  self-test items are kept as Q2(a) and Q3.

## Sections

- A. Facts: clean apart from findings 2 and 6. All corrections the map lists are carried
  (23/45, 0.08, 0.5, $P(B^c)$ in the last term, "addition theorem" named as total
  probability, part (ii) read the right way round).
- B. Missing: all four kept questions are answered (00:41:24 at line 76, 00:43:42 at line 86,
  00:44:14 at line 47, 00:55:54 at line 170), all smaller items carried. Only finding 3.
- C. Order of terms: finding 7 only.
- D. The reader: findings 1, 5, 8.
- E. Site rules: clean.
- F. Overlap: finding 9.

## Unsure

- Prose runs to about 2,900 words counting captions, tables and answers, against the brief's
  2,000 to 2,500. Without captions and answers it is close to the top of the range; not
  reported as a finding.
- Line 47: "they cover ... the whole sample space, since $\frac49 + \frac29 + \frac13 = 1$". A
  sum of 1 shows the union has probability 1, which for this reader is the same thing; left
  alone.
- I did not open the page in a browser; figures were checked from their code only.

## Fixes applied

1. Applied. Line 58 now links the [law of total probability] (week 3 post 06) at the point where "that post" refers to it, so the antecedent is the link itself.
2. Applied after checking transcript 00:44:14 to 00:44:50: the sentence now says a bonus "when any of them is appointed" would change the numbers $P(A \mid E_i)$ and leave $E_1$, $E_2$, $E_3$ as mutually exclusive as before.
3. Applied, with one change of wording: added under the summary table "The conditional numbers $P(A \mid E_i)$ behind each answer were 3/10, 1/2 and 4/5 for X, Y and Z; 0.08 for flu and 0.95 for measles; 0.05 for not spam and 0.99 for spam." I did not call them "evidence numbers", because post 03 and the map's Shared terms use "evidence" for what was observed and $P(E)$, not for $P(A \mid E_i)$; "conditional numbers" is the map's own phrase for heading 5.
4. Applied. Figure `shift` now has a muted "before" or "after" label at the left of every bar; the bars start at x = 56 and their widths were recomputed from the fractions (236 units for 1). To stay within the label limit, the "spam" label on the bottom email bar was dropped (the bar above names spam). figure-check: 14 word labels, no "!".
5. Applied: "the share of spam emails that the filter catches".
6. Applied: "the same kind of pair, one conditional probability and its reverse, that A noisy binary channel shows".
7. Applied. Line 9 links "mutually exclusive" to week 2 post 04 with the reminder "so no two of them can happen together"; line 19 links "multiplication rule" to week 3 post 02.
8. Applied: "a false positive is a genuine email flagged as spam", link kept.
9. Not applied here: the overlap is in post 03, and this fix touches post 02 only. Post 03's writer or fixer can shorten its flu paragraph to a back reference.

Checks after the fixes: figure-check has no "!" lines (the "?" lines are the ones already there before); plain-writing check hits are only the problem questions and Test yourself questions; browser check (Firefox, own tab, closed afterwards) at 375 by 812 and 320 by 700, light and dark: figure-geometry found no problems, no sideways scroll, no formula overflow; every figure looked at at 375 in light, `shift` and `children` also in dark. `npm test`: only "every link leads somewhere" fails, on links to week 3 and week 5 posts not written yet.
