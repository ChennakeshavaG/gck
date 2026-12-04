---
title: "[Draft] Unsupervised learning: clustering"
date: 2026-10-24
description: "Clustering sorts rows that have no answer column into groups whose rows are close together. A person still decides what the groups mean and how many are useful, and the sum of squared errors measures how tight they are."
---

A shop has thousands of customer rows, and no column says what kind of customer each one is or how many kinds there are. **Unsupervised learning** is learning from data like this, with no answer column. Each row has its features and no label, so there is no answer for a model to learn to give, and the method looks for structure in the rows themselves. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) sets it beside supervised learning, in which every row carries its answer, and reinforcement learning.

Here are fourteen customers, placed by how often they visit and how much they spend. Before reading on, decide how many groups they form.

```figure
rows
Fourteen customers, one dot each, with no label: nothing says what kind of customer any of them is.
```

The most common unsupervised task is **clustering**: sorting the rows into groups, called **clusters**, so that the rows in each group are alike. A shop groups its customers by how they buy, a hospital groups patients with similar test results, and a news site groups stories about the same event. A second common task is finding rules about items often bought together, such as milk and bread.

## Close inside a cluster, far between clusters

```figure
aim
The fourteen customers sorted into three clusters. A line with end ticks measures a distance: short between two rows of one cluster, long between rows of two clusters.
```

The distance between two rows of the same cluster is the **intra-cluster distance** ("intra" means within), and the distance between rows of different clusters is the **inter-cluster distance** ("inter" means between). The aim of clustering is to keep intra-cluster distances small and inter-cluster distances large. Every clustering method works towards this aim, and each one turns it into its own exact rule.

The customer table of [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) has no label column, since no column says what kind of customer each one is, so grouping its four customers is a task for unsupervised learning. A clustering method finds groups like the two spending groups found there, using all the features at once and across thousands of rows.

## Clustering is not classification

In general terms, an unsupervised method is given $n$ rows $x_1, x_2, \dots, x_n$ with no labels, where $x_i$ stands for all the features of row $i$ and $n$ is the number of rows, and it outputs structure hidden in them. For clustering, the structure is a set of groups.

```figure
known
Classification starts from named classes, and every training row is marked with one. Clustering starts from unmarked rows, and the groups come out of the learning with no names.
```

**Classification** is the supervised task of putting each row into one of a set of known categories ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). Its classes, such as "spam" and "not spam", exist before training. A clustering method is not told that big spenders exist, and it does not name the groups it finds: it reports only which rows belong together.

## Distance: how alike two rows are

A clustering method needs a number for how alike two rows are, and the usual number is the distance between them. Each row is a point with one coordinate for each feature, and two rows are alike when their points are close.

```figure
distance
Customer A visits 4 times a month and spends 3 thousand rupees; B visits 8 times and spends 6 thousand. The gaps, 4 and 3, are two sides of a right triangle, so the straight line from A to B is 5 long.
```

This straight-line distance, found with Pythagoras' theorem, is called the **Euclidean distance**:

$$
d(a, b) = \sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2}
$$

Here $a$ and $b$ are two rows, $a_1$ and $b_1$ are their values for the first feature, and $a_2$ and $b_2$ for the second. For A and B:

$$
\begin{aligned}
d(A, B) &= \sqrt{(4 - 8)^2 + (3 - 6)^2} \\
&= \sqrt{16 + 9} = \sqrt{25} = 5
\end{aligned}
$$

Each extra feature adds one more squared difference under the root. For rows with $p$ features:

$$
d(a, b) = \sqrt{\sum_{j=1}^{p} (a_j - b_j)^2}
$$

The sign $\sum$ means: work out the term after it for each $j$ from 1 to $p$, and add up the results; $a_j$ and $b_j$ are the two rows' values for feature $j$. A row with 50 features is a point in a space with 50 axes, which nobody can draw, but the distance in it is computed by the same loop, whatever the number of features:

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

The formula needs two things of the data. The first is comparable units.

```figure
units
Each bar is drawn full width and split into the shares of the squared distance from A to B that come from each feature, so it shows shares, not sizes. With spending in thousands, visits give 16 of the 25. In plain rupees, spending gives 9,000,000 of 9,000,016.
```

Spending is written in thousands so that both gaps are small numbers. In plain rupees the spending gap is 3,000 against a visits gap of 4, and spending alone decides the distance, so features are usually put on comparable scales before distances are measured.

The second is that every value measures an amount. A zip code is written in digits, but the gap between two zip codes is not an amount of anything. The zip code column of [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) would have to be turned into an amount, such as the distance from the customer's area to the shop, or left out.

## A person reads the clusters

The aim is the only guide a clustering method has: with no labels there is no right answer to compare with, so the method cannot show that its clusters are correct. A person looks at the rows in each cluster, decides what, if anything, the cluster means, and only then gives it a name.

```figure
read
Tumour records in three clusters. Each arrow leads to the next step: a doctor reads each cluster and names it, then either merges the two benign clusters or keeps all three.
```

The doctor uses knowledge that the clustering did not have. If clusters 1 and 3 differ in no useful way, they are merged, leaving two groups, benign and malignant. If they differ usefully, for example as two kinds of benign growth, all three are kept, each with its own name. The method could do neither: it reported three sets of rows and nothing about what they were.

Role mining in identity and access management is clustering of users by their permissions, and it ends with the same step: an administrator reviews and names the groups.

## Hard and soft clustering

So far each row has gone into exactly one cluster. This is **hard clustering**. In **soft clustering**, each row gets a share in every cluster: a number from 0 to 1 that says how strongly the row belongs there, and a row's shares add up to 1. Five people show the difference, described by features such as years as a professional cricketer and years in elected office. A, B and C are cricketers and D and E are politicians, but A has since gone into politics, and B spent a short time in politics.

```figure
hardsoft
Above, a hard clustering into two: A, both cricketer and politician, has to go to one side, where A looks the same as C. Below, a soft clustering: each bar is one person's shares, cricket filled and politics outlined. The shares are made up for the example.
```

A hard clustering pushes A to one side by some rule, such as first profession, and so hides what is known about A and B. The shares keep it: A's are even, B leans towards cricket, and C, D and E each sit almost entirely in one cluster. That helps whenever the rows near a border are of interest, and some uses never need one cluster per row: a customer who is 0.6 "bargain hunter" and 0.4 "brand loyal" can get offers aimed at both groups.

Soft results usually come from methods built on probability. The best known, the **Gaussian mixture model**, gives each cluster a bell-shaped curve (the normal distribution described in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)) and works out a row's shares from how well the row fits each cluster's curve.

The method gives the shares, and a person chooses the rule that turns them into one cluster per row, at any time.

```figure
rules
The five people placed by their share in cricket, under two rules. The largest-share rule cuts at 0.5, where A ties. A cut-off of 0.7 leaves A undecided.
```

