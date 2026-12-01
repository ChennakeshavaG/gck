# Slides: Machine Learning, M1: Introduction

Typed out from `slides.pdf` (60 pages, one slide per page). Pictures are in `slides/`,
each a full slide at 1600 px wide.

Notes on this copy:

- Every slide carries the footer "BITS Pilani, Pilani Campus" and a header graphic with
  the words "innovate, achieve, lead". They are not repeated below.
- Many slides carry red handwritten ink, added by the lecturer while teaching. Most of it
  is ticks, underlines and loose scribbles. Where it can be read it is noted under
  `Ink:`; where it cannot, that is said. The ink is in the saved pictures too.
- The slides use a spaced dash in a few titles and bullets. It is typed here as a hyphen.
- Subscripts are written as x1, y1, xn, yn, and with an underscore where a letter
  follows (s_t+1).

## Slide 1: Machine Learning, M1 : Introduction

BITS Pilani
Pilani Campus

Machine Learning
M1 : Introduction

Picture: title slide. A photograph of a clock tower against a blue sky, with the BITS Pilani crest (Birla Institute of Technology and Science, Pilani). Not saved.

## Slide 2: Machine Learning (Disclaimer and Acknowledgement)

Disclaimer and Acknowledgement

- The content for these slides has been obtained from books and various other source on the Internet
- I hereby acknowledge all the contributors for their material and inputs.
- I have provided source information wherever necessary
- I have added and modified the content flow to suit the requirements of the course and for ease of class presentation (in red)
- Students are requested to refer to the textbook and detailed content of this presentation deck over canvas (in red)

Picture: a small red warning triangle with the word "Disclaimer". Not saved.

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

Picture: none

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

Picture: none

## Slide 5: Text books and Reference book(s)

| Label | Book |
| --- | --- |
| T1 | Tom M. Mitchell: Machine Learning, The McGraw-Hill Companies |
| R1 | Christopher M. Bishop: Pattern Recognition & Machine Learning, Springer |
| R2 | P. Tan, et al. Introduction to Data Mining, Pearson |
| R3 | C.J.C. BURGES: A Tutorial on Support Vector Machines for Pattern Recognition, Kluwer Academic Publishers, Boston. |

(On the slide the labels R1, R2, R3 have slipped out of line with the books: R2 sits beside the Burges line and R3 beside "Kluwer Academic Publishers, Boston." The table above is the evident intended pairing, three reference books for three labels.)

Evaluation scheme (items in red)

- Quiz (10% - Best of 2 quizzes)
- Assignment (20% - 2 Assignments)
- Mid-semester exam (30%) Closed Book
- Comprehensive exam (40%) Open Book

Picture: none

## Slide 6: Pre-requisites

- Linear algebra: vector/matrix manipulations, properties
- Calculus: partial derivatives
- Probability: common distributions; Bayes Rule
- Statistics: mean/median/mode; maximum likelihood

Picture: none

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

Ink: a red mark beside lab 1, and a red bracket joining labs 2 and 3.

Picture: the lab table itself. Saved as `slides/slide-07.png`.

## Slide 8: Agenda

- What is Machine Learning?
- Why Machine Learning is important?
- Types of Machine Learning
- Application Areas
- Issues in Machine Learning
- Demo Case study

Picture: none

## Slide 9: ML - What, When, Where ?

Section divider. Only the title.

Picture: none

## Slide 10: Introduction to Machine Learning: What is Machine Learning (ML)?

- The science (and art) of programming computers so they can *learn from data*
- More general definition
  Field of study that gives computers the ability to learn without being explicitly programmed
- Engineering-oriented definition
  Algorithms that improve their performance P at some task T with experience E
  A well-defined learning task is given by <P, T, E>

Slide credit: Pedro Domingos

Ink: the letters P, T and E in the third definition are underlined. Between the two diagrams there is a row of scribbled figures that cannot be read with confidence (it looks like "0 | 1 | 2 | 3" with other marks). Beside the lower diagram is written something like "i -> o" and a circled "O".

Picture: two block diagrams, one above the other. Top, titled "Traditional programming": arrows "Data" and "Program" go into a box "Computer", and an arrow "Output" comes out. Bottom, titled "Machine Learning": arrows "Data" and "Output" go into a box "Computer", and an arrow "Program" comes out. Saved as `slides/slide-10.png`.

