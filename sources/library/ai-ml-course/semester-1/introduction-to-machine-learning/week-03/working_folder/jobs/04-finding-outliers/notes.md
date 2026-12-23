# Facts for "Finding outliers: the IQR and the 3 sigma rule"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, column, feature, outlier, noise, mean, median, histogram already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- outlier defined, error or true case, noise: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- mean and median, the five salaries, checking a value at its source: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- histogram, normal distribution by name, transforming a skewed column: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- z-score in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- other quartile rules, step by step: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/
- where 1.5 and 3 come from: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/
- variance and standard deviation worked by hand: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/

## The problem
- outlier (link) = value or row far from the rest. error or true case, only checking tells
- thousands of rows: nobody reads every value. needed: a rule giving a low and a high cut-off
- two rules here
  - **IQR rule**: cut-offs from the middle half of the sorted values. no bell shape assumed
  - **3 sigma rule**: cut-offs from mean and standard deviation (typical distance from the mean). assumes a bell shape
- output of both: a list of values to check. not a list to delete

## One column at a time. Figure `uni`
- **univariate analysis** = one feature (one variable) studied alone, its values over all rows, other columns ignored
- both rules univariate
- table with $p$ features $X_1$ to $X_p$: checked column by column, own cut-offs for each. a salary and an age share no scale
- several columns together = **multivariate analysis**
- `uni`: column X1 outlined, its twelve values as dots on a number line, other columns grey. only 4 of the 12 rows drawn in the table

## Quartiles and the box plot. Figure `quarters`
- median (link) = middle of the sorted list. even count: mean of the two middle values. one very large value moves the mean a long way, the median hardly at all
- **quartiles** = three values cutting the sorted column into four parts of equal count (as near as possible when the count does not divide by 4 or values repeat)
  - Q1, lower quartile: about a quarter of the values below
  - Q2 = the median: about half below
  - Q3, upper quartile: about three quarters below
- $p$th **percentile** = value with about $p$ percent of the values below it. Q1 = 25th, Q2 = 50th, Q3 = 75th
- reader knows service dashboards: Q1, median, Q3 = p25, p50, p75 of a column, same idea as latency percentiles
- `quarters`: twenty sorted values, Q1 = 7.5, Q2 = 12.5, Q3 = 18.5. four groups of 5. equal counts, unequal widths: top group, 19 to 30, the widest. IQR = 18.5 - 7.5 = 11. box plot below from the same cuts. whiskers to 2 and 30
- **interquartile range (IQR)**:

$$
\text{IQR} = Q_3 - Q_1
$$

- = width of the middle half of the values
- full range (largest minus smallest) depends on the two most extreme values, the very ones in doubt. IQR depends on the middle half, so one wild value barely moves it (condition: not a tiny column of four or five values)
- **box plot**
  - box from Q1 to Q3, so its width = IQR. line inside = median
  - **whisker** = line with an end tick, from each side of the box to the furthest value still inside the fences (cut-offs, next part)
  - each value beyond the fences: a dot of its own
- **five-number summary** = smallest, Q1, median, Q3, largest. box plot draws exactly these when there are no outliers

## The 1.5 x IQR fences. Figure `fences`
- **fence** = cut-off 1.5 IQR outside each end of the box. also called lower bound and upper bound

$$
\begin{aligned}
\text{lower fence} &= Q_1 - 1.5 \times \text{IQR} \\
\text{upper fence} &= Q_3 + 1.5 \times \text{IQR}
\end{aligned}
$$

- below the lower or above the upper = flagged as an outlier. exactly on a fence: not flagged
- 1.5 = a convention. factor 3 sometimes used, flags only the extreme cases (link, 1.5 and 3)
- `fences`: each arm 1.5 times the width of the box, a dot past either fence

## Worked example, by hand. Figures `worked`, `box`
- twelve values of one column, in recorded order: 10, 12, 11, 15, 11, 14, 13, 17, 12, 22, 14, 11
- reader invited to work it out before the figure: median, Q1, Q3, both fences, outliers
- sorted: 10, 11, 11, 11, 12, 12, 13, 14, 14, 15, 17, 22
- median: 12 values, even, so mean of 6th and 7th: (12 + 13) / 2 = 12.5
- Q1 = median of the lower six (10, 11, 11, 11, 12, 12): (11 + 11) / 2 = 11
- Q3 = median of the upper six (13, 14, 14, 15, 17, 22): (14 + 15) / 2 = 14.5
- quartile rule used here: median of each half. odd count: the middle value left out of both halves
- IQR = 14.5 - 11 = 3.5. 1.5 x 3.5 = 5.25
- lower fence 11 - 5.25 = 5.75. upper fence 14.5 + 5.25 = 19.75
- smallest value 10, above 5.75. only 22 above 19.75. so 22 the only outlier
- `worked`: the four steps drawn, sort to fences
- `box`: same values as a box plot. whiskers stop at 10 and 17, the furthest values inside the fences. 22 alone past the upper fence

