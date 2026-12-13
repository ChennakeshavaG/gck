# Check: 04-conditional-probability-with-venn-regions.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions.md`
Sources: `slides.md` slides 09 to 13, `transcript.md` 00:39:07 to 01:01:35, `topic-map.md` section 04.
Browser: in-app browser, own tab, http://localhost:4322, at 375x812 light and dark, and 320x700 light.

## Numbers recomputed (all right)

| Item | Post | Recomputed |
| --- | --- | --- |
| Example 2, $P(B \mid A)$ | 0.05/0.6 ≈ 0.0833, "exactly one in twelve" | 0.083333 = 1/12 (slide 10: 0.0833) |
| Example 2, $P(A \mid B)$ | 0.05/0.05 = 1 | 1 |
| 3(a) | 0.25/0.5 = 0.5 | 0.5 (slide 12 stops at 0.25/0.5) |
| 3(b) top | 0.5 − 0.25 = 0.25 | 0.25 |
| 3(b) | 0.25/0.5 = 0.5; check 1 − 0.5 = 0.5 | 0.5 both ways |
| 3(c) | (0.5 − 0.25)/0.5 = 0.5 | 0.5 (slide 13) |
| 3(d) bottom | 0.5 + 0.5 − 0.25 = 0.75 | 0.75 |
| 3(d) | 0.5/0.75 = 2/3 ≈ 0.67 | 0.6667 (slide 13: 0.67) |
| Four regions | 0.25 each | A only 0.5 − 0.25, B only 0.5 − 0.25, both 0.25, neither 1 − 0.75: 0.25 each, sum 1 |
| Independence | 0.25 = 0.5 × 0.5 | $P(A)P(B) = 0.25 = P(A \cap B)$: independent |
| $A$ and $A \cup B$ dependent (line 229) | 2/3 ≠ 0.5 | $P(A)P(A \cup B) = 0.375 \ne 0.5$: dependent |
| Test 1 | 0.5, 0.5, 0.25, 6/7 ≈ 0.857; not independent (0.24 ≠ 0.3) | all right |
| Test 2 | −0.25/0.5 = −0.5 shown as the error; fix 0.5 | right |
| Test 3 | 2/7 ≈ 0.286 and 1 | right |
| Test 4 | 0.25/0.5 = 0.5 | right |
| Test 5 | 0.5/0.75 = 2/3 | right |
| Test 6 | not mutually exclusive, independent | right |

## Figures, read from the code

