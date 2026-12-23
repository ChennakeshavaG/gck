# Facts for "Conditional probability on a table of counts: loan defaults by age"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- a question with "given" in it, turned into notation. one count, 27,368 people, three different probabilities: over everyone, over a row, over a column

## Links (full addresses, use each once or more)
- confusion matrix, recall: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- precision: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- categorical data: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- frequency table of one variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- sample space, event, intersection, complement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- classical and empirical probability, relative frequency, complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent and dependent events, the product test: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- conditional probability, the formula, reduced sample space, the `WHERE` clause: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/
- same four steps on a Venn diagram, examples 2 and 3: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/

## Examples other pages rely on, keep the letters and numbers
- the loan table is example 1 of the week. examples 2 and 3 are in the Venn regions post, which calls this one "example 1". say "example 1" once here
- the method as four steps, in the order below: later posts refer back to them
- a cell over the grand total is a relative frequency: a later post links here for that term
- $A$ "does not default", $B$ "is middle-aged", from the first use to the end

## What problem this solves
- counted data often comes as a table. a confusion matrix counts a model's answers by true class and predicted class (link). the model's scores are shares of one row or one column. each such share is a conditional probability
- reminder (link: conditional probability): $P(B \mid A)$, "B given A", chance of $B$ once $A$ is known to have happened, for $P(A) > 0$:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)}
$$

- top: chance of both, $A \cap B$ is the outcomes in both events (link: sample spaces and events). bottom: chance of the event after the bar, the condition
- the condition known: the sample space $S$ shrinks to the outcomes inside it
- on a table of counts, most of the work is choosing the total to divide by

## Four steps for a question with "given". Figure `method`
- example 1: a table counts 46,687 people who took a loan, by age group and by whether they defaulted. to default: to fail to repay the loan as agreed
- two questions:
  - (a) the probability that a person will not default on the loan, given he or she is middle-aged
  - (b) the probability that a person is middle-aged, given he or she has not defaulted on the loan
- the steps:
  1. find the condition. words such as "given" or "if" mark it. "given he or she is middle-aged" means "if the person is middle-aged"
  2. name each event in words, give it a letter
  3. write the question in notation, the condition after the bar
  4. use the formula
- `method`: part (a) in the four steps. a box follows the condition: words of the question, its event, the place after the bar, the bottom of the formula
- step 3 is where most of the work is done. once $P(A \mid B)$ is written, the formula says which two probabilities to find. the rest is reading a table
- common slip at step 3: $P(A \cap B)$ written for "not defaulting, given middle-aged". $P(A \cap B)$ is the chance of being both, among everyone. "given" asks for a share of the middle-aged only. the two numbers differ: about 0.59 and 0.85, worked below

## The loan table, a contingency table. Figure `loans`
- `loans`: the table. age groups down the side, "defaulted on the loan?" no and yes across. row totals, column totals, grand total in the corner
- the counts:

| Age group | No default | Defaulted | Total |
| --- | --- | --- | --- |
| Young | 10503 | 3586 | 14089 |
| Middle-aged | 27368 | 4851 | 32219 |
| Senior citizens | 259 | 120 | 379 |
| Total | 38130 | 8557 | 46687 |

(the figure shows this table: no second copy needed in the post)

- how to read a cell: people with one age group and one answer. of the 14,089 young, 10,503 did not default, 3,586 did
- counts by age group alone: three numbers adding to 46,687, a frequency table of one variable (link: the mean). says how many are middle-aged, nothing about how many of them defaulted
- **contingency table**: a table of counts of two categorical variables, one along the rows, one along the columns. each cell counts the cases with one value of each. categorical variable: records a category, such as an age group or a yes or no answer (link: types of data)
- totals at the edges, adding up both ways:

$$
\begin{aligned}
10503 + 27368 + 259 &= 38130 \\
3586 + 4851 + 120 &= 8557 \\
38130 + 8557 &= 46687 \\
14089 + 32219 + 379 &= 46687
\end{aligned}
$$

- as a database query, without the totals:

```sql
SELECT age_group, defaulted, COUNT(*)
FROM loans
GROUP BY age_group, defaulted;
```

- a condition keeps the records of one row or one column of the table: a `WHERE` clause (link: conditional probability)
- why conditional probability is needed here: age and default are linked. share who defaulted differs by age group: young 0.2545, middle-aged 0.1506, senior citizens 0.3166. so learning the age changes the chance of default. dependent (link: independent events)

## Naming the events
- $A$: the person does not default on the loan. $B$: the person is middle-aged
- part (a): condition "middle-aged", so $P(A \mid B)$. part (b): condition "has not defaulted", so $P(B \mid A)$
- letters are a free choice. swapped, $A$ middle-aged and $B$ not defaulting: part (a) is $P(B \mid A)$, part (b) is $P(A \mid B)$. just as correct, same two numbers, since each question's condition is the same event under any letter
- trouble: mixing two namings, the question in one and a value such as $P(A)$ from the other
- with the letters here: $P(A)$ is not defaulting, 38,130 over everyone. part (b) needs it. with the letters swapped: $P(A)$ is being middle-aged, 32,219 over everyone. each right for its own naming
- 38,130 includes the young and the senior citizens too, as it should: not defaulting is an event about the loan, whatever the age
- so: events named in words first, one naming to the end

