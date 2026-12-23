# Facts for "A zero count, and Laplace smoothing"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- one word never seen in a class makes a Naive Bayes product 0, whatever the other words say. adding 1 to every count fixes it. with the corrected table, a message of Lunch and four Moneys is spam. plain text, no TeX

## Links (full addresses, use each once or more)
- spam filter learned from labelled mail: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- Bayes' theorem: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- prior, likelihood, posterior, evidence: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- probabilities from a table of counts, comparing numerators only: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- conditional independence, the product rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- the classifier, the 24 emails, the "Dear Friend" email, the animals example with a zero: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- smoothing as a formula for text, zeros in both classes, a case where smoothing changes the class: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/
- missing values, imputation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/

## What other pages rely on, keep
- defined here: **zero count** (zero-frequency problem), **Laplace smoothing** (add-one smoothing), **additive smoothing**, $\alpha$
- "normal term", "spam term": the two numerators, names from the classifier post

## What problem this solves
- Naive Bayes classifier (link): score of a class = prior times one factor per word, each factor counted from labelled emails
- weak point of multiplying: one count of 0 gives a probability of 0, and so a product of 0
- name: **zero count**, also zero-frequency problem. usual fix: **Laplace smoothing**

## The new message: Lunch once, Money four times. Figure `table`
- same training data as the classifier post (link): 24 emails of one word each, 17 normal, 7 spam. same method: a posterior for each class, larger wins
- `table`: the five words of the message as tiles, and the table of word by class. Lunch tile and the 0 circled
- counts, normal and spam: Dear 8, 2. Friend 5, 1. Lunch 3, 0. Money 1, 4. totals 17, 7, all 24
- Money points strongly to spam: 4 of 7 spam emails, 1 of 17 normal. Lunch seen only in normal mail
- question to the reader, before going on: which class ought this message to get, one Lunch against four Moneys

## What to compute
- letters: $N$ class normal, $S$ class spam, $L$ one Lunch, each $M$ one Money, comma means "and". $M^4$ short for $M, M, M, M$
- two posteriors (link): $P(N \mid L, M^4)$ and $P(S \mid L, M^4)$. first one in words: an email holds Lunch once and Money four times, chance that it is normal. that is the question itself, written in symbols
- tempting wrong start: $P(L \mid N)$. that is the chance of a word for a known class, one factor of the likelihood. wanted: the class for known words. Bayes' theorem (link) turns the condition round:

$$
\begin{aligned}
&P(N \mid L, M^4) \\
&= \frac{P(L, M^4 \mid N)\,P(N)}{P(L, M^4)}
\end{aligned}
$$

- denominator, chance of the message, by total probability over the two classes (link):

$$
\begin{aligned}
&P(L, M^4) \\
&= P(L, M^4 \mid N)\,P(N) \\
&\quad + P(L, M^4 \mid S)\,P(S)
\end{aligned}
$$

- question often asked: does the second part hold the same $L, M, M, M, M$. yes, message fixed, only the class changes
- $P(S \mid L, M^4)$: same denominator, spam part on top

## Four Moneys make a fourth power
- no training email looks like this message, so $P(L, M^4 \mid N)$ cannot be counted directly
- words assumed conditionally independent given the class (link), one factor per word of the message:

$$
\begin{aligned}
&P(L, M^4 \mid N) \\
&= P(L \mid N) \cdot P(M \mid N) \\
&\quad \cdot P(M \mid N) \cdot P(M \mid N) \\
&\quad \cdot P(M \mid N) \\
&= P(L \mid N)\,[P(M \mid N)]^4
\end{aligned}
$$

- why the power 4: Money occurs four times in the message, each occurrence its own factor, four equal factors
- Dear and Friend not in the message, no factor
- spam likelihood splits the same way, $S$ for $N$
- **normal term**: $P(N)\,P(L \mid N)\,[P(M \mid N)]^4$. **spam term**: $P(S)\,P(L \mid S)\,[P(M \mid S)]^4$. denominator = their sum. order of factors makes no difference

