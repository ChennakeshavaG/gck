# Check of topic-map.md: ISM lecture 3 (2026-11-14)

Checked by reading the whole of `transcript.md` (00:00:41 to 02:02:52) and `slides.md`
(slides 01 to 32) against `topic-map.md`, with the "Who the posts are for", "Questions asked
in the lecture", "Step 2: the topic map" and "What we have learned" sections of the `ln`
skill as the standard. Also read: `terms.md`; the week 2 map check as the model; the
published ISM week 1 and week 2 posts the map builds on (`ism/week-01/02-the-mean`,
`ism/week-02/04`, `05`, `06` and `07`); the ML posts it links to (`ml/week-01/02`, `03`,
`05`, `06`, `ml/week-02/06`, `07`, `ml/week-04/04`, `06`); and `week-04/working_folder/slides.md`
and `week-05/working_folder/slides.md`, since no week 4 or week 5 map exists yet. Every
Library path the map names exists under `src/content/`. No existing file was changed.

Result: 6 findings marked "must fix" (1 to 6) and 20 marked "suggestion" (7 to 26). Every
number the map states is right; none is wrong (see "Numbers recomputed"). One sentence
about the ink on slide 16 claims a value the ink does not show (finding 22). The split
into six posts can stand; post 03 is the one I would split now rather than later (finding
24).

## Must fix

### Coverage, questions and time ranges

1. **The map has a "Left out" section and drops three student questions.** The skill's
   rule from week 3 on: nothing said in a lecture is left out, every question goes into a
   post, course matters go under "Course notes", and a map has no Left out list. Each item
   has a home:
   - 00:04:57, a student who joined late asks for the opening again. The answer (00:05:02)
     restates that one event can change the probability of another and what $P(B \mid A)$
     means, which post 01's headings 2 and 3 carry. Add to post 01's Kept questions:
     "00:04:57, a late joiner asks for the opening again; the answer (00:05:02) is the
     plain meaning of $P(B \mid A)$, given in headings 2 and 3, so heading 3 states that
     meaning in one sentence before the notation."
   - 00:43:14, a student who lost the connection asks for example 1 again. The answer
     (00:43:46 to 00:45:49) is the cleanest run through both parts in the deck's letters,
     with none of the earlier back and forth. Add to post 03's Kept questions: "00:43:14,
     example 1 asked for again after a dropped connection; the answer (00:43:46 to 00:45:49)
     is the model for the short side-by-side summary of parts (a) and (b) at the end of
     heading 6: $P(A \cap B) = 0.59$; $P(B) = 0.69$, part (a) 0.85; $P(A) = 0.82$, part (b)
     0.72. Its one slip, '80' for 0.82, is under Corrections."
   - 00:43:39, whether a screenshot may be taken: a course matter, already under Course
     notes. Nothing more is needed.

   Then delete the whole "## Left out" section. Replace the status sentence (lines 19 to 21)
   with: "Every stretch of the transcript is in exactly one post or, for course matters,
   under 'Course notes'. Every question is kept, in a post or under Course notes." Move the
   tally to a short "## Questions" section after Shared terms, reading: "Questions in all:
   38 put by students. 30 are kept in posts (01: 2, 02: 1, 03: 11, 04: 7, 05: 6, 06: 3;
   post 03 answers 00:55:21 and 00:56:15 together, and post 04 also keeps the summary at
   01:12:33, a remark rather than a question), and 8 are course matters under Course notes
   (00:43:39 and the seven from 01:57:56 on). Class answers that show a misconception are
   kept too: 00:21:30 and 00:23:27 (post 03)."

2. **01:43:39 to 01:44:10 belongs to post 05, not post 06.** In that stretch the instructor
   reads the gas station answer, 0.455, from slide 27 (on screen 01:43:48 to 01:44:10).
   Slide 28, the binary channel, appears at 01:44:10. Post 05 already lists slide 27, but
   its range stops at 01:43:39. Wording for post 05: "Transcript 01:24:21 to 01:44:10.
   Slides 22 to 27." Wording for post 06: "Transcript 01:44:10 to 01:57:16, 01:59:46 to
   02:00:11 (naming the events) and 02:00:29 to 02:01:09 (real applications). Slides 28 to
   31."

