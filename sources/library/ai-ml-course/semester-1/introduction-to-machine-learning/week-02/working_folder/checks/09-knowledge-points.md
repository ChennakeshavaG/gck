# Knowledge points: week 2, post 09, What real data looks like

Old version: `git show e57caac:src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like.md`. New version: the post as it is now.
One row per thing the old version taught. See "The equivalence check" in `../SKILL.md`.


How to read the status column:
- **carried**: a figure (its visible text or drawing) or a caption carries the point, with or without prose.
- **words only**: prose carries it (a sentence, a callout, the What to remember list or Test yourself), but no figure or caption does. A formula counts as a carrier, as the template says.
- **gap**: the point is missing and the new version relies on it (a term it uses but no longer explains), or the point is a condition or a reason, which the skill says must stay in words.
- **dropped**: the point is missing and the new version reads without it. Whether that was on purpose is for the owner to confirm.

TY means the old post's Test yourself question.

Totals: 191 rows. 79 carried, 66 words only, 15 gap, 31 dropped.

### Opening (before the first heading)

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K1 | The tables used to teach machine learning are small and tidy: few rows, a handful of columns, a value that means something in every cell. | fact | compare | Name two ways teaching tables differ from real data. | traits caption "differs from the small tables used to teach machine learning"; traits panel 4, box labelled "usual". "A value in every cell" is not carried. | carried |
| K2 | Real data often differs from them in one or more of four ways: very many columns, mostly zero cells, a resolution that decides what it shows, far fewer rows than columns. | concept | remember | What four traits is a new data set checked for? | traits figure, four panels; sentence "one or more of these four ways" | carried |
| K3 | Much real data arrives in another form (lists, text, a network of people, a long string of letters) and has to be turned into a table before the models in this subject can learn from it. | fact | remember | Name three forms of data that must be turned into a table first. | sentence "arrives as lists, text, networks or long strings of letters"; figures basket, terms, network and dna each end in a table | carried |
| K4 | Each trait limits what a model can learn, so a new data set is checked for all of them before a learning algorithm is chosen. | principle with a reason | apply | Why check a data set's traits before choosing an algorithm? | sentence "each one limits what a model can learn ... checked for all of this before a learning algorithm is chosen" | words only |

### Many columns

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K5 | A table's dimensionality is its number of columns. | concept (definition) | remember | What is a table's dimensionality? | sentence "Its number of columns is its dimensionality" | words only |
| K6 | Each column is one axis, so a row with p features is a point in a space of p dimensions. | concept | explain | A row has 3 features. Where does it sit? | axes figure (dots on 1, 2 and 3 axes); caption "Each feature is one axis" | carried |
| K7 | "Dimension" is another name for a column. | fact | remember | Give another name for a column. | sentence "lists 'dimension' as another name for a column" | words only |
| K8 | A table with many columns is called high-dimensional. | concept (definition) | remember | What is a table with 20,000 columns called? | sentence "a table like this is called high-dimensional" | words only |
| K9 | A gene is a stretch of DNA that holds the instructions for one product of the cell, usually a protein. | concept (definition) | remember | What is a gene? | sentence "A gene is a stretch of DNA that holds the instructions for one product of the cell"; dna panel 1, brackets "gene 1" and "gene 2" on the strand. "Usually a protein" is dropped. | carried |
| K10 | A cell expresses a gene when it uses its instructions, and the expression level says how much the gene is being used. | concept (definition) | remember | What does a gene's expression level measure? | sentence "its expression level says how much the cell is using it"; dna panel 2 "active gene, many copies; quiet gene, few" with "level 0.85" and "level 0.007" | carried |
| K11 | Example: a lung cancer study takes a tumour sample from each of 200 patients and measures the expression level of each gene. | fact | remember | In the lung cancer study, what is one row and what is one column? | wide caption "A lung cancer study: 200 patients and the expression level of each of about 20,000 genes" | carried |
| K12 | Humans have roughly 20,000 genes. | number | remember | About how many human genes are there? | wide caption "about 20,000 genes"; wide label "20,000 genes across"; dna panel 3 "gene 20,000" | carried |
| K13 | One row per patient and one column per gene gives a table of 200 rows by 20,000 columns. | number | apply | How many rows and columns does the gene table have? | wide figure "200 rows by 20,000 columns, to scale" (the strip is 100 times wider than tall, which is correct) | carried |
| K14 | Each cell holds a real number, an expression level such as 0.85 or 0.007. | fact | remember | What kind of value sits in a cell of the gene table? | wide figure, enlarged corner (P1: 0.85, 0.007, 1.20) | carried |
| K15 | A scatter plot shows two features, one on each axis, and a three-dimensional plot shows three. | fact | remember | How many features can a scatter plot show? | axes panels "2 features" and "3 features" | carried |
| K16 | Past that, the rows cannot be drawn at all, so a high-dimensional table cannot be looked at as a whole. | condition | explain | Why can the 200 patients not be drawn as one picture? | axes caption "Rows can be drawn as points for up to three features, and not for 20,000"; axes panel "20,000 features" | carried |
| K17 | A fourth feature can be shown as colour or size. | fact | remember | How could a fourth feature be shown on a three-dimensional plot? | none | dropped |
| K18 | Exploratory data analysis, looking at the data before training, can then be done only a few columns at a time. | fact | explain | How is exploratory data analysis done on 20,000 columns? | sentence "called exploratory data analysis, is done a few columns at a time" | words only |
| K19 | Each column is one more thing a model can use to tell the rows apart, so with many columns a model has too much to choose from. | concept | explain | Apart from plotting, why are many columns a problem? | sentence "A model also has so many columns to choose from" | words only |
| K20 | With 20,000 genes and 200 patients, some genes separate the patients in the training data by pure chance, with no link to the disease. | principle with a reason | explain | How can a gene separate sick from healthy patients in training with no link to the disease? | chance figure (G6 outlined, matching the disease column); caption "Gene 6 matches the disease column exactly, by chance" | carried |
| K21 | A model that relies on such genes fails on the next patient. | principle | explain | What happens when a model built on a chance gene meets a new patient? | chance figure, row P7 below the line; note "new patient: G6 says yes, P7 is healthy" | carried |
| K22 | The number of columns can be brought down before training. | procedure | remember | What can be done about too many columns before training? | sentence "bring the number of columns down" | words only |
| K23 | A redundant feature is one that can be worked out from the others, and it can be removed. | concept (definition) | remember | What makes a feature redundant? | sentence "Removing redundant features" uses the term without saying what it means | gap |
| K24 | Example: of two genes whose levels always rise and fall together, one is enough. | fact (example) | apply | Two genes always rise and fall together. What can you do? | none | dropped |
| K25 | Dimensionality reduction turns many columns into a few new ones that keep most of the information. | concept (definition) | compare | How does dimensionality reduction differ from removing columns? | sentence names "dimensionality reduction" as a way to bring columns down; "a few new columns that keep most of the information" is missing | gap |

