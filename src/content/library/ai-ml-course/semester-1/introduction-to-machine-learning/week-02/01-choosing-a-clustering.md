---
title: "Choosing a clustering, and the rest of unsupervised learning"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Hard and soft clusters, choosing K, placing new rows, spam with and without labels, and cutting columns with dimensionality reduction."
---

[Clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) is sorting rows that have no label into groups of similar rows, called clusters. The algorithm does the sorting. A person makes four decisions around it: three before it runs, one after.

Before it runs, a person chooses:

1. Which **features** describe each row. These become the columns that the algorithm sees.
2. The **number of clusters**, $K$.
3. Whether the result is **[hard or soft](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)**.

After it runs, a person [reads the clusters and names them](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/).

```figure
choices
The four decisions around a clustering. Features set the rows. The number K and hard or soft set the algorithm. Then a person reads and names the clusters.
```

Each decision depends on the question asked of the data. One data set can have several clusterings, each right for its own question. This post works through each of those decisions, then looks at two more things: using clusters to place new rows, and cutting a table with too many columns down to a few.

## Hard and soft, written as numbers

A quick reminder: in a [hard clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) each row belongs to exactly one cluster. In a [soft clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) each row has a [share](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) in every cluster. What is new here is the notation, once there are more than two clusters.

Let $K$ be the number of clusters, numbered 1 to $K$.

**Hard.** Row $i$ gets one cluster number $c_i$, which is one of 1, 2, ..., $K$.

**Soft.** Row $i$ gets a share $r_{ik}$ in each cluster $k$. Two rules govern the shares:

$$
\begin{aligned}
0 \le r_{ik} &\le 1 \\
\sum_{k=1}^{K} r_{ik} &= 1
\end{aligned}
$$

Each share is between 0 and 1, and the shares of one row add up to 1 over all $K$ clusters. The symbol $\sum$ means "add up": here, add $r_{ik}$ for $k$ from 1 to $K$.

Hard clustering is the special case of soft in which every share is 0 or 1. For example, $c_i = 2$ with $K = 3$ can be written as the shares 0, 1, 0.

Before looking at the figure, consider this: row D has soft shares 0.05, 0.35, 0.6 in clusters 1, 2, 3. If D must go to exactly one cluster, which one? And what information is lost?

```figure
shares
Four rows with K = 3. Hard clustering above, soft below. Bar length is the share. The largest soft share of each row is drawn dark.
```

In all four rows, the largest soft share falls in the same cluster that the hard result picks. The usual rule for turning soft into hard is to assign each row to the cluster with the [largest share](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). Row D goes to cluster 3. What is lost: its share of 0.35 in cluster 2, which says D sits between the two clusters.

When two or more clusters tie for the largest share, a fixed rule is needed, such as picking the first of the tied clusters.

Another rule uses a limit instead of the largest share: a person sets a [cut-off](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), and a row joins every cluster where its share reaches that cut-off. With a cut-off of 0.7, D joins no cluster at all. With a cut-off of 0.3, D joins clusters 2 and 3. So a cut-off does not always give a hard clustering: it can leave a row in no cluster, or in more than one. More than one is possible only when the cut-off is 0.5 or less, because the shares add up to 1.

The **Gaussian mixture model** is the usual way to get a soft clustering. In it, $r_{ik}$ is the probability, under the fitted model, that row $i$ belongs to cluster $k$.

## How many clusters

A common wrong idea: hard clustering fixes the number of clusters, and soft leaves it open. That is not right. It is the algorithm that decides whether $K$ must be chosen first, not the choice of hard or soft.

```figure
setk
Four algorithms sorted by kind of result, hard or soft, and by whether K is needed before they start.
```

[K-means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) is hard and needs $K$ first (the "k" in its name is this number). The Gaussian mixture model is soft and also needs $K$ first. Spectral clustering, another common algorithm, needs $K$ too.

A [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) has no such choice to make. Its [classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) are the values in the [label](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) column. A spam filter has two, spam and not spam, known before [training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). With no label column, the number of clusters has to come from the problem being solved, from the level of detail wanted.

Choosing $K$ is one of the hardest parts of clustering. For [k-means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), one hint is the [elbow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) in the [sum of squared errors (SSE)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/). SSE is each row's squared [distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) to the [centroid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) of its own cluster, all added up. The elbow is the number of clusters after which one more lowers the SSE only a little. It is a hint only: a person reading the clusters still decides.

