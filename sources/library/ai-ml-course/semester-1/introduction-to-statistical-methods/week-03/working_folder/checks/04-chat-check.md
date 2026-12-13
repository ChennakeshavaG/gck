# Check of the chat revision: 04-conditional-probability-with-venn-regions.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions.md`
Revision checked: `git diff` against HEAD (one changed description, one sentence dropped at
line 152, the new section at lines 231 to 616, three new "What to remember" bullets, Test
yourself question 5 replaced, five new figures).
Sources: `chat.md` exchanges 2, 4, 5, 7, 8, 9, 10; `briefs/chat-fold.md` (assignment 04);
`briefs/checker.md` A to F; the visuals skill; `checks/04-check.md`.
Browser: in-app browser, own tab, http://localhost:4322, at 375x812 light and dark, 320x700
light and dark. `figure-geometry.js`: no problems at any of the four settings. No sideways
scroll at 320 (document 320 wide). `npm test` not run, as asked.

## Numbers recomputed (all right)

Region counts: no sport 20, only A 18, only B 14, only C 12, A and B only 10, A and C only 9,
B and C only 7, all three 10. Sum 100.

| Item | Post | Recomputed from the regions |
| --- | --- | --- |
| P(A) | 0.47 | 18 + 10 + 9 + 10 = 47 |
| P(B) | 0.41 | 14 + 10 + 7 + 10 = 41 |
| P(C) | 0.38 | 12 + 9 + 7 + 10 = 38 |
| P(A and B) | 0.20 | 10 + 10 = 20 |
| P(A and C) | 0.19 | 9 + 10 = 19 |
| P(B and C) | 0.17 | 7 + 10 = 17 |
| P(all three) | 0.10 | 10 |
| P(A given B) | 0.20 / 0.41 = 0.488 | 20 / 41 = 0.4878 |
| A given B or C, top | 0.20 + 0.19 - 0.10 = 0.29 | regions 10, 9, 10 = 29 |
| A given B or C, bottom | 0.41 + 0.38 - 0.17 = 0.62 | 14 + 10 + 12 + 9 + 7 + 10 = 62 |
| A given B or C | 0.468 | 29 / 62 = 0.4677 |
| not A given not B, top | 1 - (0.47 + 0.41 - 0.20) = 0.32 | 20 + 12 = 32 |
| not A given not B, bottom | 0.59 | 20 + 18 + 12 + 9 = 59 |
| not A given not B | 0.542 | 32 / 59 = 0.5424 |
| A given neither B nor C, top | 0.47 - 0.29 = 0.18 | only A = 18 |
| A given neither B nor C, bottom | 1 - 0.62 = 0.38 | 20 + 18 = 38 |
| A given neither B nor C | 0.474 | 18 / 38 = 0.4737 |
| Plus sign on the centre | the first case's minus sign turned round | P(A) - (P(AB) + P(AC) - P(ABC)): right |
| Demo prediction, no sport given not A | 20 / 53 = 0.377 | not A = 20 + 14 + 12 + 7 = 53; 0.3774 |
| `cases` figure | 0.20, 0.488, 10/17 = 0.588, 0.53 | 0.20, 0.4878, 0.5882, 53/100 |
| Test 5, P(B given A or C) | 0.27 / 0.66 = 0.409, 27 of 66 | top: 10 + 10 + 7 = 27 (0.20 + 0.17 - 0.10); bottom: 18 + 10 + 9 + 10 + 12 + 7 = 66 (0.47 + 0.38 - 0.19); 0.4091 |

The table "Times in the top" (line 362), recomputed for top = P(A) - P(A and B) - P(A and C) + P(all three):

| Region | P(A) | -P(A and B) | -P(A and C) | +P(all three) | Total |
| --- | --- | --- | --- | --- | --- |
| only A | 1 | 0 | 0 | 0 | 1 |
| A and B only | 1 | -1 | 0 | 0 | 0 |
| A and C only | 1 | 0 | -1 | 0 | 0 |
| all three | 1 | -1 | -1 | 1 | 0 |

All four rows of the post are right. Regions outside A enter no term. The bottom,
1 - P(B) - P(C) + P(B and C), leaves no sport (1) and only A (1); every region in B or C
comes to 0 (only B, only C, A and B only, A and C only: 1 - 1; B and C only, all three:
1 - 1 - 1 + 1). So the bottom is 20 + 18, as line 371 says.

