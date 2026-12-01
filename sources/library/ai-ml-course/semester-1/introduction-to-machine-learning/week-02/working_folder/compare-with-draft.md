> Slide numbers in this file follow lecturer A's deck (`week-01-draft/working_folder/slides.md`). Lecturer B's numbering, used in `transcript.md` and `slides.md`, is mapped in the last table of week 1's `slides.md`.

## Summary

- **Topics:** 36 content topics. 12 are fully covered by the posts, 16 partly, and 8 are new to the notes.
- **Questions:** 36 student questions. 25 kept, 11 left out (8 of those are logistics).
- **Deck:** B finished A's M1 deck (slides 38 to 59, in A's order) by 01:24. B then opened a second deck about data, probably M2 "Machine learning Workflow". About 40 minutes of it were taught, and none of it is in `slides.md`. **The owner needs to supply this deck.** B promised to share it.

Three most important gaps:

1. **The data module (01:24 to 02:05) is missing entirely.** It covers:
   - IID: B's definition is wrong. B says "independent" means the features are uncorrelated; it means the rows are independent of each other.
   - Types of attribute: nominal, ordinal, interval, ratio, discrete and continuous.
   - Symmetric and asymmetric binary attributes: B's answer here confused the class.
   - Four traits of real-world data: high dimensionality, sparsity, resolution, and far more columns than rows.
   - Types of data set: record, transaction, document, graph, time series, sequence.
2. **Accuracy can mislead when classes are unequal in size.** B's example is 45 cats and 5 dogs: a model that calls everything a cat scores 90 percent. B's own fraud rate of 1 in 50,000 makes it sharper. Also missing from the posts: the words "overfitting" and "eager learner".
3. **Choosing batch, mini-batch or online learning for a real problem.** B ran a quiz on this and the students asked strong questions (Q13 to Q16): what "changing data" means, why every approach starts from historical data, and whether a new fraud class can appear. Post 7 lacks all of it. B also uses "mini-batch" in a different sense from post 7.

B contradicts the posts in several places:
- B explains semi-supervised learning as plain k-NN, which conflicts with post 5's reading of the same slide.
- B says semi-supervised learning is "not classification".
- B says boosting and bagging are reinforcement learning.
- B says unsupervised and reinforcement learning involve "no training".
- B says PCA is not in the course, while post 5 promises a PCA post later.

---

# Lecture B, week 2 (2026-10-31): gap analysis against the week 1 posts

Source: `lecture-b/week-02/merged.txt` (2 hours 7 minutes). Posts compared: `week-01/01` to `08` and `index.md`. A's slides: `working_folder/slides.md` (deck "M1: Introduction", 60 slides).

Where B stands. B's week 1 ended inside unsupervised learning. In week 2, B finished the M1 deck (A's slides 38 to 59, in A's order) in the first 1 hour 24 minutes. B then opened a second deck about data, most likely module M2, "Machine learning Workflow", on A's course plan (slide 4), and taught about 40 minutes of it. Nothing in that second deck is in `slides.md`, so the owner will need it. B promised to share it at the end of the class.

Names: every person named in the transcript is left out of this report. That includes students, staff, public figures, textbook authors and the made-up people on B's slides.

## 1. B's lecture in order

### What the recap says B covered in week 1

At 00:01:13 B asked what the class remembered. A student and then B summarised week 1:

- what machine learning is, when and where it is used, and its types (supervised, unsupervised, reinforcement);
- supervised learning in detail. The class label comes from the problem being solved. Predicting a class label is classification; predicting a real value is regression. Applications of supervised learning;
- the start of unsupervised learning. There is no label. Clustering aims for a small distance inside a cluster and a large distance between clusters. A person must inspect and name the clusters, and two clusters may need merging. Hard and soft clustering; customer segmentation; association rules; how many groups to make.

B also says the brain regions example was probably given "in our last class". The reinforcement learning examples (a rat in a wheel, a girl sorting buttons by colour and shape) and the self-driving car were also given in week 1. A quick check of B's week 1 transcript agrees. It ends with questions on hard and soft clustering and on how clustering is evaluated (sum of squared errors). It has no batch, mini-batch, online, instance-based, workflow or car price material.

### The stretches

**00:00:18 to 00:01:13. Greetings.** Logistics. Leave out.

**00:01:13 to 00:02:59. Recap of supervised learning.** As above. Slide 33 (classification applications) appears to be on screen.

**00:02:59 to 00:06:38. Recap of clustering, then hard and soft clustering.**
- Clustering puts similar points together: small intra-cluster distance, large inter-cluster distance. B shows it in two dimensions, in "Euclidean space" (slide 39). Each time, B says "distance or density", which is backwards for density (see section 5).
- Without labels, a person must monitor the clusters and name them. Sometimes two clusters should be merged into one.
- In hard clustering, each point is in exactly one cluster. In soft clustering, a point can belong to two clusters. B's example is a famous cricketer who later entered politics: he belongs both to a sports cluster and to a politics cluster.
- Soft clustering mostly uses probability models, for example Gaussian mixture models. Each point gets a value from 0 to 1 per cluster. A threshold on that value can turn the result back into hard clustering.
- What comes next: the course has only one session on unsupervised learning. It uses hard clustering methods and will not cover soft clustering.

**00:06:38 to 00:12:57. Questions on hard and soft clustering, and on the number of clusters.** (Questions 1 to 4 in section 4.)
- Hard clustering methods named: k-means, DBSCAN, hierarchical clustering.
- B's brain example. Splitting the brain into left and right halves is hard clustering. Grouping the sensory regions, which lie across both halves, needs overlap. The data is the same; a different question needs a different method.
- The number of clusters K. B says every clustering, hard or soft, starts from a chosen K, and choosing K is hard. Example: at a high level the brain has five regions (the frontal, parietal, temporal and occipital lobes, and the cerebellum), and each has sub-regions. Ask for six clusters and one lobe may come out split in two. After inspection you merge it back and keep five. In supervised learning, the number of classes comes from the label column. In clustering, it must come from the problem.

**00:12:57 to 00:19:19. Unsupervised examples, applications and methods.** Slides 38, 30 (the market segmentation table), 40 and 41.
- Customer segmentation and association rule mining. People who buy bananas also buy milk; people who buy milk and bread buy cheese; young couples who buy diapers on Friday evenings also buy wine.
- How many groups to make (slide 30 offers "two groups, three groups, four groups"). There is no right number; it depends on the level at which you want to see the data. Unsupervised learning always needs investigation afterwards.
- Market segmentation from family income, visits a month and average spend a month. Making one of those columns the label would turn the problem supervised. Here none of them is a label.
- Applications (slide 40):
  - personalised recommendation from likes and dislikes;
  - targeted marketing. Knowing the segments tells a shop how much stock to hold, and why the wine aisle sits next to the diapers;
  - spam filtering, which B calls debatable. With labels it is supervised. Without labels, you cluster the mail into two groups, inspect them, and name one "spam";
  - content management, with Google News as the example: nested blocks, each opening into sub-sections;
  - campaigning.
- Methods: k-means, DBSCAN, spectral clustering, hierarchical clustering, expectation maximisation. Slide 41 lists only k-means, hierarchical and EM; DBSCAN and spectral are B's additions. B says the course will cover a few.

**00:19:19 to 00:25:23. Spam, supervised and unsupervised, drawn by hand.** (Questions 5 to 7.) B draws both pipelines with a pen.
- Supervised: an email repository as a table, with emails as rows, features as columns, and a spam yes/no label column. A model learns from it. A new email goes through the learned model and gets a label. The label decides whether the email stays in the inbox or goes to the spam folder.
- Unsupervised: the same feature table with no label. Cluster 50 emails; suppose they come out as 30 and 20. Inspect each cluster. If most mails in one cluster are spam, call it the spam cluster.
- A student remarked in chat that Gmail's filter is sometimes bad. B: spammers are clever and change tactics before the model relearns, but the model "eventually" catches up. B previews batch, mini-batch and online learning for later in the class. A model cannot learn without sample emails.

