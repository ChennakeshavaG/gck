# Facts for "Three kinds of learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact. The customers, their amounts and the points in the questions: made-up.

## Links (full addresses, use each once or more)
- sample, feature, label, model, learning algorithm. the student table. the checkers program. the partly labelled spam emails. T, P, E: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- supervised learning in full, labels that are a category or a number: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- unsupervised learning in full, how a clustering method finds groups: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- clustering continued, choosing between groupings: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- reinforcement learning, more examples (a car at signals, a dog, a robot): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/
- semi-supervised learning, brain scans that are costly to label: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/

## What problem this solves. Figure `kinds`
- before choosing a method: what does the data tell the learner about the right answers?
- three cases: the right answer for every example. no answers at all. only a score for what it does
- **level of supervision**: how much the learner is told about the right answers. sorts machine learning into three main kinds
  - **supervised learning**: every example comes with its right answer
  - **unsupervised learning**: examples have no answers. learner looks for structure in them, such as groups of similar rows
  - **reinforcement learning**: usually no set of examples at the start. learner acts, receives a reward or a penalty for what happens
- this subject: mostly the first two
- reminder (link: what ML is): row = sample. column = feature. answer column = label
- `kinds`: one row per kind. data: customers 1, 2, 3 of the table below, visits and spent
  - supervised: label column (big, low, big), outlined. told: the right answer
  - unsupervised: same table, no label column. told: nothing
  - reinforcement: no table. three actions, each arrow leads to the next step, then a score, + or -, in the label's place. told: a score, maybe late

## Supervised: every row has its answer. Figure `supervise`
- supervised when both hold: every training sample has a label, and the learner learns from those labels
- **labelled data**: data in which the samples have their label
- two examples: the student table, Result column says pass or fail (link: what ML is). a table of tumours, each marked benign or malignant
- `supervise`: one training step on student S2. marks 30, 45, 38 in maths, physics, chemistry
  - marks -> model -> answer "pass". label in the table: "fail". compare: different. change the model, so that its answer comes closer to the label
- learning algorithm = the procedure training runs. many learning algorithms repeat this step over all the samples, some fit all the rows at once. common to all of them: the labels say what the answers should be
- origin of the name: labels act like a supervisor who knows the right answer to every practice example
- label can be a category or a number (link: supervised)

## Unsupervised: no answer column. Figure `customers`
- unsupervised: the table has no label, learner works from the features alone. **unlabelled data**: data with no label
- four customers of a retailer. amounts in rupees. type this table, keep the comma style:

| Family income a year | Visits a month | Spent a month | Zip code |
| --- | --- | --- | --- |
| 11,50,000 | 4 | 8,000 | 500078 |
| 6,00,000 | 2 | 1,500 | 500032 |
| 24,00,000 | 9 | 11,000 | 500081 |
| 9,00,000 | 8 | 3,000 | 500078 |

- customers 1 to 4 = rows in order
- no column says what kind of customer each one is, or how many kinds there are
- question for the reader, before `customers`: split the four into two groups -> more than one good answer
- `customers`: two number lines, customers as numbered dots
  - by spending: 2 and 4 (1,500 and 3,000), low spenders. 1 and 3 (8,000 and 11,000), big spenders
  - by visits: 2 and 1 (2 and 4), seldom. 4 and 3 (8 and 9), often
  - customer 4, in the accent colour, changes sides
  - group names: given by a person, not by the method
- both splits reasonable. nothing in the data says which is right. so no feedback from outside for the learner
- **clustering**: finding groups of similar rows, like these, usually among thousands of rows. one kind of unsupervised learning, the best known
- a clustering method judges a grouping by its own measure, such as how close the rows in each group are to one another. a person then reads the groups, decides what they mean (links: unsupervised, choosing a clustering)

## Choosing the answer column
- real data seldom arrives with its label marked. person working on the problem decides which column is the answer
- no column can serve -> two choices: add a label, or use unsupervised learning
- same customer table with "big" or "low" written against every customer, the label column of `kinds`: predicting the kind of a new customer = supervised learning
- so the kind of learning follows from the data and the question asked. not from the subject of the table

## Sorting buttons. Figure `buttons`
- same difference, seen with a heap of buttons
- `buttons`: filled and hollow stand for two colours
  - supervised: two cups marked by colour. each button has one right cup, whatever its shape: filled round and filled square both go in the filled cup
  - unsupervised: no cups. heap of four, can be split by colour (filled, hollow) or by shape (round, square). nothing says which split was wanted
- labelled data: like practising on buttons whose right cup is known, then sorting new buttons the same way
- heap: nobody says what the groups should be, or how many. why a person judges the groups an unsupervised method finds

## Reinforcement: acting and being scored. Figure `rat`
- no table collected in advance, in the usual form. learner makes its own experience by acting
- **trial and error**: tries an action. good result -> reward. bad result -> penalty. over many tries does more of what earns rewards
- origin of the name: a reward reinforces (makes more likely) the behaviour that earned it
- checkers program (link: what ML is): learns this way, from wins and losses of games against itself
- lab rat: light in its cage green and the rat runs in its wheel -> sugar water. does not run -> nothing. nobody explains the rule. after many tries, runs whenever the light is green
- `rat`: loop of two boxes. agent (the rat) sends an action (run, or not) to the environment (cage, wheel, light). environment sends back two things: the light, green or not, and the reward, sugar water. loop repeats. goal: the most sugar water
- six terms, as a list:
  - **agent**: the learner, the one that acts
  - **environment**: everything the agent acts on and gets a response from
  - **action**: one thing the agent can choose to do
  - **reward**: a number the agent receives after an action, scores the result. positive for a good result, zero for getting nothing. whoever sets up the problem turns each result into a number, such as +1 for sugar water
  - **penalty**: a negative reward, for a bad result
  - **goal**: the largest total reward, added up over all of the agent's actions. not the largest single reward
