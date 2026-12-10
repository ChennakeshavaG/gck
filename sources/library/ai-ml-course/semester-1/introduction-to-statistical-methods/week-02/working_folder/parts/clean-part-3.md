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
