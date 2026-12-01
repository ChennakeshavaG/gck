---
title: "[Draft] What machine learning is"
date: 2026-10-24
description: "Machine learning builds a program from examples instead of writing it by hand. Every learning problem must say what the system has to do, how its results are scored, and what data it learns from."
---

Machine learning is a way of building a program from examples instead of writing it by hand. It is used for problems where nobody can write the rules down, such as reading handwriting or recognising spam, but where there are many examples of the right answer.

## Ordinary programming and machine learning

In ordinary programming, a person writes the program. The computer takes the program and some data, runs the program on the data, and produces the output.

In machine learning, nobody writes the program. The computer is given the data and the output that should go with it, and it works out a program that produces that output from that data.

```figure
inout
Ordinary programming and machine learning use the same three things. In machine learning, the program is what the computer produces.
```

Here "program" means the logic that turns an input into an output. For example: given an email, say whether it is spam; given a patient's record, say whether the patient is diabetic. In ordinary programming a person decides this logic and types it in. In machine learning the logic is found from many examples of inputs together with the correct outputs.

Two terms are used from here on:

- A **model** is the program that machine learning produces: the learned logic that turns an input into an output.
- **Training** is the process of producing the model from the data.

### The difference in code

Here is a spam check written by hand. A person decided which words make an email spam:

```java
// Written by a person: the rule is typed in.
boolean isSpam(String mail) {
  return mail.contains("free")
      || mail.contains("lucky draw");
}
```

Here is a common form of a learned spam check. A person writes the outline, but the numbers that decide the result come from training:

```java
// Learned: the outline is typed in,
// the numbers come from examples.
Map<String, Double> weight; // found by training
double threshold;           // found by training

boolean isSpam(String mail) {
  double score = 0;
  for (String word : words(mail)) {
    score += weight.getOrDefault(word, 0.0);
  }
  return score > threshold;
}
```

Each word has a weight. Training sets the weights from thousands of emails that people have already marked as spam or not spam. For example, training might give "free" a weight of 2.3 and "meeting" a weight of minus 1.1. If the training emails change, training produces different weights, and the check behaves differently without any code being edited. The [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/02-rules-or-learning/) compares the two approaches to spam filtering in detail.

A learned model can give wrong answers. It is tested on examples and judged by how often it gets them right.

## Three definitions

Machine learning is usually defined in one of three ways:

1. The science (and art) of programming computers so that they can learn from data.
2. The field of study that gives computers the ability to learn without being explicitly programmed.
3. Algorithms that improve their performance at some task with experience.

The first two describe the idea shown in the figure above. The third is the engineering definition. It is the most useful of the three, because it names three things that every learning problem must have. If one of them cannot be stated, the problem is not yet defined well enough to work on.

## Task, performance and experience

The three things in the engineering definition are the task, the performance measure and the experience. They are often written T, P and E.

| Letter | Name | Meaning |
| --- | --- | --- |
| T | Task | What the system has to do |
| P | Performance | How the system's output is scored |
| E | Experience | The data the system learns from |

A learning problem is well defined when all three are stated: improve at task T, as measured by performance P, based on experience E.

**Task** is the job the system does. For example: decide from a patient's record whether the patient has a disease, or decide whether an email is spam.

**Performance** is a number that measures how good the system's output is. It must be something that can be calculated, such as the percentage of patients classified correctly. The right measure depends on the task, and later posts cover the common ones. A performance measure is needed because "the system improves" means "this number gets better".

**Experience** is the data the system learns from.

### Why data is called experience

Data is a record of what happened in the past. A data set of diabetes patients records, for a few thousand real people, their age, what they eat, how much they exercise, and whether they became diabetic. A doctor who has seen those patients has experience and can make a good guess about a new patient. A model trained on those records is in a similar position: it has seen many kinds of patient, so it can make a prediction about a patient it has not seen.

The model is useful only for new cases. The patients in the data already have known answers. The model is built to predict the answer for a patient who is not in the data.

