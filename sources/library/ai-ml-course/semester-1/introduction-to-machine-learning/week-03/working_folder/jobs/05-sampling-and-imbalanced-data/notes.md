# Facts for "Sampling, and imbalanced data"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, column, feature, class, training and test sets, accuracy already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- data pre-processing, choosing rows as one of its steps: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- population and sample, biased sample, class imbalance, stratified split, recall, other remedies for a rare class: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- training, validation and test sets, majority-class baseline: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- overfitting, nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- univariate analysis, box plot: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/

## The problem
- data pre-processing (link) works on columns and on rows. two jobs on rows here
  - too many rows: choose a part to work with
  - one class rare: change the mix of the training rows on purpose, so a model can learn the rare class
- **instance selection** = choosing which rows to work with. instance = another word for a row
- **sample** = a set of rows picked from a larger data set (link, population and sample). some posts of weeks 1 and 2 also call one row a sample. in this post one row is always "a row"

## Why work on a sample
- bank card payments: millions of rows a day. loading all of them to look, clean or try a model can take hours, a sample minutes
- so: work on a sample, whole data only where needed
- small data: nothing left out. study of a rare disease, a few hundred patients, every one used
- splitting into training, validation and test sets (link) also a way of choosing rows. picking methods below apply there too

## Representative sample. Figure `shape`, demo `sample-size`
- **representative** = about the same properties as the full data, for the properties that matter to the question asked
- then: results about the same as from the full data, at a fraction of the cost
- `shape`: one data set, three panels, same scale. all 8,000 points: six shapes clear. random 2,000: still clear. random 500: broken into scattered dots, hard to count
- reader invited first: count the shapes in the bottom panel (500) before looking at the top one
- 2,000 of 8,000 = a quarter, enough here. 500 = a sixteenth, not enough here
- no fixed number of rows, or fixed share, always enough. enough rows to show the smallest detail that matters for the question. here the detail = the outline of each shape. thinner shape, or rarer group of rows: more rows needed

Demo `sample-size`
- 8,000 points made the same way as the figure's, not the identical points
- slider: how many are picked at random. stops 50, 100, 250, 500, 1000, 2000, 4000, 8000. starts at 500
- button "new sample": a different random set of the same size
- to try: smallest sample in which all six shapes can still be counted. then "new sample" several times at a small size and at a large one
- seen: at 500 and below the pattern is lost, each new sample looks different

## Noise and bias in a sample. Figure `spread`
- **sampling noise** = the change from one random sample to the next, by chance. a random error. small sample: usually a large error. larger random sample: usually a smaller one. reduced, never quite gone until all rows are taken
- **sampling bias** = the process that picks the rows is flawed, so samples lean the same way every time, however large. result: a biased sample (link)
- more rows reduce noise. more rows picked the same flawed way do not remove bias. only a better way of picking does
- `spread`: each ring = share of customers over 60 in one sample of a bank's customers. true share 30 percent
  - twelve random samples of 20 rows: scattered, 15 to 50 percent
  - twelve random samples of 500 rows: close to the truth, about 27 to 32 percent
  - twelve samples of 500 rows, only from app sign-ups: close together, about 13 to 17 percent, far from 30
- trap: flawed samples agree with one another, so look trustworthy. all wrong by about the same amount, in the same direction

## Four common ways to pick. Figure `ways`
- four common ones. other kinds exist
- `ways`: same 40 rows, four panels, 8 picked each time = a fifth. filled = picked. box = a group of rows
  - random: 8 scattered anywhere
  - systematic: every 5th from the 3rd: 3, 8, 13 and so on
  - stratified: groups of 20, 10, 5, 5. picked 4, 2, 1, 1
  - cluster: five groups of 8. one whole group picked

**Random sampling** (simple random sampling)
- every row the same chance, and every possible set of that size equally likely. the second part sets it apart: systematic sampling, and proportional stratified sampling, also give each row about the same chance, but rule out most sets
- the default. nothing needs to be known about the data
- goes wrong: a small group can come out too small, or be missed, by chance. matters most when that group is the one being studied

