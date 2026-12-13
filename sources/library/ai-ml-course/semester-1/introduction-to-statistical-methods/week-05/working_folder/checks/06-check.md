# Check of 06-probability-distributions-and-expected-value.md

Line numbers are lines of the post file. Sources are in this working folder.

## Numbers recomputed

All correct:

- Driving test (slide 33): f(1) = 3/6 = 1/2, f(2) = 2/6 = 1/3, f(3) = 1/6. They add to (3 + 2 + 1)/6 = 1. P(X ≤ 2) = 1/2 + 1/3 = 5/6 (line 39).
- The three functions (line 44, figure `checks`): (4 − x)/6 gives 1/2, 1/3, 1/6 and is valid. (4 − x)/5 gives 3/5, 2/5, 1/5, which add to 6/5. (5 − 2x)/3 gives 1, 1/3, −1/3, which add to 1 but f(3) < 0.
- Die: 21/6 = 3.5. The line at x = 150 in figure `die` is at 3.5 on the axis (faces 43.33 apart, starting at 41.67).
- Driving test E(X): 3/6 + 4/6 + 3/6 = 10/6 = 5/3 ≈ 1.67, against a plain average of 2. In figures `drive` and `twelve`, x = 123.33 is 5/3 (1 at x = 70, 80 units per step).
- Twelve students: 6, 4 and 2 make 12. 6·1 + 4·2 + 2·3 = 20, and 20/12 = 5/3. The shares 6/12, 4/12 and 2/12 are 1/2, 1/3 and 1/6. There are 12 dots, in stacks of 6, 4 and 2 over the right ticks.
- Bar heights: in `forms`, 120, 80 and 40 for 1/2, 1/3 and 1/6. In `drive` and `twelve`, 80, 53.33 and 26.67. In `die`, 40 each.
- Test yourself:
  - Q1: valid; E(X) = 30/10 = 3.
  - Q2: 1/4, 1/2, 1/4; E(X) = 1.
  - Q3: 0.5 + 0.6 + 2 = 3.1. The wrong version, 13/3, is about 4.33.
  - Q4: matches the coffee data in week-01/02-the-mean (4, 7, 6, 3 people). 0.2, 0.35, 0.3, 0.15; E(X) = 1.4 = 28/20.
  - Q5: both answers give 2.5.
  - Q6: correct.
- The axiom numbers on line 62 match week-02/05: axiom 1 is P(S) = 1, axiom 2 is 0 ≤ P(E) ≤ 1, axiom 3 is additivity.
- Facts in linked posts that the post quotes, all checked: 39.6 minutes, the ruler that balances at the mean, Σfx / N, the Bernoulli entry on the week 1 page, the score-as-average sentence in ml/week-02/07, and the anchor `#three-kinds-of-target-a-class-a-number-a-probability`. The ml "expected value" testing sense is real in both linked ml posts.

## The demo, "Drag the probabilities"

Code (lines 156 to 314): `setBar` clamps the dragged value v to [0, 1]. It then scales every other bar by (1 − v)/rest. If the other bars all sit at 0, it shares 1 − v equally among them. So the total is always v + (1 − v) = 1, and no bar goes below 0. `expected()` is Σ (i + 1)·p[i]. The line and the triangle are drawn at `X(e)`, on the same scale as the bar centres.

Tried in the in-app browser at 375 wide (touch emulation, mouse drags):

| Setting | Shown | Worked by hand |
| --- | --- | --- |
| start, driving test | 0.50, 0.33, 0.17, E(X) = 1.67 | 1.67 |
| bar 3 dragged to 0.78 | 0.13, 0.09, 0.78, E(X) = 2.64 | 0.132 + 0.176 + 2.34 ≈ 2.65; shown value right for p3 ≈ 0.7797 |
| bar 1 dragged to the top | 1.00, 0.00, 0.00, E(X) = 1.00 | 1 |
| die button | six bars at 0.17, E(X) = 3.50 | 3.5 |
| die, bar 6 dragged to 0.50 | 0.10 × 5, 0.50, E(X) = 4.51 | 1.5 × 0.996 + 6 × 0.502 ≈ 4.51 |

In every case the line sat at the stated value. There was no sideways scroll at 375 or 320. Page reloads from other agents' saves interrupted the session twice, but the demo always restarted cleanly.

