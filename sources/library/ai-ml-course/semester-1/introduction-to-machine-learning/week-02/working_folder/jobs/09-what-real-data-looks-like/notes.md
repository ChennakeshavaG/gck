# Facts for "What real data looks like"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about". Data made-up. Row, feature, label, model, training, overfitting already known to the reader: a short reminder each.

## Links (full addresses, use each once or more)
- a shop's sales as rows of 0s and 1s, transaction, unstructured data: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/
- exploratory data analysis, class imbalance: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- redundant feature, feature extraction: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- clustering, Euclidean distance, association rules: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- dimensionality reduction: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/
- noise, overfitting, k-nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- scoring on rows kept out of training: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- IID, independent rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- nominal and interval attributes, Jaccard, simple matching: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/08-types-of-attribute/
- regularization, methods that prefer simpler models: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- variance in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- networks that read text with its word order kept: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/

## What problem this solves. Figure `traits`
- tables used for teaching: few rows, a handful of columns, a value that means something in every cell
- real data often differs in one or more of four ways: many columns, mostly zeros, resolution, size (far fewer rows than columns)
- not every real data set has all four
- each trait limits what a model can learn. so check a new data set for all four before choosing a learning algorithm
- much data also arrives in a form that is not a table: lists of purchases, text, networks, records of places and times, long sequences such as DNA. five forms. each has to become a table before the models of this subject can use it
- `traits`: four panels, one per trait. last panel: the real table, 200 rows by 20,000 columns, a strip 100 times wider than tall

## Many columns. Figures `wide`, `axes`, `chance`
- **dimensionality** = a table's number of columns. dimension = another name for a column. **high-dimensional** = many columns
- example used through the post: lung cancer study, tumour samples from 200 patients, about 20,000 genes measured in each
- gene = stretch of DNA holding the instructions for a product of the cell, usually a protein
- **expression level** = how much the cell is using those instructions. here compared with healthy tissue: 1 = as much as usual, 0.02 = almost not used
- `wide`: the table drawn to scale, a thin strip. enlarged corner: patients P1 to P3, genes 1 to 3, one real number per cell. P1: 0.85, 0.007, 1.20

First difficulty: cannot be drawn
- each feature = one axis. a row with $p$ features = a point in a space of $p$ dimensions
- `axes`: one feature a line, two a plane, three a space, 20,000 cannot be drawn
- a fourth feature can be colour or size of the dot. a few more at most, then nothing left to use
- so looking at the data before training, exploratory data analysis (link), done a few columns at a time

Second difficulty: too much to choose from
- each column = one more thing a model can use to tell rows apart. many columns, few patients: some genes separate the patients by pure chance
- question for the reader, before `chance`: which gene matches the disease column, row for row?
- `chance`: six patients P1 to P6, disease column, genes G1 to G8, filled square = 1. disease filled for P1, P3, P4. gene 6 filled for exactly the same three. new patient P7: gene 6 filled, no disease, so gene 6 is wrong
- in this table a 1 = the gene's level is above its middle level (median) across many people. so each cell is 1 about half the time
- suppose each cell 1 or 0 at random, like a coin toss, independent of the disease and of the other patients. chance that a gene matches six given values: $(1/2)^6 = 1/64$
- among 20,000 such genes: $20{,}000 / 64 = 312.5$, about 300 match perfectly with no link to the disease
- a model relying on one of them does no better than a guess on the next patient
- removing gene 6 does not help: the other chance matches remain

What helps: fewer columns
- **redundant feature** (link): can be worked out from the others, can be removed. two genes whose levels always rise and fall together: one is enough for prediction
- **dimensionality reduction** (link): many columns turned into a few new ones that keep most of the information

## Mostly zeros: sparse data. Figures `sparse`, `binarise`
- **sparse data**: most of the values are zero
- corner shop, about 60 items. one row per transaction = one purchase, one column per item (link). baskets here hold two to four items, so 56 to 58 zeros in each row
- `sparse`: ten transactions, 60 columns, filled cell = 1. 28 of 600 cells filled, about 5 percent (4.7)
- supermarket: 30,000 items, 30 in a basket: one cell in a thousand is 1
- aside: sparse is a count. share of cells that are zero, read off the table. no expert needed to judge it
  - data in which little is relevant, such as a few hundred of 20,000 genes that matter for lung cancer, sometimes also called sparse. separate property: a table full of non-zero numbers can have mostly irrelevant columns. judging relevance needs knowledge of the field or a careful analysis

