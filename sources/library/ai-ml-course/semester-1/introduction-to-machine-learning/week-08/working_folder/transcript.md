# Transcript: Machine Learning, week 8 (lecturer B)

Lecture held 2026-12-19 (date on the recording file and on the instructor's desktop clock), 00:00:03 to 02:49:36, starting about 10:30. The lecture finishes decision trees: continuous and many-valued attributes, overfitting, pre-pruning and post-pruning, the Gini index, gain ratio, and minimum description length. The last 40 minutes walk through one past mid-sem paper and give exam advice. Made readable from `../transcript.vtt` and checked against frames of the recording. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess, `[check: ...]` a slip or a recomputed number, `[on screen: ...]` what was shown or written. People are not named. "D slide N" is the decision tree deck "CS7 & CS8", `../../week-07/slides.pdf`.

Throughout, the captions write "Genai index", "Guinea index" or "Kinney index" for **Gini index**; this is corrected without a mark.

---

## Part 1 of 4 (00:00:03 to 00:42:09)

Exam advice, a recap of the last class (entropy, information gain), then splits on attributes that are not two-valued: many categories (D slide 49), continuous values by binary split or bins (D slides 50 and 51), a multi-way split at label changes (D slide 52), and a binary split found by scanning every threshold (D slides 53 and 54). The part ends in the middle of the weighted entropy for threshold 65. The instructor lost time to a pen that would not write and changed laptops between 00:20:54 and 00:27:02; that is cut.

### About the exam

[00:00:04] The exam is close, and it is many years since most of the class wrote with pen and paper for three hours, so practise writing. There is a space on the computer to type answers, but typing equations wastes time; paper is better.

[00:00:15] A few problems may give their formula, but this is a closed book exam, so come knowing the formulas. The next exam, EC-3, is open book: there you may look formulas up. In this one everything comes from memory. The instructor does not want to scare anyone, only to have them come prepared.

[Q] [00:01:42] A student asks whether the exam is pen and paper only, to be scanned and uploaded.

[A] [00:01:53] That is one option, and the good one. At the centre the student scans a QR code and logs into a computer. The questions appear on the screen, with a space below each where an answer can be typed. There is no restriction: write in the booklet or type in the space.

[Q] [00:02:36] A student asks whether the centre provides the booklet.

[A] [00:02:40] Yes, as in a regular exam, with additional sheets if needed and proctors around.

[00:02:52] There are two slots, regular and makeup. Students usually divide the load, for example two subjects in regular and two in makeup. A subject can be taken in one slot only, not both. Whatever is scheduled for the regular slot must be taken there.

### Recap: how a tree picks its attributes

[Instructor asks] [00:04:06] The last class was on decision trees. How do we know which feature goes at the top of the tree, which in the second layer, which in the third?

[Class] [00:04:37] From the training data we made a table per feature to see which feature gives the result, calculated the information gain, and used that to decide the root, the middle nodes and the leaves.

[00:05:01] The instructor agrees: either information gain or entropy. With entropy "we call it Hunt's algorithm"; with information gain "we call it ID3". Entropy is an impurity measure, so the lesser the better. Information gain uses the same $p_i \log p_i$, but takes the entropy of the parent (the class label) and subtracts the entropy of the child (the feature). As the word gain suggests, the higher the better. [check: the split by name is a class shorthand. Hunt's algorithm is the general recursive way of growing a tree and is not tied to entropy. Lowest weighted entropy and highest information gain always choose the same attribute, because the parent's entropy is the same for all attributes.]

[00:06:01] The last class also worked an example to find the topmost node, intermediate nodes and leaves. The instructor asks whether anyone solved the given example with pen and paper; not yet. It must be done this week, otherwise the learning is wasted. Doubts can go in the Teams chat.

[00:06:34] Today finishes decision trees, and everything studied up to today is in the mid-term exam.

### What was skipped last time: the type of the attribute (D slide 48)

[00:06:34] In the last session the variables were treated as categorical, without much attention to data type. The home owner example had a continuous variable, annual income, and a cutoff of 80K [heard: ATK] that "somebody gave". Marital status had three categories (single, married, divorced), and how to treat three was not explained. In that tree the root is home owner and marital status is an internal node.

[on screen, D slide 48: Home Owner Yes gives Defaulted = No. Home Owner No goes to Marital Status. Married gives No. Single or Divorced goes to Annual Income: below 80K No, 80K or more Yes.]

### Many categories: multi-way or binary split (D slide 49)

[00:10:45] The question is what to do with a categorical attribute that has more than two categories, and with a continuous one. First, many categories. In the tree, single and divorced were clubbed as one branch and married was the other. How was that chosen?

[00:10:45] Option one is a multi-way split: every category gets its own branch (single, divorced, married). The tree becomes more complex, with more internal nodes and leaves.

[00:11:45] Option two is a binary split: only two branches, so categories must be clubbed. The right ones have to be clubbed together, and that comes from domain expertise. Here single and divorced people can be put together because neither lives in a family setup. Someone else who knows family dynamics may group those who belong to one family group differently. It depends on the problem and needs a rationale. [on screen: the three possible binary splits, {Married} and {Single, Divorced}; {Single} and {Married, Divorced}; {Single, Married} and {Divorced}.]

[00:12:45] A second example is shirt size: small, medium, large, extra large. Club small with medium, and large with extra large. Small and large cannot be clubbed, because medium lies between them. The slide's other split keeps small alone and puts medium, large and extra large together. Small can never go with large or extra large alone, since there is a size in between. [The order of the sizes has to be respected.]

### Continuous values: a threshold, or bins (D slides 50 and 51)

[00:14:04] For income, one way is to put a threshold directly: greater than 80K or not, yes or no. That is a binary split.

[00:14:04] The other way is to bin the data, as in feature preprocessing, with equal width or equal frequency binning. For an age column, make groups such as infants, kids, teens, middle-aged and senior citizens, based on the domain. This is discretizing the data. [on screen: Annual Income with bins below 10K, [10K, 25K), [25K, 50K), [50K, 80K), above 80K.]

[00:15:05] How do we know where to split? Either a subject matter expert gives the threshold, or it is computed. For now this is the reason for splitting; the computing comes next. A multi-way split is allowed too, with a proper rationale.

[00:16:08] D slide 51 shows binary splits on two continuous columns in the play tennis tree: humidity on the left (above 75% No, at most 75% Yes) and wind on the right (above 20 No, at most 20 Yes). It is all about converting a continuous valued attribute into a finite categorical one.

[Q] [00:16:31] A student asks whether binning means removing a value, while bucketing means keeping that split.

[A] [00:16:40] No. Binning, bucketing and discretizing all mean the same. An age column can be grouped 0 to 10, 11 to 15, 15 to 20, and so on, based on the domain. [check: the groups should not overlap; 11 to 15 then 16 to 20.]

### The new attribute $A_c$ (D slide 52)

[00:27:21] Recap after the laptop change: to split a branch we need a threshold, from a subject matter expert or by computation. Take an attribute $A$ (home owner, humidity, whatever it is) and choose a cutoff $c$. Below the cutoff is labelled true, above it false (or the other way round, by rational choice):

$$A_c = \text{True if } A < c, \text{ False otherwise}$$

What is left is to find the cutoff $c$ (also called tau, $\tau$ [heard: "toe"]). The course gives a few ways ("like three ways").

### Way 1: multi-way split at the label changes (D slide 52, Problem Type 5)

[00:28:23] The attribute is temperature, the label is play tennis. Sort the temperatures in ascending order. Wherever the label changes, take the average of the two values on either side, and call it a threshold.

| Temperature | 40 | 48 | 60 | 72 | 80 | 90 |
| --- | --- | --- | --- | --- | --- | --- |
| PlayTennis | No | No | Yes | Yes | Yes | No |

$$c_1 = \frac{48 + 60}{2} = 54, \qquad c_2 = \frac{80 + 90}{2} = 85$$

[00:29:26] Such a pattern, where the label stays one class for a while and then changes, is usual in real data. With two thresholds, temperature gets a three-way split: 0 to 54, 55 to 84, and 85 to 100 (if 100 is the maximum).

[00:30:33] Nobody has to supply a value here. It is an easy statistical computation from the pattern of the labels, and it turns a continuous attribute into three categories.

### Way 2: binary split by scanning every threshold (D slides 53 and 54, Problem Type 6)

[00:30:33] The data is the home loan "defaulted" set, attribute annual income. First sort the column. Then linearly scan all possible thresholds, and pick the split point where the impurity is least.

| ID | Home Owner | Marital Status | Annual Income | Defaulted? |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125000 | No |
| 2 | No | Married | 100000 | No |
| 3 | No | Single | 70000 | No |
| 4 | Yes | Married | 120000 | No |
| 5 | No | Divorced | 95000 | Yes |
| 6 | No | Single | 60000 | No |
| 7 | Yes | Divorced | 220000 | No |
| 8 | No | Single | 85000 | Yes |
| 9 | No | Married | 75000 | No |
| 10 | No | Single | 90000 | Yes |

[check: row 6 is Single on D slides 53 and 70 to 74, but Married on D slides 48 and 85. It changes the marital status counts, not the income ones.]

[00:31:37] The same exercise was done when drawing the ROC curve (receiver operating characteristic): sort, list all thresholds, try each. There the aim was a large area under the curve. Here the aim is the least impurity.

[00:32:38] Choosing the thresholds: for the two ends, pick a value slightly below the smallest and slightly above the largest. Smallest is 60, so 55; largest is 220, so 230 (225 would also do). Every other threshold is the average of two neighbours: $(60 + 70)/2 = 65$, $(70 + 75)/2 = 72.5$, and so on up to $(125 + 220)/2 = 172.5$. (Values in thousands.)

[00:33:44] For a threshold such as 55, everything below gets one label and everything above gets the other. Those are predicted labels, and the true labels are already in the data. Comparing the two gives a confusion matrix (true positives, true negatives, false positives, false negatives), and from its counts an impurity score is computed.

[00:34:47] The slide's score is the Gini index, not taught yet at this point. For now read it as an impurity score like entropy.

#### Threshold 65

[Instructor asks] [00:36:00] The threshold is 65, the average of 60 and 70. Below 65 is predicted No, above 65 is predicted Yes. How many yes and no in each branch?

[Class] [00:37:52] Left branch: one No, zero Yes. For the right branch a student says nine Yes.

[00:38:22] Nine are predicted yes, but only three agree with the class label. The other six are No predicted as Yes. So left is (Yes 0, No 1) and right is (Yes 3, No 6).

[Q] [00:38:57] Students ask for a repeat.

[A] [00:38:58] The goal is the threshold with the least impurity. The candidate thresholds are known, but not which one is best, so compute the weighted entropy at each. At 65, the prediction is No for everything below and Yes for everything above. Left: one instance, truly No and predicted No; no Yes instance falls there (if one did, it would be wrongly predicted and counted). Right: ten points in all minus one leaves nine; three are truly Yes, six are No predicted wrongly.

[00:41:06] The weights are 1 out of 10 and 9 out of 10:

$$\text{weighted entropy}(65) = \frac{1}{10} E(1, 0) + \frac{9}{10} E(3, 6)$$

What is the entropy of the first term? (The part ends here; the answer opens part 2.)

---

## Part 2 of 4 (00:42:09 to 01:24:04)

Finishes the threshold scan, with 97.5 as the best split (D slide 54). Then overfitting in trees: a noisy example (D slide 55), its causes and three remedies (D slide 56), an overfitted tree checked on test data (D slide 57), pre-pruning (D slides 58 to 60), post-pruning (D slides 61 to 63), and the number of nodes against error (D slides 64 to 69).

### Threshold 65, continued

[Class] [00:42:09] Zero.

[00:42:09] The split is pure, so its entropy is 0:

$$\frac{1}{10}(0) + \frac{9}{10} E(3, 6)$$

which gives some value as the impurity score. The instructor does not work it out. [check: $E(3,6) = 0.918$, so the weighted entropy is $0.826$. The 0.400 printed on the slide is the weighted Gini index.]

[Q] [00:42:49] Why is the entropy of (1, 0) zero?

[A] [00:42:53] It is a pure, homogeneous split: everything in it belongs to one class. Impurity needs some mix. By the formula $p_i \log p_i$: one term has $p = 1$, where $\log 1 = 0$, and the other has $p = 0$, so the product is 0.

[00:43:57] For a very impure split, with crosses and circles in equal number, the next point could be either, like flipping a fair coin; there entropy is at its maximum, 1. Entropy (for two classes) ranges from 0 to 1. A pure split gives 0 and anything in between gives a value between 0 and 1. Entropy is an impurity score, so always go for the lesser. [on screen: a circle of crosses marked "pure split", and a mixed circle marked 1, range [0, 1].]

### Threshold 72.5, and the best one

[Instructor asks] [00:45:01] How do the counts change for threshold 72.5?

[Class] [00:45:22] After some back and forth: left No 2, Yes 0; right Yes 3, No 5.

[00:45:47] The right side can be had by subtraction: ten points, minus the two on the left and the three Yes, leaves five.

[00:45:55] The same is done for every split point. The slide's table:

| Split position | 55 | 65 | 72.5 | 80 | 87.5 | 92.5 | 97.5 | 110 | 122.5 | 172.5 | 230 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Yes ($\le$, $>$) | 0, 3 | 0, 3 | 0, 3 | 0, 3 | 1, 2 | 2, 1 | 3, 0 | 3, 0 | 3, 0 | 3, 0 | 3, 0 |
| No ($\le$, $>$) | 0, 7 | 1, 6 | 2, 5 | 3, 4 | 3, 4 | 3, 4 | 3, 4 | 4, 3 | 5, 2 | 6, 1 | 7, 0 |
| Weighted Gini | 0.420 | 0.400 | 0.375 | 0.343 | 0.417 | 0.400 | **0.300** | 0.343 | 0.375 | 0.400 | 0.420 |
| Weighted entropy [check: added here] | 0.881 | 0.826 | 0.764 | 0.690 | 0.875 | 0.846 | **0.600** | 0.690 | 0.764 | 0.826 | 0.881 |

[check: all Gini values recomputed and correct. Entropy picks the same threshold.]

[00:45:55] The least impurity is at 97.5. So 97.5 is the threshold, and annual income gets a binary split there.

[00:45:55] To compare: way 1 took the average wherever the label changed and gave a multi-way split. Way 2 is purely a binary split. It is a little tedious but mathematically justified: even without subject matter expertise, the data itself says the impurity is lowest at this threshold.

[Q] [00:47:33] A student asks whether the least impurity was found at threshold 72.5.

[A] [00:47:42] No, 97.5. The 72.5 working was only an exercise to see how the values are reached.

### Recap of overfitting and underfitting (D slide 55)

[Instructor asks] [00:48:00] Do we remember overfitting and underfitting?

[Class] [00:48:48] The curve of training against evaluation.

[00:48:51] Yes. [on screen: error against complexity, with a training curve and a testing curve; low variance at the left end, high variance at the right.] In an underfitted model both errors are high and the difference between them is small. The model is too easy, so its complexity must be increased. An overfitted model has learned more than needed and is tailored to the training set, so its training error is low but the error on a new sample is high; its complexity must be reduced. The aim is the middle, where the two errors are comparable.

### One noisy example (D slide 55)

[00:49:54] In the play tennis tree, Outlook = Sunny and Humidity = Normal leads to Yes. Now a noisy example arrives:

$$\langle \text{Outlook} = \text{Sunny}, \text{Temp} = \text{Hot}, \text{Humidity} = \text{Normal}, \text{Wind} = \text{Strong}, \text{PlayTennis} = \text{No} \rangle$$

[00:50:59] The tree has no such case. If the tree is changed to accommodate it (the second leaf has to be split), instead of treating it as noise, the model becomes overfitted. It is better to leave the noisy point out of training.

[00:50:59] It is easy to see here because one sample is shown on its own. In real data nobody can point to the sample that brings the noise, so we overfit without knowing it. As in regression, overfitting is a significant problem in decision trees.

### Causes and remedies (D slide 56)

[00:52:01] Too many branches may reflect anomalies from noise or outliers in the training data. The result is poor accuracy on unseen samples, that is, test data.

[00:52:01] Three ways to tackle it:

1. **Pruning** the branches of the tree, either pre-pruning or post-pruning.
2. **A constraint on the depth of the tree.** The scikit-learn library [heard: "scale and library"] in Python has the setting `max_depth`. The right depth is not known in the first iteration; it comes with experiments.
3. **A constraint on the minimum number of nodes allowed at a leaf.** [check: in scikit-learn this is a minimum number of training samples at a leaf, `min_samples_leaf`.]

All three do one thing: reduce the complexity of a tree that has grown humongous, with too much depth and too many leaves.

### An overfitted tree (D slide 57)

[00:54:03] An industrial robot does a quality check and must reject or allow a product. It looks at three features: shape, colour and size. The tree was built with ID3, which means information gain was the measure. ("Hunt's" means entropy; do not get confused.)

Training set:

| Shape | Colour | Size | Action |
| --- | --- | --- | --- |
| Round | Green | Small | Reject |
| Square | Black | Big | Allow |
| Square | Brown | Big | Allow |
| Round | Brown | Small | Reject |
| Square | Green | Big | Allow |
| Square | Brown | Small | Reject |
| Oval | Green | Big | Reject |
| Oval | Brown | Small | Allow |
| Oval | Green | Small | Reject |

Validation / test set:

| Shape | Colour | Size | Action |
| --- | --- | --- | --- |
| Oval | Black | Small | Reject |
| Round | Brown | Big | Allow |
| Square | Brown | Big | Allow |
| Oval | Green | Small | Allow |

The assumed overfit tree:

- Shape = Round: Colour. Green: Size, Small gives Reject. Brown: Size, Big gives Reject.
- Shape = Square: Size. Big gives Allow, Small gives Reject.
- Shape = Oval: Colour. Green gives Reject, Brown gives Allow.

[check: the slide labels the edge under Round, Brown as "Big", but the only such training row is Small. The class treats the round branch as always Reject.]

[Instructor asks] [00:55:06] What is the training accuracy? The instructor traces a few rows. Round, green, small: Reject, correct. Square, small: Reject, correct (for square the next attribute is size, so colour is skipped). Oval, brown: Allow, correct. All rows match: 4 true positives and 5 true negatives.

$$\text{accuracy} = \frac{TP + TN}{TP + TN + FP + FN} = \frac{9}{9}$$

[Class] [00:57:43] Hundred percent.

[00:57:44] It sounds like the best tree. Now check the test data.

[Instructor asks] [00:57:44] Oval, black: what is the label?

[Class] [00:58:28] It is not part of the tree.

[00:58:30] It is undefined: training never saw it, so it cannot be predicted. Second row: round, brown, big: the tree says Reject, the actual is Allow, wrong. Third: square, brown, big: Allow, correct. Fourth: oval, green: Reject, the actual is Allow, wrong.

[Class] [00:59:27] One out of four, 25 percent.

[00:59:29] So the tree is overfitted: low training error, high testing error. [check: spoken with "accuracy" and "error" mixed up; this is the meaning.] Error is one minus accuracy.

### Pre-pruning (D slides 58 to 60, Problem Type 7)

[00:59:29] Say an expert has given a threshold on information gain of 0.85. If the gain is greater than 0.85, go on building the tree; otherwise stop. The idea on the slide: while constructing, prune the nodes whose gain is smaller than the predefined threshold.

[01:00:35] Start building again on the same training data. Shape is the most significant feature, so it is the root, with a multi-way split into round, square and oval. Round is always Reject: a pure split, nothing more to do. Square has 3 Allow and 1 Reject; oval has 2 Reject and 1 Allow. Both are mixed.

[01:01:35] Information gain is the parent entropy minus the weighted entropy of the children. It is now measured on the subset of the data in that branch only: the four square records, and separately the three oval records.

- Square: gain 0.8113, at most 0.85, so prune: do not grow further.
- Oval: gain 0.9182, above 0.85, so consider the split and grow.

[check: recomputed. Square: $E(3,1) = 0.8113$, and splitting on Size leaves both children pure, so the gain is $0.8113 - 0 = 0.8113$. Oval: $E(1,2) = 0.9183$, and splitting on Colour leaves both children pure, so the gain is 0.9183; the slide cuts it to 0.9182. The other choices are lower: Colour at square 0.311, Size at oval 0.252.]

[01:02:38] A branch cannot be left without a class label. Where the tree is stopped, use majority voting: square has 3 Allow against 1 Reject, so its leaf is **Allow**.

[01:02:38] On the oval side the gain is high, so find the next significant feature, colour or size, by measuring the gain of each. Say it is colour. Then measure the gain again: if it is above 0.85 grow further, otherwise give a label and stop.

[01:04:09] The pruned tree (D slide 60): Round: Reject. Square: Allow. Oval: Colour, with Green Reject and Brown Allow. The whole branch under square is gone, and with it that part of the overfitting.

[check: on the test set this tree gets the same rows right as before, the square one only, or two of four if an unseen colour is sent to the majority label Reject. The class did not test it.]

### Post-pruning (D slides 61 to 63, Problem Type 8)

[01:04:40] In post-pruning the complete tree is given or built first. It does well on training data and badly on test data, so now prune it. The steps:

1. Construct the complete tree, then scan it from the bottom up.
2. At every decision node, measure the error on the prune set (validation set) with the node kept, and again with the node removed. If the error goes down, prune the node; otherwise retain it.
3. Repeat this in the other branches of the tree.

[01:05:41] **Error rate** is simply one minus accuracy, the misclassification rate. If it appears in the exam, it is nothing new.

The tree on the slide:

- Round: Reject.
- Square: Size. Big gives Allow, Small gives Reject.
- Oval: Colour. Green gives Reject, Brown (and others) gives Allow.

The instructor goes from right to left.

#### Pruning Colour, under Oval

[Instructor asks] [01:05:41] Make oval a leaf. What label does it get? The oval training rows are Reject, Allow, Reject.

[Class] [01:06:47] Reject, by majority voting.

[Instructor asks] [01:06:48] Does that change the predictions on the test data?

[Class] [01:07:09] Fifty-fifty.

[01:07:11] Before pruning the test accuracy was 1/4, so the error rate was 3/4. Now every oval is Reject: row 1 (oval, black, small, actual Reject) becomes correct, row 3 (square) stays correct, and rows 2 and 4 are wrong. Accuracy is 1/2 and the error rate is 1/2. That is better, so **prune Colour**.

#### Pruning Size, under Square

[Instructor asks] [01:08:24] If size becomes a leaf, what label does it get?

[Class] [01:08:44] Allow.

[01:08:45] With Allow for every square, accuracy is still 1/4 and the error rate 3/4. There is no benefit, so **do not prune Size**.

The slide's table:

| Prune Size and predict | Prune Colour and predict | Full tree's prediction | Shape | Colour | Size | Actual |
| --- | --- | --- | --- | --- | --- | --- |
| Allow | Reject | Allow | Oval | Black | Small | Reject |
| Reject | Reject | Reject | Round | Brown | Big | Allow |
| Allow | Allow | Allow | Square | Brown | Big | Allow |
| Reject | Reject | Reject | Oval | Green | Small | Allow |

[check: recounted. Full tree 1/4, prune Colour 2/4, prune Size 1/4. Correct.]

[Q] [01:09:24] The test data has only one square row, and for it we predict Allow. So is it not 100%?

[A] [01:09:36] Only if both prunings are applied and looked at together. Nothing is concluded yet; the check goes branch by branch, each pruning measured separately. Otherwise every branch could be pruned away and the tree would be one thing. For this branch the question is whether removing Size gives a benefit, and it does not. [check: the student's 100% is for the square row alone. That row was already correct with Size kept, so pruning Size gains nothing.] Colour is the good candidate for pruning, Size the bad one.

[Q] [01:11:04] A student asks for a repeat.

[A] [01:11:07] The whole tree is built, and it is overfitted: accuracy 1/4, error rate 3/4. Going right to left, first prune the colour node. After colour there are only leaves, so when colour is taken off it must become a leaf, labelled by majority vote: Reject. Accuracy improves to a half, so colour can be pruned. The root cannot be pruned and a leaf cannot be pruned; only intermediate nodes can. Then, leaving that, do the same for the next node. Pruning size does not improve the accuracy, which says size still carries information. So prune colour, keep size.

### A larger example: 5200 points a class (D slide 64)

[01:13:32] Four test rows and nine training rows are a toy. Here there are two classes and two features, $x_1$ on the x-axis and $x_2$ on the y-axis. The blue class (+) has 5200 instances: 5000 from a Gaussian centred at (10, 10), and 200 noisy instances added. The red class (o) is scattered everywhere. [check: on the slide the red class is another 5200 instances from a uniform distribution, so there are 10400 points. In class the red points were described as the 200 noise points and the total as 5200.] If one noisy instance can make us redo a tree, noise like this shows the same effect at size: test error goes up.

[Instructor asks] [01:15:36] Can we use 10% of the data for training and 90% for testing? Would it serve to understand the data? If I take 520 of 5200 samples and build the tree?

[Class] [01:16:52] One student says yes, then no.

[01:17:09] No. It would not give the signature of the data. Training data must be a good representation of the whole. That is why the cut is 70/30 or 80/20: the model has to see the possible nuances to learn well. [check: the slide states that this experiment did use 10% for training and 90% for testing. The instructor's advice is the usual practice; the slide's choice makes overfitting easy to show.]

### Limiting the number of nodes (D slides 65 to 68)

[01:17:09] The next way of tackling overfitting is a constraint on the depth of the tree, treated here as the number of nodes. [check: depth and number of nodes are related but different; depth is the longest path from the root.]

[01:18:13] The plot has the number of nodes on the x-axis and error on the y-axis. (The instructor supposes 80% training, 20% testing.) With fewer than five nodes the error is very high. As nodes are added (5, 10, 20, 30) the curve flattens and the tree is converging.

[Instructor asks] [01:19:15] Can this graph be used to put a constraint on the tree?

[01:20:20] Yes. Somewhere around 60 or 65 nodes the error is almost the same as further on, so build with that many and ignore the rest. Going to 150 nodes increases the complexity and definitely overfits. Any number from 50 to 80 can be taken as an optimal tree without overfitting. We want a medium complexity: a sophisticated tree, not an exact one.

[01:21:27] With 4 nodes (D slide 66) the tree is very simple. It marks out one area of the data and draws no other boundaries, and the error is high. Simple but not useful. With 50 nodes (D slide 67) the tree is more complex, the decision boundaries in the plane follow the data, and the error is comparable to that of 150 nodes. A little error is accepted rather than overfitting.

[01:22:32] A 150-node tree is a specialized tree; the 50-node tree is a generalized tree, and that is what we want.

[check: D slides 65 to 67 plot training error only, and it falls all the way to 0 near 150 nodes. Overfitting shows only against test error, which is on D slide 69: test error is lowest at about 5 nodes, near 0.10, and rises slowly to about 0.17 at 150. By that plot the small tree of 4 or 5 nodes generalises best, and the 50-node tree has already begun to overfit. D slide 68 asks "Which tree is better?" and this is its answer.]

### Overfitting and underfitting in one plot (D slide 69)

[01:23:44] Already covered. On the slide: underfitting is when the model is too simple and both training and test errors are large; overfitting is when the model is too complex, training error is small but test error is large.

---

## Part 3 of 4 (01:24:04 to 02:02:20)

The Gini index and CART (D slides 70 to 74), gain ratio and why an ID column must be penalised (D slides 75 to 78), and the minimum description length principle with a worked comparison of two trees (D slides 79 to 82).

### Gini index and CART (D slides 70 and 71)

[01:24:06] The Gini index is for binary splits. The **CART** algorithm can take only binary splits; it cannot do a multi-way split, where N categories would simply give N branches. For it, the Gini index is the measure. Some people also call it the Gini ratio; both are the same.

[01:25:11] Entropy was

$$H(X) = -\sum_{i=1}^{n} P(x_i) \log_2 P(x_i)$$

It contains a log. The Gini index takes the log away, which saves computation, and gives a score similar to entropy:

$$\text{Gini index} = 1 - \sum_{i=0}^{c-1} p_i(t)^2$$

where $p_i(t)$ is the fraction of class $i$ at node $t$. It is an impurity score, so the lesser the better. Do not confuse it with information gain, where higher is better.

### Gini index of the parent (D slide 72)

[01:26:11] In the home loan data, 3 of 10 are Yes and 7 of 10 are No. The sum has one term for each class:

$$1 - \left(\frac{3}{10}\right)^2 - \left(\frac{7}{10}\right)^2 = 1 - 0.09 - 0.49 = 0.42$$

[01:27:14] If the exam, or any other place, says **CART**, or classification and regression [trees], it means: apply the Gini index, and the splits are always binary.

### Splitting on Home Owner (D slide 73)

[01:28:16] The rest of the procedure is the same as with entropy: the parent's Gini index, the Gini index of each branch of a feature, the weighted Gini index, then parent minus child for the gain.

[Instructor asks] [01:28:16] For home owner, what are the counts?

[Class] [01:29:24] If home owner is yes, defaulted is always no: three.

[01:29:32] Home Owner = Yes: No 3, Yes 0, a pure split. Home Owner = No: Yes 3, No 4. The parent was 0.42. [spoken first as 0.49, corrected later.] Always use weighted scores:

$$N_1: 1 - (0/3)^2 - (3/3)^2 = 0, \qquad N_2: 1 - (3/7)^2 - (4/7)^2 = 0.490$$

$$\text{weighted Gini} = \frac{3}{10}(0) + \frac{7}{10}(0.490) = 0.343$$

[Instructor asks] [01:30:38] What is the impurity score of a pure split?

[Class] [01:30:43] The student's reply is unclear; the instructor says zero, with Gini as with entropy.

[01:31:56] The gain is parent minus child: $0.420 - 0.343 = 0.077$. For the gain, the higher the better, because gain is a purity score. Nothing is different from entropy, weighted entropy and information gain except the one equation.

### Splitting on Marital Status (D slide 74)

[01:32:25] Home owner has two values, so its split is direct. With three categories, go for all combinations of two groups and measure the Gini index of each (the Gini index, not the gain):

| Split | N1 (No, Yes) | N2 (No, Yes) | Weighted Gini |
| --- | --- | --- | --- |
| {Single} and {Married, Divorced} | 3, 2 | 4, 1 | 0.400 |
| {Single, Married} and {Divorced} | 6, 2 | 1, 1 | 0.400 |
| {Single, Divorced} and {Married} | 4, 3 | 3, 0 | 0.343 |

[check: recomputed, all three correct, with row 6 as Single.]

[Instructor asks] [01:32:25] Which split should be taken?

[Class] [01:33:30] The least one.

[01:33:31] Correct: single and divorced together, married on its own. It is what we guessed earlier from the meaning of the data, and now the Gini index supports it. The slide adds that home owner and this split tie as the best candidates (0.343 each).

[01:34:02] Fix that binary split for marital status and measure its gain, then the gain of annual income. Whichever of home owner, marital status and annual income has the highest gain is the root. Then repeat for the intermediate nodes. [check: from D slide 54, annual income split at 97.5 has weighted Gini 0.300, so its gain is 0.120 against 0.077 for the other two. Annual income would be the root.]

[01:34:02] A Python notebook does this by magic, but with pen and paper this is the procedure, using the same equation again and again. **If the exam asks for an intermediate node, use only the subset of the data that reaches it, not the whole table.** If home owner is already chosen, do not select it again below; choose from the remaining features. [check: a binary-split tree may reuse a continuous attribute lower down with a different threshold.]

### Why information gain can fail: an ID column (D slide 75)

[01:35:03] Another measure is the gain ratio. Take this data:

| $x_1$ | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| label | Yes | No | Yes | No | No |

[01:36:09] Make $x_1$ the root. Every value gets its own branch, with one sample in it: (Yes 1, No 0), (Yes 0, No 1), and so on. Every branch is pure, every entropy is 0, and the information gain is the maximum it can be. (The labels are as written on screen; the instructor treats the parent entropy as 1. [check: with 2 Yes and 3 No it is 0.971.])

[Instructor asks] [01:36:09] In practice, is this a good split?

[Class] [01:36:57] No.

[01:36:58] Not at all. There is no tree and no learning. A random attribute with no information about the label is picked as the most critical feature.

[01:37:05] Real data can look like this. One blood report in biospecimen data gives 20 to 30 features, and it is hard to tell which attribute is not significant. So it is our responsibility to penalise such attributes.

[01:38:11] The mark of such an attribute is a large number of splits. **Split information** does the penalising: divide the gain by it.

$$\text{SplitInformation}(S, A) = -\sum_{i=1}^{c} \frac{|S_i|}{|S|} \log_2 \frac{|S_i|}{|S|}, \qquad \text{GainRatio}(S, A) = \frac{\text{Gain}(S, A)}{\text{SplitInformation}(S, A)}$$

$S_i$ are the sets obtained by splitting on the values of $A$. It is again $p_i \log p_i$, only used in the denominator: the more splits an attribute brings, the heavier its burden. [On the slide: an attribute like Date that splits $n$ examples into $n$ classes has split information $\log_2 n$; one that splits them into two even halves has 1.]

### Split information of Customer ID (D slide 76)

[01:39:15] There are 20 data points, with attributes customer ID, gender, car type and shirt size, and class C0 or C1. The task: select the best among gender, car type and customer ID.

| Customer ID | Gender | Car Type | Shirt Size | Class |
| --- | --- | --- | --- | --- |
| 1 | M | Family | Small | C0 |
| 2 | M | Sports | Medium | C0 |
| 3 | M | Sports | Medium | C0 |
| 4 | M | Sports | Large | C0 |
| 5 | M | Sports | Extra Large | C0 |
| 6 | M | Sports | Extra Large | C0 |
| 7 | F | Sports | Small | C0 |
| 8 | F | Sports | Small | C0 |
| 9 | F | Sports | Medium | C0 |
| 10 | F | Luxury | Large | C0 |
| 11 | M | Family | Large | C1 |
| 12 | M | Family | Extra Large | C1 |
| 13 | M | Family | Medium | C1 |
| 14 | M | Luxury | Extra Large | C1 |
| 15 | F | Luxury | Small | C1 |
| 16 | F | Luxury | Small | C1 |
| 17 | F | Luxury | Medium | C1 |
| 18 | F | Luxury | Medium | C1 |
| 19 | F | Luxury | Medium | C1 |
| 20 | F | Luxury | Large | C1 |

[01:40:17] Each customer ID occurs once, so every fraction is 1/20:

$$-\sum_{i=1}^{20} \frac{1}{20} \log_2 \frac{1}{20} = -20 \times \frac{1}{20} \log_2 \frac{1}{20} = \log_2 20$$

This is the largest possible value for 20 points. Dividing the gain by the highest penalty brings the gain ratio down. It is highest because each of the 20 values is a category of its own. [check: $\log_2 20 = 4.32$.]

### Gain ratio worked for three attributes (D slides 77 and 78, Problem Type 10)

[01:41:19] **Parent.** 10 of class C0 and 10 of class C1, as impure as possible, so

$$\text{Entropy(parent)} = -\frac{10}{20} \log_2 \frac{10}{20} - \frac{10}{20} \log_2 \frac{10}{20} = 1$$

[01:42:27] **Gender.** 10 male and 10 female. Male: C0 6, C1 4. Female: C0 4, C1 6. The two branches have the same entropy, so work out one and multiply by two:

$$\frac{10}{20}\left[-\frac{6}{10} \log_2 \frac{6}{10} - \frac{4}{10} \log_2 \frac{4}{10}\right] \times 2 = 0.971$$

[01:44:32] As expected: 6 and 4 is close to even, so even without computing, the value should be near 1, not near 0.

$$\text{Gain ratio} = \frac{1 - 0.971}{-\frac{10}{20} \log_2 \frac{10}{20} - \frac{10}{20} \log_2 \frac{10}{20}} = \frac{0.029}{1} = 0.029$$

[check: at 01:45:34 the instructor says the split information "we already measured, log 20"; that is customer ID's. Gender's is 1, as on the slide.]

[01:45:34] **Car type.** Three branches: family (C0 1, C1 3), sports (C0 8, C1 0), luxury (C0 1, C1 7).

$$\frac{4}{20}\left[-\frac14 \log_2 \frac14 - \frac34 \log_2 \frac34\right] + \frac{8}{20} \times 0 + \frac{8}{20}\left[-\frac18 \log_2 \frac18 - \frac78 \log_2 \frac78\right] = 0.380$$

$$\text{Gain ratio} = \frac{1 - 0.380}{-\frac{4}{20} \log_2 \frac{4}{20} - \frac{8}{20} \log_2 \frac{8}{20} - \frac{8}{20} \log_2 \frac{8}{20}} = \frac{0.620}{1.52} = 0.41$$

[01:46:45] Car type carries more information, so its gain ratio is higher than gender's. Gender contributes little: its classes are close to a fair coin toss.

[01:47:50] **Customer ID.** Every branch is pure, so the children's entropy is 0 and

$$\text{Gain ratio} = \frac{1 - 0}{-\frac{1}{20} \log_2 \frac{1}{20} \times 20} = \frac{1}{4.32} = 0.23$$

[01:47:50] Customer ID has the highest information gain, but its gain ratio is lower than car type's, because it produces so many splits. With information gain alone, customer ID (gain 1) would beat car type (gain 0.62; "maybe 0.7" in class) and become the root, which is totally wrong: it holds no information, only 20 branches. With split information in the denominator, car type wins and becomes the root, with a multi-way split. [check: all values recomputed: 0.971, 0.029, 0.380, 1.52, 0.41, 0.23.]

[01:49:32] In a notebook, try the model with and without split information, evaluate it, and see where the tree converges to a generalized tree rather than an overfitted one.

[Instructor asks] [01:49:32] We now have four measures: entropy, information gain, Gini index and gain ratio. If you may choose only one to construct the tree, in theory, which would you choose?

[01:50:42] Nobody answers. The instructor would go for **gain ratio**, because it considers all the possible nuances.

### Minimum description length: the idea (D slide 79)

[01:50:42] The minimum description length (MDL) principle counts the bits needed to represent the splits of a tree.

[01:51:43] The picture is the memory triangle of a computer: CPU at the top, then cache, main memory, the drive, and tape at the bottom. Nearer the top, access is faster and the cost per bit is higher. What do you trade, speed or cost? If the data needs few bits, it can sit in main memory or the CPU and be reached quickly. That is the gist behind this topic.

[D slide 79, not read out:

$$h_{MAP} = \arg\max_{h \in H} P(D|h)P(h) = \arg\min_{h \in H} \left[-\log_2 P(D|h) - \log_2 P(h)\right]$$

The optimal code for an event of probability $p$ takes $-\log_2 p$ bits, so prefer the hypothesis that minimises length(h) + length(misclassifications).]

### Minimum description length: worked example (D slides 80 to 82, Problem Type 11)

[01:52:17] The problem: two decision trees come from a data set with 16 binary attributes and 3 classes, C1, C2 and C3. Compute the total description length of each. Which is better by the MDL principle?

- Tree (a): 2 internal nodes, 3 leaves (C1; C2, C3), 7 errors.
- Tree (b): 4 internal nodes, 5 leaves (C1; C1, C2; C2, C3), 4 errors.

[01:52:17] Bits: $2^4 = 16$, so naming one of 16 attributes takes 4 bits. $2^2 = 4$, so naming one of 3 classes takes 2 bits: C1 is 00, C2 is 01, C3 is 10, and 11 is left over because there is no fourth class.

[Instructor asks] [01:53:19] Tree one is tiny, with one intermediate node; tree two is more complex, and has fewer errors. Which should we take?

[Class] [01:53:58] Tree two.

[01:53:58] Yes if only the error counts. From the point of view of access speed and computational cost, the overall cost of each tree must be computed; then decide whether the extra errors can be traded off.

[01:54:59] The formula, written on an added slide (D slide 81):

$$\text{cost} = (\#\text{internal nodes} \times \text{cost of an internal node}) + (\#\text{leaves} \times \text{cost of a leaf}) + (\#\text{misclassifications} \times \text{cost of a misclassification})$$

[01:56:01] An internal node stores an attribute (such as home owner or marital status), so it costs 4 bits. A leaf stores only a class label, so it costs 2 bits. A misclassification costs $\log_2 n$.

$$\text{Tree (a)}: 2 \times 4 + 3 \times 2 + 7 \log_2 n = 14 + 7 \log_2 n$$

$$\text{Tree (b)}: 4 \times 4 + 5 \times 2 + 4 \log_2 n = 26 + 4 \log_2 n$$

[check: the instructor calls $n$ "the number of attributes", in speech and in ink. It cannot be: the number of attributes is fixed at 16 and already used for the 4 bits. $n$ is the number of training examples: $\log_2 n$ bits say which example is the misclassified one. The answers for each $n$ are unchanged. Also, D slide 82 prints "4 x 4 + 5 x 2 + 4 x 5 = 26 + 4 log n"; the "4 x 5" should be $4 \log_2 n$.]

[01:58:05] The value of $n$ decides which tree to take. (The instructor first had 24 instead of 26 for tree (b), and corrected it.)

| $n$ | Tree (a) $= 14 + 7\log_2 n$ | Tree (b) $= 26 + 4\log_2 n$ | Better |
| --- | --- | --- | --- |
| 8 | $14 + 21 = 35$ | $26 + 12 = 38$ | (a) |
| 16 | $14 + 28 = 42$ | $26 + 16 = 42$ | equal |
| 32 | $14 + 35 = 49$ | $26 + 20 = 46$ | (b) |

[02:01:20] Below 16, tree one fares well. Above 16, tree two costs less. At 16 both have the same value, so choose whichever suits: tree one for faster retrieval, tree two for a more sophisticated tree. [check: the captions say "tree one" for both; the second must be tree two.] MDL works on this principle: knowing the bits and the cost, decide which tree to retain. The slide's answer says the same: (a) is better if $n < 16$ and worse if $n > 16$.

---

## Part 4 of 4 (02:02:20 to 02:49:36)

MDL against overfitting and Occam's razor (D slides 83 and 84), the practice exercise (D slide 85), a repeat of gain ratio on request, then a past mid-sem paper read question by question, and closing exam advice.

### MDL, overfitting and Occam's razor (D slides 83 and 84)

[02:02:20] MDL gives a way to trade off the complexity of a hypothesis against its number of errors. An overfitted tree is more complex than a generalized one: more nodes mean more branches, more branches mean more complexity, and that leads to overfitting. [The slide adds: MDL may select a shorter hypothesis that makes a few errors over a longer one that classifies the training data perfectly.]

[02:02:20] **Occam's razor** also prefers the shorter hypothesis. MDL prefers the hypothesis that minimises the sum

$$h_{MDL} = \arg\min_{h \in H} L_{C1}(h) + L_{C2}(D|h)$$

$L_{C1}(h)$ is the bits to describe the tree. $L_{C2}(D|h)$ is the bits to describe the training labels given the tree. [On the slide: it is 0 if the tree classifies every example perfectly, since only the exceptions need describing.]

[02:03:24] Both favour the less complex, shorter hypothesis over the larger one. There is not much difference between the two.

### Practice exercise (D slide 85)

[02:03:24] Solve this with pen and paper. The data is the home owner set again.

| Tid | Home Owner | Marital Status | Annual Income | Defaulted |
| --- | --- | --- | --- | --- |
| 1 | Yes | Single | 125K | No |
| 2 | No | Married | 100K | No |
| 3 | No | Single | 70K | No |
| 4 | Yes | Married | 120K | No |
| 5 | No | Divorced | 95K | Yes |
| 6 | No | Married | 60K | No |
| 7 | Yes | Divorced | 220K | No |
| 8 | No | Single | 85K | Yes |
| 9 | No | Married | 75K | No |
| 10 | No | Single | 90K | Yes |

Test data / prune set / validation set:

| Owner | Marital | Income | Default |
| --- | --- | --- | --- |
| No | Single | 85k | No |
| Yes | Single | 100k | Yes |
| Yes | Divorced | 70k | No |
| No | Married | 90k | Yes |

1. Which discretization best suits Annual Income, using entropy? Either (at most 85k; above 85k and at most 200k; above 200k) or (at most 90k; above 90k).
2. If a binary split is recommended for Marital Status, which combination fits best? Justify using entropy.
3. Use the results of 1 and 2 to build a decision tree with ID3 (information gain and entropy). Grow the complete tree.
4. Use the test data to post-prune the tree. Try to prune at least two internal nodes and choose the best of the trials.

[02:03:24] The class example used the Gini index; here the ask is entropy. If time permits, solve it with Gini as well.

[02:03:24] ID3 means information gain. **If the exam does not name a measure, take it to be information gain.**

[02:04:25] Question 4 says post-pruning, so the tree must exist already. **If a question says pre-pruning, it should give the threshold** (as with 0.85 in the class example), because pre-pruning cannot be done without one. For post-pruning, have the whole tree, go from right to left, and measure the accuracy or error rate for every pruning before deciding.

[check: no solution was given in class. Worked here, parent entropy $E(3,7) = 0.881$:

- 1: three bins, $\frac{4}{10}E(1,3) + \frac{5}{10}E(2,3) + \frac{1}{10}(0) = 0.810$. Two bins, $\frac{5}{10}E(2,3) + \frac{5}{10}E(1,4) = 0.846$. The three bins are better (gain 0.071 against 0.035).
- 2: {Married} and {Single, Divorced}: $\frac{4}{10}(0) + \frac{6}{10}E(3,3) = 0.600$. {Single} and the rest: 0.790. {Divorced} and the rest: 0.849. The first is best (gain 0.281).
- 3: Home Owner has gain 0.192, so Marital Status is the root. Married: No. In {Single, Divorced} (3 Yes, 3 No, entropy 1), Home Owner has gain 0.459 and Income (three bins) 0.208, so Home Owner is next. Owner Yes: No. Owner No: Income, where above 85k gives Yes (rows 5 and 10) and at most 85k is a tie (row 3 No, row 8 Yes).
- 4: depends on how the tie in 3 is labelled, so no single answer is given here.]

[02:04:25] This is the end of the module.

### Repeat of gain ratio

[Q] [02:05:28] A student asks to repeat the gain ratio part.

[A] [02:05:49] (D slide 75.) In the toy example, attribute $x_1$ does not help to learn the tree. Its weighted entropy is 0, so if the parent entropy is 1, the gain is $1 - 0 = 1$. The most important feature is found by comparing gains, and any other feature ($x_2$, $x_3$, $x_4$) that does carry some information can never have a gain above 1. So $x_1$ would always win, though it contributes nothing.

[02:06:54] The problem is the number of splits. The gain ratio keeps the gain, 1 minus the weighted entropy, in the numerator, and penalises with split information in the denominator. For $x_1$ the number of splits is the number of data points, so it is divided by the highest possible value and comes out small. Many splits mean we learn nothing, or the bare minimum, from the attribute, so it should get less importance.

[02:07:55] In the example with three features (D slides 77 and 78), gender gives 0.029 [spoken as 0.29], car type 0.41, customer ID 0.23. By information gain alone, customer ID would be the root; by gain ratio, car type is, which is what we wanted.

[02:09:49] A Python notebook will not show all this; it happens behind default parameters. In a machine learning course we should know what happens behind the screen.

### Model question papers

[02:09:49] The Taxila portal (also called the Elearn portal [heard: "Elon Portal"]) has two model question papers with solutions. The instructor's sincere suggestion is to go through both, to see what kind of questions are asked and what level of calculation is needed by hand. "This week it is for marks", not only for learning.

[02:10:43] There will be no coding in the exam. There will be problem solving and conceptual questions for sure.

[02:11:45] The class then walks through paper one, from screenshots pasted in the chat by a student.

[check: the paper shown is the December 2025 regular mid-sem, already typed out in `../../past-papers/working_folder/papers/2025-26-sem1-midsem-regular.md`. It has 30 marks. The questions below are typed from the recording. "Key" marks an answer printed in the paper's key; answers marked "worked here" were not given in class.]

### Paper, question 1: missing value, normalisation, one step of gradient descent [10 marks]

[on screen] An IPL franchise wants to predict whether a team will qualify for the playoffs from its performance in the league stage (8 matches). Data for 5 teams:

| Team | Mean Number of Batsmen Played | Total Runs Scored | Total Wickets Taken by Team Bowlers | Qualified (Yes = 1, No = 0) |
| --- | --- | --- | --- | --- |
| A | 7 | 820 | 40 | 1 |
| B | 5 | 840 | 44 | 0 |
| C | ? (missing) | 860 | 48 | 1 |
| D | 8 | 880 | 52 | 1 |
| E | 4 | 900 | 56 | 0 |

This is the training data for a logistic regression model. One value is missing in "Mean Number of Batsmen Played".

- (a) Suggest appropriate methods to handle the missing value before building the model. Justify your choice. (1 mark)
- (b) Normalize only Total Runs and Total Wickets using z-score normalization. Show the formula, compute the mean and standard deviation, and present the updated dataset. (3 marks)
- (c) Perform one iteration of batch gradient descent to update the weights, with initial weights $\theta = [0.1, 0.1, 0.1, 0.2]$ and learning rate $\alpha = 0.1$. (4 marks)
- (d) Calculate the value of the cross-entropy loss (log loss) at the end of the first iteration. (1 mark)
- (e) Calculate and interpret the predicted probability of playoff qualification for Team D after the first iteration. (1 mark)

[02:17:13] **(a)** The first part is feature engineering. Use whichever procedure fits and justify it. The class label is qualified or not, a binary classification, which is why it is logistic regression.

**(b)** The method is named: z-score standardization, $z = (x_i - \mu)/\sigma$, with $\sigma$ the standard deviation. The question also hints that the mean and standard deviation must be computed for the column.

[02:18:28] **A calculator will be provided in the exam, so it can be used.** First find $\mu$ and $\sigma$, then the z-score of each value.

[02:18:28] **(c)** Initial values of $\theta_0$ to $\theta_3$ and $\alpha$ are given; apply the gradient descent equation.

[Q] [02:19:20] For this gradient descent, do we take the sum of the squared differences, or the mean?

[A] [02:19:34] Apply the known gradient descent formula for $\theta_j$: old $\theta_j$ minus the slope term. The final derived equation is almost the same as for linear regression, with the sigmoid on top. [check: the gradient is $\frac{1}{m}\sum_i (h_\theta(x_i) - y_i)x_{ij}$. The key divides by $m = 5$, so it uses the mean.]

[Q] [02:19:44] The student says one case used $1/(2n)$ and another did not.

[A] [02:19:53] The instructor does not recollect. What is needed is $\theta_j$ minus the slope term. Compute as in linear regression, then apply the sigmoid $h_\theta = 1/(1 + e^{-\theta^T x})$. There are four parameters, so it takes time.

[Q] [02:20:35] So we do not have to take the partial derivatives first?

[A] [02:20:41] No, apply the equation directly. Take $x_0 = 1$, then $x_1$, $x_2$, $x_3$, and multiply for each row. It takes some computing, but there is no way around it.

[02:21:02] **(d)** Then the cross-entropy at the end of the first iteration.

[Instructor asks] [02:21:17] **(e)** What does "predicted probability for team D after the first iteration" mean?

[Class] [02:22:02] After the sigmoid we get a probability; the question asks for team D's.

[02:22:20] Yes: put team D's values into the updated weights: $\theta_0 + 8\,\theta_1 + (\text{normalised runs})\,\theta_2 + (\text{normalised wickets})\,\theta_3$, then the sigmoid. If runs are normalised, wickets must be too, or they are not on a common scale. The question carries 10 marks, good marks.

[check: solution, worked here and matching the printed key.

- (a) The known values are 7, 5, 8, 4: mean 6, median 6. Impute 6; mean or median suits a numeric feature, and the mode does not help because every value differs.
- (b) Runs: $\mu = 860$, $\sigma = \sqrt{800} = 28.28$. Wickets: $\mu = 48$, $\sigma = \sqrt{32} = 5.66$ (dividing by $n$). Both columns become $-1.41, -0.71, 0, 0.71, 1.41$.
- (c) $h = 0.593, 0.596, 0.668, 0.753, 0.716$ for A to E. Gradients (mean over 5) $0.065, -0.196, 0.198, 0.198$; the key prints $0.065, -0.1946, 0.197, 0.197$. New $\theta \approx [0.0935, 0.1196, 0.0802, 0.1802]$; key $[0.0935, 0.1195, 0.0803, 0.1803]$.
- (d) New $h = 0.637, 0.624, 0.692, 0.775, 0.719$; mean log loss $\approx 0.664$. The key gives no value.
- (e) $z = 1.234$, $h = 0.775$: about a 77.5% chance that Team D qualifies.]

[Q] [02:23:26] Is the marking for the right answer, or also for the steps?

[A] [02:23:35] Mostly it checks the concept, whether you are doing it right or wrong, not the exact figure. But the instructor is not in charge of this course; marking follows the course in-charge's instructions to the teaching assistants. This is not school, where only the final answer earns the 10 marks; understanding matters, "I think".

### Paper, question 2: "more data does not help" [3 marks]

[on screen] A student claims: "I doubled my dataset size, but my validation RMSE still stayed high while the training RMSE kept dropping. Therefore, increasing dataset size doesn't help." As an instructor, critique this statement using the concepts of model complexity, bias-variance trade-off, and training and validation behaviour.

- a) Comment whether the model has (low / high) bias and (low / high) variance. (0.5 marks each)
- b) Include one likely reason this observation occurred. (1 mark)
- c) Suggest one corrective action for the above. (1 mark)

Key: the model is too complex (low bias, high variance). Adding more data should reduce variance, but if the data distribution changed or noise increased, overfitting can persist. Corrective actions: reduce polynomial order, apply regularization, normalize inputs, or recheck data quality.

[02:24:08] It is overfitting, all of it: low bias, high variance. This is a conceptual question. If more data brings no betterment, the model is already complex. For the corrective action: reduce the complexity, or go for regularization; any of these is a correct answer. [check: the captions also have "reduce the data size". That is not a remedy; more data is. The marks were called 2.5 in class; the parts add to 3.]

### Paper, question 3: a decision tree on purchases [8 marks]

[on screen] Consider the training dataset below, which tracks the purchasing behaviour of customers based on Agegroup, Income Level and Occupation.

| Agegroup | Income Level | Occupation | Purchased |
| --- | --- | --- | --- |
| Young | Low | Student | No |
| Middle-aged | High | Professional | Yes |
| Young | Medium | Student | Yes |
| Old | Low | Retired | No |
| Young | High | Professional | Yes |
| Middle-aged | Low | Professional | No |
| Old | Medium | Retired | Yes |
| Young | Medium | Professional | Yes |

- i. Calculate the entropy of the target class Purchased for the entire dataset. (2 marks)
- ii. Suppose we choose "Agegroup" as the root node. This creates three branches. Calculate the entropy specifically for the "Young" branch. Is this branch pure? If not, which attribute would you use next to split this specific "Young" node to achieve pure leaf nodes? (3 marks)
- iii. Compare the attributes "Occupation" and "Income Level". Without performing full information gain calculations, argue which of these two attributes appears to separate the "Yes" and "No" classes more effectively. (2 marks)
- iv. A new customer walks in with the profile {Age: Young, Income: Low, Occupation: Professional}. Based only on the majority voting of the "Young" subset in the training data, how would this customer be classified? (1 mark)

[02:25:48] The measure is named directly, which is good.

[02:25:48] **i.** This is the entropy of the parent: two marks directly. [check: worked here, 5 Yes and 3 No: $-\frac58 \log_2 \frac58 - \frac38 \log_2 \frac38 = 0.954$.]

[02:26:52] **ii.** The instructor first counts three Young rows; a student corrects it to four, three Yes to one No (the last row had been missed). So Young is not pure. [Key: entropy(Young) = 0.811.]

[Instructor asks] [02:27:16] Looking only at these four rows, which attribute gives a pure split?

[Class] [02:27:44] Income level, they think.

[02:27:47] Occupation does not work, since Student has one No and one Yes. For income: Young and Low is No; Young and anything else is Yes. So club Medium and High: a binary split on income level gives pure leaves. The key says the same: "Low = No, Med/High = Yes", use Income Level next. [check: clubbing is not needed for purity. Low, Medium and High are each pure on their own.]

[02:30:10] For 3 marks it is easy, with no big computation.

[02:30:10] **iii.** Now look at the whole data, not only the Young rows. No calculation is asked: just look at each split and see whether it is pure or impure. Income level is the better attribute. [Key: Low rows 1, 4, 6 are all No; Medium rows 3, 7, 8 are all Yes; High rows 2, 5 are all Yes, so income gives a perfect classification. Student, Professional and Retired each contain both Yes and No, so occupation has a much lower information gain.]

[02:32:04] **iv.** The instructor's first answer is No, from the rule just found (Young and Low is No). The key says **Yes**. The instructor wonders whether the question was misread, and concludes that occupation matters too and the whole tree has to be built to decide. [check: no tree is needed. The question says "based only on the majority voting of the Young subset": Young has 3 Yes and 1 No, so the answer is Yes. The instructor's No is what the tree of part ii would say. The two methods disagree for this customer, so read which one is asked.]

