---
title: "[Draft] Reinforcement learning"
date: 2026-10-31
description: "In reinforcement learning a system learns by trial and error, from rewards and penalties that follow its own actions, instead of from examples with answers. A person decides what earns a reward, and the system learns to make the total as large as it can."
---

Nobody can write down the motor commands for a good walk, but it is easy to check whether a robot moved forward without falling. Reinforcement learning learns from checks like this, by trial and error, as a child learns to walk. After each action the system receives a **reward**, a number that is positive for a good result; a negative reward, for a bad result, is a **penalty**. Over many tries it does more of what earned high rewards, and nobody gives it examples with the right answers. It suits a series of decisions that leads to a goal, as in playing a game, moving a robot or driving a car. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) introduced it with a rat in a cage.

## The loop

The **agent** is the learner that acts, and the **environment** is everything it acts on and gets a response from.

```figure
rl-loop
One turn of the loop, in four steps. The environment sends back two things, and the agent uses the reward to change how it picks its next action. In this post's figures the accent colour marks what to look at, good or bad.
```

Then the loop repeats. The agent is never told which action was right: it learns only from the numbers that follow its own actions. A reward makes the behaviour that earned it more likely, or reinforces it, hence the name. The agent's **goal** is the largest total reward over all its actions. A game's update loop has the same shape (read where everything is, apply a move, draw the result), without step 4.

## A car at traffic signals

A self-driving car is the agent, and the road with its traffic signals is the environment. At each signal the car can go or stop, and it should learn to go on green and stop on red. Following a signal earns +20, and breaking one costs -100. Before looking at the figure, work out the total for drive B: five signals, all followed except the third, a red light.

```figure
rl-drives
Two drives past the same five signals. The penalty at signal 3 drops drive B's total from 40 to -60, and it ends at -20, against 100 for drive A.
```

The total reward is a plain sum:

$$
\text{total reward} = r_1 + r_2 + \cdots + r_n
$$

Here $r_1$ is the reward after the first action, and so on up to $r_n$ after the last, where $n$ is the number of actions. A penalty lowers the total, and the drive with the larger total, A, is the better one.

Following a signal earns more than breaking it whatever the size of the penalty, since +20 is more than even -1. The penalty is made large in case the reward also pays for something else, such as arriving quickly: running a red light might then save time and earn points, and -100 makes sure no such gain makes up for it. A person chose both numbers.

A driving system can also learn from recordings of a person driving, as in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).

```figure
rl-two-ways
The same moment, a red light, learned two ways. From recordings, the camera image comes with what the driver did, the right answer. By driving, the car gets only a score for the move it made.
```

Each recorded image carries its right answer, so learning from the recordings is supervised learning. The same task can be set up as either kind: the kind depends on what the learner is given.

## A dog, and rewards with no penalty

A dog learning to fetch is the agent, and the yard, the ball and the trainer who throws it are the environment. Bringing the ball back earns a bone. Not bringing it earns nothing, a reward of zero, which is not a penalty: a penalty is negative. Over many throws the dog learns that fetching gets the most bones. Rewards alone are enough, because the agent learns from the difference between actions, and fetching earns more than not fetching. The car and the robot below have penalties as well.

A robot dog learns to walk the same way: a small reward for each movement that keeps it upright and carries it forward, a penalty for each fall. Over many tries it keeps the movements that earn rewards.

## A robot between fire and water

A robot in a room has a fire on one side and a bucket of water on the other. Its task is to reach the water, which earns 50 points; the fire costs 50. It knows nothing about either side, so its first choice is a guess. Before looking at the figure, say what a first try into the fire can teach it.

```figure
rl-robot
The robot's first guess takes it into the fire, for -50. On the next try it avoids the fire and reaches the water, for +50, and from then on it goes to the water. Two tries were enough only because there were two places to go.
```

Nobody told the robot that fire is dangerous or that the water is the target. It learned both from the rewards. The three examples have the same parts:

| Agent | Car | Dog | Robot |
| --- | --- | --- | --- |
| Environment | Road, signals | Yard, ball, trainer | Room, fire, water |
| Actions | Go or stop | Fetch or not | Go to fire or water |
| Reward | +20 a signal followed | A bone | +50 at the water |
| Penalty | -100 a signal broken | None: no bone is zero | -50 at the fire |
| Goal | Most points over a drive | Most bones | Most points |

