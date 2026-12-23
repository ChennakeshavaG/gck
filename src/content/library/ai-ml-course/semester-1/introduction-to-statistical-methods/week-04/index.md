---
title: "Week 4"
description: "Bayes' theorem: from the chance of an effect under each cause to the chance of each cause once the effect is seen; its machine learning names, a table of counts, and conditional independence."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

Last week built the tools this one needs: [conditional probability, the multiplication rule, and the law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/). This week has one main idea. Bayes' theorem takes the chance of an effect under each possible cause and turns it around, giving the chance of each cause once the effect is seen. The known numbers often point the wrong way: a spam filter knows how often a word turns up in spam, but it needs the chance of spam given the word. The week starts with the theorem and its proof, moves to word problems, then gives the names machine learning uses (prior, likelihood, posterior, evidence), then works the same theorem by counting from a table of past days. The last page is conditional independence, the assumption that lets the theorem work with many features. Read in order.

All of this feeds directly into [Week 5](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/), which builds the Naive Bayes classifier from this week's theorem and this week's assumption, then moves on to random variables.

## By the end of this week

- State Bayes' theorem with its conditions, say what each condition is for, and prove it
- Say how its conditions differ from those of total probability: the events must cover what was observed, and need not fill the sample space
- Tell $P(A \mid E_i)$ from $P(E_i \mid A)$
- Read a tree backwards: the answer is one leaf's share of all the leaves that end in what was observed
- Solve a word problem: name the events, write each number in notation, check the conditions, use the formula, check with counts of imagined cases
- Say why a rare cause can stay unlikely even when the evidence points at it, as with a positive test for a rare disease
- Name the prior, likelihood, posterior and evidence, and say why the posteriors add to 1 while the likelihoods need not
- Choose the most probable cause by comparing likelihood times prior, without the denominator
- Say what the MAP (maximum a posteriori) and the maximum likelihood choices are, when they agree, and give a case where they differ
- Count every piece of the theorem from a table, show that the answer is the share read off one row, and say when the theorem is still needed
- Define conditional independence; give two things that are dependent but conditionally independent given a third, and an example the other way round
- Derive the product rule for features given the class, and say why it leaves far fewer numbers to estimate

## If your class notes say something else

- The proof starts by writing $A$ as $A$ intersected with the union of the $E_i$. Class said "A union". The next step uses that intersection distributes over union. Class said it the other way round. [Bayes' theorem and its proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/)
- The slide uses $i$ both for the one event on top and for the sum underneath. Write the sum with $j$. [Bayes' theorem and its proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/)
- Managers, part (ii): the question is $P(E_1 \mid A)$, the chance that X was appointed given a bonus, which is 6/23. Class first read it as $P(A \mid E_1)$, which is the given 3/10. [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)
- Managers: the chance of a bonus is 23/45. Class first said "23 by 4". The slide calls the rule used there the addition theorem; it is the law of total probability. [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)
- A rash with flu has chance 0.08. Class said 0.8. [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)
- Fire in a building: the question leaves out the chance of a gas explosion. It is 0.2. [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)
- Aircraft locator: the slide stops at 0.42. The answers are (a) 1/15 = 0.067 and (b) 28/55 = 0.509. [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)
- Two firms: the question says W bids with chance 3/4, and the slide's solution uses 1/3. With 3/4 the answers are (a) 7/16 and (b) 3/7. The slide prints 11/18 and 9/11. [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/)
- $P(H \mid E)$ is the posterior. The first answer in class called it the likelihood, which is $P(E \mid H)$. [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)
- The 14 days: $P(\text{play} \mid \text{sunny})$ can be read straight off the sunny row, 3 of 5. Class first said it could not be read from the table. [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)
- Of the 9 days they played, 3 were sunny. Class said 5, which is all the sunny days. [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)
- In the 14-days problem the events summed over are play and no play, and sunny is what was observed. Class named the three weathers $E_1, E_2, E_3$. [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)
- "Prior" means only the chances of play and no play. The slide uses the word for all the past data. [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)
- Naive Bayes is a classifier. The slide says it solves classification and regression problems. [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/)
- Naive Bayes assumes that the features are conditionally independent given the class. Class said that the features are independent, and that $X_2$ and $Y$ are independent. Neither of those is assumed. [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/)

## For the exam

Counts below are from 13 past mid-semester papers (30 marks, closed book, any non-programmable calculator).

Total probability and Bayes' theorem appeared in 11 of the 13 papers, including three of the newest four, with 4.0 marks on average over all 13. That is the most of any topic in this subject.

### How the marks are given

- One key gives 2 for the events and given numbers written in notation, 2 for the total probability, 1 for the posterior. Another gives 1, 2 and 2. Either way, write the events and the given numbers first.
- Write that the events are mutually exclusive and exhaustive. That is always enough, though covering what was observed would do.

### Three or four causes with shares and rates

- 6 papers, 3 to 5 marks. Find one or more posteriors.
- In 2 of them, also "not produced by" one cause: 1 minus its posterior.

### Two causes (rare disease, DNA match)

- 4 papers, 3 to 5 marks.
- The chance that a well person tests positive is 1 minus specificity. A common mistake is to use 1 minus sensitivity.
- The question asks for $P(D \mid +)$, the chance of the disease given a positive test. A common mistake is to answer $P(+ \mid D)$.

### Total probability only

- 2 papers, 2 or 3 marks.

### Bayes from a table of counts with one feature

- 2 papers, 3 and 5 marks. One said "use Naive Bayes"; with one feature it is the same work.
- Count the classes, the likelihood, the evidence. Check with the share in that one row.

A paper can have more than one of these kinds, so the counts above add to more than 11. Naive Bayes with several features is a separate question, covered in [Week 5](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/).

### Practise by hand

1. Three couriers J, K, L carry 45, 35 and 20 percent of the parcels. Of theirs, 4, 6 and 10 percent arrive late. Find the chance that a parcel is late. A parcel is late: find the chance that J carried it, and that K did not. Who most likely carried it?

2. A disease affects 1 percent of people. A test has sensitivity 95 percent and specificity 92 percent. Find the chance of the disease given a positive test.

3. The table counts 15 support tickets by channel and by whether they were solved the same day. A ticket came by email. Find the chance that it was solved the same day, by Bayes' theorem, and check with the row.

| Channel | Yes | No |
| --- | --- | --- |
| Chat | 4 | 1 |
| Email | 2 | 4 |
| Phone | 3 | 1 |

> **Answers.**
>
> 1. Late: $0.018 + 0.021 + 0.020 = 0.059$. J carried it: $\frac{18}{59} = 0.305$. K did not: $1 - \frac{21}{59} = 0.644$. Most likely K, which has the largest product, 0.021.
>
> 2. A well person tests positive with chance 0.08. The products are $0.01 \times 0.95 = 0.0095$ and $0.99 \times 0.08 = 0.0792$, which add to 0.0887. The answer is $\frac{0.0095}{0.0887} = 0.107$.
>
> 3. $P(\text{email} \mid \text{yes}) = \frac{2}{9}$, $P(\text{yes}) = \frac{9}{15}$ and $P(\text{email}) = \frac{6}{15}$. The product on top is $\frac{2}{15}$, and over $\frac{6}{15}$ it gives $\frac{1}{3}$. The row says 2 of 6.

More word problems with answers are at the end of [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/). For all topics ranked with a worked question each, see [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/). For a full paper to try, see [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
