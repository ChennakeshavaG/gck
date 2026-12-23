---
title: "Is this review positive? Logistic regression on text"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Turning a film review into a row of numbers, then using logistic regression to decide whether it is positive or negative."
---

Logistic regression so far has worked on structured data: rows and columns of numbers, where each row is already a list of measurements like CGPA and IQ. A film review is nothing like that. It is a string, with no columns at all. This is **unstructured data**, and the question it raises is: how do you get from a sentence to a prediction?

**Sentiment analysis** is the task of deciding whether a text expresses a positive or a negative opinion. The plan is straightforward: turn each review into one row of numbers, then feed it to the same logistic regression model we already know. One review becomes one **document**, which becomes one row. Training needs many reviews, each labelled 1 (positive) or 0 (negative) by a person. The [sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) gives a probability, and [a threshold at 0.5](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) gives a class.

Whatever is done to the training text must be done to every new text: the same steps, the same settings. Otherwise a column means one thing in training and another at prediction.

The rest of this post walks through each step of that plan on a single review.

## Cleaning the text

Before a review can become numbers, the raw text has to be turned into a clean list of tokens. A [token](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) is a single unit of text, usually one word. The cleaning steps are not fixed and depend on the problem, but here are six common ones, each with its reason. They come from the field of information retrieval.

1. **Remove special characters** (hash marks, asterisks, ampersands, punctuation). In ordinary prose these mostly carry no meaning. Keep them when they carry feeling, as in social media posts where "!!!" and "#love" say something.

2. **One case, all lower.** This makes "Great" and "great" count as the same word. It loses a little: "US" (the country) and "us" (the pronoun) become the same token.

3. **Tokenization.** Split the text into tokens. The sentence "I live in India" gives four tokens.

4. **Drop stop words.** Very common words that say little about the topic (a, the, an, and, of) are removed. For sentiment analysis, keep "no" and "not", even though many ready-made stop word lists contain them. Without "not", the phrase "not boring" becomes just "boring", and the meaning flips.

5. **Lexical substitution.** Different names for the same thing become one word. Common salt, NaCl and sodium chloride all become a single token. In the figure below, "flick" becomes "film".

6. **Stemming** or **lemmatization.** Different forms of a word are brought together. The next section explains how.

```figure
clean
One sentence through six cleaning steps, from eight tokens down to four.
```

In the figure, the sentence "The flick is NOT boring, I enjoyed it!" passes through all six steps. Dashed empty frames mark tokens that were dropped; accent frames mark tokens that were changed. Eight tokens become four: film, not, bore, enjoy.

One more tool is often used in this stage: **parts-of-speech tags**, where each word is marked as a noun, verb, adjective, and so on. Tagging is done on the whole sentence, before stop words are removed, because the neighbouring words help decide each tag.

There is no fixed list of steps and no fixed order. It is enough to know what each step is for. The purpose of all of them is the same: to produce tokens from which features can be made.

### A cleaning step can destroy a feature

The six features we will build shortly look for the word "no", count the pronouns I, me and you, and look for "!". Steps 1 and 4 would remove "!" (a special character) and the pronouns (stop words in most lists).

So choose the features first, then apply only the cleaning that keeps them. Or compute such features from the raw text before cleaning. For the review worked below, the cleaning is just lower case and split into words, with nothing dropped. The exclamation mark is looked for in the raw text.

## Stemming against lemmatization

**Stemming** cuts endings off by rules, without a dictionary and without looking at the meaning. "Playing", "played" and "playful" all become "play". The result need not be a real word: "computer" becomes "comput". It is fast and simple, and it reduces the number of distinct tokens, which means fewer columns if each token becomes a feature.

**Lemmatization** gives the **lemma**, the form under which a dictionary lists the word. It needs a dictionary, and often the part of speech. It is slower, but it keeps meaningful distinctions apart.

Before looking at the figure: take the words "computer", "computing", "computed" and "computation". How many distinct tokens does each method leave?

```figure
roots
Stemming maps all four words to one token. Lemmatization gives three.
```

