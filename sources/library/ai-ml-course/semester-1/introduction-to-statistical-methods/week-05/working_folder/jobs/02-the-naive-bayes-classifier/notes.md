# Facts for "The Naive Bayes classifier, worked on a spam filter"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- training a spam filter by counting 24 labelled emails. scoring a new email with Dear and Friend. the class with the largest posterior wins. same method on a table with several features. plain text, no TeX

## Links (full addresses, use each once or more)
- spam filter learned from labelled mail, best-known use: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- training data, rows whose class is known: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- generative model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/
- frequency table, `GROUP BY` on one column: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- the sample space shrinks to the condition: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- prior, likelihood, posterior, evidence: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- one feature (weather), Bayes from counts, comparing numerators only, the mostly empty grid of 36 weather combinations: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- conditional independence, the product rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- definition of the classifier, yes-or-no features, count of the numbers to learn, empty cells of the full table: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- a count of 0 and its fix, a demo that scores any mix of the four words: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/
- longer texts, counting words: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/

## What other pages rely on, keep
- defined here: **maximum a posteriori (MAP) rule**, $\arg\max$, $\hat{Y}$
- a heading that reads exactly: Why the product can score this email (another post links to it)
- names "normal term" and "spam term" for the two numerators

## What problem this solves
- Naive Bayes classifier, reminder (link: definition): Bayes' theorem, class as hypothesis, features as evidence, features assumed conditionally independent given the class
- here: run from start to finish. counting that trains it, scoring one new email, rule that picks the class. then again on a table with four features
- where past data comes in: Bayes' theorem holds no data of its own. every probability in it is counted from past examples whose class is known, the training data (link)
- done before for one feature, the weather, each probability a count over a count (link). now many features
- training = counting, done once. classifying a new example = uses those counts, nothing else

## The classifier in four steps
- input: new example with features $X_1, \dots, X_n$. output: one of the classes $y_1, y_2, \dots$. $Y$ the class, $y_k$ one of its values. $X$ all features together. $P(y_k)$ short for $P(Y = y_k)$
- step 1, Bayes' theorem, class as hypothesis. posterior of $y_k$, its probability once the features are seen:

$$
P(y_k \mid X) = \frac{P(y_k)\,P(X \mid y_k)}{P(X)}
$$

- $P(y_k)$ prior. $P(X \mid y_k)$ likelihood. $P(X)$ evidence, by total probability the prior times likelihood added over every class $y$:

$$
P(X) = \sum_{y} P(y)\,P(X \mid y)
$$

- step 2, features assumed conditionally independent given the class (link), one factor per feature:

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid y_k) \\
&\quad = \prod_{j=1}^{n} P(X_j \mid y_k)
\end{aligned}
$$

- step 3, pick the class with the largest posterior: **maximum a posteriori (MAP) rule**, a decision rule. "a posteriori": after the evidence. denominator same for every class and positive, so left out of the comparison:

$$
\begin{aligned}
\hat{Y} = \arg\max_{y_k} \; &P(y_k) \\
&\times \prod_{j=1}^{n} P(X_j \mid y_k)
\end{aligned}
$$

- $\hat{Y}$, "Y hat", the predicted class
- $\arg\max_{y_k}$: the value of $y_k$ that makes the expression after it largest, not the largest value. a class such as spam, not a number such as 0.89
- Java terms: scores are a map from class to number, $\arg\max$ is the key of the largest entry, a loop keeping the best key so far
- step 4, new example gets the class $\hat{Y}$. two classes: one comparison, larger posterior wins
- generative model (link): it learns $P(X \mid Y)$ and $P(Y)$, then gets $P(Y \mid X)$ from them by Bayes' theorem

## The training data: 24 emails of one word each
- each email one word and a label, spam or normal (normal mail also called ham). "yes" in the Spam column = spam
- table printed in two halves side by side: one line holds two emails, not one email of two words. four narrow columns, these fit the screen, keep as given:

| Emails 1 to 12 | Spam | Emails 13 to 24 | Spam |
| --- | --- | --- | --- |
| Dear | yes | Friend | no |
| Friend | no | Friend | yes |
| Dear | no | Dear | no |
| Dear | no | Lunch | no |
| Dear | no | Friend | no |
| Friend | no | Dear | no |
| Lunch | no | Dear | no |
| Friend | no | Dear | no |
| Lunch | no | Dear | no |
| Dear | yes | Money | yes |
| Money | yes | Money | no |
| Money | yes | Money | yes |

