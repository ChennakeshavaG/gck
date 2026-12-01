# Slides: Machine Learning, M2: Machine Learning Workflow

Typed out from `slides.pdf` (67 pages, one slide per page). This is the module 2 deck
(contact session 2, "Data Processing"). In week 2's lecture the instructor finished the
module 1 deck first and switched to this one at 01:24:47 in `transcript.md`. Each page was
looked at as a picture 1600 px wide. The pictures worth keeping from the slides taught in
week 2 (7 to 19) are in `slides/`; the list at the end names the others worth keeping, to
copy when a later week reaches them.

Notes on this copy:

- Every slide carries the footer "BITS Pilani, Pilani Campus" and a header graphic with
  the words "innovate, achieve, lead". They are not repeated below. (Slides 53 to 55 have
  neither, and slides 43 and 52 show a page number where the footer would be.)
- Most slides from 4 to 56 carry handwritten ink, added by the lecturer while teaching:
  red, with some blue and purple on slides 37 and 38. Much of it is ticks and underlines,
  but many slides carry words, tables and sketches. Where it can be read it is noted under
  `Ink:`; where it cannot, that is said. The ink is in the page pictures too.
- The ink was added over more than one class. On slides 4 to 18 it matches what the
  instructor said in week 2. The transcript ends with slide 19 on screen, untaught, yet
  slides 19 to 56 carry ink as well, so that ink must come from a later class (slide 20
  even has "15th Nov 2026" written on it as an example date). Those slides are marked
  "Ink (from a later class)". Slides 57 to 67 have no ink.
