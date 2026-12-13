## Part 5 of 6 (01:20:34 to 01:41:54)

This part closes the independent-events examples and starts the law of total probability. It opens on the last words about example 5 drawn without replacement, which the instructor leaves as a harder exercise. He then works example 6 (two independent spam features) aloud with the class, points to a slide of practice problems, and moves to the law of total probability: mutually exclusive and exhaustive events, the statement of the law, and its proof through $S \cap B = B$ and the distributive law, with a glance at the tree diagram. Five student questions on the proof follow. The part ends as the gas station example is set up and a student begins to say the formula; the numbers are worked in part 6.

### Example 5 without replacement, left as an exercise

[01:20:34] [slide 16] [Q] A student asks whether the instructor is going on with the case without replacement.

[01:20:36] [A] The instructor says that without replacement one cannot simply write $\frac{271}{299}$ for the second pick, because there are two cases: the first adult chosen was right-handed, or the first adult chosen was left-handed [on screen: slide 16, with $\frac{272}{300}$ and the two circled choices $\frac{271}{299}$ and $\frac{272}{299}$ written at the bottom under "without replacement"]. The condition comes in. The third pick is the same: it depends on whether the first two were right-handed or left-handed, and in which combination. This is a slightly more complicated question; the class will come back to it later, and he leaves it to them. The case with replacement is the simple one.

[Note for the writer: for part (a) without replacement the cases do not branch, because "all three right-handed" fixes every earlier pick: $\frac{272}{300} \cdot \frac{271}{299} \cdot \frac{270}{298} \approx 0.7445$. The branching he describes matters for events such as "at least one right-handed". See the note under slide 16 in `slides.md`.]

### Example 6: two independent spam features

[01:20:36] [slide 19] The instructor says this example is a little bit of data science, and he will explain it and hand it over, because total probability must also be covered in this class. A data science team is building a model to predict whether an email is spam or not. They use two independent features: the presence of the word "offer" (feature $A$) and the presence of a suspicious link (feature $B$) [heard: "suspiciously"]. [01:21:37] If "offer" is there, or the suspicious link is there, the team will decide that the email is spam. The probability that an email contains the word "offer" is 0.6, and the probability that it contains a suspicious link is 0.4 [on screen: "independent features" underlined, ticks beside 0.6 and 0.4].

He stresses that the problem says plainly that the two features are independent, so they can be used as independent events. A problem will always say this clearly.

**(a) Both.** [Instructor asks] What is the probability that an email contains both the word "offer" and a suspicious link? He says the class can tell at a glance.

[01:22:45] [Class] Students answer "0.6 into 0.4", "multiplication, right?", and a few other numbers ("point 76", "2.4", "0.2") [unclear: some of these were called out for later parts or were slips].

[01:22:55] The instructor confirms: multiply, because the events are independent.

$$P(A \cap B) = P(A)\,P(B) = 0.6 \times 0.4 = 0.24.$$

**(b) Either or both.** The probability that an email contains either the word "offer" or a suspicious link or both is $P(A \cup B)$. He starts it as $P(A) + P(B)$;

[01:23:33] [Class] a student adds "minus";

[01:23:34] the instructor finishes it: minus $P(A \cap B)$, which was just computed [on screen: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ written at the bottom of slide 19, with ticks over $P(A)$ and $P(B)$].

$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.6 + 0.4 - 0.24 = 0.76.$$

[The captions here give a garbled "0. 64"; a student had called out 0.76 a moment before, and 0.76 is the answer on slide 20.]

**(c) Neither.** [Instructor asks] What is the probability that an email contains neither the word "offer" nor a suspicious link?

[01:23:48] [Class] A student answers "one [minus] 0.76"; others say "one minus".

[01:23:52] The instructor: it is 1 minus the probability of $A \cup B$.

$$P\big(\overline{A \cup B}\big) = 1 - P(A \cup B) = 1 - 0.76 = 0.24.$$

[Note for the writer: checked. A second way gives the same: since $A$ and $B$ are independent, so are their complements, and $P(\bar A)\,P(\bar B) = 0.4 \times 0.6 = 0.24$. The solution slide (slide 20, shown briefly in part 4) writes the bar over the whole of $P(A \cup B)$; it belongs over the event, as above.]

### Practice problems

