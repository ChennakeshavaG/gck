# Facts for "Types of data and the four levels of measurement"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- mean, total divided by count: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- mode, value that turns up most often: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- median, middle value of the sorted data. also holds a table of which summary suits which level: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- the same types met in machine learning, with zip codes, shirt sizes, kelvin, rupees. also why categorical data is always discrete, and temperature in kelvin worked through: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- feature, a column of a data table: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/

## What problem this solves
- type of a column: to be known before the column is summarised. mean of phone numbers: a number that describes nothing
- three summaries come next, each needs a column of the right kind: mean, mode, median (links, one-line meaning each)
- machine learning: the same question decides how a column is prepared for a model (link: types of attribute)

## Variable, and derived variable
- **variable**: a property whose value can change from person to person, place to place, time to time, or one entity to another. examples: weight, eye colour, temperature. in a table: one column
- **derived variable**: worked out from other, basic variables. example: age of a car, from the year it was made and the present year
- a derived variable can have a different type from its source: year made is discrete and interval, age of the car (time since it was made) is continuous and ratio. those words are explained further down, so this point fits best after the levels

## Categorical and numerical. Figure `tree`
- question for the reader, before the figure: is a column of phone numbers numerical? -> no, see below
- first question to ask of a column: can its values be added and averaged so that the result means something?
  - weight, yes: parcels of 4.5 kg and 5.5 kg, together 10 kg, average 5 kg
  - marital status, no: values are names of groups, such as single, married
- **categorical**, also called qualitative: records a quality. each value is one of a set of defined categories. examples: marital status, political party, eye colour
- **numerical**, also called quantitative: a number of something, an amount or a count. examples: age, height, weight
- `tree`: data splits into categorical (defined categories) and numerical. numerical splits into discrete (counted: children, defects per hour) and continuous (measured: weight, voltage)
- phone number: written in digits, but categorical. digits name one line. sum or mean of two phone numbers names nothing. test: what the digits mean, not how they look. zip codes: same case (link: types of attribute)
- database stores a phone number as text for this reason. also keeps a leading zero and a plus sign

## Summarising categorical data: the proportion
- categories cannot be averaged, but the rows in each can be counted. summary: a **proportion**, the count in one category divided by the count of all rows
- top is a part of the bottom, so always between 0 and 1. needs at least one row
- 70 chips, 7 defective: $7/70 = 0.1$, 10 percent defective
- 12 patients, 9 survived: $9/12 = 0.75$, 75 percent
- proportion differs from a ratio of two separate groups. defective to good chips: $7/63$, about 0.111, not a proportion, since the 7 are not among the 63
- the other summary for categories: the mode (link)

## Discrete or continuous. Figure `age`
- numerical data split by how its values arise
- **discrete**: counted. number of children in a family, defects found in an hour on a production line. values can be listed one by one, 0, 1, 2, 3, for a count nothing between two neighbours
- **continuous**: measured. weight, voltage, temperature. between any two values there is another. weight 4.5 kg or 4.56 kg. only the instrument limits the digits
- discrete: values countable, but no largest value needed. defects per hour: 0, 1, 2 and so on without end
- age, easy to put on the wrong side:
  - usually recorded in completed whole years: an adult is 34, not 34.6. so the column looks discrete
  - age itself = time since birth, grows continuously, measured -> continuous
  - whole numbers come from rounding down at recording. same as a height stored to the nearest centimetre: still a measured height
- `age`: top, number of children, separate marks 0 to 6 and on, nothing between 2 and 3. bottom, age, whole line possible. child of 2 years 7 months: $2 + 7/12$, about 2.58 years, recorded as 2

## What counts as data here
- question a reader may have: is a long text data, such as a meeting transcript or a printed handout? which box? -> data in the everyday sense, but fits none of these boxes, because they are types of column
- data meant here: a table. one row per case (a student, a day). one column per feature (link: what machine learning is), each a record of something measured or observed about that case. number of features = dimension of the data
- handout: better called information, data already processed into text for people to read
- text becomes data of the table kind once something about it is measured: number of words in each document, how often each word appears. a table of counts, every count discrete

## Four levels of measurement. Figure `ladder`
- second way to sort a column: **level of measurement**, what can be said when two of its values are compared. four levels, nominal lowest, ratio highest. each allows everything the level before allows, plus one more comparison
- **nominal**: categories with no order. gender, marital status, hair colour, religion, party voted for. two values: only same or different
- **ordinal**: categories with an order. gaps between them not measured: nothing says gold to silver equals silver to bronze
  - health: poor, reasonable, good, excellent
  - product satisfaction: unsatisfied, neutral, satisfied
  - faculty rank: assistant professor, associate professor, professor
  - grades: A, B, C, D, F
  - medals: gold, silver, bronze
  - pain score 0, 1, 2, 3: ordinal though written in digits. 2 is more pain than 1, but nothing says twice as much, or that the step 0 to 1 equals the step 2 to 3
