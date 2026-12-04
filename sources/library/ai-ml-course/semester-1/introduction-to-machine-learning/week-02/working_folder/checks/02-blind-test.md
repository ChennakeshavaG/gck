# Blind test: week 2 post 02, after the picture-first rewrite

Blind test report: week-02/02-reinforcement-learning.md

How I read it: in pass 1 I used only the SVG shapes, the visible labels and the captions, and ignored the aria-labels. In pass 2 I used the prose, the tables, the Java block and the Answers aside. The post has no demos. I edited nothing and saved nothing.

Result: of K1 to K83, 32 can be answered from the figures and captions alone, 51 need the prose, and 0 are not answerable. Of X1 to X8, 2 can be answered from the figures and 6 need the prose.

Key: F = figures and captions alone; P = needs the prose; N = not answerable.

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | An agent learns by trial and error. It acts, gets a score (a number, plus or minus) and changes how it chooses. It is given scores, not right answers | F | rl-who-writes caption: "in reinforcement learning it is only the score, and the agent finds the behaviour by trying moves"; rl-loop caption: "the agent uses the reward to change how it picks its next action" | The prose gives the one-line definition: "learns from checks like this, by trial and error" |
| K2 | A number sent back after each action, plus for good, minus for bad | F | rl-loop: "3 reward", "a number, + or -" | Prose: "a number that is positive for a good result" |
| K3 | A negative reward, such as -100 or -50 | F | rl-drives caption: "The penalty at signal 3 drops drive B's total from 40 to -60", with "-100" in the signal 3 box | Prose: "a negative reward, for a bad result, is a penalty" |
| K4 | It uses each reward to change how it picks its next action, and so does more of what scored well | F | rl-loop: "4 adjusts how it chooses"; rl-robot caption: "from then on it goes to the water" | Prose: "Over many tries it does more of what earned high rewards" |
| K5 | No. It gets only a score for the move it made | F | rl-two-ways: "a score, no answer"; caption: "the car gets only a score for the move it made" | |
| K6 | Playing a game, moving a robot, driving a car. Each is a series of decisions that leads to a goal | P | "It suits a series of decisions that leads to a goal, as in playing a game, moving a robot or driving a car." | The figures show a car and a robot but never group the three |
| K7 | In "Three kinds of learning", with a rat in a cage | P | "Three kinds of learning introduced it with a rat in a cage." | |
| K8 | A child learning to walk, by trial and error | P | "by trial and error, as a child learns to walk" | |
| K9 | What it sees now, and a reward | F | rl-loop: "3 what it sees now", "3 reward" | |
| K10 | The largest total reward over all its actions | P | "The agent's goal is the largest total reward over all its actions." | The rl-route caption hints at it but does not state it |
| K11 | A reward makes the behaviour that earned it more likely, which is to say it reinforces it | P | "A reward makes the behaviour that earned it more likely, or reinforces it, hence the name." | |
| K12 | total reward = r_1 + r_2 + ... + r_n. r_1 is the reward after the first action, r_n the reward after the last, and n the number of actions | P | Formula block, then "Here r_1 is the reward after the first action, and so on up to r_n after the last, where n is the number of actions." | rl-drives shows a running sum ("so far") but no formula |
| K13 | It lowers the total | F | rl-drives caption: "drops drive B's total from 40 to -60" | Prose: "A penalty lowers the total" |
| K14 | What the agent sees now, and the reward. The agent uses the reward to change how it picks its next action | F | rl-loop caption: "The environment sends back two things, and the agent uses the reward to change how it picks its next action." | |
| K15 | A game's loop reads the state, applies a move and draws the result, but has no step 4: it never changes how it chooses | P | "A game's update loop has the same shape (read where everything is, apply a move, draw the result), without step 4." | |
| K16 | No | F | rl-two-ways: "a score, no answer" | Prose: "The agent is never told which action was right" |
| K17 | Agent: the self-driving car. Environment: the road with its traffic signals. Actions: go or stop at each signal | P | "A self-driving car is the agent, and the road with its traffic signals is the environment. At each signal the car can go or stop" | No figure names the parts of the car example |
| K18 | +20 for following a signal, -100 for breaking one | F | rl-drives: "+20" at every signal of drive A, "-100" above "ran a red light"; rl-who-writes: "+20 or -100" | "Following" is read off drive A; the rl-route caption says "Rewarded only for signals followed" |
| K19 | 20 + 20 - 100 + 20 + 20 = -20 | F | rl-drives drive B: "so far" row "20, 40, -60, -40, -20", total "-20" | |
| K20 | Drive A, because its total is larger (100 against -20) | P | "the drive with the larger total, A, is the better one." | rl-drives gives both totals, but the rule that the larger total is better is only in the prose |
| K21 | Yes, because +20 is more than -1 | P | "whatever the size of the penalty, since +20 is more than even -1." | |
| K22 | In case the reward also pays for something else, such as arriving quickly. -100 makes sure no such gain makes up for running a red light | P | "The penalty is made large in case the reward also pays for something else, such as arriving quickly ... -100 makes sure no such gain makes up for it." | |
| K23 | A person | F | rl-who-writes: "a person writes", "the score", "+20 or -100" | Prose: "A person chose both numbers." |
| K24 | Supervised learning, because each image comes with the right answer, what the driver did | F | rl-two-ways: "from recordings", "supervised", "camera image" to "steer left", "the right answer" | |
| K25 | By driving it gets only a score for the move it made (reinforcement). The recordings give the right answer for each image (supervised) | F | rl-two-ways rows: "by driving ... reinforcement ... a score, no answer" against "from recordings ... the right answer" | |
| K26 | What the learner is given, not the task | P | "The same task can be set up as either kind: the kind depends on what the learner is given." | The rl-two-ways caption ("The same task, learned two ways") points that way but does not state the rule |
| K27 | Agent: the dog. Environment: the yard, the ball and the trainer. Wanted action: bringing the ball back | P | "A dog learning to fetch is the agent, and the yard, the ball and the trainer who throws it are the environment. Bringing the ball back earns a bone." | The dog has no figure |
| K28 | Zero | P | "Not bringing it earns nothing, a reward of zero" | |
| K29 | No. A penalty is negative | P | "which is not a penalty: a penalty is negative." | |
| K30 | It learns from the difference between actions, and fetching earns more than not fetching | P | "Rewards alone are enough, because the agent learns from the difference between actions, and fetching earns more than not fetching." | |
| K31 | The car (-100 for a signal broken) and the robot (-50 at the fire). The dog has none | P | "The car and the robot below have penalties as well."; table row Penalty: "-100 a signal broken", "None: no bone is zero", "-50 at the fire" | The figures give -100 and -50, but not that the dog has no penalty |
| K32 | A small reward for each movement that keeps it upright and carries it forward, and a penalty for each fall | P | "a small reward for each movement that keeps it upright and carries it forward, a penalty for each fall." | |
| K33 | Nobody can write the motor commands for a good walk, but it is easy to check whether the robot moved forward without falling | P | "Nobody can write down the motor commands for a good walk, but it is easy to check whether a robot moved forward without falling." | |
| K34 | -50 for the fire, +50 for the water | F | rl-robot: "-50" under fire, "+50" under water | |
| K35 | Nothing about either side, so its first move is a guess | F | rl-robot: "a guess"; caption: "The robot's first guess" | Prose says it outright: "It knows nothing about either side" |
| K36 | Try 1: it guesses, goes into the fire for -50, and avoids the fire after that. Try 2: it reaches the water for +50, and from then on it goes to the water | F | rl-robot caption: "The robot's first guess takes it into the fire, for -50. On the next try it avoids the fire and reaches the water, for +50, and from then on it goes to the water." | |
| K37 | No. It learned that from the rewards | P | "Nobody told the robot that fire is dangerous or that the water is the target. It learned both from the rewards." | "a guess" implies it, but the figure says nothing about being told |
| K38 | Car: road, signals; go or stop; +20 a signal followed; -100 a signal broken; most points over a drive. Dog: yard, ball, trainer; fetch or not; a bone; none (no bone is zero); most bones. Robot: room, fire, water; go to fire or water; +50 at the water; -50 at the fire; most points | P | The table after rl-robot | The Agent row is used as the table's header row |
| K39 | A series of decisions, meaning all of the agent's actions (for the car, one drive) | P | "the goal is the total over a series of decisions"; table: "Most points over a drive" | |
| K40 | Each on its own, straight after it is made | P | "each choice is scored on its own, straight after it is made." | |
| K41 | An early move changes what the agent can do later, and the reward may come only at the end | P | "an early move changes what the agent can do later, and the reward may come only at the end, a game won or lost" | |
| K42 | Decisions made one after another towards a goal over the whole sequence | P | "Reinforcement learning is meant for such problems, decisions made one after another towards a goal over the whole sequence." | |
| K43 | From a person, who decides the score. In the loop, the environment sends it back | F | rl-who-writes: "a person writes", "the score"; rl-loop: the reward arrow comes from "Environment" | Prose: "The reward comes from a person". See figure note 1 |
| K44 | Code, written by whoever builds the system, that looks at what happened after each action and returns a number | P | "whoever builds the system writes a reward function, code that looks at what happened after each action and returns a number." | The term is not in any figure |
| K45 | The game's own score | P | "In a game the reward is often the game's own score." | |
| K46 | If the move follows the light (go on green, stop on red), return 20; otherwise return -100 | P | Java block: "return followed ? 20 : -100;" | |
| K47 | No. It only receives the number after each move | P | Code comment: "The agent never reads this code. It only receives the number after each move." | |
| K48 | Ordinary code: the behaviour itself ("if red, stop"). Reinforcement learning: only the score, and the agent finds the behaviour | F | rl-who-writes caption: "In ordinary code it is the behaviour itself; in reinforcement learning it is only the score" | |
| K49 | No. That rule is easy to write by hand, which is simpler and exact. The car only shows the parts | P | "When the behaviour is easy to write, as at a traffic signal, writing it by hand is simpler and exact ... the car only shows the parts." | |
| K50 | When the behaviour is hard to write but a result is easy to score | P | "worth them when the behaviour is hard to write but a result is easy to score, as with a walk or a board game." | |
| K51 | The number | P | "The agent makes exactly this number large, whatever the person meant by it." | rl-route shows one case, but the general rule is in the prose |
| K52 | To circle a block of signals and never reach the destination | F | rl-route caption: "the car earns more by circling a block of signals than by driving to the destination, so circling is what it learns"; labels "+80 every lap", "never arrives" | |
| K53 | Reaching the destination, safety and time taken, because the agent makes large only what the reward scores | P | "A real car's reward would also have to score reaching the destination, safety and time taken." together with "The agent makes exactly this number large" | |
| K54 | Later in this subject | P | "How an agent turns rewards into better choices, and how rewards are designed in practice, come later in this subject." | |
| K55 | A model trained on very large amounts of text to produce text, such as those behind chatbots | P | "models trained on very large amounts of text to produce text, such as the ones behind chatbots." | |
| K56 | Supervised learning, because each question comes with its right answer | F | rl-rlhf: "people write", "question + answer", "the right answers", "supervised" | |
| K57 | The rankings train a preference model, and that model gives the rewards for reinforcement learning | F | rl-rlhf caption: "Rankings train a preference model, which gives the rewards for reinforcement learning." | What the preference model predicts ("which answers people prefer") and the name RLHF are only in the prose |
| K58 | Supervised and reinforcement learning. People decide what is good | F | rl-rlhf columns: "people write ... supervised" and "people rank ... reinforcement" | The prose states the second half: "Either way, people decide what counts as a good answer." |
| K59 | What the learner is given | P | "The three kinds of learning differ in what the learner is given" | |
| K60 | A table of examples with the right answers in a label column. Goal: the right answer for new rows | P | "a table of examples with the right answers in a label column. The goal is the right answer for new rows." | |
| K61 | A table with no answers. Goal: structure, such as groups of similar rows | P | "a table with no answers. The goal is structure, such as groups of similar rows." | |
| K62 | From its own actions. No table is prepared in advance | P | "no table prepared in advance. The agent makes its own experience by acting" | rl-loop suggests it but does not say it |
| K63 | What the right action would have been | F | rl-two-ways: "a score, no answer" | Prose: "It does not say what the right action would have been" |
| K64 | Only the place that was tried. Nineteen are still untried | F | rl-choices: "1 ruled out, 19 left"; caption: "One penalty rules out only the place that was tried" | |
| K65 | Yes to both. A clustering method fits its clusters to the rows; an agent trains as it acts | P | "a clustering method fits its clusters to unlabelled rows, which is its training. An agent trains as it acts" | |
| K66 | Supervision: a right answer for each example, supplied with the data | P | "Only supervised learning has supervision: a right answer for each example, supplied with the data." | |
| K67 | Ways to build several models and combine them (ensemble methods) | F | rl-ensemble: three "model" boxes into "vote"; "model 1" to "model 3" | The name "ensemble methods" and "combine many models into one" are only in the prose |
| K68 | Side by side, each on its own random sample of the training data, and then they vote | F | rl-ensemble caption: "Bagging trains its models side by side, each on its own random sample of the training data, and lets them vote." | |
| K69 | Bagging over decision trees, where each tree also uses a random choice of features at each split | P | "A random forest is bagging over decision trees ..., in which each tree also uses a random choice of features at each split" | |
| K70 | Boosting trains models one after another, each on the examples the earlier ones got wrong. Bagging trains them side by side on random samples | F | rl-ensemble caption: "Boosting trains them one after another, each concentrating on the examples the earlier ones got wrong." | |
| K71 | No. It is bagging, which is used for supervised learning and has no agent or rewards | P | "Both methods are usually used for supervised learning, and neither involves an agent or rewards." | |
| K72 | The target, and the task that results | P | "set out by the target (the answer column, or label) and the task that results." | |
| K73 | Regression: a number. Classification: a category | P | "In regression the target is a number, and in classification a category." | |
| K74 | Clustering finds groups of rows that are close within a group and far apart between groups. Association finds rules such as bread with butter | P | "Clustering sorts rows into groups ... Association finds rules such as 'people who buy bread tend to buy butter'" | |
| K75 | Apriori and FP-growth | P | "its two standard algorithms are Apriori and FP-growth." | |
| K76 | Learning in which only some rows have labels. It is taught in its own post, which the sentence links to | P | "In semi-supervised learning only some rows have labels." (the term is a link) | Only the link address shows that the post is week 2, post 3. The visible text does not say where it is |
| K77 | Choosing actions one after another to steer something towards a goal | P | "Control means choosing actions one after another to steer something towards a goal." | |
| K78 | Lanes: semi-supervised; target none, but a few hints about which rows go together; task clustering. Offers: reinforcement; target none, rewards instead; task choosing actions | P | Last table, rows 6 and 8 | |
| K79 (TY1) | No. Each position carries its right answer, so it is supervised learning | F | rl-two-ways, by analogy: a "camera image" with "the right answer" is labelled "supervised" | The Answers aside agrees |
| K80 (TY2) | 7 x 20 - 100 = 40. Following all eight earns 160, which is 120 more | F | rl-drives values "+20" and "-100" | The Answers aside agrees, and the sums are right |
| K81 (TY3) | Agent: the thermostat's controller. Environment: the room, with its heater and the weather. Actions: heater on or off. Reward: a number each minute, positive when the room is at the set temperature | F | rl-loop: "Agent" sends "1 action" to "Environment", which "2 changes" and sends back "3 reward" | The prose gives the definitions: "The agent is the learner that acts, and the environment is everything it acts on". The Answers aside agrees |
| K82 (TY4) | It could tip dirt out and pick it up again, scoring high while the room stays dirty | F | rl-route caption, by analogy: rewarded only for signals, "circling is what it learns" | The prose rule is K51 |
| K83 (TY5) | Yes. Fitting its clusters to the rows is its training. What it lacks is supervision | P | "a clustering method fits its clusters to unlabelled rows, which is its training." | |
| X1 | No. Zero is not negative | P | "a reward of zero, which is not a penalty: a penalty is negative." | |
| X2 | No. A penalty rules out only the action tried, so with many choices many are left | F | rl-choices: "1 ruled out, 19 left" | |
| X3 | Yes, because +20 is more than -1 | P | "whatever the size of the penalty, since +20 is more than even -1." | |
| X4 | No | P | Code comment: "The agent never reads this code." | |
| X5 | No | P | "neither involves an agent or rewards." | |
| X6 | To stay in the air as long as it can and never deliver, because the reward counts seconds aloft and not delivery | F | rl-route by analogy: "+80 every lap", "never arrives" | |
| X7 | No move is scored until the game ends; the final +1, -1 or 0 is the only reward. The goal is the largest total, which here means winning | P | "the reward may come only at the end, a game won or lost"; "The agent's goal is the largest total reward over all its actions." | How the final reward is shared back over the earlier moves is not in the post. It says that comes later |
| X8 | Reinforcement learning; the task is "choosing actions" | P | Table row: "Reinforcement", "None: rewards instead", "Choosing actions", "Choosing which offer to show each customer" | The post does not say how "choosing actions" differs from "control" |

