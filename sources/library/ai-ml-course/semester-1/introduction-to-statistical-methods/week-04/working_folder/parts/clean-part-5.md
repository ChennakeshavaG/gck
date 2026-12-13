## Part 5 of 6 (01:21:19 to 01:41:24)

This part finishes Example 5 (weather and play) and starts the material that leads to the Naive Bayes classifier. It opens in the middle of a student discussion, begun at the end of part 4, about whether $P(\text{Yes} \mid \text{Sunny})$ can be read straight off the frequency table as $3/5$; the instructor agrees it can and says he will think about whether there is a catch. He then shows that to decide whether the player plays, only the two numerators of Bayes' formula need comparing, since the denominators are the same. Several student questions follow on which events play the role of $E_1, E_2, E_3$ and $A$, on mutual exclusivity, and on why Bayes' theorem is needed at all; the instructor answers the last one by writing Bayes' formula for $P(Y \mid S)$ on slide 16. He then introduces the Naive Bayes classifier (slide 18), glances at slide 19, defines conditional independence with the thunder and flu examples (slide 20), and begins on slide 21: the multiplication rule $P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$, what conditional independence turns it into, and the start of a proof of the multiplication rule. The part ends in the middle of that proof.

### Example 5: can the answer be read straight from the table?

[01:21:19] [slide 17] [Q] (This continues a question from the end of part 4.) A student says that the question only asks about sunny weather, so overcast and rainy can be left out of consideration, and the probabilities come straight from the Sunny row of the table. Another student adds the same reading for the other rows: for Overcast, Yes is 100% and No is 0%; for Rainy, Yes is 40% and No is 60%. [Checked: Overcast has 4 Yes and 0 No, so 100% and 0%; Rainy has 2 Yes and 3 No out of 5, so 40% and 60%.]

[A] [01:21:44] The instructor restates the question: can one write directly that the answers are $3/5$ and $2/5$? The students say yes, and one adds that in a multiple-choice question this would save the lengthy calculation. The instructor first says there must be some catch, otherwise there would be no reason to go through all these calculations. A student explains the reasoning: the given event has already happened, the weather is sunny, so the choice is between Yes and No within the Sunny row, and for Sunny the total is always 5; it does not change. The instructor accepts this: once Sunny is fixed, it is fixed, and that is true.

[01:22:42] The student adds that the example is simple because the data are given as a table, which is why the answer can be counted; if the same problem were given in words, as a word problem, it could not be solved this way. Another student points out that the Sunny row total is taken over both Sunny-No and Sunny-Yes.

[01:23:07] The instructor agrees that what the students are saying is correct and that it seems straightforward. He suggests that the example may be worked the long way to show how Bayes' theorem is used. He says he will give it a little more thought and tell the class in the next session whether there is a case where the calculation is really needed.

