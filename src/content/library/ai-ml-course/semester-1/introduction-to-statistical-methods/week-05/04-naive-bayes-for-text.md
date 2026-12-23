---
title: "Naive Bayes for text: is a sentence about sports?"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Sorting sentences into classes by counting words. Five tagged sentences, one new one, worked by hand with add-one smoothing. Which prior. Whether smoothing can change the answer. Why programs add logarithms."
---

One of the first jobs in machine learning is giving a piece of text one of a few labels. Email filters sort messages into [spam and ham](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). A news site sends each story to its section. Naive Bayes is a common first method for this kind of work: the [same classifier as before](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/), with the words as features. What is new here is that each text has several words, and zero counts are so common that [smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) is part of the formula from the start.

## Five sentences and one question

We have five training sentences, each already labelled Sports or Not Sports.

```figure
data
Five training sentences with their class, and a new sentence whose class is unknown.
```

The new sentence is "A very close game". The question: Sports or Not Sports?

A **document** is one piece of text to classify. Here, each sentence is a document. We treat a document as its words in order, where each word is a [term](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/):

$$
d = (t_1, t_2, \dots, t_k)
$$

$d$ is the document, $t_i$ is its $i$-th word, and $k$ is how many words it has. A repeated word is counted each time it appears.

Before reading on: what is $k$ for the new sentence, and what are its terms?

> **Answers.** $k = 4$. The terms are $t_1 =$ a, $t_2 =$ very, $t_3 =$ close, $t_4 =$ game. These are the words of the sentence being classified, not of the training sentences.

Words are taken in lower case, so "A" and "a" count as the same word.

A **bag of words** is which words the text holds and how often, with the order thrown away. "A very close game" and "game close very a" are the same bag. This is one row of a [document-term matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/): one row per document, one column per word, each cell a count. Choosing this representation for the text is the [feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/) step.

## Bayes' theorem for a document

We want to find the class $c$ that is most likely given the document $d$. [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/) gives us the tool, treating the class as the hypothesis and the document as the evidence:

$$
P(c \mid d) = \frac{P(d \mid c)\,P(c)}{P(d)}
$$

$P(c)$ is the [prior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), $P(d \mid c)$ the likelihood, and $P(d)$ the evidence. Since $P(d)$ is the same for every class, it can be dropped when we only need to compare classes. The sign [$\propto$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), "is proportional to", means the two sides differ only by a factor that is the same for every class.

We now assume that the words are [conditionally independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/) given the class: once the class is known, one word says nothing more about another. This lets us write one factor per word:

$$
\begin{aligned}
P(c \mid d) &\propto P(c) \\
&\quad \prod_{i=1}^{k} P(t_i \mid c)
\end{aligned}
$$

The $\prod$ sign means: multiply the factors for $i = 1$ to $k$. A word that occurs twice in the document gives two factors.

This assumption is [the "naive" part](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/). It is false for real text: "very" and "close" often come together, so even when the class is known, seeing one tells you something about the other. Even so, the class with the largest product is often still the right one, though the posterior itself may be far off.

## What to compute for the new sentence

We need two values: $P(\text{Sports} \mid d)$ and $P(\text{Not Sports} \mid d)$. The larger one gives the tag. From here on, $S$ means Sports and $\text{NS}$ means Not Sports. (In the two posts before this one, $S$ was spam.)

For Sports, the posterior is:

$$
\begin{aligned}
& P(S \mid d) \\
& = \frac{P(d \mid S)\,P(S)}{P(d)}
\end{aligned}
$$

By conditional independence, the likelihood splits into one factor per word:

$$
\begin{aligned}
& P(d \mid S) \\
& = P(\text{a} \mid S) \\
& \quad \times P(\text{very} \mid S) \\
& \quad \times P(\text{close} \mid S) \\
& \quad \times P(\text{game} \mid S)
\end{aligned}
$$

A question that comes up often: what is the denominator $P(d)$? Every sentence is Sports or Not Sports, never both, so by the [law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/):

$$
\begin{aligned}
& P(d) \\
& = P(d \mid S)\,P(S) \\
& \quad + P(d \mid \text{NS}) \\
& \qquad \times P(\text{NS})
\end{aligned}
$$

