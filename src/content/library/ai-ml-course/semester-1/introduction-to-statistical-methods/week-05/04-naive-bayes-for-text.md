---
title: "[Draft] Naive Bayes for text: is a sentence about sports?"
date: 2026-11-28
description: "How Naive Bayes sorts sentences into classes by counting words: the smoothed formula and what each count in it means, a five-sentence example worked by hand, which prior to use, whether smoothing can change the answer, and why real classifiers add logarithms."
---

Sorting text into classes is one of the oldest jobs in machine learning: a spam filter tells spam from ham, genuine mail ([Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)), and a news site files each story under a section. Naive Bayes is the usual first method for it. It is the classifier of [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) with words as the features, and the zero counts of [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) are so common in text that the smoothing is written into the formula.

## Five sentences and a new one

```figure
data
Five tagged sentences, three about sports and two not. The new sentence, "A very close game", has no tag yet.
```

A piece of text to classify is a **document**, here one sentence. It is taken as its words in turn, and each word is a **term** ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)):

$$
d = (t_1, t_2, \dots, t_k)
$$

$d$ is the document, $t_i$ its $i$-th word and $k$ the number of words in it. A class is written $c$. Here there are two classes, Sports and Not Sports, as with spam and not spam; the method is the same with more.

Before reading on, write down $k$ and the terms of the new sentence. It has four words, so $k = 4$: $t_1 = \text{a}$, $t_2 = \text{very}$, $t_3 = \text{close}$, $t_4 = \text{game}$. The count is of the sentence being classified, not of the training sentences. Words are taken in lower case, so "A" and "a" are one word.

The sentence is kept as a **bag of words**: which words it holds and how often, with their order thrown away, so "A very close game" and "game close very a" are the same bag. It is one row of the document-term matrix (one row per document, one column per word, each cell a count; [What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)), and choosing this form is the feature engineering step of the problem ([Data pre-processing: the whole picture](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)).

## Bayes' theorem for a document

[Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) gives the probability of a class from the document:

$$
P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)}
$$

$P(c)$ is the prior of the class, $P(d \mid c)$ the likelihood of the document given the class, and $P(d)$ the evidence ([Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)). $P(d)$ is the same whichever class is tried, so it is dropped, and the sign $\propto$, "is proportional to", says the two sides differ only by that shared factor.

The likelihood is split into one factor per word by assuming the words are [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) given the class: once the class is known, one word says nothing more about whether another is there. Then

$$
P(c \mid d) \propto P(c) \prod_{i=1}^{k} P(t_i \mid c)
$$

The sign $\prod$ multiplies the factors for $i = 1$ to $k$, one per word of the document. This assumption is the "naive" part ([Why Naive Bayes assumes conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/)). It is false for real text, where "very" and "close" often come together, yet the class with the largest product is often still the right one.

## What to compute for the new sentence

The two numbers wanted are $P(\text{Sports} \mid d)$ and $P(\text{Not Sports} \mid d)$, and the larger decides the tag. For Sports,

$$
\begin{aligned}
& P(\text{Sports} \mid d) \\
& = \frac{P(d \mid \text{Sports})\,P(\text{Sports})}{P(d)}
\end{aligned}
$$

where by conditional independence

$$
\begin{aligned}
& P(d \mid \text{Sports}) \\
& = P(\text{a} \mid \text{Sports}) \\
& \quad \times P(\text{very} \mid \text{Sports}) \\
& \quad \times P(\text{close} \mid \text{Sports}) \\
& \quad \times P(\text{game} \mid \text{Sports})
\end{aligned}
$$

The numerator is this product times the prior $P(\text{Sports})$. The denominator comes from the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/): a sentence is either Sports or Not Sports, so

$$
\begin{aligned}
& P(d) \\
& = P(d \mid \text{Sports})\,P(\text{Sports}) \\
& \quad + P(d \mid \text{Not Sports}) \\
& \qquad \times P(\text{Not Sports})
\end{aligned}
$$

Its first part is the Sports numerator and its second the Not Sports numerator. Write $S$ for Sports and $\text{NS}$ for Not Sports. $P(S \mid d)$ is the first part over the sum, and $P(\text{NS} \mid d)$ the second part over the same sum, so comparing the two numerators is enough to choose ([Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/)).

