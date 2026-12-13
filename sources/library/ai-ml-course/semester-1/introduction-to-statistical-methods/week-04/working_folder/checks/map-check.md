# Check of topic-map.md: ISM lecture 4 (2026-11-21)

Checked by reading the whole of `transcript.md` (00:00:09 to 02:02:22) and `slides.md`
(slides 01 to 25) against `topic-map.md`, with the `ln` skill ("Who the posts are for",
"Questions asked in the lecture", "Step 2: the topic map", "What we have learned") as the
standard. Also read: `terms.md`; the week 3 map (now drafted, with file names); the week 5
`transcript.md` from 00:00:11 to 00:20:25 with searches of the rest, and the week 5
`slides.md` (no week 5 map exists yet); the week 2 map check as the model. Every published
post the map links to was found under `src/content/` and the claims about them checked
(`ism/week-02/07` does name conditional probability as a share; `ml/week-01/05` has the
Naive Bayes row and the "evidence counted twice" sentence; `ml/week-01/02` defines
confounder). No existing file was changed.

Where the skill and the brief disagree: the brief asks that every stretch be "in exactly
one post or in Left out". The skill says that from week 3 on a map has no Left out list,
and course matters go under Course notes. This check follows the skill (finding 1).

Result: 9 findings marked "must fix" (1 to 9), 16 marked "suggestion" (10 to 25). Every
number the map states is right. All 33 questions are accounted for. The split into five
posts can stand; the boundary with week 5 is sound once finding 2 is made.

## Must fix

### Coverage and the week 5 boundary

1. **The "Left out" section breaks the skill's rule and claims four stretches twice.** The
   greetings (00:00:09 to 00:00:20), the PowerPoint restart (00:13:26 to 00:18:38) and the
   logistics questions (01:56:41 to 02:02:22) are already under Course notes, and the query
   announced at 00:21:18 sits in post 01's range, beside the kept question at 00:21:49. Delete
   the heading "Left out" and its first paragraph. Keep the count of questions under a new
   heading:
   "## Questions accounted for

   33 in all. 25 are kept in posts (6 in 01, 4 in 02, 1 in 03, 8 in 04, 6 in 05). The 8 about
   the course (01:56:41, 01:57:23, 01:58:18, 01:59:13, 01:59:22, 02:00:39, 02:01:06,
   02:02:13) are under Course notes. A query announced at 00:21:18 and never stated is in post
   01's range, and the question at 00:21:49 follows it."

2. **The boundary with week 5: the line is right, but its times are off, one stretch is
   missing, and other overlaps are not named.** The map's times come from the raw week 5
   recording; `week-05/working_folder/transcript.md` now exists and gives different ones.
   It also misses 00:00:22 to 00:02:26, where week 5 recalls the statement of Bayes' theorem
   with its conditions, and it calls 00:15:34 to 00:17:41 one question, when it is two
   (00:15:37, where past data enters the formula; 00:16:45, Bayes' theorem beside today's AI
   agents). Week 5 also asks about the count once more at 00:19:11, inside its Naive Bayes
   stretch.

   Does the proposed line avoid teaching the same thing twice? For the main items, yes. Post
   05 owns the definition, its examples, the two-feature proof and the $n$-feature product;
   week 5's 00:04:50 to 00:08:00 is a recall of exactly these and needs only a link. The
   parameter count is derived once, in week 5, where it was taught with two student
   questions; week 4 states the result for $n = 3$ and points forward. Deriving it in week 4
   instead (the map's other choice) would leave week 5's 00:08:00 to 00:15:37 with nothing to
   do but link back, so the recommendation is the better one. Four smaller ideas are taught in
   week 4 and come back in week 5; the map should name them so week 5's map links instead of
   teaching them again. Finding 21 covers the one place where week 4 itself says the cost
   reason three times.

   Wording for Questions for the owner, item 1:
   "1. **Where week 4 ends and week 5 begins.** Week 5 (its `transcript.md`) spends its first
   18 minutes on week 4: 00:00:22 to 00:02:26 the statement of Bayes' theorem recalled with
   its conditions (a student asks at 00:01:13 whether the formula is enough); 00:02:26 to
   00:04:50 a flip through week 4's slides (the proof, examples 1, 2 and 5, the steps, the
   terminology, posteriors adding to 1); 00:04:50 to 00:08:00 conditional independence
   recalled (a student retells the thunder example) and the product formula; 00:08:00 to
   00:15:37 the parameter count of slide 23 taught in full, with a question at 00:11:35 and
   another at 00:19:11; 00:15:37 a question on where past data enters the formula, answered
   by the examples that follow; 00:16:45 a question on Bayes' theorem beside today's AI
   agents. Week 5's slides 11 to 27 then teach the Naive Bayes classifier with the 'Dear
   Friend' and 'Lunch Money' emails, the zero count and Laplace smoothing, text
   classification and the sports sentences. Recommendation: week 4 post 05 owns the
   definition of conditional independence, its examples, the two-feature proof and the
   $n$-feature product, and gives the cost reason in one paragraph with the $n = 3$ numbers
   (15 against 7) but no derivation. Week 5's first post opens with a reminder and links for
   00:00:22 to 00:08:00 (post 01 for the statement, post 05 for the rest), then derives the
   count in full with both questions, then teaches the classifier. Week 5 also links back,
   without a second explanation, for: comparing only the numerators (post 04 heading 8; week
   5 at 00:54:57), the frequency table steps 1 to 3 (post 04; week 5 slide 14), why the
   method is called naive (post 05), and the maximum a posteriori rule (named in post 04,
   taught in week 5 with the question at 01:32:07). The other choice is to derive the count in
   week 4 post 05 now and have week 5 link back."

