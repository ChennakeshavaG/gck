---
title: "[Draft] Same mean, median and mode, different data"
date: 2026-10-24
description: "Two small data sets whose mean, median and mode are all 5, how far their values reach from that centre, why equal measures do not make a set symmetric, and the measures of spread that tell such sets apart."
---

The mean, the median and the mode each give one number for where the values of a column sit. Much of machine learning also needs to know how far the values reach from that centre: z-score standardization measures each value's distance from the mean in standard deviations, the typical distance of the values from their mean ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)), and the 3 sigma rule flags a value by how many standard deviations it lies from the mean ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/)). Two groups of nine values show why the centre alone cannot say this.

## Two groups of nine values

The values of each group are listed in the order they were recorded; the position in the list carries no meaning.

- Group 1: 2, 8, 5, 3, 7, 8, 5, 2, 5
- Group 2: 1, 15, 5, 5, 6, 3, 5, 2, 3

Before reading the figure, work out the mean, the median and the mode of each group. As a reminder from the earlier posts: the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) is the total divided by the count, the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) is the value that turns up most often, and the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) is the value in position $\frac{n+1}{2}$ once the data are sorted.

```figure
measures
The three measures of both groups, step by step. Each step gives the same answer for both: the mode, the median and the mean are all 5.
```

By these three numbers the two groups are the same.

## What differs: how far the values reach

```figure
groups
The two groups as dot plots on the same scale, one above the other, with their shared centre at 5. Group 1 stays within 3 of it on both sides. Group 2 has one value, 15, that lies 10 above it.
```

The two dot plots look different, although their three measures are the same. Group 1 is compact: every value lies between 2 and 8, at most 3 from the centre on either side. Group 2 is more spread out, or dispersed. Eight of its values lie between 1 and 6, close to 5, and one value, 15, lies 10 above the centre, far from the rest. That makes the 15 an outlier: a value far from the rest, which may be an error or a true case, and only checking tells which ([Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)).

The mean, the median and the mode say where the middle of the data is. They say nothing about how far the values lie from it, so two groups with all three measures equal can still be very different data. Two services can have the same median latency when one answers every request in 40 to 60 ms and the other takes anywhere from 1 ms to 2 seconds.

## Equal measures do not make a set symmetric

Equal mean, median and mode suggest a symmetric set, since the three measures meet at the centre of a symmetric set ([Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/)). A set is symmetric when one side is a mirror image of the other: for every value a given distance below the centre there is one the same distance above it. The table lists how far each value lies from 5, leaving out the three values that sit on it.

| Group | Below 5, by | Above 5, by |
| --- | --- | --- |
| group 1 | 3, 3, 2 | 2, 3, 3 |
| group 2 | 4, 3, 2, 2 | 1, 10 |

Group 1 is an exact mirror image about 5. Group 2 is not: the 15 lies 10 above the centre, and no value lies 10 below it. Its one far value is on the right, so group 2 leans to the right. The sample skewness, the single number for skew met in [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), agrees. Its sign is the sign of the sum of the cubed deviations (each value minus the mean, cubed). For group 2 the deviations are $-4, -3, -2, -2$ below 5 and $1, 10$ above it. Their cubes, below then above, and the sum are:

$$
\begin{aligned}
-64 - 27 - 8 - 8 &= -107 \\
1 + 1000 &= 1001 \\
-107 + 1001 &= 894
\end{aligned}
$$

The three values equal to 5 add nothing. The sum is positive, and a positive sum means a right skew (positive). For group 1 the cubes cancel in pairs and add up to 0.

The rule that a symmetric set with one peak has mean = median = mode works in one direction only. Equal measures do not prove that a set is symmetric: group 2 has all three equal to 5 and is still skewed to the right. To see the shape, draw the data or compare its two sides.

## Measures of spread

```figure
ranges
The range of each group on the same axis: 6 for group 1 and 14 for group 2.
```

The question left open is how far the values lie from the centre. A number that answers it is a **measure of variability**, also called a measure of **dispersion** or of **spread**. The simplest is the **range**, the largest value minus the smallest. For the two groups:

$$
\begin{aligned}
\text{group 1:}\quad 8 - 2 &= 6 \\
\text{group 2:}\quad 15 - 1 &= 14
\end{aligned}
$$

Group 2's range is more than twice group 1's, which is the difference the dot plots show. The mean, the median and the mode are 5 for both groups, so none of the three can tell them apart. The range uses only the two extreme values, so the single 15 sets most of group 2's range.

Four measures of spread follow in week 2, which starts from these same two groups:

- the **range**, as above;
- the **variance**, the average squared distance of the values from their mean ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/));
- the **standard deviation**, the square root of the variance, the typical distance of the values from their mean ([Finding outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/));
- the **quartile deviation**, built from the quartiles, the cut points that split the sorted values into four equal groups ([The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/)).

## What to remember

- The mean, the median and the mode give the centre of a data set. They say nothing about how far the values reach from it.
- Two groups with mean, median and mode all equal to 5 can be very different: group 1 stays within 3 of 5, group 2 has a value 10 above it.
- A symmetric set with one peak has mean = median = mode, but equal measures do not prove symmetry. Group 2 is skewed to the right.
- A measure of variability (dispersion, spread) says how far the values lie from the centre. The range, the largest value minus the smallest, is 6 for group 1 and 14 for group 2.
- Week 2 takes up four measures of spread: the range, the variance, the standard deviation and the quartile deviation.

## Test yourself

1. Find the mean, the median, the mode and the range of 3, 4, 4, 5, 5, 5, 6, 6, 7. Is the set symmetric?
2. Find the error: "The mean, the median and the mode are all 5, so the data are symmetric."
3. Change two values of group 1 so that its mean, median and mode stay 5 and its range becomes 10. Is the new set symmetric?
4. In group 2 the 15 is replaced by 24. Which of the mean, the median, the mode and the range change, and to what?
5. Two services both have a median response time of 50 ms. Which kind of measure would show that one of them sometimes takes seconds, and why can the median not show it?
6. Sketch the two groups as dot plots on one axis from memory. Mark the centre and the range of each.

> **Answers.**
>
> 1. The total is 45, so the mean is $45/9 = 5$. The 5th of the nine sorted values is 5, so the median is 5, and 5 appears three times, so the mode is 5. The range is $7 - 3 = 4$. The distances below 5 are 2, 1, 1 and above it 1, 1, 2, so the set is a mirror image about 5 and symmetric.
> 2. Equal measures do not prove symmetry. Group 2 has all three equal to 5, yet its 15 lies 10 above the centre with no value 10 below it, so it is skewed to the right.
> 3. One answer: change a 2 to 0 and an 8 to 10, which gives 0, 2, 3, 5, 5, 5, 7, 8, 10. The total stays 45, so the mean is 5; the 5th sorted value is 5; 5 still appears three times; the range is $10 - 0 = 10$. Changing only one value would change the total and so the mean. The new set is still symmetric: the distances on each side are 5, 3, 2.
> 4. The total becomes 54, so the mean rises to $54/9 = 6$. The sorted values are 1, 2, 3, 3, 5, 5, 5, 6, 24, so the median stays 5 and the mode stays 5. The range grows to $24 - 1 = 23$. The mean and the range use the size of the extreme value; the median and the mode do not.
> 5. A measure of spread, such as the range or the standard deviation. A median says where the middle request lies, and nothing about how far the slowest requests are from it.
> 6. Group 1: dots from 2 to 8, three of them at 5, and a range from 2 to 8. Group 2: eight dots from 1 to 6, three of them at 5, one dot far out at 15, and a range from 1 to 15. One centre line at 5 serves both.

## Figures