Before scripts run, the site shows the demo's code (the playground script hides it). The paragraph at line 154 and the `twelve` figure just above it carry the idea, so the page makes sense without scripts. The last sentence after the demo (line 316) mentions a "die button" that a reader without scripts does not see (suggestion 9).

## Must fix

1. **Figure `checks`, row (c), contradicts its caption and the prose (lines 46 to 49, 418 to 424).** The caption says each function's values are "laid end to end against the dashed line at 1" and that in (c) "the values add to exactly 1". As drawn, (c) has 1 and 1/3 laid end to end from 0 to 4/3 (x = 64 to 264), past the dashed line at 1. The −1/3 is a separate accent block left of 0 (x = 14 to 64). At 375 the row looks the same as row (b), which overflows: a bar running past the line with an accent block at one end. A reader who checks the picture sees (c) failing the sum test, which is the opposite of the point being made. Fix: draw the −1/3 as a step back from 4/3 to 1 (for example an accent segment from x = 214 to 264 on a thin second lane under the row, marked as going left), so the row visibly ends on the dashed line. Or draw (c) as the signed values on a number line. Keep the "f(3) < 0" label.
2. **"Middle value" means two different things (lines 88, 120, 148).** Line 88 says the mean "locates its middle, or average, value". Lines 120 and 148 then use "the middle value, 2" for the plain middle of 1, 2, 3, which is not the mean: the point of that section is that E(X) = 5/3 sits left of it. Week 1 also keeps "middle" for the median, and the driving test's median is 1, not 5/3. Fix: on line 88, write "locates its centre, the point where it balances". The slide's own word was "roughly".

## Suggestions

1. **Overlap with post 05: capital X and small x (lines 318 to 326).** Post 05 already says it, almost word for word. Line 35 has "A random variable is written with a capital letter, usually X, and a value it takes with the small letter, x. So X = x reads 'X takes the value x'". The What to remember bullet adds "Capital X is the random variable and small x a value it takes", and lines 88 to 99 explain X = x as an event. Post 06's section spends its first three sentences on the same explanation. The new content is that E(X) is one number named by neither letter, and the formula written with P(X = x). Fix: replace the first three sentences with a one-line reminder linking to `05-random-variables/#what-x--1-means` (or the post), and keep the E(X) part and the formula. The What to remember bullet on line 338 can then drop "Capital X is the random variable, small x a value of it" and keep "E(X) is a number".
2. **Overlap with post 05: why the probabilities add to 1 (line 62).** Post 05, line 101, already gives the argument: the events X = x share no outcome and cover every outcome, so the probabilities add to 1. It links forward to this post for the condition. Post 06 repeats the argument and adds the axioms. Fix: open line 62 with "As [Random variables](…/05-random-variables/) showed, the events X = 1, X = 2, X = 3 share no outcome and cover the sample space", then give only the axiom steps.
3. **Notation mismatch with post 05: p(x) against f(x) (line 19).** Post 05 (line 77) introduces the distribution "written P(X = x) or p(x)", and the writer brief lists those two forms. Post 06 switches to f(x) and calls p(x) something "some books write". A reader coming from 05 meets a new letter with no bridge. Fix: on line 19, write "Here, as in most books, it is written f(x); [Random variables] wrote p(x), which means the same."
4. **Link the sum of two dice to post 05 (line 78).** Post 05's section "The sum of two dice" draws exactly this non-uniform distribution, with its 36-cell grid, bars and demo. Line 78 links only to week-02/06, Example 2. Add the post 05 link. The same goes for line 84, "The normal and t distributions are continuous": add a link to post 05's "Discrete and continuous".
5. **Repeated formula in "The expected value and the plain average" (lines 129 to 146).** The weighted-sum idea appears three times in a row: in the table, then in the aligned `$$` block ("data: Σ x n_x / N"), then in prose again on line 146 ("The average of N observations is Σ x · n_x/N, each value times the share…"). Cut the sentence on line 146 that restates the formula, and go straight to the law of large numbers. This also helps the length (point 10).
6. **The table's last row (line 135).** The row label "Driving test | 20/12 | 5/3" does not say what the numbers are. Rename it "Centre, driving test" or "Mean, driving test".
7. **Slide 34's other lines (line 328).** The map, under "Smaller items to carry", says slide 34's E(X/Y) ≠ E(X)/E(Y) and E(XY) ≠ E(X)E(Y) (unless independent) are "named in heading 9 only". The post names only E(aX) and E(X + b). Add a short clause naming the other two as rules met later, or confirm with the owner that they can be left out.
8. **Demo: the rounded bar labels can disagree with "sum 1.00".** On the die setting, six labels of 0.17 add to 1.02, while the header says "sum 1.00". On the driving test, 0.50, 0.33 and 0.17 happen to add up. A reader who adds the labels may doubt the demo. Fix: add the note "(labels rounded)" to the header, or show three decimals.
9. **Demo: the mode button stays filled after a drag.** After a bar is dragged, "driving test" (or "die") stays highlighted though the bars are no longer that distribution. Fix: set `mode = ''` inside `move`/`press` when a bar is dragged.
10. **Demo: the E(X) line strikes through a label.** When a bar holds all the weight, the line (drawn from y = 56) runs through that bar's "1.00" label. Seen at 375. Fix: start the line at about y = 50 and draw the label on a small `OFF`-filled box, or stop the line at the bar's top minus 18.
11. **Length.** Prose and formulas outside code come to about 3,000 words, Test yourself included. The brief aims for 2,000 to 2,500. Points 1, 2 and 5 above remove about 200 words without losing content.
12. **Line 36, adding P(X = 1) and P(X = 2).** "These two events share no outcome, so their probabilities add" uses axiom 3 (mutually exclusive events add) one section before the axioms are named on line 62. Add "([the addition rule](…/week-02/05-three-definitions-of-probability/))" or move the sentence after "The two conditions".

