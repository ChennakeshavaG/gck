---
title: "[Draft] Data, and what IID means"
date: 2026-10-31
description: "Models assume the data is IID: the rows do not depend on one another, and every row, old or new, comes from the same distribution. A test score says how a model will do on new data when that holds, or when the split is chosen so that test rows relate to training rows the way new rows will."
---

A model is learned from data, and it can be no better than that data. Before a learning algorithm is chosen, a person needs to know what the data records, what form it takes, and whether it meets the assumptions the algorithm makes. The most basic of these assumptions is that the data is IID, short for independent and identically distributed: the rows do not depend on one another, and every row, including the new ones the model will meet after training, comes from the same distribution. A score measured on a few hundred rows says how the model will do on rows it has never seen when this holds, or when the split is chosen so that the test rows relate to the training rows the way new rows will. Data also comes in many kinds besides tables, and the rows and columns of a table go by many names in different fields.

## Why the data comes first

A learning algorithm finds a rule in its data, and it can find only what the data shows. It also expects the data in a certain form, and it makes assumptions about how the data was produced. When a well-tested algorithm from a library gives poor results, the cause is usually in the data: it has not been cleaned, it is not in the form the algorithm expects, or it breaks one of those assumptions. Trying one algorithm after another on such data seldom helps, because every one of them meets the same problem. Preparing the data for a learning algorithm is called pre-processing, also data wrangling, and [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) describes what it involves.

The methods in this subject, and the usual way of testing a model, all assume that the data is IID. When the assumption fails, a model can score well in testing and do badly in use, so whether the data is IID is one of the first things to check.

## What IID means

IID is a statement about the rows of a table: how they were produced, how they relate to one another, and how they relate to the rows the model will meet later. It rests on two ideas from probability.

A **distribution** says which values a random quantity can take and how likely each one is. A fair die has the distribution that gives each face from 1 to 6 a chance of 1/6. The weights of adults in a city have a distribution too: a spread of values, most of them near the average and fewer far from it. For a table, the random quantity is a whole row. Its distribution says how likely each combination of feature values and label is among all the cases the rows could have come from, such as all the patients a clinic sees. That set of all possible cases is the population, the whole group the rows are drawn from, as in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). Nobody knows its distribution exactly. The rows in hand are draws from it, and learning works from those.

Two random quantities are **independent** when knowing the value of one does not change the chances for the other. Two rolls of a fair die are independent: a 6 on the first roll leaves the chance of a 6 on the second at 1/6. For independent events, the chance that both happen is the product of their chances, $P(A \text{ and } B) = P(A) \times P(B)$, where $P(A)$ is the chance that event $A$ happens. So two sixes in a row have a chance of $1/6 \times 1/6 = 1/36$.

Data is **IID** when its rows behave like rolls of one die:

- The rows are independent of one another: each row was produced separately, and knowing the values in one row does not change the chances for the values in any other row.
- The rows are identically distributed: every row comes from the same distribution. That covers the rows used for training, the rows used for testing, and the new rows the model meets once it is in use.

In symbols, row $i$ is the pair $(x_i, y_i)$: its features $x_i$ and its label $y_i$. A data set of $n$ rows is IID when

$$
(x_1, y_1),\ (x_2, y_2),\ \ldots,\ (x_n, y_n) \overset{\text{iid}}{\sim} D
$$

Here $D$ is the distribution of whole rows, the same one for every row, and $\sim$ is read "is drawn from". The letters above it say that the draws are independent and all from that one $D$. Independence means that the chance of the whole table is the product of the chances of its rows:

$$
P\big((x_1, y_1), \ldots, (x_n, y_n)\big) = P(x_1, y_1) \times P(x_2, y_2) \times \cdots \times P(x_n, y_n)
$$

Every factor on the right uses the same $P$, the one given by $D$, and that is the "identically distributed" part. If the rows depended on one another, the right side would need factors such as $P(x_2, y_2 \mid x_1, y_1)$, the chance of row 2 given what row 1 was (the bar $\mid$ is read "given"), and the simple product would be wrong.

```figure
iid-rows
Patients chosen one each from a population are independent rows. Share prices day by day are not: each day's price starts from the day before.
```

