# Check of the chat revision: 06-the-law-of-total-probability.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability.md`, read against `git diff` (HEAD is the version before the revision).
Sources: `chat.md` exchange 11 (lines 282 to 313) and the shared data model (lines 25 to 38); `briefs/chat-fold.md` (assignment 06); `briefs/checker.md` A to F; `checks/06-check.md`; week 4 `01-bayes-theorem-and-its-proof.md`.
Browser: localhost:4322, own tab, 375 by 812 light and 320 by 700 dark.

Every number of the new material is right, the new figure matches its prose, and no earlier correction was undone. The faults are one unclear paragraph, one loose sentence, an unsupported warning, and length: the post is about 530 words over its target, and part of the growth repeats what the post already says.

## Must fix

1. **The students paragraph opens with an unclear sentence and claims counts the reader cannot see (D, line 47).** "Groups of people pass or fail the same test" reads as an exam; it means the partition check applies to groups of people. "The eight counts add to 100" names counts that are never shown: the post gives only 47, 41, 38, 10 and 20. The reader cannot check the claim.
   Fix: open with "The same check works on groups of people." and either list the eight region counts (20, 18, 14, 12, 10, 9, 7, 10, which do add to 100) or end with "each student lies in exactly one region, so the regions are a partition" and drop "so the eight counts add to 100".

2. **"Each column of the table is one piece of the partition" is not true of the third column (A, line 145).** The "all" column is the whole of $S$, not a piece.
   Fix: "The $A_1$ and $A_2$ columns are the two pieces of the partition."

3. **The warning that the two errors can cancel has no example (A/D, line 143).** The claim is correct, but a reader has nothing to picture. It is worth keeping, because it stops the reader from treating a matching sum as proof of a partition, and Test yourself 4 is a near-cancel (+0.10, -0.12). An example on the figure's own die and $B$: $A_1 = \{1, 2, 3\}$, $A_2 = \{3, 5, 6\}$, $B = \{3, 4\}$. Then $P(B \cap A_1) = \frac16$ and $P(B \cap A_2) = \frac16$, so the sum is $\frac26 = P(B)$, though the 3 is counted twice and the 4 is missed.
   Fix: add one sentence with that example after "the errors can cancel". The weaker condition section shows a second way a sum can be exact without a partition (a gap that $B$ avoids); a clause pointing there would complete the point.

