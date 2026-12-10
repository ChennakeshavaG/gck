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
