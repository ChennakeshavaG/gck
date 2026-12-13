## Part 6 of 6 (01:42:35 to 02:02:22)

This part finishes the proof that, for two features that are conditionally independent given the class, $P(X_1 \cap X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$. The instructor starts it in ink on slide 21, a student asks him to explain the last step again on a blank slide, and he writes the whole proof out a second time on slide 22. He states the general form for $n$ features, says that conditional independence lowers the cost of estimation, and leaves slide 23 (the number of parameters) for the class to read. A student asks for a real example, and the instructor gives one on slide 24, real estate data where price depends on the area in square feet and the area is worked out from length and breadth; the student objects that length and area are not independent. The instructor then puts up slide 25 (the Naive Bayes classifier) and stops: he will teach it next time, slowly, in 20 to 30 minutes. The rest is questions about practice problems, how to reach the instructor and the learning facilitator, the discussion forum, quizzes and assignments, and whether the slides will be shared.

### The two-feature product rule, worked on slide 21

[01:42:35] [slide 21] The instructor is proving the line on the slide

$$P(X_1, X_2 \mid Y) = P(X_1 \mid X_2, Y)\,P(X_2 \mid Y),$$

where a comma means "and" (intersection). He starts from the right-hand side and uses the conditional probability formula, which he has ringed on the left of the slide:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

Here, in the first factor, $B$ is replaced by $X_2 \cap Y$. [Instructor asks] He asks the class what the formula then gives. [Class] [01:43:19] Students answer with pieces of it ("X2 intersection", "probability of ..."). [unclear: the replies are fragments in the captions.]

[01:43:22] He spells it out: with $A = X_1$ and $B = X_2 \cap Y$,

$$P(X_1 \mid X_2 \cap Y) = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)}.$$

The second factor $P(X_2 \mid Y)$ also gets the formula written out:

$$P(X_2 \mid Y) = \frac{P(X_2 \cap Y)}{P(Y)}.$$

So the right-hand side is

$$\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot \frac{P(X_2 \cap Y)}{P(Y)},$$

and the two $P(X_2 \cap Y)$ cancel [on screen: in ink at the bottom right of slide 21, the two $P(X_2 \cap Y)$ struck out].

[01:44:24] For the left-hand side he writes the comma as an intersection, $P((X_1 \cap X_2) \mid Y)$ [on screen: written in ink at the left of slide 21, beside the second bullet], and asks the class to say what it equals.

[Q] [01:44:56] A student asks him to explain the last step again.

[A] [01:44:59] He agrees. [on screen: from 01:44:48 the slide show is ended and started again; a dialog asks whether to keep the ink, then the editor and the presenter view show briefly.]

[Q] [01:45:12] A student asks him to use a blank slide, so the class can follow it more easily.

[A] [01:45:15] He says he will.

### The same proof again, on a blank slide

[01:45:54] [slide 22] On a new blank slide he writes what he wants to prove (a comma means intersection):

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y) \cdot P(X_2 \mid Y).$$

[01:46:38] He starts with the right-hand side. He calls $X_1$ "A" and $X_2 \cap Y$ "B" [on screen: "A" and "B" written under the first line], so the first factor is $P(A \mid B)$, and he uses

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad A = X_1, \quad B = X_2 \cap Y$$

[on screen: written at the top right]. After the bar there is $X_2 \cap Y$. [Instructor asks] He asks the class for the numerator. [Class] [01:47:36] A student answers [unclear: the captions give "Bye", probably "Y", ending "$X_1$ intersection $X_2$ intersection $Y$"].

[01:47:37] He confirms, and divides by $P(B) = P(X_2 \cap Y)$. For $P(X_2 \mid Y)$ he writes the formula straight away, $\frac{P(X_2 \cap Y)}{P(Y)}$. So

$$\text{RHS} = \frac{P(X_1 \cap X_2 \cap Y)}{P(X_2 \cap Y)} \cdot \frac{P(X_2 \cap Y)}{P(Y)},$$

and [01:48:01] the two $P(X_2 \cap Y)$ cancel [on screen: both struck out], leaving $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$.

[01:48:09] Then the left-hand side. [01:48:35] Here $X_1 \cap X_2$ plays the part of $A$ and $Y$ the part of $B$, so by the same formula

$$\text{LHS} = P(X_1 \cap X_2 \mid Y) = \frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}.$$

Both sides are the same [on screen: two vertical strokes between RHS and LHS, read as "equal"]. [Class] [01:48:56] A student says yes. So he has shown first that

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y)\,P(X_2 \mid Y).$$