### Corrections and claims

3. **Post 05: "the $A_i$ must be mutually exclusive and exhaustive, or the proof fails" is
   too strong, and week 4 says the opposite.** The instructor's words (01:30:06) are that
   otherwise the proof is not valid, which is true of this proof, since it starts from
   $B = B \cap S$. The law itself needs less: the $A_i$ mutually exclusive, and together
   covering $B$. Week 4 opens by recalling this proof and loosening exactly that condition
   for Bayes' theorem ($A \subseteq \bigcup E_i$, week 4 slides 02 to 04). On one die, with
   $A_1 = \{1, 2\}$ and $A_2 = \{3, 4\}$ (not exhaustive), $B = \{1, 3\}$ gives
   $\frac12 \cdot \frac26 + \frac12 \cdot \frac26 = \frac26 = P(B)$, while $B = \{1, 5\}$
   gives $\frac16$ against $P(B) = \frac26$, because the 5 is in no $A_i$. Wording for the
   end of heading 5: "The conditions that matter: $B$ is any event, and nothing is assumed
   about it; the $A_i$ are mutually exclusive, so the pieces $A_i \cap B$ add; and the $A_i$
   cover $B$, which exhaustive guarantees for every $B$. This proof uses exhaustive to write
   $B = B \cap S$. A part of $B$ outside every $A_i$ would be missing from the sum." Add to
   Corrections: "'Otherwise the proof is not valid' (01:30:06) holds for this proof; the
   law needs only that the $A_i$ are mutually exclusive and cover $B$, the form week 4 uses
   for Bayes' theorem." Add the one-die pair above to Added beyond the lecture.

### Terms

4. **"Chain rule" already means something else in the Library.** Post 02 names the
   multiplication rule "the chain rule of probability". `ml/week-04/04-the-gradient-and-the-full-algorithm`
   (section "The chain rule, refreshed"), `ml/week-04/11` and `ml/week-04/12` teach the
   chain rule of calculus: differentiate a function inside a function and multiply. The
   reader will meet both names within a month. Wording for post 02's heading 3: "Another
   name for it, the chain rule of probability. It is a different rule from the chain rule
   of calculus in `ml/week-04/04-the-gradient-and-the-full-algorithm`; both are named for a
   chain of factors multiplied together." Shared terms row: "| multiplication rule, chain
   rule of probability (not the calculus chain rule of `ml/week-04/04`) | ... | 02 (the
   two-event form is shown in 01 and named there ahead) |". Add `ml/week-04/04` to post 02's
   Links.

5. **The tree diagram is drawn in post 04 before post 05 defines it.** Post 04's heading 6
   speaks of "branches" and its Visuals propose "a small tree for the first two picks
   without replacement, each branch labelled with its fraction". Shared terms puts "tree
   diagram" in 05. Post 04 is where the first tree is needed, and its rule (multiply along a
   path) is post 02's. Wording for post 04's heading 6, after "the multiplication rule of
   post 02": "drawn as a tree diagram: one branch for each result of a pick, labelled with
   its probability given the picks before it; a path is read by multiplying along it." For
   post 05's heading 6: "The tree diagram of post 04, here with one branch to each $A_i$
   ...". Shared terms row: "| tree diagram | ... | 04 (first drawn, for picks without
   replacement); 05 reminds it and adds the paths for the law |". Post 04's Links add post
   05 already; post 05's Links add post 04 for the tree.

6. **Post 01's heading 7 says lecture 2 did not explain where the product test comes from,
   but the week 2 post did.** `ism/week-02/07-independent-and-dependent-events`, section
   "The test: the chance of both against the product", already derives
   $P(A \cap B) = P(A)\,P(B)$ from the share $\frac{P(A \cap B)}{P(A)} = P(B)$, names that
   share the conditional probability in bold, and says why the product form is the test.
   The map's own "What the Library already holds" says so too. As worded, heading 7 sends
   the writer to teach it a second time. Wording for heading 7: "Independence seen through
   conditioning (00:07:08 to 00:09:26, and the question at 00:11:04): a two-line reminder
   of the derivation in `ism/week-02/07` (section 'The test'), with a link, then what this
   lecture adds: the same product follows from the second form, through
   $P(A \mid B) = P(A)$, the form slide 14 uses as its definition." Delete "This is where
   that test comes from, which lecture 2 did not explain."

