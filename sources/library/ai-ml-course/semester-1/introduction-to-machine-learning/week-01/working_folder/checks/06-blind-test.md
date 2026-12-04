# Blind test: week 1 post 06, after the picture-first rewrite

## Blind test report: week-01/06-unsupervised-learning.md

I read only the post `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning.md`. I edited nothing and saved nothing.

**Totals**
- Answered from the figures and captions alone: 29 (24 K questions, 5 X questions).
- Needed the prose: 65 (60 K questions, 5 X questions).
- Not answerable: 7 (K7, and K87 to K92).
- K78 is a data marker, not a question.

Key: **F** = figures and captions alone, **P** = needs the prose, **N** = not answerable.

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | Learning from rows with no answer column. The label is what is missing. | P | "Unsupervised learning is learning from data like this, with no answer column. Each row has its features and no label" | The rows caption gives the missing part on its own: "with no label". |
| K2 | Three kinds of learning (week 1, post 04). | P | "[Three kinds of learning] sets it beside supervised learning ... and reinforcement learning." | |
| K3 | In the rows themselves. | P | "the method looks for structure in the rows themselves" | |
| K4 | Clustering sorts rows into groups of alike rows. A cluster is one such group. | P | "clustering: sorting the rows into groups, called clusters, so that the rows in each group are alike" | The aim caption shows clusters by example but does not define them. |
| K5 | Grouping customers, and grouping tumour records. | F | aim caption "The fourteen customers sorted into three clusters"; read caption "Tumour records in three clusters" | The prose adds patients and news stories. |
| K6 | Association: finding rules about items. | F | relate figure, panel "association", label "rules about columns"; caption "association relates its columns" | That it is common and unsupervised is said only in the prose. |
| K7 | Not answerable. | N | none | The post never says why post 04's table is unlabelled. The opening shop ("no column says what kind of customer each one is") is not tied to post 04. |
| K8 | It uses all the features at once, across thousands of rows. | P | "using all the features at once and across thousands of rows" | |
| K9 | x_i is all the features of row i, n is the number of rows, and the output is a set of groups. | P | "where $x_i$ stands for all the features of row $i$ and $n$ is the number of rows ... For clustering, the structure is a set of groups." | |
| K10 | The named classes, with every training row marked. | F | known figure, "classes named first" against "groups found after"; caption "Classification starts from named classes, and every training row is marked with one." | |
| K11 | No. It reports only which rows belong together. | P | "it does not name the groups it finds: it reports only which rows belong together" | "No" alone is in the known caption ("with no names") and its "?" labels. |
| K12 | It needs a number for how alike two rows are. Distance is the usual one. | P | "A clustering method needs a number for how alike two rows are, and the usual number is the distance between them." | |
| K13 | A row is a point with one coordinate per feature. Two rows are alike when their points are close. | P | "Each row is a point with one coordinate for each feature, and two rows are alike when their points are close." | The distance figure shows the point part: A (4, 3) on the visits and spent axes. |
| K14 | Pythagoras' theorem. | P | "found with Pythagoras' theorem" | The distance caption says "right triangle" but names no theorem. |
| K15 | 5. | F | distance figure label "5"; caption "the straight line from A to B is 5 long" | |
| K16 | d(a,b) = sqrt((a1-b1)^2 + (a2-b2)^2), the Euclidean distance. | P | "is called the **Euclidean distance**" plus the formula | |
| K17 | One more squared difference goes under the root. | P | "Each extra feature adds one more squared difference under the root." | |
| K18 | Yes, by the same loop. | P | "A row with 50 features is a point in a space with 50 axes, which nobody can draw, but the distance in it is computed by the same loop" | |
| K19 | The Java `distance` loop: add up diff*diff over j, then take the square root. | P | the `java` code block | |
| K20 | Spending decides. Features are put on comparable scales first. | P | "spending alone decides the distance, so features are usually put on comparable scales before distances are measured" | Which feature decides is in the units figure ("spending 9,000,000", "visits 16, too thin to see"). The fix is only in the prose. |
| K21 | No. Turn it into an amount, such as the distance to the shop, or leave it out. | P | "would have to be turned into an amount, such as the distance from the customer's area to the shop, or left out" | |
| K22 | Small distances inside a cluster, large distances between clusters. | F | aim figure labels "inside: small", "between: large" | The word "aim" appears only in the prose. |
| K23 | Intra-cluster is within one cluster and should be small. Inter-cluster is between clusters and should be large. | P | "The distance between two rows of the same cluster is the **intra-cluster distance** ... keep intra-cluster distances small and inter-cluster distances large" | Which one is small is in the aim figure; the two names are only in the prose. |
| K24 | No. Each method has its own exact rule. | P | "each one turns it into its own exact rule" | |
| K25 | There are no labels, so there is no right answer to compare with. | P | "with no labels there is no right answer to compare with, so the method cannot show that its clusters are correct" | |
| K26 | A person, after reading the cluster's rows. | F | read caption "a doctor reads each cluster and names it"; known caption "the groups come out of the learning with no names" | The general rule is in the prose: "A person looks at the rows ... and only then gives it a name." |
| K27 | Cluster 1 benign, cluster 2 malignant, cluster 3 benign. | F | read figure labels "benign", "malignant", "benign" under "cluster 1/2/3" | |
| K28 | Merged if there is no useful difference, kept apart if there is one. | F | read figure labels "no useful difference: merge", "a useful difference: keep all" | The prose adds an example: "two kinds of benign growth". |
| K29 | No. It reported only three sets of rows. The doctor uses knowledge the method did not have. | P | "The doctor uses knowledge that the clustering did not have ... The method could do neither: it reported three sets of rows and nothing about what they were." | |
| K30 | A person reviews and names the groups. | P | "it ends with the same step: an administrator reviews and names the groups" | |
| K31 | Each row goes into exactly one cluster. | F | hardsoft figure: "hard", "each person on one side" | |
| K32 | A share is a number from 0 to 1 for how strongly a row belongs to a cluster. A row's shares add up to 1. | P | "a number from 0 to 1 that says how strongly the row belongs there, and a row's shares add up to 1" | "Adding to 1" is in hardsoft. What a share means is only in the prose. |
| K33 | A is a cricketer who has since gone into politics. B is a cricketer who spent a short time in politics. | P | "A, B and C are cricketers and D and E are politicians, but A has since gone into politics, and B spent a short time in politics." | The hardsoft caption covers A only. |
| K34 | That A is both, and that B leans towards cricket but has some politics. | P | "hides what is known about A and B" | A is in the caption ("where A looks the same as C"). B is only in the prose. |
| K35 | B: 0.80 cricket and 0.20 politics, so mostly cricket. A: 0.50 and 0.50, an even split, a tie. | F | hardsoft numbers "0.80 0.20" and "0.50 0.50"; rules label "A: a tie" | The number columns have no heading. You learn which number is cricket from the caption ("cricket filled and politics outlined"). "On the border" is only in the prose. |
| K36 | A Gaussian mixture model. It gives each cluster a bell curve, and a row's shares come from how well it fits each curve. | P | "works out a row's shares from how well the row fits each cluster's curve" | |
| K37 | Cricket. | F | rules, "largest share" strip: B sits right of the 0.5 cut, on the "cricket" side | |
| K38 | Nowhere: A is undecided. | F | rules label "A: undecided" | |
| K39 | A person, at any time. | P | "a person chooses the rule that turns them into one cluster per row, at any time" | |
| K40 | It shows which rows lie on a border. | P | "Either way the even split is worth keeping: it says that A lies on the border." | |
| K41 | A customer who is 0.6 bargain hunter and 0.4 brand loyal gets offers aimed at both groups. | P | "a customer who is 0.6 'bargain hunter' and 0.4 'brand loyal' can get offers aimed at both groups" | |
| K42 | Keep the row in both clusters if the use allows it, or break the tie by a fixed rule. The split says the row lies on the border. | P | "A tie like A's can stay in both clusters if the use allows it; otherwise a fixed rule breaks it, such as taking the first of the tied clusters" | |
| K43 | The question being asked, and what exploratory data analysis shows. | P | "the choice between hard and soft comes from the question and from what exploratory data analysis ... shows about the data" | |
| K44 | When groups are expected to overlap, or when the share itself is useful. | P | "Soft clustering suits groups that are expected to overlap, and uses where the share itself is useful." | |
| K45 | When the use needs one group per row, such as one catalogue version per customer. | P | "Hard clustering suits uses that need one group per row" | |
| K46 | A soft result can always be made hard afterwards. | P | "A soft result can always be made hard afterwards, so a soft method loses no information" | |
| K47 | Yes. Compare their scores and what the groups mean. | P | "trying both and comparing their scores and their meaning is normal practice" | |
| K48 | Exploratory data analysis. | P | the same sentence as K43 | |
| K49 | Mostly hard. | P | "Most clustering methods in this subject are hard." | |
| K50 | Yes. | F | groups caption "Each split is a correct segmentation." | The figure shows twelve customers. The prose applies the point to the fourteen. |
| K51 | Two groups. | P | "Two groups are enough to decide who gets a premium catalogue" | |
| K52 | Frontal, parietal, temporal, occipital and cerebellum. Fifty groups suit a detailed study of each region. | P | "fifty a detailed study of each region" | The five names come from the brain figure. When fifty suits is only in the prose. |
| K53 | No. The number is chosen from the question. | P | "the number of clusters is chosen from the question being asked, and the data alone does not settle it" | |
| K54 | The number of clusters. | P | "the k in its name is the number of clusters" | The elbow axis says "number of clusters, K" but does not mention k-means. |
| K55 | It builds groups inside groups. One run gives every level, and a person picks the level afterwards. | P | "one run gives an answer at every level, and a person picks the level afterwards" | The brain tree shows nesting, but no caption ties it to the method. |
| K56 | Choosing a clustering (week 2, post 01). | P | "[Choosing a clustering] continues with it" | |
| K57 | There are no labels, so accuracy cannot be computed. | P | "A clustering has no labels, so accuracy cannot be computed for it" | |
| K58 | From its distances. | P | "it is scored from its distances instead" | The sse figure implies this but never calls the SSE a score. |
| K59 | The point whose value for each feature is the average over the cluster's rows. It is usually not one of the rows. | P | "the point whose value for each feature is the average of that feature over the rows of the cluster. It is usually not one of the rows." | The figure shows the crosses but does not define a centroid. |
| K60 | (2, 2). | F | sse label "centroid (2, 2)" beside "(1, 2)", "(3, 1)", "(2, 3)" | How to compute it is only in the prose. |
| K61 | The set of rows in cluster k. | P | "where $C_k$ is the set of rows in cluster $k$" | The brief gives only "C_k". I read it as "what is C_k?". |
| K62 | The squared distance from every row to the centroid of its own cluster. | F | sse caption "each dashed line joins a customer to the centroid of its own cluster. The squared lengths of the dashed lines add up to 8"; title "tight: SSE 1+2+1 + 2+1+1 = 8" | |
| K63 | The inner sum adds the terms of one cluster. The outer sum adds up the clusters. | P | "the inner sum adds the terms of one cluster, and the outer sum adds the clusters" | |
| K64 | A small SSE means tight clusters. The "error" is the gap between a row and its centroid. | P | "The 'error' is the gap between a row and its centroid ... so a small SSE means tight clusters." | That small means tight shows in the figure (8 against 128). The "error" is explained only in the prose. |
| K65 | 8 for the tight clustering (128 for the mixed one). | F | sse titles "tight: SSE 1+2+1 + 2+1+1 = 8", "mixed: SSE 64 + 64 = 128" | |
| K66 | The tight one: 8 against 128, which is 120 less, or one sixteenth. | F | sse titles | The post states neither 120 nor 16 times; the reader works it out. |
| K67 | Run both on the same data with the same number of clusters. The smaller SSE belongs to the tighter clusters. | P | "it also compares two methods run on the same data with the same number of clusters: the smaller SSE belongs to the tighter clusters" | |
| K68 | It falls, down to 0 at one row per cluster. | F | elbow labels 135.5, 8, 5, 2, 1, 0; caption "with six it is 0" | The figure shows one example. The general rule ("Splitting a cluster never raises it") is in the prose. |
| K69 | 135.5, 8, 5 and 0. | F | elbow labels | |
| K70 | No. SSEs compare only at the same number of clusters. | P | "the SSE compares clusterings only at the same number of clusters and cannot choose that number on its own" | |
| K71 | At two clusters. It is the bend after which the SSE falls only slowly. | F | elbow ring and "elbow" label at 2; caption "The bend after which it falls only slowly, here at two, is called the elbow." | |
| K72 | Within-cluster sum of squares, and "inertia" in scikit-learn. | P | "also called the within-cluster sum of squares, and scikit-learn ... reports it for k-means as 'inertia'" | |
| K73 | The SSE. | P | "For a given $K$, k-means looks for the clusters with the smallest SSE." | |
| K74 | It ignores distances between clusters. The silhouette score also uses them. | P | "other measures, such as the silhouette score, also use the distances between clusters" | |
| K75 | "People who buy X tend to buy Y". Yes, X can hold two items. | P | "the X side can hold more than one item: 'people who buy milk and bread tend to buy cheese'" | |
| K76 | "Customers who bought this item also bought" lists, and deciding which products to place near each other. | P | the same paragraph as K75 | |
| K77 | One shopping basket. | F | baskets caption "Five baskets, one row each" | |
| K78 | Not a question. | n/a | | |
| K79 | 2 baskets (1 and 3), out of the 2 that hold milk and bread. That is also 2 of all 5 baskets. | F | baskets grid, counted: baskets 1 and 3 hold milk, bread and cheese | The figure does not name this rule. The prose confirms it: "The two baskets with both milk and bread also hold cheese". The post never defines "support", so "out of how many" can mean 2 of 2 or 2 of 5. |
| K80 | No. "Milk, then eggs" is 3 of 4; "eggs, then milk" is 3 of 3. | F | baskets "milk, then eggs: 3 of 4", "eggs, then milk: 3 of 3" | That this makes "eggs, then milk" stronger is said in the prose. |
| K81 | No. | P | "A rule only counts what happened together and does not show a cause" | |
| K82 | Clustering relates rows (customers) and outputs groups of rows. Association relates columns (items) and outputs rules. | F | relate labels "rows: customers", "groups of rows", "columns: items", "rules about columns" | |
| K83 | No. | P | "This subject does not teach the methods that find association rules." | |
| K84 | Customer segmentation and targeted marketing, recommendation, organising content, spam filtering. | P | "used for customer segmentation and targeted marketing, for recommendation ..., for organising content ... and for spam filtering" | |
| K85 | k-means is hard. Hierarchical is hard, but only by inference. Expectation maximization for a Gaussian mixture model is soft. | P | "k-means, which is hard ...; hierarchical clustering, which gives groups inside groups ...; and expectation maximization ... which gives soft clustering" | Hierarchical is never called hard or soft. Only "Most clustering methods in this subject are hard" lets you infer it. |
| K86 | It draws many-feature rows as points on a flat picture, so groups can be seen by eye. It is used during exploratory data analysis. | P | "A t-SNE plot draws rows with many features as points on a flat picture, so that groups can be seen by eye, and it is a common way to look at data during exploratory data analysis." | |
| K87 to K92 | Not answerable. | N | | The brief has only "The old question itself." in place of the question text. |
| X1 | Three is one right answer, not the only one. Two groups (big spenders and the rest) can also be right; the use decides. | P | "more than one answer can be right: the fourteen customers could also form two groups, big spenders and the rest. The split to use depends on what the retailer will do with it." | The groups caption is about twelve other customers. See figure issue 1. |
| X2 | A person who read the cluster. The method gives no names. | F | known caption "the groups come out of the learning with no names"; read caption "a doctor reads each cluster and names it" | The prose says it directly: "A clustering method is not told that big spenders exist, and it does not name the groups it finds". |
| X3 | 5. | F | distance caption "The gaps, 4 and 3, are two sides of a right triangle, so the straight line from A to B is 5 long." | The gaps are the same as for A and B. |
| X4 | Six clusters give the lowest SSE (0), but that is not the best choice. The elbow is at 2. | P | "Six clusters of one customer each have an SSE of 0 and tell the retailer nothing" | The lowest at six is in the elbow figure. That it is not the best is only in the prose. |
| X5 | No: 3 of 4 against 3 of 3. | F | baskets bottom labels | |
| X6 | 3, because 4 + 1 + 4 = 9. | P | "Each extra feature adds one more squared difference under the root." | |
| X7 | No. A ward number is not an amount. Turn it into an amount or leave it out. | P | "A zip code is written in digits, but the gap between two zip codes is not an amount of anything." | |
| X8 | Income decides. Put the features on comparable scales first. | P | "features are usually put on comparable scales before distances are measured" | The units figure suggests that the feature with big numbers dominates. The fix is only in the prose. |
| X9 | (a) is clustering; (b) is association rules. | F | relate: "clustering ... groups of rows", "association ... rules about columns"; caption "Clustering groups its rows; association relates its columns." | You have to carry the idea over from customers and items to listeners and songs. |
| X10 | With the 0.7 cut-off the row is undecided. The largest-share rule puts it in cluster 1. | F | rules: the cut-off strip has cuts at 0.3 and 0.7, with the middle "undecided"; the largest-share strip cuts at 0.5 | 0.6 falls between 0.3 and 0.7, and right of 0.5. |

