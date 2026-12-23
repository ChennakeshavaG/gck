---
title: "Reinforcement learning"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How an agent learns from rewards and penalties, with no right answers given."
---

A robot that should walk across a room presents a strange problem. Nobody can write down the exact sequence of motor commands that makes a good walk. But checking is easy: did it move forward without falling? **Reinforcement learning** is learning from checks like this, by trial and error. The learner tries something, sees the result, and keeps what works, the way a child learns to walk: tries, falls, tries again. Nobody gives it examples with the right answers. It suits a series of decisions that leads to a goal: playing a game, moving a robot, driving a car.

We first met this idea in [the three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/), with a lab rat in a cage that earns sugar water by running in its wheel when a light turns green. This post fills in the details.

## The agent and the environment

Two things are always present. The **agent** is the learner, the one that acts. The **environment** is everything the agent acts on and gets a response from. Both were introduced briefly in [the earlier post on the kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/).

They form a loop, and it repeats:

1. The agent takes an **action**.
2. The environment changes.
3. Two things come back: what the agent sees now, and the **reward**, a number that can be positive or negative.
4. The agent uses the reward to adjust how it chooses its next action. Then back to step 1.

```figure
rl-loop
The loop between agent and environment. In this post the accent colour marks what to look at, whether good or bad.
```

The agent is never told which action was right. It only receives the numbers that follow its own actions. The name "reinforcement" comes from this: a reward makes the behaviour that earned it more likely. It reinforces it.

If you have written a game loop, the shape is familiar: read where everything is, apply a move, draw the result. The difference is step 4, where the agent changes its own decision-making in response to the reward.

Two terms from other textbooks are worth knowing early. What the agent sees now is the **state** (or the observation, when it sees only part of the state). The agent's current way of choosing an action from its state is its **policy**. Step 4 of the loop is updating the policy.

## A car at traffic signals

Consider a self-driving car. The agent is the car. The environment is the road with its traffic signals. At each signal the car can do one of two things: go or stop.

The reward scheme a person has chosen: following a signal (stopping on red, going on green) earns +20. Breaking a signal earns $-100$. A negative reward is a **penalty**, as in [the three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/).

Before looking at the numbers, try to answer this: the car makes drive B, passing five signals. It follows all of them except the third, which is a red light it runs. What is the total reward for drive B?

```figure
rl-drives
Two drives past five signals. Drive A follows every signal. Drive B runs a red light at signal three.
```

Drive A follows all five signals. Each earns +20, so the running total climbs steadily: 20, 40, 60, 80, 100.

Drive B follows signals 1 and 2 (+20 each, running total 40), then runs the red light at signal 3 ($-100$, dropping the running total from 40 to $-60$), then follows signals 4 and 5 (+20 each). The total:

$$
20 + 20 - 100 + 20 + 20 = -20
$$

In general, with $n$ actions:

$$
\text{total reward} =
  r_1 + r_2 + \cdots + r_n
$$

where $r_1$ is the reward after the first action and $r_n$ is the reward after the last. The **goal** of the agent, introduced in [the three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/), is to make this total as large as possible over all its actions. A penalty lowers the total, so drive A (total 100) is better than drive B (total $-20$).

### Why the penalty is so large

As long as signals are all that is scored, following always beats breaking, even if the penalty were only $-1$ instead of $-100$ (because +20 is more than $-1$). The penalty is set to $-100$ for a reason: in a real system, the reward might also pay for something else, such as arriving quickly. Running a red light could save time and earn points for speed. A penalty of $-100$ is chosen larger than any such gain, so running a light never pays.

A person chose both numbers, the +20 and the $-100$. The agent itself has no sense of what matters. It makes exactly the number it receives as large as it can.

### Two ways to learn the same task

The same task, stopping at a red light, can be learned another way: from recordings of a person driving. Camera images paired with what the driver did give the system labelled examples, one right answer per image. That is supervised learning, and [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) has an example of a car that learns this way.

