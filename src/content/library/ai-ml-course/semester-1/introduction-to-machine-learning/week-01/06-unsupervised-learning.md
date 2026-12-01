---
title: "[Draft] Unsupervised learning: clustering"
date: 2026-10-24
description: "Clustering sorts rows that have no answer column into groups whose rows are close together. A person still decides what the groups mean and how many are useful, and the sum of squared errors measures how tight they are."
---

Unsupervised learning is learning from data that has no answer column. Each row has its features and no label, so there is no answer for a model to learn to give. [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) introduces it beside supervised learning, in which every row carries its answer, and reinforcement learning. An unsupervised method looks for structure in the rows themselves. Its most common task is **clustering**: sorting the rows into groups, called **clusters**, so that the rows in each group are alike. A shop groups its customers by how they buy, a hospital groups patients with similar test results, and a news site groups stories about the same event. A second common task is finding rules about items that are often bought together, such as milk and bread.

## Rows with no answer column

The four customers in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) are rows of this kind. Amounts are in rupees:

| Family income a year | Visits a month | Spent a month | Zip code |
| --- | --- | --- | --- |
| 11,50,000 | 4 | 8,000 | 500078 |
| 6,00,000 | 2 | 1,500 | 500032 |
| 24,00,000 | 9 | 21,000 | 500081 |
| 9,00,000 | 8 | 3,000 | 500078 |

Each row is a sample, one customer, and each column is a feature, as in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). No column says "big spender" or "low spender", and nobody has written such an answer beside any row. (An aside in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/) shows how adding one would make this a supervised problem.) Without a label, the question the retailer can ask is which customers resemble each other. By spending alone, the four fall into two groups: the first and third customers spend 8,000 and 21,000 a month, and the second and fourth spend 1,500 and 3,000. A clustering method finds groups like these using all the features at once, across thousands of rows.

In general terms, an unsupervised method is given $n$ rows $x_1, x_2, \dots, x_n$ with no labels, and it outputs structure that is hidden in those rows. Here $x_i$ stands for all the features of row $i$ together, and $n$ is the number of rows. For clustering, the structure is a set of groups.

Clustering differs from classification, the supervised task of putting each row into one of a set of known categories ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). In classification, the classes exist before training, such as "spam" and "not spam", and the training rows are marked with them. In clustering, the groups are a result of the learning. The method is not told that big spenders exist, and it does not name the groups it finds. It reports only which rows belong together.

## Distance: how alike two rows are

To group rows that are alike, a clustering method needs a number for how alike two rows are, and the usual number is the distance between them. Each row is treated as a point, with one coordinate for each feature. A customer described by two features, visits a month and money spent a month, is a point on a flat plot. Two customers are alike when their points are close together.

The distance used most often is the straight-line distance from school geometry, found with Pythagoras' theorem. Take two customers, with spending written in thousands of rupees. Customer A visits 4 times a month and spends 3 thousand, so A is the point (4, 3). Customer B visits 8 times and spends 6 thousand, so B is (8, 6).

```figure
distance
Two customers as two points. The gap in visits is 4 and the gap in spending is 3. The straight line between them is the third side of a right triangle, so its length is 5.
```

$$
d(a, b) = \sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2}
$$

Here $a$ and $b$ are two rows, $a_1$ and $b_1$ are their values for the first feature, and $a_2$ and $b_2$ are their values for the second. $d(a, b)$ is the distance between them. This straight-line distance is called the **Euclidean distance**. For customers A and B:

$$
\begin{aligned}
d(A, B) &= \sqrt{(4 - 8)^2 + (3 - 6)^2} \\
&= \sqrt{(-4)^2 + (-3)^2} \\
&= \sqrt{16 + 9} = \sqrt{25} = 5
\end{aligned}
$$

With more features, the formula gets one more squared difference under the square root for each extra column. For rows with $p$ features:

$$
d(a, b) = \sqrt{\sum_{j=1}^{p} (a_j - b_j)^2}
$$

The sign $\sum$ means: work out the term after it for each $j$ from 1 to $p$, and add up the results. $a_j$ and $b_j$ are the two rows' values for feature $j$, and $p$ is the number of features. A row with 50 features is a point in a space with 50 axes. Nobody can draw that space, but the distance in it is computed by the same loop, whatever the number of features:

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

