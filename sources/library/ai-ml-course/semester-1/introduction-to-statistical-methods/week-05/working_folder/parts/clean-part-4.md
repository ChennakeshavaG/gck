## Part 4 of 6 (00:54:53 to 01:15:17)

This part finishes the "Lunch Money" spam example after Laplace smoothing (slide 18): why the denominator of Bayes' theorem need not be computed when two classes are only compared, the two posteriors written as fractions, and why the small number 0.00133 still means Spam. The instructor passes over the play tennis example (slide 19) as one of the same kind, then starts Naive Bayes for text classification (slide 20): the document as $k$ terms, the proportional form of Bayes' rule, conditional independence of the words, and the smoothed word probability $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$ with each symbol explained. He sets up Example 4, Sports or Not Sports (slides 21 and 22): the five training sentences, the new sentence "A very close game", $k = 4$ and its four terms, Bayes' theorem for $P(Sports \mid d)$, and the denominator $P(d)$ by the total probability rule, which he writes out on slides 22 and 24. Students ask to have the denominator explained again, where the fractions $2/11$ and $1/11$ come from (he has not reached them yet), and for a trick to remember the formula; he answers that remembering Bayes' theorem itself is enough. None of these slides appeared in the week 4 lecture, so there are no week 4 slide numbers to match.

### Lunch Money after smoothing: the denominator is not needed

[00:54:53] [slide 18] The part begins in the middle of a question to the class: the instructor has asked what has not been computed on the slide.

[Class] [00:54:55] A student answers that the denominator is not computed.

[00:54:57] The instructor agrees: the denominator is not computed. He reminds the class that the denominator is the probability of the message itself, the joint probability $P(L, M)$ of Lunch and Money [heard: "probability of L intersection N ... L comma N"; from the example it is Lunch and Money, L and M], and that the same $P(L, M)$ is the denominator of both posteriors. Because the two posteriors are only being compared, and their denominators are the same, it is enough to compare the numerators. That is why the denominators are not worked out, and he says that in the examination too, if a question only asks which class wins, there is no need to compute the denominator.

[Note for the writer: strictly the message is Lunch followed by four Moneys, so the denominator is $P(L, M, M, M, M)$, written $P(L, M^4)$ on the slide; the ink writes the condition as "L, M" for short.]

[Instructor asks] [00:54:57] To show the exact values anyway, he asks the class for the exact value of the posterior "not spam given Lunch Money", and the same for spam. They need not calculate it: writing it as a division is enough.

[00:56:07] Using the two printed products on slide 18, he says the numerator of the first is 0.00001 [heard: "numerator will be same"; he means it is the first product], and asks what the denominator is.

[Class] [00:56:21] A student answers that it is the sum of both.

[00:56:23] The instructor agrees, and writes the two posteriors on the slide [on screen, red ink on slide 18]:

$$P(N \mid L, M) = \frac{0.00001}{0.00001 + 0.00133}, \qquad P(S \mid L, M) = \frac{0.00133}{0.00001 + 0.00133},$$

with the second denominator struck through, since it is the same as the first. While writing he reads the first denominator as "0.001 plus 0.00133". [Note for the writer: a slip. The denominator is $0.00001 + 0.00133 = 0.00134$, as the ink shows.] He then says that because "the numerators are same" only the two numbers need be compared. [Note for the writer: a slip. The denominators are the same; the numerators 0.00001 and 0.00133 are what is compared.] Since 0.00133 is much greater than 0.00001, the message is classified as Spam: $P(S \mid L, M)$ is the larger. This matches the printed conclusion: since $P(S \mid L, M^4) > P(N \mid L, M^4)$, "Lunch Money Money Money Money" is a Spam message.

[00:56:23] He warns the class not to think that the probability of Spam is small because 0.00133 is a small number. [00:57:24] The real posterior is this number divided by the denominator, and the denominator is a small fraction, so dividing by it makes the result much larger. The original probability is "something else": the numerator divided by the denominator. Here only the two numerators are being compared.

[Note for the writer: the exact posteriors are $P(N \mid \cdot) = \frac{0.00001}{0.00134} \approx 0.0075$ and $P(S \mid \cdot) = \frac{0.00133}{0.00134} \approx 0.9925$. With the unrounded first product, $\frac{21}{32}\cdot\frac{4}{21}\cdot\left(\frac{2}{21}\right)^4 = \frac{1}{8}\cdot\frac{16}{194481} = 1.03 \times 10^{-5}$, and the second, $\frac{11}{32}\cdot\frac{1}{11}\cdot\left(\frac{5}{11}\right)^4 = \frac{1}{32}\cdot\frac{625}{14641} = 0.001334$, they are 0.0076 and 0.9924 (0.00765 and 0.99235 before rounding). Spam either way. See also the note under slide 18 in `slides.md` on the priors $21/32$ and $11/32$, taken from the smoothed table.]

