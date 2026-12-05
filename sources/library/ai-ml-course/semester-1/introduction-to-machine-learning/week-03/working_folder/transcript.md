# Transcript: Machine Learning, week 3 (lecturer B)

Lecture held 2026-11-14, 00:00:03 to 02:07:30. The first hour and a half finishes data pre-processing (the module 2 deck, begun in week 2); from 01:32 the lecture starts linear regression. Made readable from `../transcript.vtt` in six parts, each cleaned by its own agent, and joined in order. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess. People are not named. "M2 slide N" is the module 2 deck, typed out in `../../week-02/working_folder/slides.md`. "R slide N" is the regression deck, `../slides.pdf`, typed out in `slides.md` here.


---

## Part 1 of 6 (00:00:03 to 00:20:43)

Machine Learning, week 3, lecturer B, held 2026-11-14. This part finishes the data pre-processing material from the module 2 deck. The instructor recaps the data types from week 2 and works through the bank case study with the class, naming the type of each column (M2 slide 19). She then covers data quality and what makes data good (M2 slides 20 and 21), the problems that poor quality brings, noise and outliers and how they differ (M2 slides 22 to 24), and begins data pre-processing, split into data engineering and feature engineering (M2 slides 25 and 26). The screen-sharing check at the start is left out.

### How the session will run

[00:00:23] The instructor says she may go a little fast today, though not so fast that the class cannot follow, and anyone can stop her if something is not clear. The next topic, linear regression, will raise many questions when it starts. She asks the class to wait through a few more slides first, because most of those questions will be answered there, and to hold questions until she pauses for them. This applies to linear regression, not to the data pre-processing topic. If a question is really bothering someone, they can still ask.

### Recap of data types (M2 slide 19)

[Instructor asks] [00:01:25] Last week the class started on the types of data. Within categorical data there are two types: what are they?

[Class] [00:01:49] A student answers: nominal and ordinal.

[00:01:51] The instructor agrees. Categorical data is ordinal or nominal. Then there is quantitative data, which is discrete or continuous. Quantitative data is also either ratio or interval. Interval data has no absolute zero; ratio data has one. Only with ratio data can values be compared as double, triple or half of each other. Temperature in degrees Celsius is interval data: 20 degrees Celsius is not double 10 degrees Celsius, and 0 degrees Celsius does not mean there is no temperature. (She mixed up "ratio" and "interval" while saying this, but the example and the rule are clear: Celsius is interval.)

### The bank case study: the type of each column (M2 slide 19)

[00:02:57] The case study is a small unsupervised study to segment a bank's customers, on dummy data. The class is asked to name the type of each feature: ordinal, nominal, discrete or continuous.

[Class] [00:03:42] For Name, a student says ordinal.

[00:03:45] The instructor asks whether there is any order between names, for example whether one customer's name is greater than another's. There is none, so Name is nominal. [Class] A student says nominal.

[00:04:05] Gender is nominal, and also binary. No gender is superior to another. There is a finite set of possible values, at most three (male, female and neutral), or roughly two, so it is treated as binary.

[Instructor asks] [00:04:05] Is gender symmetric binary or asymmetric binary?

[Class] [00:04:33] A student says asymmetric, because a comparison is there. The instructor asks whether male is greater than female or female greater than male. The student corrects the answer to symmetric.

[00:04:46] The instructor says it is easy to confuse, and confirms gender is symmetric binary.

[Class] [00:04:55] For Service Rating, a student says ordinal.

[00:04:57] The instructor says one might think ordinal, but the values are discrete, a countable set of numbers, so Service Rating is quantitative discrete. A student agrees: discrete quantitative.

[Class] [00:05:11] For Is Priority Customer, a student says nominal binary.

[00:05:14] The instructor says binary is right but nominal is not. For a bank, a priority customer matters more than a non-priority customer. So as a binary variable it is asymmetric binary; called categorical, it is ordinal.

[00:05:31] Card Type has values such as platinum, gold and silver.

[Q] [00:05:51] A student asks to check whether Card Type is asymmetric ordinal.

[A] [00:05:55] The instructor says there are more than two values: platinum, gold, silver, maybe copper (she is not sure a copper card exists). With more than two values, Card Type is categorical. [Class] A student says ordinal, and she agrees: there is an order, so Card Type is ordinal.

[Q] [00:06:19] The same student asks why Card Type is not asymmetric, since a comparison is there (platinum is above gold).

[A] [00:06:23] Symmetric and asymmetric apply only to binary variables. Only when a variable is binary can one ask whether it is symmetric or asymmetric; for other variables the question does not arise. A binary variable has only two values, 0 and 1. In some cases both stand for values of equal weight: if female is coded 0 and male 1, 1 is not greater than 0, so the two are equal and the variable is symmetric. A priority customer is superior to a non-priority customer, so that variable is asymmetric. The student says this is clear.

[Class] [00:07:13] For Credit Score, a student says continuous quantitative.

[00:07:15] The instructor agrees, quantitative continuous.

[Instructor asks] [00:07:15] Is it ratio or interval?

[Class] [00:07:22] A student says interval, because there is no specific zero point.

[00:07:31] The instructor says a credit score of zero is possible, so an absolute zero is present, and then it is ratio. The student agrees: then ratio. The instructor sets this against temperature: 0 degrees Celsius does not mean there is no temperature, there is no absolute zero there, so Celsius is interval. The student says it is clear.

[Class] [00:08:06] For Is Multiple Account Holder (yes or no), a student says categorical and binary, symmetric binary.

[00:08:11] The instructor repeats "binary symmetric" and moves on. (The ink on M2 slide 19 marks this column "Binary, Asymmetric". She did not say why symmetric is right here, so the two disagree.)

[00:08:11] Income Level has several categories: upper, middle, lower middle, lower and so on. [Class] A student says there is an order, so ordinal. The instructor agrees: Income Level is ordinal.

[00:08:29] Region has many cities: Hyderabad, Bangalore, Delhi, Pune and so on. [Class] A student says nominal. The instructor agrees: no town is superior to another, and they are grouped under categories of towns, so Region is nominal.

[00:08:42] This closes the topic of data types. Given any variable, the class should be able to name its type correctly.

### Data quality (M2 slide 20)

[00:08:42] Data quality was taken up from the angle of data pre-processing: how to process data so that the right data is fed [heard: "queue right data"] to the machine learning model. As she has said before, 70 to 80% of the time spent understanding a data set goes into data pre-processing. It is a very important step, though not an interesting one. Applying a machine learning model may be interesting, but if the data is not right, no model can find the patterns in it, and the work is wasted.

[00:09:45] Data has good quality only when it meets several conditions, shown on the slide as circles round "Quality":

- **Complete:** no NaNs [heard: "naans"], missing values, NAs and so on.
- **Trustable:** the source of the data can be trusted.
- **Consistent** among the people who record it.
- **Correct.**
- **Interpretable:** how correctly the data can be interpreted.
- **Usable on demand.**

She has named only a few; there are many other things to check.

[00:09:45] Trust in the source is where data quality problems start. Survey data collected door to door by a person cannot simply be taken as it is. Data is usually not collected for the sake of data mining. It is collected for some other reason, by some other person, who barely knows that it may later be used for data mining, machine learning or finding patterns. By the time the data reaches the computer science engineer's table, it may have gone through several rounds of handling and tampering.

[00:10:48] Her example is census [heard: "Sensex"] data. Hundreds of people go door to door collecting it. Not every household has every piece of information asked for. One collector writes "not applicable" or "not available"; another writes whatever comes to mind. In practice it is not possible to always have clean, neat data.

[00:11:48] Correctness suffers in the same way when data is entered by hand. One person writes a date as month, day, year; another as day, month, year; another in words, such as 15th November 2026. Nothing limits what a person types, even into a computer or other device, unless the form gives a calendar button or checks the text field with a regular expression. Without that the data will not arrive in one format. The gender column is the same: some write M, some write male, some code male as 1, and for female there is F, female, 0 and so on.

[00:12:52] So correct data is hard to get. The same applies to money (some record dollars, some rupees) and to letters (uppercase and lowercase). All these details land on the data science engineer before any machine learning can be applied.

### Garbage in, garbage out (M2 slide 21)

[00:12:52] Data quality is checked because otherwise it is garbage in, garbage out. Without good quality data, even a world-class [unclear: heard "old class"] machine learning model, one using everything from autoencoders to several processing pipelines, will draw wrong inferences from the data.

[00:13:58] A story from practice: students who have worked on real data science problems at their offices will have seen the data clients hand over. The instructor once worked on electronic health record data from a client who had paid about $20 to $25 per patient for it. Even so, the output was rubbish, both to her and to the client. The reason was that the pipeline used to process the data did not handle the particular problems the data came with. Every data set and every problem needs a good amount of time spent processing the data; otherwise the result is garbage to the client and to the model.

### Data quality problems: noise (M2 slides 22 and 23)

[00:13:58] Data quality brings several problems (M2 slide 22 lists noise and outliers, wrong data, fake data, missing values and duplicate data). The first she names is noise. Speech data, for example, picks up signals from the surroundings, ambient sound and so on: a recording does not hold only what one wanted to hear.

[00:15:00] Anyone who used first-generation smartphones, or Nokia phones before that, will have noticed how much surrounding noise was captured back then, compared with the phones used today. The difference comes from the noise suppression that phone makers now build in. Headphones are the same: noise-cancelling headphones against ones without. All of that is about noise.

### Noise and outliers are different

[Instructor asks] [00:15:00] Next is the behaviour of outliers. Are noise and outliers the same thing?

[Class] [00:16:11] A student says they are not the same. Noise is something not required, which we did not want in the data. Outliers could be valid data that lie outside the normal range.

[00:16:23] The instructor agrees, and adds that sometimes the outliers are what one is looking for. In fraud detection, the focus is on finding the outliers: frauds are few and show up as outliers. Out of 1,500 records, or out of 500,000, only two or three may be frauds. So noise and outliers should not be confused. Noise is error added to the data, which is identified and deliberately removed. An outlier can look like noise. The moment something looks like an outlier, it should be investigated further to see whether it is noise or a real outlier.