## The numbers, and the zero. Figure `before`
- each factor a count over its column total (link): $P(L \mid N) = \frac{3}{17}$, $P(M \mid N) = \frac{1}{17}$, $P(N) = \frac{17}{24}$. $P(L \mid S) = \frac{0}{7}$, $P(M \mid S) = \frac{4}{7}$, $P(S) = \frac{7}{24}$
- first without Lunch, Money four times only: spam term about 0.0311, normal term about 0.0000085, spam posterior about 0.9997
- question to the reader before the figure: what does one Lunch added to that message do
- `before`: each term as a row of six factors, prior, Lunch, four Moneys. the $\frac07$ outlined. normal product 0.0000015, spam product 0. the four $\frac47$ are the largest word factors in the figure

$$
\begin{aligned}
\text{normal} &= \tfrac{17}{24} \cdot \tfrac{3}{17} \cdot \left(\tfrac{1}{17}\right)^4 \\
&= \tfrac{1}{668168} \approx 1.50 \times 10^{-6} \\
\text{spam} &= \tfrac{7}{24} \cdot \tfrac{0}{7} \cdot \left(\tfrac{4}{7}\right)^4 = 0
\end{aligned}
$$

- one factor of 0 makes a product 0, whatever the others are. posteriors:

$$
\begin{aligned}
&P(N \mid L, M^4) \\
&= \frac{1.50 \times 10^{-6}}{1.50 \times 10^{-6} + 0} = 1 \\
&P(S \mid L, M^4) = 0
\end{aligned}
$$

- denominator $1.50 \times 10^{-6}$, small, not 0. so the classifier does decide: normal, with certainty
- the fault: how it got there. with this table every message holding Lunch is called normal, however many Moneys (normal counts are all above 0, spam term always 0). one word never seen in spam overrules all the rest
- Lunch may be missing from spam only because 7 spam emails are few. they say little about whether spam ever mentions lunch
- analogy, once: access control under a deny-overrides policy. a zero factor acts like one deny rule, beats any number of allows. after smoothing no single word is an absolute deny
- zeros in both classes: both terms 0, denominator 0, no decision at all. happens in the text post (link)

## Laplace smoothing: add 1 to every count
- **Laplace smoothing**, also add-one smoothing: add 1 to every cell of the frequency table, before any probability is worked out. 0 becomes 1, every probability above 0, no factor can make a product 0
- every cell, never some cells only. if only the zero cell got 1: Lunch in spam 1, same as Friend in spam, which was really seen once. with 1 everywhere: never seen gives 1, seen once gives 2, order of the counts within a column kept
- effect on large counts small: 800 becomes 801. with only 24 emails larger: Dear in normal $\frac{8}{17} \approx 0.47$ to $\frac{9}{21} \approx 0.43$
- **additive smoothing**, general form: add a constant $\alpha$ (alpha), any number above 0. $\alpha = 1$ is Laplace, the usual choice. smaller, such as 0.5, moves the table less

## The smoothed table. Figure `smoothed`
- question often asked: do the totals change too. yes, all of them
- `smoothed`: every cell written as old count + 1, new totals boxed
- normal and spam now: Dear 9, 3 (row 12). Friend 6, 2 (8). Lunch 4, 1 (5). Money 2, 5 (7). columns 21 and 11, all 32
- each row grows by 2 (two classes), each column by 4 (four words), grand total by 8 (eight cells)
- from here the smoothed table is used just as the first one was
- why the column total must grow: each column's shares still add to 1:

$$
\begin{aligned}
\tfrac{9}{21} + \tfrac{6}{21} + \tfrac{4}{21} + \tfrac{2}{21} &= 1 \\
\tfrac{3}{11} + \tfrac{2}{11} + \tfrac{1}{11} + \tfrac{5}{11} &= 1
\end{aligned}
$$

- first line normal, second spam
- general rule, word $i$ in class $c$:

$$
P(\text{word } i \mid c) = \frac{N_{ic} + 1}{N_c + T}
$$

- $N_{ic}$ count of word $i$ in class $c$. $N_c$ total count of class $c$, before smoothing. $T$ number of different words in the whole table, 4 here. built up in full in the text post (link)
- with $\alpha$ in place of 1: $\frac{N_{ic} + \alpha}{N_c + \alpha T}$

## The smoothed products. Figure `after`
- priors here also from the smoothed totals: $P(N) = \frac{21}{32}$, $P(S) = \frac{11}{32}$
- question to the reader before the figure: which factor of the spam row changed the most
- `after`: the same two rows of six factors from the smoothed table. $\frac{1}{11}$, which was $\frac07$, outlined. spam product about 130 times the normal one

