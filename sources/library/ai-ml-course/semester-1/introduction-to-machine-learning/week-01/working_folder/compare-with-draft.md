> Slide numbers in this file follow lecturer A's deck (`week-01-draft/working_folder/slides.md`). Lecturer B's numbering, used in `transcript.md` and `slides.md`, is mapped in the last table of week 1's `slides.md`.

# Lecture B, week 1 (held 2026-10-24): gaps against the current posts

Sources read: B's transcript (`lecture-b/week-01/merged.txt`, 00:00:03 to 02:09:18), the eight week 1 posts and the week page, A's topic map (final split), and A's slide text. People are not named here. Timestamps are B's.

## Summary

- B used the same slide deck as A, or one very close to it, and stopped at slide 41 ("Unsupervised Learning Techniques"). B said the next class starts from that slide. So B's week 1 covers what the posts cover up to the middle of post 5, and nothing of post 7 or post 8. Most of post 6 (reinforcement learning) is also beyond it: B gave the idea and four terms only.
- B moved through the slides more slowly and spent the time on talk around them. That talk covered a long tour of applications, ML against AI and data science, biased and imbalanced data, failures caused by biased training data, redundant features, correlation and causation, and hard and soft clustering. Most of it is missing from the posts.
- 32 teaching topics (plus two stretches of course logistics). 27 student questions: 13 kept, 14 left out. One student contribution (anti-money laundering) is also worth keeping.
- The three biggest gaps:
  1. Problems in the data: class imbalance (why accuracy misleads, and looking at the class counts before choosing a model). Also biased training data, with the real failures B gave (photo tagging, a recruiting tool, face recognition).
  2. Hard and soft clustering, and how a clustering is scored (the sum of squared errors). Nothing in the posts, and five of the kept questions are about it.
  3. Ideas B drew out of the example tables: redundant features (BMI from height and weight), how to improve a classifier, and correlation against causation (chocolate and Nobel prizes).

## 1. B's lecture in order

Slide numbers are A's deck numbers, matched by content. "B's own" means there is no matching slide in A's deck.

### 1.1 00:00:03 to 00:23:22, course logistics (leave out)

- Welcome. Questions go by microphone, by chat, or by Teams chat after class. Recordings and class notes appear the same day.
- Sections, the handout, and the textbook (one book recommended to buy).
- Evaluation: two quizzes of 10 marks, the better one counted, no extensions. Assignment 1 is worth 5 marks and assignment 2 is worth 15; both are individual, with no extensions. The mid-semester exam is closed book, for 30. The comprehensive exam is open book, for 40; a watermarked printout of the collated slides or a published book is allowed. Grading is relative.
- Labs are in the online lab portal (20 hours, extendable), with four weekday-evening webinars that come with notebooks. Everything is in Python. No local setup is needed; Colab with scikit-learn is an alternative.
- One student asked B to go slowly.

What B said about later in the course, worth keeping for the week pages:

- There are 11 modules over 16 sessions. Today and next week cover the first two modules.
- Module 2 is about the data: how to deal with it and why it must be handled correctly. Preparing data for a model takes "60 to 70%" of the time. Choosing the right model follows once the data is right.
- Modules 3 to 9 are supervised learning: regression, classification, decision trees and so on, up to ensemble learning.
- Module 10 is unsupervised learning. B: the only difference between the two kinds is the class label.
- Module 11 is evaluation: how to defend the claim that a chosen model is the right one.

### 1.2 00:23:22 to 00:30:46, objectives and scope (slides 3 to 7)

The instructor's background: leave out.

Objectives: the concepts and techniques of the field, namely regression, classifiers, SVMs, ensembles (boosting and bagging), clustering, k-means and Gaussian mixture models. B stresses one objective above the rest: being able to study and research machine learning independently, instead of using whichever model a colleague or a web post says to use.

Scope, in B's own explanation of slide 3:

- A maths foundation is expected: calculus, linear algebra, probability and statistics, at least the basics. A separate maths course covers some of it. Poisson and Gaussian distributions will be covered where possible.
- The course deals with structured data only. B's example is a shopping-cart database. Each row is one transaction and each column one item; a cell is 1 if the item was bought and 0 if not. Once data can be seen as a table like this, it is structured.
- The data is assumed to be IID ("we will learn what IID is").
- Not in this course: unstructured data such as text, time series, genomic sequences, and deep learning. Deep learning and NLP come next semester; reinforcement learning comes in the second or third semester.
- Labs: by the end of module 4, every lab sheet can be done (linear regression, and logistic regression as a classifier). Assignment 1 covers one or two of those topics.

### 1.3 00:30:46 to 00:37:23, what ML is; ML, AI and data science (B's own, with a nested-circles picture not in A's deck)

B asks the class what ML is. Answers: machines that learn patterns from data; giving instructions to machines. B's definitions:

- ML is a set of algorithms that let systems learn from data and improve with experience.
- AI enables machines to reason and imitate human behaviour. ML is a subset of AI: AI must also act in a human-like way.
- Data science is the largest circle. It is about getting insights from data and dealing with real-world and data-specific complexity, often with data in a form people read.
- For ML and AI, the input data is transformed to suit the algorithm. Example: if an algorithm requires normally distributed (Gaussian) input, it is our job to transform the data so that it is. B says not to take this too seriously yet.

Students list AI applications in chat, and B sorts them:

- AI: chatbots and voice assistants.
- ML: recommendation, pattern recognition, anomaly detection, search and face recognition.
- "Data science problems": fraud detection, healthcare, market and patient segmentation, and spam.

This sorting does not hold up later in the lecture (see section 5).

### 1.4 00:37:23 to 00:42:40, agenda; supervised against unsupervised; names for rows and columns (slide 8, then B's own)

Agenda: what ML is, why it matters, types, applications, issues, and a small demo case study at the end (not reached). Types: supervised, unsupervised, semi-supervised (B: not covered in this course), and reinforcement.

A student defines supervised learning as learning from a labelled data set. B's example is a table of students with marks in three subjects and a last column, pass or fail. B says the label "summarises" the other columns. Cancer data likewise has benign or malignant as its label. For most real data sets nobody hands you the label: you have to pick the right label from the data, or use unsupervised methods.

Names:

- The label is also called the class label, the gold standard, annotations, or the Y variable.
- The features are the X variables.
- Rows are observations, records or samples. B slips once, saying X variables are rows, and corrects it.

Module 2 repeats this.

### 1.5 00:42:40 to 01:04:11, a tour of applications (slides 18 to 21)

B asks the class for uses in each area, and comments on them.