3. **Post 01: the proof was given three times, and the map's two descriptions of which one
   the post follows disagree.** Heading 6 says "the slow second pass on slides 03 to 05";
   the kept question at 00:21:49 says "the slow proof on slides 04 and 05". The transcript
   has: slide 02 (00:09:42 to 00:11:00, last week's proof with $B$ and $S$, then rewritten for
   $A$); slide 03 (00:19:22 to 00:21:21, the short version, whose point is that
   $A = A \cap S$ becomes $A \subseteq \bigcup E_i$); slides 04 and 05 (00:22:33 to 00:30:14,
   the slow version, given because of the question at 00:21:49). Wording for heading 6:
   "The proof, step by step (00:22:33 to 00:30:14, the slow pass on slides 04 and 05, which
   the post follows). It was given three times: on slide 02 (00:09:42 to 00:11:00) as last
   week's proof with $B$ and $S$, rewritten for $A$; on slide 03 (00:19:22 to 00:21:21) in
   short, to show the one change from total probability ($A = A \cap S$ becomes
   $A \subseteq \bigcup E_i$, used as the bridge from week 3); and slowly on slides 04 and 05
   after the question at 00:21:49. Steps: ..." (the steps as the map has them).

### Teaching

4. **Post 04, heading 7: "when there are many features" reads as if Bayes' theorem solves
   it. It does not.** With several features, Bayes' theorem needs
   $P(x_1, \dots, x_n \mid \text{class})$, and that is counted from the same mostly empty
   combinations as the row share. Bayes' theorem alone is no help; what helps is Bayes'
   theorem together with post 05's assumption, which splits that probability into one small
   table per feature. Wording for the second case of heading 7: "Second, when there are many
   features (the question at 01:28:43). The table then needs a row for every combination of
   feature values, and with a few features most combinations never occur, so the row share
   cannot be read. Bayes' theorem on its own does not get round this: its likelihood
   $P(x_1, \dots, x_n \mid \text{class})$ needs the same missing combinations. Bayes' theorem
   with the assumption of post 05 does, because each feature is then counted on its own. This
   is where post 05 and week 5 go." Add to Visuals, for the grid: "In the 14 days of week 5's
   slide 19, all 14 combinations are different, so 22 of the 36 cells are empty and each
   filled cell holds one day; the day week 5 asks about (Sunny, Hot, Normal, not windy) is
   not among them, so the row share has no row to read."

### Terms and links