[Q] [00:17:34] A student seems to have asked in the chat for examples [unclear: the request was not read out; the instructor said only that she is giving examples].

[A] [00:17:34] The instructor goes on with the examples below.

### Examples of noise (M2 slide 23)

[00:17:34] Noise is what we do not want, and noisy data behaves differently from the rest of the data. Anyone born around 1980 will remember the "snow" on television screens. That is pure white noise. It is not needed; it only shows that the station is still working. Stations broadcast only a few hours a day back then (a few in the morning, a few in the afternoon and a few in the evening), and outside those hours the screen showed white noise continuously. That is noise, and it is not wanted.

[00:17:34] The slide's signals show a signal without noise against one that is amplitude clipped [unclear: the slide shows two sine waves, their sum, and the sum with random noise; no clipped signal is on M2 slide 23, so she may mean the noisy plot]. In communication systems the magnitude, or amplitude, of a signal is changed on purpose, to transmit the data at lower cost.

[Q] [00:18:36] A student appears to have written a comment in the chat about communication systems [unclear: not read out].

[A] [00:18:36] The instructor says it is correct. In that case the data is first compressed and transmitted, and at the destination it is decompressed with the same technique used before transmission, and the amplitude is boosted again. That change is made for a reason. Otherwise, when real interference gets into a signal, the result is frequency distortion or amplitude distortion, and a signal heavily affected by noise looks like the one on the slide. Encryption and decryption also change a signal on purpose.

[00:18:36] In data science, unlike communication systems, no noise is wanted, to this day. Noise is mixed in with the signal and stops us finding the patterns in the data that we should find.

### Outliers (M2 slide 24)

[00:19:40] Noise should be identified and removed. Outliers are different: an outlier may be important information or unimportant. Take fraud detection on credit card transaction data. If three transactions show up as outliers, they cannot be flagged as frauds straight away. Each must be investigated further to decide whether it is a fraud, or noise, or simply an outlier.

[00:19:40] An example of an outlier that is not fraud: now and then there is news of a poor farmer whose bank account suddenly receives many lakhs of rupees in one day because of a bank transaction error. That is an outlier. The farmer is not a fraudster; the mistake was on the bank's side. Only further investigation shows this.

[00:20:43] So outliers can matter, depending on the problem being solved. Noise does not: noise is simply error.

### Data pre-processing: data engineering and feature engineering (M2 slides 25 and 26)

[00:20:43] The next topic is data pre-processing. Pre-processing the data covers both data engineering and feature engineering [heard: "future engineering"]. In data engineering, the raw data is processed and turned into good quality data. In feature engineering, the data is tuned further to suit the ML model. For example, a model such as a Gaussian mixture model or a Naive Bayes model expects to see only normally distributed data.

The part ends here, mid-explanation of feature engineering; it continues in part 2.

---

## Part 2 of 6 (00:21:45 to 00:39:51)

This part continues data pre-processing on the module 2 deck. The instructor finishes the difference between data engineering and feature engineering (M2 slide 26), answering a student who asks for it again. She then works through the case study of choosing students eligible for the dissertation project (M2 slide 27): dropping irrelevant and repeated features, building a new feature (CGPA) from course marks, imputing missing marks, and whether the problem is supervised or unsupervised. Then she starts the list of pre-processing steps (M2 slide 28) with data aggregation (M2 slides 29 and 30) and data cleansing (M2 slide 31): inconsistent, noisy and intentionally wrong data, removing records and duplicate data. The part starts mid-sentence and ends as she moves to the table on M2 slide 32.

### Feature engineering and data engineering (M2 slide 26)

[00:21:45] (The part opens mid-sentence.) In feature engineering the data is tuned further so that it is ready for ML models: the data is made "ML model ready". In data engineering the raw data is processed to give it good quality. Examples of feature engineering are transforming the data distribution, creating new attributes, removing redundant attributes, and filtering for relevant samples.

[Q] [00:22:23] A student says this went a bit fast and asks her to explain again why feature engineering is different from data engineering.

[A] [00:22:39] In data engineering the instructor makes sure there are no NaNs, no noise and no missing values, and removes redundant features. A short way to remember feature engineering: a particular ML model expects its input data in one format. If she is using Gaussian models, she may want the data in a normal distribution only, so she transforms the data into that form before applying the ML model. In feature engineering she is not cleaning the data, she is working on the features. She recalls the data table [on screen: the ink sketch on M2 slide 26 of a table with columns x1, x2, x3 up to xn and rows 1, 2, 3, 4 up to m]: the rows are observations and the columns are features.

[00:23:44] For patient data, each row is a patient, and the columns are the different biospecimen measurements: age, weight, gender, red blood cell count and so on. Those are the features. In feature engineering she deals only with these values, x1 to xn; at that stage she is not removing any rows or imputing any values. (She says a few slides on this are coming.) Preparing the data is selecting, cleaning and preparing it so that feature extraction, or feature engineering, is done well. Once all these steps are done, the data is ready for machine learning models to find a particular signature in the data, and only the choice of model matters from then on, because the data as it is

[00:24:44] is completely good.

[Q] [00:24:44] A student asks in the chat whether data scientists are for feature engineering.

[A] [00:24:44] Job roles overlap a little nowadays. Data scientists do not only do feature engineering; they also build machine learning models. Job roles are not crisply divided in industry today.

### Case study: students eligible for the dissertation project (M2 slide 27)

[00:24:44] The case study uses student data. The goal is to identify the students eligible for the project, with the eligibility criterion a CGPA greater than 5.5.

[00:25:46] Given this data, she asks what the features could be and how she would select them to identify the students eligible for the dissertation project. The first challenge is the relevance of the data. Age and date of birth both mean the same thing, so she does not want both; either one is enough. So even in this small data set, the first challenge is identifying the relevant data. Second, for the problem in hand, fields such as name

[00:26:46] and gender are not wanted. Whatever a student's name or gender, all she wants to know is whether the CGPA will be greater than 5.5, so the student can be selected for the dissertation project. She also does not want the organisation the student comes from, the WILP [heard: "Wilp"] batch, the section, the entrance score, the nature of the job or the job title. All of these are irrelevant for this. Previous degree is not needed either, since she already knows she is assessing a Masters classroom.

[Q] [00:27:29] A student asks whether these irrelevant fields can be called outliers or noise.

[A] [00:27:33] For now the features are only being selected. At this point she assumes there is no noise in the data. With respect to the problem in hand, the aim is to see which features are relevant and to solve the challenges in the data.

[Q] [00:27:53] The student follows up: say there are 10 features and only two are needed to find the eligible CGPA. Are noise and outliers then looked for within those two features, or within all 10?

[A] [00:28:15] The instructor calls it a very right question. All of this is pre-processing. One way, as the student said, is to identify the features first, then process those features for missing values and check for noise that needs to be suppressed. The other way is to take the whole data, process it first, and then select. What matters is the problem in hand and what one wants to solve. In this case the first way, identifying the features and then pre-processing the data, is the right one. Either procedure is fine, but the problem being solved decides which is right.

[00:29:01] After removing the irrelevant features and whatever is not needed for the problem in hand, only a few features are left (the course marks, IDS, MFML, ACI, ML, NLP and so on, on the slide). The problem is to identify CGPA, but there is no CGPA feature in the data at all. So she has to generate a new feature from the existing scores of the different courses. The data is not always used as it is; new features are also constructed.

[00:29:01] A simple example from biospecimen data: each patient, patient 1 to patient m, has weight, height [heard: "HEGADE"], red blood cell count,

[00:30:02] HDL, LDL and so on. Instead of using weight and height as two features, she can compute body mass index from them and use only one feature. Likewise, for HDL and LDL she can take the ratio of HDL to LDL and use only the ratio. (These are written in ink across the top of M2 slide 27: BMI under weight and height, "Ratio" under HDL and LDL.) This way the number of features is reduced by constructing a new feature out of existing ones. The new feature does not come directly with the data; she creates it. This is also part of pre-processing.

[00:30:41] Next, suppose a few courses are under re-evaluation and there are no marks for them yet; for example, MFML may still be under re-evaluation. Then the missing values have to be imputed. That is also part of pre-processing. (The ink on the slide reads "Impute the missing values" beside the course list.)

[00:30:41] Then, if there is alumni data, can it be used directly as training data, with the model then applied to this data set as test data?

[00:31:44] It can. All of this comes into the picture only when the data is known well: what type of ML model is applied, whether it is supervised or unsupervised; if supervised, how, and what the class label is; if unsupervised, what is being solved. With this data, the problem can be called unsupervised if she simply segments the students into different groups, sees which group holds all the students with CGPA [heard: "CVP"] greater than 5.5, and calls those students eligible for the dissertation. That is the case where there is no class label. But if there is a learning phase, where she takes the alumni data, learns the patterns of the data against the alumni CGPA [heard: "CGPS"] scores, applies that to this data and computes the CGPA, then it is a supervised problem.

### The steps of data pre-processing (M2 slide 28)

[00:32:46] All of these are possible. Having spoken a lot about data pre-processing and feature engineering, she says the next few slides are about data pre-processing, and after that comes feature engineering. The first step is data aggregation.

### Data aggregation (M2 slides 29 and 30)

[Instructor asks] [00:32:46] What does the English word "aggregation" mean?

[Class] [00:33:15] A student answers: consolidating.

[00:33:17] The instructor agrees. With weight and height, she aggregates them into one feature, BMI [heard: "PMI"]: consolidating, clubbing, combining things that belong together. Similarly, with length and width, area equals length times width, so the two are consolidated into one feature, area.

[Instructor asks] [00:33:17] The slide's example is transaction data of a store in different towns [on screen: M2 slide 29, the table of customer purchases]. What can be clubbed together, and how can this data be aggregated?

