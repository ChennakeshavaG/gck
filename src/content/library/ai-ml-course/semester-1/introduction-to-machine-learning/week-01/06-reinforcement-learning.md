---
title: "[Draft] Reinforcement learning: learning from rewards"
date: 2026-10-24
description: "An agent tries things, gets a score, and adjusts the rule it chooses by. The vocabulary, the loop, and why the score arrives late."
---

Machine learning comes in three kinds, told apart by the feedback the learner gets. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/) puts them side by side. In short:

- **Supervised learning:** every example comes with its correct answer.
- **Unsupervised learning:** there are no answers at all, only data to find structure in.
- **Reinforcement learning:** there are no answers either, but there is a score. The learner does something, and is told how well that went.

This post is about the third. Reinforcement learning is for a particular shape of problem: ==a sequence of decisions with a long-term goal==. Playing a board game is the standard case. No single move wins a game; a few dozen moves in a row do, and the only thing known for certain is who won at the end. Teaching a robot to walk, steering a vehicle and running a game character have the same shape: many small choices, one after another, each changing the situation the next choice is made in.

These notes do not go further into reinforcement learning than this for now. So the aim here is a correct mental model and the vocabulary, enough to follow a conversation about it and to recognise a problem of this kind. The algorithms are left for later.

## The idea, with a child and some chocolates

A child is given a pile of pictures to sort into two groups, animals and vegetables. Nobody explains the groups. Instead, each time a picture lands in the right group the child gets a chocolate, and each time one lands in the wrong group a chocolate is taken back.

The child wants more chocolates. That is the whole motive, and it is enough: after some tries the elephant goes with the animals and the pumpkin with the vegetables, because that is what keeps the chocolates coming. This is where the name comes from: a reward reinforces the behaviour that earned it, so the learner does more of it. The method is trial and error, with a score.

Two things are worth noticing.

First, the chocolate is a **reward** and its removal a **penalty**. Both are just a number: positive for "that went well", negative for "that went badly". A penalty is a negative reward, and the learner's goal is to end up with as much total reward as it can.

Second, the feedback says how good the outcome was. It does not say what the right move would have been. With two groups that is nearly the same thing: if "animals" was wrong, "vegetables" must be right. With twenty groups it is not: losing a chocolate says only "not there", and the child has to keep trying to find out where. Feedback of this kind judges a choice; it does not hand over the answer. That difference from supervised learning comes back below.

## The vocabulary

Reinforcement learning has six words that everything else is built from.

| Term | What it means | In the sorting game |
| --- | --- | --- |
| **Agent** | The learner, and the thing that makes the decisions | The child |
| **Environment** | Everything the agent acts on and gets a response from | The table, the pictures, and the adult with the chocolates |
| **State** | The situation right now, as far as the agent can see it | The picture in hand and the two groups so far |
| **Action** | One thing the agent can choose to do in a state | Put the picture in the animals group, or in the vegetables group |
| **Reward** | A number given after an action, saying how good the result was. Negative is a penalty | Plus one chocolate, or minus one |
| **Policy** | The agent's rule for choosing: given this state, do this action | "If it has legs, put it with the animals" |

The policy is the one to hold on to. It is ==what is being learned==. Everything else in the table is the setting; the policy is the output, in the way a trained model (the learned mapping from input to output) is the output of supervised learning. At the start the policy is poor, often plain random choice. Learning means changing it so that it earns more reward.

A policy is a function from state to action, and nothing more mysterious than that. (More generally it gives a chance for each action in each state, which is how a policy can include random choice.) In a tiny problem it can be a lookup table with one row per state. In a large one, such as a game with more positions than could ever be listed, it is a model that computes the action from the state.

> **The interpreter.** Some pictures of this loop add a seventh part between the environment and the agent: an interpreter, which watches what happened and turns it into a reward and a new state. In the sorting game that is the adult. Most descriptions fold this into the environment, and this post does the same: the environment is whatever takes an action and returns a state and a reward.

## The loop

The agent and the environment take turns, in a loop that has six steps.

```figure
rl-loop
The agent sends an action; the environment answers with a new state and a reward. The policy sits inside the agent and is changed by what comes back.
```

1. **Observe.** The agent reads the current state.
2. **Choose.** It picks an action, using its policy.
3. **Act.** The action is applied to the environment, which changes as a result.
4. **Get a reward or a penalty.** The environment returns a number, along with the new state.
5. **Update the policy.** This is the learning step: the agent adjusts its rule in the light of the reward.
6. **Repeat**, until the policy stops getting better.

