## Part 1 of 6 (00:00:41 to 00:22:46)

This part opens lecture 3. The instructor sets out the day's three topics (conditional probability, independent events, total probability), motivates conditional probability with a disease and blood test example, and gives the notation $P(B \mid A)$ and the formula $P(B \mid A) = P(A \cap B)/P(A)$. From it he gets $P(A \cap B) = P(A)\,P(B \mid A)$, and shows why the definition of independent events from lecture 2, $P(A \cap B) = P(A)\,P(B)$, follows: for independent events $P(B \mid A) = P(B)$. He explains the reduced sample space with the Venn diagrams on slide 05, then states the multiplication rule for three events and for $n$ events, and, after a student asks how the three-event rule comes about, draws three overlapping circles and writes the two conditional probabilities that make it up. He then starts Example 1, the loan defaults table, and sets up part a. The part ends mid-sentence, while the instructor is writing down $P(A \cap B)$ for part a. The greeting is left out.

### The day's topics

[00:00:49] [slide 01 from 00:01:08] The instructor says a new topic starts today. [00:01:12] So far the class has dealt with probabilities that can be computed in a straightforward way: the number of favourable outcomes divided by the total number of outcomes. Sometimes, though, one event may affect the probability of another event, and that has to be taken into account. This is where the concept of **conditional probability** comes in. Together with it the class will see **independent events**, and finally **total probability**. These are the three things in probability theory for today (slide 01, Agenda).

### Conditional probability: the idea and the notation

[00:02:16] [slide 02 from 00:02:22] The instructor repeats that one event may affect another: the probabilities assigned to various events depend on the experimental situation when the assignment is made. [slide 03 from 00:02:40] The class will examine how the information that an event $A$ has occurred affects the probability assigned to $B$. He stresses the wording: he is not saying that event $A$ affects event $B$; it affects the *probability* of the other event, and the class has to be careful with these words. [Note for the writer: at this point the instructor says "so that we call it as independent events". From the context he means conditional probability, or dependence between events: the sentence is about one event changing the probability of another. Independent events are the opposite case, where it does not.]

[00:03:17] [slide 03] His example: $B$ might refer to an individual having a particular disease in the presence of certain symptoms. If a blood test is performed on the individual and the result is negative, the probability of having the disease will change. It depends on whether the person really has the disease or not, and the test result affects that probability. (The slide adds that the probability should decrease, but not usually to zero, since blood tests are not infallible; the instructor did not read this part out.)

[00:03:17] The notation is $P(B \mid A)$: "B", a straight vertical line, "A". The instructor reads it aloud as "B by A". [00:04:18] It means the probability of the event $B$ if the event $A$ has already occurred. This is what is called the **conditional probability**. [Note for the writer: the instructor reads $P(B \mid A)$ as "B by A" throughout the lecture, but slide 04 itself says to read it as "B given A", not "B by A". The posts should say "the probability of B given A".]

[Q] [00:04:57] A student who joined five minutes late asks the instructor to repeat this.

[A] [00:05:02] [slide 03; slide 04 from 00:05:44] The instructor repeats: today's topic is conditional probability, where one event may affect the probability of another event, and he will give many examples today. $P(B \mid A)$ means the probability of event $B$ if $A$ has already occurred.

### The formula for conditional probability

[00:05:02] [slide 04 from 00:05:44] The formula is simple. Since $A$ has already occurred, the total probability is taken to be $P(A)$, so

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

[00:06:05] [slide 04] How to remember it: the numerator is always $P(A \cap B)$, and the denominator is whatever comes after the vertical line. In the same way one can ask for the probability of $A$ given $B$, that is, if $B$ has already occurred, what is the probability that $A$ will occur. The numerator is again $P(A \cap B)$, and the denominator is now $P(B)$:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$

(Slide 04 writes the numerator of the first formula as $P(A \text{ and } B)$; the instructor says "A and B" is the same as $A \cap B$.)

[00:06:05] From these one also gets a formula for $P(A \cap B)$. [00:07:08] [slide 04]

$$P(A \cap B) = P(A)\,P(B \mid A),$$

which needs the denominator to be nonzero, otherwise one cannot divide. Similarly

$$P(A \cap B) = P(B)\,P(A \mid B), \qquad P(B) \ne 0.$$

Both are the same, and both equal $P(A \cap B)$. [Note for the writer: for the first form the instructor says "probability of B not equal to 0". The condition there is $P(A) \ne 0$, since $P(B \mid A)$ divides by $P(A)$; slide 04 has it right. $P(B) \ne 0$ goes with the second form.]

### Why independent events satisfy $P(A \cap B) = P(A)\,P(B)$

[00:07:08] [slide 04] The class has already defined independent events (lecture 2).