```figure
rl-two-ways
The same red light, learned two ways. From recordings: a labelled example with the right answer. By driving: only a score.
```

From recordings, the learner gets an image of a red light and the fact that the driver stopped. That is a right answer: supervised. By driving, the car runs the red light and gets $-100$. That is a score with no answer: reinforcement.

The kind of learning depends on what the learner is given, not on the task itself.

## A dog, and rewards with no penalty

A dog learning to fetch is an agent. The yard, the ball, and the trainer who throws it are the environment. When the dog brings the ball back, it gets a bone. When it does not, it gets nothing: a reward of zero. Zero is not a penalty. A penalty is a negative number. Getting nothing is simply zero.

Over many throws, fetching earns the most bones, so that is what the dog learns. Rewards alone are enough, on one condition: the wanted action must earn more than the others. The agent learns from the difference between actions. Fetching earns more than not fetching, so it wins.

Compare this with the car (which has a penalty of $-100$) and with the robot below (which has a penalty of $-50$). The dog has no penalty at all, and learning still works.

A robot dog learning to walk works the same way: a small reward for each movement that keeps it upright and carries it forward, a penalty for each fall. Over many tries, it keeps the movements that earn rewards.

## A robot between fire and water

A room has fire on one side and a bucket of water on the other. The robot's task is to reach the water. Reaching the water earns +50, and walking into the fire costs $-50$. The robot knows nothing about either side, so its first choice is a guess.

Before looking at the figure, consider: what can a first try into the fire teach the robot?

```figure
rl-robot
Two tries. The robot guesses and walks into the fire, scoring minus 50. On the second try it avoids the fire and reaches the water, scoring plus 50.
```

Try 1: the robot guesses and walks into the fire. It receives $-50$. Try 2: it avoids the fire and reaches the water. It receives +50. From then on it goes to the water.

Two tries were enough only because there were two places to go, each always giving the same reward. Nobody told the robot that fire is dangerous or that water is the target. It learned both from the rewards alone.

### Three examples side by side

| Part | In each example |
| --- | --- |
| Environment | Car: road, signals<br>Dog: yard, ball, trainer<br>Robot: room, fire, water |
| Actions | Car: go or stop<br>Dog: fetch or not<br>Robot: go to fire or water |
| Reward | Car: +20 a signal followed<br>Dog: a bone<br>Robot: +50 at the water |
| Penalty | Car: -100 a signal broken<br>Dog: none (no bone is zero)<br>Robot: -50 at the fire |
| Goal | Car: most points over a drive<br>Dog: most bones<br>Robot: most points |

In all three, each choice is scored on its own, straight after it is made, and the goal is the total over the whole series. That makes them easy.

Harder problems look different. In a game or a walk, an early move changes what the agent can do later. The reward may come only at the end, when a game is won or lost. This is [delayed feedback](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/): the agent has to work out which earlier moves earned the reward. How it does that comes later in this subject.

Reinforcement learning is meant for such problems: decisions one after another, towards a goal measured over the whole sequence.

## What a penalty tells the agent

One penalty was enough when there were two places to go. What would one penalty tell the robot if the room had twenty places instead of two?

```figure
rl-choices
With two choices, one penalty rules out one place and leaves exactly one. With twenty choices, one penalty rules out one place and leaves nineteen still untried.
```

With two places, one ruled out leaves one, which must be the water. With twenty, one ruled out leaves nineteen still untried. Each place always gives the same reward, so the agent knows one place to avoid, but it still has to explore the other nineteen. A single penalty gets less informative as the number of choices grows.

This is a key difference between reinforcement learning and [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). A reward says how good a result was. It does not say what the right action would have been. Supervised feedback gives that.

## Who decides the reward

A person. With the dog, the trainer decides when to hand out a bone. In a program, whoever builds the system writes a **reward function**: code that looks at what happened after each action and returns a number. In a game, the game's own score often serves.

