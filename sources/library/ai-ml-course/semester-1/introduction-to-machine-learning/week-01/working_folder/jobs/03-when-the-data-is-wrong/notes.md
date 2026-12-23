# Facts for "When the training data is wrong"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about" or "made-up".

## Links (full addresses, use each once or more)
- model, learning algorithm, training: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- positive, false positive, false negative, the four outcomes of a fraud check: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- label, class, classification: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- accuracy against always giving the most common class, worked with 45 cats and 5 dogs: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- IID, distribution: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- cleaning data, missing values, ways to fill a gap: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- the normal distribution in detail: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- sampling, resampling an imbalanced table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/

## What problem this solves. Figure `stages`
- a model is built from its training data. can be no better than that data
- four common problems, each enters at a different point:
  - class imbalance: one class is rare. enters with the world itself
  - biased sample: mix of cases differs from use. enters when rows are collected
  - labels that copy past decisions: enters when rows are labelled
  - wrong values: typing mistakes enter when values are entered. wrong labels enter at labelling
- `stages`: flow top to bottom. the world -> collecting rows -> labelling them -> entering values -> training rows -> model. each problem joined to its step. last arrow = training. the model learns whatever reaches it
- each can give a model with a good overall score that fails on the cases it was built for
- most can be found by looking at the data before any model is trained

## A model learns only what its examples show
- reminder: model = the program training produces. learning algorithm = the procedure training runs (link)
- algorithm searches for a model that gives the known answers for the training rows
- so it learns whatever the rows hold: a real pattern, a quirk of how the data was collected, a mistyped label
- rows are its only evidence: cannot tell these apart
- a different learning algorithm, on its own, does not fix a data problem: it learns from the same rows
- fix is in the data. usually found with someone who knows the domain well enough to say whether the rows look like the real cases

## Class imbalance: what it is. Figure `classcount`
- label: the column the model is trained to give. when its values are categories, each value is a class, such as pass or fail (link: supervised)
- **class imbalance**: one class far more common in the data than another
- example used throughout: 10,000 product reviews, labelled with sentiment. 9,900 positive, 100 negative. one in a hundred negative
- `classcount`: 100 marks, each 100 reviews. 99 triangles positive, 1 filled square negative
- "positive", "negative" here: only class names. different from the "positive" of a check, which is the answer looked for, such as "fraud" (link: where ML is used)
  - reminder: **false positive**: a case flagged that is really fine. **false negative**: a case missed that should have been flagged
  - in that sense, the class looked for here = the negative reviews. company most wants to find them: they point at problems with the product

## Why training drifts to the common class. Figure `mistakes`
- most learning algorithms look for the model with the smallest total error over the training rows. every row counts the same, unless told otherwise
- "always positive": wrong only on the 100 negative rows
- question for the reader, before `mistakes`: model B catches 60 of the 100 negative reviews and wrongly calls 80 positive reviews negative. fewer mistakes than "always positive"? -> no, more
- `mistakes`: bars of total mistakes on the 10,000 training rows. missed = negative called positive. false = positive called negative. dashed line at 100
  - always positive: catches 0. 100 missed. total 100
  - model B: catches 60. 40 missed + 80 false = 120. worse
  - model C: catches 60. 40 missed + 30 false = 70. better
- when every mistake counts the same: a model beats "always positive" only if it catches more negative reviews than the positive ones it wrongly calls negative. B: 60 against 80. C: 60 against 30
- only 100 negative examples to learn from: a rule like C's, picking out negative reviews without catching many positive ones, is hard to find
- so the algorithm often settles close to "always positive". extreme case: says "positive" every time

## Why accuracy hides it. Figure `accuracy`
- usual split: three quarters for training, one quarter held back. **test set**: rows the model never learns from, used only to score it
- **accuracy**: share of predictions that are correct

$$
\text{accuracy} = \frac{\text{correct predictions}}{\text{all predictions}}
$$