5. **Week 3's file names are now settled; the map still says they are not.** The week 3
   map names its posts `01-conditional-probability`, `02-the-multiplication-rule`,
   `03-conditional-probability-worked-examples` (the loan table),
   `04-independent-events-worked-examples` (the spam features), `05-the-law-of-total-probability`
   (exhaustive events, partition, distributive law, tree diagram) and `06-the-binary-channel`
   (part (b), and Bayes' theorem named). Replace "(map being drafted at the same time; its
   file names are not settled)" with "(map drafted; file names below)", list the six, and
   replace each "week 3's post on ..." in the map with the file name: conditional probability
   `week-03/01`; multiplication rule `week-03/02` (post 05 heading 9 needs its $n$-event form);
   loan table `week-03/03`; spam features `week-03/04`; total probability, partition and tree
   diagram `week-03/05`; binary channel `week-03/06`.

6. **The "two-way table of counts" row: week 3 names it a contingency table.** Week 3 post
   03 defines "contingency table" for the loan table. Wording for the row: "| frequency table
   (ism week 1, 'frequency distribution' in `terms.md`), contingency table (week 3 post 03) | |
   reminded in 04 |". In post 04 heading 3 say "a contingency table of counts, the kind week
   3's loan table was".

7. **"Joint probability" is used and defined nowhere.** Post 04 says "the joint counts"
   (heading 7) and "the numerators are the joint probabilities" (heading 8), and post 05's
   $P(X_1, X_2 \mid Y)$ is one too. Neither `terms.md` nor the week 3 map has a row for it.
   Post 03 defines its partner, the marginal probability. Add the row: "| joint probability:
   the chance of two or more events together | $P(A \cap B)$, $P(\text{Sunny}, \text{Yes})$ |
   03, beside marginal (reminded from week 3 if its map adds a row) |", and add to post 03
   heading 5: "slide 14 calls $P(D)$ the marginal probability: the chance of one event over
   all cases of the others; set beside the joint probability, the chance of events
   together."

8. **Post 02, heading 1 teaches week 3's method again without a link.** Week 3 post 03,
   heading 1, already gives "look for 'given' or 'if', which marks the condition; name the
   events in words; turn the question into notation; then use the formula". Wording: "1. The
   method of week 3 (`week-03/03`, one-line reminder and link: 'if' or 'given' marks the
   condition, name the events, write the notation), with the one step Bayes' theorem adds:
   check that the $E_i$ are mutually exclusive and cover $A$. The lecture's two remarks go
   here: the event after 'if' goes after the bar (00:37:56), and the words never say
   $P(A \mid B)$ outright (00:56:05)." Add `week-03/03` to post 02's Links.

9. **Post 01 heading 2 and its Links: the binary channel is a reminder, so name the post.**
   Week 3 post 06 already computes 0.864 with the multiplication rule and total probability,
   and its map says week 4 may open from it. The map's heading 2 is right to open there but
   must say it is a reminder. Wording: "2. A problem already met: the binary channel of
   `week-03/06-the-binary-channel`, part (b), one paragraph and a link (not worked again):
   ... That recipe, made general, is Bayes' theorem."

## Suggestions

### Coverage and sources

10. **The reading set at 01:55:30 is in post 05's range and in Course notes.** The map says
    so in passing. Make it plain in Course notes: "01:55:30 to 01:56:40 is post 05's (the
    reading set and the link to MFML); the week page repeats the reading set in one line."

11. **Refresh the Status line.** It names week 5's "raw transcript (00:00 to 00:18)". Change
    to "the week 5 `transcript.md` (00:00:11 to 00:20:25, and searches of the rest)" and add
    the week 3 map.

12. **Post 04, Corrections: the promise checked in week 5.** "Checked in its transcript up
    to 00:18" should read "up to 00:20:25, and a search of the rest". Week 5 asks "is there
    any catch in using Naive Bayes" at 00:35:40, but that is about the zero count, not the
    table question.

### Content and correctness

13. **Post 01, the added $E_{n+1}$ step.** "$P(A \mid E_{n+1}) = 0$" is undefined when
    $P(E_{n+1}) = 0$, and the theorem asks $P(E_i) > 0$. Wording: "add one more event
    $E_{n+1} = S \setminus \bigcup E_i$ when its probability is above 0; since
    $A \cap E_{n+1} = \varnothing$, its term $P(A \cap E_{n+1})$ is 0 and the sum is
    unchanged."