[Class] [00:34:01] A student points to the transaction ID: two rows share the same transaction ID, and both have Chicago as the store location, so these two can be clubbed and counted as one Chicago record.

[00:34:10] The instructor agrees: she can club on transaction ID here. She asks whether any other clubbing is possible.

[Class] [00:34:21] A student points to price: the one transaction ID has two different prices, and when the customer pays it will be the sum, about 25 dollars plus 5 dollars (on the slide, $25.99 for a watch and $5.99 for a battery).

[00:34:36] The instructor agrees. These are two different items shown as two records; instead she can club them, and club the prices too. In Python there is the group by function for this grouping, or aggregating, of data points [on screen: M2 slide 30, a split-apply-combine diagram]. Here the data is grouped by colour, white, red and black; then either a sum or a mean is taken for each group, and that is the final aggregated data. (On the slide the mean of each group gives 10, 17 and 8.) This is data aggregation. Wherever it is needed, the data should be aggregated so that its dimensions do not overburden the work.

### Data cleansing: inconsistent data (M2 slide 31)

[00:34:36] Next is data cleaning, which the class has spoken about several times. A date column comes in every possible format. A gender column

[00:35:38] also comes in all formats. There are NaNs and missing values. Binary values may be written as 1 and 0, as Y and N, or as yes and no in full. Handling all of these is part of data cleaning. Before even thinking of a machine learning model, the features have to be normalised, that is, brought into one format: either 1 and 0, or yes and no, but all in one format only. Wherever data is missing, it has to be weighed properly: should the data be imputed, or should those data points be ignored? All these decisions have to be made before going further. Inconsistent data of this kind, in date, income, gender and money columns,

[00:36:40] are the popular examples.

### Data cleansing: noisy data, a mistake or a correct value

[00:36:40] Data can also be noisy. Suppose a data set holds the salaries of five citizens: 2,000 dollars, 1,000 dollars, 10,000 dollars, 200,000 dollars and 5,000 dollars (written in ink on M2 slide 31). Look at citizen four [heard: "Ml. The Citizen Four"]: that salary is way off the pattern of the rest. It is then her responsibility to go and verify further before calling it an outlier or noise. Perhaps at data entry someone typed one or two extra zeros, or perhaps this is the correct salary: the person may be a football player or a cricket player

[00:37:44] whose income is higher. Both are possible, so it has to be weighed to see whether it is noise or an outlier.

### Data cleansing: intentional issues in the data

[00:37:44] Intentional issues also appear in data. In most data sets of Indian people, when the date of birth is processed, the date of birth is found to fall in January or June, and especially on January 1st. In the US, more birthdays fall just before or just after Christmas. Is that because babies are not born around Christmas and New Year's Eve, or because, for geographical reasons, more deliveries happen in June and January in India?

[00:38:48] Definitely not. In India it is because of school joining times: schools take the date of birth in June, which is why most fake dates of birth in India fall in June. In the US, most people want to spend the holidays with family, so they plan delivery dates a week before or two weeks after Christmas and New Year's Eve. But a June birthday is not automatically a fake birthday: someone may really be born in June, as she herself is, and that does not make her birthday wrong. So it is very difficult to tell intentionally added issues in the data apart from true values. (The slide's example is "Jan. 1 as everyone's birthday"; "June" is added in ink beside it.)

### Removing records, and duplicate data

[00:39:51] Next, removing records. Records with very large numbers, such as the 200,000 dollar salary, should not be removed straight away; they have to be investigated further and only then removed. There is also duplicate data.

[Instructor asks] [00:39:51] She turns to a small example [on screen: M2 slide 32, the table of taxpayer records with a yellow, a blue and a green box] and asks the class what they notice, and whether anything is off in the yellow rectangle. (The part ends here, with her question; the answer comes in part 3.)

---

## Part 3 of 6 (00:40:33 to 01:00:02)

This part stays on data cleansing in the module 2 deck. The instructor finishes the table of data quality problems (M2 slide 32): a value that may be a mistake or a millionaire, missing values, and an inconsistent duplicate. She then goes through ways of imputing missing values and the scientific debate over whether to impute at all (M2 slide 33), handling outliers in one feature with the interquartile range, including the worked exercise (M2 slides 34 to 36), and the 3 sigma rule (M2 slide 37). Two student questions ask how many outliers make a record worth removing and whether there are other methods; the second leads to a short list of plots for one variable. The part ends on instances selection: representative samples (M2 slide 38) and four sampling methods (M2 slide 39), cut off in the middle of clustered sampling.

### A mistake or a millionaire, missing values, and a duplicate (M2 slide 32)

[00:40:33] (After checking that she can be heard.) The taxable income in the yellow rectangle, 10000K, is off from the rest. But the record cannot simply be thrown away: the value may be an outlier or it may be correct data, and it has to be investigated further. She then asks what the class notices in the blue rectangle, the two records with a NULL.

[Class] [00:40:58] A student says the marital status is null, and suggests the cheat status should then be null as well, because the person is not married yet, perhaps single.

[00:41:08] The instructor explains that this is bank data, so "cheat" means cheating the bank, and a single person can still do that; it is not marital data. She says she should have told the class this already, and that it was a good and new way of reading the table. A null marital status stops her drawing a conclusion from this record. For example, if the data showed that married people never cheat the bank, that is a conclusion she could reach from the data without any machine learning model. With this field null, she cannot reach it for this record. So there is a missing value here.

[Instructor asks] [00:41:21] What about record 9 and record 9, in the green rectangle?

[Class] [00:42:14] A student says it is a duplicate.

[00:42:15] The instructor agrees. Everything in the two records is the same except the marital status. Perhaps someone first typed the marital status as married and then again as single. It is the analyst's responsibility to go and cross-verify, and then either keep both entries or keep only one.

### Imputing missing values: the debate (M2 slide 33)

[00:42:20] Missing values are always there. The class might ask for one right procedure that can be applied to every missing value so that there is always data. There is no one-stop answer. It is a highly debated topic among scientists. One group says a missing value means there is no data, so missing data should never be imputed [heard: "computing"]: an imputed value is not real data. The other group says data is gold.

[00:43:21] In their view, a few missing data points should not make anyone throw away the rest of the data. So imputing is always open to debate.

### Imputing missing values: four ways (M2 slide 33)

[00:43:21] If values do have to be imputed, the slide shows these procedures, on a monthly time series with three months missing.

- **Replace with zero.** There is no data, and it is still accounted for by putting in 0. Here the column is a quantitative ratio-scale value, so 0 is an absolute zero, and putting it in is a way of telling the model there is no data at that point.
- **Replace with the last known value.** Follow the records in order and fill the gap with the last value before it. This data is ordered by date (chronological, on a time scale), so filling from the last known value is possible. [00:44:23] Whether it is correct is not known: if the problem being solved supports the procedure, it can be used.
- **Replace with the mean.** Compute the mean of the column's values and put that value in every gap. The instructor warns about what she calls the "myth of mean" [unclear: perhaps a phrase of her own, meaning that the mean misleads], and goes back to the salary example from the previous slide (the five salaries with one of $200,000, M2 slide 31). The mean salary might come out at something like $20,000 per month (she says she has not computed it), yet no one in that data except the one person earns more than $20,000 per month. The mean always deceives: one data point with a high value biases the result and gives wrong conclusions about the rest of the values.

[Q] [00:45:33] A student says, as a comment, that one larger value is going to affect the mean.

