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