The first part is the Sports numerator and the second is the Not Sports numerator. Each posterior equals its own numerator divided by this sum. So [comparing the two numerators](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/) is enough to find the winner.

There is no trick to remember all this. Write what is asked, $P(S \mid d)$, reverse it with Bayes' theorem, and the denominator is the total probability of the document over the classes.

## The probability of one word in a class

The share of the words in the training documents of class $c$ that are the word $t_i$, with 1 added to each count (the [smoothed share](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/)):

$$
P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}
$$

$N_{ic}$ is how often the word $t_i$ occurs in all training documents of class $c$ together. It is not counted in the document being classified. $N_c$ is how many words those documents hold, with every repeat counted. $T$ is the **vocabulary size**: how many different words the whole training set holds, all classes together. The same $T$ is used for every class. The $+1$ is Laplace smoothing.

Why is the $+1$ always written in? Because zero counts are the normal case in text. A real vocabulary has thousands of words, each class uses only some of them, and a new document often holds a word that one of the classes never used.

In general additive smoothing, $\alpha$ is added above and $\alpha T$ below. $\alpha = 1$ is Laplace. Some books call the constant $k$, but that letter is already taken here by the number of words in the document.

## Counting the words of each class

Before reading on: how many words do the three Sports sentences hold in all?

```figure
count
Word counts for each class, showing how many times "a" appears and how many words each sentence has.
```

The three Sports sentences together hold $3 + 3 + 5 = 11$ words, with "a" appearing twice. The two Not Sports sentences hold $4 + 5 = 9$ words, with "a" appearing once.

For "a" in Sports: $N_{ic} = 2$, $N_c = 11$. An easy slip is to answer 4 for $N_c$, the length of the new sentence.

Without smoothing, each share is simply $\frac{N_{ic}}{N_c}$. For "a" in Sports that is $\frac{2}{11}$. Here are the four words of the new sentence:

| Word | Sports | Not Sports |
| --- | --- | --- |
| a | $\frac{2}{11}$ | $\frac{1}{9}$ |
| very | $\frac{1}{11}$ | $\frac{0}{9}$ |
| close | $\frac{0}{11}$ | $\frac{1}{9}$ |
| game | $\frac{2}{11}$ | $\frac{0}{9}$ |

There are three zeros. "close" never appears in a Sports sentence, so the entire Sports product is 0. "very" and "game" never appear in a Not Sports sentence, so the entire Not Sports product is 0.

Both numerators come out 0, and so does $P(d)$: no class can be chosen. In the [Lunch and Money message](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/), one zero gave a wrong answer. Here, zeros on both sides give no answer at all.

## Counting the vocabulary

$T$ counts each different word once, over all five sentences. Reading in order, number a word when it first appears.

```figure
vocab
Each word numbered the first time it appears, 1 to 14. Repeats are shown in grey.
```

The 14 words are: a, great, game, the, election, was, over, very, clean, match, but, forgettable, it, close. So $T = 14$.

A question that comes up: is a repeated word dropped from the vocabulary? No, it is counted once. It makes no difference which copy you count. The vocabulary is the list of words with duplicates removed, as in a dictionary.

In code, $T$ is the size of a `HashSet<String>` of every training word, or `COUNT(DISTINCT word)` over a table of training words. $N_c$ is `COUNT(word)` for one class.

Notice that $T$ uses all classes together: the Sports sentences alone have 8 different words, but the formula uses 14 for both classes.

All counts come from training data only. If a word in a new sentence appears in no training sentence, the usual practice is to leave it out of the product. If it were kept, it would have count 0 in every class, giving $\frac{1}{N_c + T}$: that is $\frac{1}{25}$ for Sports and $\frac{1}{23}$ for Not Sports. Nothing was learned about the word, yet it would favour the class with fewer training words.

## The smoothed numbers

Here is $P(\text{a} \mid S)$ worked step by step.

```figure
oneword
Computing P(a given Sports) in three steps: the formula with each symbol named, the counts substituted in, and the result.
```