Zeros made by a choice
- basket table: the 1s and 0s are the data itself. other data becomes 1s and 0s only by a choice
- **binarising**: a cut-off turns each number into 1 (above it) or 0 (not above it)
- `binarise`: three patients, six genes, cut-off 4 = four times as active as in healthy tissue. 6.1, 5.2, 7.4, 4.6 become 1, the rest 0
- a 1 here = gene far more active in the tumour than in healthy tissue. perhaps a few hundred 1s among a patient's 20,000 genes. so gene data marked this way: high-dimensional and sparse, both at once
- different marking from the gene 6 table, cut at the middle level, about half 1s, not sparse. so sparsity of binarised data depends on the cut-off
- raw expression levels are real numbers, mostly not zero in these examples
- cost: detail on either side of the cut-off is lost. 7.4 and 4.6 both become 1. so done only where presence is what counts

Working with sparse data
- zeros do not make the data useless: the few 1s are what the analysis is after
- comparing rows of a basket table: Jaccard similarity (link) = of the items in at least one of two baskets, the share in both. looks only at items present. simple matching (link) also counts zeros two rows share, so almost any two baskets look alike
- association rules (link), such as "people who buy milk tend to buy bread": found directly in basket tables
- storage: libraries can store only the cells that are not zero, each with its row and column. like a Java `Map` from index to value for a mostly empty array
- a million supermarket baskets: 30 billion cells, only 30 million 1s. a thousand times fewer values to store. each stored value also needs its position, so the memory saved is somewhat less than a thousand times

## Resolution. Figure `temps`, demo `scan`
- **resolution** = how fine the detail in the data is: how often a reading is taken, how many pixels an image has, how large an area one value of a map covers
- the patterns that can be found depend on it
- `temps`: one temperature, three panels. every second, over a 5-minute window: mostly sensor noise, scale bar half a degree. every hour, over 3 days: the daily cycle, about 8 degrees high, scale bar 10 degrees. monthly average, over 2 years: the seasons, scale bar 10 degrees. top panel drawn 20 times larger than the other two
- per-second readings: the change from one to the next is mostly the sensor's own small error = noise (link)
- the top panel hides the daily cycle because its window is only 5 minutes: in 5 minutes the cycle moves the temperature less than the error does. the same per-second readings over many hours still show the cycle, warm in the afternoon, cool at night
- monthly averages: the daily cycle is gone and cannot be recovered from them
- too coarse loses a pattern for good. too fine can bury it in noise, though fine readings can be averaged into coarser ones. right resolution matches the scale of the pattern being looked for

Medical images: usual problem is detail too coarse
- CT scan = a set of cross-section images of the body
- question for the reader, before the demo: guess the coarsest image in which the tumour still shows
- demo `scan`: made-up scan of an organ with a small bright tumour. "finer" and "coarser" change the number of pixels, from 4 by 4 to 128 by 128, starts at 32 by 32. "noise" adds random error to every pixel. top line: number of pixels = number of columns
- 32 by 32: tumour clear. 8 by 8: averaged into the tissue around it, hardly differs. 4 by 4: gone. a pixel shows the average over its square, so a small bright spot is diluted in a large square
- noise on: the tumour can merge into the tissue, even in a fine image
- a model cannot learn a pattern the pixels do not contain. so scans made fine enough to show the smallest thing that counts, with as little noise as possible
- aside: resolution, colour, noise are three separate things. colour pixel = three numbers, red, green, blue levels (RGB), each usually 0 to 255. CT pixel = one number. either kind of image can be coarse or fine. a sharp image can still be noisy. so check resolution and noise separately
- resolution adds columns: with one feature per pixel, a 512 by 512 one-number-per-pixel image = a row of $512 \times 512 = 262{,}144$ values. doubling the resolution in each direction = four times as many

## Size: far more columns than rows. Figure `weights`
- size = how much data there is, and how the number of rows compares with the number of columns

