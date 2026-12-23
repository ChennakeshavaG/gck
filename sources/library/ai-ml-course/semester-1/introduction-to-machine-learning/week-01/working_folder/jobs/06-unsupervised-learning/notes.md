# Facts for "Unsupervised learning: clustering"

Fragments on purpose: facts only, no wording to reuse. Numbers exact. The customers, the baskets, the tumour clusters, the five people and their shares: made-up.

## Links (full addresses, use each once or more)
- the three kinds of learning, labelled and unlabelled data, the table of four customers, its zip code column: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- classification, classes, supervised learning in full: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- row, sample, feature, label. the normal distribution (bell-shaped curve). the table of shop baskets, one row per basket: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- the diapers and beer story, a pattern that is not a cause: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- exploratory data analysis (EDA), accuracy: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- clustering continued: choosing the number of clusters, spam with and without labels, dimensionality reduction: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- which columns are amounts and which are only names: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- putting features on comparable scales: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/

## What problem this solves. Figure `rows`
- a shop: thousands of customer rows. no column says what kind of customer each one is, or how many kinds there are. shop wants to know its kinds of customer
- **unsupervised learning**: learning from rows with no answer column. each row has features, no label. no answer to learn to give, so the method looks for structure in the rows themselves
- one of three kinds of learning (link). supervised: every row carries its answer
- question for the reader, before `rows`: how many groups do the fourteen customers form?
- `rows`: fourteen customers, one dot each, placed by visits a month (across) and money spent a month (up). no labels
- **clustering**: sorting rows into groups so that the rows in each group are alike. **cluster**: one such group. the most common unsupervised task
- examples: a shop groups customers by how they buy. a hospital groups patients with similar test results. a news site groups stories about the same event
- a second common task: rules about items often bought together, such as milk and bread (later in this post)

## Close inside a cluster, far between clusters. Figure `aim`
- `aim`: the same fourteen customers in three clusters, of 5, 5 and 4. line with end ticks = a distance. short between two rows of one cluster, long between rows of two clusters
- **intra-cluster distance**: between two rows of the same cluster. "intra" = within
- **inter-cluster distance**: between rows of different clusters. "inter" = between
- aim of clustering: intra-cluster distances small, inter-cluster distances large
- the aim is general. each clustering method turns it into its own exact rule
- the four customers of the kinds-of-learning post (link), split there by hand into low and big spenders: a clustering method finds groups of that sort, using all the features at once, across thousands of rows

## Clustering is not classification. Figure `known`
- in general: an unsupervised method is given $n$ rows $x_1, x_2, \dots, x_n$, no labels. $x_i$ = all the features of row $i$. $n$ = number of rows. output: structure in the rows. for clustering, a set of groups
- **classification**: the supervised task of putting each row into one of a set of known classes (link)
- `known`: two panels, rows in the same places. classification: triangles and squares, marked spam and not spam, classes named first. clustering: plain dots, two dashed outlines found after, a question mark in place of each name
- classes, such as spam and not spam: exist before training, every training row marked with one
- clustering method: not told that big spenders exist. does not name its groups. reports only which rows belong together

## Distance: how alike two rows are. Figures `distance`, `units`
- a method needs a number for how alike two rows are. usual number: the distance between them
- each row = a point, one coordinate for each feature. two rows alike when their points are close
- `distance`: customer A, 4 visits a month, spends 3 thousand rupees. customer B, 8 visits, 6 thousand. gaps 4 and 3 = two sides of a right triangle. straight line from A to B = 5
- **Euclidean distance**: this straight-line distance, from Pythagoras' theorem. on its own line:

$$
d(a, b) = \sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2}
$$

- $a$, $b$: two rows. $a_1$, $b_1$: their values for the first feature. $a_2$, $b_2$: for the second
- worked, for A and B:

$$
\begin{aligned}
d(A, B) &= \sqrt{(4 - 8)^2 + (3 - 6)^2} \\
&= \sqrt{16 + 9} = \sqrt{25} = 5
\end{aligned}
$$

