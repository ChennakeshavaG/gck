# Transcript: Machine Learning, week 1

Lecture "Module 1 - Introduction", held 2026-10-24, 00:02:59 to 01:54:30. Made readable
from `../transcript.vtt` in six parts and joined in order. Timestamps inside a long turn
are estimates. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]`
/ `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing,
`[unclear: ...]` a best guess. Slide numbers are given for parts 4 to 6 only.


---

## Part 1 of 6 (00:02:59 to 00:23:44)

Machine Learning, week 1, "Module 1 - Introduction", held 2026-10-24. This part is the
opening of the session: who teaches it, how the course is laid out and examined, and the
class's requests. No machine learning content is taught yet. Slide numbers could not be
checked for this part (the deck could not be opened), so none are given.

### How questions are handled

[00:03:07] Students can unmute themselves at any point in a session, so questions are answered as they come up.

### The instructor's background

[00:04:11] The instructor has taught machine learning for this programme for two to three years, and since the previous semester has handled Machine Learning, Deep Neural Networks, and LLMs for Generative AI. Her PhD was on recommendation systems for cloud services. After that she spent about seven to eight years in research and development on energy analytics: energy use and anomaly detection (spotting unusual readings) in smart buildings and smart cities. She is about to join a startup working on waste to energy, mostly hydrogen based energy synthesis.

[00:06:08] Students can bring any question on ML or DRL [unclear: heard "Drl", probably deep reinforcement learning, possibly deep neural networks] to her.

### Who the course is for

[00:06:40] The class comes from mixed backgrounds: some work in AI based industry, some are new to AI. The syllabus and the slides are built so that a layman, or someone very new to the field, can follow. Additional detail is available on request.

### What the course covers

[00:07:20] Course objective: the basic principles of machine learning, data pre-processing and the other prerequisites, then the basic ML models one by one, covering the different kinds of model, how each operates, and an example for each. There will be demo sessions as well.

[00:07:58] Today's class is introductory and very basic. The next class is on the machine learning workflow: the phases from acquiring the data, through developing the model, to testing it.

[00:08:25] From about the third session the models begin: linear models, then decision trees, instance-based learning [heard: "instant based learning"], support vector machines, and so on. The course ends with machine learning model evaluation, meaning how the models studied so far are evaluated.

[00:09:05] Exam scope: the mid-semester exam most probably covers up to decision trees.

### Materials, textbooks and the course handout

[00:09:17] The slides are shared after each session in the instructor's shared folder. For this first contact session (CS1) the basic code and its data set are already uploaded, and the PDF of the slides follows after the session.

[00:09:55] The textbooks and reference books are the foundation of the course, and the slides are made from them. The course handout on the course portal has a table that says, for each contact session, which textbook and chapter to read.

[00:11:18] Advice on reading: the slides alone are enough for about 80 to 90 percent, because they are made from the textbooks and reference books. Go to the books when more detail is wanted.

### Prerequisites

[00:12:05] Prerequisites are topics from a bachelor's degree that need brushing up: linear algebra, calculus, probability and statistics [heard: "Statistical"].

[Instructor asks] [00:12:25] Which other subjects is the class taking this semester that cover these?

[Class] [00:12:39] Mathematical Foundations for Machine Learning. (The instructor also named the statistics subject and "ISM" [unclear: heard "ISM", a subject abbreviation not explained].)

[00:12:41] Those subjects cover the same concepts, but it is still better to brush them up, in order to dig deeper into the machine learning models.

### Lab plan and webinars

[00:12:55] The lab plan is not graded. It is delivered as webinars: interactive, practical demo code sessions run by the learning facilitators, held during the week in the evening, about 7:30 to 9:00, one and a half hours [heard: "7:30 to 991 and a half hours"]. Announcements are made on the course portal. Students can ask the facilitators anything they did not understand.

[00:13:44] Webinar topics: the first is on linear regression and logistic regression; then decision tree and random forest; then Naive Bayes [heard: "naive base"] and KNN. There are four webinars for Machine Learning this semester, and four for Deep Neural Networks. [unclear: the instructor pointed at the slide while numbering them, saying "this one will be your second webinar" and then "third webinar" around decision tree, random forest, Naive Bayes and KNN, so which topics fall in webinar two, three and four is not certain from the audio.]

### The class's background, and advice on Python

[Instructor asks] [00:15:10] How many are from an AI background?

[Class] [00:15:39] Seven raised a hand.

[Instructor asks] [00:15:45] Is anyone completely new to computer science, with no coding exposure? What is your domain and exposure?

[Class] [00:16:47] One student: a non-technical background, mainly mechanical and marine [unclear: heard "marine integrated items"]. From the introductory "zero" courses the student has picked up a little Python and tools, but nothing concrete.

[00:17:14] Advice to students from outside computer science: start learning Python alongside the course. It matters for this course and for the whole degree, because all coding assignments are in Python. Spend at least one hour a day on the basics. By the end of this semester or the next, that is enough to become a pro [heard: "prof"]. Help is available from the instructor on request.

### How sessions will run, and requests from the class

[00:18:04] Each session has a set of topics to cover. The instructor covers them and gives demo code [heard: "demo quotes"]. Near the mid-semester exam she will share a sample question paper or previous years' papers for practice, and can give additional examples or exercises.

[Instructor asks] [00:18:45] Is there anything else the class wants from her as faculty?

[Q] [00:19:00] A student asked for more focus on the basics, tied to real world use cases.

[A] [00:19:07] Yes, the slides are built that way. Also, the webinar on a topic comes after its theory has been finished in class (the first being linear and logistic regression), so what was studied in class can be tied to what is done hands-on in the webinar.

[Q] [00:20:00] A student said they learn by first asking why something is needed (a teleological style): first see the practical application and why what existed before was not enough, then move to the next thing and study its theory. Is the course taught that way, or bottom-up?

[A] [00:20:31] The reverse: bottom-up. To understand the practical application, one first needs to know what the model is. The example given: linear regression and logistic regression. To someone very new to ML, the names make both look like regression. With some exposure, one knows that linear regression is a regressor (it predicts a number), while logistic regression is linear regression applied to classification (predicting a category). So the course first builds the core mathematical concept behind a model, then brings in an example at each stage, and moves step by step toward the real-time application [heard: "real-time update. Application"].

