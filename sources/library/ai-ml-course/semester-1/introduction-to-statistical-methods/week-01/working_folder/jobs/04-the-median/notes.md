# Facts for "The median, and which of the three to use"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- mean, total divided by count. also the ten getting-ready times, the 332 children and their hours of TV: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- mode, value that turns up most often. also the 13 days of server failures, the ranges used when no value repeats: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- levels of measurement (nominal, ordinal, interval, ratio), and the proportion: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- symmetric and skewed data, what a gap between mean and median says about shape, a rule of thumb for which measure to report: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- the other two quartiles, found by position in the sorted list: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/
- median used to fill missing values, and the five salaries whose largest can grow without moving the median: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- box plot, quartiles: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- outlier, first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/

## What problem this solves
- a column with a few very large values: the mean is pulled towards them, away from most of the data. wanted: a centre that ignores how large they are
- median: third of the three measures of central tendency, single numbers standing for the centre of a data set. the other two: mean, mode (links, one-line meaning each)
- machine learning: fills gaps in a column with a few very large values (link: cleaning data). line inside a box plot (link: finding outliers)

## Middle of the sorted data. Figure `funds`
- question it answers: which value sits in the middle, as many values below as above
- first step: sort, ascending. descending gives the same middle, list only reversed
- seven small-cap growth funds with low risk (small-cap: funds that buy shares of small companies), three-year annualised returns in percent, already sorted: 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9
- `funds`: three steps, the sorted row, middle position 4, value there 22.4 with 3 below and 3 above
- **median**: the value that divides the sorted data into two equal parts, half the values below, half above. exact form of "half" further down
- **rule 1**, odd count: median = middle-ranked value, the one in the middle position after sorting. here 22.4, 4th of 7, the return of one of the funds
- the mean is not such a middle: 13 daily counts of server failures (link: mode), mean $63/13 \approx 4.85$. 10 of the 13 counts below it, only 3 above
- value in the middle of an unsorted list: not a median either, see next example

## Even count. Figure `times`
- ten times in minutes from home to the office. same ten numbers as the getting-ready times (link: mean). in the order of the days: 39, 29, 43, 52, 39, 44, 40, 31, 44, 35
- in that order the two in the middle are 39 and 44, average 41.5
- question for the reader, before the figure: is 41.5 the median?
- `times`: four steps, the unsorted row, the sorted row, middle position 5.5, the average of 39 and 40
- answer: no. 6 of the ten times below 41.5, 4 above. middle taken before sorting
- sorted: 29, 31, 35, 39, 39, 40, 43, 44, 44, 52. middle falls between the 5th, 39, and the 6th, 40
- **rule 2**, even count: no single middle value, so median = average of the two middle-ranked values

$$
\begin{aligned}
\text{median} &= \frac{39 + 40}{2} \\
&= 39.5
\end{aligned}
$$

- 5 times below 39.5, 5 above
- no trip took 39.5 minutes. with an even count the median need not be a value of the data. same for the mean, with any count
- mean of the same ten: $396/10 = 39.6$, almost equal to the median. expected when values are roughly balanced about the middle, none far out on one side

## One formula for both rules
- $n$ values, at least one, sorted ascending, positions counted from 1 at the smallest:

$$
\text{position} = \frac{n + 1}{2}
$$

- gives a place in the sorted list, not the median itself
- 7 funds: $(7 + 1)/2 = 4$, the 4th value
- 10 times: $(10 + 1)/2 = 5.5$. halfway between the 5th and 6th values = their average = rule 2
- 13 server failures: $(13 + 1)/2 = 7$, the 7th value
- odd $n$: always a whole position. even $n$: always ends in a half
- indices from 0: position $(n + 1)/2$ is index $(n - 1)/2$. odd $n$: integer division makes that `n / 2`. even $n$: the two middle indices are `n / 2 - 1` and `n / 2`
- Java, array not empty. copy exactly:

```java
// sorted: values, ascending
int n = sorted.length;
int mid = n / 2;
double median;
if (n % 2 == 1) {
  median = sorted[mid];
} else {
  median = (sorted[mid - 1]
      + sorted[mid]) / 2.0;
}
```

- check: $n = 7$, `mid` 3, the 4th value. $n = 10$, indices 4 and 5, the 5th and 6th values

