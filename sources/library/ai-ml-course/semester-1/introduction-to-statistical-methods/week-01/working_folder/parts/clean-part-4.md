## Part 4 of 6 (00:56:16 to 01:16:51)

This part finishes the table of variable types (slide 8), with a student question on where a roll number belongs, and then starts the measures of central tendency. The instructor defines a measure of central tendency (slide 9) and the mean (slide 10), and works two examples: the mean of ten ungrouped values (slide 11) and the mean of a frequency distribution of children watching TV (slide 12). Many student questions follow on the frequency example: what the result is called, its unit, and why the sum is divided by 332. He then goes through the properties of the mean (slide 13), shows that deviations from the mean sum to zero, and links this to centering and normalising data in machine learning. Last comes the mode (slides 14 and 15): its definition, the server failures example, why the mode suits it better than the mean, and the start of an example of a data set with two modes. Slide 7 and slide 9 flash up briefly between 00:57:26 and 00:58:16 while slide 8 is being discussed.

### Types of variable: the example table

[00:56:16] [slide 8] The instructor asks the class to cover the right-hand column of the table and say the type of each variable themselves.

[Instructor asks] Types of vehicle owned (two wheeler, four wheeler): which category? He answers that it is categorical and nominal. There is no ranking: nobody generally says that someone who owns a two wheeler is lower than someone who owns a four wheeler. If such a ranking were made, the variable would become ordinal.

[Instructor asks] Product satisfaction (unsatisfied, neutral, fairly satisfied, satisfied): categorical, of course, but nominal or ordinal?

[Class] [00:57:13] A student answers that it is ordinal, because there is a ranking. [00:57:14] The instructor agrees: ordinal, because a ranking is there.

[00:57:18] To how many magazines do you currently subscribe [heard: "described"]? 0, 1, 2, 3, 4. These values are countable and have a finite number of possibilities, so the variable is numerical and discrete.

How tall are you, in inches? This is continuous, ratio. The reason: zero inches tall would mean the person is not there, so zero has a true meaning. Weight (in kilograms) is the same: zero weight means the thing is not there. So both are ratio [heard: "both are phase shift"]. Temperature (in degrees Celsius or Fahrenheit), as already seen, is interval. That completes the data types.

[Q] [00:58:14] A student asks where a roll number belongs.
[A] The instructor says a roll number is discrete: 1, 2, 3, 4, 5, 6 and so on up to 100. But he adds a point about practice: a roll number will appear in a data set (first record, second record, third record), yet it is not taken into consideration as part of the data. It is used only to identify a record, and it is not used as a feature. The student agrees.

### Measures of central tendency

[00:59:14] [slide 9] A measure of central tendency gives a very convenient way of representing a data set with a single number that describes the significance of the whole data set. [The slide adds: "representing (reducing/summarizing)", and that it is also defined as a single value used to describe the "center" of the data.]

The first one that comes to mind is the mean, that is, the average: it is a single number and it describes the significance of the whole data set, so it fits the definition. [01:00:15] To get it, add all the numbers and divide by how many there are. The three measures of central tendency, to be defined one by one, are the mean, the median and the mode. Each gives a single number that represents the significance of the whole data.

### The mean: two formulas

[01:00:15] [slide 10 from 01:00:46] The most commonly used measure is the average or mean: sum all the data values and divide by the total number of values, $n$. [The slide calls it the "arithmetic average", the most commonly used measure of the center of data, numbers that describe what is average or typical of the distribution.]

There are two cases. In the first, the data are simply given as a list, and the sample mean is

$$\bar{Y} = \frac{\sum Y}{n}.$$

[01:01:19] In the second, the data are given with frequencies: this value occurs so many times. Then each value is multiplied by its frequency, the products are added, and the sum is divided by $N$, the total of the frequencies:

$$\bar{Y} = \frac{\sum fY}{N},$$

where $fY$ is a score multiplied by its frequency. He says the examples will make these simple ideas clear.

### Example 1: mean of ungrouped data

