---
title: "[Draft] Unsupervised learning: finding structure"
date: 2026-10-24
description: "Learning from data that has no answers: grouping similar rows, finding items that are often bought together, and reducing the number of columns. Also what a few labelled rows add."
---

Unsupervised learning, the second of the [three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/), is learning from data that has no answers. In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/), every row of the table has an input x and its answer, the target y that the model should learn to produce. In unsupervised learning there is only x.

## A table with no answer column

Here are the records of a retailer's customers. The rows are made up, and simpler than the customer table in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/03-kinds-of-learning/). Each row is one customer, a sample, and each column is one thing measured about every customer, a feature, as in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/01-what-machine-learning-is/).

| Customer | Visits a month | Spent a month | Family income a month |
| --- | --- | --- | --- |
| A | 4 | 3,000 | 60,000 |
| B | 8 | 6,000 | 150,000 |
| C | 2 | 1,000 | 45,000 |
| D | 9 | 7,000 | 120,000 |

No column says "big spender" or "will leave next month", and nobody has written an answer beside any row. A written answer beside a row is called a label, so data like this is called **unlabelled**.

With no answer to predict, a model can only learn from the table itself. Real data has patterns in it: some customers resemble each other, some products are bought together, and some columns say nearly the same thing as other columns. Patterns like these are called the structure of the data, and unsupervised learning looks for them. It has three main forms:

| Form | The question it asks | What it relates |
| --- | --- | --- |
| Clustering | Which rows belong together? | Rows (customers) |
| Association | Which items turn up together? | Items (products) |
| Dimensionality reduction | Can fewer columns say the same thing? | Columns (features) |

## Clustering: grouping similar rows

**Clustering** sorts the rows of a table into groups, called **clusters**, so that the rows in each group are alike. The standard first example is **market segmentation**: a retailer groups its customers, for example into big spenders and low spenders, so that each group can be sent its own offers.

Nobody defines the groups in advance. In classification, which predicts a category and is covered in [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/), the classes exist before anyone looks at the data, for example "spam" and "not spam". In clustering, the groups are a result of the learning. The algorithm is not told that big spenders exist, and it does not name the groups it finds. It reports only which rows belong together.

Identity and access management has a direct example of clustering, called role mining. Each user's actual permissions form a row of yes and no values. Users whose rows are close are grouped together, and each group is a candidate for a role that nobody designed in advance. A person still has to look at each group and decide whether it matches a real job or is a coincidence.

To group rows, the algorithm needs a way to measure how alike two rows are, and the usual measure is distance.

### The distance between two rows

Each row can be treated as a point, with one coordinate for each feature. A customer described by two features is a point on a plane. Two customers are alike when their points are close together, so how alike they are is measured by how far apart they are. The distance used is the straight-line distance from school geometry, worked out with Pythagoras' theorem.

Take two customers and two features: visits a month, and money spent a month in thousands of rupees. Customer A is (4, 3) and customer B is (8, 6).

```figure
distance
Two customers as two points. The gap in visits is 4 and the gap in spending is 3. The straight line between them is the third side of a right triangle, so its length is 5.
```

$$
d(a, b) = \sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2}
$$

- $a$ and $b$ are the two rows.
- $a_1$ and $b_1$ are their values for the first feature, $a_2$ and $b_2$ for the second.
- $d(a, b)$ is the distance between them. This straight-line distance is called the **Euclidean distance**.

For A and B, worked out by hand:

$$
\begin{aligned}
d(A, B) &= \sqrt{(4 - 8)^2 + (3 - 6)^2} \\
&= \sqrt{(-4)^2 + (-3)^2} \\
&= \sqrt{16 + 9} = \sqrt{25} = 5
\end{aligned}
$$

With more features, the formula gets one more squared difference under the square root for each extra column. A row with 55 features is a point in a space with 55 axes. That space cannot be drawn, but the distance in it is measured with the same loop, whatever the number of features:

```java
// Straight-line distance between two rows.
// a[i] and b[i] are the two rows' values for feature i.
static double distance(double[] a, double[] b) {
    double sum = 0;
    for (int i = 0; i < a.length; i++) {
        double diff = a[i] - b[i];
        sum += diff * diff;
    }
    return Math.sqrt(sum);
}
```

> **Two cautions about distance.** The first is units. Spending is written in thousands here so that both gaps are small numbers. In plain rupees, the spending gap would be 3,000 against a visits gap of 4, and the distance would be decided by spending alone. For this reason, features are usually put on comparable scales before distances are measured. The second caution is that the formula needs numbers that measure an amount. A zip code is written in digits, but the gap between two zip codes is not an amount of anything, so a zip code cannot be used in the formula as it is.

### What makes a good clustering

A good clustering has small distances between rows in the same group and large distances between rows in different groups. The distance between two points in the same cluster is called the **intra-cluster distance**. The distance between points in different clusters is called the **inter-cluster distance**. So the aim of clustering is groups with small intra-cluster distances and large inter-cluster distances.

```figure
clusters
Above: the rows as points, with no labels. Below: the same points sorted into three groups. A short line marks a distance inside one group, and a long line marks a distance between two groups.
```

If the points are customers, the three groups in the lower half are customers who visit rarely and spend little, customers who visit often and spend little, and customers who visit a middling amount and spend a lot. These descriptions were written by a person after looking at the groups. The algorithm only produced three sets of rows. A person has to look at each group and decide whether it means anything useful.

The algorithm also did not decide that three is the right number of groups. The same customers could be split into two groups (big and low spenders), three (big, medium and low) or four. In many methods, the person running the method chooses the number of groups, and there is no answer column to show which choice was right. This is the cost of having no labels. A supervised model can be checked against known answers. A clustering can be judged only by how tight and well separated its groups are, and by whether the groups turn out to be useful.

Three clustering methods are often named: k-means, hierarchical clustering and expectation maximization. How they work is covered in later posts.

## Association: items bought together

**Association** finds items that often occur together. It works on a different kind of table, where each row is a shopping basket: the set of items bought together in one purchase.

| Basket | Items |
| --- | --- |
| 1 | milk, eggs, bread, cheese |
| 2 | milk, eggs |
| 3 | milk, bread, cheese |
| 4 | milk, eggs, tea |
| 5 | bread, tea |

Four baskets contain milk, and three of those four also contain eggs. That pattern can be stated as a rule: people who buy milk tend to buy eggs. A rule can have more than one item on the left, for example: people who buy milk and bread tend to buy cheese. Finding rules like these across millions of baskets is called association, or **association rule learning**. It is the method behind the "customers who bought this item also bought" lists in online shops.

Association and clustering are easy to confuse, because both are about things that go together. They differ in what they relate:

- Clustering relates rows. Its output is groups of customers.
- Association relates items. Its output is rules about products, and it says nothing about which customers are alike.

A rule needs two cautions, both because it comes from counting. First, a rule has a direction. Three of the four baskets with milk have eggs, but all three baskets with eggs have milk. So "milk, then eggs" and "eggs, then milk" are different rules, with different strengths. Second, a rule only counts what happened together. It does not show that buying one item causes someone to buy the other.

## Dimensionality reduction: fewer columns

The number of features in a table is called its **dimensionality**, because each feature is one axis of the space the rows sit in. **Dimensionality reduction** turns a table with many columns into one with fewer columns, while keeping as much as possible of the information the columns held. For example, 55 features might be brought down to 20.

There are three reasons to reduce the number of columns:

- Fewer columns cost less to compute. Every column is carried through every calculation: the distance loop above runs once per feature for every pair of rows. With fewer columns, a model needs less time and less memory, and the model itself is simpler.
- Fewer columns can mean less noise. Some columns carry nothing useful, and some repeat each other, such as height in centimetres and height in inches, or a monthly spend and a yearly spend. A repeated column counts twice in every distance without adding any information.
- Data with two columns can be plotted. A plot has two axes, or perhaps three. Once the data is brought down to two columns, it can be drawn as points, and groups in it can be seen by eye. This use is called visualization.

