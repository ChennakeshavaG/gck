M = /library/ai-ml-course/semester-1/introduction-to-machine-learning (write links in full)

## Around the week
- Week before: M/week-01/ : what a learning problem is, and the three kinds of learning.
- This week, first half: finishes the kinds of learning (choosing a clustering, reinforcement, semi-supervised), then two more ways to sort methods: how a model takes in new data (batch, mini-batch, online), and what it keeps from training (the examples, or a model).
- Then: how to judge a model, and the workflow from raw data to a score that can be trusted.
- Second half: data itself. What IID means and why a test score depends on it, the types of column, what real data looks like.
- Why now: nearly every method later assumes a table of numbers with independent rows, and a fair split. Knowing when that fails comes before any algorithm.
- Pages build on each other, read in order.
- Four pages have demos worth trying: clustering (place a new picture), semi-supervised learning (labels spread one at a time), batch and online learning (three models while the pattern drifts), what real data looks like (distances as features are added). Also instance-based learning (a vote against a straight boundary). So five in all.
- Week after: M/week-03/ : cleaning and preparing data, then the first model, a straight line and its cost.

## What the reader can do
- choose the number of clusters, say when soft clustering fits better than hard, and place a new row by its nearest centroid
- describe a reinforcement learning problem by agent, environment, actions and rewards, add up a total reward, and spot a reward that teaches the wrong thing
- say what makes a method semi-supervised, and when unlabelled rows help
- choose between batch, mini-batch and online learning for a problem, and explain concept drift
- classify a point by hand with k-nearest neighbours
- use the sign of w1 x1 + w2 x2 + b to say which side of a straight boundary a point is on
- recognise overfitting from a training score and a held-back score
- compare an accuracy with the majority-class baseline, and work out precision and recall from a confusion matrix
- say what the training, validation and test sets are each for, and tell a parameter from a hyperparameter
- say what IID means, and choose a split when it fails: by time, by group, by place
- name the type of each column, and say which average and which comparisons mean something for it
- compare two rows of yes-or-no columns by simple matching and by Jaccard similarity, and say which one suits
- check a data set for many columns, mostly zeros, resolution, and far more columns than rows
- turn purchases, documents and networks into tables

## Class notes differ
- Reinforcement learning uses no labelled data. Class said it is done on labelled data. Post "Reinforcement learning": M/week-02/02-reinforcement-learning/
- Boosting and bagging are ensemble methods, mostly for supervised learning. Class put them under reinforcement learning. Same post.
- Every kind of learning trains on data. Only supervised learning has supervision (right answers). Class said unsupervised and reinforcement learning have no training. Same post.
- Semi-supervised learning is usually classification, and it must use the unlabelled rows. Class called it neither clustering nor classification, and explained it by a vote of the three nearest labelled points, which is plain supervised k-nearest neighbours. In that picture class answered square; with the unlabelled points used, the answer is triangle. Post "Semi-supervised learning": M/week-02/03-semi-supervised-learning/
- "Mini-batch" has two meanings: the data of one period (class), and a small piece of the training data inside one training run, often 32 records (later weeks). 32 is a common default, not a limit. Post "Batch, mini-batch and online learning": M/week-02/04-batch-mini-batch-and-online-learning/
- Fraud models are updated often because fraud keeps changing. Accepting false alarms, the reason given in class, is about where the cut-off is set. Same post.
- A straight boundary is w1 x1 + w2 x2 + b = 0. Class wrote one with a squared term, which is a curve. Post "Instance-based and model-based learning": M/week-02/05-instance-based-and-model-based-learning/
- Training finds the parameters. Tuning hyperparameters is a separate step around it, scored on the validation set. The test set is a third set, used once. Class treated training and tuning as the same. Post "Judging a model, and the machine learning workflow": M/week-02/06-judging-a-model-and-the-workflow/
- In IID, "independent" is about rows: one row does not affect another. Class said it means the features are not correlated. Two genes that move together are redundant features, a separate matter. "Identically distributed" means every row comes from the same distribution, not that columns share a scale. Post "Data, and what IID means": M/week-02/07-data-and-iid/
- Asymmetric binary means only a shared 1 counts as likeness. It does not mean ordinal. Discrete means countable, which need not be finite. Post "Types of attribute": M/week-02/08-types-of-attribute/
- The curse of dimensionality is what goes wrong as columns are added. Having far more columns than rows is a different thing, though they often come together. Class used them as one. Post "What real data looks like": M/week-02/09-what-real-data-looks-like/
- Higher resolution is not always better: too fine can bury a pattern in noise. Same post.
- A heart rate read every second is a time series, not sequence data. Same post.

## Exam
- Full revision page for the subject: "Machine Learning: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/
- Counts are out of 8 past mid-sem papers of about 30 marks.
- Of this week's topics, papers ask these:
  - Kinds of learning: 4 papers, 2 to 5 marks, but not the two newest. Name the kind for each case with a reason. A Go system that first learned from human games, then from rewards while playing itself: supervised, then reinforcement (2 papers).
  - Confusion matrix, precision, recall, F1: 6 papers, 1.5 to 5 marks. This week gives precision and recall; full practice comes in week 6, M/week-06/. Precision goes down the predicted column, recall along the true row.
  - Accuracy with a rare class: loan data, 800 of 10,000 approved. Model A has 95 percent accuracy, model B 84. Always "rejected" already scores 92, so accuracy cannot decide: ask for precision and recall of the approved class. One paper, 2 marks, none for choosing A on accuracy.
  - Same question: how to split (stratified, so each part keeps the 8 percent), and why the test set stays untouched (using it leaks information, and the estimate comes out too good). 1.5 marks each.
  - Overfitting named from a training and a validation score: 5 papers, usually 2 to 3 marks. Quote both numbers and the gap, name it, give a fix. Taught fully in week 4, M/week-04/09-bias-variance-and-overfitting/
- k-nearest neighbours is in the mid-sem syllabus. No past mid-sem asked it; end-sem papers often do. Practise one vote by hand.
- No question found in these papers on: clustering, semi-supervised learning, batch and online learning, IID, types of attribute, sparse data. They are in scope, so know the definitions.
- Practise: question 2 of M/week-02/05-instance-based-and-model-based-learning/ (three nearest neighbours by hand); questions 1, 2 and 7 of M/week-02/06-judging-a-model-and-the-workflow/ (baseline, precision and recall); question 1 of M/week-02/02-reinforcement-learning/ (which kind of learning).
