---
title: "[Draft] Data, and what IID means"
date: 2026-10-31
description: "Models assume the data is IID: the rows do not depend on one another, and every row, old or new, comes from the same distribution. A test score says how a model will do on new data when that holds, or when the split is chosen so that test rows relate to training rows the way new rows will."
---

A model that gets 184 of 200 kept-apart students right scores 92 percent ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). The 92 percent says how it will do on next year's students when the data is **IID**, short for independent and identically distributed: the rows do not depend on one another, and every row, including the new ones met after training, comes from the same distribution, the same chances for each possible value. It also holds when the split is chosen so that test rows relate to training rows the way new rows will.

```figure
iid-draws
IID data: every row is drawn on its own from one distribution, whether it trains the model, tests it, or arrives later in use. The arrows mean "drawn from".
```

A model can be no better than its data. A learning algorithm finds only the rule its data shows, expects a certain form, and assumes things about how the data was produced. So when a well-tested library algorithm gives poor results, the cause is usually the data: not cleaned, not in the expected form, or breaking an assumption, and trying one algorithm after another seldom helps, since each meets the same problem. Before choosing one, learn what the data records, what form it takes and whether it meets the algorithm's assumptions; preparing it is pre-processing, or data wrangling. Every method in this subject, and the usual way of testing, assumes IID, so it is one of the first things to check: when it fails, a model can score well in testing and badly in use.

## What IID means

IID describes the rows of a table: how they were produced, and how they relate to one another and to the rows the model will meet later. It rests on two ideas from probability.

```figure
iid-dist
Two distributions, drawn to one scale. A fair die gives each face the same chance. Adults' weights, in a rough shape, spread out with most near the average, fewer far from it, and a longer tail on the heavy side.
```

A **distribution** says which values a random quantity can take and how likely each one is. For a table the random quantity is a whole row, and its distribution says how likely each combination of feature values and label is among all the cases the rows could come from, such as all the patients a clinic sees: the **population** ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). Nobody knows its distribution exactly; the rows in hand are draws from it, and learning works from those.

Before the next figure, work out the chance of a second 6 after a die's first roll was a 6.

```figure
iid-dice
The 36 equally likely pairs of two rolls. The first roll is 6 in the outlined column, and in 1 of its 6 cells the second roll is a 6 too: 1 in 6, as if there had been no first roll. Both rolls are 6 in 1 pair of 36.
```

Two random quantities are **independent** when knowing the value of one does not change the chances for the other. For independent events, the chance that both happen is the product of their chances, where $P(A)$ is the chance that event $A$ happens:

$$
P(A \text{ and } B) = P(A) \times P(B)
$$

For two sixes that is $1/6 \times 1/6 = 1/36$, the one filled cell. Data is IID when its rows behave like rolls of one die:

- The rows are **independent**: each row was produced separately, and knowing the values in one row does not change the chances for the values in any other row.
- The rows are **identically distributed**: every row comes from the same distribution, whether it is used for training, for testing, or met in use.

In symbols, row $i$ is the pair $(x_i, y_i)$, its features and its label, and $n$ rows are IID when

$$
(x_1, y_1),\ (x_2, y_2),\ \ldots,\ (x_n, y_n) \overset{\text{iid}}{\sim} D
$$

$D$ is the distribution of whole rows, $\sim$ is read "is drawn from", and the letters above it say the draws are independent and all from that one $D$. So the chance of the table is the product of its rows' chances (independence), each from the same $P$, given by $D$ (identically distributed):

$$
P\big((x_1, y_1), \ldots, (x_n, y_n)\big) = P(x_1, y_1) \times \cdots \times P(x_n, y_n)
$$

Rows that depended on one another would need factors such as $P(x_2, y_2 \mid x_1, y_1)$, the chance of row 2 given row 1 (the bar is read "given"), and the simple product would be wrong.

Decide which of these two tables can be shuffled without losing anything.

```figure
iid-rows
Left: patients chosen one at a time from a clinic, the usual picture of IID rows. Right: a share's price, each day the day before's price plus a change, so one row says a great deal about the next.
```

The patients' order means nothing; the prices' order holds information that shuffling destroys. IID also asks less than it may seem to:

- Rows need not look alike. Two patients from one clinic can differ greatly in age and weight; they share the process that produced them, with the same chances for every value.
- The distribution can have any shape, the bell curve of the normal distribution (week 1), a lopsided curve or one with no name, as long as it is the same for every row.
- Columns need not share a scale: income in lakhs of rupees beside age below 100 can be IID. Bringing columns to similar ranges is a separate step, feature scaling.
- Features within a row may be related. A tall patient tends to weigh more, and the table is still IID: independence is between rows, and $D$ describes how a row's features vary together.

## Why a test score needs IID data

A test set is rows kept apart from training and used at the end to measure the model ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)); its score estimates how the model will do on new rows. The 92 percent carries over to next year when three conditions hold, each part of IID:

1. The test rows come from the same distribution as the new rows. Otherwise the test measures the model on a different problem from the one it will face.
2. The test rows are independent of the training rows. A test row that copies, or nearly copies, a training row checks whether the model remembers that row, which says nothing about new rows.
3. The test rows are independent of one another, so each one is a separate piece of evidence.

The third comes from how averages behave. The share of rows a model gets right is an average of a 1 for each row right and a 0 for each row wrong. By the **law of large numbers**, an average over independent draws from one distribution tends to come closer to the true average as more draws are taken. Guess how far a score on 20 test rows can stray from a model's true 90 percent.

```figure
iid-evidence
Where the test score lands, in at least 95 of 100 random test sets, for a model that gets 90 percent of all new rows right. The more independent test rows, the closer the score stays to 90.
```

So 200 rows from five patients carry far less evidence than 200 rows from 200 patients: one patient's rows repeat much of the same information, and if they were exact copies, the 200 rows would count for no more than five.

## Data that is not IID

Real data breaks IID in a few common ways. Each makes the test score look better than the model will do in use, or measure a different problem.

### Rows in time order

```figure
iid-time
One share price over 16 days, split two ways. A random split scatters the test days among the training days. A split by time puts every test day after every training day, as in use.
```

In a random split, most test days have training rows the day before and the day after, with close values, so the test score comes out too high. In use the model predicts days after all the days it has seen, so the usual practice is to train on an earlier period and test on the period after it. Data in time order is a time series, and later subjects teach methods made for it.

### Many rows from one case

A study records ten visits for each of 100 patients. A patient's ten rows are much alike, with the same age, nearly the same weight and the same history, so they are not independent. Each row goes to the test set with chance 0.2. Guess how many of ten patients end up with rows on both sides.