## Not answerable, and what is missing

- **K7:** the post never says that post 04's customer table is unlabelled, or why.
- **K87 to K92:** the question text is missing from the brief. Each says only "The old question itself."

## Gaps: answerable from my own knowledge, not from the post

- **K85:** the post never says hierarchical clustering is hard. You can infer it only from "Most clustering methods in this subject are hard".
- **K79:** the post does not define "support" (and has no word for the "3 of 4" measure, usually called confidence). So "out of how many" is ambiguous: 2 of 2 baskets, or 2 of 5.
- **X10 and the rules figure:** no figure, caption or sentence explains why the 0.7 cut-off also draws a cut at 0.3. It is the 0.7 cut-off for politics, since with two clusters a politics share of 0.7 means a cricket share of 0.3. Readers have to work this out.

## Figures that suggest something wrong (most important first)

1. **rows, with prose X1 and K50.** "The fourteen customers could also form two groups, big spenders and the rest." On the drawing, "the rest" are the two low clouds, left and right. They are the farthest pair: about 170 units apart. The top cloud is closer to each of them, about 98 to the right one and 109 to the left one. So this split puts two far-apart clouds in one cluster, which goes against the aim the post has just set (small distances inside a cluster). It works only if you group by spending alone, and the post says a method uses "all the features at once". Either say that this split uses spending only, or choose another example.
2. **rules.** The largest-share rule is drawn as a cut at 0.5. That is true only with two clusters. A reader may take "share above 0.5" to be the rule in general. The 0.3 cut is never explained (see the gaps above).
3. **hardsoft.** The headings "cricket" and "politics" sit over the left and right halves of the bars, as if the border were fixed at the middle. That matches A's bar only. For B and C the "politics" heading sits over cricket fill, and for D and E the "cricket" heading sits over politics outline. The two number columns have no heading. The caption ("cricket filled and politics outlined") rescues it.
4. **units.** Both bars are the same length, although the squared distances are 25 and 9,000,016. The equal length comes from scaling each bar to the full width, not from the values. The labels "distance 5" and "distance 3,000.003" are correct.
5. **read.** In the merge row, "malignant" sits under cluster 3, which is benign. "Benign" spans cluster 1 and half of cluster 2, which is malignant. The positions could suggest that cluster 3 became malignant.
6. **sse.** The numbers on the dashed lines are squared lengths, but only the caption says so. The lines marked "2" are drawn about 1.41 times as long as the lines marked "1". That is correct, since their length is the square root of 2. But a reader who takes the labels as lengths sees a mismatch.
7. **aim.** The short "inside: small" line passes 3.85 units from the centre of the dot at (76, 116), whose radius is 4, so it clips that dot's edge. It can look as if the line touches three dots. This is very minor.
8. **known.** The groups found in the clustering panel sit exactly where the two classes were. This could suggest that clustering always recovers the classes. It may be intended.