- each extra feature: one more squared difference under the root. $p$ features:

$$
d(a, b) = \sqrt{\sum_{j=1}^{p} (a_j - b_j)^2}
$$

- $\sum$: work out the term after it for each $j$ from 1 to $p$, add the results. $a_j$, $b_j$: the two rows' values for feature $j$
- 50 features: a point in a space with 50 axes. cannot be drawn. distance computed by the same loop
- Java, in full. another post uses this method by its name:

```java
// Straight-line (Euclidean) distance between two rows.
// a[j] and b[j] are the two rows' values for feature j.
static double distance(double[] a, double[] b) {
  double sum = 0;
  for (int j = 0; j < a.length; j++) {
    double diff = a[j] - b[j];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}
```

- the formula needs two things of the data
- first: comparable scales. `units`: two bars, each drawn full width, split into the shares of the squared distance from A to B that come from each feature. shows shares, not sizes
  - spending in thousands: visits 16, spending 9, total 25. distance 5
  - spending in rupees: visits 16, spending 9,000,000, total 9,000,016. distance about 3,000.003
  - in rupees the spending gap is 3,000 against a visits gap of 4. spending alone decides the distance, though the customers are the same
  - so features usually put on comparable scales before distances are measured (link: feature scaling)
- second: every value measures an amount. zip code: written in digits, but the gap between two zip codes is not an amount of anything
  - zip code column of the customer table (links: kinds of learning, types of attribute): turn it into an amount, such as the distance from the customer's area to the shop, or leave it out

## A person reads the clusters. Figure `read`
- no labels, so no right answer to compare with. the method cannot show that its clusters are correct. the aim is its only guide
- a person looks at the rows in each cluster, decides what the cluster means, if anything, then names it
- `read`: tumour records in three clusters. a doctor reads and names them: cluster 1 benign (not cancer), cluster 2 malignant (cancer), cluster 3 benign. arrows = next step. then one of two outcomes
  - clusters 1 and 3 differ in no useful way: merge. two groups, benign and malignant
  - they differ usefully, such as two kinds of benign growth: keep all three, benign 1, malignant, benign 2
- the doctor uses knowledge the clustering did not have. the method reported three sets of rows, nothing about what they were
- keep, another post refers to it: role mining in identity and access management = clustering users by their permissions. ends with the same step: an administrator reviews and names the groups

## Hard and soft clustering. Figures `hardsoft`, `rules`
- **hard clustering**: each row in exactly one cluster
- **soft clustering**: each row has a share in every cluster. share = a number from 0 to 1, how strongly the row belongs there. a row's shares add up to 1
- example: five people. features such as years as a professional cricketer, years in elected office. A, B, C cricketers. D, E politicians. A has since gone into politics. B spent a short time in politics
- `hardsoft`: above, hard: A, B, C in cricket, D, E in politics. A has to go to one side, there looks the same as C. below, soft: one bar per person, cricket filled, politics outlined

| Person | Cricket | Politics |
| --- | --- | --- |
| A | 0.50 | 0.50 |
| B | 0.80 | 0.20 |
| C | 0.95 | 0.05 |
| D | 0.10 | 0.90 |
| E | 0.05 | 0.95 |

- (the figure already shows these numbers: no need to type the table)
- hard: A pushed to one side by some rule, such as first profession. hides what is known about A and B. the shares keep it: A even, B leans towards cricket, C, D, E each almost entirely in one
- helps when rows near a border are of interest. some uses never need one cluster per row: a customer 0.6 "bargain hunter" and 0.4 "brand loyal" can get offers aimed at both groups
- soft results usually come from methods built on probability. best known: **Gaussian mixture model**. gives each cluster a bell-shaped curve, the normal distribution (link: what ML is). a row's shares come from how well the row fits each cluster's curve. a cluster that holds more of the rows also counts for more
- the method gives the shares. a person chooses the rule that turns them into one cluster per row. can be done at any later time
- `rules`: the five people placed by their share in cricket, two rules
  - largest share: cut at 0.5. B, 0.80, goes to cricket. A, at 0.5, ties
  - cut-off 0.7: a row joins a cluster only with a share of 0.7 or more. two cuts, 0.3 and 0.7. A undecided