- second example: child sorting shapes onto mats, one mat for each shape. right mat: teacher says "good job". wrong mat: teacher tells her it is wrong
- type this table:

| Term | Lab rat | Child sorting shapes |
| --- | --- | --- |
| Agent | The rat | The child |
| Environment | Cage, wheel and light | Mats, shapes and teacher |
| Action | Run, or not | Put a shape on a mat |
| Reward | Sugar water | "Good job" |
| Penalty | None: not running earns zero | Told it is wrong |
| Goal | The most sugar water | Every shape sorted right |

- child's goal in reward terms: the most "good job"s, which means every shape sorted right
- only these terms for now. more examples in week 2 (link: reinforcement learning)

## What a reward tells the learner. Figure `feedback`
- question for the reader, before `feedback`: child puts a circle on the square mat, teacher says it is wrong. what does she now know about where the circle goes? -> only that it is not the square mat
- `feedback`: three mats, circle, triangle, square. same mistake, two kinds of feedback
  - the answer (supervised): the circle is moved to the circle mat. right mat shown
  - a score (reinforcement): -1, wrong. question marks on the other two mats. only the tried mat ruled out
- reinforcement feedback = a score: how good or bad the action was. does not say what the right action would have been
- a teacher who moved each misplaced shape to its right mat: giving the answer, supervised feedback
- testing terms, keep, another post refers to it: supervised feedback = an assertion that shows the expected value beside the actual one. reward = a check that reports a score without the expected value

## Delayed feedback. Figure `delayed`
- **delayed feedback**: a reward that comes long after the action that earned it
- `delayed`: two timelines. rat: run, sugar water straight after. checkers: twelve moves drawn, the third is the deciding one, the win comes only after the last. line with end ticks = how long after
- checkers here: the only score may be the result at the end
- harder to learn from: learner has to work out which earlier move earned the reward
- possible in reinforcement learning, not required: the rat's reward comes at once

## Semi-supervised learning. Figure `levels`
- **semi-supervised learning**: learns from a table in which a few samples have a label and most do not, using both. between the first two kinds
- `levels`: same ten rows three times. labelled row = its class, triangle or square. unlabelled = dot. supervised 10 of 10 labelled. semi-supervised 2 of 10. unsupervised 0 of 10
- common case: a label usually has to be written by a person, takes time and money
- spam example (link: what ML is): only some of the emails carry a label
- methods combine supervised and unsupervised learning, so the unlabelled samples are used as well. one common way: spread the few labels to similar unlabelled rows. helps only when similar rows tend to have the same label
- reinforcement learning: not on this scale. given scores, not labels
- not taught in depth in this subject. week 2 has one example, brain scans (link: semi-supervised)

## Symbols
- none used. no symbols table

## To remember
- kind of learning follows from the data and the question. label for every sample: supervised. no label: unsupervised. rewards for actions: reinforcement. adding a label column makes a table fit for supervised learning
- no label: learner finds structure, such as groups. a person decides what the groups mean
- agent acts on its environment, gets rewards and penalties. goal: largest total reward
- reward scores an action, penalty = negative reward. neither says what the right action was. either can come long after the action: delayed feedback
- semi-supervised: a few labelled samples, many unlabelled ones, both used

## Test yourself
1. which kind of learning does each case need?
   - (a) 50,000 emails, each marked by its reader as spam or not spam, to build a filter for new mail -> supervised. "spam or not spam" is the label
   - (b) a year of supermarket bills. shop wants to know which kinds of shopper it has -> unsupervised. nothing names the kinds or says how many
   - (c) program plays checkers against itself, told only who won at the end of each game -> reinforcement, with delayed feedback. no move marked right or wrong, the one result comes after the game
   - (d) 10,000 family photos, 200 have the names of the people written in. the rest are to be named -> semi-supervised. a few labelled with names, most not
   - (e) the bills of (b), after an analyst has written "regular" or "occasional" against every shopper. a new shopper is to be put in one of the two groups -> supervised. the analyst's notes are a label column
2. program learns to play a racing video game. earns points for each lap completed, loses points each time it crashes. name agent, environment, actions, reward, penalty, goal -> agent: the program. environment: the game, the track and whatever else is on it. actions: steering, speeding up, braking. reward: points for a lap. penalty: points lost in a crash. goal: the most points in total
3. a clustering method splits the four customers by spending. name a feature that splits them differently. who decides which split is useful? -> visits a month: 1 and 2 against 3 and 4. a person decides, nothing in the data says
4. draw from memory the loop between agent and environment for the lab rat, label what travels each way -> action, running or not, from the agent (rat) to the environment (cage, wheel, light). the light and the reward, sugar water, come back
5. a learning problem is stated by task T (what the system must do), performance measure P (how its results are scored), experience E (the data it learns from) (link: what ML is). what is E for the checkers program, and why is it not a table of examples with answers? -> the games it played against itself. nobody labels the moves, the only feedback is the wins and losses. so reinforcement learning