> **Two cautions about distance.** The first is units. Spending is written in thousands here so that both gaps are small numbers. In plain rupees, the spending gap between A and B would be 3,000 against a visits gap of 4, and the distance would be decided by spending alone. For this reason, features are usually put on comparable scales before distances are measured. The second caution is that the formula needs numbers that measure an amount. A zip code is written in digits, but the gap between two zip codes is not an amount of anything. In the customer table above, the zip code would have to be turned into an amount, such as the distance from the customer's area to the shop, or left out of the distance.

## The aim: close inside a cluster, far between clusters

A good clustering has small distances between rows in the same cluster and large distances between rows in different clusters. The distance between two rows of the same cluster is called the **intra-cluster distance** ("intra" means within). The distance between rows of different clusters is called the **inter-cluster distance** ("inter" means between). The aim of clustering is to keep intra-cluster distances small and inter-cluster distances large.

```figure
clusters
Above: the rows as points, with no labels. Below: the same points sorted into three clusters. A short line marks a distance inside one cluster, and a long line marks a distance between two clusters.
```

Every clustering method works towards this aim, and each one turns it into its own exact rule. The aim is also the only guide the method has. With no label column, there is no right answer to compare a clustering with, so the method cannot show that its clusters are correct. A person has to judge that.

## A person reads the clusters

After clustering, a person looks at the rows in each cluster and decides what, if anything, the cluster means. Only then can the cluster be given a name.

Take tumour records sorted into three clusters. A doctor looks at the cases in each cluster, using knowledge that the clustering did not have, and finds that clusters 1 and 3 hold benign tumours and cluster 2 holds malignant ones. There are two reasonable next steps. If the two benign clusters differ in no way that is useful to the doctor, they are merged, leaving two groups named benign and malignant. If they differ in a way that is useful, for example because they are two different kinds of benign growth, all three clusters are kept, each with its own name. The clustering method could do neither. It reported three sets of rows and nothing about what they were.

Role mining in identity and access management is clustering of users by their permissions, and it ends with the same step: an administrator reviews and names the groups.

## Hard and soft clustering

So far each row has gone into exactly one cluster. This is **hard clustering**: every row belongs to one cluster and to no other. In **soft clustering**, each row gets a share in every cluster: a number from 0 to 1 that says how strongly the row belongs there. A row's shares add up to 1. For example, a row might belong 0.3 to cluster 1 and 0.7 to cluster 2.

Five people show the difference. They are described by features such as years spent as a professional cricketer and years spent in elected office. Three of them are cricketers and two are politicians. One of the cricketers, A, has since gone into politics, and another, B, spent a short time in politics. Hard clustering into two clusters must put each person on one side. B and C go with the cricketers, and D and E with the politicians. A, who is both a cricketer and a politician, still has to be pushed to one side, for example by first profession or by a rule for ties. Either way, the hard answer hides what is known about A and B. A soft clustering keeps it, and might give these shares (the numbers are made up for the example):

```figure
soft
Each person's shares in the two clusters: cricket (filled) and politics (outlined). Each person's two shares add up to 1.
```

A's shares are even, B leans towards cricket, and C, D and E each sit almost entirely in one cluster.

Soft results usually come from methods built on probability. The best known, the Gaussian mixture model, gives each cluster a bell-shaped curve (the normal distribution described in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)) and works out a row's shares from how well the row fits each cluster's curve.

A soft result can be turned into a hard one at any time. The usual rule is to put each row in the cluster where its share is largest: B, with 0.8 in cricket, goes to the cricket cluster. A person can also set a cut-off, for example "a row joins a cluster only with a share of 0.7 or more", and treat the rows that reach it nowhere as undecided. The method gives the shares, and a person chooses the rule that turns them into one cluster per row.

When each person ends up in one cluster anyway, the soft result has still added something. If a hard clustering pushes A to the cricket side, A and C look the same there: two members of the cricket cluster. The shares show that A sits between the two groups and C does not. This is useful whenever the rows near a border are of interest, and some uses never need one cluster per row at all. A shop can send a customer who is 0.6 "bargain hunter" and 0.4 "brand loyal" offers aimed at both groups.

