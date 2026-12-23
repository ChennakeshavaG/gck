# Facts for "Types of attribute"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, feature, label, model, mean, median already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- feature, attribute, first meeting; Student column that only names the row: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- label, classification, regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- distance between rows as points, zip codes as names: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- names for a row, entity among them: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- sparse data, a shop's sales as a table of 0s and 1s, the next post: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- scaling columns before measuring distance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- encoding, turning categories into numbers a learning algorithm can use: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- the same four levels from the statistics side, with more examples: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- mode: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- median: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- mean: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/

## What problem this solves. Figures `zipcode`, `types`
- shop, two customers. zip codes 560001, 560034. spent 300, 600 rupees. both columns hold digits
- question for the reader, before `zipcode`: the mean of each column?
- `zipcode`: the table with a mean row. spent: 450 rupees, an amount. zip code: 560017.5, outlined, means nothing
- **attribute** = one property recorded for every row: a student's Maths mark, a customer's card type. another name for feature (link)
- **type** of an attribute = the kind of value it holds: names of groups, ranks, or amounts
- the type decides: whether two values can be put in order, subtracted, divided. which average means something. how to measure the distance between two rows
- type cannot be read off the stored values: zip codes look like numbers
- a learning algorithm sees only the numbers, does arithmetic on them. so a person has to know each column's type, prepare the column to suit it
- `types`: tree. attribute splits into categorical (names a group) and quantitative (an amount). categorical: nominal, ordinal. quantitative split twice: by its values into discrete, continuous. by its zero into interval, ratio. below the tree: binary, two values, usually treated like nominal
- statistics side of the same levels (link)

## Categorical: nominal and ordinal. Figure `order`
- **categorical**, also qualitative: values name a group (category). stored as words or as numbers. a number then only names the group
- **nominal**: no order between values. two values only same or different. eye colour, ID numbers, zip codes. a larger zip code is not more of anything. a database designer stores a zip code as text for that reason: digits are names
- **ordinal**: a meaningful order, gaps between values not measured. shirt sizes S, M, L, XL. grades A, B, C. height recorded as short, medium, tall. potato chips rated for taste 1 to 10: an 8 not twice as good as a 4
- `order`: eye colours blue, brown, black with no line to place them on. shirt sizes in order on a line, question mark in each gap: step S to M need not equal step L to XL
- test to tell them apart: do "greater than" and "less than" mean something between the values? yes: ordinal. no: nominal
- Java enum: Java compares any two constants by declaration order. the result means something only when that order is real

```java
enum EyeColour { BLUE, BLACK, BROWN }  // nominal: the order is arbitrary
enum ShirtSize { S, M, L, XL }         // ordinal: declared smallest first

boolean a = ShirtSize.M.compareTo(ShirtSize.XL) < 0;       // true: M is smaller
boolean b = EyeColour.BLUE.compareTo(EyeColour.BROWN) < 0; // true, and meaningless
int gap = ShirtSize.XL.ordinal() - ShirtSize.S.ordinal();  // 3, which is not a size
```

- `ordinal()` = a constant's position in the declaration, counted from 0. the 3: XL declared three places after S, nothing more
- the compiler cannot tell which comparison means something. only the person who declared the enums knows. same for the columns of a table

## Quantitative: discrete and continuous. Figure `values`
- **quantitative**, also numeric: numbers that measure an amount: a count, a length, a sum of money. arithmetic on them can mean something, unlike categorical values written in digits
- divided in two ways. first way: by the values it can take
- **discrete**: separate values that can be listed one by one, nothing between neighbours. children in a family, tickets sold in a day, medals won by a country. no largest value needed: visits in a month 0, 1, 2 and so on. usually stored as integers
- **continuous**: any value in a range. temperature, height, weight. height stored to the nearest centimetre still continuous: the rounding comes from the measuring. usually stored as floating point, a `double` in Java
- `values`: accent marks possible values. children: separate marks 0 to 6, line goes on, no family has 2.5. height: the whole line 170 to 176 cm, 172.4 stored as 172
- categorical attribute: always discrete, because its categories are separate values that can be listed, such as a few eye colours. continuous occurs only among quantitative attributes. so the tree draws the split only there

