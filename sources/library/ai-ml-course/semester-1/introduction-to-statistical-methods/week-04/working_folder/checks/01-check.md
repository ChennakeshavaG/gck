# Check: 01-bayes-theorem-and-its-proof.md

Checked against `briefs/checker.md`, `briefs/writer.md`, the topic map section
`## 01-bayes-theorem-and-its-proof.md` and its Shared terms, `transcript.md` 00:00:20 to
00:13:26 and 00:18:38 to 00:31:19, and week 3's map (week 3 posts are not written yet, so
week 3 content was judged from its map). Page seen in the browser at 375 and 320 wide,
light and dark; `figure-geometry.js` reports no problems at either width or in dark.

## Summary

The post is accurate and covers its range well. Every number of the sign-in example
recomputes, every figure agrees with the prose, and every kept question and correction in
the map is carried. Two things must change: both tables need a sideways swipe at 320 wide,
and the map's reminder for union and intersection is missing.

## Must fix

1. **E. Both tables need a sideways swipe at 320 wide.** Lines 75 to 81 (Part / What it
   is / Count) and lines 94 to 98 (Total probability / Bayes' theorem). At 320 the table
   box is 280 wide and its content 320 and 318 wide; the last column is cut off ("9/2",
   "BAYES' THEOREM" clipped) until swiped. At 375 both fit. The writer brief says a table
   fits 320 with no sideways swipe. Fix: in the first table drop or shorten the middle
   column (for example "share of A in E3" to "A in E3", or fold the meaning into the
   prose) and rename "Count" (see suggestion 8); in the second, shorten the headers to
   "Total prob." and "Bayes".
2. **C. Union and intersection are used with no reminder.** The Shared terms table says
   "mutually exclusive events, union, intersection, Venn diagram (ism): reminded in 01".
   Mutually exclusive gets its reminder and link (line 32). $\cup$ first appears on line 36
   (helped by "their union") and $\cap$ on line 47 with no word at all, and both carry the
   whole proof. Fix: one clause at line 32 or 36, for example "$\cup$ (union) is the
   outcomes in either event, $\cap$ (intersection) those in both", with the same link to
   `week-02/04-experiments-sample-spaces-and-events`.

## Suggestions

1. **The tree read backwards on the sign-ins: it serves the map; add one sentence back to
   week 3.** The map asked for "the tree diagram of week 3 drawn once more, then read
   backwards". The sign-in tree does the map's teaching job (the posterior is one $A$
   leaf's share of the $A$ leaves) better than the channel would: week 3's
   `07-the-binary-channel` already draws the channel tree (leaves 0.38, 0.02, 0.06, 0.54)
   and marks the "received 1" column for part (b), so redrawing it would repeat week 3;
   four branches show the general $n$, the zero console leaf shows an event outside the
   union adding nothing; and the leaves times 100 (5, 45, 6, 24, 9, 1, 0, 10) are the
   squares of the first figure, so tree and grid read as one data set. What is lost is the
   bridge: the channel opens the post (line 11) and is never pictured again. Fix: after
   line 158, one sentence such as "Week 3's channel tree, read the same way, gives the 0.38
   leaf's share of the two received-1 leaves, 0.38 of 0.44."
2. **Tree caption and statement disagree on $n$.** The statement section (line 32) sets up
   three events $E_1$ to $E_3$ with console in none; the proof figure has three pieces; the
   tree caption (line 155) says "The four A leaves are the numerators of Bayes' theorem, one
   for each way in". Line 109 does make console $E_4$, but the tree labels it only
   "console". Fix: label the branch "E4 console" in the tree (and write its leaf as "0",
   not "0.00", to match the sum line under it).
3. **Test question 3 repeats week 3's self-test.** Line 186 asks for $P(\text{0 sent} \mid
   \text{0 received}) = 0.54/0.56 \approx 0.964$; week 3's map lists exactly that question
   and answer for `07-the-binary-channel`'s Test yourself. Fix: change the share of 1s sent
   (for example 70 percent: $0.27/(0.27 + 0.035) \approx 0.885$) or ask a new pair.
