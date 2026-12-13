## Part 4 of 6 (01:02:24 to 01:20:17)

This part works two examples of independent events, right after the definition on slide 14 ($A$ and $B$ are independent when $P(A \mid B) = P(A)$, so that $P(A \cap B) = P(A)\,P(B)$). Example 4 (slide 15) draws one letter card from each of two bags: J and R, both L, both vowels. A student asks whether a second L card in a bag would change the answer. Example 5 (slide 16) picks three adults from a group of 300, of whom 272 are right-handed, with replacement. The instructor explains what "with replacement" means and why it makes the picks independent, works all three parts, and then starts on the case without replacement, where the second pick depends on the first. He begins to read Example 6 (spam features, slide 19) but turns back to slide 16 when a student asks about the case without replacement. The part ends in the middle of that exchange.

### End of a question about slide 14

[01:02:24] [slide 14] [Q] A student had asked at the end of part 3 to go back to the previous slide. The instructor asks what the question is, and the student says it was only the second sentence (of slide 14) they had been thinking about. [A] No further answer is given; the instructor moves on to Example 4.

### Example 4: letter cards from two bags

[01:02:38] [slide 15] The instructor reads the problem. Two sets of cards, with a letter on each card, are placed into separate bags. Bag 1 holds the cards I, L, J, A, U (five cards). Bag 2 holds L, R, H, E, C, A (six cards). A person (named on the slide) picks one card at random from each bag. Find the probability that (a) he picked the letters J and R, (b) both letters are L, (c) both letters are vowels. He asks the class how to do it.

[01:03:21] [Class] Students call out $\frac{1}{6}$, $\frac{1}{5}$ and $\frac{1}{7}$, and settle on $\frac{1}{5}$ times $\frac{1}{6}$. The instructor confirms: $\frac{1}{5} \times \frac{1}{6}$.

[01:03:37] **Part (a).** The probability that the card J is picked from the first bag is $\frac{1}{5}$, because bag 1 has only one J among five cards [heard: "chord" for card, and "bank" and "back" for bag, throughout]. The probability that R is picked from the second bag is $\frac{1}{6}$, one R among six cards. [on screen: written in red beside the questions, $P(J) = \frac{1}{5}$ with an arrow to "1st Bag", and below it $P(R) = \frac{1}{6}$.] What is asked is that he picked J from the first bag and R from the second, that is, the intersection $J \cap R$:

$$P(J \cap R) = P(J) \cdot P(R) = \frac{1}{5} \times \frac{1}{6} = \frac{1}{30}.$$

[on screen: this line written along the bottom of the slide, with a tick over J and over R.]

[01:04:39] [Instructor asks] Why is he allowed to multiply these two probabilities? [Class] A student answers that the events are independent.

[01:04:53] The instructor explains: whatever card he takes from bag 1 does not affect the probability of what he takes from bag 2, because they are two separate bags. One card comes from bag 1 and another from bag 2, and neither draw is affected by the other. So the two events are independent, and the probability of both is the product.

**Part (b).** Both letters are L. He points out that there is an L in bag 1 and also an L in bag 2. It is still the same calculation: each bag has only one L, so the probability is $\frac{1}{5} \times \frac{1}{6}$. The events are again independent, because one L is taken from bag 1 and the other from bag 2:

$$P(L \text{ and } L) = \frac{1}{5} \times \frac{1}{6} = \frac{1}{30}.$$

[01:05:55] **Part (c).** Both letters are vowels [heard: "verbals"]. [Class] A student answers $\frac{3}{5} \times \frac{2}{6}$. [01:06:04] The instructor repeats it: $\frac{3}{5}$ times $\frac{2}{6}$. Bag 1 has three vowels (I, A, U) among five cards; bag 2 has two vowels, A and E [heard: "A&E"], among six cards. [on screen: $\frac{3}{5} \times \frac{2}{6}$ written at the top right of the slide.] So

$$P(\text{both vowels}) = \frac{3}{5} \times \frac{2}{6} = \frac{6}{30} = \frac{1}{5}.$$

[unclear: the end of the sentence, which seems to give the result as 6 over 30.] He says they will do one more problem on independent events.

