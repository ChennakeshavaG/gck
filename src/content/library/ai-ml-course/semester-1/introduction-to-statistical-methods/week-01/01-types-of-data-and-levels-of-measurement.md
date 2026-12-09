---
title: "[Draft] Types of data and the four levels of measurement"
date: 2026-10-24
description: "Which kind of values a column holds, what its zero means, and why 20 kg is twice 10 kg while 20 °C is not twice 10 °C, with eight variables to sort yourself."
---

Before a column of data is summarised, its type has to be known. A mean of phone numbers is a number that describes nothing, and each of the three summaries that come next, the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) and the [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/), needs a column of the right kind: the mean is the total divided by the count, the mode is the value that turns up most often, and the median is the middle value once the data are sorted. In machine learning the same question decides how a column is prepared for a model, and [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) sorts the columns of a data set in the same way, with zip codes, shirt sizes, kelvin and rupees.

## Categorical and numerical

Before looking, decide whether a column of phone numbers is numerical.

```figure
tree
Data splits into categorical values, which are defined categories, and numerical values. Numerical data is either counted (discrete) or measured (continuous).
```

The first question to ask of a column is whether its values can be added and averaged in a way that means something. Weight can: parcels of 4.5 kg and 5.5 kg weigh 10 kg together, and 5 kg on average. Marital status cannot, because its values are the names of groups, such as single and married.

**Categorical** data, also called qualitative, records a quality: each value is one of a set of defined categories, such as a marital status, a political party or an eye colour. **Numerical** data, also called quantitative, is a number of something, such as an age, a height or a weight.

A phone number is written in digits, but it is categorical. Its digits name one line, and the sum or the mean of two phone numbers names nothing. The test is what the digits mean, not what they look like; the zip codes in [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) are the same case. A database stores a phone number as text for this reason, which also keeps its leading zero and its plus sign.

## Discrete or continuous

```figure
age
Children are counted, so between 2 and 3 there is no value. Age is measured: a child of 2 years and 7 months is 2.58 years old, and is usually recorded as 2.
```

Numerical data is split again by how its values arise. **Discrete** data is counted: the number of children in a family, or the defects found in an hour on a production line. Its values can be listed one by one, 0, 1, 2, 3, with nothing between two neighbours. **Continuous** data is measured: weight, voltage, temperature. Between any two values there is another, so a weight can be 4.5 kg or 4.56 kg, and only the instrument limits the digits.

Discrete values must be countable, but there can be any number of them: defects per hour can be 0, 1, 2 and so on with no largest value.

Age is easy to put on the wrong side. It is usually recorded in whole years: an adult is 34, not 34.6. A column of ages in completed years holds whole numbers, so it looks like discrete data. Age itself is the time since birth, a quantity that grows continuously and is measured, so it is continuous. The whole numbers come from rounding down when it is recorded, in the same way as a height stored to the nearest centimetre is still a measured height. So age is continuous. Its level of measurement comes up under the true zero below.

## What counts as data here

A long text, such as the transcript of a meeting or a printed handout, is data in the everyday sense, and it fits none of the boxes above. The data that statistics and machine learning work on here is a table: one row per case, such as a student or a day, and one column per feature, each a record of something measured or observed about that case ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) introduces the feature). The number of features is the dimension of the data. These are types of column. A handout is better called information: data that someone has already processed into text for people to read.

A text becomes data of the table kind once something about it is measured. The number of words in each document, or how often each word appears, is a table of counts, and every count is discrete.

## Four levels of measurement

```figure
ladder
Each level allows what the level before it allows, and one more comparison: the new block. Ratio data allows all four.
```

A second way to sort a column is by its **level of measurement**: what can be said when two of its values are compared. There are four, from nominal, the lowest, to ratio, the highest.

A **nominal** column holds categories with no order: gender, marital status, hair colour, religion, the party a person votes for. Two values can only be the same or different. An **ordinal** column holds categories with an order: health (poor, reasonable, good, excellent), product satisfaction (unsatisfied, neutral, satisfied), faculty rank (assistant professor, associate professor, professor), grades A, B, C, D and F, and medals (gold, silver, bronze). One value is above another, but the gaps are not measured: nothing says the step from gold to silver equals the step from silver to bronze. Nominal and ordinal data are the two kinds of categorical data.

An **interval** column holds numbers on a scale with equal steps, so the difference between two values is an amount, but its zero is not a true zero: temperature in °C or °F. A **ratio** column has equal steps and a true zero: weight, height, length, age, salary. Interval and ratio data are the two levels of numerical data.

Each level also decides which of the three summaries make sense for a column, such as whether a mean can be taken at all. [The median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) puts this in a table, once all three are defined.

