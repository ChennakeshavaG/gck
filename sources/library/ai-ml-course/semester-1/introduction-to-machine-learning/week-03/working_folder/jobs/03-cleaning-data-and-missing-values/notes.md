# Facts for "Cleaning data, and missing values"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, column, feature, label, model, training, noise, outlier already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- the date written five ways; the gender column with seven typed values; garbage in, garbage out; noise and outlier defined: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- data engineering; steps that learn from the data use training rows only: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- wrong and missing values, met briefly: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- rules for which values count as far from the rest: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- normalization in the other sense, numbers rescaled into a range: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- nominal, ratio scale, true zero, mean of zip codes: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- time series: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- clustering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- the median in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/

## The problem. Figure `taxpayers`
- model learns from whatever the table holds. wrong value becomes part of what it learns (link, garbage in, garbage out)
- **data cleansing** (data cleaning) = finding values that are wrong, written inconsistently, missing or stored twice, then fixing or removing them, before any model sees the data. part of data engineering (link)
- `taxpayers`: ten records from a bank. columns: Tid (record number), marital status, taxable income, cheat. cheat = cheated the bank, nothing to do with marriage
  - record 5: income 10000K, others 60K to 220K. mistake or millionaire?
  - record 6: marital status NULL. record 7: cheat NULL
  - Tid 9 stored twice, all the same except status: Married, Single
- deleting these rows on sight: wrong for all three. income may be true. records 6 and 7 each miss one value only. person 9 is a real customer, only the status is in doubt
- a fourth problem, not in this table: one value written several ways. comes first below

## Inconsistent data: one format per column. Figure `codes`
- **inconsistent data** = same kind of fact recorded in different ways
- date column: 03/07/2010, 2010-07-03, 3 July 2010. all meant as 3 July 2010. first one could also be read as 7 March (more on dates: link, five ways)
- gender column: M, Male, m, F (what a program makes of it: link; do not retell that example)
- yes or no column: 1 and 0, Y and N, yes and no
- money: one row dollars, next rupees. or rupees and lakhs (1 lakh = 100,000). no note of the unit
- `codes`: one yes or no answer typed six ways. Y, yes, 1 -> yes. No, N, 0 -> no
- program treats Y, yes, 1 as three different values
- cleaning: one format chosen per column, every spelling mapped to it, before any model is trained
- reader knows Java: like parsing a free-text request field into an enum. Y, yes, 1 -> `YES`. anything that does not parse: set aside for a person to look at
- between columns: age 42 beside a birthday in 2010. at least one wrong
- between old and new rows: rating was 1, 2, 3, now A, B, C. one scale needed before rows can be compared
- word clash: bringing values to one format sometimes called normalising. normalization in feature scaling (link) = a different job, numbers rescaled into a range

## A mistake or a millionaire. Figure `decide`
- outlier (link) = value far from the rest. error or true case, only checking tells
- five monthly salaries, dollars: 2,000, 1,000, 10,000, 200,000, 5,000
- fourth = 20 times the next largest (200,000 / 10,000). one or two zeros too many typed, or true pay of a professional footballer
- 10000K of record 5: same case
- `decide`: odd value -> can it be true? no -> error, fix or drop. yes -> check the source -> slip, correct it; or true, keep it
- impossible value: salary -10, age 250. error for certain. corrected if the true value can be found, otherwise removed or treated as missing
- possible but unlikely: checked at the source, such as the original form or another system holding the same fact
  - slip = noise (link), corrected
  - true = kept. removing it hides a real case from the model
- rule: large value alone never a reason to remove a record. investigate first
- which values count as far from the rest: link, finding outliers

## Values that are wrong on purpose. Figure `birthdays`
- some false values entered deliberately. best-known: birthdays
- form insists on a date of birth. 1 January from people who do not know it or will not give it, and from staff filling a default to get past the field
- India: birthday first written down on joining school, often given as a date in June, when the school year starts in many states
- **disguised missing data** = looks like a real value, stands for "unknown"
- `birthdays`: made-up, 1,200 bank customers. January 190, June 160, other months 80 to 88. even share 1,200 / 12 = 100. other ten months average 85, since the extra in January and June was taken from them
- counts show the excess. no single record can be called false from the data alone: a customer born in June has a true June birthday
- so check the pattern
  - look for values far more common than they should be: 1 January, a default date such as 1900-01-01, 99999 in a phone number field
  - treat them as possibly missing. see whether results change without them
  - one record that matters: second source, such as an identity document
- a pile can also be true
  - United States: fewer births on Christmas Day and New Year's Day, more in the days just before and after
  - reason: many births induced or by caesarean section (surgery), on a planned date. dates planned round the holidays
