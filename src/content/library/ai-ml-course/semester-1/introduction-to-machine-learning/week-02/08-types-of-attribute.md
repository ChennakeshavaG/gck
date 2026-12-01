---
title: "[Draft] Types of attribute"
date: 2026-10-31
description: "A column can hold names, ranks or amounts. Its type decides which comparisons, averages and distances mean something for that column."
---

An attribute is one column of a data table: one property recorded for every row, such as a student's Maths mark or a customer's card type. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) introduces it, with its other name, feature. Attributes hold different kinds of value. Some hold the names of groups, some hold ranks, and some hold amounts. The kind of value is the attribute's **type**. It decides what can be done with the column: whether two values can be put in order, subtracted or divided, which kind of average means something, and how the distance between two rows should be measured.

The type cannot be read off the stored values. A zip code is written in digits, but the sum or the average of two zip codes is a number that means nothing. A learning algorithm sees only the numbers it is given and does arithmetic on them, so a person has to know the type of each column and prepare the column to suit it.

The types form a small tree.

```figure
types
Categorical attributes are nominal or ordinal. A quantitative attribute is described twice: as discrete or continuous by the values it can take, and as interval or ratio by what its zero means.
```

## Categorical attributes: nominal and ordinal

A **categorical** attribute (also called qualitative) takes values that name a group, or category. Eye colour is categorical: its values are blue, black, brown and so on. A categorical value can be stored as a word or as a number. When it is stored as a number, the number only names the group.

A **nominal** attribute is categorical with no order between its values. The only question that can be asked of two values is whether they are the same. Eye colour is nominal: blue is not more than brown, and no "greater than" or "less than" sign can be put between them. ID numbers and zip codes are nominal too, although they are written in digits: one zip code being larger than another says nothing about the two places. A database designer stores a zip code as text for the same reason, since nobody adds or averages zip codes.

An **ordinal** attribute is categorical with a meaningful order between its values. Shirt size is ordinal: small is less than medium, medium is less than large, and large is less than extra large. Other examples are grades (A, B, C), height recorded as short, medium or tall, and a ranking such as the taste of potato chips on a scale of 1 to 10. The order means something, but the gaps between values are not measured. The step from small to medium need not be the same size as the step from large to extra large, and a taste rating of 8 is not twice as good as a rating of 4.

The test that tells nominal from ordinal is whether "greater than" and "less than" mean something between the values. If they do, the attribute is ordinal. If they do not, it is nominal.

A Java enum shows the same difference. Java lets you compare any two constants of an enum, by the order in which they were declared, but the comparison means something only when that order is real:

```java
enum EyeColour { BLUE, BLACK, BROWN }  // nominal: the order is arbitrary
enum ShirtSize { S, M, L, XL }         // ordinal: declared smallest first

boolean a = ShirtSize.M.compareTo(ShirtSize.XL) < 0;       // true: M is smaller
boolean b = EyeColour.BLUE.compareTo(EyeColour.BROWN) < 0; // true, and meaningless
int gap = ShirtSize.XL.ordinal() - ShirtSize.S.ordinal();  // 3, which is not a size
```

The compiler cannot tell which of the two comparisons means something; only the person who declared the enums knows. The same holds for the columns of a data table.

## Quantitative attributes: discrete and continuous

A **quantitative** attribute (also called numeric) takes numbers that measure an amount: a count, a length, a sum of money. Arithmetic on these numbers can mean something, and that is what separates them from a categorical attribute written in digits. Quantitative attributes are divided in two ways. The first is by the values they can take.

A **discrete** attribute takes separate values that can be counted out one by one, with nothing in between: the number of children in a family, tickets sold in a day, medals won by a country. There is no family with 2.5 children. Countable does not require a largest value. The number of visits a customer makes in a month has no fixed maximum, and it is still discrete, because its values are 0, 1, 2, 3 and so on. Discrete attributes are usually stored as integers.

A **continuous** attribute can take any value in a range, including every value between two others: temperature, height, weight. In practice a continuous value is measured and stored to a fixed number of digits, so a height may be recorded to the nearest centimetre. It is still continuous: the rounding comes from the measuring, and the height itself could have been any value in between. Continuous attributes are usually stored as floating-point numbers, a `double` in Java.

The word discrete describes categorical attributes too. Eye colour has a small set of separate values, so it is discrete. A categorical attribute is always discrete, which is why the split into discrete and continuous is drawn under quantitative attributes only: that is where both kinds occur.

## Interval and ratio: what zero means