Aside: quartiles differ a little between tools
- other rules interpolate (go part of the way) between neighbouring values (link, other quartile rules)
- $(n+1)/4$ rule: Q1 11, Q3 14.75, upper fence 20.375
- default of NumPy and of the spreadsheet function `QUARTILE.INC`: Q1 11, Q3 14.25, upper fence 19.125
- 22 flagged by all three
- few values: rules can disagree about a value close to a fence

Demo `fences-demo`
- same twelve values as dots, box plot and fences below. drag a dot, or tap it and use the buttons "lower" and "higher". tap on the number line moves the selected dot there. "reset" button. range 0 to 30
- guess first: what happens to the fences when 22 goes out to 30?
- results, each from the start:
  - 22 to 30: fences unchanged, 5.75 and 19.75, middle half has not changed. 30 flagged
  - 22 to 19: inside 19.75, nothing flagged
  - 10 to 4: below 5.75, Q1 still 11. both 4 and 22 flagged
  - 13 to 25: upper half changes. Q3 = 16, IQR = 5, upper fence 23.5. 25 flagged, 22 no longer
- so a second large value can widen the fences enough to hide the first. look at the plot as well as the list of flags

## When is a row an outlier. Figure `rows`
- fences flag values. each value sits in a row, perhaps ordinary in every other column. so other values of the row checked before removing it
- `rows`: rows 8 to 12, each column against its own fences, filled cell = outside. row 10 (X1 = 22) flagged in one column, row 11 in three, rows 8, 9, 12 in none
- question: how many flagged columns before a row is removed? no fixed number
  - some data sets have no outliers at all
  - otherwise depends on what the data is for
- salary of 200,000 dollars among salaries of a few thousand (link, five salaries): typing mistake, or a footballer's real pay
  - model of what ordinary households spend: the row pulls every result towards one person
  - study of high earners: among the rows that count most
- decision, flagged once or in five columns: needs someone who understands the data and the problem
- what univariate rules miss: a row ordinary in each column, impossible in combination. person aged 25 with 30 years of work experience. passes both columns' fences (in a table of working adults of many ages). found only by multivariate analysis

## Other pictures of one column. Figure `views`
- `views`: one column of 60 values, three ways, same axis. histogram: shape. box plot: quartiles and two outliers, 31.5 and 68. violin plot: quartiles and shape. below, a scatter plot of two columns
- **histogram** (link) = count of values in each range, drawn as bars. shows the shape. usual first look at a new number column
- **violin plot** = box plot with a smooth outline round it, mirrored on both sides
  - outline = **kernel density estimate**: a small bell-shaped bump on every value, bumps added up. a smoothed histogram
  - wide outline = many values close together
  - shows what a box hides, such as two separate peaks
- **scatter plot** = one column on each axis, one dot per row. two variables at once, so bivariate, not univariate. simplest way to see rows ordinary in each column but odd in combination
- histogram also shows whether the column has a bell shape. next rule depends on that

## The 3 sigma rule. Figure `bell`
- **normal distribution** (link) = the bell-shaped distribution. symmetric about its mean, highest there, falls away evenly on both sides. fixed entirely by two numbers: mean $\mu$ (mu), standard deviation $\sigma$ (sigma)
- close to normal in practice: heights of adult women (one sex, not men and women mixed)
- **standard deviation** = typical distance of values from their mean. for $n$ values $x_1$ to $x_n$ with mean $\mu$:

$$
\sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}
$$

- steps and reasons: distance $x_i - \mu$. squared, so distances below do not cancel those above. squares averaged = **variance**. square root, back to the column's own units
- twelve values: mean 162 / 12 = 13.5, $\sigma$ = 3.20
- many tools divide by $n - 1$, not $n$, for a sample: 3.34 here. later numbers shift a little, no conclusion changes (link, worked by hand)
- normal distribution, any mean and standard deviation: about 68 percent within 1 standard deviation of the mean, 95 within 2, 99.7 within 3
- `bell`: mean 50, standard deviation 5. 45 to 55 holds 68.3 percent, 40 to 60 holds 95.4, 35 to 65 holds 99.7. about 0.3 percent beyond 35 and 65
- **3 sigma rule**: outlier = more than three standard deviations from the mean

$$
\begin{aligned}
\text{lower bound} &= \mu - 3\sigma \\
\text{upper bound} &= \mu + 3\sigma
\end{aligned}
$$

- mean 50, standard deviation 5: 50 - 15 = 35, 50 + 15 = 65
- truly normal data: about 3 values in 1,000 outside by chance alone, nothing wrong with them
- on a large, truly normal column the 1.5 x IQR fences sit closer: about 2.7 standard deviations from the mean, about 7 values in 1,000 outside by chance
- same test by **z-score**: $z = (x - \mu)/\sigma$ = how many standard deviations a value lies from the mean (link, feature scaling). flagged when $z$ above 3 or below $-3$. hence the other name, z-score method