The usual rule takes the largest share, so B, with 0.8 in cricket, goes to cricket. A cut-off, such as "a row joins a cluster only with a share of 0.7 or more", leaves the rows that reach it nowhere undecided. A tie like A's can stay in both clusters if the use allows it; otherwise a fixed rule breaks it, such as taking the first of the tied clusters, since nobody can settle a million ties by hand. Either way the even split is worth keeping: it says that A lies on the border. The cuts in the figure work only because there are two clusters. Then the largest share is the one above 0.5, and a politics share of 0.7 or more is a cricket share of 0.3 or less, which is why the cut-off strip has two cuts.

With millions of rows, the choice between hard and soft comes from the question and from what [exploratory data analysis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), the look at the data before training, shows about the data. Soft clustering suits groups that are expected to overlap, and uses where the share itself is useful. Hard clustering suits uses that need one group per row, such as sending each customer one version of a catalogue. A soft result can always be made hard afterwards, so a soft method loses no information, and trying both and comparing their scores and their meaning is normal practice. Most clustering methods in this subject are hard.

## How many clusters

```figure
groups
Twelve customers, placed by how much they spend in a month, split into two, three and four groups. Each split is a correct segmentation.
```

The same rows can be split into different numbers of clusters, and more than one answer can be right. Split by spending alone, the fourteen customers would form two groups, big spenders and the rest. The split to use depends on what the retailer will do with it. Two groups are enough to decide who gets a premium catalogue, while a different offer for each kind of shopper needs more.

```figure
brain
A coarse map of the brain has five regions, and each region divides into parts: the frontal lobe alone has five or six. The drawing shows only a few parts of the others.
```

Grouping brain measurements into the five regions and into fifty smaller ones are both correct: five suit a question about the brain as a whole, and fifty a detailed study of each region. So the number of clusters is chosen from the question being asked, and the data alone does not settle it.

Many methods need the number before they start. **k-means** is one: the k in its name is the number of clusters, written $K$ from here on. **Hierarchical clustering** builds groups inside groups, like the brain's regions and their parts, so one run gives an answer at every level, and a person picks the level afterwards. It is hard clustering: at each level, each row is in one group. Choosing the number well is one of the hard problems of unsupervised learning, and [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) continues with it.

## Scoring a clustering: the sum of squared errors

A supervised model is scored against the known labels: accuracy, for example, is the share of rows it got right. A clustering has no labels, so accuracy cannot be computed for it, and it is scored from its distances instead, starting from the aim: each row should be close to the rest of its own cluster.

The **centroid** of a cluster is its centre: the point whose value for each feature is the average of that feature over the rows of the cluster. It is usually not one of the rows. For three customers at (1, 2), (3, 1) and (2, 3), in the units of A and B:

$$
\begin{aligned}
\text{visits:}\quad & (1 + 3 + 2) / 3 = 2 \\
\text{spent:}\quad & (2 + 1 + 3) / 3 = 2
\end{aligned}
$$

So the centroid is (2, 2). In general, the centroid of cluster $k$ is

$$
\mu_k = \frac{1}{|C_k|} \sum_{x \in C_k} x
$$

where $C_k$ is the set of rows in cluster $k$, $|C_k|$ is the number of rows in it, and $x \in C_k$ means "each row $x$ in cluster $k$". $\mu_k$ (the Greek letter mu, the usual symbol for an average) is the centroid, and the rows are added feature by feature.

The **sum of squared errors** (SSE) adds up the squared distance from every row to the centroid of its own cluster:

$$
\text{SSE} = \sum_{k=1}^{K} \sum_{x \in C_k} d(x, \mu_k)^2
$$

$K$ is the number of clusters, and $d(x, \mu_k)$ is the Euclidean distance from row $x$ to its centroid. Squaring removes the square root, so each term is a sum of squared differences, feature by feature; the inner sum adds the terms of one cluster, and the outer sum adds the clusters. The "error" is the gap between a row and its centroid, which stands for the whole cluster, so a small SSE means tight clusters.

Here are two clusterings of the same six customers. Guess which has the smaller SSE before reading the numbers.

```figure
sse
Each cross is a centroid, and each dashed line joins a customer to the centroid of its own cluster. The squared lengths of the dashed lines add up to 8 for the tight clustering and to 128 for the mixed one.
```

In the mixed clustering the squared distances are 41, 5 and 18 around the centroid (6, 6), and 13, 10 and 41 around (5, 4). Both clusterings have two clusters, so their SSEs can be compared. The SSE can be worked out for the result of any method, so it also compares two methods run on the same data with the same number of clusters: the smaller SSE belongs to the tighter clusters.

The SSE has one important limit: the lowest SSE that can be reached falls as clusters are added. Splitting a cluster never raises it, and with one row per cluster it reaches 0.

```figure
elbow
The lowest SSE of the six customers for each number of clusters. With one cluster, all six around the centroid (5.5, 5), it is 135.5; with two it is 8, and with six it is 0. The bend after which it falls only slowly, here at two, is called the elbow.
```

Six clusters of one customer each have an SSE of 0 and tell the retailer nothing, so the SSE compares clusterings only at the same number of clusters and cannot choose that number on its own. Its curve helps all the same: a second cluster takes the lowest SSE from 135.5 to 8, a third only from 8 to 5, and looking for this elbow is a common way to choose the number.

The SSE is also called the within-cluster sum of squares, and scikit-learn, a widely used Python library for machine learning, reports it for k-means as "inertia". For a given $K$, k-means looks for the clusters with the smallest SSE. The SSE looks only inside clusters; other measures, such as the silhouette score, also use the distances between clusters, and come later in this subject.

## Association rules: items bought together

An **association rule** is a rule of the form "people who buy X tend to buy Y", and the X side can hold more than one item: "people who buy milk and bread tend to buy cheese". Online shops use such rules for their "customers who bought this item also bought" lists, and supermarkets use them to decide which products to place near each other.

The rules are found in a table with one row per shopping basket and one column per item: the transaction table of [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). In the five baskets below, count how many baskets with milk also hold eggs, and how many with eggs also hold milk.

```figure
baskets
Five baskets, one row each; a filled cell is an item bought. Three of the four baskets with milk hold eggs, and all three baskets with eggs hold milk.
```

Of the baskets that hold X, the share that also hold Y is the rule's **confidence**, and the share of all baskets that hold X and Y together is its **support**. "Milk, then eggs" has a confidence of 3 of 4, and "eggs, then milk" 3 of 3, so a rule has a direction; both have a support of 3 of 5. The two baskets with both milk and bread also hold cheese, so "milk and bread, then cheese" has a confidence of 2 of 2 and a support of 2 of 5. A rule only counts what happened together and does not show a cause, as the diapers story in [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) shows.