**00:25:23 to 00:26:24. Dimensionality reduction (slide 41).** Real data has very many dimensions. For example, there are about 22,000 genes per person, so a study of 500 people has 22,000 columns. The number of dimensions must be reduced, carefully and not at random. PCA and t-SNE (heard as "DNS") help reduce dimensions and visualise the result, to judge whether the reduction makes sense. What comes next: B says PCA is not taught in this course.

**00:26:24 to 00:28:56. The unsupervised workflow and its test phase (slide 42).** Images of cats and dogs cannot be used as they are, so features are extracted from them. B and students list possible features: colour, face dimensions, distance from nose to eyes, eye colour, height, nose shape, ear shape, weight, tail length. A clustering algorithm gives two clusters. A person sees that one is mostly cats and names it the cat cluster. Unsupervised learning also has a test phase: a new image is assigned to a cluster by centroid-based measures. "Centroid is simply center of the cluster." How to calculate it is left for later.

**00:28:56 to 00:34:39. Reinforcement learning (slides 43 to 45).** (Questions 8 to 10.)
- B first says reinforcement learning "is done on label data" with "some ground truth". B then says it learns by trial and error and not from labelled data (see section 5).
- It learns by trial and error, the way babies do: fail, then try again. It is like the lab rat that got a treat for doing the right job. Good actions earn appreciation; bad ones earn a penalty.
- Terms: agent, environment, action, reward, maximising the reward. B does not mention state or policy.
- Self-driving car. The car is the agent, the road is the environment, and the action is following the signals (go on green, stop on red). Following them earns, say, 20 points; breaking them costs 100. The goal is to maximise total reward.
- Slide 45 (the dog). A student names the dog as the agent, the bone as the reward, and withholding the bone as the penalty. The goal is more bones.
- What comes next: a full session on reinforcement learning later, including how rewards are given.

**00:34:39 to 00:37:41. The robot, the summary tree and the comparison table (slides 46 to 48).**
- Robot between fire and water: reaching the fire costs 50 points; reaching the water earns 50 or 100.
- Summary tree (slide 47). Regression is for a continuous target, classification for a category. Clustering aims for low intra-cluster and high inter-cluster distance. Association mining is used for market basket analysis, and B names the Apriori and FP-growth algorithms. What comes next: association rule mining is not part of the course. Semi-supervised learning is not taught in depth either, but one example follows today.
- Comparison table (slide 48). B reads the "Training" row as "there is no training for unsupervised and reinforcement". B says training is needed only for supervised learning (see section 5).

**00:37:41 to 00:47:50. Semi-supervised learning (slide 49).** (Questions 11 and 12.)
- Labels are costly. B's main example is brain MRI. The scanner takes thin slices in three views (sagittal, coronal, axial). Thinner slices show the start, depth, width and end of a tumour better. At 100 slices per view, one patient gives 300 images. About two years ago an expert charged \$20 to label one patient's data.
- A radiology centre may have labelled data from two years ago and 3,000 unlabelled patients since. Throwing the new data away is wrong, especially for conditions such as ADHD or stress. Semi-supervised learning uses the old labelled data and the new unlabelled data together.
- B's method: keep everything and wait. When a point needs a class, look at its 3 nearest neighbours. Two are squares, so the point is a square. The model is "not relearning". B says it is called semi-supervised because some, not all, of the label information is used. This contradicts post 5's reading of the same slide (see section 5).
- Google Photos. You tag a person in one or two photos, and the service tags that person in the rest by matching face features to the labelled ones.

**00:47:50 to 01:02:27. Batch, mini-batch and online learning (slides 50 and 51).** (Questions 13 to 16.)
- Batch learning uses all the training data. This comes after the data is cut into training and test sets; testing is set aside for now. Batch learning is computationally heavy. A model is never at its best on the first try, so its parameters must be tuned, "like tuning a radio" to find the station. With all the data (say 50 GB), every small change means retraining on everything. So batch training is done offline. When the model performs well, it is launched into production and does no more learning; it only labels new data. It does not suit live streaming data such as stock prices.
- Mini-batch learning, in B's sense: collect the data of a period (a day, a week, a fortnight) as one batch and apply it to the learned model. "Mini batch is simply periodic, online is incremental."
- Online learning: each data point is fed to the model as it arrives. In both mini-batch and online learning, the parameters must be updated as new patterns appear.
- B's quiz, answered with the students:
  - stock price prediction: online;
  - spam: batch or mini-batch. B picks mini-batch, given the chat remark about Gmail;
  - a streaming service like Netflix: online;
  - fraud detection: mini-batch at least. B first says online is too much, then later argues for online;
  - recommendations: batch or mini-batch for films and books, mini-batch or online for stock recommendations.
- Every approach starts with a first model trained on historical data.
- B on fraud. Each company's fraud detection is tailored to that company. In credit cards there may be one fraud in 50,000 transactions. For software and network security firms, one red flag is enough to check the model, and a false positive is acceptable. So online learning makes sense there.
- B twice says mini-batches hold no more than about 32 samples, citing a paper read recently (see section 5). B admits to never having used mini-batch or online learning in practice.
- Any of these problems can fit any of the three approaches. The choice depends on what is being solved, the data available, and the cost.

**01:02:27 to 01:08:26. Instance-based and model-based learning (slide 52).** (Questions 17 to 19.)
- Instance-based learning: store the data in memory and train nothing. To classify a new point, use the most related stored points. B says this is "same as semi-supervised learning I just explained". Example: k-nearest neighbours with k = 3 finds triangle, triangle, square, and the majority vote gives triangle. No tuning or generalisation is involved. Also called lazy learning.
- Model-based learning, also called eager learning: find the patterns, build a predictive model, tune its parameters, then apply it to unseen data. Examples: decision tree, SVM, regression, neural networks. The dotted line on the slide is a decision boundary: one side is triangle, the other square. A new point is classified by the side it falls on, without looking at neighbours.
- A boundary that follows the training points too precisely is overfitting. It has learned this data set too closely and will fail on new data.
- The boundary is an equation, which training finds.
- What comes next: how to find the separating line or plane comes in "the 9th session or 10th session".

