---
title: "[Draft] Unsupervised learning: finding structure"
date: 2026-10-24
description: "Learning from a table with no answer column: groups, items that go together, fewer columns, and what a handful of labels adds."
---

This is the second of the [three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/). In [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/) every row of the table came with its answer: the input x, and the target y that a model should learn to produce. Unsupervised learning is the case where you have x and nothing else.

## The same table, with the answer column removed

Take the records of a retailer's customers (made-up rows, simpler than the one in [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-kinds-of-learning/)). Each row is one customer (a sample), and each column is something measured about them (a feature). Both words are from [the first post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).

| Customer | Visits a month | Spent a month | Family income a month |
| --- | --- | --- | --- |
| A | 4 | 3,000 | 60,000 |
| B | 8 | 6,000 | 150,000 |
| C | 2 | 1,000 | 45,000 |
| D | 9 | 7,000 | 120,000 |

There is no column that says "big spender" or "will leave next month". Nobody has written an answer beside any row. The word for that written answer is a label, so this is unlabelled data.

With no answer to predict, what is left to learn? The table itself. Rows are not scattered evenly: some customers resemble each other, some products are bought together, some columns say nearly the same thing as other columns. ==Unsupervised learning looks for the structure hidden in the x's==, and it comes in three main forms:

| Form | The question it asks | What it relates |
| --- | --- | --- |
| Clustering | Which rows belong together? | Rows (customers) |
| Association | Which items turn up together? | Items (products) |
| Dimensionality reduction | Can fewer columns say the same thing? | Columns (features) |

The retailer's reason for asking is practical. If the customers fall into big spenders and low spenders, each group can be sent its own offers. This is called market segmentation, and it is the standard first example of clustering.

## Clustering: groups nobody defined

Clustering sorts the rows into groups, called clusters, so that the rows in a group are alike. The point that matters is who defines the groups: nobody. In classification (predicting a category, the subject of [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/)) the classes exist before the data is looked at ("spam", "not spam"). In clustering the groups are an output. The algorithm is not told that "big spenders" exist, and it does not name what it finds. It only reports that these rows sit together and those rows sit together.

To do that it needs a way to say how alike two rows are. The usual way is distance.

### The distance between two rows

Treat each row as a point, with one coordinate per feature. A customer with two features is a point on a plane, exactly like a position on a canvas. Two customers are alike when their points are close, so "how alike" becomes "how far apart", and that is the straight-line distance from school geometry: Pythagoras.

Take two customers and two features, visits a month and money spent a month in thousands of rupees. Customer A is (4, 3) and customer B is (8, 6).

```figure
distance
Two customers as two points. The gap in visits is 4 and the gap in spending is 3. The straight line between them is the third side of a right triangle, so its length is 5.
```

$$
d(a, b) = \sqrt{(a_1 - b_1)^2 + (a_2 - b_2)^2}
$$

- $a$ and $b$ are the two rows.
- $a_1$ and $b_1$ are their values for the first feature, $a_2$ and $b_2$ for the second.
- $d(a, b)$ is the distance between them. This straight-line distance has a name: Euclidean distance.

By hand, for A and B:

$$
\begin{aligned}
d(A, B) &= \sqrt{(4 - 8)^2 + (3 - 6)^2} \\
&= \sqrt{(-4)^2 + (-3)^2} \\
&= \sqrt{16 + 9} = \sqrt{25} = 5
\end{aligned}
$$

With more features nothing changes except the number of terms under the square root: one squared difference per column. A row with 55 features is a point in a space with 55 axes, which cannot be drawn but can be measured in the same loop.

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

> **Two things the formula hides.** First, units. I wrote spending in thousands so that both gaps were small numbers. In plain rupees the spending gap would be 3,000 against a visits gap of 4, and the distance would be decided by spending alone. Before distances are measured, features are usually put on comparable scales. Second, the formula needs numbers that mean amounts. A zip code is written in digits, but the gap between two zip codes is not an amount of anything, so it cannot go in as it is.

### What a good grouping is

With distance in hand, the goal of clustering can be said in one sentence: ==distances inside a group should be small, and distances between groups should be large==. The field's words for these are intra-cluster distance (between two points of the same cluster) and inter-cluster distance (between points of different clusters). Tight groups, well apart.

```figure
clusters
Above: the rows as plain points, with no labels. Below: the same points sorted into three groups. One distance inside a group is marked (small) and one between two groups (large).
```

Read the lower half as customers. One group visits rarely and spends little, one visits often and spends little, one visits a middling amount and spends a lot. Those descriptions are mine, made after looking. The algorithm produced three sets of rows and stopped there.

It also did not decide that three was the right number. The same customers could be cut into two groups (big and low spenders), three (big, medium, low) or four. With many methods, the number of groups is something you choose, and there is no answer column to tell you which choice was right. That is the price of having no labels: a supervised model can be marked against known answers, but a clustering can only be judged by how tight and well separated its groups are, and by whether they turn out to be useful.

