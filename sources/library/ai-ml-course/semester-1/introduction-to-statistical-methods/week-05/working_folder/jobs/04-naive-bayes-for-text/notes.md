# Facts for "Naive Bayes for text: is a sentence about sports?"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- sorting sentences into classes by counting words. five tagged sentences, one new one, worked by hand with add-one smoothing. which prior. whether smoothing can change the answer. why programs add logarithms. plain text, no TeX

## Links (full addresses, use each once or more)
- spam and ham, learned filters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- term, document-term matrix, word order lost: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- feature engineering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- law of total probability: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/
- Bayes' theorem: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/
- prior, likelihood, posterior, evidence, the sign $\propto$, list of places Naive Bayes is used: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- comparing numerators only: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/
- conditional independence, the product rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/
- why the assumption is made, the word "naive": /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/
- the classifier, MAP rule, $\arg\max$, the 24 one-word emails, the two species of animal: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/
- zero count, Laplace smoothing, $\alpha$, the Lunch and Money message: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/
- activation function: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/

## What other pages rely on, keep
- defined here: **document**, **bag of words**, **vocabulary size** $T$, **underflow** and adding logarithms
- a heading that reads exactly: Very small numbers (another post links to it)

## What problem this solves
- job: give a piece of text one of a few classes. spam or ham (link), a news story to its section. Naive Bayes: a common first method
- same classifier as before (link), the words are the features. new here: texts of several words, and zero counts so common that smoothing (link) is part of the formula from the start

## Five sentences and a new one. Figure `data`
- `data`: five training sentences with their class, and the new sentence with no class

| Sentence | Class |
| --- | --- |
| A great game | Sports |
| The election was over | Not Sports |
| Very clean match | Sports |
| A clean but forgettable game | Sports |
| It was a close election | Not Sports |

- table above is what the figure shows, no need to print both
- new sentence: "A very close game". question: Sports or Not Sports
- **document**: one piece of text to classify, here one sentence. taken as its words in turn, each word a **term** (link):

$$
d = (t_1, t_2, \dots, t_k)
$$

- $d$ document, $t_i$ its $i$-th word, $k$ how many words it has, a repeated word counted each time. $c$ a class. two classes here, same method with more
- question to the reader, before the answer: what is $k$ for the new sentence, and what are its terms. answer: $k = 4$. $t_1$ a, $t_2$ very, $t_3$ close, $t_4$ game. count of the sentence being classified, not of the training sentences
- words taken in lower case: "A" and "a" one word
- **bag of words**: which words the text holds and how often, order thrown away. "A very close game" and "game close very a" same bag
- one row of the document-term matrix (link): one row per document, one column per word, each cell a count. choosing this form for the text is the feature engineering step (link)

## Bayes' theorem for a document
- Bayes' theorem (link), class as hypothesis, document as evidence:

$$
P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)}
$$

- $P(c)$ prior, $P(d \mid c)$ likelihood, $P(d)$ evidence (link)
- $P(d)$ same for every class, so dropped for comparing. $\propto$, "is proportional to": the two sides differ only by a factor that is the same for every class
- words assumed conditionally independent given the class (link): once the class is known, one word says nothing more about another. one factor per word:

$$
P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c)
$$

- $\prod$: multiply the factors for $i = 1$ to $k$. a word that occurs twice in the document gives two factors
- the assumption is the "naive" part (link). false for real text: "very" and "close" often come together. the class with the largest product is often still the right one, though the posterior itself may be far off

## What to compute for the new sentence
- two posteriors, $P(\text{Sports} \mid d)$ and $P(\text{Not Sports} \mid d)$, larger one gives the tag
- for Sports:

$$
\begin{aligned}
& P(\text{Sports} \mid d) \\
& = \frac{P(d \mid \text{Sports})\,P(\text{Sports})}{P(d)}
\end{aligned}
$$

- likelihood by conditional independence:

$$
\begin{aligned}
& P(d \mid \text{Sports}) \\
& = P(\text{a} \mid \text{Sports}) \\
& \quad \times P(\text{very} \mid \text{Sports}) \\
& \quad \times P(\text{close} \mid \text{Sports}) \\
& \quad \times P(\text{game} \mid \text{Sports})
\end{aligned}
$$

- question often asked: write the denominator out. law of total probability (link), every sentence is Sports or Not Sports, never both:

$$
\begin{aligned}
& P(d) \\
& = P(d \mid \text{Sports})\,P(\text{Sports}) \\
& \quad + P(d \mid \text{Not Sports}) \\
& \qquad \times P(\text{Not Sports})
\end{aligned}
$$

