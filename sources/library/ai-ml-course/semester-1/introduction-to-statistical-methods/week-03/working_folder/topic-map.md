# Topic map: ISM lecture 3 (posts in week-03)

Approved by the owner on 2026-12-13 with the split into seven posts; every other open question takes this map's own recommendation.

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/`
(not created yet; its `index.md` is written at handover).
Date for the posts: 2026-11-14, the day of the lecture. (The deck's title slide carries a
November date that could only be seen as a thumbnail; the lecture date is the one used.)

Sources:

- `transcript.md`, the whole recording, 00:00:41 to 02:02:52. Times below are transcript
  times.
- `slides.md` and `slides/slide-01.png` to `slide-32.png` (with `-clean` and `-ink2`
  copies for slides 07, 11, 16, 22, 23 and 25), read off the recording and numbered in
  order of first appearance. One deck, "ISM_Session3". Many pictures carry the lecturer's
  red ink, which is part of the working.
- No handwritten notes this week.

Status: drafted 2026-12-12 from the whole transcript and `slides.md`, then checked by a
separate agent that read all of both (`checks/map-check.md`). Its 6 must-fix findings and
its 20 suggestions are in (2026-12-12). Approved by the owner on 2026-12-13. Every number below was
recomputed from the slide's data. Every stretch of the transcript is in exactly one post
or, for course matters, under "Course notes". Every question is kept, in a post or under
Course notes.

The lecture has three parts, in this order: conditional probability and the
multiplication rule (posts 01 to 04), independent events worked (post 05), and the law of
total probability (posts 06 and 07). The lecture ends by naming Bayes' theorem, which is
week 4's topic: post 07 computes the one reversed probability the class computed and
points forward. It does not teach Bayes' theorem.

What the Library already holds, to build on and link to (ml paths are under
`introduction-to-machine-learning/`, ism paths under `introduction-to-statistical-methods/`):

- `ism/week-02/04-experiments-sample-spaces-and-events`: sample space $S$, event,
  complement $A^c$, union, intersection, mutually exclusive events, Venn diagram. Reminded
  in every post here, not taught again.
- `ism/week-02/05-three-definitions-of-probability`: the classical definition, the three
  axioms, axiom 3 applied again for any finite number of mutually exclusive events, the
  addition rule, the complement rule. Its proof of the addition rule already splits $B$
  into $A \cap B$ and $B \cap A^c$, which is the step behind $P(A \cap B') = P(A) - P(A \cap B)$
  in post 04.
- `ism/week-02/06-probability-worked-examples`: "at least one" is the union (example 3
  there); the two-dice grid.
- `ism/week-02/07-independent-and-dependent-events`: independent and dependent events, the
  test $P(A \cap B) = P(A)\,P(B)$, why mutually exclusive events are dependent, and the
  columns-times-rows argument on the two-dice grid. **It already names conditional
  probability**, in bold, as the ratio $P(A \cap B) / P(A)$ (its figure `share`: "B in A:
  2 of 4"), to explain the test. `terms.md` has no row for it. Post 01 here gives the full
  definition and builds on that figure rather than redrawing it.
- `ism/week-01/02-the-mean`: the mean from a table of counts, a weighted average. Post 06
  uses it to read the law of total probability.
- `ml/week-01/02-where-machine-learning-is-used`: the spam filter, false positive, false
  negative. A blood test is a classifier that can give a false negative, which is why a
  negative result lowers the chance of disease but not to zero (post 01), and the spam
  features of post 05 meet this post's spam filter.
- `ml/week-01/03-when-the-data-is-wrong` (confusion matrix, recall) and
  `ml/week-02/06-judging-a-model-and-the-workflow` (precision): recall and precision are
  conditional probabilities read in opposite directions, which is exactly $P(B \mid A)$
  against $P(A \mid B)$. Posts 03 and 07 say so and link.
- `ml/week-02/07-data-and-iid`: independence and the product rule used informally for the
  rows of a table. Post 02 (the product over many independent events) and post 05 (drawing
  without replacement from a large group is nearly independent) link to it.
- `ml/week-04/06-batch-stochastic-and-mini-batch`: names sampling with replacement (a row
  is put back and may be drawn again). Post 05 links to it.
- `ml/week-01/05-supervised-learning`: names Naive Bayes classifiers in a table. Week 4 of
  this subject teaches them; post 05 points forward once.
- `ism/week-01/index.md` (course overview) lists "conditional probability and Bayes
  theorem" as a coming topic, and `ism/week-02/index.md` says "Next: independent events
  continue in week 3, then conditional probability and Bayes theorem".

- `ml/week-01/06-unsupervised-learning`: the confidence of a rule, "of the baskets that hold
  X, the share that also hold Y", is a conditional probability, and its "milk, then eggs"
  (3 of 4) against "eggs, then milk" (3 of 3) already shows that $P(B \mid A)$ and
  $P(A \mid B)$ differ. Post 01 reminds it.
- `ml/week-04/04-the-gradient-and-the-full-algorithm`: teaches the chain rule of calculus,
  a different rule from the chain rule of probability named in post 02.

Week 4 is being mapped at the same time. Its file names are not known yet, so the forward
links from posts 05 and 07 to week 4's Bayes and Naive Bayes posts are filled in when that
map is approved. Week 4's slides 02 to 04 recall the proof of total probability (with the
events renamed $E_i$ and the event $A$, where this week uses $A_i$ and $B$), and its slides
21 and 22 prove the multiplication rule inside a condition by post 02's cancellation. When
week 4 is mapped, its posts should remind and link posts 06 and 02 rather than teach them
again, and say once that the letters changed.

## 01-conditional-probability.md: "[Draft] Conditional probability: the chance of B once A is known"

- Transcript 00:00:49 to 00:11:46. Slides 01 to 05.
- Headings, in order:
  1. Three ideas for one lecture: conditional probability, independent events, total
     probability (slide 01), and why the first is needed: so far every probability was
     favourable outcomes over all outcomes, but news that one event happened can change the
     probability of another (00:01:12).
  2. When news changes a probability: slides 02 and 03. Probabilities depend on what is
     known when they are assigned; partial information can arrive and revise them. The
     blood test: $B$ is having a disease, the news is a negative test; the probability
     should drop, but not usually to zero, since blood tests are not infallible (slide 03's
     words, not read aloud). The wording point made at 00:02:40: event $A$ does not change
     event $B$; it changes the *probability* of $B$.
  3. The notation $P(B \mid A)$: first its meaning in one sentence, the probability of $B$
     when $A$ is known to have happened (the answer to the late joiner at 00:05:02), then
     the notation, read "the probability of $B$ given $A$"; $A$ is the conditioning event
     (slide 03). The slides also write $P(B/A)$; the slash means "given", not division
     (slide 04 says to read it "B given A"). Slide 05 writes $\mathbb{P}$ for $P$.
  4. The formula, both ways round: $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ and
     $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$. How to remember it (00:06:05): the
     numerator is always the intersection, the denominator is the event after the bar.
     Slide 04 writes "A and B" for $A \cap B$. Defined only when the denominator is above 0.
     One line that $P(B \mid A)$ and $P(A \mid B)$ are different numbers in general, worked
     in post 03, with a reminder that the reader has met this already: the confidence of a
     rule in `ml/week-01/06-unsupervised-learning` is a conditional probability, and
     "milk, then eggs" (3 of 4) differs from "eggs, then milk" (3 of 3).
  5. Shrinking the sample space (slide 05): conditioning on $B$ means assuming $B$ has
     happened; every outcome outside $B$ is excluded; $B$ becomes the new sample space, and
     the overlap is measured against $B$ instead of against $S$ (00:10:28). The slide also
     writes the sample space as $\Omega$. When outcomes are equally likely, this is counting:
     the outcomes in both, over the outcomes in the condition. A conditional probability is
     an ordinary probability on the smaller space, so it obeys the axioms and the complement
     rule (post 04 uses $P(B' \mid A) = 1 - P(B \mid A)$).
  6. The product form (00:06:05 to 00:07:08): multiplying out gives
     $P(A \cap B) = P(A)\,P(B \mid A)$ when $P(A) \ne 0$, and $= P(B)\,P(A \mid B)$ when
     $P(B) \ne 0$. The two-event case of the multiplication rule, named and extended in
     post 02.
  7. Independence seen through conditioning (00:07:08 to 00:09:26, and the question at
     00:11:04): a two-line reminder of the derivation in `ism/week-02/07` (section "The
     test"), with a link: if $A$ does not affect the probability of $B$, then
     $P(B \mid A) = P(B)$, the unconditional probability, and the product form becomes
     $P(A \cap B) = P(A)\,P(B)$. Then what this lecture adds: the same product follows from
     the second form, through $P(A \mid B) = P(A)$, the form slide 14 uses as its
     definition.
  8. What to remember; Test yourself.
- Visuals: a counted example drawn as a grid of people, two panels, before and after the
  news (made-up numbers, said to be made up, for the blood test: 20 people with the
  symptoms, 8 with the disease; of the 8, 1 tests negative, of the 12 without it, 10 test
  negative; before the test $P(\text{disease}) = \frac{8}{20} = 0.4$, given a negative test
  $\frac{1}{11} \approx 0.09$: lower, and not zero, because of the one false negative; and,
  in one line or a Test yourself question, given a positive test $\frac{7}{9} \approx 0.78$,
  up from 0.4, so news can raise a probability as well as lower it);
  slide 05 redrawn as two Venn panels, the overlap measured against $S$ and then against
  $B$; the formula in a box with numerator and denominator labelled in words; one overlap
  drawn twice, divided once by $P(A)$ and once by $P(B)$, so the reader sees the two
  directions share a numerator and differ in the denominator. No demo: the idea is met here
  for the first time, and post 03 has the demo on real counts.
- Analogy (one, after the plain explanation): conditioning is a `WHERE` clause. $P(B \mid A)$
  is the share of rows with $B$ among the rows `WHERE A`, as in
  `SELECT AVG(CASE WHEN b THEN 1 ELSE 0 END) FROM people WHERE a`. The table has not
  changed; the rows being counted have.
- Kept questions:
  - 00:04:57, a late joiner asks for the opening again; the answer (00:05:02) is the plain
    meaning of $P(B \mid A)$, given in headings 2 and 3, so heading 3 states that meaning
    in one sentence before the notation.
  - 00:11:04, whether one can say that for independent events conditioning has no effect
    (yes: $P(B \mid A) = P(B)$; the post words the student's "conditional probability will
    not occur" exactly).
- Corrections to carry:
  - At 00:02:40 "so that we call it as independent events" was said about one event
    changing another's probability; that case is dependence, and independent events are
    the case where it does not happen.
  - $P(B \mid A)$ was read aloud as "B by A" throughout the lecture; slide 04 itself says
    to read it "B given A", which the posts use. Slides 08, 10, 12, 13 and 27 write
    $P(B/A)$ with a slash, which means "given", not division; slide 05 writes
    $\mathbb{P}$ for $P$.
  - At 00:07:08 the condition for $P(A \cap B) = P(A)\,P(B \mid A)$ was said as
    $P(B) \ne 0$; it is $P(A) \ne 0$, as slide 04 has it. $P(B) \ne 0$ goes with the
    second form.
- Added beyond the lecture: the counted blood test example (numbers made up, checked:
  $\frac{8}{20} = 0.4$, negatives $1 + 10 = 11$ and $\frac{1}{11} = 0.0909$, positives
  $7 + 2 = 9$ and $\frac{7}{9} = 0.778$); the `WHERE` clause analogy; the reminder of the
  confidence of a rule; the line that
  a conditional probability obeys the axioms on its smaller space; the link to false
  negatives in `ml/week-01/02`.
- Smaller items to carry: the formula needs a denominator above 0, and the product form,
  which needs no division, is why `ism/week-02/07` uses it as the test (one line and a
  link, not repeated).
- Links: `ism/week-02/07-independent-and-dependent-events` (the `share` figure: "B in A, 2
  of 4" is a conditional probability; build on it), `ism/week-02/04-experiments-sample-spaces-and-events`,
  `ism/week-02/05-three-definitions-of-probability` (classical probability, axioms),
  `ml/week-01/02-where-machine-learning-is-used` (false negative),
  `ml/week-01/06-unsupervised-learning` (confidence of a rule), post 02, post 03, post 04.
- Needs the owner: the made-up numbers of the blood test figure.

## 02-the-multiplication-rule.md: "[Draft] The multiplication rule: the chance of several events together"

- Transcript 00:11:46 to 00:17:48. Slide 06 with its ink.
- Headings, in order:
  1. From two events to three: $P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B)$,
     the multiplication rule of probability, for any events, dependent or not (slide 06).
  2. Why it holds (the question at 00:14:05 and the drawing at 00:15:24): three circles in
     $S$; $P(A)$ is all of circle $A$; $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ is the share
     of $A$ that is also in $B$; $P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}$
     is the share of that which is also in $C$. Put into the rule, $P(A)$ and
     $P(A \cap B)$ cancel and leave $P(A \cap B \cap C)$: the derivation the student asked
     for, which the drawing showed and nobody said aloud.
  3. Any number of events: $P(A_1 \cap \cdots \cap A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2) \cdots P(A_n \mid A_1 \cap \cdots \cap A_{n-1})$.
     How to remember it (00:13:48): start with $P(A_1)$, and each next factor is the next
     event given all the earlier ones. For four events, one more circle and one more factor
     (00:17:26). Another name for it, the chain rule of probability. It is a different rule
     from the chain rule of calculus in `ml/week-04/04-the-gradient-and-the-full-algorithm`;
     both are named for a chain of factors multiplied together.
  4. When the events are independent (00:12:46): every condition drops out and the rule
     becomes the product $P(A)\,P(B)\,P(C)$; for general events the full rule is the one to
     use. What "all three independent" has to mean (mutually independent), as four
     equations: the three pairs each pass the product test, and
     $P(A \cap B \cap C) = P(A)\,P(B)\,P(C)$. Independent in pairs is not enough: the
     two-coin example below passes the first three and fails the fourth (added).
  5. A chain worked (added): two cards drawn from a deck without putting the first back,
     both aces: $\frac{4}{52} \times \frac{3}{51} = \frac{12}{2652} = \frac{1}{221} \approx 0.0045$.
     The second factor is a conditional probability because the deck has changed. Post 05
     meets the same chain on the 300 adults.
  6. One forward line (added): the rule still holds when every probability in it is
     conditioned on one more fixed event, which week 4 uses for Naive Bayes.
  7. What to remember; Test yourself.
- Visuals: step panels on one three-circle Venn diagram (redrawn from the ink on slide 06):
  panel 1 all of $A$, panel 2 the part of $A$ inside $B$, panel 3 the part of that inside
  $C$, each panel labelled with its factor, so the product is read as "keep this share, then
  this share of what is left"; the cancellation written out as aligned steps; the chain for
  $n$ events as a row of shrinking boxes; the deck example as two step panels (52 cards, then
  51 with 3 aces); a four-row table for the two-coin example.
- Kept questions: 00:14:05, how $P(C \mid A \cap B)$ comes into the formula and whether it
  can be derived (yes, by the cancellation; the class answers at 00:16:58 and 00:17:19 give
  the two denominators).
- Corrections to carry:
  - At 00:11:46 the rule's first form was said as "probability of B by A into probability
    of B by A"; it is $P(A)\,P(B \mid A)$, as on slide 04.
  - At 00:12:46 "probability of A1 A2 given A1" was said; it is $P(A_2 \mid A_1)$, as said
    next and as on the slide.
  - "The class will not derive this formula formally" (00:11:54): the drawing at 00:15:24
    gives everything needed, and the cancellation is a complete derivation whenever the
    conditioning events have probability above 0. The post gives it.
  - At 00:12:46 "$C$ is independent of both $A$ and $B$, so $P(C \mid A \cap B) = P(C)$":
    that step needs $C$ independent of $A \cap B$, which pairwise independence does not
    give. With two fair coin tosses, $A$ = first heads, $B$ = second heads, $C$ = the two
    tosses match: each has probability $\frac{1}{2}$, each pair meets only in HH with
    probability $\frac{1}{4} = \frac{1}{2} \cdot \frac{1}{2}$, yet
    $P(A \cap B \cap C) = \frac{1}{4} \ne \frac{1}{8}$ and $P(C \mid A \cap B) = 1$.
- Added beyond the lecture: the cancellation said aloud; mutual against pairwise
  independence, its four equations and the two-coin example; the deck example; the name
  "chain rule" and how it differs from the calculus one; the forward line on a rule
  conditioned on one more event; one line
  that the probability of a whole table of IID rows is the product of the rows' probabilities,
  this rule with every condition dropped (`ml/week-02/07-data-and-iid`).
- Links: post 01 (the two-event form), `ism/week-02/07-independent-and-dependent-events`
  (the product test), `ml/week-02/07-data-and-iid`,
  `ml/week-04/04-the-gradient-and-the-full-algorithm` (the other chain rule), post 05 (the
  300 adults without replacement, and the first tree diagram: a path along it is this
  rule), post 06.

## 03-conditional-probability-on-a-table-of-counts.md: "[Draft] Conditional probability on a table of counts: loan defaults by age"

- Transcript 00:17:48 to 00:39:07 and 00:43:14 to 00:45:49 (example 1 again, after a
  dropped connection). Slides 07 and 08, with the two rounds of ink on 07.
- Headings, in order:
  1. The method (00:19:31, 00:38:02): look for "given" or "if", which marks the
     condition; name the events in words; turn the question into notation; then use the
     formula. Writing the notation correctly solves most of the problem (00:31:30).
  2. Example 1, the loan table (slide 07): a table of counts by age group (young,
     middle-aged, senior citizens) and loan default (no, yes), called a contingency table
     (added name). Its rows and columns add up: $10503 + 27368 + 259 = 38130$,
     $3586 + 4851 + 120 = 8557$, columns 14089, 32219, 379, grand total 46687. Why the table
     needs conditional probability at all (00:18:29): here age and default are linked, one
     event affects the other.
  3. Naming the events: the deck's letters, $A$ = does not default, $B$ = middle-aged
     (slide 08). The class first used them the other way round and lost several minutes
     to the swap (00:20:35 to 00:31:30); the letters do not matter, the condition does.
  4. The chance of both, over the grand total: $P(A \cap B) = \frac{27368}{46687} = 0.5862 \approx 0.59$.
     Why the denominator is 46,687 and not 32,219 (a class answer, 00:23:27) or 38,130
     (written first on the slide and struck out), with the questions at 00:23:54 and
     00:27:00: an intersection is a share of everyone. A quick check before dividing
     (00:25:54): the answer must come out as "zero point something", since a probability
     lies between 0 and 1.
  5. Part (a), not defaulting given middle-aged: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$,
     $P(B) = \frac{32219}{46687} = 0.6901$, answer 0.85. Read straight from the counts:
     $\frac{27368}{32219} = 0.8494$, the shrunken sample space of post 01 is the
     middle-aged column.
  6. Part (b), middle-aged given not defaulting: $P(B \mid A)$,
     $P(A) = \frac{38130}{46687} = 0.8167 \approx 0.82$, answer 0.72; from the counts
     $\frac{27368}{38130} = 0.7178$. Same numerator, different denominator:
     $P(A \mid B) \ne P(B \mid A)$. One line that recall and precision
     (`ml/week-01/03`, `ml/week-02/06`) are this same pair read from a confusion matrix.
     It ends with a short side-by-side summary of both parts, modelled on the clean
     run-through at 00:43:46 to 00:45:49: $P(A \cap B) = 0.59$; $P(B) = 0.69$, part (a)
     0.85; $P(A) = 0.82$, part (b) 0.72.
  7. Other questions the same table answers (00:38:02, worked here): defaulting given
     middle-aged $\frac{4851}{32219} = 0.1506$, which is $1 - 0.8494$, the complement rule
     inside a condition; not defaulting given senior citizen $\frac{259}{379} = 0.6834$.
  8. What to remember; Test yourself.
- Visuals: the loan table as a Markdown table, then a figure of the same table three times
  with the counts used shaded (the cell over the grand total; the cell over its column; the
  cell over its row), so the three denominators are seen side by side.
- Proposed demo, "Condition the table": the loan table on a canvas. The reader taps a
  column (an age group), a row (defaulted or not), or nothing. Everything outside the
  choice greys out, and underneath the demo shows, for each cell left, its count over the
  chosen total as a conditional probability, and its count over 46,687 as a joint one.
  Tapping "middle-aged" and then "not defaulted" shows 0.849 and 0.718 for the same cell.
  It teaches what tripped the class: which total to divide by, and that the answer changes
  with the condition. A still figure shows one condition; the demo lets the reader try
  every row and column and predict before tapping.
- Kept questions:
  - 00:21:30 (a class answer): one student said "A intersection B" for "not defaulting
    given middle-aged", the mix-up between "given" and "and" that the post names.
  - 00:23:54, why 38,000; it should be the total (yes: the intersection is a share of all
    46,687 people).
  - 00:27:00, explain $A \cap B$ again: kept with the one above; its answer gives why
    32,219 would be wrong too.
  - 00:27:47, how 38,130 was arrived at; 00:29:45, it covers every age group while the
    question is about the middle-aged; 00:30:40, was $P(B \mid A)$ on the previous slide
    a mistake. All three come from the letter swap, and are answered under "Naming the
    events": with the deck's letters 38,130 gives $P(A)$, which part (b) needs.
  - 00:43:14, example 1 asked for again after a dropped connection; the answer (00:43:46
    to 00:45:49) is the model for the short side-by-side summary of parts (a) and (b) at
    the end of heading 6: $P(A \cap B) = 0.59$; $P(B) = 0.69$, part (a) 0.85;
    $P(A) = 0.82$, part (b) 0.72. Its one slip, "80" for 0.82, is under Corrections.
- Corrections to carry:
  - At 00:17:26 the examples were introduced as "examples of the independent events";
    they are conditional probability examples.
  - At 00:18:29 the young who did not default were read as 3,586; that is the number who
    defaulted. 10,503 did not, and $10503 + 3586 = 14089$.
  - At 00:23:32 the first denominator written for $P(A \cap B)$ (by the instructor; the
    class had called out 46,687 and 32,219) was 38,130, then struck
    out. As a probability of both events, the denominator is 46,687. The struck-out
    $\frac{27368}{38130}$ is, by chance, the answer to part (b).
  - The letters were first taken the other way round from the deck and rewritten at
    00:30:54; the deck's slide 08 has no error.
  - Slide 08's part (a): dividing the rounded figures gives $\frac{0.59}{0.69} = 0.855$,
    which rounds to 0.86. The slide's 0.85 is right from the counts,
    $\frac{27368}{32219} = 0.8494$. The post divides counts, not rounded probabilities.
  - At 00:44:47 $P(A)$ was said as "80"; it is 0.82.
- Added beyond the lecture: the name contingency table; the counts read directly; the two
  unworked questions from the table, under Answers; the complement rule inside a condition
  in heading 7; the link to recall and precision.
- Smaller items to carry: the instructor's remark that any number of questions can be set
  on such a table (00:38:02); the slide's phrase "senior citizens".
- Links: post 01 (formula, shrunken sample space), `ism/week-02/05` (complement rule),
  `ml/week-01/03-when-the-data-is-wrong` (confusion matrix, recall),
  `ml/week-02/06-judging-a-model-and-the-workflow` (precision), post 04 (the same method
  on Venn regions).

## 04-conditional-probability-with-venn-regions.md: "[Draft] Conditional probability with Venn regions: a subset and two credit cards"

- Transcript 00:39:07 to 00:43:14 (example 2) and 00:45:49 to 01:01:35 (example 2's
  question, then example 3). Slides 09 to 13, with the ink on 11.
- Headings, in order:
  1. The method of post 03 restated in two lines: name the events, write the question in
     notation, then use the formula. Here there are no counts: the work is to find the
     region of the numerator in a Venn diagram, then divide. Example 3 gives its questions
     in notation, so the method also runs the other way: each one is turned back into a
     sentence (00:47:29).
  2. Example 2, a subset (slides 09, 10): $A$ = an audio component, $B$ = a compact disc
     player, so $B \subseteq A$ and $A \cap B = B$; $P(A \cap B) = P(B) = 0.05$ although no
     intersection is given. One clause on the class answer at 00:42:04 ("probability of
     B" for $A \cap B$): $A \cap B = B$ is a statement about sets, and
     $P(A \cap B) = P(B)$ follows from it; $P(B \mid A) = \frac{0.05}{0.6} = 0.0833$. The question at
     00:45:49 (how 0.05, when only $P(B)$ is given) is answered here.
  3. Example 3, Visa and MasterCard (slides 11 to 13), $P(A) = P(B) = 0.5$,
     $P(A \cap B) = 0.25$, where the task is to calculate *and interpret*, so each part
     gets its sentence. (a) $P(B \mid A) = \frac{0.25}{0.5} = 0.5$: MasterCard given Visa.
     (b) $P(B' \mid A)$, no MasterCard given Visa: the set $A \cap B'$ found by shading
     ($B'$ is everything outside $B$, then intersect with $A$), so
     $P(A \cap B') = P(A) - P(A \cap B) = 0.25$ and the answer is 0.5; checked by the
     complement rule inside the condition, $1 - 0.5$. (c) $P(A' \mid B)$, no Visa given
     MasterCard, the same with the roles swapped: $\frac{0.5 - 0.25}{0.5} = 0.5$. (d) Visa
     given at least one card: "at least one" is the union, so the question is
     $P(A \mid A \cup B)$; $P(A \cup B) = 0.5 + 0.5 - 0.25 = 0.75$; $A \cap (A \cup B) = A$;
     answer $\frac{0.5}{0.75} = \frac{2}{3} \approx 0.67$.
  4. A thing to notice (added): here $P(A \cap B) = 0.25 = 0.5 \times 0.5$, so having one
     card tells nothing about the other, and parts (a) to (c) all equal the unconditional
     0.5. Part (d) is not 0.5, because "at least one card" is a different condition.
  5. What to remember; Test yourself.
- Visuals: step panels for example 2 (a small circle $B$ inside $A$, the overlap is $B$);
  four small Venn panels for example 3, each with the region of its numerator shaded
  ($A \cap B$, $A \cap B'$, $A' \cap B$, $A$ inside $A \cup B$), the probability of each
  region written in it (0.25 each, and 0.25 outside both); a table of the four answers
  with a sentence each. No demo: the loan table demo is in post 03, and each region here
  is one still picture.
- Kept questions:
  - 00:42:04 (a class answer): "probability of B" for $A \cap B$, answered in heading 2.
  - 00:45:49, how $P(A \cap B)$ is 0.05 when only $P(B)$ is given.
  - 00:50:39, how to calculate $P(A \cap B')$ (a student offered $P(A) - P(A \cap B)$ at
    00:51:00).
  - 00:55:21 and 00:56:15, kept as one: whether $P(A' \cap B)$ comes out as "minus 0.25";
    the order of the subtraction, $P(B) - P(A \cap B) = 0.25$, and a probability cannot be
    negative.
  - 00:59:47, whether the union should have plus, not minus: the overlap is counted twice
    when $P(A)$ and $P(B)$ are added, so it is taken away once (the addition rule of
    `ism/week-02/05`).
- Corrections to carry:
  - The values of example 2 (0.0833) and example 3(a) (0.5) were not said aloud; slide 12
    stops at $\frac{0.25}{0.5}$.
  - At 00:50:41 the denominator of part (b) was said once as $P(B)$; it is $P(A)$, as
    written. At 00:52:27 "therefore it is 0.5" was said and corrected to 0.25 for the
    numerator (the final answer is 0.5).
  - At 00:54:44 "probability of B minus probability of A" was said; it is
    $P(B) - P(A \cap B)$.
  - Slide 13's numerator in (d) has an unmatched bracket.
  - The sentences that interpret (b), (c) and (d) were not said; the post gives them.
- Added beyond the lecture: the complement rule inside a condition as a check on part (b);
  the note that Visa and MasterCard are independent here.
- Smaller items to carry: slide 10's red "$B \subseteq A$"; the shading method for
  $A \cap B'$ as the general way to find a region before writing its probability; the
  hatching on slides 11 and 12 described in words, not copied.
- Links: post 01 (formula, shrunken sample space), post 03 (the method, on counts),
  `ism/week-02/04` (complement, union, intersection, Venn diagram), `ism/week-02/05`
  (addition and complement rules, and its split of $B$ into $A \cap B$ and $B \cap A^c$),
  `ism/week-02/06` ("at least one" is the union), post 05 (independence).

## 05-independent-events-worked-examples.md: "[Draft] Independent events, worked: two bags, drawing with and without replacement, and spam features"

- Transcript 01:01:35 to 01:24:21. Slides 14 to 21 (17, 18 and 20 are the deck's solution
  slides, each on screen for seconds).
- Headings, in order:
  1. Independence recalled (slide 14): in words, one event happening does not change the
     probability of the other; as conditional probability, $P(A \mid B) = P(A)$ and
     $P(B \mid A) = P(B)$ (the slide's second sentence, which a student asked to see again
     at 01:02:10); so $P(A \cap B) = P(A)\,P(B)$, the slide's "multiplication rule for
     independent events". One-line reminders and links to `ism/week-02/07` and post 01.
     "This generalises to $n$ events" (01:01:35) means mutually independent, post 02.
  2. Example 4, two bags of letter cards (slide 15): bag 1 holds I, L, J, A, U; bag 2
     holds L, R, H, E, C, A; one card from each. (a) J and R:
     $\frac{1}{5} \times \frac{1}{6} = \frac{1}{30}$. Why multiplying is allowed (asked by
     the instructor at 01:04:39): the bags are separate, so the draws are independent.
     (b) both L: $\frac{1}{30}$ again. (c) both vowels: I, A, U of 5 and E, A of 6:
     $\frac{3}{5} \times \frac{2}{6} = \frac{6}{30} = \frac{1}{5}$.
  3. The question at 01:06:40: if bag 1 held two L cards, would (b) change? The draws stay
     independent, as said in class, but the number changes: with six cards in bag 1, two of
     them L, $\frac{2}{6} \times \frac{1}{6} = \frac{1}{18}$. And "both letters are L" means
     one L from each bag, not two from one bag (01:07:53).
  4. With and without replacement (01:08:15 to 01:12:58): with replacement, each person
     picked is put back, may be picked again, and every pick is made from the same group,
     so the picks are independent, like draws from separate bags; without replacement the
     group shrinks (300, then 299, then 298) and each pick depends on the ones before.
  5. Example 5 with replacement (slides 16, 18): 300 adults, 272 right-handed, three picked.
     $P(\text{right}) = \frac{272}{300} = 0.9067$, $P(\text{left}) = \frac{28}{300} = 0.0933$,
     which is also $1 - P(\text{right})$, the complement rule, said in class beside the count
     (01:15:42).
     (a) all three right-handed $\left(\frac{272}{300}\right)^3 = 0.7453$; (b) all three
     left-handed $\left(\frac{28}{300}\right)^3 = 0.00081$; (c) at least one right-handed,
     by the complement, $1 - 0.00081 = 0.9992$.
  6. Example 5 without replacement (01:17:46 to 01:20:58, left as an exercise in class):
     the multiplication rule of post 02, drawn as a tree diagram: one branch for each
     result of a pick, labelled with its probability given the picks before it; a path is
     read by multiplying along it. All three right-handed:
     $\frac{272}{300} \times \frac{271}{299} \times \frac{270}{298} = 0.7445$, only the
     branch where each earlier pick was right-handed counts (the student's point at
     01:20:10). Both branches, $\frac{271}{299}$ and $\frac{272}{299}$, matter for a
     question such as "the second adult is right-handed", whose answer,
     $\frac{272}{300} \cdot \frac{271}{299} + \frac{28}{300} \cdot \frac{272}{299} = \frac{272}{300}$,
     is the same as the first pick's: dependent, yet the unconditional chance is unchanged.
     That sum is the law of total probability, post 06. (b) and (c) without replacement:
     $\frac{28 \cdot 27 \cdot 26}{300 \cdot 299 \cdot 298} = 0.00074$, and $0.99926$.
  7. Why a large group is nearly independent (added): with 300 adults the two answers to
     (a) differ by less than 0.001. Drawing a sample without replacement from a large data
     set is treated as independent for this reason, which is what IID assumes
     (`ml/week-02/07`). The opposite habit, drawing with replacement on purpose, is in
     `ml/week-04/06`.
  8. Example 6, two spam features (slide 19, answers slide 20): $A$ = the word "offer",
     $P(A) = 0.6$; $B$ = a suspicious link, $P(B) = 0.4$; stated independent, and a problem
     always says so when it means it (01:21:37). (a) both $0.6 \times 0.4 = 0.24$; (b) either
     or both $0.6 + 0.4 - 0.24 = 0.76$; (c) neither $1 - 0.76 = 0.24$, written
     $P((A \cup B)^c)$, with one clause that the slides write the complement with a bar
     (post 07 uses it throughout). Checked a second way: the complements of independent
     events are independent, $0.4 \times 0.6 = 0.24$, with the reason as one aligned
     derivation: $P(A^c \cap B^c) = 1 - P(A \cup B) = 1 - P(A) - P(B) + P(A)\,P(B) = (1 - P(A))(1 - P(B))$;
     the first step is the complement rule on $A \cup B$, whose complement is "neither".
     What 0.76 means for the team's rule "flag if either is present" (added): the rule
     flags 76 percent of all mail; the problem gives no share of mail that is spam, so it
     says nothing yet about how many flags are right (false positives, `ml/week-01/02`).
     One forward line: Naive Bayes (week 4) assumes the features are conditionally
     independent given the class label, week 4's own words. The spam features here are
     said to be independent over all mail, which is a different assumption from
     independence within spam and within ham.
  9. Practice problems (slide 21, left for the class): the jar of 5 red, 6 blue and 2
     white marbles, both red with replacement $\left(\frac{5}{13}\right)^2 = \frac{25}{169} \approx 0.148$
     and without $\frac{5}{13} \cdot \frac{4}{12} = \frac{5}{39} \approx 0.128$; 12 bulbs from
     6,400 with 80 defective, without replacement, all good
     $\frac{6320}{6400} \cdot \frac{6319}{6399} \cdots \frac{6309}{6389} \approx 0.860$
     (and $(0.9875)^{12} \approx 0.860$ with replacement, the large-group point again); the
     airports, $P(\text{A}) = 0.45$, $P(\text{late}) = 0.20$,
     $P(\text{A and late}) = 0.09 = 0.45 \times 0.20$, independent (9 of 45 and 11 of 55
     are both 20 percent late). All three under Answers, closed until tapped.
  10. What to remember; Test yourself.
- Visuals: the two bags drawn as rows of letter cards; the 30 equally likely pairs as a 5 by
  6 grid (bag 1 across, bag 2 down), with J and R one cell and the vowels a block of 3
  columns by 2 rows, which is the columns-times-rows argument of `ism/week-02/07` again;
  two side-by-side panels of the group of adults after the first pick, with replacement
  (300, 272 right-handed) and without (299, with 271 or 272 right-handed); a small tree for
  the first two picks without replacement, each branch labelled with its fraction; a unit
  square cut at 0.6 one way and 0.4 the other for the spam features, so independence shows
  as area: the four pieces 0.24, 0.36, 0.16 and 0.24.
- Proposed demo, "Does putting it back matter?": a slider sets the size of the group,
  from 10 to 300 in steps of 10 so the counts stay whole, with nine in ten right-handed (at
  10: 9 right-handed, $\frac{9 \cdot 8 \cdot 7}{10 \cdot 9 \cdot 8} = 0.700$). The demo shows the chance that three picks
  are all right-handed with replacement (fixed at $0.9^3 = 0.729$) and without replacement
  (0.700 at 10, 0.716 at 20, 0.724 at 50, 0.728 at 300), as two bars. The gap shrinks as
  the group grows. A still figure gives one group size; moving the slider shows where the
  gap stops mattering, which is the reason sampling from a large table is treated as
  independent. Static small multiples at 10, 50 and 300 come first in the post.
- Kept questions:
  - 01:02:10 with 01:02:24, one item: to see slide 14 again, and the same student saying
    it was only its second sentence they had been thinking about (the post states that
    sentence plainly).
  - 01:06:40, whether two L cards in bag 1 would change part (b).
  - 01:10:14, what replacement means: that the same person cannot be chosen again, or
    something else (it can be chosen again).
  - 01:11:04, why the picks are dependent without replacement.
  - 01:12:33, a student's summary: the total stays the same with replacement (kept as the
    one-line reason).
  - 01:17:46, without replacement, multiply by the same number or reduce the denominator;
    with it, the same student's objection at 01:20:10 that for all three right-handed only
    one branch counts (the student is right).
  - 01:20:34, whether the case without replacement would be finished: done in the post.
- Corrections to carry:
  - Part (c) of example 4: the end of the sentence is unclear in the recording; the answer
    is $\frac{6}{30} = \frac{1}{5}$, as on slide 17.
  - At 01:07:17 the answer "no" to the two-L question is right about independence; the
    probability itself changes (above).
  - At 01:12:58 $\frac{272}{300}$ was heard as "5907"; it is 0.907 (0.9067). The ink's
    $0.907 \times 0.907 \times 0.907$ is 0.746, a hair above slide 18's 0.745 because 0.907
    is rounded up; the exact value is 0.7453. A student's $0.9^3$ (01:13:58) is 0.729, too rough.
  - At 01:16:48 "1 minus 0.008" was said; the cube of 0.093 is 0.0008, and the answer is
    0.9992, as on slide 18.
  - Without replacement (01:18:05 to 01:20:58): for "all three right-handed" there are no
    two cases to weigh; the class's two branches matter for other questions (above).
  - Slide 20 draws the bar of (c) over the whole of $P(A \cup B)$; it belongs over the
    event. The post writes $P((A \cup B)^c)$.
  - At 01:22:45 students called out 0.76, 2.4 and 0.2 among others, and the captions give
    "0.64" at 01:23:34; the answers are 0.24, 0.76 and 0.24.
- Added beyond the lecture: the two-L number; Example 5 without replacement finished,
  including (b) and (c); the "second adult" total and its link to post 06; the large-group
  point and the demo; the complement check for the spam features and its derivation; what
  the 0.76 means for the rule; the slide 21 answers.
- Smaller items to carry: the slide 15 picker is named on the slide; the post leaves the
  name out. "With replacement" was boxed on the slide as the reason the problem was chosen
  (01:08:15). The instructor's picture of the group (a circle of 300, one person drawn out
  and put back) is redrawn as the two panels above.
- Links: `ism/week-02/07-independent-and-dependent-events`, post 01 (independence as
  $P(B \mid A) = P(B)$), post 02 (the chain, mutual independence), post 06 (which reuses
  the tree), post 07 (the bar),
  `ism/week-02/05-three-definitions-of-probability` (complement rule, "at least one"),
  `ml/week-02/07-data-and-iid`, `ml/week-04/06-batch-stochastic-and-mini-batch`
  (sampling with replacement), and if a second link is wanted the bootstrap in
  `ml/assignment-1/03-one-change-at-a-time`,
  `ml/week-01/02-where-machine-learning-is-used` (spam filter, false positives),
  `ml/week-01/05-supervised-learning` (Naive Bayes named), week 4's Naive Bayes post (file
  name from the week 4 map).

## 06-the-law-of-total-probability.md: "[Draft] The law of total probability"

- Transcript 01:24:21 to 01:44:10. Slides 22 to 27.
- Headings, in order:
  1. The problem it solves (added framing): the chance of $B$ is often known only inside
     each group (each kind of customer, each signal sent), together with how big each group
     is, and the overall chance of $B$ is wanted.
  2. The conditions (slide 22): $A_1, \dots, A_k$ mutually exclusive, every pair disjoint,
     $A_i \cap A_j = \varnothing$ for $i \ne j$; and exhaustive, their union is the whole
     sample space, $A_1 \cup \cdots \cup A_k = S$ (a student's answer at 01:25:16). Such a
     set of events cuts $S$ into pieces with no gaps and no overlaps, a partition (added
     name). Exhaustive is the name for the first property of `ism/week-02/04`, covering
     $S$; mutually exclusive is the second.
  3. The law: for any event $B$, $P(B) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)$. How to say
     it (01:26:21): $B$ given $A_1$ times $A_1$, plus, and so on. How to read it (added):
     $P(B)$ is a weighted average of the rates $P(B \mid A_i)$, weighted by the sizes
     $P(A_i)$, like the mean from a table of counts in `ism/week-01/02`; so it always lies
     between the smallest and the largest rate.
  4. The proof, one line at a time (01:26:21 to 01:30:06, slides 22 and 26):
     $B = S \cap B$; replace $S$ by the union of the $A_i$; the distributive law,
     $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$, splits $B$ into the pieces
     $A_i \cap B$ (one line: intersection plays the part of multiplication and union the
     part of addition, as in $a(b + c) = ab + ac$ and the distributivity rule of
     `mfml/week-02/02-vector-spaces`; and the law extends to any number of sets, which the
     proof with $k$ events needs, 01:36:55); the pieces do not overlap, so their
     probabilities add (axiom 3 applied again, `ism/week-02/05`); each piece is
     $P(B \mid A_i)\,P(A_i)$ by the multiplication rule.
  5. The six questions on the proof, each where it arises: why the pieces $A_i \cap B$ are
     mutually exclusive; whether $B$ must be exhaustive with the $A_i$; whether a
     conditional probability means $B$ depends on $A_i$ (asked twice); why the proof starts
     from $P(S \cap B)$; where the distributive law comes from. The conditions that matter:
     $B$ is any event, and nothing is assumed about it; the $A_i$ are mutually exclusive,
     so the pieces $A_i \cap B$ add; and the $A_i$ cover $B$, which exhaustive guarantees
     for every $B$. This proof uses exhaustive to write $B = B \cap S$. A part of $B$
     outside every $A_i$ would be missing from the sum.
  6. The tree diagram of post 05 (slide 24, redrawn), here with one branch to each $A_i$
     labelled $P(A_i)$, then a branch to $B$ labelled $P(B \mid A_i)$; multiply along a path (post
     02's rule), add the paths that end in $B$.
  7. The gas station (slides 25, 27): 40 percent regular, 35 plus, 25 premium, which add to
     100 percent, so the three are exhaustive, and a customer buys one kind, so they are
     mutually exclusive. "Of those using regular, only 30 percent fill their tanks" means
     $P(B \mid A_1) = 0.3$ (01:39:43). $P(B) = 0.4 \times 0.3 + 0.35 \times 0.6 + 0.25 \times 0.5 = 0.12 + 0.21 + 0.125 = 0.455$.
  8. What to remember; Test yourself.
- Visuals: slide 23's picture redrawn: a rectangle $S$ cut into pieces $A_1, \dots, A_k$
  with an ellipse $B$ across them, the pieces of $B$ shaded; step panels for the proof, the
  picture beside each line; the two-circle drawing from 01:31:43 redrawn with $A_1$ and $A_2$
  apart, the two shaded pieces of $B$ sharing nothing; the general tree diagram with the
  start labelled $S$; the gas station tree with all six leaves (fill: 0.12, 0.21, 0.125;
  not fill: 0.28, 0.14, 0.125, all six adding to 1), the three fill leaves added; a stacked
  bar of the customer mix with each part filled to its rate, so 0.455 is seen as a weighted
  average between 0.3 and 0.6.
- Proposed demo, optional, "Change the mix": two sliders set the share of regular and of
  plus customers (premium is the rest); the stacked bar and $P(\text{fill})$ update. The
  reader sees $P(\text{fill})$ move in a straight line with the mix and never leave the
  range 0.3 to 0.6. The two shares must keep their sum at most 1, so premium is never
  negative; one way is a single control that drags the boundaries between three stacked
  parts. If the owner prefers fewer demos, three small multiples of the bar
  (all regular, the station's mix, all plus) teach the same point.
- Kept questions:
  - 01:31:26, how it follows that the pieces $A_i \cap B$ are mutually exclusive.
  - 01:32:51, whether $A_1$, $A_2$ and $B$ would all be exhaustive as well.
  - 01:34:00, whether the conditional relation between $B$ and the $A_i$ means they depend
    on each other.
  - 01:34:51, the follow-up: a conditional probability formula is used when one event
    depends on another, so is $B$ being assumed dependent. Kept with the one above.
  - 01:36:15, why the proof starts by writing $P(B)$ as $P(S \cap B)$.
  - 01:36:51, how the line with $A_1 \cap B$ was obtained (the distributive law).
- Corrections to carry:
  - At 01:26:21 the last factor was said as "probability of $B_k$"; it is $P(A_k)$.
  - At 01:27:27 the step was called "union is distributive over intersection"; the law
    used is intersection distributing over union, as stated correctly at 01:36:55.
  - The handwritten $P(B \mid A_1) = \frac{P(A \cap A_1)}{P(A_1)}$ on slide 22 should read
    $\frac{P(B \cap A_1)}{P(A_1)}$, as said aloud.
  - Slide 23 writes the condition as $A_1 \cap A_2 \cap \cdots \cap A_k = \varnothing$,
    which is weaker; mutually exclusive needs every pair disjoint, as written on slide 22.
    Its last line has a comma where a union sign belongs.
  - Slide 24's tree labels the top circle $B$; it stands for the start, the whole sample
    space, and $B$ is reached only at the leaves. Its last branch mixes $n$ and $k$.
  - In the drawing at 01:31:43 the circles $A_1$ and $A_2$ touch; they are drawn apart. The
    one-line reason the pieces are disjoint:
    $(A_1 \cap B) \cap (A_2 \cap B) = (A_1 \cap A_2) \cap B = \varnothing$.
  - The answer at 01:33:06 is made exact: $B$ plays no part in the exhaustive condition,
    which is about the $A_i$ only. A non-empty $B$ meets at least one $A_i$; some pieces
    $A_i \cap B$ may be empty, and their terms are 0.
  - The answers at 01:35:01 are made exact: $P(A_i \cap B) = P(B \mid A_i)\,P(A_i)$ holds
    for any two events, dependent or not, as long as $P(A_i) > 0$; independence would only
    make $P(B \mid A_i) = P(B)$. An $A_i$ with probability 0 adds nothing and is left out.
  - "Exhaustive" was said as "mutually exhaustive" at 01:38:36.
  - "Otherwise the proof is not valid" (01:30:06) holds for this proof; the law needs only
    that the $A_i$ are mutually exclusive and cover $B$, the form week 4 uses for Bayes'
    theorem.
- Added beyond the lecture: the framing of heading 1; the name partition; the weighted
  average reading and its link to `ism/week-01/02`; the full gas station tree; the exact
  answers to two questions (above); the distributive law beside $a(b + c) = ab + ac$; the
  demo or small multiples; a one-die pair showing what the cover condition does:
  $A_1 = \{1, 2\}$ and $A_2 = \{3, 4\}$ (not exhaustive). With $B = \{1, 3\}$ the sum is
  $\frac12 \cdot \frac26 + \frac12 \cdot \frac26 = \frac26 = P(B)$; with $B = \{1, 5\}$ it
  is $\frac16$ against $P(B) = \frac26$, because the 5 is in no $A_i$.
- Smaller items to carry: the proof is short and is given, but the formula and its
  conditions are what to remember (01:30:06); slide 26's typed proof as the reference for
  the step panels; the warning that problem sentences can mislead ("only 30 percent fill"
  does not mean a customer always or never fills, 01:39:43).
- Links: post 01, post 02 (each path is the multiplication rule), post 05 (the first tree
  diagram, and the "second adult" total), `ism/week-02/04` (mutually exclusive events, and
  covering $S$), `ism/week-02/05` (axiom 3 for many events), `ism/week-01/02-the-mean`
  (mean from a table of counts), `mfml/week-02/02-vector-spaces` (distributivity), post 07.

## 07-the-binary-channel.md: "[Draft] A noisy binary channel: total probability, and turning a condition round"

- Transcript 01:44:10 to 01:57:16, 01:59:46 to 02:00:11 (naming the events) and 02:00:29
  to 02:01:09 (real applications). Slides 28 to 31.
- Headings, in order:
  1. The channel (slide 28): only 0 and 1 are sent; 40 percent of the time a 1 is sent;
     a sent 0 arrives as 0 with probability 0.90, a sent 1 arrives as 1 with probability
     0.95. Asked: (a) the chance a 1 is received, (b) given a 1 is received, the chance a 1
     was sent. The statement read sentence by sentence (01:46:20), since the class found it
     hard at first.
  2. Naming the events (slide 29): $A$ = 1 sent, $\bar{A}$ = 0 sent, $B$ = 1 received,
     $\bar{B}$ = 0 received. The slide's bar is the complement $A^c$ of week 2, defined here
     as the notation of this post (post 05 mentions it once). The student's
     question at 01:59:46: four letters $A, B, C, D$ also work if each is defined; the bar
     shows at a glance which events are complements, which the method needs.
  3. Turning sentences into conditional probabilities: $P(A) = 0.4$, $P(\bar{A}) = 0.6$,
     $P(B \mid A) = 0.95$, and by the complement rule inside a condition
     $P(\bar{B} \mid A) = 0.05$; $P(\bar{B} \mid \bar{A}) = 0.90$,
     $P(B \mid \bar{A}) = 0.10$. "Not correctly received" can only mean the other signal
     (the question at 01:53:26).
  4. (a) A 1 can arrive two ways: sent as 1 and kept, or sent as 0 and flipped. $A$ and
     $\bar{A}$ are mutually exclusive and exhaustive, so post 06's law gives
     $P(B) = 0.95 \times 0.4 + 0.1 \times 0.6 = 0.38 + 0.06 = 0.44$.
  5. (b) Turning the condition round: what is known is $P(B \mid A)$, what is asked is
     $P(A \mid B)$. $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, the numerator is not given,
     but post 02's rule gives it, $P(A \cap B) = P(B \mid A)\,P(A) = 0.38$, so
     $P(A \mid B) = \frac{0.38}{0.44} = 0.8636 \approx 0.864$. Of every 44 ones received, 38
     were sent as ones.
  6. This step has a name: Bayes' theorem, next week's topic (01:56:10). One paragraph:
     what "reversing" means here, and a link to week 4's post; the general theorem is not
     stated in this post.
  7. Where these ideas are used: the question at 02:00:29 was answered in class only with
     "many, another time" and "the problems themselves show it". The post answers it
     plainly: a medical test (post 01), a spam filter (post 05), a channel with noise (this
     post), and scoring a classifier, where recall is $P(\text{flagged} \mid \text{positive})$
     and precision is $P(\text{positive} \mid \text{flagged})$, the same turn as part (b).
     For recall and precision as one conditional probability read two ways, link back to
     post 03's sentence rather than restate it.
  8. What to remember; Test yourself (for example, the chance a 0 was sent given a 0 is
     received, $\frac{0.54}{0.56} = 0.964$, and given a 1 is received,
     $\frac{0.06}{0.44} = 0.136$).
- Visuals: slide 30's channel diagram redrawn (sent on the left, received on the right,
  four arrows with 0.95, 0.05, 0.1, 0.9); the same as a tree with four leaves, 0.38, 0.02,
  0.06 and 0.54, adding to 1; a 2 by 2 table of the four joint probabilities, sent by
  received, shaped like a confusion matrix, with the "received 1" column (0.38 and 0.06,
  total 0.44) marked for part (b); step panels for part (b). No demo: the effect of the
  share of ones sent on part (b) is a Bayes idea, and week 4 is the place for it.
- Kept questions:
  - 01:53:26, if a sent 0 is not correctly received, what could it be (only a 1).
  - 01:59:46, whether events named $A, B, C, D$ instead of $A$ and $\bar{A}$ are fine if
    defined (yes).
  - 02:00:29, whether there is a real application of conditional and total probability
    (answered by the writer, above).
- Corrections to carry:
  - At 01:54:05 $P(B \mid A)$ was read as 0.9; it is 0.95, as on the slide and in the ink.
  - The two answers, 0.44 and 0.863, were not said aloud; they are slide 30's. Slide 30
    gives 0.863; $\frac{0.38}{0.44} = 0.86364$, which rounds to 0.864.
  - At 01:51:58 "mutually exhaustive" was said for "mutually exclusive and exhaustive".
  - At 01:50:58 "0 is received" was said for "0 is transmitted" and corrected.
- Added beyond the lecture: the tree and the 2 by 2 table; the "38 of every 44" reading;
  the link to recall and precision; the plain answer on applications; the self-test values.
- Smaller items to carry: the students' first answers to $P(\text{1 sent})$ and
  $P(\text{0 sent})$ (60 and 50 percent, 01:46:20) were slips and are not repeated; the
  instructor read the problem twice and asked the class to read it carefully, which the
  post turns into a sentence-by-sentence table of statement and notation.
- Links: post 06 (the law), post 01 (formula), post 02 (product form), post 03 (the two
  directions on the loan table), `ml/week-01/03-when-the-data-is-wrong` (confusion matrix,
  recall), `ml/week-02/06-judging-a-model-and-the-workflow` (precision), week 4's Bayes
  post (file name from the week 4 map).

## Course notes (for the week page, not a post)

- 00:00:41 to 00:00:49: the greeting.
- 00:43:39: a student asked whether they may take a screenshot of the slide on screen;
  the lecture went on, implicitly yes.
- 01:20:36: the case without replacement was left for the class, to come back to later
  (post 05 finishes it).
- 01:24:02: slide 21's practice problems were left for the class to try; post 05 gives
  them with answers closed. 01:56:10: go through the other examples and the exercise
  problems.
- 01:57:16 to 01:57:56: the summary: conditional probability, independent events, total
  probability. Next class: Bayes' theorem, called a very important theorem.
- 01:57:56: printouts of the slides are not allowed in the EC-2 exam, which is closed book.
  The comprehensive exam is open book; the slides will be given out, watermarked, by the
  operations team, to print and bring.
- 01:58:31 and 01:58:49: any calculator except a programmable one is allowed, scientific
  ones included. (This settles what week 2's notes left unclear.)
- 01:59:01: in the exam, write one or two steps that show how the answer was reached; the
  steps carry marks.
- 02:00:11: the EC-2 exam covers the first eight lectures; EC-3 covers the whole course,
  all 16 lectures.
- 02:01:09: a student said the class discusses the course in a messaging group where
  question papers are shared, which confuses some. The advice: discuss among yourselves,
  write to the instructor or the section's learning facilitator with a problem, and
  practise the problems, since a new idea that seems understood is soon forgotten without
  practice.
- 02:02:35: the slides are on Taxila, the course site; the annotated copies were not saved
  this time and will be uploaded from next time.

## Shared terms

Each term is defined in one post; the others give a one-line reminder and a link. Terms
marked (ism week 1), (ism week 2) or (ml) are already in `terms.md` and are reminded, not
defined again.

| Term | Meaning | Symbol | Defined in |
| --- | --- | --- | --- |
| conditional probability, given, conditioning event | The probability of $B$ once $A$ is known to have happened; read "B given A"; $A$ is the event after the bar | $P(B \mid A)$ | 01 (named as a ratio in `ism/week-02/07`, with no row in `terms.md`) |
| $P(B/A)$, $\mathbb{P}$ | The slides' other ways of writing $P(B \mid A)$ and $P$; the slash means "given", not division | | 01 (one clause) |
| reduced (new effective) sample space | The condition taken as the whole sample space, everything outside it excluded |  | 01 |
| $\Omega$ | Another symbol for the sample space, used on slide 05 | $\Omega$ | 01 (one clause) |
| unconditional probability | $P(B)$ with no condition, as against $P(B \mid A)$ |  | 01 |
| multiplication rule, chain rule of probability (not the calculus chain rule of `ml/week-04/04`) | The chance of several events together as a product of conditional probabilities | $P(A \cap B) = P(A)\,P(B \mid A)$ | 02 (the two-event form is shown in 01 and named there ahead) |
| mutually independent, pairwise independent | The pairs and the whole set all pass the product test; only each pair passes it |  | 02 |
| contingency table | A table of counts of two categorical variables, one by rows and one by columns |  | 03 |
| $A'$ | The slides' dash for the complement $A^c$ | $A'$ | 04 |
| tree diagram | Branches for each stage, labelled with probabilities given the stages before; multiply along a path, add the paths |  | 05 (first drawn, for picks without replacement); 06 reminds it and adds the paths for the law |
| with replacement (named in `ml/week-04/06`), without replacement | Each item picked is put back before the next pick; it is not, so the group shrinks |  | 05 |
| exhaustive events (the "covering $S$" of `ism/week-02/04`) | Events whose union is the whole sample space |  | 06 |
| partition | A set of mutually exclusive and exhaustive events: pieces of $S$ with no gaps and no overlaps | $A_1, \dots, A_k$ | 06 |
| law (theorem) of total probability | For a partition and any event $B$, $P(B)$ is the sum of $P(B \mid A_i)\,P(A_i)$ | $\sum_i P(B \mid A_i)\,P(A_i)$ | 06 |
| distributive law (of sets) | Intersection spreads over union: $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$ |  | 06 |
| $\bar{A}$ | The slides' bar for the complement $A^c$ | $\bar{A}$ | 07 (post 05 mentions it once, for slide 20, and writes $(A \cup B)^c$) |
| binary channel | A link that sends only 0 and 1, where each can arrive flipped |  | 07 |
| Bayes' theorem | Named only: finding $P(A \mid B)$ from $P(B \mid A)$ | | named in 07; defined in week 4 |
| sample space, event, complement, union, intersection, mutually exclusive, Venn diagram (ism week 2) | | | reminded in 01 to 07 |
| addition rule, complement rule, axiom (ism week 2) | | | reminded in 03, 04, 05, 06 |
| independent, dependent events (ism week 2) | | | reminded in 01, 04 and 05 |
| false positive, false negative, confusion matrix, recall, precision (ml) | | | reminded in 01, 03, 05, 07 |
| confidence of a rule (ml) | | | reminded in 01 as a conditional probability |
| IID (ml) | | | reminded in 02 and 05 |
| mean from a table of counts (ism week 1) | | | reminded in 06 |

The product rule of `ml/week-02/07` and the "multiplication rule for independent events"
of slide 14 are the same formula, $P(A \cap B) = P(A)\,P(B)$: post 05 says so in one line.

At handover, `terms.md` gets a row for conditional probability with post 01, and a note on
the row for independent events that it is restated through conditioning in post 01.

## Questions

Questions in all: 38 put by students (the transcript's `[Q]` marks). 30 are kept in posts
(01: 2, 02: 1, 03: 6, 04: 5, 05: 7, 06: 6, 07: 3; post 04 answers 00:55:21 and 00:56:15
together, post 05 takes 01:02:10 and 01:02:24 as one item, and post 05 also keeps the
summary at 01:12:33 and the objection at 01:20:10, remarks inside other exchanges), and 8
are course matters under Course notes (00:43:39 and the seven from 01:57:56 on). Class
answers that show a misconception are kept too: 00:21:30 and 00:23:27 (post 03), and
00:42:04 (post 04).

## Questions for the owner

1. **Post 02 kept separate.** The multiplication rule covers six minutes of lecture and
   could be the last section of post 01. Recommendation (the checker agrees): keep it
   separate. Post 01 is full with the definition, the shrunken sample space and
   independence, and the rule for $n$ events, its derivation and the mutual independence
   point are a topic of their own.
2. **Notation for the complement.** Week 2 writes $A^c$; this week's slides write $B'$
   (example 3) and $\bar{A}$ (slide 20 and the channel). Recommendation: keep the dash in
   example 3 (post 04) and the bar in post 07, so the posts match the slides used for
   revision and the open-book exam, and say once in each post that it means $A^c$. Post 05
   writes $(A \cup B)^c$ for slide 20's one bar and says the slides use a bar.
3. **Letters in example 1.** Recommendation: the deck's letters ($A$ = does not default,
   $B$ = middle-aged), matching slide 08, with one paragraph on the swap made in class as
   the reason to name events in words first.
4. **Bayes' theorem.** Post 07 computes $P(A \mid B) = 0.864$ as the class did, names
   Bayes' theorem, and links to week 4 without stating the theorem in general.
   Recommendation: keep it so, and let week 4 open from this example if its map wants to.
5. **Demos.** Three are proposed: the loan table (post 03), group size with and without
   replacement (post 05), and the customer mix (post 06, optional). Recommendation: build
   the first two; for post 06 use the three small multiples unless you want the slider.
6. **Added answers.** The question on real applications (02:00:29) got no real answer in
   class; post 07 answers it from general knowledge. The blood test figure in post 01 uses
   made-up counts. Say if either should go.
7. **Slide pictures.** None is proposed for use as it is. Every table, Venn diagram, tree
   and the channel diagram is redrawn, and the ink is typed out into step panels.
