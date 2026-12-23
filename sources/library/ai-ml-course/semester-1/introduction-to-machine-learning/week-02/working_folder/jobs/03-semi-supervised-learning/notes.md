# Facts for "Semi-supervised learning"

Fragments on purpose: facts only, no wording to reuse. Numbers exact. The scan counts and prices: one example. The points in the figures: made-up. The three kinds of learning are already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- supervised, unsupervised, semi-supervised, first look: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/
- classification, regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- gold standard: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- clustering, straight-line distance, role mining: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- concept drift: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/
- k-nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- scoring a model on rows kept apart: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- the table of kinds and tasks, the lanes of a road: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning/

## What problem this solves
- a radiology centre: brain scans labelled by experts two years ago. since then about 3,000 newer patients scanned, no labels
- label = a value in the answer column
- **semi-supervised learning**: learning from data where only some rows have a label, using the unlabelled rows as well as the labelled ones. both conditions needed
- between supervised (every row has its label) and unsupervised (no row has one) (link)
- such data is common: rows cheap to collect. each label needs a person, often an expert
- mostly used for classification (link): giving each new row one of a few classes

## Labels cost an expert's time. Figure `semi-slices`
- **subject matter expert**: a person who knows the subject. decides the label. their time: often the largest cost of a data set
- MRI = magnetic resonance imaging. pictures the inside of the body as a stack of thin slices. each slice = one image
- three directions. sagittal: slices follow one another left to right. coronal: front to back. axial: top to bottom
- why thin: thinner slices show more exactly where a tumour begins and ends, how deep and wide it is. so a scan has many
- `semi-slices`: three heads with slice lines, one for each direction, and a small table of images and cost. first and last heads seen from the front, middle one from the side, nose to the right. each accent line stands for many slices
  - 100 slices in each direction, $3 \times 100 = 300$ images for one patient. about \$20 to label one patient
  - 3,000 patients: $3{,}000 \times 300 = 900{,}000$ images. $3{,}000 \times 20 = 60{,}000$, so \$60,000
- who labels: a radiologist = a doctor trained to read medical images. looks through all the slices, records what they show

## Old labels and new scans. Figure `semi-options`
- partly labelled data often builds up over time: an older labelled set, then a newer, larger one without labels. common in brain studies, CT and PET scans (two other kinds of medical imaging)
- `semi-options`: three ways to train on the old labelled scans and the 3,000 new ones. bars show which scans each way uses, not how many. highlighted bar: the new scans used without labels
  - 1 old labels only: new scans left out. loses the newer patients, who may include kinds of case the old set lacks
  - 2 label every new scan first: \$60,000. the same again for every further 3,000 patients
  - 3 semi-supervised: both used, the new ones without labels. every scan used, no new labels paid for
- where the new scans matter most here: illnesses related to stress. new causes came with the COVID pandemic, so recent patients are the most likely to show what the old data does not

## How long old labels stay useful. Figure `semi-fresh`
- question a reader has: can labels from two years ago still be trusted? yes, for the cases they describe. experts made and checked them = **gold standard**, labels trusted to be correct (link)
- what they cannot show: a pattern that did not exist when they were made. example: causes of stress that came with the pandemic
- so a model trained only on old data: can be right about the old kinds of case, wrong about the new ones
- **concept drift**: a change over time in how the features relate to the answer (link)
- so some new labels still needed, far fewer than one for every new row:
  - a small, fresh sample of recent cases, labelled, to test whether the model still works on today's data
  - the cases the model is least sure about, labelled first: they usually teach it the most. choosing rows to label this way = **active learning**
  - the other new rows: used without labels
- `semi-fresh`: new unlabelled scans among the old labelled ones. accent = the new rows that most need an expert's label. left: two dots between the two classes, least sure. right: a group of six dots unlike any old one, no label names it
- unlabelled rows can show that a new group has appeared. cannot say what the group is
- a classifier gives only the classes it had labelled examples of. a new kind of case needs at least a few expert labels before a model can name it

