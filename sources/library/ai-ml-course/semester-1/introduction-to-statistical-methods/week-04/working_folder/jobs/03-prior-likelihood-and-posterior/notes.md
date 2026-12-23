# Facts for "Prior, likelihood, posterior and evidence: Bayes' theorem for a hypothesis"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- the names machine learning gives the parts of Bayes' theorem, what each measures, why the posteriors of competing hypotheses add to 1, one word in an email moving the chance of spam from 30 to 77 percent, choosing one hypothesis with the prior (MAP) or without it (maximum likelihood)

## Links (full addresses, use each once or more, never with a `#` part)
- classifier, class, feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- the theorem, its conditions, its proof: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- word problems (managers, rash, spam filter, bolts, medical test): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- noisy binary channel: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/
- the other "offer" problem, two independent features: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- mutually exclusive, sample space: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- hypothesis as a candidate function, hypothesis space: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/08-the-words-of-the-textbook/
- training corpus, text data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- ham: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- "feature vector" used for a column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/
- odds, for one class against another: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- maximum likelihood used to choose a model's weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- theorem from a table of past weather, comparing tops: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- conditional independence, where Naive Bayes is introduced: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- Naive Bayes classifier, the MAP rule for classes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/

## What problem this solves
- classifier: gives a new case a class, such as spam or not spam, from what is observed about it (link)
- Bayes' theorem: from the chance of the observation under each class, to the chance of each class given the observation (link)
- machine learning names each part. the Naive Bayes classifier is written in these names
- setting: several explanations could be true, something has been observed, how probable is each now?

## The four names. Figure `parts`
- email containing the word "offer". two explanations: spam, not spam
- **hypothesis** $H$: a statement that may be true or false, whose probability is wanted. "this email is spam". a statement already known to be true, "the email contains offer", is not one: no probability left to find
- **evidence** $E$: what was observed
- needs $P(H) > 0$ and $P(E) > 0$

$$
P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}
$$

- `parts`: the formula, each part boxed and named, posterior filled
- **prior** $P(H)$: probability of the hypothesis before the evidence is seen
- **likelihood** $P(E \mid H)$: probability of the evidence if the hypothesis is true. how well the hypothesis explains the evidence: if $E$ is common under it, seeing $E$ is no surprise
- **posterior** $P(H \mid E)$: probability of the hypothesis after the evidence is seen. what the theorem computes
- posterior: $H$ given $E$. likelihood: $E$ given $H$. condition reversed
- **evidence probability** $P(E)$, often just "the evidence": probability of the evidence over all hypotheses together. for hypotheses $H_1, \dots, H_n$ that do not overlap and together cover $E$, by total probability (link):

$$
P(E) = \sum_{j=1}^{n} P(E \mid H_j)\,P(H_j)
$$

- same number whichever hypothesis is on top. dividing by it scales the tops so the posteriors add to 1: a **normalising constant**
- comparison: weighted load balancer, servers weighted 3 and 1 get $\frac34$ and $\frac14$ of the traffic, each weight over the total. the weights here are the tops $P(E \mid H_j)\,P(H_j)$, not the priors: priors over all the cases already add to 1

### In numbers met before (link: word problems)

| Part | Flu | Filter |
| --- | --- | --- |
| hypothesis $H$ | flu | not spam |
| evidence $E$ | rash | flagged |
| prior $P(H)$ | 0.9 | 0.5 |
| likelihood | 0.08 | 0.05 |
| $P(E)$ | 0.167 | 0.52 |
| posterior | 0.431 | $\frac{5}{104}$ |

- reminder for flu: 90 percent of sick children have flu, 10 percent measles, no other illness. rash with chance 0.08 for flu, 0.95 for measles
- **base rate**: another name for the prior when the hypothesis is a class, how common the class is
- rash: base rate weighs nearly as much as the evidence. flu 9 times as common, a rash about 12 times as likely with measles. so flu keeps 0.431

### Two senses of "hypothesis"
- textbook sense (link): a candidate function $h$ from input to prediction, one member of the hypothesis space
- here $H$: one statement, true or false
- same formula scores both. the training-data form below uses the function sense