4. **Length: about 2,960 words of prose and captions against about 2,500 (brief, "How to revise"; HEAD counts 2,430 on the same script).** Part of the growth restates the same two facts. "Exclusive: nothing counted twice; exhaustive: nothing missed" now appears in reason 2 (line 106), reason 4 (line 108), line 134, line 141, line 169, and bullets 228 and 229. "Nothing is assumed about $B$" appears in reason 1 (line 105), line 165, line 169 and bullet 229. Cuts that lose no content, roughly 230 to 260 words:
   - Line 169, the whole paragraph (about 35 words). Line 165 already says the conditions are on the $A_i$ only, and reasons 2 and 4 say what each buys.
   - Reason 4 (line 108): keep "This is the one use of mutually exclusive: it lets the pieces be added with no correction term" and the addition rule sentence; drop "for more events, **inclusion-exclusion** has a correction for every overlap. Pieces that share nothing make every correction 0." (about 20 words). This also removes a bolded term that no week 2 or week 3 post defines yet.
   - Line 134, "In the figure $B = \{3, 4\}$ in every row, and only the two events change." (about 15). The figure's top label and its caption both say it.
   - Line 141, "In the middle row the events cover the die but overlap." and "In the bottom row the events share nothing but leave a gap." (about 20). The figure's labels "overlap: 3" and "gap: 3" say it; start each half at "The 3 lies in ...".
   - The fail caption's "Middle: the face 3 is in both events. Bottom: the face 3 is in neither." (about 15), for the same reason.
   - Line 161 (about 20). The derivation above it already shows $\frac{20}{100} + \frac{27}{100}$.
   - Bullet 229, "The conditions are all on the $A_i$: mutually exclusive and exhaustive." (about 12). Bullets 224 and 225 say it.
   - In "A weaker condition", the $B = \{1, 5\}$ case (line 180, about 20 words, and the cover figure's bottom row with its caption sentence). It is the same error as the fail figure's bottom row; point back to that row instead.
   Reaching 2,500 would also need cuts to older material, which is the owner's call.

## Suggestions

1. **No whole figure can go without losing content.** The fail figure's bottom row and the cover figure's bottom row show the same thing (a face of $B$ in no event, sum too small); the cover figure's top row (a gap that $B$ avoids, sum exact) is the only part of it the fail figure does not carry. If a figure must shrink, drop the cover figure's bottom row (Must fix 4, last item). The partition figure and the fail figure are close too (both show a partition, a gap and an overlap on one die), but the fail figure adds $B$ and the sums, so keep both.

2. **Do the new section and the two older ones say one thing three times? Partly.** "What goes wrong without each condition" is new content: the overlap error and its size, the two inequalities, the cancel warning and the student check. "What is assumed about B" is about $B$ and independence, a different point, except its last paragraph (line 169), which repeats the conditions. "A weaker condition" refines the gap row (a gap that misses $B$ does no harm), but its $\{1, 5\}$ case repeats the gap row. With the two cuts in Must fix 4 there is no repetition left. The order would also read better with "What is assumed about B" moved before "What goes wrong", so the gap row leads straight into "A weaker condition".

3. **The two inequalities at line 143 are stated without a reason (D).** One clause each would carry it: "because every outcome of $B$ is counted at least once" and "at most once".

4. **"before reading its last line" (line 134) can be read as the paragraph's last line.** Fix: "before reading the sum under it".

5. **The table's headers are only letters (D, lines 147 to 150).** They read correctly with the sentence above, and the table fits at 320 (280 px wide, no scroll, light and dark). If the owner wants them self-explaining, "$A_1$ football" and "$A_2$ not football" would still fit. The header row shows "ALL" (the site's table style) and the row label "all"; that is the site's style, not a fault.

6. **Letters change between the worked example and Test yourself 4.** In line 145 $B$ is cricket and $A_1$ football; in question 4 $A_1$ is cricket and $B$ tennis. Each defines its letters, so it is correct; keeping cricket as $B$ in both would spare the reader a switch, but question 4 needs tennis as $B$ to show both faults, so this can stay.

7. **Question 4 gives away part of its answer.** It states 10 play all three and 12 play only tennis, then asks which are counted twice and which are missed. The data are consistent (12 = 38 - 19 - 17 + 10), so it is well posed. To make the reader find the 12, drop "and 12 play only tennis"; the reader then gets it from $0.38 - (0.19 + 0.17 - 0.10)$. Owner's call.

8. **"inclusion-exclusion" (line 108)** is bolded as a new term with a one-clause gloss. No earlier post defines it; post 04 is being revised to cover it. If 04 ends up defining it, link there instead of bolding it here (or cut it, Must fix 4).

## Sections in one line each

- **A, Facts.** All new numbers recomputed and right (see below). The only inaccuracy is Must fix 2. Reasons 2 and 4 name the right condition: exhaustive in step 2 (no part of $B$ missed), mutually exclusive in step 4 (no correction term), and this agrees with "A weaker condition" and week 4 line 113.
- **B, Missing.** Exchange 11 is fully carried: the two definitions in words (lines 31, 37), the partition examples (line 47), each condition's one use in the proof (reasons 2, 4), "simplest inclusion-exclusion, no minus signs" (reason 4), too large and too small (new section), and the check on football and not football (lines 145 to 161). The chat's "three machines" and "denominator of Bayes" were already in the post.
- **C, Order of terms.** "addition rule" is linked to its post; "inclusion-exclusion" see Suggestion 8. Otherwise clean.
- **D, The reader.** Must fix 1 and 3, Suggestions 3 and 4.
- **E, Site rules.** Clean. The fail figure uses tokens only (`--surface`, `--line`, `--accent`, `--bg`, `--fg`), classes prefixed `fail-`, no hex colour or font-size, a viewBox and no fixed width. No em or en dashes (0 found). No mention of the chat, the lecture, the slides or any person; "class" appears only as SVG attributes. Front matter unchanged.
- **F, Overlap.** No overlap at length with the other week 3 posts as they stand; the 100 students also appear in posts 02 and 04 by the brief's design.

