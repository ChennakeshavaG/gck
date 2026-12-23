---
title: "Three kinds of learning"
date: 2026-10-24
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Supervised, unsupervised and reinforcement learning, sorted by how much the learner is told about the right answers."
---

Before you pick a method, you need to answer one question: what does the data tell the learner about the right answers?

There are three cases. The right answer is given for every example. No answers are given at all. Or the learner only receives a score for what it does. The amount of guidance the learner gets is called the **level of supervision**, and it sorts machine learning into three main kinds.

- **Supervised learning.** Every example comes with its right answer.
- **Unsupervised learning.** The examples have no answers. The learner looks for structure in them, such as groups of similar rows.
- **Reinforcement learning.** There is usually no prepared set of examples. The learner acts, and receives a reward or a penalty for what happens.

This subject covers mostly the first two.

A quick reminder of terms from the first post: a row in the data is a [sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), a column is a [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), and the answer column is the [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).

```figure
kinds
The three kinds, one per row, using customers 1 to 3 of the customer table further down. Only supervised learning has a label column. Reinforcement learning has no table: each arrow leads to the next step, and a score takes the place of the label.
```

## Supervised: every row has its answer

Learning is supervised when two things hold: every training sample has a label, and the learner learns from those labels. Data in which the samples have their label is called **labelled data**.

Two examples: the [student table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), where the Result column says pass or fail for each student, and a table of tumours, where each row is marked benign or malignant.

Consider student S2, who scored 30, 45 and 38 in maths, physics and chemistry. Those marks go into the [model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), which answers "pass". But the label in the table says "fail". The model's answer and the label are different, so the model is changed so that its answer comes closer to the label.

```figure
supervise
One training step on student S2.
```

A [learning algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) is the procedure that runs training. Many learning algorithms repeat this step over all the samples; some fit all the rows at once. What they have in common is that the labels say what the answers should be.

The name comes from the idea that the labels act like a supervisor who knows the right answer to every practice example.

A label can be a [category or a number](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): "pass" and "fail" are categories, while a predicted price would be a number.

## Unsupervised: no answer column

In unsupervised learning the table has no label, and the learner works from the features alone. Data with no label is called **unlabelled data**.

Here are four customers of a retailer, with amounts in rupees:

| No. | Visits a month | Spent a month |
| --- | --- | --- |
| 1 | 4 | 8,000 |
| 2 | 2 | 1,500 |
| 3 | 9 | 11,000 |
| 4 | 8 | 3,000 |

The same table has two more columns, shown separately so that they fit on a phone:

| No. | Family income a year | Zip code |
| --- | --- | --- |
| 1 | 11,50,000 | 500078 |
| 2 | 6,00,000 | 500032 |
| 3 | 24,00,000 | 500081 |
| 4 | 9,00,000 | 500078 |

The number (No.) only names the row, so these are customers 1 to 4. No column says what kind of customer each one is, or how many kinds there are.

Try splitting the four into two groups before reading on. You will likely find more than one good answer.

```figure
customers
Four customers on two number lines, grouped differently each time.
```

By spending, customers 2 and 4 (1,500 and 3,000 rupees) are low spenders, while customers 1 and 3 (8,000 and 11,000 rupees) are big spenders. By visits, customers 2 and 1 (2 and 4 visits) come seldom, while customers 4 and 3 (8 and 9 visits) come often. Notice that customer 4 changes sides: a low spender, but a frequent visitor. And the group names, "low spenders" and "big spenders", are given by a person, not by the method.

Both splits are reasonable. Nothing in the data says which one is right, so the learner gets no feedback from outside.

**Clustering** is the task of finding groups of similar rows, like these, usually among thousands of rows. It is one kind of unsupervised learning, and the best known. A clustering method judges a grouping by its own measure, such as [how close the rows in each group are to one another](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). A person then reads the groups and [decides what they mean](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/).

## Choosing the answer column

Real data seldom arrives with its label marked. The person working on the problem decides which column is the answer.

If no column can serve, there are two choices: add a label, or use unsupervised learning.

Take the same customer table and write "big" or "low" against every customer. That added column is the label column shown in the supervised row of the first figure. Predicting the kind of a new customer is now supervised learning.

So the kind of learning follows from the data and the question asked, not from the subject of the table.

## Another way to see the difference