## Slide 11: Introduction to Machine Learning: Defining the Learning Tasks

Improve on task T, with respect to performance metric P, based on experience E

Example 1

T: Recognizing hand-written words
P: Percentage of words correctly classified
E: Database of human labelled images of handwritten words

Example 2

T: Categorize email messages as spam or legitimate.
P: Percentage of email messages correctly classified.
E: Database of emails, some with human-given labels

Ink: T, P and E in the top line are underlined; a bracket beside Example 2.

Picture: a small grid of handwritten digits (five rows, 0 to 9, badly written). Boxes and labels point out hard cases: a green box round a row of digits labelled `All "2"s`, a red box labelled `A "3"`, a red box labelled `A "7"`, and a red box with the label `Actually a "3" not a "2"`. The same grid is shown larger on slide 25. Saved as `slides/slide-11.png`.

## Slide 12: Introduction to Machine Learning: Defining the Learning Tasks

Improve on task T, with respect to performance metric P, based on experience E

Example 3

T: Playing Checkers
P: Percent of games won against opponents
E: Games Played against itself

Example 4

T: Drive on public four-lane highways using vision sensors.
P: Average distance travelled before an error (as judged by human).
E: A sequence of images and steering commands recorded while observing a human driver

Picture: two overlapping photographs for Example 4: a car with a sensor unit on its roof and a person in the driver's seat, and cars on a multi-lane highway. Saved as `slides/slide-12.png`.

## Slide 13: Introduction to Machine Learning: Traditional Approach - Spam Filtering

Spam typically uses words or phrases such as "4U," "credit card," "free," and "amazing"

Solution

Write a detection algorithm for frequently appearing patterns in spams
Test and update the detection rules until it is good enough.

Challenge

Detection algorithm likely to be a long list of complex rules hard to maintain.

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Ink: a tick above the "Write rules" box.

Picture: a flowchart of the traditional approach. "Study the problem" -> "Write rules" (shaded red) -> "Evaluate" (a diamond). From "Evaluate", a smiling face leads up to "Launch!"; a sad face leads down to "Analyze errors", which loops back to "Study the problem". Saved as `slides/slide-13.png`.

## Slide 14: Introduction to Machine Learning: ML Approach - Spam Filtering

Automatically learns phrases that are good predictors of spam by detecting unusually frequent patterns of words in spams compared to "ham"s

The program is much shorter, easier to maintain, and most likely more accurate.

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Ink: ticks beside the "Data" box, and to the right two short horizontal lines, one followed by a tick and one by a cross. No readable words.

Picture: a flowchart of the machine learning approach. "Study the problem" -> "Train ML algorithm" (shaded green), with "Data" (a small scatter plot, shaded green) feeding into it by a dashed arrow -> "Evaluate solution" (a diamond). A smiling face leads up to "Launch!"; a sad face leads down to "Analyze errors", which loops back to "Study the problem". Saved as `slides/slide-14.png`.

## Slide 15: Introduction to Machine Learning: ML Approach - Spam Filtering

Automatically learns phrases that are good predictors of spam by detecting unusually frequent patterns of words in spams compared to "ham"s

The program is much shorter, easier to maintain, and most likely more accurate.

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Ink: red loops drawn round and round the cycle in the diagram.

Picture: a flowchart of a system that adapts by itself. "Data" (a small scatter plot) -> "Train ML algorithm" -> "Evaluate solution" (a diamond) -> smiling face -> "Launch!" -> "Update data" -> back to "Data" and to "Train ML algorithm". In the middle of the loop is an oval reading "Can be automated". Saved as `slides/slide-15.png`.

## Slide 16: Introduction to Machine Learning: Applications - Perspectives

Left heading (blue): Object Categorization
Right heading (blue): Sequence Prediction

(On the slide the word "Prediction" has wrapped under the left heading, so it reads "Object Categorization / Prediction" on the left and "Sequence" on the right. See the unsure list in the report.)

Right column list:

- Forecasting
- Medical Research
- Recommendation System
- Content Management

Left column list:

- Medical Diagnosis
- Transaction Analysis
- Recommendation System
- Speech - Text Processing

Picture: two photographs. Left, a room with a robot and household objects marked by coloured outlines (object recognition). Right, a presenter on a stage in front of a large screen showing a microphone icon and the word "Siri". Not saved.

