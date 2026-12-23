M = /library/ai-ml-course/semester-1/introduction-to-machine-learning (write links in full)

## Around the week
- First week of the subject, so no week before. Reader needs to know programming; no machine learning assumed.
- Main idea: when the rule cannot be written by hand but examples are plentiful, a program can be learned from the examples.
- This week: what a learning problem is; where machine learning is used and when it is the right tool; how bad training data gives a model that scores well and fails; the three kinds of learning (supervised, unsupervised, reinforcement); a first look at supervised learning and at clustering.
- The rest of the subject builds on these words: sample, feature, label, model, training.
- Subject covers mostly supervised and unsupervised learning, on structured data (tables).
- Pages build on each other, read in order.
- Supervised learning page has a demo: move a threshold over tumour sizes, count the mistakes. M/week-01/05-supervised-learning/
- Week after: M/week-02/ : choosing a clustering, more on reinforcement and semi-supervised learning, how training data is used (batch, mini-batch, online), judging a model, then data itself.

## What the reader can do
- explain how learning a program from examples differs from writing it by hand, and what goes in and what comes out in each
- state a learning problem by its task T, performance measure P and experience E
- place machine learning inside AI, with data science overlapping both
- name the samples, features and label of a table
- decide whether a problem needs machine learning
- tell a false positive from a false negative, and turn an error rate into mistakes per day
- explain why a correlation does not show a cause, and what a confounder is
- name four problems in training data: class imbalance, biased samples, labels that copy past decisions, wrong values
- explain why 99 percent accuracy can mean nothing, and check recall for the rare class
- tell supervised, unsupervised and reinforcement learning apart by what the data tells the learner; name agent, environment, action, reward and goal in an example
- tell classification from regression by the label
- spot a redundant feature; explain what a decision boundary is, and why one feature and a threshold may not be enough
- work out the Euclidean distance between two rows, the centroid of a cluster and the sum of squared errors (SSE) of a clustering by hand
- tell hard clustering from soft
- read an association rule, and work out its support and confidence

## Class notes differ
- T, P, E: T is what the system must do, P is how its results are scored, E is the data it learns from. Class first had E as the class label, T as the unknown data, P as the output. Post "What machine learning is": M/week-01/01-what-machine-learning-is/
- People still choose the task, prepare the data, check the results and answer for the system. Class said machine learning needs no human intervention. Same post.
- Fraud detection, spam filtering and customer segmentation are machine learning. Class listed them under data science only. Data science is not a circle around AI; it overlaps AI and machine learning. Same post.
- Spam rules can be written by hand. Machine learning is chosen because the rules grow too long and change too fast. Post "Where machine learning is used, and when to use it": M/week-01/02-where-machine-learning-is-used/
- Chocolate and Nobel prizes: the country at the top is Switzerland, not Sweden. Same post.
- Diapers and beer: best read as an illustration. Class told it as fact, with shops moving their aisles; the chain is said never to have moved the products. Same post.
- Imbalanced classes, biased samples and wrong values are separate problems with separate fixes. Class treated them as one. Post "When the training data is wrong": M/week-01/03-when-the-data-is-wrong/
- What separates supervised from reinforcement learning is the feedback: a label gives the right answer, a reward only scores the action. Class said the difference was sorting by colour or by shape. Post "Three kinds of learning": M/week-01/04-kinds-of-learning/
- A price is a label (or target), not a class label. "Class" is only for categories. Class called the price a class label. Post "Supervised learning": M/week-01/05-supervised-learning/
- "Prediction problem" in class means regression. Classification predicts too. Same post.
- Separating classes is classification. Class said regression at that point. Same post.
- Of height, weight and BMI, any one can be worked out from the other two, so any one can be dropped. Same post.
- SSE: square each distance to the centroid, then add. Post "Unsupervised learning: clustering": M/week-01/06-unsupervised-learning/

## Exam
- Kinds of learning, and T, P, E: in 4 of the 8 past mid-sem papers looked at, 2 to 5 marks of 30. Short answers with a reason.
- Forms seen:
  - Weather data used to predict Sunny, Windy or Rainy: give T, P and E, and name two performance measures (accuracy, precision, recall, F1). In two papers, word for word.
  - Rainfall in millimetres: which technique and why (regression, the answer is a number), with two measures: mean squared error and R squared. In the same two papers. These measures are taught in week 4: M/week-04/07-scoring-a-regression-model/
  - A system that learned the game of Go from human games, then from rewards while playing itself: supervised learning, then reinforcement learning. In two papers.
  - Short scenarios: name the kind of learning, and justify it. Examples: reviews already labelled positive, negative or neutral (supervised, classification); unlabelled DNA sequences to group (unsupervised, clustering); yearly insurance claim amount (supervised, regression); a car that improves from feedback on its driving (reinforcement).
- Class imbalance: classification metrics are in 7 of the 8 papers, about 5 marks. This week gives the start: the confusion matrix, recall, and why accuracy misleads. Precision and F1 come in week 2: M/week-02/06-judging-a-model-and-the-workflow/
  - One paper: 10,000 loans, 800 approved; model A 95 percent accurate, model B 84 percent. No marks for choosing A on accuracy alone: always answering "rejected" already scores 92 percent. Look at recall and precision for the approved class.
- None of the 8 mid-sem papers asks for a clustering or an SSE worked by hand.
- Practise: T, P and E for three problems of your own; the kind of learning for ten short scenarios, one sentence of reason each; recall for both classes from a two-by-two table.
