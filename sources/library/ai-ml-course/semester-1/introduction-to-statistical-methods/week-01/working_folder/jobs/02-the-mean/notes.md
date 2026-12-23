# Facts for "The mean, and what a measure of central tendency is"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- mean used to fill a missing value: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- z-score standardization, min-max normalization, $\mu$ as the mean of a column: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- sample, the values actually collected: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/
- outlier, mistake or true case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- standard deviation, first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- standard deviation, built in full by hand: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- interval and ratio levels: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- mode: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- median: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- symmetric and skewed data, where the three measures disagree: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/

## What problem this solves
- a hundred values: hard to compare or act on. one number standing for all: easy
- mean: the number used most often for this
- machine learning uses it to fill a missing value (link: cleaning data), and as the first step of z-score standardization, rescaling a column to mean 0 and standard deviation 1 (link: feature scaling). those posts gave it in one line, total divided by count. here: built properly

## One number for a whole data set. Figure `times`
- data: time to get ready, out of bed to leaving home, nearest minute, ten work days in a row. question: how long does getting ready take, in one number
- `times`: the ten times as dots on a line, 25 to 55 minutes. mean 39.6 among the dots. largest, 52, alone at the right edge
- mean, good answer: sits among the values, every value helped to set it
- largest value, 52, also one number, poor answer: describes only the slowest morning, says nothing of the other nine
- **measure of central tendency**: a single number describing the centre of a data set, so that it can stand for the whole set. reduces, or summarises, many values to one
- three in common use: mean, median (middle value of the sorted data, link), mode (value that turns up most often, link). each picks the centre its own way. they can disagree (link: symmetric and skewed data)

## Mean of a list. Figure `ready`
- **mean**, also called arithmetic average: sum of the values divided by how many there are. needs at least one value, all numbers that can be added

$$
\bar{x} = \frac{\sum x}{n}
$$

- $x_1$ to $x_n$: the values. $n$: how many. $\sum x$: their total, $x_1 + x_2 + \dots + x_n$. $\sum$: capital sigma, for "sum". $\bar{x}$: "x bar", the mean
- books also write $\bar{Y}$ or $\bar{X}$, after the letter naming the variable
- $\bar{x}$ also called the **sample mean**: mean of the values actually collected, a sample (link: sampling)
- mean of every possible case, the whole population: $\mu$, "mu". feature scaling also writes $\mu$, for the mean of the column being scaled (link)
- worked, times in day order: 39, 29, 43, 52, 39, 44, 40, 31, 44, 35. total 396. count 10. $396 / 10 = 39.6$ minutes
- `ready`: three steps, the values, their total 396, divided by 10
- unit of the mean: the unit of the data. no unit of its own. minutes here, kilograms for weights in kilograms
- no morning took 39.6 minutes: every time was rounded to a whole minute. a mean need not be one of the values, often is not

## Mean as a balance point. Figure `balance`
- **deviation from the mean**: how far a value lies from the mean, with its sign, $x_i - \bar{x}$. $x_i$: the value number $i$. below the mean: negative. above: positive. equal to it: 0
- first morning: $39 - 39.6 = -0.6$
- all ten, day order: $-0.6$, $-10.6$, $+3.4$, $+12.4$, $-0.6$, $+4.4$, $+0.4$, $-8.6$, $+4.4$, $-4.6$
- below the mean add to $-25$, above add to $+25$, all ten: 0
- `balance`: one row per day, a line from the mean to each value as long as its deviation, totals $-25$ and $+25$, a pivot under the mean
- always zero, for any list of numbers with its own mean. reason: taking $\bar{x}$ from each of $n$ values takes $n\bar{x}$ in all, and by the formula of the mean the values add to $n\bar{x}$:

$$
\begin{aligned}
\sum_{i=1}^{n} (x_i - \bar{x}) &= \sum_{i=1}^{n} x_i - n\bar{x} \\
&= n\bar{x} - n\bar{x} = 0
\end{aligned}
$$

- second check, five heights in cm: 165, 170, 162, 158, 155. total 810, mean 162. deviations 3, 8, 0, $-4$, $-7$. $11 - 11 = 0$
- the signs make the sum zero. ten distances without signs: total 50, nothing cancels
- question for the reader, before the answer: ten deviations taken from 40 in place of 39.6, sum? -> each value loses 40, the ten lose 400. $396 - 400 = -4$
- for any number $c$: sum of $x_i - c$ is $\sum x_i - nc$. zero only when $c = \bar{x}$. so the mean is the one point with equal pull from left and right
- picture: equal weights on a (weightless) ruler, one at each value. balances on the mean. hence the pivot in the figure

## Mean of a frequency table. Figure `tv`
- data often come as values with counts. hours of TV watched in a day, 332 children in Bengaluru:

| $x$, hours | $f$, children |
| --- | --- |
| 1 | 104 |
| 2 | 130 |
| 3 | 98 |
| Total | 332 |

- **frequency**, $f$: number of times a value occurs. 104 children watched 1 hour, so frequency of 1 is 104
- **frequency distribution**: table of values with their frequencies
- question for the reader, after this table and before the figure: hours watched in all? mean per child?
- `tv`: three steps. the table as bars. each bar laid on its side as a block, as wide as its children and as tall as their hours, area = hours watched, 104, 260 and 294. same 658 hours spread evenly over 332 children: one flat block 1.98 hours tall
- working, shown after the figure:

| $x$, hours | $f$, children | $fx$ |
| --- | --- | --- |
| 1 | 104 | 104 |
| 2 | 130 | 260 |
| 3 | 98 | 294 |
| Total | 332 | 658 |

- why not simply add 104, 130 and 98 for the hours: that sum, 332, counts children. 104 children watched 1 hour each, 130 watched 2 each, 98 watched 3 each. so value times frequency, column $fx$, then add
- divide by the number of values, here the number of children:

$$
\bar{x} = \frac{\sum f x}{N}
$$

- $fx$: a value times its frequency. $\sum fx$: total over all rows. $N = \sum f$: total of the frequencies, number of values in all

$$
\begin{aligned}
\bar{x} &= \frac{104 + 260 + 294}{104 + 130 + 98} \\
&= \frac{658}{332} \approx 1.98 \text{ hours}
\end{aligned}
$$

- what 1.98 is: the mean. unit: hours, the unit of the values
- meaning: 1.98 hours per child on average, 658 hours between them. no child watched 1.98: the recorded values are 1, 2 and 3
- divisor 332, not 3. 3 rows, but 332 values. $658 / 3$, about 219 hours per row, describes nothing
- plain average of the three values, $(1 + 2 + 3) / 3 = 2$: wrong too, though close. counts each value as if one child had watched it. gives the right mean only by luck, or when all frequencies are equal
- names: some books call such a table **grouped data**, and a plain list with every value written out **ungrouped data**. most books keep "grouped" for values put into ranges, such as 0 to 1 hour. there the middle of each range stands in for its values, and the mean is only an estimate. here values exact, so mean exact

## One formula, not two
- list = frequency table with every frequency 1. each value times 1, $N = 1 + 1 + \dots + 1 = n$, so $\sum fx / N$ becomes $\sum x / n$
- the ten times have two repeats, 39 and 44. as a frequency table:

| $x$, minutes | $f$, days | $fx$ |
| --- | --- | --- |
| 29, 31, 35, 40, 43, 52 | 1 each | 230 |
| 39 | 2 | 78 |
| 44 | 2 | 88 |
| Total | 10 | 396 |

- same total, same count, same mean, 39.6
- SQL, TV data, one raw row per child, no nulls in `hours`:
  - frequency table: `SELECT hours, COUNT(*) AS cnt ... GROUP BY hours`
  - mean of raw rows: `AVG(hours)`
  - mean from the grouped rows: `SUM(hours * cnt) * 1.0 / SUM(cnt)`
  - without `* 1.0`: many databases, PostgreSQL, SQLite and SQL Server among them, divide whole number by whole number as whole numbers and return 1
  - SQL Server also averages a whole-number column in whole numbers: there `AVG(hours * 1.0)`
  - `AVG(hours)` over the three grouped rows: 2, wrong, the plain average of the three values

## Every value counts. Figure `pull`, demo `mark`
- every value contributes to the mean. reason it is called the most stable of the three: for data shaped roughly like a bell, means of repeated samples vary less from sample to sample than their medians do
- holds only while no value lies far from the rest. every value counts, so one extreme value moves the mean too
- ten students, test marked out of 100. nine marks: 58, 62, 64, 66, 67, 68, 69, 70, 70, total 594
  - tenth mark 70: $664 / 10 = 66.4$
  - tenth mark 99: $693 / 10 = 69.3$. next best mark is 70
  - one mark moved by 29, mean moved by 2.9, other nine unchanged. mean now above the marks of 7 of the 10
- `pull`: the same nine marks in two rows, tenth at 70 above, at 99 below. means 66.4 and 69.3, 7 below and 3 above
- **outlier**: a value far from the rest. mistake or true case, only checking tells which (link: data quality)
- rule: moving one of $n$ values by $d$, others fixed, moves the mean by $d / n$. reason: total changes by $d$, count unchanged. bigger pull for a further move, or for fewer values. a move ten times as long pulls ten times as hard
- demo `mark`: ten marks, nine fixed, tenth in blue, starts at 70. touch or drag along the line, 50 to 100. shows the mean of all ten, how far the mark moved and how far the mean moved
- question for the reader, before the demo: how far does the mean move when the tenth mark goes from 70 to 100? -> 3 marks for 30, a tenth of the move. the other nine stay put
- contrast: with three or more values, the median does not move at all when the largest value moves further out (link)
- easy to compute: needs only a running total and a count. mean of a stream kept up to date without storing the values, such as average response time in a monitoring system. exact median needs the values kept and put in order