**Systematic sampling**
- rows a fixed step apart. step $k$ = number of rows divided by size of the sample. 40 rows, sample of 8: $k = 40 / 8 = 5$
- first row picked at random among the first $k$. then every $k$-th row after it
- one pass over the rows in stored order. suits a large file or a stream
- reader's own field: tracing every hundredth request in a busy service
- goes wrong: data repeats in a cycle, and the step equals the cycle's length or a multiple of it. daily sales, one row per day, no day missing: every 7th row = same day of the week. all Mondays says little about Saturdays

**Stratified sampling**
- rows split into groups by a property known for every row, often the class. then rows picked at random inside every group
- groups = **strata**, one = a stratum
- **proportional** = same share from every group. keeps each group's share of the data, up to rounding to whole rows
- same number from every group: does not keep the shares, unless the groups are the same size
- worked: 500 bananas, 20 apples
  - 3 of each: apples 3 of 6 = half the sample. in the data 20 of 520 = about 4 percent
  - a fifth of each: 100 bananas, 4 apples. 4 of 104 = about 4 percent, the mix of the data
- stratified split (link) = this method, used to split rows into training and test sets
- equal numbers, or other shares unlike the data's: used on purpose when a small group needs more rows than its share gives. over sampling a rare class (below) = one such case

**Cluster sampling**
- groups the rows already come in: days of records, bank branches, hospitals
- a few groups picked at random, every row in them kept
- cheap when rows are stored or collected by group: 30 whole days of logs faster to read than the same number of rows scattered over a year
- works when each group is a mix much like the whole data
- goes wrong when groups differ from one another: picked days all in December, sample shows holiday shopping
- stratified against cluster: stratified = some rows from every group. cluster = every row from some groups

## When one class is rare. Figure `always`
- **class imbalance** (link) = one class far more common than another
- 500 patient records: 10 with a rare disease, class "yes". 490 without, class "no". 49 to 1
- a good sampling method does not change this. proportional stratified sample of 200: 196 "no", 4 "yes", still 49 to 1. reason: a representative sample copies the mix of the data
- so, to train a model that can find the rare class, the mix of the training rows often changed on purpose
- separate example: training set of 200 rows, 198 "no", 2 "yes". question before the figure: what is a model trained on it likely to learn?
- `always`: triangles "no", squares "yes". model that always says "no": right on 198 of 200 = 99 percent, finds 0 of 2 "yes"
- always "no" = the majority-class baseline (link)
- why training tends to settle there: two rows too few to show what a "yes" case looks like. finding both removes only two mistakes in 200, so little for the training to gain. a tendency, not a certainty
- so: count the classes before training any model
- very large data, terabytes: still easy. class = one column. counting its values = a univariate look (link), one column alone, as a box plot is for a number column. class column: counted, not box-plotted
  - SQL: one `GROUP BY` on the class column, each row read once
  - many machines: each counts its own rows, counts added up

## Under sampling and over sampling. Figure `resample`
- two ways to change the mix. often used together. also written undersampling, oversampling
- `resample`: each mark = 10 rows. triangles "no", squares "yes". three panels: all rows 490 and 10. under sampling 50 and 10. over sampling 490 and 490, 48 of the 49 squares are copies

**Under sampling**
- some rows of the common class kept, picked at random. all rows of the rare class kept
- figure: 50 of 490 "no" kept, all 10 "yes". 5 to 1 in place of 49 to 1
- cost: 440 real rows unused, and what they show about "no"
- suits large data, where the common class has rows to spare

**Over sampling**
- rare class given more rows than its share of the data
- training set drawn from a larger pool: simplest way = take a larger share of the rare class than of the common one. the under sampling example does this too, by keeping all 10 "yes"
- every rare row already in: rare rows repeated, as in the figure. 10 rows become 490, each there 49 times, 480 of them copies
- classes need not end up the same size
- copies add no new information. risk: model learns the same 10 cases exactly, fails on the next real one = overfitting (link)

**Only the training rows**
- both change the training rows only. test rows keep the real mix: test score is meant to say how the model does on real cases
- order: split first, then resample the training part. otherwise copies of one row can land in both training and test, and inflate the score
- other remedies (link, week 1), among them:
  - mistakes on the rare class given more weight in training
  - model judged by recall on the rare class = share of the rare cases it finds. not by accuracy alone