Identities: distribution, A and (B or C) = (A and B) or (A and C), right; the overlap of the
two pieces is A and B and C, right; De Morgan, not A and not B = not (A or B), right; the
addition rule on B or C and on A or B, right; the difference rule P(A outside X) = P(A) -
P(A and X), with X = B or C, right (see finding 3 for how it is stated). Both Java lines
are correct as boolean identities (see finding 2).

## Figures, read from the code (and tested in the page)

Each count was checked to sit in its own region by testing its position against the three
circles (script in the scratchpad), and each fill, hatch and dashed path was tested in the
page with `isPointInFill` at every count's position.

- `sports`: all eight counts in their regions; the "no sport 20" pair in the corner outside
  the circles. Base probabilities listed under it agree with the regions. Caption and
  aria-label right. No fill and no dashes (it has no question).
- `union`: panel 1 hatch one way covers exactly 10 (A and B only) and 10 (centre); the other
  way covers exactly 9 and 10 (centre), so only the centre is cross-hatched. Panels 2 and 3
  fill exactly 10, 9, 10, the top. Panel 3's dashed outline encloses exactly 14, 12, 10, 9,
  7, 10: B or C. Labels, caption and aria-label say what is drawn. See finding 10 on how much
  of the cross-hatching shows.
- `nob`: both panels fill exactly 20 and 12, the top. Panel 2 dashes the frame and circle B,
  so the outlined area is S less B: 18, 12, 9, 20, the condition. Right.
- `neither`: both panels fill exactly 18. Panel 2 dashes the frame and the outline of B or C,
  so the outlined area is 18 and 20. Right.
- `cases`: A and B fills 10, 10 with S dashed; A given B fills 10, 10 with B dashed (14, 10,
  7, 10); A given B and C fills the centre with the B and C lens dashed (7, 10); not A fills
  14, 12, 7, 20 with S dashed. All right.
- Tokens only: every colour is `var(--fg)`, `var(--muted)`, `var(--accent)` or `var(--bg)`;
  no font sizes; ids and classes start with the figure's name. Counts sitting on a fill use
  the `-on` class (full contrast), as the earlier check asked.
