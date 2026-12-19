# Check of the chat fold: 08-the-binary-channel.md

Checked 2026-12-13. The revision is `git diff` against the committed post. Read against
`briefs/chat-fold.md` (assignment 07), `chat.md` exchange 12, `briefs/checker.md` (A to F),
`checks/07-check.md`, the topic map section for this post, post 01 (as revised), and week 4's
`01-bayes-theorem-and-its-proof.md`. Browser: in-app tab at 375 wide, light and dark.

## What changed

- New section "Why 0.864 is lower than 0.95" (lines 124 to 135) with a new figure `area`;
  the `hundred` figure and its two sentences in (b) are gone.
- What to remember (b) now names the two wholes, $0.38 + 0.06$ against $0.38 + 0.02$.
- Many small trims elsewhere (lines 7, 13, 20, 41, 58, 82, 95, 122, 143 to 152, 158, answer 6).

## The `area` figure, measured from its code

Each panel is 124 wide (x 14 to 138, and 162 to 286) and 150 tall (y 40 to 190).

| Piece | Width | Height | Width x height / (124 x 150) |
| --- | --- | --- | --- |
| 1 sent, received 1 (accent) | 49.6 = 0.4 x 124 | 142.5 = 0.95 x 150 | 0.38 |
| 1 sent, received 0 | 49.6 | 7.5 = 0.05 x 150 | 0.02 |
| 0 sent, received 0 | 74.4 = 0.6 x 124 | 135 = 0.9 x 150 | 0.54 |
| 0 sent, received 1 | 74.4 | 15 = 0.1 x 150 | 0.06 |

The four areas add to the whole rectangle (18,600 square units), so the rectangle has area 1.

- Left panel: the solid outline (`area-a`, x 14, y 40, 49.6 by 150) is exactly the 1-sent
  column; only the 0.38 piece is accent. Label "0.38 / 0.4 = 0.95", "P(B | A)". Right.
- Right panel: the dashed path `M162 47.5 H211.6 V175 H286 V190 H162 Z` encloses exactly the
  two received-1 pieces (the 0.38 piece, x 162 to 211.6, y 47.5 to 190, and the 0.06 piece,
  x 211.6 to 286, y 175 to 190), and nothing else. 0.38 accent, 0.06 `--muted`. No solid
  outline repeats the left whole, so the earlier must-fix about `hundred` (each panel must
  frame its own whole) is kept in the new figure. Label "0.38 / 0.44 = 0.864", "P(A | B)".
- The 0.06 strip is 15 tall against 7.5 for the 0.02 strip (twice) and 74.4 wide against 49.6
  (1.5 times), as line 135 says.
- Caption and aria-label match the drawing: columns by share sent, cut by what arrives with
  a received 1 at the bottom, area as a tree leaf, outlined column on the left, dashed frame
  round the two received-1 pieces on the right. The aria-label's numbers are all right.
- Tokens only: `--surface`, `--line`, `--accent`, `--muted`, `--bg`, `--fg`; classes start
  `area-`; no hex, no font size. figure-check gives no "!" lines; three labels over 16
  characters, like the ones already accepted in this post.
- Browser, 375 wide: no sideways scroll (scrollWidth 375), labels 11 px, nothing overlaps;
  the "0.06" label fits inside its 15-unit strip. Light and dark both read well; in dark the
  `--bg` text on `--muted` is 5.1 to 1 and on `--accent` 6.0 to 1.

## The new section's reasoning

- $P(B \mid A) = 0.38 / (0.38 + 0.02) = 0.38 / 0.40 = 0.95$ and
  $P(A \mid B) = 0.38 / (0.38 + 0.06) = 0.38 / 0.44 \approx 0.864$. Same top, larger bottom,
  smaller share: right.
- "0.06 beats 0.02" for two reasons: a sent 0 flips with 0.1, a sent 1 with 0.05 (twice), and
  0s are 0.6 of what is sent against 0.4 (1.5 times); $0.06 / 0.02 = 3 = 2 \times 1.5$. Right,
  and more complete than the chat, which gave only the second reason.

## Other checks

- "38 of 44": still there in words, line 95 (counts per 100: 38 and 6, 44 in all) and line 122
  ("Of every 44 ones received, 38 were sent as ones"). The topic map lists the "38 of every
  44" reading and does not list the `hundred` figure among the visuals, so removing it loses
  nothing the map asks for. The 6 of 44, about 14 percent, survives in answer 2 (0.136).
- The chat's 1,000 messages: not needed. Per 100 signals every count is already whole (40, 38,
  60, 6, 44), and 380 of 440 is the same reading with an extra zero.
