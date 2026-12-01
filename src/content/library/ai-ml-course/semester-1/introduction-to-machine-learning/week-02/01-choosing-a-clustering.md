---
title: "[Draft] Choosing a clustering, and the rest of unsupervised learning"
date: 2026-10-31
description: "How many clusters to make, and whether a row may belong to more than one, are chosen by a person from the question asked of the data. Clusters can then place a new row by its nearest centroid, and data with thousands of columns can first be cut down to a few."
---

Clustering sorts rows that have no label into groups of similar rows, called clusters. [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) covers the aim of a clustering (small distances between rows in the same cluster, large distances between clusters), hard and soft clustering, and how a clustering is scored. A clustering algorithm does not make every decision by itself. A person chooses how many clusters to ask for, whether a row may belong to more than one cluster, and which features describe each row, and afterwards reads the clusters and names them. Each of these choices depends on the question being asked of the data, so the same data can be clustered in several ways, each right for its own question. Once clusters have been found, they can place new rows, as a trained model does. When the rows have too many columns to cluster or to look at, the columns can first be reduced to a few.

## Hard and soft clustering, written as numbers

In hard clustering each row belongs to exactly one cluster. In soft clustering each row has a share in every cluster, such as 0.3 in one and 0.7 in the other. The two are easiest to compare when their results are written down as numbers.

Number the clusters from 1 to $K$, where $K$ is the number of clusters. A hard clustering gives each row one cluster number. For row $i$ the number is written $c_i$, and $c_i \in \{1, 2, \dots, K\}$, which reads "$c_i$ is one of the numbers 1 to $K$". The same result can be written as a row of $K$ values, one for each cluster, with a 1 for the row's own cluster and 0 for every other.

A soft clustering gives row $i$ a share in every cluster $k$, written $r_{ik}$. The shares follow two rules:

$$
0 \le r_{ik} \le 1 \qquad \text{and} \qquad \sum_{k=1}^{K} r_{ik} = 1
$$

- $r_{ik}$ is the share of row $i$ in cluster $k$.
- The first rule says that each share lies between 0 and 1.
- The second rule says that the shares of one row, added over all $K$ clusters, come to 1. The symbol $\sum$ means "add up", here for $k$ from 1 to $K$.

A Gaussian mixture model ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) is the usual way to get a soft clustering, and in it $r_{ik}$ is the probability that row $i$ belongs to cluster $k$. Here are four rows clustered both ways, with $K = 3$:

| Row | Hard: $c_i$ | Hard, one value per cluster | Soft: $r_{i1}$, $r_{i2}$, $r_{i3}$ |
| --- | --- | --- | --- |
| A | 1 | 1, 0, 0 | 0.8, 0.1, 0.1 |
| B | 2 | 0, 1, 0 | 0.2, 0.7, 0.1 |
| C | 2 | 0, 1, 0 | 0.1, 0.6, 0.3 |
| D | 3 | 0, 0, 1 | 0.05, 0.35, 0.6 |

Hard clustering is the special case of soft clustering in which every share is 0 or 1. Going the other way, a soft result is made hard by putting each row in the cluster where its share is largest, or by a cut-off a person sets, as [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) shows; in the table, the largest soft share in each row picks the same cluster as the hard column. Row D shows what the soft result holds that the hard one drops: D goes to cluster 3, but it has a large share in cluster 2 as well.

Whether the result is hard or soft does not decide how $K$ is set; the algorithm does.

## How many clusters

Many clustering algorithms need $K$ before they start. k-means, whose "k" is this number ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)), gives a hard clustering and needs it. So does a Gaussian mixture model, which gives a soft one, and so does spectral clustering, another common algorithm. Choosing $K$ is one of the hardest parts of clustering. For k-means, the elbow in the sum of squared errors, described in the same post, gives a hint: the number of clusters after which one more cluster lowers the error only a little. A person reading the clusters still makes the decision. Supervised learning does not have this problem. Its classes are the different values in the label column, so a spam filter trained on mail marked "spam" or "not spam" has two classes, known before training starts. Without a label column, the number has to come from the problem being solved.

The right number depends on the level of detail wanted ([Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)): one common coarse map of the brain has five regions (the frontal, parietal, temporal and occipital lobes, and the cerebellum), and a finer one has fifty. A wrong number usually shows up only when a person reads the result. Brain scans can be clustered into regions, with one row for each small piece of the brain and the measurements taken there as its features. Suppose the scans are clustered into six clusters, where the coarse map has five. Reading them, a person finds that four of the clusters match the frontal, parietal and temporal lobes and the cerebellum, one each, and that the occipital lobe has come out as two clusters. Those two are parts of one region, a level further down the brain's map of regions than the other four. The person merges them and keeps five clusters. The algorithm could not have known this: it made the six groups as tight as it could, and only a person who knows the brain can see that one split is at a different level from the rest.

