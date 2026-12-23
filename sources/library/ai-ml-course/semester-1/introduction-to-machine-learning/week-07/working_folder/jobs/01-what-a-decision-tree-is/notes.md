# Facts for "What a decision tree is"

Fragments on purpose: facts only, no wording to reuse. All numbers exact.

## Links (full addresses, use each once or more)
Earlier posts:
- decision tree named as a learned set of nested yes or no questions, hyperparameter such as depth: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- classification, feature, class, decision boundary, training then predicting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- random forest, boosting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- a model that is easy to read: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- filling missing values: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/
- training error against validation error as a model grows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- logistic regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- neural networks bending the boundary: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/

Later posts, not on the site yet, so named in words with no link:
- measuring how mixed a group is, and choosing the best question: next posts of this week
- how a cut-off such as 80K is found, how a tree is kept small, missing values in trees: week 8

## What problem this solves
- classification: given a row of features, name its class (link)
- decision tree: the model is a chain of questions, each about one feature. answer to one decides which is asked next. the end of the chain names the class
- familiar start: flow chart from school. "if this, go here, else go there"
- in code: nested if / else (link: named there first). difference from hand-written code: the questions, their order and their cut-offs are learned from labelled rows
- questions for this post: what a tree looks like, how to read one, what boundary it draws, why one table allows many trees, which to want

## A first tree by common sense: mammal or not. Figure `mammals`
- table: 15 animals with known class. original has eight columns (name, body temperature, skin cover, gives birth, lives in water, flies, has legs, hibernates). target here: mammal or not mammal
- the two columns that turn out to matter, short table to show:

| Animals | Warm-blooded | Gives birth | Class |
| --- | --- | --- | --- |
| human, whale, bat, cat, porcupine | yes | yes | mammal |
| pigeon, penguin | yes | no | not mammal |
| leopard shark | no | yes | not mammal |
| python, salmon, frog, komodo dragon, turtle, eel, salamander | no | no | not mammal |

- (this table has four columns: fold two into one, or use a list, so that at most three narrow columns remain)
- ask the reader before the figure: which column to ask about first?
- first question: warm-blooded? common sense: every mammal is. no: 8 animals, none a mammal, so that side is finished. yes: 7 animals (human, whale, bat, pigeon, cat, penguin, porcupine)
- yes side still mixed: pigeon and penguin are birds. so warm-blooded alone is not enough, one more question needed
- second question, asked only on the yes side: gives birth? yes: human, whale, bat, cat, porcupine, all mammals. no: pigeon, penguin, neither a mammal. both groups now one class each, so stop
- `mammals`: this tree, animals falling to three leaves: 8, 2 and 5. "mammal" leaf highlighted
- fits all 15 rows. two questions, two of the eight columns
- leopard shark: gives birth, not a mammal. sorted correctly because it left at the first question, being cold-blooded
- **pure** node: all rows that reach it have the same class. a mixed node may need another question
- deeper: only as good as its rows. platypus: warm-blooded, lays eggs, a mammal. not in the table. this tree would call it not mammal
- common sense picked these questions. for a real table, a score computed from the rows picks them: next posts

## The parts of a tree. Figure `parts`
- figure `parts`: generic tree of two questions, parts named: root node, branch, internal node, leaf, depth 2
- node: a box. edge or branch: line between two nodes
- table (edges in, edges out can be put in one column):

| Part | Edges | What it does |
| --- | --- | --- |
| root node | 0 in, usually 2 or more out | the first question |
| internal node | 1 in, usually 2 or more out | a later question, a test on one feature |
| leaf node | 1 in, 0 out | names the class, end of the path |