## Recomputed

- Regions: 20 + 18 + 14 + 12 + 10 + 9 + 7 + 10 = 100. Cricket 18 + 10 + 9 + 10 = 47; football 14 + 10 + 7 + 10 = 41; tennis 12 + 9 + 7 + 10 = 38; all three 10; none 20.
- Football and cricket 10 + 10 = 20; cricket and not football 18 + 9 = 27; not football 100 - 41 = 59. $\frac{20}{41} \times \frac{41}{100} + \frac{27}{59} \times \frac{59}{100} = \frac{20}{100} + \frac{27}{100} = \frac{47}{100}$. Table rows and columns add up.
- Question 4: cricket and tennis 9 + 10 = 19; football and tennis 7 + 10 = 17; sum 0.36 against $P(B) = 0.38$. Counted twice: all three, 10. Missed: tennis in neither cricket nor football, only tennis, 12. $0.38 + 0.10 - 0.12 = 0.36$. Both conditions fail: cricket and football share 20 students, and 12 + 20 students are in neither. Consistent and well posed.
- Fail figure, read from its code (cells at x 12, 46, 80, 114, 148, 182, width 26; faces 3 and 4 filled):
  - Top: loop x 9 to 109 holds 1, 2, 3; loop 111 to 211 holds 4, 5, 6. $P(B \cap A_1) = P(\{3\}) = \frac16$, $P(B \cap A_2) = P(\{4\}) = \frac16$, sum $\frac26 = P(B)$. Matches "1/6 + 1/6 = 2/6 = P(B)".
  - Middle: loop 9 to 109 holds 1, 2, 3; loop 77 to 211 (drawn 4 units taller) holds 3, 4, 5, 6. $\frac16 + \frac26 = \frac36$, too large by $P(\{3\}) = \frac16 = P(B \cap A_1 \cap A_2)$. Matches the figure and line 141.
  - Bottom: loop 9 to 75 holds 1, 2; loop 111 to 211 holds 4, 5, 6; face 3 outside both. $0 + \frac16 = \frac16$, too small. Matches.
  - Labels: A1 and A2 sit under their loops; "partition", "overlap: 3", "gap: 3" end at x 292 and start at 233, 226, 252, clear of the loops (right edge 211). The aria-label states the same events and sums.
- Browser: no sideways scroll at 375 or 320; no display formula, table or figure wider than its box. The fail figure reads in light and dark; the filled faces use `--accent` with `--bg` numbers, legible in both.
- Week 4 (`week-04/01-bayes-theorem-and-its-proof.md`, unmodified in git): this post's statement of the law (lines 51 to 66), its first proof line $B = B \cap S$ (line 90), its letters ($A_i$, $B$) and "A weaker condition" (lines 171 to 180) are unchanged by the revision. Week 4 line 85 (the law needs exhaustive), line 97 (union all of $S$), line 113 ("started from $B = B \cap S$") and line 177 still agree.
- Earlier corrections (06-check.md): all six must-fixes and the applied suggestions are intact (good mail at line 7, exhaustive in the conditions at lines 169 and 229, mix caption, $B = B \cap S$ and $Z \cap (X \cup Y)$, "leaf", "simplest partition into two pieces", $P(A_1) > 0$, "only", link to 07, line 165 wording, gloss before the formula, shard partition, cover caption, "frequency table"). The two sentences the revision cut (line 13's "The figure draws 200 customers in that mix" and line 215's all-regular 0.3 and all-plus 0.6) lose nothing: the figure and the mixes figure's labels carry both.