## By area

- **A. Facts.** Every number is correct, as is the demo arithmetic. The only problems are figure `checks` row (c) and "middle value" (must fix 1 and 2).
- **B. Missing.** Every kept question is answered. 01:50:41 is answered on line 34, 01:52:57 in "Where a distribution comes from", 01:58:34 and 01:59:05 in "Small x and capital X". The two corrections on the map are carried: "average, mean and expectation are the same" (line 120) and "probability distribution function" (line 19). Slide 30's "table, graph or equation" and "once known, other events follow" are both in. Only slide 34's last two lines are missing (suggestion 7).
- **C. Order of terms.** Clean, apart from suggestion 12. pmf, distribution function, Bernoulli, uniform and law of large numbers are each explained or linked where they first appear. The opening paragraph uses "expected value" before it is defined, which suits a whole-picture opener.
- **D. The reader.** Clean, apart from the repetition in suggestion 5. Line 19 packs four names into one paragraph (probability function, pmf, probability distribution function, distribution function), but the map asks for that correction.
- **E. Site rules.** Clean:
  - three front matter fields;
  - figures use tokens only;
  - no `text` blocks;
  - no tall formula inside a sentence;
  - no mention of lecture, class, slides or exam;
  - every week 5 link uses a listed file name.

  The demo's hex colours and `px` fonts follow the site's other canvas demos (the "Colours chosen for the dark canvas" pattern in MFML weeks 1 to 3 and in post 05).
- **F. Overlap.** With post 05, see suggestions 1 to 4. The other posts of the week (01 to 04, on Naive Bayes) do not overlap.

## The three sections with no figure

- **The discrete uniform distribution (lines 68 to 80).** It needs no figure of its own. The die figure two sections later draws six equal bars, and line 78 points to it ("and again below") and to ml/week-02/07. The one contrast it states, that the sum of two dice is not uniform, is drawn in post 05: link to it rather than draw it again (suggestion 4).
- **Where a distribution comes from (line 84).** It does not need a figure. It names four families that come later. Drawing their shapes now would teach shapes the reader cannot use yet, and the week 1 page lists them already.
- **Small x and capital X (lines 318 to 326).** It does not need a figure. Post 05's `rvdist` figure already draws X (outcome to number) against P(X = x). If the section is cut to a reminder (suggestion 1), the link carries the picture.

## Unsure

- Whether "Both come in week 6" (line 328), and "later in the course" with "the third module on the week 1 page" (lines 19 and 84), count as course administration. They read as forward references, and the week 1 page itself talks this way, so I did not report them.
- Line 66, "A common task is to be handed a formula … and asked whether it is a probability function", is the exam remark at 01:51:55 with the exam taken out. It seems acceptable.
- The map says the die's distribution should be linked to ml/week-02/07 and not redrawn (heading 3). The post links it and also draws the die in figure `die`, as the map's own Visuals line asks. I took the Visuals line as the later decision.
- I could not test a real finger drag. The emulated phone received mouse events, and the touch code path (`touchstart`, `touchmove` and `preventDefault` on the canvas) was read, not run. It matches post 05's demo, which uses the same pattern.