The definition also says that performance improves with experience. More data, or better data, should give a better score. If the score does not improve at all as data is added, the system is not learning. If the score improves and then stops improving, the model has learned what it can from that kind of data.

## Samples and features

The data for a learning problem is usually a table. Here is a small made-up table for the diabetes example:

| Patient | Age | Exercise days a week | Sugary drinks a day | Diabetic |
| --- | --- | --- | --- | --- |
| 101 | 34 | 5 | 0 | no |
| 102 | 58 | 0 | 3 | yes |
| 103 | 47 | 2 | 1 | no |
| 104 | 63 | 1 | 2 | yes |

- Each row is a **sample**: one recorded case, here one patient. This table has four samples.
- Each column is a **feature**, also called an **attribute** or a **predictor**: one thing recorded about every case, such as age or exercise days a week.

The patient number is not a feature. It only identifies the row, and the model learns nothing from it.

In database terms, a sample is a record and a feature is a field. In Java terms, a sample is an object and the features are its fields.

The last column, Diabetic, is the answer that the model is trained to give. It is called the **label** or the **target**. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/) explains labels and targets, and [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/) explains the difference between an answer with two possible values, as here, and an answer with several, such as which of three diseases a patient has.

With this table, the diabetes problem can be stated in full:

- T: decide whether a patient is diabetic.
- P: the percentage of patients classified correctly.
- E: the records of past patients.

## Four examples

| Problem | Task | Performance | Experience |
| --- | --- | --- | --- |
| Handwriting | Recognise handwritten words | Percentage of words classified correctly | Images of handwritten words, each labelled by a person with the word it shows |
| Spam | Sort email into spam and legitimate | Percentage of emails classified correctly | Emails, some of them labelled by a person as spam or not |
| Checkers | Play checkers | Percentage of games won against opponents | Games the system played against itself |
| Driving | Drive on a public four-lane highway using cameras | Average distance travelled before an error, as judged by a person | Camera images and steering commands, recorded while a person was driving |

### Checkers

For checkers, the experience can be any record of games: games between two people, between a person and the system, or between the system and itself. Each is a record of moves and of how the game ended. The task and the performance measure stay the same whichever kind of record is used.

In the table, the experience is games the system played against itself. In that case nobody collects the data in advance. The system produces its own data by playing.

### Driving

For driving, the experience and the performance measure are different kinds of thing. The system learns from camera images and steering commands, but it is scored on distance travelled.

- **What the system learns.** Each recorded moment pairs a camera image with what the human driver did with the steering wheel at that moment. From many such pairs, the system learns which steering action goes with which view of the road.
- **How the system is scored.** The aim is to drive safely, not to copy a person's steering exactly. So the car is tested on the road, and the score is the average distance it travels before a person judges that it has made an error, such as touching a barrier or breaking a traffic rule.

The performance measure is chosen to reflect what is really wanted, which is safe driving. The experience is whatever data can be recorded that helps the system learn it. The two do not need to be the same kind of data. In the handwriting and spam examples they happen to match, because the data contains correct answers and the score counts correct answers.

## When there is no data

Machine learning always needs data. If there is no recorded data at the start, there are two ways to get some.

**The system can produce its own data in a simulator.** A simulator is a program that imitates the real setting, so that the system can try actions without real cost or risk. The system takes an action, sees whether it led towards a reward or a penalty, and keeps a record of its attempts. That record is its experience. The checkers system that plays against itself works this way. Learning by trying actions and receiving rewards or penalties is called reinforcement learning, and [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/06-reinforcement-learning/) covers simulators and self-play. The driving example in the table is different: it learns from recordings of a person driving.

**More data can be generated from a small real data set.** Usually there is some real data to start with, such as a small data set or data from a similar problem. When there is not enough, more data can be generated that resembles it.

