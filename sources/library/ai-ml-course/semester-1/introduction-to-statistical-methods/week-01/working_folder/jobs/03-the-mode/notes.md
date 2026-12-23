# Facts for "The mode: the value that turns up most often"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- mean, total divided by count. also frequency, the number of times a value occurs, and how one extreme value pulls the mean: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- four levels of measurement (nominal, ordinal, interval, ratio), and the proportion: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- median, middle value of the sorted data: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- which measure to report, with a month's total worked out for these same failures. also data with two or more peaks: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- majority-class baseline: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- filling a missing value with the most common one: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- outlier and noise, first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- histogram, and the fences of a box plot: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/

## What problem this solves
- question of the kind "what usually happens?", answered by one number or one name
- mode: second of the three measures of central tendency, single numbers (or, for the mode, a category) standing for the centre of a data set. the first: the mean (link)
- two uses in machine learning:
  - majority-class baseline: a rule that always answers the most common class, the mode of the label column. a real model has to beat it (link)
  - gap in a column of names or labels, such as a missing zip code: often filled with the column's most common value (link: cleaning data)

## The 13 days. Figure `failures`
- systems manager in charge of a company's network. records the number of server failures each day
- 13 days, in the order they happened: 1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6, 3
- question for the reader, before the figure: which number of failures comes up most often?
- `failures`: three steps. the list as recorded, the list sorted so that equal values sit together, equal values stacked as dots. tallest stack at 3, five dots high. 26 alone, far right
- sorting is a help for the eye; only the counts matter
- 3 on five days. 2 on two days. 0, 1, 4, 6, 7, 26 on one day each
- mode 3. the manager can say: the most common day has three server failures

## Definition. Figure `counts`
- **mode**: the value, or for data made of names the category, with the largest frequency. frequency: number of times a value occurs (link: mean)
- same as the largest share of the whole. a share of this kind is a proportion (link only, one line). 3 on 5 of 13 days, about 38 percent. value with the largest share always the value with the largest count, since every count is divided by the same total
- `counts`: frequency table of the 13 days, one row per value that occurs, value and count, with dots. row for 3 marked: mode 3, frequency 5. row for 26: largest value, once
- two numbers easily given by mistake:
  - 26, the largest value. answers another question: how bad was the worst day
  - 5, the frequency of the mode. how often, not which value
- question for the reader: if 1 had appeared ten times and 3 five times, would 1 have "mode 10" and 3 "mode 5"? -> no. one mode, 1, with frequency 10
- SQL, one row per day in table `daily`. mode = top row of a grouped count. copy exactly:

```sql
SELECT failures,
       COUNT(*) AS days
FROM daily
WHERE failures IS NOT NULL
GROUP BY failures
ORDER BY days DESC
LIMIT 1;
```

- column `failures` of the result: the mode. column `days`: its frequency
- why the `WHERE` line: `GROUP BY` puts all nulls in one group and `COUNT(*)` counts them, so with many missing days the top row could be null

## Why the manager wants the mode here. Figure `pull`
- the manager could also take the mean of the 13 days
- question for the reader, before the figure: leave out the day with 26 failures. which measure moves, the mean or the mode?
- `pull`: two dot plots, with the 26 and without it, axis broken between 7 and 26. mean from 4.85 to 3.08, mode at 3 in both
- working, after the figure. total 63 over 13 days. without the 26: $63 - 26 = 37$ over 12 days:

$$
\begin{aligned}
\bar{x} &= \frac{63}{13} \approx 4.85 \\
\bar{x}' &= \frac{37}{12} \approx 3.08
\end{aligned}
$$

- $\bar{x}$: mean of all 13 days, sum divided by count. $\bar{x}'$: mean of the 12 days left once the 26 is out
- one day moves the mean by about 1.76, almost two failures
- with the 26 in, 4.85 is above the count on 10 of the 13 days. describes neither a usual day nor the bad one
- the question decides the measure. "what usually happens, how many failures on a normal day?" -> mode, 3
- why the mode does not move: the 26 occurs once. it adds one to its own count and changes no other count. mode still 3 if that day had brought 260 failures, and still 3 with the day left out
- a question about totals is different: failures to expect over a month needs the mean, bad days included (link: which measure to report)

