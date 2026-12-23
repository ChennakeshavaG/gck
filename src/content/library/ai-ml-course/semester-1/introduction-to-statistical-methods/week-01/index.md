---
title: "Week 1"
description: "Types of data, levels of measurement, mean, median, mode, skew, and why the centre alone is not enough."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This is the first week of the course, and it explains basic statistics from school again from the start. Statistics is the science of collecting, organising and analysing data, drawing conclusions from it, and deciding with it. Machine learning models are judged, and often built, with it. The Machine Learning notes already used some of this week: filling a missing value with the mean, median or mode, and scaling a column.

The week works through one column of data. First, what kind of data it holds, because that decides what may be computed from it. Then three ways to name its centre: mean, median, mode. Then what the shape of the data does to those three. Last, two data sets whose mean, median and mode are equal but that are still different, so a measure of spread is needed. The pages build on each other, so read them in order.

[Week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/) picks up with spread (range, variance, standard deviation), coefficient of variation and coefficient of skewness, quartiles, box plots, and outliers, then takes the first steps in probability. Later in the course: conditional probability and Bayes' theorem, probability distributions, hypothesis testing, regression and forecasting.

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

- A phone number is a label, so it is nominal, though it is written in digits. Class took it as numerical. See [Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).
- Age is continuous and ratio, though it is recorded in whole years. Class called it discrete. See [Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).
- A count, such as the number of children, is discrete and ratio, and it need not have a largest value. The slide puts interval and ratio under continuous data only, and says discrete data has a finite number of possible values. See [Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).
- 924 females per 1,000 males is a ratio of two separate groups. The slide calls it a proportion. The proportion of females would be 924/1924, about 0.48. For the difference between the two, see [Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).
- "Normalising" in class (subtract the mean, divide by the standard deviation) is z-score standardization. Min-max normalization is a different rescaling. See [The mean, and what a measure of central tendency is](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/).
- When no value repeats, say there is no mode. Class said any value can be picked; the slide calls the mode ill-defined. See [The mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/).
- The day with 26 server failures is an outlier. It is noise only if the record is wrong. Class called it noise. See [The mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/).
- The median needs an order, so nominal data has none. The slide says it applies to all scales. See [The median, and which of the three to use](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/).
- Moving an extreme value further out leaves the median alone, but adding one can shift it a little. The slide says the median is never affected. See [The median, and which of the three to use](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/).
- For bus waiting times with one very long wait, the median is the usual choice for a typical wait. Class settled on the mode. See [The median, and which of the three to use](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/).
- Left-skewed (negative) marks mean at least half the students scored above the mean, so the paper went well for most. Right-skewed marks mean at least half scored below it. Class gave it the other way round. See [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).
- The median does not always lie between the mean and the mode, though class said it does. The values 0, 0, 0, 85, 87, 88, 89 have mode 0, mean 49.86 and median 85. Class gave the mean as 49.57 and called the set positively skewed. The mean is below the median and the tail is the low values, so it leans left. See [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).
- Equal mean, median and mode do not prove symmetry. Class called both groups of nine values symmetric; the second, with the 15, is skewed right. See [Same mean, median and mode, different data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/).
- The range is the largest value minus the smallest, so 6 and 14 for the two groups. The handwritten page has them the other way round. See [Same mean, median and mode, different data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/).

## For the exam

In 9 of the 13 past mid-semester papers looked at, a question worth 3 to 5 marks of 30 asks you to describe a small data set. It joins this week with week 2 (quartiles, outliers, standard deviation). From this week: commenting on skew or reading a summary table appears in 7 of the 13; computing the mean (with standard deviation) from raw values appears in 5 of the 13. None of these papers asks for levels of measurement by themselves, but they decide which measure is allowed.

Forms seen:

- 10 to 15 raw values: sort them, find the mean and median, and say which way the data is skewed and why.
- A summary table of several columns (count, mean, standard deviation, quartiles, minimum, maximum): write three or four observations.
- Name three statistical measures that help you understand data before modelling.

The two most recent papers also ask what the numbers suggest about the situation, in words.

For skew: compare the mean with the median, then say which side the long tail is on. For data with one peak, a mean above the median points to right (positive) skew, and a mean below it to left (negative). One past answer key calls a left-skewed set positively skewed, so check the side of the tail yourself.

Practise: mean, median, mode and skew of 10 to 15 unsorted values by hand, with a sentence on what they say; mean of one frequency table.