## Slide 17: Introduction to Machine Learning: Applications - Perspectives

Left heading (blue): Planning

- Navigation
- Path Finding
- Gaming
- Controlling

Right heading (blue): Problem Solving

- Pattern Recognition
- Optimization
- Decision System

Labels inside the pictures: Cleaning Robots; Laser Terrain Mapping; Learning from Human Drivers; Adaptive Vision; Steve; Stanley

Picture: a collage. Left, a cartoon humanoid robot dusting and vacuuming, captioned "Cleaning Robots". Right, a self-driving car in a desert with a red fan drawn in front of it, captioned "Laser Terrain Mapping"; a line chart captioned "Learning from Human Drivers" with two traces labelled "Steve" and "Stanley" (its small axis text reads roughly "Position on 2004 Grand Challenge Course (~2 miles of data)"); and a red and white terrain map with a curved path, captioned "Adaptive Vision". Saved as `slides/slide-17.png`.

## Slide 18: Common Use Cases

1. Applications in Smartphones
2. Transportation Optimization
3. Popular Web Services
4. Sales and Marketing
5. Security
6. Financial Domain

Picture: none

## Slide 19: Introduction to Machine Learning: Common Use cases - Security & Transaction Domain

- Self-Driving Cars
- Fraud Detection in Banking
- Email Filtering
- Dynamic Pricing in Travel

Derived Applications:

> Cyber Security
> Video Surveillance
> Object Detection

Caption beside the chart: Sentiment analysis on Product review of Mobile phone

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

Saved as `slides/slide-19.png`.

## Slide 20: Introduction to Machine Learning: Common Use cases - Customer Support Systems

- Apple's Siri
- Google Assistant
- Amazon's Alexa
- Google Duplex
- Microsoft's Cortana
- Samsung's Bixby

Derived Applications:

> Customer Support Query (Voice vs Text)
> Chatbots

Picture: two images. Left, a screenshot of a railway chatbot called "Ask DISHA, Digital Interaction to Seek Help Anytime": a notice about cancelled trains and refunds, then "Namaste", "I am DISHA, Digital Interaction to Seek Help Anytime", a "Check Refund Status" button and a box "Enter your query here". Right, the logos of four voice assistants with the captions "Hey Cortana", "Hey Alexa", "Hey Siri", "Hey Google". Not saved.

## Slide 21: Introduction to Machine Learning: Common Use cases - Recommendation Engines

- E-commerce sites like Amazon and Flipkart
- Book sites like Goodreads
- Movie services like IMDb and Netflix
- Hospitality sites like MakeMyTrip, Booking.com, etc.
- Retail services like StitchFix
- Food aggregators like Zomato and Uber Eats

Derived Applications:

> Personalized Marketing
> Personalized Banking

Picture: two screenshots. Top, an amazon.com "Recommended for You" panel: "Amazon.com has new recommendations for you based on items you purchased or told us you own", with four product covers (two books, two Blu-ray films). Bottom, a "People You May Know" panel from a professional network: four profile photographs with names, job titles and "Connect" buttons. Not saved (it shows photographs and names of private people; the names are left out here).

## Slide 22: Why ML

Section divider. Only the title.

Picture: none

## Slide 23: When Do We Use Machine Learning?

ML is used when:

- Human expertise does not exist (navigating on Mars)
- Humans can't explain their expertise (Biometrics)
- Models must be customized (personalized medicine)
- Learning isn't always useful: (in red)
  - There is no need to "learn" to calculate payroll

Picture: three small photographs down the right side, one per bullet: a rover on Mars, a fingerprint being scanned, and medicine capsules with a DNA helix on them. A small round "home" button sits at the bottom right. Not saved.

## Slide 24: Why only ML?

- Some tasks cannot be defined well, except by examples.
  - It is very hard to write programs that solve problems like recognizing a handwritten digit
  - What distinguishes a 2 from a 7?
  - How does our brain do it
- Hidden relationships and correlations in data
- large data makes it difficult for explicit encoding by humans (e.g., medical diagnostic)
- Continuous availability of new knowledge

Picture: none

## Slide 25: Pattern recognition

It is very hard to say what makes a 2

Slide credit: Geoffrey Hinton