- true dates bunched by planning, false dates bunched by a default: alike in the counts. only knowing how the data was produced tells them apart (how births are scheduled, how a form was filled in)

## Duplicates that disagree. Figure `duplicates`
- **duplicate** = a record stored more than once
- `duplicates`: top pair, exact copies of Tid 9, keep one. bottom pair, Married and Single, check the source
- exact copies: from a form sent twice, or two files merged. keeping both = that customer counts double in training. keep one
- condition: copies recognised by an ID such as Tid. without an ID column, two identical rows may be two different people
- copies that disagree: both cannot be right for the same moment. at least one wrong or out of date. data alone cannot say which
  - perhaps typed as married, then again as single in a new entry
  - check the source, keep the right one
  - both true at different times: each needs a date, both kept as history
- database with Tid as primary key: second record 9 refused on insert. data set put together from files and exports: no such check, so cleaning does it afterwards

## Missing values: to fill or not. Figure `dropfill`
- **missing value** = cell with nothing in it. NULL in a database, NaN ("not a number") in pandas, Python's library for tables, empty field in a file
- blocks conclusions about its record. suppose married customers never cheated the bank: record 6 counts neither for nor against, status unknown
- record 7: cheat missing. cheat = the label for a model that predicts cheating. so not a training row for that model
- question: record 6 has no marital status, so is its cheat value unknown too? no. label records whether the customer cheated the bank. a single customer can do that as easily as a married one. cheat is recorded, No. only the one cell missing
- two choices: leave the record out, or fill the gap
- **imputation** = filling a missing value with an estimate
- **median** = middle value of the sorted column. even count: mean of the two middle ones. 70, 55, 90, 120 -> sorted 55, 70, 90, 120 -> (70 + 90) / 2 = 80
- `dropfill`: age and income, five rows, two gaps. rows: 34, 70; 41, gap; 29, 55; gap, 90; 52, 120
  - drop rows: three rows left, real values 41 and 90 lost with them
  - fill with the column's median: income 80, age 37.5 = (34 + 41) / 2 from 29, 34, 41, 52. five rows kept, two values nobody measured, ringed
- no agreement among people who work with data, no rule for every case
  - one view: an imputed value is not data, never to be used as if measured
  - other view: data costly to collect. a few gaps should not throw away the good values beside them
- common practice: record missing most of its columns, dropped, any fill mostly guesswork. few gaps in otherwise complete records, filled
- many teams add a column marking which values were filled. model can then learn whether "was missing" tells it something
- fill value worked out from the data (mean, median): from the training rows only, then used unchanged on the test rows (link, pre-processing)

## Four ways to fill a gap. Figure `fills`
- shown on a time series (link): a count every month for three years. three months of year 1 missing: May, July, November
- no row at all for a missing month: insert an empty row first, so the gap is visible and can be filled
- `fills`: top, whole series, rising from about 110 to about 320, mean of the 33 known months 205. below, year 1 four times, same axes, filled values ringed
- year 1 known: Jan 112, Feb 116, Mar 128, Apr 122, Jun 148, Aug 162, Sep 146, Oct 130, Dec 114

Zero
- 0 in each gap
- argument for it: ratio scale (link), such as a count or money, has a true zero = none of the thing. so a filled 0 says "nothing here"
- right only where nothing recorded really means none: sales on a day the shop was shut
- wrong where the value was simply not recorded: model reads 0 as a real measurement of none. cannot know it means "no data"
- in the series: a dip that never happened. filled 0 cannot be told from a real 0

Last known value = **forward fill**
- copies the value before the gap
- needs rows in a meaningful order, usually time. assumes nothing changed since the last reading
- suits values that change in steps: a price, the plan a customer is on
- rising or falling series: lags behind

Mean
- column's average in every gap. ignores order and neighbours
- here 205 in every gap, above every known value of year 1 (largest 162). higher values of later years pull the mean up

Spline interpolation
- **interpolation** = estimating a missing value from known values on both sides of it. so no use when the gap is at the end of the series
- simplest: straight line between the two neighbours. May = (122 + 148) / 2 = 135
- **spline** = smooth curve of short pieces, usually cubic, joined without corners, here passing through every known value
- B-spline = common way to build such a curve: weighted sum of simple bump-shaped pieces
- follows rises and falls. can swing past the neighbours where the series turns sharply: November 105, below both 130 before and 114 after

Compared with the true values, known because the series is made up (keep as a table):