Not every clustering algorithm needs $K$ at the start. Two common ones do without it, though each leaves a choice to a person in another form:

- Hierarchical clustering starts with every row as a cluster of its own and keeps merging the two closest clusters until one is left. The merges form a tree. Cutting the tree near the top gives a few large clusters, and cutting it lower gives many small ones. So $K$ is chosen afterwards, by deciding where to cut. Each cut gives a hard clustering.
- DBSCAN treats a cluster as a dense region of rows with sparser space around it. A person gives it a distance and a minimum number of rows, and a row is in a dense region when at least that many rows lie within that distance of it. DBSCAN finds as many clusters as there are dense regions, and leaves the rows in sparse places out of every cluster, as noise. The number of clusters is a result, and the person's choice is what counts as close. Its clusters are hard as well: each row is in one cluster or in none.

A news site such as Google News shows the shape that hierarchical clustering gives. It collects articles from many sources, groups the articles that report the same event into one story, and arranges stories under broader topics. Grouping articles into stories is clustering: new events happen every day, so there are no labels to learn them from. The result is groups inside groups, and how far down to go (a few broad topics, or many single stories) is the same choice as where to cut a tree.

## The same data, grouped two ways

Hard clustering gives each row one definite cluster, so it can look like the right choice for any problem that ends in a decision. What decides between hard and soft is the question asked of the data, and the same data can call for either.

Areas of the brain, measured in the same patients, can be grouped in two such ways. Asked which half of the brain each area is in, the answer is a hard clustering into two clusters, left and right: every area is in exactly one half, and the border between the halves is clean. Asked which sense each area serves (touch, hearing, sight), the answer is a different set of clusters, and each one runs across both halves, because each sense has areas in the left half and in the right half. Some areas also respond to more than one sense, such as sight and hearing together, so they belong partly to two clusters, and a soft clustering describes them better.

```figure
brain
The same six areas of the brain grouped two ways. By half, each cluster holds one side. By sense, each cluster holds one area from each side. The picture shows only the hard part: an area that serves two senses would sit partly in two rings.
```

The data is the same in both pictures: the same areas, measured in the same patients. The question has changed, and the grouping and the kind of clustering change with it. A clustering cannot be judged right or wrong on its own, only against the question it was made for.

## Spam, with labels and without

Spam filtering appears among the uses of supervised learning and among the uses of unsupervised learning. That can look like a contradiction, because "spam" or "not spam" is exactly the kind of answer a label holds. What decides the kind of learning is whether the mail at hand comes with that answer attached.

