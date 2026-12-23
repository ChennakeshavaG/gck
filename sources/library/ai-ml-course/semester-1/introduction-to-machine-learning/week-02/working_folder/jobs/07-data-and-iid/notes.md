# Facts for "Data, and what IID means"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". All data made-up. Model, feature, label, row, training, test set, accuracy, threshold, correlation are already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- the student model, 184 of 200 right; main names for rows and columns; the normal distribution, first mention: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- correlation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- population, biased sample: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- threshold on tumour size, redundant feature, body mass index: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- distance between rows drawn as points: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- concept drift, retraining: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- instance-based learning, parameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- test set, why it is kept apart: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- types of attribute, the next post: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- gene tables with thousands of columns; turning baskets, documents, DNA into tables: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- pre-processing in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- feature scaling in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- multicollinearity: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/
- law of large numbers in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/

## What problem this solves. Figure `iid-draws`
- student model (link): 184 of 200 kept-apart students right = 92 percent. does that say how it will do on next year's students?
- yes when the data is **IID** = independent and identically distributed:
  - rows do not depend on one another
  - every row, new ones met after training included, comes from the same distribution (same chances for each possible value)
- the score can also carry over without full IID: when the split is chosen so that test rows relate to training rows the way new rows will
- `iid-draws`: one distribution D, arrows = "drawn from", to training rows, test rows, new rows met later. each row drawn separately. test: 92% right. new rows: 92% in use too? number of dots in each box means nothing

## Why the data comes first
- a model can be no better than its data. a learning algorithm: finds only what its data shows. expects the data in a certain form. assumes things about how it was produced
- well-tested library algorithm, poor results: cause usually in the data. three usual causes: not cleaned, not in the expected form, breaks an assumption
- trying one algorithm after another seldom helps then: each meets the same problem
- before choosing an algorithm, find out: what the data records, what form it takes, whether it meets the algorithm's assumptions
- preparing data = **pre-processing**, also data wrangling (link)
- nearly every method in this subject, and the usual way of testing, assumes IID. so among the first things to check. when it fails: a model can score well in testing, badly in use

## A distribution. Figure `iid-dist`
- IID describes the rows of a table: how they were produced, how they relate to one another, how they relate to rows met later
- built on two ideas from probability: distribution, independence
- **distribution**: which values a random quantity can take, how likely each one is
- `iid-dist`: two distributions, one scale. fair die: six equal bars, 1/6 each. adults' weights in a city, rough made-up shape: most near the average, fewer far from it, longer tail on the heavy side
- for a table: random quantity = a whole row. its distribution = how likely each combination of feature values and label is, among all cases the rows could come from, such as all patients a clinic sees = the **population** (link)
- nobody knows that distribution exactly. rows in hand = draws from it. learning works from the draws

## Independence. Figure `iid-dice`
- question for the reader, before `iid-dice`: a die's first roll was a 6. chance of a second 6?
- `iid-dice`: 36 equally likely pairs of two rolls. outlined column = first roll is 6, 6 cells. filled cell = both 6. so 1 in 6 after a first 6, same as with no first roll. both 6: 1 pair in 36
- two random quantities **independent**: knowing the value of one does not change the chances for the other
- independent events: chance that both happen = product of their chances. $P(A)$ = chance that event $A$ happens

$$
P(A \text{ and } B) = P(A) \times P(B)
$$

- two sixes: $1/6 \times 1/6 = 1/36$, the one filled cell. more on independent events (link)

## IID, exactly
- data is IID when its rows behave like rolls of one die:
  - **independent**: each row produced separately. knowing the values in one row does not change the chances for the values in any other row
  - **identically distributed**: every row from the same distribution, whether used for training, for testing, or met in use
- in symbols: row $i$ = the pair $(x_i, y_i)$, features and label. $n$ rows are IID when

$$
\begin{aligned}
&(x_1, y_1),\ \ldots,\ (x_n, y_n) \\
&\quad \overset{\text{iid}}{\sim} D
\end{aligned}
$$