There are two ways to get fewer columns. The simple way is to drop some columns. The other way is to build new columns, each a mix of several old ones, so that a few new columns hold most of what the many old ones held. This is like lossy compression of an image: the result is smaller and close to the original where it matters, but the original cannot be recovered from it exactly.

The best known method of the second kind is **PCA**, principal component analysis. PCA builds new features, each a weighted sum of the original ones, and orders them by how much of the spread of the data each one captures, and you keep the first few. PCA has a post of its own later. Other methods often listed beside it are kernel PCA, LLE (locally linear embedding) and t-SNE.

## A test phase in unsupervised learning

Supervised learning has two phases. First a model is trained on rows with answers, and then it is given new rows to predict ([training and testing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/04-supervised-learning/)). It might seem that unsupervised learning has only the first phase: you hand over the table and get groups back. In fact it can have the second phase as well, and often does. For clustering, the steps are:

1. Start with unlabelled data, for example a pile of photos of cats and dogs with nothing written on them.
2. Turn each photo into a row of numbers, its features. This step is called **feature extraction**.
3. Run a clustering algorithm on the rows, and ask for two clusters.
4. Later, when a new photo arrives, decide which cluster it belongs to.

Step 4 is the test phase. A simple way to do it uses the centroid of each cluster. The **centroid** is the centre of a cluster: a made-up point whose value for each feature is the average of that feature over the cluster's points. For example, the points (2, 1), (3, 2) and (4, 3) have the centroid (3, 2).

A new point joins the cluster whose centroid is closest to it. Suppose clustering the customers gave two groups: low spenders with centroid (3, 2), and big spenders with centroid (9, 7). A new customer arrives at (5, 3). The distances from the new customer to the two centroids are:

$$
\begin{aligned}
\text{to low spenders } (3, 2) &: \sqrt{2^2 + 1^2} = \sqrt{5} \approx 2.24 \\
\text{to big spenders } (9, 7) &: \sqrt{4^2 + 4^2} = \sqrt{32} \approx 5.66
\end{aligned}
$$

The new customer is closer to the low spenders' centroid, so the customer is placed with the low spenders. Once they are found, the clusters work like a model, because they can place rows they have never seen. Their answers still cannot be checked: there is no known answer for the new customer, so nothing says whether "low spender" was right.

## Spam filters, supervised and unsupervised

Spam filtering is listed as an application of supervised learning and also of unsupervised learning. Both are correct, and which one applies depends on the data you have. If people have marked mails as spam or not spam, you can train a classifier on them, which is supervised learning, as in [the spam filter of the second post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/02-rules-or-learning/). If there are no marks at all, you can still group mails by similarity. A tight cluster of thousands of nearly identical messages sent to unrelated people is suspicious before anyone has labelled any of them. Real filters use both methods.

Other applications usually listed for unsupervised learning are recommendation systems, targeted marketing, campaigning, and organising content, such as grouping news stories about the same event.

## Semi-supervised learning: a few labelled rows

**Semi-supervised learning** is learning from data in which only some rows have a label. Such data is common, because labels are expensive and unlabelled rows are cheap: a person has to write each label, while rows without labels pile up on their own. In a typical case, 20 or 30 of 100 samples have a label and the other 70 or 80 do not. Semi-supervised learning combines an unsupervised step with a supervised one.

The simplest thing to do with 20 labelled rows is to train on those 20 and ignore the rest. The figure shows what that loses.

```figure
semi
Triangles and squares are the few labelled rows, from two classes. Dots are rows with no label. The cross is a new point to be classified. The labelled row nearest to the cross is a square, but the cross lies in the band of dots where the triangles are.
```

Read the figure in two steps.

