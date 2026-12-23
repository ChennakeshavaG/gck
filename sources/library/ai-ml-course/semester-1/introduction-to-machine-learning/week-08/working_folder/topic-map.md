# Topic map: Machine Learning, week 8 (lecturer B, 2026-12-19)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/`
Date of every post: 2026-12-19.

## Sources

- `transcript.md`, 00:00:03 to 02:49:36 ("T8"). Slides: `../../week-07/working_folder/slides.md`,
  D slides 44 to 86. Its Tables B (PlayTennis), C (loan), D (shapes) and E (customers) are used.
- The choices "for both weeks" at the top of `../../week-07/working_folder/topic-map.md` hold here:
  loan row 6 is Single; the shapes tree sends any colour other than Green under Oval to Allow.
- Past papers and the practice sheet: `../../past-papers/`. Every number was recomputed in Python.

Builds on week 7 posts 01 to 06 (tree, entropy, weighted entropy, gain, ID3, judging a tree).

## 01 `01-splitting-on-categories-and-numbers.md`: "Splitting on many categories and on numbers"

- T8 00:06:34 to 00:48:00. D slides 48 to 54 (Problem Types 5 and 6), 85 parts 1 and 2.
- Headings:
  1. **The columns so far had two or three values.** Loan table: Home Owner (binary), Marital
     Status (three categories), Annual Income (a number).
  2. **Many categories**: one branch each (multi-way), or two groups (binary). Three categories have
     3 groupings; $k$ have $2^{k-1} - 1$. Groups come from meaning or by measuring each. Ordered
     sizes: a cut must keep the order, so Small and Large never go together without Medium; four
     sizes have 3 cuts.
  3. **Marital Status measured** (exercise, D slide 85 part 2): parent $H(3,7) = 0.881$. {Married}
     against {Single, Divorced} 0.690; {Single} against the rest 0.846; {Divorced} against the rest
     0.849. The first is best, gain 0.192.
  4. **A number needs a threshold**: a new yes or no column, $A_c$ true when $A < c$. The threshold
     may come from an expert, from bins (link ml/week-03/07; groups must not overlap), or from the
     data. PlayTennis with Humidity above 75% and Wind above 20 as the picture.
  5. **Cut where the class changes**: temperatures 40, 48, 60, 72, 80, 90 with No No Yes Yes Yes
     No. Cuts 54 and 85. As one three-way split every part is pure. As binary splits: 54 leaves
     0.541 (gain 0.459), 85 leaves 0.809 (gain 0.191).
  6. **Try every threshold**: sort the incomes, take the midpoints, measure each. Work 65 ($\frac{1}{10}(0) +
     \frac{9}{10}(0.918) = 0.826$) and 72.5 ($\frac{8}{10}H(3,5) = 0.764$) in full. Then all:
     55 0.881, 65 0.826, 72.5 0.764, 80 0.690, 87.5 0.875, 92.5 0.846, **97.5 0.600**, 110 0.690,
     122.5 0.764, 172.5 0.826, 230 0.881. Best 97.5, gain 0.281. The end cuts split nothing. The
     best cut always lies where the class changes (here 80 or 97.5), so only those need trying.
  7. **Bins compared** (D slide 85 part 1): up to 85K, to 200K, above: 0.810, gain 0.071. Up to 90K
     and above: 0.846, gain 0.035. The three bins win of these two; neither comes near 97.5.
  8. **A number can be asked again** lower down with another threshold (week 8 post 04 shows it).
- Test yourself: test scores 55, 60, 75, 80, 85, 95 with No No Yes Yes No Yes: 67.5 gains 0.459,
  82.5 gains 0, 90 gains 0.191 (practice sheet Q5; Q2 is the same method in words).
- Figures: (1) three groupings of Marital Status with counts; (2) sorted temperatures on a line with
  both cuts; (3) weighted entropy against threshold, lowest at 97.5; (4) the 65 split, rows drawn.
- Demo (canvas): drag the threshold along the ten incomes; counts and weighted entropy update.
- Kept questions: does binning remove values, unlike bucketing (00:16:31: same thing); repeat of the
  65 case (00:38:57); why is $H(1,0)$ zero (00:42:49); is 72.5 the best (00:47:33: no, 97.5).