Picture: a grid of handwritten digits, five rows, running from 0s in the top row to 8s and 9s in the bottom row, many of them badly formed. A green box surrounds eight digits in the second row (2s written in very different ways). Red boxes pick out single hard cases: one at the end of the first row, one at the start of the third row, and a pair in the fourth row. The slide gives no labels for the boxes here; slide 11 shows the same grid with labels (`All "2"s`, `A "3"`, `A "7"`, `Actually a "3" not a "2"`). Saved as `slides/slide-25.png`.

## Slide 26: Types of ML

Section divider. Only the title.

Picture: none

## Slide 27: Introduction to Machine Learning: Types : Inputs: Based on level of supervision

| Feedback | No Feedback | Delayed Feedback (rewards/penalty) |
| --- | --- | --- |
| Supervised | Unsupervised | Reinforcement |

Ink: a tick on the first photograph. At the bottom right, handwritten letters that look like "E", "A", "T" and "R/P" joined by lines (possibly environment, agent, and reward or penalty, but this is a guess).

Picture: four photographs of toy buttons and beads, one idea per column. Under "Supervised": a tray of six cups, each a different colour, with loose buttons and beads to be sorted into them (the labels are given). Under "Unsupervised": two piles of mixed coloured shapes, each with the shapes then laid out in rows by kind, and below them a heap of mixed coloured buttons (no labels given). Under "Reinforcement": a child on a carpet sorting coloured shapes onto mats marked with shape names. Saved as `slides/slide-27.png`.

## Slide 28: Machine Learning - Examples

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

Ink: a mark above the CGPA column and an arrow at row 1.

Picture: the table itself. Saved as `slides/slide-28.png`.

## Slide 29: Machine Learning - Examples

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

Ink: ticks above each feature column and a question mark with a "y" above the Price column (the column to predict). A scribble above the table that cannot be read.

Picture: the table itself. Saved as `slides/slide-29.png`.

## Slide 30: Machine Learning - Examples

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

Picture: the table itself. Saved as `slides/slide-30.png`.

## Slide 31: Introduction to Machine Learning: Supervised Learning: Classification

GOAL : Previously unseen records should be assigned a class as accurately as possible.

- Given (x1, y1), (x2, y2), ..., (xn, yn)
- Learn a function f(x) to predict y given x
  - y is categorical

Slide Credit: Eric Eaton

Ink: to the right of the bullets, something like "T -> M -> P" (possibly training data, model, prediction; a guess).

Picture: a plot titled "Cancer (benign / malignant)". The horizontal axis is "Tumor Size (x)". The vertical axis has two levels: "y=0 (benign)" and "y=1 (malignant)". Six blue dots sit on the y=0 line at smaller tumour sizes, and five red dots sit at the y=1 level at larger tumour sizes. The two ranges overlap a little: the two largest blue dots lie under the two smallest red dots. Saved as `slides/slide-31.png`.

## Slide 32: Introduction to Machine Learning: Supervised Learning: Classification

- Given (x1, y1), (x2, y2), ..., (xn, yn)
- Learn a function f(x) to predict y given x
  - y is categorical

Boxed note: Learnt classifier
If x>T, malignant else benign

Ink: "D" (or "ID") beside the y=1 label and "BC" beside the y=0 label; two red vertical lines drawn through the plot near the first red dot, as trial positions for the threshold; a tick after the last red dot.

Picture: the same plot as slide 31 (blue dots at y=0, benign, red dots at y=1, malignant, against Tumor Size), with a second number line added underneath on which all the dots, blue and red, are dropped onto one axis. A thin blue vertical line marks the threshold T on that line; it falls between the overlapping points, so one blue dot lies to its right and one red dot to its left (the learnt rule gets those wrong). Saved as `slides/slide-32.png`.

## Slide 33: Introduction to Machine Learning: Classification Applications

- Google Image Classification
- Face recognition system
- Spam filters - Specific Controls
- Document tagging
- Fraud detection

Picture: none

## Slide 34: Introduction to Machine Learning: Supervised Learning: Classification

- x can be multi-dimensional
  - Each dimension corresponds to an attribute

Boxed note: Increasing Feature Dimension

- Clump Thickness
- Uniformity of Cell Size
- Uniformity of Cell Shape
...

Based on example by Andrew NG

Ink: "2D" with an arrow, beside the plot.

