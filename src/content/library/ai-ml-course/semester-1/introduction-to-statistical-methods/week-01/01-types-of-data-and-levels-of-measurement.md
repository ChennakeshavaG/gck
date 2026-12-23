---
title: "Types of data and the four levels of measurement"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Categorical or numerical, nominal through ratio: how to tell what kind of data a column holds, and why it matters before you summarise or model it."
---

Before you compute a single summary of a column, you need to know what kind of data it holds. Take a column of phone numbers. Every value is made of digits. You could compute their mean, and your language would not complain. But the result is a number that describes nothing: it is not anyone's phone number, it is not a count of anything, and it tells you nothing about the data.

The type of a column decides what you can do with it. The three summaries that come next in this series each need a column of the right kind: the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) (the total divided by the count), the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) (the value that turns up most often), and the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (the middle value of the sorted data). In machine learning the same question decides how a column is prepared before it reaches a model, as covered in the post on [types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/).

This post works through two ways of classifying a column: categorical versus numerical, and the four levels of measurement.

## Variables

A **variable** is a property whose value can change from one entity to another: from person to person, place to place, or time to time. Weight, eye colour and temperature are all variables. In a data table, each variable is one column.

A **derived variable** is worked out from other, more basic variables. The age of a car, for example, is derived from the year it was made and the present year. A derived variable can have a different type from its sources. The year a car was made is a whole number on a scale that counts from an agreed start (discrete and interval, in the terms defined below), while the age of the car, the amount of time since it was made, is measured and has a true zero (continuous and ratio). Subtracting the two years gives that age only in whole years, which is a rounded record of it. Those terms will make sense by the end of this post, and this example is worth coming back to.

## What counts as data here

A question that may come up: is a long text "data"? A meeting transcript, a printed handout? In the everyday sense it is, but it fits none of the types in this post, because they are types of column.

Data in this post means a table. Each row is one case, such as a student or a day. Each column is one [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) (a property measured or observed about that case). The number of features is the dimension of the data.

A handout is better called information: data already processed into text for people to read. Text becomes data of the table kind once something about it is measured. Count the number of words in each document, or how often each word appears, and you have a table of counts. Every count in that table is discrete.

## Categorical and numerical

Here is the first question to ask of a column: does arithmetic on its values, such as taking their average, give a result that means something?

Weight passes the test. Two parcels weigh 4.5 kg and 5.5 kg. Together that is 10 kg, and the average is 5 kg. Both numbers describe something real.

Marital status does not pass. Its values are names of groups: single, married, divorced. Adding "single" and "married" gives nothing.

**Categorical** data (also called qualitative) records a quality. Each value is one of a set of defined categories. Examples: marital status, political party, eye colour.

**Numerical** data (also called quantitative) is a number of something, an amount or a count. Examples: age, height, weight.

Numerical data splits further into discrete and continuous, explained further down.

```figure
tree
Data splits into categorical and numerical; numerical splits into discrete and continuous.
```

Is a column of phone numbers numerical? The values are written entirely in digits, but they are categorical. The digits name one telephone line. The sum or mean of two phone numbers does not name any line, and does not describe the data. The test is what the digits mean, not how they look. Zip codes are the same case, as the [types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) post discusses.

A database stores a phone number as text for exactly this reason. Storing it as text also keeps a leading zero and a plus sign that a numeric type would strip away.

## Summarising categorical data: the proportion

Categories cannot be averaged, but the rows in each category can be counted. The summary that follows from this count is a **proportion**: the count in one category divided by the total count of all rows. Because the top is a part of the bottom, a proportion is always between 0 and 1, and you need at least one row.

A factory inspects 70 chips and finds 7 defective: $7 / 70 = 0.1$, or 10 percent defective.

A clinical trial follows 12 patients, and 9 survive: $9 / 12 = 0.75$, or 75 percent.

A proportion is not the same as a ratio of two separate groups. The ratio of defective chips to good chips is $7 / 63$, about 0.111. That is not a proportion, because the 7 defective chips are not among the 63 good ones. In a proportion, the rows counted on top are always among the rows counted below.