[01:01:40] [slide 11] The time to get ready is the time, rounded to the nearest minute, from getting out of bed to leaving home. It is recorded for 10 consecutive work days:

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Time (min) | 39 | 29 | 43 | 52 | 39 | 44 | 40 | 31 | 44 | 35 |

[Instructor asks] How do you compute the average of these 10 numbers?

[Class] [01:02:17] Students answer: sum the numbers and divide by the total number.

[01:02:18] [slide 12 on screen from 01:02:48] The instructor sums them, $39 + 29 + 43 + \dots = 396$, and divides by the number of values, 10:

$$\bar{X} = \frac{\text{Sum of the values}}{\text{Number of values}} = \frac{\sum_{i=1}^{n} X_i}{n} = \frac{39 + 29 + 43 + 52 + 39 + 44 + 40 + 31 + 44 + 35}{10} = \frac{396}{10} = 39.6.$$

[Note for the writer: checked. $39 + 29 = 68$, $+ 43 = 111$, $+ 52 = 163$, $+ 39 = 202$, $+ 44 = 246$, $+ 40 = 286$, $+ 31 = 317$, $+ 44 = 361$, $+ 35 = 396$; $396 / 10 = 39.6$. The captions also have him saying "339.6" just before "396 by 10, therefore 39.6"; that is a stumble, the answer is 39.6.] He says this is a very simple case, which is why the slide gives only one example.

### Example 2: mean of a frequency distribution

[01:02:32] [slide 12] The data are hours spent watching TV by a group of children (the slide title: data of children watching TV in Bengaluru). 104 children watch 1 hour, 130 watch 2 hours and 98 watch 3 hours. The number of children for each value is the frequency. [The slide also shows a bar chart of frequency against hours per day watching TV, with bars at about 104, 130 and 98.]

The total hours watched is not $104 + 130 + 98$: 104 children watched 1 hour each, 130 watched 2 hours each, 98 watched 3 hours each. So each number of hours is multiplied by its frequency, and the products are added. [01:03:34] This is the column $fY$ in the formula $\sum fY / N$:

| Hours spent watching TV ($Y$) | Frequency ($f$) | $fY$ |
| --- | --- | --- |
| 1 | 104 | 104 |
| 2 | 130 | 260 |
| 3 | 98 | 294 |
| Total | 332 | 658 |

$104 \times 1 = 104$, $130 \times 2 = 260$, $98 \times 3 = 294$, and the total is 658.

The total number of children is $104 + 130 + 98 = 332$. [01:04:35] The sum is divided by the total of the frequencies, because each value was counted that many times. It should not be divided just by [unclear: 3, the number of rows, or $1 + 2 + 3 = 6$]; it should be divided by 332:

$$\bar{Y} = \frac{\sum fY}{N} = \frac{658}{332} = 1.98.$$

[Note for the writer: checked. $104 + 260 + 294 = 658$, $104 + 130 + 98 = 332$, and $658 / 332 = 1.9819\ldots$, which rounds to 1.98 hours.]

[Q] [01:05:04] A student asks what this value is called [the captions have the student saying "1.58"; the value on the slide is 1.98].
[A] The instructor says 1.98 is the average, or mean.

[Q] [01:05:27] A student asks what the unit of this mean is, and another asks whether it is hours spent watching or something else.
[A] The instructor says yes, exactly: it is hours, 1.98 hours.

[Q] [01:05:38] A student asks why the hours spent watching TV are not simply added; the student did not understand why that is not done.
[A] The instructor explains that the $fY$ column is the total hours of watching, and the frequency column says how many times each value occurs: the value 1 occurs 104 times, 2 occurs 130 times, 3 occurs 98 times. [01:06:08] In the first example each value occurs only once, so the count is $1 + 1 + \dots + 1 = 10$ and the sum is divided by 10. Here a value does not occur only once or twice: 1 occurs 104 times, 2 occurs 130 times, 3 occurs 98 times. So the total number of values is 332, and that is what the sum is divided by. The student thanks him.

