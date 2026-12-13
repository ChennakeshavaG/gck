# Check of the chat revision: 02-the-multiplication-rule.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule.md`
(line numbers are the revised post's). Compared with the committed version by `git diff`.
Brief: `briefs/chat-fold.md`, assignment 02. Chat: `../chat.md`, exchanges 2 and 3.
Earlier report: `checks/02-check.md`. Looked at in the in-app browser, own tab, at 375 and
320 wide, light and dark; tab closed after.

What changed: line 22 (the two-event rule read as two paths into the overlap), a new
passage at lines 98 to 116 with the figure `sports` (code at lines 324 to 354), and a second
sentence in the second bullet of What to remember (line 228). Nothing else.

Summary: 1 must fix, 6 suggestions. Every number is right, every count sits in its region,
and the chat's two points for this post are taught. The problem is the shading of C, which
cannot be seen in dark and barely in light, though the caption names it.

## Numbers recomputed (all correct)

- The eight counts add to 100: 20 + 18 + 14 + 12 + 10 + 9 + 7 + 10.
- $C$ = 12 + 9 + 7 + 10 = 38; $B \cap C$ = 7 + 10 = 17; $A$ = 18 + 10 + 9 + 10 = 47;
  $A \cap B$ = 10 + 10 = 20 (lines 105 and 116). These match the chat's base values
  (0.38, 0.17, 0.47, 0.20).
- $\frac{38}{100} \times \frac{17}{38} \times \frac{10}{17} = \frac{10}{100}$ and
  $\frac{47}{100} \times \frac{20}{47} \times \frac{10}{20} = \frac{10}{100}$ (lines 107 to
  114). Both equal $P(A \cap B \cap C) = 0.10$, the centre.
- The figure's step notes (38 of 100, 17 of 38, 10 of 17), its product line and its
  aria-label agree with the prose. The aria-label's eight regions are right.

## The figure `sports`, read from its code

- Circles A (64, 56), B (108, 56), C (86, 94), radius 38; frame 8 to 172 by 8 to 152, so all
  three circles sit inside it. Distances from each label to the three centres (inside means
  under 38):
  20 (24, 144): outside all three. 18 (49, 52): A only (15.5). 14 (123, 52): B only (15.5).
  10 (86, 47): A and B (23.8, 23.8), outside C (47.0). 12 (86, 115): C only (21.0).
  9 (64, 85): A and C (29.0, 23.8), outside B (52.7). 7 (108, 85): B and C, outside A
  (52.7). 10 (86, 73): all three (27.8, 27.8, 21.0). Every count is in its region.
- Shaded: `.sports-c` fills all of circle C. Hatched: circle B clipped to C, so $B \cap C$.
  Filled: circle B clipped to C, then to A, so the centre. These are the regions the caption
  (line 102) and the prose (line 105) name, in the order C, then B given C, then A given
  both.
- Tokens only: `--muted`, `--fg`, `--surface`, `--accent`, `--bg`; ids and classes start
  with `sports`; no direct colour, size or font.
- At 375 and 320 the figure fits (page scrollWidth equals the viewport), labels render at
  11.2 px and 9.2 px, `figure-geometry.js` reports no problems in light or dark, and the new
  `$$` block measures 252 px wide in its 252 px box at 320, so it does not scroll.

## Must fix

1. **The shading of C cannot be seen in dark, and only just in light (A., E.: correct in
   both themes).** Line 327: `.sports-c { fill: var(--surface); }`. Measured contrast of
   `--surface` against `--bg`: 1.08 to 1 in light, 1.10 to 1 in dark. In the light
   screenshot C is a faint grey; in dark the 12 and 9 regions look the same as the 18 and
   14 regions. The hatched region and the filled centre stay distinct in both themes, and
   the ring of C still shows where C is, so a reader can follow the figure by its outline,
   but the caption's "C (shaded)" points at something a dark-mode reader cannot see, and
   step 1 of the chain loses its mark. Fix with tokens, as about 30 figures on the site
   already do: `.sports-c { fill: var(--muted); fill-opacity: 0.3; }`. At 0.3 the tint is
   about 1.55 to 1 against the background in both themes, the `--fg` counts 12 and 9 on it
   stay above 5.5 to 1, and the `--muted` hatch lines on it about 3.2 to 1 in dark and 3.8
   in light. Then change the halo behind the 7 (`.sports-halo`, stroke `--surface`), which
   would show as a pale patch on the tint: give it `stroke: var(--bg)` so it reads as a
   label background, and look at it in both themes.

## Suggestions

2. **The prediction prompt cannot be done without reading the answer (D.).** Line 98 asks
   the reader, "Before reading on", to write the chain with C first and with A first, and
   says the counts are in the figure. The figure's right side then prints the C-first chain
   (38 of 100, 17 of 38, 10 of 17) and the product. Fix: "Using the counts in the figure,
   and before reading the three steps beside it, write ...", or give the eight counts in
   the sentence and the figure after.

3. **A second group of 100 students who play cricket and football (D.).** Post 01 (its line
   79) has 100 students of whom 80 play cricket and 10 football; this post's 100 students
   have 47 and 41. A reader of both in order may take them for the same group. Fix: "Of
   another group of 100 students" at line 98. (Post 06, line 47, uses the same counts as
   this post, which is consistent.)

4. **The labels A and B sit in the frame's corners (D.).** "A" at (22, 24) is 15 units
   outside circle A and 14 from the frame's corner; "B" at (150, 24) likewise. At 375 they
   read as labels of the frame as much as of the circles. Fix: place each just outside its
   circle, near the top: A at about (34, 26), B at about (138, 26); C at (138, 130) is fine.
   Check with `figure-geometry.js` afterwards.

