# Facts for "Why Naive Bayes assumes conditional independence: counting the parameters"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- how many probabilities a classifier with n yes-or-no features has to learn, with and without the Naive Bayes assumption: 2n + 1 against 2(2^n - 1) + 1. why that decides whether they can be learned at all. what the assumption costs. plain text, no TeX

## Links (full addresses, use each once or more)
- feature, a column recorded about every case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- Naive Bayes in a list of classifiers. redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- parameter, a number learned in training: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- multiplication rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- Bayes' theorem, statement and proof: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- Bayes' theorem on worked examples, managers, flu and measles: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/
- prior, likelihood, posterior, evidence, joint probability, normalising constant: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- Bayes from counts, 14 days of weather and play, the mostly empty grid of 36 combinations: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- conditional independence, thunder and lightning, proof of the product, house length and area: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- the classifier run in full on 24 emails, how it picks a class: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- a count of 0, and its fix: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/
- text, every word a possible feature: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/

## What other pages rely on, keep
- defined here: Naive Bayes classifier, why "naive", **joint distribution**, the parameter count
- features $X_1, \dots, X_n$ and class $Y$, each 0 or 1

## What problem this solves
- Naive Bayes classifier: behind many spam filters. learns from emails already marked spam or not, then names the class of a new email
- rests on two things: Bayes' theorem, and one assumption, features conditionally independent given the class
- why assume it: count the probabilities the classifier has to learn. without it, the count more than doubles with every feature added. with it, each feature adds two

## Bayes' theorem, a short reminder (taught already, keep brief)
- a statement of the theorem is its conditions as well as its formula
- conditions: $E_1, \dots, E_n$ mutually exclusive (no two can happen together), each $P(E_i) > 0$. $A$ an event with $P(A) > 0$, inside their union, $A \subseteq E_1 \cup \dots \cup E_n$. then for each $i$:

$$
\begin{aligned}
&P(E_i \mid A) \\
&\quad = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{j=1}^{n} P(A \mid E_j)\,P(E_j)}
\end{aligned}
$$

- numerator: $P(A \cap E_i)$, by the multiplication rule (link). denominator: $P(A)$, by the law of total probability (link). so the theorem is the definition of $P(E_i \mid A)$ written out (link: proof)
- worked already on managers, on flu and measles (link), on 14 days of weather and play (link)
- names of the parts (link): prior, chance of a hypothesis before the evidence. likelihood, chance of the evidence if the hypothesis is true. posterior, chance of the hypothesis after the evidence. evidence, the denominator
- in a classifier: hypotheses are the classes. mutually exclusive, cover every case, so the posteriors of the classes add to 1
- denominator $P(X)$, $X$ all the features together: same for every class. only scales the numerators so that they add to 1. name: normalising constant
- letter $n$ here counts the events $E_i$. everywhere below it counts the features

## Conditional independence, a short reminder (link)
- $X$ conditionally independent of $Y$ given $Z$: once $Z$ is known, $Y$ adds nothing about $X$. comma inside a probability means "and"

$$
P(X \mid Y, Z) = P(X \mid Z)
$$

- thunder: once lightning is known, rain says nothing more about thunder

$$
\begin{aligned}
&P(\text{Thunder} \mid \text{Rain}, \text{Lightning}) \\
&\quad = P(\text{Thunder} \mid \text{Lightning})
\end{aligned}
$$

- the result a classifier uses, proved in the linked post. condition: given the class $Y$, each of $X_1, \dots, X_n$ is conditionally independent of the others taken together

$$
\begin{aligned}
&P(X_1, \dots, X_n \mid Y) \\
&\qquad = \prod_{j=1}^{n} P(X_j \mid Y)
\end{aligned}
$$

- $\prod$, the product sign: multiply the factors $P(X_1 \mid Y)$ to $P(X_n \mid Y)$
- the only form of the assumption the classifier uses
- letters change jobs: $Y$ was the thing dropped in the definition, here $Y$ is the class, the condition kept

## The Naive Bayes classifier
- task: features of a new row seen, name its class. Bayes' theorem with the class as hypothesis, the features as evidence:

$$
\begin{aligned}
&P(Y \mid X_1, \dots, X_n) \\
&\quad = \frac{P(X_1, \dots, X_n \mid Y)\,P(Y)}{P(X_1, \dots, X_n)}
\end{aligned}
$$

- $Y$ the class. $P(Y)$ its prior. $X_1, \dots, X_n$ the $n$ features of the row
- likelihood $P(X_1, \dots, X_n \mid Y)$: the **joint distribution** of the features in the class. a probability for every combination of their values. a joint probability (link: prior, likelihood) is the chance of several things together, this is one for every combination
- **Naive Bayes classifier**: Bayes' theorem used this way, features assumed conditionally independent given the class, joint distribution replaced by the product:

$$
\begin{aligned}
&P(Y \mid X_1, \dots, X_n) \\
&\quad = \frac{P(Y) \prod_{j=1}^{n} P(X_j \mid Y)}{P(X_1, \dots, X_n)}
\end{aligned}
$$

- example: spam filter, two features, email contains "Dear", email contains "Friend". Naive Bayes takes two numbers, each counted on its own:

$$
\begin{aligned}
&P(\text{Dear}, \text{Friend} \mid \text{spam}) \\
&\quad = P(\text{Dear} \mid \text{spam}) \\
&\qquad \times P(\text{Friend} \mid \text{spam})
\end{aligned}
$$

- a filter that counts $P(\text{Dear}, \text{Friend} \mid \text{spam})$ directly, the share of spam emails holding both words: not Naive Bayes. Bayes' theorem with no assumption
- how it picks a class, the steps of using it: next post (link)
- "naive": the assumption is seldom true. in real mail "Dear" and "Friend" often come together as a greeting, so within one class an email with one is more likely to hold the other
- still often classifies well: choosing a class needs only which class scores highest, not exact probabilities

## Setting up the count
- $n$ features and a class, each 0 or 1: a yes-or-no column, such as "contains Dear". every count below holds for this case only
- question: how many numbers describe $P(X_1, \dots, X_n \mid Y)$ and $P(Y)$
- each such number is a **parameter**, a number the model learns in training (link). here every parameter is a probability counted from the training data
- usual reason given for the assumption: fewer parameters, model cheaper to train, store and run, less complexity and computing time. the count says by how much
- question for the reader, before any figure: count the numbers for three features, first without the assumption, then with it

## Without the assumption. Figure `full`
- `full`: four steps for $n = 3$. 8 cells for one class, 7 stored, 14 for two classes, 15 with the prior. each cell one probability. from step 2 a filled cell is a number to learn, a dashed cell is 1 minus the rest of its row. accent colour marks what each step adds
- three yes-or-no features: $2 \times 2 \times 2 = 8$ combinations of values. $n$ features: $2^n$. number of combinations, before anything is taken off
- each class needs a probability for each combination, the whole joint distribution
- they add to 1, so one is 1 minus the sum of the others, not learned: $2^n - 1$ per class
- each class has its own table: two classes, $2(2^n - 1)$
- prior adds one number, $P(Y = 1)$. one only, though $Y$ takes two values: $P(Y = 0) = 1 - P(Y = 1)$

$$
2(2^n - 1) + 1 = 2^{n+1} - 1
$$

- why the two sides agree, by algebra: $2 \cdot 2^n - 2 + 1$
- right side as a check by a second count: $n$ features and the class are $n + 1$ yes-or-no variables, $2^{n+1}$ combinations, $2^{n+1} - 1$ free probabilities. the two class tables and the prior together say exactly what one table of all $n + 1$ variables says
- for $n = 3$: $2 \times 7 + 1 = 15$, and $2^4 - 1 = 15$
- in code: table for one class is a lookup map keyed on the features' bit pattern, such as `011`. $2^n$ keys, one probability each, one of them computable from the rest

## Why one is taken off. Figure `lastcell`
- probabilities of all combinations in one class's table add to 1, the total probability. all but one known, the last follows
- `lastcell`: two features, one class, four combinations. stored: 00 is 0.4, 01 is 0.3, 10 is 0.2. sum 0.9. so 11 is $1 - 0.9 = 0.1$
- fourth probability carries nothing the other three do not, so not a parameter
- does the $-1$ belong to $Y$ or to the $X$'s: the $-1$ inside $2^n - 1$ belongs to the combinations of the features, taken once in each class's table. the class has its own $-1$, inside the prior: of $P(Y = 0)$ and $P(Y = 1)$ only one is learned, so the prior adds 1, not 2