The second way to divide quantitative attributes is by what their zero means. That decides whether one value can be called twice another.

An **interval** attribute has a zero that is an agreed point on the scale, and not the absence of the thing measured. Differences between values are real amounts, but ratios mean nothing. Temperature in degrees Celsius (°C) is interval. 0 °C is the temperature at which water freezes, a point chosen for convenience. It does not mean there is no temperature, and colder temperatures go below it. The difference between 10 °C and 20 °C is 10 degrees, the same as the difference between 20 °C and 30 °C, so differences can be used. But 20 °C is not twice as hot as 10 °C.

Measured from absolute zero, the lowest temperature there can be, the two temperatures are nearly equal. The kelvin scale measures from there. One kelvin (K) is the same size as one degree Celsius, and 0 °C is 273.15 K, so the ratio of the two temperatures in kelvin is:

$$
\frac{20 + 273.15}{10 + 273.15} = \frac{293.15}{283.15} \approx 1.035
$$

The 2 that comes from dividing the Celsius readings depends only on where the Celsius scale put its zero. On the Fahrenheit scale the same two temperatures are 50 °F and 68 °F, and the ratio of those readings is 1.36. A ratio that changes when the same temperatures are written on another scale, with another zero, is not a fact about the temperatures.

```figure
kelvin
Each bar is a temperature measured from absolute zero. The highlighted end of each bar is its Celsius reading: 10 and 20, one twice the other. The whole bars, about 283 K and 293 K, are almost the same length.
```

Calendar dates and IQ scores are interval too. The difference between two dates is a real amount of time, but the 30th of a month is not twice the 15th: both are points in time, numbered from an agreed start. An IQ of 140 is not twice the intelligence of an IQ of 70, because an IQ of 0 would not mean no intelligence.

A **ratio** attribute has a true zero, which means none of the thing measured. Both differences and ratios mean something. Money is ratio: 0 rupees is no money, and 50 rupees is half of 100 rupees. Temperature in kelvin is ratio, and so are length, weight, counts and elapsed time, such as the time taken to run a race. A ratio stays the same when the unit changes: in paise the same two sums are 5,000 and 10,000, and one is still half of the other. This gives a quick test for a ratio attribute: zero means none, and "twice as much" makes sense.

The difference between two interval values is itself a ratio quantity. Dates are interval, but the time between two dates is elapsed time, and 30 days is twice 15 days. Temperatures in Celsius are interval, but a rise of 20 degrees is twice a rise of 10 degrees.

The two ways of dividing quantitative attributes are independent of each other, and every combination occurs:

|  | Interval: zero is an agreed point | Ratio: zero means none |
| --- | --- | --- |
| Discrete | calendar year | number of children, tickets sold |
| Continuous | temperature in °C | height, weight, elapsed time |

## What each type allows

Nominal, ordinal, interval and ratio form four levels. Each level allows everything the level before it allows, and one thing more:

| Type | What the values allow | Average that makes sense |
| --- | --- | --- |
| Nominal | same or different | the most common value |
| Ordinal | also an order: more or less | also the middle value |
| Interval | also differences: how much more | also the mean |
| Ratio | also ratios: twice as much | the same as interval |

The average that makes sense depends on the level. For eye colour, the only sensible summary is the most common colour, called the **mode**. Shirt sizes can also be sorted and the middle one taken, called the **median**: of five customers who wear S, M, M, L and XL, the median size is M. The **mean**, the sum of the values divided by how many there are, needs differences that are real amounts, so it starts at the interval level: the mean of 10 °C and 20 °C is 15 °C.

## Binary attributes: symmetric and asymmetric

A **binary** attribute has exactly two values, usually stored as 0 and 1: yes or no, true or false, present or absent. It is a special case of a discrete attribute, and it is usually treated as categorical, like a nominal attribute with two values. In Java it would be a `boolean`. Binary attributes come in two kinds, which differ in what a shared value says about two rows.

A binary attribute is **symmetric** when a match on either value counts equally as likeness between rows. Neither value is special, and which one is coded 0 makes no difference. Gender, on a form that records one of two values, is an example: coding female as 0 and male as 1, or the other way round, changes nothing, and two people who share either value are alike in that respect. The usual sign of a symmetric attribute is that both values are common.

A binary attribute is **asymmetric** when only matches on one value count as likeness between rows. That value is by convention coded 1, and it is usually the rarer one; it often records that something is present or happened. Whether a shopping basket holds caviar is asymmetric. Two baskets that both hold caviar have something real in common, since both shoppers bought an unusual item. Two baskets that both lack caviar have nothing in common because of it, since almost every basket lacks caviar. A test for a rare disease is asymmetric in the same way: a positive result says something, and two people who both tested negative are not alike because of it.