```figure
iid-split
Ten of the patients, one square per visit; a filled square is a test row. In this random split 9 of the 10 have rows on both sides. Split by patient, the test patients are new to the model.
```

A patient's ten rows all stay in training with chance $0.8^{10} \approx 0.11$ and all go to the test set with chance $0.2^{10} \approx 0.0000001$, so $1 - 0.11 - 0.0000001$, about 0.89: on average 89 percent of the patients have rows on both sides. A model can then score well by recognising the patient from values that stay the same between visits and repeating the label it saw for that patient in training. That fails on a new patient, so the model does worse than its test score says.

The fix is to split by patient, with all of a patient's rows on one side, so that the test rows stand to the training rows as a new patient's rows will. The same holds for any group of alike rows, such as one customer's payments or one machine's readings.

### Rows from another place or time

At hospital A, tumours under 15 mm were nearly always benign, and the model learned a threshold, a cut-off value on one feature ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)): above 15 mm it says malignant. Hospital B's scanner measures every tumour 2 mm larger than A's would. Decide which of B's three patients the model gets wrong before reading the figure.

```figure
iid-shift
Three patients at hospital B, each measured on both scanners, with a dotted line joining a patient's two sizes: triangles are malignant, squares benign. The filled square is a wrong call: scanner B adds 2 mm, which takes patient 2's benign tumour past the cut-off, along with every benign tumour it puts between 15 and 17 mm.
```

Patient 2 is wrongly flagged, and so is every benign tumour between 13 and 15 mm on A's scanner. The model is the one that scored well at A; the rows changed. B's sizes come from a different distribution, so the rows are not identically distributed, and A's test score says nothing about B, because no row from B was in the test set. A query plan timed on a staging database fails the same way when production's data is spread differently, because the optimizer picks its plan from how the values are distributed.

A training set drawn from only part of the population the model will serve, a biased sample ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)), breaks the same part of IID. So does time: when the patterns change after training, new rows come from a different distribution, which is concept drift, and retraining keeps up with it ([Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)).

Few real data sets are exactly IID: one hospital's patients are not a random draw from all people, and the world changes. IID is a working assumption. The work is to know where a data set breaks it, and to split so that test rows relate to training rows the way new rows will: new patients in the test set if the model will meet new patients, a later period if it will be used in the future, and another hospital's data if it will be used there. Splits can be combined: for a model used in the future on new customers, split by customer and test on a later period. Where there is no data at all from the place the model will be used, such as another country, no split of the existing data can speak for it, so some data from there is collected before the model is trusted, and the model is watched once in use.

## Two genes that move together

A gene's expression level says how active the gene is in a sample of tissue: roughly, how much of its product the cells are making. Sequencing gives one for each of thousands of genes, so a lung cancer study can have one row per patient and one column per gene ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). Find the two genes below that rise and fall together, and the number that links them.

| Patient | Gene 1 | Gene 2 | Gene 3 | Gene 4 |
| --- | --- | --- | --- | --- |
| P1 | 8.2 | 2.1 | 7.5 | 16.1 |
| P2 | 2.0 | 6.4 | 6.8 | 4.2 |
| P3 | 1.5 | 2.9 | 2.2 | 3.0 |
| P4 | 9.0 | 5.5 | 1.9 | 18.3 |

```figure
iid-genes
Each dot is one patient. In every row Gene 4 is close to twice Gene 1, so the dots lie near the dashed line, where it is exactly twice. Gene 2 follows no pattern with Gene 1, and neither does Gene 3.
```

Gene 1 and Gene 4 are strongly **correlated**: they tend to rise and fall together ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). Once Gene 1 is known, Gene 4 adds almost nothing, since it can be worked out from Gene 1 to within a small error: it is a **redundant feature**, like body mass index beside height and weight ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains why fewer redundant features make a better model).

For a model that predicts lung cancer from a gene signature, the pattern of expression levels across a set of genes, one of the two is enough. A study of co-expression, which asks which genes are switched on together, keeps both, because the pair moving together is what it looks for. Dropping one also makes a wide table smaller and faster to train on, and avoids multicollinearity, a problem near copies cause in models that weight each feature, taught with those models.

```figure
iid-two-questions
IID is about the rows: whether each patient was drawn separately from one population. Correlation is about the columns: Gene 4 rises and falls with Gene 1.
```

The gene table can be IID, if P1 to P4 are unrelated patients from one clinic, while Gene 1 and Gene 4 are almost perfectly correlated. A table with unrelated columns still fails IID if one patient appears in it ten times. Dropping Gene 4 removes redundancy and leaves the rows no more and no less IID.

## Kinds of data

Data comes in many kinds, and each needs its own way of being turned into something a model can learn from.

| Kind: what it is | Examples |
| --- | --- |
| Text: words in order | Research articles, clinical notes, social media posts, handwritten notes |
| Images: a grid of pixels | X-rays, MRI and PET scans, satellite images, photographs |
| Audio: sound, measured many times a second | Speech, heartbeats, music, environmental noise |
| Video: images in sequence, usually with sound | Films, endoscopies (a camera passed inside the body), sports replays |
| Time series, or temporal data: one quantity measured again and again, in time order | Share prices, sensor readings, a heart rate read every second |
| Sequence data, such as genomic data: items in order, without times | DNA and RNA as strings of letters |
| Graphs, or networks: things (nodes) and their links (edges) | Friends, for recommendations; papers citing papers; genes acting on each other |
| Spatial data: positions in space | 3D scans, point clouds from LiDAR (a laser scanner that measures distances), molecules |
| Structured data: a table with fixed columns | Sales records, patient records, students' marks |

This subject works with structured data. Many other kinds can be turned into a table first: shop baskets into 0s and 1s, documents into word counts, a DNA sequence into one value per gene ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). Raw text, images, audio and video, and their methods, are left to later subjects such as natural language processing and computer vision.

Some kinds break IID by their nature. In a time series each reading depends on the ones before it (a table of independent patient records that carries a date is not a time series); in DNA or a sentence the order of the letters or words carries the meaning; in a graph the links are the information. None has independent parts, so they need methods that use the order or the links.

## More names for rows and columns

[What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) gives the main names: a row is a sample, record or observation, and a column is a feature or attribute. Other names mean the same two things, and which one appears depends mostly on the writer's field. In data mining, data is a collection of objects and their attributes, and an **attribute** is a property or characteristic of an object, such as a person's eye colour.