[01:24:02] [slide 21] The instructor shows a slide of practice problems and asks the class to go through them in their free time. The slide holds three problems: two marbles drawn from a jar of 5 red, 6 blue and 2 white, both red, with and without replacement; 12 bulbs drawn without replacement from a batch of 6400 with 80 defective, all good; and 100 surveyed flights from two airports (20 late; 45 from airport A with 9 late; 55 from airport B with 11 late), asking whether "departs from airport A" and "departed late" are independent. No answers were given in class. [Reference answers are under slide 21 in `slides.md`.]

### The law of total probability: the conditions

[01:24:21] [slide 22] The instructor turns to the law of total probability, to be covered today. Take $k$ mutually exclusive events $A_1, A_2, \dots, A_k$. Mutually exclusive means that the intersection of every two of them is empty: $A_1 \cap A_2 = \varnothing$, $A_1 \cap A_3 = \varnothing$, and so on, $A_2 \cap A_3 = \varnothing$, that is

$$A_i \cap A_j = \varnothing \quad \text{for } i \ne j.$$

[on screen: "exhaustive events" underlined on slide 22, with an arrow to $A_i \cap A_j = \varnothing$, $i \ne j$.]

[Instructor asks] What is the meaning of exhaustive [heard: "exhausting viewers"]?

[01:25:16] [Class] A student answers: the union is equal to the sample space.

[01:25:18] The instructor agrees: the union of all of them, from 1 to $k$, is the sample space,

$$S = \bigcup_{i=1}^{k} A_i = A_1 \cup A_2 \cup \dots \cup A_k.$$

[on screen: this written at the top right of slide 22.] That is the meaning of exhaustive.

### The statement

[01:25:18] Then for any event $B$,

$$P(B) = P(B \mid A_1)\,P(A_1) + P(B \mid A_2)\,P(A_2) + \dots + P(B \mid A_k)\,P(A_k) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i).$$

[on screen: the first formula ringed in red and its terms underlined.] He says the proof is very simple. To remember the formula: the $A_1, A_2, \dots, A_k$ are mutually exclusive and exhaustive; [01:26:21] take any event $B$; then $P(B)$ is "$B$ given $A_1$ times $A_1$", plus "$B$ given $A_2$ times $A_2$", and so on up to "$B$ given $A_k$ times $A_k$". [Note for the writer: while saying it he ends with "probability of $B_k$"; the last factor is $P(A_k)$, as on the slide.]

### The proof

[01:26:21] [slide 22] The formula can also be derived easily. He draws the sample space as a box with the event $B$ inside it [on screen: a box labelled $S$ with a circle $B$ inside, at the right of slide 22]. $B$ is any event, and it sits inside $S$.

[Instructor asks] What is $S \cap B$?

[01:27:26] [Class] $B$.

[01:27:27] The instructor agrees: $S \cap B = B$ [on screen: $S \cap B = B$ under the box]. So

$$P(B) = P(S \cap B).$$

Now he uses the fact that $S = A_1 \cup A_2 \cup \dots \cup A_k$, because the $A_i$ are exhaustive:

$$P(B) = P\big[(A_1 \cup A_2 \cup \dots \cup A_k) \cap B\big].$$

By the distributive law this becomes

$$P(B) = P\big[(A_1 \cap B) \cup (A_2 \cap B) \cup \dots \cup (A_k \cap B)\big].$$

[Note for the writer: at this step he says "union is distributive over intersection"; the law used is the other one, intersection distributes over union, $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$. He states it the right way round at 01:36:55.]

[01:28:27] Next he uses that $A_1, A_2, \dots, A_k$ are mutually exclusive. Then $A_1 \cap B$, $A_2 \cap B$, ..., $A_k \cap B$ are also mutually exclusive. [Instructor asks] If they are mutually exclusive, what is the probability of their union? It is the sum. Just as for two events, if $A$ and $B$ are mutually exclusive then $P(A \cup B) = P(A) + P(B)$; here there are $k$ mutually exclusive sets, so

$$P(B) = P(A_1 \cap B) + P(A_2 \cap B) + \dots + P(A_k \cap B).$$

[on screen: these four lines written at the bottom of slide 22.]

[01:29:30] Each term is then written with a conditional probability. [Instructor asks] What is $P(B \mid A_1)$?

[01:30:01] [Class] A student answers: the intersection divided by the probability of $A_1$.

[01:30:06] The instructor:

$$P(B \mid A_1) = \frac{P(A_1 \cap B)}{P(A_1)}, \qquad \text{so} \qquad P(A_1 \cap B) = P(B \mid A_1)\,P(A_1).$$