## 02 `02-overfitting-in-decision-trees.md`: "Overfitting in decision trees"

- T8 00:48:00 to 00:59:29, 01:13:32 to 01:24:04. D slides 55 to 57, 64 to 69 (Problem Type 9).
- Headings:
  1. **The two errors**, short reminder (link ml/week-04/09).
  2. **One noisy row**: <Sunny, Hot, Normal, Strong, No> reaches the leaf {D9, D11} that says Yes.
     Growing that leaf to fit it: Temperature splits it into three leaves of one row each (gain
     0.918). Run ID3 again on all 15 rows and the Sunny node changes its question from Humidity
     (0.459) to Temperature (0.585): one row can redraw a branch. Real noise is not labelled.
  3. **A tree that is perfect on its training rows**: the shapes tree, 9 of 9 on training, 2 of 4 on
     held-back rows (empty Black branch says Reject, ID3's rule, as in week 7). Exam: "why not judge a tree on training data".
  4. **Error against size**: two classes of 5,200 points (5,000 from a Gaussian at (10, 10) plus 200
     noisy; the other class spread evenly), 10% to train, 90% to test. Training error falls to 0 at
     about 150 nodes. Test error is lowest, about 0.10, at 4 or 5 nodes and climbs to about 0.17. The
     4-node tree draws one box round the cloud; the 50-node tree adds strips round single points. So
     the small tree is better. Choose size by held-back error; the training curve cannot show it.
  5. **Why trees overfit easily**: they can grow until each leaf holds one row; low bias, high
     variance. Extra noise columns make it worse, since some split on noise always looks good.
  6. **What to do**: limit depth (`max_depth`), require a minimum of training rows in a leaf
     (`min_samples_leaf`), require a minimum gain, or prune (post 03).
  7. **Outliers**: a threshold uses only the order of the values. Change 220K to 2,200K and the best
     income cut stays 97.5 with the same 0.600. But a deep tree can still give an odd row its own
     leaf. Table: noise columns and outliers for linear regression, logistic regression and a tree.
     Exam: January 2026 Q6.
  8. **Worked exam question** (2025-26 end-sem make-up Q8): A 99% training and 71% test, B 86% and
     83% with depth at most 4 and 25 rows a leaf. A overfits; B generalises. True or false: the tree
     with half the depth has less variance (true).
- Figures: (1) the leaf before and after the noisy row; (2) training and test error against nodes,
  redrawn from D slide 69 as an approximate curve; (3) 4-node and 50-node regions with made-up
  points; (4) training and held-back rows ticked and crossed.
- Added: ID3 rerun, the outlier check, the scikit-learn names. Usual splits are 70/30 or 80/20 so
  that training rows represent the data (01:15:36).

## 03 `03-pre-pruning-and-post-pruning.md`: "Pre-pruning and post-pruning"

- T8 00:59:29 to 01:13:32, 02:03:24 to 02:04:25. D slides 58 to 63 (Problem Types 7 and 8), 85
  parts 3 and 4.
- Headings:
  1. **Two moments to cut**: while growing, or after.
  2. **Pre-pruning, worked**: shapes, threshold: split only if the gain is above 0.85, applied below
     the root. Root Shape. Round pure. Square (3 Allow, 1 Reject): best gain 0.811 by Size, stop,
     majority Allow. Oval (1, 2): 0.918 by Colour, split. The leaf also gives a probability: Allow
     3 of 4. Applied at the root the rule would stop everything (Shape gains only 0.324), so a
     threshold has to be chosen with care.
  3. **Where pre-pruning fails**: XOR (week 7 post 06): the first split gains 0, so growth stops
     before the useful second split. Practice sheet Q4.
  4. **Post-pruning, worked**: grow fully, go from the bottom up, replace a node by a majority leaf,
     keep the change if the error on the prune set falls. Error rate = 1 - accuracy. Full tree 2 of
     4 right, error 0.5 (Black under Oval says Reject, ID3's rule, as in week 7). Colour pruned (Oval
     becomes Reject): 2 of 4, 0.5, no gain. Size pruned (Square becomes Allow): 2 of 4, 0.5, no gain.
     So the rule "prune if the error falls" keeps both; pruning on a tie removes both. The class sent
     Black to Allow: 1 of 4, 0.75, then Colour pruned 0.5 (prune), Size pruned 0.75 (keep). Table of
     the three predictions.
  5. **The loan tree, from start to finish** (D slide 85): three income bins. At the root Home Owner
     and Marital Status tie at 0.192 (bins 0.071); take Home Owner. Owner Yes: No (3 rows). Owner No
     (3 Yes, 4 No, 0.985): Marital Status 0.292 against bins 0.128. Married: No. {Single, Divorced}
     (3 Yes, 2 No): bins 0.420; above 85K Yes (rows 5, 10); up to 85K 2 No to 1 Yes, so No (row 8
     wrong). Training 9 of 10. Prune set of four rows: full tree 2 of 4; Income pruned (leaf Yes) 1
     of 4, keep; Marital Status pruned (leaf No, 4 to 3) 2 of 4, no gain, keep under the class's
     rule. Some textbooks prune on a tie because the smaller tree is simpler; here that would leave
     a tree that never predicts a default.
  6. **The two compared**: cost, risk, what each needs (a threshold; a prune set).
- Figures: (1) tree growing with the Square branch stopped; (2) three trees side by side with their
  four held-back rows; (3) the loan tree with rows in each leaf; (4) order of work, bottom up.
- Kept questions: the test set has one square row and we predict it right, so is it not 100%?
  (01:09:24: that row was right before too, so pruning Size changed nothing); repeat of the method
  (01:11:04: the root and the leaves are not candidates).
- Exam reading: a pre-pruning question must give its threshold.

## 04 `04-the-gini-index-and-cart.md`: "The Gini index and CART"

- T8 01:24:06 to 01:35:03. D slides 70 to 74.
- Headings:
  1. **Another measure of mixture**: $\text{Gini} = 1 - \sum_i p_i^2$. Meaning: pick two rows at
     random with replacement; the chance that their classes differ. No logarithm. 0 when pure, 0.5
     for an even two-class mix, $1 - 1/k$ for $k$ even classes.
  2. **Beside entropy**: $p$ 0.1: 0.18 and 0.469; 0.2: 0.32 and 0.722; 0.3: 0.42 and 0.881; 0.4:
     0.48 and 0.971; 0.5: 0.5 and 1. Same shape, usually the same choice.
  3. **CART** (classification and regression trees): Gini index, binary splits only.
  4. **The loan data**: parent 0.420. Home Owner: 0 and 0.490, weighted 0.343, gain 0.077. Marital
     Status: 0.400, 0.400, 0.343. Income at 97.5: 0.300, gain 0.120 (all thresholds: 0.420, 0.400,
     0.375, 0.343, 0.417, 0.400, 0.300, 0.343, 0.375, 0.400, 0.420).
  5. **The root, and the rest of the tree**: Income at 97.5. Above it 4 rows, all No. Below it 3 Yes
     and 3 No, Gini 0.5; Income at 80 splits them into pure leaves. The whole tree asks income
     twice: Yes only between 80K and 97.5K. Ten of ten rows with two questions.
  6. **Using the rows of the node only**, as in week 7.
- Test yourself: the (12, 8) node into (9, 1) and (3, 7): 0.48 to 0.30, gain 0.18.
- Figures: (1) Gini and entropy curves; (2) Home Owner split with Gini at each node; (3) candidates
  ranked by weighted Gini; (4) the finished CART tree beside an income line with the band marked.
- "Gini ratio" is used by some as another name for the index; the post uses Gini index.

## 05 `05-gain-ratio.md`: "Gain ratio: when a column has too many values"

- T8 01:35:03 to 01:50:42, 02:05:28 to 02:09:49. D slides 75 to 78 (Problem Type 10), 41 part 2.
- Headings:
  1. **A column that wins and teaches nothing**: $x_1$ = 1 to 5 with labels Yes No Yes No No. Every
     branch is pure, gain 0.971, the most possible, and no new row can use it.
  2. **Split information**: $-\sum_i \frac{|S_i|}{|S|}\log_2\frac{|S_i|}{|S|}$, the entropy of the
     split's own sizes. Two halves 1; $n$ single rows $\log_2 n$.
  3. **Gain ratio** = gain divided by split information. C4.5 uses it.
  4. **20 customers** (Table E), $H = 1$. Gender (6,4), (4,6): gain 0.029, split 1, ratio 0.029. Car
     Type (1,3), (8,0), (1,7): 0.620, 1.522, 0.408. Customer ID: 1, 4.322, 0.231. Gain picks the
     ID, gain ratio picks Car Type. Shirt Size, for practice: 0.012, 1.959, 0.006.
  5. **It is a correction, not a guarantee**: number the 14 PlayTennis days and Day has gain 0.940
     and ratio 0.247, still above Outlook's 0.156. In the shapes table Object ID has 0.313, above
     Size 0.231 and Shape 0.212. So remove ID columns yourself. A column with one value has split
     information 0 and is skipped. Exam: limits of information gain (2024-25 make-up Q6 (c)).
  6. **Four measures in one table**: entropy, gain, Gini, gain ratio: formula, high or low is good,
     who uses it. The lecturer would pick gain ratio if allowed one.
- Figures: (1) five one-row leaves; (2) gain, split information and ratio as bars for three columns;
  (3) Car Type and Customer ID splits drawn to scale.
- Kept questions: the full repeat (02:05:28); is the ID split any good in practice (01:36:09).

## 06 `06-minimum-description-length.md`: "Minimum description length"

- T8 01:50:42 to 02:03:24. D slides 79 to 84 (Problem Type 11).
- Headings:
  1. **Send the labels in the fewest bits**: send a tree, then the list of its mistakes. A bigger
     tree costs more bits, more mistakes cost more bits.
  2. **The cost**: internal nodes x $\log_2 m$ + leaves x $\lceil\log_2 k\rceil$ + errors x
     $\log_2 n$; $m$ attributes, $k$ classes, $n$ training rows (to say which row is wrong).
  3. **Worked**: 16 attributes, 3 classes: 4 bits a node, 2 bits a leaf. (a) 2 nodes, 3 leaves, 7
     errors: $14 + 7\log_2 n$. (b) 4 nodes, 5 leaves, 4 errors: $26 + 4\log_2 n$. $n$ = 8: 35 and 38;
     16: 42 and 42; 32: 49 and 46. Equal when $3\log_2 n = 12$. Few rows favour the small tree.
  4. **Where it comes from**: the most probable hypothesis given the data; $\arg\max P(D|h)P(h)$
     becomes $\arg\min [-\log_2 P(D|h) - \log_2 P(h)]$, and the best code for an event of
     probability $p$ takes $-\log_2 p$ bits (link week 7 post 02; Bayes' theorem ism/week-04/01).
  5. **Occam's razor and overfitting**: prefer the shorter hypothesis that explains the data; no
     separate validation rows are needed.
- Figures: (1) two trees with bits written on each part; (2) the two cost lines against
  $\log_2 n$ crossing at $n = 16$; (3) stacked bars, tree bits and error bits.
- Kept question: which tree, (a) or (b) (01:53:19). The computer memory picture (01:51:43) becomes
  one line: bits have a cost, so fewer are preferred.

## 07 `07-missing-values-in-a-decision-tree.md`: "Missing values in a decision tree"

- Not taught in class. The handout (session 6) names missing attributes. Short post. Only the
  prediction side came up (T7 00:19:56), in week 7 post 01.
- Headings:
  1. **Simple ways**: fill with the most common value, overall or within the class (link
     ml/week-03/03).
  2. **C4.5's way, growing**: PlayTennis with D12's Outlook missing. On the 13 known rows (8 Yes, 5
     No) $H = 0.961$, weighted 0.747, gain 0.214; times the known share 13/14 gives 0.199, still
     the highest. D12 then goes down all three branches in parts: 5/13, 3/13, 5/13. Branch weights
     5.385, 3.231, 5.385, which add to 14.
  3. **C4.5's way, predicting**: Outlook unknown, Humidity High, Wind Weak on the finished tree:
     Sunny says No (5/14), Overcast Yes (4/14), Rain Yes (5/14). Yes with 9/14 = 0.643.
- Test yourself (practice sheet Q3): 60 of 85 known ages above 30, so a row with no age goes 0.706
  and 0.294.
- Figures: (1) one row split into three parts by weight; (2) the prediction with the three weights;
  (3) table of simple fills against fractions.

## 08 `08-nearest-neighbours-and-locally-weighted-regression.md`: "Nearest neighbours and locally weighted regression"

- Not taught in class. The handout puts it in session 7, inside the mid-sem; no mid-sem paper has
  asked it, 7 of 9 end-sems have. The deck lists it as module 6, so the class may teach it later;
  extend this post then. The plain vote with $k = 3$ is in ml/week-02/05: link, do not repeat.
- Headings:
  1. **Reminder and distances**: Euclidean and Manhattan (link ml/week-04/10). Six points, new point
     (3, 5): nearest three are A, A, B by both, so A.
  2. **The answer can change with k**: 2021-22 make-up Q1, point (1, 1). Distances 1, 1, 1 (all
     Positive), 1.414, 1.414, 2, 2 (all Negative). $k = 3$ Positive 3 to 0, $k = 5$ 3 to 2, $k = 7$
     Negative 4 to 3. Small $k$ high variance, large $k$ high bias; choose by validation.
  3. **Closer neighbours count more**: weight $1/d^2$. At $k = 7$: Positive 3, Negative 0.5 + 0.5 +
     0.25 + 0.25 = 1.5, so Positive.
  4. **Predicting a number**: houses 1500, 1800, 1900, 2200, 2500, 3000 sq ft at 300, 350, 400, 500,
     520, 600 thousand. For 2000 with $k = 3$: 416.67; weighted by $1/d^2$ (4, 1, 1): 408.33.
  5. **Locally weighted regression**: fit a line for each query, each row's squared error multiplied
     by $K(d) = e^{-d^2/(2\tau^2)}$. Same houses, $\tau = 200$: weights 0.044, 0.607, 0.882, 0.607,
     0.044, 0.000; line $-214.07 + 0.3207x$, so 427.25 at 2000. One line for all rows: 414.12.
     Nothing is learned in advance (lazy), and every query uses the stored rows.
  6. **One gradient step** (2025-26 make-up Q3): min-max features, 4 neighbours P7, P2, P1, P6, plain
     mean 10.0. Start (1.5, 0.8, 0.4), bandwidth 2, rate 0.1, summed gradient: weights 0.992, 0.986,
     0.984, 0.979; new (4.6233, 1.8854, 2.8957); prediction 2.0667 to 7.2608.
  7. **Radial basis functions**: $f(x) = w_0 + \sum_u w_u e^{-d(x_u, x)^2/(2\sigma_u^2)}$, bumps
     fixed at chosen centres and weights learned once, so it is an eager relative of the local fit
     (Gaussian basis functions: ml/week-04/08).
- Figures: (1) three rings round (1, 1); (2) house prices with the kernel under the axis and the
  local line; (3) global against local line; (4) three Gaussian bumps and their sum.
- Scale the features first (ml/week-03/06).

## For the mid-sem revision page: the December 2025 paper

30 marks; typed in `../../past-papers/working_folder/papers/2025-26-sem1-midsem-regular.md`. Question
3 (the tree) is worked in week 7 post 05. The others belong to the revision page:

| Q | Marks | Topic | Class discussion in T8 | Answer, recomputed |
| --- | --- | --- | --- | --- |
| 1 (a) | 1 | fill a missing value | 02:17:13 | mean and median of 7, 5, 8, 4 are both 6 |
| 1 (b) | 3 | z-score by hand | 02:17:13 to 02:18:28 | runs: mean 860, sd 28.28; wickets: 48, 5.66 (dividing by $n$); both columns -1.414, -0.707, 0, 0.707, 1.414 |
| 1 (c) | 4 | one step, logistic regression | 02:18:28 to 02:21:02 | $h$ 0.593, 0.596, 0.668, 0.753, 0.716; mean gradient 0.0651, -0.1957, 0.1984, 0.1984; new $\theta$ 0.0935, 0.1196, 0.0802, 0.1802 (key 0.0935, 0.1195, 0.0803, 0.1803) |
| 1 (d) | 1 | log loss after the step | 02:21:02 | 0.6645, down from 0.6749 (key prints no value) |
| 1 (e) | 1 | Team D's probability | 02:21:17 to 02:22:20 | $z = 1.234$, 0.775 |
| 2 | 3 | more data did not help | 02:24:08 | low bias, high variance; model too complex or new data noisy; simpler model or regularization |
| 4 (a) | 2 | confusion matrices at 0.5 | 02:33:40 to 02:34:40 | M1: TP 3, FN 2, FP 1, TN 4. M2: TP 1, FN 4, FP 1, TN 4 |
| 4 (b) | 3 | precision, recall, F | 02:33:40 | M1 0.75, 0.6, 0.667. M2 0.5, 0.2, 0.286 |
| 5 A | 2 | coefficients and units | 02:37:39 to 02:38:54 | 200 per m², 5 per year; in ft² the coefficient is 200 / 10.764 = 18.58 and predictions stay the same |
| 5 B | 1 | large and near-zero slope | 02:39:27 to 02:42:43 | $\theta_1$ far from its optimum, $\theta_2$ near its own or its feature matters little |
| 5 C | 1 | area or age | 02:43:20 to 02:45:15 | the key says area (200 against 5); a fair comparison needs standardised features |

Questions asked while solving it, to keep on that page: sum or mean in the gradient (02:19:20: the
key uses the mean); derive the partial derivatives first? (02:20:35: no, apply the update); are
steps marked (02:23:26); three classes (02:36:31: one against the rest); specificity (02:36:49);
does the 200 change with the unit (02:44:33: yes).

## Week page: Course notes

- Closed book, formulas from memory; calculator provided; answer in the booklet or on screen; no
  coding; each subject in the regular or the make-up slot, not both; two model papers with answers
  on Taxila; next class on 8 or 9 January 2027.
- Reading a question: CART means Gini and binary splits; ID3 means information gain, and so does a
  question that names no measure; a lower node uses only the rows that reach it; if a value is
  missing, write your assumption first (rate 1 and Manhattan distance keep hand work short).
- Slips a reader may meet in their own notes: in minimum description length $n$ is the number of
  training rows, not attributes (D slide 81), and "4 x 5" on D slide 82 is $4\log_2 n$; gain is the
  parent's entropy minus the weighted entropy, so the five-row ID example gains 0.971, not 1; the
  test error, not the training error, picks the tree size, so 50 to 80 nodes is not the best size
  in D slide 69; the least number at a leaf counts training rows, not nodes; row 6 of the loan table
  is Married on D slides 10, 48 and 85 and Single on 53 and 70 to 74 (with Married, that split has
  weighted entropy 0.600 and Gini 0.300); "Big" under Round, Brown on D slide 57 should be Small; the
  new customer of December 2025 Q3 (iv) is Yes; reducing the data is no cure for overfitting; sorting
  is not needed for one fixed threshold.

## Shared terms

| Term | Post |
| --- | --- |
| binary split, multi-way split, threshold (cut) of a numeric attribute | 01 |
| training rows per leaf, maximum depth | 02 |
| pruning, pre-pruning, post-pruning, prune set, error rate (in pruning) | 03 |
| Gini index, CART | 04 |
| split information, gain ratio, C4.5 | 05 |
| minimum description length, Occam's razor, most probable (MAP) hypothesis | 06 |
| fractional rows (missing values in C4.5) | 07 |
| distance-weighted vote, k-nearest neighbours regression | 08 |
| locally weighted regression, kernel (weighting), bandwidth | 08 |
| radial basis function | 08 (Gaussian basis function: ml/week-04/08) |
