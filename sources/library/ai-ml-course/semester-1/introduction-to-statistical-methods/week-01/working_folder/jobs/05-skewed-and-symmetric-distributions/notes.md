# Facts for "Symmetric and skewed data: reading the shape from mean, median and mode"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- mean, total divided by count. also deviations from the mean, which add to 0: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- mode, value that turns up most often. also the 13 days of server failures, a set with two modes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- median, middle value of the sorted data. also percentiles, p50: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- two data sets with the same mean, median and mode that still differ, one of them not symmetric: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/
- standard deviation, built in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- histogram, normal distribution, univariate analysis, and why a skewed column troubles the rules for outliers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- outlier, mistake or true case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- distribution, first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- symmetric binary attribute: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- symmetric matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- energy data of the first Machine Learning assignment, target with mean 98 Wh and median 60 Wh: /library/ai-ml-course/semester-1/introduction-to-machine-learning/assignment-1/01-the-data-and-its-faulty-sensors/

## What problem this solves
- mean, median and mode of one column can disagree. the way they disagree shows the shape of the data, without drawing it
- energy data (link): a few large readings pull the target's mean up to 98 Wh, median stays at 60 Wh
- the shape helps decide which single number describes a column fairly, and how its outliers are looked for (link: finding outliers)
- one-line reminders with links: mean, mode, median

## The shape of a data set. Figure `shapes`
- **distribution** of a data set: how often each value comes up (link)
- dot plot: one dot per value, equal values stacked
- histogram: values counted in ranges, counts drawn as bars (link: finding outliers). many measured values and narrow ranges: outline of the bars close to a smooth curve
- **peak**: a high point of the shape. value under the highest peak: the mode
- **tail**: a side of the shape where the values thin out
- `shapes`: three dot plots, 25 values each, one axis 1 to 13. three measures drawn as lines, and written beside each name in their order from left to right
  - top: peak at 3, long tail to the right, out to 11. mode 3, median 4, mean 4.56
  - middle: piled evenly about 7. all three 7
  - bottom: mirror image of the top. mean 9.44, median 10, mode 11
- **symmetric**: two matching sides
- **skewed**: one long tail. named after the side of the long tail
  - **right skew**, also **positive skew**: tail to the right, towards larger values
  - **left skew**, also **negative skew**: tail to the left, towards smaller values
- in a symmetric set with one peak the three measures sit together. in a skewed set with one peak and a smooth shape they usually spread apart, in the order shown

## Symmetric. Figure `mirror`
- question for the reader, before the figure: half the values lie below the centre and half above. does that make a set symmetric?
- `mirror`: symmetric set and right-skewed set, dashed line at each median. symmetric: 10 below 7, 10 above. right-skewed: 10 below 4, 10 above too. furthest values: 4 below and 4 above, against 2 below and 7 above
- answer: no. every data set has as many places in the sorted list before the middle as after it, since the median is defined that way
- so a class where half did well and half did not can have marks of any shape
- **symmetric**, exact: one side a mirror image of the other about a centre line. for every value a given distance below the centre, one the same distance above it
- third meaning of the word: the other two are the symmetric binary attribute and the symmetric matrix (links)
- why the three meet at the centre, symmetric set with one peak:
  - mode: a single peak has no mirror partner, so it can only be at the centre
  - median: as many values on one side as on the other
  - mean: each deviation below the centre matched by an equal one above, deviations add to 0, and only the mean has that property (link: mean)
- symmetric with two peaks: mean and median still at the centre, mode not
- the other way round does not hold: three equal measures do not prove symmetry (link: same measures, different data)
- **normal distribution**: bell-shaped (link: finding outliers). one symmetric shape among many. the middle set of `shapes` is a triangle, not a bell. the quiz marks of `peaks` are symmetric with two peaks
- symmetric marks with one peak, for a teacher grading: most students near the average, a few very high or very low, no extreme value pulling the measures apart

## Right skew. Figure `tail`
- question for the reader, before the figure: in the right-skewed set, are there more values on the right or on the left?
- `tail`: same 25 values split two ways. at the mode, 3: 3 values to the left, 7 on it, 15 to the right. at the mean, 4.56: 15 below, 10 above. long tail 6 to 11
- answer: depends on the line. both counts true
- values densest on the left: 19 of 25 from 2 to 5
- the skew is named after neither count, only after the long tail. here 6 to 11, just 6 values, thinly spread
- why mode < median < mean in this set:
  - mode: stays at the peak as long as no tail value becomes as common as 3
  - median: middle position only. more values above the peak than below it, so the 13th of 25 is a 4, one step above the peak
  - mean: uses the size of every value, so far values in the tail pull it up. total 114, $114/25 = 4.56$
  - the 11 moved to 12: mean rises by $1/25 = 0.04$. mode and median unchanged
- familiar case: response times of a web service. most requests a few milliseconds, a few take seconds. mean above the median. so dashboards often show p50, the median, and p99, the time 99 percent of requests stay under, along with or in place of the average