- Slide 2 names the people who prepared the deck. Their names are left out here.
- The slides use a spaced dash or a long dash in a few titles and bullets ("Case Study
  -1", "0-10"). It is typed here as a hyphen.
- A few slides print a page number in the footer (44, 53, 63 to 66). It runs one ahead of
  the page number in the PDF and is left out.
- Subscripts are written as x1, G1, P1, and with an underscore where a letter follows
  (new_minA).
- Several slides show tables that sit inside pictures. They are typed out as tables.

## Slide 1: Machine Learning, M2 : Machine Learning Workflow

BITS Pilani
Pilani Campus

Machine Learning
AIML CZG565
M2 : Machine Learning Workflow

Course Faculty of MTech Cluster
BITS - CSIS

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS Pilani crest (Birla Institute of Technology and Science, Pilani). Not worth keeping.

## Slide 2: Machine Learning (Disclaimer and Acknowledgement)

Disclaimer and Acknowledgement

- These content of modules & context under topics are prepared by the course owner instructor (name left out), instructors (name left out), lab material by (name left out) with grateful acknowledgement to many others who made their course materials freely available online.
- The content for these slides has been obtained from books and various other source on the Internet
- We here by acknowledge all the contributors for their material and inputs.
- We have provided source information wherever necessary
- Students are requested to refer to the textbook w.r.t detailed content of the presentation deck shared over canvas (in red)
- We have reduced the slides from canvas and modified the content flow to suit the requirements of the course and for ease of class presentation (in red)

(On the slide the first bullet gives the name of the course owner instructor, of an instructor, and of the person who prepared the lab material, in that order.)

Picture: a small red warning triangle with the word "Disclaimer". Not worth keeping.

## Slide 3: Course Plan

| Module | Topic |
| --- | --- |
| M1 | Introduction |
| M2 | Machine learning Workflow |
| M3 | Linear Models for Regression |
| M4 | Linear Models for Classification |
| M5 | Decision Tree |
| M6 | Instance Based Learning |
| M7 | Support Vector Machine |
| M8 | Bayesian Learning |
| M9 | Ensemble Learning |
| M10 | Unsupervised Learning |
| M11 | Machine Learning Model Evaluation/Comparison |

The M2 row is outlined with a red box (the module of this deck).

Picture: none

## Slide 4: Agenda

- Role of Data
- Data Preprocessing / wrangling
- Data skewness removal (sampling)
- Model Training (will be covered in subsequent modules) (the words in brackets in red italics)
- Model Testing and performance metrics (will be covered in subsequent modules) (the words in brackets in red italics)

Ink: a tick beside every bullet. A tall curly bracket joins the first three bullets on the right; a small one joins the last two on the left. Two more ticks at the right and after the last line. No words.

Picture: none

## Slide 5: ML in a Nutshell

- Tens of thousands of machine learning algorithms
  - Hundreds new every year
- Every ML algorithm has three components
  - Data Representation (in blue)
  - Parameter Optimization (in blue)
  - Model Evaluation, Selection (in blue)

Slide credit: Pedro Domingos

Ink: a tick beside each of the three components. Beside "Parameter Optimization" is written "- Training"; beside "Model Evaluation, Selection" is written "- Testing", with "Evaluate" under it.

Picture: none

## Slide 6: ML in Practice

- Understand domain, prior knowledge, and goals
- Data integration, selection, cleaning, pre-processing, etc.
- Learn optimal parameter of the models
- Interpret results
- Consolidate and deploy discovered knowledge

A curved blue arrow labelled "Loop" runs from the last bullet back up to the first.

Based on a slide by Pedro Domingos

Ink: a tick beside every bullet; "knowledge" and "goals" in the first bullet are underlined.

Picture: the loop arrow is the only drawing; the text says it. Not worth keeping.

## Slide 7: Data

Section divider. Only the title "Data" (dark red), which the lecturer has underlined.

Ink: the slide is covered in handwriting.

- Across the top: `IID => Independent & "Identically distributed"`, with "Independent" underlined.
- Top right, a hand-drawn table: columns headed G1, G2, G3, G4, and a dashed line for more; rows P1, P2, P3 (patients by genes, as said in class). The G1 column is boxed and ticked. In row P1 there is an up arrow under G1 and an up arrow under G4; in row P3 a down arrow under G1 and a down arrow under G4. Below the table, the same pattern goes on: down arrows under both columns, then up arrows under both. The two genes rise and fall together.
- Bottom right: `=> "co-expression patterns"`.
- Down the left side, a list: Textual data, Visual data, Audio data, Video data, Image data, Temporal data/Time (ticked), Genomic/Sequence, Graph / Network, Spatial data. An arrow points up and right from "Textual data".
- Beside "Genomic/Sequence", a small zigzag line through five dots, like a little line chart.

Picture: the handwritten list of data types and the hand-drawn genes table (two correlated genes). Worth keeping.

## Slide 8: Definition of Data

Collection of *data objects* and their *attributes* (the two terms in orange italics)

An *attribute* is a property or characteristic of an object

- Examples: eye color of a person, temperature, etc.
- *aka* variable, field, characteristic, dimension, or feature

A collection of attributes describe an *object*

- Object is also known as record, point, case, sample, entity, or instance

Table on the right. A brace across the top is labelled "Attributes" (red) and a brace down the left side is labelled "Objects" (red).

| Tid | Refund | Marital Status | Taxable Income | Cheat |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 95K | Yes |
| 6 | No | Married | 60K | No |
| 7 | Yes | Divorced | 220K | No |
| 8 | No | Single | 85K | Yes |
| 9 | No | Married | 75K | No |
| 10 | No | Single | 90K | Yes |

The Cheat column is printed in red. (The ink covers the Tid of row 3 and the Refund of row 7. "3" follows from the order; row 7's Refund reads "Yes" under the ink.)

Ink:

- Above the table: "Columns" with a brace leading to "Attributes", then an arrow to a list: Features, Dimensions, Measurements, Variables, Parameters.
- Left of the table: Samples, Records, observations, Tuples, Entities, with arrows to the rows; "Data points" written near row 7.
- "property" and "characteristic" are underlined, and a line sits under "known as record" in the last bullet; ticks on the column heads Refund, Marital Status and Cheat.

Picture: the transaction table with the handwritten other names for rows and columns. Worth keeping.

## Slide 9: Types of Attributes

There are different types of attributes

- Nominal (in red)
  - Examples: ID numbers, zip codes
- Ordinal (in red)
  - Examples: rankings (e.g., taste of potato chips on a scale from 1-10), grades, height {tall, medium, short}
- Interval (in red)
  - Examples: calendar dates, temperatures in Celsius or Fahrenheit.
- Ratio (in red)
  - Examples: temperature in Kelvin, length, counts, elapsed time (e.g., time to run a race)

Ink:

- Ticks beside the first line, Interval and Ratio.
- Beside "Interval": `absolute "zero"`. "calendar", "temperatures", "Celsius" and "Fahrenheit" are underlined.
- Along the bottom, two small trees: "Categorical" splits into "Nominal" and "Ordinal" (with the signs "> <" over "Ordinal"); "Quantitative" splits into "Discrete" and "Continuous".

Picture: the handwritten trees of feature types. Worth keeping.

## Slide 10: Discrete and Continuous Attributes

Discrete Attribute

- Has only a finite or countably infinite set of values
- Examples: zip codes, counts, or the set of words in a collection of documents
- Often represented as integer variables.
- Note: binary attributes are a special case of discrete attributes ("binary attributes" in orange)

Continuous Attribute

- Has real numbers as attribute values
- Examples: temperature, height, or weight.
- Practically, real values can only be measured and represented using a finite number of digits.
- Continuous attributes are typically represented as floating-point variables.

Picture: none

## Slide 11: Important Characteristics of Data

- Dimensionality (number of attributes)
  - High dimensional data brings a number of challenges
- Sparsity
  - Only presence counts
- Resolution
  - Patterns depend on the scale
- Size
  - Type of analysis may depend on size of data

Ink:

- Ticks beside all four headings; "Important", "Dimensionality", "dimensional", "Sparsity", "Resolution" and "Patterns" are underlined.
- Top right: "IID" (underlined), `"lung tumor"`, "Gene Expression".
- A hand-drawn 0/1 matrix: columns from G1 to "20K" (the figure may have been written as 200K and corrected), rows from P1 to P200. Visible rows: P1 "1 0 1 0 0" (boxed), "0 0 1 0 0", "0 0 1 0 1", P200 "1 0 0 0". Beside it, boxed and underlined: "200 x 200K".
- A sketch of three axes labelled G1, G2 and G3 (at most three genes can be drawn at once).
- Under "Size": "rows << columns", then "[n << p]" in brackets, then "Small n large p", underlined.
- A second 0/1 matrix along the bottom: columns 1, 2, 3 ... 60 (items in a shop), rows T1, T2, T3 (transactions). T1 "1 0 1 0 0 0 0", T2 "0 0 0 0 0 0 1", T3 "1 0 0 0 0 1 0". Mostly zeros.

Picture: the two handwritten sparse 0/1 matrices (patients by genes, transactions by items) and the "small n, large p" note. Worth keeping.

## Slide 12: Data Types

- Relational/Object (in purple; the current item)
- Transactional Data
- Document Data
- Web & Social Network Data
- Spatial Data
- Time Series
- Sequence Data

Table in a picture, with a red label and a blue arrow on each column:

| | ServiceRating | IsPriorityCustomer | CardType | Credit Score | isMultipleAccountHolder |
| --- | --- | --- | --- | --- | --- |
| Jack | 5 | Yes | Platinum | 7.5 | Yes |
| Jill | 2 | Yes | Gold | 8.2 | No |
| John | 9 | No | Gold | 7 | Yes |

Labels: ServiceRating "Discrete Numeric"; IsPriorityCustomer "Binary"; CardType "Ordinal"; Credit Score "Continuous Numeric"; isMultipleAccountHolder "Binary". (The row names are invented sample names.)

Ink:

- An arrow from "Relational/Object" to "ER".
- In a bracket: "Symmetric - Gender" (with 0 and 1 written beside "Gender") and "Asymmetric - 1 > 0". Above it, "0 or 1".
- "Asymmetric" written over the "Binary" label of IsPriorityCustomer; the values Yes, Yes, No are marked 1, 1, 0.
- "Eye color - Blue, Black, Brown" (nominal: no order).
- Under the table: "S M L XL" with "> <" under it (shirt sizes: ordinal).
- Quote marks round "Discrete Numeric", a brace beside the three rows, and underlines under the column heads.

Picture: the relational table with its column types, and the handwritten notes on symmetric and asymmetric binary. Worth keeping.

## Slide 13: Data Types

- Relational/Object
- Transactional Data (in purple; the current item)
- Document Data
- Web & Social Network
- Spatial Data
- Time Series
- Sequence Data

Two tables in a picture, the first turned into the second (an arrow between them is drawn in ink).

| | Purchase 1 | Purchase 2 | ...... | ... | ...... |
| --- | --- | --- | --- | --- | --- |
| Jack | Paper, Pen, Medicine | Milk, Bread, Egg, Milk | | | |
| Jill | Rice, Medicine, Vegetable, Milk | Rice, Egg, Vegetable, Milk | | | |
| John | Bread, Jam, Butter, Jam | Milk, Bread, Pasta, Medicine | | | |

| | Items Bought |
| --- | --- |
| Transaction 1 | Paper, Pen, Medicine |
| Transaction 2 | Rice, Medicine, Vegetable, Milk |
| Transaction 3 | Milk, Bread, Egg, Milk |
| Transaction 4 | Bread, Jam, Butter, Jam |

(The second table takes the rows in an order that does not follow the first table exactly: Transaction 2 is Jill's first purchase and Transaction 3 is Jack's second.)

Ink:

- "T1" over "Purchase 1" and "T2" over "Purchase 2"; a short dash beside each of Jack, Jill and John; a curved arrow from the top table down to the bottom one, and a tick beside the bottom one.
- Along the bottom, a hand-drawn 0/1 table for one customer: "Jack" (circled), then column heads Pen, Paper, Medi., Milk, Bread, Jam (the last is cut off at the right edge), and rows T1, T2, T3. T1 has ticks under Pen, Paper and Medicine and crosses under Milk and Bread. T2 has crosses under Pen, Paper and Medicine and ticks under Milk, Bread and the next column. T3 is empty.

Picture: the purchase table turned into a transaction table, and the handwritten tick-and-cross table for one customer. Worth keeping.

## Slide 14: Data Types

- Relational/Object
- Transactional Data
- Document Data (in purple; the current item)
- Web & Social Network Data
- Spatial Data
- Time Series
- Sequence Data

Table in a picture (term counts per document):

| | Trend | Data | Story | Mining | Cloth |
| --- | --- | --- | --- | --- | --- |
| Document 1 | 5 | 10 | 4 | 8 | 0 |
| Document 2 | 5 | 5 | 8 | 0 | 7 |
| Document 3 | 2 | 8 | 2 | 4 | 0 |

Ink:

- An arrow from "Document Data" to "Textual data".
- A sketch of a box holding "D1, D2, D3" (a corpus of three documents).
- "words => token => features", with "token" underlined.
- Over the column heads: "x1 x2 - - - xn".
- Document 1's count under "Trend" (5) is circled, with "freq" written beside it. Arrows point at the Document 1 row and up at the table from below.

Picture: the document-by-term count table with the handwritten "words => token => features". Worth keeping.

## Slide 15: Data Types

- Relational/Object
- Transactional Data
- Document Data
- Web & Social Network Data (in purple; the current item)
- Spatial Data
- Time Series

(This slide's list stops at Time Series; "Sequence Data" is missing.)

A network drawn as four circles joined by lines, each with three features in brackets:

- Jack (Industry, Networking, Analyst)
- Mary (Education, Data-Analysis, Mathematics)
- Jill (Education, Networking, Administration)
- John (Industry, Job-Search, Analyst)

Lines join Jack to Mary, Jack to Jill, Jack to John, and Mary to Jill. Jack has three links; John has one.

Table under it:

| | Work-Field | Purpose of Connect | Domain of work | No.of. Connections | Link to parent | ... |
| --- | --- | --- | --- | --- | --- | --- |
| John | Industry | Job-Search | Analyst | 1 | Jack | |
| Mary | Education | Data-Analysis | Mathematics | 2 | Jack, Jill | |

A red label "Categorical Nominal" with blue arrows to Work-Field, Purpose of Connect and Domain of work.

Ink: ticks over Industry, Networking and Analyst beside Jack; Jack circled; Mary and John underlined; a double arrow pointing at the network; a small mark over each column head of the table and an arrow at its rows.

Picture: the small social network of four people and the feature table it was built from. Worth keeping.

## Slide 16: Data Types

- Relational/Object
- Transactional Data
- Document Data
- Web & Social Network Data
- Spatial Data (in purple; the current item)
- Time Series
- Sequence Data

Table in a picture (call records):

| User | Call Type | Call Duration | Time Stamp | Tower Cell ID | Latitude | Longitude |
| --- | --- | --- | --- | --- | --- | --- |
| 9341959679262440000 | Voice | 10 | 2019-11-20 14:15:01 | 123456 | 12.97 | 77.58 |
| 9341959679262440000 | Text | 0 | 2019-11-19 11:10:09 | 123456 | 12.73 | 77.82 |
| 9221959659362440000 | Voice | 10 | 2019-11-20 14:15:01 | 324576 | 19.07 | 72.87 |

Ink: a tick beside "Spatial Data"; "Time Stamp" underlined with a small mark over it; "Latitude" and "Longitude" underlined and ticked.

Picture: the call record table with latitude, longitude and time stamp. Worth keeping.

## Slide 17: Data Types

- Relational/Object
- Transactional Data
- Document Data
- Web & Social Network Data
- Spatial Data
- Time Series (in purple; the current item)
- Sequence Data

A line chart titled "Sample Time Series Data & Visualisation", with a table under it.

| | Profit% | EmployeeAttritionRate | CreditScore |
| --- | --- | --- | --- |
| Jan 18 | 28.5 | 10 | 20 |
| April 18 | 35.9 | 42 | 50 |
| July 18 | 46.8 | 45 | 40 |
| Oct 18 | 50.7 | 5 | 45 |
| Jan 19 | 70.25 | 8 | 45 |
| April 19 | 75.85 | 45 | 20 |
| July 19 | 90.5 | 47 | 50 |

Ink: an arrow pointing right along the chart's time axis, and an arrow at the Jan 18 row.

Picture: a dark line chart, values 0 to 100, axis labels every two months from Jan-18 to Sep-19. Three lines with every point labelled: Profit% (blue) climbs from 28.5 to 90.5 and ends at 85.25; EmployeeAttritionRate (orange) jumps from 10 to 42 and 45, drops to 5 and 8, rises to 45 and 47, then falls to 7; CreditScore (grey) wanders between 20 and 50 and ends at 40. The chart has one more point than the table (85.25, 7 and 40, probably Oct 19); the table is cut off at the slide's bottom edge. Worth keeping.

## Slide 18: Data Types

- Relational/Object
- Transactional Data
- Document Data
- Web & Social Network Data
- Spatial Data
- Time Series
- Sequence Data (in purple; the current item)

Picture: a DNA sequencing trace (a chromatogram): four strips of overlapping coloured peaks, each strip with a row of base letters (A, T, C, G) and position numbers along its top, from about 180 to 500. The image is blurred; the letters cannot be read one by one.

Ink:

- "Genome => A T C G", and the pairings A with T and C with G drawn one above the other.
- A row of letters "a T C G G C A T C" with a brace under it labelled "Gene 1"; a brace and a dashed line run on to the right.
- A dashed line traced along the first strip of letters; arrows pointing into the trace; "Sequence Data" underlined.
- Along the bottom strip, two braces labelled G1 and G2 (the stretch of each gene); "expression value" with an arrow; and at the bottom left "G1" over "0.85" (a mark before the number may be "P1") and "G2" over "0.007".

Worth keeping: the trace and the handwritten notes on genes and expression values.

## Slide 19: Case Study - 1

Identify the Data Types and attribute types (title and subtitle in dark red)

A bank wishes to analyze its customer base for targeted marketing and needs to segment the customers based on its account information with its branch. Post analysis it might be interested to target potential customers of high income level possessing Titanium card types.

| Name | Gender | Service Rating | Is Priority Customer? | Card Type | Credit Score | Is Multiple Account Holder | Income Level | Region |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jack | Male | 5 | Yes | Platinum | 7.5 | Yes | Upper | BGLR |
| Jill | Female | 2 | Yes | Gold | 8.2 | No | Middle | DELHI |
| John | Male | 9 | No | Gold | 7 | Yes | Lower | BGLR |
| Mary | Male | 6 | No | Gold | 6.0 | No | Lower | BGLR |

(Some heads wrap badly on the slide: "Servic / e / Rating", "Platinu / m". The fourth row gives "Mary" as "Male", as printed.)

Ink (from a later class: the transcript ends before this slide is taught):

- A tick at the start of the paragraph; "customers" underlined.
- "Binary" splitting into "Symm." and "Asymmetric", with "F M" over "0 1" under it.
- "20°C => 10°C" and "0°C => interval" (a temperature in Celsius has no true zero, so it is interval).
- "Categorical" splitting into "Ordinal" and "Nominal"; "Quantitative" splitting into "Discrete" and "Continuous".
- Over each column head, its type: Name "Nominal"; Gender "Nominal, Binary (Symmetric)"; Service Rating "Discrete"; Is Priority Customer "Binary, asymmetric"; Card Type "Ordinal"; Credit Score "Continuous, quantitative (ratio)"; Is Multiple Account Holder "Binary, Asymmetric"; Income Level "Ordinal"; Region "Nominal".
- Under the Card Type column: "Silver", "Copper" (more card types). Ticks beside the BGLR rows and a dash beside DELHI.

Picture: the case study table with the attribute type written over each column. Worth keeping.

## Slide 20: Data Quality

Words in the picture: Quality (centre); Correct; Interpretable; Usable on Demand; Complete; Trustable; Consistent.

Ink (from a later class):

- Top left: "70 to 80% => Data preprocessing." with "70 to 80%" underlined.
- Left: "-> Data collection"; below it "NA" and a boxed "xxx".
- Top right, near "Correct" and "Interpretable": "MM/dd/yy", "dd/MM/YYYY", "15th Nov 2026" (one date written three ways).
- Far right: "Gender", then "M", "Male", "1", and "F", "female", "0" (one value coded several ways).
- Beside "Complete": "NaN's", "NA".
- An underline under each word in the circles, and an arrow out of "Correct".

Picture: a diagram of six blue circles round a centre circle "Quality", with arrows pointing out from the centre to each. Worth keeping.

## Slide 21: Data Quality

Words in the picture: Garbage in Garbage OUT

Ink (from a later class): the bag circled, a tick at the funnel, "ML" written on the machine, a cross over the pile.

Picture: an illustration. A hand drops a black rubbish bag into a funnel that feeds a cloud-shaped machine full of gears; out of its spout comes a heap of coloured rubbish bags. Not worth keeping.

## Slide 22: Data Quality ...

What kinds of data quality problems?
How can we detect problems with the data?
What can we do about these problems?

Examples of data quality problems:

- Noise and outliers
- Wrong data
- Fake data
- Missing values
- Duplicate data

Ink (from a later class): a tick beside "Noise and outliers", with "Noise" and "outliers" underlined; beside it, "fraudulent detection".

Picture: none

## Slide 23: Noise

For objects, noise is an extraneous object
For attributes, noise refers to modification of original values

- Examples: distortion of a person's voice when talking on a poor phone and "snow" on television screen
- The figures below show two sine waves of the same magnitude and different frequencies, the waves combined, and the two sine waves with random noise
  - The magnitude and shape of the original signal is distorted

Ink (from a later class): "snow" underlined; a tick by the first plot's title; a stroke across the third plot.

Picture: three line plots side by side, each against "time (seconds)" from 0 to 0.5. "Two sine waves": a red and a black sine wave, both between -1 and 1, the red one of higher frequency. "Observed signal (sum of the two sine waves)": one blue wave between about -2 and 2, with a repeating pattern of tall and short peaks. "Observed signal with noise": the same wave, jagged all over with random noise, between about -3 and 3. Worth keeping.

## Slide 24: Outliers

*Outliers* (orange italics) are data objects with characteristics that are considerably different than most of the other data objects in the data set

- **Case 1:** Outliers are noise that interferes with data analysis
- **Case 2:** Outliers are the goal of our analysis
  - Credit card fraud
  - Intrusion detection

Ink (from a later class): a short red stroke under each of the three circled points.

Picture: a scatter of five clouds of black points of different sizes and densities (one tight and dark, one large and loose, others between), and three single points far from every cloud, each circled in red. Worth keeping.

## Slide 25: Data Pre Processing

Section divider. Only the title (dark red).

Picture: none

## Slide 26: Preprocessing

- Preprocessing the data for ML involves both data engineering and feature engineering
- Data engineering : process of converting raw data into prepared data.
- Feature engineering : tunes the prepared data to create the features that are expected by the ML model

https://www.tensorflow.org/tfx/guide/tft_bestpractices

Ink (from a later class):

- Top right, a sketch of a data table: columns "x1 x2 x3 - - xn", rows "1 2 3 4 ... m", with brackets round it.
- Beside "Data Engineering": "-> good quality data".
- Beside "Feature Engineering": "-> normal distribution", "ML model ready".
- Underlines under "Data Engineering", "Feature Engineering" and "Machine Learning", and a tick over "Machine Learning".

Picture: a flow diagram of six boxes: "(Raw) Data" -> "Data Engineering" (gear icon) -> "Prepared Data" -> "Feature Engineering" (gear icon) -> "Engineered Features" -> "Machine Learning" (gear icon). Data boxes have a table icon. Worth keeping.

## Slide 27: Case study

*BITS WILP is in collaboration with multiple IT companies interested to upskill and level skill their employee through inducting them in tailored Mtech AIML program. Over a year of successful completion, the student are yet to complete another one semester and enroll in Dissertation to complete the program with certification.* ***Students of similar academic background irrespective of the time of enrollment, seems to score more or less in same range in every semester.*** (in blue) ***Accounting department requires to complete few academic year closure documentation for which, they would have to bill the collaborative organization based on the prospective no. of students who might be eligible for project semester.*** *As of current semester the students have completed their exams but the process is pending for grading. As Data analyst help accounts team to get necessary information with the given available data across all the collaborative program.*

Challenge 1 : Insufficient Training Data.
Idea : Trade-off algorithm vs Data readiness

(both lines in dark blue bold)

A boxed list on the right, headed "AttributesOfInterest":

Name, Gender, Age, DataOfBirth, Organisation, JobTitle, NatureOfJob, EntranceScore, EligibilityScore, PreviousDegree, WILPBatch, Section, IDS, MFML, ACI, ML, NLP, ..........

("DataOfBirth" is as printed. IDS, MFML, ACI, ML and NLP read as the names of semester subjects.)

Ink (from a later class):

- An arrow beside each attribute from Name to Section; ticks beside EligibilityScore and beside IDS to NLP.
- A brace joining Age and DataOfBirth (the same information twice).
- A brace joining IDS to NLP, with "-> Impute the missing values".
- At the foot of the list, "* CGPA =>" added.
- Under the paragraph: "> 5.5 CGPA", underlined. "students" and "eligible for project" are underlined in the text.
- Across the top: "weight", "height", "RBC", "HDL", "LDL", with "BMI" under weight and height and "Ratio" under HDL and LDL (features that can be combined).
- Three circles drawn along the bottom edge, one with a tick.

Picture: the case text with its attribute list and the handwritten notes. Worth keeping (for the handwriting; the text and list are typed above).

## Slide 28: Data Pre-processing

- Data Aggregation
- Data cleansing
- Instances selection and partitioning
- Feature tuning

Ink (from a later class): a tick beside "Data Aggregation".

Picture: none

## Slide 29: Data Aggregation

- Consider a data set consisting of transactions (data objects) recording the daily sales of products in various store locations (Minneapolis, Chicago, Paris, ...) for different days over the course of a year
- How can we aggregate this data? (in red)

Table in a picture, captioned "Data set containing information about customer purchases.":

| Transaction ID | Item | Store Location | Date | Price | ... |
| --- | --- | --- | --- | --- | --- |
| : | : | : | : | : | |
| 101123 | Watch | Chicago | 09/06/04 | $25.99 | ... |
| 101123 | Battery | Chicago | 09/06/04 | $5.99 | ... |
| 101124 | Shoes | Minneapolis | 09/06/04 | $75.00 | ... |
| : | : | : | : | : | |

Ink (from a later class):

- "Data Aggregation" underlined.
- "=> weight, height } BMI" and "length, [a second word, probably breadth] } area" (two features combined into one).
- A brace joining the two rows of transaction 101123; ticks on "Watch" and "Battery"; "$25.99" and "$5.99" underlined and joined by a brace (one transaction, two items).

Picture: the purchase table. Worth keeping.

## Slide 30: Data Aggregation

Python Group By Example

Source: Python for Data Analytics by Fabio Nelli

Ink (from a later class): "Group" underlined; a stroke on each SPLIT arrow; a tick over the final "value" column.

Picture: a split-apply-combine diagram. A key/value table (white 12, white 8, red 20, red 14, black 6, black 10) is split by "KEY = 'color'" into three groups, [12, 8], [20, 14] and [6, 10]. "APPLY" with "mean()" turns them into 10, 17 and 8. "COMBINE" stacks these into one column headed "value": 10, 17, 8. Worth keeping.

## Slide 31: Data cleansing

- Removing or correcting records of corrupted or invalid values from raw data
  - NOISY: containing noise, errors, or outliers .
    - e.g., Salary="-10" (an error)
  - INCONSISTENT: containing discrepancies in codes or names, e.g.,
    - Age="42", Birthday="03/07/2010"
    - Was rating "1, 2, 3", now rating "A, B, C"
    - discrepancy between duplicate records
  - INTENTIONAL (e.g., disguised missing data)
    - Jan. 1 as everyone's birthday
- Removing records that are missing a large number of columns
- Duplicate data

Ink (from a later class):

- "NOISY", "noise", "INCONSISTENT", "INTENTIONAL", "Jan. 1" and "missing a" underlined.
- Top right: "Date =>", "Gender =>", "NAN's", and "missing values".
- A box with "1" over "0", with "Y" under it; a box with "Yes" over "No", with "N" over it (one answer coded two ways).
- Left: "Salaries", with rows 1 to 5 holding 2000, 1000, 10000, 200000 and 5000. Row 4 (200000) is boxed and starred. Under it, "mean =>" and a number that cannot be read with confidence (perhaps 20000).
- Beside "Jan. 1 as everyone's birthday": "June", underlined.

Picture: the handwritten salary list with its outlier. Worth keeping (for the handwriting).

## Slide 32: Data cleansing

Three coloured labels on the left: "A mistake or a millionaire?" (yellow), "Missing values" (blue), "Inconsistent duplicate entries" (green).

Table on the right:

| Tid | Refund | Marital Status | Taxable Income | Cheat |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 10000K | Yes |
| 6 | No | NULL | 60K | No |
| 7 | Yes | Divorced | 220K | NULL |
| 8 | No | Single | 85K | Yes |
| 9 | No | Married | 90K | No |
| 9 | No | Single | 90K | No |

Row 5 is boxed in yellow (10000K: a mistake or a millionaire?), rows 6 and 7 in blue (missing values), and the two rows with Tid 9 in green (the same record twice, with different marital status).

Ink (from a later class): "10000K" and the first "NULL" circled; "Missing value" with a brace beside rows 6 and 7; arrows at rows 5, 6, 7 and 9; "Married" and "Single" in the Tid 9 rows underlined; a few ticks. A word over "Cheat" may be "Bank".

Picture: the table with its three coloured boxes, one per data quality problem. Worth keeping.

## Slide 33: Data cleansing

Imputing Missing values (in blue)

Table in a picture, with five coloured labels and arrows above it:

- "Insert missing records" (grey) points at the DATE column.
- "Replace with 0" (blue) points at air_mv_zero.
- "Replace with last known value" (green) points at air_mv_previous.
- "Replace with mean" (peach) points at air_mv_mean.
- "Interpolate based on splines" (red) points at air_expand.

| | DATE | air_mv | air_mv_zero | air_mv_previous | air_mv_mean | air_expand |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | JAN49 | 112 | 112 | 112 | 112 | 112 |
| 2 | FEB49 | 118 | 118 | 118 | 118 | 118 |
| 3 | MAR49 | 132 | 132 | 132 | 132 | 132 |
| 4 | APR49 | 129 | 129 | 129 | 129 | 129 |
| 5 | MAY49 | | 0 | 129 | 284.54385965 | 128.29783049 |
| 6 | JUN49 | 135 | 135 | 135 | 135 | 135 |
| 7 | JUL49 | | 0 | 135 | 284.54385965 | 144.73734152 |
| 8 | AUG49 | 148 | 148 | 148 | 148 | 148 |
| 9 | SEP49 | 136 | 136 | 136 | 136 | 136 |
| 10 | OCT49 | 119 | 119 | 119 | 119 | 119 |
| 11 | NOV49 | | 0 | 119 | 284.54385965 | 116.19900978 |
| 12 | DEC49 | 118 | 118 | 118 | 118 | 118 |
| 13 | JAN50 | 115 | 115 | 115 | 115 | 115 |
| 14 | FEB50 | 126 | 126 | 126 | 126 | 126 |
| 15 | MAR50 | 141 | 141 | 141 | 141 | 141 |

The three missing months (MAY49, JUL49, NOV49) are shaded grey, and each filled-in value is shaded in its method's colour. (The mean, 284.54, is far above every value shown here, from 112 to 148. It is presumably the mean of a longer series of which these 15 months are the start; the slide does not say.)

Ink (from a later class): the four methods numbered 1 to 4 in circles (0, last known value, mean, splines); "on splines" underlined; the three 0s underlined; curved arrows from each last known value down to the cell it fills; the three mean values boxed; "mean()" written under the table; "DATE" underlined. At the right, a sketch of a smooth curve crossing a pair of axes (perhaps a spline).

Picture: the table of one series with three gaps filled four ways. Worth keeping.

## Slide 34: Data cleansing

Handling outliers (univariate) (in blue; the title "Data cleansing" is dark red on this slide and the next three)

- IQR
  - Outliers are usually; a value higher/lower than 1.5 x IQR
- Z-score method (3 sigma)

Ink (from a later class): "IQR" underlined. A hand-drawn box plot headed "5 point summary": a box with lines marked Q1, Q2 and Q3, a whisker above and below, each marked "1.5", and a few dots below the lower whisker (outliers). Beside it, "Q3 - Q1" over "IQR".

Picture: the handwritten box plot. Worth keeping.

## Slide 35: Data cleansing

Handling outliers (univariate) using IQR (in blue)

**Interquartile Range (IQR)**:

- IQR = Q3 - Q1 (where Q1 is the 25th percentile and Q3 is the 75th percentile)

**Outlier Detection**:

- **Lower Bound**: Q1 - 1.5 * IQR
- **Upper Bound**: Q3 + 1.5 * IQR

**Example**:

- If Q1 = 10 and Q3 = 20, then IQR = 10
- Lower Bound = 10 - 1.5 * 10 = -5
- Upper Bound = 20 + 1.5 * 10 = 35
- Data points < -5 or > 35 are outliers

Ink (from a later class): wavy underlines under the two bound formulas.

Picture: none

## Slide 36: Exercise

Find the outlier in the following data using Inter-Quartile Range.
Data = 10,12, 11, 15,11,14,13,17,12,22,14,11.

(The worked answer is in dark red.)

1. Sort :10, 11, 11, 11, 12, 12, 13, 14, 14, 15, 17, 22
2. Median: (12+13)/2=12.5=Q2
3. Q1=11(25th percentile)
4. Q3=14.5(75th percentile)
5. IQR=Q3-Q1=3.5
6. Min=Q1-1.5IQR=5.75
7. Max=Q3+1.5IQR=19.75

Outlier=22

A box headed "Quartile Formula" (orange heading):

- The Quartile Formula For Q1 = 1/4 (n + 1)th term
- The Quartile Formula For Q3 = 3/4 (n + 1)th term
- The Quartile Formula For Q2 = Q3 - Q1 (Equivalent to Median)

(Two points as printed. The Q2 line is wrong: Q3 - Q1 is the IQR, and the median is the 1/2 (n + 1)th term. And by the box's own formula, with n = 12, Q3 is the 9.75th term, 14.75; the worked answer's 14.5 is the midpoint of the 9th and 10th values. Either way 22 is the only value outside the bounds. "Min" and "Max" in steps 6 and 7 are the lower and upper bounds.)

Ink (from a later class):

- Arrows at "Data" and "Sort"; the data put in brackets; "22" circled; small figures over the sorted list mark positions 6 and 7 (the two middle values).
- "=> 12 datapoints".
- A sketch "x1 ... xn" with the middle circled, and a bracketed list from 1 to 22 near the formula box, with "n+1" written into the Q1 formula.
- "[5.75, 19.75]" (the range of normal values), and "Outlier=22" underlined.
- "=> Box plot, violin plot", "Normal distribution", "=> Histograms" (ways to see outliers).
- A small scatter of dots on two axes in the bottom right corner.

Picture: the worked exercise with the quartile formula box and handwritten notes. Worth keeping (for the formula box and handwriting; the steps are typed above).

## Slide 37: Data cleansing

Handling outliers (univariate) using 3 sigma (in blue)

**3 Sigma Rule**: Based on the properties of a normal distribution

- **Mean (μ) and **Standard Deviation (σ** (as printed: the line has a stray "**" and is cut off at the right)

> 99% of the observations of a variable following a normal distribution lie within mean +/- 3 X standard deviation (in red bold)

**Outlier Detection**:

- **Lower Bound**: μ-3σ
- **Upper Bound**: μ+3σ

**Example Calculation**:

- If μ=50 and σ=5, then:
  - Lower Bound = 50 - 3 * 5 = 35
  - Upper Bound = 50 + 3 * 5 = 65
- Data points < 35 or > 65 are outliers

(The usual figure for mean plus or minus 3 standard deviations is about 99.7%; the slide says 99%.)

Ink (from a later class; red, blue and purple): "99%" underlined in purple; a red bell curve drawn over the slide, its peak labelled "mean μ"; blue dashed lines and arrows across it marked "2SD", "3SD", "1SD" and what looks like "68%"; purple circles round both tails; purple marks under σ in the two bounds.

Picture: a printed normal curve with its axis marked from -4σ to 4σ. The middle 50% lies between -0.6745σ and 0.6745σ, with 24.65% on each side out to -2.698σ and 2.698σ, and arrows marked "Outlier" beyond those points. (This picture shows where the 1.5 x IQR bounds of slide 35 fall on a normal curve, about 2.7σ from the mean, not the 3σ bounds the text describes.) Worth keeping.

## Slide 38: Instances selection and partitioning

training, evaluation (validation), test sets (in blue bold)

Challenge: Non-representative Training Data .
Idea : Training Data be representative of the new cases we want to generalize

- Small sample size leads to sampling noise. Increase sampling size.
- If sampling process is flawed, even large sample size can lead to sampling bias

(The lines above are in dark blue.)

The key principle for effective sampling is the following:

- Using a sample will work almost as well as using the entire data set, if the sample is representative ("representative" in orange)
- A sample is representative if it has approximately the same properties (of interest) as the original set of data ("representative" in orange)

Labels under the pictures: 8000 points; 2000 Points; 500 Points

Ink (from a later class): "Instances" and "selection" underlined in purple; "sampling" and "representative" underlined; "subspace" written after the first "representative"; a tick or stroke under each of the three pictures.

Picture: the same shape (what look like letters) drawn with dots three times, using 8000, 2000 and 500 points. At 8000 the shape is solid and clear, at 2000 it is still readable, at 500 it is hard to make out. Worth keeping.

## Slide 39: Instances selection and partitioning

Sampling - Frequently Used (in blue bold)

Labels beside the pictures: Simple Random Type; Stratified Sampling Type; Clustered Sampling Type

Ink (from a later class):

- "(1) Random Sample" and "(2) Systematic" written over "Simple Random Type", with an arrow to it; "7th element" over the red column; an arrow at each row of figures.
- "(3)" before "Stratified Sampling Type", with "- class" above it; "C1", "C2", "C3", "C4" beside the four bands, with a number before each that cannot all be read.
- "(4)" before "Clustered Sampling Type", which is underlined; "20%" written by each cluster, with "500" and "200" by two of them.

Picture: three illustrations. "Simple Random Type": a grid of black human figures, 4 rows of 10, with one whole column shaded red (the ink calls this systematic: every 7th). "Stratified Sampling Type": four coloured bands of grey figures (yellow, teal, navy, grey), with a few figures in each band coloured red (a sample from every band). "Clustered Sampling Type": four blue discs of green blocks joined by lines (whole groups). Worth keeping.

## Slide 40: Instances selection and partitioning

Sampling - Imbalanced Training Set (in blue bold)

**Scenario** : Building Classifiers with Imbalanced Training Set

Modify the distribution of training data so that rare class is well-represented in training set

- Under sample the majority class
- Over sample the rare class

Ink (from a later class):

- A star before "Scenario"; "Imbalanced", "training", "well-represented", "Under", "majority class" and "Over sample" underlined.
- "No" beside "Under sample the majority class"; "Yes" beside "Over sample the rare class".
- Right side: "200", with arrows to "2 Yes" and "198 No" (2 cases of the rare class in 200).
- Top right: "500", "2" and a third number (perhaps 498), with a dashed line to a small sketch that cannot be read.

Picture: none (the handwriting is described above).

## Slide 41: Feature tuning

Feature Scaling (in blue bold)

To map the continuous values from one range to target range to easily compare and fit in apt distribution to enable statistical processing

Note: Scaling the target values is generally not required

Formulas in the picture:

- Normalization: X_new = (X - min_A) / (max_A - min_A) x (new_max_A - new_min_A) + new_min_A
- Standardization: X' = (X - Mean) / Standard deviation

Ink (from a later class): "MinMax Normalization" beside "Normalization"; "Z-score" beside "Standardization"; a tick and an underline under max_A - min_A; a tick on each of the three small plots.

Picture: three parts.

1. A tree: "Feature scaling" splits into "Normalization" and "Standardization", each with its formula under it.
2. Three small scatter plots with labels: "Actual Data" (points spread over the upper right quarter), "After normalizing" (the points squeezed into a small box between 0 and 1 on both axes), "After standardization" (the points in a box centred on the origin, on both sides of each axis).
3. A column "length" with values 168.8, 180.0, 168.8, and three arrows to three new columns: "Simple feature scaling" gives 0.93, 1, 0.93; "Min-max" gives 0.84, 0.9, 0.84; "Z-score" gives 7.2, 12, 7.2. (Simple scaling here is each value divided by the largest. The min-max and z-score columns do not follow from these three numbers alone: min-max on them would give 0, 1, 0. They were presumably worked out over a longer column.)

Worth keeping.

## Slide 42: Feature tuning

Feature Scaling - Normalization Vs Standardization (in blue bold)

- Normalization
  - when approximate upper and lower bounds on data is known
  - When data is approximately uniformly distributed across that range. E.g age. Not to be used on skewed attribute e.g. income
  - when the algorithms do not make assumptions about the data distribution e.g. (KNN,NN)
  - scales in a range of [0,1] or [-1,1]
- Standardization
  - used when algorithms make assumptions about the data distribution (Gaussian distribution)
  - not bounded by range
  - less affected by outliers

Note: (in blue)
Fit the scalers to the training data only
Use them to transform the training set and the test set

Picture: none

## Slide 43: Feature tuning

Feature Scaling - Normalization Vs Standardization (in blue bold)

**Min-max normalization**: to [new_minA, new_maxA]

v' = (v - minA) / (maxA - minA) x (new_maxA - new_minA) + new_minA

Ex. Let income range $12,000 to $98,000 normalized to [0.0, 1.0]. Then $73,000 is mapped to

(73,600 - 12,000) / (98,000 - 12,000) x (1.0 - 0) + 0 = 0.716

**Z-score normalization/Standardization** (μ: mean, σ: standard deviation):

v' = (v - μA) / σA

Ex. Let μ = 54,000, σ = 16,000. Then

(73,600 - 54,000) / 16,000 = 1.225

**Normalization by decimal scaling**

v' = v / 10^j    Where j is the smallest integer such that Max(|v'|) < 1

(The text says $73,000 but both worked examples use 73,600. The answers 0.716 and 1.225 are right for 73,600.)

Ink (from a later class):

- Ticks beside the three headings; "Min-max normalization" and "Z-score" underlined; ticks and underlines over each part of the min-max formula; "$12,000", "$98,000" and "[0.0, 1.0]" underlined.
- "[0, 5]", boxed and underlined, beside "[0.0, 1.0]" (another target range).
- "x2" with an arrow near "$73,000".
- Beside the z-score formula: "mean = 0", "SD = 1", with arrows.
- "16,000" and "1.225" underlined; ticks over 73,600 and 54,000.
- Under the decimal scaling line: "73000 / 10^5 => 0.73", underlined.

Picture: the formulas and worked examples (typed above) with handwritten notes. Not worth keeping: the text says it all.

## Slide 44: Feature Engineering

Section divider. Only the title (dark red).

Picture: none

## Slide 45: Feature Engineering

Feature engineering needed for coming up with a good set of features - Irrelevant Features

- Feature extraction
  - Dimensionality reduction
- Feature selection
  - more useful features to train on among existing features.
- Feature Construction
  - Combine existing features to produce a more useful one
- Feature Transformation

Ink (from a later class): a tick beside each of the four headings.

Picture: none

## Slide 46: Case study

**Input:**
WILP student details enrolled in Mtech AIML program.

**Analysis:**
Predict the GPA of the AIML students in Semester3 to estimate the no. of students who might enroll in dissertation

**Observation:**
Students with similar educational background tend to perform same in the exams

A boxed list on the right, headed "AttributesOfInterest":

Name, Gender, Age, DataOfBirth, Organisation, JobTitle, NatureOfJob, EntranceScore, EligibilityScore, PreviousDegree, WILPBatch, Section, ISM, MFML, ACI, ML, NLP, ..........

(The same list as slide 27, except that "IDS" there is "ISM" here.)

Ink (from a later class): a tick by the list's heading and an arrow at "Observation".

Picture: none

## Slide 47: Feature Engineering - Extraction

**Curse of Dimensionality**

- Reducing the number of features by creating lower-dimension
- When dimensionality increases, data becomes increasingly sparse in the space that it occupies
- Solution : Dimensionality Reduction techniques: e.g Principal Components Analysis (PCA)

The same "AttributesOfInterest" list as slide 46, on the right.

Ink (from a later class): "PCA" underlined; a sketch of a data table with rows numbered 1, 2, 3 ... n and columns running to p, with "n<p" (or "n<<p") beside it; along the bottom, "small n, large p => curse of dimensionality".

Picture: none (the handwriting is described above).

## Slide 48: Feature Engineering - Selection

- Selecting a subset of the input features for training the model
  - Handle Redundant features
  - Remove Irrelevant feature
  - dropping features (missing a large number of value)

*dataframe= dataframe*.drop([*'COLNAME-1','COLNAME-2'*],axis=1) (in dark blue)

The same "AttributesOfInterest" list as slide 46, on the right, with most items struck through in print: Name, Gender, Age, DataOfBirth, Organisation, JobTitle, NatureOfJob, EntranceScore, EligibilityScore, WILPBatch and Section are crossed out. PreviousDegree, ISM, MFML and ACI are not; ML and NLP are printed in red.

Ink (from a later class): ticks beside the three sub-bullets; an arrow at "PreviousDegree"; a brace joining ISM to NLP.

Picture: none (the list and its strike-through are typed above).

## Slide 49: Feature Engineering - construction

- Creating new features by using techniques
  - Polynomial expansion (by using univariate mathematical functions)
  - Feature crossing (to capture feature interactions)
  - Features can also be constructed by using business logic from the domain of the ML use case.

Ink (from a later class): "weight, height" written under the list.

Picture: none

## Slide 50: Feature Engineering - Transform

Three boxed lists side by side, each headed "AttributesOfInterest":

| First box | Second box | Third box |
| --- | --- | --- |
| PreviousDegree | PreviousDegree | PreviousDegree |
| SEM-1-Total | SEM-1-GPA | S1-isComplete |
| SEM-2-Total | SEM-2-GPA | S2-isComplete |
| SEM-3-Total | SEM-3-GPA | S3-isComplete |
| CGPA | CGPA | CGPA |
| isEligibleForDissertation | isEligibleForDissertation | isEligibleForDissertation |

(The same three semester features shown three ways: total marks, GPA, and whether the semester is complete.)

Ink (from a later class): ticks beside the three SEM totals; arrows from each box to the next; "Yes", "Yes", "No" beside S1-isComplete, S2-isComplete and S3-isComplete.

Picture: none (the boxes are typed above).

## Slide 51: Feature Engineering - Transform

Encoding Numerical Features (in blue)

- **Discretization** : Convert continuous attribute into a discrete attribute
  - Naive Bayes, decision trees and their ensembles including Random forest, Minimum distance classifiers or KNN prefer discrete features.
  - Also known as binning' or 'bucketing' (the first opening quote is missing, as printed)
  - To handle outliers.
  - To improve the value spread i.e., spread of data
- Discretization involves converting the raw values of a numeric attribute (e.g., age) into
  - interval labels (e.g., 0-10, 11-20, etc.) OR (in dark red)
  - conceptual labels (e.g., youth, adult, senior) (in dark blue)

Ink (from a later class): "Age => COVID 19" at the top right, underlined; "Discretization", "binning", "bucketing" and "0-10" underlined; "kids" and "teens" written over the interval labels, with arrows.

Picture: none

## Slide 52: Feature Engineering - Transform

Encoding Numerical Features (in blue)

**Simple Discretization: Binning**

- Equal-width (distance) partitioning
  - Divides the range into *N* intervals of equal size: uniform grid ("uniform grid" in grey-green)
  - if *A* and *B* are the lowest and highest values of the attribute, the width of intervals will be: *W* = (*B* - *A*)/*N*.
  - The most straightforward, but outliers may dominate presentation
  - Skewed data is not handled well
- Equal-depth (frequency) partitioning
  - Divides the range into N intervals, each containing approximately same number of samples
  - Good data scaling

Ink (from a later class): "Equal-width" and "Equal-depth" underlined.

Picture: none

## Slide 53: Feature Engineering - Transform

Encoding Numerical Features (in blue)

(This slide and the next two have no header graphic and no footer. Below the title the whole slide is one picture of text; it is typed here.)

1. Equal Width (distance) binning
   - Each bin has equal width.
   - width = interval = (max - min) / #bins
   - Highly sensitive to outliers.
   - If outliers are present, the width of each bin is large, resulting in skewed data.
2. Equal Depth (frequency) binning
   - Specify the number of values that have to be stored in each bin.
   - Number of entries in each bin are equal.
   - Some values can be stored in different bins.

Ink (from a later class): "=> √n = bins" at the top right (a rule of thumb for the number of bins); ticks over "max" and "min"; "#bins" and "frequency" underlined.

Picture: none (the picture is text, typed above).

## Slide 54: Feature Engineering - Transform

Encoding Numerical Features (in blue)

Discretize the following data into 3 discrete categories using binning technique.
70, 70, 72, 73, 75, 75, 76, 76, 78, 79, 80, 81, 53, 56, 57, 63, 66, 67, 67, 67, 68, 69, 70, 70.

(24 values. The text is a picture on the slide.)

Ink (from a later class): "bin = 3" with an arrow to "3 discrete", which is underlined; an arrow under the data; "√24".

Picture: none (the picture is text, typed above).

## Slide 55: Feature Engineering - Transform

Encoding Numerical Features (in blue)

Table in a picture (the answer to slide 54):

| Method | | Bin1 | Bin 2 | Bin 3 |
| --- | --- | --- | --- | --- |
| Original Data | 53, 56, 57, 63, 66, 67, 67, 67, 68, 69, 70, 70, 70, 70, 72, 73, 75, 75, 76, 76, 78, 79, 80, 81 | | | |
| Equal Width | width= 81-53 = 28; 28/3 = 9.33 | [53, 62) = 53, 56, 57 | [62, 72) = 63, 66, 67, 67, 67, 68, 69, 70, 70, 70, 70 | [72, 81] = 72, 73, 75, 75, 76, 76, 78, 79, 80, 81 |
| Equal Depth | depth = 24 /3 = 8 | 53, 56, 57, 63, 66, 67, 67, 67 | 68, 69, 70, 70, 70, 70, 72, 73 | 75, 75, 76, 76, 78, 79, 80, 81 |

(On the slide the sorted data fills one wide row across the top. The bin edges 62 and 72 are 53 + 9.33 and 53 + 18.67 rounded; the bins come out the same either way.)

Ink (from a later class):

- Top: "max - min / bin", "bins = 3 => (81 - 53) / 3 = 28/3", "bin1 => [53, 53 + 28/3) ... [53, 62)", "bin2 => [62, 62 + 28/3 ..." (cut off at the edge).
- Under the table: "24/3 = 8"; a "[" labelled "Inclusive" and a ")" labelled "Exclusive" (what the brackets in the bin ranges mean).
- Underlines along the original data, under 28 and 9.33, under the bin edges and under each equal depth bin.

Picture: the worked binning table with the handwritten working. Worth keeping.

## Slide 56: Feature Engineering - Transform

Encoding Categorical Features (in blue)

- Binarization maps a categorical attribute into one or more binary variables - One Hot/ Dummy Encoding
- Categorical features to a numeric representation - Label Encoding

Tables in pictures. One hot encoding, before and after:

| Car | Fuel |
| --- | --- |
| A | Gas |
| B | Diesel |
| C | Gas |
| D | gas |

| Car | Fuel | | Gas | Diesel |
| --- | --- | --- | --- | --- |
| A | Gas | .... | 1 | 0 |
| B | Diesel | .... | 0 | 1 |
| C | Gas | .... | 1 | 0 |
| D | gas | .... | 1 | 0 |

Label encoding, before and after:

| Fuel | Fuel |
| --- | --- |
| Gas | 1 |
| Diesel | 2 |
| Gas | 1 |
| gas | 3 |

(Row D's "gas" is lower case in every table. One hot encoding counts it as Gas; label encoding gives it its own code, 3. The slide does not comment on this.)

Ink (from a later class): "Gas, Diesel" over the first table; "x1 x2 x3 x4" over the columns of the second, with "Fuel" crossed out; "n x p", underlined, at the right; underlines on the heads and codes; wavy lines and braces at the lower right that cannot be read.

Picture: the one hot and label encoding tables. Worth keeping.

## Slide 57: ML Workflow

Section divider. Only the title (dark red).

Picture: none

## Slide 58: ML workflow

1. Should I use ML on this problem?
   - Is there a pattern to detect?
   - Can I solve it analytically?
   - Do I have data?
2. Gather and organize data.
3. Preprocessing, cleaning, visualizing.
4. Choosing a model, loss, regularization, ...
5. Optimization
6. Hyperparameter search
7. Analyze performance and mistakes, and iterate back to step 5 (or 3)

(The same steps as slide 57 of the module 1 deck.)

Picture: none

## Slide 59: Example: Marks prediction

Data: survey, marks from previous years
Process the data

- training set; test set (in red)
- representation of input features; output

Choose form of model: linear regression ("linear regression" in red)
system's performance evaluation: objective function ("objective function" in red)
optimize performance by setting appropriate parameters: Optimization ("Optimization" in red)
Evaluate on test set: generalization ("generalization" in red)

Picture: none

## Slide 60: Few Terminologies

Section divider.

Few Terminologies (dark red)
(To interpret the jargons in the prescribed text book)

Picture: none

## Slide 61: Terminologies

The list below is a picture of text on the slide:

- **Training example.** An example of the form ⟨x, f(x)⟩.
- **Target function (target concept).** The true function f.
- **Hypothesis.** A proposed function h believed to be similar to f.
- **Concept.** A boolean function. Examples for which f(x) = 1 are called **positive examples** or **positive instances** of the concept. Examples for which f(x) = 0 are called **negative examples** or **negative instances.**
- **Classifier.** A discrete-valued function. The possible values f(x) ∈ {1, ..., K} are called the **classes** or **class labels**.
- **Hypothesis Space.** The space of all hypotheses that can, in principle, be output by a learning algorithm.
- **Version Space.** The space of all hypotheses in the hypothesis space that have not yet been ruled out by a training example.

Table in a picture, top right:

| Amount taken | Period | Credit Score | Defaulter |
| --- | --- | --- | --- |
| 40 lakhs | 5 years | 1000 | No |
| 10 Lakhs | 5 months | 550 | YES |
| 80 Lakhs | 3 years | 950 | No |
| 20 Lakhs | 4 years | 1500 | No |

The "Defaulter" head and its values are in orange (the target).

Picture: the loan table (and the definitions, as a picture of text). Worth keeping.

## Slide 62: Inductive Learning Hypothesis

Any hypothesis found to approximate the target function well over a sufficiently large set of training examples will also approximate the target function well over other unobserved examples (in dark red bold)

**Inductive learning** or "**Prediction**":

- **Given** examples of a function *(X, F(X))*
- **Predict** function *F(X)* for new examples *X*

- Classification (in blue)
  - *F(X)* = Discrete
- Regression (in blue)
  - *F(X)* = Continuous
- Probability estimation (in blue)
  - *F(X)* = Probability*(X):*

Picture: none

## Slide 63: Inductive Learning Hypothesis

- Target Concept
- Discrete : f(x) ∈ {Yes, No, Maybe} (the current item, in blue; "Classification" beside it, in blue)
- Continuous : f(x) ∈ [20-100] ("Regression" beside it)
- Probability Estimation : f(x) ∈ [0-1]

Table in a picture:

| Sky | AirTemp | Humidity | Wind | Water | Forecast | EnjoySport? |
| --- | --- | --- | --- | --- | --- | --- |
| Sunny | Warm | Normal | Strong | Warm | Same | Yes |
| Sunny | Warm | High | Strong | Warm | Same | Yes |
| Rainy | Cold | High | Strong | Warm | Change | No |
| Sunny | Warm | High | Strong | Cool | Change | Yes |

Picture: the table, with a yes/no target column (classification). Worth keeping.

## Slide 64: Inductive Learning Hypothesis

The same list as slide 63, with "Continuous" and "Regression" now in blue (the current item).

Table in a picture:

| Sky | AirTemp | Altitude | Wind | Water | Forecast | Humidity |
| --- | --- | --- | --- | --- | --- | --- |
| Sunny | Warm | Normal | Strong | Warm | Same | 60 |
| Sunny | Warm | High | Strong | Warm | Same | 75 |
| Rainy | Cold | High | Strong | Warm | Change | 70 |
| Sunny | Warm | High | Strong | Cool | Change | 45 |

(The third column is renamed "Altitude" but keeps the Normal/High values of slide 63's Humidity column; Humidity becomes the last column, a number to predict.)

Picture: the table, with a number as the target (regression). Worth keeping.

## Slide 65: Inductive Learning Hypothesis

The same list as slide 63, with "Probability Estimation" now in blue (the current item).

Table in a picture:

| Sky | AirTemp | Humidity | Wind | Water | Forecast | P(EnjoySport =Yes) |
| --- | --- | --- | --- | --- | --- | --- |
| Sunny | Warm | Normal | Strong | Warm | Same | 0.95 |
| Sunny | Warm | High | Strong | Warm | Same | 0.7 |
| Rainy | Cold | High | Strong | Warm | Change | 0.5 |
| Sunny | Warm | High | Strong | Cool | Change | 0.6 |

Picture: the table, with a probability as the target. Worth keeping.

## Slide 66: References

- Chapter 1 - Machine Learning, Tom Mitchell
- Chapter 1, 2 - Introduction to Machine Learning, 2nd edition, Ethem Alpaydin
- Chapter 1 - Pattern Recognition & Machine Learning Christopher M. Bhishop

Footer on this slide: BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956 (printed over the usual footer, so the two overlap).

("Bhishop" is as printed.)

Picture: none

## Slide 67: Thank you !

Closing slide. Only the words "Thank you !".

Picture: none

## Taught in week 2

The instructor opened this deck at 01:24:47 and taught to the end of the lecture (02:07:45).

- Slides 4 to 18: 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18.
  - 4 (agenda) at 01:24:47; 5 and 6 (three components, ML in practice) from 01:25:48; 7 (IID, the genes example, the list of data types) from 01:26:50; 8 (names for rows and columns) from 01:35:49; 9 (feature types, interval and ratio) from 01:39:18; 11 (dimension, sparsity, resolution, size) from 01:41:04; 12 to 18 (one slide per data type) from 01:51:40.
  - Slide 10 (discrete and continuous) is not described on screen and has no ink. Its content was said while slide 9 was up, so it was probably passed quickly.
- Slide 19 (Case Study - 1) was put on screen at 02:05:31, and the instructor said the next class starts from it. It was not taught.
- Slides 1 to 3 (title, disclaimer, course plan) are not mentioned; the transcript picks up at the agenda.

## Pictures worth keeping

Slides whose picture shows something the slide text does not. Title-only and text-only slides are left out, and so are slides whose ink is only ticks, underlines or a few words (all typed out above).

- A printed chart, diagram, illustration or table drawn as a picture: 8, 12, 13, 14, 15, 16, 17, 18, 20, 23, 24, 26, 29, 30, 32, 33, 37, 38, 39, 41, 55, 56, 61, 63, 64, 65.
- Handwriting that adds a sketch, a table or a worked example: 7, 9, 11, 19, 27, 31, 34, 36. (Slides 8, 12, 13, 14, 18 and 55 in the list above also carry handwriting of this kind.)

Of these, the slides taught in week 2 are 7, 8, 9, 11, 12, 13, 14, 15, 16, 17 and 18.
