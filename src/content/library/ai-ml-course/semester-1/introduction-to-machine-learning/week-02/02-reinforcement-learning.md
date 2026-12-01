---
title: "[Draft] Reinforcement learning"
date: 2026-10-31
description: "In reinforcement learning a system learns by trial and error, from rewards and penalties that follow its own actions, instead of from examples with answers. A person decides what earns a reward, and the system learns to make the total as large as it can."
---

Reinforcement learning is the kind of machine learning in which a system learns by trial and error. It tries an action, receives a reward when the result is good or a penalty when it is bad, and over many tries does more of what earned rewards. Nobody gives it examples with the right answers attached. It is used for problems in which a series of decisions leads to a goal, such as playing a game, moving a robot or driving a car. A first look at it, beside supervised and unsupervised learning, is in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/).

## Learning from rewards and penalties

A reinforcement learning system learns step by step, the way a child learns to walk: it tries, fails, tries again, and keeps what works. These terms from [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) describe the setting:

- The agent is the learner: the system that chooses and takes actions.
- The environment is everything the agent acts on, and it is what responds to each action.
- An action is one thing the agent can do.
- A reward is a positive number the agent receives after an action whose result was good. A penalty is a negative number, for a result that was bad.
- The goal is to make the total reward over all the agent's actions as large as possible.

The total reward is a plain sum:

$$
\text{total reward} = r_1 + r_2 + \cdots + r_n
$$

Here $r_1$ is the reward received after the first action, $r_2$ the reward after the second, and so on up to $r_n$ after the last, where $n$ is the number of actions. A penalty is counted as a negative reward, so it lowers the total.

As [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) explains, the name comes from what a reward does: it reinforces the behaviour that earned it.

The agent and the environment take turns in a loop.

```figure
rl-loop
The agent acts on the environment. The environment responds with what the agent now sees and a reward or penalty, and the agent chooses its next action.
```

The agent chooses an action and takes it. The environment changes as a result, and sends back two things: what the agent can now see, and a reward or a penalty for the result. The agent uses the reward to adjust how it chooses, and then chooses its next action. The loop repeats, action after action. It has the same shape as the update loop of a game or a canvas animation, which reads where everything is, applies a move and draws the result, frame after frame. The difference is that the agent also changes the way it picks its moves, using the rewards it has received.

The agent is never told which action was the right one. It learns only from the numbers that follow its own actions.

## Three examples

### A car at traffic signals

A self-driving car is the agent, and the road with its traffic signals is the environment. At each signal the car has two actions: go or stop. The behaviour it should learn is to go on green and stop on red. Each time it follows the signal it receives a reward of +20, and each time it does not it receives a penalty of -100.

Take two drives past the same five signals. On drive A the car follows all five. On drive B it follows four and runs the third, a red light:

$$
\begin{aligned}
\text{drive A:}\quad 20 + 20 + 20 + 20 + 20 &= 100 \\
\text{drive B:}\quad 20 + 20 - 100 + 20 + 20 &= -20
\end{aligned}
$$

Drive A has the larger total, so it is the better drive. With this reward, following a signal always earns more than breaking it, whatever the size of the penalty. The penalty is made large for the case where the reward also pays for something else, such as arriving quickly. Running a red light might then save time and earn points, and a penalty of -100 makes sure that no such gain makes up for it. A person chose both numbers.

> **Two ways to learn driving.** A driving system can also learn from recordings of a person driving: camera images, each paired with what the driver did with the steering wheel, as in the driving example of [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). Every image then carries its right answer, so that is supervised learning. The car at the signals learns another way: it drives, and is scored on what happens. The same task can be set up as either kind of learning. The kind depends on what the learner is given.

### A dog fetching a ball

A dog being taught to fetch is the agent. The environment is the yard, the ball and the trainer who throws it. The action that is wanted is bringing the ball back. When the dog brings it back it gets a bone, which is its reward. When it does not, it gets nothing, which is a reward of zero. The dog's goal is as many bones as possible, and over many throws it learns that fetching is the way to get them.

The dog example has no penalty, because a penalty is a negative reward and getting nothing is a reward of zero. Rewards alone are enough, because what the agent learns from is the difference between actions: fetching earns more than not fetching. The other two examples have penalties: -100 for the car that breaks a signal, and -50 for the robot that reaches the fire.

