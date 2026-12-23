# File comparison: ISM week 4

Compared with the five week 4 posts, and with the week 5 posts, because lecture 5 finished this
deck. Every number was recomputed. "Taught" below means a post already teaches it.

## Files read

- `slides-annotated.pdf`, 71 pages: the full lecture 4 deck with the red ink. Pages 1 to 23 are
  Bayes' theorem (week 4 posts 01 to 04), pages 24 to 30 Naive Bayes and conditional independence
  (week 4 post 05, week 5 posts 01 and 02), pages 31 to 51 the worked classifiers (week 5 posts
  02 to 04), pages 52 to 55 uses, practical issues and a glossary, pages 56 to 71 practice problems.

## Missing

### 1. MAP and maximum likelihood hypotheses (page 20). `must`

Target: week 4 `03-prior-likelihood-and-posterior.md`. The MAP rule is in week 5 post 02, for classes
only. The maximum likelihood hypothesis is in no ISM post.

- Among the candidate hypotheses $H$, the most probable one given the data $D$ is the maximum a
  posteriori (MAP) hypothesis:
  $h_{MAP} = \arg\max_{h \in H} P(h \mid D) = \arg\max_{h \in H} \frac{P(D \mid h)P(h)}{P(D)} = \arg\max_{h \in H} P(D \mid h)P(h)$.
  $P(D)$ can be dropped because it is the same for every $h$.
- If every hypothesis has the same prior, $P(h_i) = P(h_j)$ for all $i, j$, the prior can be dropped
  too. What is left is the maximum likelihood (ML) hypothesis:
  $h_{ML} = \arg\max_{h \in H} P(D \mid h)$.
