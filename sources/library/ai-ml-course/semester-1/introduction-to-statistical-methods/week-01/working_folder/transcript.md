# Transcript: ISM lecture 1 (Introduction to Statistical Methods, week 1, 2026-10-24)

The recording made readable, joined from six cleaned parts. It is the first class of the subject. Up to 00:43 it is the course handout and questions about the course; from there a slide deck is on screen: what statistics is, types of data, levels of measurement, mean, mode, median, skewed and symmetric distributions, and why the mean alone is not enough. People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [Note for the writer: ...] slips and their corrections; [slide NN] is the slide on screen, as numbered in `slides.md`.

## Part 1 of 6 (00:00:08 to 00:16:21)

This part opens the first class of Introduction to Statistical Methods. The instructor asks who already knows basic statistics, answers a question about sections on the learning portal, and then reads through the course handout, a Word file shared on screen: course number, credit units, course description, course objectives, textbooks and reference books, and the modular content structure. While going through the modules he gives a first idea of each: measures of central tendency and of variability, the classical definition of probability with a dice example, conditional probability and Bayes theorem, probability distributions, hypothesis testing with population and sample, time series forecasting, and Gaussian mixture models. No slide deck is on screen in this part: the participants window is shown until 00:03:35, then the course handout. The greeting and audio checks are left out.

### Opening: what the class already knows

[00:00:08] The instructor says the class is starting Introduction to Statistical Methods. He unmutes everyone so that students can speak.

[00:00:46] [Instructor asks] How many are familiar with basic statistics such as the mean and the standard deviation? He asks them to raise their hands.

[00:01:10] [Class] Some raise hands; some learnt it long ago. The instructor says this is no problem: the course starts from scratch. He says that today he will give an overview of the course, the evaluation components [heard: "evolution components"] and the textbooks, and he thinks most of the class has done basic statistics before.

### Which section to join

[Q] [00:02:09] A student says this is the first class and many students are unsure which section and which team they should join. How can they check?

[A] The instructor says they have access to the institute's e-learning portal [heard: "taxila"; unclear: the portal's name is probably Taxila]. The section information is on that portal.

[Q] [00:02:39] The student says they can open all the sections, so they do not know which one they are allotted to.

[A] The instructor says that information is also on the portal. Students have access to every section because they may attend any section's session; which section a student belongs to is shown on the portal.

### The course handout

