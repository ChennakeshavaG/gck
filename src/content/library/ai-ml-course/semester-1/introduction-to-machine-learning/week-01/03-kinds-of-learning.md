---
title: "[Draft] Three kinds of learning"
date: 2026-10-24
description: "Supervised, unsupervised and reinforcement learning differ in one thing: what feedback the learner gets. A short map before the three pages that follow."
---

## Where this sits

The first two posts settled what machine learning is: a model (the learned program) gets better at a task by using experience, which in practice means data. [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) gave the three parts (task, performance, experience), and [Rules, or learning from examples](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-rules-or-learning/) said when learning beats writing the rules by hand.

That leaves an open question. Experience is not all of one kind. Sometimes every example comes with the right answer attached. Sometimes there are no answers at all. Sometimes the learner has to act first and only then finds out how well it did.

The field splits along exactly this line: ==what feedback does the experience carry?== There are three answers, and each gives one kind of learning.

| Feedback | Kind of learning | Its own page |
| --- | --- | --- |
| The answer is given | Supervised | [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/) |
| No answer is given | Unsupervised | [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-unsupervised-learning/) |
| A score arrives after acting | Reinforcement | [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-reinforcement-learning/) |

This page only places the three. How each one works is on its own page.

## Three kinds of feedback

One small job, done three ways, shows the difference: sorting a pile of toy pieces.

**Supervised: the answer is given.** There is a tray of cups, and each cup is marked: this one for red, this one for orange, this one for green. A red piece belongs in the red cup. Put it in the orange cup and someone says so at once. (The figure below marks the cups with shapes where the toy uses colours.) The categories exist before the sorting starts, and every piece used for practice has a known right place. "Supervised" means just this: something plays the part of a supervisor who knows the answer for every practice example.

**Unsupervised: no answer is given.** The same pile, and no cups. Nobody says what the groups are, how many there should be, or whether a finished arrangement is right. The only thing to go on is the pieces themselves: these look alike in colour, those in shape. Grouping by colour and grouping by shape are both reasonable, and nothing in the pile says which was wanted.

**Reinforcement: a score arrives after acting.** A child sorts picture cards into animals and vegetables. Each time a card lands in the right pile she gets a chocolate. Each time a card lands in the wrong pile, a chocolate is taken back. Nobody tells her the rule. She acts, a reward or a penalty follows, and she works out what to do next time. Her aim is simple: end up with as many chocolates as possible.

```figure
feedback
The same sorting job with three kinds of feedback: a marked place for every piece, no marks at all, and a score that comes after acting.
```

Note what the chocolate is: a score, not the answer. It says "that was bad", not "it goes there", and it can arrive long after the move that earned it, which is why this feedback is called delayed. [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-reinforcement-learning/) takes both points further.

### The same three, in a working week

For someone who writes software, the three kinds already have familiar counterparts.

- **Supervised** is a code review where the reviewer marks every line: this is right, this is wrong, this is what it should be. Enough of those reviews and you write the way the reviewer wants.
- **Unsupervised** is opening a codebase nobody has documented and sorting the files into groups yourself: these look like handlers, these look like data access. Nobody confirms the grouping. It is useful if it helps you find your way.
- **Reinforcement** is shipping a change and seeing only the metrics a week later. One number went up or down. Which of the twenty things in the release caused it is yours to work out.

Where this stops being true: a human reviewer explains why, and you can ask questions. A learning algorithm gets none of that. In supervised learning it gets the answer and no reason. In reinforcement learning it gets the number and nothing else.

## The same kind of table, with and without an answer column

Data for these problems is usually a table. As in the first post, each row is a sample (one case) and each column is a feature (one measured property of the case). The most practical way to tell supervised from unsupervised is to look at the table and ask: is one column the answer to the question being asked?

**Will this student be offered a job?**

| CGPA | Communication | Aptitude | Programming | Job offered? |
| --- | --- | --- | --- | --- |
| 9.1 | Average | Good | Excellent | Yes |
| 8.4 | Good | Good | Good | Yes |
| 8.3 | Poor | Average | Average | No |
| 7.1 | Average | Good | Average | No |
| 8.2 | Good | Excellent | Excellent | No |

(CGPA is a grade average, here out of 10.) Four columns describe the student. The last column is different: it is what we want to be able to predict for a new student, and for these past students it is already filled in. That filled-in answer is called the **label**, or the **target**. A table that has one is called labelled data, and learning from it is supervised.

