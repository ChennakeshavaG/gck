# Blind test: week 2 post 07, after the picture-first rewrite

## Blind test of 07-data-and-iid.md

I read only the post, in two passes: first the figures and captions with aria-labels ignored, then the prose and the closed Answers block. The post has no canvas demos, so none were run.

**Summary**
- **Answered from the figures and captions alone: 17.** K14, K21, K26, K27, K49, K50, K58, K60, K61, K66, K89/TY4, X1, X2, X3, X10, X11.
- **Needed the prose: all the others.** In 9 of them the figures carry one part of the answer: K12, K13, K18, K19, K28, K39, K43, K47, K48.
- **Not answerable: none in full.** The second half of X12 has no answer in the post.
- **Numbers:** every sum, count and scaled position in the prose and figures checks out, except one claim in Answer 5. There are also two small differences that a reader cannot see.

K59 and K85 are only markers for K60 and K86 ("Used by"), so they have no rows.

## Answers

| Q | Answer | From | Quote that carries it | Note |
| --- | --- | --- | --- | --- |
| K1 | No | prose | "A model can be no better than its data." | |
| K2 | What the data records, what form it takes, and whether it meets the algorithm's assumptions | prose | "learn what the data records, what form it takes and whether it meets the algorithm's assumptions" | |
| K3 | Independent and identically distributed: the rows do not depend on one another, and every row comes from the same distribution | prose | "IID, short for independent and identically distributed: the rows do not depend on one another, and every row ... comes from the same distribution" | The iid-draws caption gives the meaning ("drawn on its own from one distribution") but never the full name |
| K4 | When the data is IID, or when the split makes test rows relate to training rows the way new rows will | prose | "says how it will do on next year's students when the data is IID ... It also holds when the split is chosen so that test rows relate to training rows the way new rows will" | iid-draws only asks "92% in use too?" |
| K5 | No, data comes in many kinds. No, rows and columns have several names, depending on the writer's field | prose | "Data comes in many kinds"; "Other names mean the same two things, and which one appears depends mostly on the writer's field" | The iid-point caption gives one other name for each (dimension, data point) |
| K6 | No | prose | "A learning algorithm finds only the rule its data shows" | |
| K7 | A certain form, and assumptions about how the data was produced | prose | "expects a certain form, and assumes things about how the data was produced" | |
| K8 | In the data: not cleaned, not in the expected form, or breaking an assumption | prose | "the cause is usually the data: not cleaned, not in the expected form, or breaking an assumption" | |
| K9 | Each algorithm meets the same problem | prose | "since each meets the same problem" | |
| K10 | Pre-processing, data wrangling | prose | "preparing it is pre-processing, or data wrangling" | |
| K11 | It can score well in testing and badly in use. Check IID early, among the first things | prose | "it is one of the first things to check: when it fails, a model can score well in testing and badly in use" | |
| K12 | The rows: how they were produced, how they relate to one another, and how they relate to the rows met later | prose (part from figures) | "IID describes the rows of a table: how they were produced, and how they relate to one another and to the rows the model will meet later." | iid-two-questions caption: "IID is about the rows" |
| K13 | A distribution says which values a random quantity can take and how likely each one is. A fair die gives each face a 1 in 6 chance | prose (die from figures) | "A distribution says which values a random quantity can take and how likely each one is."; iid-dist "1/6 each", caption "A fair die gives each face the same chance" | |
| K14 | Spread out around about 70 kg: most near the average, fewer far from it | figures | iid-dist caption "Adults' weights spread out, with most near the average and fewer far from it"; label "most near average"; axis 40, 70, 100 kg | Drawn exactly symmetric (see figure notes) |
| K15 | The random quantity is a whole row. Its distribution says how likely each combination of feature values and label is among all the cases | prose | "For a table the random quantity is a whole row, and its distribution says how likely each combination of feature values and label is among all the cases the rows could come from" | |
| K16 | All the cases the rows could come from, such as all the patients a clinic sees | prose | "all the cases the rows could come from, such as all the patients a clinic sees: the population" | iid-two-questions uses "population" without defining it |
| K17 | No. Learning works from the rows in hand, which are draws from it | prose | "Nobody knows its distribution exactly; the rows in hand are draws from it, and learning works from those." | |
| K18 | Knowing one value does not change the chances for the other. The chance is still 1 in 6 | prose (number from figures) | iid-dice "a 6 next: 1 in 6", caption "as if there had been no first roll"; "independent when knowing the value of one does not change the chances for the other" | |
| K19 | 1 in 36, by the product rule for independent events | prose (number from figures) | iid-dice "both 6: 1 in 36"; "the chance that both happen is the product of their chances"; "$1/6 \times 1/6 = 1/36$" | |
| K20 | Each row was produced separately, and knowing one row's values does not change the chances for any other row | prose | "each row was produced separately, and knowing the values in one row does not change the chances for the values in any other row" | iid-draws says "each row drawn separately" but does not name this the independent part |
| K21 | Training, test, and new rows met in use | figures | iid-draws: "one distribution D" with an arrow to "training", "test" and "new rows"; caption "whether it trains the model, tests it, or arrives later in use" | |
| K22 | "The rows (x1, y1) to (xn, yn) are drawn independently from D." D is the distribution of whole rows | prose | "$D$ is the distribution of whole rows, $\sim$ is read "is drawn from", and the letters above it say the draws are independent and all from that one $D$" | |
| K23 | It is the product of the rows' chances | prose | "the chance of the table is the product of its rows' chances (independence)" | |
| K24 | Every factor uses the same P, given by D | prose | "each from the same $P$, given by $D$ (identically distributed)" | |
| K25 | Dependent rows need factors such as the chance of row 2 given row 1. The bar is read "given" | prose | "would need factors such as $P(x_2, y_2 \mid x_1, y_1)$, the chance of row 2 given row 1 (the bar is read "given"), and the simple product would be wrong" | |
| K26 | No | figures | iid-rows "shuffle: no loss"; caption "patients chosen one at a time from a clinic" | |
| K27 | Each day is the day before plus a change, so one row says a lot about the next. Shuffling loses the changes | figures | iid-rows caption "each day the day before's price plus a change, so one row says a great deal about the next"; "+3", "-2", "+5"; "shuffle: changes lost" | |
| K28 | No. They share the process that produced them, with the same chances for every value | prose (first part from figures) | "they share the process that produced them, with the same chances for every value" | iid-rows shows ages 31 to 67 and calls them "the usual picture of IID rows" |
| K29 | No, any shape | prose | "The distribution can have any shape ... as long as it is the same for every row." | |
| K30 | Yes | prose | "income in lakhs of rupees beside age below 100 can be IID" | |
| K31 | Feature scaling | prose | "Bringing columns to similar ranges is a separate step, feature scaling." | |
| K32 | No. Independence is required between rows | prose | "independence is between rows, and $D$ describes how a row's features vary together" | |
| K33 | Rows kept apart from training and used at the end to measure the model. Its score estimates how the model will do on new rows | prose | "A test set is rows kept apart from training and used at the end to measure the model ...; its score estimates how the model will do on new rows." | |
| K34 | 92 percent. It carries over when the data is IID (the three conditions), or when the split mirrors how new rows relate to training rows | prose | "184 of 200 kept-apart students right scores 92 percent"; "carries over to next year when three conditions hold, each part of IID" | iid-draws shows 92% but not 184 of 200 |
| K35 | The test measures a different problem | prose | "Otherwise the test measures the model on a different problem from the one it will face." | |
| K36 | Whether the model remembers that row | prose | "checks whether the model remembers that row, which says nothing about new rows" | |
| K37 | So that each one is a separate piece of evidence | prose | "so each one is a separate piece of evidence" | |
| K38 | It is the average of a 1 for each row right and a 0 for each row wrong | prose | "an average of a 1 for each row right and a 0 for each row wrong" | |
| K39 | It comes closer to the true value. This is the law of large numbers | prose (behaviour from figures) | iid-evidence ranges narrow toward "true 90%", caption "The more independent test rows, the closer the score stays to 90"; "By the law of large numbers" | |
| K40 | 200 rows from 200 patients, because one patient's rows repeat the same information | prose | "one patient's rows repeat much of the same information, and if they were exact copies, the 200 rows would count for no more than five" | |
| K41 | They make the score look better than the model will do in use, or make it measure a different problem | prose | "Each makes the test score look better than the model will do in use, or measure a different problem." | |
| K42 | Test days sit between training days with close values | prose | "most test days have training rows the day before and the day after, with close values, so the test score comes out too high" | iid-time gives the cause, not the effect on the score |
| K43 | Train on the earlier period and test on the later one. Such data is a time series | prose (split from figures) | iid-time "training: earlier", "test: later", caption "as in use"; "Data in time order is a time series" | |
| K44 | A patient's rows are much alike: same age, nearly the same weight, same history | prose | "much alike, with the same age, nearly the same weight and the same history, so they are not independent" | |
| K45 | About 89 percent: 1 - 0.8^10 - 0.2^10 = 1 - 0.11 - 0.0000001, about 0.89 | prose | "$0.8^{10} \approx 0.11$ ... $0.2^{10} \approx 0.0000001$, so on average about 89 percent" | The post leaves the "1 minus" step to the reader |
| K46 | It recognises the patient from values that do not change between visits, and repeats the label it saw in training | prose | "recognising the patient from values that stay the same between visits and repeating the label it saw for that patient in training" | |
| K47 | Split by patient. Other groups: one customer's payments, one machine's readings | prose (split from figures) | iid-split "by patient", "test patients new"; "such as one customer's payments or one machine's readings" | |
| K48 | Above 15 mm it says malignant. A threshold is a cut-off value on one feature | prose (rule from figures) | iid-shift "15 mm", "says benign", "says malignant"; "a threshold, a cut-off value on one feature" | The figure does not say the rule was learned at hospital A |
| K49 | Patient 2: benign, 14 mm on A and 16 mm on B, so it is past the cut-off | figures | iid-shift caption "takes patient 2's benign tumour past the cut-off"; patient 2's B square drawn at 16 | |
| K50 | Benign tumours that B measures at 15 to 17 mm (13 to 15 mm on A) | figures | caption "every benign tumour it puts between 15 and 17 mm"; bracket "benign: flagged" | The prose adds "13 and 15 mm on A's scanner" |
| K51 | B's rows come from a different distribution, and no row from B was in the test set | prose | "B's sizes come from a different distribution, and A's test score says nothing about B, because no row from B was in the test set" | |
| K52 | Both fail when the data they meet is spread differently from the data they were judged on | prose | "fails the same way when production's data is spread differently, because the optimizer picks its plan from how the values are distributed" | |
| K53 | Identically distributed. A biased sample is a training set drawn from only part of the population | prose | "A training set drawn from only part of the population the model will serve, a biased sample ..., breaks the same condition." | The part is called only "the same condition"; the reader has to link it to "a different distribution" |
| K54 | The patterns change after training, so new rows come from a different distribution. It breaks identically distributed. Retraining keeps up with it | prose | "new rows come from a different distribution, which is concept drift, and retraining keeps up with it" | The part of IID is implied, not named |
| K55 | No. IID is a working assumption | prose | "Few real data sets are exactly IID ... IID is a working assumption." | |
| K56 | New patients in the test set; a later period; that hospital's data | prose | "new patients in the test set if the model will meet new patients, a later period if it will be used in the future, and another hospital's data if it will be used there" | |
| K57 | How active a gene is in tissue: roughly, how much of its product the cells are making | prose | "says how active the gene is in a sample of tissue: roughly, how much of its product the cells are making" | |
| K58 | Rows are patients, columns are genes | figures | iid-two-questions table: rows P1 to P4, columns G1 to G4; iid-genes caption "Each dot is one patient." | The prose says it directly |
| K60 | Gene 1 and Gene 4. Gene 4 is close to twice Gene 1 | figures | iid-genes caption "In every row Gene 4 is close to twice Gene 1 ... where it is exactly twice" | |
| K61 | They rise and fall together. Gene 2 and Gene 3 are not correlated with Gene 1 | figures | iid-two-questions "correlated" with caption "Gene 4 rises and falls with Gene 1"; iid-genes caption "Gene 2 follows no pattern with Gene 1, and neither does Gene 3" | The figures define the word only by example |
| K62 | It can be worked out from Gene 1 within a small error. It is a redundant feature | prose | "it can be worked out from Gene 1 to within a small error: it is a redundant feature" | |
| K63 | No, one is enough. A gene signature is the pattern of expression levels across a set of genes | prose | "a gene signature, the pattern of expression levels across a set of genes, one of the two is enough" | |
| K64 | In a co-expression study | prose | "A study of co-expression ... keeps both, because the pair moving together is what it looks for." | |
| K65 | A smaller table that is faster to train on, and no multicollinearity | prose | "makes a wide table smaller and faster to train on, and avoids multicollinearity" | |
| K66 | Yes | figures | iid-two-questions: one table whose rows are "drawn separately" and whose G1 and G4 are "correlated"; caption "IID is about the rows ... Correlation is about the columns" | |
| K67 | Yes, if one patient appears many times | prose | "still fails IID if one patient appears in it ten times" | |
| K68 | No | prose | "leaves the rows no more and no less IID" | |
| K69 | No | prose | "each needs its own way of being turned into something a model can learn from" | |
| K70 | Words in order. Research articles, clinical notes | prose | "Text: words in order"; "Research articles, clinical notes" | |
| K71 | A grid of pixels. X-rays, satellite images | prose | "Images: a grid of pixels"; "X-rays, MRI and PET scans, satellite images" | |
| K72 | Sound measured many times a second. Speech, heartbeats | prose | "Audio: sound, measured many times a second"; "Speech, heartbeats" | |
| K73 | Images in sequence, usually with sound. An endoscopy is a camera passed inside the body | prose | "Video: images in sequence, usually with sound"; "endoscopies (a camera passed inside the body)" | |
| K74 | Measurements in time order. The post says yes: it lists "any table with a time column" | prose | "Time series, or temporal data: measurements in time order"; "any table with a time column" | Too strong (see content note) |
| K75 | Sequence data is items in order, without times | prose | "items in order, without times" | |
| K76 | Nodes are things and edges are their links. Example: friends, for recommendations | prose | "things (nodes) and their links (edges)"; "Friends, for recommendations; papers citing papers" | |
| K77 | Positions in space. LiDAR is a laser scanner that measures distances | prose | "Spatial data: positions in space"; "LiDAR (a laser scanner that measures distances)" | |
| K78 | A table with fixed columns | prose | "Structured data: a table with fixed columns" | |
| K79 | Structured data | prose | "This subject works with structured data." | |
| K80 | Baskets into 0s and 1s, documents into word counts, DNA into one value per gene | prose | "shop baskets into 0s and 1s, documents into word counts, a DNA sequence into one value per gene" | |
| K81 | In later subjects such as natural language processing and computer vision | prose | "left to later subjects such as natural language processing and computer vision" | |
| K82 | Time series, DNA and sentences, and graphs, because their parts depend on order or links. They need methods that use the order or the links | prose | "None has independent parts, so they need methods that use the order or the links." | |
| K83 | Mostly the writer's field | prose | "depends mostly on the writer's field" | |
| K84 | A property or characteristic of an object, such as a person's eye colour | prose | "a property or characteristic of an object, such as a person's eye colour" | |
| K86 | Features: Refund, Marital, Income. Label: Cheat. Tid is an identifier that only names the row | prose | "Refund, marital status and taxable income ... are the features; Cheat is the label; and Tid is an identifier that only names the row" | |
| K87 | Attribute or characteristic (data mining, databases); variable (statistics); field (databases, programming); dimension (geometry); measurement (sciences) | prose | the "A column is also called" table | |
| K88 | Record (databases); observation (statistics); tuple (relational databases); entity or object (data modelling); instance or case (machine learning, statistics); data point (plots, geometry) | prose | the "A row is also called" table | |
| K89 / TY4 | A column becomes an axis of a space, and a row sits at the point given by its values | figures | iid-point "cm: an axis", "B: a point"; caption "So a column is a dimension, and a row a data point." | |
| K90 | 20,000 | prose | "20,000 gene columns a space of 20,000 dimensions" | Can be worked out from iid-point |
| K91 | From the row name "instance": it keeps the training rows and compares new rows with them | prose | "The row name "instance" gives instance-based learning its name" | |
| K92 | No. A parameter is a number the model learns, such as a weight | prose | "here a parameter is always a number the model learns, such as a weight, and never a column" | |
| K93 | In statistics, the whole set of rows drawn from a population. In machine learning, each row | prose | "In statistics "a sample" is the whole set of rows drawn from a population ... where machine learning calls each row a sample" | |
| K94 | The kind of value the column holds (a category, a count or a measurement). The Types of attribute post sorts columns by it | prose | "the kind of value it holds, a category, a count or a measurement, which decides ... whether an average makes sense" | |
| TY1 | Both parts are at risk. Train on the earlier months, test on the latest months, and keep checking in use | prose (Answers) | "Both. Neighbouring minutes are nearly the same ... Train on the earlier months, test on the latest months, and keep checking the model once it is in use." | iid-time shows the split by time |
| TY2 | About 99 percent. Split by patient, for example 40 for training and 10 for testing | prose (Answers) | "$0.8^{20} \approx 0.012$ ... about 99 percent ... Split by patient" | |
| TY3 | The columns cannot show whether the data is IID; that depends on how the rows were collected. The two columns are perfectly correlated, so one is redundant | prose (Answers) | "The columns cannot tell you, because IID depends on how the rows were collected ... $F = 1.8\,C + 32$, so one of them is redundant" | |
| X1 | No | figures | iid-split: P7's row in the random split has no filled square; "9 of 10 on both sides" | The post has no picture of three patients with three rows; that must be the reader's own sketch for Test yourself 5 |
| X2 | No. Patients 1 and 3 are still called correctly; only benign tumours that B puts between 15 and 17 mm are wrong | figures | iid-shift: patient 1 at 12 and 14, patient 3 at 18 and 20, both on their own side of the 15 mm line; caption | |
| X3 | No | figures | iid-rows: P2 is 31 and P3 is 67 (36 years apart), in "the usual picture of IID rows" | |
| X4 | No | prose | "independence is between rows" | |
| X5 | No | prose | "leaves the rows no more and no less IID" | |
| X6 | No | prose | "Columns need not share a scale ... a separate step" | |
| X7 | 1/216 | prose | "P(A and B) = P(A) × P(B)" and the product over n rows | A direct step from what the post shows |
| X8 | Split by customer, with all of a customer's payments on one side. Because the model will be used in the future, test on a later period as well | prose | "any group of alike rows, such as one customer's payments"; "a later period if it will be used in the future" | The post does not say how to combine a group split with a time split |
| X9 | Identically distributed | prose | "B's sizes come from a different distribution"; "every row comes from the same distribution, whether it is used for training, for testing, or met in use" | An inference; the post does not name the broken part for scanner B either |
| X10 | No. It lands there in at least 95 of 100 test sets, and only for a model whose true score is 90 percent | figures | iid-evidence caption "in at least 95 of 100 random test sets, for a model that gets 90 percent of all new rows right" | |
| X11 | No. The split by time matches use | figures | iid-time caption "puts every test day after every training day, as in use" | The prose gives the same reason |
| X12 | Hold out a place the model was not trained on ("split by place"). If there is no data from that country, no split of the existing data can say how it will do there | prose (second half partly not answerable) | "another hospital's data if it will be used there"; "split by time, by group or by place"; "says nothing about B, because no row from B was in the test set" | The post does not say what to do then |

