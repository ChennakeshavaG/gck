# Transcript: Machine Learning, week 1 (lecturer B)

Lecture held 2026-10-24, "Module 1 - Introduction", 00:00:03 to 02:09:18. Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named. Slide numbers refer to `slides.md`, lecturer B's copy of the module 1 deck; its last table maps them to lecturer A's numbering.


---

## Part 1 of 6 (00:00:03 to 00:22:42)

The session opens. The instructor greets the class, asks what students expect from the course, and explains why knowing what happens inside a model leads to better choices of features and models. She then walks through the course handout and the course portal: where materials and recordings are kept, the course plan, the textbook, the evaluation scheme, the lab platform and the webinars. Students ask about the lab language, setting up their own machines, and how to find their section. Apart from the remark on data preparation and features, no machine learning is taught yet. The instructor is showing the course handout and the portal, not the slide deck, so no slide numbers are given. The course plan, books, evaluation scheme and lab plan she reads out also appear on slides 4, 5 and 7.

### How to ask questions (logistics)

[00:00:43] Students can ask aloud at any time, since the instructor keeps her microphone on, or type in the chat box, which she watches on another device and answers in class. After class hours, questions go to her Teams chat; replies may be a little late, but they come.

### What students expect from the course

[Instructor asks] [00:01:45] What does the class expect from this course, and why machine learning?

[Class] [00:02:11] One student sees the course as the starting base for understanding AI and ML.

[Instructor asks] [00:02:20] Is anyone already working on machine learning models at their workplace?

[Class] [00:02:29] The same student uses high-level models such as GPT, and high-level agents, at work: importing them and doing a little on top. The core concepts are not clear to the student in depth. The student wants to learn how to create their own models, to understand LLMs better, and to see how machine learning helps there.

### Why one should know what happens inside a model

[00:02:52] The instructor promises that after this course students will know when, what and how to use ML. In a Python notebook it is easy to call a method, train the model and test the model without thinking about what happens inside it: why the parameters have to be tuned, or what the initial parameters should be. That is when people take wrong decisions, such as choosing the wrong model for the right data, and then mostly blame the data, saying it is not correct. That is not always the case; often the data is correct. The data needs to be cleaned, in other words pre-processed thoroughly, and the right pointers or items have to be extracted from it. The technical term for these is features. So the order is: identify the right features from the data, then apply the right machine learning model.

[00:03:55] Because Python, and coding in general, has become very easy, people put little thought into these steps. After this course, students will be the ones in their teams who can discuss this in depth.

### A request to go slowly

[00:04:15] A student says they have worked on the data side for about 13 years, but this is their first machine learning course, and there is a gap to fill in learning something new. The instructor replies that she can learn from the student as well, because the student sees real data, real situations and real client issues, while she comes from a different world.

[Q] [00:04:53] The same student asks whether the instructor can go a little slowly on explanations.

[A] [00:05:01] Yes. She thinks of herself as slow, but if she seems to go fast on any concept, students should stop her at any time and she will repeat it.

### Where materials and recordings are kept (logistics)

[00:05:24] The course handout is on the Taxila portal (the course portal) and will also be shared in the Teams channel.

[00:05:24] Lecture slides are shared in the Teams channel the same day, and class notes within half an hour of the session, so there is time to go over them before the next lecture. Any other material used is also shared in MS Teams.

[00:06:28] In Teams, under "Shared", there are two folders: "eClass" for the lecture material and "Recordings" for the recorded live sessions, which are saved there automatically.

[00:06:28] Sections: several faculty teach different sections of this course. Students may sit in whichever classroom suits their learning style, since no professor is better than another. The recordings and class materials in a student's folder, though, come only from the faculty of their own section.

[Q] [00:07:47] A student asks whether assignments are submitted to the instructor or to someone else.

[A] [00:07:54] The instructor says she will come to that later. No answer is given within this part; she says only that assignments are individual and have no extensions.

[00:07:59] Logistics: a student who joined with a personal ID instead of the institute (BITS) ID was let in today, but will not be admitted from the next session. Students must log in with their institute ID.

### Textbook and references

[00:07:59] The handout lists Mitchell's textbook of Machine Learning [heard: "Michelle's textbook"]. It is a widely followed book. Anyone who still wants the feel of a paper book and will buy one book should buy this one. Otherwise, the information is available everywhere, and most of what is taught can be found in many materials on the internet.

[00:09:01] The handout gives two references, but the course follows several other references too. Where they are needed, references are given on the slides themselves.

### Course plan

[00:09:01] The course has 11 modules spread over 16 sessions. The first two sessions are easy: today is the introduction, and next week is about data. Students should not be overwhelmed by the words used today; all of them are taught in later classes, and the instructor will use easier terms if asked.

[00:09:01] The next class is about how to deal with data, and why data has to be handled correctly; this is explained thoroughly in one session. That session is very important, because data pre-processing, making the data ready for ML or AI models, takes 60 to 70 percent of the time. Picking the right model follows almost automatically once the data is set up well.

[00:10:04] From the third module to the ninth (ensemble learning), all modules are supervised learning models. This is where the machine learning models start: regression, classification, decision trees and so on, up to ensemble learning. Then comes unsupervised learning. The only difference between supervised and unsupervised learning is the class label. When there is no class label, different models are needed. Unsupervised learning takes one module.

[00:11:04] The last module, the eleventh, is about evaluation: once a model has been used and one likes it, how to defend the claim that it is the correct model, and how to evaluate it.

### Evaluation scheme (logistics)

[00:11:04] Quizzes: two quizzes of 10 marks each, and the better one counts. Each quiz is open for a short window, about 5 days to a week at most, with no extension, re-quiz or makeup quiz, even on request. The instructor repeats this because they are the easiest 10 marks and she does not want anyone to lose them.

[00:12:06] Assignments: 20 marks, 5 for Assignment 1 and 15 for Assignment 2. They are individual, not group assignments, with no extensions and no makeup. With focus, the 30 marks from quizzes and assignments are easy marks everyone should get.

[00:12:06] Mid-semester exam (evaluation component 2): closed book, 30 marks, sat at exam centres, with no cheat sheets or slide decks allowed.

[00:13:08] Comprehensive exam (evaluation component 3): open book, 40 marks. Around the 13th or 14th session, one collated PDF of all the slides with a BITS watermark [heard: "water market", "watermarker"] is shared. Printouts of that PDF are allowed; the regular weekly slides are not. Books from a proper publishing house are also allowed [unclear: heard "Not the printed books, published books", probably meaning printed copies of books are not allowed, only published books]. Emails will set out what is and is not allowed.

[00:14:11] The total is 100 marks, with relative grading.

### Lab work on Prayog Shala (logistics)

[00:14:11] Classroom sessions are mostly not hands-on: with the depth of the syllabus, there is no time to walk through Python notebooks in class.

[00:15:12] For hands-on work, the Taxila (eLearn) portal has a tab called Prayog Shala, the lab, with lab sheets for all the modules. It gives cloud-based resources with all the needed Python libraries pre-installed, so nothing has to be set up. Each student gets 20 hours on it, and one email is enough to have the time extended. Hands-on work is done in students' own time.

### Webinars (logistics)

[00:16:15] There are four webinars: hands-on sessions run by learning facilitators recruited for this. They are on weekday evenings, around 7:30 or 8:30, not at weekends; the exact times are not yet known [unclear: heard "The 22 times are not yet known"]. Classroom teaching is not complete without hands-on work, which is why the webinars exist.

[00:17:17] The facilitators post the Python notebooks beforehand, with some cells left empty, so students can come prepared and work along during the webinar. Weekday attendance is hard for working students, so the webinars are recorded. Students can play them in free time, for example while stuck in Bangalore traffic, and at least listen.

### Questions on Python and local setup

[Q] [00:18:28] A student asks which language the lab sessions need.

[A] [00:18:34] Python. All webinars, lab sessions and other lab components are in Python only, and so are the assignments. Students may work in another language if they want.

[Q] [00:18:58] The same student, who is very new to Python, asks whether the instructor can recommend a course.

[A] [00:19:04] A Python course called Code Zero [unclear: name of a self-learning Python course given at the start of the programme] has already been provided. The student says they joined late and missed those two courses. The instructor answers that those were never taught courses; they are self-learning courses.

[Q] [00:19:34] A student asks whether any initial setup is needed on their own machine for the course and its experiments.

[A] [00:19:46] No. Prayog Shala has all the setup; students can go there and do the lab work and practice sessions.

[Q] [00:19:54] The student checks whether anything else is needed on their own machine for experiments and lab sessions, given the dedicated lab environment.

[A] [00:20:11] Nothing else is needed. For more practice beyond Prayog Shala, students can use Google Colab [heard: "Google Collab"], install whatever libraries they want, such as scikit-learn [heard: "scikit libraries"], and work there.

### Which section a student belongs to

[Q] [00:20:39] A student asks how to know which section they are assigned to; seven sections show in their course.

[A] [00:20:51] On the Taxila portal each student is assigned only one section.

[Q] [00:20:57] The student says the general page shows who is in charge, the sections and who teaches each, but not which section is theirs. Another student cannot see it either.

[A] [00:21:16] The instructor does not know how the student portal looks, and cannot check each student's section one by one. After today's session, whichever faculty's recordings arrive in a student's Teams folder, that is the student's section.

[Q] [00:21:44] The other student says they can check with support [unclear: heard "management at window support"], and that four faculty seem to be teaching; then says there are ten invites in their calendar.

