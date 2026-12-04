# Blind test: week 2 post 01, after the picture-first rewrite

## Blind test report: week-02/01-choosing-a-clustering.md

I read only the post, in two passes: first the figures and captions with aria-labels ignored, then the prose. The demo's code was read but counted as not run.

Key: **F** = figures and captions alone (pass 1). **P** = needs the prose (pass 2). **N** = not answerable.

**Summary:** 43 questions are answered from the figures and captions alone. 63 need the prose. 2 are not answerable (X3, X5), and so is part of K2. Every number in the post is correct. One figure's drawn slope (twoways) disagrees with its label, and the spam figure has a cue that could teach the wrong rule.

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | Sorts unlabelled rows into groups of similar rows, called clusters | P | "Clustering sorts rows that have no label into groups of similar rows, called clusters" | The choices figure gives only rows, algorithm, clusters |
| K2 | The aim is in week 1's "Unsupervised learning: clustering". Where it is scored is never said | P / N | "as [Unsupervised learning: clustering] shows" | Scoring is not covered: SSE appears only as the elbow hint |
| K3 | Before: features, number K, hard or soft. After: read and name the clusters | F | choices: "before: a person chooses", "features", "number K", "hard/soft"; "after: a person reads", "read, name" | |
| K4 | Each decision depends on the question, so each question has its own right clustering | F | brain caption: "The same seven areas ... grouped for two questions"; prose: "each right for its own question" | Only implied by the caption; the prose says it outright |
| K5 | Yes: a new row goes to the nearest centroid's cluster | F | workflow test column "new picture", "4 nearest centroid", "cat cluster"; caption "the test places each new picture" | |
| K6 | Dimensionality reduction: cut the columns to a few | F | genes arrow "dimensionality reduction"; caption "Cut down to two columns" | |
| K7 | Hard: one cluster (share 1 there, 0 elsewhere). Soft: a share in every cluster, adding up to 1 | F | shares caption "a share of 1 in its own cluster and 0 in the others"; "sum" column reads 1 in every row | |
| K8 | The number of clusters | F | choices "number K"; shares caption "with K = 3" over three cluster columns; nok "pick topics: K = 2" | |
| K9 | A whole number from 1 to K | P | "one cluster number $c_i$, one of the numbers 1 to $K$" | c_i is in no figure |
| K10 | 0, 1, 0 | P | "a hard result can also be written as one value per cluster"; shares row B: 0, 1, 0 | The figure has the values; only the prose links them to c_i |
| K11 | Row i's share in cluster k | P | "a share $r_{ik}$ in each cluster $k$" | |
| K12 | No | P | "Each share lies between 0 and 1" | |
| K13 | No: they add up to 1.2 | P | Answer 1: "add up to 1.2, and the shares of one row must add up to 1" | The figure's sum column shows 1 in every row but never states the rule |
| K14 | Gaussian mixture model; a share is the probability that the row belongs to that cluster | P | "in it $r_{ik}$ is the probability that row $i$ belongs to cluster $k$" | The setk caption says only "gives shares" |
| K15 | Cluster 2; shares 0.1, 0.6, 0.3 | F | shares row C | |
| K16 | It is a soft result whose shares are all 0 or 1 | F | shares caption (as in K7); prose "the special case in which every share is 0 or 1" | |
| K17 | c_i = 2 | P | "putting each row in the cluster where its share is largest"; Answer 1 | The caption describes this table, not a rule for making a result hard |
| K18 | Yes, in every row | F | shares caption "In every row the largest soft share, drawn dark, is in the cluster the hard result picks" | |
| K19 | D lies between clusters 2 and 3 | P | "which says that D lies between the two clusters" | The figure label "D also has 0.35 in cluster 2" gives the number but not what it means |
| K20 | No | F | setk caption "a Gaussian mixture model gives shares and still needs K before it starts" | |
| K21 | No. k-means and GMM need K. Hierarchical and DBSCAN leave a level or a distance to a person | F | setk "needs K first", "no K at start", "pick a level", "set how close" | |
| K22 | Hard; needs K first | F | setk: k-means in the "hard" row, "needs K first" column | |
| K23 | Gaussian mixture model | F | setk "Gaussian mixture", "needs K too" | |
| K24 | Choosing K | P | "Choosing $K$ is one of the hardest parts of clustering." | |
| K25 | A hint: the K after which one more cluster lowers the error only a little. A person still decides | P | "the number of clusters after which one more cluster lowers the error only a little" | What the "error" is never said (gap) |
| K26 | A person reading the clusters | F | choices "a person chooses ... number K"; regions caption "a person merges them and keeps five" | |
| K27 | Its classes are the values in the label column | P | "its classes are the values in the label column" | |
| K28 | From the problem being solved | P | "the number has to come from the problem being solved" | |
| K29 | It depends on the level of detail wanted | P | "The right number depends on the level of detail wanted" | "Fifty" never appears; only "the coarse five-region map" does |
| K30 | When a person reads the result | P | "a wrong number usually shows up only when a person reads the result" | regions shows one case |
| K31 | One small piece of brain; its measurements are the features | P | "one row for each small piece of the brain" | |
| K32 | Merge 4 and 5; five are left | F | regions "parts of one region: merge"; caption "merges them and keeps five" | |
| K33 | The algorithm only makes the groups tight. Seeing that one split is at a different level needs someone who knows the brain | P | "Only a person who knows the brain can see that one split is at a different level" | |
| K34 | Hierarchical (pick a level); DBSCAN (set how close) | F | setk; nok | |
| K35 | By picking the level | F | nok caption "picking the level picks K"; "pick topics: K = 2", "or stories: K = 5" | |
| K36 | It joins no cluster; a person sets how close rows must be to count as dense | F | nok "in no cluster", "how close"; caption "a distance a person sets" | |
| K37 | Articles about the same event go into a story; stories go under topics | P | "groups articles from many sources that report the same event into a story" | The figure has topics and stories but not articles |
| K38 | New events every day, so there are no labels | P | "new events happen every day and there are no labels to learn them from" | |
| K39 | A few broad topics or many stories, which sets K | F | nok labels; prose "Showing a few broad topics or many single stories is the choice of level" | "News site" is named only in the prose |
| K40 | No; the question decides | P | "It is the question asked of the data that decides between hard and soft" | |
| K41 | The question asked of the data | P | same sentence | The brain caption shows it without the words hard or soft |
| K42 | 2 clusters, hard: each area lies in exactly one half | F | brain "2 clusters"; caption "By half, each area is in one cluster" | Calling it "hard" means matching this with the shares figure; the prose says it outright |
| K43 | Each sense has areas in both halves | F | brain rows touch, hearing, sight under both "left" and "right"; caption "each cluster runs across both halves" | |
| K44 | Soft: it belongs partly to the hearing and the sight clusters | F | brain caption "sits in two clusters at once"; the hearing and sight rings overlap | Same caveat as K42 |
| K45 | By half: 2. By sense: 3 | F | brain "2 clusters", "3 clusters" | The post has seven areas, not six |
| K46 | The question changed. The areas and the data stayed the same | F | brain caption "The same seven areas ..., measured in the same patients, grouped for two questions" | |
| K47 | No | P | "a clustering can be judged right or wrong only against the question it was made for" | |
| K48 | With labels it is a classifier; without labels it is clustering | F | spam "With labels" / "Without labels"; caption "The same table used two ways" | The words supervised and unsupervised are only in the prose |
| K49 | Whether the mail comes with the label | F | spam "features + label" against "features only" | |
| K50 | Feature extraction: each mail becomes a row of numbers | P | "Both versions start with feature extraction" | The figure starts both lanes with a feature table but does not name the step |
| K51 | Links; words such as "free"; sender in contacts | P | table headers | |
| K52 | Which features go with each label | F | spam caption | |
| K53 | The classifier sends it to the inbox or the spam folder. Most filters are classifiers | P | spam figure; prose "most spam filters work this way" | The second part needs the prose |
| K54 | The strongest pattern in their features | P | "groups the mails by the strongest pattern in their features" | |
| K55 | A person reads a sample of each and names it | F | spam caption "a person reads a sample of each and names it afterwards" | |
| K56 | No | F | spam "features only", "named by a person" | |
| K57 | Unsupervised | P | "Spam filtering is supervised with labels and unsupervised without" | The figure says only "clustering" |
| K58 | Nothing makes the strongest pattern the spam difference | P | "nothing makes that pattern the difference between spam and the rest" | |
| K59 | Work against personal, or newsletters against the rest; read the clusters to find out | P | "only reading them shows which split was found" | |
| K60 | Exactly which difference to learn | P | "A label column shows a classifier exactly which difference to learn" | |
| K61 | When no labels exist | P | "clustering is the fallback when none exist" | |
| K62 | Two live versions given to different user groups; measure which does better | P | "compares two live versions of a system" | |
| K63 | No | P | "it turns no unlabelled mail into training data" | |
| K64 | Cluster, read a few from each cluster, use the names as labels to train a classifier | P | "labels many mails at once, and those labels can then train a classifier" | |
| K65 | Semi-supervised learning | P | link title | |
| K66 | Retraining in batches, or updating online | F | lag "batch retraining", "retrained", "online learning", "updated" | "As people mark new mail" is only in the prose |
| K67 | Mail with the trick must first be marked and the filter trained on it | P | "until mail that uses the trick has been marked and the filter trained on it" | |
| K68 | No | P | "no model learns a pattern before it has seen examples of it" | |
| K69 | No. Each update comes from mail that has already arrived | P | lag online row still has 2 "missed"; prose "each update still comes from a mail that has already arrived" | The "no" is in the figure; the "why" is only in the prose |
| K70 | Concept drift | P | "concept drift" | |
| K71 | The same steps, but starting from unlabelled data | P | "except that it starts from data with no labels" | |
| K72 | Any three of colour, face size, ear shape, snout length, height, weight | P | step 1 | The figure shows only two of these |
| K73 | Someone who knows animals well | P | step 1 | |
| K74 | Step 2, cluster | F | workflow training column "2 cluster"; caption "Training finds the clusters" | |
| K75 | A person, by looking at the pictures | P | "A person looks at the pictures" | The figure gives who, not how |
| K76 | Same features, then nearest centroid, then that cluster | F | workflow test column | |
| K77 | Yes | F | workflow "test" column | |
| K78 | No; there are no labels to compare with | P | "nothing is scored, because there are no labels to compare with" | |
| K79 | It goes to the nearest centroid's cluster | F | workflow; centroids caption | |
| K80 | Cats light with short snouts near (4, 3); dogs heavy with long snouts near (20, 9) | F | centroids axis labels and both centroid labels | |
| K81 | ((3+5+4)/3, (2+3+4)/3) = (4, 3) | P | prose formula | The post never names the points P1 to P3. The figure's ticks (5, 10) are too coarse to read the points from |
| K82 | Square each difference, add, take the square root | P | "square the difference in each feature, add the squares, and take the square root" | |
| K83 | Dog (5.83 against 11.40) | P | Answer 4 | |
| K84 | A cluster index from 0; a person gives the names | P | code comment "a cluster index; "cat" or "dog" is a name a person gave it" | |
| K85 | Cat (3.16 against 13.93), which is wrong | P | "so it is put with the cats" | |
| K86 | A feature that differs between cats and dogs of every size | P | same paragraph | |
| K87 | There is no label to compare with | P | "the mistake goes unnoticed unless a person looks" | |
| K88 | The features chosen | P | "only as good as the features chosen in step 1" | |
| K89 | Gene activity, 20,000 columns | F | genes "20,000 columns, one per gene" | |
| K90 | 500 rows, 20,000 columns, 40 times more columns | F | genes labels; caption "40 times as many columns as rows" | |
| K91 | The number of columns; each column is one axis | P | "Each column is one axis of the space" | |
| K92 | Fewer columns, keeping as much information as possible | F | genes caption; twoways "nothing lost", "keeps most of both" | |
| K93 | It uses no label; often run before clustering | P | "It uses no label, only the columns" | |
| K94 | To draw the rows and see groups | F | genes caption "can be drawn as points, and groups among them can be seen" | |
| K95 | Less work; fewer chance patterns; remove redundant columns | P | prose; Answer 5 | |
| K96 | The most informative columns could be lost | P | "the genes that tell the most could be among them" | |
| K97 | Drop it; nothing is lost | F | twoways "drop B: nothing lost" | |
| K98 | One new column along the line | F | twoways caption "one new column along the line replaces both" | "Weighted sum" is only in the prose |
| K99 | By the share of the data's spread each captures; the first few keep most of it | P | "orders the new columns by how much of the spread" | |
| K100 | By drawing the reduced data, for example with t-SNE | P | "is how a person judges whether a reduction kept what was wanted" | |
| K101 | No | P | "does not teach how they work" | |
| K102 | Extract features, cluster, read samples, name the clusters, take the billing one. Check that the split is by topic, and try another K if needed | P | Answer 3 | |
| X1 | No: by sense, one area sits in two clusters | F | brain caption | |
| X2 | No: it shows D lies between clusters 2 and 3 | P | "which says that D lies between the two clusters, is lost" | The figure marks the cell but does not say why it matters |
| X3 | Not said | N | none | The largest-share rule has no answer for a tie, and "a cut-off a person sets" is never explained |
| X4 | No: a person must read a sample of each cluster | F | spam caption; prose "only reading them shows which split was found" | The figure may suggest the opposite (figure issue 1) |
| X5 | Both distances are √73 ≈ 8.54, a tie. Which cluster wins is not in the visible post | N | none | The Java `if (d < bestDistance)` keeps the first centroid, but the post never says the cat centroid is first. Only the hidden demo comment says "the cat one" |
| X6 | Yes, to draw every row as a point: 30 columns are 30 axes. The 1,000 rows do not matter | P | "Each column is one axis"; "Two columns can be drawn and looked at" | |