[Q] [00:22:12] A student who already works on ML models and DRL [unclear: heard "Drl"] asked that examples be shown alongside the theory, since the two together are easier to understand.

[A] [00:22:50] Yes, the slides are designed that way: a concept is covered, then there are examples to work out. This matters for the exams too. The mid-semester exam is closed book and will have a lot of problems to solve, with questions based on the kind of examples and exercises worked in class. The end-semester exam is the comprehensive one and is open book. So many examples will be worked through.


---

## Part 2 of 6 (00:23:57 to 00:41:41)

Machine Learning, week 1, "Module 1 - Introduction", held 2026-10-24. Cleaned from machine-made speech-to-text. This part begins mid-lecture. Slide numbers are not noted: the deck could not be read when this part was cleaned.

### What today's class covers

[00:23:57] Today's class covers the very basic foundational blocks of machine learning: what machine learning is, why it is important, what the different types of machine learning are, what the application areas are, what the challenges are, and a case study.

### Evaluation components (logistics)

[00:24:30] Logistics: apart from the mid-semester and comprehensive exams, the semester has two online quizzes (each perhaps 5 or 10 marks) and two assignments; quiz dates, rules and portions are posted on the course announcement page.

[Instructor asks] Are there any doubts on the evaluation components or any other part of the course handout?

[Q] A student connecting from the United States cannot sit the exam in person. The comprehensive exam is two and a half hours long. Whom should the student approach to take it online?

[A] There is an exam app through which the exam can be taken from overseas. The process will be announced, so there is no need to worry.

### Traditional programming versus machine learning

[00:28:00] The first topic is the introduction to machine learning. Everyone already knows what an algorithm is and how a computer works. There is some input, and it is fed to a computer, which here can be a computer, an algorithm or any intelligent system. The computer then gives the output. This is traditional programming: the data and a set of code are fed in, and that gives the output.

[00:28:40] Machine learning differs from traditional programming in this way: here the data and the output are both given, and as a result the machine learning model gives the program. "Program" here means the logic behind mapping the data to the output. The data can be thought of as the input, and the program is the logic that maps the input to the output. Students should try to see this difference between traditional programming and machine learning.

### The engineering definition: task, performance, experience

[00:29:40] When a definition is wanted from the engineering point of view, machine learning is an algorithm that improves its performance on some set of tasks with some experience.

[00:30:10] Performance is how the output is evaluated: whether it is correct, wrong, or something in between. There is some kind of metric to evaluate the performance of an algorithm.

[00:30:25] The task is what is being performed. For example, based on patient data, finding out whether a patient has a disease or not, or how many patients have cancer or diabetes. That is a task.

[00:30:45] Experience, in machine learning, is the data.

[Instructor asks] Can anyone explain why experience is called the data?

[Class] One student said that it may be how the model gets trained [unclear: the transcript says "getting done"]. Another said that experience [heard: "Excellence"] means a previous set of data, something somebody has done previously: for weather forecasting, for instance, the previous data, the experiences, will be helpful. A third said it may be the history.

[00:31:12] The instructor agreed: it is history. The data on screen is called experience because it is the previous data that is held, the previous experience, the history. Take a diabetes data set as an example. It will have a patient ID, and for each patient the age, food habits, lifestyle, exercise habits and so on. It is the recorded data of a lot of different patients, and that is why it is called experience: once the model comes across this data, it gets to know about different types of patients, based on their behaviour or their different attributes.

[00:32:13] Each row of the data is called a sample. Each column is called an attribute or a feature. Based on the values recorded for the different features, the model can predict for new data: even for a new patient, it can predict whether that patient has diabetes or not. That is why data is called experience.

[00:32:50] This concept is very important and must be understood. One exam question can probably be expected from it: a case study will be given, and the question will ask what the performance, the task and the experience are for that case study.

[00:33:15] A well-defined learning task is given as a tuple of performance, task and experience. For example, take a disease recognition system, or rather a disease classification system. The disease classification, or disease prediction, is the task. The experience is the patient records.

[Instructor asks] Does the class agree?

[Class] Yes.

### Binary classification and multi-class classification

[00:33:57] The performance follows from the fact that this is a classification: deciding whether a particular patient has a disease or not is a binary classification problem. It is binary because each sample, that is each patient record, is classified only as having a disease or not. There are only two classes. Either the patient has a disease, which is 1 or yes, or the patient does not have a disease, which is 0 or no. It is called binary classification because the final target has just two values, yes or no.

[Instructor asks] Is there any doubt?

[Class] No. One student said they had got it.

[00:35:05] So with 0 or 1 there are only two classes. There is another kind called multi-class. Suppose there are three diseases, so three classes, numbered 1, 2 and 3. A patient with diabetes has the final output encoded as 1. A patient with hypertension is classified as 2. A patient who has had a stroke is classified as 3.

[00:36:06] When the question is only whether a patient has a disease or not, the kind of disease is not the focus. The only interest is in classifying the patient as a diseased patient or a healthy patient, and that is binary classification. When the data set gives, as the final output, which disease the patient has (a patient with these symptoms is diabetic, a patient with those symptoms has high blood pressure, that is hypertension, and so on), that is called multi-class classification.

[00:36:50] Students should not get confused here: all of this will be seen clearly in contact session three or four. The example was given only to make the difference between binary classification and multi-class classification clear. It is very important, so students should try to analyse it.

### Performance metrics, and what to practise for now

[00:37:15] On performance, which the instructor had skipped: there are different performance metrics for regression and for classification. These will also be covered later, before the mid-semester exam. For now, given any case study, students should just try to analyse what the performance is, what the task is and what the experience is.

### Worked example: handwritten digit recognition

[00:37:50] The slide gives an example and defines the learning task: improve on task T, with respect to performance metric P, based on experience E. This means there is some set of tasks, or a single task. Here the task is handwritten digit recognition [heard: "handwritten digit regulation"]. A performance metric is given, and the aim is to improve that particular task with respect to the performance metric, which means increasing the performance of the model. It is improved based on the experience, which means there is a set of data, and the performance is improved based on that data.