In each example the goal is the total over a series of decisions, and each choice is scored on its own, straight after it is made. A game or a walk is harder: an early move changes what the agent can do later, and the reward may come only at the end, a game won or lost (the delayed feedback of [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)). The agent then has to work out which of its earlier moves earned that reward, and how it does so comes later in this subject. Reinforcement learning is meant for such problems, decisions made one after another towards a goal over the whole sequence.

## What a penalty tells the agent

The robot needed only one penalty because it had two places to go. Before looking at the figure, say what one penalty would tell it in a room with twenty.

```figure
rl-choices
Each box is a place to go, and a place always gives the same reward. One penalty rules out only the place that was tried: with two, one is left, the water; with twenty, nineteen are still untried.
```

A reward says how good a result was. It does not say what the right action would have been, which is what supervised feedback gives.

## Who decides the reward

The reward comes from a person: with the dog, the trainer decides when to hand out a bone. In a program, whoever builds the system writes a **reward function**, code that looks at what happened after each action and returns a number. It runs on what the environment reports, so the number reaches the agent from the environment, as in step 3 of the loop. In a game the reward is often the game's own score.

```figure
rl-who-writes
What the person writes. In ordinary code it is the behaviour itself; in reinforcement learning it is only the score, and the agent finds the behaviour by trying moves.
```

For the car at the signals, the reward function could be this:

```java
enum Light { GREEN, RED }
enum Move { GO, STOP }

// Written by a person: how a move is scored.
// The agent never reads this code. It only
// receives the number after each move.
static int reward(Light light, Move move) {
  boolean followed =
      (light == Light.GREEN && move == Move.GO)
      || (light == Light.RED && move == Move.STOP);
  return followed ? 20 : -100;
}
```

When the behaviour is easy to write, as at a traffic signal, writing it by hand is simpler and exact, as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) says of the pass or fail rule; the car only shows the parts. Reinforcement learning needs a great many tries, and is worth them when the behaviour is hard to write but a result is easy to score, as with a walk or a board game.

The agent makes exactly this number large, whatever the person meant by it. Suppose the car can also choose its route, and is still rewarded only for signals followed. Before looking at the figure, say which route earns the most.

```figure
rl-route
Rewarded only for signals followed, the car earns +80 on every lap of the block, so its total keeps growing, while the drive to the destination stops at +60. Circling is what it learns.
```

A real car's reward would also have to score reaching the destination, safety and time taken. Writing a reward that scores what is really wanted is one of the hard parts of reinforcement learning. How an agent turns rewards into better choices, and how rewards are designed in practice, come later in this subject.

### People paid to teach AI models

Many jobs described as "teaching" or "training" AI models are work on **large language models**: models trained on very large amounts of text to produce text, such as the ones behind chatbots.

```figure
rl-rlhf
Two kinds of paid work. Answers people write are right answers, for supervised learning. Rankings train a preference model, which gives the rewards for reinforcement learning.
```

Some people write good answers to sample questions, so each question comes with its right answer. Others rank several answers that the model gave to one question. The rankings train a second model to predict which answers people prefer, and that model gives the rewards: reinforcement learning from human feedback (RLHF). Either way, people decide what counts as a good answer.

## How it differs from supervised and unsupervised learning

The three kinds of learning differ in what the learner is given:

- [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): a table of examples with the right answers in a label column. The goal is the right answer for new rows.
- [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): a table with no answers. The goal is structure, such as groups of similar rows.
- Reinforcement learning: no table prepared in advance. The agent makes its own experience by acting, the only feedback is a reward or penalty, and the goal is the largest total reward.

All three train on data. A supervised learner fits a model to its labelled rows, and a clustering method fits its clusters to unlabelled rows, which is its training. An agent trains as it acts, improving its choices as the rewards come in. Only supervised learning has supervision: a right answer for each example, supplied with the data.

### Combining models is a different idea

Boosting and bagging combine many models into one, and are called **ensemble methods**.

```figure
rl-ensemble
Bagging trains its models side by side, each on its own random sample of the training data, and lets them vote. Boosting trains them one after another, each concentrating on the examples the earlier ones got wrong, and combines them in a weighted vote.
```

A random forest is bagging over decision trees (each tree a learned chain of yes or no questions), in which each tree also uses a random choice of features at each split, the point where it asks a question. Both methods are usually used for supervised learning, and neither involves an agent or rewards. Ensemble methods come later in this subject.

