# Facts for "Choosing a clustering, and the rest of unsupervised learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". The rows A to D, the six brain clusters, the seven brain areas, the mails, the cats and dogs, the 500 people: made-up.

## Links (full addresses, use each once or more)
- clustering, cluster, hard and soft, shares, largest share and cut-off, distance and its Java method, centroid, SSE, elbow, k-means, hierarchical clustering, the coarse map of the brain, a person reads the clusters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- classifier, class, label, feature extraction, redundant feature, training then predicting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- the loop in which a spam filter is trained again on newly marked mail: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- exploratory data analysis (EDA): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- learning from a few labelled rows and many unlabelled: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/
- how often a model is updated, concept drift: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- two genes, one about twice the other in every patient: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- small $n$, large $p$: far fewer rows than columns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- features on comparable scales: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- a little more on PCA: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/

## What problem this solves. Figure `choices`
- reminder (link: unsupervised learning): clustering = sorting rows with no label into groups of similar rows, called clusters. the algorithm does the sorting. a person makes four decisions around it
- before it runs, three: which features describe each row. the number of clusters. hard or soft
- after it, one: read the clusters, name them
- `choices`: the four decisions, each of the first three with an arrow to the step it sets. features -> rows. number K, hard/soft -> algorithm. then clusters -> read, name
- each decision depends on the question asked of the data. so one data set can have several clusterings, each right for its own question
- also in this post: clusters used to place new rows. data with too many columns cut down to a few first

## Hard and soft, written as numbers. Figure `shares`
- reminder, already taught (link: unsupervised learning), keep short: hard = each row in exactly one cluster. soft = each row has a share in every cluster
- new here: the notation, with more than two clusters
- $K$ = number of clusters, numbered 1 to $K$
- hard: row $i$ gets one cluster number $c_i$, one of 1 to $K$
- soft: row $i$ gets a share $r_{ik}$ in each cluster $k$. two rules, on their own line:

$$
0 \le r_{ik} \le 1 \qquad \text{and} \qquad \sum_{k=1}^{K} r_{ik} = 1
$$

- each share between 0 and 1. the shares of one row add up to 1 over all $K$ clusters. $\sum$ = add up, here for $k$ from 1 to $K$
- question for the reader, before `shares`: row D has soft shares 0.05, 0.35, 0.6. if it must go to one cluster, which? what is lost?
- `shares`: four rows, $K = 3$, hard above, soft below. bar length = share. largest soft share of each row drawn dark

| Row | Hard $c_i$ | Hard as shares | Soft shares |
| --- | --- | --- | --- |
| A | 1 | 1, 0, 0 | 0.8, 0.1, 0.1 |
| B | 2 | 0, 1, 0 | 0.2, 0.7, 0.1 |
| C | 2 | 0, 1, 0 | 0.1, 0.6, 0.3 |
| D | 3 | 0, 0, 1 | 0.05, 0.35, 0.6 |

- (the figure already shows this table: no need to type it)
- in all four rows the largest soft share is in the cluster of the hard result
- hard = the special case of soft in which every share is 0 or 1. so $c_i = 2$ with $K = 3$ can be written 0, 1, 0
- soft made hard: usual rule, the cluster with the largest share. D goes to cluster 3. lost: its share of 0.35 in cluster 2, which says D lies between the two
- tie for the largest: needs a fixed rule, such as the first of the tied clusters
- another rule, a cut-off a person sets: a row joins every cluster where its share reaches the cut-off. 0.7: D joins none. 0.3: D joins clusters 2 and 3
- so a cut-off can leave a row in no cluster, or in more than one. more than one is possible only when the cut-off is 0.5 or less, because the shares add up to 1
- Gaussian mixture model: the usual way to get a soft clustering. in it $r_{ik}$ = the probability, under the fitted model, that row $i$ belongs to cluster $k$

## How many clusters. Figures `setk`, `regions`, `nok`
- a common wrong idea: hard clustering fixes the number, soft leaves it open. correct: the algorithm decides whether $K$ comes first, not hard or soft
- `setk`: four algorithms, by kind of result and by whether $K$ is needed

| Algorithm | Result | Needs K first? | What a person sets |
| --- | --- | --- | --- |
| k-means | hard | yes | K |
| Gaussian mixture | soft | yes | K |
| hierarchical | hard | no | the level, afterwards |
| DBSCAN | hard | no | how close counts as dense |

