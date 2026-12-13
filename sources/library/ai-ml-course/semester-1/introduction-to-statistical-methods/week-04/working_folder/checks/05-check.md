# Check of 05-conditional-independence.md

Checked against `transcript.md` 01:33:25 to 01:56:40, `slides.md` slides 18 to 24, the
post's section of `topic-map.md`, and the writer brief. Line numbers are those of the post.
Browser check at 320 by 700 (light).

## What was recomputed, and holds

- **Storm table, all 100 days (figure `storm`, line 15).** Rows 12 + 20 = 32 and 3 + 65 = 68;
  columns 12 + 3 = 15 and 20 + 65 = 85; 32 + 68 = 100. P(thunder) = 15/100 = 0.15,
  P(thunder | rain) = 12/32 = 0.375, P(thunder | no rain) = 3/68 = 0.044. Plain independence
  fails, as the post says.
- **Lightning days (figure `lightning`, line 22).** 12 + 4 = 16, 3 + 1 = 4, 15 + 5 = 20.
  P(thunder | rain, lightning) = 12/16 = 0.75, P(thunder | no rain, lightning) = 3/4 = 0.75,
  P(thunder | lightning) = 15/20 = 0.75.
- **Days without lightning (implied).** 100 - 20 = 80 days: rainy 32 - 16 = 16, dry
  68 - 4 = 64, thunder 15 - 15 = 0. So P(thunder | rain, no lightning) = 0/16,
  P(thunder | no rain, no lightning) = 0/64, P(thunder | no lightning) = 0/80, all 0. No
  thunder on these days also agrees with the first table: rain and no thunder 4 + 16 = 20,
  no rain and no thunder 1 + 64 = 65. Conditional independence holds at all eight
  combinations of thunder, rain and lightning (the "no thunder" ones follow as 1 minus).
- **Figure `settings`.** With 8, 12 and 16 rainy lightning days and the 16 rainy days without
  lightning kept: 6/24 = 0.25, 9/28 = 0.3214, 12/32 = 0.375; 6/8 = 9/12 = 12/16 = 0.75.
  Thunder stays at 15 days in every panel, so 0.15 is the right reference tick. Bar widths
  (scale 16 to 284) are 67, 86.1, 100.5 and 201; the ticks at 0.15, 0.5 and 0.75 sit at 56.2,
  150 and 217. All right. Even at 8 rainy lightning days, rain still raises lightning
  (8/24 against 12/76), so "stays above 0.15" is true.
- **Two coins (lines 74 to 84).** P(B | C) = (1/4)/(1/2) = 1/2, P(B | A, C) = 1. Right. The
  week 3 map (post 02) uses the same three events for pairwise against mutual independence,
  so the back-reference at line 84 matches the plan.
- **Proof (figures `proof`, `proofend`).** Each step agrees with slide 22 and the transcript
  at 01:46:38 to 01:48:35: A = X1, B = X2 and Y; then A = X2, B = Y; the two P(X2, Y) cancel;
  the left side with A = X1 and X2, B = Y. The struck-through text renders (computed style
  `line-through`). The condition P(X2 and Y) > 0 is stated (line 119).
- **n features (lines 151 to 170).** The chain is right and the stated assumption (each
  feature conditionally independent of the others taken together, given Y) is enough for
  every factor to shrink to P(Xj | Y).
- **15 against 7 (line 174).** 2(2^3 - 1) + 1 = 15 and 2 x 3 + 1 = 7, matching slide 23's
  formulas, and both include the 1 for P(Y), as the sentence says ("P(X1, X2, X3 | Y) and
  P(Y)").
- **Test yourself.** Q1: 3/6 = 2/4 = 5/10 = 0.5. Q4: 0.6 x 0.4 x 0.5 = 0.12. Q5: P(B | D) =
  (2/4)/(3/4) = 2/3, P(B | A, D) = (1/4)/(2/4) = 1/2. All right.
- **Links.** Every link uses a file name from the writer brief. The three that do not resolve
  yet are the week 3 posts 01 and 02 and week 5 post 01, as expected. The ML and MFML targets
  exist and hold what the post says they hold (Gaussian Naive Bayes in ml/week-03/02,
  redundant feature and Naive Bayes in ml/week-01/05, confounder in ml/week-01/02,
  dependent variable in ml/week-03/09, parameter in ml/week-02/05).

## Must fix

1. **A formula block runs past the screen at 320 (lines 52 to 59).** The thunder and flu
   block is 259 px wide in a 252 px box, so it scrolls sideways; the brief says `$$` blocks
   must not. Every other block and every inline formula fits. Fix: break the longest line,
   for example `&P(\text{Thunder} \mid \\ &\qquad \text{Rain}, \text{Lightning})`, or split
   the block in two with the condition on its own line.

2. **A comma before the bar is never read (line 29 against lines 113 and 126).** Line 29
   says "a comma after the bar means 'and'". From line 113 the post writes
   $P(X_1, X_2 \mid Y)$, where the comma is before the bar, and the prose never says it also
   means "and" (only the `proof` caption does). This is the point made at 01:38:41: the
   intersection moves from the condition to the left of the bar. Fix: at line 29 say "A comma
   on either side of the bar means 'and'", or add one sentence before the rule at line 112:
   "$P(X_1, X_2 \mid Y)$ is the chance of $X_1$ and $X_2$ together, given $Y$."

## Suggestions

3. **The eight-combination claim leans on counts the reader is not shown (line 40).** "Without
   lightning it is 0 on both" needs the 80 days split as 16 rainy and 64 dry, which no figure
   or sentence gives (they can be worked out from the two tables). Fix: add "(16 rainy days
   and 64 dry, none with thunder)" at line 25 or 40.

