# Facts for "Reinforcement learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact. The car's, dog's and robot's points: made-up. Most terms were first met in the post on the three kinds of learning: here a short reminder each, then the new examples.

## Links (full addresses, use each once or more)
- the three kinds, labelled data, agent, environment, action, reward, penalty, goal, delayed feedback, the lab rat: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- learning to drive from a person's steering on camera images, a known rule is better written by hand, checkers: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- supervised learning, regression, classification: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- unsupervised learning, clustering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- semi-supervised learning, the next post: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/

## What problem this solves
- a robot that should walk: nobody can write down the motor commands of a good walk. easy to check: did it move forward without falling?
- **reinforcement learning**: learning from checks like this, by trial and error. as a child learns to walk: tries, falls, tries again, keeps what works
- after each action the system receives a **reward**: a number, positive for a good result. zero for getting nothing. a negative reward, for a bad result = a **penalty**
- over many tries: more of what earned high rewards
- nobody gives it examples with the right answers
- suits a series of decisions leading to a goal: playing a game, moving a robot, driving a car
- first met (link: three kinds of learning) with a lab rat in a cage

## The loop. Figure `rl-loop`
- **agent**: the learner, the one that acts. **environment**: everything it acts on and gets a response from
- `rl-loop`, one turn: 1 the agent takes an action. 2 the environment changes. 3 two things come back: what the agent sees now, and the reward (a number, + or -). 4 the agent uses the reward to adjust how it chooses. then again from 1
- in this post's figures the accent colour marks what to look at, good or bad (say it once, in this caption)
- the agent is never told which action was right. only the numbers that follow its own actions
- the name: a reward makes the behaviour that earned it more likely = reinforces it
- **goal** of the agent: the largest total reward over all its actions. not the largest single reward
- comparison for a programmer: a game's update loop has the same shape (read where everything is, apply a move, draw the result), without step 4
- deeper, two names other books use, one line: what the agent sees now = the **state** (or observation, when it is only a part of the state). the agent's current way of choosing an action from it = its **policy**. step 4 = updating the policy

## A car at traffic signals. Figures `rl-drives`, `rl-two-ways`
- agent: a self-driving car. environment: the road with its traffic signals. actions at each signal: go or stop
- wanted: go on green, stop on red. following a signal +20. breaking one -100
- question for the reader, before `rl-drives`: total of drive B, five signals, all followed except the third, a red light?
- `rl-drives`: reward at each signal, running total under it
  - drive A, all five followed: running total 20, 40, 60, 80, 100. total 100
  - drive B, runs signal 3: running total 20, 40, -60, -40, -20. total $20 + 20 - 100 + 20 + 20 = -20$. the one penalty takes it from 40 to -60
- the total, on its own line:

$$
\text{total reward} = r_1 + r_2 + \cdots + r_n
$$

- $r_1$ = reward after the first action, $r_n$ = reward after the last. $n$ = number of actions
- a penalty lowers the total. larger total = better drive: A
- size of the penalty. while signals are all that is scored, following beats breaking for any penalty: +20 is more than even -1
- why then as large as -100: in case the reward also pays for something else, such as arriving quickly. running a red light could save time and earn points. -100 set larger than any such gain
- a person chose both numbers
- the same task learned another way: from recordings of a person driving, camera images with what the driver did (link: what machine learning is)
- `rl-two-ways`: the same moment, a red light. from recordings: image of a red light -> driver stops = the right answer. supervised. by driving: the car runs the red light -> -100 = a score, no answer. reinforcement
- so the kind of learning depends on what the learner is given, not on the task

## A dog, and rewards with no penalty
- a dog learning to fetch = agent. yard, ball, trainer who throws it = environment
- brings the ball back: a bone. does not: nothing = reward of zero. zero is not a penalty, a penalty is negative
- over many throws: fetching gets the most bones
- rewards alone are enough, on one condition: the wanted action earns more than the others. the agent learns from the difference between actions. fetching earns more than not fetching
- the car above and the robot below do have penalties
- a robot dog learning to walk, the same way: small reward for each movement that keeps it upright and carries it forward. penalty for each fall. over many tries keeps the movements that earn rewards