4. **The access-control paragraph (line 171) can read as if the alert rate alone gives the
   answer.** "Bayes' theorem is how to get from the first number to the second" omits that
   it also needs how rare compromise is and how often healthy accounts trip the alert,
   which is the very point of the mistake. Fix: "... from the first number, with how rare
   compromise is and how often healthy accounts trip the alert, to the second."
5. **Proof figure, step 1 (line 255) cannot show what step 1 says.** The panel holds only
   the 20 flagged squares in one box, so neither the bands nor the console margin appear,
   and "A lies inside E1, E2, E3" (that is, $A \cap \bigcup E_i = A$) is not seen. The map
   asked for "the set picture beside each line". Fix: in step 1 show the three band groups
   labelled under the squares with an empty "console: 0" group beside them, or say in the
   caption that the gaps between groups are the bands. Step 3's panel is also identical to
   step 2 without the boxes; the text carries it, which is acceptable.
6. **"band size" in the proof figure (line 269) means the band's share.** 0.5 is the share
   of all sign-ins, not the size (50); the caption already says "share". Fix: "rate x band
   share".
7. **Line 109: "When its probability is above 0, the events ... are mutually exclusive and
   exhaustive".** They are mutually exclusive and exhaustive whatever its probability; the
   "above 0" is needed only for the theorem's $P(E_i) > 0$. Fix: "They are then mutually
   exclusive and exhaustive, a partition in week 3's word; when $P(E_{n+1}) > 0$, as the
   theorem asks of every event, it can join the list."
8. **First table: the column "Count" holds fractions, and "share of A in E3" is easy to
   misread.** Line 75. Fix with must-fix 1: head the column "Share" and keep one short
   wording for all rows, for example "of the 20 flagged" / "of the 10 API" / "of all 100".
9. **Line 162: "$P(A \mid E_i)$ and $P(E_i \mid A)$ ... On the sign-ins the first is 0.9".**
   The numbers belong to $i = 3$. Fix: "On the sign-ins $P(A \mid E_3) = 0.9$ and
   $P(E_3 \mid A) = 0.45$."
10. **C. "Reduced sample space" is not named.** Shared terms put "conditional probability,
    reduced sample space (week 3 post 01): reminded in 01". The idea is there ("the whole
    is the event after the bar", lines 166 and 169) but not the week 3 term. Fix: in line
    169, "... the whole is the event after the bar, the reduced sample space of week 3".

## By section

- **A. Facts.** Clean. Recomputed: channel $0.38/0.44 = 0.8636$; sign-ins
  $P(E_j) = 0.5, 0.3, 0.1$ (console 0.1), rates $5/50, 6/30, 9/10, 0$, products 0.05, 0.06,
  0.09, sum 0.20, $P(E_3 \mid A) = 0.45$; tree branches from each node add to 1, eight
  leaves add to 1.00; answers 1 (0.25, 0.30, 0.45, 0, total 1), 3 (0.9643), 4a ($\frac12$
  both ways), 4b (formula 1, true $\frac12$). Figure code counted square by square: grid
  50/30/10/10 with 5/6/9/0 filled; proof rows 5, 6, 9 with cut boxes centred at 48, 126,
  228; reversed figure 9 hits, outline enclosing exactly the 20 flagged squares. Every
  correction in the map is carried (stray brackets, sum over $j$, the two forms of the sum,
  intersection distributing over union).
- **B. Missing.** Nothing of substance. All six kept questions answered (08:54 at line 73;
  12:00, 12:30, 12:55, 13:14 at line 92; 21:49 by the proof). The class's first answers
  (04:31, 05:17, 06:19) and the $B = B \cap S$ start (07:37) are in.
