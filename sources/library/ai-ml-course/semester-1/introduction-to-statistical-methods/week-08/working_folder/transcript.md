# Transcript: ISM lecture 8 (Introduction to Statistical Methods, week 8, 2026-12-19)

The recording made readable, from three parts. The lecture carries on with last week's deck ("ISM_Session 7"): sampling variation, the sampling distribution of the mean, the central limit theorem, the finite correction factor, and the sampling distribution of a proportion. It ends with what is and is not in the mid-semester exam. Slide numbers are those of `slides.md` in this folder, which was read off the recording. People appear as "the instructor" and "a student". Numbers were recomputed; mistakes are marked `[check: ...]`. The captions often write "North" for $n$ or $N$ and "is that" or "we said" for $Z$; these are put right without a mark.

## Part 1 of 3 (00:00:08 to 00:37:03)

This part starts from the table of 100 wages where lecture 7 stopped. The instructor shows how to compute the mean and variance of each of ten samples, dividing by $n-1$, and points out that the sample mean itself changes from sample to sample, so it is a random variable. He separates statistic, estimator, estimate and parameter. Then he takes all 64 samples of size 2 from a population of eight numbers and draws the histogram of their means, which looks like a bell although the population does not. This leads to the statement of the central limit theorem.

### Why samples, and the wages example

[00:00:16] Last time the class started on sampling: how to select samples from a population. Samples are taken because measuring the whole population is very costly and sometimes impossible; sampling is cheaper. Today goes deeper. From one population many different samples can be taken: a finite number, but it can be very large, and the samples can have different sizes.

[00:02:16] [Slide 1] The example where last week ended: the wages of 100 employees. This is the population.

[00:02:16] [Slides 2, 3] Ten samples have been taken from it. Their sizes are not the same: the first has 12 values, the second 11, the third 10, the fourth 9, the fifth 10, and so on. For each sample the mean and the variance can be calculated.

### Mean and variance of a sample: divide by n - 1

[00:03:54] [Slides 2, 4] For the mean of the first sample, add all the numbers, $3000 + 2486 + 820 + \dots$, and divide by 12. The result is 1994.42.

[00:04:27] For the variance, subtract the mean 1994.42 from each number. [Instructor asks] What is the next step? [Class] Square it. Then add all the squares, and divide. [Instructor asks] By what? [Class] Eleven.

[00:05:38] The instructor stresses this: it is 11, not 12. This is the difference between the population variance and the sample variance. For the population variance, divide by $N$. For the sample variance, divide by $n - 1$. This must be remembered.

[Q] [00:06:22] A student asks whether the reason for $n - 1$ is that the sample's own mean has been subtracted, so only the remaining values are free to vary, and whether this makes it an unbiased estimate.

[A] [00:06:46] Exactly. The details are a little beyond the scope, so he does not go into them. The number is called the degrees of freedom. If the mean is already known, only $n - 1$ values can be chosen freely; the last value can be calculated from them and the mean.

[00:07:30] [Slide 2, ink] He writes the sum for the first sample: $(3000 - 1994.42)^2 + (2486 - 1994.42)^2 + \dots + (3200 - 1994.42)^2$, divided by 11.

[00:08:31] [Slide 4] That is the variance given in the table; its square root is the standard deviation. The first sample gives mean 1994.42, SD 843.23, variance 711036.83. The other samples are done the same way: for the second, the mean divides by 11 and the variance by 10. [check: the last value printed for Sample 2, 3280, should be 3240; see `slides.md`, slide 2.]

### How big should a sample be?

[00:09:14] Samples can be of any size, even 1: a single element is also a sample. [Instructor asks] If the samples are of size 2 or 3, can they represent the population? [Class] No.

[00:10:07] Such a sample is too small to represent the population. The size must be reasonably big, but not too big: if the sample is as big as the population, there is no point in sampling. Here the smallest sample is 8 and the largest 12.

[Q] [00:10:50] A student asks whether there is a definition or a standard for a good sample size.

[A] [00:10:58] No. There is no thumb rule; it comes from the experience of statisticians. [He adds at 00:13:27 that there are procedures, using proportion for example, that help to guess the size. They come after the mid-semester exam.]

### Sampling variation: the sample mean is a random variable

