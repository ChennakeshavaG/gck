---
title: "Types of attribute"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why the kind of value a column holds decides what arithmetic means something, which average works, and how to compare two rows."
---

A shop has two customers. Their zip codes are 560001 and 560034. They spent 300 and 600 rupees. Both columns hold digits. What is the mean of each column?

The mean amount spent is 450 rupees, which is a real amount of money. The mean zip code is 560017.5, which means nothing: it is not a zip code, and it says nothing about where the two customers live.

```figure
zipcode
Two customers with zip codes and amounts spent. The mean of the amounts is 450 rupees. The mean of the zip codes is 560017.5, outlined, which means nothing.
```

Both columns looked like numbers, but only one of them was a number in the sense that arithmetic on it means something. The other column held names that happened to be written in digits. The difference is the column's **type**.

An **attribute** is one property recorded for every row in a table: a student's Maths mark, a customer's card type. It is another name for [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), the word used when talking about inputs to a model. The **type** of an attribute is the kind of value it holds: names of groups, ranks, or amounts. The type decides three things:

- whether two values can be put in order, subtracted, or divided,
- which average means something for the column, and
- how to measure the distance between two rows.

A type cannot be read off the stored values. Zip codes look like numbers, but a larger zip code is not more of anything. A learning algorithm sees only the numbers and does arithmetic on them. So a person has to know each column's type and prepare the column to suit it.

```figure
types
A tree of attribute types. Attribute splits into categorical and quantitative. Categorical splits into nominal and ordinal. Quantitative is split two ways: by its values into discrete and continuous, and by its zero into interval and ratio. Below the tree, binary stands on its own as a special case.
```

The statistics course covers [the same four levels with more examples](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).

## Categorical: nominal and ordinal

A **categorical** attribute (also called qualitative) has values that name a group, a category. The values may be stored as words or as numbers, but a number then only names the group.

**Nominal** means there is no order between values. Two values can only be the same or different. Eye colour is nominal: blue, brown, and black are three groups, and none is more than another. ID numbers and zip codes are nominal too. A larger zip code is not more of anything, which is why a database designer stores a zip code as text: the digits are names. We saw this same point with [zip codes treated as names rather than quantities](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/).

**Ordinal** means the values have a meaningful order, but the gaps between them are not measured. Shirt sizes S, M, L, XL have an order: M is smaller than XL. But the step from S to M need not equal the step from L to XL. Grades A, B, C work the same way, and so does height recorded as short, medium or tall. So does a potato-chip taste rating from 1 to 10: an 8 is not twice as good as a 4.

The test to tell them apart: do "greater than" and "less than" mean something between the values? If yes, the attribute is ordinal. If no, it is nominal.

```figure
order
Nominal, eye colour: three colours placed with no line to put them on. Ordinal, shirt size: four sizes in order along a line, with a question mark in each gap because the gaps are not measured.
```

If you work in Java, this maps directly to enums. Java lets you compare any two enum constants by declaration order, but that comparison means something only when the declaration order reflects a real order.

```java
enum EyeColour { BLUE, BLACK, BROWN }  // nominal: the order is arbitrary
enum ShirtSize { S, M, L, XL }         // ordinal: declared smallest first

boolean a = ShirtSize.M.compareTo(ShirtSize.XL) < 0;       // true: M is smaller
boolean b = EyeColour.BLUE.compareTo(EyeColour.BROWN) < 0; // true, and meaningless
int gap = ShirtSize.XL.ordinal() - ShirtSize.S.ordinal();  // 3, which is not a size
```

The `ordinal()` method returns a constant's position in the declaration, counted from 0. The 3 in the last line means XL was declared three places after S, nothing more. The compiler cannot tell which comparison means something. Only the person who declared the enums knows. The same is true for the columns of a data table.

## Quantitative: discrete and continuous

A **quantitative** attribute (also called numeric) holds numbers that measure an amount: a count, a length, a sum of money. Arithmetic on these values can mean something, unlike categorical values that happen to be written in digits.

Quantitative attributes are divided in two ways. The first way is by the values an attribute can take.

A **discrete** attribute takes separate values that can be listed one by one, with nothing between neighbours. The number of children in a family is discrete: a family can have 0, 1, 2, 3, and so on, but not 2.5. Tickets sold in a day and medals won by a country are discrete too. There need not be a largest value: visits in a month can be 0, 1, 2, and so on without bound. Discrete values are usually stored as integers.

A **continuous** attribute can take any value in a range. Temperature, height, and weight are continuous. A height stored to the nearest centimetre is still continuous: the rounding comes from the measuring instrument, not from the quantity itself. Continuous values are usually stored as floating point, a `double` in Java.

```figure
values
Discrete, number of children: separate marks at 0 through 6, with no family at 2.5. Continuous, height in centimetres: the whole line from 170 to 176 is filled in, and a height of 172.4 is stored as 172.
```

A categorical attribute is always discrete, because its categories are separate values that can be listed, such as a few eye colours. Continuous occurs only among quantitative attributes. That is why the tree draws the discrete/continuous split only under quantitative.

## Quantitative: interval and ratio

The second way to divide quantitative attributes is by what their zero means. This decides whether one value can be called twice another.

An **interval** attribute has a zero that is an agreed point on the scale, not the absence of the thing being measured. On the Celsius scale, 0 °C is the temperature at which water freezes. It was chosen for convenience; colder temperatures lie below it.

Differences on an interval scale are real amounts. The gap from 10 °C to 20 °C is 10 degrees, the same size as the gap from 20 °C to 30 °C. But ratios mean nothing. Here is why.

```figure
zero
Interval, degrees Celsius: zero is a point partway along the scale, with colder temperatures below it. Ratio, rupees: zero is the start of the scale and means no money, so a bar for 100 rupees is twice as long as a bar for 50.
```

Is 20 °C twice as hot as 10 °C?

```figure
kelvin
Two bars from absolute zero on the kelvin scale. The bar for 10 °C reaches 283.15 K and the bar for 20 °C reaches 293.15 K, so they are almost the same length. Only the highlighted tips past 0 °C differ: 10 and 20 units long. A table shows the ratio on three scales: Celsius 2, Fahrenheit 1.36, kelvin about 1.035.
```

**Absolute zero** is the lowest temperature there can be. The kelvin scale (K) measures temperature from absolute zero in steps the size of one Celsius degree, so 0 °C equals 273.15 K.

Consider 10 °C and 20 °C on three scales. In Celsius the ratio is 2. Convert to Fahrenheit: 50 and 68, ratio 1.36. Convert to kelvin: 283.15 and 293.15, ratio about 1.035. The ratio of 2 came only from where Celsius placed its zero. Fahrenheit is also an interval scale, with its zero elsewhere, and gives yet another ratio. A ratio that changes from scale to scale is not a fact about the temperatures. Only the kelvin ratio, measured from a true zero, is.