### Paper, question 4: confusion matrix at a threshold [5 marks]

[on screen] You are asked to evaluate the performance of two classification models, $M_1$ and $M_2$. The test set contains 26 binary attributes, labelled A through Z. The table shows the posterior probabilities for the positive class from each model. As this is a two-class problem, $P(-) = 1 - P(+)$. Assume that we are mostly interested in detecting instances from the positive class.

| Instance | True class | $P(+ \mid A, \ldots, Z, M_1)$ | $P(+ \mid A, \ldots, Z, M_2)$ |
| --- | --- | --- | --- |
| 1 | + | 0.73 | 0.61 |
| 2 | + | 0.69 | 0.03 |
| 3 | - | 0.44 | 0.68 |
| 4 | - | 0.55 | 0.31 |
| 5 | + | 0.67 | 0.45 |
| 6 | + | 0.47 | 0.09 |
| 7 | - | 0.08 | 0.38 |
| 8 | - | 0.15 | 0.05 |
| 9 | + | 0.45 | 0.01 |
| 10 | - | 0.35 | 0.04 |

For both models, choose the cutoff threshold $t = 0.5$: any test instance whose posterior probability is greater than $t$ is classified as positive.

- a) Construct the confusion matrix for both models. (2 marks)
- b) Compute the precision, recall and F-measure for both models at this threshold. (3 marks)

