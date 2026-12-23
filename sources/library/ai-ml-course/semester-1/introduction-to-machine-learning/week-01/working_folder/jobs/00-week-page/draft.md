---
title: "Week 1"
description: "What a learning problem is, where machine learning fits, what can go wrong with data, and the three kinds of learning."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This subject starts from the question that sets machine learning apart from ordinary programming: what do you do when you cannot write the rule by hand, but you have plenty of examples? A program can be learned from those examples, and this week lays out what that means. You will see what a learning problem looks like, where machine learning is used (and when it is the wrong tool), how bad training data produces a model that scores well and still fails, and what separates supervised, unsupervised and reinforcement learning. A first look at supervised learning and at clustering makes the ideas concrete.

No machine learning background is assumed; you do need to be comfortable with code. The pages build on each other, so read them in order. Every later week in the subject rests on the words introduced here (sample, feature, label, model, training), and the subject covers mostly supervised and unsupervised learning on structured data. [Week 2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/) picks up with choosing a clustering, more on reinforcement and semi-supervised learning, how training data is used (batch, mini-batch, online), judging a model, and then data itself.

## By the end of this week

- Explain how learning a program from examples differs from writing it by hand, and what goes in and what comes out in each.
- State a learning problem by its task T, performance measure P and experience E.
- Place machine learning inside AI, with data science overlapping both.
- Name the samples, features and label of a table.
- Decide whether a problem needs machine learning.
- Tell a false positive from a false negative, and turn an error rate into mistakes per day.
- Explain why a correlation does not show a cause, and what a confounder is.
- Name four problems in training data: class imbalance, biased samples, labels that copy past decisions, wrong values.
- Explain why 99 percent accuracy can mean nothing, and check recall for the rare class.
- Tell supervised, unsupervised and reinforcement learning apart by what the data tells the learner; name agent, environment, action, reward and goal in an example.
- Tell classification from regression by the label.
- Spot a redundant feature; explain what a decision boundary is, and why one feature and a threshold may not be enough.
- Work out the Euclidean distance between two rows, the centroid of a cluster and the SSE of a clustering by hand.
- Tell hard clustering from soft.
- Read an association rule, and work out its support and confidence.

## If your class notes say something else

- T is what the system must do, P is how its results are scored, E is the data it learns from. Class notes had E as the class label, T as the unknown data, and P as the output. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)
- People still choose the task, prepare the data, check the results and answer for the system. Class notes said machine learning needs no human intervention. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)
- Fraud detection, spam filtering and customer segmentation are machine learning. Class notes listed them under data science only. Data science is not a circle around AI; it overlaps AI and machine learning. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)
- Spam rules can be written by hand. Machine learning is chosen because the rules grow too long and change too fast. [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)
- The country at the top of the chocolate-and-Nobel-prizes chart is Switzerland, not Sweden. [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)
- Diapers and beer is best read as an illustration. Class notes told it as fact, with shops moving their aisles; the chain is said never to have moved the products. [Where machine learning is used, and when to use it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)
- Imbalanced classes, biased samples and wrong values are separate problems with separate fixes. Class notes treated them as one. [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)
- What separates supervised from reinforcement learning is the feedback: a label gives the right answer, a reward only scores the action. Class notes said the difference was sorting by colour or by shape. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)
- A price is a label (or target), not a class label. "Class" is only for categories. Class notes called the price a class label. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)
- "Prediction problem" in class notes means regression. Classification predicts too. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)
- Separating classes is classification. Class notes said regression at that point. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)
- Of height, weight and BMI, any one can be worked out from the other two, so any one can be dropped. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)
- SSE: square each distance to the centroid, then add. [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)

## For the exam

Kinds of learning and T, P, E appear in half of the eight past mid-semester papers, worth 2 to 5 marks of 30. They are short-answer questions that ask for a reason.

Forms you will see:

- Weather data used to predict Sunny, Windy or Rainy: give T, P and E, and name two performance measures (accuracy, precision, recall, F1). This appeared word for word in two papers.
- Rainfall in millimetres: which technique and why (regression, because the answer is a number), with two measures (mean squared error and R-squared). Those measures are taught in [week 4](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/). Same two papers.
- A system that learned Go from human games, then from rewards while playing itself: supervised learning, then reinforcement learning. In two papers.
- Short scenarios where you name the kind of learning and justify it. Examples: reviews already labelled positive, negative or neutral (supervised, classification); unlabelled DNA sequences to group (unsupervised, clustering); yearly insurance claim amount (supervised, regression); a car that improves from feedback on its driving (reinforcement).

Classification metrics appear in seven of the eight papers, about 5 marks. This week gives the start: the confusion matrix, recall, and why accuracy misleads. Precision and F1 come in [week 2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). One paper gives 10,000 loans with 800 approved; model A is 95 percent accurate, model B 84 percent. No marks for choosing A on accuracy alone: always answering "rejected" already scores 92 percent. Look at recall and precision for the approved class.

None of the eight papers asks for a clustering or an SSE worked by hand.

Practise: write T, P and E for three problems of your own; name the kind of learning for ten short scenarios, one sentence of reason each; work out recall for both classes from a two-by-two table.