```figure
relate
One kind of table, read in two directions. Clustering groups its rows; association relates its columns.
```

Clustering relates rows, and its output is groups of customers. Association relates items, and its output is rules about products, which say nothing about which customers are alike. This subject does not teach the methods that find association rules.

## Uses and methods

Clustering and association rules are used for customer segmentation and targeted marketing, for recommendation (from the purchases of similar customers, or from association rules), for organising content such as news stories about one event, and for spam filtering, since mail with no labels can still be grouped. [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) shows spam handled both with labels and without them.

The three clustering methods taught in this subject are k-means, which is hard and needs $K$ beforehand; hierarchical clustering, which is also hard and gives groups inside groups, with a level picked afterwards; and expectation maximization, the procedure usually used to fit a Gaussian mixture model, which gives soft clustering.

Dimensionality reduction turns many features into a few ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)); principal component analysis (PCA) and t-SNE are two such methods, and this subject does not teach how they work. A t-SNE plot draws rows with many features as points on a flat picture, so that groups can be seen by eye, and it is a common way to look at data during exploratory data analysis.

## What to remember

- Unsupervised learning works on rows with no label; clustering sorts them into groups that nobody defined in advance.
- The Euclidean distance squares the gap in each feature, adds the squares and takes the square root. It needs comparable scales, and values that are amounts.
- The aim: small intra-cluster and large inter-cluster distances.
- The method finds the groups; a person reads, names, merges or keeps them.
- Hard clustering puts each row in one cluster. Soft clustering gives each row shares that add up to 1, made hard by the largest share or a cut-off.
- The right number of clusters depends on the question, and several can be right.
- The SSE adds the squared distances from rows to their centroids (the averages of their clusters), and smaller is tighter. Its lowest value falls as clusters are added, so it compares clusterings only at the same number of clusters.
- An association rule has a direction, and it shows a pattern, not a cause.

## Test yourself

1. Customer P visits 2 times a month and spends 1 thousand. Customer Q visits 8 times and spends 9 thousand. What is the distance between them?
2. A shop wants to know which products to place next to each other on its shelves. Is that clustering or association?
3. A soft clustering gives a customer 0.45 in "bargain hunters" and 0.55 in "brand loyal". Where does the largest-share rule put the customer, and what else does the result say?
4. Find the centroid and the SSE of a single cluster holding the rows (0, 0), (2, 0) and (1, 3). Then sketch the three rows, the centroid as a cross, and the lines whose squared lengths make up the SSE.
5. One clustering of a data set has 3 clusters and an SSE of 40. Another clustering of the same data has 6 clusters and an SSE of 25. Which is better?
6. Someone says a clustering is "92 percent accurate" (accuracy is explained in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). What would you ask?

> **Answers.**
>
> 1. The gaps are 6 and 8. The squares are 36 and 64, their sum is 100, and the distance is $\sqrt{100} = 10$.
> 2. Association. The question is about items that are bought together, not about which customers are alike.
> 3. In "brand loyal", where its share is larger. The near-even split also says that the customer sits close to the border between the groups, so offers aimed at either group could suit them.
> 4. The centroid is $((0 + 2 + 1) / 3, (0 + 0 + 3) / 3) = (1, 1)$. The squared distances to it are 2, 2 and 4, so the SSE is 8. In the sketch the cross sits inside the triangle the three rows make, and the line to (1, 3) is the longest.
> 5. The two numbers cannot say. Adding clusters lowers the SSE that can be reached, so the second clustering's lower SSE may come only from its extra clusters. Compare clusterings with the same number of clusters, and choose the number from how the SSE falls and from what the clusters mean.
> 6. Ask what the clustering was compared with. Accuracy needs known answers, and a clustering has none. Either some labels existed after all and the clusters were matched against them, or the number measures something else.

## Figures

```html figure=rows
<svg viewBox="0 0 300 172" role="img" aria-label="Fourteen dots on a plot of money spent a month against visits a month, with no labels. Five sit low on the left, five low on the right, and four high in the middle.">
  <style>.rows-dot { fill: var(--muted); }</style>
  <path class="fig-line" d="M28 12 V150 H292"/>
  <text class="fig-note" x="34" y="14">spent a month</text>
  <text class="fig-note" x="292" y="166" text-anchor="end">visits a month</text>
  <g class="rows-dot" data-count="14">
    <circle cx="62" cy="108" r="4" data-item=""/>
    <circle cx="76" cy="116" r="4" data-item=""/>
    <circle cx="70" cy="94" r="4" data-item=""/>
    <circle cx="88" cy="102" r="4" data-item=""/>
    <circle cx="90" cy="116" r="4" data-item=""/>
    <circle cx="232" cy="96" r="4" data-item=""/>
    <circle cx="248" cy="108" r="4" data-item=""/>
    <circle cx="258" cy="92" r="4" data-item=""/>
    <circle cx="244" cy="86" r="4" data-item=""/>
    <circle cx="260" cy="108" r="4" data-item=""/>
    <circle cx="150" cy="42" r="4" data-item=""/>
    <circle cx="168" cy="32" r="4" data-item=""/>
    <circle cx="164" cy="52" r="4" data-item=""/>
    <circle cx="180" cy="44" r="4" data-item=""/>
  </g>
</svg>
```

