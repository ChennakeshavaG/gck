## Part 5 of 6 (01:15:22 to 01:34:41)

This part finishes Example 4 (Sports or Not Sports) of Naive Bayes for text classification. The instructor goes back and forth between the formula slide (slide 20), the word table (slide 22) and the smoothed numbers (slide 26), and shows how each piece of the Laplace-smoothed formula $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$ is read off the data: $N_{ic}$ by counting one word in one class, $N_c$ by counting all the words of the class (11 for Sports), and $T$ by counting the different words in all the training sentences (14). He compares the two final numbers and puts the sentence in Sports. Students ask whether smoothing is needed when no count is zero, how the vocabulary size is counted, what the prior $P(\text{Sports})$ is, and whether picking the larger posterior is a "max function". Example 5 (movie reviews, slide 27) is skipped as the same kind of problem. After a question about permutations and combinations in past papers, the second deck "Session 5" is opened and random variables begin (slide 28). Week 4's slides stop at the Naive Bayes four steps (week 4 slide 25), so the slides in this part (20 to 28) have no week 4 match.

### How to use the text-classification formula: counting $N_{ic}$ and $N_c$

[01:15:22] [slide 20] The instructor says the important thing now is how to use the formula. The first part, $P(c \mid d) = \frac{P(c)\,P(d \mid c)}{P(d)}$, comes straight from Bayes' theorem, and it leads to $P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c)$. The question is how to compute $P(t_i \mid c)$ [heard: "probability of TYAGI given C"]. In the numerator, $N_{ic}$ [heard: "NIC"] is the number of times the word $t_i$ appears in the documents of class $c$; "documents" here means all the training sentences of that class.

[01:16:02] [slide 22] He takes the first category, Sports, and the word "a". In "A great game" it occurs once; in "Very clean match" not at all; and in "A clean but forgettable game" once more.

[Instructor asks] How many times does "a" occur in the Sports sentences?
[Class] Two times.

So $N_{ic} = 2$ for "a" in Sports, which is the 2 in the table entry $2/11$.

[01:16:20] [slide 20, then slide 22 from 01:17:04] Next, where does the 11 come from? $N_c$ is the total number of words (terms) in the documents of class $c$.

[Instructor asks] How many words are there in the Sports category?
[Class] One student says four.

The instructor counts the words of the three Sports sentences one by one, up to 11: "A great game" (3), "Very clean match" (3), "A clean but forgettable game" (5). So $N_{\text{Sports}} = 11$ and, without smoothing, $P(a \mid \text{Sports}) = \frac{2}{11}$.

[01:17:13] [slide 20 from 01:17:42] But $\frac{2}{11}$ is not what the formula asks for: the table on slide 22 has not taken Laplace smoothing into account. Laplace smoothing means adding 1 to each count in the numerator, and adding $T$ to the denominator. Here he first says $T$ is the number of unique words "in that category", then corrects himself a minute later (see below): $T$ is the number of unique words in the whole training data.

### Applying the smoothing: add 1 to every count

[01:18:12] [slide 24 on screen at about 01:18:10, then slide 25 at 01:18:22 and slide 26 from 01:18:30] Before smoothing the product is not usable, because one count is zero ($P(\text{close} \mid \text{Sports}) = 0/11$). Whether a zero appears in one place or not in others, he says, just use the formula $\frac{N_{ic} + 1}{N_c + T}$. With Laplace smoothing one adds 1, or in general a constant $k$, to every count. So in the numerators: for "a" in Sports $2 + 1$, and everywhere else likewise, $0 + 1$, $1 + 1$, $2 + 1$. The denominator's $N_c$ has already been found (11 for Sports, 9 for Not Sports).

[01:18:50] [slide 20 from 01:19:06] What about $T$? He says capital $T$ [heard: "capital D"] is the number of unique words in the entire vocabulary, that is, in all the training sentences together. [Note for the writer: this is the right reading, and it agrees with slide 25 (the list of 14 words) and slide 26 ($11 + 14$ and $9 + 14$). His first phrasing at 01:17:13, "unique words in that category", was a slip: $T$ is the same for both classes.]