A table of patients, one row each, chosen separately from a clinic's patients, is the usual picture of IID rows. Their order means nothing, and shuffling them loses nothing. A table of a share's price day by day is the opposite. Each price is the day before's price plus a change, so one row says a great deal about the next, and shuffling the rows destroys the information held in their order.

Rows from the same distribution can still differ a great deal. Two patients drawn from one clinic's population can have very different ages and weights. What they share is the process that produced them, with the same chances for every possible value.

The distribution can have any shape: the bell curve of the normal distribution, which [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) describes, a lopsided curve, or a shape with no name. IID asks only that it is the same for every row. "Identically distributed" also concerns where the rows come from, and the size of the numbers in a column is a separate matter. A table with income in rupees and age in years can be IID, although one column runs into lakhs and the other stays below 100. Bringing columns to similar ranges is a step of data preparation called feature scaling.

Independence in IID is between rows. Within one row, the features are free to be related: a tall patient tends to weigh more, and a table of patients is still IID. The distribution $D$ of a row describes how its features vary together.

## Why a test score needs IID data

A model is scored on a test set: rows kept apart from training and used at the end to measure the model. [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) explains why it is kept apart. The test score is then used as an estimate of how the model will do on new rows. In the student example of [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), a model that gets 184 of 200 kept-apart students right scores 92 percent. That number says how the model will do on next year's students when three conditions hold, and each of them is part of IID:

1. The test rows come from the same distribution as the new rows the model will meet. If they do not, the test measures the model on a different problem from the one it will face.
2. The test rows are independent of the training rows. A test row that copies, or nearly copies, a training row checks whether the model remembers that row, which says nothing about new rows.
3. The test rows are independent of one another. Then each one is a separate piece of evidence.

The third condition comes from how averages behave. The share of rows the model gets right is an average: a 1 for each row it gets right and a 0 for each row it gets wrong, added up and divided by the number of rows. An average over independent draws from one distribution tends to come closer to the true average as more draws are taken. This is the **law of large numbers**. So with more independent test rows, the test score comes closer to the score the model would get on every future row. Two hundred rows from five patients carry far less evidence than two hundred rows from two hundred patients, because the rows of one patient repeat much of the same information.

## Data that is not IID

Real data breaks IID in a few common ways. Each one makes the test score look better than the model will do in use, or makes it measure a different problem.

**Rows in time order.** In the share price table, each row depends on the one before. A random split of such rows leaves near copies of the test rows in the training set: for most test days, the day before and the day after are training rows, and their values are close. The test score then comes out too high. In use, the model has to predict days after all the days it has seen. The usual practice for data in time order is to train on an earlier period and test on the period after it. Data of this kind is called a time series, and later subjects of the course teach methods made for it.

**Many rows from one case.** A study that records ten visits for each of 100 patients has 1,000 rows, and the ten rows of one patient are much alike: the same age, nearly the same weight, the same history. They are not independent. Suppose the rows are split at random, each row going to the test set with chance 0.2. A patient's ten rows all stay in training with chance $0.8^{10} \approx 0.11$, and all go to the test set with chance $0.2^{10} \approx 0.0000001$. So about 89 percent of the patients have rows on both sides of the split. A model can then score well by recognising the patient from values that stay the same between visits and repeating the label it saw for that patient in training. On a new patient that does not work, and the model does worse than its test score says.

```figure
iid-split
Three patients with three rows each. Here a random split of rows puts every patient on both sides. A split by patient keeps the test patient new to the model.
```

The fix is to split by patient: each patient, with all their rows, goes to one side. The test rows then stand in the same relation to the training rows as the rows of a new patient will. The same idea applies to any group of rows that are alike, such as the payments of one customer or the readings of one machine.

**Rows from another place or another time.** Suppose a model is trained and tested on scans from hospital A. There, tumours under 15 mm were nearly always benign, and the model learned a threshold: it calls a tumour malignant when the scan measures it above 15 mm. (A threshold is a cut-off value on one feature; [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) introduces it.) The model is then used at hospital B, whose scanner is set up differently and measures every tumour 2 mm larger than A's scanner would. Three patients at B:

| Patient at B | Size on A's scanner (mm) | Size on B's scanner (mm) | Model says | Correct answer |
| --- | --- | --- | --- | --- |
| 1 | 12 | 14 | benign | benign |
| 2 | 14 | 16 | malignant | benign |
| 3 | 18 | 20 | malignant | malignant |