A wrong number of clusters usually shows only when a person reads the result. Take brain scans [clustered into regions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), where one row is one small piece of the brain and the features are the measurements taken there. The [coarse map](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) has five regions, and finer maps have many more. Suppose the algorithm was given $K = 6$.

```figure
regions
Six clusters from brain scans, read against the five brain regions. Clusters 1, 2, 3 and 6 each match one region. Clusters 4 and 5 are both parts of the occipital lobe and are marked for merging.
```

Clusters 1, 2, 3 and 6 each match one region: frontal, parietal, temporal and cerebellum. Clusters 4 and 5 are both parts of the occipital lobe. They split that lobe one level further down the brain's map than the other four clusters go. The algorithm looked only for tight groups in the numbers. Only someone who knows the brain sees that one of the splits is at a different level. A person merges clusters 4 and 5 and keeps five. Five is right here because the question is about the main regions. A study of the finer parts of the brain would want more clusters.

### Algorithms that work without K

Two common algorithms do not need $K$ before they start. Each leaves a different choice to a person. Both produce hard clusterings.

**[Hierarchical clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)** builds groups inside groups. Picking the level afterwards picks $K$.

Consider a news site such as Google News. Articles from many sources about the same event are grouped into one story. Stories are grouped under broader topics. This is clustering, because new events happen every day and there are no labels to learn them from. A few broad topics or many single stories: that is the choice of level.

**DBSCAN** makes a cluster out of each dense region of rows. As many clusters form as there are dense regions. A row that sits in a sparse place joins no cluster at all. A person sets two things: how close rows must be (a distance) for them to count as neighbours, and how many rows must be that close for a place to count as dense. Different settings can give a different number of clusters.

```figure
nok
Left, hierarchical clustering: the same twelve rows grouped into 2 topics or 5 stories, by picking the level. Right, DBSCAN: two dense groups become clusters, two rows in sparse places join none, and a dashed circle shows the distance a person sets.
```

## The same data, two questions

Another wrong idea: hard clustering gives one definite cluster per row, so it suits every problem that ends in a decision. In fact, the question asked of the data decides both the grouping and the kind of clustering. The same data can call for either.

Imagine seven areas of the brain, measured in the same patients. In each half of the brain there is one area for touch, one for hearing and one for sight. A seventh area, in the left half, serves two senses: sight and hearing.

```figure
brain
Seven brain areas grouped two ways. By half: 2 hard clusters, every area in exactly one half. By sense: 3 clusters running across both halves, with the area that serves two senses sitting in the overlap of the hearing and sight clusters.
```

"Which half of the brain?" Every area belongs to exactly one half, with a clean border between them. Hard clustering with 2 clusters works.

"Which sense?" Three clusters, one each for touch, hearing and sight, running across both halves. The seventh area belongs partly to two of them. Soft clustering suits this question better.

The data did not change. The question changed, and with it the grouping and the kind of clustering. A clustering can be judged right or wrong only against the question it was made for.

## Spam, with labels and without

Spam filtering appears as a use of both supervised and unsupervised learning. The puzzle: "spam or not spam" is exactly what a label holds. What decides which approach is used is whether the mail at hand comes with that answer attached.

Both start with [feature extraction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): each mail is turned into a row of numbers. The features here are made up: the number of links, the number of words such as "free" or "winner", and whether the sender is known, meaning in the contacts.

| Mail | Links, words, known | Label |
| --- | --- | --- |
| 1 | 0, 0, yes | not spam |
| 2 | 7, 5, no | spam |
| 3 | 1, 0, yes | not spam |
| 4 | 4, 3, no | spam |

(The "yes" and "no" become 1 and 0 before a method uses them.)

```figure
spam
Two paths. With labels: a table with features and a label column trains a classifier, which sorts new mail into the inbox or the spam folder. Without labels: the same features with no label column go into clustering, which makes two groups of 30 and 20. A person reads samples and names them afterwards.
```

**With labels:** people have already marked the mails. A [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) learns which features go with each label, then [predicts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) whether each new mail is spam. Most spam filters work this way.

