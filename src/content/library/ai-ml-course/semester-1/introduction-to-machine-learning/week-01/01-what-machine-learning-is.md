---
title: "[Draft] What machine learning is"
date: 2026-10-24
description: "In ordinary programming a person writes the program. In machine learning the program is what comes out. Task, performance and experience, samples and features."
---

Everything in machine learning rests on one idea, and it is small enough to say in a sentence: ==in machine learning, the program is the output==. The rest of this post is that sentence unpacked: what goes in, what comes out, how to describe a learning problem in three words, and what the data looks like.

## Program in, program out

Start with what is already familiar. In ordinary programming there is some data, and there is a program that a person wrote. Both go into the computer. The output comes out.

Machine learning swaps two of the three. The data goes in as before, but the program does not, because nobody has written it. What goes in beside the data is the output: the answers we already know for that data. What comes out is the program.

```figure
inout
The same three things, arranged two ways. Below, the program is what comes out.
```

"Program" here means something narrower than an application. It is the logic that maps an input to an output: given this mail, say spam or not spam; given this patient, say diabetic or not. In ordinary programming a person works that logic out and types it. In machine learning the logic is found from examples of inputs and the outputs that should go with them.

Two words go with this and are used from here on:

- A **model** is the program that comes out: the learned mapping from input to output.
- **Training** is the process of producing it from the data.

### The same thing, seen from a test suite

Think about how a function gets written at work. Usually the function comes first and the tests after. Now picture the other order taken to its limit: someone hands over only the test table, thousands of rows of "for this input, expect this output", and no function at all. The job is to produce a function that passes the table.

That is machine learning. The table of inputs and expected outputs is the data. Training is the search for a function that agrees with the table. The model is the function that the search ends on.

Where this stops being true, in two ways:

- A test suite must pass completely. A model is allowed to get some rows wrong, and is scored by how many it gets right. More on this in the [supervised learning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/).
- A function written by a person can be read and reasoned about, so it can be correct for inputs no test covers. A learned function is only as good as the rows it was found from. It is never proven correct. It is measured.

### What the two look like in code

Here is a spam check written by hand. A person decided which words matter:

```java
// Written by a person: the rule is typed in.
boolean isSpam(String mail) {
  return mail.contains("free")
      || mail.contains("lucky draw");
}
```

And here is one common shape of a learned check. A person still writes the outline, but the part that decides anything, the numbers, is filled in by training:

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

Nobody chose that "free" should count for 2.3 and "meeting" for minus 1.1. Those numbers came out of thousands of mails that people had already marked as spam or not. Change the mails, train again, and a different program comes out with no line of code edited. The [next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-rules-or-learning/) follows this spam example through both approaches in full.

## Three definitions

The field is defined in three ways, each a little more exact than the last.

1. The science (and art) of programming computers so that they can learn from data.
2. The field of study that gives computers the ability to learn without being explicitly programmed.
3. Algorithms that improve their performance at some task with experience.

The first two say what the figure above says: the logic is not typed in, it is learned. The third is the engineering definition, and it is the one to hold on to, because it can be checked. It names three things that every learning problem must have, and if any one of them cannot be named, the problem is not yet defined well enough to work on.

## Task, performance, experience

The three things are usually written with their first letters: T, P and E.

| Letter | Name | What it is |
| --- | --- | --- |
| T | Task | What the system has to do |
| P | Performance | How its output is scored |
| E | Experience | What it learns from: the data |

A learning problem is well defined when all three are stated. Read as one sentence: improve on task T, as measured by performance P, based on experience E.

**Task.** The job itself, stated from the outside. From a patient's record, decide whether the patient has a disease. From a mail, decide whether it is spam.

**Performance.** A number that says how good the output is: right, wrong, or somewhere in between. It has to be a measure that can be computed, such as "the percentage of patients classified correctly". Which measure fits depends on the kind of task, and later weeks cover the usual ones. For now the point is only that there must be one. Without a score there is no meaning to "improve".

