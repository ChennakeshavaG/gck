# Facts for "Feature scaling"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, column, feature, outlier, mean, median, standard deviation, training, validation and test sets already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- data pre-processing, scaling as the last step of data engineering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- k-means clustering, Euclidean distance, centroid: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- k-nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- decision tree, first mention: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- gradient descent, fewer steps with scaled columns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/
- ridge regression, a penalty that depends on units: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- outlier defined: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- finding outliers, standard deviation, 3 sigma rule, median and interquartile range: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- mean: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- training, validation and test sets: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- L1 and L2 norms of a list of numbers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/

## The problem. Figure `scales`
- columns of a real table: different units, different ranges. age about 18 to 70, income 12,000 to 98,000
- **feature scaling** = putting numeric columns on a common scale, so none counts for more only because its numbers are bigger
- counted as the last step of data engineering (link)
- `scales`: same seven people twice. raw axis 0 to 100,000: all seven ages on one spot at 0, incomes spread out. after min-max: both columns spread from 0 to 1
- four common ways: min-max normalization, z-score standardization, dividing by the largest value, decimal scaling
- each: a few numbers taken from the column (such as smallest and largest), then the same formula for every value in it
- names: "normalization" alone usually = min-max. "standardization" alone usually = z-score. decimal scaling = also called a kind of normalization

## Why different scales are a problem. Figure `distance`
- many methods compare rows by straight-line (Euclidean) distance: k-means (link), k-nearest neighbours (link)
- distance: difference in each column, squared, added, square root
- three people. A: 25, 50,000. B: 62, 54,000. C: 27, 58,000. columns run 18 to 70 and 12,000 to 98,000
  - A and C: 2 years apart, 8,000 apart, about a tenth of the income range
  - A and B: 37 years apart, most of the age range (about 71 percent). 4,000 apart
- reader decides before the figure: who is more like A, B or C?
- raw, A to B: $\sqrt{37^2 + 4000^2} \approx 4000.2$. the 37 years add only 0.2. raw, A to C: about 8,000. nearest: B
- min-max scaled (age, income): A 0.13, 0.44. B 0.85, 0.49. C 0.17, 0.53. A to B 0.71, A to C 0.10. nearest: C
- reason: income differences in thousands, age differences in tens. raw distance follows income, nearly ignores age. scaled: a gap across the whole range of either column = 1
- `distance`: the table, raw and scaled, nearest person boxed for each
- reader's own field: adding a latency in microseconds to one in seconds, units dropped. sum follows the unit with bigger numbers
- two more places where scale matters, short: gradient descent usually needs fewer steps on scaled columns (link). ridge regression penalises large weights, and a weight's size depends on its column's unit (link)
- not affected: a decision tree (link) that tests one column at a time against a threshold. scaling keeps the order of values, so the threshold's number changes, not the rows on each side

## Min-max normalization. Figures `minmax`, `outlier`
- **min-max normalization**: smallest value to 0, largest to 1, others to the same relative place between

$$
x' = \frac{x - \min}{\max - \min}
$$

- $x$ one value. $\min$, $\max$ smallest and largest of the column. $x'$ scaled value
- top: how far above the smallest. bottom: width of the range. ratio: share of the range below $x$
- condition: $\max$ and $\min$ differ. all values the same: division by 0. such a column tells rows apart in nothing, usually dropped
- worked, `minmax`: income 73,600, column 12,000 to 98,000. 73,600 - 12,000 = 61,600. 98,000 - 12,000 = 86,000. 61,600 / 86,000 = 0.716. so 72 percent of the way along
- straight-line map: order kept, relative gaps kept, shape of the column kept. only units change
- negative values in the column: still 0 to 1, not -1 to 1
- weakness: two values set the scale for all. one outlier (link) = new end of the range
- `outlier`: incomes 20,000, 30,000, 40,000, 50,000, 60,000 alone: 0, 0.25, 0.5, 0.75, 1. add 500,000: it takes 1, the five fall to 0 to 0.08. gap between neighbours 0.25 to 0.02
- effect: ordinary incomes count for very little in a distance again
- so outliers found and dealt with before scaling (link)
- skewed column, most values small and a few very large, such as income in most countries: same problem, with no wrong value in it

