# Facts for "Pre-pruning and post-pruning"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Log base 2. Gains from unrounded entropies. "Question" = inner node. Counts written (Late, On time) for the bus, (Allow, Reject) for the shapes, (Yes, No) for the loans.

## Links (full addresses, use each once or more)
- overfitting in a tree, limits on depth, rows per leaf, minimum gain, scikit-learn names, choosing size on held-back rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/02-overfitting-in-decision-trees/
- cut of a number column, income bins, grouping of Marital Status, the ten loans: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/01-splitting-on-categories-and-numbers/
- leaf, root, depth, majority: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/
- entropy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/02-entropy/
- information gain: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/04-information-gain/
- ID3 in full, the nine shapes, rule for an empty branch: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/05-growing-the-whole-tree-with-id3/
- XOR lamp, training / validation / test rows, the four new shapes rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/
- bias and variance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/

## Two moments to cut
- problem: tree grown without limits fits noise, one-row leaves. wanted: smaller tree, without losing useful questions
- pruning: making a tree smaller by putting a leaf where a question (and all below it) would be or was. the leaf says the majority of the training rows that reach it
- pre-pruning (early stopping): a rule checked while growing; a node that fails it becomes a leaf, never grown further
- post-pruning: grow the whole tree first, then replace questions by leaves
- both: one aim, a less complex tree. variance down, bias up a little. cut too much: underfits
- pruning never raises training accuracy: at best the same. the gain wanted is on new rows

## Pre-pruning: the conditions
A node stops, and becomes a leaf, when a chosen limit is met. common ones, one or several together:
- depth: node already at the largest depth allowed
- rows: too few training rows at the node, or some branch would get too few
- gain: best gain at the node not above a threshold
- always, limit or none: node pure, or no columns left
- the threshold must be given or chosen beforehand. chosen by trying several and comparing error on validation rows (previous post)
- a threshold on gain: compare the **best** gain at that node, computed from the rows of that node only

## Pre-pruning worked on the shapes. Figure `stopped`
- nine shapes rows (link). rule: below the root, split only if the best gain is above 0.85; otherwise stop
- root: Shape (gain 0.324, best of three; root exempt from the rule here, reason below)

| Branch | Allow, Reject | Best gain | Decision |
| --- | --- | --- | --- |
| Round | 0, 2 | pure | leaf: Reject |
| Square | 3, 1 | Size, 0.811 | stop: Allow |
| Oval | 1, 2 | Colour, 0.918 | split |

- Square: $H(3,1) = 0.811$. Size gives pure groups (3, 0) and (0, 1), weighted entropy 0, so gain = 0.811 - 0. Colour only 0.311. 0.811 not above 0.85: stop. majority 3 to 1: Allow
- Oval: $H(1,2) = 0.918$. Colour gives pure groups: Green (0, 2), Brown (1, 0). gain 0.918. Size only 0.252. above 0.85: split. Green Reject, Brown Allow. both pure, done
- a stopped node must still get a class: majority
- its leaf also gives a share: Allow 3 of 4 = 0.75, usable as an estimated probability. rough, from four rows
- result: training 8 of 9 (row 6, Square Brown Small, now wrong), before 9 of 9. on the four held-back rows 2 of 4, same as the full tree. smaller tree, no loss seen, on a very small check
- if the rule covered the root too: 0.324 is below 0.85, stop at once. one leaf, Reject (4 Allow, 5 Reject), 5 of 9 right. so a threshold must be chosen with care
- why gains can be low at the root, high lower down: small groups become pure easily. in the shapes 0.324 at the root, 0.811 and 0.918 below

## Where pre-pruning fails
- XOR lamp (link): lamp on when exactly one of switches A, B is 1. ask the reader first: minimum gain 0.1, what tree? answer: none, one leaf
- gain of A alone 0, of B alone 0. any positive threshold stops at the root. one leaf, 2 of 4 right
- yet A then B gets 4 of 4. the second question is worth everything, the first looks worth nothing
- general: pre-pruning looks one step ahead. it stops when this question looks poor, though a question below might be good
- post-pruning sees the finished tree. lamp: full tree right on validation rows covering all four switch settings; removing a B question makes one of them wrong; kept
- real case, same pattern: customer valuable if exactly one of two features is high

