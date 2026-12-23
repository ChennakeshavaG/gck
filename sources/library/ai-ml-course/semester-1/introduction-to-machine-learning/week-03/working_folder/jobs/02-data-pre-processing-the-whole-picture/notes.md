# Facts for "Data pre-processing: the whole picture"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, column, feature, label, model, training, noise, outlier already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- gaps, mistakes, duplicates in collected data; noise and outlier; share of project time: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- machine learning workflow, this is its step 3; training and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- row, column, feature, label: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- supervised, unsupervised: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- redundant feature, BMI beside weight and height: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- clustering, Gaussian mixture model: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- fixing wrong, inconsistent, duplicate values; filling gaps, imputation: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- values far from the rest; normal distribution (bell-shaped curve): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- choosing which rows to keep: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/
- columns on comparable scales: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- selecting, building, binning, encoding columns; the four kinds of feature engineering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- a pipeline fitted on training rows, in code: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/

## The problem
- a model learns only from the table it is given
- collected table: gaps, mistakes, duplicate rows (link). also columns unrelated to the question. often lacks the one column the question is about
- **data pre-processing** = all work on the data between collecting it and training a model. step 3 of the workflow (link)
- time: often put at 70 to 80 percent of a project. a common estimate, not a measured law (link to the data quality post)

## Two jobs: data engineering and feature engineering. Figures `stages`, `rowscols`
- done one after the other
- `stages`: six boxes, top to bottom: raw data, data engineering, prepared data, feature engineering, engineered features, model. the two jobs tinted, steps listed beside each. arrow = "becomes" or "flows to"
  - beside data engineering: aggregate, clean, outliers, sample, scale
  - beside feature engineering: construct, select, bin, encode
- **data engineering** = raw data into prepared data: good quality, no missing values, as little noise as possible, no duplicate rows, one format in each column
- **feature engineering** = tunes prepared data into the features a particular model expects
- different parts of the table. row = one case, such as a patient. column = a feature recorded about every case (link)
- data engineering: mostly cells and rows. fills a gap, corrects a value, removes a duplicate
- feature engineering: whole columns. builds new from old, drops those the question does not need, changes how a column's values are spread. rows left alone: none removed, no gap filled
- `rowscols`: one small patient table under each job. top: P2's missing weight filled with 76, second copy of row P3 struck out. bottom: same three rows, new column BMI (body mass index, explained in the building part): 22.9, 29.0, 25.3

Does the job depend on the model?
- feature engineering: yes, much of it. data engineering: mostly not
- a row entered twice by mistake: wrong whatever model comes next
- models that assume a bell-shaped curve, the normal distribution (link)
  - Gaussian Naive Bayes, a classifier: each feature bell-shaped within each class. not necessarily over the whole column
  - Gaussian mixture model (link): one bell-shaped curve per cluster. whole column may have several humps
- column of incomes: most low, a few very high. far from a bell. each income replaced by its logarithm (possible only for values above 0): high values squeezed together, shape usually much closer to a bell

Where each step is explained (keep as a list)
- aggregation, combining rows: later in this post
- wrong, inconsistent, duplicate values, gaps: link, cleaning
- values far from the rest: link, outliers
- which rows to keep: link, sampling. splitting rows into training and test sets: link, workflow
- comparable scales: link, scaling
- selecting, building, binning, encoding columns: link, feature engineering. selecting and building met first in the case below

The line is not sharp
- scaling changes whole columns, is done for the model, yet counted here as the last step of data engineering
- the people: often the same person does both. job roles overlap. a data scientist commonly cleans data, engineers features, builds and tests the model. larger teams may give data engineering to a data engineer. no fixed split

## A case study: who is eligible for the dissertation
- master's programme for working professionals, run with partner companies that send employees
- final semester: dissertation project. only students with **CGPA** above 5.5 eligible
- CGPA = cumulative grade point average = average of grade points over all courses so far, scale 0 to 10
- accounts team bills each company by the number of its students likely to be eligible
- this semester's exams are written, not yet graded. bill has to go out before that. so some marks not known, CGPA has to be estimated

## Dropping what the question does not need. Figure `case`
- question is about marks. column useful only if it says something about a student's marks
- `case`: most of the student table's columns in three boxes. struck names = dropped. CGPA not in the table at all, built from course marks
  - not about marks: Name, Gender, Organisation, JobTitle, NatureOfJob, Batch, EntranceScore, PreviousDegree, Section
  - same fact twice: Age, DateOfBirth
  - kept: marks in five courses, IDS, MFML, ACI, ML, NLP (course names shortened)
