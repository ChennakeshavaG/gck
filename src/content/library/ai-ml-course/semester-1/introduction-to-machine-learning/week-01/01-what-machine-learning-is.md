---
title: "What machine learning is"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What problem machine learning solves, what goes in and what comes out, and the words used for a learning problem and its data."
---

Think about telling a handwritten 2 from a 7. You can do it at a glance, but try writing down every rule that covers every way a person can draw those two digits. You cannot. The strokes vary too much, the exceptions multiply, and nobody has managed to write a set of `if` statements that covers them all. Yet thousands of labelled examples exist: images of digits, each with the right answer attached. Machine learning starts from that gap. When examples are plentiful but the rules are impossible to write by hand, a computer can build a program from the examples instead.

Machine learning is one part of artificial intelligence, and it is used by data science as one of its tools. This post sets out what it does, what vocabulary it uses, and what a person still has to do when the computer is doing the learning.

## Writing the rules, or learning them

Suppose a school needs to decide which students pass and which fail, using three exam marks. The results for three students are known; two more need an answer.

```figure
marks
Five students with their marks. S1, S2 and S3 have known results. S4 and S5 are the ones to answer.
```

The school's rule: a student fails if any single mark is below 35. Otherwise the student passes when the average of the three marks is at least 50.

In ordinary programming, a person who knows the rule writes it as code. Here it is in Java:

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

Every number and every comparison in that method was chosen by a person. Running it on S4 gives fail: Physics is 33, which is below 35. Running it on S5 also gives fail: no mark is below 35, but the average is $(41 + 52 + 47) / 3 \approx 46.7$, which is below 50.

Machine learning takes a different path. Nobody types the rule. The computer receives the marks and known results of S1, S2 and S3, and has to find a rule that produces those results. It then applies that rule to S4 and S5.

### A few rows fit many rules

Three known rows are not much to go on. Consider two simple rules:

- "Pass when the Maths mark is above 50."
- "Pass when the average of the three marks is at least 50."

Do both fit S1, S2 and S3? S1 has Maths 72 and average 72.3: both rules say pass, matching the known result. S2 has Maths 30 and average 37.7: both say fail, correct again. S3 has Maths 55 and average 54.3: both say pass, also correct. So both rules agree with every known result.

Now look at S4. Maths is 68 (above 50) and the average is 57 (at least 50). Both simple rules pass S4. The school's actual rule fails S4, because Physics 33 is below 35. With only three known examples, there is no way to tell which rule is right.

```figure
rules
The average rule compared with the school's rule, on two plots. Each student is placed by its average mark and its lowest mark. Where the two rules disagree is a shaded strip. In the upper plot S4 sits in that strip. In the lower plot a new student S6, who failed, also sits there, ruling out the average rule.
```

Both plots place each student by average mark (across, starting at 30) and lowest mark (up, starting at 25). A triangle passed, a square failed, and the dot, S4, has no result yet. The average rule passes everyone on or to the right of the line at 50. The school's rule also needs a lowest mark of 35 or more. The shaded strip, right of 50 and below 35, is the only region where these two rules disagree. S4 sits in that strip. The Maths rule is not drawn.

The lower plot adds a made-up student, S6, with marks 85, 30 and 80. The average is 65, the lowest mark is 30, and S6 failed. S6 rules out both simple rules: Maths 85 is above 50, and the average 65 is at least 50, so both say pass, but the known result is fail.

A rule that gets a known row wrong is ruled out. This holds when the known results are correct and the answer follows exactly from the marks, as it does here. Real data has mistakes and chance in it; there the aim is few mistakes, not none.

If the school had hundreds of past students, some of them like S6, most wrong rules would stop fitting. The simple rules that still fit would be close to the school's actual rule. That is why many examples are needed: the examples are the only place the rule can come from, and they must be varied. A hundred more students exactly like S1 would rule out nothing new.

### When to write, when to learn

When the rule is known, as it is here, writing it by hand is simpler and exact. The school example only shows the idea. Machine learning fits when two things hold at once:

- Nobody can write the rule down (reading handwriting), or the rule would grow too long or change too fast to maintain by hand (catching spam). [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) covers more examples.
- Examples with known answers are plentiful.

## What goes in and what comes out

The same three things, data, a program and output, appear in both ordinary programming and machine learning. The difference is which ones go in and which one comes out.

```figure
inout
Two diagrams. In ordinary programming, data and a program go in and output comes out. In machine learning, data and known output go in and a program, the model, comes out.
```

In ordinary programming, a person writes the program (the rules), feeds it data, and output comes out. In machine learning, the data and the known output (the answers) go in, and a program comes out. That program is the **model**: the learned rule that turns a new case, such as a student's marks, into an answer, such as pass or fail. After training, the model is run on new data like S4 and S5.

**Training** is the process of producing the model from the data. The procedure that training runs is called the **learning algorithm**. It searches for a model whose answers agree with the known answers as closely as it can. The model and the learning algorithm are two different things: the algorithm runs during training, and the model is its result.