## What the unlabelled rows show. Figure `semi-bands`
- a simple way to give a new point a class, nothing trained in advance: find the three labelled points nearest by straight-line distance (link: clustering), take the class most of them have = k-nearest neighbours with three neighbours (link)
- question for the reader, before `semi-bands`: from the top panel alone, which class should the new point get?
- `semi-bands`, each point a row placed by feature 1 across, feature 2 up. filled triangles and squares = labelled. hollow dot labelled new = the new point
  - top, labelled rows alone: seven, three triangles and four squares. dashed lines to the three nearest: two squares, one triangle. nearest of all: a square. vote: square
  - bottom, 42 unlabelled dots added: two bands with a gap between them. new point inside the upper band. all three triangles in that band, all four squares in the other
- the vote used only the seven labelled rows. dots took no part. so: ordinary supervised learning, even though the data is partly labelled
- the bands say triangle: every labelled point in the new point's band is a triangle, the nearest square is across the gap. the better answer, provided rows in one band share a class. none of the dots has a label, they show it by where they lie
- semi-supervised learning = the methods that use this information
- the name: supervision, in the form of labels, given for only part of the rows
- the test for the name: a method counts only if it uses the unlabelled rows as well as the labels

## Two common methods
- both: start from the few labelled rows, pass their classes on to unlabelled rows near them
- the next two figures: the same nine points along a line, two groups with a gap. two points labelled, one in each group: a triangle, a square

### Self-training. Figure `semi-self`, demo `selftrain`
- **classifier**: a model that gives each row a class
- **self-training**: a classifier labels the unlabelled rows it is most sure of, then learns from those too
- steps, a numbered list:
  1. train a classifier on the labelled rows
  2. predict a class for every unlabelled row, pick the predictions it is most sure of
  3. add those rows to the labelled ones, the predicted class as their label = a **pseudo-label**
  4. train again, repeat from step 2. stop when every row has a label, or when no prediction is sure enough to keep
- `semi-self`: rounds 0 to 7 down the page. classifier here: class of the nearest labelled point. surest about: the dot closest to any labelled point. filled = given labels. hollow = pseudo-labels, tint = the newest. one row a round
  - rounds 1 to 3: the three dots right of the square become squares. rounds 4 to 7: the four dots right of the triangle become triangles
  - no label crosses the gap. why: each group has a label of its own, and the gap is wider than the spaces between neighbouring dots inside a group
  - one row a round only makes it easy to follow. real classifiers often add many at once
- demo `selftrain`: the same rule on the points of the band figure. triangles blue, squares orange, the new point a hollow white dot
  - buttons: back, step, all. at the top, two answers for the new point: from the nearest of the seven original labels, and from the nearest of all labels so far. both use one neighbour (the band figure used a vote of three)
  - guess before pressing step: will the second answer change?
  - result, new point left where it starts: first answer stays square. second changes to triangle at round 21 of 42, once a dot labelled triangle is nearer than the square across the gap. at the end every dot has its own band's class
  - tap the plot to move the new point and compare the answers there. Tab and arrow keys do the same. Reset, above the demo, starts again

### Cluster, then label. Figure `semi-cluster`
- **cluster-then-label**: finds the groups first, names them afterwards
- steps, a numbered list:
  1. cluster all the rows, labels ignored: groups whose rows are close together and far from other groups
  2. give each cluster the class of its labelled rows. if they disagree: the class most of them have, or a person splits the cluster
  3. every row now has a label. train a classifier on all of them
- condition: step 2 needs at least one labelled row in every cluster. a cluster with none stays without a class until an expert labels a row in it
- `semi-cluster`: the same nine points in the three steps. accent = what each step adds. in step 3 a new point (hollow dot) in the left group is classed as a triangle
  - the nearest of the two original labels to that new point is the square. so the unlabelled rows changed the answer
- step 1 unsupervised, step 3 supervised: what is meant by semi-supervised learning combining the two
- on the band figure: clusters that follow the bands put the three triangles in one, the four squares in the other. new point = triangle
- step 2 is like role mining (link: clustering): an administrator names the groups found. here the labelled rows supply the names
- everyday example: photo services such as Google Photos. similar faces grouped across the whole library before anyone types a name. a name typed on one or two photos goes to the whole group. a photo added later joins the group whose faces it matches