## Moving an extreme value further out. Figure `failures`
- **outlier**: a value far from the rest (link: data quality)
- 13 server failures sorted: 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26
- question for the reader, before the figure: change the 26 to 8. what happens to the median, and to the mean?
- `failures`: the sorted 13 twice, last value 26 and then 8. 7th value 3 both times. mean about 4.85, then $45/13 \approx 3.46$
- median 3 in both. with 2,600 in place of 26 still 3
- reason: sorting. after sorting, the extreme value sits at one end. the median reads only the value, or two values, in the middle position. making the end value larger or smaller changes nothing as long as it stays at that end
- needs at least three values. with one or two values the end values are the middle
- mean: uses the size of every value, so the 26 pulls it above all but three of the counts. median: uses only the order
- same point in the salaries of the cleaning-data post (link)
- "stays at that end" matters. a value moved across the middle can change the median. eight heights in cm: 165, 170, 162, 158, 155, 130, 170, 180
  - sorted: 130, 155, 158, 162, 165, 170, 170, 180. position 4.5, median $(162 + 165)/2 = 163.5$. unsorted middle pair is 158 and 155: sorting first matters
  - 130 changed to 120, further out: median still 163.5. mean from 161.25 to 160
  - 130 corrected to 180, from the low end to the high end: 155, 158, 162, 165, 170, 170, 180, 180. median $(165 + 170)/2 = 167.5$
  - totals: 1290, 1280, 1340. means 161.25, 160, 167.5

## Demo `move`
- the ten times, nine fixed, the largest, 52, as a blue dot. drag it, or tap the line to move it there. range 20 to 140 minutes
- shows: sorted row with the middle pair outlined, median (dashed line), mean (solid line), both numbers. Reset puts the time back at 52
- questions for the reader, before the demo: how far left before the median changes? how far can the median move at most?
- answers, after the demo:
  - moved time 40 or more: median 39.5. mean climbs 0.1 minute for each minute of the move, a tenth, since there are ten values
  - below 40: moved time passes the 40 into the lower half, middle pair 39 and 39, median 39 however far left
  - so this one time, wherever it goes, puts the median only at 39 or 39.5. true of the 52 in this list, not of every value in every list

## Adding a value. Figure `added`
- a move leaves the count alone. a new value changes the count, so also the middle position
- question for the reader, before the figure: a new fund returns 40.0. what is the median of the eight?
- `added`: seven funds, median 22.4 at position 4. eight funds, position 4.5, median 23.65
- working: $(22.4 + 24.9)/2 = 23.65$
- 400 in place of 40.0: median still 23.65. mean of the eight: about 25.7 with 40.0, about 70.7 with 400. mean of the seven: about 23.6
- one added value shifts the middle position by half. the median moves at most to the next value in the sorted list, or halfway towards it: even count before, the most is the next value; odd count before, the most is halfway
- so an outlier that is added can move the median a little. "never affected by outliers" is too strong. what the median ignores is how far out the value lies: any new return of 24.9 or more gives 23.65
- the new value counts as one value on one side of the middle, like any other
- while fewer than half the values are extreme, the median stays within the range of the other values. from half upwards it can be moved far

## Half below, half above, exactly
- other names of the median: middle score, 50th percentile, second quartile
- **percentile**: the $p$th percentile is the value with $p$ percent of the data below it. so 50th = half the data below = median
- latency dashboard: p50 is the median response time
- **quartiles**: three values that cut the sorted data into four parts with (about) equal counts (link: finding outliers). the second, $Q_2$, is the median. the other two: same idea of a position in the sorted list (link: quartiles)
- "half below and half above" exact only for an even count whose two middle values differ
  - odd count: the median itself is left over. funds: 3 below, 3 above, 1 at the median
  - repeats of the middle value: uneven or smaller parts. server failures (figure `failures`): 4 below 3, 5 equal to 3, 4 above
- always true: at least half the values at or below the median, at least half at or above it. server failures: 9 of 13 each way

## Ordinal data. Figure `survey`
- finding a middle needs an order. averaging needs numbers. so the median works for ordinal data, categories with an order but no measured gaps (link: types of data)
- nine customers, one question on satisfaction, answers in order: unsatisfied 2, neutral 1, fairly satisfied 2, satisfied 4
- question for the reader, before the figure: which answer is in the middle?
- `survey`: nine answers stacked by answer, numbered 1 to 9 in order. 5th: fairly satisfied, the median. tallest stack: satisfied, the mode
- position $(9 + 1)/2 = 5$. median: fairly satisfied. at least fairly satisfied, 6 of 9. at most fairly satisfied, 5 of 9. both at least half
- mean: cannot be found, "satisfied minus neutral" is not a number
- even count with two different middle answers, such as neutral and fairly satisfied: no average of two words. report the median as lying between them
- median: usually the best centre for ordinal data. no mean, and the mode ignores the order
- nominal data, categories with no order, such as blood groups or vehicle types: no median at all. no meaningful sorted row, so no middle position