- `recipe`: lens path (arcs at x = 150, y = 92 ± 37.47 for r = 48, centres 30 apart) is the overlap; circle A dashed. Matches caption and aria.
- `subset`: B (r 13, centre 17.9 from A's centre) lies inside A (r 36). Panel 2 fills B, panel 3 fills B and dashes A. Matches.
- `cards`: top panel unfilled, overlap labelled 0.25; bottom panel fills the lens (A's right arc, B's left arc) and dashes A. Matches part (a).
- `shade`: step 1 is the frame minus circle B by even-odd: not B. Steps 2 and 3 fill the crescent (A's large arc via the left, B's left arc): A outside B. Step 3 dashes A. Matches caption and prose.
- `atleast`: step 1 dashes the union outline (A's outer arc and B's outer arc), lens drawn solid, no fill; step 2 fills crescent plus lens, all of A. Matches aria; caption only describes step 1 (finding 7).
- `four`: (a) lens filled, A dashed; (b) A-only crescent, A dashed; (c) B-only crescent (A's right arc, B's outer arc), B dashed; (d) all of A, union dashed. Every region labelled 0.25. Matches caption and aria.
- The `-on` classes set `fill: var(--fg)`, tokens only. Computed: rgb(28,29,31) light, rgb(180,183,188) dark. Against the 20% accent fill, `--fg` reads at about 12.1:1 light and 6.5:1 dark; `--muted` would have been 4.35:1 and 3.7:1, so the class is needed and is used on every muted label that sits on a fill. Labels on fills that are `fig-text` already use `--fg`. Read well in both themes in the browser.
- No text outside any viewBox at 375; no page sideways scroll at 375 or 320; display formulas fit at 320.

## Must fix

1. **The table of four answers needs a sideways swipe at 320** (E; post lines 204 to 209). At 320x700 the table is 302 px wide in a 280 px column, and the "In words" column wraps to five lines and is cut at the right edge. The writer brief asks for tables that fit 320 with no swipe. At 375 it fits (335 of 335). Fix: take the formula out of the first column (for example columns "Part", "Answer", "In words" with "(a)", "0.5", or the part letter alone with the answer inside the sentence), so the widest cell is not the 191 px $P(A \mid A \cup B) \approx 0.67$.

2. **The reason given for (b) and (c) equalling 0.5 is incomplete** (A; lines 218 and 227). "Parts (a) to (c) all come out at 0.5, the same as the unconditional $P(A)$ and $P(B)$. The reason is that ... $P(A \cap B) = P(A)P(B)$." Independence of $A$ and $B$ gives $P(B \mid A) = P(B)$ directly. For (b) and (c) what it gives is $P(B' \mid A) = P(B')$ and $P(A' \mid B) = P(A')$, because independence carries over to complements; those match $P(A)$ and $P(B)$ only because every one of these chances happens to be 0.5. A careful reader will ask why the chance of *not* having a MasterCard equals $P(B)$. Fix: say each answer equals its own unconditional chance ($P(B)$, $P(B') = 0.5$, $P(A') = 0.5$), and add one clause that when $A$ and $B$ are independent, so are $A$ and $B'$, and $A'$ and $B$.

3. **The method is called "the one used on the table of counts" but has a step fewer** (F/D; line 13 against post 03 lines 22 to 27). Post 03 gives four steps: find the condition, name the events, write the notation, use the formula. Post 04 lists three: name the events, write the notation, use the formula. Part (d) here does in fact start by finding the condition (line 156, "It is the event known to have happened, so it goes after the bar"). A reader going from 03 to 04 sees the "same" method change. Fix: either name it as "the four steps of [post 03]" in one line and drop the list, or list the same four.

## Suggestions

4. **Overlap with posts 01 and 03 in the opening** (F; lines 7 to 26). Read at length:
   - The formula $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ is stated and its parts read out (top is "both", bottom is the event after the bar, must be above 0, knowing $A$ shrinks the sample space to $A$) in post 01 (lines 49 to 53, 70, 90), again in post 03's opening (lines 9 to 13), and again here (lines 15 to 19). Three posts in a row, read in order, open with the same formula and nearly the same four sentences. The map asked for "the method of post 03 restated in two lines".
   - Post 04's opening paragraph (line 7) also restates post 01's one-line definition and post 03's "a count over a row or column total", then line 9 restates the Venn vocabulary of week 2. That is about 230 words before the first figure, most of it reminders.
   - The `recipe` figure (dashed whole, filled part) is a new picture, and it sets the legend every later figure uses, so it earns its place. Post 01's `shrink` figure shows the same idea (the condition becomes the whole, the overlap is measured against it) on the clinic; `recipe` could point to it in its caption rather than stand as the first statement of it.
   - What is new and should stay: line 26 (with probabilities the work is finding the region, and the method runs both ways for questions given in notation). It contrasts well with post 03's "most of the work is choosing which total to divide by" (post 03 line 13 and 34).
   - Fix: keep the formula display (it is used all through the post) but cut lines 13 and 19 to one sentence each ("The method of [post 03]: ..." and "the top is the overlap, the bottom the event after the bar"), and keep line 9's Venn reminders to the two terms used most, union and complement.

5. **Eggs and milk repeats post 01** (F; lines 7 and 57 against post 01 line 79). Post 01 already says "milk, then eggs" is 3 of 4 and "eggs, then milk" 3 of 3, with the same reasoning. The numbers here match the Machine Learning post (`introduction-to-machine-learning/week-01/06-unsupervised-learning.md` lines 208 and 211: four milk baskets, three egg baskets, every egg basket holds milk), so nothing is wrong. What is new here is the subset reading: the egg baskets sit inside the milk baskets, so the rule in that direction has confidence 1, the $P(A \mid B) = 1$ of example 2. Fix: keep that one sentence and drop the restated 3 of 3 and 3 of 4, or say "as in [post 01]".

6. **The complement rule inside a condition repeats post 01** (F; lines 130 to 137 against post 01 lines 94 to 103). Post 01 gives the same justification ("an ordinary probability on the smaller sample space, so ... the complement rule holds inside the condition") and forward-links to this post for its use. Fix: keep the check formula and replace the justifying sentence with a link back to post 01's "Shrinking the sample space".

7. **Two captions say less than, or other than, what is drawn** (A; lines 23 and 169).
   - `recipe`'s caption says "Every Venn figure in this post marks its question the same way", and its legend reads "filled: both events, the top". In `shade` step 1 the same fill marks $B'$, which is not the top, and in `atleast` step 1 nothing is filled. Fix: "The last panel of every Venn figure marks its question the same way."
   - `atleast`'s caption describes only step 1 (the dashed condition). Fix: add "Below, all of circle A is filled: the top, since A lies inside the outline."

8. **The Java sentence: correct, with an unclear antecedent** (D; line 112). "In the Java terms of that week 2 post, it is a copy of the set `a` with `removeAll(b)` called on it." As prose it is complete and correct: week 2 post 04 (line 105) says `removeAll` changes the set it is called on and starts from a copy such as `new HashSet<>(a)`, and calls `removeAll` a set difference. Two small points. "That week 2 post" refers to a link 40 lines up (line 71); name and link it here. And the formula on line 109 removes $A \cap B$ while the Java removes all of `b`; both leave the same set, since only the overlap of `b` is in `a`, which is worth one clause ("removing all of `b` takes away only its overlap with `a`").

9. **Example 2's answer is rounded two ways** (A; lines 51 and 55): 0.0833 in the working, "about 0.083" in the sentence. The brief asks for one rounding, to the map's places (0.0833). Fix: "about 0.0833, exactly one in twelve".

10. **Link text for week 2 post 07** (E; line 227): "Independent and dependent events" while its title is "Independent events, and how they differ from mutually exclusive ones" and post 01 calls it "Independent events". Post 03 uses the same text as this post, so settle one form across the week.

11. **Wording on line 229**: "raises the chance that it includes a Visa card": "it" has no clear referent (the student? the card?). Fix: "raises the chance that the student has a Visa card".

## Sections

- A. Facts: every number, formula and test answer is right; findings 2, 7, 9.
- B. Missing: clean. All five kept questions are answered (00:42:04 and 00:45:49 at line 45, 00:50:39 at line 99, 00:55:21/00:56:15 at line 152, 00:59:47 at line 183); every correction in the map is carried; $B \subseteq A$, the shading method and the hatching in words are all there.
- C. Order of terms: clean. Subset, $B'$, union, complement, axiom 2 and axiom 3 are each explained or reminded where used; "unconditional" (line 218) is post 01's word and reads plainly.
- D. The reader: findings 3, 8, 11.
- E. Site rules: four-field front matter (three used), tokens only, no font sizes, no character drawing, no lecture or exam mentions, every link uses a listed file name; finding 1 (table at 320), finding 10.
- F. Overlap: findings 3, 4, 5, 6. No overlap with posts 02, 05, 06, 07: no other post of the week uses the audio or credit card examples.

## Unsure

- At 375 the "0.25" labels in the lens of `atleast` and `four` sit close against both arcs (lens 38 units wide at the middle, label about 26). They read, but are tight; a 1-unit smaller radius gap would not help, so I left it out of the findings.
- In dark mode the 20% accent fill is faint against the page (about 1.4:1 between fill and background). It shows clearly in screenshots and the dashed outline is the second cue, so I did not report it.
- `shade` step 1 fills a square-cornered rectangle inside a frame with `rx="4"`; the fill pokes past the rounded corners by under one unit. Not visible at phone size.
- Several figures declare `-even`, `-acc` and `-on` classes they do not use (`recipe` declares `-on` and `-even`; `cards` and `atleast` declare `-on`). Harmless.
- Prose is about 2,400 words (2,630 counted with link addresses), inside the brief's range.

## Fixes applied

Each finding was checked against `topic-map.md` section 04, `slides.md` (slides 10 and 13) and `transcript.md` before the change; none was found wrong.

1. Table of four answers: now three columns, "Part", "Answer", "In words" ("(a)", "0.5", sentence). Measured at 320: 280 px in a 280 px column (columns 61, 77, 142), no sideways scroll; 335 of 335 at 375.
2. Independence paragraph: each of (a) to (c) now equals its own unconditional chance, $P(B)$, $P(B')$ and $P(A')$, all 0.5; added that when $A$ and $B$ are independent, so are $A$ and $B'$, and $A'$ and $B$. "leaves the chance of the other at 0.5" became "unchanged".
3. Method: now "the four steps of [post 03]: find the condition, name the events, write the question in notation, then use the formula", one line with the link.
4. Opening: the line on the method (see 3) and the paragraph after the formula cut to one sentence each ("The top is the overlap $A \cap B$, and the bottom is the event after the bar, which must have a probability above 0 and becomes the new whole", linked to post 01's "Shrinking the sample space"). The Venn reminders keep union and complement; intersection dropped from that paragraph (it is named at the formula). Line 7 and line 26 kept as they were.
5. Eggs and milk: the restated 3 of 3 and 3 of 4 dropped; one sentence keeps the subset reading (egg baskets inside the milk baskets, "eggs, then milk" has confidence 1) and links post 01.
6. Complement rule in part (b): the justifying sentence replaced by a link to post 01's "Shrinking the sample space"; the check formula kept.
7. Captions: `recipe` now says "The last panel of every Venn figure in this post marks its question the same way" (true of all five later figures). `atleast` caption now adds "Below, all of circle A is filled: the top, since A lies wholly inside the outline" (the repeated "Circle A lies wholly inside the outline" folded into it).
8. Java sentence: the week 2 post is named and linked, and a clause says removing all of `b` takes away only its overlap with `a`, so the same set is left.
9. Example 2 sentence: "about 0.0833, exactly one in twelve".
10. Link text for week 2 post 07: now its title, "Independent events, and how they differ from mutually exclusive ones", the form post 03 uses.
11. "raises the chance that the student has a Visa card".

Checks after the fix: figure-check, no "!" lines (three "?" for sections with no visual, as before); plain-writing check, one hit, a question in Test yourself (intended); figure-geometry at 375 and 320, light and dark: no problems; no page sideways scroll at 320 or 375; display formulas sit inside their boxes at 320 (two `aligned` blocks report 4 px of KaTeX inner width past the display, inside the box's padding, no scroll); the post 01 anchor `#shrinking-the-sample-space` exists; `npm test` 27 of 27 (a first run failed on post 02's missing `coins` figure, another writer's file mid-edit; the second run passed).
