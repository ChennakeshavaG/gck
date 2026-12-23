# Facts for "Quartiles, the five point summary and the interquartile range"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- median and quartiles by hand, from positions in the sorted list. reading the value at a position such as 2.25. interquartile range and quartile deviation as measures of spread. the second rule, median of each half

## Links (full addresses, use each once or more)
- median, position $\frac{n+1}{2}$, percentile: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- range, variance, standard deviation: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- box plot, fences, why the parts of the box differ in width; the next post: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/
- quartiles first met, outliers, IQR rule, median of each half used there: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- skewed and symmetric data: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- 13 days of server failures: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/

## What problem this solves
- mean and standard deviation use the size of every value, so one extreme value moves both
- wanted: a short description of a column that an extreme value disturbs less: five values read from the sorted list
- uses: a box plot draws the five. fences built from the quartiles flag outliers before a model is trained (link: finding outliers). pandas `df.describe()` prints them for a numeric column as min, 25%, 50%, 75%, max
- here: found by hand

## Five numbers. Figure `summary`
- **five point summary**, also five-number summary: minimum, first quartile $Q_1$, median, third quartile $Q_3$, maximum
- running example, nine values: 11, 12, 13, 16, 16, 17, 17, 18, 21
- `summary`: the nine as a dot plot with the five lines. 11, 12.5, 16, 17.5, 21
- **quartile**: one of three values that cut the sorted data into four parts with about equal counts
  - $Q_1$: 25 percent mark, about a quarter of the values below
  - $Q_2$: the median, 50 percent mark
  - $Q_3$: 75 percent mark
- quartiles are values on the scale of the data, not places in the list. so the gaps between them can differ: 12.5 to 16 is 3.5, 16 to 17.5 is 1.5

## Median by position. Figures `median`, `guesses`
- same three steps for median and quartiles: sort ascending, work out a position, read the value there. minimum and maximum: first and last of the sorted list
- $n$ values: median at position $\frac{n+1}{2}$, counted from 1 at the smallest (link: median)
- the formula gives a place, not a value. so data must always be sorted first. recorded order 1, 15, 5, 5, 6, 3, 5, 2, 3: the 5th is 6, not the median
- `median`: those nine sorted, 1, 2, 3, 3, 5, 5, 5, 6, 15. position $(9+1)/2 = 5$, median 5. then 20 added, $n = 10$, position 5.5, 5th and 6th values both 5, median $(5+5)/2 = 5$
- even count: position ends in .5, median is the average of the two values either side. two equal neighbours: that same value. had they been 5 and 6: 5.5
- check a formula on a case with a known answer: nine values, the middle has four on each side, the 5th
- question for the reader, before the figure: try $\frac{n-1}{2}$ and $n + \frac{n+1}{2}$ on $n = 9$
- `guesses`: $\frac{n+1}{2}$ gives 5, four each side. $\frac{n-1}{2}$ gives 4, 3 below and 5 above. $n + \frac{n+1}{2}$ gives 14, no 14th value
- why the 1 in $n+1$: positions counted from 1. middle of positions 1 to $n$ is their average, $\frac{1+n}{2}$

## Quartiles by position. Figure `quartiles`
- the **position rule**, for $k = 1, 2, 3$:

$$
\text{position of } Q_k = \frac{k(n+1)}{4}
$$

- $n$ number of values, positions counted from 1 in the sorted list. needs at least 3 values: with fewer, a position falls outside the list
- $k = 2$: $\frac{2(n+1)}{4} = \frac{n+1}{2}$, the median
- nine values: $\frac{10}{4} = 2.5$, $\frac{20}{4} = 5$, $\frac{30}{4} = 7.5$
- `quartiles`: $Q_1 = (12+13)/2 = 12.5$. $Q_2$ = 5th value = 16. $Q_3 = (17+18)/2 = 17.5$
- positions evenly spaced, 2.5 places apart. the values they pick are not