- question for the reader, before `accuracy`: the accuracy of "always positive" on the test set? -> 0.99
- `accuracy`, three steps:
  1. split, about the same mix in both parts. 7,500 training rows, 75 negative. 2,500 test rows, 25 negative
  2. model says positive to all 2,500. right on 2,475. wrong on all 25 negative
  3. score: 2,475 / 2,500 = 0.99, 99 percent. negative reviews found: 0 of 25
- accuracy adds the mistakes of both classes into one number. 25 negative reviews too few to move it
- same behaviour: an alert that never fires. correct in every minute when nothing is wrong, almost every minute. misses every outage

## What shows it: confusion matrix and recall. Figure `matrix`
- count the mistakes for each class, on the same test rows
- **confusion matrix**: for each actual class, how many rows the model put in each class. the four outcomes of the fraud check form one too (link: where ML is used)
- `matrix`: rows = actual class, columns = what the model says. shaded diagonal, top left to bottom right = correct answers

| Actual | Says positive | Says negative |
| --- | --- | --- |
| positive | 2,475 | 0 |
| negative | 25 | 0 |

- (the figure shows this table, with recall beside it: no need to type it again)
- "says negative" column is empty: never gives the rare class
- **recall** for a class: share of that class's rows that the model labels correctly. needs at least one row of the class

$$
\text{recall} = \frac{\text{correct in the class}}{\text{rows in the class}}
$$

- negative class: $0 / 25 = 0$. positive class: $2{,}475 / 2{,}475 = 1$
- recall 0: no use for finding that class, whatever the accuracy
- compare any accuracy with the share of the most common class in the same rows: always giving that class scores exactly that share. here 99 percent (link: judging a model, 45 cats and 5 dogs)
- class imbalance is normal in many uses: genuine card payments far outnumber fraudulent ones. most medical scans show no disease. in fraud detection the rare class is the one that counts

## Biased samples. Figures `mix`, `pergroup`
- **population**: in statistics, every case of interest. for a model: the cases it will meet once in use
- **sample**: the part of the population that was collected. here = the whole set of rows, not one row
- **biased sample**: training data whose mix of cases differs from that population because of how the data was collected. some kinds of case common in the data and rare in use, or the other way round
- `mix`: share bars, training against use
  - class imbalance, negative reviews: 1 in 100 in training, about 1 in 100 in use. same share, can be true to the world
  - biased sample, dark-skinned faces, made-up shares: 5 in 100 in training, 40 in 100 in use. shares differ
- class imbalance: about the label column. biased sample: can be skewed in any property of the rows, label or anything else
- face photos used to recognise people: label = the person's name. every person can have plenty of photos, so no class is rare. dark-skinned faces can still be few
- hides from the usual check: test rows normally taken from the same collection as the training rows, so same gap
- question for the reader, before `pergroup`: in such a test set, a model is wrong on one in five of the dark-skinned faces. how far does the overall score fall? -> hardly at all, 97 percent overall
- `pergroup`, made-up scores, 1,000 test faces from the same collection:
  - all 1,000: 29 wrong, about 97 percent (97.1)
  - 950 light-skinned: 19 wrong, 98 percent
  - 50 dark-skinned: 10 wrong, 80 percent
- way to see it: score the model separately for each group of people it must work for. condition: enough test rows of each group
- same failure in software: sign-up form tested only with plain English names. every test passes. rejects the first real name with an apostrophe or an accent
- two real cases, keep both:
  - 2015: automatic labelling in Google Photos tagged photos of two Black people as gorillas. Google published no cause. usual explanation: too few dark-skinned faces in the photos the model learned from. fix reported in 2018: app stopped using the labels gorilla, chimp, chimpanzee, monkey
  - 2019: US National Institute of Standards and Technology (NIST) tested 189 face recognition algorithms. many made false matches 10 to 100 times more often for Asian and Black faces than for white faces. **false match**: a false positive, system says two photos show the same person when they do not. some algorithms developed in Asia: much smaller gap for Asian faces. NIST did not study the cause, named training data as a possible one. most even-handed algorithms were among the most accurate. such systems have improved since
- breaks the IID assumption (independent and identically distributed): training rows and rows met in use do not come from the same distribution, the same chances for each possible value. the "identically distributed" part is what fails (link: data and IID)