The reward function runs on what the environment reports, so the number reaches the agent from the environment (step 3 of the loop).

```figure
rl-who-writes
Ordinary code and reinforcement compared. With ordinary code, a person writes the behaviour. With reinforcement, a person writes only the score, and the agent finds the behaviour.
```

Here is the reward function for the traffic-signal car, in full:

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

When the behaviour is easy to describe, as at a traffic signal, [writing it by hand is simpler and exact](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). The car example only shows the parts of reinforcement learning. Reinforcement learning usually needs a great many tries. It is worth them when the behaviour is hard to write but a result is easy to score: a walk, a board game.

### Writing the reward is one of the hard parts

The agent makes exactly the number in its reward as large as it can, whatever the person meant by it. If the reward does not match the real goal, the agent will learn something the designer did not intend.

Suppose the car can now also choose its route, still rewarded only for each signal it follows. Which route earns the most?

```figure
rl-route
A straight road to the destination with three signals, and a loop with four signals that the car can circle forever.
```

The straight road has 3 signals: $3 \times 20 = 60$ in all, then the car arrives and earns no more. The loop has 4 signals: $4 \times 20 = 80$ every lap, and the car never arrives, so the total keeps growing. The car learns to circle the loop forever, because nothing limits the number of laps, and nothing scores arriving or saving time.

A real car's reward would also score reaching the destination, safety, and time taken. Writing a reward that scores what is really wanted is one of the hard parts of reinforcement learning. Later in this subject: how an agent turns rewards into better choices, and how rewards are designed in practice.

### People paid to teach AI models

Many jobs described as "teaching" or "training" AI models involve work on **large language models**: models trained on very large amounts of text to produce text, such as those behind chatbots. Is that work reinforcement learning? Partly. There are two kinds of work.

```figure
rl-rlhf
Two paths. People write good answers, giving supervised data. People rank answers from the model, training a preference model whose predictions become rewards for reinforcement learning.
```