## Posterior or likelihood. Figure `rowcol`
- question: can $P(H \mid E)$ be read as the probability that the hypothesis is correct, given the evidence? yes, and that is the posterior. the likelihood is the reverse, $P(E \mid H)$
- same letters in both, easy to swap. on a table of counts: shares of different groups
- `rowcol`: 1,000 sick children, 900 flu, 100 measles. the same two cells, 72 and 95. over row totals, likelihoods 0.08 and 0.95. over the rash column total 167, posteriors 0.431 and 0.569
- a likelihood is not a probability of the hypothesis. likelihoods of different hypotheses: shares of different rows, no reason to add to 1. flu and measles $0.08 + 0.95 = 1.03$. the "offer" filter below $0.8 + 0.1 = 0.9$
- what adds to 1 is one row: of 900 flu children 72 rash, 828 none, $0.08 + 0.92 = 1$
- large likelihood: the hypothesis explains the evidence well. whether it is probable depends on the prior too. flu has the small likelihood and still 0.431

## The posteriors add to 1
- conditions: $H_1, \dots, H_n$ mutually exclusive (link), no two true together. every outcome in $E$ in exactly one of them. $P(E) > 0$

$$
\sum_{i=1}^{n} P(H_i \mid E) = 1
$$

- reason: the bottom is the sum of all the tops

$$
\begin{aligned}
&\textstyle\sum_i P(E \mid H_i)\,P(H_i) \\
&\quad = \textstyle\sum_i P(H_i \cap E) \\
&\quad = P(E)
\end{aligned}
$$

- first step: multiplication rule (link) on each term. second: pieces $H_i \cap E$ do not overlap and make up $E$, so their probabilities add (link: the proof)
- each posterior is its top over the same $P(E)$, so the sum is $\frac{P(E)}{P(E)} = 1$. in `rowcol`, the rash column cut into 0.431 and 0.569, nothing left over
- often stated "mutually exclusive and exhaustive": hypotheses fill the whole sample space, no overlap. enough, but more than needed: covering $E$ is enough
- overlap inside $E$: a case counted twice, the top products add to more than $P(E)$, sum passes 1. part of $E$ uncovered, a third disease left off the list: with the true $P(E)$ in the bottom, sum falls short of 1
- a classifier: hypotheses are the classes $C_1, \dots, C_n$. evidence is the **feature vector** $X$, the features of one case, one row of the data. the maths post (link) uses the same name for a column, one feature over every row. here a row
- classes mutually exclusive and exhaustive, every email spam or not, never both: $\sum_i P(C_i \mid X) = 1$, with $P(X)$ the normalising constant

## Worked example: a spam filter and "offer". Figures `emails`, `update`
- numbers counted from a training corpus, past emails already labelled spam or not (link)
- $H_1$ spam, $H_2$ not spam, also called ham (link), $E$ "contains the word offer"
- $P(H_1) = 0.3$: 30 percent of all emails are spam. $P(H_2) = 0.7$: the rest, only two classes
- $P(E \mid H_1) = 0.8$: 80 percent of spam contains "offer". $P(E \mid H_2) = 0.1$: 10 percent of other email does
- asked: chance of spam given "offer", $P(H_1 \mid E)$, a posterior. for the reader to work out first
- not the same as the other "offer" problem (link): there two independent features over all mail, "offer" 0.6 and a suspicious link 0.4. its 0.24 is an email holding both. the 0.24 here is an email that is spam and holds "offer"
- `emails`: 1,000 emails, one square for every 10. filled squares contain "offer": 24 of the 30 spam squares, 7 of the 70 others. 24 of the 31 filled are spam. gives the answer away, so after the reader's try
- bottom first, by total probability:

$$
\begin{aligned}
P(E) &= P(E \mid H_1)\,P(H_1) \\
&\quad + P(E \mid H_2)\,P(H_2) \\
&= 0.8 \times 0.3 + 0.1 \times 0.7 \\
&= 0.24 + 0.07 = 0.31
\end{aligned}
$$

$$
\begin{aligned}
P(H_1 \mid E) &= \frac{P(E \mid H_1)\,P(H_1)}{P(E)} \\
&= \frac{0.24}{0.31} = \frac{24}{31} \\
&\approx 0.774
\end{aligned}
$$