The "output" in the lower diagram is the known answers that come with the training data: here, the Result column. Why call it "output" instead of "class label"? Because output covers both kinds of answer. Categories like pass and fail are called class labels. Numbers like the price of a used car are not. Those are the two kinds of supervised learning problem, [classification and regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

The lower diagram is **supervised learning**: every training example comes with its answer. There are [two other kinds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/):

- **Unsupervised learning.** The data has no answers. The system finds structure on its own, such as groups of similar rows.
- **Reinforcement learning.** The system acts, receives rewards or penalties, and learns from the outcomes. Sometimes the reward comes only at the end, like a game won or lost.

## What a person still does

If nobody writes the rule, what is left for a person to do?

```figure
work
Seven steps of a machine learning project. The computer does step 5, finding the rule. People do the other six, including preparing the data and checking the results.
```

Quite a lot. Of seven steps in a typical project, the computer handles one: finding the rule (step 5). People decide the task, collect and label the data, prepare it, choose the kind of model, check the results, and review flagged cases.

Code is still written for steps 3 and 6: loading and cleaning the data, and measuring how well the model does. Step 5 starts from one more line of code, a call to a library that runs the learning algorithm. What is removed is the logic of the decision itself. It is not written by hand.

Step 7 matters where a wrong answer is costly. A bank that flags a suspicious card payment checks with the customer before blocking the card, keeping [a person in the loop](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/).

Step 4, "choose a model," means choosing the learning algorithm and so the kind of model it will produce. One example is a **decision tree**: a learned set of nested yes-or-no questions, like nested `if` / `else` blocks.

Engineers rarely write new learning algorithms. Libraries have well-tested ones. The usual work is to pick one, adjust it, and tune its **hyperparameters**: settings a person chooses before training, not learned from the data by the learning algorithm. An example is the greatest depth of a decision tree, how many questions it may ask in a row. [Hyperparameters and how they are tuned](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) are covered in a later post.

Inventing a new learning algorithm is research. This subject teaches known ones: what each does, what it assumes about the data, and when to choose it.

What was removed is writing the decision rule by hand. What was not removed is the people who design the system, check it, and answer for it.

## The definition: task, performance, experience

Three usual definitions of machine learning:

1. The science (and art) of programming computers so that they can learn from data.
2. The field of study that gives computers the ability to learn without being explicitly programmed.
3. Algorithms that improve their performance P at some task T with experience E.

The first two say the same thing as the in-and-out picture. The third, the engineering definition, is the most useful because it names three things every learning problem must have:

- **Task** (T): what the system must do.
- **Performance measure** (P): how the results are scored, a number that can be computed.
- **Experience** (E): the data the system learns from.

```figure
tpe
The student problem broken into T, P and E. T: a new student goes in, pass or fail comes out. P: 184 out of 200 kept-apart students answered correctly, 92 percent. E: the model is learned from a table of past students.
```

For the student problem: T is predicting pass or fail for a new student. P is the share of correct answers on 200 past students kept apart from those the model learned from, here $184 / 200 = 0.92$, or 92 percent. (Those are made-up numbers.) E is the table of past students with their marks and results.

Why "kept apart"? P should say how the model does on students it has never seen. If you test on the same rows you trained on, a model that memorised the answers would score perfectly and could still do badly on anyone new.

A well-defined learning problem has all three stated. If any one of them cannot be stated, the problem is not ready to work on. P is fixed early: "the system has improved" means "this number has got better."

The share right can mislead when one answer is rare. If 3 customers in 100 cancel a subscription, a model that always predicts "nobody cancels" is right 97 times in 100 yet finds none of the cancellations. [What goes wrong with a misleading score](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) is worth reading before choosing P.

Here are four more learning problems, each with T, P and E:

| Task (T) | Score (P) | Data (E) |
| --- | --- | --- |
| Read handwritten words | Share of words right | Word images labelled by people |
| Sort spam from other email | Share of emails right | Emails, some labelled by people |
| Play checkers | Share of games won | Games against itself |
| Drive a four-lane highway by camera | Average distance before an error, judged by a person | Camera images and a person's steering |

Handwriting recognition: some words are not readable with certainty even by a person, because a badly written 2 looks like a 7. P is not expected to reach 100 percent. The aim is to make P as high as possible on words never seen in training.

**Annotated data** is data labelled by people, like the word images. Labelling takes people's time, so data is often only partly labelled, like the spam emails.

Checkers: nobody labels the moves. Wins and losses tell which play was good. The experience is a record of what the system did and how it turned out. That is reinforcement learning.

Driving: the score is about safe driving (distance before an error), and the experience is a person's steering on camera images. P and E can be about different things. P says what is wanted; E is the data that could be recorded.

The word "experience" comes from this idea: a record of past cases, used to answer new ones. More data, or better data, should give a better P. If P stays no better than guessing however much data is added, the system is not learning. If P rose at first and then levelled off, that is a different case: the system did learn, and has got most of what this data and this kind of model can give.

## Machine learning, AI and data science

```figure
fields
Machine learning inside the larger box of artificial intelligence, with data science as a dashed box that overlaps both and extends outside. Examples in each region: route search in AI only, spam filter in machine learning, who cancels in the overlap of machine learning and data science, sales report in data science only.
```

**Artificial intelligence** (AI) is the wider field: computers doing things that need intelligence when people do them, such as reasoning, planning, understanding speech and recognising faces. Some AI learns nothing from data. Finding the shortest route on a road map is a search problem, a classic part of AI.

**Machine learning** is the part of AI where behaviour is learned from data, not written by hand. A spam filter, "customers who bought this also bought," and the check that flags a suspicious card payment are all machine learning.

**Data science** is getting useful knowledge from data: collecting, cleaning, analysing with statistics and charts, and using the findings to decide. A model predicting which customers will cancel a subscription is data science using machine learning. A weekly report of sales by region is data science without it.

Voice assistants and chatbots are AI systems with machine learning inside. The parts that recognise speech and produce replies are learned from data.

## Rows, columns and the answer column

Data for a learning problem in this subject comes as a table. Books use different names for the same parts.

```figure
dataset
The student table with its parts named. The three mark columns are the features, X. The Result column is the label, Y. One row is outlined as a sample. The Student column only names the row.
```

A row is one recorded case: a **sample** (also called a record, an observation, or an example). The student table has five samples.

A column is one thing recorded about every case: a **feature** (also called an attribute). The features together are the $X$ variables. If you have worked with databases, a sample is a record and a feature is a field.

The column the model is trained to give is the **label** (also called the target): the $Y$ variable. It is the answer for a new row, and it is expected to depend on the features. If it does not, there is nothing to learn from them.

A **class label** is a label whose values are categories, like pass and fail. A **gold standard** is a set of labels trusted to be correct, usually because experts produced them. **Annotations** are labels people added to raw data, as with the word images.

In formulas, $x$ usually stands for the features of one row and $y$ for its label.

The Student column is none of these. It only names the row, like a primary key in a database. A model learns nothing from it about who passes.

Real data seldom has its answer column marked. The person working on the problem picks it, to suit the question being asked. A table of used cars: price is the label for one question, brand for another. [Classification and regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) discusses how the choice of label determines the kind of problem.

If no column can serve as the answer, either add labels or use unsupervised learning. [More names for rows and columns](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) appear in a later post.

## What this subject covers

**Structured data** fits a table with a fixed set of columns, where every row is the same kind of record. This subject works with structured data.

```figure
basket
How shop sales become structured data. Three baskets of different lengths become a table with one row per basket and one column per item, using 1 for bought and 0 for not bought. Every row has the same columns.
```

Here T1, T2 and T3 are transactions, one customer's basket each. They have nothing to do with the task T.

**Unstructured data** has no fixed set of columns. Text, images, sound and video are unstructured: an email can have any number of words, and what a photo shows depends on how its pixels are arranged. Some unstructured data can be [turned into tables](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

The data is assumed to be **IID**: independent and identically distributed ([the full meaning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/)).

- **Independent** means the rows do not depend on one another.
- **Identically distributed** means every row, including the new ones met after training, comes from the same distribution: the same random process, the same chances for each possible value.

Why IID matters: the score measured on rows kept apart from training says how the model will do on new rows only if the new rows come from the same distribution.

Left to other subjects: unstructured data; time series and other sequence data, where the order of the rows carries meaning (a share price day by day); and [deep learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), which is learning with neural networks, models of many layers of simple connected units, behind most current image and language systems.

Is language translation machine learning? Yes. Neural networks are trained on sentences paired with their translations. It works on text, so it falls outside this subject.

## Why know what happens inside a model

A few lines of library code can train and test a model with no understanding of what the learning algorithm does. Poor decisions come from there: an algorithm that does not suit the data, settings left at their defaults, then the data blamed.

Often the data is fine, only not prepared. Preparing it means:

- **Cleaning**: fixing or removing missing and wrong values.
- Putting it into the form the learning algorithm expects.
- Picking out the features that carry the information.

Some learning algorithms also assume a particular shape of data.

```figure
shape
Two curves showing how often each value comes up. The upper curve is a normal distribution, bell-shaped and symmetric. The lower curve is lopsided like incomes, with a peak at the low end and a long tail to the right.
```

The upper curve is a **normal distribution**: bell-shaped, symmetric, most values near the average, few far from it. The lower curve is lopsided, [skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), with a peak at the low end and a long tail of large values. If an algorithm assumes each feature is normal and the data is not, the choices are to transform the data first or to choose another algorithm.

[What goes wrong when nobody looks at the data before training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) is a topic of its own.

```figure
order
One bar for the whole time of a project. Preparing the data fills 60 to 70 percent of it, drawn fainter near the edge because the boundary is not exact.
```

Preparing the data fills most of a project's time: a rough 60 to 70 percent, varying from one project to the next. That is far more than training takes. The order of work is: understand and prepare the data, choose the features, then choose the learning algorithm that suits them.

Knowing what each algorithm does inside, what it assumes and where it fails, makes that last choice possible. The comparison is familiar: a hash map and a sorted tree both store keys. Knowing how each one works tells you which suits many range queries: the sorted tree, because its keys are in order.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| T | "T": the task, what the system must do |
| P | "P": the performance measure, how results are scored |
| E | "E": the experience, the data it learns from |
| $X$ | "capital X": the features, all of them together |
| $Y$ | "capital Y": the label column |
| $x$ | "x": the features of one row |
| $y$ | "y": the label of one row |

## What to remember

- Ordinary programming: data and a program in, output out. Machine learning: data and known output in, a program out. That program is the model.
- A few rows fit many rules. Many varied rows narrow them down. If the rule is known, write it by hand.
- A learning problem is stated by its task T, performance measure P, and experience E.
- Row = sample. Column = feature ($X$). Answer column = label ($Y$).
- Machine learning is part of AI. Data science overlaps both. This subject covers structured data in tables, assumed IID.
- People still prepare the data, choose the algorithm, check the results, and answer for the system.

## Test yourself

1. You need a program that converts Celsius to Fahrenheit. Would you build it with machine learning?

2. Another known student, S7, has marks 45, 70, 80 and passed. Which of the three rules (the Maths rule, the average rule, the school's rule) does S7 rule out?

3. State T, P and E for predicting tomorrow's rainfall in a city.

4. A bank has a table of past loans with these columns: application number, monthly income, age, number of existing loans, and whether the loan was repaid. You want a model to predict repayment for new applications. What are the samples, the features and the label? Which column is none of those?

5. Place each of these in the right region of the three-fields figure: a weekly report of sales by region; a model predicting which customers will cancel; a program finding the shortest route on a map.

6. Draw from memory what goes in and what comes out, for ordinary programming and for machine learning. Mark the model.

> **Answers.**
>
> 1. No. The rule is known exactly: $F = 1.8\,C + 32$ ($C$: degrees Celsius, $F$: degrees Fahrenheit). Write it by hand. Learning it from examples costs more and can only add errors.
>
> 2. Only the Maths rule. S7 has Maths 45, which is not above 50, so the Maths rule says fail, but S7 passed. The average rule gives $(45 + 70 + 80) / 3 = 65$, which is at least 50: pass. The school's rule: lowest mark is 45 (not below 35), average is 65 (at least 50): pass. Both match, so neither is ruled out.
>
> 3. T: predict tomorrow's rainfall in millimetres. P: how far predictions are from the actual rainfall, averaged over many days, ignoring whether predictions are too high or too low. (Percentage correct does not fit: a predicted number is rarely exactly right.) E: weather records of past years, each day paired with the rainfall of the day after.
>
> 4. Each row is one past loan: a sample. Features: monthly income, age, number of existing loans. Label: whether repaid, a class label with values yes and no. Application number only names the row; it is none of those.
>
> 5. The sales report is data science, outside the other two. The cancellation model is in the overlap of data science and machine learning. The route finder is AI, outside machine learning: it learns nothing from data.
>
> 6. Ordinary programming: data and a program go in, output comes out. Machine learning: data and known output go in, a program comes out. That program is the model.

## Figures

```html figure=marks
<svg viewBox="0 0 300 168" role="img" aria-label="A table of five students with Maths, Physics and Chemistry marks. Result known, to learn from: S1 72, 65, 80, pass; S2 30, 45, 38, fail; S3 55, 60, 48, pass. Result unknown, to answer: S4 68, 33, 70; S5 41, 52, 47, each with a question mark.">
  <style>.marks-ask { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); }</style>
  <text class="fig-note" x="34" y="21" text-anchor="middle">Student</text>
  <text class="fig-note" x="83" y="21" text-anchor="middle">Maths</text>
  <text class="fig-note" x="133" y="21" text-anchor="middle">Physics</text>
  <text class="fig-note" x="195" y="21" text-anchor="middle">Chemistry</text>
  <text class="fig-note" x="261" y="21" text-anchor="middle">Result</text>
  <path class="fig-line" d="M8 26 H292"/>
  <text class="fig-note" x="8" y="40">result known: learn from these</text>
  <text class="fig-text" x="34" y="57" text-anchor="middle">S1</text>
  <text class="fig-text" x="83" y="57" text-anchor="middle">72</text>
  <text class="fig-text" x="133" y="57" text-anchor="middle">65</text>
  <text class="fig-text" x="195" y="57" text-anchor="middle">80</text>
  <text class="fig-text" x="261" y="57" text-anchor="middle">pass</text>
  <text class="fig-text" x="34" y="75" text-anchor="middle">S2</text>
  <text class="fig-text" x="83" y="75" text-anchor="middle">30</text>
  <text class="fig-text" x="133" y="75" text-anchor="middle">45</text>
  <text class="fig-text" x="195" y="75" text-anchor="middle">38</text>
  <text class="fig-text" x="261" y="75" text-anchor="middle">fail</text>
  <text class="fig-text" x="34" y="93" text-anchor="middle">S3</text>
  <text class="fig-text" x="83" y="93" text-anchor="middle">55</text>
  <text class="fig-text" x="133" y="93" text-anchor="middle">60</text>
  <text class="fig-text" x="195" y="93" text-anchor="middle">48</text>
  <text class="fig-text" x="261" y="93" text-anchor="middle">pass</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-note" x="8" y="120">result unknown: answer these</text>
  <text class="fig-text" x="34" y="137" text-anchor="middle">S4</text>
  <text class="fig-text" x="83" y="137" text-anchor="middle">68</text>
  <text class="fig-text" x="133" y="137" text-anchor="middle">33</text>
  <text class="fig-text" x="195" y="137" text-anchor="middle">70</text>
  <rect class="marks-ask" x="242" y="126" width="38" height="14" rx="3"/>
  <text class="fig-text" x="261" y="137" text-anchor="middle">?</text>
  <text class="fig-text" x="34" y="155" text-anchor="middle">S5</text>
  <text class="fig-text" x="83" y="155" text-anchor="middle">41</text>
  <text class="fig-text" x="133" y="155" text-anchor="middle">52</text>
  <text class="fig-text" x="195" y="155" text-anchor="middle">47</text>
  <rect class="marks-ask" x="242" y="144" width="38" height="14" rx="3"/>
  <text class="fig-text" x="261" y="155" text-anchor="middle">?</text>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 390" role="img" aria-label="The average rule and the school's rule. Two plots of students by average mark across, from 30, and lowest mark up, from 25, with a line at average 50 and, to its right, a line at lowest mark 35. Both rules fail everyone left of 50 and pass everyone above 35 on the right; in the strip below 35 on the right only the average rule passes, so the rules disagree. Top: S1 and S3 passed and S2 failed, so both rules fit them; S4, result unknown, sits in the strip. Bottom: S6, average 65 and lowest mark 30, failed and sits in the strip, so the average rule is wrong on S6.">
  <style>.rules-strip { fill: var(--muted); fill-opacity: 0.1; } .rules-mark { fill: var(--muted); } .rules-dot { fill: var(--muted); } .rules-focus { fill: var(--accent); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">average rule and school's rule</text>
  <text class="fig-note" x="8" y="34">lowest mark</text>
  <text class="fig-note" x="292" y="34" text-anchor="end">S1 to S3 known</text>
  <rect class="rules-strip" x="140" y="150.9" width="150" height="31.1"/>
  <path class="fig-line" d="M40 42 V182 H290"/>
  <path class="fig-line" d="M140 42 V182 M140 150.9 H290"/>
  <text class="fig-note" x="36" y="154.9" text-anchor="end">35</text>
  <text class="fig-note" x="140" y="196" text-anchor="middle">50</text>
  <text class="fig-note" x="36" y="186" text-anchor="end">25</text>
  <text class="fig-note" x="42" y="196">30</text>
  <text class="fig-note" x="292" y="196" text-anchor="end">average mark</text>
  <text class="fig-note" x="48" y="56">both fail</text>
  <text class="fig-note" x="148" y="56">both pass</text>
  <text class="fig-text" x="286" y="173" text-anchor="end">rules disagree</text>
  <path class="rules-mark" d="M251.7 53.1 L256.2 61.1 L247.2 61.1 z"/>
  <text class="fig-note" x="259.7" y="61.6">S1</text>
  <rect class="rules-mark" x="74.3" y="162.4" width="8" height="8"/>
  <text class="fig-note" x="86.3" y="170.4">S2</text>
  <path class="rules-mark" d="M161.7 105.9 L166.2 113.9 L157.2 113.9 z"/>
  <text class="fig-note" x="169.7" y="114.4">S3</text>
  <circle class="rules-dot rules-focus" cx="175" cy="157.1" r="3.5"/>
  <text class="fig-text" x="169" y="173" text-anchor="end">S4</text>
  <text class="fig-note" x="8" y="222">lowest mark</text>
  <text class="fig-note" x="292" y="222" text-anchor="end">S6 added</text>
  <rect class="rules-strip" x="140" y="338.9" width="150" height="31.1"/>
  <path class="fig-line" d="M40 230 V370 H290"/>
  <path class="fig-line" d="M140 230 V370 M140 338.9 H290"/>
  <text class="fig-note" x="36" y="342.9" text-anchor="end">35</text>
  <text class="fig-note" x="140" y="384" text-anchor="middle">50</text>
  <text class="fig-note" x="36" y="374" text-anchor="end">25</text>
  <text class="fig-note" x="42" y="384">30</text>
  <text class="fig-note" x="292" y="384" text-anchor="end">average mark</text>
  <path class="rules-mark" d="M251.7 241.1 L256.2 249.1 L247.2 249.1 z"/>
  <text class="fig-note" x="259.7" y="249.6">S1</text>
  <rect class="rules-mark" x="74.3" y="350.4" width="8" height="8"/>
  <text class="fig-note" x="86.3" y="358.4">S2</text>
  <path class="rules-mark" d="M161.7 293.9 L166.2 301.9 L157.2 301.9 z"/>
  <text class="fig-note" x="169.7" y="302.4">S3</text>
  <circle class="rules-dot" cx="175" cy="345.1" r="3.5"/>
  <text class="fig-text" x="169" y="361" text-anchor="end">S4</text>
  <rect class="rules-mark rules-focus" x="211" y="350.4" width="8" height="8"/>
  <text class="fig-text" x="223" y="358.4">S6</text>
</svg>
```

```html figure=inout
<svg viewBox="0 0 300 222" role="img" aria-label="Two diagrams. Ordinary programming: data and a program, rules a person wrote, go into the computer, and output comes out. Machine learning: data and the output, the known answers, go into the computer, which trains, and a program, the model, comes out.">
  <defs>
    <marker id="inout-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="14">Ordinary programming</text>
  <rect class="fig-box" x="8" y="24" width="76" height="26" rx="4"/>
  <text class="fig-note" x="46" y="41" text-anchor="middle">Data</text>
  <rect class="fig-box" x="8" y="60" width="76" height="26" rx="4"/>
  <text class="fig-note" x="46" y="77" text-anchor="middle">Program</text>
  <rect class="fig-box" x="112" y="37" width="76" height="36" rx="4"/>
  <text class="fig-note" x="150" y="59" text-anchor="middle">Computer</text>
  <rect class="fig-box" x="216" y="42" width="76" height="26" rx="4"/>
  <text class="fig-note" x="254" y="59" text-anchor="middle">Output</text>
  <text class="fig-note" x="8" y="100">rules a person wrote</text>
  <path class="fig-line" d="M84 37 L111 48" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M84 73 L111 62" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M188 55 H215" marker-end="url(#inout-arrow)"/>
  <text class="fig-note" x="8" y="130">Machine learning</text>
  <rect class="fig-box" x="8" y="140" width="76" height="26" rx="4"/>
  <text class="fig-text" x="46" y="157" text-anchor="middle">Data</text>
  <rect class="fig-box" x="8" y="176" width="76" height="26" rx="4"/>
  <text class="fig-text" x="46" y="193" text-anchor="middle">Output</text>
  <rect class="fig-box" x="112" y="153" width="76" height="36" rx="4"/>
  <text class="fig-text" x="150" y="175" text-anchor="middle">Computer</text>
  <rect class="fig-box fig-focus" x="216" y="158" width="76" height="26" rx="4"/>
  <text class="fig-text" x="254" y="175" text-anchor="middle">Program</text>
  <text class="fig-note" x="254" y="200" text-anchor="middle">the model</text>
  <text class="fig-note" x="8" y="216">known answers</text>
  <text class="fig-note" x="150" y="204" text-anchor="middle">training</text>
  <path class="fig-line" d="M84 153 L111 164" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M84 189 L111 178" marker-end="url(#inout-arrow)"/>
  <path class="fig-line fig-focus" d="M188 171 H215" marker-end="url(#inout-arrow)"/>
</svg>
```

```html figure=work
<svg viewBox="0 0 300 218" role="img" aria-label="Seven steps of a machine learning project, top to bottom: 1 decide the task, 2 collect and label data, 3 prepare the data, 4 choose a model, 5 find the rule, 6 check the results, 7 review flagged cases. A bracket marks step 5 as the computer's; the others are done by people. Steps 3 and 6 are marked code.">
  <style>.fig-box.work-on { fill: var(--accent); fill-opacity: 0.14; }</style>
  <rect class="fig-box" x="8" y="8" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="23">1 decide the task</text>
  <rect class="fig-box" x="8" y="38" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="53">2 collect, label data</text>
  <rect class="fig-box" x="8" y="68" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="83">3 prepare the data</text>
  <text class="fig-note" x="188" y="83">code</text>
  <rect class="fig-box" x="8" y="98" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="113">4 choose a model</text>
  <rect class="fig-box fig-focus work-on" x="8" y="128" width="172" height="22" rx="4"/>
  <text class="fig-text" x="16" y="143">5 find the rule</text>
  <rect class="fig-box" x="8" y="158" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="173">6 check the results</text>
  <text class="fig-note" x="188" y="173">code</text>
  <rect class="fig-box" x="8" y="188" width="172" height="22" rx="4"/>
  <text class="fig-note" x="16" y="203">7 review flagged cases</text>
  <path class="fig-line" d="M222 10 H226 V118 H222"/>
  <text class="fig-note" x="232" y="68">people</text>
  <path class="fig-line fig-focus" d="M222 130 H226 V148 H222"/>
  <text class="fig-text" x="232" y="143">computer</text>
  <path class="fig-line" d="M222 160 H226 V208 H222"/>
  <text class="fig-note" x="232" y="188">people</text>
</svg>
```

```html figure=tpe
<svg viewBox="0 0 300 218" role="img" aria-label="The student problem in three parts. T, task, what the system must do: a new student goes into the model and pass or fail comes out. P, performance, how results are scored: a bar of 200 kept-apart students with 184 right and 16 wrong, 92 percent. E, experience, the data it learns from: the model is learned from a table of past students.">
  <style>.tpe-right { fill: var(--accent); }</style>
  <defs>
    <marker id="tpe-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="8" y="14">T: task</text>
  <text class="fig-note" x="110" y="14">what the system must do</text>
  <rect class="fig-box" x="8" y="24" width="85" height="28" rx="4"/>
  <text class="fig-note" x="50.5" y="42" text-anchor="middle">new student</text>
  <rect class="fig-box" x="119" y="24" width="56" height="28" rx="4"/>
  <text class="fig-note" x="147" y="42" text-anchor="middle">model</text>
  <rect class="fig-box" x="201" y="24" width="91" height="28" rx="4"/>
  <text class="fig-note" x="246.5" y="42" text-anchor="middle">pass or fail</text>
  <path class="fig-line" d="M93 38 H118" marker-end="url(#tpe-arrow)"/>
  <path class="fig-line" d="M175 38 H200" marker-end="url(#tpe-arrow)"/>
  <text class="fig-text" x="8" y="80">P: performance</text>
  <text class="fig-note" x="110" y="80">how results are scored</text>
  <rect class="tpe-right" x="8" y="90" width="184" height="16" data-value="184" data-dim="w"/>
  <rect class="fig-line" x="8" y="90" width="200" height="16" data-value="200" data-dim="w"/>
  <text class="fig-text" x="216" y="102">92 percent</text>
  <text class="fig-note" x="8" y="122">184 right</text>
  <text class="fig-note" x="208" y="122" text-anchor="end">16 wrong</text>
  <text class="fig-text" x="8" y="150">E: experience</text>
  <text class="fig-note" x="110" y="150">the data it learns from</text>
  <rect class="fig-box" x="8" y="160" width="85" height="36" rx="4"/>
  <path class="fig-line" d="M29.2 160 V196 M50.5 160 V196 M71.8 160 V196 M8 172 H93 M8 184 H93"/>
  <text class="fig-note" x="8" y="210">past students</text>
  <rect class="fig-box" x="119" y="164" width="56" height="28" rx="4"/>
  <text class="fig-note" x="147" y="182" text-anchor="middle">model</text>
  <path class="fig-line" d="M93 178 H118" marker-end="url(#tpe-arrow)"/>
</svg>
```

```html figure=fields
<svg viewBox="0 0 300 200" role="img" aria-label="Three boxes. Artificial intelligence is a large box holding a route search. Machine learning is a box inside it holding a spam filter. Data science is a dashed box that overlaps machine learning, where a model of who cancels a subscription sits, and reaches outside artificial intelligence, where a sales report sits.">
  <style>.fields-ds { stroke-dasharray: 5 3; }</style>
  <rect class="fig-line" x="8" y="8" width="188" height="184" rx="6"/>
  <rect class="fig-line fig-focus" x="36" y="76" width="154" height="112" rx="6"/>
  <rect class="fig-line fields-ds" x="100" y="88" width="192" height="80" rx="6"/>
  <text class="fig-text" x="16" y="26">Artificial</text>
  <text class="fig-text" x="16" y="40">intelligence</text>
  <text class="fig-note" x="16" y="62">route search</text>
  <text class="fig-text" x="204" y="104">Data science</text>
  <text class="fig-note" x="204" y="140">sales report</text>
  <text class="fig-note" x="108" y="132">who cancels</text>
  <text class="fig-note" x="44" y="112">spam</text>
  <text class="fig-note" x="44" y="126">filter</text>
  <text class="fig-text" x="44" y="182">Machine learning</text>
</svg>
```

```html figure=dataset
<svg viewBox="0 0 300 182" role="img" aria-label="The student table with columns Student, Maths, Physics, Chemistry and Result, and rows S1 to S5; S4 and S5 have a question mark as their result. A bracket over the three mark columns reads features, X. A bracket over the Result column reads label, Y. The last row is outlined and marked sample, one row. A note says the Student column only names the row.">
  <style>.dataset-label { fill: var(--accent); fill-opacity: 0.12; }</style>
  <text class="fig-text" x="145" y="14" text-anchor="middle">features (X)</text>
  <text class="fig-text" x="261" y="14" text-anchor="middle">label (Y)</text>
  <path class="fig-line" d="M62 28 V21 H228 V28"/>
  <path class="fig-line fig-focus" d="M232 28 V21 H290 V28"/>
  <rect class="fig-box" x="8" y="32" width="284" height="108"/>
  <path class="fig-line" d="M8 50 H292 M8 68 H292 M8 86 H292 M8 104 H292 M8 122 H292 M60 32 V140 M106 32 V140 M160 32 V140 M230 32 V140"/>
  <rect class="dataset-label" x="231" y="33" width="60" height="106"/>
  <text class="fig-note" x="34" y="45" text-anchor="middle">Student</text>
  <text class="fig-note" x="83" y="45" text-anchor="middle">Maths</text>
  <text class="fig-note" x="133" y="45" text-anchor="middle">Physics</text>
  <text class="fig-note" x="195" y="45" text-anchor="middle">Chemistry</text>
  <text class="fig-text" x="261" y="45" text-anchor="middle">Result</text>
  <text class="fig-note" x="34" y="63" text-anchor="middle">S1</text>
  <text class="fig-text" x="83" y="63" text-anchor="middle">72</text>
  <text class="fig-text" x="133" y="63" text-anchor="middle">65</text>
  <text class="fig-text" x="195" y="63" text-anchor="middle">80</text>
  <text class="fig-text" x="261" y="63" text-anchor="middle">pass</text>
  <text class="fig-note" x="34" y="81" text-anchor="middle">S2</text>
  <text class="fig-text" x="83" y="81" text-anchor="middle">30</text>
  <text class="fig-text" x="133" y="81" text-anchor="middle">45</text>
  <text class="fig-text" x="195" y="81" text-anchor="middle">38</text>
  <text class="fig-text" x="261" y="81" text-anchor="middle">fail</text>
  <text class="fig-note" x="34" y="99" text-anchor="middle">S3</text>
  <text class="fig-text" x="83" y="99" text-anchor="middle">55</text>
  <text class="fig-text" x="133" y="99" text-anchor="middle">60</text>
  <text class="fig-text" x="195" y="99" text-anchor="middle">48</text>
  <text class="fig-text" x="261" y="99" text-anchor="middle">pass</text>
  <text class="fig-note" x="34" y="117" text-anchor="middle">S4</text>
  <text class="fig-text" x="83" y="117" text-anchor="middle">68</text>
  <text class="fig-text" x="133" y="117" text-anchor="middle">33</text>
  <text class="fig-text" x="195" y="117" text-anchor="middle">70</text>
  <text class="fig-text" x="261" y="117" text-anchor="middle">?</text>
  <text class="fig-note" x="34" y="135" text-anchor="middle">S5</text>
  <text class="fig-text" x="83" y="135" text-anchor="middle">41</text>
  <text class="fig-text" x="133" y="135" text-anchor="middle">52</text>
  <text class="fig-text" x="195" y="135" text-anchor="middle">47</text>
  <text class="fig-text" x="261" y="135" text-anchor="middle">?</text>
  <rect class="fig-line" x="6" y="120" width="288" height="22" rx="3"/>
  <text class="fig-text" x="8" y="158">sample: one row</text>
  <text class="fig-note" x="8" y="174">Student only names the row</text>
</svg>
```

```html figure=basket
<svg viewBox="0 0 300 198" role="img" aria-label="Top: three baskets as the till records them, lists of different lengths: T1 bread, eggs; T2 milk; T3 eggs, butter. An arrow leads down to a table with one row per basket and one column per item, Bread, Milk, Eggs and Butter: T1 is 1, 0, 1, 0; T2 is 0, 1, 0, 0; T3 is 0, 0, 1, 1. The header row of item columns is outlined: the same columns in every row.">
  <defs>
    <marker id="basket-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="8" y="14">as the till records them</text>
  <text class="fig-note" x="8" y="32">T1</text>
  <text class="fig-note" x="32" y="32">bread, eggs</text>
  <text class="fig-note" x="8" y="48">T2</text>
  <text class="fig-note" x="32" y="48">milk</text>
  <text class="fig-note" x="8" y="64">T3</text>
  <text class="fig-note" x="32" y="64">eggs, butter</text>
  <path class="fig-line" d="M30 74 V97" marker-end="url(#basket-arrow)"/>
  <rect class="fig-box" x="8" y="100" width="284" height="72"/>
  <path class="fig-line" d="M8 118 H292 M8 136 H292 M8 154 H292 M52 100 V172 M112 100 V172 M172 100 V172 M232 100 V172"/>
  <rect class="fig-line fig-focus" x="53" y="101" width="238" height="16" rx="2"/>
  <text class="fig-text" x="82" y="113" text-anchor="middle">Bread</text>
  <text class="fig-text" x="142" y="113" text-anchor="middle">Milk</text>
  <text class="fig-text" x="202" y="113" text-anchor="middle">Eggs</text>
  <text class="fig-text" x="262" y="113" text-anchor="middle">Butter</text>
  <text class="fig-note" x="30" y="131" text-anchor="middle">T1</text>
  <text class="fig-text" x="82" y="131" text-anchor="middle">1</text>
  <text class="fig-note" x="142" y="131" text-anchor="middle">0</text>
  <text class="fig-text" x="202" y="131" text-anchor="middle">1</text>
  <text class="fig-note" x="262" y="131" text-anchor="middle">0</text>
  <text class="fig-note" x="30" y="149" text-anchor="middle">T2</text>
  <text class="fig-note" x="82" y="149" text-anchor="middle">0</text>
  <text class="fig-text" x="142" y="149" text-anchor="middle">1</text>
  <text class="fig-note" x="202" y="149" text-anchor="middle">0</text>
  <text class="fig-note" x="262" y="149" text-anchor="middle">0</text>
  <text class="fig-note" x="30" y="167" text-anchor="middle">T3</text>
  <text class="fig-note" x="82" y="167" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="167" text-anchor="middle">0</text>
  <text class="fig-text" x="202" y="167" text-anchor="middle">1</text>
  <text class="fig-text" x="262" y="167" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="190">the same columns in every row</text>
</svg>
```

```html figure=shape
<svg viewBox="0 0 300 232" role="img" aria-label="Two curves of how often each value comes up. Top, normal, bell-shaped: highest at the average in the middle, falling evenly to few values at both ends. Bottom, lopsided, like incomes: highest near the low end, with a long tail of few large values to the right.">
  <style>.shape-mean { stroke-dasharray: 4 3; } .shape-other { stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="14">normal: bell-shaped</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">height: how often</text>
  <path class="fig-line fig-focus" d="M20 92 L25 91.9 L30 91.9 L35 91.8 L40 91.7 L45 91.5 L50 91.2 L55 90.7 L60 90.1 L65 89.3 L70 88.1 L75 86.6 L80 84.6 L85 82 L90 78.9 L95 75.2 L100 71 L105 66.2 L110 61 L115 55.5 L120 50 L125 44.7 L130 39.9 L135 35.7 L140 32.6 L145 30.7 L150 30 L155 30.7 L160 32.6 L165 35.7 L170 39.9 L175 44.7 L180 50 L185 55.5 L190 61 L195 66.2 L200 71 L205 75.2 L210 78.9 L215 82 L220 84.6 L225 86.6 L230 88.1 L235 89.3 L240 90.1 L245 90.7 L250 91.2 L255 91.5 L260 91.7 L265 91.8 L270 91.9 L275 91.9 L280 92"/>
  <path class="fig-line" d="M20 92 H280"/>
  <path class="fig-line shape-mean" d="M150 92 V30"/>
  <text class="fig-text" x="150" y="106" text-anchor="middle">average</text>
  <text class="fig-note" x="36" y="84">few</text>
  <text class="fig-note" x="264" y="84" text-anchor="end">few</text>
  <text class="fig-note" x="280" y="106" text-anchor="end">value</text>
  <text class="fig-note" x="8" y="132">lopsided, like incomes</text>
  <path class="fig-line shape-other" d="M20 210 L25 209.9 L30 207.5 L35 198.8 L40 185.3 L45 171.2 L50 159.7 L55 152.2 L60 148.5 L65 148 L70 149.8 L75 153.2 L80 157.5 L85 162.2 L90 166.9 L95 171.5 L100 175.9 L105 179.9 L110 183.6 L115 186.8 L120 189.7 L125 192.3 L130 194.6 L135 196.5 L140 198.3 L145 199.8 L150 201.1 L155 202.2 L160 203.2 L165 204.1 L170 204.8 L175 205.5 L180 206 L185 206.5 L190 206.9 L195 207.3 L200 207.6 L205 207.9 L210 208.2 L215 208.4 L220 208.6 L225 208.7 L230 208.9 L235 209 L240 209.1 L245 209.2 L250 209.3 L255 209.4 L260 209.5 L265 209.5 L270 209.6 L275 209.6 L280 209.7"/>
  <path class="fig-line" d="M20 210 H280"/>
  <text class="fig-note" x="280" y="224" text-anchor="end">value</text>
</svg>
```

```html figure=order
<svg viewBox="0 0 300 84" role="img" aria-label="A bar for the whole time of a machine learning project. Preparing the data fills 60 to 70 percent of it: solid to 60 percent and fainter from 60 to 70, because the edge is not exact. A bracket spans the preparing part. The rest of the bar is the rest of the project.">
  <style>.order-data { fill: var(--accent); } .order-maybe { fill: var(--accent); fill-opacity: 0.35; }</style>
  <text class="fig-note" x="192.6" y="14" text-anchor="middle">the edge is not exact</text>
  <rect class="order-data" x="8" y="22" width="170.4" height="18"/>
  <rect class="order-maybe" x="178.4" y="22" width="28.4" height="18"/>
  <rect class="fig-line" x="8" y="22" width="284" height="18"/>
  <path class="fig-line" d="M8 44 V48 H192.6 V44"/>
  <text class="fig-text" x="8" y="62">preparing data</text>
  <text class="fig-note" x="292" y="62" text-anchor="end">the rest</text>
  <text class="fig-note" x="8" y="76">60 to 70 percent of the time</text>
</svg>
```