[A] [00:21:52] Eight faculty teach the course this time. The invites are there because students are free to choose any section. A student's section is already given on their Taxila page; otherwise, by about 12:30 today, they can check whose recordings arrive in their Teams folder. There is no hard rule about sections: the division only spreads the headcount evenly, and all faculty try their level best.

[00:22:42] A student starts to say that the only reason they asked about sections [heard: "this action"] was things like quizzes and (the sentence breaks off). The part is cut here, mid-sentence.

---

## Part 2 of 6 (00:22:48 to 00:43:48)

This part finishes the course logistics, then the instructor introduces herself and goes through the course objectives, the kind of data the course works with, the textbook, the evaluation, the prerequisites and the lab plan (slides 3 to 7). The teaching then begins: how machine learning, AI and data science differ, with examples of each; the agenda for the session (slide 9); supervised and unsupervised learning, shown on a table of student marks; the other names for the class label, the features and the rows; and common uses of machine learning on smartphones (slide 10). The part begins in the middle of a student's question. For the comparison of machine learning, AI and data science, the instructor talked over a picture (machine learning inside AI, data science as a larger bubble) that is slide 8 of her deck (lecturer A's deck does not have it).

### Quizzes and assignments across sections

[Q] [00:22:48] Continuing a question begun at the end of part 1 (just after the instructor said the class is split into sections only to spread the headcount evenly), a student asks whether quizzes and assignments differ from one section to another.

[A] [00:22:50] Quizzes and assignments are common to all sections, and both are individual work.

### The instructor's background

[00:23:22] The instructor is a full-time faculty member at BITS [unclear: heard "BITS off campus"; possibly its off-campus, work-integrated programme], with a PhD. Her research is on biomedical data: bioinformatics, neuroinformatics, health informatics, [unclear: heard "infographics of biomedical data"; perhaps imaging or informatics of biomedical data], and multimodal data in biology. Recently she has also started work on prompt injections, generative AI models and activation functions. She has been at BITS for almost three years and has taught machine learning more than twice before.

### Course content and the textbook

[00:23:22] The course content is curated from several books. [00:24:24] For anyone who wants to buy one book, the recommended one is Machine Learning by Tom Mitchell [heard: "Michelle book"]. Internet sources are fine too. Where the material does not come from a book, the reference is given.

### Course objectives (slide 3)

[00:24:24] The instructor revisits the objectives from the orientation session. First, the course teaches the basic concepts and techniques of machine learning: regression models, classifiers, SVMs (support vector machines), and ensemble models, including boosting and bagging. Unsupervised models are covered too: clustering, k-means and Gaussian mixture models.

[00:24:24] Second, students gain experience in the basics of independent study and research in machine learning. The instructor calls this the most important objective. [00:25:24] Until now, whatever machine learning students have used, knowingly or unknowingly, they used because someone at the office or some Google post said that a certain model is the one to use for such a problem. After this course that changes: students will understand the models thoroughly and be fully equipped to do study and research in machine learning.

[00:25:24] Third, students develop skills in using recent machine learning software tools to evaluate algorithms.

### What the course focuses on, and what it leaves out (slide 3)

[00:25:24] The course expects a good mathematical foundation, such as calculus and linear algebra. It deals with structured data analysis, and it expects the data to be IID [heard: "IDD", which is also how the slide spells it]: independent and identically distributed. What IID means will be taught later in the course.

[00:26:32] Unstructured data, such as text, is not expected. To show what structured data is, the instructor takes the data of a shopping cart. Each row is one transaction, and each column is an item a person might buy: item 1, item 2, item 3, item 4, and so on. Written as a matrix, a row shows, for example, that a person bought item 1, did not buy item 2, and bought item 3; the other rows do the same for other people [unclear: the values written in the matrix are not spoken; most likely 1 for bought and 0 for not bought]. [00:27:34] The purchases started as records [unclear: heard "it was a proper recording database"], but once they are seen in a table, they can be called structured data.

[00:27:34] The course deals only with structured data. If unstructured data is needed somewhere, the instructor will briefly show how it is handled, but the course does not go deep into unstructured data such as text, time series data or genomic sequence data, and it does not cover deep learning models at all. Deep learning and NLP (natural language processing) come next semester, as far as the instructor knows. Temporal data and sequence data are not taught in this course. Reinforcement learning and deep learning come in the second or third semester.

### Modules, textbook and evaluation (slides 4 and 5)

[00:28:37] The modules (slide 4) were introduced in the orientation and are shown again; today's class starts the first module. The textbook is Tom Mitchell's Machine Learning [heard: "Tom Michell"], a good book to own [unclear: heard "first one of two"].

[00:28:37] Logistics: assignments are worth 20 percent (assignment 1 is 5 percent, assignment 2 is 15 percent); the mid-semester exam is closed book and the comprehensive exam is open book.

### Prerequisites (slide 6)

[00:28:37] The course expects at least the basics of linear algebra, [00:29:40] calculus, and probability and statistics, if not depth in each. There is no time to teach deep core mathematics and also cover machine learning. MFML (Mathematical Foundations for Machine Learning), another subject this semester, will cover some of this, but the machine learning class does not. In probability, distributions such as the Poisson and the Gaussian will be covered where possible, but students are expected to know them already.

### Lab plan (slide 7)

[00:29:40] Logistics: the lab sessions are on the Taxila portal (the course portal); explore each one after its module is finished. [00:30:46] By the end of module 4, students should be able to do all the lab modules, such as linear regression and logistic regression as a classifier. Assignment 1 will cover one or two of these topics.

### Machine learning, AI and data science

[00:30:46] The instructor puts three terms side by side: machine learning, artificial intelligence and data science.

[Instructor asks] [00:30:46] What is machine learning, in the class's own understanding? Any answer is a right answer.

[Class] [00:31:36] One student: machines or computers that learn from patterns or data and use that to perform tasks. The instructor says this is good. [00:31:57] Another student: instructions are given to machines so that they can meet future requirements.

[00:32:04] The instructor says the answers are mostly definitions of data science. Machine learning is simply algorithms: algorithms that let systems learn from data and improve from experience. To divide the three cleanly, machine learning is the set of algorithms. Learning patterns, or learning the underlying signature of the data, belongs to all three fields, AI included. AI enables machines to reason, a kind of mimicking of human-like behaviour. Machine learning is a subset of AI, as the picture on screen shows. Besides learning or understanding the underlying signature, AI also has to mimic human-like behaviour.

[00:33:08] The main objective of AI processes is to teach machines [heard: "missions"] from experience. Data, meaning correct information, is fed to the AI model; the model learns from it and then [unclear: heard "it would teach further"]. For AI models, sufficient data and [unclear: heard "self-control"; perhaps quality control] are critical, and AI experts rely on various models so that machines identify the right patterns.

[00:33:08] Data science is the bigger bubble in the picture. Data science helps create insights from data, and it deals with both real-world complexities and data-specific complexities. When most of the input data is in a format people can read and use directly, that is where data science comes in. For machine learning and AI, the input data is transformed to suit the algorithm being used.

[00:33:08] Example: suppose there is some algorithm X (no real algorithm is meant) whose prerequisite is that the data be normally distributed. [00:34:11] Then it is the user's responsibility to transform the data into Gaussian-distributed data before giving it to the algorithm. That is the sense in which, for machine learning and AI models, the input data must be transformed for the algorithm. The instructor says this may be confusing and should not be taken too seriously for now; the examples will make it clearer.

[Instructor asks] [00:34:11] What are some applications of AI?

[Class] [00:35:04] One student: [unclear: heard "A chat, cheap"; probably ChatGPT].

[00:35:04] The instructor goes through the answers, apparently typed in the chat. Chatbots, Claude and Siri: correct. Robots of any kind: correct. Maps: she is not sure that counts as AI. Google Maps itself is simple rendering: it renders blocks of Google images and shows them as a map. She asks the student who wrote it whether they mean maps that find the shortest path. Traffic advisory: interesting, but she cannot say whether it is AI or machine learning; it looks like a prediction problem [unclear: heard "Traffic at Tracy", probably the same answer read again]. Pattern recognition: yes, it can be a machine learning problem. [unclear: heard "Maze"; perhaps another answer read from the chat.] [00:36:05] One answer says that states are using AI to reduce traffic [unclear: heard "My states", probably "Many states"]; used that way, it can be called AI. Anomaly detection: yes.

[00:36:05] Recommendation models come under machine learning. The instructor jokes that everyone is either a victim or a beneficiary of recommendation models. She counts herself a victim: every time she visits Amazon or Netflix she wastes either money or time, which shows how well they work. Search algorithms, face recognition and automatic friend tagging are more machine learning applications.

[00:36:05] For data science applications, no transformation of the data is expected: the data comes as it is, and the task is to say whether a particular thing is right or wrong. Examples: fraud detection, healthcare systems, market segmentation, patient segmentation, and whether an email is spam. [00:37:07] All of these are data science problems. Chatbots and voice assistants are proper applications of AI, and recommendation systems and the like belong to machine learning.

[Q] [00:37:23] A student asks whether building models comes under machine learning.

[A] [00:37:26] Yes, building models is machine learning.

[Instructor asks] [00:37:26] The instructor asks a student what their chat message about money laundering meant. No answer is heard (see also 00:43:22).

### Agenda for today (slide 9)