- $D$ = the distribution of whole rows. $\sim$ read "is drawn from". letters above it: draws independent, all from that one $D$
- so chance of the whole table = product of its rows' chances. the product comes from independence. the same $P$ in every factor, given by $D$, comes from identically distributed

$$
\begin{aligned}
&P\big((x_1, y_1), \ldots, (x_n, y_n)\big) \\
&\quad = P(x_1, y_1) \times \cdots \\
&\qquad \times P(x_n, y_n)
\end{aligned}
$$

- rows that depend on one another: would need factors such as $P(x_2, y_2 \mid x_1, y_1)$, chance of row 2 given row 1. bar read "given". the simple product is then wrong
- deeper: for measured values such as weight, any one exact value has chance 0. the same product is then written with densities, the height of the distribution's curve, in place of chances

## Two tables to shuffle. Figure `iid-rows`
- question for the reader, before `iid-rows`: which of the two tables can be shuffled without losing anything?
- `iid-rows`: left, one row per patient, age and kg, patients chosen one at a time from a clinic: usual picture of IID rows. right, share price on days 1 to 4: 100, 103, 101, 106. changes +3, -2, +5. each price = day before's price plus a change, so one row says a great deal about the next
- patients: order means nothing, shuffling loses nothing. prices: order holds information, shuffling destroys it

## What IID does not ask
- rows need not look alike. two patients of one clinic can differ greatly in age and weight. shared: the process that produced them, the same chances for every value
- distribution can have any shape: the bell curve of the normal distribution (link), a lopsided curve, one with no name. only has to be the same for every row
- columns need not share a scale. income in lakhs of rupees beside age below 100 can be IID. bringing columns to similar ranges = **feature scaling**, a separate step (link)
- features within a row may be related. a tall patient tends to weigh more, table still IID. independence is between rows. $D$ describes how a row's features vary together

## Why a test score needs IID data. Figure `iid-evidence`
- test set = rows kept apart from training, used at the end to measure the model (link). its score = an estimate of how the model will do on new rows
- the 92 percent carries over to next year when three conditions hold, each part of IID:
  1. test rows from the same distribution as the new rows. otherwise: measures the model on a different problem from the one it will face
  2. test rows independent of the training rows. a copy or near copy of a training row only checks whether the model remembers that row, says nothing about new rows
  3. test rows independent of one another. then each is a separate piece of evidence
- reason for the third: how averages behave. accuracy = an average: 1 for each row right, 0 for each row wrong
- **law of large numbers**: an average over independent draws from one distribution tends to come closer to the true average as more draws are taken (link)
- question for the reader, before `iid-evidence`: model truly right on 90 percent of all new rows. how far can its score on 20 test rows stray?
- `iid-evidence`: range holding the score in at least 95 of 100 random test sets, true score 90 percent, independent test rows. 5 rows: 60 to 100. 20 rows: 75 to 100. 200 rows: 85.5 to 94. 2,000 rows: 88.7 to 91.3
- 200 rows from five patients: far less evidence than 200 rows from 200 patients. one patient's rows repeat much of the same information. if exact copies: worth no more than five rows

## Data that is not IID
- real data breaks IID in a few common ways. each makes the test score look better than the model will do in use, or measure a different problem

### Rows in time order. Figure `iid-time`
- `iid-time`: one share price, 16 days, split two ways. larger marks = test days. random split: test days 3, 7, 10, 14 scattered, each between training days of close price. split by time: days 1 to 12 training, days 13 to 16 test, as in use
- random split: most test days have training rows the day before and after, with close values. so the test score usually comes out too high
- in use: predicts days after all the days it has seen. usual practice: train on an earlier period, test on the period after it
- data in time order = a **time series**. later subjects teach methods made for it