Picture: a scatter plot with "Tumor Size" on the horizontal axis and "Age" on the vertical axis. Five blue dots lie towards the lower left and five red dots towards the upper right. A straight blue line slopes down from upper left to lower right and separates the two groups. Saved as `slides/slide-34.png`.

## Slide 35: Introduction to Machine Learning: Supervised Learning Techniques / Algorithms

- Linear Regression
- Logistic Regression
- Naïve Bayes Classifiers
- Support Vector Machines (SVMs)
- Decision Trees and Random Forests
- Neural networks

Ink: handwriting to the right that looks like "x -> y  SL" on one line and "x  y?  USL" below it (possibly supervised learning and unsupervised learning; hard to read).

Picture: none

## Slide 36: A Typical Supervised Learning Workflow (for Classification)

Training
Training Images -> Features -> Training -> Learned model
Training Labels -> Training

Testing
Test Image -> Features -> Learned model -> Prediction

Slide credit: D. Hoiem and L. Lazebnik

Picture: a two-row block diagram. Top row, "Training": a grid of small training images (rows of apples, pears, tomatoes, cows, dogs, horses) -> "Features" -> "Training" -> "Learned model", with a box "Training Labels" feeding down into "Training". Bottom row, "Testing": one "Test Image" (an apple) -> "Features" -> "Learned model" -> "Prediction". Saved as `slides/slide-36.png`.

## Slide 37: Introduction to Machine Learning: Supervised Learning: Regression

GOAL : Previously unseen records should be assigned a value as accurately as possible.

- Given (x1, y1), (x2, y2), ..., (xn, yn)
- Learn a function f(x) to predict y given x
  - y is real-valued

Data from G. Witt. Journal of Statistics Education, Volume 21, Number 1 (2013) Slide Credit: Eric Eaton

Ink: "to predict y given x" is underlined.

Picture: a scatter chart. Vertical axis: "September Arctic Sea Ice Extent (1,000,000 sq km)", from 0 to 9. Horizontal axis: "Year Number", from 1970 to 2020. About thirty blue diamond points, one per year from about 1979 to 2012, start near 7 to 8 and fall to about 3.6 by 2012, with scatter. Two fitted curves are drawn through them: a straight red line falling from about 8 (1975) to about 4.9 (2016), and a green curve that stays flat near 7.5 until about 1990 and then bends downward more and more steeply, to about 3.9 by 2016. Saved as `slides/slide-37.png`.

## Slide 38: Introduction to Machine Learning: Unsupervised Learning

Source: https://medium.com/@fenjiro/fulfilling-business-goals-data-mining-added-value-use-cases-45aed32558f9

Text inside the picture: Unsupervised Learning; customers by purchasing behavior; People that buy X tend to buy Y; People that buy A+B tend to buy C; CUSTOMERS WHO BOUGHT THIS ITEM: ALSO BOUGHT:

Ink: underlines and marks on the left panel, with letters beside the four groups that cannot be read with confidence.

Picture: one image with two panels under the heading "Unsupervised Learning". Left panel, "customers by purchasing behavior": a mixed crowd of small figures in four colours, an arrow, then the same figures sorted into four boxes by colour (clustering). Right panel, "People that buy X tend to buy Y, People that buy A+B tend to buy C": a cartoon of a shopper at a shelf with the signs "Customers who bought this item:" and "Also bought:", and two picture rules, milk + bread -> cheese, and a jacket -> boots (association). Saved as `slides/slide-38.png`.

## Slide 39: Introduction to Machine Learning: Unsupervised Learning

GOAL : Intra cluster distances are minimized and inter cluster distances are maximized

- Given x1, x2, ..., xn (without labels)
- Output hidden structure behind the x's
  - e.g., clustering

Slide Credit: Eric Eaton

Ink: red rings drawn round the green cluster and the red cluster, and a double-headed arrow between those two rings (distance within a cluster, and distance between clusters).

Picture: two scatter plots joined by a blue arrow. Left: about fifteen grey dots, all alike, lying in three loose groups. Right: the same dots coloured by group, five green at the top, five blue at the lower left, four red at the lower right. Saved as `slides/slide-39.png`.

## Slide 40: Introduction to Machine Learning: Unsupervised Learning Applications

- Personalized recommendation system
- Targeted marketing
- Spam Filters
- Content Management - News hosted in Web
- Campaigning