Calendar dates are interval: the 30th of a month is not twice the 15th, because both are points in time counted from an agreed start. IQ scores are usually treated as interval: an IQ of 140 is not twice as intelligent as 70, because an IQ of 0 would not mean no intelligence.

A **ratio** attribute has a true zero that means none of the thing being measured. Both ratios and differences mean something. Money, temperature in kelvin, length, weight, counts, and elapsed time (such as the time to run a race) are all ratio attributes.

A quick test: if zero means none, and "twice as much" makes sense, the attribute is ratio.

For a ratio attribute, the ratio of two values stays the same when the unit changes, because a change of unit only multiplies every value by one constant, which cancels. 50 and 100 rupees equal 5,000 and 10,000 paise. The ratio is still one half.

One useful consequence: the difference between two interval values is a ratio quantity. The time between two dates is elapsed time. 30 days is twice 15 days, even though the dates themselves cannot be compared by ratio. A rise of 20 degrees is twice a rise of 10 degrees.

The two ways of dividing quantitative attributes, by values and by zero, are independent. Every combination occurs.

```figure
grid
A grid showing all four combinations. Discrete and interval: calendar year. Discrete and ratio: children, tickets sold. Continuous and interval: temperature in degrees Celsius. Continuous and ratio: height, weight, elapsed time.
```

## What each type allows

The four types form a ladder. Each level, from nominal to ratio, allows everything the level before it allows, plus one new thing.

```figure
levels
Four levels stacked. Nominal: same or different, and the mode. Ordinal adds more or less, and the median. Interval adds how much more, and the mean. Ratio adds twice as much, and no new average among these three.
```

The [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/) (the most common value) is the only one of the three standard averages that works for a nominal attribute like eye colour.

The [median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) (the middle value once the data is sorted) needs an order, so it starts at ordinal. Five customers with shirt sizes S, M, M, L, XL have median M. When there is an even number of values, the two middle ones may differ, such as M and L. For an ordinal attribute there is no value halfway between M and L, so either one is given, or both are reported.

The [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) (the sum divided by how many) needs differences that are real amounts, so it starts at interval. The mean of 10 °C and 20 °C is 15 °C.

## Binary attributes

A **binary** attribute has exactly two values, usually stored as 0 and 1: yes or no, true or false, present or absent. In Java it is a `boolean`. Binary is a special case of discrete and is usually treated as categorical, like nominal with two values.

Binary attributes come in two kinds, which differ in what a shared value says about two rows.

A **symmetric** binary attribute is one where a match on either value counts equally as likeness. It makes no difference which value is coded 0. Gender, on a form that records one of two values, is symmetric. The usual sign is that both values are common.

An **asymmetric** binary attribute is one where only matches on one value count as likeness. By convention, that value is coded 1. It is usually the rarer one. The attribute often records that something is present or happened.

Think of two shopping baskets that both contain caviar. They share an unusual purchase, which says something about their similarity. But nearly every basket lacks caviar, so two baskets that both lack it are not alike because of that. Similarly, two people who both test negative for a rare disease are not alike because of that shared negative.

Asymmetric is sometimes described as "one value is more important." What this means is that rows sharing that value have something in common. It says nothing about 1 being greater than 0.

```figure
share
Twenty rows for each of two binary attributes. Symmetric, gender: half the squares are filled. Asymmetric, caviar bought: one square in 20 is filled. Two rows that are both 1 are alike in either case. Two rows that are both 0 are alike for the symmetric attribute but not for the asymmetric one.
```

The usual sign that a binary attribute is asymmetric is that the 1 value is rare. But rarity is a sign, not the definition. The definition is: which matches count as likeness.

## Comparing rows of binary attributes

Suppose a shop sells eight items: tea, milk, eggs, jam, rice, salt, soap, and caviar. Basket A contains tea, milk, and eggs. Basket B contains tea and jam. On how many of the eight items do the two baskets agree?

```figure
baskets
The eight items split into four groups. Both bought: tea, count 1. A only: milk and eggs, count 2. B only: jam, count 1. Neither bought: rice, salt, soap and caviar, count 4, outlined. Simple matching spans all eight items. Jaccard spans only the first four, leaving out the neither group.
```

For each item, two baskets give a pair of values, one from each basket. There are four possible pairs:

- $m_{11}$: both bought the item. Tea. Count: 1.
- $m_{10}$: only A bought it. Milk, eggs. Count: 2.
- $m_{01}$: only B bought it. Jam. Count: 1.
- $m_{00}$: neither bought it. Rice, salt, soap, caviar. Count: 4.

**Simple matching** is the share of items on which the two baskets agree. It counts both shared ones and shared zeros as agreements, then divides by the total number of items.

$$
\begin{aligned}
&\text{simple matching} \\
  &\quad = \frac{m_{11} + m_{00}}
          {m_{11} + m_{10}
           + m_{01} + m_{00}}
\end{aligned}
$$

For these baskets: $(1 + 4) / 8 = 0.625$.

**Jaccard similarity** asks a different question: of the items that appear in at least one basket, what share appear in both? It leaves out the items neither basket contains.

$$
\begin{aligned}
\text{Jaccard}
  &= \frac{m_{11}}
          {m_{11} + m_{10} + m_{01}}
\end{aligned}
$$

For these baskets: $1 / 4 = 0.25$. Jaccard similarity is not defined when both baskets are empty, because the denominator is zero.

Now imagine the same two baskets in a shop of 2,000 items. They still share only tea, but both lack 1,996 items. Simple matching becomes $(1 + 1996) / 2000 = 0.9985$. Jaccard is still $1 / 4 = 0.25$.

```figure
bigshop
Bars for simple matching and Jaccard in the shop of 8 items and in the shop of 2,000. Simple matching climbs to nearly 1. Jaccard stays at 0.25.
```

