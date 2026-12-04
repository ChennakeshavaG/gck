# Blind test: week 1 post 01, after the picture-first rewrite

Post read: `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is.md`. I read nothing else and edited nothing. The post has ten figures and no demos.

Result: of 85 questions, 31 can be answered from the figures and captions alone, 54 need the prose, and none is unanswerable. Every number in the post and its figures agrees except one count: the "dataset" figure shows three rows of a table that the prose says has five samples.

Sources: F = figures and captions alone, P = needs the prose, N = not answerable.

| Q | Answer | From | Quote that carries it | Note |
| --- | --- | --- | --- | --- |
| K1 | Ordinary programming takes data and a program a person wrote, and gives output. Machine learning takes data and the known output, and gives the program. | F | inout: "Ordinary programming": Data, Program ("rules a person wrote") into Computer, Output out. "Machine learning": Data, Output ("known answers") into Computer ("training"), Program ("the model") out. Caption: "In machine learning the program is what comes out, and that program is the model." | The arrows are read by convention. Only the prose says what they mean. |
| K2 | Telling a handwritten 2 from a 7. | P | "Nobody can write down the rules for telling a handwritten 2 from a 7, but there are many examples with the right answer attached." | No figure carries this. |
| K3 | A person writes the rules as a program; the computer runs it on the data and produces output. | F | inout, top: "Program", "rules a person wrote", into "Computer", "Output" out. | Prose: "the computer runs that code on the data." |
| K4 | Known: S1, S2, S3. To be found: S4, S5. | F | marks: "result known: learn from these" over S1 to S3; "result unknown: answer these" over S4 and S5, each with "?". | |
| K5 | Fail, because 34 is below 35. | F | rules caption: "The average rule passes everyone right of the line at 50; the school's rule also needs a lowest mark of 35 or more". | For a reader of the figures alone, the word "also" is the only sign that the school's rule includes the average of 50. The prose states the rule in full. |
| K6 | Every number (35, 50) and every comparison (below 35, at least 50). | P | "Every number and every comparison in that method was chosen by a person." | The reader has to find the numbers in the code; the post does not list them. |
| K7 | S4 fails because Physics 33 is below 35. S5 fails because its average, 46.7, is below 50. | F (worked out) | marks: S4 68, 33, 70; S5 41, 52, 47; rule from the rules caption. rules: S4 sits in "rules disagree". | S5 is not in the rules figure, so the reader must work out its average. Prose: "It fails S4 for the Physics mark of 33, and S5 for an average of (41 + 52 + 47) / 3 ≈ 46.7." |
| K8 | Learns from S1 to S3; answers S4 and S5. | F | marks: "result known: learn from these", "result unknown: answer these". | |
| K9 | "Pass when the Maths mark is above 50" and "pass when the average is at least 50". | P | "try two rules on S1 to S3, "pass when the Maths mark is above 50" and "pass when the average is at least 50"" | The figures show only the average rule. The Maths rule is in the prose only. |
| K10 | Both simple rules pass S4. The school's rule fails it for Physics 33. | P | "Both simple rules fit S1 to S3, and both pass S4, which the school's rule fails for its Physics mark." | The figure gives the average-rule half (S4 in "rules disagree"). The Maths rule is not drawn. |
| K11 | A student who failed although the average is at least 50, because one mark is below 35, like S6. | F | rules caption: "Below, S6 failed but passes the average rule." Bottom panel "S6 added", S6 square in "rules disagree". | Only the prose says that such a row rules a rule out: "A rule that gets a known row wrong is ruled out". S6's marks are given only in the prose. |
| K12 | The rule can only come from the examples. A few rows fit many rules; many rows rule out the wrong ones. | P | "Machine learning needs many examples because the examples are the only place the rule can come from." | The figure shows one extra row ruling out one rule. The word "many" comes from the prose. |
| K13 | Not machine learning: the formula is known, so write it by hand. | P | Answer 1: "No. The rule is known exactly, F = 1.8 C + 32, so it should be written by hand." | |
| K14 | The rule cannot be written down, or would grow too long or change too fast to keep by hand, and examples are plentiful. | P | "Machine learning is for rules that nobody can write down, or that would grow too long or change too fast to keep up by hand, ... and for which examples are plentiful." | |
| K15 | The program that machine learning produces. It takes a new case and gives the answer. | F | inout: "Program", "the model", as what comes out. tpe: "new student" into "model", "pass or fail" out. | |
| K16 | The computer producing the model from data and known answers. | F | inout: "training" under the machine learning "Computer" box. | A small label only. Prose: "Training is producing the model from the data". |
| K17 | The procedure that training runs. It searches for a model that gives the known answers for the known examples. | P | "the learning algorithm is the procedure that training runs: it searches for a model that gives the known answers for the known examples." | "work" says "4 choose an algorithm" but does not say what an algorithm is. |
| K18 | Ordinary: data and program in, output out. Machine learning: data and known output in, program (the model) out. | F | inout, as in K1. | |
| K19 | The known answers that go with the training data. | F | inout: "Output" with "known answers" beneath. | "the Result column" is in the prose only. |
| K20 | The answers can be categories (class labels) or numbers, and "output" covers both. | P | "They can be categories, such as pass or fail, which are called class labels, or numbers, such as the price of a used car. "Output" covers both" | |
| K21 | Supervised learning. | P | "The picture is supervised learning, in which every example comes with its answer." | |
| K22 | Finds structure, such as groups of similar rows. | P | "the system finds structure such as groups of similar rows." | |
| K23 | Rewards or penalties for what it does, sometimes only at the end. | P | "the system acts and receives rewards or penalties, sometimes only at the end, as with a game won or lost." | |
| K24 | Decide the task, collect and label data, prepare the data, choose an algorithm, check the results, review flagged cases. | F | work: "people" brackets over steps 1 to 4 and 6 to 7. Caption: "people do the other six". | |
| K25 | Code to prepare the data, to run the step that finds the rule, and to check the results. | F | work: "code" beside steps 3, 5 and 6. Caption: "steps 3, 5 and 6 still mean writing code." | What the step 5 code does is in the prose: "calls a library that runs the learning algorithm". See figure problem 4. |
| K26 | Choosing which learning algorithm to use, and so which kind of model. A decision tree is a learned set of nested yes or no questions. | P | ""Choose a model", step 4, means choosing which learning algorithm, and so which kind of model, to use, such as a decision tree: a learned set of nested yes or no questions." | The figure's step 4 reads "choose an algorithm". See figure problem 3. |
| K27 | Rarely. They pick a tested one from a library, adjust it and tune its hyperparameters. | P | "Engineers rarely write new learning algorithms. Libraries provide well-tested ones" | |
| K28 | A setting that a person chooses before training, which the algorithm does not learn from the data. | P | "A hyperparameter is a setting that a person chooses before training, which the learning algorithm does not learn from the data" | No example is given. |
| K29 | What each one does, what it assumes about the data, and when to choose it. | P | "this subject teaches the known ones: what each does, what it assumes about the data, and when to choose it." | |
| K30 | Check the results; review flagged cases. | F | work: "6 check the results", "7 review flagged cases", under "people". | |
| K31 | It removes finding the rule by hand. It does not remove the people who do every other step. | F | work caption: "The computer does step 5, finding the rule; people do the other six". | Prose: "Machine learning removes the need to write the decision rule by hand." |
| K32 | Algorithms that improve their performance P at some task T with experience E. | P | "3. Algorithms that improve their performance P at some task T with experience E." | "tpe" names the three parts but does not give the definition. |
| K33 | It names three things that every learning problem must have. | P | "the most useful, because it names three things that every learning problem must have" | |
| K34 | Task, performance, experience. | F | tpe: "T: task" "what the system must do"; "P: performance" "how results are scored"; "E: experience" "the data it learns from". | |
| K35 | When T, P and E are all stated. | P | "A learning problem is well defined when all three are stated" | |
| K36 | "Improved" means "this number got better", so the number has to be fixed first. | P | "P has to be fixed early, because "the system has improved" means "this number has got better"." | |
| K37 | T: from a new student's marks, say pass or fail. P: share right on 200 past students kept apart; 184 of 200 is 92 percent. E: the table of past students. | F | tpe: "new student", "model", "pass or fail"; "184 right", "16 wrong", "92 percent"; "past students" into "model". Caption: "P is measured on 200 past students kept apart". | |
| K38 | T: read words written by hand. P: share of words right. E: word images labelled by people. | P | Table row: "Read words written by hand / Share of words right / Word images labelled by people". | |
| K39 | Only some of the emails are labelled. | P | "Emails, some labelled by people"; "data is often only partly labelled, like the spam emails." | |
| K40 | Games it plays against itself. Wins and losses show which play was good. | P | "Nobody labels the checkers moves: the wins and losses tell the program which play was good." | |
| K41 | T: drive a four-lane highway by camera. P: average distance before an error, judged by a person. E: camera images and a person's steering. | P | Table row for driving. | |
| K42 | Even a person cannot read some handwriting for certain. | P | "Even a person cannot read some handwriting with certainty (a badly written 2 can look like a 7), so P does not reach 100 percent" | |
| K43 | Data labelled by people. | P | "Data labelled by people, like these images, is called annotated data." | |
| K44 | Labelling takes people's time. | P | "Labelling takes people's time, so data is often only partly labelled" | |
| K45 | Yes: a record of what the system did and how it turned out, as in checkers. | P | "So experience can be a record of what the system did and how it turned out, which is reinforcement learning." | |
| K46 | P describes what is wanted, safe driving; E is the data that could be recorded. | P | "P describes what is wanted, safe driving, and E is the data that could be recorded." | |
| K47 | It is a record of past cases that the system uses to answer new ones. | P | "Data is called experience because it is a record of past cases, which the system uses to answer new ones." | |
| K48 | The system is not learning. | P | "If the score never rises as data is added, the system is not learning." | This covers a score that never rises. It does not cover one that rose and then levelled off. |
| K49 | No. Route search is AI but not machine learning. | F (worked out) | fields: "route search" inside "Artificial intelligence", outside "Machine learning". | That machine learning means learning from data comes from "inout". The prose says it outright: "Some AI learns nothing from data". |
| K50 | No. It is AI outside machine learning. | F | fields: "route search" outside the "Machine learning" box. | |
| K51 | A spam filter. | F | fields: "spam filter" inside "Machine learning". | |
| K52 | Getting useful knowledge from data: collecting it, cleaning it, analysing it with statistics, charting it, and using what is found to decide. | P | "Data science is getting useful knowledge from data: collecting it, cleaning it, analysing it with statistics, showing it in charts, and using what is found to make decisions." | "fields" shows where data science sits, not what it is. |
| K53 | The cancellation model. | F | fields: "who cancels" where the dashed box overlaps "Machine learning"; "sales report" in the dashed box outside the others. | |
| K54 | Machine learning lies inside AI. Data science overlaps both, and part of it lies outside both. | F | fields caption: "Machine learning lies inside artificial intelligence. Data science overlaps both, and part of it lies outside them." | |
| K55 | They are AI systems with machine learning inside them. | P | "Voice assistants and chatbots are AI systems with machine learning inside them" | Not placed in "fields". |
| K56 | Different books use different names. | P | "different books use different names for its parts." | |
| K57 | Sample, record, observation. | P | "A row, one recorded case, is a sample, a record or an observation." | "dataset" gives only "sample". |
| K58 | Feature or attribute; together, the X variables. | P | "A column, one thing recorded about every case, is a feature or an attribute." | "dataset" gives only "features (X)". |
| K59 | The answer column, here Result. | F | dataset: "label (Y)" over "Result". Caption: "the Result column is the label". | The general meaning and the name "target" are in the prose only. |
| K60 | Class label: a label whose values are categories. Gold standard: labels trusted to be correct, usually because experts produced them. Annotations: labels that people added to raw data. | P | "A label whose values are categories, such as pass and fail, is a class label. Labels trusted to be correct, usually because experts produced them, are the gold standard, and labels that people added to raw data ... are annotations." | |
| K61 | X: the features. Y: the label. Lower-case x and y: the features and label of one row. | F | dataset: "features (X)", "label (Y)". | The lower-case meaning is in the prose: "x usually stands for the features of one row and y for its label." |
| K62 | The application number. | P | Answer 4: "The application number only names the row." | The loan table is in the prose only. "dataset" gives the idea: "Student only names the row". |
| K63 | A sample is a record; a feature is a field. | P | "In database terms, a sample is a record and a feature is a field." | |
| K64 | Its value depends on the features. Which column is the label depends on the question. | P | "it depends on the features"; "The person working on the problem picks it to suit the question" | The question can be read both ways, and the post covers both. |
| K65 | Yes. In a table of used cars, price is the label for one question and brand for another. | P | "a table of used cars in which the price is the label for one question and the brand for another." | The table itself is in post 05. |
| K66 | The problem calls for unsupervised learning. | P | "If no column can serve as the answer, the problem calls for unsupervised learning." | |
| K67 | Data that fits a table with a fixed set of columns, in which every row is the same kind of record. | P | "structured data: data that fits a table with a fixed set of columns, in which every row is the same kind of record." | "basket" shows the idea but never uses the term. |
| K68 | Columns Bread, Milk, Eggs, Butter. T1: 1, 0, 1, 0. T2: 0, 1, 0, 0. | F | basket table, rows T1 and T2. | |
| K69 | One column per item, holding 1 if the item was bought and 0 if not. | F | basket caption: "Written with one column per item, holding 1 if the item was bought and 0 if not, every basket has the same columns." | |
| K70 | It can have any number of words, so it has no fixed set of columns. | P | "an email can have any number of words" | |
| K71 | Independent and identically distributed. The rows do not depend on each other, and every row, new ones included, comes from the same distribution. The score can be trusted only when this holds. | P | "every row, including the new ones the model meets after training, comes from the same distribution"; "why a model's score can be trusted only when it holds" | The reason is left to week 2. |
| K72 | Unstructured data, time series and other sequence data, and deep learning. | P | "Later subjects cover unstructured data; time series and other sequence data ...; and deep learning" | |
| K73 | It is machine learning, but it is not in this subject, because it works on text. | P | "Language translation is machine learning, ... but it works on text, so it belongs there." | |
| K74 | An algorithm that does not suit the data is used, its settings are left at their defaults, and then the data is blamed. | P | "a learning algorithm that does not suit the data, settings left at their defaults, and then the data blamed for the poor results." | |
| K75 | Cleaning it, putting it into the form the algorithm expects, and picking out the features that carry the information. | P | "Preparing it means cleaning it (fixing or removing missing and wrong values), putting it into the form the learning algorithm expects, and picking out the features that carry the information." | |
| K76 | Transform the data first, or choose another algorithm. | P | "the data has to be transformed first, or another algorithm chosen." | "shape" shows only the two shapes. |
| K77 | Preparing the data. | F | order: "preparing data" fills most of the bar. Caption: "Preparing the data takes most of the time". | |
| K78 | Data first, then features, then the algorithm. | P | "The order of work is to understand and prepare the data, choose the features, and then choose the learning algorithm that suits them." | "work" has no step for choosing features. |
| K79 | You can only choose an algorithm that suits the data if you know what each one does, what it assumes and where it fails. | P | "Knowing what each algorithm does inside, what it assumes and where it fails is what makes that last choice possible." | |
| K80 | T: predict tomorrow's rainfall in millimetres. P: how far the prediction is from the actual rainfall, averaged over many days, whether too high or too low. E: weather records from past years, each day with the rainfall that followed. | P | Answer 3. | |
| K81 | Learning it would cost more and could only add errors. Writing it by hand is simpler and exact. | P | Answer 1: "Learning it from examples would cost more and could only add errors." | |
| X1 | No. Two rules can both fit every known row and still disagree on a new one, and a later known row can show that one of them is wrong. | F | rules, top ("S1 to S3 known"): S1 and S3 in "both pass", S2 in "both fail", S4 in "rules disagree". Caption: "Below, S6 failed but passes the average rule." | Prose: "A few rows fit many rules; many rows narrow them down." |
| X2 | Yes, for every step except finding the rule. | F | work: "people" brackets over steps 1 to 4 and 6 to 7. | |
| X3 | 60 to 70 percent. | F | order: "60 to 70 percent". Caption: "the lecturer put it at 60 to 70 percent". | |
| X4 | T: from a customer's record, say whether they will cancel next month. P: share of customers predicted right, measured on past customers kept apart. E: records of past customers, each with whether they cancelled. | F (by analogy) | The pattern in "tpe" ("past students" into "model"; "new student", "model", "pass or fail"; "92 percent"; "kept apart"), applied to "who cancels" in "fields". | No quote states this case. The post does not warn that share right is a poor score when few customers cancel. |

