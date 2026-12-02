# Terms of the AI / ML course

One line per term of the field: the term, its meaning in plain words, the symbol used for
it if any, and the post that first explains it. Kept in the order the terms were met.
Read before writing a week; add to it when a week is handed over. See
`.claude/skills/ln/SKILL.md`.

Post paths below are under `library/ai-ml-course/semester-1/introduction-to-machine-learning/`
and are written as `ml/week-01/<file>`. Weeks 1 and 2 follow lecturer B. `ml/week-01-draft/` is
lecturer A's earlier week 1, kept until the two are brought together: terms that only it
explains so far point there.

| Term | Meaning | Symbol | First explained in |
| --- | --- | --- | --- |
| machine learning | Building a program by learning it from examples, instead of writing it |  | ml/week-01/01-what-machine-learning-is |
| program (in machine learning) | The mapping from input to output; what comes out of learning |  | ml/week-01/01-what-machine-learning-is |
| model | The learned thing that turns a new input into an answer |  | ml/week-01/01-what-machine-learning-is |
| training | Building the model from the data |  | ml/week-01/01-what-machine-learning-is |
| task | What the system has to do | T | ml/week-01/01-what-machine-learning-is |
| performance measure | A computed number that says how well the task is done | P | ml/week-01/01-what-machine-learning-is |
| experience | The data the system learns from | E | ml/week-01/01-what-machine-learning-is |
| sample | One row of a data set: one recorded case |  | ml/week-01/01-what-machine-learning-is |
| feature, attribute | One column of a data set: one thing recorded about every case |  | ml/week-01/01-what-machine-learning-is |
| simulator | A program that imitates the real setting, so a system can try actions at no real cost |  | ml/week-01-draft/01-what-machine-learning-is |
| generative adversarial network (GAN) | A pair of models used to generate data that resembles real data |  | ml/week-01-draft/01-what-machine-learning-is |
| ham | Genuine mail, as opposed to spam |  | ml/week-01/02-where-machine-learning-is-used |
| supervised learning | Learning from data in which every example carries its answer |  | ml/week-01/04-kinds-of-learning |
| unsupervised learning | Learning from data with no answers: finding structure |  | ml/week-01/04-kinds-of-learning |
| reinforcement learning | Learning by acting and receiving rewards or penalties, often late |  | ml/week-01/04-kinds-of-learning |
| label, target | The answer column of a data set | y | ml/week-01/01-what-machine-learning-is |
| labelled, unlabelled data | Data with, or without, the answer column |  | ml/week-01/04-kinds-of-learning |
| input | The features of one sample, taken together | x | ml/week-01/05-supervised-learning |
| function to learn | The mapping from input to target that training looks for | f, y = f(x) | ml/week-01/05-supervised-learning |
| classification | Supervised learning where the target is a category |  | ml/week-01/05-supervised-learning |
| class, classifier | One of the categories; a model that outputs one |  | ml/week-01/05-supervised-learning |
| threshold | The cut-off value in a one-feature rule "if x > T, class A" | T (not the T of task) | ml/week-01/05-supervised-learning |
| parameter | A number the model learns in training | w, b | ml/week-02/05-instance-based-and-model-based-learning |
| binary, multi-class classification | A target with two values; with more than two |  | ml/week-01/05-supervised-learning |
| decision boundary | The border between the regions called one class and another |  | ml/week-01/05-supervised-learning |
| weighted sum | Each feature times its own number, added up |  | ml/week-02/05-instance-based-and-model-based-learning |
| regression, regressor | Supervised learning where the target is a number; a model that does it |  | ml/week-01/05-supervised-learning |
| fitting, regression line | Choosing a line's parameters to pass close to the points; the line that results |  | ml/week-01/05-supervised-learning |
| clustering, cluster | Sorting rows into groups nobody defined; one such group |  | ml/week-01/06-unsupervised-learning |
| Euclidean distance | Straight-line distance between two rows treated as points |  | ml/week-01/06-unsupervised-learning |
| intra-cluster, inter-cluster distance | Distance inside a group (kept small); between groups (kept large) |  | ml/week-01/06-unsupervised-learning |
| association | Finding rules of the form "people who buy X tend to buy Y" |  | ml/week-01/06-unsupervised-learning |
| dimensionality reduction | Turning many features into fewer |  | ml/week-02/01-choosing-a-clustering |
| centroid | The centre of a cluster: the average of its rows, feature by feature |  | ml/week-01/06-unsupervised-learning |
| semi-supervised learning | Learning from a few labelled rows and many unlabelled ones |  | ml/week-01/04-kinds-of-learning |
| agent, environment | The learner that acts; everything it acts on |  | ml/week-01/04-kinds-of-learning |
| action | What the agent does |  | ml/week-01/04-kinds-of-learning |
| state | The situation as the agent sees it |  | ml/week-01-draft/06-reinforcement-learning |
| reward, penalty | A positive or negative number that scores an outcome |  | ml/week-01/04-kinds-of-learning |
| policy | The rule from state to action; what reinforcement learning learns |  | ml/week-01-draft/06-reinforcement-learning |
| exploration, exploitation | Trying other actions to learn more; using what is known to be good |  | ml/week-01-draft/06-reinforcement-learning |
| credit assignment | Working out which earlier action earned a late reward |  | ml/week-01-draft/06-reinforcement-learning |
| self-play | A system playing against itself to make its own experience |  | ml/week-01-draft/06-reinforcement-learning |
| batch, mini-batch, online learning | Training on all the data at once; on pieces; one sample at a time |  | ml/week-02/04-batch-mini-batch-and-online-learning |
| pass (epoch) | One reading of the whole training data |  | ml/week-01-draft/07-from-data-to-a-model |
| instance-based, model-based learning | Keeping the examples and comparing at prediction time; boiling them into a model |  | ml/week-02/05-instance-based-and-model-based-learning |
| learning algorithm | The procedure training runs to produce a model from data |  | ml/week-01/01-what-machine-learning-is |
| lazy, eager learning | Doing the work only when asked for an answer (instance-based); building a model ahead of time (model-based) |  | ml/week-02/05-instance-based-and-model-based-learning |
| k-nearest neighbours | Answer by a vote of the k stored samples closest to the new one | k | ml/week-02/05-instance-based-and-model-based-learning |
| hypothesis | A candidate for the true relation between x and y | h, H0 | ml/week-01-draft/07-from-data-to-a-model |
| absolute (L1) error | How far a guess is from the true value, ignoring the sign |  | ml/week-01-draft/07-from-data-to-a-model |
| loss, objective function | One number for how wrong the model is; the number being optimised |  | ml/week-02/06-judging-a-model-and-the-workflow |
| optimization | The search for the parameters that make the loss smallest |  | ml/week-01-draft/07-from-data-to-a-model |
| regularization | An extra penalty that keeps a model simple |  | ml/week-02/06-judging-a-model-and-the-workflow |
| hyperparameter | A setting chosen before training, not learned |  | ml/week-02/06-judging-a-model-and-the-workflow |
| training set, test set | Data the model learns from; data held back to score it |  | ml/week-02/06-judging-a-model-and-the-workflow |
| generalization | Doing well on data never seen in training |  | ml/week-02/06-judging-a-model-and-the-workflow |
| interpretability | How easily a person can see why a model gave its answer |  | ml/week-02/06-judging-a-model-and-the-workflow |
| gradient, gradient descent | The slopes of the loss for every parameter; stepping downhill on them |  | ml/week-01-draft/07-from-data-to-a-model |
| decision tree | A learned nested if / else of yes or no questions |  | ml/week-01-draft/08-lab-a-first-decision-tree |
| root, leaf | The first question of a tree; an end point that gives the answer |  | ml/week-01-draft/08-lab-a-first-decision-tree |
| stratified split | A split that keeps each class's share the same in training and test |  | ml/week-01/03-when-the-data-is-wrong |
| accuracy | The share of test samples predicted correctly |  | ml/week-01/03-when-the-data-is-wrong |
| confusion matrix | A table of true class against predicted class |  | ml/week-01/03-when-the-data-is-wrong |
| structured, unstructured data | Data that fits a table with fixed columns; data that does not (text, images, sound) |  | ml/week-01/01-what-machine-learning-is |
| class label, gold standard, annotations | The label when it is a category; labels trusted to be correct; labels people added to raw data |  | ml/week-01/01-what-machine-learning-is |
| false positive, false negative | A case flagged that should not have been; a case missed that should have been flagged |  | ml/week-01/02-where-machine-learning-is-used |
| anomaly detection | Flagging cases unlike the usual ones, often for a person to review |  | ml/week-01/02-where-machine-learning-is-used |
| correlation, causation, confounder | Two things that rise and fall together; one making the other happen; a hidden cause behind both |  | ml/week-01/02-where-machine-learning-is-used |
| collaborative filtering, content-based recommendation | Recommending from what similar people chose; recommending items like ones the person chose |  | ml/week-01/02-where-machine-learning-is-used |
| class imbalance | One class far more common than another in the data |  | ml/week-01/03-when-the-data-is-wrong |
| biased sample, population | Collected rows that do not represent the cases the model will meet; all the cases of interest |  | ml/week-01/03-when-the-data-is-wrong |
| exploratory data analysis (EDA) | Looking at the data before training: counts, ranges, distributions |  | ml/week-01/03-when-the-data-is-wrong |
| recall | The share of the cases of one class that the model finds |  | ml/week-01/03-when-the-data-is-wrong |
| goal (reinforcement learning) | The largest total reward the agent can collect |  | ml/week-01/04-kinds-of-learning |
| redundant feature | A feature that can be worked out from others, so it adds nothing |  | ml/week-01/05-supervised-learning |
| feature extraction | Turning raw data into the columns a model learns from, done the same way in training and in use |  | ml/week-01/05-supervised-learning |
| hard, soft clustering | Each row in one cluster; each row with a share in every cluster |  | ml/week-01/06-unsupervised-learning |
| Gaussian mixture model | A clustering method that gives soft results from a bell-shaped curve per cluster |  | ml/week-01/06-unsupervised-learning |
| sum of squared errors (SSE) | The squared distances from each row to its cluster's centroid, added up; smaller means tighter clusters |  | ml/week-01/06-unsupervised-learning |
| dimensionality | The number of columns of the data | p | ml/week-02/01-choosing-a-clustering |
| hierarchical clustering, DBSCAN | Clustering into groups inside groups; clustering by dense regions, without choosing the number first |  | ml/week-02/01-choosing-a-clustering |
| reward function | The rule, written by a person, that scores what the agent does |  | ml/week-02/02-reinforcement-learning |
| ensemble, bagging, boosting, random forest | Many models combined; models trained on resamples and averaged; models trained in turn on the previous ones' mistakes; bagging over decision trees |  | ml/week-02/02-reinforcement-learning |
| self-training, pseudo-label | Labelling confident unlabelled rows with the model's own answers and training again; such a label |  | ml/week-02/03-semi-supervised-learning |
| cluster-then-label, active learning | Clustering everything, then passing labels within clusters; asking a person to label the cases the model is least sure of |  | ml/week-02/03-semi-supervised-learning |
| concept drift | The pattern between features and label changing over time while the features stay the same |  | ml/week-02/04-batch-mini-batch-and-online-learning |
| overfitting, noise | Fitting the training data so closely that new data goes wrong; random error in the data |  | ml/week-02/05-instance-based-and-model-based-learning |
| weights, bias | The numbers a linear model multiplies the features by; the number it adds | w, b | ml/week-02/05-instance-based-and-model-based-learning |
| validation set | Rows held back to choose settings, so the test set stays untouched |  | ml/week-02/06-judging-a-model-and-the-workflow |
| majority-class baseline | The accuracy of always answering the most common class |  | ml/week-02/06-judging-a-model-and-the-workflow |
| precision, F1 | Of the cases called a class, the share that are; a score combining precision and recall |  | ml/week-02/06-judging-a-model-and-the-workflow |
| IID | Rows independent of one another and all drawn from the same distribution |  | ml/week-02/07-data-and-iid |
| distribution | How often each possible value comes up | D | ml/week-02/07-data-and-iid |
| nominal, ordinal | Categories with no order; categories with an order |  | ml/week-02/08-types-of-attribute |
| discrete, continuous | Countable values; any value in a range |  | ml/week-02/08-types-of-attribute |
| interval, ratio | Equal steps but an agreed zero (Celsius); a true zero, so ratios mean something (kelvin, rupees) |  | ml/week-02/08-types-of-attribute |
| symmetric, asymmetric binary | A yes or no attribute where a match on either value counts as likeness; where only a match on one value does |  | ml/week-02/08-types-of-attribute |
| simple matching, Jaccard similarity | The share of attributes on which two rows agree; the same, ignoring attributes both rows lack |  | ml/week-02/08-types-of-attribute |
| sparse data | Data in which most cells are zero |  | ml/week-02/09-what-real-data-looks-like |
| high-dimensional, small n large p | Data with very many columns; far more columns than rows | n, p | ml/week-02/09-what-real-data-looks-like |
| curse of dimensionality | With many features the space thins out and distances become alike |  | ml/week-02/09-what-real-data-looks-like |
| resolution | How fine the scale of measurement is |  | ml/week-02/09-what-real-data-looks-like |
| token, term, document-term matrix | A unit text is split into; each distinct token; a table of documents by terms holding counts |  | ml/week-02/09-what-real-data-looks-like |
| time series, sequence data | Values recorded over time; items in order without time stamps, such as DNA |  | ml/week-02/09-what-real-data-looks-like |