The other summary that works for every categorical column is the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/). When the categories have an order, the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) can be used too.

## Discrete or continuous

Numerical data splits again by how its values arise.

**Discrete** data is counted. The number of children in a family: 0, 1, 2, 3. Defects found in an hour on a production line: 0, 1, 2, and so on. For a count, there is nothing between two neighbours. You cannot have 2.7 children.

The possible values can be listed one by one, but there need not be a largest value. Defects per hour could be 0, 1, 2 and on without end. What matters is that you can list the values in order with gaps between them, not that the list is short.

**Continuous** data is measured. Weight, voltage, temperature. Between any two values there is always another: a parcel can weigh 4.5 kg or 4.56 kg or 4.567 kg. Only the precision of the instrument limits the digits.

### Age: an easy one to put on the wrong side

Age is usually recorded in completed whole years. An adult says they are 34, not 34.6. The column looks discrete: a list of integers.

But age itself is the time since birth, and time flows continuously. A child of 2 years and 7 months is $2 + 7/12$, about 2.58 years old, and is recorded as 2. The whole numbers come from rounding down at recording, the same way a height stored to the nearest centimetre is still a measured height.

Age is continuous.

```figure
age
Discrete values sit at separate marks with gaps between them; continuous values fill the whole line.
```

## The four levels of measurement

The categorical/numerical split asks what a column holds. The **level of measurement** asks a different question: what can be said when two of its values are compared?

There are four levels. Each allows everything the level before allows, plus one more kind of comparison.

```figure
ladder
The four levels of measurement, from nominal, the lowest, in the first row to ratio, the highest, in the last. Each row adds one block: the new comparison.
```

### Nominal

The lowest level. Values are categories with no order. Gender, marital status, hair colour, religion, party voted for.

Two values can only be compared as **same or different**. "Single" is not "married", and that is all you can say. Neither one is higher or lower.

### Ordinal

Categories with an order, but the gaps between them are not measured. Nothing says that the step from gold to silver equals the step from silver to bronze.

Examples:

- Health: poor, reasonable, good, excellent.
- Product satisfaction: unsatisfied, neutral, satisfied.
- Faculty rank: assistant professor, associate professor, professor.
- Grades: A, B, C, D, F.
- Medals: gold, silver, bronze.
- Pain score 0, 1, 2, 3: ordinal even though written in digits. A score of 2 means more pain than 1, but nothing says twice as much, and nothing says the step from 0 to 1 equals the step from 2 to 3.

Together, nominal and ordinal are the two kinds of categorical data.

### Interval

Numbers on a scale with equal steps, so a difference is a meaningful amount. Temperature in degrees Celsius or Fahrenheit is interval data: the step from 10 °C to 20 °C is the same size as the step from 20 °C to 30 °C.

The defining feature: zero is not a true zero. This is explained in its own section below.

### Ratio

Equal steps and a true zero. Weight, height, length, age, salary.

Together, interval and ratio are the two levels that apply to numerical data.

The level of measurement decides which summaries make sense, for example whether a [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) can be taken. The [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) post has a table showing which summary suits which level.

## Interval or ratio: what zero means

What does 0 kg of sugar in a jar mean? And what does 0 °C mean for the water in a glass?

```figure
zero
Temperature: the zeros of Celsius and Fahrenheit fall at two different points, and the ratio 20 to 10 changes with the scale. Sugar: zero means none, and the ratio 20 to 10 is 2 in any unit.
```

Zero kilograms of sugar means no sugar. A salary of 0 means no pay at all. Nothing is there.

Water at 0 °C still has a temperature. Zero Celsius is the point where water freezes, chosen for convenience. Ice and winter air can be colder.

A **true zero** is a zero that means none of the thing measured. A ratio scale has one. An interval scale does not: its zero is only a point picked on the scale. Another scale for the same quantity can pick another point. Zero degrees Fahrenheit is about $-17.8$ °C. A zero that each scale puts in its own place cannot mean "no temperature."

