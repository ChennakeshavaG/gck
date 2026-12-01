---
title: "[Draft] Reinforcement learning: learning from rewards"
date: 2026-10-24
description: "A system learns by trying actions and receiving rewards or penalties. The terms used (agent, state, action, reward, policy), the learning loop, and why the reward often comes late."
---

Reinforcement learning is a kind of machine learning in which a system learns by trying actions and receiving a reward or a penalty for each result. It is used for problems where a sequence of decisions leads to a long-term goal.

The three kinds of machine learning differ in the feedback the learner gets. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/) compares them side by side. In short:

- In supervised learning, every example comes with its correct answer.
- In unsupervised learning, there are no answers at all, only data in which to find structure.
- In reinforcement learning, there are no answers either, but there is a score. The learner does something and is told how well that went.

Playing a board game is the standard example of a reinforcement learning problem. No single move wins a game; it is won by a few dozen moves in a row, and the only thing known for certain is who won at the end. Teaching a robot to walk, steering a vehicle and controlling a character in a game have the same form: many small choices, one after another, and each choice changes the situation in which the next one is made.

At this stage of the course, only the terms of reinforcement learning and its basic loop are needed. They are enough to follow a discussion of reinforcement learning and to recognise a problem of this kind. The algorithms are left for later.

## An example: sorting pictures for chocolates

A child is given a pile of pictures to sort into two groups, animals and vegetables. Nobody explains the groups. Instead, each time the child puts a picture in the right group, the child gets a chocolate, and each time the child puts one in the wrong group, a chocolate is taken back.

The child wants more chocolates, and that is enough for the child to learn. After some tries the elephant goes with the animals and the pumpkin with the vegetables, because that is what keeps the chocolates coming. The method is trial and error with a score. The name "reinforcement" comes from this: a reward reinforces the behaviour that earned it, so the learner does more of it.

The chocolate is a **reward**, and taking one back is a **penalty**. In reinforcement learning both are numbers: positive when the result was good, and negative when it was bad. A penalty is a negative reward. The learner's goal is to end up with as much total reward as it can.

The reward says how good the result was. It does not say what the right action would have been. With two groups the difference is small: if "animals" was wrong, "vegetables" must be right. With twenty groups, losing a chocolate tells the child only that the picture does not belong in that group, and the child has to keep trying to find the group where it does belong. Feedback of this kind judges a choice without giving the correct answer. In supervised learning, by contrast, every example comes with its correct answer.

## The vocabulary

Reinforcement learning is described with six terms.

| Term | What it means | In the sorting game |
| --- | --- | --- |
| **Agent** | The learner, and the thing that makes the decisions | The child |
| **Environment** | Everything the agent acts on and gets a response from | The table, the pictures, and the adult with the chocolates |
| **State** | The situation right now, as far as the agent can see it | The picture in hand and the two groups so far |
| **Action** | One thing the agent can choose to do in a state | Put the picture in the animals group, or in the vegetables group |
| **Reward** | A number given after an action, saying how good the result was. Negative is a penalty | Plus one chocolate, or minus one |
| **Policy** | The agent's rule for choosing: given this state, do this action | "If it has legs, put it with the animals" |

The policy is what the agent learns. The other five terms describe the setting in which it learns. The policy is the result of learning, in the same way that a trained model (the learned logic that turns an input into an output) is the result of supervised learning. At the start the policy is poor, and often it is plain random choice. Learning means changing the policy so that it earns more reward.

A policy is a function from state to action. More generally, it gives a probability for each action in each state, which is how a policy can include random choice. In a small problem the policy can be a lookup table with one row per state. In a large problem, such as a game with more positions than could ever be listed, the policy is a model that computes the action from the state.

> **The interpreter.** Some diagrams of reinforcement learning add a seventh part between the environment and the agent: an interpreter, which watches what happened and turns it into a reward and a new state. In the sorting game the interpreter is the adult. Most descriptions count the interpreter as part of the environment. With that convention, the environment is whatever takes an action and returns a new state and a reward.

## The loop

The agent and the environment take turns, in a loop of six steps.

```figure
rl-loop
The agent sends an action to the environment. The environment sends back a new state and a reward. The policy is part of the agent, and the agent changes it using what comes back.
```

1. Observe: the agent reads the current state.
2. Choose: the agent picks an action, using its policy.
3. Act: the action is applied to the environment, which changes as a result.
4. Get a reward or a penalty: the environment returns a number, along with the new state.
5. Update the policy: the agent adjusts its policy according to the reward. This is the step in which learning happens.
6. Repeat: the agent goes back to step 1, until the policy stops getting better.

For example, a robot stands between a fire and a bucket of water. It looks at both (step 1). It does not know yet which is which, so it picks one (step 2). It walks into the fire (step 3), which costs it 50 points (step 4). It updates its policy: fire is bad and should be avoided next time (step 5). Then it goes round the loop again (step 6).

