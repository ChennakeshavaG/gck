# Slides: Machine Learning, M1: Introduction (lecturer B)

Typed out from `slides.pdf` (61 pages, one slide per page). This is lecturer B's copy of the
module 1 deck, "M1: Introduction" (course AIML CZG565), used in week 1 (2026-10-24). No
pictures are saved with this file yet; the list at the end names the ones worth keeping.

Notes on this copy:

- It is the same deck lecturer A used (`week-01-draft/working_folder/slides.md`, 60 slides),
  with these changes:
  - B has her own title slide (slide 1).
  - B has one extra slide, slide 8: a picture comparing AI, data science and machine
    learning. A has no such slide.
  - The common use cases (slides 10 to 13) come straight after the agenda (slide 9). In A's
    deck they come after the applications slides.
  - The market segmentation example sits in the unsupervised learning section (slide 40),
    not among the supervised examples, and the two "Unsupervised Learning" slides are in the
    other order (the clustering goal is slide 38, the customer picture slide 39).
  - Slide 5 prints "Best 2 of 3 quizzes" (A: "Best of 2 quizzes") and does not print "Closed
    Book" or "Open Book". Slide 37 says "a real value" (A: "a value").
  - Fifteen slides lack the credit or source line that A's copy prints: slides 18, 19, 20,
    34, 39, 46, 47, 49, 50, 51, 52, 53, 54, 55 and 56. Each is noted below.
- Most slides carry the footer "BITS Pilani, Pilani Campus" and a header graphic with the
  words "innovate, achieve, lead". They are not repeated below. Slides 5, 6 and 7 have
  neither.
- The PDF has no speaker notes.
- Many slides carry handwritten ink in red and dark blue, added by the lecturer while
  teaching. Where it can be read it is noted under `Ink:`; where it cannot, that is said.
  This copy was saved after the week 2 class (2026-10-31), not straight after week 1. In
  week 2 the lecturer went back over slides 33 to 42 and then taught the rest of the deck,
  writing on it again. So:
  - ink on slides 3 to 32 is from week 1, and matches the week 1 transcript;
  - ink on slides 33 to 42 may be from either class (where a transcript shows which, it is
    said);
  - ink on slides 43 to 59 is from week 2, and matches the week 2 transcript.
- Names of people are left out: the lecturer's name on slide 1, the people in a screenshot on
  slide 13, a human driver's first name in a chart on slide 22, and the public figures named
  in the ink on slide 39. Published authors cited on the slides are kept.
- The slides use a spaced dash in a few titles and bullets. It is typed here as a hyphen.
  Subscripts are written as x1, y1, xn, yn, and with an underscore where a letter follows
  (s_t+1).

## Slide 1: Machine Learning, M1 : Introduction

BITS Pilani
Pilani Campus

Machine Learning
AIML CZG565
M1 : Introduction