| Fill | May | Jul | Nov |
| --- | --- | --- | --- |
| True value | 136 | 160 | 118 |
| Zero | 0 | 0 | 0 |
| Last known | 122 | 148 | 130 |
| Mean | 205 | 205 | 205 |
| Spline | 130 | 162 | 105 |

- fills from the neighbours closest in this series: misses 2 to 14. zero and mean miss by 45 or more
- real data: no column of true values. method chosen from what is known about the column: is 0 a possible value, do rows have an order, does the value move smoothly or in steps
- other ways exist: column's median, a value predicted from the record's other columns

## Why the mean misleads. Figure `salaries`, demo `salaries-demo`
- **mean** of $n$ values $x_1$ to $x_n$ = sum divided by $n$:

$$
\mu = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

- `salaries`: the five salaries on a line, then sorted: 1,000, 2,000, 5,000, 10,000, 200,000
  - mean 218,000 / 5 = 43,600. far from every one of the five. four of them 10,000 or less
  - median 5,000, sits among the four
- each value adds $x_i / n$ to the mean. 200,000 / 5 = 40,000 of the 43,600 from one salary
- one large value pulls the mean a long way: missing salary filled with 43,600 = far from what any of the five earns
- median depends on the middle of the sorted list. largest salary 200,000 or 2 million, median still 5,000 (mean at 2 million: 403,600)
- so median = usual fill for a numeric column with a few very large values: salaries, house prices
- reader knows latency dashboards: median response time, p50, shown for the same reason. a few very slow requests pull the mean up

Demo `salaries-demo`
- the five salaries on a line from 0 to 250,000. fourth one moves: drag it, or tap the line. mean and median shown and marked. reset button
- guess before trying: where must the fourth salary go for the median to change?
- mean follows it everywhere
- moved salary 5,000 or more: median stays 5,000
- between 2,000 and 5,000: moved salary is itself the middle value, median follows it. at 3,000: median 3,000, mean 21,000 / 5 = 4,200
- 2,000 or less: median 2,000

When the mean is sound
- values spread evenly on both sides of the middle, no extreme values, rows with no trend or useful order. mean and median then nearly agree
- check before filling: compare the two. far apart = extreme values or a long tail on one side pull the mean, median safer
- near agreement not enough for ordered data: monthly series above has mean 205 and median 205, and 205 is still a bad fill for year 1, because of the trend. fill from the neighbours there

## Symbols (table, two columns)
- $n$: "n", how many values
- $x_i$: "x i", the i-th value
- $\sum$: "sum", add up, here over all $n$ values
- $\mu$: "mu", Greek letter, the mean

## To remember
- data cleansing: wrong, inconsistent, duplicate, missing values, fixed or removed before training
- one format per column, every spelling mapped to it
- odd value: could it be true? impossible = error. possible = check the source, keep if true
- false values on purpose, such as 1 January birthdays: show as values far more common than they should be
- exact duplicates: keep one. duplicates that disagree: check the source
- missing value: drop the record or impute. record missing most columns: drop
- zero, forward fill, mean, spline: each suits some columns, fails on others. fills from the neighbours suit ordered data
- mean pulled by a few large values and by a trend. median barely moved by a few large values

## Test yourself
1. five incomes, thousands of rupees: 30, 35, 40, 45, 600. mean and median? which to fill a missing income, why? -> sum 750, mean 150. median 40. median: the single 600 pulls the mean far above the other four
2. way to fill a gap, from the four or the median: (a) thermometer read every hour, one hour missing; (b) items a shop sold on a day it was closed; (c) customer's monthly income; (d) plan a subscriber is on, recorded monthly -> (a) spline or straight line between neighbours, temperature usually moves smoothly from hour to hour. (b) zero, nothing was sold. (c) median, a few large incomes pull the mean up. (d) last known value, plan stays the same until changed
3. smoker column: Y, n, Yes, 0, NO, 1. name of the problem, column once cleaned? -> inconsistent data. yes, no, yes, no, no, yes. Y, Yes, 1 -> yes. n, 0, NO -> no
4. record 7 has no cheat value. training row for a model that predicts cheat? one use it still has? -> no, label missing, nothing to compare a prediction with. still counts in summaries, such as the share of divorced customers, and in methods that need no label, such as clustering (link)
5. column of zip codes with gaps. using types of attribute (link): why does the mean make no sense, what instead? -> zip code nominal, digits name a place, mean of two zip codes is not a place between them. most common zip code in the column, or leave it missing
6. draw from memory year 1 of a series with gaps, filled four times: zero, last known value, mean, spline -> zero: line drops to the axis at each gap. last known: flat step from the month before. mean: jump to the same level, 205, in every gap. spline: smooth curve through each gap, can dip below both neighbours where the series turns