$$
\frac{2 + 1}{11 + 14} = \frac{3}{25} = 0.12
$$

For "a" in Not Sports:

$$
\frac{1 + 1}{9 + 14} = \frac{2}{23}
$$

Why add something below when 1 is added above? Each of the 14 words gets 1 more, so the class's total grows by 14. For Sports the 14 smoothed counts add to $11 + 14 = 25$, and the shares still add to 1:

$$
\begin{aligned}
\sum_{\text{14 words}} \frac{N_{ic} + 1}{11 + 14}
&= \frac{11 + 14}{25} \\
&= 1
\end{aligned}
$$

Without the $+T$ in the denominator, the shares would add to more than 1. In an extreme case, a class whose training documents hold only the word "goal" would give it $\frac{N_c + 1}{N_c}$, more than 1. The [smoothed email table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) from the earlier post used this same formula with $T = 4$.

```figure
tables
The four words before and after smoothing, with the zeros and what they become boxed.
```

After smoothing, the four shares are:

| Word | S | NS |
| --- | --- | --- |
| a | $\frac{3}{25}$ | $\frac{2}{23}$ |
| very | $\frac{2}{25}$ | $\frac{1}{23}$ |
| close | $\frac{1}{25}$ | $\frac{2}{23}$ |
| game | $\frac{3}{25}$ | $\frac{1}{23}$ |

Both products are now above 0.

## The decision

The numerator for each class is the product of the four smoothed shares times the prior. The prior is the share of training sentences in the class: $\frac{3}{5}$ for Sports, $\frac{2}{5}$ for Not Sports.

$$
\begin{aligned}
S&: \tfrac{3}{25} \cdot \tfrac{2}{25}
  \cdot \tfrac{1}{25} \cdot \tfrac{3}{25}
  \cdot \tfrac{3}{5} \\
&\approx 2.76 \times 10^{-5} \\[4pt]
\text{NS}&: \tfrac{2}{23} \cdot \tfrac{1}{23}
  \cdot \tfrac{2}{23} \cdot \tfrac{1}{23}
  \cdot \tfrac{2}{5} \\
&\approx 0.572 \times 10^{-5}
\end{aligned}
$$

As decimals, those are about 0.0000276 (four zeros after the point) and about 0.00000572 (five zeros).

```figure
bars
The two numerators and the posteriors after dividing by their sum.
```

The posteriors are about 0.83 for Sports and 0.17 for Not Sports. "A very close game" is tagged Sports. Dividing by the sum $P(d)$ changes neither the order nor the decision.

The rule is the maximum a posteriori (MAP) rule from the [classifier post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/):

$$
\hat{c} = \arg\max_{c}\;
  P(c) \prod_{i=1}^{k} P(t_i \mid c)
$$

$\hat{c}$, "c hat", is the chosen class. $\arg\max_c$ gives the class that makes the expression largest, not the largest value itself. This is the same rule as $\hat{Y}$ in that post, with $c$ for the class.

A question that comes up: is this max an [activation function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)? No. It is a decision rule over the classes. An activation function is applied inside a neural network after a linear step.

The same two parts appear in every problem like this: Bayes' theorem to score each class, and the max to choose. This holds even when the features are not words, as with the [two species of animal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) described by colour, height, number of legs and smell: there, each class has one small table of shares per feature.

## Which prior

There are two ways to read $P(S)$. The first is the share of training sentences that are Sports: $\frac{3}{5}$. The second is the share of training words that are in Sports sentences: $\frac{11}{20}$. The usual choice is the share of training documents, the first one.

Both give Sports here. With the numerators in units of $10^{-5}$:

| $P(S)$ from | $S$ | $\text{NS}$ |
| --- | --- | --- |
| sentences | 2.76 | 0.572 |
| words | 2.53 | 0.643 |

In the [one-word emails](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/) of the classifier post, the two shares were equal. They can differ when documents have different lengths.

## Smoothing when no count is zero

If none of the document's words have a zero count, is the $+1$ needed, and the $+T$? They can be left out, but only both together: plain $\frac{N_{ic}}{N_c}$. Never one without the other.

