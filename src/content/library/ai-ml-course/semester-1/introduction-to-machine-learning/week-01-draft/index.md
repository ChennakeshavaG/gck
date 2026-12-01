---
title: "[Draft] Week 1 (lecturer A)"
description: "An introduction to machine learning for someone who can already program."
---

These notes assume you can program but have not studied machine learning. Read the pages in order.

By the end of the week you should be able to:

- explain the difference between writing a program by hand and training one from examples
- take a problem such as spam filtering and say three things about it: what the system must do, how its results will be scored, and what data it will learn from
- decide whether a problem needs machine learning or whether an ordinary program is better
- tell supervised, unsupervised and reinforcement learning apart by the kind of data each one learns from
- work out by hand how wrong a guess is, and see how training makes the guess better
- train a small model in Python and measure how often it is right

Two pages have demos. In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/) you move a threshold that separates two classes. In [from data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/) you move a guess and watch its error get smaller.

**Coming in later weeks:** the steps of a machine learning project in more detail, then linear models for regression and for classification, decision trees, instance-based learning, support vector machines, Bayesian learning, ensemble learning, unsupervised learning, and how to evaluate and compare models.

## To check

Every page of this week is a draft until it is approved.

- [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/07-from-data-to-a-model/) corrects two points from the lecture. Mini-batches are used to save memory and to update the model more often, not for cross-validation. Instance-based learning is not the same as unsupervised learning: k-nearest neighbours uses labelled neighbours, so it is supervised.
- The same page explains the columns "H0" and "Error L1" in the car price table as a first guess and its absolute error. The sources do not define them, but this reading matches every row: each error shown is the absolute difference rounded up.
- [The lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/08-lab-a-first-decision-tree/) shows that six of the seven class names in the notebook's tree picture are wrong, and names the sea snake as the animal most likely misclassified. The notebook was not run; its saved output is quoted.
- [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/06-reinforcement-learning/) says that a car that learns to drive from recordings of a person is not using reinforcement learning. This differs from one remark in the lecture.
- Both demos need to be tried with a finger on a phone.