[on screen: $P(B \mid A_1)P(A_1)$ written at the left, with an arrow to $P(A_1 \cap B)$.] That gives the first term. In the same way $P(A_2 \cap B) = P(B \mid A_2)\,P(A_2)$, and so on, up to $P(A_k \cap B) = P(B \mid A_k)\,P(A_k)$. Adding them gives the law.

He says the proof is very simple, which is why he gave it, but the formula is what to remember. And it is very important to remember the conditions: $B$ is any event, and $A_1, A_2, \dots, A_k$ are mutually exclusive and exhaustive. Otherwise the proof is not valid.

### The tree diagram

[01:30:06] He says the same proof is given as a diagram too [on screen: slide 23 for a moment, then slide 24, the tree diagram, at 01:31:04]. [01:31:11] Reading the tree: $P(B)$ is $P(A_1)$ times $P(B \mid A_1)$, plus $P(A_2)$ times $P(B \mid A_2)$, and so on, up to $P(A_k)$ times $P(B \mid A_k)$. [Slide 25, the gas station example, flashes by at 01:31:20.]

[Note for the writer: on slide 24 the top circle is labelled $B$, but it stands for the start, the whole sample space; $B$ is reached only at the bottom, as $B \cap A_1, \dots$. The last branch mixes the labels $n$ and $k$. Redraw it with the start unlabelled or labelled $S$.]

### Questions on the proof

[01:31:26] [Q] A student asks: if $A_1, A_2, \dots, A_k$ are mutually exclusive, how does it follow that $A_1 \cap B$, $A_2 \cap B$, ... are also mutually exclusive?

[01:31:43] [slide 23] [A] The instructor draws a small diagram with only two sets [on screen: at the top right of slide 23, two circles $A_1$ and $A_2$ side by side and a circle $B$ lying across both; the part of $B$ inside $A_1$ is shaded and labelled $A_1 \cap B$, the part inside $A_2$ shaded and labelled $A_2 \cap B$]. $A_1$ and $A_2$ are mutually exclusive. $B$ is here, across both. $A_1 \cap B$ sits in one place and $A_2 \cap B$ in another. Is there anything in common between them? No: even though $B$ reaches into both sets, the two intersections have nothing in common, because $A_1$ and $A_2$ have nothing in common. The student says this is understood.

[Note for the writer: in the hand drawing the circles $A_1$ and $A_2$ touch or slightly overlap near $B$; in a redrawn figure keep them apart. The one-line reason: $(A_1 \cap B) \cap (A_2 \cap B) = (A_1 \cap A_2) \cap B = \varnothing \cap B = \varnothing$.]

[01:32:51] [Q] Another student asks whether $A_1$, $A_2$ and $B$, all three, would then be exhaustive as well. [on screen: slide 26, the typed proof, for a moment at 01:32:52, then slide 22 and slide 23.]

[01:33:06] [A] The instructor first answers about exclusiveness: no, only the $A_i$ are mutually exclusive; $B$ is any event and is not necessarily exclusive of them. When the student says the question is about exhaustive events, he answers: not necessarily. But since $A_1, A_2, \dots, A_k$ together make up the whole sample space, $B$ must meet at least one of them. If $B$ did not intersect any of the sets, it would lie outside the sample space, and it would be the null event. So $B$ intersects at least one set.

[Note for the writer: to be precise, $B$ itself plays no part in the exhaustive condition, which is about the $A_i$ only. Any non-empty $B$ meets at least one $A_i$, and some of the pieces $A_i \cap B$ may be empty; those terms are simply zero in the sum.]

[01:34:00] [slide 22] [Q] A student asks: the $A_1, A_2, A_3, \dots$ are exclusive events, and $A$ and $B$ are in a conditional relation; does that mean they depend on each other?

[01:34:08] [A] The instructor says no: in the last line he is only using the formula, nothing else. The student is asking how he got $P(B \mid A_1)P(A_1)$. [Instructor asks] What is $P(B \mid A_1)$? It is $P(B \cap A_1)$

[01:34:35] [Class] a student adds: divided by the probability of the event [$A_1$].

[01:34:36] [A, continued] The instructor: bring $P(A_1)$ across to the other side, and that is it. It comes straight from the conditional probability formula [on screen: $P(B \mid A_1) = \frac{P(A \cap A_1)}{P(A_1)}$ written at the left of slide 22]. The student says okay.