Not answerable: none. Three answers are thin:
- K76: where semi-supervised learning is taught. The visible text gives only a link. The place (week 2, post 3) is in the link address, which a reader does not see.
- X8: the table gives the answer, but the post never says why offer choosing is "choosing actions" and not "control". I know from outside the post that it is one decision per customer, scored at once, while control is a sequence of decisions. The post also says reinforcement learning is "meant for" sequences, so a reader may wonder why a one-step choice belongs here.
- X7: the post covers when the reward comes and what the goal is. It leaves for later how a reward that comes only at the end improves the earlier moves.

Gaps (questions I could answer from my own knowledge but not from the post): none in full. The parts missing from K76, X7 and X8 are the gaps.

Number check: every number in the post and its figures agrees.
- rl-drives: drive A runs 20, 40, 60, 80, 100 and totals 100. Drive B runs 20, 40, -60, -40, -20 and totals -20. The caption ("from 40 to -60", "ends at -20, against 100") matches. The signal numbers line up with the box centres.
- The car's +20 and -100 agree in the prose, rl-drives, rl-two-ways, rl-who-writes, the Java (20 and -100) and the table.
- The robot's +50 and -50 agree in the prose ("earns 50 points; the fire costs 50"), rl-robot and the table.
- rl-choices: the top row has 2 boxes and the bottom row has 20, the same size and evenly spaced (step 14.42, the last box ending at the right margin). "1 ruled out, 1 left" and "1 ruled out, 19 left" are right.
- rl-route: 3 signals on the road and 4 on the block (7 in all). "+60" is 3 x 20 and "+80 every lap" is 4 x 20, both consistent with +20 a signal. Every signal sits on its line.
- rl-loop: steps 1 to 4 are all labelled, and each arrow starts and ends at the right box.
- TY2: 7 x 20 - 100 = 40; 8 x 20 = 160; 160 - 40 = 120.
- No figure draws a value to scale, so no length or position has to match a number.

