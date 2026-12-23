M = /library/ai-ml-course/semester-1/introduction-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-06/ : logistic regression in use, cross-validation, the measures of a classifier. A logistic regression draws one straight boundary and needs numbers for its features.
- This week: a classifier of another kind, the decision tree. A chain of learned questions, one feature each, ending in a class. It takes categories as they are, and a small one can be read by anyone.
- The question of the week: which question to ask first, and which next? Path: a number for how mixed a group is (entropy); the entropy left after a question (weighted entropy); the drop (information gain); the same choice repeated in every branch (ID3); then using and scoring the finished tree.
- One example runs through the week: 14 days of tennis, from table to finished tree.
- Pages build on each other, read in order. Do the calculations with pen and paper.
- Week after: M/week-08/ : finishes decision trees: number columns, keeping a tree small (pruning), the Gini index, the gain ratio.
- Trees are also the parts that random forests and boosting are made of.

## What the reader can do
- read a decision tree: name root, internal nodes, leaves and depth, follow a row to its answer, and write the tree as rules
- say why one table allows many trees, why the tree that fits it exactly need not be the best, and why trees are grown greedily
- count the distinct trees for n yes-or-no features
- work out the entropy of a group from its class counts, for two classes or more, and say without calculation when it is 0 and when it is largest
- work out weighted entropy and information gain for a column, from a table or from class counts alone
- choose the root, then grow the rest of the tree with ID3, using only the rows that reach each node
- say when a branch stops, and what a mixed or empty leaf answers
- predict with a tree, and score it on rows it has not seen
- say what trees are good at and bad at, and when a straight-line model suits better

## Class notes differ
- The entropy of 3 Yes and 1 No is 0.811. The slides print 0.94, which belongs to 9 and 5. The weighted entropy of Humidity on the four sport days is 0.689, not 0.68. The chosen root is the same. Post "Choosing the first question by weighted entropy": M/week-07/03-choosing-the-root-by-weighted-entropy/
- The tennis table has 9 Yes and 5 No. Class once counted 7 and 7. The gain of Wind is 0.048; one slide prints 0.084. Post "Information gain": M/week-07/04-information-gain/
- Hunt's algorithm is the general scheme of splitting until groups are pure, with no fixed measure. ID3 is that scheme with information gain. Class used "Hunt's" for lowest entropy and "ID3" for highest gain; both pick the same column. Same post.
- In the tennis tree, under Rain: Strong wind is No, Weak wind is Yes. Two slides have them swapped. Post "Growing the whole tree with ID3": M/week-07/05-growing-the-whole-tree-with-id3/
- In the shapes tree, no Oval training row is Black. ID3 gives an empty branch the majority of its parent's rows: Reject. The class drawing says "Brown or any other colour", so Allow. That is why the post gets 2 of 4 new rows right and class got 1 of 4. Post "Using and judging a decision tree": M/week-07/06-using-and-judging-a-decision-tree/
- Trees are not immune to imbalanced classes: entropy and majority leaves lean to the common class. Class called them immune. Extreme feature values do little harm, wrong labels still do. Same post.
- Split the data first, then learn the scaling numbers from the training rows only. Class said to scale before the split. Same post.
- A tree that fits exactly is 100 percent right on its training rows. Class said validation rows. Post "What a decision tree is": M/week-07/01-what-a-decision-tree-is/

## Exam
- Closed book: know the formulas for entropy and information gain by heart. A calculator is allowed. No coding. Calculation and short explanations.
- Reading a question: ID3 means information gain; if no measure is named, use information gain; CART means the Gini index and two-way splits (week 8, M/week-08/). For a lower node, use only the rows that reach it.
- Said in class to be mixed up often in exams: entropy should be low, gain should be high. "Why do we want high gain but low entropy?" is itself a possible question.
- Decision trees were in all 8 past mid-sem papers looked at, for 4 to 8 marks.
- Forms seen:
  - A table of 8 to 15 rows: the entropy of the class, the gain of two or three columns, the root, sometimes the tree of depth 1 with majority leaves. In four papers. Two of them had three classes. Two asked for 4 decimals.
  - Class counts only: 12 and 8 split into (9, 1) and (3, 7); 9 repaid and 5 defaulted split by income. Entropies, gain, and is it a good split? In two papers. Both worked in M/week-07/04-information-gain/
  - One branch: its entropy, is it pure, which column next, which of two columns separates better without full calculation, and the class of a new row by majority vote. In one paper. Worked in M/week-07/05-growing-the-whole-tree-with-id3/
  - Entropy alone: bits for 4 classes, equal against uneven shares, the information in an event of probability 0.2 against 0.8. In one paper. Worked in M/week-07/02-entropy/
  - Short reasons: why gain favours columns with many values (the expected fix is the gain ratio, week 8); why training rows alone cannot judge a tree; why categories need no number coding; how many distinct trees 4 yes-or-no features allow (65,536).
  - One paper asked how noise columns and outliers affect a linear regression, a logistic regression and a tree. Its key: noise columns affect the tree strongly, because greedy splits pick them up; outliers affect it moderately to strongly. The truth is milder for outliers: a cut uses only the order of the values. Give that reason in the answer.
- Write the steps: class counts, entropy of the node, entropy of each group, weighted entropy, gain, choice. Log base 2. Round at the end only. Check that group counts add back to the node's, and that no gain is negative.
- Practise with pen and paper: the tennis tree in full; the shapes tree (question 1 of M/week-07/05-growing-the-whole-tree-with-id3/); one root with three classes; one split from counts alone.
