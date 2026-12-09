---
title: "[Draft] The mode: the value that turns up most often"
date: 2026-10-24
description: "How to find the value that turns up most often, why it describes a usual day when one bad day pulls the mean away, what it means when a data set has two modes or none, and why it is the one centre that works for categories."
---

The mode is the second of the three measures of central tendency, single numbers that stand for the centre of a data set, after the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), which is the total divided by the count. The mode is the value that turns up most often. Machine learning uses it in two places: the [majority-class baseline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) always answers the most common class, which is the mode of the label column, and a gap in a column of names, such as a missing zip code, is often filled with the column's most common value ([Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/)).

## The most frequent value

A systems manager in charge of a company's network records how many server failures happen each day. These are 13 days of the record, in the order they happened: 1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6 and 3 failures. Before reading the figure, find the number of failures that comes up most often.

```figure
failures
Finding the mode of the 13 days. Sorting puts equal values side by side, and stacking them shows one tallest stack, five dots high at 3.
```

The value 3 appears on five of the 13 days, more often than any other value: 2 appears twice, and every other value once. So the mode is 3, and the manager can say that the most common day has three server failures.

## What the mode is, and what it is not

The mode names the most common value in a data set. The number of times a value appears is its frequency, the same frequency that weighted each value in a table of counts in [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/). Written as a frequency table, the 13 days give one row per value that occurs.

```figure
counts
The 13 days as a frequency table, one row per value that occurs. The mode is the value in the row with the largest count: 3, whose frequency is 5. The 26 is the largest value, and it occurs once.
```

Two other numbers in the table are easy to give in place of the mode. The 26 is the largest value, which answers a different question: how bad was the worst day. The 5 is the frequency of the mode, how often it occurs. If 1 had appeared ten times and 3 five times, the data would have one mode, 1, with frequency 10; nothing would be "mode 10" or "mode 5".

The **mode** is the value, or for data made of names the category, with the largest frequency. The frequency may also be given as a share of the whole: 3 occurs on 5 of the 13 days, about 38 percent, and the value with the largest share is always the value with the largest count.

In SQL, with one row per day in a table `daily`, the mode is the top row of a grouped count:

```sql
SELECT failures,
       COUNT(*) AS days
FROM daily
WHERE failures IS NOT NULL
GROUP BY failures
ORDER BY days DESC
LIMIT 1;
```

The grouped value is the mode, and `days` beside it is its frequency.

## Why the manager wants the mode here

The manager could also use the mean of the 13 days. Before looking at the figure, guess which of the two measures moves when the day with 26 failures is left out.

```figure
pull
The same days with the 26 and without it, on an axis broken between 7 and 26. The mean moves from 4.85 to 3.08, and the mode stays at 3.
```

$$
\begin{aligned}
\bar{x} &= \frac{63}{13} \approx 4.85 \\
\bar{x}' &= \frac{37}{12} \approx 3.08
\end{aligned}
$$

Here $\bar{x}$ is the mean of the list, the sum of the values divided by how many there are, and $\bar{x}'$ is the mean of the 12 days left once the 26 is out. The 13 days add up to 63 failures, and without the 26 they add up to $63 - 26 = 37$. One day moves the mean by almost two failures. With the 26 in, the mean of 4.85 is more than the failures on 10 of the 13 days, so it describes neither a usual day nor the bad one.

The manager's question decides the measure. The question is what usually happens: how many failures a normal day brings. The mode answers it directly, three. The 26 occurs once, so it adds one to its own count and changes no other count, and the mode would still be 3 if that day had brought 260 failures, or if it were left out. A question about totals is different: the number of failures to expect over a month needs the mean, and [Which measure to report](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/#which-measure-to-report) works it out for these same days.

## Two modes

A data set has exactly one mean, but it can have more than one mode, because two values can tie for the largest frequency. To see a tie, change the record: suppose there were four more days with one failure each, and the day with 26 is left out. Before looking, count how many values are now the most common.

```figure
two
Above, the 13 days as recorded, with one tallest stack. Below, four more days of 1 failure and no 26: 16 days, with two stacks of five.
```

The changed data has 16 days, with 1 and 3 each appearing five times. Leaving out the 26 changes only the mean: with it kept, 1 and 3 would still tie at five. Both are modes, and data with two modes is called **bimodal**. Its mean is still a single number, $41/16 \approx 2.56$.