## Not answerable

- **K2, the scoring part.** The post never says how a clustering is scored or where that is taught. "As tight as it could" and SSE are mentioned but never defined.
- **X3.** The post gives no rule for equal largest shares, and never explains how a "cut-off" works.
- **X5.** The tie can be worked out from the prose, but which cluster wins is only in the hidden demo code. The prompt before the demo ("guess the lightest whole weight ... joins the dog cluster") has the same problem. Its answer is 13 kg, because 12 kg is this tie, and only running the demo shows that.
- **Questions that do not match the post.** K45 says six areas; the post has seven. K81 names P1, P2 and P3; the post never uses those names.

## Gaps (known to me, not taught by the post)

- What the SSE measures: the squared distance of each row to its own centroid, added up (K25, K2).
- How ties are broken, for shares (X3) and for nearest centroid (X5).
- How a cut-off turns soft into hard, and that it can leave a row in no cluster or in two.
- That finer brain maps have many more regions (K29, "fifty").

## Number checks

**All of these agree:**
- **shares:** every row sums to 1. All bars are 28 px per unit and match their values.
- **regions:** 6 clusters, 5 regions, and every line goes to the right box.
- **nok:** 12 dots per row, grouped 8 + 4 into topics and 3+2+3+2+2 into stories, each story inside one topic. DBSCAN has 7 and 5 dots inside the ellipses and both hollow dots outside them. Every dense neighbour is within the dashed radius, and the hollow dots are more than 36 units from any other dot.
- **brain:** 7 areas per panel, and every ring holds the right areas.
- **spam:** 20 + 30 = 50. The figure's table has 3 feature columns plus a label, like the prose table.
- **lag:** 18 dots per row, split 11 + 7 and 2 + 16, and the markers fall between the right dots.
- **centroids:** all points sit at their stated coordinates (11 px per kg, 14 px per cm). The centroid sums are right, and √5 ≈ 2.24 and √221 ≈ 14.87 are right.
- **Prose and answers:** √10 ≈ 3.16, √194 ≈ 13.93, √130 ≈ 11.40, √34 ≈ 5.83 and 1.2 are all right.
- **genes:** the strip is 284 by 7.1, a ratio of 40, which is 20,000 / 500. It has 21 dots, 7 per group.

