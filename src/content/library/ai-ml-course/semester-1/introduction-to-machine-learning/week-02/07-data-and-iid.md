---
title: "Data, and what IID means"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What IID means, why it matters for testing a model, and what to do when real data breaks it."
---

## The question behind every test score

A student model got [184 of 200 kept-apart students right, 92 percent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). Does that say how the model will do on next year's students?

It does, when the data is **IID**: independent and identically distributed. That means two things at once: the rows do not depend on one another, and every row, including new ones met after training, comes from the same distribution (the same chances for each possible value).

The score can also carry over without full IID, as long as the split is chosen so that the test rows relate to the training rows the way new rows will. The rest of this post is about what that means in practice.

```figure
iid-draws
One distribution D, with arrows to training rows, test rows, and new rows met later. Each row is drawn separately. The number of dots in each box means nothing.
```

## Why the data comes first

A model can be no better than its data. A learning algorithm finds only what its data shows, expects the data in a certain form, and assumes things about how it was produced.

When a well-tested library algorithm gives poor results, the cause is usually in the data. Three usual causes: the data was not cleaned, it is not in the form the algorithm expects, or it breaks an assumption the algorithm relies on. Trying one algorithm after another seldom helps then, because each one meets the same problem.

Before choosing an algorithm, find out what the data records, what form it takes, and whether it meets the algorithm's assumptions. Preparing data for an algorithm is called **pre-processing**, also called data wrangling ([covered in full later](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)).

Nearly every method in this subject, and the usual way of testing, assumes IID. That makes IID among the first things to check. When it fails, a model can score well in testing and badly in use.

## What a distribution is

IID describes the rows of a table: how they were produced, how they relate to one another, and how they relate to rows met later. It is built on two ideas from probability: distribution and independence.

A **distribution** tells you which values a random quantity can take and how likely each one is.

```figure
iid-dist
Two distributions on one scale. A fair die: six equal bars at one sixth each. Adults' weights in a city, in a rough made-up shape: most near the average, fewer far from it, with a longer tail on the heavy side.
```

A die can land on six faces, each equally likely. Adults' weights spread from light to heavy, with most near the middle. Both are distributions, just with different shapes.

For a table, the random quantity is a whole row. Its distribution is how likely each combination of feature values and label is, among all the cases the rows could come from, such as all patients a clinic sees. That set of all cases is the [population](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). Nobody knows the population's distribution exactly. The rows in hand are draws from it, and learning works from those draws.

## Independence

A die's first roll was a 6. What is the chance that the second roll is also a 6?

```figure
iid-dice
The 36 equally likely pairs of two rolls. The column where the first roll is 6 has 6 cells. One of those 6 is both-6. So after a first 6, the chance of a 6 is still 1 in 6.
```

The grid shows all 36 pairs. Once the first roll is a 6, only the 6 cells in that column are possible, and exactly one of them is a second 6. The chance is still 1 in 6, the same as without knowing the first roll.

Two random quantities are **independent** when knowing the value of one does not change the chances for the other. For independent events, the chance that both happen is the product of their separate chances, where $P(A)$ is the chance that event $A$ happens:

$$
P(A \text{ and } B) = P(A) \times P(B)
$$

Two sixes: $1/6 \times 1/6 = 1/36$, which matches the one filled cell out of 36. For much more on [independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), see the probability notes.

## IID, exactly

Data is IID when its rows behave like rolls of one die:

- **Independent.** Each row was produced separately. Knowing the values in one row does not change the chances for the values in any other row.
- **Identically distributed.** Every row comes from the same distribution, whether used for training, for testing, or met in use.

In symbols, row $i$ is the pair $(x_i, y_i)$, its features and its label. $n$ rows are IID when they are all independent draws from one distribution $D$:

$$
\begin{aligned}
&(x_1, y_1),\ \ldots,\ (x_n, y_n) \\
&\quad \overset{\text{iid}}{\sim} D
\end{aligned}
$$

Here $D$ is the distribution of whole rows, $\sim$ is read "is drawn from", and the letters above it say the draws are independent and all from that one $D$.

Because each row is an independent draw from the same distribution, the chance of the whole table is the product of each row's chance. The product comes from independence. The same $P$ in every factor, given by $D$, comes from the rows being identically distributed:

$$
\begin{aligned}
&P\big((x_1, y_1), \ldots, (x_n, y_n)\big) \\
&\quad = P(x_1, y_1) \times \cdots \\
&\qquad \times P(x_n, y_n)
\end{aligned}
$$

If the rows depended on one another, the product would need factors such as $P(x_2, y_2 \mid x_1, y_1)$, the chance of row 2 given row 1, where the bar is read "given". The simple product would then be wrong.

One thing to note for later: for measured values such as weight, any single exact value has chance 0. The same product is then written with densities, the height of the distribution's curve, in place of chances. The structure stays the same.

## The shuffle test

Which of these two tables can you shuffle without losing anything?

```figure
iid-rows
Left, one row per patient, with age and weight. Right, a share price on days 1 to 4, with arrows showing each day's change from the one before.
```

The patient table: order means nothing, and shuffling loses nothing. Each patient was drawn from the clinic independently of the others.

The price table: each price equals the previous day's price plus a change (+3, then -2, then +5). One row says a great deal about the next. Shuffling the rows destroys the changes and the information they carry.

## What IID does not ask

The rows need not look alike. Two patients of one clinic can differ greatly in age and weight. What they share is the process that produced them: the same chances for every value.

The distribution can have any shape: the bell curve of the [normal distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), a lopsided curve, one with no name. It only has to be the same for every row.

The columns need not share a scale. Income in lakhs of rupees beside age below 100 can be IID. Bringing columns to similar ranges is called [**feature scaling**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), and it is a separate step, not part of what IID requires.

Features within a row may be related to each other. A tall patient tends to weigh more, and the table is still IID. Independence is between rows. $D$ describes how a row's features vary together.

## Why a test score needs IID data

The [test set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) is a set of rows kept apart from training, used at the end to measure the model. Its score is an estimate of how the model will do on new rows. The 92 percent carries over to next year when three conditions hold, each one part of IID:

1. **Test rows from the same distribution as new rows.** Otherwise the score measures the model on a different problem from the one it will face.
2. **Test rows independent of training rows.** A copy or near-copy of a training row only checks whether the model remembers that row. It says nothing about new rows.
3. **Test rows independent of one another.** Each test row is then a separate piece of evidence.

The reason for the third condition is how averages behave. Accuracy is an average: 1 for each row the model gets right, 0 for each row it gets wrong. The [**law of large numbers**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) says that an average over independent draws from one distribution tends to come closer to the true average as more draws are taken.

Suppose a model truly gets 90 percent of all new rows right. How far can its score on 20 test rows stray from 90 percent?

```figure
iid-evidence
Ranges that hold the test score in at least 95 of 100 random test sets, for a model whose true score is 90 percent and whose test rows are independent. With 5 rows the range is 60 to 100 percent; with 2,000 rows it narrows to 88.7 to 91.3 percent.
```

In at least 95 of 100 random test sets, 20 test rows put the score between 75 and 100 percent. With only 5 rows it can land anywhere from 60 to 100. With 200 rows the range tightens to about 85.5 to 94. And with 2,000 rows it closes in to 88.7 to 91.3. More independent rows, more precision.

But 200 rows from five patients give far less evidence than 200 rows from 200 patients. One patient's rows repeat much of the same information. If they were exact copies, they would be worth no more than five rows.

## Data that is not IID

Real data breaks IID in a few common ways. Each one makes the test score look better than the model will do in use, or measures a different problem from the one the model will face.

### Rows in time order

```figure
iid-time
One share price over 16 days, split two ways. Top, random split: test days are scattered, each sitting between training days of close price. Bottom, split by time: days 1 to 12 are training, days 13 to 16 are test.
```

In a random split, most test days have training rows the day before and after, with close values. The model can nearly copy a neighbour, so the test score usually comes out too high.

In use, the model predicts days after all the days it has seen. The usual practice is to train on an earlier period and test on the period after it. Data in time order is a **time series**, and later subjects teach methods made for it.

### Many rows from one case

A study records ten visits for each of 100 patients. A patient's ten rows are much alike: same age, nearly the same weight, same history. They are not independent.

If you split rows at random, sending each to the test set with chance 0.2 separately, how many of ten patients end up with rows on both sides of the split?

```figure
iid-split
Ten of the patients, one square per visit; a filled square is a test row. Left, random split: 9 of 10 patients have rows on both sides. Right, split by patient: all rows of two patients go to test, and those patients are entirely new to the model.
```