### [Q] Is smoothing needed when no count is zero?

[Q] [01:19:25] [slide 21 from 01:19:18] A student asks whether Laplace smoothing has to be added even when there is no zero, or only when a zero is there.
[A] The instructor says that in the examination the question will say clearly whether to use Laplace smoothing or not. In practice, in real-life use, it is used whenever a zero is there; if there is no zero there is no need to trouble yourself with it. The formula on the slide includes it as a general formula because, with documents, it is very likely that some word does not occur in some class. But if no zero is there, there is no need to add 1.

[Q] [01:20:26] [slide 22 from 01:20:10] The same student asks whether the end result would be any different if there is no zero and smoothing is added anyway.
[A] The instructor says it is theoretically proved that adding 1 to each count, even when smoothing is not needed, does not affect the final result, that is, the final decision (which class wins). The class does not go into that depth, but that is why smoothing is used with confidence. [Note for the writer: this is not true in general. Add-one smoothing pulls every estimate towards the uniform value $1/T$, and it pulls a class with few words further than a class with many, so the decision can change even when no count is zero. A small example: one test word $w$, equal priors, vocabulary $T = 10$. Class A has $N_A = 2$ words with $w$ once, class B has $N_B = 100$ words with $w$ 49 times. Without smoothing A wins, $\frac{1}{2} = 0.5 > \frac{49}{100} = 0.49$. With smoothing B wins, $\frac{1+1}{2+10} \approx 0.167 < \frac{49+1}{100+10} \approx 0.455$. The decision usually stays the same when the counts are large, which may be what the instructor meant.]

[Q] [01:21:23] Another student checks: when Naive Bayes is used for text classification, if 1 is added whether or not the table has a zero, there will be no effect on the final result?
[A] The instructor says no effect; there is no need to worry, the formula can be used either way. [Note for the writer: see the note above.]

### Counting $T$, the number of unique words

[01:21:42] [slide 22] Now the instructor counts $T$ on the sentence table and asks the class to catch him if he repeats a word. He goes through the five sentences in order and counts each word only the first time it appears: "A great game" gives 1 to 3; "The election was over" gives 4 to 7; "Very clean match" gives 8 to 10; in "A clean but forgettable game" he leaves out "a" and "clean" (already counted) and adds "but" and "forgettable" (11, 12), "game" is already counted; in "It was a close election" he adds "it" (13), leaves "was", "a" and "election", and adds "close" (14). So there are 14 unique words: $T = 14$.

Checked: the 14 words are a, great, game, the, election, was, over, very, clean, match, but, forgettable, it, close, the same 14 as the list on slide 25.

[01:22:53] So $T$ is the total number of unique words in the given data, and it is what is added to the denominator. Putting it together: the numerator is the number of times the word occurs in that class plus 1; in the denominator, 11 is the number of words that occur in that class (all words, not unique words), and 14 is the number of unique words in the entire data, which he calls the "data document", since $d$ is already the document being classified. For example

$$P(a \mid \text{Sports}) = \frac{2 + 1}{11 + 14} = \frac{3}{25}, \qquad P(a \mid \text{Not Sports}) = \frac{1 + 1}{9 + 14} = \frac{2}{23}.$$

### Comparing the two numbers

[01:23:06] [slide 26] (The time table names slide 25 here, but frames at 01:23:10, 01:23:40 and 01:24:40 show slide 26, the smoothed table.) Only the numerators are computed here, not the denominator $P(d)$. $P(a \mid \text{Sports})$, $P(\text{very} \mid \text{Sports})$ and the others are multiplied (with the prior), and the slide gives $2.76 \times 10^{-5} = 0.0000276$ for Sports and $0.572 \times 10^{-5} = 0.00000572$ for Not Sports. He reads the first as "0.000276". [Note for the writer: a slip in reading; the slide has $0.0000276$, four zeros after the point.]