[02:33:40] It is part of the ROC curve exercise, but with only one threshold, given as 0.5, so there is no need to try 0.73, 0.69 and so on. Greater than $t$ is positive, less than $t$ is negative. The third column is model 1, the fourth is model 2; compare each with the actual class and build two confusion matrices. After that precision, recall and F-measure are easy.

[02:34:40] The values are not sorted, "probably that is a trick here". Sort first, once for $M_1$ and once for $M_2$, then apply the threshold. Someone who assumes the table is sorted would mark the first few rows positive and the rest negative, and that would be wrong. If the confusion matrix is wrong, everything after it is wrong. [check: for one fixed threshold, sorting is a convenience. Comparing each row with 0.5 gives the same matrix.]

[check: solution, worked here and matching the key.

- $M_1$: positive for 1, 2, 4, 5. TP 3, FN 2, FP 1, TN 4. Precision $3/4 = 0.75$, recall $3/5 = 0.6$, F $= 0.67$.
- $M_2$: positive for 1, 3. TP 1, FN 4, FP 1, TN 4. Precision $1/2 = 0.5$, recall $1/5 = 0.2$, F $= 0.29$.
- $M_1$ is better on all three.]

[Q] [02:35:55] Could a question divide the set into three, instead of two at 0.5?

[A] [02:36:17] Only two here: positive or negative.