The chance that all ten of a patient's rows stay in training is $0.8^{10} \approx 0.11$. The chance that all ten go to test is $0.2^{10} \approx 0.0000001$. So the chance of rows on both sides is $1 - 0.11 - 0.0000001$, about 0.89. On average, 89 percent of patients will have rows on both sides.

The effect: the model can score well by recognising a patient from values that stay the same between visits, then repeating the label it saw for that patient in training. It fails on a new patient, so it performs worse in use than its test score suggested.

The fix, when the model will meet new patients: split by patient, putting all of a patient's rows on one side. Test rows then stand to training rows as a new patient's rows will. Even so, the same patient's rows inside the test set are still alike, so the evidence is closer to the number of test patients than to the number of test rows.

The same applies to any group of alike rows: one customer's payments, one machine's readings.

### Rows from another place or time

Hospital A found that tumours under 15 mm were nearly always benign. The model learned a [threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), a cut-off on one feature: above 15 mm, say malignant. It scored well at hospital A.

Hospital B's scanner measures every tumour 2 mm larger than A's scanner would. Three of B's patients had these sizes on A's scanner: patient 1 at 12 mm (benign), patient 2 at 14 mm (benign), patient 3 at 18 mm (malignant). Which does the model get wrong when it sees B's measurements?

```figure
iid-shift
Three patients measured on both scanners: triangles are malignant, squares benign, and the filled square is the wrong call. Patient 2, benign at 14 mm on scanner A, reads 16 mm on scanner B and crosses the 15 mm cut-off. The model wrongly calls it malignant. Every benign tumour between 15 and 17 mm on scanner B is flagged.
```