```html figure=known
<svg viewBox="0 0 300 150" role="img" aria-label="Two panels with rows in the same places. Classification: the rows are triangles and squares, marked with the classes spam and not spam, which were named first. Clustering: the rows are plain dots, and two dashed outlines show groups found after learning, each with a question mark for a name.">
  <style>.known-mark { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">classification</text>
  <path class="known-mark" d="M36 55 L41.5 64.5 L30.5 64.5 Z"/>
  <path class="known-mark" d="M54 53 L59.5 62.5 L48.5 62.5 Z"/>
  <path class="known-mark" d="M44 69 L49.5 78.5 L38.5 78.5 Z"/>
  <rect class="known-mark" x="93.5" y="93.5" width="9" height="9"/>
  <rect class="known-mark" x="111.5" y="95.5" width="9" height="9"/>
  <rect class="known-mark" x="101.5" y="109.5" width="9" height="9"/>
  <text class="fig-note" x="66" y="70">spam</text>
  <text class="fig-note" x="86" y="108" text-anchor="end">not spam</text>
  <text class="fig-note" x="8" y="142">classes named first</text>
  <text class="fig-text" x="156" y="16">clustering</text>
  <circle class="known-mark" cx="184" cy="60" r="4"/>
  <circle class="known-mark" cx="202" cy="58" r="4"/>
  <circle class="known-mark" cx="192" cy="74" r="4"/>
  <circle class="known-mark" cx="246" cy="98" r="4"/>
  <circle class="known-mark" cx="264" cy="100" r="4"/>
  <circle class="known-mark" cx="254" cy="114" r="4"/>
  <ellipse class="fig-line fig-focus" stroke-dasharray="3 3" cx="193" cy="66" rx="20" ry="18"/>
  <ellipse class="fig-line fig-focus" stroke-dasharray="3 3" cx="255" cy="106" rx="20" ry="18"/>
  <text class="fig-text" x="220" y="70">?</text>
  <text class="fig-text" x="228" y="108" text-anchor="end">?</text>
  <text class="fig-note" x="156" y="142">groups found after</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 300 194" role="img" aria-label="Customer A at 4 visits and 3 thousand spent, customer B at 8 visits and 6 thousand spent. A dashed right angle between them has sides 4 and 3, and the straight line from A to B, the distance, is 5.">
  <style>.distance-point { fill: var(--fg); }</style>
  <path class="fig-line" d="M36 20 V172 H288"/>
  <text class="fig-note" x="42" y="16">spent a month, thousands</text>
  <text class="fig-note" x="288" y="188" text-anchor="end">visits a month</text>
  <path class="fig-line" d="M124 106 H212 V40" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M124 106 L212 40"/>
  <circle class="distance-point" cx="124" cy="106" r="4"/>
  <circle class="distance-point" cx="212" cy="40" r="4"/>
  <text class="fig-text" x="116" y="110" text-anchor="end">A (4, 3)</text>
  <text class="fig-text" x="220" y="44">B (8, 6)</text>
  <text class="fig-note" x="168" y="122" text-anchor="middle">4</text>
  <text class="fig-note" x="220" y="77">3</text>
  <text class="fig-text" x="160" y="67" text-anchor="end">5</text>
</svg>
```

```html figure=units
<svg viewBox="0 0 300 154" role="img" aria-label="Two bars, each drawn full width to show shares of the squared distance between A and B. With spending in thousands, visits give 16 and spending 9 of the 25. With spending in rupees, spending gives 9,000,000 and the visits part, 16, is too thin to see.">
  <style>.units-visits { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">spending in thousands</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">distance 5</text>
  <rect class="units-visits" x="8" y="22" width="181.76" height="16"/>
  <rect class="fig-line fig-focus" x="189.76" y="22" width="102.24" height="16"/>
  <text class="fig-note" x="98.88" y="54" text-anchor="middle">visits 16</text>
  <text class="fig-text" x="240.88" y="54" text-anchor="middle">spending 9</text>
  <text class="fig-text" x="8" y="88">spending in rupees</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">distance 3,000.003</text>
  <rect class="fig-line fig-focus" x="8" y="96" width="284" height="16"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">spending 9,000,000</text>
  <text class="fig-note" x="8" y="146">visits 16, too thin to see</text>
</svg>
```

```html figure=aim
<svg viewBox="0 0 300 172" role="img" aria-label="The same fourteen dots, each cloud outlined as one of three clusters. A short line with end ticks between two dots of one cluster is marked inside: small. A long line with end ticks from the top cluster to the right one is marked between: large.">
  <style>.aim-dot { fill: var(--muted); }</style>
  <path class="fig-line" d="M28 12 V150 H292"/>
  <text class="fig-note" x="34" y="14">spent a month</text>
  <text class="fig-note" x="292" y="166" text-anchor="end">visits a month</text>
  <ellipse class="fig-line" cx="76" cy="105" rx="24" ry="21"/>
  <ellipse class="fig-line" cx="246" cy="97" rx="24" ry="21"/>
  <ellipse class="fig-line" cx="165" cy="42" rx="25" ry="20"/>
  <path class="fig-line fig-focus" d="M74.04 98.44 L85.96 111.56 M70.34 101.8 L77.74 95.08 M82.26 114.92 L89.66 108.2"/>
  <path class="fig-line fig-focus" d="M185.85 47.84 L238.15 82.16 M183.11 52.02 L188.6 43.66 M235.4 86.34 L240.89 77.98"/>
  <g class="aim-dot" data-count="14">
    <circle cx="62" cy="108" r="4" data-item=""/>
    <circle cx="76" cy="116" r="4" data-item=""/>
    <circle cx="70" cy="94" r="4" data-item=""/>
    <circle cx="88" cy="102" r="4" data-item=""/>
    <circle cx="90" cy="116" r="4" data-item=""/>
    <circle cx="232" cy="96" r="4" data-item=""/>
    <circle cx="248" cy="108" r="4" data-item=""/>
    <circle cx="258" cy="92" r="4" data-item=""/>
    <circle cx="244" cy="86" r="4" data-item=""/>
    <circle cx="260" cy="108" r="4" data-item=""/>
    <circle cx="150" cy="42" r="4" data-item=""/>
    <circle cx="168" cy="32" r="4" data-item=""/>
    <circle cx="164" cy="52" r="4" data-item=""/>
    <circle cx="180" cy="44" r="4" data-item=""/>
  </g>
  <text class="fig-text" x="76" y="139" text-anchor="middle">inside: small</text>
  <text class="fig-text" x="204" y="86" text-anchor="end">between: large</text>
</svg>
```

```html figure=read
<svg viewBox="0 0 300 202" role="img" aria-label="Three boxes, cluster 1, 2 and 3, each with an arrow down to the name a doctor gives it: benign, malignant, benign. Below, two outcomes. No useful difference between the benign clusters: merge, the two benign boxes joined by a line into one group beside malignant. A useful difference: keep all three, benign 1, malignant and benign 2.">
  <style>.fig-text.read-name { fill: var(--accent); }</style>
  <defs><marker id="read-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="90" height="30" rx="4"/>
  <text class="fig-note" x="53" y="27" text-anchor="middle">cluster 1</text>
  <path class="fig-line" d="M53 38 V52" marker-end="url(#read-arrow)"/>
  <text class="fig-text read-name" x="53" y="66" text-anchor="middle">benign</text>
  <rect class="fig-box" x="105" y="8" width="90" height="30" rx="4"/>
  <text class="fig-note" x="150" y="27" text-anchor="middle">cluster 2</text>
  <path class="fig-line" d="M150 38 V52" marker-end="url(#read-arrow)"/>
  <text class="fig-text read-name" x="150" y="66" text-anchor="middle">malignant</text>
  <rect class="fig-box" x="202" y="8" width="90" height="30" rx="4"/>
  <text class="fig-note" x="247" y="27" text-anchor="middle">cluster 3</text>
  <path class="fig-line" d="M247 38 V52" marker-end="url(#read-arrow)"/>
  <text class="fig-text read-name" x="247" y="66" text-anchor="middle">benign</text>
  <text class="fig-note" x="8" y="96">no useful difference: merge</text>
  <rect class="fig-box" x="8" y="104" width="90" height="24" rx="4"/>
  <text class="fig-note" x="53" y="120" text-anchor="middle">benign</text>
  <rect class="fig-box" x="105" y="104" width="90" height="24" rx="4"/>
  <text class="fig-note" x="150" y="120" text-anchor="middle">malignant</text>
  <rect class="fig-box" x="202" y="104" width="90" height="24" rx="4"/>
  <text class="fig-note" x="247" y="120" text-anchor="middle">benign</text>
  <path class="fig-line fig-focus" d="M53 128 V138 H247 V128"/>
  <text class="fig-note" x="8" y="162">a useful difference: keep all</text>
  <rect class="fig-box" x="8" y="170" width="90" height="24" rx="4"/>
  <text class="fig-note" x="53" y="186" text-anchor="middle">benign 1</text>
  <rect class="fig-box" x="105" y="170" width="90" height="24" rx="4"/>
  <text class="fig-note" x="150" y="186" text-anchor="middle">malignant</text>
  <rect class="fig-box" x="202" y="170" width="90" height="24" rx="4"/>
  <text class="fig-note" x="247" y="186" text-anchor="middle">benign 2</text>
</svg>
```