| Tid | Refund | Marital | Income | Cheat |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 95K | Yes |

In this classic textbook table each row is one person's record, the object. Refund, marital status and taxable income, in thousands, are the features; Cheat is the label; and Tid is an identifier that only names the row.

| A column is also called | Where |
| --- | --- |
| Attribute, characteristic | Data mining and databases |
| Variable | Statistics: it varies from row to row, as in $X$ and $Y$ |
| Field | Databases and programming: a field of a record |
| Dimension | Geometry: one axis of a space |
| Measurement | Sciences: one quantity measured |

| A row is also called | Where |
| --- | --- |
| Sample | Machine learning; medical data, where a row is often one patient |
| Record | Databases and transaction data |
| Observation | Statistics, and measuring sciences such as climate data |
| Tuple | Relational databases, a table being a set of tuples; also Python code |
| Entity, object | Data modelling: the thing a row describes |
| Instance, case | Machine learning and statistics: one example |
| Data point, point | Plots and geometry: the row drawn as a point |

```figure
iid-point
The column cm becomes an axis, and row B the point at its two values. So a column is a dimension, and a row a data point.
```

Three numeric features make a space of three axes, and 20,000 gene columns a space of 20,000 dimensions. [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) measures distances between rows in this picture. The row name "instance" gives [instance-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) its name: it keeps the training rows and compares new rows with them.

Two words have other meanings too. Some texts call a column a parameter; here a parameter is always a number the model learns, such as a weight, and never a column. In statistics "a sample" is the whole set of rows drawn from a population, as in "biased sample", where machine learning calls each row a sample.

A column is also described by the kind of value it holds, a category, a count or a measurement, which decides what can be done with it, such as whether an average makes sense; [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) sorts columns this way.

## What to remember

- IID: rows independent of one another, and all from one distribution, training, test and new rows alike.
- A test score holds for new rows when the test rows share their distribution and are independent of the training rows and of each other, or when the split makes test rows relate to training rows as new rows will.
- Time order, many rows from one case, and another place or time break IID: split by time, by group or by place.
- The distribution can have any shape; rows need not look alike, nor columns share a scale.
- Correlation is about the columns, and one of two correlated columns can usually go. IID is about the rows.
- Data comes as text, images, audio, video, time series, sequences, graphs, spatial data and tables; this subject uses tables.
- A column is also an attribute, variable, field, dimension or measurement; a row a record, observation, tuple, entity, object, instance or data point.

## Test yourself

1. A model to spot faults in a factory machine is trained on last year's sensor readings, one row per minute, and tested on a random fifth of the same year's minutes. It will be used on the machine next year. Which parts of IID are at risk, and how should it be tested instead?
2. A study records 20 heart-rate readings from each of 50 patients and splits the 1,000 rows at random, each row going to the test set with chance 0.2. About what share of the patients have readings on both sides, and what split should be used?
3. A table has two columns for the same day's temperature, one in Celsius and one in Fahrenheit. Is the data IID? Is anything wrong with the columns?
4. Why can a column be called a dimension and a row a data point?
5. Sketch three patients with three visits each, split at random and by patient, and mark which split's score holds for new patients.

> **Answers.**
>
> 1. Both. Neighbouring minutes are nearly the same, so a random split puts near copies of test rows in the training set, and the test score comes out too high; the rows are not independent. The machine also wears and conditions change, so next year's readings may come from a different distribution; the rows may not be identically distributed. Train on the earlier months, test on the latest months, and keep checking the model once it is in use.
> 2. A patient's 20 readings all stay in training with chance $0.8^{20} \approx 0.012$, and all go to the test set with a chance too small to matter. So about 99 percent of the patients have readings on both sides. Split by patient, for example 40 patients for training and 10 for testing.
> 3. The columns cannot tell you, because IID depends on how the rows were collected. If the rows are consecutive days, they are not independent: one day's temperature is close to the next day's. The two columns are perfectly correlated, since $F = 1.8\,C + 32$, so one of them is redundant and can be dropped.
> 4. Each column can be treated as an axis of a space. A row then has one value on each axis, which places it at one point in that space.
> 5. Split at random, with one row in five going to test, about half the patients ($1 - 0.8^3 - 0.2^3 \approx 0.48$) have rows on both sides and can be recognised. Split by patient, the test patients are new, as new patients will be, so that split's score holds.

## Figures

```html figure=iid-draws
<svg viewBox="0 0 300 236" role="img" aria-label="One box on the left, one distribution D, with an arrow to each of three boxes on the right: training rows, test rows, and new rows met later in use. Each row is drawn separately from D. The test rows score 92 percent; the question is whether the new rows will too.">
  <style>.iid-draws-dot { fill: var(--muted); }</style>
  <defs>
    <marker id="iid-draws-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <rect class="fig-box fig-focus" id="iid-draws-d" x="8" y="66" width="96" height="88" rx="4"/>
  <text class="fig-note" x="56" y="98" text-anchor="middle">one</text>
  <text class="fig-text" x="56" y="114" text-anchor="middle">distribution</text>
  <text class="fig-text" x="56" y="130" text-anchor="middle">D</text>
  <text class="fig-note" x="8" y="176">each row drawn</text>
  <text class="fig-note" x="8" y="190">separately</text>
  <rect class="fig-box" id="iid-draws-training" x="144" y="8" width="148" height="40" rx="4"/>
  <text class="fig-text" x="152" y="32">training</text>
  <g data-count="6">
    <circle class="iid-draws-dot" data-item cx="220" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="232" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="244" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="256" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="268" cy="28" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="280" cy="28" r="3.5"/>
  </g>
  <path class="fig-line" d="M104 92 L144 28" marker-end="url(#iid-draws-arrow)" data-to="iid-draws-training"/>
  <rect class="fig-box" id="iid-draws-test" x="144" y="94" width="148" height="40" rx="4"/>
  <text class="fig-text" x="152" y="118">test</text>
  <g data-count="4">
    <circle class="iid-draws-dot" data-item cx="244" cy="114" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="256" cy="114" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="268" cy="114" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="280" cy="114" r="3.5"/>
  </g>
  <path class="fig-line" d="M104 110 L144 114" marker-end="url(#iid-draws-arrow)" data-to="iid-draws-test"/>
  <rect class="fig-box" id="iid-draws-new" x="144" y="180" width="148" height="40" rx="4"/>
  <text class="fig-text" x="152" y="204">new rows</text>
  <g data-count="3">
    <circle class="iid-draws-dot" data-item cx="256" cy="200" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="268" cy="200" r="3.5"/>
    <circle class="iid-draws-dot" data-item cx="280" cy="200" r="3.5"/>
  </g>
  <path class="fig-line" d="M104 128 L144 200" marker-end="url(#iid-draws-arrow)" data-to="iid-draws-new"/>
  <text class="fig-note" x="292" y="150" text-anchor="end">92% right</text>
  <text class="fig-note" x="292" y="230" text-anchor="end">92% in use too?</text>
</svg>
```