The full working, with the slide's priors $P(\text{Sports}) = \frac{3}{5}$ and $P(\text{Not Sports}) = \frac{2}{5}$ (sentences):

$$\text{Sports: } \frac{3}{25}\cdot\frac{2}{25}\cdot\frac{1}{25}\cdot\frac{3}{25}\cdot\frac{3}{5} = \frac{18}{390625}\cdot\frac{3}{5} = 4.608 \times 10^{-5} \times 0.6 \approx 2.76 \times 10^{-5}$$

$$\text{Not Sports: } \frac{2}{23}\cdot\frac{1}{23}\cdot\frac{2}{23}\cdot\frac{1}{23}\cdot\frac{2}{5} = \frac{4}{279841}\cdot\frac{2}{5} = 1.429 \times 10^{-5} \times 0.4 \approx 0.572 \times 10^{-5}$$

Checked: both slide numbers are right.

[Instructor asks] Which is bigger?
[Class] The Sports one, the first one.

The first one is bigger: it has only four zeros after the point, the second has five. So "A very close game" is put in the Sports category.

### How to remember the formula

[01:24:24] [slide 20 from 01:24:54] The main thing, the instructor says, is how to use the formula. It is easy to remember: $P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)}$, and $P(d)$ need not be calculated, because for the given document $d$ it is the same for every category. The other category uses the same formula. Because $d$ is made of $k$ words $t_1, t_2, \ldots, t_k$, each $P(t_i \mid c)$ has to be calculated separately and the results multiplied. For each one, Laplace smoothing is used, and the formula to remember is

$$P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T},$$

where $N_{ic}$ is the number of times the particular word $t_i$ occurs in category $c$; $N_c$ is the total number of words in that category (11 for Sports); the $+1$ is for Laplace smoothing [heard: "Laplace Multi", and earlier "Laplace smoothie"]; and $T$ is the number of unique words in the whole data.

### [Q] How is the vocabulary size counted?

[Q] [01:26:25] [slide 21 from 01:26:32] A student asks how to identify the unique words for $T$.
[A] The instructor says "unique" means a word is counted the first time it is seen and not again. For example "a" is in the first sentence, so it is counted once, and when "a" appears again later it is not counted. He counts along the sentences once more: one, two, three, ..., ten, and at the next "a" he does not go to 11 because "a" is already counted; "clean" too is already counted and is not counted again.

[Q] [01:27:18] The same student asks why one occurrence of a word is counted and not the other.
[A] Another student says they are counting words. The instructor agrees: either occurrence can be the one counted, and the total is the same.

[Q] [01:27:50] Another student asks: "a" appears twice, so it is not distinct; is "a" removed from the count completely, or counted once?
[A] The instructor says it is counted once; it is not removed completely. The student adds that "a" is one word, "great" another and "game" another, so the first sentence gives a count of 3. The instructor then restates the first student's question as he understands it: in Laplace smoothing 1 is added to every count in the numerator, so why is something else added in the denominator? He says the derivation of the formula is not being given in this course.

[Q] [01:28:48] The first student asks to go back to the formula slide [slide 20 from 01:28:52], and asks what "vocabulary size" means for $T$ and how it is computed.
[A] The instructor says vocabulary size is simply the number of unique words, sometimes shortened to [unclear: "vocab"; heard: "this word bad"]. In a dictionary no word is repeated: a vocabulary means the unique words.

[Q] [01:29:47] A student checks: so basically duplicates are removed?
[A] Exactly.

[Q] [01:29:52] Another student restates: remove all duplicates and count how many words are left, and that is $T$; and the count is taken only from the examples given.
[A] The instructor agrees: everything is concluded from the given data only.