Think of a heap of buttons in two colours and two shapes.

```figure
buttons
Sorting buttons with and without marked cups.
```

In supervised learning, there are two cups, each marked by colour. Each button has one right cup, whatever its shape: a filled round button and a filled square button both go in the filled cup.

In unsupervised learning, there are no cups. The heap of four buttons can be split by colour (filled against hollow) or by shape (round against square). Nothing says which split was wanted.

Labelled data is like practising on buttons whose right cup is known, then sorting new buttons the same way. With the heap, nobody says what the groups should be, or how many. That is why a person has to judge the groups an unsupervised method finds.

## Reinforcement: acting and being scored

Reinforcement learning looks different from the first two. There is no table collected in advance, in the usual form. The learner makes its own experience by acting.

The core idea is **trial and error**: the learner tries an action. A good result brings a reward. A bad result brings a penalty. Over many tries the learner does more of what earns rewards.

The name comes from psychology: a reward reinforces (makes more likely) the behaviour that earned it.

The [checkers program](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) learns this way, from wins and losses of games against itself.

A simpler example: a lab rat has a light in its cage. When the light turns green and the rat runs in its wheel, it gets sugar water. If it does not run, nothing happens. Nobody explains the rule. After many tries, the rat runs whenever the light is green.

```figure
rat
The loop between the agent and its environment.
```

Six terms describe any reinforcement learning problem:

- **Agent.** The learner, the one that acts.
- **Environment.** Everything the agent acts on and gets a response from.
- **Action.** One thing the agent can choose to do.
- **Reward.** A number the agent receives after an action, scoring the result. Positive for a good result, zero for getting nothing. Whoever sets up the problem turns each result into a number, such as +1 for sugar water.
- **Penalty.** A negative reward, for a bad result.
- **Goal.** The largest total reward, added up over all of the agent's actions. Not the largest single reward.

A second example: a child sorts shapes onto mats, one mat for each shape. Right mat: the teacher says "good job". Wrong mat: the teacher tells her it is wrong.

| Term | Lab rat | Child sorting shapes |
| --- | --- | --- |
| Agent | The rat | The child |
| Environment | Cage, wheel and light | Mats, shapes and teacher |
| Action | Run, or not | Put a shape on a mat |
| Reward | Sugar water | "Good job" |
| Penalty | None: not running earns zero | Told it is wrong |
| Goal | The most sugar water | Every shape sorted right |

The child's goal in reward terms: the most "good job"s, which means every shape sorted right.

These are the only terms for now. [More examples come in week 2](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/).

## What a reward tells the learner

Suppose the child puts a circle on the square mat, and the teacher says it is wrong. What does she now know about where the circle goes?

Only that it is not the square mat.

```figure
feedback
The same mistake, two kinds of feedback.
```

Reinforcement feedback is a score: how good or bad the action was. It does not say what the right action would have been. If the teacher had moved each misplaced shape to its right mat, that would be giving the answer, which is supervised feedback.

A useful way to remember the difference, in software testing terms: supervised feedback is like an assertion that shows the expected value beside the actual one. A reward is like a check that reports a score without the expected value.

## Delayed feedback

A reward does not always come right away. **Delayed feedback** is a reward that arrives long after the action that earned it.

```figure
delayed
Two timelines showing immediate and delayed feedback. The line with end ticks measures how long after the deciding move the win comes.
```

The rat gets its sugar water straight after running. But in checkers, the only score may be the result at the end of the game. The deciding move might have been the third, yet the win comes only after the twelfth.

Delayed feedback is harder to learn from, because the learner has to work out which earlier action earned the reward. It is possible in reinforcement learning, but not required: the rat's reward comes at once.

## Semi-supervised learning

What if only some of your rows have a label?

**Semi-supervised learning** learns from a table in which a few samples have a label and most do not, using both. It sits between supervised and unsupervised learning.

```figure
levels
The same ten rows, labelled in three different amounts. A labelled row is drawn as its class, a triangle or a square, and an unlabelled row as a dot.
```

This case is common, because a label usually has to be written by a person, which takes time and money. The [partly labelled spam emails](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) are a good example: only some of the emails carry a label.

Methods for semi-supervised learning combine supervised and unsupervised techniques, so the unlabelled samples are used as well. One common way is to spread the few labels to similar unlabelled rows. This helps only when similar rows tend to have the same label.