Amount
- decides which methods can be used at all. some suit only small data, others need a great deal
- comparing every row with every other: about $n^2/2$ comparisons for $n$ rows. 1,000 rows: half a million. ten million rows: 50 trillion

Rows against columns: the harder problem
- $n$ rows, $p$ columns. gene table: $n = 200$, $p = 20{,}000$. written $n \ll p$, read "n much smaller than p". no fixed threshold
- **small $n$, large $p$** = this problem. common where each case is costly to collect and cheap to measure in detail: a medical study measures thousands of things per patient, enrols few patients
- not the same as "imbalanced": classes of very unequal size, such as 9,900 positive and 100 negative reviews (link)
- with more columns than rows, a flexible enough model, a weighted sum of the features included, can usually fit every training row exactly, in many ways. exception: rows that contradict each other, same features and different answers
- model that multiplies each gene's level by a weight and adds:

$$
\hat{y} = w_1 x_1 + w_2 x_2 + w_3 x_3
$$

- $x_1, x_2, x_3$: a patient's levels of three genes. $w_1, w_2, w_3$: weights, chosen by training. $\hat{y}$: the model's answer. $y$: measured size of the tumour in centimetres. aim: $\hat{y}$ equal to $y$
- patient A: 1, 0, 2, $y = 4$. patient B: 0, 1, 1, $y = 3$
- weights 2, 2, 1: A $2 \cdot 1 + 2 \cdot 0 + 1 \cdot 2 = 4$. B $2 \cdot 0 + 2 \cdot 1 + 1 \cdot 1 = 3$. both exact
- weights 0, 1, 2: A $0 + 0 + 4 = 4$. B $0 + 1 + 2 = 3$. both exact
- question for the reader, before `weights`: new patient C has levels 1, 1, 0. what does each set of weights answer?
- `weights`: first set gives C $2 + 2 + 0 = 4$, second $0 + 1 + 0 = 1$. 4 cm against 1 cm
- infinitely many sets fit A and B: two rows give two conditions, three unknown weights. training data cannot choose between them
- like a test suite of two tests: many implementations pass both, only more tests tell them apart
- 200 rows, 20,000 columns: same on a large scale. a model can fit all 200 patients, be wrong about the next = overfitting (link)
- what helps: more rows, where they can be collected. fewer columns. learning methods that prefer simpler models among those that fit (link, regularization)
- a score on the training rows says almost nothing here: many models score perfectly there. so score on rows kept out of training (link)

## The curse of dimensionality. Figures `boxes`, `bunching`, demo `distances`
- **curse of dimensionality** = a group of problems that grow as columns are added. two here: rows cover the space more and more thinly. distances between rows become alike
- separate from small $n$, large $p$: that is the shape of one table. the curse affects any data as columns are added, even with many rows. felt most when $n \ll p$

First problem: empty space
- `boxes`: twenty rows, each feature split into 10 parts. 1 feature: 10 boxes, 2 rows per box on average. 2 features: 100 boxes, 80 or more empty. 3 features: 1,000 boxes, 980 or more empty
- $p$ features: $10^p$ boxes. each added feature multiplies the count by 10, rows stay the same
- $n$ rows fill at most $n$ boxes. 20,000 features: nearly every box empty. when the features are unrelated, a new row almost always lands where no training row has been. no training row says what happens there, so the model has to guess

Second problem: distances become alike
- hits methods that compare rows by distance: clustering (link), k-nearest neighbours, which labels a new row by the rows closest to it (link). both commonly use straight-line, Euclidean, distance (link)

$$
d(a, b) = \sqrt{\sum_{j=1}^{p} (a_j - b_j)^2}
$$

- $a_j$, $b_j$: values of feature $j$ in rows $a$ and $b$. each added feature adds one more squared difference under the root
- deeper, why it happens, for one simple case: every feature an independent random number spread evenly between 0 and 1
  - variance = average squared distance from the average (link). for such a number: $1/12$
  - two independent such numbers with the same average: average squared difference = sum of the two variances, $1/12 + 1/12 = 1/6$
  - so a squared distance over $p$ features averages $p/6$
  - a sum of many independent random terms varies little compared with its own size, as the average of many dice rolls stays close to 3.5
  - so for large $p$ almost every distance is close to $\sqrt{p/6}$