[Q] [01:30:13] The student asks: if a word appears that is outside the vocabulary, is it counted as zero?
[A] The instructor says no: such a word is not considered. Only the given data is considered. [Note for the writer: dropping words that never appear in the training data is the usual practice. Note that smoothing as written would otherwise give such a word $\frac{1}{N_c + T}$ in every class.]

### [Q] What is the prior $P(\text{Sports})$?

[Q] [01:30:28] [slide 27 at 01:29:46, then slide 22 from 01:29:58] A student asks to scroll back to the problem, and asks what $P(\text{Sports})$ would be here [heard: "P of yes", "P of SS", "PF Yes"]: is it the count of Sports words divided by the total number of words?
[A] The instructor says yes, exactly. A student says $\frac{11}{20}$, and the instructor agrees: $\frac{11}{20}$. [Note for the writer: the slide's $2.76 \times 10^{-5}$ uses $P(\text{Sports}) = \frac{3}{5}$, the share of sentences (3 of the 5 training sentences are Sports), which is the usual prior in Naive Bayes text classification: the fraction of documents in the class. The instructor's $\frac{11}{20}$ is the share of words (11 of the 20 training words). With $\frac{11}{20}$ and $\frac{9}{20}$ the two numbers become $4.608 \times 10^{-5} \times 0.55 \approx 2.53 \times 10^{-5}$ for Sports and $1.429 \times 10^{-5} \times 0.45 \approx 0.643 \times 10^{-5}$ for Not Sports, so the answer is still Sports.]

### [Q] Without a zero, is the plain formula enough?

[Q] [01:31:19] [slide 27 from 01:31:18] A student asks: if the data table has no zero value, is there any need to add 1 to the numerator and the number of unique words to the denominator?
[A] The instructor says no need; the first (unsmoothed) formula is enough. As someone asked earlier, even if Laplace smoothing is applied when it is not required, he says it creates no problem: the same conclusion comes out. [Note for the writer: see the note at 01:20:26; the decision can change in some cases.]

[Q] [01:32:00] Another student checks: in that case the denominator does not need the added $T$ either?
[A] No, nothing is added.

### [Q] Is the decision rule a "max function"?

[Q] [01:32:07] A student asks whether for this type of model the "activation function" is simply a max function: two values are calculated (spam or not spam), and whichever is higher is taken.
[A] The instructor agrees: whichever value is higher decides the category; it is a max function. Once the class becomes familiar with these problems, they will see that all of them rest on two things: Bayes' theorem, and this max function. [Note for the writer: in Naive Bayes this is called the decision rule: choose the class with the largest posterior, $\hat{c} = \arg\max_c P(c) \prod_{i} P(t_i \mid c)$ (the maximum a posteriori, or MAP, class). "Activation function" is a neural-network term and does not belong here.]

### Logistics and what is skipped

[01:32:55] [the meeting window, then a file window from 01:32:14] The instructor says he will now go on to today's topic. Only about 20 minutes are left in today's class, and he will cover what he can.

- Logistics: there is a reserve class; the 8th class is the last class before the mid-semester exam, and he will try to finish the material before then. [unclear: the exact wording about "the last class" and the reserve class]

[Q] [01:33:29] A student says Example 5 was not discussed.
[A] The instructor says it is the same kind of problem as Example 4, so he left it out; many problems are of the same type and students can work them on their own. (Example 5 is the movie-review table on slide 27.)

[Q] [01:33:53] A student asks a question outside Bayes and Naive Bayes: past question papers have some questions on permutations and combinations; are those coming later?
[A] The instructor says yes, sometimes such questions come, and permutations and combinations will come into the picture. He will do and explain those problems in class.

### Random variables: the definition

[01:34:35] [slide 28, from 01:33:26] The new concept today is the **random variable**. A random variable is a variable that takes numerical values associated with the random outcome of an experiment (a random experiment), where one numerical value is assigned to each sample point. He begins to show how a random variable is defined, "for example ...".

(The part ends here, mid-sentence, as the instructor starts an example of a random variable.)
