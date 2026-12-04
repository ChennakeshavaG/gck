# Blind test: week 1 post 04, after the picture-first rewrite


I read only `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning.md`. I ran no git and edited nothing. Pass 1 used only the eight figures (their visible text and shapes, with aria-labels ignored) and their captions. Pass 2 used the whole post.

Results for the 56 questions (K1 to K53, X1 to X3):

- answered from the figures and captions alone: 24
- needed the prose: 32
- not answerable: 0

Every number in the post and its figures agrees (details at the end).

## Answers

| Q | Answer | From | Quote that carries it | Note |
| --- | --- | --- | --- | --- |
| K1 | How much the data tells the learner about the right answers. It sorts learning into three main kinds. | needs the prose | "How much the data tells it about the right answers is called the level of supervision, and it sorts machine learning into three main kinds." | The levels caption uses the term ("three levels of supervision", "10 of 10 labelled") but does not define it, and its three levels are a different three (see figure note 1). |
| K2 | Supervised, unsupervised, reinforcement. | figures alone | kinds: row names "supervised", "unsupervised", "reinforcement"; caption "The three kinds, one per row" | |
| K3 | Each row together with its right answer, in a label column. | figures alone | kinds: columns "visits", "spent", "label"; note "told: the right answer"; caption "Only supervised learning has a label column" | |
| K4 | Groups of similar rows. | figures alone | buttons: "unsupervised", with the heap split "by colour" and "by shape" | The word "structure" appears only in the prose: "looks for structure in them, such as groups of similar rows". |
| K5 | No table of examples. It acts and receives a score. | figures alone | kinds caption "reinforcement learning has no table"; row text "the learner acts", "told: a score, maybe late" | The prose says "a reward or a penalty". |
| K6 | Supervised and unsupervised. | needs the prose | "Most of this subject is about the first two kinds." | |
| K7 | A row is a sample, a column is a feature, and the answer column is the label. | needs the prose | "a row is a sample, a column is a feature, and the answer column is the label." | The figures show a "label" column and the customers caption says "features", but no figure uses the word "sample". |
| K8 | Supervised: the right answer. Unsupervised: nothing. Reinforcement: a score, maybe late. | figures alone | kinds: "told: the right answer", "told: nothing", "told: a score, maybe late" | |
| K9 | When every sample has a label. Labelled data is a set of rows that each carry their answer. | figures alone | levels: "supervised", "10 of 10 labelled"; caption "A labelled row is drawn as its class" | The term "labelled data" appears only in the prose: "Such data is called labelled data." |
| K10 | Yes. | needs the prose | "and so is a table of tumours, each marked benign or malignant." | |
| K11 | It compares the model's answer with the label and changes the model to come closer to it. | figures alone | supervise caption "The model's answer is compared with the label, and the model is changed to come closer to it."; boxes "answer: pass", "label: fail", "compare", "change the model" | The prose adds that this is done "for every sample". |
| K12 | The labels act like a supervisor who knows every right answer. | needs the prose | "The labels act like a supervisor who knows the right answer to every practice example, which is where the name comes from." | |
| K13 | When there is no label. | figures alone | kinds: "no label", "told: nothing"; levels: "unsupervised", "0 of 10 labelled" | |
| K14 | Spent a month. | figures alone | customers: "spent a month, rupees"; kinds column "spent" | |
| K15 | What kind of customer each one is, and how many kinds there are. | needs the prose | "No column says what kind of customer each one is, or how many kinds there are." | The buttons caption "nothing says which split was wanted" is close, but it is about buttons. |
| K16 | Low spenders: customers 2 and 4 (1,500 and 3,000), average 2,250 rupees. Big spenders: customers 1 and 3 (8,000 and 11,000), average 9,500 rupees. | needs the prose | table rows "6,00,000 \| 2 \| 1,500" and "9,00,000 \| 8 \| 3,000"; customers figure "low spenders", "big spenders" | Customer 4's 3,000 appears only in the prose table. The figure's dots carry no values, and the kinds table has only three customers. The post never asks for averages, so the reader has to work them out. |
| K17 | Customer 4. | figures alone | customers: "4 now goes with 3"; caption "by visits, customer 4 joins customer 3" | |
| K18 | Clustering. | needs the prose | "Finding groups like these among thousands of rows is called clustering." | |
| K19 | Both splits are reasonable, and nothing in the data says which one is right. | needs the prose | "Both splits are reasonable, and nothing in the data says which one is right, so the learner gets no feedback from outside." | |
| K20 | The method judges a grouping by its own measure, such as how close the rows in a group are. A person decides what the groups mean. | needs the prose | "A clustering method judges a grouping by its own measure, such as how close the rows in each group are to one another, and a person then reads the groups and decides what they mean." | |
| K21 | In "Unsupervised learning" (week 1), continued in "Choosing a clustering" (week 2). | needs the prose | "[Unsupervised learning] shows how, and [Choosing a clustering] continues it in week 2." | |
| K22 | The person working on the problem. | needs the prose | "the person working on the problem decides which column is the answer." | |
| K23 | Add a label, or use unsupervised learning. | needs the prose | "there are two choices: add a label, or use unsupervised learning." | |
| K24 | Supervised learning. | figures alone | kinds: the customer table with a "label" column (big, low, big) in the "supervised" row; caption "Only supervised learning has a label column" | The prose confirms it: "With "big spender" or "low spender" written against every customer, as in the opening figure, predicting the kind of a new customer would be supervised learning." |
| K25 | From its own actions and what comes back from them. | figures alone | kinds caption "reinforcement learning has no table"; row text "the learner acts"; rat caption "The rat acts on its cage, the cage sends back a reward" | The figures imply this. The prose says it directly: "The learner makes its own experience by acting". |
| K26 | Reinforcement learning. The win or loss at the end of each game tells it. | needs the prose | "The checkers program in [What machine learning is] learns this way, from the wins and losses of games against itself." | The delayed figure shows checkers with "win" after the last move, but it never names the kind of learning. |
| K27 | Every cup is marked, so each button's right cup is known. | figures alone | buttons: "every cup marked", "right cup known"; caption "With marked cups, each button has one right cup." | |
| K28 | The heap can be split more than one way, and nothing says which split was wanted. | figures alone | buttons caption "nothing says which split was wanted"; panels "by colour", "by shape" | The prose adds "or how many". |
| K29 | The learner acts first, and the feedback comes after. | figures alone | kinds: three action boxes, arrows, then "+1 / -1"; rat: "action: run", then "reward"; delayed: "run", then "sugar water" | |
| K30 | It tries an action, gets a reward or a penalty, and over many tries does more of what earns rewards. | needs the prose | "it tries an action, gets a reward if the result was good or a penalty if it was bad, and over many tries does more of what earns rewards." | The rat caption "the loop repeats" shows that the loop repeats, but not that the learner improves. |
| K31 | A reward reinforces the behaviour that earned it. | needs the prose | "A reward reinforces the behaviour that earned it, which is where the name comes from." | |
| K32 | In "Reinforcement learning", in week 2. | needs the prose | "[Reinforcement learning] in week 2 gives more examples." | |
| K33 | To run whenever the light is green. It gets sugar water when it runs, and after many tries it runs on green, although nobody explains the rule. | needs the prose | "Nobody explains the rule, and after many tries the rat runs whenever the light is green." | The rat figure shows what the rat does ("action: run", "when the light is green", "sugar water"). It does not show that the rat learned this without being told. |
| K34 | The learner, the one that acts (the rat). | figures alone | rat: "Agent", "the rat"; caption "The rat acts on its cage" | Answered by example. The prose defines it: "The agent is the learner: the one that acts." |
| K35 | What the agent acts on and what sends the reward back (the cage, wheel and light). | figures alone | rat: "Environment", "cage, wheel and light"; caption "the cage sends back a reward" | Answered by example. The prose says "everything the agent acts on and gets a response from." |
| K36 | Something the agent does (run). | figures alone | rat: "action: run" | Answered by example only. "One thing the agent can choose to do" is in the prose. |
| K37 | A number received after an action that scores the result: positive for a good result, zero for getting nothing. | needs the prose | "A reward is a number the agent receives after an action, which scores the result: positive for a good result, and zero for getting nothing." | The figures show "+1 / -1" and "sugar water", and never zero. |
| K38 | A negative reward. | needs the prose | "A penalty is a negative reward, for an action with a bad result." | The feedback figure shows "-1: wrong", but no figure uses the word penalty. |
| K39 | The largest total reward. | figures alone | rat: "goal: the most sugar water" | Answered by example. "added up over all of the agent's actions" is in the prose. |
| K40 | The action goes from the agent to the environment, and the reward comes back. | figures alone | rat: "action: run" on the arrow over the top to "Environment"; "reward", "sugar water" on the arrow back underneath | |
| K41 | Reward: "Good job". Penalty: being told it is wrong. | needs the prose | table rows "Reward \| Sugar water \| "Good job"" and "Penalty \| None: not running earns zero \| Told it is wrong" | |
| K42 | Rat: the rat; cage, wheel and light; run, or not; sugar water; none (not running earns zero); the most sugar water. Child: the child; mats, shapes and teacher; put a shape on a mat; "Good job"; told it is wrong; every shape sorted right. | needs the prose | the table after "Six terms describe a problem of this kind" | |
| K43 | Which action would have been right. | figures alone | feedback: "right mat still unknown", "?" on the other two mats; caption "a score rules out only the mat that was tried." | The prose says "it does not say what the right action would have been." |
| K44 | Moving the shape to its right mat. | figures alone | feedback: "the answer", "supervised feedback", "moved to the right mat" | The figure never names the child. The prose links the mats to her. |
| K45 | Supervised feedback shows the expected value beside the actual one, like an assertion. A reward reports a score without the expected value. | needs the prose | "supervised feedback is an assertion that shows the expected value beside the actual one, and a reward is a check that reports a score without the expected value." | |
| K46 | A reward that comes some time after the action that earned it. At once: the rat. Late: checkers. | needs the prose | "A reward can arrive long after the action that earned it. This is why the feedback in reinforcement learning is called delayed feedback"; delayed caption "The rat's reward follows its action at once. In checkers the only score may be the result at the end" | The two cases come from the figure. The term itself is in no figure or caption: the kinds figure says only "maybe late". See the wording note below. |
| K47 | A table in which a few samples have labels and most do not. | figures alone | levels: "semi-supervised", "2 of 10 labelled"; caption "A labelled row is drawn as its class ... and an unlabelled row as a dot." | |
| K48 | A label usually has to be written by a person, which costs time and money. | needs the prose | "because a label usually has to be written by a person, which takes time and money." | |
| K49 | The spam example: only some of the emails carry a label. | needs the prose | "In the spam example of [What machine learning is], only some of the emails carry a label." | |
| K50 | They use those rows as well, by combining supervised and unsupervised learning. | needs the prose | "Semi-supervised methods combine supervised and unsupervised learning, so that the unlabelled samples are used as well." | This says that the rows are used, but not how (see the gaps section). |
| K51 | In "Semi-supervised learning" in week 2, with brain scans that are costly to label. | needs the prose | "[Semi-supervised learning] in week 2 shows one example, brain scans that are costly to label." | |
| K52 | "Supervised learning" (week 1, post 05). | needs the prose | "[Supervised learning] takes this further, for labels that are a category or a number." | |
| K53 | See the next section. The post has five Test yourself questions, not six. | needs the prose | | |
| X1 | Visits a month: customers 1 and 2 against 3 and 4. Zip code also works, since customers 1 and 4 share 500078. A person decides which grouping is useful. | needs the prose | customers: "visits a month", "seldom", "often"; prose "a person then reads the groups and decides what they mean" | The feature comes from the figure. Who decides comes from the prose. |
| X2 | She knows the square mat is wrong. She does not know which of the other two mats is right. | figures alone | feedback: "-1: wrong", "?" on the circle and triangle mats, "right mat still unknown"; caption "a score rules out only the mat that was tried." | |
| X3 | Agent: the vacuum. Environment: the room, its floor and its furniture. Action: a move onto a square. Reward: +1 for each clean square. Penalty: -5 for each bump. Goal: the largest total. | needs the prose | "A penalty is a negative reward, for an action with a bad result." and the other five definitions | The agent, environment, action and reward can be found by comparing with the rat figure. The word "penalty" appears only in the prose. |