[Note for the writer: there is no catch. With a table of counts, $P(\text{Yes} \mid \text{Sunny})$ is the share of Sunny days that are Yes, $3/5 = 0.6$, and $P(\text{No} \mid \text{Sunny}) = 2/5 = 0.4$, exactly the Bayes answers of slide 17. The two routes must agree, because Bayes' formula with counts reduces to the same ratio: $\frac{(3/9)(9/14)}{5/14} = \frac{3/14}{5/14} = \frac{3}{5}$. Bayes' theorem is needed when the joint counts are not available and only $P(\text{Sunny} \mid \text{Yes})$, $P(\text{Yes})$ and so on are given, as in the student's word-problem remark and in Examples 1 to 4.]

### Will the player play? Comparing only the numerators

[01:23:07] [Instructor asks] Sometimes the question is simply: if the weather is sunny, will the player play or not? Using the two numbers, what is the answer?

[01:24:14] [Class] A student starts on a different calculation: to check yes and no both, and for the probability that the weather is sunny given that the player plays, the sample space changes, because it is confirmed that the player plays, so the sample space is 9, "and for Sunny it will be 5". [Note for the writer: the student's idea is right but the count is off. Given Yes, the sample space is the 9 Yes days, and of those 3 are Sunny, so $P(\text{Sunny} \mid \text{Yes}) = 3/9$, as on slide 17. The 5 is the Sunny row total over both Yes and No.]

[01:25:01] The instructor says his question is simpler. The two probabilities $0.6$ and $0.4$ have been computed [heard: "Point 7.4"]. From these he wants the class to conclude whether the player will play when the weather is sunny.

[01:25:38] [Class] Since the probability of Yes is higher, the player will play. [A] The instructor agrees: the answer is yes, he will play.

[01:25:46] He then makes a point about such questions. If the question only asks whether the player plays, the denominator does not need to be computed; the numerator alone is enough. The two answers are $P(\text{Yes} \mid \text{Sunny})$ and $P(\text{No} \mid \text{Sunny})$, and both have the same denominator, $P(\text{Sunny})$. What is done in the end is to compare these two numbers. He writes [on screen, slide 17, bottom right]:

$$\frac{a}{b} > \frac{c}{b} \quad\Longrightarrow\quad a > c,$$

and explains that the common $b$ cancels, so comparing the numerators is enough. (While saying it he first says "A by B is greater than C by D", then corrects himself to "C by B".) [Note for the writer: the step needs $b > 0$, which holds here since $b = P(\text{Sunny}) = 5/14$.]

[01:26:47] If the question asks specifically for the probability, the full formula has to be used; otherwise the numerators are enough. The two numerators are

$$P(\text{Sunny} \mid \text{Yes})\,P(\text{Yes}) = \frac{3}{9} \times \frac{9}{14} = \frac{3}{14}, \qquad P(\text{Sunny} \mid \text{No})\,P(\text{No}) = \frac{2}{5} \times \frac{5}{14} = \frac{2}{14}.$$

Since $\frac{3}{14} > \frac{2}{14}$, the player will play. The denominator cancels out. [Checked: both products are right, and they add to $\frac{5}{14} = P(\text{Sunny})$. Each numerator is the joint probability, so the comparison is the comparison of the counts 3 and 2 in the Sunny row.] [Instructor asks] whether this is clear; [Class] yes.

### Questions on Example 5: which events are which

[01:27:30] [slide 17, then slide 16 from 01:27:48] [Q] A student asks how one knows, in an example like this, what the events $E_1, E_2, E_3$ are and what the probability being calculated is: how does one know that $E_1, E_2$ are the weather (sunny, overcast) and the probability is of yes or no?

[A] [01:27:49] The instructor says only three kinds of weather are assumed here: sunny, overcast and rainy. These three are mutually exclusive events, $E_1, E_2, E_3$. The other event is play: No is one event and Yes is another. That is how the theorem is used here.

[01:28:24] [Q] The student asks whether Yes and No are also mutually exclusive.

[A] [01:28:28] The instructor says yes, these are all mutually exclusive; what matters in the end is what is given in the problem.

[Note for the writer: the labelling in this answer does not match the formula used. In slide 02's statement, $P(E_i \mid A) = \frac{P(E_i)P(A \mid E_i)}{\sum_j P(E_j)P(A \mid E_j)}$, the $E_i$ are the mutually exclusive events summed over in the denominator, and $A$ is the event observed. In Example 5 the denominator sums over Play: $P(S \mid Y)P(Y) + P(S \mid N)P(N)$. So $E_1 = \text{Yes}$ and $E_2 = \text{No}$ (they are mutually exclusive and cover everything), and $A = \text{Sunny}$, the observed weather. The weather values are also mutually exclusive among themselves, but they are not the $E_i$ in this calculation.]

[01:28:43] [Q] A student says that in this example there is only one feature, the weather. If there were more than one feature and the question were the same (if the weather is sunny, what is the probability), what then?

[A] [01:28:51] The instructor says it is a good observation and true, and that the previous question was also very valid. He does not answer further here. [The slides that follow, on Naive Bayes and conditional independence, deal with more than one feature.]

[01:29:06] [slide 17] [Q] Another student asks how these events can be mutually exclusive, when the player decides whether to play based on the weather: the two are dependent, not exclusive.

[A] [01:29:12] The instructor repeats that $E_1, E_2, E_3$ are sunny, overcast and rainy, and that one event is Yes and another is No. A student puts it this way: the weathers are mutually exclusive among themselves (sunny or rainy), not with Yes or No. The instructor agrees: the weathers are mutually exclusive with each other, and play Yes and play No are taken separately, each as one event. The student accepts that play and weather are not exclusive of each other, but the weathers are exclusive among themselves.

### Why Bayes' theorem, if the conditional probability can be computed directly?

[01:30:11] [slide 18 briefly from 01:29:32, then slide 16 from 01:30:20, written on] [Q] A student asks to go back to the example. If $E_1, E_2, E_3$ are sunny, overcast and rainy, and the probability wanted is that of Yes (leaving No aside), then $P(\text{Yes} \mid \text{Sunny})$ is $P(A \mid E_1)$. That is a conditional probability, not Bayes' theorem; Bayes' theorem should go the other way round. For the first answer, could one simply write $P(Y \cap S)$ divided by the probability of the condition?

[A] [01:30:34] The instructor writes [on screen, slide 16]: $P(Y \mid S) = ?$, with "A" written over $Y$ and "$E_1$" over $S$, and $P(N \mid S) = ?$ below. He confirms that the question is $P(\text{Yes} \mid \text{Sunny})$, which is what has been computed. Another student says Bayes' theorem is used for conditional probabilities, so both are Bayes' theorem.

[01:31:28] The instructor says that writing $P(Y \cap S)$ over $P(S)$ is giving the proof of Bayes' theorem: it is how the class proceeded at the start of the lecture. He starts writing $\frac{P(Y \cap S)}{P(\ldots)}$ [on screen; later struck out] and says the probability of $Y \cap S$ is itself $P(S \mid Y)$ times $P(Y)$.

[01:32:13] A student says that $P(Y \cap S)$ cannot be calculated without Bayes' theorem, and that Bayes' theorem is what lets one calculate it. Another student suggests the first student is confusing conditional with dependent. [Note for the writer: the first claim is not right. From the table, $P(Y \cap S) = 3/14$ directly (3 of the 14 days are Sunny and Yes), and then $P(Y \mid S) = \frac{3/14}{5/14} = \frac{3}{5}$ by the definition of conditional probability, with no Bayes' theorem. The multiplication rule $P(Y \cap S) = P(S \mid Y)P(Y) = \frac{3}{9} \cdot \frac{9}{14} = \frac{3}{14}$ gives the same number.]

[01:32:32] The instructor agrees with the second student. Here Bayes' theorem is used because the conditional probability is reversed: $Y$ given $S$ is turned into $S$ given $Y$, times $P(Y)$, divided by the probability of the total event, which is $P(S)$, not $P(Y)$. He writes, over several struck-out attempts [on screen, slide 16]:

$$P(Y \mid S) = \frac{P(S \mid Y)\,P(Y)}{P(S \mid Y)\,P(Y) + P(S \mid N)\,P(N)}.$$

While writing the denominator he says "probability of $S$ intersection $Y$ into probability of $Y$ plus probability of $S$ intersection no into probability of no". [Note for the writer: a slip of the tongue. The denominator is $P(S) = P(S \mid Y)P(Y) + P(S \mid N)P(N) = \frac{3}{14} + \frac{2}{14} = \frac{5}{14}$, as written in the ink. $P(S \cap Y) \cdot P(Y)$ would be $\frac{3}{14} \cdot \frac{9}{14}$, which is not a term of the total probability sum.]

[01:33:19] The student says they are still confused and will explore it further; the instructor agrees.

### The Naive Bayes classifier

[01:33:25] [slide 18] The instructor says this concept is an interesting one. A Naive Bayes classifier is a set of simple and efficient machine learning algorithms used to solve various classification and regression problems. What it introduces is an assumption: conditional independence among the input features. The meaning of conditional independence will be studied in detail. Why assume it: once it is assumed, the computation becomes very simple, and the computational cost reduces a lot. That is the reason conditional independence is used. Naive Bayes is also used in text classification, and in many other places.

[01:34:28] [slide 19, 14 seconds; not discussed] [01:34:34] He says he will go straight to conditional independence.

### Conditional independence

[01:34:34] [slide 20] Naive Bayes assumes conditional independence among the input features, given the class label: the input features are assumed to be conditionally independent of one another, given the target class.

The definition: $X$ is said to be conditionally independent of $Y$ given $Z$ if the probability distribution of $X$ is independent of the value of $Y$, given the value of $Z$. Mathematically,

$$P(X = x_i \mid Y = y_j, Z = z_k) = P(X = x_i \mid Z = z_k) \quad \text{for all } i, j, k.$$

[01:35:38] He reads it: the comma in the condition means intersection, $Y = y_j$ and $Z = z_k$. $X = x_i$ means the random variable takes the value $x_i$. The probability that $X$ takes the value $x_i$, given the intersection of $Y = y_j$ and $Z = z_k$, does not depend on the event $Y = y_j$: it equals the probability that $X = x_i$ given $Z = z_k$ alone. Written simply,

$$P(X \mid Y \cap Z) = P(X \mid Z),$$

whether $Y$ occurs or not; one does not have to bother about $Y$.

[01:36:20] Day-to-day examples. First, the probability that thunder occurs given rain and lightning. Rain is $Y$, lightning is $Z$, thunder is $X$. If there is lightning, thunder follows: thunder depends directly on lightning, no matter whether it is raining or not. So

$$P(\text{Thunder} \mid \text{Rain} \cap \text{Lightning}) = P(\text{Thunder} \mid \text{Lightning}).$$

[01:37:10] Second, flu given fever and a blood test result. The blood test result tells whether there is flu, whether or not there is fever; the fever is secondary. Here fever is $Y$, the blood test result is $Z$, and $X$ is the person having flu, which depends on the blood test result. So

$$P(\text{Flu} \mid \text{Fever} \cap \text{Blood test}) = P(\text{Flu} \mid \text{Blood test}).$$

[01:37:44] He says the next step is to derive, mathematically, what conditional independence gives for a number of events.

[01:38:01] [slide 20, with a short look at slide 21 at 01:37:58] [Q] A student says the formula is understood, but asks why fever is removed in the second example, or rain in the first.

[A] [01:38:13] The instructor says that if lightning has happened, thunder will definitely happen; it does not depend on the rain. Of course thunder is related to rain, but it depends directly only on lightning, and that is how $Y$ is eliminated.

[Note for the writer: a useful way to put the answer: conditional independence does not say that $X$ and $Y$ are unrelated. Thunder and rain do go together, because both come with storms. It says that once $Z$ is known, knowing $Y$ as well changes nothing about $X$. Once it is known whether there was lightning, also knowing whether it rained does not change the chance of thunder.]

### Applying conditional independence: two features given the class

[01:38:41] [slides 20 and 21 in turn, slide 21 from 01:39:06, written on] The instructor points out a difference from the previous slide. There, the intersection was after the bar, in the condition: $P(X \mid Y \cap Z)$. Conditional independence in that form reads $P(X_1 \mid X_2 \cap Y) = P(X_1 \mid Y)$, which is the slide's example $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$. Now he wants a formula for $P(X_1 \cap X_2 \mid Y)$, where the intersection comes before the bar.

[01:39:43] The multiplication rule for this case [heard: "South" for "So"] is

$$P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y).$$

If conditional independence holds, then

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y),$$

which he writes at the bottom of the slide [on screen: $P(X_1, X_2 \mid Y) = P(X_1 \mid Y) \cdot P(X_2 \mid Y)$, in red]. The derivation is simple: look at the right-hand side of the multiplication rule. [Instructor asks] the class for the formula for $P(X_1 \mid X_2, Y)$. Because of the independence, $P(X_1 \mid X_2, Y)$ is the probability of $X_1$ "comma $Y$". [Note for the writer: a slip of the tongue. Under conditional independence $P(X_1 \mid X_2, Y) = P(X_1 \mid Y)$, "$X_1$ given $Y$", as on the slide; substituting this into the multiplication rule gives $P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$.] So the result comes directly from the multiplication rule.

[01:40:47] But how is the multiplication rule itself proved, that $P(X_1, X_2 \mid Y)$ equals $P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$? [on screen, slide 21: ticks over the multiplication rule, its right-hand side underlined; at the top right, an arrow to "RHS", then $= P(X_1, X_2 \mid Y)$ and $= P(X_1 \mid X_2, Y)\,P(X_2 \mid Y)$, underlined.]

[01:41:24] He starts with the right-hand side [on screen: "RHS $= \frac{P(\ \ )}{P(\ \ )}$", filled in during the next minutes]. [Instructor asks] for the conditional probability formula for the first factor, $P(X_1 \mid X_2, Y)$; the second factor, $P(X_2 \mid Y)$, he keeps as it is for now. $X_2, Y$ means $X_2 \cap Y$, so the denominator of the first factor is $P(X_2 \cap Y)$:

$$\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot P(X_2 \mid Y).$$

[The part ends here, in the middle of the proof; part 6 continues it from 01:42:35 with the formula $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ and $B = X_2 \cap Y$. The completed ink on slide 21 and slide 22 shows the remaining steps: $P(X_2 \mid Y) = \frac{P(X_2 \cap Y)}{P(Y)}$, the two $P(X_2 \cap Y)$ cancel, and the right-hand side becomes $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)} = P(X_1 \cap X_2 \mid Y)$, the left-hand side.]