## The chance of both: divide by everyone. Figure `totals`
- a person picked at random from all 46,687, each equally likely. $P(A \cap B)$: chance of being both middle-aged and not defaulting
- count of such people: the cell where the middle-aged row meets the no column, 27,368. a count becomes a probability only over a total
- question for the reader, before the figure: which total goes under 27,368 for the chance of both? grand total 46,687, middle-aged total 32,219, or no-default total 38,130?
- `totals`: the table three times, 27,368 in each. the box is the group the share is taken of, its total is the bottom. 1, whole table, 0.5862. 2, middle-aged row, 0.8494. 3, no column, 0.7178
- answer: 46,687. neither event is known to have happened, the person is picked from the whole table, so the chance of both is a share of everyone

$$
\begin{aligned}
P(A \cap B) &= \frac{27368}{46687} \\
&= 0.5862 \approx 0.59
\end{aligned}
$$

- all people equally likely to be picked: a classical probability, favourable outcomes over all outcomes (link: three definitions). read as a rate from past data: the same fraction is a **relative frequency**, an empirical probability, an estimate for the next borrower. same arithmetic
- over 32,219: only the middle-aged counted, share of them who did not default, part (a). over 38,130: only those who did not default counted, part (b)
- check before dividing: a probability is between 0 and 1. here the count is smaller than its total, so zero point something. closer: 27,368 is a little over half of 46,687, so a little over 0.5

## Part (a): not defaulting, given middle-aged
- asked: $P(A \mid B)$. bottom: $P(B)$, chance of being middle-aged

$$
\begin{aligned}
P(B) &= \frac{32219}{46687} = 0.6901 \\
P(A \mid B) &= \frac{P(A \cap B)}{P(B)} \\
&= \frac{27368/46687}{32219/46687} \\
&= \frac{27368}{32219} \\
&= 0.8494 \approx 0.85
\end{aligned}
$$

- the two 46,687s cancel, a count over a count is left: of 32,219 middle-aged people, 27,368 did not default
- the reduced sample space (link: conditional probability) read off a table: the middle-aged row is the whole, the answer is the share of that row in the no column. panel 2 of `totals`
- rounding: with the probabilities rounded first, $0.59 / 0.69 = 0.855$, which rounds to 0.86. from the counts 0.8494, which rounds to 0.85, the right value. divide the counts, round once, at the end

## Part (b): middle-aged, given not defaulting. Figure `shares`
- the question turned round. condition "has not defaulted", asked $P(B \mid A)$, bottom $P(A)$

$$
\begin{aligned}
P(A) &= \frac{38130}{46687} \\
&= 0.8167 \approx 0.82 \\
P(B \mid A) &= \frac{P(A \cap B)}{P(A)} \\
&= \frac{27368}{38130} \\
&= 0.7178 \approx 0.72
\end{aligned}
$$

- of 38,130 people with no default, 27,368 are middle-aged. reduced sample space: the no column, panel 3 of `totals`
- $\frac{27368}{38130}$: easily written by mistake for the chance of both. it is the answer to part (b)
- both parts: same top $P(A \cap B)$, different bottom
- question for the reader, before the figure: of which group are the 27,368 the largest share: everyone, the middle-aged, or those with no default?
- `shares`: three bars on one scale, everyone 46,687, middle-aged 32,219, no default 38,130. the same 27,368 outlined in each, same length. smaller whole, larger share: 0.5862, 0.8494, 0.7178
- answer: the middle-aged, the smallest whole
- in general $P(A \mid B) \ne P(B \mid A)$. both defined, equal only when $P(A) = P(B)$, or when $P(A \cap B) = 0$, both then 0
- recall and precision, such a pair, for one class called positive. recall: share of the truly positive cases that the model calls positive (link). precision: share of the cases called positive that really are positive (link). same cell of the confusion matrix, the true positives, over two different totals
- both parts in one place:

| Probability | From the counts | Value |
| --- | --- | --- |
| $P(A \cap B)$ | $\dfrac{27368}{46687}$ | 0.59 |
| $P(B)$ | $\dfrac{32219}{46687}$ | 0.69 |
| (a) $P(A \mid B)$ | $\dfrac{27368}{32219}$ | 0.85 |
| $P(A)$ | $\dfrac{38130}{46687}$ | 0.82 |
| (b) $P(B \mid A)$ | $\dfrac{27368}{38130}$ | 0.72 |

- (a): chance of both over $P(B)$. (b): chance of both over $P(A)$