- same word goes either way: Money spam 4 times, normal once. Dear normal 8 times, spam twice. Friend normal 5, spam once. only Lunch settles the class on its own here, never seen in spam. so: a probability for each class, then compare

## The question: an email with Dear and Friend
- new email holds "Dear" and "Friend". compare two posteriors, comma means "and":

$$
\begin{aligned}
&P(\text{Normal} \mid \text{Dear}, \text{Friend}) \\
&P(\text{Spam} \mid \text{Dear}, \text{Friend})
\end{aligned}
$$

- question to the reader, before the answer: what to conclude if the first is larger. answer: normal. if the second, spam
- letters: $D$ Dear, $F$ Friend, $N$ class normal, $S$ class spam. $S$ is not the sample space of week 2, nor "sunny" of week 4; $N$ is not week 4's "did not play"

## Bayes' theorem for the email. Figure `derive`
- formula written out before any number: it shows which probabilities to count
- `derive`: $P(N \mid D, F)$ in four panels, changed part underlined in panels 2 to 4. panel 1 Bayes' theorem. panel 2 top split by conditional independence. panel 3 bottom written by total probability. panel 4 both terms of the bottom split like the top
- spam posterior: same denominator, numerator $P(D \mid S)\,P(F \mid S)\,P(S)$
- six numbers needed: $P(D \mid N)$, $P(F \mid N)$, $P(N)$, $P(D \mid S)$, $P(F \mid S)$, $P(S)$
- question often asked: why a second term in the denominator. $P(D, F)$ = chance an email holds both words, whatever its class. every email is normal or spam, none is both, so two cases added (link: total probability). each case by the multiplication rule (link): $P(D, F \mid N)\,P(N)$ and $P(D, F \mid S)\,P(S)$
- each term is the numerator of one posterior, so denominator = sum of the two numerators. dividing by it makes the posteriors add to 1

## Counting the table. Figure `tally`
- procedure as for one feature (link): raw rows, frequency table, add rows and columns, put numbers in the formula. a problem usually gives only the raw list, so counting is part of the work
- `tally`: 24 emails sorted into a grid of word by class, a triangle per normal email, a square per spam email, totals of rows and columns boxed
- normal and spam: Dear 8, 2 (total 10). Friend 5, 1 (6). Lunch 3, 0 (3). Money 1, 4 (5). columns 17 and 7, all 24
- row total: how often a word occurs over both classes. column total: emails in each class
- SQL, one query, `GROUP BY` (link) now on two columns:

```sql
SELECT word, spam, COUNT(*)
FROM emails
GROUP BY word, spam;
```

- result: a map from a pair (word, class) to a count. a pair that never occurs gives no row, so Lunch in spam is missing from the result and must be read as 0. training = building the map. classifying = a few lookups and a product

## The six probabilities. Figure `shares`
- likelihood = cell over its column total. given normal, the sample space shrinks to the 17 normal emails (link). Dear is 8 of them: $P(D \mid N) = \frac{8}{17}$
- question to the reader, before the figure: work out $P(F \mid N)$ the same way
- `shares`: counts, then each count over its column total, class totals over 24. the six needed numbers boxed. Lunch and Money grey
- $P(F \mid N) = \frac{5}{17}$. $P(D \mid S) = \frac{2}{7}$. $P(F \mid S) = \frac{1}{7}$. priors: class totals over all 24, $P(N) = \frac{17}{24}$, $P(S) = \frac{7}{24}$
- one word per email, so "8 of the 17 normal emails contain Dear" and "8 of the 17 words in normal emails are Dear" are the same count. longer messages: the two differ, and this classifier counts words, each factor the share of the class's words that are this word (link: text)
- here a factor only for each word the email holds. Lunch and Money absent, no factor
- with yes-or-no features (link: definition post), each absent word adds a factor too, such as $P(\text{no Lunch} \mid N) = \frac{14}{17}$. same email then normal with posterior about 0.937
- table kept: one number per word and class, plus the two priors. none for each combination of words. same kind of saving as the count for yes-or-no features (link)