None of this needs learning by heart. Write down what is asked, $P(S \mid d)$, and reverse it with Bayes' theorem; the denominator is the total probability of the document over the classes.

## The probability of one word in a class

Each factor $P(t_i \mid c)$ is the smoothed share of [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/), written for text: the share of the words in the training documents of class $c$ that are $t_i$, with one added to each count:

$$
P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}
$$

- $N_{ic}$: how many times $t_i$ appears in all the training documents of class $c$ together. It is not counted in the document being classified.
- $N_c$: how many words those training documents hold, every repeat counted.
- $T$: how many different words the whole training set holds, all classes together. This is the **vocabulary size**, the same for every class.
- The $+1$: Laplace smoothing.

The $+1$ is written in because in text a zero count is the normal case: a vocabulary holds thousands of words, each class uses only some of them, and almost any new document holds a word that one class never used. Additive smoothing in general adds a constant $\alpha$ to each count and $\alpha T$ below; $\alpha = 1$ is Laplace smoothing. Some books call the constant $k$, which here is already the number of words in the document.

## Counting the words of each class

Before looking, count how many words the Sports sentences hold in all.

```figure
count
For each class, how often "a" appears and how many words there are. "a" appears twice in the Sports sentences, which hold 11 words; the Not Sports sentences hold 9.
```

For "a" in Sports, $N_{ic} = 2$ and $N_c = 11$. An easy slip is to answer 4, the words of the new sentence: $N_c$ counts every word of the class's training sentences. Without smoothing $P(\text{a} \mid S) = \frac{2}{11}$, and the four words give:

| Word | Sports | Not Sports |
| --- | --- | --- |
| a | $\frac{2}{11}$ | $\frac{1}{9}$ |
| very | $\frac{1}{11}$ | $\frac{0}{9}$ |
| close | $\frac{0}{11}$ | $\frac{1}{9}$ |
| game | $\frac{2}{11}$ | $\frac{0}{9}$ |

Three entries are 0. "close" never appears in a Sports sentence, so the Sports product is 0. "very" and "game" never appear in a Not Sports sentence, so the Not Sports product is 0 as well. With both numerators 0, no class can be chosen. In the spam example of [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) one zero gave the wrong answer; here zeros on both sides give no answer.

## Counting the vocabulary

$T$ counts each different word once, across all five sentences. Read them in order and number each word the first time it appears.

```figure
vocab
Each word is numbered where it first appears; the grey repeats add nothing. Fourteen different words, so T = 14.
```

A repeated word is counted once, not dropped: "a" is word 1. Which copy is the one counted makes no difference to the total. The vocabulary is the list of words with the duplicates removed, as in a dictionary, where no word appears twice. In code, $T$ is the size of a `HashSet<String>` filled with every training word, or `COUNT(DISTINCT word)` over a table of training words, while $N_c$ is `COUNT(word)` for one class.

$T$ is counted over all the classes. The Sports sentences alone hold 8 different words, but the formula uses 14 for both classes.

Everything is counted from the training data only. A word of a new sentence that no training sentence holds is left out of the product, which is the usual practice. Kept, it would get $\frac{1}{N_c + T}$ in each class, $\frac{1}{25}$ for Sports and $\frac{1}{23}$ for Not Sports: the word tells nothing about the class, yet it would favour the class with fewer training words.

## The smoothed numbers

With the three counts known, one word goes through the formula in three steps.

```figure
oneword
P(a | Sports) worked out: 2 + 1 over 11 + 14, which is 3/25.
```

In the same way $P(\text{a} \mid \text{NS}) = \frac{1 + 1}{9 + 14} = \frac{2}{23}$. The $T$ below balances the 1 added above: for Sports the 14 counts add to 11, and

$$
\sum_{\text{14 words}} \frac{N_{ic} + 1}{11 + 14} = \frac{11 + 14}{25} = 1
$$

Without the $+T$ the shares would add to more than 1, and a class whose training documents held only the word "goal" would give it $\frac{N_c + 1}{N_c}$, more than 1. The smoothed spam table of [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) was this formula with $T = 4$.

```figure
tables
The four words before and after smoothing. The three zeros become 1/25 and 1/23, and both products are now above 0.
```

## The decision