[Instructor asks] Go through this slide and map it to what was explained on the previous slide: what is T, what is P and what is E? Does the class agree with the explanation?

[Class] Yes.

### Worked example: spam detection

[00:39:29] Another example is a spam detection system, that is a mail spam detection system. For those who do not know what that is: a mailbox receives a lot of incoming mail, and something decides whether each mail falls into the inbox, the updates folder or the spam folder. A spam filtering system takes care of that, and it is managed by a machine learning model.

[Instructor asks] For that machine learning model, what is the task, what is the performance and what is the experience? Can the class map it easily? Are there any doubts on these two examples?

[Class] No doubts; the class was happy to move on.

[Q] Can this also happen through the filters, meaning the labels and the rules that are given?

[A] Yes. Looking deeper into the filtering system, the basic mechanism running behind it is some AI model. It can be an SVM. It is similar to an intrusion detection system. For now, students should not think about any particular models.

[00:41:10] What to prepare: given a case study, be able to write at least three to four lines each on the task, the performance and the experience. That is all for now.

[Instructor asks] Are there any doubts on this [unclear: the transcript says "the bdb", probably task, performance and experience]?

[Class] No.

[00:41:41] The class can go through the next example in the same way.


---

## Part 3 of 6 (00:42:37 to 00:59:17)

Machine Learning, week 1, "Module 1 - Introduction", held 2026-10-24. This part begins
mid-lecture. Slide numbers are not noted: the deck could not be opened when this part was
cleaned.

### Questions on the task, performance and experience examples

[00:42:37] The Instructor paused for doubts on the examples just shown, each of which names a task, a performance measure and an experience.

[Q] [00:42:41] Student: In the game playing example, playing checkers [heard: "plane checker"], is it for one player? Suppose I am playing chess: is it my own experience of playing that gets recorded?

[A] [00:42:48] Yes. Whether the game is played between the system and a human, or between a human and a human, the performance and the experience do not change.

[Q] [00:43:08] Student: In the autonomous driving example, the performance measure is the average distance travelled, and the experience is taken as steering commands [heard: "staring commands"] with camera images. How does the system learn about distance travelled from steering commands? (The student also asked whether the distance means depth with respect to the camera image [unclear: the first half of the question was garbled; "depth" may be a mis-hearing].)

[A] [00:44:16] In autonomous driving the experience is a sequence of images together with steering commands. The steering commands are what tell the system which actions are right and which are wrong. That is the experience. The final aim of autonomous driving is how well the self-driving car drives, with no hits and no rules broken. That is why performance is measured as the average distance travelled before the car makes an error. An error here means, for example, hitting a fence or violating a traffic rule. So the experience is the sequence of images and steering commands, and the performance of the driving is judged by the distance covered before an error is made.

### When there is no past data

[Q] [00:45:35] Student: Suppose the task and the performance measure [heard: "TP"] are there, but there is no data, no history at all, and we are totally new. How can the system improve, and what would the performance be in that case?

[A] [00:46:02] The two examples in question (game playing and autonomous driving) come from reinforcement learning. When there is no experience, a simulator or simulation environment is needed to collect some experience. The reinforcement learning [heard: "RN"] model is built in that simulation environment first, before it is put into real-time execution.

[Q] [00:46:39] Student: So the simulator has to generate the data before the system starts?

[A] [00:46:45] Yes, and that depends on the reward and a number of other things. The system starts from some random point, and from there it sees whether it is moving towards a reward or towards a punishment.

[Q] [00:47:04] Student: So for ML [heard: "MI"], is it a basic need that we always have some data?

[A] [00:47:09] Yes, ML needs data. In practical applications, for an ML model or a DL (deep learning) model, when there is not enough data it is generated. Usually there is at least some basic data, or some similar data, to begin with. There are DL models called GANs with which data can be generated from a model. The statistical methods course will probably also cover how data can be generated from a statistical distribution, using the mean, the standard deviation and so on.

### Spam filtering: the traditional approach

[00:48:17] The class had just seen the task, performance and experience [heard: "TP"] for spam filtering. The Instructor then showed how a traditional approach to spam filtering works.

[00:48:48] First, the problem is studied: what is the problem being solved? Then rules are written. For example, if a mail contains the word "free", or "lucky draw", that mail should be moved to the spam box. The rules are then evaluated. Once evaluation is done, the algorithm for spam filtering is launched. When the performance is not good enough, the errors and the rules are analysed again, and rules are added or modified. This is how traditional programming works: it works on the basis of rules.

### Spam filtering: the machine learning approach

[00:49:49] In the machine learning approach, studying the problem is the same first step. Then a machine learning algorithm is trained on the data that is available. Normally that data is a set of rows: these words are present, so it is a legitimate mail; these words are present, so it is spam. The ML algorithm is trained on that data, and then the solution is evaluated. If the performance metric is good enough, it is launched. If not, the errors are analysed and the ML model is retrained.

[00:50:30] This is the main difference: here the data is what is taken in. What makes data correct, why data is important, what the characteristics of data are, and the pre-processing done before data is fed to the ML algorithm, will all be covered in the second session [heard: "CS2"; unclear: probably "contact session 2", the next class].

[00:51:00] The point to hold on to for now: in the traditional approach the rules are used, that is, decision rules of the if / else kind. In the ML approach the data is used, and no rules are written. From the data, the ML algorithm tries to find out what the pattern of a spam mail is and what the pattern of a normal mail is.

[Instructor asks] [00:51:20] Is the difference clear? Any doubts?

[Class] No direct answer; a student asked the question below.

### How a real spam filter tells a genuine offer from spam

[Q] [00:51:39] Student: In the real world, a mail may say there is a 90% or 99% offer on some product. That may be spam, or it may be a real offer running in a store. Mail providers today do filter the spam correctly, and the genuine offer is not marked as spam. How do they classify using data alone, when the keyword, "90 percent off", is the same in both? What parameters do they consider, and how do they train the algorithm to reach that level of accuracy?