### Mostly zeros: sparse data

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K26 | Sparse data is data in which most of the values are zero. | concept (definition) | remember | What is sparse data? | sentence "Sparse data is data in which most of the values are zero"; sparse figure; traits panel 2 "few 1s among the 0s" | carried |
| K27 | A corner shop sells perhaps 60 items, and one basket holds two to four of them. | number | remember | How many items does the corner shop sell, and how many go in a basket? | sentence "A corner shop sells perhaps 60 items and a basket holds two to four" (the figure shows a 20-item shop) | words only |
| K28 | A transaction table has one row per transaction and one column per item. | concept | remember | What are the rows and columns of a shop's transaction table? | sparse figure: rows T1 to T10, "20 items, one column each"; caption "Ten transactions" | carried |
| K29 | So each row has two to four 1s and 56 to 58 zeros. | number | apply | At the 60-item shop, how many zeros are in a row with 3 items? | sentence "has 56 to 58 zeros" | words only |
| K30 | A cell is 1 if the item was bought and 0 if not. | fact | remember | What does a 1 in a transaction table mean? | sparse legend "1: bought", "0: not bought" | carried |
| K31 | The share of 1s is the number of 1s divided by the number of cells. | procedure | apply | TY1: 5 million users, 2 million songs, 300 songs played each. What share of the cells is 1? | sparse note "29 of 200 cells are 1"; new Test yourself 1 | carried |
| K32 | 1,000 transactions at the 60-item shop with 3 items each: 60,000 cells, about 3,000 of them 1, which is 5 percent. | number | apply | What share of cells is 1 for 1,000 baskets of 3 items at a 60-item shop? | none | dropped |
| K33 | A supermarket with 30,000 items and 30 in a basket fills one cell in a thousand. | number | remember | What share of a supermarket's basket table is 1? | sentence "one cell in a thousand is a 1" | words only |
| K34 | In a transaction table the 1s and 0s are the data itself: each cell is a yes or no (true or false). | concept | compare | Why is a basket table made of 1s and 0s without anyone choosing it? | sentence "Each cell of a basket table is a yes or no by nature"; sparse legend | carried |
| K35 | Most other data holds real numbers and becomes 1s and 0s only by a choice. | concept | compare | Does gene expression data arrive as 1s and 0s? | binarise figure (levels on the left, 1s and 0s on the right); sentence "becomes 1s and 0s only by binarising" | carried |
| K36 | To make gene data 1s and 0s: mark 1 where the gene is far more active in the tumour than in healthy lung tissue, and 0 everywhere else. | procedure | apply | A gene's level is 6.1, healthy tissue is about 1 and the cut-off is 4. Is the cell 1 or 0? | binarise labels "level (healthy about 1)" and "1 if above 4"; caption "cut-off of 4" | carried |
| K37 | For one patient only a small share of the 20,000 genes would be 1, perhaps a few hundred. | number | remember | After binarising, about how many of a patient's 20,000 genes are 1? | binarise note "with 20,000 genes: a few hundred 1s per patient" | carried |
| K38 | Gene data treated this way is both high-dimensional and sparse: one table can have more than one trait. | concept | apply | Can a table be both high-dimensional and sparse? Give an example. | sentence "so gene data is both high-dimensional and sparse" | words only |
| K39 | Binarising is replacing numbers by 1 and 0 with a cut-off. | concept (definition) | remember | What is binarising? | sentence "binarising: a cut-off turns each number into 1 or 0"; binarise caption | carried |
| K40 | Binarising throws detail away. | fact | explain | After binarising, can you tell a level of 4.6 from 7.4? | sentence "the detail on either side of it is lost". The binarise figure shows 7.4 and 4.6 both becoming 1, but nothing on it says so. | words only |
| K41 | So binarising is done only where presence is what counts. | condition | apply | When is it sensible to binarise? | none | gap |
| K42 | Whether data is sparse is a count: the share of its cells that are zero. | concept (definition) | remember | How do you decide whether a table is sparse? | callout "Sparse is a count. It is the share of cells that are zero" | words only |
| K43 | Because it can be read off the table, sparsity needs no expert's judgement. | principle with a reason | explain | Does deciding whether data is sparse need an expert? Why? | callout "read straight off the table, so no expert has to judge it" | words only |
| K44 | "Sparse" is also used loosely for data with little relevant information (a few hundred of 20,000 genes matter for lung cancer). That is a separate property. | concept | compare | A table has no zeros, but most columns are irrelevant. Is it sparse in the strict sense? | callout "Having only a little relevant information ... is a different property" | words only |
| K45 | A table can be full of non-zero numbers and still have most of its columns irrelevant. | negation | compare | Can a table with no zeros have mostly irrelevant columns? | callout "a table can be full of non-zero numbers and still have most of its columns irrelevant" | words only |
| K46 | Deciding which columns are relevant does need knowledge of the field, or a careful analysis. | fact | compare | Unlike sparsity, what does judging relevance need? | none (only implied by the contrast in the callout) | dropped |
| K47 | Rows of a sparse table of 1s and 0s are compared with Jaccard similarity, which looks only at the items present. | procedure | apply | Which similarity measure suits two shopping baskets? | sentence "compared with Jaccard similarity, which looks only at the items present" | words only |
| K48 | Simple matching also counts the zeros two rows share, so it makes almost any two baskets look alike. | principle with a reason | explain | Why is simple matching a poor choice for baskets? | sentence "simple matching also counts the zeros two rows share and so makes almost any two baskets look alike" | words only |
| K49 | Sparse data is stored by keeping only the non-zero cells, each with its row and column. | procedure | explain | How is a sparse table stored to save space? | sentence "Libraries store a sparse table much like the top panel, as only the items present". The basket top panel is labelled as till records, not as storage, and row and column are not mentioned. | words only |
| K50 | Analogy: a Java program keeps a mostly empty array as a map from index to value in the same way. | concept (analogy) | explain | What Java structure works like sparse storage? | none | dropped |
| K51 | A million supermarket transactions make 30 billion cells, only 30 million of them 1: a thousand times fewer, so far less space even with each cell's row and column stored. | number | apply | How many cells does sparse storage keep for a million supermarket baskets? | none | dropped |
| K52 | The zeros do not make the data useless: the few 1s are what the analysis is after. | negation | explain | Is a table that is 99.9 percent zeros useless? | sentence "The 1s are what the analysis looks for"; What to remember "The 1s carry the information". The negation itself is not written. | words only |
| K53 | Methods exist that work directly on sparse tables: association rules such as "people who buy milk tend to buy bread" are found in basket tables. | fact | remember | Name a method that works on a sparse basket table. | sentence "association rules such as 'people who buy milk tend to buy bread' ... are found in tables like this" | words only |

