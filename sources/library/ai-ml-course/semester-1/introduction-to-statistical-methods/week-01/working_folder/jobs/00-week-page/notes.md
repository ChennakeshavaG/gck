S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- First week of the course, so no week before. Basic statistics from school is explained again from the start.
- Statistics: the science of collecting, organising and analysing data, drawing conclusions from it, and deciding with it. Machine learning models are judged, and often built, with it.
- This week: one column of data. What kind of data it holds, which decides what may be computed from it. Then three ways to name its centre: mean, median, mode. Then what the shape of the data does to those three. Last: two data sets with the same three numbers that are still different, so a measure of spread is needed.
- Pages build on each other, read in order.
- Machine learning already used these: filling a missing value with the mean, median or mode; scaling a column.
- Week after: S/week-02/ : spread (range, variance, standard deviation), coefficient of variation and coefficient of skewness, quartiles, box plots, outliers; then the first steps in probability.
- Later in the course: conditional probability and Bayes theorem, probability distributions, hypothesis testing, regression and forecasting.

## What the reader can do
- say if a column is categorical or numerical, discrete or continuous, and which of the four levels of measurement it has: nominal, ordinal, interval, ratio
- explain why 20 kg is twice 10 kg but 20 °C is not twice 10 °C
- summarise a categorical column by a proportion, and tell a proportion from a ratio of two separate groups
- find the mean of a list and of a frequency table; say why both formulas are one formula
- explain why deviations from the mean add to zero, and what centering a column does
- find the mode; tell it apart from the largest value and from its own frequency; recognise two modes or none
- find the median of an odd and of an even number of values, from position (n + 1)/2 in the sorted list
- say why moving an extreme value further out moves the mean and leaves the median (three or more values)
- choose between mean, median, mode for a given column and a given question
- read symmetric, right-skewed or left-skewed from mean, median and mode; name a case where that reading fails
- show two data sets with equal mean, median and mode that are still different, and say what is missing

## Class notes differ
- Phone number: a label, so nominal, though written in digits. Class took it as numerical. Post "Types of data and the four levels of measurement": S/week-01/01-types-of-data-and-levels-of-measurement/
- Age: continuous and ratio, though recorded in whole years. Class called it discrete. Same post.
- Counts, such as number of children: discrete and ratio. The slide puts interval and ratio under continuous data only, and says discrete data has finitely many possible values; a count need not have a largest value. Same post.
- 924 females per 1,000 males: a ratio of two separate groups. The slide calls it a proportion. The proportion of females would be 924/1924, about 0.48. Same post explains the difference.
- "Normalising" in class (subtract the mean, divide by the standard deviation) is z-score standardization. Min-max normalization is a different rescaling. Post "The mean, and what a measure of central tendency is": S/week-01/02-the-mean/
- No value repeats: say there is no mode. Class said any value can be picked; the slide calls the mode ill-defined. Post "The mode: the value that turns up most often": S/week-01/03-the-mode/
- The day with 26 server failures: an outlier. It is noise only if the record is wrong. Class called it noise. Same post.
- Median: needs an order, so nominal data has none. The slide says it applies to all scales. Post "The median, and which of the three to use": S/week-01/04-the-median/
- Median and outliers: the slide says it is never affected. Moving an extreme value further out leaves it alone; adding one can shift it a little. Same post.
- Bus waiting times with one very long wait: the median is the usual choice for a typical wait. Class settled on the mode. Same post.
- Left-skewed (negative) marks: at least half the students scored above the mean, the paper went well for most. Right-skewed: the reverse. Class gave it the other way round. Post "Symmetric and skewed data": S/week-01/05-skewed-and-symmetric-distributions/
- The median does not always lie between the mean and the mode; class said it does. 0, 0, 0, 85, 87, 88, 89: mode 0, mean 49.86, median 85. Class had the mean as 49.57 and called the set positively skewed; mean below median, tail of low values: left. Same post.
- Equal mean, median and mode do not prove symmetry. The second group of nine values (with the 15) is skewed right. Class called both groups symmetric. Post "Same mean, median and mode, different data": S/week-01/06-why-the-centre-is-not-enough/
- Range: largest minus smallest, so 6 and 14 for the two groups. The handwritten page has smallest minus largest. Same post.

## Exam
- Describing a small data set: in 9 of the 13 past mid-sem papers looked at, 3 to 5 marks of 30. The question joins this week with week 2 (quartiles, outliers, standard deviation).
- This week's parts of it: comment on skew or read a summary table, in 7 of the 13; mean (with standard deviation) from raw values, in 5 of the 13.
- Forms seen: 10 to 15 raw values, sort them, find mean and median, say which way the data is skewed and why; a summary table (count, mean, standard deviation, quartiles, minimum, maximum) of several columns, write three or four observations; name three statistical measures that help understand data before modelling; the two most recent papers also ask what the numbers suggest about the situation, in words.
- For skew: compare the mean with the median, then say which side the long tail is on. Mean above median: right (positive). Mean below: left (negative).
- One past answer key calls a left-skewed set positively skewed. Check the side of the tail yourself.
- No past mid-sem paper looked at asks for levels of measurement by themselves; they decide which measure is allowed.
- Practise: mean, median, mode and skew of 10 to 15 unsorted values by hand, with a sentence on what they say; mean of one frequency table.