```html figure=measures
<svg viewBox="0 0 300 278" role="img" aria-label="The three measures of both groups, step by step. Sorted, group 1 is 2, 2, 3, 5, 5, 5, 7, 8, 8 and group 2 is 1, 2, 3, 3, 5, 5, 5, 6, 15. In each group 5 appears three times, so the mode is 5. The 5th of the nine sorted values is 5 in both, so the median is 5. Both totals are 45, and 45 divided by 9 is 5, so the mean is 5.">
  <style>.measures-cell { fill: var(--surface); stroke: var(--line); } .measures-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  sort each group</text>
  <text class="fig-note" x="8" y="38">group 1</text>
  <rect class="measures-cell" x="72" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="83" y="38" text-anchor="middle">2</text>
  <rect class="measures-cell" x="96" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="107" y="38" text-anchor="middle">2</text>
  <rect class="measures-cell" x="120" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="131" y="38" text-anchor="middle">3</text>
  <rect class="measures-cell" x="144" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="155" y="38" text-anchor="middle">5</text>
  <rect class="measures-cell" x="168" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="179" y="38" text-anchor="middle">5</text>
  <rect class="measures-cell" x="192" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="203" y="38" text-anchor="middle">5</text>
  <rect class="measures-cell" x="216" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="227" y="38" text-anchor="middle">7</text>
  <rect class="measures-cell" x="240" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="251" y="38" text-anchor="middle">8</text>
  <rect class="measures-cell" x="264" y="24" width="22" height="20" rx="3"/>
  <text class="fig-note" x="275" y="38" text-anchor="middle">8</text>
  <text class="fig-note" x="8" y="62">group 2</text>
  <rect class="measures-cell" x="72" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="83" y="62" text-anchor="middle">1</text>
  <rect class="measures-cell" x="96" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="107" y="62" text-anchor="middle">2</text>
  <rect class="measures-cell" x="120" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="131" y="62" text-anchor="middle">3</text>
  <rect class="measures-cell" x="144" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="155" y="62" text-anchor="middle">3</text>
  <rect class="measures-cell" x="168" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="179" y="62" text-anchor="middle">5</text>
  <rect class="measures-cell" x="192" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="203" y="62" text-anchor="middle">5</text>
  <rect class="measures-cell" x="216" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="227" y="62" text-anchor="middle">5</text>
  <rect class="measures-cell" x="240" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="251" y="62" text-anchor="middle">6</text>
  <rect class="measures-cell" x="264" y="48" width="22" height="20" rx="3"/>
  <text class="fig-note" x="275" y="62" text-anchor="middle">15</text>
  <text class="fig-text" x="8" y="88">2  mode: 5 appears 3 times</text>
  <text class="fig-note" x="8" y="110">group 1</text>
  <rect class="measures-cell" x="72" y="96" width="22" height="20" rx="3"/>
  <text class="fig-note" x="83" y="110" text-anchor="middle">2</text>
  <rect class="measures-cell" x="96" y="96" width="22" height="20" rx="3"/>
  <text class="fig-note" x="107" y="110" text-anchor="middle">2</text>
  <rect class="measures-cell" x="120" y="96" width="22" height="20" rx="3"/>
  <text class="fig-note" x="131" y="110" text-anchor="middle">3</text>
  <rect class="measures-pick" x="144" y="96" width="22" height="20" rx="3"/>
  <text class="fig-text" x="155" y="110" text-anchor="middle">5</text>
  <rect class="measures-pick" x="168" y="96" width="22" height="20" rx="3"/>
  <text class="fig-text" x="179" y="110" text-anchor="middle">5</text>
  <rect class="measures-pick" x="192" y="96" width="22" height="20" rx="3"/>
  <text class="fig-text" x="203" y="110" text-anchor="middle">5</text>
  <rect class="measures-cell" x="216" y="96" width="22" height="20" rx="3"/>
  <text class="fig-note" x="227" y="110" text-anchor="middle">7</text>
  <rect class="measures-cell" x="240" y="96" width="22" height="20" rx="3"/>
  <text class="fig-note" x="251" y="110" text-anchor="middle">8</text>
  <rect class="measures-cell" x="264" y="96" width="22" height="20" rx="3"/>
  <text class="fig-note" x="275" y="110" text-anchor="middle">8</text>
  <text class="fig-note" x="8" y="134">group 2</text>
  <rect class="measures-cell" x="72" y="120" width="22" height="20" rx="3"/>
  <text class="fig-note" x="83" y="134" text-anchor="middle">1</text>
  <rect class="measures-cell" x="96" y="120" width="22" height="20" rx="3"/>
  <text class="fig-note" x="107" y="134" text-anchor="middle">2</text>
  <rect class="measures-cell" x="120" y="120" width="22" height="20" rx="3"/>
  <text class="fig-note" x="131" y="134" text-anchor="middle">3</text>
  <rect class="measures-cell" x="144" y="120" width="22" height="20" rx="3"/>
  <text class="fig-note" x="155" y="134" text-anchor="middle">3</text>
  <rect class="measures-pick" x="168" y="120" width="22" height="20" rx="3"/>
  <text class="fig-text" x="179" y="134" text-anchor="middle">5</text>
  <rect class="measures-pick" x="192" y="120" width="22" height="20" rx="3"/>
  <text class="fig-text" x="203" y="134" text-anchor="middle">5</text>
  <rect class="measures-pick" x="216" y="120" width="22" height="20" rx="3"/>
  <text class="fig-text" x="227" y="134" text-anchor="middle">5</text>
  <rect class="measures-cell" x="240" y="120" width="22" height="20" rx="3"/>
  <text class="fig-note" x="251" y="134" text-anchor="middle">6</text>
  <rect class="measures-cell" x="264" y="120" width="22" height="20" rx="3"/>
  <text class="fig-note" x="275" y="134" text-anchor="middle">15</text>
  <text class="fig-text" x="8" y="160">3  median: the 5th of 9 is 5</text>
  <text class="fig-note" x="8" y="182">group 1</text>
  <rect class="measures-cell" x="72" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="83" y="182" text-anchor="middle">2</text>
  <rect class="measures-cell" x="96" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="107" y="182" text-anchor="middle">2</text>
  <rect class="measures-cell" x="120" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="131" y="182" text-anchor="middle">3</text>
  <rect class="measures-cell" x="144" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="155" y="182" text-anchor="middle">5</text>
  <rect class="measures-pick" x="168" y="168" width="22" height="20" rx="3"/>
  <text class="fig-text" x="179" y="182" text-anchor="middle">5</text>
  <rect class="measures-cell" x="192" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="203" y="182" text-anchor="middle">5</text>
  <rect class="measures-cell" x="216" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="227" y="182" text-anchor="middle">7</text>
  <rect class="measures-cell" x="240" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="251" y="182" text-anchor="middle">8</text>
  <rect class="measures-cell" x="264" y="168" width="22" height="20" rx="3"/>
  <text class="fig-note" x="275" y="182" text-anchor="middle">8</text>
  <text class="fig-note" x="8" y="206">group 2</text>
  <rect class="measures-cell" x="72" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="83" y="206" text-anchor="middle">1</text>
  <rect class="measures-cell" x="96" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="107" y="206" text-anchor="middle">2</text>
  <rect class="measures-cell" x="120" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="131" y="206" text-anchor="middle">3</text>
  <rect class="measures-cell" x="144" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="155" y="206" text-anchor="middle">3</text>
  <rect class="measures-pick" x="168" y="192" width="22" height="20" rx="3"/>
  <text class="fig-text" x="179" y="206" text-anchor="middle">5</text>
  <rect class="measures-cell" x="192" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="203" y="206" text-anchor="middle">5</text>
  <rect class="measures-cell" x="216" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="227" y="206" text-anchor="middle">5</text>
  <rect class="measures-cell" x="240" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="251" y="206" text-anchor="middle">6</text>
  <rect class="measures-cell" x="264" y="192" width="22" height="20" rx="3"/>
  <text class="fig-note" x="275" y="206" text-anchor="middle">15</text>
  <text class="fig-text" x="8" y="232">4  mean: 45 / 9 = 5 in both</text>
  <text class="fig-note" x="8" y="252">group 1</text>
  <text class="fig-note" x="72" y="252">2+2+3+5+5+5+7+8+8 = 45</text>
  <text class="fig-note" x="8" y="272">group 2</text>
  <text class="fig-note" x="72" y="272">1+2+3+3+5+5+5+6+15 = 45</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 222" role="img" aria-label="Two dot plots of nine values, one above the other, each on an axis from 0 to 16, with a solid line at 5 in both, where the mean, the median and the mode of both groups lie. Group 1: 2, 2, 3, 5, 5, 5, 7, 8, 8; its furthest values, 2 and 8, are each 3 from the centre. Group 2: 1, 2, 3, 3, 5, 5, 5, 6, 15; the 1 is 4 below the centre and the 15 is 10 above it, far from the other eight values.">
  <style>.groups-dot { fill: var(--muted); } .groups-hi { fill: var(--accent); } .groups-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .groups-gap { stroke: var(--fg); fill: none; } .groups-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .groups-acct { fill: var(--accent); }</style>
  <text class="fig-text" x="104" y="16" text-anchor="middle">mean = median = mode 5</text>
  <text class="fig-text" x="8" y="40">group 1</text>
  <path class="groups-gap" d="M56 58 H104 M56 55 V61 M104 55 V61"/>
  <text class="fig-text" x="80" y="52" text-anchor="middle">3</text>
  <path class="groups-gap" d="M104 58 H152 M104 55 V61 M152 55 V61"/>
  <text class="fig-text" x="128" y="52" text-anchor="middle">3</text>
  <path class="fig-line" d="M16 96 H284"/>
  <path class="fig-line" d="M24 96 V99"/>
  <text class="fig-note" x="24" y="110" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 96 V99"/>
  <path class="fig-line" d="M56 96 V99"/>
  <path class="fig-line" d="M72 96 V99"/>
  <path class="fig-line" d="M88 96 V99"/>
  <path class="fig-line" d="M104 96 V99"/>
  <text class="fig-note" x="104" y="110" text-anchor="middle">5</text>
  <path class="fig-line" d="M120 96 V99"/>
  <path class="fig-line" d="M136 96 V99"/>
  <path class="fig-line" d="M152 96 V99"/>
  <path class="fig-line" d="M168 96 V99"/>
  <path class="fig-line" d="M184 96 V99"/>
  <text class="fig-note" x="184" y="110" text-anchor="middle">10</text>
  <path class="fig-line" d="M200 96 V99"/>
  <path class="fig-line" d="M216 96 V99"/>
  <path class="fig-line" d="M232 96 V99"/>
  <path class="fig-line" d="M248 96 V99"/>
  <path class="fig-line" d="M264 96 V99"/>
  <text class="fig-note" x="264" y="110" text-anchor="middle">15</text>
  <path class="fig-line" d="M280 96 V99"/>
  <path class="groups-mean" d="M104 96 V22"/>
  <text class="fig-text" x="8" y="144">group 2</text>
  <path class="groups-gap" d="M40 162 H104 M40 159 V165 M104 159 V165"/>
  <text class="fig-text" x="72" y="156" text-anchor="middle">4</text>
  <path class="groups-acc" d="M104 162 H264 M104 159 V165 M264 159 V165"/>
  <text class="fig-text groups-acct" x="184" y="156" text-anchor="middle">10</text>
  <path class="fig-line" d="M16 200 H284"/>
  <path class="fig-line" d="M24 200 V203"/>
  <text class="fig-note" x="24" y="214" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 200 V203"/>
  <path class="fig-line" d="M56 200 V203"/>
  <path class="fig-line" d="M72 200 V203"/>
  <path class="fig-line" d="M88 200 V203"/>
  <path class="fig-line" d="M104 200 V203"/>
  <text class="fig-note" x="104" y="214" text-anchor="middle">5</text>
  <path class="fig-line" d="M120 200 V203"/>
  <path class="fig-line" d="M136 200 V203"/>
  <path class="fig-line" d="M152 200 V203"/>
  <path class="fig-line" d="M168 200 V203"/>
  <path class="fig-line" d="M184 200 V203"/>
  <text class="fig-note" x="184" y="214" text-anchor="middle">10</text>
  <path class="fig-line" d="M200 200 V203"/>
  <path class="fig-line" d="M216 200 V203"/>
  <path class="fig-line" d="M232 200 V203"/>
  <path class="fig-line" d="M248 200 V203"/>
  <path class="fig-line" d="M264 200 V203"/>
  <text class="fig-note" x="264" y="214" text-anchor="middle">15</text>
  <path class="fig-line" d="M280 200 V203"/>
  <path class="groups-mean" d="M104 200 V118"/>
  <g data-count="9"><circle class="groups-dot" cx="56" cy="92" r="3" data-item/><circle class="groups-dot" cx="56" cy="85.5" r="3" data-item/><circle class="groups-dot" cx="72" cy="92" r="3" data-item/><circle class="groups-dot" cx="104" cy="92" r="3" data-item/><circle class="groups-dot" cx="104" cy="85.5" r="3" data-item/><circle class="groups-dot" cx="104" cy="79" r="3" data-item/><circle class="groups-dot" cx="136" cy="92" r="3" data-item/><circle class="groups-dot" cx="152" cy="92" r="3" data-item/><circle class="groups-dot" cx="152" cy="85.5" r="3" data-item/></g>
  <g data-count="9"><circle class="groups-dot" cx="40" cy="196" r="3" data-item/><circle class="groups-dot" cx="56" cy="196" r="3" data-item/><circle class="groups-dot" cx="72" cy="196" r="3" data-item/><circle class="groups-dot" cx="72" cy="189.5" r="3" data-item/><circle class="groups-dot" cx="104" cy="196" r="3" data-item/><circle class="groups-dot" cx="104" cy="189.5" r="3" data-item/><circle class="groups-dot" cx="104" cy="183" r="3" data-item/><circle class="groups-dot" cx="120" cy="196" r="3" data-item/><circle class="groups-hi" cx="264" cy="196" r="3" data-item/></g>
</svg>
```