### Resolution

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K54 | Resolution is how fine the detail in data is: the scale at which it was measured. | concept (definition) | remember | What is resolution? | sentence "Resolution is the scale at which data is measured"; traits panel 3 "detail depends on scale", coarse and fine | carried |
| K55 | For an image, resolution is the number of pixels, which sets how small a detail can be seen. | fact | explain | What does an image's resolution decide? | sentence "how much of a picture one pixel covers"; traits panel 3 (a small bright spot shows only in "fine") | carried |
| K56 | For readings over time, resolution is how often a reading is taken. | fact | remember | What is resolution for temperature readings? | temps panel titles "Every second", "Every hour", "Monthly average" | carried |
| K57 | For a map, resolution is how large an area one value stands for. | fact | remember | What is resolution for a map? | none | dropped |
| K58 | The patterns that can be found depend on the resolution. | principle | explain | Can the same temperature data show different patterns? | temps caption "Each shows a different pattern" | carried |
| K59 | Temperature read once an hour shows the daily cycle, warm in the afternoon and cool at night. | fact | remember | What pattern do hourly readings show? | temps panel 2 "the daily cycle" (three waves; no time-of-day labels, so "warm in the afternoon" is not shown) | carried |
| K60 | Averaged over each month, the readings lose the daily cycle and show the seasons. | fact | remember | What do monthly averages show, and what do they hide? | temps panel 3 "the seasons"; sentence "Monthly averages hide it and show the seasons" | carried |
| K61 | Read every second, the change from one reading to the next is mostly the sensor's own small error. | fact | remember | What do readings taken every second mostly show? | temps panel 1 "sensor noise only" (the label says "only", the prose says "mostly") | carried |
| K62 | At one reading a second, the daily cycle still shows when many hours of readings are taken together. | condition | explain | Is the daily cycle lost in readings taken every second? | none; temps panel 1 "sensor noise only" suggests the opposite | gap |
| K63 | Small random errors like these are called noise. | concept (definition) | remember | What is noise? | sentence "the sensor's own small errors, which are noise" | words only |
| K64 | Too coarse a resolution loses a pattern; too fine a one can bury it in noise. | principle | explain | Name one risk of too coarse and one of too fine a resolution. | temps panels 3 and 1 show each case; sentence "Too coarse a resolution loses a pattern, too fine a one can bury it in noise" | carried |
| K65 | The right resolution is one at the scale of the pattern being looked for. | principle | apply | You want to study weekly shopping habits. Which resolution suits? | sentence "the right one matches the scale of the pattern being looked for" | words only |
| K66 | In medical images the usual problem is detail that is too coarse. | fact | remember | In medical images, which problem is usual: too coarse or too fine? | none | dropped |
| K67 | A CT scan is a set of cross-section images of the body. | concept (definition) | remember | What is a CT scan? | none; "CT" is used ("such as CT", "a CT pixel") without being explained | gap |
| K68 | A tumour a few millimetres across shows clearly in a sharp scan; in a coarser image it covers only a few pixels, and in a blurred or noisy one it may merge into the tissue around it. | fact | explain | What happens to a small tumour in a coarse image? | traits panel 3 (spot clear in "fine", faint in "coarse"); sentence "At 8 by 8 it is averaged into the tissue around it" describes the demo. The noisy case is shown only by the demo. | carried |
| K69 | A model cannot learn a pattern that the pixels do not contain. | principle | explain | Why can no model find the tumour in a 4 by 4 image? | sentence "A model cannot learn a pattern that the pixels do not contain" | words only |
| K70 | Data for such a study is collected at a resolution fine enough to show the smallest thing that counts, with as little noise as possible. | procedure | apply | How fine must a scan be to find small tumours? | sentence "studies like this use sharp scans, such as CT" ("the smallest thing that counts" and "as little noise as possible" are not said) | words only |
| K71 | Resolution is separate from colour. | negation | compare | Does a black-and-white CT image have a low resolution? | callout "Resolution is not colour" | words only |
| K72 | A colour image stores three numbers per pixel, its red, green and blue levels (RGB), each usually from 0 to 255. | number | remember | How many numbers does a colour pixel store, and in what range? | callout "three numbers ... each from 0 to 255" | words only |
| K73 | A CT image stores one number per pixel and can still have a high resolution. | fact | compare | How many numbers per pixel does a CT image store? | callout "a CT pixel stores one. Either kind of image can be coarse or fine" | words only |
| K74 | Noise is separate again: a sharp image can be noisy, so resolution and noise are checked separately. | concept | compare | Is a sharp image always free of noise? | callout "Noise is separate again: with 'noise' on, even the finest image is noisy" (points at the demo; "checked separately" is not said) | words only |
| K75 | Resolution also adds columns: with each pixel as one feature, finer images make wider tables. | principle | apply | Why does a finer image make a wider table? | sentence "The count at the top is the number of columns if each pixel is one feature, so finer images also make wider tables" (the count is in the demo) | words only |
| K76 | A 512 by 512 CT image is a row of 262,144 values. | number | apply | How many features does a 512 by 512 image give? | none | dropped |
| K77 | Doubling the resolution in each direction makes four times as many columns. | procedure | apply | An image goes from 256 by 256 to 512 by 512. How many times as many columns? | none (the demo shows the counts, but a demo does not count) | dropped |

### Size: far more columns than rows

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K78 | Size covers two things: how much data there is, and how the number of rows compares with the number of columns. | concept | remember | What two things does "size" cover? | sentence "Size covers how much data there is, and how the number of rows n compares with the number of columns p"; traits panel 4 shows only the second | words only |
| K79 | The total amount of data decides which methods can be used at all. | principle | explain | Why does the number of rows limit the choice of method? | none | dropped |
| K80 | A method that compares every row with every other row makes about n²/2 comparisons: half a million for 1,000 rows, 50 trillion for ten million. | number | apply | About how many comparisons for 10,000 rows? | none | dropped |
| K81 | Some methods are practical only on small data, and others need a great deal of data to work. | fact | compare | Give the two ways the amount of data can rule a method out. | none | dropped |
| K82 | The comparison between rows and columns is the harder problem. | principle | remember | Which part of size is the harder problem? | none | dropped |
| K83 | n is the number of rows and p the number of columns (features); n ≪ p is read "n much smaller than p". | concept (notation) | remember | What do n, p and n ≪ p mean? | sentence "the number of rows n ... the number of columns p ... written n ≪ p" (the reading "much smaller than" is not given) | words only |
| K84 | Far fewer rows than columns is called the small n, large p problem. | concept (definition) | remember | What is the small n, large p problem? | traits panel 4 "few rows, many columns", "200 rows, 20,000 columns" on the marked wide table; the name is in the sentence | carried |
| K85 | When each case is costly to collect and cheap to measure in detail, small n, large p is common: a medical study can measure thousands of things per patient but enrol only so many patients. | condition | explain | Why are medical studies often small n, large p? | none | gap |
| K86 | In machine learning "imbalanced" means something else: classes of very unequal size. | negation | compare | Is a 200 by 20,000 table called imbalanced? | sentence "The word 'imbalanced' means something else in machine learning: classes of very unequal size" | words only |
| K87 | Example of imbalance: 9,900 positive and 100 negative records. | number | apply | Give an example of an imbalanced data set. | none | dropped |
| K88 | With more columns than rows, a model can usually fit every training row exactly, and in many different ways. | principle | explain | With 6 rows and 20,000 columns, how many perfect fits might there be? | chance figure (G6 fits all six rows exactly); sentence "about 300 would match perfectly by chance" | carried |
| K89 | A linear model multiplies each gene's level by a weight and adds the results, ŷ = w1x1 + w2x2 + w3x3; training chooses the weights, and ŷ should match the measured y (here tumour size in centimetres). | concept (formula) | explain | In ŷ = w1x1 + w2x2 + w3x3, what does training choose? | none | dropped |
| K90 | Worked example: patient A (1, 0, 2; y = 4) and patient B (0, 1, 1; y = 3) are fitted exactly by the weights 2, 2, 1 and also by 0, 1, 2. | procedure | apply | Check that the weights 0, 1, 2 fit A and B. | none | dropped |
| K91 | Infinitely many weight sets fit, because two rows give two conditions for three unknown weights, so the training data cannot choose between them. | principle with a reason | explain | Why can two patients not settle three weights? | none (replaced by the "one time in 64" chance argument, a different reason) | dropped |
| K92 | Models that fit the training rows equally well disagree on new cases: patient C (1, 1, 0) gets 4 from one set of weights and 1 from the other. | principle | explain | Two models fit the training rows perfectly. Must they agree on a new row? | chance figure shows one fitted model wrong on P7; no figure or sentence shows two fitted models disagreeing | gap |
| K93 | Analogy: a test suite of two tests; many implementations pass both, and only more tests tell them apart. | concept (analogy) | explain | How is a two-test suite like a small n, large p data set? | none | dropped |
| K94 | With 200 rows and 20,000 columns a model can fit all 200 training patients perfectly and still be wrong about the next one. | principle | explain | TY4: a model gets all 50 training patients right, with 5,000 measurements each. Does that show it works? | chance figure and caption "is wrong for a new patient, P7"; sentence "fits every training patient and fails on new ones" | carried |
| K95 | Overfitting is fitting the training rows closely but doing badly on new ones. | concept (definition) | remember | What is overfitting? | sentence "fits every training patient and fails on new ones, which is overfitting" | words only |
| K96 | Three things help: more rows, where they can be collected; fewer columns, by removing redundant ones or by dimensionality reduction; and learning methods that prefer simpler models among those that fit. | procedure | remember | Name three remedies for small n, large p. | sentence "More rows, fewer columns and simpler models all help" | words only |
| K97 | A score on the training rows says almost nothing here, so the model is scored on rows kept out of training. | principle with a reason | apply | TY4: what score would show whether such a model works? | sentence "a model is scored on rows kept out of training" (the reason is not written) | words only |

