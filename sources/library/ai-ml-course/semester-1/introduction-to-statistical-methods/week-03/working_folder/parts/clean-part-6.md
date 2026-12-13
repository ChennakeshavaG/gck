## Part 6 of 6 (01:42:22 to 02:02:52)

This part finishes the gas station example of the law of total probability (slides 25 and 27), then works the binary communication channel example (slides 28 to 30): the events, the given and derived conditional probabilities, the probability that a 1 is received by total probability, and the probability that a 1 was sent given that a 1 is received, which the instructor points to as Bayes' theorem, next lecture's topic. He sums up the three ideas of the lecture (conditional probability, independent events, total probability). The rest is questions about the exams (closed and open book, calculators, writing steps, syllabus), real applications, where to get help, and the annotated slides. Slides 12, 11, 12 and 10 are on screen during the questions with no new teaching. The part starts mid-calculation: the set-up of the gas station formula is at the end of part 5.

### Gas station example: finishing the total probability sum

[01:42:22] [slide 25] [Instructor asks] What is $P(B \mid A_1)$? [Class] Thirty percent.

[01:42:33] [slide 25] The instructor confirms: 30%, because only 30% of the customers using regular gas fill the tank. So if a person uses regular gas, the probability that the person fills the tank is $\frac{30}{100}$. The probability of $A_1$ is already given as $\frac{40}{100}$. For $A_2$, 60% fill the tank, so $\frac{60}{100}$, multiplied by the probability of $A_2$, $\frac{35}{100}$. For $A_3$ it is 50%, multiplied by $\frac{25}{100}$. [on screen: the ink on slide 25, $P(B) = P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3) = \left(\frac{30}{100} \times \frac{40}{100}\right) + \left(\frac{60}{100} \times \frac{35}{100}\right) + \left(\frac{50}{\;}\right.$, the last bracket left unfinished.]

[01:43:39] [slide 25, then slide 27 from 01:43:48] He goes through it on the solution slide: the probability of $A_1$ times the probability of $B$ given $A_1$, and the same for $A_2$ and $A_3$:

$$P(B) = P(A_1)P(B \mid A_1) + P(A_2)P(B \mid A_2) + P(A_3)P(B \mid A_3)$$
$$= (0.4 \times 0.3) + (0.35 \times 0.6) + (0.25 \times 0.5) = 0.455.$$

So the probability that the next customer fills the tank is 0.455. [Checked: $0.12 + 0.21 + 0.125 = 0.455$. Right.] He says one or two more problems can be done.

### Binary communication channel: the problem

[01:43:39] [slide 28 from 01:44:10] The instructor reads the next problem. A simple binary communication channel carries messages using only two signals, 0 and 1. For a given binary channel, 40% of the time a 1 is transmitted. The probability that a transmitted 0 is correctly received is 0.90, and the probability that a transmitted 1 is correctly received is 0.95. Determine (a) the probability of a 1 being received, and (b) given that a 1 is received, the probability that a 1 was transmitted. He asks the class to read the problem carefully, and reads it a second time.

[01:46:07] [slide 28] [Instructor asks] Is the problem statement understood? [Class] One student says not exactly.

[01:46:20] [slide 28] He goes through it statement by statement. The channel carries messages using only the two signals 0 and 1. 40% of the time a 1 is transmitted. [Instructor asks] What is the probability that a 1 is transmitted? [Class] Forty percent (one student says 60%). He confirms 40%, that is 0.4. [Instructor asks] What is the probability that 0 is transmitted? [Class] Sixty percent (one student says 50%). He confirms 60%, because only 0 and 1 are sent.

[01:47:12] [slide 28] Next, what does "a transmitted 0 is correctly received" mean? If 0 is transmitted, it is the probability that 0 is received. There can be an error in the channel: a 0 sent can arrive wrongly. The probability that a sent 0 arrives as 0 is given as 0.9. In the same way, if 1 is transmitted, the probability that 1 is received is given as 0.95.

[01:47:41] [slide 28] What is asked is the probability that a 1 is received at the other end. When a 1 is received, there are two possibilities on the transmitting side: a 0 might have been transmitted and wrongly received as 1, or a 1 might have been transmitted and correctly received. The receiver gets a 1, but it is not certain that what was sent was received correctly, so the transmitted signal may be 0 or 1.

### Binary channel: the events and the given probabilities