### "Twice as much" works only on a ratio scale

On a ratio scale, "twice as much" has a clear meaning. Twenty kilograms is twice ten kilograms. Measured in grams, that is 20,000 g and 10,000 g, still twice. A salary of 60,000 rupees a month is twice 30,000, as also discussed in the [types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) post. The reason: with a true zero, changing the unit only multiplies every value by one constant, and that constant cancels in a ratio.

On an interval scale, the same reasoning fails. The conversion from Celsius to Fahrenheit is $F = 1.8\,C + 32$, where $C$ is the Celsius reading and $F$ is the Fahrenheit reading. Take 10 °C and 20 °C:

$$
\begin{aligned}
10\text{ °C} &= 50\text{ °F} \\
20\text{ °C} &= 68\text{ °F}
\end{aligned}
$$

Now compare their ratios on each scale:

$$
\begin{aligned}
20 \,/\, 10 &= 2
  && \text{in } {}^\circ\text{C} \\
68 \,/\, 50 &= 1.36
  && \text{in } {}^\circ\text{F}
\end{aligned}
$$

The ratio changes from 2 to 1.36 depending on which scale you use. The reason: the $+ 32$ in the conversion moves the zero, and unlike a pure multiplication, it does not cancel in a ratio. A ratio that changes with the scale is not a fact about the temperatures.

### Differences survive the change

The $+ 32$ does cancel in a subtraction. From 10 °C to 20 °C is a rise of 10 Celsius degrees, which is 18 Fahrenheit degrees. From 20 °C to 30 °C is again a rise of 10 Celsius degrees, again 18 Fahrenheit degrees. Equal steps stay equal. That is what makes interval data useful: differences are real amounts, even when ratios are not.

### Where the scale starts

Celsius can go below zero. A winter night can be $-10$ °C. Zero is partway along the scale.

Weight, age and salary start at their true zero and never go below it. No negative sugar in a jar. No one is $-3$ years old. No salary less than nothing. That is true of these particular quantities, not of every ratio quantity.

Age is ratio: zero is the moment of birth, meaning no time lived. A person of 40 has lived twice as long as a person of 20.

Temperature does have a true zero: absolute zero, the coldest possible limit. Measured from that point, in kelvin, temperature is ratio data. The [types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) post works this through. So the level of measurement belongs to the scale being used, not only to the quantity itself.

### A parallel from the Java time API

If you have worked with `java.time`, the interval/ratio distinction may already be familiar:

- `Instant` marks a point on the timeline, counted from an agreed start in 1970. "Twice an Instant" means nothing, and the class has no method to multiply one. It behaves like interval data.
- `Duration` is an amount of time, with a true zero. It has a `multipliedBy(2)` method that returns a real `Duration`. It behaves like ratio data.
- `Duration.between` takes two instants and returns a duration, in the same way that the difference of two temperatures is a rise in degrees: an interval-scale quantity becomes a ratio-scale difference.
- A `Duration` can be negative, just as a change in temperature can be a fall. The sign gives direction, but zero still means no time at all.

## Both splits together

How many children are in a family: discrete or continuous? Interval or ratio?

It is counted, so discrete. Zero children means none, and four is twice two, so ratio. Discrete and ratio.

```figure
whole
Categorical data is nominal or ordinal. Numerical data is sorted by two questions at once: discrete or continuous, and interval or ratio.
```

The two splits of numerical data answer separate questions. Discrete or continuous asks how the values arise: by counting or by measuring. Interval or ratio asks what zero means. Every combination of the two occurs:

- **Discrete and ratio.** Number of children. Zero means none, four is twice two.
- **Discrete and interval.** Calendar year. Whole numbers counted from an agreed start. The year 2000 is not "twice" the year 1000.
- **Continuous and interval.** Temperature in °C.
- **Continuous and ratio.** Height, weight.

A tree diagram that hangs interval and ratio below continuous alone would leave counts out. The grid above shows all four pairings.

