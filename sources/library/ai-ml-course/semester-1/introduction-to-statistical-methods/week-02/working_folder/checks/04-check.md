# Check of 04-experiments-sample-spaces-and-events.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events.md`.
Plan: topic-map.md, section 04. Sources read: transcript 01:02:37 to 01:12:31 and 01:17:17 to
01:19:42, slides 22 to 30, the writer brief, the voice sample (week 1 post 05), and the
headings and opening lines of posts 05, 06 and 07.

Counts: A 4, B 2, C 2, D 4, E 1, F 0.

## What was checked and found right

- Every sample space: die $\{1, \dots, 6\}$, coin $\{H, T\}$, chip $\{a, r\}$, three calls
  (8 outcomes, $2 \times 2 \times 2$), number of voice calls $\{0, 1, 2, 3\}$, a die with 6
  on every face $\{6\}$.
- Every event, complement, union and intersection: $A^c = \{4, 5, 6\}$;
  $A \cup B = \{1, 2, 3, 4, 6\}$; $A \cap B = \{2\}$; 5 lies in the complement of the union;
  $2^6 = 64$ events; with a 2 thrown, "less than 4" and $S$ occur and "getting 4" and
  $\varnothing$ do not; the 2 is in "less than 4", "even" and "at most 2".
- Every pair: odd and even are mutually exclusive; $\{1, 2, 3, 4\}$ with $\{4, 5, 6\}$ meet
  in $\{4\}$; with $\{3, 4, 5, 6\}$ in $\{3, 4\}$; both pairs cover $S$; heads and tails are
  mutually exclusive. All as the transcript at 01:12:08 and slide 30.
- Every Test yourself answer: Q1 $\{vvd, vdv, dvv\}$ and its five-outcome complement; Q2;
  Q3; Q4 one card in common and $13 + 4 - 1 = 16$; Q5 three pairs and $36 - 3 = 33$; Q6
  4 and 6, $B \cap A^c$. All right.
- Figures, from their coordinates: in `events` each loop encloses exactly the tiles named
  (loop 13 to 149 covers tiles 1 to 3; loop 151 to 195 covers tile 4; the last panel has no
  loop). In `complement` 1, 2, 3 lie within 52 of the centre (100, 92) and 4, 5, 6 outside;
  the shading path is the rectangle minus that same circle. In `union` every number sits in
  the region the prose gives; the lens corners $y = 234 \pm \sqrt{48^2 - 30^2} = 234 \pm
  37.47$ are right. In `exclusive` the odd and even circles are 112 apart with radius 42, so
  they do not touch; in the two lower panels 4, and 3 and 4, lie inside both circles and
  every other number inside one only; lens corners $\pm 29.39$ are right. Captions and
  aria-labels match what is drawn.
- Demo: the cycle `(place + 1) % 4` runs neither, A only, B only, both, as line 132 says;
  the start `[1, 3, 1, 2, 0, 2]` is $A = \{1, 2, 3\}$, $B = \{2, 4, 6\}$. For each face,
  `inA` is place 1 or 3 and `inB` is place 2 or 3, so "not A", "A or B" and "A and B" are
  `!inA`, `inA || inB`, `inA && inB`, all right. With $A$ or $B$ empty the lines read
  "{ }, empty", "not A" is all six when $A$ is empty, and "mutually exclusive: yes", which
  is right (the empty set shares nothing with any event). The tap band and the column
  arithmetic hit the right face across the 340 width. Region centres (44, 112, 170, 228)
  fall in the right regions for up to six faces per region. The answer at line 257 is right.
- The two-headed coin (line 18). Sound, and better than the source. The transcript at
  01:04:53 has "a coin biased so that it always lands heads"; "biased" usually means
  unequal chances that are both above zero, so a coin that always lands heads is in effect a
  two-headed coin, and saying so is clearer. "A coin weighted so that heads comes up more
  often is still a random experiment, because tails can still come up" is correct: unequal
  chances matter to the classical count of post 05, which needs equally likely outcomes,
  and not to whether the action is a random experiment.
- Stops before probability: the post uses the word only in forward links to post 05 and
  defines nothing about it.
- Every item of the plan is present: coin $\{H, T\}$, card, three calls, students listening,
  waveform, bus wait, chip, the 7 or 8 worded as the set of outcomes of $S$ that are 7 or
  8, the null event with probability 0 (by link), occurs and does not occur, the one-element
  sample space, King Lear, the software view, odd and even and the two pairs that are not
  mutually exclusive, the demo.