- other posterior $P(H_2 \mid E) = \frac{7}{31} \approx 0.226$. the two add to 1
- `update`: one bar of length 1, three times. prior 0.3 and 0.7. each part times its likelihood leaves 0.31 of the bar. divided by 0.31, the parts fill it again. spam from 0.3 to 0.774
- what moves it: the ratio of the likelihoods, $0.8 / 0.1 = 8$. "offer" turns up eight times as often in spam as in other email. this is not "eight times as likely to be spam"
- **odds** of spam: its probability over the probability of not spam (link). before, 0.3 to 0.7, written 3 to 7. after, 24 to 7. eight times as much
- for two hypotheses: odds after = odds before times the ratio of the likelihoods, because $P(E)$ cancels

### The demo `filter`
- 1,000 emails, one small square each, at these numbers. three sliders: $P(\text{spam})$, $P(\text{offer} \mid \text{spam})$, $P(\text{offer} \mid \text{not spam})$, each from 0.01 to 0.99
- spam squares blue, filling from the left. others orange. bright squares contain "offer", dim ones do not. posterior: share of blue among the bright squares
- squares rounded to whole emails, so at very small settings the count can differ a little from the posterior printed above
- question before moving anything: prior pushed down to 1 percent, likelihoods left at 0.8 and 0.1. is an email with "offer" more likely spam or not?
- after the demo: at a prior of 1 percent the posterior is about 0.075. 8 spam emails with "offer" against 99 others. spam so rare that false alarms among the many good emails outnumber the hits
- $P(\text{offer} \mid \text{not spam})$ moved up to equal $P(\text{offer} \mid \text{spam})$: the word is worthless, the posterior equals the prior
- prior 0.5, likelihoods 0.99 and 0.05: the filter of the word problems (link), a flagged email is spam with probability about 0.95

## The training-data form

$$
P(h \mid D) = \frac{P(D \mid h)\,P(h)}{P(D)}
$$

- $h$: a hypothesis in the function sense, one candidate model. $D$: the training data
- $P(h)$: prior, before the training data is seen. $P(D \mid h)$: likelihood, how probable this data would be if $h$ were right. $P(h \mid D)$: posterior. $P(D)$: evidence, also called the marginal probability of the data
- example of a $D$: the table of past weather (link: table of counts)
- **joint probability**: chance of two or more events together, $P(\text{spam} \cap \text{offer}) = 0.24$. the table-of-counts post writes it with a comma, $P(\text{Sunny}, \text{Yes})$
- **marginal probability**: chance of one event over all cases of the others. $P(\text{offer}) = 0.24 + 0.07 = 0.31$, spam or not. on a table of counts a row or column total over the grand total. name from the totals written in the margins. in `emails`, the 31 filled squares of 100
- $P(D)$ the same for every $h$, so often dropped:

$$
P(h \mid D) \propto P(D \mid h)\,P(h)
$$

- $\propto$, "is proportional to": equal up to one factor, here $\frac{1}{P(D)}$, the same for every $h$
- to find the most probable hypothesis, compare only the tops. filter: 0.24 against 0.07 picks spam without 0.31. dividing both by the same positive number keeps their order. used on past data in the table-of-counts post (link)

## Choosing one hypothesis: MAP and maximum likelihood. Figure `mapml`
- often one hypothesis must be picked from a set of candidates. $\mathcal{H}$: the set of candidates, a finite set here. not the single statement $H$
- $\arg\max$: the $h$ at which the expression is largest. returns a hypothesis, not a probability
- **maximum a posteriori (MAP)** hypothesis: the most probable one given the data. "a posteriori": after the evidence

$$
\begin{aligned}
h_{MAP} &= \arg\max_{h \in \mathcal{H}} P(h \mid D) \\
&= \arg\max_{h \in \mathcal{H}} \frac{P(D \mid h)\,P(h)}{P(D)} \\
&= \arg\max_{h \in \mathcal{H}} P(D \mid h)\,P(h)
\end{aligned}
$$

- second line: Bayes' theorem. third: $P(D)$ dropped, same positive number for every $h$
- if every candidate has the same prior, $P(h_i) = P(h_j)$ for all $i$, $j$: the prior is also one common factor, dropped too. left, the **maximum likelihood (ML)** hypothesis:

$$
h_{ML} = \arg\max_{h \in \mathcal{H}} P(D \mid h)
$$

- ML here: maximum likelihood, not machine learning
- ML can be computed whatever the priors are: it ignores them. it asks which hypothesis explains the data best. MAP asks which is most probable
- equal priors: the same choice, always. unequal priors: can differ, need not