Patient 2 is wrongly flagged, and so is every benign tumour between 13 and 15 mm on A's scanner (15 to 17 on B's). The model is the same one that scored well at A. The rows changed: at B the sizes come from a different distribution, and the test score from A says nothing about B, because no row from B was in the test set. This is the same problem as timing a query on a staging database whose data is spread differently from production's: the optimizer picks its plan from how the values are distributed, so a plan that was fast on staging can be slow in production.

A training set drawn from only part of the population the model will serve breaks the same condition. [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) calls this a biased sample. Time has the same effect: when the patterns in the data change after training, the new rows come from a different distribution from the old ones. [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) calls this concept drift and shows how retraining keeps up with it.

Few real data sets are exactly IID. The patients of one hospital are not a random draw from all people, and the world changes over time. IID is a working assumption. The work is to know where a data set breaks it, and to split the data so that the test rows relate to the training rows the way the new rows will: new patients in the test set if the model will meet new patients, a later period if it will be used in the future, another hospital's data if it will be used there.

## Two genes that move together

A gene's expression level is a number that says how active the gene is in a sample of tissue: roughly, how much of the gene's product the cells are making. Sequencing a patient's tissue gives one such number for each of thousands of genes, so a study of lung cancer can have one row per patient and one column per gene. [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) shows how such a table is made and how wide it gets. Here are four patients and four genes:

| Patient | Gene 1 | Gene 2 | Gene 3 | Gene 4 |
| --- | --- | --- | --- | --- |
| P1 | 8.2 | 2.1 | 7.5 | 16.1 |
| P2 | 2.0 | 6.4 | 6.8 | 4.2 |
| P3 | 1.5 | 2.9 | 2.2 | 3.0 |
| P4 | 9.0 | 5.5 | 1.9 | 18.3 |

Gene 1 and Gene 4 rise and fall together. Where Gene 1 is high (P1 and P4), Gene 4 is high, and where Gene 1 is low (P2 and P3), so is Gene 4. In every row Gene 4 is close to twice Gene 1: 16.1 against 8.2, 4.2 against 2.0, 3.0 against 1.5, and 18.3 against 9.0. The two columns are strongly correlated: they tend to rise and fall together, which is what correlation means ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) explains it). Gene 2 and Gene 3 follow no such pattern with Gene 1.

Once Gene 1 is known, Gene 4 adds almost nothing, because it can be worked out from Gene 1 to within a small error. A column like this is a redundant feature: one that can be worked out from others, as body mass index can from height and weight ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains why fewer redundant features make a better model). For a model that predicts lung cancer from a gene signature (the pattern of expression levels across a set of genes), one of the two is enough, and the other can be dropped. Whether to drop one depends on the question. A study of co-expression, which asks which genes are switched on together, keeps both, because the pair moving together is what it is looking for.

Dropping one also makes a wide table smaller and faster to train on, and it avoids a problem that near copies cause in models that give each feature a weight, called multicollinearity, which comes up again when those models are taught.

Correlated columns are a fact about the columns, and IID is a fact about the rows. The table above can be IID, if P1 to P4 are four unrelated patients drawn from the same clinic's population, while Gene 1 and Gene 4 are almost perfectly correlated. The reverse also happens: a table whose columns are unrelated still fails IID if the same patient appears in it ten times. Dropping Gene 4 is a sensible step for the study, and it is a step about redundancy. It does not make the rows any more or less IID.

```figure
iid-two-questions
Correlation is a relation across the columns: Gene 4 rises and falls with Gene 1. IID is about the rows: whether each patient was drawn separately from one population.
```

## Kinds of data

Data comes in many kinds, and each kind needs its own way of being turned into something a model can learn from.

| Kind | What it is | Examples |
| --- | --- | --- |
| Text | Words in order | Documents, research articles, doctors' clinical notes, social media posts, handwritten notes |
| Images | A grid of pixels | X-rays, MRI and PET scans, satellite images, photographs |
| Audio | Sound, measured many times a second | Speech recordings, heartbeat recordings, music, environmental noise |
| Video | A sequence of images, usually with sound | Films, endoscopies (a camera passed inside the body), sports replays, recorded interviews |
| Time series and other temporal data | Measurements taken at points in time, kept in time order | Share prices day by day, readings from sensors, any table with a time column |
| Sequence data, such as genomic data | Items in order, without time stamps | DNA and RNA sequences, written as strings of letters |
| Graphs, or networks | Things (nodes) and the links between them (edges) | Networks of friends, used for recommendations; papers citing papers; proteins or genes acting on each other |
| Spatial data | Positions in space | 3D scans, point clouds from LiDAR (a laser scanner that measures distances), the shapes of molecules |
| Structured data | A table with a fixed set of columns | Sales records, patient records, a table of students' marks |

