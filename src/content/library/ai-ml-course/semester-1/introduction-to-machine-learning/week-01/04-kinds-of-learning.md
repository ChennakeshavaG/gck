---
title: "[Draft] Three kinds of learning"
date: 2026-10-24
description: "The kind of learning follows from the data: examples that carry their answers give supervised learning, examples without answers give unsupervised learning, and rewards or penalties for actions give reinforcement learning."
---

Machine learning methods are grouped by how much the data tells the learner about the right answers. This is called the level of supervision, and it gives three main kinds. In **supervised learning**, every example in the data comes with its right answer. In **unsupervised learning**, the examples have no answers, and the learner looks for structure in them, such as groups of similar rows. In **reinforcement learning**, there is no set of examples at the start: the learner acts, and receives a reward or a penalty for what happens. Most of this subject is about the first two kinds.

The data for supervised and unsupervised learning is a table. As [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) sets out, each row is a sample (one recorded case), each column is a feature (one thing recorded about every case), and the column that holds the answer the model must give is the label.

The three kinds differ in what the data holds and in what the learner is told:

| Kind | What the data holds | What the learner is told |
| --- | --- | --- |
| Supervised | Samples, each with its label | The right answer, for every training sample |
| Unsupervised | Samples with features only, no label | Nothing from outside |
| Reinforcement | No table at the start: the learner makes its own record by acting | A reward or a penalty after acting, sometimes much later |

## With an answer column or without one

Learning is supervised when the table has a label for every sample and the learner learns from those labels. Data with a label is called **labelled data**. The student table in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is labelled: its Result column says pass or fail for every student. A table of tumours, each recorded as benign or malignant, is labelled in the same way.

The labels give the learner feedback. During training, the learning algorithm (the procedure training runs) compares the model's answer for each sample with the label, which gives the right answer, and changes the model to come closer to it. The name comes from this: the labels act like a supervisor who knows the right answer for every practice example.

Learning is unsupervised when the table has no label. Data without a label is called **unlabelled data**. Here are four customers of a retailer, with amounts in rupees:

| Family income a year | Visits a month | Spent a month | Zip code |
| --- | --- | --- | --- |
| 11,50,000 | 4 | 8,000 | 500078 |
| 6,00,000 | 2 | 1,500 | 500032 |
| 24,00,000 | 9 | 21,000 | 500081 |
| 9,00,000 | 8 | 3,000 | 500078 |

No column says what kind of customer each one is, and nobody has said how many kinds there are. The rows still have structure. The first and third customers have the higher incomes and spend 8,000 and 21,000 a month, an average of 14,500. The second and fourth spend 1,500 and 3,000, an average of 2,250. So by spending the four fall into two groups, and the first group spends more than six times as much as the second. By visits the grouping would differ, because the fourth customer comes eight times a month, nearly as often as the third. An unsupervised method finds groups like these among thousands of rows, which is called clustering. Nothing in the data says whether a grouping is the right one, so the learner gets no feedback from outside. The method judges a grouping by its own measure, such as how close the rows inside each group are to one another, and a person then reads the groups and decides what they mean. [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains how such groups are found and judged.

As [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) says, real data seldom arrives with its label marked, and the person working on the problem decides which column is the answer. If no column can serve, there are two choices: add a label to the data, or use unsupervised learning.

> **The same table, with labels added.** If someone went through the customer table and wrote "big spender" or "low spender" against every customer, the table would have a label column. Predicting the kind of a new customer would then be supervised learning. The kind of learning follows from the data and the question being asked.

Reinforcement learning has no table collected in advance. The learner makes its own experience by acting, one step at a time, and after an action it receives a reward or a penalty. The checkers program in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) learns this way: it plays games against itself, and the wins and losses tell it which play was good.

## Sorting buttons

Sorting a heap of coloured buttons shows the difference between the first two kinds.

In the supervised case there is a tray of cups, each cup a different colour, and a pile of buttons to sort. The groups are fixed before sorting starts, and every button has a known right place: a red button goes in the red cup. Learning from labelled data is like practising on buttons whose right cup is already known, and then sorting new buttons the same way.

In the unsupervised case there is only a heap of mixed buttons and no cups. Nobody says what the groups should be or how many there should be. The sorter can go only by the buttons themselves: some are alike in colour, and others are alike in shape. Grouping by colour and grouping by shape are both reasonable, and nothing in the heap says which one was wanted. This is why a person reads the groups that an unsupervised method finds and decides whether they are useful.

```figure
buttons
The same sorting job with three kinds of feedback: every cup is marked, there are no cups at all, or a score comes after the actions. Shapes stand in for the colours of the buttons.
```

The third panel shows reinforcement learning, in which the learner acts first and is scored afterwards.

## A first look at reinforcement learning

In reinforcement learning, the learner finds out what to do by trial and error. It tries an action, receives a reward if the result was good or a penalty if it was bad, and over many tries does more of what earns rewards. The name comes from this: a reward reinforces the behaviour that earned it. This subject introduces only the terms for now. [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) in week 2 gives more examples.

