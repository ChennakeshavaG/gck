# Transcript: Machine Learning, week 2 (lecturer B)

Lecture held 2026-10-31, the rest of module 1, then the start of module 2 on data, 00:00:18 to 02:07:45. Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named. Slide numbers up to 01:24 refer to week 1's `slides.md` (module 1 deck). From 01:24:47 the instructor is on the module 2 deck (`slides.pdf` in this week's folder), described in `[on screen: ...]` lines.


---

## Part 1 of 6 (00:00:18 to 00:19:19)

Machine Learning, week 2, lecturer B, held 2026-10-31; the module is not known yet. This part is a recap of week 1 that becomes a longer look at unsupervised learning. The instructor goes back over supervised learning, then the goal of clustering, why every set of clusters needs a person to check and label it, and the difference between hard and soft clustering. Student questions lead to two brain-region examples: one on when hard or soft clustering fits, one on why the number of clusters has to be decided before clustering starts. She then repeats the week 1 examples (market segmentation, association rules) and goes through applications and techniques of unsupervised learning. She is on the week 1 deck throughout, around slides 33 to 42. The greetings at the start are left out.

### Recap of the last session

[Instructor asks] [00:01:13] What does the class remember from the last session: any term, word or example?

[Class] [00:01:35] One student summed it up: the session began with what ML is, why it is needed and where it can be applied, then went into the types of ML (supervised, unsupervised and reinforcement learning), with examples and use cases.

[00:01:56] The instructor agreed. The last session covered what ML is, when and where it is used, and its types. For supervised learning, the class saw what it is, when to use it, and that whether there is a class label depends on the problem being solved; without a class label, the model is unsupervised. Within supervised learning, a model that predicts the label of a class is a classification model, and a model that predicts a numerical (real) value from the data is a regression model. The class also saw a few applications of supervised learning (probably slide 33, classification applications).

### Unsupervised learning: the goal of clustering (slide 38)

[00:02:59] In unsupervised learning there is no label known in advance for the data. The data points are collected and grouped ("clubbed") into clusters. When grouping them, the aim is for the intra-cluster distance (between points in the same cluster) to be small and the inter-cluster distance (between different clusters) to be large. That way similar data objects come close together and dissimilar ones [unclear: she said "similar" both times; the second must mean dissimilar] move away from each other in the Euclidean space. The slide shows this in two dimensions. (She also paired "density" with distance here, saying intra-cluster density should be less and inter-cluster density more. As stated that reads as a slip: points inside a good cluster are packed densely.)

[00:04:02] Only when this holds can the right clusters be found. Otherwise the clusters overlap and there are problems assigning points to clusters. Even when intra-cluster distance is small and inter-cluster distance large, there are no class labels, so someone still has to look at the clusters, monitor them and give them the right labels. Sometimes, as in the example on screen (probably the clusters on slide 38), two clusters found by the method may have to be merged into one. So the clusters from unsupervised learning always need further investigation before the final cluster assignment can be made.

### Hard clustering and soft clustering

[00:04:02] Everything above is hard clustering, where each data point belongs to one cluster. There is also soft clustering, where the same data point can belong to two classes.

[00:05:05] There are two ways to do soft clustering. The first is to assign the same data point to two clusters when the domain calls for it, as in the example she gave before of a famous cricketer who is also a politician: he belongs to both the politics domain and the sports domain. The second is to use thresholds. Soft clustering mostly uses probability-based models, such as [unclear: heard "like graph", perhaps graphical or graph-based models] Gaussian mixture models [heard: "Gaussian mixed models"]. A probability is a value between 0 and 1, so with that value in hand a threshold can be applied, or a new threshold chosen, and the data points divided on it. That turns the result into hard clustering.

[00:06:07] This course will say almost nothing about soft clustering. Unsupervised learning gets only one session, and most of the methods used are hard clustering. The instructor raised it so that the class knows unsupervised learning is not always hard clustering: there is room for soft clustering too. [unclear: she began "So, a few weeks" and was cut off by a question.]

[Q] [00:06:38] A student asks: the difference between hard and soft clustering is clear in theory, but how are they represented mathematically?

[A] [00:06:58] The choice of hard or soft clustering comes from the problem being solved. If the problem needs each data point placed in exactly one cluster, hard clustering is used. Hard clustering methods include k-means, DBSCAN [heard: "dcb scan"] and hierarchical clustering. (She was cut off before the soft case, and the mathematical representation itself was not addressed.)

[Q] [00:07:26] The student suggests that for decision models, such as a classification, where one wants a definite solution, hard clustering would be chosen over soft clustering with its probabilities and confidence.

[A] [00:07:47] That cannot be said in general. The problem being solved has to decide; there is no strict line saying only hard clustering is to be used in such a case.

[Q] [00:08:01] The student asks whether hard clustering has any benefit.

[A] [00:08:04] The instructor answered with an example, sketching brain regions [on screen: a hand sketch of a brain, divided into left and right halves]. Separating the regions of interest into the left side and right side of the brain is purely hard clustering: this is the right side, this is the left. But on the same brain surface, grouping the regions associated with the senses (the sensory regions) gives clusters that lie across both the left and right sides. The data is the same: the same brain, the same patient data, the same regions of interest. As the data is looked at in a different way and a different question is asked of it, the method has to change. The student said this was clear.

[Q] [00:09:08] The student then asks an off-track question. There are different kinds of models now: generative models such as the GPTs, and more specialized ones such as decision and "thinking" models. Is it right to see it this way: hard clustering applies to generative models, while decision models are more like soft clustering, giving an intuition with probabilities and confidence and leaving it to the user to interpret, whereas hard clustering is like a judge that gives the answer straight away ("this is left, this is right")?

[A] [00:10:03] The instructor said it is not a bad way to take it, and it would be right if a case study or an application were brought to show the understanding is correct.

### Hard or soft, the number of clusters is decided first

[Q] [00:10:03] A student wrote in the chat that in hard clustering the number of clusters is fixed, and in soft clustering it is flexible.

[A] [00:10:03] No. Clustering starts with deciding how many clusters to make from the data, the number K, and that is very difficult to work out. Whether the clustering is hard or soft, the number of clusters has to be known first. The instructor repeated an example she believes she gave in the last class. At a high level the brain divides into five regions: frontal, parietal, temporal, occipital and cerebellum. Each of these can be divided further; the frontal region alone divides into prefrontal, postfrontal [unclear: "postfrontal" is not a usual term; perhaps posterior frontal], superior frontal and so on.

[00:11:08] Suppose six clusters were made from this data. One of the five main regions would then have been split into two. This is found only after inspection, which is why clustering is always followed by human interpretation: a person has to investigate. On inspection, all the other regions sit at one level of the hierarchy, but one region, say the occipital, has been split into two and sits at a different level. That is wrong, so the two would be merged back and the data called five clusters.

[00:12:09] So for clustering, the number of clusters has to be known already. A supervised model does not have this problem, because the number of categories in the class label gives the classes. For an unsupervised model, the number has to come from the problem being solved. (The student who wrote in the chat seems to have agreed, and she thanked them.)

### Customer segmentation and association rule mining (slide 39)

[00:12:09] The examples of unsupervised learning from the last session were customer segmentation and association rule mining. Association rules are patterns such as: people who buy bananas also buy milk, or people who buy milk and bread always buy cheese. Another was from the last class: on Friday evenings, young couples who buy diapers also buy wine. All of these are association rule mining, which comes under unsupervised learning.

### Market segmentation and the number of groups (slide 40)

[00:13:09] The next example is the one where the question of K came up: how many groups to form from the data, and what the right number is. Whether two, three or four groups is right is not known in advance. It depends on the level at which one wants to see the clusters in the data. Unsupervised learning always comes with investigation afterwards: getting the clusters does not mean the work is done, and the clusters have to be examined further.

[00:14:11] The features here are family income, number of visits in a month, and average money spent in a month. The objective is to segment the market: look at the data samples and segment the market based on the number of visits, income and average monthly spend. If one of these variables, such as number of visits or family income, were treated as a class label, the problem could still be called a supervised model. But the topic here is unsupervised models, so none of them is a class label.

[00:15:12] The market is segmented on income, number of visits [unclear: she also said "number of tours in a month", probably the same visits] and average money spent in a month. This is an unsupervised learning example.

### Applications of unsupervised learning (slide 41)

[00:15:12] Personalized recommendation: recommendations based on user behaviour and personal preferences, such as what people like and dislike.

[00:15:12] Targeted marketing, which can be market segmentation. Once the market segments are known, for example who the young parents are, the store knows how much stock to keep. Knowing the segments also explains why the wine aisle is placed right next to the diapers aisle: that is the association, and the store wants customers to find the items easily, so it arranges them that way. All of this is possible only because the store knows who its target customers are.

[00:16:13] Spam filtering, which can be debated. If there are labels, it is a supervised model, and the instructor accepts that. Without labels, the model has to learn from the patterns [heard: "buttons"] in the data, grouping emails by their content into clusters, here only two: a spam cluster and a no-spam cluster. If labelled data is not available, an unsupervised model can at least cluster the emails into spam and no spam.

[00:17:15] After clustering, the emails in each cluster are investigated. If most of one cluster are spam, it is named the spam cluster; if most of the other are not spam, it is named no spam. Spam filtering is mostly done as a supervised model. But when there are no labels, or a supervised model is not wanted, the patterns in the data can still be learned, all the emails clustered into two, the clusters investigated, and each named spam or no spam.

