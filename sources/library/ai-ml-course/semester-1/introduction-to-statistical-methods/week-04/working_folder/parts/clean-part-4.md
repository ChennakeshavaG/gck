## Part 4 of 6 (01:00:58 to 01:21:12)

This part opens on slide 12 (Bayes' theorem for hypotheses), whose terms were read out at the end of part 3, with a student's question on how to read $P(H \mid E)$. The instructor names the Naive Bayes classifier and where it is used, then sets up Example 4 (slide 13): the word "offer" in spam email, the same idea as last week's spam problem. He writes the Bayes formula for it aloud but leaves the numbers to the class. Slide 14 (terminology) is passed over in under a minute. Example 5 (slides 15, 16 and 17), the weather and play table, takes the rest of the part: the class builds the Bayes formula for $P(\text{Play} = \text{Yes} \mid \text{Weather} = \text{Sunny})$, the instructor turns the 14 rows into a frequency table, works out $P(\text{Yes}) = 9/14$, $P(\text{No}) = 5/14$, $P(\text{Sunny}) = 5/14$ and $P(\text{Sunny} \mid \text{Yes}) = 3/9$, and reaches 0.60 and 0.40. Two student questions ask why the answer is not read straight off the table. The part ends in the middle of the second of these.

### Reading $P(H \mid E)$: posterior and likelihood

[Q] [01:01:01] [slide 12] A student asks whether $P(H \mid E)$ can be read as the probability that the hypothesis is correct, given the evidence.

[A] [01:01:15] The instructor first answers that this is what is called the likelihood, the likelihood of evidence $E$ given $H$, and that these are some of the terminologies [heard: "technologies"]. The student restates the question: the evidence is already given, so what is the probability that the hypothesis is correct? [01:01:35] The instructor agrees: that is what is being computed, and it is called the posterior probability. The student checks that $P(H \mid E)$ can be interpreted that way, and the instructor says yes, exactly. [Note for the writer: the first reply mixes up the two terms. $P(H \mid E)$ is the posterior probability of the hypothesis given the evidence, which is the student's reading; the likelihood is $P(E \mid H)$, the probability of the evidence given the hypothesis. The instructor settles on the right term at 01:01:35.]

### The Naive Bayes classifier: where it is used

[01:01:43] [slide 12] The instructor says the class is going to study the Naive Bayes classifier [heard: "name based classifier"], which is used in many places: spam filtering, sentiment analysis, document categorization, medical diagnosis. The basis of the Naive Bayes classifier is Bayes' theorem [heard: "base ceremony"]. The slide introduces some terminology, but the basic formula is the one that comes from Bayes' theorem.

### Example 4: the word "offer" in spam email

[01:02:36] [slide 13] To explain the notation, a problem is given. [01:02:54] The instructor says that although this example appears all of a sudden, it is the problem solved in the previous class: how to identify an email as spam if it contains the word "offer". Here the problem is set slightly differently.

[Instructor asks] Could the class recall that problem? He says that last time he taught only total probability, not Bayes' theorem, but told the class it was the fundamental idea of Bayes' theorem. The problem was: detect whether an email is spam or not spam. [01:03:59] He decides it is spam if there is a word called "offer", or some kind of mischievous attachment. Then Bayes' theorem gives the probability that it is spam if it has "offer"; all of that was computed last time. [on screen: in red ink, "$P(\text{Spam} \mid \text{'offer'})$" in the middle of the slide; at the bottom right, "Spam" over "'offer'", with "not Spam" struck out beside it, and below that a word in quotes that cannot be read, probably "attachment" from what was said.] [Note for the writer: in the week 3 lecture, the spam example (week 3 slide 19) used two independent features, the word "offer" (probability 0.6) and a suspicious link (probability 0.4), and was worked as an example of independent events, just before the law of total probability was taught. It was not a Bayes problem and had no attachment; the instructor's memory of it here is loose.]

[01:03:59] [slide 13] What is given in this problem (an 18 second look back at slide 11 falls in this stretch):

- $P(\text{Spam}) = P(H_1) = 0.3$,
- $P(\text{Not spam}) = P(H_2) = 0.7$, since there are only two categories.

[01:05:02] [slide 13]

- $P(\text{"offer"} \mid \text{Spam}) = P(E \mid H_1) = 0.8$: if the mail is spam, the probability that the word "offer" occurs in it is 0.8.
- $P(\text{"offer"} \mid \text{Not spam}) = P(E \mid H_2) = 0.1$: if the email is not spam, the probability that "offer" occurs in it is 0.1, a very small probability (against 0.8, which is very high).

The task is to find the probability that an email is spam given that it contains the word "offer".

[Instructor asks] Notation-wise this is already given on the slide, but what is it the probability of?

[Class] [01:05:52] Students answer: $H_1$ given $E$ [heard: "Edge one by"].

[01:05:54] The instructor says it is the probability that the email is spam given that it contains "offer", and now Bayes' theorem is used, with the same idea as before: reverse the condition. He says the formula aloud:

$$P(\text{Spam} \mid \text{"offer"}) = \frac{P(\text{"offer"} \mid \text{Spam})\,P(\text{Spam})}{P(\text{"offer"} \mid \text{Spam})\,P(\text{Spam}) + P(\text{"offer"} \mid \text{Not spam})\,P(\text{Not spam})},$$

where the denominator is $P(\text{"offer"})$ expanded by total probability. He says it is the same idea only, and does not put the numbers in. [Note for the writer: the slide gives no answer. With the given numbers,
$P(H_1 \mid E) = \frac{0.8 \times 0.3}{0.8 \times 0.3 + 0.1 \times 0.7} = \frac{0.24}{0.24 + 0.07} = \frac{0.24}{0.31} = \frac{24}{31} \approx 0.774$.
So an email containing "offer" is spam with probability about 77%, up from the prior 30%.]

### Example 5: weather and play, the question

[01:06:04] [slide 14] The terminology slide (prior $P(h)$, evidence $P(D)$, posterior $P(h \mid D)$, likelihood $P(D \mid h)$, and $P(h \mid D) \propto P(D \mid h)\,P(h)$) is on screen for about 40 seconds. The instructor says it is not the important one for now and moves on: [01:06:46] [slide 15] this one is the important one.

Here the class is given historical data, and the aim is to predict something using the historical data. [01:06:58] The table gives, for each day, the weather and whether the player played: yes or no. It is a classifier problem. He warns against reading the table as a rule such as "if it is sunny, the answer must be no": on some sunny days the player did not go to play, and on other sunny days he did play. That is why it is historical data: it records what the player did. Based on it, given the weather, the question is the probability that he will play, or will not play.

[01:07:59] [slide 15] He reads the slide: the table represents the historical data showing the weather conditions and the corresponding decision of the player (play yes or no). Based on the historical data, if the weather is sunny, what is the probability that the player will play or not play? So two probabilities are to be found, using Bayes' theorem:

- $P(\text{Play} = \text{Yes} \mid \text{Weather} = \text{Sunny})$,
- $P(\text{Play} = \text{No} \mid \text{Weather} = \text{Sunny})$.

### Example 5: the class builds the formula

[Instructor asks] [01:09:05] [slide 15] Can the class give the formula, first for $P(\text{Play} = \text{Yes} \mid \text{Weather} = \text{Sunny})$?

[Class] [01:09:15] A student answers: the probability that weather is sunny given play equals yes. The instructor writes it, correcting himself to "weather equal to sunny given play equal to yes" [heard: "Play Quiz to Yes"], times the probability that play equals yes. [01:09:45] For the denominator, students give: sunny if yes and sunny if no. [01:09:58] The instructor writes the denominator: the probability that weather is sunny given play equals yes times the probability that play equals yes, plus the probability that weather is sunny given play equals no [Class: "No"] times the probability that play equals no.

[on screen, in red ink beside the first question on slide 15:

$$= \frac{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y)}{W(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y) + P(W{=}S \mid Pl{=}N)\,P(Pl{=}N)},$$

with $W$ for weather, $S$ for sunny, $Pl$ for play; a first try at the numerator is struck out and rewritten.]

