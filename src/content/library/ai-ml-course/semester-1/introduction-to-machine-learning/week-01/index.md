---
title: "Week 1"
description: "What machine learning is, where it is used, the three kinds of learning, and a first look at supervised learning and clustering."
---

These notes assume you can program but have not studied machine learning. Read the pages in order.

By the end of the week you should be able to:

- explain how training a program from examples differs from writing it by hand, and state a learning problem by what the system must do, how its results are scored, and what data it learns from
- say where machine learning sits beside AI and data science, and what kind of data this subject works with
- decide whether a problem needs machine learning, and say how many mistakes of each kind a use can accept
- name four ways training data goes wrong, and see why a high accuracy can hide them
- tell supervised, unsupervised and reinforcement learning apart by the data each one learns from
- tell classification from regression, and see why one feature and a cut-off are not enough
- group rows into clusters, tell hard clustering from soft, and score a clustering by hand

One page has a demo. In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) you move a threshold over tumour sizes and count the mistakes.

**Next:** [week 2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/) finishes the kinds of learning, shows how training data is used, and starts on data itself.

## To check

Every page of this week is a draft until it is approved. These notes follow the second lecturer's pace; the first lecturer's week 1 is kept as [a separate draft](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/).

Points where the notes give a different version from the lecture:

- [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): task, performance and experience mean what the system must do, how its results are scored, and the data it learns from. The notes also say people still design, check and answer for a learned system, and draw machine learning inside AI with data science overlapping both.
- [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): spam rules can be written by hand; machine learning is chosen because the rules grow too long and change too fast.
- [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): a price is a label but not a class label; of height, weight and BMI, any one can be worked out from the other two; separating classes is classification, not regression.
- [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): the soft clustering shares are new numbers, because the lecture's seemed to swap the clusters; the sum of squared errors squares each distance before adding.

Facts added from general knowledge, worth a check:

- [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/): the details of the photo labelling case (2015, labels blocked in 2018), the recruiting tool (2014 to 2018) and the 2019 face recognition study.
- [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): the chocolate and Nobel prize chart (Switzerland at the top), the origin of the diapers and beer story, the US rule on reporting cash, and the signal delay to Mars.

Left out on purpose: the robot vacuum story, which could not be confirmed.

The demo needs to be tried with a finger on a phone.