Picture: a cartoon. A scientist points at a wall chart that is a dense tangle of linked nodes and says, "Thanks to Systems Biology, we now have a clear picture of complex diseases!", while a second person looks on, puzzled. Not saved.

## Slide 41: Introduction to Machine Learning: Unsupervised Learning Techniques

Clustering

- k-Means
- Hierarchical Cluster Analysis
- Expectation Maximization

Visualization and dimensionality reduction

- Principal Component Analysis (PCA)
- Kernel PCA
- Locally-Linear Embedding (LLE)
- t-distributed Stochastic Neighbor Embedding (t-SNE)

Ink: ticks beside both headings, and at the top right something like "5D -> 2D" (five dimensions down to two; a likely reading, not certain).

Picture: none

## Slide 42: A Typical Unsupervised Learning Workflow (for Clustering)

Text inside the picture:

Unlabeled Data -> "Feature" Extraction -> Machine Learning Algorithm -> Cluster 1, Cluster 2

Note: Unsupervised Learning too can have (and often has) a "test" phase. E.g., in this case, given a new cat/dog image, predict which of the two clusters it belongs to.

Can do it by assigning the image to the cluster with closer centroid

Slide Credit: Piyush Rai

Picture: a flow diagram. "Unlabeled Data", a stack of six photographs of cats and dogs mixed together -> an arrow marked `"Feature" Extraction` -> a row of coloured bars standing for feature values -> a grey box "Machine Learning Algorithm" -> a downward arrow to two ovals: "Cluster 1" holding the three cat photographs and "Cluster 2" holding the three dog photographs. Saved as `slides/slide-42.png`.

## Slide 43: Introduction to Machine Learning: Reinforcement Learning

- feedback-based Machine learning technique
- agent learns automatically using feedbacks without any labeled data, unlike supervised learning
- an agent learns to behave in an environment by performing the actions and seeing the results of actions
- For each good action, the agent gets positive feedback, and for each bad action, the agent gets negative feedback or penalty
- Example - How a Robotic dog learns movement of his arms ("Example" in red)
- solves specific type of problem where decision making is sequential, and the goal is long-term, such as game-playing, robotics, etc.

Picture: none (only a small round "home" button at the bottom right)

## Slide 44: Introduction to Machine Learning: Reinforcement Learning

- RL cantered around a digital agent who is put in a specific environment to learn
- Similar to way that we learn new things, agent faces a game-like situation
- must make a series of decisions to try to achieve correct outcome
- Through trial and error, agent will learn what to do (and what not to do) and is rewarded and punished accordingly
- Every time it receives a reward, it reinforces the behaviour and signals the agent to employ the same tactics again next time

("cantered" is as printed; "centered" is meant.)

Picture: a loop diagram. An "Agent" (a small robot) sends an arrow marked "Action" up to the "Environment" (a maze). From the environment an arrow goes to an "Interpreter" (an eye), and from the interpreter two arrows return to the agent, marked "Reward" and "State". Saved as `slides/slide-44.png`.

## Slide 45: Reinforcement Learning

Source: https://pub.towardsai.net/reinforcing-the-science-behind-reinforcement-learning-d2643ca39b51

Labels inside the picture: agent; environment; action (a_t); state (s_t); observation (o_t); reward (r_t); s_t+1; r_t+1

Picture: the reinforcement learning loop drawn with a cartoon dog. The "agent" (a dog) sends "action (a_t)" to the "environment" (a box showing the dog with a basketball). From the environment two arrows come back, marked s_t+1 and r_t+1: one becomes "observation (o_t)", shown with a bone crossed out in red, and one becomes "reward (r_t)", shown with a bone and a green tick. Both feed the "state (s_t)", a dashed box holding two thought bubbles of the dog, one content and one unhappy, which belongs to the agent. Saved as `slides/slide-45.png`.

## Slide 46: Reinforcement Learning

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

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Picture: a three-panel cartoon of a robot (the agent) in an environment that has a fire on one side and a bucket under a water tap on the other. Panel 1, steps 1 and 2: the robot, with question marks over its head, looks at both. Panel 2, steps 3 and 4: it has dashed to the fire, "Ouch!", "-50 points". Panel 3, steps 5 and 6: it thinks "fire = bad! ... Next time avoid it." Saved as `slides/slide-46.png`.