- nominal and ordinal: the two kinds of categorical data
- **interval**: numbers on a scale with equal steps, so a difference is an amount. zero is not a true zero. temperature in °C or °F
- **ratio**: equal steps and a true zero. weight, height, length, age, salary
- interval and ratio: the two levels of numerical data
- `ladder`: nominal, same or different (single is not married). ordinal adds more or less (grade A is above B). interval adds how much more (20 °C is 10 above 10 °C). ratio adds how many times (20 kg is twice 10 kg)
- the level decides which summaries make sense, for example whether a mean can be taken. table in the median post (link)

## Interval or ratio: what zero means. Figure `zero`
- question for the reader, before the figure: what does 0 kg of sugar in a jar mean? what does 0 °C mean for the water in a glass?
- the only difference between interval and ratio: the meaning of zero
- 0 kg of sugar: no sugar. salary of 0: no pay at all. nothing is there
- water at 0 °C still has a temperature. zero Celsius: the point where water freezes, chosen for convenience. ice and winter air can be colder
- **true zero**: zero that means none of the thing measured. ratio scale has one
- interval scale: zero is only a point picked on the scale. another scale for the same quantity can pick another point. 0 °F is about $-17.8$ °C. a zero that each scale puts in its own place cannot mean "no temperature"
- `zero`: temperature line with °C above, °F below, the two zeros at two different points. 10 and 20 °C: ratio 2 in °C, 1.36 in °F. sugar line starts at zero, 20 kg bar twice the 10 kg bar
- "twice as much" on a ratio scale, has a meaning:
  - 20 kg twice 10 kg. in grams 20,000 g and 10,000 g, still twice
  - salary 60,000 rupees a month twice 30,000. rupee scale also in types of attribute (link)
  - reason: with a true zero, changing the unit only multiplies every value by one number, and that cancels in a ratio
- on an interval scale, fails. $F = 1.8\,C + 32$. $C$: Celsius reading. $F$: Fahrenheit reading. 10 °C = 50 °F, 20 °C = 68 °F:

$$
\begin{aligned}
20 \,/\, 10 &= 2 && \text{in } {}^\circ\text{C} \\
68 \,/\, 50 &= 1.36 && \text{in } {}^\circ\text{F}
\end{aligned}
$$

  - reason: the $+ 32$ moves the zero, and it does not cancel in a ratio. a ratio that changes with the scale is not a fact about the temperatures
- differences survive the change. $+ 32$ cancels in a subtraction. 10 to 20 °C: rise of 10 Celsius degrees, 18 Fahrenheit degrees. 20 to 30 °C: again 10, again 18. equal steps stay equal
- where the scale starts:
  - Celsius goes below zero, zero is partway along. winter night $-10$ °C
  - weight, age, salary: start at their true zero, never below. no negative sugar in a jar, no one is $-3$ years old, no salary less than nothing. true of these quantities, not of every ratio quantity (see `Duration` below)
- age is ratio: zero = moment of birth, no time lived. a person of 40 has lived twice as long as one of 20
- temperature has a true zero too: absolute zero, the coldest limit. measured from it, in kelvin, temperature is ratio data (link: types of attribute). so the level belongs to the scale used as well as to the quantity
- Java time API, same line:
  - `Instant`: a point on the time line, counted from an agreed start in 1970. twice an `Instant` means nothing, the class has no method to multiply one. like interval
  - `Duration`: an amount of time, true zero. `multipliedBy(2)` gives a real `Duration`. like ratio
  - `Duration.between` two instants: a duration, as the difference of two temperatures is a rise in degrees
  - a `Duration` can be negative, as a change in temperature can be a fall. sign gives direction, zero still means no time at all

## Both splits together. Figure `whole`
- question for the reader, before the figure: number of children in a family, discrete or continuous? interval or ratio? -> discrete and ratio
- two splits of numerical data, separate questions. discrete or continuous: how values arise, counting or measuring. interval or ratio: what zero means
- every pairing occurs:
  - discrete and ratio: number of children. 0 children = none, 4 is twice 2
  - discrete and interval: calendar year. whole numbers from an agreed start. year 2000 is not twice year 1000
  - continuous and interval: temperature in °C
  - continuous and ratio: height, weight