## Centering data. Figure `center`
- deviations adding to zero: basis of a common step in preparing data for machine learning
- **centering** a column: subtract its mean from every value. each new value = old value's deviation. so new values add to zero, new mean 0
- `center`: the ten times before and after on one axis. whole set moves 39.6 to the left, gaps between dots unchanged
- centered value says at once above or below the mean, and by how much. $-10.6$: a morning 10.6 minutes quicker than the mean
- first half of z-score standardization (link: feature scaling). second half: divide each centered value by the standard deviation, the typical distance of the values from their mean (links: finding outliers, and the post that builds it in full). needs a standard deviation that is not 0, so the values must not all be equal
- result: mean 0, standard deviation 1. often called normalized. same name as min-max normalization, a different rescaling, smallest value to 0 and largest to 1
- outliers dealt with before scaling: one extreme value moves the mean, so moves every centered value
- dealing with an outlier = check first. mistyped mark of 990: removed or corrected. real score of 99: part of the data, stays

## When to use the mean
- data are numbers that can be added, interval or ratio level (link: types of data; interval = equal steps, ratio = equal steps and a true zero). no meaning for shirt colours, or for ratings such as "poor, fair, good"
- no extreme value or outlier pulls it away from where most values lie
- a stable figure is wanted, changing little from sample to sample (roughly bell-shaped data, as above)
- other measures are to be worked out from it:
  - standard deviation
  - coefficient of variation: standard deviation divided by the mean. for ratio data with a mean that is not 0
  - skewness: a number for how lopsided the data are (link: symmetric and skewed data)
- with outliers: median or mode often describes a typical value better (links)
- some questions still need the mean, outliers or not: a total = mean times count. example: hours of TV watched by all the children

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_i$ | "x i": the value number $i$ in the list |
| $n$ | "n": how many values the list has |
| $\sum$ | "sum of", capital sigma: add up what follows |
| $\bar{x}$ | "x bar": the mean of the values collected, the sample mean |
| $\mu$ | "mu": the mean of the whole population |
| $x_i - \bar{x}$ | "x i minus x bar": deviation of a value from the mean |
| $f$ | "f": frequency, how many times a value occurs |
| $N$ | "capital N": total of the frequencies, number of values in all |
| $d$ | "d": how far one value is moved |

## To remember
- measure of central tendency: one number describing the centre of a data set. the three: mean, median, mode
- list: $\sum x / n$. frequency table: $\sum fx / N$, $N$ = total of the frequencies, not the number of rows. list = table with every frequency 1
- mean has the unit of the data, need not be one of the values
- deviations from the mean, with signs, add to zero. true for no other point
- moving one of $n$ values by $d$ moves the mean by $d / n$. one extreme value can pull it away from most of the data
- centering subtracts the mean, leaves mean 0. dividing by the standard deviation as well: z-score standardization

## Test yourself
1. twenty people, cups of coffee a day: 4 said 0, 7 said 1, 6 said 2, 3 said 3. mean, its unit, and why the total is not divided by 4 -> $\sum fx = 0 + 7 + 12 + 9 = 28$, $N = 20$, $28 / 20 = 1.4$ cups a day. 4 rows but 20 values, one per person
2. find the error: "For the TV data, the mean is $(1 + 2 + 3) / 3 = 2$ hours." -> treats each value as if one child had watched it. they occur 104, 130 and 98 times. $658 / 332 \approx 1.98$ hours
3. values 4, 7, 9, 10, 15, mean 9. write the five deviations, check their sum. then the sum of the deviations from 10, without writing them down -> $-5$, $-2$, 0, 1, 6, sum 0. from 10: $45 - 5 \times 10 = -5$
4. build a set of four whole numbers with mean 5, none of them 5 -> one answer: 2, 4, 6, 8. total 20, $20 / 4 = 5$
5. ten marks have mean 66.4. one is changed from 70 to 40. new mean? -> total falls by 30, mean falls by $30 / 10 = 3$, to 63.4
6. center 2, 4 and 9. sketch before and after as dots on one line, mean marked each time. which part of z-score standardization is done, what is the other part? -> mean $15 / 3 = 5$. centered $-3$, $-1$, 4, mean 0. dots keep their gaps, move 5 to the left. first part done. second: divide each centered value by the standard deviation