Stemming sends all four to one token, "comput". The machine, the action and the process collapse into a single stem. Lemmatization gives three tokens: "computer" stays as a noun, "computing" and "computed" (read as verbs) both become "compute", and "computation" stays as its own noun.

Does stemming lose meaning? Yes. But when the texts are alike and well known, that loss is often acceptable. For varied texts, or when small differences in meaning matter, lemmatization is the better choice. The exact stems depend on the stemmer used.

One practical note: if words are looked up in a list later (a list of positive words, for example), the list needs the same treatment. The stem "bore" will not be found in a list that holds "boring".

## Six features from one review

The [document-term matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) puts one column per word, which can mean tens of thousands of columns, mostly zeros, and many weights to learn. Here we take a different path, by [feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/): six columns, each chosen by thinking about what might tell a positive review from a negative one.

```figure
count
The review with its counted words marked, and the six feature values.
```

The review in the figure is 66 words long. The six features and their values are:

| Feature | Value |
| --- | --- |
| $x_1$: positive words | 3 |
| $x_2$: negative words | 2 |
| $x_3$: "no" present | 1 |
| $x_4$: pronouns | 3 |
| $x_5$: "!" present | 0 |
| $x_6$: ln of word count | 4.19 |

The positive words are "excellent", "lovely" and "delight" ($x_1 = 3$). The negative words are "predictable" and "dull" ($x_2 = 2$). The first and second person pronouns are "I", "me" and "you" ($x_4 = 3$). Features $x_3$ and $x_5$ are yes-or-no indicators, not counts.

Who says that "dull" is negative? A **lexicon**: a list of words marked positive or negative, made by people who know the language and the subject, or built by rules from such lists. The model does not decide the lexicon; it is given.

A weak point of counting: a count does not see the neighbour. The phrase "not boring" adds one to the negative words, even though the writer means the opposite.

With $x_0 = 1$ for the constant, the review is now a single row:

$$
x = (1,\; 3,\; 2,\; 1,\; 3,\; 0,\; 4.19)
$$

This is very different from a document-term matrix. Six columns, each easy to read, but each limited to what someone thought of.

### Why a logarithm for the length?

The raw word count is 66. Set it beside the other features: 3, 2, 1, 3, 0. And real documents often have thousands of words.

The natural logarithm compresses this:

$$
\begin{aligned}
\ln 66 &= 4.19 \\
\ln 3000 &= 8.01
\end{aligned}
$$

Doubling the length adds only $\ln 2 = 0.69$, so the feature stays in the same range as the others.

To see why this matters, suppose the weight on length is 0.7 (the value used in the worked example below). With a raw count of 66 and that weight, the length part of $z$ would be $0.7 \times 66 = 46.2$ instead of $0.7 \times 4.19 = 2.93$. The weighted sum becomes $z = {-2.1} + 46.2 = 44.1$, and $h$ is almost 1. Take away all three positive words: $z = 36.6$, still solidly "positive". The length alone decides.

A fair objection: the weight 0.7 was learned with the logarithm. Trained on raw counts, the weight could come out much smaller. But when one column is far larger than the rest, [gradient descent goes slowly](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), and a [penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/) treats the columns unequally.

Must every feature be a single digit? No. The sizes should be of a similar order; no exact match is needed.

One edge case: $\ln 0$ is undefined, so an empty text has to be handled apart.

## The prediction

The weights below were learned from many labelled reviews by [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/). We take them as given.

| Feature | Weight, value | Product |
| --- | --- | --- |
| constant | 0.1, 1 | 0.1 |
| positive | 2.5, 3 | 7.5 |
| negative | -5.0, 2 | -10 |
| "no" | -1.2, 1 | -1.2 |
| pronouns | 0.5, 3 | 1.5 |
| "!" | 2.0, 0 | 0 |
| ln length | 0.7, 4.19 | 2.933 |

The [weighted sum and sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/):

$$
\begin{aligned}
z &= \theta^T x \\
  &= 0.1 + 7.5 - 10 - 1.2 \\
  &\quad + 1.5 + 0 + 2.933 \\
  &= 0.833 \\
