---
title: "Week 1"
description: "What machine learning is, the three kinds of learning, and the path from data to a model you can trust."
---

The first week lays the ground for everything after it. It starts with the one idea the field rests on: in machine learning the program is the output, learned from examples, and a learning problem is described by its task, its performance measure and its experience. It then sets a spam filter written by hand beside one that is learned, to show when learning is worth it and when it is not.

The middle of the week sorts learning methods three ways: by the feedback the data carries (supervised, unsupervised, reinforcement, each with a page of its own), by how the data is fed in (batch, mini-batch, online), and by what is kept after training (the examples, or a model). It ends with the workflow from a problem to a tested model, a first error worked out by hand, and a lab that runs a shortened form of the workflow once, on a decision tree that sorts 101 animals into seven classes.

Two pages have something to play with: a threshold to drag in [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/), and a guessed price to drag in [from data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/).

**Where the subject goes from here:** the machine learning workflow in detail, then linear models for regression and for classification, decision trees, instance-based learning, support vector machines, Bayesian learning, ensemble learning, unsupervised learning, and finally how to evaluate and compare models.

## To check

Every page of this week is a draft until it is approved.

- [From data to a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/07-from-data-to-a-model/) states two points differently from how they were first taught: mini-batches are used for memory and for more frequent corrections (not for cross-validation), and instance-based learning is not the same thing as unsupervised learning (k-nearest neighbours votes with labelled neighbours, so it is supervised).
- The same page explains the columns "H0" and "Error L1" of the car price table as a first guess and its absolute error. Nothing in the sources defines them, but the reading fits every row: each error shown is the absolute difference rounded up.
- [The lab](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/08-lab-a-first-decision-tree/) points out that six of the seven class names on the notebook's tree picture are wrong, and names the sea snake as the animal it most likely got wrong. The notebook was not run here; its stored output is quoted.
- [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-reinforcement-learning/) says that a car learning to drive from recordings of a person is not reinforcement learning, which differs from one remark made when it was taught.
- Both demos need a try with a finger on a phone.