Two modes say exactly what the definition says: one failure and three failures are both the most common numbers of failures in a day. They do not say whether a typical day has one failure or three, and nothing in the mode can choose between them. Two separate peaks often mean that two kinds of day are mixed in one record, such as weekdays and weekends; [Two or more peaks](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/#two-or-more-peaks) looks at that shape. For the record as it was, with its one day of 26, the mode is still a better guide to a usual day than the mean.

The SQL query above keeps only the top row with `LIMIT 1`, so on this data it would return one of the two modes, with no fixed rule for which, and hide the other. A query for the mode has to check for a tie, for example by keeping every row whose count equals the largest count.

## When no value repeats

When every value appears once, every value has frequency 1 and all of them tie. Read word for word, the definition then makes every value a mode, which tells nothing about the data, so many textbooks say such data has **no mode**. The same holds whenever all the values share one frequency: ten different values that each appear twice, twenty numbers in all, have no value more common than the others.

Measured data meets this case all the time. Times, weights and temperatures are continuous, and when they are recorded finely, to the millisecond or the gram, two readings are rarely exactly equal. The mode is then read from ranges: group the values, count each range, and take the range with the most values, which is the tallest bar of a histogram ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)).

```figure
measured
Ten page load times in seconds. As dots, each time appears once, so none is the mode. Grouped into one-second ranges, five fall from 2 up to 3 seconds, the tallest bar.
```

The range with the tallest bar is called the **modal class**. Here a range runs from its lower end up to, but not including, the next whole second. Where the ranges start and how wide they are can change which bar is tallest, so the modal class is a rougher answer than the mode of counted data such as failures.

## The 26: a first look at an outlier

The 26 stands apart from the other twelve days without any test. Apart from it, the largest value is 7, and nothing lies between 7 and 26.

```figure
gap
Twelve days lie between 0 and 7. The 26 lies 19 failures beyond the 7, with no day in between.
```

A value far from the rest is an **outlier** ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)), and [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) showed how one pulls the mean. A precise rule for when a value counts as an outlier comes later; the box plot's fences in [Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/), limits that flag values far beyond the middle half of the data, are one such rule. A day like this usually has a cause of its own, such as a power cut that took several servers down at once. Such days are rare, which is why the value sits alone.

An outlier and noise are different things. **Noise** is random error in the data: values changed from the true ones, or records that do not belong. If most of the 26 came from a planned test, with servers shut down on purpose and each shutdown logged as a failure, those records do not belong in a count of failures: they are noise, and they are corrected or removed. If there really were 26 failures that day, the 26 is a true case, and it is the day the manager most needs to look into. Only a check of the logs tells which. Either way the mode stays 3.

## The mode for categories

Of the three centres, the mode is the only one that needs nothing but counting. So it can be found at every level of measurement ([Types of data and the four levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/)), nominal, ordinal, interval and ratio, and for qualitative data, names and labels, as well as for numbers.

```figure
vehicles
Thirty vehicles in a car park, by type. Car has the longest bar, so the mode is car.
```

Vehicle type is nominal: the types are names, with no order and no numbers. There is no mean vehicle, because a car and a bus cannot be added, and no median vehicle, because the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) needs the values sorted and the types have no order. The bars could be drawn in any order. The mode, car, is the only one of the three centres this column has. For ordinal data, such as ratings from poor to excellent, the mode works too, and so does the median, because ratings can be sorted.

## Properties, and when to use the mode

Each property of the mode, with the example that shows it:

| Property | Seen where |
| --- | --- |
| works for categories as well as numbers | vehicle type has a mode, car |
| may not be unique | four more 1s give two modes |
| may not exist | ten load times, each once |
| not moved by an extreme value | 26 or 260, the mode is 3 |

The last property needs one condition. Making an extreme value larger or smaller, while it stays apart from the rest, does not change the mode, because the value still occurs once. The other side of the same property is that the mode uses only the counts: the sizes of 6, 7 and 26 play no part in it, so it says nothing about how far the values spread.

The mode is the measure to use in two cases. The first is data measured on a nominal scale, where it is the only centre there is. The second is a decision that rests on what happens most often: the manager planning staff for a usual day, or a shop ordering more of the shoe size it sells most.

## What to remember

- The mode is the value with the largest frequency. It is a value of the data, never the frequency itself and never simply the largest value.
- For the 13 days of server failures the mode is 3, and the mean is $63/13 \approx 4.85$, pulled up by the one day of 26. Without that day the mean is $37/12 \approx 3.08$ and the mode is still 3.
- A data set has one mean, but it can have two modes (bimodal) or more. Two modes say only that both values are the most common.
- When every value appears once, the data has no mode. For measured data, the mode is read as the tallest bar of a histogram, the modal class.
- The mode is the only one of the three centres that works for nominal data.
- An outlier is a value far from the rest. It is noise only if it is a recording error; a real bad day is a true case to look into.

## Test yourself

