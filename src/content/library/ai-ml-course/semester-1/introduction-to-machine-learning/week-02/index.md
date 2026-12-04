---
title: "Week 2"
description: "The rest of the kinds of learning, how training data is used, how a model is judged, and what real data is like."
---

These notes continue [week 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/). Read the pages in order.

By the end of the week you should be able to:

- decide how many clusters to make, say when soft clustering fits better than hard, and place a new row by its nearest centroid
- describe a reinforcement learning problem by its agent, actions and rewards, and say how it differs from the other two kinds
- say when partly labelled data is worth using, and what makes a method semi-supervised
- choose between training once, retraining on a schedule and learning continuously, and explain why patterns drift
- tell a method that keeps its examples from one that builds a model first, and recognise overfitting
- explain why accuracy can mislead, and what the training, validation and test sets are each for
- say what IID data means and why a test score depends on it
- name the type of each column of a table, and describe what real data is like: many columns, mostly zeros, and far more columns than rows

Four pages have demos:

- [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/): unlabelled points get labels one at a time, and the answer for a new point changes.
- [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/): three models as the pattern drifts.
- [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): a neighbour vote against a straight boundary.
- [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): distances as features are added.

**Coming in later weeks:** the case study that starts the data module, cleaning and preparing data, then regression, how a model's numbers are set and improved, and a full topic on reinforcement learning.

## To check

Every page of this week is a draft until it is approved.

Points where the notes give a different version from the lecture:

- [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/): boosting and bagging are ensemble methods, not reinforcement learning; every kind of learning trains on data, and only supervised learning has supervision; getting nothing is a reward of zero, not a penalty.
- [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/): it is usually classification; a neighbour vote over the labelled points alone is supervised.
- [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/): "mini-batch" has two meanings, and both are given; fraud detection updates often because fraud changes, not because false alarms are acceptable; a streaming service is mostly retrained on a schedule.
- [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): k-nearest neighbours is machine learning; the boundary is written as an equation in the two features.
- [Judging a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): training and tuning settings are different steps, and validation and testing use different sets. This page also shows k being chosen on a validation set, which the plan had left for later.
- [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/): "independent" means the rows do not depend on one another; two genes that move together are redundant features, which is a different matter.
- [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/): in an asymmetric binary attribute only matches on one value count as likeness; discrete means countable.
- [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): sparsity is the share of zero cells; the curse of dimensionality is its own problem; gene expression is measured from RNA; heart rate and share prices are time series.

Judgement calls and facts from memory, worth a check:

- [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/): the summary table reframes one row (choosing which offer to show) and explains the lane-finding row.
- [Judging a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): the three parts of a problem follow the slide (data, training, testing); the wolves and huskies experiment (2016) is described from memory.

Changed in the picture-first rewrite, worth a check:

- [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/) and [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/): the demos no longer play by themselves; they step on a tap, with back, step and play below the picture.
- [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/): a new demo, where a tap places a new picture among the clusters.
- [Judging a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): the accuracy and interpretability chart keeps the slide's place for nearest neighbours, below the random forest, although its vote can be shown to a person; the caption says so.
- [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/): the basket items are renamed (tea, jam, salt) so eight names fit across the figure, with every count unchanged; the parts the whole-week check suggested cutting for pace (the Jaccard formulas, the levels, the kelvin sum, the Java enum) are kept, because every point of the text version was kept.
- A new row to classify is now drawn as a hollow dot labelled "new" in every post, not a cross.
- Some figures use made-up example numbers; each figure says so.

Every demo needs to be tried with a finger on a phone.