- `bunching`: distances from one random row to the 199 others, one shared axis, line from nearest to farthest, about 1 long in every strip while it moves right. ratio = nearest over farthest
  - 1 feature: 0.00 to 0.98, ratio 0.00
  - 10 features: 0.66 to 1.78, ratio 0.37
  - 100 features: 3.61 to 4.80, ratio 0.75
  - 1,000 features: 12.26 to 13.57, ratio 0.90
- 1,000 features: $\sqrt{1000/6} \approx 12.9$, the distances sit close to it. nearest row almost as far as the farthest. being nearest says little about being alike
- demo `distances`: the same 200 rows. dots = the 199 others, by distance from the chosen row, axis from 0 to the farthest distance, nearest dot larger. height of a dot means nothing, only keeps dots apart. "more" and "fewer" step from 1 to 1,000 features
- real data less extreme than independent random numbers: columns related, so rows lie near a space of far fewer dimensions, and form groups. distances keep more of their meaning. effect weaker, still there
- so: remove columns that carry no information before using a method based on distance

## Turning other data into a table
- models of this subject need the same columns in every row
- choosing which measurable properties become columns = feature extraction (link), done by a person who understands the data
- relational data, the rows of a database table: already has its columns. the five forms below do not

### Purchases. Figure `basket`
- till records each purchase as a list of any length
- `basket`: customer A: pen, tea, jam, then milk, bread, tea, milk. customer B: rice, milk, then bread, jam. table: rows T1 to T4, columns pen, tea, milk, bread, rice, jam
- each purchase = its own row, a transaction. each item = a column, 1 if the transaction included it, else 0
- database terms: a pivot. item names, values inside the lists, become column names
- table then searched for patterns across all customers, such as association rules, or one customer's habits in that customer's rows
- loses quantities: milk bought twice in T2 still a 1. where quantities count, a cell can hold the count
- all the items of a real shop as columns: the sparse table from earlier

### Documents. Figure `terms`
- text turned into a table by counting words
- **corpus** = a collection of documents. one row per document
- **tokens** = the units a text is cut into, usually words. **term** = each distinct token, one column each. cell = how often the term appears in the document
- result = **document-term matrix**
- `terms`: D1 the cat sat on the mat. D2 the dog sat. D3 the cat saw the dog. D4 the dog saw the cat. columns cat, dog, mat, on, sat, saw, the. D1: 1, 0, 1, 1, 1, 0, 2
- word order lost: D3 and D4 mean different things, have the same row
- often enough for tasks such as sorting documents by topic, telling spam from ordinary mail: which words appear and how often
- real corpus: tens of thousands of terms, a document uses a few hundred. so high-dimensional and sparse
- text with word order kept: later subjects (link, networks)

### People and their connections. Figure `network`
- **network data**, also graph data: things and the links between them. people and who knows whom, web pages and their links. thing = node, link = edge
- `network`: A, B, C, D. links A to B, A to C, A to D, B to C. same links as rows, one per person, one column per person, plus a count: A 3, B 2, C 2, D 1. A knows everyone, D knows one person
- one column per person, 1 where linked: same form as a basket table. large network, each person knows a tiny share of everyone: just as sparse
- columns that describe the person can be added, such as field of work: nominal, categories with no order (link)
- the network does not say which properties are worth making into columns: chosen to suit the question

### Places and times. Figure `placetime`
- **spatial data**: where something happened, usually a latitude and a longitude, as in a phone network's call records
- two numeric columns. each has an agreed zero, the equator, the Greenwich meridian: both interval attributes (link)
- with a time as well: spatio-temporal
- **time series**: the same measurements taken at successive times, such as a company's profit each quarter
- order carries meaning: a value usually depends on the ones before it. a good quarter usually followed by a fairly good one
- also time series: share prices, a patient's heart rate read every second, an ECG = the heart's electrical activity, read hundreds of times a second
- `placetime`: top, calls by place, triangles voice, squares texts, nearby calls alike. bottom, profit in percent for eight quarters, 2024 Q1 to 2025 Q4: 28, 36, 47, 51, 62, 66, 74, 71
- rows close in place or time tend to be alike, so usually not independent. independent rows = one of the two conditions of IID (link)
- a model that treats a time series as unrelated rows misses the information in its order