### The curse of dimensionality

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K98 | The curse of dimensionality is a group of problems that grow as columns are added: the rows cover the space more thinly, and the distances between rows become more alike. | concept (definition) | remember | Name the two problems of the curse of dimensionality. | sentence "the rows cover the space more and more thinly, and the distances between them become alike"; boxes and bunching figures | carried |
| K99 | Small n, large p is the shape of one table; the curse is what happens to any data as columns are added, even with many rows. | concept | compare | Does a table with a million rows escape the curse of dimensionality? | sentence "Small n, large p is the shape of one table ... even with many rows" | words only |
| K100 | A table with more columns than rows is where the curse is felt most. | fact | compare | Where is the curse felt most? | none | dropped |
| K101 | Split each feature's range into 10 equal parts: 1 feature gives 10 boxes, 2 give 100, 3 give 1,000, and p give 10^p. | procedure | apply | TY3: with 5 features, each split into 10 parts, how many boxes are there? | boxes labels "10 boxes", "100 boxes", "1,000 boxes"; caption "Each added feature multiplies the number of boxes by 10"; sentence "With p features there are 10^p boxes" | carried |
| K102 | 200 rows give 20 per box on average with one feature, 2 with two, and leave at least 800 of 1,000 boxes empty with three. | number | apply | TY3: at most what share of the boxes can 1,000 rows fill? | boxes figure with 20 rows: "about 2 in each", "80 empty", "980 or more empty" (same idea, different numbers) | carried |
| K103 | With 20,000 features nearly every box is empty, and a new row almost always lands where no training row has been. | principle | explain | Where does a new row usually land in a space of 20,000 features? | sentence "so a new row usually lands where no training row has been" | words only |
| K104 | There the model has to guess, because no training row says what happens in that region. | principle with a reason | explain | Why is an empty region a problem for a model? | none | gap |
| K105 | The second problem affects every method that compares rows by distance, such as clustering and k-nearest neighbours. | fact | remember | Which methods suffer when distances become alike? | sentence "Clustering and k-nearest neighbours compare rows by their straight-line distance" | words only |
| K106 | k-nearest neighbours labels a new row by the rows closest to it. | concept (definition) | remember | How does k-nearest neighbours label a new row? | none; the name is used without explanation | gap |
| K107 | These methods use the straight-line (Euclidean) distance. | fact | remember | Which distance do these methods use? | sentence "straight-line distance" (the name "Euclidean" is dropped) | words only |
| K108 | The distance between rows a and b with p features is d(a, b) = √((a1 − b1)² + ... + (ap − bp)²), where aj and bj are the values of feature j. | concept (formula) | apply | Work out the distance between (0, 0) and (3, 4). | formula d(a, b) = √(Σ (aj − bj)²) and the sentence after it | carried |
| K109 | Each added feature adds one more squared difference under the square root. | principle | explain | What happens to the distance formula when a feature is added? | sentence "Each feature adds one more squared difference to every distance" | words only |
| K110 | A random number spread evenly over 0 to 1 has variance 1/12. | number | remember | What is the variance of such a number? | none | dropped |
| K111 | The variance is the average squared distance of a number from its own average. | concept (definition) | remember | What is variance? | none | dropped |
| K112 | For two independent such numbers with the same average, the average squared difference is the sum of their variances, 1/12 + 1/12 = 1/6. | principle with a reason | apply | What is the average squared difference between two such numbers? | none | dropped |
| K113 | The sum of many such random numbers varies little compared with its size, as the average of many dice rolls stays close to 3.5. This is why distances become alike. | principle with a reason | explain | Why do distances become alike as features are added? | none. The new sentence "Each feature adds one more squared difference to every distance, so with many features all distances grow alike" gives a reason that does not explain it. | gap |
| K114 | So with p features the squared distance between almost any two rows is close to p/6, and every distance is close to √(p/6). | number | apply | About how far apart are two random rows with 600 features? | none | dropped |
| K115 | The nearest row is then almost as far away as the farthest, so being nearest says little about which rows are really alike. | principle | explain | With 1,000 features, what does "nearest" tell you about two rows? | bunching figure (1,000-feature strip, all dots near the right end); sentence "being nearest says little about being alike" | carried |
| K116 | For 200 random rows, nearest and farthest distances: 1 feature 0.00 and 0.98; 10 features 0.66 and 1.78 (ratio 0.37); 100 features 3.61 and 4.80 (0.75); 1,000 features 12.26 and 13.57 (0.90). | number | compare | How does the ratio of nearest to farthest change from 10 to 1,000 features? | bunching labels "2 features: nearest 0.007, farthest 1.33" and "1,000 features: nearest 12.26, farthest 13.57". The values for 10 and 100 features are in the demo only. | carried |
| K117 | With one feature the nearest row sits almost exactly on the chosen one, and the farthest is nearly the whole range away. | fact | remember | With very few features, how near is the nearest row? | bunching 2-feature strip (nearest 0.007, larger dot at the left end) | carried |
| K118 | With 1,000 features all 199 distances lie between 12.26 and 13.57, close to √(1000/6) ≈ 12.9, and the nearest row is 90 percent as far away as the farthest. | number | remember | With 1,000 random features, how far is the nearest row compared with the farthest? | bunching label "nearest 12.26, farthest 13.57"; sentence "90 percent as far away as the farthest". √(1000/6) ≈ 12.9 is dropped. | carried |
| K119 | Reading the plot: each dot is one of the 199 other rows, placed by its distance on an axis from 0 to the farthest; the larger dot is the nearest; the height of a dot means nothing. | concept | explain | In the bunching figure, what does a dot's height tell you? | bunching caption "on an axis from 0 to the farthest. The larger dot is the nearest row". That the height means nothing is not said, and the dots are spread up and down. | gap |
| K120 | Real data is less extreme than random numbers: its columns are related, so its rows lie near a space of far fewer dimensions and form groups, and distances keep more of their meaning. | principle with a reason | explain | Why is real data hit less hard than random data? | sentence "because its columns are related and its rows form groups" ("lie near a space of far fewer dimensions" is dropped) | words only |
| K121 | The effect is still there, which is one more reason to remove columns that carry no information before using a method based on distance. | principle with a reason | apply | Before running k-nearest neighbours on a wide table, what should you do? | sentence "one more reason to remove columns that carry no information" | words only |
| K122 | Check a new data set for all four traits (how many columns, what share of cells are zero, what resolution, how rows compare with columns); the answers decide how it is prepared and which methods suit it. | procedure | apply | List the four checks for a new data set. | traits figure, four panels; opening sentence "checked for all of this before a learning algorithm is chosen" | carried |