[00:11:03] Different samples of different sizes gave different means and different variances. So the sample mean can itself be treated as a random variable, because it takes several values as the sample changes. The sample variance can be treated as a random variable too. What follows is a study of these random variables and how to use them.

[00:12:22] [Slide 5] The term is sampling variation, also called sampling error: the sampling estimates vary from one sample to another and so form a random variable.

[00:12:27] The samples must be chosen randomly: not simply the first 10. The size should be neither too small nor too large.

### Statistic, estimator, estimate and parameter

[00:13:27] [Slide 6] [Instructor asks] What is a statistic? Give an example. The sample mean is one, meaning the sample mean in general, not one particular value of it. The sample variance is another. Both take many values as the sample changes.

[00:14:31] He corrects the slide, which says "sample estimate". The statistic is an **estimator**. An **estimate** is one particular value of it, the number obtained from one particular sample.

[00:15:37] [Instructor asks] What are the matching quantities in the population called? He writes the first letters: **parameters**. The population mean, population variance and population proportion are parameters (proportion will be defined soon). The matching quantities in the sample are called statistics, or estimators.

[00:16:24] They are called estimators because they help to estimate: for a very large ("infinite") population its mean may be impossible to compute, and the sample's value helps to estimate it.

[Q] [00:16:57] A student asks whether the sample mean is an estimator.

[A] [00:17:01] Yes, exactly, and so is the sample variance. The population mean and the other population quantities are parameters.

### The sampling distribution of the mean

[00:17:10] [Slide 7] The sample mean is one of the more common statistics in inferential statistics. The plan is to build up slowly to the central limit theorem, a very important theorem, through small examples that show how people might have guessed it.

[00:18:04] Many samples can be taken, and each has a mean. The sample mean is a random variable, so it has a probability distribution. That distribution is the sampling distribution of $\bar{x}$. Which distribution it is will be seen soon. "Repeated samples" means that samples are taken again and again, and values may repeat between them.

[00:18:50] One way to find out is to take a population, draw samples of a given size at random, compute the means and look at how they are distributed.

### Example: all samples of size 2 from eight numbers

[00:19:09] [Slide 8] The population is small and finite, $N = 8$: 54, 55, 59, 63, 64, 68, 69, 70. This is the population, not a sample.

[00:20:12] The histogram of the population: between 52.5 and 57.5 there are two values; between 57.5 and 62.5 only one, 59; between 62.5 and 67.5 two, 63 and 64; between 67.5 and 72.5 three. The bars go 2, 1, 2, 3. There is no particular shape here: one cannot say it follows some known distribution.

[00:21:15] Now take samples of size 2, just for the example (3 or 4 would also do), **with replacement**: after 54 is taken it is put back, so it can be taken again. With 54 first there are eight samples: (54,54), (54,55), (54,59), (54,63) and so on. With 55 first there are again eight, starting (55,54), (55,55).

[Q] [00:22:41] A student cannot follow how the grouping is done.

[A] [00:22:52] These are simply samples of size 2 taken from the population of eight numbers, with replacement. [Q] [00:23:11] Another student asks whether any random values can be taken. [A] Yes. The first draw is 54; since it is replaced, 54 can come again. That is the first sample. The second is 54 and 55, the next 54 and 59, then 54 and 63, 54 and 64, 54 and 68, 54 and 69, 54 and 70. Each is one sample from the population. [He writes them out on slide 8.]

[00:24:18] [Instructor asks] How many samples are there altogether? There are 8 for 54, 8 for 55, 8 for 59 and so on. [Class] 64.

[00:24:37] [Slide 9] All 64 are written out. For each, the mean can be computed, because the aim is to see how the sample mean is distributed. For (54,54) the mean is 54. For (54,55) it is 54.5.

[Q] [00:25:41] A student says it is hard to see which mean belongs to which pair, since the table is not laid out properly, and asks whether it goes by columns.

[A] [00:25:51] (54,54) gives 54, (54,55) gives 54.5, (54,59) gives 56.5. The first eight pairs are written along one line, then the second eight, and so on. [check: `slides.md`, slide 9, gives the table with row and column labels, and puts right two misprints.]

[00:26:44] [Slides 9, 10] Next, the histogram of the 64 means. Between 53.75 and 56.25 there are four values.

[Q] [00:27:12] A student finds it confusing and asks for a simpler example first.