## Quantitative: interval and ratio. Figures `zero`, `kelvin`, `grid`
- second way: by what its zero means. decides whether one value can be called twice another
- **interval**: zero = an agreed point on the scale, not the absence of the thing. 0 °C = where water freezes, chosen for convenience. colder temperatures lie below it
- differences are real amounts: 10 °C to 20 °C is 10 degrees, same as 20 °C to 30 °C. ratios mean nothing
- `zero`: Celsius scale -20 to 40, zero partway along. rupee scale starts at 0 = no money, bar for 100 twice the bar for 50
- question for the reader, before `kelvin`: is 20 °C twice as hot as 10 °C?
- **absolute zero** = lowest temperature there can be. kelvin scale (K) measures from it, in steps the size of one Celsius degree. 0 °C = 273.15 K
- on three scales: 10 and 20 °C, ratio 2. 50 and 68 °F, ratio 1.36. 283.15 and 293.15 K, ratio about 1.035
- `kelvin`: bars from absolute zero almost the same length. highlighted tips past 0 °C: 10 and 20 degrees, real amounts, one twice the other
- the 2 comes only from where Celsius put its zero. Fahrenheit also interval, zero elsewhere. a ratio that changes from scale to scale is not a fact about the temperatures. only the kelvin ratio, measured from a true zero, is
- calendar dates: interval. the 30th not twice the 15th: both are points in time counted from an agreed start
- IQ scores: usually treated as interval. 140 not twice as intelligent as 70: an IQ of 0 would not mean no intelligence
- **ratio**: a true zero = none of the thing measured. ratios mean something, as well as differences. money, temperature in kelvin, length, weight, counts, elapsed time such as the time to run a race
- a ratio stays the same when the unit changes, because a change of unit only multiplies every value by one number, which cancels. 50 and 100 rupees = 5,000 and 10,000 paise. still one half
- quick test: zero means none, and "twice as much" makes sense
- difference between two interval values = a ratio quantity. time between two dates = elapsed time: 30 days is twice 15 days. a rise of 20 degrees is twice a rise of 10
- the two ways of dividing are independent. `grid`: every combination occurs. discrete and interval: calendar year. discrete and ratio: children, tickets sold. continuous and interval: temperature in °C. continuous and ratio: height, weight, elapsed time

## What each type allows. Figure `levels`
- `levels`: four levels, each allows all the one above allows, plus one new block
  - nominal: same or different. mode
  - ordinal: + more or less. + median
  - interval: + how much more. + mean
  - ratio: + twice as much. none of these three averages is new
- **mode** = most common value (link). the only one of the three that works for eye colour
- **median** = middle value once sorted (link), so needs an order. five customers S, M, M, L, XL: median M. with an even number of values, two middle ones: when they differ, such as M and L, an ordinal attribute has no value halfway, so either is given or both
- **mean** = sum divided by how many (link). needs differences that are real amounts, so starts at interval. 10 °C and 20 °C: mean 15 °C

## Binary attributes. Figure `share`
- **binary**: exactly two values, usually stored as 0 and 1. yes or no, true or false, present or absent. a special case of discrete, usually treated as categorical, like nominal with two values. Java: a `boolean`
- two kinds, differ in what a shared value says about two rows
- **symmetric**: a match on either value counts equally as likeness. so which value is coded 0 makes no difference. gender, on a form that records one of two values. usual sign: both values common
- **asymmetric**: only matches on one value count. by convention that value is coded 1. usually the rarer one. often records that something is present or happened
- two baskets that both hold caviar: share an unusual purchase. nearly every basket lacks caviar, so both lacking it does not make two baskets alike. two people both negative for a rare disease: not alike because of it
- asymmetric sometimes put as "one value is more important": meaning rows that share it have something in common. says nothing about 1 being greater than 0
- `share`: 20 rows each. gender: half are 1. caviar bought: 1 in 20. both 1: alike in either case. both 0: alike for symmetric, not alike for asymmetric (outlined). rare 1 = the usual sign, not the definition