On one side, people write good answers to sample questions. Each question then has its right answer. That is [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

On the other side, people rank several answers the model gave to one question. The rankings train a second model, the preference model, to predict which answers people prefer. Its predictions are the rewards. This is **reinforcement learning from human feedback** (RLHF).

Either way, people decide what counts as a good answer.

## How it differs from supervised and unsupervised learning

The difference between the three kinds comes down to what the learner is given and what its goal is.

[Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): a table of examples with right answers in a label column. The goal is to predict the right answer for new rows. [Regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) when the answer is a number, [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) when it is a category.

[Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): a table with no answers. The goal is to find structure, such as groups of similar rows ([clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)).

Reinforcement learning: usually no table prepared in advance. The agent makes its own experience by acting. The only feedback is a reward or penalty. The goal is the largest total reward.

All three train on data. In supervised learning, a model is fitted to labelled rows. In clustering, clusters are fitted to unlabelled rows, and that is its training. An agent trains as it acts: its choices improve as rewards come in. Of these three, only supervised learning has supervision, meaning a right answer for each example, supplied with the data.

### Ensemble methods are a different idea

**Ensemble methods** combine many models into one. **Bagging** and **boosting** are two. They are not reinforcement learning: there is no agent, and there are no rewards.

```figure
rl-ensemble
Bagging trains models side by side, each on a random sample, then takes a vote. Boosting trains models one after another, each concentrating on earlier mistakes, then combines them in a weighted vote.
```

In bagging, each model is trained on its own random sample of the training data, and their answers are combined in a vote. In boosting, the models are trained one after another, each concentrating on what the earlier ones got wrong, and they are combined in a weighted vote. The votes are for classification. When the answer is a number, bagging takes the average and boosting takes a weighted sum.

A **random forest** is bagging over decision trees. A decision tree is a learned chain of yes-or-no questions. In a random forest, at each split (the point where a tree asks a question), only a random choice of the features is considered.

Both bagging and boosting are usually used for [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). They come later in this subject.

## The kinds of learning side by side

Here are the kinds sorted by the target (the answer column, or label) and by the task that results. In regression the target is a number, and in classification a category. Clustering puts rows into groups, close together within a group and far apart between groups. **Association** finds rules such as "people who buy bread tend to buy butter"; two well-known algorithms are Apriori and FP-growth. [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/) sits between supervised and unsupervised: only some rows have labels (or, in one row of the table, there are only hints), and it is covered in [the next post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/). **Control** means choosing actions one after another to steer something towards a goal.

| Kind, and its target | Task, with an example |
| --- | --- |
| Supervised: a number | Regression: predicting the price of a house |
| Supervised: a category | Classification: telling from a scan whether a tumour is present |
| Unsupervised: none | Clustering: grouping customers into segments |
| Unsupervised: none | Association: finding items often bought together |
| Semi-supervised: a category, known for only some rows | Classification: sorting documents by topic |
| Semi-supervised: none, but a few hints about which rows go together | Clustering: finding the lanes of a road from cars' GPS positions |
| Reinforcement: none, rewards instead | Control: driverless cars |
| Reinforcement: none, rewards instead | Choosing actions: choosing which offer to show each customer |

In the lanes row, the hint is that two positions recorded one after another by the same car are usually in the same lane. Choosing an offer is one decision, scored at once, so its task is listed as choosing actions. It is still reinforcement learning when the system learns only from the scores of its own choices.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $r_1$ | "r one": the reward after the first action |
| $r_n$ | "r n": the reward after the last action |
| $n$ | "n": the number of actions |

## What to remember

- An agent learns by trial and error, from rewards and penalties that follow its own actions, with no labelled data. The goal is the largest total reward over a series of decisions. Games, robots, and driving are typical uses.
- A penalty is a negative reward. Getting nothing is zero, not a penalty. Rewards alone are enough when the wanted action earns more than the others.
- A person writes the reward function. The agent makes exactly that number large, so it must score what is really wanted.
- A reward says how good a result was, not what the right action was.
- All three kinds of learning train on data. Only supervised learning has supervision. Boosting and bagging are ensemble methods, not reinforcement learning.

## Test yourself

1. A program learns chess from a million positions, each labelled with the move a grandmaster played there. Is this reinforcement learning?

2. The car passes eight signals and breaks one. What is the total reward? How much more would it earn by following all eight?

3. A thermostat is to learn to keep a room at a set temperature, rewarded for each minute the room is at it. What are the agent, the environment, the actions, and the reward?

4. A cleaning robot gets +1 for each piece of dirt it picks up. What could it learn that its designer did not want?

5. A clustering method is given no answers. Does it train?

6. Draw from memory the loop between agent and environment. Label the two things that come back, and mark where the agent changes how it chooses.

> **Answers.**
>
> 1. No. Every position carries its right answer (the grandmaster's move): this is supervised learning. It would be reinforcement learning if the program played games and learned from winning and losing.
>
> 2. Seven signals followed and one broken: $7 \times 20 - 100 = 40$. All eight followed: $8 \times 20 = 160$. That is 120 more.
>
> 3. Agent: the thermostat's controller. Environment: the room, its heater, and the weather outside. Actions: heater on, heater off. Reward: a number each minute, positive when the room is at the set temperature.
>
> 4. Tipping dirt out and picking it up again, earning a high total. Picking up dirt is scored, but a clean room is not. A better reward would score how clean the room is.
>
> 5. Yes. It fits its clusters to the rows, and that is training. What it lacks is supervision: no right answers are given.
>
> 6. An arrow carries the action from the agent to the environment, which changes. Back come two things: what the agent now sees, and the reward (negative for a penalty). Inside the agent, it uses the reward to change how it chooses its next action.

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
