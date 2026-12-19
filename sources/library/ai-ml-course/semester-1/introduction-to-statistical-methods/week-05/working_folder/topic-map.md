# Topic map: ISM lecture 5 (posts in week-05)

Approved by the owner on 2026-12-13; every open question takes this map's own recommendation.

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/`
(not created yet). Date for the posts: 2026-11-28, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:11 to 02:00:09. Times below are transcript
  times. The six cleaned parts meet at pauses, so there are short stretches with nothing
  recorded between them (00:17:53 to 00:18:09, 00:37:18 to 00:37:50, 00:54:28 to 00:54:53,
  01:15:17 to 01:15:22, 01:34:41 to 01:35:22). Each falls inside the range of the post that
  holds the talk either side of it.
- `slides.md` and `slides/slide-01.png` to `slide-34.png` (with the `-clean` pictures), read off
  the recording and numbered in order of first appearance. Slides 01 to 27 finish the deck
  "ISM_Session 4" (01 to 10 are week 4's slides seen again; 17 is a blank slide the lecturer
  added and wrote on). Slides 28 to 34 open the deck "Session 5" (31 is an added blank slide).
  Many slides carry red ink that is part of the working.
- No handwritten notes and no deck file were shared.

Status: drafted 2026-12-12 from a full reading of `transcript.md` and `slides.md`, week 4's
`transcript.md`, `slides.md` and `topic-map.md`, the week 2 map and its check, and `terms.md`.
Every number below was recomputed with exact fractions. Checked by a separate agent
(`checks/map-check.md`); its 8 must-fix findings and 24 suggestions are in (2026-12-12), and
the two points first added here that week 4 already teaches (the estimation reason, a
redundant feature counted twice) are now reminders with links to week 4 (revised map). Approved
by the owner on 2026-12-13. Nothing said in the lecture is left out: every stretch and every
question is in a post or under "Course notes".

The lecture has two parts. Until 01:33 it finishes the Naive Bayes classifier: why it assumes
conditional independence (post 01), how it classifies an email (post 02), what goes wrong
with a zero count and how Laplace smoothing fixes it (post 03), and how the same method
classifies sentences (post 04). From 01:33 a new deck starts random variables (post 05) and
their probability distributions and expected value (post 06), to be continued in lecture 6.

What the Library already holds, to build on and link to (ml paths are under
`introduction-to-machine-learning/`, mfml under `mathematical-foundation-to-machine-learning/`,
ism under `introduction-to-statistical-methods/`):

- ism week 4 (map approved 2026-12-13, file names settled there): `ism/week-04/01-bayes-theorem-and-its-proof`
  (Bayes' theorem, its statement with hypotheses, the total probability denominator);
  `ism/week-04/02-bayes-theorem-worked-examples` (managers, flu and measles, the spam filter
  with a 5% false positive rate); `ism/week-04/03-prior-likelihood-and-posterior` (prior,
  likelihood, posterior, evidence, marginal probability, the sign $\propto$);
  `ism/week-04/04-bayes-from-a-table-of-counts` (the weather and play table, raw rows to a
  frequency table, comparing only the numerators; heading 7, when Bayes' theorem is needed:
  with several features most combinations never occur in the data (36 combinations of the
  four play-tennis features against 14 days, drawn as a mostly empty grid); maximum a
  posteriori named only); `ism/week-04/03-prior-likelihood-and-posterior` heading 6 also lists
  where Naive Bayes is used (spam filtering, sentiment analysis, document categorisation,
  medical diagnosis); `ism/week-04/05-conditional-independence` (the definition, thunder and
  flu, the two-feature proof, the $n$-feature product with the product sign, the cost reason
  in one paragraph with $n = 3$ giving 15 against 7 and no derivation (heading 10), Naive
  Bayes in one paragraph without "naive", random variable named only; heading 11, with length
  and area, shows that Naive Bayes counts a redundant feature's evidence twice). Week 4's map asks this week to derive the parameter count and only
  remind of conditional independence. This map does exactly that.
- ism week 3 (map approved 2026-12-13): `ism/week-03/01-conditional-probability`,
  `ism/week-03/02-the-multiplication-rule`, `ism/week-03/07-the-law-of-total-probability`.
- ism week 2: `ism/week-02/04-experiments-sample-spaces-and-events` (sample space, outcome,
  event, two dice as 36 outcomes); `ism/week-02/05-three-definitions-of-probability` (the
  axioms, the law of large numbers); `ism/week-02/06-probability-worked-examples` (Example 1,
  which lists of numbers can be probabilities: the same two conditions as a probability
  function; Example 2, the 6 by 6 grid of two dice and the probability of each sum, which is
  the distribution of the random variable "sum"); `ism/week-02/07-independent-and-dependent-events`.
- ism week 1: `ism/week-01/02-the-mean` (the mean of a frequency table, $\sum fx / N$, which
  is the expected value with relative frequencies in place of probabilities); the week 1 page
  (the subject's modules: distributions, binomial, Poisson, normal, come next).
- ml: `ml/week-01/05-supervised-learning` (classification, class, classifier, feature; its
  table lists Naive Bayes classifiers); `ml/week-01/02-where-machine-learning-is-used` (spam,
  ham, false positive, a spam filter built by hand and by learning); `ml/week-02/05-instance-based-and-model-based-learning`
  (parameter); `ml/week-02/07-data-and-iid` (distribution, and the product of row chances
  under independence); `ml/week-02/08-types-of-attribute` (discrete, continuous, binary
  attributes); `ml/week-02/09-what-real-data-looks-like` (token, term, document-term matrix,
  word order lost); `ml/week-03/02-data-pre-processing-the-whole-picture` (feature
  engineering; Gaussian Naive Bayes named); `ml/week-03/03-cleaning-data-and-missing-values`
  (missing value, imputation).
- mfml: `mfml/week-01/02-linear-equations-lines-planes-hyperplanes` (activation function, for
  the question at 01:32:07).

## 01-why-naive-bayes-assumes-conditional-independence.md: "[Draft] Why Naive Bayes assumes conditional independence: counting the parameters"

- Transcript 00:00:22 to 00:15:37, 00:16:37 to 00:16:45 (a question not taken up), and
  00:19:11 to 00:21:14 (the question on $2^n - 1$, asked over slide 12). Slides 01 to 10, with
  the ink on slide 10 and the $2^n$ ink at the top right of slide 12.
- Headings:
  1. Where this sits (00:00:22 to 00:04:50): a short reminder, a few lines each with a link,
     of what week 4 built: Bayes' theorem with its hypotheses (the events $E_1, \dots, E_n$
     mutually exclusive, $A$ inside their union; the numerator is $P(A \cap E_i)$ and the
     denominator the total probability of $A$, 00:02:26), the slides flipped past at 00:03:08
     (proof, managers, weather and play, terminology, flu and measles, posteriors adding to 1),
     and the remark that text classification comes later (00:04:20, a forward link to post 04).
     No second explanation: link `ism/week-04/01` to `ism/week-04/04`.
  2. Conditional independence in one paragraph (00:04:50 to 00:08:00): the definition
     $P(X \mid Y, Z) = P(X \mid Z)$, the thunder example as a student recalled it, a comma
     meaning "and", and the product $P(X_1, \dots, X_n \mid Y) = \prod_j P(X_j \mid Y)$, "the
     formula that will be used". Reminder and link to `ism/week-04/05-conditional-independence`.
  3. The Naive Bayes classifier, and why "naive": week 4 post 05 named it in one paragraph
     (reminder and link). The full definition here: Bayes' theorem with the class as the
     hypothesis and the features as the evidence, assuming the features conditionally
     independent given the class. "Naive" because real features seldom are conditionally
     independent (the words "Dear" and "Friend" do go together), and the classifier often
     works well anyway.
  4. The question of slide 10: how many numbers ("parameters") are needed to describe
     $P(X_1, \dots, X_n \mid Y)$ and $P(Y)$ when every $X_i$ and $Y$ is 0 or 1. Parameter in the
     sense of `ml/week-02/05`: a number the model must learn, here a probability counted from
     data. The class's answer, "it reduces the complexity" (00:08:35).
  5. Without the assumption (00:08:42 to 00:09:46, and again 00:12:35 to 00:14:38): the
     features together take $2 \times 2 \times \dots \times 2 = 2^n$ combinations; their
     probabilities add to 1, so the last is 1 minus the rest and only $2^n - 1$ are free; one
     such table for $Y = 0$ and one for $Y = 1$, so $2(2^n - 1)$; plus 1 for the prior
     $P(Y = 1)$, since $P(Y = 0) = 1 - P(Y = 1)$. Total $2(2^n - 1) + 1 = 2^{n+1} - 1$, which is
     every free probability of $n + 1$ binary variables, as it should be.
  6. Why one is taken off (the question at 00:19:11, and the follow-up at 00:20:25): if
     $2^n - 1$ of the probabilities are known, the last is 1 minus their sum, so it is not a
     separate number to store. A small case drawn out: $n = 2$, four combinations, three
     stored and the fourth worked out.
  7. With the assumption (00:09:46 to 00:10:52, and 00:14:38 to 00:15:37): each factor
     $P(X_j \mid Y)$ needs one number, because $P(X_j = 1 \mid Y) = 1 - P(X_j = 0 \mid Y)$; $n$
     for each value of $Y$, so $2n$; plus 1 for the prior: $2n + 1$.
  8. How big the difference is: $n = 1$ gives 3 against 3 (no saving with one feature);
     $n = 2$ gives 7 against 5; $n = 3$ gives 15 against 7; $n = 10$ gives 2047 against 21;
     $n = 30$ gives 2,147,483,647 against 61.
  9. The cost that matters more than time (added, building on week 4 post 04 heading 7): a
     reminder in two lines and a link to its grid of 36 combinations against 14 days. What is
     new here is the count: without the assumption each class needs a probability for every
     one of the $2^n$ cells of that grid, and most cells have no data; with it, each of the
     $2n + 1$ numbers is a count over all the data for one feature. Post 02's "Dear Friend" is
     a combination no training email contains, yet the product scores it. The lecture gave
     the reason as computation time (00:08:37, 00:10:52; the slide says "computationally
     efficient"): that is true, and the estimation reason is the deeper one.
  10. What the assumption costs (added, short): week 4 post 05 (heading 11) showed with length
      and area that Naive Bayes counts a redundant feature's evidence twice (reminder and
      link; the redundant feature of `ml/week-01/05`). The consequence for the classifier: the
      probabilities it prints are often too confident, while the ranking of the classes is
      usually still right, and the ranking is what classification uses.
- Visuals: side by side for $n = 3$, the full table of $2 \times 8$ cells (one cell per class
  greyed as "1 minus the rest") against three small two-cell tables per class (one cell each
  greyed); step panels for the count, one factor of the formula per panel ($2^n$, $-1$,
  $\times 2$, $+1$); small multiples for $n = 1, 2, 3, 4$, each the full table beside the
  $2n + 1$ cells; a table of the counts for $n = 1, 2, 3, 10, 30$.
- Proposed demo: none by default. The small multiples and the table of counts show the
  exponential against the linear growth without a script. If the owner wants one (question
  for the owner 9): "Count the numbers to learn", a slider for $n$ (1 to 30 binary features)
  showing the two counts as numbers and as bars on a log scale and, for $n \le 6$, the full
  table drawn cell by cell beside the $2n + 1$ cells; before any script runs, the table of
  counts stands in.
- Kept questions:
  - 00:01:13: does "the statement" mean the formula? (No: the statement gives the hypotheses
    too; this frames heading 1.)
  - 00:11:35: please go over $2(2^n - 1) + 1$ again (the second pass, heading 5).
  - 00:16:37: "can you explain this?", asked while another student's audio dropped, and not
    taken up. It most likely refers to slide 10, on screen until 00:16:34. No line of its own:
    the post's full derivation answers it.
  - 00:19:11: is the $-1$ for $Y$ or for the $X$'s; why is one taken away? (Heading 6.)
  - 00:20:25: so the 1 is the total probability? (Yes: all the probabilities add to 1.)
- Corrections to carry:
  - 00:01:13 to 00:02:26: the events were called $E_1, \dots, E_k$ and then summed to $n$.
    One list: use $n$, as week 4's slide does. The statement also needs $P(E_i) > 0$ and
    $P(A) > 0$.
  - 00:13:35 and the ink: "$Y$ can take two values, so that also I have to count it" sounds
    like two numbers. It is one, $P(Y = 1)$, as slide 10's red line says ("the additional 1
    accounts for the prior").
  - The ink on slide 10 writes the last factor as $P(X_n \mid X)$; it is $P(X_n \mid Y)$.
  - 00:08:42: "it is 2 to the power $n$ actually" is the number of combinations, before the
    1 is taken off.
- Added beyond the lecture: headings 9 and 10; the small cases $n = 1$ and $n = 2$; the check
  $2(2^n - 1) + 1 = 2^{n+1} - 1$.
- Smaller items to carry: slide 01 (the end of the proof of Bayes' theorem) and slide 07
  (posteriors add to 1, $P(X)$ as a normalising constant) are seen only in passing; one line
  each inside heading 1.
- Links: `ism/week-04/01-bayes-theorem-and-its-proof`, `ism/week-04/03-prior-likelihood-and-posterior`,
  `ism/week-04/04-bayes-from-a-table-of-counts` (heading 7, the grid of combinations),
  `ism/week-04/05-conditional-independence` (heading 11, the redundant feature counted twice),
  `ml/week-02/05-instance-based-and-model-based-learning`
  (parameter), `ml/week-01/05-supervised-learning` (redundant feature, Naive Bayes in its
  table), post 02 ("Dear Friend"), post 04 (text classification).

## 02-the-naive-bayes-classifier.md: "[Draft] The Naive Bayes classifier, worked on a spam filter"

- Transcript 00:15:37 to 00:16:37 (where past data enters the formula), 00:17:53 to 00:19:11
  (slide 11, then the email table), 00:21:14 to 00:35:40 (the "Dear Friend" question worked
  through), and the remark at 00:57:24 to 00:57:58 (in post 03's stretch, moved here) that
  Example 2 (play tennis, slide 19, on screen 00:57:58 to 00:58:04) is of the same kind and
  left to the class. Slides 11 to 14 and 19, with the ink on
  slides 12 and 13.
- Headings:
  1. Where the past data comes in (the question at 00:15:37): every probability in the
     formula is counted from a table of past, labelled examples. Training a Naive Bayes
     classifier is counting.
  2. The four steps (slide 11, 00:17:58, shown for 14 seconds and not read aloud; the lecture
     states the rule in words at 01:32:07): Bayes' rule for a class given the features; the
     product under conditional independence; pick the class with the largest posterior,
     the maximum a posteriori (MAP) rule, $\hat{Y} = \arg\max_{y} P(Y = y) \prod_i P(X_i \mid Y = y)$;
     classify the new point. $\arg\max_y$ is the value of $y$ that makes the expression
     largest, not the largest value itself: the key of the largest entry in a map, which a
     loop keeping the best key so far finds. MAP is defined here (week 4 post 04 named it).
  3. The training data (slide 12, 00:18:23 and 00:21:14): 24 emails of one word each, with a
     Spam column; the table is printed in two halves, and the right half continues the left.
     The same word can go either way (Money is spam in one email and normal in another).
  4. The question (00:21:50 to 00:23:38): a new email holds "Dear" and "Friend". Compare
     $P(\text{Normal} \mid \text{Dear}, \text{Friend})$ with $P(\text{Spam} \mid \text{Dear}, \text{Friend})$;
     the larger decides. A comma means "and".
  5. Bayes' theorem for it (00:23:38 to 00:27:01, slide 13 ink): reverse the condition; split
     the numerator by conditional independence, $P(D, F \mid N) = P(D \mid N)\,P(F \mid N)$;
     write the denominator by total probability over the two classes and split both terms the
     same way. Why derive it first: it shows which probabilities to count.
  6. Where the second term of the denominator comes from (the question at 00:27:01): the
     total probability of "Dear and Friend" has two cases, normal and spam.
  7. Counting the table (00:28:23 to 00:31:10, slide 14): from the raw rows to the frequency
     table, Dear 8 and 2, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4; totals 17 normal, 7
     spam, 24 in all. Steps 1 to 3 are week 4's (reminder and link to `ism/week-04/04`). The
     exam gives only the raw table, so the counting must be done by hand (00:28:23).
  8. The probabilities (00:31:10 to 00:33:06): $P(D \mid N) = \frac{8}{17}$,
     $P(F \mid N) = \frac{5}{17}$, $P(N) = \frac{17}{24}$, $P(D \mid S) = \frac{2}{7}$,
     $P(F \mid S) = \frac{1}{7}$, $P(S) = \frac{7}{24}$. Because each email is one word, "8
     of the 17 normal emails contain Dear" and "8 of the 17 normal words are Dear" are the same
     count; post 04 meets the case where they differ (added). The examples use the words'
     counts: each factor is the share of the class's words that are this word, and words not
     in the message are left out. Post 01 counted the numbers for yes or no features; the
     counting here needs, per class, one number per word, the same kind of saving.
  9. The answer (00:33:06 to 00:35:40): normal term $\frac{40}{408} = \frac{5}{51} = 0.0980$,
     spam term $\frac{2}{168} = \frac{1}{84} = 0.0119$, sum $0.1099$; $P(N \mid D, F) = 0.892$
     and $P(S \mid D, F) = 0.108$ (exactly $\frac{140}{157}$ and $\frac{17}{157}$). The slide's
     0.891 and 0.109 come from rounding to $0.098/0.11$ and $0.012/0.11$ first. The email is
     normal. Only the numerators decide (week 4 post 04); the denominator makes them add to 1.
  10. Why the product could score this email at all (added): no training email holds both
      words; the assumption lets each word's count be used on its own (post 01, heading 9).
  11. Practice: Example 2, play tennis (slide 19), four weather features, left to the class
      (00:57:58). Worked by the writer under Answers: Yes term
      $\frac{9}{14} \cdot \frac{3}{9} \cdot \frac{2}{9} \cdot \frac{6}{9} \cdot \frac{6}{9} \approx 0.0212$,
      No term $\frac{5}{14} \cdot \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{1}{5} \cdot \frac{2}{5} \approx 0.0046$,
      so Yes. Row 13 is mostly hidden on the slide and read as Overcast, Hot, Normal, False,
      Yes from the well known data set this table follows; say so. Today's weather (Sunny,
      Hot, Normal, False) is a combination none of the 14 days has (the Sunny rows 4, 5, 6, 10
      and 14 are none of them Hot), so the full table of week 4 post 04 heading 7 has no data
      for this cell and only the product scores it. One line, linking week 4 post 04's grid
      and post 01 heading 9: the second example of the week, after "Dear Friend".
- Visuals: a drawn worked example: the 24 one-word emails as tiles, coloured by class, sorted
  into the four by two frequency table (the picture of counting); step panels for heading 5,
  one line each (Bayes, the numerator split, the denominator by total probability, the
  denominator split); a fraction tree or table for heading 8; two bars, 0.892 and 0.108.
  Analogy, once, as a callback: the same `GROUP BY` as week 1's frequency table
  (`ism/week-01/02-the-mean`), now grouped by word and class, a map from (word, class) to
  count; prediction is a few lookups and a product. A self-test: score the email "Dear
  Money" (normal term $\frac{8}{17} \cdot \frac{1}{17} \cdot \frac{17}{24} = \frac{1}{51}$,
  spam term $\frac{2}{7} \cdot \frac{4}{7} \cdot \frac{7}{24} = \frac{1}{21}$, so
  $P(S \mid D, M) = \frac{17}{24} \approx 0.708$, spam), answers closed until tapped.
- Proposed demo: none here. Post 03's demo scores any mix of the four words, "Dear Friend"
  included, and this post links to it.
- Kept questions:
  - 00:15:37: where is the past historical data in the formula? (Heading 1.)
  - 00:27:01: why is a second term added to the denominator? (Heading 6.)
- Corrections to carry:
  - 00:26:18: "$P(D \mid S)$ times $P(N \mid S)$" was said and corrected at once to
    $P(D \mid S)\,P(F \mid S)$.
  - The ink on slide 13 writes the $P$ of $P(F \mid N)$ like an F, and writes the F of
    $P(F \mid S)$ over an N.
  - 0.891 and 0.109 against the unrounded 0.892 and 0.108 (heading 9).
  - The slide writes "/" for "given" ($P(N/D, F)$) and spells "Navie".
- Added beyond the lecture: heading 10; in heading 8, that the email count and the word count
  are the same here, and the line on counts against yes or no features; the $\arg\max$
  explanation; the exact fractions; the "Dear Money" self-test; the worked answer to Example 2
  and the line that its weather is an unseen combination.
- Smaller items to carry: the class's answers (00:23:11 "normal", 00:32:02 "five by
  seventeen", 00:35:22 "not spam"); the ink "P(D|N)" begun at the top right of slide 12 before
  the question on $2^n$ interrupted it (that ink belongs to post 01).
- Links: post 01, post 03 (the demo, and what a zero count does), `ism/week-04/03` (prior,
  likelihood, posterior), `ism/week-04/04` (frequency table, comparing numerators, MAP named),
  `ism/week-03/07-the-law-of-total-probability`, `ism/week-01/02-the-mean` (the `GROUP BY`),
  `ml/week-01/02-where-machine-learning-is-used`
  (spam, ham, a spam filter learned from labelled mail), `ml/week-01/05-supervised-learning`.

## 03-a-zero-count-and-laplace-smoothing.md: "[Draft] A zero count, and Laplace smoothing"

- Transcript 00:35:40 to 00:57:24. Slides 15 to 18, with the ink on 17 and 18.
- Headings:
  1. The new message (00:35:40 to 00:37:18, slide 15): "Lunch" once and "Money" four times.
     Same data, same method.
  2. Bayes' theorem for it (00:37:50 to 00:43:12, slide 17): what to compute is
     $P(N \mid L, M, M, M, M)$ and $P(S \mid L, M, M, M, M)$, not $P(L \mid N)$ (a student's
     first suggestion, 00:39:07); the denominator by total probability, with the same
     message in both terms (the question at 00:41:04).
  3. Four Moneys make a fourth power (00:41:25 to 00:45:25): by conditional independence
     $P(L, M, M, M, M \mid N) = P(L \mid N)\,[P(M \mid N)]^4$. The questions at 00:43:12,
     00:43:35 and 00:44:13: the power counts how often Money occurs in the message; the first
     line is the question itself, read as a sentence.
  4. The numbers, and the zero (00:45:25 to 00:47:28): normal term
     $\frac{17}{24} \cdot \frac{3}{17} \cdot \left(\frac{1}{17}\right)^4 = \frac{1}{8 \cdot 83521} = 1.50 \times 10^{-6}$
     (slide 16's 0.0000015); spam term $\frac{7}{24} \cdot \frac{0}{7} \cdot \left(\frac{4}{7}\right)^4 = 0$.
     One factor of 0 makes the whole product 0, however strong the other evidence. So
     $P(N \mid \cdot) = 1$ and $P(S \mid \cdot) = 0$: any message with Lunch is called normal,
     however many Moneys it holds (slide 16's black text).
  5. Laplace smoothing (00:47:28 to 00:49:09): add 1 to every cell of the table, never to
     some cells only (00:53:27 to 00:54:28). Adding one barely moves the large counts and
     removes every zero. Additive smoothing in general adds a constant $\alpha$; $\alpha = 1$
     is Laplace smoothing, the usual choice (slide 25 calls the constant $k$). Use it when a
     question asks for it, or when a zero would wipe out a product (the exam remark at
     00:48:10).
  6. The smoothed table (00:50:53 to 00:52:23 and 00:52:23 to 00:53:27, slides 16 and 18): the
     totals change too: Dear $9 + 3 = 12$, Friend $6 + 2 = 8$, Lunch $4 + 1 = 5$, Money
     $2 + 5 = 7$; Normal $17 + 4 = 21$, Spam $7 + 4 = 11$, grand total $24 + 8 = 32$. Adding 1
     to each cell of a column and 4 (the number of words) to its total keeps that column's
     probabilities adding to 1; this is the $\frac{N_{ic} + 1}{N_c + T}$ of post 04 with
     $T = 4$.
  7. The smoothed products (00:52:23 to 00:54:28 and 00:54:53 to 00:56:07, slide 18): normal
     $\frac{21}{32} \cdot \frac{4}{21} \cdot \left(\frac{2}{21}\right)^4 = 1.03 \times 10^{-5}$,
     spam $\frac{11}{32} \cdot \frac{1}{11} \cdot \left(\frac{5}{11}\right)^4 = 0.001334$. Spam
     wins. The denominator is not needed to decide (00:54:55, and the exam remark there): it
     is the same for both (week 4 post 04).
  8. The real posteriors (00:56:07 to 00:57:24): divided by their sum $0.00134$, they are
     about 0.0076 and 0.9924 (0.0075 and 0.9925 from the slide's rounded numbers). A small numerator such as 0.00133 is not a small probability;
     only after dividing by the denominator is it one.
  9. When smoothing is needed (the questions at 00:49:09 and 00:51:41): the answer "whenever
     the table has a zero" (00:49:14) was narrowed at 00:51:57 to "when a word of the message
     has a zero count"; "Dear Friend" needed none. In practice the smoothed table is built
     once, for every word, before any message arrives (post 04 does this).
  10. Smoothing is not filling in missing values (the question at 00:49:21): a zero count is an
      observed count that is 0 because the sample is small, not an empty cell. Imputing a
      median or mode (`ml/week-03/03-cleaning-data-and-missing-values`) solves a different
      problem. The product of probabilities is why the zero hurts, which is why the fix is
      met mostly with Naive Bayes (the lecture's answer, 00:50:16).
- Visuals: the spam product as a row of factors with the 0 striking out the whole row
  (before), then the same row with the smoothed factors (after); the smoothed table drawn as
  "old count + 1" in each cell, the new totals marked; two pairs of posterior bars, before
  and after. Analogy, once: one zero factor acts like a single deny rule under a
  deny-overrides policy, which beats any number of allows; smoothing means no single word can
  be an absolute deny.
- Proposed demo: "Score a message". The reader sets how many times each of the four words
  (Dear, Friend, Lunch, Money) appears in a new message (0 to 5 each) and moves a slider for
  $\alpha$ (0, 0.5, 1, 2). They see the two products and the two posterior bars change. At
  $\alpha = 0$, one Lunch pins the spam posterior to 0 whatever the number of Moneys; with
  $\alpha = 1$ each extra Money pushes toward spam. Setting Dear 1, Friend 1 reproduces post
  02. The demo keeps the priors from the emails ($\frac{17}{24}$, $\frac{7}{24}$) and says so
  under the bars; with $\alpha = 1$, Lunch and four Moneys then give $1.11 \times 10^{-5}$ and
  $0.00113$, not slide 18's numbers, which the post shows in its still figure. Either way the
  class is the same. Before any script runs, the before and after tables of Visuals stand in.
- Kept questions:
  - 00:41:04: is the second term of the denominator $L, M, M, M, M$ again, or something with
    $S$? (The same message; the class changes.)
  - 00:43:12: why the power 4?
  - 00:43:35: why is Money taken four times? (It occurs four times in the message.)
  - 00:44:13: where does the first expression come from; is it the question itself? (Yes.)
  - 00:49:09: whenever the table has a zero, use smoothing? (Heading 9.)
  - 00:49:21: is this only for Naive Bayes; elsewhere a zero or null is filled with a median
    or mode? (Heading 10.)
  - 00:50:53: do the row and column totals change too? (Yes; heading 6.)
  - 00:51:41: if the zero is for a word the message does not hold, is smoothing needed? (No.)
- Corrections to carry:
  - Slide 15 asks about "Lunch Money Money Money" (three Moneys); the lecturer, slide 16,
    slide 17's ink and slide 18 all use four. The post works four and says so. With three the
    answer is the same: unsmoothed spam is still 0; smoothed, normal $1.08 \times 10^{-4}$
    against spam $2.93 \times 10^{-3}$, spam with posterior about 0.965.
  - 00:46:25: "the total probability itself will become zero". The spam posterior becomes
    0; the denominator is $1.5 \times 10^{-6}$, not 0.
  - Slide 16's red line "will not be able to classify" disagrees with its black text: with
    these numbers the classifier does decide (normal, with posterior 1), and the fault is
    that one zero overrules all the other evidence. (In post 04 both classes get a zero, and
    there no decision can be made at all.)
  - Slide 18 takes the priors from the smoothed table ($\frac{21}{32}$, $\frac{11}{32}$). The
    usual way smooths only the word counts and keeps the priors from the emails
    ($\frac{17}{24}$, $\frac{7}{24}$). The word probabilities are the same either way. With
    the usual priors the products are $1.11 \times 10^{-5}$ and $0.00113$: still spam.
  - 00:56:23: the denominator was read as "0.001 plus 0.00133"; it is $0.00001 + 0.00133$, as
    the ink shows. "The numerators are same" was said where the denominators are the same and
    the numerators are compared.
  - 00:49:14: "yes, it has to be used" whenever there is a zero, narrowed later (heading 9).
  - 00:54:57 and the ink on slide 18: the condition is written "$L, M$" and the denominator
    called $P(L, M)$ for short; the message is Lunch and four Moneys, so it is
    $P(L, M, M, M, M)$, which the slide's conclusion writes $P(\cdot \mid L, M^4)$.
- Added beyond the lecture: the exact posteriors (heading 8); in heading 9, that the smoothed
  table is built once, before any message arrives; the three-Money check; why the
  totals keep the column adding to 1 and the tie to post 04's formula (heading 6); the general
  constant $\alpha$; heading 10's distinction between a zero count and a missing value, which
  sharpens the lecture's answer (that answer was right).
- Smaller items to carry: the lecturer copied slide 16's table onto a blank slide he added
  (slide 17) to work by hand; $P(N)$ is "usually written last" but slide 18 writes it first
  (00:53:27); "Laplace smoothing" heard as "smoothie" and "movie" in the captions.
- Links: post 02, post 04 (the same smoothing as a formula, and whether smoothing can change a
  decision), `ism/week-04/04-bayes-from-a-table-of-counts` (comparing numerators),
  `ml/week-03/03-cleaning-data-and-missing-values` (imputation).

## 04-naive-bayes-for-text.md: "[Draft] Naive Bayes for text: is a sentence about sports?"

- Transcript 00:58:04 to 01:32:55, with 00:16:45 to 00:17:53 (the question about Bayes and AI
  agents, moved here from post 01's stretch because the answer belongs with where Naive Bayes
  is used) and 01:33:29 to 01:33:53 (Example 5 not discussed). Slides 20 to 27, with the ink
  on 22 and 24.
- Headings:
  1. Where Naive Bayes is used on text (slide 20, 00:58:04): a document is its words, $d =
     (t_1, \dots, t_k)$, and the class $c$ is one of two here (sports or not, spam or not).
  2. The formula (00:58:29 to 01:00:35): $P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)}$;
     $P(d)$ is the same for every class, so $P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c)$
     ($\propto$ from `ism/week-04/03`); the product is conditional independence of the words
     given the class (00:59:31).
  3. The smoothed word probability (01:00:35 to 01:01:39, and the recap 01:24:24 to 01:26:25):
     $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$. $N_{ic}$: how often word $t_i$ appears in
     the training documents of class $c$ (all of them, not the document being classified);
     $N_c$: all the words of class $c$, repeats counted; $T$: the number of different words in
     the whole training set, the vocabulary size. With text, zero counts are so common that
     the $+1$ is always written in. Why $+T$ below (added; the lecturer said the derivation
     is not part of the course, 01:27:50): adding 1 to each of the $T$ word counts adds $T$
     to the class's total, so the smoothed probabilities of a class still add to 1 (slide
     25: "so the division will never be greater than 1"). Post 03's table was this formula
     with $T = 4$.
  4. The example (slide 21, 01:01:39 to 01:04:40): five sentences tagged Sports or Not Sports,
     and the new sentence "A very close game". Bag of words (slide 21, Step 1): only which
     words and how often, not their order; link `ml/week-02/09` (document-term matrix, word
     order lost). $k = 4$ and its four terms (a student said five, 01:04:00). Words are taken
     in lower case, so "A" and "a" are one word.
  5. What to compute (slide 22, 01:04:40 to 01:08:01, and the questions at 01:08:01 and
     01:08:53, slides 22 and 24): $P(\text{Sports} \mid d)$ and $P(\text{Not Sports} \mid d)$;
     the numerator as the product of four word probabilities times the prior; the denominator
     $P(d)$ by total probability over the two classes (`ism/week-03/07-the-law-of-total-probability`),
     written out once: the same sum under both posteriors, so only the numerators are
     compared.
  6. How to remember the formula (the questions at 01:09:57 and 01:11:12, the answer to
     01:15:17), in three sentences: there is no rule to learn by heart. Write what is asked,
     $P(\text{Sports} \mid d)$, and reverse it with Bayes' theorem. The denominator is the
     total probability.
  7. Counting $N_{ic}$ and $N_c$ (01:15:22 to 01:17:13): "a" occurs twice in the Sports
     sentences, so $N_{ic} = 2$; the Sports sentences hold $3 + 3 + 5 = 11$ words (a student
     said four, 01:16:20), the Not Sports sentences $4 + 5 = 9$. Unsmoothed,
     $P(a \mid \text{Sports}) = \frac{2}{11}$. The unsmoothed table: a $\frac{2}{11}$,
     $\frac{1}{9}$; very $\frac{1}{11}$, $\frac{0}{9}$; close $\frac{0}{11}$, $\frac{1}{9}$;
     game $\frac{2}{11}$, $\frac{0}{9}$.
  8. The zeros (slide 24, and added): "close" never appears with Sports, so the Sports product
     is 0. "very" and "game" never appear with Not Sports, so that product is 0 too. Without
     smoothing both numerators are 0 and nothing can be decided.
  9. Counting $T$ (01:17:13 to 01:23:06, slides 20, 25, 22): count each word the first time
     it appears: 14 words (a, great, game, the, election, was, over, very, clean, match, but,
     forgettable, it, close), the list on slide 25. Analogy, once: $T$ is the size of a
     `HashSet<String>` of all training words, or `COUNT(DISTINCT word)`; $N_c$ is
     `COUNT(word)` for one class.
  10. The smoothed numbers and the decision (01:23:06 to 01:24:24, slide 26): Sports
      $\frac{3}{25} \cdot \frac{2}{25} \cdot \frac{1}{25} \cdot \frac{3}{25} \cdot \frac{3}{5} = 2.76 \times 10^{-5}$,
      Not Sports $\frac{2}{23} \cdot \frac{1}{23} \cdot \frac{2}{23} \cdot \frac{1}{23} \cdot \frac{2}{5} = 0.572 \times 10^{-5}$.
      Sports wins (posterior about 0.83, added). The decision rule is the largest posterior,
      MAP from post 02 (the question at 01:32:07).
  11. The vocabulary questions (01:26:25 to 01:30:28): what "unique" means, which copy of a
      repeated word counts (either, the total is the same), whether a repeated word is dropped
      or counted once (once), what vocabulary size means (the distinct words, as in a
      dictionary), duplicates removed, counted only from the given data; a word never seen in
      training is left out (01:30:13), which is the usual practice. If it were kept,
      smoothing would give it $\frac{1}{N_c + T}$ in each class, $\frac{1}{25}$ for Sports and
      $\frac{1}{23}$ for Not Sports, which tilts the answer toward the class with fewer words:
      a reason for leaving such words out, beyond habit (added, one sentence).
  12. Which prior (the question at 01:30:28): the class agreed to $\frac{11}{20}$ (the share of
      words); slide 26 uses $\frac{3}{5}$ (the share of sentences), which is the usual prior,
      the share of training documents in the class. With $\frac{11}{20}$ and $\frac{9}{20}$:
      $2.53 \times 10^{-5}$ against $0.643 \times 10^{-5}$, still Sports.
  13. Smoothing when no count is zero (the questions at 01:19:25, 01:20:26, 01:21:23,
      01:31:19, 01:32:00): in an exam the question says whether to smooth. The lecture gave
      two answers for practice: smooth always for text (01:00:35), and smooth only when a zero
      is there (01:19:25). The first is the usual practice, since the table is built before
      any message arrives (post 03 heading 9). Without smoothing, nothing is added below
      either. The claim that smoothing never changes the decision is not true (see
      Corrections); it usually does not when the counts are large.
  14. Very small numbers (added): products of many probabilities shrink toward 0 (here five
      factors already give $10^{-5}$); a real classifier adds logarithms instead of
      multiplying, since $\log$ keeps the order and a `double` would underflow on a long
      document. A Java snippet of about ten lines: two `HashMap` counts, a `HashSet`
      vocabulary, a sum of `Math.log` terms, the larger sum wins.
  15. Where Naive Bayes stands today (the question at 00:16:45, not answered in class): where
      it is used is already listed in `ism/week-04/03-prior-likelihood-and-posterior` heading
      6 (link, do not list again); it is still chosen where a fast, cheap, transparent text
      classifier is enough, and as a baseline to beat; large language models are far bigger
      models, also built on probabilities. Slide 20's limitation: other features, such as the
      number of adjectives, are hard to add. Kept short.
  16. Practice: Example 5, movie reviews (slide 27; the question at 01:33:29: skipped in class
      as the same kind), closed under Answers. Positive has 3 documents and 14 words, Negative
      2 and 6, vocabulary 10; "I hated the poor acting" scores
      $\frac{3}{5} \cdot \frac{2 \cdot 1 \cdot 2 \cdot 1 \cdot 2}{24^5} \approx 6.0 \times 10^{-7}$
      against $\frac{2}{5} \cdot \frac{2^5}{16^5} \approx 1.2 \times 10^{-5}$: Negative.
- Visuals: the five sentences with each word coloured by its class, counted into the two
  columns of $N_{ic}$, with the class totals 11 and 9 and the vocabulary of 14 as a set drawn
  beside; the formula with an arrow from each symbol to the count it stands for; step panels
  for one word, $P(a \mid \text{Sports}) = \frac{2 + 1}{11 + 14} = \frac{3}{25}$; the
  unsmoothed and smoothed four by two tables side by side, zeros marked; the two final
  numbers as bars on a shared scale; a small table for heading 12 (two priors, same answer)
  and one for the counterexample in Corrections.
- Proposed demo: none. The method is counting, and the drawn worked example shows it fully;
  post 03's demo already shows what $\alpha$ does to a decision.
- Kept questions:
  - 00:16:45: with agents built on large language models, how important is Bayes now?
    (Declined in class; answered in heading 15.)
  - 01:08:01: explain the denominator again. 01:08:53: write it out. (Heading 5.)
  - 01:09:57: a trick to remember the formula; and where the $\frac{2}{11}$, $\frac{1}{11}$
    come from (answered later, heading 7).
  - 01:11:12: a trick of the kind a webinar gave ("the denominator is always $P(d)$").
    (Heading 6.)
  - 01:19:25: must smoothing be added when there is no zero?
  - 01:20:26: would the end result differ if it is added anyway?
  - 01:21:23: so adding 1 has no effect on the result?
  - 01:26:25: how to find the unique words.
  - 01:27:18: why one occurrence of a word is counted and not the other.
  - 01:27:50: is a repeated word removed or counted once; and, as the lecturer restated it,
    why something is added below when 1 is added above (heading 3).
  - 01:28:48: what vocabulary size means.
  - 01:29:47: so duplicates are removed?
  - 01:29:52: and the count comes only from the given examples?
  - 01:30:13: a word outside the vocabulary counts as zero? (It is left out.)
  - 01:30:28: what is $P(\text{Sports})$? (Heading 12.)
  - 01:31:19: with no zero, is the $+1$ and $+T$ needed?
  - 01:32:00: and nothing is added below either?
  - 01:32:07: is the decision a "max function", like an activation function? (Heading 10.)
  - 01:33:29: Example 5 was not discussed. (Heading 16.)
- Corrections to carry:
  - 01:20:26 and after: "it is theoretically proved that adding 1 does not affect the final
    decision". Not true in general: add-one smoothing pulls every estimate toward $\frac{1}{T}$,
    and pulls a class with few words further than a class with many. Counterexample, one test
    word $w$, equal priors, $T = 10$: class A has 2 words with $w$ once, class B 100 words with
    $w$ 49 times. Unsmoothed A wins, $0.5 > 0.49$; smoothed B wins,
    $\frac{2}{12} \approx 0.167 < \frac{50}{110} \approx 0.455$.
  - 01:17:13: $T$ was first called the unique words "in that category"; corrected at 01:18:50
    to the whole training set (slides 25 and 26 use 14 for both classes).
  - 01:23:06: $2.76 \times 10^{-5}$ was read as "0.000276"; it is $0.0000276$.
  - 01:30:28: the class's prior $\frac{11}{20}$ against the slide's $\frac{3}{5}$ (heading
    12).
  - 01:32:07: "activation function" belongs to neural networks
    (`mfml/week-01/02-linear-equations-lines-planes-hyperplanes`); here it is the decision
    rule, $\arg\max$, the MAP class.
  - Slide 22 is titled "Apply Laplace smoothing" but shows the unsmoothed table; slide 24
    names only the Sports zero (heading 8).
  - 01:02:42: "game" said for the Sports category and corrected.
  - 01:00:35 and 01:19:25: the lecture says both that text classifiers smooth whether or not a
    zero occurs and that in practice smoothing is used only when a zero is there; the first is
    the usual practice.
- Added beyond the lecture: the reason for $+T$ in heading 3; headings 8, 14 and 15 and the
  posterior 0.83; the line on unseen words in heading 11; the worked answer to Example 5; the
  counterexample.
- Smaller items to carry: slide 20's lines "easy to implement and works relatively well";
  slide 23 (Example 3's solution, a table of colour, height, legs and smelly for two species)
  flashed for 6 seconds at 01:08:52 while the lecturer looked for space to write: its question
  was never shown, so the post names it in one line and works nothing from it; slide 24 was
  used as space to write $P(d)$; the symbol clash: slide 25 calls the smoothing constant $k$,
  while $k$ here is the number of words in the document, so the post uses $\alpha$ (post 03)
  for the constant.
- Links: posts 02 and 03, `ism/week-04/03` ($\propto$, evidence), `ism/week-04/04`,
  `ml/week-02/09-what-real-data-looks-like` (token, term, document-term matrix),
  `ml/week-03/02-data-pre-processing-the-whole-picture` (feature engineering, Gaussian Naive
  Bayes), `ml/week-01/02-where-machine-learning-is-used` (spam),
  `mfml/week-01/02-linear-equations-lines-planes-hyperplanes` (activation function).

## 05-random-variables.md: "[Draft] Random variables: a number for every outcome"

- Transcript 01:34:35 to 01:47:38. Slides 28, 29, 31 (the added blank slide), with their ink;
  slide 30 is on screen briefly at 01:40:12 but read at 01:47:38 (post 06).
- Headings:
  1. Where this goes (01:34:35): the new deck starts probability distributions; a random
     variable comes first.
  2. The definition (slide 28): a variable that takes a numerical value for each outcome of a
     random experiment, one value per outcome; in mathematical language, a function from the
     sample space to the real numbers (slide 28's second bullet, seen only in the editor).
     Notation: capital $X$ for the random variable, small $x$ for a value it takes.
  3. One die (01:35:22): $S = \{1, \dots, 6\}$, and $X$ gives each face its own number.
  4. A coin (01:37:27): heads and tails are not numbers, so numbers are assigned, 0 and 1.
  5. Two dice (01:36:30 to 01:38:30): $6 \times 6 = 36$ outcomes, not $2^n$ (the class called out
     two, six, zero, two to the power $n$); $(1, 2)$ and $(2, 1)$ are different outcomes. The
     lecturer numbers the 36 pairs 1 to 36. Any numbering is a random variable, and the labels
     could as well be 100, 101, ... (the question at 01:47:18); the useful ones carry meaning,
     such as the sum (01:41:59, slide 29's ink "$P(X = \text{Sum})$") and, as added examples,
     the larger face or the number of sixes.
  6. Discrete and continuous (slide 29, 01:38:30 to 01:39:30): discrete takes a countable set
     of values (steps of a staircase, heads in two tosses); continuous takes any value in an
     interval (weight, height, temperature). Same words as the attribute types of
     `ml/week-02/08`. Only discrete ones this week.
  7. A random variable and its distribution are different things (01:39:30 to 01:41:59): the
     random variable is the assignment of numbers; its probability distribution gives the
     probability of each value. One die: $P(X = 1) = \frac{1}{6}$, and so for every face (the
     class answered $\frac{1}{36}$, 1, and $\frac{1}{6}$). Link `ml/week-02/07` ("distribution",
     first met there).
  8. The questions on what $X = 1$ means (01:41:50, 01:42:31, 01:43:25): for one die it is
     face 1; each outcome gets one value; "the probability that $X$ is 1" is another way of
     asking for the probability of the outcome labelled 1.
  9. Two dice and the coin worked (slide 31, 01:43:41 to 01:47:38): with the numbering,
     $P(X = 1) = P(\{(1, 1)\}) = \frac{1}{36}$, not $\frac{6}{36}$ (the question at 01:46:20:
     $\frac{6}{36}$ is the chance that the first die shows 1, a different event); the coin
     with tail 1 and head 0: $P(X = 1) = P(X = 0) = \frac{1}{2}$.
  10. The sum of two dice as a random variable (added, short): its values 2 to 12 and their
      probabilities are the ones already worked in `ism/week-02/06-probability-worked-examples`,
      Example 2. That table was a distribution all along: it already wrote $X$ for the sum and
      $P(X = 2) = \frac{1}{36}$, so the reader has used the notation, and this post names what
      it was.
  11. The features were random variables (added, one line): the features $X_j$ and the class
      $Y$ of post 01 were random variables taking 0 or 1; the table post 01 counted was their
      joint distribution.
- Visuals: a mapping figure, outcomes on the left (die faces, H and T, a few pairs of dice)
  with arrows to numbers on the right, for three random variables; the two dice grid coloured
  by the value of the sum; a two-row comparison, "random variable" against "distribution", on
  the coin.
- Proposed demo: "Choose the random variable". On the 6 by 6 grid of two dice, the reader picks
  the rule: the pair's number 1 to 36, the sum, the larger face, the number of sixes, or the
  first die. The grid colours each cell by its value, and a bar chart of $P(X = x)$ updates
  beside it. Changing the rule while the 36 outcomes stay put shows that a random variable is a
  function on the outcomes and that its distribution follows from it. Before any script runs,
  the grid coloured by the sum, with its bar chart, stands in.
- Kept questions:
  - 01:41:50: with two dice, is this the probability of a one on both? (No: one die.)
  - 01:42:31: each outcome of two dice is given one value of the random variable? (Yes: it is
    a function.)
  - 01:43:25: is "the probability that $X$ is 1" another way of asking for the probability of
    $(1, 1)$? (Yes.)
  - 01:46:20: is $P(X = 1)$ equal to $\frac{6}{36}$? (No; heading 9.)
  - 01:47:18: could the labels be 100, 101, 102? (Yes; heading 5.)
- Corrections to carry:
  - 01:36:52: "2 to the power $n$" for dice; $n$ dice give $6^n$ outcomes, and $2^n$ is for
    $n$ coins. Dropped in class for 36.
  - 01:38:30: a discrete random variable was described as taking integer values; the slide's
    "countable" is the right word: the values are often integers but need only be listable.
  - 01:39:30: "the probability that a person has a height of 130.6 cm" was said to show real
    values. For a continuous random variable the probability of one exact value is 0;
    probabilities belong to intervals. One clause, with full treatment when continuous ones
    are taught. (The number was hard to hear; 136 cm is possible.)
  - The numbering of the two dice pairs differs between slide 28's ink ($(1, 2)$ as 3,
    $(2, 1)$ as 4), slide 31 ($(1, 2)$ as 2, $(2, 1)$ as 3) and the spoken order. Only labels;
    the post uses slide 31's.
- Added beyond the lecture: headings 10 and 11; the larger face and the number of sixes in
  heading 5 and the demo; "function" said in Java terms once: a method that
  takes an outcome and returns a number, where the randomness is in which outcome comes in.
- Links: `ism/week-02/04-experiments-sample-spaces-and-events` (sample space, outcome),
  `ism/week-02/06-probability-worked-examples` (two dice), `ml/week-02/07-data-and-iid`
  (distribution), `ml/week-02/08-types-of-attribute` (discrete, continuous),
  `ism/week-04/05-conditional-independence` (where $X = x_i$ was first read), post 01 (the
  features as random variables), post 06.

## 06-probability-distributions-and-expected-value.md: "[Draft] Discrete probability distributions, and the expected value"

- Transcript 01:47:38 to 01:58:03, and 01:58:34 to 01:59:24. Slides 30, 32, 33, 34, with the ink
  on 30, 33 and 34.
- Headings:
  1. The probability function (slide 30): a reminder in one line of post 05's definition of
     the distribution, then its name and notation, $f(x) = P(X = x)$ (the slide also writes
     $p(x)$), and the three ways to give it: a table, a graph or a formula.
  2. The two conditions (01:47:38, slide 30): $f(x) \ge 0$ for every $x$ and $\sum f(x) = 1$.
     These are the axioms of `ism/week-02/05` applied to the events $X = x$, which are mutually
     exclusive and cover the sample space; `ism/week-02/06`, Example 1, already checked lists
     this way. The ink's $1 \ge f(x)$ (01:51:30) follows from the two and is harmless.
  3. The discrete uniform distribution (slide 32, 01:48:00 to 01:48:45): $n$ equally likely
     values, $f(x) = \frac{1}{n}$; a die, $f(x) = \frac{1}{6}$ for $x = 1, \dots, 6$, whose
     distribution `ml/week-02/07-data-and-iid` already draws (link, do not redraw). Post 05's
     numbering of the 36 pairs is a discrete uniform distribution with $n = 36$; one line. The
     coin with 0 and 1 is the Bernoulli distribution that the week 1 page names; one forward
     clause, marked as added.
  4. The driving test (slide 33, 01:48:45 to 01:52:57): one, two or three attempts,
     $f(x) = \frac{4 - x}{6}$; values $\frac{1}{2}$, $\frac{1}{3}$, $\frac{1}{6}$, each between
     0 and 1, adding to $\frac{3 + 2 + 1}{6} = 1$: a valid probability function. The formula
     is given in the problem (the question at 01:50:41). The exam gives such a function to
     check in this way (01:51:55).
  5. Where a distribution comes from (the question at 01:52:57): it depends on the situation;
     building one from scratch is hard, so standard families exist (binomial, Poisson, normal,
     Student's t), studied later; the skill is choosing the one that fits. Link the week 1
     page's list of modules.
  6. The expected value (slide 34, 01:55:01 to 01:57:14): $E(X) = \mu = \sum_x x\,f(x)$, each
     value times its probability, added. One die:
     $E(X) = (1 + 2 + 3 + 4 + 5 + 6) \times \frac{1}{6} = \frac{21}{6} = 3.5$ (the class
     stopped before the number). 3.5 is not a face: the expected value need not be a value
     $X$ can take. In the ml notes (`ml/week-01/04-kinds-of-learning`, `ml/week-02/05`)
     "expected value" means the answer a test asserts; here it is a probability-weighted
     average, not the value expected in any single trial. One clause.
  7. Expected value and average (added, against "average, mean and expectation are all the
     same", 01:55:01): $E(X)$ is a probability-weighted average. It is the plain average of
     the values when the values are equally likely, as for the die; in general it is not: the
     driving test gives
     $E(X) = 1 \cdot \frac{1}{2} + 2 \cdot \frac{1}{3} + 3 \cdot \frac{1}{6} = \frac{5}{3} \approx 1.67$
     attempts, against a plain average of 2. (A distribution symmetric about its middle value
     also gives the plain average, as the self-test on two tosses shows.) It is week 1's
     frequency-table mean $\sum fx / N$ with probabilities in place of $f / N$
     (`ism/week-01/02-the-mean`). The law of large numbers step in one line: the average of $N$
     observations is $\sum x \cdot \frac{f_x}{N}$, each value times the share of trials that
     gave it; by the law of large numbers (`ism/week-02/05`) each share tends to $f(x)$, so
     the average tends to $\sum x\,f(x)$. The balance point of the bar chart, the same picture
     as the pivot under week 1's ruler of weights (`ism/week-01/02-the-mean`, link); and
     $E(X) = \mu$ is week 1's population mean $\mu$ when $X$ is one value drawn at random from
     the population. One clause.
  8. Notation (the questions at 01:58:34 and 01:59:05): small $x$ is a value, capital $X$
     the random variable, and $E(X)$ its expectation; the same formula as
     $E(X) = \sum_x x\,P(X = x)$.
  9. What comes next (one line): slide 34's rules $E(aX) = aE(X)$ and $E(X + b) = E(X) + b$,
     and variance, are lecture 6's (the answer to $E(aX + b)$, $aE(X) + b$, is lecture 6's; the
     week 6 map takes it from the note at 01:57:14 of this transcript).
- Visuals: the driving test as a bar chart, with the two checks beside it and the expected
  value marked as the point where the bars balance; the die as six equal bars balancing at
  3.5, between two faces; a short table, frequency-table mean against expected value, column
  by column.
- Proposed demo: "Drag the probabilities". Three bars for $x = 1, 2, 3$, starting at the
  driving test's $\frac{1}{2}, \frac{1}{3}, \frac{1}{6}$. The reader drags a bar; the sum and
  a "valid" or "not valid" mark update, and a pointer shows $E(X)$ sliding along the axis as
  the weight moves. The other bars rescale as one is dragged, so the sum stays 1 and the
  pointer is always a true expected value; the page says so. (A version that lets the sum
  break would show $E(X)$ only while the bars are valid.) A button sets six equal bars (the
  die). Dragging shows that the expected
  value follows the weight, which a still chart shows only once. Before any script runs, the
  driving test chart with its checks and $E(X)$ stands in.
- Kept questions:
  - 01:50:41: where did the formula come from? (It is given.)
  - 01:52:57: how is the probability function found for an event in the first place?
    (Heading 5.)
  - 01:55:07: a student says "I have a question" and does not go on. Nothing to carry; listed
    so that every question is placed.
  - 01:58:34: what is small $x$; is it a value? (Yes.)
  - 01:59:05: so small $x$ is the random variable and capital $X$ the expected value? (No;
    heading 8.)
- Corrections to carry:
  - 01:55:01: "expectation means average, or mean: all the same thing" (heading 7).
  - 01:52:57 and slide 34's ink: "probability distribution function" for $f(x)$. For a
    discrete random variable it is the probability function, also called the probability mass
    function (pmf); "distribution function" usually means the cumulative one, $P(X \le x)$,
    met later. One clause.
  - The ink $1 \ge f(x) \ge 0$ (heading 2).
- Added beyond the lecture: the numbers 3.5 and $\frac{5}{3}$; heading 7; the link from the two
  conditions to the axioms; the Bernoulli clause and the $n = 36$ line in heading 3; the
  testing sense of "expected value" in heading 6. A self-test under Answers: is $f(x) = \frac{x}{10}$ for
  $x = 1, 2, 3, 4$ a probability function, and what is its expected value
  ($\frac{1 + 2 + 3 + 4}{10} = 1$, valid; $E(X) = \frac{1 + 4 + 9 + 16}{10} = 3$); and the
  number of heads in two tosses (slide 29's example): $\frac{1}{4}, \frac{1}{2}, \frac{1}{4}$,
  $E(X) = 1$.
- Smaller items to carry: slide 30's lines that a distribution can be a table, a graph or an
  equation, and that once it is known the probability of many events follows; slide 34's
  first line (the mean as a measure of location); slide 34's other lines ($E(aX + b) = ?$,
  $E(X / Y) \ne E(X)/E(Y)$, $E(XY) \ne E(X)E(Y)$ unless independent) were not taught and are
  left for lecture 6, named in heading 9 only.
- Links: post 05, `ism/week-02/05-three-definitions-of-probability` (axioms, law of large
  numbers), `ism/week-02/06-probability-worked-examples` (Example 1), `ism/week-01/02-the-mean`
  (mean of a frequency table, the ruler of weights, $\mu$), the week 1 page (the distributions
  ahead, Bernoulli), `ml/week-02/07-data-and-iid` (a fair die's distribution drawn),
  `ml/week-01/04-kinds-of-learning` and `ml/week-02/05-instance-based-and-model-based-learning`
  ("expected value" in the testing sense).

## Course notes (for the week page, not a post)

- 00:00:11 to 00:00:22: the start, before the recap.
- 00:16:34 to 00:17:58: only the meeting window is on screen; the talk in this stretch is in
  posts 01, 04 and 02.
- Exam remarks, carried in the posts where they arise: the raw table, not the frequency table,
  is given, so count it yourself (00:28:23, post 02); use Laplace smoothing when the question
  asks or a zero would wipe out a product, and when a question asks only which class wins,
  the denominator need not be computed (00:48:10 and 00:54:57, post 03); the question will
  say whether to smooth (01:19:25, post 04); a probability function will be given to check
  (01:51:55, post 06).
- 01:32:55 to 01:33:29: about 20 minutes are left; there is a reserve class; the 8th class is
  the last before the mid-semester exam, and the lecturer will try to finish the material by
  then (the wording is partly unclear).
- 01:32:55 to 01:33:26: the Session 5 deck is opened (from 01:32:14 the screen shows the file
  window while the question at 01:32:07 is answered, in post 04).
- 01:33:53: past papers have questions on permutations and combinations; they will be taught
  and worked in class.
- 01:57:14: expectation and variance continue next class (said inside post 06's range;
  post 06 heading 9 carries it).
- 01:58:03: the Session 5 deck is not uploaded yet; the lecturer will upload it.
- 01:59:24: a student asks for the parameter count of slide 10 again; the lecturer will start
  the next class with it, or explain it by email (post 01 derives it in full).
- 02:00:00: the close; the lecturer has another class.
- What comes later, one line each: text classification later in the session (00:04:20, it
  came the same day, post 04); discrete and continuous random variables in depth later, only
  discrete today (01:39:30); binomial, Poisson, normal and t distributions later (01:52:57);
  the rest of slide 34 and variance next class (post 06 heading 9). Examples 2 and 5 of the deck were
  left to the class (worked under Answers in posts 02 and 04).

## Shared terms

Each term is defined in one post; the others give a one-line reminder and a link. Terms marked
(ml), (mfml) or (ism) are already in `terms.md`; (week 3) and (week 4) are expected from those
maps and are reminded here, not defined again.

| Term | Symbol | Defined in |
| --- | --- | --- |
| Bayes' theorem, law of total probability (week 4, week 3) | $P(E_i \mid A)$ | reminded in 01 and 02 |
| prior, likelihood, posterior, evidence, marginal probability, proportional to (week 4) | $P(Y)$, $P(X \mid Y)$, $P(Y \mid X)$, $\propto$ | reminded in 02 and 04 |
| conditional independence, product sign (week 4) | $P(X \mid Y, Z) = P(X \mid Z)$, $\prod$ | reminded in 01 |
| comparing numerators (week 4) | | reminded in 02 and 03 |
| Naive Bayes classifier, "naive": Bayes' theorem with the class as hypothesis and the features as evidence, the features taken as conditionally independent given the class (named in ml/week-01/05 and week 4 post 05) | | 01 |
| parameter (ml): here, one probability the model must estimate | | reminded in 01 |
| joint distribution of the features: a probability for every combination of their values | $P(X_1, \dots, X_n \mid Y)$ | 01 (week 3's demo says "joint" once without defining it) |
| maximum a posteriori (MAP) rule, decision rule: choose the class with the largest posterior | $\hat{Y} = \arg\max_y P(y) \prod_i P(x_i \mid y)$ | 02 (named only in week 4 post 04) |
| frequency table (ism), feature, class, classifier, training data (ml) | | reminded in 02 |
| zero count (zero-frequency problem): a count of 0 that makes a product of probabilities 0 | | 03 |
| Laplace (add-one) smoothing, additive smoothing | $\alpha$ ($\alpha = 1$ for Laplace) | 03 |
| missing value, imputation (ml) | | reminded in 03 |
| text classification, document, term (ml: token, term, document-term matrix reminded) | $d = (t_1, \dots, t_k)$, $c$ | 04 |
| bag of words: a text taken as its words and their counts, order ignored | | 04 |
| $N_{ic}$, $N_c$, vocabulary (vocabulary size) | $N_{ic}$, $N_c$, $T$ | 04 |
| underflow, log-probabilities | | 04 (added) |
| activation function (mfml) | | reminded in 04 |
| random variable: a function giving each outcome of a random experiment one number | $X$, value $x$ | 05 (named only in week 4 post 05) |
| discrete, continuous random variable (ml: discrete, continuous attribute) | | 05 |
| probability distribution of a random variable | $P(X = x)$ | 05 (ml "distribution" reminded) |
| probability function, probability mass function (pmf), and its two conditions | $f(x)$ | 06 |
| discrete uniform distribution | $f(x) = 1/n$ | 06 |
| expected value (expectation, mean of a random variable) | $E(X)$, $\mu$ | 06 |
| expected value (testing sense in ml) | | 06 says it differs |
| sample space, outcome, event (ism), law of large numbers, axiom (ism) | | reminded in 05 and 06 |

Symbol clashes to keep straight: $T$ is the vocabulary size here, the task and the threshold in
ml; $k$ is the number of words in a document, k-nearest neighbours' $k$ in ml, and slide 25's
smoothing constant (written $\alpha$ in the posts); $n$ is the number of features in post 01
and the number of values in post 06's uniform distribution; $f(x)$ is a probability here, a
frequency in `ism/week-01/02` and the target function in ml; $S$ is Spam in posts 02 and 03,
the sample space in week 2, and Sports in slide 24's ink; $N$ is Normal in posts 02 and 03, a
population size in week 2, the class counts $N_c$ and $N_{ic}$ in post 04, and the total of the
frequencies $N = \sum f$ in `ism/week-01/02`; $E$ is an event in post 01 (Bayes' theorem's
$E_i$) and the expectation in post 06; $X$ is a feature in post 01 and the random variable in
post 05, which is the same idea (post 05 heading 11).

At handover, `terms.md` gets rows for Naive Bayes classifier, joint distribution, MAP rule,
zero count, Laplace and additive smoothing, bag of words, vocabulary size, random variable,
discrete and continuous random variable, probability distribution of a random variable,
probability function (pmf), discrete uniform distribution and expected value.

## Questions: all placed

48 questions in all. 45 are in posts (5 in 01, 2 in 02, 8 in 03, 20 in 04, 5 in 05, 5 in 06),
two of them with nothing to carry (00:16:37, not taken up; 01:55:07, never asked). 3 are about
the course and sit under Course notes (01:33:53, 01:58:03, 01:59:24). One question was moved
from the stretch of the post it falls in: 00:16:45 (Bayes and AI agents) is answered in post
04. The answers the class called out to the lecturer's own questions are carried as smaller
items where they show a common slip (00:39:07, 01:04:00, 01:16:20, 01:36:52, 01:41:38).

## Questions for the owner

1. **Where week 4 ends and week 5 begins.** Recommendation, matching week 4's map: week 4 post
   05 owns conditional independence (definition, examples, the two-feature proof, the
   $n$-feature product) and gives the cost reason in one paragraph with 15 against 7. This
   week's post 01 gives 00:00:22 to 00:08:00 as a short reminder with links (Bayes' theorem,
   conditional independence, the product rule; no second explanation), then derives the
   parameter count in full, since it was taught here, with three questions, and defines the
   Naive Bayes classifier, which week 4 only named. The other choice is to derive the count in
   week 4 post 05, so the "why" is whole in one place, and let post 01 here shrink into the
   opening of post 02. Two points the first draft of this map added beyond the lecture are
   already week 4's and stay there: the estimation reason (week 4 post 04 heading 7) and a
   redundant feature counted twice (week 4 post 05 heading 11). Post 01 reminds of each in a
   line and links to that heading.
2. **The random variables stretch (01:33:26 to 02:00:09; about 23 minutes of teaching: 13 for
   post 05, 10.5 for post 06; continued in lecture 6).** Recommendation: posts in this week, as 05 and 06. Nothing said in a lecture is
   left out, the stretch is complete as far as it goes (definitions, the two conditions, the
   uniform distribution, the driving test, the definition of $E(X)$ with the die), and week 6
   can remind and link, the same way this week treats conditional independence. Post 06 stops
   at the definition and the two worked values; the rules for $E(aX + b)$ and variance wait for
   week 6. The other choices: one post for the whole stretch (it is short), or move it to week
   6, whose map would then own two lectures' time ranges.
3. **Six posts.** Post 04 is the largest (about 36 minutes, 20 questions), because the
   vocabulary and "smoothing without a zero" questions came many times. Recommendation: one
   post, with the repeated questions compressed into headings 11 to 13, the formula's $+T$
   folded into heading 3 and the denominator's second pass into heading 5, heading 6 kept to
   three sentences, Example 5 closed under Answers, and the Java snippet at about ten lines.
   If it still runs long, the other choice is to split it after heading 10 into "the formula worked" and "vocabulary, priors and whether smoothing
   changes the answer". Post 01 could also open post 02 (see question 1).
4. **Which numbers to show where the slides and class differ.** Recommendation: work the
   slide's numbers as taught (four Moneys; slide 18's priors from the smoothed table; slide
   26's prior $\frac{3}{5}$) and show the other version beside them in one line each (three
   Moneys; the priors from the data; the class's $\frac{11}{20}$). Every version gives the same
   class.
5. **Smoothing and the decision.** The lecture said that adding 1 never changes which class
   wins; it can (post 04 gives a small counterexample). Recommendation: say so plainly, and say
   that with the exam's tables it did not change.
6. **Added answers.** The question about Bayes and AI agents was declined in class; post 04
   gives a short answer of its own (heading 15). The Java snippet with logarithms (heading 14)
   is also added. Recommendation: keep both, short.
7. **Letters.** The slides write $N$ and $S$ for Normal and Spam, and $S$ was the sample space
   in week 2. Recommendation: keep the slide's letters in the long fractions, where they are
   short, and write the words in the boxed formulas; use $\alpha$ for the smoothing constant.
8. **Slide pictures.** None is proposed for use as it is: they carry the institute's logo and
   layered ink. The email table, the frequency tables, the Lunch Money working and the random
   variable mappings are redrawn.
9. **A demo in post 01?** The small multiples for $n = 1$ to 4 and the table of counts show
   the exponential against the linear growth without a script. Recommendation: no demo there;
   add the slider for $n$ only if you want one.
