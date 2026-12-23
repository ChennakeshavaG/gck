# Facts for "Same mean, median and mode, different data"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
- mean, total divided by count: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- mode, value that turns up most often: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- median, middle value of the sorted data. also quartiles: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- symmetric, right skew, sample skewness, why the three measures meet in a symmetric set: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- range, variance, standard deviation in full, on these same two groups: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- quartile deviation in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/
- z-score standardization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- 3 sigma rule: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- outlier, error or true case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- average of squared distances, met before as a cost: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/

## What problem this solves
- mean, median, mode: each one number for where a column's values sit
- also needed, often in machine learning: how far the values reach from that centre
  - z-score standardization (link): each value's distance from the mean, counted in standard deviations. standard deviation: typical distance of the values from their mean
  - 3 sigma rule (link): flags a value more than three standard deviations from the mean
- two services, same median latency. one answers every request in 40 to 60 ms. the other takes anywhere from 1 ms to 2 seconds. the median alone cannot tell them apart
- two groups of nine values show the gap

## Two groups of nine values. Figure `measures`
- in recorded order, the position carries no meaning:
  - group 1: 2, 8, 5, 3, 7, 8, 5, 2, 5
  - group 2: 1, 15, 5, 5, 6, 3, 5, 2, 3
- question for the reader, before the figure: mean, median and mode of each group?
- one-line reminders with links: mean, mode, median. median position for an odd count $n$, after sorting: $(n+1)/2$. here $(9+1)/2 = 5$, the 5th
- `measures`: four steps for both groups. already shows all the working, so no need to repeat it line by line
  - sorted, because the median needs order. group 1: 2, 2, 3, 5, 5, 5, 7, 8, 8. group 2: 1, 2, 3, 3, 5, 5, 5, 6, 15
  - mode 5: three times in each group, no other value more than twice
  - median 5: the 5th of nine
  - mean 5: both totals 45, $45/9 = 5$
- by these three numbers, the two groups are the same

## What differs. Figure `groups`
- question for the reader, before the figure: same three numbers, so what is different?
- `groups`: two dot plots, one above the other, same scale 0 to 16, line at 5 in both. gaps from the centre to the furthest values marked: 3 and 3 for group 1, 4 and 10 for group 2
- group 1: compact. every value from 2 to 8, at most 3 from the centre on either side
- group 2: more spread out, also called dispersed. eight values from 1 to 6, one value, 15, 10 above the centre
- the 15: an **outlier**, a value far from the rest. error or true case, only checking tells which (link)
- mean, median, mode: where the middle is. nothing about how far the values lie from it. so all three can be equal and the data very different

## Equal measures do not prove symmetry
- tempting conclusion: all three equal, so symmetric. reason it tempts: in a symmetric set with a single mode the three meet at the centre (link: symmetric and skewed)
- question for the reader, before the table: are both groups symmetric?
- **symmetric**, reminder: one side a mirror image of the other. for every value a given distance below the centre, one the same distance above it
- distances from 5, leaving out the three values equal to 5 in each group:

| Group | Below 5, by | Above 5, by |
| --- | --- | --- |
| group 1 | 3, 3, 2 | 2, 3, 3 |
| group 2 | 4, 3, 2, 2 | 1, 10 |

- group 1: exact mirror image about 5
- group 2: not symmetric. the 15 is 10 above, nothing is 10 below. its one far value is on the right, so it leans right
- how the mean still comes out at 5 in group 2: distances below add to $4+3+2+2 = 11$, above to $1+10 = 11$. they balance. four values close by on one side against one near and one far on the other. balance of totals, not a mirror image
- second check, **sample skewness** (link: symmetric and skewed): one number for skew. its sign is the sign of the sum of the cubed deviations. deviation: value minus mean. a cube keeps the sign and makes a far value count much more
- group 2, deviations $-4, -3, -2, -2$ below and $1, 10$ above. cubes below, cubes above, sum:

$$
\begin{aligned}
-64 - 27 - 8 - 8 &= -107 \\
1 + 1000 &= 1001 \\
-107 + 1001 &= 894
\end{aligned}
$$

- the three values equal to 5: deviation 0, add nothing
- sum positive: right skew, also called positive skew
- group 1: cubes cancel in pairs, sum 0, as in every symmetric set
- the rule runs one way only. symmetric with a single mode -> mean = median = mode. the reverse fails: group 2 has all three at 5 and is skewed right
- deeper: the simpler number for skew, $(\text{mean} - \text{mode})$ divided by the standard deviation, is 0 for group 2, since mean and mode are both 5. it misses the skew, because it looks only at the measures of the centre
- to see the shape: draw the data, or compare its two sides

## Measures of spread. Figure `ranges`
- open question: how far do the values lie from the centre?
- **measure of variability**, also measure of **dispersion** or of **spread**: one number that says how spread out the values are
- simplest: the **range**, largest value minus smallest
- `ranges`: both ranges as bars on one axis

$$
\begin{aligned}
\text{group 1:}\quad 8 - 2 &= 6 \\
\text{group 2:}\quad 15 - 1 &= 14
\end{aligned}
$$

- 14 is more than twice 6: the difference the dot plots show, now as a number. mean, median and mode could not give it
- weakness: only the two extreme values count. the single 15 sets most of group 2's range. without it, 1 to 6, range 5
- four measures of spread in common use, others exist. each one line, built in full in week 2, which starts from these two groups (links):
  - range: as above
  - variance: average squared distance of the values from their mean (link: cost function, same averaging of squares). for a sample the division is by one less than the count, reason in week 2
  - standard deviation: square root of the variance. typical distance of the values from their mean
  - quartile deviation: half the distance between the first and third quartile. quartiles: the three cut points that split sorted values into four parts with equal counts (link: median)

## Symbols
No table needed.

## To remember
- mean, median, mode: the centre. nothing about how far the values reach from it
- group 1 within 3 of 5, group 2 with a value 10 above it. all three measures 5 in both
- symmetric with a single mode: mean = median = mode. equal measures do not prove symmetry. group 2 is skewed right
- measure of variability (dispersion, spread): how spread out the values are. range, largest minus smallest: 6 and 14
- next, week 2: range, variance, standard deviation, quartile deviation

## Test yourself
1. 3, 4, 4, 5, 5, 5, 6, 6, 7: mean, median, mode, range? symmetric? -> total 45, mean $45/9 = 5$. median the 5th, 5. mode 5, three times. range $7 - 3 = 4$. distances below 2, 1, 1, above 1, 1, 2: mirror image, symmetric
2. find the error: "The mean, the median and the mode are all 5, so the data are symmetric." -> equal measures do not prove symmetry. group 2: all three 5, the 15 is 10 above with nothing 10 below, skewed right
3. change two values of group 1 so that mean, median and mode stay 5 and the range becomes 10. is the new set symmetric? -> one answer: a 2 to 0 and an 8 to 10, giving 0, 2, 3, 5, 5, 5, 7, 8, 10. total still 45, mean 5. 5th value 5. 5 three times. range $10 - 0 = 10$. changing only one value would change the total, so the mean. this set still symmetric: distances 5, 3, 2 on each side
4. group 2 with 24 in place of 15. which of mean, median, mode, range change, and to what? -> total 54, mean $54/9 = 6$. sorted 1, 2, 3, 3, 5, 5, 5, 6, 24: median 5, mode 5, unchanged. range $24 - 1 = 23$. mean and range use the size of the extreme value, median and mode do not
5. two services, both median response time 50 ms. which kind of measure shows that one sometimes takes seconds, and why can the median not? -> a measure of spread, such as the range or standard deviation. median: where the middle request lies, nothing about how far the slowest are from it
6. sketch both groups as dot plots on one axis from memory. mark the centre and each range -> group 1: dots from 2 to 8, three at 5, range 2 to 8. group 2: eight dots from 1 to 6, three at 5, one far out at 15, range 1 to 15. one centre line at 5 for both