```html figure=iid-dist
<svg viewBox="0 0 300 160" role="img" aria-label="Two bar charts on one scale. A fair die: six equal bars, a chance of 1 in 6 for each face. Adult weights in a city, in a rough made-up shape, in bands of 10 kg from 40 to 110: 3, 16, 31, 27, 14, 6 and 3 percent, most near the average of about 71 kg, with a longer tail on the heavy side.">
  <style>.iid-dist-bar { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">a fair die</text>
  <text class="fig-note" x="70.5" y="69.59" text-anchor="middle">1/6 each</text>
  <rect class="iid-dist-bar" x="10" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="18" y="128" text-anchor="middle">1</text>
  <rect class="iid-dist-bar" x="31" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="39" y="128" text-anchor="middle">2</text>
  <rect class="iid-dist-bar" x="52" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="60" y="128" text-anchor="middle">3</text>
  <rect class="iid-dist-bar" x="73" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="81" y="128" text-anchor="middle">4</text>
  <rect class="iid-dist-bar" x="94" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="102" y="128" text-anchor="middle">5</text>
  <rect class="iid-dist-bar" x="115" y="77.59" width="16" height="34.41" data-value="16.7" data-dim="h"/>
  <text class="fig-note" x="123" y="128" text-anchor="middle">6</text>
  <text class="fig-note" x="70.5" y="144" text-anchor="middle">face</text>
  <path class="fig-line" d="M8 112 H134"/>
  <text class="fig-text" x="164" y="14">adult weights</text>
  <rect class="iid-dist-bar" x="166" y="105.81" width="14" height="6.19" data-value="3" data-dim="h"/>
  <rect class="iid-dist-bar" x="184" y="78.97" width="14" height="33.03" data-value="16" data-dim="h"/>
  <rect class="iid-dist-bar" x="202" y="48" width="14" height="64" data-value="31" data-dim="h"/>
  <rect class="iid-dist-bar" x="220" y="56.26" width="14" height="55.74" data-value="27" data-dim="h"/>
  <rect class="iid-dist-bar" x="238" y="83.1" width="14" height="28.9" data-value="14" data-dim="h"/>
  <rect class="iid-dist-bar" x="256" y="99.61" width="14" height="12.39" data-value="6" data-dim="h"/>
  <rect class="iid-dist-bar" x="274" y="105.81" width="14" height="6.19" data-value="3" data-dim="h"/>
  <path class="fig-line" d="M162 112 H292"/>
  <path class="fig-line" d="M164 112 V116"/>
  <text class="fig-note" x="164" y="128" text-anchor="middle">40</text>
  <path class="fig-line" d="M218 112 V116"/>
  <text class="fig-note" x="218" y="128" text-anchor="middle">70</text>
  <path class="fig-line" d="M272 112 V116"/>
  <text class="fig-note" x="272" y="128" text-anchor="middle">100</text>
  <text class="fig-note" x="227" y="144" text-anchor="middle">kg</text>
  <text class="fig-note" x="220" y="34" text-anchor="middle">most near average</text>
</svg>
```

```html figure=iid-dice
<svg viewBox="0 0 300 200" role="img" aria-label="A 6 by 6 grid of the 36 pairs of two rolls of a die, first roll across, second roll down. The column where the first roll is 6 is outlined: 6 cells, of which one, both rolls 6, is filled. So after a 6 the chance of a 6 is still 1 in 6, and two sixes are 1 pair in 36.">
  <style>.iid-dice-hit { fill: var(--accent); }</style>
  <text class="fig-note" x="136" y="14" text-anchor="middle">first roll</text>
  <text class="fig-note" x="81" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="55" text-anchor="end">1</text>
  <text class="fig-note" x="103" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="77" text-anchor="end">2</text>
  <text class="fig-note" x="125" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="99" text-anchor="end">3</text>
  <text class="fig-note" x="147" y="32" text-anchor="middle">4</text>
  <text class="fig-note" x="62" y="121" text-anchor="end">4</text>
  <text class="fig-note" x="169" y="32" text-anchor="middle">5</text>
  <text class="fig-note" x="62" y="143" text-anchor="end">5</text>
  <text class="fig-note" x="191" y="32" text-anchor="middle">6</text>
  <text class="fig-note" x="62" y="165" text-anchor="end">6</text>
  <text class="fig-note" x="8" y="88">second</text>
  <text class="fig-note" x="8" y="102">roll</text>
  <g data-count="36">
    <rect class="fig-box" data-item x="72" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="42" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="64" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="86" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="108" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="182" y="130" width="18" height="18"/>
    <rect class="fig-box" data-item x="72" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="94" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="116" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="138" y="152" width="18" height="18"/>
    <rect class="fig-box" data-item x="160" y="152" width="18" height="18"/>
    <rect class="iid-dice-hit" data-item x="182" y="152" width="18" height="18"/>
  </g>
  <rect class="fig-line fig-focus" x="179" y="39" width="24" height="134" rx="3"/>
  <text class="fig-note" x="212" y="52">first is 6:</text>
  <text class="fig-note" x="212" y="66">6 cells</text>
  <text class="fig-note" x="212" y="110">a 6 next:</text>
  <text class="fig-text" x="212" y="124">1 in 6</text>
  <text class="fig-note" x="212" y="154">both 6:</text>
  <text class="fig-text" x="212" y="168">1 in 36</text>
</svg>
```

