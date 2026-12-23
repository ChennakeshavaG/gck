# Facts for "Data quality, noise and outliers"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, column, feature, model, training, overfitting, attribute types already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- a model is no better than its training data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- anomaly detection, fraud: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- noise first met, overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- types of attribute, symmetric and asymmetric binary, interval and ratio: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- all the steps of data pre-processing: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- cleaning formats, wrong values, missing values, duplicates: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- rules that find outliers in a column of numbers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/

## The problem
- most machine learning models learn from a table of data. no better than that table (link)
- so data checked and repaired before training = **data pre-processing** (link for its steps)
- usually takes most of the time on a project. often put at 70 to 80 percent: a common estimate, not a measured law
- two kinds of unusual value in almost every collected data set: noise, outliers. telling them apart decides: remove, or examine

## The type of each column (a recap, on a bank's table)
- first check of a table: what does each column hold. type decides which values make sense, which summaries mean something (link)
- reminder: categorical = names a group. nominal: no order. ordinal: order, gaps not measured. quantitative = an amount. by its values: discrete or continuous. by its zero: interval or ratio
- table: a bank's customers, to be grouped for targeted marketing. first customer's values below
- question for the reader, before the answers: type of each column?

| Column (value) | Type | Reason |
| --- | --- | --- |
| Name (Jack) | nominal | no name above another. only names the row, so left out of a model |
| Gender (Male) | nominal, symmetric binary | two recorded values, or at most three, so treated as binary. a shared Male makes two rows as alike as a shared Female |
| Service rating (5) | ordinal, discrete | digits, but a rank. 9 beats 5, steps not measured |
| Is priority customer (Yes) | asymmetric binary | shared Yes: both among the customers the bank cares most about. shared No: says little |
| Card type (Platinum) | ordinal | ranked tiers, more than two |
| Credit score (7.5) | continuous, interval at most | any value in a range. 0 would not mean no creditworthiness |
| Is multiple account holder (Yes) | binary, symmetric or asymmetric | depends on the question asked, below |
| Income level (Upper) | ordinal | upper, middle, lower: order, gaps not measured |
| Region (BGLR) | nominal | no city above another |

Three columns that need care
- credit score. interval against ratio = what zero means. Celsius: 0 °C = water freezes, not absence of temperature. 20 °C not twice as hot as 10 °C. so interval. amount of money: zero = none, so ratio. a credit score of 0 can occur, but that is not the test. 0 would not mean no creditworthiness, 8 not twice as creditworthy as 4. so not ratio
- card type. question: Platinum is above Gold, so why not asymmetric? symmetric and asymmetric apply only to binary columns, exactly two values. they say which shared value makes two rows alike: either one, or only one of them. card type: Platinum, Gold, Silver, perhaps a fourth such as Copper. more than two, so the question does not arise. order and symmetry = separate properties
- multiple account holder. bank looking for the few customers with several accounts: only a shared Yes makes two alike, asymmetric. both answers common and of equal weight: shared No says as much as shared Yes, symmetric

## What makes data good. Figure `quality`
- **data quality** = how well a data set meets a list of conditions. each asked of every column
- `quality`: six conditions round a ring labelled Quality, a few words on each. each finds a different kind of fault. a fault in any one can spoil the data for learning
  - complete: a value in every cell where one should be. a gap: empty cell, text such as NA (not available), or NaN
  - NaN = "not a number", a special floating-point value. Java: `Double.NaN`. Python's data tools use it for a missing value
  - trustable: source known, its way of collecting sound
  - consistent: recorded the same way by everyone. one date format, one code per category
  - correct: the true values
  - interpretable: readable without guessing what an entry means
  - usable on demand: there when needed, in a form a program can read
- real projects usually check more than these six