### Turning other data into a table

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K123 | The models in this subject learn from a table with a fixed set of columns. | condition | remember | What shape of data do the models in this subject need? | sentence "need the same columns in every row" | words only |
| K124 | Much data arrives in other forms (purchase lists of different lengths, documents, networks, records of places and times, long sequences such as DNA), and each must be given a fixed set of columns first. | fact | remember | Name the five other forms of data in the post. | figures basket, terms, network, placetime, dna | carried |
| K125 | Feature extraction is deciding which measurable properties become the columns, and it is done by a person who understands the data. | concept (definition) | remember | What is feature extraction, and who does it? | sentence "Choosing what becomes a column is feature extraction" ("a person who understands the data" is dropped) | words only |
| K126 | Relational data, the rows of a database table, is already in this form. | fact | remember | Does a bank's customer table need converting? | sentence "relational data, the rows of a database table, already has its columns" | words only |

#### Purchases

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K127 | A till records each purchase as a list of the items bought; the lists have different lengths, so they do not fit a fixed set of columns. | principle with a reason | explain | Why can a till's records not be used as a table directly? | basket top panel "as recorded: one list per purchase" (lists of 3, 4, 2 and 2 items); sentence "a list of any length" | carried |
| K128 | Step one: each purchase becomes its own row, called a transaction. | procedure | remember | What is a transaction? | basket labels T1 to T4; the word "transaction" appears in the sparse caption but is never defined | gap |
| K129 | Step two: each item becomes a column, and a cell holds 1 if that transaction included the item and 0 if not. | procedure | apply | Turn "bread, jam" into a row over pen, ink, tea, milk, bread, eggs, rice, jam. | basket arrow "one column per item" and the table | carried |
| K130 | In database terms the second step is a pivot: the item names, which were values inside the lists, become column names. | concept | explain | What does a pivot do? | sentence "a pivot in database terms" (what a pivot does is not explained) | words only |
| K131 | Every transaction now has the same columns. | fact | remember | After the pivot, do the rows differ in shape? | sentence "makes every purchase the same shape"; basket table | carried |
| K132 | The table can be searched for patterns across all customers, such as association rules, or for one customer's habits in that customer's rows. | fact | apply | How would you study customer A's habits in the table? | none; the table in the basket figure has no customer column | dropped |
| K133 | The table loses quantities: milk bought twice still gives 1. | fact | remember | Milk was bought twice in one purchase. What does the cell hold? | basket highlight and note "milk twice in T2: the cell still holds 1" | carried |
| K134 | Where quantities count, the cell can hold the count instead. | condition | apply | When would you store counts instead of 1s? | none | gap |
| K135 | With all the items of a real shop as columns, this is the sparse table described earlier. | concept | compare | Is a real shop's basket table sparse? | none in this section (only implied by the sparse section) | dropped |

#### Documents

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K136 | Text is turned into a table by counting words. | procedure | remember | How is text made into a table? | terms arrow "count each word" | carried |
| K137 | A collection of documents is called a corpus, and gets one row per document. | concept (definition) | remember | What is a corpus? | the word is dropped ("collection of documents"); one row per document is shown in the terms figure | dropped |
| K138 | Each document is split into tokens, the units the text is cut into, which are usually words. | concept (definition) | remember | What is a token? | sentence "split into tokens, usually words" | words only |
| K139 | Every distinct token in the corpus is called a term and becomes a column. | concept (definition) | apply | Four documents use 7 distinct words. How many columns? | terms table, one column per distinct word (cat to the); sentence "Each distinct token, called a term, becomes a column" | carried |
| K140 | Each cell holds the number of times that term appears in that document. | procedure | apply | TY2: write the document-term matrix for D1 "red fish blue fish" and D2 "one red car". | terms figure: "the" marked twice in D1 and its cell, 2, outlined | carried |
| K141 | The result is a document-term matrix, with the documents as rows and the terms as columns. | concept (definition) | remember | What are the rows and columns of a document-term matrix? | terms table; the name is in the sentence | carried |
| K142 | Word order is lost: "the cat saw the dog" and "the dog saw the cat" give the same row, although they say different things. | fact | explain | Can a document-term matrix tell those two sentences apart? | terms rows D3 and D4 outlined; note "D3 and D4: the same row, opposite meanings" | carried |
| K143 | For many tasks, such as sorting documents by topic or telling spam from ordinary mail, which words appear and how often is enough. | condition | apply | Is losing word order a problem for a spam filter? | sentence "which words appear is often enough, for example to sort documents by topic" (spam and "how often" are dropped) | words only |
| K144 | A real corpus has tens of thousands of distinct terms and one document uses a few hundred, so a document-term matrix is high-dimensional and sparse. | number | apply | Why is a document-term matrix sparse? | sentence "tens of thousands of terms and each document uses a few hundred" | words only |
| K145 | Text with its word order kept is left to later subjects of the course. | fact | remember | Where does the course deal with word order? | none | dropped |

#### People and their connections

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K146 | Network data, also called graph data, records things and the links between them: people and who knows whom, or web pages and the links between them. | concept (definition) | remember | What is network data? Give two examples. | network figure (four people and their links); sentence "Network data, also called graph data, records things ... and the links between them" (web pages dropped) | carried |
| K147 | Each thing is called a node, and each link an edge. | concept (definition) | remember | What are nodes and edges? | sentence "called nodes ... called edges" (the figure does not label them) | words only |
| K148 | To use a network with these models, each person becomes a row. | procedure | apply | How is a social network made into rows? | network note "one row per person" | carried |
| K149 | Some columns describe the person (work field, reason for connecting, area of work); these are nominal attributes, categories with no order between them. | concept | apply | What type of attribute is "work field"? | sentence "Columns about each person, such as field of work, sit beside these as nominal attributes" ("categories with no order" is dropped) | words only |
| K150 | Other columns are read off the network, such as the number of connections. | procedure | apply | Give one column that comes from the links. | network table, column "links" (3, 2, 2, 1) | carried |
| K151 | The number of connections shows the pattern at once: A is connected to everyone in the group, D to one person only. | fact | apply | From the links column, who is best connected? | network figure (links 3, 2, 2, 1; row A outlined); sentence "A knows everyone, and D knows one person" | carried |
| K152 | Who is connected to whom can be written as columns, one per person, with 1 for a link and 0 for none: the same form as the purchase table. | procedure | compare | How is a network's link table like a basket table? | network table (columns A to D of 1s and 0s); sentence "the same form as a basket" | carried |
| K153 | In a large network, where each person knows a tiny share of everyone, that table is just as sparse. | principle with a reason | explain | Is the link table of a large social network sparse? | none | dropped |
| K154 | The network itself does not say which properties are worth turning into columns; they are chosen first, to suit the question being asked. | negation | explain | Who decides which properties of a network become columns? | sentence "chosen to suit the question" (the negation is not written) | words only |