## Left skew
- same picture reflected. peak on the right, long tail to the left, order mean < median < mode
- bottom set of `shapes`: 9.44, 10, 11
- "negative" = direction of the tail on the number line, towards smaller numbers. question for the reader: does negative skew need negative values? -> no. marks from 0 to 100 can be left-skewed, none below zero

## Reading the shape from three numbers. Demo `move`
- for smooth data with one peak, the usual order:

| Shape | From left to right |
| --- | --- |
| right skew (positive) | mode < median < mean |
| symmetric | mean = median = mode |
| left skew (negative) | mean < median < mode |

- also written from the largest down: mean > median > mode for a right skew. same rule
- when mode and median are hard to tell apart or equal, mean against median still gives the lean
- `move`: marks out of 100 as a smooth curve. slider moves the long tail from the left side, through symmetric, to the right side. mode dotted, median dashed, mean solid, numbers above
- question for the reader, before the demo: as the tail grows, which line ends up furthest from the peak?
- answer, after the demo: the mean, on the side of the tail. median between mode and mean. all three meet, at 50, only at the symmetric position. slider fully right: mode about 14.3, median about 20.1, mean about 22.2

## A real case. Figure `servers`
- 13 daily counts of server failures (link: mode)
- question for the reader, before the figure: work out the three measures. which way do the counts lean?
- `servers`: five steps. sorted 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. mode 3, five times. median, the 7th, 3. mean $63/13 \approx 4.85$. last step: dot plot, mode and median together at 3, mean to their right, 26 far out alone
- mean > median = mode: leans right. mostly the work of one value, the 26
- 8 in place of 26: mean $45/13 \approx 3.46$, mode and median still 3
- small sets of whole numbers: two measures often equal. the third still shows the lean

## Two or more peaks. Figure `peaks`
- **bimodal**: two modes (link: mode). for a shape the word is also used for two separate peaks, even of unequal height
- **multimodal**: more than two
- two peaks often mean two groups mixed in one column. often, not always
- `peaks`: quiz marks out of 10, 20 students, about half had covered the topic. modes 3 and 8, four students each. mean and median 5.5, in the valley. nobody scored 0, 5 or 6
- question for the reader, before the figure: two groups of students, one that knew the topic and one that did not. where does the mean fall?
- the set is symmetric, so mean = median. neither describes a typical student. two modes, not one. the order rule does not apply
- useful summary of one variable with several peaks: the peaks themselves, or each group on its own once the groups are known
- a different matter: a table with several columns. each column has its own shape and its own three measures, worked out one column at a time, univariate analysis (link: finding outliers)

## Empirical relation
- data with one peak, symmetric or moderately skewed: the three measures often keep about the same spacing

$$
\text{mode} \approx 3\,\text{median} - 2\,\text{mean}
$$

- $\approx$: about equal to
- mode, median, mean: the three measures of one and the same data set
- **empirical relationship**: supported by observation many times, not proved by theory. so a rule of thumb
- rearranged: $\text{mean} - \text{mode} \approx 3\,(\text{mean} - \text{median})$. the median lies about a third of the way from the mean to the mode
- right-skewed set of `shapes`, median 4, mean 4.56:

$$
\begin{aligned}
3 \times 4 - 2 \times 4.56 &= 12 - 9.12 \\
&= 2.88
\end{aligned}
$$

- close to the actual mode, 3
- can be far off for heavily skewed data and for unusual shapes, such as two peaks or separate clusters

## Which measure to report
- keep this as its own heading: the mode post and the median post send readers here for it, with the month's total
- two things decide: the shape, and the question. skew alone cannot decide
- rule of thumb, data with one peak: mean for symmetric or moderately skewed data. median for heavily skewed data, since a long tail pulls the mean away from where most values lie, and the median stays among them
- question for the reader: the server failures are skewed. how many repairs to plan for in a 30-day month?
- typical day: 3 failures, by median and by mode
- total: only the mean gives it. $30 \times 63/13 \approx 145$ failures, if the month is like these 13 days. with the median: $30 \times 3 = 90$, too few
- the day with 26 is part of the total. a measure that ignores it answers this question wrongly
- question for the reader: can one column be skewed both ways? -> no. one column, one shape: right skew, left skew, symmetric, or something none of these words fits, such as two peaks. two columns of one table can have different shapes, each read on its own

## Exam marks. Figure `marks`
- shape of a class's marks tells a teacher about the paper before any answer script is read
- 30 students, two papers. each paper ten questions of 10 marks, no part marks, so every mark a multiple of 10 from 0 to 100
- question for the reader, before the figure: easy paper, peak at the high marks. did most students score above the mean or below it?
- `marks`: histogram of each paper, number of students (count) printed under each mark
  - easy: mode 80, median 75, mean 68. left skew
  - hard: mirror image. mode 20, median 25, mean 32. right skew