1. Failed sign-ins on 11 days: 4, 2, 7, 2, 5, 4, 2, 9, 4, 3, 40. Find the mode, or modes, and the mean, and say which describes a usual day.
2. Find the error: "In 5, 8, 8, 8, 12, 12, 30 the most common value appears three times, so the mode is 3."
3. For each column, say which of the mean, the median and the mode can be found: the operating system of each server; ticket priority low, medium, high, critical; request time in milliseconds.
4. Write six whole numbers with no mode. Then change two of them so the set has exactly two modes.
5. From [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/): check that the deviations from the mean of 2, 3, 3, 8 add up to zero, and give the mode of the same four values.
6. Sketch the dot plot of the 13 days of server failures from memory. Mark the mode with a dotted line and the mean with a solid one, and mark the value that pulls the mean.

> **Answers.**
>
> 1. Sorted: 2, 2, 2, 3, 4, 4, 4, 5, 7, 9, 40. Both 2 and 4 appear three times, so the data is bimodal, with modes 2 and 4. The sum is 82, so the mean is $82/11 \approx 7.45$, larger than 9 of the 11 days because of the 40. The modes describe a usual day better, though they cannot say whether it has two failed sign-ins or four.
> 2. The mode is the value that appears most often, 8. Three is its frequency.
> 3. Operating system is nominal: only the mode. Priority is ordinal: the mode and the median, since priorities can be sorted but not added. Request time is a ratio quantity: all three, with the mode best read from ranges, as for the page load times, since finely measured times rarely repeat exactly.
> 4. One answer: 1, 2, 3, 4, 5, 6 has no mode. Change the 4 to 1 and the 6 to 3, which gives 1, 1, 2, 3, 3, 5, with modes 1 and 3.
> 5. The mean is $16/4 = 4$. The deviations are $-2$, $-1$, $-1$ and $4$, and they add up to 0. The mode is 3.
> 6. Stacks of dots at 0, 1, 2 (two dots), 3 (five dots), 4, 6 and 7, and one dot far out at 26. The dotted mode line is at 3, through the tallest stack, and the solid mean line is at 4.85, to its right. The 26 pulls the mean.

## Figures

```html figure=failures
<svg viewBox="0 0 300 216" role="img" aria-label="The 13 daily counts of server failures in three steps. As recorded: 1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6, 3. Sorted: 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26, with the five 3s side by side. Stacked as a dot plot, the tallest stack is at 3, five dots high, so the mode is 3. The 26 sits alone far to the right.">
  <style>.failures-dot { fill: var(--muted); } .failures-hi { fill: var(--accent); } .failures-mean, .failures-median, .failures-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .failures-median { stroke-dasharray: 5 3; } .failures-mode { stroke-dasharray: 1.5 2.5; } .failures-acc { fill: var(--accent); } .failures-cell { fill: var(--surface); stroke: var(--line); } .failures-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="16">1  the 13 days as recorded</text>
  <rect class="failures-cell" x="8" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="38" text-anchor="middle">1</text>
  <rect class="failures-cell" x="30" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="52" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="38" text-anchor="middle">0</text>
  <rect class="failures-cell" x="74" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="96" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="106" y="38" text-anchor="middle">26</text>
  <rect class="failures-cell" x="118" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="128" y="38" text-anchor="middle">2</text>
  <rect class="failures-cell" x="140" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="150" y="38" text-anchor="middle">7</text>
  <rect class="failures-cell" x="162" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="172" y="38" text-anchor="middle">4</text>
  <rect class="failures-cell" x="184" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="194" y="38" text-anchor="middle">2</text>
  <rect class="failures-cell" x="206" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="228" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="38" text-anchor="middle">3</text>
  <rect class="failures-cell" x="250" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="38" text-anchor="middle">6</text>
  <rect class="failures-cell" x="272" y="24" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="38" text-anchor="middle">3</text>
  <text class="fig-text" x="8" y="64">2  sort: equal values together</text>
  <rect class="failures-cell" x="8" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="18" y="86" text-anchor="middle">0</text>
  <rect class="failures-cell" x="30" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="40" y="86" text-anchor="middle">1</text>
  <rect class="failures-cell" x="52" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="62" y="86" text-anchor="middle">2</text>
  <rect class="failures-cell" x="74" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="84" y="86" text-anchor="middle">2</text>
  <rect class="failures-pick" x="96" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="106" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="118" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="128" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="140" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="150" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="162" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="172" y="86" text-anchor="middle">3</text>
  <rect class="failures-pick" x="184" y="72" width="20" height="20" rx="3"/>
  <text class="fig-text" x="194" y="86" text-anchor="middle">3</text>
  <rect class="failures-cell" x="206" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="216" y="86" text-anchor="middle">4</text>
  <rect class="failures-cell" x="228" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="238" y="86" text-anchor="middle">6</text>
  <rect class="failures-cell" x="250" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="260" y="86" text-anchor="middle">7</text>
  <rect class="failures-cell" x="272" y="72" width="20" height="20" rx="3"/>
  <text class="fig-note" x="282" y="86" text-anchor="middle">26</text>
  <text class="fig-note" x="150" y="106" text-anchor="middle">3 appears 5 times</text>
  <text class="fig-text" x="8" y="130">3  stack equal values</text>
  <path class="fig-line" d="M8 196 H297"/>
  <path class="fig-line" d="M16 196 V199"/>
  <text class="fig-note" x="16" y="210" text-anchor="middle">0</text>
  <path class="fig-line" d="M68.5 196 V199"/>
  <text class="fig-note" x="68.5" y="210" text-anchor="middle">5</text>
  <path class="fig-line" d="M121 196 V199"/>
  <text class="fig-note" x="121" y="210" text-anchor="middle">10</text>
  <path class="fig-line" d="M173.5 196 V199"/>
  <text class="fig-note" x="173.5" y="210" text-anchor="middle">15</text>
  <path class="fig-line" d="M226 196 V199"/>
  <text class="fig-note" x="226" y="210" text-anchor="middle">20</text>
  <path class="fig-line" d="M278.5 196 V199"/>
  <text class="fig-note" x="278.5" y="210" text-anchor="middle">25</text>
  <path class="failures-mode" d="M47.5 196 V142"/>
  <text class="fig-text" x="51.5" y="150">mode 3</text>
  <text class="fig-note" x="289" y="182" text-anchor="middle">26</text>
  <g data-count="13"><circle class="failures-dot" cx="16" cy="192" r="3" data-item/><circle class="failures-dot" cx="26.5" cy="192" r="3" data-item/><circle class="failures-dot" cx="37" cy="192" r="3" data-item/><circle class="failures-dot" cx="37" cy="185.5" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="192" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="185.5" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="179" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="172.5" r="3" data-item/><circle class="failures-hi" cx="47.5" cy="166" r="3" data-item/><circle class="failures-dot" cx="58" cy="192" r="3" data-item/><circle class="failures-dot" cx="79" cy="192" r="3" data-item/><circle class="failures-dot" cx="89.5" cy="192" r="3" data-item/><circle class="failures-dot" cx="289" cy="192" r="3" data-item/></g>
</svg>
```