[A] [00:27:19] This example is only motivation. The central limit theorem concerns large samples, so a very small example would not show it. The aim is only to guess what distribution the sample mean has; then the theorem follows at once.

[Q] [00:28:19] A student asks how the intervals are chosen, such as 53.75 to 56.25.

[A] [00:28:31] There is no fixed rule; one could start at 52 or 53. Excel produced this histogram: it takes the smallest value, 54, and the largest, 70, sets the lower and upper ends to cover them, and divides the whole range into equal intervals. How to draw it is not the point here.

[00:30:31] [Slide 10] Between 53.75 and 56.25 there are four values, between 56.25 and 58.75 six, and so on. The main thing is the shape. The histogram of the population had no particular shape, but the histogram of the sample means, even for size 2, looks like a bell. [Instructor asks] What is this shape? [Class] The normal distribution. [He sketches a bell curve at the corner of the slide.]

### Towards the central limit theorem: the sample must be large

[00:31:33] [Slides 11, 12] This is what the central limit theorem is about. The sample size must be larger: that is why he did not take a smaller example. Only as the size grows does the sample mean follow the normal distribution closely.

[00:32:24] [Slide 13] The population's distribution can be anything: exponential, uniform, U-shaped or normal. The first column is the population itself. For large $n$ the distribution of the sample means becomes normal in every row.

[00:33:34] Row by row. Uniform population: at $n = 2$ it is not normal, it has a sharp corner at the peak; at $n = 5$ it is already close. Exponential population: at $n = 2$ it looks nothing like normal; at $n = 5$ it is still not normal; at $n = 30$ it is. Normal population: the sample means are normal whatever the sample size.

[00:34:10] With this observation the theorem can be stated. The proof is not required, only the statement and how to use it to solve problems.

[Q] [00:34:22] A student asks what "large" refers to: the size of each sample (2 in the last example), or the number of samples (64).

[A] [00:34:46] The instructor says it is the sample size, not the number of samples. [check: his answer is broken up and mentions "8", which is the size of the population in the example. The right reading, and the one he uses from here on, is $n$, the number of values in each sample: 2 in that example.]

### The statement

[00:35:04] [Slide 14] Samples of size $n$ are drawn randomly from a population with mean $\mu$ and standard deviation $\sigma$; these two are parameters. The sample means must follow some distribution, and for sufficiently large samples they follow approximately the normal distribution.

[00:36:05] The rule for "large" is given: the sample size must be greater than or equal to 30.

[Q] [00:36:16] A student asks about practice. The last slide showed the graph turning into a bell as the sample size grows. So when sampling, should one first draw the distribution, say for size 10, see whether it is bell-shaped, and if it is not, increase the size until it is? [The question runs over into part 2.]

(The part ends in the middle of this question.)

## Part 2 of 3 (00:37:09 to 01:15:18)

The instructor finishes the central limit theorem: the two cases (any population with $n \ge 30$, or a normal population with any $n$), the mean of the sample means, and the standard error $\sigma/\sqrt{n}$. He turns the sample mean into a z score and works Example-1, the ages of 36 vehicles, in full, including how to read the table for a negative z. Then come the finite correction factor and the start of the example on 350 employees.

### Where the 30 comes from

[A] [00:37:12] (Answer to the question that ended part 1.) Yes, that is how people found it. At $n = 2$ the shape is not normal, nor at 5; they will have tried 10 and more, and at $n = 30$ it came out right. That is where $n \ge 30$ comes from. [Q] [00:37:51] The student asks whether this must also be done in practice. [A] [00:38:00] $n \ge 30$ is a must.

### Two cases: any population, or a normal one

[00:38:10] The population can follow any distribution, with mean $\mu$ and standard deviation $\sigma$. When $n \ge 30$, whatever the shape of the population, the sample means follow the normal distribution.

[Q] [00:38:41] A student asks whether the central limit theorem applies only to large samples.

[A] [00:38:49] No, there is a second statement. If the population itself is normally distributed, the sample means are normally distributed for samples of any size. The first statement is for a population with any distribution, and it needs the large sample. The second needs no condition on the size.

[Q] [00:39:58] The student asks for this to be explained with an example.