Structured data is the kind this subject works with. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) introduces it. Many of the other kinds can be turned into a table first: shop baskets into a table of 0s and 1s, documents into counts of words, a DNA sequence into one value per gene. [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) shows how. Raw text, images, audio and video, and the methods made for them, are left to later subjects of the course, such as natural language processing and computer vision.

Some of these kinds break IID by their nature. In a time series each reading depends on the readings before it, so the rows are not independent. The same holds for the letters of a DNA sequence and the words of a sentence, where the order carries the meaning. In a graph the links between the nodes are the information, so the nodes are not independent either. Data of these kinds needs methods that use the order or the links.

## More names for rows and columns

[What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) gives the main names: a row is a sample, record or observation, and a column is a feature or attribute. Books and fields use several more. They all mean the same two things, and which one appears depends mostly on the field the writer comes from.

In data mining, data is described as a collection of objects and their attributes. An **attribute** is a property or characteristic of an object, such as a person's eye colour, and the attributes together describe the object. A classic textbook table shows this:

| Tid | Refund | Marital status | Taxable income | Cheat |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 95K | Yes |

Each row is one person's record, the object: whether they received a refund, their marital status, their taxable income in thousands, and whether they cheated. Refund, marital status and taxable income are the features, Cheat is the label, and Tid is an identifier that only names the row.

The names for a column, and where each is common:

| Name | Where it is common |
| --- | --- |
| Feature | Machine learning |
| Attribute, characteristic | Data mining and databases: a property of the object a row describes |
| Variable | Statistics: a quantity that varies from row to row, as in the $X$ and $Y$ variables |
| Field | Databases and programming: a field of a record |
| Dimension | Geometry: each column is one axis of a space |
| Measurement | Sciences that measure things: each column is one quantity measured |

The names for a row:

| Name | Where it is common |
| --- | --- |
| Sample | Machine learning, and medical data, where each row is often one patient |
| Record | Databases and transaction data |
| Observation | Statistics, and sciences that record measurements, such as climate data |
| Tuple | Relational databases, where a table is a set of tuples; Python code also often holds a row as a tuple |
| Entity, object | Data modelling: the thing a row describes, such as a person or a transaction |
| Instance, case | Machine learning and statistics: one example |
| Data point, point | Plots and geometry: the row drawn as a point |

Two of these names come from one picture. Treat each column as an axis: a table with three numeric features becomes a space with three axes, and each row becomes a point in it, at the position given by its three values. So a column is a dimension and a row is a data point. [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) measures the distance between rows in this picture. A table with 20,000 gene columns is a space of 20,000 dimensions; [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) describes data this wide. The row name "instance" gives instance-based learning its name ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)): a method that keeps the training rows and compares new rows with them.

Two of the words also have other meanings. Some texts call a column a parameter. In this subject a parameter is always a number the model learns in training, such as a weight, as in [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), and a column is never called that. And in statistics, "a sample" is the whole set of rows drawn from a population, the sense used for biased samples in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), where machine learning calls each row a sample.

A column is also described by the kind of value it holds: a category, a count or a measurement. That decides what can be done with it, such as whether an average makes sense. [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) sorts columns in this way.

## What to remember

- Data is IID when its rows are independent of one another and all come from the same distribution: the training rows, the test rows and the new rows the model meets in use.
- A test score says how a model will do on new rows when the test rows come from the same distribution as the new rows and are independent of the training rows and of each other, or when the split is chosen so that test rows relate to training rows the way new rows will.
- IID is commonly broken by rows in time order, many rows from one patient or customer, and rows from another place or another time. Split by time, by group or by place, to match how the model will be used.
- Identically distributed means the same distribution, which can have any shape. It does not mean the rows have similar values, and it says nothing about the scale of the columns.
- Two columns that rise and fall together closely are correlated, and one can usually be dropped with little loss. That is a question about the columns. IID is a question about the rows.
- Data comes as text, images, audio, video, time series, sequences, graphs, spatial data and tables. This subject uses tables.
- A column is also called an attribute, variable, field, dimension or measurement. A row is also called a record, observation, tuple, entity, object, instance or data point.

