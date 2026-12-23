---
title: "Week 2"
description: "Finishing the kinds of learning, how models take in data and what they keep, judging a model, and the data itself."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

Last week covered [what a learning problem is, and the three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/). This week finishes those kinds (clustering choices, reinforcement learning, semi-supervised learning), then sorts methods two more ways: how a model takes in new data (batch, mini-batch, online) and what it keeps from training (the examples themselves, or a learned model). From there the week turns to judging a model and the workflow from raw data to a score you can trust. The second half is about data itself: what IID means and why a test score depends on it, the types of column, and what real data looks like.

Nearly every method taught from here on assumes a table of numbers with independent rows and a fair split between training and test data. Knowing when that assumption fails comes before any algorithm. The pages build on each other, so read them in order. Five of them have demos worth trying: clustering, semi-supervised learning, batch and online learning, instance-based learning, and what real data looks like. Next week moves to [cleaning and preparing data, then the first model: a straight line and its cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/).

## By the end of this week

- Choose the number of clusters, say when soft clustering fits better than hard, and place a new row by its nearest centroid
- Describe a reinforcement learning problem by agent, environment, actions and rewards, add up a total reward, and spot a reward that teaches the wrong thing
- Say what makes a method semi-supervised, and when unlabelled rows help
- Choose between batch, mini-batch and online learning for a problem, and explain concept drift
- Classify a point by hand with k-nearest neighbours
- Use the sign of $w_1 x_1 + w_2 x_2 + b$ to say which side of a straight boundary a point is on
- Recognise overfitting from a training score and a held-back score
- Compare an accuracy with the majority-class baseline, and work out precision and recall from a confusion matrix
- Say what the training, validation and test sets are each for, and tell a parameter from a hyperparameter
- Say what IID means, and choose a split when it fails: by time, by group, by place
- Name the type of each column, and say which average and which comparisons mean something for it
- Compare two rows of yes-or-no columns by simple matching and by Jaccard similarity, and say which one suits
- Check a data set for many columns, mostly zeros, resolution, and far more columns than rows
- Turn purchases, documents and networks into tables

## If your class notes say something else

- Reinforcement learning uses no labelled data, and every kind of learning trains on data (only supervised learning has supervision). Boosting and bagging are ensemble methods, used mostly for supervised learning, not reinforcement learning. See [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/).
- Semi-supervised learning is usually classification, and it must use the unlabelled rows. A vote of the three nearest labelled points, ignoring the rest, is plain supervised k-nearest neighbours. With the unlabelled points used, the answer changes from square to triangle. See [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/).
- "Mini-batch" has two meanings: the data of one period (the class definition), and a small piece of the training data inside one training run, often 32 records (later weeks). 32 is a common default, not a limit. Fraud models are updated often because fraud keeps changing; accepting false alarms is about where the cut-off is set, a separate matter. See [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/).
- A straight boundary is $w_1 x_1 + w_2 x_2 + b = 0$. A boundary with a squared term is a curve, not a line. See [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/).
- Training finds the parameters. Tuning hyperparameters is a separate step around it, scored on the validation set. The test set is a third set, used once. See [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).
- In IID, "independent" means one row does not affect another, not that features are uncorrelated. Two genes that move together are redundant features, a separate matter. "Identically distributed" means every row comes from the same distribution, not that columns share a scale. See [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/).
- Asymmetric binary means only a shared 1 counts as likeness; it does not mean ordinal. Discrete means countable, which need not be finite. See [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/).
- The curse of dimensionality is what goes wrong as columns are added. Having far more columns than rows is a different thing, though they often come together. Higher resolution is not always better: too fine can bury a pattern in noise. A heart rate read every second is a time series, not sequence data. See [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

## For the exam

The full revision page is [Machine Learning: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/04-machine-learning/). A full paper to try: [Machine Learning: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/08-machine-learning-practice-paper/). Counts below are out of 8 past mid-sem papers of about 30 marks.

**Kinds of learning** (4 papers, 2 to 5 marks, but not the two newest). Name the kind for each case with a reason. A Go system that first learned from human games, then from rewards while playing itself: supervised, then reinforcement (asked in 2 papers). Practise question 1 of [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/).

**Confusion matrix, precision, recall, F1** (6 papers, 1.5 to 5 marks). Precision goes down the predicted column, recall along the true row. This week gives precision and recall; full practice comes in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/). Practise questions 1, 2 and 7 of [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

**Accuracy with a rare class** (1 paper, 2 marks). Loan data, 800 of 10,000 approved. Model A has 95 percent accuracy, model B 84. Always predicting "rejected" already scores 92, so accuracy alone cannot decide: ask for precision and recall of the approved class. No marks for choosing A on accuracy alone. The same question asks how to split (stratified, so each part keeps the 8 percent) and why the test set stays untouched (using it leaks information and the estimate comes out too good), at 1.5 marks each.

**Overfitting** (5 papers, usually 2 to 3 marks). Quote both the training and validation scores and the gap, name it, and give a fix. Taught fully in [week 4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

**k-nearest neighbours** is in session 7 of the course handout, but the official mid-sem list ends at decision trees. None of the 8 past mid-sems asked it; end-sem papers often do. Practise one vote by hand: question 2 of [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). Ties, the choice of $k$ and weighted votes are in [Nearest neighbours and locally weighted regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/08-nearest-neighbours-and-locally-weighted-regression/).

Clustering has come up only as one of the cases to name: finding types of patients by their response to a drug, or grouping unlabelled DNA sequences, both unsupervised. No question was found in these papers on semi-supervised learning, batch and online learning, IID, types of attribute, or sparse data. They are in scope, so know the definitions.