## Suggestions

### Coverage and slides

7. **Post 02's last remark is at 00:17:26 to 00:17:48.** After the three-circle drawing the
   instructor says that for four events one more circle is drawn the same way, and the
   region common to all is what the product gives. Slide 07 appears at 00:17:48. Set the
   boundary between posts 02 and 03 at 00:17:48, and add to post 02's heading 3: "for four
   events, one more circle and one more factor (00:17:26)".

8. **Post 03, heading 4: "the class's three answers" are two.** At 00:23:27 students call
   out 46,687 and 32,219; the 38,130 is the instructor's own, written at 00:23:32 and struck
   out. Wording: "Why the denominator is 46,687 and not 32,219 (a class answer) or 38,130
   (written first on the slide and struck out)".

9. **Post 04's seven questions.** The map's count of 7 is right, but its list names
   01:20:10, which the transcript does not mark `[Q]` (it is the student's objection inside
   the 01:17:46 exchange), and leaves out 01:02:24, the same student finishing the 01:02:10
   request. List 01:02:10 and 01:02:24 as one item, and 01:20:10 as part of 01:17:46.

10. **Small teaching points said in class that no heading carries.** Each is a line in the
    post it falls in:
    - Post 03, 00:18:29: "here age and default are linked: one event affects the other",
      the reason the table needs conditional probability at all.
    - Post 03, 00:25:54: before the division the instructor says the answer must come out
      as "zero point something". A quick check that a probability lies between 0 and 1
      fits under heading 4.
    - Post 03, 00:42:04: asked what $A \cap B$ is, a student answers "probability of B".
      One clause in example 2: $A \cap B = B$ is a statement about sets, and
      $P(A \cap B) = P(B)$ follows from it.
    - Post 04, 01:15:42: the left-handed share is also $1 - P(\text{right})$, the complement
      rule, said in class beside the count $\frac{28}{300}$.
    - Post 05, 01:36:55: the distributive law extends to any number of sets, which the
      proof with $k$ events needs.

### Terms and notation

11. **Two more ways the slides write things.** Slides 08, 10, 12, 13 and 27 write
    $P(B/A)$ with a slash for $P(B \mid A)$; the reader will revise from these slides for
    the open-book exam, and a slash reads as division. Slide 05 writes $\mathbb{P}$ for $P$.
    Add to post 01's heading 3: "The slides also write $P(B/A)$; the slash means 'given',
    not division (slide 04 says to read it 'B given A'). Slide 05 writes $\mathbb{P}$ for
    $P$." Same in the corrections list beside "B by A".

12. **The bar for a complement first appears in post 04, not post 06.** Post 04's part (c)
    of example 6 uses slide 20's $\overline{A \cup B}$, and the map's correction writes it
    $P(\overline{A \cup B})$. Shared terms says 06 adds the bar. Either post 04 writes only
    $(A \cup B)^c$ and says once that the slides use a bar for the same thing, or the bar row
    moves to 04 and post 06 reminds it. I would do the first: post 06 is where the bar is
    used throughout.

13. **"Exhaustive" has a reader-side link.** `ism/week-02/04` already shows covering $S$
    and sharing nothing as two separate properties (its section on mutually exclusive
    events, and Test yourself 3, "cover every face of the die between them"). Post 05's
    heading 2 can say: "Exhaustive is the name for the first property of `ism/week-02/04`,
    covering $S$; mutually exclusive is the second." Shared terms: "| exhaustive events (the
    'covering S' of `ism/week-02/04`) | ... | 05 |".

14. **"With replacement" has two rows that disagree.** One row defines it in 04; another
    says "sampling with replacement (named in `ml/week-04/06`) ... reminded in 02 and 04".
    Wording: one row, "| with replacement (named in `ml/week-04/06`), without replacement |
    ... | 04 |", and drop "sampling with replacement" from the reminders row. Post 02 does
    not use the term (its deck example says "without putting the first back"). The
    bootstrap in `ml/assignment-1/03-one-change-at-a-time` also draws with replacement, if
    a second link is wanted.

