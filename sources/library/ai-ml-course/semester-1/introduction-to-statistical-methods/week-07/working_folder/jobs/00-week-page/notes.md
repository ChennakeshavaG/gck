S = /library/ai-ml-course/semester-1/introduction-to-statistical-methods (write links in full)

## Around the week
- Week before: S/week-06/ : rules for expected value and variance, densities, two variables at once, and the first named distributions: Bernoulli and binomial (successes in a fixed number of trials).
- This week, two parts. Part 1: two more named distributions. Poisson: a count with no fixed number of trials, only an average. Normal: the bell curve, for a quantity that adds up many small effects. Every normal question is turned into one curve, the standard normal, and read from one table, the z table. Both can also stand in for a binomial that is too long to add up by hand.
- Part 2: from known populations to samples. Until now the mean and the standard deviation were given. In practice you see a sample and work back to the population. A mean computed from a sample changes from one sample to the next, so it is itself a random variable.
- Read in order. The Poisson part needs the binomial from week 6: S/week-06/07-the-bernoulli-and-binomial-distributions/ . The normal part needs the density from week 6: S/week-06/03-continuous-random-variables-and-density/ . No integral has to be worked out this week: the table does it.
- Why it matters for machine learning: training data is a sample, so a score or an average computed from it changes with the sample; a biased sample is not repaired by more rows picked the same way.
- Week after: S/week-08/ : how the mean of a sample is distributed, and why the normal curve appears there even when the population is not normal.

## What the reader can do
- say if a count suits the Poisson: independent events, a steady rate, one at a time
- change the average to the stretch the question asks about, before anything else
- turn "at least", "at most", "more than", "fewer than" and "between" into a sum, and use the complement when the list has no end
- use the Poisson with mean np in place of a binomial, and say when it fits badly
- say what the mean and the standard deviation do to the normal curve, and use 68, 95, 99.7
- turn a value into z and read the table for below, above, between and outside, with negative z too
- tell which kind of z table is in front of you
- go back from a share to a value, such as the mark that starts the top 5%; find a missing mean or standard deviation
- turn a share into a number of people; handle values rounded to the nearest unit
- check np and nq, then use the normal curve for a binomial with the half step (continuity correction)
- choose between exact binomial, Poisson and normal
- tell a parameter from a statistic, and an estimator from an estimate
- say which part of an error a larger sample shrinks (random error) and which it does not (bias)
- name the ways of picking a sample, and work out a systematic pick and a stratified split
- explain why a sample mean is a random variable

## Class notes differ
Post titles and links: "The Poisson distribution" S/week-07/01-the-poisson-distribution/ ; "The normal distribution" S/week-07/02-the-normal-distribution/ ; "The standard normal distribution and the z table" S/week-07/03-the-standard-normal-and-the-z-table/ ; "The normal approximation to the binomial" S/week-07/05-the-normal-approximation-to-the-binomial/ ; "Populations, samples and statistics" S/week-07/06-populations-samples-and-statistics/
- A computer crashes once every 4 months on average; the question is about a period of 4 months. The average is 1, not 4. The slide's hint uses 4. P(no crash) = e^(-1) = 0.3679. (Poisson post)
- Cafeteria, 0.3 customers a minute, one customer in 5 minutes and one in the next: the typed question says the next 5 minutes, the handwriting changes it to the next 1 minute. For 1 minute the answer is 0.0744, for 5 minutes 0.1120. (Poisson post)
- lambda and lambda t are the same number: the average for the stretch asked about. The posts write lambda for it. (Poisson post)
- 3 standard deviations each side hold 99.7%. Class notes also have 99.97 and 99.75. (normal post)
- Not every quantity becomes normal with enough data. Incomes stay lopsided however many you collect. A child growth chart of weight against age is not a normal curve either; at one age the weights may be roughly normal. (normal post)
- The density of the standard normal has no sigma in it, because its standard deviation is 1. One slide leaves the sigma in. (z table post)
- 0.0495 is P(Z < -1.65). The slide leaves out the minus sign. (z table post)
- At most 20 of 40 clouds, chance 0.62: the answer is 0.0808. The slide prints 0.808. A left area for a negative z is always below 0.5. (normal approximation post)
- The slide lists the half-step rules without a reason, and class did not explain them. The post does. The 15 in np >= 15 and nq >= 15 is a rule of thumb; many books use 5 or 10. (normal approximation post)
- Dividing by n - 1 makes the sample variance unbiased. It has nothing to do with the mean. The deviations are measured from the sample mean, not from mu. (populations post)
- Ten wage samples: the last wage of sample 2 is 3240, not 3280; only then is its mean 2830.18. (populations post)