- (the figure shows this table: no need to type it)
- Gaussian mixture: here the usual kind, whose number is given beforehand
- k-means: its "k" is this number. spectral clustering, another common algorithm, also needs $K$ first
- choosing $K$: one of the hardest parts of clustering
- hint for k-means (link: unsupervised learning): the elbow in the sum of squared errors (SSE). SSE = each row's squared distance to the centroid of its own cluster, all added up. elbow = the number of clusters after which one more lowers the SSE only a little. a hint only: a person reading the clusters still decides
- a classifier has no such choice. its classes = the values in the label column. spam filter: two, spam and not spam, known before training
- no label column: the number has to come from the problem being solved, from the level of detail wanted
- a wrong number usually shows only when a person reads the result
- example: brain scans clustered into regions. one row = one small piece of the brain. features = the measurements taken there. coarse map of the brain (link: unsupervised learning): five regions. finer maps: many more
- `regions`: scans clustered into six, read against the five regions. clusters 1, 2, 3, 6 match one region each: frontal, parietal, temporal, cerebellum. clusters 4 and 5 are both parts of the occipital lobe
  - 4 and 5 are one level further down the brain's map than the other four. a person merges them, keeps five
  - the algorithm looked only for tight groups. only someone who knows the brain sees that one split is at another level
  - condition: five is right here because the question is about the main regions. a study of the finer parts would want more
- two common algorithms work without $K$. each leaves another choice to a person. both hard
- `nok`, left, hierarchical clustering: the same twelve rows twice, groups inside groups. picking the level picks $K$. topics: K = 2. stories inside them: K = 5
- example with that shape: a news site such as Google News. articles from many sources about the same event -> one story. stories -> under broader topics. clustering, because new events happen every day, so no labels to learn them from. a few broad topics or many single stories = the choice of level
- `nok`, right, **DBSCAN**: makes a cluster of each dense region of rows, as many clusters as there are dense regions. a row in a sparse place joins none. dashed circle = how close rows must be
- a person sets two things for DBSCAN: how close counts as near (a distance), and how many rows must be that near for a place to count as dense. the figure shows only the distance. different settings can give a different number of clusters

## The same data, two questions. Figure `brain`
- wrong idea: hard clustering gives one definite cluster, so it suits every problem that ends in a decision. correct: the question asked decides between hard and soft. the same data can call for either
- `brain`: the same seven brain areas, measured in the same patients, grouped twice. in each half: one area each for touch, hearing, sight. a seventh area, in the left half, serves two senses, sight and hearing
- "which half?": every area in exactly one half, clean border between the halves. hard clustering, 2 clusters
- "which sense?": 3 clusters, touch, hearing, sight, each running across both halves. the seventh area belongs partly to two. soft clustering suits better
- data unchanged. question changed, so the grouping and the kind of clustering changed
- a clustering can be judged right or wrong only against the question it was made for

## Spam, with labels and without. Figure `spam`
- spam filtering is listed as a use of supervised and of unsupervised learning. puzzle: "spam or not spam" is exactly what a label holds
- what decides: whether the mail at hand comes with that answer attached
- both start with feature extraction (link: supervised learning): each mail -> a row of numbers. type this table (made-up features):

| Mail | Links | Words such as "free" or "winner" | Sender in contacts | Label |
| --- | --- | --- | --- | --- |
| 1 | 0 | 0 | yes | not spam |
| 2 | 7 | 5 | no | spam |
| 3 | 1 | 0 | yes | not spam |
| 4 | 4 | 3 | no | spam |

- (yes and no become 1 and 0 before a method uses them)
- `spam`, above, with labels: people marked the mails. a classifier learns which features go with each label, then sends each new mail to the inbox or the spam folder. most spam filters work this way
- `spam`, below, no label column: 50 mails clustered into 30 and 20. a person reads a sample of each. most of those read in the 20 are spam -> named the spam cluster. most of those read in the 30 are not -> not spam. names come after, no label used at any point
- limit: clustering groups by the strongest pattern in the features. nothing makes that pattern spam against the rest. could be work mail against personal mail, or newsletters against everything else. only reading the mails shows which
- a label column shows a classifier exactly which difference to learn. so labels are used wherever they can be had, clustering when none exist
- the two combined: cluster a large pile of unlabelled mail, read a few from each cluster, give the cluster's mails that label, train a classifier on them. many labels for little reading. condition: each cluster is nearly all one kind, otherwise many labels are wrong. (link: semi-supervised learning)
- **A/B testing**: a different thing. two live versions of a system, such as two filters, each given to a different group of users, to measure which does better before everyone gets it. does not turn unlabelled mail into training data

## Why spam filters fall behind. Figure `lag`
- spammers keep changing their methods
- question for the reader, before `lag`: when can a filter first catch mail that uses a new trick?
- a filter is trained again in a loop as people mark new mail (link: where ML is used). it can learn a trick only after some mail using it has been marked, and the filter trained on that mail
- until then such a mail is caught only if something else in it already looks like spam
- `lag`: 18 mails using one new trick, one dot each, in order of arrival. hollow = got through, filled = caught. counts made up. drawn for a trick that hides every known sign
  - batch retraining: first 11 missed, until the next retraining. 7 caught after
  - online learning: first 2 missed, until the update. 16 caught after