15. **The reader has already computed a conditional probability with a direction.** The
    confidence of a rule in `ml/week-01/06-unsupervised-learning` is "of the baskets that
    hold X, the share that also hold Y", which is $P(Y \mid X)$, and that post shows "milk,
    then eggs" at 3 of 4 against "eggs, then milk" at 3 of 3. That is $P(B \mid A) \ne
    P(A \mid B)$ on numbers the reader has seen. Add a line to post 01's heading 4 (or post
    03's heading 6) and to Links, and a reminders row: "| confidence of a rule (ml) | |
    | reminded in 01 as a conditional probability |".

16. **The distributive law of sets can lean on two things the reader knows.** Arithmetic,
    $a(b + c) = ab + ac$, and the distributivity rule of a vector space in
    `mfml/week-02/02-vector-spaces`. One line in post 05's heading 4: intersection plays the
    part of multiplication and union the part of addition.

17. **Naive Bayes is week 4's, with week 4's words.** Post 04's forward line says Naive
    Bayes "assumes features independent within each class". Week 4 (slides 20 and 21) calls
    this "conditionally independent given the class label". Use that phrase, and add one
    clause: the spam features of example 6 are said to be independent over all mail, which
    is a different assumption from independence within spam and within ham.

### Teaching

18. **Post 04: give the reason complements of independent events are independent.** The
    map uses it as a check for part (c). One aligned derivation makes it a fact the reader
    has seen proved: $P(A^c \cap B^c) = 1 - P(A \cup B) = 1 - P(A) - P(B) + P(A)\,P(B) =
    (1 - P(A))(1 - P(B))$. The first step is the complement rule on $A \cup B$, whose
    complement is "neither".

19. **Post 02: say exactly what mutual independence of three events requires.** "Each
    event independent of every combination of the others" is right but hard to test. Four
    equations: the three pairs each pass the product test, and
    $P(A \cap B \cap C) = P(A)\,P(B)\,P(C)$. The two-coin example then shows the first three
    holding and the fourth failing.

20. **Post 01: the blood test grid can show the news moving the other way too.** With the
    map's counts, a positive test gives $\frac{7}{9} \approx 0.78$, up from 0.4. One line,
    or a Test yourself question, shows that news can raise a probability as well as lower
    it.

21. **Demo details.** Post 04: with nine in ten right-handed, the group size must move in
    steps of 10 so the counts stay whole (at 10: 9 right-handed, $\frac{9 \cdot 8 \cdot
    7}{10 \cdot 9 \cdot 8} = 0.700$). Post 05 (if built): two sliders for the regular and
    plus shares must keep their sum at most 1, so premium is never negative; one way is a
    single slider that drags a boundary between three stacked parts.

22. **Post 04: "The ink's $0.907^3 = 0.746$".** The ink on slide 16 shows only
    $.907 \times .907 \times .907$, unevaluated; 0.746 is the value of that product
    (`slides.md` says "the handwritten $0.907^3 = 0.746$" in that sense). Wording: "The ink's
    $0.907 \times 0.907 \times 0.907$ is 0.746, a hair above slide 18's 0.745 because 0.907
    is rounded up; the exact value is 0.7453."

23. **Post 06's two links to recall and precision, and post 03's.** Both posts say recall
    and precision are a conditional probability read two ways. Fine in both places, since
    post 03 shows it on a table of counts and post 06 on a confusion-matrix shaped table;
    post 06 can link back to post 03's sentence instead of restating it.

### Split and order