### Many rows from one case. Figure `iid-split`
- study: ten visits for each of 100 patients. a patient's ten rows much alike: same age, nearly the same weight, same history. so not independent
- random split of rows: each row to the test set with chance 0.2, separately
- question for the reader, before `iid-split`: of ten patients, how many end up with rows on both sides?
- `iid-split`: ten of the patients, one square per visit, filled = test row. in this random split 9 of 10 have rows on both sides, P7 has none in test. split by patient: all rows of P4 and P8 are test, those patients are new to the model
- chance all ten of a patient's rows stay in training: $0.8^{10} \approx 0.11$. all go to test: $0.2^{10} \approx 0.0000001$. so rows on both sides: $1 - 0.11 - 0.0000001$, about 0.89. on average 89 percent of patients
- effect: model can score well by recognising the patient from values that stay the same between visits, repeating the label seen for that patient in training. fails on a new patient. so worse in use than its test score says
- fix, when the model will meet new patients: split by patient, all of a patient's rows on one side. test rows then stand to training rows as a new patient's rows will
- the same patient's rows inside the test set are still alike, so evidence is still closer to the number of test patients than to the number of test rows
- same for any group of alike rows: one customer's payments, one machine's readings

### Rows from another place or time. Figure `iid-shift`
- hospital A: tumours under 15 mm nearly always benign. model learned a threshold, a cut-off value on one feature (link): above 15 mm says malignant. scored well at A
- hospital B's scanner measures every tumour 2 mm larger than A's would
- question for the reader, before `iid-shift`: B's three patients, sizes on A's scanner 12 mm benign, 14 mm benign, 18 mm malignant. which does the model get wrong at B?
- `iid-shift`: each patient measured on both scanners, dotted line joins the two sizes. triangles malignant, squares benign, filled square = wrong call. patient 1: 12 and 14, called benign. patient 2: 14 and 16, crosses the cut-off, wrongly called malignant. patient 3: 18 and 20, called malignant. marked range: benign tumours that B puts between 15 and 17 mm, all flagged
- same range on A's scanner: between 13 and 15 mm
- model unchanged, the rows changed. B's sizes come from a different distribution: rows not identically distributed. A's test score cannot be relied on for B: no row from B was in the test set
- software comparison: a query plan timed on a staging database can be the wrong plan in production, when the data there is spread differently. the optimizer picks its plan from how the values are distributed
- biased sample = training set drawn from only part of the population the model will serve (link). breaks the same part of IID
- time too: patterns change after training, new rows come from a different distribution = concept drift. retraining keeps up with it (link)

### Choosing the split
- few real data sets are exactly IID. one hospital's patients are not a random draw from all people. the world changes. IID = a working assumption
- the work: know where a data set breaks it. split so that test rows relate to training rows the way new rows will
  - model will meet new patients: new patients in the test set
  - used in the future: a later period
  - used at another hospital: that hospital's data
- splits can be combined. used in the future on new customers: split by customer, test on a later period
- no data at all from the place of use, such as another country: no split of existing data can speak for it. collect some data from there before trusting the model. watch the model once in use

## Two genes that move together. Figures `iid-genes`, `iid-two-questions`
- gene's expression level = how active the gene is in a tissue sample: roughly, how much of its product the cells are making. sequencing gives one for each of thousands of genes
- lung cancer study: one row per patient, one column per gene (link)
- question for the reader, before the answer: which two genes rise and fall together, and what number links them?
- table, G1 to G4 = Gene 1 to Gene 4. keep all five columns, with these short headings, so that it fits a phone (an exception to the limit of three):

| | G1 | G2 | G3 | G4 |
| --- | --- | --- | --- | --- |
| P1 | 8.2 | 2.1 | 7.5 | 16.1 |
| P2 | 2.0 | 6.4 | 6.8 | 4.2 |
| P3 | 1.5 | 2.9 | 2.2 | 3.0 |
| P4 | 9.0 | 5.5 | 1.9 | 18.3 |

