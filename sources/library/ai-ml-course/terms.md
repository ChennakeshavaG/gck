# Terms of the AI / ML course

One line per term of the field: the term, its meaning in plain words, the symbol used for
it if any, and the post that first explains it. Kept in the order the terms were met.
Read before writing a week; add to it when a week is handed over. See
`.claude/skills/ln/SKILL.md`.

Post paths below are under `library/ai-ml-course/semester-1/introduction-to-machine-learning/`
and are written as `ml/week-01/<file>`, or under
`library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/` and written as
`mfml/week-01/<file>`, or under
`library/ai-ml-course/semester-1/introduction-to-statistical-methods/` and written as
`ism/week-01/<file>`, or under
`library/ai-ml-course/semester-1/deep-neural-networks/` and written as `dnn/week-01/<file>`. Each subject has its own table below; a term already in the first
table is not repeated in the second. Weeks 1 to 3 of ml follow lecturer B. Terms that a removed draft explained
(lecturer A's week 1, kept in the git tag `ml-week-01-lecturer-a`) are left out until a post
of the course explains them.

## Introduction to Machine Learning

| Term | Meaning | Symbol | First explained in |
| --- | --- | --- | --- |
| machine learning | Building a program by learning it from examples, instead of writing it |  | ml/week-01/01-what-machine-learning-is |
| artificial intelligence (AI), data science | Computers doing things that need intelligence when people do them, with machine learning as one part; getting useful knowledge from data, which overlaps both |  | ml/week-01/01-what-machine-learning-is |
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
| association, association rule | Finding rules of the form "people who buy X tend to buy Y" |  | ml/week-01/06-unsupervised-learning |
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
| loss | One number for how wrong the model is on a set of rows; smaller is better |  | ml/week-02/06-judging-a-model-and-the-workflow |
| regularization | An extra penalty that keeps a model simple |  | ml/week-02/06-judging-a-model-and-the-workflow |
| hyperparameter | A setting chosen before training, not learned |  | ml/week-02/06-judging-a-model-and-the-workflow |
| training set, test set | Data the model learns from; data held back to score it |  | ml/week-02/06-judging-a-model-and-the-workflow |
| generalization | Doing well on data never seen in training |  | ml/week-02/06-judging-a-model-and-the-workflow |
| interpretability | How easily a person can see why a model gave its answer |  | ml/week-02/06-judging-a-model-and-the-workflow |
| decision tree | A learned nested if / else of yes or no questions |  | ml/week-01/01-what-machine-learning-is |
| stratified split | A split that keeps each class's share the same in training and test |  | ml/week-01/03-when-the-data-is-wrong |
| accuracy | The share of test samples predicted correctly |  | ml/week-01/03-when-the-data-is-wrong |
| confusion matrix | A table of true class against predicted class. In full: ml/week-06/05-the-measures-of-a-classifier |  | ml/week-01/03-when-the-data-is-wrong |
| structured, unstructured data | Data that fits a table with fixed columns; data that does not (text, images, sound) |  | ml/week-01/01-what-machine-learning-is |
| class label, gold standard, annotations | The label when it is a category; labels trusted to be correct; labels people added to raw data |  | ml/week-01/01-what-machine-learning-is |
| false positive, false negative | A case flagged that should not have been; a case missed that should have been flagged |  | ml/week-01/02-where-machine-learning-is-used |
| anomaly detection | Flagging cases unlike the usual ones, often for a person to review |  | ml/week-01/02-where-machine-learning-is-used |
| correlation, causation, confounder | Two things that rise and fall together; one making the other happen; a hidden cause behind both |  | ml/week-01/02-where-machine-learning-is-used |
| collaborative filtering, content-based recommendation | Recommending from what similar people chose; recommending items like ones the person chose |  | ml/week-01/02-where-machine-learning-is-used |
| class imbalance | One class far more common than another in the data |  | ml/week-01/03-when-the-data-is-wrong |
| biased sample, population | Collected rows that do not represent the cases the model will meet; all the cases of interest |  | ml/week-01/03-when-the-data-is-wrong |
| exploratory data analysis (EDA) | Looking at the data before training: counts, ranges, distributions |  | ml/week-01/03-when-the-data-is-wrong |
| recall | The share of the cases of one class that the model finds. In full: ml/week-06/05-the-measures-of-a-classifier |  | ml/week-01/03-when-the-data-is-wrong |
| goal (reinforcement learning) | The largest total reward the agent can collect |  | ml/week-01/04-kinds-of-learning |
| delayed feedback | A reward that arrives long after the action that earned it |  | ml/week-01/04-kinds-of-learning |
| redundant feature | A feature that can be worked out from others, so it adds nothing |  | ml/week-01/05-supervised-learning |
| feature extraction | Turning raw data into the columns a model learns from, done the same way in training and in use |  | ml/week-01/05-supervised-learning |
| hard, soft clustering | Each row in one cluster; each row with a share in every cluster |  | ml/week-01/06-unsupervised-learning |
| Gaussian mixture model | A clustering method that gives soft results from a bell-shaped curve per cluster |  | ml/week-01/06-unsupervised-learning |
| sum of squared errors (SSE) | The squared distances from each row to its cluster's centroid, added up; smaller means tighter clusters |  | ml/week-01/06-unsupervised-learning |
| elbow | The bend in the curve of lowest SSE against number of clusters, after which more clusters help little |  | ml/week-01/06-unsupervised-learning |
| dimensionality | The number of columns of the data | p | ml/week-02/01-choosing-a-clustering |
| hierarchical clustering, DBSCAN | Clustering into groups inside groups; clustering by dense regions, without choosing the number first, where a row in a sparse place joins no cluster |  | ml/week-02/01-choosing-a-clustering |
| reward function | The rule, written by a person, that scores what the agent does |  | ml/week-02/02-reinforcement-learning |
| ensemble, bagging, boosting, random forest | Many models combined; models trained on resamples and averaged; models trained in turn on the previous ones' mistakes; bagging over decision trees |  | ml/week-02/02-reinforcement-learning |
| self-training, pseudo-label | Labelling confident unlabelled rows with the model's own answers and training again; such a label |  | ml/week-02/03-semi-supervised-learning |
| cluster-then-label, active learning | Clustering everything, then passing labels within clusters; asking a person to label the cases the model is least sure of |  | ml/week-02/03-semi-supervised-learning |
| concept drift | A change over time in how the features relate to the answer, with the columns unchanged |  | ml/week-02/04-batch-mini-batch-and-online-learning |
| overfitting, noise | Fitting the training data so closely that new data goes wrong; random error in the data |  | ml/week-02/05-instance-based-and-model-based-learning |
| weights, bias | The numbers a linear model multiplies the features by; the number it adds | w, b | ml/week-02/05-instance-based-and-model-based-learning |
| validation set | Rows held back to choose settings, so the test set stays untouched |  | ml/week-02/06-judging-a-model-and-the-workflow |
| majority-class baseline | The accuracy of always answering the most common class |  | ml/week-02/06-judging-a-model-and-the-workflow |
| precision, F1 | Of the cases called a class, the share that are; a score combining precision and recall. In full: ml/week-06/05-the-measures-of-a-classifier |  | ml/week-02/06-judging-a-model-and-the-workflow |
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
| resolution | How fine the detail in the data is: how often a reading is taken, how many pixels an image has |  | ml/week-02/09-what-real-data-looks-like |
| expression level | How much a cell is using a gene, compared with healthy tissue; 1 means as much as usual |  | ml/week-02/09-what-real-data-looks-like |
| binarising | Turning each number into 1 when it is above a cut-off, and 0 when it is not |  | ml/week-02/09-what-real-data-looks-like |
| corpus | A collection of documents, one row per document |  | ml/week-02/09-what-real-data-looks-like |
| token, term, document-term matrix | A unit a text is cut into, usually a word; each distinct token; a table of documents by terms holding counts |  | ml/week-02/09-what-real-data-looks-like |
| network data (graph data) | Things and the links between them, such as people and who knows whom |  | ml/week-02/09-what-real-data-looks-like |
| spatial data | Where something happened, usually a latitude and a longitude; with a time column, spatio-temporal |  | ml/week-02/09-what-real-data-looks-like |
| time series, sequence data | The same measurement taken at successive times; symbols in order with no times attached, such as DNA |  | ml/week-02/09-what-real-data-looks-like |
| sequencing | Reading the bases of DNA or RNA in order |  | ml/week-02/09-what-real-data-looks-like |
| support (of a rule) | The share of all baskets that hold the items of a rule together |  | ml/week-01/06-unsupervised-learning |
| confidence (of a rule) | Of the baskets that hold X, the share that also hold Y |  | ml/week-01/06-unsupervised-learning |
| intercept | Where a line crosses the axis at x = 0; with the slope, one of a straight line's two numbers | b | ml/week-01/05-supervised-learning |
| reference data | Data that rarely changes, such as the facts in a textbook, which suits batch learning |  | ml/week-02/04-batch-mini-batch-and-online-learning |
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
| scaling by the largest value (max scaling, simple feature scaling) | Dividing a column by its largest value, or by its largest size when it has negative values; 0 and ratios are kept | x / max \|x\| | ml/week-03/06-feature-scaling |
| robust scaling | Subtracting the median and dividing by the interquartile range, so that a few outliers change the scale very little |  | ml/week-03/06-feature-scaling |
| row normalization | Dividing each row by its own L1 or L2 norm, so that every row has the same size; it does not put columns on a common scale |  | ml/week-03/06-feature-scaling |
| feature selection, feature transformation | Keeping only the columns that help; turning a column into another form |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| principal component analysis (PCA) | A way to turn many columns into a few new ones that keep most of the variation; named only so far |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| discretization, binning | Turning a number column into a few ranges |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| equal width, equal depth binning | Bins that span the same range; bins that hold the same number of values |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| one hot encoding, label encoding | One 0 or 1 column per category; one number per category in a single column |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| binarization (threshold) | Turning a number into 1 when it is above a chosen limit, the threshold, and 0 when it is equal to it or below; the same as binarising in ml/week-02/09-what-real-data-looks-like. Elsewhere the word can also mean one hot or dummy encoding | t | ml/week-03/07-feature-engineering-binning-and-encoding |
| dummy variable, dummy encoding | A 0 or 1 column that stands for a category; keeping k - 1 such columns for k categories, with the dropped category all 0s |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| effect encoding | Dummy encoding in which the dropped category's row is all -1 instead of all 0 |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| hash encoding | A fixed rule sends each category to one of a chosen number of columns, so some categories share a column |  | ml/week-03/07-feature-engineering-binning-and-encoding |
| target encoding | Replacing a category by the mean of the target over its training rows; one column, but the answer can leak into the input |  | ml/week-03/07-feature-engineering-binning-and-encoding |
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
| gradient of the cross entropy | The mean over the rows of prediction minus label, times the feature; the same form as for linear regression, with the sigmoid inside the prediction | (1/m) sum (h - y) x_j | ml/week-06/01-gradient-descent-for-logistic-regression |
| odds factor | What one unit more of a feature multiplies the odds by, the other features unchanged; an odds ratio | e^(theta_j) | ml/week-06/02-reading-and-regularizing-logistic-regression |
| separable data, growing weights | Rows that a straight boundary splits with no mistake; without a penalty the cost then keeps falling as the weights grow, with no lowest point |  | ml/week-06/02-reading-and-regularizing-logistic-regression |
| regularized logistic regression, C | Cross entropy plus a penalty on the weights; scikit-learn's setting, which runs the other way: a small C is a strong penalty | lambda, C | ml/week-06/02-reading-and-regularizing-logistic-regression |
| sentiment analysis, lexicon | Deciding whether a text is positive or negative; a list of words marked positive or negative by people |  | ml/week-06/03-sentiment-analysis-with-logistic-regression |
| stop word, lexical substitution | A very common word dropped before training, such as "the"; replacing words of one meaning by one word |  | ml/week-06/03-sentiment-analysis-with-logistic-regression |
| stemming, lemmatization | Cutting word endings by rules, which may leave something that is not a word; bringing a word to its dictionary form |  | ml/week-06/03-sentiment-analysis-with-logistic-regression |
| k-fold cross-validation, fold | Cutting the training rows into k parts, holding back each part once, and averaging the k scores; one such part | k | ml/week-06/04-validation-and-cross-validation |
| stratified k-fold | Folds that each keep the class shares of the whole data. Not the same as every row being tested once, which holds for every k-fold |  | ml/week-06/04-validation-and-cross-validation |
| leave-one-out cross-validation | k-fold with one row in each fold, so as many trainings as rows | k = m | ml/week-06/04-validation-and-cross-validation |
| true positive, false negative, false positive, true negative | The four counts of a two-class confusion matrix: found, missed, false alarm, rightly left alone | TP, FN, FP, TN | ml/week-06/05-the-measures-of-a-classifier |
| error rate, balanced accuracy | 1 minus accuracy; the mean of recall and specificity, so that both classes count equally |  | ml/week-06/05-the-measures-of-a-classifier |
| true positive rate, true negative rate | Other names for recall (sensitivity) and for specificity | TPR, TNR | ml/week-06/05-the-measures-of-a-classifier |
| false positive rate, false negative rate | The share of real negatives called positive, 1 minus specificity; the share of real positives missed, 1 minus recall | FPR, FNR | ml/week-06/05-the-measures-of-a-classifier |
| F-beta | F1 with a lean: beta above 1 leans to recall, below 1 to precision | F_beta = (1 + beta^2) P R / (beta^2 P + R) | ml/week-06/06-choosing-a-measure-and-handling-imbalance |
| cost-based threshold | The probability above which calling a row positive costs less than not; it holds when the probabilities can be trusted and right calls cost nothing | C_FP / (C_FP + C_FN) | ml/week-06/06-choosing-a-measure-and-handling-imbalance |
| class skew | Classes of unequal size; the rarer the positives, the lower the precision at the same recall and false positive rate |  | ml/week-06/06-choosing-a-measure-and-handling-imbalance |
| class weight | A number that multiplies the cost of every row of a class in training, larger for the rare class | w_c = m / (K m_c) | ml/week-06/06-choosing-a-measure-and-handling-imbalance |
| ROC curve | Recall against false positive rate, one point for each different score used as the threshold; tied rows give one point together |  | ml/week-06/07-the-roc-curve-and-auc |
| AUC | The area under the ROC curve: the chance that a random positive scores above a random negative, a tie counting half. It belongs to the whole curve, not to one threshold | AUC | ml/week-06/07-the-roc-curve-and-auc |
| trapezoid rule | Adding up an area strip by strip: the width times the mean of the two heights |  | ml/week-06/07-the-roc-curve-and-auc |
| precision-recall curve | Precision against recall over all thresholds; it shows false alarms that the ROC curve hides when positives are rare |  | ml/week-06/07-the-roc-curve-and-auc |
| one-vs-rest (one-vs-all) classifier | One model for each class, that class against all the others; the largest output wins | K models | ml/week-06/08-more-than-two-classes |
| one-vs-one classifier | One model for each pair of classes, trained on those two only; the class with the most votes wins | K(K-1)/2 models | ml/week-06/08-more-than-two-classes |
| micro average | A score from the counts of all classes added together; equal to accuracy when each row has one true and one predicted class |  | ml/week-06/08-more-than-two-classes |
| root node, internal node, leaf node, branch | The first question of a tree; a later question; an end that names a class; the line for one result of a question |  | ml/week-07/01-what-a-decision-tree-is |
| depth (of a tree) | The most questions on any path from root to leaf |  | ml/week-07/01-what-a-decision-tree-is |
| pure node, majority rule (majority voting) | A node whose rows are all one class; a mixed leaf answers with the most common class of its rows |  | ml/week-07/01-what-a-decision-tree-is |
| greedy algorithm | One that takes the best choice at this moment and never goes back to change it |  | ml/week-07/01-what-a-decision-tree-is |
| nonlinear classifier | A classifier whose boundary need not be one straight line or flat surface |  | ml/week-07/01-what-a-decision-tree-is |
| information (surprise), bit | How much an event tells you: more when it is rarer; its unit with log base 2, the surprise of a fair coin landing heads | I = -log2 p | ml/week-07/02-entropy |
| entropy, impurity | The average surprise of the class of a row drawn from a group: 0 when the group is pure, largest when the classes are even; how mixed the classes are | H(S) | ml/week-07/02-entropy |
| weighted entropy, conditional entropy | The entropy left after a question: each group's entropy times its share of the rows, added | H(S given A) | ml/week-07/03-choosing-the-root-by-weighted-entropy |
| split, homogeneous and heterogeneous | Sorting rows into groups by a column's value; a split whose groups are all pure; one with a mixed group |  | ml/week-07/03-choosing-the-root-by-weighted-entropy |
| redundant attribute (in a tree) | A column that gives the same groups as another, so it adds nothing once the other is known |  | ml/week-07/03-choosing-the-root-by-weighted-entropy |
| information gain | The entropy of a node minus the weighted entropy after a question | Gain(S, A) | ml/week-07/04-information-gain |
| parent node, child node | The node being split; a group the split makes |  | ml/week-07/04-information-gain |
| Hunt's algorithm, ID3 | The general scheme of splitting rows until groups are pure, with no fixed measure; that scheme with information gain and one branch per value. C4.5 and CART are named there |  | ml/week-07/04-information-gain |
| stopping rule | A condition that ends a branch: one class, no columns left, no rows, or a limit on depth, rows per leaf or gain |  | ml/week-07/05-growing-the-whole-tree-with-id3 |
| recursive | Said of a procedure that calls itself on a smaller part of the job |  | ml/week-07/05-growing-the-whole-tree-with-id3 |
| interaction (between columns) | What one column says about the class depends on the value of another, as in XOR |  | ml/week-07/06-using-and-judging-a-decision-tree |
| baseline (model) | A simple model that any more elaborate one must beat |  | ml/week-07/06-using-and-judging-a-decision-tree |
| multi-way split, binary split | One branch for each category; two branches only, with the categories put into two groups | 2^(k-1) - 1 groupings of k categories | ml/week-08/01-splitting-on-categories-and-numbers |
| threshold (of a number column), cut | The value that turns a number column into a yes-or-no question; the best one lies where the class changes | A < c | ml/week-08/01-splitting-on-categories-and-numbers |
| maximum depth, minimum rows per leaf | Limits on a growing tree: the most questions on a path; the fewest training rows a leaf may hold | d | ml/week-08/02-overfitting-in-decision-trees |
| pruning, pre-pruning, post-pruning | Putting a leaf in place of a question; done while the tree grows, by a limit; done after it is grown |  | ml/week-08/03-pre-pruning-and-post-pruning |
| reduced error pruning, prune set | Post-pruning from the bottom up that keeps a cut when the error on rows held out of growing does not rise; those rows |  | ml/week-08/03-pre-pruning-and-post-pruning |
| error rate | The share of rows predicted wrong, 1 minus accuracy |  | ml/week-08/03-pre-pruning-and-post-pruning |
| cost complexity pruning | Choosing the subtree with the lowest training error plus a price for each leaf | alpha | ml/week-08/03-pre-pruning-and-post-pruning |
| Gini index | The chance that two rows drawn from a group with replacement differ in class: 0 when pure, 0.5 for an even mix of two classes. Class also says Gini ratio | 1 - sum of p_i^2 | ml/week-08/04-the-gini-index-and-cart |
| CART | Classification and Regression Trees: grows a tree with the Gini index and two-way splits only (named in ml/week-07/04-information-gain) |  | ml/week-08/04-the-gini-index-and-cart |
| split information | The entropy of the sizes of the groups a column makes, whatever the classes | SplitInfo(S, A) | ml/week-08/05-gain-ratio |
| gain ratio, C4.5 | Information gain divided by split information; the successor of ID3 that uses it | Gain / SplitInfo | ml/week-08/05-gain-ratio |
| minimum description length (MDL) | Choosing the tree for which the bits of the tree plus the bits of its mistakes are fewest | L(h) + L(D given h) | ml/week-08/06-minimum-description-length |
| Occam's razor | Among explanations that fit about equally well, prefer the simplest |  | ml/week-08/06-minimum-description-length |
| fractional rows, known share | A row with a gap sent down every branch in parts that add to 1; the share of rows whose value is known, which multiplies the gain |  | ml/week-08/07-missing-values-in-a-decision-tree |
| surrogate split | A backup question on another column, used by CART when a value is missing |  | ml/week-08/07-missing-values-in-a-decision-tree |
| distance-weighted vote | A vote in which nearer neighbours count more | 1/d^2 | ml/week-08/08-nearest-neighbours-and-locally-weighted-regression |
| k-nearest neighbours regression | Predicting a number by the mean of the k nearest rows, plain or weighted |  | ml/week-08/08-nearest-neighbours-and-locally-weighted-regression |
| Gower distance | A distance for mixed columns: the mean of one distance per column, each between 0 and 1 |  | ml/week-08/08-nearest-neighbours-and-locally-weighted-regression |
| locally weighted regression | A line fitted afresh for each new point, with near rows counting more |  | ml/week-08/08-nearest-neighbours-and-locally-weighted-regression |
| kernel (weighting), bandwidth | A function that turns a distance into a weight; how far its reach goes | K(d) = e^(-d^2 / (2 tau^2)), tau | ml/week-08/08-nearest-neighbours-and-locally-weighted-regression |
| radial basis function | A function whose value depends only on the distance from a fixed centre. Gaussian basis function: ml/week-04/08-polynomial-regression-and-basis-functions | phi_j(x) | ml/week-08/08-nearest-neighbours-and-locally-weighted-regression |

## Mathematical Foundation to ML

Terms this subject shares with the first table (redundant feature, dimensionality
reduction, Euclidean distance, weights and bias, PCA) keep their row there; the posts here
link back to those posts.

| Term | Meaning | Symbol | First explained in |
| --- | --- | --- | --- |
| linear algebra | The maths of vectors, matrices and linear equations |  | mfml/week-01/01-why-linear-algebra |
| matrix | A table of numbers in rows and columns; a data set is one, with a row per example and a column per feature | A | mfml/week-01/01-why-linear-algebra |
| linear equation, nonlinear | An equation in which each unknown is only multiplied by a number and added; one with powers, products of unknowns or other functions of them | a_1 x_1 + ... + a_n x_n = d | mfml/week-01/02-linear-equations-lines-planes-hyperplanes |
| R^2, R^3, R^n | All pairs, all triples, all lists of n real numbers | R^n | mfml/week-01/02-linear-equations-lines-planes-hyperplanes |
| plane, hyperplane | The flat surface a linear equation draws in three unknowns; the same flat shape in four or more. "Hyperplane" also covers the line and the plane | a_1 x_1 + ... + a_n x_n = d; as a class boundary, w_1 x_1 + ... + w_n x_n + b = 0 | mfml/week-01/02-linear-equations-lines-planes-hyperplanes |
| activation function | The nonlinear function applied after the linear step of a layer of neurons; it is what makes a network nonlinear (in full in dnn/week-02/04-xor-and-the-activation-function) |  | mfml/week-01/02-linear-equations-lines-planes-hyperplanes |
| vector | Anything that can be added to another of its kind and scaled by a number, giving the same kind of thing back | x | mfml/week-01/03-what-a-vector-is |
| closure, closed | A set is closed under an operation when the result always stays in the set (formal, for a binary operation, in mfml/week-02/01-from-operations-to-groups) |  | mfml/week-01/03-what-a-vector-is |
| scalar | A number a vector is multiplied by | lambda | mfml/week-01/03-what-a-vector-is |
| position vector, column vector | The arrow from the origin to a point; a vector written as one column of numbers |  | mfml/week-01/03-what-a-vector-is |
| system of linear equations, solution | Several linear equations in the same unknowns; values of the unknowns that satisfy all of them at once |  | mfml/week-01/04-systems-of-equations-and-their-solutions |
| mathematical modelling | Turning a real problem into equations |  | mfml/week-01/04-systems-of-equations-and-their-solutions |
| unique solution, no solution, infinitely many solutions | The only three cases a system of linear equations can have |  | mfml/week-01/04-systems-of-equations-and-their-solutions |
| coefficient matrix, variable matrix | The numbers of the left sides, as a matrix; the unknowns, as a column | A, X, AX = b | mfml/week-01/05-matrices-and-row-operations |
| augmented matrix | The coefficient matrix with the right-hand sides added as a last column | [A \| b] | mfml/week-01/05-matrices-and-row-operations |
| elementary row operations | Swap two rows, multiply a row by a number that is not 0, add a multiple of one row to another; none changes the solutions | R_i <-> R_j, R_i -> lambda R_i, R_i -> R_i + lambda R_j | mfml/week-01/05-matrices-and-row-operations |
| Gaussian elimination, key element | Using row operations to make zeros below the diagonal; the entry used to clear the entries under it |  | mfml/week-01/05-matrices-and-row-operations |
| square, rectangular matrix; diagonal, upper and lower triangular entries | As many rows as columns, or not; the entries a_11, a_22, ...; the entries above the diagonal, and those below it. An upper triangular matrix has only zeros below the diagonal, a lower triangular one only zeros above it | U, L | mfml/week-01/05-matrices-and-row-operations |
| R^(m x n) | All matrices of real numbers with m rows and n columns | R^(m x n) | mfml/week-01/05-matrices-and-row-operations |
| transpose | The matrix with its rows written as columns | A^T | mfml/week-01/05-matrices-and-row-operations |
| row echelon form, reduced row echelon form | A staircase shape with zeros under each step; the same with each leading entry 1 and the only non-zero in its column | REF, RREF | mfml/week-01/06-echelon-forms-pivots-and-free-variables |
| leading entry, pivot, pivot column | The first non-zero entry of a row in echelon form; that entry; its column |  | mfml/week-01/06-echelon-forms-pivots-and-free-variables |
| row equivalent | Said of two matrices when row operations turn one into the other; as augmented matrices they have the same solutions | A ~ B | mfml/week-01/06-echelon-forms-pivots-and-free-variables |
| basic variable, free variable | An unknown whose column has a pivot; one whose column has none, which can take any value |  | mfml/week-01/06-echelon-forms-pivots-and-free-variables |
| back substitution | Solving an echelon form from the bottom row up |  | mfml/week-01/06-echelon-forms-pivots-and-free-variables |
| rank | The number of non-zero rows left in an echelon form: the largest number of independent rows (first met in mfml/week-01/01-why-linear-algebra) | rho(A), rk(A) | mfml/week-01/07-rank-and-how-many-solutions |
| consistent, inconsistent | A system with at least one solution; one with none |  | mfml/week-01/07-rank-and-how-many-solutions |
| solution set | All the solutions of a system, written as one set; it is empty when there is none | {x in R^n \| ...} | mfml/week-01/07-rank-and-how-many-solutions |
| particular solution, general solution | One solution of AX = b; the whole set: a particular solution plus every combination of solutions of Ax = 0 |  | mfml/week-01/08-particular-and-general-solutions |
| homogeneous, non-homogeneous system | A system whose right-hand sides are all 0; one where some are not | Ax = 0 | mfml/week-01/10-homogeneous-systems |
| trivial, non-trivial solution | The solution x = 0 of Ax = 0; any other |  | mfml/week-01/10-homogeneous-systems |
| identity matrix | The square matrix with 1 on the diagonal and 0 elsewhere; multiplying by it changes nothing | I_n | mfml/week-01/11-the-inverse-by-gauss-jordan |
| inverse, invertible (non-singular), singular | The matrix that undoes A; a square matrix that has one; one that does not | A^-1 | mfml/week-01/11-the-inverse-by-gauss-jordan |
| Gauss-Jordan elimination, Gauss-Jordan method | Elimination carried on to the reduced row echelon form; the same done on A written beside I until A becomes I, when I has become A^-1 | [A \| I] | mfml/week-01/11-the-inverse-by-gauss-jordan |
| feature vector | A row or a column of a data set written as a vector: all the features of one example (most texts, and the ml posts), or one feature for every example (this post) | x | mfml/week-02/01-from-operations-to-groups |
| binary operation, operand | A rule that takes any two elements of a set and gives an element of the same set; each of the two | ⊗ | mfml/week-02/01-from-operations-to-groups |
| structure | A set together with one or more operations on it | (G, ⊗) | mfml/week-02/01-from-operations-to-groups |
| group | A set with an operation that is closed and associative, has an identity element, and has an inverse for every element |  | mfml/week-02/01-from-operations-to-groups |
| associativity | The grouping of three operands does not change the result | (a ⊗ b) ⊗ c = a ⊗ (b ⊗ c) | mfml/week-02/01-from-operations-to-groups |
| identity (neutral) element, inverse element | The element that leaves every other unchanged; for an element, the one that gives the identity with it | e, b | mfml/week-02/01-from-operations-to-groups |
| abelian (commutative) group | A group in which the order of the two operands does not matter |  | mfml/week-02/01-from-operations-to-groups |
| N, N_0, Z | The counting numbers 1, 2, ...; the same with 0; all the integers | N, N_0, Z | mfml/week-02/01-from-operations-to-groups |
| vector space | A set with addition and scaling that keeps the eight rules: five for adding, three for scaling (named in mfml/week-01/03-what-a-vector-is) | V | mfml/week-02/02-vector-spaces |
| field | A set with addition and multiplication that is an abelian group under addition, an abelian group under multiplication once 0 is left out, and has a(b + c) = ab + ac. The scalars of a vector space come from one | F | mfml/week-02/02-vector-spaces |
| rational numbers | All fractions of two integers with the lower one not 0; a field | Q | mfml/week-02/02-vector-spaces |
| vector space over a field | A vector space whose scalars come from that field; in these notes the field is R |  | mfml/week-02/02-vector-spaces |
| inner operation, outer operation | Adding two vectors; multiplying a vector by a scalar |  | mfml/week-02/02-vector-spaces |
| additive identity, zero vector | The vector that adds nothing; for columns of numbers, all zeros | 0 | mfml/week-02/02-vector-spaces |
| n-tuple, row vector | An ordered list of n numbers; a vector written as one row | x^T | mfml/week-02/02-vector-spaces |
| subspace, trivial subspaces | A part of a vector space that is a vector space itself under the same operations; {0} and the whole space | U | mfml/week-02/03-subspaces-and-the-null-space |
| null space (kernel) | All solutions of Ax = 0; a subspace (named in mfml/week-01/10-homogeneous-systems) | N(A) | mfml/week-02/03-subspaces-and-the-null-space |
| linear combination | Vectors each multiplied by a number, then added (first met, for columns of data, in mfml/week-01/01-why-linear-algebra) | lambda_1 x_1 + ... + lambda_k x_k | mfml/week-02/04-linear-independence |
| linearly independent, dependent | No vector of the set is a combination of the others, so only the all-zero combination gives 0; some vector is |  | mfml/week-02/04-linear-independence |
| trivial combination | The combination with every number 0 |  | mfml/week-02/04-linear-independence |
| generating set, span | A set of vectors whose combinations reach every vector of the space; all the combinations of a set | span[A], [A] | mfml/week-02/05-basis-span-and-dimension |
| basis, ordered basis | An independent generating set: the smallest set that reaches every vector; a basis taken in a fixed order | B | mfml/week-02/05-basis-span-and-dimension |
| minimal generating set, maximal linearly independent set | Two other names for a basis: no vector can be dropped; no vector can be added |  | mfml/week-02/05-basis-span-and-dimension |
| standard (canonical) basis | The basis of columns with a single 1 and zeros elsewhere (written e_1, e_2 from mfml/week-03/02-inner-products) | e_1, ..., e_n | mfml/week-02/05-basis-span-and-dimension |
| coordinates | The numbers that combine the basis vectors into a given vector |  | mfml/week-02/05-basis-span-and-dimension |
| dimension | The number of vectors in any basis of a space | dim(V) | mfml/week-02/05-basis-span-and-dimension |
| nullity, rank-nullity theorem | The dimension of the null space; rank plus nullity equals the number of columns | nullity(A) | mfml/week-02/05-basis-span-and-dimension |
| column space, row space | The span of the columns of a matrix; the span of its rows. Both have dimension equal to the rank |  | mfml/week-02/05-basis-span-and-dimension |
| norm | A rule that gives a vector one number for its length; it is 0 only for the zero vector, scales with the vector, and keeps the triangle inequality | \|\|x\|\| | mfml/week-03/01-norms |
| L1, L2, L-infinity norm, p-norm | Sum of absolute entries; square root of the sum of squares; the largest absolute entry; the p-th root of the sum of p-th powers | \|\|x\|\|_1, \|\|x\|\|_2, \|\|x\|\|_inf, \|\|x\|\|_p | mfml/week-03/01-norms |
| triangle inequality | Going by way of a third point is never shorter | \|\|x + y\|\| <= \|\|x\|\| + \|\|y\|\| | mfml/week-03/01-norms |
| unit vector | A vector of length 1; any non-zero vector divided by its norm | x / \|\|x\|\| | mfml/week-03/01-norms |
| dot product | Multiply matching entries and add | x^T y | mfml/week-03/02-inner-products |
| inner product, bilinear | A product of two vectors that gives a number and is bilinear, symmetric and positive definite; bilinear means linear in each vector separately | <x, y> | mfml/week-03/02-inner-products |
| inner product space | A vector space with an inner product chosen |  | mfml/week-03/02-inner-products |
| symmetric matrix | A matrix equal to its transpose | A^T = A | mfml/week-03/02-inner-products |
| positive definite, positive semi-definite | A matrix with x^T A x > 0 for every non-zero x; with x^T A x >= 0 |  | mfml/week-03/02-inner-products |
| projection | The shadow of one vector on the line of another | proj_x y | mfml/week-03/02-inner-products |
| vectorised | Done as one operation on whole arrays inside library code, with no loop written by hand |  | mfml/week-03/02-inner-products |
| Cauchy-Schwarz inequality | An inner product is never larger in size than the two lengths multiplied | \|<x, y>\| <= \|\|x\|\| \|\|y\|\| | mfml/week-03/03-cauchy-schwarz-and-distance |
| distance, metric, metric space | The length of the difference of two vectors; any distance that is 0 only for equal vectors, symmetric, and keeps the triangle inequality; a vector space (more generally, any set) with a metric | d(x, y) = \|\|x - y\|\| | mfml/week-03/03-cauchy-schwarz-and-distance |
| angle between two vectors | The angle whose cosine is the inner product divided by the two lengths | cos theta = <x, y> / (\|\|x\|\| \|\|y\|\|) | mfml/week-03/04-angles-and-orthogonality |
| cosine similarity | That cosine used to compare two rows or two features: 1 same direction, 0 at right angles, -1 opposite |  | mfml/week-03/04-angles-and-orthogonality |
| orthogonal (perpendicular) vectors | Two vectors whose inner product is 0 | x^T y = 0 | mfml/week-03/04-angles-and-orthogonality |
| orthogonal complement | Every vector orthogonal to all of a subspace W; the null space of A is the one of its row space | W^perp | mfml/week-03/04-angles-and-orthogonality |
| orthonormal vectors | Vectors at right angles to each other, each of length 1 |  | mfml/week-03/05-orthogonal-matrices |
| orthogonal matrix | A square matrix with orthonormal columns; its inverse is its transpose, and it keeps lengths and angles | Q, Q^T Q = I | mfml/week-03/05-orthogonal-matrices |
| left inverse, right inverse | B with BA = I; C with AC = I |  | mfml/week-03/05-orthogonal-matrices |
| rotation matrix | The orthogonal matrix that turns the plane about the origin by an angle, anticlockwise when the angle is positive | R(theta) | mfml/week-03/05-orthogonal-matrices |
| unitary matrix | The complex version of an orthogonal matrix, with the conjugate transpose in place of the transpose; it keeps lengths |  | mfml/week-03/05-orthogonal-matrices |
| orthonormal basis (ONB) | A basis of orthonormal vectors; coordinates in it are dot products |  | mfml/week-03/06-orthonormal-basis-and-gram-schmidt |
| Gram-Schmidt process | A method that turns any basis into an orthonormal basis of the same space; done by row reducing [A^T A \| A^T] (taught in class) or by subtracting projections |  | mfml/week-03/06-orthonormal-basis-and-gram-schmidt |
| elementary matrix | The identity with one row operation applied; multiplying by it applies that operation | E | mfml/week-03/07-elementary-matrices-and-lu |
| LU decomposition (LU factorization) | Writing a square matrix as a lower triangular matrix times an upper triangular one; it needs elimination without row swaps, and with swaps gathered in P it becomes PA = LU | A = LU | mfml/week-03/07-elementary-matrices-and-lu |
| forward substitution | Solving a lower triangular system from the top row down |  | mfml/week-03/07-elementary-matrices-and-lu |
| matrix decomposition (factorization) | Writing a matrix as a product of simpler matrices |  | mfml/week-04/01-determinants |
| Cholesky decomposition, Cholesky factor | A symmetric positive definite matrix written as a lower triangular matrix times its transpose; that lower triangular matrix L, with a positive diagonal | A = L L^T | mfml/week-04/06-the-cholesky-decomposition |
| determinant | One number from a square matrix; not 0 exactly when the matrix has an inverse; in 2 by 2, the signed area its columns span (the 2 by 2 case, ad - bc, first in mfml/week-01/11-the-inverse-by-gauss-jordan) | det(A), \|A\| | mfml/week-04/01-determinants |
| minor, cofactor | The determinant left after deleting row i and column j; the minor with the sign (-1)^(i+j) | M_ij, C_ij | mfml/week-04/01-determinants |
| cofactor expansion | A determinant as the sum of each entry of one row times its cofactor |  | mfml/week-04/01-determinants |
| full rank | A square n by n matrix of rank n |  | mfml/week-04/02-properties-of-determinants |
| trace | The sum of the diagonal entries | tr(A) | mfml/week-04/03-trace-eigenvalues-and-eigenvectors |
| eigenvalue (characteristic value), eigenvector | A number lambda and a non-zero vector x that A only stretches or shrinks: Ax = lambda x | lambda, x | mfml/week-04/03-trace-eigenvalues-and-eigenvectors |
| characteristic polynomial, characteristic equation | det(A - lambda I) as a polynomial in lambda; that polynomial set to 0, whose roots are the eigenvalues | det(A - lambda I) = 0 | mfml/week-04/03-trace-eigenvalues-and-eigenvectors |
| eigenspace | All eigenvectors of one eigenvalue, with the zero vector: the null space of A - lambda I | E_lambda | mfml/week-04/03-trace-eigenvalues-and-eigenvectors |
| algebraic, geometric multiplicity | How many times an eigenvalue is a root of the characteristic polynomial; the dimension of its eigenspace, never larger |  | mfml/week-04/04-a-3x3-eigen-example-and-multiplicity |
| defective matrix | A matrix with some eigenvalue whose geometric multiplicity is below its algebraic one, so it has too few independent eigenvectors |  | mfml/week-04/04-a-3x3-eigen-example-and-multiplicity |
| spectral theorem | A real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors |  | mfml/week-04/05-symmetric-matrices-and-the-spectral-theorem |
| eigendecomposition | A square matrix written from its eigenvectors (columns of P) and eigenvalues (diagonal of D); exists when there are n independent eigenvectors (previewed for symmetric matrices, as A = Q Lambda Q^T, in mfml/week-04/05-symmetric-matrices-and-the-spectral-theorem) | A = P D P^-1 | mfml/week-05/02-the-eigendecomposition |
| complex conjugate, conjugate transpose | a + bi turned into a - bi; the transpose with every entry conjugated | z-bar, x^H | mfml/week-04/05-symmetric-matrices-and-the-spectral-theorem |
| Hermitian matrix | A complex matrix equal to its conjugate transpose; the complex form of symmetric | A^H = A | mfml/week-04/05-symmetric-matrices-and-the-spectral-theorem |
| strictly, unit lower (upper) triangular | A triangular matrix whose diagonal is all 0; one whose diagonal is all 1 |  | mfml/week-05/01-diagonal-matrices-and-diagonalization |
| negative definite, negative semi-definite, indefinite | x^T A x below 0 for every non-zero x; never above 0; above 0 for some x and below 0 for others. For a diagonal matrix the signs of the diagonal decide |  | mfml/week-05/01-diagonal-matrices-and-diagonalization |
| diagonalizable | Said of a square matrix A that some invertible P turns into a diagonal D; true exactly when A has n independent eigenvectors | D = P^-1 A P | mfml/week-05/01-diagonal-matrices-and-diagonalization |
| similar matrices | A and B with B = P^-1 A P for some invertible P; they share eigenvalues, trace and determinant |  | mfml/week-05/01-diagonal-matrices-and-diagonalization |
| cofactor matrix, adjugate | The grid of all cofactors; its transpose, which divided by the determinant gives the inverse | adj(P) | mfml/week-05/02-the-eigendecomposition |
| singular value decomposition (SVD) | Any m by n matrix written as an orthogonal matrix, a diagonal-shaped one and another orthogonal one: turn, stretch, turn | A = U Sigma V^T | mfml/week-05/03-the-singular-value-decomposition |
| singular value | The square root of an eigenvalue of A^T A, never negative; a stretch factor of A | sigma_i | mfml/week-05/03-the-singular-value-decomposition |
| left, right singular vectors | The columns of U, eigenvectors of A A^T; the columns of V, eigenvectors of A^T A | u_i, v_i | mfml/week-05/03-the-singular-value-decomposition |
| rank-one matrix (layer) | A matrix of rank 1: a non-zero column times a non-zero row | sigma_i u_i v_i^T | mfml/week-05/05-low-rank-approximation-and-the-spectral-norm |
| rank-k (low-rank) approximation | The first k layers of the SVD added up, a copy of A stored in fewer numbers (first met in mfml/week-01/01-why-linear-algebra) | A-hat(k) | mfml/week-05/05-low-rank-approximation-and-the-spectral-norm |
| Eckart-Young theorem | No matrix of rank at most k is closer to A in the spectral norm than its rank-k approximation; the gap is sigma_(k+1) |  | mfml/week-05/05-low-rank-approximation-and-the-spectral-norm |
| power iteration | Multiplying a vector by A^T A and rescaling, again and again, until it points along the first right singular vector |  | mfml/week-05/05-low-rank-approximation-and-the-spectral-norm |
| Frobenius norm | The square root of the sum of the squares of all entries of a matrix |  | mfml/week-05/05-low-rank-approximation-and-the-spectral-norm |
| spectral decomposition | A real symmetric matrix written as a sum of rank-one layers, one for each orthonormal eigenvector, scaled by its eigenvalue | A = lambda_1 p_1 p_1^T + ... + lambda_n p_n p_n^T | mfml/week-05/05-low-rank-approximation-and-the-spectral-norm |
| derivative | The slope of the tangent to a curve at a point: the value the chord slope approaches as the gap h shrinks to 0 | f'(x), df/dx | mfml/week-06/01-the-derivative-and-its-rules |
| limit | The value an expression gets as close to as wanted when h is close enough to 0 | lim h -> 0 | mfml/week-06/01-the-derivative-and-its-rules |
| chord, tangent | The straight line through two points of a curve; the line that touches the curve at one point and runs in its direction there |  | mfml/week-06/01-the-derivative-and-its-rules |
| power rule | Bring the power down in front, then lower it by one | d/dx x^n = n x^(n-1) | mfml/week-06/01-the-derivative-and-its-rules |
| constant, constant multiple, sum rules | A constant has derivative 0; a constant factor stays in front; a sum is differentiated term by term | (c f)' = c f' | mfml/week-06/01-the-derivative-and-its-rules |
| product rule, quotient rule | The derivative of two functions multiplied; of one divided by another | (f g)' = f g' + g f'; (f/g)' = (g f' - f g') / g^2 | mfml/week-06/01-the-derivative-and-its-rules |
| k-th derivative | A function differentiated k times; differentiate first, then put the number in | f^(k)(x) | mfml/week-06/02-the-taylor-polynomial |
| Taylor polynomial, order, centre | A polynomial with the same value and first n derivatives as f at one chosen point; n, where the sum stops; that point | T_n, n, x_0 | mfml/week-06/02-the-taylor-polynomial |
| linearisation | Replacing a function near a point by its tangent there, which is T_1 |  | mfml/week-06/02-the-taylor-polynomial |
| factorial | The product of the whole numbers from 1 to k; 0! is 1 | k! | mfml/week-06/02-the-taylor-polynomial |
| Taylor series | The Taylor polynomial with no last term | T_infinity | mfml/week-06/03-taylor-series-and-the-maclaurin-series |
| Maclaurin series | The Taylor series about 0 | x_0 = 0 | mfml/week-06/03-taylor-series-and-the-maclaurin-series |
| converge, diverge (of a series) | The partial sums settle towards one number; they do not |  | mfml/week-06/03-taylor-series-and-the-maclaurin-series |
| composition | One function applied to the result of another | f o g, f(g(x)) | mfml/week-06/04-the-chain-rule |
| chain rule (of calculus) | The slope of a function inside a function: the outer slope, taken at the inner value, times the inner slope. Not the chain rule of probability | df/dx = df/dg dg/dx | mfml/week-06/04-the-chain-rule |
| partial derivative | The derivative when one input changes and the others are held fixed | f_x, df/dx with curly d | mfml/week-06/05-partial-derivatives-and-the-gradient |
| gradient (as a row) | All the partial derivatives of a function with one output, in order, in a 1 by n row; it points in the direction of steepest ascent | nabla f | mfml/week-06/05-partial-derivatives-and-the-gradient |
| tangent plane | The flat sheet that touches a surface at a point, with the two partial derivatives as its slopes |  | mfml/week-06/05-partial-derivatives-and-the-gradient |
| directional derivative | The slope of a function in a chosen direction: the gradient dotted with a vector of length 1 in that direction | D_u f = nabla f . u | mfml/week-06/05-partial-derivatives-and-the-gradient |
| multivariable chain rule, path diagram | Multiply the slopes along each path and add over the paths, which is the gradient row times a column or matrix; the drawing of which variable depends on which | df/dt = sum of f_xi dx_i/dt | mfml/week-06/06-the-chain-rule-with-several-variables |
| real-valued, vector-valued function | A function that gives one number; one that gives a column of m numbers | f: R^n -> R^m | mfml/week-06/07-the-gradient-of-a-vector-valued-function |
| domain, codomain | The set the inputs come from; the set the outputs lie in | R^n, R^m | mfml/week-06/07-the-gradient-of-a-vector-valued-function |
| Jacobian | The m by n matrix of all first partial derivatives of a vector-valued function, one row per output and one column per input; this course also calls it the gradient | df/dx, J | mfml/week-06/07-the-gradient-of-a-vector-valued-function |
| tensor | A block of numbers with more than two indices, such as the partial derivatives of a vector or matrix by every entry of a matrix |  | mfml/week-06/07-the-gradient-of-a-vector-valued-function |
| gradient identity, layout | A ready answer for a gradient that comes up often; the choice of writing a gradient by a column vector as a row (as here) or as a column | d/dx (x^T a) = a^T | mfml/week-07/01-useful-gradient-identities |
| gradient by a matrix | The partial derivatives of one number by every entry of a matrix, laid out in the shape of that matrix | d/dX (a^T X b) = a b^T | mfml/week-07/01-useful-gradient-identities |
| quadratic form | x^T B x, a number in which every term has two entries of x multiplied; its gradient is x^T (B + B^T), or 2 x^T B when B is symmetric | x^T B x | mfml/week-07/01-useful-gradient-identities |
| weighted squared error | A squared error in which a symmetric matrix W weighs the errors; making it smallest is weighted least squares | (x - As)^T W (x - As) | mfml/week-07/01-useful-gradient-identities |
| parameter set (of a network) | All the weights and biases of a network together; theta_j is the pair of one layer | theta = {A_0, b_0, ..., A_(K-1), b_(K-1)} | mfml/week-07/02-why-backpropagation |
| carry back, branch off | The two rules of backpropagation by layers: the slope by a layer's output times one factor gives the slope by its input; times another, the gradient by its parameters | dL/df_i, dL/dtheta_i | mfml/week-07/02-why-backpropagation |
| computation graph, elementary function | A calculation drawn as variables (circles) joined by small steps (boxes); a step whose derivative is known. Class says computational table; dnn/week-03/03-the-matrix-form says computational graph |  | mfml/week-07/03-computation-graphs-and-automatic-differentiation |
| intermediate variable, parent, child | A variable between the inputs and the output; a variable that goes straight into a step; a variable computed straight from this one | x_i, Pa(x_i) | mfml/week-07/03-computation-graphs-and-automatic-differentiation |
| local slope | The slope of one step's result by one of that step's own inputs, the rest of the graph ignored | dg_j/dx_i | mfml/week-07/03-computation-graphs-and-automatic-differentiation |
| forward propagation function | The elementary function that gives one variable of a graph from its parents | x_i = g_i(x_Pa(x_i)) | mfml/week-07/03-computation-graphs-and-automatic-differentiation |
| reverse mode, forward mode | Automatic differentiation from the output back, which suits one output and many inputs; from the inputs forward, which suits few inputs and many outputs |  | mfml/week-07/03-computation-graphs-and-automatic-differentiation |
| error signal | The slope of the loss by a layer's output a or by its pre-activation Z, sent back through the layer | delta^(a), delta^(Z) | mfml/week-07/04-backpropagation-through-a-sigmoid-layer |
| diagonal Jacobian | The Jacobian of an activation applied entry by entry: its slopes on the diagonal and 0 elsewhere | diag(a odot (1 - a)) | mfml/week-07/04-backpropagation-through-a-sigmoid-layer |
| continuous (function) | Having no breaks or jumps in its graph; a function with a slope at a point is always continuous there |  | mfml/week-08/01-mean-value-theorem-and-rolles-theorem |
| mean value theorem | If f is continuous on [a, b] and differentiable on (a, b), some point c between has a tangent parallel to the chord | f'(c) = (f(b) - f(a))/(b - a) | mfml/week-08/01-mean-value-theorem-and-rolles-theorem |
| Rolle's theorem | The mean value theorem when f(a) = f(b): the slope is 0 somewhere between | f'(c) = 0 | mfml/week-08/01-mean-value-theorem-and-rolles-theorem |
| stationary point, critical point | A point where the slope is 0, or every partial derivative is 0; only a candidate for a maximum or minimum. For two variables: mfml/week-08/03-maxima-minima-and-the-hessian | f'(x) = 0; f_x = f_y = 0 | mfml/week-08/01-mean-value-theorem-and-rolles-theorem |
| corner | A sharp point of a graph, where the function has no slope. Class says cusp |  | mfml/week-08/01-mean-value-theorem-and-rolles-theorem |
| remainder (Lagrange form), Taylor's theorem | The exact error after n terms of a Taylor series: the next term, with its derivative taken at an unknown c between a and b; the theorem that says so | R_n = f^(n)(c)/n! (b - a)^n | mfml/week-08/01-mean-value-theorem-and-rolles-theorem |
| second partial derivative, mixed partial derivative | A partial derivative differentiated once more; one taken by two different variables, the same in either order when the second derivatives are continuous | f_xx, f_yy; f_xy = f_yx | mfml/week-08/02-taylor-series-in-two-variables |
| Taylor series in two variables | A function of x and y written from its value and all its partial derivatives at one point (a, b) | f(a + h, b + k) = f + h f_x + k f_y + 1/2! (h^2 f_xx + 2hk f_xy + k^2 f_yy) + ... | mfml/week-08/02-taylor-series-in-two-variables |
| h and k (steps) | How far the point wanted is from the centre, in x and in y | h = x - a, k = y - b | mfml/week-08/02-taylor-series-in-two-variables |
| order (of a term in two variables) | The powers of (x - a) and (y - b) added |  | mfml/week-08/02-taylor-series-in-two-variables |
| local minimum, local maximum; strict | A point with no lower, or no higher, value close by; strict when every other point close by is higher, or lower |  | mfml/week-08/03-maxima-minima-and-the-hessian |
| saddle point | A stationary point with higher and lower values as near to it as you like | A_2 < 0 for two variables | mfml/week-08/03-maxima-minima-and-the-hessian |
| Hessian matrix | The matrix of all second partial derivatives, rows and columns labelled by the variables; symmetric when they are continuous | H | mfml/week-08/03-maxima-minima-and-the-hessian |
| second derivative test (D) | The sign of D, then of f_xx, at a stationary point tells a minimum, a maximum or a saddle; D = 0 decides nothing. D is the determinant of H, also written A_2 | D = f_xx f_yy - f_xy^2 | mfml/week-08/03-maxima-minima-and-the-hessian |
| leading principal minor | The determinant of the top-left k by k block. All positive: minimum; minus, plus, minus and so on: maximum. The test for a minimum or maximum: mfml/week-08/03-maxima-minima-and-the-hessian | A_k | mfml/week-04/06-the-cholesky-decomposition |
| Sylvester's criterion | A symmetric matrix is positive definite exactly when all its leading principal minors are positive |  | mfml/week-08/03-maxima-minima-and-the-hessian |
| extreme values | The maximum and minimum values of a function, taken together |  | mfml/week-08/04-finding-extreme-values-worked |
| unconstrained optimization | Looking for the lowest or highest values of a function with no restriction on its inputs |  | mfml/week-08/04-finding-extreme-values-worked |
| global minimum, global maximum | The lowest, or highest, value anywhere the function is defined; the Hessian test finds only local ones. Local and global lowest points of a cost curve: ml/week-04/01-finding-the-lowest-point |  | mfml/week-08/04-finding-extreme-values-worked |

## Introduction to Statistical Methods

A term already in a table above is not repeated here: mean, median, outlier, noise,
histogram, distribution, normal distribution, standard deviation, variance, quartile,
population, sample, z-score standardization, and nominal, ordinal, interval, ratio, discrete
and continuous were first explained in the Machine Learning posts. The week 1 posts here
remind the reader of each and link back.

| Term | Meaning | Symbol | First explained in |
| --- | --- | --- | --- |
| statistics | The science of collecting, organising and analysing data, drawing conclusions from it and deciding with it |  | ism/week-01 (the week page) |
| categorical (qualitative), numerical (quantitative) | Data that names a category; data that is a number of something, an amount or a count |  | ism/week-01/01-types-of-data-and-levels-of-measurement |
| variable, derived variable | A property that can change from one case to another, one column of a table; one worked out from other variables |  | ism/week-01/01-types-of-data-and-levels-of-measurement |
| proportion | The count in one category divided by the count of all rows, so between 0 and 1. Not a ratio of two separate groups |  | ism/week-01/01-types-of-data-and-levels-of-measurement |
| true zero | A zero that means none of the quantity is there (0 kg), as against an agreed point on a scale (0 degrees Celsius) |  | ism/week-01/01-types-of-data-and-levels-of-measurement |
| measure of central tendency | One number that stands for the centre of a whole data set |  | ism/week-01/02-the-mean |
| arithmetic average, sample mean | Other names for the mean; the mean of a sample | x-bar | ism/week-01/02-the-mean |
| frequency, frequency distribution | How many times a value occurs; a table of values with their frequencies | f, N | ism/week-01/02-the-mean |
| deviation from the mean | A value minus the mean; the deviations of a data set always add to zero |  | ism/week-01/02-the-mean |
| centering | Subtracting the mean from every value, so the new mean is 0 |  | ism/week-01/02-the-mean |
| grouped, ungrouped data | Values listed with their counts or put into ranges; a plain list of values |  | ism/week-01/02-the-mean |
| mode, bimodal | The value that occurs most often; having two modes |  | ism/week-01/03-the-mode |
| modal class | For measured data, the range with the most values: the tallest bar of a histogram |  | ism/week-01/03-the-mode |
| middle position | Where the median sits in the sorted list | (n+1)/2 | ism/week-01/04-the-median |
| percentile, 50th percentile | The value with a given percentage of the data below it; the median |  | ism/week-01/04-the-median |
| symmetric distribution | One whose left side is a mirror image of its right. (Not the symmetric binary attribute or the symmetric matrix above) |  | ism/week-01/05-skewed-and-symmetric-distributions |
| skew, right skew (positive), left skew (negative), tail | A long thin stretch of values on one side; the skew is named after the side of the tail |  | ism/week-01/05-skewed-and-symmetric-distributions |
| multimodal | Having more than two peaks |  | ism/week-01/05-skewed-and-symmetric-distributions |
| sample skewness | The usual single number for skew, built from the cubed deviations from the mean: positive for a right skew, negative for a left skew |  | ism/week-01/05-skewed-and-symmetric-distributions |
| empirical relationship | A relation seen in data and not proved from theory, such as mode = 3 median - 2 mean for moderately skewed data |  | ism/week-01/05-skewed-and-symmetric-distributions |
| measure of variability (dispersion, spread) | One number for how spread out the values are |  | ism/week-01/06-why-the-centre-is-not-enough |
| range | The largest value minus the smallest |  | ism/week-01/06-why-the-centre-is-not-enough |
| deviation score, sum of squares (SS) | A value minus the mean (the deviation from the mean above); the squared deviations added up. Not the sum of squared errors of a fit or a clustering | SS | ism/week-02/01-range-variance-and-standard-deviation |
| population and sample variance, standard deviation | Worked by hand for the first time: divide SS by N for a population, by n - 1 for a sample; the standard deviation is the square root | sigma, s | ism/week-02/01-range-variance-and-standard-deviation |
| mean absolute deviation | The average distance of the values from the mean, ignoring sign |  | ism/week-02/01-range-variance-and-standard-deviation |
| real limits | Half a unit either side of a whole-number score, when the score stands for a continuous quantity |  | ism/week-02/01-range-variance-and-standard-deviation |
| unbiased estimate | An estimate that is right on average over many samples. Not the same idea as a biased sample |  | ism/week-02/02-dividing-by-n-minus-1-and-two-coefficients |
| degrees of freedom | How many values can still be chosen freely once a condition holds; n - 1 for the deviations from a sample's own mean, which add to 0 | df | ism/week-02/02-dividing-by-n-minus-1-and-two-coefficients |
| coefficient of variation | The standard deviation divided by the mean, as a percentage: spread with no unit, for ratio data with a mean above 0 | CV | ism/week-02/02-dividing-by-n-minus-1-and-two-coefficients |
| coefficient of skewness (Pearson) | Mean minus mode, over the standard deviation; second form 3 (mean - median) over it. Positive: tail to the right. Not the sample skewness above | S_k | ism/week-02/02-dividing-by-n-minus-1-and-two-coefficients |
| five point summary | Minimum, first quartile, median, third quartile, maximum |  | ism/week-02/03-quartiles-and-the-five-point-summary |
| quartile position | Where a quartile sits in the sorted list under the rule this subject follows; a fractional part says how far to go toward the next value | k(n+1)/4 | ism/week-02/03-quartiles-and-the-five-point-summary |
| median of each half | A second quartile rule: Q1 and Q3 are the medians of the lower and the upper half of the sorted list, the middle value left out when the count is odd |  | ism/week-02/03-quartiles-and-the-five-point-summary |
| quartile deviation, mid-spread | Half the interquartile range; another name for the interquartile range | QD | ism/week-02/03-quartiles-and-the-five-point-summary |
| major outlier, inner and outer fences | A value beyond Q1 - 3 IQR or Q3 + 3 IQR; the fences at 1.5 IQR and at 3 IQR. A value between them is a mild outlier |  | ism/week-02/04-box-plots-and-outliers |
| random experiment, outcome | An action whose result is not known in advance; one possible result |  | ism/week-02/05-experiments-sample-spaces-and-events |
| sample space | The set of all possible outcomes of a random experiment | S | ism/week-02/05-experiments-sample-spaces-and-events |
| event, null event | A set of outcomes; the event with no outcomes, which cannot occur |  | ism/week-02/05-experiments-sample-spaces-and-events |
| complement, union, intersection | The outcomes not in A; those in A or in B or in both; those in both | A^c, A U B, A n B | ism/week-02/05-experiments-sample-spaces-and-events |
| mutually exclusive (disjoint) events | Events with no outcome in common, so they cannot occur together |  | ism/week-02/05-experiments-sample-spaces-and-events |
| exhaustive events | Events whose union is the whole sample space | A_1 U ... U A_k = S | ism/week-02/05-experiments-sample-spaces-and-events |
| Venn diagram | A picture of events as regions inside a frame that stands for the sample space |  | ism/week-02/05-experiments-sample-spaces-and-events |
| probability: classical, empirical, axiomatic | Favourable outcomes over all outcomes, when all are equally likely; the fraction of trials in which the event occurred; any assignment of numbers to events that obeys the three axioms | P(A) | ism/week-02/06-three-definitions-of-probability |
| axiom | A rule taken as given, from which the rest is derived |  | ism/week-02/06-three-definitions-of-probability |
| law of large numbers, true probability | With more trials the fraction of times an event occurs tends to its true probability; the event's actual chance. First used informally in ml/week-02/07-data-and-iid |  | ism/week-02/06-three-definitions-of-probability |
| addition rule, complement rule | P(A or B) = P(A) + P(B) - P(A and B); P(A) = 1 - P(not A) |  | ism/week-02/06-three-definitions-of-probability |
| only A, exactly one, neither, not both | For two events: in A and not in B; in one of them and not the other; outside both; anything but both | P(A) - P(A n B); P(A) + P(B) - 2 P(A n B); 1 - P(A U B); 1 - P(A n B) | ism/week-02/06-three-definitions-of-probability |
| De Morgan's laws | Outside both events is outside their union; outside at least one is outside their intersection. Used on three events in ism/week-03/04-conditional-probability-with-venn-regions | A^c n B^c = (A U B)^c; A^c U B^c = (A n B)^c | ism/week-02/06-three-definitions-of-probability |
| independent, dependent events | Independent when P(A and B) = P(A) P(B), so one tells nothing about the other; dependent otherwise. Not the independent variable of regression or linear independence. First used informally in ml/week-02/07-data-and-iid |  | ism/week-02/08-independent-and-dependent-events |
| product rule (of counting) | If a first step can be done in a ways, and after each of them a second in b ways, both together can be done in a x b ways. Not the product rule for derivatives (mfml/week-06/01-the-derivative-and-its-rules) | a x b | ism/week-02/09-counting-permutations-and-combinations |
| permutation | An ordered pick of r objects from n different ones, none used twice | nPr = n! / (n - r)! | ism/week-02/09-counting-permutations-and-combinations |
| combination, n choose r | A set of r objects from n different ones, order ignored. Not a linear combination | nCr = n! / (r! (n - r)!) | ism/week-02/09-counting-permutations-and-combinations |
| conditional probability, given, conditioning event | The chance of B once A is known to have happened, read "B given A": the chance of both over the chance of A; A, the event after the bar, is the conditioning event | P(B \| A) = P(A n B) / P(A), also written P(B/A) | ism/week-03/01-conditional-probability |
| unconditional probability | The chance of an event with no condition, as against its chance given another event | P(B) | ism/week-03/01-conditional-probability |
| reduced (new effective) sample space | The condition taken as the whole: once it is known to have happened, every outcome outside it is excluded |  | ism/week-03/01-conditional-probability |
| multiplication rule (chain rule of probability) | The chance of several events together: the chance of the first, times the chance of each next one given all the earlier ones. Not the chain rule of calculus (mfml/week-06/04-the-chain-rule) | P(A n B n C) = P(A) P(B \| A) P(C \| A n B) | ism/week-03/02-the-multiplication-rule |
| pairwise, mutually independent | Each pair of events passes the product test; every group of two or more passes it, all of them together included. Pairwise is not enough for mutual |  | ism/week-03/02-the-multiplication-rule |
| contingency table | A table of counts of two categorical variables, one along the rows and one along the columns; each cell counts the cases with one value of each |  | ism/week-03/03-conditional-probability-on-a-table-of-counts |
| subset, set difference | Every outcome of B is also in A; the outcomes of A with those of B taken away | B ⊆ A, A - B | ism/week-03/04-conditional-probability-with-venn-regions |
| distributive law (of sets) | Intersection spreads over union, as multiplication does over addition. Used again in the proof of ism/week-03/07-the-law-of-total-probability | Z n (X U Y) = (Z n X) U (Z n Y) | ism/week-03/04-conditional-probability-with-venn-regions |
| difference rule, inclusion-exclusion | The part of A outside B is all of A less the overlap; the addition rule under another name, for three events: add the singles, take away the pairs, add back the centre | P(A n B') = P(A) - P(A n B); P(A U B U C) = sum of singles - sum of pairs + P(A n B n C) | ism/week-03/05-conditional-probability-explorer |
| with replacement, without replacement | Each item picked is put back before the next pick, so the picks are independent; it is not, so the group shrinks and each pick depends on the ones before. Sampling with replacement first named in ml/week-04/06-batch-stochastic-and-mini-batch |  | ism/week-03/06-independent-events-worked-examples |
| tree diagram | A branch for each result of each stage, labelled with its chance given the stages before; multiply along a path, add the paths that end in the event |  | ism/week-03/06-independent-events-worked-examples |
| partition | Events that are exhaustive and mutually exclusive: pieces of the sample space with no gaps and no overlaps, so every outcome lies in exactly one | A_1, ..., A_k | ism/week-03/07-the-law-of-total-probability |
| law of total probability (rule of elimination) | For a partition and any event B, P(B) is the sum of the chance of B inside each piece times the piece's chance: a weighted average of the rates | P(B) = sum_i P(B \| A_i) P(A_i) | ism/week-03/07-the-law-of-total-probability |
| leaf (of a tree diagram) | The end of a path, holding the product of the chances along it |  | ism/week-03/07-the-law-of-total-probability |
| binary channel | A link that carries only the signals 0 and 1, where noise can turn either into the other |  | ism/week-03/08-the-binary-channel |
| Bayes' theorem | The chance of one of several mutually exclusive events given an observed event, from the reverse conditional probabilities and the events' own chances: it turns a conditional probability round. Its union need only contain the observed event. Used unnamed in ism/week-03/08-the-binary-channel | P(E_i \| A) = P(A \| E_i) P(E_i) / sum_j P(A \| E_j) P(E_j) | ism/week-04/01-bayes-theorem-and-its-proof |
| detection rate | The share of true cases that a test or filter catches: the recall of machine learning |  | ism/week-04/02-bayes-theorem-worked-examples |
| specificity | Of the cases that do not have the condition, the share a test or filter correctly calls negative; 1 minus the false positive rate | P(- \| D^c), TN / (TN + FP) | ism/week-04/02-bayes-theorem-worked-examples |
| hypothesis (in Bayes' theorem), evidence | A statement that may be true or false, whose probability is wanted; what was observed. In the training-data form the hypothesis is one candidate model, the sense of the hypothesis row of the first table | H (or h), E (or D) | ism/week-04/03-prior-likelihood-and-posterior |
| prior, likelihood, posterior | The chance of the hypothesis before the evidence is seen; the chance of the evidence if the hypothesis is true; the chance of the hypothesis after the evidence is seen, what Bayes' theorem computes | P(H), P(E \| H), P(H \| E) | ism/week-04/03-prior-likelihood-and-posterior |
| evidence probability, normalising constant | The chance of the evidence over all the hypotheses together, the denominator of Bayes' theorem, often called simply the evidence; it is the same for every hypothesis and scales the numerators so the posteriors add to 1 | P(E) | ism/week-04/03-prior-likelihood-and-posterior |
| base rate | The prior when the hypothesis is a class: how common the class is |  | ism/week-04/03-prior-likelihood-and-posterior |
| joint, marginal probability | The chance of two or more events together; the chance of one event over all cases of the others, on a table of counts a row or column total over the grand total | P(A n B) or P(A, B); P(A) | ism/week-04/03-prior-likelihood-and-posterior |
| proportional to | Equal up to one factor that is the same for every case; the posterior is proportional to likelihood times prior, so comparing the numerators picks the most probable hypothesis | propto | ism/week-04/03-prior-likelihood-and-posterior |
| maximum a posteriori (MAP) hypothesis, maximum likelihood (ML) hypothesis | The candidate that is most probable given the data; the candidate that makes the data most probable, with the priors left out. The two agree when all the priors are equal | h_MAP = arg max_h P(D \| h) P(h); h_ML = arg max_h P(D \| h) | ism/week-04/03-prior-likelihood-and-posterior |
| conditional independence | X is conditionally independent of Y given Z when, once Z is known, Y adds nothing about X. Neither this nor plain independence implies the other. A comma in a probability means "and" | P(X \| Y, Z) = P(X \| Z) | ism/week-04/05-conditional-independence |
| product sign | Multiplies the terms as the index runs, as the sum sign adds them | prod_{j=1}^{n} | ism/week-04/05-conditional-independence |
| Naive Bayes classifier | Bayes' theorem with the class as the hypothesis and the features as the evidence, the features assumed conditionally independent given the class, so the likelihood is one factor per feature. "Naive" because the assumption is seldom true, explained in ism/week-05/01-why-naive-bayes-assumes-conditional-independence |  | ism/week-04/05-conditional-independence |
| joint distribution | A probability for every combination of the values of several variables: the joint probability, for every combination | P(X_1, ..., X_n \| Y) | ism/week-05/01-why-naive-bayes-assumes-conditional-independence |
| parameter count (of Naive Bayes) | How many probabilities the model must learn: for n yes-or-no features and a yes-or-no class, 2(2^n - 1) + 1 without the assumption, 2n + 1 with it |  | ism/week-05/01-why-naive-bayes-assumes-conditional-independence |
| maximum a posteriori (MAP) rule, decision rule | Choose the class with the largest posterior, the class most probable after the features are seen; the denominator is the same for every class, so it is left out. Named in ism/week-04/04-bayes-from-a-table-of-counts | Y-hat = arg max_y P(y) prod_j P(X_j \| y) | ism/week-05/02-the-naive-bayes-classifier |
| arg max | The value that makes the expression after it largest, not that largest value: a class, not a score | arg max | ism/week-05/02-the-naive-bayes-classifier |
| zero count (zero-frequency problem) | A count of 0 in the frequency table, which makes its probability 0 and so every product it enters |  | ism/week-05/03-a-zero-count-and-laplace-smoothing |
| Laplace (add-one) smoothing, additive smoothing | Adding 1 to every count before any probability is worked out, so none is 0; adding any constant above 0 in the same way | alpha (1 for Laplace) | ism/week-05/03-a-zero-count-and-laplace-smoothing |
| document, bag of words | A piece of text to classify; the text taken as which words it holds and how often, their order thrown away: one row of the document-term matrix | d = (t_1, ..., t_k) | ism/week-05/04-naive-bayes-for-text |
| vocabulary size | How many different words the whole training set holds, all classes together | T, in P(t_i \| c) = (N_ic + 1) / (N_c + T) | ism/week-05/04-naive-bayes-for-text |
| underflow, log probabilities | A product of many small probabilities falling below the smallest number a computer can hold, so it comes out 0; adding the logarithms instead, which keeps the same winner | log(ab) = log a + log b | ism/week-05/04-naive-bayes-for-text |
| random variable, sample point | A function that gives each outcome of a random experiment one number; an outcome, an element of the sample space. Named in ism/week-04/05-conditional-independence | X, value x | ism/week-05/05-random-variables |
| discrete, continuous random variable | One whose values can be listed; one that can take any value in an interval, where one exact value has probability 0. The same split as the discrete and continuous attributes of the first table |  | ism/week-05/05-random-variables |
| probability distribution (of a random variable) | Each value the random variable can take, with its probability | P(X = x), p(x) | ism/week-05/05-random-variables |
| probability function, probability mass function (pmf) | The function that gives, for each value of a discrete random variable, its probability; valid when every value is at least 0 and they add to 1 | f(x) = P(X = x) | ism/week-05/06-probability-distributions-and-expected-value |
| distribution function | The probability of x or less, another name for the cumulative distribution function. Named here, explained in ism/week-06/02-the-cumulative-distribution-function | P(X <= x) | ism/week-05/06-probability-distributions-and-expected-value |
| discrete uniform distribution | Each of n values with the same probability, 1/n | f(x) = 1/n | ism/week-05/06-probability-distributions-and-expected-value |
| Bernoulli distribution | A variable with the values 0 and 1, taking 1 with probability p and 0 with probability 1 - p. Worked in ism/week-06/07-the-bernoulli-and-binomial-distributions | p | ism/week-05/06-probability-distributions-and-expected-value |
| expected value (expectation) | Each value times its probability, added up: the mean of a random variable, the point where its distribution balances; it need not be a value the variable can take | E(X) = mu = sum_x x f(x) | ism/week-05/06-probability-distributions-and-expected-value |
| fair game, zero-sum game | A game whose expected gain is 0; a game where one player's gain is always the other's loss, which may still be unfair | E(X) = 0 | ism/week-06/01-expectation-rules-and-variance |
| rules of expectation | How the expected value of a combination follows from the parts: a constant multiplies, a shift adds, a sum splits always, a product splits when the variables are independent; a quotient has no such rule | E(aX + b) = a E(X) + b | ism/week-06/01-expectation-rules-and-variance |
| variance, standard deviation of a random variable | The expected squared distance from the mean, with probabilities as the weights; its square root, in the unit of the variable. A shift changes neither | V(X) = E(X^2) - mu^2; V(aX + b) = a^2 V(X) | ism/week-06/01-expectation-rules-and-variance |
| cumulative distribution function (CDF) | The probability of x or less, for every real x: a staircase for a discrete variable, a curve with no jumps for a continuous one. Named the distribution function in ism/week-05/06-probability-distributions-and-expected-value | F(x) = P(X <= x) | ism/week-06/02-the-cumulative-distribution-function |
| probability density function (density, pdf) | The curve of a continuous variable: never negative, total area 1, and the area over an interval is its probability. Its height is probability per unit, not a probability, and may be above 1 | f(x) = F'(x) | ism/week-06/03-continuous-random-variables-and-density |
| continuous uniform distribution | A density of the same height all over an interval, so parts of equal length are equally likely | f(x) = 1/(b - a) | ism/week-06/03-continuous-random-variables-and-density |
| exponential distribution | A density that starts at its highest at 0 and falls away, as many waiting times do | f(x) = lambda e^(-lambda x), x >= 0 | ism/week-06/03-continuous-random-variables-and-density |
| joint probability mass function (joint pmf) | The probability of each pair of values of two discrete variables, all adding to 1; the joint distribution above, for two variables | f(x, y) = P(X = x, Y = y) | ism/week-06/04-joint-and-marginal-distributions |
| marginal distribution | The distribution of one variable alone, found from the joint one by adding, or integrating, over the other | g(x), h(y) | ism/week-06/04-joint-and-marginal-distributions |
| independent random variables | Two variables whose joint distribution is the product of the marginals for every pair of values; one pair that fails is enough to say no | f(x, y) = g(x) h(y) | ism/week-06/04-joint-and-marginal-distributions |
| joint density | A surface over the plane for two continuous variables: never negative, total volume 1, and the volume over a region is its probability | f(x, y) | ism/week-06/05-joint-densities |
| double integral | Two integrals, one inside the other: the inner one first, with the other letter held constant | | ism/week-06/05-joint-densities |
| conditional distribution, conditional density | The distribution of one variable when the other is known: the joint divided by the marginal of the known one, only where that marginal is above 0 | f(x \| y) = f(x, y) / h(y) | ism/week-06/06-conditional-distributions |
| observed variable, target variable | The variable whose value is seen; the one to be found from it, as features and class | | ism/week-06/06-conditional-distributions |
| Bernoulli trial, success, failure | One random experiment with exactly two outcomes; the outcome being counted, good or bad; the other one. The Bernoulli distribution above has mean p and variance pq | p, q = 1 - p | ism/week-06/07-the-bernoulli-and-binomial-distributions |
| binomial distribution | The number of successes in a fixed number of independent trials with the same chance of success | C(n, x) p^x q^(n-x); mean np, variance npq | ism/week-06/07-the-bernoulli-and-binomial-distributions |
| Poisson distribution, average for the stretch | The number of events in a stretch of time, length, area or items when they come independently, at a steady average rate and one at a time; the one number it needs, the average count for the stretch asked about, some books' lambda t. Not the lambda of an eigenvalue | e^(-lambda) lambda^x / x!; mean and variance lambda | ism/week-07/01-the-poisson-distribution |
| Poisson approximation to the binomial | The Poisson with lambda = np in place of a binomial with large n and small p; poor when p is not small | lambda = np | ism/week-07/01-the-poisson-distribution |
| normal (Gaussian) distribution | The symmetric bell-shaped density set by its mean and standard deviation, for quantities that add up many small independent effects. The second number in N( , ) is the variance | N(mu, sigma^2) | ism/week-07/02-the-normal-distribution |
| 68-95-99.7 rule (empirical rule) | The share of a normal distribution within 1, 2 and 3 standard deviations of the mean |  | ism/week-07/02-the-normal-distribution |
| standard normal distribution, standardizing | The normal distribution with mean 0 and variance 1; turning a value into the number of standard deviations it is from the mean, the z-score of the first table, which keeps the shape | Z ~ N(0, 1), z = (x - mu) / sigma | ism/week-07/03-the-standard-normal-and-the-z-table |
| z table | The printed CDF of the standard normal: for each z, the area to its left. Not the F distribution | F(z) or Phi(z) = P(Z <= z) | ism/week-07/03-the-standard-normal-and-the-z-table |
| cut-off (percentile) from a normal curve | The value with a given share below it: find z for the left area, then go back to the unit | x = mu + z sigma | ism/week-07/04-normal-probabilities-worked |
| normal approximation to the binomial | The normal curve with the binomial's own mean and standard deviation in place of its bars, when np and nq are both at least 15 (some books 5 or 10) | mu = np, sigma = sqrt(npq) | ism/week-07/05-the-normal-approximation-to-the-binomial |
| continuity correction | Cutting the curve half a step beyond the last count wanted, because a count k is the strip from k - 0.5 to k + 0.5 | k +/- 0.5 | ism/week-07/05-the-normal-approximation-to-the-binomial |
| census, sample survey | Collecting data from the whole population; from a sample |  | ism/week-07/06-populations-samples-and-statistics |
| parameter (of a population), statistic | A fixed, usually unknown number that describes the population; a number computed from the sample alone, which changes from sample to sample. A model's parameter is the related sense in the first table | mu, sigma^2, P, rho; x-bar, s^2, p-hat, r | ism/week-07/06-populations-samples-and-statistics |
| estimator, estimate | A statistic used as the rule for estimating a parameter; the number the rule gives for one sample |  | ism/week-07/06-populations-samples-and-statistics |
| inferential statistics | Using a sample to estimate or test something about its population |  | ism/week-07/06-populations-samples-and-statistics |
| sampling variation, sampling error | A statistic changing from one random sample to the next, called sampling noise in ml/week-03/05-sampling-and-imbalanced-data; the estimate minus the parameter for one sample |  | ism/week-07/06-populations-samples-and-statistics |
| bias, random error (of a result) | A push in the same direction every time, which more data does not shrink; a part that differs each time, which it does. Not the bias of a neuron |  | ism/week-07/06-populations-samples-and-statistics |
| probability, non-probability sampling, sampling frame | Every unit has a known chance above zero of being picked; some chances are unknown, as in judgement, convenience, quota and snowball sampling; the list of all units to pick from |  | ism/week-07/06-populations-samples-and-statistics |
| multistage sampling | Picking units at random in steps, smaller units each time, with a sample inside each chosen group |  | ism/week-07/06-populations-samples-and-statistics |
| sampling distribution | The probability distribution of a statistic over all possible samples of one size, drawn in one way from one population | mu_x-bar = mu | ism/week-08/01-the-sampling-distribution-of-the-mean |
| standard error | The standard deviation of a sampling distribution: how far a statistic such as the sample mean typically lies from its centre. For single values use the standard deviation instead | sigma_x-bar = sigma / sqrt(n) | ism/week-08/01-the-sampling-distribution-of-the-mean |
| central limit theorem (CLT) | For independent draws from a population with a finite standard deviation, the mean of a large sample is close to normal whatever the population's shape; n is the size of each sample, 30 or more as a rule of thumb | X-bar approx N(mu, sigma^2 / n) | ism/week-08/02-the-central-limit-theorem |
| finite population correction factor | What the standard error is multiplied by when a sample of 5% of the population or more is drawn without replacement | sqrt((N - n) / (N - 1)) | ism/week-08/03-probabilities-for-a-sample-mean |
| population proportion, sample proportion | The share of a population, and of a sample, that has a characteristic; a mean of 0s and 1s. Capital P alone is not "probability of" | P = m/N, p-hat = x/n; standard error sqrt(PQ/n), Q = 1 - P | ism/week-08/04-the-sampling-distribution-of-a-proportion |
| point estimate, interval estimate | One number from a sample used for an unknown population value; a range from the sample with a stated level of confidence |  | ism/week-08/05-confidence-intervals-and-sample-size |
| confidence interval, confidence level, margin of error | An estimate plus and minus a margin; the share of samples whose interval catches the population value, which describes the method and not one finished interval; the part after the plus or minus | x-bar +/- z_(alpha/2) sigma / sqrt(n) | ism/week-08/05-confidence-intervals-and-sample-size |
| alpha (of an interval), z_(alpha/2) | 1 minus the confidence level, both tails together; the z value with area alpha/2 to its right. Not the smoothing constant of week 5 | alpha, z_(alpha/2) | ism/week-08/05-confidence-intervals-and-sample-size |
| t distribution (Student's t) | The distribution of the sample mean's distance from mu in standard errors when s stands in for sigma, for a normal population; like the standard normal with heavier tails | t = (x-bar - mu) / (s / sqrt(n)), df n - 1 | ism/week-08/06-the-t-chi-square-and-f-distributions |
| chi-square distribution | The distribution of a sum of k squares of independent standard normals; used for one variance | chi^2, df k; (n - 1)s^2 / sigma^2 has df n - 1 | ism/week-08/06-the-t-chi-square-and-f-distributions |
| F distribution | The distribution used to compare two variances from independent normal samples. Not the F of a CDF or of the z table | F = s_1^2 / s_2^2 for equal population variances, df n_1 - 1 and n_2 - 1 | ism/week-08/06-the-t-chi-square-and-f-distributions |
| null hypothesis, alternative hypothesis | The statement about a population taken as true for the calculation, with the equals sign; what the evidence would have to show. Not the hypothesis of Bayes' theorem or of a learning method | H_0, H_1 | ism/week-08/07-hypothesis-testing-with-the-z-test |
| significance level, critical value, rejection region | The chance, fixed in advance, of rejecting a true null hypothesis; the value where rejection starts; everything beyond it | alpha | ism/week-08/07-hypothesis-testing-with-the-z-test |
| test statistic, z test | The number computed from the sample and compared with the critical value; a test whose statistic is standard normal, exactly or closely, when the null hypothesis is true | z = (x-bar - mu_0) / (sigma / sqrt(n)) | ism/week-08/07-hypothesis-testing-with-the-z-test |
| one-sided (one-tailed), two-sided (two-tailed) test | Rejecting on one side only, as the alternative says less or more; rejecting on both sides, when it says different |  | ism/week-08/07-hypothesis-testing-with-the-z-test |
| p value | The chance, if the null hypothesis is true, of a test statistic at least as extreme as the one found; not the chance that the null hypothesis is true |  | ism/week-08/07-hypothesis-testing-with-the-z-test |
| type I error, type II error, power | Rejecting a true null hypothesis; not rejecting a false one; the chance of catching a false one. A false positive and a false negative when positive means reject | alpha, beta, 1 - beta | ism/week-08/07-hypothesis-testing-with-the-z-test |
| statistically significant | The null hypothesis was rejected at the stated level; says nothing about how large the difference is |  | ism/week-08/07-hypothesis-testing-with-the-z-test |
| pooled proportion | The share in two samples taken together, used when testing that two populations have the same proportion | p-hat = (x_1 + x_2) / (n_1 + n_2) | ism/week-08/07-hypothesis-testing-with-the-z-test |

## Deep Neural Networks

A term already in a table above is not repeated here: supervised, unsupervised and
reinforcement learning, feature, label, parameter, weights and bias, loss and objective
function, cost function and mean squared error, gradient descent, overfitting,
regularization, hyperparameter, token, decision boundary and activation function were
first explained in the Machine Learning or Mathematical Foundations posts. The dnn week 1
posts remind the reader of each and link back.

| Term | Meaning | Symbol | First explained in |
| --- | --- | --- | --- |
| deep learning | Machine learning with neural networks of more than one hidden layer, each layer computing higher-level features from the one before |  | dnn/week-01/01-what-deep-learning-is |
| artificial neural network, node (neuron) | A model built from simple connected units arranged in layers; one unit, holding one number |  | dnn/week-01/01-what-deep-learning-is |
| input, hidden, output layer | The layer holding the features; any layer in between, whose values the data never gives; the layer giving the answer |  | dnn/week-01/01-what-deep-learning-is |
| representation, latent space | The values a hidden layer holds for one input; the space those values live in |  | dnn/week-01/01-what-deep-learning-is |
| deep neural network, shallow network, depth | A network with more than one hidden layer; one with a single hidden layer; the number of layers that compute (hidden layers and output) |  | dnn/week-01/01-what-deep-learning-is |
| fully connected | Every node of a layer joined to every node of the next |  | dnn/week-01/01-what-deep-learning-is |
| feedforward network, forward pass | A network where values move one way, input to output, so it is a chain of functions; computing the answer that way | y-hat = f_{n+1}(...f_1(x)) | dnn/week-01/01-what-deep-learning-is |
| convolutional neural network (CNN), kernel (filter), feature map, stride | A network built for images; a small grid of weights slid over the image; the grid of results; how far the kernel moves each step. Feature map in full: week 8 post 01; stride: week 8 post 03 |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| pooling (max, average) | Shrinking a feature map by keeping the largest or the average value of each small block. In full: week 8 post 01 |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| recurrent neural network (RNN), state | A network that reads a sequence one item at a time, passing a state from step to step | h_t = f(h_{t-1}, x_t) | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| long-term dependency | An answer that depends on an item far back in a sequence |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| LSTM, memory cell, input, forget and output gates; GRU | A recurrent network with a separate memory changed only through gates; the gates that admit, drop and release information; a simpler gated cell. GRU named only |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| attention, transformer, encoder, decoder | Each position looking at the other positions at once; the network built on attention; its reading half and its generating half |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| pre-trained model, transfer learning, fine-tuning, BERT, GPT, large language model, vision transformer | A model already trained on a large corpus; reusing it for a new task; training it a little more on that task; an encoder-only and a decoder-only transformer; a GPT-style model for language; a transformer for images. Transfer learning, pre-trained model and fine-tuning in full: week 8 post 10 |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| dropout, weight decay | Switching off random nodes during training; the ridge penalty applied to a network. Named only |  | dnn/week-01/02-a-tour-of-the-networks-in-this-course |
| data set, example, dimensionality | The collection of examples; one row (data point, instance, sample); the number of features | D = {X, t}, N, d | dnn/week-01/03-data-features-and-labels |
| pixel feature, colour channel | Each pixel value as one input; the red, green and blue grids of a colour image |  | dnn/week-01/03-data-features-and-labels |
| multi-label classification, sequence learning | Several labels can be true at once; tasks whose input or output is a sequence (tagging, speech recognition, translation) |  | dnn/week-01/03-data-features-and-labels |
| prediction, test row | The model's output for an input; a row kept out of training and checked only at the end | y-hat | dnn/week-01/04-how-a-model-learns-from-its-error |
| model (as an equation), family of models, training | The equation with its parameters set; all equations of one form; tuning the parameters to shrink the loss |  | dnn/week-01/04-how-a-model-learns-from-its-error |
| root mean squared error | The square root of the mean squared error | RMSE | dnn/week-01/04-how-a-model-learns-from-its-error |
| binary cross-entropy | The loss for yes-or-no outputs, which grows without limit for a confident wrong answer | BCE | dnn/week-01/04-how-a-model-learns-from-its-error |
| learning algorithm, the four core components | The procedure that searches for the best parameters; data, model, objective function and learning algorithm |  | dnn/week-01/04-how-a-model-learns-from-its-error |
| sigmoid | A function squeezing any number into 0 to 1. In full: dnn/week-04/03-the-sigmoid-and-logistic-regression; its slope, a(1 - a), worked out in mfml/week-07/04-backpropagation-through-a-sigmoid-layer |  | dnn/week-01/04-how-a-model-learns-from-its-error |
| linear neuron | A node computing a weighted sum of its inputs plus a bias, with no bend | w_1 x_1 + ... + w_n x_n + b | dnn/week-01/05-why-deep-learning-and-how-a-network-trains |
| linearly separable | Data whose classes one straight line (or flat boundary) can split |  | dnn/week-01/05-why-deep-learning-and-how-a-network-trains |
| backpropagation, gradient | The backward pass that works out each weight's slope with the chain rule; those slopes taken together. Backpropagation through any number of layers: mfml/week-07/02-why-backpropagation. Gradient in full: mfml/week-06/05-partial-derivatives-and-the-gradient |  | dnn/week-01/05-why-deep-learning-and-how-a-network-trains |
| chain rule, partial derivative (refresher) | The slope through a chain is the product of the slopes; a slope with respect to one variable, others held fixed. In full: mfml/week-06/04-the-chain-rule and 05-partial-derivatives-and-the-gradient |  | dnn/week-01/05-why-deep-learning-and-how-a-network-trains |
| black box | A model whose hidden values nothing in the data can check |  | dnn/week-01/05-why-deep-learning-and-how-a-network-trains |
| vanishing gradient | The slope shrinking as it is passed back through many layers, so early layers barely learn |  | dnn/week-01/05-why-deep-learning-and-how-a-network-trains |
| dendrite, cell body (soma), axon, synapse | The short branches of a brain cell that receive signals; the part that combines them; the long fibre that carries the cell's output away; the point where one cell's axon meets the next cell |  | dnn/week-02/01-from-brain-cell-to-artificial-neuron |
| artificial neuron | A processing element modelled on the brain cell: it multiplies each input by its weight, adds the results and the bias, and passes the number on | z = w_1 x_1 + ... + w_d x_d + b | dnn/week-02/01-from-brain-cell-to-artificial-neuron |
| parallel computation | Many units computing at the same time; the neurons of one layer do not depend on each other, so they all compute at once |  | dnn/week-02/01-from-brain-cell-to-artificial-neuron |
| connectionism, connectionist machine | The idea that intelligence comes from many simple connected units, with the knowledge stored in the weights of the connections; a system built on that idea, such as a neural network |  | dnn/week-02/01-from-brain-cell-to-artificial-neuron |
| feature space | The space whose axes are the features, in which each row of data is a point |  | dnn/week-02/02-the-perceptron-a-neuron-that-draws-a-line |
| perceptron, step function | The simplest artificial neuron (Rosenblatt, 1958): a weighted sum followed by a step; the activation that gives 1 when z is 0 or more and 0 otherwise | y-hat = 1 if z >= 0, else 0 | dnn/week-02/02-the-perceptron-a-neuron-that-draws-a-line |
| logic gate, truth table | A rule that takes inputs of 0 or 1 and gives 0 or 1, such as AND; the table of its output for every combination of inputs | C_0, C_1 | dnn/week-02/02-the-perceptron-a-neuron-that-draws-a-line |
| bias as a weight | The bias written as one more weight, w_0, on an extra input x_0 that is always 1, so it is updated like any other weight | w_0 = b, z = w^T x-tilde | dnn/week-02/03-how-a-perceptron-learns |
| perceptron learning algorithm, epoch | The procedure that takes the rows one at a time and, after each wrong answer, moves every weight by learning rate times error times input; one pass through all the rows | w_i <- w_i + eta (y - y-hat) x_i | dnn/week-02/03-how-a-perceptron-learns |
| learning rate | A small positive number that sets the size of each change to the weights; the alpha of the Machine Learning posts | eta | dnn/week-02/03-how-a-perceptron-learns |
| perceptron convergence theorem | If the rows are linearly separable, the perceptron learning algorithm is sure to stop, with every row on the right side |  | dnn/week-02/03-how-a-perceptron-learns |
| bipolar (outputs) | The classical form of the perceptron, with targets and outputs -1 and +1 in place of 0 and 1; each change is then twice as large | sign(w^T x-tilde), with sign(0) = +1 | dnn/week-02/03-how-a-perceptron-learns |
| NOT, NAND, NOR gates | The gate that flips its one input; AND with the output flipped; OR with the output flipped |  | dnn/week-02/03-how-a-perceptron-learns |
| XOR problem | XOR is not linearly separable, so no single perceptron can compute it |  | dnn/week-02/04-xor-and-the-activation-function |
| XNOR | XOR with the output flipped: 1 when the two inputs are equal; the only other two-input gate a single perceptron cannot compute |  | dnn/week-02/04-xor-and-the-activation-function |
| nonlinearity | The property of not being linear; a nonlinear activation between layers keeps the layers from collapsing into one |  | dnn/week-02/04-xor-and-the-activation-function |
| tanh, ReLU | The hyperbolic tangent, an S-shaped curve from -1 to 1 centred on 0; the rectified linear unit, 0 for a negative z and z itself otherwise | tanh z, ReLU(z) = max(0, z) | dnn/week-02/04-xor-and-the-activation-function |
| projecting (to a new space) | Moving the data into new coordinates computed by a hidden layer; the exact word is mapping |  | dnn/week-02/05-hidden-layers-bend-the-boundary |
| fire (a neuron) | A step neuron gives 1 because its sum is 0 or more |  | dnn/week-02/05-hidden-layers-bend-the-boundary |
| nonlinear (curved) decision boundary | A border between classes that is not one straight line |  | dnn/week-02/05-hidden-layers-bend-the-boundary |
| multilayer perceptron | A feedforward network of perceptron-like neurons with one or more hidden layers | MLP | dnn/week-02/05-hidden-layers-bend-the-boundary |
| parametric, non-parametric model | A model whose number of parameters is fixed by its form before it sees data; one whose size grows with the data, such as a decision tree or k-nearest neighbours |  | dnn/week-02/05-hidden-layers-bend-the-boundary |
| convex region | A region that holds the whole straight segment between any two of its points, so it has no dent; an AND of edge neurons always gives one |  | dnn/week-02/06-building-a-network-by-hand |
| XOR of n inputs (odd parity) | 1 when the number of inputs that are 1 is odd; for two inputs, the usual XOR | n | dnn/week-02/06-building-a-network-by-hand |
| identity function (linear activation) | The activation that passes the sum on unchanged, used by a neuron that predicts a number | f(z) = z | dnn/week-03/01-one-neuron-for-regression |
| linear (model) | A model whose prediction is a weighted sum of the inputs, with no squares, products of inputs or other functions of them |  | dnn/week-03/01-one-neuron-for-regression |
| linear relationship | Apart from noise, the target goes up or down at a steady rate as each feature changes; a different idea from linearly separable |  | dnn/week-03/01-one-neuron-for-regression |
| true relationship, fitted line | The rule that produced the data; the line a learning algorithm finds from the points alone |  | dnn/week-03/01-one-neuron-for-regression |
| error | The gap between a target and the prediction, target minus prediction; the residual of the Machine Learning posts | e = y - y-hat | dnn/week-03/01-one-neuron-for-regression |
| local derivative | The slope of one link in a chain of computations: its output against its own input, with the rest of the chain ignored |  | dnn/week-03/02-the-update-rule-by-the-chain-rule |
| update rule | A formula that says how gradient descent changes one parameter at each step | w <- w + eta e x | dnn/week-03/02-the-update-rule-by-the-chain-rule |
| augmented input, design matrix, target vector | One example's inputs with a 1 in front; the matrix whose rows are those inputs; the column of all the targets | x^(i) = [1, x_1^(i), ..., x_d^(i)]^T, X, y | dnn/week-03/03-the-matrix-form |
| tolerance | A small number chosen in advance; training stops when the gradient is shorter than it | epsilon | dnn/week-03/03-the-matrix-form |
| batch gradient descent | Gradient descent in which each update reads every row of the data |  | dnn/week-03/03-the-matrix-form |
| contours | Rings that join weights of equal cost, the cost surface seen from above like height lines on a map |  | dnn/week-03/03-the-matrix-form |
| computational graph | A calculation drawn as a chain of values, each computed from the ones before; the forward pass runs down it and the backward pass multiplies local derivatives back up it |  | dnn/week-03/03-the-matrix-form |
| differentiable | Having a slope at every point, which a loss needs for gradient descent |  | dnn/week-03/04-the-loss-bowl-and-the-learning-rate |
| error surface | The cost plotted over the weights: a bowl for a linear neuron with squared error, in general not one bowl with hidden layers |  | dnn/week-03/04-the-loss-bowl-and-the-learning-rate |
| diverge | Training in which each step lands higher than the last, so the loss grows and the weights run off without limit |  | dnn/week-03/04-the-loss-bowl-and-the-learning-rate |
| grid search | Trying every value on a fixed list, or every combination of several settings, and keeping the best |  | dnn/week-03/04-the-loss-bowl-and-the-learning-rate |
| LMS (Widrow-Hoff) rule | Gradient descent for a linear neuron that updates after every example; LMS stands for least mean squares |  | dnn/week-03/05-perceptron-rule-and-the-auto-mpg-notebook |
| automatic differentiation | Working out derivatives from a record of the computation, as every deep learning library does; backpropagation done for you. In full: mfml/week-07/03-computation-graphs-and-automatic-differentiation | GradientTape | dnn/week-03/05-perceptron-rule-and-the-auto-mpg-notebook |
| converged (training) | At the lowest loss the model can reach, so the loss stays flat and more epochs change nothing |  | dnn/week-03/05-perceptron-rule-and-the-auto-mpg-notebook |
| mean absolute error | The average size of a miss, nothing squared, so less sensitive to outliers | MAE | dnn/week-03/06-scoring-the-model-and-practical-tips |
| R-squared | How much better the model does than predicting the mean for every row: 1 is a perfect fit, 0 no better than the mean | R^2 = 1 - SS_res / SS_tot | dnn/week-03/06-scoring-the-model-and-practical-tips |
| extrapolation | Predicting for inputs outside the range of the training rows, where the model has not been tested |  | dnn/week-03/06-scoring-the-model-and-practical-tips |
| early stopping | Ending training when the validation loss turns upward, the first sign the model has begun to fit noise |  | dnn/week-03/06-scoring-the-model-and-practical-tips |
| positive class, negative class | In binary classification, class 1, the class being looked for (not the good one); class 0 |  | dnn/week-04/02-from-regression-to-classification |
| misclassified | A point the model gives the other class |  | dnn/week-04/02-from-regression-to-classification |
| logistic regression | A linear model for binary classification that passes its weighted sum through the sigmoid, so its output is the chance of class 1 | y-hat = sigma(w^T x) | dnn/week-04/03-the-sigmoid-and-logistic-regression |
| logit, odds | The value before the sigmoid, which is the log of the odds; the chance of class 1 divided by the chance of class 0 | z = ln(y-hat / (1 - y-hat)) | dnn/week-04/03-the-sigmoid-and-logistic-regression |
| pre-activation, post-activation | The value going into a neuron's activation; the value coming out | z, y-hat | dnn/week-04/03-the-sigmoid-and-logistic-regression |
| argmin | The argument that gives the minimum: the weights at which the loss is lowest, not that lowest loss | w* = arg min_w J(w) | dnn/week-04/04-binary-cross-entropy |
| maximum likelihood | Choosing the weights that make the observed labels most likely; minimising cross-entropy does this |  | dnn/week-04/04-binary-cross-entropy |
| stochastic gradient descent, mini-batch gradient descent, batch size | Updating from one record picked at random, then the next; updating once per batch from the average gradient of its records; the number of records in a batch | SGD, B | dnn/week-04/05-stochastic-gradient-descent-by-hand |
| deterministic, noisy (path) | The same data and starting weights give the same path every time, as in batch descent; the path changes with the random picks, as in SGD |  | dnn/week-04/05-stochastic-gradient-descent-by-hand |
| true positive, true negative | Class 1 called 1; class 0 called 0 | TP, TN | dnn/week-04/06-judging-a-classifier |
| Type I, Type II error | A false positive, an alarm with nothing behind it; a false negative, a real case missed |  | dnn/week-04/06-judging-a-classifier |
| sensitivity | Another name for recall, used mostly in medicine |  | dnn/week-04/06-judging-a-classifier |
| harmonic mean | The reciprocal of the average of the reciprocals; F1 is the harmonic mean of precision and recall | H = 2ab / (a + b) | dnn/week-04/06-judging-a-classifier |
| precision-recall trade-off | For one trained model, moving the threshold usually raises one of the two scores and lowers the other |  | dnn/week-04/06-judging-a-classifier |
| data leakage | Information reaching training that the model will not have when it is used |  | dnn/week-04/06-judging-a-classifier |
| softmax | The output activation that turns K logits into K probabilities between 0 and 1 that add to 1; it takes the sigmoid's place for many classes | y-hat_k = e^{z_k} / sum_j e^{z_j} | dnn/week-05/02-softmax |
| translation invariance (of softmax) | Adding the same number to every logit leaves the output unchanged; only the gaps between logits matter |  | dnn/week-05/02-softmax |
| overflow, stable softmax | A number too large for its type coming out as infinity; softmax computed after subtracting the largest logit, so it never overflows |  | dnn/week-05/02-softmax |
| log-sum-exp trick | Computing log y-hat_k directly from the logits, so the log of a number rounded to 0 is never taken | z_k - c - log sum_j e^{z_j - c} | dnn/week-05/02-softmax |
| categorical cross-entropy | The loss for many classes: minus the average log of the chance given to each example's true class | CCE, J(W) = -(1/N) sum_i sum_k y_k^(i) log y-hat_k^(i) | dnn/week-05/03-categorical-cross-entropy |
| iteration | One update of the weights, made from one mini-batch |  | dnn/week-05/04-one-step-of-mini-batch-sgd-by-hand |
| inference | Computing the model's answer for a new input that has no label |  | dnn/week-05/05-inference-and-generalising |
| confidence score | The probability the model gives its predicted class | y-hat_{k-hat} | dnn/week-05/05-inference-and-generalising |
| decision region | The set of points the model calls one class |  | dnn/week-05/05-inference-and-generalising |
| generalisation | Doing well on data never seen in training; estimated by the score on held-back test rows |  | dnn/week-05/05-inference-and-generalising |
| batch normalization | Rescaling the values inside a network, for each mini-batch, to a steady mean and spread, so training is faster and more stable |  | dnn/week-05/05-inference-and-generalising |
| indicator | 1 when the statement inside the brackets is true, 0 when it is false | 1[.] | dnn/week-05/06-scoring-a-multi-class-model |
| one-vs-all (one-vs-rest) | Scoring one class at a time as if there were two classes: that class against all the others together |  | dnn/week-05/06-scoring-a-multi-class-model |
| macro average, weighted average | The plain mean of the per-class scores; the per-class scores weighted by each class's share of the examples | w_k = N_k / N | dnn/week-05/06-scoring-a-multi-class-model |
| top-K accuracy | A prediction counts as correct when the true class is among the K classes given the highest probabilities |  | dnn/week-05/06-scoring-a-multi-class-model |
| false positive rate | Of the examples that are not the class, the share wrongly called it | FP / (FP + TN) | dnn/week-05/06-scoring-a-multi-class-model |
| saturate | An activation's output sitting on a flat end of its curve, where the slope is close to 0 |  | dnn/week-05/07-the-module-side-by-side-and-in-code |
| clipping | Replacing anything below a floor with the floor and anything above a ceiling with the ceiling |  | dnn/week-05/07-the-module-side-by-side-and-in-code |
| linear network | A network whose input layer is joined straight to its output layer by one matrix of weights, so its boundaries are flat |  | dnn/week-05/07-the-module-side-by-side-and-in-code |
| deep feedforward network | The family name for a neural network with one or more hidden layers, in which information flows forward through non-linear transformations. "Deep" on its own means more than one hidden layer; one hidden layer is shallow | DFNN | dnn/week-06/01-what-a-hidden-layer-adds |
| linear, non-linear function | A function for which f(a x_1 + b x_2) = a f(x_1) + b f(x_2) holds for every choice; one for which it fails at least once |  | dnn/week-06/01-what-a-hidden-layer-adds |
| affine | A linear function plus a constant; its graph is still straight, and networks still call it linear | f(x) = 2x + 1 | dnn/week-06/01-what-a-hidden-layer-adds |
| hidden space, representational space | Two more names for the latent space, where a hidden layer's new coordinates live |  | dnn/week-06/01-what-a-hidden-layer-adds |
| Gaussian (basis function) | A new column that places each point by its distance from a centre, as a bump | phi(x) = e^{-(x - mu)^2 / (2 s^2)} | dnn/week-06/01-what-a-hidden-layer-adds |
| linear in the weights | Each weight is multiplied by a number known once x is known, so the model is still fitted as linear regression |  | dnn/week-06/01-what-a-hidden-layer-adds |
| kernel (in kernel methods) | A fixed function, chosen before training, that builds features from the input, usually by scoring how similar two inputs are; support vector machines use one. Named only |  | dnn/week-06/01-what-a-hidden-layer-adds |
| change of basis | Wx for a square, invertible W: the input written in the coordinates of another basis |  | dnn/week-06/01-what-a-hidden-layer-adds |
| backward pass | The half of training that starts at the loss and works back to the slope of the loss for each weight and bias; backpropagation |  | dnn/week-06/02-one-neuron-trained-by-hand |
| stopping threshold | A loss chosen in advance; training stops once the loss falls below it |  | dnn/week-06/02-one-neuron-trained-by-hand |
| naming a network by its layer sizes | A 2-3-2-1 network has 2 inputs, hidden layers of 3 and 2 neurons, and 1 output |  | dnn/week-06/03-a-2-3-2-1-network-forward |
| broadcasting | A matrix library adding one row (such as the biases) to every row of a matrix directly |  | dnn/week-06/03-a-2-3-2-1-network-forward |
| batch prediction | Running many inputs through one forward pass, stacked as the rows of one matrix |  | dnn/week-06/03-a-2-3-2-1-network-forward |
| error term, carried error, slope of a neuron | How much the loss changes when a neuron's weighted sum changes a little; the part of the error that reaches a hidden neuron from the layer after it; the derivative of the neuron's activation at its own z | d_j = dL/dz_j (delta), f'(z) | dnn/week-06/04-backpropagation-by-three-rules |
| Hadamard product | Multiplying two matrices of the same shape entry by entry, with no sums | odot | dnn/week-06/04-backpropagation-by-three-rules |
| gradient checking | Nudging a weight, running the forward pass again, and comparing the measured slope with the one backpropagation computed |  | dnn/week-06/04-backpropagation-by-three-rules |
| memoisation | Storing each result once so that later steps reuse it; backpropagation fills its stored values from the last layer back |  | dnn/week-06/04-backpropagation-by-three-rules |
| leaky ReLU, PReLU, ELU | ReLU with a small fixed slope alpha for negative z; the same with alpha learned in training; alpha(e^z - 1) for negative z, a smooth curve. PReLU and ELU named only | LeakyReLU(z) = alpha z for z <= 0 | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| zero-centred | An activation whose outputs spread on both sides of 0, as tanh's do, and not all positive, as the sigmoid's are |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| sparse activation | For a given input, many ReLU neurons output exactly 0 |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| dying ReLU | A ReLU neuron whose z is negative for every input gets a gradient of 0 and never recovers |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| exploding gradient | The error growing exponentially as it is passed back through many layers, so early layers get enormous updates |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| gradient clipping | Scaling the gradient down to a set length before an update when it is longer, keeping its direction |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| degradation | Past some depth, adding layers makes the training error higher; not overfitting |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| residual (skip) connection | A shortcut that adds a layer's input to its output, so a block can pass its input through unchanged. Named only; in full in week 8 post 09 |  | dnn/week-06/05-activation-functions-and-the-vanishing-gradient |
| width, capacity | How many neurons a layer has; the range of functions a network can fit |  | dnn/week-06/06-depth-width-and-training-in-practice |
| low-, mid-, high-level features, hierarchical representation | What the lowest layers hold (edges, colours), the middle ones (textures, shapes, parts) and the top ones (whole objects); that layering |  | dnn/week-06/06-depth-width-and-training-in-practice |
| universal approximation theorem | A feedforward network with one hidden layer, enough neurons and a suitable activation can approximate any continuous function on a bounded range of inputs as closely as wanted |  | dnn/week-06/06-depth-width-and-training-in-practice |
| funnel, constant width, hourglass | Hidden layers that narrow layer by layer; that stay the same size; that narrow and then widen again |  | dnn/week-06/06-depth-width-and-training-in-practice |
| symmetry breaking, Xavier (Glorot) and He initialisation | Starting the weights at random so neurons get different gradients and learn different features; schemes that set the spread of those random weights from the layer's size, for sigmoid and tanh layers and for ReLU layers. Xavier and He named only |  | dnn/week-06/06-depth-width-and-training-in-practice |
| learning-rate schedule, adaptive learning rate | Starting with a large learning rate and lowering it later; giving every parameter its own step size from its past gradients, as AdaGrad, RMSProp and Adam do. Adaptive methods named only |  | dnn/week-06/06-depth-width-and-training-in-practice |
| patience | In early stopping, how many epochs to wait for a new lowest validation loss before stopping |  | dnn/week-06/06-depth-width-and-training-in-practice |
| numerically unstable | A calculation that breaks down, as when a value overflows to infinity or NaN and spreads to every value computed from it |  | dnn/week-06/06-depth-width-and-training-in-practice |
| switched off, dead (ReLU neuron) | A ReLU neuron whose output is 0 for one input; one whose output is 0 for every input, so it never learns again |  | dnn/week-07/01-a-2-3-2-network-forward-pass-and-loss |
| outer product | A column times a row: a grid whose entry (k, j) is entry k of the column times entry j of the row | delta^[2] (a^[1])^T | dnn/week-07/02-backpropagation-through-the-2-3-2-network |
| spectral norm | The largest factor by which a matrix stretches any vector; equal to its largest singular value (shown in mfml/week-05/05-low-rank-approximation-and-the-spectral-norm) | \|\|W\|\| = max \|Wv\| / \|v\| | dnn/week-07/03-gradient-flow-and-the-derivatives-to-remember |
| sign function | +1 for a positive number and -1 for a negative one; code uses 0 at 0 | sign(e) | dnn/week-07/03-gradient-flow-and-the-derivatives-to-remember |
| grayscale, intensity | An image made only of shades of grey; the number of one pixel, how bright it is |  | dnn/week-07/04-why-images-need-a-different-network |
| shape (of an image) | An image's size written as height by width by channels | H x W x C | dnn/week-07/04-why-images-need-a-different-network |
| image classification | One image in, one label for all of it out |  | dnn/week-07/04-why-images-need-a-different-network |
| object recognition (object detection), bounding box | Finding each of several objects in one image, with a label and a confidence score for each; the rectangle that encloses one object |  | dnn/week-07/04-why-images-need-a-different-network |
| flatten | Laying the rows of an image end to end into one long list, so each value becomes one input |  | dnn/week-07/04-why-images-need-a-different-network |
| locality (spatial relationship) | The link between pixels that are close together in an image: neighbours are usually alike and belong to the same object |  | dnn/week-07/04-why-images-need-a-different-network |
| semantic gap | The gap between what an image's numbers are and what the image means |  | dnn/week-07/04-why-images-need-a-different-network |
| edge, vertical edge detector | A boundary between bright and dark; a kernel whose feature map is zero except along vertical edges | [0, 1, -1] | dnn/week-07/05-convolution-by-hand |
| padding | A border of zeros added around an image so the kernel can sit over the edges and the map can keep the image's size. In full: week 8 post 03 |  | dnn/week-07/05-convolution-by-hand |
| local connectivity (sparse connections, sparse interactions), parameter sharing | Each output joined only to a small patch of neighbouring pixels; every output using the same weights, the kernel's. Counted in post 05 |  | dnn/week-07/04-why-images-need-a-different-network |
| Haar-like features | The rectangle kernels of +1 and -1 of the Viola-Jones face detector (2001), designed by hand |  | dnn/week-07/05-convolution-by-hand |
| face recognition | Telling whose face it is, by comparing it with a stored face |  | dnn/week-07/05-convolution-by-hand |
| document-word matrix | One row per document and one column per word, with a 1 where the word appears |  | dnn/week-07/05-convolution-by-hand |
| TF-IDF | Term frequency and inverse document frequency: a weight for each word in a document, high for a word frequent in that document and rare in the others |  | dnn/week-07/05-convolution-by-hand |
| embedding, distributional hypothesis | A list of numbers for each word, so that related words get similar vectors; the idea behind it, that words in similar contexts tend to have similar meanings |  | dnn/week-07/05-convolution-by-hand |
| translation invariance (of a CNN), equivariance | An object is recognised wherever it sits in the image: the input moves and the output stays the same; the input moves and the output moves with it, as a feature map does | f(pi[I]) = psi[f(I)] | dnn/week-07/06-how-a-cnn-is-built |
| receptive field | The patch of the original image that one value depends on |  | dnn/week-07/06-how-a-cnn-is-built |
| subsampling, scale invariance | Keeping fewer pixels, such as every second one in each direction; the property of images that makes this safe: a smaller copy still shows the same object |  | dnn/week-07/06-how-a-cnn-is-built |
| cross-correlation | Sliding a kernel over an image and summing the products at each position, without flipping the kernel; what deep learning calls convolution | (I * K)(i,j) = sum_m sum_n I(i+m, j+n) K(m,n) | dnn/week-08/01-convolution-relu-and-pooling-step-by-step |
| feature map (activation map) | The grid of values one filter produces over an input; after an activation it is also called an activation map |  | dnn/week-08/01-convolution-relu-and-pooling-step-by-step |
| max pooling, average pooling, overlapping pooling | Keeping the largest or the mean value of each window; windows that share cells because the stride is smaller than the window |  | dnn/week-08/01-convolution-relu-and-pooling-step-by-step |
| multi-channel convolution, filter depth | Convolving a filter that has one slice per input channel and summing the slices' results plus one bias; the number of slices, equal to the input's channels | Y(i,j) = sum_c sum_m sum_n I(i+m, j+n, c) K(m,n,c) + b | dnn/week-08/02-convolution-across-channels |
| output channels | The channels of a layer's output, one per filter |  | dnn/week-08/02-convolution-across-channels |
| channel evolution, activation memory | Maps shrinking while channels grow through a CNN; the memory a layer's output needs, proportional to its height times width times channels | H x W x C | dnn/week-08/02-convolution-across-channels |
| stride, spatial coherence | How far the kernel moves at each step; neighbouring pixels being alike, which is why skipping positions loses little |  | dnn/week-08/03-stride-padding-and-output-size |
| padding, zero padding; valid, same, full padding | A border added around the input, filled with zeros; no padding; enough padding to keep the size at stride 1; padding of k - 1 | p = (k - 1)/2 for same | dnn/week-08/03-stride-padding-and-output-size |
| output size, activations (of a layer) | The side of a layer's output; the number of values in it, height times width times channels | floor((n + 2p - k)/s) + 1 | dnn/week-08/03-stride-padding-and-output-size |
| receptive field formula, jump | How the receptive field grows layer by layer; the distance in input pixels between neighbouring values of a layer | RF_l = RF_{l-1} + (k_l - 1) J_{l-1}, J_l = J_{l-1} s_l | dnn/week-08/04-the-receptive-field |
| dilated (atrous) convolution, dilation rate, tap, effective kernel size | A convolution whose kernel weights are spread apart; the spacing; one weight's position; the width the spread kernel covers | k_eff = k + (k - 1)(r - 1) | dnn/week-08/05-dilated-convolution |
| dense prediction, gridding effect | A task with an answer for every pixel; neighbouring outputs of stacked dilated layers reading separate subsets of the input |  | dnn/week-08/05-dilated-convolution |
| parameter count (of a CNN layer) | The weights and biases a layer learns: (k x k x C_in + 1) x C_out for a convolution, n_in n_out + n_out for fully connected, 0 for pooling, flatten, ReLU and softmax |  | dnn/week-08/06-counting-parameters-in-a-cnn |
| upstream gradient, kernel gradient | The gradient of the loss with respect to a layer's output; the gradient for one kernel weight, summed over every position where the weight is used | dL/dK = sum over positions of dL/dO x I | dnn/week-08/07-how-a-cnn-learns-its-kernels |
| 1 x 1 convolution, bottleneck, cross-channel pooling | A filter one pixel wide that mixes channels at each pixel; a 1 x 1 layer that cuts channels before an expensive one; that channel cut seen as pooling across channels |  | dnn/week-08/08-one-by-one-convolution-and-inception |
| Network in Network (NiN), MLPconv, global average pooling | A network that puts a small network (1 x 1 layers) after each convolution; that block; replacing the fully connected end by the mean of each final map |  | dnn/week-08/08-one-by-one-convolution-and-inception |
| Inception module, filter concatenation, auxiliary classifiers, multiply-adds | Parallel 1 x 1, 3 x 3, 5 x 5 and pooling branches whose outputs are stacked; that stacking; extra outputs part-way through GoogLeNet that help training; the count of multiplications a layer does |  | dnn/week-08/08-one-by-one-convolution-and-inception |
| residual block, residual connection (skip connection), identity shortcut, residual | Layers whose input is added to their output; that addition; the shortcut carrying the input unchanged; what the layers learn, the difference from the input | y = F(x) + x | dnn/week-08/09-residual-connections-and-famous-cnns |
| projection shortcut, basic block, bottleneck block | A 1 x 1 convolution on the shortcut when shapes differ; two 3 x 3 layers with a shortcut; 1 x 1, 3 x 3, 1 x 1 layers with a shortcut |  | dnn/week-08/09-residual-connections-and-famous-cnns |
| LeNet-5, AlexNet, VGG, GoogLeNet, ResNet, DenseNet, U-Net | The well-known CNNs, 1998 to 2015, traced layer by layer; DenseNet and U-Net named |  | dnn/week-08/09-residual-connections-and-famous-cnns |
| transfer learning, pre-trained model, head, frozen, backbone | Starting a new task from a network trained on another; that network; its last layers that give the answer; layers whose weights are kept fixed; the trained layers reused under a new head |  | dnn/week-08/10-transfer-learning-and-what-cnns-are-used-for |
| feature extraction, fine-tuning, selective fine-tuning | Training only a new head on frozen layers; training all layers on the new task with a small learning rate; training only the later layers |  | dnn/week-08/10-transfer-learning-and-what-cnns-are-used-for |
| ImageNet | A public collection of about 1.2 million labelled photos in 1,000 classes, the benchmark most CNNs are first trained on |  | dnn/week-08/10-transfer-learning-and-what-cnns-are-used-for |
| semantic segmentation, data augmentation | A label for every pixel; making changed copies of training images (flips, crops, colour shifts) so a network sees more variety |  | dnn/week-08/10-transfer-learning-and-what-cnns-are-used-for |