[00:18:16] Content management, with Google News as one big example. Google News is very well organised and uses a tree-based visualization: blocks laid out in rectangles, and clicking a block opens several subsections of the same class. (She ran on into "campaigning", the slide's next item, without explaining it.) All of these are applications where data points are grouped when there is no class label, and that is called an unsupervised model [heard: "supervised model"].

### Unsupervised learning techniques (slide 42)

[00:18:16] Examples of methods are k-means clustering, DBSCAN [heard: "DB scan"], spectral clustering, hierarchical clustering, expectation maximization and so on. The class will learn a few of these in this course. (The slide lists k-means, hierarchical clustering and expectation maximization; DBSCAN and spectral clustering were added in speech.)

[00:19:19] Beyond clustering there is exploratory data analysis, because real world data usually comes with very high dimensions (the slide's second heading is visualization and dimensionality reduction).

[Q] [00:19:19] A student wrote in the chat about not wanting a supervised approach, or taking an unsupervised approach, for spam [unclear: read out only in part; whether the student favours or rejects the unsupervised approach is not clear].

[A] [00:19:19] The instructor asked the student to explain. The part ends here, mid-exchange; the reply falls in part 2.

---

## Part 2 of 6 (00:20:06 to 00:41:48)

Machine Learning, week 2, lecturer B, held 2026-10-31. This part begins in the middle of a discussion on whether spam filtering is supervised or unsupervised: at the end of part 1 a student wrote in the chat that they would not take an unsupervised approach to spam, and the instructor asked them to explain. The instructor is still on the week 1 deck ("M1: Introduction"), slides 41 to 50. The part covers spam filtering done both ways, why spam filters sometimes fail, dimensionality reduction, the unsupervised learning workflow with cats and dogs, reinforcement learning with its terms and three examples, the summary and comparison of the types of learning, and the start of semi-supervised learning with an MRI example.

### Spam filtering as a supervised and as an unsupervised problem (slide 41)

[Q] [00:20:06] The student who raised it in the chat says the spam filtering example confused them, because spam or not spam is the label that has to be derived.

[A] [00:20:10] Somebody has to give the label for at least a few emails. The model then learns from the labelled data. When a new email comes without a label, the model checks it and sends it to either the inbox or the spam box. That is how the spam or not spam problem is solved in real-world cases.

[Q] [00:20:42] The same student asks: so in most cases we start with supervised learning, and after that do A/B testing with unsupervised data?

[A] [00:20:54] The instructor says this is explained in later slides, but explains it now, drawing with a pen. [on screen: a hand drawing of an email data table, emails as rows, features as columns and a spam / no spam label column, feeding a model, with a new email passed through the model] In supervised learning the data comes with its class label: here, whether an email is spam or not spam, yes or no. Take an email data repository. Features are extracted from the emails, and the data is laid out as a table with emails on the rows and features on the columns, with the label as one more column. Some model (she does not name one yet) learns from these features to say whether an email is spam or not. That is what is traditionally done in supervised learning. When a new email arrives in the inbox, it goes through the model that has already learned, and the model gives it a label. Based on the label, the email is kept in the inbox or moved to the spam box.

[00:22:32] This is the real case that everyday email boxes use, and it is fully supervised learning. When spam filtering was listed under unsupervised learning, the starting point was a problem with no class label, only a set of emails. That is why she called it debatable: one can argue that spam filtering is not unsupervised learning. Suppose there is no class label, only a database of emails, and the task is to cluster them into spam and not spam. Features are extracted here too, and a table is made the same way, with emails as rows and features as columns, but this time the data is clustered.

[00:23:35] For example, with 50 emails, the data is clustered on the patterns seen in the features, and the result is two clusters, of 30 and 20 emails [heard: "3020"]. Each cluster is then investigated. Most of the emails checked in one cluster are not spam, so it is called the no spam cluster. Most of the emails checked in the other are spam, so it is called the spam cluster. She contrasts this with the left-hand side of her drawing, the supervised set-up explained first: the clustering approach is not supervised learning. The student says it is clear now.

### Why spam filters sometimes fail, and whether a model can learn without examples

[Q] [00:24:21] A student comments in the chat that Gmail's spam model is sometimes bad.

[A] [00:24:21] Spammers are very clever, as fraudsters are. The model learns some pattern, and before it relearns, the spammers come up with new tricks. Eventually the model converges again, as students may have noticed. Today's session shows how it converges, through the different types of learning: batch learning, mini-batch learning and online learning (slide 51).

[Q] [00:24:21] A question from the chat: can the model be taught without sample emails?

[A] [00:24:21] No. Without seeing the patterns, no model can learn anything. In online learning the model learns progressively, one record at a time, but it still has to see the data and learn from it. This comes later in today's session.

### Dimensionality reduction (slide 42)

[00:25:23] Back to dimensionality reduction: for visualisation and exploratory data analysis there are methods such as PCA (principal component analysis). PCA is not taught in this course, but students should know such methods exist. Real-world data comes with a huge number of dimensions, and not all of it can be used. Gene data is one example: each human has about 22,000 genes. If humans are the rows and genes are the columns (the features), that is a lot of dimensions, for example 500 humans and 22,000 genes. In such cases the dimensions of the data have to be reduced. This is not done at random: it has to be a careful decision.

[00:26:24] Methods such as PCA and t-SNE [heard: "DNS"] help reduce the dimensions and also help visualise the data, so that one can judge rationally whether the reduction applied makes sense.

### The unsupervised learning workflow: cats and dogs (slide 43)

[00:26:24] The picture of unsupervised learning works the same way as the one for supervised learning. Supervised learning starts from labelled data; unsupervised learning starts from unlabelled data. Features have to be extracted from the data. Here the data is pictures of cats and dogs, so the features could be colour, face dimensions, the distance from nose to eyes, eye colour and height.

[Instructor asks] [00:26:24] Can anyone think of other features for the cats and dogs data?

[Class] [00:27:36] Students call out nose shape [heard: "No shape"] and ear shape [heard: "Your shape"], which the instructor accepts. Another student says something heard as "Page land" [unclear: probably tail length], and the instructor adds weight. The student then says tail length, which she also accepts.

[00:27:55] Domain experts could name a few more. The point is that the image data cannot be used as it is, so features are extracted, as in the supervised model. Once the features are known, the next step is to apply the right model: an unsupervised model, a clustering algorithm. It gives two clusters. One cluster is all cats, so it is called the cat cluster. In the other, most of the data points are dogs, so it is called the dog cluster. Unsupervised learning also has a test phase. Learning from the existing data is the training phase [heard: "test phase", probably a slip]. Given a new cat or dog image, the model has to assign it to the right cluster: given a cat, it should not answer cluster 2.

[00:28:56] It does this with centroid-based measures, which the course covers later. A centroid is simply the centre of a cluster: for a group of data points, it is the point that all of them lie close to. [on screen: she appears to sketch a group of points and its centre] (Slide 43 says the new image is assigned to the cluster whose centroid is closer.)

### Reinforcement learning: agent, environment, action, reward (slides 44 and 45)

[00:28:56] Reinforcement learning was discussed a little more in the last session, with the example of a rat running in a wheel, and of a girl sorting buttons by colour and shape. The same idea applies here. [unclear: the captions have her say twice that reinforcement learning "is done on label data" with "some ground truth" available, and then that the agent does not learn by using labelled data but step by step; slide 44 says the agent learns without any labelled data.]

[00:29:58] An agent, or algorithm, has to learn by trial and error. It learns step by step, the way babies learn: they fail, try the same thing again, and learn. In the same way the lab rat got its incentive when it did the right thing. Reinforcement learning models work on simple appreciations (rewards) and penalties: if the agent does the right thing it gets an appreciation, otherwise a penalty. The terms to know are the agent, the environment it works in, the action, the reward, and how to maximise the reward.

[00:31:02] In the self-driving car example, the agent is the car and the road it drives on is its environment. The action is to follow the instructions: if the signal is green, go straight; if it is red [heard: "ready"], stop. If the car follows the instruction it might get, say, 20 points; otherwise a penalty of minus 100. The overall goal of the self-driving car is to maximise its total reward. Reinforcement learning is all about this.

### Reinforcement learning example: a dog fetching a ball (slide 46)

[Instructor asks] [00:31:02] What is the agent in this example?

[Class] [00:31:56] A student answers that the dog is the agent. It is being taught to fetch the ball. If it fetches the ball it gets a reward [unclear: heard "which is a won", probably "a bone", as on slide 46]; if it fails, the penalty is that it does not get the reward. The instructor agrees.

[Instructor asks] [00:32:12] What is the goal here?

[Class] [00:32:17] To increase the reward. The instructor adds: to get more bones [heard: "Think more bones"].

[Q] [00:32:25] Another student asks: this is a real example where we teach the dog, but for the model on the previous slide, if we use this reinforcement learning approach, who gives the reward when it is implemented?

[A] [00:32:42] There is a full session on reinforcement learning later in the course, where the class will learn how the rewards, penalties and models work. It is a fairly long topic. For now, understand it in theory.

### How reinforcement learning differs from supervised and unsupervised learning

[Q] [00:33:02] A student asks what the main difference is between the two kinds of learning just covered and reinforcement learning.

[A] [00:33:15] Reinforcement learning does not depend on whether class labels are available. Its main objective is to maximise the goal, by continuing to use existing models and making them maximise it. Many students may have heard of boosting and bagging models, and she says all of them come under reinforcement learning. It keeps going with several models, an ensemble, and does not stop after one. [note: boosting and bagging are usually described as ensemble methods for supervised learning, not as reinforcement learning; recorded as said.]

[Q] [00:33:53] A student, saying it is off topic, mentions freelance and other jobs whose main role is to teach a model: to keep teaching it to pick the right thing or give an accurate answer. Is that the same thing?

[A] [00:34:20] To her knowledge, yes, it is the same. She checks that the student means agents, and the student says yes, jobs where people teach the agent. She confirms that this is all reinforcement learning.

### Reinforcement learning example: the robot, the fire and the water (slide 47)

[00:34:39] This example is the same idea in pictures. A robot is being trained. Its objective, for the best performance, is to reach the water and not the fire. If it reaches the fire it gets minus 50 points; otherwise it might get plus 50 or plus 100 points. Students can remember this example or the self-driving car, whichever is easier. The core of reinforcement learning is the same in both: maximise the reward.

### Summary of the types of learning (slide 48)

[00:34:39] The summary picture, a tree, shows the categories again. The class has not gone deep into any learning model yet: so far it has only seen the categories and the possible ways of solving problems. In supervised learning, predicting a continuous target variable is called regression, and predicting a category is called classification.

[00:35:39] In unsupervised learning the target class label is unknown, and the data points can still be grouped. This is clustering, and its objective is a low intra-cluster distance (points in the same cluster are close together) and a high inter-cluster distance (different clusters are far apart). She said "density or distances"; slide 38 says intra-cluster distances are minimised and inter-cluster distances maximised. Association mining is also part of unsupervised learning. It is used for market analysis or transaction analysis, for market or customer segmentation, with association rule mining procedures such as the FP-growth [heard: "Fp growth", later "fdfde growth"] and Apriori [heard: "a priori"] algorithms. Association rule mining is not part of this course, but students should at least know the names. These two are the textbook algorithms, and many improvements have been built on top of them.

[00:36:40] Semi-supervised learning, also on this slide, has not been discussed yet. It is not taught in depth in this course, but she will quickly show one example today. Reinforcement learning, the last branch, has had enough examples: it works by optimising, or maximising, the goal.

### Comparison of supervised, unsupervised and reinforcement learning (slide 49)

[00:36:40] The same material is set out as a table [heard: "Tableau format"]: when something is called supervised learning, the types of problem solved by supervised, unsupervised and reinforcement learning, the type of data, and training. There is no training for unsupervised and reinforcement learning: in reinforcement learning, the agent learns as it keeps working. Training in advance is needed only for supervised learning approaches. (Slide 49's training row reads "External supervision" for supervised learning and "No supervision" for the other two.) The table is a summary for reference.

### Semi-supervised learning: costly labels, and an MRI example (slide 50)

[00:37:41] In many practical cases, getting the label for a data point is very costly. She gives the example of MRI images, though she does not remember whether she gave it before. MRI images of the human body, the brain or any other part are taken from left to right, top to bottom and side to side. Picture a thin scanning machine passing from one side of the head to the other, from the top of the head to the bottom, or from the front to the back.

[00:38:45] That is exactly what an MRI machine [heard: "mission"] does: it scans slice by slice in all three dimensions. The three views are called sagittal, coronal and axial. These are the technical names, but they are simply slices of images taken left to right, top to bottom and front to back through a three-dimensional volume, and that is what MRI imaging is. The thinner the slices, the better the three dimensions can be understood. If there is a tumour, its beginning, depth, width and end have to be found, so the slices [heard: "lysis"] have to be as thin as possible.

[00:39:46] An MRI of one subject's brain, even taking only 100 images for each view, gives 300 images. There is no shortage of subject matter experts (SMEs), but the labels have to come from an SME [unclear: she then said "that is where supervised and unsupervised coming into picture"]. About two years ago, an SME charged $20 to label one patient's data. The whole data set cannot be understood from one patient's labels [unclear: heard "by understanding once it be patient"].

[00:40:47] So getting labels is a very costly affair. That does not mean there is no labelled data at all. Historical data sets have some labels, but the new samples have none, which is common in brain studies, CT scans and PET studies [heard: "pet studies"]. Some open source data sets have highly curated labels. Take brain MRI [heard: "MRA"]: there may be labelled data from two years ago, but in those two years the radiology centre has collected data on about another 3,000 subjects. Those 3,000 subjects' data should not be thrown away in favour of the two-year-old data.

[00:41:48] This is especially true for sensitive conditions such as ADHD or stress-related diseases, where the new cases [unclear: heard "new issues"] and new data cannot be discarded. When labels for the data cannot be obtained, semi-supervised learning models are used: they use the existing historical data with its labels together with the new data without labels.

[The part ends here, at the end of a sentence but in the middle of the semi-supervised MRI example; a student's question on whether historical data is reliable opens part 3.]

---

## Part 3 of 6 (00:42:18 to 00:59:16)

Machine Learning, week 2, lecturer B, held 2026-10-31. This part opens with student
questions on the brain scan example of semi-supervised learning that ends part 2: whether
old labelled data stays reliable. The instructor then shows how semi-supervised learning
classifies one new point, with Google Photos as the everyday example, and moves on to the
types of learning by how training data is used: batch, mini batch and online. She quizzes
the class on which type suits which application, and a student presses her on fraud
detection. The part ends mid-answer.

### Is old labelled data still reliable? (questions on the brain scan example)

[Q] [00:42:18] A student asks whether it is unreliable to use historical data all the time.

[A] [00:42:26] The data is old now, but the instructor would not call it completely unreliable: it is reliable. What may be missing is that new causes of stress and anxiety might not have existed two years back.

[Q] [00:42:40] The same student goes on: for brain scans and stress, historical data can certainly be used, but some cases, such as current market trends or stress after COVID, are different. How is the clustering managed in that kind of situation?

[Q] [00:43:10] The instructor restates the question: is it always necessary to bring in new data points, or are the old data points enough? The student agrees, and adds: what if the old data is redundant and cannot be used? Is spending money again on new data the only option?

[A] [00:43:34] In this example the instructor is assuming that class labels already exist. When she says the labels exist, the class should picture them as gold standards: certainly correct, with no redundancy and no bias in the data points. Perhaps $20 was paid for each data annotation and real labels came back, so the data can be trusted blindly. That is the data she starts from. But even trusted data cannot be used forever. If the model cannot generalize to address new problems, then whatever was learnt from the old data with the old model becomes null and void. Real-world data never arrives in the same setup.

[00:44:36] Data always comes with new nuances. Saying every day may be an exaggeration, but every year or so the data brings new learnings and new patterns.

### Semi-supervised learning: classifying one new point (slide 50)

[00:44:56] Back to semi-supervised learning. The bottom line is that some data points have labels and some do not. How is semi-supervised learning done? The instructor does not bother much about the data points without labels. She keeps everything ready and waits. Suppose she wants to classify one data point, to know which class it belongs to. Then she applies some model. For ease of understanding she uses K nearest neighbours, with three nearest neighbours. She computes the distance from this point to every other point. If two of the three neighbours say the point belongs to the square class, she assigns it to the square class.

[00:45:58] She is not relearning or doing anything else. She simply waits, and the moment she wants the class of a data point, she starts exploring methods to find the class of that one data point only. That point is the focus of interest. Is the label information used? Yes. At the same time, not all of the label information is used. That is why it is called semi-supervised.

[00:45:58] An easy example is Google Photos. There is no need to tag a person's name in every photo. The user tags the person in the first one or two photos, and then Google tags that person's name automatically in any image uploaded later. [00:46:58] That is Google's semi-supervised learning at work. It extracts the features of the faces, knows which labelled data a face matches, and gives that label to the new, unknown image of that person.

[Q] [00:47:27] A student asks whether this case is a classification problem.

[A] [00:47:34] It is neither clustering nor classification. She could not call it classification, because labels do not exist for all the data points. [unclear: heard "I could now call it classification"; from the reason she gives, she means "could not"]

### Types of learning by how training data is used: batch learning (slides 51 and 52)

[00:47:50] There are a few types of machine learning model based on how the training data is used. A machine learning model always comes with some training data: existing data is needed to learn from. When all the available data points are used to train the model, it is called batch learning. No data is held back. As said earlier, the moment data is available it is cut into training and testing data. For now testing data is set aside, and only training data is discussed. Using all of the training data, with nothing kept aside, is batch learning.

[00:48:51] Batch learning is computationally intensive and takes a lot of time and computing resources [heard: "devices"]. Even with the easiest model, the highest accuracy or the best precision is not reached in one go. The model has to be evaluated, and for that its parameters have to be tuned again and again, like tuning a radio until it finds the right frequency. Only then is the model frozen, and from there it can be used on further, unseen data. If the whole data is used, say 50 gigabytes of real-world data, imagine the cost, the time and the resources needed to do this learning every time. [00:49:53] Even after a simple parameter change, the model has to be retrained. So it is a very expensive job.

[00:49:53] Batch learning is typically done offline. First the model is built offline, and once everyone is happy with its performance it is launched into production, with no new learning involved. Once in production, it is only applied to new data to give labels. So this approach does not suit live streaming. When new data comes in continuously, like stock market data, which is live streaming data, this model would not help. Incremental learning is needed there, or at least mini batch learning [heard: "many batches learning"]. If the data keeps changing, the choice is mini batch or online learning.

### Mini batch and online learning

[00:50:58] In mini batch learning, as the name suggests, batches of the data are used: a subset of the available data at a time. Perhaps every fortnight, every week, or at the end of every day, all the data collected is treated as one batch, and that batch is applied to the learned model. That is mini batch learning.

[Q] [00:51:33] A student asks what is meant by "the data keeps changing". Data always changes; isn't it a variable of time?

[A] [00:51:44] Not every data set is a variable of time, but the instructor accepts the argument: temporal data is a variable of time. What she meant is that the data keeps flowing in continuously. A stock market model can be learnt and launched on the last [unclear: heard "NES"; perhaps "N years'"] data, but that is not enough, because it is temporal, time-variant data. New trends appear: the moment a prominent politician says something, a new trend follows in the stock market. In that situation she cannot put the new data into the original repository and relearn, retrain and do all that heavy work one more time. So what is to be done?

[Q] [00:52:39] The same student says there are two kinds of variability. Textbook data rarely changes, so it can use batch learning. Transactional data varies with time: the data changes, though the nature of the data may or may not change. But with the talking points the instructor mentioned, such as the politician's statement, there is unpredictability. Are the dimensions changing too, and not only the data?

[A] [00:53:06] No. The politician says something, but the feature extraction step does not change. What changes is the patterns in the stock market. The politician's feelings and text notes are not taken into account, because the model is predefined. The feature extraction step is fixed. She only meant the variability that appears in the market.

[Q] [00:53:35] The student sums up: transactional data will mostly fall under mini batch or incremental learning, and textbook data, which is actual facts to learn from, can mostly use batch learning.

[A] [00:53:40] The instructor agrees: mini batch [heard: "In the batch"] and incremental, correct. She will give examples, and the class can name the type each one falls under.

[00:53:50] Going back to mini batch learning (she said "batch learning", but the periodic retraining she describes is mini batch): the model can relearn every week, at the end of every day, or every fortnight. That is entirely the designer's choice. When is it called mini batch? How much data has to accumulate to count as a mini batch? The alternative is to keep learning incrementally: each data point is fed to the model as it comes, continuously. That is online learning.

[00:53:50] Mini batch and online learning share a problem: how are the model parameters updated? As new patterns evolve, the model parameters may need to be redone, so they have to be updated here too. If needed, learning becomes a continuous process. Mini batch is simply periodic, and online is incremental. That is the only difference.

### Which type of learning suits which application

[Instructor asks] [00:54:51] Stock price prediction: which learning is preferred?

[Class] [00:54:59] Incremental. The instructor agrees: incremental, that is, online.

[Instructor asks] [00:55:00] Spam email?

[Class] [00:55:08] Mini batch.

[00:55:10] For spam email, either batch or mini batch could be taken. But one of the students said earlier that Gmail has a terrible time with batch learning, so the instructor settles on mini batch.

[Instructor asks] [00:55:18] Netflix?

[Class] [00:55:27] Streaming is incremental. The instructor agrees: the Netflix streaming application is incremental, online learning.

[Instructor asks] [00:55:28] Fraud detection?

[Class] [00:55:39] One student says that, the way security works nowadays, it needs to be incremental, though batch and mini batch should also serve [heard: "miniva should survive"].

[00:55:47] The instructor would go for mini batch at least, given the level of fraud. Online would be a little too much, she feels. The student agrees.

[Instructor asks] [00:55:55] A recommendation model?

[Class] [00:56:00] Answers differ: one student says incremental [unclear: heard "Any increment"], another says mini batch, a third says batch.

[00:56:02] The instructor says mini batch would also serve, and batch would be fine too. It depends on what is being recommended. Recommending stock prices needs mini batch or online learning. Regular recommendations, such as movies or books, can use batch or mini batch.

### Fraud detection: starting from historical data, and new categories

[Q] [00:56:28] A student asks about the fraud detection example [heard: "4th of 1 example"]: it cannot be done with incremental learning, can it? It should be batch or mini batch, because before any transaction happens the model has to be trained with the data already held. Training cannot be based on incremental data alone.

[A] [00:56:57] Batch, mini batch and online learning all have to start from historical data. Only later does the model become mini batch or online. The first cut of the model has to be made on historical data. For fraud detection she chose mini batch or online because fraudulent behaviour keeps evolving.

[Q] [00:57:20] The student goes on: with what the model learnt from historical data, any transaction in the incoming data can be categorized as A or B. But the model cannot be taught to put a future or current transaction into a new category C. It can only label A or B.

[A] [00:57:54] That comes under incremental learning. While doing mini batch learning, the parameters should also be tunable. The batch learning done over time may become null and void for cases like fraud and spam detection. Still, it is the base, so it can stay. In any case the model is not retrained once it has been trained. The instructor says she has never used mini batch or online learning herself, and is speaking from theoretical knowledge only. In mini batch learning, if she is not wrong, a batch holds no more than 32 data samples: 32 samples per batch is what is usually taken. She noticed this in a paper she read a few days back. There is a big study on how many data points to take per batch in mini batch learning.

[Q] [00:59:00] The student says the question was whether the new kind of fraud can still be put into a category C. The instructor asks whether the student means with online learning or not, and the student says with online learning.

[A] [00:59:16] She begins: her reason for choosing online learning for fraud detection is very ...

(The part ends mid-sentence at 00:59:16, as the instructor starts to give her reason for choosing online learning for fraud detection. Part 4 continues the answer.)

---

## Part 4 of 6 (00:59:23 to 01:19:01)

This part continues the talk on batch, mini batch and online learning for fraud detection (week 1 deck, slides 51 and 52). It then covers instance-based (lazy) and model-based (eager) learning, with k nearest neighbours and decision boundaries (slide 53), and the open source tools (slide 54). A long exchange follows on lab access (LabWare and Prayog Shala) and textbooks. The part ends at the start of the accuracy versus interpretability trade-off (slide 56), as the instructor asks the class the accuracy of a model that calls every animal a cat.

### Online learning for fraud detection, continued (slides 51 and 52)

[00:59:23] The part opens mid-sentence. At the end of part 3 a student asked whether an online model could put a new kind of fraud into a new category C. The instructor answers by explaining why she chose online learning for fraud detection; the category question itself is not answered directly. Fraud detection is closely tailored to each vendor: the detection algorithm one company or one network security team uses is not used the same way by another. For such teams, one flagged email, one red flag, is enough reason to recheck the whole model. Frauds are not frequent, as the student rightly said: in credit card fraud there might be one fraud in 50,000 transactions. But for software companies and computer network people a fraud is a very expensive loss, so even one red flag, even a false positive, is acceptable to them. [01:00:24] That is where online learning makes sense to her.

[Q] [01:00:33] A student offers a view: is the choice driven by the impact on the industry, or by data availability? The training data is the centre of the whole analysis, so its availability should decide. If new fraud data arrives every fortnight, or transactions every hour, incremental learning can be used, but that is unlikely, and such a case would qualify for batch [heard: "match"] and mini batch [heard: "mini match"] learning. So it depends on how much data reaches the system.

[A] [01:01:17] The instructor adds that the cost one is ready to pay also matters, and the student agrees [unclear: heard "how much you can mine", perhaps how much one can afford]. [01:01:25] She says all of these problems can be put in any of the three buckets (batch, mini batch, online); what matters is what one is trying to solve. Her reason for calling fraud detection a case for online, incremental learning: each software company and network security team has its own fraud detection algorithms, and an algorithm that works well for one industry is not equally applicable to another, because each comes with different nuances and has different input data. When the model is so tailored to one organization, incremental learning would not do much harm.

[01:01:25] For batch learning the same question arises that she raised before: how many pieces, how many data points per batch. [01:02:27] In one article she saw 32 data points used as a batch.

### Instance-based and model-based learning (slide 53)

[01:02:27] The next way of dividing ML models is by how the training data is used. There are two types: instance-based learning and model-based learning. In instance-based learning nothing is trained: the data is simply collected and stored in main memory, and no machine learning model is trained at all. When a new instance has to be classified, it is classified from the most related data points in the training data. She likens this to the semi-supervised learning she explained earlier (slide 50 also shows a new point marked "Class?"). In the picture, the data and the class labels of all its points are already known. Until a new instance arrives, instance-based learning does nothing except gather and save the data.

[01:03:28] There are only two classes, so the data is easy to show in Euclidean space, as on the slide. A new sample enters whose label is unknown. The method looks at its nearest neighbours, and whichever label the majority of them have is given to the unknown point. The example is k nearest neighbours with majority voting. As the name says, it looks for neighbours; here it looks for three. The three nearest neighbours of the unknown point are triangle, triangle and square, so majority voting gives it the label triangle. That is instance-based learning. Nothing in it counts as machine learning: no fine tuning, no generalization. [01:04:30] The data is saved, and tapped only when the label of a new sample is wanted.

[01:04:30] Model-based learning, as the name says, uses a machine learning model. It is also called eager learning; instance-based learning is called lazy learning. In eager learning, the patterns in the training data are detected and a predictive model is built. A machine learning model is created, it learns, and its parameters are tuned. When the model performs well, it is applied to unseen data. Examples are decision trees, SVM, regression, neural networks and so on. In the right-hand picture, some model, perhaps regression or SVM, has produced a decision boundary.

[01:05:34] The dotted line is the decision boundary. Any data point on one side of it belongs to the triangle class, and any point on the other side to the square class. Now no neighbours are looked at and no other algorithm is run: the model has already learned the decision boundary, and a new instance gets its class label from the side of the boundary it falls on.

[Q] [01:06:13] A student asks what happens if the classes are mixed together, squares [heard: "wire"] and triangles.

[A] [01:06:19] That will happen. The class will learn it bit by bit from the next class; she guesses the 9th or 10th session is all about this question: how to learn the plane that separates the classes, using regression, classification and many other methods. It will keep coming up.

[Q] [01:06:40] Another student says the second picture is the categorical one: squares with squares, triangles with triangles. There is a border, but the algorithm does not define it; it is an invisible border.

[A] [01:06:49] Correct. [01:06:59] A model would come up with a line, linear or nonlinear, but a line as precise as the one she points to is hard to get, and in her terms that precision is overfitting and wrong [unclear: whether she points to the slide's dashed curve or draws a tighter line on it]. If a model gave her a line that cut this data so precisely, she would not use it, because it has learned too much from this data set and would find it hard to classify a new data set. The class will learn this from the next session. For now, there are eager learners and lazy learners. Eager learners have already learned the plane, and use it to decide whether a new instance is class 1 or class 2.

[Q] [01:07:54] A student asks whether the plane is recorded somewhere, as a label, and what it means.

[A] [01:08:04] It is an equation. If regression is applied, the plane is simply an equation, something like ax squared plus by plus c. Learning the plane means predicting this equation, because once the equation is known the data points can be separated. The class will learn it later.

### Open source ML tools (slide 54)

[01:08:15] The class is almost at the end of the first deck [she says "the first session"]. The slide lists libraries for self-practice: scikit-learn [heard: "Scikit"], PyTorch [heard: "PyTouch"], which she first credits to Google and then corrects to Facebook, TensorFlow by Google, and Weka. She advises against Weka: it is simply a plug and play application. With the AI tools available now, hands-on work with the rest is easy, and she asks the class to practise. There is also a lab on another eLearn portal [unclear: heard "Lab there", probably LabWare].

[Q] [01:09:04] A student asks which tools will be used most in the sessions.

[A] [01:09:11] Python libraries. The syllabus is huge, so the classroom sessions will not have hands-on work; the webinar sessions will.

### Lab access: LabWare and Prayog Shala

[01:09:26] The instructor reminds the class of the Taxila portal and opens it. [on screen: the course's eLearn portal (Taxila)]

[Q] [01:09:41] A student asks about the labs [unclear: heard "Work labs or something"].

[A] [01:09:43] The instructor shows LabWare [heard: "Lab where"; the captions spell it several ways]. As faculty she sees every lab; students see some of them. Under Machine Learning there are labs with videos and code, up to about XGBoost. [on screen: the LabWare page for Machine Learning, a list of labs with videos and code] She will not be able to walk the class through them. She is going slowly because this is still an early class, and in the class time she could not also cover the labs and the syllabus; she does not want to scare them.

[Q] [01:10:37] A student asks which textbooks support the theory of this module.

[A] [01:10:50] Every slide deck ends with references (slide 60 for this one). Mostly textbook T1 (slide 5; she refers to it by its author's name) plus a little help from the internet is enough. Otherwise, follow the classroom sessions carefully, and where there are gaps, read a little more on those points.

[Q] [01:11:17] A student says the lab is not available to the class yet.

[A] [01:11:21] She notes it and will ask the Ops team to enable it for the ML class [unclear: heard "App fair for ML class", probably LabWare].

[Q] [01:11:30] The student says they got an email about Prayog Shala [heard: "Priyokshala"] access.

[A] [01:11:40] Prayog Shala is different. It is for practising on one's own and doing assignments: a cloud resource. [01:11:52] She shows where LabWare sits on the course page: My Courses, or My Academics, then Home, then a drop-down. [on screen: the course portal's menus and drop-down]

[Q] [01:12:08] Students say they see only their four allocated semester 1 courses and the sessions in the drop-down, nothing else.

[A] [01:12:29] Then LabWare is not available to them, and she will ask for it. The virtual lab link is different: it takes them to Prayog Shala. [01:12:40] There no setup needs to be made: it is ready, all the libraries are pre-installed, and each student gets about 20 hours of practice time.

[Q] [01:12:55] A student asks for a tour of LabWare, now or at the end of the session, to see what is there to practise, and whether it covers all courses.

[A] [01:13:02] She asks whether they have LabWare [unclear: heard "you have a clam fair?"]. [01:13:09] It is self-explanatory. [01:13:12] It covers most courses that have a lab component. They will not need her help: once access comes, they can browse it. It also has recorded video sessions.

[Q] [01:13:30] A student asks whether they can instead install the libraries on their own machine.

[A] [01:13:34] Yes, they can install them as well. LabWare and Prayog Shala are different and should not be mixed up. LabWare holds what to do and how to do it, with a small workbook to run the code. Once they have access they should go through it, and she will help if needed.

[Q] [01:13:57] A student asks when they will get access. (She answers at 01:15:14: she will work on it, mostly this week.)

[Q] [01:13:59] A student checks: the LabWare examples can be done on their own systems, whereas Prayog Shala [heard: "projectualizer"] is a ready setup where they just run the notebook (.ipynb) [heard: "IPNB"] files?

[A] [01:14:01] Yes, they can work on their own system. [01:14:11] The examples can also be run in Prayog Shala. Prayog Shala is the lab: since a physical lab cannot be given in an online programme, a lab here means all the infrastructure they need is made available to them, so the libraries are pre-installed there.

[Q] [01:14:46] One student sums up for another: LabWare has the logic already implemented, and in Prayog Shala they can use it and build their own; they get virtual machines (VMs) there.

[A] [01:14:55] The instructor agrees: that is where they can make their own changes.

[Q] [01:15:00] A student says this is only the second session, and asks whether now is the right time to start this hands-on basics, or after a few sessions.

[A] [01:15:14] Everyone already knows Python, so they can work on it whenever they have time. As a student pointed out, they first need access to LabWare; she will work on that, mostly this week. They should already have had it, and she is surprised they do not. The pace is up to them.

[Q] [01:15:43] A student checks: LabWare is for guidance and Prayog Shala is for experimentation?

[A] [01:15:53] The lab is there because she cannot walk the class through Python notebooks in this course; the course has a lot to learn. They should also check whether their other courses have a lab, and use what is there if it helps.

### A first worked example

[Q] [01:16:16] A student recalls that in the last session she said machine learning means training [heard: "tame"] a model and arriving at a mathematical equation. The student accepts that she cannot walk through every example, but asks whether there is one basic example a beginner could go through.

[A] [01:16:41] Linear regression starts very soon; she asks them to wait for it. She says she likes the interest.

### The ML algorithmic trade-off: accuracy and interpretability (slide 56)

[01:16:54] There is a trade-off between the many ML algorithms on the market: black box models such as neural networks, and also Gaussian mixture models, probability-based models and so on. There is no one size fits all answer to which model to use and which not to use. The greatest effort goes into working out what one wants to get from the data. The question asked of the data is the most important thing; once it is known, the choice of model and everything else follows from it. The chart on the slide [heard: "animation"] is not a very scientific way to compare models; it places them by accuracy. For both high accuracy and high interpretability, choose the models in the quarter of the chart that is high on both axes [she calls it "this fourth quadrant"]. Otherwise there is a trade-off.

[01:17:58] Accuracy is not the best measure, which is why the chart is to be taken with a pinch of salt and not like a Bible (the slide's own note says "Warning Unscientific & opinionated!"). Why not depend on accuracy alone? Hypothetically, take a data set of 50 animals: 45 cats and 5 dogs. Some model, whichever it is, classifies all 50 samples as cats.

[Instructor asks] [01:19:01] What is the accuracy of this model?

(The part ends here, on the question; the class's answer, 90 percent, follows at the start of part 5.)

---

## Part 5 of 6 (01:19:09 to 01:37:57)

Machine Learning, week 2, lecturer B, held 2026-10-31. This part opens with the class answering the instructor's question, from the end of part 4, about the accuracy of a model that labels every animal a cat. The instructor then finishes week 1's deck (slides 56 to 60: accuracy against interpretability, the ML workflow, the car price case study, the references) and starts a new deck on data, which is not in the week 1 slide file. From that deck she covers the three components of every ML problem, why data must be IID (independent and identically distributed), the many types of data with examples, and the names used for the columns and rows of structured data. No student asks a question of their own in this part; all the exchanges are the instructor asking the class.

### Why accuracy alone can deceive (slide 56)

[Class] [01:19:09] One student guessed the accuracy would be lower. (At the end of part 4 the instructor described a sample of 50 animals, 45 cats and 5 dogs, and a model that classifies all 50 as cats, and asked the class for its accuracy.)

[01:19:11] The instructor points out that 45 of the 50 are cats, so 45 out of 50 are correctly classified.

[Class] [01:19:19] One student said 95 percent, then corrected it to 90 percent.

[01:19:21] The instructor confirms 90 percent. At first sight that is very high accuracy: 90 percent of the model's predictions are correct.

[Instructor asks] [01:19:26] But is the model actually predicting?

[Class] [01:19:38] No, it is biased.

[01:19:39] The model is not predicting anything for each data point: it labels every one as a cat. Even a model that had labelled 49 as cats and one as a dog would have made the instructor happier. So accuracy deceives. That is why she says the trade-off chart on slide 56 is not ground truth, only a quick way of seeing how models differ in accuracy and interpretability.

### Interpretability against accuracy (slide 56)

[01:19:39] Interpretability is about how easily the model and its results can be interpreted. Lasso and the regression models are very easy to interpret. Black box models, such as neural networks and deep learning models, cannot be interpreted well. They may give high accuracy, but because one cannot see why and how the accuracy is high, one cannot use the model with confidence. What if the deep learning model is overfitting [unclear: she said "overfitting like this", probably pointing at something on screen]?

[01:20:43] So a black box model may give high accuracy while its workings and results cannot be interpreted. One has to weigh the trade-off between the models and their accuracy. On the chart's x-axis, accuracy could be replaced by precision, recall, F1 score [heard: "FN score"] or other measures the class will learn later. How much one wants to interpret, set against how well the model performs, decides the model.

### The ML workflow (slides 57 and 58)

[01:21:00] The instructor passes over the simple workflow picture (slide 57) and goes through the steps on slide 58. The first step is to decide, before applying any ML model, whether ML should be used on the problem at all. This means asking whether there is a pattern, or signature, underlying the data, and whether the problem can be solved analytically or is a simple filtration problem [unclear: "filtration", perhaps "filtering"].

[01:21:00] The next steps are capturing the data and organizing it. The instructor says organizing and pre-processing (steps 2 and 3) come together: organizing here also means pre-processing the data and making it ready for ML models.

[01:22:01] Then comes choosing a model. As she said before, the level of interpretability needed and the level of performance seen decide which model to choose. Then optimization; along with optimization, generalization of the model can be added. Then parameter tuning, and then analysing the performance. All of these are part of a machine learning workflow. If the performance is good, the model can go on to be applied to unseen data. If not, go back: to the third step if the data is not clean and needs more cleaning, or, if the data is clean but the parameters or the optimization were not done well, to the fifth step, and redo the work from there. The instructor tells the class not to worry if this is confusing; it will become clear as the course goes on.

### Demo case study: car price from mileage (slide 59)

[01:22:01] The example is predicting the price of a car.

[Instructor asks] [01:23:01] What type of ML problem is car price prediction?

[Class] [01:23:11] Regression, and supervised [heard: "Super race"]. (One more reply was heard as "Big issue" [unclear].)

[01:23:13] The instructor agrees: it is regression, which is supervised; a supervised prediction model.

[01:23:19] All there is to start with is data. First the objective of the problem is identified. Then the data is gathered: car mileage data, car price data, and some other columns that are not needed. Those two are discarded, and the two features, mileage and price, are used [unclear: which two columns are discarded; the table on slide 59 also has columns H0 and Error L1]. Predicting the price from mileage alone looks funny: it is a tiny toy example, and the class should not read too much into it. Next the data is cut into training samples and test samples. Then the data is analysed, the model is applied, the function is optimized, and finally the model is generalized so that it can be applied to unseen data.

[01:23:19] The next two sessions at least will cover regression thoroughly: how parameter initialization happens, how optimization happens, and the rest. This example only shows how a machine learning model is meant to be used.

### References, and the break (slide 60)

[01:24:20] Slide 60 lists the references for study. Logistics: the class had asked for a break, but with only half an hour left they chose to carry on.

[01:24:36] The instructor says she is covering the syllabus slowly, and moves on to the next session's material.

### A new deck on data

[01:24:47] [on screen: a new deck on data, not in the week 1 slide file; its agenda lists the role of the data, pre-processing or data wrangling, understanding the skewness of the data, model training, and performance verification of the model] This session is mainly about data: how data is managed before any ML model is applied, so that it is ready for machine learning. It starts with the role of the data, then pre-processing (also called data wrangling), then understanding the skewness of the data. Model training and performance verification of the model will be covered in later modules. Only when the data is perfect, a perfect model has been used, and that model has also been evaluated, can the loop be closed properly and the model used on unseen data [heard: "unseed data"]. This material is again from Tom Mitchell's book Machine Learning, chapters 1 and 2 (the instructor was not certain of the chapters), and the class can refer to that book.

### The three components of every ML problem

[01:25:48] At a very high level, every machine learning problem needs three major components. The first is the data: the input the machine learning model takes. The second is training, which the instructor also calls parameter optimization or hyperparameter tuning; she says these all mean one and the same thing, which is largely about how a particular model can be used effectively to solve a problem. The problem comes from the objective that has to be solved from the data, and training is done for that objective.

[01:25:48] The third is testing and validation. After training a model, one cannot say that the model is correct. Only testing and validating the model gives the confidence to say that the choice of model is correct.

[01:26:50] To know whether the model has actually learned what it was trained for, it must be validated and evaluated. Once the evaluation succeeds, the model is deployed, and it can be retained [unclear: perhaps "retrained"] for applying to unseen data.

[01:26:50] [on screen: the general steps of ML, starting with understanding the domain] In general, ML starts with understanding the domain: having prior knowledge of the data, and knowing the objectives or goals to be solved from that data. Then come data pre-processing and the rest: the same steps the class has just been through. The first thing in all of this is data. The instructor says data is gold.

### Data must be IID: independent and identically distributed

[01:26:50] Machine learning models expect the data to be IID.

[01:27:53] IID means independent and identically distributed.

[01:28:10] Independent here means that the features of a data point are independent of each other: not related to, or correlated with, each other. (Note from cleaning: in the usual definition of IID, "independent" means the data points are independent of one another; the instructor applies the word to features.)

[01:28:10] Her example is patient data: patient 1, patient 2, patient 3 and so on as the rows, and gene 1, gene 2, gene 3 and so on as the columns. The values might be gene expression levels obtained after DNA sequencing, with each cell holding the expression level of one gene for one patient. Say the data is for lung cancer. If the expression of gene 1 is high and gene 4 is high for patient 1, and gene 1 is low and gene 4 is low for patient 3, and so on, then the pattern of high and low between these two genes is the same across the patients.

[Instructor asks] [01:29:10] Should both of these genes be taken into the study, when studying the variation in gene expression for lung cancer? She repeats: gene 1 and gene 2 [unclear: she first named gene 1 and gene 4, then gene 1 and gene 2; the same pair is meant] show the same pattern of increase or decrease in expression level across the patients. The question being solved is how the gene signature varies, for understanding lung cancer. Do both genes have to be considered?

[Class] [01:29:59] If they are the same, one of them could be skipped.

[01:30:02] Exactly. For this problem she does not want both genes: they give the same signature, and one of them is enough. The two genes are correlated, so they are not independent of each other. When one rises the other rises; when one falls the other falls. If the problem were instead to study co-expression patterns in the genes, both might be kept, but here they are not needed. The variance in the two genes is the same across patients, the same signature, so one gene can be discarded. That is what independent means.

[01:30:02] Identically distributed means that all data points must be drawn from the same distribution, be it Gaussian, Poisson or whatever distribution the data has [heard: "same beta Gaussian distribution"]. Only then are they on a common scale to be given to machine learning models.

### When models do badly, look at the data

[01:31:05] Usually people do not care much about any of this. The moment they get the data, they run some pre-existing libraries on it [heard: "we done some pre-existing libraries"], then keep applying one model after another. The models may give pathetic accuracies and precisions, and people do not care: if one model fails, they go and fit another [unclear: heard "We keep locate"]. But the models are all good models. The issue comes from the data: the data is not ready for the model.

### Types of data

[01:31:05] There are different types of data, such as textual data and visual data.

[Instructor asks] [01:31:05] What other types can the class remember? She suggests audio data and video data herself, and asks for more.

[Class] [01:32:00] Image.

[01:32:01] Video is part of image, but she adds image data to the list. Someone had mentioned temporal data, so she adds temporal data. She also adds genomic or sequence data, and graph or network data.

[Class] [01:32:32] A student suggested something heard as "Mercedes" [unclear: perhaps "time series"]; someone also suggested 3D.

[01:32:34] Time belongs under temporal data. 3D could be video, but she adds it as spatial data. Structured data is another type. The examples she usually gives are structured data: rows and columns, with a structure to the data.

### Examples of each type of data

[Instructor asks] [01:32:34] What are some examples of textual data?

[Class] [01:33:06] Documents.

[01:33:07] Documents, handwritten documents, PubMed articles, research articles, clinical notes, social media posts. She then asks for visual data.

[Class] [01:33:19] MRI scan results [unclear: heard "MRA scan results"; the instructor's reply says MRIs].

[01:33:21] MRIs, PET scans [heard: "PT scans"], X-rays, satellite images, the photographs people upload to Google Photos. She then asks for audio data.

[Class] [01:33:29] Recordings, audio recordings.

[01:33:31] Audio recordings; in medicine, heartbeat data and similar data; music; environmental noise. She then asks for video data.

[Class] [01:33:42] Movies.

[01:33:44] Movies [unclear: heard "Movie for teachers, correct?"], endoscopies in the medical domain, sports replays, interviews. Every one of these is important, and none can be thrown away. Image data is everywhere now, so she does not ask the class for it.

[01:33:44] Temporal data comes from sensors such as LiDAR [heard: "lighter", "sensory lighter"; the instructor was searching for the word]. Stock market data is temporal data, and so is much structured data: wherever a time variable comes into the picture, the data is temporal. Genomic data covers DNA and RNA sequencing, gene expression, protein structures and so on.

[01:33:44] Graph data appears especially in recommendation models, which build networks of friends of friends of the customers and then make recommendations from them. Wherever there are nodes and edges, there is graph data.

[01:34:46] Graph data also covers protein-protein interactions, social networks, gene interactions, citation networks and so on. Spatial data covers point cloud data, 3D scans, molecular structure data and many more.

[01:34:46] The instructor says she does not want to scare the class, only to show that data is not always structured data in a table. There are many other data types. This course cannot cover every data type and the models suited to each; it will mostly use structured data. Other courses cover the rest: NLP (natural language processing), IR (information retrieval), video analytics, audio analytics, computer vision and more, most of them electives, she thinks. As students go on they will find out what interests them and can take those courses.

### Structured data: the names for columns

[01:35:49] Structured data has rows and columns. In layman's terms that is all there is, but people use different terms for each. Attributes are the columns: they are the features of a data point.

[01:35:49] [on screen: a small table of bank transaction records; the columns read out are transaction ID, refund, refund status, married or unmarried, taxable income, and whether the person cheated the bank] Each transaction ID is one observation. The features are the refund value and refund status [unclear: perhaps a single "Refund" column], whether the person is married or unmarried, the taxable income, and whether he or she has ever cheated the bank. These features tell about the data.

[01:35:49] Some books and articles use other terms for columns: dimensions, measurements, variables, parameters, and attributes. The instructor asks the class to tell her any other term they know, so she can add it to the list. All of these mean the columns of the data. In structured data, the column that tells something about each row is an attribute, and it can also be called a feature, dimension, measurement, variable, parameter or attribute.

### Structured data: the names for rows

[01:36:52] In the same way, rows [heard: "Rose. Rules"] can be called samples, records, observations, tuples [heard: "Couples"], entities and objects.

[01:37:52] She adds that when dealing with data points...

[Class] [01:37:57] Data points.

(The part ends here, as the instructor is listing the names for rows. Part 6 opens with her agreeing with "data points" and explaining which name is used in which setting.)

---

## Part 6 of 6 (01:38:03 to 02:07:45)

The instructor finishes the list of names used for the rows of structured data, then goes through the types of features, the four properties she says real world data has (high dimension, sparsity, high resolution, and a size problem called small n, large p), and then one slide for each data type: relational, transaction, document, web and social network, spatial, time series and sequence data. A case study is left for the next class. She is on the course's second slide deck, which is not in week 1's `slides.md`, so no slide numbers are given; each slide is described in an `[on screen: ...]` line. The part ends with logistics: the deck, lab access, the Diwali holiday and the order of the class timings.

### Names for rows and columns (continued)

[01:38:03] [on screen: the structured data table from part 5 (transaction ID, refund, marital status, taxable income, cheated or not), with the other names for rows and columns written beside it]

[01:38:03] The name used for a row depends on the domain. With patient data the instructor calls a row a sample; with transactions, a record; with climate data, an observation; in a Python notebook, a tuple; and when plotting, a data point. She herself uses at least three of these: samples, observations and data points. Each author has their own way of talking, and students should not get confused when they meet these words: all of them mean the rows of the data.

[01:38:03] An attribute is a property or characteristic of an object. An object is an entity: the thing whose patterns we are trying to find in the data. That is structured data, seen as rows and columns. The columns hold the features.

### Types of features: categorical and quantitative

[Instructor asks] [01:39:04] What are the types of features? Has another course this semester already covered these types of data?

[Class] [01:39:12] Yes: statistics, and "ISM" [unclear: heard "I sem"; possibly the subject abbreviation ISM, possibly "first sem"].

[01:39:15] Since they have been covered, the instructor goes through them quickly.

[01:39:18] [on screen: a tree of feature types: categorical (nominal, ordinal) and quantitative (discrete, continuous), with interval and ratio]

[01:39:18] Features are either categorical or quantitative. Categorical features are nominal or ordinal. Nominal features have categories but no order between them, which is why they come under categorical. Ordinal features, as the word suggests, have an order: small, medium, big, large; or good, better, best. When a greater than or less than sign can be put between the categories, she calls them ordinal.

[01:39:18] Quantitative features are discrete or continuous. A discrete feature takes numbered values from a finite set that can be counted: a dozen apples, ticket sales per day, medals won by a country.

[01:40:22] A continuous feature takes real numbers: temperature, weight, height and so on.

### Interval and ratio data

[01:40:22] Quantitative values are also divided into interval and ratio. Interval data is again real values, but it has no absolute zero, so two values cannot be compared as a ratio. The 15th day of a month is not half of the 30th day of the month.

[Instructor asks] [01:40:22] Can anyone think of another example where an exact comparison is not possible?

[Class] [01:41:04] A student answers [unclear: heard "MC"].

[01:41:04] Other examples of interval data are temperature, "CVP" [unclear: heard "CVP", possibly CGPA] and IQ. If one person has an IQ of 70 and another has 140, the second person is not twice as intelligent as the first.

[01:41:04] Ratio data has an absolute zero. 50 rupees is half of 100 rupees, and 0 rupees is real: it means no rupees. In contrast, 0 degrees Celsius does not mean no temperature. On the Kelvin scale, zero (minus 273 degrees Celsius) does mean no temperature, but the Celsius and Fahrenheit scales have no absolute zero. The instructor assumes the class knows this and moves on quickly.

### Four properties of real world data

[01:41:04] [on screen: a slide stating that real world data is of high dimension, sparse, of high resolution and imbalanced in size, with a patients by genes matrix]

[01:41:04] The instructor's statement on the slide is that real world data is generally of high dimension, sparse, of high resolution, and very imbalanced in size.

[Instructor asks] [01:42:09] Does the class agree with this statement or not?

[Q] [01:42:28] A student asks what sparsity means here.

[A] [01:42:31] The instructor says she will explain it.

[Instructor asks] [01:42:31] Apart from sparsity, does the class agree about dimension, resolution and size?

[Class] [01:42:38] Yes.

[Q] [01:42:39] Another student says the meanings of these terms, sparsity and resolution among them, are not clear [unclear: heard "Disparity and sparsity and resolution definition"].

[A] [01:42:43] The instructor explains each property with an example, below.

### High dimension

[01:42:43] The instructor takes the same patient data as before: patients as rows and their genomic features as columns, perhaps 200 patients and 200,000 genes (gene 1 to gene 200K across, patient 1 to patient 200 down). From the point of view of dimension this is very high: 200 by 200,000 is a very large matrix. At most she can visualise three genes at once, and with another 3D setup perhaps one more dimension, but beyond that the data cannot even be visualised. Not being able to visualise all of the data is always a problem. Giving a model this many features to learn from is even more of a problem.

[01:43:48] In the other example she gave earlier in the lecture, the redundancy between features was easy to see. When there is redundancy, she removes it, to bring the data closer to IID [unclear: heard "bring IID of the data"; IID usually means independent and identically distributed], and then the data may be manageable. Otherwise real world data has very high dimension. With synthetic data it is different: whoever creates it decides how many columns it has.

### Sparsity

[01:43:48] The example becomes gene expression data for lung cancer: the DNA sequencing is done on a lung tumour.

[Instructor asks] [01:44:49] For patient 1, would all 20,000 genes be highly expressed with respect to lung cancer? (She corrects 200,000 to 20,000 here.)

[Class] [01:45:24] No.

[01:45:25] Definitely not: perhaps 50 or 500 genes at most.

[Instructor asks] [01:45:29] Suppose the data is binarised: 1 wherever there is expression and 0 otherwise, for every sample. Will the matrix have more zeros or more ones?

[Class] [01:45:46] More zeros [heard: "Motors"]. [unclear: a second reply heard as "Hots little"]

[01:45:47] That is sparse data. The information wanted is the ones, and there is very little of it. That does not mean the data should be discarded: the task is to find the right machine learning model to capture the signature. Real world data [heard: "LWR data"] is usually very sparse. She binarised the data only to make the idea easy to understand. In any other data, such as shopping data, the same kind of matrix appears, because the informative part is small and the non-informative part is large.

[01:45:47] She then starts on resolution, asking whether high resolution images would give a stronger signature for image data.

[Q] [01:46:42] A student apologises for interrupting and asks for another example of sparsity.

[A] [01:46:46] Think of shopping transaction data: transaction 1, transaction 2, transaction 3 and so on. Even a simple corner shop has at least 60 or 70 items, and one transaction has sales of two or four of them. She asks how many ones that transaction's vector has. The student answers that in their own purchase they bought only item 1 and item 3. When trying to understand purchase patterns, only the ones are wanted, not the zeros. The student says it is like a Boolean, true or false, and the instructor agrees. Across the whole matrix there are many more zeros than ones. That is the nature of real world data.

[Q] [01:47:42] The student says that in data processing they also label data like this, as zeros and ones.

[A] [01:47:49] The instructor says she gave this only to help understanding. For transaction data, zeros and ones are what is used. Other data has real values, but even with real values, the gene expression values for most genes would be so small that they would not count as expression for lung cancer.

[Q] [01:48:09] A student asks whether, for this gene expression example, the data can be called high dimensional and sparse.

[A] [01:48:16] That is why the instructor brought the example: to convince the class that real world data is always of high dimension, sparse, of high resolution and imbalanced. Yes, gene expression data is high dimensional and sparse.

[Q] [01:48:40] A student asks whether sparsity means fewer ones compared with zeros.

[A] [01:48:44] In this example she presented it that way. In general it means that relevance is low: the relevant information is very small among a huge amount of irrelevant information. The objective of machine learning or deep learning models is still to find that relevant pattern in the data. The signature cannot be disturbed, and the fact to understand is that the relevant part is small.

[Q] [01:49:16] A student says sparsity brings a difficulty: it is up to the SME (subject matter expert) to decide whether data is sparse or not. [unclear: the end of the question, heard "If you are give one voice"]

[A] [01:49:25] That is a different problem. Before a machine learning model is applied, the redundant genes or redundant information have to be removed, many other steps done, and a model chosen that handles sparsity well. For now, the point is to accept that the data is like this.

### High resolution, and size: small n, large p

[01:49:25] High resolution images give a better signature than low resolution images, so real world studies require high resolution data.

[01:49:25] For size, the instructor points at the dimensions 200 by 200K (or 200 by 20K). The number of rows is far smaller than the number of columns. This is called the small n, large p problem, which she also calls the curse of dimensionality [heard: "cursor of dimensionality"] (n is the number of rows, p the number of columns).

[01:50:28] Most real world problems end up with the small n, large p problem. It is not new. Data comes like this, and machine learning models and the pre-processing steps have to deal with it.

[Q] [01:50:55] A student asks whether this means the rows are fewer than the columns [unclear: heard "the religion means"].

[A] [01:51:00] Yes: small n, large p. That is what she said for size.

### Resolution, with an example

[01:51:09] Resolution means that one cannot work with low resolution data: understanding a problem always has to start from high resolution data. For example, with images of lung cancer, blurry and noisy images will not do. The images should be proper ones from a CT scan or a PET scan, and not lower resolution images such as X-rays.

[Q] [01:51:40] A student asks whether she means RGB values [heard: "GB Values"].

[A] [01:51:40] Yes, RGB values. The images should also be free of noise, with no white noise or anything similar.

[01:51:40] What to take from this slide: real world data has all four of these properties. Every time students look at data, they should check it for each of them, and make the later choices, such as the processing and the models to apply, accordingly.

### Data types: relational data

[01:51:40] When the instructor began the topic of data, she listed several data types. Now each data type has its own slide.

[01:51:40] [on screen: relational data: a table with persons as rows and columns such as service rating, credit score, is priority customer, is multiple account holder and credit card type, each labelled with its data type]

[01:51:40] Relational data, or object data, is the data behind entity relationship (ER) models, as studied in a database course. In the example on the slide, the rows are persons and the columns are features such as service rating and whether the person is a priority customer. This is normal structured, relational data.

[01:52:45] The slide also gives each column's data type. Service rating is a discrete number, so it is discrete data. Credit score is a real number, so it is continuous data. "Is priority customer" and "is multiple account holder" are binary data.

### Symmetric and asymmetric binary

[Instructor asks] [01:52:45] Is "is priority customer" a symmetric binary or an asymmetric binary variable? Does the class know what symmetric and asymmetric binary mean?

[Class] [01:53:30] No.

[01:53:33] The instructor thought this had been covered in another course. A binary variable always has only two values, 0 and 1. When 0 and 1 are used only to tell two classes apart, and neither is above the other, the variable is symmetric binary. Gender is an example: she might give 0 to female and 1 to male, only to tell them apart and not to rank one above the other. Both are equally important to her, so it is symmetric binary. When one value is more important, as a priority customer is more important than a non-priority customer, the variable is asymmetric binary [heard: "a symmetric binary"].

[Q] [01:54:32] A student asks for the difference between nominal and ordinal data.

[A] [01:54:36] Eye colour is nominal: one person has blue eyes, another black, a friend brown, and no greater than or less than sign can be put between them. Shirt size (small, medium, large, extra large) is ordinal: the sizes can be ordered and compared with greater than and less than.

[Q] [01:55:08] The student asks whether "is priority customer" is basically ordinal data, then changes the answer to nominal.

[A] [01:55:14] The instructor first asks whether it is binary, yes or no. She then says it is ordinal, but it is binary, 0 or 1, and as a binary variable it is asymmetric. She says she should have explained it the other way round, and asks whether she is confusing the class. It is binary but not symmetric binary: being a priority customer matters more to the bank than not being one, so 1 is greater than 0.

[Q] [01:55:56] The student asks whether it is right to say that asymmetric binary [heard: "Our symmetric binary"] is based on ordinal data.

[A] [01:56:01] Yes, it can be put that way.

[Q] [01:56:07] Another student asks whether the parent class of "is priority customer" is ordinal.

[A] [01:56:16] It is ordinal. If it is called binary, it is asymmetric binary, not symmetric binary [heard: "a symmetric binary"].

[01:56:28] Credit card type is also ordinal. "Is multiple account holder" is binary, and asymmetric binary. Students should remember that binary variables are either symmetric or asymmetric. That is relational data.

### Transaction data

[01:56:28] [on screen: purchase data of three customers, turned into a table with transactions as rows and items (pen, paper, medicine, milk, bread and so on) as 0 or 1 columns]

[01:56:28] Transaction data is purchase data, as the name suggests. The slide has purchase data for three customers. To study it, the data has to be seen per transaction: the purchase data is transposed into transaction data. To study one customer's patterns, the data is laid out as transaction 1, transaction 2, transaction 3, and the items become the features: pen, paper, medicine, milk, bread, [unclear: heard "job"] and so on.

[01:57:31] This transforms the data from one form to another: the data for three customers becomes a separate table for each customer. In the first transaction the first customer bought pen, paper and medicine. In the second transaction the customer did not buy pen, paper or medicine, but bought milk, bread and something else. After this transformation the rest is easy: use the right model to understand the patterns in the data, and find associations between one customer and another.

[01:58:31] The data had no structure at first. She gave it a structure, then binarised it. Binarisation lets her turn the unstructured data into structured data, and that makes the data easier to understand.

### Document data

[01:58:31] [on screen: three documents turned into a matrix with the documents as rows, the tokens as columns, and term counts in the cells]

[01:58:31] Document data is better known from the Natural Language Processing course and from Information Retrieval, where students will learn more about it. It is textual data. Suppose there is a corpus of three documents, document 1, document 2 and document 3, and that is the whole database. Going through each document, each word becomes a feature. Words are called tokens. Again this turns unstructured data into structured data.

[01:59:32] The tokens become features x1, x2 and so on. Then the frequency, the number of times each term appears in each document, is counted and filled into the matrix. After that the text is no longer needed as text: the data has a structure and can be used directly by machine learning models.

### Web and social network data

[01:59:32] [on screen: four people with features (industry experience, networking abilities, analytics) and the network built from them]

[01:59:32] For each of four people on the slide there is a network. It was built from features of each person: industry experience, networking abilities and analytics. She defined the features for each person, built structured data from that information, and from the structured data created the network.

[02:00:32] Based on the features chosen, if this is a social dynamics network, one person is associated with everyone in the group: very extrovert. Another person is introvert and is associated with only one person in the group. These are the patterns found after mining the data. To mine the data, the features to extract from it have to be defined first.

### Spatial and time series data

[02:00:32] [on screen: spatial data and time series data; what the slide shows was not described]

[02:01:34] Data where latitude and longitude are captured is spatial data. When the temporal aspect comes in along with latitude and longitude, it is spatio-temporal data [heard: "spatial temporal nodes"]; with only latitude and longitude, it is spatial data. When the time variable of the data is used, whether time, date or year, it is called time series data. Examples are a credit card score, or profit per month and comparing one month with another. All of this is temporal data analysis.

### Sequence data

[02:01:34] [on screen: a DNA sequence of A, T, C and G, with expression peaks along it and the length of each gene marked]

[02:01:34] The last type is sequence data. The genome, or DNA, is sequenced into four nucleotides, A, T, C and G.

[02:02:36] These are nucleotide bases: A always pairs with T, and C always pairs with G. They are adenine, thymine, guanine [heard: "guavanine"] and cytosine. The example on screen is gene expression data again, and studying the patterns in it helps research. As it is, sequence data like this is unstructured. The peaks seen are expression levels. One stretch is the length of gene 1, the next stretch the length of gene 2. A measuring procedure is needed that averages the sequence over each gene's stretch and gives one expression value.

[Q] [02:03:26] A student asks whether stock market data is sequence data, since the dots are always connected, whether over one day, five days or five months.

[A] [02:03:33] The instructor says connected dots are not the point, and goes back to the genome. Whole genome sequencing gives a continuous run of A, T, C and G, and a gene spreads over a continuous stretch of them. The length of each gene must be known before one can say "from here to here is gene 1", for example BRCA1, KRAS [heard: "KRAS one"] or EGFR. In bioinformatics this is already done, and there are tools for it. Here the expression of genes is captured at the level of the nucleotides (A, T, C and G are nucleotide base pairs). This whole expression is unstructured. Another procedure, perhaps averaging, gives the expression of one gene: for example, gene 1 has expression 0.85 and gene 2 has 0.007. That gives the patients by genes expression table. In its raw form the data cannot be studied; once it has a structure, it can. That is sequence data. (Whether stock market data is sequence data was not answered directly. Earlier in the lecture, at 01:33:44, she called stock market data temporal data.)

[Q] [02:05:11] A student asks for one more example: is heart rate sequence data?

[A] [02:05:16] Yes, heart rate is sequence data. The data from the continuous monitoring devices used in hospitals, including ECGs, is all sequence data.

### Next class, and logistics

[02:05:31] [on screen: a case study slide, to be started in the next class]

[02:05:31] That ends data types. The next slide is a case study, and the next class starts from it.

[Q] [02:05:52] A student asks whether she will upload the second slide deck [heard: "second bdb"].

[A] [02:05:56] Yes, this is the second deck [heard: "second BPE"], and she will share it right away.

[Q] [02:06:10] A student asks her to request lab access for the class [unclear: heard "Labware access"; possibly the virtual lab].

[A] [02:06:20] She will request it; it should be available today or tomorrow, and she will post an announcement once it is.

[Q] [02:06:11] A student says next week is a holiday, for Diwali.

[A] [02:06:16] The instructor agrees and wishes the class a happy Diwali. She will share the slide deck; students can go through it if they want, or otherwise enjoy the holiday. (Whether there is a class next week was not said clearly.)

[Q] [02:06:51] A student explains why the class had not met symmetric and asymmetric binary: ML is on Saturdays and "FML" [unclear: heard "FML"; possibly MFML, Mathematical Foundations for Machine Learning] is on Sundays, so the ML session comes before the related maths session.

[A] [02:06:53] The instructor had expected it to be covered there, since it is very basic. She says the order is meant to be the other way round, and that she will talk to the instructor in charge (IC) about perhaps swapping the class timings, though she is not sure that will happen.

[02:07:45] This part starts in the middle of a topic, continuing from part 5 the list of names for rows; it ends at the end of the session.
