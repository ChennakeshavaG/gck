---
title: "Same mean, median and mode, different data"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two groups of nine values share the same mean, median and mode, yet look nothing alike. Why the centre is not the whole story."
---

## Why the centre is not enough

The [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) (total divided by count), the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (middle value of the sorted data) and the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) (value that turns up most often) each give one number for where a column's values sit. That is useful, but it is often not enough.

Think about two services, both with a median response time of 50 ms. One answers every request in 40 to 60 ms. The other takes anywhere from 1 ms to 2 seconds. The median alone cannot tell them apart, because the median says where the middle request lies and nothing about how far the slowest requests are from it.

What is missing is a sense of how far the values reach from that centre. Machine learning needs this regularly. [Z-score standardization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) expresses each value's distance from the mean, counted in standard deviations (a standard deviation is the typical distance of the values from their mean). The [three-sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/) flags a value that lies more than three standard deviations from the mean. Both depend on knowing how spread out the data are, not only where the centre is.

Two small groups of nine values will make the gap concrete.

## Two groups, three measures

Here are the two groups, written in the order they were recorded (the position carries no meaning):

- Group 1: 2, 8, 5, 3, 7, 8, 5, 2, 5
- Group 2: 1, 15, 5, 5, 6, 3, 5, 2, 3

Before reading on, try to find the mean, the median and the mode of each group.

A few one-line reminders. The [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) is the total divided by the count. The [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) is the value that appears most often. The [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) is the middle value once the data are sorted; for an odd count $n$, the median sits at position $(n+1)/2$. Here that is $(9+1)/2 = 5$, the 5th value.

The figure below works through every step for both groups at once: sort, find the mode, find the median, then compute the mean.

```figure
measures
Both groups, step by step: sort, find the mode, find the median, compute the mean.
```

The result is the same in every case. The mode is 5, appearing three times in each group, with no other value appearing more than twice. The median is 5, the 5th of the nine sorted values. The mean is 5, because both totals are 45, and $45/9 = 5$.

By these three numbers, the two groups are identical.

## What the numbers hide

The three measures agree, so what is different about the two groups? Try to answer before looking at the dot plots below.

```figure
groups
Dot plots of both groups on the same scale, with the centre at 5 and the distance to each furthest value marked.
```

Group 1 is compact. Every value falls between 2 and 8, at most 3 from the centre on either side.

Group 2 is more spread out (also called dispersed). Eight of its values fall between 1 and 6, but one value, 15, sits 10 above the centre. That 15 is an [**outlier**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/), a value far from the rest. Whether it is an error or a true observation, only checking the source can tell.

The mean, the median and the mode describe where the middle is. They say nothing about how far the values lie from it. All three can be equal and the data can still look very different.

## Equal measures do not prove symmetry

It is tempting to conclude that because all three measures are equal, both groups must be symmetric. The temptation comes from a real rule: in a [symmetric distribution with a single mode, the mean, the median and the mode meet at the centre](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/). But the rule runs in one direction only.

A set is **symmetric** when one side is a mirror image of the other: for every value a given distance below the centre, there is one the same distance above it. Are both groups symmetric? Look at the distances from 5, leaving out the three values equal to 5 in each group:

| Group | Below 5, by | Above 5, by |
|---|---|---|
| 1 | 3, 3, 2 | 2, 3, 3 |
| 2 | 4, 3, 2, 2 | 1, 10 |

Group 1 is an exact mirror image about 5. The distances below (3, 3, 2) match the distances above (2, 3, 3).

Group 2 is not symmetric. The 15 is 10 above the centre, and nothing is 10 below it. Its one far value is on the right, so it leans right.

How does the mean still come out at 5 in group 2? The distances below the centre add to $4+3+2+2 = 11$. The distances above add to $1+10 = 11$. They balance: four values close by on one side against one near and one far on the other. That is a balance of totals, not a mirror image.

### Checking with sample skewness

[Sample skewness](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) gives a single number for how skewed a set is. Its sign is the sign of the sum of the cubed deviations, where each deviation is the value minus the mean. Cubing keeps the sign (negative stays negative, positive stays positive) and makes a value far from the centre count much more than one close to it.

For group 2, the deviations below the mean are $-4, -3, -2, -2$ and the deviations above it are $1, 10$. The three values equal to 5 have deviation 0 and add nothing. Cubing:

$$
\begin{aligned}
-64 - 27 - 8 - 8 &= -107 \\
1 + 1000 &= 1001 \\
-107 + 1001 &= 894
\end{aligned}
$$

The sum is positive, which means right skew (also called positive skew). The single 10-above deviation, when cubed to 1000, overwhelms all four negative cubes combined.