- first part = the Sports numerator, second part = the Not Sports numerator. each posterior = its own part over the same sum. so comparing the two numerators is enough (link)
- "term" means a word in this post, so call these "parts" or "numerators"
- letters from here: $S$ Sports, $\text{NS}$ Not Sports. $S$ was spam in the two posts before
- question often asked: a trick to remember all this. nothing to learn by heart: write what is asked, $P(S \mid d)$, reverse it with Bayes' theorem, denominator is the total probability of the document over the classes

## The probability of one word in a class
- the smoothed share from the smoothing post (link), now for text. share of the words in the training documents of class $c$ that are $t_i$, with 1 added to each count:

$$
P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}
$$

- $N_{ic}$: how often the word $t_i$ occurs in all training documents of class $c$ together. not counted in the document being classified
- $N_c$: how many words those documents hold, every repeat counted
- $T$: **vocabulary size**, how many different words the whole training set holds, all classes together. same for every class
- $+1$: Laplace smoothing
- why always written in: zero counts are the normal case in text. a real vocabulary has thousands of words, each class uses only some of them, a new document often holds a word one of the classes never used
- general additive smoothing: $\alpha$ added above, $\alpha T$ below. $\alpha = 1$ is Laplace. some books call the constant $k$, already taken here by the number of words

## Counting the words of each class. Figure `count`
- question to the reader before the figure: how many words do the Sports sentences hold in all
- `count`: per sentence and in total, how many times "a" occurs and how many words. Sports $3 + 3 + 5 = 11$ words, "a" twice. Not Sports $4 + 5 = 9$ words, "a" once
- "a" in Sports: $N_{ic} = 2$, $N_c = 11$. easy slip: answering 4, the length of the new sentence
- without smoothing, $\frac{N_{ic}}{N_c}$. "a" in Sports $\frac{2}{11}$. all four words:

| Word | Sports | Not Sports |
| --- | --- | --- |
| a | $\frac{2}{11}$ | $\frac{1}{9}$ |
| very | $\frac{1}{11}$ | $\frac{0}{9}$ |
| close | $\frac{0}{11}$ | $\frac{1}{9}$ |
| game | $\frac{2}{11}$ | $\frac{0}{9}$ |

- three zeros. "close" never in a Sports sentence: Sports product 0. "very" and "game" never in a Not Sports sentence: Not Sports product 0
- both numerators 0, so $P(d)$ comes out 0 too: no class can be chosen. in the Lunch and Money message (link) one zero gave a wrong answer, here zeros on both sides give no answer

## Counting the vocabulary. Figure `vocab`
- $T$: each different word once, over all five sentences. read in order, number a word when it first appears
- `vocab`: the five sentences, each new word underlined and numbered 1 to 14, repeats grey. $T = 14$
- the 14: a, great, game, the, election, was, over, very, clean, match, but, forgettable, it, close
- questions often asked. is a repeated word dropped: no, counted once. which copy counts: makes no difference to the total. what vocabulary means: the list of words with duplicates removed, as in a dictionary
- code: $T$ is the size of a `HashSet<String>` of every training word, or `COUNT(DISTINCT word)` over a table of training words. $N_c$ is `COUNT(word)` for one class
- $T$ over all classes: Sports sentences alone have 8 different words, but the formula uses 14 for both classes
- all counts from training data only. word of a new sentence that no training sentence holds: left out of the product, the usual practice. if kept: count 0 in every class, so $\frac{1}{N_c + T}$, $\frac{1}{25}$ for Sports and $\frac{1}{23}$ for Not Sports. nothing was learned about the word, yet it would favour the class with fewer training words

## The smoothed numbers. Figures `oneword`, `tables`
- `oneword`: "a" in Sports in three steps: formula with each symbol named, counts put in, result. $\frac{2 + 1}{11 + 14} = \frac{3}{25} = 0.12$
- "a" in Not Sports: $\frac{1 + 1}{9 + 14} = \frac{2}{23}$
- question often asked: why add something below when 1 is added above. each of the 14 words gets 1 more, so the class's total grows by 14. for Sports the 14 counts add to 11, and the shares still add to 1:

$$
\sum_{\text{14 words}} \frac{N_{ic} + 1}{11 + 14} = \frac{11 + 14}{25} = 1
$$

- without $+T$ the shares add to more than 1. extreme case: a class whose training documents hold only the word "goal" would give it $\frac{N_c + 1}{N_c}$, more than 1
- smoothed email table of the smoothing post (link): this formula with $T = 4$
- `tables`: the four words before and after smoothing, zeros and what they become boxed. columns headed S and NS. after: a $\frac{3}{25}$, $\frac{2}{23}$. very $\frac{2}{25}$, $\frac{1}{23}$. close $\frac{1}{25}$, $\frac{2}{23}$. game $\frac{3}{25}$, $\frac{1}{23}$. both products now above 0

