## Part 1 of 6 (00:00:03 to 00:18:49)

This part opens lecture 2 and carries on the Session 1 deck from where lecture 1 stopped. The instructor recalls that the measures of central tendency are not enough on their own, and lists the four measures of variability: the range, the variance, the standard deviation and the quartile deviation. He defines the range, with the slide's example and an unusual value added to it, then the deviation score, the variance and the standard deviation, with the slide's example $1, 5, 7, 8, 9$. He then returns to lecture 1's two groups of nine values (slides 07 and 08): both have mean, median and mode 5, but their ranges are 6 and 14 and their sample standard deviations 2.345 and 4.093. He explains dividing by $N$ for a population and by $n - 1$ for a sample, the sum of squares (SS), and the order "divide, then take the square root". A student asks why $n - 1$ is used, and the instructor points ahead to unbiased estimates. The part ends with the Learning Check slide (three questions). The greetings at the start are left out.

### Recap of lecture 1, and the plan for today

[00:01:06] [slide T] The instructor recalls that the last class covered how to compute the mean, and why the mean, the median and the mode are used: all of these are called measures of central tendency. These measures are not sufficient, because sometimes the data deviate a great deal from the mean. For that a separate measurement is needed: the variance, and its square root, which is called the standard deviation. The standard deviation measures how far the data deviate from the mean.

[00:02:09] [slide T] Today the class studies the standard deviation and how to compute it, how to compute the quartiles, and how to decide which values are outliers. These are in the first lecture's slides (the Session 1 deck); after that the class continues with the second lecture's slides.

### Measures of variability

[00:02:42] [slide 1] Slide 1, "Do we need any other measure?", answers yes: measures of variability, dispersion or spread. The instructor says there are four measures of variability to study:

- the range [heard: "the ridge"];
- the variance;
- the square root of the variance, called the standard deviation;
- the quartile deviation: the first quartile and the third quartile are computed and their difference is taken.

These are simple concepts, and each of them measures the variability, dispersion or spread of the data.

[00:03:42] [slide 2 from 00:03:36] Variability can be defined in several ways. He reads the slide: a quantitative distance measure based on the differences between scores, and a description of the spread of the scores, or of the distance of a score from the mean. The class will see how these can be defined mathematically. (Slide 2 also lists the purposes of a measure of variability, to describe the distribution and to measure how well a measure of central tendency represents the distribution, beside two bell curves: adult heights in inches, centred on 70 with ticks at 58, 64, 70, 76, 82, and adult weights in pounds, centred on 170 with ticks at 110, 140, 170, 200, 230. He does not read these out.)

### The range

[00:03:42] [slide 3 from 00:04:06] The range is the maximum value in the data minus the minimum value:

$$\text{Range} = X_{\max} - X_{\min}.$$

For the set of scores on the slide, $7, 2, 7, 6, 5, 6, 2$, the maximum is 7 and the minimum is 2, so the range is $7 - 2 = 5$. This is very simple. (Slide 3 also says that the range is the distance covered by the scores from the smallest value to the highest; that for continuous data real limits are used, $\text{Range} = \text{URL for } X_{\max} - \text{LRL for } X_{\min}$, the upper real limit of the largest value minus the lower real limit of the smallest; and that the range is based on two scores, not all the data, so it is an imprecise, unreliable measure of variability. The instructor does not discuss these points.)

[Note for the writer: "URL" and "LRL" on the slide are the upper and lower real limits. For whole-number scores the real limits are half a unit either side, so for this example the continuous-data formula would give $7.5 - 1.5 = 6$ rather than 5. The instructor uses only the simple form, highest minus lowest.]

[Instructor asks] [00:04:46] [slide 3] Suppose the data contain a very unusual value, for example 25 added to these scores. What would the range be?

[Class] [00:05:13] Twenty-three.

[00:05:14] [slide 3] The instructor agrees: 23. A range that large signals that something is wrong in the data [unclear: "as the number is very low"], and the range lets one find that out.

