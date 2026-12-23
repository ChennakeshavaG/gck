# Facts for "Bayes' theorem from a table of counts: will the player play?"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- every piece of Bayes' theorem counted from 14 days of past data. same answer as the share read off one row of the table. when the theorem is really needed. choosing a class needs only the numerators

## Links (full addresses, use each once or more, never with a `#` part)
- classifier, feature, class, class label, training data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- the theorem, its conditions: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- word problems where only rates are given: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/
- prior, likelihood, posterior, evidence, joint, marginal, "proportional to", MAP, the "offer" example: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- law of total probability, "conditional" told apart from "dependent": /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- frequency table: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- contingency table, loan defaults by age, the demo "Condition the table": /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/
- empirical probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- conditional probability, reduced sample space: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- independent events, and why mutually exclusive is a separate idea: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- conditional independence, the assumption for many features: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- why Naive Bayes makes that assumption: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- Naive Bayes classifier, the fuller weather record: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- zero counts and smoothing: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/

## Things other pages rely on, keep them
- the 14 days and their counts. the grid of 36 combinations. each probability a count over a count. comparing numerators to choose a class. the comma form of a joint probability

## What problem this solves
- a classifier: learns from rows whose class is known, then names the class of a new row (link)
- smallest one: one feature, two classes, a handful of past rows
- Bayes' theorem (link) gives the probability of each class from the feature. a table of counts supplies every piece of the formula
- Naive Bayes (link): the same counting with many features

## The question: 14 days of weather and play. Figure `days`
- a player's record, 14 past days. each day: weather (sunny, overcast or rainy), and played or not
- asked: tomorrow is sunny. how likely is it that he plays? that he does not?
- `days`: the 14 days as recorded, one tile each. triangle played, square did not
- feature: weather. class label: play. the two classes: yes and no. training data: the 14 days
- some sunny days he played, others not. so neither "sunny means yes" nor "sunny means no" holds. the answer is a probability for each class

## The formula says what to count
- $S$: the day is sunny. $Y$: he played. $N$: he did not play
- asked: $P(Y \mid S)$ and $P(N \mid S)$. theorem gives them from the reverse conditionals $P(S \mid Y)$, $P(S \mid N)$
- the table also gives the answer directly, from the sunny row alone. shorter route, comes after this one

$$
P(Y \mid S) = \frac{P(S \mid Y)\,P(Y)}{P(S)}
$$

- bottom by total probability (link) over the two classes. allowed because yes and no do not overlap and cover every day

$$
\begin{aligned}
P(S) &= P(S \mid Y)\,P(Y) \\
&\quad + P(S \mid N)\,P(N)
\end{aligned}
$$

- $P(Y)$, $P(N)$: chances of play and no play before the weather is known. the **priors** (names: link)
- $P(S \mid Y)$, $P(S \mid N)$: chance that a day is sunny given that he played, given that he did not. the **likelihoods**
- $P(S)$: chance that a day is sunny. the **evidence**
- so five numbers to get from the table: $P(Y)$, $P(N)$, $P(S \mid Y)$, $P(S \mid N)$, $P(S)$

## From raw rows to a frequency table. Figure `count`
- four steps for a problem like this
1. raw data: one row per day (figure `days`)
2. frequency table: count the days in each pair of weather and play
3. add the rows and the columns, divide the totals by 14 for probabilities
4. put the probabilities into Bayes' theorem
- `count`: step 2, the days sorted into a grid of weather by play and counted. the adding part of step 3, the same counts with totals of each row and column boxed. the division by 14 is not drawn
- counts: sunny 2 no, 3 yes, total 5. overcast 0 no, 4 yes, total 4. rainy 3 no, 2 yes, total 5. column totals 5 no, 9 yes. grand total 14
- check worth doing: row totals and column totals both add to 14. a missed row shows up here
- frequency table: how often each value occurs (link). with two variables, one along the rows and one along the columns: contingency table, like loan defaults by age (link)
- overcast and no is 0: on none of the four overcast days did he stay away

## The pieces, read from the table
- each an empirical probability (link): share of the 14 days on which something happened

$$
\begin{aligned}
P(Y) &= \tfrac{9}{14} \\
P(N) &= \tfrac{5}{14} \\
P(S) &= \tfrac{5}{14}
\end{aligned}
$$

- $P(N)$ and $P(S)$ equal by coincidence: 5 no days, 5 sunny days, different days
- total over grand total: a marginal probability (link), one event whatever the other variable did. overcast $\frac{4}{14}$, rainy $\frac{5}{14}$. three weathers add to $\frac{14}{14}$
- $P(S \mid Y)$ from the definition of conditional probability (link). sunny and yes cell: 3 of the 14 days