## With the assumption. Figure `naive`
- `naive`: same three features, same kind of cells, five steps: 2 cells for one feature in one class, 1 stored, 3 for the class, 6 for two classes, 7 with the prior. a pair of cells per feature per class, one of each pair dashed
- classifier needs each factor $P(X_j \mid Y)$ and the prior, nothing else
- one factor in one class: two probabilities, for $X_j = 0$ and $X_j = 1$, add to 1:

$$
\begin{aligned}
&P(X_j = 1 \mid Y) \\
&\qquad = 1 - P(X_j = 0 \mid Y)
\end{aligned}
$$

- so one number per feature per class: $n$ for a class, $2n$ for both, 1 more for the prior

$$
2n + 1
$$

- three features: 7 against 15

## How fast the two counts grow. Figure `growth`
- `growth`: numbers to learn for $n = 1, 2, 3, 4$, one small cell per number. without 3, 7, 15, 31. with 3, 5, 7, 9

| Features | Without | With |
| --- | --- | --- |
| 1 | 3 | 3 |
| 2 | 7 | 5 |
| 3 | 15 | 7 |
| 10 | 2,047 | 21 |
| 30 | 2,147,483,647 | 61 |

- one feature: equal. no other feature to be independent of, so the assumption changes nothing
- each added feature: first count doubles and adds 1 (3 to 7, 7 to 15, 15 to 31). second grows by 2
- spam filter with a yes-or-no feature for each of 30 words: more than two billion probabilities against 61. real filters use thousands of words

## The larger gain: the numbers can be learned at all
- speed is a real gain. larger one: the probabilities can be estimated from the data there is
- each probability is a share of training rows, such as the share of spam emails that fall in one cell
- seen before as a grid (link: table of counts): four weather features, 36 combinations, 14 days fill 14 cells, 22 empty
- without the assumption, 30 features: $2^{30} = 1{,}073{,}741{,}824$ cells per class, over a billion. each email fills one cell, so a million emails leave more than 99.9% of a class's cells empty, each with an estimated probability of 0 when counted directly. many of the others hold only a few emails, too few for a share to mean much
- with the assumption: each feature's number in a class is a share over all the emails of that class. the prior is a share over all the emails. so one email helps every feature's number in its own class, and the prior
- small case, the spam filter of the next post (link): 24 training emails, one word each. no email holds both "Dear" and "Friend", so a new email with both falls in a cell empty in both classes. counted directly, likelihood 0 in both classes, no decision. product of one count per word still scores it (working in the linked post, not here)
- condition on that example: the cell is empty because each email was made with one word, not because 24 emails are too few for 4 cells. it stands in for the empty cells of a large table
- a product can still be 0, when one word never appears in a class. problem and fix (link: zero count)

## What the assumption costs. Figure `twice`
- assumption wrong whenever features go together within a class
- extreme case, a redundant feature: can be worked out from others (link: supervised learning). house example (link: conditional independence): area is length times breadth. Naive Bayes multiplies one factor per feature, so evidence about size is counted twice
- `twice`: prior 0.5 for each class. one feature found in 80% of spam and 20% of normal mail. recorded once, then twice under two names
- once: spam $0.5 \times 0.8 = 0.40$, normal $0.5 \times 0.2 = 0.10$, $P(\text{spam}) = \frac{0.40}{0.50} = 0.80$
- twice: spam $0.5 \times 0.8^2 = 0.32$, normal $0.5 \times 0.2^2 = 0.02$, $P(\text{spam}) = \frac{0.32}{0.34} \approx 0.94$
- a copy says nothing new, so the correct posterior stays 0.80. the product gives 0.94. spam wins both times
- when features that agree go together, their shared evidence is counted more than once, which often pushes the posteriors too close to 0 or 1. so the printed probabilities are often too confident
- ranking of the classes usually stays right. classification uses only the ranking: which class is more likely, not by how much
- not always. the ranking can change when the doubled evidence outweighs something that points the other way, another feature or the prior
- deeper, a case where it changes: priors 0.5. feature $A$ in 80% of spam, 20% of normal. feature $B$, points to normal, in 10% of spam, 60% of normal. $A$ and $B$ conditionally independent given the class. an email with both. $A$ once: spam $0.5 \times 0.8 \times 0.1 = 0.04$, normal $0.5 \times 0.2 \times 0.6 = 0.06$, normal wins, correct. $A$ recorded twice: spam $0.5 \times 0.8^2 \times 0.1 = 0.032$, normal $0.5 \times 0.2^2 \times 0.6 = 0.012$, spam wins, wrong
- so: usually classifies well, not always