```html figure=hardsoft
<svg viewBox="0 0 300 248" role="img" aria-label="Hard: two boxes, cricket holding A, B and C, politics holding D and E; A is ringed. Soft: one bar per person split into a cricket share and a politics share: A 0.50 and 0.50, B 0.80 and 0.20, C 0.95 and 0.05, D 0.10 and 0.90, E 0.05 and 0.95. A's bar is outlined.">
  <style>.hardsoft-on { fill: var(--muted); } .hardsoft-off { fill: var(--bg); stroke: var(--muted); } .hardsoft-a { fill: var(--accent); } .fig-text.hardsoft-a { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">hard</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">each person on one side</text>
  <rect class="fig-box" x="8" y="24" width="136" height="36" rx="4"/>
  <rect class="fig-box" x="156" y="24" width="136" height="36" rx="4"/>
  <circle class="fig-line fig-focus" cx="40" cy="42" r="8"/>
  <circle class="hardsoft-a" cx="40" cy="42" r="4"/>
  <text class="fig-text hardsoft-a" x="52" y="46">A</text>
  <circle class="hardsoft-on" cx="76" cy="42" r="4"/>
  <text class="fig-text" x="84" y="46">B</text>
  <circle class="hardsoft-on" cx="112" cy="42" r="4"/>
  <text class="fig-text" x="120" y="46">C</text>
  <circle class="hardsoft-on" cx="196" cy="42" r="4"/>
  <text class="fig-text" x="204" y="46">D</text>
  <circle class="hardsoft-on" cx="244" cy="42" r="4"/>
  <text class="fig-text" x="252" y="46">E</text>
  <text class="fig-note" x="76" y="76" text-anchor="middle">cricket</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">politics</text>
  <text class="fig-text" x="8" y="104">soft</text>
  <text class="fig-note" x="292" y="104" text-anchor="end">a share in each, adding to 1</text>
  <text class="fig-note" x="200" y="120" text-anchor="middle">cricket</text>
  <text class="fig-note" x="258" y="120" text-anchor="middle">politics</text>
  <text class="fig-text hardsoft-a" x="8" y="139">A</text>
  <rect class="hardsoft-on" x="24" y="128" width="75" height="14" data-value="0.5" data-dim="w"/>
  <rect class="hardsoft-off" x="99" y="128" width="75" height="14" data-value="0.5" data-dim="w"/>
  <text class="fig-note" x="200" y="139" text-anchor="middle">0.50</text>
  <text class="fig-note" x="258" y="139" text-anchor="middle">0.50</text>
  <text class="fig-text" x="8" y="163">B</text>
  <rect class="hardsoft-on" x="24" y="152" width="120" height="14" data-value="0.8" data-dim="w"/>
  <rect class="hardsoft-off" x="144" y="152" width="30" height="14" data-value="0.2" data-dim="w"/>
  <text class="fig-note" x="200" y="163" text-anchor="middle">0.80</text>
  <text class="fig-note" x="258" y="163" text-anchor="middle">0.20</text>
  <text class="fig-text" x="8" y="187">C</text>
  <rect class="hardsoft-on" x="24" y="176" width="142.5" height="14" data-value="0.95" data-dim="w"/>
  <rect class="hardsoft-off" x="166.5" y="176" width="7.5" height="14" data-value="0.05" data-dim="w"/>
  <text class="fig-note" x="200" y="187" text-anchor="middle">0.95</text>
  <text class="fig-note" x="258" y="187" text-anchor="middle">0.05</text>
  <text class="fig-text" x="8" y="211">D</text>
  <rect class="hardsoft-on" x="24" y="200" width="15" height="14" data-value="0.1" data-dim="w"/>
  <rect class="hardsoft-off" x="39" y="200" width="135" height="14" data-value="0.9" data-dim="w"/>
  <text class="fig-note" x="200" y="211" text-anchor="middle">0.10</text>
  <text class="fig-note" x="258" y="211" text-anchor="middle">0.90</text>
  <text class="fig-text" x="8" y="235">E</text>
  <rect class="hardsoft-on" x="24" y="224" width="7.5" height="14" data-value="0.05" data-dim="w"/>
  <rect class="hardsoft-off" x="31.5" y="224" width="142.5" height="14" data-value="0.95" data-dim="w"/>
  <text class="fig-note" x="200" y="235" text-anchor="middle">0.05</text>
  <text class="fig-note" x="258" y="235" text-anchor="middle">0.95</text>
  <rect class="fig-line fig-focus" x="21" y="125" width="156" height="20" rx="4"/>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 196" role="img" aria-label="Two strips, each placing the five people by their share in cricket, from 0 to 1: E 0.05, D 0.10, A 0.50, B 0.80, C 0.95. Largest share: a cut at 0.5, politics to the left and cricket to the right; A sits on the cut, a tie. Cut-off 0.7: cuts at 0.3 and 0.7; below 0.3 politics, above 0.7 cricket; A, in between, is undecided.">
  <style>.rules-dot { fill: var(--muted); } .rules-a { fill: var(--accent); } .fig-text.rules-a { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">largest share</text>
  <path class="fig-line" d="M24 48 H276"/>
  <path class="fig-line" d="M150 26 V58" stroke-dasharray="3 3"/>
  <text class="fig-note" x="150" y="20" text-anchor="middle">0.5</text>
  <circle class="rules-dot" cx="36.6" cy="48" r="4"/>
  <text class="fig-text" x="36.6" y="40" text-anchor="middle">E</text>
  <circle class="rules-dot" cx="49.2" cy="48" r="4"/>
  <text class="fig-text" x="49.2" y="40" text-anchor="middle">D</text>
  <circle class="rules-a" cx="150" cy="48" r="4"/>
  <text class="fig-text rules-a" x="157" y="40">A</text>
  <circle class="rules-dot" cx="225.6" cy="48" r="4"/>
  <text class="fig-text" x="225.6" y="40" text-anchor="middle">B</text>
  <circle class="rules-dot" cx="263.4" cy="48" r="4"/>
  <text class="fig-text" x="263.4" y="40" text-anchor="middle">C</text>
  <text class="fig-note" x="87" y="68" text-anchor="middle">politics</text>
  <text class="fig-note" x="213" y="68" text-anchor="middle">cricket</text>
  <text class="fig-text rules-a" x="150" y="82" text-anchor="middle">A: a tie</text>
  <text class="fig-text" x="8" y="104">cut-off 0.7</text>
  <path class="fig-line" d="M24 138 H276"/>
  <path class="fig-line" d="M99.6 116 V148" stroke-dasharray="3 3"/>
  <text class="fig-note" x="99.6" y="110" text-anchor="middle">0.3</text>
  <path class="fig-line" d="M200.4 116 V148" stroke-dasharray="3 3"/>
  <text class="fig-note" x="200.4" y="110" text-anchor="middle">0.7</text>
  <circle class="rules-dot" cx="36.6" cy="138" r="4"/>
  <text class="fig-text" x="36.6" y="130" text-anchor="middle">E</text>
  <circle class="rules-dot" cx="49.2" cy="138" r="4"/>
  <text class="fig-text" x="49.2" y="130" text-anchor="middle">D</text>
  <circle class="rules-a" cx="150" cy="138" r="4"/>
  <text class="fig-text rules-a" x="157" y="130">A</text>
  <circle class="rules-dot" cx="225.6" cy="138" r="4"/>
  <text class="fig-text" x="225.6" y="130" text-anchor="middle">B</text>
  <circle class="rules-dot" cx="263.4" cy="138" r="4"/>
  <text class="fig-text" x="263.4" y="130" text-anchor="middle">C</text>
  <text class="fig-note" x="61.8" y="158" text-anchor="middle">politics</text>
  <text class="fig-note" x="238.2" y="158" text-anchor="middle">cricket</text>
  <text class="fig-text rules-a" x="150" y="172" text-anchor="middle">A: undecided</text>
  <text class="fig-note" x="24" y="188" text-anchor="middle">0</text>
  <text class="fig-note" x="276" y="188" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="188" text-anchor="middle">share in cricket</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 212" role="img" aria-label="Twelve dots on a line, placed by money spent a month, shown three times. First split into two groups, low and big spenders; then into three, low, medium and big; then into four, low, medium, big and top.">
  <style>.groups-dot { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="34">2 groups</text>
  <g class="groups-dot" data-count="12">
    <circle cx="72" cy="30" r="4" data-item=""/>
    <circle cx="82.89" cy="30" r="4" data-item=""/>
    <circle cx="93.78" cy="30" r="4" data-item=""/>
    <circle cx="104.67" cy="30" r="4" data-item=""/>
    <circle cx="144.61" cy="30" r="4" data-item=""/>
    <circle cx="155.5" cy="30" r="4" data-item=""/>
    <circle cx="166.39" cy="30" r="4" data-item=""/>
    <circle cx="215.39" cy="30" r="4" data-item=""/>
    <circle cx="226.29" cy="30" r="4" data-item=""/>
    <circle cx="237.18" cy="30" r="4" data-item=""/>
    <circle cx="277.11" cy="30" r="4" data-item=""/>
    <circle cx="288" cy="30" r="4" data-item=""/>
  </g>
  <path class="fig-line" d="M66 40 V46 H172.39 V40 M209.39 40 V46 H294 V40"/>
  <text class="fig-note" x="119.19" y="60" text-anchor="middle">low</text>
  <text class="fig-note" x="251.7" y="60" text-anchor="middle">big</text>
  <text class="fig-text" x="8" y="89">3 groups</text>
  <g class="groups-dot" data-count="12">
    <circle cx="72" cy="85" r="4" data-item=""/>
    <circle cx="82.89" cy="85" r="4" data-item=""/>
    <circle cx="93.78" cy="85" r="4" data-item=""/>
    <circle cx="104.67" cy="85" r="4" data-item=""/>
    <circle cx="144.61" cy="85" r="4" data-item=""/>
    <circle cx="155.5" cy="85" r="4" data-item=""/>
    <circle cx="166.39" cy="85" r="4" data-item=""/>
    <circle cx="215.39" cy="85" r="4" data-item=""/>
    <circle cx="226.29" cy="85" r="4" data-item=""/>
    <circle cx="237.18" cy="85" r="4" data-item=""/>
    <circle cx="277.11" cy="85" r="4" data-item=""/>
    <circle cx="288" cy="85" r="4" data-item=""/>
  </g>
  <path class="fig-line" d="M66 95 V101 H110.67 V95 M138.61 95 V101 H172.39 V95 M209.39 95 V101 H294 V95"/>
  <text class="fig-note" x="88.34" y="115" text-anchor="middle">low</text>
  <text class="fig-note" x="155.5" y="115" text-anchor="middle">medium</text>
  <text class="fig-note" x="251.7" y="115" text-anchor="middle">big</text>
  <text class="fig-text" x="8" y="144">4 groups</text>
  <g class="groups-dot" data-count="12">
    <circle cx="72" cy="140" r="4" data-item=""/>
    <circle cx="82.89" cy="140" r="4" data-item=""/>
    <circle cx="93.78" cy="140" r="4" data-item=""/>
    <circle cx="104.67" cy="140" r="4" data-item=""/>
    <circle cx="144.61" cy="140" r="4" data-item=""/>
    <circle cx="155.5" cy="140" r="4" data-item=""/>
    <circle cx="166.39" cy="140" r="4" data-item=""/>
    <circle cx="215.39" cy="140" r="4" data-item=""/>
    <circle cx="226.29" cy="140" r="4" data-item=""/>
    <circle cx="237.18" cy="140" r="4" data-item=""/>
    <circle cx="277.11" cy="140" r="4" data-item=""/>
    <circle cx="288" cy="140" r="4" data-item=""/>
  </g>
  <path class="fig-line" d="M66 150 V156 H110.67 V150 M138.61 150 V156 H172.39 V150 M209.39 150 V156 H243.18 V150 M271.11 150 V156 H294 V150"/>
  <text class="fig-note" x="88.34" y="170" text-anchor="middle">low</text>
  <text class="fig-note" x="155.5" y="170" text-anchor="middle">medium</text>
  <text class="fig-note" x="226.29" y="170" text-anchor="middle">big</text>
  <text class="fig-note" x="282.55" y="170" text-anchor="middle">top</text>
  <path class="fig-line" d="M72 188 H288"/>
  <text class="fig-note" x="72" y="204">spends less</text>
  <text class="fig-note" x="288" y="204" text-anchor="end">spends more</text>
</svg>
```

