---
title: "[Draft] Three kinds of learning"
date: 2026-10-24
description: "Supervised learning learns from examples that include the answer, unsupervised learning from examples without one, and reinforcement learning from scores it receives after acting."
---

Machine learning is usually divided into three kinds, which differ in the feedback the learner gets. In **supervised learning**, every example in the data comes with the right answer. In **unsupervised learning**, the examples come with no answers, and the learner has to find structure in them by itself. In **reinforcement learning**, there are no examples at the start: the learner acts, and after acting it receives a score that says how well it did.

The data a system learns from is called its experience ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/)). Learning from experience is the better choice when the rules for a task are too hard to write by hand ([Rules, or learning from examples](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/02-rules-or-learning/)). The three kinds of learning differ in what that experience tells the learner:

| Feedback | Kind of learning | Its own page |
| --- | --- | --- |
| The answer is given | Supervised | [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/) |
| No answer is given | Unsupervised | [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/05-unsupervised-learning/) |
| A score arrives after acting | Reinforcement | [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/06-reinforcement-learning/) |

## Three kinds of feedback

Sorting a pile of coloured toy pieces shows the difference between the three kinds.

In supervised learning, the right answer is known for every example the learner practises on. For the toy pieces, there is a row of cups, and each cup is marked with a colour: one for red, one for orange, one for green. A red piece belongs in the red cup. If it is put in the orange cup, someone says at once that it is wrong. The groups are fixed before the sorting starts, and every practice piece has a known right place. The name "supervised" comes from this: something acts as a supervisor that knows the right answer for every practice example.

In unsupervised learning, no answers are given. There is the same pile of pieces and no cups. Nobody says what the groups should be, how many there should be, or whether a finished grouping is right. The learner can only go by the pieces themselves: some are alike in colour, and others are alike in shape. Grouping by colour and grouping by shape are both reasonable, and nothing in the pile says which one was wanted.

In reinforcement learning, the learner acts first and then receives a reward or a penalty. The example here is a child sorting picture cards into animals and vegetables. Each time she puts a card in the right pile, she is given a chocolate, which is a reward. Each time she puts a card in the wrong pile, a chocolate is taken back, which is a penalty. Nobody tells her the rule for sorting. She acts, a reward or a penalty follows, and she uses it to decide what to do next time. Her aim is to end up with as many chocolates as possible.

```figure
feedback
The same sorting job with three kinds of feedback: every cup is marked, there are no cups at all, and a score comes after the actions. Shapes stand in for the colours of the toy pieces.
```

A reward or a penalty is a score. It tells the learner whether an action was good or bad, but it does not say what the right action would have been. When a chocolate is taken back, the child learns that she made a mistake, but nobody tells her the rule she should have followed. A score can also arrive long after the action that earned it. In a board game, for example, the only score may be the result at the end, many moves after the move that decided the game. For this reason the feedback in reinforcement learning is called **delayed**. Both points are explained further in [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/06-reinforcement-learning/).

## Tables with and without an answer column

The data for supervised and unsupervised learning is usually a table. Each row is a sample (one case), and each column is a feature (one thing recorded about every case). To tell supervised from unsupervised learning, look for a column that holds the answer to the question being asked. If the table has one, the learning is supervised. If it has none, the learning is unsupervised.

The first table is for predicting whether a student will be offered a job. Each row is a past student.

| CGPA | Communication | Aptitude | Programming | Job offered? |
| --- | --- | --- | --- | --- |
| 9.1 | Average | Good | Excellent | Yes |
| 8.4 | Good | Good | Good | Yes |
| 8.3 | Poor | Average | Average | No |
| 7.1 | Average | Good | Average | No |
| 8.2 | Good | Excellent | Excellent | No |

CGPA is a grade average, here out of 10. The first four columns are features that describe the student. The last column is the answer: it is what should be predicted for a new student, and for these past students it is already known. The answer column is called the **label** or the **target**. Data that has a label is called **labelled data**, and learning from labelled data is supervised learning.

The second table is for predicting the price of a used car. Only one car is shown.

| Brand | Year made | Engine capacity | Mileage | Distance travelled | Cab? | Price (Rs.) |
| --- | --- | --- | --- | --- | --- | --- |
| Honda City ZX | 2008 | 1100 | 10.5 | 45000 | N | 3,50,000 |

