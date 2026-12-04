# Knowledge points: week 2, post 02, Reinforcement learning

Old version: `git show 4d61c6e:src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning.md`. New version: the post as it is now.
One row per thing the old version taught. See "The equivalence check" in `.claude/skills/visuals/SKILL.md`.

TY means the old post's Test yourself question.

Totals: 83 rows. 42 carried (by a figure, caption, formula, code or table), 41 words only, 0 gaps, 0 dropped.

### Opening (before the first heading)

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K1 | Reinforcement learning is the kind of machine learning in which a system learns by trial and error. | definition | remember | What is reinforcement learning? | opening paragraph ("learns from checks like this, by trial and error") | words only |
| K2 | The system tries an action and receives a reward: a number, positive for a good result. | definition | remember | What is a reward? | opening paragraph; figure rl-loop ("3 reward, a number, + or -") | carried |
| K3 | A negative reward, for a bad result, is called a penalty. | definition | remember | What is a penalty, as a number? | opening paragraph; figure rl-loop ("+ or -"); figure rl-drives (-100) | carried |
| K4 | Over many tries the system does more of what earned high rewards. | procedure | explain | How does a reinforcement learner improve? | opening paragraph ("does more of what earned high rewards") | words only |
| K5 | Nobody gives it examples with the right answers attached. | negation | remember | Is a reinforcement learner given examples with answers? | opening paragraph; figure rl-two-ways, row 2 ("a score, no answer") | carried |
| K6 | It is used for problems in which a series of decisions leads to a goal, such as playing a game, moving a robot or driving a car. | condition | apply | Name three kinds of problem reinforcement learning is used for, and what they have in common. | opening paragraph ("a series of decisions that leads to a goal, as in playing a game, moving a robot or driving a car") | words only |
| K7 | Three kinds of learning (week 1 post 04) gives a first look at it, beside supervised and unsupervised learning. | link | remember | Where was reinforcement learning first met? | link at the end of the opening (rat in a cage) | words only |