Categorical data is always discrete (the [types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) post gives the reason), so the discrete/continuous split is drawn only under numerical data.

## Numbers that are labels

Consider a roll number, 1 through 100, one per student. The column looks discrete: clean integers in order. But the roll number only identifies the student. It is not something measured or counted about them. The digits are labels, so the column is nominal, like a phone number, however orderly the values look.

A roll number should not be given to a model as a [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). It says nothing about the student. The most a model could learn from it is how the numbers were handed out, such as alphabetical order.

In database terms, the roll number is the primary key of the table. It is needed to find the row, and its values are never averaged.

## Exercise: sort eight variables

For each variable below, decide the type before looking at the answers. Is it categorical (nominal or ordinal), or numerical (discrete or continuous, and interval or ratio)?

| Variable | Values |
|---|---|
| 1. Type of vehicle owned | two wheeler, four wheeler |
| 2. Product satisfaction | unsatisfied, neutral, fairly satisfied, satisfied |
| 3. Magazines you subscribe to | 0, 1, 2, 3, 4 |
| 4. Height | in inches |
| 5. Weight | in kilograms |
| 6. Temperature | in °C or °F |
| 7. Phone number | ten digits |
| 8. Roll number | 1 to 100 |

> **Answers.**
> 1. Categorical, nominal. A two wheeler does not rank its owner below the owner of a four wheeler. A study that did rank them, for example by price, would treat it as ordinal: the level depends on whether the order means something for the question asked.
> 2. Categorical, ordinal. The values are ordered (unsatisfied, neutral, fairly satisfied, satisfied), but the gap from neutral to fairly satisfied is not measured.
> 3. Numerical, discrete, ratio. Counted, with only five possible answers here. Zero magazines is none, four is twice two.
> 4. Numerical, continuous, ratio. Zero inches would mean nobody is there: a true zero.
> 5. Numerical, continuous, ratio. Zero kilograms means nothing is there.
> 6. Numerical, continuous, interval. Zero degrees Celsius and zero degrees Fahrenheit are points chosen on each scale, not a true zero.
> 7. Categorical, nominal. The digits name a line; arithmetic on them means nothing.
> 8. Categorical, nominal. It only identifies a row, as explained above.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $C$ | "C": a temperature reading in degrees Celsius |
| $F$ | "F": the same temperature in degrees Fahrenheit |

## What to remember

- Categorical names a group, numerical is a number of something. Digits alone do not make a column numerical: phone numbers and roll numbers are labels, so nominal.
- Categorical data can be summarised by a proportion: part divided by whole. Seven of 70 is 0.1.
- Discrete is counted, continuous is measured. Discrete values can be listed one by one, with no largest value needed.
- Age is continuous and ratio, though usually recorded in whole years.
- Nominal: same or different. Ordinal adds order. Interval adds equal steps, so differences are amounts. Ratio adds a true zero, so ratios mean something.
- True zero means none of the thing measured. Zero kg of sugar is none. Zero °C is a chosen point. Weight, age and salary never go below zero.
- "Twice as much" works only on a ratio scale: 20 °C and 10 °C are 68 °F and 50 °F, and the ratio changes from 2 to 1.36.
- Discrete or continuous, interval or ratio: separate questions. A count such as the number of children is discrete and ratio.

## Test yourself

1. Give the type of each: failed sign-ins to a server in one hour. Time a web request takes, in milliseconds. T-shirt size (S, M, L, XL). Year a car was made. And then: what about the age of that car?

2. A city records 5 °C on Monday and 25 °C on Tuesday. Convert both to Fahrenheit using $F = 1.8\,C + 32$, and find the ratio of Tuesday to Monday on each scale. Is Tuesday five times as hot? What can be said correctly?

3. Find the error: "Salary is interval data, because salaries can be drawn on a line running from minus infinity to plus infinity, like temperatures."

4. Find the error: "A survey records ages as 21, 34, 22 and 45. They are all whole numbers, so age is discrete."

5. From your own work, name one column that is discrete and ratio, and one that is continuous and interval.