The methods themselves are for later posts. The names to recognise for now are k-means, hierarchical clustering and expectation maximization.

### An analogy, and where it stops

An error tracker receives a million log lines a day and shows you forty groups: "these 3,000 lines are the same problem". Nobody wrote the list of forty problems in advance. The groups came out of the lines themselves, by similarity. In my own area the same thing has a name, role mining: take every user's actual permissions as a row of yes and no values, group the users whose rows are close, and the groups that fall out are candidates for roles that nobody had designed. Clustering is that operation, for any table.

Where it stops: an error tracker usually groups by a rule someone wrote, such as a hash of the stack trace, so two lines either match or they do not. Clustering has no such rule. It works from a graded distance, a line can sit between two groups, and the groups come with no promise that they mean anything. A role found by mining still needs a person to look at it and say whether it is a real job or a coincidence.

## Association: people who buy X tend to buy Y

The second form asks a different question of a different table. The rows are now shopping baskets, and each basket is the set of items bought together:

| Basket | Items |
| --- | --- |
| 1 | milk, eggs, bread, cheese |
| 2 | milk, eggs |
| 3 | milk, bread, cheese |
| 4 | milk, eggs, tea |
| 5 | bread, tea |

Four baskets contain milk, and three of those four also contain eggs. That is a pattern worth stating as a rule: people who buy milk tend to buy eggs. Rules can have more than one item on the left: people who buy milk and bread tend to buy cheese. Finding rules like these across millions of baskets is called association, or association rule learning. It is what sits behind "customers who bought this item also bought".

It is easy to blur this with clustering, since both are about things that go together. The difference is what is being related:

- Clustering relates **rows**. Its output is groups of customers.
- Association relates **items**. Its output is rules about products, and it says nothing about which customers are alike.

Two cautions that follow from the counting. A rule has a direction: three of four milk baskets have eggs, and here all three egg baskets have milk, so "milk, then eggs" and "eggs, then milk" are different rules with different strengths. And a rule is a count of what happened together, not a cause.

## Fewer columns: dimensionality reduction

The third form works on the columns. The number of features is called the dimensionality of the data, because each feature is one axis of the space the rows sit in. Dimensionality reduction turns a table with many columns into one with fewer, while keeping as much as possible of what the columns said. For example, 55 features brought down to 20.

Why would anyone throw columns away? Three reasons.

- **Cost.** Every column is carried through every calculation: the distance loop above runs once per feature for every pair of rows. Fewer columns means less time, less memory and a simpler model.
- **Noise.** Some columns carry nothing useful, and some repeat each other: height in centimetres and height in inches, or a monthly spend and a yearly spend. A repeated column counts twice in every distance without adding any information.
- **Being able to see it.** A plot has two axes, perhaps three. Brought down to two columns, the data can be drawn as points, and groups in it can be seen by eye. This use is called visualization.

There are two ways to get fewer columns. The simple one is to drop some. The other is to build new columns, each one a mix of several old ones, so that a few new columns hold most of what the many old ones held. It is lossy compression for a table: smaller, close to the original where it matters, and not reversible.

The best known method of the second kind is PCA, principal component analysis. In one line: it builds new features, each a weighted sum of the original ones, ordered by how much of the spread of the data each one captures, and you keep the first few. It gets a post of its own later, and the name is enough for now. Others you may see listed beside it are kernel PCA, LLE (locally linear embedding) and t-SNE.

## Does unsupervised learning have a test phase?

Supervised learning has two phases: train a model on rows with answers, then give it new rows and see what it predicts ([training and testing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-supervised-learning/)). It would be natural to think that unsupervised learning has only the first: hand over the table, get groups, done.

It can have the second as well, and often does. The steps for clustering are:

1. Start with unlabelled data: say, a pile of photos of cats and dogs, with nothing written on them.
2. Turn each photo into a row of numbers (feature extraction).
3. Run a clustering algorithm on the rows. Ask for two clusters.
4. Later, a new photo arrives. Decide which cluster it belongs to.

Step 4 is the test phase. The simple way to do it uses the centroid of each cluster. A centroid is the centre of a cluster: a made-up point whose value for each feature is the average of that feature over the cluster's points. The points (2, 1), (3, 2) and (4, 3) have the centroid (3, 2).

A new point joins the cluster whose centroid is closer. Suppose clustering the customers gave two groups, low spenders with centroid (3, 2) and big spenders with centroid (9, 7), and a new customer arrives at (5, 3):

$$
\begin{aligned}
\text{to low spenders } (3, 2) &: \sqrt{2^2 + 1^2} = \sqrt{5} \approx 2.24 \\
\text{to big spenders } (9, 7) &: \sqrt{4^2 + 4^2} = \sqrt{32} \approx 5.66
\end{aligned}
$$

The new customer is a low spender. So the clusters, once found, behave like a model: they can place rows they have never seen. What is still missing is a mark. With no known answer for the new customer, nothing says whether "low spender" was right.