#### Places and times

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K155 | Spatial data records where something happened, usually as a latitude and a longitude, as in a phone network's call records. | concept (definition) | remember | What is spatial data? | placetime top panel "Spatial: where each call was made", axes "latitude" and "longitude" | carried |
| K156 | When each row has a time as well as a place, the data is called spatio-temporal. | concept (definition) | remember | What makes data spatio-temporal? | sentence "with a time as well, it is spatio-temporal" | words only |
| K157 | Latitude and longitude are two numeric columns like any others. | fact | remember | What type of column is latitude? | none | dropped |
| K158 | Rows close in place or in time tend to be alike: calls made in the same area, readings taken a minute apart. | principle | explain | Why might two calls from the same area be alike? | sentence "Rows close in place or time tend to be alike". The placetime note "calls near one tower" circles a cluster but does not say the calls are alike. | words only |
| K159 | Such rows are not independent of each other, and independent rows are one of the two conditions of IID. | principle with a reason | explain | Why does spatial data break IID? | sentence "so they are not independent, and independent rows are one of the two conditions of IID" | words only |
| K160 | A time series is a set of measurements of the same things taken at successive times, such as a company's figures for each quarter. | concept (definition) | remember | What is a time series? | placetime bottom panel "Time series: profit each quarter (%)"; sentence | carried |
| K161 | The rows of a time series look like those of any table, but their order carries meaning. | principle | explain | What is special about the order of rows in a time series? | placetime caption "Two kinds of data in which position carries meaning" | carried |
| K162 | Each value depends on the ones before it: a good quarter is usually followed by a fairly good one. | principle | explain | After a strong quarter, what is the next quarter likely to be? | placetime note "each value follows from the last" | carried |
| K163 | So the rows of a time series are not independent, and a model that treats them as unrelated rows misses the information in their order. | principle with a reason | explain | What does a model lose if it treats a time series as unrelated rows? | sentence "Rows close in place or time ... are not independent" (the lost information in the order is not mentioned) | words only |
| K164 | Share prices (day by day or minute by minute), a patient's heart rate (read every second or so) and an ECG (hundreds of times a second) are time series. | fact | apply | TY5: a watch records heart rate every second. Is that a time series or sequence data? | sentence "Share prices, a patient's heart rate and an ECG ... are all time series"; new Test yourself 4 | words only |
| K165 | An ECG is the record of the heart's electrical activity. | concept (definition) | remember | What is an ECG? | sentence "an ECG (the heart's electrical activity, measured hundreds of times a second)" | words only |

#### Sequences such as DNA

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K166 | Sequence data, in the narrow sense, is an ordered list of symbols with no times attached, such as the letters of a DNA strand or the words of a sentence. | concept (definition) | compare | TY5: what separates sequence data from a time series? | sentence "an ordered list of symbols with no times attached"; dna panel 1 shows a string of letters | words only |
| K167 | Time series and sequence data are both ordered data, in which the position of each item carries meaning, and "sequence data" is sometimes used for both. | concept | compare | What do time series and sequence data have in common? | sentence "Like a time series, its order carries meaning, and the name is sometimes used for both" | words only |
| K168 | DNA is a long chain of four kinds of building block, called bases: adenine, cytosine, guanine and thymine, written A, C, G and T. | fact | remember | What are the four bases of DNA? | dna panel 1, letters A, C, G, T; title "two strands of paired bases" (the full names are dropped) | carried |
| K169 | DNA has two strands, and the bases pair across them, A with T and C with G, so one strand fixes the other. | fact | apply | One strand reads ATCG. What does the other strand read? | dna panel 1, two paired strands; note "A pairs with T, C with G" | carried |
| K170 | Sequencing reads the order of the bases and gives a string of about three billion letters for one human genome. | number | remember | How long is a human genome? | sentence "A human genome is about three billion bases long" ("sequencing" is dropped) | words only |
| K171 | A genome is a full copy of a person's DNA. | concept (definition) | remember | What is a genome? | none; "genome" is used without explanation | gap |
| K172 | The models in this subject cannot take a string of three billion letters as a row. | negation | explain | Why can a genome not be one row? | sentence "too long to be a row" | words only |
| K173 | One common way to get a table from a patient's genes is to measure how active each gene is. | procedure | remember | How is a patient's DNA turned into one row? | dna caption "From a patient's DNA to one number per gene, in three steps"; sentence | carried |
| K174 | Each gene is one stretch of the string, and maps of the genome record where each gene starts and ends. | fact | remember | How is it known where a gene starts and ends? | dna panel 1, brackets "gene 1" and "gene 2"; note "A map marks each gene" | carried |
| K175 | When a cell uses a gene it makes working copies of it in RNA, and the more the gene is used, the more copies there are. | principle | explain | Why does counting RNA copies measure how active a gene is? | dna panel 2 "RNA copies of each gene"; note "active gene, many copies; quiet gene, few" | carried |
| K176 | RNA sequencing reads millions of short pieces of these copies; a program matches each piece to its gene, using the map, and counts the pieces for each gene. | procedure | explain | How are the RNA pieces turned into one count per gene? | dna panel 2 "read and counted", "850 read", "7 read" (short pieces and matching by the map are not shown) | carried |
| K177 | The counts are scaled to give one expression level per gene, such as 0.85 for one gene and 0.007 for another. | procedure | apply | 850 pieces become level 0.85. What do 7 pieces become? | dna panel 2 "850 read" over "level 0.85", "7 read" over "level 0.007" | carried |
| K178 | The counts are scaled so that samples can be compared with each other. | principle with a reason | explain | Why are the counts scaled? | none | gap |
| K179 | One row per patient and one column per gene then gives the table of 200 patients by 20,000 genes. | procedure | remember | What table do RNA counts for 200 patients give? | dna panel 3 "One row per patient, one column per gene", "gene 20,000" | carried |