14. **Post 05: conditional independence is symmetric, and the real estate ink uses the other
    direction.** "$X$ conditionally independent of $Y$ given $Z$" is the same as "$Y$
    conditionally independent of $X$ given $Z$". Slide 24's ink labels Length $X$, Price $Y$
    and Area $Z$, so slide 20's pattern reads $P(\text{Length} \mid \text{Price}, \text{Area})
    = P(\text{Length} \mid \text{Area})$; the map's $P(\text{Price} \mid \text{Length},
    \text{Area}) = P(\text{Price} \mid \text{Area})$ is the same fact the other way round
    (the transcript note at 01:54:05 gives both). Add to heading 4: "the relation is
    symmetric (one line, added)", and to heading 11: "in the ink's letters ..., the same fact
    as ...".

15. **Post 05 heading 11: price is a number, not a class.** The map carries slide 18's
    "regression" correction, then treats price as the class. Naive Bayes needs a category, so
    the reading "length and area given the price" fits only with price in bands (cheap,
    middle, dear). One clause in heading 11, under Added beyond.

16. **Post 03 heading 6 and post 05 heading 1 both introduce the Naive Bayes classifier.**
    Shared terms gives it to 05. Make post 03's heading one line with a link: "Where this
    leads: these words are those of the Naive Bayes classifier (named at 01:01:43, with its
    uses), introduced in post 05 and taught in week 5."

17. **Post 04 heading 10 and 01:32:13.** A student suggested that the first student was
    confusing "conditional" with "dependent", and the instructor agreed. Week 3 post 05 kept
    the same confusion as two questions (01:34:00, 01:34:51). One clause and a link in
    heading 10.

18. **Post 04, the grid uses week 5's slide 19, whose row 13 is partly hidden.** The week 5
    slides file guesses it (Overcast, Hot, Normal). The counts by outlook match week 4's table
    either way (Sunny 3 Yes and 2 No, Rainy 2 and 3, Overcast 4 and 0), and the 14 rows are
    all different with the guess. Say in Added beyond that row 13 is a guess.

### Teaching and visuals

19. **Post 04's "table drawn twice, a column lit and a row lit" is week 3 post 03's figure
    (the loan table three times, the counts used shaded) and its "Condition the table"
    demo.** Build on it with a link rather than present it as new: "the same reading as
    week 3's loan table figure, now on the weather table".

20. **The storm demo (post 05) is optional and three small multiples teach the same.** The
    point (the conditional probability given rain moves, the one given rain and lightning
    does not) shows in three still settings side by side. Agree with the map's "optional";
    recommend the small multiples.

21. **Tie post 04's grid to post 05's count, so week 4 says the cost reason once.** Post 04
    heading 7 (empty cells), post 05 heading 1 ("the cost falls a lot") and post 05 heading 10
    (15 against 7) are one fact seen from two sides: without the assumption, one number per
    combination per class must be estimated, and most combinations have no data. Wording for
    heading 10: "Why assume it: fewer numbers to estimate (01:50:33, slide 23). Post 04's grid
    has one cell per combination for each class, and each cell is a number to estimate; with
    the assumption, one small table per feature is enough. Slide 23's case, $n = 3$ binary
    features and a binary class: 15 numbers without, 7 with; the count is derived in week 5."
    If the owner wants the grid's own numbers (added): $2 \times (36 - 1) + 1 = 71$ without,
    $2 \times (2 + 2 + 1 + 1) + 1 = 13$ with. Post 05 heading 1 then stays one sentence.

22. **Post 05 is the heaviest post:** 21 minutes, 12 headings, six visuals and a demo. If
    the draft runs well past 2,500 words, the topic divides at heading 5: "conditional
    independence" (headings 2 to 4, 11 and 12) and "the product rule given the class"
    (headings 1 and 5 to 10). The real estate example would then move ahead of its place in
    time. Owner's call; one post is fine if it fits.

### Links and terms

23. **Links to add.** Post 02: `ml/week-01/03-when-the-data-is-wrong` (recall, which the
    detection rate row names; class imbalance, the base rate seen from the data side), and
    one clause that the self-test answer $\frac{99}{104}$, the chance a flagged email is
    spam, is the filter's precision (`ml/week-02/06`), the same pair week 3 post 06 shows.
    Post 05: `ml/week-03/02-data-pre-processing-the-whole-picture`, which already names
    Gaussian Naive Bayes. Post 03's letter table: slide 19's $X$ is the feature vector of
    `mfml/week-02/01-from-operations-to-groups`.