**Without labels:** suppose none of the 50 mails have been sorted. Clustering produces two groups of 30 and 20. A person reads a sample from each. Most of the ones read in the group of 20 are spam, so that group is named the spam cluster. Most in the group of 30 are not, so it is named the not-spam cluster. The names come after. No label was used at any point.

There is a limit. Clustering groups by the strongest pattern in the features. Nothing forces that pattern to be spam against the rest. It could be work mail against personal mail, or newsletters against everything else. Only reading the mails shows which pattern the clusters found.

A label column shows a classifier exactly which difference to learn. So labels are used wherever they can be had, and clustering when none exist.

The two can be combined: cluster a large pile of unlabelled mail, read a few from each cluster, give the cluster's mails that label, then train a classifier on them. Many labels for little reading. This works only when each cluster is nearly all one kind of mail; otherwise many labels are wrong. This is one form of [semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/), learning from a few labelled rows and many unlabelled ones.

**A/B testing** is a different thing entirely. It runs two live versions of a system, such as two filters, each given to a different group of users, to measure which does better before everyone gets it. It does not turn unlabelled mail into training data.

## Why spam filters fall behind

Spammers keep changing their methods. When can a filter first catch mail that uses a trick it has never seen before?

A filter is [trained again in a loop](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) as people mark new mail. It can learn a new trick only after some mail using that trick has been marked and the filter has been retrained on it. Until then, such a mail is caught only if something else in it already looks like spam.

```figure
lag
Eighteen mails using one new trick, in order of arrival. With batch retraining, the first eleven get through. With online learning, only the first two do. Hollow dots are missed, filled dots are caught. Counts are made up, for a trick that hides every known sign of spam.
```

The same limit holds for every learning method: no model learns a pattern before it has seen examples of it.

**Online learning** means updating the model with each new record as it arrives, instead of waiting for the next scheduled retraining. This shortens the wait. Each update still comes from a mail that has already arrived and, in this case, needs someone to mark it. For more on [how often a model is updated, and concept drift](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) (the name for a change in the patterns behind the data), see the later post.

## The steps of unsupervised learning

Unsupervised learning follows the same steps as [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), but starts from data with no labels. Take a pile of pictures of cats and dogs, with nothing written on them.

```figure
workflow
Training, steps 1 to 3: pictures become features, features are clustered, a person names the clusters. Test, step 4: a new picture, the same features, nearest centroid, placed in the cat cluster. Arrows carry the centroids and names from training to test.
```

1. **Extract features.** A picture cannot be used as it is. Each becomes a row of numbers: colour, size of the face, shape of the ears, length of the snout, length of the tail, height, weight. Someone who knows animals could suggest better ones.
2. **Cluster.** Two clusters are learned from the data at hand. This is the training phase.
3. **Name.** A person looks at the results: one cluster holds only cats, most pictures in the other are dogs.
4. **Place new pictures**, with the same features measured the same way. This is the test phase. A new cat should land in the cat cluster.

So unsupervised learning can have a test phase. It means using the clusters on new rows. There is no score to report: there are no labels to compare with.

The usual way to place a new row, for clusters with centroids such as those from k-means: the new row goes to the cluster whose centroid is nearest. A **centroid** (reminder) is the centre of a [cluster](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), the average of its rows, feature by feature.

## Placing a new picture

Two features: weight in kg and snout length in cm. The cats are at (3, 2), (5, 3) and (4, 4). The dogs are at (18, 9), (22, 8) and (20, 10). Each centroid is the average of its cluster's rows in each feature:

$$
\begin{aligned}
&\text{cat centroid} \\
&= \left( \frac{3 + 5 + 4}{3}, \frac{2 + 3 + 4}{3} \right) \\
&= (4, 3) \\[6pt]
&\text{dog centroid} \\
&= \left( \frac{18 + 22 + 20}{3}, \frac{9 + 8 + 10}{3} \right) \\
&= (20, 9)
\end{aligned}
$$

A new picture has weight 6 kg and snout 4 cm: the point (6, 4). To decide which cluster it joins, compute the straight-line (Euclidean) [distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) to each centroid. The formula: square the gap in each feature, add the squares, take the square root. $d(a, b)$ is the distance between points $a$ and $b$.