## Two modes. Figure `two`
- a list of numbers has exactly one mean. it can have more than one mode: two values can tie for the largest frequency
- changed record: four more days with one failure each, and the day with 26 left out
- question for the reader, before the figure: how many values are now the most common?
- `two`: above, the 13 days as recorded, one tallest stack. below, the changed record, 16 days, two stacks of five, at 1 and at 3
- 16 days. 1 five times, 3 five times. both are modes
- **bimodal**: data with two modes
- leaving out the 26 plays no part in the tie: with it kept, 1 and 3 still tie at five. it changes only the mean
- mean of the 16 days, a single number: $41/16 \approx 2.56$. (37 + 4 = 41)
- what two modes say: one failure and three failures are both the most common numbers of failures in a day. nothing more
- what they do not say: whether a typical day has one or three. nothing in the mode can choose between them
- two separate peaks often mean two kinds of day mixed in one record, such as weekdays and weekends. often, not always (link: two or more peaks)
- for the record with its one day of 26, the mode is still a better guide to a usual day than the mean
- the SQL above with `LIMIT 1`: on tied data returns one of the modes, no fixed rule for which, and hides the other. a query for the mode has to check for a tie, for example by keeping every row whose count equals the largest count
- second example, eight heights in cm: 165, 170, 162, 158, 155, 130, 170, 180. 170 twice, all others once: mode 170. correct the 130 to 180: now 170 twice and 180 twice, two modes, 170 and 180. one changed value was enough, because the largest count was only 2. small counts: a mode that is easily changed

## When no value repeats. Figure `measured`
- keep a heading with exactly the words "When no value repeats": another post links to it
- question for the reader: what is the mode if no value repeats?
- every value once (two or more values): every frequency is 1, all tie. definition read word for word: every value a mode. tells nothing about the data. so many textbooks say **no mode**. books differ; this post says no mode
- same whenever there are two or more different values and all share one frequency: ten different values each appearing twice, twenty numbers in all, none more common than the others
- common with measured data. times, weights, temperatures: continuous. recorded finely, to the millisecond or the gram, two readings are rarely exactly equal. with coarse rounding, repeats do happen
- remedy: group the values into ranges, count each range, take the range with the most values = tallest bar of a histogram, when the ranges are equally wide (link: finding outliers)
- ten page load times in seconds: 1.2, 1.7, 2.1, 2.3, 2.4, 2.6, 2.8, 3.1, 3.9, 4.6. each once
- `measured`: above, the ten times as dots, none repeated. below, one-second ranges with 2, 5, 2 and 1 values. tallest bar: 2 up to 3 seconds
- ranges here: from the lower end up to, but not including, the next whole second. so every time falls in exactly one range
- **modal class**: the range with the most values, all ranges equally wide. here 2 to 3 seconds
- where the ranges start and how wide they are can change which bar is tallest. same ten times, one-second ranges starting at 0.5: tallest is 1.5 to 2.5, with four. so the modal class is rougher than the mode of counted data such as failures

## The 26, a first look at an outlier. Figure `gap`
- 26 stands apart without any test. largest of the other twelve: 7. nothing between 7 and 26
- `gap`: the 13 days on a scale from 0 to 26, a bracket of 19 failures between 7 and 26 with nothing in it
- **outlier**: a value far from the rest (link: data quality). pull on the mean: shown in the mean post (link)
- precise rule comes later. one such rule: the box plot's fences, limits that flag values far beyond the middle half of the data (link: finding outliers)
- such a day usually has a cause of its own, such as a power cut taking several servers down at once. such days are rare, so the value sits alone
- outlier and noise: different things
  - **noise**: random error in the data. values changed from the true ones, or records that do not belong (link: data quality)
  - most of the 26 from a planned test, servers shut down on purpose, each shutdown logged as a failure: records that do not belong in a count of failures. noise. corrected or removed
  - really 26 failures that day: a true case, and the day the manager most needs to look into. an outlier, not noise
  - only a check of the logs tells which
- mode 3 either way

