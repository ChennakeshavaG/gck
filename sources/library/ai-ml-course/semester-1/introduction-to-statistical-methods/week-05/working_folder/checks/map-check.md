# Check of topic-map.md: ISM lecture 5 (2026-11-28)

Checked by reading the whole of `transcript.md` (00:00:11 to 02:00:09) and `slides.md` (slides
01 to 34) against `topic-map.md`, with the `ln` skill ("Who the posts are for", "Questions
asked in the lecture", "Step 2: the topic map" and the week 3 rule in "What we have learned")
as the standard. Also read: `terms.md`; the week 4 map in full (the boundary); the week 3 map's
header, post list, shared terms and Left out; the week 2 map check (the model for this
report). Every published post the map links to exists under `src/content/`; the claims made
about `ism/week-01/02-the-mean`, `ism/week-01/index`, `ism/week-02/06-probability-worked-examples`,
`ml/week-01/05`, `ml/week-02/07`, `ml/week-02/08`, `ml/week-02/09` and `ml/week-03/02` were
checked in the posts themselves. Slide pictures were not opened: `slides.md` reads the ink in
detail and nothing in the map depends on a reading it leaves in doubt. No existing file was
changed.

Result: 8 findings marked "must fix" (1 to 8), 24 marked "suggestion" (9 to 32). One number
is wrong (finding 7); every other number the map states is right. See "Numbers recomputed" at
the end. The split into six posts should stay.

## Must fix

### Coverage and time ranges

1. **Four stretches are claimed by a post and by Course notes.**
   - 00:00:11 to 00:00:22 is in post 01's range and is also the first Course notes line.
   - 00:16:34 to 00:17:58 ("the meeting window is on screen") spans post 01 (00:16:37), post 04
     (00:16:45 to 00:17:53) and post 02 (from 00:17:53).
   - 01:32:14 to 01:32:55 ("the Session 5 deck is opened") is inside post 04's range, which runs
     to 01:32:55.
   - 01:57:14 ("the lecture stops at the expected value") is inside post 06's range, and post
     06 heading 9 already says what comes next.

   Wording. Post 01's first line: "Transcript 00:00:22 to 00:15:37, ...". Course notes: "00:00:11
   to 00:00:22: the start, before the recap." stays; replace the meeting window line with
   "00:16:34 to 00:17:58: only the meeting window is on screen; the talk in this stretch is in
   posts 01, 04 and 02." Replace "01:32:14 to 01:33:26: the Session 5 deck is opened" with
   "01:32:55 to 01:33:26: the Session 5 deck is opened (from 01:32:14 the screen shows the file
   window while the question at 01:32:07 is answered, in post 04)." Replace the 01:57:14 line
   with "01:57:14: expectation and variance continue next class (said inside post 06's range;
   post 06 heading 9 carries it)."

### Taught twice across weeks 4 and 5