Each numerator is the four smoothed shares times the prior. The prior is the share of training sentences in the class: 3 of the 5 are Sports.

$$
\begin{aligned}
S&: \tfrac{3}{25} \cdot \tfrac{2}{25} \cdot \tfrac{1}{25} \cdot \tfrac{3}{25} \cdot \tfrac{3}{5} \\
&= 2.76 \times 10^{-5} \\[4pt]
\text{NS}&: \tfrac{2}{23} \cdot \tfrac{1}{23} \cdot \tfrac{2}{23} \cdot \tfrac{1}{23} \cdot \tfrac{2}{5} \\
&= 0.572 \times 10^{-5}
\end{aligned}
$$

Written out, these are $0.0000276$, with four zeros after the point, and $0.00000572$, with five.

```figure
bars
The two numerators, then the posteriors: the same two divided by their sum. Sports wins with a posterior of about 0.83.
```

"A very close game" is tagged Sports. Dividing by the sum, $P(d)$, gives the posteriors 0.83 and 0.17 and changes neither the order nor the decision.

The rule is the **maximum a posteriori** (MAP) rule of [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/):

$$
\hat{c} = \arg\max_{c}\; P(c) \prod_{i=1}^{k} P(t_i \mid c)
$$

$\hat{c}$ is the chosen class, and $\arg\max_c$ gives the class that makes the expression largest, not the largest value. It is the same rule as $\hat{Y}$ in that post, with $c$ for the class. This max over the classes is the decision rule. It is a different thing from an activation function, which a neural network applies after each linear step ([Linear equations, lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). Problems of this kind use the same two pieces: Bayes' theorem to score each class, and this max to choose one. Two species of animal described by colour, height, number of legs and smell are classified the same way, with one small table of shares per feature and class.

## Which prior

$P(S)$ can be read as the share of training sentences that are Sports, $\frac{3}{5}$, or as the share of training words that are in Sports sentences, $\frac{11}{20}$. The usual prior is the first, the share of training documents in the class. Here both give Sports, with the numerators in units of $10^{-5}$:

| $P(S)$ from | $S$ | $\text{NS}$ |
| --- | --- | --- |
| sentences, $\frac{3}{5}$ | 2.76 | 0.572 |
| words, $\frac{11}{20}$ | 2.53 | 0.643 |

In the spam example of [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) each email was one word, so the two shares were the same. With sentences of different lengths they differ.

## Smoothing when no count is zero

When no count is zero, the plain shares $\frac{N_{ic}}{N_c}$ can be used, with nothing added below either. In practice text classifiers smooth every count, because the table of word shares is built once, for the whole vocabulary, before any document arrives.

Smoothing can change which class wins. It pulls every share toward $\frac{1}{T}$, and a class with few training words further than one with many. One test word $w$, equal priors and $T = 10$:

| | Class A | Class B |
| --- | --- | --- |
| words, $N_c$ | 2 | 100 |
| $w$ appears | 1 | 49 |
| unsmoothed | 0.5 | 0.49 |
| smoothed | 0.167 | 0.455 |

Unsmoothed, A's share is $\frac{1}{2}$ and B's $\frac{49}{100}$, so A wins. Smoothed, they are $\frac{1 + 1}{2 + 10} = \frac{2}{12}$ and $\frac{49 + 1}{100 + 10} = \frac{50}{110}$, so B wins. When every class has many training words, the $+1$ and $+T$ are small beside the counts and the decision usually stays. In the sports example smoothing was needed, since without it there was no decision.

## Very small numbers

Every factor is below 1, so the product shrinks fast: five factors already give $10^{-5}$. A document of a few hundred words gives a number below the smallest positive `double`, about $4.9 \times 10^{-324}$, so the product comes out as 0 in every class. This is **underflow**. Real classifiers add logarithms instead: $\log(ab) = \log a + \log b$, and since $\log$ grows with its argument, the largest product has the largest sum of logs.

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

One pass over the training sentences fills a `HashMap` of counts per class and the `HashSet` vocabulary. With the counts of the five sentences, the method scores "a very close game" at about $-10.50$ for Sports (prior 0.6) and $-12.07$ for Not Sports (prior 0.4), the natural logs of the two numerators. The class with the larger score wins.

## Where Naive Bayes stands today

Where Naive Bayes is used is listed in [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/). It is easy to build and works fairly well: training is one pass of counting, classifying is a few lookups and a sum, and each decision can be explained word by word. So it is still chosen where a fast, cheap, transparent text classifier is enough, and as the baseline a larger model has to beat. Its limit is that features beyond the words, such as the number of adjectives in a review, are hard to add. The large language models behind today's AI agents are far bigger and keep the order of the words, but they too are built on probabilities: they give a probability to each possible next word.

## What to remember

- A document is its words, $d = (t_1, \dots, t_k)$, kept as a bag of words: which words and how often, not their order.
- $P(c \mid d) \propto P(c) \prod_i P(t_i \mid c)$: Bayes' theorem with $P(d)$ dropped, and the words conditionally independent given the class.
- $P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}$: $N_{ic}$ counts the word in the class's training documents, $N_c$ all their words with repeats, $T$ the different words of the whole training set. The $+T$ keeps a class's shares adding to 1.
- Unsmoothed, "A very close game" scores 0 in both classes. Smoothed, Sports $2.76 \times 10^{-5}$ beats Not Sports $0.572 \times 10^{-5}$, posterior about 0.83.
- The prior is usually the share of training documents in the class.
- Smoothing can change which class wins, mostly when a class has few training words.
- Real classifiers add logarithms, to avoid underflow.

