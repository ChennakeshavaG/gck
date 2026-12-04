---
title: "[Draft] Choosing a clustering, and the rest of unsupervised learning"
date: 2026-10-31
description: "How many clusters to make, and whether a row may belong to more than one, are chosen by a person from the question asked of the data. Clusters can then place a new row by its nearest centroid, and data with thousands of columns can first be cut down to a few."
---

Clustering sorts rows that have no label into groups of similar rows, called clusters, as [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) shows. The algorithm that does the sorting leaves four decisions to a person.

```figure
choices
Four decisions around one clustering. Three are made before the algorithm runs, each with an arrow to the step it sets; the fourth comes after, when a person reads the clusters and names them.
```

Each decision depends on the question asked of the data, so the same data can be clustered in several ways, each right for its own question. Once clusters exist, they can also place new rows, as a trained model does, and rows with too many columns to cluster or to look at can first be cut down to a few columns.

## Hard and soft clustering, written as numbers

In hard clustering each row belongs to exactly one cluster; in soft clustering each row has a share in every cluster. Number the clusters from 1 to $K$, where $K$ is the number of clusters. A hard clustering gives row $i$ one cluster number $c_i$, one of the numbers 1 to $K$, and a soft clustering gives it a share $r_{ik}$ in each cluster $k$. Row D below has the soft shares 0.05, 0.35 and 0.6. Before looking at the hard result, say which cluster D goes to if it must go to one, and what that loses.

```figure
shares
Four rows A to D, with K = 3. The hard result gives each row a share of 1 in its own cluster and 0 in the others. In every row the largest soft share, drawn dark, is in the cluster the hard result picks.
```

The shares follow two rules:

$$
0 \le r_{ik} \le 1 \qquad \text{and} \qquad \sum_{k=1}^{K} r_{ik} = 1
$$

Each share lies between 0 and 1, and the shares of one row add up to 1 over all $K$ clusters. The sign $\sum$ means "add up", here for $k$ from 1 to $K$. Hard clustering is the special case in which every share is 0 or 1, so a hard result can also be written as one value per cluster.

A soft result is made hard by putting each row in the cluster where its share is largest. D then goes to cluster 3, and its share of 0.35 in cluster 2, which says that D lies between the two clusters, is lost. When two shares tie for largest, a tie rule decides, such as taking the first of them. A cut-off a person sets works another way: a row joins every cluster where its share reaches the cut-off, so with 0.7 row D joins none, and with 0.3 it joins clusters 2 and 3. A Gaussian mixture model is the usual way to get a soft clustering, and in it $r_{ik}$ is the probability that row $i$ belongs to cluster $k$.

## How many clusters

Whether a clustering is hard or soft does not decide whether $K$ must be chosen first. The algorithm decides that.

```figure
setk
Four algorithms, sorted by the kind of result and by whether they need K. The left column holds a hard and a soft algorithm: a Gaussian mixture model gives shares and still needs K before it starts.
```

k-means, whose "k" is this number, needs $K$ before it starts, and so does spectral clustering, another common algorithm. Choosing $K$ is one of the hardest parts of clustering. For k-means, the elbow in the sum of squared errors (SSE) gives a hint. The SSE adds up each row's squared distance to the centroid of its own cluster, as [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) teaches, and the elbow is the number of clusters after which one more cluster lowers it only a little. A person reading the clusters still decides. A classifier never faces this choice, because its classes are the values in the label column: a spam filter has its two classes, spam and not spam, before training starts. Without a label column, the number has to come from the problem being solved.

The right number depends on the level of detail wanted, and a wrong number usually shows up only when a person reads the result. Brain scans can be clustered into regions, with one row for each small piece of the brain and the measurements taken there as its features. The coarse map of the brain in [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) has five regions, and finer maps have many more. Suppose the scans are clustered into six and read against the coarse map.

```figure
regions
Six clusters read against the five regions, with a line from each cluster to the region it matches. Four match one region each. Clusters 4 and 5 are two parts of the occipital lobe, a level further down the brain's map than the other four, so a person merges them and keeps five.
```

The algorithm made the six groups as tight as it could. Only a person who knows the brain can see that one split is at a different level from the rest.

Two common algorithms do without $K$, though each leaves a choice to a person in another form. Both give hard clusters.

```figure
nok
Left: the same twelve rows twice. Hierarchical clustering gives groups inside groups, and picking the level picks K. Right: DBSCAN makes a cluster of each dense region, as many as there are, and a row in a sparse place joins none. The dashed circle shows how close rows must be to count as dense, a distance a person sets.
```

A news site such as Google News has the shape on the left. It groups articles from many sources that report the same event into a story, and arranges stories under broader topics. This is clustering, because new events happen every day and there are no labels to learn them from. Showing a few broad topics or many single stories is the choice of level.

## The same data, two questions

Hard clustering gives each row one definite cluster, so it can look like the right choice for any problem that ends in a decision. It is the question asked of the data that decides between hard and soft, and the same data can call for either.

```figure
brain
The same seven areas of the brain, measured in the same patients, grouped for two questions. By half, each area is in one cluster. By sense, each cluster runs across both halves, and the area that serves two senses sits in two clusters at once.
```

Every area lies in exactly one half, and the border between the halves is clean, so "which half?" gives a hard clustering. Each sense has areas in both halves, and an area that responds to two senses, such as sight and hearing, belongs partly to two clusters, so a soft clustering answers "which sense?" better. Only the question changed, and the grouping and the kind of clustering changed with it: a clustering can be judged right or wrong only against the question it was made for.

## Spam, with labels and without

Spam filtering is listed among the uses of both supervised and unsupervised learning, though "spam" or "not spam" is exactly the answer a label holds. What decides the kind of learning is whether the mail at hand comes with that answer attached. Both versions start with feature extraction ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)), which turns each mail into a row of numbers, its features. Here are a few rows, with made-up features:

| Mail | Links | Words such as "free" or "winner" | Sender in contacts | Label |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | yes | not spam |
| 2 | 7 | 5 | no | spam |
| 3 | 1 | 0 | yes | not spam |
| 4 | 4 | 3 | no | spam |

```figure
spam
The same table used two ways. With labels marked by a person, a classifier learns which features go with each label and sorts every new mail. Without the label column, 50 mails are clustered into 30 and 20, and a person reads a sample of each and names it afterwards.
```

A classifier is the kind of model that gives each row a category, and most spam filters work this way. The clustering uses no label at any point. The names come afterwards, from a person who reads the mails: most of the 20 in one cluster are spam, so that cluster is named the spam cluster.

Clustering groups the mails by the strongest pattern in their features, and nothing makes that pattern the difference between spam and the rest. The two clusters could just as well split work mail from personal mail, or newsletters from everything else, and only reading them shows which split was found. A label column shows a classifier exactly which difference to learn, so spam is filtered with labels wherever they can be had, and clustering is the fallback when none exist.

The two kinds can be combined. Clustering a large pile of unlabelled mail and reading a few mails from each cluster labels many mails at once, and those labels can then train a classifier. Learning from a few labelled rows and many unlabelled ones is the subject of [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/). A/B testing is a different thing: it compares two live versions of a system, such as two filters, by giving each to a different group of users and measuring which does better, so that a change is tested before everyone gets it. It does not move a filter onto unlabelled mail, and it turns no unlabelled mail into training data.

## Why spam filters fall behind

The people who send spam keep changing their methods. Before looking at the figure, say when a filter can first catch mail that uses a new trick.