- reading a histogram: horizontal axis, the values, here marks. vertical axis, the frequency, here number of students. mode read on the horizontal axis: 80, a mark. the bar's 9 is how many students got 80, not the mode
- easy paper: a few low marks, tail down to 10, pull the mean below the median. 20 of 30 above the mean, 10 below. teacher: most of the class handled it well, look at the few low scores one by one. grading harder at the top, many students close together
- hard paper: a few strong students, tail up to 90, pull the mean above the median. 20 of 30 below the mean, 10 above. teacher: was the paper too hard, or a topic not taught well enough? grades set with that in mind
- general, needs mean below median: at least half the values are above the mean. mean above median: at least half are below it
- in both papers the shape leads to a decision, the purpose of statistics

## A set that breaks the rule. Figure `zeros`
- the order of the three: usual for smooth data with one peak, a rule of thumb, not a theorem. it can fail even there
- question for the reader, before the figure: must the median lie between the mean and the mode?
- seven values: 0, 0, 0, 85, 87, 88, 89. could be daily output of a system down for three days
- `zeros`: three steps and a number line. mode 0, three times. median, the 4th, 85. mean $349/7 \approx 49.86$. order mode < mean < median
- answer: no. here the median is outside the stretch from mode to mean
- mean against median: $49.86 < 85$, left skew. the tail is the three zeros, far below the cluster 85 to 89
- second check, **sample skewness**: the usual single number for skew. built from the cubed deviations from the mean, and it has the sign of their sum. positive for a right skew, negative for a left skew, 0 for a symmetric set
  - why cubes: a cube keeps the sign of the deviation, and far values count much more than near ones
  - three zeros: together about $-372{,}000$. four large values: together about $+210{,}000$. sum about $-162{,}000$, negative: left skew
- deeper: a simpler number for skew, $(\text{mean} - \text{mode})$ divided by the standard deviation (link: standard deviation). needs a single mode. positive: mean to the right of the mode. here it is positive, against the other two checks
- mean against mode: $0 < 49.86$, points to a right skew. the checks disagree
- why: no smooth single peak. two separate clusters. "skewed" fits only loosely
- the empirical relation fails too:

$$
\begin{aligned}
3 \times 85 - 2 \times 49.86 &= 255 - 99.72 \\
&= 155.28
\end{aligned}
$$

- actual mode 0. nowhere near
- other orders occur, such as mean < mode < median (a question at the end)

## Removing the zeros first
- question for the reader: are the three zeros outliers, to be dropped before anything else?
- outlier: a value far from the rest, an error or a true case. only checking tells which (link: data quality)
- three of seven values: a cluster, not one stray point
- if they are days the system was down: the days a manager most wants to know about. removing them hides them
- removed only if a check shows an error, such as a meter that recorded nothing while the system ran
- next: two sets can share all three measures and still differ (link: same measures, different data)

## Symbols
No table needed. $\approx$ "about equal to", $<$ "less than", both said once in the text.

## To remember
- skew named after the side of the long tail. right (positive): towards larger values. left (negative): towards smaller
- smooth data, one peak, usual order from left to right: right skew mode < median < mean. left skew mean < median < mode. symmetric: all equal. mean furthest towards the tail
- as many sorted places before the median as after it: true of every set. symmetric: one side mirrors the other. normal distribution: one symmetric shape among many
- mean below median: at least half the values above the mean, as on the easy paper. mean above median: at least half below it, as on the hard paper
- the order, and $\text{mode} \approx 3\,\text{median} - 2\,\text{mean}$: rules of thumb. often fail with two peaks or separate clusters
- which to report: shape and question. median for a typical value of heavily skewed data. mean for a total
- a cluster of odd values: check before removing anything

## Test yourself
1. marks on a test: mean 62, median 70, mode 74. shape, side of the long tail, and did at least half the students score above the mean? -> left skew (negative), mean < median < mode. tail on the left, towards low marks. yes: at least half the marks are 70 or more, and 70 is above 62
2. seven commute times in minutes: 12, 14, 14, 15, 16, 18, 41. mode, median, mean, shape, and which describes a typical day? -> mode 14. median 15, the 4th. mean $130/7 \approx 18.57$. mode < median < mean, right skew, pulled by the 41. typical day: median, 15. total time over the seven trips: needs the mean
3. find the error: "Half the values lie below the median and half above it, so the data are symmetric." -> true of the middle of any sorted list. symmetric means mirror image. right-skewed set of `shapes`: 10 on each side of its median, not symmetric
4. build nine whole numbers with mean < mode < median -> one answer: 0, 2, 9, 9, 10, 11, 12, 13, 14. mode 9. median the 5th, 10. mean $80/9 \approx 8.89$. the two low values pull the mean below the mode
5. energy target of the Machine Learning assignment (link): median 60 Wh, mean 98 Wh. shape? work out $3 \times \text{median} - 2 \times \text{mean}$. why can it not be the mode? -> right skew, mean above median. $180 - 196 = -16$ Wh. no reading is below 10 Wh. heavily skewed (skewness 3.32), and the relation is for symmetric or moderately skewed data
6. sketch a left-skewed curve from memory. mark mode, median, mean, and the long tail -> peak towards the right, long tail to the left. from left to right mean, median, mode, the mode at the peak