[Note for the writer: all three answers check. (a) and (b) are $\frac{1}{30}$; (c) is $\frac{6}{30} = \frac{1}{5}$. Slide 17, the deck's solution to this example, gives the same three answers; it was on screen for only 8 seconds at 01:06:42.]

### Question: what if a bag held two L cards?

[01:06:40] [Q] A student asks the instructor to go back to the previous slide [on screen: slide 16, then slide 17 for a few seconds, then slide 15 again from 01:06:50]. The student asks whether part (b) would change if bag 1 also had two L cards. Their thinking was that "both letters are L" could then be met from bag 1 alone, not from bag 2, since bag 1 would hold both letters.

[01:07:17] [A] The instructor says no. However many L cards there are, he picks one card from bag 1 and one card from bag 2, and what is picked from one bag does not affect the other: each probability is worked out on its own. [01:07:53] The student explains that they first read "both letters are L" as both L cards coming from the same bag. [01:08:00] The instructor clarifies: one L card is in bag 1 and the other L card is in bag 2; they are different cards, one from each bag. The student says this is clear now.

[Note for the writer: the instructor's point (the two draws stay independent) is right. The number would change, though: with two L cards in bag 1, the chance of an L from bag 1 is 2 over the number of cards in that bag, and that new value is still multiplied by $\frac{1}{6}$.]

### Example 5: right-handed adults, with replacement

[01:08:15] [slide 16] The instructor reads the problem. A group consists of 300 adults, of whom 272 are right-handed. Three adults are selected at random, with replacement. Find the probability that (a) all three adults are right-handed, (b) all three are left-handed, (c) at least one adult is right-handed. [on screen: 272 circled, and "with replacement" underlined and later boxed.]

He says he chose this problem because of the words "with replacement". When a problem says "with replacement", the events are independent. When it says "without replacement", they are not independent, because the adults are chosen one after another from the same group.

[01:09:18] He explains with a picture [on screen: a large circle drawn on the right of the slide, labelled "300" and "Group", with one person marked inside it, drawn out and drawn back in; the sketch is heavily scribbled over]. The group has 300 adults, 272 of them right-handed. He first says he picks three adults and replaces them, then corrects himself: the adults are not picked together. He picks one, then puts that person back; then picks a second one and puts that person back; then picks a third and puts that person back. That is what replacement means: after choosing one, he replaces that person.

[01:10:14] [Q] A student asks what replacement means here: that the same person cannot be chosen again, or something else? [A] The instructor says the person can be chosen again. With replacement means that the person picked is put back into the group. If the word "replacement" is not there, the selection is without replacement, and then the events become dependent.

[01:11:04] [Q] A student asks why, without replacement, the events are dependent. [A] The instructor explains: there are 300 people. He takes one and computes the probability of some event. Without replacement, 299 people are left, so the second choice is made from a different set [on screen: "299" written on the right of the slide, struck out, then "300" written below it with an arrow; slide 18 shows for a few seconds at 01:11:38]. With replacement, even though he picks from the same group, the group is the same each time, so he can treat the second pick like a draw from a second bag, as in Example 4. The first pick affects the second only when the person is not put back: for example, if the first person chosen is right-handed and is not replaced, the probability that the next person is right-handed changes. If the person is put back, it does not change, because the same people are being considered. So, picking from the same group with replacement, the picks are independent.

[01:12:33] A student sums it up: the total number of people stays the same, and that is why the picks are independent. The instructor agrees: the total stays the same. Without replacement it changes to 299 after the first pick and to 298 after the second.

[01:12:58] **Part (a).** First he works out the probability that one person is right-handed. There are 272 right-handed people out of 300, so

$$P(\text{one right-handed}) = \frac{272}{300} = 0.907 \quad [\text{heard: "5907"}].$$

(This line and the left-handed one are printed on the slide under "Solution".) All three being right-handed means three events: $A$, the first selection is right-handed; $B$, the second is right-handed; $C$, the third is right-handed [on screen: "A B C" written under the questions].

[01:13:58] [Class] A student says 0.9 times 0.9 times 0.9. [01:14:00] The instructor gives it as $0.907 \times 0.907 \times 0.907$ [heard: "0.9907" and "0.97" for some of the factors], because the events are independent: the three adults are chosen one after another with replacement, so the probability is the same each time [on screen: $.907 \times .907 \times .907$ written under "A B C", each factor underlined].

$$P(A \cap B \cap C) = P(A)\,P(B)\,P(C) = 0.907 \times 0.907 \times 0.907.$$

He does not say the product aloud. [Note for the writer: $0.907^3 = 0.746$; with the exact value, $\left(\frac{272}{300}\right)^3 = 0.7453$, which slide 18 gives as 0.745.]

He asks what the formula would be without replacement [heard: "Cipla", unclear], and answers that then one has to use conditional probability: it depends on what came before, for example the probability that the next adult is right-handed given that the person already chosen was right-handed.

[01:15:08] **Part (b).** All three adults are left-handed. First the probability that one person is left-handed. He starts to say "1 minus 0.90..." and then uses the count instead: $300 - 272$ out of 300.

[01:15:38] [Class] A student says: total minus right-handed. [01:15:42] The instructor agrees:

$$P(\text{one left-handed}) = \frac{300 - 272}{300} = \frac{28}{300} = 0.093,$$

or, equally, $1 - P(\text{right-handed})$, since one minus the probability of right-handed gives the probability of left-handed. Then all three left-handed is

$$0.093 \times 0.093 \times 0.093.$$

[01:16:00] **Part (c).** [Instructor asks] At least one adult is right-handed: how do you calculate this? [01:16:40] [Class] Students answer: one minus all left-handed.

[01:16:48] The instructor agrees. All three left-handed has already been found, so

$$P(\text{at least one right-handed}) = 1 - P(\text{all three left-handed}) = 1 - 0.008 \quad [\text{heard: "0.008"}].$$

[Note for the writer: $0.093^3 = 0.000804$ and $\left(\frac{28}{300}\right)^3 = 0.000813$, so the value to subtract is 0.0008, not 0.008 (either a slip or a caption error). The answer is $1 - 0.0008 = 0.9992$, as slide 18 gives. Slide 18 was on screen from 01:16:54 to 01:17:16 with all three answers: (a) $\left(\frac{272}{300}\right)^3 = 0.745$, (b) $\left(\frac{28}{300}\right)^3 = 0.0008$, (c) $1 - 0.0008 = 0.9992$.]

He says there are many problems of this kind and the class can go through these examples on their own.

### Start of Example 6: spam features

[01:17:16] [slide 19] He says they will do one more problem before moving to the next topic, and starts reading: a data science team is working on a model to predict whether an email is spam or not. [The reading stops here for a student's question; it resumes in part 5. Slide 20, the solution, flashes on screen for 16 seconds at 01:17:50 and slide 18 for 12 seconds at 01:18:06.]

### Question: Example 5 without replacement

[01:17:46] [Q] A student asks the instructor to explain the previous example with and without replacement: without replacement, do we multiply by the same number, or just reduce the denominator and calculate?

[01:18:05] [A] [slide 16, from 01:18:18] The instructor says that without replacement the question has to be asked through conditional probability: the next probability depends on whether the person already selected is right-handed or left-handed. Suppose the question asks, without replacement, for all three adults to be right-handed. The first pick is $\frac{272}{300}$ [on screen: $\frac{272}{300}$ written at the bottom of the slide, with "without replacement" written above]. For the second pick the total is 299. He cannot simply put 272 on top, because the second pick depends on the first. He has to look at two cases: if the first person chosen was right-handed, the second pick is $\frac{271}{299}$; if not, it is $\frac{272}{299}$ [on screen: $\frac{271}{299}$ and $\frac{272}{299}$, each circled, side by side]. So he has to see both cases.

[01:20:10] The student objects that the question asks for right-handed adults only, so once the first adult selected is right-handed ... [The part ends here, mid-sentence; the exchange continues in part 5.]

[Note for the writer: the student is right for part (a). "All three right-handed" needs the first pick to be right-handed, so only the $\frac{271}{299}$ branch counts: $P = \frac{272}{300} \cdot \frac{271}{299} \cdot \frac{270}{298} = 0.7445$, a little below the 0.7453 with replacement. Both branches matter only for questions such as "the second adult is right-handed", where the first may be either.]
