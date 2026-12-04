# Blind test: week 2 post 03, after the picture-first rewrite

Blind test report: week-02/03-semi-supervised-learning.md

I read only the post. The brief's own words are used for "where from": **figures** means figures and captions alone (pass 1), **prose** means it needs the prose (pass 2), and **not answerable** means no quote carries it. Line numbers refer to the post file.

**Tally:** 24 from figures and captions alone (K: 20, X: 4). 66 need the prose (K: 62, X: 4). None are not answerable.

## Answers

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | Learning from data where only some rows have a label, using the unlabelled rows as well as the labelled ones | prose | "in which only some rows have a label ... using the unlabelled rows as well as the labelled ones" (l.7) | semi-options shows the idea for the scans ("semi-supervised: use both") but does not define it |
| K2 | Between supervised (every row labelled) and unsupervised (no row labelled) | prose | "It sits between supervised learning, where every row has its label, and unsupervised learning, where no row has one" | |
| K3 | Three kinds of learning (week 1) | prose | link "Three kinds of learning" (l.7) | |
| K4 | Rows are cheap to collect, and each label needs a person, often an expert | prose | "rows are cheap to collect and each label needs a person, often an expert" | |
| K5 | Classification, which gives each new row one of a few classes | prose | "It is mostly used for classification: giving each new row one of a few classes." | The semi-kinds caption says "usually classification" but not what classification does |
| K6 | A person who knows the subject, called a subject matter expert | prose | "a person who knows the subject, a **subject matter expert**" | |
| K7 | The expert's time | prose | "whose time is often the largest cost of a data set" | |
| K8 | A picture of the inside of the body as a stack of thin slices, one image per slice | prose | "pictures the inside of the body as a stack of thin slices, each slice one image" | No figure names MRI |
| K9 | Sagittal: left from right. Coronal: front from back. Axial: top from bottom | figures | semi-slices: "sagittal / 100 slices, left to right", "coronal / 100 slices, front to back", "axial / 100 slices, top to bottom" | The figure gives the direction the slices run; the word "divide" is only in l.18. The drawings match the anatomy |
| K10 | One image | figures | semi-slices caption: "Three directions of 100 slices make 300 images" | Worked out: 300 slices make 300 images. l.11 says it outright |
| K11 | Thinner slices show more exactly where a tumour begins and ends, and how deep and wide it is | prose | "Thinner slices show more exactly where a tumour begins and ends, and how deep and wide it is" | |
| K12 | 300 | figures | caption "300 images for one patient"; table row "one patient / 300" | |
| K13 | A radiologist, a doctor trained to read medical images, who looks through every slice and records what they show | prose | "A radiologist, a doctor trained to read medical images, looks through them all and records what they show." | |
| K14 | $60,000, for 900,000 images | figures | semi-slices table: "3,000 patients / 900,000 / $60,000", "one patient / $20" | 3,000 x $20 = $60,000 and 3,000 x 300 = 900,000. Both correct |
| K15 | It builds up over time: an older set that experts labelled and a newer, larger one that nobody has labelled | prose | "Partly labelled data often builds up over time like this: an older set that experts labelled, and a newer, larger one that nobody has." | |
| K16 | Brain scans that experts labelled two years ago, and scans of about 3,000 newer patients that nobody has labelled | prose | "brain scans that experts labelled two years ago, and scans of about 3,000 newer patients that nobody has labelled" | semi-options gives only "old: labelled" and "new: 3,000 scans". The post never gives the size of the old set |
| K17 | Studies of the brain, and collections of CT and PET scans | prose | "Studies of the brain, and collections of CT and PET scans ... often end up this way." | |
| K18 | The newer patients, who may include kinds of case the old set lacks | prose | "leaves out the newer patients, who may include kinds of case that the old set lacks" | semi-options shows "left out" but not what is lost |
| K19 | It costs $60,000, and the same again for every further 3,000 patients | figures | semi-options: "label every new scan first / labelled: $60,000"; caption: "without paying for new labels" | "the same again for every further 3,000 patients" is only in l.29 |
| K20 | It uses both: the old scans with their labels, the new ones without | figures | semi-options: "semi-supervised: use both / used / used, no labels" | |
| K21 | Illnesses related to stress, whose causes changed after COVID, so recent patients are the most likely to show what the old data does not | prose | "illnesses related to stress, whose causes changed after the COVID pandemic" | |
| K22 | Yes, for the cases they describe. They are called the gold standard | prose | "Old labels stay correct for the cases they describe. ... they are the gold standard" | Wording: "the gold standard of [What machine learning is]" reads as if the standard belongs to the linked post |
| K23 | The old kinds of case | prose | "right about the old kinds of case" | |
| K24 | No | prose | "They cannot show a pattern that did not exist when they were made" | |
| K25 | On the new kinds of case | prose | "can be wrong about the new ones" | semi-fresh shows a new group but does not say a model goes wrong there |
| K26 | A change over time in how the features relate to the answer | prose | "A change over time in how the features relate to the answer is called concept drift" | |
| K27 | Yes, but far fewer than one for every new row | prose | "some new labels are still needed, though far fewer than one for every new row" | No number beyond "small" and "a few" |
| K28 | To test whether the model still works on today's data | prose | "to test whether the model still works on today's data" | |
| K29 | A way of choosing which rows to label. It labels first the cases the model is least sure about, because they usually teach it the most | prose | "The cases the model is least sure about are labelled first ... called **active learning**" | semi-fresh ("label these first", "least sure") shows which cases but does not give the name |
| K30 | They are used without labels | figures | semi-options: "used, no labels" | l.39 says it in the list |
| K31 | They can show that a new group has appeared, but not what the group is | figures | semi-fresh caption: "a group unlike any old one appears, and no label says what it is" | l.46 says the same |
| K32 | Experts must label at least a few cases of it | prose | "needs at least a few expert labels before any model can name it" | |
| K33 | Use the labelled points around it. Nothing is trained first | prose | "uses the labelled points around it, with nothing trained in advance" | |
| K34 | Find the three labelled points nearest to it by straight-line distance, then give it the class most of them have | prose | "find the three labelled points nearest to it by straight-line distance ... and give it the class most of them have" | The semi-bands top panel shows one worked case (three dashed lines, "vote: square") |
| K35 | Straight-line distance | prose | "by straight-line distance" | |
| K36 | k-nearest neighbours, with three neighbours | prose | "This is k-nearest neighbours with three neighbours" | |
| K37 | Three triangles and four squares. The other points are unlabelled dots | figures | semi-bands caption: "seven labelled points, three triangles and four squares"; "the unlabelled dots" | There are 42 dots. A reader can count them; the number itself is only in hidden attributes |
| K38 | Square, because two of the three nearest labelled points are squares | figures | "vote: square"; caption: "its three nearest, two squares and a triangle" | Checked: the distances are 52.8 (square), 77.1 (triangle), 86.6 (square), and the next is 111.8 |
| K39 | No. The vote is ordinary supervised learning | prose | "the dots take no part in it: the method uses only the seven labelled rows, so it is ordinary supervised learning" | The panel title "the labelled rows alone" only hints at the first half |
| K40 | Two bands with a gap between them. The upper band runs from the top left to the middle and holds the triangles and the new point; the lower runs along the bottom and up the right side and holds the squares | figures | caption: "the unlabelled dots form two bands with a gap between them, and the new point lies in the band that holds every triangle"; label "gap" | |
| K41 | Every labelled point in the new point's band is a triangle, and the nearest square is across the gap. The unlabelled dots show this | prose | "every labelled point in the new point's band is a triangle, and the nearest square lies across the gap, so triangle is the far better answer" | The figure gives the evidence ("band: triangle") but never says which answer is better |
| K42 | Where the groups in the data lie, as the unlabelled rows show | prose | "Semi-supervised learning is the set of methods that use this information." and "The unlabelled rows show where the groups lie." | |
| K43 | From the data: labels (the supervision) are given for only part of the rows | prose | "supervision, in the form of labels, is given for only part of the rows" | |
| K44 | Only when it also uses the unlabelled rows | prose | "only when it also uses the unlabelled rows, with every label there is" | "with every label there is" is awkward |
| K45 | Both start from the few labelled rows and pass their classes on to nearby unlabelled rows | prose | "Both methods start from the few labelled rows and pass their classes on to the unlabelled rows near them." | |
| K46 | A classifier labels the unlabelled rows it is surest about, then learns from them too | figures | semi-self caption: "The classifier gives a row the class of its nearest labelled point and is surest about the dot closest to one, so each round that dot gets a pseudo-label" | The figure shows the learning-from-them part as a chain (round 2's square takes its class from round 1's), but only l.67 says it |
| K47 | A model that gives each row a class | prose | "a classifier (a model that gives each row a class)" | |
| K48 | Train on the labelled rows. Predict every unlabelled row and pick the surest. Add those rows with their predicted class as label. Train again and repeat | prose | numbered list, l.69 to 72 | |
| K49 | The predicted class given to a row as its label | figures | semi-self caption: "The classifier gives a row the class ... that dot gets a pseudo-label" | l.71 defines it plainly |
| K50 | When every row has a label, or when no prediction is sure enough to keep | prose | "until every row has a label, or until no prediction is sure enough to keep" | The figure shows only the first case |
| K51 | The unlabelled dot closest to any labelled point (original or labelled in an earlier round). It takes that point's class | prose | "The demo runs the same rule on the points of the band figure", plus the rule in the semi-self caption | The code confirms it |
| K52 | Outward along each band from the seven labels, so every dot ends with its own band's class | prose | "every dot ends with its own band's class" | The round-by-round order needs the demo to be run |
| K53 | The gap is wider than the spaces between neighbouring dots | prose | "The gap is wider than the spaces between neighbouring dots, so no label crosses it." | Checked: in the line figures the gap is 55.2, against spaces of 21.6 to 31.2. In the demo the two bands are at least 64.6 apart |
| K54 | One from the nearest of the seven original labels, one from the nearest of all labels so far. Each uses one neighbour | prose | "from the nearest of the seven original labels, and from the nearest of all labels so far"; "Both use one neighbour" | |
| K55 | At round 21 of 42, once a dot labelled triangle is nearer than the square across the gap | prose | "changes to triangle at round 21 of 42, once a dot labelled triangle is nearer than the square across the gap" | Checked by simulating the code's rule: round 21 labels the dot at (120, 68) a triangle. It is 52.8 from the new point, nearer than the square at 62.1 |
| K56 | Move the new point and read the two answers again | prose | "The Tab and arrow keys also move the new point" | "also" points at tapping, which only the canvas text mentions ("tap the plot to move the new point"), not the prose |
| K57 | Find the groups first and name them afterwards: cluster, give each cluster its label's class, train on every row | figures | semi-cluster: "1. cluster, labels ignored", "2. each cluster takes its label", "3. train on every row" | |
| K58 | Cluster all rows, ignoring the labels. Clustering sorts rows into groups whose rows are close together and far from other groups | prose | "Cluster all the rows, ignoring the labels: sort them into groups whose rows are close together and far from the rows of other groups." | The step itself is in the figure; what clustering means is only in the prose |
| K59 | Give each cluster the class of its labelled rows | figures | "2. each cluster takes its label"; caption: "each cluster then takes the class of the labelled row inside it" | |
| K60 | Train a classifier on all the rows | figures | "3. train on every row"; caption: "a classifier trained on every row" | |
| K61 | Step 1 is unsupervised and step 3 is supervised | prose | "Step 1 is unsupervised and step 3 is supervised" | |
| K62 | Triangle | prose | "clusters that follow the bands put the three triangles in one cluster ... so the new point is a triangle" | semi-cluster shows the nine points on a line, not the bands |
| K63 | Step 2 | prose | "Step 2 is like an administrator naming the groups found by role mining" | |
| K64 | It groups similar faces first. Naming a person in one or two photos names the whole group, and new photos join the group they match | prose | l.374 | |
| K65 | Rows that lie close together, in the same group, have the same class | prose | "rows that lie close together, in the same group, have the same class" | |
| K66 | A few labels give most rows the right class | prose | "When it holds, a few labels give most rows the right class." | |
| K67 | Both methods spread mistakes | prose | "When it does not, both methods spread mistakes." | semi-wrong shows only cluster-then-label |
| K68 | It gives the whole cluster the class of its one label, so the rows of the other class are labelled wrongly | figures | semi-wrong caption: "gives all of it the class of its one label, and the two squares in it are labelled wrongly" | The post does not say what happens when a cluster holds labelled rows of both classes |
| K69 | Both brothers get the same name until someone splits the group by hand | prose | "gives them both the same name, until someone splits the group by hand" | |
| K70 | The wrong row joins the training data, the next round learns from it, and rows near it get wrong labels too | prose | "joins the training data, the next round learns from it, and the rows near it can be labelled wrongly too" | |
| K71 | It is scored on labelled rows kept apart from training, and compared with a model trained on the labelled rows alone | prose | l.387 | |
| K72 | The assumption does not hold well enough for that data | prose | "the assumption does not hold well enough for that data" | |
| K73 | The two words answer different questions: one describes the data, the other the task | figures | semi-kinds headings "the data" / "the task"; caption: "A problem has an answer to each question." | |
| K74 | The training data: every row labelled, no row labelled, or some labelled with the rest used too | prose | "describe the training data: every row has a label, no row has one, or some do and the method uses the others too" | |
| K75 | The task: give each row a class, give it a number, or sort the rows into groups | prose | "describe the task: the model gives each row a class, gives it a number, or sorts the rows into groups" | Regression never appears in a figure |
| K76 | Semi-supervised data, classification task | figures | semi-kinds row: "diagnosing new brain scans / semi-supervised / classification" | |
| K77 | Yes, guided by hints about which positions go together (road lanes from cars' GPS) | figures | semi-kinds row "lanes from cars' GPS, with hints / clustering"; caption: "guided by a few hints about which positions go together" | See figure issue 2 |
| K78 | Semi-supervised learning. The other 49,500 show which X-rays are alike, so each label can pass to its group | prose | Answer 1 | |
| K79 | k-nearest neighbours on the labelled points. It is supervised, not semi-supervised | prose | Answer 2: "which is supervised learning: the unlabelled rows take no part in it" | |
| K80 | The wrong label joins the training data, and the mistake spreads to nearby rows | prose | Answer 3; l.385 | |
| K81 | The task is classification. It is semi-supervised classification if the 200,000 unmarked mails are used in training, and supervised classification if not | prose | Answer 4 | |
| K82 | No. Experts must label a few of the new cases first | prose | Answer 5; l.46 | |
| X1 | A square (the one just below it) | figures | semi-bands top panel: the dashed line to that square is clearly the shortest (about 53 units, against 77 and 87) | The caption does not name the nearest point. The prose confirms it: "The first answer stays square" |
| X2 | No. A real classifier often adds many rows in a round | prose | "A real classifier often adds many rows in a round; one at a time makes the spread easy to follow." | The figure and the demo title suggest one row per round (figure issue 1) |
| X3 | No. It can also stop when no prediction is sure enough | prose | step 4, l.72 | Figure issue 1 |
| X4 | No. A group with a gap around it can still hold both classes, and then some rows get the wrong class | figures | semi-wrong caption: "The left cluster holds both classes ... the two squares in it are labelled wrongly" | l.385: "wherever the classes overlap" |
| X5 | No. They show that a new group exists, not what it is | figures | semi-fresh caption: "no label says what it is" | l.46 |
| X6 | Semi-supervised learning can spread the 2,000 labels to similar payments and may show the new fraud as a new group. Investigators must still label a few cases of the new fraud, a fresh sample to test the model, and the cases it is least sure about | prose | l.46: "a new kind of case needs at least a few expert labels before any model can name it"; l.37 to 38 | Answered by applying the post |
| X7 | Leaves of the two diseases fall into one cluster and all get that cluster's label, so one disease is labelled as the other. To find out, score on labelled photos kept apart and compare with a model trained on the 300 alone | prose | semi-wrong caption; l.385: "The same happens wherever the classes overlap."; l.387 | The post's check shows only that the score did not improve. It does not say how to see which classes were merged |
| X8 | 450 images for one patient, 1,350,000 for 3,000 patients | figures | semi-slices caption: "Three directions of 100 slices make 300 images for one patient" | 3 x 150 = 450, and 450 x 3,000 = 1,350,000 |

## Not answerable

None. Every question is carried by a quote from the post.

## Gaps (partial: things I know that the post leaves out)

- **K16:** the size of the old labelled set is never given.
- **K68, X7:** step 2 of cluster-then-label does not say what happens when a cluster's labelled rows disagree.
- **X7:** the post does not say how to tell which two classes were merged.
- **K56:** tapping to move the new point is only in the canvas's own text.
- **K77:** the post does not explain why "hints about which positions go together" count as semi-supervised data.

## Figures that suggest something wrong

1. **semi-self (and the demo title "one dot per round"):** both the figure and the demo show exactly one row per round, and both run until every row has a label. A pass-1 reader would answer X2 and X3 wrongly. The prose corrects both (l.79 and step 4); the figure and caption do not.
2. **semi-kinds, lanes row:** this row marks clustering with "hints" as "semi-supervised" data. That conflicts with the post's own definition (l.391: some rows have a label). The caption's "from that table" makes sense only after the prose sentence before it.
3. **semi-options:** the new bar is 176 wide and the old one 96, a ratio of about 1.8. Nothing backs that ratio, because the post only says the new set is "larger" and never gives the old set's size.
4. **semi-bands:** the nearest square sits at the top edge of the lower band, partly in the gap. It is about 45 units below the upper band and 10 to 20 above the nearest lower-band dots. At a glance it can look as if it sits in the gap rather than "across the gap" (l.57).
5. **Tint has three meanings:** it marks the newest pseudo-label in semi-self, rows just given a class in semi-cluster step 2, and wrong labels in semi-wrong. The word "wrong" saves semi-wrong, but the same colour still carries three meanings. Minor.
6. **semi-fresh:** both the "least sure" dots and the new group sit across from the gap between the classes. A reader could take "between the classes" as what marks a new group. Minor; the caption says "unlike any old one".

## Number check

Every number agrees.

- **semi-slices:** 3 x 100 = 300; 300 x 3,000 = 900,000; 3,000 x $20 = $60,000.
- **semi-bands:**
  - 3 triangles + 4 squares = 7.
  - There are exactly 42 dots: 20 in the upper band and 22 in the lower.
  - The three nearest labelled points are two squares and a triangle, so the vote is square.
  - The figure positions match the demo's coordinates (0.85 scale) to within 0.05 units. One square in the top panel is at y = 178.2 against 178.15 computed; that is rounding.
- **semi-self:** every round matches the nearest-labelled-point rule. Round 1 goes to the square side because 24 is less than 26.4. The last triangle-side dot is 31.2 from its neighbour and 55.2 from the square.
- **semi-cluster:** the new point at 137.2 is inside the left cluster.
- **semi-wrong:** 10 points. The left cluster holds 7 (1 labelled triangle, 4 more triangles, 2 squares) and the right holds 3.
- **Demo:** "round 21 of 42" is confirmed by simulation, and all 42 dots end with their own band's class. The first answer is always square.
- **Answer 2:** the distances are 5 and 6, so triangle is correct.

## Other findings

- **"Reset starts again" (l.357):** the demo's own code draws only three buttons: back, step and all. I cannot confirm from the post whether the page frame adds a Reset button. If it does not, this sentence is wrong.
- **Wording at l.33 and l.59:** "the gold standard of [What machine learning is]" and "with every label there is" read awkwardly.