```html figure=iid-rows
<svg viewBox="0 0 300 176" role="img" aria-label="Two small tables side by side. Left: one row for each of four patients, P1 to P4, with age and weight in kg; shuffling the rows loses nothing. Right: a share price for days 1 to 4: 100, 103, 101 and 106, with an arrow from each day to the next marked plus 3, minus 2 and plus 5; shuffling these rows loses the changes.">
  <defs>
    <marker id="iid-rows-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
    <marker id="iid-rows-on" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="iid-rows-head" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <style>.iid-rows-head { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">one per patient</text>
  <rect class="fig-box" x="8" y="24" width="132" height="110"/>
  <path class="fig-line" d="M8 46 H140 M8 68 H140 M8 90 H140 M8 112 H140 M68 24 V134 M104 24 V134"/>
  <text class="fig-note" x="38" y="39" text-anchor="middle">Patient</text>
  <text class="fig-note" x="86" y="39" text-anchor="middle">Age</text>
  <text class="fig-note" x="122" y="39" text-anchor="middle">kg</text>
  <text class="fig-note" x="38" y="61" text-anchor="middle">P1</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">54</text>
  <text class="fig-note" x="122" y="61" text-anchor="middle">72</text>
  <text class="fig-note" x="38" y="83" text-anchor="middle">P2</text>
  <text class="fig-note" x="86" y="83" text-anchor="middle">31</text>
  <text class="fig-note" x="122" y="83" text-anchor="middle">58</text>
  <text class="fig-note" x="38" y="105" text-anchor="middle">P3</text>
  <text class="fig-note" x="86" y="105" text-anchor="middle">67</text>
  <text class="fig-note" x="122" y="105" text-anchor="middle">81</text>
  <text class="fig-note" x="38" y="127" text-anchor="middle">P4</text>
  <text class="fig-note" x="86" y="127" text-anchor="middle">45</text>
  <text class="fig-note" x="122" y="127" text-anchor="middle">66</text>
  <text class="fig-note" x="8" y="154">shuffle: no loss</text>
  <text class="fig-text" x="160" y="14">day by day</text>
  <rect class="fig-box" x="160" y="24" width="84" height="110"/>
  <path class="fig-line" d="M160 46 H244 M160 68 H244 M160 90 H244 M160 112 H244 M196 24 V134"/>
  <text class="fig-note" x="178" y="39" text-anchor="middle">Day</text>
  <text class="fig-note" x="220" y="39" text-anchor="middle">Price</text>
  <text class="fig-note" x="178" y="61" text-anchor="middle">1</text>
  <text class="fig-note" x="220" y="61" text-anchor="middle">100</text>
  <text class="fig-note" x="178" y="83" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="83" text-anchor="middle">103</text>
  <text class="fig-note" x="178" y="105" text-anchor="middle">3</text>
  <text class="fig-note" x="220" y="105" text-anchor="middle">101</text>
  <text class="fig-note" x="178" y="127" text-anchor="middle">4</text>
  <text class="fig-note" x="220" y="127" text-anchor="middle">106</text>
  <path class="fig-line fig-focus" d="M248 57 C268 60 268 76 250 79" marker-end="url(#iid-rows-on)"/>
  <text class="fig-text" x="272" y="72">+3</text>
  <path class="fig-line fig-focus" d="M248 79 C268 82 268 98 250 101" marker-end="url(#iid-rows-on)"/>
  <text class="fig-text" x="272" y="94">-2</text>
  <path class="fig-line fig-focus" d="M248 101 C268 104 268 120 250 123" marker-end="url(#iid-rows-on)"/>
  <text class="fig-text" x="272" y="116">+5</text>
  <text class="fig-note" x="160" y="154">shuffle: changes lost</text>
</svg>
```

```html figure=iid-evidence
<svg viewBox="0 0 300 186" role="img" aria-label="Ranges of test scores for a model that gets 90 percent of all new rows right, on an axis from 50 to 100 percent. With 5 independent test rows the score lands between 60 and 100 percent; with 20 rows between 75 and 100; with 200 rows between 85.5 and 94; with 2,000 rows between 88.7 and 91.3. The ranges close in on 90 percent.">
  <style>.iid-evidence-true { stroke-dasharray: 3 3; }</style>
  <path class="fig-line fig-focus iid-evidence-true" d="M247.2 22 V144"/>
  <text class="fig-text" x="247.2" y="14" text-anchor="middle">true 90%</text>
  <path class="fig-line" d="M136.8 44 H284 M136.8 39 V49 M284 39 V49" data-value="40" data-dim="w"/>
  <text class="fig-note" x="8" y="48">5 rows: 60 to 100</text>
  <path class="fig-line" d="M192 74 H284 M192 69 V79 M284 69 V79" data-value="25" data-dim="w"/>
  <text class="fig-note" x="8" y="78">20 rows: 75 to 100</text>
  <path class="fig-line" d="M230.64 104 H261.92 M230.64 99 V109 M261.92 99 V109" data-value="8.5" data-dim="w"/>
  <text class="fig-note" x="8" y="108">200 rows: 85.5 to 94</text>
  <path class="fig-line" d="M242.42 134 H251.98 M242.42 129 V139 M251.98 129 V139" data-value="2.6" data-dim="w"/>
  <text class="fig-note" x="8" y="138">2,000 rows: 88.7 to 91.3</text>
  <path class="fig-line" d="M100 156 H284"/>
  <path class="fig-line" d="M100 156 V160"/>
  <text class="fig-note" x="100" y="172" text-anchor="middle">50</text>
  <path class="fig-line" d="M136.8 156 V160"/>
  <text class="fig-note" x="136.8" y="172" text-anchor="middle">60</text>
  <path class="fig-line" d="M173.6 156 V160"/>
  <text class="fig-note" x="173.6" y="172" text-anchor="middle">70</text>
  <path class="fig-line" d="M210.4 156 V160"/>
  <text class="fig-note" x="210.4" y="172" text-anchor="middle">80</text>
  <path class="fig-line" d="M247.2 156 V160"/>
  <text class="fig-note" x="247.2" y="172" text-anchor="middle">90</text>
  <path class="fig-line" d="M284 156 V160"/>
  <text class="fig-note" x="284" y="172" text-anchor="middle">100</text>
  <text class="fig-note" x="8" y="172">score %</text>
</svg>
```

