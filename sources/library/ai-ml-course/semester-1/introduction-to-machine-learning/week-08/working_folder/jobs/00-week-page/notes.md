M = /library/ai-ml-course/semester-1/introduction-to-machine-learning (write links in full)
Post titles, to use as link text:
- "Splitting on many categories and on numbers": M/week-08/01-splitting-on-categories-and-numbers/
- "Overfitting in decision trees": M/week-08/02-overfitting-in-decision-trees/
- "Pre-pruning and post-pruning": M/week-08/03-pre-pruning-and-post-pruning/
- "The Gini index and CART": M/week-08/04-the-gini-index-and-cart/
- "Gain ratio": M/week-08/05-gain-ratio/
- "Minimum description length": M/week-08/06-minimum-description-length/
- "Missing values in a decision tree": M/week-08/07-missing-values-in-a-decision-tree/
- "Nearest neighbours and locally weighted regression": M/week-08/08-nearest-neighbours-and-locally-weighted-regression/

## Around the week
- Week before: M/week-07/ : entropy, information gain, and ID3, which grows a tree from columns of categories until every leaf is pure or no columns are left.
- What that leaves open: columns of numbers and columns with many categories; a full tree also fits the noise in its training rows; information gain favours columns with many values; a row may have a value missing.
- This week answers these. A number becomes a yes-or-no question with a threshold. A tree is kept small by limits or by pruning. Two other measures: the Gini index (used by CART) and the gain ratio (used by C4.5). Minimum description length chooses between trees by counting bits.
- One table of ten loans runs through several posts; the tennis days of week 7 come back.
- Last post: a different method, nearest neighbours, which keeps the rows and works out each answer when asked; then locally weighted regression, a line fitted near each new point. It continues M/week-02/05-instance-based-and-model-based-learning/ . It was not taught in the week 8 class; the post is there because the course handout lists it.
- Reading order: 1 to 5 in order. The last three (description length, missing values, nearest neighbours) can each be read on their own after that.
- No week 9 page exists: do not link one. It leads to: random forests and boosting, which are made of many trees.

## What the reader can do
- split a column of many categories into two groups, and count the possible groupings
- find the best threshold for a column of numbers, by measuring only the cuts where the class changes
- recognise an overfitted tree from its two errors, and say why noise and useless columns harm a tree more than outliers do
- stop a tree early with a limit, and prune a finished tree with rows kept apart
- work out the Gini index and weighted Gini, and grow a CART tree by hand
- work out split information and gain ratio, and say what they correct and what they do not
- compare two trees by description length
- score a column and make a prediction when a value is missing
- classify a point with k nearest neighbours, by plain and by weighted votes, and predict a number with their mean or with a local line

## Class notes differ
- Pruning the shapes tree. Class: the full tree gets 1 of 4 held-back rows right, and pruning Colour raises it to 2 of 4. By ID3's rule an empty branch takes the majority of its parent's rows, so a black oval gets Reject; the full tree then already gets 2 of 4, and pruning Colour shows no gain. Class sent every colour other than green to Allow. The method is the same. Post "Pre-pruning and post-pruning" uses another example, ten bus mornings, where pruning does lower the error; the shapes are in a closed note there.
- A tie while pruning. Class keeps the question unless the error falls, and never tries the root. The post prunes on a tie, because the smaller tree is as good and simpler, and tries the root last. Same post.
- The best size of a tree. Class took 50 to 80 nodes, from where the training error flattens. Training error only falls, so it cannot show the best size. By the error on new rows the best is 4 or 5 questions. Post "Overfitting in decision trees".
- The minimum at a leaf counts training rows, not nodes. Same post.
- In description length, n is the number of training rows, not of attributes: an error entry names the row that is wrong. One slide prints 4 x 5 where it should have 4 log2 n. Post "Minimum description length".
- Gain ratio weakens the pull of a column such as an ID; it does not always remove it. On the 14 tennis days the Day column still wins, 0.247 against 0.156 for Outlook. Leave such columns out by hand. Post "Gain ratio".
- The five-row example with x1 = 1 to 5 has gain 0.971, not 1: the parent has 2 Yes and 3 No. Same post.
- Each column has its own split information. log2 20 belongs to Customer ID only; for Gender it is 1. Same post.
- The Gini index works for any number of branches. The limit to two branches belongs to CART. Post "The Gini index and CART".
- The root of the loan tree by Gini is Income at 97.5 (weighted Gini 0.300). The slide names Home Owner and Marital Status as best, tied at 0.343, before income is measured. Same post.
- Loan row 6 is Single on some slides and Married on others. The posts use Single. With Married, the split {Married} against the rest has weighted entropy 0.600 and gain 0.281, not 0.690 and 0.192. Post "Splitting on many categories and on numbers".

## Exam
- Closed book: formulas from memory. A calculator is allowed. No coding.
- Counts are out of 8 past mid-sem papers of about 30 marks. Decision trees were in all 8, about 6.8 marks on average. Most of those marks are for ID3 and information gain, taught in M/week-07/ . Practise that first.
- What from this week was asked:
  - Why it is a mistake to judge a tree on its training rows, with an example (one paper, 2 marks). Worked in "Overfitting in decision trees".
  - How noise columns and outliers affect linear regression, logistic regression and a tree (one paper, 6 marks). Same post, with a table.
  - The limits of information gain, where the gain ratio is the expected fix (one paper, 2 marks). Worked in "Gain ratio", question 3.
- Never asked in those 8: a pruning exercise, the Gini index or CART, a gain ratio to work out, description length, a threshold on a number, missing values in a tree, nearest neighbours.
- Class said that all of decision trees is in the exam, so know each method well enough to do one small example.
- Reading a question: CART means the Gini index and two-way splits. ID3 means information gain, and so does a question that names no measure. A pre-pruning question must give its threshold. Post-pruning needs the full tree and rows to prune with. For a lower node, use only the rows that reach it.
- When pruning, write the rule you use for a tie. The rule from class: prune only if the error falls. Show the error before and after each trial.
- Nearest neighbours, three facts: the course handout puts it in session 7; the official mid-sem list ends at decision trees; none of the 8 past mid-sems asked it. End-sem papers often do. Advice: know how to classify one point by hand, and leave the rest of that post for the end-sem.
- Practise with pen and paper, one of each:
  - the best threshold for six test scores: question 1 of "Splitting on many categories and on numbers"
  - pruning the bus tree, in "Pre-pruning and post-pruning"
  - the CART tree for the parcels: question 3 of "The Gini index and CART"
  - gain ratio for Shirt Size: question 2 of "Gain ratio"
  - trees (a) and (b), in "Minimum description length"
  - the votes for k = 3, 5 and 7, in "Nearest neighbours and locally weighted regression"
- Last line: [Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/) has all topics of the subject in study order, with practice questions.