24. **Post 03: decide the split now, before writers start.** The map keeps examples 1 to 3
    together and splits after example 1 "only if the draft runs well past 2,500 words". But
    file names are settled in the map so that six writers working at once can link to each
    other; a split after drafting renumbers posts 04 to 06 after their writers have linked
    to them. Post 03 covers 44 minutes of lecture, three examples, a demo, 11 kept
    questions and 10 corrections, and the owner asked for about 2,000 to 2,500 words a
    post, picture first. Example 1 alone (the table, the three denominators, the letter
    swap, both parts, the other questions and the demo) is a full post. Examples 2 and 3
    share their own method: find the region in a Venn diagram, then divide. My
    recommendation, for the owner to decide: split now into
    `03-conditional-probability-on-a-table-of-counts.md` (example 1, 00:17:48 to 00:39:07,
    and 00:43:14 to 00:45:49) and `04-conditional-probability-with-venn-regions.md`
    (examples 2 and 3, 00:39:07 to 00:43:14 and 00:45:49 to 01:01:35), with posts 04 to 06
    becoming 05 to 07. If the owner keeps one post, the map should say the split will not be
    made later.

25. **Week 4 repeats two pieces of this week.** Week 4's slides 02 to 04 recall the proof of
    total probability (with the events renamed $E_i$ and the event $A$, where this week uses
    $A_i$ and $B$), and slides 21 and 22 prove the two-event multiplication rule inside a
    condition, $P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y)\,P(X_2 \mid Y)$, by the same
    cancellation as post 02. When week 4 is mapped, its posts should remind and link posts
    05 and 02 rather than teach them again, and say once that the letters changed. Post 02
    can add one forward line: the rule still holds when every probability in it is
    conditioned on one more fixed event, which week 4 uses for Naive Bayes.

26. **Order is sound.** Apart from findings 5 and 12, nothing is used before the post that
    explains it. The law of total probability is named ahead in post 04 (the "second adult"
    total) and post 02 names the tree ahead with a link, both fine. Post 02 is the
    shortest stretch (about 6 minutes), but with the derivation said aloud, the $n$-event
    rule, mutual against pairwise independence and the deck example it is a topic of its
    own; I agree with the map's recommendation to keep it separate. Posts 05 and 06 divide
    well: the law and its proof, then one problem that uses the law and turns a condition
    round.

## Questions: all accounted for

The transcript marks 38 questions `[Q]`. With finding 1 applied, all 38 have a home: 30 in
posts (01: 00:04:57, 00:11:04; 02: 00:14:05; 03: 00:23:54, 00:27:00, 00:27:47, 00:29:45,
00:30:40, 00:43:14, 00:45:49, 00:50:39, 00:55:21, 00:56:15, 00:59:47; 04: 01:02:10 with
01:02:24, 01:06:40, 01:10:14, 01:11:04, 01:17:46, 01:20:34; 05: 01:31:26, 01:32:51,
01:34:00, 01:34:51, 01:36:15, 01:36:51; 06: 01:53:26, 01:59:46, 02:00:29) and 8 under
Course notes (00:43:39, 01:57:56, 01:58:31, 01:58:49, 01:59:01, 02:00:11, 02:01:09,
02:02:35). Every keep is right by the skill's rule. The best ones are kept with the answer
made exact: 00:14:05 (the cancellation nobody said aloud), 01:06:40 (independence stays,
the number changes to $\frac{1}{18}$), 01:20:10 (the student is right), 01:32:51 and 01:34:51
(made exact in post 05), and 02:00:29 (answered by the writer, marked as added).

## Errors in the lecture: all carried

All 35 notes for the writer in `transcript.md` and all 7 in `slides.md` are carried into
the map under the right post, each with the right correction. The one note with nothing to
carry is at 01:01:18 (when the part (d) fraction was written on slide 11), which is about the
ink's timing. Two the notes do not make and the map adds correctly: the instructor's step
"$C$ independent of both $A$ and $B$" (post 02, with a sound two-coin counterexample), and
slide 23's weaker condition and stray comma (post 05). Finding 3 adds one.

## Numbers recomputed

All right.

- Post 01: $\frac{8}{20} = 0.4$; negatives $1 + 10 = 11$, $\frac{1}{11} = 0.0909$; (with
  finding 20) positives $7 + 2 = 9$, $\frac79 = 0.778$.
