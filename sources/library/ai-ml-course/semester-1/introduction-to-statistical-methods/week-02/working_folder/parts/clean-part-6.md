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