## A robot between fire and water. Figure `rl-robot`
- a room: fire on one side, bucket of water on the other. task: reach the water. water +50, fire -50. robot knows nothing about either side -> first choice a guess
- question for the reader, before `rl-robot`: what can a first try into the fire teach it?
- `rl-robot`: try 1, into the fire, a guess, -50. try 2, fire avoided, reaches the water, +50. from then on goes to the water
- two tries enough only because there were two places to go, each always giving the same reward
- nobody told it that fire is dangerous or that water is the target. both learned from the rewards
- the three examples side by side, type this table:

| | Car | Dog | Robot |
| --- | --- | --- | --- |
| Environment | Road, signals | Yard, ball, trainer | Room, fire, water |
| Actions | Go or stop | Fetch or not | Go to fire or water |
| Reward | +20 a signal followed | A bone | +50 at the water |
| Penalty | -100 a signal broken | None: no bone is zero | -50 at the fire |
| Goal | Most points over a drive | Most bones | Most points |

- (first heading cell: Agent)
- easy in these three: each choice scored on its own, straight after it is made. goal = the total over the whole series
- harder in a game or a walk: an early move changes what the agent can do later. the reward may come only at the end, a game won or lost = delayed feedback (link: three kinds of learning). the agent has to work out which earlier moves earned it. how: later in this subject
- reinforcement learning is meant for such problems: decisions one after another, towards a goal over the whole sequence

## What a penalty tells the agent. Figure `rl-choices`
- question for the reader, before `rl-choices`: one penalty was enough with two places to go. what would one penalty tell the robot in a room with twenty?
- `rl-choices`: one box per place, tried place filled. two places: 1 ruled out, 1 left, which must be the water. twenty places: 1 ruled out, 19 left, still untried
- condition: a place always gives the same reward
- a reward says how good a result was. not what the right action would have been. supervised feedback gives that

## Who decides the reward. Figures `rl-who-writes`, `rl-route`
- a person. with the dog: the trainer decides when to hand out a bone
- in a program: whoever builds the system writes a **reward function** = code that looks at what happened after each action and returns a number
- it runs on what the environment reports. so the number reaches the agent from the environment, step 3 of the loop
- in a game: often the game's own score
- `rl-who-writes`: ordinary code: a person writes the behaviour ("if red, stop"), the computer runs it. reinforcement: a person writes only the score (+20 or -100), the agent tries moves, gets scores, the behaviour is found
- reward function for the car, Java, in full:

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

- behaviour easy to write, as at a traffic signal: writing it by hand is simpler and exact (link: what machine learning is). the car only shows the parts
- reinforcement learning usually needs a great many tries. worth them when the behaviour is hard to write but a result is easy to score: a walk, a board game
- the agent makes exactly this number large, whatever the person meant by it
- question for the reader, before `rl-route`: the car can now also choose its route, still rewarded only for signals followed. which route earns the most?
- `rl-route`: straight road, 3 signals, $3 \times 20 = 60$ in all, then it arrives and earns no more. a block with 4 signals, $4 \times 20 = 80$ every lap, never arrives, total keeps growing. so circling is what it learns
  - condition: nothing limits the number of laps, and nothing scores arriving or time
- a real car's reward would also score reaching the destination, safety, time taken
- writing a reward that scores what is really wanted: one of the hard parts of reinforcement learning
- later in this subject: how an agent turns rewards into better choices, how rewards are designed in practice

### People paid to teach AI models. Figure `rl-rlhf` (a smaller heading inside the section above)
- many jobs described as "teaching" or "training" AI models = work on **large language models**: models trained on very large amounts of text to produce text, such as those behind chatbots
- are those jobs reinforcement learning? partly. two kinds of work
- `rl-rlhf`, left: people write good answers to sample questions. each question then has its right answer -> supervised learning
- `rl-rlhf`, right: people rank several answers the model gave to one question. the rankings train a second model, the preference model, to predict which answers people prefer. its predictions are the rewards -> **reinforcement learning from human feedback** (RLHF)
- either way people decide what counts as a good answer

## How it differs from supervised and unsupervised learning
- the difference: what the learner is given, and its goal
  - supervised (link): a table of examples, right answers in a label column. goal: the right answer for new rows
  - unsupervised (link): a table, no answers. goal: structure, such as groups of similar rows
  - reinforcement: usually no table prepared in advance. the agent makes its own experience by acting. only feedback: a reward or penalty. goal: the largest total reward