## Post-pruning: reduced error pruning
- needs: finished tree, training rows (for the majority at a new leaf), and rows kept out of growing: the **prune set**, which is a validation set used for pruning
- error rate = 1 - accuracy = share predicted wrong
- steps:
  1. grow the full tree on the training rows only
  2. measure its error on the prune set
  3. start at the bottom: a question whose branches all end in leaves
  4. replace it, for a trial, by one leaf: majority of the **training** rows that reach it
  5. measure the error of the trial tree on the **whole prune set**
  6. lower: prune. same: prune. higher: put the question back
  7. go on with the tree as it now stands, upwards, until every question has been tried, the root last
- why same means prune: smaller tree as good on these rows, simpler, fewer one-row leaves
- some books and classes prune only when the error falls, and keep on a tie. say which rule is used
- why bottom up: a question is judged after everything below it is settled
- candidates: questions only. a leaf has nothing to remove. root: many worked examples leave it alone; replacing it gives one leaf for every row, so it is tried last if at all
- two questions in different branches: order does not matter. each prune row goes down only one of them, so the changes in the count of wrong rows add up
- name: reduced error pruning

## Worked example: will the bus be late? Figures `busfull`, `trials`, `pruned`
- made-up. ten mornings to grow from. columns: weather (Rain, Dry), time (Peak, Off), colour of the bus (Red, Blue). class: Late or On time. "Off" = off-peak

| Row | Weather, time, colour | Bus |
| --- | --- | --- |
| 1 | Rain, Peak, Red | Late |
| 2 | Rain, Off, Red | Late |
| 3 | Rain, Off, Red | Late |
| 4 | Rain, Off, Red | Late |
| 5 | Rain, Peak, Blue | On time |
| 6 | Dry, Peak, Red | Late |
| 7 | Dry, Peak, Blue | Late |
| 8 | Dry, Off, Red | On time |
| 9 | Dry, Off, Red | On time |
| 10 | Dry, Off, Red | On time |

**Grow with ID3**
- root: (6, 4), entropy 0.971

| Question | Groups | Gain |
| --- | --- | --- |
| Weather | Rain (4, 1), Dry (2, 3) | 0.125 |
| Time | Peak (3, 1), Off (3, 3) | 0.046 |
| Colour | Red (5, 3), Blue (1, 1) | 0.007 |

$$
\begin{aligned}
&\text{Weather: } \tfrac{5}{10} \times 0.722 \\
&\quad + \tfrac{5}{10} \times 0.971 = 0.846 \\
&\text{gain } 0.971 - 0.846 = 0.125
\end{aligned}
$$

- Rain, rows 1 to 5, (4, 1), entropy 0.722. Colour: Red (4, 0), Blue (0, 1), gain 0.722. Time: Peak (1, 1), Off (3, 0), gain 0.322. Colour wins
- Dry, rows 6 to 10, (2, 3), entropy 0.971. Time: Peak (2, 0), Off (0, 3), gain 0.971. Colour: Red (1, 3), Blue (1, 0), gain 0.322. Time wins
- all leaves pure, 10 of 10 training rows right. figure `busfull`: training rows in each leaf
- ask the reader: which question looks doubtful, and why? Colour: why should a bus's colour matter; its Blue leaf rests on one morning, row 5

**The prune set: six other mornings**

| Row | Weather, time, colour | Bus | Full tree says |
| --- | --- | --- | --- |
| A | Rain, Off, Blue | Late | On time, wrong |
| B | Rain, Peak, Blue | Late | On time, wrong |
| C | Rain, Peak, Red | On time | Late, wrong |
| D | Dry, Peak, Red | Late | Late, right |
| E | Dry, Off, Red | On time | On time, right |
| F | Dry, Off, Blue | On time | On time, right |

- (table may be split in two to stay narrow)
- full tree: 3 of 6 right, error 0.5. training error 0

**First trial: Colour, under Rain**
- leaf label from training rows 1 to 5: (4, 1), Late
- A and B now Late: right. C still Late: wrong. D, E, F do not pass here: unchanged
- 5 of 6 right, error $1/6 = 0.167$. down from 0.5: prune. this is now the tree to beat

**Second trial: Time, under Dry**
- leaf label from rows 6 to 10: (2, 3), On time
- D becomes On time: wrong. E, F still right. A, B, C unchanged
- with Colour already pruned: 4 of 6 right, error 0.333. up from 0.167: keep Time
- tried on the full tree instead: 2 of 6, error 0.667 against 0.5. worse too. same decision, since the branches are separate
- figure `trials` shows each question removed **alone** from the full tree: 3 of 6, 5 of 6, 2 of 6

**Last: the root**
- one leaf from all ten rows, (6, 4), Late. right on A, B, D: 3 of 6, error 0.5. worse than 0.167: keep Weather