**01:08:26 to 01:16:54. Tools (slides 53 and 54), then labs.** scikit-learn, PyTorch (Facebook), TensorFlow (Google), and Weka, which B advises against as plug-and-play. The rest is logistics (questions 20 to 25):
- hands-on work happens in webinars, not in class;
- recorded labs with code (up to XGBoost) are on a lab portal;
- a separate cloud lab gives each student 20 hours with libraries installed;
- the course textbook (T1 on A's slide 5) plus each deck's references are enough reading.

What comes next: linear regression "very quickly".

**01:16:54 to 01:21:00. Accuracy against interpretability (slide 55).**
- No model suits every problem. The most effort goes into deciding what you want from the data, because the question you ask decides the model.
- The chart is not scientific: "take this animation with pinch of salt".
- Accuracy can mislead. Take 50 animals, 45 cats and 5 dogs. A model that calls all 50 cats is right 45 times. That is 90 percent accuracy, yet the model predicts nothing. (Students first said 95 percent.)
- Interpretability is how easily the model and its results can be explained. Lasso and regression models are easy to explain; neural networks and deep learning are black boxes. With a black box you cannot tell whether a high accuracy hides overfitting, so you cannot use it with confidence.
- What comes next: the accuracy axis could be replaced by precision, recall or F1 score, "some other measures that we are going to learn".

**01:21:00 to 01:24:20. Workflow and car price (slides 56 to 59).**
- B skims the workflow:
  1. Should machine learning be used? Is there a pattern; can it be solved analytically; is it a simple filtering problem?
  2. Capture the data.
  3. Organise and pre-process it ("making data ready").
  4. Choose a model by interpretability and performance.
  5. Optimise, including generalisation and parameter tuning.
  6. Analyse performance. If it is poor, go back to step 3 (clean the data more) or step 5 (optimise again).
- Car price from mileage: supervised regression. Keep mileage and price and drop the other columns. B calls it a toy example and says "don't go deeper". Cut the data into training and test samples, analyse, apply the model, optimise, generalise. B does not explain the H0 and Error L1 table.
- What comes next: "next at least two sessions" on regression, parameter initialisation and optimisation.
- Slide 59 is shown as the references.

**01:24:20 to 01:24:47. Break or not.** Logistics. The class skips the break.

**01:24:47 to 01:27:53. New deck: what the module covers, and three parts of any ML problem.**
- Agenda: the role of data, pre-processing or data wrangling, and understanding skewness of data. Model training and performance verification come in later modules. The material follows chapters 1 and 2 of the course textbook.
- Every ML problem has three parts:
  - data, the input;
  - training. B says "Training, hyperparameter tuning, parameter optimization, all means one and the same" (see section 5);
  - testing and validation, which alone give confidence that the chosen model is right.

  After evaluation the model is deployed, and it can be retrained.
- The general process starts with understanding the domain, prior knowledge and the goals. Data pre-processing and the steps already discussed follow.

**01:27:53 to 01:31:05. IID data.** "Data is gold." Models expect data to be IID, independent and identically distributed.
- B's "independent": the features of a data point are not related to or correlated with each other. Example: gene expression for lung cancer, with patients as rows and genes as columns. If genes 1 and 4 rise and fall together across all patients, they carry the same signal. To study how the gene signature varies, you keep one and drop the other. For a study of co-expression, you would keep both. This definition is wrong (see section 5).
- B's "identically distributed": all data points come from the same distribution (Gaussian, Poisson or another), so they are on a common scale.
- People usually skip this step. They run library models one after another and get poor accuracy and precision. The models are fine; the data is not ready.

**01:31:05 to 01:35:49. Kinds of data.** B asks the class, then lists each kind with examples:
- text: documents, handwritten documents, research articles, clinical notes, social media posts;
- images and other visual data: MRI, PET, X-ray, satellite images, photos;
- audio: recordings, heartbeat, music, environmental noise;
- video: films, endoscopies, sports replays, interviews;
- temporal data: from LiDAR sensors, stock prices, any data with a time variable;
- genomic or sequence data: DNA and RNA sequencing, gene expression, protein structures;
- graph or network data: friends-of-friends recommendations, protein interactions, social networks, gene interactions, citation networks;
- spatial data: point clouds, 3D scans, molecular structures;
- structured data: rows and columns.

What comes next: this course mostly uses structured data. Other courses, mostly electives, cover the rest: NLP, information retrieval, video and audio analytics, computer vision.

**01:35:49 to 01:39:00. Words for rows and columns.** The example table has transaction ID, refund, marital status, taxable income, and whether the person cheated. It is a classic textbook table.
- Columns: attributes, features, dimensions, measurements, variables, parameters.
- Rows: samples, records, observations, tuples, entities, objects, data points. B's own habit is samples for patients, records for transactions, observations for climate data, tuples in a Python notebook, and data points on a plot. Authors differ, but all of these mean rows.
- An attribute is a property or characteristic of an object. The object is the entity being studied.

**01:39:00 to 01:41:58. Types of attribute.** B goes quickly because the statistics course covered this.
- Categorical: nominal (categories with no order) and ordinal (an order you can write with greater-than: small, medium, large; good, better, best).
- Quantitative: discrete (countable values: a dozen apples, tickets sold per day, medals won) and continuous (real numbers: temperature, weight, height).
- Quantitative values are also either interval or ratio.
  - Interval has no true zero, so ratios mean nothing. The 15th of a month is not half the 30th. An IQ of 140 is not twice as intelligent as 70. 0 degrees Celsius is not "no temperature".
  - Ratio has a true zero. 50 rupees is half of 100, and 0 rupees is no money. Kelvin has an absolute zero, at about minus 273 degrees Celsius.

**01:41:58 to 01:51:40. Four characteristics of real-world data.** (Questions 26 to 31.) B's claim: real-world data is high-dimensional, sparse, high-resolution and imbalanced in size.
- Dimensionality. Example: 200 patients by 200,000 genes, later corrected to 20,000. You can visualise three dimensions, perhaps four, and no more. A model also struggles to learn from so many features. Removing redundant features helps "bring IID".
- Sparsity. In a lung tumour, at most 50 to 500 of 20,000 genes are highly expressed. Binarise the matrix (1 where a gene is expressed) and it is mostly zeros. The wanted information is in the ones, and it is scarce. It must not be thrown away; the model must capture it. Second example: a corner shop has 60 or 70 items, and a purchase holds 2 to 4 of them, so a transaction-by-item matrix is mostly zeros. B then widens the word to mean little relevant information among much irrelevant information.
- Resolution. High-resolution images give a stronger signal than low-resolution ones, so real studies need high resolution: proper CT or PET images rather than blurry X-rays, and no noise.
- Size. There are far fewer rows than columns: the "small n, large p" problem, which B equates with the curse of dimensionality.
- Takeaway: check every data set for these four properties, and choose the processing and models to suit.

**01:51:40 to 01:56:28. Relational data, and symmetric and asymmetric binary attributes.** (Question 32.)
- Relational or object data, as in the entity-relationship models of the database course. Example: bank customers with these columns:
  - service rating (discrete);
  - credit score (continuous);
  - is priority customer, and is multiple account holder (binary);
  - credit card type (ordinal).
- In a symmetric binary attribute, the two values only separate two groups and neither matters more, for example 0 for female and 1 for male. In an asymmetric binary attribute, one value matters more; for example, being a priority customer matters more to the bank. B mixes the two words up in speech. Under questioning, B calls the priority flag ordinal as well as asymmetric binary (see sections 4 and 5).

**01:56:28 to 01:58:31. Transaction data.** Purchase records of three made-up customers are rearranged into one row per transaction and one column per item (pen, paper, medicine, milk, bread and so on). A cell holds 1 where the item was bought. Then a model can find patterns and associations. "Binarization is allowing me to convert the unstructured data to structured data."

**01:58:31 to 01:59:32. Document data.** A corpus of three documents. Each word, called a token, becomes a feature. Each cell holds how many times the term appears in that document, so the text becomes a structured matrix. What comes next: the NLP and information retrieval courses.

**01:59:32 to 02:01:34. Web and social network data.** Four made-up people are described by industry experience, networking ability and analytics, and a network is built from these features. In the result, one person is linked to everyone (an extrovert) and another to only one person. The features to extract must be defined first.

**02:01:34 to 02:02:36. Spatial data and time series.** Data with latitude and longitude is spatial; with time added, it is spatio-temporal. Data with a time variable (time, date, year) is time series data, for example a credit score over time or profit month by month.

**02:02:36 to 02:05:31. Sequence data.** (Questions 33 and 34.) DNA is a sequence of four bases, A, T, C and G; A pairs with T and C with G. The raw sequence with its expression peaks is unstructured. Tools find where each gene starts and ends (genes such as BRCA1, KRAS, EGFR). They turn each gene's signal into one expression value (0.85, 0.007 and so on), which gives a patients-by-genes table.

**02:05:31 to 02:07:45. Close.** A case study slide is next: "We'll start from this case study in our next class." The deck will be shared. There is no class next week (Diwali), and B will ask staff for lab access. A student says the maths course runs on Sundays, after this one, which is why symmetric and asymmetric binary had not been taught yet. All of this is logistics, apart from the case study.

### What B says comes next, collected

- Soft clustering is not in the course. Unsupervised learning gets one session, on hard clustering methods (00:06:07).
- A full session on reinforcement learning, including how rewards are given (00:32:42).
- Association rule mining (Apriori, FP-growth) is not in the course (00:35:39). Semi-supervised learning is not taught in depth (00:36:40).
- PCA and dimensionality reduction are not taught in this course (00:25:23).
- How a separating line or plane is learned: "the 9th session or 10th session" (01:06:19).
- Precision, recall and F1 come later (01:21:00).
- Linear regression comes very soon, and the next two sessions are on regression, parameter initialisation and optimisation (01:16:41, 01:23:19).
- Model training and performance verification come in later modules (01:24:47).
- The next class starts with the M2 case study (02:05:31).
- From week 1: clustering is evaluated by sum of squared errors in session 15 or 16.

## 2. Coverage by the current posts

Thirty-six content topics: 12 fully covered, 16 partly covered, 8 not covered and new to the notes.

### Covered fully

1. **Classification against regression (recap).** Post 4, "Classification: y is a category" and "Regression: y is a number". Nothing missing.
2. **Aim of clustering: small intra-cluster, large inter-cluster distance.** Post 5, "What makes a good clustering", with a figure. Nothing missing.
7. **Making a feature the label turns the problem supervised.** Post 3, aside "The same table, with labels added". Nothing missing.
10. **Spammers change tactics and the model relearns.** Post 2, "Keeping up when spam changes". Nothing missing. This is the natural bridge to online learning in post 7 (see question 6).
13. **Unsupervised workflow, feature extraction, test phase, centroid.** Post 5, "A test phase in unsupervised learning". The post goes further, with the centroid as an average and a worked distance. B's list of cat and dog features (ear shape, tail length, nose-to-eye distance) could make "feature extraction" more concrete. Nothing is missing.
14. **Reinforcement learning basics.** Post 6 covers agent, environment, action, reward, total reward, the robot and the fire, and the robotic dog, and goes much further. B's self-driving car with +20 and -100 would work as a second example, framed as a car driving itself and being scored (post 6's aside on driving).
19. **Online learning.** Post 7, "All at once, in pieces, or one at a time". Nothing missing.
23. **Tools.** Post 7, "Tools". B's advice to skip Weka is an opinion. The post's reason for listing Weka (it runs on the JVM) suits this reader.
24. **Accuracy against interpretability chart.** Post 7, "Easy to read, or accurate", including the warning that the chart is an opinion, not a measurement.
26. **The workflow.** Post 7, "The seven steps" and "Deciding whether to use machine learning". B adds "is it a simple filtering problem" as a reason not to use machine learning. Posts 2 and 7 already cover this as "can I solve it analytically".
27. **Car price case.** Post 7 covers it in far more depth than B, who skipped the table.
30. **The data matters more than the model.** Post 2, "Why the data matters more than the model". B's point, that people keep swapping models when the data is at fault, is already there.