A robotic dog learning to move its legs works the same way, with far more states and actions. Each small movement that keeps it upright and moving forward earns a little reward, and each fall costs some. Over a great many tries, the dog keeps the movements that earn reward and drops the others.

### The loop in code

The loop has the same shape as a simulation or a game loop. In Java it could look like this:

```java
State state = env.reset();
while (!env.isDone()) {
  // steps 1 and 2: observe, choose
  Action action = policy.choose(state);
  // steps 3 and 4: act, get a reward
  Step step = env.apply(action);
  // step 5: learn
  policy.update(state, action,
      step.reward(), step.nextState());
  state = step.nextState();
}
```

The loop reads the state, chooses a move, applies it and gets a score. In an ordinary simulation, the rule that chooses each move is code that a person wrote, and it does not change while the program runs. Reinforcement learning adds one call, `policy.update`, which adjusts that rule using the scores earned by the moves it chose.

The agent cannot see the environment's code. In a simulation you write yourself, you know the rules of the world and could work out the best move from them. The agent can only call `apply` and look at what comes back.

## A worked example: four rounds

The robot with the fire and the bucket can be cut down to a problem small enough to work out by hand. It is a toy problem, used only to show a policy changing.

- The robot has two actions: touch the fire, or pour water on it.
- Touching the fire gives a reward of -50. Pouring water gives about +10, a little more or less depending on how much of the water lands.
- The agent keeps one score per action: the average of the rewards that action has earned so far. Both scores start at a guess of 0.
- The policy is to choose the action with the higher score. If the scores are equal, the agent chooses at random.

The agent does not need to store every past reward to keep the average up to date. It can work out the new average from the old average and the new reward:

$$
\text{new} = \text{old} + \frac{\text{reward} - \text{old}}{n}
$$

- `old` is the action's score before this try.
- `reward` is the number that just came back.
- $n$ is how many times this action has now been tried, counting this one.
- `new` is the action's score afterwards.

The formula moves the score towards the latest reward by one n-th of the gap between them. On the first try n is 1, so the score jumps all the way to the reward. Later tries move it less and less.

| Round | Scores before (fire, water) | Policy chooses | Reward | Score after |
| --- | --- | --- | --- | --- |
| 1 | 0, 0 | A tie, so at random: fire | -50 | fire = -50 |
| 2 | -50, 0 | Water | +10 | water = 10 |
| 3 | -50, 10 | Water | +6 | water = 8 |
| 4 | -50, 8 | Water | +11 | water = 9 |

The three updates to the water score, step by step:

$$
\begin{aligned}
\text{round 2:}\quad 0 + \tfrac{10 - 0}{1} &= 10 \\
\text{round 3:}\quad 10 + \tfrac{6 - 10}{2} &= 8 \\
\text{round 4:}\quad 8 + \tfrac{11 - 8}{3} &= 9
\end{aligned}
$$

As a check, the ordinary average of 10, 6 and 11 is 27 / 3 = 9, the same result.

The policy changed after the first round. Before round 1 it was "no idea, pick at random". After one try that cost -50, it became "pour water", and it stayed there while the water score settled towards the real long-run average of that action. Nobody told the robot that water puts out fire. It learned to choose water from a single reward of -50 for touching the fire.

### What the toy problem leaves out

The toy problem is simpler than real reinforcement learning in two ways.

First, the policy never tries an action again once its score has fallen behind, even when the low score came from bad luck. Suppose the first random choice had been water, and the bucket had slipped, giving a freak reward of -60. The scores would be fire 0, water -60. The robot would try the fire and get -50, then compare -50 with -60 and choose the fire again. It would go on choosing the fire for ever, because water never gets a second try to show its real worth. An agent that always takes the action that looks best so far can settle on a bad action after one unlucky result. Real agents therefore spend some of their tries on actions that do not look best, so that they keep learning about them. Using what is known to be good is called **exploitation**. Trying something else to find out more is called **exploration**. Balancing the two is a central problem in reinforcement learning.

Second, the toy problem has only one state, and every action gets its reward at once. The robot faces the same fire every round, and each action is scored straight away. In the problems reinforcement learning is meant for, an action changes the state, so a choice made now decides which choices are available later. The reward for an action may also come much later. That delay is the hardest part of reinforcement learning.

## Why the feedback is called delayed

In many problems that reinforcement learning is used for, an action does not get its own reward straight away. The reward comes later, often only at the end of a long sequence of actions.

```figure
rl-delay
Five moves, and a reward only after the last one. The reward does not say which of the five moves earned it.
```