- The simple method is statistical. Measure the real data, for example its mean (the average) and its standard deviation (how far values usually are from the average), and draw new values from a distribution with the same measurements.
- A more complex method is a GAN, a generative adversarial network. A GAN is a pair of models trained together. One model produces fake samples, and the other tries to tell the fake samples from real ones. Both improve as they compete, until the fake samples are hard to tell apart from real data.

Both methods start from real data. They add to a small data set; they cannot replace having real data.

## What to remember

- In ordinary programming, data and a program go in and output comes out. In machine learning, data and output go in and a program comes out.
- The program that machine learning produces is called a model. Producing it is called training.
- A learning problem is defined by its task (what to do), its performance measure (how it is scored) and its experience (the data it learns from).
- Data is called experience because it is a record of past cases, which the model uses to make predictions about new cases.
- In a table of data, a row is a sample and a column is a feature, also called an attribute.
- The experience and the performance measure can be different kinds of thing: a car learns from steering commands and is scored on distance.
- Without data there is no learning. Data can be produced in a simulator or generated from a small real data set.

## Try it

State the task, the performance measure and the experience for each system. Answers are below.

1. A system that predicts tomorrow's rainfall for a city.
2. A system that flags card payments that look fraudulent.
3. A robot arm that learns to stack blocks, with no recorded data to start from.

> **Answers.** These are reasonable answers, not the only ones. The performance measure in particular is a choice.
>
> 1. T: predict tomorrow's rainfall. P: the average difference between the predicted and the actual rainfall. E: weather records from past years.
> 2. T: mark each payment as fraud or genuine. P: the share of real frauds that are caught, together with the number of genuine payments wrongly flagged. Plain percentage correct is a poor measure here, because almost all payments are genuine: a system that marks every payment as genuine is about 99 percent correct and catches no fraud. E: past payments, each labelled by a person as fraud or genuine.
> 3. T: stack the blocks. P: the share of attempts that end in a standing stack, or the average height reached. E: the robot's own attempts, made first in a simulator. Like the car, it learns from one kind of data (its attempts) and is scored on another (the stacks it builds).

## Figures

```html figure=inout
<svg viewBox="0 0 360 250" role="img" aria-label="Two diagrams. In ordinary programming, data and a program go into the computer and output comes out. In machine learning, data and output go into the computer and the program comes out.">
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
  <rect class="fig-box" x="135" y="41" width="90" height="44" rx="4"/>
  <text class="fig-text" x="180" y="67" text-anchor="middle">Computer</text>
  <rect class="fig-box" x="260" y="48" width="90" height="30" rx="4"/>
  <text class="fig-text" x="305" y="67" text-anchor="middle">Output</text>
  <path class="fig-line" d="M100 43 L133 55" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M100 83 L133 71" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M225 63 H258" marker-end="url(#inout-arrow)"/>
  <text class="fig-note" x="10" y="146">Machine learning</text>
  <rect class="fig-box" x="10" y="158" width="90" height="30" rx="4"/>
  <text class="fig-text" x="55" y="177" text-anchor="middle">Data</text>
  <rect class="fig-box" x="10" y="198" width="90" height="30" rx="4"/>
  <text class="fig-text" x="55" y="217" text-anchor="middle">Output</text>
  <rect class="fig-box" x="135" y="171" width="90" height="44" rx="4"/>
  <text class="fig-text" x="180" y="197" text-anchor="middle">Computer</text>
  <rect class="fig-box fig-focus" x="260" y="178" width="90" height="30" rx="4"/>
  <text class="fig-text" x="305" y="197" text-anchor="middle">Program</text>
  <path class="fig-line" d="M100 173 L133 185" marker-end="url(#inout-arrow)"/>
  <path class="fig-line" d="M100 213 L133 201" marker-end="url(#inout-arrow)"/>
  <path class="fig-line fig-focus" d="M225 193 H258" marker-end="url(#inout-arrow)"/>
  <text class="fig-note" x="305" y="228" text-anchor="middle">the model</text>
</svg>
```