$$
\begin{aligned}
\text{normal} &= \tfrac{21}{32} \cdot \tfrac{4}{21} \cdot \left(\tfrac{2}{21}\right)^4 \\
&= \tfrac{2}{194481} \approx 1.03 \times 10^{-5} \\
\text{spam} &= \tfrac{11}{32} \cdot \tfrac{1}{11} \cdot \left(\tfrac{5}{11}\right)^4 \\
&= \tfrac{625}{468512} \approx 0.001334
\end{aligned}
$$

- spam term larger, message is spam
- denominator not needed for that: both posteriors divided by the same positive number, larger numerator gives larger posterior (link: comparing numerators). needed only when the probabilities themselves are asked for
- priors, two ways. more common: smooth the word counts only, keep the priors from the emails, $\frac{17}{24}$ and $\frac{7}{24}$. reason: the class of every training email is known, and neither class has a count of 0. word shares the same both ways, $\frac{3 + 1}{17 + 4} = \frac{4}{21}$. terms then about $1.11 \times 10^{-5}$ and $0.00113$, spam again

## The real posteriors. Figure `bars`
- spam term 0.001334 looks small. it is not yet the probability of spam. posterior = term over the sum of the two terms
- exact answers sit almost on a rounding boundary, so ten decimal places in the working:

$$
\begin{aligned}
&\text{sum} = 0.0000102838 \\
&\qquad + 0.0013340107 \\
&\quad = 0.0013442945 \\[4pt]
&P(N \mid L, M^4) \\
&= \frac{0.0000102838}{0.0013442945} \approx 0.0076 \\[4pt]
&P(S \mid L, M^4) \\
&= \frac{0.0013340107}{0.0013442945} \approx 0.9924
\end{aligned}
$$

- denominator small too, dividing by it scales both terms up until they add to 1
- terms first rounded to 0.00001 and 0.00133: 0.0075 and 0.9925, same class
- `bars`: posteriors before and after smoothing, one scale 0 to 1, normal in the accent colour, spam in grey. before: normal 1, spam 0. after: normal 0.0076, spam 0.9924

## Live demo `score`: score a message
- reader sets how often each of the four words occurs, 0 to 5, with minus and plus buttons, and picks $\alpha$: 0, 0.5, 1 or 2. $\alpha = 0$ is no smoothing. shows both terms, both posteriors as bars, the winner. normal in the accent colour, spam in grey
- starts at Lunch 1, Money 4, $\alpha = 0$
- priors stay at $\frac{17}{24}$ and $\frac{7}{24}$, from the emails. so at $\alpha = 1$ the starting message gives $1.11 \times 10^{-5}$ and $0.00113$, the second pair above, spam posterior about 0.990, not 0.9924
- question to the reader before touching it: at $\alpha = 0$ with one Lunch, how many Moneys make the message spam. answer, after the demo: no number does, the spam bar stays at 0
- then at $\alpha = 1$, one Lunch, spam posterior by number of Moneys, about: 0 Moneys 0.16, normal. 1 Money 0.48, nearly even, still normal. 2 Moneys 0.82, spam. 3, 0.96. 4, 0.99
- Dear 1, Friend 1, $\alpha = 0$: the "Dear Friend" answer, normal 0.892

## When smoothing is needed
- a zero somewhere in the table is not enough. what matters: a word of the message has a count of 0 in some class
- "Dear Friend": both words have counts above 0 in both classes, no factor 0, its answer stood without smoothing, though Lunch's zero was in the same table
- in practice: smoothed table built once, for every word, before any message arrives, every message scored from it (link: text). "Dear Friend" from it, priors from the emails: normal posterior 0.857 in place of 0.892, still normal
- message with no zero in play: numbers shift. shift small and class usually unchanged when each class has many more counted words than there are different words. it can change the class when counts are small, as here (another case: text post, link)
- example, can be tried in the demo: Dear, Friend and Money once each, priors from the emails. $\alpha = 0$: spam posterior about 0.541, spam. $\alpha = 1$: about 0.443, normal