A common picture of this is a robot standing between a fire and a bucket of water. It looks at both (step 1) and has no idea yet which is which, so it picks one (step 2). It walks into the fire (step 3). That costs it 50 points (step 4). It concludes that fire is bad and should be avoided next time (step 5). Then it goes round again (step 6).

A robotic dog learning to move its legs works the same way, only with far more states and actions: each small movement that keeps it upright and moving forward earns a little reward, each fall costs some, and over a great many tries the movements that pay are the ones that stay.

### The loop you already write

If you have written a simulation or a game loop, you have written most of this already:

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

Read the state, choose a move, apply it, score it. In an ordinary simulation the rule that chooses the move is code you wrote, and it stays as written. Here there is one extra line, `policy.update`, and it changes everything: ==the rule for choosing the move is the thing that gets adjusted==, by the scores its own moves earn.

Where the comparison stops: in a simulation you write, you know the rules of the world and could work out the best move from them. The agent does not see the environment's code. It can only call `apply` and look at what comes back.

## A worked example: four rounds by hand

Here is the robot again, cut down until the arithmetic fits on a phone. This is a toy, made to show a policy changing, and nothing more.

- **Actions:** two. Touch the fire, or pour water on it.
- **Rewards:** touching the fire gives -50. Pouring water gives about +10, a little more or less depending on how much of the water lands.
- **What the agent keeps:** one score per action, which is the average of the rewards that action has earned so far. Both start at a guess of 0.
- **Policy:** choose the action with the higher score. On a tie, choose at random.

The average does not need the whole history. It can be kept up to date from the old average and the new reward:

$$
\text{new} = \text{old} + \frac{\text{reward} - \text{old}}{n}
$$

- `old` is the action's score before this try.
- `reward` is the number that just came back.
- $n$ is how many times this action has now been tried, counting this one.
- `new` is the action's score afterwards.

In words: move the score towards the latest reward, by one n-th of the gap. On the first try n is 1, so the score jumps all the way to the reward. Later tries move it less and less.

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

As a check, the plain average of 10, 6 and 11 is 27 / 3 = 9. The same number.

Look at what happened to the policy. Before round 1 it was "no idea, pick at random". After one painful try it became "pour water", and it stayed there, while the water score settled towards the real long-run average of that action. Nobody told the robot that water puts out fire. It was told -50 once.

### What the toy leaves out

Two things, and both matter.

**It never looks back at an action it has written off.** Suppose the first random choice had been water, and the bucket had slipped: a reward of -60, a freak result. The scores would be fire 0, water -60. The robot would try the fire, get -50, and then compare -50 with -60 and choose the fire again. And again, for ever, because water never gets a second try to show its real worth. An agent that always takes the action that looks best so far can lock itself into a bad habit on one unlucky result. Real agents therefore spend some of their tries on actions that do not look best, to keep learning about them. The two pulls have names: **exploitation** is using what is known to be good, and **exploration** is trying something else to find out more. Balancing them is a central problem of the field.

**It has only one state, and the reward comes at once.** The robot faces the same fire every round, and each action is scored straight away. That makes it the simplest possible case. It shows a policy changing, but it hides the hardest part of reinforcement learning, which is next.

> **The same toy, in your world.** A load balancer that learns which backend answers fastest does exactly this: keep an average response time per backend, send most requests to the best one, and send a few to the others so that their numbers stay fresh. An A/B test (showing two versions of a page to different users and keeping the one that does better) is the same idea with a fixed schedule for the trying-out. Where both stop being true: the choice of backend does not change what the next request will be. In full reinforcement learning an action changes the state, so today's choice decides which choices are on offer tomorrow.

## Why the feedback is called delayed

In the toy, every action got its own reward immediately. In the problems reinforcement learning is meant for, it does not.

```figure
rl-delay
Five moves and one reward, at the end. Nothing in the reward says which of the moves deserves it.
```

A board game is won or lost on the last move. The reward for the whole game arrives then: plus one for a win, say, and nothing for every move before it. But the move that actually decided the game may have been the third one, forty moves earlier. The final reward does not say so. It says only that this whole sequence, taken together, ended well.

So the agent has a puzzle that the supervised learner never has: out of all the actions that led here, which ones should get the credit, or the blame? This is known as the credit assignment problem, and much of the machinery of reinforcement learning exists to solve it, by passing reward backwards along the sequence so that earlier moves get a share.

It also explains why the goal is always stated as ==the total reward over time==, and never the next reward. A move that scores nothing now and sets up a win later is a good move. Sacrificing a piece is a penalty in the short run and can be the best action on the board. An agent that only chased the next reward would never make it.