## Why collected data is rarely clean. Figure `dates`
- most data collected for another purpose, by people who do not know it will later train a model
- census: hundreds of people door to door. not every household can answer every question. empty field: one collector writes "not applicable", another "not available", another whatever seems reasonable
- passes through several hands before the model builder. each may have changed it
- NA fails two conditions at once. not complete. not interpretable: "does not apply" or "answer not known"
- typed by hand: formats vary, when nothing restricts what is typed
- `dates`: one column, five entries, all 15 November 2026: 11/15/2026, 15/11/2026, 15th Nov 2026, 2026-11-15, 15.11.26. to a program, five different strings
- some cannot be settled from the value alone: 04/11/2026 = 11 April if month first, 4 November if day first
- same with categories: gender column with M, Male, male, 1 for one value, F, female, 0 for the other
- same with units: dollars and rupees mixed, no note of which. names in upper and lower case
- cheapest fix: at the point of entry. date picker = choose from a calendar, no typing. **regular expression** = a pattern text must match, can reject a date typed in the wrong format
- limit of a pattern: it checks form only. 04/11/2026 typed in the wrong order still passes. so the form must also say which order it wants
- same as an API validating a request at its boundary: bad input never reaches the code behind
- data collected without such checks: cleaned afterwards (link)

## Garbage in, garbage out. Figure `counts`
- **garbage in, garbage out** = model trained on poor data gives poor results, however good or elaborate the model
- example of elaborate: an autoencoder = neural network that learns to compress its input and rebuild it, at the end of a long chain of processing steps. still learns from the same poor values as a simple model
- a learning algorithm given a column of categories takes the values exactly as they are. nothing tells it M and Male are the same answer
- question for the reader, before `counts`: ten people type their gender in a form with no checks. how many different values does a program count?
- `counts`: as typed, 7 values: M 3, Male 1, male 1, 1 1, F 2, female 1, 0 1. cleaned, 2 values: male 6, female 4
- as typed: seven groups, five with a single row. rows of each real group split across several (male over four, female over three)
- better learning algorithm: same seven groups, only fitted more exactly
- paying for data does not make it clean: health records bought at 20 to 25 dollars a patient, results still useless, because the processing did not handle that data set's own problems. each data set needs its own checks
- usual problems of data quality: noise and outliers, wrong data, fake data (made up, such as a survey answer the collector invented), missing values, duplicates. first two here. wrong, missing, duplicate values: link to cleaning

## Noise. Figure `signal`, demo `noise`
- met before (link) as the part of the data that does not come from the pattern
- as a data quality problem: **noise** = random error in the data. two forms
  - in an attribute (column): original values changed, each reading moved a little from the true one
  - in objects (rows): an extraneous object = a whole row that does not belong, such as a test payment left in a table of real sales
- unusual case = noise only when it turns out to be an error. a true unusual case = an outlier, next part
- `signal`: top, two waves added, smooth shape that repeats three times in half a second. bottom, same signal, same scale, random error on every reading. shape still there, hard to see
- comes from how data is measured, sent, stored
- phone call: sounds around the speaker picked up with the voice. a poor line distorts the voice itself
- analogue television tuned to no station: "snow", random dots, pure noise. stations once broadcast only a few hours a day, snow the rest of the time
- phones and headphones with noise suppression or cancelling: reduce it before it reaches the listener

A signal changed on purpose is not noise
- communication system: compresses before sending, decompresses at the other end by the matching method. may lower the amplitude = strength of the signal, so sending costs less, raise it again on arrival. may encrypt, then decrypt
- each change follows a rule the receiver knows, so the receiver can reverse it (exactly, or closely enough for the purpose)
- accidental interference: distorts amplitude or frequency in a way nobody chose or recorded. cannot be undone exactly. that = noise

What it does, what is done
- hides the patterns a model should find. model can also learn the noise in its training data as if it were pattern = overfitting (link)
- extraneous row, once found: deleted
- random error spread over every value: cannot be picked out cell by cell, so reduced. measure more carefully, or average several readings of the same thing
- condition for averaging: errors fall in both directions, so they partly cancel. an instrument that always reads 2 degrees too high stays 2 degrees too high

Demo
- demo `noise`: the signal of the figure, more or less noise. buttons "less", "new noise", "more". levels 0, 0.1, 0.25, 0.5, 0.75, 1, 1.5, 2. starts at 0.25
- noise level = typical size of the random error, same units as the waves. each of the two waves peaks at 1
- to try: tap "more" until the repeats can no longer be seen. "new noise" = a different random error of the same size
- to see: low level, shape plain. level 1, detail gone, only the three repeats can still be made out. level 2, even those lost to the eye, and some readings run past the edges of the plot and are cut off. signal still inside every reading