## The decision. Figure `bars`
- numerator = four smoothed shares times the prior. prior = share of training sentences in the class: $\frac35$ Sports, $\frac25$ Not Sports

$$
\begin{aligned}
S&: \tfrac{3}{25} \cdot \tfrac{2}{25} \cdot \tfrac{1}{25} \cdot \tfrac{3}{25} \cdot \tfrac{3}{5} \\
&\approx 2.76 \times 10^{-5} \\[4pt]
\text{NS}&: \tfrac{2}{23} \cdot \tfrac{1}{23} \cdot \tfrac{2}{23} \cdot \tfrac{1}{23} \cdot \tfrac{2}{5} \\
&\approx 0.572 \times 10^{-5}
\end{aligned}
$$

- as decimals: about 0.0000276, four zeros after the point. about 0.00000572, five zeros
- `bars`: the two numerators, then each divided by their sum. posteriors about 0.83 and 0.17
- "A very close game" tagged Sports. dividing by the sum $P(d)$ changes neither order nor decision
- rule: maximum a posteriori (MAP) rule of the classifier post (link):

$$
\hat{c} = \arg\max_{c}\; P(c) \prod_{i=1}^{k} P(t_i \mid c)
$$

- $\hat{c}$, "c hat", the chosen class. $\arg\max_c$ gives the class that makes the expression largest, not the largest value. same rule as $\hat{Y}$ there, with $c$ for the class
- question often asked: is this max an activation function. no: it is a decision rule over the classes. an activation function is applied inside a neural network after a linear step (link)
- same two parts in every such problem, Bayes' theorem to score and the max to choose, also when the features are not words, as with the two species of animal (link)

## Which prior
- two readings of $P(S)$. share of training sentences that are Sports, $\frac35$. share of training words that are in Sports sentences, $\frac{11}{20}$. usual one: share of training documents, the first
- both give Sports here. numerators in units of $10^{-5}$, about:

| $P(S)$ from | $S$ | $\text{NS}$ |
| --- | --- | --- |
| sentences, $\frac{3}{5}$ | 2.76 | 0.572 |
| words, $\frac{11}{20}$ | 2.53 | 0.643 |

- one-word emails of the classifier post (link): the two shares were equal. they can differ when documents have different lengths

## Smoothing when no count is zero
- question often asked: no zero count among the document's words, is $+1$ needed, and is $+T$. can be left out, both together: plain $\frac{N_{ic}}{N_c}$. never one without the other
- in practice text classifiers smooth every count: table of shares built once for the whole vocabulary, before any document arrives
- question often asked: can smoothing change the winner. yes, it can. every share is pulled toward $\frac1T$, the more so the smaller $N_c$ is beside $T$
- example: one test word $w$, equal priors, $T = 10$. three columns:

| | Class A | Class B |
| --- | --- | --- |
| words, $N_c$ | 2 | 100 |
| $w$ occurs | 1 | 49 |
| unsmoothed | 0.5 | 0.49 |
| smoothed | 0.167 | 0.455 |

- unsmoothed $\frac12$ against $\frac{49}{100}$: A wins. smoothed $\frac{1 + 1}{2 + 10} = \frac{2}{12}$ against $\frac{49 + 1}{100 + 10} = \frac{50}{110}$: B wins
- A's half rests on 2 words only, so it moves far. B's rests on 100, moves little
- when every class has many more training words than $T$, shares move little and the winner usually stays, unless the scores were nearly equal
- sports example: smoothing needed, without it no decision

## Very small numbers
- every factor below 1, product shrinks fast: five factors here already about $10^{-5}$
- smallest positive `double` about $4.9 \times 10^{-324}$. with factors around 0.1 a document of some 330 words falls below it, with smaller factors sooner. product then comes out 0 for every class: **underflow**. no decision again, this time from the computer's number format, not from the counts
- fix: add logarithms. $\log(ab) = \log a + \log b$ for positive $a$, $b$. $\log$ increases, so the class with the largest product has the largest sum. smoothing makes every share positive, so every log exists; the prior must be above 0 too
- code, keep exactly as given:

```java
// counts: word to N_ic for class c; nc is N_c.
// vocab: every training word once, so T is vocab.size().
double score(String text, double prior,
        Map<String, Integer> counts, int nc,
        Set<String> vocab) {
    double s = Math.log(prior);
    for (String t : text.toLowerCase().split(" ")) {
        if (!vocab.contains(t)) continue; // unseen
        int nic = counts.getOrDefault(t, 0);
        s += Math.log((nic + 1.0) / (nc + vocab.size()));
    }
    return s;
}
```

- training: one pass over the sentences fills one `HashMap` of counts per class and the `HashSet` vocabulary
- "a very close game": about $-10.50$ for Sports (prior 0.6), about $-12.07$ for Not Sports (prior 0.4). natural logs of the two numerators. larger score wins, $-10.50$, the one nearer 0