Reinforcement learning does not sit on this scale: its learner is given scores, not labels.

Semi-supervised learning is not taught in depth in this subject. Week 2 has one example, [brain scans that are costly to label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/).

## What to remember

- The kind of learning follows from the data and the question. A label for every sample: supervised. No label: unsupervised. Rewards for actions: reinforcement. Adding a label column makes a table fit for supervised learning.
- With no label, the learner finds structure, such as groups. A person decides what the groups mean.
- An agent acts on its environment and gets rewards and penalties. The goal is the largest total reward.
- A reward scores an action, and a penalty is a negative reward. Neither says what the right action was. Either can come long after the action: delayed feedback.
- Semi-supervised learning uses a few labelled samples and many unlabelled ones together.

## Test yourself

1. Which kind of learning does each case need?
   - (a) 50,000 emails, each marked by its reader as spam or not spam, to build a filter for new mail.
   - (b) A year of supermarket bills. The shop wants to know which kinds of shopper it has.
   - (c) A program plays checkers against itself, told only who won at the end of each game.
   - (d) 10,000 family photos; 200 have the names of the people written in. The rest are to be named.
   - (e) The bills of (b), after an analyst has written "regular" or "occasional" against every shopper. A new shopper is to be put in one of the two groups.

2. A program learns to play a racing video game. It earns points for each lap completed and loses points each time it crashes. Name the agent, environment, actions, reward, penalty and goal.

3. A clustering method splits the four customers by spending. Name a feature that splits them differently. Who decides which split is useful?

4. Draw from memory the loop between agent and environment for the lab rat, and label what travels each way.

5. A learning problem is stated by [task T, performance measure P and experience E](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): what the system must do, how its results are scored, and the data it learns from. What is E for the checkers program, and why is it not a table of examples with answers?

> **Answers.**
>
> 1a. Supervised. "Spam or not spam" is the label.
>
> 1b. Unsupervised. Nothing names the kinds or says how many there are.
>
> 1c. Reinforcement, with delayed feedback. No move is marked right or wrong; the one result comes after the game.
>
> 1d. Semi-supervised. A few photos are labelled with names; most are not.
>
> 1e. Supervised. The analyst's notes are a label column.
>
> 2. Agent: the program. Environment: the game, the track and whatever else is on it. Actions: steering, speeding up, braking. Reward: points for a lap. Penalty: points lost in a crash. Goal: the most points in total.
>
> 3. Visits a month: customers 1 and 2 (2 and 4 visits) against customers 3 and 4 (8 and 9 visits). A person decides; nothing in the data says which split is right.
>
> 4. Action (running or not) goes from the agent (the rat) to the environment (cage, wheel and light). Two things come back: the light (green or not) and the reward (sugar water).
>
> 5. E is the games the program played against itself. Nobody labels the moves; the only feedback is wins and losses. So it is reinforcement learning, not supervised.

## Figures