## Where the 3 sigma rule fails. Figure `compare`
- question before the figure: does the 3 sigma rule flag 22 in the twelve values?
- no. 13.5 - 9.6 = 3.9 and 13.5 + 9.6 = 23.1. 22 inside. its z-score: 8.5 / 3.20 = 2.65
- `compare`: same values, IQR fences leave 22 out, 3 sigma bounds leave it in
- why
  - mean and standard deviation come from all values, outliers included. so an outlier stretches the bounds meant to catch it
  - check: the other eleven alone have mean 12.73, standard deviation 2.00, upper bound 18.74. 22 far outside it
  - also twelve values too few to show a clear bell, so the 99.7 percent behind the rule is not known to hold
- large column: one value has little effect. small column: it can hide itself
- ten values or fewer: rule can never flag anything. ten values, nine equal and one far away: the far one lies exactly 3 standard deviations out, never more, however far it is (dividing by $n$; dividing by $n - 1$ gives 2.85, so still never flagged)
- so IQR rule = safer default when the shape is unknown or the column is small
- 3 sigma suits a large column whose histogram looks like a bell
- deeper: IQR rule has a limit on tiny columns too. five salaries 1,000, 2,000, 5,000, 10,000, 200,000 (link): median of each half gives Q1 = 1,500, Q3 = 105,000, IQR = 103,500, upper fence 260,250. 200,000 not flagged, since with five values it is part of Q3 itself. five values: read them, no rule needed. (Never say that either rule flags 200,000 in these five.)
- strongly skewed column, such as incomes with a long tail to the right: trouble for both rules, each flags many genuine large values. flags need judgement, or column first transformed towards a bell shape (link, week 1)
- either way: result = values to investigate

## Symbols (table, two columns)
- $Q_1$, $Q_2$, $Q_3$: "Q one, Q two, Q three", lower quartile, median, upper quartile
- $\text{IQR}$: "I Q R", interquartile range, $Q_3 - Q_1$
- $n$: "n", how many values
- $x_i$: "x i", the i-th value
- $\mu$: "mu", the mean
- $\sigma$: "sigma", the standard deviation
- $z$: "z", number of standard deviations from the mean

## To remember
- one column at a time (univariate), own cut-offs for each
- quartiles: four equal counts. IQR = width of the middle half
- fences $Q_1 - 1.5 \times \text{IQR}$ and $Q_3 + 1.5 \times \text{IQR}$. box plot: box, median, whiskers, dots past the fences
- no count of flagged columns decides whether a row goes. data and problem decide, after a check
- histogram, box plot, violin plot: one column. scatter plot: two
- 3 sigma: more than $3\sigma$ from the mean. assumes a bell, where 68, 95, 99.7 percent lie within 1, 2, 3 standard deviations. bounds stretched by the outliers themselves, so fails on small columns

## Test yourself
1. ten values 4, 7, 8, 9, 9, 10, 11, 12, 13, 30: median, Q1 and Q3 (median of each half), IQR, fences, outliers? would 3 sigma flag 30? -> median (9 + 10) / 2 = 9.5. lower half 4, 7, 8, 9, 9: Q1 = 8. upper half 10, 11, 12, 13, 30: Q3 = 12. IQR 4. fences 8 - 6 = 2, 12 + 6 = 18. only 30 out. 3 sigma: no, with ten values nothing can lie more than 3 standard deviations away. mean 11.3, standard deviation 6.69, 30 lies 2.79 away
2. Q1 = 10, Q3 = 20. is 36 an outlier? is $-4$? -> IQR 10, fences 10 - 15 = -5 and 20 + 15 = 35. 36 yes, $-4$ no
3. adult heights in a large survey, mean 170 cm, standard deviation 8 cm, histogram bell-shaped. which heights does 3 sigma flag, about how many of 10,000 people outside by chance? -> below 170 - 24 = 146 cm, above 170 + 24 = 194 cm. about 0.27 percent, about 27 people
4. which rule, why: (a) 15 lengths of a part from a new machine; (b) 50,000 readings of a temperature sensor, histogram a clear bell -> (a) IQR: 15 too few to show a bell, one wrong length stretches mean and standard deviation, may hide itself. (b) either works. large and bell-shaped, what 3 sigma assumes
5. five salaries 1,000, 2,000, 5,000, 10,000, 200,000 dollars (link, cleaning data): mean, median, which describes a typical salary? -> 218,000 / 5 = 43,600. median 5,000. median: four of the five far below the mean
6. row outside the fences in one of twenty columns. remove it? what to check first? -> not straight away. value a mistake (typing error, wrong unit) or a real rare case? row's other columns? does the problem need such rows? no fixed count decides
7. draw a box plot from memory, label Q1, median, Q3, IQR, both whiskers, both fences, one outlier -> compare with figures `box` and `fences`: box Q1 to Q3, line at the median, whiskers to the furthest values inside the fences, fences 1.5 IQR outside the box, outliers as lone dots beyond