[Instructor asks] [00:07:08] How are $A$ and $B$ defined to be independent? They are independent if $P(A \cap B)$ equals what?

[Class] [00:08:10] Probability of $A$ into probability of $B$.

[00:08:13] [slide 04] Good: $P(A \cap B) = P(A)\,P(B)$. The instructor says that last time he did not explain where that formula came from, and now the class can see why. Take the first form, $P(A \cap B) = P(A)\,P(B \mid A)$. If $A$ and $B$ are independent events, the occurrence of $A$ does not affect the probability of $B$.

[Instructor asks] [00:09:14] So what is $P(B \mid A)$?

[Class] [00:09:19] Probability of $B$.

[00:09:22] [slide 04] Yes: $P(B \mid A)$ is just $P(B)$, because $A$ is not affecting it. Whether $A$ occurs or does not occur does not matter if they are independent. Putting this into the formula gives straight away

$$P(A \cap B) = P(A)\,P(B),$$

and that is why the definition of independence was given that way. Similarly, from $P(A \cap B) = P(B)\,P(A \mid B)$: if the events are independent, $P(A \mid B)$ is simply $P(A)$, giving the same product. So the definition of independence is a valid one, and it agrees with the conditional probability formula.

### The reduced sample space (slide 05)

[00:09:26] [slide 04; slide 05 from 00:10:12] The instructor turns to the Venn diagram on slide 05. [00:10:28] [slide 05] Event $A$ is one circle and event $B$ is the other; the whole box is the set of all outcomes, the sample space. The overlap is $A \cap B$. In $P(A \mid B) = P(A \cap B)/P(B)$, $B$ is now taken as the entire thing, and the overlap $A \cap B$ is measured against it; that division gives the conditional probability. (Slide 05 states this in bullets: conditioning on an event $B$ means assuming $B$ has occurred; the original sample space $S$ or $\Omega$ is restricted to $B$; all outcomes outside $B$ are excluded; and, in red, $B$ becomes the new effective sample space, with probabilities recalculated relative to $B$. The left diagram shades only the overlap, labelled $\mathbb{P}[A \cap B]$; the right one shades all of $B$, labelled $\mathbb{P}[A \cap B]/\mathbb{P}[B]$.)

[Q] [00:11:04] [slide 05] A student asks whether one can say that independence depends on conditional probability: that is, when two events are independent, conditioning has no effect.

[A] [00:11:13] The instructor first starts to say that independent events do not ... ; the student restates: if independent events occur, then conditional probability "will not occur", can one say it like that? [00:11:32] The instructor agrees: if $A$ and $B$ are independent, then the conditional probability and the plain probability are one and the same ($P(B \mid A) = P(B)$). The student is "very much correct".

### The multiplication rule

[00:11:46] [slide 06 from 00:11:54] The formula $P(A \cap B) = P(A)\,P(B \mid A)$ can be generalised. [Note for the writer: the instructor says "probability of B by A into probability of B by A" here; it is a slip for $P(A)\,P(B \mid A)$.] For three events $A$, $B$, $C$:

$$P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B).$$

The class will not derive this formula formally. In case all three are independent: $B$ is independent of $A$, so $P(B \mid A) = P(B)$; [00:12:46] $C$ is independent of both $A$ and $B$, so $P(C \mid A \cap B) = P(C)$. Then $P(A \cap B \cap C)$ is the product $P(A)\,P(B)\,P(C)$. But for general events, not necessarily independent, the formula above is the one to use. This is known as the **multiplication rule of probability**.

[00:12:46] [slide 06] It generalises to $n$ events. If $A_1, A_2, \dots, A_n$ are events, then

$$P(A_1 \cap A_2 \cap \cdots \cap A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2)\,P(A_4 \mid A_1 \cap A_2 \cap A_3) \cdots P(A_n \mid A_1 \cap A_2 \cap \cdots \cap A_{n-1}).$$

[00:13:48] The way to remember it: start with $P(A_1)$, and each next factor is the probability of the next event given all the earlier ones. [Note for the writer: at 00:12:46 the instructor says "probability of A1 A2 given A1"; he means $P(A_2 \mid A_1)$, as he then says and as the slide has.]

[Q] [00:14:05] A student asks how $P(C \mid A \cap B)$ comes into the formula, and whether it can be derived.

[A] [00:14:17] The instructor says it can be visualised for three events and goes to draw it. [00:15:02] His tablet is not connected at first, so there is a short pause before he can write. [00:15:24] [slide 06] He draws three events [on screen: in red ink on slide 06, a box labelled S holding three overlapping circles A, B and C, with the part where all three overlap filled in]. The box is the sample space $S$; the region common to all three circles is $A \cap B \cap C$. $P(A)$ is the whole circle $A$ [on screen: circle A hatched]. Then he writes [on screen: $P(B \mid A)$ underlined in the slide's blue formula, and below it, $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$]:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

[00:16:31] [Instructor asks] The probability of $A \cap B$ divided by what? [00:16:58] [Class] Probability of $A$.

[00:16:57] Similarly, $P(C \mid A \cap B)$ is $P(A \cap B \cap C)$ divided by something. [Instructor asks] Divided by what? [00:17:19] [Class] $A \cap B$. He writes [on screen: $P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}$]:

$$P(C \mid A \cap B) = \frac{P(A \cap B \cap C)}{P(A \cap B)}.$$

[00:17:26] [slide 06] He says that is what the formula means: this is the Venn diagram for three events. For four events one has to draw one more circle in the same way and visualise it; the region common to all of them is what the product gives. [Note for the writer: the instructor does not say the last step aloud. Putting the two definitions into the right side of the rule, $P(A)$ and $P(A \cap B)$ cancel: $P(A) \cdot \frac{P(A \cap B)}{P(A)} \cdot \frac{P(A \cap B \cap C)}{P(A \cap B)} = P(A \cap B \cap C)$. That is the derivation the student asked for. A student's name spoken at 00:17:04 is left out.]

### Example 1: loan defaults by age, setting up part a

[00:17:26] [slide 07 from 00:17:48] The instructor says: let us see some examples of how one event affects the other. [Note for the writer: he says "examples of the independent events" here; the examples that follow are conditional probability examples.] The table gives people in different age groups who have and have not defaulted on loans. The age groups are three: young, middle-aged and senior citizens. [00:18:29] Each group is split into two: no loan default, and yes, they have defaulted on a loan.

| Loan default | Young | Middle-aged | Senior citizens | Total |
| --- | --- | --- | --- | --- |
| No | 10503 | 27368 | 259 | 38130 |
| Yes | 3586 | 4851 | 120 | 8557 |
| Total | 14089 | 32219 | 379 | 46687 |

He reads off that the total number of young people is 14,089, and says that among them the number with no loan default is 3,586. [Note for the writer: this is a slip. Among the young, 10,503 did not default and 3,586 did default; $10503 + 3586 = 14089$. The table itself adds up: rows $10503 + 27368 + 259 = 38130$ and $3586 + 4851 + 120 = 8557$; columns $10503 + 3586 = 14089$, $27368 + 4851 = 32219$, $259 + 120 = 379$; grand total $38130 + 8557 = 14089 + 32219 + 379 = 46687$.]

[00:18:29] [slide 07; a glance at slide 08 from 00:20:14 to 00:20:32] Here age and default are linked: one event affects the other. Part a asks: what is the probability that a person will not default on the loan, given he or she is middle-aged? [00:19:31] "Given" means "if": if the person is middle-aged, what is the probability that the person will not default on the loan? This is where conditional probability comes in. How to recognise a conditional probability question: look for words like "if" or "given". "Given" marks the condition; here the condition is that the person is middle-aged [on screen: "given he/she is middle-aged" underlined in part a].

[00:19:31] He first starts to name the events as $A$ = the person will not default on the loan, $B$ = the person is middle-aged, then [00:20:35] [slide 07 from 00:20:32] changes them round and writes [on screen: "A → a person is middle age", "B → not default on loan"]:

- $A$: the person is middle-aged;
- $B$: the person does not default on the loan.

[Instructor asks] [00:20:35] With this notation, what is asked?

[Class] [00:21:30] Probability of $B$ given $A$. (One student says "A intersection B".)

[00:21:39] [slide 07] The instructor confirms: $P(B \mid A)$, not $P(A \mid B)$, because the condition is that the person is middle-aged. [00:21:44] $P(B \mid A)$ asks: if $A$ occurs, that is, if the person is already middle-aged, what is the probability that the person does not default on the loan? This is how conditional probability comes into the picture. The formula is the simple one [on screen: $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$ written at the right]:

$$P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$

$A \cap B$ means both must hold: the person is middle-aged and has not defaulted on the loan.

[Instructor asks] [00:21:44] Can you tell me that number?

[Class] [00:22:42] 27,368.

[00:22:44] [slide 07] The instructor says "Good, 27,368" [on screen: a tick beside 27368 in the table] and begins to write "this is equal to 27,368 ...". [Note for the writer: as a probability, $P(A \cap B) = \frac{27368}{46687} = 0.5862 \approx 0.59$, and $P(A) = \frac{32219}{46687} = 0.6901 \approx 0.69$, so part a is $P(B \mid A) = \frac{27368}{32219} = 0.8494 \approx 0.85$. Part 2 shows the lecturer and the class going back and forth over which total to divide by; see the notes on slides 07 and 08 in `slides.md`.]

[The part ends here, mid-sentence, at 00:22:46, while the instructor is writing down $P(A \cap B)$ for part a.]