- Links: the Machine Learning post `week-02/07-data-and-iid` exists, and it does draw the
  36-pair grid that Q5 points to. The other links are to week 2 file names.

## A. Facts

1. **Line 22 and line 44: the King Lear reading contradicts the post's own definition.**
   The post defines a random experiment as an action "whose outcome is not known in
   advance" (line 18, slide 25). Line 22 agrees the word count fits that ("The count is
   unknown until it has been made, which fits the definition"), then adds a second test
   that the definition does not have: "to be an experiment worth repeating something must
   be left to chance, such as which page is opened". This is the writer's own reading, not
   from the transcript (at 01:19:18 the question was deferred). It changes the example into
   a different one (a random page) instead of explaining the one given, and it leaves the
   reader with two definitions. It also makes the table row (line 44) loose: if the page is
   chosen at random, "up to the words on the page" has no single bound. The sound reading,
   in the post's own terms: the text fixes the count, but nobody knows it before counting,
   and the definition asks only that the outcome is not known in advance. That is the same
   test that rules out the two-headed coin, whose result anyone can tell beforehand.
   Replace line 22 with:

   > Counting how many times a word appears in a text, such as Shakespeare's *King Lear*,
   > fits the definition in a less obvious way. The text is fixed, so the count is fixed
   > too, and counting again gives the same number. Before anyone has counted, though, the
   > number is not known, and the definition asks only that: an outcome not known in
   > advance. The two-headed coin fails the same test, because its result is known before
   > the toss. The sample space of the count is 0, 1, 2 and so on, up to the number of
   > words in the text.

   and line 44 with `| count a word in a text | 0, 1, 2, up to the words in the text |`.
   If the writer wants to keep the random page, give it one separate sentence as a second
   experiment, with the bound "up to the most words on any page".

2. **Line 107: the Java view is incomplete.** `addAll` and `retainAll` change the set they
   are called on, just as `removeAll` does. The post says a copy is needed only for the
   complement; called on `A` itself, `addAll(B)` turns `A` into the union and the
   intersection that follows is then wrong. The boolean half is also loose: "applied to
   'the outcome is in $A$'" fits `!` but not `||` and `&&`, which need "in $B$" too.
   Replace the two sentences with:

   > Events are sets, so these are the set operations of code. With Java's `Set` each
   > method changes the set it is called on, so each starts from a copy: the union is a
   > copy of `a` with `addAll(b)`, the intersection a copy of `a` with `retainAll(b)`, and
   > the complement a copy of `s` with `removeAll(a)`, a set difference. Tested one outcome
   > `x` at a time, with `inA` for `a.contains(x)`, they are `inA || inB`, `inA && inB` and
   > `!inA`.

3. **Line 49: a sample space is given to an action the post says is not a random
   experiment.** Line 26 defines the sample space as the set of outcomes "of a random
   experiment". Line 49 then gives the die with a 6 on every face $S = \{6\}$ and says
   throwing it is not a random experiment. A careful reader sees the clash. The honest
   answer to the kept question (transcript 01:17:17 to 01:18:35) is both halves, with the
   reason they fit: probability theory allows a set of outcomes with one element, and
   gives that outcome probability 1; the action is still not a random experiment, because
   with one possible outcome the result is known beforehand. Replace line 49 with:

   > A set of outcomes can have a single element. A die with a 6 on every face has the
   > outcomes $\{6\}$: the only result is 6, and it is certain, which [Three definitions of
   > probability](...) writes as a probability of 1. Probability theory allows such a set,
   > but throwing that die is not a random experiment, because its result is known before
   > the throw, as with the two-headed coin. A random experiment needs at least two
   > possible outcomes.

   Answer 2 (line 279) then reads "The die with a 6 on every face has the single outcome 6
   and is not a random experiment, since its result is known before the throw."

4. **Line 64 and line 263: "Every subset counts" is true only for a sample space with a
   finite (or countable) list of outcomes.** The post itself lists one where it fails: the
   bus wait, "any time from 0 minutes up" (line 45). For a range of numbers, not every
   subset can be given a probability, and only well-behaved sets (intervals and what is
   built from them) are events. Nothing more advanced is needed here, only the limit. Line
   64: "For a sample space with a list of outcomes, such as a die, every subset counts,
   from the empty set to the whole of $S$." Line 263: "An event is a subset of $S$; on a
   die every subset is one, including the null event $\varnothing$ and $S$ itself."