## A position such as 2.25. Figure `interp`
- eight values, the nine without the 21: 11, 12, 13, 16, 16, 17, 17, 18
- $Q_1$ position $\frac{8+1}{4} = 2.25$, between the 2nd value, 12, and the 3rd, 13
- question for the reader, before the figure: what number sits at position 2.25?
- `interp`: a ruler from 12 to 13. a quarter of the way: 12.25. then $Q_3$ at $\frac{3 \times 9}{4} = 6.75$, 6th and 7th values both 17, so 17
- whole part of the position: which value to start from. fractional part: how far to go towards the next value

$$
Q = x_{(i)} + f \, \bigl( x_{(i+1)} - x_{(i)} \bigr)
$$

- position is $i + f$: $i$ whole part, $f$ fractional part. $x_{(i)}$, "x sub i in brackets", the $i$-th value of the sorted list. round brackets mean a place in sorted order. $x_{(i+1)} - x_{(i)}$: the gap between the neighbours. $f = 0$: the $i$-th value itself, no neighbour needed
- $Q_1$ of the eight: $i = 2$, $f = 0.25$: $12 + 0.25 \times (13 - 12) = 12.25$
- called linear interpolation. same as `lerp(a, b, t)` in graphics code: start at $a$, go the fraction $t$ of the way to $b$
- gap size matters too: neighbours 12 and 14, gap 2, position 2.25: $12 + 0.25 \times 2 = 12.5$
- equal neighbours: gap 0, quartile is that value whatever the fraction. so $Q_3 = 17$. median at 4.5 between 16 and 16: 16
- five point summary of the eight: 11, 12.25, 16, 17, 18

## Shortcuts that fail. Figure `wrong`
- question for the reader, before the figure: three shortcuts for a position such as 2.25, which fail and why? (a) sum of the two neighbours divided by 4. (b) average of the two neighbours. (c) for a position ending in .75, gap divided by 4
- `wrong`: where each lands
  - (a) $(12+13)/4 = 6.25$. a quartile never lies outside its two neighbours, 12 and 13. the 4 of $\frac{n+1}{4}$ belongs to the position, not to the values
  - (b) 12.5 in place of 12.25. the average is the rule for $f = 0.5$. right for the nine values, whose positions were 2.5 and 7.5. for unequal neighbours right only at .5
  - (c) gap divided by 4 is the rule for $f = 0.25$ only (or gap 0). at .75: 0.75 times the gap. neighbours 12 and 14: shortcut 12.5, right answer $12 + 0.75 \times 2 = 13.5$
- $Q_3$ of the eight hides mistake (c): gap 0, both ways give 17

## Only four fractional parts. Demo `count`
- can a position be awkward, such as 2.3? no. $\frac{k(n+1)}{4}$ is a whole number divided by 4, so it ends in one of four:

| position ends in | where it lies | value |
| --- | --- | --- |
| .0 | on a value | that value |
| .25 | a quarter of the way to the next | lower + 0.25 × gap |
| .5 | halfway | average of the two |
| .75 | three quarters of the way | lower + 0.75 × gap |

- median's position: ends in .0 or .5 only
- `count`: row of sorted values, starts with the eight above. buttons "fewer", "more" remove or add the largest value, "reset". from 4 to 12 values. with 9 it is the nine-value example. shows the three positions, and the working for each value
- question for the reader, before the demo: how far does each position move when one value is added?
- answer, after the demo: $Q_1$ a quarter of a place, median a half, $Q_3$ three quarters
- all three positions whole when $n + 1$ is a multiple of 4: $n = 3, 7, 11, \dots$. then every quartile is a value of the data

## Interquartile range and quartile deviation. Figure `spread`
- **interquartile range**, IQR, also **mid-spread**: width of the middle half of the sorted data

$$
\text{IQR} = Q_3 - Q_1
$$

- nine values: $17.5 - 12.5 = 5$. eight: $17 - 12.25 = 4.75$
- **quartile deviation**, QD: half of it

$$
\text{QD} = \frac{\text{IQR}}{2} = \frac{Q_3 - Q_1}{2}
$$