## A zero count is not a missing value
- question often asked: elsewhere in machine learning a gap is filled with the median or mode, is adding 1 only for Naive Bayes
- filling a gap with an estimate such as the median or mode: imputation (link)
- missing value: a cell with nothing in it, a fact never recorded. zero count: a recorded value. all 7 spam emails were looked at, none was Lunch. nothing to fill in
- zero most likely because the sample is small. smoothing adjusts a known count that is too extreme to trust
- same fix anywhere that probabilities counted from data are multiplied and one can be 0. met mostly with Naive Bayes, whose score is such a product

## Symbols
- $N$, $S$: class normal, class spam
- $L$, $M$: one Lunch, one Money in the message. $M^4$: Money four times
- $P(M \mid S)$: "P of M given S". share of the spam emails that are Money
- $\alpha$: "alpha". the number added to every count, 1 for Laplace smoothing
- $N_{ic}$: "N i c". count of word $i$ in class $c$
- $N_c$: "N c". total count of class $c$
- $T$: "T". number of different words

## What to remember
- term of a class = prior times one factor per word of the message. word occurring four times: its factor to the fourth power
- one count of 0 makes the whole term 0. a class is still chosen if the other term is above 0, but one unseen word overrules the rest
- Laplace smoothing: add 1 to every cell, never to some only. column total grows by the number of different words, so shares still add to 1. additive smoothing: $\alpha$ in place of 1
- Lunch with four Moneys: normal with posterior 1 before, spam with 0.9924 after. priors from the emails: spam too
- to decide, compare the terms. divide by their sum only for the probabilities. a small term is not a small probability
- needed when a word of the message has a zero count. a zero count is an observed value, not a missing one, so imputation does not apply

## Test yourself (questions with answers)
1. "Lunch Money Money Money", three Moneys. both terms and the class, from the original table, then from the smoothed table with priors $\frac{21}{32}$ and $\frac{11}{32}$. Answer (long products, each on its own line): original, normal $\frac{17}{24} \cdot \frac{3}{17} \cdot \left(\frac{1}{17}\right)^3 = \frac{1}{39304} \approx 2.54 \times 10^{-5}$, spam $\frac{7}{24} \cdot \frac07 \cdot \left(\frac47\right)^3 = 0$. normal with posterior 1, same fault. smoothed, normal $\frac{21}{32} \cdot \frac{4}{21} \cdot \left(\frac{2}{21}\right)^3 = \frac{1}{9261} \approx 1.08 \times 10^{-4}$, spam $\frac{11}{32} \cdot \frac{1}{11} \cdot \left(\frac{5}{11}\right)^3 = \frac{125}{42592} \approx 2.93 \times 10^{-3}$. spam, posterior about 0.965
2. find the error: "Lunch has a count of 0 in spam, so the spam term is 0, the denominator is 0, and the classifier cannot classify the message." Answer: denominator is the sum of both terms, $1.50 \times 10^{-6} + 0$, not 0. posteriors 1 and 0, classified as normal. real fault: one zero count overrules four Moneys
3. a customer table has a row with an empty income cell. in the email table no spam email held Lunch. which calls for imputation, which for smoothing, why. Answer: empty income cell, a missing value, nothing recorded: impute it or leave the row out. Lunch in spam, a recorded 0 from a small sample: nothing to fill in, smoothing keeps it from making a product 0
4. $\alpha = 2$: find $P(\text{Lunch} \mid \text{spam})$ and $P(\text{Money} \mid \text{spam})$, check that the spam column adds to 1. Answer: total grows by $\alpha T = 2 \times 4 = 8$, to 15. Lunch $\frac{0 + 2}{15} = \frac{2}{15}$. Money $\frac{4 + 2}{15} = \frac{6}{15}$. with Dear $\frac{4}{15}$ and Friend $\frac{3}{15}$: $\frac{15}{15} = 1$
5. from week 4: after smoothing, which two numbers decide the class of Lunch with four Moneys, and why can the denominator be left out. Answer: the terms, about 0.0000103 normal and 0.001334 spam. both divided by the same positive denominator, so the larger term gives the larger posterior
6. draw the smoothed table from memory with row and column totals, circle the cell that was 0. Answer: Dear 9, 3 (12). Friend 6, 2 (8). Lunch 4, 1 (5). Money 2, 5 (7). columns 21, 11, all 32. circle Lunch in spam, now 1