## Test yourself

1. A model to spot faults in a factory machine is trained on last year's sensor readings, one row per minute, and tested on a random fifth of the same year's minutes. It will be used on the machine next year. Which parts of IID are at risk, and how should it be tested instead?
2. A study records 20 heart-rate readings from each of 50 patients and splits the 1,000 rows at random, each row going to the test set with chance 0.2. About what share of the patients have readings on both sides, and what split should be used?
3. A table has two columns for the same day's temperature, one in Celsius and one in Fahrenheit. Is the data IID? Is anything wrong with the columns?
4. Why can a column be called a dimension and a row a data point?

> **Answers.**
>
> 1. Both. Neighbouring minutes are nearly the same, so a random split puts near copies of test rows in the training set, and the test score comes out too high; the rows are not independent. The machine also wears and conditions change, so next year's readings may come from a different distribution; the rows may not be identically distributed. Train on the earlier months, test on the latest months, and keep checking the model once it is in use.
> 2. A patient's 20 readings all stay in training with chance $0.8^{20} \approx 0.012$, and all go to the test set with a chance too small to matter. So about 99 percent of the patients have readings on both sides. Split by patient, for example 40 patients for training and 10 for testing.
> 3. The columns cannot tell you, because IID depends on how the rows were collected. If the rows are consecutive days, they are not independent: one day's temperature is close to the next day's. The two columns are perfectly correlated, since $F = 1.8\,C + 32$, so one of them is redundant and can be dropped.
> 4. Each column can be treated as an axis of a space. A row then has one value on each axis, which places it at one point in that space.

## Figures

```html figure=iid-rows
<svg viewBox="0 0 360 340" role="img" aria-label="Two small tables. The first has one row for each of four patients, P1 to P4, with age and weight; the rows are independent, so shuffling them loses nothing. The second has a share price for days 1 to 4: 100, 103, 101 and 106, with an arrow from each day to the next marked plus 3, minus 2 and plus 5. Each price is the price of the day before plus a change, so shuffling these rows loses the changes.">
  <defs>
    <marker id="iid-rows-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="10" y="16">Independent rows: one per patient</text>
  <rect class="fig-box" x="10" y="26" width="240" height="110"/>
  <path class="fig-line" d="M10 48 H250 M10 70 H250 M10 92 H250 M10 114 H250 M90 26 V136 M150 26 V136"/>
  <text class="fig-text" x="50" y="41" text-anchor="middle">Patient</text>
  <text class="fig-text" x="120" y="41" text-anchor="middle">Age</text>
  <text class="fig-text" x="200" y="41" text-anchor="middle">Weight (kg)</text>
  <text class="fig-text" x="50" y="63" text-anchor="middle">P1</text>
  <text class="fig-text" x="120" y="63" text-anchor="middle">54</text>
  <text class="fig-text" x="200" y="63" text-anchor="middle">72</text>
  <text class="fig-text" x="50" y="85" text-anchor="middle">P2</text>
  <text class="fig-text" x="120" y="85" text-anchor="middle">31</text>
  <text class="fig-text" x="200" y="85" text-anchor="middle">58</text>
  <text class="fig-text" x="50" y="107" text-anchor="middle">P3</text>
  <text class="fig-text" x="120" y="107" text-anchor="middle">67</text>
  <text class="fig-text" x="200" y="107" text-anchor="middle">81</text>
  <text class="fig-text" x="50" y="129" text-anchor="middle">P4</text>
  <text class="fig-text" x="120" y="129" text-anchor="middle">45</text>
  <text class="fig-text" x="200" y="129" text-anchor="middle">66</text>
  <text class="fig-note" x="10" y="156">Shuffle the rows and nothing is lost.</text>
  <text class="fig-text" x="10" y="192">Dependent rows: each day starts from the last</text>
  <rect class="fig-box" x="10" y="202" width="140" height="110"/>
  <path class="fig-line" d="M10 224 H150 M10 246 H150 M10 268 H150 M10 290 H150 M70 202 V312"/>
  <text class="fig-text" x="40" y="217" text-anchor="middle">Day</text>
  <text class="fig-text" x="110" y="217" text-anchor="middle">Price</text>
  <text class="fig-text" x="40" y="239" text-anchor="middle">1</text>
  <text class="fig-text" x="110" y="239" text-anchor="middle">100</text>
  <text class="fig-text" x="40" y="261" text-anchor="middle">2</text>
  <text class="fig-text" x="110" y="261" text-anchor="middle">103</text>
  <text class="fig-text" x="40" y="283" text-anchor="middle">3</text>
  <text class="fig-text" x="110" y="283" text-anchor="middle">101</text>
  <text class="fig-text" x="40" y="305" text-anchor="middle">4</text>
  <text class="fig-text" x="110" y="305" text-anchor="middle">106</text>
  <path class="fig-line fig-focus" d="M154 237 C174 240 174 252 156 255" marker-end="url(#iid-rows-arrow)"/>
  <path class="fig-line fig-focus" d="M154 259 C174 262 174 274 156 277" marker-end="url(#iid-rows-arrow)"/>
  <path class="fig-line fig-focus" d="M154 281 C174 284 174 296 156 299" marker-end="url(#iid-rows-arrow)"/>
  <text class="fig-note" x="180" y="250">+3</text>
  <text class="fig-note" x="180" y="272">-2</text>
  <text class="fig-note" x="180" y="294">+5</text>
  <text class="fig-note" x="215" y="262">price = the day</text>
  <text class="fig-note" x="215" y="276">before + a change</text>
  <text class="fig-note" x="10" y="332">Shuffle the rows and the changes are lost.</text>
</svg>
```