## Test yourself

1. Is "a clean election" about sports? Work out both smoothed numerators from the five sentences, with the priors $\frac{3}{5}$ and $\frac{2}{5}$.
2. Find the error: "For Sports, $T$ is the number of different words in the Sports sentences, so $P(\text{a} \mid S) = \frac{2 + 1}{11 + 8}$."
3. Movie reviews, with add-one smoothing and the share of documents as the prior. Positive: "I loved the movie", "A great movie, good movie", "Great acting, a good movie". Negative: "I hated the movie", "Poor acting". Ignore the commas. Is "I hated the poor acting" positive or negative?
4. From week 4: why can $P(d)$ be left out when choosing the class, and when is it needed?
5. A new sentence holds "stadium", which no training sentence has. What is done with it, and what would go wrong if it were scored with $\frac{1}{N_c + T}$ in each class?
6. Draw the unsmoothed table of the four words from memory, mark the zeros, and say why neither class can be chosen from it.

> **Answers.**
>
> 1. Sports: $\frac{3}{25} \cdot \frac{3}{25} \cdot \frac{1}{25} \cdot \frac{3}{5} \approx 3.46 \times 10^{-4}$. Not Sports: $\frac{2}{23} \cdot \frac{1}{23} \cdot \frac{3}{23} \cdot \frac{2}{5} \approx 1.97 \times 10^{-4}$. Sports wins, posterior about 0.64, because "a" and "clean" are Sports words in this tiny training set. Five sentences are far too few to trust it.
> 2. $T$ is counted over the whole training set, all classes together, so it is 14 for both classes, and $P(\text{a} \mid S) = \frac{3}{25}$.
> 3. Positive has 3 documents and 14 words, Negative 2 documents and 6 words, and the vocabulary 10 words (i, loved, the, movie, hated, a, great, good, poor, acting). Positive: $\frac{3}{5} \cdot \frac{2 \cdot 1 \cdot 2 \cdot 1 \cdot 2}{24^5} \approx 6.0 \times 10^{-7}$. Negative: $\frac{2}{5} \cdot \frac{2^5}{16^5} \approx 1.2 \times 10^{-5}$. Negative, posterior about 0.95.
> 4. $P(d)$ is the same positive number for every class, so dividing by it does not change which numerator is larger. It is needed when the posterior itself is asked for, such as the 0.83.
> 5. It is left out. Kept, it would multiply Sports by $\frac{1}{25}$ and Not Sports by $\frac{1}{23}$, favouring the class with fewer training words for no reason in the data.
> 6. Sports $\frac{2}{11}, \frac{1}{11}, \frac{0}{11}, \frac{2}{11}$; Not Sports $\frac{1}{9}, \frac{0}{9}, \frac{1}{9}, \frac{0}{9}$. "close" is 0 for Sports, and "very" and "game" are 0 for Not Sports, so both products are 0.

## Figures