[Note for the writer: checked. With 25 added the maximum is 25 and the minimum is still 2, so the range is $25 - 2 = 23$, against 5 without it. This shows the slide's point that the range depends on two scores only: one unusual value changes it a lot.]

### The standard deviation and the variance

[00:05:14] [slide 4 from 00:05:30] The next measure of variation is the standard deviation, the one most widely used. For each data value, subtract the mean and square the result: this gives a measure of how far that value is from the mean. Do this for every data value, add all the numbers, and divide by $N$ [heard: "divide it by north", here and later]. That gives the variance.

[00:06:16] [slide 5 from 00:05:48] Taking the square root of the variance gives the standard deviation. (Slide 4 says the standard deviation is the most common and most important measure of variability: a measure of the standard, or average, distance from the mean, which describes whether the scores are clustered closely around the mean or widely scattered. Its calculation differs for populations and samples, and the variance is a necessary companion concept to the standard deviation, but not the same concept.)

[00:06:16] [slide 5] The deviation score is the data value minus the mean:

$$\text{deviation score} = X - \mu.$$

On slide 5 the data values are $1, 5, 7, 8, 9$, shown as a frequency plot with one block at each value, a vertical line at $\mu = 6$, and arrows marking the distances 5 (from 1 to the mean) and 1 (from the mean to 7). The mean is 6: adding $1 + 5 + 7 + 8 + 9$ gives 30, and he says "30 by 6", so the mean is 6.

[Note for the writer: a slip of the tongue. The sum 30 is divided by the number of values, 5: $\mu = \frac{30}{5} = 6$.]

[00:07:17] [slide 5] The mean value is 6, so the deviation scores are $1 - 6 = -5$, $5 - 6 = -1$, $7 - 6 = 1$, $8 - 6 = 2$ and $9 - 6 = 3$. All of these are squared and added: that sum, divided by the number of values, is called the variance, and the square root of the variance is called the standard deviation. (The slide's exercise asks to find the deviations of all the data points from the mean, and then the "mean deviation". The instructor does not work the exercise in class.)

[Note for the writer: the full working, which the class did not do. Deviations: $-5, -1, 1, 2, 3$; they add up to $0$, as deviations from the mean always do, which is why they are squared (slide 6's "new strategy") or taken as absolute values before averaging. Mean (absolute) deviation: $\frac{5 + 1 + 1 + 2 + 3}{5} = \frac{12}{5} = 2.4$. Squares: $25, 1, 1, 4, 9$, so $SS = 41$. Population variance: $\sigma^2 = \frac{41}{5} = 8.2$, and $\sigma = \sqrt{8.2} \approx 2.864$. If the five values were a sample, $s^2 = \frac{41}{4} = 10.25$ and $s \approx 3.202$.]

[00:07:17] [slide 6 from 00:07:40] Slide 6 is on screen for a few seconds. It gives the "new strategy": first square each deviation score, then sum the squared deviations (SS), then average the squared deviations. The mean squared deviation is known as the variance; variability is now measured in squared units; and

$$\text{Standard Deviation} = \sqrt{\text{Variance}}.$$

### Group 1: the sample standard deviation, worked

[00:08:09] [slide 7 from 00:07:56] He takes the data of slide 7, the first of lecture 1's two groups: $X_1 = 2, 8, 5, 3, 7, 8, 5, 2, 5$, total 45. First he finds the mean, which is 5:

$$\bar{X} = \frac{\sum_{i=1}^{9} x_i}{N} = \frac{45}{9} = 5.$$

To compute the standard deviation, he works out $(x - \bar{x})^2$ for each value: $2 - 5 = -3$, squared 9; for 8, $(8 - 5)^2 = 3^2 = 9$ [he says "8 minus 3 whole square" and then "8 minus 5, that is 3 square"]; and so on for every value. Adding all of these gives

$$\sum (x - \bar{x})^2 = 44.$$

How many elements are there? Nine. He first says he will divide by 8, then corrects himself: for the mean he divides by 9, but for the variance he divides by $n - 1$, which is 8.

[00:09:09] [slide 7] One has to be very careful here, because it depends on whether one is dealing with a population or with a sample. For a population, divide by $N$, not $n - 1$. The slide does not say which it is, but because it divides by $n - 1 = 8$ and not by $N$, the data are taken to be a sample drawn from a population [heard: "this beta comes from your population", for "this data"]. So: if the data are sample data, divide by $n - 1$; if they are population data, the entire data,

[00:10:12] [slide 7] then divide by the total number of data values. The slide's formulas are

$$S = \sqrt{\frac{\sum (X - \bar{X})^2}{n - 1}}, \qquad S = \sqrt{\frac{44}{8}} = 2.345.$$

[Note for the writer: checked. Deviations from 5: $-3, 3, 0, -2, 2, 3, 0, -3, 0$; squares $9, 9, 0, 4, 4, 9, 0, 9, 0$, total $44$. $\frac{44}{8} = 5.5$ and $\sqrt{5.5} \approx 2.3452$, so 2.345 is right. As a population ($\div 9$) it would be $\sqrt{44/9} \approx 2.211$.]

### The two groups compared: same centre, different range

[00:10:12] [slides 8 and 7 alternate from 00:10:20 to 00:11:40] He reminds the class that he showed both data sets last time and asked about them. For the first, the mean is 5, the mode is 5 and the median is 5. For the second data set too, the mean, the mode and the median are all 5; one can easily compute this. But the second set has an abnormal value, 15, whereas in the first all the values are close to 5 (2, 3, 7, 8): at most a value is 3 away from the mean.

[Instructor asks] [00:11:17] [slide 7] What is the range here, using the definition just given, maximum value minus minimum value?

[Class] [00:11:26] Six (several students).

[00:11:33] [slide 7] The instructor agrees: $8 - 2 = 6$; 8 is the biggest value and 2 the smallest. Then he asks about the second set.

[Class] [00:11:45] [slide 8 from 00:11:40] Students say 13 and 14; one says "15 minus 1".

[00:11:46] [slide 8] The instructor first says the biggest is 15 and the smallest 2, giving 13, then corrects himself: $15 - 1 = 14$. The range here is bigger.

[Note for the writer: checked. Group 2 is $1, 15, 5, 5, 6, 3, 5, 2, 3$; its smallest value is 1, not 2, so the range is $15 - 1 = 14$. The 13 was a slip, corrected at once. Group 1 ranges from 2 to 8, range 6.]

[00:11:59] [slide 8, slide 7 from 00:12:18] Since the range is bigger, some unusual data value appears in this set: the measurement tells you that there is an abnormal value. The standard deviation can be found for this set too. For the first data set it is already clear how it is computed: subtract 5 from each value, square it, add, then divide by 8, which is $n - 1$ because the total count is 9. The result is 2.345.

### Question: when to divide by n minus 1

[Q] [00:12:44] [slide 7] A student says that for the standard deviation $n - 1$ is used for sample data, and asks whether, when calculating something on a fixed set of data (the whole population), $N$ should be used instead. The student then asks whether there are other examples besides this.

[A] [00:12:51] The instructor confirms: for sample data divide by $n - 1$; for a population divide by $N$. For the other examples: the variance, the covariance and many other measurements are all divided by $n - 1$ when computed from a sample. As to why $n - 1$ rather than $N$, the class will study samples in depth later in the course, and will then study the unbiased estimate. A sample is used to estimate something that should resemble the population, so the measurement should be unbiased, and only dividing by $n - 1$ gives an unbiased estimate. He does not go into depth now; he only gives the reason why sample data are divided by $n - 1$ instead of $N$. The student thanks him.

[Note for the writer: for reference, the standard result behind this. With $\bar{x}$ the sample mean, $E\left[\sum (x_i - \bar{x})^2\right] = (n - 1)\sigma^2$, so dividing the sum of squares by $n - 1$ gives a variance whose average over many samples equals the population variance $\sigma^2$, while dividing by $n$ gives on average $\frac{n-1}{n}\sigma^2$, a little too small. The deviations are measured from $\bar{x}$, which is fitted to the sample itself, and that makes them smaller on average than deviations from the true $\mu$. Strictly, $s^2$ is unbiased for $\sigma^2$; $s$ itself is still very slightly biased for $\sigma$.]

[Q] [00:14:09] Another student starts a second question, "if we get any question like to find ...", but is cut off as the instructor carries on; the question is not finished or answered in this part.

### Group 2: the larger standard deviation

[00:14:13] [slide 8 from 00:14:10] Here the standard deviation is larger. The previous one was 2 point something; here the value 15, and the 1 and the rest, vary much more from the mean of 5. The sum of squared deviations comes to 134, and

$$S = \sqrt{\frac{134}{8}} = 4.093.$$

The deviation from the mean is larger here, and this is the right measurement for how far the data deviate. That is the point he wanted to make about the standard deviation and the variance: these are for a sample. If it is given that one is dealing with the entire population, divide by $N$,

[Note for the writer: checked. Deviations from 5: $-4, 10, 0, 0, 1, -2, 0, -3, -2$; squares $16, 100, 0, 0, 1, 4, 0, 9, 4$, total $134$. $\frac{134}{8} = 16.75$ and $\sqrt{16.75} \approx 4.0927$, so 4.093 is right. The value 15 alone contributes 100 of the 134. As a population ($\div 9$) it would be $\sqrt{134/9} \approx 3.859$.]

### Divide first, then take the square root; the sum of squares

[00:15:19] [slide 9 from 00:15:02, slide 8 from 00:15:20, slide 10 from 00:15:34] and after that take the square root. He asks the class to remember the order: divide by $n - 1$ first, and only after that take the square root. Do not take the square root first and then divide by $n - 1$; that confusion should be avoided.

[Note for the writer: for group 1, the right order gives $\sqrt{44/8} \approx 2.345$; the wrong order gives $\sqrt{44}/8 \approx 6.633/8 \approx 0.829$.]

For the variance of a sample and the standard deviation of a sample, SS means $\sum (X - \bar{X})^2$, the sum of squares: subtract the mean, square, and sum. This term will be seen and used frequently. Slide 10 gives

$$s^2 = \frac{SS}{n - 1}, \qquad s = \sqrt{\frac{SS}{n - 1}}, \qquad SS = \sum (X - \bar{X})^2.$$

(Slide 10 also says that SS is computed as before, that the formula for the variance has $n - 1$ rather than $N$ in the denominator, and that the notation uses $s$ instead of $\sigma$. Its figure shows a population distribution with a wide "population variability" span, and below it a sample of points marked X whose "sample variability" span is narrower. Slide 9, shown for about 18 seconds, says the goal of inferential statistics is to draw general conclusions about a population from limited information in a sample; that samples differ from the population and have less variability; and that computing the variance and standard deviation of a sample the same way as for a population would give a biased estimate of the population values. The instructor does not read slides 9 and 10 aloud beyond the formulas.)

[Note for the writer: side by side, the population formulas are $\sigma^2 = \frac{SS}{N} = \frac{\sum (X - \mu)^2}{N}$ and $\sigma = \sqrt{\sigma^2}$, with $\mu$ the population mean; the sample formulas use $\bar{X}$ and divide by $n - 1$.]

### Learning Check

[Instructor asks] [00:16:29] [slide 11 from 00:16:14] (a) A sample of four scores has a sum of squares of 24. What is the variance: 6, 7, 8 or 12? He asks the class to pick the correct answer.

[Class] [00:16:43] Eight.

[00:16:45] [slide 11] The instructor agrees: 8, because $24 \div 3$. The slide then shows option (3), "The variance is 8", in red.

[Note for the writer: checked. $n = 4$, so $s^2 = \frac{SS}{n - 1} = \frac{24}{3} = 8$. Dividing by $n$ would give 6, option (1), the trap in the question.]

[Instructor asks] [00:16:45] [slide 11] (b) True or false: a sample systematically has less variability than a population.

[Class] [00:17:09] The class is split: some say true, others say false.

[00:17:20] [slide 11; slide 8 from 00:17:26; slide 11 from 00:17:40] The instructor first says it is less variability, then says the statement is not correct as put, because for the population one computes over everything. He says one cannot generalise: sometimes it may happen, depending on the data, so the question is not a very valid one, and he leaves it. The slide's answer box, revealed by a click, reads "True".

[Note for the writer: the slide's answer is True, and it matches slide 9 ("samples have less variability"). The key word is "systematically": a sample usually does not contain the extreme values of the population, so on average its spread is smaller, and the sample variance computed with $n$ in the denominator is on average $\frac{n-1}{n}\sigma^2$, below $\sigma^2$. This systematic shortfall is what the $n - 1$ corrects. The instructor's point is also true for a single sample: one particular sample can have more variability than the population. So the statement is true on average, and the instructor's caution applies to individual samples.]

[Instructor asks] [00:17:20] [slide 11] (c) True or false: the standard deviation is the distance from the mean to the farthest point on the distribution curve.

[Class] [00:18:01] Most say false; one or two say true.

[00:18:04] [slide 11] The instructor says it is false, because the distance is measured for every data value: it is not only the farthest point. Every data value has the mean subtracted from it. The slide's answer box reads "False".

[Q] [00:18:21] [slide 11] A student asks: the mean is computed on the complete data set, is it not, when the standard deviation is computed?

[A] [00:18:26] The instructor agrees that the mean is computed on the complete data. But the statement speaks of the distance from the mean to the farthest point of the distribution, that is, the farthest data value. The standard deviation does not take only the distance from the farthest value to the mean: it takes every data value and subtracts the mean. The student says okay.

[Note for the writer: for group 2, the farthest value is 15, at distance 10 from the mean, while the standard deviation is 4.093, a kind of average distance (the square root of the average squared distance) over all nine values.]

[00:18:49] [slide 12 from 00:18:48] The part ends here, as slide 12 (Descriptive Statistics) comes on screen. The next part begins with a student's question on the difference between the variance and the standard deviation.