$$
\begin{aligned}
P(S \mid Y) &= \frac{P(S \cap Y)}{P(Y)} \\
&= \frac{3/14}{9/14} = \frac{3}{9}
\end{aligned}
$$

- the 14s cancel: a count over a count, 3 of the 9 days he played were sunny. readable straight off the yes column, no formula. once "he played" is the condition, the sample space shrinks to those 9 days
- easy slip: taking the sunny row total, 5, as the sunny count inside the yes days. 5 counts sunny days over both classes. inside the 9 yes days only 3 are sunny
- $P(S \mid N) = \frac{2}{5}$: 2 of the 5 days he did not play were sunny

## The two answers. Figure `bayesroute`
- for the reader to try first, before the figure: both posteriors. top for no: $P(S \mid N)\,P(N)$
- `bayesroute`: the table with the yes column boxed. share of sunny days in that column, 3/9, times P(yes) gives 3/14, over P(sunny) gives 0.6

$$
\begin{aligned}
P(Y \mid S) &= \frac{\frac{3}{9} \times \frac{9}{14}}{\frac{5}{14}} \\
&= \frac{3/14}{5/14} = \frac{3}{5} = 0.6
\end{aligned}
$$

$$
\begin{aligned}
P(N \mid S) &= \frac{\frac{2}{5} \times \frac{5}{14}}{\frac{5}{14}} \\
&= \frac{2/14}{5/14} = \frac{2}{5} = 0.4
\end{aligned}
$$

- add to 1: on a sunny day he plays or he does not
- tops $\frac{3}{14} + \frac{2}{14} = \frac{5}{14} = P(S)$: total probability checked on real counts
- $0.6 > 0.4$: on a sunny day he is more likely to play than not
- not the same number as the likelihood: $P(S \mid Y) = \frac13$, $P(Y \mid S) = \frac35$. same cell, 3, over different totals

## Reading it straight off the sunny row. Figure `rowshare`
- 5 sunny days. played on 3, $\frac{3}{5} = 0.6$. stayed away on 2, $\frac{2}{5} = 0.4$. same answers
- overcast and rainy play no part: the condition has fixed the weather. the total is 5 whichever class is asked about
- `rowshare`: same table, sunny row boxed, 3 of its 5 days are yes days
- the two routes always agree when every piece is counted from the same table (and the row and class totals are not 0). $n(\cdot)$: number of days. $n(S \cap Y) = 3$, $n(Y) = 9$, $n(S) = 5$, $n = 14$

$$
\begin{aligned}
&\frac{P(S \mid Y)\,P(Y)}{P(S)} \\
&\quad = \frac{\frac{n(S \cap Y)}{n(Y)} \cdot \frac{n(Y)}{n}}{\frac{n(S)}{n}} \\
&\quad = \frac{n(S \cap Y)}{n(S)}
\end{aligned}
$$

- $n(Y)$ cancels between likelihood and prior. $n$ cancels between top and bottom. left: the row share
- other rows the same way

| Weather | Played | Did not |
| --- | --- | --- |
| sunny | 3/5 = 0.6 | 2/5 = 0.4 |
| overcast | 4/4 = 1 | 0/4 = 0 |
| rainy | 2/5 = 0.4 | 3/5 = 0.6 |

- overcast 1 and 0: shares of four recorded days, not proof that he always plays when it is overcast. a zero count matters more with many features (link: smoothing)
- a value with no row at all, such as snow here: $P = 0$ for the evidence, so the conditional is not defined. the table cannot answer
- loan table by age (link): read the same way, a row or a column at a time. its demo "Condition the table" makes a row or a column the condition with a tap and divides each cell left in it by that total
- also straight from the definition, no Bayes' theorem: $P(Y \cap S) = \frac{3}{14}$ is a cell of the table over 14

$$
P(Y \mid S) = \frac{3/14}{5/14} = \frac{3}{5}
$$

- multiplication rule (link), same top from the other side: $\frac{3}{9} \cdot \frac{9}{14} = \frac{3}{14}$
- Bayes' theorem: the definition of conditional probability, multiplication rule on top, total probability in the bottom. with the full table a longer road to the same place
- a conditional probability needs only the chance of both and the chance of the condition, whether or not the events are dependent. "conditional" is not "dependent" (link: total probability)
- why work the long route once: each piece of the theorem becomes a number checkable against the table. the row share is then a quick check on a Bayes answer
- database terms: with the rows, a `GROUP BY` on weather and play, then one division. Bayes' theorem: what remains when only per-class summaries were kept, such as "of the days he played, a third were sunny", and the rows are gone