### What to remember

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K180 | Summary of K8, K16, K20: real data often has thousands of columns; it cannot be plotted as a whole, and a model can find chance patterns in it. | principle | remember | as K16 and K20 | new What to remember bullet 1; axes and chance figures | carried |
| K181 | Summary of K26, K42, K47, K49: sparse data has mostly zeros and how sparse can be counted; the information is in the non-zero cells, so rows are compared by what is present and only the non-zero cells are stored. | concept | remember | as K47 and K49 | new bullet 2 "a share counted off the table. The 1s carry the information" (comparing by what is present, and storing only non-zero cells, are left out) | words only |
| K182 | Summary of K54, K64: resolution is the scale at which data was measured; too coarse loses a pattern, too fine can bury it in noise. | principle | remember | as K64 | new bullet 3; temps figure | carried |
| K183 | Summary of K84, K88, K92: small n, large p means far fewer rows than columns; many models then fit the training rows exactly and disagree on new ones. | principle | explain | TY4 | new bullet 4 "fit the training rows and fail on new ones" ("disagree" has become "fail"); chance figure | carried |
| K184 | Summary of K98: as columns are added, the rows cover the space thinly and the distances between them become alike. | concept | remember | as K98 | new bullet 5; boxes and bunching figures | carried |
| K185 | Summary of K124 to K179: purchases become a table of 1s and 0s, documents term counts, networks rows of people with columns taken from their links, DNA one expression level per gene; rows close in place or time are not independent. | procedure | remember | What does each kind of data become? | new bullet 6 names the kinds but not what each becomes; figures basket, terms, network, dna show it | carried |
| K186 | Summary of K4, K122: check every new data set for these traits before choosing a model. | procedure | apply | as K122 | the bullet is gone from What to remember; opening sentence and traits figure | carried |

### Test yourself

| # | Knowledge point (a statement, or "when ..., then ...") | Kind | Reader must | Question that tests it | Carried in the new version by | Status |
| --- | --- | --- | --- | --- | --- | --- |
| K187 | TY1: 5 million users by 2 million songs, 300 played each, is 0.015 percent ones: very sparse and high-dimensional, but not small n, large p, because it has more rows than columns. So a table can be high-dimensional without being small n, large p. | concept | compare | TY1 | new Test yourself 1 (the question no longer asks "Is the table sparse?", though the answer says so; "high-dimensional" is gone from the answer) | words only |
| K188 | TY2: for "red fish blue fish" and "one red car" the terms are blue, car, fish, one, red; D1 is 1, 0, 2, 0, 1 and D2 is 0, 1, 0, 1, 1. | procedure | apply | TY2 | new Test yourself 2; the method is shown by the terms figure | carried |
| K189 | TY3: 5 features of 10 parts give 10^5 = 100,000 boxes; 1,000 rows fill at most 1 percent of them, so at least 99 percent are empty. | number | apply | TY3 | new Test yourself 3; the method is shown by the boxes figure | carried |
| K190 | TY4: a model trained on 50 patients with 5,000 measurements each that gets all 50 right is not shown to work, because many models fit all 50 exactly and give different answers for a new patient; only a score on patients kept out of training shows it. | principle with a reason | explain | TY4 | none; the question was removed | dropped |
| K191 | TY5: heart rate read every second is a time series: each value is taken at a known moment, the values are kept in time order, and readings a second apart depend on each other. | condition | apply | TY5 | new Test yourself 4 | words only |

## Extra questions

- Misconception (wrong answer a figure could plant):
  - temps, panel 1: "Do temperature readings taken every second contain the daily cycle?" The label "sensor noise only" invites "no". The old post says each step is mostly noise and the daily cycle shows when many hours are taken together.
  - temps, all panels: "Is the sensor's error about as large as the daily swing in temperature?" The panels have no shared vertical scale, and the wiggles in panel 1 are drawn about as tall as the daily wave in panel 2, which invites "yes". The text calls them small errors.
  - bunching: "Are the dots drawn higher up farther from the chosen row?" The dots are spread up and down and nothing says the height means nothing, so a reader may read meaning into it.
  - bunching: "With 1,000 features, are the rows closer to each other than with 2 features, since the dots sit in a narrow band?" The two strips have different scales (0 to 1.33 and 0 to 13.57). The rows are farther apart in absolute terms; what shrinks is the gap between nearest and farthest compared with the distances themselves.
  - boxes, 1-feature strip: "With one feature, does every box hold about two rows?" The label "about 2 in each" invites "yes", but it is an average, and in the drawing one of the ten boxes is empty.
  - sparse: "Is about 15 percent ones typical of a real shop's table?" The figure shows 29 of 200 cells filled. The old post gives about 5 percent for the 60-item shop and 0.1 percent for a supermarket.
  - chance: "Would dropping gene 6 fix the model?" The figure shows one guilty gene. The text says about 300 of 20,000 genes would match by chance; the fix is more rows, fewer columns, simpler models and scoring on rows kept out of training.
  - dna, panel 2: "How many RNA pieces were read for gene 1?" Seven bars are drawn over gene 1, and 7 is the count printed for gene 2, which invites "7". The answer is 850.
- New case (uses the idea on something the post did not show):
  - A hospital keeps 50,000 chest X-rays of 1,024 by 1,024 pixels, one feature per pixel. How many columns is that, and is the table small n, large p? (1,048,576 columns; yes, about 20 times more columns than rows.) How many columns at 2,048 by 2,048? (Four times as many.)
  - A book library records each member's loans as a list of titles. How do you turn it into a table, is the table sparse, and which similarity should compare two members? (One row per member or loan, one column per title, 1 or a count in each cell; very sparse; Jaccard.)
  - A smart meter records electricity use every 15 minutes for two years. Is that a time series or sequence data, which resolution shows the daily pattern and which the seasons, and can the rows be treated as independent? (Time series; the 15-minute or hourly readings show the day, monthly totals the seasons; no.)
  - A protein is written as a string of 20 kinds of letter, with no times. Is it a time series or sequence data? (Sequence data.)
  - With 10 features each split into 10 parts, how many boxes are there, and at most what share can 1,000 rows fill? (10^10 boxes; at most one in ten million.)

## Blind test result

After the redraw (commit 14f3f80), 96 questions: 25 answered from figures and captions
alone, 70 needed the prose, 1 not answerable (a slip in the question list, not the post).
Seven figures suggested something wrong (temps, dna, placetime, boxes, traits, chance, and
the opening list of forms). Full report: `09-blind-test.md`. All seven were sent back for
fixing.

## Outcome

- Dropped on purpose, and why: not decided; the owner to confirm for each "dropped" row below.
- Moved to another post: none known.
- Still open:
  - Gaps (15): K23 redundant feature not defined; K25 dimensionality reduction not defined; K41 when to binarise; K62 the daily cycle is still in per-second readings; K67 CT not defined; K85 when small n, large p arises; K92 fitted models disagree on new rows; K104 a model has to guess in empty regions; K106 k-nearest neighbours not defined; K113 why distances become alike; K119 dot height means nothing; K128 transaction not defined; K134 store counts where quantities count; K171 genome not defined; K178 why counts are scaled.
  - Dropped (31): K17 fourth feature as colour or size; K24 two genes that rise and fall together; K32 the 5 percent example; K46 relevance needs expertise; K50 Java map analogy; K51 30 billion against 30 million cells; K57 resolution of a map; K66 coarse detail is the usual medical problem; K76 512 by 512 is 262,144 values; K77 doubling resolution gives four times the columns; K79 amount of data decides the methods; K80 n²/2 comparisons; K81 methods for small and for large data; K82 rows against columns is the harder problem; K87 the 9,900 and 100 example; K89 the linear model; K90 the two-patient worked example; K91 two conditions for three unknowns; K93 test-suite analogy; K100 the curse is felt most when n ≪ p; K110 variance 1/12; K111 variance defined; K112 average squared difference 1/6; K114 distances close to √(p/6); K132 per-customer habits; K135 a real shop's table is sparse; K137 corpus; K145 word order left to later subjects; K153 large networks are sparse; K157 latitude and longitude are numeric columns; K190 Test yourself question 4.