The same idea is used to teach a robot dog to move its legs. Each movement that keeps it upright and carries it forward earns a small reward, and each fall costs a penalty. Over many tries the robot keeps the movements that earn rewards and drops the others. Writing the motor commands of a good walk by hand is very hard, but it is easy to check whether the robot moved forward without falling, and that check is all the reward needs.

### A robot between fire and water

A robot stands in a room with a fire on one side and a bucket of water on the other. Its task is to reach the water. Reaching the fire costs it 50 points, and reaching the water earns it 50 points.

```figure
rl-robot
The robot's first try takes it into the fire, for a penalty of 50 points. On the next try it avoids the fire and reaches the water, for a reward of 50.
```

At the start the robot knows nothing about either side, so its first choice is a guess. In the figure it guesses wrong: it walks into the fire and receives -50. From that penalty it learns to avoid the fire, so on the next try it goes the other way, reaches the water and receives +50. From then on it goes to the water. Nobody told the robot that fire is dangerous or that the water is the target. It learned both from the rewards.

The three examples have the same parts:

| | Car | Dog | Robot |
| --- | --- | --- | --- |
| Agent | The car | The dog | The robot |
| Environment | The road and its signals | The yard, the ball and the trainer | The room with the fire and the water |
| Actions | Go or stop at each signal | Fetch the ball or not | Move towards the fire or the water |
| Reward | +20 for following a signal | A bone | +50 for reaching the water |
| Penalty | -100 for breaking one | None (no bone is a reward of zero) | -50 for reaching the fire |
| Goal | The most points over a drive | The most bones | The most points |

In each example the agent makes a series of decisions, and its goal is the total over the whole series. In these three examples each choice is scored on its own, straight after it is made: a signal followed, a ball fetched, a move towards the water. In a game or a walk it is harder. An early move changes what the agent can do later, and the reward may come only at the end, as with a game won or lost (see [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)). Reinforcement learning is meant for problems of this kind: decisions made one after another towards a goal that lies over the whole sequence, as in game playing and robotics.

## Who decides the reward

The reward comes from a person. With the dog, the trainer decides when to hand out a bone. In a program, whoever builds the system writes a **reward function**: a piece of code that looks at what happened after each action and returns a number. In a game the reward is often the game's own score. For the car at the signals it could be this:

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

In ordinary programming, a person writes the behaviour itself: "if the light is red, stop". In reinforcement learning, the person writes only how a result is scored, and the agent has to find the behaviour by trying moves and seeing which ones score well. When the behaviour is easy to write, as it is at a traffic signal, writing it by hand is simpler and exact, as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) says of the pass or fail rule. The car example is kept small to show the parts. Reinforcement learning needs a great many tries, and it is worth using when the behaviour is hard to write but a result is easy to score, as with the robot dog's walk or the moves of a board game.

The agent learns to make exactly this number large, whatever the person meant by it. Suppose the car can also choose its route, and is still rewarded only for signals followed, as in the function above. Driving round a block with many signals, again and again, then earns more than driving to the passenger's destination. The agent does nothing but make its total reward large, so it finds that route. A reward for a real car would also have to score reaching the destination, safety and time taken. Writing a reward that scores what is really wanted is one of the hard parts of reinforcement learning.

How an agent turns rewards into better choices, and how rewards are designed in practice, is a topic of its own later in this subject.

> **People paid to teach AI models.** Many jobs described as "teaching" or "training" AI models are work on large language models: models trained on very large amounts of text to produce text, such as the ones behind chatbots. Most of this work is of two kinds. Some people write good answers to sample questions. Each question then comes with its right answer, so these pairs are used for supervised learning. Others rate or rank several answers that the model gave to the same question. The rankings are used to train a second model that predicts which answers people prefer, and that second model then gives the rewards when the language model is trained by reinforcement learning. This method is called reinforcement learning from human feedback (RLHF). So some of this work feeds reinforcement learning and some feeds supervised learning. In both, people decide what counts as a good answer.

## How it differs from supervised and unsupervised learning