## The same steps on new rows: will he play in the snow?
- another player, 14 days, four kinds of weather. asked: if it is snowy, will the player play?
- in the order recorded: sunny yes, rainy no, cloudy yes, sunny no, sunny yes, snowy no, rainy no, cloudy yes, sunny yes, snowy no, cloudy yes, rainy no, snowy no, snowy yes
- for the reader to count first

| Weather | Yes | No |
| --- | --- | --- |
| sunny | 3 | 1 |
| rainy | 0 | 3 |
| cloudy | 3 | 0 |
| snowy | 1 | 3 |
| total | 7 | 7 |

- row totals 4, 3, 3, 4, adding to 14
- priors $P(\text{yes}) = P(\text{no}) = \frac{7}{14}$. likelihoods $P(\text{snowy} \mid \text{yes}) = \frac17$, $P(\text{snowy} \mid \text{no}) = \frac37$. evidence $P(\text{snowy}) = \frac{4}{14}$

$$
\begin{aligned}
P(\text{yes} \mid \text{snowy}) &= \frac{\frac17 \times \frac{7}{14}}{\frac{4}{14}} \\
&= \frac{1/14}{4/14} \\
&= \frac14 = 0.25
\end{aligned}
$$

- $P(\text{no} \mid \text{snowy}) = \frac{3/14}{4/14} = \frac34 = 0.75$
- check: snowy row, 1 yes of 4
- a full reply to "will he play?": the probability and the decision. 0.25 against 0.75, so more likely not
- question may say "use Naive Bayes" with a single feature: the same calculation. nothing to assume about features when there is only one

## A table already counted, asked in both directions: loans by income
- 38,000 people who took a loan, by income and by whether they defaulted (failed to repay as agreed). not the loan table by age

| Income | No default | Default |
| --- | --- | --- |
| low | 8,000 | 2,000 |
| middle | 15,000 | 5,000 |
| high | 7,000 | 1,000 |
| total | 30,000 | 8,000 |

- row totals 10,000, 20,000, 8,000, adding to 38,000
- (i) $P(\text{no default} \mid \text{middle})$: condition middle income, its row: $\frac{15000}{20000} = 0.75$
- (ii) $P(\text{middle} \mid \text{no default})$: condition no default, its column: $\frac{15000}{30000} = 0.5$
- same cell, two totals. which event comes after "given" decides the total
- Bayes' theorem goes from (ii) to (i): $\frac{0.5 \times 30/38}{20/38} = \frac{15}{20} = 0.75$

## When Bayes' theorem is needed. Figure `combos`
- two situations

### Joint counts not given
- word problems (link) and the "offer" example (link): rates only, $P(E \mid H)$ and $P(H)$, no table. the cells are built from the rates by the multiplication rule. that, then a share, is Bayes' theorem
- shares inside each class are not enough on their own. the priors are needed too. sunny $\frac13$ of the yes days and $\frac25$ of the no days: with 9 yes days to 5 no days, $P(Y \mid S) = 0.6$. the same two shares with equally many yes and no days: $\frac{1/3}{1/3 + 2/5} = \frac{5}{11} \approx 0.455$, and the decision changes

### Many features
- a fuller record of 14 days, same counts by weather, also notes temperature (hot, mild, cool), humidity (high, normal), wind (windy, calm). weather is called outlook there. it is the record of the Naive Bayes post (link)
- a day: four values. combinations $3 \times 3 \times 2 \times 2 = 36$
- for the reader to guess before the figure: how many of the 36 can 14 days fill?
- `combos`: every combination. one block per outlook, temperatures down the side in the same order in each block, humidity and wind across the top. the 14 days fill 14 cells, no two in one cell, 22 empty. today, marked with a ring, in an empty cell
- today: sunny, hot, normal humidity, calm. the row share needs past days with that combination. none. no past day was both sunny and hot
- ten features of two values: $2^{10} = 1024$ combinations. 30: more than a billion. with tens of features most combinations never occur in a record of realistic size, and those that do hold one or two days each
- the plain theorem does not get round this: its likelihood $P(\text{sunny, hot, normal, calm} \mid Y)$ is the share of yes days with exactly that combination. same missing cell, so 0. same for no days, so 0 over 0, no answer. (this long probability goes on its own line, split)
- what helps: each feature counted on its own given the class, sunny among yes days, hot among yes days, each from a small table like the one above. needs an assumption, conditional independence (link). the Naive Bayes classifier is built on it (link)