```html figure=counts
<svg viewBox="0 0 300 176" role="img" aria-label="The frequency table of the 13 days. Value 0 once, 1 once, 2 twice, 3 five times, 4 once, 6 once, 7 once, 26 once. The row for 3 is marked: 3 is the mode and 5 is its frequency. The row for 26 is the largest value, seen once, and is not the mode.">
  <style>.counts-dot { fill: var(--muted); } .counts-hi { fill: var(--accent); } .counts-mean, .counts-median, .counts-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .counts-median { stroke-dasharray: 5 3; } .counts-mode { stroke-dasharray: 1.5 2.5; } .counts-acc { fill: var(--accent); } .counts-cell { fill: var(--surface); stroke: var(--line); } .counts-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="30" y="16" text-anchor="middle">value</text>
  <text class="fig-note" x="78" y="16" text-anchor="middle">count</text>
  <rect class="counts-cell" x="8" y="24" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="36" text-anchor="middle">0</text>
  <rect class="counts-cell" x="56" y="24" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="36" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="32" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="42" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="54" text-anchor="middle">1</text>
  <rect class="counts-cell" x="56" y="42" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="54" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="50" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="60" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="72" text-anchor="middle">2</text>
  <rect class="counts-cell" x="56" y="60" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="72" text-anchor="middle">2</text>
  <g data-count="2"><circle class="counts-dot" cx="112" cy="68" r="2.5" data-item/><circle class="counts-dot" cx="120" cy="68" r="2.5" data-item/></g>
  <rect class="counts-pick" x="8" y="78" width="44" height="16" rx="3"/>
  <text class="fig-text" x="30" y="90" text-anchor="middle">3</text>
  <rect class="counts-pick" x="56" y="78" width="44" height="16" rx="3"/>
  <text class="fig-text" x="78" y="90" text-anchor="middle">5</text>
  <g data-count="5"><circle class="counts-hi" cx="112" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="120" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="128" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="136" cy="86" r="2.5" data-item/><circle class="counts-hi" cx="144" cy="86" r="2.5" data-item/></g>
  <text class="fig-text" x="160" y="90">mode 3, frequency 5</text>
  <rect class="counts-cell" x="8" y="96" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="108" text-anchor="middle">4</text>
  <rect class="counts-cell" x="56" y="96" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="108" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="104" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="114" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="126" text-anchor="middle">6</text>
  <rect class="counts-cell" x="56" y="114" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="126" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="122" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="132" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="144" text-anchor="middle">7</text>
  <rect class="counts-cell" x="56" y="132" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="144" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="140" r="2.5" data-item/></g>
  <rect class="counts-cell" x="8" y="150" width="44" height="16" rx="3"/>
  <text class="fig-note" x="30" y="162" text-anchor="middle">26</text>
  <rect class="counts-cell" x="56" y="150" width="44" height="16" rx="3"/>
  <text class="fig-note" x="78" y="162" text-anchor="middle">1</text>
  <g data-count="1"><circle class="counts-dot" cx="112" cy="158" r="2.5" data-item/></g>
  <text class="fig-note" x="128" y="162">largest value, once</text>
</svg>
```