- **Smartphones:** screen unlock, autocorrect, next-word prediction, face recognition, photo tagging.
- **Transport:** best route and shortest path (cargo, city travel), adding buses or trains on busy routes at festival time, and dynamic pricing (low fares in the off season). B says ride-hailing fares differ between iPhone and Android users for the same trip (unverified).
- **Web services:** recommending products, music, friends, books and films.
- **Sales and marketing:** recommendation, market segmentation, and deciding what product to make next. Segmentation usually comes together with a prediction or a recommendation.
- **Security:** fraud, malware, unusual movement of people or vehicles, and biometric authentication. The tolerance for mistakes depends on the domain. A card fraud system can accept about one false detection in 10,000 records. An airport biometric system or a military radar cannot accept one in 100 million.
- **Finance:** card fraud, credit scoring, loan approval, forecasting (inflation, budgets, revenue), risk management, and anti-money laundering. A student who works in this area describes it (section 4, C1).
  - B: fraud detection is pattern mining for unusual transactions. Buying one coffee every morning for two years and then ten in one morning is unusual and gets flagged.
  - Every flag must be investigated by a person. A bank sends a "was this you?" message instead of blocking the card, because blocking a loyal customer loses the customer.
- **Self-driving cars (slide 19):** B compares them with living cells, which configure, heal and protect themselves ("self-star" properties).
  - The ethical dilemma: should the car protect its passenger or a pedestrian? Do age, disability or the number of people decide? Who is accountable for a harmful decision: the maker, the developer, the owner or the passenger?
  - No answer is accepted by everyone. Makers settled on rules such as safety first or rule compliance.
- **Email filtering:** B asks what rules the class would write.
  - Students suggest the sender domain, the content, urgency, grammar errors, and fear of missing out.
  - B adds urgency and distress words ("urgent", "immediately", "click the link"). B also says spam today seldom has grammar errors.
  - Rules are possible, but pattern finding is needed. Spammers adapt, so some good mail lands in spam.
- **Derived uses:** cybersecurity, video surveillance, object detection, and sentiment analysis.
  - Sentiment analysis sorts very short posts (two to five words, hashtags) into positive, negative or neutral. Neutral is the hard case.
  - Popular accounts drive what their followers think.
  - Text is unstructured data.
- **Customer support (slide 20):** voice assistants, voice to text and chatbots, mostly AI. LLM agents belong here too, though they are not on the slide.
- **Recommendation engines (slide 21):** content-based, collaborative filtering, and user-based recommendation.
  - B explains user-based recommendation. The site links people who buy alike into a "friendship network"; they need not know each other.
  - When one of them buys a new product, it is recommended to the others.
  - A wrong recommendation does little harm, unlike a wrong fraud decision.
  - In practice several models score how alike two people are, and the high scorers are linked.

### 1.6 01:04:15 to 01:11:57, definition; ordinary programming against ML (slide 10)

The definition: "the science of programming computers to learn from data". B adds that ML needs no human intervention (see section 5). Example: a model that gives the right prescription for a cancer patient from the patient's data.

Ordinary programming, in B's own "filter, funnel, focus" framing:

- Filter means identifying and ranking the task.
- Funnel means narrowing it down.
- Focus means working on the important part.

Ordinary programming is deterministic. The programmer writes the rules (for spam: distress words, urgency, odd URLs), and the data plus the program give the output. With ML, "at least supervised ML", the data and the expected output (the class label) go in. A model comes out that predicts for unseen data. B then gives the textbook definition: improve performance P at task T with experience E.

B contrasts the two on the student table:

- Ordinary programming sums the marks, divides by N and applies a pass rule, written with if and else.
- ML is given students 1 to 3 with their pass or fail, and predicts for students 4 and 5.

Three questions come here (Q12, Q13, Q14). Hyperparameters are named for later.

### 1.7 01:11:57 to 01:14:36, task, performance and experience (slides 11, 12)

B first maps the three letters wrongly (section 5), then gives the examples correctly.

- **Handwriting:** is this a 2 or a 7? T is recognising handwritten words. P is the percentage classified correctly, which never reaches 100 percent. E is images labelled by people ("annotated"), at least some of them.
- **Spam:** E needs someone to mark a set of emails as spam or not.

B adds that ordinary methods do not scale, which is why ML is used. Checkers is only named, and the driving example is skipped.

### 1.8 01:14:36 to 01:18:48, biased data and class imbalance (B's own)

B asks what happens if the data is biased or corrupted. A student says to use a different model. B answers that the data matters as well as the model: preprocessing, a subject matter expert, and going back to the data. Two questions follow (Q15, Q16).

B's example:

- 10,000 records, 9,900 labelled positive sentiment and 100 negative.
- The model learns mostly from the positive class and calls every new record positive.
- On a test set the accuracy looks good, because the other class is rare, yet the model has learned nothing. (B: train on three quarters of the data, test on one quarter.)
- The fix is to balance the data.

This is found by exploratory data analysis (EDA) of every feature and of the class distribution, before choosing a model. B adds a second fault of the same kind: giving data that is not Gaussian to a model that expects Gaussian input. Module 2 covers all this.

### 1.9 01:18:48 to 01:19:50, spam by rules and by learning (slides 13 to 15)

Both ways follow the same pipeline: study, rules (distress words such as "free" and "amazing"), evaluate, launch. In the ML pipeline the rules box becomes a model trained on existing data, followed by analyse, fine-tune and launch. The whole process can be automated.

### 1.10 01:19:50 to 01:22:56, kinds of application (slides 16, 17)