[Lecturer's name, left out]
Assistant Professor
BITS Pilani

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS Pilani crest (Birla Institute of Technology and Science, Pilani).

In A's deck: slide 1, which has no course code and no lecturer's name.

## Slide 2: Machine Learning (Disclaimer and Acknowledgement)

Disclaimer and Acknowledgement

- The content for these slides has been obtained from books and various other source on the Internet
- I hereby acknowledge all the contributors for their material and inputs.
- I have provided source information wherever necessary
- I have added and modified the content flow to suit the requirements of the course and for ease of class presentation (in red)
- Students are requested to refer to the textbook and detailed content of this presentation deck over canvas (in red)

Picture: a small red warning triangle with the word "Disclaimer".

In A's deck: slide 2.

## Slide 3: Course Introduction

- Objective of course
  - Introduction to the basic concepts and techniques of Machine Learning
  - Gain experience in basics of doing independent study and research in the field of Machine Learning
  - Develop skills of using recent machine learning software tools to evaluate learning algorithms and model selection for solving practical problems
- Focus of this course
  - Strong Mathematical Foundations of ML algorithms
  - Structured Data Analytics
  - IDD (Independent & Identically Distributed Data)
- Topics not expected of this course
  - Unstructured Data Analytics
  - Time Series/Sequence Data Analytics
  - Deep Learning

Footer: 22 November 2023

Ink: "IDD" is struck through and "IID" written above it. "Text" with a double arrow beside "Unstructured Data Analytics". Ticks beside the second objective and the three focus items; underlines under "study", "research", "software tools", "Series" and "Deep Learning". On the right, a hand-drawn table headed "shopping cart": columns I1, I2, I3, I4 and more (items), rows numbered 1 to 4 (transactions). Row 1 reads 1, 0, 1; row 2 reads 0, 1; row 3 reads 0, 0, 1; row 4 is empty. The table records purchases as 1 (bought) and 0 (not bought), the lecturer's example of structured data.

Picture: none printed; the handwritten shopping cart table is the content.

In A's deck: slide 3 (same text, different ink).

## Slide 4: Course Plan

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

The M1 row is outlined with a red box (the module of this lecture).

Ink: a tick beside M1.

Picture: none

In A's deck: slide 4.

## Slide 5: Text books and Reference book(s)

| Label | Book |
| --- | --- |
| T1 | Tom M. Mitchell: Machine Learning, The McGraw-Hill Companies |
| R1 | Christopher M. Bishop: Pattern Recognition & Machine Learning, Springer |
| R2 | P. Tan, et al. Introduction to Data Mining, Pearson |
| R3 | C.J.C. BURGES: A Tutorial on Support Vector Machines for Pattern Recognition, Kluwer Academic Publishers, Boston. |

(On the slide the labels R2 and R3 have slipped out of line with the books: the Tan line has no label, R2 sits beside the first Burges line and R3 beside "Recognition, Kluwer Academic Publishers, Boston." The table above is the evident intended pairing.)

Evaluation scheme (items in red)

- Quiz (10% - Best 2 of 3 quizzes)
- Assignment (20% - 2 Assignments)
- Mid-semester exam (30%)
- Comprehensive exam (40%)

Ink: in the quiz line the "2" is overwritten with "1" and the "3" with "2", so it reads "Best 1 of 2 quizzes" (the better of two quizzes counts). To the right: "Assignment 1 - 5%" and "2 - 15%". After the exam lines: "closed book" (mid-semester) and "open book" (comprehensive). A tick beside T1 and "Tom M. Mitchell" underlined.

Picture: none printed; the handwritten corrections to the evaluation scheme are the content.

In A's deck: slide 5. A's copy prints "Best of 2 quizzes", "Closed Book" and "Open Book"; B's prints "Best 2 of 3" and corrects it by hand.

## Slide 6: Pre-requisites

- Linear algebra: vector/matrix manipulations, properties
- Calculus: partial derivatives
- Probability: common distributions; Bayes Rule
- Statistics: mean/median/mode; maximum likelihood

Ink: underlines under "Linear algebra", "Calculus", "Probability" and "Statistics".

Picture: none

In A's deck: slide 6.

## Slide 7: Lab Plan

| Lab No. | Lab Objective |
| --- | --- |
| 1 | End to End Machine Learning |
| 2 | Linear Regression and Gradient Descent Algorithm |
| 3 | Logistic Regression Classifier |
| 4 | Decision Tree |
| 5 | Naïve Bayes Classifier |
| 6 | Random Forest |

- Labs not graded
- Most of the Lab recordings available at CSIS virtual labs
- Webinars will be conducted for lab sessions
- Labs will be conducted in Python

Ink: a bracket joining labs 1 to 3, and a tick after each of labs 1, 2 and 3.

Picture: none (the table is ordinary slide text)

In A's deck: slide 7.

## Slide 8: AI vs. Data Science vs. Machine Learning

The whole slide below the header is one picture; its title is part of the picture.

Text inside the picture:

Data Science
- Collection, preparation, and analysis of data
- Leverages AI/ML, research, industry expertise, and statistics to make business decisions

Artificial Intelligence
- Technology for machines to understand/interpret, learn, and make 'intelligent' decisions
- Includes Machine Learning among many other fields

Machine Learning
- Algorithms that help machines improve through supervised, unsupervised, and reinforcement learning
- Subset of AI and Data Science tool

Ink: the three circle labels are underlined. On the right, a bell curve drawn above a box containing "x" (the lecturer's example of an algorithm X that needs normally distributed data). At the bottom: "Applications of AI => Siri, chatbots. ML => Recomm. DS => fraud detc." (recommendation, fraud detection).

Picture: three nested circles. The largest, dark navy, is "Data Science"; inside it a smaller one is "Artificial Intelligence"; inside that, a small yellow circle at the bottom is "Machine Learning". Dotted lines lead from each circle to its description.

In A's deck: none. This is the picture the week 1 transcript describes as "not in the slide deck" (machine learning inside AI, data science as a larger bubble).

## Slide 9: Agenda

- What is Machine Learning?
- Why Machine Learning is important?
- Types of Machine Learning
- Application Areas
- Issues in Machine Learning
- Demo Case study

Ink: beside "Types of Machine Learning": "=> Supervised", "Unsupervised" (ticked), "x semi-Supervised" (crossed, not covered in the course). Top right, bracketed: "1 Class label, 2 Gold standards, 3 Annotations, 4 Y" (other names for the class label). Bottom: a table headed "Student" with columns M1, M2, M3 (marks) and "PASS/Fail", rows S1, S2, S3 and more, and a tick, a cross and a tick in the pass/fail column. Bottom left, bracketed: "observation, Records, samples" (names for the rows).

Picture: none printed; the handwritten student table and lists of terms are the content.

In A's deck: slide 8.

## Slide 10: Common Use Cases

1. Applications in Smartphones
2. Transportation Optimization
3. Popular Web Services
4. Sales and Marketing
5. Security
6. Financial Domain

Ink: a tick beside each of the six items; underlines under "Smartphones", "Transportation", "Web" and "Security". Above the list: "1 Screen unlock, 2 Auto correction, 3 word prediction" (machine learning on smartphones). Bottom left, two fractions: "1/10,000" and "1/1000000" (the zeros in the second are hard to count; the lecturer spoke of one mistake in 10,000 being acceptable for card fraud, and not even one in 100 million for airport or military systems).

Picture: none printed; the handwritten lists and fractions are the content.

In A's deck: slide 18.

## Slide 11: Introduction to Machine Learning: Common Use cases - Security & Transaction Domain

- Self-Driving Cars
- Fraud Detection in Banking
- Email Filtering
- Dynamic Pricing in Travel

Derived Applications:

> Cyber Security
> Video Surveillance
> Object Detection

Caption beside the chart: Sentiment analysis on Product review of Mobile phone

Ink: "Self * properties" at the top right; ticks beside the four items and the three derived applications. Beside "Email Filtering": "Content", "urgency", "Distress" (signs of spam). Under the caption, bracketed: "Positive, Negative, Neutral", and "Sentiment" underlined.

Picture: three images.

1. A bar chart of review sentiment. Legend: Positive (blue), Negative (red), Neutral (green). A summary bar at the top is marked (43 / 4 / 3). Then one bar per feature, with counts as (positive / negative / neutral):

| Feature | Counts |
| --- | --- |
| BW/performance | (107 / 17 / 0) |
| BW/design | (12 / 0 / 0) |
| BW/theme | (10 / 1 / 0) |
| BW/weather | (13 / 2 / 0) |
| BW/dock | (14 / 6 / 0) |
| BW/update | (4 / 2 / 0) |
| BW/price | (3 / 0 / 0) |
| BW/service | (3 / 0 / 0) |
| BW/battery | (1 / 1 / 0) |
| BW/privacy | (0 / 1 / 0) |
| BW/GPS | (1 / 0 / 0) |

2. A road scene photograph above the same scene with every region coloured by what it is (semantic segmentation). Colour key: Sky, Building, Pole, Road Marking, Road, Pavement, Tree, Sign Symbol, Fence, Vehicle, Pedestrian, Bike.
3. An illustration of a hand holding a phone that shows a map route.

In A's deck: slide 19.

## Slide 12: Introduction to Machine Learning: Common Use cases - Customer Support Systems

- Apple's Siri
- Google Assistant
- Amazon's Alexa
- Google Duplex
- Microsoft's Cortana
- Samsung's Bixby

Derived Applications:

> Customer Support Query (Voice vs Text)
> Chatbots

Ink: none.

Picture: two images. Left, a screenshot of a railway chatbot called "Ask DISHA, Digital Interaction to Seek Help Anytime": a notice about cancelled trains and refunds, then "Namaste", "I am DISHA, Digital Interaction to Seek Help Anytime", a "Check Refund Status" button and a box "Enter your query here". Right, the logos of four voice assistants with the captions "Hey Cortana", "Hey Alexa", "Hey Siri", "Hey Google".

In A's deck: slide 20.

## Slide 13: Introduction to Machine Learning: Common Use cases - Recommendation Engines

- E-commerce sites like Amazon and Flipkart
- Book sites like Goodreads
- Movie services like IMDb and Netflix
- Hospitality sites like MakeMyTrip, Booking.com, etc.
- Retail services like StitchFix
- Food aggregators like Zomato and Uber Eats

Derived Applications:

> Personalized Marketing
> Personalized Banking

Ink: "commerce" and "Goodreads" underlined; a red zigzag line above "Derived Applications" (no words).

Picture: two screenshots. Top, an amazon.com "Recommended for You" panel: "Amazon.com has new recommendations for you based on items you purchased or told us you own", with four product covers (two books, two Blu-ray films). Bottom, a "People You May Know" panel from a professional network: four profile photographs with names, job titles and "Connect" buttons. The panel shows photographs and names of private people; the names are left out here.

In A's deck: slide 21.

## Slide 14: ML - What, When, Where ?

Section divider. Only the title.

Picture: none

In A's deck: slide 9.

## Slide 15: Introduction to Machine Learning: What is Machine Learning (ML)?

- The science (and art) of programming computers so they can *learn from data*
- More general definition
  Field of study that gives computers the ability to learn without being explicitly programmed
- Engineering-oriented definition
  Algorithms that improve their performance P at some task T with experience E
  A well-defined learning task is given by <P, T, E>

Slide credit: Pedro Domingos

Ink: "Filter - funnel - focus" across the top (the lecturer's name for the traditional approach). In the top "Computer" box: "Rules/logic". Between the diagrams: a column "S1, S2, S3, S4, S5" (students) with dashes, a column headed "class" with a tick and a cross, a box "Model", and "Supervised" written above "Machine Learning". Beside the lower "Output" arrow: "class label". In the lower "Computer" box: "Model". Beside the lower "Program" arrow: "Decisions, Prediction". Underlines under "programming", "learn from data", "Algorithms", "performance P", "task T", "experience E", "Traditional programming", "Data" and "Program".

Picture: two block diagrams, one above the other. Top, titled "Traditional programming": arrows "Data" and "Program" go into a box "Computer", and an arrow "Output" comes out. Bottom, titled "Machine Learning": arrows "Data" and "Output" go into a box "Computer", and an arrow "Program" comes out.

In A's deck: slide 10 (same text, different ink).

## Slide 16: Introduction to Machine Learning: Defining the Learning Tasks

Improve on task T, with respect to performance metric P, based on experience E

Example 1

T: Recognizing hand-written words
P: Percentage of words correctly classified
E: Database of human labelled images of handwritten words

Example 2

T: Categorize email messages as spam or legitimate.
P: Percentage of email messages correctly classified.
E: Database of emails, some with human-given labels

Ink: "human labelled images" underlined with an arrow to "annotated". "hand-written", "spam", "legitimate" and "messages" underlined; T, P and E of Example 2 underlined. In the digit grid, one digit in the green box and one of the two digits in the "A 7" box are circled.

Picture: a small grid of handwritten digits (five rows, 0 to 9, badly written). Boxes and labels point out hard cases: a green box round a row of digits labelled `All "2"s`, a red box labelled `A "3"`, a red box round two digits labelled `A "7"`, and a red box with the label `Actually a "3" not a "2"`. The same grid is shown larger on slide 26.

In A's deck: slide 11 (same text, different ink).

## Slide 17: Introduction to Machine Learning: Defining the Learning Tasks

Improve on task T, with respect to performance metric P, based on experience E

Example 3

T: Playing Checkers
P: Percent of games won against opponents
E: Games Played against itself

Example 4

T: Drive on public four-lane highways using vision sensors.
P: Average distance travelled before an error (as judged by human).
E: A sequence of images and steering commands recorded while observing a human driver

Ink: ticks beside T, P and E of Example 3. Across the middle: "10,000", "9900 Positive", "100 Negative", and "EDA" underlined (the lecturer's example of a data set where one class far outweighs the other, found by exploratory data analysis).

Picture: two overlapping photographs for Example 4: a car with a sensor unit on its roof and a person in the driver's seat, and cars on a multi-lane highway.

In A's deck: slide 12 (same text, different ink).

## Slide 18: Introduction to Machine Learning: Traditional Approach - Spam Filtering

Spam typically uses words or phrases such as "4U," "credit card," "free," and "amazing"

Solution

Write a detection algorithm for frequently appearing patterns in spams
Test and update the detection rules until it is good enough.

Challenge

Detection algorithm likely to be a long list of complex rules hard to maintain.

Ink: "free," underlined; ticks at "Study the problem" and "Launch!"; "Write rules" and "Evaluate" underlined.

Picture: a flowchart of the traditional approach. "Study the problem" -> "Write rules" (shaded red) -> "Evaluate" (a diamond). From "Evaluate", a smiling face leads up to "Launch!"; a sad face leads down to "Analyze errors", which loops back to "Study the problem".

In A's deck: slide 13. B's copy has no slide credit (A's credits Aurélien Géron, Hands-on machine learning with scikit-learn keras and tensorflow).

## Slide 19: Introduction to Machine Learning: ML Approach - Spam Filtering

Automatically learns phrases that are good predictors of spam by detecting unusually frequent patterns of words in spams compared to "ham"s

The program is much shorter, easier to maintain, and most likely more accurate.

Ink: "Train ML algorithm" is ringed; ticks at the "Data" box and beside "Launch!".

Picture: a flowchart of the machine learning approach. "Study the problem" -> "Train ML algorithm" (shaded green), with "Data" (a small scatter plot, shaded green) feeding into it by a dashed arrow -> "Evaluate solution" (a diamond). A smiling face leads up to "Launch!"; a sad face leads down to "Analyze errors", which loops back to "Study the problem".

In A's deck: slide 14. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 20: Introduction to Machine Learning: ML Approach - Spam Filtering

Automatically learns phrases that are good predictors of spam by detecting unusually frequent patterns of words in spams compared to "ham"s

The program is much shorter, easier to maintain, and most likely more accurate.

Ink: "automated" underlined.

Picture: a flowchart of a system that adapts by itself. "Data" (a small scatter plot) -> "Train ML algorithm" -> "Evaluate solution" (a diamond) -> smiling face -> "Launch!" -> "Update data" -> back to "Data" and to "Train ML algorithm". In the middle of the loop is an oval reading "Can be automated".

In A's deck: slide 15. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 21: Introduction to Machine Learning: Applications - Perspectives

Left heading (blue): Object Categorization

- Medical Diagnosis
- Transaction Analysis
- Recommendation System
- Speech - Text Processing

Right heading (blue): Sequence Prediction

- Forecasting
- Medical Research
- Recommendation System
- Content Management

(In B's copy the two headings sit cleanly on the left and right, each over its own list. In A's copy the word "Prediction" had wrapped under the left heading.)

Ink: "when to use ML" underlined, beside the title; "Organ Segmentation" between the two headings; "Sequence" underlined.

Picture: two photographs. Left, a room with a robot and household objects marked by coloured outlines (object recognition). Right, a presenter on a stage in front of a large screen showing a microphone icon and the word "Siri".

In A's deck: slide 16.

## Slide 22: Introduction to Machine Learning: Applications - Perspectives

Left heading (blue): Planning

- Navigation
- Path Finding
- Gaming
- Controlling

Right heading (blue): Problem Solving

- Pattern Recognition
- Optimization
- Decision System

Labels inside the pictures: Cleaning Robots; Laser Terrain Mapping; Learning from Human Drivers; Adaptive Vision; Stanley; and a human driver's first name (left out)

Ink: ticks beside the four planning items; "Cleaning" underlined.

Picture: a collage. Left, a cartoon humanoid robot dusting and vacuuming, captioned "Cleaning Robots". Right, a self-driving car in a desert with a red fan drawn in front of it, captioned "Laser Terrain Mapping"; a line chart captioned "Learning from Human Drivers" with two traces, one labelled with the human driver's first name and one labelled "Stanley" (the robot car; the small axis text reads roughly "Position on 2004 Grand Challenge Course (~2 miles of data)"); and a red and white terrain map with a curved path, captioned "Adaptive Vision".

In A's deck: slide 17.

## Slide 23: Why ML

Section divider. Only the title.

Ink: under the title, three handwritten lines: "To get efficient results", "To automate the task", "To reduce human efforts".

Picture: none printed; the three handwritten reasons are the content.

In A's deck: slide 22 (no ink there).

## Slide 24: When Do We Use Machine Learning?

ML is used when:

- Human expertise does not exist (navigating on Mars)
- Humans can't explain their expertise (Biometrics)
- Models must be customized (personalized medicine)
- Learning isn't always useful: (in red)
  - There is no need to "learn" to calculate payroll

Ink: underlines under "expertise", "Mars", "can't explain" and "customized".

Picture: three small photographs down the right side, one per bullet: a rover on Mars, a fingerprint being scanned, and medicine capsules with a DNA helix on them. A small round "home" button sits at the bottom right.

In A's deck: slide 23.

## Slide 25: Why only ML?

- Some tasks cannot be defined well, except by examples.
  - It is very hard to write programs that solve problems like recognizing a handwritten digit
  - What distinguishes a 2 from a 7?
  - How does our brain do it
- Hidden relationships and correlations in data
- large data makes it difficult for explicit encoding by humans (e.g., medical diagnostic)
- Continuous availability of new knowledge

Ink: small underlines under "2", "a 7", "Hidden" and "relationships".

Picture: none

In A's deck: slide 24.

## Slide 26: Pattern recognition

It is very hard to say what makes a 2

Slide credit: Geoffrey Hinton

Ink: the two digits in the red box in the fourth row are underlined.

Picture: a grid of handwritten digits, five rows, running from 0s in the top row to 8s and 9s in the bottom row, many of them badly formed. A green box surrounds eight digits in the second row (2s written in very different ways). Red boxes pick out single hard cases: one at the end of the first row, one at the start of the third row, and a pair in the fourth row. The slide gives no labels for the boxes here; slide 16 shows the same grid with labels (`All "2"s`, `A "3"`, `A "7"`, `Actually a "3" not a "2"`).

In A's deck: slide 25.

## Slide 27: Types of ML

Section divider. Only the title.

Picture: none

In A's deck: slide 26.

## Slide 28: Introduction to Machine Learning: Types : Inputs: Based on level of supervision

| Feedback | No Feedback | Delayed Feedback (rewards/penalty) |
| --- | --- | --- |
| Supervised | Unsupervised | Reinforcement |

Ink: ticks above "Supervised", "Unsupervised" and "Reinforcement"; "Supervised" and "Unsupervised" underlined; a mark on one cup in the first photograph. Bottom right: "Agent => Rat", "environment => world", "action => Run", "Reward => Sugar water" (the lecturer's example of a lab rat that learns to run in a wheel for sugar water).

Picture: four photographs of toy buttons and beads, one idea per column. Under "Supervised": a tray of six cups, each a different colour, with loose buttons and beads to be sorted into them (the labels are given). Under "Unsupervised": two piles of mixed coloured shapes, each with the shapes then laid out in rows by kind, and below them a heap of mixed coloured buttons (no labels given). Under "Reinforcement": a child on a carpet sorting coloured shapes onto mats marked with shape names.

In A's deck: slide 27 (same slide, different ink).

## Slide 29: Machine Learning - Examples

Objective: Employability Prediction

Features / Attributes / Predictors

- CGPA
- Communication Skills
- Aptitude
- Programming Skills

| S.No. | CGPA | Communication Skills | Aptitude | Programming Skills | Job Offered? |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.1 | Average | Good | Excellent | Yes |
| 2 | 8.4 | Good | Good | Good | Yes |
| 3 | 8.3 | Poor | Average | Average | No |
| 4 | 7.1 | Average | Good | Average | No |
| 5 | 8.2 | Good | Excellent | Excellent | No |

Ink: top right, "Sex, Height, weight, BMI": "Height" and "weight" are crossed out and "BMI" is boxed (height and weight are redundant once BMI is known). Ticks above each feature column; the headings underlined. "Yes/NO" beside the "Job Offered?" column. "8.3" is ringed, with "8.4" and a tick beside row 2 (a CGPA just 0.1 lower gets no offer). Arrows from "Good" to "Excellent" in row 1 and from "Good" to "Average" in row 4; underlines under 8.2, "Excellent" (twice) and "No" in row 5.

Picture: the table, with the ink.

In A's deck: slide 28 (same slide, different ink).

## Slide 30: Machine Learning - Examples

Objective : Predicting price of a used car

Features / Attributes / Predictors

- Brand
- Year (Mfg)
- Engine Capacity
- Mileage
- Distance travelled
- Cab?

| S.No | Brand | Year (Mfg) | Engine Capacity | Mileage | Distance travelled | Cab? | Price (in Rs.) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1. | Honda City ZX | 2008 | 1100 | 10.5 | 45000 | N | 3,50,000 |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |

(Rows 2 to 4 are empty on the slide.)

Ink: "Predict real value" at the right. Ticks above each feature column; "Brand" underlined; the "Price (in Rs.)" heading ringed and "3,50,000" underlined. A fifth row, numbered "5", drawn in dashed lines below the table.

Picture: the table, with the ink.

In A's deck: slide 29 (same slide, different ink).

## Slide 31: Introduction to Machine Learning: Supervised Learning: Classification

GOAL : Previously unseen records should be assigned a class as accurately as possible.

- Given (x1, y1), (x2, y2), ..., (xn, yn)
- Learn a function f(x) to predict y given x
  - y is categorical

Slide Credit: Eric Eaton

Ink: "f(x)" underlined. A dashed red vertical line drawn through the plot just left of the first red dot, labelled "15.5mm" at its foot (a trial cut-off on tumour size). Ticks on the two blue dots to the right of that line (benign tumours the cut-off would call malignant). An arrow beside "y=0 (benign)" and an arrow under "Tumor Size (x)".

Picture: a plot titled "Cancer (benign / malignant)". The horizontal axis is "Tumor Size (x)". The vertical axis has two levels: "y=0 (benign)" and "y=1 (malignant)". Six blue dots sit on the y=0 line at smaller tumour sizes, and five red dots sit at the y=1 level at larger tumour sizes. The two ranges overlap a little: the two largest blue dots lie under the two smallest red dots.

In A's deck: slide 31 (same slide, different ink).

## Slide 32: Introduction to Machine Learning: Supervised Learning: Classification

- Given (x1, y1), (x2, y2), ..., (xn, yn)
- Learn a function f(x) to predict y given x
  - y is categorical

Boxed note: Learnt classifier
If x>T, malignant else benign

Ink: "f(x)", "y" and "x" underlined. A dashed red line slopes down from the upper left (near the y=1 level) to the lower right (past the last blue dot), with one arrow pointing up towards the red dots and one pointing down towards the blue dots (a dividing line other than a single cut-off). An arrow under "Size".

Picture: the same plot as slide 31 (blue dots at y=0, benign, red dots at y=1, malignant, against Tumor Size), with a second number line added underneath on which all the dots, blue and red, are dropped onto one axis. A thin blue vertical line marks the threshold T on that line; it falls between the overlapping points, so one blue dot lies to its right and one red dot to its left (the learnt rule gets those wrong).

In A's deck: slide 32 (same slide, different ink).

## Slide 33: Introduction to Machine Learning: Classification Applications

- Google Image Classification
- Face recognition system
- Spam filters - Specific Controls
- Document tagging
- Fraud detection

Ink: a tick beside each item.

Picture: none

In A's deck: slide 33.

## Slide 34: Introduction to Machine Learning: Supervised Learning: Classification

- x can be multi-dimensional
  - Each dimension corresponds to an attribute

Boxed note: Increasing Feature Dimension

- Clump Thickness
- Uniformity of Cell Size
- Uniformity of Cell Shape
...

Ink: ticks beside the three listed features; "f(x)" with an arrow pointing at the dividing line; arrows beside "Age" and under "Tumor Size".

Picture: a scatter plot with "Tumor Size" on the horizontal axis and "Age" on the vertical axis. Five blue dots lie towards the lower left and five red dots towards the upper right. A straight blue line slopes down from upper left to lower right and separates the two groups.

In A's deck: slide 34. B's copy does not print A's credit line "Based on example by Andrew NG".

## Slide 35: Introduction to Machine Learning: Supervised Learning Techniques / Algorithms

- Linear Regression
- Logistic Regression
- Naïve Bayes Classifiers
- Support Vector Machines (SVMs)
- Decision Trees and Random Forests
- Neural networks

Ink: ticks beside the first five items and an arrow beside "Neural networks" (the one item the course does not cover).

Picture: none

In A's deck: slide 35.

## Slide 36: A Typical Supervised Learning Workflow (for Classification)

Training
Training Images -> Features -> Training -> Learned model
Training Labels -> Training

Testing
Test Image -> Features -> Learned model -> Prediction

Slide credit: D. Hoiem and L. Lazebnik

Ink: across the top, features named by the class: "x1 color", "x2 shape", "x3 category", "x4 height", "x5 weight"; below them "x6 shape of tail", "x7 # legs", and "y category" beside "Training Labels" (category moves from a feature to the label). "feature extraction" between the two rows. "x1 - x7" over the testing "Learned model", and "Apple" under "Prediction". Underlines under "Training", "Features", "Training Labels", "Learned model" and others.

Picture: a two-row block diagram. Top row, "Training": a grid of small training images (rows of apples, pears, tomatoes, cows, dogs, horses) -> "Features" -> "Training" -> "Learned model", with a box "Training Labels" feeding down into "Training". Bottom row, "Testing": one "Test Image" (an apple) -> "Features" -> "Learned model" -> "Prediction".

In A's deck: slide 36 (same slide, different ink).

## Slide 37: Introduction to Machine Learning: Supervised Learning: Regression

GOAL : Previously unseen records should be assigned a real value as accurately as possible.

- Given (x1, y1), (x2, y2), ..., (xn, yn)
- Learn a function f(x) to predict y given x
  - y is real-valued

Data from G. Witt. Journal of Statistics Education, Volume 21, Number 1 (2013) Slide Credit: Eric Eaton

Ink: "Supervised", "Regression" and "real value" underlined; "numerical value" written above the chart; "2025" under "Year Number", with a line drawn out from the end of the axis (predicting a future year); arrows beside the vertical axis title and under the years.

Picture: a scatter chart. Vertical axis: "September Arctic Sea Ice Extent (1,000,000 sq km)", from 0 to 9. Horizontal axis: "Year Number", from 1970 to 2020. About thirty blue diamond points, one per year from about 1979 to 2012, start near 7 to 8 and fall to about 3.6 by 2012, with scatter. Two fitted curves are drawn through them: a straight red line falling from about 8 (1975) to about 4.9 (2016), and a green curve that stays flat near 7.5 until about 1990 and then bends downward more and more steeply, to about 3.9 by 2016.

In A's deck: slide 37, which says "a value" where B's says "a real value".

## Slide 38: Introduction to Machine Learning: Unsupervised Learning

GOAL : Intra cluster distances are minimized and inter cluster distances are maximized

- Given x1, x2, ..., xn (without labels)
- Output hidden structure behind the x's
  - e.g., clustering

Slide Credit: Eric Eaton

Ink, red (matches week 1): rings round the three grey groups in the left plot, a short arrow inside one ring and longer arrows between rings; "'Intra-cluster' - less" and "'Inter-cluster' - more"; "Hard clustering" with "C1" and "C2"; "Soft clustering => D1 => 0.3, 0.7" and "-> Probability" with a "T" below it (a cut-off); in the right plot "Benign" by the green group, "Benign" by the blue group, "malignant" by the red group, and the labels C1 (blue), C2 (green) and C3 (red).

Ink, dark blue (matches week 2): "=> Hard clustering" beside the title; top right "Brain regions => frontal => occip..." with further arrows; "K => ?" (how many clusters); at the left, a rough sketch of a brain split into left (L) and right (R) halves, with dots and a small region drawn across both halves.

Picture: two scatter plots joined by a blue arrow. Left: about fifteen grey dots, all alike, lying in three loose groups. Right: the same dots coloured by group, five green at the top, five blue at the lower left, four red at the lower right.

In A's deck: slide 39 (the two unsupervised slides are in the other order in A's deck).

## Slide 39: Introduction to Machine Learning: Unsupervised Learning

Text inside the picture: Unsupervised Learning; customers by purchasing behavior; People that buy X tend to buy Y; People that buy A+B tend to buy C; CUSTOMERS WHO BOUGHT THIS ITEM: ALSO BOUGHT:

Ink: small marks and underlines on both panels ("behavior", "by purchasing", "X", "A+B", the bread and the cheese). Below the picture, in red (matches week 1, the lecturer's soft clustering example): a list of five well-known public figures (three cricketers and two politicians; names left out here), bracketed; then two rings, "Cricketers" holding three names, labelled C1, and "Politicians" holding two names, labelled C2; then three of the names again with a probability for each cluster, which reads roughly C1: 0.5%, 0.8, 1 and C2: 0.5%, 0.2, 0 (the lower figures run into the footer and are hard to read).

Picture: one image with two panels under the heading "Unsupervised Learning". Left panel, "customers by purchasing behavior": a mixed crowd of small figures in four colours, an arrow, then the same figures sorted into four boxes by colour (clustering). Right panel, "People that buy X tend to buy Y, People that buy A+B tend to buy C": a cartoon of a shopper at a shelf with the signs "Customers who bought this item:" and "Also bought:", and two picture rules, milk + bread -> cheese, and a jacket -> boots (association).

In A's deck: slide 38. B's copy does not print A's source line (a medium.com article by fenjiro on data mining use cases).

## Slide 40: Machine Learning - Examples

Objective: Market Segmentation Study

Features / Attributes / Predictors

- Family income
- # of visits in a month
- Average money spent in a month
- Zip code

Customers for a retailer may fall into

- two groups say big spenders and low spenders
- three groups say big spenders, medium spenders and low spenders
- Four groups, ....

| S.No. | Zip Code | Family Income | # of visits in a month | Average Money Spent in a month |
| --- | --- | --- | --- | --- |
| 1 | 500078 | 11,50,000 | 4 | 8,000 |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

(The four lower rows are empty on the slide. There is no output column: nothing is being predicted.)

Ink, mostly dark blue: "K=?" above the list of groups (how many groups); "two groups", "big spenders", "low spenders", "three groups", "medium" and "Four groups" underlined; ticks above the table columns, with a word above "# of visits in a month" that looks like "tours"; "11,50,000" and "4" underlined and "8,000" bracketed; the empty rows numbered 2 to 5. The week 2 transcript has the lecturer saying "number of tours in a month" on this slide.

Picture: none (the table is ordinary slide text)

In A's deck: slide 30, among the supervised examples.

## Slide 41: Introduction to Machine Learning: Unsupervised Learning Applications

- Personalized recommendation system
- Targeted marketing
- Spam Filters
- Content Management - News hosted in Web
- Campaigning

Ink (matches week 2, where the lecturer explained spam filtering both ways). In blue: "=> market segment" beside "Targeted marketing"; "=> Spam" and "nospam" bubbles beside "Spam Filters"; "Google News" under "Content Management"; in the middle, a ring of crosses labelled "Spam" and a ring of stars labelled "nospam" (two clusters); a large rectangle split into blocks (the block layout of Google News). In red: a tick beside "Spam Filters"; at the left, a database box "DB Emails" -> "Extract feature" -> a table with columns x1 to x4 and rows S1 to S50 -> two rings marked "20" and "30" (50 emails clustered into two groups); at the right, "Supervised" over a table of emails (rows) and features (columns) with a last column of labels, "Feature -> label", and an "Inbox" box with an arrow into "Model" -> "Spam / Nospam".

Picture: a cartoon. A scientist points at a wall chart that is a dense tangle of linked nodes and says, "Thanks to Systems Biology, we now have a clear picture of complex diseases!", while a second person looks on, puzzled.

In A's deck: slide 40.

## Slide 42: Introduction to Machine Learning: Unsupervised Learning Techniques

Clustering

- k-Means
- Hierarchical Cluster Analysis
- Expectation Maximization

Visualization and dimensionality reduction

- Principal Component Analysis (PCA)
- Kernel PCA
- Locally-Linear Embedding (LLE)
- t-distributed Stochastic Neighbor Embedding (t-SNE)

Ink: a tick beside k-Means; a short blue line with an "x" under the clustering list; "tion", "dimensionality", "PCA", "LLE" and "SNE" underlined; a bracket round the four methods labelled "EDA" (exploratory data analysis). Bottom right, in red (matches week 2): a rectangle labelled "22000 genes" on top and "features" below, with "500 x 22000" beside it (500 people by 22,000 genes, a data set with very many dimensions).

Picture: none printed; the handwritten genes matrix is the content.

In A's deck: slide 41.

## Slide 43: A Typical Unsupervised Learning Workflow (for Clustering)

Text inside the picture:

Unlabeled Data -> "Feature" Extraction -> Machine Learning Algorithm -> Cluster 1, Cluster 2

Note: Unsupervised Learning too can have (and often has) a "test" phase. E.g., in this case, given a new cat/dog image, predict which of the two clusters it belongs to.

Can do it by assigning the image to the cluster with closer centroid

Slide Credit: Piyush Rai

Ink (week 2): features named across the top: "x1 color", "x2 face dimension", "x3 nose shape", "x4 shape of ear", "x5 weight", and "tail length"; "Clustering" written over the "Machine Learning Algorithm" box; "cat" by Cluster 1 and "Dog" by Cluster 2; a ring of crosses round a dot (a cluster and its centroid); underlines under "Unsupervised", "Unlabeled Data", "Feature Extraction", "Algorithm", "test" and "centroid".

Picture: a flow diagram. "Unlabeled Data", a stack of six photographs of cats and dogs mixed together -> an arrow marked `"Feature" Extraction` -> a row of coloured bars standing for feature values -> a grey box "Machine Learning Algorithm" -> a downward arrow to two ovals: "Cluster 1" holding the three cat photographs and "Cluster 2" holding the three dog photographs.

In A's deck: slide 42.

## Slide 44: Introduction to Machine Learning: Reinforcement Learning

- feedback-based Machine learning technique
- agent learns automatically using feedbacks without any labeled data, unlike supervised learning
- an agent learns to behave in an environment by performing the actions and seeing the results of actions
- For each good action, the agent gets positive feedback, and for each bad action, the agent gets negative feedback or penalty
- Example - How a Robotic dog learns movement of his arms ("Example" in red)
- solves specific type of problem where decision making is sequential, and the goal is long-term, such as game-playing, robotics, etc.

Ink (week 2): at the bottom, a ticked list "agent", "environment", "action", "reward", "maximize the reward", with "+20" and "-100" beside it (points for a right and a wrong move by a self-driving car).

Picture: none (only a small round "home" button at the bottom right)

In A's deck: slide 43.

## Slide 45: Introduction to Machine Learning: Reinforcement Learning

- RL cantered around a digital agent who is put in a specific environment to learn
- Similar to way that we learn new things, agent faces a game-like situation
- must make a series of decisions to try to achieve correct outcome
- Through trial and error, agent will learn what to do (and what not to do) and is rewarded and punished accordingly
- Every time it receives a reward, it reinforces the behaviour and signals the agent to employ the same tactics again next time

("cantered" is as printed; "centered" is meant.)

Ink: none.

Picture: a loop diagram. An "Agent" (a small robot) sends an arrow marked "Action" up to the "Environment" (a maze). From the environment an arrow goes to an "Interpreter" (an eye), and from the interpreter two arrows return to the agent, marked "Reward" and "State".

In A's deck: slide 44.

## Slide 46: Reinforcement Learning

Labels inside the picture: agent; environment; action (a_t); state (s_t); observation (o_t); reward (r_t); s_t+1; r_t+1

Ink (week 2): a tick by the reward bone, a cross by the observation bone, and "Dog" beside the agent.

Picture: the reinforcement learning loop drawn with a cartoon dog. The "agent" (a dog) sends "action (a_t)" to the "environment" (a box showing the dog with a basketball). From the environment two arrows come back, marked s_t+1 and r_t+1: one becomes "observation (o_t)", shown with a bone crossed out in red, and one becomes "reward (r_t)", shown with a bone and a green tick. Both feed the "state (s_t)", a dashed box holding two thought bubbles of the dog, one content and one unhappy, which belongs to the agent.

In A's deck: slide 45. B's copy does not print A's source line (a pub.towardsai.net article on reinforcement learning).

## Slide 47: Reinforcement Learning

Text inside the picture:

Environment; Agent

1. Observe
2. Select action using policy
3. Action!
4. Get reward or penalty
5. Update policy (learning step)
6. Iterate until an optimal policy is found

Ouch! -50 points
(fire) = bad! ... Next time avoid it.

Ink (week 2): a mark under the question marks over the robot and lines under "-50 points".

Picture: a three-panel cartoon of a robot (the agent) in an environment that has a fire on one side and a bucket under a water tap on the other. Panel 1, steps 1 and 2: the robot, with question marks over its head, looks at both. Panel 2, steps 3 and 4: it has dashed to the fire, "Ouch!", "-50 points". Panel 3, steps 5 and 6: it thinks "fire = bad! ... Next time avoid it."

In A's deck: slide 46. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 48: Summary : Types of Learning

Image courtesy: https://towardsdatascience.com/types-of-machine-learning-algorithms-you-should-know-953a08248861

The picture is a tree. Typed out as a table, one row per branch:

| Type (under "Machine Learning Types") | Target variable | Kind of task | Example |
| --- | --- | --- | --- |
| Supervised Learning | Continuous Target Variable | Regression | Housing Price Prediction |
| Supervised Learning | Categorical Target Variable | Classification | Medical Imaging |
| Unsupervised Learning | Target variable not available | Clustering | Customer Segmentation |
| Unsupervised Learning | Target variable not available | Association | Market Basket Analysis |
| Semi-supervised Learning | Categorical Target Variable | Classification | Text Classification |
| Semi-supervised Learning | Categorical Target Variable | Clustering | Lane-finding on GPS data |
| Reinforcement Learning | Categorical Target Variable | Classification | Optimized Marketing |
| Reinforcement Learning | Target variable not available | Control | Driverless Cars |

Ink (week 2): underlines under the four type names and several task boxes, a tick on "Regression" and on "Semi-supervised", and marks under "Market Basket Analysis" and "Optimized Marketing".

Picture: the tree diagram described by the table. The root box "Machine Learning Types" branches into four green boxes (the types), then blue boxes (target variable; "Target variable not available" is in red), then orange boxes (kind of task), then grey boxes (example).

In A's deck: slide 47.

## Slide 49: Comparison : Supervised, Unsupervised and Reinforcement Learning

| Criteria | Supervised Learning | Unsupervised Learning | Reinforcement Learning |
| --- | --- | --- | --- |
| Definition | The machine learns by using labeled data | The machine is trained on unlabeled data without any guidance | An agent interacts with its environment by performing actions & learning from errors or rewards |
| Type of problems | Regression & classification | Association & clustering | Reward-based |
| Type of data | Labeled data | Unlabeled data | No predefined data |
| Training | External supervision | No supervision | No supervision |
| Approach | Maps the labeled inputs to the known outputs | Understands patterns & discovers the output | Follows the trial-and-error method |

Ink (week 2): a tick beside each criterion; ticks on the three "Type of problems" entries; "machine", "labeled data" and "supervision" underlined.

Picture: the table above, as a blue image with white text and a faint Intellipaat watermark.

In A's deck: slide 48. B's copy does not print A's line "Image courtesy: Intellipaat".

## Slide 50: Introduction to Machine Learning: Semi supervised Learning

Partially labelled data - some labelled data and a lot of unlabelled data

- Combines unsupervised and supervised learning algorithms
- Photo hosting service, e.g., google photos

Ink (week 2): a tick beside the title; "Semi supervised" and "labelled" underlined. At the right: "MRI", bracketed "Left to right - 100", "top to bottom 100", "side to side 100", then "300 images", then "SME => 20 $" (labelling 300 brain scan images by a subject matter expert costs money, so only a few are labelled). At the left: "K-NN". In the plot, rings round the cross, two grey dots near it, the nearest green triangle and two yellow squares.

Picture: a scatter plot with axes "Feature 1" (horizontal) and "Feature 2" (vertical). Most points are small grey dots (unlabelled) that lie in two broad bands: one curving across the upper left, one across the lower right. A few points are labelled: three green triangles in the upper left band, and five yellow squares in the lower and right band. A black cross marks a new point between the bands, with an arrow and the question "Class?".

In A's deck: slide 49. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 51: Introduction to Machine Learning: Types: Based on how training data is used

- Batch learning: Uses all available data at a time during training
- Mini Batch learning: Uses a subset of available at a time during training
- Online (incremental) learning: Uses single training data instance at a time during training

Ink (week 2): "training", "all available", "Batch", "Online" and "incremental" underlined; ticks beside batch and mini batch. A box drawn round the end of the online learning line, with "Training" and "Testing" bracketed beside it. "50GB" at the left; "Training data" and "feature extraction" beside the "Data" box; "Batch" under "New data (on the fly)"; ticks at "Launch!", "Train ML algorithm" and "Evaluate solution". At the lower right, a numbered list: "1 Stock price prediction, 2 Spam email detection, 3 Netflix, 4 Fraudulent detection, 5 Recommendation model" (uses of online learning).

Picture: a flowchart of online learning. "Data" (a small scatter plot) -> "Train ML algorithm" -> "Evaluate solution" (a diamond) -> smiling face -> "Launch!" -> "Run and learn", into which "New data (on the fly)" arrives as a row of small data pieces by a dashed arrow. A sad face under "Evaluate solution" leads away by a dashed arrow, and a dashed arrow comes in to "Train ML algorithm" from the left (the rest of the loop is cut off).

In A's deck: slide 50. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 52: Introduction to Machine Learning: Types: Based on how training data is used

- Batch learning: Uses all available data at a time during training
- Mini Batch learning: Uses a subset of available at a time during training
- Online (incremental) learning: Uses single training data instance at a time during training

Ink (week 2): "Chop into pieces" underlined.

Picture: a flowchart of training on a very large data set piece by piece. `"Lots" of data` (a scatter plot) -> "Chop into pieces" -> a stack of small data pieces -> "Train online ML algorithm". Around it the usual loop: "Study the problem" -> "Train online ML algorithm" -> "Evaluate solution" (a diamond); a smiling face leads up to "Launch!"; a sad face leads down to "Analyze errors", which loops back to "Study the problem".

In A's deck: slide 51. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 53: Introduction to Machine Learning: Types: Based on how training data is used

- Instance Based Learning: Compare new data points to known data points
- Model Based learning : Detect patterns in the training data and build a predictive model

Labels: Instance Based; Model Based

Ink (week 2): "-> lazy" above "Instance Based Learning" and "+ eager" under "Model Based learning"; ticks beside both. Over the left plot: "3-NN maj{triangle, triangle, square} => triangle" (drawn as shapes: the three nearest neighbours vote, and the triangles win), and at the left "K-NN majority voting", with the new instance ringed. Over the right plot: an arrow to something like "ax + by + c" (the equation of a line; hard to read), "regression", "decision boundary", with arrows to the dashed curve. "training", "Based" and "Model" underlined.

Picture: two scatter plots, both with axes "Feature 1" and "Feature 2", both showing triangles and squares. Left, "Instance Based": the "Training instances" are drawn faint; a "New instance" (a black cross) has arrows to its three nearest neighbours, two green triangles and one yellow square, which are drawn in colour. Right, "Model Based": green triangles on the upper left and yellow squares on the lower right are divided by a dashed curve labelled "Model"; the "New instance" (a black cross) lies close to the curve, on the triangle side.

In A's deck: slide 52. B's copy has no slide credit (A's credits Aurélien Géron).

## Slide 54: Open source ML programming tools

| Tool | Platform | Language | Algorithms or Features |
| --- | --- | --- | --- |
| Scikit Learn | Linux, Mac OS, Windows | Python, C, C++ | Classification, Regression, Clustering, Preprocessing, Model Selection, Dimensionality reduction. |
| PyTorch | Linux, Mac OS, Windows | Python, C++ | Autograd Module, Optimization Module, NN Module |
| TensorFlow | Linux, Mac OS, Windows | Python, C++ | Provides a library for dataflow programming. |
| Weka | Linux, Mac OS, Windows | Java | Data preparation, Classification, Regression, Clustering, Visualization, Association rules mining |

(On the slide only "Platform" and "Algorithms or Features" have column headings. "Tool" and "Language" are added here to name the two unheaded columns.)

Ink (week 2): each tool name underlined, and a cross beside "Weka".

Picture: none (the table is ordinary slide text)

In A's deck: slide 53. B's copy does not print A's source line (https://jktech.com/blogs/deep-learning-framework-comparison/).

## Slide 55: Open source ML programming tools

| Tool | Platform | Language | Algorithms or Features |
| --- | --- | --- | --- |
| Colab | Cloud Service | - | Supports libraries of PyTorch, Keras, TensorFlow, and OpenCV |
| Apache Mahout | Cross-platform | Java, Scala | Preprocessors, Regression, Clustering, Recommenders, Distributed Linear Algebra. |
| Accors.Net | Cross-platform | C# | Classification, Regression, Distribution, Clustering, Hypothesis Tests & Kernel Methods, Image, Audio & Signal & Vision |
| Shogun | Windows, Linux, UNIX, Mac OS | C++ | Regression, Classification, Clustering, Support vector machines. Dimensionality reduction, Online learning etc. |
| Keras.io | Cross-platform | Python | API for neural networks |

(Continues the table of slide 54; this slide has no heading row. "Accors.Net" is as printed; the tool's name is Accord.NET.)

Ink: none.

Picture: none (the table is ordinary slide text)

In A's deck: slide 54. B's copy does not print A's source line (https://jktech.com/blogs/deep-learning-framework-comparison/).

## Slide 56: (no title; the picture is headed "ML Algorithmic Trade-Off")

Text inside the picture: ML Algorithmic Trade-Off; * on real-world data sets; Interpretability (Low to High); Accuracy (Low to High); Warning Unscientific & opinionated!

Ink (week 2): top right, "=> 50 animals", "45 cats", "5 dogs"; at the right, a box "Model" -> "50 => cats" (ringed), then "45/50 => 90%" (a model that calls every animal a cat is still 90% accurate on this data). "Algorithmic", "Lasso", "Linear/Logistic Regression" and "Accuracy" underlined; "Neural Nets" and "Deep Learning" ringed; arrows along both axes.

Picture: a chart placing algorithms by two qualities. Vertical axis: "Interpretability", Low to High. Horizontal axis: "Accuracy", Low to High. Lines at the middle of each axis split it into four quarters. Approximate positions:

| Algorithm | Interpretability | Accuracy |
| --- | --- | --- |
| Lasso | highest | low |
| Linear/Logistic Regression | high | lowest |
| Decision Trees | fairly high | low to middling |
| Naive Bayes | just above the middle | low to middling |
| Bagging | just above the middle | middling |
| Random Forest (bold, with an up arrow and a logo) | just above the middle | high |
| Splines | just below the middle | low to middling |
| Nearest Neighbors | just below the middle | middling |
| Boosting | just below the middle | fairly high |
| Gaussian/Dirichlet Processes | fairly low | middling |
| Neural Nets | low | middling |
| SVMs | low | fairly high |
| Deep Learning (bold, with an up arrow and a logo) | lowest | highest |

A yellow sticky note in the lower left corner reads "Warning Unscientific & opinionated!". The general run is from top left (easy to interpret, less accurate) to bottom right (hard to interpret, more accurate).

In A's deck: slide 55. B's copy does not print A's line "From wise.io session at strata".

## Slide 57: ML workflow

Section divider with a picture.

Labels inside the picture: Data; Training the Machine; Building a Model; Predicting Outcome

Ink: none.

Picture: four icons in a row inside a dashed frame, joined by lines: a database cylinder ("Data"), a computer with a screen of binary digits and a magnifying glass ("Training the Machine"), gears on a conveyor with a network shape ("Building a Model"), and a robot with a chart in a speech bubble ("Predicting Outcome").

In A's deck: slide 56.

## Slide 58: ML workflow

1. Should I use ML on this problem?
   - Is there a pattern to detect?
   - Can I solve it analytically?
   - Do I have data?
2. Gather and organize data.
3. Preprocessing, cleaning, visualizing.
4. Choosing a model, loss, regularization, ...
5. Optimization
6. Hyper parameter search.
7. Analyze performance and mistakes, and iterate back to step 5 (or 3)

Ink (week 2): ticks after the three sub-questions and after "Optimization"; a bracket round steps 2 and 3 labelled "data ready for ML models"; a bracket round steps 5 and 6; arrows beside steps 3 and 5; "ML on", "organize", "model", "and" and "step 5" underlined.

Picture: none

In A's deck: slide 57.

## Slide 59: Demo Case Study : Car Price prediction based on Mileage

- Define the Objective
- Data Gathering: survey, Past Purchase data
- Data Preprocessing
  - training set; test set (in red)
  - representation of input features; output
- Exploratory Data Analysis
- Choose form of model: linear regression ("linear regression" in red)
- System's performance evaluation: objective function ("objective function" in red)
- Optimize performance by setting appropriate parameters: Optimization ("Optimization" in red)
- Evaluate on test set: generalization ("generalization" in red)

| X Mileage | Y Car Price | H0 | Error L1 |
| --- | --- | --- | --- |
| 9.8 | 10.48 | 9 | 2 |
| 9.12 | 1.75 | 8 | 7 |
| 9.5 | 6.95 | 9 | 3 |
| 10 | 2.51 | 9 | 7 |

(The slide does not say what H0 is or how Error L1 is worked out. H0 looks like a first guess at the price, and the error looks like the absolute difference between Y and H0, rounded: 10.48 against 9 gives about 2, 1.75 against 8 gives about 7, 6.95 against 9 gives about 3 (2.05 before rounding, so the rounding is not exact), 2.51 against 9 gives about 7. This reading is an inference, not something printed.)

Ink (week 2): "-> Regression" beside "Define the Objective"; ticks above the "X Mileage" and "Y Car Price" columns and crosses above "H0" and "Error L1"; ticks after "Data Preprocessing", "linear regression", "objective function" and "Optimization"; "Price", "prediction", "Objective", "Gathering", "training set", "test set", "Analysis" and "generalization" underlined.

Picture: the small data table (ordinary slide text).

In A's deck: slide 58 (A's ink there is different).

## Slide 60: References

- Chapter 1 - Machine Learning, Tom Mitchell
- Chapter 1, 2 - Introduction to Machine Learning, 2nd edition, Ethem Alpaydin
- Chapter 1 - Pattern Recognition & Machine Learning Christopher M. Bhishop
- http://www.cs.princeton.edu/courses/archive/spr08/cos511/ [Web]
- https://www.softwaretestinghelp.com/machine-learning-tools/

Footer on this slide: BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956 (printed over the usual footer, so the two overlap)

("Bhishop" is as printed; slide 5 spells it "Bishop".)

Picture: none

In A's deck: slide 59.

## Slide 61: Thank you !

Closing slide. Only the words "Thank you !".

Picture: none

In A's deck: slide 60.

---

## Taught in week 1

Slides 3 to 42, in deck order. B's order is the order she taught in, so the transcript runs
straight through the deck.

- Slides 1 and 2 (title, disclaimer) are not mentioned. For the first 22 minutes the
  lecturer showed the course handout and portal, not the deck.
- Slide 8 was taught: it is the AI, data science and machine learning picture that the
  transcript calls "not in the slide deck".
- Slide 17: only the checkers example was discussed, not the highway driving one.
- Slide 40 (market segmentation) was taught near the end, within the unsupervised section.
  The transcript's part 5 says "slide 30 (market segmentation) is not discussed" because it
  follows A's order; in B's order it comes up at 02:00:40.
- She stopped on slide 42 (unsupervised learning techniques). Slide 43 (the unsupervised
  workflow) was not discussed. The week 2 class went back to slide 33 and carried on from
  there.

## B's slide to A's slide

| B | A |
| --- | --- |
| 1 | 1 (different title slide) |
| 2 | 2 |
| 3 | 3 |
| 4 | 4 |
| 5 | 5 (quiz and exam wording differs) |
| 6 | 6 |
| 7 | 7 |
| 8 | none |
| 9 | 8 |
| 10 | 18 |
| 11 | 19 |
| 12 | 20 |
| 13 | 21 |
| 14 | 9 |
| 15 | 10 |
| 16 | 11 |
| 17 | 12 |
| 18 | 13 |
| 19 | 14 |
| 20 | 15 |
| 21 | 16 |
| 22 | 17 |
| 23 | 22 |
| 24 | 23 |
| 25 | 24 |
| 26 | 25 |
| 27 | 26 |
| 28 | 27 |
| 29 | 28 |
| 30 | 29 |
| 31 | 31 |
| 32 | 32 |
| 33 | 33 |
| 34 | 34 |
| 35 | 35 |
| 36 | 36 |
| 37 | 37 |
| 38 | 39 |
| 39 | 38 |
| 40 | 30 |
| 41 | 40 |
| 42 | 41 |
| 43 | 42 |
| 44 | 43 |
| 45 | 44 |
| 46 | 45 |
| 47 | 46 |
| 48 | 47 |
| 49 | 48 |
| 50 | 49 |
| 51 | 50 |
| 52 | 51 |
| 53 | 52 |
| 54 | 53 |
| 55 | 54 |
| 56 | 55 |
| 57 | 56 |
| 58 | 57 |
| 59 | 58 |
| 60 | 59 |
| 61 | 60 |

The other way round, to change the transcript's numbers (A's) to B's: A 1 to 7 stay the
same; A 8 is B 9; A 9 to 17 add 5 (B 14 to 22); A 18 to 21 subtract 8 (B 10 to 13); A 22 to
29 add 1 (B 23 to 30); A 30 is B 40; A 31 to 37 stay the same; A 38 is B 39; A 39 is B 38;
A 40 to 60 add 1 (B 41 to 61).

## Pictures worth keeping

Slides whose picture shows something the text does not:

- 3: handwritten shopping cart table (structured data as 1s and 0s).
- 5: handwritten corrections to the evaluation scheme.
- 8: nested circles of data science, AI and machine learning, with ink.
- 9: handwritten student marks table and the names for labels and rows.
- 10: handwritten smartphone uses and the error-rate fractions.
- 11: sentiment bar chart and road segmentation image.
- 15: traditional programming against machine learning diagram, with ink.
- 16: handwritten digit grid with labelled hard cases.
- 17: handwritten class imbalance example (10,000; 9,900 positive; 100 negative).
- 18, 19, 20: spam filtering flowcharts.
- 22: collage with the "Learning from Human Drivers" chart and terrain map.
- 23: handwritten reasons for using machine learning.
- 26: handwritten digit grid.
- 28: button-sorting photographs for the three types of learning, with the rat example in ink.
- 29: employability table with the BMI and CGPA ink.
- 30: used car table with "Predict real value" and the added row.
- 31, 32: tumour size classification plots, with the 15.5 mm cut-off and the dividing line in ink.
- 34: two-feature classification plot.
- 36: supervised learning workflow, with the features x1 to x7 in ink.
- 37: Arctic sea ice regression chart.
- 38: clustering plots, with the intra and inter cluster and soft clustering ink.
- 39: customer segmentation and association picture, with the soft clustering example in ink
  (the ink names public figures; mask them if this picture is used).
- 41: handwritten spam clustering and supervised spam diagrams (week 2 ink).
- 42: handwritten 500 x 22,000 genes matrix (week 2 ink).
- 43: unsupervised learning workflow (cats and dogs), with features in ink.
- 45, 46, 47: reinforcement learning diagrams.
- 48: types of learning tree.
- 49: comparison table drawn as an image.
- 50: semi-supervised scatter plot, with the MRI example in ink.
- 51, 52: online learning flowcharts.
- 53: instance-based against model-based plots, with the k-NN ink.
- 56: algorithm trade-off chart, with the 45 cats and 5 dogs accuracy example in ink.
- 57: ML workflow icons.
