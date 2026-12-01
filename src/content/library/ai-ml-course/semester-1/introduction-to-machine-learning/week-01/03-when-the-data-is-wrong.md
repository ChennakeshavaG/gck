---
title: "[Draft] When the training data is wrong"
date: 2026-10-24
description: "A model learns whatever its training rows hold, so a rare class, rows that do not represent the real cases, labels that copy biased past decisions, or wrong values give a model that scores well and fails in use. Looking at the data before training finds most of these problems."
---

A model is built from its training data, so it can be no better than that data. Four problems with training data are common: one class is far rarer than another, the rows do not represent the cases the model will meet, the labels copy biased decisions made in the past, or some values are wrong. Each of them can give a model with a good overall score that fails on the cases it was built for. Most of them can be found by looking at the data before any model is trained.

## A model learns only what its examples show

The model is the program that training produces, and the learning algorithm is the procedure that training runs; [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) explains both. The learning algorithm searches for a model that gives the known answers for the training rows. Whatever those rows hold, the model learns: a pattern that holds in the real world, a quirk of how the data was collected, or a label someone typed wrong. The algorithm cannot tell these apart, because the rows are its only evidence.

When a model fails in a way that traces back to its data, trying a different learning algorithm does not fix it on its own. Every algorithm learns from the same rows, so each one meets the same problem. The fix is to go back to the data, usually with someone who knows the domain well enough to say whether the rows look like the real cases.

The four common problems have different causes and different fixes:

- Class imbalance: one class of the label is far rarer than another. The data may be true to the world, but the model has few examples of the rare class, and its overall score hides that it has not learned them.
- A biased sample: the rows do not represent the cases the model will meet once it is in use, because of how they were collected.
- Labels that copy past decisions: the label records what people decided before, such as whom to hire, and those decisions favoured one group. More data of the same kind repeats them.
- Wrong values: some entries do not record what really happened, such as a wrong label or an age of 250.

## Class imbalance

The label is the column the model is trained to give ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). When its values are categories, each value is a class, such as pass or fail ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). **Class imbalance** means that one class is far more common in the data than another.

Take 10,000 customer reviews of a product, each labelled with its sentiment: 9,900 are labelled positive and 100 negative. Here positive and negative are only the names of the two classes. They are not the positive of a false positive in [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): in that sense, the class being looked for here is the negative reviews, which are often the ones a company most wants to find, because they point at problems with the product.

```figure
classcount
The 10,000 labelled reviews by class. The negative class is one row in a hundred.
```

A model trained on these reviews tends to call almost every review positive. Most learning algorithms look for the model whose total error over all training rows is smallest, and each row counts the same. A model that answers "positive" for every review is wrong on only 100 of the 10,000 rows. Another model does better only if it catches more negative reviews than the positive reviews it wrongly calls negative, because each mistake counts the same whichever class it is in. With only 100 negative examples to learn from, it is hard to find a rule that picks out negative reviews without catching many positive ones too. So the algorithm often settles on a model close to "always positive", and in the extreme case the model it produces says "positive" every time.

That model's score looks very good. Suppose the reviews are split in the usual way: three quarters for training, and one quarter held back as the test set, rows the model never learns from and that are used only to score it. ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) explains the test set.) With the same mix in both parts, the test set holds 2,500 reviews: 2,475 positive and 25 negative. A model that always says "positive" is right on all 2,475 positive reviews and wrong on all 25 negative ones. Its accuracy, the share of its predictions that are correct, is:

$$
\text{accuracy} = \frac{\text{number of correct predictions}}{\text{number of predictions}} = \frac{2{,}475}{2{,}500} = 0.99
$$

The model is 99 percent accurate and has found none of the negative reviews. Scoring the held-back rows by accuracy does not reveal the problem, because accuracy adds the mistakes of both classes into one number, and the 25 negative reviews are too few to move it. An alert that never fires behaves the same way: it is correct for every minute in which nothing is wrong, which is almost every minute, and it misses every outage.

Counting the mistakes for each class, on the same test rows, reveals the problem. This table counts the test reviews by their actual class and by the class the model gave them:

| Actual class | Model says positive | Model says negative | Total |
| --- | --- | --- | --- |
| Positive | 2,475 | 0 | 2,475 |
| Negative | 25 | 0 | 25 |
| Total | 2,500 | 0 | 2,500 |

A table like this, which counts for each actual class how many rows the model put in each class, is called a **confusion matrix**; the table of mistakes in [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) is one too. The correct answers lie on the diagonal from top left to bottom right. Here the whole "Model says negative" column is empty: the model never gives the rare class at all.

