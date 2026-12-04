---
title: "[Draft] Types of attribute"
date: 2026-10-31
description: "A column can hold names, ranks or amounts. Its type decides which comparisons, averages and distances mean something for that column."
---

A shop records each customer's zip code and the amount the customer spent, and both columns hold digits. Work out the mean of each column before looking at the last row.

```figure
zipcode
The mean amount spent, 450 rupees, is an amount. The mean zip code, 560017.5, outlined, means nothing.
```

Each column is an **attribute**: one property recorded for every row, such as a student's Maths mark or a customer's card type. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) introduces it under its other name, feature. An attribute holds the names of groups, ranks or amounts, and that kind of value is its **type**. The type decides whether two values can be put in order, subtracted or divided, which average means something, and how the distance between two rows is measured.

The type cannot be read off the stored values, as the zip codes show. A learning algorithm sees only numbers and does arithmetic on them, so a person has to know each column's type and prepare the column to suit it.

```figure
types
The types form a small tree. A quantitative attribute is described twice: as discrete or continuous by the values it can take, and as interval or ratio by what its zero means. A categorical attribute is always discrete, so that split is drawn only under quantitative. A binary attribute has two values; it is discrete, and usually treated like a nominal one.
```

## Categorical attributes: nominal and ordinal

A **categorical** attribute (also called qualitative) takes values that name a group, or category. They can be stored as words or as numbers, and a number then only names the group.

```figure
order
Eye colours have no line to be placed on. Shirt sizes have an order, but the gaps between them are not measured: the step from S to M need not equal the step from L to XL.
```

A **nominal** attribute has no order between its values: two values can only be the same or different. Eye colour is nominal, and so are ID numbers and zip codes, although they are written in digits: a larger zip code says nothing about the place. A database designer stores a zip code as text for that reason: its digits are names, not amounts.

An **ordinal** attribute has a meaningful order, as shirt sizes do. Grades (A, B, C), height recorded as short, medium or tall, and potato chips rated for taste from 1 to 10 are ordinal too, and a taste rating of 8 is not twice as good as a 4. To tell the two apart, ask whether "greater than" and "less than" mean something between the values: if they do, the attribute is ordinal, and if not, nominal.

A Java enum shows the difference: Java compares any two constants by the order they were declared in, and the result means something only when that order is real.

```java
enum EyeColour { BLUE, BLACK, BROWN }  // nominal: the order is arbitrary
enum ShirtSize { S, M, L, XL }         // ordinal: declared smallest first

boolean a = ShirtSize.M.compareTo(ShirtSize.XL) < 0;       // true: M is smaller
boolean b = EyeColour.BLUE.compareTo(EyeColour.BROWN) < 0; // true, and meaningless
int gap = ShirtSize.XL.ordinal() - ShirtSize.S.ordinal();  // 3, which is not a size
```

Here `ordinal()` gives a constant's position in the declaration, counting from 0, so the 3 says only that XL is declared three places after S. The compiler cannot tell which comparison means something; only the person who declared the enums knows, and the same holds for the columns of a table.

## Quantitative attributes: discrete and continuous

A **quantitative** attribute (also called numeric) holds numbers that measure an amount: a count, a length, a sum of money. Arithmetic on these numbers can mean something, which separates them from categorical values written in digits. Quantitative attributes are divided in two ways, and the first is by the values they can take.

```figure
values
The accent marks the values each attribute can take: separate values with nothing between them and no largest one, or every value along the line.
```

A **discrete** attribute takes separate values that can be counted out one by one: the number of children in a family, tickets sold in a day, medals won by a country. It needs no largest value: the visits a customer makes in a month, 0, 1, 2 and so on, are discrete. Discrete values are usually stored as integers.

A **continuous** attribute can take any value in a range: temperature, height, weight. A height stored to the nearest centimetre is still continuous, because the rounding comes from the measuring. Continuous values are usually stored as floating-point numbers, a `double` in Java.

A categorical attribute is always discrete, since eye colour, for example, has a few separate values. Both kinds occur only among quantitative attributes, which is why the tree splits only those.