```html figure=pull
<svg viewBox="0 0 300 248" role="img" aria-label="Two dot plots on the same axis, broken between 7 and 26. With the 26: the mean is 63 over 13, 4.85, to the right of the mode 3. With the 26 left out: the mean is 37 over 12, 3.08, next to the mode, which is still 3.">
  <style>.pull-dot { fill: var(--muted); } .pull-hi { fill: var(--accent); } .pull-mean, .pull-median, .pull-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .pull-median { stroke-dasharray: 5 3; } .pull-mode { stroke-dasharray: 1.5 2.5; } .pull-acc { fill: var(--accent); } .pull-cell { fill: var(--surface); stroke: var(--line); } .pull-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">with the 26: 63 / 13 = 4.85</text>
  <path class="fig-line" d="M12 102 H244 M252 102 H288"/>
  <path class="fig-line" d="M241 106 L247 98 M249 106 L255 98"/>
  <path class="fig-line" d="M20 102 V105"/>
  <text class="fig-note" x="20" y="116" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 102 V105"/>
  <text class="fig-note" x="50" y="116" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 102 V105"/>
  <text class="fig-note" x="80" y="116" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 102 V105"/>
  <text class="fig-note" x="110" y="116" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 102 V105"/>
  <text class="fig-note" x="140" y="116" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 102 V105"/>
  <text class="fig-note" x="170" y="116" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 102 V105"/>
  <text class="fig-note" x="200" y="116" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 102 V105"/>
  <text class="fig-note" x="230" y="116" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 102 V105"/>
  <text class="fig-note" x="276" y="116" text-anchor="middle">26</text>
  <path class="pull-mode" d="M110 102 V28"/>
  <text class="fig-note" x="106" y="36" text-anchor="end">mode 3</text>
  <path class="pull-mean" d="M165.38 102 V41"/>
  <text class="fig-text" x="169.38" y="49">mean 4.85</text>
  <g data-count="13"><circle class="pull-dot" cx="20" cy="98" r="3" data-item/><circle class="pull-dot" cx="50" cy="98" r="3" data-item/><circle class="pull-dot" cx="80" cy="98" r="3" data-item/><circle class="pull-dot" cx="80" cy="91.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="98" r="3" data-item/><circle class="pull-dot" cx="110" cy="91.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="85" r="3" data-item/><circle class="pull-dot" cx="110" cy="78.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="72" r="3" data-item/><circle class="pull-dot" cx="140" cy="98" r="3" data-item/><circle class="pull-dot" cx="200" cy="98" r="3" data-item/><circle class="pull-dot" cx="230" cy="98" r="3" data-item/><circle class="pull-hi" cx="276" cy="98" r="3" data-item/></g>
  <text class="fig-text" x="8" y="142">without it: 37 / 12 = 3.08</text>
  <path class="fig-line" d="M12 228 H244 M252 228 H288"/>
  <path class="fig-line" d="M241 232 L247 224 M249 232 L255 224"/>
  <path class="fig-line" d="M20 228 V231"/>
  <text class="fig-note" x="20" y="242" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 228 V231"/>
  <text class="fig-note" x="50" y="242" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 228 V231"/>
  <text class="fig-note" x="80" y="242" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 228 V231"/>
  <text class="fig-note" x="110" y="242" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 228 V231"/>
  <text class="fig-note" x="140" y="242" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 228 V231"/>
  <text class="fig-note" x="170" y="242" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 228 V231"/>
  <text class="fig-note" x="200" y="242" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 228 V231"/>
  <text class="fig-note" x="230" y="242" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 228 V231"/>
  <text class="fig-note" x="276" y="242" text-anchor="middle">26</text>
  <path class="pull-mode" d="M110 228 V154"/>
  <text class="fig-note" x="106" y="162" text-anchor="end">mode 3</text>
  <path class="pull-mean" d="M112.5 228 V167"/>
  <text class="fig-text" x="116.5" y="175">mean 3.08</text>
  <text class="fig-note" x="292" y="220" text-anchor="end">no 26</text>
  <g data-count="12"><circle class="pull-dot" cx="20" cy="224" r="3" data-item/><circle class="pull-dot" cx="50" cy="224" r="3" data-item/><circle class="pull-dot" cx="80" cy="224" r="3" data-item/><circle class="pull-dot" cx="80" cy="217.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="224" r="3" data-item/><circle class="pull-dot" cx="110" cy="217.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="211" r="3" data-item/><circle class="pull-dot" cx="110" cy="204.5" r="3" data-item/><circle class="pull-dot" cx="110" cy="198" r="3" data-item/><circle class="pull-dot" cx="140" cy="224" r="3" data-item/><circle class="pull-dot" cx="200" cy="224" r="3" data-item/><circle class="pull-dot" cx="230" cy="224" r="3" data-item/></g>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 74" role="img" aria-label="The 13 daily counts on a scale from 0 to 26. Twelve values lie between 0 and 7. The 26 lies alone, 19 failures beyond the 7, with no values in between.">
  <style>.gap-dot { fill: var(--muted); } .gap-hi { fill: var(--accent); } .gap-mean, .gap-median, .gap-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .gap-median { stroke-dasharray: 5 3; } .gap-mode { stroke-dasharray: 1.5 2.5; } .gap-acc { fill: var(--accent); } .gap-cell { fill: var(--surface); stroke: var(--line); } .gap-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .gap-span { stroke: var(--fg); fill: none; }</style>
  <path class="fig-line" d="M8 54 H297"/>
  <path class="fig-line" d="M16 54 V57"/>
  <text class="fig-note" x="16" y="68" text-anchor="middle">0</text>
  <path class="fig-line" d="M68.5 54 V57"/>
  <text class="fig-note" x="68.5" y="68" text-anchor="middle">5</text>
  <path class="fig-line" d="M121 54 V57"/>
  <text class="fig-note" x="121" y="68" text-anchor="middle">10</text>
  <path class="fig-line" d="M173.5 54 V57"/>
  <text class="fig-note" x="173.5" y="68" text-anchor="middle">15</text>
  <path class="fig-line" d="M226 54 V57"/>
  <text class="fig-note" x="226" y="68" text-anchor="middle">20</text>
  <path class="fig-line" d="M278.5 54 V57"/>
  <text class="fig-note" x="278.5" y="68" text-anchor="middle">25</text>
  <path class="gap-span" d="M89.5 34 H289 M89.5 30 V38 M289 30 V38"/>
  <text class="fig-text" x="189.25" y="26" text-anchor="middle">19, with nothing in it</text>
  <g data-count="13"><circle class="gap-dot" cx="16" cy="50" r="3" data-item/><circle class="gap-dot" cx="26.5" cy="50" r="3" data-item/><circle class="gap-dot" cx="37" cy="50" r="3" data-item/><circle class="gap-dot" cx="37" cy="43.5" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="50" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="43.5" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="37" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="30.5" r="3" data-item/><circle class="gap-dot" cx="47.5" cy="24" r="3" data-item/><circle class="gap-dot" cx="58" cy="50" r="3" data-item/><circle class="gap-dot" cx="79" cy="50" r="3" data-item/><circle class="gap-dot" cx="89.5" cy="50" r="3" data-item/><circle class="gap-hi" cx="289" cy="50" r="3" data-item/></g>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 228" role="img" aria-label="Two dot plots on the same axis, broken between 7 and 26. The 13 days as recorded have one tallest stack, five 3s, so one mode, 3. With four more days of 1 failure and the 26 left out, there are 16 days and two stacks of five, at 1 and at 3: two modes, 1 and 3.">
  <style>.two-dot { fill: var(--muted); } .two-hi { fill: var(--accent); } .two-mean, .two-median, .two-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .two-median { stroke-dasharray: 5 3; } .two-mode { stroke-dasharray: 1.5 2.5; } .two-acc { fill: var(--accent); } .two-cell { fill: var(--surface); stroke: var(--line); } .two-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">as recorded: one mode</text>
  <path class="fig-line" d="M12 92 H244 M252 92 H288"/>
  <path class="fig-line" d="M241 96 L247 88 M249 96 L255 88"/>
  <path class="fig-line" d="M20 92 V95"/>
  <text class="fig-note" x="20" y="106" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 92 V95"/>
  <text class="fig-note" x="50" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 92 V95"/>
  <text class="fig-note" x="80" y="106" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 92 V95"/>
  <text class="fig-note" x="110" y="106" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 92 V95"/>
  <text class="fig-note" x="140" y="106" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 92 V95"/>
  <text class="fig-note" x="170" y="106" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 92 V95"/>
  <text class="fig-note" x="200" y="106" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 92 V95"/>
  <text class="fig-note" x="230" y="106" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 92 V95"/>
  <text class="fig-note" x="276" y="106" text-anchor="middle">26</text>
  <path class="two-mode" d="M110 92 V36"/>
  <text class="fig-note" x="110" y="32" text-anchor="middle">mode 3</text>
  <g data-count="13"><circle class="two-dot" cx="20" cy="88" r="3" data-item/><circle class="two-dot" cx="50" cy="88" r="3" data-item/><circle class="two-dot" cx="80" cy="88" r="3" data-item/><circle class="two-dot" cx="80" cy="81.5" r="3" data-item/><circle class="two-hi" cx="110" cy="88" r="3" data-item/><circle class="two-hi" cx="110" cy="81.5" r="3" data-item/><circle class="two-hi" cx="110" cy="75" r="3" data-item/><circle class="two-hi" cx="110" cy="68.5" r="3" data-item/><circle class="two-hi" cx="110" cy="62" r="3" data-item/><circle class="two-dot" cx="140" cy="88" r="3" data-item/><circle class="two-dot" cx="200" cy="88" r="3" data-item/><circle class="two-dot" cx="230" cy="88" r="3" data-item/><circle class="two-dot" cx="276" cy="88" r="3" data-item/></g>
  <text class="fig-text" x="8" y="132">four more 1s, no 26: two modes</text>
  <path class="fig-line" d="M12 208 H244 M252 208 H288"/>
  <path class="fig-line" d="M241 212 L247 204 M249 212 L255 204"/>
  <path class="fig-line" d="M20 208 V211"/>
  <text class="fig-note" x="20" y="222" text-anchor="middle">0</text>
  <path class="fig-line" d="M50 208 V211"/>
  <text class="fig-note" x="50" y="222" text-anchor="middle">1</text>
  <path class="fig-line" d="M80 208 V211"/>
  <text class="fig-note" x="80" y="222" text-anchor="middle">2</text>
  <path class="fig-line" d="M110 208 V211"/>
  <text class="fig-note" x="110" y="222" text-anchor="middle">3</text>
  <path class="fig-line" d="M140 208 V211"/>
  <text class="fig-note" x="140" y="222" text-anchor="middle">4</text>
  <path class="fig-line" d="M170 208 V211"/>
  <text class="fig-note" x="170" y="222" text-anchor="middle">5</text>
  <path class="fig-line" d="M200 208 V211"/>
  <text class="fig-note" x="200" y="222" text-anchor="middle">6</text>
  <path class="fig-line" d="M230 208 V211"/>
  <text class="fig-note" x="230" y="222" text-anchor="middle">7</text>
  <path class="fig-line" d="M276 208 V211"/>
  <text class="fig-note" x="276" y="222" text-anchor="middle">26</text>
  <path class="two-mode" d="M50 208 V152"/>
  <text class="fig-note" x="50" y="148" text-anchor="middle">mode 1</text>
  <path class="two-mode" d="M110 208 V152"/>
  <text class="fig-note" x="110" y="148" text-anchor="middle">mode 3</text>
  <g data-count="16"><circle class="two-dot" cx="20" cy="204" r="3" data-item/><circle class="two-hi" cx="50" cy="204" r="3" data-item/><circle class="two-hi" cx="50" cy="197.5" r="3" data-item/><circle class="two-hi" cx="50" cy="191" r="3" data-item/><circle class="two-hi" cx="50" cy="184.5" r="3" data-item/><circle class="two-hi" cx="50" cy="178" r="3" data-item/><circle class="two-dot" cx="80" cy="204" r="3" data-item/><circle class="two-dot" cx="80" cy="197.5" r="3" data-item/><circle class="two-hi" cx="110" cy="204" r="3" data-item/><circle class="two-hi" cx="110" cy="197.5" r="3" data-item/><circle class="two-hi" cx="110" cy="191" r="3" data-item/><circle class="two-hi" cx="110" cy="184.5" r="3" data-item/><circle class="two-hi" cx="110" cy="178" r="3" data-item/><circle class="two-dot" cx="140" cy="204" r="3" data-item/><circle class="two-dot" cx="200" cy="204" r="3" data-item/><circle class="two-dot" cx="230" cy="204" r="3" data-item/></g>
</svg>
```

