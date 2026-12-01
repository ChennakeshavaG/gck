---
title: "[Draft] What machine learning is"
date: 2026-10-24
description: "Machine learning builds a program from examples with known answers instead of rules written by hand. A learning problem is stated by what the system must do, how its results are scored, and the data it learns from."
---

Machine learning is a way of building a program from examples instead of writing its rules by hand. It is used where nobody can write the rules down, such as telling a handwritten 2 from a 7, but where there are many examples with the right answer attached. It is one part of artificial intelligence, and data science uses it as one of its tools.

## Writing the rules, or learning them

In ordinary programming, a person works out the rules and writes them as code. The computer runs that code on the data and produces the output. A school's pass or fail rule shows how this works. Here is a small table of marks:

| Student | Maths | Physics | Chemistry | Result |
| --- | --- | --- | --- | --- |
| S1 | 72 | 65 | 80 | pass |
| S2 | 30 | 45 | 38 | fail |
| S3 | 55 | 60 | 48 | pass |
| S4 | 68 | 33 | 70 | ? |
| S5 | 41 | 52 | 47 | ? |

Suppose the school's rule is this: a student who scores below 35 in any subject fails, and otherwise passes if the average mark is at least 50. A person who knows the rule writes it down:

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

Every number and every comparison in that method was chosen by a person. Run on S4, it returns false (fail), because the Physics mark is 33. Run on S5, it also returns false, because the average is $(41 + 52 + 47) / 3 \approx 46.7$.

In machine learning, nobody types the rule. The computer is given the rows whose result is known (S1 to S3 here) and has to find a rule that produces those results. It then applies that rule to the rows whose result is not known (S4 and S5).

Three rows are far too few for this. Many different rules give the right result for S1, S2 and S3. "Pass when the Maths mark is above 50" fits all three, and so does "pass when the average is at least 50". Both rules pass S4, whose average is $(68 + 33 + 70) / 3 = 57$, although the school's rule fails S4 for its Physics mark. With the records of hundreds of past students, including some who had a good average and still failed one subject, most wrong rules stop fitting, and the simple rules that still fit are close to the school's. Machine learning needs many examples because the examples are the only place the rule can come from.

When the rule is known, as it is here, writing it by hand is simpler and exact. Machine learning is for rules that nobody can write down, or that would grow too long or change too fast to keep up by hand, such as reading handwriting or catching spam, and for which examples are plentiful. [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) goes through when it is the right choice.

Three terms are used from here on:

- The **model** is the program that machine learning produces: the learned rule that turns a new case, such as a student's marks, into an answer, such as pass or fail.
- **Training** is the process of producing the model from the data.
- The **learning algorithm** is the procedure that training runs. It searches for a model that gives the known answers for the known examples.

## What goes in and what comes out

Ordinary programming and machine learning use the same three things (data, a program and output) in two different arrangements.

```figure
inout
In machine learning the program is what comes out, and that program is the model.
```

In ordinary programming, data and a program go in, and output comes out. In machine learning, data and the output that should go with it go in, and a program comes out. That program is the model, and it is then used on new data whose answer is not known, such as S4 and S5.

The word "output" in the lower diagram means the known answers that go with the training data: the Result column of the student table. For an answer that is one of a few categories, such as pass or fail, these known answers are called class labels. For an answer that is a number, such as the price of a used car, they are numbers. "Output" is the word that covers both. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) calls the first kind of problem classification and the second regression.

The picture describes one kind of machine learning, called supervised learning, in which every example comes with its answer. There are two other kinds. In unsupervised learning the data has no answers, and the system finds structure in it, such as groups of similar rows. In reinforcement learning there is no table of examples at all: the system acts and receives rewards or penalties for what happens, sometimes only at the end, as with a game won or lost. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) compares the three.

## What a person still does

If nobody writes the rule, the work moves elsewhere. A person chooses a learning algorithm, prepares the data, gives the algorithm the rows whose answers are known, and checks the model's results. Code is still written for all of this: code to load and clean the data, a call to a library that runs the learning algorithm, and code that measures how well the model does. What is not written by hand is the logic of the decision itself.

People often say "choose a model" for the first of these steps. They mean choosing which learning algorithm, and so which kind of model, to use: for example a decision tree, which is a learned set of nested yes or no questions.