## Outliers. Figures `outliers`, `investigate`
- **outlier** = a value, or a row, far from the rest of the data. may be an error, may be a true case. only checking tells which
- `outliers`: rows with two features, three groups of different size and spread, three single rows far from every group
- an outlier that is an error = a form of noise, gets in the way of the analysis
- a true outlier may be the very thing looked for. card payments: frauds rare, often unlike usual payments. among 1,500 payments, or 500,000, perhaps only two or three
- looking for such rows = anomaly detection (link). intrusion detection = looking for attacks among a network's normal traffic, same idea
- so: investigated before flagged as fraud or deleted
- `investigate`: outlier, then investigate, then three findings. data error: noise, correct or remove. fraud: the goal, flag it. real, not fraud: keep. only the first is noise
- third finding, easy to miss: farmer's bank account receives several lakh rupees in one day (lakh = 100,000), the bank's mistake. money really arrived, so the record is correct. payment = an outlier in that account, a fraud model might flag it. farmer committed no fraud
- deleting every outlier before training: also deletes the frauds that stand out, what a fraud model most needs to learn from
- access log: sign-in from a new country at 3 a.m. an attack, an error in the location lookup, or a user on holiday. checked before the account is locked

## Noise and outliers are different. Figure `versus`
- question: are they the same thing? no. easy to mix up, an outlier can look like noise
- `versus`: same pattern twice, dashed line. top, noise in the values: every row a little off. bottom, outlier: one row far off, the others on the line

| | Noise | Outlier |
| --- | --- | --- |
| What it is | random error in the values, or rows that do not belong | a value or row far from the rest |
| Where | spread through the values, or in the rows that do not belong | in a few rows |
| Real? | no, error | often yes |
| What is done | reduced or removed | investigated, then kept, corrected or removed |
| Can it be the goal? | no | yes, as in fraud detection |

- overlap: an outlier can turn out to be an error. a large random error can make a row look like an outlier
- noise named by its cause: error. outlier named by its position: far from the rest
- noise always unwanted. whether an outlier matters depends on the problem being solved
- finding them in a column of numbers: link

## To remember
- good data: complete, trustable, consistent, correct, interpretable, usable on demand
- collected data rarely clean: other purposes, many people, many formats. checks at entry, such as a date picker, prevent much of it
- garbage in, garbage out: model takes values as they are. a better model does not repair poor data
- noise: random error, changed values or rows that do not belong. always unwanted. reduced or removed
- outlier: value or row far from the rest. error, or the very thing looked for. investigated first

## Test yourself
1. clinic's patient table: Patient ID (P07), Blood group (A, B, AB, O), Pain level (none, mild, severe), Body temperature in °C (37.2), Visits this year (3), Tested positive for a rare disease (yes, no). type of each? for which of temperature and visits does "twice as much" make sense? -> ID: nominal, only names the row. blood group: nominal, none above another. pain: ordinal. temperature: continuous, interval, 0 °C is not no temperature, "twice as hot" means nothing. visits: discrete, ratio, 0 = none, 6 is twice 3. tested positive: asymmetric binary, two negatives for a rare disease not alike because of it, only a shared positive counts
2. date column holds 04/11/2026. two readings? conditions the column fails? what at entry would have prevented the doubt? -> 11 April if month first, 4 November if day first. not consistent, if both orders are in use. not interpretable. a date picker, or one stated format with a check of the typed text
3. noise or outlier? (a) microphone records a fan's hum under every word. (b) one customer spends 40 times the usual amount in a month. (c) each thermometer reading off by up to 0.3 degrees, either direction -> (a) noise: surroundings added to the voice, reduced, for example by noise suppression. (b) outlier: fraud, error or real large purchase, investigated. (c) noise: small random error on every reading
4. team deletes every outlier from a table of card payments before training a fraud model. what goes wrong? what instead? -> frauds rare, often unlike usual payments, so many are among the outliers. deleted with them, little or nothing left to learn fraud from. investigate each, correct or remove only the errors
5. draw from memory: six conditions of good data, one example of a cell or data that fails each -> complete: empty cell, NaN. trustable: survey answers a collector made up. consistent: one date in five formats. correct: an age of 250. interpretable: NA, "not applicable" or "not available". usable on demand: records only on paper, or arriving after they were needed
