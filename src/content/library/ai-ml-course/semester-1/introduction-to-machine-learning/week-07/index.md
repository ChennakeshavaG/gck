---
title: "Week 7"
description: "Decision trees: entropy, information gain, and the ID3 algorithm on the tennis data set."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/) covered logistic regression, which draws a single straight boundary and needs numbers for its features, and the measures that say whether a classifier is any good. This week introduces a completely different classifier, the decision tree. A tree is a chain of learned questions, one feature per question, ending in a class label. It handles categories without converting them to numbers, and a small tree can be read and checked by anyone.

The central problem is which question to ask first, and which next. The week builds toward an answer one piece at a time: a number for how mixed a group is (entropy), the entropy left after a question (weighted entropy), the drop between the two (information gain), and the algorithm that repeats this choice at every branch (ID3).

One example runs through most of the week: 14 days of tennis, from a raw table to a finished tree. The pages build on each other, so read them in order and do the calculations with pen and paper. [Week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/) finishes decision trees with number columns, pruning, the Gini index, and the gain ratio. Trees are also the parts that random forests and boosting are made of.

## By the end of this week

- Read a decision tree: name the root, internal nodes, leaves, and depth, follow a row to its answer, and write the tree as a set of rules.
- Say why one table allows many trees, why the tree that fits it exactly need not be the best, and why trees are grown greedily.
- Count the distinct trees for $n$ yes-or-no features.
- Work out the entropy of a group from its class counts, for two classes or more, and say without calculation when it is 0 and when it is largest.
- Work out weighted entropy and information gain for a column, from a table or from class counts alone.
- Choose the root, then grow the rest of the tree with ID3, using only the rows that reach each node.
- Say when a branch stops, and what a mixed or empty leaf answers.
- Predict with a tree, and score it on rows it has not seen.
- Say what trees are good at and bad at, and when a straight-line model suits better.

## If your class notes say something else

- A tree that fits exactly is 100 percent right on its training rows, not on validation rows. See [What a decision tree is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).
- The entropy of 3 Yes and 1 No is 0.811; the slides print 0.94, which belongs to 9 and 5. The weighted entropy of Humidity on the four sport days is 0.689, not 0.68. The chosen root is the same. See [Choosing the first question by weighted entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/03-choosing-the-root-by-weighted-entropy/).
- The tennis table has 9 Yes and 5 No. Class once counted 7 and 7. The gain of Wind is 0.048; one slide prints 0.084. See [Information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/).
- Hunt's algorithm is the general scheme of splitting until groups are pure, with no fixed measure. ID3 is that scheme with information gain. Class used "Hunt's" for lowest entropy and "ID3" for highest gain; both pick the same column. See [Information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/).
- In the tennis tree, under Rain: Strong wind gives No, Weak wind gives Yes. Two slides have them swapped. See [Growing the whole tree with ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/).
- In the shapes tree, no Oval training row is Black. ID3 gives an empty branch the majority of its parent's rows: Reject. The class drawing says "Brown or any other colour", so Allow. That is why the post gets 2 of 4 new rows right and class got 1 of 4. See [Using and judging a decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).
- Trees are not immune to imbalanced classes: entropy and majority leaves lean to the common class. Class called them immune. Extreme feature values do little harm, but wrong labels still do. See [Using and judging a decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).
- Split the data first, then learn the scaling numbers from the training rows only. Class said to scale before the split. See [Using and judging a decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).

## For the exam

[Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/) has all topics of the subject in study order, with practice questions. A full paper to try: [Machine Learning: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/08-machine-learning-practice-paper/).

Decision trees appeared in all 8 past mid-semester papers looked at, for 4 to 8 marks. The exam is closed book with a calculator allowed. No coding. Know the formulas for entropy and information gain by heart.

When a question says ID3, it means information gain. When no measure is named, use information gain. CART means the Gini index with two-way splits, which is [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/). For a lower node, use only the rows that reach it.

Class warned that these two are often mixed up: entropy should be low, gain should be high. "Why do we want high gain but low entropy?" is itself a possible question.

Forms seen in past papers:

- A table of 8 to 15 rows: the entropy of the class, the gain of two or three columns, the root, sometimes the tree of depth 1 with majority leaves. In four papers. Two had three classes. Two asked for 4 decimal places.
- Class counts only: for example, 12 and 8 split into (9, 1) and (3, 7); or 9 repaid and 5 defaulted split by income. Entropies, gain, and is it a good split? In two papers. Both worked in [Information gain](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/).
- One branch: its entropy, is it pure, which column next, which of two columns separates better without full calculation, and the class of a new row by majority vote. In one paper. Worked in [Growing the whole tree with ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/).
- Entropy alone: bits for 4 classes, equal against uneven shares, the information in an event of probability 0.2 against 0.8. In one paper. Worked in [Entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/).
- Short reasons: why gain favours columns with many values (the expected fix is the gain ratio, [week 8](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/)); why training rows alone cannot judge a tree; why categories need no number coding; how many distinct trees 4 yes-or-no features allow (65,536).
- One paper asked how noise columns and outliers affect a linear regression, a logistic regression, and a tree. Its key: noise columns affect the tree strongly, because greedy splits pick them up; outliers affect it moderately to strongly. For outliers in a feature the truth is milder, because a cut uses only the order of the values. Give that reason in your answer.

Write the steps: class counts, entropy of the node, entropy of each group, weighted entropy, gain, choice. Use log base 2. Round at the end only. Check that group counts add back to the node's total, and that no gain is negative.

Practise with pen and paper:

- The tennis tree in full.
- The shapes tree, question 1 of [Growing the whole tree with ID3](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/).
- One root with three classes.
- One split from class counts alone.