A lab rat shows how this works. Its cage has a wheel and a light. When the light turns green and the rat runs in the wheel, it is given sugar water. If it does not run, it gets nothing. Nobody explains the rule to the rat. After many tries it runs whenever the light is green, because that is what brings the sugar water.

Six terms describe a problem of this kind:

- The **agent** is the learner: the one that acts.
- The **environment** is everything the agent acts on and gets a response from.
- An **action** is one thing the agent can choose to do.
- A **reward** is a number the agent receives after an action, which scores the result. A good result earns a positive reward, and getting nothing is a reward of zero.
- A **penalty** is a negative reward, given for an action with a bad result.
- The **goal** is to collect the largest total reward, added up over all of the agent's actions.

```figure
rat
The lab rat as a reinforcement learner. The rat acts on its cage, and the cage sends back a reward. The loop repeats, and the rat learns which action brings sugar water.
```

A child sorting shapes is a second example. She places coloured shapes on mats, one mat for each shape. When she puts a shape on the right mat, her teacher says "good job"; when she puts it on the wrong one, the teacher tells her it is wrong. Here are both examples in the six terms:

| Term | Lab rat | Child sorting shapes |
| --- | --- | --- |
| Agent | The rat | The child |
| Environment | The cage, with its wheel and light | The space around her: the mats, the shapes and the teacher |
| Action | Run in the wheel, or not | Put one shape on one mat |
| Reward | Sugar water | The teacher says "good job" |
| Penalty | None: not running earns a reward of zero | The teacher says it is wrong |
| Goal | As much sugar water as possible | As many "good job"s as possible, by sorting every shape correctly |

The feedback in reinforcement learning is a score. It says how good or bad an action was, and it does not say what the right action would have been. When the child is told a placement is wrong, she learns that the shape does not go on that mat, and she still has to find the mat where it does go. If the teacher put each misplaced shape on its right mat, the child would be given the answer, which is the supervised kind of feedback. In testing terms, supervised feedback is an assertion that shows the expected value beside the actual one, and a reward is a check that reports a score, without the expected value.

A reward can also arrive long after the action that earned it. In a game of checkers the only score may be the result at the end, many moves after the move that decided the game. This is why it is called **delayed feedback**: it can come at once, as with the rat, or many moves later.

## Semi-supervised learning

**Semi-supervised learning** sits between the first two kinds: it learns from a table in which a few samples have a label and most do not. This case is common, because a label usually has to be written by a person, and that takes time and money. The spam emails in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) are an example: only some of them carry a label. Semi-supervised methods combine supervised and unsupervised learning, so that the unlabelled samples are used as well as the labelled ones. This subject does not teach them in depth. [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/) in week 2 shows one example, in which brain scans are costly to label.

## What comes next

Each kind is taken further in its own posts:

- [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) works with tables that have a label, where the label is a category or a number.
- [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) finds groups in tables without a label, and [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) continues it in week 2.
- [Reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/) and [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/) in week 2 return to the other two.

## What to remember

- The kind of learning follows from the data and the question: a label for every sample gives supervised learning, no label gives unsupervised learning, and rewards and penalties for actions give reinforcement learning.
- Labelled data tells the learner the right answer for every training sample. Unlabelled data tells it nothing, so the learner finds structure, such as groups, and a person decides what the groups mean.
- A table without a label can be used for supervised learning once someone adds a label column.
- In reinforcement learning, the agent takes actions in its environment, receives rewards and penalties, and has the goal of the largest total reward.
- A reward is a number that scores an action, and a penalty is a negative reward. A reward does not say what the right action was, and it can arrive long after the action (delayed feedback).
- Semi-supervised learning uses a few labelled samples and many unlabelled ones.

## Test yourself

Decide which kind of learning each of the first five cases needs.

1. Fifty thousand emails, each marked by its reader as spam or not spam. A filter is to be built for new mail.
2. A year of supermarket bills. The shop wants to know which kinds of shopper it has.
3. A program plays checkers against itself, and is told only who won at the end of each game.
4. Ten thousand family photos, of which two hundred have the names of the people written in. The rest are to be named.
5. The supermarket bills of case 2, after an analyst has written "regular" or "occasional" against every shopper. A new shopper is to be put in one of the two groups.
6. A program learns to play a racing video game. It earns points for each lap it completes and loses points each time it crashes. Name the agent, the environment, the actions, the reward, the penalty and the goal.

> **Answers.**
>
> 1. Supervised. "Spam or not spam" is the label.
> 2. Unsupervised. No column names the kinds of shopper or says how many there are.
> 3. Reinforcement. No move is ever marked right or wrong, and the one result arrives after the whole game: delayed feedback.
> 4. Semi-supervised. A few photos have labels (the names), and most have none.
> 5. Supervised. The analyst's notes are a label column, so the same bills now support supervised learning.
> 6. The agent is the program. The environment is the game: the track and whatever else is on it. The actions are steering, speeding up and braking. The reward is the points for a lap, the penalty is the points lost in a crash, and the goal is the most points in total.