[Note for the writer: the denominator in the ink begins with "$W($" where it should be "$P($". The intended formula is

$$P(Pl{=}Y \mid W{=}S) = \frac{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y)}{P(W{=}S \mid Pl{=}Y)\,P(Pl{=}Y) + P(W{=}S \mid Pl{=}N)\,P(Pl{=}N)}.$$

]

[01:10:21] Once the formula is written, the instructor says, it tells you which things you must know: $P(\text{Weather} = \text{Sunny})$; the probability that the weather is sunny if the player plays, $P(W{=}S \mid Pl{=}Y)$; the probability that the player plays, $P(Pl{=}Y)$; the probability that the weather is sunny if the player does not play, $P(W{=}S \mid Pl{=}N)$; and the probability that the player does not play, $P(Pl{=}N)$. [He calls the expression he has just written "the numerator" at 01:10:21; it is the denominator.]

### Example 5: from the raw rows to a frequency table

[01:11:21] [slide 15, then slide 16 from 01:11:32] If these probabilities can be read straight from the table, well and good; otherwise, simplify the table first. There are three weathers [heard: "mothers"]: sunny, overcast, rainy. There are only two decisions, no and yes. He counts: sunny and no, one, two, so 2; sunny and yes, one, two, three, so 3. In the same way overcast and no, which is the intersection of overcast and no: [01:12:24] there is none, so 0; overcast and yes is 4; then rainy and no, rainy and yes. Written this way, the probabilities are easy to read off. [Slide 16, "Steps to Apply Bayes Theorem", shows the result: Step 1, view or collect the raw data; Step 2, convert the raw data into a frequency table; Step 3, calculate the row and column sums to obtain the probabilities.]