- No correction from `04-check.md` was undone. The removed clause at line 152 ("Panel (c) of
  the summary figure below draws the region") was not one of the corrections. The old Test 5
  (P(B given A or B), checked right) was replaced, not changed.

## The demo "Pick a case", read and tried

Each of the ten cases, from the code's region lists, against what the canvas showed:

| Case | Top regions | Top | Bottom | Shown |
| --- | --- | --- | --- | --- |
| A | 1, 3, 5, 7 | 47 | all 100 | 47 / 100 = 0.47 |
| A and B | 3, 7 | 20 | all 100 | 20 / 100 = 0.20 |
| B or C | 2, 3, 4, 5, 6, 7 | 62 | all 100 | 62 / 100 = 0.62 |
| not A | 0, 2, 4, 6 | 53 | all 100 | 53 / 100 = 0.53 |
| A given B | 3, 7 | 20 | 41 | 20 / 41 = 0.488 |
| A given B and C | 7 | 10 | 17 | 10 / 17 = 0.588 |
| A given B or C | 3, 5, 7 | 29 | 62 | 29 / 62 = 0.468 |
| not A given not B | 0, 4 | 32 | 59 | 32 / 59 = 0.542 |
| A given not B, not C | 1 | 18 | 38 | 18 / 38 = 0.474 |
| none given not A | 0 | 20 | 53 | 20 / 53 = 0.377 |

All ten are right, and in each the filled regions and the dashed outline were the right
ones on screen (frame dashed when there is no condition, or when the condition reaches the
frame).

- Colours come from the page's tokens, read again on every draw. It follows the theme: with
  the device dark the canvas background was the dark `--bg`; tapping the theme switch
  redrew it light (`#fbfbfa`) at once, and back.
- Second cue besides colour: the top is filled, the condition dashed; counts on top are
  bold and larger; counts outside the condition are muted; the readout names "top" and
  "bottom" beside a filled and a dashed square.
- Before any script: the static `cases` figure and the paragraph after the demo state what
  the demo shows, so the page makes sense without it.
- Size: at 375 the canvas is 333 px wide; each hit area is a full row, 45 px tall and 166
  px wide (visible button 37 px tall). At 320 the canvas is 278 px wide; hit rows are 37.6 px
  tall and 139 px wide (visible button 31 px), below 44 (finding 4). No sideways scroll at
  either width. Button text is 11.4 px at 320, counts 10.6 px.
- Touch: I tapped every button with synthetic touch events (`TouchEvent` with a `Touch`, in
  the pane's mobile emulation, which reports 5 touch points). Each tap picked the right case;
  `preventDefault` took effect, so the listener is not passive; a copied `mousedown` sent
  just after each tap (aimed at the first button) was ignored, as the code intends. What I
  could not verify: a real finger, iOS Safari, and how a swipe that starts on the buttons
  behaves (see finding 9: from the code, it changes the case and does not scroll the page).

## Must fix

1. **"Distribution" is already a word of this course with another meaning** (C, D; lines
   258, 267, 278, 628). In the course's terms list a distribution is "how often each
   possible value comes up" (first in ML week 2, and all through Statistical Methods week
   1). "First, distribution rewrites the set" will read to this reader as something about
   a probability distribution. Post 06 names the same rule "the **distributive law** of
   sets" (post 06 line 107). The word is also used two sentences before it is explained
   (line 258, explained at line 267). Fix: call it "the distributive law" throughout, and
   move the one-line explanation (intersection spreads over union as multiplication over
   addition) to its first use.

2. **The Java variable `a` means two things in one post** (D; line 112 against lines 267 and
   297). At line 112, `a` is a set (`removeAll(b)` on a copy of `a`); at 267 and 297, `a &&
   (b || c)` and `!a && !b` use it as a boolean, which would not compile on a set. The
   identities are correct for booleans and they help a Java reader: `&&`, `||` and `!` are
   exactly "and", "or" and "not" on membership. Fix: one clause at line 267, "with `a` true
   when the student plays cricket, `b` football and `c` tennis".

3. **The top of the third case uses De Morgan's law and the difference rule, and the post
   names neither for it** (A, D; line 331). "The top is all of $A$ less the first case's
   top" needs two steps a reader cannot see: $B' \cap C' = (B \cup C)'$ (De Morgan), so the
   top is the part of $A$ outside $B \cup C$; then $P(A) - P(A \cap (B \cup C))$ by the split
   of part (b). The sentence after it gives De Morgan's law to the bottom only. Fix: "By De
   Morgan's law, not $B$ and not $C$ is outside $B \cup C$. So the top is the part of $A$
   outside it, all of $A$ less the first case's top, as in part (b); the bottom is
   everything outside the first case's bottom."

4. **The demo's tap targets are 37.6 px tall at 320 wide** (E; demo code, `ROWH = 46`). The
   visuals skill asks for a hit area of at least 44 by 44 px for every control. At 375 they
   are 45 px. Fix: `ROWH = 54` (44.2 px at 320) and the canvas height to 304 + 5 x 54 = 574
   (`size=340x574`); or drop to eight cases.

5. **Two different "four steps" in one post** (D; line 242 against line 13). Line 13 gives
   the method as the four steps of post 03; line 242 says "The last step of the method,
   using the formula, then takes four steps". A reader has to hold step 4 of four as
   having four steps. Fix: "With three events, using the formula is itself done in order:
   write the definition, work out the top, work out the bottom, divide."

## Suggestions

6. **The answer to "how does the union turn into an intersection" (exchange 9) is right,
   placed where the doubt arises, and could be one step plainer** (D; lines 267 to 278).
   The post says in words that the addition rule "adds the two pieces and takes away their
   overlap once", then jumps to the substituted result. The step this reader got stuck on
   is the match between the rule and the result. The chat's device (name the pieces, write
   the rule, substitute) shows it in one line. Fix: before the substituted display, add
   $P(X \cup Y) = P(X) + P(Y) - P(X \cap Y)$ with $X = A \cap B$, $Y = A \cap C$. Then the
   paragraph at line 278 can lose its last sentence (finding 15b).