- branch: one result of a test
- number of branches = number of results: 2 for yes or no, 3 for a feature with three values if each gets its own branch
- "usually": a feature with only one value among the rows at a node gives one branch. such a question separates nothing
- special case: a tree of one single node is root and leaf at once: no edges, no question
- depth: the most questions on any path from root to leaf. mammal tree: depth 2, though 8 animals are settled after one question
- some books count levels of nodes instead, giving one more. here: questions
- all rows start at the root. each question divides them among its branches. each row ends in exactly one leaf

## Reading a tree as rules. Figure `tennis`
- new example: go out and play tennis today, Yes or No. four features: Outlook (Sunny, Overcast, Rain), Temperature (Hot, Mild, Cool), Humidity (High, Normal), Wind (Strong, Weak). tree shown finished. learned from 14 past days, fits all 14. how it is learned: later posts this week
- tree:
  - Outlook = Sunny: ask Humidity. High: No. Normal: Yes
  - Outlook = Overcast: Yes, at once
  - Outlook = Rain: ask Wind. Strong: No. Weak: Yes
- 5 leaves, 3 Yes and 2 No. depth 2. Temperature never asked
- different branches may ask different features

### Follow one day down the tree
- day: Sunny, Hot, High, Strong. ask the reader before figure `tennis`: Yes or No, and after how many questions?
- Outlook is Sunny: go left. the Overcast and Rain sides no longer matter
- Humidity is High: leaf, No. two questions
- Wind = Strong never looked at (only asked under Rain). Temperature = Hot never looked at
- `tennis`: whole tree, this path highlighted
- why prediction is fast: one path only, at most as many questions as the depth

### All the Yes days in one formula
- each path from root to a Yes leaf = one rule: its answers joined by "and". the rules joined by "or"
- $\wedge$ = and (conjunction). $\vee$ = or (disjunction)

$$
\begin{aligned}
&(\text{Outlook} = \text{Sunny} \\
&\quad \wedge\ \text{Humidity} = \text{Normal}) \\
&\vee\ (\text{Outlook} = \text{Overcast}) \\
&\vee\ (\text{Outlook} = \text{Rain} \\
&\quad \wedge\ \text{Wind} = \text{Weak})
\end{aligned}
$$

- textbook wording: a tree is a disjunction of conjunctions, an or of ands
- same method for No: (Sunny and High) or (Rain and Strong)
- the rules never overlap: a row follows exactly one path
- readable by people: reason for an answer = the path. holds for small trees. one with hundreds of leaves is hard to read (link: easy to read)

### The same tree in Java. Copy exactly

```java
static String play(String outlook,
                   String humidity,
                   String wind) {
  if (outlook.equals("Sunny")) {
    if (humidity.equals("Normal")) {
      return "Yes";
    } else {
      return "No";
    }
  } else if (outlook.equals("Overcast")) {
    return "Yes";
  } else {                 // Rain
    if (wind.equals("Weak")) {
      return "Yes";
    } else {
      return "No";
    }
  }
}
```

- `play("Sunny", "High", "Strong")` returns "No"
- no temperature parameter: tree never asks
- each `if` = a node, each `return` = a leaf

## What shape of boundary it draws. Figure `cuts`
- decision boundary: border between the regions given to each class (link)
- logistic regression (link): turns a weighted sum of the features into the chance of a class. with two features and a fixed cut-off: boundary = one straight line, slanted any way. more features: a flat surface. true when it is given the features as they are, no squares or products added
- tree on number features: each question compares one feature with a cut-off, such as is $x_1$ below 0.45? draws a line at right angles to that feature's axis, so parallel to the other axis. never slanted, because a question uses one feature at a time
- later question: applies only to rows on its branch, so its cut crosses only that part of the picture
- result: regions are rectangles, one per leaf
- `cuts`: same 24 made-up points twice, 14 triangles and 10 squares. $x_1$ across, $x_2$ up, both 0 to 1. left: line of a fitted logistic regression, 3 of 24 on the wrong side, filled. right: tree. first cut $x_1 = 0.45$, whole height. second cut $x_2 = 0.4$, right-hand part only. 0 of 24 wrong. three leaves: left all triangles, lower right all triangles, upper right all squares
- condition: these points were made to suit a tree. classes divided by a slanted line suit the straight line better: a tree then needs many small steps (later post this week)
- category features, such as Outlook: no axis and no line. question splits rows by value
- **nonlinear classifier**: one whose boundary need not be one straight line or flat surface. a tree is one. others: support vector machines with a curved kernel, random forest and boosting (many trees combined, link), neural networks (link)
- classes separable by a straight line, or nearly: logistic regression is the simpler first choice