First, ignore the dots and look only at the triangles, the squares and the cross. The labelled point nearest to the cross is a square. A method that goes by the nearest labelled row would answer "square", and with so few labels it has nothing better to go on.

Then look at the dots. They are not spread evenly: they form two bands with a gap between them. The dots have no labels, but they show the shape of the two groups. The cross lies in the upper band, and every labelled row in the upper band is a triangle. So "triangle" is the far better answer.

In semi-supervised learning, the unlabelled rows show where the groups are, and the few labels say which class each group belongs to. A new point gets the class of the group it falls in, even when the labelled point nearest to it belongs to another class. One common way to do this has three steps:

1. Cluster all the rows, ignoring the labels. This step is unsupervised.
2. Look at the labels inside each cluster, and give the cluster's label to its unlabelled rows.
3. Now every row has a label, so train a classifier on all of them. This step is supervised.

A photo library that recognises faces works this way. You upload a few thousand family photos and label none of them. The service clusters the faces: one face appears in photos 3, 8 and 14, another in photos 4, 8 and 9. This clustering needs nothing from you, but it cannot tell who anybody is. You type one name under one face, and that single label is applied to the whole cluster. From then on you can search every photo by that name.

The method assumes that the groups in the data line up with the classes you care about. If one cluster holds a mix of both classes, giving the whole cluster one label spreads mistakes through it. In the photo library, this happens when the service merges two brothers into one person, and you have to split them by hand.

## What to remember

- Unsupervised learning uses data that has inputs and no answers. It learns the structure of the table itself.
- Clustering groups rows. Nobody defines the groups, names them, or says how many there should be.
- For clustering, each row is treated as a point, and how alike two rows are is measured by the distance between them. The straight-line distance is found by squaring the difference for each feature, adding the squares, and taking the square root.
- A good clustering has small distances inside each group and large distances between groups.
- Association relates items, not rows. It finds rules such as "people who buy X tend to buy Y".
- Dimensionality reduction makes fewer columns, to save computing cost, to remove useless or repeated columns, and to be able to plot the data. PCA is the method to know.
- Clusters can place new rows: each new row joins the cluster with the nearest centroid, which is the average point of the cluster.
- Semi-supervised learning uses many unlabelled rows to find the groups and a few labels to name them.
- With no answer column, there is nothing to check the result against. This is the main weakness of unsupervised learning.

In the third kind of learning, [reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01-draft/06-reinforcement-learning/), there are no answers either. The learner acts and then receives a score, which often arrives some time later.

## Test yourself

1. Customer P visits 2 times a month and spends 1 thousand. Customer Q visits 8 times and spends 9 thousand. What is the distance between them?
2. A shop wants to know which products to place next to each other on a shelf. Is that clustering or association?
3. A clustering of customers gives centroids (2, 2) and (10, 6). To which does a new customer at (7, 4) belong?
4. You have 10,000 support tickets and time to label 200 of them by hand. Which kind of learning fits, and what do the other 9,800 tickets contribute?
5. Someone says a clustering is "92% accurate". What would you ask?

> **Answers.**
> 1. The gaps are 6 and 8. The squares are 36 and 64, the sum is 100, and the distance is 10.
> 2. Association. The question is about items that are bought together, and not about which customers are alike.
> 3. To (2, 2) the gaps are 5 and 2, so the distance is the square root of 29, about 5.39. To (10, 6) the gaps are 3 and 2, so the distance is the square root of 13, about 3.61. The customer belongs to the second cluster.
> 4. Semi-supervised learning. The unlabelled tickets show which tickets group together, so each of the 200 labels can stand for a whole group of tickets instead of one ticket.
> 5. Ask what the clustering was compared with. Accuracy needs known answers to compare with, and clustering has none. Either some labels existed after all, or the number measures something else.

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
<svg viewBox="0 0 360 322" role="img" aria-label="Fourteen plain points in the upper plot become three groups in the lower plot. A short line joins two points of one group, and a long line joins points of two different groups">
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
  <!-- Lower plot: the same points, 170 lower, sorted into three groups -->
  <path class="fig-line" d="M30 188 V300 H350"/>
  <text class="fig-note" x="36" y="182">spent a month</text>
  <text class="fig-text" x="350" y="182" text-anchor="end">2. three groups</text>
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