A row with exactly 0.5 and 0.5, like A, has no largest share. If the use allows a row to sit in two clusters, it can simply stay in both. If every row must have exactly one cluster, a fixed rule breaks the tie, such as taking the first of the tied clusters. Deciding such rows one at a time by hand works for five people but not for a million customers. Either way, the even split is worth keeping as information: it says that the row lies on the border between the two groups.

With five people it is easy to see which kind of clustering fits. With millions of rows nobody can look at them one by one, and the choice comes from the question being asked and from what is known about the data:

- Soft clustering suits groups that are expected to overlap, and uses where the share itself is useful, such as a customer who belongs partly to two segments.
- Hard clustering suits uses that need exactly one group per row, such as sending each customer one version of a catalogue.
- A soft result can always be made hard afterwards, so running a soft method loses no information.
- Trying both and comparing the results, with a measure of how good a clustering is and by looking at what the clusters mean, is normal practice.

Knowing the data before choosing a method is what makes this choice informed. That is the job of exploratory data analysis, the close look at the data before any model is trained, described in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). Most of the clustering methods taught in this subject are hard, and soft clustering comes up only briefly.

## How many clusters

The same rows can be split into different numbers of clusters, and more than one of the answers can be right. A retailer's customers can be split into two groups, big spenders and low spenders. Adding medium spenders makes three groups, and the split can go on to four, five or more.

```figure
groups
The same twelve customers, placed by how much they spend in a month, split into two, three and four groups.
```

Each of these splits is a correct segmentation of the customers. Which one to use depends on what the retailer will do with it. Two groups are enough to decide who gets a premium catalogue, while planning a different offer for each kind of shopper needs more.

The brain gives a second example. One common coarse map of the brain has five regions: the frontal, parietal, temporal and occipital lobes, and the cerebellum. Each region divides further, and the frontal lobe alone has five or six named parts. Grouping brain measurements into five regions and grouping them into fifty smaller ones are both correct. Five suits a question about the brain as a whole, and fifty suits a detailed study of each region.

So the number of clusters is chosen from the question being asked, and the data alone does not settle it. Many methods need the number before they start. k-means is one of them: the k in its name is the number of clusters, written $K$ from here on. Hierarchical clustering works differently. It builds groups inside groups, like the brain's regions and their parts, so one run gives an answer at every level, and a person picks the level afterwards. Choosing the number of clusters well is one of the hard problems of unsupervised learning, and [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) continues with how it is done.

## Scoring a clustering: the sum of squared errors

A supervised model is scored by comparing its answers with the known labels. Accuracy, for example, is the share of rows it got right. A clustering has no labels to compare with, so accuracy cannot be computed for it. A clustering is scored from its distances instead, starting from the aim above: each row should be close to the other rows of its own cluster.

The **centroid** of a cluster is its centre: the point whose value for each feature is the average of that feature over the rows of the cluster. It is usually not one of the rows. For a cluster of three customers at (1, 2), (3, 1) and (2, 3), in the same units as before:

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

where $C_k$ is the set of rows in cluster $k$, $|C_k|$ is the number of rows in it, and $x \in C_k$ means "each row $x$ in cluster $k$". $\mu_k$ (the Greek letter mu, the usual symbol for an average) is the centroid. The rows are added feature by feature, as in the example.

The **sum of squared errors** (SSE) adds up the squared distance from every row to the centroid of its own cluster:

$$
\text{SSE} = \sum_{k=1}^{K} \sum_{x \in C_k} d(x, \mu_k)^2
$$

$K$ is the number of clusters, and $d(x, \mu_k)$ is the Euclidean distance from row $x$ to the centroid of its cluster. Squaring the distance removes the square root, so each term is the sum of the squared differences, feature by feature. The inner sum adds up the terms for one cluster, and the outer sum adds the clusters together. A small SSE means that the rows sit close to their centroids, so the clusters are tight. The "error" in the name is the gap between a row and its centroid, which stands for the whole cluster.

Here are six customers clustered into two groups:

```figure
sse
Six customers in two clusters. Each cross is the centroid of a cluster, and each dashed line joins a customer to the centroid of its own cluster. The SSE adds up the squared lengths of the dashed lines.
```

Cluster 1 holds (1, 2), (3, 1) and (2, 3), with the centroid (2, 2) worked out above. Cluster 2 holds (8, 7), (10, 8) and (9, 9), with the centroid (9, 8). The squared distance from each row to the centroid of its cluster is:

| Row | Squared distance |
| --- | --- |
| (1, 2) | $(1-2)^2 + (2-2)^2 = 1$ |
| (3, 1) | $(3-2)^2 + (1-2)^2 = 2$ |
| (2, 3) | $(2-2)^2 + (3-2)^2 = 1$ |
| (8, 7) | $(8-9)^2 + (7-8)^2 = 2$ |
| (10, 8) | $(10-9)^2 + (8-8)^2 = 1$ |
| (9, 9) | $(9-9)^2 + (9-8)^2 = 1$ |

The SSE is the total: $1 + 2 + 1 + 2 + 1 + 1 = 8$.

The SSE can compare two clusterings of the same rows. Another clustering of the same six customers mixes the two groups: it puts (1, 2), (8, 7) and (9, 9) together, with the centroid (6, 6), and (3, 1), (2, 3) and (10, 8) together, with the centroid (5, 4). Its squared distances are 41, 5 and 18 in the first cluster, and 13, 10 and 41 in the second, so its SSE is $64 + 64 = 128$. Both clusterings have two clusters, and the first, with an SSE of 8, is far tighter. The SSE can be worked out for the result of any clustering method, so it can also compare two methods: run both on the same data with the same number of clusters, and the one with the smaller SSE has produced the tighter clusters.

The SSE has one important limit. The lowest SSE that can be reached falls as clusters are added: splitting a cluster never raises it, and with one row per cluster it reaches 0. For the six customers, the lowest SSE for each number of clusters is:

| Clusters ($K$) | How the six are grouped | SSE |
| --- | --- | --- |
| 1 | all six together, centroid (5.5, 5) | 135.5 |
| 2 | the two clusters above | 8 |
| 3 | cluster 2 split into (8, 7) alone, and (10, 8) with (9, 9) | 5 |
| 6 | each customer in a cluster of its own | 0 |

With six clusters, every row is its own centroid and the SSE is 0, yet six clusters of one customer each tell the retailer nothing. So the SSE compares clusterings only when they have the same number of clusters, and it cannot choose that number on its own. The table does show something useful, though. The lowest SSE drops from 135.5 to 8 when a second cluster is added, and only from 8 to 5 for a third. A common way to choose the number of clusters is to plot the lowest SSE found against the number of clusters and look for the bend after which the SSE falls only slowly. The bend is called the elbow, and here it is at two clusters.

The SSE goes by other names. It is also called the within-cluster sum of squares, and scikit-learn, a widely used Python library for machine learning, reports it for k-means as "inertia". For a given $K$, k-means looks for the clusters with the smallest SSE. The SSE looks only at distances inside clusters. Other measures, such as the silhouette score, also take the distances between clusters into account. Scoring a clustering comes back later in this subject.

## Association rules: items bought together

An **association rule** is a rule of the form "people who buy X tend to buy Y". The X side can hold more than one item, as in "people who buy milk and bread tend to buy cheese". Online shops use such rules for their "customers who bought this item also bought" lists, and supermarkets use them to decide which products to place near each other.

Association rules are found in a different kind of table, in which each row is one shopping basket: the items bought together in one purchase. Written with one column per item and a 1 for each item bought, it is the transaction table in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/). Here each basket is listed by its items, which is easier to read:

| Basket | Items |
| --- | --- |
| 1 | milk, eggs, bread, cheese |
| 2 | milk, eggs |
| 3 | milk, bread, cheese |
| 4 | milk, eggs, tea |
| 5 | bread, tea |

Four baskets contain milk, and three of those four also contain eggs, so the data supports the rule "people who buy milk tend to buy eggs". Two baskets contain both milk and bread, and both of them also contain cheese, which supports "people who buy milk and bread tend to buy cheese".

A rule has a direction: three of the four baskets with milk contain eggs, but all three baskets with eggs contain milk, so "eggs, then milk" is a stronger rule than "milk, then eggs". A rule also only counts what happened together and does not show a cause, as [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) explains with its diapers story.

Association and clustering both find things that go together, and they differ in what they relate. Clustering relates rows: its output is groups of customers. Association relates items: its output is rules about products, and it says nothing about which customers are alike. This subject does not teach the methods that find association rules.

## Uses and methods

Clustering and association rules are used for:

- Customer segmentation and targeted marketing: grouping customers so that each group gets offers and campaigns suited to it.
- Personalised recommendation: suggesting items from the purchases of similar customers, or from association rules.
- Organising content: grouping news stories about the same event, as a news site does.
- Spam filtering: mail with no labels can still be grouped. [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) shows spam handled both with labels and without them.

Three clustering methods are taught in this subject:

- k-means: hard clustering into a number of clusters $K$ chosen beforehand.
- Hierarchical clustering: groups inside groups, with the level picked afterwards.
- Expectation maximization: the procedure usually used to fit a Gaussian mixture model, so it gives soft clustering.

Another family of methods turns many features into a few. This is dimensionality reduction, which [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) explains. Principal component analysis (PCA) and t-SNE are two such methods. This subject does not teach how they work, but t-SNE plots are a common way to look at data during exploratory data analysis. A t-SNE plot draws rows that have many features as points on a flat picture, so that groups in the data can be seen by eye.

## What to remember

- Unsupervised learning works on rows with no label. Clustering sorts the rows into groups of similar rows, and nobody defines the groups in advance.
- Each row is a point with one coordinate per feature, and how alike two rows are is measured by distance, usually the Euclidean distance: square the gap in each feature, add the squares, and take the square root. Put the features on comparable scales first.
- The aim of clustering is small intra-cluster distances and large inter-cluster distances.
- The method finds the groups. A person looks inside them, names them, and decides whether to merge them or keep them apart.
- Hard clustering puts each row in one cluster. Soft clustering gives each row a share in every cluster, and the shares add up to 1. A soft result can be made hard by taking the largest share.
- The right number of clusters depends on the question, and several numbers can be right.
- The centroid is the average of a cluster's rows. The SSE adds up the squared distances from each row to its centroid, and smaller means tighter. The lowest SSE that can be reached falls as clusters are added, so the SSE compares clusterings only at the same number of clusters.
- Association rules say which items are bought together. A rule has a direction, and it shows a pattern, not a cause.

## Test yourself

1. Customer P visits 2 times a month and spends 1 thousand. Customer Q visits 8 times and spends 9 thousand. What is the distance between them?
2. A shop wants to know which products to place next to each other on its shelves. Is that clustering or association?
3. A soft clustering gives a customer 0.45 in "bargain hunters" and 0.55 in "brand loyal". Where does the largest-share rule put the customer, and what else does the result say?
4. Find the centroid and the SSE of a single cluster holding the rows (0, 0), (2, 0) and (1, 3).
5. One clustering of a data set has 3 clusters and an SSE of 40. Another clustering of the same data has 6 clusters and an SSE of 25. Which is better?
6. Someone says a clustering is "92 percent accurate". What would you ask?

> **Answers.**
>
> 1. The gaps are 6 and 8. The squares are 36 and 64, their sum is 100, and the distance is $\sqrt{100} = 10$.
> 2. Association. The question is about items that are bought together, not about which customers are alike.
> 3. In "brand loyal", where its share is larger. The near-even split also says that the customer sits close to the border between the two groups, so offers aimed at either group could suit them.
> 4. The centroid is $((0 + 2 + 1) / 3, (0 + 0 + 3) / 3) = (1, 1)$. The squared distances to it are 2, 2 and 4, so the SSE is 8.
> 5. The two numbers cannot say. Adding clusters lowers the SSE that can be reached, so the lower SSE of the second clustering may come only from its extra clusters. Compare clusterings that have the same number of clusters, and choose the number from how the SSE falls and from what the clusters mean.
> 6. Ask what the clustering was compared with. Accuracy needs known answers, and a clustering has none. Either some labels existed after all and the clusters were matched against them, or the number measures something else.

## Figures

```html figure=distance
<svg viewBox="0 0 360 200" role="img" aria-label="Customer A at 4 visits and 3 thousand spent, customer B at 8 visits and 6 thousand spent. A right triangle between them has sides 4 and 3, and the straight line between them has length 5">
  <style>
    .distance-point { fill: var(--accent); }
  </style>
  <path class="fig-line" d="M40 16 V180 H340"/>
  <text class="fig-note" x="46" y="14">spent a month, thousands</text>
  <text class="fig-note" x="340" y="196" text-anchor="end">visits a month</text>
  <path class="fig-line" stroke-dasharray="3 3" d="M128 114 H216 V48"/>
  <path class="fig-line fig-focus" d="M128 114 L216 48"/>
  <circle class="distance-point" cx="128" cy="114" r="4"/>
  <circle class="distance-point" cx="216" cy="48" r="4"/>
  <text class="fig-text" x="120" y="118" text-anchor="end">A (4, 3)</text>
  <text class="fig-text" x="224" y="44">B (8, 6)</text>
  <text class="fig-note" x="172" y="130" text-anchor="middle">4</text>
  <text class="fig-note" x="224" y="86">3</text>
  <text class="fig-text" x="162" y="74" text-anchor="end">5</text>
</svg>
```