## Slide 47: Summary : Types of Learning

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

Picture: the tree diagram described by the table. The root box "Machine Learning Types" branches into four green boxes (the types), then blue boxes (target variable; "Target variable not available" is in red), then orange boxes (kind of task), then grey boxes (example). Saved as `slides/slide-47.png`.

## Slide 48: Comparison : Supervised, Unsupervised and Reinforcement Learning

Image courtesy: Intellipaat

| Criteria | Supervised Learning | Unsupervised Learning | Reinforcement Learning |
| --- | --- | --- | --- |
| Definition | The machine learns by using labeled data | The machine is trained on unlabeled data without any guidance | An agent interacts with its environment by performing actions & learning from errors or rewards |
| Type of problems | Regression & classification | Association & clustering | Reward-based |
| Type of data | Labeled data | Unlabeled data | No predefined data |
| Training | External supervision | No supervision | No supervision |
| Approach | Maps the labeled inputs to the known outputs | Understands patterns & discovers the output | Follows the trial-and-error method |

Picture: the table above, as a blue image with white text. Saved as `slides/slide-48.png`.

## Slide 49: Introduction to Machine Learning: Semi supervised Learning

Partially labelled data - some labelled data and a lot of unlabelled data

- Combines unsupervised and supervised learning algorithms
- Photo hosting service, e.g., google photos

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Picture: a scatter plot with axes "Feature 1" (horizontal) and "Feature 2" (vertical). Most points are small grey dots (unlabelled) that lie in two broad bands: one curving across the upper left, one across the lower right. A few points are labelled: three green triangles in the upper left band, and five yellow squares in the lower and right band. A black cross marks a new point between the bands, with an arrow and the question "Class?". Saved as `slides/slide-49.png`.

## Slide 50: Introduction to Machine Learning: Types: Based on how training data is used

- Batch learning: Uses all available data at a time during training
- Mini Batch learning: Uses a subset of available at a time during training
- Online (incremental) learning: Uses single training data instance at a time during training

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Ink: "all available data at a time" and "a subset of available at a time" are underlined.

Picture: a flowchart of online learning. "Data" (a small scatter plot) -> "Train ML algorithm" -> "Evaluate solution" (a diamond) -> smiling face -> "Launch!" -> "Run and learn", into which "New data (on the fly)" arrives as a row of small data pieces by a dashed arrow. A sad face under "Evaluate solution" leads away by a dashed arrow, and a dashed arrow comes in to "Train ML algorithm" from the left (the rest of the loop is cut off). Saved as `slides/slide-50.png`.

## Slide 51: Introduction to Machine Learning: Types: Based on how training data is used

- Batch learning: Uses all available data at a time during training
- Mini Batch learning: Uses a subset of available at a time during training
- Online (incremental) learning: Uses single training data instance at a time during training

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Ink: a scribble above the small data pieces that looks like "m" with an arrow and "b" (unclear).

Picture: a flowchart of training on a very large data set piece by piece. `"Lots" of data` (a scatter plot) -> "Chop into pieces" -> a stack of small data pieces -> "Train online ML algorithm". Around it the usual loop: "Study the problem" -> "Train online ML algorithm" -> "Evaluate solution" (a diamond); a smiling face leads up to "Launch!"; a sad face leads down to "Analyze errors", which loops back to "Study the problem". Saved as `slides/slide-51.png`.

## Slide 52: Introduction to Machine Learning: Types: Based on how training data is used

- Instance Based Learning: Compare new data points to known data points
- Model Based learning : Detect patterns in the training data and build a predictive model

Labels: Instance Based; Model Based

Slide Credit: Aurélien géron. Hands-on machine learning with scikit-learn keras and tensorflow

Ink: across the top, "D -> M -> P" followed by a ringed tick, and at the right "D -> P" in rings (possibly: data to model to prediction for model based learning, and data straight to prediction for instance based learning; a guess). A small red triangle is drawn beside the new instance in the left plot.

Picture: two scatter plots, both with axes "Feature 1" and "Feature 2", both showing triangles and squares. Left, "Instance Based": the "Training instances" are drawn faint; a "New instance" (a black cross) has arrows to its three nearest neighbours, two green triangles and one yellow square, which are drawn in colour. Right, "Model Based": green triangles on the upper left and yellow squares on the lower right are divided by a dashed curve labelled "Model"; the "New instance" (a black cross) lies close to the curve, on the triangle side. Saved as `slides/slide-52.png`.