h &= \frac{1}{1 + e^{-0.833}} \\
  &= 0.697
\end{aligned}
$$

$h$ is the [probability that the review is positive](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/): 0.697. The probability of negative is $1 - h = 0.303$. Since $h \ge 0.5$, the prediction is positive.

```figure
bars
The seven products as bars ending at z, then h on a track from 0 to 1.
```

Outlined bars push the sum to the right, filled grey bars push it to the left. The signs make sense: positive words push $z$ up, negative words and "no" push it down. One negative word outweighs one positive word (weight 5.0 against 2.5), so two positive words are needed to cancel one negative.

### One word changes the answer

Which single-word change to the review would move $h$ the most? The length stays at 66 words.

| Change | $z$ | $h$ |
| --- | --- | --- |
| none | 0.833 | 0.697 |
| one fewer negative | 5.833 | 0.997 |
| one fewer positive | -1.667 | 0.159 |
| one more negative | -4.167 | 0.015 |
| an "!" added | 2.833 | 0.944 |

Negative words move $h$ the most per word because their weight is the largest in absolute value.

The same table shows why cleaning must match between training and prediction. Suppose this review had "Excellent" with a capital letter, and nobody put it in lower case. The word is not found in a lexicon of lower-case words. Then $x_1 = 2$ instead of 3, $z = -1.667$, and a positive review is called negative.

### A second review, worked

"The jokes are tired, the plot is a mess and I left early!" That is 13 words. Negative words: tired, mess. Positive words: none.

$$
x = (1,\; 0,\; 2,\; 0,\; 1,\; 1,\; \ln 13)
$$

$\ln 13 = 2.565$, and $0.7 \times 2.565 = 1.795$.

$$
\begin{aligned}
z &= 0.1 + 0 - 10 - 0 \\
  &\quad + 0.5 + 2 + 1.795 \\
  &= -5.605 \\
h &= 0.0037
\end{aligned}
$$

Negative, almost certain. Notice that the "!" pushed $z$ up by 2, even though the writer is angry. A feature carries one fixed direction for all reviews.

## In code

The whole path from text to probability. Run on the first review, it returns features $(1, 3, 2, 1, 3, 0, 4.19)$ and probability 0.697. The word lists here hold only this review's words; a real lexicon has thousands.

```python
import math, re

POSITIVE = {"excellent", "lovely", "delight"}
NEGATIVE = {"predictable", "dull"}
PRONOUNS = {"i", "me", "my", "we", "us", "our",
            "you", "your"}
THETA = [0.1, 2.5, -5.0, -1.2, 0.5, 2.0, 0.7]

def features(text):
    # one case, then split into words
    words = re.findall(r"[a-z]+", text.lower())
    return [
        1,  # x0, for the constant
        sum(w in POSITIVE for w in words),
        sum(w in NEGATIVE for w in words),
        int("no" in words),
        sum(w in PRONOUNS for w in words),
        int("!" in text),  # the raw text
        math.log(len(words)),
    ]

def p_positive(text):
    x = features(text)
    z = sum(t * v for t, v in zip(THETA, x))
    return 1 / (1 + math.exp(-z))
```

## Choosing features

Make many candidates, train the model, then drop the ones that add little. The [size of the coefficient](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/) can be a rough guide, but only when the features share one scale. A better check is the score on [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/) with and without the feature.

Would everyone choose the same features? No. The same person may choose differently tomorrow. The condition is that each feature must have something to do with the question, here the opinion in the text.

Why only "!" and no "?"? A choice. A seventh feature $x_7$, set to 1 when "?" is present, is perfectly allowed. The review contains a question mark, so $x_7 = 1$. But it needs its own weight $\theta_7$: the model has to be trained again. The old seven weights cannot simply be kept.

When a problem gives no rules for the features, write down the assumption made, then go on.

### Do not keep features that repeat each other

Weight, height and BMI: BMI is computed from the other two (weight in kg divided by the square of the height in metres). Do not keep all three.

Date of birth and age: one gives the other. Keep one.

"!" and "?": if one always came with the other, keep one.

In the text features: if "no" were counted inside the negative-words list as well as in $x_3$, it would be counted twice.