```html figure=clusters
<svg viewBox="0 0 360 322" role="img" aria-label="Fourteen plain points in the upper plot become three clusters in the lower plot. A short line joins two points of one cluster, and a long line joins points of two different clusters">
  <style>
    .clusters-plain { fill: var(--muted); }
    .clusters-a { fill: var(--accent); }
    .clusters-b { fill: var(--fg); }
    .clusters-c { fill: var(--bg); stroke: var(--fg); }
  </style>
  <!-- Upper plot: the rows as points, all alike -->
  <path class="fig-line" d="M30 18 V130 H350"/>
  <text class="fig-note" x="36" y="12">spent a month</text>
  <text class="fig-text" x="350" y="12" text-anchor="end">1. rows, no labels</text>
  <text class="fig-note" x="350" y="146" text-anchor="end">visits a month</text>
  <g class="clusters-plain">
    <circle cx="62" cy="104" r="4"/><circle cx="80" cy="112" r="4"/><circle cx="74" cy="92" r="4"/><circle cx="96" cy="100" r="4"/><circle cx="88" cy="118" r="4"/>
    <circle cx="268" cy="100" r="4"/><circle cx="288" cy="110" r="4"/><circle cx="300" cy="94" r="4"/><circle cx="280" cy="86" r="4"/><circle cx="310" cy="108" r="4"/>
    <circle cx="170" cy="40" r="4"/><circle cx="190" cy="32" r="4"/><circle cx="184" cy="54" r="4"/><circle cx="204" cy="46" r="4"/>
  </g>
  <!-- Lower plot: the same points, 170 lower, sorted into three clusters -->
  <path class="fig-line" d="M30 188 V300 H350"/>
  <text class="fig-note" x="36" y="182">spent a month</text>
  <text class="fig-text" x="350" y="182" text-anchor="end">2. three clusters</text>
  <text class="fig-note" x="350" y="316" text-anchor="end">visits a month</text>
  <path class="fig-line fig-focus" d="M62 274 L96 270"/>
  <path class="fig-line fig-focus" d="M204 216 L280 256"/>
  <g class="clusters-a">
    <circle cx="62" cy="274" r="4"/><circle cx="80" cy="282" r="4"/><circle cx="74" cy="262" r="4"/><circle cx="96" cy="270" r="4"/><circle cx="88" cy="288" r="4"/>
  </g>
  <g class="clusters-b">
    <circle cx="268" cy="270" r="4"/><circle cx="288" cy="280" r="4"/><circle cx="300" cy="264" r="4"/><circle cx="280" cy="256" r="4"/><circle cx="310" cy="278" r="4"/>
  </g>
  <g class="clusters-c">
    <circle cx="170" cy="210" r="4"/><circle cx="190" cy="202" r="4"/><circle cx="184" cy="224" r="4"/><circle cx="204" cy="216" r="4"/>
  </g>
  <text class="fig-note" x="44" y="250">inside: small</text>
  <text class="fig-note" x="252" y="232">between: large</text>
</svg>
```