| Weather | No | Yes |
| --- | --- | --- |
| Sunny | 2 | 3 |
| Overcast | 0 | 4 |
| Rainy | 3 | 2 |

### Example 5: $P(\text{Yes})$ and $P(\text{No})$

[01:12:24] [slide 16] Both $P(\text{Play} = \text{Yes})$ and $P(\text{Play} = \text{No})$ are needed.

[Instructor asks] What is $P(\text{Play} = \text{Yes})$, the probability that the player will play?

[Class] [01:13:05] A student: 9 by 14.

[01:13:08] The instructor confirms 9/14 and shows where it comes from. The yes column is $3 + 4 + 2 = 9$. [01:13:31] The number of observations is $2 + 3 + 4 + 3 + 2 = 14$ (the overcast-no cell is 0), so

$$P(\text{Yes}) = \frac{9}{14}.$$

[01:13:44] Similarly the no column is $2 + 0 + 3 = 5$ [heard: "probability of five"], out of 14 data in all, so

$$P(\text{No}) = \frac{5}{14}.$$

So $P(\text{Play} = \text{No})$ and $P(\text{Play} = \text{Yes})$ are done. Next come the probabilities of sunny given yes and sunny given no. [Slide 15 is on screen again from 01:14:06 to 01:14:34, then slide 16, then slide 17 from 01:14:48.]

Checked: the 14 rows of slide 15 give these counts; $9 + 5 = 14$.

### Example 5: $P(\text{Sunny})$ and $P(\text{Sunny} \mid \text{Yes})$

[01:14:51] [slide 17] The next slide shows the same table with the row totals and column totals added, so $P(\text{No})$ and $P(\text{Yes})$ are as computed. Along the rows: sunny's total is $2 + 3 = 5$, so

$$P(\text{Sunny}) = \frac{5}{14}, \qquad P(\text{Overcast}) = \frac{4}{14}, \qquad P(\text{Rainy}) = \frac{5}{14}.$$

| Weather | No | Yes | Row total | |
| --- | --- | --- | --- | --- |
| Sunny | 2 | 3 | 5 | $P(\text{Sunny}) = 5/14$ |
| Overcast | 0 | 4 | 4 | $P(\text{Overcast}) = 4/14$ |
| Rainy | 3 | 2 | 5 | $P(\text{Rainy}) = 5/14$ |
| Column total | 5 | 9 | 14 | |
| | $P(\text{No}) = 5/14$ | $P(\text{Yes}) = 9/14$ | | |

What is still needed is $P(\text{Sunny} \mid \text{Yes})$ and $P(\text{Sunny} \mid \text{No})$.

[01:15:56] For sunny given yes (a student calls out "3 by 9"), he uses the definition of conditional probability:

$$P(\text{Sunny} \mid \text{Yes}) = \frac{P(\text{Sunny} \cap \text{Yes})}{P(\text{Yes})}.$$

The sunny-and-yes cell is 3, so $P(\text{Sunny} \cap \text{Yes}) = 3/14$, and $P(\text{Yes}) = 9/14$ was found already. [01:17:10] After a false start in which he writes a product in the denominator and strikes it out, he settles it:

$$P(\text{Sunny} \mid \text{Yes}) = \frac{3/14}{9/14} = \frac{3}{9}.$$

[01:17:50] A student repeats 3 by 9, and the instructor confirms.

[on screen, in red ink at the top right of slide 17: "$P(\text{sunny} \mid \text{yes}) =$" (later ringed), then $\frac{P(\text{Sunny} \cap \text{Yes})}{P(\text{Yes})}$, a struck-out line beneath it, and $= \frac{3/14}{9/14}$ after a messy first version struck out and rewritten.]

Checked: $\frac{3/14}{9/14} = \frac{3}{9} = \frac{1}{3}$. Right.

[Q] [01:17:53] A student asks whether such a long calculation is really needed, since the answer is clearly visible in the table.

[A] [01:18:00] The instructor says he wanted to go by the formula, which is why he did it this way. It can be taken directly from the table, as the student says: there are 9 yes in total, and of these, 3 are sunny, so the probability that the weather is sunny given that the player plays is 3/9. If there is any confusion, go by the formula: $\frac{3/14}{9/14} = \frac{3}{9}$.

