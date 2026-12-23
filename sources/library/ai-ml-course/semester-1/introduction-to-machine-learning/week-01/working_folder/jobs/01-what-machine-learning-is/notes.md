# Facts for "What machine learning is"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about" or "rough".

## Links (full addresses, use each once or more)
- uses of machine learning, when it is the right choice, a person reviewing flagged cases: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- a score that misleads when one answer is rare, what goes wrong when nobody looks at the data first: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- supervised, unsupervised, reinforcement learning compared: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- classification and regression, one table with two possible labels: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- hyperparameters, how they are tuned: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- IID in full, more names for rows and columns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- text and other data turned into tables: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- normal, symmetric and lopsided (skewed) distributions: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- deep learning, neural networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/

## What problem this solves
- telling a handwritten 2 from a 7: easy for a person, nobody can write down the full rules. but many examples exist with the right answer attached
- machine learning: building a program from examples, in place of writing its rules by hand
- one part of artificial intelligence. used by data science as one of its tools

## Heading wanted, word for word, another post links to it: "Writing the rules, or learning them". Figures `marks`, `rules`
- ordinary programming: a person works out the rules, writes them as code. computer runs the code on the data
- example, a school's pass or fail. `marks`: five students, three marks each. results of S1, S2, S3 known. S4, S5 unknown, to be found

| Student | Maths | Physics | Chemistry | Result |
| --- | --- | --- | --- | --- |
| S1 | 72 | 65 | 80 | pass |
| S2 | 30 | 45 | 38 | fail |
| S3 | 55 | 60 | 48 | pass |
| S4 | 68 | 33 | 70 | ? |
| S5 | 41 | 52 | 47 | ? |

- (the figure already shows this table: no need to type it again)
- the school's rule: below 35 in any subject -> fail. otherwise pass if the average is at least 50
- written by a person who knows the rule:

```java
// Written by a person: the rule is typed in.
static boolean passes(int[] marks) {
  int total = 0;
  for (int mark : marks) {
    if (mark < 35) {
      return false; // failed a subject
    }
    total += mark;
  }
  double average = (double) total / marks.length;
  return average >= 50;
}
```

- every number, every comparison in it: chosen by a person
- S4: fail, Physics 33 is below 35. S5: fail, no mark below 35, average $(41 + 52 + 47) / 3 \approx 46.7$, below 50
- machine learning: nobody types the rule. computer gets the marks and known results of S1 to S3, has to find a rule that produces them, then applies it to S4 and S5
- difficulty: three rows fit many rules
- question for the reader, before `rules`: two simple rules, "pass when the Maths mark is above 50" and "pass when the average is at least 50". do they fit S1 to S3? what does each say about S4? -> both fit all three. both pass S4 (Maths 68, average 57). the school's rule fails S4
- `rules`: compares the average rule with the school's rule. the Maths rule is not drawn. two plots, one above the other
  - each student placed by average mark (across, axis starts at 30) and lowest mark (up, axis starts at 25). triangle: passed. square: failed. dot: S4, no result yet
  - average rule passes everyone on or right of the line at 50. school's rule needs a lowest mark of 35 or more as well, on or above the second line
  - shaded strip, right of 50 and below 35: the only place where these two rules disagree
  - upper plot: S1 to S3 known, both rules fit them. S4 in the strip
  - lower plot: S6 added. S6: a made-up student, marks 85, 30, 80, average 65, failed. in the strip, so the average rule is wrong on S6
- S6 rules out both simple rules: Maths 85 is above 50, average 65 is at least 50, both say pass, the known result is fail
- a rule that gets a known row wrong is ruled out. condition: the known results are correct and the answer follows exactly from the marks, as here. real data has mistakes and chance in it, there the aim is few mistakes, not none
- hundreds of past students, some like S6: most wrong rules stop fitting. simple rules that still fit: close to the school's
- why many examples are needed: the examples are the only place the rule can come from. varied ones needed: a hundred more students like S1 rule out nothing new
- when the rule is known, as here: writing it by hand is simpler and exact. the school example only shows the idea
- machine learning fits when both hold (link: where it is used):
  - nobody can write the rule down (reading handwriting), or it would grow too long or change too fast to keep up by hand (catching spam)
  - examples are plentiful