One number that captures this is the recall for each class. The **recall** for a class is the share of that class's rows that the model labels correctly:

$$
\text{recall for a class} = \frac{\text{rows of that class labelled correctly}}{\text{rows of that class}}
$$

For the negative class it is $0 / 25 = 0$. For the positive class it is $2{,}475 / 2{,}475 = 1$. A recall of 0 for one class means the model is no use for finding that class, whatever its accuracy. [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) compares a model like this with more useful ones, using 45 cats and 5 dogs, and explains why any accuracy should first be compared with the score of always giving the most common class.

Class imbalance is normal in many uses of machine learning. Genuine card payments far outnumber fraudulent ones, and most medical scans show no disease. [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) describes fraud detection, where the rare class is the one that counts.

## Biased samples

In statistics, the population is every case of interest, and a sample is the part of it that was collected. Here a sample is the whole set of rows, not one row as in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). For a model, the population is the cases it will meet once it is in use. A **biased sample** is training data whose mix of cases differs from that population because of how the data was collected. Some kinds of case are common in the data and rare in use, or the other way round.

Class imbalance and a biased sample are different problems. Class imbalance is about the label column, and the data can be true to the world: genuine payments really do far outnumber frauds. A biased sample can be skewed in any property of the rows, the label or anything else, and the skew is not true to the world. In a collection of face photos used to recognise people, the label is the person's name. Every person can have plenty of photos, so no class is rare, and yet dark-skinned faces can still be few.

| | Share in the training data | Share in the cases met in use |
| --- | --- | --- |
| Class imbalance: negative reviews | 1 in 100 | about 1 in 100 |
| Biased sample: dark-skinned faces, as an example | small | much larger |

A biased sample also hides from the usual check. The test rows are normally taken from the same collection as the training rows, so they have the same gap. A face collection with few dark-skinned faces gives a test set with few dark-skinned faces, and the model's mistakes on them barely change its overall score. The way to see the problem is to score the model separately for each group of people it must work for. A sign-up form tested only with plain English names fails in the same way: every test passes, and then it rejects the first real name with an apostrophe or an accent.

Two real cases show what a biased sample does once a model is in use:

- In 2015 the automatic labelling in Google Photos tagged photos of two Black people as gorillas. Google did not publish a cause. The explanation usually given is that the photos the model learned from held too few dark-skinned faces, so it had little to learn their appearance from. The fix reported in 2018 was to stop the app from using the labels gorilla, chimp, chimpanzee and monkey at all.
- In 2019 the US National Institute of Standards and Technology (NIST) tested 189 face recognition algorithms. Many of them made false matches 10 to 100 times more often for Asian and Black faces than for white faces. A false match is a false positive, an alarm raised for a case that is fine (see [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)): the system says two photos show the same person when they do not. Some algorithms developed in Asia showed a much smaller gap for Asian faces. NIST did not study the cause, but named the training data as a possible one. It also found that the most even-handed algorithms were among the most accurate, and such systems have improved since.

In the terms of [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), a biased sample breaks the IID assumption: the training rows and the rows the model meets in use do not come from the same distribution. [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) explains the assumption fully.

## Labels that copy past decisions

Sometimes the rows do match the real cases, and the problem is in the labels. When a label records a decision that people made in the past, such as whom to hire or whom to lend to, the model learns to repeat those decisions, including any preference for one group over another.

Starting in 2014, Amazon built an experimental tool to score job applicants' CVs. It learned from the CVs the company had received over the previous ten years, most of them from men; that was true of the people who had applied, so the rows were not a biased sample of past applicants. What the tool was trained to predict was never made public, but it was likely scored against the company's past hiring decisions. The tool learned to prefer men: it marked down CVs that contained the word "women's", as in "women's chess club captain". The company dropped the tool, and the story was reported in 2018.

More data of the same kind does not cure this, because more past decisions carry the same preference. A model copies a pattern in past decisions as readily as any other pattern.

## Wrong values

Wrong values are entries that do not record what really happened. A clearly unhappy review labelled positive, an age of 250, a price entered in the wrong currency, a height in feet in a column of centimetres, and the same row stored twice are all wrong values. A missing value, a blank where something should have been recorded, causes similar trouble.

A model learns from a wrong label as readily as from a right one, because it has no way to tell them apart. A few wrong values among thousands of rows do little harm. Many of them, or wrong values that follow a pattern, such as every record from one hospital entered in a different unit, teach the model something false. Fixing or removing them is part of cleaning the data, which [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) describes as part of preparing the data.

## Look at the data before training