### Example 5: the two answers, 0.60 and 0.40

[01:19:00] [slide 17] Back in Bayes' theorem: $\frac{3}{9}$ times $P(\text{Yes}) = \frac{9}{14}$, divided by $P(\text{Sunny})$, which is already in the table as $\frac{5}{14}$ [heard: "15 by 14"]. Simplifying gives 0.6:

$$P(\text{Yes} \mid \text{Sunny}) = \frac{P(\text{Sunny} \mid \text{Yes})\,P(\text{Yes})}{P(\text{Sunny})} = \frac{\frac{3}{9} \times \frac{9}{14}}{\frac{5}{14}} = 0.60.$$

[on screen: by the end of this part the red ink on slide 17 also shows $\frac{3}{9} \times \frac{9}{14}$ over a long fraction bar with $5/14$ under it (written below the slide's formulas), two lines under 0.60, ticks by the slide's $\frac{3}{9} \times \frac{9}{14}$, by 0.60, by 0.40, by the sunny-no count 2, by the column totals 5 and 9, and by $P(\text{sunny}) = 5/14$. The $\frac{a}{b} > \frac{c}{b}$ note on the slide picture comes after this part.]

In the same way, $P(\text{No} \mid \text{Sunny}) = 0.40$:

$$P(\text{No} \mid \text{Sunny}) = \frac{P(\text{Sunny} \mid \text{No})\,P(\text{No})}{P(\text{Sunny})}.$$

[01:19:39] The numerator is $\frac{2}{5}$ [heard: "32 by 5"] times $\frac{5}{14}$: the sunny-and-no cell is 2 out of 5 no, so $P(\text{Sunny} \mid \text{No}) = 2/5$, either read this way or computed the way he did for yes. So

$$\frac{\frac{2}{5} \times \frac{5}{14}}{\frac{5}{14}} = 0.40.$$

The two answers are 0.60 and 0.40.

Checked: $\frac{3}{9} \times \frac{9}{14} = \frac{3}{14}$, and $\frac{3/14}{5/14} = \frac{3}{5} = 0.60$. $\frac{2}{5} \times \frac{5}{14} = \frac{2}{14}$, and $\frac{2/14}{5/14} = \frac{2}{5} = 0.40$. They add to 1, as two posteriors over the only two outcomes must. The denominator $P(\text{Sunny}) = 5/14$ also equals the total-probability form written on slide 15: $\frac{3}{9} \cdot \frac{9}{14} + \frac{2}{5} \cdot \frac{5}{14} = \frac{3}{14} + \frac{2}{14} = \frac{5}{14}$.

### Question: why not read 3/5 and 2/5 from the sunny row?

[Q] [01:20:01] A student says that if only the sunny row of the table is considered, the probabilities come out as 3/5 and 2/5, which is exactly 0.6 and 0.4. The student understands that Bayes' theorem is being used, but the answer comes out of the table itself, and asks whether it can be done that way.

[A] [01:20:31] The instructor first says no: what the table gives is only sunny given yes, not the other way round, so Bayes' theorem has to be used. [01:20:39] A second student argues that it can be done: for the probability of playing when the weather is sunny, the total for sunny is 5 and yes is 3, so it is directly 3/5. [01:20:57] The instructor agrees ("3 by 4", a slip for 3 by 5). The second student adds that given sunny, the total is always 5, and for no it is simply 2/5. [01:21:10] The instructor confirms: 3/5 and 2/5. [Note for the writer: the students are right, and the instructor's first answer is not. A table of counts gives conditional probabilities in both directions. Within the sunny row, $P(\text{Yes} \mid \text{Sunny}) = \frac{n(\text{Sunny} \cap \text{Yes})}{n(\text{Sunny})} = \frac{3}{5}$ and $P(\text{No} \mid \text{Sunny}) = \frac{2}{5}$, the same as Bayes' theorem gives, because $\frac{P(\text{Sunny} \mid \text{Yes})\,P(\text{Yes})}{P(\text{Sunny})} = \frac{(3/9)(9/14)}{5/14} = \frac{3/14}{5/14} = \frac{3}{5}$. Bayes' theorem is needed when only $P(E \mid H)$ and $P(H)$ are known, as in Examples 1 to 4, not the joint counts. The instructor's "3 by 4" at 01:20:57 is a slip of the tongue; the value is 3/5.]

[The part is cut here, at 01:21:12, in the middle of this exchange. Part 5 carries on with it: at 01:21:19 a student says overcast and rainy can be left out of consideration, and at 01:21:44 the instructor restates the question.]
