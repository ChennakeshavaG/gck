# Check: 01-conditional-probability.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability.md`
(line numbers are the post's). Sources: transcript 00:00:49 to 00:11:46, slides 01 to 05,
topic map section `## 01-conditional-probability.md`.

Summary: 3 must fix, 8 suggestions. The arithmetic, the SQL and the four figures' counts are
all correct; the problems are in how the pictures and the opening are read.

## Must fix

1. **The shrink figure switches the condition without saying why, and the post's summary
   then says the opposite (B. / D.).** Lines 83 to 90 and figure `shrink` condition on $B$
   (the 8 with the disease) and show $P(A \mid B) = \frac{1}{8}$, as slide 05 does. All
   earlier teaching conditions on $A$: the `news` figure's box is the 11 negatives, the
   notation section gives $P(B \mid A) = \frac{1}{11}$ as the headline number. Line 77 has
   just warned the reader not to mix up $\frac{1}{11}$ and $\frac{1}{8}$, and the next
   picture, the one that names the reduced sample space, shows $\frac{1}{8}$, explained only
   by the clause "and conditions on $B$". Then What to remember (line 176) says "Conditioning
   on $A$ makes $A$ the new sample space", and Test yourself 6 asks for $B$ again. A reader
   would be briefly confused about which number the reduced sample space produces. Fix,
   keeping the slide's letters: at line 83 add one sentence, for example "Here $B$, the 8
   people with the disease, becomes the whole, and the question is what share of them
   tested negative: $\frac{1}{8}$, the $P(A \mid B)$ of the figure above. Conditioning on $A$
   works the same way with the 11 negatives as the whole: the box of the first figure."
   Make the bottom panel's title "given B, the 8 with the disease: P(A | B) = 1/8", and word
   line 176 for either event ("Conditioning on an event makes it the new sample space:
   given $A$, the 11 negatives; given $B$, the 8 with the disease").

2. **Line 9 says something false about what the reader has already met (A. / B.).** "So far
   every probability has been found one way: count the favourable outcomes and divide by
   all the outcomes". Week 2's `06-three-definitions-of-probability` teaches three
   definitions (relative frequency and axiomatic as well as classical), and week 2's
   `08-independent-and-dependent-events` (its line 36 and the `share` figure) already names
   the **conditional probability** in bold and works one, "2 of 4" faces. The map asks the
   post to build on that `share` figure; it is not mentioned. Fix: "So far most
   probabilities have been found by counting... [Independent and dependent events] already
   met one conditional probability, the share of $A$ that is also in $B$ (2 of the 4 faces);
   this post gives it its notation and its rules."

3. **The `news` figure's "before" panel shows the rows split by test result with nothing
   saying so, and its two labels read as names for the bottom row (D. / A.).** Lines 202 to
   249: the top row of 11 is the people who will test negative and the bottom row of 9 the
   positives, but the "before the test" panel does not say what the rows are, so the 11/9
   split looks arbitrary until the second panel. "disease" (x 92) and "no disease" (x 200)
   sit under the bottom row only, centred on its 7 filled and 2 empty squares, so they label
   that row's groups rather than acting as a key; above "disease" the top row holds 6 empty
   squares. Fix: label the rows at their right end "negative" and "positive" in both panels
   (the bottom one already has "left out"; put "positive, left out"), and replace the two
   labels with one key line, "filled: disease".

## Suggestions

4. **The accent changes meaning between figures (visual rule 4 of the writer brief).** In
   `news` the accent fill means "has the disease"; in `twoways` it means "in both" and the
   other sick people are filled with `--muted`. Keep the accent for disease in both and let
   the ring alone mark the person in both.

5. **`formula` figure writes "P(A and B)" before the reader is told it means $A \cap B$.**
   The figure (line 44) comes before the display on line 50 and before line 53's sentence on
   "and". Move that sentence above the figure, or write $\cap$ in the figure and keep the
   sentence for the slide's wording.

6. **"classifier" used without a reminder or link (C.).** Line 22: "A test is a classifier".
   `terms.md` gives it to `ml/week-01/05-supervised-learning`. Add the link and "a model
   that sorts each case into a class".

7. **Week 4 calls the formula "the definition of conditional probability"; this post never
   does (term mismatch).** `week-04/04-bayes-from-a-table-of-counts.md` lines 73 and 132
   ("comes from the definition of conditional probability", "Bayes' theorem is the
   definition of conditional probability with..."), linking here. Post 01 heads it "The
   formula" and uses "definition" only for independence (line 166). Add after line 51:
   "This is the definition of conditional probability." Nothing else in week 4's 01 or 04
   claims anything of this post that it lacks: "the event after the bar" and "reduced
   sample space" (week-04/01 line 169) match lines 70 and 90, and week 4 states its own
   change of letters to $E_i$ and $A$.

8. **The independence section repeats week 2 at more length than the map asks (F.).** Lines
   146 to 155 redo the derivation that `week-02/07` "The test" (its lines 36 to 45) already
   gives; the map asks for a two-line reminder plus what is new, the second form through
   $P(A \mid B) = P(A)$ (lines 157 to 164). Cut the first display to one sentence with the
   link and keep the second.

9. **Slide 05's own term is missing.** The map's shared terms list "reduced (new effective)
   sample space"; line 90 gives only "reduced sample space". Add "also called the new
   effective sample space".

10. **Line 70 ends on a loose punchline.** "neither does asking what follows from news that
    cannot happen": probability 0 is not the same as cannot happen, and the brief's lessons
    ask for no punchline endings. Drop the sentence or say "an event of probability 0".

11. **Line 7's link for a spam filter "working out how likely the mail is to be spam"**
    points to `ml/week-01/02`, which only lists "sorting mail into spam" and builds a word
    list filter that gives no probability. Either soften to "sorts mail into spam" or link
    a post that shows a filter giving a chance (week 4's Naive Bayes is the real home).

## Section by section

- **A. Facts.** All numbers recomputed and correct: 8 sick + 12 well = 20; negatives
  1 + 10 = 11, positives 7 + 2 = 9; $\frac{8}{20} = 0.4$; $\frac{1}{11} = 0.0909$;
  $\frac{7}{9} = 0.778$; $\frac{1/20}{11/20} = \frac{1}{11}$; $\frac{10}{11}$;
  $\frac{11}{20} \cdot \frac{1}{11} = \frac{8}{20} \cdot \frac{1}{8} = \frac{1}{20}$;
  $0.4 \times \frac{1}{8} = 0.05$; $\frac{11}{20} \cdot \frac{8}{20} = 0.22$ against 0.05;
  Venn regions 10 + 1 + 7 + 2 = 20; all Test yourself answers (die: $\frac{2}{3}$ against
  $\frac{1}{2}$, dependent; 0.4 and 0.5, independent; 0.18). The confidence figures 3 of 4
  and 3 of 3 match `ml/week-01/06` line 211. Figures: `news` has 11 + 9 squares with 1 + 7
  filled, as the prose; `twoways` 11 with 1 marked and 8 with 1 marked; `shrink` lens
  computed right ($y = 89 \pm 37.47$), every count in its region; `formula` underlines sit
  under "A" and "P(A)" exactly (checked in the browser: 6.6 per character). Corrections of
  the map are carried: dependence at 00:02:40 (line 24), "B given A" (line 38), $P(A) \ne 0$
  for the first product form (line 133). Only the line 9 claim is wrong (finding 2).
- **SQL (lines 107 to 118).** Complete and correct: both statements end with `;`, `AVG` over
  1.0 and 0.0 gives 0.4 and $\frac{1}{11}$ on the stated table, the comments match.
  `CASE WHEN has_disease` assumes a boolean column (fine in PostgreSQL, MySQL, SQLite).
- **B. Missing.** Every map heading, both kept questions (late joiner: line 28; 00:11:04:
  line 168) and the smaller items are present. Only the week 2 `share` link-back is missing
  (finding 2).
- **C. Order of terms.** Clean apart from "classifier" (finding 6).
- **D. The reader.** Findings 1 and 3.
- **E. Site rules.** Clean: four front matter fields, tokens only, no hard sizes or colours,
  no mention of the lecture or people, all week 3 links use the writer brief's names, no
  `text` block, no table.
- **F. Overlap.** Finding 8; otherwise headings do not repeat posts 02 to 07.

## Unsure

- Whether "this week" (line 7) and "week 2" (line 166) count as course mentions; other
  approved posts use "week" the same way, so I did not report them.
- Finding 3's severity: the caption does say "a filled square has the disease", so a careful
  reader can decode it; the unexplained row split is the real gap.

## Fixes applied

1. Applied. Checked against slide 05, which conditions on $B$. Added the suggested two sentences after "conditions on $B$" in "Shrinking the sample space". The bottom panel of `shrink` is now titled "given B, 8 with disease: P(A | B) = 1/8", shortened so it fits 300 units (ends at 265). What to remember now reads "Conditioning on an event makes it the new sample space: given $A$, the 11 negatives; given $B$, the 8 with the disease."
2. Applied. Checked against week 2's `05` and `07` and the map, which asks the post to build on `share`. Line 9 now says "most probabilities have been found by counting" and links to Independent events for the 2 of 4 faces conditional probability. The suggested "this post gives it its notation and its rules" was worded "without its notation or its rules" because the plain-writing check flags talk about the post.
3. Applied. In `news`, the squares are now 14 wide at a pitch of 18, from coordinates computed by a script, so that each row has room for a label at its right end: "negative" and "positive" in the top panel, "negative" and "positive, left out" in the bottom one. The two labels "disease" and "no disease" became one key line, "filled: disease". The caption now says what the two rows are, and the aria-label was updated.
4. Applied. In `twoways` all 8 people with the disease are now filled with the accent. The ring alone marks the person who is in both. The `twoways-sick` class was removed.
5. Applied. One sentence now comes before the `formula` figure: $P(A \cap B)$ is the chance of both, and many texts write it $P(A \text{ and } B)$, as the figure does. The figure was left unchanged, because the cut-down font may lack the ∩ sign. The later sentence that said the same thing was removed.
6. Applied. "classifier" now links to `ml/week-01/05-supervised-learning`, with "a model that sorts each case into a class".
7. Applied. "This is the definition of conditional probability." now follows the first display under "The formula".
8. Applied. The first derivation is now one sentence with the link to week 2's "The test". The reader's question moved to the second form, and its display through $P(A \mid B) = P(A)$ was kept.
9. Applied. The text now reads "called the **reduced sample space**, or the new effective sample space".
10. Applied. The sentence was cut to "defined only when that bottom is above 0, since dividing by 0 has no meaning".
11. Declined. The finding is wrong. `ml/week-01/02`, section "A spam filter built two ways" (its lines 162 to 175), builds a learned filter that counts the share of spam among mails containing "free", about 92 in 100. That share is a conditional probability, so the link and the wording hold.

Checks after the fixes: figure-check has no "!" lines (only "?" notes about label length). The plain-writing check flags only the reader prompts and the Test yourself questions. The browser geometry check found no problems at 375 and 320 in light and dark, with no sideways scroll and no overflowing formulas. `npm test` passes 27 of 27. Prose is about 2,470 words.