[Note for the writer: the handwritten numerator reads $P(A \cap A_1)$; it should be $P(B \cap A_1)$, as he said aloud.]

[01:34:51] [Q] Another student follows up: the conditional probability formula is used when one event depends on another, so how can we say that $B$ depends on $A$, which is why this formula is being used?

[01:35:01] [A] The instructor says he is not saying that $B$ is independent of $A$, nor that it is dependent. What he uses is that the events are mutually exclusive, which is different from independent: $A_1 \cap B$, $A_2 \cap B$, ... are all mutually exclusive, and that is what the plus (the addition rule) needs. [01:35:42] Whether $B$ is dependent or independent does not matter here. $B$ is any event, and nothing is assumed about it. For any event $B$, $P(B)$ is given by this formula. The only things used are that $A_1, \dots, A_k$ are mutually exclusive [heard: "mutually explosive"] and exhaustive.

[Note for the writer: the point to carry into the post: $P(A_i \cap B) = P(B \mid A_i)\,P(A_i)$ is the multiplication rule and holds for any two events, dependent or not (it needs only $P(A_i) > 0$ so that the conditional probability is defined). Independence would only make $P(B \mid A_i) = P(B)$, a special case.]

[01:36:15] [Q] A student asks why the proof starts by writing $P(B)$ as $P(S \cap B)$.

[01:36:23] [A] Because he wants to use that the $A_1, A_2, \dots, A_k$ are exhaustive; only then can he get the formula. Writing $S$ lets him replace it by $A_1 \cup A_2 \cup \dots \cup A_k$. The student sums it up: you wanted to start with the exhaustive events. The instructor agrees: that is why $S$ is brought in.

[01:36:51] [Q] The same student asks how the third line, with $A_1 \cap B$, was obtained.

[01:36:55] [slide 23] [A] The instructor writes the set-theory result [on screen: at the bottom of slide 23, $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$, with a stray $B$ struck out in the middle, and an arrow to "Set theoric" (set theory)]:

$$(A \cup B) \cap C = (A \cap C) \cup (B \cap C).$$

This extends to any $n$ sets. It is called the distributive law: intersection is distributive over union, so the intersection with $B$ can be distributed across the union. One can prove it with a Venn diagram, or algebraically.

### Example 1: the gas station (set-up)

[01:37:34] [slide 25] The instructor turns to a problem. At a certain gas station, 40% of the customers use regular gas, 35% use plus gas, and 25% use premium gas. Of those customers using regular gas, only 30% fill their tanks. Of those using plus, 60% fill their tanks, whereas of those using premium, 50% fill their tanks. [01:38:36] What is the probability that the next customer fills the tank?

$A_1$, $A_2$, $A_3$ are the events "the customer uses regular gas", "uses plus gas" and "uses premium gas". It is assumed that a customer who uses regular gas cannot use plus gas: only one type of gas is taken. So the events are mutually exclusive.

[Instructor asks] Are they exhaustive [he says "mutually exhaustive"]?

[01:39:36] [Class] Yes.

[01:39:38] The instructor: yes, because the percentages add to 100%,

$$40\% + 35\% + 25\% = 100\%,$$

[01:39:43] so everybody uses some gas. The sample space $S$ is all the people who use the station, which is 100%.

Let $B$ be the event that the customer fills the tank. He warns that the sentences may mislead: "of those using regular gas, only 30% fill their tanks" does not mean those customers either always or never fill. It means: when someone using regular gas comes, the probability that he or she fills the tank is 30%. [01:40:44] So the question asks for $P(B)$, where $B$ is the event that the next customer fills the tank. $B$ is the "any event" of the law. Since $A_1$, $A_2$, $A_3$ are mutually exclusive and exhaustive, the total probability formula can be used. [01:41:45] [Instructor asks] What is it? $P(B) = $ [on screen: "$P(B) = P$" begun under the question on slide 25].

[01:41:52] [Class] A student begins: $P(B \mid A_1)$ times $P(A_1)$ plus ...

[01:41:54] The instructor: yes, exactly. [The part ends here, mid-example. The full set-up written on slide 25 is $P(B) = P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3)$; finished, it gives $0.3 \times 0.4 + 0.6 \times 0.35 + 0.5 \times 0.25 = 0.12 + 0.21 + 0.125 = 0.455$, worked in part 6.]
