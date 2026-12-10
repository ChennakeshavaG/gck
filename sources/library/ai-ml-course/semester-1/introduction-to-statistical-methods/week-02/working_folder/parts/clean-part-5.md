## Part 5 of 6 (01:12:50 to 01:30:02)

This part covers the three definitions of probability in the Session 2 deck. The instructor gives the classical definition (favourable outcomes over possible outcomes) and works two die examples, then the empirical definition and the law of large numbers, with a coin. Students ask whether a sample space can have one element, and how empirical probability differs from true probability. He then gives the axiomatic definition (three axioms), the scale from 0 to 1, the general addition rule and the complement rule, puts off independent events until after some problems, and starts Example 1: which assignments of probability to four outcomes are permissible. The part ends while part (d) of Example 1 is being settled and part (e) is about to start.

### The classical definition of probability

[01:12:50] [slide 31] The instructor defines the probability of an event. An event was defined a moment earlier as any subset of the outcomes. In the classical approach,

$$P(\text{event}) = \frac{\text{number of favourable outcomes}}{\text{total number of possible outcomes}}.$$

He adds that the empirical probability on the next slide is the number of times the event occurs divided by the total number of observations, and says the two are one and the same.

[Note for the writer: the two definitions are not the same thing. The classical one counts outcomes and assumes every outcome is equally likely; it needs no experiment. The empirical one is a relative frequency taken from trials that were actually run. The law of large numbers (below) is what links them: over many trials the empirical value comes close to the classical one. The instructor makes the same claim again at 01:19:58, and a student gives the correct distinction at 01:21:08.]

[01:13:53] [slide 26] He goes back to the die: the sample space is $S = \{1, 2, 3, 4, 5, 6\}$. Take the event $A$ of getting an odd number, $A = \{1, 3, 5\}$ [heard: "two, one or three or five"].

[Instructor asks] What is the probability of this event?

[01:14:06] Three outcomes are favourable and there are six outcomes in all, so

$$P(A) = \frac{3}{6} = \frac{1}{2}.$$

[Instructor asks] [01:14:06] He asks the class for another event.

[Class] [01:14:32] A student suggests an event of numbers less than some value [unclear: the captions read "less than two"; from what is written next it is most likely "less than five"].

[01:14:35] The instructor takes the event of getting a number less than five, $A = \{1, 2, 3, 4\}$ [on screen: written in red under the slide, "A = {1, 2, 3, 4}. Prob A = 4/6 = 2/3"]. Four outcomes are favourable out of six:

$$P(A) = \frac{4}{6} = \frac{2}{3}.$$

So the probability of an event is found in this way: favourable divided by possible. [Slide 29, union and intersection, is on screen for a few seconds at 01:15:14 and is not discussed.]

### The empirical definition and the law of large numbers

[01:15:20] [slide 32] The slide calls empirical, or relative frequency, probability the second type of objective probability: the number of times an event occurs as a proportion of a known number of trials, or the fraction of the time similar events happened in the past:

$$\text{empirical probability} = \frac{\text{number of times the event occurs}}{\text{total number of observations}}.$$

The instructor says the formula is there to know and is not very important, but the law on the slide is very important. **Law of large numbers:** over a large number of trials, the empirical probability of an event will approach its true probability.

[Instructor asks] [01:15:37] He asks what this means, and starts with a coin [heard: "tossing at the iron"]: what is the probability of getting heads?

[Class] [01:16:05] Students answer one, fifty percent, and 0.5.

[01:16:06] The instructor confirms: one favourable outcome, two possible outcomes, so the probability is $\frac{1}{2}$.

[Instructor asks] [01:16:10] Using this example, can someone explain the law of large numbers?

[Class] [01:16:21] A student says that if the experiment is repeated many times, say 100 or 1000, the result will be exactly one half.

[01:16:25] The instructor agrees. When the experiment is done only five times with an unbiased coin, it can happen that all five tosses give heads, or four heads and one tail. One should not be puzzled by that. The thing to do is to increase the number of trials, to 100, 1000 and so on; as the number grows, the proportion of heads tends to the actual probability. That is the law of large numbers.

[Note for the writer: the student's "exactly one half" is too strong, and the instructor's "tend to" is the right word. Over 1000 tosses the proportion of heads will be close to 0.5 but is rarely exactly 0.5; the law says the proportion gets closer to 0.5 as the number of tosses grows.]

### Questions: a sample space with one element; empirical and true probability

[Q] [01:17:17] [slide 32] A student asks whether a sample space can have only one element, and whether that would still be a random experiment.

[A] [01:17:27] The instructor first says no, it would not; in reality there must be at least two elements. Other students add that the probability would always be one, and that the outcome would be known.

[Q] [01:17:47] The student presses: in theory one could have a die with the same number on every face.