$$
\begin{aligned}
&d(\text{new}, \text{cat}) \\
&= \sqrt{
  (6 - 4)^2 + (4 - 3)^2
} \\
&= \sqrt{4 + 1}
 = \sqrt{5}
 \approx 2.24
\end{aligned}
$$

$$
\begin{aligned}
&d(\text{new}, \text{dog}) \\
&= \sqrt{
  (6 - 20)^2 + (4 - 9)^2
} \\
&= \sqrt{196 + 25}
 = \sqrt{221} \\
&\approx 14.87
\end{aligned}
$$

2.24 is smaller, so the new picture goes to the cat cluster.

```figure
centroids
Six pictures and two centroids as crosses, with the new picture at (6, 4). Lines with end ticks show each distance: 2.24 to the cat centroid, 14.87 to the dog centroid.
```

The features here are left in kg and cm to keep the numbers small. Because weight spreads over a much wider range than snout length, it counts for more in the distance. In practice, features are usually put on [comparable scales](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) first, and the new row is scaled exactly as the training rows were.

Here is the test phase in Java, using the [`distance` method](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) from the earlier post:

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

### When placement goes wrong

This method can be wrong, and nothing shows it. Consider a small dog with a short snout at (7, 4). The distance to the cat centroid is $\sqrt{10} \approx 3.16$, and to the dog centroid $\sqrt{194} \approx 13.93$. It is placed with the cats.

Why? The dog cluster was learned from large dogs. In weight and snout length, this small dog looks like a cat. The fix would be a feature that differs between cats and dogs of every size. And because there is no label on the new picture, the mistake goes unnoticed unless a person looks. Clusters are only as good as the features chosen in step 1.

### Try it

With a snout of 6 cm, what is the lightest whole weight in kg that puts a new picture in the dog cluster?

The demo below lets you tap the plot to place a new picture at any whole-kg, whole-cm point. It shows both distances, draws the nearer centroid's line in blue, and names the cluster.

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

The answer is 13 kg. At (12, 6), both distances are $\sqrt{73} \approx 8.54$, a tie. The `nearestCluster` method keeps the first centroid it found and replaces it only with a strictly nearer one. The cat centroid comes first, so the tie goes to cats. At (13, 6), the distance to the cat centroid is $\sqrt{90} \approx 9.49$ and to the dog centroid $\sqrt{58} \approx 7.62$, so the picture joins the dogs.

## Dimensionality reduction: fewer columns

Sometimes the problem is not grouping rows but having too many columns. A laboratory test might measure how active each gene is in a tissue sample. Humans have roughly 20,000 genes that carry instructions for proteins. Test 500 people and you get a table with 500 rows and 20,000 columns.

```figure
genes
The gene table drawn to scale: 40 times as many columns as rows. Below, after dimensionality reduction to two columns, 21 of the 500 people are drawn as dots and three groups appear. The picture is made up; real data need not show groups.
```

Each column is one axis of the space where rows are points and [distances](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) are measured. **Dimensionality** is the number of columns. **Dimensionality reduction** turns a table with many columns into one with fewer, keeping as much as possible of the information they held.

The methods described here use no label, only the columns, so they are unsupervised. They are often run before clustering.

Why reduce?

- Two columns can be drawn and looked at, in [exploratory data analysis (EDA)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), the close look at the data before training.
- Fewer columns cost less to store and work with.
- [Redundant](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) columns are removed.
- Fewer columns mean fewer chances for patterns that hold only by chance. This matters most when columns far outnumber rows, the [small $n$, large $p$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) situation ($n$ = rows, $p$ = columns).

You cannot just drop columns at random: the columns that tell the most could be among those dropped. There are two disciplined approaches.

```figure
twoways
Two ways to reduce columns. Left: gene B is exactly twice gene A, so B can be dropped with nothing lost. Right: B is only about twice A, and one new column along the line keeps most of both. Lost: the small distance of each dot from the line.
```

**Drop a column.** On the left, gene B is exactly twice gene A in every patient, so B can be worked out from A. It is a [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). Drop it, and nothing is lost.

**Build a new column.** On the right, B is only about twice A. Neither can be worked out exactly from the other. One new column, running along the line through the dots, replaces both. What is lost is the small distance of each dot from that line.

A real case like the one on the right: [two genes, one about twice the other in every patient](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/). The new column in the figure is a weighted sum of A and B.