2. **Post 01 heading 9 (added) teaches again what week 4 post 04 heading 7 teaches.** Week 4
   post 04 heading 7 ("So when is Bayes' theorem needed? ... Second, when there are many
   features ... most combinations never occur in the data") already gives the estimation reason,
   with a figure: the 3 by 3 by 2 by 2 = 36 combinations of the play-tennis features with the
   14 days dropped in, most cells empty. Post 01 heading 9 gives the same reason as new ("With
   $2^n$ combinations most are never seen even once"). The week 5 map's own summary of week 4
   post 04 ("the weather and play table, raw rows to a frequency table, comparing only the
   numerators; maximum a posteriori named only") leaves heading 7 out, so the writer cannot
   know. Wording for "What the Library already holds", week 4 post 04: "...comparing only the
   numerators; heading 7, when Bayes' theorem is needed: with several features most
   combinations never occur in the data (36 combinations of the four play-tennis features
   against 14 days, drawn as a mostly empty grid); maximum a posteriori named only." Wording for
   post 01 heading 9: "The cost that matters more than time (added, building on week 4 post 04
   heading 7): a reminder in two lines and a link to its grid of 36 combinations against 14
   days. What is new here is the count: without the assumption each class needs a probability
   for every one of the $2^n$ cells of that grid, and most cells have no data; with it, each of
   the $2n + 1$ numbers is a count over all the data for one feature. Post 02's 'Dear Friend' is
   a combination no training email contains, yet the product scores it. The lecture gave the
   reason as computation time (00:08:37, 00:10:52; the slide says 'computationally efficient'):
   that is true, and the estimation reason is the deeper one."

3. **Post 01 heading 10 (added) repeats week 4 post 05 heading 11.** Week 4 post 05 heading 11
   says, with the length and area example, that "a redundant feature (`ml/week-01/05`) is the
   extreme case, and Naive Bayes counts its evidence twice." Post 01 heading 10 teaches the same
   thing from `ml/week-01/05` alone. What is new in heading 10 is the consequence: the printed
   probabilities are too confident while the ranking usually holds. Wording: "What the
   assumption costs (added, short): week 4 post 05 showed with length and area that Naive Bayes
   counts a redundant feature's evidence twice (reminder and link; the redundant feature of
   `ml/week-01/05`). The consequence for the classifier: the probabilities it prints are often
   too confident, while the ranking of the classes is usually still right, and the ranking is
   what classification uses." Add week 4 post 05 heading 11 to the week 4 post 05 line of "What
   the Library already holds" and to post 01's Links.

### Taught twice inside the week

4. **The probability distribution of a random variable is defined in post 05 and again in post
   06.** Post 05 heading 7 defines it ("its probability distribution gives the probability of
   each value"), and the Shared terms row says "probability distribution of a random variable |
   05". Post 06 heading 1 defines it again from slide 30. Slide 30 was first on screen at
   01:40:12, inside post 05's range, while the lecturer separated the two ideas, so post 05 is
   the right owner. Wording for post 06 heading 1: "The probability function (slide 30): a
   reminder in one line of post 05's definition of the distribution, then its name and notation,
   $f(x) = P(X = x)$ (the slide also writes $p(x)$), and the three ways to give it: a table, a
   graph or a formula."

### Statements that are wrong

5. **Post 06 heading 7: "It equals the plain average of the values only when they are equally
   likely" is false**, and the map's own self-test shows it: the number of heads in two tosses
   takes 0, 1, 2 with $\frac14, \frac12, \frac14$, so $E(X) = 1$, which is the plain average of
   0, 1 and 2. Any distribution symmetric about the middle value does the same. Wording: "It is
   the plain average of the values when the values are equally likely, as for the die; in
   general it is not: the driving test gives $E(X) = \frac{5}{3} \approx 1.67$ attempts, against
   a plain average of 2. (A distribution symmetric about its middle value also gives the plain
   average, as the self-test on two tosses shows.)"

6. **Post 03 heading 9 and post 04 heading 15 disagree on what is done in practice, and the
   lecture's own two answers are not set side by side.** Post 03 heading 9 says, rightly, that
   "in practice the smoothed table is built once, for every word, before any message arrives".
   Post 04 heading 15 says "in practice smooth when a zero is there". The lecture said both: at
   01:00:35 that for text Laplace smoothing is used "whether or not a zero actually occurs", and
   at 01:19:25 that in real use it is applied only when a zero is there. The table is built
   before the message is known, so whether a word of a future message has a zero count cannot
   be known when it is built; that is why the smoothed table is the usual practice. Wording for
   post 04 heading 15: "Smoothing when no count is zero (the questions at 01:19:25, 01:20:26,
   01:21:23, 01:31:19, 01:32:00): in an exam the question says whether to smooth. The lecture
   gave two answers for practice: smooth always for text (01:00:35), and smooth only when a zero
   is there (01:19:25). The first is the usual practice, since the table is built before any
   message arrives (post 03 heading 9). Without smoothing, nothing is added below either. The
   claim that smoothing never changes the decision is not true (see Corrections); it usually
   does not when the counts are large." Add to post 04's Corrections: "01:00:35 and 01:19:25: the
   lecture says both that text classifiers smooth whether or not a zero occurs and that in
   practice smoothing is used only when a zero is there; the first is the usual practice."

### Errors in the lecture not carried

7. **Post 03 heading 8: the real posteriors are 0.0076 and 0.9924, not 0.0077 and 0.9923.**
   From the unrounded products, $1.0284 \times 10^{-5} / 1.3443 \times 10^{-3} = 0.0076499$
   and $0.9923501$. Rounded to four places they
   are 0.0076 and 0.9924. The transcript note at 00:57:24 and the note under slide 18 in
   `slides.md` both say 0.0077 and 0.9923, so the writer must not take them from there. With
   the slide's rounded 0.00001 and 0.00133 they are 0.0075 and 0.9925, as the notes say.
   Wording: "divided by their sum $0.00134$, they are about 0.0076 and 0.9924 (0.0075 and 0.9925
   from the slide's rounded numbers)." The map's Status line ("Every number below was
   recomputed with exact fractions") holds once this is fixed.

8. **Post 03: the note at 00:54:57 is not carried.** The ink on slide 18 writes
   $P(N \mid L, M)$ and $P(S \mid L, M)$, and the lecturer calls the denominator "$P(L, M)$", for
   a message of Lunch and four Moneys; the slide's own conclusion writes $L, M^4$. Add to post
   03's Corrections: "00:54:57 and the ink on slide 18: the condition is written '$L, M$' and the
   denominator called $P(L, M)$ for short; the message is Lunch and four Moneys, so it is
   $P(L, M, M, M, M)$, which the slide's conclusion writes $P(\cdot \mid L, M^4)$."

## Suggestions

### Coverage, times and the record

9. **The play-tennis remark is spoken inside post 03's range.** The transcript puts "the second
    example (play tennis) is of the same kind" under 00:57:24, with slide 19 on screen only from
    00:57:58. Post 02's range line: "and the remark at 00:57:24 to 00:57:58 (in post 03's
    stretch, moved here) that Example 2 (play tennis, slide 19, on screen 00:57:58 to 00:58:04)
    is of the same kind and left to the class". Post 03's range then reads "00:35:40 to 00:57:24".

10. **"A student said four" is at 01:16:20, not 01:17:13.** The Questions section lists 01:17:13
    among the class answers kept; the answer "four" to "how many words in Sports" comes at about
    01:16:20 to 01:17:04. Change 01:17:13 to 01:16:20 there.

11. **The random variables stretch: "about 27 minutes".** 01:33:26 to 02:00:09 is 26 minutes 43
    seconds, but about 4 of them are course matters (01:33:26 to 01:34:35, 01:57:14 to 01:58:34,
    01:59:24 to 02:00:09). The teaching is 01:34:35 to 01:57:14 plus the two notation questions
    (01:58:34 to 01:59:24): about 13 minutes for post 05 and about 10.5 for post 06. Wording for
    Questions for the owner 2: "(01:33:26 to 02:00:09; about 23 minutes of teaching: 13 for post
    05, 10.5 for post 06; continued in lecture 6)". See "The random variables stretch" below for
    the judgment.