```html figure=soft
<svg viewBox="0 0 360 244" role="img" aria-label="Five bars, one per person, each split into a share for the cricket cluster and a share for the politics cluster. A, a cricketer now in politics: 0.50 and 0.50. B, a cricketer briefly in politics: 0.80 and 0.20. C, a cricketer: 0.95 and 0.05. D, a politician: 0.10 and 0.90. E, a politician: 0.05 and 0.95">
  <style>
    .soft-cricket { fill: var(--accent); }
    .soft-politics { fill: var(--bg); stroke: var(--muted); }
  </style>
  <!-- Key -->
  <rect class="soft-cricket" x="28" y="5" width="12" height="10"/>
  <text class="fig-text" x="46" y="14">cricket</text>
  <rect class="soft-politics" x="118" y="5" width="12" height="10"/>
  <text class="fig-text" x="136" y="14">politics</text>
  <!-- One row per person: bar 240 wide from x 28, the cricket share first -->
  <text class="fig-text" x="10" y="46">A</text>
  <rect class="soft-cricket" x="28" y="35" width="120" height="14"/>
  <rect class="soft-politics" x="148" y="35" width="120" height="14"/>
  <text class="fig-text" x="278" y="46">0.50</text>
  <text class="fig-text" x="318" y="46">0.50</text>
  <text class="fig-note" x="28" y="64">cricketer, now in politics</text>
  <text class="fig-text" x="10" y="88">B</text>
  <rect class="soft-cricket" x="28" y="77" width="192" height="14"/>
  <rect class="soft-politics" x="220" y="77" width="48" height="14"/>
  <text class="fig-text" x="278" y="88">0.80</text>
  <text class="fig-text" x="318" y="88">0.20</text>
  <text class="fig-note" x="28" y="106">cricketer, briefly in politics</text>
  <text class="fig-text" x="10" y="130">C</text>
  <rect class="soft-cricket" x="28" y="119" width="228" height="14"/>
  <rect class="soft-politics" x="256" y="119" width="12" height="14"/>
  <text class="fig-text" x="278" y="130">0.95</text>
  <text class="fig-text" x="318" y="130">0.05</text>
  <text class="fig-note" x="28" y="148">cricketer</text>
  <text class="fig-text" x="10" y="172">D</text>
  <rect class="soft-cricket" x="28" y="161" width="24" height="14"/>
  <rect class="soft-politics" x="52" y="161" width="216" height="14"/>
  <text class="fig-text" x="278" y="172">0.10</text>
  <text class="fig-text" x="318" y="172">0.90</text>
  <text class="fig-note" x="28" y="190">politician</text>
  <text class="fig-text" x="10" y="214">E</text>
  <rect class="soft-cricket" x="28" y="203" width="12" height="14"/>
  <rect class="soft-politics" x="40" y="203" width="228" height="14"/>
  <text class="fig-text" x="278" y="214">0.05</text>
  <text class="fig-text" x="318" y="214">0.95</text>
  <text class="fig-note" x="28" y="232">politician</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 360 206" role="img" aria-label="Twelve dots on a line, placed by money spent a month, shown three times. First split into two groups, low and big spenders; then into three, low, medium and big; then into four, low, medium, big and top">
  <style>
    .groups-dot { fill: var(--accent); }
  </style>
  <!-- Row 1: two groups -->
  <text class="fig-text" x="10" y="34">2 groups</text>
  <g class="groups-dot">
    <circle cx="88" cy="30" r="4"/><circle cx="100" cy="30" r="4"/><circle cx="112" cy="30" r="4"/><circle cx="124" cy="30" r="4"/>
    <circle cx="168" cy="30" r="4"/><circle cx="180" cy="30" r="4"/><circle cx="192" cy="30" r="4"/>
    <circle cx="246" cy="30" r="4"/><circle cx="258" cy="30" r="4"/><circle cx="270" cy="30" r="4"/>
    <circle cx="314" cy="30" r="4"/><circle cx="326" cy="30" r="4"/>
  </g>
  <path class="fig-line" d="M82 40 V46 H198 V40 M240 40 V46 H332 V40"/>
  <text class="fig-note" x="140" y="60" text-anchor="middle">low</text>
  <text class="fig-note" x="286" y="60" text-anchor="middle">big</text>
  <!-- Row 2: three groups -->
  <text class="fig-text" x="10" y="89">3 groups</text>
  <g class="groups-dot">
    <circle cx="88" cy="85" r="4"/><circle cx="100" cy="85" r="4"/><circle cx="112" cy="85" r="4"/><circle cx="124" cy="85" r="4"/>
    <circle cx="168" cy="85" r="4"/><circle cx="180" cy="85" r="4"/><circle cx="192" cy="85" r="4"/>
    <circle cx="246" cy="85" r="4"/><circle cx="258" cy="85" r="4"/><circle cx="270" cy="85" r="4"/>
    <circle cx="314" cy="85" r="4"/><circle cx="326" cy="85" r="4"/>
  </g>
  <path class="fig-line" d="M82 95 V101 H130 V95 M162 95 V101 H198 V95 M240 95 V101 H332 V95"/>
  <text class="fig-note" x="106" y="115" text-anchor="middle">low</text>
  <text class="fig-note" x="180" y="115" text-anchor="middle">medium</text>
  <text class="fig-note" x="286" y="115" text-anchor="middle">big</text>
  <!-- Row 3: four groups -->
  <text class="fig-text" x="10" y="144">4 groups</text>
  <g class="groups-dot">
    <circle cx="88" cy="140" r="4"/><circle cx="100" cy="140" r="4"/><circle cx="112" cy="140" r="4"/><circle cx="124" cy="140" r="4"/>
    <circle cx="168" cy="140" r="4"/><circle cx="180" cy="140" r="4"/><circle cx="192" cy="140" r="4"/>
    <circle cx="246" cy="140" r="4"/><circle cx="258" cy="140" r="4"/><circle cx="270" cy="140" r="4"/>
    <circle cx="314" cy="140" r="4"/><circle cx="326" cy="140" r="4"/>
  </g>
  <path class="fig-line" d="M82 150 V156 H130 V150 M162 150 V156 H198 V150 M240 150 V156 H276 V150 M308 150 V156 H332 V150"/>
  <text class="fig-note" x="106" y="170" text-anchor="middle">low</text>
  <text class="fig-note" x="180" y="170" text-anchor="middle">medium</text>
  <text class="fig-note" x="258" y="170" text-anchor="middle">big</text>
  <text class="fig-note" x="320" y="170" text-anchor="middle">top</text>
  <!-- Axis: spending grows to the right -->
  <defs>
    <marker id="groups-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M82 186 H346" marker-end="url(#groups-arrow)"/>
  <text class="fig-note" x="346" y="202" text-anchor="end">money spent a month</text>
</svg>
```