[00:57:24] He sums up: this is what is called Laplace smoothing [heard: "Laplace movie"]. If one of the counts is 0, Laplace smoothing has to be used to handle it.

### Example 2 (play tennis) left for the class

[00:57:24] [slide 19, a 6 second glance at 00:57:58] The second example (play tennis) is of the same kind, so the class can look at it on their own. It is not worked in class.

### Naive Bayes for text classification

[00:57:24] [slide 20 from 00:58:04] Now the last topic of this deck: the Naive Bayes text classifier. Naive Bayes is commonly used for text classification, for a document with $k$ terms $t_1, t_2, \ldots, t_k$:

$$d = (t_1, \ldots, t_k).$$

[00:58:29] $c$ stands for a class, some particular classification. Only binary classification is considered here: yes or no, spam or not spam, and so on. The probability of class $c$ given the document $d$ is found by reversing the condition with Bayes' theorem:

$$P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)},$$

where the denominator $P(d)$ is the total probability of the document. Since $P(d)$ comes in for every class, it can be left out when classifying [heard: "proportional to the denominator wave"], and $P(c \mid d)$ is proportional to the numerator:

$$P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c).$$

[00:59:31] The instructor explains where the product comes from. The document $d$ contains $k$ terms, and terms means words: $t_1, t_2, \ldots, t_k$. The document means that $t_1$ occurs, $t_2$ occurs, ..., $t_k$ occurs, and the words are taken to be independent given the class. Using this conditional independence,

$$P(d \mid c) = P(t_1 \mid c)\,P(t_2 \mid c) \cdots P(t_k \mid c).$$

So what is needed is a way to compute each $P(t_i \mid c)$, and the slide gives the formula:

$$P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}.$$

In text classification the zero situation (a word that never appears with a class) comes up very, very often. [01:00:35] So for text classification Laplace smoothing is generally used whether or not a zero actually occurs: that is the $+1$ in the numerator.

The symbols:

- $N_{ic}$ is the number of times the term $t_i$ appears in the documents of class $c$. The instructor stresses that this is counted in the whole set of documents given for training, not in the document $d$ that is to be classified: "please remember this is your entire thing".
- $N_c$ is the total number of terms in the documents of class $c$: in class $c$, how many terms there are in all.
- $T$ is the number of unique words appearing there, [01:01:39] the vocabulary size.

[Note for the writer: $T$ is the vocabulary of the whole training set, all classes together (14 words in Example 4, slide 25), and it is the same for every class. Adding $T$ to the denominator balances adding 1 to each of the $T$ word counts, so the smoothed probabilities of a class still add to 1.]

The slide also says the method is easy to implement and works relatively well, and gives a limitation: it is hard to bring in features beyond the words, such as the number of adjectives used. These lines are not discussed in this part.

### Example 4: Sports or Not Sports, the set-up

[01:01:39] [slide 21 from 01:01:48] To show how to use the formula, the instructor takes an example. Sentences have to be classified as Sports or Not Sports. The training data given:

| Text | Tag |
| --- | --- |
| A great game | Sports |
| The election was over | Not Sports |
| Very clean match | Sports |
| A clean but forgettable game | Sports |
| It was a close election | Not Sports |

A new sentence is given: "A very close game" [heard: "you are very close game"]. [01:02:42] Using the Naive Bayes text classifier, it has to be decided which category it belongs to. There are two categories: the first is Sports [he first says "game", then corrects himself], and the second is everything apart from that, Not Sports. In the formula's notation, the document $d$ is "A very close game" and $c$ is the category.

[Instructor asks] [01:02:42] What is the value of $k$ here, and what are $t_1, t_2, t_3, \ldots$?

[Class] [01:04:00] A student answers "five" [unclear: captions have "Live"].

[01:04:03] The instructor counts the words, one, two, three, four, and says $k$ is 4 only:

$$k = 4, \quad t_1 = \text{a}, \quad t_2 = \text{very}, \quad t_3 = \text{close}, \quad t_4 = \text{game}$$

[heard: "T4 is a"; the fourth word is "game"]. The first job is to identify what each symbol of the formula means in the problem at hand. [Then a few words to himself, "one minute", while he changes slides; unclear.]

### Example 4: Bayes' theorem and the denominator $P(d)$

[01:04:03] [slide 22 from 01:04:40] What is wanted is, given the document $d$, the probability that it belongs to the Sports category, [01:05:04] and likewise the probability that the category is Not Sports given $d$:

$$P(Sports \mid d) \quad \text{and} \quad P(Not\ Sports \mid d).$$

Both have to be calculated; whichever is greater decides the tag. By Bayes' theorem,

$$P(Sports \mid d) = \frac{P(d \mid Sports)\,P(Sports)}{P(d)},$$

where $P(d)$ is the total probability of $d$. For $P(d \mid Sports)$ he uses the product from the formula, $P(t_1 \mid c)\,P(t_2 \mid c) \cdots$, which here is (slide 22, Step 3, the conditional independence assumption: the words of a sentence are taken to be conditionally independent given the class label)