- So the two agree when the priors are equal, and can disagree when they are not.
- Example where they disagree (the deck's fire problem, pages 61 and 62). Short circuit: prior 0.8,
  chance of fire 0.30. LPG leak: prior 0.2, chance of fire 0.95. ML picks the LPG leak, since
  $0.95 > 0.30$. MAP picks the short circuit, since $0.8 \times 0.30 = 0.24 > 0.2 \times 0.95 = 0.19$.
  The posteriors are $\frac{24}{43} \approx 0.558$ and $\frac{19}{43} \approx 0.442$.

### 2. Naive Bayes on several categorical features: the species example (pages 40 to 42). `must`

Target: week 5 `02-the-naive-bayes-classifier.md`. Week 5 post 04 names it in one sentence. The same
shape was asked in the July 2024 makeup mid-sem (8 rows, 3 features, one zero count). The play tennis
answer in post 02 is right but does not show its table for each feature.

| Species | Colour | Legs | Height | Smelly |
| --- | --- | --- | --- | --- |
| S1 | White | 3 | Short | Yes |
| S1 | Green | 2 | Tall | No |
| S1 | Green | 3 | Short | Yes |
| S1 | White | 3 | Short | Yes |
| S2 | Green | 2 | Short | No |
| S2 | White | 2 | Tall | No |
| S2 | White | 2 | Tall | No |
| S2 | White | 2 | Short | Yes |

Question: classify a new animal that is green, has 2 legs, is tall and is not smelly.
Priors: $\frac48$ each.

| Value | Given S1 | Given S2 |
| --- | --- | --- |
| White, Green | 2/4, 2/4 | 3/4, 1/4 |
| 2 legs, 3 legs | 1/4, 3/4 | 4/4, 0/4 |
| Tall, Short | 1/4, 3/4 | 2/4, 2/4 |
| Smelly yes, no | 3/4, 1/4 | 1/4, 3/4 |

- S1: $\frac12 \cdot \frac24 \cdot \frac14 \cdot \frac14 \cdot \frac14 = \frac{1}{256} \approx 0.0039$.
- S2: $\frac12 \cdot \frac14 \cdot \frac44 \cdot \frac24 \cdot \frac34 = \frac{3}{64} \approx 0.0469$.
- S2 wins. Posteriors: $\frac{1}{13} \approx 0.077$ and $\frac{12}{13} \approx 0.923$.
- The 0/4 for 3 legs in S2 does not matter here. For an animal with 3 legs it would make S2's score 0,
  which leads into smoothing (week 5 post 03).

### 3. Tables for the play tennis example (pages 37 to 39). `small`

Target: week 5 `02-the-naive-bayes-classifier.md`, in the Answers. Yes has 9 days, No has 5.

| Value | Yes | No |
| --- | --- | --- |
| Rainy, Overcast, Sunny | 2/9, 4/9, 3/9 | 3/5, 0/5, 2/5 |
| Hot, Mild, Cool | 2/9, 4/9, 3/9 | 2/5, 2/5, 1/5 |
| High, Normal humidity | 3/9, 6/9 | 4/5, 1/5 |
| Windy, Calm | 3/9, 6/9 | 3/5, 2/5 |

### 4. Features of Bayesian learning (page 19). `small`

Target: week 4 `03-prior-likelihood-and-posterior.md`. Prior knowledge is combined with the data. It
takes the form of a prior for each hypothesis and, for each hypothesis, a distribution over the data.
A new case can be classified by combining the predictions of several hypotheses, weighted by their
posterior probabilities.

### 5. Generative model (page 26). `small`

Target: week 5 `02-the-naive-bayes-classifier.md`. Naive Bayes is a generative model: it learns
$P(X \mid Y)$ and $P(Y)$, and gets $P(Y \mid X)$ from them with Bayes' theorem.

### 6. When to use it, and practical issues (pages 52 to 54). `small`

Target: week 5 `02-the-naive-bayes-classifier.md`.

- Use it when the training set is moderate or large and the features are conditionally independent
  given the class. Face recognition is one more use the deck lists.
- Bayesian methods need many probabilities at the start. When they are not known, they are estimated
  from background knowledge, earlier data or an assumed form of distribution.
- Finding the Bayes optimal hypothesis can be costly: linear in the number of candidate hypotheses.

### 7. "Rule of elimination" (page 7). `small`

Target: week 3 `07-the-law-of-total-probability.md`. Another name for the law of total probability.

## Differs

| Page | Post says | File says | Right |
| --- | --- | --- | --- |
| 17 | Week 4 `index.md`: the slide does not give the answer to "offer", 24/31 | The answer is given: 0.24 / 0.31 = 0.774 | File. Only the index line is wrong; post 03's number is right |
| 24 | Naive Bayes is a classifier | It solves "classification and regression" | Post |
| 32, 33 | "Dear Friend": 0.892 and 0.108 | 0.891 and 0.109, rounded too early | Post |
| 34 | Week 5 post 03 and `index.md`: the slide's question has three Moneys | Four Moneys | The deck now has four, so the line about the mismatch is out of date |
| 35 | Before smoothing the classifier still decides, normal | It "will not be able to classify" | Post |
| 41 | Not in a post | S1: Tall 3/4, Short 1/4 | File is wrong: Tall 1/4, Short 3/4. Page 42 uses the right 1/4 |
| 45 | Unsmoothed table | Title says smoothing is applied, table is unsmoothed | Post |
| 61 | Not in a post | The LPG prior is left out of the question | It is 0.2, as page 62 uses |
| 69, 70 | Not in a post | Question gives 3/4, solution uses 1/3 | File contradicts itself, see Extra practice |

## Settled questions

- Day 13 of the play tennis table is overcast, hot, normal humidity, not windy, played (page 37). Week 4
  post 04's grid of 36 combinations and week 5 post 02's answer both used the right row.
- The two orders of the 14 outlooks are both the deck's own: pages 21 and 37 list the days differently.
- The question of the species example is on page 40.
- Both week pages say the lecturer shared no slides. The deck is now on file, so that line can go.
- The deck has 71 pages (week 4 `index.md` says about 73).

Still open, because the deck does not answer them:

- Whether the 24 training rows are 24 emails or 24 words. The deck uses "Email word" and "new email".
- "Thunder heard" in post 05's tables, and feature vector as a row or a column.
- Post lengths, which mark follows the class, and trying the demos by touch.

## Extra practice

All suit week 4 `02-bayes-theorem-worked-examples.md`.

- Pages 56, 57, board of directors: total probability, $0.48 + 0.12 = 0.60$.
- Pages 58 to 60, bolts: machines A, B, C make 25, 35, 40%, with 5, 4, 2% defective. $P(D) = 0.0345$; A
  $\frac{25}{69} \approx 0.362$, B $\frac{28}{69} \approx 0.406$, C $\frac{16}{69} \approx 0.232$; B or C
  $\frac{44}{69} \approx 0.638$, by adding posteriors.
- Pages 61, 62, fire: see Missing 1. It asks for the most probable cause, with a reason.
- Pages 63, 64, vice chancellor: priors 0.5, 0.3, 0.2 and rates 0.8, 0.6, 0.4. Total 0.66; first candidate
  $\frac{20}{33} \approx 0.606$.
- Pages 65, 66, four technicians: shares 20, 60, 15, 5% and error rates 1/20, 1/10, 1/10, 1/20. First one:
  $\frac{0.01}{0.0875} = \frac{4}{35} \approx 0.114$.
- Pages 67, 68, aircraft locator: the deck stops at 0.42. Completed: $P(\text{locator}) = 0.42 + 0.03 = 0.45$,
  so (a) $\frac{0.03}{0.45} = \frac{1}{15} \approx 0.067$; $P(\text{no locator}) = 0.28 + 0.27 = 0.55$, so (b)
  $\frac{0.28}{0.55} = \frac{28}{55} \approx 0.509$.
- Pages 69, 70, two firms: with the question's 3/4, $P(V) = \frac{7}{16}$ and
  $P(W \text{ did not bid} \mid V) = \frac37$. The printed $\frac{11}{18}$ and $\frac{9}{11}$ belong to 1/3. Fix
  the question before using it.
