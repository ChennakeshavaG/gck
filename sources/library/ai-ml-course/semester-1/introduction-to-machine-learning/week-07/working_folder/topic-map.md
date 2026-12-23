# Topic map: Machine Learning, week 7 (lecturer B, 2026-12-12)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/`
Date of every post: 2026-12-12.

## Sources

- `transcript.md`, 00:00:03 to 02:15:27 ("T7" below). `../../week-08/working_folder/transcript.md`
  is "T8".
- `slides.md`, the decision tree deck ("D slide N"). This class taught D slides 1 to 41; week 8
  taught 44 to 86. Tables A (EnjoySport), B (PlayTennis), C (loan), D (shapes) and E (customers)
  are typed out at the top of `slides.md`.
- `../../past-papers/working_folder/`: decision trees were asked in all 8 mid-sem papers, for 4
  to 8 marks. "Exam:" below names the question a section answers.

Every number here was recomputed in Python, log base 2. Gains are taken from unrounded entropies,
so a last digit can differ from the slides (0.247 for the slide's 0.246).

## Choices made for both weeks

- **Loan table, row 6 is Single everywhere.** Every loan result worked in class uses it: the three
  Marital Status splits (0.400, 0.400, 0.343) and the tie with Home Owner at 0.343 (T8 01:32:25).
  The trees of D slide 10 fit all ten rows either way. Only the unsolved exercise on D slide 85
  prints Married; it is worked with Single, which also removes a tie in one of its leaves.
- **Shapes tree, Oval branch: corrected 2026-12-23.** ID3's rule gives the empty Black branch the Oval majority, Reject, so the untouched tree scores 2 of 4 (TP 1, FN 2, FP 0, TN 1), not the 1 of 4 of class ("Brown or any other colour" gives Allow, D slide 63), here and in 06 below.
- PlayTennis under Rain: Strong gives No (D6, D14), Weak gives Yes (D4, D5, D10).
- The December 2025 tree question is worked in post 05 here (its ideas are this week's), although
  the class solved it in week 8.

## What the Library already holds

- ml/week-01/01: a decision tree named as learned nested questions. ml/week-02/06: a tree is easy
  to read; the bank question. ml/week-02/05: eager learning, k-nearest neighbours, overfitting.
- ml/week-04/09: bias, variance, training against validation error. ml/week-03/05: rare classes,
  stratified sampling. ml/week-04-webinar/06: data leakage, fitting steps on training rows only.
- Week 6 of this subject (mapped separately): logistic regression, the confusion matrix and its
  measures, ROC, k-fold cross-validation, class imbalance. Link by topic; do not teach again.
- ism: expected value, conditional probability. dnn/week-04/04 and week-05/03: cross-entropy.

## 01 `01-what-a-decision-tree-is.md`: "What a decision tree is"

- T7 00:00:35 to 00:41:12. D slides 4 to 12, 36.
- Headings:
  1. **A chain of questions.** The learned nested if / else (link ml/week-01/01). The school flow
     chart as the familiar start.
  2. **Mammal or not: a first tree by common sense.** The 15 animals of D slide 7 (use the columns
     body temperature, gives birth, class). Seven are warm-blooded: human, whale, bat, pigeon,
     cat, penguin, porcupine. Of those, pigeon and penguin do not give birth. Tree: warm-blooded?
     then gives birth? It fits all 15 rows; the leopard shark gives birth and is cold-blooded.
     Two questions of eight columns are enough.
  3. **The parts of a tree.** Root node (0 edges in), internal node (1 in, 1 or more out, usually
     2 or more), leaf node (1 in, 0 out, holds the class), branch (one result of the test), depth
     (the most questions on any path from root to leaf). Pure node: all its rows are one class.
  4. **A tree is a set of rules.** The PlayTennis tree, shown finished. Yes when (Outlook = Sunny
     and Humidity = Normal) or (Outlook = Overcast) or (Outlook = Rain and Wind = Weak); the signs
     for "and" and "or". Follow <Sunny, Hot, High, Strong>: No, after two questions. Code: the
     same tree as nested Java ifs.
  5. **What shape of boundary it draws.** Logistic regression draws one straight line; a tree cuts
     with lines parallel to the axes, one feature at a time (D slide 6, redrawn with made-up
     points). Where it stands among the nonlinear classifiers still to come: SVM, random forest,
     boosting, neural networks (one line).
  6. **One data set, many trees.** The loan table (Table C, row 6 Single) and its four trees:
     (a) one leaf No, 7 of 10 right; (b) Home Owner, both leaves No, 7 of 10; (c) then Marital
     Status, {Single, Divorced} Yes and Married No, 8 of 10 (rows 3 and 6 wrong); (d) then income
     below 80K No, else Yes, 10 of 10. How 80K is found: week 8 post 01.
  7. **Why not the tree that fits exactly.** Eight students, four yes or no features: a tree with
     one leaf per student covers 8 of the $2^4 = 16$ possible rows and says nothing about the other
     8. A good tree is smaller and each leaf covers several rows.
  8. **How many trees there are.** 4 Boolean attributes give 16 possible rows, each labelled yes or
     no, so $2^{16} = 65{,}536$ different functions, and at least that many trees. So trees are
     grown greedily: the best question now, never revised. Exam: 2022-23 QC (d).
  9. **A missing value** in a column the tree asks about stops the walk; one in a column it never
     asks does not matter. Fill it as in training (link ml/week-03/03; week 8 post 07).
- Figures: (1) the mammal tree with the animals falling to leaves; (2) the parts of a tree,
  labelled; (3) PlayTennis tree with one path lit; (4) line against axis-parallel cuts; (5) loan
  trees (a) to (d) as small multiples with rows right.
- Kept questions: missing feature (00:19:56, 00:20:49, 00:21:16, 00:23:18); exact or good enough
  (00:29:38, 00:33:19).
- Added: Java code, the count of trees, rows right for (a) to (d).
- Course correction carried in place: an exact tree is 100% right on training rows.

## 02 `02-entropy.md`: "Entropy: how mixed a group is"

- T7 00:41:12 to 00:59:25. D slides 13 to 16.
- Headings:
  1. **What we need**: a number that is 0 for a pure group and largest for an even mix.
  2. **Surprise**: information of an event, $I = \log_2 \frac{1}{p} = -\log_2 p$ bits. $p = 1$: 0;
     $p = 0.5$: 1; $p = 0.25$: 2; $p = 0.2$: 2.32; $p = 0.8$: 0.32. Refresher on log base 2, why a
     log (independent events add), why base 2 (bits). Exam: 2024-25 regular Q5 (d).
  3. **Entropy is the average surprise**: $H(S) = -\sum_{i=1}^{c} p_i \log_2 p_i$, $p_i$ = share of
     class $i$ in the group; $0 \log_2 0$ is taken as 0. Why the $p_i$ in front: it is the weight
     in an expected value (link ism). Two-class form with $p_+$ and $p_-$.
  4. **Worked**: [14+, 0-] 0; [9+, 5-] 0.940, term by term 0.410 + 0.531; [7+, 7-] 1; [3+, 1-]
     0.311 + 0.5 = 0.811; [2+, 1-] 0.918.
  5. **The curve** of $H$ against $p_+$: 0 at both ends, 1 at 0.5, steep near the ends. Values: 0.1
     gives 0.469, 0.2 0.722, 0.3 0.881, 0.4 0.971.
  6. **More than two classes**: from 0 to $\log_2 k$. Four equal classes 2 bits; (0.7, 0.1, 0.1, 0.1)
     1.357 bits; five of each of three classes 1.585. The base stays 2 whatever the class count.
     Exam: 2024-25 regular Q5 (a) to (c).
  7. **Another base** multiplies every entropy by one constant, so no ranking changes ([9+, 5-] is
     0.652 with natural logs).
  8. **Low is good here.** In a tree entropy measures impurity. Same formula as cross-entropy when
     prediction equals truth (one line, link dnn/week-04/04).
- Figures: (1) three groups of dots, pure to even, with entropy; (2) surprise against $p$; (3) the
  entropy curve with worked points; (4) bars for four classes, even against skewed.
- Kept questions: does high entropy give more to learn from (00:43:25: a varied training set is a
  different matter; entropy here scores one group after a question); why the extra factor
  (00:51:18); where the base comes from, is it the two classes (00:52:06, 00:52:59); are 14 and 0
  random examples (00:58:49).

## 03 `03-choosing-the-root-by-weighted-entropy.md`: "Choosing the first question by weighted entropy"

- T7 00:59:25 to 01:22:54. D slides 17 to 23 (Problem Types 1 and 2).
- Headings:
  1. **The data**: EnjoySport, four rows (Table A). Class entropy $H(3,1) = 0.811$: mixed, so a
     question is needed.
  2. **Split and measure**: weighted entropy $\sum_v \frac{|S_v|}{|S|} H(S_v)$; why the weights (one
     pure row out of four should count for little).
  3. **All five columns**: Sky (3,0) (0,1) gives 0; AirTemp the same, 0; Humidity $\frac14(0) +
     \frac34(0.918) = 0.689$; Wind one value, 0.811, no change; Forecast $\frac12(0) + \frac12(1) =
     0.5$. Lowest wins: Sky or AirTemp.
  4. **Two columns that say the same thing**: Sunny always comes with Warm, so one is redundant.
     Two equally good trees. A tree can be used to drop columns.
  5. **When a branch stays mixed**: suppose Humidity were the root. Normal is pure (1 row). High has
     3 rows, $H(2,1) = 0.918$. Measure again on those 3 rows only: Sky or AirTemp 0, Forecast
     0.667, Wind 0.918.
  6. **When to stop** (short; full list in post 05).
- Figures: (1) drawn worked example: rows sorted into Humidity branches with weights; (2) bar chart
  of the five weighted entropies; (3) the subset of rows moving down the High branch.
- Kept questions: what a pure split means (01:07:11); is this all to find the root (01:09:34); can
  we sort them and take the smallest (01:10:06: yes); why work out the class entropy first
  (01:14:08: it tells whether a tree is needed, and post 04 measures against it).

## 04 `04-information-gain.md`: "Information gain"

- T7 01:22:54 to 01:41:34, 01:56:14 to 01:57:02; T8 00:04:06 to 00:06:01. D slides 24 to 30.
- Headings:
  1. **The drop in entropy**: $\text{Gain}(S, A) = H(S) - \sum_v \frac{|S_v|}{|S|} H(S_v)$. Each
     symbol. The first term is the same for every column, so highest gain and lowest weighted
     entropy always choose the same column. Gain high is good, entropy low is good.
  2. **PlayTennis**: Table B, 9 Yes and 5 No, $H = 0.940$.
  3. **Wind**: Weak (6,2) 0.811, Strong (3,3) 1; weighted 0.892; gain 0.048.
  4. **Humidity**: High (3,4) 0.985, Normal (6,1) 0.592; weighted 0.789; gain 0.152.
  5. **Outlook and Temperature**: Outlook Sunny (2,3) 0.971, Overcast (4,0) 0, Rain (3,2) 0.971,
     weighted 0.694, gain 0.247. Temperature Hot (2,2) 1, Mild (4,2) 0.918, Cool (3,1) 0.811,
     weighted 0.911, gain 0.029. Outlook is the root.
  6. **From counts alone**: a node (12, 8) split into (9, 1) and (3, 7): $H$ 0.971, 0.469, 0.881,
     weighted 0.675, gain 0.296, a useful split. Then 9 repay and 5 default, income High (6,2) and
     Low (3,3): gain 0.048, a poor one (the same counts as Wind). Exam: 2024-25 make-up Q6;
     January 2026 Q2.
  7. **The names**: Hunt's algorithm is the general scheme (split, and split again until nodes are
     pure), with no fixed measure. ID3 (Iterative Dichotomiser 3) is that scheme with information
     gain. C4.5 uses the gain ratio and takes numbers and missing values; CART uses the Gini index
     and binary splits (week 8).
- Figures: (1) parent bar minus weighted bar, gain as the gap; (2) Humidity and Wind side by side
  with counts; (3) gains of the four columns as bars; (4) the (12, 8) split drawn.
- Kept questions: high or low (01:23:56); does the gain fall when the weighted entropy is large
  (01:27:12, with 1 - 0.2 and 1 - 0.9); where 0.811 comes from (01:34:01); is 0.940 the entropy of
  the target (01:39:20: yes, "parent" is the usual word for the node being split).

## 05 `05-growing-the-whole-tree-with-id3.md`: "Growing the whole tree with ID3"

- T7 01:20:45 to 01:22:54, 01:41:34 to 01:56:14; T8 02:24:08 to 02:33:40 (the December 2025 tree
  question). D slides 23, 31 to 35.
- Headings:
  1. **After the root**: Overcast is pure (D3, D7, D12, D13), leaf Yes. Sunny and Rain hold 5 rows
     each.
  2. **The Sunny rows** D1, D2, D8, D9, D11: $H(2,3) = 0.971$. Gains: Humidity 0.971, Temperature
     0.571, Wind 0.020. High {D1, D2, D8} No; Normal {D9, D11} Yes.
  3. **The Rain rows** D4, D5, D6, D10, D14: $H(3,2) = 0.971$. Wind 0.971, Temperature 0.020,
     Humidity 0.020. Strong {D6, D14} No; Weak {D4, D5, D10} Yes.
  4. **The finished tree**: Temperature is never asked. On one path a categorical column is used at
     most once; different branches may ask different columns.
  5. **The algorithm**: D slide 35's pseudo-code as a short recursive function, with three stops:
     all rows one class; no columns left, so majority vote; no rows for a value, so the parent's
     majority. Practical limits (depth, rows per leaf, small gain) and majority voting at a mixed
     leaf; the comparison with stopping gradient descent at a threshold (link ml/week-04/03).
  6. **Three classes**: 15 students, 5 Excellent, 5 Good, 5 Poor (2023-24 second semester Q5). $H =
     1.585$; Exam Preparation Time gain 1.325 (Low 1 Excellent and 5 Poor, 0.650; Medium and High
     pure), Attendance 0.634, Extracurricular 0.083. Depth-1 tree with majority leaves: Low Poor,
     Medium Good, High Excellent. Exam: also 2023-24 regular Q5 and make-up Q5, same method.
  7. **One branch, as an exam asks it**: the December 2025 purchases table, 8 rows, 5 Yes and 3 No.
     (i) $H = 0.954$. (ii) Young is (3,1), 0.811, not pure; Income splits it into pure leaves (Low
     No; Medium and High Yes), Occupation leaves Student mixed. (iii) Over the whole table Income is
     pure for every value and each Occupation is mixed: Income. (Gains, for checking: 0.954 against
     0.049.) (iv) By the majority of the Young rows, the new customer (Young, Low, Professional) is
     Yes, 3 to 1. The finished tree would say No, so answer the method the question names.
- Test yourself: the shapes table (Table D), D slide 41 part 1. $H(4,5) = 0.991$; Shape 0.324, Size
  0.229, Colour 0.186. Round: Reject. Square: Size (0.811; Colour 0.311). Oval: Colour (0.918; Size
  0.252). Also the 2022-23 table: $H = 0.991$, a1 0.229, a2 0.007.
- Figures: (1) the 14 rows flowing into three branches; (2) gains at the Sunny and at the Rain node
  as small multiples; (3) the finished tree with row names in each leaf; (4) the purchases table
  with the Young rows lit; (5) the depth-1 tree for students.
- Kept questions: repeat of the subset idea (01:43:04); grow until all leaves are pure? (01:53:41);
  is a level limit set (01:54:04); a class is still needed at a mixed leaf (01:54:32).

## 06 `06-using-and-judging-a-decision-tree.md`: "Using and judging a decision tree"

- T7 00:22:27 to 00:26:24, 01:57:02 to 02:10:32. D slides 36 to 41 (Problem Types 3 and 4).
- Headings:
  1. **Predicting**: <Sunny, Hot, High, Weak>: No. Each question leaves only one branch to look at,
     so a prediction costs at most the depth of the tree.
  2. **Scoring on rows it has not seen**: EnjoySport tree on Sky is right on 4 of 4 training rows
     and wrong on the fifth (Rainy, Warm, Normal, Breeze, Same; true class Yes, tree says No). The
     equally good AirTemp tree gets it right. One row settles nothing; it shows why training rows
     cannot judge a tree. Exam: 2023-24 regular Q5 (b).
  3. **Worked**: the shapes tree on its four held-back rows (D slide 41 parts 3 and 4), positive =
     Allow. Predictions Allow, Reject, Allow, Reject; true Reject, Allow, Allow, Allow. TP 1, FN 2,
     FP 1, TN 0: accuracy 0.25, precision 0.5, recall 0.333, F1 0.4; training accuracy 9 of 9.
     Confusion matrix and measures: link week 6. The cure is week 8.
  4. **Comparing models**: tune each on validation rows, then compare the finished models on the
     same test rows. Training error shows how complex a model is, not how good.
  5. **The same preparation for new rows**: scaling values are learned from the training rows and
     reused (salaries 2,000, 20,000 and 200,000 to 0, 0.091 and 1 by min-max). Split first, then
     learn them; link ml/week-04-webinar/06. A tree needs no scaling (link ml/week-03/06).
  6. **What trees are good at**: cheap to build and use, readable when small, unused columns
     ignored, categories counted as they are, so no number coding is needed (logistic regression
     multiplies a feature by a weight, so it needs numbers). Exam: 2023-24 make-up Q5 (b).
     scikit-learn's trees still want numbers: a library limit.
  7. **What they are bad at**: greedy, so not always the best tree; one column per question, so a
     slanted boundary becomes a staircase; small changes in a value can flip the class; large trees
     overfit. Interaction example: XOR, where either column alone gains 0 and both together decide
     fully.
  8. **Imbalanced classes**: a tree can be grown on them and makes a fair baseline, but entropy and
     majority leaves lean to the common class, so use the methods of ml/week-03/05 and judge by
     recall and precision.
  9. **Where they are used**: biomedical, manufacturing, banking, make or buy.
- Figures: (1) the path of one record with the unused branches faded; (2) four held-back rows with
  predicted and true class beside the confusion matrix; (3) staircase against a slanted line; (4)
  XOR as four coloured squares.
- Kept questions: is the Wind side ignored (02:00:39); is scaling done before the split (02:07:39);
  must Temperature be supplied when deployed (02:08:50, 02:10:02: the input format may still demand
  the column, but its value changes nothing); which measures compare models (02:03:35).
- Object ID as a column (D slide 41 part 2): week 8 post 05.

## Week page: Course notes

- Mid-sem syllabus runs to the end of decision trees (the week 8 class). Questions test concepts,
  two or three correct lines are enough; no definitions to recite (02:11:24 to 02:12:07). Her sample
  types: why a large lambda pushes ridge weights towards 0; one or two gradient descent steps; why
  high gain and low entropy; which error matters more in a disease test.
- Regular and make-up slots; questions by Teams chat; grading is relative; do D slide 41 by hand.
- Slips a reader may meet in their own notes: $H(3,1)$ is 0.811, not 0.94 (D slides 17 to 22), and
  Humidity 0.689, not 0.68; PlayTennis has 9 Yes and 5 No, not 7 and 7; Gain of Wind is 0.048, not
  0.084 (D slide 30); "3.5" on D slide 32 is 3/5; the Strong and Weak leaves are swapped on D slides
  33 and 39; OB105 is printed twice on D slide 41; Hunt's algorithm is not tied to entropy; Mitchell
  covers decision trees in chapter 3, not 6; "immune" to outliers and imbalance is too strong.

## Shared terms

| Term | Post |
| --- | --- |
| root node, internal node, leaf node, branch, depth (of a tree) | 01 |
| pure node, homogeneous and heterogeneous split | 01 (pure); 03 (split) |
| greedy algorithm | 01 |
| information (surprise), bit | 02 |
| entropy, impurity | 02 |
| weighted entropy | 03 |
| redundant attribute | 03 |
| information gain, parent and child node | 04 |
| Hunt's algorithm, ID3 (C4.5 and CART named) | 04 |
| majority voting (at a leaf), stopping rule | 05 |
| interaction between attributes, XOR | 06 |