6. Draw from memory: a temperature line with 10 °C and 20 °C, the Fahrenheit values underneath them, and the place where 0 °F falls. Beside it, a sugar line with 10 kg and 20 kg starting from zero.

> **Answers.**
> 1. Failed sign-ins: numerical, discrete, ratio. Zero means none, and six is twice three. Request time: numerical, continuous, ratio. Zero milliseconds is no time taken. T-shirt size: categorical, ordinal. Year made: numerical, discrete, interval, counted from an agreed start. The age of the car, the time since it was made, is continuous and ratio.
> 2. Monday: $1.8 \times 5 + 32 = 41$ °F. Tuesday: $1.8 \times 25 + 32 = 77$ °F. Ratios: $25 / 5 = 5$ in Celsius, $77 / 41 \approx 1.88$ in Fahrenheit. The ratio depends on the scale, so "five times as hot" means nothing. What can be said correctly: Tuesday was warmer by 20 Celsius degrees, or equivalently 36 Fahrenheit degrees.
> 3. A salary of zero means no pay at all, a true zero, so salary is ratio, not interval. 60,000 is twice 30,000, a meaningful statement. Salary starts at zero and does not go below it. Celsius can go below zero because its zero is only a point on the scale.
> 4. The ages are whole numbers because they were rounded down to completed years at recording. Age itself is time since birth, which is measured, so it is continuous. It is also ratio, since zero means no time lived.
> 5. For example: requests a server handles in a minute (discrete, ratio). Temperature of a CPU in °C (continuous, interval).
> 6. The temperature line runs from below 0 °C to above 20 °C. 10 °C sits over 50 °F, 20 °C sits over 68 °F. 0 °F falls to the left of 0 °C, at about $-17.8$ °C. The sugar line starts at 0 kg, and the 20 kg bar is twice the length of the 10 kg bar.

## Figures

```html figure=tree
<svg viewBox="0 0 300 268" role="img" aria-label="A tree of data types. Data splits into categorical, also called qualitative, and numerical, also called quantitative. Categorical values are defined categories, such as marital status and eye colour. Numerical splits into discrete, counted items such as number of children and defects per hour, and continuous, measured values such as weight and voltage.">
  <style>.tree-acc { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="85.5" width="39" height="27" rx="4"/>
  <rect class="fig-box" x="64.5" y="8.5" width="103" height="39" rx="4"/>
  <rect class="fig-box" x="64.5" y="150.5" width="103" height="39" rx="4"/>
  <rect class="fig-box" x="184.5" y="112.5" width="107" height="27" rx="4"/>
  <rect class="fig-box" x="184.5" y="200.5" width="107" height="27" rx="4"/>
  <text class="fig-text" x="28" y="103" text-anchor="middle">Data</text>
  <text class="fig-text" x="116" y="25" text-anchor="middle">Categorical</text>
  <text class="fig-note" x="116" y="40" text-anchor="middle">(qualitative)</text>
  <text class="fig-text" x="116" y="167" text-anchor="middle">Numerical</text>
  <text class="fig-note" x="116" y="182" text-anchor="middle">(quantitative)</text>
  <text class="fig-text" x="238" y="130" text-anchor="middle">Discrete</text>
  <text class="fig-text" x="238" y="218" text-anchor="middle">Continuous</text>
  <path class="fig-line" d="M48 99 H56 M56 28 V170 M56 28 H64 M56 170 H64"/>
  <path class="fig-line" d="M168 170 H176 M176 126 V214 M176 126 H184 M176 214 H184"/>
  <text class="fig-note tree-acc" x="64" y="66">defined categories</text>
  <text class="fig-note" x="64" y="82">marital status, eye colour</text>
  <text class="fig-note tree-acc" x="184" y="156">counted</text>
  <text class="fig-note" x="184" y="170">children</text>
  <text class="fig-note" x="184" y="184">defects per hour</text>
  <text class="fig-note tree-acc" x="184" y="244">measured</text>
  <text class="fig-note" x="184" y="258">weight, voltage</text>
</svg>
```