### Covered partly

3. **Clusters must be inspected, named, and sometimes merged.** Post 5 says a person names the groups and decides whether they mean anything. Missing: merging clusters after inspection. B's brain example shows it well: ask for six clusters, find one region split in two, merge back to five.
5. **Choosing the number of clusters.** Post 5 says that in many methods the person running them chooses the number, and nothing shows which choice was right. Missing: the right K depends on the level of detail wanted, such as five brain lobes or their sub-regions, or two, three or four customer groups. Question 4 adds a correction (see section 4).
6. **Segmentation and association rules.** Post 5, "Association", covers this well. Missing: the names Apriori and FP-growth (B says they are not in the course), and the diapers-and-wine story, which B uses to explain why shops place aisles by association.
8. **Unsupervised applications.** Post 5 lists them in one line. Missing: how targeted marketing uses segments (stock levels, aisle placement), and Google News as grouping stories into nested topics.
9. **Spam filtering, supervised and unsupervised.** Posts 2 and 5 cover both. Missing: B's step-by-step unsupervised version (cluster 50 mails, get 30 and 20, inspect, name the spam cluster). Question 5 fits here.
11. **Clustering methods.** Post 5 names k-means, hierarchical and EM. Missing: DBSCAN and spectral clustering, which B adds. Only the names are needed.
12. **Dimensionality reduction.** Post 5 covers it well (PCA, t-SNE, reasons). Missing: the gene expression example, where the columns run into tens of thousands. Conflict: post 5 promises a PCA post later, but B says PCA is not taught in the course (section 5).
15. **Summary tree and comparison table.** Post 3, "The three kinds side by side". Missing: slide 47's two semi-supervised rows (text classification, lane-finding on GPS data). They answer question 12 directly: semi-supervised learning can serve classification or clustering.
16. **Semi-supervised learning.** Posts 3 and 5 cover the cost of labels, the photo library, and a correct method. Missing: B's motivating case, a store of old labelled data plus a stream of new unlabelled data (MRI, \$20 per patient, 300 images per patient, 3,000 new patients). It explains why labelled and unlabelled data sit side by side in practice, and it leads into question 11. B's own method conflicts with post 5 (section 5).
17. **Batch learning.** Post 7 covers it. Missing: B's point that tuning multiplies the cost, because every change of setting means retraining on all the data. That is why batch training is done offline and the launched model stops learning. The radio-tuning image is B's.
18. **Mini-batch learning.** Post 7 covers mini-batches in the training sense: pieces of the data within one pass. B means something else: retraining or updating periodically on the data gathered since the last update ("periodic, online is incremental"). Post 7's table touches this ("Train again, or carry on with new pieces") but does not say that the term is used both ways. See section 5.
20. **Choosing batch, mini-batch or online for a real problem.** Post 7's table has a "Suits" row (prices, fraud patterns). Missing:
    - B's quiz (stock prices, spam, streaming, fraud, recommendations), which would make a good "Test yourself" set;
    - that every approach starts from a model trained on historical data;
    - that the features stay fixed while the patterns change. The usual name for this is concept drift, which B does not use;
    - that the choice depends on how fast labelled data arrives and how much retraining costs.

    Questions 13 to 16 belong here.
21. **Instance-based against model-based, k-NN, decision boundary.** Post 7 covers all of it in more depth, with a cost table and a four-way table. Missing: the term "eager learner" for model-based methods (post 7 names only "lazy"), and B's list of model-based examples (decision tree, SVM, regression, neural networks).
22. **Overfitting.** Post 4's aside "Getting all eleven right" and post 7's test question 6 describe the idea as memorising, but the word "overfitting" appears nowhere in the posts. Missing: the name, and B's picture of a boundary that wiggles round every training point. Questions 18 and 19 fit here.
28. **Three parts of any ML problem: data, training, testing and validation; deployment and retraining.** Post 7's workflow covers the substance. Missing: the word "validation" and what it means. B treats testing and validation as one thing. In practice a validation set is used to choose settings, and the test set is kept for the end. Post 7 warns against tuning on the test set but never names a validation set.
32. **Words for rows and columns.** Post 1, "Samples and features", gives sample, feature, attribute and predictor, and the record and field analogy. Missing: dimension, measurement and variable for columns; observation, tuple, entity, object and data point for rows; and "an attribute is a property of an object". B's use of "parameter" for a column clashes with the posts, where a parameter is a number the model learns (section 5).

### Not covered: new to the notes (beyond A's week 1)