Both versions start the same way. Each mail is turned into a row of numbers, its features, a step called feature extraction, which [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains. The mails then form a table with one row per mail and one column per feature. Here are a few rows of such a table, with made-up features:

| Mail | Links | Words such as "free" or "winner" | Sender in contacts | Label |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | yes | not spam |
| 2 | 7 | 5 | no | spam |
| 3 | 1 | 0 | yes | not spam |
| 4 | 4 | 3 | no | spam |

**With labels.** A person has marked at least some of the mails as spam or not spam, which gives the table its Label column. A classifier, the kind of model that gives each row a category, learns from these rows which values of the features go with each label. When a new mail arrives, the same features are extracted from it, the classifier gives it a label, and the label decides whether the mail goes to the inbox or to the spam folder. This is supervised learning, and most spam filters work this way.

**Without labels.** The table is the same, without the Label column. A clustering algorithm sorts the mails into two clusters by how alike their features are. Suppose 50 mails come out as one cluster of 30 and one of 20. A person reads a sample of the mails in each cluster. Most of those in the cluster of 20 are spam, so it is named the spam cluster, and the cluster of 30 is named the not-spam cluster. The names are given after the clustering, by a person. The algorithm used no label at any point.

```figure
spam
Spam filtering two ways. Above, labelled mail trains a classifier that sorts each new mail. Below, unlabelled mail is clustered, and a person reads the clusters and names them.
```

The same mails are a supervised problem when the table has a label column and an unsupervised one when it does not. The version without labels has a weakness. A clustering algorithm groups the mails by the strongest pattern in their features, and nothing makes that pattern the difference between spam and not spam. The two clusters could just as well separate work mail from personal mail, or newsletters from everything else, and only reading the clusters shows which split was found. With labels, the classifier is shown exactly which difference to learn. So clustering is the fallback when no labels exist, and spam is filtered with labels wherever they can be had.

This raises the question of whether a filter starts supervised and then moves to unlabelled mail through A/B testing. A/B testing is a different thing: a comparison of two live versions of a system, such as two versions of a filter, made by giving each to a different group of users and measuring which does better. It is a way to test a change before giving it to everyone, and it does not turn unlabelled mail into training data. The two kinds of learning can be combined in another way. Clustering a large pile of unlabelled mail and reading a few mails from each cluster is a quick way to label many mails at once, and those labels can then train a classifier. Learning from a few labelled rows and many unlabelled ones is the subject of [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/).

## Why spam filters fall behind

[Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) shows a spam filter retrained in a loop as people mark new mail. The people who send spam keep changing their methods, so the filter is always a little behind: it cannot catch a new trick until mail that uses the trick has been labelled and the filter trained on it. The same limit holds for every learning method: no model learns a pattern before it has seen examples of it. Online learning, which updates a model with each new record as it arrives, shortens the wait, but each update still comes from a record that has been seen. [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) explains how often a model can be updated, and gives the name for a change in the patterns behind the data: concept drift.

## The unsupervised workflow

Unsupervised learning follows [the same steps as supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), except that it starts from data with no labels. Pictures of cats and dogs, with nothing written on them, show the steps:

1. Extract features. A picture cannot be used as it is, so each one is turned into a row of numbers. For cats and dogs the features could be colour, the size of the face, the distance from the nose to the eyes, eye colour, the shape of the nose and of the ears, the length of the snout, height, weight and the length of the tail. Someone who knows animals well could suggest better ones.
2. Cluster. A clustering algorithm sorts the rows into two clusters. This is the training phase: the clusters are learned from the data at hand.
3. Name the clusters. A person looks at the pictures in each cluster. One cluster holds only cats, so it is named the cat cluster. Most of the pictures in the other are dogs, so it is named the dog cluster.
4. Place new pictures. When a new picture arrives, the same features are extracted from it, and it is put in one of the two clusters. This is the test phase, and a new cat should land in the cat cluster.

```figure
workflow
Training finds the clusters, and a person names them. Testing puts each new picture through the same feature extraction and places it in the cluster with the nearest centroid.
```

Unsupervised learning can have a test phase, then, and often does. Once the clusters exist, they can place rows they have never seen, as a trained model does. Here the test phase means using the clusters on new rows; nothing is scored, because there are no labels to compare with. The usual way uses each cluster's centroid: its centre, the average of its rows feature by feature, as [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains. A new row goes to the cluster whose centroid is nearest.

Here is a small case worked by hand, with two of the features, weight in kilograms and the length of the snout in centimetres, and six pictures that have already been clustered:

| Picture | Weight (kg) | Snout (cm) | Cluster |
| --- | --- | --- | --- |
| P1 | 3 | 2 | cat |
| P2 | 5 | 3 | cat |
| P3 | 4 | 4 | cat |
| P4 | 18 | 9 | dog |
| P5 | 22 | 8 | dog |
| P6 | 20 | 10 | dog |

Each centroid is the average weight and the average snout length of its cluster:

$$
\begin{aligned}
\text{cat centroid} &= \left( \frac{3 + 5 + 4}{3}, \frac{2 + 3 + 4}{3} \right) = (4, 3) \\
\text{dog centroid} &= \left( \frac{18 + 22 + 20}{3}, \frac{9 + 8 + 10}{3} \right) = (20, 9)
\end{aligned}
$$

A new picture comes in with a weight of 6 and a snout of 4, the point (6, 4). Its distance to each centroid is the straight-line (Euclidean) distance: square the difference in each feature, add the squares, and take the square root.

$$
\begin{aligned}
d(\text{new}, \text{cat centroid}) &= \sqrt{(6 - 4)^2 + (4 - 3)^2} = \sqrt{4 + 1} = \sqrt{5} \approx 2.24 \\
d(\text{new}, \text{dog centroid}) &= \sqrt{(6 - 20)^2 + (4 - 9)^2} = \sqrt{196 + 25} = \sqrt{221} \approx 14.87
\end{aligned}
$$

Here $d(a, b)$ is the distance between the points $a$ and $b$. The new picture is far nearer the cat centroid, so it goes in the cat cluster.

```figure
centroids
The six pictures as points, with each cluster's centroid marked by a cross. The new picture is 2.24 from the cat centroid and 14.87 from the dog centroid.
```

In code, the test phase is a loop over the centroids that keeps the nearest one. It uses the `distance` method from [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/):

```java
// Test phase: put a new row in the cluster whose centroid is nearest.
// centroids[k] is the average row of cluster k, found in training.
// k counts from 0, so cluster 1 in the text is index 0 here.
static int nearestCluster(double[] row, double[][] centroids) {
  int best = 0;
  double bestDistance = Double.MAX_VALUE;
  for (int k = 0; k < centroids.length; k++) {
    double d = distance(row, centroids[k]); // Euclidean distance
    if (d < bestDistance) {
      bestDistance = d;
      best = k;
    }
  }
  return best; // a cluster index; "cat" or "dog" is a name a person gave it
}
```

The answer can be wrong, and nothing shows it. A small dog with a short snout, at (7, 4), is about 3.16 from the cat centroid and about 13.93 from the dog centroid, so it is put with the cats. The dog cluster was learned from large dogs, and in weight and snout length this dog looks like a cat. Telling them apart needs a feature that differs between cats and dogs of every size. The new picture also has no label to compare with, so the mistake goes unnoticed unless a person looks. The clusters can only be as good as the features chosen in step 1.

## Dimensionality reduction: fewer columns

Some data has far more columns than anyone can look at, or than most algorithms can use well. Gene data is the usual example. A laboratory test can measure how active each of the roughly 20,000 human genes is in a sample of tissue, so a study of 500 people gives a table with 500 rows and 20,000 columns, one column per gene: 40 times as many columns as rows.

Each column is one axis of the space in which the rows sit as points, the space in which distances are measured, so the number of columns is called the **dimensionality** of the data. **Dimensionality reduction** turns a table with many columns into one with fewer columns, while keeping as much as possible of the information the columns held. It uses no label, only the columns themselves, so it is unsupervised, and it is often run before clustering. Brought down to two columns, the rows can be drawn as points on a plot and looked at during exploratory data analysis, the close look at the data before any model is trained ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). Fewer columns also cost less to work with and leave fewer chances for patterns that hold only by chance, the small n, large p problem that [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) explains.