Any two small baskets in a large shop look almost the same by simple matching, because they agree on all the items that neither contains. Simple matching suits symmetric attributes, where a shared 0 is as much an agreement as a shared 1. Asymmetric attributes need a measure that ignores shared zeros, such as Jaccard. A table of baskets that is mostly zeros is [sparse](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

## Symmetry and order are separate

Order asks: is one value more than the other? Symmetry asks: are two rows alike because they share a value? These are independent questions.

Consider pass or fail. It has an order: pass is better than fail. But when both results are common, the attribute is symmetric: two students who both failed are as alike as two who both passed.

An order does not make a binary attribute asymmetric. And an asymmetric binary attribute is not a kind of ordinal attribute.

## Reading a real table

One row per person or thing, one column per property: this is **relational data**, also called object data. It is kept in a relational database and drawn in an entity-relationship (ER) model. Each row is an [entity](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), one of the standard names for a row.

Look at the table below. Before reading the types, try to decide each column's type yourself.

```figure
bank
A bank table with three customers, C1, C2, C3, showing six columns with their types. A filled square is a yes. Customer is nominal. Service rating is discrete and ordinal. Priority customer is binary and asymmetric if priority customers are few. Card type is ordinal. Credit score is continuous and interval at most. Multiple accounts is binary with its symmetry depending on the data.
```

**Customer** (C1, C2, C3) is an ID, so it is nominal. It is left out of a model because it only [names the row](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), telling nothing about the customer.

**Service rating** (5, 2, 9) takes whole numbers, so it is discrete. It is ordinal, like the taste rating: 9 is better than 5, but the step from 5 to 6 is not known to equal the step from 8 to 9. In practice, ratings like these are often averaged, which quietly assumes equal steps.

**Card type** (Platinum, Gold, Gold) is ordinal. The tiers are ranked: Platinum above Gold. A card-network column such as Visa or RuPay would be nominal, because networks have no inherent ranking.

**Credit score** (7.5, 8.2, 7) is continuous: a stored 7.5 is a rounded value. A score of 0 would not mean no creditworthiness, and 8 is not twice as creditworthy as 4. So it is not ratio; it is interval at most.

**Priority customer** (yes, no, no) is binary and can be treated as nominal. The bank ranks priority customers above others, so calling it ordinal is fair too. Separately, if priority customers are few, only a shared yes counts as likeness, making it asymmetric. Order and symmetry are two labels describing two separate properties.

**Multiple accounts** (yes, no, yes) is binary, but whether it is symmetric or asymmetric depends on the data.

```figure
twobanks
The column multiple accounts in two banks. Bank 1: 3 of 20 hold several accounts, so the attribute is asymmetric. Bank 2: 10 of 20, so it is symmetric.
```

In Bank 1, only 3 of 20 customers have multiple accounts: the 1 value is rare, and only a shared yes makes two customers alike. The attribute is asymmetric. In Bank 2, 10 of 20 have multiple accounts: a shared no says as much as a shared yes, so it is symmetric. The type of a binary column can depend on the data, as well as on what the column records. Rarity is the usual sign; the definition is which matches count as likeness.

Any column in the table could become the [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), the column a model is trained to predict. Its type decides the kind of problem: a categorical label such as priority customer gives a [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) problem; a quantitative label such as credit score gives a [regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) problem.

## Why a learning algorithm needs the type

Many learning algorithms take only numbers and do arithmetic on them, so each type needs its own preparation for the arithmetic to mean something.

[Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) is the straight-line distance between two rows treated as points. It subtracts the rows' values column by column. This subtraction is meaningful for interval and ratio attributes, where a difference is an amount. When columns have different units or ranges, they usually need [scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) first.

Suppose eye colour is stored as blue = 1, black = 2, brown = 3. Which colour is nearest to blue by these numbers?

```figure
codes
Eye colours on a number line. Blue at 1, black at 2, brown at 3. The distance from blue to black is 1 and from blue to brown is 2, so the codes make blue look closer to black.
```

Black looks nearer, with a distance of 1 instead of 2. But the codes are only names. A different numbering would give a different answer. The distances mean nothing because eye colour is nominal. The same problem arises with [zip codes used as numbers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). Turning such columns into numbers a learning algorithm can use is called [encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/).

## Symbols

| Symbol | How to read it |
|---|---|
| $m_{11}$ | "m one one": attributes where both rows are 1 |
| $m_{10}$ | "m one zero": where only the first row is 1 |
| $m_{01}$ | "m zero one": where only the second row is 1 |
| $m_{00}$ | "m zero zero": where both rows are 0 |

## What to remember

- A type cannot be read off stored values: digits can be names.
- Nominal: no order (eye colour, zip code). Ordinal: order, unmeasured gaps (shirt size, ratings).
- Discrete: separate values that can be listed (children). Continuous: any value in a range (height).
- Interval: agreed zero, differences mean something, ratios do not (°C, dates, IQ). Ratio: true zero, "twice as much" makes sense (rupees, kelvin, length, counts).
- Each level adds one thing: order, then difference, then ratio. Mode works from nominal up, median from ordinal, mean from interval.
- Symmetric binary: a match on either value counts. Asymmetric: only a shared 1, usually the rarer value, counts, so compare rows with Jaccard. Order and symmetry are separate: asymmetric does not mean ordinal.

## Test yourself

1. What is the type of each: zip code; number of rooms in a house; time to run 100 metres; satisfaction recorded as unhappy, neutral, happy; year of birth.

2. Three cities are coded 1, 2, 3. A report gives the average city as 2.1. What is wrong?

3. Yesterday's high was 15 °C. Today's is 30 °C. Is today twice as hot? What can be said correctly?

4. Two patients are tested for 50 rare conditions. P is positive for conditions 3 and 17. Q is positive for conditions 17 and 40. All other results are negative. What are the simple matching and the Jaccard similarity? Which better describes how alike the patients are?

5. A bank trains a model to predict each customer's credit score from the other columns. Is this classification or regression? Which column, used as the label instead, would make it the other kind?

6. Draw the four levels from memory: what each allows that the one before does not, and the average that first makes sense there.

> **Answers.**
>
> 1. Zip code: nominal (also discrete); digits are names, not amounts. Number of rooms: discrete, ratio; zero rooms means none, and 4 rooms is twice 2. Time to run 100 metres: continuous, ratio. Satisfaction: ordinal. Year of birth: discrete, interval; years are counted from an agreed start. Note that age, the time between two dates, would be ratio.
>
> 2. The codes are names. The attribute is nominal. An average of the codes means nothing. The [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/), the most common city, is the right summary.
>
> 3. No. Celsius is an interval scale, so $30 / 15 = 2$ means nothing. From absolute zero the temperatures are 288.15 K and 303.15 K, giving $303.15 / 288.15 \approx 1.05$. What can be said correctly: today is 15 degrees warmer. Differences are real amounts on an interval scale.
>
> 4. $m_{11} = 1$ (condition 17). $m_{10} = 1$ (condition 3). $m_{01} = 1$ (condition 40). $m_{00} = 47$. Simple matching: $(1 + 47) / 50 = 0.96$. Jaccard: $1 / 3 \approx 0.33$. Test results for rare conditions are asymmetric: two negatives do not make patients alike. So Jaccard is the better measure. Simple matching makes them look far more alike than they are.
>
> 5. Regression, because credit score is a quantitative label. A categorical label such as priority customer would give a classification problem.
>
> 6. Nominal: same or different; mode. Ordinal: adds more or less; median. Interval: adds how much more; mean. Ratio: adds twice as much; no new average among these three.

## Figures

```html figure=zipcode
<svg viewBox="0 0 300 128" role="img" aria-label="A table of two customers. C1 has zip code 560001 and spent 300 rupees; C2 has zip code 560034 and spent 600 rupees. The mean amount spent, 450 rupees, is an amount. The mean zip code, 560017.5, is outlined and means nothing.">
  <style>.fig-text.zipcode-bad { fill: var(--accent); }</style>
  <text class="fig-note" x="110" y="20" text-anchor="middle">Zip code</text>
  <text class="fig-note" x="226" y="20" text-anchor="middle">Spent, rupees</text>
  <path class="fig-line" d="M8 28 H292"/>
  <text class="fig-note" x="8" y="46">C1</text>
  <text class="fig-text" x="110" y="46" text-anchor="middle">560001</text>
  <text class="fig-text" x="226" y="46" text-anchor="middle">300</text>
  <text class="fig-note" x="8" y="66">C2</text>
  <text class="fig-text" x="110" y="66" text-anchor="middle">560034</text>
  <text class="fig-text" x="226" y="66" text-anchor="middle">600</text>
  <path class="fig-line" d="M8 76 H292"/>
  <text class="fig-note" x="8" y="94">mean</text>
  <text class="fig-text zipcode-bad" x="110" y="94" text-anchor="middle">560017.5</text>
  <text class="fig-text" x="226" y="94" text-anchor="middle">450</text>
  <rect class="fig-line fig-focus" x="77.6" y="80" width="64.8" height="20" rx="3"/>
  <text class="fig-note" x="110" y="118" text-anchor="middle">means nothing</text>
  <text class="fig-note" x="226" y="118" text-anchor="middle">an amount</text>
</svg>
```

```html figure=types
<svg viewBox="0 0 300 228" role="img" aria-label="A tree of attribute types. Attribute splits into categorical, whose values name a group, and quantitative, whose values are amounts. Categorical splits into nominal and ordinal. Quantitative is split two ways: by its values, into discrete and continuous, and by its zero, into interval and ratio. Below the tree: binary, two values, treated like nominal.">
  <rect class="fig-box" x="8" y="71" width="72" height="28" rx="4"/>
  <text class="fig-text" x="44" y="89" text-anchor="middle">Attribute</text>
  <path class="fig-line" d="M80 85 H87 M87 29 V141 M87 29 H94 M87 141 H94"/>
  <rect class="fig-box" x="94" y="15" width="92" height="28" rx="4"/>
  <text class="fig-text" x="140" y="33" text-anchor="middle">Categorical</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">names a group</text>
  <rect class="fig-box" x="94" y="127" width="92" height="28" rx="4"/>
  <text class="fig-text" x="140" y="145" text-anchor="middle">Quantitative</text>
  <text class="fig-note" x="140" y="170" text-anchor="middle">an amount</text>
  <path class="fig-line" d="M186 29 H195 M199 18 H195 V40 H199"/>
  <text class="fig-text" x="203" y="22">Nominal</text>
  <text class="fig-text" x="203" y="44">Ordinal</text>
  <path class="fig-line" d="M186 141 H190 M190 105 V177 M190 105 H195 M190 177 H195 M199 94 H195 V116 H199 M199 166 H195 V188 H199"/>
  <text class="fig-note" x="203" y="78">by its values</text>
  <text class="fig-text" x="203" y="98">Discrete</text>
  <text class="fig-text" x="203" y="120">Continuous</text>
  <text class="fig-note" x="203" y="150">by its zero</text>
  <text class="fig-text" x="203" y="170">Interval</text>
  <text class="fig-text" x="203" y="192">Ratio</text>
  <path class="fig-line" d="M8 204 H292"/>
  <text class="fig-note" x="8" y="220">Binary: two values, like nominal</text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 180" role="img" aria-label="Two panels. Nominal, eye colour: blue, brown and black placed anywhere, with no line to put them on; two values can only be the same or different. Ordinal, shirt size: S, M, L and XL in order along a line, with a question mark in each gap, because the gaps are not measured.">
  <style>.order-axis { stroke-width: 2; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="76" rx="4"/>
  <text class="fig-text" x="16" y="26">Nominal: eye colour</text>
  <text class="fig-note" x="284" y="26" text-anchor="end">same or different</text>
  <text class="fig-text" x="56" y="54" text-anchor="middle">blue</text>
  <text class="fig-text" x="150" y="72" text-anchor="middle">brown</text>
  <text class="fig-text" x="236" y="50" text-anchor="middle">black</text>
  <rect class="fig-box" x="8.5" y="92.5" width="283" height="80" rx="4"/>
  <text class="fig-text" x="16" y="110">Ordinal: shirt size</text>
  <text class="fig-note" x="284" y="110" text-anchor="end">gaps not measured</text>
  <path class="fig-line fig-focus order-axis" d="M40 146 H260"/>
  <path class="fig-line fig-focus" d="M60 141 V151 M120 141 V151 M180 141 V151 M240 141 V151"/>
  <text class="fig-text" x="60" y="135" text-anchor="middle">S</text>
  <text class="fig-text" x="120" y="135" text-anchor="middle">M</text>
  <text class="fig-text" x="180" y="135" text-anchor="middle">L</text>
  <text class="fig-text" x="240" y="135" text-anchor="middle">XL</text>
  <text class="fig-note" x="90" y="164" text-anchor="middle">?</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">?</text>
  <text class="fig-note" x="210" y="164" text-anchor="middle">?</text>
</svg>
```

```html figure=values
<svg viewBox="0 0 300 200" role="img" aria-label="Two panels. Discrete, number of children: possible values are separate marks at 0, 1, 2, 3, 4, 5 and 6 on a line, with nothing between them, and the line goes on past 6; no family has 2.5. Continuous, height in centimetres: the whole line from 170 to 176 is marked, every value is possible, and a height of 172.4 is stored as 172.">
  <style>.values-mark { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="88" rx="4"/>
  <text class="fig-text" x="16" y="26">Discrete: number of children</text>
  <path class="fig-line" d="M28 66 H266"/>
  <text class="fig-note" x="270" y="69">...</text>
  <rect class="values-mark" x="30.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="32" y="86" text-anchor="middle">0</text>
  <rect class="values-mark" x="68.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="70" y="86" text-anchor="middle">1</text>
  <rect class="values-mark" x="106.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="108" y="86" text-anchor="middle">2</text>
  <rect class="values-mark" x="144.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="146" y="86" text-anchor="middle">3</text>
  <rect class="values-mark" x="182.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="184" y="86" text-anchor="middle">4</text>
  <rect class="values-mark" x="220.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="222" y="86" text-anchor="middle">5</text>
  <rect class="values-mark" x="258.5" y="60" width="3" height="12"/>
  <text class="fig-note" x="260" y="86" text-anchor="middle">6</text>
  <text class="fig-note" x="127" y="48" text-anchor="middle">no family has 2.5</text>
  <path class="fig-line" d="M127 52 V63"/>
  <rect class="fig-box" x="8.5" y="104.5" width="283" height="88" rx="4"/>
  <text class="fig-text" x="16" y="122">Continuous: height in cm</text>
  <rect class="values-mark" x="32" y="160.5" width="228" height="3"/>
  <path class="fig-line" d="M32 166 V170"/>
  <text class="fig-note" x="32" y="183" text-anchor="middle">170</text>
  <path class="fig-line" d="M70 166 V170"/>
  <text class="fig-note" x="70" y="183" text-anchor="middle">171</text>
  <path class="fig-line" d="M108 166 V170"/>
  <text class="fig-note" x="108" y="183" text-anchor="middle">172</text>
  <path class="fig-line" d="M146 166 V170"/>
  <text class="fig-note" x="146" y="183" text-anchor="middle">173</text>
  <path class="fig-line" d="M184 166 V170"/>
  <text class="fig-note" x="184" y="183" text-anchor="middle">174</text>
  <path class="fig-line" d="M222 166 V170"/>
  <text class="fig-note" x="222" y="183" text-anchor="middle">175</text>
  <path class="fig-line" d="M260 166 V170"/>
  <text class="fig-note" x="260" y="183" text-anchor="middle">176</text>
  <text class="fig-note" x="123.2" y="144" text-anchor="middle">172.4 stored as 172</text>
  <path class="fig-line" d="M123.2 148 V158"/>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 198" role="img" aria-label="Two scales. Interval, degrees Celsius, from minus 20 to 40: zero is a point partway along, where water freezes, and colder temperatures lie below it. Ratio, rupees, from 0 to 120: zero is the start of the scale and means no money; bars from zero for 50 and 100 rupees, the second twice as long.">
  <style>.zero-heavy { stroke-width: 2; } .zero-bar { fill: var(--muted); fill-opacity: 0.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="78" rx="4"/>
  <text class="fig-text" x="16" y="26">Interval: °C</text>
  <text class="fig-note" x="20" y="44">colder</text>
  <text class="fig-note" x="112.67" y="44">0 °C: water freezes</text>
  <path class="fig-line" d="M20 60 H280"/>
  <text class="fig-note" x="20" y="78" text-anchor="middle">-20</text>
  <text class="fig-note" x="63.33" y="78" text-anchor="middle">-10</text>
  <text class="fig-note" x="106.67" y="78" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="78" text-anchor="middle">10</text>
  <text class="fig-note" x="193.33" y="78" text-anchor="middle">20</text>
  <text class="fig-note" x="236.67" y="78" text-anchor="middle">30</text>
  <text class="fig-note" x="280" y="78" text-anchor="middle">40</text>
  <path class="fig-line" d="M20 56 V64 M63.33 56 V64 M150 56 V64 M193.33 56 V64 M236.67 56 V64 M280 56 V64"/>
  <path class="fig-line fig-focus zero-heavy" d="M106.67 48 V68"/>
  <rect class="fig-box" x="8.5" y="94.5" width="283" height="96" rx="4"/>
  <text class="fig-text" x="16" y="112">Ratio: rupees</text>
  <rect class="zero-bar" x="20" y="120" width="108.33" height="8" data-value="50" data-dim="w"/>
  <text class="fig-note" x="132.33" y="127.5">50</text>
  <rect class="zero-bar" x="20" y="132" width="216.67" height="8" data-value="100" data-dim="w"/>
  <text class="fig-note" x="240.67" y="139.5">100</text>
  <path class="fig-line" d="M20 148 H280"/>
  <text class="fig-note" x="20" y="166" text-anchor="start">0</text>
  <text class="fig-note" x="63.33" y="166" text-anchor="middle">20</text>
  <text class="fig-note" x="106.67" y="166" text-anchor="middle">40</text>
  <text class="fig-note" x="150" y="166" text-anchor="middle">60</text>
  <text class="fig-note" x="193.33" y="166" text-anchor="middle">80</text>
  <text class="fig-note" x="236.67" y="166" text-anchor="middle">100</text>
  <text class="fig-note" x="280" y="166" text-anchor="middle">120</text>
  <path class="fig-line" d="M63.33 144 V152 M106.67 144 V152 M150 144 V152 M193.33 144 V152 M236.67 144 V152 M280 144 V152"/>
  <path class="fig-line fig-focus zero-heavy" d="M20 116 V156"/>
  <text class="fig-note" x="20" y="182">0 rupees: no money</text>
</svg>
```

```html figure=kelvin
<svg viewBox="0 0 300 206" role="img" aria-label="Two bars on a kelvin scale from 0 to 300. The bar for 10 degrees Celsius reaches 283.15 kelvin and the bar for 20 degrees Celsius reaches 293.15 kelvin, so they are almost the same length. Only the end of each bar, past 0 degrees Celsius at 273.15 kelvin, is highlighted: 10 units long and 20 units long. Below, the same two temperatures on three scales: Celsius 10 and 20, ratio 2; Fahrenheit 50 and 68, ratio 1.36; kelvin 283.15 and 293.15, ratio 1.035.">
  <style>.kelvin-celsius { fill: var(--accent); } .kelvin-dash { stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="41">10 °C</text>
  <rect class="fig-box" x="48" y="30" width="175.55" height="14" data-value="283.15" data-dim="w"/>
  <rect class="kelvin-celsius" x="217.35" y="30" width="6.2" height="14" data-value="10" data-dim="w"/>
  <text class="fig-note" x="227.55" y="41">283.15 K</text>
  <text class="fig-text" x="8" y="67">20 °C</text>
  <rect class="fig-box" x="48" y="56" width="181.75" height="14" data-value="293.15" data-dim="w"/>
  <rect class="kelvin-celsius" x="217.35" y="56" width="12.4" height="14" data-value="20" data-dim="w"/>
  <text class="fig-note" x="233.75" y="67">293.15 K</text>
  <path class="fig-line kelvin-dash" d="M217.35 22 V78"/>
  <text class="fig-note" x="217.35" y="16" text-anchor="middle">0 °C = 273.15 K</text>
  <path class="fig-line" d="M48 92 H234 M48 88 V96 M110 88 V96 M172 88 V96 M234 88 V96"/>
  <text class="fig-note" x="48" y="108" text-anchor="middle">0 K</text>
  <text class="fig-note" x="110" y="108" text-anchor="middle">100</text>
  <text class="fig-note" x="172" y="108" text-anchor="middle">200</text>
  <text class="fig-note" x="234" y="108" text-anchor="middle">300 K</text>
  <text class="fig-note" x="34" y="122">absolute zero</text>
  <text class="fig-note" x="136" y="144" text-anchor="middle">colder</text>
  <text class="fig-note" x="200" y="144" text-anchor="middle">warmer</text>
  <text class="fig-note" x="262" y="144" text-anchor="middle">ratio</text>
  <path class="fig-line" d="M40 150 H292"/>
  <text class="fig-text" x="48" y="166">°C</text>
  <text class="fig-note" x="136" y="166" text-anchor="middle">10</text>
  <text class="fig-note" x="200" y="166" text-anchor="middle">20</text>
  <text class="fig-text" x="262" y="166" text-anchor="middle">2</text>
  <text class="fig-text" x="48" y="182">°F</text>
  <text class="fig-note" x="136" y="182" text-anchor="middle">50</text>
  <text class="fig-note" x="200" y="182" text-anchor="middle">68</text>
  <text class="fig-text" x="262" y="182" text-anchor="middle">1.36</text>
  <text class="fig-text" x="48" y="198">K</text>
  <text class="fig-note" x="136" y="198" text-anchor="middle">283.15</text>
  <text class="fig-note" x="200" y="198" text-anchor="middle">293.15</text>
  <text class="fig-text" x="262" y="198" text-anchor="middle">1.035</text>
</svg>
```

```html figure=levels
<svg viewBox="0 0 300 128" role="img" aria-label="Four levels, each with one more block than the one before. Nominal allows same or different, and the mode. Ordinal adds more or less, and the median. Interval adds how much more, and the mean. Ratio adds twice as much, and no new average.">
  <style>.levels-new { fill: var(--accent); } .levels-old { fill: var(--muted); fill-opacity: 0.4; }</style>
  <text class="fig-note" x="114" y="16">allows</text>
  <text class="fig-note" x="236" y="16">average</text>
  <text class="fig-text" x="8" y="40">Nominal</text>
  <rect class="levels-new" x="66" y="30" width="9" height="12"/>
  <text class="fig-note" x="114" y="40">same or different</text>
  <text class="fig-note" x="236" y="40">mode</text>
  <text class="fig-text" x="8" y="66">Ordinal</text>
  <rect class="levels-old" x="66" y="56" width="9" height="12"/>
  <rect class="levels-new" x="77" y="56" width="9" height="12"/>
  <text class="fig-note" x="114" y="66">+ more or less</text>
  <text class="fig-note" x="236" y="66">+ median</text>
  <text class="fig-text" x="8" y="92">Interval</text>
  <rect class="levels-old" x="66" y="82" width="9" height="12"/>
  <rect class="levels-old" x="77" y="82" width="9" height="12"/>
  <rect class="levels-new" x="88" y="82" width="9" height="12"/>
  <text class="fig-note" x="114" y="92">+ how much more</text>
  <text class="fig-note" x="236" y="92">+ mean</text>
  <text class="fig-text" x="8" y="118">Ratio</text>
  <rect class="levels-old" x="66" y="108" width="9" height="12"/>
  <rect class="levels-old" x="77" y="108" width="9" height="12"/>
  <rect class="levels-old" x="88" y="108" width="9" height="12"/>
  <rect class="levels-new" x="99" y="108" width="9" height="12"/>
  <text class="fig-note" x="114" y="118">+ twice as much</text>
  <text class="fig-note" x="236" y="118">+ none</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 146" role="img" aria-label="Two binary attributes, 20 rows each, a filled square for a 1. Symmetric, gender: half the rows are 1. Asymmetric, caviar bought: one row in 20 is 1. Two rows that are both 1 are alike in either case. Two rows that are both 0 are alike for the symmetric attribute and not alike for the asymmetric one, which is outlined.">
  <style>.share-one { fill: var(--fg); } .share-zero { fill: none; stroke: var(--muted); } .fig-text.share-bad { fill: var(--accent); }</style>
  <text class="fig-text" x="140" y="18" text-anchor="middle">Symmetric</text>
  <text class="fig-text" x="240" y="18" text-anchor="middle">Asymmetric</text>
  <text class="fig-note" x="140" y="34" text-anchor="middle">gender</text>
  <text class="fig-note" x="240" y="34" text-anchor="middle">caviar bought</text>
  <rect class="share-one" x="96" y="44" width="7" height="7"/>
  <rect class="share-zero" x="105" y="44" width="7" height="7"/>
  <rect class="share-zero" x="114" y="44" width="7" height="7"/>
  <rect class="share-one" x="123" y="44" width="7" height="7"/>
  <rect class="share-one" x="132" y="44" width="7" height="7"/>
  <rect class="share-zero" x="141" y="44" width="7" height="7"/>
  <rect class="share-zero" x="150" y="44" width="7" height="7"/>
  <rect class="share-one" x="159" y="44" width="7" height="7"/>
  <rect class="share-zero" x="168" y="44" width="7" height="7"/>
  <rect class="share-one" x="177" y="44" width="7" height="7"/>
  <rect class="share-zero" x="96" y="53" width="7" height="7"/>
  <rect class="share-one" x="105" y="53" width="7" height="7"/>
  <rect class="share-one" x="114" y="53" width="7" height="7"/>
  <rect class="share-zero" x="123" y="53" width="7" height="7"/>
  <rect class="share-zero" x="132" y="53" width="7" height="7"/>
  <rect class="share-one" x="141" y="53" width="7" height="7"/>
  <rect class="share-one" x="150" y="53" width="7" height="7"/>
  <rect class="share-zero" x="159" y="53" width="7" height="7"/>
  <rect class="share-one" x="168" y="53" width="7" height="7"/>
  <rect class="share-zero" x="177" y="53" width="7" height="7"/>
  <rect class="share-zero" x="196" y="44" width="7" height="7"/>
  <rect class="share-zero" x="205" y="44" width="7" height="7"/>
  <rect class="share-zero" x="214" y="44" width="7" height="7"/>
  <rect class="share-zero" x="223" y="44" width="7" height="7"/>
  <rect class="share-zero" x="232" y="44" width="7" height="7"/>
  <rect class="share-zero" x="241" y="44" width="7" height="7"/>
  <rect class="share-zero" x="250" y="44" width="7" height="7"/>
  <rect class="share-zero" x="259" y="44" width="7" height="7"/>
  <rect class="share-zero" x="268" y="44" width="7" height="7"/>
  <rect class="share-zero" x="277" y="44" width="7" height="7"/>
  <rect class="share-zero" x="196" y="53" width="7" height="7"/>
  <rect class="share-zero" x="205" y="53" width="7" height="7"/>
  <rect class="share-zero" x="214" y="53" width="7" height="7"/>
  <rect class="share-one" x="223" y="53" width="7" height="7"/>
  <rect class="share-zero" x="232" y="53" width="7" height="7"/>
  <rect class="share-zero" x="241" y="53" width="7" height="7"/>
  <rect class="share-zero" x="250" y="53" width="7" height="7"/>
  <rect class="share-zero" x="259" y="53" width="7" height="7"/>
  <rect class="share-zero" x="268" y="53" width="7" height="7"/>
  <rect class="share-zero" x="277" y="53" width="7" height="7"/>
  <text class="fig-note" x="8" y="56">filled = 1</text>
  <text class="fig-note" x="140" y="76" text-anchor="middle">half are 1</text>
  <text class="fig-note" x="240" y="76" text-anchor="middle">1 is rare</text>
  <path class="fig-line" d="M8 86 H292"/>
  <rect class="share-one" x="8" y="97" width="7" height="7"/>
  <rect class="share-one" x="17" y="97" width="7" height="7"/>
  <text class="fig-note" x="32" y="106">both 1</text>
  <rect class="share-zero" x="8" y="123" width="7" height="7"/>
  <rect class="share-zero" x="17" y="123" width="7" height="7"/>
  <text class="fig-note" x="32" y="132">both 0</text>
  <text class="fig-note" x="140" y="106" text-anchor="middle">alike</text>
  <text class="fig-note" x="240" y="106" text-anchor="middle">alike</text>
  <text class="fig-note" x="140" y="132" text-anchor="middle">alike</text>
  <text class="fig-text share-bad" x="240" y="132" text-anchor="middle">not alike</text>
  <rect class="fig-line fig-focus" x="204.3" y="118" width="71.4" height="20" rx="3"/>
</svg>
```

```html figure=baskets
<svg viewBox="0 0 300 180" role="img" aria-label="Two baskets from a shop of eight items. A holds tea, milk and eggs; B holds tea and jam. The items fall into four groups: both bought, tea, 1; A only, milk and eggs, 2; B only, jam, 1; neither, rice, salt, soap and caviar, 4, outlined. Simple matching spans all eight items: 5 of 8 agree, 0.625. Jaccard spans only the first four, leaving out the neither group: 1 of 4, 0.25.">
  <text class="fig-note" x="38" y="18" text-anchor="middle">tea</text>
  <text class="fig-note" x="70" y="18" text-anchor="middle">milk</text>
  <text class="fig-note" x="102" y="18" text-anchor="middle">eggs</text>
  <text class="fig-note" x="134" y="18" text-anchor="middle">jam</text>
  <text class="fig-note" x="166" y="18" text-anchor="middle">rice</text>
  <text class="fig-note" x="198" y="18" text-anchor="middle">salt</text>
  <text class="fig-note" x="230" y="18" text-anchor="middle">soap</text>
  <text class="fig-note" x="268" y="18" text-anchor="middle">caviar</text>
  <rect class="fig-box" x="22" y="26" width="268" height="40"/>
  <path class="fig-line" d="M22 46 H290 M54 26 V66 M118 26 V66 M150 26 V66"/>
  <text class="fig-text" x="8" y="40">A</text>
  <text class="fig-text" x="8" y="60">B</text>
  <text class="fig-text" x="38" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="38" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="70" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="102" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="134" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="166" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="166" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="198" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="198" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="268" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="268" y="60" text-anchor="middle">0</text>
  <rect class="fig-line fig-focus" x="151.5" y="27.5" width="137" height="37" rx="3"/>
  <path class="fig-line" d="M25 72 V76 H51 V72"/>
  <text class="fig-note" x="38" y="90" text-anchor="middle">both</text>
  <text class="fig-text" x="38" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M57 72 V76 H115 V72"/>
  <text class="fig-note" x="86" y="90" text-anchor="middle">A only</text>
  <text class="fig-text" x="86" y="106" text-anchor="middle">2</text>
  <path class="fig-line" d="M121 72 V76 H147 V72"/>
  <text class="fig-note" x="134" y="90" text-anchor="middle">B only</text>
  <text class="fig-text" x="134" y="106" text-anchor="middle">1</text>
  <path class="fig-line" d="M153 72 V76 H287 V72"/>
  <text class="fig-note" x="220" y="90" text-anchor="middle">neither</text>
  <text class="fig-text" x="220" y="106" text-anchor="middle">4</text>
  <path class="fig-line" d="M22 116 V124 M22 120 H290 M290 116 V124"/>
  <text class="fig-note" x="22" y="138">simple matching: 5 / 8 = <tspan class="fig-text">0.625</tspan></text>
  <path class="fig-line" d="M22 150 V158 M22 154 H150 M150 150 V158"/>
  <text class="fig-note" x="22" y="172">Jaccard: 1 / 4 = <tspan class="fig-text">0.25</tspan></text>
</svg>
```

```html figure=bigshop
<svg viewBox="0 0 300 150" role="img" aria-label="Bars on a scale from 0 to 1 for the same two baskets. In a shop of 8 items, simple matching is 0.625 and Jaccard 0.25. In a shop of 2,000 items, simple matching is 0.9985, highlighted, almost 1, and Jaccard is still 0.25.">
  <style>.bigshop-bar { fill: var(--muted); fill-opacity: 0.5; } .bigshop-focus { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">8 items</text>
  <text class="fig-note" x="8" y="34">simple matching</text>
  <rect class="bigshop-bar" x="116" y="25" width="81.25" height="10" data-value="0.625" data-dim="w"/>
  <text class="fig-note" x="201.25" y="34">0.625</text>
  <text class="fig-note" x="8" y="52">Jaccard</text>
  <rect class="bigshop-bar" x="116" y="43" width="32.5" height="10" data-value="0.25" data-dim="w"/>
  <text class="fig-note" x="152.5" y="52">0.25</text>
  <text class="fig-text" x="8" y="78">2,000 items</text>
  <text class="fig-note" x="8" y="96">simple matching</text>
  <rect class="bigshop-focus" x="116" y="87" width="129.81" height="10" data-value="0.9985" data-dim="w"/>
  <text class="fig-text" x="249.81" y="96">0.9985</text>
  <text class="fig-note" x="8" y="114">Jaccard</text>
  <rect class="bigshop-bar" x="116" y="105" width="32.5" height="10" data-value="0.25" data-dim="w"/>
  <text class="fig-note" x="152.5" y="114">0.25</text>
  <path class="fig-line" d="M116 126 H246 M116 122 V130 M181 122 V130 M246 122 V130"/>
  <text class="fig-note" x="116" y="142" text-anchor="middle">0</text>
  <text class="fig-note" x="181" y="142" text-anchor="middle">0.5</text>
  <text class="fig-note" x="246" y="142" text-anchor="middle">1</text>
</svg>
```

```html figure=twobanks
<svg viewBox="0 0 300 104" role="img" aria-label="The column multiple accounts in two banks, 20 customers each, a filled square for a customer with several accounts. Bank 1: 3 of 20 say yes, so the attribute is asymmetric. Bank 2: 10 of 20 say yes, so it is symmetric.">
  <style>.twobanks-one { fill: var(--fg); } .twobanks-zero { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="14">filled: several accounts</text>
  <text class="fig-note" x="8" y="40">Bank 1</text>
  <rect class="twobanks-zero" x="64" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="75" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="86" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="97" y="26" width="8" height="8"/>
  <rect class="twobanks-one" x="108" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="119" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="130" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="141" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="152" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="163" y="26" width="8" height="8"/>
  <rect class="twobanks-zero" x="64" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="75" y="37" width="8" height="8"/>
  <rect class="twobanks-one" x="86" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="97" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="108" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="119" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="130" y="37" width="8" height="8"/>
  <rect class="twobanks-one" x="141" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="152" y="37" width="8" height="8"/>
  <rect class="twobanks-zero" x="163" y="37" width="8" height="8"/>
  <text class="fig-text" x="188" y="36">asymmetric</text>
  <text class="fig-note" x="188" y="50">yes: 3 of 20</text>
  <text class="fig-note" x="8" y="84">Bank 2</text>
  <rect class="twobanks-one" x="64" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="75" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="86" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="97" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="108" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="119" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="130" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="141" y="70" width="8" height="8"/>
  <rect class="twobanks-zero" x="152" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="163" y="70" width="8" height="8"/>
  <rect class="twobanks-one" x="64" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="75" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="86" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="97" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="108" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="119" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="130" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="141" y="81" width="8" height="8"/>
  <rect class="twobanks-one" x="152" y="81" width="8" height="8"/>
  <rect class="twobanks-zero" x="163" y="81" width="8" height="8"/>
  <text class="fig-text" x="188" y="80">symmetric</text>
  <text class="fig-note" x="188" y="94">yes: 10 of 20</text>
</svg>
```

```html figure=codes
<svg viewBox="0 0 300 104" role="img" aria-label="Eye colours coded on a number line: blue is 1, black is 2 and brown is 3. The distance from blue to black is 1, highlighted, and from blue to brown is 2, so the codes put blue nearer black than brown.">
  <style>.fig-text.codes-bad { fill: var(--accent); }</style>
  <path class="fig-line" d="M30 40 H270 M60 35 V45 M150 35 V45 M240 35 V45"/>
  <text class="fig-text" x="60" y="28" text-anchor="middle">blue = 1</text>
  <text class="fig-text" x="150" y="28" text-anchor="middle">black = 2</text>
  <text class="fig-text" x="240" y="28" text-anchor="middle">brown = 3</text>
  <path class="fig-line fig-focus" d="M60 50 V58 M60 54 H150 M150 50 V58"/>
  <text class="fig-text codes-bad" x="105" y="70" text-anchor="middle">distance 1</text>
  <path class="fig-line" d="M60 76 V84 M60 80 H240 M240 76 V84"/>
  <text class="fig-note" x="150" y="96" text-anchor="middle">distance 2</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 160" role="img" aria-label="A grid of two rows, discrete and continuous, and two columns, interval with an agreed zero and ratio with a true zero. Every cell has an example: discrete interval, calendar year; discrete ratio, children and tickets sold; continuous interval, temperature in degrees Celsius; continuous ratio, height, weight and elapsed time.">
  <text class="fig-text" x="134" y="18" text-anchor="middle">Interval</text>
  <text class="fig-text" x="242" y="18" text-anchor="middle">Ratio</text>
  <text class="fig-note" x="134" y="32" text-anchor="middle">agreed zero</text>
  <text class="fig-note" x="242" y="32" text-anchor="middle">true zero</text>
  <text class="fig-text" x="8" y="70">Discrete</text>
  <rect class="fig-box" x="84" y="40" width="100" height="52" rx="4"/>
  <text class="fig-note" x="134" y="70" text-anchor="middle">calendar year</text>
  <rect class="fig-box" x="192" y="40" width="100" height="52" rx="4"/>
  <text class="fig-note" x="242" y="63" text-anchor="middle">children</text>
  <text class="fig-note" x="242" y="77" text-anchor="middle">tickets sold</text>
  <text class="fig-text" x="8" y="130">Continuous</text>
  <rect class="fig-box" x="84" y="100" width="100" height="52" rx="4"/>
  <text class="fig-note" x="134" y="123" text-anchor="middle">temperature</text>
  <text class="fig-note" x="134" y="137" text-anchor="middle">in °C</text>
  <rect class="fig-box" x="192" y="100" width="100" height="52" rx="4"/>
  <text class="fig-note" x="242" y="116" text-anchor="middle">height</text>
  <text class="fig-note" x="242" y="130" text-anchor="middle">weight</text>
  <text class="fig-note" x="242" y="144" text-anchor="middle">elapsed time</text>
</svg>
```

```html figure=bank
<svg viewBox="0 0 300 216" role="img" aria-label="A bank table of three customers, C1, C2 and C3, listed column by column with each column's type under its name. Customer: C1, C2, C3; nominal, it only names the row. Service rating: 5, 2, 9; discrete and ordinal. Priority customer: yes, no, no; binary, asymmetric if priority customers are few. Card type: Platinum, Gold, Gold; ordinal. Credit score: 7.5, 8.2, 7; continuous, interval at most. Multiple accounts: yes, no, yes; binary, symmetric or asymmetric depending on the customers.">
  <style>.bank-one { fill: var(--fg); } .bank-zero { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="20">Customer</text>
  <text class="fig-text" x="8" y="34">nominal; only names the row</text>
  <text class="fig-note" x="166" y="20" text-anchor="middle">C1</text>
  <text class="fig-note" x="216" y="20" text-anchor="middle">C2</text>
  <text class="fig-note" x="266" y="20" text-anchor="middle">C3</text>
  <path class="fig-line" d="M8 42 H292"/>
  <text class="fig-note" x="8" y="54">Service rating</text>
  <text class="fig-text" x="8" y="68">discrete; ordinal</text>
  <text class="fig-note" x="166" y="54" text-anchor="middle">5</text>
  <text class="fig-note" x="216" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="266" y="54" text-anchor="middle">9</text>
  <path class="fig-line" d="M8 76 H292"/>
  <text class="fig-note" x="8" y="88">Priority customer</text>
  <text class="fig-text" x="8" y="102">binary; asymmetric if few</text>
  <rect class="bank-one" x="162" y="80" width="8" height="8"/>
  <rect class="bank-zero" x="212" y="80" width="8" height="8"/>
  <rect class="bank-zero" x="262" y="80" width="8" height="8"/>
  <path class="fig-line" d="M8 110 H292"/>
  <text class="fig-note" x="8" y="122">Card type</text>
  <text class="fig-text" x="8" y="136">ordinal</text>
  <text class="fig-note" x="166" y="122"><tspan x="166" text-anchor="middle">Platinum</tspan><tspan x="216" text-anchor="middle">Gold</tspan><tspan x="266" text-anchor="middle">Gold</tspan></text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="156">Credit score</text>
  <text class="fig-text" x="8" y="170">continuous; interval at most</text>
  <text class="fig-note" x="166" y="156" text-anchor="middle">7.5</text>
  <text class="fig-note" x="216" y="156" text-anchor="middle">8.2</text>
  <text class="fig-note" x="266" y="156" text-anchor="middle">7</text>
  <path class="fig-line" d="M8 178 H292"/>
  <text class="fig-note" x="8" y="190">Multiple accounts</text>
  <text class="fig-text" x="8" y="204">binary; depends on customers</text>
  <rect class="bank-one" x="162" y="182" width="8" height="8"/>
  <rect class="bank-zero" x="212" y="182" width="8" height="8"/>
  <rect class="bank-one" x="262" y="182" width="8" height="8"/>
</svg>
```