None of these problems makes itself known. A model trained on imbalanced, biased or wrong data runs without errors and reports a score, and the score may be excellent, as the 99 percent model's was. The problems are found by looking at the data itself before a model is chosen.

**Exploratory data analysis** (EDA) is looking at a data set, with counts, summary numbers and charts, to learn what it holds before choosing or training a model. There is no fixed checklist with limits that make a model's output acceptable once its numbers fall inside them. What a data set needs depends on what it holds and what the model is for. A few first steps apply to almost every table, though:

1. Count the rows of each class. This finds class imbalance.
2. For each feature, look at its smallest and largest values, its average, how many values are missing, and a histogram: a bar chart of how many rows fall in each range of values. This finds impossible values and mixed units, and shows the shape of each feature's distribution.
3. Read some rows, picked at random, together with their labels. This finds wrong labels, which no count or chart shows.
4. Compare the data with the cases the model will meet: where, when and from whom the rows were collected, how many rows there are for each group the model must work for, and how the labels differ between groups. This finds biased samples and labels that copy past decisions, and it usually needs someone who knows the domain.
5. Check what the learning algorithm being considered assumes about the data, and whether the data fits it.

The first step is one line of code. In Python, pandas is the usual library for working with tables:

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

In database terms it is `SELECT sentiment, COUNT(*) FROM reviews GROUP BY sentiment`. Had the classes of the reviews been counted first, the 9,900 to 100 split would have been seen before any model was trained, and the imbalance could have been dealt with before training.

A histogram of one feature can show several things at once. The figure shows made-up monthly incomes of a bank's customers.

```figure
incomes
A histogram of made-up monthly incomes. The first bar includes 180 rows of exactly 0, and the long tail to the right means the values do not follow a bell curve.
```

The tall first bar includes 180 rows whose income is exactly 0. Some may be people with no income, but often 0 has been typed where the value was not known, and a model would then treat it as a real income. Someone who knows how the data was collected can say which it is. The long tail to the right, made by a few very high incomes, shows that the values do not follow a bell curve.

The shape of the distribution is what the fifth step checks. Some learning algorithms assume that each feature's values follow a normal distribution, the bell-shaped curve in which most values sit near the average ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) gives a short refresher). Incomes like these are not wrong, but they do not suit such an algorithm: the feature has to be transformed into a shape closer to the bell curve, or a different algorithm chosen.

## What is done about each problem

Later weeks teach these methods properly. For class imbalance:

- Collect more rows of the rare class, where that is possible.
- Resample the training rows: copy rows of the rare class (oversampling), or leave out some rows of the common class (undersampling), so that the classes are closer in size.
- Weight the classes: tell the learning algorithm that a mistake on a row of the rare class counts more than a mistake on a row of the common class.
- Split the data in a stratified way: keep each class's share the same in the training and test sets, so that the test set is sure to hold rows of the rare class.
- Judge the model by its results for each class, such as the recall for the rare class, and never by accuracy alone.

Resampling and weighting change only the training. The test rows keep the real mix, because the test score is meant to say how the model will do on real cases.

For a biased sample, the fix is in the data: collect rows for the groups that are missing, so that the training data has the mix of the cases met in use. Before the model is used, its results are checked separately for each group, for example the rate of false matches for each skin tone.

For labels that copy past decisions, collecting more of the same data does not help. The fix is to question what the label records, and to compare the model's results for each group before it is used.

For wrong values, the fix is to correct them where the true value can be found, and to remove them, or fill them in by a stated rule, where it cannot.

## What to remember

- A model learns only what its training rows show. A different learning algorithm on the same rows meets the same problem; the fix is in the data.
- Class imbalance: one class is far rarer than another. A model can ignore the rare class and still score a high accuracy. With 9,900 positive and 100 negative reviews, always saying "positive" is 99 percent accurate and finds no negative review.
- Compare any accuracy with the share of the most common class. Count the mistakes for each class with a confusion matrix, and look at the recall for the rare class.
- A biased sample: the training rows have a different mix from the cases met in use. It hides in the test score too, because the test rows come from the same collection. Score the model separately for each group.
- Labels that copy past decisions repeat any preference in those decisions, and more of the same data does not cure it.
- Wrong values, such as wrong labels, impossible values and mixed units, are learned like any other value.
- Exploratory data analysis comes before training: count the classes, look at every feature, read some rows with their labels, compare the data with the real cases, and check what the learning algorithm assumes.

## Test yourself

