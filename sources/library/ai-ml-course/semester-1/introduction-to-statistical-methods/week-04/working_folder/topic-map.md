# Topic map: ISM lecture 4 (posts in week-04)

Approved by the owner on 2026-12-13; every open question takes this map's own recommendation.

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/`
(not created yet). Date for the posts: 2026-11-21, the day of the lecture.

Sources:

- `transcript.md`, the whole recording, 00:00:09 to 02:02:22. Times below are transcript
  times.
- `slides.md` and `slides/slide-01.png` to `slide-25.png` (with `slide-16-clean.png`,
  `slide-21-clean.png` and `slide-21-early.png`), read off the recording and numbered in order
  of first appearance. One deck, "ISM_Session 4". Slides 03, 04, 05, 22 and 24 are blank
  slides the lecturer added and wrote on; many others carry red ink that is part of the
  working.
- No handwritten notes and no deck file were shared.

Status: drafted 2026-12-12 from a full reading of `transcript.md` and `slides.md`, the week 2
map and its check, `terms.md`, the week 3 transcript, slides and map, week 5's slides 01 to
27, the week 5 `transcript.md` (00:00:11 to 00:20:25, and searches of the rest) and the week
5 map. Checked by a separate agent (`checks/map-check.md`); its 9 must-fix findings and 16
suggestions are in (2026-12-12). Approved by the owner on 2026-12-13. Nothing said in the lecture is left out: every stretch is in a post or under
"Course notes".

The lecture has one line of thought: Bayes' theorem is stated and proved (post 01), used on
three word problems (post 02), renamed in the words machine learning uses (post 03), used on a
table of past data (post 04), and then extended toward the Naive Bayes classifier through
conditional independence (post 05). The Naive Bayes classifier itself is shown at the very end
and taught in week 5.

What the Library already holds, to build on and link to (ml paths are under
`introduction-to-machine-learning/`, mfml under `mathematical-foundation-to-machine-learning/`,
ism under `introduction-to-statistical-methods/`):

- ism week 2: sample space, event, mutually exclusive events, Venn diagram
  (`ism/week-02/05-experiments-sample-spaces-and-events`); the addition rule and axiom 3 for
  any number of mutually exclusive events (`ism/week-02/06-three-definitions-of-probability`);
  independent events, with conditional probability met in passing as "the share of $A$ that is
  also in $B$" (`ism/week-02/08-independent-and-dependent-events`).
- ism week 3 (map approved 2026-12-13; file names below). This week builds directly on all of it:
  - `week-03/01-conditional-probability`: $P(B \mid A) = P(A \cap B)/P(A)$, the reduced
    sample space;
  - `week-03/02-the-multiplication-rule`: the rule for two, three and $n$ events;
  - `week-03/03-conditional-probability-on-a-table-of-counts`: the loan defaults table, a
    contingency table read for conditional probabilities, and the method of naming events and
    writing the notation;
  - `week-03/04-conditional-probability-with-venn-regions`: a subset and the two credit
    cards, each answer found as a region of a Venn diagram;
  - `week-03/06-independent-events-worked-examples`: the spam example with two independent
    features, "offer" (0.6) and a suspicious link (0.4), and the first tree diagram;
  - `week-03/07-the-law-of-total-probability`: exhaustive events, partition, the distributive
    law, the proof and the tree diagram with the paths added;
  - `week-03/08-the-binary-channel`: part (b),
    $P(\text{1 sent} \mid \text{1 received}) = \frac{0.95 \times 0.4}{0.44} = 0.864$, worked
    without the name, and Bayes' theorem named for week 4.

  Week 3 named the partition $A_1, \dots, A_k$ and the event $B$;
  this week's slides use $E_1, \dots, E_n$ and $A$ for the same roles.
- ml: `ml/week-01/05-supervised-learning` (classification, class, classifier, feature, class
  label; its table already lists "Naive Bayes classifiers: uses how often each feature value
  appears with each class"; and the redundant feature, which "learning algorithms that treat
  each feature as a separate piece of evidence" count twice: that sentence is Naive Bayes);
  `ml/week-01/02-where-machine-learning-is-used` (false positive, ham, spam, and correlation,
  causation and confounder); `ml/week-03/08-the-words-of-the-textbook` (hypothesis and
  hypothesis space, in the sense of a candidate function); `ml/week-02/05-instance-based-and-model-based-learning`
  (parameter); `ml/week-02/09-what-real-data-looks-like` (token, term, document-term matrix,
  for text classification); `ml/week-02/07-data-and-iid` (independence of rows).
- mfml: `mfml/week-02/04-linear-independence`, which the lecturer links to conditional
  independence at 01:55:30.
- Bayes' theorem itself has no post yet. The ism week 1 page lists it among the subject's
  topics.

## 01-bayes-theorem-and-its-proof.md: "[Draft] Bayes' theorem: turning a conditional probability round"

- Transcript 00:00:20 to 00:13:26 and 00:18:38 to 00:31:19 (00:13:26 to 00:18:38 is the
  PowerPoint restart: see Course notes). Slides 01 (its content line), 02, 03, 04, 05.
- Headings:
  1. Where this sits: last week gave conditional probability, independent events and total
     probability (the recap, 00:00:20 to 00:00:42); this week turns a conditional probability
     round. Bayes' theorem is used for prediction and forecasting from past data (00:01:42).
  2. A problem already met: the binary channel of `week-03/08-the-binary-channel`, part (b),
     one paragraph and a link (not worked again). The channel's error rates give
     $P(\text{received} \mid \text{sent})$; the question wants
     $P(\text{sent} \mid \text{received})$. Week 3 got 0.864 by writing the numerator with the
     multiplication rule and the denominator with total probability. That recipe, made
     general, is Bayes' theorem.
  3. The statement (slide 02): $E_1, \dots, E_n$ mutually exclusive with every
     $P(E_i) > 0$; $A$ any event with $P(A) > 0$ and $A \subseteq \bigcup E_i$; then
     $P(E_i \mid A) = \frac{P(E_i)\,P(A \mid E_i)}{\sum_j P(E_j)\,P(A \mid E_j)}$. Each symbol
     said; why each condition is there ($P(E_i) > 0$ so that $P(A \mid E_i)$ is defined;
     $P(A) > 0$ so that $P(E_i \mid A)$ is).
  4. Reading it: the left side is only the definition, $\frac{P(A \cap E_i)}{P(A)}$
     (00:04:31 to 00:05:29, with the class's first answer the wrong way round and put right);
     the numerator is the multiplication rule, the denominator is $P(A)$ by total probability.
     "Reverse the condition" as the way to remember the numerator (00:03:30, 00:30:14).
  5. What changes from total probability (00:05:29 to 00:07:45): both need mutually exclusive
     events; total probability also needs them exhaustive (their union is $S$); Bayes' theorem
     needs only that they cover $A$. The kept questions on the picture go here.
  6. The proof, step by step (00:22:33 to 00:30:14, the slow pass on slides 04 and 05, which
     the post follows). It was given three times: on slide 02 (00:09:42 to 00:11:00) as last
     week's proof with $B$ and $S$, rewritten for $A$; on slide 03 (00:19:22 to 00:21:21) in
     short, to show the one change from total probability ($A = A \cap S$ becomes
     $A \subseteq \bigcup E_i$, used as the bridge from week 3); and slowly on slides 04 and 05
     after the question at 00:21:49. Steps: $A = A \cap \big[\bigcup E_i\big]$ because
     $A \subseteq \bigcup E_i$; $= \bigcup (A \cap E_i)$ by the distributive law; the pieces
     $A \cap E_i$ are mutually exclusive because the $E_i$ are; so
     $P(A) = \sum P(A \cap E_i)$ (axiom 3 for $n$ events); $= \sum P(A \mid E_i)\,P(E_i)$ by
     the multiplication rule; the numerator by the same rule; put together.
  7. How to remember it (00:30:14 to 00:31:19).
  8. The mistake to avoid: $P(A \mid E_i)$ and $P(E_i \mid A)$ are different numbers. The
     class gave the reversed one at 00:05:17 and the lecturer read a question the wrong way
     round at 00:42:38 (in post 02's stretch: mention, link). An access-control picture: the
     rate at which a compromised account trips an alert is known from testing; what the person
     on call wants is the chance that an account which tripped the alert is compromised.
- Visuals: slide 02's picture redrawn with numbers in mind: a frame $S$, inside it a rectangle
  cut into strips $E_1, \dots, E_n$, and the oval $A$ lying across the strips; a second panel
  with $S$ larger than the union of strips, which answers the student's "another box outside"
  question. A side-by-side of the two theorems' conditions (exhaustive against "covers $A$"),
  with the total probability formula and Bayes' formula under each. Step panels for the proof,
  one line per panel, the set picture beside each line (the oval cut into pieces by the
  strips, the pieces weighed, one piece over the sum). The tree diagram of week 3 drawn once
  more, then read backwards: the posterior is one $A$ leaf's share of all the $A$ leaves.
- Kept questions:
  - 00:08:54: is the denominator the total probability? (It is the total probability of this
    one event $A$.)
  - 00:12:00: does the picture show the strips filling the sample space?
  - 00:12:30: so $E_1$ to $E_n$ are not the whole sample space?
  - 00:12:55: are the events subsets of the sample space? (with the student's point that the
    first line of the statement caused the confusion)
  - 00:13:14: can another box be drawn outside the rectangle for the sample space? (yes)
  - 00:21:49: please explain the previous slide again (answered by the slow proof on slides 04
    and 05, which is the post's proof). A query a student announced at 00:21:18 and never
    stated comes just before it, and has nothing of its own to carry.
- Corrections to carry:
  - Slide 02 prints "$P(E_i)) >)0$" (stray brackets) for $P(E_i) > 0$, and spells the title
    "BAYE'S".
  - Slide 02 uses $i$ both for the one event asked about and as the summation index in the
    denominator. The post writes the sum over $j$, as slide 25 does, and says why.
  - 00:06:33: "summation of probability of $E_i$ in the probability of $A \cap E_i$" mixes two
    forms; the two correct forms are $\sum P(A \cap E_i) = \sum P(A \mid E_i)\,P(E_i)$.
  - 00:10:45: a false start ("$B$ given $E$ divided by ...") before the right line
    $P(B) = \sum P(B \mid E_i)\,P(E_i)$.
  - About 00:11:00: "$A$ union $\bigcup E_i$" was said; it is $A \cap \big[\bigcup E_i\big]$,
    as written.
  - 00:23:37: "union is distributive over intersection" was said; the law used is that
    intersection distributes over union, $A \cap \big(\bigcup E_i\big) = \bigcup (A \cap E_i)$
    (the same slip as in week 3).
  - The bottom of the left column of ink on slide 02 cannot be read; nothing depends on it.
- Added beyond the lecture:
  - The one-line reason the pieces $A \cap E_i$ do not overlap:
    $(A \cap E_i) \cap (A \cap E_j) = A \cap (E_i \cap E_j) = \varnothing$ (week 3 gave it for
    total probability in `week-03/07-the-law-of-total-probability`; a reminder and a link).
  - Why the weaker condition costs nothing in practice: if the $E_i$ only cover $A$, add one
    more event $E_{n+1} = S \setminus \bigcup E_i$ when its probability is above 0; since
    $A \cap E_{n+1} = \varnothing$, its term $P(A \cap E_{n+1})$ is 0 and the sum is
    unchanged, so the $E_i$ with $E_{n+1}$ form a partition (week 3's word) and Bayes' theorem
    under "covers $A$" is the same formula as under "exhaustive". Every example of the lecture has exhaustive events anyway (the managers'
    $\frac49 + \frac29 + \frac13 = 1$, flu and measles, spam and not spam, play and not play).
  - The binary channel opening, recomputed: $0.95 \times 0.4 = 0.38$, $0.1 \times 0.6 = 0.06$,
    $P(\text{1 received}) = 0.44$, $\frac{0.38}{0.44} = 0.864$.
  - The access-control analogy in heading 8.
- Smaller items to carry: the deck holds typed "Proof:" and "Proof (Continuation)" slides that
  were not shown; the lecturer says the proof is in the slides (00:31:19). The class's first
  answers at 00:04:31 ("the denominator is the probability of $A$", a good observation) and
  00:06:19 ("the events are exclusive": true for both theorems, so not the difference).
- Links: `week-03/01-conditional-probability`, `week-03/02-the-multiplication-rule`,
  `week-03/07-the-law-of-total-probability`, `week-03/08-the-binary-channel`;
  `ism/week-02/05-experiments-sample-spaces-and-events` (mutually exclusive, union,
  intersection); `ism/week-02/06-three-definitions-of-probability` (axiom 3 for $n$ events);
  post 02 (the examples), post 03 (the names prior, likelihood, posterior).

## 02-bayes-theorem-worked-examples.md: "[Draft] Bayes' theorem worked: managers, a rash and a spam filter"

- Transcript 00:31:19 to 00:59:09. Slides 06 to 11.
- Why a post of its own: the three examples take 28 minutes, as long as the theorem and its
  proof, and each has its own trap in the wording. Put after the proof they would swamp post 01,
  as week 2's five examples would have swamped its post 05.
- Headings:
  1. The method of week 3 (`week-03/03-conditional-probability-on-a-table-of-counts`, one-line
     reminder and link: "if" or "given" marks the condition, name the events, write the
     notation), with the one step Bayes' theorem adds: check that the $E_i$ are mutually
     exclusive and cover $A$. The lecture's two remarks go here: the event after "if" goes
     after the bar (00:37:56), and the words never say $P(A \mid B)$ outright (00:56:05).
  2. Example 1, the managers (slides 06, 07): $E_1, E_2, E_3$ = X, Y, Z becomes manager,
     $A$ = the bonus scheme is introduced; $P(E_i) = \frac49, \frac29, \frac13$ and
     $P(A \mid E_i) = \frac{3}{10}, \frac12, \frac45$. Why the three are mutually exclusive
     (only one person can be manager, 00:44:50). (i) $P(A) = \frac{6}{45} + \frac{5}{45} +
     \frac{12}{45} = \frac{23}{45} \approx 0.511$, which is the denominator of Bayes' theorem
     and the total probability. (ii) $P(E_1 \mid A) = \frac{6}{23} \approx 0.261$. The
     question added in class: Z given the bonus, $P(E_3 \mid A) = \frac{12}{23} \approx 0.522$
     (set up in class, not finished), and Y, $\frac{5}{23} \approx 0.217$; the three add to 1.
     What the question really asks: the data go from manager to bonus, the question from bonus
     back to manager (00:41:27).
  3. Example 2, flu or measles, given a rash (slides 08, 09): $P(F) = 0.9$, $P(M) = 0.1$,
     $P(R \mid F) = 0.08$, $P(R \mid M) = 0.95$; $F$ and $M$ mutually exclusive and, with "no
     other disease", covering every sick child; the denominator is $P(R)$ (00:49:44);
     $P(F \mid R) = \frac{0.072}{0.072 + 0.095} = \frac{0.072}{0.167} \approx 0.431$. Why it is
     so low when 90% of the children have flu: a rash is twelve times as likely with measles.
  4. Example 3, the spam filter (slides 10, 11): $A$ = flagged as spam, $B$ = is spam;
     $P(B) = P(B^c) = 0.5$; $P(A \mid B) = 0.99$ (detection) and $P(A \mid B^c) = 0.05$ (the
     false positive rate); $P(B^c \mid A) = \frac{0.025}{0.025 + 0.495} = \frac{5}{104}
     \approx 0.048$. The difference between $A$ and $B$ stressed (00:51:31): flagged is not
     the same as spam. The student's worry that the two given numbers are the wrong way round
     goes here.
  5. The three side by side: for each, the events, the prior numbers, the conditional numbers,
     the answer, and what surprised.
- Visuals: each example as a tree (first branch: the $E_i$ with their probabilities; second
  branch: $A$ or not, with $P(A \mid E_i)$), the $A$ leaves marked and then set side by side as
  a bar whose parts are the posteriors. Each example also as counts of imagined cases, which
  make the arithmetic whole numbers: 90 appointments (X 40, of which 12 bonus; Y 20, 10; Z 30,
  24; 46 bonuses, 12 of them under X: $\frac{12}{46} = \frac{6}{23}$); 1,000 sick children
  (900 flu, 72 with a rash; 100 measles, 95 with a rash; 72 of 167); 1,000 emails (500 spam,
  495 flagged; 500 not spam, 25 flagged; 25 of 520). A table for heading 5. Self-test at the
  end with answers closed until tapped: $P(E_2 \mid A) = \frac{5}{23}$,
  $P(M \mid R) = \frac{0.095}{0.167} \approx 0.569$, and the chance a flagged email really is
  spam, $\frac{0.495}{0.52} = \frac{99}{104} \approx 0.952$.
- Kept questions:
  - 00:41:24: back to the solution slide, reading part (ii); with the lecturer's restatement
    the wrong way round at 00:42:38 and the student's correction, which he accepts.
  - 00:43:42: the denominator is just $P(A)$, so why is it written out as a sum? (They are the
    same thing; the sum is how $P(A)$ is computed.)
  - 00:44:14: what makes X, Y, Z mutually exclusive, and would an "or" condition change it?
  - 00:55:54: should the two given conditional probabilities not be the other way round? (No:
    "of spam emails, 99% are caught" is $P(A \mid B)$.)
- Corrections to carry:
  - 00:37:56: "23 by 4" was said first; it is $\frac{23}{45}$.
  - Slide 07 labels part (i) "Using Addition theorem of Probability"; the step is the theorem of
    total probability (the addition rule for the pieces, then the multiplication rule for each
    piece), which is how the lecturer names it.
  - 00:42:38: part (ii) was first read as "the probability that the bonus is introduced if X
    becomes manager"; that is $P(A \mid E_1) = \frac{3}{10}$, a given number. The question is
    $P(E_1 \mid A)$.
  - 00:47:54: $P(R \mid F)$ was said as "0.8"; it is 0.08.
  - 00:52:31: "both are 0.55" was heard; $P(B) = P(B^c) = 0.5$.
  - 00:53:40: "if $B$ occurs, what is the probability that $B$ occurs" was said for $P(A \mid B)$.
  - 00:58:07: the last term was said as "$P(A \mid B^c)$ times the probability of $B$"; it is
    $P(B^c)$. Both are 0.5, so the number does not change.
  - The answers 0.43 and $\frac{5}{104}$ are the slides'; neither was worked aloud ("now you
    have to simplify this"). Both are recomputed above.
- Added beyond the lecture: the counts of imagined cases; the base-rate point drawn out of
  examples 2 and 3 (how common each cause is to begin with can matter as much as how strongly
  the evidence points; post 03 names it); Y's posterior and the check that the three add to 1;
  the self-test answers.
- Smaller items to carry: the lecturer's line that the power of Bayes' theorem is turning the
  question round (00:41:27); the remark that a question asking for the rash probability would
  have the denominator as its answer (00:49:44); "false positive" is the term of
  `ml/week-01/02-where-machine-learning-is-used` (a reminder, not a new definition), and "not
  spam" is the "ham" of the same post; the detection rate is the recall of
  `ml/week-01/03-when-the-data-is-wrong`, and the self-test answer $\frac{99}{104}$, the chance
  a flagged email is spam, is the filter's precision (`ml/week-02/06-judging-a-model-and-the-workflow`),
  the same pair `week-03/08-the-binary-channel` shows. One clause that a small base rate is
  class imbalance seen from the data side (`ml/week-01/03`).
- Links: post 01 (the theorem), post 03 (prior and posterior),
  `week-03/03-conditional-probability-on-a-table-of-counts` (the method),
  `week-03/07-the-law-of-total-probability` (the denominator, and the gas station example of
  the same shape), `ml/week-01/02-where-machine-learning-is-used` (false positive, ham),
  `ml/week-01/03-when-the-data-is-wrong` (recall, class imbalance),
  `ml/week-02/06-judging-a-model-and-the-workflow` (precision).

## 03-prior-likelihood-and-posterior.md: "[Draft] Prior, likelihood, posterior and evidence: Bayes' theorem for a hypothesis"

- Transcript 00:59:09 to 01:06:46. Slides 12, 13, 14. The post also uses the text of slide 19
  (posteriors add to 1), which was on screen for 14 seconds at 01:34:28, inside post 05's
  stretch, and was not discussed.
- Headings:
  1. The same theorem with new names (slide 12): $P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}$.
     $H$ is a hypothesis, a statement that may be true ("this email is spam"), and $E$ the
     evidence, what was observed ("it contains the word offer"). $P(H)$ is the prior: the
     belief before the evidence. $P(E \mid H)$ is the likelihood: how well the hypothesis
     explains the evidence. $P(E)$ is the evidence probability, the same for every hypothesis,
     which makes the posteriors add to 1 (a normalising constant). $P(H \mid E)$ is the
     posterior: the belief after the evidence. Each name is set against post 02's numbers.
  2. Posterior or likelihood: the student's reading of $P(H \mid E)$ as "the probability the
     hypothesis is right, given the evidence" is exactly the posterior; the likelihood is the
     reverse, $P(E \mid H)$. A likelihood is not a probability of $H$: the likelihoods of
     different hypotheses need not add to 1 (0.8 and 0.1 in example 4).
  3. Posteriors add to 1 (slides 12 and 19): over hypotheses that are mutually exclusive and
     cover the evidence, $\sum_i P(H_i \mid E) = 1$, because the denominator is the sum of the
     numerators.
  4. Example 4, "offer" in an email (slide 13): $P(H_1) = 0.3$, $P(H_2) = 0.7$,
     $P(E \mid H_1) = 0.8$, $P(E \mid H_2) = 0.1$;
     $P(H_1 \mid E) = \frac{0.24}{0.24 + 0.07} = \frac{24}{31} \approx 0.774$. The prior of 30%
     becomes a posterior of 77%. The formula was given aloud and the numbers left to the
     class; the slide gives no answer.
  5. The training-data form (slide 14): $h$ and $D$ in place of $H$ and $E$, where $D$ is the
     training data, so "historical data" in post 04 is the $D$ here. Slide 14 calls $P(D)$ the
     marginal probability: the chance of one event over all cases of the others; set beside
     the joint probability, the chance of events together ($P(A \cap B)$, used in post 04 as
     $P(\text{Sunny}, \text{Yes})$);
     $P(h \mid D) \propto P(D \mid h)\,P(h)$, with $\propto$ explained ("proportional to": equal
     up to one factor that is the same for every $h$). Why this matters: to choose between
     hypotheses only the numerators need comparing, which post 04 works on a real case.
  6. Where this leads: these words are those of the Naive Bayes classifier (named at
     01:01:43, with its uses: spam filtering, sentiment analysis, document categorisation,
     medical diagnosis), introduced in post 05 and taught in week 5. One line, with a link. The
     lecturer's note that these terms will be studied in detail later (00:59:09).
  7. A mapping table of the letters, since every slide uses its own: slide 02's $E_i$ and $A$,
     slide 12's $H$ and $E$, slide 14's $h$ and $D$, slide 19's $C$ and $X$ (its $X$ is the
     feature vector of `mfml/week-02/01-from-operations-to-groups`), slides 21 and 25's
     $Y$ and $X$, and week 3's $A_i$ and $B$. The trap is named: slide 02's $E_i$ are the
     hypotheses and its $A$ the evidence, while slide 12's $E$ is the evidence.
- Visuals: the formula as a labelled figure, each of the four parts boxed with its name and a
  one-line meaning. A before and after bar for example 4 (prior 0.3 against posterior 0.774,
  and 0.7 against 0.226). The letter mapping as a table.
- Proposed demo: example 4's filter as 1,000 emails drawn as a grid of small squares. The
  reader moves three sliders: the prior $P(\text{spam})$, $P(\text{offer} \mid \text{spam})$
  and $P(\text{offer} \mid \text{not spam})$. The squares recolour (spam with "offer", spam
  without, not spam with "offer", not spam without) and the posterior updates as the share of
  spam among the squares with "offer". What the reader sees that a still figure cannot: with
  the prior pushed down to 1% the posterior collapses even with a strong word, because the few
  false alarms from the many good emails outnumber the hits; pushing the second likelihood
  toward the first makes the evidence worthless and the posterior falls back to the prior.
  Starting values 0.3, 0.8, 0.1 (posterior 0.774). Before any script runs, the page shows the
  grid at the starting values with the numbers written out. Example 3's filter (prior 0.5,
  0.99, 0.05) can be reached by moving the sliders, which ties back to post 02.
- Kept questions: 01:01:01: can $P(H \mid E)$ be read as the probability the hypothesis is
  correct, given the evidence? (Yes: that is the posterior.)
- Corrections to carry:
  - 01:01:15: the first reply called $P(H \mid E)$ the likelihood; it is the posterior, as the
    lecturer settles at 01:01:35. The likelihood is $P(E \mid H)$.
  - 01:02:54 to 01:03:59: example 4 was introduced as the spam problem of the previous class.
    Week 3's spam example (its slide 19) used two independent features, "offer" with
    probability 0.6 and a suspicious link with 0.4, and was an exercise on independent events,
    not on Bayes' theorem; there was no attachment. The two share only the word "offer". The
    post says so in one line and links `week-03/06-independent-events-worked-examples`.
  - Slide 12 says the posteriors add to 1 for hypotheses that are "mutually exclusive and
    exhaustive". True, and the condition can be weaker: as in post 01, covering the evidence is
    enough, since $\sum_i P(H_i \mid E) = \frac{\sum_i P(H_i \cap E)}{P(E)} = \frac{P(E)}{P(E)} = 1$.
- Added beyond the lecture: the answer $\frac{24}{31}$ and $P(H_2 \mid E) = \frac{7}{31}
  \approx 0.226$; "a likelihood is not a probability of the hypothesis"; the meaning of
  $\propto$; the base rate as another name for a prior that is how common a class is; one
  clause on "hypothesis": in `ml/week-03/08-the-words-of-the-textbook` a hypothesis is a
  candidate function, and slide 14's $h$ is that same sense (one candidate, judged against the
  training data $D$), while slide 12's $H$ is a single yes or no statement. Both are scored by
  the same formula.
- Smaller items to carry: slide 13's "from the training corpus" (the numbers would be counted
  from past emails); slide 14 was on screen for 40 seconds and called not important for now
  (01:06:04), which is why its form is given briefly here and used in post 04; the red ink on
  slide 13 ("Spam" over "offer", "not Spam" struck out, and an unreadable word, probably
  "attachment") adds nothing to carry.
- Links: post 01, post 02 (the examples named in the new words), post 04 (comparing
  numerators), post 05 and week 5 (Naive Bayes), `ml/week-03/08-the-words-of-the-textbook`
  (hypothesis), `ml/week-01/02-where-machine-learning-is-used` (spam and ham),
  `week-03/06-independent-events-worked-examples` (the spam features),
  `mfml/week-02/01-from-operations-to-groups` (feature vector).

## 04-bayes-from-a-table-of-counts.md: "[Draft] Bayes' theorem from a table of counts: will the player play?"

- Transcript 01:06:46 to 01:33:25. Slides 15, 16 (with its ink, `slide-16.png`), 17. Slide 18
  is on screen at 01:29:32 to 01:30:16 while the questions go on; its content is post 05's.
- Headings:
  1. The question (slide 15): 14 past days, each with the weather (sunny, overcast, rainy) and
     whether the player played. Given sunny, how likely is play, and no play? It is a classifier
     problem in miniature: the weather is the one feature, play is the class, the 14 days are
     the training data. Not a rule: on some sunny days he played and on others he did not
     (01:06:58).
  2. Bayes' formula first (01:09:05 to 01:10:21): the class builds
     $P(Y \mid S) = \frac{P(S \mid Y)\,P(Y)}{P(S \mid Y)\,P(Y) + P(S \mid N)\,P(N)}$, and the
     formula says what must be counted.
  3. From raw rows to a frequency table (slide 16, steps 1 to 3): a contingency table of
     counts, the kind week 3's loan table was (`week-03/03`). Sunny 2 No, 3 Yes; Overcast 0
     and 4; Rainy 3 and 2; totals 5, 4, 5 and 5, 9, 14.
  4. The pieces (slides 16, 17): $P(Y) = \frac{9}{14}$, $P(N) = \frac{5}{14}$,
     $P(S) = \frac{5}{14}$ (row total over 14, the marginal probability of post 03),
     $P(S \mid Y) = \frac{3/14}{9/14} = \frac39$ by the definition, or read as "3 of the 9 Yes
     days" (the question at 01:17:53), $P(S \mid N) = \frac25$.
  5. The answers: $P(Y \mid S) = \frac{\frac39 \cdot \frac{9}{14}}{\frac{5}{14}} = \frac35 = 0.6$
     and $P(N \mid S) = \frac25 = 0.4$; they add to 1.
  6. Reading it straight off the row (01:20:01 to 01:23:07): the students' $\frac35$ and
     $\frac25$ from the Sunny row are right, and so are the other rows (Overcast 100% and 0%,
     Rainy 40% and 60%). The two routes must agree: Bayes' formula with counts reduces to the
     row share, $\frac{(3/9)(9/14)}{5/14} = \frac{3/14}{5/14} = \frac35$. Week 3's loan
     defaults table was read the same way. The same point answers the question at 01:30:11
     (why the formula, when the conditional probability can be computed directly; 01:30:11 to
     01:33:19): $P(Y \cap S) = \frac{3}{14}$ can be read straight from the table and
     $P(Y \mid S) = \frac{3/14}{5/14}$ with no Bayes' theorem; the multiplication rule
     $P(S \mid Y)\,P(Y) = \frac39 \cdot \frac{9}{14}$ gives the same $\frac{3}{14}$. Bayes'
     theorem is the definition plus those two rules, so with a full table it is a longer road
     to the same place. A student's remark that the first student was confusing "conditional"
     with "dependent" (01:32:13), which the lecturer accepted, gets one clause and a link to
     `week-03/07-the-law-of-total-probability`, where the same confusion came up as two
     questions (01:34:00 and 01:34:51 of week 3).
  7. So when is Bayes' theorem needed? Two cases. First, when only $P(E \mid H)$ and $P(H)$ are
     known and the joint counts are not, as in every example of posts 02 and 03 (the student's
     word-problem point, 01:22:42). Second, when there are many features (the question at
     01:28:43). The table then needs a row for every combination of feature values, and with a
     few features most combinations never occur, so the row share cannot be read. Bayes'
     theorem on its own does not get round this: its likelihood
     $P(x_1, \dots, x_n \mid \text{class})$ needs the same missing combinations. Bayes' theorem
     with the assumption of post 05 does, because each feature is then counted on its own. This
     is where post 05 and week 5 go.
  8. Will he play? Compare the numerators (01:23:07 to 01:27:30): both answers share the
     denominator $P(S)$, so $\frac{a}{b} > \frac{c}{b}$ gives $a > c$ when $b > 0$; the
     numerators $\frac{3}{14}$ and $\frac{2}{14}$ are the joint probabilities, so the decision
     is the comparison of the counts 3 and 2 in the Sunny row. The full formula is needed only
     when the probability itself is asked for (01:26:47). This is slide 14's $\propto$ form from
     post 03 put to work, and week 5's maximum a posteriori rule in its simplest case.
  9. Which events are which (01:27:30 to 01:30:11): in the formula used, the mutually exclusive
     events that are summed over are Yes and No, and the observed event is Sunny. The weathers
     are mutually exclusive among themselves and Yes and No among themselves, but Sunny and Yes
     happen together on 3 days, so they are not. The student's point that weather and play are
     linked, so cannot be exclusive, is right and fits this.
- Visuals: the 14 days as 14 tiles, then step panels sorting them into the 3 by 2 table. The
  table with its totals, drawn twice side by side: once with the Yes column lit (the Bayes
  route, $\frac39$ then scaled) and once with the Sunny row lit (the row share $\frac35$), both
  arriving at 0.6: the same reading as week 3's loan table figure and its "Condition the
  table" demo (`week-03/03`), now on the weather table, built on with a link rather than
  presented as new. A bar of the two numerators, $\frac{3}{14}$ and $\frac{2}{14}$, stacking to
  $\frac{5}{14}$, to show that dividing by the common total changes their sizes but not their
  order. For heading 7, a grid of every combination of four weather features (3 outlooks, 3
  temperatures, 2 humidities, 2 wind values: 36 combinations) with the 14 days dropped into
  it, so that most cells stay empty. In the 14 days of week 5's slide 19, all 14 combinations
  are different, so 22 of the 36 cells are empty and each filled cell holds one day; the day
  week 5 asks about (Sunny, Hot, Normal, not windy) is not among them, so the row share has no
  row to read.
- Kept questions:
  - 01:17:53: why the long calculation, when $\frac39$ can be seen in the table?
  - 01:20:01: the Sunny row alone gives $\frac35$ and $\frac25$: can it be done that way?
  - 01:21:19: (the same exchange, continued) overcast and rainy can be ignored, and the other
    rows read the same way; the students' reasoning that Sunny is fixed and its total is
    always 5; the word-problem remark (01:22:42).
  - 01:27:30: how does one know which events are $E_1, E_2, E_3$ here?
  - 01:28:24: are Yes and No mutually exclusive too?
  - 01:28:43: what if there were more than one feature? (Not answered in class; heading 7
    answers it and points on to post 05.)
  - 01:29:06: how can weather and play be mutually exclusive, when play depends on the weather?
  - 01:30:11: why Bayes' theorem, if $P(Y \mid S)$ is just a conditional probability? (with the
    two students' replies at 01:32:13)
- Corrections to carry:
  - 01:09:45 ink on slide 15: the denominator begins "$W($" for "$P($".
  - 01:10:21: the expression just written was called the numerator; it is the denominator.
  - 01:19:00 "15 by 14" heard for $\frac{5}{14}$; 01:19:39 "32 by 5" for $\frac25$; 01:20:57 "3 by
    4" for $\frac35$; 01:25:01 "point 7.4" for 0.6 and 0.4.
  - 01:20:31 and 01:23:07: the lecturer first said the answer cannot be read from the table,
    then that there "must be some catch", and promised to say next class whether there is a
    case where the calculation is needed. There is no catch (heading 6), and heading 7 gives the
    cases. The promise was not taken up in week 5 (checked in its `transcript.md` up to
    00:20:25, and a search of the rest). Week 5 asks "is there any catch" at 00:35:40, but about
    the zero count, not this table question.
  - 01:24:14: a student's count "the sample space is 9, and for Sunny it will be 5": given Yes
    the sample space is the 9 Yes days, of which 3 are Sunny; 5 is the Sunny row total over
    both classes.
  - 01:27:49 and 01:28:28: the weathers were named as $E_1, E_2, E_3$ and "these are all
    mutually exclusive". In the formula used, $E_1 = $ Yes, $E_2 = $ No and $A = $ Sunny
    (heading 9). Sunny and Yes are not mutually exclusive.
  - 01:32:13: a student's claim that $P(Y \cap S)$ cannot be found without Bayes' theorem is not
    right: it is $\frac{3}{14}$, read from the table.
  - 01:32:32: the denominator was said as "$P(S \cap Y)$ times $P(Y)$ plus ..."; the ink has it
    right, $P(S \mid Y)\,P(Y) + P(S \mid N)\,P(N) = \frac{3}{14} + \frac{2}{14} = \frac{5}{14}$.
  - Slide 15's note "based on the given prior data" uses "prior" loosely; in post 03's sense the
    prior is $P(\text{Yes})$ and $P(\text{No})$ only.
  - The step $\frac{a}{b} > \frac{c}{b} \Rightarrow a > c$ needs $b > 0$; here
    $b = \frac{5}{14}$.
- Added beyond the lecture: heading 7 (when Bayes' theorem is needed, and the count of
  combinations: $3 \times 3 \times 2 \times 2 = 36$ against 14 days, using the four features of
  the classic play data that week 5 shows on its slide 19; that slide's row 13 is partly hidden
  and its values are a guess in week 5's slides file, but the counts by outlook match this
  week's table either way, and with the guess the 14 rows are all different); the derivation
  that the two routes agree; one clause linking the numerator comparison to week 5's maximum a
  posteriori rule (named here, defined in week 5's post 02).
  An analogy that fits: with the full table, the answer is a `GROUP BY` and a division; Bayes'
  theorem is what is left when only the per-class summaries were kept, not the rows.
- Smaller items to carry: slide 16's three steps and slide 17's step 4, as the procedure the
  slides recommend; the conclusion on slide 17 ("more likely to play when Sunny"); the
  lecturer's suggestion that the long way is there to show how the theorem is used (01:23:07).
- Links: post 03 (prior, posterior, marginal probability, $\propto$), post 02 (word problems
  where only conditionals are given), post 05 (more than one feature),
  `week-03/03-conditional-probability-on-a-table-of-counts` (the loan table, contingency table, its
  figure and demo), `week-03/07-the-law-of-total-probability` (conditional against dependent),
  `ml/week-01/05-supervised-learning` (feature, class, classifier, training data),
  `ism/week-01/02-the-mean` (frequency table).

## 05-conditional-independence.md: "[Draft] Conditional independence, and the product rule for features given the class"

- Transcript 01:33:25 to 01:54:52, and 01:55:30 to 01:56:40 (the reading set for next class,
  and the link to MFML). Slides 18, 19 (14 seconds, not discussed), 20, 21, 22, 23 (30
  seconds, not read out), 24.
- Headings:
  1. Where this is going (slide 18): the Naive Bayes classifier applies Bayes' theorem with the
     class as the hypothesis and all the features together as the evidence, and assumes that
     the features are conditionally independent given the class; one sentence on the reason
     (the cost falls a lot, 01:33:25), which heading 10 gives. One paragraph in all; the
     classifier, and why it is called "naive", are taught in week 5's post 01. Its use in text
     classification (slide 18).
  2. The definition (slide 20): $X$ is conditionally independent of $Y$ given $Z$ when
     $P(X = x_i \mid Y = y_j, Z = z_k) = P(X = x_i \mid Z = z_k)$ for every $i, j, k$; in short
     $P(X \mid Y, Z) = P(X \mid Z)$. A comma inside $P(\cdot)$ means "and", an intersection
     (01:35:38). "$X = x_i$" read as "$X$ takes the value $x_i$", with $X$ a random variable
     (one line; week 5 defines random variables).
  3. Two examples (slide 20): thunder given rain and lightning; flu given fever and a blood test.
     The question "why is rain removed?" (01:38:01) and the plain answer: conditional
     independence does not say thunder and rain are unrelated (they come together, because both
     come with storms); it says that once lightning is known, rain adds nothing about thunder.
     The confounder of `ml/week-01/02` is the same shape: a common cause, and given the cause the
     two effects no longer inform each other.
  4. Independence and conditional independence are different: neither implies the other. Rain
     and thunder are dependent, yet conditionally independent given lightning. Two fair coin
     tosses are independent, yet given "they landed the same way" the first fixes the second.
     The relation is symmetric: "$X$ conditionally independent of $Y$ given $Z$" is the same as
     "$Y$ conditionally independent of $X$ given $Z$" (one line, added).
  5. The letters move between slides 20 and 21 (01:38:41): slide 20's pattern $P(X \mid Y, Z) =
     P(X \mid Z)$ becomes slide 21's $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$ with $X = X_1$, the
     dropped variable $X_2$, and the class $Y$ in the place of $Z$. Drawn as a mapping.
  6. The multiplication rule given the class (slide 21):
     $P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$: week 3's rule
     $P(A \cap B) = P(A \mid B)\,P(B)$ with everything also conditioned on $Y$.
  7. The proof (slides 21 and 22, the second pass on the blank slide): the right-hand side,
     each factor by the definition with $A = X_1$, $B = X_2 \cap Y$; the two $P(X_2 \cap Y)$
     cancel, leaving $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$; the left-hand side by the
     definition with $A = X_1 \cap X_2$, $B = Y$ gives the same. Needs $P(X_2 \cap Y) > 0$.
  8. Then the assumption: $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$, so
     $P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$, the formula the lecturer says will be
     used often (01:49:29). The question at 01:51:38 confirms the step.
  9. $n$ features (01:49:29 to 01:50:33): $P(X_1, \dots, X_n \mid Y) = \prod_{j=1}^{n}
     P(X_j \mid Y)$, with $\prod$ explained as the product sign, the capital pi. How it follows:
     the multiplication rule for $n$ events of `week-03/02-the-multiplication-rule`, all
     conditioned on $Y$, then each feature's condition cut down to $Y$ alone by the assumption.
  10. Why assume it: fewer numbers to estimate (01:50:33, slide 23). Post 04's grid has one
      cell per combination for each class, and each cell is a number to estimate; with the
      assumption, one small table per feature is enough. Slide 23's case, $n = 3$ binary
      features and a binary class: 15 numbers without, 7 with; the count is derived in week 5
      (its post 01). "Parameter" here is the word of `ml/week-02/05` (a number learned from the
      data). If the owner wants the grid's own numbers (added): $2 \times (36 - 1) + 1 = 71$
      without, $2 \times (2 + 2 + 1 + 1) + 1 = 13$ with.
  11. A real example, and where it does not fit (slide 24, 01:51:48 to 01:54:52): price depends
      on the area, and the area comes from the length and the breadth, so once the area is
      known the length tells nothing more about the price. In the ink's letters (Length $X$,
      Price $Y$, Area $Z$) slide 20's pattern reads
      $P(\text{Length} \mid \text{Price}, \text{Area}) = P(\text{Length} \mid \text{Area})$, the
      same fact as $P(\text{Price} \mid \text{Length}, \text{Area}) = P(\text{Price} \mid \text{Area})$
      by the symmetry of heading 4. The price is a number here (the dependent variable of
      `ml/week-03/09`, as the lecturer calls it at 01:53:04), not a class. The
      student's objection (01:53:50) is right for Naive Bayes: Naive Bayes needs the features
      independent given the class, here length and area given the price, and they are not,
      since the area is computed from the length. A redundant feature (`ml/week-01/05`) is the
      extreme case, and Naive Bayes counts its evidence twice.
  12. Three kinds of independence in the course (the MFML link at 01:55:30): independent
      events (`ism/week-02/07`), conditional independence (here), linear independence
      (`mfml/week-02/04`). What the lecturer's link gets right: all three are about one thing
      adding nothing given others, and redundant columns break both linear independence and
      the Naive Bayes assumption. Where they differ: linear independence is about vectors and
      exact linear combinations; area is length times breadth, which is not linear.
- Visuals: a storm example as made-up counts in two small tables, all days and lightning days
  only, showing $P(\text{thunder} \mid \text{rain}) \ne P(\text{thunder})$ but
  $P(\text{thunder} \mid \text{rain}, \text{lightning}) = P(\text{thunder} \mid \text{lightning})$.
  Then the same tables as three small multiples side by side, at three settings of how often
  lightning storms bring rain: $P(\text{thunder} \mid \text{rain})$ changes from panel to
  panel, while $P(\text{thunder} \mid \text{rain}, \text{lightning})$ stays at
  $P(\text{thunder} \mid \text{lightning})$ in all three.
  A small two-by-two comparison: independent or not, against conditionally independent or not,
  with one example in each of the two cells the post uses. Step panels for the proof, one line
  each, the cancelled factor struck through. The letter mapping between slides 20 and 21. The
  real estate chain drawn as Length and Breadth pointing to Area pointing to Price, with the
  conditional independence that holds marked on one side and the one Naive Bayes would need
  marked as failing on the other. A table of the three kinds of independence.
- No demo. A storm slider ("how often lightning storms bring rain") was considered; the three
  small multiples above teach the same point as still figures, so they are recommended
  instead.
- Kept questions:
  - 01:38:01: why is fever removed in the second example, or rain in the first?
  - 01:44:56: please explain the last step again.
  - 01:45:12: please use a blank slide (the reason for the second pass on slide 22, which is the
    one the post follows).
  - 01:51:38: on the right, $X_2$ was removed because the features are independent given $Y$?
    (Yes.)
  - 01:51:48: a real example, please.
  - 01:53:50: length and area are dependent, so they are not independent features (right, for
    the Naive Bayes assumption).
- Corrections to carry:
  - Slide 18 says Naive Bayes solves "classification and regression problems"; it is a
    classifier. The post says classification.
  - 01:39:43: "the probability of $X_1$ comma $Y$" was said for $P(X_1 \mid Y)$.
  - 01:49:29: "the features $X_1, X_2$ are independent features" and "now $X_2$ and $Y$ are
    independent" were said. What is assumed is conditional independence of $X_1$ and $X_2$
    given $Y$. $X_2$ and $Y$ are not assumed independent: if they were, the feature would say
    nothing about the class.
  - 01:54:05: the answer to the objection keeps the example as conditional independence. It is,
    but of the slide 20 kind (given the area), not of the Naive Bayes kind (given the class);
    heading 11 says both.
  - The flu example of slide 20 holds only if the blood test is taken as settling the question;
    a real test is not perfect, and then fever still adds a little. One clause.
  - The ink at the bottom of slide 21 is partly behind the sharing bar; `slide-21-early.png`
    shows it. Nothing is lost.
- Added beyond the lecture: the "does not mean unrelated" reading and the confounder link; the
  two coins (independent but not conditionally independent); the $n$-feature derivation; the
  $n = 3$ numbers from slide 23, recomputed ($2(2^3 - 1) + 1 = 15$, $2 \cdot 3 + 1 = 7$); the
  symmetry of conditional independence; the redundant feature link; one clause that the
  reading "length and area given the price" fits Naive Bayes only with the price put into
  bands (cheap, middle, dear), since Naive Bayes needs a category as its class (slide 18's
  "regression" is corrected above). Why the method is called "naive" is left to week 5's post
  01, which defines the classifier.
- Size: this is the heaviest post (21 minutes, 12 headings, six visuals). If the draft runs
  well past 2,500 words, the topic divides at heading 5: "conditional independence"
  (headings 2 to 4, 11 and 12) and "the product rule given the class" (headings 1 and 5 to
  10); the real estate example would then move ahead of its place in time. Owner's call (see
  Questions for the owner); one post is fine if it fits.
- Smaller items to carry: the lecturer says the meaning of conditional independence will be
  studied in detail (01:33:25); slide 19's text is used in post 03, not here; slide 25 (the
  Naive Bayes classifier's four steps) is shown at 01:54:52 and left for week 5.
- Links: post 03 (hypothesis, evidence), post 04 (one feature, the question about more, and
  the grid), `week-03/01-conditional-probability`, `week-03/02-the-multiplication-rule`,
  `ism/week-02/08-independent-and-dependent-events`, `mfml/week-02/04-linear-independence`,
  `ml/week-01/05-supervised-learning` (redundant feature, Naive Bayes in its table),
  `ml/week-01/02-where-machine-learning-is-used` (confounder), `ml/week-02/05` (parameter),
  `ml/week-02/09-what-real-data-looks-like` (text as terms),
  `ml/week-03/02-data-pre-processing-the-whole-picture` (Gaussian Naive Bayes already named),
  `ml/week-03/09-linear-regression-the-setup` (dependent variable), and
  `ism/week-05/01-why-naive-bayes-assumes-conditional-independence`.

## Course notes (for the week page, not a post)

- 00:00:09 to 00:00:20: greetings.
- 00:01:42 (slide 01): the session plan: contact session 4 is Bayes' theorem with proof and an
  introduction to Naive Bayes, from the textbooks T1 and T2; the homework is problems on Bayes'
  theorem from the same books.
- 00:13:26 to 00:18:38: PowerPoint was closed and reopened; nothing was taught. 00:27:34 to
  00:28:38: the screen share dropped for about a minute.
- 01:54:52 to 01:55:30: the Naive Bayes classifier (slide 25) is left for the next class, where
  it will take 20 to 30 minutes before the next topic.
- 01:55:30: to read before the next class: the Naive Bayes slide, and how conditional
  independence lowers the cost of estimation. 01:55:30 to 01:56:40 is post 05's (the reading
  set and the link to MFML); the week page repeats the reading set in one line.
- 01:56:41: practice problems are at the end of the deck: about 73 slides, of which about 51 are
  taught.
- 01:57:23 to 01:59:28: doubts go to the lecturer by email; a one-to-one meeting with the
  lecturer or the section's learning facilitator can be fixed by email; short doubts can be
  asked in class; the syllabus has to be covered in 16 lectures.
- 01:59:22 to 02:00:26: the institute's support email is another channel, not used in
  practice; the e-learning portal has a discussion forum, which the lecturer will check is
  enabled; for now email is better.
- 02:00:39: assignments will be posted very soon; quiz and assignment dates are still to be
  fixed.
- 02:01:06: a student missed some steps of the derivation: ask the learning facilitator, email,
  or come early to the next class. (Post 01 gives every step.)
- 02:02:13: the lecture slides are shared on the e-learning portal.
- What comes later, one line each: the hypothesis view and its terms in detail (00:59:09);
  Naive Bayes next class (01:54:52); how conditional independence cuts the cost, next class if
  not understood (01:50:33); whether there is a case where the table cannot simply be read,
  promised for next class (01:23:07; post 04 answers it).

## Shared terms

Each term is defined in one post; the others give a one-line reminder and a link. Terms marked
(ml), (mfml) or (ism) are already in `terms.md`; terms marked with a week 3 post come from
week 3's map and are reminded here, not defined again. Week 5's terms are named here only
where its map says so.

| Term | Symbol | Defined in |
| --- | --- | --- |
| conditional probability, reduced sample space (week 3 post 01) | $P(B \mid A)$ | reminded in 01 |
| multiplication rule (week 3 post 02) | $P(A \cap B) = P(A \mid B)\,P(B)$ | reminded in 01, used again in 05 |
| law of total probability, exhaustive events, partition, distributive law (week 3 post 06), tree diagram (week 3 post 05) | | reminded in 01 |
| mutually exclusive events, union, intersection, Venn diagram (ism) | | reminded in 01 |
| complement (ism) | $B^c$ | reminded in 02 |
| Bayes' theorem: the probability of one of several mutually exclusive events given an observed event, from the reverse conditionals and the events' own probabilities | $P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{\sum_j P(A \mid E_j)\,P(E_j)}$ | 01 |
| false positive (ml), ham (ml) | | reminded in 02 |
| detection rate: the share of true cases a test or filter catches (recall in ml terms) | $P(A \mid B)$ | 02, one clause, linking recall (ml) |
| hypothesis (in Bayes' theorem): a statement that may be true; one sense of the ml term hypothesis | $H$, $h$ | 03 |
| evidence: what was observed; evidence probability, a normalising constant | $E$, $D$, $P(E)$ | 03 |
| prior probability, base rate | $P(H)$ | 03 |
| likelihood | $P(E \mid H)$ | 03 |
| posterior probability | $P(H \mid E)$ | 03 |
| marginal probability: the probability of one event over all cases of the others (a row or column total over the grand total) | $P(D)$, $P(\text{Sunny})$ | 03, used in 04 |
| joint probability: the chance of two or more events together | $P(A \cap B)$, $P(\text{Sunny}, \text{Yes})$ | 03, beside marginal (reminded from week 3 if its map adds a row) |
| proportional to | $\propto$ | 03 |
| feature vector (mfml) | $X$ | reminded in 03 |
| feature, class, class label, classifier, training data (ml) | | reminded in 04 |
| frequency table (ism week 1, "frequency distribution" in `terms.md`), contingency table (week 3 post 03) | | reminded in 04 |
| comparing numerators to choose a class | | 04 |
| maximum a posteriori (MAP) rule | | named only in 04; defined in week 5 post 02 |
| Naive Bayes classifier, and why "naive" | | named in 05 (one paragraph, without "naive"); defined in week 5 post 01 |
| conditional independence, conditionally independent given | $P(X \mid Y, Z) = P(X \mid Z)$ | 05 |
| random variable, "takes the value" | $X = x_i$ | named only in 05; defined in week 5 post 05 |
| product sign | $\prod$ | 05 |
| parameter (ml) | | reminded in 05 |
| independent events (ism), linearly independent (mfml), redundant feature (ml), confounder (ml), dependent variable (ml) | | reminded in 05 |

At handover, `terms.md` gets rows for Bayes' theorem, hypothesis in the Bayes sense, evidence,
prior (base rate), likelihood, posterior, marginal probability, joint probability,
proportional to, conditional independence and product sign; "Naive Bayes classifier", "MAP"
and "random variable" go in with week 5. The "hypothesis" row says it is the ml term's sense,
not a new one.

## Questions accounted for

33 in all. 25 are kept in posts (6 in 01, 4 in 02, 1 in 03, 8 in 04, 6 in 05). The 8 about
the course (01:56:41, 01:57:23, 01:58:18, 01:59:13, 01:59:22, 02:00:39, 02:01:06, 02:02:13)
are under Course notes. A query announced at 00:21:18 and never stated is in post 01's range,
and the question at 00:21:49 follows it.

## Questions for the owner

1. **Where week 4 ends and week 5 begins.** Week 5 (its `transcript.md`) spends its first
   18 minutes on week 4: 00:00:22 to 00:02:26 the statement of Bayes' theorem recalled with
   its conditions (a student asks at 00:01:13 whether the formula is enough); 00:02:26 to
   00:04:50 a flip through week 4's slides (the proof, examples 1, 2 and 5, the steps, the
   terminology, posteriors adding to 1); 00:04:50 to 00:08:00 conditional independence
   recalled (a student retells the thunder example) and the product formula; 00:08:00 to
   00:15:37 the parameter count of slide 23 taught in full, with a question at 00:11:35 and
   another at 00:19:11 (and its follow-up at 00:20:25); 00:15:37 a question on where past data
   enters the formula, answered by the examples that follow (week 5 post 02); 00:16:45 a
   question on Bayes' theorem beside today's AI agents (week 5 post 04). Week 5's slides 11 to
   27 then teach the Naive Bayes classifier with the "Dear Friend" and "Lunch Money" emails,
   the zero count and Laplace smoothing, text classification and the sports sentences.
   Recommendation, and what week 5's map has adopted: week 4 post 05 owns the definition of
   conditional independence, its examples, the two-feature proof and the $n$-feature product,
   and gives the cost reason in one paragraph with the $n = 3$ numbers (15 against 7) but no
   derivation, and names the Naive Bayes classifier in one paragraph. Week 5's post 01
   (`01-why-naive-bayes-assumes-conditional-independence`) opens with a reminder and links for
   00:00:22 to 00:08:00 (post 01 here for the statement, post 05 for the rest), then derives the
   count in full with its questions, then defines the Naive Bayes classifier and why it is
   called "naive". Week 5 also links back, without a second explanation, for: comparing only
   the numerators (post 04 heading 8; week 5 at 00:54:57), the frequency table steps 1 to 3
   (post 04; week 5 slide 14), and the maximum a posteriori rule (named in post 04, defined in
   week 5 post 02, with the question at 01:32:07 in week 5 post 04). The other choice is to
   derive the count in week 4 post 05 now and have week 5 link back.
2. **Five posts.** Is the split right? Post 03 covers only 7.5 minutes of lecture, but it
   introduces the words machine learning uses (prior, likelihood, posterior), the letter table
   and the prior slider demo, so the map keeps it on its own. It could instead close post 02,
   or open post 04. Example 4 ("offer") sits in post 03 because it is the slide that uses the
   new names; it could move to post 02 with the other word problems. Post 05 is the heaviest;
   if its draft runs well past 2,500 words it divides at its heading 5 (see its Size line).
3. **Letters.** Each slide uses its own letters, and two clash: slide 02's $E_i$ are the
   hypotheses while slide 12's $E$ is the evidence; slide 20's $Y$ is the variable dropped while
   slide 21's $Y$ is the class. Week 3 used $A_i$ and $B$ for what week 4 calls $E_i$ and $A$.
   Recommendation: keep each slide's letters, since exam questions will use them, and give the
   mapping table in post 03 and the slide 20 to 21 mapping in post 05. The other choice is one
   set of letters for all five posts.
4. **The real estate example (post 05).** It shows conditional independence given a feature
   (the area), not the Naive Bayes kind (features given the class), and the student's objection
   stands. Recommendation: keep it, as the lecture's own example, with both readings set out.
   The other choice is to give it one line and lead with the storm example.
5. **Spelling.** "Bayes' theorem" (the usual spelling) or "Bayes theorem", as the week 1 page
   and the slides' headings write it? Recommendation: "Bayes' theorem" in the posts.
6. **Demos.** One is proposed: the prior and likelihood sliders on 1,000 emails (post 03).
   For post 05 a storm slider was considered; three small multiples teach the same point as
   still figures, and are recommended instead.
7. **Slide pictures.** None is proposed for use as it is. Slide 02's strips and oval, the proof
   ink on slides 03 to 05 and 22, and the real estate ink on slide 24 are redrawn as figures and
   step panels.
