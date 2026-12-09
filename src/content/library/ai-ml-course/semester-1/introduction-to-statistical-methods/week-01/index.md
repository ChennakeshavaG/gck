---
title: "Week 1"
description: "What statistics is for, the kinds of data a column can hold, the three ways to name the centre of a data set, and what the shape of the data does to them."
---

These notes assume you can program and met basic statistics at school or in an engineering degree some years ago. Each idea is explained again from the start, and tied to where the Machine Learning notes already used it. Read the pages in order. The week holds lecture 1, taught on 24 October.

By the end of the week you should be able to:

- say whether a column is categorical or numerical, discrete or continuous, and which of the four levels of measurement it sits on, and explain why 20 kg is twice 10 kg while 20 °C is not twice 10 °C
- find the mean of a plain list and of a table of values with their frequencies, and say why the two formulas are one formula
- explain why the deviations from the mean always add to zero, and what centering a column does
- find the mode, tell it apart from the largest value and from a frequency, and read a data set with two modes
- find the median of an odd and an even number of values from the position $\frac{n+1}{2}$, and say why moving an extreme value further out does not change it
- choose between the mean, the median and the mode for a given column and a given question
- tell from the mean, the median and the mode whether data is symmetric, skewed to the right or skewed to the left, and name a data set where that reading fails
- show two data sets with the same mean, median and mode that are still different, and say what is missing

Three pages have demos:

- [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/): move one mark and watch the mean follow it.
- [The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/): move the largest of ten times and watch the mean move while the median stays.
- [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/): drag the long tail from one side to the other and watch the three measures change order.

**Next:** week 2 starts from the two groups of [the last page](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/) and measures their spread: range, variance and standard deviation, then quartiles, box plots and outliers. Its second half begins probability.

## The course ahead

**Statistics** is the science of collecting data, organising it, analysing it, drawing conclusions from it and making decisions with it. It is a branch of applied mathematics, and machine learning stands on it: a model is judged, and often built, with statistical ideas.

The subject has six modules. A module is not a class: a large one takes two or three classes, and the last takes one.

1. **Basic probability and statistics.** The centre of a data set (this week) and its spread (next week), then the first definition of probability: the number of outcomes that count, divided by the number of outcomes there are, when every outcome is equally likely. For a fair die the probability of a 3 is $\frac{1}{6}$.
2. **Conditional probability and Bayes theorem.** The probability of one event given that another has happened, written $P(B \mid A)$. Bayes theorem turns such a probability round, and is used widely in machine learning; the handout links it to Naive Bayes, a classifier.
3. **Probability distributions.** Discrete and continuous ones: Bernoulli, binomial, Poisson, normal, and a first look at t, F and chi-square. Real data often follows one of these, and their probabilities are already worked out in tables. A column with two outcomes, pass or fail, follows a Bernoulli distribution.
4. **Hypothesis testing.** A whole population is often too large to measure: counting the graduates of a country is a census. So a sample is taken, and a test says whether what the sample shows can be trusted for the population. A test starts from a null hypothesis and either rejects it or fails to reject it; it does not prove it true.
5. **Prediction and forecasting.** Correlation and regression first, then time series: from the temperatures of the last ten years, forecast a day of next year.
6. **Gaussian mixture model and expectation maximization.** One class. The [unsupervised learning notes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) met the Gaussian mixture model as a clustering method.

Population and sample were first met in [When the data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) and [Sampling and imbalanced data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/).

## To check