[A] [00:52:48] The keyword was only the first thing mentioned. The decision is also based on the mail itself: its source, its host, and a lot of network parameters. A spam filtering data set, which students can look through, has many features that are evaluated before a mail is decided to be spam or not. It is not a single feature. The features can be the keywords, the e-mail ID, the source address, the host ID and so on.

[00:53:43] The Instructor added an aside from network intrusion detection systems [heard: "Network Intrusion Deduction System"]. They use an approach called sandboxing. When it is not known whether a particular mail, or a particular piece of network traffic, is normal or an attack, it is placed in the sandbox and kept under suspicion. Over a period of time the system learns that it is legitimate traffic, and then it is allowed. It is a kind of quarantine.

[Q] [00:54:27] Student: How does the machine decide, for something in quarantine, whether it is genuine or fake? Is someone telling the machine?

[A] [00:54:39] It can be a domain expert. Even now, when a control system is being moved to an AI based autonomous system, the first level of check is performed by a domain expert. The knowledge of the domain expert is still used. However far ML and AI have come, the domain expert is still placed as the initial quality check.

### The machine learning approach as a loop

[00:55:23] Back on the spam filtering picture: the data is there, the ML algorithm is trained, it is evaluated, and it is launched. Whenever new data comes in, the data is updated and the ML algorithm is retrained. This is how the whole of spam filtering works, and this is how it is automated. (The Instructor began a further sentence about the model once it is trained, and was interrupted by the next question.)

### Does machine learning use no rules at all?

[Q] [00:56:07] Student: When we use an ML algorithm, does it mean we do not use any rules at all, only the algorithm?

[A] [00:56:21] That cannot be said. Decision trees use rules, and data pre-processing also uses rules. The real difference between traditional programming and the ML approach is where the intelligence sits. In traditional programming, the intelligence is the rules. In the ML approach it is not: the intelligence is something the model learns. The model tries to learn the pattern of the input and to map it to the output.

### Why data matters most

[Q] [00:57:15] Student: So it is mainly focused on historical data, or past experience?

[A] [00:57:20] Yes. Data is very important for ML and for DL. Without proper data, however big the model is, it is a waste. Even with a transformer architecture, and a lot of money spent on GPUs and other things, it is wasted if the data is not proper.

[00:57:43] That is why, after the introduction to machine learning, the course does not go straight to building models. Students first learn the different aspects of data, and how data is processed, which means cleaning it: when the data has errors, how it can be turned into quality data. All of this is the subject of the next session.

### Applications of machine learning

[00:58:16] Object categorization: the example given was a room, such as in a play school, where the algorithm should classify what the objects in the room are, for instance where the TV is. The input is an image. It can also be a video, in which case an image is taken from the video and given for object categorization.

[00:58:50] Sequence data: forecasting [heard: "focus something"], such as weather forecasting.

[00:59:00] Medical research: whether a patient has a disease or not.

[00:59:10] Recommendation systems: if a customer has bought one thing, how likely they are to buy another as well. On Amazon, for example, a shopper is told that customers who bought this product, such as a pencil kit, also bought another product [unclear: the second product named was garbled].

[00:59:30] Content management: similarly on Facebook, or on news websites, ML [heard: "MLE"] can be used. The same goes for medical diagnosis, transaction analysis, and speech and text processing.

[00:59:45] The Instructor said the applications shown are only about one percent of what exists. Today, in every field and every business that wants to flourish, the keyword "AI" has to be there. Whether it is useful or not, it is fashionable now to use the word AI.

[Instructor asks] [00:59:55] Do you agree with this point?

[Class] The answer, if any, falls in the next part.


---

## Part 4 of 6 (01:00:17 to 01:17:10)

Machine Learning, week 1, "Module 1 - Introduction", held 2026-10-24. This part begins
mid-lecture, while the instructor was listing applications of machine learning.

### Applications, continued: planning and problem solving (slide 17)

[01:00:28] In the same way, machine learning is applied to planning: navigation, path finding, gaming, controlling and similar tasks. It is also applied to problem solving and pattern recognition. The applications are not restricted to the ones on the slide. AI can be used in any application, whether through machine learning (ML) or deep learning (DL).

### Common use cases (slides 18 to 21)

[01:00:50] The common use cases listed are smartphone applications, transportation optimization and web services. The instructor remarked that these are old examples.

[01:01:10] In the security and transaction domain (slide 19), AI is used for analysis. Self-driving cars use reinforcement learning. Other uses in this group are fraud detection in banking, and email filtering or spam filtering.

[01:01:29] Another use is estimating prices in travel: the price of a flight is dynamic, and AI is used to set it. In cyber security, which the instructor said had been talked about earlier, the examples are intrusion detection systems, video surveillance and object detection. All of these use AI or ML [heard: "MLE"].

[01:01:55] Customer support systems (slide 20) are another use. Chatbots are now everywhere, and they are customer support systems. Google Assistant, Apple's Siri and Alexa all have AI in them.

[01:02:10] Recommendation systems (slide 21) are a more detailed version of what the instructor had explained before. They are in every e-commerce website and in Netflix. When a person watches a thriller movie, movies are suggested to them based on their previous movie preferences. All of these are recommendation systems.

### When to use machine learning, and when not to (slides 22 and 23)

[01:02:46] The question may arise of why ML should be used at all. ML is used when human expertise does not exist, and when humans cannot explain their expertise. ML is now used for everything, but it was mainly designed for places where human expertise cannot be applied.

[01:03:10] The first example is navigating on Mars. A human cannot go to Mars: it is expensive, and a human cannot do the navigation on Mars. The second example is biometrics, which is a kind of pattern matching that a human cannot do. The third is personalized medicine: the models need to be customized for personalized medicine, and a human cannot do that. The general point is that ML is used whenever a human cannot do a complex task.

[Q] [01:04:01] A student said the third point on the slide, that models must be customized, was not clear, and asked what it means.

[A] [01:04:08] Taking personalized medicine as the example: it is very difficult for a human to give personalized medicines at run time, but for an ML model it is easy to suggest them.