A board game is won or lost on the last move. The reward for the whole game arrives then: for example, +1 for a win, and 0 for every move before it. The move that decided the game may have been the third one, forty moves earlier, but the final reward does not show that. The reward says only that the whole sequence of moves, taken together, ended well.

The agent therefore has to work out which of the actions that led to the result deserve the credit, or the blame. This is called the **credit assignment problem**. A supervised learner never faces it, because each of its examples carries its own answer. Much of reinforcement learning is about solving this problem, by passing reward backwards along the sequence so that earlier moves get a share.

Because rewards can come late, the goal in reinforcement learning is always stated as the total reward over time, and never as the next reward. A move that earns nothing now and sets up a win later is a good move. Sacrificing a piece is a penalty in the short run and can be the best move on the board. An agent that chased only the next reward would never make such a move.

Reinforcement learning differs from [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/) in four ways. In supervised learning, every example carries its correct answer, and that answer is about that one example only.

| | Supervised learning | Reinforcement learning |
| --- | --- | --- |
| What the feedback says | The right answer for this input | How good the outcome was |
| When it arrives | With every example | Possibly many actions later |
| What it is about | One example | A whole sequence of actions |
| Where the data comes from | Collected beforehand | Produced by the agent's own actions |

The difference in where the data comes from is the reason exploration is needed. A supervised learner is given a table of data collected beforehand. A reinforcement learner produces its own data by acting, so what it learns from depends on what it chose to try. A supervised learner has no such choice to make, so exploration is a problem only in reinforcement learning.

## Starting with no experience

A learner improves at a task through experience, as described in [task, performance and experience](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/). A brand new system may have no experience at all: no history and no recorded data. A reinforcement learning agent can still start, because it produces its own experience.

The agent starts from an arbitrary point with a policy that is no better than random. It acts, and sees whether it is heading towards reward or towards penalty. Every pass round the loop adds one more piece of experience.

Random early tries are harmless when sorting pictures. They are a problem when a try is expensive or dangerous: a walking robot may fall a thousand times, and a vehicle would learn about walls by hitting them. So the first stretch of learning usually happens in a **simulator**, a program that plays the part of the environment. The agent can fail there cheaply and quickly, as many times as it needs to. Only a policy that already behaves well is moved to the real robot or vehicle. A rover that learned to drive this way would be the extreme case: it could not practise on Mars at all, so its experience would have to come from simulated terrain, or from test ground on Earth.

Games allow a second way to produce experience, called **self-play**, in which the program plays against itself. For a program learning checkers, the task is playing checkers, the performance measure is the share of games won, and the experience is games played against itself. The program is both players, so it never runs out of opponents, and as it improves, so does its opponent.

> **Not every driving system is reinforcement learning.** A system that learns to steer from recordings of a human driver (camera images, each paired with the steering command the human gave) has a correct answer for every example, so it is supervised learning. The same task becomes reinforcement learning when the system drives by itself in a simulator and is scored on how the drive went. The kind of learning depends on the feedback, and one task can be set up either way.

## The reward is written by a person

The reward does not come from nature. In the sorting game an adult decides what earns a chocolate. In a real system a programmer writes a function that looks at what happened and returns a number. Because a person writes it, the way the reward is written can skew what the agent learns. This is one of the best known pitfalls of reinforcement learning.

The agent has no idea what the programmer meant. It sees only the number, and it learns whatever behaviour makes that number largest. If the reward and the intention differ, the agent follows the reward.

A well known example is an agent trained on a boat racing video game. The intention was to win the race. The reward was the game's own points, which were given for hitting targets along the course, on the reasonable assumption that more points mean a better race. The agent found a spot where a few targets kept reappearing, and learned to circle there for ever, collecting them. It crashed and caught fire along the way, and never finished the race. Its score was higher than that of people who played the game properly.

The learning itself worked as intended. The points were a stand-in for winning, and the agent learned to collect points. The same thing happens outside machine learning whenever a measure becomes a target: a team judged on the number of tickets it closes learns to close tickets, whether or not the problems behind them are solved.

Designing the reward is therefore a real and difficult part of the work. A reward given only at the very end ("plus one if you win") says exactly what is wanted, but it comes so rarely that learning is slow. A reward with many small hints along the way speeds learning up, but each hint is one more score the agent can collect without doing what was intended, as the boat did with the targets. Whatever reward is chosen, the agent learns that reward, including any gaps between it and the real goal.

## What to remember

- Reinforcement learning is for a sequence of decisions with a long-term goal: games, robots, control.
- An agent acts in an environment. It sees a state, takes an action, and gets back a reward (a penalty is a negative reward) and a new state.
- The policy, the rule that maps a state to an action, is what is learned.
- The loop: observe, choose with the policy, act, get a reward, update the policy, repeat.
- An agent has to balance exploitation (using the action that looks best) with exploration (trying other actions to learn more about them).
- The feedback says how good the outcome was and does not give the right answer. It may arrive many actions late, and then it does not say which action earned it.
- The goal is the total reward over time, not the next reward.
- The agent makes its own data by acting. With no experience it starts at random, usually in a simulator, or by playing against itself.
- The agent learns to increase exactly what is scored. If the reward does not match what is wanted, the agent follows the reward.