### When the methods go wrong. Figure `semi-wrong`
- the assumption both rest on: rows close together, in the same group, have the same class
- holds: a few labels give most rows the right class. does not hold: both methods spread mistakes
- `semi-wrong`: grey shapes = the true classes, which no method sees. left cluster holds five triangles and two squares, its one label a triangle. cluster-then-label calls all seven triangles. tint = the two squares labelled wrongly
- the same wherever the classes overlap
- photo service: two brothers who look alike in one group, both get the same name until someone splits the group by hand
- self-training: a wrong prediction made with confidence joins the training data. next round learns from it. rows near it can go wrong too
- so: score the model on labelled rows kept apart from training (link), and compare with a model trained on the labelled rows alone
- no better score with the unlabelled rows: they are not helping on this data. either the assumption does not hold well enough, or the labelled rows alone were already enough

## The kind of data and the kind of task. Figure `semi-kinds`
- question a reader has: is this not just classification? usually yes. the two words answer different questions
- about the training data: supervised (every row has a label), unsupervised (none), semi-supervised (some, and the method uses the others too)
- about the task: classification (a class for each row), regression (a number), clustering (rows sorted into groups)
- `semi-kinds`: four problems, each with its data and its task. diagnosing new brain scans, naming people in photos, sorting documents by topic: semi-supervised data, classification. lanes of a road from cars' GPS positions, with hints: semi-supervised data, clustering, highlighted as the one that is not classification
- the lanes (link: the table in Reinforcement learning): the hints are partial supervision about pairs of rows, "these two positions are in the same lane", instead of labels on some rows

## To remember
- uses the unlabelled rows as well as the few labelled ones. rows cheap, each label needs an expert's time
- one brain scan here: 300 images. at about \$20 a patient, 3,000 patients cost \$60,000 to label
- old labels stay correct for their cases, cannot show later patterns. a few fresh labels still needed: to test, for the least sure cases, for any new kind of case
- a vote of the nearest labelled points = supervised. unlabelled rows show where the groups lie
- self-training spreads pseudo-labels from its surest predictions. cluster-then-label names each cluster from its labelled rows
- both assume rows close together share a class. compare with a model trained on the labelled rows alone
- "semi-supervised" describes the data, "classification" the task

## Test yourself
1. a hospital has 50,000 chest X-rays, money to have 500 labelled by a radiologist. which kind of learning fits? what can the other 49,500 add? -> semi-supervised. they show which X-rays are alike and where the groups lie, so each of the 500 labels can be passed on to the unlabelled X-rays in its group. holds if X-rays in a group share a diagnosis
2. new point at (2, 2). nearest labelled points: a triangle at (5, 6), a square at (2, 8). which class does the nearest give? then: someone classifies by a vote of the five nearest labelled points and calls it semi-supervised because most rows have no label. what is the method, is it semi-supervised? -> triangle $\sqrt{3^2 + 4^2} = 5$ away, square $\sqrt{0^2 + 6^2} = 6$, so triangle. the vote of five = k-nearest neighbours on the labelled points, supervised: unlabelled rows take no part. having many of them is not enough
3. first round of self-training: an unlabelled row gets the wrong class, the classifier very sure of it. what happens next? -> the wrong label joins the training data, the next classifier learns from it, rows near it may go wrong too, the mistake spreads. why only very sure predictions are kept, and why the result is tested on labelled rows kept apart
4. a spam filter: 2,000 mails marked spam or not spam, 200,000 unmarked. classification or semi-supervised? -> task: classification. unmarked mails used in training: semi-supervised classification. only the 2,000 used: supervised classification
5. a new illness has appeared since the old scans were labelled, some of the 3,000 new patients have it. can semi-supervised learning on the old labels and new scans learn to diagnose it? -> no. new scans may show a group unlike the old ones, no label says what it is. a classifier gives only classes it had labelled examples of. experts label at least a few of the new cases first
6. sketch from memory: a few labelled triangles and squares, unlabelled dots in two bands, a new point whose three nearest labelled points vote for the class of the other band. mark the class the bands suggest -> as in the band figure: the vote takes the class from across the gap, the bands suggest the class of the labelled points in the new point's own band