## Notes for the redraw

- **chance: the "1 in 64" sum does not hold for the gene table. This is the most serious problem.**
  - The prose says "one time in 2^6 = 64". That holds only if each cell is 1 half the time, and the figure does fill about half of each gene's cells.
  - But the caption says genes are "filled where the gene is highly active", which is the binarised table. The binarise figure and text say a patient has only a few hundred 1s among 20,000 genes, about 1.5 percent.
  - With 1s that rare, an exact match of the pattern yes, no, yes, yes, no, no has a chance of about 3 in a million. Across 20,000 genes that gives about 0.06 matches, not 300.
  - Either state the 50/50 assumption, or separate the example from the binarised gene table.
  - The figure itself is drawn correctly: only G6 matches the disease column.
- **chance: a point from the old version is gone.** This figure replaces the old two-patient weights example. The old point that equally good fits disagree on a new case (K92) is now shown nowhere, and the What to remember bullet changed "disagree" to "fail".
- **temps, panel 1: the label disagrees with the text.** "Sensor noise only" conflicts with the prose ("show mostly the sensor's own small errors") and with the old post, which says the daily cycle still shows when many hours of per-second readings are taken together. "Mostly sensor noise" would match.
- **temps: no vertical scale.** The per-second wiggles span about as much height as the daily wave (y 24 to 70 against 116 to 162), so the drawing suggests the noise is as large as the daily swing.
- **boxes, 1-feature strip: one box is empty.**
  - The seventh box (x 70 to 80) holds no dot, while the label says "about 2 in each" and the aria-label says "every box holding some dots".
  - Move a dot, or say "2 per box on average".
  - The 2-feature grid is correct: exactly 20 shaded boxes, so "80 empty" is right, and every dot sits in a shaded box.
- **bunching: dot height and scale can mislead.**
  - The dots are spread up and down (y 24 to 60 and 112 to 148), but neither the caption nor the text says the height means nothing. The old text did.
  - The two strips use different scales (0 to 1.33 and 0 to 13.57) with only end labels, so the narrow band can be read as "rows are closer together".
  - The printed numbers are correct. I recomputed them from the demo's seeded rows: 2 features give 0.007 and 1.33, and 1,000 features give 12.26 and 13.57.
- **dna, panel 2: bar count, piece length and scaling.**
  - Seven bars are drawn over gene 1 and one over gene 2, but the labels say "850 read" and "7 read". A reader counting bars gets 7 for gene 1, which is gene 2's number.
  - The bars run nearly the full length of the gene, but RNA sequencing reads short pieces.
  - The step from 850 to 0.85 (dividing by 1,000) is drawn with no reason, and the prose does not mention scaling at all.
- **traits, panel 4: unclear label and a shape that disagrees with the wide figure.**
  - "Usual" under the tall, narrow table does not say usual for what: teaching tables, or real data?
  - The marked wide table is about 11 to 1 (114 by 10), while 20,000 by 200 is 100 to 1. The wide figure right after it says "to scale", so the two figures show the same table in different shapes.
- **traits, panel 3 (minor).** In the coarse 4 by 4 image, the cell holding the spot is drawn slightly brighter (opacity 0.52 against 0.45), so a faint trace remains. The prose says that at 4 by 4 the tumour "is gone", but that sentence is about the demo.
- **sparse: the figure's shop is not the text's shop.** The caption no longer says "drawn small to fit". The figure shows a 20-item shop with 29 of 200 cells filled (about 15 percent). The prose describes a 60-item shop (about 5 percent) and a supermarket (0.1 percent).
- **placetime, top panel: the note does not carry the point.** "Calls near one tower" introduces a tower that the text never mentions. The panel shows calls bunching in place. The point in the text, that nearby rows are alike in their values, is carried only by the aria-label. The two lone dots are not explained.
- **placetime, bottom panel.**
  - "Each value follows from the last" can be read as "is worked out from the last". The text means each value depends on, and tends to be close to, the one before.
  - The first four values (28, 36, 47, 51) are the old post's 2025 Q1 to Q4 figures, now labelled from 2024 Q1. This is harmless.
- **basket: the customer is lost and "transaction" is never explained.** The table has no customer column, so the customer letters A and B in the top panel go nowhere, and the old point about one customer's habits is lost. "T1" to "T4" and the word "transaction" (also in the sparse caption) are never explained in the new version.
- **basket, the sentence below it.** "Libraries store a sparse table much like the top panel" does not say which libraries (it means software libraries), and on this site it can be read as the Library section. The top panel is labelled as till records, not as a way of storing a table.
- **Text, not figures: the reason for distances becoming alike does not explain it.** The new sentence is "Each feature adds one more squared difference to every distance, so with many features all distances grow alike". Adding terms makes every distance larger. The old post's reason was that a sum of many random terms varies little compared with its size.
- **Text, not figures: terms used without explanation.** Redundant feature, dimensionality reduction, CT, k-nearest neighbours, transaction, pivot and genome are now used but not explained.
- **Checked and correct:**
  - terms counts (D3 and D4 identical)
  - network link table (symmetric, totals 3, 2, 2, 1)
  - dna base pairs (all 18 correct)
  - sparse count (29 of 200, two to four per row)
  - binarise cut-off (the four values above 4 become 1)
  - wide strip (100 to 1, to scale)
  - placetime profit line (plotted to one linear scale)

## Things I was unsure of

- **How to split "gap" from "dropped".** I marked a row "gap" when the new version uses a term it no longer explains, or when the missing point is a condition or a reason. I marked "dropped" for missing examples, numbers, analogies and asides the new version reads well without. The owner may want some dropped rows treated as gaps, for example K91 (two conditions for three unknowns) and K153 (large networks are sparse).
- **Whether the chance figure carries K88 and K94.** It shows one chance gene fitting all training rows and failing on a new one, which is a different mechanism from the old many-weight-sets example. I counted it as carrying "fits exactly" and "fails on new rows", but not "fitted models disagree" (K92).
- **Figures that show a point without labelling it.** An example is the binarise figure turning both 7.4 and 4.6 into 1 (K40). I marked these "words only".
- **K49.** The sentence links sparse storage to the basket top panel, but the panel is labelled as till records, so I counted the point as words only.
- **Prose that describes a demo state.** An example is "At 8 by 8 it is averaged into the tissue around it". I counted these as prose, since the sentence states the fact itself. The noisy-image case rests on the demo alone.
- **K108.** I marked the distance formula "carried" because the template lists a formula as a carrier.
- **Overlapping rows.** The What to remember and Test yourself rows repeat earlier rows. I kept them so the changes to those two lists can be checked, and marked each What to remember row with the rows it summarises.
- **No rendering.** I read the figures from their SVG source only and did not render the page. Anything about how a figure looks on screen (overlaps, contrast, size on a phone) is not covered.