```html figure=data
<svg viewBox="0 0 300 196" role="img" aria-label="Five training sentences, each with its class. A great game: Sports. The election was over: Not Sports. Very clean match: Sports. A clean but forgettable game: Sports. It was a close election: Not Sports. Below them, the new sentence, A very close game, whose class is unknown.">
  <style>.data-mark { fill: var(--muted); } .data-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .data-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">training data</text>
  <rect class="data-mark" x="10.5" y="31.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="40">A great game</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">Sports</text>
  <path class="data-mark" d="M14 53 L18.5 61 L9.5 61 Z"/>
  <text class="fig-note" x="26" y="62">The election was over</text>
  <text class="fig-note" x="292" y="62" text-anchor="end">Not Sports</text>
  <rect class="data-mark" x="10.5" y="75.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="84">Very clean match</text>
  <text class="fig-note" x="292" y="84" text-anchor="end">Sports</text>
  <rect class="data-mark" x="10.5" y="97.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="106">A clean but forgettable game</text>
  <text class="fig-note" x="292" y="106" text-anchor="end">Sports</text>
  <path class="data-mark" d="M14 119 L18.5 127 L9.5 127 Z"/>
  <text class="fig-note" x="26" y="128">It was a close election</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">Not Sports</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-text" x="8" y="164">new sentence</text>
  <circle class="data-new" cx="14" cy="184" r="4"/>
  <text class="fig-text" x="26" y="188">A very close game</text>
  <text class="fig-text data-acc" x="292" y="188" text-anchor="end">?</text>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 226" role="img" aria-label="The training sentences of each class, with the word a underlined and two counts per sentence: how many a's, and how many words. Sports: A great game, 1 and 3; Very clean match, 0 and 3; A clean but forgettable game, 1 and 5; totals 2 and 11. Not Sports: The election was over, 0 and 4; It was a close election, 1 and 5; totals 1 and 9.">
  <style>.count-mark { fill: var(--muted); } .count-acc { fill: var(--accent); } .count-under { stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">Sports</text>
  <text class="fig-note" x="232" y="16" text-anchor="middle">a</text>
  <text class="fig-note" x="272" y="16" text-anchor="middle">words</text>
  <path class="fig-line" d="M8 22 H292"/>
  <rect class="count-mark" x="10.5" y="31.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="40"><tspan class="count-acc">A</tspan> great game</text>
  <path class="count-under" d="M26.0 43 H32.6"/>
  <text class="fig-note" x="232" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="272" y="40" text-anchor="middle">3</text>
  <rect class="count-mark" x="10.5" y="53.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="62">Very clean match</text>
  <text class="fig-note" x="232" y="62" text-anchor="middle">0</text>
  <text class="fig-note" x="272" y="62" text-anchor="middle">3</text>
  <rect class="count-mark" x="10.5" y="75.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="84"><tspan class="count-acc">A</tspan> clean but forgettable game</text>
  <path class="count-under" d="M26.0 87 H32.6"/>
  <text class="fig-note" x="232" y="84" text-anchor="middle">1</text>
  <text class="fig-note" x="272" y="84" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 94 H292"/>
  <text class="fig-note" x="26" y="110">total</text>
  <text class="fig-text count-acc" x="232" y="110" text-anchor="middle">2</text>
  <text class="fig-text" x="272" y="110" text-anchor="middle">11</text>
  <text class="fig-text" x="8" y="144">Not Sports</text>
  <text class="fig-note" x="232" y="144" text-anchor="middle">a</text>
  <text class="fig-note" x="272" y="144" text-anchor="middle">words</text>
  <path class="fig-line" d="M8 150 H292"/>
  <path class="count-mark" d="M14 159 L18.5 167 L9.5 167 Z"/>
  <text class="fig-note" x="26" y="168">The election was over</text>
  <text class="fig-note" x="232" y="168" text-anchor="middle">0</text>
  <text class="fig-note" x="272" y="168" text-anchor="middle">4</text>
  <path class="count-mark" d="M14 181 L18.5 189 L9.5 189 Z"/>
  <text class="fig-note" x="26" y="190">It was <tspan class="count-acc">a</tspan> close election</text>
  <path class="count-under" d="M72.2 193 H78.8"/>
  <text class="fig-note" x="232" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="272" y="190" text-anchor="middle">5</text>
  <path class="fig-line" d="M8 200 H292"/>
  <text class="fig-note" x="26" y="216">total</text>
  <text class="fig-text count-acc" x="232" y="216" text-anchor="middle">1</text>
  <text class="fig-text" x="272" y="216" text-anchor="middle">9</text>
</svg>
```