Figures that may suggest something wrong:
1. rl-loop: the reward arrow starts at the Environment box, but "Who decides the reward" opens with "The reward comes from a person". For the dog the two fit, because the trainer is listed as part of the environment. For the car, the post never says where the person's reward function sits in the loop, so a reader may ask which one gives the reward.
2. rl-robot: the caption ends "from then on it goes to the water", so learning is settled after one penalty and one reward. Read as a rule, that clashes with "Reinforcement learning needs a great many tries". In the next section, rl-choices shows that two tries were enough because there were only two places to go, but the robot figure does not say so.
3. rl-choices: "1 ruled out" treats one score as final. That holds only if the same action always earns the same reward. The post assumes this but never says it.
4. rl-route: "+80 every lap" sits close to "+60, then it arrives", which invites a reader to compare 80 with 60. The real reason is that laps repeat ("never arrives"), so the total has no limit. The car also passes the first road signal (+20) before it turns off to the block, and the labels leave that out. It does not change the conclusion.
5. rl-ensemble: the boosting row ends at "model 3" with no step that combines the models, while the bagging row ends in "vote". A reader may take model 3 alone as boosting's result. Neither the figure nor the caption says how boosting combines its models.
6. rl-two-ways: the two rows show different moments, a steering choice and a red light, though the caption says "The same task". A reader may wonder why the reinforcement row is not about steering. This is minor.
7. Colour: the accent colour marks penalties in rl-drives (-100, -60) and rl-choices (the tried box, -50). In rl-robot it marks both -50 and +50, and in rl-two-ways both "steer left" and "-100". So accent means "look here", not "negative", but a reader who learns accent means penalty from rl-drives may stumble at rl-robot. This is minor.