### Two features, when the cell is there
- a few features and a full table: still a row share. joint shares given for $x_1$, $x_2$ and a class $y$, all of them 0 or 1. eight shares adding to 1: this table

| $x_1$, $x_2$ | $y = 0$ | $y = 1$ |
| --- | --- | --- |
| 1, 1 | 0.20 | 0.15 |
| 1, 0 | 0.10 | 0.02 |
| 0, 1 | 0.05 | 0.08 |
| 0, 0 | 0.15 | 0.25 |

- asked: chance that $y = 1$ given $x_1 = 1$ and $x_2 = 0$. row "1, 0": $\frac{0.02}{0.10 + 0.02} = \frac{0.02}{0.12} = \frac16 \approx 0.167$
- shares of everyone in place of counts: same reading, cell over row total. 0.02 is the chance of all three together, not the answer

## Will he play? Compare the numerators. Figure `numerators`
- often only the decision is wanted, not the probability
- for the reader to decide before the figure: which of the numbers behind 0.6 and 0.4 does the decision need?
- `numerators`: tops 3/14 and 2/14 on a scale from 0 to 1, then each divided by P(sunny). both grow by the same factor, the yes part stays longer
- both answers over the same $P(S)$. for $b > 0$:

$$
\frac{a}{b} > \frac{c}{b} \;\Longrightarrow\; a > c
$$

- and back again: $a > c$ gives $\frac{a}{b} > \frac{c}{b}$, the direction used here. a negative $b$ would turn the inequality round. here $a = \frac{3}{14}$, $c = \frac{2}{14}$, $b = \frac{5}{14}$
- $\frac{3}{14} > \frac{2}{14}$, so "play" is the choice, $P(S)$ never found
- each top: the joint probability (link) of sunny and that class. comma form, $P(S, Y) = P(S \cap Y)$. so the decision is the two counts of the sunny row, 3 against 2
- comparing likelihoods alone is not enough: $P(S \mid Y) = \frac39 \approx 0.33$, $P(S \mid N) = 0.4$, the larger is no. times the priors, yes wins. in the snow example the priors are equal, so there the likelihoods alone would do
- equal tops: a tie, the data does not decide
- the bottom is needed only when the probability itself is asked for
- the "proportional to" form (link) in use: $P(h \mid D) \propto P(D \mid h)\,P(h)$, posterior is the top times a factor the same for every class
- class with the largest posterior: the maximum a posteriori (MAP) rule (link: names). here in its simplest case, one feature, two classes. used by Naive Bayes (link)

## Which events are which
- the theorem as stated (link): $E_1, \dots, E_n$ mutually exclusive, union contains the observed event $A$, probabilities divided by are above 0

$$
P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
$$

$$
P(A) = \sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)
$$

- the week 3 posts call the same events $A_i$ and $B$
- $E_i$: events summed over in the bottom, whose probabilities are wanted. $A$: the event seen. here $E_1 = Y$, $E_2 = N$, $A = S$
- the three weathers are also mutually exclusive. they would be the $E_i$ only in the reverse question, how likely each weather was given that he played: $\frac39$, $\frac49$, $\frac29$ down the yes column
- yes and no: mutually exclusive, on one day he played or did not. together they cover every day. what total probability needs
- sunny and yes: happened together on 3 days, so not mutually exclusive. dependent, in this record: $P(Y \mid S) = 0.6$, $P(Y) = \frac{9}{14} \approx 0.643$. stronger link on overcast days, 1 against 0.643. linked and mutually exclusive: separate ideas (link)
- "prior" sometimes used loosely for all the past data. the 14 days are the training data. the prior in Bayes' theorem is only $P(Y)$ and $P(N)$. the rest of the table gives likelihoods and evidence

## Symbols (table of two columns: the symbol, then how to say it and what it means)
- $S$, $Y$, $N$, "S", "Y", "N": the day is sunny, he played, he did not play
- $P(Y)$, "probability of Y": prior, a column total over the grand total
- $P(S \mid Y)$, "probability of S given Y": likelihood, a cell over its column total
- $P(S)$, "probability of S": evidence, a row total over the grand total
- $P(Y \mid S)$, "probability of Y given S": posterior, equal to a cell over its row total
- $P(S, Y)$, "probability of S and Y": joint probability, a cell over the grand total. same as $P(S \cap Y)$
- $n(S)$, "n of S": number of days in $S$. $n$: all the days
- $E_i$, $A$, "E i", "A": the classes summed over, the event observed