```html figure=sse
<svg viewBox="0 0 360 264" role="img" aria-label="Six points on a plot of visits a month against money spent a month. Cluster 1: points (1, 2), (3, 1) and (2, 3) around the centroid (2, 2). Cluster 2: points (8, 7), (10, 8) and (9, 9) around the centroid (9, 8). Dashed lines join each point to its centroid">
  <style>
    .sse-point { fill: var(--accent); }
    .fig-line.sse-centroid { stroke: var(--fg); }
  </style>
  <path class="fig-line" d="M60 20 V240 H350"/>
  <text class="fig-note" x="66" y="16">spent a month, thousands</text>
  <text class="fig-note" x="350" y="256" text-anchor="end">visits a month</text>
  <!-- Cluster 1: one unit is 20 across and 20 up, from (60, 240) -->
  <path class="fig-line" stroke-dasharray="3 3" d="M80 200 H100 M120 220 L100 200 M100 180 V200"/>
  <circle class="sse-point" cx="80" cy="200" r="4"/>
  <circle class="sse-point" cx="120" cy="220" r="4"/>
  <circle class="sse-point" cx="100" cy="180" r="4"/>
  <path class="fig-line sse-centroid" d="M95 195 L105 205 M95 205 L105 195"/>
  <text class="fig-note" x="64" y="217">(1, 2)</text>
  <text class="fig-note" x="128" y="224">(3, 1)</text>
  <text class="fig-note" x="100" y="170" text-anchor="middle">(2, 3)</text>
  <text class="fig-text" x="110" y="196">centroid (2, 2)</text>
  <!-- Cluster 2 -->
  <path class="fig-line" stroke-dasharray="3 3" d="M220 100 L240 80 M260 80 H240 M240 60 V80"/>
  <circle class="sse-point" cx="220" cy="100" r="4"/>
  <circle class="sse-point" cx="260" cy="80" r="4"/>
  <circle class="sse-point" cx="240" cy="60" r="4"/>
  <path class="fig-line sse-centroid" d="M235 75 L245 85 M235 85 L245 75"/>
  <text class="fig-note" x="212" y="104" text-anchor="end">(8, 7)</text>
  <text class="fig-note" x="268" y="84">(10, 8)</text>
  <text class="fig-note" x="240" y="50" text-anchor="middle">(9, 9)</text>
  <text class="fig-text" x="250" y="104">centroid (9, 8)</text>
</svg>
```