## One data set, many trees. Figure `loans`
- ten past loans. target: Defaulted? (did not pay back) 3 Yes, 7 No
- features: home owner (yes or no), marital status (three values), annual income (a number, in thousands)
- table. three narrow columns at most: put the three features in one cell:

| Row | Home owner, status, income | Defaulted? |
| --- | --- | --- |
| 1 | yes, single, 125K | No |
| 2 | no, married, 100K | No |
| 3 | no, single, 70K | No |
| 4 | yes, married, 120K | No |
| 5 | no, divorced, 95K | Yes |
| 6 | no, single, 60K | No |
| 7 | yes, divorced, 220K | No |
| 8 | no, single, 85K | Yes |
| 9 | no, married, 75K | No |
| 10 | no, single, 90K | Yes |

- majority rule: a leaf names the most common class among its training rows
- `loans`: four trees, (a) to (d), each with rows right. "no default" = Defaulted No. "default" = Defaulted Yes. letters are in the figure
- (a) no question. one leaf, No, the majority of ten. 7 of 10 right, wrong on rows 5, 8, 10
- (b) home owner? yes: rows 1, 4, 7, all No, pure. no: 7 rows, 4 No and 3 Yes, so majority says No. both leaves say No. still 7 of 10. same answers as (a), but one group is now pure
- (c) not a home owner: ask marital status. married: rows 2, 9, both No. single or divorced: rows 3, 5, 6, 8, 10, 3 Yes and 2 No, so Yes. 8 of 10, wrong on rows 3 and 6
  - here single and divorced share one branch. could also be three branches, one per value
- (d) single or divorced: ask income below 80K? yes: rows 3 (70K), 6 (60K), both No. no: rows 5, 8, 10, all Yes. 10 of 10
- why 80K works: in that group the No rows have at most 70K, the Yes rows at least 85K. any cut-off between divides them. how a cut-off is chosen: week 8
- table for the leaves of (d): 3, 2, 2 and 3 rows. all pure
- could also have started with income or marital status: more trees still. no single right tree for a table

## Why not simply take the tree that fits exactly
- ask first: is the tree with 10 of 10 the best of the four?
- exact tree: right on every training row. says nothing about new rows
- possible whenever no two rows have the same features and different classes. otherwise no tree can be 100% right on them
- extreme case: 8 students, four yes or no features, all 8 rows different. tree with one leaf per student: 8 leaves, 8 of 8 right
- possible rows: $2^4 = 16$. only 8 seen. other 8: no training row ever reached such a leaf, so nothing in the data backs an answer. if the tree has branches only for rows it saw, a ninth student may find no branch at all
- a list of 8 rows drawn as a tree. learned no pattern
- overfitting (link): follows the training rows so closely, noise included, that new rows go wrong. deeper tree = more complex model. as it grows, training error falls, error on new rows usually falls at first, then rises (link: two error curves)
- want: a smaller tree, each leaf covering several rows, nearly right on training rows, good on new ones
- (c) or (d)? ten rows cannot tell. (d) also has leaves of two rows, which is thin evidence. needs labelled rows kept out of training
- how trees are kept small: week 8