## Not answerable, and gaps

- **X12, second half (a gap).** The post implies that no score from existing data can speak for a country with no rows. It does not say what to do then: collect some data from that country before trusting the model, or watch the model closely once it is in use there. Answer 1's "keep checking the model once it is in use" is the closest the post comes.
- **Close to gaps.** K53, K54 and X9 each need a small inference. The post says "breaks the same condition" or "a different distribution" but never writes "this breaks identically distributed". One explicit naming, for scanner B, would settle all three. K45 leaves the "1 minus 0.11" step for the reader to do. X8 has no guidance on combining a split by customer with a split by time.

## Number check

Everything below agrees unless marked.

- **184 of 200** is 92 percent.
- **0.8^10 and 0.2^10:** 0.8^10 = 0.107, shown as about 0.11; 0.2^10 = 1.0e-7, shown as 0.0000001. 1 - 0.107 = 0.893, so "about 89 percent" is right.
- **0.8^20** = 0.0115, shown as about 0.012, so "about 99 percent" is right. 40 + 10 = 50 patients, with 10/50 = 0.2 for testing. F = 1.8C + 32 is right.
- **iid-dist:** all bars are on one scale (2.155 units per percent). The weight bands sit correctly at 2 units per kg.
  - Not visible: the hidden bar values add up to 99 percent, because the tails below 40 kg and above 100 kg are left out. The aria-label's rounded figures add up to 100. A reader sees no percentages, so this only matters if values are ever shown.