[A] [00:40:01] [Slide 14, ink] He writes the two cases side by side. There is a population, and samples from it, and each sample has a mean; the sample mean $\bar{X}$ is a random variable. If the population follows any distribution, not necessarily normal, then the sample size must be 30 or more for $\bar{X}$ to be normal. If the population is normal, no condition is needed: $\bar{X}$ is normal automatically.

### The mean and the standard deviation of the sample means

[00:41:48] A random variable has a mean, so what is the mean of $\bar{X}$? The derivation is beyond the scope; only the result is given. The mean of the sample means equals the mean of the population: $\mu_{\bar{x}} = \mu$.

[Q] [00:43:41] A student asks whether $\mu_{\bar{x}}$ is the mean of the sample means.

[A] [00:43:45] Exactly. [Slide 9] He goes back to the 64 means. These are all the values of the sample mean. Take the mean of all of them: that is $\mu_{\bar{x}}$.

[Q] [00:44:42] A student says the population mean was different, and asks how the two can be equal.

[A] [00:44:55] It is not a trivial result, but it is proven. The proof takes a lot of calculation, so only the result is stated. If all the samples are taken, and then the mean of all their means, the result is $\mu$. [check: in the example they are in fact equal. The eight numbers have mean 62.75, and so do the 64 sample means.]

[00:45:31] In the same way there is the standard error: the standard deviation of the sample means. It is not equal to the standard deviation of the population; that must be divided by $\sqrt{n}$, where $n$ is the sample size: $\sigma_{\bar{x}} = \sigma/\sqrt{n}$. [check: in the example $5.83/\sqrt{2} = 4.12$, and the SD of the 64 means is 4.12.]

[00:46:00] These formulas must be remembered: $\mu_{\bar{x}} = \mu$ and $\sigma_{\bar{x}} = \sigma/\sqrt{n}$. [Instructor asks] And which distribution do the sample means follow, for a large sample? [Class] Normal.

### The z score of a sample mean

[00:46:24] [Slide 15] Last time any normal distribution was converted to the standard normal by $Z = \dfrac{X - \mu}{\sigma}$. Now the random variable is $\bar{X}$, so subtract its mean and divide by its standard deviation: $Z = \dfrac{\bar{X} - \mu_{\bar{X}}}{\sigma_{\bar{X}}}$.

[00:47:28] [Instructor asks] What is $\mu_{\bar{X}}$? [Class] $\mu$. And $\sigma_{\bar{X}}$? [Class] $\sigma/\sqrt{n}$. So $Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}}$. This is the formula to use.

### Example-1: the mean age of 36 vehicles

[00:47:53] [Slide 16] The average age of a vehicle registered in the United States is 8 years, or 96 months; everything else is in months, so months are used. The standard deviation is 16 months. A random sample of 36 vehicles is selected. Find the probability that the **mean** of their age is between 90 and 100 months.

[00:48:57] The central limit theorem helps here. The population is all the vehicles registered in the United States. It is finite, but so large that it cannot be counted, so it is treated as infinite. Its distribution is not known.

[00:49:30] [Instructor asks] Why can the central limit theorem be used? [Class] The sample size is 36, which is more than 30.

[00:49:44] The 96 is the population mean, not a sample mean, because it is for all registered vehicles. The 16 is the population standard deviation. [He first writes 36 for $\sigma$; a student corrects it to 16.] What is asked is $P(90 < \bar{X} < 100)$, where $\bar{X}$ is the mean of a sample of 36.

[00:51:20] First convert to the standard normal distribution. Here $\bar{X}$ is normal with mean $\mu$ and standard deviation $\sigma/\sqrt{n}$.

[00:53:06] [Slide 17] For $\bar{x} = 90$: $z_1 = \dfrac{90 - 96}{16/\sqrt{36}} = \dfrac{90-96}{16/6} = -2.25$.

[00:54:00] For $\bar{x} = 100$: $z_2 = \dfrac{100 - 96}{16/6} = 1.5$.

[00:55:32] So $P(90 < \bar{X} < 100) = P(-2.25 < Z < 1.5)$. The conversion is made because the table is for the standard normal distribution only.

### Reading the table

[00:56:33] A short revision. [Instructor asks] What are the mean and standard deviation of the standard normal distribution? [Class] Mean 0 and standard deviation 1. The peak of a normal curve is always at its mean, so here it is at 0.