## Where spam filters fit

Spam filtering is listed as an application of supervised learning and also of unsupervised learning. Both are true, because it depends on what data you have. With mails that people have marked as spam or not spam, you train a classifier: supervised, as in [the spam filter of the second post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-rules-or-learning/). With no marks at all, you can still group mails by similarity, and a tight cluster of thousands of nearly identical messages sent to unrelated people is suspicious before anyone has labelled a single one. Real filters use both.

The other applications usually listed for unsupervised learning are recommendation systems, targeted marketing, campaigning, and organising content such as grouping news stories about the same event.

## A few labels and many blanks: semi-supervised learning

Labels are expensive, because a person has to write each one. Rows without labels are cheap, because they pile up on their own. So the common real situation is in between: of 100 samples, 20 or 30 have a label and the other 70 or 80 do not. Learning from such partly labelled data is called semi-supervised learning, and it works by combining the two kinds: an unsupervised step and a supervised one.

The obvious thing to do with 20 labelled rows is to train on those 20 and throw the rest away. The picture shows what that loses.

```figure
semi
Triangles and squares are the few labelled rows, of two classes. Dots are rows with no label. The cross is a new point to be classed. The labelled row nearest to it is a square, but the cross lies inside the band of dots that the triangles sit in.
```

Look at it in two passes.

First, ignore the dots, and see only the triangles, the squares and the cross. The nearest labelled point to the cross is a square. A method that goes by the nearest labelled row would answer "square", and with so few labels it has nothing better to go on.

Now look at the dots. They are not spread evenly: they form two bands with a gap between them. The dots carry no labels, but they show the shape of the two groups. The cross lies in the upper band, and every label in the upper band is a triangle. The far better answer is "triangle".

That is the whole idea: ==the unlabelled rows show where the groups are, and the few labels say what each group is called==. A new point is classed by the group it falls in, not only by the labelled point that happens to be nearest. One common way to do it, in steps:

1. Cluster all the rows, ignoring the labels (unsupervised).
2. Look at the labels inside each cluster, and give the cluster's label to its unlabelled rows.
3. Now every row has a label, so train a classifier on them all (supervised).

A photo library does exactly this. You upload a few thousand family photos and label none of them. The service clusters the faces: this face appears in photos 3, 8 and 14, that face in photos 4, 8 and 9. That part is clustering, and it needs nothing from you. But it cannot know who anybody is. You type one name under one face, and that single label is applied to the whole cluster. From then on you can search every photo by name.

Where it breaks: it rests on the assumption that the groups in the data line up with the classes you care about. If one cluster holds a mix of both classes, spreading a label through it spreads mistakes. In the photo library that is the moment it merges two brothers into one person, and you have to split them by hand.

## What to remember

- Unsupervised learning has inputs and no answers. It learns the structure of the table itself.
- Clustering groups rows. Nobody defines the groups, names them, or says how many there should be.
- A row is a point, and likeness is distance. Straight-line distance is one squared difference per feature, summed, then a square root.
- A good clustering has small distances inside a group and large distances between groups.
- Association relates items, not rows: people who buy X tend to buy Y.
- Dimensionality reduction makes fewer columns, for cost, for noise and to be able to plot. PCA is the name to know.
- Clusters can place new rows: assign each to the nearest centroid, the average point of a cluster.
- Semi-supervised learning uses many unlabelled rows to find the groups and a few labels to name them.
- With no answer column, there is nothing to mark the result against. That is the standing weakness of everything in this post.

The third kind of learning, where the answer arrives late and only as a score, is [reinforcement learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-reinforcement-learning/).

## Test yourself

1. Customer P visits 2 times a month and spends 1 thousand. Customer Q visits 8 times and spends 9 thousand. What is the distance between them?
2. A shop wants to know which products to place next to each other on a shelf. Is that clustering or association?
3. A clustering of customers gives centroids (2, 2) and (10, 6). To which does a new customer at (7, 4) belong?
4. You have 10,000 support tickets and time to label 200 of them by hand. Which kind of learning fits, and what do the other 9,800 tickets contribute?
5. Someone says a clustering is "92% accurate". What would you ask?

> **Answers.**
> 1. The gaps are 6 and 8. The squares are 36 and 64, the sum is 100, and the distance is 10.
> 2. Association. The question is about items that are bought together, not about which customers are alike.
> 3. To (2, 2) the gaps are 5 and 2, so the distance is the square root of 29, about 5.39. To (10, 6) the gaps are 3 and 2, so it is the square root of 13, about 3.61. The customer belongs to the second cluster.
> 4. Semi-supervised learning. The unlabelled tickets show which tickets group together, so each of the 200 labels can stand for a whole group and not for one ticket.
> 5. Accurate against what? Accuracy needs known answers to compare with, and clustering has none. Either some labels existed after all, or the number measures something else.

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