```html figure=vocab
<svg viewBox="0 0 300 206" role="img" aria-label="The five training sentences. Reading in order, each word is underlined and numbered the first time it appears, 1 to 14: a, great, game, the, election, was, over, very, clean, match, but, forgettable, it, close. Repeats are left grey and unnumbered: a, clean and game in the fourth sentence, was, a and election in the fifth. The vocabulary has 14 words, so T is 14.">
  <style>.vocab-mark { fill: var(--muted); } .vocab-new { fill: var(--fg); } .vocab-num { fill: var(--accent); } .vocab-under { stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="vocab-mark" x="10.5" y="21.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="30"><tspan class="vocab-new">A</tspan> <tspan class="vocab-new">great</tspan> <tspan class="vocab-new">game</tspan></text>
  <path class="vocab-under" d="M26.0 33 H32.6"/>
  <text class="fig-note vocab-num" x="29.3" y="17" text-anchor="middle">1</text>
  <path class="vocab-under" d="M39.2 33 H72.2"/>
  <text class="fig-note vocab-num" x="55.7" y="17" text-anchor="middle">2</text>
  <path class="vocab-under" d="M78.8 33 H105.2"/>
  <text class="fig-note vocab-num" x="92.0" y="17" text-anchor="middle">3</text>
  <path class="vocab-mark" d="M14 55 L18.5 63 L9.5 63 Z"/>
  <text class="fig-note" x="26" y="64"><tspan class="vocab-new">The</tspan> <tspan class="vocab-new">election</tspan> <tspan class="vocab-new">was</tspan> <tspan class="vocab-new">over</tspan></text>
  <path class="vocab-under" d="M26.0 67 H45.8"/>
  <text class="fig-note vocab-num" x="35.9" y="51" text-anchor="middle">4</text>
  <path class="vocab-under" d="M52.4 67 H105.2"/>
  <text class="fig-note vocab-num" x="78.8" y="51" text-anchor="middle">5</text>
  <path class="vocab-under" d="M111.8 67 H131.6"/>
  <text class="fig-note vocab-num" x="121.7" y="51" text-anchor="middle">6</text>
  <path class="vocab-under" d="M138.2 67 H164.6"/>
  <text class="fig-note vocab-num" x="151.4" y="51" text-anchor="middle">7</text>
  <rect class="vocab-mark" x="10.5" y="89.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="98"><tspan class="vocab-new">Very</tspan> <tspan class="vocab-new">clean</tspan> <tspan class="vocab-new">match</tspan></text>
  <path class="vocab-under" d="M26.0 101 H52.4"/>
  <text class="fig-note vocab-num" x="39.2" y="85" text-anchor="middle">8</text>
  <path class="vocab-under" d="M59.0 101 H92.0"/>
  <text class="fig-note vocab-num" x="75.5" y="85" text-anchor="middle">9</text>
  <path class="vocab-under" d="M98.6 101 H131.6"/>
  <text class="fig-note vocab-num" x="115.1" y="85" text-anchor="middle">10</text>
  <rect class="vocab-mark" x="10.5" y="123.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="132">A clean <tspan class="vocab-new">but</tspan> <tspan class="vocab-new">forgettable</tspan> game</text>
  <path class="vocab-under" d="M78.8 135 H98.6"/>
  <text class="fig-note vocab-num" x="88.7" y="119" text-anchor="middle">11</text>
  <path class="vocab-under" d="M105.2 135 H177.8"/>
  <text class="fig-note vocab-num" x="141.5" y="119" text-anchor="middle">12</text>
  <path class="vocab-mark" d="M14 157 L18.5 165 L9.5 165 Z"/>
  <text class="fig-note" x="26" y="166"><tspan class="vocab-new">It</tspan> was a <tspan class="vocab-new">close</tspan> election</text>
  <path class="vocab-under" d="M26.0 169 H39.2"/>
  <text class="fig-note vocab-num" x="32.6" y="153" text-anchor="middle">13</text>
  <path class="vocab-under" d="M85.4 169 H118.4"/>
  <text class="fig-note vocab-num" x="101.9" y="153" text-anchor="middle">14</text>
  <path class="fig-line" d="M8 182 H292"/>
  <text class="fig-text" x="8" y="200">14 words: T = 14</text>
</svg>
```