```html figure=age
<svg viewBox="0 0 300 208" role="img" aria-label="Two panels. Discrete, number of children: possible values are separate marks at 0, 1, 2, 3, 4, 5 and 6, with nothing between 2 and 3, and the line goes on past 6. Continuous, age in years: the whole line from 0 to 6 is possible; a child of 2 years and 7 months is 2.58 years old, and is recorded as 2.">
  <style>.age-mark { fill: var(--accent); } .age-dot { fill: var(--fg); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="80" rx="4"/>
  <text class="fig-text" x="16" y="26">Discrete: number of children</text>
  <path class="fig-line" d="M24 62 H268"/>
  <text class="fig-note" x="269" y="65">...</text>
  <rect class="age-mark" x="30.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="32" y="82" text-anchor="middle">0</text>
  <rect class="age-mark" x="68.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="70" y="82" text-anchor="middle">1</text>
  <rect class="age-mark" x="106.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="108" y="82" text-anchor="middle">2</text>
  <rect class="age-mark" x="144.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="146" y="82" text-anchor="middle">3</text>
  <rect class="age-mark" x="182.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="184" y="82" text-anchor="middle">4</text>
  <rect class="age-mark" x="220.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="222" y="82" text-anchor="middle">5</text>
  <rect class="age-mark" x="258.5" y="56" width="3" height="12"/>
  <text class="fig-note" x="260" y="82" text-anchor="middle">6</text>
  <text class="fig-note" x="127" y="44" text-anchor="middle">nothing between 2 and 3</text>
  <path class="fig-line" d="M127 48 V59"/>
  <rect class="fig-box" x="8.5" y="96.5" width="283" height="104" rx="4"/>
  <text class="fig-text" x="16" y="114">Continuous: age in years</text>
  <rect class="age-mark" x="32" y="150.5" width="228" height="3"/>
  <path class="fig-line" d="M32 157 V161"/>
  <text class="fig-note" x="32" y="174" text-anchor="middle">0</text>
  <path class="fig-line" d="M70 157 V161"/>
  <text class="fig-note" x="70" y="174" text-anchor="middle">1</text>
  <path class="fig-line" d="M108 157 V161"/>
  <text class="fig-note" x="108" y="174" text-anchor="middle">2</text>
  <path class="fig-line" d="M146 157 V161"/>
  <text class="fig-note" x="146" y="174" text-anchor="middle">3</text>
  <path class="fig-line" d="M184 157 V161"/>
  <text class="fig-note" x="184" y="174" text-anchor="middle">4</text>
  <path class="fig-line" d="M222 157 V161"/>
  <text class="fig-note" x="222" y="174" text-anchor="middle">5</text>
  <path class="fig-line" d="M260 157 V161"/>
  <text class="fig-note" x="260" y="174" text-anchor="middle">6</text>
  <text class="fig-note" x="130.17" y="134" text-anchor="middle">2 years 7 months: 2.58</text>
  <path class="fig-line" d="M130.17 138 V147"/>
  <circle class="age-dot" cx="130.17" cy="152" r="3"/>
  <text class="fig-text" x="108" y="192" text-anchor="middle">recorded as 2</text>
</svg>
```