[01:48:44] [slide 28, then slide 29 from 01:48:52] He names the events:

- $A$: the event that 1 is transmitted, so $\bar{A}$ is the event that 0 is transmitted;
- $B$: the event that 1 is received [heard: "P"], so $\bar{B}$ is the event that 0 is received [heard: "P bar"].

Already seen: $P(A) = 0.4$ and $P(\bar{A}) = 0.6$; these two are given. [on screen: ticks beside the lines for $A$ and $B$; 0.4, 0.6 and 0.95 underlined.]

[01:49:46] [slide 29, with slide 28 from 01:49:38 and slide 29 again from 01:50:00] Going back to the problem statement: the probability that a transmitted 1 is correctly received is 0.95. $A$ is the event that 1 is transmitted and $B$ the event that 1 is received, so "if 1 is transmitted, 1 is received" is $B$ given $A$:

$$P(B \mid A) = 0.95.$$

[on screen: top right, "$A \; (B \mid A)$" with two ticks.] He asks whether it is clear why $P(B \mid A)$ is 0.95. [Class] Yes.

[01:50:58] [slide 29] If 1 is transmitted but 0 is received, that is $\bar{B}$ given $A$ (wrongly received), and it is the complement:

$$P(\bar{B} \mid A) = 1 - 0.95 = 0.05.$$

Similarly, "0 is correctly received" is also given, 0.90. That is $\bar{B}$ given $\bar{A}$, where $\bar{A}$ is that 0 is transmitted (he first says "0 is received" and corrects himself): if 0 is transmitted, the probability that 0 is received is

$$P(\bar{B} \mid \bar{A}) = 0.90.$$

[01:51:58] [slide 29] And if 0 is transmitted but 1 is received:

$$P(B \mid \bar{A}) = 1 - 0.9 = 0.1.$$

[Checked: right, and these are the four values on slide 29. The captions trail off at "that is point"; the value is 0.1, as on the slide.]

### Binary channel, part (a): the probability that a 1 is received

[01:51:58] [slide 29] To find $P(B)$, the instructor uses the total probability formula. $A \cup \bar{A}$ covers everything: either 1 is transmitted or 0 is transmitted, since only these two signals are used. So $A$ and $\bar{A}$ are exhaustive and mutually exclusive [heard: "mutually exhaustive"], and

$$P(B) = P(B \mid A)P(A) + P(B \mid \bar{A})P(\bar{A}).$$

[on screen: the ink on slide 29 under "a) $P(B)$": $= P(B \mid A)P(A) + P(B \mid \bar{A})\,P(\bar{A})$.]

[Q] [01:53:26] [slide 28 from 01:53:30] A student asks to go back to the previous slide: it says the probability that a transmitted 0 is correctly received is 0.90, so there is a probability that it is not correctly received, and then it could be what?
[A] The instructor asks what "not correctly received" means. The student answers that it can only be 0 or 1, so it means a 1 is received, and says it is clear. The instructor agrees.

[01:54:05] [slide 29 from 01:54:04] Now it is simple. $P(B \mid A)$ is given [unclear: he reads it as 0.9 here], times $P(A) = 0.4$, plus $P(B \mid \bar{A}) = 0.1$ times $P(\bar{A}) = 0.6$. He leaves the class to simplify it. [on screen: the ink on slide 29, $= 0.95 \times 0.4 + 0.1 \times 0.6 =$, not finished.] [Note for the writer: $P(B \mid A) = 0.95$, as the slide and the ink have it. $P(B) = 0.95 \times 0.4 + 0.1 \times 0.6 = 0.38 + 0.06 = 0.44$, the value on slide 30. The instructor did not say the final number aloud.]

### Binary channel, part (b): the probability that a 1 was sent, given a 1 is received

[01:54:05] [slide 29] So $P(B)$ comes from total probability. For $P(A \mid B)$, by the conditional probability formula [heard: "Five conditional probability formula"],

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

[on screen: ink under "b) $P(A \mid B)$": $= \frac{P(A \cap B)}{P(B)}$; at the right, $P(B)$ double underlined.]

[01:55:17] [slide 30 from 01:55:18] But $P(A \cap B)$ is not given in the problem. [on screen: the ink on slide 30, $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ with the numerator boxed.] What is known is $B$ given $A$. [Instructor asks] What is the formula? [Class] A student answers with $P(B \mid A)$ times $P(A)$ [unclear: the captions read "PA intersection P on CA"].