```html figure=iid-time
<svg viewBox="0 0 300 304" role="img" aria-label="A share price over 16 days, going up and down between 101 and 112, drawn twice. Top, random split: test days 3, 7, 10 and 14 are scattered, and each has training days just before and after it with close prices. Bottom, split by time: days 1 to 12 are training and days 13 to 16, all later, are test; their prices are inside the range of the training days.">
  <style>.iid-time-train { fill: var(--muted); } .iid-time-test { fill: var(--accent); } .iid-time-cut { stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="18">random split</text>
  <path class="fig-line" d="M20 70 L37.33 58 L54.67 74 L72 62 L89.33 46 L106.67 54 L124 70 L141.33 82 L158.67 66 L176 50 L193.33 38 L210.67 54 L228 62 L245.33 74 L262.67 58 L280 66"/>
  <circle class="iid-time-train" cx="20" cy="70" r="2.5"/>
  <circle class="iid-time-train" cx="37.33" cy="58" r="2.5"/>
  <circle class="iid-time-test" cx="54.67" cy="74" r="4.5"/>
  <circle class="iid-time-train" cx="72" cy="62" r="2.5"/>
  <circle class="iid-time-train" cx="89.33" cy="46" r="2.5"/>
  <circle class="iid-time-train" cx="106.67" cy="54" r="2.5"/>
  <circle class="iid-time-test" cx="124" cy="70" r="4.5"/>
  <circle class="iid-time-train" cx="141.33" cy="82" r="2.5"/>
  <circle class="iid-time-train" cx="158.67" cy="66" r="2.5"/>
  <circle class="iid-time-test" cx="176" cy="50" r="4.5"/>
  <circle class="iid-time-train" cx="193.33" cy="38" r="2.5"/>
  <circle class="iid-time-train" cx="210.67" cy="54" r="2.5"/>
  <circle class="iid-time-train" cx="228" cy="62" r="2.5"/>
  <circle class="iid-time-test" cx="245.33" cy="74" r="4.5"/>
  <circle class="iid-time-train" cx="262.67" cy="58" r="2.5"/>
  <circle class="iid-time-train" cx="280" cy="66" r="2.5"/>
  <path class="fig-line" d="M20 102 H280"/>
  <path class="fig-line fig-focus" d="M54.67 102 V107"/>
  <path class="fig-line fig-focus" d="M124 102 V107"/>
  <path class="fig-line fig-focus" d="M176 102 V107"/>
  <path class="fig-line fig-focus" d="M245.33 102 V107"/>
  <text class="fig-text" x="8" y="192">split by time</text>
  <path class="fig-line" d="M20 244 L37.33 232 L54.67 248 L72 236 L89.33 220 L106.67 228 L124 244 L141.33 256 L158.67 240 L176 224 L193.33 212 L210.67 228 L228 236 L245.33 248 L262.67 232 L280 240"/>
  <circle class="iid-time-train" cx="20" cy="244" r="2.5"/>
  <circle class="iid-time-train" cx="37.33" cy="232" r="2.5"/>
  <circle class="iid-time-train" cx="54.67" cy="248" r="2.5"/>
  <circle class="iid-time-train" cx="72" cy="236" r="2.5"/>
  <circle class="iid-time-train" cx="89.33" cy="220" r="2.5"/>
  <circle class="iid-time-train" cx="106.67" cy="228" r="2.5"/>
  <circle class="iid-time-train" cx="124" cy="244" r="2.5"/>
  <circle class="iid-time-train" cx="141.33" cy="256" r="2.5"/>
  <circle class="iid-time-train" cx="158.67" cy="240" r="2.5"/>
  <circle class="iid-time-train" cx="176" cy="224" r="2.5"/>
  <circle class="iid-time-train" cx="193.33" cy="212" r="2.5"/>
  <circle class="iid-time-train" cx="210.67" cy="228" r="2.5"/>
  <circle class="iid-time-test" cx="228" cy="236" r="4.5"/>
  <circle class="iid-time-test" cx="245.33" cy="248" r="4.5"/>
  <circle class="iid-time-test" cx="262.67" cy="232" r="4.5"/>
  <circle class="iid-time-test" cx="280" cy="240" r="4.5"/>
  <path class="fig-line" d="M20 276 H280"/>
  <path class="fig-line fig-focus" d="M228 276 V281"/>
  <path class="fig-line fig-focus" d="M245.33 276 V281"/>
  <path class="fig-line fig-focus" d="M262.67 276 V281"/>
  <path class="fig-line fig-focus" d="M280 276 V281"/>
  <text class="fig-note" x="124" y="122" text-anchor="middle">test day</text>
  <text class="fig-note" x="8" y="138">each test day sits between</text>
  <text class="fig-note" x="8" y="152">training days of close price</text>
  <path class="fig-line iid-time-cut" d="M219.33 198 V276"/>
  <text class="fig-note" x="213.33" y="296" text-anchor="end">training: earlier</text>
  <text class="fig-note" x="225.33" y="296">test: later</text>
</svg>
```

```html figure=iid-split
<svg viewBox="0 0 300 184" role="img" aria-label="Ten patients, P1 to P10, with ten visits each, one square per visit; a filled square is a test row. Left, random split of rows: 20 squares filled, scattered, and 9 of the 10 patients have rows in both training and test; only P7 has none in test. Right, split by patient: all ten rows of P4 and of P8 are test, and every other patient is all training.">
  <style>.iid-split-row { fill: none; stroke: var(--muted); } .iid-split-test { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-text" x="90" y="18" text-anchor="middle">random split</text>
  <text class="fig-text" x="226" y="18" text-anchor="middle">by patient</text>
  <text class="fig-note" x="8" y="44.5">P1</text>
  <rect class="iid-split-test" x="36" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="36" width="9" height="9"/>
  <rect class="iid-split-test" x="69" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="36" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="36" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="36" width="9" height="9"/>
  <text class="fig-note" x="8" y="56.5">P2</text>
  <rect class="iid-split-row" x="36" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="48" width="9" height="9"/>
  <rect class="iid-split-test" x="91" y="48" width="9" height="9"/>
  <rect class="iid-split-test" x="102" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="48" width="9" height="9"/>
  <rect class="iid-split-test" x="135" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="48" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="48" width="9" height="9"/>
  <text class="fig-note" x="8" y="68.5">P3</text>
  <rect class="iid-split-row" x="36" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="60" width="9" height="9"/>
  <rect class="iid-split-test" x="69" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="60" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="60" width="9" height="9"/>
  <text class="fig-note" x="8" y="80.5">P4</text>
  <rect class="iid-split-row" x="36" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="102" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="124" y="72" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="172" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="183" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="194" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="205" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="216" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="227" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="238" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="249" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="260" y="72" width="9" height="9"/>
  <rect class="iid-split-test" x="271" y="72" width="9" height="9"/>
  <text class="fig-note" x="8" y="92.5">P5</text>
  <rect class="iid-split-row" x="36" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="47" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="80" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="84" width="9" height="9"/>
  <rect class="iid-split-test" x="124" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="84" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="84" width="9" height="9"/>
  <text class="fig-note" x="8" y="104.5">P6</text>
  <rect class="iid-split-row" x="36" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="96" width="9" height="9"/>
  <rect class="iid-split-test" x="113" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="96" width="9" height="9"/>
  <rect class="iid-split-test" x="135" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="96" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="96" width="9" height="9"/>
  <text class="fig-note" x="8" y="116.5">P7</text>
  <rect class="iid-split-row" x="36" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="108" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="108" width="9" height="9"/>
  <text class="fig-note" x="8" y="128.5">P8</text>
  <rect class="iid-split-test" x="36" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="120" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="172" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="183" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="194" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="205" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="216" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="227" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="238" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="249" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="260" y="120" width="9" height="9"/>
  <rect class="iid-split-test" x="271" y="120" width="9" height="9"/>
  <text class="fig-note" x="8" y="140.5">P9</text>
  <rect class="iid-split-row" x="36" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="69" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="132" width="9" height="9"/>
  <rect class="iid-split-test" x="124" y="132" width="9" height="9"/>
  <rect class="iid-split-test" x="135" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="132" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="132" width="9" height="9"/>
  <text class="fig-note" x="8" y="152.5">P10</text>
  <rect class="iid-split-row" x="36" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="47" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="58" y="144" width="9" height="9"/>
  <rect class="iid-split-test" x="69" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="80" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="91" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="102" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="113" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="124" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="135" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="172" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="183" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="194" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="205" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="216" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="227" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="238" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="249" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="260" y="144" width="9" height="9"/>
  <rect class="iid-split-row" x="271" y="144" width="9" height="9"/>
  <text class="fig-note" x="90" y="172" text-anchor="middle">9 of 10 on both sides</text>
  <text class="fig-note" x="226" y="172" text-anchor="middle">test patients new</text>
</svg>
```