## A range other than 0 to 1. Figure `ranges`
- sometimes another range wanted: -1 to 1, or 0 to 5 to match a rating scale
- 0 to 1 result stretched to the new width, then shifted to the new start

$$
x' = \frac{x - \min}{\max - \min} \, (\text{new}_{\max} - \text{new}_{\min}) + \text{new}_{\min}
$$

- $\text{new}_{\min}$, $\text{new}_{\max}$: ends of the range wanted. with 0 and 1: back to the first formula
- `ranges`: 73,600 at the same place on three lines. 0 to 1: 0.716. 0 to 5: 0.716 x 5 + 0 = 3.58. -1 to 1: 0.716 x 2 - 1 = 0.43

## Z-score standardization. Figure `zscore`, demo `three-scales`
- mean (link) = sum divided by count. standard deviation (link) = typical distance from the mean: small when values bunch, large when spread
- **z-score standardization**: each value replaced by how many standard deviations it lies above or below the mean

$$
z = \frac{x - \mu}{\sigma}
$$

- $\mu$ mean of the column, $\sigma$ its standard deviation, $z$ = the **z-score**. positive: above the mean. negative: below. zero: at the mean
- condition: $\sigma$ not 0, so not all values the same
- worked, `zscore`: a different, larger income column, mean 54,000, standard deviation 16,000. 73,600 - 54,000 = 19,600. 19,600 / 16,000 = 1.225
- column afterwards: mean 0, standard deviation 1
- straight-line map again: shape kept. skewed stays skewed. standardizing does not make a column bell-shaped
- no fixed range. not limited to 0 to 1. for a column with a normal (bell-shaped) distribution: about 99.7 percent between -3 and 3
- above 3 or below -3: outlier under the 3 sigma rule (link)
- no single value sets the ends. but an outlier pulls the mean towards itself and enlarges the standard deviation

Demo `three-scales`
- ages 18, 25, 27, 40, 52, 62, 70. incomes 12,000, 50,000, 54,000, 31,000, 73,600, 58,000, 98,000. both columns on one axis
- buttons "raw", "min-max", "z-score": how both are scaled. button "outlier": adds an eighth person, age 45, income 400,000
- to try: the three modes first. then "outlier", and predict before switching modes: does either scaler keep the seven usual incomes spread out?
- result, to give after the demo: neither. seven usual incomes fill 0 to 0.22 under min-max, -0.73 to 0.01 under z-score. ages still spread over about 3 standard deviations

Robust scaling
- **robust scaling** = subtract the median, divide by the interquartile range (link, both). much less affected by a few outliers
- reason: one added value moves the median and the quartiles by at most one place in the sorted list, however extreme it is (column of more than a handful of values). seven incomes, 400,000 added: median 54,000 to 56,000, mean 53,800 to 97,075
- the outlier itself stays far out after scaling

## Dividing by the largest value. Figure `largest`
- simplest idea: every value divided by the largest in the column. also called simple feature scaling, or max scaling

$$
x' = \frac{x}{\max}
$$

- this form: for a column with no negative values, and a largest value above 0. result 0 to 1, largest becomes 1
- worked, one step at a time: incomes 12,000, 73,600, 98,000. largest 98,000. 12,000 / 98,000 = 0.122. 73,600 / 98,000 = 0.751. 98,000 / 98,000 = 1
- second worked case: lengths 168.8, 180, 168.8. largest 180. 0.938, 1, 0.938
- against min-max: nothing subtracted. smallest income becomes 0.122, not 0. min-max on the same three: 0, 0.716, 1
- 0 stays 0. ratios kept: twice as large before, twice as large after. min-max keeps neither, unless the smallest value is 0
- consequence: values all far from 0 stay crowded near 1. lengths above: both 0.938 and 1, only the top of the range used
- keeping 0 at 0 useful when most entries are 0 and are stored by leaving them out (a sparse table)
- column with negative values: divide by the largest size, sign ignored

$$
x' = \frac{x}{\max |x|}
$$