- **C. Order of terms.** Must-fix 2 and suggestion 10; otherwise every term is explained
  or linked where first used.
- **D. The reader.** Clean apart from suggestions 2, 4 and 9. The running example is well
  chosen for this reader and is carried through every section.
- **E. Site rules.** Must-fix 1. Front matter, tokens, links (all file names match the
  writer brief's lists), no lecture or people mentioned, inline formulas fit at 320.
- **F. Overlap.** Suggestion 3. Post 02's "wrong way round" reading of the managers
  question is mentioned in one clause with a link, which is right.

## Unsure

- Whether other approved posts also swipe a three-column table at 320; the brief's rule is
  clear, so it is listed as must fix.
- Week 3's posts are not written, so the overlap in suggestion 3 and the claim that week
  3 draws the channel tree come from week 3's map, not its posts.
- Prose length: about 2,400 words by a rough count (3,047 words including tables, test
  and answers), inside the brief's range.

## Fixes applied

Each finding was checked against the topic map (section 01 and Shared terms), the transcript
(00:12:00 to 00:13:26) and week 3's map (post 07's tree and Test yourself) before any change.
None was found wrong; none was declined.

Must fix

1. Tables at 320. First table: columns are now "Part / Share of / Share"; the middle column
   names the whole ("the 20 flagged", "the 10 API", "all 100"); the shares are written as
   stacked fractions ($\dfrac{9}{20}$), which are narrower than "10/100"; "the numerator" and
   "the denominator" moved from the cells into the sentence before the table ("with the
   numerator and the denominator in the last two rows"). Second table: headers "Total prob."
   and "Bayes". Measured after the fix: both tables 280 wide with content 280 at 320 (no
   swipe), 335/335 at 375; page width 320 and 375, no display formula overflows.
2. Union and intersection: one sentence added after the mutually exclusive reminder, naming
   $\cup$ (outcomes in either event) and $\cap$ (outcomes in both) from the same week 2 post.

Suggestions

1. One sentence added after the tree is read backwards: week 3's channel tree read the same
   way gives 0.864, the 0.38 leaf's share of the received-1 leaves, $0.38 + 0.06 = 0.44$.
2. Tree: the fourth branch is labelled "E4 console" and its A leaf reads "0". To fit the
   longer label, the first-level branches end at x = 88 and the second level runs from 164 to
   208 (coordinates from a script); aria-label updated.
3. Test question 3 now has 70 percent 1s sent; answer $0.27 / 0.305 \approx 0.885$
   (recomputed), with one line comparing it to week 3's 0.964.
4. Access-control paragraph: "Bayes' theorem is how to get from the first number, with how
   rare compromise is and how often healthy accounts trip the alert, to the second."
5. Proof figure, step 1: the bands are labelled E1, E2, E3 under the three groups, and
   "console: 0" sits at the right of the step's heading; the caption and aria-label say that
   each group lies in one band and none came through the console. Step 3 left as is, as the
   report allows.
6. "rate x band size" changed to "rate x band share" in the figure and its aria-label.
7. Reworded: the events $E_1, \dots, E_{n+1}$ are then mutually exclusive and exhaustive (a
   partition); when $P(E_{n+1}) > 0$, as the theorem asks of each event in the list, the new
   event can join the others in the formula.
8. Done with must-fix 1: the column is headed "Share", and the wording is one short form per
   row.
9. "On the sign-ins $P(A \mid E_3) = 0.9$ and $P(E_3 \mid A) = 0.45$."
10. "... the whole is the event after the bar, the reduced sample space of Conditional
    probability" with a link to week 3 post 01.

Checks after the fix: figure-check no "!" lines; plain-writing check flags only the three
questions in Test yourself; no em or en dashes; figure-geometry finds no problems at 375 and
320, light and dark; `npm test` fails only on "every link leads somewhere", and every broken
link goes to a week 3 or week 5 post not yet written.