### Where they differ: what caused the fire
- a building had a fire, one of two causes, no other. $h_1$ short circuit, prior 0.8. $h_2$ gas explosion, prior 0.2. chance of a fire: 0.30 given a short circuit, 0.95 given an explosion. $D$: there was a fire
- question before the answer and the figure: which cause does each rule pick?

| | $h_1$ | $h_2$ |
| --- | --- | --- |
| prior | 0.8 | 0.2 |
| likelihood | 0.30 | 0.95 |
| product | 0.24 | 0.19 |

- ML: the explosion, $0.95 > 0.30$. MAP: the short circuit, $0.24 > 0.19$
- posteriors: $0.24 + 0.19 = 0.43$. $\frac{24}{43} \approx 0.558$ and $\frac{19}{43} \approx 0.442$
- `mapml`: one block per cause, width the prior, height the likelihood, so area is the product. ML picks the tallest block. MAP picks the block with the largest area
- why: a fire is about 3.2 times as likely with an explosion ($0.95 / 0.30$), but a short circuit is 4 times as common ($0.8 / 0.2$). 4 beats 3.2
- with equal priors of 0.5: products 0.15 and 0.475, both rules pick the explosion

### Where they agree with unequal priors
- "offer" at a prior of 0.3: ML spam, $0.8 > 0.1$. MAP spam, $0.24 > 0.07$
- same filter at a prior of 1 percent: ML still spam. MAP not spam, $0.008 < 0.099$. the demo setting above
- rash: ML measles, 0.95. MAP measles, $0.095 > 0.072$
- Naive Bayes uses the MAP rule, with classes as the hypotheses (link: Naive Bayes classifier)
- maximum likelihood is also a way to choose a model's weights: those that make the observed labels most likely (link)

### What the Bayesian way of learning brings
- prior knowledge combined with the data. two things needed: a prior for each hypothesis, and for each hypothesis a distribution over the data, which gives $P(D \mid h)$
- a new case can be classified by several hypotheses together, each prediction weighted by its posterior

## Deeper (optional, closed by default): weighing all the hypotheses
- three candidate models, the only ones, posteriors 0.4, 0.3, 0.3. each gives a definite class for a new email: first says spam, other two say not spam
- MAP alone, the first model: spam. weighted by posteriors: spam 0.4, not spam $0.3 + 0.3 = 0.6$. so not spam
- the most probable hypothesis need not give the most probable class

## Where this leads
- these are the words of the Naive Bayes classifier. uses: spam filtering, sentiment analysis (is a review positive or negative), sorting documents into categories, medical diagnosis. introduced with conditional independence (link), built in the Naive Bayes post (link)

## One theorem, many letters (keep the table to these two columns)

| Form | The posterior |
| --- | --- |
| week 3 | $P(A_i \mid B)$ |
| the proof, managers | $P(E_i \mid A)$ |
| flagged email | $P(B^c \mid A)$ |
| four names | $P(H \mid E)$ |
| training data | $P(h \mid D)$ |
| classes | $P(C_i \mid X)$ |
| features | $P(Y \mid X_1, \dots, X_n)$ |

- week 3: the law of total probability and its letters. the proof: Bayes' theorem post. managers and flagged email: word problems post
- letters that change role: $E$ a hypothesis in the proof, the evidence here. $B$ the evidence in week 3, the hypothesis "spam" in the flagged email problem, with $A$, "flagged", as evidence. $D$ "defective" or "ill" in the word problems, the training data here
- read by role: in a posterior, before the bar the hypothesis, after the bar the evidence
- last row: the form of conditional independence and Naive Bayes (links). $Y$ the class, one class written $Y = y_k$. $X_1, \dots, X_n$ the separate features making up $X$

## Symbols (table of two columns: the symbol, then how to say it and what it means)
- $H$, "H": the hypothesis. $H_1, \dots, H_n$ the competing ones
- $E$, "E": the evidence, what was observed
- $P(H)$, "probability of H": prior
- $P(E \mid H)$, "probability of E given H": likelihood
- $P(H \mid E)$, "probability of H given E": posterior
- $P(E)$, "probability of E": evidence probability, normalising constant
- $h$, $D$, "h", "D": one candidate model, the training data
- $\propto$, "is proportional to": equal up to one common factor
- $\mathcal{H}$, "script H": the set of candidate hypotheses
- $\arg\max$, "arg max": the candidate at which the expression is largest
- $h_{MAP}$, "h MAP": candidate with the largest posterior
- $h_{ML}$, "h ML": candidate with the largest likelihood
- $C_i$, $X$, "C i", "X": a class, the feature vector of one case

