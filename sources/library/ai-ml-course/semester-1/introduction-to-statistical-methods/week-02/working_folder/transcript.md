# Transcript: ISM lecture 2 (Introduction to Statistical Methods, week 2, 2026-10-31)

The recording made readable, joined from six cleaned parts. The first hour finishes the Session 1 deck: range, variance and standard deviation, the five point summary, quartiles, the interquartile range, the box and whisker plot, outliers, and a practice problem. From 01:02 the Session 2 deck starts probability: random experiment, sample space, events, the three definitions of probability, the addition rule, worked examples, and independent events. People appear as "the instructor" and "a student". [Q]/[A] are student questions; [Instructor asks]/[Class] are questions to the class; [heard: ...] marks corrected terms; [unclear: ...] doubtful words; [Note for the writer: ...] slips and their corrections; [slide NN] is the slide on screen, as numbered in `slides.md`.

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

## Part 2 of 6 (00:18:55 to 00:36:44)

This part moves from the standard deviation to measures of position. It opens with a student question on the difference between the variance and the standard deviation, which the instructor answers with the square root in the Euclidean distance. He then introduces the five point summary (minimum, Q1, median, Q3, maximum). On the Group 2 slide he writes the data in ascending order in red ink and works out the median position formula $\frac{n+1}{2}$ with the class, for 9 values and then for 10 values, and from it the quartile positions $\frac{n+1}{4}$ and $\frac{3(n+1)}{4}$. On the interquartile range slide he works through the slide's example (Q1 = 12.5, Q3 = 17.5, IQR = 5, QD = 2.5) and answers a question on when to use the quartile deviation. On the box and whisker plot slide he explains the box, the median line and the outlier fences $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$, with two student questions (why the median line is not in the middle of the box, and why 1.5). The part ends as he starts the outlier example on slide 16, finding the position of Q1 for 8 values. Slides 12, 13, 14, 08, 15 and 16 are on screen.

### Why the standard deviation takes a square root

[Q] [00:18:55] [slide 12] A student says the mathematical difference between the variance and the standard deviation is clear, but asks what the difference is in theory.

[A] [00:19:02] The instructor says the standard deviation comes from the idea of a distance. In the Euclidean distance between two points the squared differences are summed, and then a square root is taken:

$$d(x, y) = \sqrt{\sum_{i=1}^{n} (x_i - y_i)^2}.$$

The square root is taken because that gives the correct measure: the differences have already been squared and summed. Otherwise both measures are fine. When the deviations are squared and summed the result is a bigger number: if an actual deviation is 4, its square is 16, and that gives the impression that the deviation is much larger than it is. That impression should not arise, which is why the square root is usually taken. He adds that the variance is still a good measure.

[00:20:20] The student sums up: both definitions are the same, but the standard deviation is more accurate in technical terms. The instructor agrees.