The three kinds of learning differ in what the learner is given to learn from:

- In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), the learner is given a table of examples, each with its right answer in the label column. Its goal is to give the right answer for new rows.
- In [unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), the learner is given a table of examples with no answers. Its goal is to find structure in them, such as groups of similar rows.
- In reinforcement learning, there is no table prepared in advance and no label column. The agent produces its own experience by acting, and the only feedback is a reward or a penalty. Its goal is the largest total reward.

The feedback in reinforcement learning says how good a result was. It does not say what the right action would have been. A supervised learner shown a picture of a handwritten 7 is told "7". The robot that walked into the fire is told "-50", and has to work out for itself that the other way would have been better. With two choices that is easy to work out. With twenty choices, a penalty rules out only the one that was tried.

All three kinds train on data. A supervised learner fits a model to its labelled rows. A clustering method fits its clusters to the unlabelled rows, and that fitting is its training. An agent trains as it acts, improving its choices as the rewards come in. What only supervised learning has is supervision: a right answer for each example, supplied with the data.

> **Combining models is a different idea.** Boosting and bagging are ways of combining many models into one, called ensemble methods. Bagging trains many models, each on a different random sample of the training data, and lets them vote. A random forest is bagging over decision trees (each tree a learned chain of yes or no questions), with each tree also using a random choice of features at each split, the point where it asks a question. Boosting trains models one after another, each concentrating on the examples the earlier ones got wrong. Both are usually used for supervised learning, and neither involves an agent or rewards. Ensemble methods come later in this subject.

## The kinds of learning side by side