Patient 2 reads 14 mm on A's scanner but 16 mm on B's, crossing the 15 mm cut-off. The model calls it malignant, which is wrong. Every benign tumour that B puts between 15 and 17 mm (13 to 15 mm on A's scale) will be flagged.

The model did not change. The rows changed. B's sizes come from a different distribution, so the rows are not identically distributed. A's test score cannot be relied on for B: no row from B was in the test set.

If you work with databases, compare this to a query plan timed on a staging database: it can be the wrong plan in production, when the data there is spread differently. The optimizer picks its plan from how the values are distributed.

A [biased sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), where the training set is drawn from only part of the population the model will serve, breaks the same part of IID. Time can too: when patterns change after training, new rows come from a different distribution. That is [concept drift, and retraining keeps up with it](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/).

### Choosing the split

Few real data sets are exactly IID. One hospital's patients are not a random draw from all people. The world changes. IID is a working assumption.

The work is to know where a data set breaks it, then split so that test rows relate to training rows the way new rows will:

- The model will meet new patients: put new patients in the test set.
- It will be used in the future: test on a later period.
- It will be used at another hospital: test on that hospital's data.

Splits can be combined. If the model will be used in the future on new customers, split by customer and test on a later period.

When there is no data at all from the place of use, such as another country, no split of existing data can speak for it. Collect some data from there before trusting the model, and watch the model once it is in use.

## Two genes that move together

A gene's expression level measures how active the gene is in a tissue sample: roughly, how much of its product the cells are making. Sequencing gives one expression level for each of [thousands of genes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/). In a lung cancer study, one row per patient, one column per gene, the table looks like this:

| | G1 | G2 | G3 | G4 |
| --- | --- | --- | --- | --- |
| P1 | 8.2 | 2.1 | 7.5 | 16.1 |
| P2 | 2.0 | 6.4 | 6.8 | 4.2 |
| P3 | 1.5 | 2.9 | 2.2 | 3.0 |
| P4 | 9.0 | 5.5 | 1.9 | 18.3 |

Which two genes rise and fall together, and what number links them?

```figure
iid-genes
Left, Gene 4 against Gene 1: dots lie close to a dashed line where Gene 4 is twice Gene 1. Right, Gene 2 against Gene 1: no pattern.
```

Gene 4 is close to twice Gene 1 in every row. Gene 1 and Gene 4 are strongly [**correlated**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): they tend to rise and fall together. Gene 2 and Gene 3 show no pattern with Gene 1.

Four patients show the idea only. With so few rows, two columns can line up by chance. A real study checks the relationship over many patients.

When Gene 1 is known, Gene 4 can be worked out to within a small error. Gene 4 adds almost nothing: it is a [**redundant feature**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), like body mass index beside height and weight (that link also explains why fewer redundant features make a better model). Which to keep depends on the question:

- Predicting lung cancer from a gene signature (the pattern of expression levels across a set of genes): one of the two is usually enough.
- Studying co-expression (which genes are switched on together): keep both, because the pair moving together is exactly what the study looks for.

Dropping one makes the wide table smaller and faster to train on. It also avoids [**multicollinearity**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/): near copies among the features make the weights unreliable in a model that gives each feature a weight, such as linear regression.

```figure
iid-two-questions
Left, patients drawn separately from one clinic's population: IID is about the rows. Right, Gene 1 and Gene 4 columns outlined and joined by an arc marked correlated: correlation is about the columns.
```

The gene table can be IID, when P1 to P4 are unrelated patients of one clinic, and Gene 1 and Gene 4 are almost perfectly correlated at the same time. A table with unrelated columns still fails IID when one patient appears in it ten times. And dropping Gene 4 removes redundancy but makes the rows no more and no less IID than before.

## Kinds of data

Machine learning works with many kinds of data, each with its own way of being turned into something a model can learn from.

| Kind | What it is |
| --- | --- |
| Text | Words in order: articles, clinical notes, social media posts, handwritten notes |
| Images | A grid of pixels: X-rays, MRI and PET scans, satellite images, photographs |
| Audio | Sound measured many times a second: speech, heartbeats, music, environmental noise |

| Kind | What it is |
| --- | --- |
| Video | Images in sequence, usually with sound: films, endoscopies (a camera passed inside the body), sports replays |
| Time series, or temporal data | One quantity measured again and again in time order: share prices, sensor readings, a heart rate read every second |
| Sequences, such as genomic data | Items in order without times: DNA and RNA as strings of letters |

| Kind | What it is |
| --- | --- |
| Graphs, or networks | Things (nodes) and their links (edges): friends for recommendations, papers citing papers, genes acting on each other |
| Spatial data | Positions in space: 3D scans, point clouds from LiDAR (a laser scanner that measures distances), molecules |
| Structured | A table with fixed columns: sales records, patient records, students' marks |

This subject works with structured data. Many other kinds can be [turned into a table first](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): shop baskets into 0s and 1s, documents into word counts, a DNA sequence into one value per gene. Raw text, images, audio, and video need their own methods, covered in later subjects such as natural language processing and computer vision.

Some kinds break independence by their nature. In a time series, each reading usually depends on the ones before it. In DNA or a sentence, the order of the letters or words carries the meaning. In a graph, the links are the information. Because the parts are not independent, methods that use the order or the links are needed.

One thing to watch: independent patient records that happen to carry a date are not a time series. What matters is whether the rows depend on one another, not whether a date column exists.

## More names for rows and columns

The [main names](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) are row (sample, record, observation) and column (feature, attribute). Other names mean the same two things. The choice depends mostly on the writer's field.

In data mining, a data set is a collection of objects and their attributes. An **attribute** is a property or characteristic of an object, such as a person's eye colour. Here is part of a classic data-mining table, with taxable income in thousands:

| Tid | Income | Cheat |
| --- | --- | --- |
| 1 | 125K | No |
| 2 | 100K | No |
| 3 | 70K | No |
| 4 | 120K | No |
| 5 | 95K | Yes |

Two more features were left out to fit a phone: Refund (yes or no) and Marital Status (single, married, divorced). Row 1 in full: refund yes, single, 125K, cheat no. Each row is one person's record (the object). Refund, marital status, and taxable income are features. Cheat is the label. Tid is an identifier that only names the row.

Other names for a column:

| Also called | Where |
| --- | --- |
| Attribute, characteristic | Data mining, databases |
| Variable | Statistics: varies from row to row, as in $X$ and $Y$ |
| Field | Databases, programming: a field of a record |

| Also called | Where |
| --- | --- |
| Dimension | Geometry: one axis of a space |
| Measurement | Sciences: one quantity measured |

Other names for a row:

| Also called | Where |
| --- | --- |
| Sample | Machine learning; medical data, where a row is often one patient |
| Record | Databases, transactions |
| Observation | Statistics, measuring sciences such as climate data |

| Also called | Where |
| --- | --- |
| Tuple | Relational databases, where a table is a set of tuples; Python |
| Entity, object | Data modelling: the thing a row describes |
| Instance, case | Machine learning, statistics: one example |
| Data point, point | Plots, geometry: the row drawn as a point |

The last name, data point, comes from a picture. Each numeric column becomes an axis, and each row becomes a point placed at its values on those axes.

```figure
iid-point
A table of three rows with columns cm and kg. Beside it, cm is the horizontal axis and kg the vertical axis, and row B becomes a dot at 175 cm and 80 kg.
```

Three numeric features give a space of three axes. A gene table with 20,000 columns gives a space of 20,000 dimensions. [Clustering measures distances between rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) as points in this picture.

The name "instance" gives [instance-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) its name: it keeps the training rows and compares new rows with them.

Two words have other meanings that can cause confusion:

- **Parameter.** Some texts use it for a column. In this course it always means a number the model learns, such as a [weight](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), never a column.
- **Sample.** In statistics, the whole set of rows drawn from a population, as in "[biased sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)". In machine learning, each row.

A column is also described by the kind of value it holds: a category, a count, a measurement. That decides what can be done with it, such as whether an average makes sense. The [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) covers this in detail.

## Symbols

| Symbol | How to say it |
| --- | --- |
| $P(A)$ | "P of A": the chance that event $A$ happens |
| $P(A \mid B)$ | "P of A given B": the chance of $A$ once $B$ is known |
| $(x_i, y_i)$ | "x i, y i": row $i$, its features and its label |
| $n$ | "n": the number of rows |
| $D$ | "D": the distribution whole rows are drawn from |
| $\sim$ | "is drawn from"; with iid above it, independent draws all from one distribution |

## What to remember

- **IID:** rows independent of one another, all from one distribution, training, test, and new rows alike.
- A test score holds for new rows when test rows share their distribution, are independent of the training rows and of each other, or when the split makes test rows relate to training rows as new rows will.
- Time order, many rows from one case, and another place or time each break IID. Split by time, by group, or by place.
- The distribution can have any shape. Rows need not look alike. Columns need not share a scale.
- Correlation is about columns: one of two strongly correlated columns can usually go. IID is about rows.
- Data comes as text, images, audio, video, time series, sequences, graphs, spatial data, and tables. This subject uses tables.
- Column = attribute, variable, field, dimension, measurement. Row = record, observation, tuple, entity, object, instance, data point.

## Test yourself

1. A model to spot faults in a factory machine is trained on last year's sensor readings (one row per minute), tested on a random fifth of the same year's minutes, and used on the machine next year. Which parts of IID are at risk, and how should you test instead?

2. A study collects 20 heart-rate readings from each of 50 patients: 1,000 rows, split at random, each to test with chance 0.2. About what share of patients have readings on both sides? What split would you use instead?

3. A table has two columns for the same day's temperature: Celsius and Fahrenheit. Is the data IID? Is anything wrong with the columns?

4. Why can a column be called a dimension and a row a data point?

5. Sketch three patients with three visits each, split at random and by patient. Which split's score holds for new patients?

> **Answers.**
>
> 1. Both parts are at risk. Neighbouring minutes are nearly the same, so a random split puts near-copies of test rows in training, making the score too high: the rows are not independent. The machine wears and conditions change, so next year's readings may come from a different distribution: they may not be identically distributed. Train on earlier months, test on the latest months, and keep checking once in use.
>
> 2. The chance all 20 of a patient's rows stay in training is $0.8^{20} \approx 0.012$. The chance all 20 go to test is too small to matter. So about $1 - 0.012 = 0.988$: roughly 99 percent of patients have readings on both sides. Split by patient instead, for example 40 patients for training and 10 for testing.
>
> 3. The columns alone cannot tell you. IID depends on how the rows were collected. If the rows are consecutive days, the data is not independent, because one day's temperature is close to the next day's. The two columns are perfectly correlated ($F = 1.8\,C + 32$), so one is redundant and can be dropped.
>
> 4. Each column can be an axis of a space. A row has one value on each axis, which places it at one point in that space.
>
> 5. With a random split (each row to test with chance 0.2), about half the patients have rows on both sides: $1 - 0.8^3 - 0.2^3 = 0.48$, so they can be recognised from training. With a split by patient, test patients are entirely new, as new patients will be. The by-patient split's score holds for new patients.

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
