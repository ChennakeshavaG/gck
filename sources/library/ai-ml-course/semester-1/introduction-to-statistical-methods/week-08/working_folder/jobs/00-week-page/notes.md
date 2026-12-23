S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- Week before: S/week-07/ : the normal distribution and the z table, and the step from a population to a sample. It ended with a fact: the mean of a sample changes from sample to sample, so it is a random variable.
- This week: how that random variable behaves. Its centre is the population mean. Its spread is the standard error, sigma over root n. Its shape is close to normal for a large sample, whatever the population looks like: the central limit theorem. With these three, the z table of week 7 answers questions about a sample mean or a sample proportion.
- Then the direction turns round. In practice the sample is known and the population is not. A confidence interval gives a range for the unknown mean. A hypothesis test asks if a sample speaks against a claimed value. The t distribution does the same work when sigma is unknown.
- Why it matters for machine learning: accuracy on a test set is a sample proportion, and the average loss of a batch is a sample mean. Four times the rows halves the standard error.
- Needed from week 7: S/week-07/03-the-standard-normal-and-the-z-table/ and S/week-07/06-populations-samples-and-statistics/ .
- Week after: not on the site yet. Give no link and do not mention it. What it leads to: chi-square and F tests and comparing several means, later in the course.
- Reading order. Posts 1 to 4 were taught in class: read these first, in order. Posts 5, 6 and 7 (intervals; t, chi-square and F; tests) were not taught in class yet. For the exam read 5, then 7, then 6.

## What the reader can do
- explain what a sampling distribution is, and list one by hand for a very small population
- tell the standard deviation of single values from the standard error of a mean, and pick the right one for a question
- say how much larger a sample must be to halve the standard error (four times)
- state the central limit theorem with its conditions, and say what it does not claim
- decide if a sample mean may be treated as normal, from n and the population's shape
- find the probability that a sample mean lies in a range, and go back from a probability to a mean
- say when a finite population needs the correction factor, and use it
- tell P from p-hat, and find probabilities for a sample proportion
- build a confidence interval for a mean or a proportion, and say what 95% does and does not mean
- work out the sample size for a wanted margin of error, rounded up
- choose between z and t, and read a t table
- say what chi-square and F are used for
- carry out a z test for a mean, a proportion or two proportions in five steps, with a critical value or a p value
- tell a type I error from a type II error, and say why "do not reject" does not prove the claim

## Class notes differ
Post titles and links: "The central limit theorem" S/week-08/02-the-central-limit-theorem/ ; "The sampling distribution of a proportion" S/week-08/04-the-sampling-distribution-of-a-proportion/ ; "Confidence intervals and sample size" S/week-08/05-confidence-intervals-and-sample-size/ ; "The t, chi-square and F distributions" S/week-08/06-the-t-chi-square-and-f-distributions/
- "Large" in the central limit theorem means n, the size of each sample. It is not the number of samples: 64 samples of size 2 are still n = 2. (central limit theorem post)
- 60% of patients cured, 120 patients, at least 50% cured: under the root goes 0.6 x 0.4. The slide prints 0.5 x 0.5, which would give z = -2.19. The right z is -2.24 and the answer 0.9875. (proportion post)
- In the same example 0.6 is the population proportion P. The handwriting calls it the sample proportion. The top of z is p-hat minus P, in that order; the handwriting has it turned round, which flips the sign. (proportion post)
- Class asks for nP and nQ above 15; the posts write 15 or more. It is a rule of thumb; other books use 5 or 10. (proportion post)
- In a confidence interval, alpha is the area of both tails together and alpha/2 is the area of each tail. The slide says it the other way round. (confidence intervals post)
- Bounced cheque fees at 23 banks, answer 21.01 to 24.99 dollars: this comes from t = 2.074 with 22 degrees of freedom. The slide does not say so, and z does not give this answer. (t post)
- The slide says t is for sigma unknown and n below 30. What decides is whether sigma is known. With sigma known and a normal population, z is right even for a small n. With only s, t is right for any n from a normal population; from about 30 on, z is close to it. (t post)
- How t is built: Z over the root of (chi-square divided by n - 1). One slide puts an extra root over the top and turns the n - 1 upside down. (t post)
- Chi-square is a sum of squares of standard normals that are independent. The slide leaves out "independent". (t post)