## How many trees there are
- Boolean attribute: a feature with two values, yes or no
- question: with 4 Boolean attributes and a yes or no class, how many distinct decision trees? distinct = giving different answers on at least one possible row
- step: possible rows. two choices for each of four attributes: $2 \times 2 \times 2 \times 2 = 2^4 = 16$
- step: a tree gives each of the 16 rows a yes or a no. two choices, 16 times: $2^{16} = 65{,}536$
- every such labelling can be drawn as a tree: ask all four attributes on every path, one leaf per row. so none of the 65,536 is out of reach
- general, $n$ Boolean attributes, two classes: $2^{2^n}$. $n = 1$: 4 (always yes, always no, same as the attribute, its opposite). $n = 2$: 16. $n = 3$: 256. $n = 4$: 65,536. $n = 5$: 4,294,967,296
- deeper: counted as drawings, more: same answers can come from trees with the questions in another order. with each attribute at most once on a path, 4 attributes give 1,079,779,602 drawings
- so trying every tree is hopeless beyond a few features
- **greedy** algorithm: takes the best choice at this moment, never goes back to change it. trees are grown so: best question for the rows at the root, then the best for the rows in each branch, and so on
- price: a good first question can lead to a larger or worse tree than another would have. best tree not guaranteed. fast, and usually good enough
- what "best question" means: a score for how mixed the groups are. next post

## When a value is missing
- question: body temperature of a new animal not known. can the mammal tree decide?
  - no. walk stops at the root: neither branch can be taken. no leaf reached
  - in the Java version: `outlook` null gives a NullPointerException. a library may report an error, or may have its own rule for missing values
- question: some other column missing, such as skin cover?
  - no matter. tree asks only two of eight columns
  - same in tennis: Temperature never needed. Wind needed only when Outlook is Rain: `play("Sunny", "High", null)` still returns "No"
- cure: fill the gap before predicting, by the same procedure, and the same fill values, as for the training rows (link: filling). e.g. the fill value worked out on the training rows, not on the new ones
- some tree algorithms handle missing values themselves: week 8

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $\wedge$ | "and": both sides must hold |
| $\vee$ | "or": at least one side must hold |
| $x_1$, $x_2$ | "x one", "x two": the first and second feature |
| $n$ | "n": the number of yes or no attributes |
| $2^{2^n}$ | "two to the power two to the n": distinct trees for $n$ yes or no attributes, two classes |

## Remember
- a tree = learned questions, one feature each, ending in a class
- root, internal node, leaf, branch, depth. pure = one class
- a tree is an or of ands: one rule per leaf of that class
- cuts parallel to the axes, rectangles as regions
- many trees fit one table. exact on training rows is not the aim
- grown greedily, because there are far too many to try

## Test yourself (answers in the closed aside)
1. Tennis tree. day: Rain, Cool, Normal, Strong. answer, and which features were looked at? Answer: No. Outlook, then Wind. Humidity and Temperature not used
2. Write as one formula the days on which the tennis tree says No. Answer: (Outlook = Sunny and Humidity = High) or (Outlook = Rain and Wind = Strong)
3. A new loan: not a home owner, divorced, 72K. what do trees (b), (c) and (d) say? Answer: (b) No. (c) Yes. (d) No, 72 is below 80
4. 3 Boolean attributes, two classes. how many distinct trees, and why? Answer: $2^3 = 8$ possible rows, each yes or no, so $2^8 = 256$
5. A tree is right on all 500 training rows and has 480 leaves. good? Answer: probably overfitted: about one row per leaf. score it on rows it has not seen
6. Two classes divided by a slanted line in two number features. logistic regression or a small tree? Answer: logistic regression: one straight line fits. a tree needs many steps
7. Draw from memory the mammal tree. label root, internal node, leaves, depth, and place the leopard shark. Answer: warm-blooded? at the root. gives birth? the internal node under yes. three leaves. depth 2. shark in the leaf under no, not mammal

## Figures, once each
- `mammals`: first tree. `parts`: names of parts. `tennis`: one day's path. `cuts`: straight line against two cuts. `loans`: four trees for ten loans