```html figure=iid-shift
<svg viewBox="0 0 300 214" role="img" aria-label="A scale of tumour size from 10 to 22 mm, with the model's cut-off at 15 mm: below it says benign, above it says malignant. Three patients at hospital B, each measured on scanner A and scanner B. Patient 1, benign: 12 and 14 mm, called benign either way. Patient 2, benign: 14 mm on A, 16 mm on B, so B's size crosses the cut-off and the model calls it malignant, which is wrong. Patient 3, malignant: 18 and 20 mm, called malignant either way. Every benign tumour between 15 and 17 mm on scanner B is flagged.">
  <style>.iid-shift-ok { fill: var(--bg); stroke: var(--fg); } .iid-shift-bad { fill: var(--accent); stroke: var(--accent); } .iid-shift-link { stroke-dasharray: 2 2; }</style>
  <text class="fig-text" x="169.67" y="14" text-anchor="middle">15 mm</text>
  <text class="fig-note" x="163.67" y="32" text-anchor="end">says benign</text>
  <text class="fig-note" x="175.67" y="32">says malignant</text>
  <path class="fig-line fig-focus" d="M169.67 40 V120"/>
  <text class="fig-note" x="8" y="66">scanner A</text>
  <text class="fig-note" x="8" y="112">scanner B</text>
  <path class="fig-line iid-shift-link" d="M120.67 69 L153.33 101"/>
  <rect class="iid-shift-ok" x="116.67" y="58" width="8" height="8"/>
  <rect class="iid-shift-ok" x="149.33" y="104" width="8" height="8"/>
  <text class="fig-note" x="120.67" y="52" text-anchor="middle">1</text>
  <path class="fig-line iid-shift-link" d="M153.33 69 L186 101"/>
  <rect class="iid-shift-ok" x="149.33" y="58" width="8" height="8"/>
  <rect class="iid-shift-bad" x="182" y="104" width="8" height="8"/>
  <text class="fig-note" x="153.33" y="52" text-anchor="middle">2</text>
  <path class="fig-line iid-shift-link" d="M218.67 69 L251.33 101"/>
  <path class="iid-shift-ok" d="M218.67 57 L223.17 66 L214.17 66 z"/>
  <path class="iid-shift-ok" d="M251.33 103 L255.83 112 L246.83 112 z"/>
  <text class="fig-note" x="218.67" y="52" text-anchor="middle">3</text>
  <path class="fig-line fig-focus" d="M169.67 128 H202.33 M169.67 124 V132 M202.33 124 V132" data-value="2" data-dim="w"/>
  <text class="fig-text" x="186" y="146" text-anchor="middle">benign: flagged</text>
  <path class="fig-line" d="M88 168 H284"/>
  <path class="fig-line" d="M88 168 V172"/>
  <text class="fig-note" x="88" y="184" text-anchor="middle">10</text>
  <path class="fig-line" d="M120.67 168 V172"/>
  <text class="fig-note" x="120.67" y="184" text-anchor="middle">12</text>
  <path class="fig-line" d="M153.33 168 V172"/>
  <text class="fig-note" x="153.33" y="184" text-anchor="middle">14</text>
  <path class="fig-line" d="M186 168 V172"/>
  <text class="fig-note" x="186" y="184" text-anchor="middle">16</text>
  <path class="fig-line" d="M218.67 168 V172"/>
  <text class="fig-note" x="218.67" y="184" text-anchor="middle">18</text>
  <path class="fig-line" d="M251.33 168 V172"/>
  <text class="fig-note" x="251.33" y="184" text-anchor="middle">20</text>
  <path class="fig-line" d="M284 168 V172"/>
  <text class="fig-note" x="284" y="184" text-anchor="middle">22</text>
  <text class="fig-note" x="186" y="202" text-anchor="middle">measured size (mm)</text>
</svg>
```

```html figure=iid-genes
<svg viewBox="0 0 300 172" role="img" aria-label="Two scatter plots of the four patients, Gene 1 across from 0 to 10. Left: Gene 4, from 0 to 20, against Gene 1; the four dots lie close to a dashed line where Gene 4 is twice Gene 1. Right: Gene 2, from 0 to 8, against Gene 1; the dots follow no pattern.">
  <style>.iid-genes-dot { fill: var(--fg); } .iid-genes-twice { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M36 28 V124 H136"/>
  <text class="fig-note" x="30" y="32" text-anchor="end">20</text>
  <text class="fig-note" x="30" y="128" text-anchor="end">0</text>
  <text class="fig-note" x="136" y="140" text-anchor="middle">10</text>
  <text class="fig-text" x="36" y="16">Gene 4</text>
  <text class="fig-note" x="86" y="156" text-anchor="middle">Gene 1</text>
  <path class="fig-line fig-focus iid-genes-twice" d="M36 124 L136 28"/>
  <circle class="iid-genes-dot" cx="118" cy="46.72" r="3.5"/>
  <circle class="iid-genes-dot" cx="56" cy="103.84" r="3.5"/>
  <circle class="iid-genes-dot" cx="51" cy="109.6" r="3.5"/>
  <circle class="iid-genes-dot" cx="126" cy="36.16" r="3.5"/>
  <path class="fig-line" d="M184 28 V124 H284"/>
  <text class="fig-note" x="178" y="32" text-anchor="end">8</text>
  <text class="fig-note" x="178" y="128" text-anchor="end">0</text>
  <text class="fig-note" x="284" y="140" text-anchor="middle">10</text>
  <text class="fig-text" x="184" y="16">Gene 2</text>
  <text class="fig-note" x="234" y="156" text-anchor="middle">Gene 1</text>
  <circle class="iid-genes-dot" cx="266" cy="98.8" r="3.5"/>
  <circle class="iid-genes-dot" cx="204" cy="47.2" r="3.5"/>
  <circle class="iid-genes-dot" cx="199" cy="89.2" r="3.5"/>
  <circle class="iid-genes-dot" cx="274" cy="58" r="3.5"/>
</svg>
```