[00:37:26] Today's class covers what machine learning is, why it is important, the types of machine learning, application areas, a few issues, and a small demo case study at the end.

### Supervised and unsupervised learning

[00:37:26] The types of machine learning were mentioned already: supervised, unsupervised and semi-supervised [heard: "my supervised"]. Semi-supervised learning is not covered in this course. There is also reinforcement learning, and more. Most of the class may know these already.

[Instructor asks] [00:38:28] When is learning called supervised learning?

[Class] [00:38:35] A student: when the data set has labels and the machine learns from them; when the data set has no labels, it is unsupervised.

[00:38:42] The instructor agrees. When the data set has labels and the machine [heard: "mission"], model or algorithm learns from them, the model is called supervised; otherwise it is unsupervised.

[00:38:42] Example: student data. Each row is a student (student 1, student 2, student 3, and so on), and the columns are marks in subject 1, marks in subject 2, marks in subject 3, and finally pass or fail, a yes or no. Here there is a label that summarises all the available features and stands for all of them: a student who gets such-and-such marks passes, otherwise fails. This is the class label.

[00:38:42] For most real-world data sets the class label is not known, and it is the analyst's responsibility to pick [00:39:45] the right class label from the available data. Student data is easy because there is one end objective: pass or fail. Cancer data is similar: the tumour is benign or malignant. Many other data sets come without a label. Then either a suitable label has to be identified from the data, or unsupervised models have to be used.

### Names for the label, the features and the rows

[00:39:45] "Class label" is the proper textbook term. Some places call it the gold standard, some domains call it annotations, and there are other terms too. Some places call it the Y variable. All of these refer to the same variable. [00:40:47] The features are called X variables, and the class label the Y variable. It is only terminology. Whichever term appears, think of one representative feature that stands for the rest of the features: here, pass or fail is the representative feature for the marks in the different subjects.

[00:40:47] That covers the columns. The rows (student 1 is one row, student 2 is another) are called observations by some people, records by others, and samples by others. There are a few more names the instructor cannot recall now and will share later. This will be repeated in module 2.

[00:41:48] The point is that observations, records, samples and inputs all mean the rows of the data. Different writers use different words, and that should not confuse anyone. The instructor first listed X variables among the names for rows, then corrected herself: X is used for features, which are columns. Whenever a text says observations, records or samples, it means rows; otherwise it is talking about columns. This will be taught properly in module 2; it is introduced now because these words will be used today.

### Common uses of machine learning: smartphones (slide 10)

[Instructor asks] [00:41:48] What are some common uses of machine learning in smartphones?

[Class] [00:42:57] A student: weather forecasting. The instructor repeats that the question is about common machine learning applications in smartphones, and [00:43:12] offers one herself: screen unlock.

[Q] [00:43:13] A student checks that Siri was named earlier as an AI application, and that the instructor is now asking for machine learning applications.

[A] [00:43:22] The instructor first mishears and refers to a chat message she read as being about money laundering [unclear: heard "AN I money laundering"]. Then she confirms: Siri [heard: "city"] is AI, and she is asking for machine learning applications.

[Class] [00:43:40] Another student: auto correction. The instructor accepts it.

[00:43:48] The instructor adds text prediction, meaning predicting the next word to type. She accepts face recognition, though it might also count as AI. Word prediction and photo tagging are more examples. There are many more if one keeps thinking.

[Instructor asks] [00:43:48] Next on the slide is transportation optimization: what are the machine learning applications there?

The part is cut here, just after this question; the class's answers begin in part 3.

---

## Part 3 of 6 (00:44:28 to 01:04:11)

Machine Learning, week 1, "Module 1 - Introduction", held 2026-10-24. This part begins mid-lecture, in the middle of the common use cases of machine learning (slide 10). The instructor goes through the slide's headings one by one and asks the class for examples under each: transportation, web services, sales and marketing, security and the financial domain. A student who works in a bank's risk team explains anti-money laundering. The instructor then goes through the security and transaction domain (slide 11): self-driving cars and their ethical dilemma, fraud detection, rules for spam filtering, and sentiment analysis. The part ends with customer support systems (slide 12) and recommendation engines (slide 13).

### Transportation optimization (slide 10)

[Class] [00:44:28] Answering the instructor's question at the end of the previous part, on ML applications in transportation optimization, a student said: finding the best route depending on time.

[00:44:31] The instructor agrees: this is optimising the distance to travel. Most best-route applications optimise distance, for example cargo shipping finding the shortest path, or someone in Bangalore finding the best road and the shortest path. At festival times, such as Dussehra [heard: "Dashara"] and Diwali, transport optimization ML models help decide where to add buses or trains: on the routes where more people are travelling.

[00:44:31] Dynamic pricing is also transport optimization. In the low season, flight, bus and train fares are lower than when more people are travelling. [00:45:22] An ML model can be used to decide this price. The instructor's example of dynamic pricing: Uber fares for the same trip, from the same source to the same destination, vary between bookings made on an iPhone and on an Android phone. A student agreed.

### Popular web services (slide 10)

[Instructor asks] [00:45:46] Any more applications in popular web services?

[Class] [00:45:56] A student: shopping carts [heard: "Shopping Cards"].

[00:45:58] The instructor: shopping carts are where recommendation models come in. [unclear: heard "victims of, I don't know which and all models they are using"; possibly the name of a site, then a remark that she does not know which models it uses.] Reading another student's suggestion, "music room" [unclear: heard "Music room"], she said she did not know what that was and asked if it was something like karaoke. It turned out to mean music recommendation. [00:46:23] The student confirmed they meant music.

[00:46:25] Any recommendation model falls under this, whether it recommends a friend, a book, a movie or music. A club of algorithms [unclear: heard "seeing the club of algorithms is worth playing there"; probably "a club of algorithms is working there"] works behind it, meaning several algorithms are used together.

[Q] [00:46:35] A student asks: what about language translation?

[A] [00:46:39] The instructor answers that language translation is a problem on unstructured data.

### Sales and marketing (slide 10)

[Instructor asks] [00:46:46] Anything else in web services? And what comes under sales and marketing?

[Q] [00:47:05] A student asks: under marketing, would it be the same recommendation models?

[A] [00:47:10] Recommendation, correct. Market segmentation too.

[Class] [00:47:14] Another student: deciding which product to produce next, or which product needs more marketing strategies.

[00:47:24] The instructor: that is a prediction problem in marketing. Then there is customer segmentation. When it comes to segmentation (of customers, of patients, of a market), many things come into the picture. Segmentation does not come alone: it comes along with either a prediction problem or a recommendation model.

### Security (slide 10)

[Instructor asks] [00:47:24] What applications come under security?

[Class] [00:47:50] A student: fraud detection, malware detection.

[00:47:51] The instructor adds to these: detecting abnormal patterns in how humans, vehicles or other things move, and biometric authentication.

[00:47:51] How precise a prediction must be depends on where it is used. Biometrics in airports has to be very precise, and so do the radars used by the military. In credit card fraud detection, the instructor is fine with one in 10,000 records being wrongly flagged as fraud, or a fraud not being detected. In radars, security systems or airports, she cannot accept a mistake even once in 100 million times, because that mistake would cost heavily. These must be highly precise predictions.

### Financial domain, and a student's account of anti-money laundering (slide 10)

[Instructor asks] [00:48:52] What applications come under the financial domain?

[Class] [00:48:59] A student: credit card fraud detection [heard: "Sem credit card or detection"]. Another reply could not be made out [unclear: heard "Icon"].

[00:49:02] The instructor: fraud detection comes up in several domains. Here too there is credit card fraud detection, and credit card scoring systems.

[Class] [00:49:09] A student: loan approvals [heard: "Lone Updates"]. The instructor agreed.

[Q] [00:49:16] A student asks: the fraud detection that happens when we pay with GPay [heard: "GP"; probably Google Pay], does that also come under machine learning?

[A] [00:49:26] Yes. Prediction problems come under machine learning.

[00:49:26] The instructor adds forecasting, such as forecasting inflation, and budgeting and revenue forecasting, and accepts risk management from the class as well. She reads out one more suggestion from a student, anti-money laundering [heard: "any money laundering"], and asks that student to explain it.

[00:49:59] The student works in a risk management team. At the student's workplace a special machine learning team deals with anti-money laundering.

[Instructor asks] [00:50:10] What does that mean?

[Class] [00:50:14] The student explains. Money laundering is widely used by criminals. In the US, for example, a transfer of more than $10,000 to someone gets flagged. So, to move money through mule accounts and withdraw it, criminals transfer amounts below $10,000 each time. Banks build models on top of these transactions, billions of them every day, to find criminals who use loopholes in the financial or transaction system to launder money. Compared with the instructor's one in 10,000: around 500 out of 10,000 transactions fall under these cases, and out of these 500 around "5200" [unclear: heard "5200", which cannot be part of 500; perhaps 50 to 200, or 52] are found to be really laundering money, and they go to jail.

[00:51:26] The instructor explains how fraud detection works. Suppose she buys one coffee at Starbucks every morning, and one morning she suddenly buys 10 coffees there. Plain fraudulent transaction detection would flag that as a fraudulent transaction, because it is abnormal: for two years she has bought only one cup, and suddenly she buys 10 or 100 cups in one day. But every result of a fraud detection algorithm has to be investigated further. Without that investigation, a case cannot be called money laundering, as in the student's example. So this is pattern mining: [00:52:13] a pattern mining machine learning problem in the financial domain.