[A] [01:17:54] The instructor agrees. If all six faces show 6 [heard: "sample space will be 6"], there is only one outcome; if every face shows 1, the sample space has only one element and the result is always 1. So a sample space of one element can exist, as the student says, and the probability of that outcome is always 1 (a student says 100 percent).

[Note for the writer: for the die with 6 on every face the sample space is $S = \{6\}$, one element; "the sample space will be 6" means the single outcome 6, not six elements.]

[Q] [01:18:27] The student asks whether this would still count as a random experiment, since the outcome is certain. Another student says that would contradict the definition.

[A] [01:18:35] The instructor says it does not qualify. By the definition given earlier, a random experiment is one where the outcome is not known beforehand; here it is known before the die is thrown.

[Q] [01:18:51] The same student asks about one of the random experiment examples on an earlier slide, about counting how many words occur in King Lear, and asks whether the instructor could go through it.

[A] [01:19:18] The instructor says the class is now at a very preliminary level and will go step by step and in depth; that kind of example and the rest of what the student asks about will come in the following classes.

[Q] [01:19:42] Another student did not follow the difference between empirical probability and true probability, and asks for it again.

[A] [01:19:51] [slide 31, then slide 32 at 01:20:12] The instructor says the classical definition is how people first defined it: number of favourable outcomes divided by total number of possible outcomes. In the empirical definition only the terms change: number of times the event occurs divided by total number of observations. "Favourable" and "possible" are a layman's words; "event", "number of times the event occurs" and "total number of observations" are the standard terms that come from the definitions made earlier. He says that is the only difference and that otherwise both are one and the same.

[Q] [01:20:46] The student asks what true probability is.