[00:57:02] [Slide 18] The table gives the area to the **left** of the z score. The total area is 1. At 0.0 the table says 0.5, because half the area is to the left of 0: $P(Z < 0) = 0.5$.

[00:58:16] At 0.01 the point is slightly to the right of 0, so the area is slightly more: 0.50399. There should be no confusion about this: the table value is always the area to the left.

### Finding the area between two z values

[00:59:44] [Slide 19] He draws an axis with -3 to 2 and marks -2.25 and 1.5. The area wanted is the part between them.

[01:00:45] Take the whole area up to 1.5, then subtract the area up to -2.25. What is left is the part in between: $P(-2.25 < Z < 1.5) = P(Z < 1.5) - P(Z < -2.25)$.

[01:02:20] [Slide 18] The first is in the table directly. [Instructor asks] What is $P(Z < 1.5)$? [Class] 0.93319.

[01:03:12] The second is a problem: the table gives only positive values of z, and here z is -2.25. [Instructor asks] What should be done? [Class] One minus the probability for 2.25.

[01:04:32] Exactly: use the symmetry of the curve. The area to the left of -2.25 is the same as the area to the right of 2.25. The area to the right of 2.25 is the total, 1, minus everything to its left. So $P(Z < -2.25) = 1 - P(Z < 2.25)$.

[01:05:37] So the answer is $0.93319 - [1 - P(Z < 2.25)] = 0.93319 - 1 + P(Z < 2.25)$. In the table, row 2.2 and column .05 give 0.98778.

[01:06:37] [Slides 19, 16] $0.93319 - 1 + 0.98778 = 0.9210$. This is the probability that the sample mean lies between 90 and 100. [check: right, 0.92097.]

[01:07:20] What to know: how to use the table, how to convert to the standard normal, and the two formulas $\mu_{\bar{x}} = \mu$ and $\sigma_{\bar{x}} = \sigma/\sqrt{n}$.

[01:07:42] [Slides 20, 21: Example-2, the tire store, and Example-3, the shoppers] These are of the same type and are left for the class to go through.

### Finite population: the correction factor

[01:07:50] [Slide 22] The earlier examples had an "infinite" population, which means one so large that it cannot be counted. Sometimes the population is finite: it can be counted. Then the z formula needs a statistical adjustment.

[01:08:45] The formula stays the same, $\dfrac{\bar{x} - \mu}{\sigma/\sqrt{n}}$, but the standard error is multiplied by a correction factor. If only "the standard error" is asked, for an infinite population it is $\sigma/\sqrt{n}$. For a finite population it is $\dfrac{\sigma}{\sqrt{n}}\sqrt{\dfrac{N - n}{N - 1}}$, where capital $N$ is the population size.

[01:09:33] What happens as $N$ grows while the sample stays fixed at $n = 30$? For $N = 100$ the fraction is $70/99$. For $N = 1000$ it is $970/999$, under the square root. [A student: it becomes close to one.] [check: with the root, 0.84 and 0.985.]

[01:10:48] Exactly: as $N$ gets larger the factor tends to 1. That is why it can be ignored for a very large population. For a finite one it can matter, so it must be multiplied in.

[01:11:30] [Slide 23] As the population becomes larger, the factor approaches 1 and the original formula comes back. Researchers working with a finite population use the factor. A rough rule of thumb: if the sample is less than 5% of the population, $n/N < 0.05$, the factor does not change the answer much; the population can be treated as large and the factor left out.

### Example-4: the age of 45 employees out of 350

[01:12:30] [Slide 24] A production company's 350 hourly employees average 37.6 years of age, with a standard deviation of 8.3 years. A random sample of 45 is taken. What is the probability that the sample has an average age of less than 40 years?

[01:13:10] In the earlier example the population size was not given, because the population was very large. Here it is given: 350. So the population is finite and the correction factor must be used. The 37.6 is the population mean $\mu$ and the 8.3 is the population standard deviation $\sigma$.

[01:13:50] The distribution of the population is not known, so the size of the sample matters: 45 is greater than 30. [Instructor asks] So which distribution can be used? [Class] Normal. That is the test for using the central limit theorem.

[01:14:18] What is asked is $P(\bar{X} < 40)$. It is the same as the previous example, with one difference: the standard error $\sigma/\sqrt{n}$ is multiplied by $\sqrt{(N - n)/(N - 1)}$.