## The answer. Figure `answer`
- question to the reader first: guess the winner from the table
- numerators, normal term then spam term:

$$
\begin{aligned}
\tfrac{8}{17} \cdot \tfrac{5}{17} \cdot \tfrac{17}{24} &= \tfrac{40}{408} = \tfrac{5}{51} \\
&\approx 0.0980 \\[4pt]
\tfrac{2}{7} \cdot \tfrac{1}{7} \cdot \tfrac{7}{24} &= \tfrac{2}{168} = \tfrac{1}{84} \\
&\approx 0.0119
\end{aligned}
$$

- sum about 0.1099, the denominator. each posterior its term's share of the sum:

$$
\begin{aligned}
P(N \mid D, F) &= \frac{0.0980}{0.1099} \\
&\approx 0.892 \\[4pt]
P(S \mid D, F) &= \frac{0.0119}{0.1099} \\
&\approx 0.108
\end{aligned}
$$

- exact: $\frac{140}{157}$ and $\frac{17}{157}$. rounding first to 0.098, 0.012 and 0.11 gives 0.891 and 0.109, same class
- `answer`: two numerators, then each divided by their sum, one scale 0 to 1. normal 0.892, spam 0.108
- email is normal. the two terms alone, 0.0980 against 0.0119, already decide (link: comparing numerators). the denominator changes the size of the posteriors, not their order

## Why the product can score this email
- no training email holds both words, each holds one. counted directly: 0 of 17 normal, 0 of 7 spam. both numerators 0, no decision
- the assumption replaces the missing count by a product of two counts the data has, each over all the emails of the class. the reason for the assumption (link: definition post). same trouble as the mostly empty weather grid (link)
- weak point: a word of the email with count 0 in a class makes its factor 0, so the class's whole product 0, whatever the other words say. fix in the next post (link). its demo scores any mix of the four words: Dear 1, Friend 1, no smoothing gives the answer above

## Several features: which species? Figure `factors`. Work in full, a main part of the post
- in the emails every feature was a word. in most tables each column is a different feature with its own values. same four steps, one small count table per column
- 8 animals, two species S1 and S2, four features: colour, legs, height, smelly. two columns, features in one cell:

| Colour, legs, height, smelly | Species |
| --- | --- |
| white, 3, short, yes | S1 |
| green, 2, tall, no | S1 |
| green, 3, short, yes | S1 |
| white, 3, short, yes | S1 |
| green, 2, short, no | S2 |
| white, 2, tall, no | S2 |
| white, 2, tall, no | S2 |
| white, 2, short, yes | S2 |

- question: new animal, green, 2 legs, tall, not smelly. which species
- write the assumption down first: given the species, the four features are conditionally independent. it is assumed, not checked
- then the score to compute for each species $s$:

$$
\begin{aligned}
&P(s) \cdot P(\text{green} \mid s) \\
&\quad \cdot P(\text{2 legs} \mid s) \cdot P(\text{tall} \mid s) \\
&\quad \cdot P(\text{not smelly} \mid s)
\end{aligned}
$$

- priors: 4 of 8 each, $\frac{4}{8} = \frac12$. equal, so here the likelihoods alone decide
- counting: take the 4 rows of one species, go down one column at a time. bottom of each fraction is the rows of that species, 4, never all 8
- shares:

| Value | Given S1 | Given S2 |
| --- | --- | --- |
| white | 2/4 | 3/4 |
| green | 2/4 | 1/4 |
| 2 legs | 1/4 | 4/4 |
| 3 legs | 3/4 | 0/4 |
| tall | 1/4 | 2/4 |
| short | 3/4 | 2/4 |
| smelly | 3/4 | 1/4 |
| not smelly | 1/4 | 3/4 |

- check on the counting: within one species, the shares of one feature add to 1. white and green in S2, $\frac34 + \frac14$
- question to the reader before the figure: which features point to S1, which to S2
- `factors`: for each number in the scores, a pair of bars, S1 above S2, one scale 0 to 1. prior equal. only green favours S1. 2 legs, tall, not smelly favour S2. products at the foot, 1/256 and 12/256
- scores:

$$
\begin{aligned}
\text{S1: } &\tfrac12 \cdot \tfrac24 \cdot \tfrac14 \cdot \tfrac14 \cdot \tfrac14 = \tfrac{1}{256} \\
&\approx 0.0039 \\[4pt]
\text{S2: } &\tfrac12 \cdot \tfrac14 \cdot \tfrac44 \cdot \tfrac24 \cdot \tfrac34 = \tfrac{3}{64} \\
&\approx 0.0469
\end{aligned}
$$

- $\frac{3}{64} = \frac{12}{256}$, 12 times the S1 score. S2 wins. posteriors: divide by the sum $\frac{13}{256}$: S1 $\frac{1}{13} \approx 0.077$, S2 $\frac{12}{13} \approx 0.923$
- worth noticing: one training row, the second, is exactly this animal, and it is an S1. counting whole combinations would give $\frac14$ for S1 and $\frac04$ for S2, so S1. Naive Bayes says S2, because it never looks at combinations: that row is unlike the other three S1 rows in legs, height and smell. two methods, two answers. one row is thin evidence, and the assumption may be wrong, so 8 rows cannot say which answer is right

## When one of the counts is 0
- no S2 animal has 3 legs: $\frac04$. harmless above, the new animal has 2 legs, so that share is never used
- change one thing: green, 3 legs, tall, not smelly. S2: $\frac12 \cdot \frac14 \cdot \frac04 \cdot \frac24 \cdot \frac34 = 0$. S1: $\frac12 \cdot \frac24 \cdot \frac34 \cdot \frac14 \cdot \frac14 = \frac{3}{256} \approx 0.0117$. S1 wins with posterior exactly 1, certainty from only 4 S2 rows
- a class is still chosen: one zero does not stop the decision. no decision only when every class scores 0
- deeper (closed `details` block, summary "Deeper: the same animal with smoothing"): Laplace smoothing, next post (link), adds 1 to each count. bottom of each fraction grows by the number of values that feature can take, here 2 for every feature, so $4 + 2 = 6$. priors left as they are. S1: $\frac12 \cdot \frac36 \cdot \frac46 \cdot \frac26 \cdot \frac26 = \frac{1}{54} \approx 0.0185$. S2: $\frac12 \cdot \frac26 \cdot \frac16 \cdot \frac36 \cdot \frac46 = \frac{1}{108} \approx 0.0093$. S1 still wins, posterior $\frac23$ in place of 1

## When to use it
- suits a training set of moderate or large size, so that each share rests on enough rows, and features at least roughly conditionally independent given the class
- used for spam filters, sorting text, face recognition
- Bayesian methods need probabilities at the start. when not known: estimated from background knowledge, earlier data, or an assumed form of distribution
- cost: finding the most probable hypothesis by scoring each one grows in proportion to the number of candidates. in a classifier the candidates are the classes, usually few, so cheap

## Practice: will he play tennis? (the question here, the answer in the closed answers)
- fuller weather record (link: table of counts): 14 days, four features, played or not. the well-known play-tennis data set, with sunny and rainy swapped

| Day | Outlook, temperature, humidity, wind | Played |
| --- | --- | --- |
| 1 | rainy, hot, high, calm | no |
| 2 | rainy, hot, high, windy | no |
| 3 | overcast, hot, high, calm | yes |
| 4 | sunny, mild, high, calm | yes |
| 5 | sunny, cool, normal, calm | yes |
| 6 | sunny, cool, normal, windy | no |
| 7 | overcast, cool, normal, windy | yes |
| 8 | rainy, mild, high, calm | no |
| 9 | rainy, cool, normal, calm | yes |
| 10 | sunny, mild, normal, calm | yes |
| 11 | rainy, mild, normal, windy | yes |
| 12 | overcast, mild, high, windy | yes |
| 13 | overcast, hot, normal, calm | yes |
| 14 | sunny, mild, high, windy | no |

- today: sunny, hot, normal humidity, calm. does he play
- none of the 14 days had this weather: sunny days 4, 5, 6, 10, 14, none hot. an empty cell of the grid of 36 combinations (link), as Dear with Friend was (link: definition post). the product still scores it