- a tree that hangs interval and ratio below continuous alone leaves counts out
- categorical data always discrete (link: types of attribute, gives the reason), so that split is drawn only under numerical
- `whole`: categorical as nominal (eye colour), ordinal (grades A to F). numerical as a grid of two by two with the four examples

## Exercise: sort eight variables
- question for the reader: type of each before opening the answers. categorical (nominal or ordinal), or numerical (discrete or continuous, and interval or ratio). table:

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

- answers, closed aside labelled Answers.:
  1. categorical, nominal. a two wheeler does not rank its owner below the owner of a four wheeler. a study that did rank them, for example by price, would treat it as ordinal: level depends on whether the order means something for the question asked
  2. categorical, ordinal. ordered, but the gap from neutral to fairly satisfied is not measured
  3. numerical, discrete, ratio. counted, only five possible answers here. 0 magazines is none, 4 is twice 2
  4. numerical, continuous, ratio. 0 inches would mean nobody is there: true zero
  5. numerical, continuous, ratio. 0 kg means nothing is there
  6. numerical, continuous, interval. 0 °C and 0 °F: points chosen on each scale
  7. categorical, nominal. digits name a line, arithmetic on them means nothing
  8. categorical, nominal. only identifies a row, explained right after

## Numbers that are labels
- roll number: looks discrete, 1, 2, 3 up to 100, one per student. a column with one value per record, but it only identifies the record, it is not something measured. digits are labels -> nominal, like the phone number, however orderly
- not given to a model as a feature. says nothing about the student. most a model could learn from it: how the numbers were handed out, such as alphabetical order
- database terms: primary key of the table. needed to find the row, values never averaged

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $C$ | "C": a temperature reading in degrees Celsius |
| $F$ | "F": the same temperature in degrees Fahrenheit |

## To remember
- categorical names a group, numerical is a number of something. digits alone do not make a column numerical: phone and roll numbers are labels, so nominal
- categorical data summarised by a proportion: part divided by whole, 7 of 70 is 0.1
- discrete is counted, continuous is measured. discrete values can be counted out, no largest value needed
- age: continuous and ratio, though usually recorded in whole years
- nominal: same or different. ordinal adds order. interval adds equal steps, differences are amounts. ratio adds a true zero, ratios mean something
- true zero: none of the thing measured, 0 kg of sugar. 0 °C is a chosen point. weight, age, salary never go below zero
- "twice as much" works only on a ratio scale: 20 °C and 10 °C are 68 °F and 50 °F
- discrete or continuous, interval or ratio: separate questions. a count is discrete and ratio

## Test yourself
1. type of each: failed sign-ins in an hour. time a web request takes, in milliseconds. T-shirt size (S, M, L, XL). year a car was made -> sign-ins: discrete, ratio, 0 is none, 6 is twice 3. request time: continuous, ratio, 0 ms is no time taken. T-shirt size: categorical, ordinal. year made: discrete, interval, counted from an agreed start. the age of the car, the time since it was made, is ratio
2. a city: 5 °C on Monday, 25 °C on Tuesday. both in °F with $F = 1.8\,C + 32$, ratio of Tuesday to Monday on each scale. five times as hot? what can be said correctly? -> Monday $1.8 \times 5 + 32 = 41$ °F. Tuesday $1.8 \times 25 + 32 = 77$ °F. ratios $25/5 = 5$ and $77/41$, about 1.88. depends on the scale, so "five times as hot" means nothing. correct: Tuesday warmer by 20 Celsius degrees, or 36 Fahrenheit degrees
3. find the error: "Salary is interval data, because salaries can be drawn on a line running from minus infinity to plus infinity, like temperatures." -> salary of 0 is no pay, a true zero -> ratio. 60,000 is twice 30,000. salary starts at zero, does not go below. Celsius can go below zero, its zero is only a point on the scale
4. find the error: "A survey records ages as 21, 34, 22 and 45. They are all whole numbers, so age is discrete." -> whole because rounded down to completed years at recording. age itself is time since birth, measured -> continuous, and ratio, 0 is no time lived
5. from your own work: one column discrete and ratio, one continuous and interval -> for example requests a server handles in a minute: discrete, ratio. temperature of a CPU in °C: continuous, interval
6. draw from memory: temperature line with 10 °C and 20 °C, Fahrenheit values under them, place of 0 °F. beside it the sugar line with 10 kg and 20 kg -> temperature line runs from below 0 °C to above 20 °C. 10 °C over 50 °F, 20 °C over 68 °F. 0 °F left of 0 °C, at about $-17.8$ °C. sugar line starts at 0 kg, 20 kg bar twice the 10 kg bar
