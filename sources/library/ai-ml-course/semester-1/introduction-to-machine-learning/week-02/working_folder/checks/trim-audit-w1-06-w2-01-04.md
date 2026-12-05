# Trim audit: week 1 post 06 and week 2 posts 01 to 04 (2026-12-05)

I only read files. I edited nothing and committed nothing.

**How I counted.** Body prose is everything before "What to remember", tables and asides included. Captions, display formulas, code and demo code are left out, and a link counts only as its visible words. So my totals run lower than the counts in the checks files, which include link addresses. Every class total is a rough estimate, within about 10 percent. K includes the full words of the T sentences; the T column shows only the words those sentences would lose. X is listed apart and is not part of the saving.

| Post | Body prose | K | R | P | F | T saving | X | Realistic saving (R+P+F+T) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| W1 06 Unsupervised learning | 2,510 | 1,900 | 255 | 40 | 75 | 150 | 245 | 520 (21%) |
| W2 01 Choosing a clustering | 2,220 | 1,715 | 195 | 85 | 50 | 115 | 170 | 445 (20%) |
| W2 02 Reinforcement learning | 1,705 | 1,195 | 280 | 70 | 0 | 70 | 160 | 420 (25%) |
| W2 03 Semi-supervised | 1,450 | 835 | 140 | 50 | 0 | 95 | 425 | 285 (20%) |
| W2 04 Batch, mini-batch, online | 1,875 | 1,410 | 135 | 35 | 0 | 100 | 290 | 270 (15%) |

Most R sentences come in two kinds. Some sit right after a figure and read its labels back, which the visuals skill says not to do. Others make a point a second time in the same post. Most P is "comes later in this subject", previews of later sections, and lead-ins to tables.

## W1 06 Unsupervised learning: clustering

**Examples**
1. R (38 words): "If clusters 1 and 3 differ in no useful way, they are merged... If they differ usefully... all three are kept". The two rows of figure `read` already say this in words: "no useful difference: merge" and "a useful difference: keep all". Keep "The doctor uses knowledge that the clustering did not have."
2. R: "The shares keep it: A's are even, B leans towards cricket, and C, D and E each sit almost entirely in one cluster." Figure `hardsoft` prints all ten shares.
3. F: "In the mixed clustering the squared distances are 41, 5 and 18 around the centroid (6, 6), and 13, 10 and 41 around (5, 4)." These numbers can go on the dashed lines of the mixed panel, as the tight panel already does.
4. R: "a second cluster takes the lowest SSE from 135.5 to 8, a third only from 8 to 5". The labels and caption of figure `elbow` carry these numbers. Keep "looking for this elbow is a common way to choose the number".
5. R (about 25 words): "The three clustering methods taught in this subject are k-means, which is hard and needs K beforehand; hierarchical clustering, which is also hard...". "How many clusters" already says all of this. Only expectation maximization and the fact that these three are taught are new.

**Other cuts**
- P: "The formula needs two things of the data. The first is comparable units."
- R: "Either way the even split is worth keeping: it says that A lies on the border." This repeats the sentence before the figure.
- T: merge the intra and inter definitions with the aim sentence (about 17 words), and shorten the paragraph that recaps post 04's customer table (about 20).
- Outside the prose: the worked A-to-B distance formula and the centroid averages repeat figures `distance`, `units` and `sse`.

**X (material the writers added)**
- Role mining (27 words). It is in neither lecture.
- scikit-learn "inertia" and "within-cluster sum of squares" (27).
- The silhouette score (25).
- The elbow method, both the paragraph and the figure. It comes from the writers' notes on what the lecture missed (`compare-with-draft.md`), not from the lecture.
- Confidence and support (30), added after the blind test.
- The zip code "not an amount" paragraph (58). The slide lists zip code as a feature, but the rule is the writers'.
- The bell-curve detail of the Gaussian mixture model (37). The lecture only named it.
- "Bargain hunter" and "brand loyal" (25).
- The Java `distance` method is also the writers', but week 2 post 01 calls it.

**At risk if cut carelessly**
- "compares clusterings only at the same number of clusters and cannot choose that number on its own". Without it, the elbow figure invites the wrong reading.
- "Both clusterings have two clusters, so their SSEs can be compared."
- "The cuts in the figure work only because there are two clusters", with the 0.3 explanation (a fix from the blind test).
- Hierarchical clustering is called hard in two places. Cutting both brings back a gap the blind test found.
- The negations "the data alone does not settle it" and "does not show a cause".

**What to remember:** 8 bullets, 160 words, every one a repeat of the body. It could be about 100 words.

**Test yourself:** no two questions test the same point.

## W2 01 Choosing a clustering