```html figure=iid-split
<svg viewBox="0 0 360 208" role="img" aria-label="Nine rows from three patients, three rows each. In a random split of rows, the training side holds P1, P2, P1, P3, P2 and P3, and the test side holds P1, P3 and P2, so every test patient also has rows in training. In a split by patient, the training side holds all the rows of P1 and P2, and the test side holds the three rows of P3, a patient the model has not seen.">
  <text class="fig-text" x="10" y="16">Random split of rows</text>
  <text class="fig-note" x="10" y="36">training</text>
  <text class="fig-note" x="230" y="36">test</text>
  <rect class="fig-box" x="10" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="42" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="74" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="106" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="138" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="170" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box fig-focus" x="230" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box fig-focus" x="262" y="44" width="28" height="24" rx="3"/>
  <rect class="fig-box fig-focus" x="294" y="44" width="28" height="24" rx="3"/>
  <text class="fig-text" x="24" y="60" text-anchor="middle">P1</text>
  <text class="fig-text" x="56" y="60" text-anchor="middle">P2</text>
  <text class="fig-text" x="88" y="60" text-anchor="middle">P1</text>
  <text class="fig-text" x="120" y="60" text-anchor="middle">P3</text>
  <text class="fig-text" x="152" y="60" text-anchor="middle">P2</text>
  <text class="fig-text" x="184" y="60" text-anchor="middle">P3</text>
  <text class="fig-text" x="244" y="60" text-anchor="middle">P1</text>
  <text class="fig-text" x="276" y="60" text-anchor="middle">P3</text>
  <text class="fig-text" x="308" y="60" text-anchor="middle">P2</text>
  <path class="fig-line" d="M214 40 V72"/>
  <text class="fig-note" x="10" y="90">Every test patient also has rows in training.</text>
  <text class="fig-text" x="10" y="124">Split by patient</text>
  <text class="fig-note" x="10" y="144">training</text>
  <text class="fig-note" x="230" y="144">test</text>
  <rect class="fig-box" x="10" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="42" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="74" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="106" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="138" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="170" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="230" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="262" y="152" width="28" height="24" rx="3"/>
  <rect class="fig-box" x="294" y="152" width="28" height="24" rx="3"/>
  <text class="fig-text" x="24" y="168" text-anchor="middle">P1</text>
  <text class="fig-text" x="56" y="168" text-anchor="middle">P1</text>
  <text class="fig-text" x="88" y="168" text-anchor="middle">P1</text>
  <text class="fig-text" x="120" y="168" text-anchor="middle">P2</text>
  <text class="fig-text" x="152" y="168" text-anchor="middle">P2</text>
  <text class="fig-text" x="184" y="168" text-anchor="middle">P2</text>
  <text class="fig-text" x="244" y="168" text-anchor="middle">P3</text>
  <text class="fig-text" x="276" y="168" text-anchor="middle">P3</text>
  <text class="fig-text" x="308" y="168" text-anchor="middle">P3</text>
  <path class="fig-line" d="M214 148 V180"/>
  <text class="fig-note" x="10" y="198">The test patient is new to the model.</text>
</svg>
```