The reason: when two features are near-copies of each other, the data cannot say which one deserves the weight. The weights become unreliable and hard to read. The name for this is [multicollinearity](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/).

Is this the same as asking for linearly independent features? Not quite. Linear independence forbids only an exact linear copy, such as a price in rupees and the same price in paise. Strong correlation, with no exact linear relationship, already makes weights unreliable. Features need not be fully independent of each other.

A separate idea: [IID](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/), where each row is drawn independently from the same distribution. That is a claim about rows. Features that do not repeat each other are not an IID claim.

<details class="answers">
<summary>Deeper: how this differs from Naive Bayes</summary>

[Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/) takes every word as a feature, finds probabilities by counting, and assumes that words are independent of each other given the class. The approach here is different in two ways: the features are few and made by hand, and the weights are learned together by gradient descent with no such independence assumption.

</details>

## Slips to avoid

- Cleaning new text differently from training text.
- Dropping "not" with the stop words.
- Using a raw word count in place of its logarithm.
- Forgetting $x_0 = 1$, so the constant 0.1 is lost.
- Reporting $1 - h$ as the probability of positive.
- Calling repeated features a failure of IID.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_1, \dots, x_6$ | "x one" to "x six": the six features of one document |
| $x_0$ | "x nought": always 1, for the constant |
| $\theta_0, \dots, \theta_6$ | "theta nought" to "theta six": constant and weights |
| $z$ | "z": the weighted sum $\theta^T x$ |
| $h$ | "h": $g(z)$, probability that the review is positive |
| $\ln$ | "natural log" |

## What to remember

- The path is: text to tokens to features to one row, then ordinary logistic regression.
- The same cleaning steps apply to training text and new text.
- Stemming cuts endings by rules and may leave something that is not a word. Lemmatization gives the dictionary form and keeps more distinct tokens.
- The lexicon is made by people. The weights are learned by gradient descent.
- A logarithm of the length keeps one large number from deciding alone.
- Do not keep features that repeat each other.

## Test yourself

1. "I live in India": how many tokens, and which would a typical stop-word list drop?

2. A review has 1 positive word, 1 negative, no "no", 2 pronouns, no "!", and 20 words. With the same weights, what are $z$, $h$ and the predicted class?

3. The same review, but one neutral word is replaced by "no". What changes?

4. "Playing", "played", "playful": how many distinct tokens after stemming? After lemmatization, reading the first two as verbs?

5. You have three features: price in rupees, price in dollars at a fixed exchange rate, and area. What is wrong, what is the name for it, and what is it not called?

6. Why not simply put one column per word, as in the document-term matrix?

7. Draw from memory the full path from a review to the final answer.

> **Answers.**
>
> 1. Four tokens: I, live, in, India. Most stop-word lists drop "i" and "in".
>
> 2. $\ln 20 = 2.996$, times $0.7 = 2.097$. The products are 0.1, 2.5, -5, 0, 1, 0 and 2.097, so $z = 0.697$ and $h = 0.668$. Positive.
>
> 3. $z = 0.697 - 1.2 = -0.503$. $h = 0.377$. Negative.
>
> 4. Stemming: all three become "play", one token. Lemmatization: "playing" and "played" become "play", "playful" stays "playful", two tokens.
>
> 5. The two prices are exact copies of each other on different scales: multicollinearity. Keep one. This is not a failure of IID, which is about rows.
>
> 6. It is possible, but it gives tens of thousands of columns, mostly zeros, with many weights to learn from the available reviews.
>
> 7. Text, then tokens, then six numbers, then the weighted sum $z$, then the sigmoid, then compare with 0.5.

## Figures

