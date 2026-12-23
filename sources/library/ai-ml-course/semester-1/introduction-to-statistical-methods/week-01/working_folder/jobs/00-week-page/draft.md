---
title: "Week 1"
description: "Types of data, levels of measurement, mean, median, mode, skew, and why the centre alone is not enough."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This is the first week of the course, so everything starts from scratch: basic statistics from school is explained again from the beginning. Statistics is the science of collecting, organising and analysing data, drawing conclusions from it, and deciding with it. Machine learning models are judged, and often built, with it. If you have already used machine learning, you have already met some of this: filling a missing value with the mean, median or mode, or scaling a column before training.

The week works through one column of data. First, what kind of data it holds, because that decides what may be computed from it. Then three ways to name its centre: mean, median, mode. Then what the shape of the data does to those three. Last, two data sets whose mean, median and mode are equal but that are still different, so a measure of spread is needed. The pages build on each other, so read them in order. [Week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/) picks up with spread (range, variance, standard deviation), coefficient of variation and coefficient of skewness, quartiles, box plots, and outliers, then takes the first steps in probability. Later in the course: conditional probability and Bayes' theorem, probability distributions, hypothesis testing, regression and forecasting.

## By the end of this week

- Say if a column is categorical or numerical, discrete or continuous, and which of the four levels of measurement it has: nominal, ordinal, interval, ratio.
- Explain why 20 kg is twice 10 kg but 20 °C is not twice 10 °C.
- Summarise a categorical column by a proportion, and tell a proportion from a ratio of two separate groups.
- Find the mean of a list and of a frequency table; say why both formulas are one formula.
- Explain why deviations from the mean add to zero, and what centering a column does.
- Find the mode; tell it apart from the largest value and from its own frequency; recognise two modes or none.
- Find the median of an odd and of an even number of values, from position $(n + 1)/2$ in the sorted list.
- Say why moving an extreme value further out moves the mean and leaves the median (three or more values).
- Choose between mean, median, mode for a given column and a given question.
- Read symmetric, right-skewed or left-skewed from mean, median and mode; name a case where that reading fails.
- Show two data sets with equal mean, median and mode that are still different, and say what is missing.

## If your class notes say something else

- A phone number is a label, so nominal, though it is written in digits. [Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/) explains why.
- Age is continuous and ratio, though it is recorded in whole years. The same post covers this.
- Counts, such as the number of children, are discrete and ratio. A count need not have a largest value, so "finitely many possible values" does not define discrete data. Putting interval and ratio under continuous data only leaves counts without a home. The same post sorts this out.
- 924 females per 1,000 males is a ratio of two separate groups, not a proportion. The proportion of females would be 924/1924, about 0.48. The same post explains the difference.
- "Normalising" in class (subtract the mean, divide by the standard deviation) is z-score standardisation. Min-max normalisation is a different rescaling. [The mean, and what a measure of central tendency is](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) covers both.
- When no value repeats, say there is no mode. Picking any value or calling the mode ill-defined are both less useful. [The mode: the value that turns up most often](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) explains this.
- A day with 26 server failures is an outlier. It is noise only if the record is wrong. The same post makes the distinction.
- The median needs an order, so nominal data has none. [The median, and which of the three to use](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) explains why.
- Moving an extreme value further out leaves the median alone, but adding an extreme value can shift it a little. The same post shows both cases.
- Bus waiting times with one very long wait: the median is the usual choice for a typical wait, not the mode. The same post walks through the reasoning.
- Left-skewed (negative) marks mean at least half the students scored above the mean and the paper went well for most. Right-skewed means the reverse. [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) has the full explanation.
- The median does not always lie between the mean and the mode. The values 0, 0, 0, 85, 87, 88, 89 have mode 0, mean 49.86, and median 85. The tail of low values makes this left-skewed, not positively skewed. The same post works through it.
- Equal mean, median and mode do not prove symmetry. The same post gives a skewed set where all three match.
- Range is the largest value minus the smallest. The same post corrects the reversed formula. [Same mean, median and mode, different data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/) shows the two groups.

## For the exam

In 9 of the 13 past mid-semester papers looked at, a question worth 3 to 5 marks of 30 asks you to describe a small data set. It joins this week with week 2 (quartiles, outliers, standard deviation). From this week: commenting on skew or reading a summary table appears in 7 of the 13; computing the mean (with standard deviation) from raw values appears in 5 of the 13. No past paper asks for levels of measurement by themselves, but they decide which measure is allowed.

Forms seen: 10 to 15 raw values, sort them, find the mean and median, say which way the data is skewed and why; a summary table (count, mean, standard deviation, quartiles, minimum, maximum) of several columns, write three or four observations; name three statistical measures that help understand data before modelling. The two most recent papers also ask what the numbers suggest about the situation, in words.

For skew: compare the mean with the median, then say which side the long tail is on. Mean above median means right (positive). Mean below means left (negative). One past answer key calls a left-skewed set positively skewed, so check the side of the tail yourself.

Practise: mean, median, mode and skew of 10 to 15 unsorted values by hand, with a sentence on what they say; mean of one frequency table.