## Which measure, in real cases. Figure `bus`
- mode: when the most common case is the question. server failures, a manager wanting the usual number in a day. most common type of vehicle among customers: nominal, so the only one of the three there is
- mean: values without extreme ones, and any question about a total. 332 children watched 658 hours of TV (link: mean). mean about 1.98 hours each. of the three, only the mean times the count gives back the total: $658/332 \times 332 = 658$
- median: a typical value when a few values are extreme
- bus: waiting time on each of 30 days, whole minutes. most days a few minutes. one day the bus breaks down, three hours, 180 minutes
- question for the reader, before the figure: which measure gives a typical wait?
- `bus`: 30 waits as dots, axis broken before 180. mode 8, median 9, mean 14.9
- mean: $447/30 = 14.9$ minutes. longer than 26 of the 30 waits. describes almost no day
- median: 9 minutes, a typical wait. 9 with the breakdown, and 9 with that day left out. mean without that day: $267/29 \approx 9.2$
- mode: 8, looks reasonable too, but only because the times were rounded to whole minutes. finely measured values rarely repeat exactly, so the mode of measured data is read from ranges, and depends on how the ranges are drawn (link: mode)
- rounding to the nearest whole minute moves the median by at most half a minute
- so the usual choice for a typical value with a few extreme ones: median
- the question still decides. total time spent waiting in the month: needs the mean, $30 \times 14.9 = 447$ minutes, breakdown included
- rare large values on one side: mean and median move apart, and the gap says something about the shape of the data (link: symmetric and skewed)

## The three side by side
- keep both tables: another post sends readers here for the table of which summary suits which level of measurement
- what each uses decides what an extreme value does to it. second column: an extreme value moved further out on its own side

| | Uses | Extreme value moved further out |
| --- | --- | --- |
| mean | size of every value | pulled along |
| median | middle position | no change |
| mode | most frequent value | no change |

- conditions: median, at least three values. mode, the extreme value occurs once and the mode more than once
- what each needs decides the levels it fits. mode: only same or different. median: an order. mean: equal steps between values, so that adding and dividing mean something. interval and ratio data have equal steps
- table of levels:

| | Levels it fits | How many |
| --- | --- | --- |
| mean | interval, ratio | always one |
| median | ordinal, interval, ratio | one, or between two answers |
| mode | all four | one, several or none |

- read the other way, by level:

| Level | Measures that work |
| --- | --- |
| nominal | mode |
| ordinal | mode, median |
| interval, ratio | mode, median, mean |

- "between two answers": ordinal data with an even count
- categories can also be summarised by a proportion, the share of rows in one category (link: types of data)
- measured interval or ratio data: mode usually means grouping into ranges first
- all three on one list, the eight heights: mean $1290/8 = 161.25$, median 163.5, mode 170 (twice)
- two smaller differences:
  - adding one value: median position shifts by half, at most to the next value. mean moves by an amount that grows with the distance of the new value from the old mean
  - a mode is always a value of the data (a range, when values are grouped). the median always is for an odd count, need not be for an even one. the mean need not be

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $n$ | "n": how many values the data has |
| $\frac{n + 1}{2}$ | "n plus one, over two": position of the median in the sorted list, counted from 1 |
| $p$ | "p": a percentage, as in the $p$th percentile |
| $Q_2$ | "Q two": the second quartile, the same number as the median |

## To remember
- sort first. odd count: the middle value. even count: average of the two middle values. both are position $(n + 1)/2$
- median depends on order, not sizes. moving an extreme value further out leaves it unchanged. adding a value shifts the position by half
- at least half the values at or below it, at least half at or above it. 50th percentile, second quartile $Q_2$
- median: ordinal data and above. mode: every level. mean: interval or ratio
- typical value with a few extreme ones: median. a total: mean. most common category or count: mode

## Test yourself
1. six readings in the order taken: 12, 7, 3, 9, 15, 4. median and mean? -> sorted 3, 4, 7, 9, 12, 15. position 3.5, median $(7 + 9)/2 = 8$. mean $50/6 \approx 8.33$
2. find the error: "The median of 5, 1, 9, 3, 7 is 9, the value in the middle position." -> not sorted. sorted 1, 3, 5, 7, 9, median the 3rd value, 5. 9 is the 3rd value of the unsorted list only
3. which positions give the median of 25 values, and of 40 values? -> $(25 + 1)/2 = 13$, the 13th. $(40 + 1)/2 = 20.5$, average of the 20th and 21st
4. for each, which of the three can be used, and which to report: blood groups of 50 donors; answers on a five-point scale, strongly disagree to strongly agree; monthly salaries of a team of 12 that includes its director; daily rainfall in millimetres, used to plan a reservoir's total intake for a month of 30 days -> blood groups nominal: only the mode. five-point answers ordinal: median and mode, report the median, the middle answer. salaries ratio: all three, the director's salary pulls the mean up, so the median for a typical salary. rainfall ratio: all three, mode from ranges since it is measured. a total needs the mean, 30 times the mean daily rainfall
5. build five values with median 10 and mean 20 -> one answer: 8, 9, 10, 11, 62. 3rd value 10, $100/5 = 20$. any five whose middle value is 10 and whose total is 100. one large value does the pulling
6. draw the seven fund returns as a sorted row of boxes, add a box for a new fund returning 15.0, mark the middle position. new median? -> 15.0, 19.0, 20.8, 22.3, 22.4, 24.9, 26.0, 29.9. position 4.5, between the 4th and 5th boxes. $(22.3 + 22.4)/2 = 22.35$. down from 22.4, position shifted by half