## Not answerable

None. Three answers are only partial:

- K71: the post says the score can be trusted only when the data is IID, but leaves the reason to week 2.
- K28: the post defines a hyperparameter but gives no example.
- X4: the answer comes by analogy with the student problem; no sentence states it.

## Gaps: answerable from my own knowledge, not from the post

1. **The score when one answer is rare (X4).** If 3 percent of customers cancel, a model that says "nobody cancels" is 97 percent right. The only score the post gives for a pass or fail problem is the share right, so a reader who copies the student example picks a poor measure here.
2. **Why IID matters (K71).** A score measured on rows kept apart predicts the score on new rows only if the new rows come from the same distribution. If rows depend on each other, for example when the same customer appears in both sets, the score looks better than it is.
3. **An example of a hyperparameter (K28),** such as the depth of a decision tree.
4. **A score that stops rising (K48).** The post explains only a score that never rises. A score that rose and then levelled off means something else: the model has learned what it can from this kind of data.

## Figures that suggest something wrong

1. **rules: "both" does not say which two rules.** The labels "both fail", "both pass" and "rules disagree" refer to the average rule and the school's rule, and only the caption says so. The sentence just before the figure asks the reader to try the Maths rule and the average rule "before looking at the figure". A reader will likely take "both" to mean those two, and that reading is wrong. The Maths rule cannot be drawn on these axes, and a student in "both pass" can still have a Maths mark below 50.
2. **rules: the axes do not start at 0.** The average axis runs from 30 to 80 and the lowest-mark axis from 25 to 70, and the corner has no label. Only 35 and 50 are marked. No position is wrong, but a reader may assume the corner is 0.
3. **work: the figure and the prose word step 4 differently.** The figure says "4 choose an algorithm"; the prose says ""Choose a model", step 4". A reader who looks for "choose a model" in the figure will not find it.
4. **work: "code" beside the computer's step.** Step 5, "find the rule", is under the "computer" bracket and is also tagged "code". From the figure alone this can read as a person writing the rule as code, the opposite of the point. Only the prose explains that the code calls a library.
5. **dataset: three rows, where the prose says five samples.** The caption calls the figure "The student table", and the next sentence says "The student table has five samples." The figure shows only S1 to S3. It may also suggest that only rows with a label count as samples.
6. **fields: an empty region with no meaning.** The dashed data science box also covers part of AI that lies outside machine learning, above the machine learning box. Nothing sits there, and the post never says that data science overlaps AI outside machine learning. The region exists only because of where the boxes are drawn. The "Data science" label also sits above its dashed box, outside it.
7. **order: the bracket can be read the wrong way.** The bracket spans only the pale strip between 60 and 70 percent, and its label is "60 to 70 percent". A bracket normally names the span it encloses, so a reader may take the small pale strip to be 60 to 70 percent of the time. The figure does not say what the pale shade means (that the boundary is uncertain). The "start" and "end" labels also turn the bar into a timeline, which suggests that all data preparation happens first, in one block.
8. **tpe and inout: arrows with more than one meaning.** In "tpe", the arrow from "past students" to "model" means "is learned from", while the arrows in the task row mean "goes in" and "comes out". Neither figure says what an arrow means; the prose does so for "inout" only. "tpe" also lists the parts as E, T, P, while the text gives them as T, P, E.