```html figure=brain
<svg viewBox="0 0 300 140" role="img" aria-label="A tree. The brain divides into five regions: frontal, parietal, temporal, occipital and cerebellum. Each region divides further into parts; the frontal lobe into five or six. The level of regions is marked 5 regions, the level of parts about 50 parts.">
  <text class="fig-text" x="8" y="86">brain</text>
  <text class="fig-text" x="80" y="14">5 regions</text>
  <text class="fig-text" x="156" y="14">about 50 parts</text>
  <path class="fig-line" d="M46 82 L76 30"/>
  <text class="fig-note" x="80" y="34">frontal</text>
  <path class="fig-line" d="M152 30 L176 20 M152 30 L176 24 M152 30 L176 28 M152 30 L176 32 M152 30 L176 36 M152 30 L176 40"/>
  <path class="fig-line" d="M46 82 L76 54"/>
  <text class="fig-note" x="80" y="58">parietal</text>
  <path class="fig-line" d="M152 54 L176 48 M152 54 L176 54 M152 54 L176 60"/>
  <path class="fig-line" d="M46 82 L76 78"/>
  <text class="fig-note" x="80" y="82">temporal</text>
  <path class="fig-line" d="M152 78 L176 72 M152 78 L176 78 M152 78 L176 84"/>
  <path class="fig-line" d="M46 82 L76 102"/>
  <text class="fig-note" x="80" y="106">occipital</text>
  <path class="fig-line" d="M152 102 L176 96 M152 102 L176 102 M152 102 L176 108"/>
  <path class="fig-line" d="M46 82 L76 126"/>
  <text class="fig-note" x="80" y="130">cerebellum</text>
  <path class="fig-line" d="M152 126 L176 120 M152 126 L176 126 M152 126 L176 132"/>
  <text class="fig-note" x="184" y="34">5 or 6 parts</text>
  <text class="fig-note" x="184" y="82">and so on</text>
</svg>
```