For group 1, the cubes cancel in pairs, and the sum is 0, as it is in every symmetric set.

The rule is one-directional. A symmetric set with a single mode has mean equal to median equal to mode. The reverse does not hold: group 2 has all three at 5 and is skewed right.

There is a simpler formula for skew: $(\text{mean} - \text{mode})$ divided by the standard deviation. For group 2 this gives 0, because the mean and the mode are both 5. It misses the skew entirely, because it looks only at the measures of the centre. To see the shape of the data: draw it, or compare its two sides.

## Measures of spread

How far do the values lie from the centre? A **measure of variability** (also called a measure of **dispersion** or of **spread**) is a single number that says how spread out the values are.

The simplest measure of spread is the **range**: the largest value minus the smallest.

```figure
ranges
The range of each group drawn on the same axis.
```

$$
\begin{aligned}
\text{group 1:}\quad 8 - 2 &= 6 \\
\text{group 2:}\quad 15 - 1 &= 14
\end{aligned}
$$

14 is more than twice 6. The difference the dot plots show is now a number. The mean, the median and the mode could not give it.

The range has a weakness: only the two extreme values count. The single 15 sets most of group 2's range. Without it, the values run from 1 to 6, and the range would be 5.

Four measures of spread are in common use (others exist). Each is built in full in week 2, which starts from these same two groups:

- [**Range**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): largest value minus smallest, as above.
- [**Variance**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): the [average of the squared distances](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) of the values from their mean. For a sample, the division is by one less than the count; the reason comes in week 2.
- [**Standard deviation**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/): the square root of the variance. It gives the typical distance of the values from their mean, in the same units as the data.
- [**Quartile deviation**](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/): half the distance between the first and third quartile. The [quartiles](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) are the three cut points that split the sorted values into four parts with equal counts.

## What to remember

- The mean, the median and the mode describe the centre. They say nothing about how far the values reach from it.
- Group 1 stays within 3 of 5. Group 2 has a value 10 above it. All three measures are 5 in both.
- A symmetric set with a single mode has mean equal to median equal to mode. Equal measures do not prove symmetry. Group 2 is skewed right.
- A measure of variability (dispersion, spread) says how spread out the values are. The range, largest minus smallest, is 6 for group 1 and 14 for group 2.
- Next, week 2: range, variance, standard deviation and quartile deviation, built in full.

## Test yourself

1. For the values 3, 4, 4, 5, 5, 5, 6, 6, 7: find the mean, median, mode and range. Is the set symmetric?

2. Find the error: "The mean, the median and the mode are all 5, so the data are symmetric."

3. Change two values of group 1 so that the mean, median and mode stay at 5 and the range becomes 10. Is the new set symmetric?

4. Take group 2 but replace the 15 with 24. Which of the mean, median, mode and range change, and to what?

5. Two services both have a median response time of 50 ms. What kind of measure shows that one of them sometimes takes seconds, and why can the median not?

6. From memory, sketch both groups as dot plots on one axis. Mark the centre and each range.

> **Answers.**
>
> 1. Total 45, mean $45/9 = 5$. The 5th value is 5, so the median is 5. The value 5 appears three times, so the mode is 5. Range: $7 - 3 = 4$. Distances below: 2, 1, 1. Distances above: 1, 1, 2. Mirror image, so symmetric.
>
> 2. Equal measures do not prove symmetry. Group 2 has all three at 5, yet the 15 is 10 above the centre with nothing 10 below it. It is skewed right.
>
> 3. One answer: change a 2 to 0 and an 8 to 10, giving 0, 2, 3, 5, 5, 5, 7, 8, 10. The total is still 45, so the mean is 5. The 5th value is still 5. The value 5 still appears three times. The range is $10 - 0 = 10$. Changing only one value would change the total and therefore the mean. This set is still symmetric: distances 5, 3, 2 on each side.
>
> 4. Total becomes 54, so the mean is $54/9 = 6$. Sorted: 1, 2, 3, 3, 5, 5, 5, 6, 24. The 5th value is 5, so the median is unchanged. The value 5 still appears three times, so the mode is unchanged. The range is $24 - 1 = 23$. The mean and the range use the size of the extreme value; the median and the mode do not.
>
> 5. A measure of spread, such as the range or the standard deviation. The median says where the middle request lies and nothing about how far the slowest requests are from it.
>
> 6. Group 1: dots at 2, 2, 3, 5, 5, 5, 7, 8, 8 on an axis from about 0 to 16. Range from 2 to 8. Group 2: dots at 1, 2, 3, 3, 5, 5, 5, 6 and one far out at 15. Range from 1 to 15. One centre line at 5 for both.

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