**Examples**
1. R: "The names come afterwards, from a person who reads the mails: most of the 20 in one cluster are spam..." The spam caption and the figure note "named after reading the mails" carry this.
2. R (about 48 words): workflow list items 2 to 4 ("Cluster. This is the training phase..."). Figure `workflow` prints "training (1 to 3)", "2 cluster", "3 a person names", "test (step 4)", "nearest centroid" and "cat cluster". Item 1 keeps its reason, and its six example features could become three.
3. P (34 words): "Once clusters exist, they can also place new rows... can first be cut down to a few columns." This previews the last two sections, which carry the points themselves.
4. F: "the cats are at (3, 2), (5, 3) and (4, 4), and the dogs at (18, 9), (22, 8) and (20, 10)". The six dots in figure `centroids` could carry these labels.
5. T and R: in the brain paragraph, "an area that responds to two senses... belongs partly to two clusters" repeats the caption. So does "Only the question changed, and the grouping and the kind of clustering changed with it." Keep "so a soft clustering answers 'which sense?' better" and "a clustering can be judged right or wrong only against the question it was made for."

**Other R**
- "Suppose the scans are clustered into six..." repeats the `regions` caption.
- "Showing a few broad topics or many single stories is the choice of level" repeats the labels of figure `nok`.
- The opening recap of hard and soft repeats figure `shares`.

**X**
- The elbow and the SSE recap (49 words). The elbow is in neither lecture.
- The small dog at (7, 4) (about 85 words). It is not in the lecture, though it carries "the clusters are only as good as the features".
- The tie at 12 kg (about 40 words).

**At risk**
- "Whether a clustering is hard or soft does not decide whether K must be chosen first." Test yourself 2 depends on it.
- The tie-rule and cut-off sentences. The blind test found them missing before.
- "nothing is scored, because there are no labels to compare with".
- The spam weakness ("nothing makes that pattern the difference between spam and the rest"), which is carried in words only.
- "no model learns a pattern before it has seen examples of it".
- "Columns cannot be dropped at random".
- Spectral clustering, which appears in words only.

**What to remember:** 6 bullets, 164 words, all repeats. Bullet 4 joins two unrelated points. It could be about 100 words.

**Test yourself:** no duplicates. Question 4, placing (15, 6), can be answered by tapping the demo.

## W2 02 Reinforcement learning (the most room)

**Examples**
1. R: "A dog learning to fetch is the agent, and the yard, the ball and the trainer who throws it are the environment. Bringing the ball back earns a bone." The three-examples table has the same cells. Three more sentences repeat it too: "Over many throws the dog learns...", "The car and the robot below have penalties as well", and the car's agent and environment sentence. Keep the sentences on zero not being a penalty and on rewards alone being enough.
2. R: "Each recorded image carries its right answer, so learning from the recordings is supervised learning." Figure `rl-two-ways` and its caption carry this.
3. R (about 50 words): "In regression the target is a number, and in classification a category. Clustering sorts rows... Association finds rules..." The table directly below says each of these. Keep the definition of Control, Apriori and FP-growth, and the reason given for the offers row.
4. R: "Some people write good answers to sample questions... Others rank several answers..." Figure `rl-rlhf` carries this. Keep the name RLHF and "Either way, people decide what counts as a good answer."
5. P: "How an agent turns rewards into better choices... come later in this subject." There are three more like it ("how it does so comes later", "Ensemble methods come later"), plus the lead-ins "The total reward is a plain sum:" and "The three examples have the same parts:".

**Other R**
- "Reinforcement learning is meant for such problems..." repeats the opening.
- "The robot needed only one penalty because it had two places to go" repeats the robot caption.
- The robot dog paragraph mostly repeats the opening's walking robot.

**X**
- The game update loop analogy (21 words).
- The random forest detail (40). It is not in the lecture.
- How the preference model in RLHF works (about 24). The paid-jobs question came up in the lecture; the mechanism is the writers'.
- The car circling the block for reward (about 75). It is probably the writers'.
- The Java reward function.

**At risk**
- "a reward of zero, which is not a penalty" and "Rewards alone are enough, because...".
- "never told which action was right" and "does not say what the right action would have been". These are two separate knowledge points; keep both.
- "whatever the size of the penalty".
- "neither involves an agent or rewards". It corrects the lecturer, who put boosting and bagging under reinforcement learning.
- "The agent never reads this code", which lives only in a code comment.

**What to remember:** 5 bullets, 114 words. It could be about 80.

**Test yourself:** no duplicates.

## W2 03 Semi-supervised learning