```html figure=iid-two-questions
<svg viewBox="0 0 300 188" role="img" aria-label="On the left, a box for one clinic's patients, with an arrow to each of four rows, P1 to P4: IID asks how the rows were produced, each patient drawn separately. On the right, the rows form a table with columns Gene 1 to Gene 4; the Gene 1 and Gene 4 columns are outlined and joined by an arc marked correlated, a relation between columns.">
  <defs>
    <marker id="iid-two-questions-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <rect class="fig-box" id="iid-two-questions-clinic" x="8" y="66" width="72" height="88" rx="4"/>
  <text class="fig-note" x="44" y="104" text-anchor="middle">clinic's</text>
  <text class="fig-note" x="44" y="118" text-anchor="middle">patients</text>
  <rect class="fig-box" x="120" y="44" width="172" height="110"/>
  <path class="fig-line" d="M120 66 H292 M120 88 H292 M120 110 H292 M120 132 H292 M148 44 V154 M184 44 V154 M220 44 V154 M256 44 V154"/>
  <text class="fig-note" x="166" y="59" text-anchor="middle">G1</text>
  <text class="fig-note" x="202" y="59" text-anchor="middle">G2</text>
  <text class="fig-note" x="238" y="59" text-anchor="middle">G3</text>
  <text class="fig-note" x="274" y="59" text-anchor="middle">G4</text>
  <text class="fig-note" x="134" y="81" text-anchor="middle">P1</text>
  <path class="fig-line" id="iid-two-questions-a0" d="M80 84 L120 77" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-note" x="134" y="103" text-anchor="middle">P2</text>
  <path class="fig-line" id="iid-two-questions-a1" d="M80 102 L120 99" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-note" x="134" y="125" text-anchor="middle">P3</text>
  <path class="fig-line" id="iid-two-questions-a2" d="M80 120 L120 121" marker-end="url(#iid-two-questions-arrow)"/>
  <text class="fig-note" x="134" y="147" text-anchor="middle">P4</text>
  <path class="fig-line" id="iid-two-questions-a3" d="M80 138 L120 143" marker-end="url(#iid-two-questions-arrow)"/>
  <rect class="fig-line fig-focus" x="148" y="44" width="36" height="110"/>
  <rect class="fig-line fig-focus" x="256" y="44" width="36" height="110"/>
  <path class="fig-line fig-focus" d="M166.0 44 C166.0 22 274.0 22 274.0 44"/>
  <text class="fig-text" x="220" y="14" text-anchor="middle">correlated</text>
  <text class="fig-text" x="8" y="176">drawn separately</text>
</svg>
```

```html figure=iid-point
<svg viewBox="0 0 300 172" role="img" aria-label="A table of three rows, A, B and C, with columns cm and kg: A 160 and 55, B 175 and 80, C 185 and 66. Beside it, cm is the horizontal axis and kg the vertical axis, and each row is a dot at its two values. The cm column is outlined, and so is the cm axis it becomes; row B is outlined, and so is the dot it becomes, at 175 cm and 80 kg.">
  <style>.iid-point-dot { fill: var(--muted); } .iid-point-on { fill: var(--accent); }</style>
  <rect class="fig-box" x="8" y="40" width="104" height="88"/>
  <path class="fig-line" d="M8 62 H112 M8 84 H112 M8 106 H112 M32 40 V128 M72 40 V128"/>
  <rect class="fig-line fig-focus" x="32" y="40" width="40" height="88"/>
  <rect class="fig-line fig-focus" x="8" y="84" width="104" height="22"/>
  <text class="fig-note" x="52" y="55" text-anchor="middle">cm</text>
  <text class="fig-note" x="92" y="55" text-anchor="middle">kg</text>
  <text class="fig-note" x="20" y="77" text-anchor="middle">A</text>
  <text class="fig-note" x="52" y="77" text-anchor="middle">160</text>
  <text class="fig-note" x="92" y="77" text-anchor="middle">55</text>
  <text class="fig-note" x="20" y="99" text-anchor="middle">B</text>
  <text class="fig-note" x="52" y="99" text-anchor="middle">175</text>
  <text class="fig-note" x="92" y="99" text-anchor="middle">80</text>
  <text class="fig-note" x="20" y="121" text-anchor="middle">C</text>
  <text class="fig-note" x="52" y="121" text-anchor="middle">185</text>
  <text class="fig-note" x="92" y="121" text-anchor="middle">66</text>
  <text class="fig-text" x="52" y="30" text-anchor="middle">a column</text>
  <text class="fig-text" x="118" y="99">a row</text>
  <path class="fig-line" d="M168 32 V124"/>
  <path class="fig-line fig-focus" d="M168 124 H284"/>
  <text class="fig-note" x="162" y="36" text-anchor="end">90</text>
  <text class="fig-note" x="162" y="128" text-anchor="end">50</text>
  <text class="fig-note" x="168" y="140" text-anchor="middle">150</text>
  <text class="fig-note" x="284" y="140" text-anchor="middle">190</text>
  <text class="fig-text" x="226" y="158" text-anchor="middle">cm: an axis</text>
  <text class="fig-note" x="168" y="20" text-anchor="middle">kg</text>
  <circle class="iid-point-dot" cx="197" cy="112.5" r="4"/>
  <text class="fig-note" x="205" y="116.5">A</text>
  <circle class="iid-point-on" cx="240.5" cy="55" r="4"/>
  <text class="fig-text" x="240.5" y="45" text-anchor="middle">B: a point</text>
  <circle class="iid-point-dot" cx="269.5" cy="87.2" r="4"/>
  <text class="fig-note" x="277.5" y="91.2">C</text>
</svg>
```