**What is this used car worth?**

| Brand | Year made | Engine capacity | Mileage | Distance travelled | Cab? | Price (Rs.) |
| --- | --- | --- | --- | --- | --- | --- |
| Honda City ZX | 2008 | 1100 | 10.5 | 45000 | N | 3,50,000 |

Six feature columns and, again, an answer column: the price the car sold for. So this is supervised too. The only difference from the first table is the type of the answer. "Yes or No" is a category; a price is a number. That difference splits supervised learning into classification and regression, which is the subject of [the supervised learning page](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/).

**What kinds of customer does this shop have?**

| Zip code | Family income | Visits in a month | Average spent in a month |
| --- | --- | --- | --- |
| 500078 | 11,50,000 | 4 | 8,000 |

Every column describes the customer. No column says "big spender" or "low spender", and nobody has decided whether there are two groups, three or four. The job is to find the groups in the data, so that each group can be sent offers that suit it. With no answer column the data is unlabelled, and the learning is unsupervised.

Reinforcement learning does not fit this picture at all, and that is itself the way to recognise it. There is no table collected in advance. The learner produces its own experience by acting, one step at a time, and a reward or a penalty comes back, sometimes at every step and sometimes only at the end.

> **The kind depends on whether the data holds the answer to the question you are asking.** If someone went through the customer table and wrote "big spender" or "low spender" against each of a thousand customers, the same table would have an answer column, and predicting the group of a new customer would be supervised learning.

## In between: semi-supervised learning

A label usually costs a person's time. So a common real case is a table where a few rows have the answer and most do not: say 100 samples, of which 20 or 30 are labelled. Learning from such a table is called semi-supervised learning. It mixes the two ideas: the unlabelled rows show which samples sit close together, and the few labels are then spread to their neighbours. It is covered with [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-unsupervised-learning/).

## Side by side

| | Supervised | Unsupervised | Reinforcement |
| --- | --- | --- | --- |
| The data | Labelled: each sample has its answer | Unlabelled: features only | None collected in advance; made by acting |
| The feedback | The right answer, for every sample | None | A reward or a penalty, after acting |
| What is learned | A mapping from features to the answer | Structure in the data, such as groups | Which action to take in which situation |
| How it learns | From known pairs of input and answer | By finding patterns | By trial and error |
| Kinds of problem | Classification, regression | Clustering, association, dimensionality reduction | Control, games |
| Example | Job offered or not; price of a used car | Segments of customers | A program learning a board game; a robot learning to walk in a simulator |

The names in the "kinds of problem" row are explained on the three pages that follow. Most of what follows in these notes is about the first two columns, supervised and unsupervised learning.

## What to remember

- The three kinds differ in the feedback, not in the algorithm or the size of the data.
- Supervised: the answer is given for every practice example. Look for an answer column (the label, or target).
- Unsupervised: features only. The learner looks for structure, and nothing says whether the structure it found is the one you hoped for.
- Reinforcement: no table. The learner acts and gets a reward or a penalty afterwards, sometimes much later, and the reward is a score, not the right answer.
- Semi-supervised: a few labelled rows and many unlabelled ones.

## Which kind is it?

Decide for each case before reading the answers.

1. Fifty thousand emails, each one marked by its reader as spam or not spam. A filter is to be built for new mail.
2. A year of supermarket bills. The shop wants to know which kinds of shopper it has.
3. A program plays checkers against itself, and is told only who won at the end of each game.
4. Records of past house sales, each with the size, the area and the price paid. The price of a house not yet sold is wanted.
5. Ten thousand family photos, of which two hundred have the names of the people written in. The rest are to be named.
6. The supermarket bills of case 2, after an analyst has written "regular" or "occasional" against every shopper. A new shopper is to be put in one of the two.

> **Answers.**
> 1. Supervised. "Spam or not" is the answer column.
> 2. Unsupervised. No column names the kinds, or says how many there are.
> 3. Reinforcement. No move is ever marked right or wrong; one result arrives after the whole game.
> 4. Supervised. The answer is a number this time, and it is still an answer column.
> 5. Semi-supervised. A few labels, many samples without one.
> 6. Supervised. The data now has an answer column, so the same bills give a different kind of learning.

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