**Principal component analysis (PCA)** builds new columns, each a weighted sum of all the original columns. The new columns are ordered by how much of the spread of the data each one captures, where spread means how much the rows differ from one another. Keeping the first few new columns keeps most of the spread when the original columns rise and fall together, as genes A and B do. When the original columns are unrelated, a few new columns keep much less. The deeper assumption is that large spread means useful information. That is usually reasonable, but not guaranteed. For [a little more on PCA](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), see the later post.

**t-SNE** (met in the [unsupervised learning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)) draws rows with many columns as points on a flat picture, so a person can see whether groups are there. Gaps between groups in that picture are not reliable distances.

Drawing the reduced data is one way for a person to judge whether the reduction kept what was wanted.

This post names these methods and what they do; it does not teach how they work internally.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $K$ | "capital K": the number of clusters |
| $k$ | "k": one cluster, any of 1 to $K$ |
| $c_i$ | "c i": the cluster number of row $i$ in a hard clustering |
| $r_{ik}$ | "r i k": the share of row $i$ in cluster $k$ in a soft clustering |
| $\sum$ | "sum": add up the term after it |
| $d(a, b)$ | "d of a, b": the straight-line distance between $a$ and $b$ |

## What to remember

- **Hard:** one cluster number $c_i$ per row. **Soft:** a share $r_{ik}$ in every cluster, between 0 and 1, adding up to 1. The largest share turns soft into hard.
- The algorithm, not hard or soft, decides whether $K$ comes first. Hierarchical clustering leaves a level to a person. DBSCAN leaves what counts as dense.
- The question decides the grouping and whether hard or soft fits. A person reads and names the clusters, and may merge parts of one group.
- Spam: supervised with labels, unsupervised without. Without labels the clusters may not split spam from the rest at all.
- No model learns a pattern before it has seen examples of it.
- A new row goes to the cluster with the nearest centroid. Clusters are only as good as the features.
- Dimensionality reduction: fewer columns, no label used. Drop redundant columns, or build new ones as weighted sums, as PCA does.

## Test yourself

1. A row has soft shares 0.2, 0.5, 0.3 in clusters 1, 2, 3. What is $c_i$ if made hard by the largest share? Could another row have shares 0.6, 0.5, 0.1?

2. Someone says soft clustering does not need the number of clusters chosen, because a row can belong to several clusters. Is that right? Which of k-means, Gaussian mixture model, hierarchical clustering and DBSCAN take $K$ before they start?

3. A company has 2,000 support requests, none sorted, and wants the ones about billing. How could clustering help, and what must a person still do?

4. Cat centroid (4, 3), dog centroid (20, 9). A new picture is at (15, 6). Which cluster?

5. A table has 300 rows and 5,000 columns. Give two reasons to reduce the number of columns. Why not drop columns at random?

6. Draw from memory the seven brain areas grouped by half and by sense, and mark the area that serves two senses. Then compare with the figure.

> **Answers.**
>
> 1. $c_i = 2$, because 0.5 is the largest share. No: 0.6 + 0.5 + 0.1 = 1.2, but the shares must add up to 1.
>
> 2. No. The algorithm decides whether $K$ is needed, not whether the result is hard or soft. K-means (hard) and the Gaussian mixture model (soft) both take $K$ first. Hierarchical clustering and DBSCAN do not.
>
> 3. Extract features from each request (such as its words). Cluster them. Read a sample from each cluster and name it. A cluster that is mostly about billing holds many of the requests wanted. A person must check that the clusters split by topic at all, and may need a different number of clusters or different features.
>
> 4. Dog cluster. Gaps to the cat centroid: 11 and 3. Distance $\sqrt{11^2 + 3^2} = \sqrt{130} \approx 11.40$. Gaps to the dog centroid: 5 and 3. Distance $\sqrt{5^2 + 3^2} = \sqrt{34} \approx 5.83$. 5.83 is smaller.
>
> 5. Any two of: to draw and see the data (EDA), to remove redundant columns, to save computation, to avoid patterns that hold only by chance when columns far outnumber rows. Dropping at random could lose the columns that carry the most information.
>
> 6. Compare with the figure of the brain areas. Two rings, one per half. Then three rings across both halves for touch, hearing and sight, with the hearing and sight rings overlapping at the area that serves both senses.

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