- same limit for every learning method: no model learns a pattern before it has seen examples of it
- **online learning**: the model is updated with each new record as it arrives. shortens the wait. each update still comes from a mail that has already arrived, and here needs someone to mark it
- how often to update, and the name for a change in the patterns behind the data, concept drift (link: batch, mini-batch and online)

## The steps of unsupervised learning. Figure `workflow`
- same steps as supervised (link: supervised learning), but starts from data with no labels
- example: pictures of cats and dogs, nothing written on them
- `workflow`: left column training, steps 1 to 3. right column test, step 4. arrows across: the centroids, the names
  1. extract features. a picture cannot be used as it is. each becomes a row of numbers: colour, size of the face, shape of the ears, length of the snout, length of the tail, height, weight. someone who knows animals could suggest better ones
  2. cluster. two clusters learned from the data at hand. this is the training phase
  3. name. a person looks: one cluster holds only cats, most pictures in the other are dogs
  4. place new pictures, with the same features measured the same way. the test phase. a new cat should land in the cat cluster
- so unsupervised learning can have a test phase. it means using the clusters on new rows. no score: no labels to compare with
- usual way for clusters with centroids, such as those of k-means: a new row goes to the cluster whose centroid is nearest
- **centroid** (reminder): the centre of a cluster, the average of its rows, feature by feature

## Placing a new picture. Figure `centroids`. Demo `place`
- two features: weight in kg, snout length in cm. cats (3, 2), (5, 3), (4, 4). dogs (18, 9), (22, 8), (20, 10)

$$
\begin{aligned}
\text{cat centroid} &= \left( \frac{3 + 5 + 4}{3}, \frac{2 + 3 + 4}{3} \right) = (4, 3) \\
\text{dog centroid} &= \left( \frac{18 + 22 + 20}{3}, \frac{9 + 8 + 10}{3} \right) = (20, 9)
\end{aligned}
$$

- new picture at (6, 4). straight-line (Euclidean) distance to each centroid: square the gap in each feature, add, take the square root. $d(a, b)$ = distance between points $a$ and $b$

$$
\begin{aligned}
d(\text{new}, \text{cat centroid}) &= \sqrt{(6 - 4)^2 + (4 - 3)^2} = \sqrt{4 + 1} = \sqrt{5} \approx 2.24 \\
d(\text{new}, \text{dog centroid}) &= \sqrt{(6 - 20)^2 + (4 - 9)^2} = \sqrt{196 + 25} = \sqrt{221} \approx 14.87
\end{aligned}
$$

- 2.24 is smaller -> cat cluster
- `centroids`: the six pictures, two centroids as crosses, the new picture, a line with end ticks for each distance
- features left in kg and cm here to keep the numbers small. weight spreads more, so it counts for more. usually features are put on comparable scales first, the new row scaled exactly as the training rows were (link: feature scaling)
- Java, in full. uses the `distance` method of the unsupervised learning post (link):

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

- can be wrong, and nothing shows it. small dog with a short snout at (7, 4): to cat centroid $\sqrt{10} \approx 3.16$, to dog centroid $\sqrt{194} \approx 13.93$. put with the cats
  - why: the dog cluster was learned from large dogs. in weight and snout length this dog looks like a cat
  - needs a feature that differs between cats and dogs of every size
  - no label on the new picture, so the mistake goes unnoticed unless a person looks
  - clusters only as good as the features chosen in step 1
- demo `place`: tap the plot to put a new picture there, whole kg and whole cm. shows both distances, the nearer centroid's line in blue, which cluster it goes to
- question for the reader, before the demo: with a snout of 6 cm, what is the lightest whole weight that joins the dogs?
- answer, after the demo: 13 kg
  - at (12, 6): both distances $\sqrt{73} \approx 8.54$. a tie. `nearestCluster` keeps the first centroid it met and replaces it only with a strictly nearer one. cat centroid comes first -> cats
  - at (13, 6): cat $\sqrt{90} \approx 9.49$, dog $\sqrt{58} \approx 7.62$ -> dogs