## Interval and ratio: what zero means

The second way of dividing quantitative attributes is by what their zero means. That decides whether one value can be called twice another.

```figure
zero
On the Celsius scale zero is a point partway along, and colder temperatures go below it. On the rupee scale zero means no money, and the bar for 100 is twice the bar for 50.
```

An **interval** attribute has a zero that is an agreed point on the scale, and not the absence of the thing measured: 0 °C is the temperature at which water freezes, chosen for convenience. Differences are real amounts, since 10 °C to 20 °C is 10 degrees, the same as 20 °C to 30 °C. Ratios mean nothing. Decide whether 20 °C is twice as hot as 10 °C before looking at the next figure.

```figure
kelvin
Measured from absolute zero, the bars for 10 °C and 20 °C are almost the same length. Their highlighted tips past the 0 °C line are the differences from 0 °C, 10 and 20 degrees: real amounts, one twice the other. The same two temperatures give a different ratio on each scale.
```

**Absolute zero** is the lowest temperature there can be. The kelvin scale (K) measures from it in steps the size of one degree Celsius, so 0 °C is 273.15 K. The 2 from dividing the Celsius readings comes only from where that scale put its zero. The Fahrenheit scale (°F) is interval too, with its zero somewhere else, and gives 1.36. A ratio that changes from scale to scale is not a fact about the temperatures.

Calendar dates and IQ scores are interval too. The 30th of a month is not twice the 15th, because both are points in time counted from an agreed start. An IQ of 140 is not twice an IQ of 70, because an IQ of 0 would not mean no intelligence.

A **ratio** attribute has a true zero, which means none of the thing measured, so ratios mean something as well as differences. Money, temperature in kelvin, length, weight, counts and elapsed time, such as the time taken to run a race, are ratio. A ratio stays the same when the unit changes: in paise, 50 and 100 rupees are 5,000 and 10,000, and one is still half the other. The quick test is that zero means none and "twice as much" makes sense.

The difference between two interval values is a ratio quantity: the time between two dates is elapsed time, so 30 days is twice 15 days, and a rise of 20 degrees is twice a rise of 10. The two ways of dividing quantitative attributes are independent of each other.

```figure
grid
Every combination of the two ways occurs. Number of children and tickets sold are discrete and ratio; calendar year is discrete and interval.
```

## What each type allows

```figure
levels
Each level allows everything the level above it allows, and one thing more: the new block. The average that makes sense grows in the same way, and ratio adds no new average.
```

For eye colour the only sensible summary is the most common colour, the **mode**. Shirt sizes can also be sorted and the middle one taken, the **median**: of five customers who wear S, M, M, L and XL, the median size is M. The **mean**, the sum of the values divided by how many there are, needs differences that are real amounts, so it starts at the interval level: the mean of 10 °C and 20 °C is 15 °C.

## Binary attributes: symmetric and asymmetric

A **binary** attribute has exactly two values, usually stored as 0 and 1: yes or no, true or false, present or absent. It is a special case of a discrete attribute, usually treated as categorical, like a nominal attribute with two values; in Java it would be a `boolean`. Its two kinds differ in what a shared value says about two rows.

```figure
share
Which matches count decides the kind: in a symmetric attribute two rows that share either value are alike, and in an asymmetric one only a shared 1 counts. A rare 1, as for caviar, is the usual sign of an asymmetric attribute.
```

A binary attribute is **symmetric** when a match on either value counts equally as likeness, so which value is coded 0 makes no difference. Gender, on a form that records one of two values, is an example, and the usual sign is that both values are common.

It is **asymmetric** when only matches on one value count. By convention that value is coded 1; it is usually the rarer one, and it often records that something is present or happened. Two baskets that both hold caviar share an unusual purchase, but almost every basket lacks caviar, so two baskets are not alike because both lack it. Two people who both tested negative for a rare disease are not alike because of it either. Asymmetric is sometimes put as "one value is more important": rows that share it have something in common. That says nothing about 1 being greater than 0.