```figure
lag
Mail that uses one new trick, a dot per mail in the order it arrives: hollow dots got through, filled dots were caught. The counts are made up. With batch retraining, the filter misses every such mail until the next retraining. Updated online, it misses only the first ones.
```

A filter is retrained in a loop as people mark new mail ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)), so it cannot catch a new trick until mail that uses the trick has been marked and the filter trained on it. The same limit holds for every learning method: no model learns a pattern before it has seen examples of it. Online learning, which updates a model with each new record as it arrives, shortens the wait, but each update still comes from a mail that has already arrived. [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) explains how often a model can be updated, and gives the name for a change in the patterns behind the data: concept drift.

## The unsupervised workflow

Unsupervised learning follows [the same steps as supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), except that it starts from data with no labels. Pictures of cats and dogs, with nothing written on them, show the steps.

```figure
workflow
Training, steps 1 to 3, finds the clusters and a person names them; the test, step 4, places each new picture. The arrows across carry what training found: the centroids of the clusters, and their names.
```

1. Extract features. A picture cannot be used as it is, so each one becomes a row of numbers, such as its colour, the size of the face, the shape of the ears, the length of the snout, its height and its weight. Someone who knows animals well could suggest better ones.
2. Cluster. This is the training phase: the two clusters are learned from the data at hand.
3. Name the clusters. A person looks at the pictures: one cluster holds only cats, and most of the pictures in the other are dogs.
4. Place new pictures. This is the test phase, and a new cat should land in the cat cluster.

So unsupervised learning can have a test phase, and often does. It means using the clusters on new rows; nothing is scored, because there are no labels to compare with. The usual way uses each cluster's centroid, its centre: the average of its rows, feature by feature. A new row goes to the cluster whose centroid is nearest.

## Placing a new picture

Six pictures have been clustered using two features, weight in kilograms and the length of the snout in centimetres: the cats are at (3, 2), (5, 3) and (4, 4), and the dogs at (18, 9), (22, 8) and (20, 10). Each centroid is the average weight and the average snout length of its cluster:

$$
\begin{aligned}
\text{cat centroid} &= \left( \frac{3 + 5 + 4}{3}, \frac{2 + 3 + 4}{3} \right) = (4, 3) \\
\text{dog centroid} &= \left( \frac{18 + 22 + 20}{3}, \frac{9 + 8 + 10}{3} \right) = (20, 9)
\end{aligned}
$$

A new picture comes in at (6, 4). Its distance to each centroid is the straight-line (Euclidean) distance: square the difference in each feature, add the squares, and take the square root. Here $d(a, b)$ is the distance between the points $a$ and $b$.

$$
\begin{aligned}
d(\text{new}, \text{cat centroid}) &= \sqrt{(6 - 4)^2 + (4 - 3)^2} = \sqrt{4 + 1} = \sqrt{5} \approx 2.24 \\
d(\text{new}, \text{dog centroid}) &= \sqrt{(6 - 20)^2 + (4 - 9)^2} = \sqrt{196 + 25} = \sqrt{221} \approx 14.87
\end{aligned}
$$

```figure
centroids
The six pictures, the two centroids as crosses, and the new picture at (6, 4). Each line with end ticks is a distance: the new picture is far nearer the cat centroid, so it goes in the cat cluster.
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

The answer can be wrong, and nothing shows it. A small dog with a short snout, at (7, 4), is about 3.16 from the cat centroid and 13.93 from the dog centroid, so it is put with the cats. The dog cluster was learned from large dogs, and in weight and snout length this dog looks like a cat. Telling them apart needs a feature that differs between cats and dogs of every size, and since the new picture has no label to compare with, the mistake goes unnoticed unless a person looks. The clusters can only be as good as the features chosen in step 1.

Before tapping the plot below to place new pictures, guess the lightest whole weight at which a picture with a 6 cm snout joins the dog cluster.

```js canvas title="Place a new picture" size=340x270 hide-code
// Tap the plot to place a new picture. The demo measures the straight-line
// distance from it to each centroid and puts it in the cluster whose
// centroid is nearer, as nearestCluster does. On a tie, nearestCluster keeps
// the first centroid it met, the cat one.

// The six clustered pictures: weight in kg, snout length in cm.
var cats = [[3, 2], [5, 3], [4, 4]];
var dogs = [[18, 9], [22, 8], [20, 10]];

// A centroid is the average of its cluster's rows, feature by feature.
function centroid(rows) {
  var sumW = 0, sumS = 0;
  rows.forEach(function (r) { sumW += r[0]; sumS += r[1]; });
  return [sumW / rows.length, sumS / rows.length];
}
var catCentre = centroid(cats);   // (4, 3)
var dogCentre = centroid(dogs);   // (20, 9)

// Straight-line (Euclidean) distance between two points.
function distance(a, b) {
  var dw = a[0] - b[0], ds = a[1] - b[1];
  return Math.sqrt(dw * dw + ds * ds);
}

// The plot, in canvas units: weight 0 to 24 across, snout 0 to 12 up.
var L = 40, R = w - 14, T = 44, B = 216;
function px(weight) { return L + weight / 24 * (R - L); }
function py(snout) { return B - snout / 12 * (B - T); }

// The new picture starts where the worked example puts it.
var pick = [6, 4];

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', NEW = '#f2a65a', NEAR = '#7895d8';

// Pointer position in canvas units.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (w / rect.width),
    y: (e.clientY - rect.top) * (h / rect.height),
  };
}

// A click (or a tap, which a phone turns into a click) inside the plot moves
// the new picture there, to the nearest whole kilogram and centimetre. A
// finger that slides across the plot still scrolls the page.
addListener(canvas, 'click', function (e) {
  var p = getPos(e);
  if (p.x < L - 6 || p.x > R + 6 || p.y < T - 6 || p.y > B + 6) return;
  var weight = Math.round((p.x - L) / (R - L) * 24);
  var snout = Math.round((B - p.y) / (B - T) * 12);
  pick = [Math.max(0, Math.min(24, weight)), Math.max(0, Math.min(12, snout))];
  draw();
});

function cross(x, y) {
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 5); ctx.lineTo(x + 5, y + 5);
  ctx.moveTo(x + 5, y - 5); ctx.lineTo(x - 5, y + 5);
  ctx.stroke();
}