[Note for the writer: "more accurate" is loose. The variance and the standard deviation carry exactly the same information, since one is the square of the other. The practical reason for the square root is the units: the variance is in squared units (marks squared, seconds squared), while the standard deviation is back in the units of the data, so it can be read on the same scale as the values and the mean. The instructor's example of a deviation of 4 showing up as 16 is the same point.]

[00:18:48 to 00:20:38] [slide 12] Slide 12, "Descriptive Statistics", is on screen during this exchange but its bullets are not read out. It says that a standard deviation describes scores in terms of distance from the mean; that an entire distribution can be described with just two numbers ($M$ and $s$); that reference to both allows the measurement scale to be reconstructed from these two numbers; and that means and standard deviations together are extremely useful descriptive statistics for characterising distributions. It shows two figures: (a) a bell curve with $\mu = 80$ and $\sigma = 8$ marked, and (b) a histogram of frequency $f$ against $x$ from 13 to 19, with $M = 16$ and arrows of $s = 2$ on each side of the mean.

### The five point summary

[00:20:32] [slide 13 from 00:20:38] The instructor moves on. Given data, there is a minimum value and a maximum value. For the median the data are written in ascending order, and the value exactly in the middle is the median. In the same ascending order the first, second and third quartiles are defined; the median is the second quartile, $Q_2$. So there are five values: the minimum, $Q_1$, the median ($Q_2$), $Q_3$ and the maximum. Slide 13, "Five point summary of Data", lists them: Minimum; Q1 (the first quartile, or the 25% mark); Median; Q3 (the third quartile, or the 75% mark); Maximum.

### Finding the median from its position

[00:21:37] [slide 13] He recalls that last time he gave the median in two cases: if the number of values is odd, the exact middle value is chosen; if it is even, there are two central values and their average is taken. He says one of the students had given him a single formula that covers both cases.

[Instructor asks] [00:22:21] He asks the class what that formula was.

[Class] [00:22:28] One student says $\frac{n-1}{2}$. The instructor repeats "$\frac{n-1}{2}$ or $\frac{n+1}{2}$". Another student starts on "10 plus 1 by 2". He asks a student to mute because of background noise.

[Q] [00:23:24] [slide 08 from 00:22:52] A student asks whether the data must always be sorted to calculate the median. The instructor says yes, it is the position he is asking about. [Class] Another student offers "$n + \frac{n+1}{2}$"; the instructor says that will not be correct. Students then give $\frac{n+1}{2}$, and he says that is the right one and that they will verify it with an example. He opens his tablet to write on the slide.

[00:24:10] [slide 08] He takes the Group 2 data from the slide (1, 15, 5, 5, 6, 3, 5, 2, 3) and writes it in ascending order in red ink: 1, 2, 3, 3, then 5, which occurs three times, so 5, 5, 5, then 6, then 15 [heard: "Fifty"]. There are 9 values. With 9 values he chooses the middle one, leaving four on each side: that is the value in the 5th position.

[00:25:10] With $n = 9$,

$$\frac{n+1}{2} = \frac{10}{2} = 5,$$

so the median is the element in the 5th position, "not the number 5, the position". Counting first, second, third, fourth, fifth gives the median, which here is 5. [on screen: red ink on slide 08: the sorted list $1, 2, 3, 3, 5, 5, 5, 6, 15$ with ticks over the values as he counts, the 5th value boxed and circled, "5th posi 5", "$n = 9$", "$\frac{n+1}{2} = \frac{10}{2} = 5$" with the 5 circled.]

[00:25:23] Then he adds one more value, 20, at the end. Now there are two middle values, in the 5th and 6th positions, and their average is taken: both are 5, so the median is again 5 [heard: "5 + 5 by two 10. OK, here also of course 10"]. To check that the formula still fits: now $n = 10$, so

$$\frac{n+1}{2} = \frac{11}{2} = 5.5.$$

A position of 5.5 lies between the 5th and the 6th positions, so the two numbers there are added and divided by two. It depends on the values: if the 5th value were 5 and the 6th were 6, the median would be 5.5. [on screen: ", 20" added after 15 in the sorted list; the line "$\frac{n+1}{2} = \frac{10}{2} = 5$" struck through, with "$n = 10$" (written as "n-10") and "$\frac{n+1}{2} = \frac{11}{2} = 5.5$" below it; at the top right, "$\frac{1}{2}(n+1)$ position".]

[Note for the writer: the instructor says the average of the two middle values is 10. It is $\frac{5 + 5}{2} = 5$; 10 is the sum before dividing by two. Checked: sorted, $1, 2, 3, 3, 5, 5, 5, 6, 15, 20$ has 5 in both the 5th and the 6th positions, so the median is 5. For the 9 values, the 5th of $1, 2, 3, 3, 5, 5, 5, 6, 15$ is 5. The ink "n-10" is the instructor's "$n = 10$".]

[00:26:59] So the rule to remember for the median: write the data in ascending order, then take the element in position $\frac{1}{2}(n+1)$:

$$\text{position of the median} = \frac{1}{2}(n+1).$$

### Quartile positions and the interquartile range

[Instructor asks] [00:26:59] [slide 13 from 00:27:12] From this, he says, it is easy to guess the formula for the quartiles. The first quartile is at 25%, the median at 50%, the third quartile at 75%. He asks what the formula for the first quartile will be.

[Class] [00:27:25] A student says one fourth. The instructor confirms:

$$\text{position of } Q_1 = \frac{1}{4}(n+1), \qquad \text{position of } Q_2 = \frac{1}{2}(n+1), \qquad \text{position of } Q_3 = \frac{3}{4}(n+1).$$

The minimum and the maximum are easy to find: the left-most and right-most values. Once the quartiles are found, the interquartile range is another measure of how the data vary:

$$\text{IQR} = Q_3 - Q_1,$$

the third quartile minus the first quartile.

[00:28:33] [slide 14 from 00:27:42] Slide 14, "Interquartile range (IQR) & Quartile Deviation (QD)", lists: it is a measure of variation; it is also known as the mid-spread, the spread in the middle 50%; it is the difference between the third and first quartiles; it is not affected by extreme values; $\text{IQR} = Q_3 - Q_1$. Its example is already in ascending order:

$$11,\ 12,\ 13,\ 16,\ 16,\ 17,\ 17,\ 18,\ 21.$$

Counting gives nine values. He reminds the class that the formula gives a position, not a value. The position of $Q_1$ is

$$\frac{1}{4}(n+1) = \frac{1 \cdot (9 + 1)}{4} = \frac{10}{4} = 2.5.$$

Position 2.5 lies between the 2nd and 3rd values, 12 and 13, so the two are averaged: $\frac{12 + 13}{2} = 12.5$. So $Q_1 = 12.5$ (he first says "2.5" and corrects himself to 12.5). The position of $Q_3$ is

$$\frac{3}{4}(n+1) = \frac{3 \cdot (9 + 1)}{4} = \frac{30}{4} = 7.5.$$

Position 7.5 lies between the 7th and 8th values, 17 and 18, so $Q_3 = \frac{17 + 18}{2} = 17.5$. He calls this the "second quartile" while computing it.

[00:29:40] The interquartile range is

$$\text{IQR} = Q_3 - Q_1 = 17.5 - 12.5 = 5.$$

The quartile deviation is half of it:

$$\text{QD} = \frac{\text{IQR}}{2} = \frac{5}{2} = 2.5.$$

The slide adds that the QD is the variation among the data in the central 50% of a data set. [on screen: slide 14 shows the same working, with a red arrow between 12 and 13 marked "$Q_1 = 12.5$" and a blue arrow between 17 and 18 marked "$Q_3 = 17.5$".]

[00:30:48] So from the positions of the first and third quartiles the interquartile range can be found, and from it the quartile deviation.

[Note for the writer: checked. $n = 9$; position of $Q_1 = 2.5$, between 12 and 13, $Q_1 = 12.5$; position of $Q_3 = 7.5$, between 17 and 18, $Q_3 = 17.5$; $\text{IQR} = 5$; $\text{QD} = 2.5$. The median is the 5th value, 16. The instructor says "second quartile" for the 3 by 4 step: it is the third quartile, $Q_3$, as the slide says. Averaging the two neighbours works here because the positions end in .5; a position such as 2.25 needs the interpolation the instructor turns to at the end of this part.]

[Q] [00:31:02] [slide 14] A student asks for which data sets the quartile deviation should be used, and for which the standard deviation.

[A] [00:31:13] The instructor says there is no fixed criterion. In his opinion the interquartile range is the better one. The quartile deviation is the variation among the data in the central 50% of the data set: it takes that central spread and divides it by two, so it describes only 50% of the data. He would rather use the interquartile range itself; in his opinion it is the best one.

[Note for the writer: the slide's own bullet gives the practical criterion: the IQR is "not affected by extreme values", because it uses only the middle half of the ordered data. The standard deviation uses every value and is pulled up by a single extreme value (as with the 15 in Group 2). So the IQR suits skewed data or data with outliers, and the standard deviation suits roughly symmetric data without outliers. The QD is the IQR halved, so the two carry the same information.]

### The box and whisker plot and the outlier fences

[Q] [00:32:12] [slide 15 from 00:32:12] As the instructor turns to the box and whisker plot [heard: "Box whisper"], a student asks him to explain the quartiles a little more.

[A] [00:32:18] He says the diagram gives a clear picture. There is the minimum value and the maximum value, then the first quartile, and the second quartile, which is the median [heard: "medium"], the middle; then the third quartile. The interquartile range is the length of the box, $Q_3 - Q_1$. These are the measurements to concentrate on.

[00:32:36] After that he wants to decide the outliers in the data. He multiplies the interquartile range by 1.5 and subtracts it from $Q_1$, which gives the point $Q_1 - 1.5\,\text{IQR}$. In the same way he finds $Q_3 + 1.5\,\text{IQR}$:

$$\text{lower fence} = Q_1 - 1.5\,\text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5\,\text{IQR}.$$

[00:33:37] Whatever data fall beyond these points are the outliers: abnormal data. Fixing the point $Q_1 - 1.5\,\text{IQR}$, the values to the left of it are outliers; the values beyond $Q_3 + 1.5\,\text{IQR}$ are outliers too.

[on screen: slide 15, "Box and Whisker plot": a box from $Q_1$ to $Q_3$ with a line at $Q_2$ nearer the $Q_1$ end, "$\text{IQR} = Q_3 - Q_1$" with a double arrow above the box, whiskers out to "Min" on the left and "Max" on the right, marks at $Q_1 - 1.5\,\text{IQR}$ and $Q_1 - 3\,\text{IQR}$ on the left and $Q_3 + 1.5\,\text{IQR}$ and $Q_3 + 3\,\text{IQR}$ on the right, and arrows labelled "Major Outlier" pointing past the $3\,\text{IQR}$ marks on each side.]

[Note for the writer: the instructor explains only the $1.5\,\text{IQR}$ fences. The slide also shows $3\,\text{IQR}$ fences, which he does not mention: values beyond $Q_1 - 3\,\text{IQR}$ or $Q_3 + 3\,\text{IQR}$ are the "major" (extreme) outliers, and values between the $1.5\,\text{IQR}$ and $3\,\text{IQR}$ marks are usually called mild outliers. In the common convention the whiskers stop at the most extreme data values still inside the $1.5\,\text{IQR}$ fences, and points beyond are drawn one by one; the slide's sketch runs the whiskers out to Min and Max beyond the fences.]

[Q] [00:34:26] A student asks why the $Q_2$ line in the diagram is not in the middle of the box but drawn towards $Q_1$, since $Q_2$ should be in the middle.

[A] [00:34:34] The instructor says it is not necessary: sometimes more of the numbers lie on one side, so it need not be exactly in the middle. He starts to check with some data. Another student points out that $Q_1$, $Q_2$ and $Q_3$ are not positions but values, and they can fall anywhere. The instructor agrees: these are data values, in ascending order. If the question were about positions, then the median position would come exactly in the middle; the values need not.

[Note for the writer: slide 14's data show it. $Q_1 = 12.5$, median $= 16$ (the 5th of 9 values), $Q_3 = 17.5$, so the median is $16 - 12.5 = 3.5$ above $Q_1$ but only $17.5 - 16 = 1.5$ below $Q_3$: in a box plot of these data the median line sits near the $Q_3$ end. The position of the median, 5, is exactly halfway between the positions 2.5 and 7.5.]

[Q] [00:35:13] A student asks why the multiplier is 1.5. The instructor does not answer it directly here; he says "for example, let us take this example" and moves to the next slide.

[Note for the writer: 1.5 is a convention from John Tukey, who introduced the box plot, not a value derived from the data. A common justification: for normally distributed data the $1.5\,\text{IQR}$ fences sit at about $\mu \pm 2.7\sigma$, so only about 0.7% of the values fall outside them. $3\,\text{IQR}$ is the stricter fence for extreme outliers.]

### Outlier detection: the example on slide 16

[00:35:28] [slide 16 from 00:35:18] Slide 16, "Detection of outliers", gives the data in ordered array "of the previous data":

$$11,\ 12,\ 13,\ 16,\ 16,\ 17,\ 17,\ 18.$$

The slide's next lines read "$Q_1 - 1.5\,\text{IQR} = 5$, 11 12 13 16 16 17 17 18, $Q_3 + 1.5\,\text{IQR} = 25$", and "As all the above data points lie in between $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$, the above data is free from Outliers/Extreme Values".

He starts with the five point summary. The minimum is 11 and the maximum is 18 [on screen: "min" written in red above 11 and "max" above 18]. Then $Q_1$: the position of $Q_1$ is $\frac{1}{4}(n+1)$. He counts the values, one to eight, so $n = 8$ and the position is

$$\frac{1}{4}(8 + 1) = \frac{9}{4}.$$

He first says this is "4.5, fifth position", then corrects himself to "9 by 4, 2.5" [on screen: "$\frac{1}{4}[8+1]$" at the top right, a struck-out line, then "2.5" beneath; lower down "$Q_1 = 4$" with the 4 struck through].

[Class] [00:36:31] Several students call out 2.25. The instructor thanks them and agrees: the position is 2.25.

[Note for the writer: $\frac{9}{4} = 2.25$, as the students say; "4.5" and "2.5" are slips. The slide's data are slide 14's nine values with the 21 left out, so $n = 8$ here, not 9. The slide's fences 5 and 25 are not from these eight values: they come from slide 14's quartiles, $Q_1 - 1.5\,\text{IQR} = 12.5 - 1.5(5) = 12.5 - 7.5 = 5$ and $Q_3 + 1.5\,\text{IQR} = 17.5 + 7.5 = 25$. For the eight values, with interpolation: $Q_1$ at position 2.25 is $12 + 0.25(13 - 12) = 12.25$; $Q_3$ at position $\frac{3}{4}(9) = 6.75$ is $17 + 0.75(17 - 17) = 17$; $\text{IQR} = 17 - 12.25 = 4.75$; fences $12.25 - 1.5(4.75) = 5.125$ and $17 + 7.125 = 24.125$. All eight values lie inside either pair of fences, so the slide's conclusion holds. The next part works through this on the slide.]

[00:36:44] This part ends here, as the instructor accepts 2.25 as the position of $Q_1$ and is about to work out its value; part 3 continues from 00:37:10.

## Part 3 of 6 (00:37:10 to 00:55:25)

This part works the outlier example on slide 16 by hand. The data are the ordered values 11, 12, 13, 16, 16, 17, 17, 18 (eight values). The instructor finds the first quartile at position 2.25 by interpolating between the second and third values, getting $Q_1 = 12.25$; finds $Q_3 = 17$ at position 6.75; and gets $\text{IQR} = 4.75$. Students ask several questions about the interpolation, and one asks why the multiplier is 1.5; the instructor answers with the box and whisker plot on slide 15, where $3 \times \text{IQR}$ marks major outliers. A student confirms that the fences, 5.125 and 24.125, lie outside the data, so there are no outliers. The instructor then starts Practice Problem Q.1 (noise levels of 77 office workers, slide 17), reads the answers from slide 18, mixes up the range and the IQR and corrects himself, and works out $Q_1 = 57.8$ with the class. The part ends as he starts on $Q_3$.

### Quartiles by interpolation: finding $Q_1$ at position 2.25

[00:37:10] [slide 16] The instructor is working on slide 16, "Detection of outliers". Its first line reads "Data in Ordered Array of the previous data: 11 12 13 16 16 17 17 18". In part 2 he wrote $\frac{1}{4}[8 + 1]$ at the top right and found that the position of $Q_1$ is $\frac{9}{4} = 2.25$. Over the 11 he has written "min", and over the 18 "max". He says people work this problem in two ways, and he will fix one. According to the textbook, $Q_1$ must sit exactly at position 2.25. Position 2.25 lies between the second and the third value.

[00:38:00] He first says he will add the two values, $13 + 12 = 25$, and divide by 4 instead of 2, "because it is 2.25, not 0.5", giving $\frac{25}{4}$. [Class] Students give 6.25. [00:38:55] A student asks whether it was 6.75. [00:38:57] The instructor stops: dividing the sum by 4 is not correct. [00:39:09] The answer is 12.25, which lies between 12 and 13. [Note for the writer: $\frac{13 + 12}{4} = 6.25$ is wrong; a quartile must lie between the two values it falls between, here between 12 and 13. The instructor drops this at once. The interpolation he then uses is $12 + \frac{13 - 12}{4} = 12.25$.]

[Q] [00:39:24] A student says that here the position came out as 2.25, but asks what to do if it came out as something awkward, like 2.3, that is hard to work with.
[A] Another student replies that this cannot happen: you only ever divide by 4 for quartiles, so the fractional part is a multiple of 0.25. The instructor agrees and says the class wants a general formula, and starts writing $13 - 12$. [Note for the writer: the student is right for this convention. The position is $\frac{k(n+1)}{4}$ with $k = 1, 2, 3$ and $n + 1$ a whole number, so its fractional part is always 0, 0.25, 0.5 or 0.75.]

[Q] [00:39:51] A student who missed it asks how 12.25 came about.
[A] [00:39:57] The instructor explains: 12 is in the second position and 13 in the third [on screen: he writes "2nd 2.25th 3rd" with 12 and 13 below, underlined]. The question is what number sits in position 2.25. Exactly in the middle, at position 2.5, it would be 12.5. For position 2.25 he subtracts the two values and divides by 4, $\frac{13 - 12}{4} = \frac{1}{4}$, and adds that to the lower value:

$$Q_1 = 12 + \frac{13 - 12}{4} = 12 + 0.25 = 12.25.$$

[On screen: "$\frac{[13 - 12]}{4} = \frac{1}{4}$", "$12 + .25 =$" and "$Q_1 = 12.25$".] The student says they have it.

[Note for the writer: the general rule is: if the position is $k + f$, where $k$ is the whole part and $f$ the fractional part, then
$$Q = x_{(k)} + f\,\bigl(x_{(k+1)} - x_{(k)}\bigr),$$
where $x_{(k)}$ is the $k$-th value in order. Here $k = 2$, $f = 0.25$, so $Q_1 = 12 + 0.25 \times (13 - 12) = 12.25$. "Divide the gap by 4" is the same as multiplying by $f$ only when $f = 0.25$; for a position ending in .75 the gap is multiplied by 0.75.]

[Q] [00:40:47] A student asks: suppose the second value were 12 and the third 14; with position 2.25, what would the value be?
[A] [00:41:03] The instructor uses the same formula: $\frac{14 - 12}{4} = \frac{2}{4} = \frac{1}{2} = 0.5$, and adds that to 12 instead of 0.25, giving $12 + 0.5 = 12.5$. [On screen: "12 14", "$\frac{14 - 12}{4} = \frac{2}{4} = 0.5$" and "$12 + 0.5 = 12.5$".] [Class] Students give 12.5. [Note for the writer: correct, $12 + 0.25 \times 2 = 12.5$.]

### Finding $Q_3$ and the interquartile range

[00:41:39] [slide 16] Similarly for $Q_3$: the position is $\frac{3}{4}$ times $(8 + 1)$ [heard: "3 by 4 times 1 ... 1 + 1 is 9"], that is $\frac{3}{4} \times 9 = \frac{27}{4} = 6.75$. [Class] A student gives 6.75. [On screen: "$\frac{3}{4} \times (9) = \frac{27}{4} = 6.75$".]

[00:42:04] Position 6.75: counting one, two, three, four, five, six, the sixth value is 17 and the seventh is 17. Between 17 and 17 every number is 17, so $Q_3 = 17$ [heard: "70", twice; he means 17]. With $Q_3 = 17$ and $Q_1 = 12.25$ [he says 12.5 here, a slip of the tongue], the interquartile range [heard: "IQBAL"] is

$$\text{IQR} = Q_3 - Q_1.$$

[On screen: "$Q_3 = 17$", "$\text{IQR} = Q_3 - Q_1 = 17 - 12.25 = 4.75$".]

[Q] [00:42:51] A student says the $Q_3$ position, 6.75, lies between 17 and 17, close to the seventh position. When finding $Q_1$ they divided by 4; so why not multiply by $\frac{3}{4}$ here?
[A] [00:43:18] The instructor says he applies the same thing: $\frac{17 - 17}{4} = 0$, and adds that to the previous value, $17 + 0 = 17$, just as he added 0.25 to the previous value to get 12.25. [Note for the writer: the student's instinct is right. For a position ending in .75 the gap is multiplied by 0.75, not divided by 4: $Q_3 = x_{(6)} + 0.75\,(x_{(7)} - x_{(6)}) = 17 + 0.75 \times 0 = 17$. Here the gap is 0, so both ways give 17, but in general "divide by 4" gives the wrong answer for a .75 position.]

[00:43:54] He adds a general point: if the two values on either side are the same, then whatever you are computing (the median, $Q_3$ or anything else), the result is that value. For example, if the third value were 12 instead of 13, with 12 in both places, $Q_1$ would be 12. A student restates it: no matter what position comes out, if the two numbers are the same, take that number. The instructor agrees.

[00:44:39] [Instructor asks] What is the interquartile range here, $Q_3 - Q_1$? [Class] Students give 4.5, 4.7 and 4.75. The instructor confirms 4.75 and writes "4.75 ×" and "1.5" at the bottom left of the slide: the next step is to multiply 4.75 by 1.5. [Note for the writer: $\text{IQR} = 17 - 12.25 = 4.75$. The next steps, not finished on screen here, are $1.5 \times 4.75 = 7.125$, the lower fence $Q_1 - 1.5\,\text{IQR} = 12.25 - 7.125 = 5.125$, and the upper fence $Q_3 + 1.5\,\text{IQR} = 17 + 7.125 = 24.125$. A student quotes exactly these two numbers at 00:51:41.]

### Why 1.5 times the IQR, and major outliers

[Q] [00:45:18] A student asks why 1.5: is there a reason for using 1.5?
[A] [00:45:22] [slide 16, then slide 15 from 00:45:48] The instructor says it is a very valid question. 1.5 times the IQR is a standard measure that is usually taken and is accepted universally. The values below $Q_1 - 1.5\,\text{IQR}$ (and above $Q_3 + 1.5\,\text{IQR}$) are what we call outliers. If you want to include more of your data values, you can change the multiplier: he first says decrease, then corrects himself to increase. If, instead of 1.5, you multiply the IQR by 3, the values beyond those limits are called **major outliers** (slide 15 marks $Q_1 - 3\,\text{IQR}$ and $Q_3 + 3\,\text{IQR}$, with arrows labelled "Major Outlier" pointing outward to the min and max). [00:46:23] If you want to narrow down which values count, you can increase the number further: you could multiply by 4 and add, and narrow it down even more. But 1.5 is the standard value that is always followed; these are standard numbers fixed for measurement.

[Note for the writer: a larger multiplier moves the fences further out, so fewer values are flagged and more of the data is kept, which is what "include more of my data" means. In common usage (Tukey's fences), values beyond $1.5\,\text{IQR}$ but within $3\,\text{IQR}$ of the box are mild outliers, and values beyond $3\,\text{IQR}$ are extreme outliers; the slide calls the latter major outliers. A multiplier of 4 is not a standard choice; it is the instructor's illustration.]

### Does every data set have outliers?

[Q] [00:46:51] A student asks whether this means every data set has outliers, which is not true: there may be data without them. Looking at the box plot, it seems to say the data have outliers before $Q_1 - 1.5\,\text{IQR}$. So why the contradiction?
[A] [00:47:13] The instructor first asks the student to repeat the question. He then explains that $Q_1 - 1.5\,\text{IQR}$ is only the limit: values beyond it are outliers. It is possible for a data set to have none. [00:48:01] Another student adds that the slide is a general representation. [00:48:02] The instructor says that only if there are numbers beyond the limits are they outliers; the set of outliers can also be an empty set. The student accepts this.

### Why 12.25 and not the average 12.5

[Q] [00:48:15] [slide 15, then slide 16 from 00:48:42] A student says $Q_1$ is at $\frac{1}{4}$ of the number of elements, $\frac{1}{4} \times 9 = 2.25$ [heard: "2.14 into 9"], so $Q_1$ lies between the second and third positions. Then it should be $\frac{12 + 13}{2} = 12.5$, the average of the two. Why take 12.25?
[A] [00:48:45] The instructor says the position is 2.25 and the second position holds 12. [00:49:21] Being at 2.25 rather than halfway is taken care of by the formula $\frac{13 - 12}{4}$: the gap is 1, so a quarter of it, $\frac{1}{4}$, is added. If the third value were larger, say 14, then $\frac{14 - 12}{4} = \frac{2}{4}$, and you would add 0.5 instead of 0.25 because of that larger number. He says the class can do the rest of these themselves once he has shown the formula, and that he will do one complete problem.

[Note for the writer: averaging the two neighbours is right only at a position ending in .5. On slide 14, with the nine values 11, 12, 13, 16, 16, 17, 17, 18, 21, the $Q_1$ position was $\frac{1 \cdot (9 + 1)}{4} = 2.5$, so $Q_1 = \frac{12 + 13}{2} = 12.5$ there; the student may be remembering that. Slide 16 has eight values (the 21 is gone), so the position is $\frac{8 + 1}{4} = 2.25$ and $Q_1 = 12.25$.]

### Where outlier detection is used

[Q] [00:50:25] A student asks where these problems are used in real work, for instance to identify outliers when you have a data set [unclear: the question includes words heard as "in Ndr", and the instructor's first reply is heard as "Wilp"].
[A] [00:50:39] The instructor says that with a data set, this is a very big part of the work at the **pre-processing** stage. The data will be raw, so you pre-process it: you identify the outliers, normalise the data and reduce the noise. Seeing the outliers and removing them is one of those steps, and this method is useful for it.

### The fences in the slide 16 example lie outside the data

[Q] [00:51:36] A student says that in the previous problem the fences came out as 5.125 and 24.125. These are outside the range of the data, so the data have no outliers, right?
[A] [00:51:53] The instructor confirms: exactly.

[Note for the writer: correct. With $Q_1 = 12.25$, $Q_3 = 17$, $\text{IQR} = 4.75$: $12.25 - 1.5 \times 4.75 = 5.125$ and $17 + 1.5 \times 4.75 = 24.125$. All eight values, 11 to 18, lie between them, so there are no outliers, which matches slide 16's conclusion "free from Outliers/Extreme Values". The fences printed on slide 16, "$Q_1 - 1.5\,\text{IQR} = 5$" and "$Q_3 + 1.5\,\text{IQR} = 25$", come from slide 14's nine-value data ($Q_1 = 12.5$, $Q_3 = 17.5$, $\text{IQR} = 5$: $12.5 - 7.5 = 5$ and $17.5 + 7.5 = 25$), not from the eight values worked here.]

### Practice Problem Q.1: noise levels of 77 office workers

[00:51:24] [slide 17] The instructor reads the problem: a sample of 77 individuals working at a particular office was selected, and the noise level (dBA) experienced by each is given. The 77 values, already in ascending order, are on slide 17 in six rows (13 values in each of the first five rows, 12 in the last), from 55.3 up to 83.0.

[00:51:59] The tasks: (a) find the arithmetic mean, standard deviation, variance and interquartile range [heard: "inter quadratic range"]; (b) draw the box and whisker plot, the diagram shown earlier; (c) comment on the outliers, if any. The data are already in ascending order, so nothing needs doing there. For the arithmetic mean there are 77 values: add them all and divide by 77. The standard deviation and variance the class already knows how to compute. [slide 18 from 00:52:42] He reads the results: the variance is 60.88 [heard: "16.88"], and the standard deviation is its square root. Slide 18 gives arithmetic mean 64.89 dBA, standard deviation 7.80 dBA, variance 60.88 (dBA)$^2$, IQR 12.60 dBA, and a box and whisker plot of the noise levels on an axis from 55 to 80-odd.

He then says the "interquartile range" is 12.6 because the maximum is 83 and the minimum 55.3. [00:53:05] He corrects himself: max minus min is what he called the **range**, not the interquartile range. The interquartile range is different: you compute $Q_1$, $Q_2$ and $Q_3$, and then $Q_3 - Q_1$ is the interquartile range.

[Note for the writer: two separate points. First, the range is $83.0 - 55.3 = 27.7$, not 12.6; 12.6 is the IQR on slide 18, $70.4 - 57.8 = 12.6$. Second, checked from the 77 values: the sum is 4996.3, the mean $\frac{4996.3}{77} = 64.887 \approx 64.89$; the sample variance (dividing by $n - 1 = 76$) is 60.88 and the sample standard deviation $\sqrt{60.88} = 7.80$, which match slide 18. The population versions (dividing by 77) would be 60.09 and 7.75. Slide 18 also shows the lower fence, which belongs to part 4 of the lecture.]

### Finding $Q_1$ for the noise data

[00:53:42] [slide 17] He decides to compute $Q_1$ on the slide and asks the class to help. [Instructor asks] What is the position? There are 77 values. [Class] Students say one by four, then 78 by 4. [00:54:05] The instructor agrees: the position of $Q_1$ is

$$\frac{1}{4}(77 + 1) = \frac{78}{4} = 19.5.$$

[On screen: "$\frac{77 + 1}{4} = \frac{78}{4} = 19.5$", with 19.5 boxed.] He first says 9.5 and corrects himself to 19.5 when the class says it.

[00:54:16] Position 19.5 lies between the 19th and 20th values. A student reads them off: the 19th value is 57.8 and the 20th is also 57.8. [00:54:38] The instructor counts where the 19th value falls: [Instructor asks] how many values are in each row? He counts the first row up to 12 and [Class] students say 13. With 13 in the first row, the second row holds positions 14, 15, 16, 17, 18, 19, 20 and so on, so the 19th and 20th values are both 57.8 in the second row. Then

$$Q_1 = \frac{57.8 + 57.8}{2} = 57.8.$$

[On screen: "$Q_1 = 57.8$".] [Note for the writer: correct. Counting the sorted values: positions 14 and 15 are 56.8, 16 to 18 are 57.0, and 19 to 21 are 57.8. So $x_{(19)} = x_{(20)} = 57.8$ and $Q_1 = 57.8$; as he said a few minutes earlier, when both neighbours are equal the quartile is that value.]

[00:55:25] He moves on to $Q_3$: its position is $\frac{3}{4} \times 78$. The part ends here, before the multiplication. [Note for the writer: $\frac{3}{4} \times 78 = 58.5$, and the 58th and 59th values are both 70.4, so $Q_3 = 70.4$ and $\text{IQR} = 70.4 - 57.8 = 12.6$; part 4 carries this on.]

## Part 4 of 6 (00:55:39 to 01:12:31)

This part finishes Practice Problem Q.1 (noise levels of 77 office workers): the third quartile, the interquartile range, the lower and upper fences, and the conclusion that there are no outliers. Students then ask why this quartile was found by averaging two values when the earlier one used a quarter step, what happens when a fence falls inside the data, whether the box plot is the usual way to find outliers, whether calculators are allowed in the exam, whether $Q_1 - 3\,\mathrm{IQR}$ has a name, and how variance is computed for very large data sets. The remaining practice problems (Q.2 and Q.5) are shown briefly and left for the class. The Session 2 deck then opens and probability theory begins: random experiment, sample space, event (including the null event), complement, union, intersection and mutually exclusive events, all on the roll of one die.

### Practice Problem Q.1: the third quartile

[00:55:39] [slide 17] The class is finding the position of the third quartile, $\frac{3}{4} \times 78$ [on screen, red ink on slide 17: $\frac{3}{4} \times 78$ and below it $58.5$]. A student offers 52.5 and the instructor says it is incorrect; other students give 58.5, and the instructor confirms it: the third quartile sits at position 58.5.

[00:55:43] [slide 17] To find the value at position 58.5 he asks how many values are in each row of the slide, and a student answers thirteen. He counts four rows of thirteen (52 values), then counts on along the fifth row: 53, 54, 55, 56, 57, and so on. Students call out 70.4. The values in positions 58 and 59 are both 70.4, so

$$Q_3 = \frac{70.4 + 70.4}{2} = 70.4.$$

[on screen, red ink on slide 17: $Q_1 = 57.8$, $Q_3 = 70.4$.]

[Note for the writer: the 58th and 59th values are indeed both 70.4, with each full row holding 13 values, as the instructor counts. The slide prints all 77 values (rows of 13, 13, 13, 13, 13 and 12; the first row has 56.1 six times, confirmed from an enlarged frame). So $Q_1 = 57.8$ (positions 19 and 20) and $Q_3 = 70.4$ (positions 58 and 59), and the results on slide 18 come out exactly: mean $64.89$, sample standard deviation $7.80$, sample variance $60.88$.]

### Practice Problem Q.1: the interquartile range and the fences

[00:56:14] [slide 17, then slide 18 from 00:56:28] He repeats that $Q_1 = 57.8$ and $Q_3 = 70.4$. To decide on outliers he needs the lower limit, and for that he needs the interquartile range (IQR). He first says the IQR is 17.4, then works it out on the slide as

$$\mathrm{IQR} = Q_3 - Q_1 = 70.4 - 57.8 = 12.6.$$

[on screen, red ink at the bottom left of slide 17: $70.4 - 57.8 = 12.6$, written as a column subtraction.] [Note for the writer: 17.4 was a slip; the IQR is $12.6$, as written on the slide.]

The lower fence is found by multiplying the IQR by 1.5 and subtracting the result from the first quartile [slide 18]:

$$Q_1 - 1.5\,\mathrm{IQR} = 57.8 - 1.5(12.6) = 57.8 - 18.9 = 38.9.$$

[Checked: $1.5 \times 12.6 = 18.9$ and $57.8 - 18.9 = 38.9$.]

[00:57:18] [slide 18, then slide 17 from 00:57:42] He says the 38.9 works out [unclear: a few words about where 38.9 lies].

[Q] [00:57:25] A student asks why, in the previous example (where the values 12 and 13 were involved), the instructor divided by 4, while here he divides by 2.
[A] The instructor explains that it depends on the position. In the earlier example the position was 2.25, a quarter of the way from the 2nd value (12) to the 3rd value (13), so the quarter step gave $12 + \frac{13 - 12}{4} = 12.25$. Here the position is 19.5, exactly halfway between two values, so he takes their average, dividing by 2. The student says that settles it: the method follows from the position.

[00:58:02] [slide 18, then slide 19 from 00:58:14] He returns to the fences. The first is $Q_1$ minus $1.5\,\mathrm{IQR}$, the lower limit for deciding outliers. In the same way the upper fence is $Q_3$ plus $1.5\,\mathrm{IQR}$:

$$Q_3 + 1.5\,\mathrm{IQR} = 70.4 + 1.5(12.6) = 70.4 + 18.9 = 89.3.$$

[Checked: $70.4 + 18.9 = 89.3$.]

In the data the minimum value is 55.3 and the maximum value is 83.0. The fences are 38.9 and 89.3, and both extremes lie inside them [slide 19: $38.9 < 55.3 \le x \le 83.0 < 89.3$; red ink underlines 38.9 and 89.3]. Therefore there are no outliers in the given data.

### Questions on the fences and outliers

[Q] [00:58:50] A student asks what happens if the lower fence and upper fence fall between the minimum value and the maximum value. (The student first says "Q1 and Q2" and then corrects it to the fences.)
[A] [00:59:11] [slide 19] Then some values are outliers. For example, if the lower fence were 52, all values less than 52 would be outliers [on screen, red ink on slide 19: $52$, underlined]. The student suggests a lower fence of 59 instead, and the instructor takes it: with a lower fence of 59, every value from the start of the list up to 58.8 would be an outlier [slide 17 from 00:59:32; the pointer rests on the 58.8 at the start of the third row]. That does not happen here, he adds, and one can feel from the data themselves that these values are not outliers.

[Q] [01:00:00] A student asks whether the box plot is the common method to identify outliers in data.
[A] [01:00:18] The instructor says yes, exactly. These ideas about outliers are taken from statistics, and they also appear in the mathematics foundation course [heard: "mathematical foundation, elementary, sorry, foundation mathematics"], so they are the same there. These methods are useful when deciding outliers.

[Q] [01:00:42] [slide 18 from 01:00:12] A student checks the conclusion: if the upper and lower fences fall within the range from the minimum to the maximum, then all values lower than the lower fence and all values higher than the upper fence are outliers.
[A] The instructor confirms: outliers, exactly.

[Q] [01:00:59] [slide 19, then slide 20 from 01:00:58 and slide 21 from 01:01:08] A student starts another question [unclear: the question itself is not heard].
[A] The instructor suggests working through the practice problems later to decide such cases. More practice problems are given in the slides, and the class can work them out themselves. [Slide 20: Practice Problems Q.2, total fat in grams per serving for a sample of 20 chicken sandwiches from fast-food chains: 7, 8, 4, 5, 16, 20, 20, 24, 19, 30, 23, 30, 25, 19, 29, 29, 30, 30, 40, 56; (a) compute the mean, median, first quartile and third quartile; (b) compute the variance, standard deviation, range and interquartile range, and say whether there are any outliers; (c) are the data skewed, and if so how; (d) what conclusions can be reached about the total fat of chicken sandwiches. Slide 21: Practice Problem Q.5, waiting times in minutes of 15 customers during the noon to 1:00 p.m. lunch hour at a bank branch in a commercial area: 4.21, 5.55, 3.02, 5.13, 4.77, 2.34, 3.54, 3.20, 4.50, 6.10, 0.38, 5.12, 6.46, 6.19, 3.79; and at a branch in a residential area: 9.66, 5.90, 8.02, 5.79, 8.73, 3.82, 8.01, 8.35, 10.49, 6.68, 5.64, 4.08, 6.17, 9.91, 5.47; (a) list the five number summaries of both; (b) construct box and whisker plots and describe the shape of each distribution; (c) state the similarities and differences between the two distributions. Neither is worked in class.]

Logistics: calculators may be used in the examination [unclear: the instructor says "non-programmable, programmable calculators", most likely meaning non-programmable ones]. (From [Q] [01:01:20], a student asking whether calculators are allowed in the examinations.)

[Q] [01:01:40] [slide 21, then a file window from 01:01:38] A student asks: $Q_1 - 1.5\,\mathrm{IQR}$ is called the lower fence; is there a name for $Q_1 - 3\,\mathrm{IQR}$, the one used for finding major outliers [heard: "major outlets", "max out players"]?
[A] The instructor says there is no specific name for it. The student checks that "lower fence" by default always means $Q_1 - 1.5\,\mathrm{IQR}$, and the instructor confirms: yes, always.
[Note for the writer: some textbooks do name these. $Q_1 - 1.5\,\mathrm{IQR}$ and $Q_3 + 1.5\,\mathrm{IQR}$ are then the inner fences, and $Q_1 - 3\,\mathrm{IQR}$ and $Q_3 + 3\,\mathrm{IQR}$ the outer fences; a value beyond an inner fence is a mild outlier and a value beyond an outer fence an extreme outlier. This was not said in class.]

[01:02:37] [file window; the instructor opens the Session 2 deck] The instructor says the class will now touch a little on probability theory.

### Question: variance for very large data sets

[Q] [01:02:49] [slide 22 from 01:02:38] Before moving on, a student asks about calculating the variance and standard deviation when there are very many data points, say 200 values: one must compute the mean, subtract it from each value, square, add up and divide by $n - 1$. It is doable but very lengthy. Is there a simpler way? (The instructor first asks whether the student means questions in the exam; the student says no, in the real world.)
[A] [01:03:30] The instructor says real data will run to millions of values, not 200, so one uses Python: standard functions for these are available, and it cannot be done by hand. There are no other formulas; the basic formulas taught here are what is implemented in those languages. A classmate adds that Python libraries are used for this. [01:03:58] The instructor explains that what the class studies here, in Mathematical Foundations for Machine Learning and in Introduction to Statistical Methods, are the basic calculations behind the implemented functions. In practice nobody computes them by hand.

### Probability: the Session 2 deck

[01:02:38] [slide 22] The Session 2 deck opens in presenter view [on screen: the title slide "Introduction to Statistical Methods, ISM Team"; the next slide preview reads "Session 2: Axioms of Probability, Probability basics, Mutually exclusive and Independent events"; the deck has 41 slides].

[01:04:35] [slide 23 from 01:04:44] The instructor says the class is now moving to probability theory. [Slide 23: Module 1 (Basic Probability and Statistics), contact session CS-2: axioms of probability, mutually exclusive and independent events, problem solving to understand basic probability concepts; references T1 and T2.]

### Random experiment

[01:04:53] [slide 23, then slide 24 from 01:04:52 and slide 25 from 01:05:40] Before probability itself, the class must understand the term **random experiment**: an experiment whose outcome is not known beforehand. Examples are tossing a coin and throwing a die. If a coin is biased so that it always lands heads, tossing it is not a random experiment, because the outcome is known: it is always heads. A random experiment is one whose outcome is not known in advance. [Slide 24 lists further examples, not discussed aloud: flip a coin (heads or tails?); walk to a bus stop (how long until a bus arrives?); give a lecture (how many students are listening?); transmit one of a collection of waveforms over a channel (what waveform arrives at the receiver, and which waveform does the receiver identify as the one transmitted?). Slide 25 gives the definition, "any action whose outcome is not known in advance", and the examples of counting how many times a word or a combination of words appears in the text of "King Lear" or a text of Confucius, pulling a card from a deck, and monitoring three consecutive phone calls through a telephone switching office and classifying each as a voice call (v) or a data call (d).]

### Sample space

[01:06:00] [slide 26 from 01:05:50] The second term is the **sample space**: the set of all outcomes of a random experiment. When a die is thrown there are six outcomes, 1, 2, 3, 4, 5 and 6, so the sample space is

$$S = \{1, 2, 3, 4, 5, 6\}.$$

When a coin is flipped, the sample space is $\{H, T\}$, heads and tails. When an integrated circuit is manufactured and tested to see whether it meets its quality objectives, there are two outcomes, accepted and rejected, so the sample space is $S = \{a, r\}$.

### Event, and the null event

[01:07:03] [slide 27 from 01:06:52] Next is the **event**: any subset of the sample space. An event is a set of outcomes, which means it is a subset of the sample space. This includes the empty set: the null event, which means nothing happens, no event. It also includes the set of all outcomes. [Slide 27 adds: each time the experiment is run, a given event $A$ either occurs, if the outcome is an element of $A$, or does not occur, if it is not.]

For example, when a die is thrown, define the event as getting 7 and 8. That is a null outcome, because it cannot happen at all.

[Instructor asks] [01:08:06] What is the probability of getting 7 and 8 when a die is thrown?
[Class] Zero.

The instructor confirms: zero, because it cannot happen.

[01:08:21] [slide 26 from 01:08:32] He repeats that an event is a subset of the sample space of the random experiment, and asks for an event from throwing a die.

[Instructor asks] [01:08:21] Name one event when a die is thrown.
[Class] Getting 4; an odd number; an even number; getting a number lower than 4.

[01:08:47] He takes these: getting 4, and a number lower than 4, which is $\{1, 2, 3\}$. All of these are events, because each is a subset of the sample space. Even the whole set $\{1, 2, 3, 4, 5, 6\}$ is an event: the event of getting one of the numbers 1 to 6. Events include the null set as well as the set of all outcomes.

### Complement of an event

[01:08:47] [slide 28 from 01:09:12] Next he defines the **complement** of an event. Picture the whole sample space as a rectangle and the event $A$ as a circle inside it. The complement of $A$ is the set of all elements that are not in $A$. He takes the event a student gave: all numbers less than 4, $A = \{1, 2, 3\}$ [slide 26 from 01:09:42].

[Instructor asks] What is the complement of the event $A = \{1, 2, 3\}$?
[Class] 4, 5, 6.

[01:09:51] He confirms: $A^c = \{4, 5, 6\}$, the outcomes not in $A$.

[01:09:59] [slide 28 from 01:10:04] Reading the slide: the complement of an event $A$ is the event consisting of all sample points that are not in $A$. It is written with a superscript $c$ [heard: "super fix C"]: $A^c$.

### Union and intersection

[01:09:59] [slide 29 from 01:10:10] Events can be thought of as sets, and that helps, because the mind easily pictures sets as Venn diagrams, so events are easy to visualise this way. The **union** of two events $A$ and $B$, written $A \cup B$, is the whole region covered by the two circles: the event containing all sample points that are in $A$ or $B$ or both.

[01:10:59] The **intersection** of $A$ and $B$, written $A \cap B$, is the set of sample points that are in both $A$ and $B$: the area where the two circles overlap.

### Mutually exclusive events

[01:10:59] [slide 30 from 01:11:12] Another important term is **mutually exclusive events**. Two events are mutually exclusive when their intersection is empty, so they do not intersect:

$$A \cap B = \varnothing.$$

The simple example is flipping a coin: event $A$ is getting heads and event $B$ is getting tails [heard: "getting one"]. A coin cannot give both at the same time, so $A$ and $B$ are mutually exclusive. [Slide 30 also says: when one event occurs, the other cannot occur.]

[Instructor asks] [01:11:59] [slide 26 from 01:12:00] Name some mutually exclusive events in the sample space $\{1, 2, 3, 4, 5, 6\}$.
[Class] An odd number and an even number.

[01:12:08] He confirms: $\{1, 3, 5\}$ and $\{2, 4, 6\}$ are mutually exclusive. Then he gives events that are not mutually exclusive: $\{1, 2, 3, 4\}$ and $\{4, 5, 6\}$, or $\{1, 2, 3, 4\}$ and $\{3, 4, 5, 6\}$. Their intersection is not empty ($\{4\}$ in the first case, $\{3, 4\}$ in the second), so they are not mutually exclusive. Mutually exclusive means the intersection must be empty.

(The part ends here, at 01:12:31, at the close of this sentence. The next part continues with the classical definition of probability.)

## Part 5 of 6 (01:12:50 to 01:30:02)

This part covers the three definitions of probability in the Session 2 deck. The instructor gives the classical definition (favourable outcomes over possible outcomes) and works two die examples, then the empirical definition and the law of large numbers, with a coin. Students ask whether a sample space can have one element, and how empirical probability differs from true probability. He then gives the axiomatic definition (three axioms), the scale from 0 to 1, the general addition rule and the complement rule, puts off independent events until after some problems, and starts Example 1: which assignments of probability to four outcomes are permissible. The part ends while part (d) of Example 1 is being settled and part (e) is about to start.

### The classical definition of probability

[01:12:50] [slide 31] The instructor defines the probability of an event. An event was defined a moment earlier as any subset of the outcomes. In the classical approach,

$$P(\text{event}) = \frac{\text{number of favourable outcomes}}{\text{total number of possible outcomes}}.$$

He adds that the empirical probability on the next slide is the number of times the event occurs divided by the total number of observations, and says the two are one and the same.

[Note for the writer: the two definitions are not the same thing. The classical one counts outcomes and assumes every outcome is equally likely; it needs no experiment. The empirical one is a relative frequency taken from trials that were actually run. The law of large numbers (below) is what links them: over many trials the empirical value comes close to the classical one. The instructor makes the same claim again at 01:19:58, and a student gives the correct distinction at 01:21:08.]

[01:13:53] [slide 26] He goes back to the die: the sample space is $S = \{1, 2, 3, 4, 5, 6\}$. Take the event $A$ of getting an odd number, $A = \{1, 3, 5\}$ [heard: "two, one or three or five"].

[Instructor asks] What is the probability of this event?

[01:14:06] Three outcomes are favourable and there are six outcomes in all, so

$$P(A) = \frac{3}{6} = \frac{1}{2}.$$

[Instructor asks] [01:14:06] He asks the class for another event.

[Class] [01:14:32] A student suggests an event of numbers less than some value [unclear: the captions read "less than two"; from what is written next it is most likely "less than five"].

[01:14:35] The instructor takes the event of getting a number less than five, $A = \{1, 2, 3, 4\}$ [on screen: written in red under the slide, "A = {1, 2, 3, 4}. Prob A = 4/6 = 2/3"]. Four outcomes are favourable out of six:

$$P(A) = \frac{4}{6} = \frac{2}{3}.$$

So the probability of an event is found in this way: favourable divided by possible. [Slide 29, union and intersection, is on screen for a few seconds at 01:15:14 and is not discussed.]

### The empirical definition and the law of large numbers

[01:15:20] [slide 32] The slide calls empirical, or relative frequency, probability the second type of objective probability: the number of times an event occurs as a proportion of a known number of trials, or the fraction of the time similar events happened in the past:

$$\text{empirical probability} = \frac{\text{number of times the event occurs}}{\text{total number of observations}}.$$

The instructor says the formula is there to know and is not very important, but the law on the slide is very important. **Law of large numbers:** over a large number of trials, the empirical probability of an event will approach its true probability.

[Instructor asks] [01:15:37] He asks what this means, and starts with a coin [heard: "tossing at the iron"]: what is the probability of getting heads?

[Class] [01:16:05] Students answer one, fifty percent, and 0.5.

[01:16:06] The instructor confirms: one favourable outcome, two possible outcomes, so the probability is $\frac{1}{2}$.

[Instructor asks] [01:16:10] Using this example, can someone explain the law of large numbers?

[Class] [01:16:21] A student says that if the experiment is repeated many times, say 100 or 1000, the result will be exactly one half.

[01:16:25] The instructor agrees. When the experiment is done only five times with an unbiased coin, it can happen that all five tosses give heads, or four heads and one tail. One should not be puzzled by that. The thing to do is to increase the number of trials, to 100, 1000 and so on; as the number grows, the proportion of heads tends to the actual probability. That is the law of large numbers.

[Note for the writer: the student's "exactly one half" is too strong, and the instructor's "tend to" is the right word. Over 1000 tosses the proportion of heads will be close to 0.5 but is rarely exactly 0.5; the law says the proportion gets closer to 0.5 as the number of tosses grows.]

### Questions: a sample space with one element; empirical and true probability

[Q] [01:17:17] [slide 32] A student asks whether a sample space can have only one element, and whether that would still be a random experiment.

[A] [01:17:27] The instructor first says no, it would not; in reality there must be at least two elements. Other students add that the probability would always be one, and that the outcome would be known.

[Q] [01:17:47] The student presses: in theory one could have a die with the same number on every face.

[A] [01:17:54] The instructor agrees. If all six faces show 6 [heard: "sample space will be 6"], there is only one outcome; if every face shows 1, the sample space has only one element and the result is always 1. So a sample space of one element can exist, as the student says, and the probability of that outcome is always 1 (a student says 100 percent).

[Note for the writer: for the die with 6 on every face the sample space is $S = \{6\}$, one element; "the sample space will be 6" means the single outcome 6, not six elements.]

[Q] [01:18:27] The student asks whether this would still count as a random experiment, since the outcome is certain. Another student says that would contradict the definition.

[A] [01:18:35] The instructor says it does not qualify. By the definition given earlier, a random experiment is one where the outcome is not known beforehand; here it is known before the die is thrown.

[Q] [01:18:51] The same student asks about one of the random experiment examples on an earlier slide, about counting how many words occur in King Lear, and asks whether the instructor could go through it.

[A] [01:19:18] The instructor says the class is now at a very preliminary level and will go step by step and in depth; that kind of example and the rest of what the student asks about will come in the following classes.

[Q] [01:19:42] Another student did not follow the difference between empirical probability and true probability, and asks for it again.

[A] [01:19:51] [slide 31, then slide 32 at 01:20:12] The instructor says the classical definition is how people first defined it: number of favourable outcomes divided by total number of possible outcomes. In the empirical definition only the terms change: number of times the event occurs divided by total number of observations. "Favourable" and "possible" are a layman's words; "event", "number of times the event occurs" and "total number of observations" are the standard terms that come from the definitions made earlier. He says that is the only difference and that otherwise both are one and the same.

[Q] [01:20:46] The student asks what true probability is.

[A] [01:20:50] [slide 31] The instructor says these are all true probabilities, defined in different terms. A classmate then offers an answer: true probability is the theoretical probability, calculated from a mathematical expression, and empirical probability is the experimental probability, what is observed during the experiment. The instructor accepts this, and the student who asked says it is clear. [See the note at 01:12:50: the classmate's version is the correct one.]

### The axiomatic definition of probability

[01:21:16] [slide 33] A third approach is the axiomatic approach. The instructor explains why it is needed alongside the classical and empirical ones: events are sets, so defining probability in terms of set theory lets one use the results of set theory. An axiomatic approach means assuming something and building the theory on those assumptions.

The slide's definition: probability is a number that is assigned to each member of a collection of events from a random experiment, and that satisfies the following properties. If $S$ is the sample space and $E$ is any event in a random experiment:

1. $P(S) = 1$.
2. $0 \le P(E) \le 1$.
3. For two events $E_1$ and $E_2$ with $E_1 \cap E_2 = \varnothing$, $P(E_1 \cup E_2) = P(E_1) + P(E_2)$.

[01:22:15] He goes through them. These are conditions being put on the number. The first: the sample space will certainly occur, because one of its outcomes must occur. For the die, $S = \{1, 2, 3, 4, 5, 6\}$, and one of these numbers will definitely come up, so $P(S) = 1$. The second: the probability of any event lies between zero and one, with zero and one included, because the null event and the entire sample space are also events.

[Instructor asks] For two events $E_1$ and $E_2$ with $E_1 \cap E_2$ empty, a name was given earlier. What is it?

[Class] [01:23:16] Several students answer: mutually exclusive.

[01:23:20] The instructor confirms. For mutually exclusive $E_1$ and $E_2$, the probability of their union is the sum $P(E_1) + P(E_2)$.

### Probability as a measure of likelihood

[01:23:38] [slide 34] The slide shows a line from 0 to 1 labelled "increasing likelihood of occurrence", with 0.5 marked: at 0.5 the occurrence of the event is just as likely as it is unlikely. The instructor says probability measures likelihood on this scale from zero to one; a value close to zero means a very rare occurrence. The slide is there to help picture it.

### The addition rule

[01:24:04] [slide 35] The slide: the probability that event $A$ or $B$ will occur is

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

The instructor reminds the class that the third axiom gives $P(A \cup B) = P(A) + P(B)$ when $A$ and $B$ are mutually exclusive. When $A$ and $B$ are any events, not necessarily mutually exclusive, the formula has the extra term $-P(A \cap B)$. This agrees with the axiom: when $A$ and $B$ are mutually exclusive, $P(A \cap B) = 0$, and the rule reduces to

$$P(A \cup B) = P(A) + P(B),$$

which is axiom three.

### Venn diagrams and the complement rule

[01:25:18] [slide 36] The slide shows three Venn diagrams: an event $A$ inside the sample space $S$ with its complement $A^c$ shaded; the union of $A$ and $B$ shaded; and the overlap $A \cap B$ shaded. The instructor repeats that for any events $A$ and $B$, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

To compute the probability of the complement of $A$: the total probability is 1, so subtract the probability of $A$ from it:

$$P(A^c) = 1 - P(A).$$

In the same way, if $P(A^c)$ is known, then

$$P(A) = 1 - P(A^c).$$

### Independent events put off

[01:26:14] [slide 37, then slide 38 from 01:26:32] The instructor says independent events will come later: first some problems on mutually exclusive events, then back to independent events.

[Q] [01:26:47] A student says, or asks, that mutually exclusive events are independent events [unclear: the tone may be a question]. No answer is heard; the instructor goes on to the problems.

[Note for the writer: as a statement this is wrong. Two mutually exclusive events that each have probability above zero are never independent: if one happens the other cannot, so $P(A \cap B) = 0$ while $P(A)\,P(B) > 0$. Slide 37 itself says independent events do not need to be mutually exclusive, and slide 49, later in the lecture, compares the two ideas.]

### Recap of the three definitions

[01:26:49] [slide 38; slides 31, 27, 31 and 35 flipped through between 01:27:10 and 01:27:34] The instructor says the problems are based on the axiomatic approach, on the axioms of probability.

[Instructor asks] The class has seen three definitions of probability. What are they?

[Class] [01:27:17] Students answer true probability, classical probability, and empirical.

[01:27:24] The instructor sums up: the true probability, the classical approach; the experimental one, the empirical probability; and the axiomatic approach. In the axiomatic approach conditions are put down first. Within mathematics there are several schools: the axiomatic approach is one; another is the school of intuition, where what one feels to be true is written down as theory and computed with. In the axiomatic approach the axioms are set first and the theory is developed from them, but the axioms cannot be arbitrary: they must be based on what is true. Here the conditions are that the probability of the sample space is 1 and that the probability of any event lies between 0 and 1. The questions that follow are asked on the basis of these axioms.

### Example 1: permissible assignments of probability

[01:28:38] [slide 38] The slide: an experiment has the four possible mutually exclusive outcomes $A$, $B$, $C$, $D$. Check whether the following assignments of probability are permissible. The parts appear on the slide one at a time. The instructor stresses that the sample space consists only of these outcomes, $A$, $B$, $C$, $D$, and nothing else.

[Note for the writer: two conditions follow from the axioms. Each probability must lie between 0 and 1 (axiom 2). And since $A$, $B$, $C$, $D$ are mutually exclusive and together make up $S$, axioms 1 and 3 give $P(A) + P(B) + P(C) + P(D) = P(S) = 1$. The instructor uses both conditions but does not state the second one in this part.]

[Instructor asks] (a) $P(A) = 0.38$, $P(B) = 0.16$, $P(C) = 0.11$, $P(D) = 0.35$. He asks someone to add them quickly.

[Class] [01:29:06] Students answer that it comes to one and that it is possible; one student says more than one.

[01:29:09] The instructor confirms it comes to one, and every value lies between zero and one, so the assignment is possible.

$$0.38 + 0.16 + 0.11 + 0.35 = 1.00.$$

[Instructor asks] [01:29:11] (b) $P(A) = 0.31$, $P(B) = 0.27$, $P(C) = 0.28$, $P(D) = 0.16$.

[Class] [01:29:24] Students answer not possible, more than one.

[01:29:27] The instructor agrees it is not possible; he says "less than one, I think", and asks how much the total comes to. Students say more than one.

$$0.31 + 0.27 + 0.28 + 0.16 = 1.02.$$

[Note for the writer: the total is 1.02, more than one, as the students say, not less than one. The assignment is not permissible because the sum is not 1.]

[01:29:39] (c) $P(A) = 0.32$, $P(B) = 0.27$, $P(C) = -0.06$, $P(D) = 0.47$. The instructor says this one can be told just by looking: $P(C)$ is negative, and a probability cannot be negative; it lies between zero and one. Students agree: not possible.

[Note for the writer: the sum here is $0.32 + 0.27 - 0.06 + 0.47 = 1.00$, so the total alone would pass; the negative value is the only reason it fails. That makes it a good example of why both conditions are needed.]

[01:29:46] (d) $P(A) = \frac{1}{2}$, $P(B) = \frac{1}{4}$, $P(C) = \frac{1}{8}$, $P(D) = \frac{1}{16}$. The instructor first says he thinks it comes to more than one. Students disagree with each other: some say possible, some say less than one, some say not possible. The instructor then says it is coming to one, and repeats "just one".

[Note for the writer: the sum is less than one, so the assignment is not permissible.
$$\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} = \frac{8 + 4 + 2 + 1}{16} = \frac{15}{16} = 0.9375.$$
Both of the instructor's remarks here are slips (it is neither more than one nor exactly one); the students who said "less than one" were right. Slide 38 as it looks at the end of the lecture marks (d) NOT, and has $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} =$ written in red ink, so this seems to be put right in part 6.]

[01:30:02] He moves on to the last part, (e). [The part ends here; part (e), $P(A) = \frac{5}{8}$, $P(B) = \frac{1}{6}$, $P(C) = \frac{1}{3}$, $P(D) = \frac{2}{9}$, continues in part 6.]

## Part 6 of 6 (01:30:21 to 02:00:17)

This part finishes the probability examples of the Session 2 deck and starts independent events. It opens in the middle of Example 1 (which assignments of probability are permissible), where part 5 left off, and settles parts (d) and (e). Example 2 (two dice) follows: the table of the 36 outcomes and the eleven possible sums, then the probability that the sum is greater than 8, less than 6, and neither 7 nor 11, the last one both the long way and with the complement. Example 3 (passing statistics and mathematics exams) uses the addition rule turned round to find the probability of passing both. Example 4 (investors) is set up but not finished aloud. Example 5 (cable lengths) splits the outcomes into three mutually exclusive events. The last stretch defines independent and dependent events, tests independence with $P(A \cap B) = P(A)\,P(B)$ on two die examples, and answers a student's question about how mutually exclusive and independent events are related. The class ends with a task for the next class. The goodbyes are left out.

### Example 1, finished: parts (d) and (e)

[01:30:21] [slide 38] The slide reads: an experiment has four possible mutually exclusive outcomes A, B, C, D; check whether each assignment of probabilities is permissible.

- (a) $P(A) = 0.38$, $P(B) = 0.16$, $P(C) = 0.11$, $P(D) = 0.35$
- (b) $P(A) = 0.31$, $P(B) = 0.27$, $P(C) = 0.28$, $P(D) = 0.16$
- (c) $P(A) = 0.32$, $P(B) = 0.27$, $P(C) = -0.06$, $P(D) = 0.47$
- (d) $P(A) = \tfrac12$, $P(B) = \tfrac14$, $P(C) = \tfrac18$, $P(D) = \tfrac1{16}$
- (e) $P(A) = \tfrac58$, $P(B) = \tfrac16$, $P(C) = \tfrac13$, $P(D) = \tfrac29$

By now the slide carries the verdicts: "Permissible" beside (a), "NOT" beside (b) to (e), and $-0.06$ in (c) is marked in red. In red ink below the list the instructor has written $\tfrac12 + \tfrac14 + \tfrac18 + \tfrac1{16} =$, with nothing after the equals sign.

For (e) the instructor reads out $\tfrac58 + \tfrac16 + \tfrac13 + \tfrac29$ [heard: "2 by 10"] and says it is not possible; the class agrees.

[01:30:32] He sums up: the first is correct and the second, third, fourth and fifth are not.

[Note for the writer: the sums are (a) $0.38 + 0.16 + 0.11 + 0.35 = 1.00$, permissible; (b) $0.31 + 0.27 + 0.28 + 0.16 = 1.02 > 1$, not permissible; (c) has a negative value, not permissible; (d) $\tfrac12 + \tfrac14 + \tfrac18 + \tfrac1{16} = \tfrac{8 + 4 + 2 + 1}{16} = \tfrac{15}{16} < 1$, not permissible; (e) over the common denominator 72, $\tfrac{45}{72} + \tfrac{12}{72} + \tfrac{24}{72} + \tfrac{16}{72} = \tfrac{97}{72} \approx 1.35 > 1$, not permissible. With the "2 by 10" of the captions it would be $\tfrac58 + \tfrac16 + \tfrac13 + \tfrac15 = \tfrac{159}{120} > 1$, the same verdict. In part 5 (about 01:29:46) the instructor first guessed that the sum in (d) "comes more than one", then "it is coming as one"; the slide's NOT is right because the sum is less than one.]

[Q] [01:30:48] A student asks why the fourth one is not permissible.

[A] The instructor tells him to add the numbers: $\tfrac12 + \tfrac14 + \tfrac18 + \tfrac1{16}$. Another student explains that the total is short by one sixteenth. The instructor works it over the denominator 16, and students give the result, $\tfrac{15}{16}$, which the instructor confirms. Since the four outcomes are mutually exclusive and are all the outcomes there are, their probabilities must add to exactly 1, and $\tfrac{15}{16}$ does not.

### Example 2: two dice, the sample space and the probability of each sum

[01:31:40] [slide 39] The slide asks: if two dice are thrown, what is the probability that the sum is (a) greater than 8, (b) less than 6, (c) neither 7 nor 11?

The instructor first works out which sums are possible. The smallest sum is 2, because the least each die can show is 1, so $(1, 1)$ gives 2. The largest is 12, from $(6, 6)$. So the sum runs from 2 to 12.

[01:32:02] [slide 40] Next he computes the probability of each possible sum, starting from the total number of outcomes.

[Instructor asks] What is the total number of outcomes?

[Class] [01:32:28] A student answers thirty-six.

[01:32:29] The instructor explains why [on screen, red ink at the top right of slide 40: the numbers 1 to 6 for the first die above the numbers 1 to 6 for the second die, with lines joining each face of the first die to every face of the second, and $6 \times 6 = 36$ circled]. The first die can show 1, 2, 3, 4, 5 or 6, and so can the second. A 1 on the first die can be paired with each of the six faces of the second; a 2 can be paired with all six as well; and so on up to 6. So there are $6 \times 6 = 36$ outcomes in all.

[01:32:37] Then the favourable outcomes for each sum. Writing $X$ for the sum:

- A sum of 2 happens only when both dice show 1; there is no other possibility, so $P(X = 2) = \tfrac{1}{36}$.
- A sum of 3: first die 1 and second die 2, or first die 2 and second die 1. Two possibilities, so $\tfrac{2}{36}$.
- A sum of 4: $(1, 3)$, $(2, 2)$, $(3, 1)$. Three possibilities, $\tfrac{3}{36}$.
- A sum of 5: $(1, 4)$, $(2, 3)$, $(3, 2)$, $(4, 1)$. Four possibilities, $\tfrac{4}{36}$.

[01:33:38] He says the rest were computed the same way. The sum 7 has the most outcomes, six of them, $(1, 6)$, $(2, 5)$ and so on, so $P(X = 7) = \tfrac{6}{36}$, the largest.

The full table on the slide, which he ticks in red down to 7:

$$
\begin{aligned}
P(X=2) &= P\{(1,1)\} = \tfrac{1}{36} \\
P(X=3) &= P\{(1,2),(2,1)\} = \tfrac{2}{36} \\
P(X=4) &= P\{(1,3),(2,2),(3,1)\} = \tfrac{3}{36} \\
P(X=5) &= P\{(1,4),(2,3),(3,2),(4,1)\} = \tfrac{4}{36} \\
P(X=6) &= P\{(1,5),(2,4),(3,3),(4,2),(5,1)\} = \tfrac{5}{36} \\
P(X=7) &= P\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\} = \tfrac{6}{36} \\
P(X=8) &= P\{(2,6),(3,5),(4,4),(5,3),(6,2)\} = \tfrac{5}{36} \\
P(X=9) &= P\{(3,6),(4,5),(5,4),(6,3)\} = \tfrac{4}{36} \\
P(X=10) &= P\{(4,6),(5,5),(6,4)\} = \tfrac{3}{36} \\
P(X=11) &= P\{(5,6),(6,5)\} = \tfrac{2}{36} \\
P(X=12) &= P\{(6,6)\} = \tfrac{1}{36}
\end{aligned}
$$

[Note for the writer: the counts are right and add to $1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36$, so the eleven probabilities add to 1.]

[Q] [01:34:01] A student asks the instructor to explain the first and the last lines, $(1, 1)$ and $(6, 6)$.

[A] [01:34:10] For the first line the sum must be 2, and only one and one gives 2. For the last line the sum must be 12, and only six and six gives 12; there is no other possibility. The student says he has got it.

### Example 2 (a) and (b): sum greater than 8, sum less than 6

[01:34:34] Once the probability of every sum is known, the rest is easy. "Greater than 8" means a sum of 9, 10, 11 or 12, so he adds $P(X = 9)$, $P(X = 10)$, $P(X = 11)$ and $P(X = 12)$.

[01:34:59] He explains why adding is allowed. The event "sum greater than 8" is a union: with $A_1$ the event $X = 9$, $A_2$ the event $X = 10$, $A_3$ the event $X = 11$ and $A_4$ the event $X = 12$, it is $A_1 \cup A_2 \cup A_3 \cup A_4$. These events are mutually disjoint: nothing is common to them. For instance the outcome $(3, 6)$ appears in the list for 9 and nowhere else. Because they are mutually exclusive, their probabilities can simply be added; that is the axiom (from the axiomatic definition earlier in the session), and he adds that intuition says the same.

[01:35:42] [slide 41] The written solution on the slide:

$$P(\text{sum} > 8) = P(9) + P(10) + P(11) + P(12) = \tfrac{4}{36} + \tfrac{3}{36} + \tfrac{2}{36} + \tfrac{1}{36} = \tfrac{10}{36}.$$

Next, the probability that the sum is less than 6. That means a sum of 2, 3, 4 or 5. Reading from the table, 2 has $\tfrac{1}{36}$, 3 has $\tfrac{2}{36}$, 4 has $\tfrac{3}{36}$ and 5 has $\tfrac{4}{36}$, which also gives $\tfrac{10}{36}$. The slide writes it as

$$P(\text{sum} < 6) = P(5) + P(4) + P(3) + P(2) = \tfrac{1}{36} + \tfrac{2}{36} + \tfrac{3}{36} + \tfrac{4}{36} = \tfrac{10}{36}.$$

[Note for the writer: both answers are right: $4 + 3 + 2 + 1 = 10$ and $1 + 2 + 3 + 4 = 10$, so each is $\tfrac{10}{36} = \tfrac{5}{18}$. On the slide for (b) the terms are listed as $P(5) + P(4) + P(3) + P(2)$ but the fractions are in the opposite order ($P(5)$ is $\tfrac{4}{36}$, not $\tfrac{1}{36}$); the sum is unaffected. At 01:35:00 the instructor read out "4 by 36 plus 3 by 36 plus 2 by 36" and did not say the last $\tfrac{1}{36}$ aloud; the slide includes it.]

### Example 2 (c): neither 7 nor 11, the long way and the short way

[01:36:00] [slide 39 from 01:36:16] The last part, neither 7 nor 11. One way is to compute the probability of every sum that is allowed and add them all. He writes it out in red ink on slide 39: $P(2) + P(3) + P(4) + P(5) + P(6)$, leaving out $P(7)$ because the sum must be neither 7 nor 11. A student prompts "nine and ten", and the instructor continues with $+ P(8) + P(9) + P(10)$ on the next line.

[01:37:03] He says this is one way, and a correct way, then asks:

[Instructor asks] Is there a shorter way?

[Class] [01:37:11] A student answers: 1 minus the sum of the probabilities of 7 and 11.

[01:37:12] The instructor agrees and writes it below [on screen, red ink on slide 39: $1 - [P(7) + P(11)]$]. He calls it the simplest way, and says it as "1 minus probability of 7 plus probability of 10".

[01:37:26] [slide 42] The written solution:

$$P(\text{neither 7 nor 11}) = 1 - [P(7) + P(11)] = 1 - \left[\tfrac{6}{36} + \tfrac{2}{36}\right] = \tfrac{28}{36} = \tfrac{7}{9}.$$

[Note for the writer: two slips here. (1) The long sum written on slide 39 stops at $P(10)$ and leaves out $P(12)$; a sum of 12 is neither 7 nor 11, so it belongs. The full long way is $P(2) + P(3) + P(4) + P(5) + P(6) + P(8) + P(9) + P(10) + P(12) = \tfrac{1 + 2 + 3 + 4 + 5 + 5 + 4 + 3 + 1}{36} = \tfrac{28}{36}$, the same as the short way; without $P(12)$ it would give $\tfrac{27}{36}$. (2) He said "probability of 10" for the second term of the short way; it is $P(11)$, as he wrote. The answer $1 - \tfrac{8}{36} = \tfrac{28}{36} = \tfrac{7}{9}$ is right.]

### Example 3: passing statistics and mathematics

[01:37:36] [slide 43] The problem: the probability that a student passes the statistics examination is $\tfrac23$, and the probability that he or she will not pass the mathematics examination is $\tfrac59$. The probability that he or she will pass at least one of the examinations is $\tfrac45$. Find the probability of passing both.

[01:38:19] He names the events: $S$, the student passes in statistics, and $M$, the student passes in mathematics. $P(S) = \tfrac23$ is given directly. What is given for mathematics is not passing, so it is the complement: $P(M^c) = \tfrac59$ [on screen, red ink: $P(S) = \tfrac23$, $P(M^c) = \tfrac59$].

[Instructor asks] So what is $P(M)$?

[Class] [01:39:11] Students answer four by nine, $1 - \tfrac59$.

[01:39:18] The instructor confirms and writes $P(M) = 1 - \tfrac59 = \tfrac49$.

[01:39:25] Next he reads the third fact, that the student passes in at least one of the examinations with probability $\tfrac45$.

[Instructor asks] What is the meaning of "at least one"?

[Class] [01:39:40] One student says intersection; others say union, the probability of $S \cup M$.

[01:39:46] The instructor confirms it is the union: at least one means this or this, so $P(S \cup M) = \tfrac45$ [on screen, red ink: $P(S \cup B) = \tfrac45$, written with B for M]. What is asked is the intersection, $P(S \cap M)$ [ink: $P(S \cap B) = ?$].

He recalls the addition rule

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

and rearranges it [01:40:48]: he brings $P(A \cap B)$ to the left side, where it becomes positive, and takes $P(A \cup B)$ to the right side, where it becomes minus:

$$P(A \cap B) = P(A) + P(B) - P(A \cup B).$$

In red ink he writes this with the letters overwritten as $S$ and $M$ [ink: $P(S \cap M) = P(S) + P(M) - P(S \cup M)$]. Putting in the numbers, he first says $\tfrac23 + \tfrac59$ minus "4 by" something, and gives "14 by 145" [heard; probably "14 by 45"]. Then he corrects the last term: the union is $\tfrac45$, not $\tfrac49$.

[01:41:41] A student points out that the probability of passing mathematics is $\tfrac49$, not $\tfrac59$ ($\tfrac59$ is for not passing). The instructor agrees [01:42:11] and states the corrected expression: $\tfrac23 + \tfrac49 - \tfrac45$. The ink on slide 43 shows the 5 overwritten with 4 in the second fraction and the last denominator overwritten as 5.

[slide 44, 01:39:56 and 01:41:28] The written solution:

$$P(S \cup M) = P(S) + P(M) - P(S \cap M),$$
$$\tfrac45 = \tfrac23 + \tfrac49 - P(S \cap M),$$
$$P(S \cap M) = \tfrac23 + \tfrac49 - \tfrac45 = \tfrac{14}{45}.$$

The probability of passing both examinations is $\tfrac{14}{45}$.

[Note for the writer: over the common denominator 45, $\tfrac23 + \tfrac49 - \tfrac45 = \tfrac{30}{45} + \tfrac{20}{45} - \tfrac{36}{45} = \tfrac{14}{45} \approx 0.311$. With the uncorrected $\tfrac59$ it would have been $\tfrac{30 + 25 - 36}{45} = \tfrac{19}{45}$. The slip was using $P(M^c)$ in place of $P(M)$; the corrected working and the slide's answer are right. "14 by 145" is a mishearing or a slip of the tongue for $\tfrac{14}{45}$.]

### Example 4: investors (set up, not finished aloud)

[01:42:23] [slide 45] He says they will do one more problem and then move to independent events, which he will start now and take up in depth in the next class.

The problem: suppose 75% of all investors invest in traditional annuities and 45% of them invest in the stock market. If 85% invest in the stock market and/or traditional annuities [heard: "additives"], what percentage invest in both? He calls it a very simple question.

[01:43:26] [slide 46 from 01:43:12] Following the same pattern, $A$ is the event that a randomly selected investor invests in traditional annuities [heard: "anniversities"] and $B$ the event that he or she invests in the stock market. $P(A) = 75\% = 0.75$ and $P(B) = 0.45$. This time $P(A \cup B)$ is given, and $P(A \cap B)$ is asked: the same pattern as Example 3. He begins "probability of A plus probability of B minus ...", says he will not repeat the same thing, and moves on, saying this problem will be done at the end.

The solution on slide 46:

$$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.75 + 0.45 - 0.85 = 0.35.$$

[Note for the writer: $0.75 + 0.45 = 1.20$, and $1.20 - 0.85 = 0.35$, so 35% invest in both. The answer was not said aloud in this part; it comes from the slide, which was on screen from 01:43:12 to 01:43:56 and again briefly at 01:49:54. He did not come back to the problem before the class ended.]

### Example 5: cable lengths, three mutually exclusive events

[01:43:56] [slide 47] The problem: the manufacturer's specification for the length of a certain type of computer cable is $2000 \pm 10$ millimetres. In this industry a small cable is just as likely to be defective (not meeting specifications) as a large cable. That is, the probability of producing a cable longer than 2010 mm equals the probability of producing a cable shorter than 1990 mm [heard: "9090"]. The probability that the production procedure meets specification is 0.99. (a) What is the probability that a cable selected at random is too large? (b) What is the probability that a randomly selected cable is longer than 1990 mm?

[01:44:27] The instructor explains the range. The target is 2000, so the permissible range runs from 1990 [heard: "1919"] up to 2010. A cable outside that range is rejected [on screen, red ink below the problem: a number line marked 1990, 2000 and 2010, with brackets at 1990 and 2010 and the regions beyond them shaded].

[01:45:32] He stresses the wording, because an exam question may use this terminology without explaining it: "just as likely to be defective" means the two probabilities are the same. The question asks for the probability that the cable is too large, and too large means longer than 2010.

[01:46:56] A student remarks that there are three kinds of events: shorter than 1990, longer than 2010, and within the range, which meets the specification; the problem can be worked from those. The instructor says exactly.

[01:47:04] He defines the events: $M$, the cable meets the specification; $S$ and $L$, the cable is too small and too large. A cable within the range meets the specification; one shorter than 1990 or longer than 2010 does not [on screen, red ink: S, M and L written along the number line, to the left of 1990, between 1990 and 2010, and to the right of 2010].

[01:48:07] $P(M) = 0.99$ is given [ink: $P(M) = 0.99$].

[Instructor asks] What is the total probability, $P(S) + P(L) + P(M)$?

[Class] [01:48:45] Several students answer 1.

[01:48:46] The instructor explains why: a cable either meets the specification or it does not, and if it does not, it must be either shorter or longer. So $P(S) + P(L) + P(M) = 1$ [ink: $P(S) + P(L) + P(M) = 1$, with 0.99 written under $P(M)$]. Since $P(S) = P(L)$, he calls each of them $x$ [ink: $P(S) = P(L) = x$], so

$$x + x + 0.99 = 1,$$
$$2x = 1 - 0.99 = 0.01,$$
$$x = 0.005.$$

[ink, to the right of the problem: $2x = 1 - 0.99 = 0.01$, $x = 0.005$.] He said "2x equal to 1 minus 0.9" at 01:50:08 and "0.01" a moment later.

[Q] [01:50:30] A student asks why $P(S)$ and $P(L)$ are taken to be the same.

[A] [01:50:36] Because the problem says so: the probability of producing a cable longer than 2010 equals the probability of producing one shorter than 1990. That is why he uses the same letter for both. The student says he has got it.

[01:50:50] So $P(S) = P(L) = 0.005$, and the answer to (a), the probability that a cable is too large, is 0.005 [ink: 0.005 written above the number line].

[Instructor asks] [01:51:15] What is the probability that a randomly selected cable is longer than 1990 mm?

[Class] [01:51:31] A student answers 1 minus 0.005.

[01:51:34] The instructor agrees: $1 - 0.005$. (In between he says "this probability is 0.005" once more, then a student adds that it is the complement that is wanted.) The total probability is 1, and the only cables not longer than 1990 are the too-small ones, so the probability that the cable is longer than 1990 [heard: "greater than 9"] is $1 - 0.005$.

[01:51:53] He adds that this example is about mutually exclusive events: $S$, $M$ and $L$ are mutually exclusive, because a cable can be too large, too short, or meet the specification, and only one of these.

[slide 48, 01:47:06 and 01:49:30] The written solution: (a) $P(M) = 0.99$ and $P(S) = P(L) = \tfrac{1 - 0.99}{2} = 0.005$. (b) With $X$ the length of a randomly selected cable, $P(1990 \le X \le 2010) = P(M) = 0.99$. Since $P(X \ge 2010) = P(L) = 0.005$, $P(X \ge 1990) = P(M) + P(L) = 0.995$. It can also be solved from $P(X \ge 1990) + P(X < 1990) = 1$, so $P(X \ge 1990) = 1 - P(S) = 1 - 0.005 = 0.995$.

[Note for the writer: the working is right: $2x = 0.01$ gives $x = 0.005$, and (b) is $1 - 0.005 = 0.995$, or equally $0.99 + 0.005 = 0.995$. "1 minus 0.9" at 01:50:08 is a slip of the tongue for $1 - 0.99$ (the ink has 0.99); $1 - 0.9$ would give $x = 0.05$. The final number 0.995 was not said aloud, only "1 minus 0.005"; the slide gives it. The slide's own inequalities are loose at the boundaries ($P(X \ge 2010) = P(L)$ although $L$ was defined as longer than 2010, and 2010 itself meets the specification); for a length measured on a continuous scale a single point makes no difference, so the numbers stand.]

### Independent and dependent events

[01:51:53] He moves to independent events: he will start them today and study them in depth in the next class.

[01:53:08] [slide 37] The slide's definitions. Two events $A$ and $B$ are **independent** if the occurrence of one event has no effect on the occurrence of the other. They are **dependent** if the occurrence of one event gives information about the occurrence of the other. The slide's example of independence: flipping a coin many times, where each flip is independent of the others. The slide also states that independent events need not be mutually exclusive: two events can be independent and still occur together.

He asks the class to think along one line before he leaves: students easily get confused into thinking that mutually exclusive events and independent events are one and the same. They are not: they are entirely different concepts.

[01:54:11] He explains how independence is decided in practice. Going through the events each time and reasoning whether one affects the other is not workable. Instead one uses the formula: $A$ and $B$ are independent if and only if

$$P(A \cap B) = P(A)\,P(B).$$

If this holds, $A$ and $B$ are independent.

### Two die examples of dependent events

[01:54:11] First example [on screen, red ink on slide 37]. The experiment is throwing one die, so the sample space is $S = \{1, 2, 3, 4, 5, 6\}$. Let $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6\}$. Are they independent or dependent?

[Instructor asks] What is the probability of A?

[01:55:11] It is $\tfrac56$ [ink: $P(A) = \tfrac56$]. $P(B) = \tfrac36 = \tfrac12$ [ink: $P(B) = \tfrac36 = \tfrac12$]. So

$$P(A)\,P(B) = \tfrac56 \times \tfrac12 = \tfrac{5}{12}.$$

[01:55:32] Now the intersection: $A \cap B = \{4, 5\}$ (he first says 3, then corrects himself to four and five). So $P(A \cap B) = \tfrac26$, which over 12 is $\tfrac{4}{12}$ [ink: $A \cap B = \{4, 5\}$, $P(A \cap B) = \tfrac26 = \tfrac{4}{12}$]. Since $\tfrac{4}{12} \ne \tfrac{5}{12}$, $P(A \cap B) \ne P(A)\,P(B)$, and the two events are not independent.

[01:56:34] Second example: he changes $A$ to stop at four, $A = \{1, 2, 3, 4\}$, keeping $B = \{4, 5, 6\}$ [ink: the 5 in A struck out]. He first says $P(A)$ is $\tfrac16$, then corrects it to $\tfrac46$; $P(B) = \tfrac36$. A student says it is still not independent, giving $\tfrac13$ and $\tfrac16$.

[01:57:07] He multiplies: $\tfrac46 \times \tfrac36$, first saying "12 by 6", then correcting it to $\tfrac{12}{36}$ [ink at the top of slide 37: $\tfrac46 \times \tfrac36 = \tfrac{12}{36}$]. A student adds that $\tfrac{12}{36}$ is $\tfrac13$.

[01:57:28] And $A \cap B = \{4\}$: four is the only common element, so $P(A \cap B) = \tfrac16$. Since $\tfrac16 \ne \tfrac13$, again they are not independent.

He says there may be some more examples on the slides themselves, and that both examples he has shown are of events that are not independent [heard: "not independent DBMS"].

[Note for the writer: both checks are right. First: $\tfrac56 \cdot \tfrac12 = \tfrac5{12}$ against $\tfrac26 = \tfrac4{12}$. Second: $\tfrac46 \cdot \tfrac36 = \tfrac{12}{36} = \tfrac13$ against $\tfrac16 = \tfrac{6}{36}$. For contrast, an independent pair on one die exists: $A = \{1, 2, 3, 4\}$ and $B = \{1, 2, 5\}$ would give $P(A)\,P(B) = \tfrac46 \cdot \tfrac36 = \tfrac13$ and $P(A \cap B) = P\{1, 2\} = \tfrac26 = \tfrac13$; this was not in the lecture. The slide's bottom-left corner also has a few ink strokes, "A B - 2" or similar, that do not fit either example clearly.]

### Mutually exclusive and independent events: a student's question

[Q] [01:58:06] [slide 38 at 01:57:48, slide 48 at 01:58:00, slide 50 from 01:58:08] A student asks whether one can say that a mutually exclusive event is not an independent event.

[A] [01:58:14] The instructor says no: there is no connection between them, and that is what the next class will discuss. He wants the students to think about it before then. The task he sets: find examples of independent events that are mutually exclusive, and of independent events that are not mutually exclusive.

[01:58:59] The student starts again: "But if mutually ...". The instructor takes it up. If the events are mutually exclusive, what is $P(A \cap B)$?

[01:59:15] The student answers that $A \cap B$ is empty, so it is 0 [on screen, red ink at the top right of slide 50: $A \cap B = \emptyset$, then $P(A \cap B) = 0$, and below it, joined by an equals sign, $P(A)\,P(B)$].

[01:59:20] The instructor continues: if one also wants $P(A \cap B) = P(A)\,P(B)$, then $P(A)\,P(B)$ must be 0, so one of the events must be the null event [heard: "an early event"]. Otherwise it cannot happen; with one of them the null event, it is valid. He will discuss it in depth in the next class.

[slide 49, flipped past at 01:56:56] The comparison table on slide 49, which the instructor did not talk through in this part. Mutually exclusive events cannot happen at the same time; the occurrence of A means B does not occur; the formula is $P(A \cap B) = 0$; in the Venn diagram A and B do not overlap. Independent events: the occurrence and outcome of one event does not affect the occurrence and outcome of the other; the occurrence of A does not affect B in any way; the formula is $P(A \cap B) = P(A) \cdot P(B)$; in the Venn diagram the events do overlap, with the regions $A \cap B'$, $A' \cap B$ and $A \cap B$ marked. The table's first Venn picture, labelled "A subset B", shows two overlapping ovals even though the caption below says they do not overlap.

[Note for the writer: three points. (1) The instructor's "no connection at all" and his own working pull in different directions. His working shows a real link: if $A$ and $B$ are mutually exclusive, $P(A \cap B) = 0$, so they are independent only when $P(A) = 0$ or $P(B) = 0$. Two mutually exclusive events that both have positive probability are always dependent: if one happens, the other certainly did not, which is information. So the student's statement is true whenever both events have positive probability. What the instructor most likely means is that the two ideas are defined differently and one does not stand in for the other: mutually exclusive is about the sets (no common outcome), independent is about the probabilities (the product rule). The converse also fails: independent events need not be mutually exclusive, as the coin example and slide 37 say. The asked-for "independent and mutually exclusive" examples exist only with an event of probability zero, such as the empty event paired with any event. (2) Slide 49's third row, in the Independent column, says "the mutually exclusive event is $P(A \cap B) = P(A) \cdot P(B)$"; this is a typo on the slide for "independent event". (3) Slide 50 (Example 7) was on screen from 01:58:08 but was not worked in class. Its ink $A \cap B = \emptyset$ belongs to the answer above, not to Example 7, whose own events do overlap. Example 7, from the slide: when a pair of dice is thrown, $A = \{(1,2), (2,1), (2,2)\}$ and $B = \{(2,2), (2,3), (2,4), (2,5), (2,6), (3,2), (4,2), (5,2), (6,2)\}$, so $P(A) = \tfrac{3}{36}$, $P(B) = \tfrac{9}{36}$ and $P(A \cap B) = P\{(2,2)\} = \tfrac{1}{36}$. Then $P(A)\,P(B) = \tfrac{27}{1296} = \tfrac{1}{48} \ne \tfrac{1}{36}$, so $A$ and $B$ are dependent, as the slide says.]

### End of class

[01:59:35] The discussion of independent events continues next time. The instructor stops here because he has another class to take, and concludes the class.

[The recording ends here, at 02:00:17.]