- Object categorisation. One image can be handled by hand-made methods, but photos taken every minute in a kindergarten cannot. So complex applications need ML.
- Face, speech and image recognition.
- Organ segmentation. An MRI scanner gives 2-D slices in three directions, which stack into 3-D voxels (DICOM images). Finding the liver or the stomach is hard because organ sizes differ between people.
- Sequence prediction (DNA), forecasting, medical research, recommendation.
- Planning (routes), games (predicting a player's next move), robots.
- An anecdote: a robot vacuum in South Korea in 2015 caught the hair of a woman asleep on the floor.

### 1.11 01:22:56 to 01:24:05, why ML (slide 22)

Better results. Real data keeps changing and has hidden patterns that people cannot manage. Automating tasks reduces human effort.

### 1.12 01:24:05 to 01:28:38, when to use ML and why only ML (slides 23 to 25)

When to use ML:

- The Mars rover. B's reason is the hundreds of thousands of images, which nobody can inspect by eye.
- Biometrics.
- Personalised (precision) medicine, using the patient's history and lines of therapy.
- B does not mention the payroll bullet.

The 2 or 7 digit: neither a person nor a hand-written program can be sure. ML learns from many styles of writing, and 100 percent is not guaranteed.

Hidden relationships, in B's own examples:

- Countries that eat more chocolate win more Nobel prizes. The class says no. B says the correlation is real, but wealth is behind both: rich countries buy more chocolate and spend more on research. Correlation does not mean causation.
- People who buy diapers on Friday evening also buy beer or wine (young parents). B tells this as true, and says shops moved their aisles.
- People who buy milk also buy butter, eggs and bread.

These are association patterns.

### 1.13 01:28:38 to 01:33:54, types of learning and a first look at reinforcement learning (slides 26, 27)

Slide 27 has three pictures:

- A tray of coloured cups (supervised: each button goes in the cup of its colour).
- A heap of buttons (unsupervised: sort them yourself).
- A girl sorting shapes (reinforcement).

Semi-supervised learning is not taught in this course. The course is mainly supervised and unsupervised learning.

Reinforcement learning works by trial and error. B gives three examples of her own:

- **The car:** it earns an incentive for going straight on green with a free road, and a penalty for going on red, much as children are rewarded and corrected.
- **The lab rat:** it must run in its wheel when a green light glows, and running earns sugar water.
  - Agent: the rat.
  - Environment: the cage with the wheel.
  - Action: run on the wheel when the light is green.
  - Reward: sugar water.
  - Goal: the largest total reward.
- **The girl on slide 27:**
  - Agent: the child.
  - Environment: the space with the shape cards, the coloured objects and the feedback.
  - Action: place each shape on the mat for its shape (a red circle and a blue circle both go to circle).
  - Reward: the teacher says "good job". Penalty: the teacher corrects her.
  - Goal: sort every shape correctly.

B contrasts this with supervised sorting by colour; the contrast is muddled (section 5). Reinforcement learning is not taught in depth; the terms are for awareness.

### 1.14 01:33:54 to 01:37:30, the job offer table; redundant features (slide 28)

Class exercise on the table: it is supervised; the label is "job offered"; there are four features (the serial number is not one); there are five records, observations or samples.

B: to improve a classifier, add observations and features, and remove redundant features. Which features are redundant here?

- Students suggest aptitude and programming, or say that the job depends on CGPA alone.
- B: in this table, CGPA 8.4 and above means yes, but a rule cannot be read off five rows.
- Training involves trade-offs, such as finding redundant features. B's example is laboratory data with gender, height, weight and BMI. BMI is computed from height and weight, so the three repeat each other.
- B's conclusion on programming skill is unclear (section 6).

### 1.15 01:37:30 to 01:39:47, the used car table (slide 29)

Supervised learning. The label is the price. The features are brand, year, engine capacity, mileage, distance and whether the car was a cab.

How does this differ from the job table? One student says there are fewer records; B says to imagine the rows filled in. Another says classification against regression, which B confirms. Predicting a real value is regression; predicting a category is classification. Q17 comes here.

### 1.16 01:39:47 to 01:42:10, tumour size (slides 31, 32)

Can every tumour over 15.5 mm be called malignant? Students say no: two parameters are needed. B: some large ones are benign (perhaps just a lump), so size alone fails. We learn a function f(x) that separates the classes, with a straight or a curved boundary. Real data is rarely separable by a straight line. Here there is one X variable; there may be a thousand.

### 1.17 01:42:10 to 01:46:07, uses of classification, and failures from biased data (slide 33, then B's own)

Photo tagging: tag a person once and the app keeps tagging them.

The failures:

- About ten years ago a photo classifier labelled Black people as an animal. A student says the cause is the data available. B calls it data bias (too few Black people in the training data), imbalanced representation, and a lack of robustness.
- Similar cases: apps saying Asian people's eyes were closed.
- A recruiting tool at Amazon rejected well-qualified women, because it had learned from mostly male data.
- A UK face recognition tool for identifying criminals falsely matched Black and Asian people more often than white people, for the same reason.
- A student says most companies now filter CVs with AI. B replies: now without bias.

Face recognition does work well now, at airport boarding and office doors. Then B lists document tagging, sentiment and fraud.

### 1.18 01:46:07 to 01:47:09, more than one feature; the list of methods (slides 34, 35)

With tumour size and age, who tells us the f(x), the separating line? With more features the dimension grows, and that is where classification algorithms come in. Of the list on slide 35, all except neural networks are taught in this course.

### 1.19 01:47:09 to 01:51:03, the supervised workflow (slide 36)

The images are apples, pears, tomatoes, cows, dogs and horses. B asks which features to extract. The class settles on:

- colour
- shape (round or oval)
- height
- weight (an apple weighs under about 200 g, an animal much more)
- number of legs (fruit have none)
- shape of the tail

Thickness is rejected, since it is odd for an animal.

The label must also be chosen: two classes (fruit or animal), or six (apple, pear and so on). B calls this "my choice". Then come Y and X1 to X7; train; evaluate along the way; finalise. A new image must go through the same feature extraction as in training, because the model learned from X1 to X7.

### 1.20 01:51:03 to 01:52:05, regression (slide 37)

Examples: sea ice extent by year (mis-heard in the transcript), stock prices, property prices. This is supervised learning that predicts a real value. B calls it a "prediction problem", as against a classification problem.

### 1.21 01:52:05 to 01:55:08, clustering and naming clusters (slide 39)

There are no labels. Whatever the algorithm, the aim is a small distance between points in the same cluster and a large distance between clusters.

How do we know a clustering is right? A person goes back and looks at the points in each cluster. B's example: clusters 1 and 3 turn out to be benign cancers and cluster 2 malignant. Clusters 1 and 3 might then be merged, or kept as three distinct "signatures". Only after this can the clusters be named.

### 1.22 01:55:08 to 02:00:40, hard and soft clustering (B's own)

- Hard clustering puts each point in exactly one cluster.
- Soft clustering gives each point a probability for each cluster (B: 0.3 for one, 0.7 for the other). The point can be assigned later to the cluster with the higher probability.

B repeats this on request (Q19) with five well-known public figures: three cricketers and two politicians. Two of the cricketers also went into politics.

- Hard clustering puts each person in one group.
- Soft clustering, with a Gaussian mixture model or another probability-based method, gives the two cricketer-politicians about 0.5 and 0.5, and a pure cricketer 1 and 0.

The algorithm gives probabilities, not clusters; any cut-off is the user's choice. Q20 and Q21 come here.

### 1.23 02:00:40 to 02:03:47, segmentation and the number of clusters (slides 38 or 30, 40, 41)

Customer segmentation and association rules (diapers and wine, milk and butter) are both unsupervised.

A market can be split into big and low spenders, or into three groups with medium spenders, or into four, five or more. In unsupervised learning we do not know how many clusters to form, and in some domains any number is right.

B's example is the brain. It can be divided into five regions (frontal, parietal, occipital, temporal, cerebellum), and the frontal region again into five or six. Five groups and fifty are both correct; what matters is the question being asked. Choosing the number of clusters is a big problem.

- Slide 40: personalised recommendation, targeted marketing.
- Slide 41: the clustering methods will be taught. Dimensionality reduction is not covered in this course, though t-SNE plots help to look at data during EDA.

B stops here; the next class starts from this slide.

### 1.24 02:03:47 to 02:09:18, closing questions

Logistics (Q22 to Q24), then Q25, Q26 and Q27. Q27 is about the sum of squared errors, which is taught in session 15 or 16.

### What B said comes later

- Week 2 starts from slide 41 or 42 with the rest of module 1: the unsupervised workflow, the reinforcement learning slides, the summaries, semi-supervised learning, how training data is used, tools, the workflow, and the car price demo. Then module 2, on data.
- Module 2 covers preprocessing, EDA and class imbalance, and goes over the names for rows and columns again.
- IID and hyperparameters come later.
- Gaussian mixture models are in the objectives (module 10). The sum of squared errors comes in session 15 or 16.
- Not in this course: semi-supervised learning, neural networks, dimensionality reduction (apart from t-SNE plots for EDA), text and other unstructured data, time series, and deep learning.
- Reinforcement learning appears only as terms. Deep learning and NLP come next semester, and reinforcement learning in the second or third semester.
- Optimisation algorithms belong to a course on graph algorithms and mining.

## 2. Coverage by the current posts

Post numbers: 1 What machine learning is; 2 Rules, or learning from examples; 3 Three kinds of learning; 4 Supervised learning; 5 Unsupervised learning; 6 Reinforcement learning; 7 From data to a model; 8 Lab.

| # | B's topic (time) | Where in the posts | Coverage |
| --- | --- | --- | --- |
| T1 | Course scope: structured data, IID, what is left out (00:24:24) | none | not covered |
| T2 | ML, AI and data science (00:30:46) | none | not covered |
| T3 | Supervised against unsupervised by the label; names for rows and columns (00:37:23) | 1 Samples and features; 3 Tables with and without an answer column; 4 x, y | partly |
| T4 | Applications by domain (00:42:40) | 2 Where machine learning is used | partly |
| T5 | Definition; ordinary programming against ML (01:04:15) | 1 Ordinary programming and machine learning; Three definitions | fully |
| T6 | The pass or fail example of rules against learning (01:08:46) | 1 The difference in code | fully (different example) |
| T7 | Task, performance, experience (01:11:57) | 1 Task, performance and experience; Four examples | fully |
| T8 | Biased data, class imbalance, EDA first (01:14:36) | 2 Why the data matters more than the model; 1 Try it, answer 2; 8 The seven classes, What stratify does | partly, scattered |
| T9 | Spam pipelines and automation (01:18:48) | 2 first four sections | fully |
| T10 | Kinds of application; scale; organ segmentation (01:19:50) | 2 When to use (data too large); Where used | mostly |
| T11 | Why ML (01:22:56) | 2 When to use (three more conditions) | mostly |
| T12 | When to use ML (01:24:05) | 2 When to use machine learning | fully |
| T13 | What makes a 2 (01:24:50) | 2 Tasks defined only by examples | fully |
| T14 | Correlation is not causation; association (01:25:30) | 2 one line on hidden relationships; 5 Association (one sentence on cause) | partly |
| T15 | Three types, slide 27 picture (01:28:38) | 3 Three kinds of feedback | fully |
| T16 | Reinforcement learning: idea, terms, B's examples (01:29:45) | 3; 6 An example, The vocabulary | fully (different examples) |
| T17 | Job table: counting features and samples; improving a classifier; redundant features (01:33:54) | 3 job table; 5 Dimensionality reduction (repeated columns); 4 aside "Getting all eleven right" | partly |
| T18 | Car table; classification against regression; choosing the label (01:37:30) | 3; 4 A data set with an answer column | fully |
| T19 | Tumour size threshold; learning f(x) (01:39:47) | 4 The smallest classifier, demo, Why two mistakes | fully |
| T20 | Uses of classification; failures from biased training data (01:42:10) | 4 Classification (uses); 2 "a model knows only what its examples showed it" | partly |
| T21 | More features; list of methods (01:46:07) | 4 More than one feature; Names you will meet | fully (scope conflict, section 5) |
| T22 | Supervised workflow; feature extraction; choosing the label (01:47:09) | 4 Training, then predicting | mostly |
| T23 | Regression (01:51:03) | 4 Regression | fully |
| T24 | Goal of clustering: intra and inter-cluster distance (01:52:05) | 5 What makes a good clustering | fully |
| T25 | A person names the clusters (01:53:56) | 5 What makes a good clustering | fully |
| T26 | Hard and soft clustering (01:55:08, 02:05:18) | none | not covered |
| T27 | Number of clusters; groups at different levels (02:00:40) | 5 What makes a good clustering | mostly |
| T28 | Unsupervised uses and methods; t-SNE for EDA (02:02:43) | 5 Spam filters, Dimensionality reduction | fully (scope conflict, section 5) |
| T29 | Scoring a clustering: sum of squared errors (02:07:18) | 5 What makes a good clustering (in words); Test yourself 5 | partly |
| T30 | Using existing models and tuning them (01:11:22, 02:06:18) | 7 Whether the list of models is fixed | fully |
| T31 | Preparing data takes most of the time; garbage in, garbage out (00:10:04, 02:00:20) | 2 Why the data matters; 7 The seven steps, step 3 | mostly |
| T32 | Transforming data to suit the algorithm (00:34:11, 01:18:05) | 5 caution on units; 7 house example (scales) | partly |

### What is missing, topic by topic

**T1 Course scope.** Missing:

- What structured data is: a table of rows and columns, as in B's shopping-cart matrix of transactions by items, with 1 for bought and 0 for not.
- That this course works only on such data.
- Which kinds of data and model it leaves to later courses: text, time series, sequences, and deep learning. NLP and deep learning come next semester.

B only names IID and explains it later, so it can wait. Suggest a short paragraph in post 1 or on the week page.

**T2 ML, AI and data science.** Missing entirely. Suggest the standard picture in a few sentences:

- ML is one part of AI.
- AI is the wider aim of machines that reason and act intelligently.
- Data science is about getting insight from data, and overlaps both.

B's sorting of applications into the three is inconsistent (section 5), and is best left out. B's point that some algorithms need the data in a particular form (for example normally distributed) is worth one line, but belongs with T32.

**T3 Names.** The posts give sample, feature, attribute, predictor, label, target, and record (post 1 gives record as the database word). Missing: the other names B uses, which the reader will meet in the course: class label, gold standard, annotations (annotated data), Y variable, X variables, observations.

Also missing is B's point that real data rarely comes with the label column marked: you decide which column is the answer, or, if there is none, you use unsupervised learning. Post 4 says the question decides which column is the target, which is close.

**T4 Applications.** Post 2 keeps the list short by design, which is right. These ideas from B's tour are missing and worth a sentence each:

- **The tolerance for mistakes depends on the domain.** About one false detection in 10,000 is acceptable for card fraud, but not one in 100 million for airport biometrics or military radar. Post 4 (consequence 3 of the threshold) says different mistakes cost different amounts, but not this.
- **A fraud flag starts a human review.** In fraud detection a model's flag starts an investigation by a person, and the bank asks the customer before acting, because a false block costs a good customer. Post 2's paragraph on the domain expert says the same for spam. (See C1 in section 4.)
- **User-based recommendation.** People are linked because they buy alike, and a new purchase by one is recommended to the rest. The posts have association only (post 5). One sentence in post 5's association section would separate the two.
- **Sentiment analysis of very short texts,** with neutral as the hard class. Post 2 mentions sentiment in one phrase.
- **The ethical dilemma of self-driving cars** (whom to protect, and who is accountable). It is one of the "issues" on the agenda and is not in the posts. Optional.

**T5 Definition.** Covered, with one addition. B says the "data and output in, program out" picture describes supervised learning, while post 1 presents it as machine learning in general. A sentence would prevent confusion later: unsupervised learning has no output column, and reinforcement learning has no table at all. Posts 3, 5 and 6 explain them.

**T6.** B's pass or fail example is simpler than post 1's spam code and could sit beside it. Ordinary code averages the marks and applies a cut-off; ML learns from students whose result is known. Optional.

**T7.** Covered. B adds that the score never reaches 100 percent, which post 1 says in other words ("A learned model can give wrong answers").

**T8 Biased data and class imbalance.** One of the largest gaps. The posts touch it in three places:

- Post 2 says wrong or one-sided data is learned faithfully.
- Post 1's answer 2 notes that a fraud detector that always says "genuine" is 99 percent correct.
- Post 8 notes uneven classes and the stratified split.

Missing:

- Class imbalance as a named idea: one class far more common than another.
- B's example worked through: with 9,900 positive and 100 negative records, a model that always answers "positive" is 99 percent accurate and catches no negative case.
- Why accuracy misleads here, and what shows the problem: the count of each kind of mistake (which post 8's confusion matrix gives), and recall for the rare class.
- That EDA comes before choosing a model: count the classes, look at each feature's distribution, and check what the chosen model assumes.
- What is done about it: collect more of the rare class, resample, weight the classes, and split the data in a stratified way.

B says module 2 covers this, so it could wait for week 2. But B raised it in week 1 and two student questions followed, so the reader would want it here. It fits post 2 ("Why the data matters more than the model") or post 4.

**T10.** Missing only B's concrete version of the scale argument (one image can be handled by hand, a photo every minute cannot) and the MRI organ segmentation example. Optional.

**T11.** Missing only "automate the task and reduce human effort", which needs no space.

**T14 Correlation and causation.** Post 2 says relationships may be hidden in data. Post 5 says an association rule does not show that one purchase causes the other.

Missing: the general warning that a pattern a model finds is a correlation, and that a correlation can come from a hidden common cause. B's example, chocolate and Nobel prizes with national wealth behind both, is a good one for this reader. It fits post 2's "three more conditions" or post 5's association cautions. If the diapers story is used, call it an anecdote (section 6).

**T16 Reinforcement learning.** Covered in content. B's lab rat maps cleanly onto post 6's vocabulary table and could be a second example: the agent is the rat, the environment is the cage, the action is running in the wheel when the light is green, and the reward is sugar water. B also uses "goal" (the largest total reward) as a named term; post 6 has it in prose, not in the table. B does not use state or policy.

**T17 Redundant features.** Post 3 shows the job table with no discussion. Missing:

- B's advice for improving a classifier: more samples, more features, and fewer redundant features.
- What a redundant feature is: one that can be worked out from other features, so it adds no information and counts the same thing twice. B's example is height, weight and BMI, where BMI is computed from the other two. Post 5 mentions repeated columns (centimetres and inches) only as a reason for dimensionality reduction.
- What the table itself shows. CGPA alone separates the five rows: 8.4 and above got an offer, and below did not. But a rule read off five rows cannot be trusted. Post 4's aside on memorising eleven tumours makes the same point with another example and could be linked.

**T20 Biased training data.** The second large gap. Post 2 has the principle: "a model knows only what its examples showed it", and "mail from only one kind of user will be learned as faithfully as everything else".

Missing: data bias named as an issue of ML, together with the real cases B gave. They show what unrepresentative training data does to people:

- a photo app that labelled Black people as an animal
- a recruiting tool that learned to reject women
- face recognition with more false matches for some groups

These fit post 4 (after the uses of classification) or post 2. Correct the details B got wrong (section 6).

**T22 Supervised workflow.** Post 4 has the two phases and the rule that the feature step must be the same in both. Missing:

- That a person designs the features. In B's class exercise these were colour, shape, weight, number of legs and shape of tail.
- That the person also chooses how fine the label is: fruit or animal, or six kinds.

Post 4 also does not use the term "feature extraction". Post 5 defines it, but post 4 is where it first applies.

**T26 Hard and soft clustering.** The third large gap: nothing in the posts. Missing:

- Hard clustering: each point belongs to exactly one cluster. k-means works this way.
- Soft clustering: each point gets a degree of membership in every cluster, usually a probability, and a point's probabilities add up to 1 (B's 0.3 and 0.7). Gaussian mixture models are the usual soft method, and they are in this course's objectives.
- Turning a soft result into a hard one: take the cluster with the highest probability, or apply a cut-off. Keeping the probabilities shows which points sit between groups.
- When soft clustering helps: groups that overlap, or cases that really belong partly to two groups (B's cricketer-politicians; a customer in two segments).

Place: post 5, after "What makes a good clustering".

**T27 Number of clusters.** Post 5 says the person chooses two, three or four groups. Missing: B's point that groups can sit inside groups (five brain regions, each split again). So several answers are right, and the right level depends on the question being asked. Post 5 names hierarchical clustering, which produces exactly such nested groups, but does not say so.

**T29 Scoring a clustering.** Post 5 says, in words only, that a clustering is judged by how tight and well separated its groups are. Missing is the sum of squared errors (SSE):

- Find each cluster's centroid.
- Add up the squared distances from each point to its own centroid.
- Add these totals over all clusters.

Smaller means tighter clusters. Its limit should come with it. SSE always falls as the number of clusters grows; it is 0 when every point is its own cluster. So it compares methods only at the same number of clusters, and choosing that number needs more than SSE.

Post 5 already has the centroid and the distance formula, so a small worked example fits. B says SSE is taught in session 15 or 16.

**T31 and T32.** B's "60 to 70 percent of the time" and "garbage in, garbage out" are not in the posts; post 2 says the same in sentences. Missing: that some models assume a particular distribution of their input, and that EDA checks it. This is module 2 territory.

## 3. In the posts but not reached by B in this lecture

B stopped at slide 41 and said the next class starts there.

**Post 1:**

- the driving example (B skipped it)
- the checkers detail and self-play
- "Why data is called experience" and the diabetes table (B's own example was the student table)
- "When there is no data" (simulators, generated data, GANs)

The Java snippets also go beyond A's lecture.

**Post 2:**

- the hand-written filter code and how it grows
- counting words in labelled mail
- the limits of the retraining loop (label quality)
- "Learned systems still contain rules"
- "Judging a mail on many features" (the "90% off" mail, quarantine, sandbox, the domain expert)
- payroll as the case where learning is the wrong tool (B skipped the bullet)
- "Checking whether a model can be trusted" (the test set)

"Why the data matters more than the model" matches what B said at 01:14 in spirit.

**Post 3:**

- semi-supervised learning (B: not taught in this course)
- the word "delayed" for reinforcement feedback
- the side-by-side comparison table (slides 47 and 48, not reached)

B showed the customer table (slide 30) only at the very end, as an example of segmentation.

**Post 4:**

- the notation (x1, y1) to (xn, yn), and y = f(x) as a formula (B said only "learn a function f of X")
- the word parameter
- why two mistakes is the minimum
- the weighted sum and the decision boundary
- binary against multi-class classification (not in B at all)
- fitting and the regression line, and why the closest fit is not always best
- logistic regression's misleading name
- the test set

**Post 5:**

- Euclidean distance and its formula
- the direction of an association rule
- dimensionality reduction in detail, and PCA (B: not in this course)
- the test phase with centroids (slide 42, likely next week)
- spam filters as both supervised and unsupervised
- semi-supervised learning (slide 49; B: not in this course)
- role mining

**Post 6:** everything past the idea and the terms agent, environment, action and reward:

- state and policy
- the loop (slides 44 to 46)
- the worked example
- exploration and exploitation
- delayed feedback and credit assignment
- simulators and self-play
- the design of the reward

Slides 43 to 46 come after B's stopping point, so they are likely in B's week 2.

**Post 7:** all of it (slides 50 to 58):

- batch, mini-batch and online learning
- instance-based and model-based learning
- k-nearest neighbours
- deciding whether to use ML
- the seven steps
- the car price case and absolute error
- training and test sets
- the trade-off between accuracy and interpretability
- where the maths comes in
- tools

There are two exceptions. B answered "Whether the list of models is fixed" through Q14 and Q26. B covered tools in part, naming Colab and scikit-learn in the logistics. B mentioned the train and test split only in passing (three quarters and one quarter). The demo case study on B's agenda was not reached.

**Post 8:** the lab was not done in class. B: labs are self-paced in the lab portal, with four webinars, and all lab sheets can be done by the end of module 4.

## 4. Student questions

There were 27 real student questions: 13 kept, 14 left out. There were also two student contributions that were not questions: C1 is kept and C2 left out.

| # | Time | Question (in my words) | Gist of B's answer | Keep? | Reason | Belongs in |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | 00:07:47 | Whom do we submit assignments to? | Later | Leave | Course logistics | |
| Q2 | 00:18:28 | Which language do the labs need? | Python only | Leave | Course logistics | |
| Q3 | 00:18:58 | Can you recommend a Python course? | A self-paced course was provided | Leave | Course logistics | |
| Q4 | 00:19:34 | Do we need any setup on our own machines? | No; the lab portal, or Colab with scikit-learn | Leave | Tools | |
| Q5 | 00:20:39 | How do I know my section? | Check whose recordings reach your folder | Leave | Course logistics | |
| Q6 | 00:22:42 | Are quizzes and assignments per section? | Common to all, individual | Leave | Course logistics | |
| Q7 | 00:37:23 | When we build models, is that machine learning? | Yes | Leave | A bare yes. Fold into T2 if that is added | |
| Q8 | 00:43:18 | Did you call Siri an AI application? | Yes | Leave | Clarification only | |
| Q9 | 00:46:35 | What about language translation? | "That's unstructured data" | Keep | The answer is too short and could suggest translation is not ML; corrected answer below | T1 scope paragraph (post 1 or week page) |
| Q10 | 00:47:05 | Is marketing also recommendation? | Yes, and market segmentation | Leave | Application tour | |
| Q11 | 00:49:16 | Is fraud detection on a payments app ML? | Yes, prediction problems are ML | Leave | Repeats | |
| Q12 | 01:08:27 | Why does the diagram call it "output"? Isn't it the class label? | It can be the class label; "output" may be misleading | Keep | A terminology confusion a newcomer shares; answer was vague, corrected below | Post 1, Ordinary programming and ML |
| Q13 | 01:09:37 | If we do not write the logic, what exactly do we write in ML? | We apply the right model to labelled data and it predicts; in ordinary code we write the if and else | Keep | The core newcomer question | Post 1, The difference in code (already answers it; add as the natural next thought) |
| Q14 | 01:11:22 | Do ML engineers write the models, or use existing ones? | Mostly existing algorithms, slightly modified; tune the hyperparameters | Keep (with Q26) | Ties to practice | Post 7, Whether the list of models is fixed (covered) |
| Q15 | 01:15:49 | How do we know the data is corrupted or biased? | The 9,900 to 100 class imbalance example; the model always says positive and accuracy still looks good | Keep (with Q16) | Pushes on a limit; not in the posts; answer partly wrong, corrected below | New section, post 2 or 4 (T8) |
| Q16 | 01:17:54 | Is there a checklist that says the output is acceptable? | No checklist; EDA of features and class distribution before choosing a model; module 2 | Keep (with Q15) | Ties to practice | Same as Q15 |
| Q17 | 01:38:56 | Couldn't the brand be the label instead, depending on the use case? | Yes: the problem decides the label; classifying brands makes brand the label | Keep | Good point; already covered | Post 4, A data set with an answer column (could use brand as the example) |
| Q18 | 01:48:09 | Does "shape" cover height and thickness? | Shape is shape; height is a separate feature; thickness is odd for animals | Leave | Part of a brainstorm; adds little | |
| Q19 | 01:56:13 | Please explain hard and soft clustering again | The cricketers and politicians example | Keep | The second explanation is the clearer one | Post 5, new section (T26) |
| Q20 | 01:59:16 | In the end, isn't each point tagged to one cluster anyway? | Eventually, but you keep the knowledge that some points belong to both with high probability | Keep (with Q25) | Pushes on the definition | Post 5, new section (T26) |
| Q21 | 01:59:36 | With millions of points, how do I know whether to use soft or hard clustering? Run both? | There is never one model or one answer: iterate, use subject knowledge, know your data; preprocessing takes 60 to 70 percent | Keep | A trade-off question; answer vague, better answer below | Post 5, new section (T26) |
| Q22 | 02:03:50 | What should we revise before the next class? | Just the slides | Leave | Course logistics | |
| Q23 | 02:04:14 | When are the recording and slides available? | Within 15 minutes | Leave | Course logistics | |
| Q24 | 02:04:28 | Any reading on optimisation algorithms? | Network science; a graph algorithms and mining course | Leave | Off topic | |
| Q25 | 02:05:18 | If a point is 0.5 and 0.5, must it go to one cluster? | If the problem needs one cluster per point, decide those by hand; otherwise assign it to both | Keep (with Q20) | Edge case; answer partly impractical, corrected below | Post 5, new section (T26) |
| Q26 | 02:06:18 | What is the model we train on the features? Are these predefined models we do not build? | They are the existing models taught in this course; we learn what they do and why to use them | Keep (with Q14) | Clarifies what "a model" is | Post 7, Whether the list of models is fixed |
| Q27 | 02:07:18 | How do we measure accuracy in unsupervised learning? | Start from intra and inter-cluster distance; sum of squared errors from each centroid; compare algorithms; taught in session 15 or 16 | Keep | Goes deeper than the slide; not in the posts | Post 5 (T29) |

### Student contributions that were not questions

**C1, 00:49:59 to 00:53:35, kept.** A student who works in risk management describes anti-money laundering:

- Criminals split transfers to stay under the $10,000 reporting threshold, and move money through mule accounts.
- Banks run models over billions of daily transactions.
- Flagged cases are investigated by people, to remove false positives.

B adds the coffee example and the bank's "was this you?" message. Keep this as a tie to practice: a model's flag is the start of a human review, and false positives have a real cost. It belongs with T4, in post 2 (beside the domain expert) or post 4 (beside the cost of each kind of mistake). The student's numbers are garbled (section 6), so do not quote them.

**C2, 01:44:54, left out.** A student says most companies now screen CVs with AI, and B answers "now without bias". This is a comment, and B's reassurance is not something the notes should repeat.

### Corrections and fuller answers for kept questions

**Q9 Translation.** Translation is a machine learning task. Today it is done with neural networks trained on large sets of sentences paired with their translations. It works on text, which is unstructured data, so it is outside this course. It belongs to the NLP and deep learning courses that B said come next semester.

**Q12 "Output".** In the diagram, "output" means the known answers that go with the training data. For classification these are class labels; for regression they are numbers. "Output" is the word that covers both. The program that comes out is the model. The picture describes supervised learning; in unsupervised learning there is no output column.

**Q15 and Q16 Class imbalance.** B treated three different problems as one:

- class imbalance: one class is far more common than another (B's example);
- corrupted data: wrong values;
- biased data: a sample that does not represent the population, as in the photo-tagging case.

B also said the model's "other parameters would come very well". Accuracy does look good (99 percent). But a model that always says "positive" finds none of the 100 negative cases: its recall for the rare class is 0, and a confusion matrix shows this at once.

- How to find it: count the classes during EDA, and judge the model with a measure for each class.
- What to do: collect more of the rare class; resample (repeat rare cases or drop some common ones); give the rare class more weight in training; split the data in a stratified way (post 8).

**Q21 Soft or hard.** A better answer:

- Use soft clustering when groups are expected to overlap, or when the degree of membership is itself useful (for example, a customer who is partly in two segments).
- A Gaussian mixture model gives such probabilities. It can also fit groups that are stretched or of different sizes, which k-means handles poorly.
- k-means is simpler and cheaper on very large data.
- A soft result can always be made hard by taking each point's most likely cluster, so running a soft method loses nothing.
- Trying both and comparing them with a measure of cluster quality is normal practice.

**Q25 A point at 0.5 and 0.5.** Deciding such points by hand does not work at scale. Either keep the probabilities (the point belongs partly to each cluster), or assign the most likely cluster and break ties by a fixed rule. A point near 0.5 and 0.5 is useful information in itself: it sits on the border between the two groups.

**Q27 Sum of squared errors.** B's description is right, with one detail: the distances are squared before adding (B first said "the sum of all those differences").

- In symbols, SSE is the sum over clusters k of the sum over points x in cluster k of the squared distance from x to the centroid of cluster k.
- It is also called the within-cluster sum of squares. In scikit-learn, the k-means "inertia" is the same quantity.
- Its limit: it always falls as more clusters are added, so it compares methods only at the same number of clusters.
- Choosing the number of clusters usually means plotting SSE against the number of clusters and looking for the point where it stops falling quickly (the "elbow").
- Other measures, such as the silhouette score, use the distances inside and between clusters together.

### Questions B put to the class

A's map kept some of the instructor's own questions, so these follow the same rule.

- **Keep:**
  - 01:14:36 "What if the data is biased or corrupted?" It leads to Q15 and Q16 (T8).
  - 01:25:59 "Do countries that eat more chocolate win more Nobel prizes?" Correlation and causation (T14).
  - 01:34:50 "Are any of these features redundant?" Redundant features (T17).
  - 01:43:17 "Why did the photo classifier fail so badly?" Data bias (T20).
  - 01:47:09 "What features can you extract from these images?" Feature extraction as a design step (T22).
- **Optional:** 00:57:24 "What rules would you write to catch spam?" Post 2 already builds the rules, but the class's signs (sender domain, urgency, distress words) could join its list.
- **Already covered:** 01:38:06 "What is the difference between the job and the car problem?" (post 3) and 01:39:47 "Can a 15.5 mm cut-off decide malignant?" (post 4).
- **Leave out:** the rest (what ML is, AI applications, uses by area, counting features and records).

## 5. Where B differs from the posts

1. **ML, AI and data science (00:32:05 to 00:37:07).** B sorts fraud detection, spam and segmentation under data science, and recommendation under ML. Then at 00:49:26 and 00:52:13 B calls fraud detection an ML problem, and spam is the main ML example of the whole lecture. The posts treat spam and fraud as ML, which is the usual view. The sorting should not be copied.
2. **"No human intervention" (01:04:15, and about 01:19:45).** B says ML needs no human intervention and learns new patterns by itself. B's own later remarks contradict this: fraud flags must be investigated by people, a subject matter expert goes back to the data, and a person must examine and name clusters. The posts are right. Post 2 says a person designs and is responsible for the retraining loop, and a domain expert checks hard cases. Post 5 says a person reads the clusters.
3. **T, P and E mapped wrongly (01:11:57).** B says experience is the class label, the task is the unknown data, and performance is the output. Post 1 is right: T is what the system must do, P is how its results are scored, and E is the data it learns from. B's examples straight after are correct. "Experience is labelled data" is close to right for supervised learning, but a checkers program learning by self-play has experience with no labels.
4. **"Prediction problem" means regression (01:51:03 to 01:52:05; also 00:47:24, 00:49:26).** B contrasts a "classification problem" with a "prediction problem". In the posts, both kinds of supervised learning make predictions, and the second kind is called regression. Worth one line in post 4, so the reader recognises B's usage.
5. **"Class label" for a price (01:37:43).** B calls the price the class label. The posts use "label" or "target" in general, and "class" only for categories, which is the usual convention: a number to predict is a target, not a class.
6. **Names for rows, columns and the label (00:39:45 to 00:41:48).** B adds gold standard, annotations, Y variable, X variables and observations. This is not a conflict; the posts lack these names (T3). B's slip that X variables are rows is corrected on the spot.
7. **What the label is (00:38:42, 00:40:47).** B describes the label as a column that "summarises" or "represents" the other features. The posts describe it as the answer to be predicted, which depends on the features. The posts' wording is the one to keep: a tumour's class depends on its size and other features, and does not summarise them.
8. **Semi-supervised learning (00:37:23, 01:28:42).** B says it is not covered in this course. Posts 3 and 5 explain it, from A's slide 49. Keeping it is fine, but the owner may want a note that B's section treats it as outside the course.
9. **Neural networks (about 01:47:05).** B says every method on slide 35 except neural networks is taught in this course. Post 4's "Names you will meet" introduces the list as methods "that come up later in the course", neural networks included. This is a conflict. The week page's "Coming in later weeks" list, which has no neural networks, agrees with B. Post 4's lead-in needs rewording.
10. **Dimensionality reduction (about 02:03:30).** B says it is not covered in this course, except t-SNE plots for looking at data. Post 5 says "PCA has a post of its own later". This is a conflict; check the course handout.
11. **Reinforcement learning in the course (00:28:37, 01:32:53).** B places reinforcement learning in the second or third semester and teaches only the terms. Post 6 says "the algorithms are left for later", which reads as later in this course. Minor.
12. **Supervised against reinforcement on slide 27 (01:31:53 to 01:32:53).** B says supervised sorting goes by colour, the child in the reinforcement picture sorts by shape, and "the learning happens differently". What separates the two is the feedback: marked cups give the answer, and a reward only scores the action. Whether the child sorts by colour or by shape has no bearing on it. Posts 3 and 6 describe this correctly.
13. **Why ML for the Mars rover (01:24:05).** B's reason is the number of images, too many for people to inspect. The slide and post 2 say that no human expertise exists for terrain nobody has seen. B's reason is really the "data too large" condition. Post 2 is closer to the slide.
14. **Regression and the boundary (01:41:52).** B says that "especially with regression" we learn f(x) to separate the classes linearly. Separating classes is classification; B may mean logistic regression. Post 4 is clearer.
15. **Two features (01:46:07).** B says the two-feature tumour data needs "nonlinear separation only", then "linear separation but not a straight line". Slide 34 and post 4 show a straight line separating the classes. B's remark is muddled.
16. **Train and test split (01:17:08).** B says three quarters and one quarter; post 7 says 70 and 30, or 80 and 20. All are common, so no change is needed.
17. **IID (00:25:24).** B says "identical and independent distributed". The term is independent and identically distributed. It is not in the posts.
18. **Units in the tumour example (01:40:25).** B's cut-off is 15.5 mm, while post 4's made-up sizes are in centimetres. No conflict.

## 6. Uncertain

### Mis-heard or garbled terms, with the likely meaning

- "my supervised" (00:37:23) and "Am I supervised" (01:28:42): semi-supervised.
- "IDD": IID.
- "Csis extent": sea ice extent (slide 37).
- "TSNA plots": t-SNE.
- "self start properties": self-star properties (self-configuring, self-healing and so on), a term from autonomic computing.
- "Agency" (00:57:50): urgency.
- "philtre" and "cheque": filter and check (spellings from the transcription).
- "rd": road.
- "Sheep" (01:47:09): shape.
- "Hide fine" (01:48:23): "Height, fine".
- "Tale": tail.
- "Lone Updates": loan approvals.
- "MRA machine": MRI.
- "percentile gyrus": precentral gyrus.
- "Ddguja" (01:45:05): most likely the Indian airport face-boarding system.
- "Club of models" or "club of algorithms" (00:46:27, 01:04:15): several models combined.
- The textbook author's name is mis-transcribed at 00:07:59 and 00:24:24 (not repeated here).
- "Traffic at Tracy", "Maze" and "Music room" (00:35:04 to 00:46:23): chat entries read out loud. The originals cannot be recovered.
- "Code Zero" (00:19:04): the name of a self-paced Python course; unclear.

### Unclear passages

- **01:34:02 to 01:34:26:** the class's counts of features and records are garbled. B settles on four features (the serial number excluded) and five records.
- **01:36:44:** B's conclusion about programming skill is unclear. B says it "cannot be taken as a non-redundant feature", then that it does not decide the outcome because CGPA does. It is not clear whether B meant the feature is redundant, or only weak.
- **00:51:15:** the student's figures on flagged transactions ("500 out of 10,000", then "5200 or positive" out of those 500) cannot both be right.
- **02:00:40:** when B says "this is how it would look like" for customer segmentation, the slide is probably slide 38 (left panel). B then shows the market segmentation table, which is slide 30 in A's deck. Either B's deck is ordered differently or B went back.
- **00:32:05:** the nested-circles picture of AI, ML and data science is on a slide that A's deck does not have. The same may be true of the "filter, funnel, focus" framing and the "to improve a classifier" note on the job table. The student pass or fail table and the shopping-cart matrix seem to be drawn on screen.

### Factual claims by B to check before any of them goes into a post

- **Chocolate and Nobel prizes (01:25:59).** B names Sweden. The usual source is a 2012 note in a medical journal. In it, Switzerland led on both measures, and Sweden had more laureates than its chocolate intake predicted. B's point about a hidden common cause stands; leave the country out or check it.
- **Diapers and beer (01:26:28 to 01:28:21).** B presents this as true, with shops moving their aisles. The story is usually traced to a 1990s analysis of drugstore receipts, and accounts of it say the store never moved its shelves. Use it as an anecdote, if at all.
- **The recruiting tool (01:44:22).** B says the company fixed it. As reported in 2018, the company dropped the tool after finding that it marked down CVs that mentioned women.
- **Photo tagging (01:42:58).** The 2015 case is well documented. B says it was fixed later. The reported fix was to stop the app using the offending labels, not to correct the model.
- **"Eyes closed" for Asian faces (01:43:20).** B is unsure which product. The cases I recall are a camera's blink warning and a passport photo checker; I could not confirm them here.
- **The UK face recognition case (01:45:03).** Too vague to check as stated. In general, higher false-match rates for some groups are well reported for many face recognition systems.
- **The robot vacuum (01:22:56).** A 2015 incident in South Korea was widely reported: firefighters freed a sleeping woman's hair from a robot vacuum. B says she sued the company; I could not confirm a lawsuit.
- **Ride-hailing fares by phone type (00:45:22).** An unverified claim; leave it out.
- **The $10,000 threshold (00:50:22).** In the United States, banks report cash transactions over $10,000, and splitting deposits to stay under it ("structuring") is itself an offence. The student's account is broadly right; the threshold applies to cash transactions.
- **Grammar in spam (00:57:54).** B says spam seldom has grammar errors. That is an opinion; common guidance still lists poor grammar as a sign of phishing. Leave it out.