| Tree | Training right | Prune set right | Error |
| --- | --- | --- | --- |
| full | 10 of 10 | 3 of 6 | 0.5 |
| Colour pruned | 9 of 10 | **5 of 6** | **0.167** |
| Colour and Time pruned | 7 of 10 | 4 of 6 | 0.333 |
| root only, one leaf | 6 of 10 | 3 of 6 | 0.5 |

- (Time alone pruned: training 8 of 10, prune set 2 of 6, 0.667)
- final tree: Rain: Late. Dry: Time, Peak Late, Off On time. figure `pruned`, numbers = order of trial
- training accuracy fell, 10 to 9: row 5 now wrong. fine: row 5 was the odd morning the Colour question had memorized
- Time and Colour both made pure leaves in training. training rows could not tell the useful question from the useless one. prune rows could
- C stays wrong in every tree that keeps Rain apart as Late: pruning does not add knowledge, it removes
- the 0.167 was used to choose the tree, so it tends to look better than the truth. final score: test rows, used for neither growing nor pruning (link)
- six rows: one answer moves the error by 0.167. real prune sets need many more

**Limits while growing, on the same ten mornings**
- depth at most 1: Colour and Time both gone, 4 of 6. a depth limit cuts every branch alike
- minimum gain 0.85 below the root: Rain stops (0.722), Dry splits (0.971): the same tree as post-pruning. threshold 0.7: Rain splits too, full tree again. 0.2 with the root included: root gain 0.125, one leaf. the result hangs on the number chosen
- condition: these are results for this small table

## Deeper: a tie on the shapes (closed `details class="answers"` block, short)
- full shapes tree, four held-back rows as prune set: 2 of 4, error 0.5

| Row | Shape, colour, size | True class |
| --- | --- | --- |
| 10 | Oval, Black, Small | Reject |
| 11 | Round, Brown, Big | Allow |
| 12 | Square, Brown, Big | Allow |
| 13 | Oval, Green, Small | Allow |

- all trees below predict Reject, Reject, Allow, Reject: rows 10 and 12 right
- full tree (Black under Oval has no training row: majority, Reject), Colour pruned (Oval becomes Reject, from (1, 2)), Size pruned (Square becomes Allow, from (3, 1)): all 0.5. ties
- rule "prune on a tie": both go. left: Round Reject, Square Allow, Oval Reject. one question, still 2 of 4. root replaced: Reject, 1 of 4, worse, keep
- rule "only if the error falls": nothing pruned
- only one Square row in the prune set, and it is predicted right after Size is pruned. is that not 100%? it was right before too, so nothing gained. and the error counts all prune rows, not those of one branch
- some drawings send Black to Allow ("Brown or any other"): then full tree 1 of 4; Colour pruned 2 of 4, better, pruned; Size pruned 1 of 4, a tie

## The whole job on the loans. Figure `loantree`
- worked question: ten loans (link). income in three bins: up to 85K, above 85K to 200K, above 200K. Marital Status in two groups: Married; Single or Divorced. grow with ID3, then post-prune with four given rows
- root (3, 7), entropy 0.881. Home Owner 0.192, Marital Status 0.192, income 0.071. exact tie: both give (0, 3) and (3, 4). take Home Owner, first in the table
- Owner yes: rows 1, 4, 7, (0, 3): No
- Owner no: (3, 4), entropy 0.985. Marital Status 0.292, income 0.128. ask Marital Status
- Married: rows 2, 9, (0, 2): No
- Single or Divorced: rows 3, 5, 6, 8, 10, (3, 2), entropy 0.971. only income left, gain 0.420. up to 85K: rows 3, 6, 8, (1, 2): No, row 8 wrong. above 85K to 200K: rows 5, 10, (2, 0): Yes. above 200K: no row here, majority of the node: Yes. figure joins the last two as "above"
- training 9 of 10. columns used up, so row 8 stays wrong

| Prune row | Owner, status, income | Defaulted? | Full tree |
| --- | --- | --- | --- |
| 1 | no, Single, 85K | No | No, right |
| 2 | yes, Single, 100K | Yes | No, wrong |
| 3 | yes, Divorced, 70K | No | No, right |
| 4 | no, Married, 90K | Yes | No, wrong |

- full tree: 2 of 4, error 0.5
- 1st, income: leaf from (3, 2): Yes. prune row 1 becomes wrong. 1 of 4, error 0.75. keep
- 2nd, Marital Status, with income below it: leaf from (3, 4): No. predictions unchanged: No for rows 1 and 4. 2 of 4, 0.5. tie
- by "prune on a tie": pruned. then both branches of Home Owner say No, root becomes one leaf No (3, 7), again 2 of 4, pruned. left: a "tree" that never predicts a default. training 7 of 10
- by "only if the error falls": full tree stays
- what to learn: here the tie says little. no prune row reaches the one leaf that says Yes, so the four rows cannot show what it is worth. a tie is good evidence for the smaller tree only when enough prune rows reach the question, of both classes
- state the tie rule with the answer; get more prune rows before trusting either