```html figure=clean
<svg viewBox="0 0 300 340" role="img" aria-label="One sentence through six steps. The flick is NOT boring, I enjoyed it! loses its comma and exclamation mark, becomes lower case, and is split into eight tokens. The, is, i and it are dropped. Flick becomes film. Boring becomes bore and enjoyed becomes enjoy. Four tokens are left: film, not, bore, enjoy.">
  <style>.clean-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .clean-bar { fill: var(--accent); } .clean-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .clean-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .clean-pt { fill: var(--muted); } .clean-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8.0" y="16.0">the text</text>
  <text class="fig-text" x="8.0" y="34.0">The flick is NOT boring, I enjoyed it!</text>
  <text class="fig-note" x="8.0" y="62.0">1 special characters out</text>
  <text class="fig-text" x="8.0" y="80.0">The flick is NOT boring I enjoyed it</text>
  <text class="fig-note" x="8.0" y="108.0">2 one case</text>
  <text class="fig-text" x="8.0" y="126.0">the flick is not boring i enjoyed it</text>
  <text class="fig-note" x="8.0" y="154.0">3 split into tokens</text>
  <rect class="clean-soft" x="8.0" y="161.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="21.9" y="174.5" text-anchor="middle">the</text>
  <rect class="clean-soft" x="38.8" y="161.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="174.5" text-anchor="middle">flick</text>
  <rect class="clean-soft" x="82.8" y="161.0" width="21.2" height="19.0"/>
  <text class="fig-text" x="93.4" y="174.5" text-anchor="middle">is</text>
  <rect class="clean-soft" x="107.0" y="161.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="174.5" text-anchor="middle">not</text>
  <rect class="clean-soft" x="137.8" y="161.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="174.5" text-anchor="middle">boring</text>
  <rect class="clean-soft" x="188.4" y="161.0" width="14.6" height="19.0"/>
  <text class="fig-text" x="195.7" y="174.5" text-anchor="middle">i</text>
  <rect class="clean-soft" x="206.0" y="161.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="174.5" text-anchor="middle">enjoyed</text>
  <rect class="clean-soft" x="263.2" y="161.0" width="21.2" height="19.0"/>
  <text class="fig-text" x="273.8" y="174.5" text-anchor="middle">it</text>
  <text class="fig-note" x="8.0" y="204.0">4 stop words out</text>
  <rect class="clean-old" x="8.0" y="211.0" width="27.8" height="19.0"/>
  <rect class="clean-soft" x="38.8" y="211.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="224.5" text-anchor="middle">flick</text>
  <rect class="clean-old" x="82.8" y="211.0" width="21.2" height="19.0"/>
  <rect class="clean-soft" x="107.0" y="211.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="224.5" text-anchor="middle">not</text>
  <rect class="clean-soft" x="137.8" y="211.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="224.5" text-anchor="middle">boring</text>
  <rect class="clean-old" x="188.4" y="211.0" width="14.6" height="19.0"/>
  <rect class="clean-soft" x="206.0" y="211.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="224.5" text-anchor="middle">enjoyed</text>
  <rect class="clean-old" x="263.2" y="211.0" width="21.2" height="19.0"/>
  <text class="fig-note" x="8.0" y="254.0">5 one word for one thing</text>
  <rect class="clean-old" x="8.0" y="261.0" width="27.8" height="19.0"/>
  <rect class="clean-hot" x="38.8" y="261.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="274.5" text-anchor="middle">film</text>
  <rect class="clean-old" x="82.8" y="261.0" width="21.2" height="19.0"/>
  <rect class="clean-soft" x="107.0" y="261.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="274.5" text-anchor="middle">not</text>
  <rect class="clean-soft" x="137.8" y="261.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="274.5" text-anchor="middle">boring</text>
  <rect class="clean-old" x="188.4" y="261.0" width="14.6" height="19.0"/>
  <rect class="clean-soft" x="206.0" y="261.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="274.5" text-anchor="middle">enjoyed</text>
  <rect class="clean-old" x="263.2" y="261.0" width="21.2" height="19.0"/>
  <text class="fig-note" x="8.0" y="304.0">6 cut to the stem</text>
  <rect class="clean-old" x="8.0" y="311.0" width="27.8" height="19.0"/>
  <rect class="clean-soft" x="38.8" y="311.0" width="41.0" height="19.0"/>
  <text class="fig-text" x="59.3" y="324.5" text-anchor="middle">film</text>
  <rect class="clean-old" x="82.8" y="311.0" width="21.2" height="19.0"/>
  <rect class="clean-soft" x="107.0" y="311.0" width="27.8" height="19.0"/>
  <text class="fig-text" x="120.9" y="324.5" text-anchor="middle">not</text>
  <rect class="clean-hot" x="137.8" y="311.0" width="47.6" height="19.0"/>
  <text class="fig-text" x="161.6" y="324.5" text-anchor="middle">bore</text>
  <rect class="clean-old" x="188.4" y="311.0" width="14.6" height="19.0"/>
  <rect class="clean-hot" x="206.0" y="311.0" width="54.2" height="19.0"/>
  <text class="fig-text" x="233.1" y="324.5" text-anchor="middle">enjoy</text>
  <rect class="clean-old" x="263.2" y="311.0" width="21.2" height="19.0"/>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 332" role="img" aria-label="A film review of 66 words with the counted words marked, above the six features. Excellent, lovely and delight are positive: x1 is 3. Predictable and dull are negative: x2 is 2. The word no is there: x3 is 1. I, me and you: x4 is 3. No exclamation mark: x5 is 0. The natural log of 66 words: x6 is 4.19.">
  <style>.count-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .count-bar { fill: var(--accent); } .count-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .count-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .count-pt { fill: var(--muted); } .count-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="count-soft" d="M8.0 22.5 H14.6"/>
  <text class="fig-note" x="8.0" y="18.0"><tspan class="fig-text">I</tspan> saw this film on a Sunday evening. The</text>
  <rect class="count-soft" x="203.5" y="27.0" width="17.2" height="15.0"/>
  <rect class="count-old" x="58.3" y="27.0" width="76.6" height="15.0"/>
  <text class="fig-note" x="8.0" y="38.0">plot is <tspan class="fig-text">predictable</tspan>, there is <tspan class="fig-text">no</tspan> twist at</text>
  <rect class="count-old" x="216.7" y="47.0" width="30.4" height="15.0"/>
  <text class="fig-note" x="8.0" y="58.0">the end, and the middle hour is <tspan class="fig-text">dull</tspan>. So</text>
  <path class="count-soft" d="M146.6 82.5 H159.8"/>
  <text class="fig-note" x="8.0" y="78.0">why did it stay with <tspan class="fig-text">me</tspan>? The acting is</text>
  <rect class="count-hot" x="170.5" y="87.0" width="43.6" height="15.0"/>
  <rect class="count-hot" x="5.5" y="87.0" width="63.4" height="15.0"/>
  <text class="fig-note" x="8.0" y="98.0"><tspan class="fig-text">excellent</tspan>, the songs are <tspan class="fig-text">lovely</tspan>, and the</text>
  <rect class="count-hot" x="163.9" y="107.0" width="50.2" height="15.0"/>
  <text class="fig-note" x="8.0" y="118.0">scenes by the sea are a <tspan class="fig-text">delight</tspan>. The story</text>
  <text class="fig-note" x="8.0" y="138.0">follows two brothers who open a tea shop.</text>
  <path class="count-soft" d="M100.4 162.5 H120.2"/>
  <text class="fig-note" x="8.0" y="158.0">See it before <tspan class="fig-text">you</tspan> read about it.</text>
  <rect class="count-hot" x="11.5" y="187.0" width="27.2" height="15.0"/>
  <text class="fig-text" x="18.0" y="198.0">x1</text>
  <text class="fig-note" x="56.0" y="198.0">positive words</text>
  <text class="fig-text" x="284.0" y="198.0" text-anchor="end">3</text>
  <path class="fig-line" d="M8 206 H292"/>
  <rect class="count-old" x="11.5" y="211.0" width="27.2" height="15.0"/>
  <text class="fig-text" x="18.0" y="222.0">x2</text>
  <text class="fig-note" x="56.0" y="222.0">negative words</text>
  <text class="fig-text" x="284.0" y="222.0" text-anchor="end">2</text>
  <path class="fig-line" d="M8 230 H292"/>
  <rect class="count-soft" x="11.5" y="235.0" width="27.2" height="15.0"/>
  <text class="fig-text" x="18.0" y="246.0">x3</text>
  <text class="fig-note" x="56.0" y="246.0">&quot;no&quot; is there</text>
  <text class="fig-text" x="284.0" y="246.0" text-anchor="end">1</text>
  <path class="fig-line" d="M8 254 H292"/>
  <path class="count-soft" d="M18.0 274.5 H31.2"/>
  <text class="fig-text" x="18.0" y="270.0">x4</text>
  <text class="fig-note" x="56.0" y="270.0">I, me, you</text>
  <text class="fig-text" x="284.0" y="270.0" text-anchor="end">3</text>
  <path class="fig-line" d="M8 278 H292"/>
  <text class="fig-text" x="18.0" y="294.0">x5</text>
  <text class="fig-note" x="56.0" y="294.0">&quot;!&quot; is there</text>
  <text class="fig-text" x="284.0" y="294.0" text-anchor="end">0</text>
  <path class="fig-line" d="M8 302 H292"/>
  <text class="fig-text" x="18.0" y="318.0">x6</text>
  <text class="fig-note" x="56.0" y="318.0">ln of 66 words</text>
  <text class="fig-text" x="284.0" y="318.0" text-anchor="end">4.19</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 348" role="img" aria-label="Seven bars laid end to end: constant 0.1, three positive words 7.5, two negative words -10, the word no -1.2, three pronouns 1.5, no exclamation mark 0, log of the length 2.93. They end at z = 0.833. Below, h is 0.697 on a track from 0 to 1, on the positive side of 0.5.">
  <style>.bars-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .bars-bar { fill: var(--accent); } .bars-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .bars-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .bars-pt { fill: var(--muted); } .bars-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="bars-old" d="M153 22 V260"/>
  <text class="fig-note" x="153.0" y="16.0" text-anchor="middle">0</text>
  <text class="fig-note" x="8.0" y="41.0">constant</text>
  <rect class="bars-ring" x="153.0" y="28.0" width="1.2" height="18.0"/>
  <text class="fig-note" x="292.0" y="41.0" text-anchor="end">0.1</text>
  <path class="bars-soft" d="M154.2 46 V58"/>
  <text class="fig-note" x="8.0" y="71.0">3 positive</text>
  <rect class="bars-ring" x="154.2" y="58.0" width="90.0" height="18.0" data-value="7.500" data-dim="w"/>
  <text class="fig-note" x="292.0" y="71.0" text-anchor="end">7.5</text>
  <path class="bars-soft" d="M244.2 76 V88"/>
  <text class="fig-note" x="8.0" y="101.0">2 negative</text>
  <rect class="bars-pt" x="124.2" y="88.0" width="120.0" height="18.0" data-value="10.000" data-dim="w"/>
  <text class="fig-note" x="292.0" y="101.0" text-anchor="end">-10</text>
  <path class="bars-soft" d="M124.2 106 V118"/>
  <text class="fig-note" x="8.0" y="131.0">has &quot;no&quot;</text>
  <rect class="bars-pt" x="109.8" y="118.0" width="14.4" height="18.0"/>
  <text class="fig-note" x="292.0" y="131.0" text-anchor="end">-1.2</text>
  <path class="bars-soft" d="M109.8 136 V148"/>
  <text class="fig-note" x="8.0" y="161.0">3 pronouns</text>
  <rect class="bars-ring" x="109.8" y="148.0" width="18.0" height="18.0"/>
  <text class="fig-note" x="292.0" y="161.0" text-anchor="end">1.5</text>
  <path class="bars-soft" d="M127.8 166 V178"/>
  <text class="fig-note" x="8.0" y="191.0">no &quot;!&quot;</text>
  <text class="fig-note" x="292.0" y="191.0" text-anchor="end">0</text>
  <path class="bars-soft" d="M127.8 178 V208"/>
  <text class="fig-note" x="8.0" y="221.0">ln of 66</text>
  <rect class="bars-ring" x="127.8" y="208.0" width="35.2" height="18.0"/>
  <text class="fig-note" x="292.0" y="221.0" text-anchor="end">2.93</text>
  <path class="bars-soft" d="M163.0 226 V238"/>
  <text class="fig-text" x="8.0" y="251.0">sum z</text>
  <rect class="bars-bar" x="153.0" y="238.0" width="10.0" height="18.0"/>
  <text class="fig-text" x="292.0" y="251.0" text-anchor="end">0.833</text>
  <path class="bars-soft" d="M84 300 H280"/>
  <path class="bars-soft" d="M84 295 V305"/>
  <text class="fig-note" x="84.0" y="320.0" text-anchor="middle">0</text>
  <path class="bars-soft" d="M182.0 295 V305"/>
  <text class="fig-note" x="182.0" y="320.0" text-anchor="middle">0.5</text>
  <path class="bars-soft" d="M280 295 V305"/>
  <text class="fig-note" x="280.0" y="320.0" text-anchor="middle">1</text>
  <text class="fig-text" x="8.0" y="304.0">h</text>
  <circle class="bars-bar" cx="220.6" cy="300" r="5"/>
  <text class="fig-text" x="220.6" y="289.0" text-anchor="middle">0.697</text>
  <text class="fig-note" x="133.0" y="338.0" text-anchor="middle">negative</text>
  <text class="fig-note" x="231.0" y="338.0" text-anchor="middle">positive</text>
</svg>
```