- name, gender, company, job, batch, section: nothing about marks, dropped
- entrance score, previous degree: every student already in the same programme, its own course marks say far more about the CGPA in it. dropped
- age and date of birth: same fact twice. either one is a redundant feature = can be worked out from another (link). exact age from date of birth; date of birth from age only roughly. this question needs neither
- which stay depends on the question. question "how many students does each company send": company column is the one to keep. and to send the bills, company is needed again after the prediction, to count by; it is not a feature of the model

Question: are the dropped columns noise or outliers? no
- noise = random error in values. outlier = value far from the rest (link). both about values inside a column
- dropped column can be perfectly accurate. goes because this question does not need it
- name for this: **feature selection**, one of four kinds of feature engineering (link)

## Building the feature the question needs. Figure `construct`
- table: a mark for each course, no CGPA. so built from the marks
- **feature construction** = computing a new column from existing ones. does not come with the data. often replaces the columns it was made from, so the table gets narrower
- `construct`: three features, one row of made-up values each
  - BMI: 70 kg / 1.75 m / 1.75 m = 22.9
  - ratio: HDL 50, LDL 100, 50 / 100 = 0.5
  - CGPA: (8 + 7 + 6 + 9 + 5) / 5 = 35 / 5 = 7.0
- BMI = body mass index = weight in kilograms divided by the square of height in metres
- HDL, LDL = two kinds of cholesterol in the blood, often called good and bad. read together, often as a ratio
- marks in these figures already grade points, 0 to 10. CGPA here = plain average. a real one weights each course by its credits
- one column replaces two, two and five. new one closer to what the question asks
- something lost: two people, same BMI, different heights and weights. acceptable when the question depends only on the combined value, not on the parts
- BMI met before as a redundant feature (link): kept beside weight and height, no new information. here it takes their place

## Clean first or select first. Figure `order`
- question: ten columns, only two needed. clean those two, or all ten?
- cleaning still needed after selecting: a course whose result is being re-evaluated has no mark yet. gap filled with an estimate = imputation (link), or row set aside. noise, outliers: usually checked column by column. so the order decides how much work
- `order`: ten columns, two needed. select first: pick 2, clean 2. clean first: clean 10, keep 2. same two clean columns at the end
- select first: when the question fixes the columns, as here. less work, nothing lost, as long as the other columns are not needed for the cleaning itself (a date of birth can help tell a duplicate row; a related column can help estimate a gap)
- clean first: when the choice of columns depends on the data. common way to choose: measure how closely each column follows the target (= label). needs clean values in every column
- clean first also pays: one table to answer several questions, each needing different columns

## Supervised or unsupervised, from the same table. Figure `twoways`
- same student table, either kind of learning (link)
- `twoways`: top, supervised: alumni rows with marks and known CGPA (8.1, 5.2, 8.7) train a model, which gives current students a CGPA (7.4, 4.9, 8.6). bottom, unsupervised: current students as dots by two marks, IDS and ML, two groups, high marks outlined. no CGPA used
- supervised
  - labels from alumni = past students of the same programme, CGPA known
  - assumption: students of similar background tend to score in a similar range every semester. so past students resemble current ones. if the programme or its grading has changed, the prediction suffers
  - features: marks known so far. label: the CGPA the alumnus ended with. model predicts each current student's CGPA
  - each prediction compared with 5.5. figure's three: 7.4 and 8.6 above, 4.9 below, so two likely eligible
- unsupervised
  - no CGPA to learn from. current students grouped by marks alone = clustering (link). group with high marks taken as likely eligible
  - rougher: a group, not a number per student. nothing makes the edge between groups fall at 5.5
- which is possible depends on what data exists. so data understood before a model is chosen

## Aggregation. Figures `merge`, `groupby`, demo `groupby-demo`
- **aggregation** = combining several rows into one
- store chain: each item sold = one row: transaction ID, item, store, date, price. watch and battery bought together: two rows, same transaction ID
- `merge`: two rows of 101123, watch 25.99 and battery 5.99, become one: 2 items, 25.99 + 5.99 = 31.98 dollars. 101124, shoes, 75.00, stays one row of 1 item. store and date left out of the picture: both rows of 101123 share them
- after: each row = one purchase. which items were bought is lost, unless kept as a list
- three reasons
  - smaller table: faster to process, less memory
  - question about a coarser unit: sales forecast per store and day needs one row per store and day, not one per item
  - averages vary less than single values, so patterns easier to see. totals too, measured against their size
- word also used for combining columns: BMI from weight and height, area from length and width. in these posts that is feature construction, aggregation kept for rows

Group by
- **group by** = general tool for aggregation, three steps
  - split: rows into groups that share a value in a key column
  - apply: an aggregate function, such as sum, mean, count, to each group
  - combine: results into a new table, one row per group