```html figure=sse
<svg viewBox="0 0 300 500" role="img" aria-label="Two plots of the same six customers, at (1, 2), (3, 1), (2, 3), (8, 7), (10, 8) and (9, 9). Tight: the first three around the centroid (2, 2), the last three around (9, 8); dashed lines to the centroids have squared lengths 1, 2, 1 and 2, 1, 1, so the SSE is 8. Mixed: (1, 2), (8, 7) and (9, 9) around (6, 6), and (3, 1), (2, 3) and (10, 8) around (5, 4); the dashed lines are long and the SSE is 128.">
  <style>.sse-dot { fill: var(--muted); } .fig-line.sse-cross { stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">tight: SSE 1+2+1 + 2+1+1 = 8</text>
  <text class="fig-note" x="8" y="30">each number is a squared length</text>
  <path class="fig-line" d="M8 46 V236 H250"/>
  <text class="fig-note" x="8" y="252">visits across, spending up</text>
  <path class="fig-line fig-focus" d="M60 196 L80 196" stroke-dasharray="3 3"/>
  <text class="fig-text" x="70" y="209" text-anchor="middle">1</text>
  <path class="fig-line fig-focus" d="M100 216 L80 196" stroke-dasharray="3 3"/>
  <text class="fig-text" x="84" y="215" text-anchor="end">2</text>
  <path class="fig-line fig-focus" d="M80 176 L80 196" stroke-dasharray="3 3"/>
  <text class="fig-text" x="74" y="190" text-anchor="end">1</text>
  <path class="fig-line fig-focus" d="M200 96 L220 76" stroke-dasharray="3 3"/>
  <text class="fig-text" x="204" y="84" text-anchor="end">2</text>
  <path class="fig-line fig-focus" d="M240 76 L220 76" stroke-dasharray="3 3"/>
  <text class="fig-text" x="230" y="89" text-anchor="middle">1</text>
  <path class="fig-line fig-focus" d="M220 56 L220 76" stroke-dasharray="3 3"/>
  <text class="fig-text" x="214" y="70" text-anchor="end">1</text>
  <circle class="sse-dot" cx="60" cy="196" r="4"/>
  <text class="fig-note" x="52" y="200" text-anchor="end">(1, 2)</text>
  <circle class="sse-dot" cx="100" cy="216" r="4"/>
  <text class="fig-note" x="108" y="220">(3, 1)</text>
  <circle class="sse-dot" cx="80" cy="176" r="4"/>
  <text class="fig-note" x="80" y="166" text-anchor="middle">(2, 3)</text>
  <circle class="sse-dot" cx="200" cy="96" r="4"/>
  <text class="fig-note" x="192" y="100" text-anchor="end">(8, 7)</text>
  <circle class="sse-dot" cx="240" cy="76" r="4"/>
  <text class="fig-note" x="248" y="80">(10, 8)</text>
  <circle class="sse-dot" cx="220" cy="56" r="4"/>
  <text class="fig-note" x="220" y="46" text-anchor="middle">(9, 9)</text>
  <path class="fig-line sse-cross" d="M75 191 L85 201 M75 201 L85 191"/>
  <path class="fig-line sse-cross" d="M215 71 L225 81 M215 81 L225 71"/>
  <text class="fig-note" x="90" y="190">centroid (2, 2)</text>
  <path class="fig-line" d="M218 83 L214 108"/>
  <text class="fig-note" x="212" y="120" text-anchor="end">centroid (9, 8)</text>
  <text class="fig-text" x="8" y="276">mixed: SSE 64 + 64 = 128</text>
  <path class="fig-line" d="M8 300 V490 H250"/>
  <path class="fig-line fig-focus" d="M60 450 L160 370" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M200 350 L160 370" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M220 310 L160 370" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M100 470 L140 410" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M80 430 L140 410" stroke-dasharray="3 3"/>
  <path class="fig-line fig-focus" d="M240 330 L140 410" stroke-dasharray="3 3"/>
  <circle class="sse-dot" cx="60" cy="450" r="4"/>
  <circle class="sse-dot" cx="100" cy="470" r="4"/>
  <circle class="sse-dot" cx="80" cy="430" r="4"/>
  <circle class="sse-dot" cx="200" cy="350" r="4"/>
  <circle class="sse-dot" cx="240" cy="330" r="4"/>
  <circle class="sse-dot" cx="220" cy="310" r="4"/>
  <path class="fig-line sse-cross" d="M155 365 L165 375 M155 375 L165 365"/>
  <path class="fig-line sse-cross" d="M135 405 L145 415 M135 415 L145 405"/>
  <text class="fig-note" x="150" y="362" text-anchor="end">(6, 6)</text>
  <text class="fig-note" x="148" y="428">(5, 4)</text>
</svg>
```