```html figure=semi
<svg viewBox="0 0 360 232" role="img" aria-label="Unlabelled dots form two bands. Three triangles sit in the upper band and four squares in the lower band. A cross lies in the upper band, although the nearest labelled point to it is a square in the lower band">
  <style>
    .semi-dot { fill: var(--muted); }
    .semi-tri { fill: var(--accent); }
    .semi-sq { fill: var(--fg); }
  </style>
  <path class="fig-line" d="M30 16 V216 H350"/>
  <text class="fig-note" x="36" y="12">feature 2</text>
  <text class="fig-note" x="350" y="230" text-anchor="end">feature 1</text>
  <!-- Upper band: runs from the top left down to the middle -->
  <g class="semi-dot">
    <circle cx="50" cy="40" r="3"/><circle cx="56" cy="82" r="3"/><circle cx="84" cy="44" r="3"/><circle cx="96" cy="66" r="3"/>
    <circle cx="84" cy="90" r="3"/><circle cx="112" cy="40" r="3"/><circle cx="126" cy="78" r="3"/><circle cx="108" cy="96" r="3"/>
    <circle cx="142" cy="58" r="3"/><circle cx="150" cy="84" r="3"/><circle cx="132" cy="106" r="3"/><circle cx="166" cy="70" r="3"/>
    <circle cx="176" cy="94" r="3"/><circle cx="156" cy="116" r="3"/><circle cx="192" cy="82" r="3"/><circle cx="206" cy="100" r="3"/>
    <circle cx="176" cy="128" r="3"/><circle cx="218" cy="92" r="3"/><circle cx="208" cy="124" r="3"/><circle cx="228" cy="112" r="3"/>
  </g>
  <!-- Lower band: along the bottom, then up the right side -->
  <g class="semi-dot">
    <circle cx="52" cy="192" r="3"/><circle cx="70" cy="204" r="3"/><circle cx="88" cy="186" r="3"/><circle cx="124" cy="188" r="3"/>
    <circle cx="140" cy="204" r="3"/><circle cx="158" cy="190" r="3"/><circle cx="176" cy="204" r="3"/><circle cx="214" cy="200" r="3"/>
    <circle cx="232" cy="186" r="3"/><circle cx="250" cy="202" r="3"/><circle cx="268" cy="184" r="3"/><circle cx="286" cy="198" r="3"/>
    <circle cx="304" cy="182" r="3"/><circle cx="324" cy="196" r="3"/><circle cx="300" cy="162" r="3"/><circle cx="320" cy="148" r="3"/>
    <circle cx="298" cy="136" r="3"/><circle cx="326" cy="126" r="3"/><circle cx="330" cy="96" r="3"/><circle cx="308" cy="82" r="3"/>
    <circle cx="332" cy="68" r="3"/><circle cx="314" cy="54" r="3"/>
  </g>
  <!-- The few labelled rows -->
  <g class="semi-tri">
    <path d="M70 56 L77 68 L63 68 z"/>
    <path d="M124 48 L131 60 L117 60 z"/>
    <path d="M60 100 L67 112 L53 112 z"/>
  </g>
  <g class="semi-sq">
    <rect x="191" y="173" width="11" height="11"/>
    <rect x="100" y="194" width="11" height="11"/>
    <rect x="306" y="103" width="11" height="11"/>
    <rect x="300" y="200" width="11" height="11"/>
  </g>
  <!-- The new point, and the labelled point nearest to it -->
  <path class="fig-line" stroke-dasharray="3 3" d="M193 126 L196 172"/>
  <path class="fig-line fig-focus" d="M184 108 L200 124 M200 108 L184 124"/>
  <text class="fig-note" x="204" y="154">nearest label</text>
</svg>
```