[01:56:10] [slide 30, then slide 31 from 01:56:16] He explains: $P(A \cap B)$ can be computed because $P(B \mid A)$ is known and $P(A)$ is known, so

$$P(A \cap B) = P(B \mid A)P(A), \qquad P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}.$$

[on screen: at the right of slide 30, $P(A \mid B) = \dots$ and $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$, showing where $P(A \cap B) = P(B \mid A)P(A)$ comes from. Slide 30 prints the answer: $P(A \mid B) = \frac{0.95(0.4)}{0.44} = 0.863$, and shows the channel as a diagram: $A$ (in with 0.4) and $\bar{A}$ (in with 0.6) on the left, $B$ and $\bar{B}$ on the right, arrows $A \to B$ 0.95, $A \to \bar{B}$ 0.05, $\bar{A} \to B$ 0.1, $\bar{A} \to \bar{B}$ 0.9.] [Checked: $0.38 / 0.44 = 0.8636$. Right; the instructor did not say the number aloud.]

This, he says, is what the class will study in detail next time: it is called Bayes' theorem [heard: "base"]. With it you can reverse the probability: you go one way, then reverse it, so from $B$ given $A$ you can find $A$ given $B$. How to do this will be seen next class. He asks the class to go through the other examples and the exercise problems.

### Summary of the lecture and what comes next

[01:57:16] [slide 31, then slide 32 from 01:57:18] In this class three things were covered: first, conditional probability; second, independent events; [Class] total probability. Next class is Bayes' theorem [heard: "base"], which he calls a very important theorem in probability theory.

### Questions about the exams and the course

Slides on screen during the questions: slide 12 for a moment at 01:57:26, slide 11 from 01:57:32 (with the ink for parts a to d already on it), slide 12 from 02:00:12, slide 10 in the editor at 02:02:26, then from 02:02:40 the file window, with an error dialog about an expired display driver [on screen: the file window; nothing taught].

[Q] [01:57:56] A student asks whether printouts of these slides are allowed in the exam.
[A] No: the EC-2 [heard: "EC to"] exam is closed book, so nothing is allowed. The comprehensive exam will be open book; for that, these slides will be given out as watermarked slides by the operations team [heard: "by the operation"], and students take a printout and bring it to the exam.

[Q] [01:58:31] The student asks which calculator is allowed.
[A] Only programmable calculators are not allowed; any other calculator is allowed.

[Q] [01:58:49] Another student asks whether scientific calculators are allowed.
[A] Yes, only programmable calculators are not allowed.

[Q] [01:59:01] A student asks whether, in the exam, it is enough to put the values in and write the answer, or whether each step must be written out to get the marks.
[A] Write one or two more steps: the steps also carry marks. Sometimes people skip the steps and get fewer marks, so it is better to write one or two steps that show how the answer was reached.

[Q] [01:59:46] The same student says that in the last question (the binary channel) he named the events A, B, C and D instead of $A$ and $\bar{A}$, and asks whether that is fine if the events are defined correctly in the statement.
[A] Yes.

[Q] [02:00:11] A student asks what the syllabus is for the EC-2 exam: four chapters or about eight?
[A] The EC-2 exam covers the first eight lectures; the EC-3 exam covers the entire course, all 16 lectures [heard: "the entire first two 16"].

[Q] [02:00:29] A student says the session was mostly theory and asks whether there is a real application of conditional and total probability.
[A] Of course, there are many. He has another class to go to, so this can be discussed some time when there is time. He adds that the problems themselves show it: the nature of the problems shows that probability theory has real-world applications.

[Q] [02:01:09] A student explains that the course is new to everyone, the class discusses it in a messaging group, and some people are sharing question papers [unclear: "on cost and all that"], which confuses them; that is why they are asking here.
[A] The instructor says to discuss among themselves, and if there is a problem, to write to him or to the section's learning facilitator, who can also help. He stresses practising the problems: when a concept is new, it can seem understood, but without practice it is easily forgotten, so practising is important. He closes the session.

[Q] [02:02:35] A student asks him to upload the slides.
[A] The slides are already uploaded on Taxila (the course site). The student means the copy with the handwriting on it [heard: "some idiots"]. The instructor says he has not saved the annotations, and from next time on he will save them and upload them. The recording ends here.
