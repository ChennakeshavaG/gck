# Topic map: Machine Learning, weeks 1 and 2 (lecturer B)

One map for both weeks, because they are redone together at lecturer B's pace. Status: **approved by the owner on 2026-12-01**; Left out and Shared terms updated after the whole-week check.

Sources: `week-01/working_folder/transcript.md` (B, 2026-10-24) and
`week-02/working_folder/transcript.md` (B, 2026-10-31); slides are B's decks, numbered as in
each week's `slides.md` (week 1: module 1 deck "CS1"; week 2: module 1 deck slides 38 to 60, then
the module 2 deck "CS2", written "M2 slide N"). No handwritten notes this time.

Lecturer A's earlier week 1 (`week-01-draft/`) is kept for reference and brought together with
this at the end. Writers may reuse a figure, a demo or an explanation from it **only for a topic
B taught**, and only after checking it against B's version. What A taught beyond B's pace
(listed under "Left for later weeks") stays out of these posts.

Each week's `compare-with-draft.md` lists, with reasons, what B said that the draft missed and
the student questions; the choices below come from it, checked against the cleaned transcripts.

## The posts

| Week | # | File | Working title |
| --- | --- | --- | --- |
| 1 | 01 | `01-what-machine-learning-is` | What machine learning is |
| 1 | 02 | `02-where-machine-learning-is-used` | Where machine learning is used, and when to use it |
| 1 | 03 | `03-when-the-data-is-wrong` | When the training data is wrong |
| 1 | 04 | `04-kinds-of-learning` | Three kinds of learning |
| 1 | 05 | `05-supervised-learning` | Supervised learning |
| 1 | 06 | `06-unsupervised-learning` | Unsupervised learning: clustering |
| 2 | 01 | `01-choosing-a-clustering` | Choosing a clustering, and the rest of unsupervised learning |
| 2 | 02 | `02-reinforcement-learning` | Reinforcement learning |
| 2 | 03 | `03-semi-supervised-learning` | Semi-supervised learning |
| 2 | 04 | `04-batch-mini-batch-and-online-learning` | Batch, mini-batch and online learning |
| 2 | 05 | `05-instance-based-and-model-based-learning` | Instance-based and model-based learning |
| 2 | 06 | `06-judging-a-model-and-the-workflow` | Judging a model, and the machine learning workflow |
| 2 | 07 | `07-data-and-iid` | Data, and what IID means |
| 2 | 08 | `08-types-of-attribute` | Types of attribute |
| 2 | 09 | `09-what-real-data-looks-like` | What real data looks like |

Paths: posts in `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/`
and `week-02/`. Every title starts with `[Draft] `. `date`: 2026-10-24 for week 1, 2026-10-31 for
week 2.

---

## Week 1

### 01 What machine learning is

- **Transcript:** week 1, 00:02:52 to 00:03:55 (why know what happens inside a model), 00:24:24 to
  00:28:37 (what the course covers), 00:30:46 to 00:42:00, 01:04:15 to 01:14:00.