- Bayes' theorem: named (line 139), not stated in general, with the link to week 4. Unchanged.
- Week 4 `01-bayes-theorem-and-its-proof.md`: its opening (0.95, 0.1, 40 percent, 0.38 / 0.44
  about 0.864, top by multiplication, bottom by total probability) and its line 158 ("Week 3's
  channel tree ... the 0.38 leaf's share of the two leaves that end in a received 1,
  0.38 + 0.06 = 0.44") still match: the post's `tree` and its numbers are unchanged. The
  other posts that link here (week 3 posts 05 and 06, week 4 posts 02 and 03) refer to the bar
  notation, the two-piece law and the 0.95 x 0.4 / 0.44 working, all still present.
- No sentence mentions the chat, the lecture, the class, slides, an exam or a person. "Class"
  appears only as the true class of a classifier.
- No em or en dashes.
- Prose: 2,491 words by figure-check (2,494 before), under 2,500.

## Must fix

1. **Two links to this week's posts were removed (lines 145 and 146).** "the blood test met
   earlier this week" and "the two spam features worked earlier this week" now point to
   posts the reader cannot reach from here. The topic map's links list names post 01 for the
   medical test and post 05 for the spam filter, and the second sentence is the one the
   earlier check's finding 7 settled as "like the spam features of [Independent events,
   worked]" (checker C: a reminder and a link when another post introduces it). Fix: restore
   both links, "such as the blood test of [Conditional probability](...01-conditional-probability/)"
   and "like the spam features of [Independent events, worked](...06-independent-events-worked-examples/)";
   if that puts figure-check over 2,500, take the words from finding 5's sentence or another
   trim.

## Suggestions

2. **Line 135 stops one step short.** It gives "twice as tall" and "wider" but not the result
   the section is building to. Fix: end with "so its area is three times as large, 2 x 1.5".
3. **The area figure does not label its rows.** Only the caption says a received 1 is at the
   bottom; the tiny 0.02 strip, labelled above the column, is the only clue in the picture.
   Fix, if room allows: a short muted label such as "1 recv" beside the bottom of the left
   column, or add "the thin strip at the top of the 1-sent column is the 0.02" to the caption.
4. **A sentence that marked where the confusion starts was cut (old line 42).** "It says
   nothing directly about the received 1s, which question (b) is about" warned, at the moment
   0.95 is written, that it is not the answer to (b). The new section now explains the
   difference later, so this is a small loss; the brief asks for a point to be met where it
   arises. Fix: restore it, or a shorter "It is not yet the chance asked in (b)."
5. **The new section could link post 01's ratio.** Post 01 (line 79) now shows that
   $P(A \mid B) / P(B \mid A) = P(A) / P(B)$; here $0.864 / 0.95 = 0.4 / 0.44$. One clause with
   a link would tie the channel to the general point without repeating it. Optional.
6. **Old line 33 cut: "Only two signals exist, so $\bar{A}$ is exactly the bottom row, and
   $\bar{B}$ the right column."** It tied the bar to the `outcomes` figure. Not required by
   the map; restore only if words allow.

## By section of the checker brief

- A. Facts: all numbers, coordinates, labels, caption and aria-label right. No findings.
- B. Missing: the chat's area picture, "different questions, different denominators" and
  "why lower" are in; 1,000 messages rightly left as the existing 100. Finding 4.
- C. Order of terms: finding 1. Otherwise clean.
- D. The reader: findings 2 and 3.
- E. Site rules: clean (four fields, tokens only, no dashes, no mentions, links use week file
  names).
- F. Overlap: the new section is specific to the channel; post 01 makes the general point
  (finding 5).

## Unsure

- Whether figure-check's 2,500 is a hard line for this post; restoring the two links adds a
  few words.
- The browser check used the in-app browser at 375 only, as asked; 320 was not looked at for
  this revision (figure-check reports 9.2 px labels at 320, as for the other figures).

## Fixes applied

1. Applied. Both links restored in "Where these calculations are used": "such as the blood test of [Conditional probability](.../01-conditional-probability/)" and "like the spam features of [Independent events, worked](.../06-independent-events-worked-examples/)", as they stood in the committed post. figure-check counts each link's address, so the two cost about 30 words, taken from trims listed below.
2. Applied. Line 135 now reads "... and 1.5 times as wide, because 0s are sent more often (0.6 against 0.4): three times the area."
3. Applied in the caption, not the drawing: "cut at the chance of what arrives, a received 0 on top and a received 1 below". The panels have no free room for a row label beside the columns (the left column starts at x 14), and the caption change costs four words.
4. Applied, shorter: after "$P(B \mid A) = 0.95$, the share of the sent 1s that arrive as 1s." the post now says "It does not answer (b)."
5. Declined. The clause with its link cost about 40 counted words, and the post would have gone over 2,500 unless content was cut. Post 01 is already linked twice from this post (the opening and the restored blood-test item), so its general ratio is one tap away.
6. Declined. Not required by the topic map, no room under 2,500, and the `outcomes` caption already names A as the top row and B as the left column.

Trims that made room (wording only, no content): "Four separate letters would work as well, if each is defined; the bar shows ..."; "so write each sentence as a probability of a named event. Those about receiving become probabilities given ..."; "The four events are:"; "whose whole is the left column"; tree caption "The two outlined leaves, where a 1 is received, add to 0.44."; "rates come from people whose condition is known"; "Once $A$ has happened"; "since no signal is sent as both a 0 and a 1"; "and is taken to lose none"; "over a wire or by radio". The tree, 0.44 and 0.38 / 0.44 = 0.864 are unchanged.

Checks: figure-check 2,499 words, no "!" lines. Plain-writing check: one hit, the question in Test yourself 4, which is meant. Browser (in-app tab) at 375 and 320, light and dark: figure-geometry finds no problems, scrollWidth equals the viewport, both restored links render. No em or en dashes.
- npm test: passed.