```html figure=measured
<svg viewBox="0 0 300 226" role="img" aria-label="Ten page load times in seconds: 1.2, 1.7, 2.1, 2.3, 2.4, 2.6, 2.8, 3.1, 3.9, 4.6. On a dot plot every value appears once, so no value is the most frequent. Grouped into one-second ranges the counts are 2, 5, 2 and 1, and the tallest bar is the range from 2 to 3 seconds.">
  <style>.measured-dot { fill: var(--muted); } .measured-hi { fill: var(--accent); } .measured-mean, .measured-median, .measured-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .measured-median { stroke-dasharray: 5 3; } .measured-mode { stroke-dasharray: 1.5 2.5; } .measured-acc { fill: var(--accent); } .measured-cell { fill: var(--surface); stroke: var(--line); } .measured-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .measured-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">each time once: no mode</text>
  <path class="fig-line" d="M12 56 H288"/>
  <path class="fig-line" d="M20 56 V59"/>
  <text class="fig-note" x="20" y="70" text-anchor="middle">1</text>
  <path class="fig-line" d="M85 56 V59"/>
  <text class="fig-note" x="85" y="70" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 56 V59"/>
  <text class="fig-note" x="150" y="70" text-anchor="middle">3</text>
  <path class="fig-line" d="M215 56 V59"/>
  <text class="fig-note" x="215" y="70" text-anchor="middle">4</text>
  <path class="fig-line" d="M280 56 V59"/>
  <text class="fig-note" x="280" y="70" text-anchor="middle">5</text>
  <g data-count="10"><circle class="measured-dot" cx="33" cy="52" r="3" data-item/><circle class="measured-dot" cx="65.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="91.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="104.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="111" cy="52" r="3" data-item/><circle class="measured-dot" cx="124" cy="52" r="3" data-item/><circle class="measured-dot" cx="137" cy="52" r="3" data-item/><circle class="measured-dot" cx="156.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="208.5" cy="52" r="3" data-item/><circle class="measured-dot" cx="254" cy="52" r="3" data-item/></g>
  <text class="fig-text" x="8" y="96">grouped into one-second ranges</text>
  <rect class="measured-bar" x="21" y="176" width="63" height="28" data-value="2" data-dim="h"/>
  <text class="fig-note" x="52.5" y="171" text-anchor="middle">2</text>
  <rect class="measured-pick" x="86" y="134" width="63" height="70" data-value="5" data-dim="h"/>
  <text class="fig-text" x="117.5" y="129" text-anchor="middle">5</text>
  <rect class="measured-bar" x="151" y="176" width="63" height="28" data-value="2" data-dim="h"/>
  <text class="fig-note" x="182.5" y="171" text-anchor="middle">2</text>
  <rect class="measured-bar" x="216" y="190" width="63" height="14" data-value="1" data-dim="h"/>
  <text class="fig-note" x="247.5" y="185" text-anchor="middle">1</text>
  <path class="fig-line" d="M12 204 H288"/>
  <path class="fig-line" d="M20 204 V207"/>
  <text class="fig-note" x="20" y="218" text-anchor="middle">1</text>
  <path class="fig-line" d="M85 204 V207"/>
  <text class="fig-note" x="85" y="218" text-anchor="middle">2</text>
  <path class="fig-line" d="M150 204 V207"/>
  <text class="fig-note" x="150" y="218" text-anchor="middle">3</text>
  <path class="fig-line" d="M215 204 V207"/>
  <text class="fig-note" x="215" y="218" text-anchor="middle">4</text>
  <path class="fig-line" d="M280 204 V207"/>
  <text class="fig-note" x="280" y="218" text-anchor="middle">5</text>
  <text class="fig-note" x="117" y="116" text-anchor="middle">modal class: 2 to 3</text>
</svg>
```

