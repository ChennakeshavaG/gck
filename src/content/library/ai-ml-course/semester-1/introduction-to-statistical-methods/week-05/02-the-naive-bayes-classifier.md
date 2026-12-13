---
title: "[Draft] The Naive Bayes classifier, worked on a spam filter"
date: 2026-11-28
description: "How a spam filter is trained by counting 24 labelled emails, how it scores a new email that holds Dear and Friend, and why it names the class with the largest posterior."
---

A spam filter learned from mail that people have labelled is the best-known use of the Naive Bayes classifier ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) defined the classifier: Bayes' theorem with the class as the hypothesis and the features as the evidence, with the features taken to be conditionally independent given the class. Here it is run from start to finish on 24 labelled emails: the counting that trains it, the scoring of one new email, and the rule that picks the class.

## Where the past data comes in

Bayes' theorem holds no data of its own. The data comes in through the probabilities in the formula: each one is counted from a table of past examples whose class is known, the training data of [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) did this for one feature, the weather, by reading each probability as a count over a count. A Naive Bayes classifier does the same for many features. Training it is that counting, done once; classifying a new example uses the counts and nothing else.

## The classifier in four steps

The classifier takes a new example with features $X_1, \dots, X_n$ and gives it one of the classes $y_1, y_2, \dots$. The class is written $Y$, and one of its values $y_k$. It works in four steps.

The first step is Bayes' theorem with the class as the hypothesis. Write $X$ for all the features together and $P(y_k)$ for $P(Y = y_k)$. The posterior of class $y_k$, its probability once the features are seen, is

$$
P(y_k \mid X) = \frac{P(y_k)\,P(X \mid y_k)}{P(X)}
$$

$P(y_k)$ is the prior of the class and $P(X \mid y_k)$ the likelihood of the features in that class, in the names of [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/). The denominator $P(X)$ is the evidence: by total probability it is the same product of prior and likelihood, added over every class $y$:

$$
P(X) = \sum_{y} P(y)\,P(X \mid y)
$$

The second step assumes the features conditionally independent given the class, so the likelihood becomes one factor per feature ([Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/)):

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid y_k) \\
&\quad = \prod_{j=1}^{n} P(X_j \mid y_k)
\end{aligned}
$$

The third step picks the class with the largest posterior. This is the **maximum a posteriori (MAP) rule**, a decision rule: "a posteriori" means after the evidence, so the rule picks the class that is most probable after the features are seen. The denominator is the same for every class, so it can be left out of the comparison:

$$
\begin{aligned}
\hat{Y} = \arg\max_{y_k} \; &P(y_k) \\
&\times \prod_{j=1}^{n} P(X_j \mid y_k)
\end{aligned}
$$

$\hat{Y}$, read "Y hat", is the predicted class. $\arg\max_{y_k}$ is the value of $y_k$ that makes the expression after it largest, not that largest value itself: the answer is a class such as spam, not a number such as 0.89. In Java terms the scores form a map from class to number, and $\arg\max$ is the key of its largest entry, found by a loop that keeps the best key seen so far.

The fourth step gives the new example the class $\hat{Y}$. With two classes the rule is a single comparison: whichever posterior is larger wins.

## The training data: 24 emails of one word each

Each training email here is one word with a label: spam, or normal mail (also called ham). In the table, "yes" in the Spam column marks a spam email and "no" a normal one. The list of 24 is printed in two halves side by side, so a line of the table holds two emails.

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

The same word can go either way. Money is spam four times and normal once, and Dear is normal eight times and spam twice. Apart from Lunch, never seen in spam, no word settles the class on its own, so the classifier gives each class a probability and compares them.

## The question: an email with Dear and Friend

A new email holds the words "Dear" and "Friend". The classifier compares two posteriors:

$$
\begin{aligned}
&P(\text{Normal} \mid \text{Dear}, \text{Friend}) \\
&P(\text{Spam} \mid \text{Dear}, \text{Friend})
\end{aligned}
$$