- **Slides:** 3, 8 (B's picture of ML inside AI), 9, 14, 15, 16, 17.
- **Headings:**
  1. Writing the rules, or learning them: ordinary programming against machine learning, with B's
     pass or fail example (add the marks, divide, compare with a cut-off) beside the learned version.
  2. What goes in and what comes out: data and known answers in, a model out. This picture is
     supervised learning; post 04 shows the other two kinds.
  3. The textbook definition: task T, performance P, experience E, with the handwriting and spam
     examples (slides 16, 17).
  4. Machine learning, AI and data science: the standard picture (ML is one part of AI; data science
     gets insight from data and overlaps both).
  5. Rows, columns and the answer column: sample, record, observation; feature, attribute, X;
     label, class label, target, Y, gold standard, annotations. The longer list comes in week 2 post 07.
  6. What this course covers: structured data in tables, assumed IID (explained in week 2 post 07);
     not text, time series, deep learning or neural networks, which come in later courses.
  7. Why know what happens inside a model: choosing features and models well; most of the time
     goes into preparing data (B: 60 to 70 percent).
- **Figures:** the two pipelines side by side (rules plus data to answers; data plus answers to a
  model); a table of student marks with pass or fail as the label; ML inside AI, data science overlapping.
- **Worked example:** the student marks table, done both ways.
- **Code:** a short Java method for the rule-based pass or fail; no ML code yet.
- **Questions kept:** Q12 (why "output" and not "class label": output covers class labels and
  numbers); Q13 (if we do not write the logic, what do we write: we choose a model and give it
  labelled data); Q14 with Q26 (do ML engineers write models: mostly they use existing ones and tune
  them); Q9 (is translation machine learning: yes, on text, outside this course).
- **Beyond the lecture:** the correct T, P, E mapping (B mapped them wrongly at 01:11:57: T is what
  the system must do, P how its results are scored, E the data it learns from). That a person still
  designs, checks and owns a learned system (B said ML needs no human intervention, then gave
  examples that contradict it).
- **Builds on / links:** links forward to 02, 03, 04, 05.
- **For the owner:** B's slide 8 picture is B's own; redraw it, or ask to copy it.

### 02 Where machine learning is used, and when to use it

- **Transcript:** week 1, 00:41:48 to 01:04:15 (the tour of applications), 01:18:48 to 01:28:38.
- **Slides:** 10 to 13 (use cases), 18 to 26.
- **Headings:**
  1. A tour by domain: phones (face unlock, text prediction, photo tagging), transport (best route,
     dynamic pricing), web services and recommendations, marketing and segmentation, security,
     finance (fraud, credit scoring, loan approval, anti-money laundering), customer support.
  2. How many mistakes are acceptable depends on the domain: card fraud tolerates about one false
     flag in 10,000; airport biometrics or military radar cannot tolerate one in 100 million.
  3. A flag starts a human review: in fraud and money laundering a model's flag goes to a person,
     and a bank asks "was this you?" before blocking a card (B's coffee example; the student's
     account of structuring transfers under a reporting limit).
  4. Spam two ways: hand-written rules (the class's list: urgency, distress words, odd links,
     fear of missing out) against a learned filter in the same pipeline (slides 18, 19), then
     automating the retraining loop (slide 20).
  5. When to use machine learning (slides 21 to 26): too much data to do by hand (one photo against
     a photo every minute; organ segmentation in MRI), expertise people cannot explain (telling a
     handwritten 2 from a 7), problems that need a model per person (personalised medicine),
     hidden patterns.
  6. A pattern is not a cause: chocolate and Nobel prizes, with national wealth behind both; the
     diapers and drinks story as a pattern found in sales data (association rules are explained in 06).
  7. Optional short aside: self-driving cars and their ethical questions (who is protected, who is
     accountable).
- **Figures:** the two spam pipelines (rules box swapped for a learned model); a confounder diagram
  (wealth pointing to both chocolate and prizes).
- **Questions kept:** C1 (the student's anti-money-laundering account, without its garbled numbers);
  the follow-up that a person reviews every flag to remove false positives; Q11 folded into heading 1.
- **Beyond the lecture:** "correlation is not causation" with the hidden common cause named;
  the chocolate chart's top country checked before it is named.
- **Builds on / links:** 01; links to 03 (one-sided data), 06 (association).
- **For the owner:** the robot vacuum lawsuit story (01:21:56) is left out unless you want it; it
  is unverified.

### 03 When the training data is wrong

- **Transcript:** week 1, 01:14:00 to 01:18:48, 01:41:52 to 01:46:07.
- **Slides:** 33.
- **Headings:**
  1. A model learns only what its examples show it.
  2. Class imbalance: 9,900 positive and 100 negative records; a model that always says "positive"
     scores 99 percent and finds no negative case. Why accuracy hides it; what shows it (the count
     of each kind of mistake).
  3. Biased samples: data that does not represent the people the model will meet. B's cases: a
     photo app that labelled Black people as an animal, a recruiting tool that learned to reject
     women, face recognition with more false matches for some groups.
  4. Look before you train: exploratory data analysis (EDA) first: count the classes, look at each
     feature, check what the chosen model assumes (B's example: a model that expects normally
     distributed input).
  5. What is done about it: collect more of the rare class, resample, weight the classes,
     stratified splits (named only; later weeks teach them).
- **Figures:** a bar of 9,900 against 100; a 2 by 2 table of what the "always positive" model gets
  right and wrong.
- **Worked example:** the 99 percent model, worked by hand.
- **Questions kept:** Q15 (how do we know data is corrupted or biased) and Q16 (is there a
  checklist: no, EDA), with the correction that B treated three problems as one: imbalance,
  wrong values, and unrepresentative samples.
- **Beyond the lecture:** the three problems kept apart; the remedies in heading 5; recall for the
  rare class named as the measure, taught properly later.
- **Builds on / links:** 01, 02; week 2 post 06 returns to accuracy (45 cats and 5 dogs).
- **For the owner:** the details of the three real cases are written from general knowledge, not
  B's wording, which had errors.

### 04 Three kinds of learning

- **Transcript:** week 1, 00:37:23 to 00:39:45, 01:28:38 to 01:33:54.
- **Slides:** 27, 28.
- **Headings:**
  1. The kind of data decides the kind of learning: with an answer column (supervised), without one
     (unsupervised), or by acting and being scored (reinforcement).
  2. The button picture (slide 28): sorting buttons into a tray of coloured cups (labels known)
     against sorting a heap with no cups (labels unknown).
  3. A first look at reinforcement learning: agent, environment, action, reward and penalty, goal
     (the largest total reward), with B's lab rat and the child sorting shapes; the full post is in
     week 2.
  4. Semi-supervised learning in one paragraph (a few labels, many without), and that this course
     does not teach it in depth; week 2 post 03 shows B's example.
  5. Which posts come next: 05, 06, and week 2 posts 01 to 03.
- **Figures:** a three-column picture of the three kinds and what data each needs; the rat example
  mapped onto agent, environment, action, reward.
- **Questions kept:** none from students; the instructor's question "when is learning supervised".
- **Builds on / links:** 01; links to 05, 06, week 2 post 02.

### 05 Supervised learning

- **Transcript:** week 1, 01:33:54 to 01:42:00, 01:46:07 to 01:52:05.
- **Slides:** 29 to 32, 34 to 37.
- **Headings:**
  1. A table with an answer column: the job offer table (slide 29); counting features and samples.
  2. Classification and regression: the job table (yes or no) against the used car table (a price,
     slide 30). The question decides which column is the label (Q17: brand could be the label).
  3. Improving a classifier: more samples, more useful features, fewer redundant ones. A redundant
     feature can be worked out from others (BMI from height and weight). A rule read off five rows
     (CGPA 8.4 and above) cannot be trusted.
  4. One feature is not enough: tumour size against a cut-off of 15.5 mm fails (slides 31, 32);
     a model learns a function f that maps x to y, and with two features (size and age, slide 34) a
     line separates the classes: the decision boundary.
  5. The methods this course teaches (slide 35): linear and logistic regression, naive Bayes, SVMs,
     decision trees and random forests; neural networks are not in this course.
  6. The supervised workflow (slide 36): a person designs the features (B's class exercise: colour,
     shape, weight, number of legs, shape of tail), chooses how fine the label is (fruit or animal,
     or six kinds), trains, then extracts the same features from each new item before predicting.
  7. Regression (slide 37): predicting a number, with the sea ice chart as the example.
- **Figures:** the job and car tables; tumour sizes on a line with the cut-off and the two healthy
  patients past it; size against age with a separating line; the workflow (training and prediction
  rows sharing one feature step); a regression line through points.
- **Demo:** the draft's tumour threshold demo may be reused (check it against slides 31, 32).
- **Questions kept:** Q17 (brand as the label); the instructor's questions on redundant features
  and on which features to extract; Q18 left out.
- **Beyond the lecture:** y = f(x) written in maths with each symbol explained; the term "feature
  extraction"; why reading a rule off five rows is not learning.
- **Builds on / links:** 01, 03, 04; week 2 post 05 (decision boundaries again), week 2 post 07
  (correlated features).

### 06 Unsupervised learning: clustering

- **Transcript:** week 1, 01:52:05 to 02:03:47, and the questions 02:03:47 to 02:09:18.
- **Slides:** 38 to 42.
- **Headings:**
  1. No answer column: group similar rows. The aim: small distances inside a cluster, large
     distances between clusters (slide 38), with distance explained (straight-line distance between
     rows treated as points).
  2. A person reads the clusters: names them, merges two that mean the same thing (B's benign and
     malignant example).
  3. Hard and soft clustering: one cluster per point, or a share in each (0.3 and 0.7). B's
     cricketers and politicians example. Gaussian mixture models give soft results (named only;
     B says soft clustering is not taught further). A soft result can be made hard by taking the
     largest share.
  4. How many clusters: two, three or four spending groups (slide 40); five brain regions or fifty
     sub-regions. The right number depends on the question being asked.
  5. Association rules: people who buy X tend to buy Y (milk and bread, diapers and drinks); this
     course does not teach the algorithms.
  6. Uses and methods (slides 41, 42): segmentation, recommendation, targeted marketing; k-means,
     hierarchical clustering, expectation maximisation; t-SNE plots for looking at data.
  7. Scoring a clustering: the sum of squared errors (Q27), with the centroid (the average of a
     cluster's rows), a small worked example, and its limit (it always falls as clusters are added).
- **Figures:** points in three clusters with inside and between distances marked; soft membership
  as bars for the five people; a brain split five ways and fifty ways (or spending groups two, three,
  four ways).
- **Worked example:** SSE for two small clusters of three points each.
- **Questions kept:** Q19 (explain hard and soft again), Q20 (in the end each point is tagged to
  one cluster anyway), Q21 (with millions of points, how to choose soft or hard), Q25 (a point at
  0.5 and 0.5), Q27 (how is unsupervised learning scored), each with the fuller answers in
  `compare-with-draft.md`.
- **Beyond the lecture:** the distance formula; the SSE formula and worked example (B: taught in
  session 15 or 16); converting soft to hard.
- **Builds on / links:** 04; week 2 post 01 continues.

---

## Week 2

### 01 Choosing a clustering, and the rest of unsupervised learning

- **Transcript:** week 2, 00:00:18 to 00:29:00 (the recap from 00:01:13 is used only where it adds
  something).
- **Slides:** 38 to 43.
- **Headings:**
  1. The number of clusters is chosen before clustering, hard or soft (correcting a student's chat
     message): B's brain example, six clusters found, one region split in two, merged back to five.
  2. The same data, different clusterings: left and right halves of the brain (hard) against
     regions for the senses that span both halves.
  3. Spam done both ways (B's drawing): labelled mail and a classifier, or 50 unlabelled mails
     clustered into 30 and 20, then inspected and named.
  4. Why spam filters lag: spammers change tactics before the model relearns (links week 1 post 02);
     no model learns without seeing examples.
  5. The unsupervised workflow (slide 43): features from cat and dog pictures (ear shape, nose
     shape, tail length, weight), clustering, then assigning a new picture to the nearest centroid.
  6. Dimensionality reduction: 500 people by 22,000 genes; PCA and t-SNE named; not taught in this
     course.
  7. More methods, names only: DBSCAN, spectral clustering; Google News as nested topics.
- **Figures:** the spam table both ways; the unsupervised workflow; a wide gene table.
- **Questions kept:** the question on how hard and soft clustering are written mathematically
  (unanswered in class: answer briefly), the "number of clusters is flexible in soft clustering"
  chat message (corrected), the spam questions at 00:20:06 and 00:20:42, the chat questions at
  00:24:21. Left out: the generative against decision models question (off topic).
- **Beyond the lecture:** a short mathematical picture of hard (one cluster index per point)
  against soft (a vector of shares adding to 1).
- **Builds on / links:** week 1 posts 02, 06.

### 02 Reinforcement learning

- **Transcript:** week 2, 00:28:56 to 00:37:41.
- **Slides:** 44 to 49.
- **Headings:**
  1. Learning by trial and error, scored by rewards and penalties (recap of week 1 post 04's terms).
  2. Three examples: a self-driving car (+20 for obeying a signal, -100 for not), a dog fetching a
     ball, a robot that must reach water and avoid fire (slides 45 to 47).
  3. Who gives the reward: a person designs it (B: a full session later).
  4. How it differs from the other two kinds: no answer column; the goal is the largest total reward.
  5. The three kinds side by side (slides 48, 49), with the summary tree.
- **Figures:** the agent and environment loop; the robot grid with fire and water.
- **Questions kept:** 00:32:25 (who gives the reward), 00:33:02 (main difference from the others),
  00:33:53 (are model-training jobs the same thing).
- **Beyond the lecture:** corrections: boosting and bagging are ensemble methods for supervised
  learning, not reinforcement learning (B said otherwise at 00:33:15); unsupervised learning does
  fit a model to data, so "no training" (B, slide 49) means no labelled answers, not no fitting;
  the "teaching agents" jobs B confirmed are mostly human feedback for language models, which is
  related but not the same.
- **Left for later:** state, policy, exploration and credit assignment (A's draft post 6), until
  B's reinforcement learning session.

### 03 Semi-supervised learning

- **Transcript:** week 2, 00:36:40 to 00:47:50.
- **Slides:** 50.
- **Headings:**
  1. Labels cost money: an MRI study, 300 images per patient, about $20 per patient to label;
     what the three views (sagittal, coronal, axial) are, in one line.
  2. Old labelled data and new unlabelled data side by side: 3,000 new patients since the
     labelled set was made.
  3. Is old labelled data still good: trusted labels (the "gold standard"), but new patterns appear.
  4. B's way of labelling one new point: look at its nearest labelled neighbours (named k-nearest
     neighbours; explained in post 05); Google Photos tagging a face after one or two tags.
  5. The usual methods, briefly: train on the labelled rows, label the confident unlabelled rows,
     retrain (self-training); or cluster everything and pass labels within clusters.
- **Questions kept:** 00:42:18 and 00:42:40 / 00:43:10 (is historical data reliable; must we pay
  for new labels), 00:47:27 (is this classification).
- **Beyond the lecture:** corrections: semi-supervised learning is usually classification with some
  labels missing (B said it is neither classification nor clustering); B's method uses only the
  labelled points, so it is k-nearest neighbours, and the unlabelled points need a method that uses
  them, as in heading 5.

### 04 Batch, mini-batch and online learning

- **Transcript:** week 2, 00:47:50 to 01:02:27.
- **Slides:** 51, 52.
- **Headings:**
  1. Batch learning: train on all the data, tune, freeze, deploy; every change of setting means
     training again (B's radio tuning), so it is done offline and the deployed model stops learning.
  2. When data keeps arriving: mini-batch (B's sense: retrain on what has gathered since the last
     update, each day, week or fortnight) and online (learn from each new record as it comes).
  3. Two meanings of "mini-batch": B's periodic updates, and the training sense of small pieces of
     data within one pass. Say both, so later weeks do not confuse them.
  4. Every approach starts from a model trained on historical data.
  5. What changes and what stays: the features stay fixed while the patterns shift (concept drift).
  6. Choosing for a problem: B's quiz (stock prices, spam, streaming, fraud, recommendations) as a
     "Try it" set, with the reasons.
  7. The fraud debate: a new kind of fraud and a new category; how fast labelled data arrives and
     what retraining costs.
- **Figures:** three timelines (one training run; regular retraining; continuous updates).
- **Questions kept:** 00:51:33, 00:52:39, 00:53:35, 00:56:28, 00:57:20, 00:59:00, 01:00:33.
- **Beyond the lecture:** the term concept drift; a new class cannot be predicted by a model that
  never saw it, whatever the update schedule; "32 per batch" is a common default for the training
  sense of mini-batch, not a rule (B mentioned it as something she read).

### 05 Instance-based and model-based learning

- **Transcript:** week 2, 01:02:27 to 01:08:15.
- **Slides:** 53.
- **Headings:**
  1. Keep the examples and compare when asked: instance-based (lazy) learning; k-nearest neighbours
     with three neighbours and a majority vote.
  2. Learn a model ahead of time: model-based (eager) learning; decision trees, SVMs, regression,
     neural networks; the decision boundary does the work.
  3. When the classes are mixed (B: later sessions teach how the boundary is learned).
  4. Overfitting: a boundary that bends round every training point fits this data and fails on new
     data.
  5. The boundary is an equation: what a model "records" is its parameters.
- **Figures:** the two pictures of slide 53 redrawn (neighbours of a new point; a boundary); a
  smooth boundary against an overfitted one.
- **Demo:** the draft's k-nearest-neighbours material may be reused if it matches.
- **Questions kept:** 01:06:13, 01:06:40, 01:07:54.
- **Beyond the lecture:** the cost trade-off in one line (lazy: cheap to train, slow to answer;
  eager: the reverse); B's example equation ax² + by + c fixed to a correct boundary form.
- **Left for later:** the choice of k, cost tables and four-way comparison in A's draft post 7.

### 06 Judging a model, and the machine learning workflow

- **Transcript:** week 2, 01:16:54 to 01:24:47, and 01:24:47 to 01:26:50 (the three components).
- **Slides:** 54, 56 to 59; M2 slides 5, 6.
- **Headings:**
  1. Accuracy against interpretability (slide 56): a chart of opinion, not measurement; black boxes.
  2. Why accuracy alone misleads: 45 cats and 5 dogs, a model that says "cat" every time scores
     90 percent and finds no dog (links week 1 post 03); B's fraud rate of one in 50,000 makes it
     sharper. Precision, recall and F1 named for later.
  3. The workflow (slides 57, 58): decide whether to use machine learning at all, gather and prepare
     data, choose a model, train and tune, check, and go back to the data or to the tuning when
     the results are poor.
  4. The car price example (slide 59): a toy, to show the steps.
  5. Every problem has three parts (M2 slides 5, 6): data, training, and testing; what validation
     adds (a separate set for choosing settings, so the test set stays untouched).
  6. Tools, one paragraph: scikit-learn, PyTorch, TensorFlow (slide 54).
- **Figures:** a 2 by 2 table for the cat model; the workflow as a loop.
- **Questions kept:** the class's answers to "is the model actually predicting"; 01:16:16 (a first
  worked example: linear regression comes next).
- **Beyond the lecture:** validation set against test set (B used the words as one); training,
  parameter fitting and hyperparameter tuning are different things (B said they are the same).
- **Left for later:** absolute error, the objective function and the median demo in A's draft
  post 7, until B's regression sessions.

### 07 Data, and what IID means

- **Transcript:** week 2, 01:26:50 to 01:39:04.
- **Slides:** M2 slides 4, 7, 8.
- **Headings:**
  1. Most failures come from the data, not the model.
  2. IID, the correct version: rows independent of each other, and all rows (training and test)
     from the same distribution. Examples that break it: consecutive stock prices, many rows from
     one patient, test data from a different hospital.
  3. B's gene example, read correctly: two genes that rise and fall together are correlated
     features, so one can be dropped; that is redundancy (week 1 post 05), not what IID is about.
  4. Kinds of data: text, images, audio, video, time series, genomic sequences, graphs, spatial
     data, structured tables; this course uses structured tables.
  5. More names for rows and columns, and where each is used: dimension, measurement, variable;
     tuple, entity, object, data point.
- **Figures:** a table showing IID rows against rows that depend on each other.
- **Questions kept:** the class's answers on kinds of data are folded into heading 4.
- **Beyond the lecture:** the correct IID definition (B said independent means the features are
  uncorrelated, 01:28:10); why IID matters (a test score means something only if test rows come
  from the same distribution as the ones the model will meet).
- **For the owner:** this post corrects B more than any other; please read heading 2 and 3 closely.

### 08 Types of attribute

- **Transcript:** week 2, 01:39:04 to 01:41:04, 01:51:40 to 01:56:28.
- **Slides:** M2 slides 9, 10, 12.
- **Headings:**
  1. Categorical: nominal (eye colour) and ordinal (shirt size).
  2. Quantitative: discrete (counts) and continuous (measurements).
  3. Interval and ratio: no true zero (day of the month, Celsius, IQ) against a true zero (rupees,
     Kelvin).
  4. Binary attributes, symmetric and asymmetric: in an asymmetric one only the 1 carries
     information, so two rows that both have 0 are not alike for that reason (two baskets that both
     lack caviar); in a symmetric one both values carry equal information.
  5. Reading a real table: B's bank table (slide 12) column by column.
- **Figures:** the attribute type tree.
- **Questions kept:** 01:54:32 (nominal against ordinal), 01:55:08, 01:55:56, 01:56:07 (is
  "priority customer" ordinal), answered with the correct definition.
- **Beyond the lecture:** the correct meaning of asymmetric binary (B's "one value matters more"
  confused the class); why the type decides which operations and distances make sense.

### 09 What real data looks like

- **Transcript:** week 2, 01:41:04 to 01:51:40, 01:56:28 to 02:05:31.
- **Slides:** M2 slides 11, 13 to 18.
- **Headings:**
  1. Many columns: 200 patients by 20,000 genes; why that is hard to see and hard to learn from.
  2. Sparse: most cells are 0 (genes not expressed; items not bought).
  3. Resolution: detail fine enough to show the pattern (a CT scan against a blurry image).
  4. Far more columns than rows: small n, large p, and the curse of dimensionality.
  5. Turning other data into a table: transactions into a 0 and 1 item matrix (M2 slide 13);
     documents into a term count matrix (14); people into a network (15); places and times
     (16, 17); DNA sequences into one value per gene (18).
- **Figures:** a sparse 0 and 1 matrix; a document term matrix from three short documents.
- **Questions kept:** 01:42:28, 01:42:39, 01:46:42, 01:47:42, 01:48:09, 01:48:40, 01:49:16,
  01:50:55, 01:51:40, 02:03:26, 02:05:11.
- **Beyond the lecture:** the curse of dimensionality explained properly (B used it as another name
  for small n, large p); stock prices are time series, heart rate and ECG are signals over time.

---

## Left out

| Week | Time | What | Why |
| --- | --- | --- | --- |
| 1 | 00:00:03 to 00:02:52, 00:03:55 to 00:24:24 | Greetings, materials, portal, sections, evaluation, labs, webinars, Python setup, instructor background | Course logistics |
| 1 | 00:28:37 to 00:30:46 | Modules, textbook, evaluation, prerequisites, lab plan (slides 4 to 7) | Logistics; prerequisites go on the week page in one line |
| 1 | 00:53:36 to 00:54:36 | "Self-driving" named after the self-* properties of living cells | A doubtful aside, not confirmed |
| 1 | 01:05:16 to 01:06:16 | Ordinary programming as "filter, funnel, focus" | The lecturer's own framing; post 01 explains ordinary programming without it |
| 1 | 01:21:56 to 01:22:56 | The robot vacuum lawsuit | An unverified story (owner may bring it back) |
| 1 | 02:03:50 to 02:04:28 | Questions on revision, recordings, slides, optimisation reading | Logistics, off topic |
| 2 | 00:09:08 to 00:10:03 | Generative against decision models | Off topic |
| 2 | 01:08:15 to 01:16:41 | Lab access (LabWare, Prayog Shala), textbooks | Logistics |
| 2 | 01:24:20 to 01:24:36 | References, the break | Logistics |
| 2 | 02:05:31 to 02:07:45 | Next class, holiday, slide deck, class timings | Logistics |

Student questions not kept (all logistics or repeats): week 1 Q1 to Q8, Q10, Q18, Q22 to Q24;
week 2 the lab and textbook questions between 01:09:04 and 01:16:16.

## Left for later weeks (in A's draft, beyond B's pace)

Reinforcement learning past the basic terms; the semi-supervised method in A's draft post 5; the
pass (epoch) and why mini-batches help training; the cost and four-way tables for instance-based
and model-based learning; the choice of k; hypothesis, absolute error, the objective function and
the median demo; the 70 to 30 split and generalisation in detail; simulators and generated data;
the whole lab (the zoo data and the decision tree). B says the next sessions teach regression,
optimisation and evaluation, where most of this returns.

## Shared terms

Each term is explained once, in the post named; other posts give a one-line reminder and a link.

| Term | Post |
| --- | --- |
| machine learning, model, training | W1 01 |
| task, performance measure, experience (T, P, E) | W1 01 |
| sample, record, observation; feature, attribute, X; label, class label, target, Y | W1 01 |
| structured data | W1 01 |
| false positive | W1 02 |
| correlation, causation | W1 02 |
| class imbalance, biased sample, exploratory data analysis (EDA) | W1 03 |
| accuracy, confusion matrix, recall | W1 03 |
| supervised, unsupervised, reinforcement learning | W1 04 |
| agent, environment, action, reward, penalty, goal | W1 04 |
| semi-supervised learning (first mention) | W1 04 |
| classification, regression, class, classifier | W1 05 |
| redundant feature | W1 05 |
| function to learn (y = f(x)), threshold, decision boundary | W1 05 |
| feature extraction | W1 05 |
| clustering, cluster, intra-cluster and inter-cluster distance, Euclidean distance | W1 06 |
| hard clustering, soft clustering | W1 06 |
| association rule | W1 06 |
| centroid, sum of squared errors (SSE) | W1 06 |
| dimensionality reduction | W2 01 |
| batch, mini-batch, online learning; concept drift | W2 04 |
| k-nearest neighbours, instance-based (lazy), model-based (eager) | W2 05 |
| overfitting, parameter | W2 05 |
| interpretability, precision, F1, majority-class baseline | W2 06 |
| validation set, test set, hyperparameter | W2 06 |
| IID | W2 07 |
| nominal, ordinal, discrete, continuous, interval, ratio, symmetric and asymmetric binary | W2 08 |
| sparse data, small n large p, curse of dimensionality | W2 09 |

## For the owner to decide

1. **The split.** Six posts for week 1, nine for week 2, as above. Week 2 is long because B
   finished module 1 and started module 2 in one lecture.
2. **The sample post.** Recommended: week 1 post 01, written first and shown to you before the others.
3. **Reusing the draft.** Writers may reuse a figure, demo or explanation from `week-01-draft/` for a
   topic B taught, after checking it against B (recommended; it saves work and keeps what you
   already saw).
4. **B's mistakes.** The posts give the correct version and do not mention B. Each correction is
   listed above under "Beyond the lecture" and goes on the week page's "To check" list.