24. **Shared terms rows to add.** "partition (week 3 post 05) | reminded in 01" (the added
    $E_{n+1}$ step makes one); "complement $B^c$ (ism) | reminded in 02"; "feature vector
    (mfml) | reminded in 03"; "dependent variable (ml) | reminded in 05" (said at 01:53:04).

25. **Order and split are sound.** Nothing is used before the post that explains it, apart
    from joint probability (finding 7) and the random variable, which is named ahead as
    planned. Post 03 is short in lecture time (7 minutes 37 seconds) but carries the new
    words, the letter table and the best demo; keep it. Post 04's heading 10 folds into
    heading 6, as the map suggests.

## Questions: all accounted for

The transcript holds 33 questions marked `[Q]` (35 matches, two of them section headings).
Each is in the map: 6 in post 01, 4 in post 02, 1 in post 03, 8 in post 04 (01:21:19 is the
01:20:01 exchange continued, kept as its own line), 6 in post 05, and the 8 course questions
under Course notes. Each keep is sound by the skill's rule: they ask why, test an edge
(exhaustive or not, more than one feature, length and area), or show a misunderstanding a
newcomer could share (posterior against likelihood, which events are the $E_i$). The two
class answers that show a misconception (00:05:17, the reversed conditional; 01:24:14, the
count of 5) are carried too.

## Errors in the lecture

Every `[Note for the writer]` in `transcript.md` (33) and `slides.md` (4) is carried, under
the post whose range holds it, with the right correction. The map adds four of its own,
all right: slide 02's index $i$ used twice; slide 12's "exhaustive" stronger than needed;
slide 15's loose "prior"; the flu example needing a perfect test.

## Numbers recomputed

All right.

- Post 01: $0.95 \times 0.4 = 0.38$, $0.1 \times 0.6 = 0.06$, $0.44$, $\frac{0.38}{0.44} = 0.864$;
  $\frac49 + \frac29 + \frac13 = 1$.
- Post 02: $\frac{6}{45} + \frac{5}{45} + \frac{12}{45} = \frac{23}{45} = 0.511$;
  $\frac{6}{23} = 0.261$, $\frac{12}{23} = 0.522$, $\frac{5}{23} = 0.217$, sum 1;
  $\frac{0.072}{0.167} = 0.431$, $\frac{0.095}{0.167} = 0.569$, $\frac{0.95}{0.08} = 11.9$
  ("twelve times"); $\frac{0.025}{0.52} = \frac{5}{104} = 0.048$,
  $\frac{0.495}{0.52} = \frac{99}{104} = 0.952$; counts 40, 12, 20, 10, 30, 24, 46,
  $\frac{12}{46} = \frac{6}{23}$; 900, 72, 100, 95, 167; 500, 495, 500, 25, 520.
- Post 03: $\frac{0.24}{0.31} = \frac{24}{31} = 0.774$, $\frac{7}{31} = 0.226$; likelihoods
  $0.8 + 0.1 = 0.9 \ne 1$.
- Post 04: from slide 15's 14 rows, Sunny 2 No and 3 Yes, Overcast 0 and 4, Rainy 3 and 2;
  totals 5, 4, 5 and 5, 9, 14; $\frac39$, $\frac25$; $\frac{3}{14}$ and $\frac{2}{14}$ add to
  $\frac{5}{14}$; 0.6 and 0.4; Overcast 100% and 0%, Rainy 40% and 60%;
  $3 \times 3 \times 2 \times 2 = 36$.
- Post 05: $2(2^3 - 1) + 1 = 15$, $2 \cdot 3 + 1 = 7$; the two coins (given "same", the
  first fixes the second).
- Added in this check: the grid's own counts, 71 and 13 (finding 21); 14 distinct rows, 22
  empty cells (finding 4).

## Rules

No person's name, no em or en dashes, file names in lower case with hyphens.

## Unsure

- Finding 2: week 5's map may still choose to put the count in week 4; the check finds the
  map's recommendation the better one, but it is the owner's call.
- Finding 7: if the week 3 map adds a row for joint probability, post 03 reminds it rather
  than defining it.
- Finding 18: row 13 of week 5's slide 19 is a guess in that week's slides file; nothing in
  week 4 depends on it.