- largest share = the usual rule. a cut-off leaves the rows that reach it in no cluster undecided
- drawn with one line because there are only two clusters: then the largest share is the one above 0.5, and a politics share of 0.7 or more = a cricket share of 0.3 or less. with three or more clusters the largest share can be below 0.5
- a tie such as A's: can stay in both clusters if the use allows. otherwise a fixed rule, such as the first of the tied clusters. nobody can settle a million ties by hand
- the even split itself is worth keeping: says A lies on the border
- millions of rows, hard or soft? comes from the question, and from what EDA (link), the look at the data before training, shows
  - soft: groups expected to overlap, or the share itself is useful
  - hard: the use needs one group per row, such as sending each customer one version of a catalogue
  - a soft result can be made hard afterwards, with a rule for ties. a hard result does not give the shares back
  - trying both, comparing scores and meaning: normal practice
- most clustering methods in this subject: hard

## How many clusters. Figures `groups`, `brain`
- same rows, different numbers of clusters. more than one answer can be right
- `groups`: twelve customers on a line by money spent a month, split three times. two: low, big. three: low, medium, big. four: low, medium, big, top. each a correct segmentation (segmentation = dividing customers into groups)
- the fourteen customers too: three groups by visits and spending together. by spending alone, two: the four big spenders and the rest
- which split: depends on what the shop will do with it. who gets a premium catalogue: two groups enough. a different offer for each kind of shopper: more
- `brain`: a coarse map, five regions: frontal, parietal, temporal, occipital, cerebellum. each divides into parts. frontal lobe alone: five or six. about 50 parts in all. drawing shows only a few parts of the others
- brain measurements grouped into five regions or into fifty parts: both correct. five: a question about the brain as a whole. fifty: a detailed study of each region
- so the number is chosen from the question asked. the data alone does not settle it
- **k-means**: a clustering method that needs the number before it starts. the k = the number of clusters, written $K$ from here on. many methods need it beforehand
- **hierarchical clustering**: builds groups inside groups, like the brain's regions and their parts. one run gives an answer at every level. a person picks the level afterwards. hard: at each level, each row is in one group
- choosing the number well: one of the hard problems of unsupervised learning (link: choosing a clustering)

## Scoring a clustering: the sum of squared errors. Figures `sse`, `elbow`
- supervised model: scored against known labels. accuracy = share of rows it got right (link). clustering has no labels, so no accuracy. scored from its distances instead: each row should be close to the rest of its own cluster
- **centroid**: the centre of a cluster. for each feature, the average of that feature over the cluster's rows. usually not one of the rows
- worked: three customers at (1, 2), (3, 1), (2, 3), same units as A and B. centroid (2, 2):

$$
\begin{aligned}
\text{visits:}\quad & (1 + 3 + 2) / 3 = 2 \\
\text{spent:}\quad & (2 + 1 + 3) / 3 = 2
\end{aligned}
$$

- in general, centroid of cluster $k$:

$$
\mu_k = \frac{1}{|C_k|} \sum_{x \in C_k} x
$$

- $\mu_k$: "mu k", Greek letter mu, the usual symbol for an average. $C_k$: the set of rows in cluster $k$. $|C_k|$: how many rows it has. $x \in C_k$: each row $x$ in cluster $k$. rows added feature by feature
- **sum of squared errors (SSE)**: the squared distance from every row to the centroid of its own cluster, all added up:

$$
\text{SSE} = \sum_{k=1}^{K} \sum_{x \in C_k} d(x, \mu_k)^2
$$

- $K$: number of clusters. $d(x, \mu_k)$: Euclidean distance from row $x$ to its centroid. inner sum: the rows of one cluster. outer sum: the clusters
- squaring removes the square root: each term = a sum of squared differences, feature by feature
- "error" = the gap between a row and its centroid, which stands for the whole cluster. small SSE = tight clusters
- question for the reader, before `sse`: two clusterings of the same six customers, which has the smaller SSE?
- `sse`: six customers (1, 2), (3, 1), (2, 3), (8, 7), (10, 8), (9, 9). cross = centroid. dashed line = customer to its own centroid