## Labels that copy past decisions. Figure `copied`
- rows can match the real cases, and the problem be in the labels
- label records a decision people made in the past (whom to hire, whom to lend to): model learns to repeat those decisions, including any preference for one group over another
- `copied`: experimental tool Amazon built from 2014 to score job applicants' CVs. past CVs, 10 years, mostly men, true of the applicants -> label "hired?", likely past decisions on whom to hire (the problem, outlined) -> model learns to prefer men -> new CV with "women's chess club captain" marked down
- most of the ten years of CVs came from men. true of the people who had applied: so not a biased sample of past applicants
- what the tool was trained to predict was never made public. so: "most likely" past hiring decisions, never stated as certain
- company dropped the tool. story reported in 2018
- more data of the same kind does not cure it: more past decisions carry the same preference. a model copies this pattern as readily as any other

## Wrong values. Figure `wrong`
- **wrong values**: entries that do not record what really happened. age of 250. height in feet in a column of centimetres. price in the wrong currency. same row stored twice. clearly unhappy review labelled positive
- **missing value**: a blank where something should have been recorded. causes similar trouble
- `wrong`: five rows of a patient table, id, age, height in cm. row 2: age 250, impossible. row 3: height 5.9, feet not cm. row 4: height missing. row 5: patient 4102, 34, 172, same as row 1
- model learns from a wrong label as readily as from a right one: no way to tell them apart
- a few wrong values among thousands of rows: usually little harm. many, or wrong values that follow a pattern (every record from one hospital in a different unit): teach something false
- fixing or removing them: part of cleaning the data, one of the steps of preparing it (link: cleaning data)

## Look at the data before training. Figure `incomes`
- none of these problems makes itself known. training on such data runs without errors and reports a score, maybe an excellent one, like the 99 percent
- found by looking at the data before a model is chosen
- **exploratory data analysis** (EDA): looking at a data set, with counts, summary numbers and charts, to learn what it holds before choosing or training a model
- question worth answering: is there a checklist, with limits that make a model's output acceptable? -> no fixed one. what a data set needs depends on what it holds and what the model is for
- first steps for almost every table, keep all five, numbered:
  1. count the rows of each class. finds class imbalance
  2. for each feature (a column the model uses as input): smallest and largest values, average, number missing, and a histogram. finds impossible values, mixed units. shows the shape of each feature's distribution
     - **histogram**: bar chart of how many rows fall in each range of values
  3. read some rows, picked at random, with their labels. finds wrong labels. usually no count or chart shows these: a wrong label is still a valid class, counts and plots like a right one
  4. compare the data with the cases the model will meet: where, when, from whom collected, how many rows for each group, how labels differ between groups. finds biased samples and labels that copy past decisions. usually needs someone who knows the domain
  5. check what the learning algorithm assumes about the data, and whether the data fits
- step 1 is one line of code. pandas: the usual Python library for tables. copy exactly:

```python
import pandas as pd

# one row per review
reviews = pd.read_csv("reviews.csv")

# the number of rows in each class
print(reviews["sentiment"].value_counts())
```

- prints, in part:

```text
positive    9900
negative     100
```

- in database terms: `SELECT sentiment, COUNT(*) FROM reviews GROUP BY sentiment`
- counted first: the 9,900 to 100 split is seen, and dealt with, before any model is trained
- `incomes`: histogram, made-up monthly incomes of a bank's customers, in thousands, bands of 10 from 0 to 160. several things at once:
  - first bar, 0 to 10: 240 rows, 180 of them exactly 0 (filled)
  - peak between 30 and 40, 217 rows
  - long tail to the right: a few very high incomes. not a bell curve
- the 180 zeros: some may be people with no income. often 0 was typed where the value was not known. model would treat it as a real income. someone who knows how the data was collected can say which
- the tail is what step 5 looks for. some learning algorithms assume each feature follows a **normal distribution**: the bell-shaped curve, most values near the average (link: finding outliers)
- such incomes are not wrong. they do not suit an algorithm that makes that assumption: transform the feature to a shape closer to the bell curve, or choose a different algorithm