- `groupby`: key colour, function mean. white 12, 8 -> 10. red 20, 14 -> 17. black 6, 10 -> 8. 12 + 8 = 20, 20 / 2 = 10
- pandas = Python's library for tables. whole figure in one line (keep as a code block):

```python
df.groupby("color")["value"].mean()
```

- run result: black 8.0, red 17.0, white 10.0. pandas sorts the groups by key, so the order differs from the figure
- same as SQL: `SELECT color, AVG(value) FROM t GROUP BY color`
- CGPA is an aggregate as well: marks stored as one row per student and course, group by student, mean of the grade points

Demo
- eight made-up sales, two stores, two days. buttons: raw, by ID, store+day, store. shows row count, items and total per group
- question before tapping: how many rows does each key leave: transaction ID, store and day, store alone?
- key decides the unit of the result
- answer: raw 8. transaction ID 5. store and day 4. store 2
- store totals: Chicago 76.47 (6 items), Paris 95.00 (2 items)
- sum of all prices 171.47 dollars under every key: each row goes into exactly one group, so nothing dropped or counted twice

## A pipeline for each data set
- **pipeline** = script that runs the pre-processing steps in order, each taking the output of the one before
- typical order: read raw data, fix formats and duplicates, fill gaps, deal with outliers, scale, build and select columns, hand the result to the model. order can change with the data
- written for one data set: its columns, its kinds of mistakes, the question asked of it
- one pipeline does not fit every data set or question. different question, different columns kept. different data set, different mistakes
- same source can change: data arriving daily, a new spelling of a category, a column that starts arriving empty. pipeline then has to be redone
- like an ETL job (extract, transform, load) written round one source's quirks: breaks when the source changes its format
- steps that learn something from the data (a mean for filling, a range for scaling, a choice of columns by the target): worked out on the training rows only, then applied unchanged to the test rows. otherwise the test score tends to come out better than the model deserves (link, webinar post)
- no single standard pipeline to learn
- running pipelines reliably in production = a subject of its own
  - DataOps = building, testing, monitoring the pipelines that move and prepare data, the way a software team treats code
  - MLOps = same for models: training, deploying, watching, retraining
- how to learn it: build a pipeline for a data set of your own. first one feels narrow, little carries over. each new data set adds problems met and steps known

## To remember
- pre-processing: all work between collecting and training. data engineering makes the data correct (gaps, mistakes, duplicates, formats), ends with scaling. feature engineering shapes columns for the model, leaves rows alone
- question decides which columns stay. dropped column: not noise, not an outlier
- feature construction: new column from existing ones, such as BMI, HDL to LDL ratio, CGPA. often replaces them
- select first when the question fixes the columns. clean first when choosing needs clean data
- one table: supervised with labels from past cases, or unsupervised with groups and no labels
- aggregation combines rows. group by: split by key, apply an aggregate, combine
- pipeline: script of steps for one data set and one question. seldom fits another. redone when its source changes

## Test yourself
1. data engineering or feature engineering? filling a missing age; adding a column area from length and width; removing a duplicate row; replacing each income by its logarithm; correcting "1O" (a letter O) to 10 -> data engineering: age, duplicate, "1O", each fixes a cell or a row. feature engineering: area, logarithm, each builds or reshapes a whole column
2. patient table: name, weight in kg, height in m, HDL, LDL, date of birth, age, whether the patient later had heart disease. model to predict heart disease. which is the label, which goes, which pair is redundant (link, supervised learning), which two pairs could each become one constructed feature? -> label: heart disease. name goes, says nothing about health. age and date of birth redundant, keep one. weight and height -> BMI. HDL and LDL -> their ratio
3. five rows of store and sales: A 10, B 4, A 6, C 7, B 8. group by store with the sum, then the mean -> sum A 16, B 12, C 7. mean A 8, B 6, C 7
4. question needs 3 of a table's 40 columns, only that question will be asked. clean or select first, why? when is the other order better? -> select first: question fixes the 3, cleaning the other 37 is wasted work. clean first when the choice depends on the data, such as how closely each column follows the target, or when the table will answer several questions needing different columns
5. alumni version of the case: features, label, what makes it supervised? -> features: each alumnus's marks so far. label: final CGPA. supervised: every training row carries its known answer, model learns to predict it for new rows
6. draw from memory the six boxes from raw data to the model, mark the two jobs, two steps beside each -> raw data, data engineering, prepared data, feature engineering, engineered features, model, arrows down. two of aggregate, clean, outliers, sample, scale beside data engineering. two of construct, select, bin, encode beside feature engineering