## Comparing rows of binary attributes. Figures `baskets`, `bigshop`
- shop with eight items: tea, milk, eggs, jam, rice, salt, soap, caviar. basket A: tea, milk, eggs. basket B: tea, jam
- question for the reader, before `baskets`: on how many items do the baskets agree?
- four counts, first digit = A's value, second = B's:
  - $m_{11}$ both: tea, 1
  - $m_{10}$ A only: milk, eggs, 2
  - $m_{01}$ B only: jam, 1
  - $m_{00}$ neither: rice, salt, soap, caviar, 4
- `baskets`: the eight items in four groups. simple matching spans all eight. Jaccard spans the first four, leaves out the outlined neither group
- **simple matching** = share of items on which the baskets agree. $(1 + 4) / 8 = 0.625$
- **Jaccard similarity** = of the items in at least one basket, the share in both. $1 / 4 = 0.25$. not defined when both baskets are empty: 0 divided by 0

$$
\begin{aligned}
\text{simple matching} &= \frac{m_{11} + m_{00}}{m_{11} + m_{10} + m_{01} + m_{00}} \\[6pt]
\text{Jaccard} &= \frac{m_{11}}{m_{11} + m_{10} + m_{01}}
\end{aligned}
$$

- same two baskets, shop of 2,000 items: still share only tea, both lack 1,996 items. simple matching $(1 + 1996) / 2000 = 0.9985$. Jaccard still 0.25
- `bigshop`: bars for the two shops. simple matching climbs to almost 1, Jaccard stays
- any two small baskets in a large shop look almost the same by simple matching
- simple matching suits symmetric attributes: a shared 0 is as much an agreement as a shared 1. asymmetric need a measure that leaves out shared zeros, such as Jaccard
- a table of baskets is mostly zeros = sparse (link)

## Symmetry and order are separate
- order asks: is one value more than the other? symmetry asks: are two rows alike because they share a value?
- pass or fail: has an order. both results common, so symmetric: two students who both failed are as alike as two who both passed
- so an order does not make a binary attribute asymmetric. an asymmetric binary attribute is not a kind of ordinal attribute

## Reading a real table. Figures `bank`, `twobanks`
- one row per person or thing, one column per property = **relational data**, also object data. kept in a relational database, drawn in an entity relationship (ER) model. row = entity, one of the names for a row (link)
- question for the reader, before `bank`: type of each column?
- `bank`: three customers C1, C2, C3, listed column by column, type under each name, filled square = yes
  - Customer: C1, C2, C3
  - Service rating: 5, 2, 9
  - Priority customer: yes, no, no
  - Card type: Platinum, Gold, Gold
  - Credit score: 7.5, 8.2, 7
  - Multiple accounts: yes, no, yes
- Customer: an ID, nominal. left out of a model: only names the row, like the Student column (link), tells nothing about the customer
- Service rating: whole numbers, so discrete. ordinal, like the taste rating: 9 better than 5, but step 5 to 6 not known to equal step 8 to 9. often averaged in practice, which assumes equal steps
- Card type: ordinal. tiers are ranked, Platinum above Gold. a card network column, Visa or RuPay, would be nominal
- Credit score: continuous, a stored 7.5 is a rounded value. 0 would not mean no creditworthiness, 8 not twice as creditworthy as 4: so not ratio, interval at most
- Priority customer: binary, can be treated as nominal. the bank ranks priority customers above others, so ordinal is fair too. separately: if they are few, only a shared yes counts as likeness, so asymmetric. two labels, two separate properties: order and symmetry
- Multiple accounts: depends on the customers
- `twobanks`: 20 customers each. bank 1: 3 of 20 hold several accounts, only a shared yes makes two alike, asymmetric. bank 2: 10 of 20, a shared no says as much as a shared yes, symmetric
- so the type of a binary column can depend on the data, as well as on what the column records. rarity = usual sign. definition = which matches count as likeness
- any column could be the label, the column a model is trained to give. its type decides the kind of problem (link): categorical label, such as priority customer: classification. quantitative label, such as credit score: regression