## The mode for categories. Figure `vehicles`
- the mode needs only counting. no adding, no sorting. so it can be used at every level of measurement (link: types of data): nominal, names with no order; ordinal, names or grades with an order; interval and ratio, numbers with equal steps, ratio with a true zero as well. for qualitative data (names, labels) and for numbers
- `vehicles`: 30 vehicles in a car park by type. car 14, motorbike 9, bicycle 5, bus 2. longest bar: car
- mode: car. 14 is its frequency, not the mode
- vehicle type is nominal. no mean vehicle: a car and a bus cannot be added. no median vehicle: the median needs sorted values (link), types have no order, bars could be drawn in any order. mode: the only one of the three centres this column has
- ordinal data, such as ratings from poor to excellent: mode works, median too, since ratings can be sorted

## Properties, and when to use the mode
- table, two columns, property and where seen:

| Property | Seen where |
| --- | --- |
| works for categories as well as numbers | vehicle type has a mode, car |
| may not be unique | four more 1s give two modes |
| may not exist | ten load times, each once |
| not moved by an extreme value | 26 or 260, the mode is 3 |

- condition on the last one: a lone extreme value, occurring once, made larger or smaller while it stays apart from the rest. it still occurs once, so no other count changes. needs a mode that occurs at least twice
- other side of the same property: the mode uses only the counts. sizes of 6, 7 and 26 play no part. so it says nothing about how far the values spread
- two cases for using it:
  - data on a nominal scale: the only one of the three centres there is
  - a decision resting on what happens most often: staffing for a usual day; a shop ordering more of the shoe size it sells most

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $\bar{x}$ | "x bar": the mean of the list, sum divided by count |
| $\bar{x}'$ | "x bar prime": the mean once the 26 is left out |

## To remember
- mode: the value with the largest frequency. a value (or category) of the data, never the frequency, and not the largest value just because it is large
- 13 days of failures: mode 3. mean $63/13 \approx 4.85$, pulled up by one day of 26. without that day: mean $37/12 \approx 3.08$, mode still 3
- one mean for a list of numbers, but possibly two modes (bimodal) or more. two modes say only that both values are the most common
- every value once: no mode. measured data: modal class, the tallest bar of a histogram with equal ranges
- only one of the three centres that works for nominal data
- outlier: a value far from the rest. noise only if it is an error in the record. a real bad day is a true case to look into

## Test yourself
1. failed sign-ins on 11 days: 4, 2, 7, 2, 5, 4, 2, 9, 4, 3, 40. mode or modes, mean, and which describes a usual day? -> sorted 2, 2, 2, 3, 4, 4, 4, 5, 7, 9, 40. 2 and 4 three times each: bimodal, modes 2 and 4. sum 82, mean $82/11 \approx 7.45$, larger than 9 of the 11 days because of the 40. modes describe a usual day better, but cannot say whether it has two or four
2. find the error: "In 5, 8, 8, 8, 12, 12, 30 the most common value appears three times, so the mode is 3." -> mode is the value, 8. three is its frequency
3. for each column, which of mean, median and mode can be found: operating system of each server; ticket priority low, medium, high, critical; request time in milliseconds -> operating system nominal: only the mode. priority ordinal: mode and median, can be sorted, not added. request time ratio: all three, mode best read from ranges, since finely measured times rarely repeat exactly
4. write six whole numbers with no mode. then change two of them so that the set has exactly two modes -> one answer: 1, 2, 3, 4, 5, 6 has no mode. change the 4 to 1 and the 6 to 3: 1, 1, 2, 3, 3, 5, modes 1 and 3
5. from the mean post (link): check that the deviations from the mean of 2, 3, 3, 8 (each value minus the mean) add up to zero, and give the mode -> mean $16/4 = 4$. deviations $-2$, $-1$, $-1$, 4, sum 0. mode 3
6. sketch the dot plot of the 13 days from memory. mark the mode with a dotted line, the mean with a solid one, and the value that pulls the mean -> stacks at 0, 1, 2 (two dots), 3 (five dots), 4, 6, 7, one dot far out at 26. dotted line at 3, through the tallest stack. solid line at 4.85, to its right. the 26 pulls the mean