## Interval or ratio: what zero means

Before looking at the figure, say what 0 kg of sugar in a jar means, and what 0 °C means for the water in a glass.

```figure
zero
On the temperature line, 0 °C and 0 °F are two different points partway along, and the same two temperatures give a ratio of 2 in one scale and 1.36 in the other. On the sugar line, zero is where the line starts, and 20 kg is twice 10 kg.
```

Interval and ratio data differ only in what zero means. Zero kilograms of sugar means there is no sugar, and a salary of zero means no pay at all: nothing is there. Water at 0 °C still has a temperature: zero on the Celsius scale is the point at which water freezes, chosen for convenience, and ice and winter air can be colder than that.

A **true zero** is a zero that means none of the thing measured. A ratio scale has one. An interval scale has a zero that is only a point picked on the scale, and another scale for the same quantity can pick another point: 0 °F is about $-17.8$ °C. A zero that each scale puts in its own place cannot mean "no temperature".

The true zero decides whether "twice as much" means anything. On a ratio scale it does: 20 kg of sugar is twice 10 kg, and in grams the same amounts are 10,000 g and 20,000 g, still one twice the other. A salary of 60,000 rupees a month is twice one of 30,000, which is the rupee scale of [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) again. On an interval scale "twice" fails. 20 °C looks like twice 10 °C, but a Fahrenheit reading is $F = 1.8\,C + 32$, where $C$ is the Celsius reading, so the same two temperatures are 50 °F and 68 °F:

$$
\begin{aligned}
20 \,/\, 10 &= 2 && \text{in } {}^\circ\text{C} \\
68 \,/\, 50 &= 1.36 && \text{in } {}^\circ\text{F}
\end{aligned}
$$

A ratio that changes with the scale is not a fact about the temperatures. Differences do survive the change: from 10 °C to 20 °C is a rise of 10 degrees Celsius, or 18 degrees Fahrenheit, and from 20 °C to 30 °C is the same 10, or the same 18. That is what an interval scale keeps: equal steps, so a difference is a real amount.

The zero also decides where a scale starts. Celsius readings go below zero, because its zero sits partway along: a winter night can be $-10$ °C. Weight, age and salary start at their true zero and never go below it. No jar holds a negative amount of sugar, no one is $-3$ years old, and no salary is less than nothing. Age is ratio for this reason: zero is the moment of birth, no time lived, and a person of 40 has lived twice as long as a person of 20. Temperature has a true zero too, absolute zero, the coldest there can be; measured from it in kelvin, temperature is ratio data, which [Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) works through.

Java's time API draws the same line. An `Instant` is a point on the time line, counted from an agreed start in 1970, so twice an `Instant` means nothing and the class has no way to multiply one. A `Duration` is an amount of time with a true zero, and `multipliedBy(2)` gives a real `Duration`. `Duration.between` of two instants is a duration, in the same way as the difference of two temperatures is a rise in degrees. A `Duration` can also be negative, as a change in temperature can be a fall: the sign gives the direction, and zero still means no time at all.

## The whole picture

Before looking, place the number of children in a family as discrete or continuous, and as interval or ratio.

```figure
whole
The types of variable in one picture. Numerical data is sorted two ways at once, and every pairing occurs: the number of children is discrete and ratio.
```

The two splits of numerical data answer separate questions. Discrete or continuous asks how the values arise, by counting or by measuring. Interval or ratio asks what zero means. A tree that hangs interval and ratio below continuous alone leaves counts out, yet a count has a true zero: a family with 0 children has none, and 4 children is twice 2, so the number of children is discrete and ratio. A calendar year is discrete and interval: years are whole numbers counted from an agreed start, and the year 2000 is not twice the year 1000.

Categorical data is always discrete ([Types of attribute](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/) gives the reason), so that split is drawn only under numerical.

## Sort eight variables

Give the type of each variable before opening the answers: categorical (nominal or ordinal), or numerical (discrete or continuous, and interval or ratio).

| Variable | Values |
| --- | --- |
| 1. Type of vehicle owned | two wheeler, four wheeler |
| 2. Product satisfaction | unsatisfied, neutral, fairly satisfied, satisfied |
| 3. Magazines you subscribe to | 0, 1, 2, 3, 4 |
| 4. Height | in inches |
| 5. Weight | in kilograms |
| 6. Temperature | in °C or °F |
| 7. Phone number | ten digits |
| 8. Roll number | 1 to 100 |