Engineers rarely write new learning algorithms. A large set of well-tested ones exists, and libraries provide them. The usual work is to pick one that suits the problem, adjust it a little where the problem needs it, and tune its hyperparameters. A hyperparameter is a setting that a person chooses before training, which the learning algorithm does not learn from the data. Week 2 returns to them. Inventing a new learning algorithm is research. This subject teaches the known algorithms: what each one does, what it assumes about the data, and when to choose it.

A learned system also still needs people around it. A person decides what the system should do and which column holds the answer, and collects and labels the data. Where a wrong answer is costly, people review the cases the model flags. [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) describes how a bank checks a flagged card payment with the customer before blocking the card. Machine learning removes the need to write the decision rule by hand. The people who design the system, check it and answer for it are still needed.

## The textbook definition: task, performance and experience

Machine learning is usually defined in one of three ways:

1. The science (and art) of programming computers so that they can learn from data.
2. The field of study that gives computers the ability to learn without being explicitly programmed.
3. Algorithms that improve their performance P at some task T with experience E.

The first two describe the idea in the figure above. The third is the engineering definition. It is the most useful of the three, because it names three things that every learning problem must have:

| Letter | Name | Meaning |
| --- | --- | --- |
| T | Task | What the system must do |
| P | Performance measure | How its results are scored, as a number that can be computed |
| E | Experience | The data it learns from |

A learning problem is well defined when all three are stated: improve at task T, as measured by P, based on experience E. If one of them cannot be stated, the problem is not ready to work on. The performance measure has to be fixed early, because "the system has improved" means "this number has got better".

For the student table:

- T: predict pass or fail for a student whose result is not known.
- P: the percentage of students predicted correctly. If the model is tried on 200 past students, kept apart from the ones it learned from, and gets 184 of them right, P is $184 / 200 = 92$ percent.
- E: the marks and results of past students.

Four more problems, stated the same way:

| Problem | Task (T) | Performance (P) | Experience (E) |
| --- | --- | --- | --- |
| Handwriting | Recognise handwritten words | Percentage of words classified correctly | Images of handwritten words, each labelled by a person with the word it shows |
| Spam | Sort emails into spam and legitimate | Percentage of emails classified correctly | Emails, some of them labelled by a person as spam or not |
| Checkers | Play checkers | Percentage of games won against opponents | Games the system played against itself |
| Driving | Drive on a four-lane highway using cameras | Average distance driven before an error, as judged by a person | Camera images and steering commands, recorded while a person drove |

**Handwriting.** Some handwriting cannot be read with certainty even by a person. The same holds for single digits: a badly written 2 can look like a 7, and a 3 like a 2. So in practice P does not reach 100 percent, and the aim is to make it as high as possible on words the system has never seen. The experience is images that people have labelled with the word each one shows. Data labelled by people in this way is called annotated data.

**Spam.** The experience is emails of which only some carry a label given by a person. Labelling takes people's time, so data is often only partly labelled. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) mentions learning from data like this.

**Checkers.** Nobody labels the moves. The system plays games against itself, and the wins and losses tell it which play was good. So experience does not have to be a table of examples with answers. It can be a record of what the system did and how it turned out. Learning in this way is reinforcement learning, which [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) introduces.