## What goes in and what comes out. Figure `inout`
- same three things, data, a program, output, arranged in two ways
- `inout`: arrow = "goes into" or "comes out of"
  - upper, ordinary programming: data and program (rules a person wrote) go in. output comes out
  - lower, machine learning: data and output (known answers) go in. program (the model) comes out
- **model**: the program machine learning produces. the learned rule that turns a new case (a student's marks) into an answer (pass or fail). then run on new data, such as S4 and S5
- **training**: producing the model from the data
- **learning algorithm**: the procedure training runs. searches for a model whose answers agree with the known answers as closely as it can
- model and learning algorithm: two different things. the algorithm runs in training, the model is its result
- "output" in the lower diagram: the known answers that go with the training data. here the Result column
- question for the reader: why "output" and not "class label"? -> output covers both kinds of answer. categories, pass or fail: called class labels. numbers, the price of a used car: not class labels. two kinds of problem, classification and regression (link: supervised)
- lower diagram = supervised learning: every example comes with its answer. two other kinds (link: kinds of learning):
  - unsupervised: data has no answers. system finds structure, such as groups of similar rows
  - reinforcement: system acts, receives rewards or penalties, sometimes only at the end, a game won or lost

## What a person still does. Figure `work`
- question for the reader: if nobody writes the rule, what is left for a person to do? -> the figure
- `work`: seven steps of a project. 1 decide the task. 2 collect, label data. 3 prepare the data. 4 choose a model. 5 find the rule. 6 check the results. 7 review flagged cases. computer does step 5. people do the other six. steps 3 and 6 marked "code"
- code still written: loading and cleaning the data (3), measuring how well the model does (6). step 5 starts from one more line, a call to a library that runs the learning algorithm. the logic of the decision itself: not written by hand
- step 7: where a wrong answer is costly, people review what the model flags. a bank checks a flagged card payment with the customer before blocking the card (link: where it is used)
- step 4, "choose a model" = choose the learning algorithm, and so the kind of model. example of a kind: **decision tree**, a learned set of nested yes or no questions, like nested `if` / `else`
- engineers rarely write new learning algorithms. libraries have well-tested ones. usual work: pick one, adjust it a little, tune its hyperparameters
- **hyperparameter**: a setting a person chooses before training, not learned from the data by the learning algorithm. example: greatest depth of a decision tree, how many questions it may ask in a row (link: week 2, judging a model)
- inventing a new learning algorithm: research. this subject teaches known ones: what each does, what it assumes about the data, when to choose it
- removed: writing the decision rule by hand. not removed: the people who design the system, check it, answer for it

## The definition: task, performance, experience. Figure `tpe`
- three usual definitions:
  1. science (and art) of programming computers so that they can learn from data
  2. field of study that gives computers the ability to learn without being explicitly programmed
  3. algorithms that improve their performance P at some task T with experience E
- 1 and 2: the same idea as the in-and-out picture. 3, the engineering definition: most useful, names three things every learning problem must have
  - **task** T: what the system must do
  - **performance measure** P: how its results are scored, a number that can be computed
  - **experience** E: the data it learns from
- `tpe`: the student problem. arrows: what goes in, what comes out
  - T: new student -> model -> pass or fail
  - P: 200 past students kept apart from those it learned from. 184 right, 16 wrong. $184 / 200 = 0.92$, 92 percent. made-up numbers
  - E: table of past students, marks and results -> model
- why kept apart: P should say how the model does on students it has not seen
- well-defined learning problem: all three stated. one cannot be stated -> problem not ready to work on
- P fixed early. "the system has improved" means "this number has got better"
- share right can mislead when one answer is rare (link: when the data is wrong). e.g. 3 customers in 100 cancel: "nobody cancels" is right 97 times in 100, finds none of them
- four more problems:

| Task (T) | Score (P) | Data (E) |
| --- | --- | --- |
| Read words written by hand | Share of words right | Word images labelled by people |
| Sort spam from other email | Share of emails right | Emails, some labelled by people |
| Play checkers | Share of games won | Games against itself |
| Drive a four-lane highway by camera | Average distance before an error, judged by a person | Camera images and a person's steering |

- keep the table at three columns, short cells: a phone is narrow
- handwriting: some words not readable with certainty even by a person, a badly written 2 looks like a 7. so P is not expected to reach 100 percent. aim: P as high as possible on words never seen in training
- **annotated data**: data labelled by people, like the word images
- labelling takes people's time -> data often only partly labelled, like the spam emails
- checkers: nobody labels the moves. wins and losses tell which play was good. experience can be a record of what the system did and how it turned out = reinforcement learning
- driving: scored on distance before an error, learns from a person's steering. P and E about different things, allowed. P: what is wanted, safe driving. E: the data that could be recorded
- why "experience": a record of past cases, used to answer new ones
- more data, or better data, should give a better P. P stays no better than guessing however much data is added -> not learning. P that rose first and then levelled off: different case, it did learn, and has got most of what this data and this kind of model can give

## Machine learning, AI and data science. Figure `fields`
- `fields`: machine learning box inside the AI box. data science, dashed box, overlaps both, part of it outside both. one example in each region: route search (AI, not machine learning), spam filter (machine learning), who cancels (machine learning and data science), sales report (data science only)
- **artificial intelligence** (AI): wider field. computers doing things that need intelligence when people do them: reasoning, planning, understanding speech, recognising faces
  - some AI learns nothing from data. shortest route on a road map: a search problem, a classic part of AI
- **machine learning**: the part of AI where behaviour is learned from data, not written by hand. spam filter, "customers who bought this also bought", the check that flags a suspicious card payment
- **data science**: getting useful knowledge from data. collecting, cleaning, analysing with statistics, charts, using the findings to decide
  - model predicting which customers will cancel a subscription: data science using machine learning
  - weekly report of sales by region: data science without it
- voice assistants, chatbots: AI systems with machine learning inside. the parts that recognise speech and produce replies are learned from data

## Rows, columns and the answer column. Figure `dataset`
- data for a learning problem in this subject: a table. books use different names for the same parts
- `dataset`: the student table, parts named. bracket over the three mark columns: features (X). bracket over Result: label (Y). last row outlined: one sample. S4 and S5 are samples too, results unknown. note: Student only names the row
- row = one recorded case: **sample**, **record**, **observation**, also **example**. student table: five samples
- column = one thing recorded about every case: **feature**, **attribute**. features together: the $X$ variables
- column the model is trained to give: **label**, **target**, the $Y$ variable. the answer for a new row. expected to depend on the features, otherwise there is nothing to learn from them
- **class label**: a label whose values are categories, pass and fail
- **gold standard**: labels trusted to be correct, usually because experts produced them
- **annotations**: labels people added to raw data, as with the word images
- in formulas: $x$ usually the features of one row, $y$ its label
- database terms: sample = record, feature = field
- Student column: none of these. only names the row, like a primary key. a model learns nothing from it about who passes
- real data seldom has its answer column marked. the person working on the problem picks it, to suit the question. table of used cars: price is the label for one question, brand for another (link: supervised)
- no column can serve as the answer -> add labels, or use unsupervised learning
- more names for rows and columns: link, data and IID

## What this subject covers. Figure `basket`
- **structured data**: fits a table with a fixed set of columns, every row the same kind of record. this subject works with it
- `basket`: how shop sales become structured. above: till records, lists of different lengths. T1 bread, eggs. T2 milk. T3 eggs, butter. below: one row per transaction (one customer's basket), one column per item, Bread, Milk, Eggs, Butter. 1 if bought, 0 if not. T1: 1, 0, 1, 0. T2: 0, 1, 0, 0. T3: 0, 0, 1, 1. same columns in every row. (T1, T2, T3 here: transactions, nothing to do with the task T)
- **unstructured data**: no fixed set of columns. text, images, sound, video. an email: any number of words. a photo: what it shows depends on how its pixels are arranged. some of it can be turned into tables (link: what real data looks like)
- data assumed **IID**: independent and identically distributed (link: data and IID)
  - independent: rows do not depend on one another
  - identically distributed: every row, also the new ones met after training, comes from the same distribution = same random process, same chances for each possible value
  - why it matters: score measured on rows kept apart from training says how the model will do on new rows only if the new rows come from the same distribution
- left to other subjects: unstructured data. time series and other sequence data, where order of the rows carries meaning, a share price day by day. deep learning = learning with neural networks, models of many layers of simple connected units, behind most current image and language systems (link: deep learning)
- question for the reader: is language translation machine learning? -> yes. neural networks trained on sentences paired with their translations. works on text, so outside this subject

## Why know what happens inside a model. Figures `shape`, `order`
- a few lines of library code train and test a model, with no idea of what the learning algorithm does. poor decisions come from there: algorithm that does not suit the data, settings left at defaults, then the data blamed
- often the data is fine, only not prepared. preparing:
  - cleaning: fixing or removing missing and wrong values
  - putting it into the form the learning algorithm expects
  - picking out the features that carry the information
- some learning algorithms also assume a particular shape of data
- `shape`: two curves, height = how often a value comes up. upper: **normal distribution**, bell-shaped, symmetric, most values near the average, few far from it. lower: lopsided, like incomes, peak at the low end, long tail of few large values (link: skewed and symmetric)
- algorithm assumes each feature is normal, data is not -> transform the data first, or choose another algorithm
- nobody looks at the data before training: what goes wrong (link: when the data is wrong)
- `order`: one bar = whole time of a project. preparing the data fills most of it, far more than training. rough estimate, 60 to 70 percent, differs from project to project. the part between 60 and 70 drawn fainter: edge not exact
- order of work: understand and prepare the data, choose the features, then choose the learning algorithm that suits them
- knowing what each algorithm does inside, what it assumes, where it fails: makes that last choice possible. comparison: hash map or sorted tree. both store keys. knowing how each works tells which suits many range queries: the sorted tree, its keys are in order

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| T | "T": the task, what the system must do |
| P | "P": the performance measure, how its results are scored |
| E | "E": the experience, the data it learns from |
| $X$ | "capital X": the features, all of them together |
| $Y$ | "capital Y": the label column |
| $x$ | "x": the features of one row |
| $y$ | "y": the label of one row |

## To remember
- ordinary programming: data and a program in, output out. machine learning: data and known output in, a program out = the model
- a few rows fit many rules, many varied rows narrow them down. rule known -> write it by hand
- learning problem stated by task T, performance measure P, experience E
- row = sample. column = feature ($X$). answer column = label ($Y$)
- machine learning is part of AI. data science overlaps both. this subject: structured data in tables, assumed IID
- people still prepare the data, choose the algorithm, check the results, answer for the system

## Test yourself
1. program converting Celsius to Fahrenheit: build it with machine learning? -> no. rule known exactly, $F = 1.8\,C + 32$ ($C$: degrees Celsius, $F$: degrees Fahrenheit). write it by hand. learning it from examples costs more, can only add errors
2. another known student, S7: 45, 70, 80, passed. which of the three rules (Maths rule, average rule, school's rule) does S7 rule out? -> only the Maths rule: Maths 45 is not above 50, says fail, S7 passed. average rule: 65, pass. school's rule: lowest mark 45, average 65, pass
3. state T, P, E for predicting tomorrow's rainfall in a city -> T: predict tomorrow's rainfall in millimetres. P: how far predictions are from the actual rainfall, averaged over many days, ignoring too high or too low. percentage correct does not fit, a predicted number is rarely exactly right. E: weather records of past years, each day with the rainfall of the day after
4. bank's table of past loans. columns: application number, monthly income, age, number of existing loans, whether the loan was repaid. model to predict repayment for new applications. samples, features, label? which column is none of them? -> each row, one past loan: a sample. features: monthly income, age, number of existing loans. label: whether repaid, a class label, values yes and no. application number: only names the row
5. place in the figure of the three fields: weekly report of sales by region. model predicting which customers will cancel. program finding the shortest route on a map -> report: data science, outside the other two. cancellation model: where data science overlaps machine learning. route finder: AI, outside machine learning, learns nothing from data
6. draw from memory what goes in and what comes out, for ordinary programming and for machine learning. mark the model -> ordinary: data and a program in, output out. machine learning: data and known output in, a program out, that program is the model