```html figure=ranges
<svg viewBox="0 0 300 116" role="img" aria-label="The range of each group drawn on the same axis from 0 to 16. Group 1 runs from 2 to 8, a range of 6. Group 2 runs from 1 to 15, a range of 14.">
  <style>.ranges-dot { fill: var(--muted); } .ranges-hi { fill: var(--accent); } .ranges-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .ranges-gap { stroke: var(--fg); fill: none; } .ranges-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .ranges-acct { fill: var(--accent); }</style>
  <text class="fig-text" x="56" y="22">group 1: 8 − 2 = 6</text>
  <path class="ranges-gap" d="M56 34 H152 M56 30 V38 M152 30 V38"/>
  <text class="fig-text" x="40" y="60">group 2: 15 − 1 = 14</text>
  <path class="ranges-acc" d="M40 72 H264 M40 68 V76 M264 68 V76"/>
  <path class="fig-line" d="M16 94 H284"/>
  <path class="fig-line" d="M24 94 V97"/>
  <text class="fig-note" x="24" y="108" text-anchor="middle">0</text>
  <path class="fig-line" d="M40 94 V97"/>
  <path class="fig-line" d="M56 94 V97"/>
  <path class="fig-line" d="M72 94 V97"/>
  <path class="fig-line" d="M88 94 V97"/>
  <path class="fig-line" d="M104 94 V97"/>
  <text class="fig-note" x="104" y="108" text-anchor="middle">5</text>
  <path class="fig-line" d="M120 94 V97"/>
  <path class="fig-line" d="M136 94 V97"/>
  <path class="fig-line" d="M152 94 V97"/>
  <path class="fig-line" d="M168 94 V97"/>
  <path class="fig-line" d="M184 94 V97"/>
  <text class="fig-note" x="184" y="108" text-anchor="middle">10</text>
  <path class="fig-line" d="M200 94 V97"/>
  <path class="fig-line" d="M216 94 V97"/>
  <path class="fig-line" d="M232 94 V97"/>
  <path class="fig-line" d="M248 94 V97"/>
  <path class="fig-line" d="M264 94 V97"/>
  <text class="fig-note" x="264" y="108" text-anchor="middle">15</text>
  <path class="fig-line" d="M280 94 V97"/>
</svg>
```