- **iid-dice:** 36 cells. The filled cell is at first roll 6, second roll 6, and the outlined column is first roll 6.
- **iid-rows:** 103 - 100 = +3, 101 - 103 = -2, 106 - 101 = +5.
- **iid-evidence:** the axis runs at 3.68 units per point, and every bracket end sits at its value.
  - Not visible: the left end of the 2,000-row bracket is drawn at 88.65, not 88.7, which is 0.19 units off.
  - Each range is the 2.5th to 97.5th percentile of the binomial for a true score of 90 percent. They cover 99.1 percent (5 rows), 98.9 (20), 96.7 (200) and 95.2 (2,000) of test sets, so "at least 95 of 100" holds for all four.
- **iid-time:** 16 evenly spaced days. The random split tests days 3, 7, 10 and 14, and each has a training day on both sides. The split by time tests days 13 to 16, with the cut drawn midway between days 12 and 13. Both price lines are the same line, shifted.
- **iid-split:** 20 of 100 squares are filled (P1 to P10: 3, 3, 1, 3, 4, 2, 0, 1, 2, 1), a share of 0.2. 9 of 10 patients have rows on both sides; P7 has none in test. In the split by patient, P4 and P8 give 20 test rows.
- **iid-shift:** sizes 12/14, 14/16 and 18/20 mm, the 15 mm cut-off and the 15 to 17 mm bracket all sit at their values (16.33 units per mm).
- **Gene table and iid-genes:**
  - All eight dots match the table.
  - Gene 4 divided by Gene 1 is 1.96, 2.10, 2.00 and 2.03, so "close to twice" is right.
  - The correlation of Gene 1 with Gene 4 is 0.9995, which fits "almost perfectly correlated". Gene 1 with Gene 2 is -0.15 and with Gene 3 is 0.01, which fits "no pattern".