[A] [01:20:50] [slide 31] The instructor says these are all true probabilities, defined in different terms. A classmate then offers an answer: true probability is the theoretical probability, calculated from a mathematical expression, and empirical probability is the experimental probability, what is observed during the experiment. The instructor accepts this, and the student who asked says it is clear. [See the note at 01:12:50: the classmate's version is the correct one.]

### The axiomatic definition of probability

[01:21:16] [slide 33] A third approach is the axiomatic approach. The instructor explains why it is needed alongside the classical and empirical ones: events are sets, so defining probability in terms of set theory lets one use the results of set theory. An axiomatic approach means assuming something and building the theory on those assumptions.

The slide's definition: probability is a number that is assigned to each member of a collection of events from a random experiment, and that satisfies the following properties. If $S$ is the sample space and $E$ is any event in a random experiment:

1. $P(S) = 1$.
2. $0 \le P(E) \le 1$.
3. For two events $E_1$ and $E_2$ with $E_1 \cap E_2 = \varnothing$, $P(E_1 \cup E_2) = P(E_1) + P(E_2)$.

[01:22:15] He goes through them. These are conditions being put on the number. The first: the sample space will certainly occur, because one of its outcomes must occur. For the die, $S = \{1, 2, 3, 4, 5, 6\}$, and one of these numbers will definitely come up, so $P(S) = 1$. The second: the probability of any event lies between zero and one, with zero and one included, because the null event and the entire sample space are also events.

[Instructor asks] For two events $E_1$ and $E_2$ with $E_1 \cap E_2$ empty, a name was given earlier. What is it?

[Class] [01:23:16] Several students answer: mutually exclusive.

[01:23:20] The instructor confirms. For mutually exclusive $E_1$ and $E_2$, the probability of their union is the sum $P(E_1) + P(E_2)$.

### Probability as a measure of likelihood

[01:23:38] [slide 34] The slide shows a line from 0 to 1 labelled "increasing likelihood of occurrence", with 0.5 marked: at 0.5 the occurrence of the event is just as likely as it is unlikely. The instructor says probability measures likelihood on this scale from zero to one; a value close to zero means a very rare occurrence. The slide is there to help picture it.

### The addition rule

[01:24:04] [slide 35] The slide: the probability that event $A$ or $B$ will occur is

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

The instructor reminds the class that the third axiom gives $P(A \cup B) = P(A) + P(B)$ when $A$ and $B$ are mutually exclusive. When $A$ and $B$ are any events, not necessarily mutually exclusive, the formula has the extra term $-P(A \cap B)$. This agrees with the axiom: when $A$ and $B$ are mutually exclusive, $P(A \cap B) = 0$, and the rule reduces to

$$P(A \cup B) = P(A) + P(B),$$

which is axiom three.

### Venn diagrams and the complement rule

[01:25:18] [slide 36] The slide shows three Venn diagrams: an event $A$ inside the sample space $S$ with its complement $A^c$ shaded; the union of $A$ and $B$ shaded; and the overlap $A \cap B$ shaded. The instructor repeats that for any events $A$ and $B$, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

To compute the probability of the complement of $A$: the total probability is 1, so subtract the probability of $A$ from it:

$$P(A^c) = 1 - P(A).$$

In the same way, if $P(A^c)$ is known, then

$$P(A) = 1 - P(A^c).$$

### Independent events put off

[01:26:14] [slide 37, then slide 38 from 01:26:32] The instructor says independent events will come later: first some problems on mutually exclusive events, then back to independent events.

[Q] [01:26:47] A student says, or asks, that mutually exclusive events are independent events [unclear: the tone may be a question]. No answer is heard; the instructor goes on to the problems.

[Note for the writer: as a statement this is wrong. Two mutually exclusive events that each have probability above zero are never independent: if one happens the other cannot, so $P(A \cap B) = 0$ while $P(A)\,P(B) > 0$. Slide 37 itself says independent events do not need to be mutually exclusive, and slide 49, later in the lecture, compares the two ideas.]

### Recap of the three definitions

[01:26:49] [slide 38; slides 31, 27, 31 and 35 flipped through between 01:27:10 and 01:27:34] The instructor says the problems are based on the axiomatic approach, on the axioms of probability.

[Instructor asks] The class has seen three definitions of probability. What are they?

[Class] [01:27:17] Students answer true probability, classical probability, and empirical.

[01:27:24] The instructor sums up: the true probability, the classical approach; the experimental one, the empirical probability; and the axiomatic approach. In the axiomatic approach conditions are put down first. Within mathematics there are several schools: the axiomatic approach is one; another is the school of intuition, where what one feels to be true is written down as theory and computed with. In the axiomatic approach the axioms are set first and the theory is developed from them, but the axioms cannot be arbitrary: they must be based on what is true. Here the conditions are that the probability of the sample space is 1 and that the probability of any event lies between 0 and 1. The questions that follow are asked on the basis of these axioms.

### Example 1: permissible assignments of probability

[01:28:38] [slide 38] The slide: an experiment has the four possible mutually exclusive outcomes $A$, $B$, $C$, $D$. Check whether the following assignments of probability are permissible. The parts appear on the slide one at a time. The instructor stresses that the sample space consists only of these outcomes, $A$, $B$, $C$, $D$, and nothing else.

[Note for the writer: two conditions follow from the axioms. Each probability must lie between 0 and 1 (axiom 2). And since $A$, $B$, $C$, $D$ are mutually exclusive and together make up $S$, axioms 1 and 3 give $P(A) + P(B) + P(C) + P(D) = P(S) = 1$. The instructor uses both conditions but does not state the second one in this part.]

[Instructor asks] (a) $P(A) = 0.38$, $P(B) = 0.16$, $P(C) = 0.11$, $P(D) = 0.35$. He asks someone to add them quickly.

[Class] [01:29:06] Students answer that it comes to one and that it is possible; one student says more than one.

[01:29:09] The instructor confirms it comes to one, and every value lies between zero and one, so the assignment is possible.

$$0.38 + 0.16 + 0.11 + 0.35 = 1.00.$$

[Instructor asks] [01:29:11] (b) $P(A) = 0.31$, $P(B) = 0.27$, $P(C) = 0.28$, $P(D) = 0.16$.

[Class] [01:29:24] Students answer not possible, more than one.

[01:29:27] The instructor agrees it is not possible; he says "less than one, I think", and asks how much the total comes to. Students say more than one.

$$0.31 + 0.27 + 0.28 + 0.16 = 1.02.$$

[Note for the writer: the total is 1.02, more than one, as the students say, not less than one. The assignment is not permissible because the sum is not 1.]

[01:29:39] (c) $P(A) = 0.32$, $P(B) = 0.27$, $P(C) = -0.06$, $P(D) = 0.47$. The instructor says this one can be told just by looking: $P(C)$ is negative, and a probability cannot be negative; it lies between zero and one. Students agree: not possible.

[Note for the writer: the sum here is $0.32 + 0.27 - 0.06 + 0.47 = 1.00$, so the total alone would pass; the negative value is the only reason it fails. That makes it a good example of why both conditions are needed.]

[01:29:46] (d) $P(A) = \frac{1}{2}$, $P(B) = \frac{1}{4}$, $P(C) = \frac{1}{8}$, $P(D) = \frac{1}{16}$. The instructor first says he thinks it comes to more than one. Students disagree with each other: some say possible, some say less than one, some say not possible. The instructor then says it is coming to one, and repeats "just one".

[Note for the writer: the sum is less than one, so the assignment is not permissible.
$$\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} = \frac{8 + 4 + 2 + 1}{16} = \frac{15}{16} = 0.9375.$$
Both of the instructor's remarks here are slips (it is neither more than one nor exactly one); the students who said "less than one" were right. Slide 38 as it looks at the end of the lecture marks (d) NOT, and has $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} =$ written in red ink, so this seems to be put right in part 6.]

[01:30:02] He moves on to the last part, (e). [The part ends here; part (e), $P(A) = \frac{5}{8}$, $P(B) = \frac{1}{6}$, $P(C) = \frac{1}{3}$, $P(D) = \frac{2}{9}$, continues in part 6.]