## The kinds of learning side by side

The kinds of learning can also be set out by the target (the answer column, or label) and the task that results. In regression the target is a number, and in classification a category. Clustering sorts rows into groups, close together within a group and far apart between groups. Association finds rules such as "people who buy bread tend to buy butter"; its two standard algorithms are Apriori and FP-growth. In [semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/), the subject of the next post, only some rows have labels. **Control** means choosing actions one after another to steer something towards a goal. Choosing which offer to show a customer is one decision, scored at once, so the table lists it as choosing actions; it is still reinforcement learning, because the system learns only from the scores of its own choices.

| Kind | Target | Task | Example |
| --- | --- | --- | --- |
| Supervised | A number | Regression | Predicting the price of a house |
| Supervised | A category | Classification | Telling from a scan whether a tumour is present |
| Unsupervised | None | Clustering | Grouping customers into segments |
| Unsupervised | None | Association | Finding items often bought together |
| Semi-supervised | A category, known for only some rows | Classification | Sorting documents by topic |
| Semi-supervised | None, but a few hints about which rows go together, such as: two positions recorded one after another by the same car are usually in the same lane | Clustering | Finding the lanes of a road from cars' GPS positions |
| Reinforcement | None: rewards instead | Control | Driverless cars |
| Reinforcement | None: rewards instead | Choosing actions | Choosing which offer to show each customer |

## What to remember

- An agent learns by trial and error, from rewards and penalties that follow its own actions, with no labelled data. Its goal is the largest total over a series of decisions: games, robots, driving.
- A penalty is a negative reward, and getting nothing is zero. Rewards alone are enough if the wanted action earns more.
- A person writes the reward function, and the agent makes exactly that number large, so it has to score what is really wanted.
- A reward says how good a result was, not what the right action was.
- All three kinds of learning train on data; only supervised learning has supervision. Boosting and bagging are ensemble methods, not reinforcement learning.

## Test yourself

1. A program learns chess from a million positions, each labelled with the move a grandmaster played there. Is that reinforcement learning?
2. The car from the examples passes eight signals and breaks one of them. What is its total reward, and how much more would it have earned by following all eight?
3. A thermostat is to learn to keep a room at a set temperature, and is rewarded for each minute the room is at that temperature. Name the agent, the environment, the actions and the reward.
4. A cleaning robot is rewarded with +1 for each piece of dirt it picks up. What could it learn that its designer did not want?
5. A clustering method is given no answers at all. Does it train?
6. Draw the loop between the agent and the environment from memory. Label the two things that come back, and mark where the agent changes how it chooses.

> **Answers.**
>
> 1. No. Every position carries its right answer, so it is supervised learning. It would be reinforcement learning if the program played games and learned from winning and losing.
> 2. It follows seven and breaks one: $7 \times 20 - 100 = 40$. Following all eight earns $8 \times 20 = 160$, which is 120 more.
> 3. The agent is the thermostat's controller. The environment is the room, with its heater and the weather outside. The actions are switching the heater on and off. The reward is a number for each minute, positive when the room is at the set temperature.
> 4. It is scored on picking dirt up, and a clean room is not part of the score. Tipping dirt back out and picking it up again would earn a high total. A better reward would score how clean the room is.
> 5. Yes. It fits its clusters to the rows, and that is training. What it lacks is supervision: no right answers are given.
> 6. The action goes from the agent to the environment, which changes. What the agent now sees, and the reward (negative for a penalty), come back. The agent uses the reward to change how it chooses its next action.

## Figures