| Clustering | Cluster | Centroid | Squared distances | Sum |
| --- | --- | --- | --- | --- |
| tight | (1, 2), (3, 1), (2, 3) | (2, 2) | 1, 2, 1 | 4 |
| tight | (8, 7), (10, 8), (9, 9) | (9, 8) | 2, 1, 1 | 4 |
| mixed | (1, 2), (8, 7), (9, 9) | (6, 6) | 41, 5, 18 | 64 |
| mixed | (3, 1), (2, 3), (10, 8) | (5, 4) | 13, 10, 41 | 64 |

- tight SSE: 4 + 4 = 8. mixed SSE: 64 + 64 = 128. (table for the writer. if typed, keep it to three columns or fewer)
- one term in full: (1, 2) to (6, 6): $(1 - 6)^2 + (2 - 6)^2 = 25 + 16 = 41$
- both have two clusters, so the two SSEs can be compared
- SSE can be worked out for the result of any hard clustering method. so it compares two methods too, on the same data, with the same scales and the same number of clusters. smaller SSE = tighter clusters
- limit: the lowest SSE that can be reached falls as clusters are added. splitting a cluster never raises the SSE. one row per cluster: 0
- `elbow`: lowest SSE of the six customers for each number of clusters. ring at two

| Clusters | Lowest SSE |
| --- | --- |
| 1 | 135.5 |
| 2 | 8 |
| 3 | 5 |
| 4 | 2 |
| 5 | 1 |
| 6 | 0 |

- (the figure already shows this table: no need to type it)
- one cluster: all six around the centroid (5.5, 5)
- six clusters of one customer: SSE 0, tells the shop nothing. so the SSE compares clusterings only at the same number of clusters. its lowest value cannot be used on its own to pick the number
- **elbow**: the bend in the curve, after which the SSE falls only slowly. here at two: second cluster takes it from 135.5 to 8, third only from 8 to 5. looking for it = a common way to choose the number. real data does not always show a clear bend
- other names: within-cluster sum of squares. scikit-learn, a widely used Python library for machine learning, reports it for k-means as "inertia"
- k-means looks for the clusters with the smallest SSE for a given $K$. deeper: one run is not certain to find the smallest
- SSE looks only inside clusters. other measures, such as the silhouette score, also use the distances between clusters. taught later in this subject

## Association rules: items bought together. Figures `baskets`, `relate`
- **association rule**: "people who buy X tend to buy Y". X can hold more than one item: "people who buy milk and bread tend to buy cheese"
- uses: "customers who bought this item also bought" lists in online shops. supermarkets deciding which products to place near each other
- found in a table with one row per basket, one column per item (link: what ML is)
- question for the reader, before `baskets`: of the baskets with milk, how many also hold eggs? of those with eggs, how many also hold milk?
- `baskets`: five baskets, one row each, filled cell = bought

| Basket | Items |
| --- | --- |
| 1 | milk, eggs, bread, cheese |
| 2 | milk, eggs |
| 3 | milk, bread, cheese |
| 4 | milk, eggs, tea |
| 5 | bread, tea |

- (the figure already shows this: no need to type it)
- **confidence** of a rule: of the baskets that hold X, the share that also hold Y (keep this meaning word for word, another post quotes it)
- **support** of a rule: the share of all baskets that hold X and Y together
- "milk, then eggs": confidence 3 of 4, support 3 of 5. "eggs, then milk": confidence 3 of 3, support 3 of 5. so a rule has a direction. the support is the same both ways
- "milk and bread, then cheese": confidence 2 of 2 (baskets 1 and 3), support 2 of 5
- "then" = also in the basket, not bought later
- a rule counts what happened together. does not show a cause (link: diapers story)
- `relate`: one kind of table, customers as rows, items as columns, read in two directions. clustering groups its rows. association relates its columns
- clustering output: groups of customers. association output: rules about products, nothing about which customers are alike
- this subject does not teach the methods that find association rules