This table has six features and an answer column, the price the car sold for, so predicting the price is also supervised learning. The difference from the job table is the type of the answer. "Yes" or "No" is a category, and a price is a number. This difference divides supervised problems into two types: **classification**, where the answer is a category, and **regression**, where the answer is a number. Both are explained in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/).

The third table is for finding out what kinds of customer a shop has.

| Zip code | Family income | Visits in a month | Average spent in a month |
| --- | --- | --- | --- |
| 500078 | 11,50,000 | 4 | 8,000 |

Every column is a feature that describes the customer. No column says whether a customer is a big spender or a low spender, and nobody has decided whether there are two groups, three or four. The task is to find the groups in the data, so that each group can be sent offers that suit it. With no answer column, the data is **unlabelled**, and learning from it is unsupervised learning.

Reinforcement learning has no such table, and that is how to recognise it. No data is collected in advance. The learner produces its own experience by acting, one step at a time, and after acting it receives a reward or a penalty, sometimes at every step and sometimes only at the end.

> **The same table, with labels added.** The kind of learning depends on whether the data holds the answer to the question being asked. If someone went through the customer table and wrote "big spender" or "low spender" against each of a thousand customers, the table would have an answer column. Predicting the group of a new customer would then be supervised learning.

## Semi-supervised learning

**Semi-supervised learning** is learning from a table in which a few rows have the answer and most do not: for example 100 samples, of which 20 or 30 are labelled. This case is common, because writing a label usually costs a person's time. The method uses both kinds of row. The unlabelled rows show which samples are close together, and each label is then passed on to the samples close to it. Semi-supervised learning is explained further in [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/05-unsupervised-learning/).

## The three kinds side by side

| | Supervised | Unsupervised | Reinforcement |
| --- | --- | --- | --- |
| The data | Labelled: each sample has its answer | Unlabelled: features only | None collected in advance; made by acting |
| The feedback | The right answer, for every sample | None | A reward or a penalty, after acting |
| What is learned | A mapping from features to the answer | Structure in the data, such as groups | Which action to take in which situation |
| How it learns | From known pairs of input and answer | By finding patterns | By trial and error |
| Kinds of problem | Classification, regression | Clustering, association, dimensionality reduction | Control, games |
| Example | Job offered or not; price of a used car | Segments of customers | A program learning a board game; a robot learning to walk in a simulator |

Classification and regression are described above. Clustering sorts the samples into groups of similar ones. Association finds items that often turn up together, such as products that are bought together. Dimensionality reduction turns a table with many columns into one with fewer. All three are explained in [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/05-unsupervised-learning/). Control and games are problems in which the learner makes a sequence of decisions, such as the moves of a robot or of a player. Most of this course is about supervised and unsupervised learning.

## What to remember

- The three kinds of learning differ in the feedback the learner gets. The algorithm and the size of the data do not decide the kind.
- In supervised learning, every example in the data has its answer. The answer column is called the label or the target.
- In unsupervised learning, the data has features and no label. The learner looks for structure, such as groups, and nothing tells it whether the structure it found is the one that was wanted.
- In reinforcement learning, there is no table collected in advance. The learner acts and then gets a reward or a penalty, sometimes much later. The reward is a score: it does not tell the learner what the right action was.
- In semi-supervised learning, a few rows are labelled and many are not.

## Try it

Decide which kind of learning each case needs. Answers are below.

1. Fifty thousand emails, each one marked by its reader as spam or not spam. A filter is to be built for new mail.
2. A year of supermarket bills. The shop wants to know which kinds of shopper it has.
3. A program plays checkers against itself, and is told only who won at the end of each game.
4. Records of past house sales, each with the size, the area and the price paid. The price of a house not yet sold is wanted.
5. Ten thousand family photos, of which two hundred have the names of the people written in. The rest are to be named.
6. The supermarket bills of case 2, after an analyst has written "regular" or "occasional" against every shopper. A new shopper is to be put in one of the two.

> **Answers.**
> 1. Supervised. "Spam or not" is the answer column.
> 2. Unsupervised. No column names the kinds of shopper, or says how many there are.
> 3. Reinforcement. No move is ever marked right or wrong. One result arrives after the whole game.
> 4. Supervised. The price paid is the answer column. The answer is a number, so this is regression.
> 5. Semi-supervised. A few photos have labels (the names), and most have none.
> 6. Supervised. The analyst's notes are an answer column, so the same bills now give supervised learning.