## Deeper: more than two values, more than two classes
- same reasoning, needed for one of the questions below. $K$ classes, $n$ features, each with $m$ values
- without: $K(m^n - 1) + (K - 1)$. each class's table has $m^n$ combinations, one worked out. the prior has $K$ values, one worked out
- with: $K n (m - 1) + (K - 1)$. each factor has $m$ values, one worked out
- $K = 2$, $m = 2$ gives back $2(2^n - 1) + 1$ and $2n + 1$

## Symbols
- $Y$: "Y", the class, 0 or 1
- $X_j$: "X j", feature number $j$, 0 or 1. $n$: "n", how many features
- $P(Y)$: "P of Y", the prior
- $P(X_j \mid Y)$: "P of X j given Y", one factor, the chance of a feature's value within a class
- $P(X_1, \dots, X_n \mid Y)$: "P of X 1 to X n given Y", the joint distribution of the features in a class
- $\prod_{j=1}^{n}$: "product over j from 1 to n", multiply the $n$ factors
- $2^n$: "2 to the n", number of combinations of $n$ yes-or-no features

## What to remember
- Naive Bayes: Bayes' theorem, class as hypothesis, features as evidence, features assumed conditionally independent given the class, so one factor $P(X_j \mid Y)$ per feature
- "naive": assumption seldom true, classifier often works anyway
- yes-or-no features and class: $2(2^n - 1) + 1$ without, $2n + 1$ with
- $2^n$ combinations. one off because a table adds to 1. the $+1$ is the prior $P(Y = 1)$
- larger gain: full table has far more cells than there is data. with the assumption every number is counted over a whole class, or over all the data for the prior
- cost: features that go together counted more than once, probabilities often too confident, chosen class usually still right

## Test yourself (questions with answers)
1. five yes-or-no features, yes-or-no class. parameters without and with. Answer: $2(2^5 - 1) + 1 = 2 \times 31 + 1 = 63$. $2 \times 5 + 1 = 11$
2. find the error: "The class takes two values, 0 and 1, so the prior needs two numbers, and the count without the assumption is $2(2^n - 1) + 2$." Answer: $P(Y = 0) = 1 - P(Y = 1)$, prior adds one number, $2(2^n - 1) + 1$
3. two features, each with three values (never, once, often), class yes or no. count both ways. Answer: without, $3 \times 3 = 9$ combinations, 8 free per class, 16 for both, 1 prior: 17. with, 2 free per feature per class, 4 per class, 8 for both, 1 prior: 9
4. under the assumption, $P(X_1 = 1 \mid Y = 1) = 0.3$, $P(X_2 = 1 \mid Y = 1) = 0.6$. find $P(X_1 = 1, X_2 = 0 \mid Y = 1)$. Answer: $P(X_2 = 0 \mid Y = 1) = 1 - 0.6 = 0.4$, product $0.3 \times 0.4 = 0.12$
5. 20 yes-or-no word features, 1,000 training emails. cells in the full table of one class. at least how many sure to be empty. parameters for Naive Bayes. Answer: $2^{20} = 1{,}048{,}576$ cells. each email of the class fills one cell, so at most 1,000 filled, at least $1{,}047{,}576$ empty. $2 \times 20 + 1 = 41$
6. draw the cells for two features from memory: full tables of both classes and the prior, then the Naive Bayes tables. mark cells worked out as 1 minus the rest, count both. Answer: full, four cells per class, one dashed, 3 + 3, prior's pair with one dashed, 1: 7. Naive Bayes, a pair per feature per class, one of each dashed, 2 + 2, prior 1: 5