## K53: the Test yourself questions

The post has five numbered questions, and question 1 has five parts. I cannot tell which "six old questions" the brief means, so I answered the five that are in the post. I used the teaching text for these answers, not the Answers box.

1. (a) Supervised: "Learning is supervised when every sample has a label". (b) Unsupervised: "Learning is unsupervised when the table has no label". (c) Reinforcement, with delayed feedback: "The checkers program ... learns this way, from the wins and losses of games against itself." (d) Semi-supervised: "a few samples have a label and most do not." (e) Supervised: "Adding a label column makes a table fit for supervised learning." All five parts are answerable.
2. Agent: the program. Environment: the game and its track. Actions: steering, speeding up, braking. Reward: the points for each lap. Penalty: the points lost in each crash. Goal: the most points in total. The six definitions under "Six terms describe a problem of this kind" carry this. Answerable.
3. Same as X1. Answerable.
4. Same as K40, from the rat figure. Answerable.
5. E is the games the program played against itself. It is not a table of examples with answers because "In reinforcement learning there is no table collected in advance", and the program learns "from the wins and losses of games against itself". This is answerable, but the post does not explain T, P and E, so the reader needs post 01 for them.

## Not answerable

Every question from K1 to K53 and X1 to X3 can be answered from the post. Two points are only partly covered:

- K53: there is no sixth question to find, because the post has five.
- Test yourself question 5 relies on T, P and E from post 01, and this post does not explain them.

## Gaps: questions my own knowledge answers more fully than the post

- K50. The post says only that unlabelled rows are "used as well". It does not say how. One common way is to spread the few labels to similar unlabelled rows.
- K46. No sentence says why a late reward is hard to learn from: the learner has to work out which earlier move earned it. The delayed figure marks a "deciding move", but nothing says that the learner does not know which move that was.
- K40. In the usual picture, the environment also sends back its state, meaning what the agent can see (here, the colour of the light). The post puts "when the light is green" into the action label instead. The post says it introduces only six terms for now, so this may be on purpose.
- K37. The post defines a reward as a number, but neither example ("sugar water", "Good job") is a number, and the post does not say how they become one.

## Figures that suggest something wrong or unclear

1. **levels and the opening paragraph.** The opening says the level of supervision "sorts machine learning into three main kinds" (supervised, unsupervised, reinforcement). The levels caption says "three levels of supervision" and draws supervised, semi-supervised and unsupervised. A reader may wonder whether semi-supervised is a main kind, and where reinforcement sits on the scale. There is also a drawing mismatch: labelled rows are outlined shapes in the supervised row but accent-filled shapes in the semi-supervised row, so the same meaning is drawn two ways.
2. **kinds, the score "+1 / -1".** This can be read as "a reward is always plus or minus one". The prose says a reward is zero for getting nothing, and the rat's own case has a zero and no negative. The score box also sits in the same column as the label column, with the same outline and colour, which suggests that the score takes the label's place. That is probably intended, since both are what the learner is told, but no caption says so. The three action boxes are empty, and only the words "the learner acts" below them say what they are.
3. **rat, the action label.** "action: run" over "when the light is green" writes the learned rule as if it were the action. The table gives the action as "Run, or not", and the prose says "Nobody explains the rule". A reader could take the figure to mean that the rat was given the rule.
4. **customers, the group names.** The groups carry names: "low spenders", "big spenders", "seldom", "often". The prose says a clustering method only forms the groups and a person decides what they mean. The figure can be read as if the learner produced the names.
5. **buttons, the cup marks.** Both cup marks are circles (one filled, one hollow), and the button going in is a filled square. A reader may first read the mark as "circles go here". The caption says "Filled and hollow stand for two colours", but it does not say that the cups sort by colour.
6. **supervise, the student table.** The figure uses "the student table" and "S2's marks 30, 45, 38", which this post does not show. A reader who skipped post 01 does not know what the three marks are. I could not check these numbers against that table, because the brief limits me to this post.
7. **The opening figure and the prose.** The prose says "With "big spender" or "low spender" written against every customer, as in the opening figure". The opening figure shows only three of the four customers, and it writes "big" and "low".