```html figure=elbow
<svg viewBox="0 0 300 192" role="img" aria-label="A line chart of the lowest SSE of the six customers against the number of clusters: 135.5 at 1, 8 at 2, 5 at 3, 2 at 4, 1 at 5 and 0 at 6. The line drops steeply to 2 clusters and is almost flat after; the point at 2 is ringed and labelled elbow.">
  <style>.elbow-dot { fill: var(--muted); } .elbow-two { fill: var(--accent); }</style>
  <path class="fig-line" d="M36 8 V152 H284"/>
  <text class="fig-note" x="42" y="14">lowest SSE</text>
  <path class="fig-line fig-focus" d="M52 30.05 L96 144.8 L140 147.5 L184 150.2 L228 151.1 L272 152"/>
  <circle class="elbow-dot" cx="52" cy="30.05" r="4"/>
  <text class="fig-text" x="62" y="46.05">135.5</text>
  <text class="fig-note" x="52" y="168" text-anchor="middle">1</text>
  <circle class="fig-line fig-focus" cx="96" cy="144.8" r="8"/>
  <circle class="elbow-two" cx="96" cy="144.8" r="4"/>
  <text class="fig-text" x="96" y="132.8" text-anchor="middle">8</text>
  <text class="fig-note" x="96" y="168" text-anchor="middle">2</text>
  <circle class="elbow-dot" cx="140" cy="147.5" r="4"/>
  <text class="fig-note" x="140" y="137.5" text-anchor="middle">5</text>
  <text class="fig-note" x="140" y="168" text-anchor="middle">3</text>
  <circle class="elbow-dot" cx="184" cy="150.2" r="4"/>
  <text class="fig-note" x="184" y="140.2" text-anchor="middle">2</text>
  <text class="fig-note" x="184" y="168" text-anchor="middle">4</text>
  <circle class="elbow-dot" cx="228" cy="151.1" r="4"/>
  <text class="fig-note" x="228" y="141.1" text-anchor="middle">1</text>
  <text class="fig-note" x="228" y="168" text-anchor="middle">5</text>
  <circle class="elbow-dot" cx="272" cy="152" r="4"/>
  <text class="fig-note" x="272" y="142" text-anchor="middle">0</text>
  <text class="fig-note" x="272" y="168" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="184" text-anchor="end">number of clusters, K</text>
  <path class="fig-line" d="M102 138.8 L120 92"/>
  <text class="fig-text" x="124" y="90">elbow</text>
</svg>
```

```html figure=baskets
<svg viewBox="0 0 300 166" role="img" aria-label="A grid of five baskets by five items, milk, eggs, bread, cheese and tea, with a filled cell for each item bought. Basket 1: milk, eggs, bread, cheese. Basket 2: milk, eggs. Basket 3: milk, bread, cheese. Basket 4: milk, eggs, tea. Basket 5: bread, tea. The milk and eggs columns are outlined. Below: milk, then eggs, 3 of 4; eggs, then milk, 3 of 3.">
  <style>.baskets-on { fill: var(--muted); }</style>
  <text class="fig-note" x="8" y="16">basket</text>
  <text class="fig-text" x="83" y="16" text-anchor="middle">milk</text>
  <text class="fig-text" x="129" y="16" text-anchor="middle">eggs</text>
  <text class="fig-note" x="175" y="16" text-anchor="middle">bread</text>
  <text class="fig-note" x="221" y="16" text-anchor="middle">cheese</text>
  <text class="fig-note" x="267" y="16" text-anchor="middle">tea</text>
  <rect class="fig-box" x="60" y="22" width="230" height="100"/>
  <path class="fig-line" d="M60 42 H290 M60 62 H290 M60 82 H290 M60 102 H290 M106 22 V122 M152 22 V122 M198 22 V122 M244 22 V122"/>
  <text class="fig-note" x="30" y="36" text-anchor="middle">1</text>
  <rect class="baskets-on" x="66" y="27" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="112" y="27" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="158" y="27" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="204" y="27" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="56" text-anchor="middle">2</text>
  <rect class="baskets-on" x="66" y="47" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="112" y="47" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="76" text-anchor="middle">3</text>
  <rect class="baskets-on" x="66" y="67" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="158" y="67" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="204" y="67" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="96" text-anchor="middle">4</text>
  <rect class="baskets-on" x="66" y="87" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="112" y="87" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="250" y="87" width="34" height="10" rx="2"/>
  <text class="fig-note" x="30" y="116" text-anchor="middle">5</text>
  <rect class="baskets-on" x="158" y="107" width="34" height="10" rx="2"/>
  <rect class="baskets-on" x="250" y="107" width="34" height="10" rx="2"/>
  <rect class="fig-line fig-focus" x="62" y="24" width="88" height="96" rx="2"/>
  <text class="fig-text" x="8" y="142">milk, then eggs: 3 of 4</text>
  <text class="fig-text" x="8" y="158">eggs, then milk: 3 of 3</text>
</svg>
```

```html figure=relate
<svg viewBox="0 0 300 134" role="img" aria-label="Two copies of a small table with customers as rows and items as columns. Clustering: brackets join rows 1 and 2, and rows 3 and 4, as groups of rows. Association: a bracket joins the first two columns, as a rule about columns.">
  <style>.relate-on { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="14">clustering</text>
  <rect class="fig-box" x="22" y="28" width="104" height="64"/>
  <path class="fig-line" d="M22 44 H126 M22 60 H126 M22 76 H126 M48 28 V92 M74 28 V92 M100 28 V92"/>
  <rect class="relate-on" x="28" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="54" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="28" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="54" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="106" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="80" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="106" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="54" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="80" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="106" y="80" width="14" height="8" rx="1"/>
  <path class="fig-line fig-focus" d="M18 30 H13 V58 H18"/>
  <path class="fig-line fig-focus" d="M18 62 H13 V90 H18"/>
  <text class="fig-note" x="74" y="108" text-anchor="middle">rows: customers</text>
  <text class="fig-note" x="8" y="126">groups of rows</text>
  <text class="fig-text" x="160" y="14">association</text>
  <rect class="fig-box" x="174" y="28" width="104" height="64"/>
  <path class="fig-line" d="M174 44 H278 M174 60 H278 M174 76 H278 M200 28 V92 M226 28 V92 M252 28 V92"/>
  <rect class="relate-on" x="180" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="206" y="32" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="180" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="206" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="258" y="48" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="232" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="258" y="64" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="206" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="232" y="80" width="14" height="8" rx="1"/>
  <rect class="relate-on" x="258" y="80" width="14" height="8" rx="1"/>
  <path class="fig-line fig-focus" d="M176 24 V19 H224 V24"/>
  <text class="fig-note" x="226" y="108" text-anchor="middle">columns: items</text>
  <text class="fig-note" x="160" y="126">rules about columns</text>
</svg>
```

