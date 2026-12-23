S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- Week before: S/week-03/ : conditional probability, the multiplication rule, the law of total probability. This week uses all three.
- The week has one main idea, Bayes' theorem: from the chance of an effect under each possible cause, it gives the chance of each cause once the effect is seen. First the theorem and its proof, then word problems, then the names machine learning uses, then the same theorem counted from a table of past days.
- The last page is conditional independence, the assumption that lets the theorem work with many features.
- Why now: the known numbers often point the wrong way. A spam filter knows how often a word turns up in spam; it needs the chance of spam given the word.
- Week after: S/week-05/ : the Naive Bayes classifier, which is this week's theorem plus this week's assumption. Then random variables.
- Read in order.

## What the reader can do
- state Bayes' theorem with its conditions, say what each is for, and prove it
- say how its conditions differ from those of total probability: the events must cover what was observed, and need not fill the sample space
- tell P(A | E_i) from P(E_i | A)
- read a tree backwards: the answer is one leaf's share of all the leaves that end in what was observed
- solve a word problem: name the events, write each number in notation, check the conditions, use the formula, check with counts of imagined cases
- say why a rare cause can stay unlikely even when the evidence points at it, as with a positive test for a rare disease
- name the prior, likelihood, posterior and evidence, and say why the posteriors add to 1 while the likelihoods need not
- choose the most probable cause by comparing likelihood times prior, without the denominator
- say what the MAP and the maximum likelihood choices are, when they agree, and give a case where they differ
- count every piece of the theorem from a table, show that the answer is the share read off one row, and say when the theorem is still needed
- define conditional independence; give two things that are dependent but conditionally independent given a third, and an example the other way round
- derive the product rule for features given the class, and say why it leaves far fewer numbers to estimate

## Class notes differ
Each: what class or the slides said, what is right, the post.
- Managers, part (ii): the question is P(E_1 | A), the chance that X was appointed given a bonus: 6/23. Class first read it as P(A | E_1), which is the given 3/10. Post "Bayes' theorem worked": S/week-04/02-bayes-theorem-worked-examples/
- Managers, the chance of a bonus is 23/45. Class first said "23 by 4". The slide calls the rule used there the addition theorem; it is the law of total probability. Same post, "Bayes' theorem worked".
- A rash with flu has chance 0.08. Class said 0.8. Same post, "Bayes' theorem worked".
- First step of the proof: A = A intersected with the union of the E_i. Class said "A union". The next step uses that intersection distributes over union; class said it the other way round. Post "Bayes' theorem and its proof": S/week-04/01-bayes-theorem-and-its-proof/
- The slide uses the letter i both for the one event on top and for the sum underneath. Write the sum with j. Same post, "Bayes' theorem and its proof".
- P(H | E) is the posterior. The first answer in class called it the likelihood, which is P(E | H). Post "Prior, likelihood, posterior and evidence": S/week-04/03-prior-likelihood-and-posterior/
- The 14 days: P(play | sunny) can be read straight off the sunny row, 3 of 5. Class first said it could not be read from the table. Post "Bayes' theorem from a table of counts": S/week-04/04-bayes-from-a-table-of-counts/
- Of the 9 days they played, 3 were sunny. Class said 5, which is all the sunny days. Same post, "Bayes' theorem from a table of counts".
- In that problem the events summed over are play and no play, and sunny is what was observed. Class named the three weathers E_1, E_2, E_3. Same post, "Bayes' theorem from a table of counts".
- "Prior" means only the chances of play and no play. The slide uses the word for all the past data. Same post, "Bayes' theorem from a table of counts".
- Naive Bayes is a classifier. The slide says it solves classification and regression problems. Post "Conditional independence": S/week-04/05-conditional-independence/
- Naive Bayes assumes that the features are conditionally independent given the class. Class said that the features are independent, and that X_2 and Y are independent. Neither of those is assumed. Same post, "Conditional independence".
- Practice problems at the end of the deck (all worked in "Bayes' theorem worked", S/week-04/02-bayes-theorem-worked-examples/):
  - Fire in a building: the question leaves out the chance of a gas explosion. It is 0.2.
  - Aircraft locator: the slide stops at 0.42. The answers are 1/15 = 0.067 and 28/55 = 0.509.
  - Two firms: the question says W bids with chance 3/4, and the slide's solution uses 1/3. With 3/4 the answers are 7/16 and 3/7. The slide prints 11/18 and 9/11.

## Exam
Make a `###` part for each kind, with short lists.
- Counts are from 13 past mid-semester papers of 30 marks. Closed book. Any calculator except a programmable one is allowed.
- Total probability and Bayes' theorem: in 11 of the 13, three of the newest four, 4.0 marks on average over all 13 papers. That is the most of any topic in this subject.
- How the marks are given: one key gives 2 for the events and given numbers written in notation, 2 for the total probability, 1 for the posterior. Another gives 1, 2 and 2. So write the events and the given numbers first.
- Write that the events are mutually exclusive and exhaustive. That is always enough, though covering what was observed would do.
- Kinds:
  - Three or four causes with shares and rates, find one or more posteriors: 6 papers, 3 to 5 marks. In 2 of them also "not produced by" one cause: 1 minus its posterior.
  - Two causes, such as a test for a rare disease or a DNA match: 4 papers, 3 to 5 marks.
  - Total probability only: 2 papers, 2 or 3 marks.
  - Bayes from a table of counts with one feature: 2 papers, 3 and 5 marks. One said "use Naive Bayes"; with one feature it is the same work. Count the classes, the likelihood, the evidence. Check with the share in that one row.
  - (A paper can have more than one of these, so the counts add to more than 11.)
- Mistakes to avoid: using 1 minus sensitivity where 1 minus specificity is needed; answering P(positive | disease) when P(disease | positive) is asked.
- Naive Bayes with several features is a separate question, in week 5: S/week-05/
- Practise by hand, with answers (a numbered list, then one set of answers):
  1. Three couriers J, K, L carry 45, 35 and 20 percent of the parcels. Of theirs, 4, 6 and 10 percent arrive late. Find the chance that a parcel is late. A parcel is late: find the chance that J carried it, and that K did not. Who most likely carried it? Answers: 0.018 + 0.021 + 0.020 = 0.059; 18/59 = 0.305; 1 - 21/59 = 0.644; K.
  2. A disease affects 1 percent of people. A test has sensitivity 95 percent and specificity 92 percent. Find the chance of the disease given a positive test. Answer: 0.0095 / (0.0095 + 0.0792) = 0.107.
  3. 15 support tickets, by channel and whether solved the same day. Make this a table: chat 4 yes, 1 no; email 2 yes, 4 no; phone 3 yes, 1 no. A ticket came by email. Find the chance that it was solved the same day, by Bayes' theorem, and check with the row. Answer: P(email | yes) = 2/9, P(yes) = 9/15, P(email) = 6/15, which give 1/3; the row says 2 of 6.
- More word problems with answers: the end of "Bayes' theorem worked", S/week-04/02-bayes-theorem-worked-examples/
- All topics, ranked, with a worked question each: "Statistical Methods: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/
- A full paper to try: "Statistical Methods: practice paper for the mid-sem", /library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/