4. **"Keeps everything else" is not quite what the figure does (line 63).** Moving lightning
   days between rainy and dry changes the number of rainy days (24, 28, 32). The caption is
   exact; the sentence is not. Fix: "keeps the thunder counts and the 80 days without
   lightning".

5. **"Used most for text" overstates slide 18 (line 7).** The slide says text classification is
   one important application, where Naive Bayes is among the most effective methods. Fix:
   "and it works well on text, where each word is a feature".

6. **"The course now has three ideas called independence" (line 209).** Close to the rule
   against mentioning the course. Fix: "Three ideas in these notes are called independence."

7. **The lecturer's last answer has one point not carried (01:54:05).** Without an area
   column, length and breadth are both needed to say anything about price; with it, area
   alone is enough. One clause after line 178 would carry it, for example "without an area
   column, the price needs both length and breadth".

8. **RHS and LHS in the proof figures are not spelled out.** The prose says "right side" and
   "left side". Fix: write "right side =" and "left side =" in the figures, or add "(RHS)" and
   "(LHS)" once at line 119 and 126.

9. **The grid sentence could be read as 36 cells in all (line 174).** Post 04's grid holds both
   classes in its 36 cells (14 filled, 22 empty); the sentence says a probability is needed
   for every combination "in each class", that is 36 per class. Fix: "36 cells for each
   class". Nothing more is needed.

## The items asked about

- **01:33:25 note left implicit.** The remark is that conditional independence "will be
  studied in detail", plus the reason (the cost falls a lot). The reason is in the opening
  paragraph and in "Why assume it"; the promise is about the lecture's own plan and the post
  does the studying. Nothing of substance is lost.
- **01:45:12 request left implicit.** The request for a blank slide is only why the proof was
  written a second time. The post gives the proof once, in step panels, and handles 01:44:56
  ("explain the last step again") by giving the left side its own panel and asking the reader
  to write it first (line 126). Nothing of substance is lost.
- **Grid counts 71 against 13 left out.** Recomputed: 3 x 3 x 2 x 2 = 36 combinations;
  2 x (36 - 1) + 1 = 71 without, 2 x ((3 - 1) + (3 - 1) + (2 - 1) + (2 - 1)) + 1 = 13 with. They
  were optional in the map ("if the owner wants"), and the owner's decision for this week is
  15 against 7 with no derivation, the count left to week 5 post 01. Giving 71 and 13 without
  the derivation would add a second unexplained pair of numbers. Leaving them out loses
  nothing of substance; week 5 post 01 is the natural place for them.

## Sections with nothing to report

- C (order of terms): clean. Random variable, comma, product sign, parameter, confounder,
  redundant feature, dependent variable and ham are each explained or reminded with a link
  where they first appear.
- E (site rules): four front matter fields; no colour, size or font written in a figure; no
  drawing with characters; no `text` blocks; no names or quotes. Only items 1 and 6.
- F (overlap): post 04 shows the grid and the empty cells; this post refers to it and does not
  redraw it. No overlap at length.

## Unsure

- The storm counts give thunder on only 15 of 20 lightning days. Physically, lightning always
  makes thunder, though it is not always heard; a reader who knows this may stumble. The
  0.75 is what makes the example more than trivial, so the counts can stay; "thunder heard"
  in the table header would settle it. I did not count this as a fault.
- Line 84 relies on week 3 post 02 using the same three coin events. The week 3 map says it
  will; the post does not exist yet to confirm.
- The prose runs to about 2,600 words with captions, a little over the 2,500 aimed for. I did
  not find a paragraph that could go without loss.

## Fixes applied

Each finding was checked against `transcript.md` and `slides.md` before the change.

1. **Formula block at 320.** Measured line by line: the line that overflowed was the
   indented `= P(Thunder | Lightning)` (right edge 257 px in a 252 px box), not the first
   line, so splitting the first line did not help (tried, still 259). Fix: the two `=` lines
   are indented with `\quad` in place of `\qquad`, and a small gap (`\\[6pt]`) separates
   the two examples. Widest line now 247 px in 252; no `$$` block overflows at 320 or 375.
2. **Comma before the bar.** The definition paragraph now says a comma on either side of the
   bar means "and", with $P(X, Y \mid Z)$ read as the chance of $X$ and $Y$ together, given
   $Z$. One sentence added before the two-feature rule: the "and" now sits on the left of
   the bar, with $P(X_1, X_2 \mid Y)$ read out (transcript 01:38:41).
3. **Days without lightning.** Added "(16 rainy days and 64 dry, none with thunder)" where
   the 80 days are first described.
4. **"Keeps everything else".** Now "keeps the thunder counts and the 80 days without
   lightning".
5. **Text classification.** Now "it works well on text, where each word is a feature"
   (slide 18: one important application).
6. **"The course now has".** Now "Three ideas in these notes are called independence."
7. **Last answer on house prices.** Added "Without an area column, the price would need both
   the length and the breadth." (transcript 01:54:05).
8. **RHS and LHS.** Spelled out in the prose: "the right side (RHS in the figures)" and "the
   left side (LHS)". Figures unchanged.
9. **36 cells.** Applied in substance, not in the wording proposed. Post 04's grid is one grid
   of 36 cells shared by both classes, so "36 cells for each class" would misdescribe it.
   The sentence now keeps "most of the 36 cells empty" and adds "and each class needs its
   own probability for all 36".

Checks after the fixes: figure-check has no "!" lines (the "?" lines are as before);
plain-writing check flags only the questions in Test yourself; no em or en dashes; the
figure geometry script finds no problems at 375 by 812 and 320 by 700, light and dark; the
page has no sideways scroll at either width. `npm test` fails only "every link leads
somewhere", and for this post only on links to week 3 posts 01 and 02 and week 5 post 01,
which are not written yet.