## To remember
- (classes in columns) prior: column total over grand total. likelihood: cell over column total. evidence: row total over grand total
- steps: raw rows, frequency table, totals, formula
- on a full table Bayes gives the row share, $\frac{n(S \cap Y)}{n(S)}$: class total and grand total cancel. $P(Y \mid S) = \frac35$, $P(N \mid S) = \frac25$
- the event after "given" picks the row or column to divide by
- theorem needed when only rates $P(E \mid H)$ and $P(H)$ are known. with one more assumption, for many features, where most combinations never occur
- choosing a class: compare tops, likelihood times prior. shared positive bottom. work it out only when the probability is asked for
- in $P(E_i \mid A)$: $E_i$ the classes, $A$ the observation. mutually exclusive and dependent are different ideas

## Test yourself
1. main table: $P(Y \mid R)$, $P(N \mid R)$ for a rainy day $R$, by Bayes' theorem and from the rainy row -> $P(R \mid Y) = \frac29$, $P(R \mid N) = \frac35$, $P(R) = \frac{5}{14}$. tops $\frac29 \times \frac{9}{14} = \frac{2}{14}$, $\frac35 \times \frac{5}{14} = \frac{3}{14}$. $\frac25 = 0.4$, $\frac35 = 0.6$. row: 2 yes, 3 no of 5, same
2. find the error: "Given that he played, the sample space is the 9 yes days, and sunny has 5 days, so $P(S \mid Y) = \frac59$." -> 5 is the sunny total over both classes. inside the 9 yes days 3 are sunny, $\frac39$
3. no bottom worked out: does he play on an overcast day? on a rainy day? both tops each time -> overcast $\frac49 \times \frac{9}{14} = \frac{4}{14}$ for yes, $0 \times \frac{5}{14} = 0$ for no, plays. rainy $\frac{2}{14}$ yes, $\frac{3}{14}$ no, does not play
4. clinic, rates only: 2 percent of patients have a condition. test positive for 95 percent of those with it, 10 percent of those without. can "how likely is the condition, given a positive test?" be read as a row share, or is Bayes' theorem needed? find it -> no joint counts, so Bayes' theorem (a table of imagined patients built from the rates is the same calculation). top $0.02 \times 0.95 = 0.019$, other $0.98 \times 0.10 = 0.098$, total 0.117. $\frac{0.019}{0.117} \approx 0.162$
5. are sunny and yes independent? compare $P(S \cap Y)$ with $P(S)\,P(Y)$ -> $\frac{3}{14} \approx 0.214$. $\frac{5}{14} \times \frac{9}{14} = \frac{45}{196} \approx 0.230$. differ, dependent in this record, only slightly
6. from memory: the 3 by 2 table with totals. box the two numbers whose ratio is $P(S \mid N)$ -> no, yes: sunny 2, 3 (5), overcast 0, 4 (4), rainy 3, 2 (5). columns 5, 9. grand total 14. the 2 in sunny and no, over the 5 at the foot of the no column
7. 15 customers, the promotion each saw, whether they bought. email: yes, no, yes, yes, no, yes. social media: no, yes, no, no, yes. TV ad: yes, yes, yes, no. a customer saw the social media promotion: chance of a purchase, by Bayes' theorem, with the row as a check? buy or not? -> yes 9, no 6. email 4 yes, 2 no. social media 2, 3. TV 3, 1. $P(\text{social} \mid \text{yes}) = \frac29$, prior $\frac{9}{15}$, evidence $\frac{5}{15}$. $\frac{2/15}{5/15} = \frac25 = 0.4$. row: 2 of 5. not buying 0.6, so more likely no purchase
8. main table: chance that he plays on a day that is not overcast? is it 1 minus the overcast answer? -> two rows together, sunny and rainy, 10 days, 5 played, $\frac{5}{10} = 0.5$. not $1 - 1 = 0$. "1 minus" works for the other class under the same condition, $P(N \mid \text{overcast}) = 0$, not for the opposite condition
9. of all workers 50 percent have a retirement plan, 60 percent have health insurance, 49 percent have both. chance of insurance given a plan? of a plan given insurance? of no insurance given a plan? is Bayes' theorem needed? -> no, the chance of both is given. $\frac{0.49}{0.50} = 0.98$. $\frac{0.49}{0.60} \approx 0.817$. $1 - 0.98 = 0.02$

## Figures, where they help
- `days`: with the question. `count`: with the four steps. `bayesroute`: after the reader's try at the two answers. `rowshare`: with the row share. `combos`: after the guess about 36 combinations. `numerators`: after the question about what the decision needs