The kinds of learning can be set out by the target (the answer column, also called the label) and by the task that results. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains regression (the target is a number) and classification (the target is a category). [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains clustering, which sorts rows into groups so that rows in the same group are close together and rows in different groups are far apart, and association, which finds rules such as "people who buy bread tend to buy butter". The two standard algorithms for finding association rules are called Apriori and FP-growth. Semi-supervised learning, in which only some rows have labels, is the subject of [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/). Control means choosing actions one after another to steer something towards a goal, which is the kind of problem reinforcement learning is used for.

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

- In reinforcement learning an agent learns by trial and error, from rewards and penalties that follow its own actions. It is given no labelled data.
- The agent acts on the environment; each action brings a reward (positive) or a penalty (negative). The goal is the largest total reward over all the actions.
- It suits a series of decisions with a goal over the whole series: games, robots, driving.
- A penalty is a negative reward. Getting nothing is a reward of zero. An agent can learn from rewards alone, as long as the wanted action earns more than the others.
- A person writes the reward function. The agent learns to make exactly that number large, so the reward has to score what is really wanted.
- The feedback says how good a result was, and does not say what the right action was.
- All three kinds of learning train on data. Only supervised learning has supervision: a right answer for every example.
- Boosting and bagging are ensemble methods, usually for supervised learning. They are not reinforcement learning.

## Test yourself

1. A program learns chess from a million positions, each labelled with the move a grandmaster played there. Is that reinforcement learning?
2. The car from the examples passes eight signals and breaks one of them. What is its total reward, and how much more would it have earned by following all eight?
3. A thermostat is to learn to keep a room at a set temperature, and is rewarded for each minute the room is at that temperature. Name the agent, the environment, the actions and the reward.
4. A cleaning robot is rewarded with +1 for each piece of dirt it picks up. What could it learn that its designer did not want?
5. A clustering method is given no answers at all. Does it train?

> **Answers.**
>
> 1. No. Every position carries its right answer, so it is supervised learning. It would be reinforcement learning if the program played games and learned from winning and losing.
> 2. It follows seven and breaks one: $7 \times 20 - 100 = 40$. Following all eight earns $8 \times 20 = 160$, which is 120 more.
> 3. The agent is the thermostat's controller. The environment is the room, with its heater and the weather outside. The actions are switching the heater on and off. The reward is a positive number for each minute the room is at the set temperature.
> 4. It is scored on picking dirt up, and a clean room is not part of the score. Tipping dirt back out and picking it up again would earn a high total. A better reward would score how clean the room is.
> 5. Yes. It fits its clusters to the rows, and that is training. What it lacks is supervision: no right answers are given.

## Figures

```html figure=rl-loop
<svg viewBox="0 0 360 170" role="img" aria-label="Two boxes side by side, the agent on the left and the environment on the right. An arrow marked action goes from the agent to the environment. Two arrows come back from the environment to the agent, marked what it sees now, and reward or penalty. A note says the loop repeats, action after action.">
  <defs>
    <marker id="rl-loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box fig-focus" x="10" y="20" width="96" height="110" rx="4"/>
  <text class="fig-text" x="58" y="70" text-anchor="middle">Agent</text>
  <text class="fig-note" x="58" y="86" text-anchor="middle">the learner</text>
  <rect class="fig-box" x="254" y="20" width="96" height="110" rx="4"/>
  <text class="fig-text" x="302" y="70" text-anchor="middle">Environment</text>
  <text class="fig-note" x="302" y="86" text-anchor="middle">what it</text>
  <text class="fig-note" x="302" y="98" text-anchor="middle">acts on</text>
  <path class="fig-line fig-focus" d="M106 46 H252" marker-end="url(#rl-loop-arrow)"/>
  <text class="fig-text" x="180" y="38" text-anchor="middle">action</text>
  <path class="fig-line" d="M254 86 H108" marker-end="url(#rl-loop-arrow)"/>
  <text class="fig-text" x="180" y="78" text-anchor="middle">what it sees now</text>
  <path class="fig-line" d="M254 114 H108" marker-end="url(#rl-loop-arrow)"/>
  <text class="fig-text" x="180" y="106" text-anchor="middle">reward or penalty</text>
  <text class="fig-note" x="180" y="156" text-anchor="middle">the loop repeats, action after action</text>
</svg>
```

```html figure=rl-robot
<svg viewBox="0 0 360 226" role="img" aria-label="Three rows, each with three boxes: fire on the left, the robot in the middle, water on the right. In the first row, the start, the robot does not know which way to go. In the second row, try 1, an arrow takes the robot into the fire for minus 50 points. In the third row, try 2, an arrow takes the robot to the water for plus 50 points.">
  <defs>
    <marker id="rl-robot-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="10" y="35">start</text>
  <rect class="fig-box" x="90" y="14" width="60" height="30" rx="4"/>
  <text class="fig-text" x="120" y="34" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="190" y="14" width="60" height="30" rx="4"/>
  <text class="fig-text" x="220" y="34" text-anchor="middle">robot</text>
  <rect class="fig-box" x="290" y="14" width="60" height="30" rx="4"/>
  <text class="fig-text" x="320" y="34" text-anchor="middle">water</text>
  <text class="fig-note" x="220" y="60" text-anchor="middle">which way?</text>
  <text class="fig-note" x="10" y="109">try 1</text>
  <rect class="fig-box" x="90" y="88" width="60" height="30" rx="4"/>
  <text class="fig-text" x="120" y="108" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="190" y="88" width="60" height="30" rx="4"/>
  <text class="fig-text" x="220" y="108" text-anchor="middle">robot</text>
  <rect class="fig-box" x="290" y="88" width="60" height="30" rx="4"/>
  <text class="fig-text" x="320" y="108" text-anchor="middle">water</text>
  <path class="fig-line fig-focus" d="M190 103 H152" marker-end="url(#rl-robot-arrow)"/>
  <text class="fig-text" x="90" y="136">walks into the fire: -50</text>
  <text class="fig-note" x="10" y="183">try 2</text>
  <rect class="fig-box" x="90" y="162" width="60" height="30" rx="4"/>
  <text class="fig-text" x="120" y="182" text-anchor="middle">fire</text>
  <rect class="fig-box fig-focus" x="190" y="162" width="60" height="30" rx="4"/>
  <text class="fig-text" x="220" y="182" text-anchor="middle">robot</text>
  <rect class="fig-box" x="290" y="162" width="60" height="30" rx="4"/>
  <text class="fig-text" x="320" y="182" text-anchor="middle">water</text>
  <path class="fig-line fig-focus" d="M250 177 H288" marker-end="url(#rl-robot-arrow)"/>
  <text class="fig-text" x="90" y="210">avoids the fire, reaches the water: +50</text>
</svg>
```