- Post 02: $\frac{4}{52} \cdot \frac{3}{51} = \frac{12}{2652} = \frac{1}{221} = 0.0045$; two
  coins: each pair meets in HH only, $\frac14 = \frac12 \cdot \frac12$, and
  $P(A \cap B \cap C) = \frac14 \ne \frac18$, $P(C \mid A \cap B) = 1$.
- Post 03: rows $10503 + 27368 + 259 = 38130$, $3586 + 4851 + 120 = 8557$; columns 14089,
  32219, 379; total 46687. $\frac{27368}{46687} = 0.5862$, $\frac{32219}{46687} = 0.6901$,
  $\frac{38130}{46687} = 0.8167$; part (a) $\frac{27368}{32219} = 0.8494$, from rounded
  figures $\frac{0.59}{0.69} = 0.855$; part (b) $\frac{27368}{38130} = 0.7178$,
  $\frac{0.59}{0.82} = 0.7195$; $\frac{4851}{32219} = 0.1506 = 1 - 0.8494$;
  $\frac{259}{379} = 0.6834$; example 2 $\frac{0.05}{0.6} = 0.0833$; example 3 (a), (b), (c)
  0.5 each, $0.5 - 0.25 = 0.25$, $0.5 + 0.5 - 0.25 = 0.75$, (d) $\frac{0.5}{0.75} = 0.667$;
  $0.25 = 0.5 \times 0.5$.
- Post 04: $\frac{1}{30}$, $\frac{1}{30}$, $\frac{6}{30} = \frac15$; two L cards
  $\frac26 \cdot \frac16 = \frac{1}{18}$. $\frac{272}{300} = 0.9067$, $\frac{28}{300} = 0.0933$;
  $\left(\frac{272}{300}\right)^3 = 0.7453$, $0.907^3 = 0.7461$, $0.9^3 = 0.729$;
  $\left(\frac{28}{300}\right)^3 = 0.000813$, $0.093^3 = 0.000804$, $1 - 0.000813 = 0.9992$.
  Without replacement $\frac{272 \cdot 271 \cdot 270}{300 \cdot 299 \cdot 298} = 0.7445$,
  gap to 0.7453 is 0.00077, under 0.001; $\frac{28 \cdot 27 \cdot 26}{300 \cdot 299 \cdot
  298} = 0.000735$, $1 - 0.000735 = 0.99926$; second adult
  $\frac{272}{300} \cdot \frac{271}{299} + \frac{28}{300} \cdot \frac{272}{299} =
  \frac{68}{75} = \frac{272}{300}$. Demo at nine in ten: 0.700 (10), 0.716 (20), 0.724
  (50), 0.728 (300), against 0.729. Spam $0.24$, $0.76$, $0.24$, and the unit square 0.24,
  0.36, 0.16, 0.24. Marbles $\frac{25}{169} = 0.148$, $\frac{5}{39} = 0.128$; bulbs
  $0.8598$ without and $0.9875^{12} = 0.8599$ with replacement; airports
  $\frac{9}{45} = \frac{11}{55} = 0.2$, $0.45 \times 0.20 = 0.09$.
- Post 05: $0.12 + 0.21 + 0.125 = 0.455$; not filling $0.28 + 0.14 + 0.125 = 0.545$; six
  leaves add to 1; (finding 3) one-die pair $\frac26$ and $\frac16$ against $\frac26$.
- Post 06: $0.38 + 0.06 = 0.44$; $\frac{0.38}{0.44} = 0.8636$; leaves 0.38, 0.02, 0.06, 0.54
  add to 1; $\frac{0.54}{0.56} = 0.964$; $\frac{0.06}{0.44} = 0.136$.

## Rules

No person's name (the slide 15 picker is left out, as the map says), no em or en dashes,
and the six file names are lower case with hyphens.

## Unsure

- Finding 3: the lecture's own words are "otherwise the proof is not valid", which is true;
  the finding is about not stating more than that, so that week 4's looser condition does
  not read as a contradiction.
- Finding 24 is a judgment on length. One post for examples 1 to 3 can work if the letter
  swap really compresses to a paragraph and the demo carries most of example 1.
- Finding 12: the choice between introducing the bar in post 04 or in post 06 is the
  owner's; either is consistent once Shared terms says which.