12. **Week 3's file names are now in the week 3 map** (drafted, not approved):
    `01-conditional-probability`, `02-the-multiplication-rule`, `05-the-law-of-total-probability`.
    Change "ism week 3 (map being drafted; file names not settled)" to "ism week 3 (map drafted
    2026-12-12, not yet approved): `ism/week-03/01-conditional-probability`,
    `ism/week-03/02-the-multiplication-rule`, `ism/week-03/05-the-law-of-total-probability`; confirm
    when that map is approved." Post 02 and post 04 can then name the total probability post.

### The boundary with week 4

13. **Post 01 heading 3 repeats week 4 post 05's paragraph.** Week 4 post 05 heading 1 already
    says that the Naive Bayes classifier applies Bayes' theorem with the class as the hypothesis
    and the features as the evidence, assuming conditional independence given the class, and its
    Added list gives "why naive" in one sentence, "more in week 5". Both maps agree that week 5
    defines the term, so this is not a double definition, but the wording should build on week
    4: "The Naive Bayes classifier, and why 'naive': week 4 post 05 named it in one paragraph
    (reminder and link). The full definition here: ... 'Naive' because real features seldom are
    conditionally independent (the words 'Dear' and 'Friend' do go together), and the
    classifier often works well anyway."

14. **Post 02 heading 11: today's weather is a combination none of the 14 days has.** Today is
    (Sunny, Hot, Normal, False); the Sunny rows are 4, 5, 6, 10 and 14, none of them Hot. So the
    full table of week 4 post 04 heading 7 has no data for this cell, and only the product
    scores it. One line under the worked answer, linking week 4 post 04's grid and post 01
    heading 9. This is the second example of the week, after "Dear Friend", of the point post 01
    makes.