```html figure=roots
<svg viewBox="0 0 300 290" role="img" aria-label="Four words on the left: computer, computing, computed, computation. Stemming sends all four to one token, comput. Lemmatization gives three: computer stays, computing and computed become compute, computation stays.">
  <style>.roots-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .roots-bar { fill: var(--accent); } .roots-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .roots-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .roots-pt { fill: var(--muted); } .roots-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <defs><marker id="roots-tip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <text class="fig-text" x="8.0" y="20.0">stemming: one token</text>
  <text class="fig-note" x="8.0" y="50.0">computer</text>
  <text class="fig-note" x="8.0" y="76.0">computing</text>
  <text class="fig-note" x="8.0" y="102.0">computed</text>
  <text class="fig-note" x="8.0" y="128.0">computation</text>
  <rect id="roots-8-0-box" class="roots-hot" x="190" y="74.0" width="55.6" height="22"/>
  <text class="fig-text" x="198.0" y="89.0">comput</text>
  <path class="fig-line" d="M90 46 L190 81.6" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <path class="fig-line" d="M90 72 L190 83.9" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <path class="fig-line" d="M90 98 L190 86.1" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <path class="fig-line" d="M90 124 L190 88.4" marker-end="url(#roots-tip)" data-to="roots-8-0-box"/>
  <text class="fig-text" x="8.0" y="170.0">lemmatization: three tokens</text>
  <text class="fig-note" x="8.0" y="200.0">computer</text>
  <text class="fig-note" x="8.0" y="226.0">computing</text>
  <text class="fig-note" x="8.0" y="252.0">computed</text>
  <text class="fig-note" x="8.0" y="278.0">computation</text>
  <rect id="roots-158-0-box" class="roots-hot" x="190" y="185.0" width="68.8" height="22"/>
  <text class="fig-text" x="198.0" y="200.0">computer</text>
  <rect id="roots-158-1-box" class="roots-hot" x="190" y="224.0" width="62.2" height="22"/>
  <text class="fig-text" x="198.0" y="239.0">compute</text>
  <rect id="roots-158-2-box" class="roots-hot" x="190" y="263.0" width="88.6" height="22"/>
  <text class="fig-text" x="198.0" y="278.0">computation</text>
  <path class="fig-line" d="M90 196 L190 196.0" marker-end="url(#roots-tip)" data-to="roots-158-0-box"/>
  <path class="fig-line" d="M90 222 L190 232.7" marker-end="url(#roots-tip)" data-to="roots-158-1-box"/>
  <path class="fig-line" d="M90 248 L190 237.3" marker-end="url(#roots-tip)" data-to="roots-158-1-box"/>
  <path class="fig-line" d="M90 274 L190 274.0" marker-end="url(#roots-tip)" data-to="roots-158-2-box"/>
</svg>
```