[00:03:49] [on screen: the course handout, a Word file titled "AIML ZC418 COURSE HANDOUT", First Semester 2026-2027, Part A: Content Design. Its table gives: Course Title, Introduction to Statistical Methods; Course No., AIML ZC418; Credit Units, 4; Credit Model, 3 - 1 - 0; Date, 23-10-2026. The content author's name is left out.]

- Logistics: the handout will be uploaded to the learning portal this week, as a Word file.
- Logistics: credit units 4.

[00:04:21] The instructor says the course description is taken from the institute bulletin, a Senate approved document, and all the modules and course contents follow from it. [on screen: Course Description: basic probability concepts, conditional probability, Bayes theorem, probability distributions, continuous and discrete distributions, transformation of random variables, estimating mean, variance, covariance, hypothesis testing, maximum likelihood, ANOVA (single factor, dual factor), time series analysis: AR, MA, ARIMA, SARIMA, sampling based on distribution, statistical significance, Gaussian Mixture Model, Expectation Maximization.]

He reads the course objectives:

- CO1: introducing basic concepts of probability and statistics to students.
- CO2: students will be able to apply statistical techniques to understand the data.
- CO3: students will be able to do statistical analysis of the model or algorithm.

He says the class will achieve these by the end of the course.

[00:05:23] He asks the class not to study only for the exam. Marks matter, but the reason to study this is that it applies directly in the machine learning courses: statistical ideas have to be applied in many places there. So he asks them to try to understand each and every thing.

### Textbooks and reference books

[00:05:23] The textbooks, as shown in the handout:

- T1: Statistics for Data Scientists: An Introduction to Probability, Statistics, and Data Analysis, Maurits Kaptein [heard: "Moortis Captain"] et al., Springer [heard: "sprinter"], 2022.
- T2: Probability and Statistics for Engineering and the Sciences, 8th edition, Jay L. Devore [heard: "J Deore"], Cengage Learning.
- T3: Introduction to Time Series and Forecasting, second edition, Peter J. Brockwell and Richard A. Davis, Springer.

[00:06:19] T1 and T2 are for the statistics part. The last module, time series and forecasting, has its own textbook, T3. There are also two reference books [on screen: R1, Miller and Freund's Probability and Statistics for Engineers, 8th edition, PHI; R2, Statistics for Business and Economics by Anderson, Sweeney and Williams, Cengage Learning].

### The modules

[00:06:19] [on screen: the handout's "Modular Content Structure", six modules with numbered subtopics.] The instructor explains that modules are not the same as classes. One module can take two or three classes; a small module, such as the last one, takes only one class.

#### Module 1: Basic probability and statistics

[00:06:19] Module 1 covers the mean, the standard deviation, the variance and related ideas, then the very basic definition of probability. [on screen: 1.1 Measures of Central Tendency; 1.2 Measures of Variability; 1.3 Basic Probability concepts, with 1.3.1 Axioms of Probability, 1.3.2 Definition of Probability, 1.3.3 Mutually exclusive and independent events.] He says not all of this is in the first class.

[00:07:21] [Instructor asks] What are measures of central tendency? If you are given data, what do you naturally look for first?

[00:08:21] He answers: the mean, the average of the data values. After some time the class will see that the mean alone is not enough, so other measures are needed, called measures of variability. A measure of variability says how far the data deviates from the mean.

Basic probability is studied first as the basic definition, with some problems.

[00:08:21] [Instructor asks] How do you define the probability of an event?

[00:09:22] The instructor gives it: the number of favourable outcomes divided by the total number of outcomes. [Class] A student completes it: "by total number of outcomes".

$$P(E) = \frac{\text{number of outcomes favourable to } E}{\text{total number of outcomes}}$$

[00:09:31] Example: throwing a dice has 6 possible outcomes in total. For the probability of getting a 3, only one outcome is favourable, so

$$P(\text{getting } 3) = \frac{1}{6}.$$

[Note for the writer: correct. This definition assumes all outcomes are equally likely, as for a fair dice; the instructor does not say so here.]

[Instructor asks] [00:09:31] Should he enlarge the Word file on screen? [Class] Two students say it is fine as it is.

#### Module 2: Conditional probability and Bayes theorem

[00:10:13] Module 2 is a slightly more advanced part of probability theory: conditional probability and Bayes theorem [on screen: 2.1 Conditional Probability; 2.2 Conditional Probability of Independent events; 2.3 Bayes Theorem; 2.4 Introduction to Naive Bayes concept]. He says this is very important because it has applications in machine learning; Bayes theorem is very helpful "for regression and all those things".

[Note for the writer: the handout itself ties Bayes theorem to the Naive Bayes concept, which is a classification method. "Regression" is the instructor's loose word here; keep the remark general, that Bayes theorem is used in machine learning.]

He explains conditional probability: there are two events A and B. If A occurs, what is the probability that B occurs? It is not simply the probability of an event on its own: it is the probability of one event given that some other event has occurred. The theory of conditional probability and Bayes theorem is built on that condition.

[Note for the writer: the instructor mixes the order of A and B in passing ("if A occurs ... the probability that B occurs", then "if B occurs"). The standard definition, for later in the course, is $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$ when $P(A) > 0$, read "the probability of B given A".]

#### Module 3: Probability distributions

[00:11:14] Module 3 is probability distributions, which he calls very, very important. The class will study several distributions: Bernoulli, binomial, Poisson, normal, t distribution, F distribution [on screen: 3.1 Random Variables, with discrete random variables (single and two variables), mean, variance and covariance of random variables, transformation of random variables; 3.2 Probability Distributions: 3.2.1 Bernoulli, 3.2.2 Binomial, 3.2.3 Poisson, 3.2.4 Normal (Gaussian), 3.2.5 introduction to t, F and chi square distributions]. Students can also define their own probability distribution function. There are two types of probability distribution function: discrete and continuous. These will be studied in detail.

[Note for the writer: the handout lists 3.1.1 and 3.1.2 both as "Discrete random variable - Single and two variables". One of them is almost certainly meant to be continuous random variables, which matches the instructor's "discrete and continuous".]

[00:12:16] Why study these distributions: the data the class meets will follow one of them. For example, if there are only two outcomes, pass or fail, success or failure, you can conclude straight away that it follows a Bernoulli distribution; and so on for the binomial distribution. So you do not have to compute everything from scratch: ready-made distributions exist (Bernoulli, binomial, Poisson, normal, t, F, chi square), and their probabilities are already computed and given in tables. This saves a lot of time, which is why the course studies the standard distributions.

#### Module 4: Hypothesis testing

[00:13:17] Module 4 is hypothesis testing [on screen: 4.1 Sampling, random sampling and stratified sampling; 4.2 Sampling distribution, Central Limit theorem; 4.3 Estimation, interval estimation, confidence level; 4.4 Testing of Hypothesis: 4.4.1 mean based, 4.4.2 proportions related, 4.4.3 ANOVA, single and dual factor; 4.5 Maximum likelihood]. In hypothesis testing you assume something and test it.

He introduces population and sample. Sampling is needed because statistical values such as the mean and the standard deviation sometimes cannot be computed for the whole population when it is very large. Example: a census of how many people in India are graduates. It can be done, but it is very expensive.

[00:14:17] So instead you take samples from each state or each place and compute the statistics from those. Whether the sample represents the whole population is then decided with a hypothesis. This is one example; there is much more in hypothesis testing. You assume one hypothesis, the null hypothesis, and another, the alternate hypothesis. Using distributions such as the F, t and normal distributions you check whether the null hypothesis is valid. If the null hypothesis is not valid, the alternate hypothesis is taken as valid.

[Note for the writer: in standard wording a test "rejects" or "fails to reject" the null hypothesis; failing to reject it does not prove it true. The instructor's "valid / not valid" is the informal first version.]

#### Module 5: Prediction and forecasting (time series)

[00:15:20] Module 5 is time series analysis: prediction and forecasting [on screen: 5.1 Correlation; 5.2 Regression; 5.3 Time Series Analysis: 5.3.1 introduction, components of time series data; 5.3.2 MA model, basic and weighted; 5.3.3 time series models: AR, ARIMA, SARIMA, SARIMAX, VAR, VARMAX; 5.3.4 simple exponential smoothing model]. You have past data, called time series data, and from that historical data you forecast future values. Example: given the temperatures of the past 10 years, you predict the temperature on a given day of the following year. He says these methods have been shown experimentally to work well.

#### Module 6: Gaussian mixture models

[00:16:21] One more module: the Gaussian mixture model, a mixture of probability distributions [on screen: 6. Gaussian Mixture model and Expectation Maximization]. As said earlier, it is covered in just one class.

### Course plan

- Logistics: 16 lectures, each of 2 hours.

[00:16:21] Today's class starts Module 1, basic probability and statistics, which is covered in 2 classes. The handout lists the topics of this module and which textbook each comes from: the content is in T1 and T2.

[The part ends mid-sentence, as the instructor begins to explain that T1 and T2 are the textbooks.]

## Part 2 of 6 (00:17:21 to 00:36:30)

This part is all course logistics, read from the course handout (AIML ZC418 course handout, a Word document) on screen. No slide is shown. The instructor finishes the learning plan (which contact sessions cover which topics, and what each exam covers), mentions the four webinars, and goes through the evaluation scheme: two quizzes and two assignments (EC 1), the closed book mid-semester test (EC 2) and the open book comprehensive exam (EC 3), with their weights and dates. Most of the part is student questions: the type of each exam, where exams are taken, what may be brought to the open book exam, the textbooks, the number of questions, how quizzes are set, and the exam timetable. There is no statistics content in this part.

### The learning plan, sessions 3 to 16

[00:17:21] [on screen: the handout, "Part B: Learning Plan", a table of contact sessions with columns Contact Session, List of Topic Title, Sub-Topics, Reference; references are T1 and T2 for sessions 1 to 11 (session 4 also "online material"), T3 for sessions 12 to 14] The instructor goes through the plan session by session (the start of this, with the references "textbook 1, textbook 2", is at the end of part 1).

- Conditional probability and Bayes theorem take 2 classes (sessions 3 and 4), that is 4 hours. [on screen: session 3, introduction to conditional probability, independent events, total probability; session 4, Bayes theorem (with proof), introduction to the naive Bayes concept, problems on naive Bayes theorem]
- Probability distributions take 2 classes (sessions 5 and 6). [on screen: session 5, random variables discrete and continuous, expectation of a random variable, mean and variance of a random variable, single random variable, joint distributions; session 6, Bernoulli, binomial, Poisson, normal, t, F and chi square distributions]
- Hypothesis testing starts in the 7th class. [on screen: session 7 "Hypothesis Testing": sampling (random sampling), stratified sampling, sampling distribution, Central Limit Theorem, estimation (interval estimation), confidence level]
- The 8th class is a complete review of the first 7 sessions. If the class falls behind and some topic is not covered, part of this class is used to finish it and the rest for the review. [on screen: session 8 "Review", review of contact session 1 to 7]
- [00:18:25] Lectures 1 to 8 are the portion for the mid-semester examination.
- Hypothesis testing is covered in 2 more classes: only half of it is covered in the 7th lecture, so the rest is in the 9th and 10th lectures. [on screen: session 9, testing of hypothesis, mean and proportion related models (one mean, small and big sample; two means, small and big sample; one proportion, small and big sample; several proportions); session 10, maximum likelihood, ANOVA single and dual factor]
- Time series is a very large portion, so it is covered in the 11th, 12th, 13th and 14th lectures. [Note for the writer: the handout on screen gives session 11 to correlation and regression ("Prediction & Forecasting", T1 and T2) and sessions 12 to 14 to time series (T3): session 12, time series analysis (introduction, components of time series data, moving averages, weighted moving averages model); session 13, AR, ARMA and ARIMA models; session 14, SARIMA, SARIMAX, VAR, VARMAX and the simple exponential smoothing model. The instructor groups 11 to 14 together as time series.]
- The 15th lecture is the Gaussian mixture model, one class. [on screen: session 15 "GM Model & EM", Gaussian mixture model, expectation maximization]
- Then the last class (16) is a review of all the lectures. [00:19:31] Anything not clear can be cleared up in that class. [on screen: session 16 "Review", review of contact session 9 to 15]

### Webinars

[00:19:31] There will be 4 webinars in which problems are worked. Problems are also worked in the lecture classes, and more problems are covered in the webinars. The webinars are held on weekdays; the time is still to be fixed [unclear: "fixed at 1:00 and half hour", possibly a length of one and a half hours]. Only 4 webinars; the instructor asks everyone to attend them without fail. [on screen: the handout's "Experiential Learning Components": lab work 0, project work 0, case study 4 webinars, simulation 0, work integrated learning assignment 2 assignments, design work / field work 0]

### Evaluation components

[00:19:31] [on screen: the handout's "Evaluation Scheme" table, legend EC = Evaluation Component, AN = afternoon session, FN = forenoon session] The instructor asks if there are any questions so far, then goes through the evaluation components, called EC 1, EC 2 and EC 3 (evaluation component 1, 2, 3).

- [00:20:36] EC 1 is quiz 1 and 2 and assignment 1 and 2: 2 assignments and 2 quizzes, both online and take home.
- Each assignment is given 10 days before it is due. Assignment 1 is 10%, assignment 2 is 10%.
- Quiz 1 is 5% and quiz 2 is 5%, so 10% for quizzes. Each quiz is open for 7 days. Within those 7 days the student picks any convenient time, but the quiz must be written at one stretch (for example, a 45 minute quiz is done in one sitting). [00:21:37] Marking is automated. Results come after the one week window is over, not immediately. Any issues can be raised with the course team afterwards; the team checks the questions and correct answers carefully beforehand, so there should be no problem.
- Quiz 1 and assignment 1 are before the mid-semester test; quiz 2 and assignment 2 are after it [00:22:38].
- EC 1 in total is 30%: quizzes 10%, assignments 20%.
- EC 2, the mid-semester test, is 30%. Closed book. Portion: lectures 1 to 8.
- EC 3, the comprehensive examination, is 40%. Open book. Portion: the complete course, lecture 1 to lecture 16, not lecture 9 to 16.
- [on screen: the table reads: EC 1, Quiz 1 and 2, online, 10%, 1 week, announced later; Assignment 1 and 2, online, 20%, 10 days, announced later; EC 2, Mid-Semester Test, closed book, 30%, 2 hours, 26-12-2026 FN; EC 3, Comprehensive Exam, open book, 40%, 2 and a half hours, 06-03-2027 FN. Below it: "Syllabus for Mid-Semester Test (Closed Book): Topics in Contact session 1 to 8" and "Syllabus for Comprehensive Exam (Open Book): All topics"]
- [Note for the writer: the weights add up: 10 + 20 = 30 for EC 1, and 30 + 30 + 40 = 100.]
- Closed book means no book or anything may be brought. Open book means the textbook and reference books may be brought, and also the watermarked slides, which the instructor stresses: they are provided in PDF form, [00:23:42] and students can print them and bring them to the exam hall.
- [on screen, later in this part: the handout's "Evaluation Guidelines": EC 1 consists of either two assignments or three quizzes, attempted through the course pages on the eLearn portal, with announcements on the portal; for closed book tests no books or reference material of any kind are permitted; for open book exams "open book" means text or reference books (publisher copy only) and no other learning material, with a link to EC 3 guidelines; a student who cannot appear for a regular test or exam for a genuine reason applies for a make-up test or exam through the eLearn portal, held only at selected exam centres on dates announced later. Also "Important Links and Information": students must visit the eLearn portal regularly; contact sessions follow the schedule on the eLearn portal.] [Note for the writer: the guidelines say "either two assignments or three quizzes", while the scheme table and the instructor say two quizzes and two assignments. The table and the instructor agree; the guideline line looks like generic handout text.]

### Questions on the exams

[Q] [00:24:03] A student asks whether EC 2 and EC 3 are objective or subjective (written answers).
[A] Subjective, both. Only the quizzes (quiz 1 and 2) are objective type questions.

[Q] [00:24:26] A student asks whether EC 2 and EC 3 are taken at an examination centre, and whether that holds for both.
[A] Yes, at an examination centre, for both EC 2 and EC 3. The operations team gives a list of centres (some are universities, colleges or companies); each student chooses a centre and goes there.

[Q] [00:25:07] A student asks whether the assignments are also subjective, and whether they are written by hand in a notebook, scanned and uploaded.
[A] Yes, the assignments are subjective, and they are take home. Writing them by hand, scanning and uploading is fine [unclear: "you can refer your onwards on this" and "no trust", possibly "you can refer your notes" and "no problem"].

[Q] [00:25:26] A student asks whether handwritten notes may be taken into the open book exam.
[A] Handwritten notes were allowed before, but are not permitted now. Only the textbook and the watermarked slides.

[Q] [00:25:51] The student asks whether a slide printout with handwritten notes on it is allowed.
[A] No; this is checked at the examination centre.

[Q] [00:26:00] A student asks whether the slides to bring will be given by the instructor, on Taxila [heard: "textila"] (the university's eLearn portal).
[A] The instructor uploads them in MS Teams, the same place the class is held. Students download them and print them. They are given at least 10 days before the exam, so there is enough time to print them before going to the centre.

### Questions on the textbooks

[Q] [00:26:35] A student says there are 3 textbooks in the handout and asks whether they are available on the OpenAthens portal or must be got from outside.
[A] The instructor thinks they have to be bought; they are not freely available.

[Q] [00:27:06] A student asks whether it is mandatory to buy a textbook.
[A] One suggestion: one student buys a soft copy, the others share the cost, and it is shared among the group. That would be better.

[Q] [00:27:35] The student asks for Amazon or Flipkart links to buy the books.
[A] The slides are enough. The books are for reference when something needs looking up. For example, in the first class the quartile is defined: textbook 1 gives one definition, and the reference book gives a slightly different one. The course follows only the textbook (T1), and that definition is also the one in the slides. So the course mainly follows the textbook, and the others are for reference.

[Q] [00:28:34] A student asks whether the lectures and the notes the instructor provides are enough for exam preparation.
[A] Yes, enough: if the concepts in the slides are understood very clearly, that is enough to do the problems.

[Q] [00:28:53] The student checks: so the textbooks are for reference, for more practice and more problems?
[A] Exactly. Students should not limit themselves to the exam point of view. This is an M.Tech, so they should not study anything blindly: whatever they apply, they should know the basic reason for it. Then in their projects they will have a higher level of understanding [heard: "cognition"], to judge, for example, that applying one technique instead of another is better. That is the point of view from which the instructor wants the course studied. [00:29:58] Studying what the course gives will certainly get a good mark; beyond that, the instructor wants students to become very familiar with the basic concepts of statistics.

[Q] [00:32:51] A student says their aim is also to get a job at a company like OpenAI or Anthropic, beyond passing exams, and asks whether the instructor recommends any other textbook or material.
[A] The textbooks in the handout are good enough for deep understanding as far as statistics is concerned (the instructor checks that the question is about statistics only, and the student agrees). These books are enough.

### Questions on the number of questions, the portion, and quizzes

[Q] [00:30:16] A student asks how many questions there will be in the quiz, the assignment and the mid-semester exam.
[A] For the mid-semester it depends: sometimes 6, if they are big questions; 8 if they are medium level. It depends on the number of computations. Generally 6 to 8.

[Q] [00:30:45] A student says the mid-semester exam covers 8 modules, and asks whether there is any fixed weightage of questions by concept.
[A] Not 8 modules: 8 lectures; modules are different. There is no fixed weightage. These are very standard methods (for example, problems based on Bayes theorem are standard), and over the course students will come to see what kinds of questions can be asked.

[Q] [00:31:42] A student asks whether the quizzes and assignments are the same for all sections, or whether each professor sets their own.
[A] The dates are not fixed yet and will be fixed very soon. A quiz covers whatever was covered up to the previous week. They are the same for every section. For a quiz there is a pool of 150 questions, and the Taxila system (the eLearn portal [heard: "ELA portal"]) picks 10 questions at random for each student, so everybody gets different questions.

[Q] [00:33:40] A student says hypothesis testing is split across 3 sessions, one of them before the mid-semester exam, and asks whether that part is included in the mid-semester exam.
[A] Yes, that particular part is included. The part before the mid-semester is based on the normal distribution. Pointing to the distribution functions in the probability distributions module of the plan (normal, t, F distributions), the instructor says that what is covered before the mid-semester uses the normal distribution; after that, in sessions 9 and 10, hypothesis testing uses the t distribution, the F distribution and chi square. So it is included, definitely.

### Questions on the exam timetable

[Q] [00:34:50] A student asks whether there is one exam per day: this semester has 4 subjects, so are they on 4 different days, or another pattern?
[A] The instructor is not sure. He has sometimes seen students come for an exam in the morning and another in the afternoon, so it may happen, but he does not know exactly and apologises for that. [Class] Students point out that the schedule says morning and afternoon.

[Q] [00:35:56] A student says the schedule gives one session in the morning and one in the afternoon, and asks whether it will change or stay the same.
[A] It stays the same: it is fixed. The mid-semester date, the 26th, is fixed [on screen: 26-12-2026 FN], and everything is fixed. [00:36:22] [Instructor asks] whether students have seen the academic calendar. [Class] Yes, it is mentioned in the calendar. [00:36:30] The instructor says the calendar shows everything, including all the exam dates.

The part ends here, at the end of the instructor's remark about the calendar.

## Part 3 of 6 (00:36:48 to 00:55:15)

This part finishes the course questions and starts the lecture. Students ask whom to contact with doubts, how rechecks of marks work, whether the mid-semester syllabus is the same in every section, whether earlier quizzes count, and whether recordings are available. At about 00:43 a student asks the instructor to begin, and he opens the slide deck. He goes over the course overview and the topics of session 1, defines statistics as a data-driven decision making science, splits data into categorical and numerical (and numerical into discrete and continuous), answers a question on whether text counts as data, then explains the four levels of measurement (nominal, ordinal, interval, ratio), with the meaning of a true zero as the difference between interval and ratio. The part ends on the tree diagram of variable types (slide 7). The course handout is on screen until 00:43:04.

### Whom to contact with doubts

[Q] [00:36:49] A student asks where to contact the instructor if they have doubts to clear personally.

[A] [00:37:03] There are learning facilitators, and the student can contact them at any time; the instructor will give their email IDs and phone numbers. If a doubt is still not cleared, the student can contact one of the instructors. Who the learning facilitators and instructors are, with all the email IDs, is on Taxila [heard: "taxila", "taxi law"], the course portal. Anyone contacted there will reply to doubts and enquiries. Taxila also holds all the operational information.

### Problems in an exam, and rechecks

[00:38:04] The instructor goes on. Operational problems, for example (rarely) a problem uploading an evaluation component (EC) during an exam, go to the support team. Students should contact that team directly: an instructor who receives such a request can only forward it to the support team, because only the support or operations team can act on it.

- Exams EC 2 and EC 3 are written on an online platform [unclear: the captions say "Metal"]. The questions appear there; a student either types the answer directly or writes it on paper, scans it and uploads it.
- After the correction of the regular and the makeup exam, a recheck window opens on the same platform. The student sees the answer script with the corrections, and the solution and marking scheme are given. If not satisfied, the student states clearly which question and which step did not get the marks they think it deserves.
- The recheck window stays open only a few days [unclear: the captions say "after one week or after not one week, 33 days of course 23 days"; most likely 2 to 3 days] and then closes, so the recheck must be applied for before that. The window then opens for the evaluators, who re-evaluate; about 3 days later the student can see whether the mark changed.
- [00:40:08] For any query, including any mark issue or anything related to the course [heard: "costings"], contact the section instructor or the section learning facilitator. Each section has one learning facilitator.

### The mid-semester syllabus is fixed

[Q] [00:41:04] A student reads from the handout that the mid-semester syllabus is the topics in contact sessions 1 to 8 [on screen: the handout, with the evaluation table and the line "Syllabus for Mid-Semester Test (Closed Book): Topics in Contact session: 1 to 8"]. There are 7 sections of the course. If one section completes more topics in its 8 lectures, what will the exam cover? Is the syllabus fixed at sessions 1 to 8, or does it differ by section, depending on what a teacher covers?

[A] [00:41:37] It is fixed and will never deviate: whatever is written in the handout is final. The syllabus is the topics of sessions 1 to 8, and if a section has also covered a ninth lecture, that ninth lecture is not added. The numbers are fixed.

[Q] [00:42:00] The student follows up: people in other sections say they have already completed two lectures, while this section is still on the first. Could other sections cover more of the syllabus, or this one less?

[A] [00:42:15] No. Every instructor has to cover the 8 lectures before the mid-semester exam. That is why one buffer session is given: the 8th session is called a review, but if the syllabus has not been covered (for example because many questions delayed the class), the instructor can use the 8th session to finish it. The same holds for the 16th session.

### Request to start the lecture

[Q] [00:42:57] Two students point out that an hour [heard: "one hour"; it is about 43 minutes into the recording] has gone and ask the instructor to start the session.

[A] [00:43:00] The instructor says he delayed the class on purpose, because more people still have to join this week. He agrees to start, and adds that the first class covers very simple concepts, so there is no need to worry: all the classes will be covered in time. [on screen: from 00:43:04 a file window, from which he opens the session 1 slide deck.]

### Earlier quizzes, recordings and sections

[Q] [00:43:39] A student says they submitted a quiz and an assignment yesterday, and asks whether those are included in this handout, which lists quiz 1 and 2.

[A] [00:43:51] No. The quizzes for this course have not been given yet; the course starts with today's class, so what was submitted has nothing to do with it.

[Q] [00:43:59] The student asks whether all recordings will be available if a class is missed.

[A] [00:44:06] Yes. Each session is recorded and will be available.

[Q] [00:44:14] The student notes that several professors hold classes at the same time, and asks whether it is enough to join one of them.

[A] [00:44:21] Yes, a student can join any section of their choice.

[Q] [00:44:26] The student asks whether all sections cover the same material, since Taxila lists a different person for section 1, section 2 and so on.

[A] [00:44:28] The same material, more or less. A section may get delayed, for example by questions, but by the 8th lecture every section will have covered all 8 lectures' topics, before the mid-semester exam.

### Course overview and the topics of session 1

[00:44:59] [slide 1] The instructor recalls what was already seen: the overview of the course with its 6 modules, the textbooks, and the evaluation components (2 quizzes, 2 assignments, the mid-semester exam and the comprehensive exam). The slide lists the modules: Module 1, Basic Probability and Statistics; Module 2, Conditional Probability and Bayes' theorem; Module 3, Probability Distributions; Module 4, Hypothesis Testing; Module 5, Prediction and Forecasting; Module 6, Prediction and Forecasting, Gaussian Mixture model and Expectation Maximization.

[slide 2] He then shows the topics for each session. In this first session [heard: "12 first session"] the class studies measures of central tendency and measures of variability. The slide gives contact session 1 (CS-1) as: measures of central tendency and measures of variability; data, symmetric and asymmetric; outlier detection; the 5 point summary; references T1 and T2.

### What statistics is

[00:45:16] [slide 3, from 00:45:44] Statistics is a branch of applied mathematics. It is the backbone of data science, AI and ML, and all information technologies.

[00:45:59] [slide 4] Statistics can be defined as the science [heard: "signs"] that is employed to:

1. collect the data;
2. present and organise the data in a systematic manner;
3. analyse the data;
4. infer about the data;
5. finally, and this is the important step, take decisions from the data.

So statistics is a data-driven decision making science. The slide words it as "Statistics is a Data(Information) driven decision making Science."

### Types of data: categorical and numerical

[00:47:05] [slide 5] The instructor classifies data into 2 categories: **categorical** and **numerical**. Categorical means qualitative; numerical means quantitative. Qualitative data concerns a quality: rank, marital status [heard: "Marsh, Marshals test status"], political party, eye colour. The slide adds that these are defined categories. Numerical data means numbers associated with the data.

[Instructor asks] [00:47:41] He asks for an example of numerical data.

[Class] [00:47:49] Students answer: age; height and weight [heard: "Eight and way"]; phone numbers. [unclear: one reply, captioned "Chandri".] The instructor confirms age, and adds weight and height as numerical.

[Note for the writer: a phone number is written in digits but is not numerical data: it is a label, and adding or averaging phone numbers means nothing. It is categorical (nominal). The instructor did not take up this answer.]

[00:47:57] Numerical data has 2 types, **discrete** and **continuous**. Discrete means values such as 1, 2, 3, 4: not any real number, and no fractions in between. Continuous means values such as 4.5. He takes age: one does not say a child is 2.5 years old, but 2 years, 3 years, 22 years, so he calls age discrete. Weight is continuous: 4.5 kg, 4.56 kg.

[Note for the writer: calling age discrete matches how age is usually reported, in completed years. Age as a measured quantity (time since birth) is continuous, and slide 6 later lists age with weight and salary as ratio data. The post should say which view it takes and why.]

[00:48:58] Summing up: data is categorical or numerical. Categorical is qualitative (eye colour, political party). Numerical is discrete or continuous. Discrete examples on the slide are the number of children and defects per hour, counted items. Continuous examples are weight, voltage and temperature [heard: "zero continuous", meaning "are continuous"]; the slide lists weight and voltage as measured characteristics.

### Is text data?

[Q] [00:49:21] [slide 6 briefly, then slide 5 from 00:49:26] A student asks whether text data can be classified, and into which category. A meeting transcript or a course handout is a big text, and also a form of data. Does it fall under any of these?

[A] [00:49:51] The instructor says the handout is data of course, but the data meant here is usually given in table form. In machine learning, data comes as tables with features (a first feature, a second feature), and dimensions come into the picture. The handout text gives information, but it is not the data meant here.

[Q] [00:50:40] Another student suggests that data here is not a textbook or a picture: it is any recording of something that is measured.

[A] [00:50:47] The instructor agrees: that is what he was trying to say.

[Q] [00:50:54] A third student suggests the handout is better called information, because it is processed data.

[A] [00:50:59] The instructor agrees: information, exactly.

### Levels of data measurement

[00:50:59] [slide 6] There are four levels of measurement: nominal, ordinal, interval [heard: "interview"] and ratio. The slide marks nominal as the lowest level and ratio as the highest.

- **Nominal.** A nominal scale [heard: "skills"] classifies data into distinct categories in which no ranking is implied. Examples: gender, marital status, voting for different parties. None of these has a ranking.
- **Ordinal.** An ordinal scale classifies data into distinct categories in which a ranking is implied. Examples: product satisfaction (satisfied, neutral, unsatisfied [heard: "satisfied"]); faculty rank (professor, associate professor, and so on; the slide gives assistant professor as the third); [00:52:01] students' grades, A, B, C, D. The slide also has F among the grades, and medals won (gold, silver, bronze).
- **Interval.** An interval scale is an ordered scale in which the difference between measurements is a meaningful quantity, but the measurements do not have a true zero point [heard: "20 point"]. Example: temperature in Fahrenheit and Celsius. The slide gives a second example he does not read out: months of the year, since no month is called zero and January is not twice as much as June.
- **Ratio.** A ratio scale is also an ordered scale in which the difference between measurements is a meaningful quantity, and the measurements do have a true zero point. Examples: weight, age, salary.

### Interval or ratio: what zero means

[Instructor asks] [00:52:01] He asks the class to read the definitions carefully and say why temperature comes under interval, and weight, age and salary under ratio.

[Q] [00:53:15] A student says they do not understand the two terms, interval scale and ratio scale, and asks for them to be clarified once again.

[Class] [00:53:32] Another student answers: temperature is interval because zero temperature still means something, whereas in a ratio scale zero age would mean nothing is there, and zero salary means no salary.

[00:53:45] The instructor picks out the student's words "nothing is there" as the key. Something at zero degrees Celsius [heard: "centigrade", the older name for Celsius] still exists; zero degrees does not mean there is no temperature.

[Instructor asks] [00:53:53] He asks what zero kg of sugar means.

[Class] [00:54:06] Students answer: no sugar. The instructor adds that zero salary means no salary at all.

[00:54:12] So in a ratio scale the zero point has a true meaning; in an interval scale it does not. Zero degrees Celsius or zero degrees Fahrenheit can of course be defined, but that zero has no true meaning, which is why temperature is called interval. Both interval and ratio values can be drawn on a line, from minus infinity to plus infinity, and any number represents a value on it. The only difference between interval and ratio is the meaning of the zero point.

[Note for the writer: the line from minus infinity to plus infinity fits interval data (temperatures can be negative). Ratio quantities such as weight, age and salary start at their true zero and do not go below it, so their part of the line starts at 0. One consequence worth stating: ratios make sense only on a ratio scale. 20 kg is twice 10 kg, but 20 degrees Celsius is not twice as hot as 10 degrees Celsius; in Fahrenheit the same two temperatures are 68 and 50 degrees, and 68 is not twice 50.]

[00:55:11] The student who asked says it is clear.

### Types of variable: the tree

[00:55:15] [slide 7] The instructor says the same thing is shown in the tree diagram of types of variable. There are 2 types, categorical and numerical, that is, qualitative and quantitative. Qualitative has 2 types: nominal, where there is no ranking, and ordinal, where there is a ranking. Quantitative is discrete or continuous. Discrete values are 1, 2, 3, 4 and so on: they can be counted, and he says they will be finite. Continuous values cannot be counted: they lie on the real line, any number on that line, such as 4.5 or 4.6. Below these, the tree divides into 2 categories, interval and ratio. This gives the complete picture of the types of variable.

The slide's boxes read: qualitative (categorical) expresses a qualitative attribute such as hair colour, eye colour, religion; quantitative (numerical) is measured in terms of numbers, such as height, weight, number of people. Nominal: no ordering is possible (hair colour, eye colour, religion). Ordinal: ordering is possible (health, with values such as poor, reasonable, good, excellent). Discrete: countable, with a finite number of possibilities (number of people). Continuous: not countable, with an infinite number of possibilities (height). Interval: the ratio of values has no meaning and there is no inherently defined zero (temperature). Ratio: the ratio of values has meaning and there is an inherently defined zero value (length). On the slide, interval and ratio hang below the continuous box.

[Note for the writer: "finite" on the slide is loose. A discrete variable has values that can be listed and counted one by one, but the list need not end: defects per hour can be 0, 1, 2, 3, ... with no fixed upper limit. Also, the tree puts interval and ratio only under continuous, while counted data such as the number of children has a true zero and is ratio data too.]

The part ends after the instructor's walk through slide 7; part 4 begins at 00:56:16 with the example on slide 8.

## Part 4 of 6 (00:56:16 to 01:16:51)

This part finishes the table of variable types (slide 8), with a student question on where a roll number belongs, and then starts the measures of central tendency. The instructor defines a measure of central tendency (slide 9) and the mean (slide 10), and works two examples: the mean of ten ungrouped values (slide 11) and the mean of a frequency distribution of children watching TV (slide 12). Many student questions follow on the frequency example: what the result is called, its unit, and why the sum is divided by 332. He then goes through the properties of the mean (slide 13), shows that deviations from the mean sum to zero, and links this to centering and normalising data in machine learning. Last comes the mode (slides 14 and 15): its definition, the server failures example, why the mode suits it better than the mean, and the start of an example of a data set with two modes. Slide 7 and slide 9 flash up briefly between 00:57:26 and 00:58:16 while slide 8 is being discussed.

### Types of variable: the example table

[00:56:16] [slide 8] The instructor asks the class to cover the right-hand column of the table and say the type of each variable themselves.

[Instructor asks] Types of vehicle owned (two wheeler, four wheeler): which category? He answers that it is categorical and nominal. There is no ranking: nobody generally says that someone who owns a two wheeler is lower than someone who owns a four wheeler. If such a ranking were made, the variable would become ordinal.

[Instructor asks] Product satisfaction (unsatisfied, neutral, fairly satisfied, satisfied): categorical, of course, but nominal or ordinal?

[Class] [00:57:13] A student answers that it is ordinal, because there is a ranking. [00:57:14] The instructor agrees: ordinal, because a ranking is there.

[00:57:18] To how many magazines do you currently subscribe [heard: "described"]? 0, 1, 2, 3, 4. These values are countable and have a finite number of possibilities, so the variable is numerical and discrete.

How tall are you, in inches? This is continuous, ratio. The reason: zero inches tall would mean the person is not there, so zero has a true meaning. Weight (in kilograms) is the same: zero weight means the thing is not there. So both are ratio [heard: "both are phase shift"]. Temperature (in degrees Celsius or Fahrenheit), as already seen, is interval. That completes the data types.

[Q] [00:58:14] A student asks where a roll number belongs.
[A] The instructor says a roll number is discrete: 1, 2, 3, 4, 5, 6 and so on up to 100. But he adds a point about practice: a roll number will appear in a data set (first record, second record, third record), yet it is not taken into consideration as part of the data. It is used only to identify a record, and it is not used as a feature. The student agrees.

### Measures of central tendency

[00:59:14] [slide 9] A measure of central tendency gives a very convenient way of representing a data set with a single number that describes the significance of the whole data set. [The slide adds: "representing (reducing/summarizing)", and that it is also defined as a single value used to describe the "center" of the data.]

The first one that comes to mind is the mean, that is, the average: it is a single number and it describes the significance of the whole data set, so it fits the definition. [01:00:15] To get it, add all the numbers and divide by how many there are. The three measures of central tendency, to be defined one by one, are the mean, the median and the mode. Each gives a single number that represents the significance of the whole data.

### The mean: two formulas

[01:00:15] [slide 10 from 01:00:46] The most commonly used measure is the average or mean: sum all the data values and divide by the total number of values, $n$. [The slide calls it the "arithmetic average", the most commonly used measure of the center of data, numbers that describe what is average or typical of the distribution.]

There are two cases. In the first, the data are simply given as a list, and the sample mean is

$$\bar{Y} = \frac{\sum Y}{n}.$$

[01:01:19] In the second, the data are given with frequencies: this value occurs so many times. Then each value is multiplied by its frequency, the products are added, and the sum is divided by $N$, the total of the frequencies:

$$\bar{Y} = \frac{\sum fY}{N},$$

where $fY$ is a score multiplied by its frequency. He says the examples will make these simple ideas clear.

### Example 1: mean of ungrouped data

[01:01:40] [slide 11] The time to get ready is the time, rounded to the nearest minute, from getting out of bed to leaving home. It is recorded for 10 consecutive work days:

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Time (min) | 39 | 29 | 43 | 52 | 39 | 44 | 40 | 31 | 44 | 35 |

[Instructor asks] How do you compute the average of these 10 numbers?

[Class] [01:02:17] Students answer: sum the numbers and divide by the total number.

[01:02:18] [slide 12 on screen from 01:02:48] The instructor sums them, $39 + 29 + 43 + \dots = 396$, and divides by the number of values, 10:

$$\bar{X} = \frac{\text{Sum of the values}}{\text{Number of values}} = \frac{\sum_{i=1}^{n} X_i}{n} = \frac{39 + 29 + 43 + 52 + 39 + 44 + 40 + 31 + 44 + 35}{10} = \frac{396}{10} = 39.6.$$

[Note for the writer: checked. $39 + 29 = 68$, $+ 43 = 111$, $+ 52 = 163$, $+ 39 = 202$, $+ 44 = 246$, $+ 40 = 286$, $+ 31 = 317$, $+ 44 = 361$, $+ 35 = 396$; $396 / 10 = 39.6$. The captions also have him saying "339.6" just before "396 by 10, therefore 39.6"; that is a stumble, the answer is 39.6.] He says this is a very simple case, which is why the slide gives only one example.

### Example 2: mean of a frequency distribution

[01:02:32] [slide 12] The data are hours spent watching TV by a group of children (the slide title: data of children watching TV in Bengaluru). 104 children watch 1 hour, 130 watch 2 hours and 98 watch 3 hours. The number of children for each value is the frequency. [The slide also shows a bar chart of frequency against hours per day watching TV, with bars at about 104, 130 and 98.]

The total hours watched is not $104 + 130 + 98$: 104 children watched 1 hour each, 130 watched 2 hours each, 98 watched 3 hours each. So each number of hours is multiplied by its frequency, and the products are added. [01:03:34] This is the column $fY$ in the formula $\sum fY / N$:

| Hours spent watching TV ($Y$) | Frequency ($f$) | $fY$ |
| --- | --- | --- |
| 1 | 104 | 104 |
| 2 | 130 | 260 |
| 3 | 98 | 294 |
| Total | 332 | 658 |

$104 \times 1 = 104$, $130 \times 2 = 260$, $98 \times 3 = 294$, and the total is 658.

The total number of children is $104 + 130 + 98 = 332$. [01:04:35] The sum is divided by the total of the frequencies, because each value was counted that many times. It should not be divided just by [unclear: 3, the number of rows, or $1 + 2 + 3 = 6$]; it should be divided by 332:

$$\bar{Y} = \frac{\sum fY}{N} = \frac{658}{332} = 1.98.$$

[Note for the writer: checked. $104 + 260 + 294 = 658$, $104 + 130 + 98 = 332$, and $658 / 332 = 1.9819\ldots$, which rounds to 1.98 hours.]

[Q] [01:05:04] A student asks what this value is called [the captions have the student saying "1.58"; the value on the slide is 1.98].
[A] The instructor says 1.98 is the average, or mean.

[Q] [01:05:27] A student asks what the unit of this mean is, and another asks whether it is hours spent watching or something else.
[A] The instructor says yes, exactly: it is hours, 1.98 hours.

[Q] [01:05:38] A student asks why the hours spent watching TV are not simply added; the student did not understand why that is not done.
[A] The instructor explains that the $fY$ column is the total hours of watching, and the frequency column says how many times each value occurs: the value 1 occurs 104 times, 2 occurs 130 times, 3 occurs 98 times. [01:06:08] In the first example each value occurs only once, so the count is $1 + 1 + \dots + 1 = 10$ and the sum is divided by 10. Here a value does not occur only once or twice: 1 occurs 104 times, 2 occurs 130 times, 3 occurs 98 times. So the total number of values is 332, and that is what the sum is divided by. The student thanks him.

[Q] [01:06:55] A student asks whether this means that, on average, the 332 children watched 1.5 hours.
[A] The instructor corrects the figure: 1.98 hours, exactly. [Note for the writer: the reading is that each of the 332 children watched 1.98 hours of TV on average; the total over all children is 658 hours.]

[Q] [01:07:12] A student asks whether a mean has units.
[A] The instructor says the mean takes the same unit as the data: here 1.98 hours. If the data were weights, the mean would carry the unit of weight. Yes, a unit can be attached to it. [01:07:37] The student checks that there is no standard unit and that it comes from the data. The instructor agrees: it depends on the data.

[Q] [01:07:44] The same student asks him to go back to the earlier slides, and points at the first example: what about this one? [slide 11 from 01:07:52; slide 13 had flashed up at 01:07:38]
[A] [01:08:07] The instructor explains that the first example is the same formula. There, instead of frequencies like 104, 130 and 98, each value occurs only one time, so each value is multiplied by 1 ($39 \times 1$, $29 \times 1$, $43 \times 1$, and so on) and the count is $1 + 1 + \dots + 1 = 10$. In the TV example one hour occurs 104 times, because 104 children watched one hour. [01:08:49] The student says that clarifies it.

### Properties of the mean

[01:08:51] [slide 13 from 01:08:48] The instructor says the class can see for itself that the mean is a central tendency, because every score contributes to its value.

[01:09:17] The properties on the slide:

1. The mean is the most stable among the measures of central tendency, because every score contributes to its value.
2. Its disadvantage: it may easily be affected by extreme scores. His example: in a course, suppose one student gets 99 and the next mark is 70. Because of the 99 the mean goes up, and it is then not a correct measurement of the class. Extreme scores will definitely affect the mean.
3. The sum of each score's distance from the mean is zero.
4. It may not be an actual score in the distribution. [Note for the writer: the slide states this, and the instructor reads it only briefly at 01:12:00. Example 1 shows it: the mean is 39.6 minutes, and no day took 39.6 minutes. In example 2, 1.98 hours is not one of the values 1, 2, 3.]
5. It is very easy to compute, as the examples show.

### Deviations from the mean sum to zero

[01:10:23] [slide 11 from 01:10:24] The instructor shows property 3 on the first example, where the mean is 39.6. Subtract the mean from each value: 39 and 39.6 differ by 0.6; then 29 minus 39.6; then 43, 52 and so on. Add up all these differences and the result is zero.

[Class] [01:10:53] A student says: zero.

[01:10:56] He tells the class to check it at home: subtract 39.6 from each data value, take the sum, and the result is 0.

[Note for the writer: checked. The deviations $x_i - \bar{x}$ are $39 - 39.6 = -0.6$, $29 - 39.6 = -10.6$, $43 - 39.6 = 3.4$, $52 - 39.6 = 12.4$, $39 - 39.6 = -0.6$, $44 - 39.6 = 4.4$, $40 - 39.6 = 0.4$, $31 - 39.6 = -8.6$, $44 - 39.6 = 4.4$, $35 - 39.6 = -4.6$. The positive ones add to $3.4 + 12.4 + 4.4 + 0.4 + 4.4 = 25$, the negative ones to $-(0.6 + 10.6 + 0.6 + 8.6 + 4.6) = -25$, so the sum is 0. He says "0.6" for the first one, subtracting 39 from 39.6; with the sign the deviation is $-0.6$, and the signs are what make the sum zero. In general $\sum_{i=1}^{n} (x_i - \bar{x}) = \sum x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0$.]

### Centering and normalising data in machine learning

[01:10:56] He wants to stress this property because of a step used on data. [Instructor asks] Have you heard of centering data?

[Class] [01:11:28] Students say no.

[01:11:28] [slide 13 from 01:11:06] In machine learning, when raw data arrive, they are first preprocessed. The general steps are to remove the outliers and to normalise the data. [Instructor asks] Have you heard of normalising your data? [Class] [01:11:53] Several students say yes.

[01:11:54] The first step is to subtract the mean from the data. This is called **centering the data**: subtracting the mean from each data value. After centering, the resulting numbers sum to zero. Normalisation goes one step further: first center the data, then divide each number by the standard deviation. Standard deviation has not been introduced yet [it comes later in the course]. Data treated this way is normalised data. He calls this a very simple but very important point.

[01:12:00] Back on the properties: the mean may not be an actual score in the distribution. Because of extreme scores it will be affected, which is very easy to see. [01:13:01] But a big advantage is that it is very easy to compute, as the examples show.

### When to use the mean

[01:13:01] [slide 13] The mean is the measure to use when there are no outliers. He says outliers and extreme values will be defined very soon. [The slide's full list: the data are quantitative with no extreme or outlier observations; it can be applied to the interval and ratio levels of measurement; sampling stability is desired; other measures are to be computed, such as standard deviation, coefficient of variation and skewness. He reads only the first point aloud.]

### The mode

[01:13:01] [slide 14 from 01:13:30] The next measure of central tendency is the mode: the category or score with the largest frequency in the distribution. He warns against a confusion: the mode is about the largest frequency, the value that occurs most often. It is not the largest data value. [The slide adds "(or percentage)" after frequency, and that the mode can be calculated for variables at the nominal, ordinal or interval-ratio levels of measurement.]

[01:14:07] Example: a systems manager in charge of a company's network keeps track of the number of server failures that occur in a day. Compute the mode of the following data, the number of server failures in a day for the past two weeks:

$$1,\ 3,\ 0,\ 3,\ 26,\ 2,\ 7,\ 4,\ 2,\ 3,\ 3,\ 6,\ 3$$

[Instructor asks] What is the mode of this data?

[Class] [01:14:47] One student says 26; [01:14:51] another says 3.

[01:14:52] The instructor says 3 is the mode, because 3 occurs five times (he counts 1, 2, 3, 4, 5). [01:15:00] A student also says five times. The slide's conclusion: because 3 appears five times, more than any other value, the mode is 3, and the systems manager can say that the most common occurrence is three server failures in a day.

[Note for the writer: checked. The value 3 appears at positions 2, 4, 10, 11 and 13, so five times; 2 appears twice; 0, 1, 4, 6, 7 and 26 once each. The slide lists 13 values for "the past two weeks", which would be 14 days; the slide is quoted as shown. For comparison with the mean: the values sum to 63, so the mean is $63 / 13 \approx 4.85$; without the 26 the remaining 12 values sum to 37 and the mean is $37 / 12 \approx 3.08$. The one large value pulls the mean up by almost two failures a day, which is the instructor's point below.]

[01:15:02] [Instructor asks] Why is the mode the right measurement for this systems manager? Why does he use the mode instead of the mean?

[Class] [01:15:25] A student says there is an outlier in the data.

[01:15:31] The instructor says that is exactly the right first observation: there is an outlier, 26 is a very big number, so the mean is not the appropriate measurement here. What the manager is interested in is what is most often repeated: how many server failures happen most often. That is why the mode is appropriate.

### Properties of the mode

[01:15:31] [slide 15 from 01:15:52] The mode can be used when the data are qualitative as well as quantitative. It may not be unique. [The slide also says that it is not affected by extreme values, and that the mode is used when the data set is measured on a nominal scale, and when a decision is desirably taken on the basis of the most frequent occurrences. These points are not read aloud in this part.]

[Q] [01:16:05] A student asks what happens if no value in the data is repeated.
[A] [01:16:10] [slide 14 from 01:16:18] The instructor says the second property (the mode may not be unique) answers this. If no value is repeated, then by the definition any value can be picked as the mode, blindly; though in that case the mode may not be the right measure. [01:16:42] To show that the mode need not be unique, he starts changing the example: here 3 occurs five times, so he will make 1 also occur five times, and he will remove the 26. [on screen: the slide 14 data are unchanged; he describes the change aloud only.]

[01:16:51] The part ends here, in the middle of this example; it continues in part 5 with the changed data, which then has two modes.

## Part 5 of 6 (01:16:57 to 01:34:30)

This part finishes the mode and covers the median, then starts on how data are distributed. It opens in the middle of the server-failures example for the mode (slide 14), where the instructor shows that the mode need not be unique, and answers several questions on how to read two modes and why the mean is a poor choice for that data. He reads the mode's properties and when to use it (slide 15), then the median: its definition and its two rules for odd and even counts (slide 16), two worked examples (slide 17), and its properties and uses (slide 18). Students ask about the $(n+1)/2$ position formula, why the median ignores extreme values, and for real examples of mean, mode and median. He then explains symmetric, positively skewed and negatively skewed distributions and how to tell them apart by comparing mean, median and mode (slide 19). The part ends while he answers a question about skew in the server-failures example (back on slide 14).

### The mode need not be unique

[01:16:57] [slide 14] The instructor is working on the server-failures data on the slide: the number of server failures in a day, as recorded by a systems manager, with the values

$$1,\ 3,\ 0,\ 3,\ 26,\ 2,\ 7,\ 4,\ 2,\ 3,\ 3,\ 6,\ 3.$$

The slide says 3 appears five times, more than any other value, so the mode is 3, and the most common occurrence is three server failures in a day. Just before this part he had said he would remove the 26 and suppose that 1 also occurs five times [on screen: no writing; the slide is unchanged, the change to the data is only spoken]. With 1 put in five times as well, he asks how many modes there are, and answers: two. That is why the slide says the mode is not unique. The mean, the average, is unique: a data set has only one mean. The mode need not be. In the extreme case, if there are 10 data values, all 10 may be modes.

[Note for the writer: the slide says the data cover "the past two weeks", but it lists 13 values, not 14. With the data as listed, 3 appears at positions 2, 4, 10, 11 and 13, five times, and no other value appears more than twice (2 appears twice), so the mode is 3. On "all 10 may be modes": this follows if every value has the same frequency, for example 10 different values each appearing once. Some textbooks instead say such a data set has no mode. The end of part 4 has the related question of what happens when no value repeats; the instructor said there that, following the definition blindly, any value can be picked.]

[Q] [01:17:36] A student asks how to read the example if, say, 3 is repeated five times and 1 is repeated ten times: would 1 have "mode 10" and 3 "mode 5"? He corrects himself before the answer.
[A] [01:17:52] The instructor says no: then there is only one mode (the value that occurs most often, here 1).

[Q] [01:17:53] The student rephrases: if 1 is repeated five times and 3 is repeated five times, how should the data be interpreted?
[A] [01:18:06] The instructor says it is simple: the mode reads as the number of failures that occurs most often. With one mode, three failures in a day is what mostly occurs. With 1 and 3 both at the same, highest frequency, both are the numbers of failures that occur most often, and that is all it says. It comes straight from the definition: the mode is the data value that occurs most often.

[Q] [01:18:57] The student follows up: from this, nothing can be concluded, can it? If someone asks whether a day typically has one server failure or three, the data with two modes cannot say which.
[A] [01:19:18] The instructor agrees, but says the mode is still better than the mean here, because of the outlier.

[Q] [01:19:30] A student asks why the mean cannot be used for this example [heard: "mail"]. Another student answers that it is because of the value 26.
[A] [01:19:46] The instructor agrees: 26 is a very large number. Outliers will be defined properly later in the course; they are not defined yet. But the feeling is clear: there are 13 values, and apart from 26 the largest is 7; nothing lies between 7 and 26. So 26 is unusual, an outlier. It may have several causes on that particular day, such as a power failure. Such events are rare, and this is what is called noise.

[Note for the writer: the sum of the 13 values is $1+3+0+3+26+2+7+4+2+3+3+6+3 = 63$, so the mean is $63/13 \approx 4.85$ failures a day, larger than every value except 6, 7 and 26. Without the 26 the sum is 37 over 12 values, a mean of about $3.08$, close to the mode of 3. This shows how much one extreme value pulls the mean, which is the instructor's point.]

### Properties of the mode and when to use it

[01:19:49] [slide 14, then slide 15 from 01:20:32] Going on with the properties of the mode, the instructor says the important one is that it is not affected by extreme values. It may not be unique, as already shown. The slide also lists that it can be used when the data are qualitative as well as quantitative.

[01:20:52] [slide 15] When to use the mode: when the data set is measured on a nominal scale, and when a decision is best taken on the basis of the most frequent occurrence.

### The median: definition and the two rules

[01:21:16] [slide 16] The last measure of central tendency is the median. First write all the numbers in ascending order. The slide defines the median as the score that divides the distribution into two equal parts, so that half the cases are above it and half below it, and it is computed by one of two rules:

- Rule 1: if there is an odd number of values, the median is the middle-ranked value, the middle one.
- Rule 2: if there is an even number of values, there is no single middle one, so the median is the average of the two middle-ranked values.

### Median examples: an odd count and an even count

[01:21:54] [slide 17 from 01:22:08] Example 1: the three-year annualised returns of seven small-cap [heard: "small cup"] growth funds with low risk, already ranked from smallest to largest:

$$19.0,\ 20.8,\ 22.3,\ 22.4,\ 24.9,\ 26.0,\ 29.9.$$

The instructor counts the values: there are 7, an odd number, so Rule 1 applies and the median is the middle-ranked value. Three values lie on one side, three on the other, and the 4th one is 22.4. The median is the value in the 4th position, 22.4.

[01:22:59] [slide 17] Example 2, where the count is even: the time taken to reach the office from home, in minutes, arranged from lowest to highest:

$$29,\ 31,\ 35,\ 39,\ 39,\ 40,\ 43,\ 44,\ 44,\ 52.$$

He counts 10 observations. So the two middle values, in the 5th and 6th positions, are 39 and 40 [heard: "139 and 40"], and the median is their average:

$$\text{median} = \frac{39 + 40}{2} = 39.5.$$

[Note for the writer: both checked. In example 1, with $n = 7$, the middle position is $(7+1)/2 = 4$, and the 4th value is 22.4. In example 2, with $n = 10$, the 5th value is 39 and the 6th is 40, and $(39+40)/2 = 79/2 = 39.5$.]

### Properties and uses of the median

[01:23:56] [slide 18] So the median is the middle positional score, or the average of the middle scores, in a distribution. 50% of the values lie below the median and 50% above it. The median is never affected by extreme values [heard: "obedient"]: here too it is not affected by them. Uses: although it can be used for all measurement scales, it is most useful for the ordinal scale, and it is the best measure where the influence of extreme observations, outliers, is not wanted. With that, the instructor says, the three measures (mean, mode and median) and how to compute them are done, and he moves on [slide 17, then a brief look ahead to slide 19 at 01:24:48].

The slide also says the median is known as the middle score or the 50th percentile, or middle quartile; the instructor does not read this line out here, but says below that he will return to the median when he covers quartiles. [Note for the writer: "middle quartile" means the second quartile, $Q_2$, the value with half the data below it.]

[Q] [01:24:50] [slide 19, then slide 17 from 01:25:12] A student asks whether the median is the value at position $(n+1)/2$, where $n$ is the number of values.
[A] [01:25:03] [slide 16 from 01:25:28] The instructor says yes, exactly: that is the general formula. He gave the two rules directly as the definition, but the student's formula covers both rules at once: for an odd number of values it gives the middle-ranked value, and otherwise the average of the two middle-ranked values. He will come back to this formula, and to the median, when he computes quartiles.

[Note for the writer: for $n$ values sorted in ascending order, the median sits at position $\frac{n+1}{2}$. If $n$ is odd this is a whole number: for $n = 7$ it is 4. If $n$ is even it is a half: for $n = 10$ it is 5.5, which means halfway between the 5th and 6th values, that is their average. That is how one formula covers both rules.]

[Q] [01:26:07] [slide 18] A student asks whether the median is never affected by extreme observations [heard: "medium"] because the data are sorted in ascending order.
[A] [01:26:19] The instructor says yes, exactly: once sorted, the extreme value goes to the end.

[Note for the writer: to make this precise, the median depends only on the value (or two values) in the middle position. An extreme value sits at one end of the sorted list, so making it larger or smaller does not change which value is in the middle. In the server-failures data, sorted, the list is $0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26$; the median is the 7th value, 3, and it stays 3 whether the last value is 26 or 8.]

### Real examples of mean, mode and median

[Q] [01:26:30] [slide 16 from 01:26:50] A student asks for practical, real-world examples of where the mean, mode [heard: "mood"] and median are used.
[A] [01:27:01] The instructor says the server failures are one good example for the mode. Another: the time spent waiting for a bus, recorded each day for 30 days. One option is to take the average. But some day the bus may break down and the waiting time that day may be 3 hours. In this example the mean cannot be used, because extreme values may be present.

[Instructor asks] [01:27:57] Which measure is best here, for waiting times measured over 30 days?
[Class] [01:28:07] The student replies that if the bus broke down one day, that is an extreme case, so the mode should be used. The instructor agrees: the mode is the best one here.

[01:28:19] On the median, the instructor says it is meant for something else, and he will come to it very soon: the median tells how many data values lie above it and how many below it, and that is all it measures. So, of these, one can mainly use the mean or the mode. Once he defines quartiles, very soon, the meaning of the median and where it is used will be clear.

[Note for the writer: for waiting times, which are measured on a continuous scale, values rarely repeat exactly, so the mode is hard to use unless the times are grouped into ranges. The usual choice for data with an occasional extreme value is the median, which slide 18 calls the best measure when the influence of outliers is not wanted, and which the note on slide 19 calls the preferred measure for heavily skewed data. The instructor's answer here (mode, and the median as "for something else") does not match those slides; the writer may want to present the median as the robust choice and keep the mode for the most frequent category or count.]

### Data distribution: symmetric, positively skewed, negatively skewed

[01:28:59] [slide 19] How the data are distributed is very important, the instructor says. Everyone would like a symmetric distribution. He gives the example of marks: when an instructor grades a class and the marks come out with this shape, grading is easy. Most students are around the average, the 50% mark, some are very high, and there are no outliers or extreme values. This is a symmetric distribution, also called the normal distribution, a name the course will use later.

[Note for the writer: a normal distribution is symmetric, but not every symmetric distribution is normal. The instructor uses the two names loosely here; the normal distribution is defined later in the course.]

[01:29:59] [slide 19] In the symmetric case the mean, median and mode are all equal. The mode is at the peak, the value with the highest frequency. The mean is there too: adding all the values and dividing by their number gives that same central value. And the median is there, because there are equal numbers of values to its left and to its right. All three coincide, and that is a symmetric distribution [on screen: the middle curve on the slide, "Symmetrical Distribution", with mean, median and mode on one line through the peak].

[01:30:43] [slide 19] Then there are positively skewed and negatively skewed distributions. The instructor explains positive skew using the left-hand curve on the slide [on screen: "Positive Skew", a peak towards the left with a long tail to the right; the mode at the peak, then the median, then the mean further right]. He says the positive side is the right side, and that most of the data values are on that side: if a line is drawn at the mode, the peak, there are fewer values to its left and more to its right, and that is why it is called positively skewed. In this case the mode comes first, then the median, then the mean.

[Note for the writer: the shape is right, but the explanation of "positive" is the wrong way round. In a positively skewed distribution most values are bunched on the left, near the peak, and a few large values stretch out in a long tail to the right; the slide says that distributions with a right skew have long right tails. The skew is named after the side of the tail, not the side with more data. A line drawn at the mode does have more of the area to its right, because the long tail lies there, but the bulk of the data is near the peak on the left. The same applies to negative skew below: the long tail is on the left, and most values are bunched on the right, near the peak.]

[01:31:24] [slide 19] Given data, drawing the picture every time is not practical, so the criterion is to compare the three measures. For positive skew, he first says the mean is less than the median, then corrects himself: the mean is greater than the median, and the median is greater than the mode:

$$\text{positive skew:}\quad \text{mean} > \text{median} > \text{mode}.$$

[01:32:04] [slide 19] If all three are equal, the distribution is symmetric. If the mode is on the right [on screen: the right-hand curve, "Negative Skew", peak towards the right, long tail to the left], he says there are fewer values on that side and more on the negative side; the mode is at the right, then the median, then the mean, the order reversed. That is negative skew:

$$\text{negative skew:}\quad \text{mean} < \text{median} < \text{mode}.$$

He sums up: all equal means symmetric; mean greater than median greater than mode means positively skewed; mean less than median less than mode means negatively skewed.

$$\text{symmetric:}\quad \text{mean} = \text{median} = \text{mode}.$$

[01:33:06] [slide 19] So, given a data set, compute the mean, median and mode, compare them, and that tells whether the distribution is negatively skewed, positively skewed or symmetric.

[The slide also lists bimodal (two distinct modes) and multi-modal (more than two distinct modes), and a note that for moderately skewed data an empirical relationship is observed, $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$, with the mean applied for unskewed or moderately skewed data and the median preferred for heavily skewed data. The instructor has not read these out by the end of this part.]

[Q] [01:33:26] [slide 19, then slide 14 from 01:34:10] A student asks about the systems manager's server-failures example: if the data showed positive skew, or negative skew, which measure should the systems manager choose in each case? He asks for both cases to be explained in that context.
[A] [01:34:08] The instructor goes back to the server-failures slide and starts working through the example: the mode here is 3. The student says he only means a hypothetical example of what the data could be, and the instructor says he understands. He starts again: 3 is the mode, and then asks what the next value is (the median). [The answer continues in part 6.]

[Note for the writer: for the server-failures data as listed, sorted $0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26$: the mode is 3, the median (7th of 13 values) is 3, and the mean is $63/13 \approx 4.85$. So mean > median = mode, which leans to positive skew, caused by the outlier 26.]

[The part ends here, in the middle of the instructor's answer to this question.]

## Part 6 of 6 (01:34:38 to 01:55:33)

This last part of the lecture is mostly questions on skewed and symmetric distributions (slide 19), followed by the closing example of why a measure of central tendency is not enough (slides 20 and 21) and a pointer to measures of variability (slide 22). Students ask which measure to pick for skewed data, whether the order of mean, median and mode can change, whether these ideas apply to multimodal data, and how to read a skewed distribution of exam marks. The instructor uses exam marks to show how the shape of a distribution helps a decision, and a student gives a seven-value data set that breaks the rule that the median lies between the mean and the mode. The instructor tries and fails to connect his tablet to work it out. The part ends with the two groups of nine values that share a mean, median and mode of 5 but differ in spread, and the announcement that the next class covers outliers and measures of variability. Side talk in Hindi between students, and the goodbyes, are left out.

### Which measure to choose for skewed data

[01:34:38] [slide 14] The part starts as the instructor begins to ask what the median is in an example; a student cuts in to say they are asking something else.

[Q] [01:34:39] A student asks: suppose mean, median and mode have all been calculated, and there are two different data sets, one with a positive skew and one with a negative skew. How does one choose which measure to use in each case?

[A] [01:35:00] [slide 19 from 01:35:08] The instructor says the skew tells only how the data are distributed (he first says the nature of the data, then corrects himself to the distribution). The choice of measure has to be made from the scenario, that is, the nature of the data.

[Q] [01:35:29] Another student checks: for one scenario the data will be either positively or negatively skewed, never a combination of both?

[A] [01:35:36] The instructor says that the distribution alone does not decide it.

[Q] [01:35:56] The first student asks again: if the distribution of a data set is positively skewed, should one choose the median, the mean or the mode?

[A] [01:36:07] The instructor says the distribution alone cannot decide this. The distribution, for example a negative skew, gives an idea of how the data are spread out, and that is all. To choose between mode, mean and median one has to look at the nature of the data and the scenario, check for outliers and everything else, and then decide; the skew by itself does not settle it.

[Note for the writer: slide 19, on screen here, gives the usual guidance in its note: the mean is used for unskewed or moderately skewed data, and the median is preferred for heavily skewed data, because the median is not pulled by the long tail.]

### Can the order of mean, median and mode change?

[Q] [01:36:48] A student asks about the previous slide [slide 19; slide 20 flashes for a moment at 01:36:44]. For a negative skew the slide says mean < median < mode. Can there be a case where the mean is less than the mode and the mode less than the median?

[A] [01:37:08] The instructor says it does not happen, and the student can check: in that category the order on the slide will hold [unclear: "this will be the ad app, definitely"].

[Note for the writer: the order mean < median < mode for left skew, and mode < median < mean for right skew, is a rule of thumb for smooth, single-peaked, moderately skewed distributions. It is not a theorem: it can fail, especially for discrete data, data with several peaks, or data with a few extreme values. The data set a student gives at 01:45:38 below is one such case.]

### Do these ideas apply to multimodal distributions?

[Q] [01:37:18] A student asks whether these ideas are used for multimodal distributions as well.

[A] [01:37:29] The instructor says they can be used, then asks whether the student means multivariable data. The student explains that multimodal means a distribution with several peaks. The instructor answers that in that case one cannot talk about the data in that way all together: for each feature one has to calculate everything separately (mean, median, mode, whether it is positively skewed and so on). Putting it all together would be very confusing.

[Note for the writer: the answer is about data with several variables (features), not about a single variable with several peaks. Slide 19 defines bimodal as having two distinct modes and multimodal as having more than two. For one variable with several peaks, a single mean or median can fall in a valley between the peaks and describe almost no actual value, so the peaks (modes) are usually reported instead.]

### Skewed exam marks: what the shape tells a teacher

[Q] [01:38:09] A student asks [unclear: "For which distribution this model will come, sir? This by pounder will be optimal."]; it may be a question about when the mode is the best measure.

[A] [01:38:13] The instructor answers with an example he finds very useful in his own work: grading. When the marks of a class are collected, suppose their distribution is negatively skewed.

[Instructor asks] [01:38:13] What can be understood from that?

[Class] [01:38:38] One student says there is no negative marking, so how can marks be negative. The instructor says marks are only positive: the scale runs from 0 on one side to 100 on the other. Another student says many students got low marks. A third student says most of the students would have got low marks in a negative skew. The instructor says "very good".

[01:39:07] The instructor explains: negatively skewed means most of the students did not do well in the examination, which is why the average has fallen low, and the mode is higher. The teachers then analyse why: whether the question papers were tough, and what other reasons there are, and decide the grades accordingly. In the other scenario most of the students have done well and the marks are very high; he calls this a positive skew, where marks go beyond some level, and says it is then difficult to grade, because most students have done well, and again the reason has to be analysed.

[Note for the writer: the instructor has the two cases the wrong way round, and a student challenges this at 01:43:09 below. In a negatively skewed (left-skewed) set of marks the peak, the mode, is at the high end: most students scored high, and a few low scores form a long tail to the left that pulls the mean below the median. So most students scored above the mean. In a positively skewed (right-skewed) set of marks most students scored low and a few high scores pull the mean up. The class's answer "most students got low marks" fits a positive skew, not a negative one. The teaching point stands: the shape of the marks tells the teacher something about the paper and helps with grading.]

[01:40:09] He gives this example to show how the distribution of the data helps a person decide something, because statistics in the end is a science that leads to decisions. Similarly, when 50% of the students have done well and 50% have not, the distribution is symmetrical.

### Why a measure of central tendency is not enough

[01:40:09] [slide 20 from 01:40:48] So far there are three measures of central tendency: the mean, the median and the mode. The instructor puts up a data set of nine values. The first column, Sl. No. (serial number), only counts the values (first value, second value and so on) and is not important. The values, $X_1$, are

$$2,\ 8,\ 5,\ 3,\ 7,\ 8,\ 5,\ 2,\ 5,$$

with total 45.

[01:41:13] The mean is $\frac{45}{9} = 5$. For the median, the data are not in ascending order, so first put them in ascending order and then apply the formula: the median is the value in position $\frac{n+1}{2}$. That also turns out to be 5. The mode is the value occurring most often, and 5 occurs most [heard: "1235 is occurring most"; probably "1, 2, 3: 5 is occurring 3 times"], so the mode is also 5. The table on the slide reads: Group 1, mean 5, median 5, mode 5.

[Note for the writer: checked. $2+8+5+3+7+8+5+2+5 = 45$, mean $= 45/9 = 5$. Sorted: $2, 2, 3, 5, 5, 5, 7, 8, 8$; with $n = 9$ the median is in position $\frac{9+1}{2} = 5$, which is 5. The value 5 occurs three times, 2 and 8 twice each, 3 and 7 once, so the mode is 5.]

[01:41:53] [slide 21 from 01:42:02] He shows another data set, $X_2$ (Group 2):

$$1,\ 15,\ 5,\ 5,\ 6,\ 3,\ 5,\ 2,\ 3,$$

[heard: the values are read out as "1155567635" and later "115563523"; the slide shows the list above]. Its total is also 45, so the mean is 5. The median is also 5 if calculated properly, and the mode is also 5, because 5 occurs three times and the other values occur less often. The table on the slide reads: Group 2, mean 5, median 5, mode 5.

[Note for the writer: checked. $1+15+5+5+6+3+5+2+3 = 45$, mean $= 5$. Sorted: $1, 2, 3, 3, 5, 5, 5, 6, 15$; the fifth value is 5, so the median is 5. 5 occurs three times, 3 twice, the rest once, so the mode is 5.]

[01:42:34] [slides 20 and 21 alternate to 01:43:32] He asks the class to look at both data sets carefully: mean, median and mode are all the same, 5. He says he will put the two data sets together so they can be compared.

### A question on the skewed marks example

[Q] [01:43:09] [slide 19 from 01:43:32] A student goes back to the grades example. For the negatively skewed data the mode is on the right-most side, which means most of the students scored more than the average. So how can the instructor's reading be right?

[A] [01:43:30] The instructor first checks which curve is meant (the positive skew or the negative one), then explains the axes. The vertical axis is frequency: the number of students who got a particular mark. The horizontal axis is the marks. The mode is the mark that the most students got: for example a mode of 75 means 75 is the mark obtained by the most people, perhaps 34 students. On the negative-skew curve there are few students on one side and many on the other, which can be seen from where the area under the curve is bigger. He thinks the student was confused by reading the mode as a number of students, when the mode is the mark with the highest frequency. The student says the right-hand side is bigger; the instructor's reply does not take back his earlier reading of the grades example, and the student accepts the answer.

[Note for the writer: the student is right. See the note at 01:39:07: on a negative skew the large area, and the mode, are at the high marks, so most students scored above the mean.]

### A data set where the median is not between the mean and the mode

[Q] [01:45:03] [slide 20 flashes at 01:45:00; slide 19 from 01:45:06] A student asks about the statement on the skew slide that the median always lies between the mean and the mode, for any data set. The instructor confirms that the median will definitely lie between them. The student gives a counterexample: three zeros and then 85, 87, 88, 89, seven values in all. The mean comes out at about 50, the median is 85 and the mode is 0, so the median lies outside the mean and the mode.

[A] [01:45:56] The instructor repeats the data. The mode is zero. He first says the median will also be zero, equal to the mode, reading the data as six zeros [heard: "0000008889"], and that the mean will be larger, so this is a positive skew. The student repeats the data: three zeros and 85, 87, 88, 89. The instructor then counts: with 7 values the middle value, the 4th, is the median. He wants to work it out by hand and says he will open his tablet.

[01:47:48] Another student says this sequence comes under a positive skew, because the four large values dominate the three zeros [heard: "44 values"]. The instructor agrees that it must be a positive skew.

[01:48:17] [blank slide from 01:48:56] [on screen: a blank slide with the Windows "Project" display menu open (PC screen only, Duplicate, Extend, Second screen only) as the instructor tries to connect his tablet; it does not connect.] A student asks whether it is not a negative skew; the instructor says he will check. The tablet does not open [unclear: "85 G", "So it is 2.4 okay. That is why it is not opening."].

[Instructor asks] [01:49:55] He asks the class to quickly calculate the median and the rest for this example.

[Class] [01:50:10] [the course handout flashes on screen at 01:50:16 while he switches windows; slide 19 from 01:50:24] Students give the mean as 49.57, the median as 85 and the mode as 0. The instructor repeats: mean 49.57, median 85, mode 0.

[01:50:40] He agrees this violates the rule on the slide, perhaps because the mode falls on the far side. He explains that the rule is meant for data that do not have many outliers. In the student's seven values, three are extreme (the zeros) and the rest are far away [heard: "one is actually 50 something and another one is 85"], and that may be the reason. That type of data is not being considered here; generally the data follow the rule.

[Note for the writer: the class's mean is a slip. The sum is $0+0+0+85+87+88+89 = 349$, so the mean is $\frac{349}{7} \approx 49.86$, not 49.57. Sorted, the 4th of 7 values is 85, so the median is 85; the mode is 0. The order is mode $<$ mean $<$ median: $0 < 49.86 < 85$. On the skew question, the student who said "negative" is right and the instructor and the other student are not: the mean is below the median, and the long tail (the three zeros) is on the left, far below the cluster at 85 to 89. The sample skewness is negative: the cubed deviations from the mean are about $3 \times (-49.86)^3 \approx -371{,}800$ for the zeros against about $+210{,}100$ for the four large values. The example also shows the empirical relation on slide 19 failing: $3\,\text{Median} - 2\,\text{Mean} = 3(85) - 2(49.86) \approx 155.3$, nowhere near the mode of 0, which fits the slide's warning that the relation holds only for moderately skewed or unskewed data. The data are really two separate clusters, the instructor's point about outliers.]

[01:51:38] The student says they understood, and only wanted to clarify the statement because it sounded so absolute.

[Q] [01:51:48] Another student says that in a normal scenario, if a series starts with three days of continuous zeros and then big values, the zeros should be neglected or removed before taking an informed decision.

[A] [01:52:03] The instructor says yes, that is what is usually done: the outliers are removed. A student says the outlier concept is needed there. The instructor agrees, and says this class may not be able to cover outliers; the next class will start with them.

### Back to the two groups: spread

[01:52:15] [slide 20 from 01:51:48] To end, he returns to the two data sets. Both have mean, median and mode equal to 5, so as far as their nature goes they are symmetric distributions. Then why is a measure of central tendency not enough here? He reads the first data set again, 2, 8, 5, 3, 7, 8, 5, 2, 5, and the second, and asks what the difference between them is.

[01:53:16] [slides 21 and 20 alternate to 01:54:28] He offers to copy one table next to the other so they can be compared easily.

[Class] [01:53:22] Students say: extreme values are present in the other set; the data are skewed [heard: "Data screwed"]; the first one is more compact and the second one is slightly dispersed. The instructor says the class has answered it already, and that this is true.

[01:53:49] He cannot copy the table across, but says the class has already seen it. In the second data set 15 occurs; the other values are around 5, but 15 is one outlier, far from the mean. In the first data set the largest value is 8, a difference of 3 from the mean, whereas in the second one value is 10 away from the mean. That is why a measure of central tendency by itself is not enough.

[Note for the writer: checked. In Group 1 the values lie between 2 and 8, at most 3 from the mean of 5 on either side. In Group 2 the values lie between 1 and 15: 15 is $15 - 5 = 10$ above the mean, and 1 is 4 below it. The ranges are $8 - 2 = 6$ and $15 - 1 = 14$, a ready first measure of spread for the next class.]

### What comes next: measures of variability

[01:54:28] [slide 22] The next class studies measures of variability: how far the data deviate from the centre found by the measures of central tendency, that is, how far they deviate from the mean. These are called the standard deviation and the variance, and there are more besides: the range, the quartile deviation and others. Slide 22, titled "Do we need any other measure?", answers yes, measures of variability, dispersion or spread, and lists the range, the variance, the standard deviations and the quartile deviation. (The slide is shown in PowerPoint's editing view, not as a slideshow.)

[01:54:50] [the PowerPoint window is replaced from 01:55:08] The instructor ends the class there and thanks the students for their active participation. The goodbyes are left out. The recording, and this part, end at 01:55:33.