[01:49:29] Now he uses the assumption: the features are independent given $Y$, so by the definition of conditional independence (slide 20) the $X_2$ in the first factor can be skipped, $P(X_1 \mid X_2 \cap Y) = P(X_1 \mid Y)$ [on screen: the $X_2$ in that factor struck out and ticked]. Therefore

$$P(X_1 \cap X_2 \mid Y) = P(X_1 \mid X_2 \cap Y)\,P(X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y)$$

[on screen: this line ringed at the bottom of slide 22]. He says the features $X_1, X_2$ are independent features [Note for the writer: what is assumed is conditional independence of $X_1$ and $X_2$ given $Y$, that is $P(X_1 \mid X_2 \cap Y) = P(X_1 \mid Y)$. He also says "now $X_2$ and $Y$ are independent", which is a slip: $X_2$ and $Y$ are not assumed independent; if they were, the features would carry no information about the class.] This is what conditional independence means, and he stresses that this formula is very important and will be used frequently.

The proof was checked: both sides equal $\frac{P(X_1 \cap X_2 \cap Y)}{P(Y)}$, so the multiplication rule holds for any events with $P(X_2 \cap Y) > 0$, and the final product needs the conditional independence assumption.

### The general form for $n$ features

[01:49:29] Similarly, he says, one can derive it for $n$ features:

$$P(X_1 \cap X_2 \cap \cdots \cap X_n \mid Y) = \prod_{j=1}^{n} P(X_j \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y).$$

[01:50:33] [slide 21 from 01:50:16, where the product formula is on the slide, with the expanded product written under it in ink] He explains that the product symbol is the capital pi, and its meaning is $P(X_1 \mid Y)$ times $P(X_2 \mid Y)$, and so on, multiplied. This is what is called conditional independence. [Note for the writer: the $n$-feature form comes from applying the multiplication rule repeatedly, $P(X_1, \ldots, X_n \mid Y) = P(X_1 \mid X_2, \ldots, X_n, Y)\,P(X_2 \mid X_3, \ldots, X_n, Y) \cdots P(X_n \mid Y)$, and then dropping the other features from each condition by the assumption.]

### Why assume it: the cost of estimation

[01:50:33] He says he leaves one thing to the class: the reason conditional independence is assumed here is that it reduces the estimation cost a lot. He asks them to go through the slide, and says he will explain next time how conditional independence reduces the estimation cost, if they do not understand it.

[01:50:56] [slide 23] [on screen: slide 23, "Question: Number of Parameters", shown for about 30 seconds and not read out.] The slide says that to describe $P(X_1, \ldots, X_n \mid Y)$ and $P(Y)$ with all $X_i$ and $Y$ binary, $2(2^n - 1) + 1$ parameters are needed without the conditional independence assumption and $2n + 1$ with it. [Note for the writer: checked; for $n = 3$ this is $2(8 - 1) + 1 = 15$ against $2 \cdot 3 + 1 = 7$. The instructor did not go through this slide; it is to be explained next time.]

[Q] [01:51:38] [slide 22] A student checks: on the right side, in the first factor, $X_2$ was removed because the features are independent given $Y$?

[A] [01:51:41] The instructor says yes, exactly.

### A real example: real estate data

[Q] [01:51:48] The same student says the formula can be followed, but not how it makes sense; the student asks for a real example.

[A] [01:51:58] [slide 24] The instructor takes real estate data and writes a row of features on a blank slide [on screen: "Real Estate", then "House No.", "Length" (with "breadth" squeezed after it), "No. of Area Sq Feet" boxed, a struck-out "Pr", "Location" [unclear: the handwriting reads like "Locn"; he says "location"], and "Price"]. The columns are the house number, the length of the house, the area or number of square feet, the price, the location and so on. [01:53:04] The dependent variable would be the price [on screen: "Y" written over "Price"].

[01:53:09] The price depends directly on the number of square feet. The number of square feet can be calculated from the length and the breadth. So instead of using the length (and breadth), you can directly use the area: you can skip the length and use the area directly for the price [on screen: an arrow from Price back to Area, an arrow from Area back to Length, "X" ringed over Length, "Z" over Area, joined by an arc]. That, he says, is what he means here.

[Q] [01:53:50] The student objects: $X_1$ and $X_2$ are supposed to be independent, but here area depends on length, and the price is $Y$; so length and area are dependent features, not independent.