- `iid-genes`: each dot one patient. left, Gene 4 against Gene 1, dashed line = exactly twice, dots close to it. right, Gene 2 against Gene 1, no pattern. Gene 3 has no pattern with Gene 1 either
- Gene 4 close to twice Gene 1 in every row. Gene 1 and Gene 4 strongly **correlated**: tend to rise and fall together (link)
- four patients show the idea only. with so few rows two columns can line up by chance. a real study checks over many patients
- Gene 1 known: Gene 4 can be worked out to within a small error, adds almost nothing = a **redundant feature**, like body mass index beside height and weight (link, also why fewer redundant features make a better model)
- which to keep depends on the question:
  - predicting lung cancer from a gene signature (the pattern of expression levels across a set of genes): one of the two is usually enough
  - study of co-expression (which genes are switched on together): keep both, the pair moving together is what it looks for
- dropping one: wide table smaller, faster to train on. also avoids **multicollinearity**: near copies among the features make the weights unreliable in a model that gives each feature a weight, such as linear regression (link)
- `iid-two-questions`: IID about the rows: was each patient drawn separately from one population? correlation about the columns: Gene 4 rises and falls with Gene 1
- gene table can be IID, when P1 to P4 are unrelated patients of one clinic, with Gene 1 and Gene 4 almost perfectly correlated
- a table with unrelated columns still fails IID when one patient appears in it ten times
- dropping Gene 4 removes redundancy. rows no more and no less IID than before

## Kinds of data
- many kinds, each with its own way of being turned into something a model can learn from
- table, two columns, kind and what it is / examples:
  - Text: words in order / research articles, clinical notes, social media posts, handwritten notes
  - Images: a grid of pixels / X-rays, MRI and PET scans, satellite images, photographs
  - Audio: sound, measured many times a second / speech, heartbeats, music, environmental noise
  - Video: images in sequence, usually with sound / films, endoscopies (a camera passed inside the body), sports replays
  - Time series, or temporal data: one quantity measured again and again, in time order / share prices, sensor readings, a heart rate read every second
  - Sequence data, such as genomic data: items in order, without times / DNA and RNA as strings of letters
  - Graphs, or networks: things (nodes) and their links (edges) / friends, for recommendations. papers citing papers. genes acting on each other
  - Spatial data: positions in space / 3D scans, point clouds from LiDAR (a laser scanner that measures distances), molecules
  - Structured data: a table with fixed columns / sales records, patient records, students' marks
- this subject: structured data
- many other kinds can be turned into a table first: shop baskets into 0s and 1s, documents into word counts, a DNA sequence into one value per gene (link)
- raw text, images, audio, video and their methods: later subjects, such as natural language processing, computer vision
- some kinds break independence by their nature:
  - time series: each reading usually depends on the ones before it
  - DNA, a sentence: order of the letters or words carries the meaning
  - graph: the links are the information
  - parts not independent, so methods that use the order or the links are needed
- independent patient records that carry a date: not a time series

## More names for rows and columns. Figure `iid-point`
- main names (link): row = sample, record, observation. column = feature, attribute. other names mean the same two things, choice depends mostly on the writer's field
- data mining: data = a collection of objects and their attributes. **attribute** = a property or characteristic of an object, such as a person's eye colour
- a classic textbook table, three of its columns, taxable income in thousands:

| Tid | Income | Cheat |
| --- | --- | --- |
| 1 | 125K | No |
| 2 | 100K | No |
| 3 | 70K | No |
| 4 | 120K | No |
| 5 | 95K | Yes |

- two more features left out here to fit a phone: refund (yes or no), marital status (single, married, divorced). row 1 in full: refund yes, single, 125K, cheat no
- each row = one person's record, the object. refund, marital status, taxable income = features. Cheat = label. Tid = identifier, only names the row
- table, two columns, a column is also called / where:
  - Attribute, characteristic / data mining, databases
  - Variable / statistics: varies from row to row, as in $X$ and $Y$
  - Field / databases, programming: a field of a record
  - Dimension / geometry: one axis of a space
  - Measurement / sciences: one quantity measured