4. **Hard and soft clustering.** Not in any post. Hard clustering gives each point one cluster. Soft clustering gives each point a degree of membership in every cluster, as numbers from 0 to 1 that add up to 1. In a Gaussian mixture model, that number is the probability that the point came from each cluster. Taking the largest value, or applying a threshold, turns soft into hard. B's cricketer-politician and brain examples show when overlap is wanted. B says soft clustering is not in the course, so a short section in post 5 is enough. Questions 1, 2 and 4 belong here.
25. **Accuracy misleads when classes are unequal in size.** Not in posts 7 or 8. Post 8 defines accuracy and discusses its limits on a small test set. Post 4 notes that different mistakes matter differently. Neither shows the trap. What is needed is B's 45 cats and 5 dogs, where calling everything a cat scores 90 percent while finding no dogs. B's own fraud figure makes it sharper: at one fraud in 50,000 transactions, a model that never says "fraud" is 99.998 percent accurate. This leads naturally to the confusion matrix in post 8, and to precision and recall later.
29. **IID data.** Not in any post. A's slide 3 lists it as a focus of the course, and the week 1 topic map deferred it. The correct version: the rows are independent of each other (one sample does not influence another), and all rows, training and test alike, come from the same distribution. Examples that break it: consecutive stock prices, many rows from one patient, test data from a different hospital than the training data. B's version (independent features) is wrong and must not be copied (section 5).
31. **Kinds of data.** Not in any post. B's list (text, image, audio, video, temporal, sequence, graph, spatial, structured) with examples. B adds that this course works mostly on structured data, which matches A's slide 3.
33. **Types of attribute.** Not in any post. Nominal, ordinal, interval and ratio; discrete and continuous; with B's examples (shirt size, day of the month, IQ, Celsius against Kelvin, rupees). The posts touch the idea twice: post 4 says class numbers are not amounts, and post 5 says a zip code is digits, not an amount. Both places can link here. The owner has met this in statistics, so a short refresher suits the reader profile.
34. **Symmetric and asymmetric binary attributes.** Not in any post. The correct version: a binary attribute is asymmetric when only one value, usually the 1 (presence), carries information. Two records that both have a 0 should not count as alike for that reason. For example, two shopping baskets that both lack caviar are not similar because of it. In a symmetric attribute, both values carry equal information. B's version, "one value is more important", leans towards order, and it confused the class (question 32).
35. **Characteristics of real-world data.** Not in any post; post 5 mentions only a table of 55 features. Dimensionality, sparsity, resolution, and far more columns than rows, with B's gene and shopping examples. Questions 26 to 31 belong here. Several of B's definitions need tightening (section 5).
36. **Types of data set, and making unstructured data structured.** Not in any post, except post 5's basket table, which is written as lists of items. The types: record (relational) data; transaction data as a 0/1 item matrix; document data as a document-term count matrix; graph data; spatial, spatio-temporal and time series data; sequence data. B's thread is that each type is turned into a table of rows and columns before a model can use it. Questions 33 and 34 belong here.

## 3. In the posts but not reached by B in weeks 1 and 2

B has now shown every slide of the M1 deck. What B has not reached is the material A explained beyond the slides, and what the writers added. This is judged from this lecture, its recap, and a quick search of B's week 1 text. The week 1 report should confirm the week 1 items.

- **Post 1.** "When there is no data": simulators, statistical generation and GANs. There is no sign of simulators in B's weeks 1 and 2. Task, performance and experience appear to be in B's week 1.
- **Post 4.** The threshold classifier on tumour size, its demo, "why two mistakes is the minimum", weighted sums, binary against multi-class, and the note on logistic regression. B's week 2 recap mentions only classification and regression. The week 1 report should check whether B walked through slides 31 and 32. B's week 2 does touch decision boundaries as equations (question 19).
- **Post 5.**
  - The Euclidean distance formula and its worked example. B only says "Euclidean space".
  - The cautions about units and zip codes, and the direction and causation cautions on association rules.
  - The centroid as an average.
  - The three-step semi-supervised method: cluster, pass on labels, train. B gave a different method for semi-supervised learning and said it would not be taught in depth.
- **Post 6.**
  - State and policy.
  - The six-step loop with the policy update. Slide 46 shows the steps, but B did not read them.
  - The four-round worked example.
  - Exploration and exploitation; delayed reward and credit assignment.
  - Self-play and simulators.
  - The reward written by a person, and the boat-race example.

  B says a full session on reinforcement learning comes later.
- **Post 7.**
  - The pass (epoch), and memory and more corrections as the reasons for mini-batches.
  - The cross-validation aside, and watching and rolling back online models.
  - The cost table and the four-way table for instance-based and model-based learning.
  - The choice of k (k = 1, a large k, an odd k).
  - Hypothesis H0, absolute (L1) error, the objective function, and the median demo.
  - The 70 to 30 split and generalisation in detail.
  - "Where the maths comes in" and "Whether the list of models is fixed".

  B says regression, parameter initialisation and optimisation take the next two sessions, which is where H0, error and optimisation will come.
- **Post 8.** The whole lab: the zoo data, the decision tree, stratified splitting, the confusion matrix, and the notebook's errors. B runs no lab in class; hands-on work is in webinars and on the lab portal.

The index's "Coming in later weeks" list (linear models, decision trees, instance-based learning, SVMs, Bayesian learning, ensembles, unsupervised learning, evaluation) matches B's plan and A's slide 4. The one exception is PCA, which B says is not in the course.

## 4. Student questions

Thirty-six questions, each exchange counted once; a follow-up asked straight after is part of the same entry. Kept: 25. Left out: 11.