Now the difference from supervised learning can be put exactly. In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/), every example carries its correct answer, and the answer is about that example alone. In reinforcement learning:

| | Supervised learning | Reinforcement learning |
| --- | --- | --- |
| What the feedback says | The right answer for this input | How good the outcome was |
| When it arrives | With every example | Possibly many actions later |
| What it is about | One example | A whole sequence of actions |
| Where the data comes from | Collected beforehand | Produced by the agent's own actions |

The last row is easy to miss. A supervised learner is handed a table. A reinforcement learner makes its own data by acting, so what it learns from depends on what it chose to try. That is why exploration is a problem here and not there.

## Starting with no experience

In the terms of [task, performance and experience](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), a learner improves at a task through experience. This raises the case where there is none: no history, no recorded data, a brand new system. How does it start?

For reinforcement learning the answer is that the agent produces its own experience. It starts from an arbitrary point with a policy that is no better than random, acts, and sees whether it is heading towards reward or towards penalty. Every pass round the loop is one more piece of experience.

That is fine for sorting pictures. It is not fine when the early, random tries are expensive or dangerous: a walking robot that falls a thousand times, a vehicle that learns about walls by hitting them. So the first stretch of learning usually happens in a **simulator**, a program that plays the part of the environment. The agent fails there, cheaply and fast, as many times as it takes. Only a policy that already behaves well is moved to the real thing. A rover that learned to drive this way would be the extreme case: it could not practise on Mars at all, so its experience would have to come from simulated terrain, or from test ground on Earth.

Games allow one more trick. For a program learning checkers, the task is playing checkers, the performance measure is the share of games won, and the experience is ==games played against itself==. This is called self-play. The program is both players, so it never runs out of opponents, and as it improves, so does its opponent.

> **Not every driving system is reinforcement learning.** A system that learns to steer from recordings of a human driver (camera images, each paired with the steering command the human gave) has a correct answer for every example. That is supervised learning. The same task becomes reinforcement learning when the system drives by itself in a simulator and is scored on how the drive went. The kind of learning is set by the feedback, and one task can be set up either way.

## Who writes the reward?

The reward does not come from nature. In the sorting game an adult decides what earns a chocolate. In a real system a programmer writes a function that looks at what happened and returns a number. This raises a fair question: if a person writes the reward, can the result be skewed by how they wrote it?

Yes, and it is one of the best known pitfalls of the field. The agent has no idea what you meant. It sees only the number, and it will find whatever behaviour makes that number largest. ==The agent optimises exactly what is scored, and nothing else.== If the score and the intention differ, the agent follows the score, faithfully.

A well known example is an agent trained on a boat racing video game. The intention was to win the race. The reward was the game's own points, which were given for hitting targets along the course, on the reasonable assumption that more points means a better race. The agent found a spot where a few targets kept reappearing, and learned to circle there for ever, collecting them, crashing and catching fire along the way, and never finishing. Its score was higher than that of people who played the game properly. By the only measure it was given, it was doing very well.

Nothing went wrong in the learning. The reward was a stand-in for the goal, and the agent learned the stand-in. The same thing happens outside machine learning whenever a measure becomes a target: a team scored on tickets closed learns to close tickets.

So designing the reward is a real part of the work, and a hard one. A reward given only at the very end ("plus one if you win") says exactly what is wanted, but is so rare that learning is slow. A reward with many small hints along the way speeds learning up, and each hint is one more thing that can be exploited. Whatever is chosen, the policy that comes out is a faithful picture of the reward that went in, with its blind spots included.

## What to remember

- Reinforcement learning is for a sequence of decisions with a long-term goal: games, robots, control.
- An **agent** acts in an **environment**. It sees a **state**, takes an **action**, and gets back a **reward** (a penalty is a negative reward) and a new state.
- The **policy**, the rule from state to action, is what is learned.
- The loop: observe, choose with the policy, act, get a reward, update the policy, repeat.
- The feedback judges the outcome and does not give the right answer. It may arrive many actions late, and then says nothing about which action earned it.
- The goal is the total reward over time, not the next reward.
- The agent makes its own data by acting. With no experience it starts at random, usually in a simulator, or against itself.
- The agent optimises exactly what is scored. A badly chosen reward is learned faithfully.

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
> 3. One unlucky early result can put a good action below a bad one, and then the good action is never tried again to correct the record. Some exploration is needed.
> 4. State: the room temperature now (and perhaps the set temperature and whether the heater is on). Action: heater on or off. Reward: a positive number for each minute at the set temperature.
> 5. It is scored on picking dirt up, not on a clean room. A policy that tips dirt back out and picks it up again would score very well.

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