```html figure=kinds
<svg viewBox="0 0 300 254" role="img" aria-label="Three rows. Supervised: a table of three customers with columns visits, spent and label; the label column reads big, low, big and is outlined; the learner is told the right answer. Unsupervised: the same table without the label column; the learner is told nothing. Reinforcement: no table, three actions in a row and then a score, plus for good or minus for bad, in the place of the label column; the learner is told a score, maybe late.">
  <style>.fig-text.kinds-told, .fig-note.kinds-told { fill: var(--accent); }</style>
  <defs><marker id="kinds-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Row 1: supervised. A table with a label column. -->
  <text class="fig-text" x="8" y="16">supervised</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">told: the right answer</text>
  <rect class="fig-box" x="8" y="26" width="208" height="64"/>
  <path class="fig-line" d="M8 42 H216 M8 58 H216 M8 74 H216 M72 26 V90 M152 26 V90"/>
  <text class="fig-note" x="40" y="38" text-anchor="middle">visits</text>
  <text class="fig-note" x="112" y="38" text-anchor="middle">spent</text>
  <text class="fig-text kinds-told" x="184" y="38" text-anchor="middle">label</text>
  <text class="fig-note" x="40" y="54" text-anchor="middle">4</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">8,000</text>
  <text class="fig-note kinds-told" x="184" y="54" text-anchor="middle">big</text>
  <text class="fig-note" x="40" y="70" text-anchor="middle">2</text>
  <text class="fig-note" x="112" y="70" text-anchor="middle">1,500</text>
  <text class="fig-note kinds-told" x="184" y="70" text-anchor="middle">low</text>
  <text class="fig-note" x="40" y="86" text-anchor="middle">9</text>
  <text class="fig-note" x="112" y="86" text-anchor="middle">11,000</text>
  <text class="fig-note kinds-told" x="184" y="86" text-anchor="middle">big</text>
  <rect class="fig-line fig-focus" x="152" y="26" width="64" height="64"/>
  <!-- Row 2: unsupervised. The same table, with no label column. -->
  <text class="fig-text" x="8" y="116">unsupervised</text>
  <text class="fig-note" x="292" y="116" text-anchor="end">told: nothing</text>
  <rect class="fig-box" x="8" y="126" width="144" height="48"/>
  <path class="fig-line" d="M8 142 H152 M8 158 H152 M72 126 V174"/>
  <text class="fig-note" x="40" y="138" text-anchor="middle">4</text>
  <text class="fig-note" x="112" y="138" text-anchor="middle">8,000</text>
  <text class="fig-note" x="40" y="154" text-anchor="middle">2</text>
  <text class="fig-note" x="112" y="154" text-anchor="middle">1,500</text>
  <text class="fig-note" x="40" y="170" text-anchor="middle">9</text>
  <text class="fig-note" x="112" y="170" text-anchor="middle">11,000</text>
  <text class="fig-note" x="184" y="154" text-anchor="middle">no label</text>
  <!-- Row 3: reinforcement. No table: actions, then a score. -->
  <text class="fig-text" x="8" y="200">reinforcement</text>
  <text class="fig-note" x="292" y="200" text-anchor="end">told: a score, maybe late</text>
  <rect class="fig-box" x="8" y="212" width="28" height="18" rx="2"/>
  <rect class="fig-box" x="56" y="212" width="28" height="18" rx="2"/>
  <rect class="fig-box" x="104" y="212" width="28" height="18" rx="2"/>
  <path class="fig-line" d="M36 221 H56" marker-end="url(#kinds-arrow)"/>
  <path class="fig-line" d="M84 221 H104" marker-end="url(#kinds-arrow)"/>
  <path class="fig-line" d="M132 221 H152" marker-end="url(#kinds-arrow)"/>
  <rect class="fig-line fig-focus" x="152" y="212" width="64" height="18" rx="2"/>
  <text class="fig-text kinds-told" x="184" y="225" text-anchor="middle">+ / -</text>
  <text class="fig-note" x="8" y="246">the learner acts</text>
</svg>
```

```html figure=supervise
<svg viewBox="0 0 300 152" role="img" aria-label="One row of the student table, S2 with marks 30, 45 and 38, goes into the model, which answers pass. Below the answer is the label from the table, fail. The two are compared, and an arrow from the label back to the model reads change the model.">
  <style>.fig-text.supervise-label { fill: var(--accent); } .supervise-head { fill: var(--accent); }</style>
  <defs><marker id="supervise-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="supervise-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="supervise-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="96" height="40" rx="4"/>
  <text class="fig-note" x="16" y="24">S2's marks</text>
  <text class="fig-text" x="16" y="40">30, 45, 38</text>
  <rect class="fig-box" x="128" y="8" width="60" height="40" rx="4" id="supervise-model"/>
  <text class="fig-text" x="158" y="32" text-anchor="middle">model</text>
  <rect class="fig-box" x="212" y="8" width="80" height="40" rx="4" id="supervise-answer"/>
  <text class="fig-note" x="220" y="24">answer</text>
  <text class="fig-text" x="220" y="40">pass</text>
  <path class="fig-line" d="M104 28 H128" marker-end="url(#supervise-arrow)" data-to="supervise-model"/>
  <path class="fig-line" d="M188 28 H212" marker-end="url(#supervise-arrow)" data-to="supervise-answer"/>
  <rect class="fig-box fig-focus" x="212" y="72" width="80" height="40" rx="4"/>
  <text class="fig-note" x="220" y="88">label</text>
  <text class="fig-text supervise-label" x="220" y="104">fail</text>
  <path class="fig-line" d="M252 48 V72"/>
  <text class="fig-note" x="244" y="64" text-anchor="end">compare</text>
  <path class="fig-line fig-focus" d="M252 112 V128 H158 V48" marker-end="url(#supervise-back)" data-to="supervise-model"/>
  <text class="fig-text" x="205" y="144" text-anchor="middle">change the model</text>
</svg>
```