5. **"Hatched" means different things in `chain` and `sports` (D.).** In `chain`, hatching
   marks the region kept by the step before and the fill is the new share; in `sports`,
   shading is step 1, hatching step 2 and fill step 3. Each caption explains its own use,
   so nothing is wrong, but a reader comparing the two figures a page apart may stumble.
   Optional fix: in the `sports` caption, name the steps: "step 1 shaded, step 2 hatched,
   step 3 filled".

6. **Length (brief: near 2,500 words of prose).** By one count (prose and inline maths,
   figures and `$$` blocks left out) the post went from 2,534 to 2,728 words with Test
   yourself, 2,312 without. The earlier report's count (2,260) used another method; by
   that method the post is now about 2,450. Within the range, but nothing was cut to make
   room, as the brief asked. If words are wanted back: line 116's last sentence restates
   what the figure shows; it could become "($C$ is 12 + 9 + 7 + 10, $B \cap C$ is 7 + 10,
   $A$ is 18 + 10 + 9 + 10.)".

7. **The product label in `sports` is long.** `figure-check.py` marks "38/100 × 17/38 ×
   10/17 = 10/100" (31 characters; aim 16) with "?". It fits at 320 and repeats the `$$`
   block below. Optional: drop it, since the formula follows the figure.

## Sections that are clean

- **Chat points assigned to 02** (brief, "02"): both are taught. "First land in B, then land
  in A, given you are already inside B" (chat exchange 3) is line 22, for both orders, and
  again in What to remember (line 228). One check of the three-event rule on the 100
  students (chat exchange 2, whose chain is $P(C)\,P(B \mid C)\,P(A \mid B \cap C)$) is
  lines 98 to 116, done in two orders, which also checks line 96's "any order".
- **No overlap with 01 or 04 (F.).** Nothing of 01's assignment (smaller universe, shared
  numerator, never above 1, rules inside a condition) or of 04's (conditions that are
  unions, intersections or complements, the four steps, distribution before
  inclusion-exclusion) appears in the new text. Post 01's "The product form" (its lines 158
  to 178) does not use the path reading, so line 22 does not repeat it.
- **Earlier corrections kept.** Every fix listed in `02-check.md` is still in place (the
  "mutually independent" sentence, the table headers, the split `$$` blocks, the `shrink`
  squares, `coins`, the planner, IID, the aces sentence, the week 4 link, the chain rule of
  calculus sentence, the "A and B" caption note, the link to post 05, "whenever every
  factor is defined"). The declined item 10 (the conditions sentence on line 22) is kept
  and the new text is added after it.
- **Site rules (E.).** No em or en dashes (searched by code point). No mention of the chat,
  lecture, class, slides, exam or any person. Front matter unchanged (three fields). No new
  links.
- **Reads as one piece (D.).** The path reading on line 22 leads to the "any order"
  paragraph (line 96), and the students check follows it directly as its test; the chain
  rule paragraph (line 118) still closes the section. The reuse of the letters A, B, C is
  announced ("let $A$ be ...").

## Unsure

1. "Land in" (line 22) is used without saying that it means "the outcome picked at random
   falls in". The post picks an attempt at random two paragraphs later (line 24), so the
   meaning is clear in context; I did not list it.
2. The browser check used the in-app browser, as the task asked, though the owner's global
   notes prefer Firefox for browser work.

## Fixes applied

1. Applied. `.sports-c` is now `fill: var(--muted); fill-opacity: 0.3;` and `.sports-halo`
   strokes with `var(--bg)`. Recomputed from the tokens: tint against the page 1.53 to 1
   (light) and 1.56 (dark); `--fg` counts on the tint 10.6 and 5.7; `--muted` hatch lines on
   the tint 3.8 and 3.3. The three marks differ by more than colour: shaded is a flat tint,
   hatched is diagonal lines, filled is solid `--accent` with the count in `--bg`. Looked at
   in both themes at 375 and 320: all three tell apart, and the halo reads as a small label
   background behind the 7.
2. Applied: "Using those counts, and before reading the three steps beside them, write ...".
3. Applied: "Of another group of 100 students". Post 01's 100 students (80 cricket, 10
   football) confirmed.
4. Applied: "A" at (34, 26), "B" at (138, 26). Each sits 40 units from its own circle's
   centre (radius 38) and more than 76 from the others; figure-geometry.js reports nothing
   for `sports`.
5. Applied: the caption now reads "Step 1 is all of C (shaded), step 2 the part of C inside
   B (hatched), and step 3 the centre (filled), ...".
6. Applied, in part: line 116's second sentence is now
   "($C$ is 12 + 9 + 7 + 10 = 38, $B \cap C$ is 7 + 10 = 17, and $A$ is 18 + 10 + 9 + 10 = 47.)".
   The totals are kept, since the figure shows only the eight region counts and the totals
   are what the chains use. This roughly offsets the words added by 2 and 3.
7. Applied by shortening instead of dropping: the label is now "product: 10/100", placed
   under the three steps, the same form as `shrink` uses, so the figures of the post keep
   one way of ending. The aria-label says the product of the three shares is 10/100.

Checks: figure-check.py, no "!" lines and no "?" on `sports`; plain-writing check.py, no
hits; no em or en dashes. Browser check in Firefox (Playwright's Firefox build, own window,
as the owner's notes ask for Firefox), 375 by 812 and 320 by 700, light and dark: no
sideways scroll, no `$$` block overflows, nothing reported for `sports`. figure-geometry.js
reports 7 lines "fig-deck: "A" runs past the edge of its box" in all four runs, for the ace
labels in `deck`, which this revision did not touch; the earlier check, in another browser,
did not report them, so they are likely a difference in Firefox's font measurement. Not
changed here. `npm test`: 27 of 27 pass.