[Q] [00:52:18] The student adds, checking their understanding: whatever these models detect is investigated again by a human, to eliminate false positives.

[A] [00:52:33] Yes, because this is the financial domain. Say she has been the bank's loyal customer for 20 years, and one day she buys 20 cups of coffee for her friends. The bank cannot block her credit card for that. It would lose her: she has many other options and would go to another bank.

[00:52:56] That is why banks pay special attention, and human intervention and further investigation are a must before they take any action. The most a bank can do at first is send an SMS or WhatsApp message saying that it observed abnormal behaviour in a transaction, and asking the customer to say so if it was not them. It cannot block the card straight away. For as long as the instructor has known the fraud detection problem, it has always ended in investigation and human intervention.

### Self-driving cars and their ethical dilemma (slide 11)

[00:53:36] The slide lists a few use cases in the security and transaction domain. The first is self-driving cars. They are called self-driving because they follow self-* properties [heard: "self-start properties"; later in the turn the instructor says "self star", meaning self-* properties].

[00:53:36] The instructor explains where the idea comes from. The cells of any living being, humans included, have these self-* properties: they can self-configure, self-heal, self-destroy, self-protect and self-manage. As taught in school, when a person gets a wound, the cells around that part of the body come and repair it. A person gets fever because the cells in the body are acting to repair something, and so the body heats up.

[00:54:36] The self-driving car came from the same idea: give the car several self-* properties. It is not possible to build the same self-* properties that cells have, but autonomous cars [heard: "autonomous cards"] try to have properties like them. Everything went well with them apart from the ethical dilemma.

[Instructor asks] [00:54:36] Does the class know the ethical dilemma of autonomous cars?

[Class] [00:54:36] Someone named the trolley problem, and the instructor agreed that it is part of it.

[00:54:36] The dilemma is passengers against pedestrians. Should the vehicle put first the people inside the car, or a person walking on the road, whether a jaywalker or a regular walker? Jaywalkers are the right case to think about: if the signal is red for the car, the car does not move anyway. The dilemma comes when the signal is green, the car keeps going, and a pedestrian is crossing the road. It might be a colour-blind person, or an old person. Whom must the autonomous car save? Autonomous cars met many rejections over this.

[00:55:40] More versions of the dilemma: an old lady is crossing and a 13-year-old child is sitting in the car; should the car decide by age? If the old lady is disabled, should it put the disabled person first? If five people are crossing and only one person is in the car, should it go by the number of people? There are many more such dilemmas, and any decision there is a wrong decision. And if a car makes a harmful decision, who is accountable: the manufacturer, the developer, the owner, or the passenger in the car? All of these were part of the ethical dilemma.

[00:56:42] No answer to every version of these dilemmas is accepted by everyone. In the end it was handled by bringing in rules, such as a safety-first rule, a rule-compliant approach [heard: "rule complaint approach"], or following the passenger in the car [unclear: heard "follow the passenger in the car"; perhaps "protect the passenger"]. Still, any decision in such a dilemma is a wrong one, and so self-driving cars were problematic. Otherwise they are good for the transportation domain.

### Email filtering (slide 11)

[00:56:42] Fraud detection in banking, the next item on the slide, has already been discussed at length.

[Instructor asks] [00:56:42] Email filtering: if the class had to create, right away, a rule or a set of rules to filter spam from not spam, what would they be? What would the class look for in spam emails and in non-spam emails?

[Class] [00:57:40] One student: the domain the email comes from, or the content of the email. The instructor: the content of the email, exactly.

[Class] [00:57:46] Another student: the urgency the email creates, and many grammatical errors.

[00:57:50] The instructor: urgency [heard: "Agency"] is right. But she has not seen grammatical errors in spam emails: they are more precise than non-spam emails. Distress is another sign: specific words in the email such as "urgent", "immediately", "right away", "click the link", "feeling sad", "depressed".

[Class] [00:58:18] Another student: they make us feel like we are missing something.

[00:58:21] The instructor: fear of missing out [heard: "he'll miss out"], yes, that too. Spam uses many words that create anxiety or distress.

[00:58:42] A set of rules can be written for spam and not spam. Beyond that, pattern mining is a must: only by understanding the right patterns can spam emails be flagged correctly. And the better pattern mining gets, the more new techniques spammers come up with. [00:59:05] It is the same in fraud detection. That is why some non-spam emails also end up in the spam folder.

### Derived applications and sentiment analysis (slide 11)

[00:59:05] Dynamic pricing in travel was covered already. The derived applications on the slide are cyber security, video surveillance and object detection. Sentiment analysis is, in the instructor's view, one of the best things ML can solve.

[00:59:05] Take posts on Twitter or Instagram. Each post is four or five words at most, and sometimes fewer than two. [01:00:06] From just those two words, or the hashtags or special characters, a model should be able to say whether the post is positive, negative or neutral. Neutral is a very big problem.

[01:00:06] This matters most when influential people drive what everyone else thinks. When a very popular person [a public figure's name, removed] says something, at least half of his followers blindly follow his opinion, even when what he says is rubbish, and the post may be very short. Still, identifying the sentiment, and what drives that sentiment, is very necessary. These are text mining problems, which are unstructured data problems.

### Customer support systems (slide 12)

[01:01:22] The slide lists both AI and ML products, such as Siri and Alexa. The derived applications are customer support queries, voice to text translation, chatbots and so on. Most of the applications here are AI applications. On top of these there are applications of LLMs (large language models), of customised LLMs and of agents, which are not on the slide.

### Recommendation engines (slide 13)

[01:01:22] Recommendation engines are on all e-commerce sites, including Amazon, Netflix, Hotstar and Flipkart, and on book sites, film sites and many more. [01:02:23] They are purely for personalised marketing, where marketing content recommendations are used to offer each individual user-based recommendations. User-based means based on the user's behaviour, preferences, characteristics and so on.

[01:02:23] Under recommendation models there are content-based recommendation, collaborative filtering, user-based recommendation and others. Most of them are centred on personalised suggestions.

[01:02:23] How they work is simple. They build networks, such as a friendship network. The "friends" in it are people with similar buying patterns, who need not know each other. In the instructor's example, two other customers, the instructor and her son form one such network [the two customers' example names are left out]. [01:03:25] The network is formed after observing certain buying patterns. If someone in the network buys a new product, that product is recommended to all the others in it. Unlike in fraud detection, there is no harm in recommending. These similar-user-based recommendation models work beautifully, like magic, on e-commerce websites, perhaps because the patterns mined to build the network are so good.

[01:03:25] That is all on recommendation engines. The instructor then names the next topic: what ML is, when it is used and where [probably the title of slide 14, "ML - What, When, Where ?"].

[Class] [01:03:25] A student added LinkedIn as another example (slide 13 shows a "People You May Know" panel from a professional network), and the instructor agreed. [01:04:11] Another student said LinkedIn too.

The part ends mid-sentence: the instructor had begun a further remark on recommendation models ("And again,"), which continues in part 4.

---

## Part 4 of 6 (01:04:15 to 01:22:56)

Machine Learning, week 1, "Module 1 - Introduction", held 2026-10-24. This part begins mid-sentence, at the end of the recommendation engines slide (slide 13). The instructor then moves on to the deck's "What, When, Where" section (slides 14 to 22). The topics are what machine learning is and how it differs from traditional programming. Next come the definition by task, performance and experience with its examples, and a long exchange on biased and imbalanced data. Then the spam filter is built both ways, followed by the applications that need machine learning. The part ends on why machine learning is used (slide 23). This follows the order of her deck, in which the common use cases (slides 10 to 13) come before slide 14.

### Recommendation models, continued (slide 13)