```html figure=customers
<svg viewBox="0 0 300 200" role="img" aria-label="Two number lines with the four customers as numbered dots. Spent a month, 0 to 12,000 rupees: customers 2 and 4 at 1,500 and 3,000 are grouped as low spenders, customers 1 and 3 at 8,000 and 11,000 as big spenders. Visits a month, 0 to 10: customers 2 and 1 at 2 and 4 are grouped as seldom, customers 4 and 3 at 8 and 9 as often. Customer 4 is marked in both.">
  <style>.customers-dot { fill: var(--muted); } .customers-four { fill: var(--accent); } .fig-text.customers-four { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">spent a month, rupees</text>
  <path class="fig-line" d="M20 54 H280 M20 51 V57 M280 51 V57"/>
  <text class="fig-note" x="20" y="74" text-anchor="middle">0</text>
  <text class="fig-note" x="280" y="74" text-anchor="end">12,000</text>
  <rect class="fig-line" x="40.5" y="28" width="56.5" height="34" rx="10"/>
  <text class="fig-note" x="68.75" y="90" text-anchor="middle">low spenders</text>
  <rect class="fig-line" x="181.333" y="28" width="89" height="34" rx="10"/>
  <text class="fig-note" x="225.833" y="90" text-anchor="middle">big spenders</text>
  <g data-count="4">
    <circle class="customers-dot" cx="193.3" cy="54" r="4" data-item=""/>
    <text class="fig-text" x="193.3" y="44" text-anchor="middle">1</text>
    <circle class="customers-dot" cx="52.5" cy="54" r="4" data-item=""/>
    <text class="fig-text" x="52.5" y="44" text-anchor="middle">2</text>
    <circle class="customers-dot" cx="258.3" cy="54" r="4" data-item=""/>
    <text class="fig-text" x="258.3" y="44" text-anchor="middle">3</text>
    <circle class="customers-four" cx="85.0" cy="54" r="4" data-item=""/>
    <text class="fig-text customers-four" x="85" y="44" text-anchor="middle">4</text>
  </g>
  <text class="fig-note" x="8" y="116">visits a month</text>
  <path class="fig-line" d="M20 156 H280 M20 153 V159 M280 153 V159"/>
  <text class="fig-note" x="20" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="280" y="176" text-anchor="end">10</text>
  <rect class="fig-line" x="60" y="130" width="76" height="34" rx="10"/>
  <text class="fig-note" x="98" y="192" text-anchor="middle">seldom</text>
  <rect class="fig-line" x="216" y="130" width="50" height="34" rx="10"/>
  <text class="fig-note" x="241" y="192" text-anchor="middle">often</text>
  <g data-count="4">
    <circle class="customers-dot" cx="124.0" cy="156" r="4" data-item=""/>
    <text class="fig-text" x="124" y="146" text-anchor="middle">1</text>
    <circle class="customers-dot" cx="72.0" cy="156" r="4" data-item=""/>
    <text class="fig-text" x="72" y="146" text-anchor="middle">2</text>
    <circle class="customers-dot" cx="254.0" cy="156" r="4" data-item=""/>
    <text class="fig-text" x="254" y="146" text-anchor="middle">3</text>
    <circle class="customers-four" cx="228.0" cy="156" r="4" data-item=""/>
    <text class="fig-text customers-four" x="228" y="146" text-anchor="middle">4</text>
  </g>
  <text class="fig-note" x="292" y="116" text-anchor="end">4 now goes with 3</text>
</svg>
```

