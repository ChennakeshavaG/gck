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