## Figures

```html figure=feedback
<svg viewBox="0 0 360 196" role="img" aria-label="Three panels. Supervised: a square piece is sent to the cup marked with a square, out of three marked cups. Unsupervised: a heap of mixed pieces with no cups, and two groups ringed by the learner. Reinforcement: three actions in a row, and a score of plus one or minus one after them.">
  <defs>
    <marker id="feedback-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <!-- Panel 1: supervised. Three marked cups, one piece going to its cup. -->
  <rect class="fig-box" x="2" y="2" width="114" height="192" rx="4"/>
  <text class="fig-text" x="59" y="20" text-anchor="middle">supervised</text>
  <rect class="fig-line fig-focus" x="52" y="36" width="14" height="14"/>
  <path class="fig-line" d="M59 54 V92" marker-end="url(#feedback-arrow)"/>
  <rect class="fig-box" x="12" y="96" width="28" height="30" rx="2"/>
  <circle class="fig-line" cx="26" cy="111" r="6"/>
  <rect class="fig-box fig-focus" x="45" y="96" width="28" height="30" rx="2"/>
  <rect class="fig-line" x="53" y="105" width="12" height="12"/>
  <rect class="fig-box" x="78" y="96" width="28" height="30" rx="2"/>
  <path class="fig-line" d="M92 104 L99 117 H85 z"/>
  <text class="fig-note" x="59" y="148" text-anchor="middle">cups are marked</text>
  <text class="fig-text" x="59" y="170" text-anchor="middle">answer given</text>
  <text class="fig-note" x="59" y="184" text-anchor="middle">for every piece</text>
  <!-- Panel 2: unsupervised. A heap, no cups; the learner rings its own groups. -->
  <rect class="fig-box" x="123" y="2" width="114" height="192" rx="4"/>
  <text class="fig-text" x="180" y="20" text-anchor="middle">unsupervised</text>
  <ellipse class="fig-line fig-focus" cx="156" cy="66" rx="24" ry="28" stroke-dasharray="3 3"/>
  <ellipse class="fig-line fig-focus" cx="206" cy="92" rx="24" ry="30" stroke-dasharray="3 3"/>
  <circle class="fig-line" cx="150" cy="52" r="6"/>
  <circle class="fig-line" cx="164" cy="66" r="6"/>
  <circle class="fig-line" cx="148" cy="80" r="6"/>
  <rect class="fig-line" x="200" y="68" width="12" height="12"/>
  <rect class="fig-line" x="192" y="90" width="12" height="12"/>
  <rect class="fig-line" x="208" y="102" width="12" height="12"/>
  <text class="fig-note" x="180" y="148" text-anchor="middle">no cups at all</text>
  <text class="fig-text" x="180" y="170" text-anchor="middle">no answer</text>
  <text class="fig-note" x="180" y="184" text-anchor="middle">find the groups</text>
  <!-- Panel 3: reinforcement. Actions first, then a score. -->
  <rect class="fig-box" x="244" y="2" width="114" height="192" rx="4"/>
  <text class="fig-text" x="301" y="20" text-anchor="middle">reinforcement</text>
  <circle class="fig-line" cx="262" cy="64" r="6"/>
  <path class="fig-line" d="M270 64 H291" marker-end="url(#feedback-arrow)"/>
  <circle class="fig-line" cx="301" cy="64" r="6"/>
  <path class="fig-line" d="M309 64 H330" marker-end="url(#feedback-arrow)"/>
  <circle class="fig-line" cx="340" cy="64" r="6"/>
  <text class="fig-note" x="301" y="46" text-anchor="middle">act, act, act</text>
  <path class="fig-line" d="M340 72 V105 H332" marker-end="url(#feedback-arrow)"/>
  <rect class="fig-box fig-focus" x="272" y="92" width="58" height="26" rx="2"/>
  <text class="fig-text" x="301" y="109" text-anchor="middle">+1 / -1</text>
  <text class="fig-note" x="301" y="148" text-anchor="middle">a score only</text>
  <text class="fig-text" x="301" y="170" text-anchor="middle">reward, penalty</text>
  <text class="fig-note" x="301" y="184" text-anchor="middle">after acting</text>
</svg>
```