## Uses and methods
- clustering and association rules used for:
  - customer segmentation, targeted marketing
  - recommendation: from the purchases of similar customers, or from association rules
  - organising content, such as news stories about one event
  - spam filtering: mail with no labels can still be grouped (link: choosing a clustering, spam with and without labels)
- three clustering methods taught in this subject. type this table:

| Method | Hard or soft | Number of clusters |
| --- | --- | --- |
| k-means | hard | chosen before |
| Hierarchical clustering | hard | level picked afterwards |
| Expectation maximization | soft | chosen before |

- expectation maximization: the procedure usually used to fit a Gaussian mixture model. number chosen before, for the usual Gaussian mixture model
- **dimensionality reduction**: turns many features into a few (link: choosing a clustering). two such methods: principal component analysis (PCA), t-SNE. this subject does not teach how they work
- t-SNE plot: draws rows with many features as points on a flat picture, so groups can be seen by eye. common in EDA
  - deeper: it mainly keeps close rows close. the size of the gaps between groups in the picture is not a reliable distance

## Symbols (two columns: the symbol, then how to say it and what it means)

| symbol | how to say it, and what it means |
| --- | --- |
| $x_i$ | "x i": all the features of row i |
| $n$ | "n": the number of rows |
| $a_j$ | "a j": row a's value for feature j |
| $p$ | "p": the number of features |
| $d(a, b)$ | "d of a, b": the Euclidean distance between rows a and b |
| $K$ | "capital K": the number of clusters |
| $C_k$ | "C k": the set of rows in cluster k |
| $\mu_k$ | "mu k": the centroid of cluster k |

- small $k$ = one cluster, any of 1 to $K$

## To remember
- unsupervised learning: rows with no label. clustering sorts them into groups nobody defined in advance
- Euclidean distance: square the gap in each feature, add, take the square root. needs comparable scales, and values that are amounts
- aim: small intra-cluster, large inter-cluster distances
- the method finds the groups. a person reads, names, merges or keeps them
- hard: one cluster per row. soft: shares that add up to 1, made hard by the largest share or a cut-off
- right number of clusters depends on the question. several can be right
- SSE: squared distances from rows to their own centroids, added. at the same number of clusters, smaller = tighter. its lowest value falls as clusters are added
- association rule: has a direction. shows a pattern, not a cause

## Test yourself
1. customer P: 2 visits a month, spends 1 thousand. customer Q: 8 visits, 9 thousand. distance? -> gaps 6 and 8. squares 36 and 64, sum 100. $\sqrt{100} = 10$
2. a shop wants to know which products to place next to each other. clustering or association? -> association. about items bought together, not which customers are alike
3. soft clustering: a customer 0.45 in "bargain hunters", 0.55 in "brand loyal". where does the largest-share rule put the customer, what else does the result say? -> brand loyal. near-even split: customer close to the border, offers aimed at either group could suit
4. one cluster holds (0, 0), (2, 0), (1, 3). centroid and SSE? then sketch the rows, the centroid as a cross, the lines whose squared lengths make up the SSE -> centroid $((0 + 2 + 1) / 3, (0 + 0 + 3) / 3) = (1, 1)$. squared distances 2, 2, 4. SSE 8. cross inside the triangle of the three rows, line to (1, 3) the longest
5. one clustering: 3 clusters, SSE 40. another of the same data: 6 clusters, SSE 25. which is better? -> the two numbers cannot say. more clusters lower the SSE that can be reached, so the lower SSE may come only from the extra clusters. compare at the same number of clusters. choose the number from how the SSE falls and from what the clusters mean
6. someone says a clustering is "92 percent accurate" (accuracy: link, when the data is wrong). what to ask? -> what it was compared with. accuracy needs known answers, a clustering has none of its own. either some labels existed after all and the clusters were matched against them, or the number measures something else