The two kinds need different ways of comparing rows. A shop sells eight items; basket A holds tea, milk and eggs, and basket B holds tea and jam. Count the items on which the two baskets agree before looking at the figure.

```figure
baskets
Each item falls into one of four groups, by what the two baskets did. The lines with end ticks span the items each measure counts: simple matching all eight, the outlined neither group included, and Jaccard only the first four.
```

The four counts are written $m_{11}$ (both), $m_{10}$ (A only), $m_{01}$ (B only) and $m_{00}$ (neither): the first digit is basket A's value and the second is basket B's. **Simple matching** is the share of items on which the baskets agree. **Jaccard similarity** is the share of the items in either basket that are in both.

$$
\begin{aligned}
\text{simple matching} &= \frac{m_{11} + m_{00}}{m_{11} + m_{10} + m_{01} + m_{00}} \\[6pt]
\text{Jaccard} &= \frac{m_{11}}{m_{11} + m_{10} + m_{01}}
\end{aligned}
$$

```figure
bigshop
The same two baskets in a shop of 8 items and in a shop of 2,000. Simple matching climbs to almost 1; Jaccard stays at 0.25.
```

In the shop of 2,000 items the baskets still share only tea, but they agree on 1,996 items that neither bought, so simple matching becomes $(1 + 1996) / 2000 = 0.9985$, and any two small baskets would look almost the same. Simple matching suits symmetric attributes, where a shared 0 is as much an agreement as a shared 1. Asymmetric attributes need a measure that leaves out shared zeros, such as Jaccard similarity. A table of baskets is mostly zeros: [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) calls such data sparse, and shows how a shop's sales become a table like this.

Symmetry and order are separate properties. Order asks whether one value is more than the other; symmetry asks whether two rows that share a value are alike because of it. A pass or fail result has an order, and when both results are common it is symmetric: two students who both failed are as much alike as two who both passed. So an order does not make a binary attribute asymmetric, and an asymmetric binary attribute is not a kind of ordinal attribute.

## Reading a real table

A table with one row per person or thing and one column per property is **relational data**, also called object data: the kind kept in a relational database and drawn in an entity relationship (ER) model. Each row is an entity, one of the names for a row that [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) lists. Below, a bank's table of three customers is listed column by column, as a database lists its columns. Give each column a type before reading the line under its name.

```figure
bank
Each column with its values for C1, C2 and C3, and its type in the line beneath. A filled square is a yes.
```

The Customer column holds IDs, so it is nominal. A model leaves it out, because like the Student column in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) it only names the row, and a model can learn nothing from it about a customer.

Service rating takes whole numbers, so it is discrete. It is ordinal like the taste rating: a 9 is better than a 5, but nothing says the step from 5 to 6 equals the step from 8 to 9. Ratings are often averaged in practice, and an average assumes that the steps are equal.

Card type is ordinal, because card tiers are ranked and Platinum is above Gold. A column holding the card network, such as Visa or RuPay, would be nominal.

Credit score is continuous: a stored 7.5 is a rounded value. A score of 0 would not mean no creditworthiness, and 8 is not twice as creditworthy as 4, so it is not ratio, and at most it is interval.

Priority customer is binary and can be treated as nominal, but the bank ranks its priority customers above the others, so calling it ordinal is fair too. Separately, if priority customers are few, only a shared "yes" counts as likeness, and it is asymmetric: the two labels describe the separate properties of order and symmetry.

```figure
twobanks
Multiple accounts in two banks. Where few customers hold several accounts, only a shared yes makes two of them alike, so the column is asymmetric. Where about half do, a shared no says as much as a shared yes, and it is symmetric. Rarity is the usual sign of asymmetry; what defines it is which matches count as likeness.
```

Whether multiple accounts is symmetric depends on the customers, because rarity is the usual sign of an asymmetric attribute. So the type of a binary column can depend on the data, as well as on what the column records.