- $|x|$ = size of $x$ without its sign. $\max |x|$ = largest such size in the column. result between -1 and 1. fails only when every value is 0
- worked: changes in a bank balance -40, 10, 30. sizes 40, 10, 30, largest 40. results -1, 0.25, 0.75
- trap: plain largest value there is 30. -40 / 30 = -1.33, outside -1 to 1
- weakness: one value sets the scale. one outlier squeezes the rest, as in min-max
- `largest`: top, incomes divided by 98,000, 0 stays at 0. bottom, changes divided by 40, 0 stays at 0

## Decimal scaling. Figure `decimal`
- **decimal scaling** = dividing by a size again, but by a power of 10, the same for the whole column, chosen so every value ends below 1 in size

$$
x' = \frac{x}{10^{j}}
$$

- $j$ = smallest whole number, 0 or more, for which every $|x'|$ is below 1
- worked: largest income 98,000. $10^4$ leaves 9.8, too big. $10^5$ gives 0.98. so $j = 5$. 73,600 becomes 0.736, 12,000 becomes 0.12
- not the same as dividing by the largest value: 98,000 becomes 0.98 here, 1 there
- negative values: largest size decides. column -10, 201, 301, -401, 501, 601, 701: $j = 3$, results -0.01, 0.201, 0.301, -0.401, 0.501, 0.601, 0.701
- `decimal`: incomes 12,000, 73,600, 98,000. min-max 0, 0.716, 1. decimal 0.12, 0.736, 0.98
- easy: only the decimal point moves. 0 stays 0, ratios kept
- does not fill a fixed range. moves in jumps: add a value of 100,000 (or anything up to just below 1,000,000) and $j$ becomes 6, every scaled value ten times smaller

## Fit on the training rows. No figure
- **fitting a scaler** = working out the numbers it uses: smallest and largest, or mean and standard deviation, or largest size, or $j$
- the rule, exact: fit the scaler on the training rows, use the same numbers on validation and test rows. and on every later row the model is given
- holds for all the ways of scaling here
- order: split the rows first (link), fit second, scale third
- worked. training incomes 12,000, 54,000, 98,000. fitted: smallest 12,000, largest 98,000. kept
  - training rows: 0, 0.488, 1
  - validation row 73,600: (73,600 - 12,000) / 86,000 = 0.716
  - test row 20,000: 8,000 / 86,000 = 0.093
  - test row 110,000: 98,000 / 86,000 = 1.14, above 1
- 1.14: expected, not an error. validation, test or later value beyond the training range falls outside 0 to 1. not a reason to fit again
- wrong way 1: scaler fitted on all rows before the split. test rows have then shaped the training data. test score no longer a fair look at unseen data, often too good
- wrong way 2: separate scaler fitted on the test rows. test smallest 20,000, largest 110,000: income 73,600 would become 53,600 / 90,000 = 0.596, against 0.716 in training. same income, two numbers. the model learned from the first
- cross-validation (rows split several times, each part taking a turn as the validation rows): fitted again in each round, on that round's training rows only
- target column usually not scaled

Code, scikit-learn. `fit` finds the numbers, `transform` uses them. printed output below it

```python
import numpy as np
from sklearn.preprocessing import MinMaxScaler

train = np.array([[12000], [54000], [98000]])
val = np.array([[73600]])
test = np.array([[20000], [110000]])

scaler = MinMaxScaler()
scaler.fit(train)      # keeps 12000 and 98000

print(scaler.transform(train).round(3).ravel())
print(scaler.transform(val).round(3).ravel())
print(scaler.transform(test).round(3).ravel())
```

```text
[0.    0.488 1.   ]
[0.716]
[0.093 1.14 ]
```

- `fit` called once, on `train` only
- others, same two calls: `StandardScaler()` z-score. `MaxAbsScaler()` largest size. `RobustScaler()` median and interquartile range. `MinMaxScaler(feature_range=(0, 5))` another range

## Which to use
- depends on the learning method that will use the data

Table:

| Scaler | Uses | Result |
| --- | --- | --- |
| Min-max | smallest and largest | fixed range on the fitted rows, 0 to 1 or another |
| Z-score | mean and standard deviation | mean 0, standard deviation 1, no fixed range |
| Largest value | largest size | -1 to 1 on the fitted rows, 0 stays 0 |
| Decimal | largest size, as a power of 10 | below 1 in size on the fitted rows, 0 stays 0 |