## Why a learning algorithm needs the type. Figure `codes`
- many learning algorithms take only numbers and do arithmetic on them. so each type needs its own preparation for the arithmetic to mean something
- Euclidean distance = straight-line distance between two rows treated as points (link). subtracts the rows' values column by column. meaningful for interval and ratio, where a difference is an amount. columns with different units or ranges usually need scaling first (link)
- question for the reader, before `codes`: eye colour stored as blue = 1, black = 2, brown = 3. which colour is nearest to blue by these numbers?
- `codes`: blue to black distance 1, blue to brown distance 2. so black looks nearer. codes are only names, distances mean nothing. another numbering gives another answer
- same point for zip codes (link). turning such columns into usable numbers = encoding (link)

## Symbols
- $m_{11}$: "m one one": number of attributes where both rows are 1
- $m_{10}$: "m one zero": where only the first row is 1
- $m_{01}$: "m zero one": where only the second row is 1
- $m_{00}$: "m zero zero": where both rows are 0

## To remember
- type cannot be read off stored values: digits can be names
- nominal: no order (eye colour, zip code). ordinal: order, unmeasured gaps (shirt size, ratings)
- discrete: separate values that can be listed (children). continuous: any value in a range (height)
- interval: agreed zero, differences mean something, ratios do not (°C, dates, IQ). ratio: true zero, "twice as much" makes sense (rupees, kelvin, length, counts)
- each level adds one thing: order, then difference, then ratio. mode from nominal up, median from ordinal, mean from interval
- symmetric binary: a match on either value counts. asymmetric: only a shared 1, usually the rarer value, counts, so compare rows with Jaccard. order and symmetry separate: asymmetric does not mean ordinal

## Test yourself
1. type of each: zip code. number of rooms in a house. time to run 100 metres. satisfaction recorded as unhappy, neutral, happy. year of birth -> zip code: nominal, also discrete, digits not an amount. rooms: discrete, ratio, 0 rooms means none, 4 is twice 2. time: continuous, ratio. satisfaction: ordinal. year of birth: discrete, interval, counted from an agreed start. age, the time between two dates, would be ratio
2. three cities coded 1, 2, 3. a report gives the average city as 2.1. what is wrong? -> codes are names, attribute nominal, average means nothing. mode, the most common city, works
3. yesterday's high 15 °C, today's 30 °C. twice as hot? what can be said correctly? -> no. interval scale, so $30 / 15 = 2$ means nothing. from absolute zero: 288.15 K and 303.15 K, $303.15 / 288.15 \approx 1.05$. correct: today was 15 degrees warmer, differences are real amounts on an interval scale
4. two patients, tests for 50 rare conditions. P positive for 3 and 17. Q positive for 17 and 40. all else negative. simple matching, Jaccard, which describes how alike they are? -> $m_{11} = 1$ (17), $m_{10} = 1$ (3), $m_{01} = 1$ (40), $m_{00} = 47$. simple matching $(1 + 47) / 50 = 0.96$. Jaccard $1 / 3 \approx 0.33$. test result asymmetric, two negatives do not make patients alike. so Jaccard. simple matching makes them look far more alike than they are
5. bank trains a model to give each customer's credit score from the other columns. classification or regression? which column as the label would make it the other kind? -> regression, credit score is a quantitative label. a categorical label, such as priority customer: classification
6. draw the four levels from memory: what each allows that the one before does not, and the average that first makes sense there -> nominal: same or different, mode. ordinal: more or less, median. interval: how much more, mean. ratio: twice as much, no new one of these three