```html figure=oneword
<svg viewBox="0 0 300 300" role="img" aria-label="P(a given Sports) in three steps. Step 1, the formula: N sub ic plus 1 over N sub c plus T, where N sub ic is the number of a's in Sports, the plus 1 adds one, N sub c is the number of Sports words and T is the vocabulary size. Step 2, the counts: 2 plus 1 over 11 plus 14. Step 3: 3 over 25, which is 0.12.">
  <style>.oneword-acc { fill: var(--accent); } .oneword-bar { stroke: var(--fg); stroke-width: 1; }</style>
  <text class="fig-text" x="8" y="16">step 1: formula</text>
  <text class="fig-note" x="8" y="76">P(a | Sports) =</text>
  <text class="fig-text" x="173" y="66" text-anchor="middle">N<tspan dy="3">ic</tspan><tspan dy="-3"></tspan> + 1</text>
  <path class="oneword-bar" d="M145.9 72 H200.1"/>
  <text class="fig-text" x="173" y="87" text-anchor="middle">N<tspan dy="3">c</tspan><tspan dy="-3"></tspan> + T</text>
  <text class="fig-note" x="112" y="38" text-anchor="middle">a in Sports</text>
  <path class="fig-line" d="M124 42 L159.8 54"/>
  <text class="fig-note" x="244" y="38" text-anchor="middle">add one</text>
  <path class="fig-line" d="M236 42 L196.8 54"/>
  <text class="fig-note" x="104" y="116" text-anchor="middle">Sports words</text>
  <path class="fig-line" d="M122 105 L157.8 94"/>
  <text class="fig-note" x="244" y="116" text-anchor="middle">vocabulary</text>
  <path class="fig-line" d="M234 105 L193.5 94"/>
  <text class="fig-text" x="8" y="150">step 2: counts</text>
  <text class="fig-note" x="8" y="196">P(a | Sports) =</text>
  <text class="fig-text oneword-acc" x="173" y="186" text-anchor="middle">2 + 1</text>
  <path class="oneword-bar" d="M145.9 192 H200.1"/>
  <text class="fig-text oneword-acc" x="173" y="207" text-anchor="middle">11 + 14</text>
  <text class="fig-text" x="8" y="244">step 3: result</text>
  <text class="fig-note" x="8" y="282">P(a | Sports) =</text>
  <text class="fig-text" x="130" y="272" text-anchor="middle">3</text>
  <path class="oneword-bar" d="M119.4 278 H140.6"/>
  <text class="fig-text" x="130" y="293" text-anchor="middle">25</text>
  <text class="fig-text oneword-acc" x="150" y="282">= 0.12</text>
</svg>
```