```html figure=buttons
<svg viewBox="0 0 300 236" role="img" aria-label="Two panels. Supervised: two cups marked by colour, one with a filled stripe and one with a hollow stripe; a filled round button and a filled square button both have arrows into the filled cup. Unsupervised: no cups; a heap of four buttons, filled and hollow, round and square, is split two ways: by colour, filled against hollow, and by shape, round against square.">
  <style>.buttons-on { fill: var(--muted); } .buttons-head { fill: var(--accent); }</style>
  <defs><marker id="buttons-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="buttons-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Panel 1: supervised. Marked cups; a button goes to its cup. -->
  <text class="fig-text" x="8" y="16">supervised</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">cups marked by colour</text>
  <path class="fig-line fig-focus" d="M60 72 V108 H132 V72" id="buttons-cup"/>
  <rect class="buttons-on" x="74" y="96" width="44" height="7"/>
  <path class="fig-line" d="M168 72 V108 H240 V72"/>
  <rect class="fig-line" x="182" y="96" width="44" height="7"/>
  <circle class="buttons-on" cx="84" cy="34" r="6"/>
  <path class="fig-line fig-focus" d="M84 44 V70" marker-end="url(#buttons-arrow)"/>
  <rect class="buttons-on" x="102" y="28" width="12" height="12"/>
  <path class="fig-line fig-focus" d="M108 44 V70" marker-end="url(#buttons-arrow)"/>
  <text class="fig-note" x="122" y="38">right cup known</text>
  <!-- Panel 2: unsupervised. No cups; the heap can be split two ways. -->
  <text class="fig-text" x="8" y="140">unsupervised</text>
  <text class="fig-note" x="292" y="140" text-anchor="end">no cups</text>
  <circle class="buttons-on" cx="30" cy="170" r="6"/>
  <rect class="fig-line" x="56" y="160" width="12" height="12"/>
  <rect class="buttons-on" x="36" y="190" width="12" height="12"/>
  <circle class="fig-line" cx="72" cy="192" r="6"/>
  <ellipse class="fig-line fig-focus" cx="132" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <circle class="buttons-on" cx="132" cy="169" r="6"/>
  <rect class="buttons-on" x="126" y="187" width="12" height="12"/>
  <ellipse class="fig-line fig-focus" cx="172" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <circle class="fig-line" cx="172" cy="169" r="6"/>
  <rect class="fig-line" x="166" y="187" width="12" height="12"/>
  <ellipse class="fig-line fig-focus" cx="230" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <circle class="buttons-on" cx="230" cy="169" r="6"/>
  <circle class="fig-line" cx="230" cy="193" r="6"/>
  <ellipse class="fig-line fig-focus" cx="270" cy="181" rx="16" ry="27" stroke-dasharray="3 3"/>
  <rect class="buttons-on" x="264" y="163" width="12" height="12"/>
  <rect class="fig-line" x="264" y="187" width="12" height="12"/>
  <text class="fig-note" x="51" y="228" text-anchor="middle">a heap</text>
  <text class="fig-note" x="152" y="228" text-anchor="middle">by colour</text>
  <text class="fig-note" x="250" y="228" text-anchor="middle">by shape</text>
</svg>
```

```html figure=rat
<svg viewBox="0 0 300 226" role="img" aria-label="A loop between two boxes. The agent, the rat, sends an action to the environment, the cage with its wheel and light: run, or not. The environment sends back two things: the light, green or not, and a reward, sugar water. Below, the goal: the most sugar water.">
  <style>.rat-head { fill: var(--accent); } .fig-text.rat-reward { fill: var(--accent); }</style>
  <defs><marker id="rat-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rat-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rat-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- The action goes from the agent to the environment, over the top. -->
  <text class="fig-text" x="150" y="22" text-anchor="middle">action</text>
  <path class="fig-line" d="M56 64 V30 H244 V64" marker-end="url(#rat-arrow)" data-to="rat-env"/>
  <text class="fig-note" x="150" y="48" text-anchor="middle">run, or not</text>
  <rect class="fig-box" x="8" y="64" width="96" height="56" rx="4" id="rat-agent"/>
  <text class="fig-text" x="56" y="88" text-anchor="middle">Agent</text>
  <text class="fig-note" x="56" y="104" text-anchor="middle">the rat</text>
  <rect class="fig-box" x="196" y="64" width="96" height="56" rx="4" id="rat-env"/>
  <text class="fig-text" x="244" y="82" text-anchor="middle">Environment</text>
  <text class="fig-note" x="244" y="98" text-anchor="middle">cage, wheel</text>
  <text class="fig-note" x="244" y="112" text-anchor="middle">and light</text>
  <!-- Two things come back underneath: what the rat sees, and the reward. -->
  <path class="fig-line" d="M234 120 V144 H66 V120" marker-end="url(#rat-arrow)" data-to="rat-agent"/>
  <text class="fig-note" x="150" y="138" text-anchor="middle">light: green or not</text>
  <path class="fig-line fig-focus" d="M262 120 V176 H38 V120" marker-end="url(#rat-back)" data-to="rat-agent"/>
  <text class="fig-text rat-reward" x="150" y="166" text-anchor="middle">reward</text>
  <text class="fig-note" x="150" y="192" text-anchor="middle">sugar water</text>
  <text class="fig-note" x="150" y="216" text-anchor="middle">goal: the most sugar water</text>
</svg>
```