## Number check

All of these agree:

- Averages and lowest marks: S1 72.3 and 65, S2 37.7 and 30, S3 54.3 and 48, S4 57 and 33, S5 46.7 and 41 (140 / 3 = 46.67, as the post says), S6 65 and 30, S7 65 and 45.
- Rule outcomes: both simple rules fit S1 to S3 and pass S4, and the school's rule fails S4 and S5. Both simple rules pass S6, but S6 failed, so S6 rules out both. S7 rules out only the Maths rule (Maths 45), as Answer 2 says.
- The rules figure is drawn to scale. Across: x = 140 + 5 times (average minus 50). Down (SVG y grows downward): y = 130.9 + 3.1 times (35 minus lowest mark). S2, S4 and S6 sit exactly on these. S1 and S3 are within half a unit (under 0.2 marks); the gap comes from how the triangles are drawn around their points. The bottom panel is the top panel moved down by exactly 188.
- tpe: a bar 184 wide inside an outline 200 wide; 16 wrong; 184 / 200 = 92 percent.
- order: the solid part is 170.4 of 284, which is 60 percent. The pale part is 28.4, which is 10 percent, and it ends at 70 percent.
- work: seven steps, one for the computer and six for people. Each bracket spans the right boxes.
- basket: the table of 0s and 1s matches the three lists.
- dataset: the marks match the marks figure.
- shape: the normal curve is symmetric and bell-shaped (a true Gaussian). The lopsided curve peaks near the low end and has a long tail to the right.
- Answer 1: F = 1.8 C + 32 is correct.

The only disagreement is the row count described in figure problem 5.