- nine: 2.5. eight: 2.375
- QD as a distance: from the midpoint between $Q_1$ and $Q_3$ to either of them. midpoint need not be the median: nine values, midpoint 15, median 16
- question for the reader, before the figure: the 21 becomes 40. which of range, standard deviation, IQR change?
- `spread`: range 10 to 29, sample standard deviation $s$ 3.16 to 8.69, both nearly triple. IQR stays 5
- why: IQR of the nine is read from the 2nd, 3rd, 7th and 8th values. values further out than those, here 11 and 21, can move further out without changing it
- limits: moving a value it is read from does change it, such as 12 down to 10 or 18 up to 25. adding a value changes $n$, so the positions move too, each by at most three quarters of a place. so "the IQR ignores extremes" holds for how far out the extremes lie, and only while they are few: fewer than about a quarter of the values on either side
- range: only the two extreme values. standard deviation: squares each deviation from the mean (link). one far value counts heavily in both

## IQR or standard deviation
- no fixed rule. follows from what each uses
- standard deviation: every value, goes with the mean. suits roughly symmetric data without extreme values
- IQR: only the middle half, goes with the median. suits skewed data (link) and data with outliers
- example, response times of a web service: a few slow requests pull mean and standard deviation up. median and IQR stay with the typical requests
- quartile deviation: same information as the IQR, halved. choosing between QD and standard deviation: same reasons. IQR is the one usually reported, and the length of the box in a box plot (link)

## A second rule: the median of each half. Figure `halves`
- quartiles are worked out by more than one rule. on the same data the answers can differ, none is a mistake
- this subject: position rule as the main one, but some of its worked examples use the median of each half. know both, use one all the way through, and name it beside the answer
- **median of each half**: sort. median cuts the list into a lower and an upper half. $Q_1$ is the median of the lower half, $Q_3$ of the upper half. used in Finding outliers (link)
- twelve response times of a service in ms, sorted: 12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65
- `halves`, top: median $(22+24)/2 = 23$. lower half 12, 15, 18, 19, 21, 22: $Q_1 = (18+19)/2 = 18.5$. upper half 24, 25, 27, 29, 31, 65: $Q_3 = (27+29)/2 = 28$. IQR 9.5
- question for the reader, after that: same twelve by the position rule?
- position rule: $n + 1 = 13$. $Q_1$ at 3.25: $18 + 0.25 \times 1 = 18.25$. median at 6.5: 23. $Q_3$ at 9.75: $27 + 0.75 \times 2 = 28.5$. IQR 10.25
- same median under both. quartiles close, not equal. five point summaries: halves 12, 18.5, 23, 28, 65. position rule 12, 18.25, 23, 28.5, 65. fences built from either flag 65 as an outlier (link: box plots)
- odd count: a choice is needed. here the middle value is left out of both halves
- `halves`, bottom: nine values, middle 16 left out. lower half 11, 12, 13, 16: 12.5. upper half 17, 17, 18, 21: 17.5. same as the position rule here. some books keep the middle value in both halves: 13 and 17

## What programs do. Figure `rules`
- NumPy's default, also used by `df.describe()`: quartile $k$ at position $1 + \frac{k(n-1)}{4}$, then the same interpolation between neighbours
- `rules`: $Q_1$ and $Q_3$ of the eight values under the three rules. $Q_1$ at three places between 12 and 13: 12.25, 12.5, 12.75. $Q_3$ between two equal values: 17 under all three
- $Q_1$, $Q_3$, IQR in each cell:

| rule | nine values | eight values |
| --- | --- | --- |
| position rule | 12.5, 17.5, 5 | 12.25, 17, 4.75 |
| median of each half | 12.5, 17.5, 5 | 12.5, 17, 4.5 |
| NumPy default | 13, 17, 4 | 12.75, 17, 4.25 |

- twelve response times, NumPy default: 18.75, 27.5, IQR 8.75
- the rules pick slightly different positions. with thousands of rows, neighbouring values usually lie close together, so the answers are almost the same. with few values, a value near a fence can be flagged under one rule and not under another
- NumPy can use the position rule:

```python
import numpy as np
x = [11, 12, 13, 16,
     16, 17, 17, 18]
q = [0.25, 0.5, 0.75]
print(np.quantile(x, q))
# [12.75 16.   17.  ]
print(np.quantile(x, q,
    method="weibull"))
# [12.25 16.   17.  ]
```