7. **The table for "cannot pass 1" (exchange 10) is right but cannot be recomputed from the
   page** (D; lines 362 to 371). Entries such as "1 - 1 - 1 + 1" do not say which term each
   1 comes from, and the bottom is given only in words. The answer is otherwise plain,
   complete and well placed (straight after the long form, with the general reason linked
   to post 01, not repeated). Fix: head the columns by term, as in the recomputed table
   above (four narrow columns fit at 320 if the region names are short), and add one
   sentence that regions outside $A$ enter no term.

8. **The answer to the demo's prediction is on screen while the reader is asked to
   predict** (D; line 616). At 375, the paragraph "No sport, given no cricket, is 20/53..."
   sits directly under the buttons and shows in the same screen as the demo. Fix: put it in
   an aside labelled `**Answers.**`, so it stays closed until tapped, or move it to Test
   yourself.

9. **The demo picks a case on `touchstart` and blocks scrolling there** (demo code, `press`).
   The ten buttons fill about 225 px of an 812 px screen at 375. A reader who starts a swipe
   on them changes the case and the page does not scroll. The skill allows a touch to block
   scrolling on a control, so this is within the rule, but a `click` listener alone would
   be simpler and kinder: the canvas already has `touch-action: manipulation`, so a tap
   gives a click with no delay, a swipe scrolls, and the copied-mouse-event code can go.

10. **The cross-hatched centre is half hidden** (`union` panel 1). The background boxes
    behind the labels 10, 9 and 10 cover 52, 52 and 47 percent of the three hatched regions
    (measured). In light at 375 the crossing shows at the corners of the centre; in dark at
    320 the hatching is barely visible. Fix: drop the three `union-back` boxes and give the
    labels a halo (`paint-order: stroke; stroke: var(--bg)`), as post 02's `sports` figure
    does.

11. **The 100 students arrive with no link to post 02, where the reader first met them, and
    the two posts draw them differently** (F; line 233). Post 02 introduces "another group
    of 100 students" with the same eight counts and computes P(A) = 47, P(C) = 38 and
    P(B and C) = 17 (post 02 line 116); line 240 here repeats two of those sums. The
    arrangement matches (A top left, B top right, C below), and every count matches.
    Differences: post 02 writes "20" in the bottom left corner with no "S", post 04 writes
    it in the bottom right beside "S" at the left; post 02 uses grey hatching for a step of
    the chain and a solid accent centre, post 04 uses accent hatching for the pieces of a
    union and a light accent fill for the top. Each post's caption says what its marks
    mean, so nothing is wrong. Fix: "The 100 students of [The multiplication rule](...)" at
    line 233, and put the 20 in the same corner in both posts.