| # | Time | Question, in my words | Gist of B's answer | Keep? | Reason | Belongs in |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 00:06:38 | How are hard and soft clustering written mathematically? | The choice comes from the problem; the hard methods are k-means, DBSCAN and hierarchical. Did not answer the maths. | Keep | About the maths; the right answer is short and makes the idea clearer | New topic 4 (post 5) |
| 2 | 00:07:26 to 00:09:04 | Isn't hard clustering what you use when you need a decision? What is its advantage? | The problem decides. Brain example: the left and right halves are hard; sensory regions across both halves overlap. | Keep | Asks when to use which; the brain example answers it well | New topic 4 (post 5) |
| 3 | 00:09:08 | Can hard clustering be compared to generative models and soft clustering to decision or "thinking" models? | "Not bad in taking it that way". | Leave out | Off topic; the comparison does not hold, and B accepted it vaguely | |
| 4 | 00:10:03 (chat) | Is the number of clusters fixed in hard clustering and flexible in soft? | No. Both start from a chosen K, which is hard to pick; brain lobes example, where a split lobe is merged back. | Keep | A misunderstanding a newcomer could share; the answer needs a correction | Post 5, number of groups |
| 5 | 00:19:19 (chat) and 00:20:06 to 00:24:21 | Spam or not spam is itself the label, so why call spam filtering unsupervised? Do we start supervised and then A/B test with unsupervised? | Drew both pipelines: a labelled table and a model; an unlabelled table, 50 mails clustered into 30 and 20, inspected, named. | Keep | A natural confusion, since spam is listed under both; the drawn answer is clear | Post 5, "Spam filters, supervised and unsupervised" |
| 6 | 00:24:21 (chat) | Gmail's filter is sometimes bad: why? | Spammers adapt before the model relearns; it catches up eventually. | Keep (low priority) | Ties to practice, and links post 2 to online learning | Post 7, opening of batch and online, linking post 2 |
| 7 | about 00:24:50 (chat) | Can a model be taught without sample emails? | No. | Leave out | Repeats post 1, "When there is no data"; one-word answer | |
| 8 | 00:32:25 | In a real system, not a dog, who gives the reward? | Deferred to the reinforcement learning session. | Keep | A good question; the answer was put off, but post 6 already holds it | Post 6, "The reward is written by a person" |
| 9 | 00:33:02 | What is the main difference between reinforcement learning and the other two? | RL is not bound by labels and maximises a goal; boosting and bagging belong to RL; it is an ensemble of models. | Keep, with correction | The core of the answer is wrong, and the owner may have heard it | Post 6, the supervised against RL table |
| 10 | 00:33:53 | Freelance jobs to "teach the model": is that reinforcement learning? | Yes, the same; it is all RL. | Keep (aside), with correction | Ties RL to practice; B's answer is only partly right | Post 6, aside after "The reward is written by a person" |
| 11 | 00:42:18 to 00:44:56 | Old labelled data goes stale (post-COVID stress patterns). If it is no longer usable, must I pay for new labels? | Labelled data is treated as a gold standard, but it cannot be used for ever; real data keeps bringing new patterns; models must generalise. | Keep | Pushes on a real limit (data drift); B's answer was partial, completed below | Post 5, semi-supervised (or post 7) |
| 12 | 00:47:27 | Isn't semi-supervised learning just classification? | It is neither classification nor clustering, because not all points have labels. | Keep, with correction | Wrong answer; the right one separates the kind of data from the kind of task | Post 3 or post 5, semi-supervised |
| 13 | 00:51:33 to 00:53:50 | What does "the data keeps changing" mean, if data always changes with time? Is slow-changing factual data batch and transactional data incremental? Do the dimensions change too? | Not all data is temporal. Stock data is, and a leader's remark shifts it; you cannot retrain a heavy model each time. The features stay fixed; the patterns change. | Keep | Separates new rows, changing patterns and changing features | Post 7, choosing batch or online |
| 14 | 00:56:28 | Fraud detection can't be online, can it, since the model must first learn from historical data? | All three approaches start with a first model trained on historical data. Fraud evolves, so the model then continues as mini-batch or online. | Keep | A misunderstanding a newcomer could share; the answer is correct | Post 7, online learning |
| 15 | 00:57:24 and 00:59:00 | From history I can label transactions A or B. Can the model learn to call a new kind of fraud C? | Vague: incremental learning, parameter tuning, batch "null and void", batches of about 32; then why online suits fraud. The question was never answered. | Keep, with answer | An edge case with a clear right answer | Post 7, limits of online learning, linking post 5 |
| 16 | 01:00:33 | Doesn't the choice depend on how often new data is available, more than on the industry? | Also on the cost you can pay. Every problem fits all three approaches, depending on the goal. | Keep | A trade-off; folds into 13 to 15 | Post 7, choosing batch or online |
| 17 | 01:06:13 | What if the two classes are mixed together? | Later, in session 9 or 10. | Keep, with answer | A good question; post 4 already has the answer | Post 4, "Why two mistakes is the minimum"; post 7 |
| 18 | 01:06:40 | The boundary isn't written into the algorithm; it is invisible? | We find a linear or non-linear line. A line that follows every point exactly is overfitting and fails on new data. | Keep | A newcomer's misunderstanding, and it brings in overfitting | Post 7, model-based; partly covered topic 22 |
| 19 | 01:07:54 | Is the line stored somewhere, as a label? | It is an equation, "ax squared plus by plus c"; finding it separates the points. | Keep | Right in spirit; the example equation needs fixing | Post 7, model-based; post 4, decision boundary |
| 20 | 01:09:04 | Which tools will we use in class? | Python libraries; hands-on work in webinars. | Leave out | Course logistics | |
| 21 | 01:10:42 | Which textbook? | The course textbook, plus the references in each deck. | Leave out | Course logistics | |
| 22 | 01:11:17 to 01:14:55 | The lab portal is not visible; how does it differ from the cloud lab; can we install locally? | Will ask staff. The portal has recorded labs, the cloud lab is for practice and assignments, and a local install is fine. | Leave out | Course logistics | |
| 23 | 01:15:00 | Is now the right time to start hands-on practice? | At your own pace. | Leave out | Course logistics | |
| 24 | 01:15:43 | The portal is for guidance and the cloud lab for experiments? | Yes. | Leave out | Course logistics | |
| 25 | 01:16:16 | Is there a basic starter example of training a model into an equation? | Linear regression, soon. | Leave out | Deferred; post 7 already has the car price and house price examples | |
| 26 | 01:42:28 and 01:42:39 | What do sparsity, dimensionality and resolution mean here? | Explained with the gene expression table. | Keep | Asks for meanings the posts do not yet give | New topic 35 |
| 27 | 01:46:42 to 01:47:52 | Another example of sparsity? So it is Boolean, true or false? | Shop transactions: 60 to 70 items, 2 to 4 per purchase, mostly zeros. 0/1 for transactions, real values elsewhere. | Keep | The basket example is the clearer one, and it links to post 5's association | New topic 35, linking post 5 |
| 28 | 01:48:09 | So gene data is high-dimensional and sparse? | Yes. | Leave out | Repeats what was just said | |
| 29 | 01:48:40 and 01:49:16 | Does sparse mean fewer ones than zeros? Isn't it up to an expert to say what is sparse? | Here yes; more generally, little relevant information among much irrelevant. The expert question is "a different problem": remove redundant data and choose models that handle sparsity. | Keep, with clarification | A confusion over the definition, caused by B widening the word | New topic 35 |
| 30 | 01:50:55 | So "size" means fewer rows than columns? | Yes, small n, large p. | Keep | Clarifies a term; the word "imbalanced" needs sorting out | New topic 35 |
| 31 | 01:51:40 | Does resolution mean RGB values? | "RGB values, exactly", and no noise. | Keep, with correction | A wrong answer to a question about a definition | New topic 35 |
| 32 | 01:54:32 to 01:56:25 | How do symmetric and asymmetric binary relate to nominal and ordinal? Is "priority customer" ordinal or nominal? Is asymmetric binary a kind of ordinal? | Eye colour is nominal, shirt size ordinal. Priority customer is ordinal and asymmetric binary; "you can say it that way". | Keep, with correction | A real confusion, and B's answer made it worse | New topic 34 |
| 33 | 02:03:26 | Is stock market data sequence data, since the points are joined? | It is not about joining dots; explains the genome instead. Not answered. | Keep, with answer | Pins down sequence against time series | New topic 36 |
| 34 | 02:05:11 | Is heart rate sequence data? | Yes; ECG and monitoring data are sequence data. | Keep, with clarification | The same distinction as 33 | New topic 36 |
| 35 | 02:05:52 | Will you upload the deck? | Yes, now. | Leave out | Course logistics | |
| 36 | 02:06:10 to 02:07:38 | Lab access; next week's holiday; the order of the ML and maths classes | Will request access; happy Diwali; will discuss the order. | Leave out | Course logistics | |

### Corrections and fuller answers for the kept questions

- **Q1 (maths of hard and soft clustering).**
  - Hard: each point $i$ gets one cluster label $c_i \in \{1, \dots, K\}$. Equivalently, it gets a row of K values with a single 1.
  - Soft: each point gets a membership $r_{ik}$ for every cluster k, with $0 \le r_{ik} \le 1$ and $\sum_k r_{ik} = 1$. In a Gaussian mixture model, $r_{ik}$ is the probability that point i came from cluster k.
  - Taking the largest $r_{ik}$, or a threshold, gives a hard clustering. This matches B's own remark about thresholds at 00:05:05.
- **Q4 (is K fixed).** B is right that hard and soft clustering do not differ on this. But B overstates in saying every clustering starts from a known K.
  - K-means and Gaussian mixtures take K as input.
  - Hierarchical clustering builds a tree of merges that can be cut at any level, so K is chosen afterwards.
  - DBSCAN takes a neighbourhood radius and a minimum number of points, and finds as many clusters as there are dense regions.

  B had named both hierarchical clustering and DBSCAN a few minutes earlier.