[Q] [02:36:31] And if there were three classes?

[A] [02:36:38] Then use one versus all (one versus many): several binary splits, then combine them to give the class.

[Q] [02:36:49] Will there be a question on sensitivity [heard: "selectivity"] and specificity?

[A] [02:36:59] Not known. This paper asks for precision, recall and F-measure; another may ask for specificity. When a topic is covered, we have to know all its formulas.

### Paper, question 5: regression coefficients and gradients [4 marks]

[on screen]

- A. In a regression model predicting house price $= 50 + 200 \times (\text{area}) + 5 \times (\text{age})$: a) Interpret both coefficients. (1 mark) b) What happens if we change the units of "area" from m² to ft²? (1 mark)
- B. In gradient descent, $\partial J/\partial \theta_1$ is large while $\partial J/\partial \theta_2$ is near zero. From this, what can you infer about the model parameters? (1 mark)
- C. Which feature has a stronger influence on house price, area or age? Justify. (1 mark)

[02:37:39] **A a)** Conceptual only: the higher the value, the more significant the feature. [Key: each extra m² adds 200 to the price with age fixed; each extra year adds 5 with area fixed.]

[Instructor asks] [02:37:39] **A b)** What happens on changing the unit? "Nothing should happen", the instructor thinks aloud.

[Class] [02:38:41] The conversion is only a factor, so the end result should be the same.