(The part ends as he sets out the z value; about a minute is spent changing the screen.)

## Part 3 of 3 (01:16:25 to 02:00:17)

The employee example is finished. The instructor then defines population and sample proportion, states the central limit theorem for proportions, and works the cancer drug example. The slide for that example has a mistake inside the square root; a student finds it, and it is put right: the standard error uses the **population** proportion. The lecture ends with which distributions are in the mid-semester exam.

### Example-4 worked

[01:16:25] [Slide 25] $P(\bar{X} < 40)$. For $\bar{x} = 40$, $z = \dfrac{\bar{x} - \mu}{\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}}$. The correction factor is the only difference from before.

[01:17:27] Put in the numbers: $\mu = 37.6$, $\sigma = 8.3$, $n = 45$, $N = 350$: $z = \dfrac{40 - 37.6}{\frac{8.3}{\sqrt{45}}\sqrt{\frac{350 - 45}{350 - 1}}} = 2.07$. [He forgets the square root over the correction factor at first and adds it at 01:18:37.]

[01:18:50] So $P(\bar{X} < 40) = P(Z < 2.07)$. No further calculation is needed: the table gives it directly, row 2.0 and column .07: 0.98077. [check: right.]

### Proportion of a population and of a sample

[01:19:42] The central limit theorem has been used for sample means. It can also be used for a proportion.

[01:20:20] [Slide 26] When the results are things that can be counted, such as how many elements have a certain property, the sample proportion $x/n$ is often the statistic to use.

[01:21:05] [Ink] Let $N$ be the population size, and $m$ the number of elements that have the characteristic. For example, $N$ is the total population of India and $m$ is the number of people in India who are graduates. The population proportion is $P = m/N$. [Instructor asks] What is it in terms of probability? It is the probability that a person picked at random in India is a graduate.

[01:22:17] That is very hard to find for a whole country. So take a sample of size $n$, and let $x$ be the number in the sample who have the characteristic. The sample proportion is $\hat{p} = x/n$. The population proportion, capital $P$, is a parameter. The sample proportion, $\hat{p}$, is a statistic.

[01:23:21] The same type of question can now be asked: for a sample of size $n$, what is the probability that the sample proportion lies between two numbers? The central limit theorem can be used here too.

[01:23:55] [Slide 27] In a sample of 100 factory workers, 30 belong to a union. The characteristic is belonging to a union. The proportion is $30/100 = 0.30$. [Instructor asks] Is it a population proportion or a sample proportion? [Class] Sample, because it says a sample of 100. The instructor agrees, having first taken the 100 as the population.

### The central limit theorem for a proportion

[01:25:21] [Slide 28] The sample proportion is approximately normal if two conditions hold: $nP > 15$ and $nQ > 15$, where $P$ is the population proportion and $Q = 1 - P$.

[01:26:10] The standard error. For means it was $\sigma/\sqrt{n}$ for an infinite population, and $\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}$ for a finite one. For a proportion and an infinite population it is $\sigma_{\hat{p}} = \sqrt{\dfrac{PQ}{n}}$, with $P$ the population proportion and $Q = 1 - P$.

[01:27:24] For a finite population multiply by the same correction factor: $\sigma_{\hat{p}} = \sqrt{\dfrac{N-n}{N-1}}\sqrt{\dfrac{PQ}{n}}$.

### Example-4 (cancer drug): the first attempt

[01:27:45] [Slide 30] Suppose 60% of cancer patients are cured by a new drug. What is the probability that in a random sample of 120 patients, 50% or more will be cured by the drug?

[01:28:26] [Instructor asks] Which formula: finite or infinite population? [Class] Infinite. The population size is not given, and cancer patients are too many to count.

[01:29:00] [Slide 29] For means it was $\dfrac{\bar{x} - \mu}{\sigma/\sqrt{n}}$. Here $\bar{x}$ is replaced by the sample proportion $\hat{p}$, $\mu$ by the population proportion $P$, and the standard error by $\sqrt{P(1-P)/n}$. The conditions are $nP > 15$ and $nQ > 15$. [check: here $nP = 72$ and $nQ = 48$, so both hold; the instructor does not work them out.]