Asymmetric is sometimes put as "one value is more important than the other". Important here means that two rows sharing that value have something in common, while two rows sharing the other value do not. It says nothing about 1 being greater than 0.

The two kinds need different ways of comparing rows. Take a shop that sells eight items, and two baskets, A and B:

| Basket | Bread | Milk | Eggs | Butter | Rice | Tea | Soap | Caviar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| B | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

Sort the items into four groups and count each: bought by both (bread, so $m_{11} = 1$), bought by A only (milk and eggs, $m_{10} = 2$), bought by B only (butter, $m_{01} = 1$), and bought by neither (rice, tea, soap and caviar, $m_{00} = 4$). In each symbol, the first digit is basket A's value and the second is basket B's.

One way to score how alike the baskets are counts every item on which they agree, whether both bought it or neither did. This is the **simple matching** similarity:

$$
\text{simple matching} = \frac{m_{11} + m_{00}}{m_{11} + m_{10} + m_{01} + m_{00}} = \frac{1 + 4}{8} = 0.625
$$

The other way leaves out the items that neither basket holds, and counts only the items that at least one of them bought. This is the **Jaccard similarity**: the share of the items in either basket that are in both.

$$
\text{Jaccard} = \frac{m_{11}}{m_{11} + m_{10} + m_{01}} = \frac{1}{1 + 2 + 1} = 0.25
$$

Now put the same two baskets in a real shop that sells 2,000 items. They still share only bread, but they now agree on 1,996 items that neither bought. Simple matching becomes $(1 + 1996) / 2000 = 0.9985$, so the two baskets look almost the same, and so would any two small baskets. Jaccard stays at 0.25, because the items that neither basket holds do not enter it.

Simple matching suits symmetric binary attributes, where a shared 0 is as much an agreement as a shared 1. For asymmetric attributes, a measure that leaves out shared zeros, such as Jaccard similarity, is the right one. A table of baskets is mostly zeros: [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) calls such data sparse, and shows how a shop's sales become a table like this.

Symmetry and order are separate properties. Order asks whether one value is more than the other. Symmetry asks whether two rows that share a value are alike because of it. A pass or fail result has an order, since a pass is better than a fail, and when both results are common it is symmetric: two students who both failed are as much alike as two who both passed. So an order does not make a binary attribute asymmetric. In the other direction, asymmetry is defined by which matches count as likeness, and that definition says nothing about order, so an asymmetric binary attribute is not a kind of ordinal attribute.

## Reading a real table

A table with one row per person or thing and one column per property, like the one below, is **relational data**, also called object data: the kind of table kept in a relational database and drawn in an entity relationship (ER) model. Each row is an entity, one of the other names for a row that [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) lists. Here each row is one customer of a bank:

| Customer | Service rating | Priority customer | Card type | Credit score | Multiple accounts |
| --- | --- | --- | --- | --- | --- |
| C1 | 5 | yes | Platinum | 7.5 | yes |
| C2 | 2 | yes | Gold | 8.2 | no |
| C3 | 9 | no | Gold | 7 | yes |

Read column by column, the types are these:

| Column | Type |
| --- | --- |
| Customer | none: it only names the row |
| Service rating | discrete; ordinal |
| Priority customer | binary; asymmetric when priority customers are few |
| Card type | ordinal |
| Credit score | continuous; interval at most |
| Multiple accounts | binary; symmetric or asymmetric depending on the customers |

The Customer column is none of these types, like the Student column in the table of marks in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). A model can learn nothing from it about a customer.

Service rating takes whole numbers, so it is discrete. On the scale from nominal to ratio, a rating is ordinal, like the taste rating of potato chips: a 9 is better than a 5, but nothing says that the step from 5 to 6 equals the step from 8 to 9. Ratings are often averaged in practice, and an average assumes that the steps are equal.

Card type is ordinal: card tiers are ranked, and Platinum is above Gold. A column that held the card network instead, such as Visa or RuPay, would be nominal, since networks have no order.

Credit score is treated as continuous: it can in principle take any value in its range, and a stored 7.5 is that value rounded. A score of 0 would not mean no creditworthiness, and a score of 8 does not mean twice as creditworthy as a score of 4, so a credit score is not ratio. At most it is interval.