## What is done about each problem. Figure `resample`
- different fixes for the four problems. later posts teach them properly (links: sampling and imbalanced data, cleaning data)
- class imbalance, keep every item:
  - collect more rows of the rare class, where possible
  - **resample** the training rows so the classes are closer in size. **oversampling**: copy rows of the rare class. **undersampling**: leave out rows of the common class
  - weight the classes: tell the learning algorithm a mistake on the rare class counts more than one on the common class
  - **stratified split**: each class's share kept the same, as nearly as whole rows allow, in training and test sets. so the test set holds rows of the rare class. condition: the data has more than a handful of them
  - judge by results for each class, such as recall for the rare class. never by accuracy alone
- `resample`: each mark a row, triangles common class, filled squares rare class
  - training rows as collected: 8 triangles, 2 squares
  - oversampled: 8 triangles, 2 squares + 6 dashed copies = 8 and 8
  - undersampled: 2 triangles kept, 6 dashed left out, 2 squares = 2 and 2
  - test rows: 4 triangles, 1 square. real mix, unchanged
- resampling and weighting change only the training. test rows keep the real mix: the test score is meant to say how the model will do on real cases
- so split first, then resample the training part. resampling before the split can put copies of one row in both training and test
- biased sample: collect rows for the missing groups, so training data has the mix met in use. check results for each group before use, such as the rate of false matches for each skin tone
- labels that copy past decisions: more of the same data does not help. question what the label records. compare results for each group before use
- wrong value: correct it where the true value can be found. otherwise remove it, or fill it in by a stated rule

## Symbols
- none used. no symbols table

## To remember
- a model learns only what its training rows show. another learning algorithm on the same rows meets the same problem. fix is in the data
- class imbalance: one class far rarer. always "positive" on 9,900 positive, 100 negative: 99 percent accurate, finds no negative review. compare accuracy with the share of the most common class. look at the confusion matrix and the recall for the rare class
- biased sample: different mix from the cases met in use, test rows share the gap. score for each group
- labels that copy past decisions repeat their preference. more of the same data does not cure it
- wrong values are learned like any other value
- before training: count the classes, look at every feature, read some rows, compare with the real cases, check what the algorithm assumes

## Test yourself
1. table of card payments, 1 in 500 is a fraud. model 99.8 percent accurate on the test rows. what does that show, what to look at next? is a missed fraud a false positive or a false negative? -> on its own, nothing: calling every payment genuine is right on 499 of every 500, also 99.8 percent. look at the confusion matrix and recall for the fraud class: how many of the frauds in the test rows were caught. missed fraud: false negative
2. name the problem. (a) speech recognition system learned from recordings of adults, makes many mistakes with children's voices. (b) table of patients, 3 in 100 have a disease, same share as among the patients the model is for. (c) column of heights in centimetres has a few values between 5 and 7 -> (a) biased sample: children's voices missing from training, met in use. (b) class imbalance: true to the world, so needs per-class measures and perhaps weighting, not a different collection. (c) wrong values: most likely feet in a column of centimetres
3. training rows resampled so both classes are the same size. why are the test rows left with their real mix? -> test score is meant to say how the model does on real cases, which come with the real mix. an evened-out test set scores it on a mix it will not meet
4. face recognition model scores 99 percent on a test set from the same collection as its training photos. why can that hide a biased sample, how to check? -> few photos of a group in the collection means few in the test set, so mistakes on that group barely move the overall score. score for each group, e.g. rate of false matches for each skin tone
5. bank trains a loan model on its staff's past approvals. applicants in the data match today's. which problem can the data still have? would ten times as many past approvals help? -> labels that copy past decisions: if staff favoured one group, the model favours it too. no, more approvals carry the same preference
6. sketch from memory the path from the cases in the world to the training rows, mark where each of the four problems enters -> the world (class imbalance), collecting the rows (biased sample), labelling them (labels that copy past decisions, and wrong labels), entering the values (wrong values), then training rows, then model