## Exam
- What is in, by two sources that do not agree. The official syllabus list runs up to hypothesis testing. In class it was said that t, F, chi-square, confidence intervals and what follows them, choosing a sample size, and derivations are not in this mid-sem. Also said in class: everything of this lecture up to the central limit theorem and its applications is in; that covers the sample mean, the finite population and the proportion.
- What to do: learn posts 1 to 4 fully first. Then intervals and tests, shorter, because the official list has them. t, chi-square and F last.
- Remember by heart, said in class: mean of the sample means = mu; standard error = sigma / root n. For the central limit theorem only the statement and its use, no proof. A question may ask for "the standard error" alone; for a finite population that includes the correction factor. The z table is given.
- A question may describe a situation and leave you to choose the distribution.
- Counts are from 13 past mid-sem papers of 30 marks.
- Sample mean and central limit theorem: in 5 of the 13, one of the newest four (June 2025, 2 marks), 2 to 4 marks.
  - The probability that a sample mean lies in a range: 4 papers. Which distribution the sample mean follows: 1 paper, the makeup of July 2024, 3 marks.
  - The July 2024 regular key gives 1 mark for the set-up, 1 for z, 1 for the answer. So write the standard error and z even when the answer is obvious.
  - In three of the four range questions z was far beyond the table, so the answer is about 1 or about 0. June 2025 was an ordinary one: 0.980.
  - "Which distribution": normal population, any n: normal. Otherwise close to normal for large n. For a binomial population the sample mean is not binomial, because it can fall between whole numbers. The key of that paper argues from the numbers instead: a binomial with n = 45 and mean 10 would have SD 2.79, and the SD given is 2.
  - Slip that costs marks: dividing by sigma and not by the standard error.
- Sample proportion and finite population: in class both are part of the exam. No mid-sem of the 13 asked them. One end-sem asked a proportion between 0.40 and 0.45 with n = 200, 3 marks.
- Confidence intervals and sample size (official list yes, class no): in 2 of the 13. February 2024, 4 marks: three confidence levels for one sample of 20 with sigma unknown, so t, and a comment on the width. June 2025, 2 marks: sample size for a margin, 208.1, so 209.
- t, chi-square, F (class: no questions on them): only that same February 2024 part, with t.
- Hypothesis tests (official list yes, class stopped before them): in none of the 13. End-sem papers ask one mean, one proportion, two proportions, 2 to 5 marks. Steps: both hypotheses, level, z, critical value or p value, conclusion in the words of the question. In the two-cities question (180 of 300 and 135 of 250) one key prints z = 1.47; it is 1.42, with the same decision.
- Practise by hand, with answers. Table: F(0.67) = 0.7486, F(1.29) = 0.9015, F(1.5) = 0.9332, F(1.6) = 0.9452, F(1.83) = 0.9664, F(2) = 0.9772. Group 1 to 5 as "taught in class", 6 and 7 as "on the official list only".
  1. Response times have mean 200 ms and SD 30 ms. Random sample of 36. The standard error? P(sample mean between 190 and 208)? Answers: 5 ms; z = -2 and 1.6; 0.9452 - 0.0228 = 0.9224.
  2. Mean 12 minutes, SD 3 minutes, sample of 50. P(sample mean between 10 and 14)? And for one single value, if the values are normal? Answers: SE 0.424, z = -4.71 and 4.71, about 1; single value z = -0.67 and 0.67, 2 x 0.7486 - 1 = 0.4972.
  3. 300 employees, 50 picked at random, nobody twice. Weights have mean 64 kg and SD 12 kg. P(sample mean below 66)? Answers: 50/300 = 16.7%, so the factor is needed: 0.914; SE 1.697 x 0.914 = 1.552; z = 1.29; 0.9015.
  4. 20% of all users click a banner. Random sample of 400. P(at least 23% click)? Answers: nP = 80, nQ = 320; SE 0.02; z = 1.5; 0.0668.
  5. Which distribution does the sample mean follow, with which mean and standard error? (a) 36 counts from a Poisson population with mean 4. (b) 10 values from a normal population with mean 50 and SD 5. Answers: (a) not Poisson, since a mean can fall between whole numbers; close to normal, mean 4, SE root(4)/6 = 0.333. (b) exactly normal, mean 50, SE 1.58.
  6. A random sample of 64 has mean 30; sigma = 4 is known. The 95% interval? The sample size for a margin of at most 0.6 at 95%? Answers: SE 0.5, margin 0.98, 29.02 to 30.98; 170.7, so 171.
  7. A mean is claimed to be 40; sigma = 6 is known. A random sample of 100 has mean 38.9. Has the mean fallen, at 5%? At 1%? Answers: H0: mu = 40, H1: mu < 40; SE 0.6; z = -1.83, below -1.645: reject at 5%. p value 0.0336. At 1% the critical value is -2.326: do not reject.
- All topics ranked, with a worked question each: "Statistical Methods: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/
- A full paper to sit: "Statistical Methods: practice paper for the mid-sem", /library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/
- Write the exam section with these subheadings (###): What is in and what is out; Sample mean and the central limit theorem; Sample proportion and finite population; Intervals, tests and t; Practise by hand. Put all practice answers in one block quote that starts with **Answers.**