[Q] [01:04:41] The student followed up: so the point is that the model can be customized? [unclear: heard "most model can be customized"; probably restating the slide's "models must be customized"]

[A] [01:04:45] Yes. ML can be used when the task is very complex. But ML need not be used to calculate payroll, because there is nothing to learn there. It is just a simple calculation.

[Q] [01:05:14] Another student felt there was a contradiction. If ML can solve something for which humans have no expertise, such as navigating on Mars, what is the experience for that model, and who provides that experience?

[A] [01:05:31] Human expertise here is not about experience. Take a robot, or any other ML-based instrument, and assume it has some intelligence in it. A rover can stay on Mars for even 100 days, but a human cannot do that.

[Q] [01:06:02] The student continued: how well the rover functions depends on the features that are provided to it. When humans do not know the conditions on Mars, for example whether the surface is plain or whether there are stones or rocks on it, what features are given to the ML model [heard: "AML model"] to train it, so that it behaves appropriately when it lands on Mars?

[A] [01:06:07] The instructor said the student was mapping expertise onto experience. The instructor then asked how analysis of Mars [heard: "mass analysis"] is normally done: the rover sends back pictures, the ML model analyses those pictures, and it does the navigation there. The point is not that humans give no input. The comparison is between sending a human to Mars and sending a robot to Mars, and which of the two is efficient [heard: "sufficient"]. The student agreed that sending a robot is efficient. In such complicated situations, ML can be used. The main objective of the slide is to show when to use ML, and for which problems ML should not be used.

[Q] [01:07:34] A third student added to this: the Mars example is part of reinforcement learning, where the data is simulated instead of using an actual data set created by humans. Is that right?

[A] [01:07:40] Yes.

### Why only ML: tasks that can only be defined by examples (slides 24 and 25)

[01:07:51] The next question is why only ML. The class had already seen examples of experience earlier. It is very hard to write programs that solve problems like recognizing a handwritten digit [unclear: heard "problems like Greg"; the slide reads "recognizing a handwritten digit"]. The class had already seen the handwritten digits. Writing an algorithm for this is complicated, because it is not possible to explain properly through code what distinguishes a digit 2 from a digit 7.

[01:08:35] The instructor pointed back to a digit seen earlier. The instructor might classify it as a 6, or as a 2, and someone else might classify it as a 2. It depends on the person. Writing an algorithm for this is therefore very difficult. That is why ML is used: only ML can be used here.

[01:09:05] ML also tries to reveal the hidden relationships and correlations in the data. And with ML, the data can be updated continuously whenever new data becomes available.

[01:09:25] On the pattern recognition slide (slide 25), it is very hard to say what makes a 2 [heard: "what is true"]. The instructor pointed at several of the handwritten shapes in turn: each of them can be a 2. They are different ways of writing 2. One of them might look like a Z, but someone might write a 2 like that [unclear: heard "someone might try to ask this"]. It is much easier for ML to classify which is a 2 and which is a 0 or a 7, based on n number of data [heard: "Ndr number of data"], than for a human to classify them.

[Q] [01:10:18] A student asked how the result can be trusted, since nobody knows which one is right.

[A] [01:10:22] There are classification metrics for this, which the class will see later. Anyone who wants to know right away can also look up CNNs.

[Q] [01:10:44] The student asked to go back to the previous slide and restated the question. The slide shows different varieties of 2. If the ML model decides that one of them is a 2, do people simply have to agree that it is a 2, since there is no human intervention in this case?

[A] [01:11:02] That depends on the training data, and on how much training data there is. If there is a proper amount of training data that covers most of the different ways of writing a 2, then the model can easily identify a 2. Otherwise there will be a misclassification.

### Types of ML: supervised, unsupervised, reinforcement (slides 26 and 27)

[01:11:33] There are usually three types of ML: supervised, unsupervised and reinforcement.

[01:11:45] Supervised learning is when there is some kind of pattern to follow. For example, there are classes red, orange, yellow, purple, blue and green, and a number of inputs. A red coin cannot be placed in the orange space. The task is mapping the red one to the red bucket, based on colour or based on shape. This is supervised learning, and there is feedback: if the red coin is placed into the orange space, that is wrong, and there will be feedback saying so.

[01:12:40] In unsupervised learning, there is a cluster of data, and the task is to organize it based on some property. That property can be similarity of shape or similarity of colour. There is no foundation, no base, that says how the items should be placed. So in unsupervised learning there is no feedback.

[01:13:10] In reinforcement learning there is feedback, but it is delayed feedback. It can be a reward or a penalty, similar to the earlier example [unclear: heard "the one in the bus"] or to autonomous driving.

[Q] [01:13:32] A student said the third type, reinforcement learning with its delayed feedback, was not clear [heard: "I'm tired of a third one" and "Delete it"], and asked what exactly reward and penalty are.

[A] [01:13:54] The class will learn this later; for now it is enough to hold on to the fact that reinforcement learning (RL) [heard: "LL"] gives delayed feedback. The instructor then gave an example. A child is trying to organize a set of pictures: some animal images, such as an elephant, and some vegetable images, such as a pumpkin [unclear: one item was heard as "a clown", perhaps "a cow"]. The pictures need to be grouped by category. At first the child does this under the instructor's supervision. Every time the child places an image correctly, she is given a chocolate. That is a reward. If she places it wrongly, for example a vegetable image among the animal images, a chocolate is taken back from her. That is a penalty. The child is to be thought of as an agent.

[Instructor asks] [01:14:56] Is the agent's ultimate aim to increase the reward or to increase the penalty? Does it want more chocolates or fewer chocolates?

[Class] [01:15:19] More chocolates. [unclear: the student's reply was heard as "please write more jobs"; the instructor confirmed more chocolates]

### Examples of data: features and samples (slides 28 to 30)

[01:15:21] The first machine learning example [heard: "machine learning exam"] is employability prediction (slide 28). The data has CGPA, communication skills, aptitude and programming skills. Based on these, the aim is to predict whether a job will be offered or not. This is one example of a data set. The columns named are the features, and the rows are the samples.

[01:16:07] The second example is predicting the price of a used car (slide 29). The instructor counted the columns on the slide: there are six features and one sample. The purpose of this example is to understand what a feature is and what a sample is.

[01:16:30] The third example is a market segmentation study (slide 30). Based on the zip code, the family income, the number of visits per month and the average money spent in a month, the aim is to do customer segmentation: to find who the big spenders and the low spenders are. Each of these groups can then be sent targeted marketing advertisements.

### Supervised learning: classification (slide 31)

[01:17:10] Having seen what supervised learning is, the next topic is classification. The goal is that a previously unseen record should be assigned a class as accurately as possible. A model is trained on the data. That trained model then does the prediction, or classification, on new data.


---

## Part 5 of 6 (01:17:57 to 01:38:45)

Machine Learning, week 1, "Module 1 - Introduction". Cleaned from machine-made speech-to-text.
This part begins mid-lecture, on the slide that defines supervised classification.

### Supervised learning: classification, and what x and y are (slides 31 and 32)

[01:17:57] The slide states the setting as: given (x1, y1), (x2, y2) and so on. The instructor checks that the class can say what x and y stand for, using the used car example from a little earlier (slide 29).

[Instructor asks] Given (x1, y1), what is x, or xi?
[Class] The features.

[Instructor asks] And what is y?
[Class] The price. (One student answered mileage and price together; the instructor confirmed price.)

[01:18:27] Price is y because it is the thing you want to predict. So each example is a pair (xi, yi), written with or without the index: (x, y) or (xi, yi).

[01:18:31] In classification you are trying to learn a function f(x) that predicts y given x, where y is categorical. Categorical means the answer is one of a set of classes, such as yes or no.

[01:18:31] The example on the slide predicts whether a patient's tumor is benign or malignant. Assume the one thing known about each patient is the tumor size. Based on the tumor size, the task is to classify the tumor as benign or malignant.

[01:19:33] On the plot, after a certain point along the tumor size axis there are a lot of malignant samples. So whenever the tumor size crosses that point, the tumor is mostly cancerous, leaving out two blue points that sit on the wrong side. Whenever the tumor size is less than that point, it is mostly benign. (Slide 32 writes this learnt classifier as: if x > T, malignant, else benign.)

[01:19:33] This is a binary classification problem, because there are only two classes: yes or no, benign or malignant.

### Applications of classification (slide 33)

[01:19:33] Applications of classification include Google image classification, face recognition systems, spam filters, document tagging, and intrusion detection systems [heard: "intrusion reduction system"; the slide lists fraud detection at this point].

### Classification with more than one feature (slide 34)

[01:20:35] The x can be multi-dimensional. The earlier plot was one-dimensional (1D), because the classification was based on the tumor size alone. (The instructor first called it two-dimensional and then corrected herself.) This plot is two-dimensional (2D): the classification is based on age and tumor size together.

[01:20:35] According to this data, at a lower age and a smaller tumor size the tumor is benign. As the age increases and the tumor size increases, it is malignant.

### Supervised learning techniques (slide 35)

[01:20:35] Examples of supervised learning techniques are linear regression, logistic regression, and the other models of that kind listed on the slide.

[01:21:39] Supervised learning [heard: "supervised regression"] is simply the case where you have x and you also know y.

### A first mention of unsupervised learning

[01:21:39] There is another case: you know only x, and you do not know y.

[Instructor asks] If you do not know y, what is this called?
[Class] Unsupervised learning.

[Q] A student checked: if we do not know the y, that is unsupervised learning?
[A] Yes, correct. For that case there is a different set of techniques. Basically, the data points are grouped based on the distance between them.

### The workflow of supervised learning (slide 36)

[01:22:19] The workflow of supervised learning, for classification: there is a training image. From it, the features are extracted. The model is trained on them. The result is a learned model.

[01:22:19] Then there is a testing image, which is the new data. Its features are extracted, it is passed to the learned (trained) model, and the model makes the prediction: whether it is an apple, a pear, or whatever else.

### Supervised learning: regression (slide 37)

[01:22:19] Classification is one type of problem. The other type is called regression.

[01:23:20] Regression is normally called prediction. Here too, the aim is to predict y given x. For example, predicting the rent of a house: you would predict it from the locality, the number of rooms and the area.

[01:23:20] The slide plots the Arctic sea ice extent across the years. The points are the data points, and the line through them is the regression line. All of this will be studied later. For now the point to take away is that supervised learning has two types of problem: one is classification and the other is regression.

### Unsupervised learning: grouping customers (slide 38)

[01:23:20] The lecture moves to unsupervised learning. The picture shows different communities of people.

[01:24:23] Based on their purchasing behavior, they are sorted into groups: perhaps one group is low spend, one is medium spend, one is high spend [heard: "I spend"], and one is [unclear: probably "premium"; heard "PREM"].

[01:24:23] Similarly: people who buy X tend to buy Y. For example, people who buy milk will tend to buy eggs. So the grouping is done based on some factors.

### Clustering (slide 39)

[01:24:23] The slide shows a set of different data points. Based on some distance, or some other characteristics, you try to cluster them. This is called clustering.

[01:25:24] The goal is that intra-cluster distances are minimized and inter-cluster distances are maximized. All the green points should be close together: that is the intra-cluster distance. The distance between a red point and a green point should be as large as possible: that is the inter-cluster distance.

### Applications and techniques of unsupervised learning (slides 40 and 41)

[01:26:05] A few examples of unsupervised learning: recommendation systems, spam filtering as well, and targeted marketing, as seen earlier.

[01:26:05] In supervised learning there were two types of technique, classification and regression. Similarly, in unsupervised learning there is clustering, just seen, and there is visualization and dimensionality reduction [heard: "dimensionality detection"].

[01:26:05] Dimensionality reduction works like this. Say you have 55 features. To reduce the complexity of the model, you want to bring this down to 20 features. That is dimensionality reduction, and there are techniques for it, such as PCA (principal component analysis, as the slide expands it).

### The workflow of unsupervised learning (slide 42)

[01:27:05] The workflow of unsupervised learning: you have the unlabeled data, you extract the features, you give them to a machine learning model, and the model gives you groups, for example a group of animals or a group of birds, based on certain characteristics.

[01:27:05] The instructor's advice at this point: do not worry about the details yet. Just be clear about what the different types of learning technique are. Each of them has its own algorithms, which come in later classes.

### Reinforcement learning (slides 43 to 46)

[01:27:05] Reinforcement learning is a feedback-based learning mechanism.

[01:27:05] The instructor goes back to a picture shown earlier in the lecture, a classroom. The classroom is the environment. The agent is the kid. The teacher is the interpreter [unclear: heard "the instructor is the teacher"; the instructor uses "interpreter" for this part a moment later]. Based on all these interactions, the kid gets either a reward or a punishment.

[01:28:45] As the slide puts it (slide 43): for each good action the agent gets positive feedback, and for each bad action the agent gets negative feedback, or a penalty. The slide's example is how a robotic dog learns the movement of his arms: whenever he makes a right move, he gets a reward. The agent always tries to maximize the reward and reduce the penalty.

[01:28:45] In the diagram (slides 44 and 45) there is the environment. Assume the instructor is the interpreter: she watches what action the agent is doing, and based on the action the agent receives a reward or a penalty.

[01:28:45] The diagram also shows the state, the current state of the system. The dog is the agent and he does some kind of action, with the outcome taken to be either happy or grumpy [unclear: the wording about happy or grumpy was broken, and it is not clear whether this describes the dog or its owner]. If the result is happy, the observation is a reward. If the result is grumpy, the observation is that there is no bone for him.

[01:29:48] Another picture (slide 46): there is an environment with a fire in it, and an agent, a robot, who sees that there is a fire. He has to decide whether to put water on the fire or to go near it. The correct action [heard: "current action"] is to put water on the fire. But here he goes and touches it. Then he does not get the reward, which means he has made a bad action. Next time he will have learnt that he should not go near the fire and needs to do the other action.

### Summary of the types of learning (slides 47 and 48)

[01:30:48] So far: supervised learning, unsupervised learning, something called semi-supervised learning, and reinforcement learning. These are the different types of learning in ML. This course covers supervised and unsupervised learning specifically.

[01:30:48] Slide 48 is a basic comparison of supervised, unsupervised and reinforcement learning. The instructor did not go through it and said to read it later.

### Semi-supervised learning (slide 49)

[01:30:48] Sometimes you get only partially labeled data. For example, a data set of 100 samples has only 20 to 30 labeled samples, and the remaining 70 are unlabeled.

[01:31:50] In that case you combine the concepts of unsupervised and supervised learning [heard: "unsupervised and semi-supervised"; the slide says unsupervised and supervised].

[01:31:50] For example, there is a new class [unclear: possibly "a new sample"]. The distance between each data point is calculated, to see which points are closer to this class. That is how the data gets labeled.

### Batch, mini-batch and online learning (slides 50 and 51)

[01:31:50] Based on how the training data is used, learning can be classed as batch learning, mini-batch learning, and incremental learning.

[01:31:50] Batch learning uses all the available data, at the start of the training itself. Mini-batch learning uses only a subset of the available data at a time. With 100 samples: batch learning uses all 100 samples. Mini-batch learning divides the 100 samples into 10 subsets and trains the model that way.

[01:32:54] Online (incremental) learning: once a model is deployed, new data keeps coming in, and you can feed that new data into the model. Or, put another way, you use a single training sample at a time to train the model.

[01:33:52] To restate mini-batch learning: you have lots of data, you divide it into subsets, you train the ML algorithm on these, and then do the rest of the process.

[Q] A student asked what benefit mini-batch learning brings: why chunk the data up, and does it help in some way?
[A] There is a lot behind chopping the data into pieces. There are things called cross-validation and [unclear: probably "dropout"; heard "draw"], and the benefits will be seen there. A similar concept comes up again in deep neural networks. You go for subsets when you want a more generalized model, or a better-fit model. Each subset includes a mixture of all the different samples. You can then evaluate the model's performance on each piece of data, and finally take the average.

### Instance-based and model-based learning (slide 52)

[01:35:39] Also based on how the training data is used, there is instance-based learning and model-based learning.

[01:35:43] Everything seen so far, such as logistic regression and linear regression, is model-based learning. There, you have data, you have a model, you train it, and you do the prediction.

[01:35:43] In the other kind you do not have a model. You just have the data, and you do a prediction, a classification or a grouping from it. This is instance-based learning (the first picture on the slide; model-based is the second). It means that the classification, or the labeling of a new instance, is done based only on the samples you have.

[01:36:43] In the picture there is a new instance. Near it are two triangles and one square. So, by majority voting, the new instance will be a triangle.

[01:36:43] In the model-based picture, there is a model, and the model is what predicts whether the new instance belongs to the triangles or the squares. In the instance-based picture there is no model.

[Q] A student asked whether instance-based learning is related to unsupervised learning, and whether model-based learning is supervised.
[A] Yes. Model-based is mostly supervised. For now you can take it that way. KNN (k-nearest neighbors) comes under instance-based learning, and the instructor said it is unsupervised. [Note for the later writer, not said in the lecture: KNN is normally taught as a supervised method, since it needs labeled neighbors to vote. Check this before relying on it.]

[Q] A student asked whether the second picture [unclear: heard "feature two"] is model-based learning, and whether that is supervised.
[A] Yes. Model-based learning is supervised. The first picture is the unsupervised one.

### Open source tools (slide 53)

[01:38:29] There are a lot of open source tools that can be explored. (Nothing more was said about the slide in this part.)

[Q] A student asked which reference books the class should use.
[A] The instructor will upload all the materials. (The answer continues past the end of this part.)


---

## Part 6 of 6 (01:39:29 to 01:54:30)

This part begins mid-lecture.

### Accuracy against interpretability of models (slide 55)

[01:39:29] Logistics: the instructor will upload the books and materials to the class group.

[01:39:29] The slide on screen compares different machine learning models by their accuracy and their interpretability. The instructor told the class not to get confused by it for now, because the models on it have not been taught yet. The slide is to be left aside as of now, and it will be explored later, as each model is studied one by one.

### The ML workflow (slides 56 and 57)

[01:39:29] The ML workflow will be covered in the upcoming class. In outline it is: data, then training, then model building, then the final prediction task.

[01:40:29] The first step is to study the problem and ask whether ML should be used for this particular problem at all. That is the first decision. After that comes the data: it has to be gathered, organised and pre-processed. These steps will be seen in the next class.

[Q] [01:40:56] A student asked about the point on the slide that says "Can I solve it analytically?": does it mean that only analytical problems can be solved with the help of ML?

[A] [01:41:09] No. The point asks whether ML is needed for the problem at all, or whether the problem can be solved analytically, without ML.

### Demo case study: car price from mileage (slide 58)

[01:41:21] The case study on the slide is about a car's mileage and its price. [unclear: the instructor also mentioned a third variable and something heard as "end error"; neither is on the slide, and what was meant could not be made out.]

[01:41:21] The steps of the case study, in order:

- First, define the objective. This is needed for any problem.
- Then do the data collection.
- Once the data is there, it must go through data pre-processing, whether or not the data is believed to be good.
- Once pre-processing is done, analyse the data, so that the data is better understood.
- Then choose the model: whether to go for supervised or unsupervised learning, and which model to use.
- Then decide the performance metric.
- Then enhance the performance of the model.
- Finally, evaluate on the test set.

[01:42:24] For students who do not know what a training set and a test set are: assume there are 100 samples. Of these, 70 samples are used as training samples, for building the model [heard: "building the data"], and the remaining 30 are used as test data, for evaluating the performance of the trained model.

### References (slide 59)

[01:42:24] The slide lists the references for this module. The instructor then asked whether there were any doubts on any of the concepts so far.

### Questions from the class

[Q] [01:43:10] A student asked, out of curiosity: in reinforcement learning there is a reward function, but that reward function is written by a programmer. So could it be highly biased?

[A] [01:43:36] The reward is based on the action taken. Reinforcement learning has many algorithms of its own, just as supervised and unsupervised learning do. There are many mathematical foundations and core concepts that have to be explored before a reward function or a penalty function is designed. It is a separate topic, a subject in itself. (The question of bias was not answered directly.)

[Q] [01:44:11] The student asked whether that will be part of this course.

[A] [01:44:14] No, not in this ML course. Here only supervised and unsupervised learning are covered.

[Q] [01:44:23] Another student asked whether reinforcement learning is part of the master's programme.

[A] [01:44:29] There should be one subject on it in semester 2, called deep reinforcement learning. The instructor was not sure whether it is a regular subject or an elective.

### The lab notebook (lab.ipynb)

[01:44:47] The instructor has uploaded the slide deck along with some code blocks, for students to go through in their free time. She thinks it is basically a decision tree. Students who know Python can simply go through the code blocks; nothing more is required. (This matches `lab.ipynb`, which builds a decision tree classifier on the zoo data in `zoo.csv`. The notebook was mentioned, not walked through.)

[Q] [01:45:34] A student asked whether there will be a lab for algorithms such as linear regression and logistic regression [heard: "logistic regations"], where the practicals are performed.

[A] [01:45:44] The course portal has a lab section (a virtual lab). Students can use it to explore further.

[Q] [01:45:54] The student asked whether that lab work is part of an assignment, or just something to know.

[A] [01:45:59] It is not graded; students can simply work on it. But both assignments must be executed on the virtual lab.

[Q] [01:46:20] The student asked whether the assignments will cover regression.

[A] [01:46:24] Yes. The first assignment will be on regression and the second on classification. The first assignment and first quiz come before the mid-semester exam; the second quiz and second assignment come after it.

[Q] [01:46:55] A student asked: since there are maths questions in the mid-semester and final exams, can the class get earlier question papers to become familiar with the paper pattern?

[A] [01:47:10] It depends on the instructor in charge [heard: "Ic"], but they will most likely be shared before the last module for the mid-semester exam is reached. Now is not the right time: sharing a question paper will be useful only after at least two or three sessions have been covered.

[01:47:47] The instructor added what to expect from the exams. The mid-semester exam will probably have a lot of numericals. The comprehensive end-semester exam is open book, so its questions are logical and conceptual: a case study is given, and the student is asked to justify why a relationship holds and why a particular model is used.

### How maths and statistics connect to machine learning

[Q] [01:48:22] A student asked for a complete overview example, a small theoretical one such as predicting a house price, showing how maths, statistics and the training of models connect: how everything the students learn, such as differentiation and matrices, comes together in machine learning.

[A] [01:48:58] The statistical approaches the students are learning will be highly useful in data pre-processing. (The student restated it: the phase of cleaning up and pre-processing the data is where statistics is used, and the instructor agreed.) That is the subject of the next session.

[01:49:17] From the third session on, the course goes into model building and the different models. When the working of a model is looked at internally, in theory, that is where differentiation, vectors and algebra need to be understood. (The instructor also began to mention matrices [heard: "mattresses"].)

[Q] [01:49:47] The student asked why those are used in training the model.

[A] [01:49:47] It is not exactly about training the models. When the training data is fitted to a model, the first thing is to understand how the model works. Whenever a model is studied, its theoretical side is explored first. Every model has what is called a learning phase. In the learning phase there is a cost function, optimisation and so on. That is where vector algebra, matrix operations and differentiation are used [unclear: a word heard as "sponsors" followed "differentiation and all these"]. That is why these topics were set as prerequisites for the course.

(The instructor did not give the worked house-price example that was asked for; the answer stayed at this general level.)

### Is the set of models fixed?

[Q] [01:50:43] A student asked whether there is a definite set of models, or an infinite number, so that anyone can make one.

[A] [01:50:53] For now there is a finite set of models, which will be explored in this semester of the course. Beyond that there is optimisation: each model comes with parameters, and students are free to enhance a model based on those parameters. But the basic model, or basic learner, is what is learnt in this course.

### Remaining questions (course logistics)

[Q] [01:52:12] A student asked whether the class can get the list of elective subjects that were available to previous batches.

[A] [01:52:23] The instructor does not have access to that list. She will check with a senior and get back.

[Q] [01:52:59] A student asked whether the instructor has the programme curriculum from semester 1 onwards, for the whole programme and not for one subject, because the subjects in the brochure differ from those in the meeting invites received.

[A] [01:53:18] The instructor does not have it. Another student said they have it and can share it later, and the instructor suggested the students share such information among themselves.