- **iid-point:** A, B and C are at the right places (2.9 units per cm, 2.3 per kg).
- **Disagrees: Answer 5.** It says "Split at random, most patients have rows on both sides." Question 5 has three visits per patient. With the post's own chance of 0.2 per row going to test, the chance that a patient has rows on both sides is 1 - 0.8^3 - 0.2^3 = 0.48. So on average fewer than half do, not most. The claim holds only with a larger test share (one third gives 0.67). It should either name a test share or say "many" or "some".

## Figures that may suggest something wrong

1. **iid-time.** The line rises steadily, so in the split by time the four test days are the four highest prices. A reader may conclude that a split by time is meant to test on values outside the training range, or to make the test harder. The caption's "as in use" gives the right reason, but the drawing adds a cue the post never explains. An up-and-down line would remove it.
2. **iid-dist.** Adult weights are drawn exactly symmetric. Real adult weights lean to the right (a longer tail of heavier people). Since the only other example is the flat die, a reader may take the symmetric hump as the true shape of weights. The prose's "a lopsided curve" helps a little. The chart also has no vertical axis, so "drawn to one scale" can only be judged by eye.
3. **iid-shift.** Patient 2's scanner B square is filled with the accent colour, but no caption says what the fill means (a wrong call). The caption explains the triangles, the squares and the dotted lines only. The meaning can be guessed from "benign: flagged".
4. **iid-draws.** The dot counts (6 training, 4 test, 3 new) mean nothing and are not explained, which does no harm. The figure leaves "92% in use too?" as an open question that only the prose answers.
5. **Content (not a figure).** The table lists "any table with a time column" as a time series. Later the post says "In a time series each reading depends on the ones before it" and that such data breaks IID. Together these suggest that any table with a date column breaks independence. That is too strong: independent patient records that carry a visit date are not a time series in that sense.

iid-split ("In this random split", with the 89 percent average in the prose), iid-evidence, iid-dice, iid-rows, iid-genes, iid-two-questions and iid-point suggest nothing wrong. Every arrow in them is explained by a caption.

I edited nothing and saved no copies of this report.