## The two compared

| | Pre-pruning | Post-pruning |
| --- | --- | --- |
| When | while growing | after growing in full |
| Needs | a limit, chosen beforehand | rows kept apart (reduced error pruning) |
| Work | less: small tree only | more: full tree, then trials |
| Risk | stops too early, misses a good question below | fewer rows to grow from; small prune set misleads |

- bus: 16 mornings known, 6 not available for growing. few rows in all: that hurts
- pre-pruning also needs validation rows if its limit is to be chosen well
- post-pruning often gives the better tree when there are enough rows, since each question is judged with all below it. not guaranteed
- pre-pruning suits very large tables, where growing in full is slow
- both together: loose limits while growing, then prune
- reading a problem: a pre-pruning problem must give the limit, such as a threshold on gain. a post-pruning problem must give the finished tree (or rows to grow it) and rows to prune with

**Deeper: other ways to post-prune** (closed `details class="answers"` block, short)
- cost complexity pruning: error on training rows plus a price per leaf, $\alpha$ ("alpha") each; keep the subtree with the lowest total. $\alpha = 0$: full tree. larger $\alpha$: smaller tree. $\alpha$ chosen on validation rows. scikit-learn: `ccp_alpha`, default 0, so no pruning. scikit-learn has no reduced error pruning built in
- C4.5: no prune set by default; makes the training error at each node worse on purpose, more so for small nodes, then compares

## Remember
- pre: stop by a limit while growing. post: grow, then replace questions by leaves
- new leaf: majority of the training rows there. error: on the prune set, all of it
- bottom up. lower or same: prune. higher: keep
- pre-pruning cannot see past a weak first question (XOR)
- a small prune set gives ties and luck

## Test yourself (answers in the closed aside)
1. Threshold: split only if the best gain is above 0.7. Node P (5, 1): best question gives (5, 0) and (0, 1). Node Q (2, 2): best gives (2, 0), (0, 2). Classes (Yes, No). What happens at each? Answer: P gain 0.650, stop, leaf Yes. Q gain 1, split
2. Prune set of 20 rows, full tree 14 right. Three questions in different branches, each removed alone: P 15 right, Q 13, R 14. Which go, and what is the final error? Answer: P and R (tie) go, Q stays. 15 of 20 right, error 0.25; changes add up as the branches are separate
3. Rainy morning, Peak, Blue bus. Full bus tree and pruned tree: what does each say? Answer: On time; Late
4. Can pruning raise accuracy on the training rows? Why? Answer: no. the new leaf says one class for all its rows, the majority; the leaves below were each at least as good on their own rows
5. Class depends on two columns together, each useless alone. Minimum gain 0.05 while growing, or full growth then pruning? Answer: the second; the first stops at the root, gain 0
6. The pruned bus tree has 5 of 6 on the prune set. May 0.167 be reported as its error on new mornings? Answer: no, those rows chose the tree; use untouched test rows (and six are few)
7. From last week: entropy of (4, 1)? why is the gain of Colour under Rain equal to it? Answer: 0.722; both groups pure, weighted entropy 0
8. Draw the pruned bus tree from memory, with the training counts at each leaf. Answer: Weather; Rain: Late (4, 1); Dry: Time; Peak: Late (2, 0); Off: On time (0, 3)

## Symbols

| Symbol | Say it, and what it means |
| --- | --- |
| $H(3, 1)$ | "H of three, one": entropy of a node with 3 rows of one class, 1 of the other |
| $\alpha$ | "alpha": price per leaf in cost complexity pruning (only in the deeper part) |

## Figures, once each
- `stopped`: shapes tree under the 0.85 rule; Square stopped and turned into Allow. in the pre-pruning example
- `busfull`: full bus tree; numbers beside a question = training counts (Late, On time), numbers under a leaf = training rows. after growing
- `trials`: prune rows A to F, ticked or crossed, for the full tree, Colour pruned alone, Time pruned alone. ask for the reader's guess before it
- `pruned`: final bus tree, numbers = order of trial; under the leaves the training rows. after the root is tried
- `loantree`: loan tree with row numbers under the leaves; the marked leaf has row 8 wrong
- captions must not name colours