12. **The distributive law is now taught twice in the week** (F). Post 06 (committed) states
    it in full with the same multiplication analogy (post 06 line 107). Post 04 now comes
    first. Fix: in post 06, a link back to post 04 in place of the restated analogy (another
    agent's file), or here, a link forward. With finding 1 the two posts would at least
    use one name.

13. **Two of the three cases end without the answer in words** (D; lines 311 and 342). Line
    26 says each answer is put into a sentence after; case 1 does ("Of the 62 students who
    play football or tennis, 29 play cricket"), cases 2 and 3 do not. If words allow: "Of
    the 59 students who play no football, 32 play no cricket" and "Of the 38 who play
    neither, 18 play cricket".

14. **The demo follows the theme; the Atelier says demos do not** (E). `atelier/04-blocks.md`
    line 73: "The canvas stays dark in both themes, because demos choose their colours for a
    dark canvas." This demo paints over the dark canvas with the page's `--bg`, as week 5
    post 03's demo does. The CLAUDE.md rule is that when code and Atelier disagree one of
    them is a bug. This is the owner's call: either a note in the Atelier that a demo may
    read the page's tokens and follow the theme, or these demos go back to a dark canvas.

15. **Length.** Counting prose with inline maths, tables and Test yourself, and leaving out
    display maths, code and link addresses, the post went from 2,615 words (HEAD) to 3,547;
    the new section is about 800 of them. (The caller's figure of 3,100 to 3,200 counts
    differently; the difference between versions is what matters.) Sentences that can go
    with no loss of content:
    - a. Line 324: "Both numbers come from the first case." Line 331 says it again.
    - b. Line 278, last sentence: "The intersections in the answer are the two pieces and
      their overlap." It repeats line 267 (and finding 6 makes it unneeded).
    - c. Line 371: "The terms are many because the base probabilities overlap: the minus
      signs take away what was counted twice, and the plus sign puts back what was taken
      away too often." The table shows it, and line 358 already explains the plus sign.
    - d. Line 380, first sentence: "In the demo, tap a case to see its top filled, its
      condition dashed, and the two counts with their quotient." It narrates what the demo
      shows; keep the prediction question.
    - e. Line 242: the worked "$P(A \mid B) = 0.20 / 0.41 \approx 0.488$" clause; the `cases`
      figure shows the same case with its regions. Keep "When the top and the bottom are
      base probabilities the work ends at once."
    - f. Line 240: keep one of the two worked sums (the other is in post 02 and under the
      figure).
    - g. Line 629, the bullet "However long the expression, in regions the top is a part of
      the bottom." Post 01's "What to remember" has it.
    Together about 120 to 150 words. That does not bring the post back near 2,600.

16. **If it stays one post, the title no longer says what it holds.** The description was
    updated for three events; the title still ends "a subset and two credit cards".

## One post or two

Two posts would read better.

The first half of this post works two-event problems given as probabilities: a subset,
then four questions on two cards. The new section changes the data (counts, not
probabilities), the number of events, the tools (distributive law, De Morgan's law) and the
question (how far the method stretches, and why it stays under 1). It has its own figure
set, its own demo, and only one Test yourself question. Cutting the sentences in finding 15
still leaves the post around 500 words over its limit, and the remaining words are the
answers to the two points where the reader got stuck, which should stay.

- **Post 04** would go back to what was checked and approved in shape: opening and method,
  example 2, example 3 (a) to (d), the table of answers, independence; its old Test
  question 5 (sketch P(B given A or B) in example 3) restored. About 2,600 words.
- **A new post, "Conditional probability with three events"** would hold: the 100 students
  (linked to post 02), the four steps of using the formula, the three cases with their
  figures, why the long form stays between 0 and 1 (linked to post 01), the `cases` figure
  and the demo, three "What to remember" lines, and a Test yourself of its own (the current
  question 5, plus a draw-it and a find-the-error question, such as a top that is not part
  of its bottom). About 1,000 to 1,200 words with a short opening.

Where it goes: as `08-...` at the end of the week it needs no renaming of 05 to 07, and by
then post 06 has taught the distributive law, so the new post can link to it rather than
teach it again (finding 12). Right after 04 suits the reading order better but means
renaming 05, 06 and 07 and every link to them. Either way the reader of post 04 gets one
line at its end pointing to the new post.

## Sections

- A. Facts: every number, region, fill, outline and demo case is right; findings 3 and 7.
- B. Missing: the brief's list for 04 is covered (intersection, union and complement
  conditions; the four steps; why distribution comes first; why the result cannot pass 1;
  a pick-a-case demo). Finding 13.
- C. Order of terms: finding 1. De Morgan's law is named after its statement, which is fine.
- D. The reader: findings 2, 3, 5, 6, 7, 8.
- E. Site rules: front matter four fields; tokens only in figures and the demo; no dashes;
  no mention of the lecture, the chat or any person; links use the week's file names.
  Findings 4 and 14.
- F. Overlap: findings 11 and 12. The reference to post 01 for "never above 1" is one
  sentence and a link, not a repeat.

## Unsure

- Touch was tested with synthetic touch events in Chromium's mobile emulation only, not
  with a finger or on iOS Safari.
- The canvas buttons cannot be reached by keyboard or a screen reader (the canvas has one
  label, "Demo: Pick a case"). The static `cases` figure carries the same content, so I left
  it out of the findings.
- The `recipe` caption says the last panel of every Venn figure marks its question the
  same way; `sports` has no question and no marks. Too small to report.
- The demo's fill is 28 percent accent, the figures' 20 percent. They look alike on screen.

## Fixes applied

Applied by a fixing agent on 2026-12-13. The three-event section stays in post 04, in one
piece under its `##` heading, as the owner has not decided on a split. It leans on the rest
of the post only for the method's name and the dash for a complement, which a one-line
reminder would replace; the reference to "part (b)" that finding 3 proposed was written
without it, so the section can be lifted out whole.

1. Applied. "Distribution" is "the distributive law" everywhere (the union case, the
   sentence after the substituted display, "What to remember", Test 5 answer). The
   multiplication analogy now comes in the sentence that first names the law.
2. Applied. The Java line now says `a` is true when the student plays cricket, `b` football
   and `c` tennis.
3. Applied, reworded: "By De Morgan's law, not B and not C is outside B or C:
   B' and C' = (B or C)'. So the top is the part of A outside B or C: all of A less the part
   inside, which is the first case's top." No reference to part (b), so the section stands
   alone.
4. Applied. Buttons 54 units tall in rows of 60 (`BH = 54`, `ROWH = 60`), canvas
   `size=340x604`. Measured in Firefox: at 320 wide the canvas is 278 px and each visible
   button 44.2 px tall and 129 px wide; at 375, 52.9 px by 155 px. No sideways scroll at
   either width. All ten cases tapped at 320 and 375, light and dark: each picks its own
   button and gives the right top, bottom and value (same table as above); taps at the top
   and bottom edge of each button land on that button. `check-cases.js`: 10 cases, 0 wrong.
5. Applied as proposed: "With three events, using the formula is itself done in order:
   write the definition, work out the top, work out the bottom, divide."
6. Applied. With X = A and B, Y = A and C, the rule P(X or Y) = P(X) + P(Y) - P(X and Y)
   stands as its own display before the substituted one, and 15b is cut.
7. Applied in a two-column form, since the week's rule allows at most four narrow columns at
   320 and one column per term would need five or six. Each entry now runs through the four
   terms in a stated order, with a 0 where the region is outside a term
   ("1 - 1 - 0 + 0 = 0"). Added: regions outside A enter no term; and the bottom worked the
   same way in one sentence (a region in one of B and C gives 1 - 1, in both 1 - 1 - 1 + 1,
   and no sport and only cricket are left at 1).
8. Applied. The answer to the prediction is in an aside labelled **Answers.**, closed until
   tapped.
9. Applied. The demo listens for `click` only; the touch and copied-mouse code is gone.
   The canvas has `touch-action: manipulation` (global.css), so a tap gives a click at once
   and a swipe that starts on the buttons scrolls the page.
10. Applied. The three `union-back` boxes are gone; the labels 10, 9 and 10 in panel 1 have
    a halo (`paint-order: stroke; stroke: var(--bg)`), as post 02 does. The cross-hatching
    now shows round them in dark at 320.
11. Link applied: the section opens with "The example is the 100 students of The
    multiplication rule". Moving the 20 declined: every Venn figure in post 04, two-event
    ones included, writes S in the bottom-left corner, so putting the 20 there means moving
    S in five figures and the demo and breaking the post's own convention, and post 02 is
    another agent's file. Each caption says what its marks mean.
12. Applied here as a forward link: "The same law cuts an event into pieces in The law of
    total probability." Post 06 is not mine to edit; with finding 1 both posts now use one
    name.
13. Applied: "Of the 59 students who play no football, 32 play no cricket." and "Of the 38
    students who play neither football nor tennis, 18 play cricket."
14. Not acted on: the owner's call (an Atelier note, or a dark canvas again). The demo still
    follows the theme.
15. Applied: a, b, c, d, e (kept "as for P(A given B)" so the sentence still names a case,
    with no number), f (kept the P(A) sum), g.
16. Applied. Title: "[Draft] Conditional probability with Venn regions: a subset, two credit
    cards and three sports".

Word counts (prose with inline maths, tables and Test yourself; no display maths, code or
link addresses): three-event section 761 (691 before these fixes), the rest 2,404 (2,414
before). The section grew by the additions findings 3, 6, 7, 11, 12 and 13 ask for, less the
cuts of finding 15.

Checks: figure-check, no "!" lines; plain-writing check, one hit (a question in Test
yourself, fine); `figure-geometry.js` in Firefox, no problems at 375 and 320, light and dark;
`npm test` 27 of 27 pass. Seen but outside these findings: at 320 the displays in example 3
(b) and (c) are 4 px wider than their box (256 against 252); the page does not scroll
sideways.