```html figure=feedback
<svg viewBox="0 0 300 214" role="img" aria-label="Two panels, each with three mats in a row marked circle, triangle and square, and a circle placed by mistake on the square mat. The answer, supervised feedback: an arrow moves the circle to the circle mat. A score, reinforcement feedback: minus 1, wrong, under the square mat, and question marks on the other two mats, since the right mat is still unknown.">
  <style>.feedback-piece { fill: var(--accent); } .feedback-head { fill: var(--accent); } .fig-text.feedback-score { fill: var(--accent); }</style>
  <defs><marker id="feedback-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="feedback-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Panel 1: the teacher moves the circle to its mat. -->
  <text class="fig-text" x="8" y="16">the answer</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">supervised feedback</text>
  <rect class="fig-box" x="8" y="28" width="84" height="44" rx="3" id="feedback-circle-mat"/>
  <circle class="fig-line" cx="50" cy="50" r="10"/>
  <rect class="fig-box" x="108" y="28" width="84" height="44" rx="3"/>
<path class="fig-line" d="M150 40.1 L161 59.9 H139 z"/>
  <rect class="fig-box" x="208" y="28" width="84" height="44" rx="3"/>
<rect class="fig-line" x="240" y="40" width="20" height="20"/>
  <circle class="feedback-piece" cx="276" cy="50" r="7"/>
  <path class="fig-line fig-focus" d="M276 72 V86 H50 V73" marker-end="url(#feedback-arrow)" data-to="feedback-circle-mat"/>
  <text class="fig-note" x="150" y="102" text-anchor="middle">moved to the right mat</text>
  <!-- Panel 2: the teacher only says it is wrong. -->
  <text class="fig-text" x="8" y="132">a score</text>
  <text class="fig-note" x="292" y="132" text-anchor="end">reinforcement feedback</text>
  <rect class="fig-box" x="8" y="144" width="84" height="44" rx="3"/>
  <circle class="fig-line" cx="50" cy="166" r="10"/>
  <rect class="fig-box" x="108" y="144" width="84" height="44" rx="3"/>
<path class="fig-line" d="M150 156.1 L161 175.9 H139 z"/>
  <rect class="fig-box" x="208" y="144" width="84" height="44" rx="3"/>
<rect class="fig-line" x="240" y="156" width="20" height="20"/>
  <circle class="feedback-piece" cx="276" cy="166" r="7"/>
  <text class="fig-note" x="80" y="170" text-anchor="middle">?</text>
  <text class="fig-note" x="180" y="170" text-anchor="middle">?</text>
  <text class="fig-note" x="100" y="206" text-anchor="middle">right mat still unknown</text>
  <text class="fig-text feedback-score" x="250" y="206" text-anchor="middle">-1: wrong</text>
</svg>
```