> **Answers.**
>
> 1. Categorical, nominal. Owning a two wheeler does not rank a person below someone who owns a four wheeler. A study that did rank them, for example by price, would treat the column as ordinal: the level depends on whether the order means something for the question being asked.
> 2. Categorical, ordinal. The answers have an order, but the gap between neutral and fairly satisfied is not measured.
> 3. Numerical and discrete: the answers are counted, and there are only five of them. It is also ratio, since 0 magazines is none and 4 is twice 2.
> 4. Numerical, continuous and ratio. A height of 0 inches would mean nobody is there, so zero is a true zero.
> 5. Numerical, continuous and ratio, for the same reason: a weight of 0 means nothing is there.
> 6. Numerical, continuous and interval: 0 °C and 0 °F are points chosen on each scale.
> 7. Categorical, nominal. The digits name a line, and arithmetic on them means nothing.
> 8. Nominal, used only to identify a row: see the next section.

## Numbers that are labels

A roll number looks like discrete data: 1, 2, 3 and so on up to 100, one per student. It appears in a data set as a column, one value per record, but it only identifies the record and is not part of what was measured. Its digits are labels, so like the phone number it is nominal, however orderly it looks.

A roll number is never given to a model as a feature. It says nothing about a student, and the most a model could learn from it is how the numbers were handed out, such as in alphabetical order. In database terms it is the primary key of the table: it is needed to find the row, and its values are never averaged.

## What to remember

- Categorical data names a group; numerical data is a number of something. Digits alone do not make a column numerical: phone numbers and roll numbers are labels, so nominal.
- Discrete data is counted and continuous data is measured. The test for discrete is that the values can be counted out, and there need be no largest value.
- Age is continuous and ratio, though it is usually recorded in whole years.
- Nominal allows same or different, ordinal adds an order, interval adds equal steps so differences are amounts, and ratio adds a true zero so ratios mean something.
- A true zero means none of the thing measured, as 0 kg of sugar does. 0 °C is a point chosen on the scale. Weight, age and salary start at zero and never go below it.
- "Twice as much" works only on a ratio scale: 20 °C and 10 °C are 68 °F and 50 °F.
- Discrete or continuous and interval or ratio are separate questions: a count is discrete and ratio.

## Test yourself

1. Give the type of each: the number of failed sign-ins in an hour; the time a web request takes, in milliseconds; T-shirt size (S, M, L, XL); the year a car was made.
2. A city was 5 °C on Monday and 25 °C on Tuesday. Work out both in °F with $F = 1.8\,C + 32$, and the ratio of Tuesday to Monday on each scale. Was Tuesday five times as hot? What can be said correctly?
3. Find the error: "Salary is interval data, because salaries can be drawn on a line running from minus infinity to plus infinity, like temperatures."
4. Find the error: "A survey records ages as 21, 34, 22 and 45. They are all whole numbers, so age is discrete."
5. Build an example from your own work: one column that is discrete and ratio, and one that is continuous and interval.
6. Draw from memory the temperature line with 10 °C and 20 °C marked, their Fahrenheit values under them and the place of 0 °F, and beside it the sugar line with 10 kg and 20 kg.

> **Answers.**
>
> 1. Failed sign-ins in an hour: discrete and ratio, since 0 means none and 6 is twice 3. Request time: continuous and ratio, since 0 ms means no time taken. T-shirt size: categorical, ordinal. Year made: discrete and interval, because years are counted from an agreed start; the age of the car, the time since it was made, is ratio.
> 2. Monday is $1.8 \times 5 + 32 = 41$ °F and Tuesday is $1.8 \times 25 + 32 = 77$ °F. The ratio is $25 / 5 = 5$ in Celsius and $77 / 41 \approx 1.88$ in Fahrenheit, so "five times as hot" depends on the scale and means nothing. What can be said is that Tuesday was 20 degrees Celsius, or 36 degrees Fahrenheit, warmer: differences are real amounts on an interval scale.
> 3. A salary of 0 is no pay, a true zero, so salary is ratio data, and a salary of 60,000 is twice one of 30,000. Salary starts at zero and does not go below it. Interval data such as Celsius can go below zero, because its zero is only a point on the scale.
> 4. The values are whole numbers because ages are rounded down to completed years when they are recorded. Age itself is the time since birth, which is measured, so it is continuous, and ratio, since 0 means no time lived.
> 5. One answer: the number of requests a server handles in a minute is discrete and ratio. The temperature of a CPU in °C is continuous and interval.
> 6. The temperature line runs from below 0 °C to above 20 °C; 10 °C sits over 50 °F and 20 °C over 68 °F, and 0 °F lies to the left of 0 °C, at about $-17.8$ °C. The sugar line starts at 0 kg, and the bar for 20 kg is twice the bar for 10 kg.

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