**Experience.** The data. This is the word that needs a moment.

### Why data is called experience

Because data is recorded history. A data set of diabetes patients is what happened to a few thousand real people: their age, what they eat, how much they exercise, and whether they turned out to be diabetic. A doctor who has seen those few thousand patients has experience, and can make a good guess about the next person who walks in. A model that has been trained on those few thousand records is in the same position. It has met many kinds of patient, so it can say something about one it has not met.

That last part is the whole purpose. The model is not wanted for the patients in the table: their answers are already known. It is wanted for the new patient, whose answer is not.

The word also says something about the definition: performance improves **with** experience. More history, or better history, should lead to a better score. If the score never moves as data is added, from the first rows on, nothing is being learned. (A score that climbs and then levels off is different: the model has taken what this data can give.)

## Rows are samples, columns are features

Experience almost always arrives as a table. Here is a small made-up one for the diabetes case.

| Patient | Age | Exercise days a week | Sugary drinks a day | Diabetic |
| --- | --- | --- | --- | --- |
| 101 | 34 | 5 | 0 | no |
| 102 | 58 | 0 | 3 | yes |
| 103 | 47 | 2 | 1 | no |
| 104 | 63 | 1 | 2 | yes |

Two words describe it, and every later post uses them:

- Each row is a **sample**: one recorded case. Here, one patient. The table has four samples.
- Each column is a **feature**, also called an **attribute** (and sometimes a **predictor**): one thing recorded about every case. Age is a feature. Exercise days a week is a feature. The patient number is the exception: it only identifies the row, and nothing can be learned from it.

In the terms of a database, a sample is a record and a feature is a field. In Java terms, a sample is one object and the features are its fields.

The last column is different from the others: it is the answer the model is being trained to give. It has names of its own (label, or target), which [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/) introduces. That post also covers the difference between an answer with two possible values, as here, and one with several, such as which of three diseases a patient has.

With this table, the diabetes problem can be stated in full. T: decide whether a patient is diabetic. P: the percentage of patients classified correctly. E: the records of past patients.

## Four examples

The same three questions, asked of four quite different problems.

| | Task | Performance | Experience |
| --- | --- | --- | --- |
| Handwriting | Recognise handwritten words | Percentage of words classified correctly | Images of handwritten words, each marked by a person with the word it shows |
| Spam | Sort mail into spam and legitimate | Percentage of mails classified correctly | Mails, some of them marked by a person as spam or not |
| Checkers | Play checkers | Percentage of games won against opponents | Games played against itself |
| Driving | Drive on a public four-lane highway using cameras | Average distance travelled before an error, as judged by a person | Camera images and steering commands, recorded while watching a human driver |

The first two are plain. The last two each raise a question worth following.

### Checkers: whose experience?

The experience is "games played". This raises the question of whose games: the system's own, a person's, games between two people?

It does not matter to the definition. Experience is whatever record of play the system is given to learn from. Games between two people, games between a person and the system, and games the system plays against itself are all records of moves and how the game ended. The task (play checkers) and the performance (share of games won) stay the same whichever is used.

The interesting case is the one in the table: games played against itself. Here nobody collected the data beforehand. The system produces its own experience by playing. Keep that in mind for the last section.

### Driving: learning from one thing, scored on another

Look at the driving row again. The experience is steering commands paired with camera images. The performance is distance travelled before an error. These are not the same kind of thing at all, which raises a fair question: how does a system learn about distance from steering commands?

It does not, and it does not need to. ==Experience is what the system learns from. Performance is how it is scored. Nothing requires them to be made of the same stuff.==

Take them one at a time.

- **What is learned.** Each recorded moment is a pair: what the camera saw, and what the human driver did with the wheel. From many such pairs the system learns a mapping from "the road looks like this" to "steer like this". The steering commands are what tell it which action is right in which situation. Distance does not appear anywhere in this.
- **How it is scored.** The goal of driving is not to copy a person's wheel movements. It is to drive well: hit nothing, break no rule. So the car is let loose and someone measures how far it gets, on average, before a person judges that it made an error, such as touching a barrier or breaking a traffic rule.