## Exam
- Counts are from 13 past mid-sem papers of 30 marks. Closed book, steps carry marks.
- Said in class: the standard normal table is given in the exam. Remember the binomial formula, the Poisson mean and variance (both lambda) and the normal density. Deriving the Poisson mean is not asked. The t and chi-square distributions, on the same slides, are not needed for this exam.
- Normal distribution and z table: in 10 of the 13, three of the newest four, 2 to 5 marks.
  - Below, above or between: 7 papers. A number of people out of N: 2 papers. The share outside two limits, with a comment on the process: 1 paper, December 2025, 5 marks. The value that starts the top 5%: 1 paper, January 2026. "To the nearest ohm": 1 paper. The probability of one exact value, which is 0: 1 paper.
  - Method: write what is asked, sketch, turn each limit into z, read the table, subtract, answer in the words of the question.
  - The December 2025 key gives 3.5 marks for the calculation and 1.5 for the comment. So always write what the number means.
  - Slips that cost marks: using the variance as the standard deviation (July 2024 gave a variance of 4, so 2); forgetting 1 minus; stopping at the share inside the limits when the share outside is asked.
  - Counts of people may add to one less than the total, through rounding. Say so: one key gave a mark for it.
- Poisson: in 8 of the 13, all of the newest four, 2 or 3 marks a part, 5 in one paper that had two parts.
  - Rate changed to a new length, time or count: 3 papers. In place of a binomial: 2 papers, once followed by a count out of 10,000 packets. Binomial and Poisson values side by side: 3 papers. Mean given: 1 paper.
  - The January 2026 key gives a mark for naming the distribution and its mean. Write that line first.
  - Side by side: say why they differ. The Poisson is close only when p is small. With n = 20, p = 0.6 and exactly 5, the binomial is 0.0013 and the Poisson 0.0127. With n = 40, p = 0.15 and exactly 5, they are 0.1692 and 0.1606; one key calls the Poisson value the larger there, and it is the smaller.
  - "More than 4" is 1 minus P(0) to P(4). "At least 2" is 1 minus P(0) and P(1).
  - The class rule for using it: n >= 100 and np <= 10. Papers also ask for it with a smaller n.
- Normal in place of the binomial: in 4 of the 13, none of the newest four, 3 or 4 marks.
  - Write np and nq and check both against 15, then the mean, the standard deviation, the half step, z.
  - One key takes a mark off when the half step is missing.
  - Strictly between 50 and 80 becomes 50.5 to 79.5; at least 30 becomes 29.5.
  - Look at z first. In two papers every value lay far from the mean and the answers were about 0.
- Populations, samples and ways of sampling: no question in the 13 papers is only about these. They are the base for the sample mean, in 5 of the 13, which is week 8.
- Practise by hand, with answers:
  1. A road has 0.5 potholes per km on average, Poisson. In 7 km: P(none), P(at most 2), P(more than 4). Answers: lambda = 3.5; 0.0302; 0.3208; 0.2746.
  2. 0.4% of screws are bad, 50 to a box, 5000 boxes. With the Poisson, how many boxes have no bad screw, and how many exactly one? Answers: lambda = 0.2; 0.8187, about 4094 boxes; 0.1637, about 819 boxes.
  3. Marks are normal, mean 60, SD 8. P(below 72); P(54 to 70); how many of 400 are above 72; the mark that starts the top 10%. Table: F(0.75) = 0.7734, F(1.25) = 0.8944, F(1.5) = 0.9332. Answers: 0.9332; 0.8944 - 0.2266 = 0.6678; about 27; 60 + 1.28 x 8 = 70.24.
  4. Rods are normal, mean 10 cm, SD 0.04 cm, allowed 9.93 to 10.05 cm. What share is rejected, and what does it say? Table: F(1.75) = 0.9599. Answers: z = -1.75 and 1.25; inside 0.8944 - 0.0401 = 0.8543; rejected 0.1457, about 1 rod in 7, too many; more are too long than too short, so lower the mean a little and, above all, reduce the spread.
  5. Binomial n = 150, p = 0.4. By the normal curve: P(at least 70); P(strictly between 50 and 70). Table: F(1.58) = 0.9429. Answers: np = 60, nq = 90, SD 6; from 69.5, z = 1.58, 0.0571; 50.5 to 69.5, 2 x 0.9429 - 1 = 0.8858.
- All topics ranked, with a worked question each: "Statistical Methods: mid-sem revision", /library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/
- A full paper to sit: "Statistical Methods: practice paper for the mid-sem", /library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/