## To remember
- prior: before the evidence. likelihood: how probable the evidence is if the hypothesis is true. posterior: after the evidence. evidence probability: over all hypotheses, the same for each
- posterior: probability that the hypothesis is right, given the evidence. likelihood: the reverse conditional
- likelihoods of different hypotheses need not add to 1. posteriors do, for mutually exclusive hypotheses that cover the evidence, because $P(E)$ is the sum of the tops
- class as hypothesis: prior is the base rate. a small one can keep the posterior small even when the evidence points strongly
- "offer": prior 0.3, posterior $\frac{24}{31} \approx 0.774$
- $P(h \mid D) \propto P(D \mid h)\,P(h)$: compare the tops
- MAP: largest likelihood times prior. ML: largest likelihood. same choice when all priors are equal, can differ otherwise

## Test yourself
1. 20 percent of emails are spam, 50 percent of spam contains "free", 5 percent of other emails do. chance that an email with "free" is spam? -> tops $0.5 \times 0.2 = 0.1$ and $0.05 \times 0.8 = 0.04$. $P(\text{free}) = 0.14$. $\frac{0.1}{0.14} = \frac57 \approx 0.714$
2. managers example (link: word problems): $H$ "Z becomes manager", $E$ "the bonus scheme is introduced". name prior, likelihood, evidence probability, posterior, with values. give the question its data: X, Y, Z appointed with chances $\frac49$, $\frac29$, $\frac13$. bonus with chance $\frac{3}{10}$, $\frac12$, $\frac45$ under each -> prior $\frac13$, likelihood $\frac45$, evidence probability $\frac{23}{45}$, posterior $\frac{12}{23} \approx 0.522$. in that post's letters $P(E_3)$, $P(A \mid E_3)$, $P(A)$, $P(E_3 \mid A)$
3. find the error: "The likelihoods $P(\text{offer} \mid \text{spam}) = 0.8$ and $P(\text{offer} \mid \text{not spam}) = 0.1$ add to 0.9, not 1, so one of them is wrong." -> neither is wrong. shares of different groups, no reason to add to 1. one group adds to 1: of spam, 80 percent with "offer", 20 without. posteriors $\frac{24}{31}$, $\frac{7}{31}$ add to 1 too
4. three classes, priors 0.5, 0.3, 0.2, likelihoods 0.1, 0.4, 0.3. most probable class without $P(E)$? then its posterior -> tops 0.05, 0.12, 0.06, the second. $P(E) = 0.23$, $\frac{0.12}{0.23} = \frac{12}{23} \approx 0.522$
5. binary channel (link): $P(\text{1 sent} \mid \text{1 received})$ is $0.95 \times 0.4$ over $0.44$. which is the prior, the likelihood, the evidence probability? -> hypothesis "1 sent", evidence "1 received". prior 0.4, likelihood $P(\text{1 received} \mid \text{1 sent}) = 0.95$, evidence probability 0.44. posterior $\frac{0.38}{0.44} \approx 0.864$
6. three candidate hypotheses, priors 0.6, 0.3, 0.1, likelihoods of the data 0.2, 0.5, 0.7. which is the ML hypothesis, which the MAP? what if the priors were equal? -> ML the third, 0.7. products 0.12, 0.15, 0.07, MAP the second, posterior $\frac{0.15}{0.34} \approx 0.441$. equal priors: MAP is the third too
7. draw from memory the three bars of the spam calculation, for a prior of 0.5 and likelihoods 0.99 and 0.05, numbers on each -> prior 0.5 and 0.5. times likelihoods 0.495 and 0.025, together 0.52 of the bar. divided by 0.52: spam $\frac{99}{104} \approx 0.952$, not spam $\frac{5}{104} \approx 0.048$

## Figures and demo, where they help
- `parts`: with the four names. `rowcol`: with posterior or likelihood. `emails`: after the reader's try at the "offer" question. `update`: after its answer. demo `filter`: after `update`, with the 1 percent question before it. `mapml`: with the fire, after the question of which cause each rule picks