15. **Post 04 heading 17: week 4 post 03 heading 6 already lists where Naive Bayes is used**
    (spam filtering, sentiment analysis, document categorisation, medical diagnosis, named at
    week 4's 01:01:43). Link it rather than list the uses again.

16. **Nothing else is taught twice across the boundary.** Checked: conditional independence, the
    thunder example, the comma as "and" and the product formula are reminders with a link in post
    01 heading 2, as week 4's map asks; the parameter count is derived only here, and week 4 post
    05 gives only the $n = 3$ result and says so; comparing numerators (week 4 post 04 heading 8)
    is reminded in posts 02, 03 and 04; MAP is named in week 4 and defined in post 02, as both
    maps' term tables say; "$X = x_i$" is read in week 4 post 05 and the random variable defined
    in post 05 here; the frequency table steps 1 to 3 are week 4's and reminded in post 02
    heading 7. The two maps agree on the owner question about where the count is derived.

### Content and teaching

17. **Post 02 heading 2: MAP comes from the slide, and $\arg\max$ needs a line.** Slide 11 was on
    screen for 14 seconds and its four steps were not read aloud; the lecture's own words on the
    rule are the answer at 01:32:07 (post 04). Add "(slide 11, shown for 14 seconds and not read
    aloud; the lecture states the rule in words at 01:32:07)", and explain $\arg\max_y$ as "the
    value of $y$ that makes the expression largest, not the largest value itself: the key of the
    largest entry in a map, which a loop keeping the best key so far finds".

18. **Post 01 counts yes or no features; posts 02 to 04 score words by counts.** Post 01's
    $2n + 1$ is for $n$ binary features (each word present or absent). The examples score only
    the words in the message, each factor a share of the class's words, which is post 04's
    $\frac{N_{ic} + 1}{N_c + T}$; absent words contribute nothing. Both rest on the same
    assumption, and the saving is of the same kind (per class, one number per word instead of one
    per combination of words). This reader will ask why the absent words are not multiplied in.
    One sentence in post 02 heading 8: "The examples use the words' counts: each factor is the
    share of the class's words that are this word, and words not in the message are left out.
    Post 01 counted the numbers for yes or no features; the counting here needs, per class, one
    number per word, the same kind of saving."

19. **Lowest terms.** Post 02 heading 9: $\frac{420}{471} = \frac{140}{157}$ and $\frac{51}{471}
    = \frac{17}{157}$. The "Dear Money" self-test: $\frac{51}{72} = \frac{17}{24}$.

20. **The SQL analogy in post 02 has been used twice before.** `ism/week-01/02-the-mean` builds
    the frequency table as `SELECT hours, COUNT(*) ... GROUP BY hours`, and week 4 post 04 uses
    "a `GROUP BY` and a division". Say "the same `GROUP BY` as week 1's frequency table, now
    grouped by word and class", so it reads as a callback.

21. **Post 03's demo needs a rule for the priors.** Slide 18 takes them from the smoothed table
    ($\frac{21}{32}$, $\frac{11}{32}$); post 02 and the usual way take them from the emails
    ($\frac{17}{24}$, $\frac{7}{24}$). With $\alpha = 1$ and the email priors, Lunch and four
    Moneys give $1.11 \times 10^{-5}$ and $0.00113$, not the slide's numbers. Recommendation: the
    demo keeps the email priors and says so under the bars, and the post shows slide 18's
    numbers in its still figure. Either way the class is the same.