- **min-max** suits: a method or use that needs a fixed range. columns with known bounds, spread fairly evenly, such as age. methods that assume nothing about the distribution, such as k-nearest neighbours and neural networks. weak: outliers, skewed columns such as income
- **z-score** suits: methods that assume a normal distribution, or need mean 0 and standard deviation 1. weak: outliers too, a little less than min-max
- **largest value** suits: columns where 0 has a meaning to keep, or most entries are 0. weak: outliers. values all far from 0 stay crowded
- **decimal** suits: a quick scale that keeps ratios. weak: one value can change $j$
- tendencies, not laws: when unsure, try two and compare on the validation rows

## Deeper: scaling a row instead of a column (closed by default)
- everything above works down a column. **row normalization** works along one row, and makes every row the same size
- L1: each entry divided by the sum of the absolute values. L2: each entry divided by the square root of the sum of squares (link, norms)
- row 10, -9, 8, 7, 15, -32
  - absolute values add to 81. L1 gives 0.12, -0.11, 0.10, 0.09, 0.19, -0.40
  - squares add to 1543, root about 39.28. L2 gives 0.25, -0.23, 0.20, 0.18, 0.38, -0.81
- condition: row not all zeros
- suits rows where the proportions matter, not the total: word counts of a short and a long text
- does not put columns on a common scale: not a replacement for the four ways above
- nothing fitted: each row uses only its own numbers
- in code: `Normalizer(norm="l1")` or `Normalizer(norm="l2")`. the name is easily mixed up with min-max normalization

## Symbols (table, two columns)
- $x$: "x", one value of the column
- $x'$: "x prime", that value after scaling
- $\min$, $\max$: smallest and largest value of the column
- $|x|$: "the absolute value of x", its size without the sign
- $\mu$: "mu", mean of the column
- $\sigma$: "sigma", standard deviation of the column
- $z$: "z", the z-score
- $j$: "j", the power of 10 in decimal scaling

## To remember
- columns on larger scales swamp distances: methods comparing rows by distance usually need scaled columns
- min-max: $(x - \min)/(\max - \min)$, onto 0 to 1. general form: any range. one outlier squeezes the rest
- z-score: $(x - \mu)/\sigma$, mean 0, standard deviation 1, no fixed range, shape unchanged. outliers still pull it
- largest value: $x / \max |x|$, between -1 and 1, 0 and ratios kept
- decimal: divide by $10^j$, all below 1 in size, 0 and ratios kept
- fit the scaler on the training rows, use the same numbers on validation and test rows

## Test yourself
1. ages run from 18 to 68. scale 43 by min-max to 0 to 1, then to 0 to 10, then by decimal scaling -> (43 - 18)/(68 - 18) = 25/50 = 0.5. 0.5 x 10 + 0 = 5. largest 68, so $j = 2$, 0.43
2. income column, mean 54,000, standard deviation 16,000. which income has a z-score of -0.5? -> 54,000 - 0.5 x 16,000 = 46,000
3. column -30, 6, 24. divide by the largest size. what goes wrong with the plain largest value? -> largest size 30: -1, 0.2, 0.8. plain largest is 24, and -30/24 = -1.25, outside -1 to 1
4. min-max scaler fitted on training values 20 to 80. a test value is 95. what does it become? is something wrong? fit again with the test rows? -> (95 - 20)/(80 - 20) = 75/60 = 1.25. nothing wrong, value beyond the training range. no: the training numbers are kept
5. scaling needed? k-nearest neighbours on age and income. a decision tree on the same columns. the target column of a regression -> yes, distances add up the columns. no, one column at a time against a threshold. usually no
6. k-means (link): why does a weight column in grams count for more than the same column in kilograms? -> numbers, so differences between rows, 1,000 times larger in grams, so the column tends to dominate the distance to each centroid. scaling removes the effect of the unit
7. draw from memory: two number lines taking 12,000, 73,600 and 98,000 to min-max values, numbers on both -> top 12,000 to 98,000, bottom 0 to 1. 12,000 to 0, 98,000 to 1, 73,600 to 0.716, same place along both lines