## Dimensionality reduction: fewer columns. Figures `genes`, `twoways`
- problem: more columns than anyone can look at, or than most algorithms can use well
- example: a laboratory test measures how active each gene is in a tissue sample. humans have roughly 20,000 genes that carry instructions for proteins. 500 people -> 500 rows, 20,000 columns
- `genes`: that table drawn to scale, 40 times as many columns as rows. below: cut to two columns, people drawn as points (21 of the 500 shown), three groups can be seen. made-up picture: real data need not show groups
- each column = one axis of the space where rows are points and distances are measured
- **dimensionality**: the number of columns of the data
- **dimensionality reduction**: turning a table with many columns into one with fewer, keeping as much as possible of the information they held
- the methods here use no label, only the columns, so unsupervised. often run before clustering
- reasons:
  - two columns can be drawn and looked at, in exploratory data analysis (EDA), the close look at the data before training (link)
  - fewer columns cost less to store and work with
  - redundant columns go
  - fewer chances for patterns that hold only by chance, when columns far outnumber rows: small $n$, large $p$ (link: what real data looks like). $n$ = rows, $p$ = columns
- columns not dropped at random: those that tell the most could be among them
- `twoways`: two ways to cut columns, six patients each, gene A across, gene B up, same scale on both axes
  - left, drop a column: B is exactly twice A, so B can be worked out from A. a redundant feature (link: supervised learning). B dropped, nothing lost
  - right, build a new column: B only about twice A. one new column along the line replaces both. lost: the small distance of each dot from the line
- real case like it: two genes, one about twice the other in every patient (link: data and IID)
- the new column on the right = a weighted sum of A and B
- **principal component analysis** (PCA): builds new columns, each a weighted sum of all the original columns. ordered by how much of the spread of the data each captures. spread = how much the rows differ from one another
  - keeping the first few keeps most of the spread when the original columns rise and fall together, as A and B do. when they are unrelated, a few new columns keep much less
  - deeper: large spread is taken to mean useful information. usually reasonable, not guaranteed
- t-SNE (met in the unsupervised learning post): draws rows with many columns as points on a flat picture, so a person can see whether groups are there. gaps between groups in that picture are not reliable distances
- drawing the reduced data: one way for a person to judge whether the reduction kept what was wanted
- this subject names these methods, does not teach how they work (a little more on PCA: link)

## Symbols (two columns: the symbol, then how to say it and what it means)

| symbol | how to say it, and what it means |
| --- | --- |
| $K$ | "capital K": the number of clusters |
| $k$ | "k": one cluster, any of 1 to K |
| $c_i$ | "c i": the cluster number of row i in a hard clustering |
| $r_{ik}$ | "r i k": the share of row i in cluster k in a soft clustering |
| $\sum$ | "sum": add up the term after it |
| $d(a, b)$ | "d of a, b": the straight-line distance between a and b |

## To remember
- hard: one cluster number $c_i$ per row. soft: a share $r_{ik}$ in every cluster, 0 to 1, adding up to 1. the largest share turns soft into hard
- the algorithm, not hard or soft, decides whether $K$ comes first. hierarchical leaves a level to a person. DBSCAN leaves what counts as dense
- the question decides the grouping, and whether hard or soft fits. a person reads and names the clusters, merges parts of one group
- spam: supervised with labels, unsupervised without. without labels the clusters may not split spam from the rest at all
- no model learns a pattern before it has seen examples of it
- a new row goes to the cluster with the nearest centroid. clusters only as good as the features
- dimensionality reduction: fewer columns, no label used. drop redundant columns, or build new ones as weighted sums, as PCA does

## Test yourself
1. soft shares 0.2, 0.5, 0.3 in clusters 1, 2, 3. $c_i$ if made hard by the largest share? could another row have 0.6, 0.5, 0.1? -> $c_i = 2$, 0.5 is the largest. no: they add up to 1.2, must be 1
2. someone says soft clustering does not need the number of clusters chosen, because a row can belong to several. right? which of k-means, Gaussian mixture model, hierarchical clustering, DBSCAN take $K$ before they start? -> no. the algorithm decides, not hard or soft. k-means and the Gaussian mixture model (soft) take $K$ first. hierarchical and DBSCAN do not
3. a company has 2,000 support requests, none sorted, wants the ones about billing. how could clustering help, what must a person still do? -> extract features from each request, such as its words. cluster. read a sample from each cluster, name it. a cluster mostly about billing holds many of the requests wanted. person must check that the clusters split by topic at all, may need another number of clusters or other features
4. cat centroid (4, 3), dog centroid (20, 9). new picture at (15, 6): which cluster? -> cat: gaps 11 and 3, $\sqrt{130} \approx 11.40$. dog: gaps 5 and 3, $\sqrt{34} \approx 5.83$. dog cluster
5. a table of 300 rows, 5,000 columns. two reasons to reduce its columns? why not drop columns at random? -> any two: to draw and see the data. to remove redundant columns. to save work. to avoid patterns that hold only by chance, columns far outnumbering rows. at random: could lose the columns that carry the most information
6. draw from memory the seven brain areas grouped by half and by sense, mark the area that serves two senses -> compare with the figure of the brain areas. two rings, one per half. then three rings across both halves, hearing and sight overlapping at the area that serves both