Anyone who runs services knows this split already. A service is built from code, reviewed line by line. It is judged by something else entirely: how long it runs between failures. Nobody asks how the code "learns about" time between failures. That is a measurement taken from outside, of the thing the code produced. Average distance before an error is the same measure for a car: mean distance between failures.

Where the comparison stops: an engineer can read code and predict a failure before it happens. A learned driving model cannot be read that way, so measuring from outside is close to the only check there is.

In the first two rows of the table, experience and performance happen to look alike: the data holds right answers, and the score counts right answers. Driving shows that this is a convenience and not a rule. The score is chosen to reflect what is actually wanted. The data is whatever can be recorded that helps to get there.

## When there is no experience yet

Suppose the task is clear and the performance measure is chosen, but there is no history at all. Nothing has been recorded. Can the system still improve?

Not from nothing. Machine learning needs data. That part of the definition does not bend. But the data does not have to exist before the work starts. There are two ways to get it.

**Let the system make its own, in a simulator.** A simulator is a program that imitates the real setting closely enough that a system can try actions in it at no real cost. The system acts, sees whether that led towards a reward or a penalty, and the record of its attempts becomes its experience; the checkers row, games played against itself, is this kind. Learning by acting and being rewarded is called reinforcement learning, and [its own post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-reinforcement-learning/) covers simulators and self-play in full. (The driving row is a different set-up: it learns from recordings of a person, not from trying things out.)

**Generate more data from the little there is.** In practice there is usually something to begin with: a small data set, or data from a similar problem. When that is not enough, more can be produced that resembles it.

- The simple way is statistical. Measure the real data (its mean, which is the average; its standard deviation, which is how far values typically sit from that average; the shape of its spread) and draw new values from a distribution with those measurements.
- The heavier way is a GAN, a generative adversarial network. It is a pair of models trained against each other: one produces fake samples, the other tries to tell the fakes from real ones. Each gets better by trying to beat the other, until the fakes are hard to tell from the real data.

Both of these still start from real data. They stretch experience. They do not create it from nothing.

So the answer to "must there always be data?" is yes. The only open question is where it comes from: recorded beforehand, produced by the system as it acts, or generated to fill out a small real set.

## What to remember

- Ordinary programming: data and program go in, output comes out. Machine learning: data and output go in, the program comes out.
- The program that comes out is a model. Producing it is training.
- A learning problem is defined by three things: the task (what to do), the performance (how it is scored) and the experience (the data it learns from).
- Data is called experience because it is recorded history, and the model uses it as a person uses theirs: to deal with a case it has not seen.
- In a table of data, a row is a sample and a column is a feature (or attribute).
- Experience and performance need not be the same kind of thing. A car learns from steering commands and is scored on distance.
- No data, no learning. When there is no history, it is produced in a simulator or generated from a small real set.

## Try it

Name the task, the performance and the experience for each. Answers are below.

1. A system that predicts tomorrow's rainfall for a city.
2. A system that flags card payments that look fraudulent.
3. A robot arm that learns to stack blocks, with no recorded data to start from.

> **Answers.** These are reasonable ones, not the only ones: the performance measure in particular is a choice.
>
> 1. T: predict tomorrow's rainfall. P: how far the predictions are from what actually fell, on average. E: weather records of past years.
> 2. T: mark each payment as fraud or genuine. P: the share of real frauds caught, together with how many genuine payments are wrongly flagged. (Plain percentage correct is a weak measure here: almost all payments are genuine, so a system that marks everything genuine scores about 99 percent and catches nothing.) E: past payments, each marked by a person as fraud or genuine.
> 3. T: stack the blocks. P: the share of attempts that end in a standing stack, or the average height reached. E: its own attempts, made first in a simulator. Notice that it is scored on stacks and learns from attempts, as the car is scored on distance and learns from steering.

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