## Other questions the same table answers. Demo `condition-table`
- any number of questions can be set on such a table, same four steps
- two for the reader to try, answers in a closed aside labelled Answers:
  1. a person defaults, given he or she is middle-aged -> condition middle-aged, its row is the sample space. 4,851 of 32,219: $\frac{4851}{32219} = 0.1506$
  2. a person does not default, given he or she is a senior citizen -> condition senior citizen, its row is the sample space. 259 of 379: $\frac{259}{379} = 0.6834$
- first answer and part (a) add to 1: $0.1506 = 1 - 0.8494$. inside the middle-aged row every person either defaulted or did not. $A^c$, "defaults", the complement of $A$. complement rule (link: three definitions) inside a condition, for $P(B) > 0$:

$$
P(A^c \mid B) = 1 - P(A \mid B)
$$

- same condition on both sides. a conditional probability is an ordinary probability on the smaller sample space, so the rules of probability apply to it (link: conditional probability)
- demo `condition-table`: the loan table, live. tap an age group's row, or the no or yes heading, to make it the condition. tap it again, or the total row, for everyone. under the table each cell left is divided twice: by the condition's total, and by all 46,687, the chance of both
- starts on the middle-aged row, its no cell shows 0.8494
- to try: predict what the same cell shows with the no heading as the condition, then tap it
- after the demo: the cell keeps its count 27,368, only the bottom changes, 0.8494 given middle-aged, 0.7178 given no default. right-hand numbers, the chance of both, never change for a cell: always over 46,687

## Next
- same four steps when a problem gives probabilities on a Venn diagram, no counts: examples 2 and 3 (link: Venn regions)

## Symbols
- $A \cap B$, "A and B": both happen. here middle-aged and no default
- $P(A \mid B)$, "probability of A given B": chance of $A$ once $B$ is known. here no default, given middle-aged
- $P(B \mid A)$, "probability of B given A": here middle-aged, given no default
- $A^c$, "A complement" or "not A": here the person defaults

## To remember
- condition first, from "given" or "if". events named in words. question in notation, condition after the bar. then the formula
- a cell over the grand total: chance of both. a cell over its row total or column total: a conditional probability, that row or column the condition
- "given" is not "and": $P(A \mid B)$ and $P(A \cap B)$ take the same count 27,368 over different totals
- $P(A \mid B)$ and $P(B \mid A)$: same top $P(A \cap B)$, different bottoms, usually different. here 0.85 and 0.72
- letters a free choice, one naming through a problem
- divide counts, round only at the end
- complement rule inside a condition: $P(A^c \mid B) = 1 - P(A \mid B)$

## Test yourself
1. from the loan table: the probability that a person who defaulted is young, and the probability that a young person defaulted. which total does each divide by? -> first: condition "defaulted", yes column total, $\frac{3586}{8557} = 0.4191$. second: condition "young", young row total, $\frac{3586}{14089} = 0.2545$. same cell, different totals
2. find the error: "The probability that a person is middle-aged and did not default is $\frac{27368}{32219} = 0.85$, because the question is about the middle-aged." -> "and": the chance of both, a share of everyone, $\frac{27368}{46687} = 0.59$. over 32,219 answers another question, not defaulting given middle-aged
3. chance of both or conditional? which total? work it out. (i) of the senior citizens, what share defaulted? (ii) a person is drawn from everyone: how likely a senior citizen who defaulted? (iii) if a person defaulted, how likely a senior citizen? -> (i) conditional, given senior citizen, row total, $\frac{120}{379} = 0.3166$. (ii) chance of both, grand total, $\frac{120}{46687} = 0.0026$. (iii) conditional, given defaulted, yes column total, $\frac{120}{8557} = 0.0140$
4. are "does not default" and "is middle-aged" independent? compare $P(A \cap B)$ with $P(A)\,P(B)$ (link: independent events) -> $P(A)\,P(B) = 0.8167 \times 0.6901 = 0.5636$, $P(A \cap B) = 0.5862$. different, so dependent. also $P(A \mid B) = 0.8494$ above $P(A) = 0.8167$: being middle-aged raises the chance of not defaulting
5. build a contingency table of 100 loans, young or not young by defaulted or not, where knowing whether a person is young does not change the chance of default -> one answer: young 40, 10 defaulted, 30 did not. not young 60, 15 defaulted, 45 did not. $\frac{25}{100} = 0.25$ of all defaulted, $\frac{10}{40} = 0.25$ of the young, $\frac{15}{60} = 0.25$ of the rest. any table whose two rows have the same share of defaults works
6. from memory, draw the loan table with its totals. box the sample space for part (b), write its fraction beside it -> young 10503, 3586, total 14089. middle-aged 27368, 4851, total 32219. senior citizens 259, 120, total 379. column totals 38130 and 8557, grand total 46687. box round the no column, 38,130 people. part (b) $\frac{27368}{38130} = 0.7178$

## Figures and demo, where they help
- `method`: after the four steps. `loans`: start of the table section. `totals`: after the question on the three totals. `shares`: after the question on the largest share. demo `condition-table`: after the complement rule, before the closing facts on it