In practice, text classifiers smooth every count. The table of shares is built once for the whole vocabulary, before any document arrives.

Can smoothing change the winner? Yes, it can. Every share is pulled toward $\frac{1}{T}$, and the smaller $N_c$ is beside $T$, the stronger the pull.

Here is an example. One test word $w$, equal priors, $T = 10$:

| | Class A | Class B |
| --- | --- | --- |
| words, $N_c$ | 2 | 100 |
| $w$ occurs | 1 | 49 |
| unsmoothed | 0.5 | 0.49 |
| smoothed | 0.167 | 0.455 |

Unsmoothed, $\frac{1}{2}$ against $\frac{49}{100}$: A wins. Smoothed, $\frac{1 + 1}{2 + 10} = \frac{2}{12}$ against $\frac{49 + 1}{100 + 10} = \frac{50}{110}$: B wins.

A's $\frac{1}{2}$ rests on only 2 words, so it moves far. B's $\frac{49}{100}$ rests on 100 words and barely moves. When every class has many more training words than $T$, shares move little and the winner usually stays, unless the scores were nearly equal.

In the sports example, smoothing is simply needed: without it, there is no decision at all.

## Very small numbers

Every factor is below 1, so the product shrinks fast. Five factors here already give a number around $10^{-5}$. The smallest positive `double` is about $4.9 \times 10^{-324}$. With factors around 0.1, a document of some 330 words falls below that limit, and with smaller factors it happens sooner. The product then comes out 0 for every class: **underflow**. No decision can be made, this time because of the computer's number format, not because of the counts.

The fix is to add logarithms instead of multiplying. Since $\log(ab) = \log a + \log b$ for positive $a$ and $b$, and $\log$ is an increasing function, the class with the largest product also has the largest sum. Smoothing makes every share positive, so every logarithm exists. The prior must be above 0 too.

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

Training is one pass over the sentences: it fills one `HashMap` of counts per class and the `HashSet` vocabulary.

For "a very close game", the score is about $-10.50$ for Sports (prior 0.6) and about $-12.07$ for Not Sports (prior 0.4). These are the natural logs of the two numerators. The larger score wins: $-10.50$, the one nearer to 0.

## Where Naive Bayes stands today

The places Naive Bayes is used are [listed in an earlier post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/). It is easy to build and works fairly well. Training is one pass of counting, classifying takes a few lookups and a sum, and each decision is explainable word by word.

So it is still chosen where a fast, cheap, transparent text classifier is enough, and as the baseline a larger model has to beat.

Its limit is that features beyond the words, such as the number of adjectives in a review, are hard to add.

A question that comes up: does Bayes matter now that AI agents run on large language models? Those models are far bigger and use the order of the words, but they are built on probabilities too: a probability for each possible next token (a word or piece of a word).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $d$ | "d", the document |
| $t_i$ | "t i", the document's $i$-th word |
| $k$ | number of words in the document |
| $c$ | "c", a class ($S$ Sports, $\text{NS}$ Not Sports) |
| $P(t_i \mid c)$ | "P of t i given c", share of the class's words that are this word |
| $N_{ic}$ | "N i c", times the word occurs in the class's training documents |
| $N_c$ | "N c", all words of the class's training documents, repeats counted |
| $T$ | "T", different words in the whole training set (vocabulary size) |
| $\propto$ | "is proportional to" |
| $\prod$ | "product over" |
| $\hat{c}$ | "c hat", the chosen class |
| $\arg\max_c$ | "arg max over c", the class with the largest score |

## What to remember

- Document = bag of words: which words and how often, not their order.
- $P(d)$ dropped, words assumed conditionally independent given the class:

$$
P(c \mid d) \propto P(c)
  \prod_i P(t_i \mid c)
$$

- Each word's share, with Laplace smoothing:

$$
P(t_i \mid c) = \frac{N_{ic} + 1}{N_c + T}
$$

$N_c$ counts repeats and is per class. $T$ counts without repeats and is over all classes. The $+T$ keeps the shares adding to 1.