- **Q5 (A/B testing).** B did not answer the A/B testing part. A/B testing compares two live versions of a system on two groups of users. It has nothing to do with unsupervised learning.
- **Q8 (who gives the reward).** The reward is a function that a person writes. It looks at the outcome of an action and returns a number: the score in a game, or a penalty when a simulated car leaves the road. Post 6 says this in "The reward is written by a person", and the question can open that section.
- **Q9 (difference from the other two).** Reinforcement learning learns from rewards that follow its own actions in an environment; it is given no fixed table of examples. Boosting and bagging are ensemble methods: they combine many models, usually supervised ones. A random forest, for example, is bagging over decision trees. They have nothing to do with reinforcement learning. Ensemble learning is module M9 of the course plan.
- **Q10 (jobs that teach models).** Most such jobs produce labelled data for language models, in two ways:
  - writing ideal answers, which are used for supervised training;
  - rating or ranking a model's answers. The rankings train a reward model, which is then used to train the language model by reinforcement learning. This is called reinforcement learning from human feedback.

  So part of the work feeds reinforcement learning and part feeds supervised learning, and B's "it is all RL" is too broad. This also gives a good example for post 6's point that a reward is written, or here judged, by people.
- **Q11 (stale labels).** When the world changes, old labels can become wrong for new cases. This is called distribution shift, or concept drift when the relation between inputs and answers changes. The usual responses are:
  - keep checking the model on a small, fresh labelled sample;
  - label a few new cases, choosing the most informative ones (active learning);
  - use the unlabelled new data through semi-supervised learning, which was B's point.
- **Q12 (is semi-supervised classification).** Yes, it usually is. "Semi-supervised" describes the training data (some rows are labelled). "Classification" describes the task (the output is a class). The two answer separate questions, like the independent questions in post 7. A's slide 47, which B showed, lists semi-supervised learning under classification (text classification) and under clustering (lane-finding on GPS data). Post 3's "Try it" question 5 already treats naming photos as semi-supervised classification.
- **Q13 (what changes).** Three different things can change:
  - New rows arrive that follow the same pattern. Any approach works, and retraining just adds data.
  - The pattern changes while the features stay the same (concept drift), as with stock reactions or new fraud tricks. This is when mini-batch or online updating pays off.
  - The features themselves change, for example a new column is added. That needs a new model version, whatever the approach.

  B's answer covered the second case.
- **Q15 (new class C).** A classifier can only output the classes it was trained with. Online or mini-batch updates move its boundary between A and B, but they cannot create a class C. To add C, you need labelled examples of C, and then you retrain with three classes. Until then, new kinds of fraud are often caught by anomaly detection, which is unsupervised. It flags transactions unlike anything seen before, and a person then labels them. That links post 7 to post 5.
- **Q16 (what decides the approach).** Four things: how often new labelled data arrives, how fast the pattern changes, how much retraining costs, and how much a stale model costs (missed fraud, for example). B's answer and the student's point together cover this.
- **Q17 (mixed classes).** When the classes overlap, no line separates them perfectly. A model can accept some mistakes (post 4 shows that two is the minimum for the tumours), use a curved boundary, or be given more features (post 4, consequence 2). Pushing for zero training mistakes leads to overfitting (Q18).
- **Q19 (the stored line).** The model stores the numbers of the equation; it stores no label and no picture. With two features and a straight boundary, the line is $w_1 x_1 + w_2 x_2 + b = 0$, as in post 4. B's "ax squared plus by plus c" would be a curve, probably a slip.
- **Q29 (sparsity).** The standard meaning is B's first one: most entries of the matrix are zero or empty. That is a count, not a judgement, so no expert needs to decide it. What an expert decides is which features are relevant. B's wider sense, "little relevant information", is a different property, better called a weak signal or many irrelevant features.
- **Q30 (size).** "Small n, large p" is the standard name: p, the number of features, far exceeds n, the number of rows. "Imbalanced" normally means something else: classes of very unequal size, as in B's own 45 cats and 5 dogs, or one fraud in 50,000. See section 5.
- **Q31 (resolution).** Image resolution is the number of pixels, or detail per unit of area; the RGB colour values are something else. More generally, resolution is the scale at which data is measured. Which patterns can be seen depends on it: if it is too coarse a pattern disappears, and if it is too fine the pattern can be buried in noise.
- **Q32 (binary attributes).** A binary attribute is usually treated as nominal with two values. Symmetric or asymmetric is about information, not order. An attribute is asymmetric when only one value (usually 1, presence) carries information, as with a positive test result or "bought this item". Two baskets that both lack an item are not similar for that reason, which is why the shopping matrix of Q27 is compared with measures that ignore shared zeros. "Asymmetric binary is a kind of ordinal" is wrong.
- **Q33 and Q34 (sequence or time series).** Stock prices and heart-rate (ECG) readings are time series: measurements taken at points in time, ordered by time. Sequence data, in the sense of B's slide, is an ordered list of items without time stamps, such as DNA bases or the words of a sentence. Both are ordered data, where position matters. Both also break the "independent" part of IID, because each reading depends on the ones before it. That links back to new topic 29.

## 5. Where B differs from the posts

### Wrong statements by B (the posts should not follow these)

- **00:28:56. Reinforcement learning on labelled data.** B says reinforcement learning "is done on label data" with "some ground truth", then says it learns by trial and error. Slide 43 and posts 3 and 6 say it uses no labelled data. The posts are right.
- **00:33:15. Boosting and bagging "come under reinforcement learning".** Wrong: they are ensemble methods (Q9).
- **00:36:40 to 00:37:41. "There is no training for unsupervised and reinforcement."** B reads slide 48's "Training" row as a statement about training. The row is about supervision: external supervision against none. Clustering and reinforcement learning do learn from data; post 7 even classes k-means as model-based. The posts are right.
- **00:44:56 to 00:46:58. Semi-supervised learning explained as k-NN on the labelled points.** B waits for a query point and lets its 3 nearest labelled neighbours vote, which gives "square" on slide 49's figure. That is plain supervised k-NN. It ignores the unlabelled points, which are the reason for semi-supervised learning. Post 5 reads the same figure correctly: the nearest labelled point is a square, but the unlabelled dots show that the cross lies in the triangles' band, so the answer is triangle. B's reason for the name ("not using all labels information") is also wrong: semi-supervised learning uses every label there is, plus the unlabelled rows. At 01:02:27 B adds that instance-based learning "is same as semi-supervised". A made a similar mix-up, between instance-based and unsupervised learning, which post 7 corrects in "Instance-based does not mean unsupervised". A matching note for B's version would help.
- **00:47:34. Semi-supervised learning is "neither cluster nor classification".** This contradicts slide 47 and post 3 (Q12).
- **01:25:48. "Training, hyperparameter tuning, parameter optimization, all means one and the same."** Post 7's table separates them. Parameters are learned by training. Hyperparameters are settings chosen before training and searched in step 6. The posts are right.
- **01:27:53 to 01:31:05. IID: "independent" means the features are not correlated.** Wrong. The independence in IID is between samples (rows): one row does not influence another. Correlated features are a separate issue, redundant features, also called multicollinearity. Dropping one of two genes that move together is a sensible step for that reason, not for IID. B repeats the mistake at 01:43:48 ("remove the redundancy ... and bring IID"). B's "identically distributed" is roughly right, but "so they are on a common scale" mixes it up with feature scaling. The point is that the training data and future data come from the same population.
- **01:55:14 to 01:56:25. Asymmetric binary as ordinal.** See Q32.
- **02:05:16. Heart rate as sequence data.** By B's own definitions, heart rate is a time series (Q33, Q34).

### Statements that are imprecise or overstated