```figure
genes
A table of 500 people and 20,000 genes is far wider than it is tall. Reduced to two columns, the same 500 rows can be drawn as points, and groups among them can be seen.
```

The columns cannot be dropped at random, because the genes that tell the most could be among those dropped. A reduction is chosen with care, in one of two ways. One way keeps some of the original columns and drops the rest, for example the columns that are near copies of others. Such a column is a redundant feature, one that can be worked out from other features, as [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains, and [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) shows two genes of which one is about twice the other in every patient. The other way builds a few new columns, each made from many of the old ones. When two columns move together only roughly, one new column made from both, such as a weighted sum of the two, keeps most of what they said.

**Principal component analysis** (PCA) builds new columns in this way: each new column is a weighted sum of all the original columns, and the new columns are ordered by how much of the spread of the data (how much the rows differ from one another) each one captures, so keeping the first few keeps most of the information. t-SNE, described in [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), draws rows with many columns as points on a flat picture, and drawing the reduced data in this way is also how a person judges whether a reduction has kept what was wanted. This subject names these methods and does not teach how they work.

## What to remember

- Hard clustering gives each row one cluster number $c_i$. Soft clustering gives each row a share $r_{ik}$ in every cluster, each between 0 and 1, adding up to 1. Taking the largest share turns soft into hard.
- Whether a clustering is hard or soft does not decide how $K$ is set; the algorithm does. k-means and Gaussian mixture models need $K$ before they start, and the elbow in the SSE gives a hint. Hierarchical clustering and DBSCAN do not, but they still leave a choice to a person: where to cut the tree, or what counts as close.
- A person reads every clustering, names its clusters, and merges clusters that turn out to be parts of one group.
- The same data can be grouped in different ways for different questions. The question decides the grouping, and whether hard or soft fits.
- Spam filtering is supervised when the mail has labels and unsupervised when it does not. Without labels, a person names the clusters afterwards, and the clusters may not split spam from the rest at all.
- A model learns only patterns it has seen examples of, so a spam filter falls behind new kinds of spam until it is trained on them.
- Unsupervised learning has a test phase too: a new row goes to the cluster with the nearest centroid. The clusters are only as good as the features.
- Dimensionality reduction turns many columns into a few, using no label. Columns are not dropped at random: redundant ones can go, or PCA builds new columns from weighted sums of the old ones.

## Test yourself

1. A soft clustering gives a row the shares 0.2, 0.5 and 0.3 in clusters 1, 2 and 3. What is $c_i$ if the result is made hard? Could another row have the shares 0.6, 0.5 and 0.1?
2. Someone says that soft clustering does not need the number of clusters to be chosen, because each row can belong to several clusters. Is that right?
3. A company has 2,000 support requests, none of them sorted, and wants to find the ones about billing. How could clustering help, and what must a person still do?
4. With the cat centroid at (4, 3) and the dog centroid at (20, 9), which cluster does a new picture at (15, 6) go to?
5. A table has 300 rows and 5,000 columns. Give two reasons to reduce its columns, and say why the columns should not be dropped at random.

> **Answers.**
>
> 1. $c_i = 2$, because 0.5 is the largest share. No: the shares 0.6, 0.5 and 0.1 add up to 1.2, and the shares of one row must add up to 1.
> 2. No. Whether the result is hard or soft does not decide how $K$ is set; the algorithm does. A Gaussian mixture model, which gives a soft clustering, needs $K$ before it starts, just as k-means does, while hierarchical clustering and DBSCAN do not take it.
> 3. Extract features from each request, such as the words it uses, cluster the requests, and read a sample from each cluster. A person names the clusters, and a cluster that is mostly about billing holds the requests wanted. The person must also check that the clusters split the requests by topic at all, and may need to try another number of clusters.
> 4. The gaps to the cat centroid are 11 and 3, so the distance is $\sqrt{130} \approx 11.40$. The gaps to the dog centroid are 5 and 3, so the distance is $\sqrt{34} \approx 5.83$. The picture goes to the dog cluster.
> 5. Any two of these: to draw the data and see it, to remove redundant columns, to save work, and to avoid patterns that hold only by chance when the columns far outnumber the rows. Dropping columns at random could throw away the ones that carry the most information.

## Figures

```html figure=brain
<svg viewBox="0 0 360 172" role="img" aria-label="Six brain areas, for touch, hearing and sight in the left half and in the right half, drawn twice. On the left they are grouped by half: one ring holds the three left areas and another holds the three right areas, two clusters. On the right they are grouped by sense: three rings, each holding the left and the right area for one sense, three clusters.">
  <text class="fig-text" x="93" y="14" text-anchor="middle">Grouped by half</text>
  <text class="fig-text" x="266" y="14" text-anchor="middle">Grouped by sense</text>
  <!-- Left panel: one ring round each half -->
  <text class="fig-note" x="52" y="31" text-anchor="middle">left</text>
  <text class="fig-note" x="134" y="31" text-anchor="middle">right</text>
  <rect class="fig-box" x="22" y="42" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="22" y="82" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="22" y="122" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="104" y="42" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="104" y="82" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="104" y="122" width="60" height="24" rx="3"/>
  <text class="fig-text" x="52" y="58" text-anchor="middle">touch</text>
  <text class="fig-text" x="52" y="98" text-anchor="middle">hearing</text>
  <text class="fig-text" x="52" y="138" text-anchor="middle">sight</text>
  <text class="fig-text" x="134" y="58" text-anchor="middle">touch</text>
  <text class="fig-text" x="134" y="98" text-anchor="middle">hearing</text>
  <text class="fig-text" x="134" y="138" text-anchor="middle">sight</text>
  <rect class="fig-line fig-focus" x="14" y="37" width="76" height="114" rx="8"/>
  <rect class="fig-line fig-focus" x="96" y="37" width="76" height="114" rx="8"/>
  <text class="fig-note" x="93" y="168" text-anchor="middle">two clusters</text>
  <!-- Right panel: one ring round each sense, across both halves -->
  <text class="fig-note" x="225" y="31" text-anchor="middle">left</text>
  <text class="fig-note" x="307" y="31" text-anchor="middle">right</text>
  <rect class="fig-box" x="195" y="42" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="195" y="82" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="195" y="122" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="277" y="42" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="277" y="82" width="60" height="24" rx="3"/>
  <rect class="fig-box" x="277" y="122" width="60" height="24" rx="3"/>
  <text class="fig-text" x="225" y="58" text-anchor="middle">touch</text>
  <text class="fig-text" x="225" y="98" text-anchor="middle">hearing</text>
  <text class="fig-text" x="225" y="138" text-anchor="middle">sight</text>
  <text class="fig-text" x="307" y="58" text-anchor="middle">touch</text>
  <text class="fig-text" x="307" y="98" text-anchor="middle">hearing</text>
  <text class="fig-text" x="307" y="138" text-anchor="middle">sight</text>
  <rect class="fig-line fig-focus" x="187" y="37" width="158" height="34" rx="8"/>
  <rect class="fig-line fig-focus" x="187" y="77" width="158" height="34" rx="8"/>
  <rect class="fig-line fig-focus" x="187" y="117" width="158" height="34" rx="8"/>
  <text class="fig-note" x="266" y="168" text-anchor="middle">three clusters</text>
</svg>
```

```html figure=spam
<svg viewBox="0 0 360 240" role="img" aria-label="Two ways to filter spam. With labels: a table of mails with feature columns and a label column trains a classifier, and a new mail goes through the classifier, which sends it to the inbox or the spam folder. Without labels: the same table with no label column goes into a clustering algorithm, which makes two clusters of 30 and 20 mails. A person reads them and names the cluster of 30 not spam and the cluster of 20 spam.">
  <defs>
    <marker id="spam-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="10" y="14">With labels</text>
  <!-- A table of mails: four feature columns, then the label column -->
  <rect class="fig-box" x="10" y="26" width="90" height="44"/>
  <path class="fig-line" d="M10 37 H100 M10 48 H100 M10 59 H100 M28 26 V70 M46 26 V70 M64 26 V70"/>
  <rect class="fig-line fig-focus" x="82" y="26" width="18" height="44"/>
  <text class="fig-note" x="10" y="84">features + label</text>
  <rect class="fig-box" x="130" y="32" width="84" height="32" rx="4"/>
  <text class="fig-text" x="172" y="52" text-anchor="middle">Classifier</text>
  <path class="fig-line" d="M100 48 H128" marker-end="url(#spam-arrow)"/>
  <rect class="fig-box" x="130" y="88" width="84" height="26" rx="4"/>
  <text class="fig-text" x="172" y="105" text-anchor="middle">New mail</text>
  <path class="fig-line" d="M172 88 V66" marker-end="url(#spam-arrow)"/>
  <rect class="fig-box fig-focus" x="246" y="32" width="104" height="32" rx="4"/>
  <text class="fig-text" x="298" y="45" text-anchor="middle">inbox or</text>
  <text class="fig-text" x="298" y="58" text-anchor="middle">spam folder</text>
  <path class="fig-line" d="M214 48 H244" marker-end="url(#spam-arrow)"/>
  <text class="fig-note" x="10" y="140">Without labels</text>
  <!-- The same table with no label column -->
  <rect class="fig-box" x="10" y="152" width="72" height="44"/>
  <path class="fig-line" d="M10 163 H82 M10 174 H82 M10 185 H82 M28 152 V196 M46 152 V196 M64 152 V196"/>
  <text class="fig-note" x="10" y="210">features only</text>
  <rect class="fig-box" x="130" y="158" width="84" height="32" rx="4"/>
  <text class="fig-text" x="172" y="178" text-anchor="middle">Clustering</text>
  <path class="fig-line" d="M82 174 H128" marker-end="url(#spam-arrow)"/>
  <ellipse class="fig-line" cx="262" cy="156" rx="22" ry="13"/>
  <text class="fig-text" x="262" y="160" text-anchor="middle">30</text>
  <ellipse class="fig-line fig-focus" cx="262" cy="194" rx="22" ry="13"/>
  <text class="fig-text" x="262" y="198" text-anchor="middle">20</text>
  <path class="fig-line" d="M214 168 L238 159" marker-end="url(#spam-arrow)"/>
  <path class="fig-line" d="M214 180 L238 190" marker-end="url(#spam-arrow)"/>
  <text class="fig-text" x="292" y="160">not spam</text>
  <text class="fig-text" x="292" y="198">spam</text>
  <text class="fig-note" x="350" y="232" text-anchor="end">a person reads each cluster and names it</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 360 166" role="img" aria-label="Training: pictures with no labels go through feature extraction into a clustering algorithm, which makes two clusters, and a person names them cats and dogs. Test: a new picture has the same features extracted and is placed in the cluster with the nearest centroid, here the cat cluster. A dashed arrow shows that the centroids come from the clusters found in training.">
  <defs>
    <marker id="workflow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="6" y="14">Training: find the clusters</text>
  <rect class="fig-box" x="6" y="24" width="76" height="40" rx="4"/>
  <text class="fig-text" x="44" y="41" text-anchor="middle">Pictures,</text>
  <text class="fig-text" x="44" y="55" text-anchor="middle">no labels</text>
  <rect class="fig-box" x="100" y="24" width="78" height="40" rx="4"/>
  <text class="fig-text" x="139" y="41" text-anchor="middle">Feature</text>
  <text class="fig-text" x="139" y="55" text-anchor="middle">extraction</text>
  <rect class="fig-box" x="196" y="24" width="78" height="40" rx="4"/>
  <text class="fig-text" x="235" y="48" text-anchor="middle">Clustering</text>
  <ellipse class="fig-line" cx="322" cy="30" rx="32" ry="12"/>
  <text class="fig-text" x="322" y="34" text-anchor="middle">1: cats</text>
  <ellipse class="fig-line" cx="322" cy="60" rx="32" ry="12"/>
  <text class="fig-text" x="322" y="64" text-anchor="middle">2: dogs</text>
  <path class="fig-line" d="M82 44 H98" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M178 44 H194" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M274 40 L288 33" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M274 48 L288 56" marker-end="url(#workflow-arrow)"/>
  <text class="fig-note" x="6" y="86">A person names each cluster.</text>
  <!-- The centroids found in training are used in the test -->
  <path class="fig-line" stroke-dasharray="3 3" d="M322 72 L254 115" marker-end="url(#workflow-arrow)"/>
  <text class="fig-note" x="296" y="98">centroids</text>
  <text class="fig-note" x="6" y="108">Test: place a new picture</text>
  <rect class="fig-box" x="6" y="118" width="76" height="40" rx="4"/>
  <text class="fig-text" x="44" y="135" text-anchor="middle">New</text>
  <text class="fig-text" x="44" y="149" text-anchor="middle">picture</text>
  <rect class="fig-box" x="100" y="118" width="78" height="40" rx="4"/>
  <text class="fig-text" x="139" y="135" text-anchor="middle">Same</text>
  <text class="fig-text" x="139" y="149" text-anchor="middle">features</text>
  <rect class="fig-box" x="196" y="118" width="78" height="40" rx="4"/>
  <text class="fig-text" x="235" y="135" text-anchor="middle">Nearest</text>
  <text class="fig-text" x="235" y="149" text-anchor="middle">centroid</text>
  <rect class="fig-box fig-focus" x="292" y="118" width="62" height="40" rx="4"/>
  <text class="fig-text" x="323" y="135" text-anchor="middle">cat</text>
  <text class="fig-text" x="323" y="149" text-anchor="middle">cluster</text>
  <path class="fig-line" d="M82 138 H98" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M178 138 H194" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M274 138 H290" marker-end="url(#workflow-arrow)"/>
</svg>
```

```html figure=centroids
<svg viewBox="0 0 360 222" role="img" aria-label="A plot of weight in kilograms across and snout length in centimetres up. Three cats sit near weight 4 and snout 3, with their centroid marked by a cross at (4, 3). Three dogs sit near weight 20 and snout 9, with their centroid at (20, 9). A new picture at (6, 4) is joined to both centroids by dashed lines: the line to the cat centroid is 2.24 long, and the line to the dog centroid is 14.87 long.">
  <style>
    .centroids-cat { fill: var(--accent); }
    .centroids-dog { fill: var(--fg); }
    .centroids-new { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }
    .centroids-cross { fill: none; stroke: var(--fg); stroke-width: 2; }
  </style>
  <!-- Axes: weight 0 to 25 kg across (12 per kg), snout 0 to 12 cm up (14 per cm) -->
  <path class="fig-line" d="M40 18 V190 H344"/>
  <path class="fig-line" d="M100 190 v4 M160 190 v4 M220 190 v4 M280 190 v4 M36 120 h4 M36 50 h4"/>
  <text class="fig-note" x="100" y="204" text-anchor="middle">5</text>
  <text class="fig-note" x="160" y="204" text-anchor="middle">10</text>
  <text class="fig-note" x="220" y="204" text-anchor="middle">15</text>
  <text class="fig-note" x="280" y="204" text-anchor="middle">20</text>
  <text class="fig-note" x="33" y="124" text-anchor="end">5</text>
  <text class="fig-note" x="33" y="54" text-anchor="end">10</text>
  <text class="fig-note" x="46" y="14">snout (cm)</text>
  <text class="fig-note" x="344" y="218" text-anchor="end">weight (kg)</text>
  <!-- Legend -->
  <path class="centroids-cross" d="M210 6 L218 14 M218 6 L210 14"/>
  <text class="fig-note" x="223" y="14">centroid</text>
  <circle class="centroids-new" cx="290" cy="10" r="4"/>
  <text class="fig-note" x="298" y="14">new</text>
  <!-- Distances from the new picture to the two centroids -->
  <path class="fig-line" stroke-dasharray="3 3" d="M112 134 L88 148 M112 134 L280 64"/>
  <text class="fig-text" x="114" y="153">2.24</text>
  <text class="fig-text" x="186" y="96" text-anchor="end">14.87</text>
  <!-- Cats: (3, 2), (5, 3), (4, 4) -->
  <circle class="centroids-cat" cx="76" cy="162" r="4"/>
  <circle class="centroids-cat" cx="100" cy="148" r="4"/>
  <circle class="centroids-cat" cx="88" cy="134" r="4"/>
  <text class="fig-text" x="62" y="124" text-anchor="middle">cats</text>
  <!-- Dogs: (18, 9), (22, 8), (20, 10) -->
  <circle class="centroids-dog" cx="256" cy="64" r="4"/>
  <circle class="centroids-dog" cx="304" cy="78" r="4"/>
  <circle class="centroids-dog" cx="280" cy="50" r="4"/>
  <text class="fig-text" x="280" y="40" text-anchor="middle">dogs</text>
  <!-- Centroids (4, 3) and (20, 9), and the new picture at (6, 4) -->
  <path class="centroids-cross" d="M83 143 L93 153 M93 143 L83 153"/>
  <path class="centroids-cross" d="M275 59 L285 69 M285 59 L275 69"/>
  <circle class="centroids-new" cx="112" cy="134" r="4"/>
</svg>
```

```html figure=genes
<svg viewBox="0 0 360 196" role="img" aria-label="A very wide table of 500 rows and 20,000 columns, one column per gene, drawn with a break because it is too wide to show in full. An arrow marked dimensionality reduction leads to a narrow table of 500 rows and 2 columns, and from there to a plot of 500 points in which three groups can be seen.">
  <defs>
    <pattern id="genes-columns" x="40" y="26" width="5" height="40" patternUnits="userSpaceOnUse">
      <path class="fig-line" d="M0 0 V40"/>
    </pattern>
    <marker id="genes-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <style>
    .genes-gap { fill: var(--bg); }
    .genes-dot { fill: var(--accent); }
  </style>
  <text class="fig-text" x="195" y="13" text-anchor="middle">20,000 columns, one per gene</text>
  <rect x="40" y="26" width="310" height="40" fill="url(#genes-columns)"/>
  <rect class="fig-line" x="40" y="26" width="310" height="40"/>
  <!-- A break: the real table is far wider than this -->
  <path class="genes-gap" d="M183 69 L189 23 L201 23 L195 69 z"/>
  <path class="fig-line" d="M183 69 L189 23 M195 69 L201 23"/>
  <text class="fig-text" x="34" y="44" text-anchor="end">500</text>
  <text class="fig-text" x="34" y="58" text-anchor="end">rows</text>
  <text class="fig-note" x="40" y="84">40 columns for every row</text>
  <path class="fig-line" d="M207 74 V114" marker-end="url(#genes-arrow)"/>
  <text class="fig-text" x="199" y="105" text-anchor="end">dimensionality reduction</text>
  <!-- After: 500 rows and 2 columns -->
  <rect class="fig-box" x="40" y="122" width="20" height="40"/>
  <path class="fig-line" d="M50 122 V162"/>
  <text class="fig-note" x="66" y="138">2 columns</text>
  <text class="fig-note" x="66" y="152">500 rows</text>
  <path class="fig-line" d="M124 142 H146" marker-end="url(#genes-arrow)"/>
  <!-- The 500 rows drawn as points: three groups show -->
  <path class="fig-line" d="M152 120 V174 H350"/>
  <g class="genes-dot" transform="translate(0 4)">
    <circle cx="178" cy="150" r="3"/><circle cx="186" cy="158" r="3"/><circle cx="192" cy="148" r="3"/><circle cx="182" cy="142" r="3"/><circle cx="196" cy="156" r="3"/>
    <circle cx="244" cy="128" r="3"/><circle cx="252" cy="136" r="3"/><circle cx="258" cy="126" r="3"/><circle cx="248" cy="140" r="3"/><circle cx="262" cy="134" r="3"/>
    <circle cx="308" cy="152" r="3"/><circle cx="318" cy="160" r="3"/><circle cx="324" cy="148" r="3"/><circle cx="314" cy="144" r="3"/><circle cx="328" cy="156" r="3"/>
  </g>
  <text class="fig-note" x="350" y="190" text-anchor="end">each person a point: groups can be seen</text>
</svg>
```