```html figure=tables
<svg viewBox="0 0 300 164" role="img" aria-label="P(word given class) for a, very, close and game, before and after smoothing. Before: Sports 2/11, 1/11, 0/11, 2/11; Not Sports 1/9, 0/9, 1/9, 0/9. After, with T = 14: Sports 3/25, 2/25, 1/25, 3/25; Not Sports 2/23, 1/23, 2/23, 1/23. The three zero cells and the cells they become are boxed. Before smoothing both products are 0; after, both are above 0.">
  <style>.tables-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tables-acc { fill: var(--accent); }</style>
  <text class="fig-text" x="125" y="16" text-anchor="middle">before</text>
  <text class="fig-text" x="239" y="16" text-anchor="middle">after</text>
  <path class="fig-line" d="M78 22 H172 M192 22 H286"/>
  <text class="fig-note" x="100" y="38" text-anchor="middle">S</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">NS</text>
  <text class="fig-note" x="214" y="38" text-anchor="middle">S</text>
  <text class="fig-note" x="264" y="38" text-anchor="middle">NS</text>
  <text class="fig-note" x="8" y="38">word</text>
  <path class="fig-line" d="M8 44 H292"/>
  <text class="fig-note" x="8" y="62">a</text>
  <text class="fig-note" x="100" y="62" text-anchor="middle">2/11</text>
  <text class="fig-note" x="150" y="62" text-anchor="middle">1/9</text>
  <text class="fig-note" x="214" y="62" text-anchor="middle">3/25</text>
  <text class="fig-note" x="264" y="62" text-anchor="middle">2/23</text>
  <text class="fig-note" x="8" y="84">very</text>
  <text class="fig-note" x="100" y="84" text-anchor="middle">1/11</text>
  <rect class="tables-box" x="130" y="71" width="40" height="18" rx="3"/>
  <text class="fig-text" x="150" y="84" text-anchor="middle">0/9</text>
  <text class="fig-note" x="214" y="84" text-anchor="middle">2/25</text>
  <rect class="tables-box" x="244" y="71" width="40" height="18" rx="3"/>
  <text class="fig-text" x="264" y="84" text-anchor="middle">1/23</text>
  <text class="fig-note" x="8" y="106">close</text>
  <rect class="tables-box" x="80" y="93" width="40" height="18" rx="3"/>
  <text class="fig-text" x="100" y="106" text-anchor="middle">0/11</text>
  <text class="fig-note" x="150" y="106" text-anchor="middle">1/9</text>
  <rect class="tables-box" x="194" y="93" width="40" height="18" rx="3"/>
  <text class="fig-text" x="214" y="106" text-anchor="middle">1/25</text>
  <text class="fig-note" x="264" y="106" text-anchor="middle">2/23</text>
  <text class="fig-note" x="8" y="128">game</text>
  <text class="fig-note" x="100" y="128" text-anchor="middle">2/11</text>
  <rect class="tables-box" x="130" y="115" width="40" height="18" rx="3"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">0/9</text>
  <text class="fig-note" x="214" y="128" text-anchor="middle">3/25</text>
  <rect class="tables-box" x="244" y="115" width="40" height="18" rx="3"/>
  <text class="fig-text" x="264" y="128" text-anchor="middle">1/23</text>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-note" x="8" y="156">product</text>
  <text class="fig-text tables-acc" x="100" y="156" text-anchor="middle">0</text>
  <text class="fig-text tables-acc" x="150" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="156" text-anchor="middle">&gt; 0</text>
  <text class="fig-text" x="264" y="156" text-anchor="middle">&gt; 0</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 168" role="img" aria-label="Two pairs of bars. The numerators, in units of 10 to the power minus 5: Sports 2.76, Not Sports 0.572. Divided by their sum, the posteriors: Sports 0.83, Not Sports 0.17. Sports is longer in both.">
  <style>.bars-hi { fill: var(--accent); } .bars-lo { fill: var(--muted); } .bars-mark { fill: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">numerators × 10<tspan dy="-4">−5</tspan></text>
  <rect class="bars-mark" x="10.5" y="33.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="40">Sports</text>
  <rect class="bars-hi" x="100" y="28" width="152.1" height="16" data-value="2.7648" data-dim="w"/>
  <text class="fig-text" x="258.1" y="40">2.76</text>
  <path class="bars-mark" d="M14 57 L18.5 65 L9.5 65 Z"/>
  <text class="fig-note" x="26" y="64">Not Sports</text>
  <rect class="bars-lo" x="100" y="52" width="31.4" height="16" data-value="0.57175" data-dim="w"/>
  <text class="fig-text" x="137.4" y="64">0.572</text>
  <path class="fig-line" d="M100 22 V76"/>
  <text class="fig-text" x="8" y="100">posteriors</text>
  <rect class="bars-mark" x="10.5" y="117.5" width="7" height="7"/>
  <text class="fig-note" x="26" y="124">Sports</text>
  <rect class="bars-hi" x="100" y="112" width="140.9" height="16"/>
  <text class="fig-text" x="246.9" y="124">0.83</text>
  <path class="bars-mark" d="M14 141 L18.5 149 L9.5 149 Z"/>
  <text class="fig-note" x="26" y="148">Not Sports</text>
  <rect class="bars-lo" x="100" y="136" width="29.1" height="16"/>
  <text class="fig-text" x="135.1" y="148">0.17</text>
  <path class="fig-line" d="M100 106 V160"/>
</svg>
```