## B. Missing

1. **The word "sample point".** Slides 28, 29 and 30 define complement, union,
   intersection and mutually exclusive with "sample points", and so do most textbooks the
   reader will meet. The post never says that a sample point is an outcome. At line 18,
   after the definition of outcome, add: "An outcome is also called a **sample point**."

2. **The waveform's two questions (slide 24).** The slide asks of one transmission both
   "what waveform arrives" and "which waveform does the receiver identify as the one
   sent". It is a ready example for line 47 (what is recorded decides the sample space).
   Optional, one clause at the end of line 47: "In the same way, one signal sent over a
   channel gives one experiment if the waveform that arrives is recorded, and another if
   the waveform the receiver decides was sent is recorded."

## C. Order of terms

1. **Line 105: "The addition rule ... rests on this overlap"** names a rule the reader has
   not met, with nothing about what it does. Replace with: "The addition rule of [Three
   definitions of probability](...), which gives the chance of $A$ or $B$, subtracts this
   overlap once for the same reason."

2. **Line 7: "the IID assumption"** with a link and no reminder of what IID is. Add the
   one line: "the IID assumption of [Data, and what IID means](...), that rows are drawn
   independently from one distribution, talks of events and their chances".

## D. The reader

1. **Line 60 narrates the panels of the `events` figure.** Each panel already carries its
   question and its set ("getting 4: {4}", "less than 4: {1, 2, 3}", "all of S"), and line
   60 reads them out again in the order third, second, first. This is the week 1 fault of
   prose that narrates what step panels show. Cut line 60, and start line 62 with "The
   bottom panel asks for a 7 or an 8." The question in line 53 ("is it less than 4?") still
   leads into the figure.

2. **Line 18 ends on a contrast built as a punchline:** "Unequal chances do not stop an
   action being a random experiment; a result known for certain beforehand does." Replace
   with: "An action is a random experiment when more than one result is possible, whatever
   the chance of each."

3. **Line 72: "Pictures of events are easier to read as Venn diagrams"** gives no reason,
   and the loop picture just before was easy to read. The reason is that a Venn diagram
   shows two events, and their overlap, on one sample space. Replace the first sentence
   with: "Two events on one sample space are drawn as a **Venn diagram**: a rectangle
   stands for $S$, a circle inside it for each event, and each outcome is written in the
   region where it belongs."

4. **Voice and length against the sample.** Prose is about 2,450 words, of which about
   2,000 come before Test yourself; the sample has about 2,980. The post does not run
   long. It matches the sample in plainness, in asking before each figure, and in drawing
   every set. It departs in three small ways: the opening (line 7) is abstract where the
   sample opens on a concrete number from Machine Learning, and it lists what later posts
   use; four sentences link to post 05 with the same words (lines 7, 49, 68, 105), where
   the sample links each post once or twice (the link at line 49 can go, since line 68
   says the same thing); and two paragraph endings read as summing up for effect (D2, and
   line 126, "only the second decides the question", which is acceptable).

## E. Site rules

1. **Line 20 and line 43: "how many students in a lecture are listening".** This is the
   slide's example of a random experiment (slide 24), not a mention of the course's own
   lecture, so it does not break the site rule as written. Since the brief for this post
   asks for no mention of students or a lecture, the safe wording is "counting how many
   people in an audience are listening to a talk" and the table row `| people listening |
   0, 1, 2, up to the number present |`. The owner's call.

Otherwise clean: three front matter fields, no drawing with characters, no hex colour or
font size in any figure (the demo's hex colours follow the approved sample's dark canvas
convention), no tall formula in a sentence, no `text` block, no names of people, links use
the week's file names.

## F. Overlap

Clean. Post 05 and post 07 each restate these definitions in one sentence with a link
here; post 04's one sentence about independence (line 128) points to post 07 and does not
repeat it.

## Unsure

- Whether A4 (events on a range of numbers) is worth the words for this reader. It is a
  true limit and the post invites it by listing the bus wait, but it is a fine point.
- Whether the owner wants the random-page variant of King Lear kept as a separate example
  (A1). The reading I propose is the one the slide's own definition supports; the source
  of the slide's example (it reads like Yates and Goodman, or a similar text) was not
  available to check how its authors meant it.
- E1 is a judgement on the brief's wording, not a breach of a site rule.
- "The problems later this week" (line 7) mentions the week, which is site structure and
  not course administration; I did not count it.