### Learning from rewards and penalties

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K8 | The system learns step by step, the way a child learns to walk: it tries, fails, tries again and keeps what works. | analogy | explain | Which everyday learning does reinforcement learning resemble? | opening paragraph ("by trial and error, as a child learns to walk"); the list "tries, fails, tries again" is cut | words only |
| K9 | An agent takes actions in an environment and receives a reward after each one (recall of post 04). | concept (recall) | remember | What does the agent receive after each action? | figure rl-loop (1 action, 3 reward) and caption; sentence naming agent and environment | carried |
| K10 | The agent's goal is the largest total reward. | definition | remember | What is the agent's goal? | sentence after rl-loop ("The agent's goal is the largest total reward"); rl-drives total column | carried |
| K11 | The name comes from the way a reward reinforces the behaviour that earned it. | reason | explain | Why is it called reinforcement learning? | sentence after rl-loop ("reinforces it, hence the name") | words only |
| K12 | Total reward = r1 + r2 + ... + rn, where ri is the reward after action i and n is the number of actions. | formula | apply | Write the total reward for n actions and say what each symbol means. | formula and the sentence naming its symbols | carried (formula) |
| K13 | A penalty is a negative reward, so it lowers the total. | principle | apply | What does a penalty do to the total? | figure rl-drives (B's total so far falls from 40 to -60) and caption; sentence "A penalty lowers the total" | carried |
| K14 | The loop: the agent chooses an action and takes it; the environment changes; it sends back two things, what the agent can now see and a reward or penalty; the agent uses the reward to adjust how it chooses; it chooses its next action; the loop repeats. | procedure | explain | What two things does the environment send back, and what does the agent do with the reward? | figure rl-loop, steps 1 to 4, and caption; "Then the loop repeats" | carried |
| K15 | The loop has the shape of a game's or canvas animation's update loop (read where everything is, apply a move, draw the result, frame after frame); the difference is that the agent also changes the way it picks its moves, using the rewards. | analogy | compare | How does the agent's loop differ from a game's update loop? | last sentence of The loop ("read where everything is, apply a move, draw the result", "without step 4") | words only |
| K16 | The agent is never told which action was the right one; it learns only from the numbers that follow its own actions. | negation | explain | Is the agent ever told which action was right? | sentence after rl-loop; figure rl-two-ways row 2 ("a score, no answer") | carried |

### A car at traffic signals

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K17 | A self-driving car is the agent and the road with its traffic signals is the environment; at each signal there are two actions, go or stop. | example | apply | Name the agent, environment and actions of the car. | first sentences of A car at traffic signals; three-examples table | words only |
| K18 | The wanted behaviour is go on green, stop on red; following a signal earns +20 and not following it costs -100. | number | remember | What does the car earn for following a signal, and lose for breaking one? | same paragraph; figure rl-drives cells (+20, -100); rl-who-writes ("+20 or -100"); the Java code | carried |
| K19 | Drive A follows all five signals: 20 + 20 + 20 + 20 + 20 = 100. Drive B runs the third, a red light: 20 + 20 - 100 + 20 + 20 = -20. | worked example | apply | Work out the total of a drive past five signals in which the car runs the third. | figure rl-drives (both rows, running totals and totals 100 and -20); question before it; caption | carried |
| K20 | Drive A has the larger total, so it is the better drive. | principle | apply | Which of two drives is better, and how do you tell? | sentence after the formula; rl-drives total column | carried |
| K21 | With this reward, following a signal always earns more than breaking it, whatever the size of the penalty. | principle | explain | If the penalty were -1, would following a signal still earn more? | paragraph "whatever the size of the penalty, since +20 is more than even -1" | words only |
| K22 | The penalty is made large for the case where the reward also pays for something else, such as arriving quickly: running a red light might then save time and earn points, and -100 makes sure no such gain makes up for it. | reason / condition | explain | Why is the penalty made as large as -100? | same paragraph (arriving quickly; -100 makes sure no such gain makes up for it) | words only |
| K23 | A person chose both numbers. | fact | remember | Who chose +20 and -100? | same paragraph; figure rl-who-writes ("a person writes the score, +20 or -100") | carried |
| K24 | A driving system can also learn from recordings of a person driving: camera images, each paired with what the driver did with the steering wheel (post 01's driving example). Every image carries its right answer, so that is supervised learning. | example | apply | A car learns from camera images paired with a driver's steering. Which kind of learning is that, and why? | figure rl-two-ways row 1 (from recordings, supervised, image: red light, driver stops, the right answer), caption, sentence after it, link to post 01 | carried |
| K25 | The car at the signals learns another way: it drives, and is scored on what happens. | comparison | compare | How does the car at the signals learn, compared with the car learning from recordings? | figure rl-two-ways row 2 (by driving, reinforcement, runs a red light, -100) and caption | carried |
| K26 | The same task can be set up as either kind of learning; the kind depends on what the learner is given. | principle | explain | What decides the kind of learning for a task such as driving? | sentence after rl-two-ways ("the kind depends on what the learner is given") | words only |

### A dog fetching a ball

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K27 | A dog being taught to fetch is the agent; the environment is the yard, the ball and the trainer who throws it; the wanted action is bringing the ball back. | example | apply | Name the agent, environment and wanted action for the dog. | dog paragraph; three-examples table | words only |
| K28 | Bringing the ball back earns a bone (the reward); not bringing it earns nothing, a reward of zero. The goal is as many bones as possible, and over many throws the dog learns that fetching gets them. | example | apply | What does the dog get when it does not fetch, as a number? | dog paragraph; table (A bone; Most bones) | words only |
| K29 | The dog example has no penalty, because a penalty is a negative reward and getting nothing is a reward of zero. | negation / definition | explain | Is getting nothing a penalty? | dog paragraph ("a reward of zero, which is not a penalty: a penalty is negative"); table ("None: no bone is zero") | words only |
| K30 | Rewards alone are enough, because what the agent learns from is the difference between actions: fetching earns more than not fetching. | principle with a reason | explain | Why can the dog learn with no penalty at all? | dog paragraph ("learns from the difference between actions") | words only |
| K31 | The other two examples have penalties: -100 for the car that breaks a signal, -50 for the robot that reaches the fire. | number (recall) | remember | Which examples have penalties, and how large? | table (Penalty row: -100, -50); figures rl-drives and rl-robot; the dog paragraph now names the car and robot without the numbers | carried |
| K32 | A robot dog learns to move its legs the same way: each movement that keeps it upright and carries it forward earns a small reward, each fall a penalty; over many tries it keeps the movements that earn rewards and drops the others. | example | apply | How is a robot dog rewarded while it learns to walk? | robot dog paragraph | words only |
| K33 | Writing the motor commands of a good walk by hand is very hard, but it is easy to check whether the robot moved forward without falling, and that check is all the reward needs. | reason | explain | Why is reinforcement learning a good fit for teaching a robot to walk? | opening ("Nobody can write down the motor commands for a good walk, but it is easy to check ..."); Who decides ("hard to write but a result is easy to score, as with a walk") | words only |

### A robot between fire and water

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K34 | A robot stands in a room with a fire on one side and a bucket of water on the other; its task is to reach the water; reaching the fire costs 50 points, reaching the water earns 50. | example / number | remember | What does the robot get for the fire, and for the water? | robot paragraph; figure rl-robot (-50 at the fire, +50 at the water); table | carried |
| K35 | At the start the robot knows nothing about either side, so its first choice is a guess. | concept | explain | What does the robot know before its first try? | robot paragraph; figure rl-robot ("a guess") | carried |
| K36 | On its first try it walks into the fire (-50) and learns to avoid it; on the next try it goes the other way and reaches the water (+50); from then on it goes to the water. | worked example | apply | Describe the robot's first two tries and what it learns from each. | figure rl-robot (try 1 into the fire, -50; try 2 fire avoided, water, +50); question before it; caption ("from then on it goes to the water. Two tries were enough only because there were two places to go") | carried |
| K37 | Nobody told the robot that fire is dangerous or that the water is the target; it learned both from the rewards. | negation | explain | Was the robot told that fire is dangerous? | sentence after rl-robot | words only |

### The three examples together

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K38 | The three examples have the same parts. Car: road and signals; go or stop; +20 for following; -100 for breaking; the most points over a drive. Dog: yard, ball and trainer; fetch or not; a bone; no penalty (no bone is zero); the most bones. Robot: room with fire and water; move towards fire or water; +50 for the water; -50 for the fire; the most points. | comparison | compare | Fill in agent, environment, actions, reward, penalty and goal for the car, the dog and the robot. | three-examples table, cells shortened; the header row is the Agent row | carried |
| K39 | In each example the agent makes a series of decisions, and its goal is the total over the whole series. | principle | explain | What is the goal summed over? | paragraph after the table | words only |
| K40 | In these three examples each choice is scored on its own, straight after it is made. | fact | compare | When is each choice scored in the three examples? | same paragraph | words only |
| K41 | In a game or a walk it is harder: an early move changes what the agent can do later, and the reward may come only at the end, as with a game won or lost (delayed feedback, post 04). | concept | explain | Why is a game harder to learn than the car at the signals? | same paragraph, with the link to post 04's delayed feedback, and a sentence that the agent must work out which earlier moves earned an end reward, which comes later | words only |
| K42 | Reinforcement learning is meant for decisions made one after another towards a goal that lies over the whole sequence, as in game playing and robotics. | condition | apply | What kind of problem is reinforcement learning meant for? | same paragraph ("meant for such problems, decisions made one after another"); games and robots in the opening | words only |

### Who decides the reward

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K43 | The reward comes from a person; with the dog, the trainer decides when to hand out a bone. | fact | remember | Where does the reward come from? | first paragraph of Who decides the reward, which now says the reward function runs on what the environment reports, so the number arrives from the environment (step 3 of rl-loop); figure rl-who-writes ("a person writes") | carried |
| K44 | In a program, whoever builds the system writes a reward function: code that looks at what happened after each action and returns a number. | definition | remember | What is a reward function? | same paragraph (bold term) | words only |
| K45 | In a game the reward is often the game's own score. | fact | remember | What is often the reward in a game? | same paragraph | words only |
| K46 | A reward function for the car, in Java: return 20 if the move followed the light (GO on GREEN, STOP on RED), otherwise -100. | worked example | apply | Write the car's reward function in a few lines. | the Java code block, unchanged | carried (code) |
| K47 | The agent never reads the reward function's code; it only receives the number after each move. | negation | explain | Does the agent read the reward function? | comment in the code | words only |
| K48 | In ordinary programming a person writes the behaviour itself ("if the light is red, stop"); in reinforcement learning the person writes only how a result is scored, and the agent finds the behaviour by trying moves and seeing which score well. | comparison | compare | What does the person write in ordinary programming, and what in reinforcement learning? | figure rl-who-writes (two columns: the behaviour against the score, then agent tries moves, behaviour found) and caption | carried |
| K49 | When the behaviour is easy to write, as at a traffic signal, writing it by hand is simpler and exact (as post 01 says of the pass or fail rule); the car example is kept small only to show the parts. | condition | apply | Should a real traffic-signal rule be learned by reinforcement learning? | paragraph after the code, with the link to post 01 | words only |
| K50 | Reinforcement learning needs a great many tries; it is worth using when the behaviour is hard to write but a result is easy to score (the robot dog's walk, the moves of a board game). | condition | apply | When is reinforcement learning worth its many tries? | same paragraph | words only |
| K51 | The agent learns to make exactly the reward number large, whatever the person meant by it. | principle | explain | What does the agent make large: the number, or what the person meant? | sentence before rl-route; figure rl-route | carried |
| K52 | If the car can also choose its route and is rewarded only for signals followed, driving round a block with many signals again and again earns more than driving to the passenger's destination, and the agent finds that route. | worked example | apply | The car is rewarded only for signals followed and can choose its route. What does it learn? | figure rl-route (+60 in all, then it arrives, against +80 every lap, total keeps growing, never arrives), question before it, caption | carried |
| K53 | A reward for a real car would also have to score reaching the destination, safety and time taken. Writing a reward that scores what is really wanted is one of the hard parts of reinforcement learning. | principle | explain | What else must a real car's reward score, and why? | paragraph after rl-route | words only |
| K54 | How an agent turns rewards into better choices, and how rewards are designed in practice, is a topic later in this subject. | link | remember | Where are reward design and learning from rewards taught? | same paragraph | words only |
| K55 | Many jobs described as "teaching" or "training" AI models are work on large language models: models trained on very large amounts of text to produce text, such as those behind chatbots. | definition | remember | What is a large language model? | first paragraph of People paid to teach AI models (bold term) | words only |
| K56 | Some people write good answers to sample questions; each question then has its right answer, so these pairs are used for supervised learning. | fact | apply | People write good answers to sample questions. Which kind of learning uses that work? | figure rl-rlhf, column 1 (people write, question + answer, the right answers, supervised); paragraph | carried |
| K57 | Others rate or rank several answers the model gave to one question; the rankings train a second model that predicts which answers people prefer, and that model gives the rewards when the language model is trained by reinforcement learning. This is reinforcement learning from human feedback (RLHF). | procedure | explain | How do people's rankings become rewards in RLHF? | figure rl-rlhf, column 2 (people rank, ranked answers, train, preference model, rewards, reinforcement); paragraph names RLHF | carried |
| K58 | Some of this work feeds reinforcement learning and some feeds supervised learning; in both, people decide what counts as a good answer. | principle | compare | Which kinds of learning does paid AI-teaching work feed, and who decides what is good? | figure rl-rlhf (both columns); "Either way, people decide what counts as a good answer" | carried |

### How it differs from supervised and unsupervised learning

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K59 | The three kinds of learning differ in what the learner is given to learn from. | principle | compare | What tells the three kinds of learning apart? | first sentence of How it differs | words only |
| K60 | Supervised (post 05): a table of examples, each with its right answer in the label column; the goal is the right answer for new rows. | definition (recall) | compare | What is a supervised learner given, and what is its goal? | list item 1, with the link to post 05 | words only |
| K61 | Unsupervised (post 06): a table of examples with no answers; the goal is to find structure, such as groups of similar rows. | definition (recall) | compare | What is an unsupervised learner given, and what is its goal? | list item 2, with the link to post 06 | words only |
| K62 | Reinforcement: no table prepared in advance and no label column; the agent produces its own experience by acting; the only feedback is a reward or penalty; the goal is the largest total reward. | definition | compare | Where does a reinforcement learner's experience come from? | list item 3 | words only |
| K63 | A reward says how good a result was, without saying what the right action would have been (post 04). | negation | explain | What does a reward not tell the agent? | What a penalty tells the agent, paragraph after the figure; figure rl-choices | carried |
| K64 | The robot in the fire learns only that the fire was wrong: with two choices that leaves the water, but with twenty choices a penalty rules out only the one that was tried. | principle (worked) | apply | With twenty choices, what does one penalty rule out? | figure rl-choices (two choices: 1 ruled out, 1 left; twenty: 1 ruled out, 19 left), question before it, caption (which also says a place always gives the same reward) | carried |
| K65 | All three kinds train on data: a supervised learner fits a model to its labelled rows; a clustering method fits its clusters to the unlabelled rows, and that is its training; an agent trains as it acts, improving its choices as rewards come in. | principle | explain | Does a clustering method train? Does an agent? | paragraph after the list | words only |
| K66 | Only supervised learning has supervision: a right answer for each example, supplied with the data. | definition | explain | What does only supervised learning have? | same paragraph | words only |
| K67 | Boosting and bagging combine many models into one; such methods are called ensemble methods. | definition | remember | What are boosting and bagging? | sentence before rl-ensemble (bold term) | words only |
| K68 | Bagging trains many models, each on a different random sample of the training data, and lets them vote. | definition | remember | How does bagging build its models? | figure rl-ensemble, bagging panel (training data, three models, vote, each on a random sample) and caption | carried |
| K69 | A random forest is bagging over decision trees (each tree a learned chain of yes or no questions), each tree also using a random choice of features at each split, the point where it asks a question. | definition | remember | What is a random forest? | paragraph after rl-ensemble | words only |
| K70 | Boosting trains models one after another, each concentrating on the examples the earlier ones got wrong. | definition | remember | How does boosting differ from bagging? | figure rl-ensemble, boosting panel (model 1 to model 3, each on earlier mistakes, then a weighted vote) and caption | carried |
| K71 | Both are usually used for supervised learning, and neither involves an agent or rewards; ensemble methods come later in this subject. | negation | explain | Is a random forest reinforcement learning? | paragraph after rl-ensemble | words only |

### The kinds of learning side by side

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K72 | The kinds of learning can be set out by the target (the answer column, also called the label) and by the task that results. | concept | compare | By what two things can the kinds of learning be set out? | first sentence of The kinds of learning side by side; the table's columns | carried (table) |
| K73 | Regression: the target is a number; classification: the target is a category (post 05). | definition (recall) | remember | What is the target in regression, and in classification? | same paragraph; table rows 1 and 2 | carried (table) |
| K74 | Clustering sorts rows into groups so that rows in the same group are close and rows in different groups far apart; association finds rules such as "people who buy bread tend to buy butter" (post 06). | definition (recall) | remember | What do clustering and association each find? | same paragraph; table rows 3 and 4. The links to posts 05 and 06 now sit in How it differs | carried (table) |
| K75 | The two standard algorithms for finding association rules are Apriori and FP-growth. | fact | remember | Name the two standard algorithms for association rules. | same paragraph | words only |
| K76 | Semi-supervised learning, in which only some rows have labels, is the subject of week 2 post 03. | link | remember | What is semi-supervised learning, and where is it taught? | same paragraph ("the subject of the next post"), with the link to post 03 | words only |
| K77 | Control means choosing actions one after another to steer something towards a goal; it is the kind of problem reinforcement learning is used for. | definition | remember | What is control? | same paragraph; table rows 7 and 8 (Reinforcement, Control) | carried (table) |
| K78 | The table: supervised, number, regression, house price; supervised, category, classification, tumour from a scan; unsupervised, none, clustering, customer segments; unsupervised, none, association, items bought together; semi-supervised, a category known for some rows, classification, sorting documents by topic; semi-supervised, none but hints such as "two positions recorded one after another by the same car are usually in the same lane", clustering, lanes of a road from GPS positions; reinforcement, none (rewards instead), control, driverless cars; reinforcement, none, choosing actions, which offer to show each customer. (Post 03 links to the lane-finding row.) | comparison | compare | Give the kind, target and task for finding lanes from cars' GPS positions, and for choosing which offer to show each customer. | the table, unchanged; the paragraph above it now says why the offers row is choosing actions and not control (one decision, scored at once) | carried (table) |

### Test yourself (old)

| # | Knowledge point | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K79 | TY1: a program learning chess from positions labelled with a grandmaster's move is supervised learning; it would be reinforcement learning if it played games and learned from winning and losing. | apply | apply | TY1 itself | Test yourself 1, unchanged | carried |
| K80 | TY2: eight signals, one broken: 7 x 20 - 100 = 40; all eight followed: 8 x 20 = 160, which is 120 more. | apply | apply | TY2 itself | Test yourself 2, unchanged | carried |
| K81 | TY3: thermostat: agent the controller; environment the room with its heater and the weather outside; actions switching the heater on and off; reward a number for each minute, positive when the room is at the set temperature. | apply | apply | TY3 itself | Test yourself 3, unchanged | carried |
| K82 | TY4: a cleaning robot rewarded +1 per piece of dirt picked up could tip dirt out and pick it up again; a better reward scores how clean the room is. | apply | apply | TY4 itself | Test yourself 4, unchanged | carried |
| K83 | TY5: a clustering method trains (it fits its clusters to the rows) but has no supervision. | apply | apply | TY5 itself | Test yourself 5, unchanged | carried |

Kinds that need words, not only a picture: definitions, negations, conditions, general
rules, exact numbers to remember, reasons.

## Extra questions

- Q: The dog gets nothing when it does not fetch. Is that a penalty?
  A: No. Getting nothing is a reward of zero; a penalty is a negative reward. A figure that puts "no bone" beside the penalties of the other examples could plant "yes".
- Q: After one penalty, does an agent always know the right action?
  A: No. With two choices, ruling out one leaves the other; with twenty, one penalty rules out only the one that was tried. The fire and water figure, with its two tries, could plant "one try is enough".
- Q: If the car's penalty for breaking a signal were -1 instead of -100, and the reward paid only for signals, would following a signal still earn more than breaking it?
  A: Yes: +20 is more than -1. The large penalty matters only when the reward also pays for something else, such as arriving quickly.
- Q: Does the car agent read its reward function to find out what is wanted?
  A: No. It only receives the number after each move.
- Q: Is a random forest a kind of reinforcement learning?
  A: No. It is an ensemble method (bagging over decision trees), usually for supervised learning, with no agent and no rewards.
- Q: A drone is rewarded +1 for every second it stays in the air, and is meant to deliver a parcel. What might it learn that its designer did not want?
  A: To hover in place for as long as it can, since that earns the most; the reward should also score delivering the parcel. (New case.)
- Q: A program plays noughts and crosses and receives +1 for a win, -1 for a loss and 0 for a draw, only when the game ends. When does each move get scored, and what is the goal?
  A: No move gets a score of its own; the one reward comes at the end (delayed feedback). The goal is the largest total reward, here winning. (New case.)
- Q: A shop learns which of three offers to show each customer, and is rewarded when the customer clicks. Which kind of learning and which task is that?
  A: Reinforcement learning, choosing actions: the shop acts (shows an offer) and is scored by the click; nobody says which offer was right. (New case.)

## Checks on the new version

- General rules: the rule that one penalty rules out only the action tried is shown with two cases (two choices and twenty, figure rl-choices), so the robot's two tries do not suggest that one try is always enough. "Following always earns more whatever the penalty" and "the kind of learning depends on what the learner is given" are stated in words beside their one drawn case.
- Other direction: in rl-route the counts of signals (3 on the road, 4 round the block) match the numbers on the figure (+60, +80 a lap); the sizes of the road and the block mean nothing. In rl-ensemble the three models are an arbitrary number; boosting's chain could suggest that model 3 alone is the result, and the sentence before the figure says both methods combine many models into one. In rl-loop the two step-3 arrows are nested only so they do not cross. In rl-drives the running total under each cell is the sum so far, labelled "so far".
- New numbers not in the old version: rl-route's +60 in all (three signals) and +80 a lap (four signals), worked out from the +20 reward; the car turns off to the block before the first road signal, so no road signal counts on the loop route. rl-choices' twenty-choice room is scored -50, as for the robot.
- Accent colour: it marks what to look at in each figure, good or bad, and the rl-loop caption says so once.
- Arrows: every arrow means "flows to" (what travels, or what comes next). The loop figure, the first in the post, shows it by what travels each way.
- New questions added to Test yourself: 6 (draw the loop). Question 1 is the "which fits" question; question 5 comes from post 06.

## Blind test result

Run by the coordinator on 2026-12-04 (`checks/02-blind-test.md`). All 91 questions (K1 to K83 and the 8 extra questions) were answerable: 32 of the K rows from the figures and captions alone, 51 needing the prose, none not answerable; 2 of the 8 extra questions from the figures. Every number in the post and its figures checked out.

Faults it found, and what changed:

| Fault | Change |
| --- | --- |
| rl-loop: the reward comes from the environment, but "Who decides the reward" says it comes from a person | One sentence in Who decides the reward: the function runs on what the environment reports, so the number reaches the agent from the environment, as in step 3 of the loop |
| rl-robot: "from then on it goes to the water" after two tries clashes with "a great many tries" | Caption adds "Two tries were enough only because there were two places to go" |
| rl-choices: "1 ruled out" assumes an action always earns the same reward | Caption adds "and a place always gives the same reward" |
| rl-route: +80 beside +60 invites comparing the two numbers; the first road signal was counted on one route only | Labels now read "+80 every lap", "total keeps growing", "never arrives" and "+60 in all, then it arrives"; the car turns off before the first road signal; the caption says the total keeps growing |
| rl-ensemble: boosting ended at model 3 with no combining step | Arrows from each boosting model to a "weighted vote" box; the caption says boosting combines them in a weighted vote |
| rl-two-ways: the rows showed different moments | Both rows are now at a red light ("image: red light" to "driver stops", and "runs a red light" to -100); the caption says "The same moment, a red light" |
| Accent marked penalties in some figures and both signs in others | The rl-loop caption says once that the accent marks what to look at, good or bad |
| K76: only the link said where semi-supervised learning is taught | "the subject of the next post" |
| X8: why the offers row is choosing actions and not control | One sentence: one decision, scored at once, so choosing actions; still reinforcement learning because the system learns only from the scores of its own choices |
| X7: how a reward that comes only at the end improves earlier moves | One sentence: the agent has to work out which earlier moves earned it, and how comes later in this subject |

## Outcome

- Dropped on purpose, and why: nothing of substance. Shortened: the child analogy keeps "as a child learns to walk" and loses "tries, fails, tries again and keeps what works", which trial and error already says (K8); the dog section no longer repeats -100 and -50, which the table and figures carry (K31).
- Moved: the aside "Two ways to learn driving" became figure rl-two-ways and a paragraph; the aside "People paid to teach AI models" became a subsection with figure rl-rlhf; the aside "Combining models is a different idea" became a subsection with figure rl-ensemble (a figure cannot sit in an aside). "What a penalty tells the agent" (K63, K64) moved up from How it differs, to follow the robot it refers to. The links to posts 05 and 06 now sit only in How it differs.
- Still open: the three-examples table is tall at 375 wide (four narrow columns); a figure would break the house label limit, so it stays a table.