Every page of this week is a draft until it is approved. The voice was approved on [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

The lecturer shared no slides, so the slides were read off the recording.

Where the pages differ from what was said in class, on purpose:

- [Types of data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/): a phone number is a label, so it is nominal, though it was offered in class as numerical. Age is continuous and on the ratio scale, though it is recorded in whole years; class called it discrete. A count, such as the number of children, is on the ratio scale too; the slide puts interval and ratio only under continuous data.
- [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/): "normalising" as said in class is z-score standardization. Min-max normalization is a different rescaling. An outlier is checked before it is removed.
- [The mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/): when no value repeats, the page says the data has no mode. Class said any value can be picked. The day with 26 failures is an outlier; class called it noise. The slide says two weeks but lists 13 values, so the page says 13 days.
- [The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/): for the bus waiting times the page gives the median as the usual choice, as the slides themselves do. Class settled on the mode. The page also says the median cannot be found for nominal data, where the slide says it applies to every scale.
- [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/): left-skewed marks mean most students scored above the mean, and right-skewed marks the reverse. Class gave it the other way round. The set 0, 0, 0, 85, 87, 88, 89 has mean 49.86 and is skewed to the left; class gave 49.57 and called it positive. The order of mean, median and mode is a tendency, and can fail.
- [Same mean, median and mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/): the second group is not symmetric, though its three measures agree. Class called both groups symmetric.

Added beyond the class, to confirm you want them:

- the check in Fahrenheit that 20 °C is not twice 10 °C (page 01)
- the proof that deviations from the mean add to zero, and a line of SQL for the mean of a frequency table (page 02)
- the mean of the server failures with and without the 26, and a line of SQL for the mode (page 03)
- a short Java method for the median, and the table of which measure suits which level of measurement (page 04)
- the server failures read as right-skewed, and the empirical relation tried on a data set where it fails (page 05)
- the range of each group, as the first measure of spread (page 06)

Not built: the topic map planned a small road-map picture of the six modules for this page. The modules are a list instead. Say if you want the picture.

One question at 1:38:09 of the recording cannot be made out, and is in no page.

Handout points to confirm against the copy on the portal: items 3.1.1 and 3.1.2 are both printed as "discrete random variable", and one is surely continuous. The guidelines say "either two assignments or three quizzes", while the table has two of each. Class placed time series in lectures 11 to 14; the handout gives lecture 11 to correlation and regression.

Every demo needs to be tried with a finger on a phone.

## Course notes

- The course is Introduction to Statistical Methods, AIML ZC418, 4 credit units. It has 16 lectures of two hours. Lecture 8 reviews lectures 1 to 7 and lecture 16 reviews 9 to 15; each is also a buffer if a section falls behind.
- Course objectives: basic concepts of probability and statistics; applying statistical techniques to understand data; statistical analysis of a model or algorithm.
- Text books: T1, *Statistics for Data Scientists: An Introduction to Probability, Statistics, and Data Analysis*, Kaptein and others, Springer 2022. T2, *Probability and Statistics for Engineering and the Sciences*, 8th edition, Devore. T3, *Introduction to Time Series and Forecasting*, 2nd edition, Brockwell and Davis. Reference books: *Miller and Freund's Probability and Statistics for Engineers*, and *Statistics for Business and Economics* by Anderson, Sweeney and Williams.
- The books are for reference: the slides are enough for the exams. Where books differ, the course follows T1. The quartile is one such case: T1 and the reference book define it slightly differently, and the slides use T1's definition. The books probably have to be bought.
- Four webinars work more problems, on weekdays. The time was not fixed.
- Marks: two quizzes of 5 percent each and two assignments of 10 percent each, all online and take home. A quiz is open for 7 days and is written in one sitting; it draws 10 questions at random from a pool of about 150, the same pool for every section, and covers what was taught up to the week before. An assignment is given 10 days before it is due, and may be written by hand, scanned and uploaded. Quiz 1 and assignment 1 come before the mid-semester test.
- The mid-semester test is 30 percent, closed book, 2 hours, on 26 December 2026 in the forenoon. It covers lectures 1 to 8 in every section, whatever else a section has reached. It usually has 6 to 8 written questions, with no fixed share per topic. The part of hypothesis testing taught before it uses the normal distribution.
- The comprehensive exam is 40 percent, open book, 2.5 hours, on 6 March 2027 in the forenoon. It covers all 16 lectures. Only the text books and the watermarked slides may be brought; handwritten notes, and printed slides with notes written on them, are not allowed. The slides are uploaded in Teams at least 10 days before.
- Both exams are written answers, taken at an examination centre chosen from a list. Answers are typed, or written on paper, scanned and uploaded. After marking, a recheck window opens for a few days: name the question and the step.
- For a doubt about the subject, ask the section's learning facilitator, then an instructor. For a problem during an exam or an upload, ask the support team directly.
- Every class is recorded. A student may attend any section; all sections cover the same material.
- The advice given: do not study only for the exam. Know why a method is applied, because the Machine Learning subjects apply these ideas directly.