**Driving.** The system learns from camera images, each paired with what the human driver did with the steering wheel at that moment. It is scored on how far it drives before a person judges that it has made an error. What the system is scored on (distance driven before an error) is different from what it learns from (a person's steering), and that is allowed: the performance measure describes what is wanted, safe driving, and the experience is the data that could be recorded.

Data is called experience because it is a record of past cases, and the system uses those cases to give answers for new ones. The definition also says that performance improves with experience: more data, or better data, should give a better score. If the score never rises as data is added, the system is not learning.

## Machine learning, AI and data science

**Artificial intelligence** (AI) is the wider field of making computers do things that need intelligence when people do them, such as reasoning, planning, understanding speech and recognising faces. Some AI learns from data and some does not. Finding the shortest route between two places on a road map is a search problem, a classic part of AI, and the search algorithm learns nothing from data.

**Machine learning** is the part of AI in which the behaviour is learned from data instead of written by hand. A spam filter, the "customers who bought this also bought" list on a shopping site, and the check that flags a suspicious card payment are all machine learning.

**Data science** is getting useful knowledge from data: collecting it, cleaning it, analysing it with statistics, showing it in charts, and using what is found to make decisions. It overlaps both of the others. A data scientist who builds a model to predict which customers will cancel a subscription is using machine learning. A weekly report of sales by region is data science with no machine learning in it.

```figure
fields
Machine learning is one part of artificial intelligence. Data science overlaps both, and part of it lies outside them.
```

Voice assistants and chatbots are AI systems with machine learning inside them: the parts that recognise speech and produce replies are learned from data.

## Rows, columns and the answer column

The data for a learning problem in this subject is a table. Each part of the table has a name, and different books and fields use different names for the same thing.

```figure
dataset
The student table with its parts named. Each row is a sample, the mark columns are features, and the Result column is the label.
```

- Each row is one recorded case, here one student. A row is called a **sample**, a **record** or an **observation**. The student table at the top has five samples.
- Each column is one thing recorded about every case, such as the Maths mark. A column is called a **feature** or an **attribute**. The features together are often called the $X$ variables.
- The column the model is trained to give, here Result, is the **label** or the **target**. It is also called the $Y$ variable.

Three more names for the label come up often. When its values are categories, such as pass and fail, it is called the **class label**. When its values are trusted to be correct, usually because experts produced them, it is called the **gold standard**. When people have added the labels to raw data, as with the handwriting images, the labels are called **annotations**. In formulas in later posts, $x$ usually stands for the features of one row and $y$ for its label.

The Student column is none of these. It only names the row, and a model can learn nothing from it about who passes. In database terms, a sample is a record and a feature is a field.

The label is the answer the model must give for a new row, and it depends on the features. Real data seldom arrives with an answer column marked. The person working on the problem decides which column is the answer, and that depends on the question being asked. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) shows a table of used cars in which the price is the label for one question and the brand could be the label for another. If no column can serve as the answer, the problem calls for unsupervised learning, which [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) introduces.

Week 2 adds more names for rows and columns, and says where each one is used.

## What this subject covers

This subject works with **structured data**: data that fits a table with a fixed set of columns, in which every row is the same kind of record. A shop's sales can be put in this form. Each row is one transaction (one customer's basket), each column is one item the shop sells, and a cell holds 1 if the item was bought and 0 if not:

| Transaction | Bread | Milk | Eggs | Butter |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 0 |
| 2 | 0 | 1 | 0 | 0 |
| 3 | 0 | 0 | 1 | 1 |

A till records each basket as a list of items, of any length. Written with one column per item, every basket has the same columns, and the data is structured. Text, images, sound and video are **unstructured data**: they have no fixed set of columns. An email can have any number of words, and what a photo shows depends on how its pixels are arranged. Week 2 shows how some of these kinds of data can be turned into tables.

The data is also assumed to be IID, short for independent and identically distributed. This means the rows do not depend on one another, and every row, including the new ones the model will meet after training, comes from the same distribution (the same random process, with the same chances for each possible value). Week 2 explains this properly, and why a model's score can be trusted only when it holds.

Some topics are left to later subjects of the course: text and other unstructured data; time series and other sequence data, in which the order of the rows carries meaning, as in a share price recorded day by day; and deep learning, which is learning with neural networks (models built from many layers of simple, connected units), the method behind most current image and language systems.

Language translation is an example of work left to those subjects. It is machine learning: modern translation systems are neural networks trained on very large collections of sentences paired with their translations. It works on text, which is unstructured, so it belongs to the later subjects on language and deep learning.

## Why know what happens inside a model

A few lines of library code are enough to train and test a model without knowing what the learning algorithm does. That is where poor decisions come from: a learning algorithm that does not suit the data, settings left at their defaults, and then the data blamed for the poor results.

Often the data is fine but has not been prepared. Preparing it means cleaning it (fixing or removing missing and wrong values), putting it into the form the learning algorithm expects, and picking out the features that carry the information. Some learning algorithms assume that the data has a particular shape. For example, an algorithm may assume that each feature's values follow a normal distribution, the bell-shaped curve in which most values sit near the average and fewer lie far from it. If the data does not have that shape, it has to be transformed first, or a different algorithm chosen. [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) shows what goes wrong when nobody looks at the data before training.

Preparing the data usually takes most of the time on a machine learning project, far more than training. The order of work is to understand and prepare the data, choose the features, and then choose the learning algorithm that suits them. Knowing what each algorithm does inside, what it assumes and where it fails is what makes that last choice possible. It is like choosing between a hash map and a sorted tree: both store keys, and knowing how each works inside tells you which one suits a workload full of range queries.

## What to remember