- all three train on data. supervised: a model fitted to labelled rows. clustering: clusters fitted to unlabelled rows, that is its training. agent: trains as it acts, choices improve as rewards come in
- of these three only supervised learning has supervision = a right answer for each example, supplied with the data

### Combining models is a different idea. Figure `rl-ensemble` (a smaller heading inside the section above)
- **ensemble methods**: combine many models into one. **bagging** and **boosting** are two. not reinforcement learning: no agent, no rewards
- `rl-ensemble`, above, bagging: models trained side by side, each on its own random sample of the training data, then a vote
- `rl-ensemble`, below, boosting: models trained one after another, each concentrating on what the earlier ones got wrong, combined in a weighted vote
- condition: the vote is for classification. when the answer is a number, bagging takes the average, boosting a weighted sum
- **random forest**: bagging over decision trees (a decision tree = a learned chain of yes or no questions), plus: at each split, the point where a tree asks a question, only a random choice of the features is considered
- both usually used for supervised learning. come later in this subject

## The kinds of learning side by side
- sorted by target (the answer column, or label) and by the task that results
- regression: target a number. classification: target a category
- clustering: rows into groups, close together within a group, far apart between groups
- **association**: finds rules such as "people who buy bread tend to buy butter". two well-known algorithms: Apriori, FP-growth
- semi-supervised (link, the next post): only some rows have labels
- **control**: choosing actions one after another to steer something towards a goal
- choosing which offer to show a customer: one decision, scored at once, so listed as "choosing actions". still reinforcement learning, when the system learns only from the scores of its own choices
- type this table, all eight rows:

| Kind | Target | Task | Example |
| --- | --- | --- | --- |
| Supervised | A number | Regression | Predicting the price of a house |
| Supervised | A category | Classification | Telling from a scan whether a tumour is present |
| Unsupervised | None | Clustering | Grouping customers into segments |
| Unsupervised | None | Association | Finding items often bought together |
| Semi-supervised | A category, known for only some rows | Classification | Sorting documents by topic |
| Semi-supervised | None, but a few hints about which rows go together | Clustering | Finding the lanes of a road from cars' GPS positions |
| Reinforcement | None: rewards instead | Control | Driverless cars |
| Reinforcement | None: rewards instead | Choosing actions | Choosing which offer to show each customer |

- the hint in the lanes row, explained under the table: two positions recorded one after another by the same car are usually in the same lane

## Symbols (two columns: the symbol, then how to say it and what it means)

| symbol | how to say it, and what it means |
| --- | --- |
| $r_1$ | "r one": the reward after the first action |
| $r_n$ | "r n": the reward after the last action |
| $n$ | "n": the number of actions |

## To remember
- an agent learns by trial and error, from rewards and penalties that follow its own actions, no labelled data. goal: the largest total over a series of decisions. games, robots, driving
- penalty = negative reward. getting nothing = zero. rewards alone are enough if the wanted action earns more
- a person writes the reward function. the agent makes exactly that number large, so it has to score what is really wanted
- a reward says how good a result was, not what the right action was
- all three kinds train on data. only supervised learning has supervision. boosting and bagging: ensemble methods, not reinforcement learning

## Test yourself
1. a program learns chess from a million positions, each labelled with the move a grandmaster played there. reinforcement learning? -> no. every position carries its right answer: supervised. reinforcement if it played games and learned from winning and losing
2. the car passes eight signals, breaks one. total reward? how much more for following all eight? -> $7 \times 20 - 100 = 40$. all eight: $8 \times 20 = 160$, 120 more
3. a thermostat is to learn to keep a room at a set temperature, rewarded for each minute the room is at it. agent, environment, actions, reward? -> agent: the thermostat's controller. environment: the room, its heater, the weather outside. actions: heater on, heater off. reward: a number each minute, positive when the room is at the set temperature
4. a cleaning robot gets +1 for each piece of dirt it picks up. what could it learn that its designer did not want? -> tipping dirt out and picking it up again: a high total. picking up is scored, a clean room is not. better reward: how clean the room is
5. a clustering method is given no answers. does it train? -> yes. fits its clusters to the rows, that is training. lacks supervision: no right answers given
6. draw from memory the loop between agent and environment. label the two things that come back, mark where the agent changes how it chooses -> action from agent to environment, which changes. back come what the agent now sees, and the reward (negative for a penalty). the agent uses the reward to change how it chooses its next action
