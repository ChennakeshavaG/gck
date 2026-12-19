# Check: 05-conditional-probability-explorer.md

Checked on 2026-12-20 by a separate agent that did not build the page. Read only; the one file
written is this report.

## What was verified, and how

- **All 49 cases.** The page has 49 case buttons in nine groups (7 + 4 + 3 + 6 + 3 + 9 + 6 + 6 + 5).
  My own script (`/private/tmp/claude-502/s/722101792578/scratchpad/w3-explorer-check/check.py`)
  reads each button's label, turns the words ("not A", "at most one", "only C", brackets) into a
  test on the three sports, and finds the event, the condition, the top and the bottom from the
  eight region counts. For every case it compared them with the page's region lists, with the
  owner's file (`x`, `y`, `e`, `ne`, `de` and the label, symbol for symbol), and checked that
  every formula from the base probabilities is an identity: it equals the region sum for 200
  random sets of region counts, so the formula is right in general and not only for these
  numbers. It also checked that the name given to the top (`t`, such as "only C") names the
  right set. **49 of 49 match.** One case looked off in my script: 20 / 64 = 0.3125, which Python
  rounds to 0.312 and the page (like the owner's file) shows as 0.313. The page is right.
- **In the browser** (the built-in browser pane, at 375 and 320 wide, light and dark; Firefox was
  held by another agent's session, so it could not be used): every group was opened and every
  case tapped. For each case I compared the page with my expected values: filled regions, bold
  counts, grey counts (exactly the regions outside the condition), which arcs are dashed
  (exactly the boundary of the condition), whether the frame is dashed (exactly when no sport is
  in the condition), each table row's class and role word, the line under the circles, the sum
  line, the check line and the result of the last step. **All 49 match.** The static markup, read
  as written, equals what the script draws for the first case, so the page before scripts shows
  the circles, the counts, the seven base probabilities, the region table and one worked case;
  the picker is `hidden` until the script runs. Console: no errors. Network: only the page, the
  site's own fonts, styles and dev-server files; nothing external.
- **Geometry.** The circles are centred at (120, 78), (180, 78) and (150, 130), radius 56. I
  tested 24,561 points across the frame with `isPointInFill`: each point lies in exactly one
  region path, and it is the right one. Each of the 12 arcs separates exactly the two regions its
  `data-in` and `data-out` name, and together they are the three full circles (total length
  1055.7 against 1055.6). The glyph box of every count lies inside its own region.
- **Site conditions.** No hex, rgb, hsl or named colour in the block (`transparent` inside
  `color-mix` only; the global stylesheet uses it too), no font size or family; weights through
  `--bold-weight`. Ids and classes start with `explorer`, apart from the site's `fig-` classes.
  No blank line in the block. The SVG is ASCII only; `figure-check.py` found no missing glyph.
  `figure-geometry.js` found no problem at 375 or 320. No sideways scroll at 375 or 320 for any
  case (the widest derivation, "exactly one", wraps between terms). Every case button and every
  group heading is at least 44 by 44 px. Colour is never the only cue: tops are filled and bold,
  the condition is dashed, the table writes the role in words, and the pressed button is shown
  inverted and with `aria-pressed`.
- **Touch.** The mobile preset (touch emulation, 5 touch points) was used for real clicks on a
  group heading and a case; both worked. A finger on a real phone was not tried.
- **Prose** (about 900 words): no mention of a chat, the owner's file, a lecture or a person; no
  dashes; the plain-writing checker reports nothing. Every number in "Cases to compare", "A route
  through the groups" and "What to try" was recomputed and is right. "Five" conditional cases in
  the No sport group with the event inside the condition is right (cases 25, 26, 27, 30, 31).
  The rule names are right throughout: complement rule, addition rule, difference rule, De
  Morgan's law, distributive law; "distribution" does not appear.
- **Week.** Previous is post 04 and Next is post 06; post 04's Next and post 06's Previous both
  name this page. Every week-03 link in the site points at a file that exists, and the anchor
  `#three-events-100-students-and-three-sports` exists in post 04.

## Must fix

1. **The circles are off screen while the lower groups are tapped.** The picker sits under the
   circles, and each group opens nine buttons or fewer, but by the eighth and ninth groups the
   buttons are about 1,000 px down. At 375 by 812, after opening "Given two" and tapping
   "C | A or B", the bottom of the drawing was 190 px above the top of the screen and the line
   under it was off screen too: the tap changes nothing the reader can see except the pressed
   button. The page exists to show the regions change. Options for the owner: put the picker
   above the circles (the owner's file put its chips above the diagram), or scroll the drawing
   into view on each tap, or keep the drawing at the top of the screen while the picker
   scrolls. Recommendation: picker above the circles, as in the owner's file.
2. **The week page is out of date after the renumbering** (`week-03/index.md`, not this page,
   but it is where the week shows the new page). "Three pages have demos" leaves out the
   explorer. The page numbers in "To check" are the old ones: "(page 05)", "(page 06)" and
   "(page 07)" in "Added beyond the class" now mean posts 06, 07 and 08; so do "Page 07 writes",
   "Page 06 takes the gas station's shares", "Pages 03, 05 and 06 run long", and "Page 06" and
   "Page 07" in the list of what the study notes added. Fix: add the explorer to the demo list
   and move each old 05, 06, 07 to 06, 07, 08.
3. **Post 04 does not lead to this page.** The three-event section of post 04 ends with its own
   four-case demo and never links here; only the Next link at the foot of post 04 reaches the
   explorer. Fix: one sentence at the end of post 04's "Pick a case" that says all 49 cases are
   on the next page, with the link.

## Suggestions

4. **"Difference rule" is used as a name the week has not given.** Posts 01 to 04 and week 2
   describe the idea ("all of A less the part inside B", page 04 line 342) but never call it the
   difference rule, and prose line 22 lists it with the named rules as if known. Each step does
   explain it in a few words, so this is small. Fix: in line 22, say once what it is: "the
   difference rule, $P(A \cap B') = P(A) - P(A \cap B)$".
5. **Line 22 says "Each step names its rule", but some do not.** The three Counting cases and
   the top of "exactly one | at least one" give a counting argument with no rule name, and base
   steps say "a base probability". Fix: "Each step names its rule or says how it counts", or
   name the counting steps as the addition rule for three events, worked out.
6. **The bottom of "A | at least one" and "exactly one | at least one" repeats its rule name:**
   "Addition rule for three events: at least one sport is A or B or C. Addition rule for three
   events: add the three, ...". Fix: join them into one sentence (in `R_LEAST1` + `R_ADD3`).
7. **"Not A" on its own repeats its formula:** the step reads "Complement rule: P(not A) = 1 -
   P(A)." followed by the line "P(not A) = 1 - P(A)". Fix: use `R_COMP` there, as the
   conditional cases do.
8. **The group counts are underlined as if part of the link.** In each closed group heading,
   "7 cases" is grey text with an accent underline: the summary is a flex box, so the count
   span becomes a block and takes the summary's underline despite `text-decoration: none`.
   Fix: put the underline on a span round the group name instead of on the summary.
9. **The caption is far from the circles.** The whole explorer is one figure, so its caption
   comes after the table and the worked steps, about 1,500 px below the drawing at 375 wide.
   Its last sentence also points to a picker that is not there before scripts run. Fix: move
   the sentence about the dashed outline into the prose just above the figure, or shorten the
   caption to what the static drawing shows.
10. **"What to try" 4 is a case in the explorer** ("not C | not A"), which is a good way to check
    the sketch, but the question does not say so. Fix: end it with "then tap not C | not A".
11. **The first case's label differs from post 04:** post 04's demo calls it "none | not A",
    this page "no sport | not A". Fix: use one label on both pages.
12. **Two small differences from the owner's file, for the owner to confirm:** the Shuffle data
    button is gone, and the table drops the A, B, C tick columns and the probability column in
    favour of region names. Neither is a case, so "all cases" holds; say so to the owner.

## Unsure

- Whether a filled no-sport region (most of the frame, accent at 20 percent) counts as bright
  colour on a large area under the visuals rules. It reads well in both themes, and post 04 does
  the same.
- Touch on a real phone was not tried; the emulated taps worked.

## Fixes applied

Applied on 2026-12-20 by a separate agent that neither built nor checked the page. Each finding was verified first.

1. Applied in a different form from the recommendation. The picker stays under the circles, but on a phone held upright (at most 480 wide and at least 560 tall) the circles, the base probabilities and the line under them stay pinned at the top of the screen while the case buttons scroll beneath, until the picker ends. On a wider or shorter screen a tap scrolls the drawing back into view, and does nothing when it can already be seen. Opening a group, which closes the one before and moves the page, brings the opened heading to just under the circles. The figure wrapper of this page uses `overflow-x: clip` so that the pinning works. The result line keeps room for three lines on phones, so the buttons do not move under a finger. Tested at 375 by 812 and 320 by 568 with the last group open and real clicks, at 320 by 480 for the scroll path, and at laptop width.
2. Applied: the week page has the explorer among four demos and every old 05, 06, 07 moved to 06, 07, 08.
3. Applied: post 04's Pick a case ends with a link to this page by its title.
4. Applied: the prose says once what the difference rule is, with its formula.
5. Applied: "Each step names its rule or says how it counts."
6. Applied: `R_LEAST1` is now one sentence that carries the addition rule for three events; the bottoms of "A | at least one" and "exactly one | at least one" use it alone.
7. Applied: "not A" uses `R_COMP`.
8. Applied: the group name sits in its own span (`explorer-gn`) that carries the colour and underline; the count is plain.
9. Applied: the caption says only what the static drawing shows; the sentence about tapping a case moved into the first paragraph.
10. Applied: "What to try" 4 ends "and tap not C | not A to check."
11. Declined. Post 04 could not change beyond the new link, and its canvas buttons are half the width of the screen, which is why it says "none". The explorer uses "no sport" in nine labels, so changing one would make it inconsistent with itself. The words under each ("no sport, given no cricket") are the same on both pages.
12. Told to the owner in the week page's To check: the Shuffle button and the fixed colours did not carry over, and the table names regions in place of the tick and probability columns.

Recheck after the fixes: the checker's script, rerun on the edited page, finds 49 of 49 cases right (0 problems). In the browser at 375 and 320, every case tapped shows the drawing and its result line on screen, and its check line agrees with the formula; `figure-geometry.js` reports no problem at 375 and 320 in light and dark; no sideways scroll; no console errors. `figure-check.py` finds nothing to fix; the plain-writing checker reports nothing. `npm test` fails only on the known broken links in Deep Neural Networks weeks 6 and 7.