[Q] [01:30:17] A student asks whether it is $1 - P$ or $P - 1$. [A] [01:30:23] $1 - P$. [He had written $P - 1$ and corrects it.]

[01:30:29] [Slide 30, ink] The population proportion is 60%, so $P = 0.6$ and $Q = 1 - 0.6 = 0.4$. The sample size is $n = 120$. What is asked is $P(\hat{p} > 0.5)$.

[01:31:50] For $\hat{p} = 0.5$: the top is $0.5 - 0.6$. For the bottom he hesitates between $P$ and $\hat{p}$, follows the printed slide, and writes $\sqrt{0.5 \times 0.5/120}$, with $z = -2.24$. [check: wrong at this point, and put right below. It must be $\sqrt{0.6 \times 0.4/120}$.]

[01:33:40] So $P(\hat{p} > 0.5) = P(Z > -2.24)$.

### Questions on the notation

[Q] [01:34:08] A student asks how it was decided which is $\hat{p}$ and which is $P$ in this example.

[A] [01:34:28] Capital $P$ always stands for the population proportion. The slide mixes the letters, which confuses. The sample proportion can be written $\hat{p}$ or small $p$; choose one and keep to it.

[Q] [01:34:44] A student points out that the slide writes the population proportion, 0.6, as small $p$. Another [01:35:13] says that $Q$ is 0.4.

[A] [01:35:41] The first student is right: 0.6 should be capital $P$. He starts the calculation again on a new page to clear up the confusion.

[01:36:39] [Slide 32] He writes $z = \dfrac{p - P}{\sqrt{pq/n}}$, with small $p$ for the sample: sample minus population, in the same order as $\bar{x} - \mu$. The numbers are again $0.5 - 0.6$ over $\sqrt{0.5 \times 0.5/120}$. [check: the same mistake is still there.]

[Q] [01:37:56] A student asks what $q$ should be; two students say it should be 0.6 times 0.4.

[A] [01:38:05] He first says the 0.5 belongs there, then goes back to the slide to check. [His answer here is not clear; the correction comes at 01:44:02.]

[Q] [01:38:48] A student is confused about which is the population proportion and which the sample proportion, and asks how to tell from the question.

[A] [01:39:09] "60% of cancer patients are cured by the new drug" is about **all** cancer patients. All of them are the population, an infinite one, so 60% is the population proportion. Then a sample of 120 patients is taken, and the question is about 50% or more **of that sample**: the 50% is the sample proportion.

### A student finds the mistake

[Q] [01:40:39] A student has calculated both: with $0.5 \times 0.5$ the z score is about -2.19; only with $0.6 \times 0.4$ is it -2.24.

[A] [01:42:16] [Slide 33] The instructor works it out with the class: $\dfrac{0.5 - 0.6}{\sqrt{0.6 \times 0.4/120}} = \dfrac{-0.1}{\sqrt{0.002}}$. A student with a calculator gives $\sqrt{0.002} = 0.04472$, and the result is $-2.24$. [check: right; $0.5 \times 0.5$ gives -2.19.]

[01:44:02] So there is a mistake on the slide. It must be capital $P$, the population proportion. This also matches what was done for means: there the standard error was $\sigma/\sqrt{n}$ with the **population's** $\sigma$, not the sample's standard deviation.

[01:45:04] [Slide 29, ink] He crosses out $\sqrt{pq/n}$ on the formula slide and writes $\sqrt{PQ/n}$. This is the formula to use: $Z = \dfrac{\hat{p} - P}{\sqrt{PQ/n}}$. He apologises: the problem had not been checked.

### Finishing it: the area to the right of -2.24

[01:46:24] [Slides 32, 33] $P(Z > -2.24)$ is the area to the right of -2.24. [Instructor asks] How can it be found? [Class] By symmetry, it is the same as $P(Z < 2.24)$.

[01:47:15] He draws two pictures. In the first, -2.24 is marked and everything to its right is shaded. In the second, 2.24 is marked and everything to its left is shaded. By symmetry the two areas are equal, so $P(Z > -2.24) = P(Z < 2.24)$.

[01:48:30] [Slide 18] In the table, row 2.2 and column .04 give 0.98745. [He first reads 0.9918, from the row for 2.4; students correct it.]