Priority customer is binary. Like most binary attributes it can be treated as nominal with two values. Its values also have an order, since the bank ranks its priority customers above the others, so calling it ordinal is fair too. Separately, if priority customers are few, only a shared "yes" counts as likeness, and the attribute is asymmetric: two customers who are both not priority customers are not alike for that reason. The two labels describe the two separate properties, order and symmetry.

Multiple accounts is binary, and whether it is symmetric depends on the customers, because rarity is the usual sign of an asymmetric attribute. If most of them hold a single account, a shared "yes" is what makes two customers alike, and the attribute is treated as asymmetric. In a bank where about half the customers hold several accounts, a shared "no" says as much as a shared "yes", and it is symmetric. The type of a binary column can depend on the data, as well as on what the column records.

Any of these columns could be the label, the column a model is trained to give. The label's type decides the kind of problem: a categorical label, such as priority customer, makes it classification, and a quantitative one, such as credit score, makes it regression. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) introduces the two.

## Why a learning algorithm needs the type

Many learning algorithms take only numbers, and they do arithmetic on them. Each type needs its own preparation so that the arithmetic means something.

Euclidean distance is the straight-line distance between two rows treated as points. It subtracts the two rows' values column by column. That works for interval and ratio attributes, where a difference is an amount. If eye colour were stored as blue = 1, black = 2 and brown = 3, the distance would say that blue is closer to black than to brown, which is false: the numbers were only names, as [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) notes for zip codes. A later week shows how columns like these are turned into numbers that a learning algorithm can use.

## What to remember

- A column's type says what its values mean. It cannot be read off the stored values: digits can be names.
- Categorical attributes name groups. Nominal ones have no order (eye colour, zip code). Ordinal ones have an order, but the gaps are not measured (shirt size, ratings).
- Quantitative attributes measure amounts. Discrete ones take separate values that can be counted (number of children). Continuous ones take any value in a range (height, temperature).
- Interval attributes have equal steps but an agreed zero: differences mean something, ratios do not (°C, dates, IQ). Ratio attributes have a true zero, so "twice as much" makes sense (rupees, kelvin, length, counts).
- Nominal, ordinal, interval and ratio each allow one more thing than the level before: same or different, order, difference, ratio. The mode makes sense from the nominal level up, the median from ordinal, and the mean from interval.
- A binary attribute is symmetric when a match on either value counts as likeness, and asymmetric when only matches on one value count: by convention the 1, and usually the rarer value. Rows that share a 0 on an asymmetric attribute are not alike for that reason, so they are compared with a measure such as Jaccard similarity.
- Order and symmetry are separate properties. An asymmetric binary attribute is not a kind of ordinal attribute.

## Test yourself

1. Give the type of each attribute: a zip code; the number of rooms in a house; the time taken to run 100 metres; satisfaction recorded as unhappy, neutral or happy; year of birth.
2. A table codes three cities as 1, 2 and 3, and a report gives the average city as 2.1. What is wrong?
3. Yesterday's high was 15 °C and today's is 30 °C. Was today twice as hot? What can be said correctly?
4. Two patients are tested for 50 rare conditions. Patient P tests positive for conditions 3 and 17, patient Q for conditions 17 and 40, and every other result is negative. Work out the simple matching and the Jaccard similarity. Which one describes how alike the two patients are?

> **Answers.**
>
> 1. Zip code: nominal (and discrete), because its digits are not an amount. Number of rooms: discrete and ratio, since 0 rooms means none and 4 rooms is twice 2. Time to run 100 metres: continuous and ratio. Satisfaction: ordinal. Year of birth: discrete and interval, because year numbers count from an agreed start. Age, the time between two dates, is ratio.
> 2. The city codes are names, so the attribute is nominal and an average of the codes means nothing. The most common city, the mode, is a summary that works.
> 3. No. Celsius is an interval scale, so the ratio $30 / 15 = 2$ means nothing. Measured from absolute zero, the temperatures are 288.15 K and 303.15 K, and $303.15 / 288.15 \approx 1.05$. What can be said is that today was 15 degrees warmer, because differences are real amounts on an interval scale.
> 4. Both positive: condition 17, so $m_{11} = 1$. P only: condition 3, so $m_{10} = 1$. Q only: condition 40, so $m_{01} = 1$. Both negative: the other 47, so $m_{00} = 47$. Simple matching is $(1 + 47) / 50 = 0.96$, and Jaccard is $1 / 3 \approx 0.33$. A test result is asymmetric: two negative results do not make the patients alike. So Jaccard describes them, and simple matching makes them look far more alike than they are.

## Figures