```html figure=iid-two-questions
<svg viewBox="0 0 360 206" role="img" aria-label="The gene table: patients P1 to P4 as rows and genes 1 to 4 as columns. The Gene 1 and Gene 4 columns are outlined and joined by an arc marked correlated columns, because Gene 4 is about twice Gene 1 in every row. A double arrow beside the rows is marked IID, about the rows: whether the patients were drawn separately from one population.">
  <defs>
    <marker id="iid-two-questions-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="162" y="14" text-anchor="middle">correlated columns</text>
  <path class="fig-line fig-focus" d="M90 40 C90 20 234 20 234 40"/>
  <rect class="fig-box" x="10" y="44" width="248" height="110"/>
  <path class="fig-line" d="M10 66 H258 M10 88 H258 M10 110 H258 M10 132 H258 M66 44 V154 M114 44 V154 M162 44 V154 M210 44 V154"/>
  <rect class="fig-line fig-focus" x="66" y="44" width="48" height="110"/>
  <rect class="fig-line fig-focus" x="210" y="44" width="48" height="110"/>
  <text class="fig-text" x="38" y="59" text-anchor="middle">Patient</text>
  <text class="fig-text" x="90" y="59" text-anchor="middle">Gene 1</text>
  <text class="fig-text" x="138" y="59" text-anchor="middle">Gene 2</text>
  <text class="fig-text" x="186" y="59" text-anchor="middle">Gene 3</text>
  <text class="fig-text" x="234" y="59" text-anchor="middle">Gene 4</text>
  <text class="fig-text" x="38" y="81" text-anchor="middle">P1</text>
  <text class="fig-text" x="90" y="81" text-anchor="middle">8.2</text>
  <text class="fig-text" x="138" y="81" text-anchor="middle">2.1</text>
  <text class="fig-text" x="186" y="81" text-anchor="middle">7.5</text>
  <text class="fig-text" x="234" y="81" text-anchor="middle">16.1</text>
  <text class="fig-text" x="38" y="103" text-anchor="middle">P2</text>
  <text class="fig-text" x="90" y="103" text-anchor="middle">2.0</text>
  <text class="fig-text" x="138" y="103" text-anchor="middle">6.4</text>
  <text class="fig-text" x="186" y="103" text-anchor="middle">6.8</text>
  <text class="fig-text" x="234" y="103" text-anchor="middle">4.2</text>
  <text class="fig-text" x="38" y="125" text-anchor="middle">P3</text>
  <text class="fig-text" x="90" y="125" text-anchor="middle">1.5</text>
  <text class="fig-text" x="138" y="125" text-anchor="middle">2.9</text>
  <text class="fig-text" x="186" y="125" text-anchor="middle">2.2</text>
  <text class="fig-text" x="234" y="125" text-anchor="middle">3.0</text>
  <text class="fig-text" x="38" y="147" text-anchor="middle">P4</text>
  <text class="fig-text" x="90" y="147" text-anchor="middle">9.0</text>
  <text class="fig-text" x="138" y="147" text-anchor="middle">5.5</text>
  <text class="fig-text" x="186" y="147" text-anchor="middle">1.9</text>
  <text class="fig-text" x="234" y="147" text-anchor="middle">18.3</text>
  <path class="fig-line fig-focus" d="M272 72 V148" marker-start="url(#iid-two-questions-arrow)" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-text" x="282" y="100">IID:</text>
  <text class="fig-text" x="282" y="114">about</text>
  <text class="fig-text" x="282" y="128">the rows</text>
  <text class="fig-note" x="10" y="176">Across: Gene 4 is about twice Gene 1.</text>
  <text class="fig-note" x="10" y="194">Down: four patients, drawn separately.</text>
</svg>
```