- In ordinary programming, data and a program go in and output comes out. In machine learning, data and the known output go in, and a program, the model, comes out.
- Training is producing the model from the data. The learning algorithm is the procedure that training runs.
- A model can learn only a rule that its examples show. A few rows fit many rules; many rows narrow them down.
- When the rule is known, write it by hand. Machine learning is for rules nobody can write down, or that change too fast to keep up by hand.
- A learning problem is stated by its task T (what the system must do), its performance measure P (how its results are scored) and its experience E (the data it learns from).
- A row is a sample, record or observation. A column is a feature or attribute ($X$). The answer column is the label or target ($Y$).
- Machine learning is one part of AI. Data science overlaps both.
- This subject works on structured data in tables, assumed to be IID.
- People still choose the algorithm, prepare the data, check the results and answer for the system. Most of the time goes into the data.

## Test yourself

1. A program converts temperatures from Celsius to Fahrenheit. Should it be built with machine learning?
2. State the task, the performance measure and the experience for a system that predicts tomorrow's rainfall in a city.
3. A bank keeps a table of past loans with these columns: application number, monthly income, age, number of existing loans, and whether the loan was repaid. A model is to predict repayment for new applications. Which parts of the table are the samples, the features and the label, and which column is none of them?
4. One data scientist builds a weekly report of sales by region. Another builds a model that predicts which customers will cancel their subscription. Which of the two is using machine learning?

> **Answers.**
>
> 1. No. The rule is known exactly, $F = 1.8\,C + 32$, so it should be written by hand. Learning it from examples would cost more and could only add errors.
> 2. T: predict tomorrow's rainfall in millimetres. P: how far the prediction is from the actual rainfall, on average over many days, ignoring whether it was too high or too low. A percentage correct does not fit here, because the answer is a number and is rarely exactly right. E: weather records from past years, each day with the rainfall that followed.
> 3. Each row, one past loan, is a sample. Monthly income, age and number of existing loans are features. Whether the loan was repaid is the label; because its values are yes and no, it is a class label. The application number only names the row, so it is none of them.
> 4. The second. The sales report is data science with no machine learning in it.

## Figures

```html figure=inout
<svg viewBox="0 0 360 256" role="img" aria-label="Two diagrams. In ordinary programming, data and a program written by a person go into the computer, and output comes out. In machine learning, data and the known output go into the computer, and a program, the model, comes out.">
  <defs>
    <marker id="inout-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="10" y="16">Ordinary programming</text>
  <rect class="fig-box" x="10" y="28" width="90" height="30" rx="4"/>
  <text class="fig-text" x="55" y="47" text-anchor="middle">Data</text>
  <rect class="fig-box" x="10" y="68" width="90" height="30" rx="4"/>
  <text class="fig-text" x="55" y="87" text-anchor="middle">Program</text>
  <text class="fig-note" x="10" y="112">rules a person wrote</text>
  <rect class="fig-box" x="135" y="41" width="90" height="44" rx="4"/>
  <text class="fig-text" x="180" y="67" text-anchor="middle">Computer</text>
  <rect class="fig-box" x="260" y="48" width="90" height="30" rx="4"/>
  <text class="fig-text" x="305" y="67" text-anchor="middle">Output</text>
  <text class="fig-note" x="305" y="92" text-anchor="middle">the answers</text>
  <path class="fig-line" d="M100 43 L133 55" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M100 83 L133 71" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M225 63 H258" marker-end="url(#inout-arrow)"/>
  <text class="fig-note" x="10" y="146">Machine learning</text>
  <rect class="fig-box" x="10" y="158" width="90" height="30" rx="4"/>
  <text class="fig-text" x="55" y="177" text-anchor="middle">Data</text>
  <rect class="fig-box" x="10" y="198" width="90" height="30" rx="4"/>
  <text class="fig-text" x="55" y="217" text-anchor="middle">Output</text>
  <text class="fig-note" x="10" y="242">known answers</text>
  <rect class="fig-box" x="135" y="171" width="90" height="44" rx="4"/>
  <text class="fig-text" x="180" y="197" text-anchor="middle">Computer</text>
  <rect class="fig-box fig-focus" x="260" y="178" width="90" height="30" rx="4"/>
  <text class="fig-text" x="305" y="197" text-anchor="middle">Program</text>
  <text class="fig-note" x="305" y="222" text-anchor="middle">the model</text>
  <path class="fig-line" d="M100 173 L133 185" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M100 213 L133 201" marker-end="url(#inout-arrow)"/>
  <path class="fig-line fig-focus" d="M225 193 H258" marker-end="url(#inout-arrow)"/>
</svg>
```