```html figure=types
<svg viewBox="0 0 360 290" role="img" aria-label="A tree of attribute types. Attribute splits into categorical, whose values are categories, and quantitative, whose values are amounts. Categorical splits into nominal, for example eye colour and zip code, and ordinal, for example shirt size and grades. Quantitative is split two ways. By whether it is counted or measured: discrete, for example number of children, and continuous, for example height and weight. By what zero means: interval, for example degrees Celsius and calendar dates, and ratio, for example kelvin and rupees.">
  <rect class="fig-box" x="6" y="101" width="76" height="28" rx="4"/>
  <text class="fig-text" x="44" y="119" text-anchor="middle">Attribute</text>
  <path class="fig-line" d="M82 115 H91 V39 H100 M91 115 V190 H100"/>
  <rect class="fig-box" x="100" y="25" width="92" height="28" rx="4"/>
  <text class="fig-text" x="146" y="43" text-anchor="middle">Categorical</text>
  <text class="fig-note" x="146" y="67" text-anchor="middle">a category</text>
  <rect class="fig-box" x="100" y="176" width="92" height="28" rx="4"/>
  <text class="fig-text" x="146" y="194" text-anchor="middle">Quantitative</text>
  <text class="fig-note" x="146" y="218" text-anchor="middle">an amount</text>
  <path class="fig-line" d="M192 39 H204 M210 20 H204 V58 H210"/>
  <text class="fig-text" x="214" y="24">Nominal</text>
  <text class="fig-note" x="214" y="38">eye colour, zip code</text>
  <text class="fig-text" x="214" y="62">Ordinal</text>
  <text class="fig-note" x="214" y="76">shirt size, grades</text>
  <path class="fig-line" d="M192 190 H198 V141 H204 M198 190 V239 H204"/>
  <path class="fig-line" d="M210 122 H204 V160 H210 M210 220 H204 V258 H210"/>
  <text class="fig-note" x="214" y="106">counted or measured</text>
  <text class="fig-text" x="214" y="126">Discrete</text>
  <text class="fig-note" x="214" y="140">number of children</text>
  <text class="fig-text" x="214" y="164">Continuous</text>
  <text class="fig-note" x="214" y="178">height, weight</text>
  <text class="fig-note" x="214" y="204">what zero means</text>
  <text class="fig-text" x="214" y="224">Interval</text>
  <text class="fig-note" x="214" y="238">°C, calendar dates</text>
  <text class="fig-text" x="214" y="262">Ratio</text>
  <text class="fig-note" x="214" y="276">kelvin, rupees</text>
</svg>
```

```html figure=kelvin
<svg viewBox="0 0 360 150" role="img" aria-label="Two bars on a kelvin scale from 0 to 300. The bar for 10 degrees Celsius reaches 283 kelvin and the bar for 20 degrees Celsius reaches 293 kelvin, so the two bars are almost the same length. Only the end of each bar, past 0 degrees Celsius at 273 kelvin, is highlighted: 10 units long on the first bar and 20 on the second.">
  <style>
    .kelvin-celsius { fill: var(--accent); }
    .kelvin-dash { stroke-dasharray: 3 3; }
  </style>
  <text class="fig-note" x="297.8" y="18" text-anchor="middle">0 °C = 273 K</text>
  <text class="fig-text" x="10" y="49">10 °C</text>
  <rect class="fig-box" x="52" y="38" width="245.8" height="14"/>
  <rect class="kelvin-celsius" x="297.8" y="38" width="9" height="14"/>
  <text class="fig-note" x="311" y="49">283 K</text>
  <text class="fig-text" x="10" y="79">20 °C</text>
  <rect class="fig-box" x="52" y="68" width="245.8" height="14"/>
  <rect class="kelvin-celsius" x="297.8" y="68" width="18" height="14"/>
  <text class="fig-note" x="320" y="79">293 K</text>
  <path class="fig-line kelvin-dash" d="M297.8 24 V92"/>
  <path class="fig-line" d="M52 104 H322 M52 100 V108 M142 100 V108 M232 100 V108 M322 100 V108"/>
  <text class="fig-note" x="52" y="122" text-anchor="middle">0 K</text>
  <text class="fig-note" x="142" y="122" text-anchor="middle">100</text>
  <text class="fig-note" x="232" y="122" text-anchor="middle">200</text>
  <text class="fig-note" x="322" y="122" text-anchor="middle">300 K</text>
  <text class="fig-note" x="52" y="140" text-anchor="middle">absolute zero</text>
</svg>
```