```html figure=vehicles
<svg viewBox="0 0 300 100" role="img" aria-label="Bar chart of 30 vehicles in a car park by type: car 14, motorbike 9, bicycle 5, bus 2. The car bar is the longest, so the mode is car.">
  <style>.vehicles-dot { fill: var(--muted); } .vehicles-hi { fill: var(--accent); } .vehicles-mean, .vehicles-median, .vehicles-mode { stroke: var(--fg); stroke-width: 1.5; fill: none; } .vehicles-median { stroke-dasharray: 5 3; } .vehicles-mode { stroke-dasharray: 1.5 2.5; } .vehicles-acc { fill: var(--accent); } .vehicles-cell { fill: var(--surface); stroke: var(--line); } .vehicles-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .vehicles-bar { fill: var(--surface); stroke: var(--muted); }</style>
  <text class="fig-text" x="67" y="19" text-anchor="end">car</text>
  <rect class="vehicles-pick" x="73" y="8" width="84" height="14" data-value="14" data-dim="w"/>
  <text class="fig-text" x="163" y="19">14: car is the mode</text>
  <text class="fig-note" x="67" y="41" text-anchor="end">motorbike</text>
  <rect class="vehicles-bar" x="73" y="30" width="54" height="14" data-value="9" data-dim="w"/>
  <text class="fig-note" x="133" y="41">9</text>
  <text class="fig-note" x="67" y="63" text-anchor="end">bicycle</text>
  <rect class="vehicles-bar" x="73" y="52" width="30" height="14" data-value="5" data-dim="w"/>
  <text class="fig-note" x="109" y="63">5</text>
  <text class="fig-note" x="67" y="85" text-anchor="end">bus</text>
  <rect class="vehicles-bar" x="73" y="74" width="12" height="14" data-value="2" data-dim="w"/>
  <text class="fig-note" x="91" y="85">2</text>
</svg>
```