## Symbols
- $Y$, $y_k$: "Y", "y k". the class, one of its values
- $X_j$: "X j". feature number $j$. $X$ all of them together. $n$ how many
- $P(y_k)$: "P of y k". prior of the class
- $P(X_j \mid y_k)$: "P of X j given y k". one factor, the share of the class with this value
- $\prod_{j=1}^{n}$: "product over j from 1 to n"
- $\arg\max_{y_k}$: "arg max over y k". the class that makes the expression largest
- $\hat{Y}$: "Y hat". the predicted class
- $D, F, N, S$: Dear, Friend, class normal, class spam

## What to remember
- each probability a count over a count from the training data. training is counting, classifying is lookups and a product
- four steps: Bayes' theorem, one factor per feature by conditional independence, MAP rule, new example gets $\hat{Y}$
- $\arg\max$ gives the class, not the score
- likelihood: cell over its column total (rows of the class). prior: class total over the grand total
- denominator: sum of the class numerators. makes posteriors add to 1, does not change the winner
- Dear Friend: 0.892 normal, 0.108 spam, normal
- several features: one small count table per feature, one factor from each, times the prior
- the product scores combinations no training row holds, the reason for the assumption. one zero count makes a class's score 0

## Test yourself (questions with answers)
1. today's weather in the practice: numerator for played and for did not play, decision, posterior of the winner. Answer: played 9 days, not 5. shares in a table (three columns):

| Value | Played | Did not |
| --- | --- | --- |
| rainy | 2/9 | 3/5 |
| overcast | 4/9 | 0/5 |
| sunny | 3/9 | 2/5 |
| hot | 2/9 | 2/5 |
| mild | 4/9 | 2/5 |
| cool | 3/9 | 1/5 |
| high | 3/9 | 4/5 |
| normal | 6/9 | 1/5 |
| windy | 3/9 | 3/5 |
| calm | 6/9 | 2/5 |

   played: $\frac{9}{14} \cdot \frac{3}{9} \cdot \frac{2}{9} \cdot \frac{6}{9} \cdot \frac{6}{9} = \frac{4}{189} \approx 0.0212$. did not: $\frac{5}{14} \cdot \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{1}{5} \cdot \frac{2}{5} = \frac{4}{875} \approx 0.0046$ (both too long for one line inside a sentence, split them). he plays, posterior $\frac{125}{152} \approx 0.822$
2. new email with Dear and Money. class and posterior. Answer: normal $\frac{8}{17} \cdot \frac{1}{17} \cdot \frac{17}{24} = \frac{1}{51} \approx 0.0196$. spam $\frac{2}{7} \cdot \frac{4}{7} \cdot \frac{7}{24} = \frac{1}{21} \approx 0.0476$. spam, posterior $\frac{51}{72} = \frac{17}{24} \approx 0.708$. same fraction as $P(N)$, a coincidence
3. new animal: white, 2 legs, short, smelly. which species, what posterior. Answer: S1 $\frac12 \cdot \frac24 \cdot \frac14 \cdot \frac34 \cdot \frac34 = \frac{9}{256} \approx 0.0352$. S2 $\frac12 \cdot \frac34 \cdot \frac44 \cdot \frac24 \cdot \frac14 = \frac{3}{64} = \frac{12}{256} \approx 0.0469$. S2, posterior $\frac{12}{21} = \frac47 \approx 0.571$, a close call
4. find the error: "By the MAP rule, the email with Dear and Friend is classified as 0.892." Answer: the rule returns a class. classified as normal, 0.892 is the posterior of that class
5. email with only the word Lunch. both numerators, what is odd. Answer: normal $\frac{3}{17} \cdot \frac{17}{24} = \frac{3}{24} = 0.125$. spam $\frac07 \cdot \frac{7}{24} = 0$. normal with posterior exactly 1, because Lunch never occurs in training spam. one zero count decides alone (link: zero count)
6. from week 4: read $P(N \mid D)$ off the Dear row, then check with Bayes' theorem. Answer: 8 of 10, 0.8. numerator $\frac{8}{17} \cdot \frac{17}{24} = \frac{8}{24}$, $P(D) = \frac{10}{24}$, ratio $\frac{8}{10}$
7. draw the four by two frequency table with totals from memory, box the two numbers whose ratio is $P(F \mid S)$. Answer: Dear 8, 2 (10). Friend 5, 1 (6). Lunch 3, 0 (3). Money 1, 4 (5). columns 17, 7, all 24. box the Friend and spam cell, 1, and the spam total, 7