function draw() {
  var dCat = distance(pick, catCentre);
  var dDog = distance(pick, dogCentre);
  var tie = Math.abs(dCat - dDog) < 1e-9;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The result, at the top.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('new (' + pick[0] + ', ' + pick[1] + '): ' +
    (tie ? 'a tie, code keeps cats' : 'goes to ' + (dCat < dDog ? 'cats' : 'dogs')), 12, 18);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('to cat centroid ' + dCat.toFixed(2) + '   to dog ' + dDog.toFixed(2), 12, 34);

  // Axes, with a tick every 5.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T - 4); ctx.lineTo(L, B); ctx.lineTo(R, B);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  [5, 10, 15, 20].forEach(function (v) { ctx.fillText(String(v), px(v), B + 16); });
  ctx.textAlign = 'right';
  [5, 10].forEach(function (v) { ctx.fillText(String(v), L - 6, py(v) + 4); });
  ctx.fillText('weight (kg)', R, h - 8);
  ctx.textAlign = 'left';
  ctx.fillText('snout (cm)', L + 6, T + 8);

  // Lines from the new picture to both centroids; the nearer one is blue.
  [[catCentre, dCat], [dogCentre, dDog]].forEach(function (c) {
    var nearer = !tie && c[1] === Math.min(dCat, dDog);
    ctx.strokeStyle = nearer ? NEAR : DIM;
    ctx.lineWidth = nearer ? 2 : 1;
    ctx.setLineDash(nearer ? [] : [4, 4]);
    ctx.beginPath();
    ctx.moveTo(px(pick[0]), py(pick[1]));
    ctx.lineTo(px(c[0][0]), py(c[0][1]));
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // The six pictures, and each cluster's centroid as a cross.
  ctx.fillStyle = TEXT;
  cats.concat(dogs).forEach(function (r) {
    ctx.beginPath();
    ctx.arc(px(r[0]), py(r[1]), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  cross(px(catCentre[0]), py(catCentre[1]));
  cross(px(dogCentre[0]), py(dogCentre[1]));
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('cats', px(4), py(3) + 30);
  ctx.fillText('dogs', px(20), py(9) - 22);

  // The new picture.
  ctx.fillStyle = NEW;
  ctx.beginPath();
  ctx.arc(px(pick[0]), py(pick[1]), 5.5, 0, Math.PI * 2);
  ctx.fill();
}

draw();
```

At 12 kg the two distances are equal, both $\sqrt{73} \approx 8.54$. `nearestCluster` keeps the first centroid it finds and replaces it only with a nearer one, and the cat centroid comes first, so a picture at (12, 6) goes with the cats. From 13 kg it joins the dogs.

## Dimensionality reduction: fewer columns

Some data has far more columns than anyone can look at, or than most algorithms can use well. A laboratory test can measure how active each of the roughly 20,000 human genes is in a sample of tissue, so a study of 500 people gives a table of 500 rows and 20,000 columns.

```figure
genes
The gene table drawn to scale, with 40 times as many columns as rows. Cut down to two columns, the 500 people can be drawn as points, and groups among them can be seen.
```

Each column is one axis of the space in which the rows sit as points and distances are measured, so the number of columns is called the **dimensionality** of the data. **Dimensionality reduction** turns a table with many columns into one with fewer, keeping as much as possible of the information the columns held. It uses no label, only the columns, so it is unsupervised, and it is often run before clustering. Two columns can be drawn and looked at during exploratory data analysis, the close look at the data before training ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)). Fewer columns also cost less to work with and leave fewer chances for patterns that hold only by chance, the small $n$, large $p$ problem of [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

Columns cannot be dropped at random, because the genes that tell the most could be among them. A reduction is chosen in one of two ways.

```figure
twoways
Two ways to cut columns, with the same scale on both axes. Left: gene B can be worked out from gene A, so B is dropped and nothing is lost. Right: B follows A only roughly, so one new column along the line replaces both and loses only the small spread across it.
```

A column that can be worked out from others, like gene B on the left, is a redundant feature ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)); [Data, and what IID means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/) shows two genes, one about twice the other in every patient. The new column on the right is a weighted sum of A and B. **Principal component analysis** (PCA) builds each new column as a weighted sum of all the original columns, and orders the new columns by how much of the spread of the data (how much the rows differ from one another) each captures, so keeping the first few keeps most of the information. t-SNE, named in week 1, draws rows with many columns as points on a flat picture, and drawing the reduced data this way is how a person judges whether a reduction kept what was wanted. This subject names these methods and does not teach how they work.

## What to remember

- Hard clustering gives each row one cluster number $c_i$; soft clustering gives it a share $r_{ik}$ in every cluster, from 0 to 1, adding up to 1. The largest share turns soft into hard.
- The algorithm, not hard or soft, decides whether $K$ comes first. Hierarchical clustering and DBSCAN leave a level, or how close counts as dense, to a person.
- The question decides the grouping and whether hard or soft fits. A person reads and names the clusters, and merges those that are parts of one group.
- Spam filtering is supervised with labels and unsupervised without; without labels, the clusters may not split spam from the rest at all. No model learns a pattern before it has seen examples of it.
- A new row goes to the cluster with the nearest centroid. The clusters are only as good as the features.
- Dimensionality reduction cuts columns without using a label: redundant columns go, or new columns are built as weighted sums, as in PCA.

## Test yourself

1. A soft clustering gives a row the shares 0.2, 0.5 and 0.3 in clusters 1, 2 and 3. What is $c_i$ if the result is made hard? Could another row have the shares 0.6, 0.5 and 0.1?
2. Someone says that soft clustering does not need the number of clusters to be chosen, because each row can belong to several clusters. Is that right? Say which of k-means, a Gaussian mixture model, hierarchical clustering and DBSCAN take $K$ before they start.
3. A company has 2,000 support requests, none of them sorted, and wants to find the ones about billing. How could clustering help, and what must a person still do?
4. With the cat centroid at (4, 3) and the dog centroid at (20, 9), which cluster does a new picture at (15, 6) go to?
5. A table has 300 rows and 5,000 columns. Give two reasons to reduce its columns, and say why the columns should not be dropped at random.
6. Draw from memory the brain areas grouped by half and by sense, and mark the area that serves two senses.

> **Answers.**
>
> 1. $c_i = 2$, because 0.5 is the largest share. No: the shares 0.6, 0.5 and 0.1 add up to 1.2, and the shares of one row must add up to 1.
> 2. No. Whether the result is hard or soft does not decide how $K$ is set; the algorithm does. k-means and the Gaussian mixture model, which gives a soft clustering, both take $K$ before they start. Hierarchical clustering and DBSCAN do not.
> 3. Extract features from each request, such as the words it uses, cluster the requests, and read a sample from each cluster. A person names the clusters, and a cluster that is mostly about billing holds the requests wanted. The person must also check that the clusters split the requests by topic at all, and may need to try another number of clusters.
> 4. The gaps to the cat centroid are 11 and 3, so the distance is $\sqrt{130} \approx 11.40$. The gaps to the dog centroid are 5 and 3, so the distance is $\sqrt{34} \approx 5.83$. The picture goes to the dog cluster.
> 5. Any two of these: to draw the data and see it, to remove redundant columns, to save work, and to avoid patterns that hold only by chance when the columns far outnumber the rows. Dropping columns at random could throw away the ones that carry the most information.
> 6. Compare your drawing with the figure under "The same data, two questions": two rings, one per half, then three rings across both halves, with the rings for hearing and sight overlapping at the area that serves both.

## Figures

```html figure=choices
<svg viewBox="0 0 300 156" role="img" aria-label="Before a clustering runs, a person chooses the features that describe each row, the number of clusters K, and whether the result is hard or soft. The rows go into the algorithm, which makes the clusters. Afterwards a person reads the clusters and names them.">
  <defs><marker id="choices-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="12">before: a person chooses</text>
  <rect class="fig-box fig-focus" x="8" y="20" width="80" height="24" rx="4"/>
  <text class="fig-text" x="48" y="36" text-anchor="middle">features</text>
  <rect class="fig-box fig-focus" x="110" y="20" width="80" height="24" rx="4"/>
  <text class="fig-text" x="150" y="36" text-anchor="middle">number K</text>
  <rect class="fig-box fig-focus" x="212" y="20" width="80" height="24" rx="4"/>
  <text class="fig-text" x="252" y="36" text-anchor="middle">hard/soft</text>
  <rect class="fig-box" x="8" y="74" width="80" height="24" rx="4" id="choices-rows"/>
  <text class="fig-note" x="48" y="90" text-anchor="middle">rows</text>
  <rect class="fig-box" x="110" y="74" width="80" height="24" rx="4" id="choices-alg"/>
  <text class="fig-note" x="150" y="90" text-anchor="middle">algorithm</text>
  <rect class="fig-box" x="212" y="74" width="80" height="24" rx="4" id="choices-out"/>
  <text class="fig-note" x="252" y="90" text-anchor="middle">clusters</text>
  <path class="fig-line" d="M48 44 L48 74" marker-end="url(#choices-arrow)" data-to="choices-rows"/>
  <path class="fig-line" d="M150 44 L150 74" marker-end="url(#choices-arrow)" data-to="choices-alg"/>
  <path class="fig-line" d="M228 44 L180 74" marker-end="url(#choices-arrow)" data-to="choices-alg"/>
  <path class="fig-line" d="M88 86 L110 86" marker-end="url(#choices-arrow)" data-to="choices-alg"/>
  <path class="fig-line" d="M190 86 L212 86" marker-end="url(#choices-arrow)" data-to="choices-out"/>
  <rect class="fig-box fig-focus" x="212" y="124" width="80" height="24" rx="4" id="choices-read"/>
  <text class="fig-text" x="252" y="140" text-anchor="middle">read, name</text>
  <path class="fig-line" d="M252 98 L252 124" marker-end="url(#choices-arrow)" data-to="choices-read"/>
  <text class="fig-note" x="8" y="140">after: a person reads</text>
</svg>
```

```html figure=shares
<svg viewBox="0 0 300 254" role="img" aria-label="Two tables of four rows A to D with three clusters. Hard: A is in cluster 1, B and C in cluster 2, D in cluster 3, written as a share of 1 in that cluster and 0 in the others. Soft: A 0.8, 0.1, 0.1; B 0.2, 0.7, 0.1; C 0.1, 0.6, 0.3; D 0.05, 0.35, 0.6. Every row adds up to 1, and the largest soft share is in the cluster the hard result picks. D also has 0.35 in cluster 2.">
  <style>.shares-big { fill: var(--fg); } .shares-small { fill: var(--muted); fill-opacity: 0.45; } .shares-rule { fill: none; stroke: var(--line); }</style>
  <text class="fig-note" x="45" y="26" text-anchor="middle">cluster</text>
  <text class="fig-note" x="172" y="12" text-anchor="middle">share in cluster</text>
  <text class="fig-note" x="108" y="26" text-anchor="middle">1</text>
  <text class="fig-note" x="172" y="26" text-anchor="middle">2</text>
  <text class="fig-note" x="236" y="26" text-anchor="middle">3</text>
  <text class="fig-note" x="281" y="26" text-anchor="middle">sum</text>
  <path class="fig-line" d="M8 32 H292"/>
  <path class="shares-rule" d="M140 36 V224 M204 36 V224 M268 36 V224"/>
  <text class="fig-text" x="8" y="48">Hard</text>
  <text class="fig-text" x="8" y="66">A</text>
  <text class="fig-text" x="45" y="66" text-anchor="middle">1</text>
  <rect class="shares-big" x="78" y="58" width="28" height="8" data-value="1" data-dim="w"/>
  <text class="fig-text" x="110" y="66">1</text>
  <text class="fig-note" x="174" y="66">0</text>
  <text class="fig-note" x="238" y="66">0</text>
  <text class="fig-note" x="281" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="84">B</text>
  <text class="fig-text" x="45" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="84">0</text>
  <rect class="shares-big" x="142" y="76" width="28" height="8" data-value="1" data-dim="w"/>
  <text class="fig-text" x="174" y="84">1</text>
  <text class="fig-note" x="238" y="84">0</text>
  <text class="fig-note" x="281" y="84" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="102">C</text>
  <text class="fig-text" x="45" y="102" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="102">0</text>
  <rect class="shares-big" x="142" y="94" width="28" height="8" data-value="1" data-dim="w"/>
  <text class="fig-text" x="174" y="102">1</text>
  <text class="fig-note" x="238" y="102">0</text>
  <text class="fig-note" x="281" y="102" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="120">D</text>
  <text class="fig-text" x="45" y="120" text-anchor="middle">3</text>
  <text class="fig-note" x="110" y="120">0</text>
  <text class="fig-note" x="174" y="120">0</text>
  <rect class="shares-big" x="206" y="112" width="28" height="8" data-value="1" data-dim="w"/>
  <text class="fig-text" x="238" y="120">1</text>
  <text class="fig-note" x="281" y="120" text-anchor="middle">1</text>
  <path class="fig-line" d="M8 130 H292"/>
  <text class="fig-text" x="8" y="148">Soft</text>
  <text class="fig-text" x="8" y="166">A</text>
  <rect class="shares-big" x="78" y="158" width="22.4" height="8" data-value="0.8" data-dim="w"/>
  <text class="fig-text" x="110" y="166">0.8</text>
  <rect class="shares-small" x="142" y="158" width="2.8" height="8" data-value="0.1" data-dim="w"/>
  <text class="fig-note" x="174" y="166">0.1</text>
  <rect class="shares-small" x="206" y="158" width="2.8" height="8" data-value="0.1" data-dim="w"/>
  <text class="fig-note" x="238" y="166">0.1</text>
  <text class="fig-note" x="281" y="166" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="184">B</text>
  <rect class="shares-small" x="78" y="176" width="5.6" height="8" data-value="0.2" data-dim="w"/>
  <text class="fig-note" x="110" y="184">0.2</text>
  <rect class="shares-big" x="142" y="176" width="19.6" height="8" data-value="0.7" data-dim="w"/>
  <text class="fig-text" x="174" y="184">0.7</text>
  <rect class="shares-small" x="206" y="176" width="2.8" height="8" data-value="0.1" data-dim="w"/>
  <text class="fig-note" x="238" y="184">0.1</text>
  <text class="fig-note" x="281" y="184" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="202">C</text>
  <rect class="shares-small" x="78" y="194" width="2.8" height="8" data-value="0.1" data-dim="w"/>
  <text class="fig-note" x="110" y="202">0.1</text>
  <rect class="shares-big" x="142" y="194" width="16.8" height="8" data-value="0.6" data-dim="w"/>
  <text class="fig-text" x="174" y="202">0.6</text>
  <rect class="shares-small" x="206" y="194" width="8.4" height="8" data-value="0.3" data-dim="w"/>
  <text class="fig-note" x="238" y="202">0.3</text>
  <text class="fig-note" x="281" y="202" text-anchor="middle">1</text>
  <text class="fig-text" x="8" y="220">D</text>
  <rect class="shares-small" x="78" y="212" width="1.4" height="8" data-value="0.05" data-dim="w"/>
  <text class="fig-note" x="110" y="220">0.05</text>
  <rect class="shares-small" x="142" y="212" width="9.8" height="8" data-value="0.35" data-dim="w"/>
  <text class="fig-note" x="174" y="220">0.35</text>
  <rect class="shares-big" x="206" y="212" width="16.8" height="8" data-value="0.6" data-dim="w"/>
  <text class="fig-text" x="238" y="220">0.6</text>
  <text class="fig-note" x="281" y="220" text-anchor="middle">1</text>
  <rect class="fig-line fig-focus" x="140" y="207" width="64" height="18" rx="4"/>
  <text class="fig-note" x="172" y="242" text-anchor="middle">D also has 0.35 in cluster 2</text>
</svg>
```

```html figure=setk
<svg viewBox="0 0 300 158" role="img" aria-label="A grid with two columns, needs K first and no K at start, and two rows, hard and soft. k-means is hard and needs K first. A Gaussian mixture model is soft and needs K too. Hierarchical clustering and DBSCAN are hard and take no K: a person picks a level, or sets how close rows must be. No soft algorithm without K is taught here.">
  <text class="fig-note" x="101" y="14" text-anchor="middle">needs K first</text>
  <text class="fig-note" x="230" y="14" text-anchor="middle">no K at start</text>
  <text class="fig-note" x="8" y="62">hard</text>
  <text class="fig-note" x="8" y="129">soft</text>
  <rect class="fig-box" x="40" y="22" width="122" height="72" rx="4"/>
  <rect class="fig-box" x="168" y="22" width="124" height="72" rx="4"/>
  <rect class="fig-box fig-focus" x="40" y="100" width="122" height="50" rx="4"/>
  <rect class="fig-box" x="168" y="100" width="124" height="50" rx="4"/>
  <text class="fig-text" x="101" y="62" text-anchor="middle">k-means</text>
  <text class="fig-text" x="230" y="40" text-anchor="middle">hierarchical</text>
  <text class="fig-note" x="230" y="54" text-anchor="middle">pick a level</text>
  <text class="fig-text" x="230" y="72" text-anchor="middle">DBSCAN</text>
  <text class="fig-note" x="230" y="86" text-anchor="middle">set how close</text>
  <text class="fig-text" x="101" y="121" text-anchor="middle">Gaussian mixture</text>
  <text class="fig-note" x="101" y="137" text-anchor="middle">needs K too</text>
  <text class="fig-note" x="230" y="129" text-anchor="middle">none taught here</text>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 166" role="img" aria-label="Six numbered clusters on the left, five brain regions on the right, joined by lines. Clusters 1, 2 and 3 match the frontal, parietal and temporal lobes, and cluster 6 the cerebellum. Clusters 4 and 5 both match the occipital lobe; they are outlined together as parts of one region, to be merged.">
  <text class="fig-note" x="118" y="14" text-anchor="middle">6 clusters</text>
  <text class="fig-note" x="244" y="14" text-anchor="middle">5 regions</text>
  <path class="fig-line" d="M130 35 L196 35"/>
  <path class="fig-line" d="M130 57 L196 57"/>
  <path class="fig-line" d="M130 79 L196 79"/>
  <path class="fig-line fig-focus" d="M130 101 L196 112"/>
  <path class="fig-line fig-focus" d="M130 123 L196 112"/>
  <path class="fig-line" d="M130 145 L196 145"/>
  <rect class="fig-box" x="106" y="26" width="24" height="18" rx="4"/>
  <text class="fig-text" x="118" y="39" text-anchor="middle">1</text>
  <rect class="fig-box" x="106" y="48" width="24" height="18" rx="4"/>
  <text class="fig-text" x="118" y="61" text-anchor="middle">2</text>
  <rect class="fig-box" x="106" y="70" width="24" height="18" rx="4"/>
  <text class="fig-text" x="118" y="83" text-anchor="middle">3</text>
  <rect class="fig-box" x="106" y="92" width="24" height="18" rx="4"/>
  <text class="fig-text" x="118" y="105" text-anchor="middle">4</text>
  <rect class="fig-box" x="106" y="114" width="24" height="18" rx="4"/>
  <text class="fig-text" x="118" y="127" text-anchor="middle">5</text>
  <rect class="fig-box" x="106" y="136" width="24" height="18" rx="4"/>
  <text class="fig-text" x="118" y="149" text-anchor="middle">6</text>
  <rect class="fig-box" x="196" y="26" width="96" height="18" rx="4"/>
  <text class="fig-note" x="244" y="39" text-anchor="middle">frontal</text>
  <rect class="fig-box" x="196" y="48" width="96" height="18" rx="4"/>
  <text class="fig-note" x="244" y="61" text-anchor="middle">parietal</text>
  <rect class="fig-box" x="196" y="70" width="96" height="18" rx="4"/>
  <text class="fig-note" x="244" y="83" text-anchor="middle">temporal</text>
  <rect class="fig-box fig-focus" x="196" y="103" width="96" height="18" rx="4"/>
  <text class="fig-text" x="244" y="116" text-anchor="middle">occipital</text>
  <rect class="fig-box" x="196" y="136" width="96" height="18" rx="4"/>
  <text class="fig-note" x="244" y="149" text-anchor="middle">cerebellum</text>
  <rect class="fig-line fig-focus" x="100" y="87" width="36" height="50" rx="4"/>
  <text class="fig-text" x="8" y="109">parts of one</text>
  <text class="fig-text" x="8" y="123">region: merge</text>
</svg>
```

```html figure=nok
<svg viewBox="0 0 300 134" role="img" aria-label="Left, hierarchical clustering: the same twelve rows shown twice. Above, they are grouped into 2 topics; below, into 5 stories that sit inside the topics. A person picks the level: topics give K = 2, stories K = 5. Right, DBSCAN: two dense groups of rows are outlined as clusters, two rows in sparse places are in no cluster, and a dashed circle round one row shows how close rows must be, a distance a person sets.">
  <style>.nok-dot { fill: var(--fg); } .nok-lone { fill: var(--bg); stroke: var(--fg); } .nok-reach { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <text class="fig-text" x="8" y="12">hierarchical</text>
  <rect class="fig-line fig-focus" x="12" y="26" width="78" height="20" rx="4"/>
  <rect class="fig-line fig-focus" x="96" y="26" width="42" height="20" rx="4"/>
  <rect class="fig-line fig-focus" x="15" y="76" width="24" height="16" rx="4"/>
  <rect class="fig-line fig-focus" x="43" y="76" width="16" height="16" rx="4"/>
  <rect class="fig-line fig-focus" x="63" y="76" width="24" height="16" rx="4"/>
  <rect class="fig-line fig-focus" x="99" y="76" width="16" height="16" rx="4"/>
  <rect class="fig-line fig-focus" x="119" y="76" width="16" height="16" rx="4"/>
  <g class="nok-dot" data-count="12"><circle cx="19" cy="36" r="2.5" data-item/><circle cx="27" cy="36" r="2.5" data-item/><circle cx="35" cy="36" r="2.5" data-item/><circle cx="47" cy="36" r="2.5" data-item/><circle cx="55" cy="36" r="2.5" data-item/><circle cx="67" cy="36" r="2.5" data-item/><circle cx="75" cy="36" r="2.5" data-item/><circle cx="83" cy="36" r="2.5" data-item/><circle cx="103" cy="36" r="2.5" data-item/><circle cx="111" cy="36" r="2.5" data-item/><circle cx="123" cy="36" r="2.5" data-item/><circle cx="131" cy="36" r="2.5" data-item/></g>
  <g class="nok-dot" data-count="12"><circle cx="19" cy="84" r="2.5" data-item/><circle cx="27" cy="84" r="2.5" data-item/><circle cx="35" cy="84" r="2.5" data-item/><circle cx="47" cy="84" r="2.5" data-item/><circle cx="55" cy="84" r="2.5" data-item/><circle cx="67" cy="84" r="2.5" data-item/><circle cx="75" cy="84" r="2.5" data-item/><circle cx="83" cy="84" r="2.5" data-item/><circle cx="103" cy="84" r="2.5" data-item/><circle cx="111" cy="84" r="2.5" data-item/><circle cx="123" cy="84" r="2.5" data-item/><circle cx="131" cy="84" r="2.5" data-item/></g>
  <text class="fig-note" x="8" y="60">pick topics: K = 2</text>
  <text class="fig-note" x="8" y="108">or stories: K = 5</text>
  <text class="fig-text" x="158" y="12">DBSCAN</text>
  <ellipse class="fig-line" cx="210" cy="52" rx="20" ry="19"/>
  <ellipse class="fig-line" cx="262" cy="90" rx="18" ry="15"/>
  <circle class="nok-reach" cx="210" cy="52" r="12"/>
  <path class="fig-line" d="M210 52 L198 52 M210 49.5 L210 54.5 M198 49.5 L198 54.5"/>
  <path class="fig-line" d="M196 56 L182 75"/>
  <text class="fig-note" x="158" y="86">how close</text>
  <circle class="nok-dot" cx="210" cy="52" r="2.5"/>
  <circle class="nok-dot" cx="218" cy="47" r="2.5"/>
  <circle class="nok-dot" cx="204" cy="44" r="2.5"/>
  <circle class="nok-dot" cx="219" cy="58" r="2.5"/>
  <circle class="nok-dot" cx="205" cy="60" r="2.5"/>
  <circle class="nok-dot" cx="212" cy="63" r="2.5"/>
  <circle class="nok-dot" cx="213" cy="41" r="2.5"/>
  <circle class="nok-dot" cx="262" cy="90" r="2.5"/>
  <circle class="nok-dot" cx="270" cy="86" r="2.5"/>
  <circle class="nok-dot" cx="255" cy="85" r="2.5"/>
  <circle class="nok-dot" cx="268" cy="97" r="2.5"/>
  <circle class="nok-dot" cx="256" cy="96" r="2.5"/>
  <circle class="nok-lone" cx="176" cy="104" r="2.5"/>
  <circle class="nok-lone" cx="222" cy="110" r="2.5"/>
  <path class="fig-line" d="M178 108 L186 118 M222 114 L222 118"/>
  <text class="fig-note" x="162" y="128">in no cluster</text>
</svg>
```

```html figure=brain
<svg viewBox="0 0 300 166" role="img" aria-label="Seven brain areas in a grid, drawn twice in the same places: touch, hearing and sight in the left half and in the right half, and one area in the left half that serves two senses, sight and hearing. Asked which half, two rings hold the left areas and the right areas: 2 clusters. Asked which sense, three rings run across both halves, one each for touch, hearing and sight: 3 clusters. The rings for hearing and sight overlap at the area that serves two senses, so it sits in both.">
  <style>.brain-area { fill: var(--surface); stroke: var(--muted); } .brain-both { fill: var(--fg); stroke: var(--fg); }</style>
  <text class="fig-text" x="56" y="12" text-anchor="middle">which half?</text>
  <text class="fig-text" x="244" y="12" text-anchor="middle">which sense?</text>
  <text class="fig-note" x="34" y="30" text-anchor="middle">left</text>
  <text class="fig-note" x="78" y="30" text-anchor="middle">right</text>
  <text class="fig-note" x="222" y="30" text-anchor="middle">left</text>
  <text class="fig-note" x="266" y="30" text-anchor="middle">right</text>
  <text class="fig-note" x="150" y="53" text-anchor="middle">touch</text>
  <rect class="brain-area" x="20" y="42" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="64" y="42" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="208" y="42" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="252" y="42" width="28" height="14" rx="4"/>
  <text class="fig-note" x="150" y="75" text-anchor="middle">hearing</text>
  <rect class="brain-area" x="20" y="64" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="64" y="64" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="208" y="64" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="252" y="64" width="28" height="14" rx="4"/>
  <text class="fig-text" x="150" y="97" text-anchor="middle">two senses</text>
  <rect class="brain-both" x="20" y="86" width="28" height="14" rx="4"/>
  <rect class="brain-both" x="208" y="86" width="28" height="14" rx="4"/>
  <text class="fig-note" x="150" y="119" text-anchor="middle">sight</text>
  <rect class="brain-area" x="20" y="108" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="64" y="108" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="208" y="108" width="28" height="14" rx="4"/>
  <rect class="brain-area" x="252" y="108" width="28" height="14" rx="4"/>
  <rect class="fig-line fig-focus" x="14" y="37" width="40" height="88" rx="4"/>
  <rect class="fig-line fig-focus" x="58" y="37" width="40" height="88" rx="4"/>
  <rect class="fig-line fig-focus" x="204" y="37" width="80" height="22" rx="4"/>
  <rect class="fig-line fig-focus" x="206" y="61" width="76" height="42" rx="4"/>
  <rect class="fig-line fig-focus" x="202" y="83" width="84" height="44" rx="4"/>
  <text class="fig-note" x="56" y="146" text-anchor="middle">2 clusters</text>
  <text class="fig-note" x="244" y="146" text-anchor="middle">3 clusters</text>
  <text class="fig-note" x="244" y="160" text-anchor="middle">1 area in two</text>
</svg>
```

```html figure=spam
<svg viewBox="0 0 300 204" role="img" aria-label="Two lanes. With labels: a table of mails with feature columns and a label column trains a classifier; a new mail goes through the classifier, which sends it to the inbox or the spam folder. Without labels: the same table with no label column goes into a clustering algorithm, which makes two clusters of 30 and 20 mails. A person reads the mails in each and names them afterwards: the 30 not spam, the 20 spam.">
  <style>.spam-label { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); }</style>
  <defs><marker id="spam-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="12">With labels</text>
  <rect class="fig-box" x="8" y="22" width="60" height="36"/>
  <rect class="spam-label" x="53" y="22" width="15" height="36"/>
  <path class="fig-line" d="M8 31 H68 M8 40 H68 M8 49 H68 M23 22 V58 M38 22 V58 M53 22 V58"/>
  <text class="fig-note" x="8" y="72">features + label</text>
  <rect class="fig-box" x="96" y="26" width="80" height="28" rx="4" id="spam-clf"/>
  <text class="fig-text" x="136" y="44" text-anchor="middle">classifier</text>
  <path class="fig-line" d="M68 40 L96 40" marker-end="url(#spam-arrow)" data-to="spam-clf"/>
  <rect class="fig-box fig-focus" x="204" y="22" width="88" height="36" rx="4" id="spam-out"/>
  <text class="fig-text" x="248" y="36" text-anchor="middle">inbox or</text>
  <text class="fig-text" x="248" y="50" text-anchor="middle">spam folder</text>
  <path class="fig-line" d="M176 40 L204 40" marker-end="url(#spam-arrow)" data-to="spam-out"/>
  <rect class="fig-box" x="96" y="78" width="80" height="24" rx="4"/>
  <text class="fig-note" x="136" y="94" text-anchor="middle">new mail</text>
  <path class="fig-line" d="M136 78 L136 54" marker-end="url(#spam-arrow)" data-to="spam-clf"/>
  <text class="fig-text" x="8" y="126">Without labels</text>
  <rect class="fig-box" x="8" y="136" width="45" height="36"/>
  <path class="fig-line" d="M8 145 H53 M8 154 H53 M8 163 H53 M23 136 V172 M38 136 V172"/>
  <text class="fig-note" x="8" y="186">features only</text>
  <rect class="fig-box" x="96" y="140" width="80" height="28" rx="4" id="spam-clu"/>
  <text class="fig-text" x="136" y="158" text-anchor="middle">clustering</text>
  <path class="fig-line" d="M53 154 L96 154" marker-end="url(#spam-arrow)" data-to="spam-clu"/>
  <ellipse class="fig-line" cx="216" cy="138" rx="16" ry="11"/>
  <ellipse class="fig-line" cx="216" cy="170" rx="16" ry="11"/>
  <text class="fig-text" x="216" y="142" text-anchor="middle">30</text>
  <text class="fig-text" x="216" y="174" text-anchor="middle">20</text>
  <path class="fig-line" d="M176 148 L200 138" marker-end="url(#spam-arrow)"/>
  <path class="fig-line" d="M176 160 L200 170" marker-end="url(#spam-arrow)"/>
  <text class="fig-text" x="240" y="142">not spam</text>
  <text class="fig-text" x="240" y="174">spam</text>
  <text class="fig-note" x="292" y="198" text-anchor="end">named after reading the mails</text>
</svg>
```

```html figure=lag
<svg viewBox="0 0 300 156" role="img" aria-label="Two rows of 18 dots, each dot a mail that uses a new trick, in the order it arrives; the counts are made up. Batch retraining: the first 11 got through, marked missed, and the rest were caught after the filter was retrained. Online learning: only the first 2 got through, and the rest were caught after the model was updated.">
  <style>.lag-miss { fill: var(--bg); stroke: var(--fg); } .lag-caught { fill: var(--fg); }</style>
  <defs><marker id="lag-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="12">batch retraining</text>
  <path class="fig-line" d="M8 44 H292" marker-end="url(#lag-arrow)"/>
  <circle class="lag-miss" cx="30" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="44" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="58" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="72" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="86" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="100" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="114" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="128" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="142" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="156" cy="44" r="3.5"/>
  <circle class="lag-miss" cx="170" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="184" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="198" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="212" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="226" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="240" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="254" cy="44" r="3.5"/>
  <circle class="lag-caught" cx="268" cy="44" r="3.5"/>
  <path class="fig-line fig-focus" d="M177 34 V54"/>
  <text class="fig-note" x="226" y="30" text-anchor="middle">caught</text>
  <path class="fig-line" d="M30 56 L170 56 M30 59 L30 53 M170 59 L170 53"/>
  <text class="fig-note" x="100" y="70" text-anchor="middle">missed</text>
  <text class="fig-text" x="183" y="70">retrained</text>
  <text class="fig-text" x="8" y="92">online learning</text>
  <path class="fig-line" d="M8 124 H292" marker-end="url(#lag-arrow)"/>
  <circle class="lag-miss" cx="30" cy="124" r="3.5"/>
  <circle class="lag-miss" cx="44" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="58" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="72" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="86" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="100" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="114" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="128" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="142" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="156" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="170" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="184" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="198" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="212" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="226" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="240" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="254" cy="124" r="3.5"/>
  <circle class="lag-caught" cx="268" cy="124" r="3.5"/>
  <path class="fig-line fig-focus" d="M51 114 V134"/>
  <text class="fig-note" x="163" y="110" text-anchor="middle">caught</text>
  <path class="fig-line" d="M30 136 L44 136 M30 139 L30 133 M44 139 L44 133"/>
  <text class="fig-note" x="8" y="150">missed</text>
  <text class="fig-text" x="57" y="150">updated</text>
  <text class="fig-note" x="292" y="150" text-anchor="end">time</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 300 198" role="img" aria-label="Two columns of steps. Training: pictures, then 1 features, then 2 cluster, then 3 a person names the clusters. Test, step 4: a new picture, then the same features, then the nearest centroid, then the cat cluster. Arrows across carry the centroids from step 2 and the names from step 3 to the test.">
  <defs><marker id="workflow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="68" y="12" text-anchor="middle">training (1 to 3)</text>
  <text class="fig-note" x="232" y="12" text-anchor="middle">test (step 4)</text>
  <rect class="fig-box" x="8" y="22" width="120" height="32" rx="4" id="workflow-l0"/>
  <text class="fig-note" x="68" y="42" text-anchor="middle">pictures</text>
  <rect class="fig-box" x="8" y="68" width="120" height="32" rx="4" id="workflow-l1"/>
  <text class="fig-text" x="68" y="88" text-anchor="middle">1 features</text>
  <path class="fig-line" d="M68 54 L68 68" marker-end="url(#workflow-arrow)" data-to="workflow-l1"/>
  <rect class="fig-box" x="8" y="114" width="120" height="32" rx="4" id="workflow-l2"/>
  <text class="fig-text" x="68" y="134" text-anchor="middle">2 cluster</text>
  <path class="fig-line" d="M68 100 L68 114" marker-end="url(#workflow-arrow)" data-to="workflow-l2"/>
  <rect class="fig-box" x="8" y="160" width="120" height="32" rx="4" id="workflow-l3"/>
  <text class="fig-text" x="68" y="180" text-anchor="middle">3 a person names</text>
  <path class="fig-line" d="M68 146 L68 160" marker-end="url(#workflow-arrow)" data-to="workflow-l3"/>
  <rect class="fig-box" x="172" y="22" width="120" height="32" rx="4" id="workflow-r0"/>
  <text class="fig-note" x="232" y="42" text-anchor="middle">new picture</text>
  <rect class="fig-box" x="172" y="68" width="120" height="32" rx="4" id="workflow-r1"/>
  <text class="fig-text" x="232" y="88" text-anchor="middle">same features</text>
  <path class="fig-line" d="M232 54 L232 68" marker-end="url(#workflow-arrow)" data-to="workflow-r1"/>
  <rect class="fig-box" x="172" y="114" width="120" height="32" rx="4" id="workflow-r2"/>
  <text class="fig-text" x="232" y="134" text-anchor="middle">nearest centroid</text>
  <path class="fig-line" d="M232 100 L232 114" marker-end="url(#workflow-arrow)" data-to="workflow-r2"/>
  <rect class="fig-box fig-focus" x="172" y="160" width="120" height="32" rx="4" id="workflow-r3"/>
  <text class="fig-text" x="232" y="180" text-anchor="middle">cat cluster</text>
  <path class="fig-line" d="M232 146 L232 160" marker-end="url(#workflow-arrow)" data-to="workflow-r3"/>
  <path class="fig-line" d="M128 130 L172 130" marker-end="url(#workflow-arrow)" data-to="workflow-r2"/>
  <path class="fig-line" d="M128 176 L172 176" marker-end="url(#workflow-arrow)" data-to="workflow-r3"/>
</svg>
```

```html figure=centroids
<svg viewBox="0 0 300 206" role="img" aria-label="A plot of weight in kilograms across and snout length in centimetres up. Three cats at (3, 2), (5, 3) and (4, 4) are outlined as one cluster, with their centroid, a cross, at (4, 3). Three dogs at (18, 9), (22, 8) and (20, 10) form the other cluster, centroid (20, 9). A new picture at (6, 4) is joined to both centroids by lines with end ticks: 2.24 to the cat centroid and 14.87 to the dog centroid.">
  <style>.centroids-dot { fill: var(--fg); } .centroids-cross { fill: none; stroke: var(--fg); stroke-width: 2; } .centroids-new { fill: var(--accent); stroke: var(--accent); }</style>
  <path class="fig-line" d="M32 14 V186 H285"/>
  <text class="fig-note" x="87" y="200" text-anchor="middle">5</text>
  <text class="fig-note" x="142" y="200" text-anchor="middle">10</text>
  <text class="fig-note" x="197" y="200" text-anchor="middle">15</text>
  <text class="fig-note" x="252" y="200" text-anchor="middle">20</text>
  <text class="fig-note" x="25" y="120" text-anchor="end">5</text>
  <text class="fig-note" x="25" y="50" text-anchor="end">10</text>
  <path class="fig-line" d="M87 186 v4 M142 186 v4 M197 186 v4 M252 186 v4 M28 116 h4 M28 46 h4"/>
  <text class="fig-note" x="38" y="18">snout (cm)</text>
  <text class="fig-note" x="285" y="180" text-anchor="end">weight (kg)</text>
  <ellipse class="fig-line" cx="76" cy="144" rx="19" ry="24"/>
  <ellipse class="fig-line" cx="252" cy="60" rx="32" ry="25"/>
  <text class="fig-note" x="106" y="162">cat centroid (4, 3)</text>
  <path class="fig-line" d="M103 158 L81 147"/>
  <text class="fig-note" x="292" y="29" text-anchor="end">dog centroid (20, 9)</text>
  <path class="fig-line" d="M214 33 L247 56"/>
  <path class="fig-line" d="M98 130 L252 60 M99.24 132.73 L96.76 127.27 M253.24 62.73 L250.76 57.27"/>
  <path class="fig-line" d="M98 130 L76 144 M96.39 127.47 L99.61 132.53 M74.39 141.47 L77.61 146.53"/>
  <text class="fig-text" x="169" y="86" text-anchor="middle">14.87</text>
  <text class="fig-text" x="104" y="142">2.24</text>
  <circle class="centroids-dot" cx="65" cy="158" r="3.5"/>
  <circle class="centroids-dot" cx="87" cy="144" r="3.5"/>
  <circle class="centroids-dot" cx="76" cy="130" r="3.5"/>
  <circle class="centroids-dot" cx="230" cy="60" r="3.5"/>
  <circle class="centroids-dot" cx="274" cy="74" r="3.5"/>
  <circle class="centroids-dot" cx="252" cy="46" r="3.5"/>
  <path class="centroids-cross" d="M71 139 L81 149 M81 139 L71 149"/>
  <path class="centroids-cross" d="M247 55 L257 65 M257 55 L247 65"/>
  <circle class="centroids-new" cx="98" cy="130" r="4.5"/>
  <text class="fig-text" x="94" y="104" text-anchor="end">new</text>
  <text class="fig-text" x="94" y="118" text-anchor="end">(6, 4)</text>
</svg>
```

```html figure=genes
<svg viewBox="0 0 300 194" role="img" aria-label="A strip 284 units wide and 7 units tall: the gene table of 500 rows and 20,000 columns, drawn to scale, 40 times wider than it is tall. An arrow marked dimensionality reduction leads to a plot with two axes, column 1 and column 2, where 21 of the 500 people are drawn as dots in three groups.">
  <style>.genes-strip { fill: var(--muted); fill-opacity: 0.4; stroke: var(--muted); } .genes-dot { fill: var(--accent); }</style>
  <defs><marker id="genes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="14">20,000 columns, one per gene</text>
  <rect class="genes-strip" x="8" y="22" width="284" height="7.1"/>
  <text class="fig-note" x="8" y="43.1">500 rows, drawn to scale</text>
  <path class="fig-line" d="M150 50 L150 80" marker-end="url(#genes-arrow)"/>
  <text class="fig-text" x="158" y="62">dimensionality</text>
  <text class="fig-text" x="158" y="76">reduction</text>
  <path class="fig-line" d="M40 90 V172 H270"/>
  <text class="fig-note" x="46" y="94">column 2</text>
  <text class="fig-note" x="270" y="166" text-anchor="end">column 1</text>
  <g class="genes-dot" data-count="21"><circle cx="80" cy="140" r="2.5" data-item/><circle cx="89" cy="135" r="2.5" data-item/><circle cx="72" cy="146" r="2.5" data-item/><circle cx="86" cy="149" r="2.5" data-item/><circle cx="75" cy="131" r="2.5" data-item/><circle cx="93" cy="144" r="2.5" data-item/><circle cx="68" cy="137" r="2.5" data-item/><circle cx="150" cy="110" r="2.5" data-item/><circle cx="159" cy="105" r="2.5" data-item/><circle cx="142" cy="116" r="2.5" data-item/><circle cx="156" cy="119" r="2.5" data-item/><circle cx="145" cy="101" r="2.5" data-item/><circle cx="163" cy="114" r="2.5" data-item/><circle cx="138" cy="107" r="2.5" data-item/><circle cx="214" cy="136" r="2.5" data-item/><circle cx="223" cy="131" r="2.5" data-item/><circle cx="206" cy="142" r="2.5" data-item/><circle cx="220" cy="145" r="2.5" data-item/><circle cx="209" cy="127" r="2.5" data-item/><circle cx="227" cy="140" r="2.5" data-item/><circle cx="202" cy="133" r="2.5" data-item/></g>
  <text class="fig-note" x="292" y="188" text-anchor="end">a few of the 500, one dot each</text>
</svg>
```

```html figure=twoways
<svg viewBox="0 0 300 152" role="img" aria-label="Two small plots of gene A across and gene B up, with the same scale on both axes, six patients each. Left: B is exactly twice A, so the dots lie on a steep line and B can be dropped with nothing lost. Right: B is only about twice A; one new column along the line keeps most of both, and loses only the small distance of each dot from the line.">
  <style>.twoways-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="12">B is twice A</text>
  <path class="fig-line" d="M24 30 V116 H80"/>
  <path class="fig-line" d="M36 116 v3 M48 116 v3 M60 116 v3 M72 116 v3 M21 104 h3 M21 92 h3 M21 80 h3 M21 68 h3 M21 56 h3 M21 44 h3"/>
  <text class="fig-note" x="28" y="34">gene B</text>
  <text class="fig-note" x="80" y="130" text-anchor="end">gene A</text>
  <text class="fig-note" x="8" y="146">drop B: nothing lost</text>
  <circle class="twoways-dot" cx="30" cy="104" r="2.5"/>
  <circle class="twoways-dot" cx="36" cy="92" r="2.5"/>
  <circle class="twoways-dot" cx="42" cy="80" r="2.5"/>
  <circle class="twoways-dot" cx="48" cy="68" r="2.5"/>
  <circle class="twoways-dot" cx="54" cy="56" r="2.5"/>
  <circle class="twoways-dot" cx="60" cy="44" r="2.5"/>
  <text class="fig-text" x="154" y="12">B about twice A</text>
  <path class="fig-line" d="M170 30 V116 H226"/>
  <path class="fig-line" d="M182 116 v3 M194 116 v3 M206 116 v3 M218 116 v3 M167 104 h3 M167 92 h3 M167 80 h3 M167 68 h3 M167 56 h3 M167 44 h3"/>
  <text class="fig-note" x="174" y="34">gene B</text>
  <text class="fig-note" x="226" y="130" text-anchor="end">gene A</text>
  <text class="fig-note" x="154" y="146">keeps most of both</text>
  <path class="fig-line fig-focus" d="M172.4 111.2 L207.8 40.4"/>
  <text class="fig-text" x="216" y="48">new column</text>
  <circle class="twoways-dot" cx="182.26" cy="107.13" r="2.5"/>
  <circle class="twoways-dot" cx="176.63" cy="89.32" r="2.5"/>
  <circle class="twoways-dot" cx="195.16" cy="83.58" r="2.5"/>
  <circle class="twoways-dot" cx="187.74" cy="64.87" r="2.5"/>
  <circle class="twoways-dot" cx="205.37" cy="58.68" r="2.5"/>
  <circle class="twoways-dot" cx="200.63" cy="41.32" r="2.5"/>
  <path class="fig-line" d="M195.16 83.58 L188 80 M196.27 81.34 L194.04 85.81 M189.12 77.76 L186.88 82.24"/>
  <text class="fig-note" x="201.16" y="93.58">lost</text>
</svg>
```