**Examples**
1. R: "Sagittal slices divide left from right, coronal slices front from back, and axial slices top from bottom." The labels of figure `semi-slices` say this.
2. R (about 25 of 37 words): "Yet every labelled point in the new point's band is a triangle, and the nearest square lies across the gap...". Figure `semi-bands` and its caption carry this. Keep "although none of the dots has a label".
3. R (about 40 words): cluster-then-label steps 1 and 3, and the first half of step 2. Figure `semi-cluster` prints all three steps. Keep the rule for a cluster whose labels disagree (added after the blind test).
4. T: "Partly labelled data often builds up over time like this: an older set that experts labelled, and a newer, larger one that nobody has." This repeats the opening case; keep "often builds up over time". The stress and COVID point is also made twice.
5. P: "Tap the plot to move the new point... Reset, above the demo, starts again", "The next figures show them on nine points along a line", and the closing pointer to the table in the reinforcement learning post.

**X (the largest share of the five posts: about 425 words, 30 percent of the body)**
- Self-training and its demo (about 230 words of prose). The lecturer showed only a nearest-neighbours vote with Google Photos and said these methods would not be taught in depth.
- "When the methods go wrong" (about 145).
- Active learning (29).
- The role mining analogy (21).
- Cluster-then-label was already in the earlier notes, but lecturer B did not reach it.

**At risk**
- "A model gives only the classes it has seen labelled examples of". Test yourself 5 depends on it.
- "counts as semi-supervised only when it uses the unlabelled rows". Test yourself 2 depends on it.
- "The gap is wider than the spaces between neighbouring dots, so no label crosses it."
- "the same again for every further 3,000 patients", which is in words only.
- "If the unlabelled rows do not improve the score...".

**Captions:** the `semi-self` caption (77 words) repeats step 4's stopping rule. The `semi-bands` caption runs to 68 words.

**What to remember:** 7 bullets, 129 words. Bullet 2's numbers are already on the figure. It could be about 80.

**Test yourself:** mild overlap. The second half of question 2 and question 4 both turn on whether the unlabelled rows are used.

## W2 04 Batch, mini-batch and online learning (already fairly tight)

Most of what is left is conditions, reasons and numbers. The savings are small tightenings spread across many sentences.

**Examples**
1. R (about 25 of 42 words): "the training data is cut into small pieces, often of 32 records, and the model is adjusted a little after each piece". The table of the two senses carries this.
2. R: "The demo leaves out two things that favour slower schedules: ... the right answer often arrives days later, and an update costs computing time and checking." The table that follows has both as rows.
3. R: "Whatever the schedule, the model learns only from payments whose answer is known." The `bmo-labels` caption says the same.
4. T: "Mini-batch learning collects new records for a period, such as a day, a week or a fortnight, then updates the model..." This repeats the opening definition; keep only the example periods. The online sentence is the same case; keep "incremental learning".
5. R: "Records that follow the old pattern only refine a model that already works." Row 1 of figure `bmo-changes` says this.

**Other R**
- "Drift is the reason to update often..." repeats "What can change".
- "That decides how many payments are flagged, not how often the model learns." The paragraph already opens by calling false alarms "a separate question".

**X**
- The data pipeline analogy (44 words).
- The drift demo section (about 210). The lecture made the claims; the demo is the writers' construction.
- The second meaning of "mini-batch" (about 90, plus its table). It is beyond lecturer B.
- Everything else (50 GB, offline, frozen, fortnight, streaming, one fraud in 50,000, a class C) is from the lecture.

**At risk**
- "A new or missing column needs a new model, whatever the schedule". Test yourself 3 depends on it.
- "no fixed number of records makes a mini-batch".
- "the statement is not a feature".
- "no schedule adds a class".
- "An update needs records with their right answers".

**What to remember:** 6 bullets, 127 words. It could be about 90.

**Test yourself:** no duplicates.

## Across the five posts

- **Realistic saving:** about 1,950 of roughly 9,760 body words, about 20 percent. R gives about half of it (1,010 words), then T (530), P (280) and F (125).
- **Most room:** reinforcement learning (25 percent), then W1 06 (21 percent), then W2 01 and W2 03 (20 percent each). W2 04 is fairly tight at 15 percent.
- **X:** another 1,290 words or so (13 percent) that the owner may keep or cut. Most of it is in the semi-supervised post (self-training and the section on how the methods go wrong).
- **What to remember:** about 690 words across the five posts, all repeats of the body. Trimming them saves about 240 words; dropping them saves about 690. The visuals skill notes that rereading helps little and Test yourself does the recall work.
- **Effect on the aim:** my counts leave out link addresses and formulas, so this is only a rough guide. The R+P+F+T cuts plus trimmed summaries take about 17 percent off all prose. A post now at 77 percent of its old length would drop to about 64 percent, under the two-thirds aim, without cutting any X.

The knowledge-points tables I checked the R calls against are in `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/working_folder/checks/06-knowledge-points.md` and `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/working_folder/checks/01-` to `04-knowledge-points.md`.