## Slide 53: Open source ML programming tools

| Tool | Platform | Language | Algorithms or Features |
| --- | --- | --- | --- |
| Scikit Learn | Linux, Mac OS, Windows | Python, C, C++ | Classification, Regression, Clustering, Preprocessing, Model Selection, Dimensionality reduction. |
| PyTorch | Linux, Mac OS, Windows | Python, C++ | Autograd Module, Optimization Module, NN Module |
| TensorFlow | Linux, Mac OS, Windows | Python, C++ | Provides a library for dataflow programming. |
| Weka | Linux, Mac OS, Windows | Java | Data preparation, Classification, Regression, Clustering, Visualization, Association rules mining |

(On the slide only "Platform" and "Algorithms or Features" have column headings. "Tool" and "Language" are added here to name the two unheaded columns.)

Source: https://jktech.com/blogs/deep-learning-framework-comparison/

Picture: the table itself. Saved as `slides/slide-53.png`.

## Slide 54: Open source ML programming tools

| Tool | Platform | Language | Algorithms or Features |
| --- | --- | --- | --- |
| Colab | Cloud Service | - | Supports libraries of PyTorch, Keras, TensorFlow, and OpenCV |
| Apache Mahout | Cross-platform | Java, Scala | Preprocessors, Regression, Clustering, Recommenders, Distributed Linear Algebra. |
| Accors.Net | Cross-platform | C# | Classification, Regression, Distribution, Clustering, Hypothesis Tests & Kernel Methods, Image, Audio & Signal & Vision |
| Shogun | Windows, Linux, UNIX, Mac OS | C++ | Regression, Classification, Clustering, Support vector machines. Dimensionality reduction, Online learning etc. |
| Keras.io | Cross-platform | Python | API for neural networks |

(Continues the table of slide 53; this slide has no heading row. "Accors.Net" is as printed; the tool's name is Accord.NET.)

Source: https://jktech.com/blogs/deep-learning-framework-comparison/

Picture: the table itself. Saved as `slides/slide-54.png`.

## Slide 55: (no title; the picture is headed "ML Algorithmic Trade-Off")

From wise.io session at strata

Text inside the picture: ML Algorithmic Trade-Off; * on real-world data sets; Interpretability (Low to High); Accuracy (Low to High); Warning Unscientific & opinionated!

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

A yellow sticky note in the lower left corner reads "Warning Unscientific & opinionated!". The general run is from top left (easy to interpret, less accurate) to bottom right (hard to interpret, more accurate). Saved as `slides/slide-55.png`.

## Slide 56: ML workflow

Section divider with a picture.

Labels inside the picture: Data; Training the Machine; Building a Model; Predicting Outcome

Picture: four icons in a row inside a dashed frame, joined by lines: a database cylinder ("Data"), a computer with a screen of binary digits and a magnifying glass ("Training the Machine"), gears on a conveyor with a network shape ("Building a Model"), and a robot with a chart in a speech bubble ("Predicting Outcome"). Saved as `slides/slide-56.png`.

## Slide 57: ML workflow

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

Ink: a small red squiggle beside steps 2 and 3.

Picture: none

## Slide 58: Demo Case Study : Car Price prediction based on Mileage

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

Ink: below the table, handwritten numbers that look like "100" and "70 - 30" (possibly 100 records split 70 to 30 into training and test sets; a guess).

Picture: the small data table. Saved as `slides/slide-58.png`.

## Slide 59: References

- Chapter 1 - Machine Learning, Tom Mitchell
- Chapter 1, 2 - Introduction to Machine Learning, 2nd edition, Ethem Alpaydin
- Chapter 1 - Pattern Recognition & Machine Learning Christopher M. Bhishop
- http://www.cs.princeton.edu/courses/archive/spr08/cos511/ [Web]
- https://www.softwaretestinghelp.com/machine-learning-tools/

Footer on this slide: BITS Pilani, Deemed to be University under Section 3 of UGC Act, 1956

("Bhishop" is as printed; slide 5 spells it "Bishop".)

Picture: none

## Slide 60: Thank you !

Closing slide. Only the words "Thank you !".

Picture: none