- `method="weibull"`: NumPy's name for the position rule. fraction $p$ (0.25, 0.5 or 0.75) at position $p(n+1)$. needs NumPy 1.22 or later
- spreadsheet: `QUARTILE.EXC` position rule, `QUARTILE.INC` NumPy's default

## Symbols
- $n$: number of values
- $Q_1$, $Q_2$, $Q_3$, "Q one", "Q two", "Q three": first quartile, median, third quartile
- $k$: which quartile, 1, 2 or 3
- $x_{(i)}$, "x sub i in brackets": the $i$-th value of the sorted list
- $i$, $f$: whole part, fractional part of a position
- IQR: interquartile range, $Q_3 - Q_1$
- QD: quartile deviation, half the IQR
- $s$: sample standard deviation

## To remember
- five point summary: minimum, $Q_1$, median, $Q_3$, maximum
- sort first. quartile $k$ at position $\frac{k(n+1)}{4}$
- at position $i + f$: $i$-th value plus $f$ times the gap to the next. average of the neighbours only at .5, or when they are equal
- a quartile position ends in .0, .25, .5 or .75. the median's in .0 or .5
- IQR $= Q_3 - Q_1$, spread of the middle half. QD is half of it
- a few extreme values can move further out without changing the IQR. IQR for skewed data or data with outliers, standard deviation for roughly symmetric data without
- median of each half and NumPy's default can give other quartiles. name the rule used

## Test yourself
1. ten sorted values 4, 6, 8, 9, 10, 12, 15, 16, 20, 25, position rule: five point summary, IQR, QD? -> $Q_1$ at 2.75: $6 + 0.75 \times 2 = 7.5$. median at 5.5: $(10+12)/2 = 11$. $Q_3$ at 8.25: $16 + 0.25 \times 4 = 17$. summary 4, 7.5, 11, 17, 25. IQR 9.5. QD 4.75
2. same ten values, median of each half: $Q_1$, $Q_3$, IQR? -> lower half 4, 6, 8, 9, 10: 8. upper half 12, 15, 16, 20, 25: 16. IQR 8
3. find the error: "$Q_3$ is at position 6.75, between the values 20 and 24, so $Q_3 = 20 + (24 - 20)/4 = 21$." -> gap divided by 4 fits only .25 (or gap 0). at .75: $20 + 0.75 \times 4 = 23$
4. IQR or standard deviation, and why? (a) delivery times of parcels, most one to three days, a few lost for weeks. (b) heights of 500 adults, histogram a symmetric bell -> (a) IQR: skewed, long tail of lost parcels pulls the standard deviation up. (b) standard deviation: symmetric, no extreme values, uses every value
5. why can a quartile position never be 4.3? for which $n$ do all three quartiles land exactly on values of the data by position? -> $k(n+1)$ whole, divided by 4: ends in 0, .25, .5, .75. $n + 1$ a multiple of 4: 3, 7, 11, 15 and so on
6. 13 daily counts of server failures (link: mode), sorted: 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. position rule: five point summary, IQR? the 26 replaced by 8: IQR? -> $Q_1$ at 3.5, between 2 and 2: 2. median 7th value: 3. $Q_3$ at 10.5, between 4 and 6: 5. summary 0, 2, 3, 5, 26. IQR 3. with 8: still the largest, 10th and 11th values still 4 and 6, IQR stays 3, only the maximum changes, to 8
7. sketch a sorted row of ten boxes from memory. mark the three quartile positions (position rule). which boxes is each quartile read from? -> 2.75, 5.5, 8.25. $Q_1$ from the 2nd and 3rd, three quarters of the way. median from the 5th and 6th, halfway. $Q_3$ from the 8th and 9th, a quarter of the way

## Figures and demo, where they help
- `summary`: five numbers. `median`, `guesses`: median by position. `quartiles`: position rule. `interp`: position 2.25. `wrong`: shortcuts. demo `count`: after the table of fractional parts. `spread`: IQR. `halves`: second rule. `rules`: what programs do