Any of these columns could be the label, the column a model is trained to give, and the label's type decides the kind of problem ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)): a categorical label, such as priority customer, makes it classification, and a quantitative one, such as credit score, makes it regression.

## Why a learning algorithm needs the type

Many learning algorithms take only numbers and do arithmetic on them, so each type needs its own preparation for the arithmetic to mean something. Euclidean distance, the straight-line distance between two rows treated as points, subtracts the rows' values column by column. That works for interval and ratio attributes, where a difference is an amount. Suppose eye colour is stored as blue = 1, black = 2 and brown = 3, and find the colour nearest to blue by these numbers.

```figure
codes
Each line with end ticks is the distance between two codes. Subtracting the codes puts blue nearer to black than to brown, but the codes are only names, so the distances mean nothing.
```

[Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) notes the same for zip codes. A later week shows how columns like these are turned into numbers that a learning algorithm can use.

## What to remember

- A type cannot be read off the stored values: digits can be names.
- Nominal: no order (eye colour, zip code). Ordinal: an order, but unmeasured gaps (shirt size, ratings).
- Discrete: separate values that can be counted (children). Continuous: any value in a range (height).
- Interval: an agreed zero, so differences mean something and ratios do not (°C, dates, IQ). Ratio: a true zero, so "twice as much" makes sense (rupees, kelvin, length, counts).
- Each level adds one thing: order, then difference, then ratio. The mode works from nominal up, the median from ordinal, the mean from interval.
- Symmetric binary: a match on either value counts as likeness. Asymmetric: only a shared 1, usually the rarer value, counts, so rows are compared with Jaccard similarity. Order and symmetry are separate: an asymmetric attribute is not ordinal.

## Test yourself

1. Give the type of each attribute: a zip code; the number of rooms in a house; the time taken to run 100 metres; satisfaction recorded as unhappy, neutral or happy; year of birth.
2. A table codes three cities as 1, 2 and 3, and a report gives the average city as 2.1. What is wrong?
3. Yesterday's high was 15 °C and today's is 30 °C. Was today twice as hot? What can be said correctly?
4. Two patients are tested for 50 rare conditions. Patient P tests positive for conditions 3 and 17, patient Q for conditions 17 and 40, and every other result is negative. Work out the simple matching and the Jaccard similarity. Which one describes how alike the two patients are?
5. A bank trains a model to give each customer's credit score from the other columns of its table. Is that classification or regression, and which column of the table would make it the other kind?
6. Draw the four levels from memory: for each, what it allows that the level before does not, and the average that first makes sense there.

> **Answers.**
>
> 1. Zip code: nominal (and discrete), because its digits are not an amount. Number of rooms: discrete and ratio, since 0 rooms means none and 4 rooms is twice 2. Time to run 100 metres: continuous and ratio. Satisfaction: ordinal. Year of birth: discrete and interval, because year numbers count from an agreed start. Age, the time between two dates, is ratio.
> 2. The city codes are names, so the attribute is nominal and an average of the codes means nothing. The most common city, the mode, is a summary that works.
> 3. No. Celsius is an interval scale, so the ratio $30 / 15 = 2$ means nothing. Measured from absolute zero, the temperatures are 288.15 K and 303.15 K, and $303.15 / 288.15 \approx 1.05$. What can be said is that today was 15 degrees warmer, because differences are real amounts on an interval scale.
> 4. Both positive: condition 17, so $m_{11} = 1$. P only: condition 3, so $m_{10} = 1$. Q only: condition 40, so $m_{01} = 1$. Both negative: the other 47, so $m_{00} = 47$. Simple matching is $(1 + 47) / 50 = 0.96$, and Jaccard is $1 / 3 \approx 0.33$. A test result is asymmetric: two negative results do not make the patients alike. So Jaccard describes them, and simple matching makes them look far more alike than they are.
> 5. Regression, because a credit score is a number. A categorical label, such as priority customer, would make it classification.
> 6. Nominal: same or different, the mode. Ordinal: more or less, the median. Interval: how much more, the mean. Ratio: twice as much, no new average.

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