```html figure=rl-loop
<svg viewBox="0 0 300 246" role="img" aria-label="A loop between two boxes, the agent on the left and the environment on the right. Step 1: an arrow over the top carries the action from the agent to the environment. Step 2: the environment changes. Step 3: two arrows come back underneath, what the agent sees now, and the reward, a number that is positive or negative. Step 4, inside the agent box: it adjusts how it chooses.">
  <style>.rl-loop-head { fill: var(--accent); } .fig-text.rl-loop-reward { fill: var(--accent); }</style>
  <defs><marker id="rl-loop-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rl-loop-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-loop-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Step 1: the action goes from the agent to the environment, over the top. -->
  <text class="fig-text" x="150" y="28" text-anchor="middle">1 action</text>
  <path class="fig-line" d="M60 72 V40 H240 V72" marker-end="url(#rl-loop-arrow)" data-to="rl-loop-env"/>
  <rect class="fig-box" x="8" y="72" width="104" height="64" rx="4" id="rl-loop-agent"/>
  <text class="fig-text" x="60" y="94" text-anchor="middle">Agent</text>
  <text class="fig-note" x="60" y="112" text-anchor="middle">4 adjusts how</text>
  <text class="fig-note" x="60" y="126" text-anchor="middle">it chooses</text>
  <rect class="fig-box" x="188" y="72" width="104" height="64" rx="4" id="rl-loop-env"/>
  <text class="fig-text" x="240" y="94" text-anchor="middle">Environment</text>
  <text class="fig-note" x="240" y="112" text-anchor="middle">2 changes</text>
  <!-- Step 3: two things come back, underneath. -->
  <text class="fig-note" x="150" y="157" text-anchor="middle">3 what it sees now</text>
  <path class="fig-line" d="M220 136 V166 H80 V136" marker-end="url(#rl-loop-arrow)" data-to="rl-loop-agent"/>
  <path class="fig-line fig-focus" d="M272 136 V202 H28 V136" marker-end="url(#rl-loop-back)" data-to="rl-loop-agent"/>
  <text class="fig-text rl-loop-reward" x="150" y="222" text-anchor="middle">3 reward</text>
  <text class="fig-note" x="150" y="236" text-anchor="middle">a number, + or -</text>
</svg>
```
```html figure=rl-drives
<svg viewBox="0 0 300 148" role="img" aria-label="Two rows of five signals. Drive A: plus 20 at every signal; the total so far goes 20, 40, 60, 80, 100, and the total is 100. Drive B: plus 20, plus 20, then minus 100 at signal 3, where the car ran a red light, then plus 20, plus 20; the total so far goes 20, 40, minus 60, minus 40, minus 20, and the total is minus 20.">
  <style>.rl-drives-pen { stroke: var(--accent); } .fig-text.rl-drives-num, .fig-note.rl-drives-num { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">signal</text>
  <text class="fig-note" x="81" y="18" text-anchor="middle">1</text>
  <text class="fig-note" x="119" y="18" text-anchor="middle">2</text>
  <text class="fig-note" x="157" y="18" text-anchor="middle">3</text>
  <text class="fig-note" x="195" y="18" text-anchor="middle">4</text>
  <text class="fig-note" x="233" y="18" text-anchor="middle">5</text>
  <text class="fig-note" x="274" y="18" text-anchor="middle">total</text>
  <!-- drive A: the reward at each signal, and the running total under it. -->
  <text class="fig-text" x="8" y="43">drive A</text>
  <rect class="fig-box" x="64" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="81" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="102" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="119" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="140" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="157" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="178" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="195" y="43" text-anchor="middle">+20</text>
  <rect class="fig-box" x="216" y="28" width="34" height="22" rx="3"/>
  <text class="fig-text" x="233" y="43" text-anchor="middle">+20</text>
  <text class="fig-note" x="81" y="64" text-anchor="middle">20</text>
  <text class="fig-note" x="119" y="64" text-anchor="middle">40</text>
  <text class="fig-note" x="157" y="64" text-anchor="middle">60</text>
  <text class="fig-note" x="195" y="64" text-anchor="middle">80</text>
  <text class="fig-note" x="233" y="64" text-anchor="middle">100</text>
  <text class="fig-note" x="8" y="64">so far</text>
  <rect class="fig-box" x="256" y="28" width="36" height="22" rx="3"/>
  <text class="fig-text" x="274" y="43" text-anchor="middle">100</text>
  <!-- drive B: the reward at each signal, and the running total under it. -->
  <text class="fig-text" x="8" y="99">drive B</text>
  <rect class="fig-box" x="64" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="81" y="99" text-anchor="middle">+20</text>
  <rect class="fig-box" x="102" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="119" y="99" text-anchor="middle">+20</text>
  <rect class="fig-box rl-drives-pen" x="140" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text rl-drives-num" x="157" y="99" text-anchor="middle">-100</text>
  <rect class="fig-box" x="178" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="195" y="99" text-anchor="middle">+20</text>
  <rect class="fig-box" x="216" y="84" width="34" height="22" rx="3"/>
  <text class="fig-text" x="233" y="99" text-anchor="middle">+20</text>
  <text class="fig-note" x="81" y="120" text-anchor="middle">20</text>
  <text class="fig-note" x="119" y="120" text-anchor="middle">40</text>
  <text class="fig-note rl-drives-num" x="157" y="120" text-anchor="middle">-60</text>
  <text class="fig-note" x="195" y="120" text-anchor="middle">-40</text>
  <text class="fig-note" x="233" y="120" text-anchor="middle">-20</text>
  <text class="fig-note" x="8" y="120">so far</text>
  <rect class="fig-box" x="256" y="84" width="36" height="22" rx="3"/>
  <text class="fig-text" x="274" y="99" text-anchor="middle">-20</text>
  <text class="fig-note" x="157" y="138" text-anchor="middle">ran a red light</text>
</svg>
```
```html figure=rl-two-ways
<svg viewBox="0 0 300 178" role="img" aria-label="Two rows, both at a red light. From recordings, supervised: a camera image of a red light, with an arrow to what the driver did, the driver stops, which is the right answer. By driving, reinforcement: the car runs the red light, with an arrow to minus 100, a score with no answer.">
  <style>.fig-text.rl-two-ways-given { fill: var(--accent); }</style>
  <defs><marker id="rl-two-ways-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- from recordings: what the learner is given. -->
  <text class="fig-text" x="8" y="18">from recordings</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">supervised</text>
  <rect class="fig-box" x="8" y="28" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72" y="48" text-anchor="middle">image: red light</text>
  <path class="fig-line" d="M136 44 H172" marker-end="url(#rl-two-ways-arrow)" data-to="rl-two-ways-ans"/>
  <rect class="fig-box fig-focus" x="172" y="28" width="120" height="32" rx="4" id="rl-two-ways-ans"/>
  <text class="fig-text rl-two-ways-given" x="232" y="48" text-anchor="middle">driver stops</text>
  <text class="fig-note" x="232" y="76" text-anchor="middle">the right answer</text>
  <!-- by driving: what the learner is given. -->
  <text class="fig-text" x="8" y="110">by driving</text>
  <text class="fig-note" x="292" y="110" text-anchor="end">reinforcement</text>
  <rect class="fig-box" x="8" y="120" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72" y="140" text-anchor="middle">runs a red light</text>
  <path class="fig-line" d="M136 136 H172" marker-end="url(#rl-two-ways-arrow)" data-to="rl-two-ways-score"/>
  <rect class="fig-box fig-focus" x="172" y="120" width="120" height="32" rx="4" id="rl-two-ways-score"/>
  <text class="fig-text rl-two-ways-given" x="232" y="140" text-anchor="middle">-100</text>
  <text class="fig-note" x="232" y="168" text-anchor="middle">a score, no answer</text>
</svg>
```
```html figure=rl-robot
<svg viewBox="0 0 300 140" role="img" aria-label="Two rows, each with fire on the left, the robot in the middle and water on the right. Try 1: an arrow takes the robot into the fire, a guess, for minus 50. Try 2: the fire is avoided and an arrow takes the robot to the water, for plus 50.">
  <style>.rl-robot-head { fill: var(--accent); } .fig-text.rl-robot-num { fill: var(--accent); }</style>
  <defs><marker id="rl-robot-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-robot-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Try 1. -->
  <text class="fig-note" x="8" y="31">try 1</text>
  <rect class="fig-box" x="56" y="12" width="64" height="30" rx="4" id="rl-robot-fire1"/>
  <text class="fig-note" x="88" y="31" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="148" y="12" width="56" height="30" rx="4"/>
  <text class="fig-text" x="176" y="31" text-anchor="middle">robot</text>
  <rect class="fig-box" x="232" y="12" width="60" height="30" rx="4" id="rl-robot-water1"/>
  <text class="fig-note" x="262" y="31" text-anchor="middle">water</text>
  <path class="fig-line fig-focus" d="M148 27 H120" marker-end="url(#rl-robot-arrow)" data-to="rl-robot-fire1"/>
  <text class="fig-text rl-robot-num" x="88" y="58" text-anchor="middle">-50</text>
  <text class="fig-note" x="176" y="58" text-anchor="middle">a guess</text>
  <!-- Try 2. -->
  <text class="fig-note" x="8" y="103">try 2</text>
  <rect class="fig-box" x="56" y="84" width="64" height="30" rx="4" id="rl-robot-fire2"/>
  <text class="fig-note" x="88" y="103" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="148" y="84" width="56" height="30" rx="4"/>
  <text class="fig-text" x="176" y="103" text-anchor="middle">robot</text>
  <rect class="fig-box" x="232" y="84" width="60" height="30" rx="4" id="rl-robot-water2"/>
  <text class="fig-note" x="262" y="103" text-anchor="middle">water</text>
  <path class="fig-line fig-focus" d="M204 99 H232" marker-end="url(#rl-robot-arrow)" data-to="rl-robot-water2"/>
  <text class="fig-text rl-robot-num" x="262" y="130" text-anchor="middle">+50</text>
  <text class="fig-note" x="88" y="130" text-anchor="middle">avoided</text>
</svg>
```
```html figure=rl-choices
<svg viewBox="0 0 300 136" role="img" aria-label="Two rows of small upright boxes, one box per place to go, drawn at the same size. Two choices: the first box is filled, tried for minus 50; one ruled out, one left. Twenty choices: the first box is filled, tried for minus 50; one ruled out, nineteen left.">
  <style>.rl-choices-tried { fill: var(--accent); } .rl-choices-cell { fill: none; stroke: var(--muted); } .fig-text.rl-choices-num { fill: var(--accent); }</style>
  <!-- two choices: the first was tried and scored -50. -->
  <text class="fig-text" x="8" y="16">two choices</text>
  <g data-count="2">
    <rect class="rl-choices-tried" x="8" y="26" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="22.42" y="26" width="10" height="16" rx="2" data-item=""/>
  </g>
  <text class="fig-text rl-choices-num" x="8" y="58">-50</text>
  <text class="fig-note" x="292" y="58" text-anchor="end">1 ruled out, 1 left</text>
  <!-- twenty choices: the first was tried and scored -50. -->
  <text class="fig-text" x="8" y="84">twenty choices</text>
  <g data-count="20">
    <rect class="rl-choices-tried" x="8" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="22.42" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="36.84" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="51.26" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="65.68" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="80.11" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="94.53" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="108.95" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="123.37" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="137.79" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="152.21" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="166.63" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="181.05" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="195.47" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="209.89" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="224.32" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="238.74" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="253.16" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="267.58" y="94" width="10" height="16" rx="2" data-item=""/>
    <rect class="rl-choices-cell" x="282" y="94" width="10" height="16" rx="2" data-item=""/>
  </g>
  <text class="fig-text rl-choices-num" x="8" y="126">-50</text>
  <text class="fig-note" x="292" y="126" text-anchor="end">1 ruled out, 19 left</text>
</svg>
```
```html figure=rl-who-writes
<svg viewBox="0 0 300 218" role="img" aria-label="Two columns. Ordinary code: a person writes the behaviour, if red, stop, and an arrow leads to the computer running it. Reinforcement: a person writes the score, plus 20 or minus 100; an arrow leads to the agent trying moves and getting scores, and another arrow to the behaviour, found.">
  <style>.fig-text.rl-who-writes-score { fill: var(--accent); }</style>
  <defs><marker id="rl-who-writes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="76" y="16" text-anchor="middle">ordinary code</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">reinforcement</text>
  <!-- What the person writes: the first box in each column. -->
  <rect class="fig-box" x="8" y="26" width="136" height="58" rx="4"/>
  <text class="fig-note" x="76" y="44" text-anchor="middle">a person writes</text>
  <text class="fig-text" x="76" y="60" text-anchor="middle">the behaviour</text>
  <text class="fig-note" x="76" y="75" text-anchor="middle">if red, stop</text>
  <rect class="fig-box fig-focus" x="156" y="26" width="136" height="58" rx="4"/>
  <text class="fig-note" x="224" y="44" text-anchor="middle">a person writes</text>
  <text class="fig-text rl-who-writes-score" x="224" y="60" text-anchor="middle">the score</text>
  <text class="fig-note" x="224" y="75" text-anchor="middle">+20 or -100</text>
  <path class="fig-line" d="M76 84 V108" marker-end="url(#rl-who-writes-arrow)" data-to="rl-who-writes-run"/>
  <rect class="fig-box" x="8" y="108" width="136" height="32" rx="4" id="rl-who-writes-run"/>
  <text class="fig-note" x="76" y="128" text-anchor="middle">computer runs it</text>
  <path class="fig-line" d="M224 84 V108" marker-end="url(#rl-who-writes-arrow)" data-to="rl-who-writes-try"/>
  <rect class="fig-box" x="156" y="108" width="136" height="46" rx="4" id="rl-who-writes-try"/>
  <text class="fig-note" x="224" y="127" text-anchor="middle">agent tries moves</text>
  <text class="fig-note" x="224" y="142" text-anchor="middle">and gets scores</text>
  <path class="fig-line" d="M224 154 V178" marker-end="url(#rl-who-writes-arrow)" data-to="rl-who-writes-found"/>
  <rect class="fig-box" x="156" y="178" width="136" height="32" rx="4" id="rl-who-writes-found"/>
  <text class="fig-note" x="224" y="198" text-anchor="middle">behaviour found</text>
</svg>
```
```html figure=rl-route
<svg viewBox="0 0 300 184" role="img" aria-label="A map. A road runs from start to the destination past three signals: plus 60 in all, then the car arrives. Above the road is a block, a loop of road with four signals, which the car can turn off to before the first road signal: plus 80 every lap, so the total keeps growing, and it never arrives.">
  <style>.rl-route-signal { fill: var(--fg); } .fig-text.rl-route-lap { fill: var(--accent); }</style>
  <rect class="fig-box" x="8" y="136" width="48" height="24" rx="4"/>
  <text class="fig-note" x="32" y="152" text-anchor="middle">start</text>
  <rect class="fig-box" x="204" y="136" width="88" height="24" rx="4"/>
  <text class="fig-note" x="248" y="152" text-anchor="middle">destination</text>
  <!-- The road to the destination, with three signals: +60 in all. -->
  <path class="fig-line" d="M56 148 H204"/>
  <!-- The block, with four signals: +80 a lap. The car turns off to it before any road signal. -->
  <path class="fig-line fig-focus" d="M72 148 V100 M40 32 H140 V100 H40 Z"/>
  <g data-count="7">
    <rect class="rl-route-signal" x="98" y="142" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="138" y="142" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="178" y="142" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="88" y="26" width="4" height="12" data-item=""/>
    <rect class="rl-route-signal" x="134" y="64" width="12" height="4" data-item=""/>
    <rect class="rl-route-signal" x="34" y="64" width="12" height="4" data-item=""/>
    <rect class="rl-route-signal" x="108" y="94" width="4" height="12" data-item=""/>
  </g>
  <text class="fig-note" x="180" y="132" text-anchor="middle">signal</text>
  <text class="fig-text rl-route-lap" x="154" y="54">+80 every lap</text>
  <text class="fig-note" x="154" y="70">total keeps growing</text>
  <text class="fig-note" x="154" y="86">never arrives</text>
  <text class="fig-note" x="130" y="176" text-anchor="middle">+60 in all, then it arrives</text>
</svg>
```
```html figure=rl-rlhf
<svg viewBox="0 0 300 206" role="img" aria-label="Two columns. People write: a question with its answer, and an arrow, the right answers, leads to supervised learning. People rank: the ranked answers train a preference model, and an arrow, rewards, leads from it to reinforcement learning.">
  <style>.rl-rlhf-head { fill: var(--accent); } .fig-text.rl-rlhf-reward { fill: var(--accent); }</style>
  <defs><marker id="rl-rlhf-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rl-rlhf-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="rl-rlhf-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="76" y="16" text-anchor="middle">people write</text>
  <text class="fig-note" x="224" y="16" text-anchor="middle">people rank</text>
  <rect class="fig-box" x="8" y="26" width="136" height="28" rx="4"/>
  <text class="fig-note" x="76" y="44" text-anchor="middle">question + answer</text>
  <rect class="fig-box" x="156" y="26" width="136" height="28" rx="4"/>
  <text class="fig-note" x="224" y="44" text-anchor="middle">ranked answers</text>
  <!-- Written answers are right answers, for supervised learning. -->
  <path class="fig-line" d="M76 54 V170" marker-end="url(#rl-rlhf-arrow)" data-to="rl-rlhf-sup"/>
  <text class="fig-note" x="84" y="108">the right</text>
  <text class="fig-note" x="84" y="122">answers</text>
  <rect class="fig-box" x="8" y="170" width="136" height="28" rx="4" id="rl-rlhf-sup"/>
  <text class="fig-text" x="76" y="188" text-anchor="middle">supervised</text>
  <!-- Rankings train a preference model, which gives the rewards. -->
  <path class="fig-line" d="M224 54 V98" marker-end="url(#rl-rlhf-arrow)" data-to="rl-rlhf-pref"/>
  <text class="fig-note" x="232" y="80">train</text>
  <rect class="fig-box" x="156" y="98" width="136" height="28" rx="4" id="rl-rlhf-pref"/>
  <text class="fig-note" x="224" y="116" text-anchor="middle">preference model</text>
  <path class="fig-line fig-focus" d="M224 126 V170" marker-end="url(#rl-rlhf-back)" data-to="rl-rlhf-rl"/>
  <text class="fig-text rl-rlhf-reward" x="232" y="152">rewards</text>
  <rect class="fig-box" x="156" y="170" width="136" height="28" rx="4" id="rl-rlhf-rl"/>
  <text class="fig-text" x="224" y="188" text-anchor="middle">reinforcement</text>
</svg>
```
```html figure=rl-ensemble
<svg viewBox="0 0 300 222" role="img" aria-label="Two panels. Bagging: arrows from the training data to three models side by side, each trained on a random sample, and arrows from the three models to a vote. Boosting: model 1, model 2 and model 3 in a row, joined by arrows, each trained on the earlier ones' mistakes, and an arrow from each model down to a weighted vote.">
  <defs><marker id="rl-ensemble-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <!-- Bagging: models side by side, each on its own random sample, then a vote. -->
  <text class="fig-text" x="8" y="16">bagging</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">each on a random sample</text>
  <rect class="fig-box" x="8" y="24" width="72" height="80" rx="4" id="rl-ensemble-data"/>
  <text class="fig-note" x="44" y="61" text-anchor="middle">training</text>
  <text class="fig-note" x="44" y="75" text-anchor="middle">data</text>
  <rect class="fig-box" x="124" y="24" width="60" height="20" rx="4" id="rl-ensemble-m1"/>
  <text class="fig-note" x="154" y="38" text-anchor="middle">model</text>
  <path class="fig-line" d="M80 34 H124" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-m1"/>
  <path class="fig-line" d="M184 34 H228" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-vote"/>
  <rect class="fig-box" x="124" y="54" width="60" height="20" rx="4" id="rl-ensemble-m2"/>
  <text class="fig-note" x="154" y="68" text-anchor="middle">model</text>
  <path class="fig-line" d="M80 64 H124" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-m2"/>
  <path class="fig-line" d="M184 64 H228" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-vote"/>
  <rect class="fig-box" x="124" y="84" width="60" height="20" rx="4" id="rl-ensemble-m3"/>
  <text class="fig-note" x="154" y="98" text-anchor="middle">model</text>
  <path class="fig-line" d="M80 94 H124" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-m3"/>
  <path class="fig-line" d="M184 94 H228" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-vote"/>
  <rect class="fig-box" x="228" y="24" width="64" height="80" rx="4" id="rl-ensemble-vote"/>
  <text class="fig-text" x="260" y="68" text-anchor="middle">vote</text>
  <!-- Boosting: models one after another, then all of them combined. -->
  <text class="fig-text" x="8" y="132">boosting</text>
  <text class="fig-note" x="292" y="132" text-anchor="end">each on earlier mistakes</text>
  <rect class="fig-box" x="8" y="142" width="72" height="24" rx="4" id="rl-ensemble-b1"/>
  <text class="fig-note" x="44" y="158" text-anchor="middle">model 1</text>
  <path class="fig-line" d="M44 166 V190" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-wvote"/>
  <rect class="fig-box" x="114" y="142" width="72" height="24" rx="4" id="rl-ensemble-b2"/>
  <text class="fig-note" x="150" y="158" text-anchor="middle">model 2</text>
  <path class="fig-line" d="M80 154 H114" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-b2"/>
  <path class="fig-line" d="M150 166 V190" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-wvote"/>
  <rect class="fig-box" x="220" y="142" width="72" height="24" rx="4" id="rl-ensemble-b3"/>
  <text class="fig-note" x="256" y="158" text-anchor="middle">model 3</text>
  <path class="fig-line" d="M186 154 H220" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-b3"/>
  <path class="fig-line" d="M256 166 V190" marker-end="url(#rl-ensemble-arrow)" data-to="rl-ensemble-wvote"/>
  <rect class="fig-box" x="8" y="190" width="284" height="24" rx="4" id="rl-ensemble-wvote"/>
  <text class="fig-text" x="150" y="206" text-anchor="middle">weighted vote</text>
</svg>
```