## Figures

```html figure=buttons
<svg viewBox="0 0 360 196" role="img" aria-label="Three panels. Supervised: a square button is sent to the cup marked with a square, out of three marked cups; labelled data. Unsupervised: a heap of mixed buttons with no cups, and two groups ringed by the learner; unlabelled data. Reinforcement: three actions in a row, then a score of plus one or minus one.">
  <defs>
    <marker id="buttons-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <!-- Panel 1: supervised. Three marked cups, one button going to its cup. -->
  <rect class="fig-box" x="2" y="2" width="114" height="192" rx="4"/>
  <text class="fig-text" x="59" y="20" text-anchor="middle">supervised</text>
  <rect class="fig-line fig-focus" x="52" y="36" width="14" height="14"/>
  <path class="fig-line" d="M59 54 V92" marker-end="url(#buttons-arrow)"/>
  <rect class="fig-box" x="12" y="96" width="28" height="30" rx="2"/>
  <circle class="fig-line" cx="26" cy="111" r="6"/>
  <rect class="fig-box fig-focus" x="45" y="96" width="28" height="30" rx="2"/>
  <rect class="fig-line" x="53" y="105" width="12" height="12"/>
  <rect class="fig-box" x="78" y="96" width="28" height="30" rx="2"/>
  <path class="fig-line" d="M92 104 L99 117 H85 z"/>
  <text class="fig-note" x="59" y="148" text-anchor="middle">cups are marked</text>
  <text class="fig-text" x="59" y="170" text-anchor="middle">labelled data</text>
  <text class="fig-note" x="59" y="184" text-anchor="middle">right cup known</text>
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
  <text class="fig-text" x="180" y="170" text-anchor="middle">unlabelled data</text>
  <text class="fig-note" x="180" y="184" text-anchor="middle">find the groups</text>
  <!-- Panel 3: reinforcement. Actions first, then a score. -->
  <rect class="fig-box" x="244" y="2" width="114" height="192" rx="4"/>
  <text class="fig-text" x="301" y="20" text-anchor="middle">reinforcement</text>
  <circle class="fig-line" cx="262" cy="64" r="6"/>
  <path class="fig-line" d="M270 64 H291" marker-end="url(#buttons-arrow)"/>
  <circle class="fig-line" cx="301" cy="64" r="6"/>
  <path class="fig-line" d="M309 64 H330" marker-end="url(#buttons-arrow)"/>
  <circle class="fig-line" cx="340" cy="64" r="6"/>
  <text class="fig-note" x="301" y="46" text-anchor="middle">act, act, act</text>
  <path class="fig-line" d="M340 72 V105 H332" marker-end="url(#buttons-arrow)"/>
  <rect class="fig-box fig-focus" x="272" y="92" width="58" height="26" rx="2"/>
  <text class="fig-text" x="301" y="109" text-anchor="middle">+1 / -1</text>
  <text class="fig-note" x="301" y="148" text-anchor="middle">a score only</text>
  <text class="fig-text" x="301" y="170" text-anchor="middle">reward, penalty</text>
  <text class="fig-note" x="301" y="184" text-anchor="middle">after acting</text>
</svg>
```

```html figure=rat
<svg viewBox="0 0 360 214" role="img" aria-label="A loop between two boxes. The agent, the rat, sends an action to the environment, the cage with its wheel and light: run in the wheel when the light is green. The environment sends back a reward: sugar water. Below, the goal: the most sugar water in total.">
  <defs>
    <marker id="rat-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <!-- The action goes from the agent to the environment, over the top. -->
  <text class="fig-text" x="180" y="26" text-anchor="middle">action: run in the wheel</text>
  <path class="fig-line" d="M65 72 V36 H295 V70" marker-end="url(#rat-arrow)"/>
  <text class="fig-note" x="180" y="54" text-anchor="middle">when the light is green</text>
  <rect class="fig-box" x="10" y="72" width="110" height="56" rx="4"/>
  <text class="fig-text" x="65" y="96" text-anchor="middle">Agent</text>
  <text class="fig-note" x="65" y="114" text-anchor="middle">the rat</text>
  <rect class="fig-box" x="240" y="72" width="110" height="56" rx="4"/>
  <text class="fig-text" x="295" y="92" text-anchor="middle">Environment</text>
  <text class="fig-note" x="295" y="108" text-anchor="middle">cage, wheel</text>
  <text class="fig-note" x="295" y="120" text-anchor="middle">and light</text>
  <!-- The reward comes back from the environment to the agent, underneath. -->
  <path class="fig-line fig-focus" d="M295 128 V162 H65 V130" marker-end="url(#rat-arrow)"/>
  <text class="fig-text" x="180" y="180" text-anchor="middle">reward: sugar water</text>
  <text class="fig-note" x="180" y="204" text-anchor="middle">goal: the most sugar water in total</text>
</svg>
```