```html figure=ladder
<svg viewBox="0 0 300 164" role="img" aria-label="The four levels of measurement, each with one more block than the one before. Nominal allows same or different: single is not married. Ordinal adds more or less: grade A is above grade B. Interval adds how much more: 20 degrees Celsius is 10 degrees above 10 degrees Celsius. Ratio adds how many times: 20 kg is twice 10 kg.">
  <style>.ladder-new { fill: var(--accent); } .ladder-old { fill: var(--muted); fill-opacity: 0.4; }</style>
  <text class="fig-note" x="128" y="14">allows</text>
  <rect class="ladder-new" x="8" y="24" width="9" height="12"/>
  <text class="fig-text" x="58" y="34">Nominal</text>
  <text class="fig-text" x="128" y="34">same or different</text>
  <text class="fig-note" x="128" y="48">single is not married</text>
  <rect class="ladder-old" x="8" y="60" width="9" height="12"/>
  <rect class="ladder-new" x="19" y="60" width="9" height="12"/>
  <text class="fig-text" x="58" y="70">Ordinal</text>
  <text class="fig-text" x="128" y="70">+ more or less</text>
  <text class="fig-note" x="128" y="84">grade A is above B</text>
  <rect class="ladder-old" x="8" y="96" width="9" height="12"/>
  <rect class="ladder-old" x="19" y="96" width="9" height="12"/>
  <rect class="ladder-new" x="30" y="96" width="9" height="12"/>
  <text class="fig-text" x="58" y="106">Interval</text>
  <text class="fig-text" x="128" y="106">+ how much more</text>
  <text class="fig-note" x="128" y="120">20 °C is 10 above 10 °C</text>
  <rect class="ladder-old" x="8" y="132" width="9" height="12"/>
  <rect class="ladder-old" x="19" y="132" width="9" height="12"/>
  <rect class="ladder-old" x="30" y="132" width="9" height="12"/>
  <rect class="ladder-new" x="41" y="132" width="9" height="12"/>
  <text class="fig-text" x="58" y="142">Ratio</text>
  <text class="fig-text" x="128" y="142">+ how many times</text>
  <text class="fig-note" x="128" y="156">20 kg is twice 10 kg</text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 226" role="img" aria-label="Two scales. Interval, temperature: one line from minus 20 to 40 degrees Celsius, with the Fahrenheit values underneath. 0 degrees Celsius and 0 degrees Fahrenheit are two different points partway along. 10 and 20 degrees Celsius are 50 and 68 degrees Fahrenheit: the ratio is 2 in Celsius and 1.36 in Fahrenheit. Ratio, sugar in kg: the line starts at 0, which means no sugar; bars from zero for 10 and 20 kg, the second twice as long, a ratio of 2 in any unit.">
  <style>.zero-heavy { stroke-width: 2; } .zero-acc { fill: var(--accent); } .zero-dot { fill: var(--fg); } .zero-bar { fill: var(--muted); fill-opacity: 0.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="110" rx="4"/>
  <text class="fig-text" x="16" y="26">Interval: temperature</text>
  <path class="fig-line" d="M20 70 H260"/>
  <path class="fig-line" d="M24 64 V70 M62.67 64 V70 M140 64 V70 M178.67 64 V70 M217.33 64 V70 M256 64 V70"/>
  <text class="fig-note" x="24" y="58" text-anchor="middle">-20</text>
  <text class="fig-note" x="62.67" y="58" text-anchor="middle">-10</text>
  <text class="fig-text zero-acc" x="101.33" y="58" text-anchor="middle">0</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">10</text>
  <text class="fig-note" x="178.67" y="58" text-anchor="middle">20</text>
  <text class="fig-note" x="217.33" y="58" text-anchor="middle">30</text>
  <text class="fig-note" x="256" y="58" text-anchor="middle">40</text>
  <text class="fig-note" x="271" y="58">°C</text>
  <path class="fig-line" d="M140 70 V76 M178.67 70 V76 M256 70 V76"/>
  <path class="fig-line" d="M101.33 70 V76"/>
  <text class="fig-note" x="101.33" y="88" text-anchor="middle">32</text>
  <text class="fig-note" x="140" y="88" text-anchor="middle">50</text>
  <text class="fig-note" x="178.67" y="88" text-anchor="middle">68</text>
  <text class="fig-note" x="256" y="88" text-anchor="middle">104</text>
  <path class="fig-line fig-focus zero-heavy" d="M101.33 62 V70"/>
  <path class="fig-line fig-focus zero-heavy" d="M32.59 70 V78"/>
  <text class="fig-text zero-acc" x="32.59" y="88" text-anchor="middle">0</text>
  <text class="fig-note" x="271" y="88">°F</text>
  <circle class="zero-dot" cx="140" cy="70" r="3"/>
  <circle class="zero-dot" cx="178.67" cy="70" r="3"/>
  <text class="fig-note" x="16" y="108">°C: 20 / 10 = <tspan class="fig-text">2</tspan></text>
  <text class="fig-note" x="150" y="108">°F: 68 / 50 = <tspan class="fig-text">1.36</tspan></text>
  <rect class="fig-box" x="8.5" y="126.5" width="283" height="92" rx="4"/>
  <text class="fig-text" x="16" y="144">Ratio: sugar in kg</text>
  <rect class="zero-bar" x="24" y="152" width="92.8" height="8" data-value="10" data-dim="w"/>
  <text class="fig-note" x="120.8" y="159.5">10 kg</text>
  <rect class="zero-bar" x="24" y="164" width="185.6" height="8" data-value="20" data-dim="w"/>
  <text class="fig-note" x="213.6" y="171.5">20 kg</text>
  <path class="fig-line" d="M24 182 H260"/>
  <path class="fig-line" d="M70.4 182 V186 M116.8 182 V186 M163.2 182 V186 M209.6 182 V186 M256 182 V186"/>
  <text class="fig-text zero-acc" x="24" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="70.4" y="196" text-anchor="middle">5</text>
  <text class="fig-note" x="116.8" y="196" text-anchor="middle">10</text>
  <text class="fig-note" x="163.2" y="196" text-anchor="middle">15</text>
  <text class="fig-note" x="209.6" y="196" text-anchor="middle">20</text>
  <text class="fig-note" x="256" y="196" text-anchor="middle">25</text>
  <path class="fig-line fig-focus zero-heavy" d="M24 148 V186"/>
  <text class="fig-note" x="24" y="212">0 kg: no sugar</text>
  <text class="fig-note" x="284" y="212" text-anchor="end">20 / 10 = <tspan class="fig-text">2</tspan> in any unit</text>
</svg>
```