**Wording note on K46.** The post says: "This is why the feedback in reinforcement learning is called delayed feedback: a reward can come at once, as with the rat, or many moves later." This calls all reinforcement feedback "delayed", including the rat's reward, which comes at once. So a reader asked "what is delayed feedback?" gets a definition that includes "at once". A plainer version: "A reward that comes long after the action that earned it is called delayed feedback. The rat's reward comes at once; a checkers win can come many moves after the move that decided it."

**A smaller point.** The income column uses Indian digit grouping ("11,50,000"), and the post does not explain it. The post does say that the amounts are in rupees.

## Number check

No number disagrees. I checked these:

- **The customers figure against the table.** The spending axis runs from 0 to 12,000 over 260 units, so the dots belong at 52.5 (1,500), 85 (3,000), 193.3 (8,000) and 258.3 (11,000). That is where they are drawn. The visits axis runs from 0 to 10, so the dots belong at 72 (2), 124 (4), 228 (8) and 254 (9), which is also where they are drawn. Each group outline holds exactly its two dots, with equal margins, and each group name is centred under its outline.
- **The kinds table.** Its rows (4 and 8,000; 2 and 1,500; 9 and 11,000) match rows 1 to 3 of the prose table. Its labels (big, low, big) match the split by spending.
- **Captions and answers.** The caption "By spending, customers 1 and 3 go together; by visits, customer 4 joins customer 3" and answer 3's "customers 1 and 2 against 3 and 4" both match the table.
- **levels.** Each row has 10 marks. The supervised row has 5 triangles and 5 squares. In the semi-supervised row, the triangle (position 3) and the square (position 8) match the supervised row's classes at the same positions. The counts "10 of 10", "2 of 10" and "0 of 10" match what is drawn.
- **delayed.** There are 12 move ticks. The third is the taller "deciding move", and the measured line runs from that move to the "win" box. The rat's "run" tick sits directly above the deciding move, so the reader can compare the two gaps.
- **buttons.** The heap has 4 buttons, one for each mix of colour and shape. Each split gives two groups of 2, and the buttons in each group share the colour or shape that the split uses.
- **Test yourself 1(d).** 200 named photos out of 10,000 means a few are labelled and most are not, which fits semi-supervised learning.