- **00:02:59. "Intra-cluster distance or density ... less, inter-cluster distance or density more."** This is true for distance but backwards for density: a good cluster is dense inside, with low density between clusters. Post 5 uses distance only, which is right.
- **00:10:03 to 00:12:09. Every clustering starts from a known K.** Overstated (Q4). Post 5's "in many methods" is the accurate wording.
- **00:31:02. Self-driving car as reinforcement learning.** As B frames it (the car acts and is scored), this is not wrong. The week 1 index already flags A's remark about driving. Post 6's aside covers both framings, and B's example fits its RL side.
- **00:49:53 to 00:53:50 and 00:57:54. Mini-batch.** The word is used in two senses.
  - Post 7 uses the training sense: the training data is cut into pieces, and the model is adjusted after each piece within one pass.
  - B uses an update-schedule sense: the data gathered over a day, week or fortnight is fed to the existing model as one batch ("periodic"). The book credited on slides 50 to 52 describes this case as online learning fed in small groups called mini-batches, or as batch retraining on a schedule.

  B's "not more than 32 samples per batch" comes from the training sense. 32 is a common default batch size for gradient descent, and a 2018 study of small-batch training found that sizes from 2 to 32 often worked best. But it is not a rule, and larger batches are common. Post 7 could add one paragraph saying the word is used both ways.
- **00:59:23 to 01:00:24. Why fraud detection should be online.** B's reasons (one red flag is enough, false positives are acceptable) are about where the alert threshold is set. They say nothing about how the model is updated. The real reason for online updating is in B's other sentence: fraud patterns keep changing.
- **01:04:30. Eager and lazy.** B calls model-based learning "eager learning", while post 7 names only "lazy learners". There is no conflict; the posts lack the paired term.
- **01:08:04. Boundary equation "ax squared plus by plus c".** This is a curve, not the straight line on the slide (Q19). Post 4's weighted sum is right.
- **01:17:58. "Fourth quadrant" for high accuracy and high interpretability.** On slide 55, high on both axes is the top right, normally called the first quadrant, and no method sits there. Probably a slip, or B was pointing at something; not worth repeating.
- **01:36:52. "Parameters" as another word for columns.** The posts use "parameter" only for numbers the model learns (post 4: $w_1$, $w_2$, $b$; post 7: parameters against hyperparameters). If the posts list B's synonyms for columns, they should say that "parameter" is not used in that sense here.
- **01:39:18. Discrete means "finite".** Discrete means countable. Visits a month has no fixed maximum and is still discrete. A minor point.
- **01:42:09 and 01:49:59. "Imbalanced in size" explained as p much larger than n, and "small n, large p" equated with the curse of dimensionality.** "Imbalanced" usually means unequal class sizes (Q30). The curse of dimensionality is a wider problem: as features are added, the data covers the space ever more thinly and distances lose meaning. Having more features than rows is one setting where it bites hard. The two are related, not the same.
- **01:46:38 to 01:51:40. Resolution: high resolution is always needed.** The probable source of these slides is the course's reference book R2 (Introduction to Data Mining). Its chapter 2 lists dimensionality, sparsity and resolution as general characteristics of data sets. That book's point about resolution is that the patterns seen depend on the scale of measurement, so too fine a resolution can hide a pattern in noise. B's "always use high resolution" is a different, narrower claim (Q31).
- **00:25:23. PCA "not going to learn in this course".** Post 5 says "PCA has a post of its own later", so one of them must change. A's slide 4 lists module M10 (unsupervised learning) without detail, so the slides cannot settle it.

### Terms and emphasis

- B says "class label" where the posts say "label" or "target". The meaning is the same.
- B uses "data points", "samples", "records" and "observations" interchangeably, and says so (01:38:03). The posts keep to "sample" and "row", which is fine; post 1 can mention the other words once.
- B uses "Euclidean space" without the distance formula; post 5 gives the formula.
- B gives reinforcement learning four terms (agent, environment, action, reward). Post 6 uses six, adding state and policy, and says the policy is what is learned. Post 6 is fuller and correct.
- B stresses more strongly than the posts that clustering results always need a person to inspect them.

## 6. Lab or notebook

B runs no lab, notebook or data set in class. According to B:
- hands-on work happens in separate webinar sessions;
- recorded labs with videos and code (up to XGBoost) are on the course's lab portal;
- a cloud lab, with 20 hours per student and libraries installed, is for practice and assignments.

Several students could not see the lab portal yet, and B will ask staff to enable it. A's week 1 lab (the zoo data and a decision tree, post 8) is not mentioned.

Data was shown only as examples, and none of it was run:
- the car price and mileage table (slide 58, skipped);
- the gene expression table (200 patients by 20,000 genes);
- the shop transaction matrix;
- the transaction, refund, marital status, taxable income and cheat table;
- a bank customer table (service rating, credit score, priority customer, multiple account holder, credit card type);
- a three-customer purchase table turned into a transaction-by-item matrix;
- a three-document term-count matrix;
- a four-person social network;
- a DNA sequence with expression peaks.

## 7. Uncertain

- 00:26:24, "PCA, DNS": almost certainly t-SNE, which slide 41 lists.
- Other mis-heard terms:
  - "dcb scan" (00:06:58) is DBSCAN;
  - "Fp growth" and "fdfde growth" (00:35:39) are FP-growth, and "a priori" is Apriori;
  - "Gaussian mixed models" (00:05:05) are Gaussian mixture models;
  - "PyTouch" (01:08:26) is PyTorch;
  - "FN score" (01:21:00) is F1 score;
  - "cursor of dimensionality" (01:49:59) is curse of dimensionality;
  - "lighter" (01:33:44) is LiDAR;
  - "LWR data" (01:45:47) is probably "real-world data";
  - "same beta Gaussian distribution" (01:31:05) is probably "be it Gaussian".
- 00:27:50 and 00:27:55, "Page land" and "They land": tail length.
- 00:04:02, "like an example shown here, 2 clusters might have to be clubbed": the picture on screen is unclear. It may be slide 39, or a slide of B's own on hard and soft clustering that is not in A's deck. The recap of hard and soft clustering (00:04:02 to 00:06:38) may also be read from such a slide.
- 00:12:57 to 00:15:12: B shows the market segmentation table (A's slide 30) inside the unsupervised section. Either B's deck orders it differently from A's, or B scrolled back.
- 01:17:58, "fourth quadrant": the audio does not show which region B pointed at.
- 01:41:04, "Temperature, CVP also, IQ also": "CVP" is unclear, perhaps a mis-heard example of an interval scale.
- 01:42:09, "with very imbalance in size": the slide may say "imbalanced", "size", or both. B's explanation is about size (p much larger than n).
- 01:52:45 to 01:56:23: in several places B says "symmetric" where "asymmetric" is meant, for example "then it is a symmetric binary, not a symmetric binary". The priority-customer example makes the intended meaning clear, though the words are garbled.
- 02:05:52 and 02:05:56, "second bdb" and "second BPE": probably "second PPT", the M2 deck.
- 00:52:39, "textbooks data": the student seems to mean reference or factual data that rarely changes.
- 01:32:32, a student says something heard as "Mercedes": unclear, possibly a data type such as "multimedia".
- The title of the second deck is not spoken. "M2, Machine learning Workflow" is inferred from A's course plan (slide 4) and from B's agenda: "data ready for machine learning", with model training and performance verification in later modules.
- The second deck's slides, as far as the audio shows, in order:
  1. agenda: role of data, pre-processing or data wrangling, skewness, model training, performance verification;
  2. three parts of an ML problem: data, training, testing and validation, deployment;
  3. a general process diagram starting from domain understanding;
  4. IID;
  5. kinds of data, with examples;
  6. structured data and the words for rows and columns, with the refund and cheat table;
  7. attribute types: nominal, ordinal, discrete, continuous, interval, ratio;
  8. characteristics of real-world data: dimensionality, sparsity, resolution, size;
  9. relational data with its types marked, and symmetric and asymmetric binary;
  10. transaction data;
  11. document data;
  12. web and social network data;
  13. spatial and time series data;
  14. sequence data;
  15. a case study slide for the next class.

  None of these is in `slides.md`.