```html figure=delayed
<svg viewBox="0 0 300 178" role="img" aria-label="Two timelines that start at the same place. The rat: one action, run, and the reward, sugar water, straight after it. Checkers: twelve moves in a row; the third is marked as the deciding move; the reward, a win, comes only after the twelfth, and a measured line from the deciding move to the win reads many moves later.">
  <style>.fig-text.delayed-reward { fill: var(--accent); }</style>
  <!-- The rat: the reward comes straight after the action. -->
  <text class="fig-text" x="8" y="14">rat</text>
  <path class="fig-line fig-focus" d="M52 20 V48"/>
  <text class="fig-note" x="52" y="60" text-anchor="middle">run</text>
  <rect class="fig-box fig-focus" x="60" y="24" width="88" height="20" rx="3"/>
  <text class="fig-note" x="104" y="38" text-anchor="middle">sugar water</text>
  <!-- Checkers: twelve moves, the third decides, the result comes after the last. -->
  <text class="fig-text" x="8" y="88">checkers</text>
  <g data-count="12">
    <path class="fig-line" d="M16 98 V118" data-item=""/>
    <path class="fig-line" d="M34 98 V118" data-item=""/>
    <path class="fig-line fig-focus" d="M52 94 V122" data-item=""/>
    <path class="fig-line" d="M70 98 V118" data-item=""/>
    <path class="fig-line" d="M88 98 V118" data-item=""/>
    <path class="fig-line" d="M106 98 V118" data-item=""/>
    <path class="fig-line" d="M124 98 V118" data-item=""/>
    <path class="fig-line" d="M142 98 V118" data-item=""/>
    <path class="fig-line" d="M160 98 V118" data-item=""/>
    <path class="fig-line" d="M178 98 V118" data-item=""/>
    <path class="fig-line" d="M196 98 V118" data-item=""/>
    <path class="fig-line" d="M214 98 V118" data-item=""/>
  </g>
  <text class="fig-note" x="52" y="136" text-anchor="middle">deciding move</text>
  <rect class="fig-box fig-focus" x="226" y="98" width="66" height="20" rx="3"/>
  <text class="fig-note" x="259" y="112" text-anchor="middle">win</text>
  <path class="fig-line" d="M52 154 H226 M52 150 V158 M226 150 V158"/>
  <text class="fig-text delayed-reward" x="139" y="170" text-anchor="middle">many moves later</text>
</svg>
```

```html figure=levels
<svg viewBox="0 0 300 160" role="img" aria-label="The same ten rows drawn three times. Supervised: all ten are labelled, shown as triangles and squares. Semi-supervised: only two are labelled, a triangle and a square, and the other eight are dots. Unsupervised: all ten are dots, with no labels.">
  <style>.levels-dot { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">supervised</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">10 of 10 labelled</text>
  <g data-count="10">
    <path class="fig-line" data-item="" d="M20 30.15 L26.5 41.85 H13.5 z"/>
    <rect class="fig-line" data-item="" x="43.5" y="30.5" width="11" height="11"/>
    <path class="fig-line" data-item="" d="M78 30.15 L84.5 41.85 H71.5 z"/>
    <path class="fig-line" data-item="" d="M107 30.15 L113.5 41.85 H100.5 z"/>
    <rect class="fig-line" data-item="" x="130.5" y="30.5" width="11" height="11"/>
    <rect class="fig-line" data-item="" x="159.5" y="30.5" width="11" height="11"/>
    <path class="fig-line" data-item="" d="M194 30.15 L200.5 41.85 H187.5 z"/>
    <rect class="fig-line" data-item="" x="217.5" y="30.5" width="11" height="11"/>
    <path class="fig-line" data-item="" d="M252 30.15 L258.5 41.85 H245.5 z"/>
    <rect class="fig-line" data-item="" x="275.5" y="30.5" width="11" height="11"/>
  </g>
  <text class="fig-text" x="8" y="70">semi-supervised</text>
  <text class="fig-note" x="292" y="70" text-anchor="end">2 of 10 labelled</text>
  <g data-count="10">
    <circle class="levels-dot" cx="20" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="49" cy="90" r="4" data-item=""/>
    <path class="fig-line" data-item="" d="M78 84.15 L84.5 95.85 H71.5 z"/>
    <circle class="levels-dot" cx="107" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="136" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="165" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="194" cy="90" r="4" data-item=""/>
    <rect class="fig-line" data-item="" x="217.5" y="84.5" width="11" height="11"/>
    <circle class="levels-dot" cx="252" cy="90" r="4" data-item=""/>
    <circle class="levels-dot" cx="281" cy="90" r="4" data-item=""/>
  </g>
  <text class="fig-note" x="8" y="124">unsupervised</text>
  <text class="fig-note" x="292" y="124" text-anchor="end">0 of 10 labelled</text>
  <g data-count="10">
    <circle class="levels-dot" cx="20" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="49" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="78" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="107" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="136" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="165" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="194" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="223" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="252" cy="144" r="4" data-item=""/>
    <circle class="levels-dot" cx="281" cy="144" r="4" data-item=""/>
  </g>
</svg>
```