- table, two columns, a row is also called / where:
  - Sample / machine learning. medical data, where a row is often one patient
  - Record / databases, transaction data
  - Observation / statistics, measuring sciences such as climate data
  - Tuple / relational databases, a table being a set of tuples. also Python code
  - Entity, object / data modelling: the thing a row describes
  - Instance, case / machine learning, statistics: one example
  - Data point, point / plots, geometry: the row drawn as a point
- `iid-point`: three rows: A 160 cm, 55 kg. B 175, 80. C 185, 66. column cm becomes an axis, row B the point at its two values. so a column = a dimension, a row = a data point
- three numeric features: a space of three axes. 20,000 gene columns: 20,000 dimensions. clustering measures distances between rows in this picture (link)
- "instance" gives instance-based learning its name (link): keeps the training rows, compares new rows with them
- two words with other meanings too:
  - parameter: some texts use it for a column. here always a number the model learns, such as a weight, never a column
  - sample: in statistics the whole set of rows drawn from a population, as in "biased sample". in machine learning, each row
- a column also described by the kind of value it holds: category, count, measurement. decides what can be done with it, such as whether an average makes sense. next post (link)

## Symbols
- $P(A)$: "P of A": the chance that event $A$ happens
- $P(A \mid B)$: "P of A given B": the chance of $A$ once $B$ is known
- $(x_i, y_i)$: "x i, y i": row $i$, its features and its label
- $n$: "n": the number of rows
- $D$: "D": the distribution whole rows are drawn from
- $\sim$: "is drawn from". with iid above it: independent draws, all from the one distribution

## To remember
- IID: rows independent of one another, all from one distribution, training, test and new rows alike
- a test score holds for new rows when test rows share their distribution, are independent of the training rows and of each other, or when the split makes test rows relate to training rows as new rows will
- time order, many rows from one case, another place or time break IID. split by time, by group, by place
- distribution can have any shape. rows need not look alike, columns need not share a scale
- correlation is about columns, one of two strongly correlated columns can usually go. IID is about rows
- data comes as text, images, audio, video, time series, sequences, graphs, spatial data, tables. this subject uses tables
- column = attribute, variable, field, dimension, measurement. row = record, observation, tuple, entity, object, instance, data point

## Test yourself
1. model to spot faults in a factory machine. trained on last year's sensor readings, one row per minute, tested on a random fifth of the same year's minutes. used on the machine next year. which parts of IID are at risk, how to test instead? -> both. neighbouring minutes nearly the same, random split puts near copies of test rows in training, score too high: rows not independent. machine wears, conditions change, next year's readings may come from a different distribution: may not be identically distributed. train on earlier months, test on the latest months, keep checking once in use
2. 20 heart-rate readings from each of 50 patients, 1,000 rows split at random, each to test with chance 0.2. about what share of patients have readings on both sides? what split instead? -> all 20 stay in training: $0.8^{20} \approx 0.012$. all go to test: too small to matter. so about 99 percent. split by patient, for example 40 for training, 10 for testing
3. table with two columns for the same day's temperature, Celsius and Fahrenheit. is the data IID? anything wrong with the columns? -> columns cannot tell: IID depends on how the rows were collected. consecutive days: not independent, one day's temperature is close to the next day's. columns perfectly correlated, $F = 1.8\,C + 32$, so one is redundant, can be dropped
4. why can a column be called a dimension, and a row a data point? -> each column can be an axis of a space. a row has one value on each axis, which places it at one point
5. sketch three patients with three visits each, split at random and by patient. which split's score holds for new patients? -> random, each row to test with chance 0.2: about half the patients have rows on both sides, $1 - 0.8^3 - 0.2^3 = 0.48$, and can be recognised. by patient: test patients are new, as new patients will be, so that split's score holds