## Unsure

- Word counts come from a script that strips front matter, display maths, inline maths (one word each), link targets and figure code, and keeps captions: HEAD 2,430, now 2,959. The caller's figures (2,365 and 2,900) likely leave captions out; the gap is the same.
- The browser check used the in-app browser, as the task asked; the project's CLAUDE.md names Firefox for browser work.
- The cut list in Must fix 4 gets the post to about 2,700, not 2,500; whether to cut older material is left to the owner.

## Fixes applied

Word count after the fixes: 2,833 (same script as above: HEAD 2,430, before the fixes 2,959).

### Must fix

1. Applied. The paragraph opens "The same check works on groups of people." and ends "each student lies in exactly one region"; "so the eight counts add to 100" is gone.
2. Applied: "The $A_1$ and $A_2$ columns of the table are the two pieces of the partition."
3. Applied, after recomputing: $A_1 = \{1, 2, 3\}$, $A_2 = \{3, 5, 6\}$, $B = \{3, 4\}$ give $B \cap A_1 = B \cap A_2 = \{3\}$, so the sum is $\frac16 + \frac16 = \frac26 = P(B)$, with the 3 counted twice and the 4 missed. Added after "the errors can cancel", with a closing clause that a gap $B$ avoids also leaves the sum exact, pointing to the next section.
4. All named cuts applied: the line 169 paragraph; inclusion-exclusion in reason 4 (the "no correction term" sentence and the addition rule stay); the line 134 sentence; "In the middle row the events cover the die but overlap" and "In the bottom row ... gap" (each half now starts "In the middle row the 3 lies in both", "In the bottom row the 3 lies in neither"); the fail caption's Middle and Bottom sentences; line 161; the second sentence of bullet 229; the $B = \{1, 5\}$ case and the cover figure's bottom row, replaced by a pointer to the gap row of the fail figure (the cover figure's viewBox and aria-label updated). Further trims that lose no point: "Nothing is assumed about $B$" in reason 1 (its own section says it); "Of the 41 who play football, 20 play cricket; of the other 59, 27 do" (the table shows it); shorter wording in the mix prompt, the link to week 2's properties, the proof's opening line, the apart paragraph's last sentence, the tree definition and bullet 228. The count stays about 130 over 2,700 because Must fix 3 and Suggestions 3 and 7 add about 70 words; going lower needs cuts to older material, which is the owner's call.

### Suggestions

1. Applied (Must fix 4, last item).
2. Applied: "What is assumed about B" now comes before "What goes wrong without each condition", so "whatever $B$ is" leads into it and the gap row leads into "A weaker condition".
3. Applied: overlapping events count every outcome of $B$ at least once, so the sum is at least $P(B)$; events with a gap count each at most once, so at most $P(B)$.
4. Applied: "before reading the sum under it".
5. Declined: the sentence above the table names both columns, and longer headers add words for no gain.
6. No change, as the report recommends.
7. Applied: "and 12 play only tennis" dropped from question 4; the answer now finds it, $38 - (19 + 17 - 10) = 12$.
8. Resolved by the cut in Must fix 4.

### Checks

figure-check: no "!" lines (the "?" lines are old label lengths). plain-writing check: four quiz questions and one "as the next section shows" cross-reference, kept. Browser (in-app browser, own tab) at 375 by 812 and 320 by 700, light and dark: figure-geometry "No problems found" in all four, page width 320 at 320, no formula, table or figure wider than its box. `npm test`: 27 of 27 pass. The statement of the law, $B = B \cap S$, the letters and the weaker condition stay as week 4 reads them.