[A] [01:54:05] The instructor agrees that length and area are dependent. But what he ultimately wants is the price, $Y$, and the price depends directly on the area in square feet, which is calculated from length and breadth and in the end gives you the area. So without using the length you can go directly from the area to the price. If the area were not there, then you would require both (length and breadth), and you could not say they are independent. That is where conditional independence is. [Note for the writer: the example fits the pattern of slide 20 with Length as $X$, Price as $Y$ and Area as $Z$: once the area is known, the length tells nothing more about the price, $P(\text{Price} \mid \text{Length}, \text{Area}) = P(\text{Price} \mid \text{Area})$, or equally $P(\text{Length} \mid \text{Price}, \text{Area}) = P(\text{Length} \mid \text{Area})$. Here the conditioning variable is the area, a feature. The Naive Bayes assumption is a different statement: the features are independent of each other given the class (here, the price). Length and area are not independent given the price, since the area is computed from the length and breadth, so the student's objection is right for the Naive Bayes assumption. Use the example, if at all, only for the slide 20 idea.]

### The Naive Bayes classifier, left for next time

[01:54:52] [slide 25] The instructor puts up the Naive Bayes classifier slide and says he does not want to rush it, so he will stop for today. The Naive Bayes [heard: "name place", "name based"] classifier is a very important thing and he wants to go a little slowly. Next time he will take this left-out part first, which will take at least 20 to 30 minutes, and then go to the next topic.

[01:55:30] He asks the class to go through two things before then: this slide on the Naive Bayes classifier [heard: "is place fair"], and how conditional independence reduces the cost of estimation, which is why the assumption is made. He links it to Mathematical Foundations for Machine Learning (MFML): there the class has met linearly independent and linearly dependent vectors. What is computed there is also the dependency in the data, for example redundant data, and these ideas are all related to each other.

### Questions at the end

[01:56:40] He asks whether there are any questions today.

[Q] [01:56:41] A student asks for some questions to work on for practice.

[A] [01:56:55] The instructor says they are in the slides: many practice problems are at the end of the deck. The deck has 73 slides, of which only about 51 are covered in class; the rest are practice problems.

[Q] [01:57:23] A student asks how to reach the instructor, or someone else who can help, with doubts while solving problems.

[A] [01:57:35] Through email only; there is no other way. If some discussion is needed, the student can fix a time with the instructor or with the section's learning facilitator, and a one-to-one meeting can be arranged if needed.

[Q] [01:58:18] The student asks how to set up a one-to-one meeting.

[A] [01:58:19] First contact the instructor by email and get the explanation by email. A small doubt that can be cleared very quickly can be asked in class. Anything that takes longer should go by email, because the syllabus has to be covered in 16 lectures [unclear: he says "16 lecture hours ... each lecture hour is 22 hours ... 16 lectures"; perhaps 16 lectures of 2 hours each]. If further discussion is needed after that, a meeting can be fixed.

[Q] [01:59:13] The student checks: for the learning facilitator and the one-to-one meeting, should the student send an email to fix it?

[A] [01:59:19] Yes, send an email.

[Q] [01:59:22] The student asks whether the support email ID the institute has provided is the way to do it.

[A] [01:59:28] The instructor says that is another way, but it is not being followed. He mentions a discussion forum in the e-learning portal, where students can discuss among themselves as well as with the instructor and the learning facilitator. He will check whether it is enabled. On such a forum, a student who finds an easier way of doing something can tell the others, and if somebody gives a wrong explanation, others can point it out; that way everyone learns.

[02:00:22] The student remarks that the class does not use that portal for discussion. [02:00:26] The instructor says he will look into it; for now email is better, and the forum would be a very good way of learning.

[Q] [02:00:39] A student asks when the quizzes and assignments are.

[A] [02:00:40] Assignments will be posted very soon. The dates for quizzes and assignments still have to be fixed, and that will be done very soon. He then closes the class, saying he has another class.

[Q] [02:01:06] A student says some steps of the Bayes' theorem derivation at the start of the lecture were missed, and asks him to explain them.

[A] [02:01:15] The instructor says he has to go to another class, so he is stopping now. The learning facilitator can explain it, or the student can contact him by email: the names of the instructor and the learning facilitator are on the course page in Taxila [heard: "Taxila", "taxi"], the e-learning portal. If the student still cannot follow it, they will help. The student can also join the next class a little early, and it will be explained then.

[Q] [02:02:13] A student asks whether this deck, with the blank slides written on, will be shared, meaning the whole deck.

[A] [02:02:15] The instructor says the lecture slides are shared on the e-learning portal (Taxila). [on screen: slide 25 in the editor, deck slide 37 of 78, then a dialog asking whether to save the changes to the deck.]

[02:02:22] The student thanks him. The part, and the recording's speech, ends here.