The comma means "and": both words are in the email. Before reading on, decide what to conclude if the first is the larger. The email is then normal, and if the second is larger it is spam: the MAP rule with two classes. To keep the working short, write $D$ for Dear, $F$ for Friend, $N$ for Normal and $S$ for Spam. Here $S$ is the class spam and $N$ the class normal, not week 2's sample space or week 4's sunny and did not play.

## Bayes' theorem for the email

The formula is written out before any number is filled in, because it shows which probabilities have to be counted. Each panel after the first makes one change, underlined.

```figure
derive
P(N | D, F) in four steps, the changed part underlined in panels 2 to 4. Panel 2 splits the top by conditional independence, panel 3 writes the bottom by total probability, and panel 4 splits both terms of the bottom the same way as the top.
```

The posterior for spam has the same denominator. Only its numerator changes, to $P(D \mid S)\,P(F \mid S)\,P(S)$. So the whole calculation needs six numbers: $P(D \mid N)$, $P(F \mid N)$, $P(N)$, $P(D \mid S)$, $P(F \mid S)$ and $P(S)$.

## Where the second term below comes from

The denominator $P(D, F)$ is the chance that an email holds both words, whatever its class. Every email is normal or spam, and none is both, so by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/) $P(D, F)$ is the sum of two cases: the email is normal and holds both words, or it is spam and holds both words. Each case comes from [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), $P(D, F \mid N)\,P(N)$ and $P(D, F \mid S)\,P(S)$, and that is where the second term comes from. Each term is the numerator of one posterior, so the denominator is the sum of the two numerators. Dividing by it is what makes the two posteriors add to 1.

## Counting the table

The probabilities come from the counts. The procedure of [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) applies: look at the raw rows, turn them into a frequency table, add the rows and the columns, then put the numbers into the formula. A problem of this kind usually gives only the raw list of emails, so the counting is part of the work.

```figure
tally
The 24 emails sorted into a grid of word by class, one triangle per normal email and one square per spam email, with the totals of each row and each column boxed.
```

A row total says how often a word occurs over both classes: Dear 10 times in all. The column totals say how many emails are in each class: 17 normal and 7 spam, 24 in all.

In SQL the frequency table is one query, the `GROUP BY` of [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) grouped by two columns:

```sql
SELECT word, spam, COUNT(*)
FROM emails
GROUP BY word, spam;
```

The result is a map from a pair (word, class) to a count. Training the classifier is building that map, and classifying an email is a few lookups and a product.

## The six probabilities

Each likelihood is a cell over its column total. Given that an email is normal, [the sample space shrinks](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/) to the 17 normal emails, and Dear is 8 of them, so $P(D \mid N) = \frac{8}{17}$. Before looking at the figure, work out $P(F \mid N)$ in the same way.

```figure
shares
The counts, then the shares: each word count over its column total, and the class totals over 24. The six boxed numbers are the ones the email needs.
```

$P(F \mid N) = \frac{5}{17}$: Friend is 5 of the 17 normal emails. In the spam column, $P(D \mid S) = \frac{2}{7}$ and $P(F \mid S) = \frac{1}{7}$. The priors are the class totals over all 24 emails, $P(N) = \frac{17}{24}$ and $P(S) = \frac{7}{24}$.

Each email here holds one word, so "8 of the 17 normal emails contain Dear" and "8 of the 17 words in normal emails are Dear" are the same count. With longer messages the two differ, and the classifier counts words: each factor is the share of the class's words that are this word. [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/) meets that case. Here the classifier gives a factor only to each word the email holds, so Lunch and Money get none. With the [yes-or-no features](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/#counting-the-numbers-to-learn) of the parameter count, each absent word would add a factor too, such as $P(\text{no Lunch} \mid N) = \frac{14}{17}$, and the email would come out normal with posterior 0.937.

The table the classifier keeps has one number per word and class, plus the two priors. The parameter count of [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/) was for yes or no features; this is the same kind of saving, a number for each word in each class and none for each combination of words.

## The answer

Before reading the numbers, guess from the table which class wins. Then put the six probabilities into the two numerators:

$$
\begin{aligned}
\tfrac{8}{17} \cdot \tfrac{5}{17} \cdot \tfrac{17}{24} &= \tfrac{40}{408} = \tfrac{5}{51} \\
&\approx 0.0980 \\[4pt]
\tfrac{2}{7} \cdot \tfrac{1}{7} \cdot \tfrac{7}{24} &= \tfrac{2}{168} = \tfrac{1}{84} \\
&\approx 0.0119
\end{aligned}
$$

The first is the normal term and the second the spam term. Their sum, $0.0980 + 0.0119 = 0.1099$, is the denominator, and each posterior is its term's share of it:

$$
\begin{aligned}
P(N \mid D, F) &= \frac{0.0980}{0.1099} \\
&\approx 0.892 \\[4pt]
P(S \mid D, F) &= \frac{0.0119}{0.1099} \\
&\approx 0.108
\end{aligned}
$$

Exactly, they are $\frac{140}{157}$ and $\frac{17}{157}$. Rounding the numerators to 0.098 and 0.012 and their sum to 0.11 before dividing gives 0.891 and 0.109; the class is the same.

```figure
answer
The two numerators, then each divided by their sum, on one scale from 0 to 1: normal 0.892, spam 0.108.
```

The email with Dear and Friend is normal, with posterior 0.892. The two terms alone, 0.0980 against 0.0119, already decide it, as in [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/): the shared denominator changes the size of the posteriors and not their order.

## Why the product can score this email