[01:49:33] [Slide 30] The slide has 0.9875, which is this value rounded to four places. The slide goes through $1 - P(Z < -2.24) = 1 - 0.0125$. That step is not needed: draw the picture, see the area, and go straight to $P(Z < 2.24)$.

[01:50:20] For a finite population, multiply by the correction factor. There is no example of that for proportions in the deck. There are many practice problems on the central limit theorem, and the class should go through them; it is a must. [He flips through the rest of the deck. Of the problems shown, Practics Problem-2, the bank teller, is on this topic: see `slides.md`.]

### What is in the exam: the distributions, once more

[Q] [01:51:03] A student asks about the syllabus for EC 2 [the mid-semester exam, from the context] for distributions: only up to the normal distribution, or also t, chi square and the rest?

[A] [01:51:33] [Session 6 deck, agenda slide] He opens the week 6 deck and goes through the distributions taught, asking the class for the mean and variance of each.

[01:52:14] **Bernoulli.** Only two outcomes, success or failure, 1 or 0. [Class] The expectation is $p$ and the variance is $pq$.

[01:52:41] **Binomial.** The same type, but with $n$ experiments instead of one. The probability of $x$ successes out of $n$ is $\binom{n}{x} p^x q^{n-x}$. [Class] Expectation $np$, variance $npq$: $n$ times the Bernoulli values, because there are $n$ trials.

[01:53:40] **Poisson.** The parameter is $\lambda$, and the formula is $\dfrac{e^{-\lambda}\lambda^x}{x!}$. It comes from approximating the binomial. [Instructor asks] What is the difference between the two? [Class] In Poisson $n$ is large: $n \ge 100$ and $np \le 10$; it is for rare events.

[01:54:29] It is for a large number of trials, and sometimes the number of trials is not even known: for example, the number of cars that come to a service station. Then Poisson must be used; there is no other way.

[01:54:55] **Normal.** The only continuous distribution taught in depth.

[01:55:33] The slide on when Poisson applies [the applications: arrivals, defects] should be read carefully, because sometimes only the situation is given and the student must decide which distribution fits. After Poisson came the normal distribution, then the standard normal and how to use the table, the same table used today.

[01:57:35] The last three on the agenda, t, F and chi square, have not been covered. They are only introduced there because the topic is probability distributions. No questions will be asked on them now. They will be used, and taught, after the mid-semester exam, when sampling is studied further. The first four were studied in depth because they are in use now; the normal distribution was used throughout today.

[Q] [01:59:09] A student asks whether what was covered today is in the exam.

[A] [01:59:15] Yes: up to the central limit theorem and its applications. Confidence intervals come after that and are not included.

[01:59:34] The class ends with good wishes for the exam and advice to practise the problems.

## About the course and the exam

- [00:06:54] Why the sample variance divides by $n - 1$ (degrees of freedom) is "a little beyond the scope". That it does so must be remembered [00:05:38].
- [00:13:27] Sampling techniques, and how to choose a sample size, continue **after** the mid-semester exam.
- [00:29:36] How to draw the Excel histogram need not be known.
- [00:34:10] For the central limit theorem no proof is required: only the statement and its use in problems.
- [00:41:48], [00:44:55] The derivation of $\mu_{\bar{x}} = \mu$ and $\sigma_{\bar{x}} = \sigma/\sqrt{n}$ is beyond the scope. The two formulas must be remembered [00:46:00].
- [01:07:20] What to be able to do: use the table, and convert to the standard normal.
- [01:07:42] Example-2 and Example-3 (slides 20 and 21) are for self-study.
- [01:08:45] A question may ask simply for "the standard error".
- [01:45:04] For a proportion use $\sqrt{PQ/n}$ with the population proportion, not the version printed on the slide.
- [01:50:33] Go through the practice problems on the central limit theorem.
- [01:51:33] to [01:55:10] In the mid-semester exam: Bernoulli, binomial, Poisson and normal distributions, with their expectations and variances.
- [01:55:33] A question may describe a situation and leave the student to decide which distribution applies.
- [01:57:35] Not in the mid-semester exam: the t, F and chi square distributions. No questions on them.
- [01:59:15] Today's lecture is in the exam: up to the central limit theorem **and its applications**. Not included: confidence intervals and what follows.
- No marks, paper pattern or exam date were mentioned.