[01:04:15] The instructor speaks of networks and recommending, but no single model solves every problem in a recommendation system. Companies use a combination of models together (the instructor's words: a "club of models"). The models give a score between people, and the people with high scores form a network.

### What machine learning is (slides 14 and 15)

[01:04:15] The next section asks what machine learning (ML) is, when to use it and where to use it. The textbook definition is that ML is the science of programming computers to learn from data. ML needs no human intervention: we provide the data and an approach, and the approach is choosing the right model. The example given is prescribing medicine to a cancer patient. If there is a model that can do that, then the moment the patient's data is given to the model, it gives the right prescription.

### Traditional programming: filter, funnel, focus (slide 15)

[01:05:16] The traditional programming approach works like what the instructor calls a filter, funnel, focus model [heard: "philtre"]. Filter means identifying and prioritising the tasks. Funnel means narrowing the task down. Focus is the result: concentrating on the one task that is important to solve. The instructor said this is one way to describe it, and it can be described in other ways. Applied to data: there is a lot of data, it has to be filtered, and the programmer focuses on the right features of the data and works on those features.

[01:06:16] The traditional approach is deterministic: the programmer defines the set of rules or the logic. In the spam or not spam example from earlier, the rules were things like words that create distress, words that create urgency, and abnormal URLs [unclear: heard "the rate terminology are abnormal URL"]. The rules are defined, or the logic is worked out, and the program is written to match. The developer gives the input data to the program. While it runs, the predefined logic or rules are applied, and the output comes out. The instructor called this a human-centric approach. Traditional software development is very straightforward.

### Machine learning: data and expected output in, program out (slide 15)

[01:07:16] Traditional software development is writing a program that acts on data and produces an output. Machine learning, at least supervised machine learning, is different. The data is given, the expected output is given too, and the system generates the code or program. The expected output is simply the class label. Both go to the model, and the model is expected to generate the code that makes predictions or decisions on new, unseen data. The textbook definition, from the course's main textbook (T1 on slide 5), is: an algorithm that improves its performance P on some task T with experience E.

[Q] [01:08:27] A student asks why the slide labels it "output", when it should be a class label.

[A] [01:08:33] It can be a class label, and calling it output may be misleading. The instructor guessed that the slide keeps the terms of its source [unclear: heard "maybe they just have to use the same terminology back"].

[01:08:46] The instructor goes back to student data to show the difference. In the traditional approach, a programmer writes a program that adds up a student's marks, divides by N, and applies one more rule to output pass or fail. That is traditional programming. This is why the instructor said "at least in supervised learning": in supervised learning, pass or fail is already known for the data at hand. The aim is to predict for unseen data. Some students do not yet have a pass or fail, and that value has to be predicted. What is expected of a machine learning model is slightly different from what is expected of a traditional program.

[Q] [01:09:37] A student asks what exactly is written in machine learning models or algorithms. In traditional programming we write the logic, and here we do not.

[A] [01:09:53] We apply the right machine learning model, and that model gives the predictions.

[01:10:04] The instructor explains with the same student data. Students 1, 2 and 3 have class labels: pass, fail, pass. A few other students have no class label yet. No rules are written, such as adding all the marks and dividing by 5. Only the data points are given to the model.

[01:10:32] The model learns from the earlier data and gives the class label for students 4 and 5. In the traditional model, the programmer writes if and else statements and loops. If each subject's mark is above a threshold, the program adds the mark to a temporary variable. Otherwise it leaves the loop and marks the student as failed. Writing all of that logic by hand is the traditional model.

[01:11:08] With ML, the whole thing is given to the machine and the machine decides. What matters for machine learning is which model is used to learn the data.

[Q] [01:11:22] A student asks whether a machine learning engineer is supposed to write the models, or [the question is cut off: heard "or they need to set"].

[A] [01:11:29] Engineers use the existing models now. Creating a new model or algorithm is possible, but the instructor has not seen anyone write a new algorithm recently. People use existing algorithms, make small changes to suit their problem, and tune the hyperparameters. What hyperparameters are comes later in the course.

### Task, performance and experience, with examples (slides 16 and 17)

[01:11:57] The textbook definition again: an algorithm that improves its performance P on some task T with experience E. The instructor matched the letters to the parts just described: experience is the class label, the task is the unknown data [heard: "task P"], and performance is the output.

[01:11:57] The first example is handwritten data (slide 16). The task T is recognising handwritten words. Looking at one of the digits on the slide, nobody can say whether it is a 2 or a 7. The performance P is the percentage of words that are correctly classified. Classifying every word correctly is not possible, because a person is not doing the work by hand: a machine learning model is trained to do it.

[01:12:58] The experience E is a database of human-labelled images of handwritten words. Images labelled by people are called annotated images (the annotations the instructor mentioned earlier). At least some of the data, some of the digits, must be given the right value. Only then can the machine learn the class label. Experience is the class label.

[01:12:58] The second example is spam or not spam. The task T is to sort emails into legitimate and not legitimate. The performance P is the percentage of correctly classified emails. For the experience E, someone has to give a set of emails and say for each one whether it is spam. Only after learning the patterns in them can the model classify new emails.

[01:14:00] Traditional methods did not need this labelled experience, but machine learning must have it. Traditional methods do not scale, which is why the field moved to machine learning models. Supervised models, at least, must have this experience available before they can learn.

[01:14:00] Slide 17 has two more examples, one of them playing checkers. The instructor mentioned a checkers app but could not recall its name. Each example can be broken into T, P and E the same way: for a given task, what the performance measure is, with the experience available. (The other example on slide 17, driving on highways with vision sensors, was not discussed.)

### When the data is biased or wrong

[Instructor asks] [01:14:00] What if the data is not correct? What if it is biased? The model learns from the experience in the data. If that data is corrupted, what should be done?

[Class] [01:15:08] A student: use a different model, since the instructor had said that choosing the correct model is important.

[01:15:21] Correct, but the instructor had also said that the model is not the only thing: the data matters, and so does pre-processing of the data. Once there is a clue that something is biased or not working as expected, subject matter expertise is needed: go back to the data. (The instructor started to say where such bias is mostly seen, and a student's question came in.)

[Q] [01:15:49] A student asks how anyone can tell that the data is corrupted. For example, there is one data set, some classification has been done on it, and a model checks whether the data fits. The student asks on what basis one concludes that the data is corrupted.

[A] [01:16:14] Suppose there are 10,000 records with a class label. Of these, 9,900 are labelled positive sentiment and only about 100 negative sentiment. That alone shows that one class outweighs the other. The model cannot learn properly. It predicts wrongly, because it learns far more from the positive class than from the negative class, so it keeps calling any new data positive. At first the results may look good: the rate of wrong predictions [heard: "false rate"] is very low, because the other class is so small in the data. To put it simply, a model is usually trained on three quarters of the data and tested on the remaining quarter. The accuracy and the other measures come out very well, but only because of the imbalance in the data. The model [heard: "Industrial model"] is not learning at all: it blindly classifies every data point as positive. That is a bias, and the mistake is failing to notice that the class imbalance is high. This is what the instructor means by data that is not correct. The fix is to go back and balance the data points.

[Q] [01:17:54] The same student asks how this balancing works once it is turned into code. Is there a check mechanism, such as a checklist, that says the output is acceptable if it falls within certain levels?

[A] [01:18:05] It is not a checklist. It comes from exploratory data analysis (EDA), done before a model is chosen. The instructor gave an example mentioned earlier: a model expects data with a Gaussian distribution and is given non-Gaussian data. That is also a fault: the data is incorrect for that model. EDA of every feature, down to the small details, helps. In the sentiment example, if EDA of the class distribution had been done, the data would not have gone to a model at all.

[01:18:39] The student suggested coming back to this later. The instructor agreed: the next class and module 2 (machine learning workflow, slide 4) cover it a lot.

### Spam filtering: the traditional and the machine learning approach (slides 18 and 19)

[01:18:48] In the traditional approach, certain distress words are treated as rules. Examples are "urgent", "quick" and "grab" [unclear: heard "agenda of a quick grab"], and also "immediate", "expensive", "free" and "amazing". The problem in hand is to identify spam or not spam. The rules are written, the model is evaluated, and finally it is launched. The machine learning approach uses the same pipeline. The only change is that a machine learning algorithm takes the place of the rules. ML model, ML system and ML algorithm all mean the same here: a machine learning model trained on existing data. Then the results are analysed, the model is fine-tuned, and finally the model is launched for prediction. This is the only difference between the traditional model and ML models.

### Automating the process (slide 20)

[01:19:50] The whole process can also be automated. ML learns new patterns automatically, without human intervention, and that is its benefit.

### When to use ML: object categorisation and other complex tasks (slide 21)

[01:19:50] Next come more applications, under the heading of when to use ML. The first is object categorisation: a picture holds many objects, and they have to be categorised or segmented. For only one image, the traditional approach works like a charm. But there is never only one image. Suppose pictures are taken in a kindergarten school every day, every minute, and object categorisation has to be done on all of them.

[01:20:54] Writing a traditional program for that is not humanly possible. Certain complex applications must use ML. Others like it are facial recognition, speech recognition, image classification and organ segmentation [unclear: heard "Actually, that is also similar to organ segmentation"; probably likening the object segmentation above to organ segmentation]. An MRI machine [unclear: heard "MRA machine"] gives images. The instructor first said three-dimensional images, then corrected it: two-dimensional slices, from left to right, from top to bottom and from back to front. These slices can be built into three-dimensional voxels (the 3D version of pixels) and viewed in three dimensions, which is what doctors look at. The scans come as what are called DICOM images (the standard file format for medical scans). If the task is to segment organs such as the liver, the stomach and the intestine from these images, that is an ML problem too, because the organs are not the same size in every person.

[01:21:56] Sequence prediction is another group: DNA sequence prediction, forecasting, medical research, and recommendation systems, which the class has already seen. None of these is possible with the traditional approach; they need ML.

### Planning and problem solving (slide 22)

[01:21:56] Planning, as seen earlier, covers transportation and optimising paths, such as finding the shortest path or the heavily and lightly used paths. In gaming, ML is used to learn the patterns of players, such as a player's next move, usually in a board game [unclear: heard "cheque game"; chess or checkers].

[01:21:56] The slide shows a cleaning robot. The instructor recalled a case from around 2015 in South Korea, in which a woman (the instructor first said elderly, then middle-aged) sued a robot vacuum cleaner company.

[01:22:56] She was napping on the floor, and the robot vacuum mistook her hair for debris and pulled off her hair. It was a big case at the time. Robots and automatic vacuum cleaners also have ML inside them: pattern recognition, optimisation and so on.

### Why ML (slide 23)

[01:22:56] The instructor turns to why ML is used. The first reason is to get efficient results. Real-world data keeps evolving and has underlying signatures and patterns [heard: "underlined signature"] that humans cannot manage everywhere. So ML is used, and also to automate tasks and reduce human effort.

The part ends here, partway through the instructor's reasons for using ML; the next part begins mid-sentence.

---

## Part 5 of 6 (01:24:05 to 01:43:20)

Machine Learning, week 1, lecturer B, "Module 1 - Introduction", held 2026-10-24. Cleaned from machine-made speech-to-text. The part begins mid-sentence and runs from slide 24 to slide 33; slide 40 (market segmentation) is not discussed. The instructor explains when and why to use machine learning, tells two stories about patterns found in data, introduces the three types of machine learning with three examples of reinforcement learning, uses the employability and used car examples to show features, samples, redundant features and the difference between classification and regression, shows why a single threshold on tumour size fails, and describes how biased training data made image classification fail.

### When to use machine learning (slide 24)

[01:24:05] The part opens mid-sentence, at the end of a list of reasons for using machine learning: "... to identify patterns, and many more".

[01:24:05] Machine learning is used when human expertise is not enough. For example, studying a rover's movement on Mars cannot be done with the naked eye, because there are hundreds and thousands of images. The instructor then names human biometrics (the slide's case where humans cannot explain their expertise) and the case where models must be customised, such as personalised medicine or precision medicine: treatment tailored to patients whose previous history and lines of therapy are known. In those places machine learning can be used.

### Why only machine learning: telling a 2 from a 7 (slides 25 and 26)

[Instructor asks] [01:24:05] Back on the picture of handwritten digits: is this digit a 7 or a 2?

[01:25:06] Even with the traditional approach (rules written by hand), it is not possible to work this out. In such cases machine learning works better, because it finds the patterns and learns from many different writing styles. A 100% success rate cannot be guaranteed, but neither a human nor the traditional approach can be 100% successful here either. Pattern recognition, such as recognising handwritten numbers, is one of these difficult problems.

### Hidden relationships: correlation is not causation (slide 25)

[01:25:06] The slide's point about hidden relationships in data reminds the instructor of a claim: countries that consume more chocolate win more Nobel Prizes.

[Instructor asks] [01:25:06] Do you agree with that?

[Class] [01:26:04] No.

[01:26:08] The instructor says it is true: Sweden [unclear: heard "Sweden"; the published chart behind this claim has Switzerland at the top] wins more Nobel Prizes, and it also eats more chocolate. Chocolate sales are higher there.

[Instructor asks] [01:26:19] Should we give our kids all chocolates now?

[Class] [01:26:23] Students joked along: yes, they would start eating chocolate, and their kids would be happier.

[01:26:28] Of course not. The claim sounds satirical or humorous, but the numbers are real. Wealthier countries eat more chocolate because it is a luxury food and they can afford it. Being wealthier, they also invest more in research and have better opportunities to win Nobel Prizes. Chocolate sales and Nobel Prizes are purely correlated: one does not cause the other. That is where the well-known sentence "correlation does not mean causation" comes from.

### Association rules: diapers and wine

[01:26:34] Another, funnier example comes from recommendation models: people who buy diapers on a Friday evening also buy wine.

[01:27:36] This is true. Shopping malls started arranging their aisles so that different kinds of beer and wine sit next to the diapers.

[Class] [01:27:52] Students found this very strange.

[01:28:03] It is true. Young parents buy diapers, and young parents also want to enjoy themselves on a Friday evening, at least. This pattern was found by pattern mining, in particular association rule mining. A familiar association is that people who buy milk usually buy butter, or eggs.

[01:28:28] A student remarks that this is a kind of correlation. The instructor agrees that such items can be highly associated: diapers and wine is a weird association, but it is a correct association pattern.

### Types of machine learning (slides 27 and 28)

[01:28:38] There are supervised models, unsupervised models and reinforcement models. There is also semi-supervised learning [heard: "Am I supervised"], which this course will not cover much. The course mainly looks at supervised and unsupervised models.

[01:28:42] The picture on the slide shows the difference. In supervised learning there are class labels: the tray already has its colours, and all that has to be done is to pick up each button and put it in the cup of the right colour. In unsupervised learning there are no class labels: there is only a heap of buttons, and someone has to sit and separate them by colour. Remembering this picture makes it easy to recall which is supervised and which is unsupervised.

### Reinforcement learning (slide 28)

[01:28:42] In reinforcement learning, an agent, or an algorithm, learns by trial and error [heard: "trail and error"].

[01:29:45] A self-driving car is one example of how this learning happens. When the signal is green and the road is free and the car goes straight, it has done the right thing, so the car gets an incentive. When the signal is red and the car goes straight, that is a wrong move, so the car gets a penalty score. This is like positive reinforcement with children, who are rewarded when they do a good job. In the same way, the models are rewarded with incentives when they do a good job and penalised when they do a bad one.

[01:29:45] A second example is a lab rat whose job is to run in a wheel. When a green light glows, it has to run in the wheel, and running in the wheel earns it sugar water as a treat. If it does not run in the wheel, it gets no sugar water. Eventually the rat learns this.

[01:30:48] In the language of reinforcement learning [heard: "enforcement learning"], the agent is the rat. The environment is the cage with the wheel: the world it interacts with. The action it has to take is to run on the wheel when the light turns green. The reward is the sugar water. The goal is to maximise the total reward, which for the rat means getting more sugar water.

[01:30:48] The child in the slide's picture is sorting the buttons again, this time by shape as well as colour. Each time she sorts one wrongly there is no reward. Each time she sorts one correctly she gets a candy or something similar as a reward.

[01:31:53] There is some clue like a class label here, but the environment is different. In supervised learning (the colour tray), a square, a triangle and a circle all go to the red bin if they are red. In reinforcement learning she does it differently: a red circle and a blue circle both go to the circle class. The point is that the learning happens in a different way.

[01:31:53] In this picture the agent is the child. The environment is the space around her, including the shape cards, the coloured objects and the feedback she follows. The action is to choose a shape and place it on a mat: a red circle goes on the circle mat, and a blue circle also goes on the circle mat, because she sorts by shape and not by colour. The reward is that she is happy because the teacher next to her says "good job". The penalty is that the teacher comes and corrects her. The goal is to sort all the shapes correctly and so maximise the positive outcomes, for example by collecting more "good job" tickets.

[01:32:53] The course will not go fully into reinforcement learning, but the instructor wants the class to know at least this terminology. (The handwritten letters at the bottom right of slide 28, which look like "E", "A", "T" and "R/P", probably stand for some of these terms: environment, agent, reward or penalty.)

### Example: employability prediction (slide 29)

[Instructor asks] [01:32:53] Here is a tiny machine learning example. Is it a supervised or an unsupervised problem?

[Class] [01:33:54] Supervised.

[Instructor asks] [01:33:55] What is the class label?

[Class] [01:33:59] Job offered. The instructor confirms that "Job Offered?" is the class label.

[Instructor asks] [01:34:02] How many features are there?

[Class] [01:34:06] Mixed answers, some four and some five [unclear: the captions give "Ai", "4" and "Core"].

[01:34:07] The instructor's reply is captioned "Five features" [unclear: a little later she says she takes only four features and leaves out the serial number, so four is the count meant]. Features are the columns.

[Instructor asks] [01:34:10] How many records are there? How many observations? How many samples?

[Class] [01:34:17] Five. The instructor repeats it: five records [heard: "Fire records"].

[01:34:26] The class is right. Observations, samples and records all mean the rows. Features, the inputs, are the columns.

### Improving a classifier: redundant features (slide 29)

[01:34:30] The task here is to improve the performance of the classifier. To do that, add more observations and features, and remove redundant features.

[Instructor asks] [01:34:30] Are there any redundant features here?

[Class] [01:34:55] One student said the serial number. The instructor replies that the serial number is not used anyway: only the four features are taken.

[Class] [01:35:02] Another student said aptitude and programming skills [heard: "Aptitude and Puranski"]. The instructor checks the table and sees a difference between those two columns.

[Class] [01:35:12] Another student pointed at CGPA, with the values 8.4, 8.3 and 8.2 [heard: "8.4, 8.8, 8.2"; the slide has 8.4, 8.3 and 8.2], and said three features are redundant, because the job offer depends purely on CGPA.

[01:35:24] The instructor restates it: the job offer depends purely on CGPA. With a CGPA just 0.1 lower (8.3 against 8.4), the job is still not offered.

[Instructor asks] [01:35:24] Can a rule simply say that 8.4 and above is yes, and below is no?

[01:35:39] In general such a rule cannot be written, though it may hold for this table. Apart from that, as the student said, the other three features are not contributing much here.

[01:35:44] While training a machine learning model, there are several trade-offs to look at, and one of them is redundant features. For example, biospecimen data from biological laboratories may have gender, height, weight [heard: "Wait"], BMI and so on. Height and weight are already used to compute BMI, so these two are redundant, even though they look like factors that contribute to overall health. A model should be able to find that these two features together form a third feature: not a direct association, but together they make up the BMI feature. Redundant features like these can be removed.

[01:36:44] Back in the employability example, programming skills cannot be treated as a non-redundant feature: the person in the last row has excellent aptitude and excellent programming skills, and still no job is offered, because CGPA plays the major role.

### Example: used car price, and classification against regression (slide 30)

[Instructor asks] [01:36:44] Another example: is this problem supervised or unsupervised?

[Class] [01:37:30] Supervised.

[Instructor asks] [01:37:32] What is the class label?

[Class] [01:37:33] One student said the brand of the car; another said price.

[01:37:38] Price is the class label.

[Q] [01:37:43] A student says they cannot see that and asks the instructor to go over it again.

[A] [01:37:46] The features are brand, year, engine capacity, mileage, distance travelled, and whether the car is a cab or not. Price is the value to predict.

[01:37:51] The same procedure applies as in the previous example: check whether there are redundant features [heard: "attendant features"] to remove, and so on, then use a suitable machine learning model to predict the price.

[Instructor asks] [01:37:51] Both of these are supervised problems, but there is a difference between them. What is it?

[Class] [01:38:12] One student said the number of records is small, so the difference cannot be seen. The instructor: suppose there is a fifth record as well.

[Class] [01:38:22] Another student said the first example is a classification problem, while this one is predictive analysis, which is regression. The instructor: exactly.

[Class] [01:38:30] A third student said this example has very few observations. The instructor replies that the rows are there: they hold no data, but the class can imagine data in them. The student had taken the empty cells to mean there were no observations.

[01:38:45] The difference is that the Y column, the class label, in the previous example is a category or class: yes or no. That problem predicts a class label.

[Q] [01:38:56] A student asks: classification could also be applied to cars, since some model may be interested in the type or brand of a car. So does it depend on the use case?

[A] [01:39:06] Yes, it depends on the problem being solved. To make it a classification problem, brand would be the class label: for example, classifying all Honda City cars and all Volkswagen cars. In this example the objective is to predict a value.

[01:39:25] When a real value is predicted, the problem is called a regression problem. When the output is a category, it is called a classification problem.

### Classification needs a learned function: tumour size (slides 31 and 32)

[01:39:47] This slide is supervised classification. The class label is the tumour type, and the one feature is the tumour size.

[Instructor asks] [01:39:47] Can a cut-off be put here, say at 15.5 millimetres, so that every subject with a tumour larger than 15.5 millimetres is said to have malignant cancer?

[Class] [01:40:25] Mixed answers at first.

[01:40:32] Benign means no cancer; malignant means cancer. But these two patients (the blue points past the cut-off) are healthy.

[Class] [01:40:45] Students said it cannot be claimed; one said two parameters would be needed.

[01:40:49] It cannot be claimed. A function f(x) has to be learned to predict the class. Looking only at the tumour size is wrong, and the picture shows why: a tumour can be large and still be just a lump, not a cancer. So a rule of the form "if the tumour size exceeds this threshold, the tumour is malignant, otherwise benign" fails. Another learning procedure is needed, one that can cut the space properly, with a linear or a nonlinear line, so that one part is called the malignant class and the other the benign class.

[01:40:49] In machine learning, especially with regression [as said; the context here is classification], the aim is to learn this function f(x) so that it separates the two classes linearly as far as possible. Real-world data, though, is never going to come in a form that can be separated by a straight line. So a function f(x) is needed that predicts the Y variable for every given X. In this example there is only one X variable, a single feature, but there may be a thousand other parameters. For all the given X variables, the function should predict as correctly as possible.

### Applications of classification, and failures from biased data (slide 33)

[01:41:52] Other classification applications include Google image classification. When a person is tagged once in Google Photos, the app keeps tagging that person afterwards, without the name being typed in again.

[01:42:58] The same Google image classification failed terribly about a decade ago: it began labelling photos of Black people as an animal. This was widely reported as a failure of image classification using machine learning.

[Instructor asks] [01:42:58] Any clue why that classification went so badly ten years ago?

[Class] [01:43:17] Availability of data.

[01:43:20] Yes: data, and data bias. The training data did not include enough photos of Black people. The same happened with Asian people: Google Photos, or some other application used in airports, said that the eyes of Japanese and Chinese people were closed, when that is simply how wide their eyes open. The Google Photos failure came purely from bias in the data. There was also imbalanced representation: the data was very skewed, with many more non-Black people than Black people. And the model was not robust. These problems were fixed later.

[01:43:20] Another such issue was the bias [heard: "by us"] in Amazon's AI recruiting tool.

[Instructor asks] [01:43:20] Does anyone here know about it?

(The part ends here, mid-topic. The Amazon recruiting tool story continues at the start of part 6.)

---

## Part 6 of 6 (01:44:22 to 02:09:18)

This part opens in the middle of the instructor's examples of classification systems that failed because of biased training data (slide 33). After that come classification with more than one feature, the supervised learning workflow worked through with a fruit and animal example, regression, clustering and why a person must name the clusters, hard and soft clustering, and how many clusters to make (slides 34 to 42). The part ends with the questions students asked after the lecture, among them how the result of a clustering is measured.

### Classification gone wrong: biased training data (slide 33)

[01:44:22] The instructor continues the list of classification failures. She has just described the Google Photos failure and asked whether anyone knows about Amazon's AI recruiting tool. Amazon used an AI tool to shortlist resumes [heard: "ratios"]. Women applicants who were better qualified and deserved to be selected were all rejected at the shortlisting stage, because the tool had not learned from data on women at all: it had learned only from data on men. Amazon fixed it later, but it is one more example of the same issue.

[01:44:54] A student comments that most companies use such tools to filter resumes. The instructor replies that they do, but now without the bias, and the student agrees.

[01:45:03] A second example comes from the UK. A facial recognition tool used for crime prediction, or for identifying criminals from photos [unclear: the exact use was not clear], gave false positives. Whether or not a person had any involvement in crime, it tagged Black and Asian people more often than white people. The cause was the same: it had learned only from white faces.

[01:45:03] Spam filters come next on the slide. The instructor says these failures were disastrous, but the same kinds of system work much better now. Face recognition at airports works well [unclear: heard "Ddguja", most likely DigiYatra, the face based boarding system at Indian airports], and the office door that opens every morning uses the same kind of face recognition. The other applications on the slide are document tagging, the sentiment of documents, and fraud detection.

### Classification with more than one feature (slide 34)

[01:46:07] Back to supervised classification: there can be more than one feature. Earlier, tumour size alone was used to call a tumour malignant or benign. Now there are two features, tumour size and age. The instructor first says that with two dimensions the separation is again nonlinear, then corrects herself: a linear separation is possible, though not a straight line here [unclear: the plot on the slide does show a straight line between the two groups]. Someone or something has to work out what f(x) is, meaning which line separates the classes.

[01:46:07] That is for only two features. Real data comes with many more, such as those listed on the slide (clump thickness, uniformity of cell size, uniformity of cell shape). As the number of dimensions grows, it gets harder to see how to separate the classes, and supervised classification algorithms are the methods for doing it.

### Supervised classification algorithms (slide 35)

[01:46:07] The slide lists a few supervised classification algorithms (linear regression, logistic regression, naive Bayes classifiers, support vector machines, decision trees and random forests, neural networks). All of them except neural networks are covered in this course.

### The supervised learning workflow, worked through with features (slide 36)

[01:47:09] The slide's example is small: images of apples, pears, tomatoes and so on, and of animals. The first step is to extract features. One feature can be colour: green, red, orange, grey, whichever colours appear. Another can be category: fruit or animal. Another can be shape: circle, non-circle or oval.

[Instructor asks] [01:47:09] Besides colour, shape and category, what other features could be extracted from this data?

[Q] [01:48:09] A student asks whether shape covers height, thickness and everything else.
[A] No, shape covers only shape. Height can be a feature of its own. Thickness is an odd feature here, since an animal has no clear thickness. Height is fine.

[01:48:23] The instructor points out that nobody has suggested size.

[Class] [01:48:26] Size; weight [heard: "Maybe we have to wait"]; small; [unclear: heard "Dates"].

[01:48:30] The instructor would take weight. Each apple weighs less than about 200 grams, so a weight above some value means an animal and a weight below it means not an animal. Number of legs also helps, since fruits have zero legs. Tails help too.

[Class] [01:48:56] Maybe the shape of the tail.

[01:48:59] The instructor accepts shape of tail as a feature, along with number of legs. So far there is only data, and several features are being extracted from it.

[Instructor asks] [01:49:15] Is there a class label here? It has to be extracted as well.

[Class] [01:49:28] Animal, fruit.

[01:49:31] The instructor names the label "category". Animal or fruit gives only two categories. If each item should be called by its own name, such as apple instead of fruit, then the data as it stands has six categories (the images on the slide are apples, pears, tomatoes, cows, dogs and horses). This is a choice: with only two categories you could say animal or non-animal. (Category was listed as a feature at first; here it becomes the label.)

[01:49:54] This category is the y variable, and all the other features are the x variables: x1, x2, x3, x4 and so on. More features can be extracted if possible.

[01:50:02] The workflow so far: there is data; features are extracted from it; the label is available; a machine learning model is trained on them, and the result is the final learned model. Evaluation happens in between, and the model is finalised after it. Say a model has now been built that sorts this data sample into fruit categories and animal categories.

[01:50:02] Now a new piece of data arrives, such as the apple shown on the slide. The same image feature extraction must be done on it as was done in the training phase. The model learned from features x1 to x7, so the input must have the same features before it can be matched to the patterns the model learned.

[01:51:03] So feature extraction for new data must follow the same procedure as in the training phase. Then, based on what it learned, the model predicts that the image is an apple: the category is apple. This is a simple classification workflow, for class labels.

### Supervised learning: regression (slide 37)

[01:51:03] Predicting a real value is also a supervised problem, but the prediction is a number. The slide plots something over the years: sea ice extent [heard: "Csis extent", later "C extent"]. The instructor says she is not sure what the quantity is, only that something is extending and the plot shows how much it extends year by year. (The chart on the slide is the September Arctic sea ice extent, in millions of square kilometres, for about 1979 to 2012, with two fitted curves.)

[01:52:05] This is a prediction problem, but not a classification problem: it is a regression problem. Examples are predicting stock prices, property prices, or the sea ice extent for 2025. In each case the output is a real, numerical value, and the instructor calls this a prediction problem.

[01:52:05] Supervised learning therefore has two kinds of problem, classification and regression. Predicting a class label or category is classification. Predicting a value is prediction, that is, regression.

### Unsupervised learning: clustering and its aim (slide 38)

[01:52:05] In unsupervised learning there is no class label at all. Given data like that on the slide, the aim is to separate it into clusters.

[01:53:05] The class labels are not known, so there is no direct way to check whether the separation is correct. The only guide when separating these points into three clusters is that points within a cluster should be close together and the clusters should be far apart: low intra-cluster distance, high inter-cluster distance. Whatever unsupervised algorithm is used for clustering, its only objective is to keep intra-cluster distance low and inter-cluster distance high.

### Naming the clusters needs a person (slide 38)

[01:53:05] Even when the clustering is right, the algorithm alone cannot show that. Human intervention is needed.

[01:54:08] A person has to go back to the clusters and look at the data points. In the instructor's example, five points have been grouped into cluster one. Going back, the person notices that all of them come from benign cancer cases, that another cluster's points are malignant, and that a third cluster's points are also benign. The person may then merge two of the clusters and treat the third as a different category [unclear: she says to merge cluster 1 with cluster 2 and keep cluster 3 apart, which does not match the order benign, malignant, benign that she gave; she was pointing at the plot]. Or, if the blue, green and red groups have three different signatures, they can be kept as three different clusters.

[01:54:08] Either way, after clustering the clusters must be examined before they can be named. Only then can a cluster be given a label.

### Hard and soft clustering

[01:55:08] What has been described so far is hard clustering: each data point belongs to only one cluster and cannot belong to two. In soft clustering, a data point might belong 0.3 to cluster one and 0.7 to cluster two (spoken as "0.3%" and "0.7%"; proportions are meant). A decision can be made later: since the share for cluster two is higher, the point is assigned to cluster two. That kind of assignment is soft clustering. Without it, the clustering is hard clustering (she said "soft hard clustering", a slip).

[01:55:08] The instructor starts to move on to small examples of unsupervised learning, and a student interrupts.

[Q] [01:56:13] A student asks the instructor to explain soft and hard clustering again.
[A] The instructor writes five data points on the screen, all well-known Indian public figures: three cricketers and two politicians (names removed here). Call them cricketer A, who is now also in politics; cricketer B, who was also involved in politics; cricketer C; and politicians D and E. In hard clustering there are two clusters, cricketers and politicians: A, B and C go into the first, and D and E into the second.

[01:57:21] But B was also involved in politics, and A is now in politics too. Hard clustering gives only cluster one and cluster two. With that knowledge, soft clustering fits better. Soft clustering uses Gaussian mixture models or other probability-based models, which give each data point a probability for each cluster. With cluster one as cricket and cluster two as politics, the instructor's example numbers are: A, 0.5 and 0.5; B, 0.2 and 0.8; C, 1 and 0 (she first said 0 and 1, then corrected it because cluster one is cricket); D and E, something like 0.8 and 0.2, and 1 and 0 [unclear: the numbers for B, D and E seem to have the two clusters swapped, and the captions run them together].

[01:58:29] The algorithm does not give clusters as such. It gives each point an assignment probability for each cluster, and this is soft clustering. A cut-off still has to be chosen by hand: above it a point belongs to cluster one, below it to cluster two. The algorithm does not give that cut-off. Soft clustering is used in cases like this one, where a point may belong to more than one group.

[Q] [01:59:16] A student says that in the end each point will still be tagged to one cluster only.
[A] Eventually, yes. But you also have the background knowledge that a few people belong to both clusters with high probabilities: A, for example, could be in either cluster. You now have that knowledge to work with.

[Q] [01:59:36] A student says that with only five data points they can see when to use soft clustering and when to use hard. With millions or billions of values, how would they know? Should both be applied, or only one?
[A] In machine learning and AI you never land directly on one model and one solution. It takes many iterations, trial and error, and the skills of subject matter experts (SMEs). The better you know your data, the better the model you choose and the better your interpretation of the results. The answer depends on the problem being solved and on what you know about your data. This is why pre-processing is a very important step: in research, at least 60 to 70 percent of the time goes into knowing the data. Otherwise it is garbage in, garbage out. There is no single rule.

### Unsupervised learning: customer segmentation and association rules (slide 39)

[02:00:40] In an unsupervised model, customer segmentation looks like the picture on the slide (apparently slide 39). Association rule mining, mentioned earlier in the lecture, also comes under unsupervised modelling: people who buy X also buy Y, such as diapers and wine [unclear: heard "wine"; the well-known example is diapers and beer], or milk with butter and bread.

### How many clusters: market segmentation and brain regions

[02:00:40] In market segmentation, the market can be split into just two groups, big spenders and low spenders. That is a correct segmentation. Medium spenders can be added to make three clusters, and likewise four, five or many clusters.

[02:01:42] In unsupervised learning, the number of clusters to form is not known in advance. In some domains any choice can be correct, market segmentation and brain regions among them. At a high level, the brain can be divided into five regions: frontal, parietal, occipital, temporal and cerebellum. Each of these can be divided further. The frontal region, for example, divides into superior frontal, middle frontal, inferior frontal, orbitofrontal, medial frontal and precentral gyrus [heard: "percentile gyrus"], five or six parts.

[02:02:43] Seeing the brain as five groups or as 50 groups is not wrong: each is a correct segmentation. The choice depends on the problem being solved from the data, whether five regions are enough or each region needs to be examined in detail, and likewise whether two, three or four groups of spenders are wanted. How many clusters to make from the data is a major problem in unsupervised learning.

### Unsupervised learning applications and techniques (slides 41 and 42)

[02:02:43] The slide lists more applications of unsupervised models: personalised recommendation, targeted marketing and others.

[02:02:43] This course covers the clustering methods on the slide (k-means, hierarchical cluster analysis, expectation maximization). The dimensionality reduction methods for visualisation are not covered in this course, but for EDA (exploratory data analysis) t-SNE plots [heard: "TSNA"] and similar plots can be used to visualise data.

[02:02:43] The lecture stops here, and the next class picks up from this slide (slide 42, or possibly 42; the unsupervised workflow on slide 43 was not discussed).

### Questions after the lecture

[Q] [02:03:50] A student thanks the instructor and asks whether there are any prerequisites to brush up on before the next session.
[A] No. Go through these slides and find answers to your questions. If you cannot, write to the instructor on Teams and she will answer. She will share the slides immediately.

[Q] [02:04:14] A student asks when the recording will be available.
[A] The captions catch no answer to this; the instructor answers the question about the slides.

[Q] [02:04:15] Another student asks whether the slides will be shared in the chat after each class.
[A] Yes: in the Teams chat, within 15 minutes of the end of the class.

[Q] [02:04:28] A student says the course is about machine learning, but optimization algorithms are used a lot alongside it, such as the transportation optimization the instructor mentioned. The student asks for a resource on optimization in particular.
[A] Many network science models deal with that. The instructor does not want students to overwhelm themselves by going through all of it. This is purely an introductory class: the terminology may be a lot, but the aim is only to show where machine learning can be used. Students who take the graph algorithms and mining course [unclear: heard "graph algorithm and mining", apparently another course in the programme] will learn many of these methods.

[Q] [02:05:18] A student asks about hard and soft clustering: a data point could belong to both clusters, as in the example with 0.5 and 0.5. Is there a further step, or must a data point belong to only one cluster?
[A] In that case the point can be assigned to both. If the problem being solved demands that each data point belong to only one cluster, then the points that clash have to be handled by hand, and you decide. Otherwise the point can be assigned to both clusters, since the algorithm says it is equally likely to be in either.

[Q] [02:06:18] A student sums up: from a set of images, the features are first identified (feature extraction), then the images are classified or clustered based on them, and the instructor said many times that the model is trained. What is that model trained on the data?
[A] Those models are what this course studies: there are many classification models.

[Q] [02:06:47] The same student asks whether these are predefined models that the class will not build.
[A] Correct: the course does not build new algorithms; it teaches the existing models. Anyone who has used machine learning for one or two problems at work may already have used them without knowing why and how. Now they will know what each model does and why to use it.

[Q] [02:07:18] A student asks how to test the accuracy of unsupervised learning. In supervised learning there are accuracy, precision, recall [heard: "reference"] and so on.
[A] Unsupervised models are measured in a different way, and the idea starts from intra-cluster and inter-cluster distances. Measures such as the sum of squared errors can be defined. Take the blue, green and red clusters. For each cluster, find its centroid by averaging all the data points in that cluster, which gives one centre point for the cluster. Low intra-cluster distance means the distances from the centroid to each data point are small. Add up the differences from the centroid to each data point, then add those totals over all clusters; the sum should be as low as possible. (The name says each difference is squared before it is added; the instructor did not spell that out.)

[02:08:23] This is one way among a few others. The measure shows whether the clustering algorithm in use is better than another algorithm: do the same for the other algorithm's output (compute the centroids and the differences from each centroid to each data point of its cluster, over all clusters) and compare the sums of squared errors (SSE). This comes later in the course, around the 15th or 16th session.

[02:08:57] The instructor thanks the class and closes the session; the next class is the following week. This part ends with the end of the session, so nothing is cut at the end.