## Synthetic data. Figure `synth`
- **synthetic data** = rows made by a program, not recorded from real cases. usually modelled on real rows
- for over sampling: new rows resembling the rare class, in place of exact copies
- **SMOTE** = synthetic minority over-sampling technique. a common method. basic form: for features that are numbers
  - pick a rare row
  - pick one of its nearest rare neighbours (nearest neighbours: link)
  - new row at a random point on the straight line between the two
- small worked case: rare rows (2, 10) and (4, 14). random fraction happens to be a quarter: 2 + 0.25 x 2 = 2.5, 10 + 0.25 x 4 = 11. new row (2.5, 11). same fraction for every feature, so the point stays on the line
- each feature of the new row between the two real values. so usually plausible, without being a copy
- can still be a case that never happens: line between two rare rows can cross a region where only the common class is found
- `synth`: squares rare class, triangles common. left, copy: second row on the same spot. right, synthetic: new row between two real rare rows

**Can it be trusted?**
- usually lacks much of the detail of real data: odd values, errors, links between features nobody wrote into the program
- used with care:
  - baseline study, meaning the first model and its scores: real data only
  - synthetic rows compared with real ones before being trusted: ranges, averages, how features vary together
  - models scored on real rows only, never on synthetic ones
  - the two kinds of row kept apart. exception on purpose: SMOTE rows join the real training rows, never the test rows, and are marked as made
- not safe to depend on in general
- usual narrow place: workflow already proved on real data, new idea needs data that does not exist yet. a new pattern in the features, a different class mix
- how much imbalance to build in: chosen from the idea being tested, given to the generating program as a setting
- software comparison: made-up test data. can exercise a code path no real request has reached. proves nothing about real traffic

## Symbols (table, two columns)
- $k$: "k", the step in systematic sampling, number of rows divided by size of the sample. not the $k$ of nearest neighbours

## To remember
- sample = set of rows from a larger data set. representative = about the same properties that matter, so about the same results
- enough rows for the smallest detail that matters. too few: sampling noise. flawed picking: sampling bias, not fixed by more rows
- random: every set of that size equally likely. systematic: fixed step, random start. stratified: some rows from every group, proportional when the share is the same. cluster: every row of a few whole groups
- representative sample keeps class imbalance. count the class column first. 198 "no" and 2 "yes": model likely to say "no" every time
- under sampling: fewer common rows, information lost. over sampling: more rare rows, copies can lead to overfitting. training rows only, after the split
- synthetic rows: over sampling without copies. score on real rows only, baseline on real data

## Test yourself
1. name the method. (a) survey picks 6 of a bank's 60 branches at random, asks every customer in them. (b) log keeps every 100th request. (c) analyst takes 10 percent of the customers in each age band, at random -> (a) cluster: whole branches, every customer. (b) systematic. (c) proportional stratified, strata = age bands
2. table of 3,000 rows: 2,400 class A, 600 class B. how many of each in a proportional stratified sample of 300? share of class B if 150 of each are taken? -> 240 A, 60 B, the 4 to 1 mix of the table. with 150 each: B half the sample, against a fifth of the data
3. two years of daily sales, one row per day, every 7th row taken. what goes wrong, what instead? -> same day of the week every time, one weekday only, weekly pattern missed. sample at random, or stratify by day of the week
4. 1,000 rows, 20 "yes". "no" rows under sampled to 100. new mix, cost? test rows resampled too? -> 100 "no", 20 "yes", 5 to 1 in place of 49 to 1 (980 to 20). cost: 880 "no" rows left out and what they show. test rows not resampled, real mix kept
5. (link, week 1) model scores 99 percent accuracy on test rows where 1 in 100 is "yes". which two numbers to look at before trusting it? -> share of the most common class, here 99 percent, which always "no" also scores. recall for "yes", share of real "yes" cases found
6. draw from memory: 20 rows in four groups of 5. mark a stratified sample of 4 rows, and a cluster sample of 5 -> stratified: one row at random from each of the four groups. cluster: all 5 rows of one group, none from the other three