```html figure=fields
<svg viewBox="0 0 360 228" role="img" aria-label="Three circles. A large circle, artificial intelligence, holds a smaller circle, machine learning, with a spam filter as its example. A route search sits in artificial intelligence outside machine learning. A third circle, data science, overlaps both and extends outside them, with a sales report as its example outside the other two.">
  <circle class="fig-line" cx="135" cy="115" r="105"/>
  <circle class="fig-line fig-focus" cx="165" cy="140" r="50"/>
  <circle class="fig-line" cx="265" cy="115" r="85"/>
  <text class="fig-text" x="105" y="55" text-anchor="middle">Artificial</text>
  <text class="fig-text" x="105" y="69" text-anchor="middle">intelligence</text>
  <text class="fig-note" x="72" y="150" text-anchor="middle">route</text>
  <text class="fig-note" x="72" y="162" text-anchor="middle">search</text>
  <text class="fig-text" x="155" y="132" text-anchor="middle">Machine</text>
  <text class="fig-text" x="155" y="146" text-anchor="middle">learning</text>
  <text class="fig-note" x="155" y="166" text-anchor="middle">spam</text>
  <text class="fig-note" x="155" y="178" text-anchor="middle">filter</text>
  <text class="fig-text" x="295" y="112" text-anchor="middle">Data</text>
  <text class="fig-text" x="295" y="126" text-anchor="middle">science</text>
  <text class="fig-note" x="300" y="150" text-anchor="middle">sales</text>
  <text class="fig-note" x="300" y="162" text-anchor="middle">report</text>
</svg>
```

```html figure=dataset
<svg viewBox="0 0 360 160" role="img" aria-label="The student table with columns Student, Maths, Physics, Chemistry and Result, and three rows. A bracket over the three mark columns reads features, X. A bracket over the Result column reads label, Y. The second row is outlined and marked as a sample. A note says the Student column only names the row.">
  <text class="fig-text" x="156" y="14" text-anchor="middle">features (X)</text>
  <text class="fig-text" x="276" y="14" text-anchor="middle">label (Y)</text>
  <path class="fig-line" d="M68 29 V21 H244 V29"/>
  <path class="fig-line fig-focus" d="M248 29 V21 H304 V29"/>
  <rect class="fig-box" x="10" y="34" width="296" height="96"/>
  <path class="fig-line" d="M10 58 H306 M10 82 H306 M10 106 H306 M66 34 V130 M116 34 V130 M176 34 V130 M246 34 V130"/>
  <rect class="fig-line fig-focus" x="10" y="82" width="296" height="24"/>
  <text class="fig-text" x="38" y="50" text-anchor="middle">Student</text>
  <text class="fig-text" x="91" y="50" text-anchor="middle">Maths</text>
  <text class="fig-text" x="146" y="50" text-anchor="middle">Physics</text>
  <text class="fig-text" x="211" y="50" text-anchor="middle">Chemistry</text>
  <text class="fig-text" x="276" y="50" text-anchor="middle">Result</text>
  <text class="fig-text" x="38" y="74" text-anchor="middle">S1</text>
  <text class="fig-text" x="91" y="74" text-anchor="middle">72</text>
  <text class="fig-text" x="146" y="74" text-anchor="middle">65</text>
  <text class="fig-text" x="211" y="74" text-anchor="middle">80</text>
  <text class="fig-text" x="276" y="74" text-anchor="middle">pass</text>
  <text class="fig-text" x="38" y="98" text-anchor="middle">S2</text>
  <text class="fig-text" x="91" y="98" text-anchor="middle">30</text>
  <text class="fig-text" x="146" y="98" text-anchor="middle">45</text>
  <text class="fig-text" x="211" y="98" text-anchor="middle">38</text>
  <text class="fig-text" x="276" y="98" text-anchor="middle">fail</text>
  <text class="fig-text" x="38" y="122" text-anchor="middle">S3</text>
  <text class="fig-text" x="91" y="122" text-anchor="middle">55</text>
  <text class="fig-text" x="146" y="122" text-anchor="middle">60</text>
  <text class="fig-text" x="211" y="122" text-anchor="middle">48</text>
  <text class="fig-text" x="276" y="122" text-anchor="middle">pass</text>
  <text class="fig-text" x="314" y="98">sample</text>
  <text class="fig-note" x="10" y="150">Student only names the row: not a feature</text>
</svg>
```