1. In a table of card payments, 1 in 500 is a fraud. A model is 99.8 percent accurate on the test rows. What does that show, and what would you look at next?
2. Name the problem in each case. (a) A speech recognition system learned from recordings of adults and makes many mistakes with children's voices. (b) In a table of patients, 3 in 100 have a disease, the same share as among the patients the model is for. (c) A column of heights in centimetres has a few values between 5 and 7.
3. The training rows are resampled so that both classes are the same size. Why are the test rows left with their real mix?
4. A face recognition model scores 99 percent on a test set taken from the same collection as its training photos. Why can that score hide a biased sample, and how would you check for one?

> **Answers.**
>
> 1. On its own it shows nothing. A model that calls every payment genuine is right on 499 of every 500, which is also 99.8 percent. Look at the confusion matrix and the recall for the fraud class: how many of the frauds in the test rows the model caught.
> 2. (a) A biased sample: children's voices were missing from the training data but are met in use. (b) Class imbalance. The data is true to the world, so it needs per-class measures and perhaps weighting, not a different collection. (c) Wrong values: most likely heights in feet entered in a column of centimetres.
> 3. The test score is meant to say how the model will do on real cases, and real cases come with the real mix. A test set evened out by resampling would score the model on a mix it will never meet.
> 4. If the collection has few photos of some group, the test set has few too, so the model's mistakes on that group barely move the overall score. Score the model separately for each group, for example its rate of false matches for each skin tone.

## Figures

```html figure=classcount
<svg viewBox="0 0 360 104" role="img" aria-label="Two horizontal bars for 10,000 labelled reviews. The positive bar is long and holds 9,900 rows. The negative bar is a thin sliver and holds 100 rows.">
  <text class="fig-note" x="10" y="16">10,000 labelled reviews</text>
  <text class="fig-text" x="10" y="45">positive</text>
  <rect class="fig-box" x="80" y="28" width="220" height="26"/>
  <text class="fig-text" x="306" y="45">9,900</text>
  <text class="fig-text" x="10" y="85">negative</text>
  <rect class="fig-box fig-focus" x="80" y="68" width="2.2" height="26"/>
  <text class="fig-text" x="90" y="85">100</text>
</svg>
```

```html figure=incomes
<svg viewBox="0 0 360 200" role="img" aria-label="A histogram of made-up monthly incomes in thousands, from 0 to 160. The first bar, for 0 to 10, is the tallest; it includes 180 rows that hold exactly 0. The next bar is short, then the bars rise to a peak between 30 and 40 and fall away slowly, with a long tail of short bars towards the high incomes on the right.">
  <path class="fig-line" d="M42 20 V160 H342"/>
  <text class="fig-note" x="42" y="14" text-anchor="middle">rows</text>
  <rect class="fig-box fig-focus" x="46" y="40" width="16" height="120"/>
  <rect class="fig-box" x="64" y="120" width="16" height="40"/>
  <rect class="fig-box" x="82" y="74.3" width="16" height="85.7"/>
  <rect class="fig-box" x="100" y="51.5" width="16" height="108.5"/>
  <rect class="fig-box" x="118" y="60.1" width="16" height="99.9"/>
  <rect class="fig-box" x="136" y="82.9" width="16" height="77.1"/>
  <rect class="fig-box" x="154" y="102.9" width="16" height="57.1"/>
  <rect class="fig-box" x="172" y="118.9" width="16" height="41.1"/>
  <rect class="fig-box" x="190" y="130.3" width="16" height="29.7"/>
  <rect class="fig-box" x="208" y="138.3" width="16" height="21.7"/>
  <rect class="fig-box" x="226" y="144.6" width="16" height="15.4"/>
  <rect class="fig-box" x="244" y="149.2" width="16" height="10.8"/>
  <rect class="fig-box" x="262" y="152.6" width="16" height="7.4"/>
  <rect class="fig-box" x="280" y="154.9" width="16" height="5.1"/>
  <rect class="fig-box" x="298" y="156.6" width="16" height="3.4"/>
  <rect class="fig-box" x="316" y="157.7" width="16" height="2.3"/>
  <text class="fig-note" x="68" y="30">180 rows are exactly 0:</text>
  <text class="fig-note" x="68" y="43">unknown entered as 0?</text>
  <text class="fig-note" x="190" y="100">long tail to the right:</text>
  <text class="fig-note" x="190" y="113">not a bell curve</text>
  <text class="fig-note" x="46" y="174" text-anchor="middle">0</text>
  <text class="fig-note" x="136" y="174" text-anchor="middle">50</text>
  <text class="fig-note" x="226" y="174" text-anchor="middle">100</text>
  <text class="fig-note" x="316" y="174" text-anchor="middle">150</text>
  <text class="fig-text" x="192" y="192" text-anchor="middle">monthly income, in thousands</text>
</svg>
```
