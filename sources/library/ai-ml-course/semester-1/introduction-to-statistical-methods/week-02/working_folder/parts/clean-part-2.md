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