## Where Naive Bayes stands today
- places it is used: listed in an earlier post (link), no list here
- easy to build, works fairly well. training one pass of counting, classifying a few lookups and a sum, each decision explainable word by word
- so still chosen where a fast, cheap, transparent text classifier is enough, and as the baseline a larger model has to beat
- limit: features beyond the words, such as the number of adjectives in a review, are hard to add
- question often asked: does Bayes matter now that AI agents run on large language models. those models are far bigger and use the order of the words, but are built on probabilities too: a probability for each possible next token (word or piece of a word)

## Symbols
- $d$: "d". the document. $t_i$: "t i", its $i$-th word. $k$: number of words in it
- $c$: "c". a class. $S$ Sports, $\text{NS}$ Not Sports
- $P(t_i \mid c)$: "P of t i given c". share of the class's words that are this word
- $N_{ic}$: "N i c". times the word occurs in the class's training documents
- $N_c$: "N c". all words of the class's training documents, repeats counted
- $T$: "T". different words in the whole training set
- $\propto$: "is proportional to"
- $\prod$: "product over"
- $\hat{c}$: "c hat". the chosen class. $\arg\max_c$: "arg max over c", the class with the largest score

## What to remember
- document = bag of words: which words and how often, not their order
- $P(c \mid d) \propto P(c) \prod_i P(t_i \mid c)$: $P(d)$ dropped, words assumed conditionally independent given the class
- $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$ (wide, put it on its own line). $N_c$ with repeats and per class, $T$ without repeats and over all classes. $+T$ keeps the shares adding to 1
- unsmoothed: 0 in both classes, no decision. smoothed: Sports $2.76 \times 10^{-5}$ against $0.572 \times 10^{-5}$, posterior about 0.83
- prior: usually the share of training documents in the class
- smoothing can change the winner, mostly when a class has few training words
- programs add logarithms, to avoid underflow

## Test yourself (questions with answers)
1. is "a clean election" about sports? both smoothed numerators, priors $\frac35$, $\frac25$. Answer (each product on its own line): Sports $\frac{3}{25} \cdot \frac{3}{25} \cdot \frac{1}{25} \cdot \frac35 \approx 3.46 \times 10^{-4}$. Not Sports $\frac{2}{23} \cdot \frac{1}{23} \cdot \frac{3}{23} \cdot \frac25 \approx 1.97 \times 10^{-4}$. Sports, posterior about 0.64, because "a" and "clean" are more frequent in the Sports sentences and the prior favours Sports. five sentences far too few to trust it
2. find the error: "For Sports, $T$ is the number of different words in the Sports sentences, so $P(\text{a} \mid S) = \frac{2 + 1}{11 + 8}$." (split the line, too long for a sentence.) Answer: $T$ is over the whole training set, 14 for both classes. $\frac{2 + 1}{11 + 14} = \frac{3}{25}$
3. movie reviews, add-one smoothing, prior = share of documents, commas ignored. Positive: "I loved the movie", "A great movie, good movie", "Great acting, a good movie". Negative: "I hated the movie", "Poor acting". is "I hated the poor acting" positive or negative? Answer: Positive 3 documents, $4 + 5 + 5 = 14$ words. Negative 2 documents, $4 + 2 = 6$ words. vocabulary 10: i, loved, the, movie, a, great, good, acting, hated, poor. counts for i, hated, the, poor, acting: Positive 1, 0, 1, 0, 1. Negative 1 each. Positive:

$$
\frac{3}{5} \cdot \frac{2 \cdot 1 \cdot 2 \cdot 1 \cdot 2}{24^5} \approx 6.0 \times 10^{-7}
$$

   Negative:

$$
\frac{2}{5} \cdot \frac{2^5}{16^5} \approx 1.2 \times 10^{-5}
$$

   negative, posterior about 0.95
4. from week 4: why can $P(d)$ be left out when choosing the class, when is it needed? Answer: same positive number for every class, dividing by it does not change which numerator is larger. needed for the posterior itself, such as the 0.83
5. new sentence holds "stadium", in no training sentence. what is done, and what goes wrong if it is scored with $\frac{1}{N_c + T}$ in each class? Answer: left out. kept, Sports would be multiplied by $\frac{1}{25}$ and Not Sports by $\frac{1}{23}$, favouring the class with fewer training words, for no reason in the data
6. draw the unsmoothed table of the four words from memory, mark the zeros, say why no class can be chosen. Answer: Sports $\frac{2}{11}, \frac{1}{11}, \frac{0}{11}, \frac{2}{11}$. Not Sports $\frac19, \frac09, \frac19, \frac09$. "close" 0 for Sports, "very" and "game" 0 for Not Sports, both products 0