- Unsmoothed: 0 in both classes, no decision. Smoothed: Sports $2.76 \times 10^{-5}$ against $0.572 \times 10^{-5}$, posterior about 0.83.
- Prior: usually the share of training documents in the class.
- Smoothing can change the winner, mostly when a class has few training words.
- Programs add logarithms, to avoid underflow.

## Test yourself

1. Is "a clean election" about Sports? Work out both smoothed numerators, with priors $\frac{3}{5}$ and $\frac{2}{5}$.

2. Find the error: "For Sports, $T$ is the number of different words in the Sports sentences, so $P(\text{a} \mid S) = \frac{2 + 1}{11 + 8}$."

3. Movie reviews, add-one smoothing, prior = share of documents, commas ignored. Positive: "I loved the movie", "A great movie, good movie", "Great acting, a good movie". Negative: "I hated the movie", "Poor acting". Is "I hated the poor acting" positive or negative?

4. From week 4: why can $P(d)$ be left out when choosing the class, and when is it needed?

5. A new sentence holds the word "stadium", which appears in no training sentence. What is done, and what goes wrong if it is scored with $\frac{1}{N_c + T}$ in each class?

6. Draw the unsmoothed table of the four words from memory, mark the zeros, and say why no class can be chosen.

> **Answers.**
>
> 1. Sports:
>
> $$
> \begin{aligned}
> &\tfrac{3}{25} \cdot \tfrac{3}{25}
>   \cdot \tfrac{1}{25} \cdot \tfrac{3}{5} \\
> &\approx 3.46 \times 10^{-4}
> \end{aligned}
> $$
>
> Not Sports:
>
> $$
> \begin{aligned}
> &\tfrac{2}{23} \cdot \tfrac{1}{23}
>   \cdot \tfrac{3}{23} \cdot \tfrac{2}{5} \\
> &\approx 1.97 \times 10^{-4}
> \end{aligned}
> $$
>
> Sports, posterior about 0.64, because "a" and "clean" are more frequent in the Sports sentences and the prior favours Sports. Five sentences are far too few to trust it.
>
> 2. $T$ is over the whole training set, 14 for both classes. The correct share is $\frac{2 + 1}{11 + 14} = \frac{3}{25}$.
>
> 3. Positive: 3 documents, $4 + 5 + 5 = 14$ words. Negative: 2 documents, $4 + 2 = 6$ words. Vocabulary (10 words): i, loved, the, movie, a, great, good, acting, hated, poor. Counts for i, hated, the, poor, acting in Positive: 1, 0, 1, 0, 1. In Negative: 1 each. Positive:
>
> $$
> \begin{aligned}
> &\frac{3}{5}
>   \cdot \frac{2 \cdot 1 \cdot 2 \cdot 1 \cdot 2}{24^5} \\
> &\approx 6.0 \times 10^{-7}
> \end{aligned}
> $$
>
> Negative:
>
> $$
> \begin{aligned}
> &\frac{2}{5}
>   \cdot \frac{2^5}{16^5} \\
> &\approx 1.2 \times 10^{-5}
> \end{aligned}
> $$
>
> Negative, posterior about 0.95.
>
> 4. $P(d)$ is the same positive number for every class, so dividing by it does not change which numerator is larger. It is needed for the posterior itself, such as the 0.83.
>
> 5. It is left out of the product. If kept, Sports would be multiplied by $\frac{1}{25}$ and Not Sports by $\frac{1}{23}$, favouring the class with fewer training words for no reason in the data.
>
> 6. Sports: $\frac{2}{11}, \frac{1}{11}, \frac{0}{11}, \frac{2}{11}$. Not Sports: $\frac{1}{9}, \frac{0}{9}, \frac{1}{9}, \frac{0}{9}$. "close" is 0 for Sports, "very" and "game" are 0 for Not Sports. Both products are 0, so no class can be chosen.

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
  <text class="fig-text" x="173" y="66" text-anchor="middle">N<tspan dy="3">ic</tspan><tspan dy="-3"> + 1</tspan></text>
  <path class="oneword-bar" d="M145.9 72 H200.1"/>
  <text class="fig-text" x="173" y="87" text-anchor="middle">N<tspan dy="3">c</tspan><tspan dy="-3"> + T</tspan></text>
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