```html figure=whole
<svg viewBox="0 0 300 212" role="img" aria-label="The types of variable. Categorical splits into nominal, such as eye colour, and ordinal, such as grades A to F. Numerical is sorted two ways at once, in a grid: discrete and interval, calendar year; discrete and ratio, number of children, highlighted; continuous and interval, temperature in degrees Celsius; continuous and ratio, height and weight.">
  <style>.whole-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">Categorical</text>
  <rect class="fig-box" x="8.5" y="24.5" width="137" height="43" rx="4"/>
  <text class="fig-text" x="77" y="42" text-anchor="middle">Nominal</text>
  <text class="fig-note" x="77" y="58" text-anchor="middle">eye colour</text>
  <rect class="fig-box" x="154.5" y="24.5" width="137" height="43" rx="4"/>
  <text class="fig-text" x="223" y="42" text-anchor="middle">Ordinal</text>
  <text class="fig-note" x="223" y="58" text-anchor="middle">grades A to F</text>
  <text class="fig-text" x="8" y="92">Numerical</text>
  <text class="fig-note" x="132" y="110" text-anchor="middle">interval</text>
  <text class="fig-note" x="240" y="110" text-anchor="middle">ratio</text>
  <text class="fig-note" x="8" y="142">discrete</text>
  <text class="fig-note" x="8" y="188">continuous</text>
  <rect class="fig-box" x="80.5" y="118.5" width="103" height="39" rx="4"/>
  <text class="fig-note" x="132" y="142" text-anchor="middle">calendar year</text>
  <rect class="fig-box fig-focus" x="188.5" y="118.5" width="103" height="39" rx="4"/>
  <text class="fig-text whole-acc" x="240" y="142" text-anchor="middle">children</text>
  <rect class="fig-box" x="80.5" y="164.5" width="103" height="39" rx="4"/>
  <text class="fig-note" x="132" y="188" text-anchor="middle">temperature, °C</text>
  <rect class="fig-box" x="188.5" y="164.5" width="103" height="39" rx="4"/>
  <text class="fig-note" x="240" y="188" text-anchor="middle">height, weight</text>
</svg>
```