[02:38:54] The significance of the feature does not change; area stays the significant feature. Only the representation of the data changes, not its signature.

[check: the predictions do not change, but the coefficient does. $1\ \text{m}^2 = 10.764\ \text{ft}^2$, so the coefficient of area becomes $200/10.764 = 18.58$ per ft². The key says this too: the coefficient rescales, the model's behaviour does not. Write both halves in the exam.]

[02:39:27] **B** The update rule is $\theta_j := \theta_j - \alpha\,\partial J/\partial \theta_j$. [on screen: $\theta_{area}$ minus a large value; $\theta_{age}$ minus 0; "converged".]

[Q] [02:40:06] Is this to do with the step size?

[A] [02:40:10] The slope is $\partial J/\partial \theta$. When it is almost 0, nothing is being subtracted from the old $\theta$.

[Q] [02:40:32] Is $\theta_2$ the new $\theta$?

[A] [02:40:36] No. $\theta_1$ is the parameter for area and $\theta_2$ the one for age. For area the slope is large, for age it is almost zero.

[02:41:29] The instructor writes it out: for age, the old and new $\theta$ are the same. (An earlier sentence said this of area by mistake.)

[Instructor asks] [02:42:09] What does that mean?

[Class] [02:42:41] The step size is small.

[02:42:43] It has converged. More iterations would go on tuning $\theta_1$ but not $\theta_2$, which is learnt already; it might go from 0.008 to 0.0075, no more. [Key: $\theta_1$ is far from its optimum; $\theta_2$ is near its optimum, or its feature matters little.]

[Instructor asks] [02:43:20] **C** Age or area?

[Class] [02:43:40] Area, because its coefficient is 200.

[02:43:42] Yes. A coefficient tells how much the price changes for one unit of the feature, so the higher coefficient marks the more significant feature.

[Q] [02:44:07] Is that always true in general? How relevant a coefficient is should depend on the others too.

[A] [02:44:19] The prediction is a weighted sum. The higher the weight, the higher the significance.

[Q] [02:44:33] If the area is changed from square metres to square feet, or to square millimetres, would the 200 not become something like 0.2?

[A] [02:45:15] The instructor says no: the scale changes, not the signature of the data. Another student adds that the curve stays the same and only moves up; the instructor agrees that the shape may be bigger or smaller, but a parabola stays a parabola.

[check: the student is right. The coefficient does change with the unit (see A b), so coefficients of features in different units cannot be compared directly for influence. A fair comparison uses standardised features. The key's expected answer is still "area, since 200 is much larger than 5".]

[02:45:38] That is the last question. There is another paper; go through that too. Nothing here is learnt by heart and explained; it is all concepts and understanding.

### Closing advice

[Q] [02:46:23] For questions with iterations, will the initial values and $\alpha$ be given, or do we assume them?

[A] [02:46:33] Here they were given: $\theta_0$ to $\theta_3$, $\alpha$, and in another question the threshold. If something is missing, state your assumption at the top of the answer, use it, and go ahead. Do not waste time waiting for the exam team to reply; some students do. Missing data is not expected.

[Q] [02:47:11] If the learning rate is not given, what number do you recommend: 0.01, or 0.1?

[A] [02:47:18] 0.01 is usual, and a default in Python. [check: true of some libraries, not all.] With pen and paper, the instructor would take 1, to keep the computation easy. In the same way, if a question does not say which distance measure to use, take Manhattan on paper, because it has no squaring. Pick the easy choices and save time.

[Q] [02:47:57] Will the evaluator accept the answer if we assume 1?

[A] [02:48:06] They would have to give the learning rate; there is no book value for it, and no default for the thetas. It will be given in the exam. If it is not, go for the easy choice.

[02:48:15] There is one more paper with questions and answers. Solve it with pen and paper, then check against the given answers; it really comes handy. This week is for marks.

[02:49:17] The next class is on 8 or 9 January; the last word is the 9th. [check: a student says the 9th is a Friday. In 2027, 8 January is a Friday and 9 January a Saturday; this lecture was on a Saturday.]

---

## About the course and the exam

**Scope**
- [00:06:34] Everything studied up to today, including all of decision trees, is in the mid-term exam.
- D slide 86 (not read out): revise the handout's book sections, class discussions and practice exercises; check Taxila for the question pattern and sample questions; no reference material, so formulas must be learnt; queries may not be answered once the exam starts.

**Mode**
- [00:00:15] Closed book. Some problems may give a formula, but know them all from memory. The later exam, EC-3, is open book.
- [00:00:04] The instructor speaks of writing for three hours. [check: said in passing; the length of this paper was not stated.] Practise writing by hand.
- [00:01:53] At the centre: scan a QR code, log in, read questions on screen. Answer in the paper booklet or in the space on the computer, as you choose. Booklet better for equations.
- [00:02:40] The centre gives the booklet and extra sheets; proctors are present.
- [02:18:28] A calculator will be provided.
- [00:02:52] A subject is taken in the regular slot or the makeup slot, never both.

**What is asked**
- [02:10:43] No coding. Problem solving and conceptual questions for sure.
- [02:36:59] Specificity and the like may be asked: for a covered topic, know all the formulas.
- [02:09:49] Two model papers with solutions are on Taxila; do both by hand.
- [02:45:38] Concepts and understanding, not learning by heart.

**How to read a question**
- [01:27:14] CART means Gini index and binary splits only.
- [02:03:24] ID3 means information gain. No measure named: use information gain.
- [02:04:25] Pre-pruning comes with a threshold on gain. Post-pruning needs the full tree and a check of error for each pruning.
- [01:05:41] Error rate is one minus accuracy.
- [01:34:02] For an intermediate node, use only the rows that reach it, and leave out the attribute already used.
- [02:34:40] Check whether a table of probabilities is sorted before applying a threshold.

**Marks and missing values**
- [02:23:35] Marking is mostly on the concept and steps rather than the exact number, but the course in-charge decides.
- [02:46:33] If a value is missing, state an assumption at the top and go on; do not wait for a reply.
- [02:47:29] Easy choices by hand: learning rate 1, Manhattan distance.

**Dates**
- [00:00:03], [00:06:29], [02:15:07] The exam is called "next week" at the start, this week is called "exam week", and a student says "after 2 weeks we have exam". No date was given.
- [02:49:17] Next class: 8 or 9 January 2027, most likely the 9th.