## Test yourself

1. A program learns to play chess from a million positions, each labelled with the move a grandmaster played. Is that reinforcement learning?
2. In the worked example, the water score is 9 after three tries. The fourth try at water gives +5. What is the new score?
3. Why is "choose the action with the best score so far, always" a risky policy?
4. A thermostat agent is rewarded each minute the room is at the set temperature. Name the state, the action and the reward.
5. A cleaning robot is rewarded for each piece of dirt it picks up. What could go wrong?

> **Answers.**
>
> 1. No. Every example has its correct answer, so it is supervised learning. It would be reinforcement learning if the program played games and learned from winning and losing.
> 2. This is the fourth try, so n is 4: 9 + (5 - 9) / 4 = 9 - 1 = 8. Check: (10 + 6 + 11 + 5) / 4 = 32 / 4 = 8.
> 3. One unlucky early result can put a good action below a bad one. The good action is then never tried again, so its score is never corrected. Some exploration is needed.
> 4. State: the room temperature now (and perhaps the set temperature and whether the heater is on). Action: heater on or off. Reward: a positive number for each minute at the set temperature.
> 5. The robot is scored on picking dirt up, and a clean room is not part of the score. A policy that tips dirt back out and picks it up again would score very well.

## Figures

```html figure=rl-loop
<svg viewBox="0 0 360 200" role="img" aria-label="A loop between two boxes. The agent, which holds the policy, sends an action to the environment. The environment sends a state and a reward back to the agent.">
  <defs>
    <marker id="rl-loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="150" y="16" width="140" height="48" rx="4"/>
  <text class="fig-text" x="220" y="44" text-anchor="middle">Environment</text>
  <rect class="fig-box fig-focus" x="150" y="136" width="140" height="48" rx="4"/>
  <text class="fig-text" x="220" y="157" text-anchor="middle">Agent</text>
  <text class="fig-note" x="220" y="173" text-anchor="middle">holds the policy</text>
  <path class="fig-line" d="M290 160 H336 V40 H292" marker-end="url(#rl-loop-arrow)"/>
  <text class="fig-text" x="330" y="104" text-anchor="end">action</text>
  <path class="fig-line" d="M150 30 H16 V170 H148" marker-end="url(#rl-loop-arrow)"/>
  <text class="fig-text" x="22" y="104">state</text>
  <path class="fig-line" d="M150 50 H84 V150 H148" marker-end="url(#rl-loop-arrow)"/>
  <text class="fig-text" x="90" y="104">reward</text>
</svg>
```

```html figure=rl-delay
<svg viewBox="0 0 360 120" role="img" aria-label="Five moves in a row. The first four each get a reward of zero. Only the fifth gets a reward, of plus one. A note asks which move earned it.">
  <defs>
    <marker id="rl-delay-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="16" y="14" width="56" height="34" rx="4"/>
  <text class="fig-text" x="44" y="35" text-anchor="middle">move 1</text>
  <rect class="fig-box" x="84" y="14" width="56" height="34" rx="4"/>
  <text class="fig-text" x="112" y="35" text-anchor="middle">move 2</text>
  <rect class="fig-box" x="152" y="14" width="56" height="34" rx="4"/>
  <text class="fig-text" x="180" y="35" text-anchor="middle">move 3</text>
  <rect class="fig-box" x="220" y="14" width="56" height="34" rx="4"/>
  <text class="fig-text" x="248" y="35" text-anchor="middle">move 4</text>
  <rect class="fig-box fig-focus" x="288" y="14" width="56" height="34" rx="4"/>
  <text class="fig-text" x="316" y="35" text-anchor="middle">move 5</text>
  <path class="fig-line" d="M72 31 H82" marker-end="url(#rl-delay-arrow)"/>
  <path class="fig-line" d="M140 31 H150" marker-end="url(#rl-delay-arrow)"/>
  <path class="fig-line" d="M208 31 H218" marker-end="url(#rl-delay-arrow)"/>
  <path class="fig-line" d="M276 31 H286" marker-end="url(#rl-delay-arrow)"/>
  <text class="fig-note" x="44" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="112" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="180" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="248" y="68" text-anchor="middle">0</text>
  <text class="fig-text" x="316" y="68" text-anchor="middle">+1</text>
  <text class="fig-note" x="16" y="88">reward after each move</text>
  <text class="fig-note" x="16" y="108">which move earned the +1?</text>
</svg>
```