**These disagree:**
- **twoways:** the drawn slope is 0.8, in both panels: B rises 12.8 px for each 16 px of A. The labels say "B is twice A" and "B about twice A". There are no ticks, so the drawing is not strictly wrong, but on axes that look equal, B reads as smaller than A. A slope of 2, or tick marks, would fix it.
- **centroids:** the two axes use different scales, so the drawn ratio of the two distances is 6.5 to the true 6.6. This is negligible.

## Figures that suggest something wrong or unclear

1. **spam:** the 20-mail cluster is on top, outlined as the focus, and named "spam", with nothing saying why. A reader may learn that the smaller or first cluster is spam, which is the mistake X4 tests.
2. **twoways:** the slope does not match "twice" (see number checks).
3. **choices:** the caption says each decision has "an arrow to the step each one sets". The fourth decision ("read, name") has an arrow coming into it from "clusters", not one going out.
4. **setk:** the cell text "none here" can be read as "no such algorithm exists". Only the hidden aria-label says none is taught here.
5. **lag:** row 1 has "caught" in the spot where row 2 has "time", so row 1's arrow looks labelled "caught". Row 2's caught dots have no label. The counts 11 and 2 are illustrative, and nothing says so.
6. **centroids:** "dog centroid (20, 9)" has no leader line and sits just above the dog at (20, 10). A reader may take it as that dot's label instead of the cross's.
7. **Minor:**
   - nok: nothing visible says the two rows of dots are the same rows.
   - genes: the three neat groups of dots are made up.
   - workflow: the test column numbers its steps "1" and then "4".

**Prose slip:** step 3 says "most of the other are dogs". The sentence lacks a noun, and it hints that the dog cluster holds something other than dogs, which the worked example (three dogs) does not.