22. **Additions not marked as additions.** Post 02 heading 8 ("8 of the 17 normal emails" and "8
    of the 17 normal words" are the same count) and post 03 heading 9 ("the smoothed table is
    built once") go beyond the lecture; add both to the Added lists. In post 05 heading 5, "the
    larger face, or the number of sixes" are added examples; the lecture gave the numbering and
    the sum.

23. **Post 04 is heavy.** 36 minutes, 18 headings, 20 questions, a Java snippet, a practice
    example and a counterexample, against the owner's 2,000 to 2,500 words. The repeated
    questions compress well (the vocabulary question was asked seven ways, smoothing without a
    zero five ways). Recommendation: one post, with heading 4 folded into heading 3, heading 7
    into heading 6, heading 8 kept to three sentences, Example 5 closed under Answers, and
    heading 16's snippet at about ten lines. If it still runs long, the map's alternative split
    after heading 12 is the natural cut.

24. **Post 04 heading 13: the second half of the note at 01:30:13.** If an unseen word were kept,
    smoothing would give it $\frac{1}{N_c + T}$ in each class: $\frac{1}{25}$ for Sports and
    $\frac{1}{23}$ for Not Sports. That tilts the answer toward the class with fewer words, which
    is a reason for leaving such words out, beyond habit. One sentence.

25. **Post 01's demo adds little to a still figure.** The table of counts for $n = 1, 2, 3, 10,
    30$ already shows exponential against linear growth, and the valuable part, the cells drawn
    one by one, needs only small $n$. Small multiples for $n = 1, 2, 3, 4$ (the full table beside
    the $2n + 1$ cells) teach the same without a script. Keep the demo only if the owner wants
    one here.

26. **Post 05 and post 01: the features are random variables.** $X_1, \dots, X_n$ and $Y$ in post
    01 are binary random variables, and $P(X_1, \dots, X_n \mid Y)$ is their joint distribution,
    defined in post 01 before post 05 defines a random variable. Add to post 05: "The features
    $X_j$ and the class $Y$ of post 01 were random variables taking 0 or 1; the table post 01
    counted was their joint distribution." And post 05 heading 10 can say that
    `ism/week-02/06` already wrote $X$ for the sum and $P(X = 2) = \frac{1}{36}$: the reader has
    used the notation, and this post names what it was.

27. **Post 06, links that save drawing and explaining.**
    - Heading 3: `ml/week-02/07-data-and-iid` already draws a fair die's distribution ("a fair
      die gives each face the same chance"); link it. Post 05's numbering of the 36 pairs is a
      discrete uniform distribution with $n = 36$; one line.
    - The coin with 0 and 1 is the Bernoulli distribution that the week 1 page names ("a column
      with two outcomes ... follows a Bernoulli distribution"); one forward clause, marked as
      added.
    - Heading 7: `ism/week-01/02-the-mean` draws the mean as the pivot on which a ruler of
      weights balances; the balance point of the bar chart is the same picture, so link it. It
      also writes $\mu$ for the population mean; $E(X) = \mu$ is that same $\mu$ when $X$ is one
      value drawn at random from the population. One clause.

28. **Post 06 heading 7: spell out the law of large numbers step.** "By the law of large numbers
    the average of many observed values tends to it" needs one line to be followed: the average
    of $N$ observations is $\sum x \cdot \frac{f_x}{N}$, each value times the share of trials
    that gave it (week 1's $\sum fx / N$); by the law of large numbers each share tends to
    $f(x)$, so the average tends to $\sum x\,f(x)$.

29. **"Expected value" means something else to this reader.** `ml/week-01/04-kinds-of-learning`
    and `ml/week-02/05` use "expected value" in the testing sense, the answer an assertion
    checks against. One clause in post 06: here it is a probability-weighted average, not the
    value expected in any single trial (3.5 is not a face).

30. **Post 06's demo: dragging one bar breaks the sum.** Once the sum is not 1, $\sum x\,f(x)$ is
    not an expected value. Show $E(X)$ only while the bars are valid, or rescale the other bars as
    one is dragged so the sum stays 1, and say which on the page. Otherwise the demo is apt:
    moving the weight and watching $E(X)$ follow teaches more than one still chart.

31. **The note at 01:57:14 ($E(aX + b) = aE(X) + b$) is not carried.** Slide 34 asks it and lecture
    6 will teach it. Add to post 06 heading 9: "(the answer, $aE(X) + b$, is lecture 6's; the
    week 6 map takes it from the note at 01:57:14 of this transcript)".

### Terms

32. **Shared terms: small changes.**
    - The "joint distribution" row: week 3's map uses "joint" once, in its demo text ("its count
      over 46,687 as a joint one"), without a term row. Drop the hedge: "| joint distribution of
      the features ... | 01 (week 3's demo says 'joint' once without defining it) |".
    - Symbol clashes to add: $E$ is an event in post 01 (Bayes' theorem's $E_i$) and the
      expectation in post 06; $N$ is also the class counts $N_c$ and $N_{ic}$ in post 04 and the
      total of the frequencies $N = \sum f$ in `ism/week-01/02`; $X$ is a feature in post 01 and
      the random variable in post 05 (the same idea, finding 26).
    - Add a row: "expected value (testing sense in ml) | | 06 says it differs".

## The boundary with week 4: summary

The same thing is taught twice in two places, both added by the week 5 map beyond the lecture:
the estimation reason (finding 2, week 4 post 04 heading 7) and the redundant feature counted
twice (finding 3, week 4 post 05 heading 11). With those two fixed, nothing is taught twice.
Everything the lecture itself said is split as both maps agree: week 4 post 05 owns conditional
independence and the product, and gives the parameter count as a result only; week 5 post 01
reminds the first and derives the second. The recommendation in Questions for the owner 1 is
sound: the count was taught in lecture 5, with three questions on it and a fourth request at
the end (01:59:24), so it belongs here.

## The random variables stretch

About 23 minutes of teaching (finding 11), for two posts.

- **Post 05 (about 13 minutes) stands on its own.** It has one idea that is hard for a newcomer
  (a random variable is a function, and its distribution is a second thing), three examples,
  discrete and continuous, five questions that all push on that idea, and a demo that fits it
  well. It is comparable to week 2's posts 04 and 07 (8 to 10 minutes), which carried a post each.
- **Post 06 (about 10.5 minutes) is thinner but enough.** The probability function, its two
  conditions, the uniform distribution, the driving test, where distributions come from and the
  notation questions are a full lecture stretch. Expected value is only its definition and one
  example left unfinished (01:55:01 to 01:57:14), and the map fills it with sound, marked
  additions (3.5, $\frac53$, the long-run average, the link to week 1's mean). That is the kind
  of addition the skill asks for, and it gives week 6 a definition to remind rather than teach.
- **One post for the whole stretch** would be about the size of post 01 or 02, but it would hold
  three definitions and two demos; at the owner's 2,000 to 2,500 words it would be crowded.
  **Moving the stretch to week 6** would break the rule that a lecture's material sits in its own
  week, which week 4 and week 5 both follow.

Recommendation: keep posts 05 and 06, with findings 4 and 5 fixed. Post 06 stops at the
definition, the two worked values and the long-run meaning; the rules for $E(aX + b)$ and
variance wait for week 6.

## Questions: all accounted for

46 questions are marked `[Q]` in the transcript; with the follow-up at 00:20:25 and the
unfinished one at 01:55:07 that makes the map's 48. Each was matched to the map: 45 under posts
(5, 2, 8, 20, 5, 5) and 3 under Course notes (01:33:53, 01:58:03, 01:59:24). The keep decisions
follow the skill's rule. 00:16:37 (not taken up) and 01:55:07 (never asked) are rightly placed
with nothing to carry. 00:16:45 (Bayes and AI agents) is moved to post 04 and the map says so;
its answer is an addition and the owner is asked (question 6). 01:59:24 asks for the parameter
count again: it sits under Course notes, and post 01 answers it, which is right. The class
answers carried as misconceptions are listed, with one time to correct (finding 10).

## Numbers recomputed

All right unless marked. Worked with exact fractions.

- Post 01: $2(2^n - 1) + 1 = 2^{n+1} - 1$; $n = 1$: 3 and 3; $n = 2$: 7 and 5; $n = 3$: 15 and 7;
  $n = 10$: 2047 and 21; $n = 30$: 2,147,483,647 and 61.
- Post 02: $\frac{8}{17}\cdot\frac{5}{17}\cdot\frac{17}{24} = \frac{5}{51} = 0.0980$;
  $\frac{2}{7}\cdot\frac{1}{7}\cdot\frac{7}{24} = \frac{1}{84} = 0.0119$; sum 0.1099; posteriors
  $\frac{140}{157} = 0.892$ and $\frac{17}{157} = 0.108$ (the map's $\frac{420}{471}$ and
  $\frac{51}{471}$ are the same, not reduced); the slide's $0.098/0.11 = 0.891$ and $0.012/0.11 =
  0.109$. Frequency table 8, 2; 5, 1; 3, 0; 1, 4; totals 17, 7, 24. Play tennis (row 13 as
  guessed): Yes 9, No 5; $\frac{9}{14}\cdot\frac39\cdot\frac29\cdot\frac69\cdot\frac69 = 0.0212$,
  $\frac{5}{14}\cdot\frac25\cdot\frac25\cdot\frac15\cdot\frac25 = 0.0046$, posterior for Yes
  0.82. "Dear Money": $\frac{1}{51}$ and $\frac{1}{21}$, $P(S \mid D, M) = \frac{17}{24} = 0.708$.
- Post 03: $\frac{17}{24}\cdot\frac{3}{17}\cdot\left(\frac{1}{17}\right)^4 = \frac{1}{668168} =
  1.50 \times 10^{-6}$; spam 0. Smoothed totals 12, 8, 5, 7; 21, 11, 32. Smoothed products
  $1.03 \times 10^{-5}$ and $0.001334$, sum $0.001344$. **Wrong: the posteriors are 0.0076 and
  0.9924, not 0.0077 and 0.9923 (finding 7).** Three Moneys: $1.08 \times 10^{-4}$ and $2.93
  \times 10^{-3}$, posterior 0.965. Email priors: $1.11 \times 10^{-5}$ and $0.00113$.
- Post 04: unsmoothed $\frac{2}{11}, \frac{1}{11}, \frac{0}{11}, \frac{2}{11}$ and $\frac19,
  \frac09, \frac19, \frac09$; 11 and 9 words; $T = 14$ (the 14 words listed match slide 25);
  $\frac{2 + 1}{11 + 14} = \frac{3}{25}$; Sports $2.76 \times 10^{-5}$, Not Sports $0.572 \times
  10^{-5}$, posterior 0.83; with $\frac{11}{20}$ and $\frac{9}{20}$: $2.53 \times 10^{-5}$ and
  $0.643 \times 10^{-5}$ (posterior 0.80). Counterexample: $0.5 > 0.49$ unsmoothed, $\frac{2}{12} =
  0.167 < \frac{50}{110} = 0.455$ smoothed. Example 5: 3 and 2 documents, 14 and 6 words,
  vocabulary 10; $6.0 \times 10^{-7}$ against $1.2 \times 10^{-5}$, Negative.
- Post 05: $6 \times 6 = 36$; $\frac{1}{36}$, $\frac{6}{36}$, $\frac12$, $\frac16$.
- Post 06: $\frac12 + \frac13 + \frac16 = 1$; $E(X) = \frac{21}{6} = 3.5$; driving test
  $E(X) = \frac53 = 1.67$, plain average 2; self-test $\frac{1 + 2 + 3 + 4}{10} = 1$ and
  $E(X) = \frac{30}{10} = 3$; two tosses $\frac14, \frac12, \frac14$, $E(X) = 1$.

## Outside this map

For the main session, not for this map:

- The week 4 map still has a "Left out" section (the greetings, the PowerPoint restart, an
  unstated query, the logistics questions), and so does the week 3 map. The rule from week 3 on
  says a map has none; their items are course matters or carry nothing, and could move to Course
  notes.
- The week 4 map's Questions for the owner 1 says week 5's "00:15:34 to 00:17:41 is a question
  about Bayes and today's AI agents". That stretch holds two questions: the first (00:15:37, where
  past data enters the formula) is week 5 post 02's.
- The transcript note at 00:57:24 and the note under slide 18 in `slides.md` carry the posteriors
  0.0077 and 0.9923 (finding 7).

## Unsure

- Finding 6 takes the view that the smoothed table is the usual practice. Common libraries do
  smooth by default, but a hand-worked exam answer may follow the lecture's 01:19:25 answer.
- Finding 25 is a judgment on whether the slider teaches more than small multiples; the owner
  may like it.
- Finding 23: whether post 04 fits in one post depends on how the writer compresses the repeated
  questions.