None of the 24 training emails holds both Dear and Friend, since each holds one word. Counted directly, the share of normal emails with both words is 0 of 17, and of spam emails 0 of 7. Both numerators would be 0 and the formula would decide nothing. The assumption of conditional independence replaces that missing count with a product of two counts that the data does have, each taken over all the emails of the class. It is the reason for the assumption given in [Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/), and the same problem as the mostly empty grid of combinations in [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

The product has a weak point. If a word of the email has a count of 0 in one class, its factor is 0 and the whole product for that class is 0, whatever the other words say. [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) works an email where this happens, and its demo scores any mix of the four words: with Dear and Friend set to 1 and no smoothing, it gives the answer above.

## Practice: will he play tennis?

The same steps classify a day of the fuller weather record that [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) mentioned: 14 days, each with four features and whether the player played. The record follows the well-known play-tennis data set with sunny and rainy swapped, and day 13 is taken from that data set.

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

Today is sunny, hot, with normal humidity and no wind. The question is whether he plays. None of the 14 days had this weather: the sunny days, 4, 5, 6, 10 and 14, were none of them hot. Today falls in an empty cell of [the grid of combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/), as "Dear Friend" did ([the larger gain](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/#filling-the-table-the-larger-gain)), and the product can still score it. The working is the first question below.

## What to remember

- Each probability in this classifier is a count over a count from the training data. Training is counting; classifying is lookups and a product.
- The four steps: Bayes' theorem with the class as hypothesis; the likelihood split into one factor per feature by conditional independence; the MAP rule, which picks the class with the largest prior times product; the new example gets that class, $\hat{Y}$.
- $\arg\max$ returns the class that scores highest, not the score.
- A likelihood such as $P(D \mid N)$ is a cell over its column total; a prior such as $P(N)$ is a column total over the grand total.
- The denominator, by total probability, is the sum of the class numerators. It makes the posteriors add to 1 and does not change which class wins.
- For "Dear Friend": $P(N \mid D, F) \approx 0.892$ and $P(S \mid D, F) \approx 0.108$, so the email is normal.
- The product scores combinations of words that no training email holds, which is why the assumption is made.

## Test yourself

1. Classify today's weather in the practice section: find the numerator for "played" and for "did not play", decide, and give the posterior of the winner.
2. Score a new email that holds Dear and Money. Which class wins, and what is its posterior?
3. Find the error: "By the MAP rule, the email with Dear and Friend is classified as 0.892."
4. An email holds only the word Lunch. Work out both numerators. What is odd about the answer?
5. From week 4: read $P(N \mid D)$, the chance that an email with Dear is normal, straight off the Dear row of the table. Then check it with Bayes' theorem.
6. Draw the four by two frequency table with its row and column totals from memory, and box the two numbers whose ratio is $P(F \mid S)$.

> **Answers.**
>
> 1. He played on 9 days and not on 5. Of the 9, 3 were sunny, 2 hot, 6 with normal humidity and 6 calm; of the 5, the same counts are 2, 2, 1 and 2. Played: $\frac{9}{14} \cdot \frac{3}{9} \cdot \frac{2}{9} \cdot \frac{6}{9} \cdot \frac{6}{9}$, which is $\frac{4}{189} \approx 0.0212$. Did not play: $\frac{5}{14} \cdot \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{1}{5} \cdot \frac{2}{5}$, which is $\frac{4}{875} \approx 0.0046$. He plays, with posterior $0.0212 / 0.0258 \approx 0.82$.
> 2. Normal: $\frac{8}{17} \cdot \frac{1}{17} \cdot \frac{17}{24}$, which is $\frac{1}{51} \approx 0.0196$. Spam: $\frac{2}{7} \cdot \frac{4}{7} \cdot \frac{7}{24}$, which is $\frac{1}{21} \approx 0.0476$. Spam wins, with posterior $\frac{51}{72} = \frac{17}{24} \approx 0.708$ (the same fraction as $P(N)$, by coincidence).
> 3. The MAP rule returns a class, not a probability. The email is classified as normal; 0.892 is the posterior of that class.
> 4. Normal: $\frac{3}{17} \cdot \frac{17}{24} = \frac{3}{24}$, or 0.125. Spam: $\frac{0}{7} \cdot \frac{7}{24} = 0$. The email is normal with posterior exactly 1, because Lunch never occurs in a spam email of the training data. One zero count decides the class on its own, which is the problem of [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/).
> 5. The Dear row holds 10 emails, 8 of them normal, so $P(N \mid D) = \frac{8}{10} = 0.8$. By Bayes' theorem the numerator is $\frac{8}{17} \cdot \frac{17}{24} = \frac{8}{24}$ and $P(D) = \frac{10}{24}$, so the answer is again $\frac{8}{10}$.
> 6. Rows Dear 8 and 2 (total 10), Friend 5 and 1 (6), Lunch 3 and 0 (3), Money 1 and 4 (5); columns 17 and 7; 24 in all. $P(F \mid S)$ is the Friend and spam cell, 1, over the spam column total, 7.

## Figures

```html figure=tally
<svg viewBox="0 0 300 160" role="img" aria-label="The 24 emails counted in one grid of word by class. Each cell holds one mark per email, triangles for normal and squares for spam, and its count: Dear 8 normal and 2 spam, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4. The row totals are Dear 10, Friend 6, Lunch 3, Money 5; the column totals are 17 normal and 7 spam, 24 emails in all. The totals are boxed.">
  <style>.tally-tile { fill: var(--surface); stroke: var(--line); } .tally-mark { fill: var(--muted); } .tally-box { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="115" y="16" text-anchor="middle">normal</text>
  <text class="fig-note" x="212" y="16" text-anchor="middle">spam</text>
  <text class="fig-note" x="270" y="16" text-anchor="middle">total</text>
  <text class="fig-note" x="8" y="38">Dear</text>
  <rect class="tally-tile" x="56" y="24" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="38" text-anchor="end">8</text>
  <rect class="tally-tile" x="178" y="24" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="38" text-anchor="end">2</text>
  <text class="fig-text" x="270" y="38" text-anchor="middle">10</text>
  <text class="fig-note" x="8" y="62">Friend</text>
  <rect class="tally-tile" x="56" y="48" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="62" text-anchor="end">5</text>
  <rect class="tally-tile" x="178" y="48" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="62" text-anchor="end">1</text>
  <text class="fig-text" x="270" y="62" text-anchor="middle">6</text>
  <text class="fig-note" x="8" y="86">Lunch</text>
  <rect class="tally-tile" x="56" y="72" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="86" text-anchor="end">3</text>
  <rect class="tally-tile" x="178" y="72" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="86" text-anchor="end">0</text>
  <text class="fig-text" x="270" y="86" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="110">Money</text>
  <rect class="tally-tile" x="56" y="96" width="118" height="20" rx="3"/>
  <text class="fig-text" x="168" y="110" text-anchor="end">1</text>
  <rect class="tally-tile" x="178" y="96" width="68" height="20" rx="3"/>
  <text class="fig-text" x="240" y="110" text-anchor="end">4</text>
  <text class="fig-text" x="270" y="110" text-anchor="middle">5</text>
  <g data-count="24"><path class="tally-mark" d="M65 30 L69.5 38 L60.5 38 Z" data-item/><path class="tally-mark" d="M76 30 L80.5 38 L71.5 38 Z" data-item/><path class="tally-mark" d="M87 30 L91.5 38 L82.5 38 Z" data-item/><path class="tally-mark" d="M98 30 L102.5 38 L93.5 38 Z" data-item/><path class="tally-mark" d="M109 30 L113.5 38 L104.5 38 Z" data-item/><path class="tally-mark" d="M120 30 L124.5 38 L115.5 38 Z" data-item/><path class="tally-mark" d="M131 30 L135.5 38 L126.5 38 Z" data-item/><path class="tally-mark" d="M142 30 L146.5 38 L137.5 38 Z" data-item/><rect class="tally-mark" x="183.5" y="30.5" width="7" height="7" data-item/><rect class="tally-mark" x="194.5" y="30.5" width="7" height="7" data-item/><path class="tally-mark" d="M65 54 L69.5 62 L60.5 62 Z" data-item/><path class="tally-mark" d="M76 54 L80.5 62 L71.5 62 Z" data-item/><path class="tally-mark" d="M87 54 L91.5 62 L82.5 62 Z" data-item/><path class="tally-mark" d="M98 54 L102.5 62 L93.5 62 Z" data-item/><path class="tally-mark" d="M109 54 L113.5 62 L104.5 62 Z" data-item/><rect class="tally-mark" x="183.5" y="54.5" width="7" height="7" data-item/><path class="tally-mark" d="M65 78 L69.5 86 L60.5 86 Z" data-item/><path class="tally-mark" d="M76 78 L80.5 86 L71.5 86 Z" data-item/><path class="tally-mark" d="M87 78 L91.5 86 L82.5 86 Z" data-item/><path class="tally-mark" d="M65 102 L69.5 110 L60.5 110 Z" data-item/><rect class="tally-mark" x="183.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="194.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="205.5" y="102.5" width="7" height="7" data-item/><rect class="tally-mark" x="216.5" y="102.5" width="7" height="7" data-item/></g>
  <rect class="tally-box" x="250" y="20" width="40" height="100" rx="3"/>
  <rect class="tally-box" x="4" y="132" width="292" height="20" rx="3"/>
  <text class="fig-text" x="10" y="146">total</text><text class="fig-text" x="115" y="146" text-anchor="middle">17</text><text class="fig-text" x="212" y="146" text-anchor="middle">7</text><text class="fig-text" x="270" y="146" text-anchor="middle">24</text>
</svg>
```

```html figure=derive
<svg viewBox="0 0 300 278" role="img" aria-label="Four panels, one step each, for P(N given D, F). 1: Bayes' theorem, P(D, F given N) times P(N), over P(D, F). 2: the top is split by conditional independence into P(D given N) times P(F given N) times P(N). 3: the bottom, P(D, F), is written by total probability as P(D, F given N) P(N) plus P(D, F given S) P(S). 4: both terms of the bottom are split the same way, giving P(D given N) P(F given N) P(N) plus P(D given S) P(F given S) P(S). In each panel the part that changed is underlined.">
  <style>.derive-new { fill: var(--accent); } .derive-under { stroke: var(--accent); stroke-width: 1.5; fill: none; } .derive-bar { stroke: var(--fg); stroke-width: 1; fill: none; } .derive-frame { fill: none; stroke: var(--line); }</style>
  <rect class="derive-frame" x="4" y="4" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="18">1  Bayes' theorem for P(N|D,F)</text>
  <text class="fig-text" x="150" y="35" text-anchor="middle">P(D,F|N) P(N)</text>
  <text class="fig-text" x="150" y="57" text-anchor="middle">P(D,F)</text>
  <path class="derive-bar" d="M101.1 43 H198.9"/>
  <rect class="derive-frame" x="4" y="74" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="88">2  top: conditional independence</text>
  <text class="fig-text derive-new" x="150" y="105" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <path class="derive-under" d="M90.6 108 H209.4"/>
  <text class="fig-note" x="150" y="127" text-anchor="middle">P(D,F)</text>
  <path class="derive-bar" d="M84.6 113 H215.4"/>
  <rect class="derive-frame" x="4" y="144" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="158">3  bottom: total probability</text>
  <text class="fig-note" x="150" y="175" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <text class="fig-text derive-new" x="150" y="197" text-anchor="middle">P(D,F|N) P(N) + P(D,F|S) P(S)</text>
  <path class="derive-under" d="M54.3 200 H245.7"/>
  <path class="derive-bar" d="M48.3 183 H251.7"/>
  <rect class="derive-frame" x="4" y="214" width="292" height="62" rx="3"/>
  <text class="fig-text" x="12" y="228">4  bottom: split both terms</text>
  <text class="fig-note" x="150" y="245" text-anchor="middle">P(D|N) P(F|N) P(N)</text>
  <text class="fig-text derive-new" x="150" y="267" text-anchor="middle">P(D|N)P(F|N)P(N) + P(D|S)P(F|S)P(S)</text>
  <path class="derive-under" d="M34.5 270 H265.5"/>
  <path class="derive-bar" d="M28.5 253 H271.5"/>
</svg>
```

```html figure=shares
<svg viewBox="0 0 300 186" role="img" aria-label="Two copies of the frequency table side by side. Left, the counts: Dear 8 normal and 2 spam, Friend 5 and 1, Lunch 3 and 0, Money 1 and 4, totals 17 and 7. Right, each count divided by its column total: Dear 8/17 and 2/7, Friend 5/17 and 1/7, Lunch 3/17 and 0/7, Money 1/17 and 4/7; the total row divided by 24 gives 17/24 and 7/24. The Dear and Friend rows and the total row on the right are boxed: these six numbers are the ones the email needs. Lunch and Money are greyed, as the email does not hold them.">
  <style>.shares-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .shares-rule { stroke: var(--line); fill: none; }</style>
  <text class="fig-text" x="116" y="16" text-anchor="middle">counts</text>
  <text class="fig-text" x="230" y="16" text-anchor="middle">shares</text>
  <text class="fig-note" x="96" y="36" text-anchor="middle">normal</text>
  <text class="fig-note" x="136" y="36" text-anchor="middle">spam</text>
  <text class="fig-note" x="204" y="36" text-anchor="middle">normal</text>
  <text class="fig-note" x="256" y="36" text-anchor="middle">spam</text>
  <text class="fig-text" x="8" y="56">Dear</text>
  <text class="fig-note" x="96" y="56" text-anchor="middle">8</text><text class="fig-note" x="136" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="204" y="56" text-anchor="middle">8/17</text><text class="fig-text" x="256" y="56" text-anchor="middle">2/7</text>
  <text class="fig-text" x="8" y="74">Friend</text>
  <text class="fig-note" x="96" y="74" text-anchor="middle">5</text><text class="fig-note" x="136" y="74" text-anchor="middle">1</text>
  <text class="fig-text" x="204" y="74" text-anchor="middle">5/17</text><text class="fig-text" x="256" y="74" text-anchor="middle">1/7</text>
  <text class="fig-note" x="8" y="92">Lunch</text>
  <text class="fig-note" x="96" y="92" text-anchor="middle">3</text><text class="fig-note" x="136" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="204" y="92" text-anchor="middle">3/17</text><text class="fig-note" x="256" y="92" text-anchor="middle">0/7</text>
  <text class="fig-note" x="8" y="110">Money</text>
  <text class="fig-note" x="96" y="110" text-anchor="middle">1</text><text class="fig-note" x="136" y="110" text-anchor="middle">4</text>
  <text class="fig-note" x="204" y="110" text-anchor="middle">1/17</text><text class="fig-note" x="256" y="110" text-anchor="middle">4/7</text>
  <path class="shares-rule" d="M8 118 H292"/>
  <text class="fig-text" x="8" y="136">total</text><text class="fig-note" x="96" y="136" text-anchor="middle">17</text><text class="fig-note" x="136" y="136" text-anchor="middle">7</text>
  <text class="fig-text" x="204" y="136" text-anchor="middle">17/24</text><text class="fig-text" x="256" y="136" text-anchor="middle">7/24</text>
  <rect class="shares-box" x="176" y="42" width="112" height="38" rx="3"/>
  <rect class="shares-box" x="176" y="122" width="112" height="20" rx="3"/>
  <text class="fig-note" x="8" y="164">Lunch, Money: not in the email</text>
  <text class="fig-note" x="8" y="178">shares: count over column total</text>
</svg>
```

```html figure=answer
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels on the same scale from 0 to 1. Panel 1, the two numerators: normal 0.0980 and spam 0.0119, both short bars; together they make 0.1099. Panel 2, each divided by 0.1099: normal 0.892 and spam 0.108. Dividing makes both bars longer by the same factor, so normal stays the longer one.">
  <style>.answer-n { fill: var(--accent); } .answer-s { fill: var(--muted); } .answer-axis { stroke: var(--muted); fill: none; } .answer-brace { stroke: var(--fg); fill: none; }</style>
  <text class="fig-text" x="8" y="16">1  the two numerators</text>
  <text class="fig-text" x="8" y="36">normal</text>
  <rect class="answer-n" x="56" y="26" width="19.6" height="12" data-value="0.0980" data-dim="w"/>
  <text class="fig-text" x="81.6" y="36">0.0980</text>
  <text class="fig-note" x="8" y="56">spam</text>
  <rect class="answer-s" x="56" y="46" width="2.38" height="12" data-value="0.0119" data-dim="w"/>
  <text class="fig-note" x="64.4" y="56">0.0119</text>
  <path class="answer-axis" d="M56 68 H256"/>
  <path class="answer-axis" d="M56 68 V72"/>
  <text class="fig-note" x="56" y="83" text-anchor="middle">0</text>
  <path class="answer-axis" d="M156 68 V72"/>
  <text class="fig-note" x="156" y="83" text-anchor="middle">0.5</text>
  <path class="answer-axis" d="M256 68 V72"/>
  <text class="fig-note" x="256" y="83" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="104">2  each divided by 0.1099</text>
  <text class="fig-text" x="8" y="124">normal</text>
  <rect class="answer-n" x="56" y="114" width="178.34" height="12" data-value="0.8917" data-dim="w"/>
  <text class="fig-text" x="240.3" y="124">0.892</text>
  <text class="fig-note" x="8" y="144">spam</text>
  <rect class="answer-s" x="56" y="134" width="21.66" height="12" data-value="0.1083" data-dim="w"/>
  <text class="fig-note" x="83.7" y="144">0.108</text>
  <path class="answer-axis" d="M56 156 H256"/>
  <path class="answer-axis" d="M56 156 V160"/>
  <text class="fig-note" x="56" y="171" text-anchor="middle">0</text>
  <path class="answer-axis" d="M156 156 V160"/>
  <text class="fig-note" x="156" y="171" text-anchor="middle">0.5</text>
  <path class="answer-axis" d="M256 156 V160"/>
  <text class="fig-note" x="256" y="171" text-anchor="middle">1</text>
</svg>
```

