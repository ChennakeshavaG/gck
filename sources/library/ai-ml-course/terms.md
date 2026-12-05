# Terms of the AI / ML course

One line per term of the field: the term, its meaning in plain words, the symbol used for
it if any, and the post that first explains it. Kept in the order the terms were met.
Read before writing a week; add to it when a week is handed over. See
`.claude/skills/ln/SKILL.md`.

Post paths below are under `library/ai-ml-course/semester-1/introduction-to-machine-learning/`
and are written as `ml/week-01/<file>`. Weeks 1 to 3 follow lecturer B. Terms that a removed draft explained
(lecturer A's week 1, kept in the git tag `ml-week-01-lecturer-a`) are left out until a post
of the course explains them.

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
| reward, penalty | A positive or negative number that scores an outcome |  | ml/week-01/04-kinds-of-learning |
| batch, mini-batch, online learning | Training on all the data at once; on pieces; one sample at a time |  | ml/week-02/04-batch-mini-batch-and-online-learning |
| instance-based, model-based learning | Keeping the examples and comparing at prediction time; boiling them into a model |  | ml/week-02/05-instance-based-and-model-based-learning |
| learning algorithm | The procedure training runs to produce a model from data |  | ml/week-01/01-what-machine-learning-is |
| lazy, eager learning | Doing the work only when asked for an answer (instance-based); building a model ahead of time (model-based) |  | ml/week-02/05-instance-based-and-model-based-learning |
| k-nearest neighbours | Answer by a vote of the k stored samples closest to the new one | k | ml/week-02/05-instance-based-and-model-based-learning |
| loss, objective function | One number for how wrong the model is; the number being optimised |  | ml/week-02/06-judging-a-model-and-the-workflow |
| regularization | An extra penalty that keeps a model simple |  | ml/week-02/06-judging-a-model-and-the-workflow |
| hyperparameter | A setting chosen before training, not learned |  | ml/week-02/06-judging-a-model-and-the-workflow |
| training set, test set | Data the model learns from; data held back to score it |  | ml/week-02/06-judging-a-model-and-the-workflow |
| generalization | Doing well on data never seen in training |  | ml/week-02/06-judging-a-model-and-the-workflow |
| interpretability | How easily a person can see why a model gave its answer |  | ml/week-02/06-judging-a-model-and-the-workflow |
| decision tree | A learned nested if / else of yes or no questions |  | ml/week-01/01-what-machine-learning-is |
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
| support (of a rule) | The share of all baskets that hold the items of a rule together |  | ml/week-01/06-unsupervised-learning |
| confidence (of a rule) | Of the baskets that hold X, the share that also hold Y |  | ml/week-01/06-unsupervised-learning |
| intercept | Where a line crosses the axis at x = 0; with the slope, one of a straight line's two numbers | b | ml/week-01/05-supervised-learning |
| DBSCAN | A clustering method that grows clusters from dense regions and leaves rows in sparse places in no cluster |  | ml/week-02/01-choosing-a-clustering |
| active learning | Choosing which rows to label next, starting with those the model is least sure about |  | ml/week-02/03-semi-supervised-learning |
| pseudo-label | A class a model predicts for an unlabelled row and then uses as if it were a label |  | ml/week-02/03-semi-supervised-learning |
| reference data | Data that rarely changes, such as the facts in a textbook, which suits batch learning |  | ml/week-02/04-batch-mini-batch-and-online-learning |
| F1 score | One number that combines precision and recall |  | ml/week-02/06-judging-a-model-and-the-workflow |
| sample (a set of rows) | A set of rows picked from a larger data set. The same word also means one row (see above); the post says which |  | ml/week-03/05-sampling-and-imbalanced-data |
| data quality | How far data is complete, trustworthy, consistent, correct, interpretable and usable on demand |  | ml/week-03/01-data-quality-noise-and-outliers |
| garbage in, garbage out | A model trained on poor data gives poor answers, whatever the model |  | ml/week-03/01-data-quality-noise-and-outliers |
| outlier | A value, or a row, far from the rest; it may be an error or a true case, and only checking tells which. (Noise: see overfitting, noise) |  | ml/week-03/01-data-quality-noise-and-outliers |
| data pre-processing | Everything done to raw data before a model sees it |  | ml/week-03/02-data-pre-processing-the-whole-picture |
| data engineering, feature engineering | Making the data good (cells and rows: clean, fill, sample, scale); shaping the columns to suit the model |  | ml/week-03/02-data-pre-processing-the-whole-picture |
| aggregation, group by | Combining several rows into one, such as a sum or mean per group |  | ml/week-03/02-data-pre-processing-the-whole-picture |
| feature construction | Building a new column from existing ones, such as BMI from weight and height |  | ml/week-03/02-data-pre-processing-the-whole-picture |
| data cleansing, inconsistent data, duplicate | Fixing a column's errors; one thing written several ways; a row recorded more than once |  | ml/week-03/03-cleaning-data-and-missing-values |
| missing value, imputation | A cell with no value; filling it with an estimate |  | ml/week-03/03-cleaning-data-and-missing-values |
| forward fill, interpolation, spline | Filling a gap with the last known value; with a value worked out from its neighbours; a smooth curve through the known points |  | ml/week-03/03-cleaning-data-and-missing-values |
| mean, median | The total divided by the count; the middle value once sorted, which one extreme value barely moves |  | ml/week-03/03-cleaning-data-and-missing-values |
| univariate analysis | Studying one column at a time |  | ml/week-03/04-finding-outliers |
| quartile, interquartile range (IQR) | The three cut points that split sorted values into four equal groups; Q3 minus Q1 | Q1, Q2, Q3 | ml/week-03/04-finding-outliers |
| box plot, whisker, fence | A drawing of the quartiles; its lines out to the furthest value inside the fences; the limits Q1 - 1.5 IQR and Q3 + 1.5 IQR, beyond which a value is flagged |  | ml/week-03/04-finding-outliers |
| histogram, violin plot | Counts of values per range, as bars; a box plot widened to show where values are dense |  | ml/week-03/04-finding-outliers |
| normal distribution, standard deviation | The bell-shaped distribution; the typical distance of values from their mean | sigma | ml/week-03/04-finding-outliers |
| 3 sigma rule | On bell-shaped data about 68, 95 and 99.7 percent of values lie within 1, 2 and 3 standard deviations of the mean; beyond 3 is flagged |  | ml/week-03/04-finding-outliers |
| representative sample | A sample that keeps the shape of the data it was picked from |  | ml/week-03/05-sampling-and-imbalanced-data |
| random, systematic, stratified, cluster sampling | Rows picked by chance; every nth row; a share from every group; whole groups picked |  | ml/week-03/05-sampling-and-imbalanced-data |
| under sampling, over sampling, synthetic data | Taking fewer rows of the common class; more (or repeated) rows of the rare class; rows that were made, not recorded |  | ml/week-03/05-sampling-and-imbalanced-data |
| feature scaling | Bringing columns to a common scale |  | ml/week-03/06-feature-scaling |
| min-max normalization | Rescaling a column so its smallest value is 0 and its largest is 1 (or another chosen range) |  | ml/week-03/06-feature-scaling |
| z-score standardization | Rescaling a column to mean 0 and standard deviation 1: subtract the mean, divide by the standard deviation | z | ml/week-03/06-feature-scaling |
| decimal scaling | Dividing a column by the power of ten that brings every value below 1 |  | ml/week-03/06-feature-scaling |
| feature selection, feature transformation | Keeping only the columns that help; turning a column into another form |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| principal component analysis (PCA) | A way to turn many columns into a few new ones that keep most of the variation; named only so far |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| discretization, binning | Turning a number column into a few ranges |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| equal width, equal depth binning | Bins that span the same range; bins that hold the same number of values |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| one hot encoding, label encoding | One 0 or 1 column per category; one number per category in a single column |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| dependent, independent variable | The column being predicted; a column it is predicted from | y, x | ml/week-03/09-linear-regression-the-setup |
| slope | How much y changes for one unit of x; with the intercept, one of a line's two numbers | m, theta_1 | ml/week-03/09-linear-regression-the-setup |
| hypothesis, hypothesis space | One candidate function from input to prediction; all the candidates a method can choose from | h_theta(x) | ml/week-03/08-the-words-of-the-textbook |
| regression coefficient, theta | A parameter of a regression model; theta_0 is the intercept (b) and theta_1 the slope (w) | theta | ml/week-03/09-linear-regression-the-setup |
| simple, multiple linear regression | A line from one feature; a weighted sum of several features | h(x) = theta^T x | ml/week-03/09-linear-regression-the-setup |
| polynomial regression, basis function | Fitting a curve by using powers of x as extra columns; a function of x used as such a column (named only so far) |  | ml/week-03/09-linear-regression-the-setup |
| probability estimation | Supervised learning where the output is a probability for each class |  | ml/week-03/08-the-words-of-the-textbook |
| residual | Actual value minus predicted value, for one row |  | ml/week-03/10-the-cost-function |
| cost function, mean squared error | One number for how badly a line fits all the rows: the squared residuals averaged (here halved as well) | J(theta) | ml/week-03/10-the-cost-function |
| variance | The standard deviation squared |  | ml/week-03/10-the-cost-function |
| convex | Shaped like one bowl, so there is a single lowest point |  | ml/week-03/10-the-cost-function |
| closed form solution, gradient descent | Finding the best parameters by a formula; by small repeated steps downhill. Named only; taught in week 4 |  | ml/week-03/10-the-cost-function |
| target function (target concept) | The true mapping from input to answer that learning tries to find; it is never seen directly, only through examples | f | ml/week-03/08-the-words-of-the-textbook |
| training example | One input together with its true answer | (x, f(x)) | ml/week-03/08-the-words-of-the-textbook |
| concept, positive and negative example | A target function with a yes or no answer; a row whose answer is yes, or no |  | ml/week-03/08-the-words-of-the-textbook |
| version space | The hypotheses of the hypothesis space that no training example has ruled out yet |  | ml/week-03/08-the-words-of-the-textbook |
| inductive learning hypothesis | The assumption that a hypothesis which fits enough training examples well will also fit unseen ones |  | ml/week-03/08-the-words-of-the-textbook |