$$P(d \mid Sports) = P(a \mid Sports)\,P(very \mid Sports)\,P(close \mid Sports)\,P(game \mid Sports).$$

[01:06:04] This product times $P(Sports)$, divided by $P(d)$, gives $P(Sports \mid d)$. [on screen, red ink on slide 22: $P(d \mid Sports)$ and the product underlined, and "$\times P(Sports)$" written after the product, so the full numerator is the product times the prior.]

[Instructor asks] [01:06:04] The numerator is given by the formula: $P(d \mid Sports)$ times $P(Sports)$. What is the denominator, $P(d)$?

[Class] [01:06:57] A student answers: the Sports and Not Sports terms together.

[01:06:59] The instructor agrees:

$$P(d) = P(d \mid Sports)\,P(Sports) + P(d \mid Not\ Sports)\,P(Not\ Sports).$$

[on screen, red ink on slide 22, to the right: "$P(d) = P(d \mid Sports)\,P(Sports) + P(d \mid NS)\,P(NS)$", the second term boxed (NS: Not Sports); the printed $P(d)$ under the fraction struck through, with a long arrow from the "$\times P(Sports)$" at the bottom up to the fraction.] The second term is what he will compute next, for Not Sports. For now he is calculating only the first part: first $P(a \mid Sports)$ and the other word probabilities, then multiplying by $P(Sports)$. That is the numerator, and it is all he computes for the Sports side.

[Q] [01:08:01] A student asks him to explain the Sports example again.
[A] [01:08:07] The instructor asks whether it is the denominator or something before it; the student says the denominator. He explains that $P(d)$ is the total probability: $P(d \mid Sports)\,P(Sports)$, plus one more term, $P(d \mid Not\ Sports)\,P(Not\ Sports)$. Together they give $P(d)$. It is just the total probability rule.

[Q] [01:08:53] A student asks him to write it out.
[A] [01:08:59] He looks for space and writes it on the next page [slide 23 flashes past for 6 seconds, then slide 24 from 01:09:08; on screen, red ink on slide 24: "$P(d) = P(d \mid S)\,P(S) + P(d \mid NS)\,P(NS)$", both terms underlined, and a tick]. For the first posterior, $P(Sports \mid d)$, the numerator is the first term and the denominator is the whole sum; for the second, $P(Not\ Sports \mid d)$, the numerator is the second term over the same sum. Because the denominator is the same, he usually calculates only the numerators and compares the numbers.

[Note for the writer: slide 24 is the next slide of the deck, "Step 4: Identify the Problem of Zero Probability" ("close" never appears in a Sports sentence, so $P(close \mid Sports) = 0$ and $P(d \mid Sports) = 0$). It is on screen only as space to write in; its content is not discussed in this part.]

### Questions: where the fractions come from, and a trick for the formula

[Q] [01:09:57] A student says the formula seems lengthy and asks whether there is a trick to remember it. In the same turn [01:10:14] the student asks him to go to the next slide, [slide 20 at 01:09:58, back to 24 at 01:10:24, then 22 at 01:10:40] the one with the second table, and asks where the $2/11$, $1/11$ and the other fractions in the table on the right come from. Another student starts to say they come from the counts.
[A] [01:10:47] The instructor says he has not come to that yet: it still has to be calculated, and he will do it next.

[Q] [01:11:12] The student comes back to the trick. In a webinar, the presenter explained one: to write $P(Sports \mid d)$, the denominator is always $P(d)$, and then the numerator is filled in. A trick of that kind would make the numericals easy; otherwise the class will be lost.
[A] [01:11:49] The instructor says it depends on the problem, but the basic idea is the same each time: the denominator is usually the total probability. There is no blind rule to follow here. Start from what is asked. Here a document $d$, "A very close game", is given, and the question is the probability of tagging it Sports: [01:12:52] $P(Sports \mid d)$. That comes from the question, and so does $P(Not\ Sports \mid d)$. Once these are written, remember that Bayes' theorem is being used and reverse the condition: $P(d \mid Sports)\,P(Sports)$ divided by the total probability of $d$. This can be written just by looking at what is asked, without remembering anything blindly. [01:13:54] If there is a rule worth remembering for some problem, he will tell the class: sometimes a rule does help, and then he will say "these are the rules you can follow". Here there is none, and it is not necessary to remember all these formulas. Look at what is asked, write it, then use Bayes' theorem: reverse it, $P(d \mid Sports)\,P(Sports)$, and similarly $P(d \mid Not\ Sports)\,P(Not\ Sports)$. [01:14:57] It all comes from Bayes' theorem, so the class need not worry about the formula being lengthy: remembering Bayes' theorem in general is enough. He asks whether the point is clear.

[Class] [01:15:17] The student says yes.

The part ends here, just before the instructor goes back to slide 20 to show how $P(t_i \mid c)$ is counted (01:15:22, in part 5).