[A] [00:45:41] The instructor agrees: this is the main issue with the mean. She points to the column on the slide: not a single value in it is above 200, yet the imputed values are all close to 300 (the slide's mean column holds 284.54 in each gap). So the mean is a dangerous measure. That does not make it a wrong measure, but it has to be used with care.

- **Interpolate based on splines.** [00:45:41] As in geometry classes: with a few known values, plot the curve through them and its tangents, and where they touch, take the interpolated value as the nearest value for the gap. This can be done with B-splines and other kinds of spline [heard: "S splines"; unclear which kind she meant].

[00:46:43] These are not the only ways. There are many other ways of estimating unknown values; these few are shown for the classroom.

### Handling outliers in one feature: the interquartile range (M2 slides 34 and 35)

[Instructor asks] [00:46:43] For cleaning data, the interquartile range can be used. Does the class know what the interquartile range is?

[Class] [00:47:09] A student says it is Q3 minus Q1.

[00:47:14] The instructor agrees: IQR = Q3 - Q1. In a box plot, the line in the middle is the median, Q2; the upper quartile is Q3 and the lower quartile is Q1. Go 1.5 times the IQR above the box and 1.5 times the IQR below it, and whatever falls beyond that is an outlier. It is one easy way to study outliers. The slide gives the bounds:

- lower bound = Q1 - 1.5 × IQR
- upper bound = Q3 + 1.5 × IQR

Values below the lower whisker or above the upper whisker are called outliers.

### Worked exercise: finding the outlier with the IQR (M2 slide 36)

[00:47:14] The data is one vector: 10, 12, 11, 15, 11, 14, 13, 17, 12, 22, 14, 11.

[00:48:15] First sort the data in ascending order: 10, 11, 11, 11, 12, 12, 13, 14, 14, 15, 17, 22. There are 12 data points in total. The median, Q2, is the mean of the two centre values: with 12 points there are 6 on each side, so take the 6th and 7th values, 12 and 13, and Q2 = (12 + 13) / 2 = 12.5. In the same way, Q1 is the 25th percentile (the first quarter of the data), 11, and Q3 is the 75th percentile, 14.5. The IQR is the difference Q3 - Q1 = 3.5. Then the minimum and maximum of the normal range are worked out: the minimum is Q1 - 1.5 × IQR = 5.75 and the maximum is Q3 + 1.5 × IQR = 19.75.

[Instructor asks] [00:48:15] Looking at the data, are there any outliers: anything less than 5.75 or greater than 19.75?

[Class] [00:49:23] A student says 22.

[00:49:25] The instructor agrees: only one value, 22, is greater than 19.75. Nothing is below 5.75, since the smallest value is 10.

[Q] [00:49:34] A student asks whether 2 can also be called an outlier, as well as 22, since it is below 5.75.

[A] [00:49:36] The instructor at first agrees there seems to be a 2 and thinks it is a typo, since there is no 2 in the sorted list. Then she sees it is 12 [heard: "dual"]: the data has two 12s [heard: "two tools"]. (The unsorted data on the slide is printed "10,12, 11" with no space after the first comma, which probably made "12" read as a separate 2.) She thanks the student and says she will fix the slide before she uploads it.

### Univariate analysis

[00:49:57] What is being done here is univariate data analysis. There may be features X1 to XN for all M records, and this analysis is done on only one feature. The same analysis has to be done on every feature. Suppose 22 was seen in the 10th record: how that record behaves in the other features also has to be checked, and only on that basis is the record removed from the data. This is univariate analysis, not multivariate analysis: it does not understand the whole data, only one feature.

[Q] [00:51:02] A student asks about removing these outliers with univariate filtering: should it be applied to the whole data set, and what is the condition? How many outliers must be found in a record before the record qualifies to be cleansed?

[A] [00:51:26] There is no hard bound. First, how many outliers to expect in a data set depends entirely on the data. Sometimes there are no outliers at all, when the data is very [unclear: "harmonic", perhaps homogeneous or uniform]. Second, how many features must flag a record before it is called an outlier: again, take the football player's salary (the example from the salary list). For the problem being solved, should that data point be kept, or will it bias the data throughout? That decision can be made only once the data is well understood. That is why people say to torture your data [unclear: she said "no torture your data", probably the saying that data tortured long enough will confess], and this is part of it. [00:52:27] There is no one answer; it is understood only through the lens of what the data is meant to solve. That is what decides whether a record is called an outlier, whether it is seen once, or five or six times.

### Other ways to look at one variable

[Q] [00:52:47] A student asks whether there are other methods for finding outliers, or whether this is the only method to live with.

[A] [00:52:56] The instructor starts to answer ("one easiest way is to go for...") and then turns it into a question first.

[Instructor asks] [00:52:56] What other univariate distributions (plots of one variable) can be drawn from the data? One is the box plot. Another is the violin plot, a variant of the box plot that also shows the kernel density estimate; it is shaped like a violin, hence the name. And there is another popular plot: usually, the moment data arrives, it is plotted to see what it looks like. Which is it?

[Class] [00:53:32] One student says scatter plot; another says normal.

[00:53:34] The instructor says a scatter plot is between two variables, X1 and X2, showing how they are distributed together, so it is not univariate analysis. Someone has already said the answer: the histogram. [Class] [00:53:46] A student says normal distribution. [00:53:48] The instructor agrees: histogram, and normal distribution. A histogram is used to check whether the data follows a normal distribution, and the coming slides show how a histogram is used to see the outliers in the data.

### Handling outliers with the 3 sigma rule (M2 slide 37)

[00:53:48] The other way to look at the data is the histogram. For normally distributed data, two things are expected. First, the mean is at the centre. Second, about 68% of the data lies within one standard deviation of the mean (she first says 65%, then corrects it to 68%): one sigma away. [00:54:52] About 95% of the data lies within two sigma, and about 99% within three sigma. (The usual figure for three sigma is 99.7%; the slide also says 99%.) She calls this the ground truth: if the data is normally distributed, all of this is expected, without doubt. Within one standard deviation lies 68% of the data, within two standard deviations 95%, and within three standard deviations 99% of the observations. Whatever falls more than three standard deviations away can be called an outlier.

[00:55:57] So this is another way of detecting outliers: find sigma, and take the mean plus or minus three sigma. The centre is at the mean; the bounds are mean + 3σ and mean - 3σ, and everything outside is an outlier. This is the 3 sigma rule. The class may already have used it, knowingly or not, in data science problems without noticing it was three sigma. Three sigma is simply 99%: if 99% of the data lies under the normal curve, whatever does not follow the normal distribution is surely an outlier.

### Instances selection: a representative sample (M2 slide 38)

[00:55:57] Next is instances selection [heard: "instant selection"]. [00:56:58] It is not always possible to use the whole data, so a part of it is selected and the rest of the analysis is done on that. It works both ways. When working with rare diseases, there is only very small data, and particular data points are not selected from it. But with very high volume data, such as transaction data where every day brings many records, it is better at least to pre-process the data and to take a representative subspace of the data.

A representative subspace is not the complete data. Some procedure has been followed, perhaps a sampling procedure, that is foolproof enough that, though only a few points are picked, the sample still keeps the signature of the data. [00:58:01] In the slide's example there are 8000 data points in total, and with 8000 the signature of the data is very well perceived: there are U shapes [heard: "use"], inverted U's, tilted T's, tilted L's and other shapes, and whatever the shapes are, they are clear. When 8000 data points cannot be handled, a representative sample, or representative subspace, is taken instead.

How many points to pick? Enough that the signature is still perceived. Taking 2000 points still captures the data's signature well. But with too few samples [heard: "two less samples"], say 500 points, the underlying signature is already lost [unclear: she said "already started", perhaps "starting to fade"], and it is no longer clear how many letter shapes there are. So pick the representative subspace with the right sampling method.

### Sampling methods (M2 slide 39)

[00:59:02] The sampling methods that can be applied:

1. **Random sampling.** The first, and the one everyone knows. Suppose it is somehow known that at least 2000 or 3000 of the 8000 data points are needed: pick those 3000 at random from the data, plot them and look.
2. **Systematic sampling.** Always pick every nth element from the data. In the slide's example she always picks the 7th element [unclear: she says "from each record, I'm picking 7th element", but the slide's picture shades one whole column, which reads as every 7th element].
3. **Stratified sampling.** Strata means class. [01:00:02] The population is divided into strata (classes), and a fixed number of samples is taken from each, for example 3 from each. If it is fruit data with bananas, apples, oranges and grapes, at least three samples are picked from each. The classes (class 1, class 2, class 3, class 4) must already be known in the data, and N samples are picked from each class. In this case the number picked is [unclear: heard "33"; probably 3] per class.
4. **Clustered sampling.** This is twofold. First, the proportion of the samples in each locality has to be accounted for: the data is clustered and perhaps 20% is taken from each cluster.

(The part ends here, in the middle of clustered sampling; the next part goes on with the second point.)

---

## Part 4 of 6 (01:01:04 to 01:21:35)

This part finishes sampling and goes through feature tuning and feature engineering on the module 2 deck. The instructor completes clustered sampling, then covers imbalanced training sets (under sampling the majority class, over sampling the rare class), with student questions on what that means, how it works on very large data, and whether synthetic data can be trusted. She then covers feature scaling (min-max normalization, z-score standardization, decimal scaling) with the income example, and the four kinds of feature engineering: extraction (PCA and the small n, large p problem), selection, construction and transformation. Transformation leads into binning, with the COVID age example and the start of the worked equal width binning exercise. She is on M2 slides 39 to 55. The part ends in the middle of a student question about how the bin edge 62 was found.

### Clustered sampling, continued (M2 slide 39)

[01:01:04] Continuing from the end of part 3, the instructor says that in clustered sampling the number of samples in each cluster must also be taken care of. Suppose one cluster has 500 samples and another has 200. Because she takes 20% from each cluster, more samples are picked from the cluster of 500 than from the cluster of 200. That way the proportion is balanced as well. She contrasts this with stratified sampling, where an exact number is taken from each class: if there are 500 bananas and only 20 apples [heard: "only 20 bananas"], picking 3 from the 500 does not do them justice. In clustered sampling that is put right, because proportions (percentages) are taken. (As described, taking the same percentage from every group is what is usually called proportional stratified sampling; cluster sampling usually means picking whole clusters, as the slide's picture shows. She presents it as clustered sampling.) She adds that these are only a few of the varieties of sampling, not the only ones.

### Sampling an imbalanced training set (M2 slide 40)

[01:01:04] The next case is imbalanced data, for example a rare disease [heard: "pair disease"]. [01:02:08] Suppose there are 500 records of subjects, and only 10 of them have the rare disease while the other 490 do not. The 490 are the "no" class and the 10 the "yes" class. Even with a proper sampling procedure, such as stratified sampling, the training set may still end up imbalanced, because the data already comes imbalanced [heard: "in balanced way"]. So the distribution of the training data has to be changed so that the rare class is well represented in the training set too. To do this, the majority class (the "no" class) is under sampled and the minority class (the "yes" class) is somewhat over sampled.

[01:03:11] This matters especially for case studies like rare diseases, where one class is far smaller than the other. She stresses it because in the fourth semester the students will do a dissertation and bring many problems of their own. Over the years she has seen students, even after three semesters of learning, take the data, simply cut it into training and test sets and apply several machine learning models blindly, without even looking at the class counts or how balanced the class label is. Her advice: work on the data first, and only then will the machine learning models work. Always look at the distribution of the class.

[Q] [01:04:04] A student asks what is meant by under sampling and over sampling.

[A] [01:04:12] The instructor answers with a question. Suppose 200 samples are taken for training, and 2 of them are in the "yes" class and 198 in the "no" class. What would the model learn?

[01:04:43] The student answers that it would be biased.

[01:04:46] The instructor agrees: the model is biased. It is only learning "no", and it is not learning "yes" at all. So the majority class has to be under sampled: while taking samples, fewer records are taken from the "no" class and more from the "yes" class. In the example with only 10 "yes" records, taking all 10 of them is a way of over sampling. In technical terms this is written as: over sample the rare class and under sample the majority class. Take only a few from the majority.

[Q] [01:05:24] The same student says this makes sense for a small data set, but in real work the data will not be small; it may run to terabytes [heard: "T.B.'s"]. How can one under sample and over sample then, when [unclear: "you will be just in one or so first, second, or third page", perhaps that one can only look at the first few pages of such data]?

[A] [01:05:43] The class variable is just a column, a feature, which can be called X or Y. With a feature, univariate analysis can be done to see how that feature is distributed, whatever the number of records, even 500,000. Once the feature is understood, it is known how balanced the data is. That is why she says studying the features matters more: the data has to be pre-processed well.

[01:05:43] On whether synthetic data can be created to over sample: when it is needed, it is done. But synthetic data never comes with the many nuances that real world data comes with. So she prefers never to combine ("club") synthetic data with real world data. She does her baseline study with real world data, [01:06:44] then creates synthetic data and checks how close the two are, but she does not mix them.

[01:06:44] She sums up: all of this is still about understanding the features. Once the features are understood, the first thing is that the whole data cannot be taken, so the data has to be sampled. There are a few procedures for sampling, and besides the procedure, the distribution of the data matters. In this case the distribution comes from the imbalance in the class variable.

[Q] [01:07:16] Another student asks how often the real world depends on synthetic data, and whether it is safe to depend on it.

[A] [01:07:24] It is not safe. In the studies she has seen, synthetic data is used only in a specific situation. Real world data comes with nuances. Suppose those nuances have been dealt with, but a new feature or a new signature in the data has to be hypothesised. Then data is created with that new signature. The reason is that a machine learning workflow may already have been developed and proved on real world data, and now a new hypothesis has to be proved with it. Only then would she go for synthetic data.

[Q] [01:08:14] A third student asks whether there is any method or algorithm to find this out [unclear: probably how much imbalance to put into synthetic data].

[A] [01:08:15] Not as such, as far as she has noticed. When creating data, one knows how much imbalance one wants to create, based on the hypothesis, and that can be given as input to the synthetic data workflows to generate the data.

### Feature tuning: feature scaling (M2 slide 41)

[01:08:23] Next is feature tuning. Real world data comes on very different scales, which does not give a common scale across the data. So the data has to be brought to a common scale, either by normalizing it or by standardizing it. There are several normalization procedures; only one is covered here, min-max normalization, along with z-score standardization. In min-max normalization the minimum and maximum values of the whole feature are used, and each data point is normalized using that minimum and maximum.

### Min-max normalization, worked example (M2 slide 43)

[01:09:27] She walks through the example on the slide. An income feature has a minimum of 12,000 and a maximum of 98,000. The data point x_i is 73,000 (the slide's working uses 73,600). Its normalized value is

x' = (x_i - min) / (max - min)

Min-max normalization usually scales the feature to the range 0 to 1: after normalizing, the smallest value, 12,000, becomes 0 and the largest, 98,000, becomes 1 [she said "12,000 would take 0" for the largest value as well, a slip]. Sometimes people want a different range, for example 0 to 5. For that, two extra terms are added to the formula: the normalized value is multiplied by (new_max - new_min), [01:10:29] and new_min is added:

v' = (v - min_A) / (max_A - min_A) x (new_max_A - new_min_A) + new_min_A

The extra terms are needed only when the target range is something other than 0 to 1; otherwise the first term alone is enough. (With the slide's numbers, (73,600 - 12,000) / (98,000 - 12,000) = 0.716.)

### Z-score standardization and decimal scaling (M2 slides 41 and 43)

[01:10:29] After z-score standardization, the whole feature has a mean of 0 and a standard deviation of 1 (unit standard deviation). If the salary column is z-score standardized [heard: "this go standardised"] and the mean of the column is then computed, it comes out 0, and its standard deviation comes out 1. [01:11:35] To standardize a value, take the actual value, here 73,600, subtract the mean and divide by the standard deviation:

v' = (v - mean) / standard deviation

That gives the new, scaled value. (The slide uses mean 54,000 and standard deviation 16,000: (73,600 - 54,000) / 16,000 = 1.225.)

[01:11:35] There is also normalization by decimal scaling. For 73,000, there are five digits [she said "the decimals in this is 5"], so it is divided by 10^5, giving 0.73. This is a very easy method. (The slide gives the rule v' = v / 10^j, where j is the smallest integer such that the largest |v'| is below 1.)

[01:11:35] People usually use z-score standardization and min-max normalization [she said "min max standardisation"], and there are many other ways to scale data. What she wants the class to take away is that the choice depends on the machine learning model to be used. If the model needs the data to have a standard deviation of 1, or a normal distribution, use z-score standardization. [01:12:36] If the data has to be on a scale such as 0 to 1, 0 to 5 or 0 to 10, use min-max normalization. She encourages the class to explore newer methods too, as there are many other normalization procedures. That completes data engineering.

### Feature engineering: the four kinds and the case study (M2 slides 45 and 46)

[01:12:36] Feature engineering may feel repetitive, but now it is seen from the point of view of the features. It has four parts: feature extraction, feature selection, feature construction and feature transformation. All of them use the same case study as before (the student details case study, M2 slide 46). The observation there is that, under the same settings, students with a similar educational background tend to perform similarly in the exam. For feature extraction, the first step is to see which features are important or needed and which are not, the same exercise done in the past.

### Feature extraction: PCA and the curse of dimensionality (M2 slide 47)

[01:13:41] One way of extracting features is PCA, principal component analysis. The reason is that real world data mostly comes as a small n, large p problem [heard: "small and large P problem. AN. B"]: the number of observations, n, is always small compared with the number of features, p. This is called the curse of dimensionality. Most real world problems come with it; she mentions rare diseases among some exceptions [unclear: she said "apart from rare diseases and some other things"]. One easy way to find the significant features, or to reduce the number of dimensions p, is to apply PCA.

### Feature selection (M2 slide 48)

[01:14:44] For feature selection, the class already knows the steps: look for redundant features, look for irrelevant features, and drop features that have missing values. Whether to drop or impute them depends on the problem in hand. After removing redundant features and the rest, as stated at the beginning of this lecture, only a few significant features are left. This is feature selection.

### Feature construction (M2 slide 49)

[01:14:44] As she said before, from weight and height a new feature can be constructed. From length and width, a new feature, area, can be constructed. Likewise, from volume and mass, density can be constructed, since density is the ratio of mass to volume. These are a few examples of feature construction.

### Feature transformation (M2 slide 50)

[01:15:45] The example for feature transformation uses the same case study. There are total marks for each student per semester. Marks as they are would not be enough, so the marks are first transformed into GPAs [heard: "GPS"]. The GPAs can then be transformed further into other attributes, such as whether the student has completed the course (the semester) or not. All of this is transformation: one form of the data is turned into another. Marks are continuous values, GPA is also continuous, and complete or not complete is a binary value. [01:16:46] This is done only if the problem being solved needs it.

### Discretization: binning or bucketing (M2 slide 51)

[01:16:46] An easy example of transformation: suppose there is age data and the study is about COVID-19. To understand the patterns, it is necessary to see which age group is in focus and to treat each age group separately, because the patterns have to be understood from kids to teens to adults to senior citizens with respect to the disease. There may be many other features, but the age feature alone allows this. This is called bucketing or binning [heard: "pinning"]. What is really happening is that interval data is being discretized into small buckets.

### Equal width and equal depth binning (M2 slides 52 and 53)

[01:16:46] Binning [heard: "This beginning"] can be done in two ways: [01:17:51] equal width binning and equal depth binning. In equal width binning, the width is (max - min) divided by the number of bins wanted. The number of bins can come from knowledge of the data: for COVID data, where it is well known how the data behaves, one may know in advance to study kids, teens, adults and senior citizens, so 4 bins. If the number of bins is not known and the data is new, take the number of values n and compute the square root of n, rounded to a whole number; that gives the number of bins. In equal width binning the range is divided by the number of bins to create the bins. Equal depth binning is about frequency: for 4 bins, sort the data, divide the number of values by 4, and put that many values in each bin.

### Worked example: equal width binning (M2 slides 54 and 55)

[01:18:57] She takes the example on the slide. The data points are already sorted. She counts them: there are 24. The square root of 24 is not 3 (it is about 4.9), but in this problem the number is given: the data is to be put into 3 discrete categories, so the number of bins is 3. The first step in discretization is to identify the bins; here bins = 3, with equal width binning. The width is (max - min) / 3 = (81 - 53) / 3. She says this gives 28 [a slip: 81 - 53 is 28, and 28 / 3 = 9.33, as the slide shows; she corrects this at the start of part 5]. Bin 1 starts from the minimum value.

[01:19:58] [unclear: "Bliss. The first to be."] Bin 1 is from 53 to 62: all values between 53 and 62 go into the first bin [unclear: the captions censor the word, almost certainly "bin"]. The second bin starts from 62 and runs to 62 plus the width [she said "plus twenty-eight"; with the width 9.33 this gives about 72], so it is 62 to 72, with 72 not included. That is why the bracket at that end is different, and she asks what that bracket is called.

[01:20:47] Students offer "brace" and "round bracket". [01:20:52] The instructor says the round one means exclusive and the square one means inclusive. [01:20:59] A student links it to the floor and ceiling functions [heard: "lawyer from a lawyer ceiling function"]; the instructor says that is correct. [01:21:04] So bin 2 is 62 to 72 with 72 not included, which is why it holds values only up to 70. The third bin is 72 to 81. There are only three bins, so all the remaining values go into the third bin.

[Q] [01:21:17] A student says they are confused: how was 62 obtained? Was something added to the lowest element?

[A] [01:21:29] The instructor says it is max minus min divided by the number of bins, which she says gave 28, so 53 plus 28 [she still says 28 here; the width is 28 / 3 = 9.33, and 53 + 9.33 rounds to 62]. [01:21:35] The student says "mm" and the part is cut here, mid exchange. The instructor's correction to 28 / 3 comes at the start of part 5.

---

## Part 5 of 6 (01:21:42 to 01:40:46)

This part finishes the module 2 deck and starts linear regression. The instructor completes the binning example (equal width and equal depth, M2 slide 55), explains one hot encoding and label encoding (M2 slide 56), and answers questions on why binning helps, using a COVID-19 study she worked on. Students ask about practice material for data pre-processing and about pipelines; she sets the ML workflow slides (M2 slides 57 to 66) for self-study and answers a question on what the second evaluation covers. She then opens the regression deck: the agenda (R slide 4), and on R slide 5 (the "Linear Regression" divider, which she draws over) the line y = mx + c, slope and intercept, the hypothesis h_theta(x) = theta_0 + theta_1 x, the hypothesis space, the cost function and its other names, and the names for the parameters. The part starts in the middle of her answer to a student's question from part 4 on how the first equal width bin edge of 62 was found.

### Binning, finished: equal width and equal depth (M2 slide 55)

[01:21:42] (Continuing her answer to the student who asked where 62 came from.) The instructor corrected herself: max minus min is 81 minus 53, which is 28, and that has to be divided by 3, the number of bins, giving 9.33. That 9.33 is added to 53, the smallest value, because that gives only the first bin. The student repeated that it is added to fifty-three.

[01:21:55] The second bin has to start where the first one left off, so it starts from 62, and its upper edge is 62 plus 9.33. That is equal width binning: the data is described by width. Equal depth binning is simply by frequency. There are 24 values in all; divided by 3 bins that gives 8, and 8 is the frequency. In the sorted values, the first eight values go to bin one, the next eight to bin two and the next eight to bin three. So in equal depth binning the number of values (records, data points) in each bin is always the same, but in equal width binning it is not. This is how the data is discretized.

### One hot encoding and label encoding (M2 slide 56)

[01:21:55] Another way to transform data is one hot encoding [heard: "one heart encoding"], which the class may already know.

[01:22:59] Take the categories on the slide: a Car column and a Fuel column, where Fuel has only two categories, gas and diesel. One hot encoding transforms this data. There were only two features, X1 and X2; the data is transformed to have two more features, X3 and X4. Wherever the car is of gas type, the gas column is marked 1, otherwise 0 (and the same for diesel). This is debatable. Until now the course has stressed reducing the dimensions of the data, and one hot encoding increases them, so it is not something to do by choice.

[Q] [01:23:48] A student says that after increasing the columns, the original column can then be discarded, right?

[A] [01:23:55] Yes, that column can be discarded: it is a redundant column. Even so, there were only two features and now there are four. If the same procedure is done for 10 features, the data dimensions grow even more. There is already the n x p problem [heard: "N cross P"] (n rows by p features), the dimensionality problem, and this adds to it. But sometimes it is needed, and then it is done.

[01:24:19] Then there is label encoding. The categories can be represented in binary format as above, or kept in one column instead of two: the same feature is kept and its categories are encoded to numbers (on the slide, Gas becomes 1 and Diesel 2).

### Why binning helps: the COVID-19 study

[Q] [01:24:35] A student points out that, from the data point of view, dealing with strings and dealing with binary are entirely different: working with strings is slower, and working with binary is very much faster.

[A] [01:24:50] The instructor agreed completely. But for studies like the COVID-19 data (the example she had brought up earlier, written on M2 slide 51 as "Age => COVID 19"), the inferences are more apt only if the data is binned and studied with respect to age, especially when there was the struggle over allotting ICUs. It was a real study, and she was part of it. Binning made it easier to understand. Kids, teens (not infants) and the 40 to 60 age group did not need ICUs as much as senior citizens did. Other patterns were seen too: for example, women recovered more quickly than men, which was put down to women being well quarantined while men moved about more. Many such findings were possible only because of discretization.

[01:25:52] If the age column had been taken as it is and studied, these inferences could not have been made. Binning means cutting the data into particular bins and studying each bin separately.

[Q] [01:26:08] A student asks her to go back to the previous slide, the equal depth part (M2 slide 55).

[A] [01:26:13] Equal depth is simply frequency depth. All bins should hold the same number of values: there are 24 data points and 3 bins are wanted, so each bin holds 8 data points. The student checked that the values are sorted in sequence; she confirmed they are sorted in ascending order.

### Will this come up again, and how to practise it

[Q] [01:26:33] A student asks whether these bins will be covered again later with more examples, because this went too fast.

[A] [01:26:38] Not with respect to machine learning in this course. But she wants the class to keep everything said today for life, for as long as they work with machine learning or with data, and not to think of it only from the exam's or this course's point of view. They should know all of it and much more, and they will learn more as they keep doing it. She trusts that only clean data gives patterns: garbage in, garbage out, and gold in, gold out. After this class she may not touch any of it again, because the course moves fully into regression models and the other machine learning topics. But they should know it.

[Q] [01:27:39] A student asks for a recommended practice or reference for data pre-processing in particular, since that is the most challenging part.

[A] [01:27:50] Webinar 1 will be all on data pre-processing followed by simply applying a regression model; she does not know who will take it. Many steps come in there: imputing missing values, handling outliers and noise, and so on. She also has one or two older Python notebooks for this session; she will run the code again and share them so the class can run them on some dummy data. They are very small, but they give a feel for what dealing with data is like.

[Q] [01:28:36] A student asks whether she created those Python notebooks herself or whether they are standard.

[A] [01:28:39] They are not her own: they come with this course. The ones she made herself are only for her own data, which is all biomedical data and would be very difficult for the class.

[Q] [01:28:52] The student asks: so one has to create one's own Python script based on the nature of the data and put it in a pipeline to prepare the data?

[A] [01:29:01] Correct. And one pipeline will not work for all data types or all the problems being solved. It changes every time. Even with the same real-world data, for example online data arriving every day, a new pattern can suddenly appear that the pipeline was not built for, and then the pipeline has to be redone.

[Q] [01:29:25] The student says the ML workflow is in the next session and asks whether there is a standard pipeline framework that the course uses.

[A] [01:29:38] There are pipelines, DataOps, MLOps and so on, but that is a different subject altogether; she is not sure it is covered in this course, and it is not part of this discussion.

[01:29:54] Her suggestion: anyone already working with data sets should try building a pipeline themselves. At the start it may feel like a narrow funnel [unclear: heard "focus funnel, focus philtre funnel"], tailored to the needs of that one data set, but over time they will come to see the many ways data reaches them. In her own work on biomedical problems, about 60% of her time goes into pre-processing data alone.

### ML workflow left for self-study (M2 slides 57 to 66)

[01:29:54] Logistics: the ML workflow section, about 10 slides, is for self-study; questions go on the discussion forum in the course portal (Taxila), where the class can see them and add answers, and she will take part too.

### The second evaluation

[Q] [01:30:56] A student says the class got a mail that the second evaluation component (EC-2) [heard: "EC to"] is coming, and asks what to focus on for it.

[A] [01:31:11] Logistics: EC-2 covers everything taught up to the 8th session. The student noted EC-2 is in December; she said eight sessions will be finished by then, so all eight sessions count. Any change will be announced by the instructor in charge of the course (IC) [heard: "Ic"]; she is not the IC for this course.

### Start of linear models for regression: the agenda (R slide 4)

[01:32:10] The instructor said she could not give a break today and moved on to machine learning itself. Until now the class has only seen data and data pre-processing. From here the assumption is that all good data is in hand, and all that is wanted is to learn the patterns from it. The first topic is linear models, linear models for regression (module 3 in the course plan, R slide 3), and eventually the course goes through all the models. Today's class covers linear models for regression, then direct solutions versus iterative methods, then gradient descent, including how batch, mini batch and online gradient descent work, followed by linear basis functions.

[01:33:11] Linear basis functions are for modelling a nonlinear relationship between the independent and dependent features. All of this will be taken one by one.

### The line y = mx + c: slope and intercept (R slide 5)

[01:33:11] On R slide 5 (the "Linear Regression" divider, which she writes over through the rest of this part), the instructor asked:

[Instructor asks] [01:33:11] Does the class know linear regression, or at least regression?

[Class] [01:33:31] A student answered: using features, the expected outcome is in regression form, a numerical value.

[01:33:40] Correct, but she meant something simpler: does the class know y = mx + c? [Class] Students said yes.

[01:33:47] This should feel nostalgic, something known from school. There is a variable y, the dependent variable, and an independent variable x. The aim is a line, y = mx + c, which tells how much y changes for a unit change in x: for a one unit change in x, how much does y change? That is simply dy/dx. Once that is known, y can be found for any value of x.

[01:34:51] x does not depend on y; x is independent on its own. That is why, for a change in x, the change in y is estimated. In this equation c is the intercept: it gives the value of y when x = 0.

[Q] [01:35:23] A student says "dy/dx" [unclear: the caption reads "YYDX"; the student seems to offer dy/dx as the meaning of c].

[A] [01:35:25] That is the slope. She was talking about the intercept c. c is the intercept; m is the rate of change of y with a unit change in x, that is dy/dx, the slope.

[01:35:33] So with one x value and one y value, where y depends on x, two parameters are estimated: c and m, the intercept and the slope. Once they are known, they are substituted in the equation, and the equation tells what y will be on unknown data. That is a simple regression problem. For example, x can be car mileage and y can be car price [on screen: she draws a small table with columns "mileage" (x) and "price" (y), with "c, m" beside it].

### The hypothesis h_theta(x) = theta_0 + theta_1 x (R slide 5)

[01:35:33] This is the hypothesis, written h_theta(x). The line y = mx + c [heard: "y = m + c"] is the hypothesis, the fitting line.

[01:36:36] The data may be spread out in some way, and a fitting line is drawn through it and called y = mx + c [on screen: axes with "price" on the vertical and mileage on the horizontal, a red line through scattered points, with "change y" and "change x" marked]. The same equation can be written as

h_theta(x) = theta_0 + theta_1 x

where theta_0 (theta nought) [heard: "theta naughty"] is the same as c, the intercept, and theta_1 is the same as m, the slope. Nothing changes. This hypothesis tells how the car price is affected as the car mileage increases or decreases. [Class] Students said they were convinced.

[Q] [01:37:29] A student asks about the notation: in y = f(x), y is a function of the variable x, but here it is written as a function of theta, so should it not be a function of theta rather than x?

[A] [01:37:39] The equation is y = mx + c, and the hypothesis is h_theta of x: h with subscript theta, applied to x. The student said that was clear. [unclear: she added "Did I?", perhaps checking whether she had written it wrongly on the slide.]

### Hypothesis space (R slide 5)

[01:38:01] x is the car mileage and y the car price. The red line is the one she drew. But another line could be drawn, and another, and one more; any number of lines can be drawn through the data [on screen: several blue lines drawn through the same point, labelled h_theta1(x) and so on]. Each of these lines is a hypothesis: h_theta1(x), h_theta2(x), and so on. All of them together are called the hypothesis space: all the possible hypotheses a learning algorithm can choose from (as defined on M2 slide 61). So how does one know which of these hypotheses is the correct one?

### The cost function and its other names (R slide 5)

[01:39:04] The hypothesis is h_theta(x) = theta_0 + theta_1 x, and there are many possible hypotheses of this form. To know which is the correct one, something else is needed that says which hypothesis is right: the cost function. Some books call it the cost function, others the objective function, and others the error function [on screen: she writes "Cost function, objective, error, loss" in a bracketed list]. They all mean the same thing.

[01:39:39] A student added "loss function" too. [01:39:41] The instructor agreed: loss function as well. Whatever it is called, it means the same: it decides which hypothesis is the optimal one.

### What is estimated: theta_0 and theta_1 (R slide 5)

[01:39:41] From each hypothesis, in simple regression, only two things are being estimated: theta_0 and theta_1. Each book uses its own terminology for them: regression coefficients, parameters, thetas, betas [on screen: she writes "theta_0, theta_1 => regression coefficient, parameters, theta's, betas, model parameters"]. Whatever they are called, the goal is to identify these unknowns. Only once theta_0 and theta_1 are known can y be predicted; until then the hypothesis cannot predict.

[01:40:46] The instructor checked that the class was following ([Class] a student said yes) and began to say that in the upcoming sessions the model parameters are another name for them. (The part ends mid-sentence at 01:40:46; part 6 picks up as she finishes the list of names for the parameters.)

---

## Part 6 of 6 (01:41:00 to 02:07:30)

The last part of the lecture, all on the regression deck. The instructor finishes setting up the regression problem: it is supervised learning, how it differs from classification and probability estimation, and some everyday regression problems. She then shows why a fitted line can be a polynomial, why a regression model can only ever be a best fit line and not an exact one, and the difference between simple and multiple linear regression. She names the two ways of learning the parameters (closed form and gradient descent), then builds the notion of a cost function from a restaurant tips example: residuals, why their plain sum fails, the sum of squared errors, and the cost function J(theta) with its factor 1/(2n). She ends with a small worked example that computes J(theta) for two values of theta_1 and shows that J traces a convex curve whose lowest point gives the best fit line. Slides covered: R slides 6 to 18, in order. The goodbyes at the end are left out.

### The setup: hypothesis, parameters, supervised learning

[01:41:00] (The part begins mid-sentence, at the end of a list of names for the model parameters begun in part 5.) The parameters are called coefficients, thetas, betas or regression coefficients, and the instructor asks the class to tell her if they come across any other names for the same thing. This is the setup for the slides that follow. There is a hypothesis; there may be a whole hypothesis space of them; and in the end the aim is to arrive at the one hypothesis [unclear: captions say "One per hypothesis"] that gives the best (lowest) cost function. Whichever method is used, the whole exercise is to estimate these parameters.

[Instructor asks] [01:41:00] Is this supervised or unsupervised learning?

[Class] [01:41:44] A student answers supervised, since each data point comes with its value.

[01:41:51] The instructor confirms it is supervised: the example from the previous part predicts the price of a car from its mileage. Regression is a kind of supervised learning.

[Instructor asks] [01:42:00] In supervised learning, what is it called when the model predicts a class label, and what when it predicts a real or continuous value?

[Class] [01:42:14] Classification for the class label; for the continuous value, after a few wrong answers (one student says classification again, one is heard as "navigation"), regression.

### Classification, regression and probability estimation (R slide 6)

[01:42:21] On R slide 6 (Inductive Learning Hypothesis: Interpretation) the instructor goes back to the weather table. The target there is humidity, and she asks the class what is being predicted.

[Class] [01:42:28] Humidity.

[01:42:30] Humidity is a continuous value, so this is a regression problem. The slide lists three kinds of target concept: discrete, f(x) in {Yes, No, Maybe}, which is classification; continuous, f(x) in [20, 100], which is regression; and probability estimation, f(x) in [0, 1]. [01:42:33] Probability estimation methods, such as Naive Bayes, estimate the probability that a data point belongs to each class: for example class 1 with probability 0.3, class 2 with probability 0.5 and class 3 with probability 0.2. The label is then given by the highest probability (here class 2). That is not regression, but it is another kind of target that exists. In the table, the X variables are sky, air temperature, altitude, wind, water and forecast, and they are used to estimate the Y variable, humidity.

[Instructor asks] [01:42:33] Name a few other regression problems, beyond the weather forecast on the slide.

[Class] [01:43:26] House price; product pricing; weather or temperature prediction; gold price; stock market forecasting.

[01:43:27] The instructor collects the answers: property price prediction, weather and temperature prediction, exam marks prediction, stock market forecasting, gold price prediction, and predicting CGPA from the number of hours spent studying.

### A fitted line can be a polynomial (R slide 7)

[01:43:53] From here on the lecture deals with this prediction problem. Within the hypothesis space, the aim is to fit a line, or find the line that gives the best fit. Is the relationship always linear, or can it be polynomial? It can be polynomial. On R slide 7 (Formal Representation: Interpretation, Supervised Learning: Regression) the X axis is the year and the Y axis is the September Arctic sea ice extent [heard: "eyes extend"]. Two fitted lines are drawn on the data up to about 2012: a red straight line and a green polynomial curve. To predict the ice extent for 2015, the data points suggest a value low down, where the green curve goes, and not up where the red line ends (she marks the green curve's end as "correct").

[01:44:57] So in this example the polynomial is the correct fit, the best fit compared with the straight line, which does not fit well. Such a polynomial function is also called a basis function: it is used to model the relationship between the X and Y variables. That basis function, here a polynomial, is what helps predict the future: 2016 [unclear: captions say "I 16"], 2015, 2020, perhaps 2030. The actual learning is to identify the model parameters, the thetas, where each theta shows how much its feature contributes. (She says the feature here is ice extent and asks how theta varies for it; ice extent is in fact the target Y and the year is the feature, so this reads as a slip.) [01:46:00] The question is what weight each theta, each regression coefficient, takes.

### Predicting price from area: why only a best fit line (R slide 8)

[01:46:00] R slide 8 (Machine Learning Process: Interpretation) predicts a price from the area in square feet. The training set (size 2104 with price 460, 1416 with 232, 1534 with 315, 852 with 178, in thousands of dollars) goes to a learning algorithm, which produces a hypothesis h. The hypothesis function is h_theta(x) = theta_0 + theta_1 x. Once it is known, a new X value, say 900 square feet, can be given to it and it predicts the Y value, the price. With only one X feature and one Y feature, [01:47:03] this is simple regression. In theta_0 + theta_1 x, theta_0 is the value of Y when X = 0, and theta_1 has to be estimated from the data with the regression line. To predict Y for a new X, ML algorithms are used to derive the mapping function: a function that gives the best approximation, by finding the best theta values.

[Instructor asks] [01:47:03] Why is this a hard problem, and why aim only for the best approximation?

[Class] [01:48:00] A student says the data is quite scattered.

[01:48:05] The instructor accepts that. A second reason: the data seen is not the whole data, not every sale since the real estate market began. It is not humanly possible to study the whole data, and it could not be collected anyway. Even in this example she does not know whether all features were considered or whether all real estate data since the start is there. In most real-world [heard: "real old"] problems only a sample of the data is available. Even when someone says this is all the data found on a portal, it is still only a sample, not the whole population. With a sample, it is natural to aim for the best approximate model and not an exact model.

[01:49:07] A third reason: in this toy example the target, price, can also depend on things that are not observed, such as the number of parks in the area, safety concerns in the area, the number of migrants living around it, and many more. None of that is in the data; the only observed value is square feet, and the price has to be estimated from it. So the whole data cannot be had, and there may be unobserved variables. Both mean that whatever line the hypothesis gives is only a best fit line, not an exact fit line. Regression then comes down to estimating the parameters of the hypothesis so as to get [01:50:10] the best fit line.

### Which line fits best? The cost function (R slide 8)

[01:50:10] On the graph of R slide 8 there are two lines, a blue one and a black one.

[Instructor asks] [01:50:10] How can one tell whether the blue line or the black line is the best fit line?

[Class] [01:50:39] Students say distance, then slope, then loss function.

[01:50:45] The instructor confirms: the cost function, or loss function, which she had already mentioned. [01:50:49] The blue line has one set of thetas and the black line another. Which set of parameters (regression coefficients, model parameters; she also says "hyper parameters" in the list, though these are model parameters, not hyperparameters) best fits the data is revealed only by computing the cost. The cost function should be as low as possible. An example of this comes shortly.

### Simple and multiple linear regression (R slide 9)

[01:50:56] On R slide 9 (Types of Regression Models): so far there has been one X feature and one Y feature. When one feature is used to estimate the other, it is called simple regression. It can be linear or polynomial: simple linear regression or simple polynomial regression. With several X features, such as education, soft skills, experience (and age, on the slide) to decide income, it is multiple regression. Another example: the number of hours spent in the library, the number of group discussions, the assignments done and [01:51:57] the quizzes attended all contribute to the marks a student gets.

Estimating one feature from a single other feature, as in y = mx + c, is close to a joke in practice, because no real data set comes with only one feature; all data sets come with many. So the equation becomes y = theta_0 + theta_1 x_1 + theta_2 x_2 + ... + theta_d x_d (she reads it as "theta 1 X1, theta 2 X1", a slip for theta_2 x_2). Theta_0 can be brought into the same pattern by setting x_0 = 1 (the slide says "Assume x_0 = 1"; she says "X naught equal to 0", and her handwriting on the slide also reads x_0 = 0, both slips), and the whole thing can be written as a summation:

y = sum over j from 0 to d of theta_j x_j, also written h(x) = theta^T x.

This is multiple linear regression. Most real problems are never simple linear regression; that appears only in classroom examples, for the sake of explanation. Otherwise it is multiple linear regression. Y is simply a weighted sum of independent features: x_1, [01:52:58] x_2, x_3 are all independent features, and the thetas are the weights. Whether a weight is high or low, raising or lowering a feature's importance, is not known yet. But Y is simply a weighted sum of the independent features.

### Two ways to learn the parameters (R slide 10)

[01:52:58] On R slide 10 (Learning the Model Parameters, "How to choose theta_i's?"): whether the regression is simple or multiple, the weights have to be estimated so that the cost is as low as possible. There are two ways: the closed form solution approach and the gradient descent approach. Both serve the same purpose, estimating the parameters so that the [01:53:59] cost is as low as possible. She starts with the notion of cost function.

[Q] [01:54:04] A student asks whether the cost function is the same as the "transformer functions" [unclear: perhaps transfer or activation functions] used in deep learning, where one checks whether the function fits by readjusting the weights.

[A] [01:54:12] No. That is far away in the course and the class is not going there now; this session stays with very simple terms. It is not the same concept here; it is different.

[Q] [01:54:44] A student asks how the equation y = mx + c can be used for a polynomial problem.

[A] [01:54:51] It cannot: for a polynomial it is a quadratic (or higher) equation, not a linear one. Y would be something like x^2 theta_1 + x^3 theta_2, with squares and cubes of the features (she says terms like x_1 squared and x_2 cubed), and that is not a linear equation.

### Notion of cost function: the tips example (R slides 11 and 12)

[01:54:59] The instructor brings in the cost function because it says whether the estimated parameters are right for a given hypothesis. R slide 11 (Notion of Cost Function) is a very simple example: the X axis is the meal number and the Y axis is the tip given. Meal 1 got $5, meal 2 got $17 (the table goes on: meal 3 $11, meal 4 $8, meal 5 $14, meal 6 $5). Suppose someone claimed that the best fit line is the mean, y = theta_0, the red dashed line on the plot. She is not sure, and has to check whether the mean really is the best fit line. How?

[01:56:00] The mean is $10. For each data point, look at the difference between the mean and the tip the waiter actually got. Mean 10, tip 5: minus 5. Mean 10, tip 17: plus 7. This is the variation of each actual tip from the predicted tip (she writes "variance" on the slide). The prediction is $10 per meal, which is what the estimated best fit line says. From that prediction, the difference to the actual tip is taken for each point, simply by subtraction. Anyone would do this to see how far or how close each actual value is from [01:57:02] the prediction.

[01:57:02] But the cost function must be a single value, one number that can be compared, not a list of values. So far there is one difference per data point from the estimated line. In machine learning these errors are called residuals: a residual is actual minus predicted. On R slide 12 the residuals are -5, +7, +1, -2, +4, -5 (the slide defines residuals as the distance from the best fit line to the actual values).

[Instructor asks] [01:57:02] Can the residuals simply be added up, and that sum called the cost of this best fit line?

[Class] [01:57:56] One student says no; another says the sum would come to zero.

[01:57:59] The instructor agrees: there is a high chance the sum comes to 0, because the negatives and positives cancel each other. (Here it is exactly zero: -5 + 7 + 1 - 2 + 4 - 5 = 0, as it always is for residuals from the mean.) So the plain sum is not right, but the residuals can be squared first, which removes the minus signs. That gives the sum of squared errors, SSE. On the slide the squared residuals are 25, 49, 1, 4, 16, 25, and SSE = 120. This can be used as a cost.

### The cost function J(theta) (R slide 13)

[01:58:08] Take the squared differences between predicted and actual values and average them: that is J(theta), the cost function. The instructor stresses that throughout this course the class must know this cost function. It is simply the mean of the squared differences between actual and predicted values:

J(theta) = (1 / 2n) * sum over i from 1 to n of (yhat^(i) - y^(i))^2 = (1 / 2n) * sum over i from 1 to n of (h_theta(x^(i)) - y^(i))^2.

[Q] [01:59:04] A student asks why it is 1/(2n) [heard: "May Y1 by two N"].

[A] [01:59:06] A very correct question. The 1/n is for the mean. The 1/2 cancels the effect of the derivative taken in gradient descent: differentiating the squared term brings down a 2 from the power, and the 1/2 cancels it. She will come back to this when gradient descent is covered. For now it is simply the mean of the squared differences between actual and predicted values.

[01:59:30] R slide 13 continues the tips example with a feature: the total bill (x) and the tip amount (y). The bills are 34, 108, 64, 88, 99 and 51 dollars for tips of 5, 17, 11, 8, 14 and 5 (mean bill 74, mean tip 10). Suppose someone supplies theta_0 = -0.8188 (she reads -0.818) and theta_1 = 0.1462. Substitute them into y = theta_0 + theta_1 x; since theta_0 is negative it moves to the end: yhat = 0.1462 x - 0.8188. For each row this gives the predicted tip: 0.1462(34) - 0.8188 = 4.1505, then 14.9693 for 108, 8.5365 for 64, 12.0453 for 88, 13.6535 for 99 and 6.6359 for 51. Next to these are the actual tips. Subtract each prediction from its actual value, [02:00:33] square, and take the mean: that gives J(theta), the cost function for these parameters.

[Q] [02:00:45] A student asks her to go back a slide, then asks whether the cost function is in effect the variance; [02:01:18] the variance of Y?

[A] [02:01:06] Yes, in a way it is variance: the variance of Y around the predicted values (the best fit line). Most machine learning models, looked at closely, come down to computing distances, variance, standard deviation and correlation.

### Summary: minimise the cost (R slide 14)

[02:01:29] In summary (R slide 14, Linear Regression: Least Squares, which lists hypothesis, parameters, cost function and goal): there is a hypothesis, h_theta(x) = theta_0 + theta_1 x. From it, the parameters theta_0 and theta_1 have to be estimated so that the cost function is as small as possible. The cost function measures the difference between actual and predicted values. It is a loss, or cost, so it should never be large: throughout machine learning models the aim is to minimise this cost function, the goal written as minimise J(theta_0, theta_1) over theta_0 and theta_1. The theta parameters are tuned until they give the least cost of all, and that is the final equation, the hypothesis.

[02:01:29] (The instructor asks to run about five minutes over to walk through one small example; the class agrees.)

### Intuition behind the cost function: a worked example (R slides 15 to 18)

[02:02:21] The aim is to estimate the theta parameters. On R slide 16 (Intuition Behind Cost Function; R slide 15 shows the same formula and the assumption that x is a real number, so theta = [theta_0, theta_1]) the left side shows the data X and Y and a fitted line h_theta(x). The line says that X and Y change at the same rate: X = 1, Y = 1; X = 2, Y = 2; X = 3, Y = 3.

[Instructor asks] [02:02:51] The equation is y = theta_0 + theta_1 x, and theta_0 is the value of Y when X = 0. What is Y when X = 0 here?

[Class] [02:03:08] Zero.

[02:03:10] So theta_0 = 0, and theta_1 is given as 1. The task is to compute the cost J(theta). There are three data points, so the factor is 1/(2 * 3) = 1/6. Then take predicted minus actual for each point. With theta_0 = 0 and theta_1 = 1, the prediction yhat for each point is theta_1 x.

[Instructor asks] [02:03:10] What is yhat for x = 1, 2 and 3?

[Class] [02:03:56] 1, 2, 3.

[02:04:04] So the differences between predicted and actual are (1 - 1)^2 + (2 - 2)^2 + (3 - 3)^2.

[Instructor asks] [02:04:08] What does that give?

[Class] [02:04:19] Zero.

[02:04:20] So J(theta_1 = 1) = (1/6)(0) = 0, and on the right-hand plot (J(theta_1) against theta_1) the point at theta_1 = 1 sits at J = 0. How theta_1 = 1 was found is not known yet; for now, imagine someone is working for the class and handing over the thetas.

[02:04:20] R slide 17: now suppose theta_1 = 0.5 (theta_0 still 0). The data is still x = 1, 2, 3 with y = 1, 2, 3 (she misreads this at first and corrects herself).

[Instructor asks] [02:04:20] What is yhat now?

[Class] [02:05:04] 0.5 * 1 = 0.5, 0.5 * 2 = 1, 0.5 * 3 = 1.5.

[02:05:12] Then J(theta) = (1/6)[(0.5 - 1)^2 + (1 - 2)^2 + (1.5 - 3)^2] (yhat minus y each time), which is the equation on the slide, [02:05:34] and it gives J(theta) of about 0.58. (Worked out: (0.25 + 1 + 2.25) / 6 = 3.5 / 6, about 0.583.) That is the second point on the J plot. Changing theta_1 to further values and computing J each time traces out a convex curve (R slide 18, which also shows J([0, 0]) of about 2.333 for theta_1 = 0, and is labelled "J() is convex").

[Instructor asks] [02:05:57] Going back to the setup: should J(theta) be at its minimum or its maximum?

[Class] [02:06:05] Minimum.

[Instructor asks] [02:06:07] As small as possible. So for this toy data, what is the optimal theta?

[Class] [02:06:17] One student says zero, another says 1.

[02:06:19] It is theta_1 = 1, where J(theta) = 0. That is the best fit line; all the other lines are not best fit lines.

### What comes next

[02:06:32] The next class starts from here. It will cover how to reach the minimum, whether that is only a local minimum or the global minimum is wanted, how the parameters are actually estimated, and what a positive or negative slope means for that. For now the class should hold on to one idea: J(theta) traces a convex curve, and the aim is to find its minimum, the parameter values that give the least loss. The lecture ends at 02:07:30 with thanks; the part ends at the end of the lecture, not mid-sentence.