[Q] [01:06:55] A student asks whether this means that, on average, the 332 children watched 1.5 hours.
[A] The instructor corrects the figure: 1.98 hours, exactly. [Note for the writer: the reading is that each of the 332 children watched 1.98 hours of TV on average; the total over all children is 658 hours.]

[Q] [01:07:12] A student asks whether a mean has units.
[A] The instructor says the mean takes the same unit as the data: here 1.98 hours. If the data were weights, the mean would carry the unit of weight. Yes, a unit can be attached to it. [01:07:37] The student checks that there is no standard unit and that it comes from the data. The instructor agrees: it depends on the data.

[Q] [01:07:44] The same student asks him to go back to the earlier slides, and points at the first example: what about this one? [slide 11 from 01:07:52; slide 13 had flashed up at 01:07:38]
[A] [01:08:07] The instructor explains that the first example is the same formula. There, instead of frequencies like 104, 130 and 98, each value occurs only one time, so each value is multiplied by 1 ($39 \times 1$, $29 \times 1$, $43 \times 1$, and so on) and the count is $1 + 1 + \dots + 1 = 10$. In the TV example one hour occurs 104 times, because 104 children watched one hour. [01:08:49] The student says that clarifies it.

### Properties of the mean

[01:08:51] [slide 13 from 01:08:48] The instructor says the class can see for itself that the mean is a central tendency, because every score contributes to its value.

[01:09:17] The properties on the slide:

1. The mean is the most stable among the measures of central tendency, because every score contributes to its value.
2. Its disadvantage: it may easily be affected by extreme scores. His example: in a course, suppose one student gets 99 and the next mark is 70. Because of the 99 the mean goes up, and it is then not a correct measurement of the class. Extreme scores will definitely affect the mean.
3. The sum of each score's distance from the mean is zero.
4. It may not be an actual score in the distribution. [Note for the writer: the slide states this, and the instructor reads it only briefly at 01:12:00. Example 1 shows it: the mean is 39.6 minutes, and no day took 39.6 minutes. In example 2, 1.98 hours is not one of the values 1, 2, 3.]
5. It is very easy to compute, as the examples show.

### Deviations from the mean sum to zero

[01:10:23] [slide 11 from 01:10:24] The instructor shows property 3 on the first example, where the mean is 39.6. Subtract the mean from each value: 39 and 39.6 differ by 0.6; then 29 minus 39.6; then 43, 52 and so on. Add up all these differences and the result is zero.

[Class] [01:10:53] A student says: zero.

[01:10:56] He tells the class to check it at home: subtract 39.6 from each data value, take the sum, and the result is 0.

[Note for the writer: checked. The deviations $x_i - \bar{x}$ are $39 - 39.6 = -0.6$, $29 - 39.6 = -10.6$, $43 - 39.6 = 3.4$, $52 - 39.6 = 12.4$, $39 - 39.6 = -0.6$, $44 - 39.6 = 4.4$, $40 - 39.6 = 0.4$, $31 - 39.6 = -8.6$, $44 - 39.6 = 4.4$, $35 - 39.6 = -4.6$. The positive ones add to $3.4 + 12.4 + 4.4 + 0.4 + 4.4 = 25$, the negative ones to $-(0.6 + 10.6 + 0.6 + 8.6 + 4.6) = -25$, so the sum is 0. He says "0.6" for the first one, subtracting 39 from 39.6; with the sign the deviation is $-0.6$, and the signs are what make the sum zero. In general $\sum_{i=1}^{n} (x_i - \bar{x}) = \sum x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0$.]

### Centering and normalising data in machine learning

[01:10:56] He wants to stress this property because of a step used on data. [Instructor asks] Have you heard of centering data?

[Class] [01:11:28] Students say no.

[01:11:28] [slide 13 from 01:11:06] In machine learning, when raw data arrive, they are first preprocessed. The general steps are to remove the outliers and to normalise the data. [Instructor asks] Have you heard of normalising your data? [Class] [01:11:53] Several students say yes.