## Number check

All numbers agree with each other and with the figures. Nothing disagrees.

- **distance:** to scale, at 22 units per visit and 22 per thousand. A is at (4, 3), B at (8, 6), and 4² + 3² = 25 gives 5.
- **units:** the parts are 181.76 and 102.24 of 284 wide, which is 16/25 and 9/25. The rupee case is 3,000² + 4² = 9,000,016, whose square root is 3,000.0027, which rounds to 3,000.003.
- **hardsoft:** all ten bar parts are to scale, with 180 units standing for a share of 1.
- **rules:** E 0.05, D 0.10, A 0.5, B 0.8, C 0.95, and the cuts at 0.3, 0.5 and 0.7 are all placed correctly on the 0 to 1 strip.
- **rows and aim:** 14 dots, in clouds of 5, 5 and 4. Every dot lies inside its outline.
- **groups:** 12 dots, in runs of 4, 3, 3 and 2. The brackets and label centres are correct. The two-group split falls at the widest gap.
- **brain:** 5 regions. The frontal lobe has 6 branches, which matches "5 or 6 parts". The drawing shows 18 parts against "about 50", and the caption explains this.
- **sse:**
  - All six points are to scale, at 20 units per unit on both axes.
  - The centroids (2, 2), (9, 8), (6, 6) and (5, 4) are correct and drawn in the right places.
  - The tight squared distances are 1, 2, 1, 2, 1, 1, which add to 8.
  - The mixed ones are 41 + 5 + 18 = 64 and 13 + 10 + 41 = 64, which add to 128.
  - Small slip, not visible: the drawn vertical axis sits at visits = -1.6, not at 0. There are no tick marks, so no reader can see it.
- **elbow:**
  - With one cluster the centroid is (5.5, 5), and the SSE is 77.5 + 58 = 135.5.
  - I checked the lowest SSE for each number of clusters by hand: 8 for 2 clusters, 5 for 3, 2 for 4, 1 for 5 and 0 for 6. All are correct.
  - The plot is to scale at 0.9 units per unit of SSE.
- **baskets:** the grid matches the captions. Four baskets hold milk, three of those hold eggs, three baskets hold eggs, and baskets 1 and 3 hold milk, bread and cheese.
- **Test yourself answers:** all correct. Question 1 gives 10. Question 4 gives centroid (1, 1) and SSE 2 + 2 + 4 = 8, with the cross inside the triangle and the line to (1, 3) the longest.