### Sequences such as DNA. Figure `dna`
- **sequence data**: an ordered list of symbols with no times attached: letters of DNA, words of a sentence. order carries meaning, as in a time series. the name sometimes used for both
- DNA: chain of four kinds of building block, bases: adenine, cytosine, guanine, thymine, written A, C, G, T. two strands, bases pair up, A with T, C with G, so one strand fixes the other
- **sequencing** = reading the bases in order. human genome = a full copy of a person's DNA, about three billion letters
- far too long to be a row. instead each gene's activity is measured
- steps:
  1. a map of the genome marks where each gene starts and ends
  2. a cell that uses a gene makes working copies of it in RNA. in general, more copies the more it is used
  3. RNA sequencing reads millions of short pieces of these copies. a program matches each piece to its gene by the map, counts pieces per gene
  4. each count scaled to the sample's reading depth = how many pieces were read in all, so samples read to different depths can be compared
  5. divided by the gene's usual count in healthy tissue, scaled the same way. so 1 = as active as usual
- `dna`: three steps. gene 1: 850 pieces, healthy count 1,000, level $850 / 1000 = 0.85$. gene 2: 7 pieces, healthy count 1,000, level 0.007. bars to scale. counts here already scaled to depth
- one row per patient, one column per gene: the table of 200 patients by 20,000 genes. P1's 0.85 and 0.007 are the ones in `wide`

## Symbols
- $n$: "n": number of rows
- $p$: "p": number of columns, features
- $n \ll p$: "n much smaller than p": far fewer rows than columns
- $x_1, x_2, x_3$: "x one, x two, x three": values of the features in one row
- $w_1, w_2, w_3$: "w one" and so on: weights the model multiplies them by
- $y$: "y": the measured answer
- $\hat{y}$: "y hat": the model's answer
- $a_j$, $b_j$: "a j", "b j": values of feature $j$ in rows $a$ and $b$
- $d(a, b)$: "the distance from a to b": straight-line distance between the two rows

## To remember
- real data can have thousands of columns. cannot be drawn whole. some columns fit the training rows by chance
- sparse: mostly zeros, a share counted off the table. in basket-like tables the 1s carry the information: compare rows by items present, store only non-zero cells
- resolution: scale of measurement. too coarse loses a pattern, too fine can bury it in noise
- small $n$, large $p$: far fewer rows than columns. many models fit the training rows exactly, disagree on new ones
- curse of dimensionality: more columns, rows cover the space thinly, distances become alike
- purchases become 1s and 0s. documents: word counts. networks: rows of people, columns from their links. places and times: numeric columns. DNA: one level per gene. rows close in place or time usually not independent
- check a new data set for the four traits before choosing a model

## Test yourself
1. music service: 5 million users, 2 million songs, a typical user has played 300. table of users by songs, 1 = played. share of cells that are 1? small $n$, large $p$? which similarity (link, types of attribute) to compare two users? -> $300 / 2{,}000{,}000$ = 0.015 percent, very sparse, high-dimensional. not small $n$, large $p$: more rows than columns. Jaccard: simple matching would count the millions of songs neither has played
2. document-term matrix for D1 "red fish blue fish", D2 "one red car" -> terms blue, car, fish, one, red. D1: 1, 0, 2, 0, 1. D2: 0, 1, 0, 1, 1
3. 5 features, each split into 10 parts: how many boxes? largest share 1,000 rows can fill? -> $10^5 = 100{,}000$ boxes. at most 1 percent
4. model trained on 50 patients, 5,000 measurements each, gets all 50 right. why does that not show it works? what would? -> with 5,000 columns, 50 rows, many models fit all 50 exactly, give different answers for a new patient. a score on patients kept out of training
5. watch records heart rate every second. lab writes a protein as a string of letters. which is a time series, which sequence data? -> heart rate: time series, values at known moments, in time order, each depending on the last. protein: sequence data, ordered symbols, no times
6. draw from memory: two patients, two sets of weights that both fit exactly, a new patient on whom they disagree -> for example A (1, 0, 2, $y = 4$), B (0, 1, 1, $y = 3$), weights 2, 2, 1 and 0, 1, 2. new patient (1, 1, 0): 4 from one, 1 from the other