## Fixes applied

Each finding was checked against `slides.md` (slide 34), `topic-map.md` (post 06 section) and post 05 before the change.

### Must fix

1. Applied. Figure `checks`, row (c): the block left of 0 is gone. The values 1 and 1/3 run from 0 to 4/3, and the −1/3 is now an accent arrow on a lane under the row, pointing left from 4/3 back to the dashed line at 1, labelled "−1/3". The dashed line runs down through the lane, so the row visibly ends on 1. viewBox 300x186 to 300x196. Caption and aria-label rewritten to say what is drawn. Checked at 375 and 320, light and dark.
2. Applied. Line 88 now reads "locates its centre, the point where it balances". "Middle value" is left only for the plain middle, 2.

### Suggestions

1. Applied. "Small x and capital X" opens with a one-line reminder linking to post 05 (`#a-number-for-every-outcome`, where the capital and small letters are introduced) and keeps the E(X) part and the formula with P(X = x). The What to remember bullet now reads "E(X) is one number, a property of the whole distribution: neither the random variable X nor a value x", which keeps the answer to the 01:59:05 mix-up.
2. Applied. The axiom paragraph now says "As Random variables showed, these events share no outcome and together cover the sample space" (link to `#what-x--1-means`) and then gives only the axiom steps.
3. Applied, worded without "as in most books" (a claim not checked): "It is the p(x) of Random variables under its other common letter: f(x) and p(x) mean the same." Link to post 05's `#a-random-variable-and-its-distribution`, where p(x) is introduced.
4. Applied. Line 78 links post 05's "The sum of two dice" beside week 2's Example 2; "continuous" on line 84 links post 05's "Discrete and continuous".
5. Applied. The sentence restating Σ x · n_x/N is cut; the law of large numbers sentence now names the share n_x/N directly.
6. Applied. Row renamed "Centre, driving test" (fits both columns: data mean and E(X)).
7. Applied. The map lists slide 34's other lines as "named in heading 9 only", so one sentence now names them: E(X/Y) is not in general E(X)/E(Y), and E(XY) is not E(X)E(Y) unless X and Y are independent. E(aX + b) stays out (the map leaves its answer to week 6).
8. Applied. The demo shows "labels rounded" in the muted colour at the right of the E(X) line.
9. Applied. `mode = ''` is set when a bar is pressed, so neither button stays filled after a drag. Also, the sentence after the demo no longer names a "die button" a reader without scripts cannot see: "Six equal bars, the die, balance at 3.5."
10. Applied. Each bar label gets a cleared gap behind it (`clearRect` from the label's top down to the bar's top), so the E(X) line never runs through a label. Checked with all the weight on value 1 (driving test) and on face 4 (die): no line through "1.00", no stub.
11. Applied through 1, 2 and 5, plus the "A common task ..." paragraph shortened to one sentence (it repeated the method just given). Prose before Test yourself is about 2,440 words; with Test yourself about 2,940. The added clauses for suggestions 3, 4, 7 and 12 take back part of the saving.
12. Applied. Line 36 now says the probabilities add "by the addition rule", linked to week-02/05 `#the-addition-rule`.

### Checks after the fixes

- figure-check: no "!" lines; the three "no visual" sections are as the report judged.
- plain-writing check: one hit, a question in Test yourself (intended).
- No em or en dashes.
- Browser (own tab, figure-geometry.js): no problems at 375 and 320, light and dark; no sideways scroll at 320.
- Demo tried after the changes at 375: driving test 1.67; bar 3 to 0.79 gives E(X) = 2.66 (1.4 + 1.6 × 0.79); bar 1 to the top gives 1.00; die then face 4 to the top gives 4.00. Mode buttons clear on drag.
- Every link and anchor in the post answers 200 on the dev server, and every anchor exists.
- `npm test`: 26 pass, 1 fail, three runs. The failing test is the site build, stopped by `week-03/02-the-multiplication-rule.md` (figure "chain" used with no block), a week 3 post being written now. Not this post.
