---
title: "Week 8"
description: "Thresholds, pruning, the Gini index, gain ratio, description length, missing values, and nearest neighbours."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/) built a decision tree with entropy, information gain, and ID3. That algorithm grows a tree from columns of categories until every leaf is pure or no columns remain. It leaves several problems open. Columns of numbers have no method yet, and a column with many categories breaks the rows into many small branches. A full tree fits the noise in its training rows. Information gain favours columns with many values. And a row may have a value missing.

This week answers each of those. A number column becomes a yes-or-no question by choosing a threshold. A tree is kept small by limits on growth or by pruning branches after the fact. Two more measures can choose the question. The Gini index, used by CART, needs no logarithm. The gain ratio, used by C4.5, charges a column for making many groups. Minimum description length chooses between trees by counting bits. One table of ten loans runs through several posts, and the tennis days from week 7 come back.

The last post leaves trees. It continues the [week 2 post on instance-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) with nearest neighbours, which stores the training rows and works out each answer when asked, and locally weighted regression, which fits a line near each new point. The week 8 class did not teach it; it is here because the course handout lists it.

Read posts 1 to 5 in order. The last three (description length, missing values, nearest neighbours) can each be read on their own after that. The week leads to random forests and boosting, which are made of many trees.

## By the end of this week

- Split a column of many categories into two groups, and count the possible groupings.
- Find the best threshold for a column of numbers, by measuring only the cuts where the class changes.
- Recognise an overfitted tree from its two errors, and say why noise and useless columns harm a tree more than outliers do.
- Stop a tree early with a limit, and prune a finished tree with rows kept apart.
- Work out the Gini index and weighted Gini, and grow a CART tree by hand.
- Work out split information and gain ratio, and say what they correct and what they do not.
- Compare two trees by description length.
- Score a column and make a prediction when a value is missing.
- Classify a point with $k$ nearest neighbours, by plain and by weighted votes, and predict a number with their mean or with a local line.

## If your class notes say something else

- The Gini index works for any number of branches; the limit to two branches belongs to CART, not to the index itself. See [The Gini index and CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/).
- The root of the loan tree by Gini is Income at 97.5 (weighted Gini 0.300). The slide names Home Owner and Marital Status as best, tied at 0.343, before income is measured. See [The Gini index and CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/).
- Loan row 6 is Single on some slides and Married on others. The posts use Single. With Married, the split {Married} against the rest has weighted entropy 0.600 and gain 0.281, not 0.690 and 0.192. See [Splitting on many categories and on numbers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).
- In the shapes tree, no Oval training row is Black. By ID3's rule an empty branch takes the majority of its parent's rows: Reject. The full tree then gets 2 of 4 held-back rows right, and pruning Colour leaves it at 2, so it shows no gain. Class sent Black to Allow, which gives 1 of 4, and pruning Colour raised that to 2. The post teaches the method on ten bus mornings, where pruning does lower the error. See [Pre-pruning and post-pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).
- A tie while pruning: class keeps the question unless the error falls, and never tries the root. The post prunes on a tie, because the smaller tree is as good and simpler, and tries the root last. See [Pre-pruning and post-pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).
- The best size of a tree cannot come from training error, which only falls. Class took 50 to 80 nodes, where the training curve flattens. By the error on new rows, the best size in that experiment is 4 or 5 questions. See [Overfitting in decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/).
- The minimum at a leaf counts training rows, not nodes. See [Overfitting in decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/).
- In description length, $n$ is the number of training rows, not of attributes: an error entry names the row that is wrong. One slide prints $4 \times 5$ where it should have $4 \log_2 n$. See [Minimum description length](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/06-minimum-description-length/).
- Gain ratio weakens the pull of a column such as an ID; it does not always remove it. On the 14 tennis days the Day column still wins, 0.247 against 0.156 for Outlook. Leave such columns out by hand. See [Gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/).
- The five-row example with $x_1$ = 1 to 5 has gain 0.971, not 1: the parent has 2 Yes and 3 No. See [Gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/).
- Each column has its own split information. $\log_2 20$ belongs to Customer ID only; for Gender it is 1. See [Gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/).

## For the exam

Closed book: formulas from memory. A calculator is allowed. No coding.

Decision trees appeared in all 8 past mid-sem papers (about 30 marks each), averaging about 6.8 marks. Most of those marks are for ID3 and information gain, taught in [Week 7](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/). Practise that first.

What from this week was asked in past papers:

- Why it is a mistake to judge a tree on its training rows, with an example (one paper, 2 marks). Worked in [Overfitting in decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/).
- How noise columns and outliers affect linear regression, logistic regression, and a tree (one paper, 6 marks). Same post, with a table.
- The limits of information gain, where the gain ratio is the expected fix (one paper, 2 marks). Worked in [Gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/), question 3.

Never asked in those 8 papers: a pruning exercise, the Gini index or CART, a gain ratio to work out, description length, a threshold on a number, missing values in a tree, nearest neighbours. Class said that all of decision trees is in the exam, so know each method well enough to do one small example.

How to read a question:

- CART means the Gini index and two-way splits.
- ID3 means information gain, and so does a question that names no measure.
- A pre-pruning question must give its threshold. Post-pruning needs the full tree and rows to prune with.
- For a lower node, use only the rows that reach it.

When you prune, show the error before and after each trial, and write the rule you use for a tie. The rule from class: prune only if the error falls.

**Nearest neighbours:** the course handout puts it in session 7, the official mid-sem list ends at decision trees, and none of the 8 past mid-sems asked it. End-sem papers often do. Know how to classify one point by hand, and leave the rest of that post for the end-sem.

Practise with pen and paper, one of each:

- The best threshold for six test scores: question 1 of [Splitting on many categories and on numbers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/).
- Pruning the bus tree, in [Pre-pruning and post-pruning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/03-pre-pruning-and-post-pruning/).
- The CART tree for the parcels: question 3 of [The Gini index and CART](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/04-the-gini-index-and-cart/).
- Gain ratio for Shirt Size: question 2 of [Gain ratio](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/05-gain-ratio/).
- Trees (a) and (b), in [Minimum description length](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/06-minimum-description-length/).
- The votes for $k$ = 3, 5 and 7, in [Nearest neighbours and locally weighted regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/08-nearest-neighbours-and-locally-weighted-regression/).

[Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/) has all topics of the subject in study order, with practice questions. A full paper to try: [Machine Learning: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/08-machine-learning-practice-paper/).