[01:11:54] The first step is to subtract the mean from the data. This is called **centering the data**: subtracting the mean from each data value. After centering, the resulting numbers sum to zero. Normalisation goes one step further: first center the data, then divide each number by the standard deviation. Standard deviation has not been introduced yet [it comes later in the course]. Data treated this way is normalised data. He calls this a very simple but very important point.

[01:12:00] Back on the properties: the mean may not be an actual score in the distribution. Because of extreme scores it will be affected, which is very easy to see. [01:13:01] But a big advantage is that it is very easy to compute, as the examples show.

### When to use the mean

[01:13:01] [slide 13] The mean is the measure to use when there are no outliers. He says outliers and extreme values will be defined very soon. [The slide's full list: the data are quantitative with no extreme or outlier observations; it can be applied to the interval and ratio levels of measurement; sampling stability is desired; other measures are to be computed, such as standard deviation, coefficient of variation and skewness. He reads only the first point aloud.]

### The mode

[01:13:01] [slide 14 from 01:13:30] The next measure of central tendency is the mode: the category or score with the largest frequency in the distribution. He warns against a confusion: the mode is about the largest frequency, the value that occurs most often. It is not the largest data value. [The slide adds "(or percentage)" after frequency, and that the mode can be calculated for variables at the nominal, ordinal or interval-ratio levels of measurement.]

[01:14:07] Example: a systems manager in charge of a company's network keeps track of the number of server failures that occur in a day. Compute the mode of the following data, the number of server failures in a day for the past two weeks:

$$1,\ 3,\ 0,\ 3,\ 26,\ 2,\ 7,\ 4,\ 2,\ 3,\ 3,\ 6,\ 3$$

[Instructor asks] What is the mode of this data?

[Class] [01:14:47] One student says 26; [01:14:51] another says 3.

[01:14:52] The instructor says 3 is the mode, because 3 occurs five times (he counts 1, 2, 3, 4, 5). [01:15:00] A student also says five times. The slide's conclusion: because 3 appears five times, more than any other value, the mode is 3, and the systems manager can say that the most common occurrence is three server failures in a day.

[Note for the writer: checked. The value 3 appears at positions 2, 4, 10, 11 and 13, so five times; 2 appears twice; 0, 1, 4, 6, 7 and 26 once each. The slide lists 13 values for "the past two weeks", which would be 14 days; the slide is quoted as shown. For comparison with the mean: the values sum to 63, so the mean is $63 / 13 \approx 4.85$; without the 26 the remaining 12 values sum to 37 and the mean is $37 / 12 \approx 3.08$. The one large value pulls the mean up by almost two failures a day, which is the instructor's point below.]

[01:15:02] [Instructor asks] Why is the mode the right measurement for this systems manager? Why does he use the mode instead of the mean?

[Class] [01:15:25] A student says there is an outlier in the data.

[01:15:31] The instructor says that is exactly the right first observation: there is an outlier, 26 is a very big number, so the mean is not the appropriate measurement here. What the manager is interested in is what is most often repeated: how many server failures happen most often. That is why the mode is appropriate.

### Properties of the mode

[01:15:31] [slide 15 from 01:15:52] The mode can be used when the data are qualitative as well as quantitative. It may not be unique. [The slide also says that it is not affected by extreme values, and that the mode is used when the data set is measured on a nominal scale, and when a decision is desirably taken on the basis of the most frequent occurrences. These points are not read aloud in this part.]

[Q] [01:16:05] A student asks what happens if no value in the data is repeated.
[A] [01:16:10] [slide 14 from 01:16:18] The instructor says the second property (the mode may not be unique) answers this. If no value is repeated, then by the definition any value can be picked as the mode, blindly; though in that case the mode may not be the right measure. [01:16:42] To show that the mode need not be unique, he starts changing the example: here 3 occurs five times, so he will make 1 also occur five times, and he will remove the 26. [on screen: the slide 14 data are unchanged; he describes the change aloud only.]

[01:16:51] The part ends here, in the middle of this example; it continues in part 5 with the changed data, which then has two modes.
