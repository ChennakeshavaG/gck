---
title: "When the training data is wrong"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Four problems in training data that produce models with good scores and bad results, and how to spot them before training."
---

A [model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is built from its training data. It can be no better than that data. This post covers four common problems that can each give a model a good overall score while it fails on the cases it was built for. Most of them can be found by looking at the data before any model is trained.

Each problem enters at a different point on the path from the real world to the finished model.

```figure
stages
Path from the world to the model, showing where each data problem enters.
```

The world itself may have one class that is rare: class imbalance. When rows are collected, the mix of cases may differ from what the model will meet: a biased sample. When those rows are labelled, the labels may copy decisions people made in the past. A wrong label can also slip in at that step. And when values are entered, typing mistakes creep in: wrong values. The last arrow is [training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): the model learns whatever reaches it.

## A model learns only what its examples show

Recall that a model is the program that training produces, and a [learning algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is the procedure training runs. The algorithm searches for a model that gives the known answers for the training rows. So it learns whatever the rows hold: a real pattern, a quirk of how the data was collected, a mistyped label. The rows are its only evidence. It cannot tell these apart.

A different learning algorithm, on its own, does not fix a data problem. It still learns from the same rows. The fix is in the data, and it usually needs someone who knows the domain well enough to say whether the rows look like the real cases.

## Class imbalance

A [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) is the column the model is trained to give. When its values are categories, each value is a [class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), such as pass or fail. **Class imbalance** means one class is far more common in the data than another.

Take a running example: 10,000 product reviews, each labelled with a sentiment. 9,900 are positive and 100 are negative. Only one review in a hundred is negative.

```figure
classcount
Ten thousand reviews shown as a grid of marks, one per hundred reviews. Ninety-nine are positive; one is negative.
```

The words "positive" and "negative" here are only class names. They are different from the "[positive](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)" of a check, which is the answer being looked for, such as "fraud." A [false positive](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) is a case flagged that is really fine; a [false negative](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) is a case missed that should have been flagged. In that sense, the class being looked for in this example is the negative reviews: the company most wants to find them because they point at problems with the product.

### Why training drifts to the common class

Most learning algorithms look for the model with the smallest total error over the training rows. Every row counts the same, unless the algorithm is told otherwise.

Consider a model that always says "positive." It is wrong only on the 100 negative rows, so its total mistakes on the training set are 100.

Now suppose model B catches 60 of the 100 negative reviews, but it wrongly calls 80 positive reviews negative. Does model B make fewer mistakes than "always positive"?

No. It makes more. Model B misses 40 negative reviews (the 100 it should catch minus 60) and adds 80 false calls, for a total of 120 mistakes. That is worse than 100.

```figure
mistakes
Total mistakes on the training rows for three models: always positive, model B, and model C. The dashed line marks the 100 mistakes of always positive.
```

Model C also catches 60, but it wrongly calls only 30 positive reviews negative. Its total is 40 missed plus 30 false, which is 70. That is better than "always positive."

When every mistake counts the same, a model beats "always positive" only if it catches more negative reviews than the positive ones it wrongly calls negative. Model B scores 60 catches against 80 false calls. Model C scores 60 catches against 30 false calls.

There are only 100 negative examples to learn from. A rule like model C's, which picks out negative reviews without catching many positive ones, is hard to find. So the algorithm often settles close to "always positive." In the extreme case, it says "positive" every time.

### Why accuracy hides it

The usual split is three quarters of the data for training, one quarter held back. The held-back part is the **test set**: rows the model never learns from, used only to score it. **Accuracy** is the share of predictions that are correct:

$$
\text{accuracy} = \frac{
\text{correct predictions}
}{
\text{all predictions}
}
$$

Before looking at the numbers, think: what is the accuracy of "always positive" on the test set?

```figure
accuracy
The split, the test predictions, and the final score for a model that always says positive.
```

The split keeps about the same mix in both parts: 7,500 training rows with 75 negative, and 2,500 test rows with 25 negative. The model says positive to all 2,500. It is right on 2,475 and wrong on all 25 negative reviews. The accuracy is $2{,}475 / 2{,}500 = 0.99$, or 99 percent. Negative reviews found: 0 out of 25.

Accuracy adds the mistakes of both classes into one number. The 25 negative reviews are too few to move it. The same behaviour shows up in other settings: an alert that never fires is correct in every minute when nothing is wrong, which is almost every minute, and misses every outage.

### What shows it: the confusion matrix and recall

Count the mistakes for each class, on the same test rows. A **confusion matrix** shows, for each actual class, how many rows the model put in each class. (The [four outcomes of a fraud check](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) form a confusion matrix too.)

```figure
matrix
Confusion matrix for the always-positive model on the 2,500 test reviews, with recall for each class. The shaded cells, from top left to bottom right, are the correct answers.
```

The "says negative" column is empty: the model never gives the rare class.

**Recall** for a class is the share of that class's rows that the model labels correctly. It needs at least one row of the class in the test set.

$$
\text{recall} = \frac{
\text{correct in the class}
}{
\text{rows in the class}
}
$$

For the negative class, recall is $0 / 25 = 0$. For the positive class, recall is $2{,}475 / 2{,}475 = 1$. A recall of 0 means the model is no use for finding that class, whatever the accuracy says.

A good check: compare any accuracy with the share of the most common class in the same rows. Always giving that class scores exactly that share. Here the most common class is 99 percent of the test rows, so a model that always picks it reaches 99 percent. This is the same comparison used for the [45 cats and 5 dogs](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

Class imbalance is normal in many real uses. Genuine card payments far outnumber fraudulent ones. Most medical scans show no disease. In fraud detection the rare class is the one that counts.

## Biased samples

**Population**, in statistics, is every case of interest. For a model, that means the cases it will meet once it is in use. A **sample** is the part of the population that was collected; here it means the whole set of rows, not a single row.

A **biased sample** is training data whose mix of cases differs from that population because of how the data was collected. Some kinds of case end up common in the data and rare in use, or the other way round.

```figure
mix
Share bars comparing training and use for class imbalance and for a biased sample. The face shares are made up.
```

Class imbalance is about the label column: negative reviews are 1 in 100 in both training and use. The shares match; the rarity can be true to the world. A biased sample can be skewed in any property of the rows, label or anything else. Consider face photos used to recognise people. The label is the person's name. Every person can have plenty of photos, so no class is rare. But dark-skinned faces can still be few in the training data while making up a large share of the people the system will serve.

The usual check hides the problem. Test rows are normally taken from the same collection as the training rows, so they carry the same gap.

Suppose the test set has 1,000 faces from that collection, and the model is wrong on one in five of the dark-skinned faces. How far does the overall score fall?

```figure
pergroup
Per-group accuracy on 1,000 test faces, with made-up numbers.
```

Hardly at all. With 950 light-skinned faces (19 wrong, 98 percent) and 50 dark-skinned faces (10 wrong, 80 percent), the overall score is about 97 percent. The 10 mistakes on a group of 50 barely dent a total of 1,000.

The way to see it: score the model separately for each group of people it must work for. This needs enough test rows of each group to make the score meaningful.

The same kind of failure happens in software. A sign-up form tested only with plain English names passes every test. It rejects the first real name with an apostrophe or an accent.

Two real cases show what this looks like at scale.

In 2015, automatic labelling in Google Photos tagged photos of two Black people as gorillas. Two former Google employees later said that the photos the model learned from included too few of Black people. The fix reported in 2018: the app stopped using the labels gorilla, chimp, chimpanzee, and monkey.

In 2019, the US National Institute of Standards and Technology (NIST) tested 189 face recognition algorithms. Many made false matches 10 to 100 times more often for Asian and Black faces than for white faces. A **false match** is a false positive: the system says two photos show the same person when they do not. Some algorithms developed in Asia showed a much smaller gap for Asian faces. NIST did not study the cause but named training data as a possible one. The most even-handed algorithms were also among the most accurate. Later NIST tests still find differences between groups.

A biased sample breaks the [IID assumption](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). IID (independent and identically distributed) requires that training rows and the rows met in use come from the same [distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), the same chances for each possible value. When the training mix differs from the mix in use, the "identically distributed" part is what fails.

## Labels that copy past decisions

The rows can match the real cases, and the problem can still be in the labels.

When a label records a decision people made in the past (whom to hire, whom to lend to), the model learns to repeat those decisions, including any preference for one group over another.

```figure
copied
An experimental tool trained on past CVs, showing how past decisions, most likely on whom to hire, are copied into the model.
```

Amazon built an experimental tool from 2014 to score job applicants' CVs. It was trained on past CVs spanning 10 years, most of which came from men. This was true of the people who had applied, so the data was not a biased sample of past applicants. The news report does not say what the tool was trained to predict, but it was most likely the past decisions on whom to hire. The model learned to prefer men. A new CV that included "women's chess club captain" was marked down. Amazon dropped the tool. The story was reported in 2018.

More data of the same kind does not cure this. More past decisions carry the same preference. A model copies this pattern as readily as any other.

## Wrong values

**Wrong values** are entries that do not record what really happened: an age of 250, a height in feet in a column of centimetres, a price in the wrong currency, the same row stored twice, a clearly unhappy review labelled positive. A **missing value** is a blank where something should have been recorded, and it causes similar trouble.

```figure
wrong
A patient table with five rows, showing an impossible age, a height in the wrong unit, a missing height, and a duplicate row.
```

A model learns from a wrong label as readily as from a right one. It has no way to tell them apart. A few wrong values among thousands of rows usually do little harm. Many wrong values, or wrong values that follow a pattern (every record from one hospital in a different unit), teach the model something false.

Fixing or removing wrong values is part of [cleaning the data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/), one of the steps of preparing it. [Missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) and ways to fill a gap are covered there too.

## Look at the data before training

None of these problems makes itself known. Training on such data runs without errors and reports a score, maybe an excellent one, like the 99 percent above. They are found by looking at the data before a model is chosen.

**Exploratory data analysis** (EDA) is looking at a data set, with counts, summary numbers, and charts, to learn what it holds before choosing or training a model.

Is there a fixed checklist, with limits that make a model's output acceptable? No. What a data set needs depends on what it holds and what the model is for. But there are first steps that apply to almost every table:

1. Count the rows of each class. This finds class imbalance.
2. For each feature (a column the model uses as input): look at the smallest and largest values, the average, the number missing, and a histogram. A **histogram** is a bar chart of how many rows fall in each range of values. This finds impossible values and mixed units, and shows the shape of each feature's distribution.
3. Read some rows, picked at random, with their labels. This finds wrong labels. Usually no count or chart shows these: a wrong label is still a valid class and counts and plots like a right one.
4. Compare the data with the cases the model will meet: where, when, and from whom it was collected, how many rows exist for each group, and how labels differ between groups. This finds biased samples and labels that copy past decisions. It usually needs someone who knows the domain.
5. Check what the learning algorithm assumes about the data, and whether the data fits.

Step 1 is one line of code. pandas is the usual Python library for tables:

```python
import pandas as pd

# one row per review
reviews = pd.read_csv("reviews.csv")

# the number of rows in each class
print(reviews["sentiment"].value_counts())
```

It prints, in part:

```text
positive    9900
negative     100
```

In database terms: `SELECT sentiment, COUNT(*) FROM reviews GROUP BY sentiment`.

Counted first, the 9,900-to-100 split is seen, and dealt with, before any model is trained.

Step 2, the histogram, can show several things at once.

```figure
incomes
Histogram of made-up monthly incomes, showing a cluster of zeros, a peak, and a long right tail.
```

This histogram shows made-up monthly incomes of a bank's customers. The first band, 0 to 10 thousand, has 240 rows, and 180 of them are exactly 0. After that first band, the bars rise to a peak between 30 and 40 thousand, with 217 rows. To the right, a long tail stretches toward a few very high incomes.

The 180 zeros raise a question. Some may be people with no income. But often 0 was typed where the value was not known. A model would treat it as a real income. Someone who knows how the data was collected can say which it is.

The long tail is what step 5 looks for. Some learning algorithms assume each feature follows a [normal distribution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/): the bell-shaped curve where most values cluster near the average. These incomes are not wrong. They simply do not suit an algorithm that makes that assumption. The fix is to transform the feature to a shape closer to the bell curve, or to choose a different algorithm.

## What is done about each problem

Different problems call for different fixes. Later posts cover [resampling for imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/) and [cleaning data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) in detail. Here is a summary of each.

### Class imbalance

- Collect more rows of the rare class, where possible.
- **Resample** the training rows so the classes are closer in size. **Oversampling** copies rows of the rare class. **Undersampling** leaves out rows of the common class.
- Weight the classes: tell the learning algorithm that a mistake on the rare class counts more than one on the common class.
- Use a **stratified split**: each class's share is kept the same, as nearly as whole rows allow, in both training and test sets. This way the test set holds rows of the rare class. It requires that the data has more than a handful of rows of the rare class.
- Judge by results for each class, such as recall for the rare class. Never by accuracy alone.

```figure
resample
Training rows as collected, then oversampled and undersampled, with test rows left at the real mix. Squares are the rare class. Dashed squares are copies, and dashed triangles are left out.
```

Resampling and weighting change only the training. The test rows keep the real mix, because the test score is meant to say how the model will do on real cases.

Split first, then resample the training part. Resampling before the split can put copies of one row in both training and test, which can inflate the score.

### Biased sample

Collect rows for the missing groups, so the training data has the mix met in use. Check results for each group before use, such as the rate of false matches for each skin tone.

### Labels that copy past decisions

More of the same data does not help. Question what the label records. Compare results for each group before use.

### Wrong values

Correct a wrong value where the true value can be found. Otherwise remove it, or fill it in by a stated rule.

## What to remember

- A model learns only what its training rows show. Another learning algorithm on the same rows meets the same problem. The fix is in the data.
- Class imbalance: one class is far rarer. "Always positive" on 9,900 positive and 100 negative reviews is 99 percent accurate and finds no negative review. Compare accuracy with the share of the most common class. Look at the confusion matrix and the recall for the rare class.
- Biased sample: different mix from the cases met in use. Test rows from the same collection share the gap. Score for each group.
- Labels that copy past decisions repeat their preference. More of the same data does not cure it.
- Wrong values are learned like any other value.
- Before training: count the classes, look at every feature, read some rows, compare with the real cases, check what the algorithm assumes.

## Test yourself

1. A table of card payments has 1 fraud in every 500. A model is 99.8 percent accurate on the test rows. What does that tell you? What should you look at next? Is a missed fraud a false positive or a false negative?

2. Name the problem.
   (a) A speech recognition system learned from recordings of adults makes many mistakes with children's voices.
   (b) A table of patients where 3 in 100 have a disease, and the same share holds among the patients the model is for.
   (c) A column of heights in centimetres has a few values between 5 and 7.

3. The training rows are resampled so both classes are the same size. Why are the test rows left with their real mix?

4. A face recognition model scores 99 percent on a test set from the same collection as its training photos. Why can that hide a biased sample? How would you check?

5. A bank trains a loan model on its staff's past approvals. The applicants in the data match today's applicants. Which problem can the data still have? Would ten times as many past approvals help?

6. Sketch from memory the path from the cases in the world to the training rows, and mark where each of the four problems enters.

> **Answers.**
>
> 1. On its own, the 99.8 percent tells you nothing: calling every payment genuine is right on 499 of every 500, which is also 99.8 percent. Look at the confusion matrix and recall for the fraud class: how many of the frauds in the test rows were caught. A missed fraud is a false negative.
>
> 2. (a) Biased sample: children's voices are missing from the training data but are met in use. (b) Class imbalance: the 3-in-100 share is true to the world, so it needs per-class measures and perhaps weighting, not a different collection. (c) Wrong values: those are most likely heights in feet, entered into a column of centimetres.
>
> 3. The test score is meant to say how the model does on real cases, which come with the real mix. An evened-out test set scores the model on a mix it will not meet.
>
> 4. Few photos of a group in the collection means few in the test set, so mistakes on that group barely move the overall score. Score for each group, for example the rate of false matches for each skin tone.
>
> 5. Labels that copy past decisions: if staff favoured one group, the model favours it too. No, more approvals carry the same preference.
>
> 6. The world (class imbalance), collecting the rows (biased sample), labelling them (labels that copy past decisions, and wrong labels), entering the values (wrong values), then training rows, then model.

## Figures

```html figure=stages
<svg viewBox="0 0 300 230" role="img" aria-label="A flow from top to bottom: the world, collecting rows, labelling them, entering values, training rows, model. Class imbalance enters with the world (one class is rare), a biased sample when the rows are collected (the mix differs from use), past decisions when the rows are labelled (copied into the labels), and wrong values when values are entered or labelled (typos, wrong labels). The last arrow, from training rows to model, is training.">
  <defs><marker id="stages-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="120" height="24" id="stages-b0"/>
  <text class="fig-note" x="68" y="24" text-anchor="middle">the world</text>
  <path class="fig-line" d="M68 32 L68 46" marker-end="url(#stages-arrow)" data-to="stages-b1"/>
  <path class="fig-line" d="M128 20 H142"/>
  <text class="fig-text" x="148" y="18">class imbalance</text>
  <text class="fig-note" x="148" y="32">one class is rare</text>
  <rect class="fig-box" x="8" y="46" width="120" height="24" id="stages-b1"/>
  <text class="fig-note" x="68" y="62" text-anchor="middle">collecting rows</text>
  <path class="fig-line" d="M68 70 L68 84" marker-end="url(#stages-arrow)" data-to="stages-b2"/>
  <path class="fig-line" d="M128 58 H142"/>
  <text class="fig-text" x="148" y="56">biased sample</text>
  <text class="fig-note" x="148" y="70">mix differs from use</text>
  <rect class="fig-box" x="8" y="84" width="120" height="24" id="stages-b2"/>
  <text class="fig-note" x="68" y="100" text-anchor="middle">labelling them</text>
  <path class="fig-line" d="M68 108 L68 122" marker-end="url(#stages-arrow)" data-to="stages-b3"/>
  <path class="fig-line" d="M128 96 H142"/>
  <text class="fig-text" x="148" y="94">past decisions</text>
  <text class="fig-note" x="148" y="108">copied into labels</text>
  <rect class="fig-box" x="8" y="122" width="120" height="24" id="stages-b3"/>
  <text class="fig-note" x="68" y="138" text-anchor="middle">entering values</text>
  <path class="fig-line" d="M68 146 L68 160" marker-end="url(#stages-arrow)" data-to="stages-b4"/>
  <path class="fig-line" d="M128 134 H142"/>
  <text class="fig-text" x="148" y="132">wrong values</text>
  <text class="fig-note" x="148" y="146">typos, wrong labels</text>
  <path class="fig-line" d="M128 102 L142 130"/>
  <rect class="fig-box" x="8" y="160" width="120" height="24" id="stages-b4"/>
  <text class="fig-note" x="68" y="176" text-anchor="middle">training rows</text>
  <path class="fig-line" d="M68 184 L68 198" marker-end="url(#stages-arrow)" data-to="stages-b5"/>
  <rect class="fig-box" x="8" y="198" width="120" height="24" id="stages-b5"/>
  <text class="fig-note" x="68" y="214" text-anchor="middle">model</text>
</svg>
```

```html figure=classcount
<svg viewBox="0 0 300 220" role="img" aria-label="A grid of 100 marks, each standing for 100 reviews. 99 marks are triangles, the 9,900 positive reviews. One mark, in the bottom right corner, is a filled square: the 100 negative reviews.">
  <style>.classcount-pos { fill: none; stroke: var(--muted); } .classcount-neg { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">10,000 reviews: 1 mark = 100</text>
  <g data-count="99">
    <polygon class="classcount-pos" points="17,30.05 22.5,39.51 11.5,39.51" data-item/>
    <polygon class="classcount-pos" points="35,30.05 40.5,39.51 29.5,39.51" data-item/>
    <polygon class="classcount-pos" points="53,30.05 58.5,39.51 47.5,39.51" data-item/>
    <polygon class="classcount-pos" points="71,30.05 76.5,39.51 65.5,39.51" data-item/>
    <polygon class="classcount-pos" points="89,30.05 94.5,39.51 83.5,39.51" data-item/>
    <polygon class="classcount-pos" points="107,30.05 112.5,39.51 101.5,39.51" data-item/>
    <polygon class="classcount-pos" points="125,30.05 130.5,39.51 119.5,39.51" data-item/>
    <polygon class="classcount-pos" points="143,30.05 148.5,39.51 137.5,39.51" data-item/>
    <polygon class="classcount-pos" points="161,30.05 166.5,39.51 155.5,39.51" data-item/>
    <polygon class="classcount-pos" points="179,30.05 184.5,39.51 173.5,39.51" data-item/>
    <polygon class="classcount-pos" points="17,48.05 22.5,57.51 11.5,57.51" data-item/>
    <polygon class="classcount-pos" points="35,48.05 40.5,57.51 29.5,57.51" data-item/>
    <polygon class="classcount-pos" points="53,48.05 58.5,57.51 47.5,57.51" data-item/>
    <polygon class="classcount-pos" points="71,48.05 76.5,57.51 65.5,57.51" data-item/>
    <polygon class="classcount-pos" points="89,48.05 94.5,57.51 83.5,57.51" data-item/>
    <polygon class="classcount-pos" points="107,48.05 112.5,57.51 101.5,57.51" data-item/>
    <polygon class="classcount-pos" points="125,48.05 130.5,57.51 119.5,57.51" data-item/>
    <polygon class="classcount-pos" points="143,48.05 148.5,57.51 137.5,57.51" data-item/>
    <polygon class="classcount-pos" points="161,48.05 166.5,57.51 155.5,57.51" data-item/>
    <polygon class="classcount-pos" points="179,48.05 184.5,57.51 173.5,57.51" data-item/>
    <polygon class="classcount-pos" points="17,66.05 22.5,75.51 11.5,75.51" data-item/>
    <polygon class="classcount-pos" points="35,66.05 40.5,75.51 29.5,75.51" data-item/>
    <polygon class="classcount-pos" points="53,66.05 58.5,75.51 47.5,75.51" data-item/>
    <polygon class="classcount-pos" points="71,66.05 76.5,75.51 65.5,75.51" data-item/>
    <polygon class="classcount-pos" points="89,66.05 94.5,75.51 83.5,75.51" data-item/>
    <polygon class="classcount-pos" points="107,66.05 112.5,75.51 101.5,75.51" data-item/>
    <polygon class="classcount-pos" points="125,66.05 130.5,75.51 119.5,75.51" data-item/>
    <polygon class="classcount-pos" points="143,66.05 148.5,75.51 137.5,75.51" data-item/>
    <polygon class="classcount-pos" points="161,66.05 166.5,75.51 155.5,75.51" data-item/>
    <polygon class="classcount-pos" points="179,66.05 184.5,75.51 173.5,75.51" data-item/>
    <polygon class="classcount-pos" points="17,84.05 22.5,93.51 11.5,93.51" data-item/>
    <polygon class="classcount-pos" points="35,84.05 40.5,93.51 29.5,93.51" data-item/>
    <polygon class="classcount-pos" points="53,84.05 58.5,93.51 47.5,93.51" data-item/>
    <polygon class="classcount-pos" points="71,84.05 76.5,93.51 65.5,93.51" data-item/>
    <polygon class="classcount-pos" points="89,84.05 94.5,93.51 83.5,93.51" data-item/>
    <polygon class="classcount-pos" points="107,84.05 112.5,93.51 101.5,93.51" data-item/>
    <polygon class="classcount-pos" points="125,84.05 130.5,93.51 119.5,93.51" data-item/>
    <polygon class="classcount-pos" points="143,84.05 148.5,93.51 137.5,93.51" data-item/>
    <polygon class="classcount-pos" points="161,84.05 166.5,93.51 155.5,93.51" data-item/>
    <polygon class="classcount-pos" points="179,84.05 184.5,93.51 173.5,93.51" data-item/>
    <polygon class="classcount-pos" points="17,102.05 22.5,111.51 11.5,111.51" data-item/>
    <polygon class="classcount-pos" points="35,102.05 40.5,111.51 29.5,111.51" data-item/>
    <polygon class="classcount-pos" points="53,102.05 58.5,111.51 47.5,111.51" data-item/>
    <polygon class="classcount-pos" points="71,102.05 76.5,111.51 65.5,111.51" data-item/>
    <polygon class="classcount-pos" points="89,102.05 94.5,111.51 83.5,111.51" data-item/>
    <polygon class="classcount-pos" points="107,102.05 112.5,111.51 101.5,111.51" data-item/>
    <polygon class="classcount-pos" points="125,102.05 130.5,111.51 119.5,111.51" data-item/>
    <polygon class="classcount-pos" points="143,102.05 148.5,111.51 137.5,111.51" data-item/>
    <polygon class="classcount-pos" points="161,102.05 166.5,111.51 155.5,111.51" data-item/>
    <polygon class="classcount-pos" points="179,102.05 184.5,111.51 173.5,111.51" data-item/>
    <polygon class="classcount-pos" points="17,120.05 22.5,129.51 11.5,129.51" data-item/>
    <polygon class="classcount-pos" points="35,120.05 40.5,129.51 29.5,129.51" data-item/>
    <polygon class="classcount-pos" points="53,120.05 58.5,129.51 47.5,129.51" data-item/>
    <polygon class="classcount-pos" points="71,120.05 76.5,129.51 65.5,129.51" data-item/>
    <polygon class="classcount-pos" points="89,120.05 94.5,129.51 83.5,129.51" data-item/>
    <polygon class="classcount-pos" points="107,120.05 112.5,129.51 101.5,129.51" data-item/>
    <polygon class="classcount-pos" points="125,120.05 130.5,129.51 119.5,129.51" data-item/>
    <polygon class="classcount-pos" points="143,120.05 148.5,129.51 137.5,129.51" data-item/>
    <polygon class="classcount-pos" points="161,120.05 166.5,129.51 155.5,129.51" data-item/>
    <polygon class="classcount-pos" points="179,120.05 184.5,129.51 173.5,129.51" data-item/>
    <polygon class="classcount-pos" points="17,138.05 22.5,147.51 11.5,147.51" data-item/>
    <polygon class="classcount-pos" points="35,138.05 40.5,147.51 29.5,147.51" data-item/>
    <polygon class="classcount-pos" points="53,138.05 58.5,147.51 47.5,147.51" data-item/>
    <polygon class="classcount-pos" points="71,138.05 76.5,147.51 65.5,147.51" data-item/>
    <polygon class="classcount-pos" points="89,138.05 94.5,147.51 83.5,147.51" data-item/>
    <polygon class="classcount-pos" points="107,138.05 112.5,147.51 101.5,147.51" data-item/>
    <polygon class="classcount-pos" points="125,138.05 130.5,147.51 119.5,147.51" data-item/>
    <polygon class="classcount-pos" points="143,138.05 148.5,147.51 137.5,147.51" data-item/>
    <polygon class="classcount-pos" points="161,138.05 166.5,147.51 155.5,147.51" data-item/>
    <polygon class="classcount-pos" points="179,138.05 184.5,147.51 173.5,147.51" data-item/>
    <polygon class="classcount-pos" points="17,156.05 22.5,165.51 11.5,165.51" data-item/>
    <polygon class="classcount-pos" points="35,156.05 40.5,165.51 29.5,165.51" data-item/>
    <polygon class="classcount-pos" points="53,156.05 58.5,165.51 47.5,165.51" data-item/>
    <polygon class="classcount-pos" points="71,156.05 76.5,165.51 65.5,165.51" data-item/>
    <polygon class="classcount-pos" points="89,156.05 94.5,165.51 83.5,165.51" data-item/>
    <polygon class="classcount-pos" points="107,156.05 112.5,165.51 101.5,165.51" data-item/>
    <polygon class="classcount-pos" points="125,156.05 130.5,165.51 119.5,165.51" data-item/>
    <polygon class="classcount-pos" points="143,156.05 148.5,165.51 137.5,165.51" data-item/>
    <polygon class="classcount-pos" points="161,156.05 166.5,165.51 155.5,165.51" data-item/>
    <polygon class="classcount-pos" points="179,156.05 184.5,165.51 173.5,165.51" data-item/>
    <polygon class="classcount-pos" points="17,174.05 22.5,183.51 11.5,183.51" data-item/>
    <polygon class="classcount-pos" points="35,174.05 40.5,183.51 29.5,183.51" data-item/>
    <polygon class="classcount-pos" points="53,174.05 58.5,183.51 47.5,183.51" data-item/>
    <polygon class="classcount-pos" points="71,174.05 76.5,183.51 65.5,183.51" data-item/>
    <polygon class="classcount-pos" points="89,174.05 94.5,183.51 83.5,183.51" data-item/>
    <polygon class="classcount-pos" points="107,174.05 112.5,183.51 101.5,183.51" data-item/>
    <polygon class="classcount-pos" points="125,174.05 130.5,183.51 119.5,183.51" data-item/>
    <polygon class="classcount-pos" points="143,174.05 148.5,183.51 137.5,183.51" data-item/>
    <polygon class="classcount-pos" points="161,174.05 166.5,183.51 155.5,183.51" data-item/>
    <polygon class="classcount-pos" points="179,174.05 184.5,183.51 173.5,183.51" data-item/>
    <polygon class="classcount-pos" points="17,192.05 22.5,201.51 11.5,201.51" data-item/>
    <polygon class="classcount-pos" points="35,192.05 40.5,201.51 29.5,201.51" data-item/>
    <polygon class="classcount-pos" points="53,192.05 58.5,201.51 47.5,201.51" data-item/>
    <polygon class="classcount-pos" points="71,192.05 76.5,201.51 65.5,201.51" data-item/>
    <polygon class="classcount-pos" points="89,192.05 94.5,201.51 83.5,201.51" data-item/>
    <polygon class="classcount-pos" points="107,192.05 112.5,201.51 101.5,201.51" data-item/>
    <polygon class="classcount-pos" points="125,192.05 130.5,201.51 119.5,201.51" data-item/>
    <polygon class="classcount-pos" points="143,192.05 148.5,201.51 137.5,201.51" data-item/>
    <polygon class="classcount-pos" points="161,192.05 166.5,201.51 155.5,201.51" data-item/>
  </g>
  <g data-count="1">
    <rect class="classcount-neg" x="174.5" y="192.5" width="9" height="9" data-item/>
  </g>
  <text class="fig-text" x="202" y="104">positive</text>
  <text class="fig-text" x="202" y="118">9,900</text>
  <path class="fig-line" d="M186 197 H198"/>
  <text class="fig-text" x="202" y="195">negative</text>
  <text class="fig-text" x="202" y="209">100</text>
</svg>
```

```html figure=mistakes
<svg viewBox="0 0 300 180" role="img" aria-label="Three bars of total mistakes on the 10,000 training rows, on one scale. Always positive, which catches no negative review: 100, all of them missed negative reviews. Model B catches 60: 40 missed plus 80 positive reviews wrongly called negative, 120 in all, past the dashed line at 100. Model C catches 60: 40 missed plus 30 false, 70 in all, short of the line. Missed means a negative review called positive; false means a positive review called negative.">
  <style>.mistakes-ref { fill: none; stroke: var(--accent); stroke-dasharray: 3 3; } .mistakes-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">always positive: catches 0</text>
  <text class="fig-text" x="238" y="16" text-anchor="end">100</text>
  <rect class="mistakes-bar" x="8" y="22" width="230" height="20" data-value="100" data-dim="w"/>
  <text class="fig-note" x="123" y="36" text-anchor="middle">100 missed</text>
  <text class="fig-note" x="8" y="62">model B: catches 60</text>
  <text class="fig-text" x="284" y="62" text-anchor="end">120</text>
  <rect class="mistakes-bar" x="8" y="68" width="92" height="20" data-value="40" data-dim="w"/>
  <text class="fig-note" x="54" y="82" text-anchor="middle">40 missed</text>
  <rect class="mistakes-bar" x="100" y="68" width="184" height="20" data-value="80" data-dim="w"/>
  <text class="fig-note" x="192" y="82" text-anchor="middle">80 false</text>
  <text class="fig-note" x="8" y="108">model C: catches 60</text>
  <text class="fig-text" x="169" y="108" text-anchor="end">70</text>
  <rect class="mistakes-bar" x="8" y="114" width="92" height="20" data-value="40" data-dim="w"/>
  <text class="fig-note" x="54" y="128" text-anchor="middle">40 missed</text>
  <rect class="mistakes-bar" x="100" y="114" width="69" height="20" data-value="30" data-dim="w"/>
  <text class="fig-note" x="134.5" y="128" text-anchor="middle">30 false</text>
  <path class="mistakes-ref" d="M238 22 V140"/>
  <text class="fig-note" x="8" y="158">missed: negative called positive</text>
  <text class="fig-note" x="8" y="172">false: positive called negative</text>
</svg>
```

```html figure=accuracy
<svg viewBox="0 0 300 210" role="img" aria-label="Three steps. 1, split with about the same mix: the 10,000 reviews become 7,500 training rows with 75 negative and 2,500 test rows with 25 negative. 2, the test rows drawn larger: the model says positive to all 2,500: right on the 2,475 positive, wrong on all 25 negative. 3, score: accuracy 2,475 over 2,500, 0.99; negative reviews found, 0 of 25.">
  <defs><marker id="accuracy-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.accuracy-wrong { fill: var(--accent); stroke: var(--accent); } .accuracy-found { fill: var(--accent); } .accuracy-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">1. split, about the same mix</text>
  <rect class="accuracy-bar" x="8" y="22" width="213" height="20" data-value="7500" data-dim="w"/>
  <rect class="fig-box fig-focus" x="221" y="22" width="71" height="20" data-value="2500" data-dim="w"/>
  <text class="fig-note" x="8" y="58">training: 7,500</text>
  <text class="fig-text" x="292" y="58" text-anchor="end">test: 2,500</text>
  <text class="fig-note" x="8" y="72">75 negative</text>
  <text class="fig-note" x="292" y="72" text-anchor="end">25 negative</text>
  <path class="fig-line" d="M256.5 78 L256.5 100" marker-end="url(#accuracy-arrow)" data-to="accuracy-test"/>
  <text class="fig-note" x="8" y="94">2. the test rows, drawn larger</text>
  <rect class="accuracy-bar" x="8" y="102" width="281.16" height="22" id="accuracy-test"/>
  <rect class="accuracy-wrong" x="289.16" y="102" width="2.84" height="22"/>
  <text class="fig-note" x="16" y="117">says positive: right on 2,475</text>
  <path class="fig-line" d="M290.58 126 V134"/>
  <text class="fig-note" x="292" y="146" text-anchor="end">wrong on all 25 negative</text>
  <text class="fig-note" x="8" y="170">3. score</text>
  <text class="fig-text" x="8" y="188">accuracy 0.99</text>
  <text class="fig-note" x="8" y="202">2,475 / 2,500</text>
  <text class="fig-text accuracy-found" x="292" y="188" text-anchor="end">found 0 of 25</text>
  <text class="fig-note" x="292" y="202" text-anchor="end">negative reviews</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 122" role="img" aria-label="A confusion matrix. Rows are the actual class, columns what the model says. Actual positive: 2,475 said positive, 0 said negative, recall 1. Actual negative: 25 said positive, 0 said negative, recall 0. The shaded diagonal cells are the correct answers. The says-negative column, outlined, is empty.">
  <style>.matrix-col { fill: none; stroke: var(--accent); stroke-dasharray: 3 3; } .matrix-zero { fill: var(--accent); } .matrix-ok { fill: var(--line); }</style>
  <rect class="matrix-ok" x="88" y="38" width="68" height="28"/>
  <rect class="matrix-ok" x="156" y="66" width="68" height="28"/>
  <rect class="fig-line" x="88" y="38" width="136" height="56"/>
  <path class="fig-line" d="M156 38 V94 M88 66 H224"/>
  <text class="fig-note" x="156" y="14" text-anchor="middle">model says</text>
  <text class="fig-note" x="122" y="30" text-anchor="middle">positive</text>
  <text class="fig-note" x="190" y="30" text-anchor="middle">negative</text>
  <text class="fig-note" x="8" y="30">actual</text>
  <text class="fig-note" x="262" y="30" text-anchor="middle">recall</text>
  <text class="fig-note" x="8" y="56">positive</text>
  <text class="fig-note" x="8" y="84">negative</text>
  <text class="fig-text" x="122" y="56" text-anchor="middle">2,475</text>
  <text class="fig-text" x="190" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="122" y="84" text-anchor="middle">25</text>
  <text class="fig-text" x="190" y="84" text-anchor="middle">0</text>
  <text class="fig-text" x="262" y="56" text-anchor="middle">1</text>
  <text class="fig-text matrix-zero" x="262" y="84" text-anchor="middle">0</text>
  <rect class="matrix-col" x="152" y="34" width="76" height="64"/>
  <text class="fig-note" x="190" y="114" text-anchor="middle">never says negative</text>
  <text class="fig-note" x="8" y="114">shaded: correct</text>
</svg>
```

```html figure=mix
<svg viewBox="0 0 300 148" role="img" aria-label="Two panels of share bars on one scale. Class imbalance, negative reviews: 1 in 100 in training and about 1 in 100 in use, the same share. Biased sample, dark-skinned faces (made-up shares): 5 in 100 in training and 40 in 100 in use.">
  <style>.mix-share { fill: var(--accent); stroke: var(--accent); } .mix-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">class imbalance</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">negative reviews</text>
  <rect class="mix-bar" x="72" y="22" width="216" height="18"/>
  <rect class="mix-share" x="72" y="22" width="2.16" height="18" data-value="1" data-dim="w"/>
  <text class="fig-note" x="8" y="35">training</text>
  <text class="fig-note" x="80.16" y="35">1 in 100</text>
  <rect class="mix-bar" x="72" y="46" width="216" height="18"/>
  <rect class="mix-share" x="72" y="46" width="2.16" height="18" data-value="1" data-dim="w"/>
  <text class="fig-note" x="8" y="59">in use</text>
  <text class="fig-note" x="80.16" y="59">about 1 in 100</text>
  <text class="fig-text" x="8" y="90">biased sample</text>
  <text class="fig-note" x="292" y="90" text-anchor="end">dark-skinned faces</text>
  <rect class="mix-bar" x="72" y="98" width="216" height="18"/>
  <rect class="mix-share" x="72" y="98" width="10.8" height="18" data-value="5" data-dim="w"/>
  <text class="fig-note" x="8" y="111">training</text>
  <text class="fig-note" x="88.8" y="111">5 in 100</text>
  <rect class="mix-bar" x="72" y="122" width="216" height="18"/>
  <rect class="mix-share" x="72" y="122" width="86.4" height="18" data-value="40" data-dim="w"/>
  <text class="fig-note" x="8" y="135">in use</text>
  <text class="fig-note" x="164.4" y="135">40 in 100</text>
</svg>
```

```html figure=pergroup
<svg viewBox="0 0 300 134" role="img" aria-label="Three accuracy bars on one scale from 0 to 100 percent, made-up numbers. All 1,000 test faces, 29 wrong: 97 percent. 950 light-skinned faces, 19 wrong: 98 percent. 50 dark-skinned faces, 10 wrong: 80 percent, a visibly shorter bar.">
  <style>.pergroup-low { fill: var(--accent); stroke: var(--accent); } .pergroup-lowtext { fill: var(--accent); } .pergroup-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">all 1,000 test faces: 29 wrong</text>
  <rect class="pergroup-bar" x="8" y="20" width="233.04" height="18" data-value="97.1" data-dim="w"/>
  <text class="fig-text" x="247.04" y="33">97%</text>
  <text class="fig-note" x="8" y="58">950 light-skinned: 19 wrong</text>
  <rect class="pergroup-bar" x="8" y="64" width="235.2" height="18" data-value="98.0" data-dim="w"/>
  <text class="fig-text" x="249.2" y="77">98%</text>
  <text class="fig-note" x="8" y="102">50 dark-skinned: 10 wrong</text>
  <rect class="pergroup-low" x="8" y="108" width="192" height="18" data-value="80.0" data-dim="w"/>
  <text class="fig-text pergroup-lowtext" x="206" y="121">80%</text>
</svg>
```

```html figure=copied
<svg viewBox="0 0 300 178" role="img" aria-label="A flow from top to bottom. Past CVs: 10 years, mostly from men, which was true of the applicants. Label: hired, most likely the past decisions on whom to hire, outlined as the problem. Model: learns to prefer men. The model scores a new CV containing women's chess club captain: marked down.">
  <defs><marker id="copied-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="104" height="24" id="copied-b0"/>
  <text class="fig-note" x="60" y="24" text-anchor="middle">past CVs</text>
  <text class="fig-note" x="124" y="17">10 years, mostly men:</text>
  <text class="fig-note" x="124" y="31">true of the applicants</text>
  <path class="fig-line" d="M60 32 L60 54" marker-end="url(#copied-arrow)" data-to="copied-b1"/>
  <rect class="fig-box fig-focus" x="8" y="54" width="104" height="24" id="copied-b1"/>
  <text class="fig-text" x="60" y="70" text-anchor="middle">label: hired?</text>
  <text class="fig-note" x="124" y="63">likely past decisions</text>
  <text class="fig-note" x="124" y="77">on whom to hire</text>
  <path class="fig-line" d="M60 78 L60 100" marker-end="url(#copied-arrow)" data-to="copied-b2"/>
  <rect class="fig-box" x="8" y="100" width="104" height="24" id="copied-b2"/>
  <text class="fig-note" x="60" y="116" text-anchor="middle">model</text>
  <text class="fig-note" x="124" y="116">learns to prefer men</text>
  <path class="fig-line" d="M60 124 L60 146" marker-end="url(#copied-arrow)" data-to="copied-b3"/>
  <text class="fig-note" x="68" y="139">scores</text>
  <rect class="fig-box" x="8" y="146" width="104" height="24" id="copied-b3"/>
  <text class="fig-note" x="60" y="162" text-anchor="middle">new CV</text>
  <text class="fig-note" x="124" y="155">"women's chess club</text>
  <text class="fig-note" x="124" y="169">captain": marked down</text>
</svg>
```

```html figure=wrong
<svg viewBox="0 0 300 128" role="img" aria-label="A table of five patients with id, age and height in centimetres. Row 1: patient 4102, 34, 172. Row 2: age 250, ringed, impossible age. Row 3: height 5.9, ringed, feet, not centimetres. Row 4: height blank, ringed, missing. Row 5: patient 4102, 34, 172, the whole row ringed, the same as row 1.">
  <text class="fig-note" x="16" y="14" text-anchor="middle">row</text>
  <text class="fig-note" x="51" y="14" text-anchor="middle">id</text>
  <text class="fig-note" x="85" y="14" text-anchor="middle">age</text>
  <text class="fig-note" x="144" y="14" text-anchor="middle">height (cm)</text>
  <rect class="fig-line" x="32" y="20" width="156" height="100"/>
  <path class="fig-line" d="M32 40 H188 M32 60 H188 M32 80 H188 M32 100 H188 M70 20 V120 M100 20 V120"/>
  <text class="fig-note" x="16" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="51" y="34" text-anchor="middle">4102</text>
  <text class="fig-note" x="85" y="34" text-anchor="middle">34</text>
  <text class="fig-note" x="144" y="34" text-anchor="middle">172</text>
  <text class="fig-note" x="16" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="51" y="54" text-anchor="middle">4103</text>
  <text class="fig-text" x="85" y="54" text-anchor="middle">250</text>
  <text class="fig-note" x="144" y="54" text-anchor="middle">165</text>
  <rect class="fig-line fig-focus" x="72" y="43" width="26" height="14" rx="3"/>
  <text class="fig-note" x="198" y="54">impossible age</text>
  <text class="fig-note" x="16" y="74" text-anchor="middle">3</text>
  <text class="fig-note" x="51" y="74" text-anchor="middle">4104</text>
  <text class="fig-note" x="85" y="74" text-anchor="middle">41</text>
  <text class="fig-text" x="144" y="74" text-anchor="middle">5.9</text>
  <rect class="fig-line fig-focus" x="108" y="63" width="72" height="14" rx="3"/>
  <text class="fig-note" x="198" y="74">feet, not cm</text>
  <text class="fig-note" x="16" y="94" text-anchor="middle">4</text>
  <text class="fig-note" x="51" y="94" text-anchor="middle">4105</text>
  <text class="fig-note" x="85" y="94" text-anchor="middle">29</text>
  <rect class="fig-line fig-focus" x="108" y="83" width="72" height="14" rx="3"/>
  <text class="fig-note" x="198" y="94">missing</text>
  <text class="fig-note" x="16" y="114" text-anchor="middle">5</text>
  <text class="fig-text" x="51" y="114" text-anchor="middle">4102</text>
  <text class="fig-text" x="85" y="114" text-anchor="middle">34</text>
  <text class="fig-text" x="144" y="114" text-anchor="middle">172</text>
  <rect class="fig-line fig-focus" x="36" y="103" width="148" height="14" rx="3"/>
  <text class="fig-note" x="198" y="114">same as row 1</text>
</svg>
```

```html figure=incomes
<svg viewBox="0 0 300 214" role="img" aria-label="A histogram of made-up monthly incomes, in bands of 10 thousand from 0 to 160. The first band, 0 to 10, is the tallest at 240 rows, and 180 of them, filled, are exactly 0. The second band has 80 rows; the bars then rise to a peak of 217 rows between 30 and 40 and fall away slowly, with a long tail of short bars towards the high incomes on the right.">
  <style>.incomes-zero { fill: var(--accent); stroke: var(--accent); } .incomes-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <path class="fig-line" d="M36 50 V176 H292"/>
  <text class="fig-note" x="36" y="44" text-anchor="middle">rows</text>
  <path class="fig-line" d="M32 126 H36"/>
  <text class="fig-note" x="29" y="130" text-anchor="end">100</text>
  <path class="fig-line" d="M32 76 H36"/>
  <text class="fig-note" x="29" y="80" text-anchor="end">200</text>
  <rect class="incomes-bar" x="36.5" y="56" width="15" height="30" data-value="60" data-dim="h"/>
  <rect class="incomes-zero" x="36.5" y="86" width="15" height="90" data-value="180" data-dim="h"/>
  <rect class="incomes-bar" x="52.5" y="136" width="15" height="40" data-value="80" data-dim="h"/>
  <rect class="incomes-bar" x="68.5" y="90.5" width="15" height="85.5" data-value="171" data-dim="h"/>
  <rect class="incomes-bar" x="84.5" y="67.5" width="15" height="108.5" data-value="217" data-dim="h"/>
  <rect class="incomes-bar" x="100.5" y="76" width="15" height="100" data-value="200" data-dim="h"/>
  <rect class="incomes-bar" x="116.5" y="99" width="15" height="77" data-value="154" data-dim="h"/>
  <rect class="incomes-bar" x="132.5" y="119" width="15" height="57" data-value="114" data-dim="h"/>
  <rect class="incomes-bar" x="148.5" y="135" width="15" height="41" data-value="82" data-dim="h"/>
  <rect class="incomes-bar" x="164.5" y="146.5" width="15" height="29.5" data-value="59" data-dim="h"/>
  <rect class="incomes-bar" x="180.5" y="154.5" width="15" height="21.5" data-value="43" data-dim="h"/>
  <rect class="incomes-bar" x="196.5" y="160.5" width="15" height="15.5" data-value="31" data-dim="h"/>
  <rect class="incomes-bar" x="212.5" y="165" width="15" height="11" data-value="22" data-dim="h"/>
  <rect class="incomes-bar" x="228.5" y="168.5" width="15" height="7.5" data-value="15" data-dim="h"/>
  <rect class="incomes-bar" x="244.5" y="171" width="15" height="5" data-value="10" data-dim="h"/>
  <rect class="incomes-bar" x="260.5" y="172.5" width="15" height="3.5" data-value="7" data-dim="h"/>
  <rect class="incomes-bar" x="276.5" y="173.5" width="15" height="2.5" data-value="5" data-dim="h"/>
  <path class="fig-line" d="M52.5 120 L60 34"/>
  <text class="fig-note" x="64" y="22">180 rows are exactly 0:</text>
  <text class="fig-note" x="64" y="36">unknown entered as 0?</text>
  <text class="fig-note" x="184" y="124">long right tail:</text>
  <text class="fig-note" x="184" y="138">not a bell curve</text>
  <text class="fig-note" x="36" y="190" text-anchor="middle">0</text>
  <text class="fig-note" x="116" y="190" text-anchor="middle">50</text>
  <text class="fig-note" x="196" y="190" text-anchor="middle">100</text>
  <text class="fig-note" x="276" y="190" text-anchor="middle">150</text>
  <text class="fig-note" x="164" y="206" text-anchor="middle">monthly income, in thousands</text>
</svg>
```

```html figure=resample
<svg viewBox="0 0 300 172" role="img" aria-label="Four rows of marks; triangles are the common class, filled squares the rare class. Training rows as collected: 8 triangles, 2 squares. Oversampled: the same plus 6 dashed copies of squares, 8 and 8. Undersampled: 2 triangles kept, 6 dashed triangles left out, 2 squares. Below a line, the test rows: 4 triangles and 1 square, the real mix, unchanged.">
  <style>.resample-pos { fill: none; stroke: var(--muted); } .resample-neg { fill: var(--accent); stroke: var(--accent); } .resample-copy { fill: none; stroke: var(--accent); stroke-dasharray: 2 2; } .resample-gone { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <text class="fig-note" x="8" y="14">training rows, as collected</text>
  <g data-count="8">
    <polygon class="resample-pos" points="18,22.15 24.5,33.33 11.5,33.33" data-item/>
    <polygon class="resample-pos" points="35,22.15 41.5,33.33 28.5,33.33" data-item/>
    <polygon class="resample-pos" points="52,22.15 58.5,33.33 45.5,33.33" data-item/>
    <polygon class="resample-pos" points="69,22.15 75.5,33.33 62.5,33.33" data-item/>
    <polygon class="resample-pos" points="86,22.15 92.5,33.33 79.5,33.33" data-item/>
    <polygon class="resample-pos" points="103,22.15 109.5,33.33 96.5,33.33" data-item/>
    <polygon class="resample-pos" points="120,22.15 126.5,33.33 113.5,33.33" data-item/>
    <polygon class="resample-pos" points="137,22.15 143.5,33.33 130.5,33.33" data-item/>
  </g>
  <g data-count="2">
    <rect class="resample-neg" x="148.5" y="22.5" width="11" height="11" data-item/>
    <rect class="resample-neg" x="165.5" y="22.5" width="11" height="11" data-item/>
  </g>
  <text class="fig-note" x="8" y="54">oversampled: rare rows copied</text>
  <g data-count="8">
    <polygon class="resample-pos" points="18,62.15 24.5,73.33 11.5,73.33" data-item/>
    <polygon class="resample-pos" points="35,62.15 41.5,73.33 28.5,73.33" data-item/>
    <polygon class="resample-pos" points="52,62.15 58.5,73.33 45.5,73.33" data-item/>
    <polygon class="resample-pos" points="69,62.15 75.5,73.33 62.5,73.33" data-item/>
    <polygon class="resample-pos" points="86,62.15 92.5,73.33 79.5,73.33" data-item/>
    <polygon class="resample-pos" points="103,62.15 109.5,73.33 96.5,73.33" data-item/>
    <polygon class="resample-pos" points="120,62.15 126.5,73.33 113.5,73.33" data-item/>
    <polygon class="resample-pos" points="137,62.15 143.5,73.33 130.5,73.33" data-item/>
  </g>
  <g data-count="2">
    <rect class="resample-neg" x="148.5" y="62.5" width="11" height="11" data-item/>
    <rect class="resample-neg" x="165.5" y="62.5" width="11" height="11" data-item/>
  </g>
  <g data-count="6">
    <rect class="resample-copy" x="182.5" y="62.5" width="11" height="11" data-item/>
    <rect class="resample-copy" x="199.5" y="62.5" width="11" height="11" data-item/>
    <rect class="resample-copy" x="216.5" y="62.5" width="11" height="11" data-item/>
    <rect class="resample-copy" x="233.5" y="62.5" width="11" height="11" data-item/>
    <rect class="resample-copy" x="250.5" y="62.5" width="11" height="11" data-item/>
    <rect class="resample-copy" x="267.5" y="62.5" width="11" height="11" data-item/>
  </g>
  <text class="fig-note" x="8" y="94">undersampled: some left out</text>
  <g data-count="2">
    <polygon class="resample-pos" points="18,102.15 24.5,113.33 11.5,113.33" data-item/>
    <polygon class="resample-pos" points="35,102.15 41.5,113.33 28.5,113.33" data-item/>
  </g>
  <g data-count="6">
    <polygon class="resample-gone" points="52,102.15 58.5,113.33 45.5,113.33" data-item/>
    <polygon class="resample-gone" points="69,102.15 75.5,113.33 62.5,113.33" data-item/>
    <polygon class="resample-gone" points="86,102.15 92.5,113.33 79.5,113.33" data-item/>
    <polygon class="resample-gone" points="103,102.15 109.5,113.33 96.5,113.33" data-item/>
    <polygon class="resample-gone" points="120,102.15 126.5,113.33 113.5,113.33" data-item/>
    <polygon class="resample-gone" points="137,102.15 143.5,113.33 130.5,113.33" data-item/>
  </g>
  <g data-count="2">
    <rect class="resample-neg" x="148.5" y="102.5" width="11" height="11" data-item/>
    <rect class="resample-neg" x="165.5" y="102.5" width="11" height="11" data-item/>
  </g>
  <path class="fig-line" d="M8 126 H292"/>
  <text class="fig-text" x="8" y="146">test rows</text>
  <text class="fig-note" x="75.4" y="146">real mix, unchanged</text>
  <g data-count="4">
    <polygon class="resample-pos" points="18,154.15 24.5,165.33 11.5,165.33" data-item/>
    <polygon class="resample-pos" points="35,154.15 41.5,165.33 28.5,165.33" data-item/>
    <polygon class="resample-pos" points="52,154.15 58.5,165.33 45.5,165.33" data-item/>
    <polygon class="resample-pos" points="69,154.15 75.5,165.33 62.5,165.33" data-item/>
  </g>
  <g data-count="1">
    <rect class="resample-neg" x="80.5" y="154.5" width="11" height="11" data-item/>
  </g>
</svg>
```
