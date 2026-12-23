# Facts for "Is this review positive? Logistic regression on text"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. A short post: the shortest of its week.

## Links (full addresses, use each once or more)
- the update rule, how $\theta$ is found from labelled rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/
- the post before: what a coefficient means, sizes comparable only on one scale, penalties: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/
- sigmoid $g$, odds, log odds: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/
- predict class 1 when $h \ge 0.5$, same as $z \ge 0$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- token, term, corpus, document-term matrix (one column per word): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/
- feature scaling: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- feature extraction, construction, selection: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
- IID, a claim about rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid/
- multicollinearity: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/03-multiple-regression-and-encoding-in-python/
- same kind of task by Naive Bayes, every word a feature: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/

## What problem this solves
- logistic regression so far: every row already a list of numbers (CGPA, IQ). **structured data**: rows and columns
- a film review: a string. no columns. **unstructured data**
- **sentiment analysis**: deciding whether a text expresses a positive or a negative opinion
- so: turn each review into one row of numbers, then the usual model. one review = one **document** = one row
- training needs many reviews, each labelled 1 (positive) or 0 (negative) by a person
- whatever is done to the training text is done to every new text, same steps, same settings. otherwise a column means one thing in training and another at prediction

## Cleaning the text. Figure `clean`
- `clean`: one sentence, "The flick is NOT boring, I enjoyed it!", through six steps. dashed empty frames = tokens dropped. accent frames = tokens changed
- steps, each with its reason:
  1. remove special characters (#, *, &, punctuation): in ordinary text they mostly carry no meaning. keep them when they carry feeling, as in social media posts
  2. one case, all lower: so "Great" and "great" count as one word. loses a little: "US" and "us" become the same
  3. **tokenization**: split into tokens. "I live in India": 4 tokens
  4. drop **stop words**: very common words that say little about the topic (a, the, an, and, of). for sentiment keep "no" and "not", though many ready-made lists contain them: "not boring" without "not" is "boring"
  5. **lexical substitution**: different names for one thing become one word. common salt, NaCl, sodium chloride. in the figure flick becomes film
  6. **stemming** or **lemmatization**: forms of a word brought together (next section)
- in the figure 8 tokens become 4: film, not, bore, enjoy
- also used: **parts of speech** tags: each word marked as noun, verb, adjective. done on the whole sentence, before stop words go, since the neighbours help to decide the tag
- no fixed list, no fixed order. depends on the problem. these steps come from the field of information retrieval. enough here: know what each is for
- purpose of all of them: tokens from which features can be made

### A step can destroy a feature
- the six features below count "no", the pronouns I, me, you, and look for "!". steps 1 and 4 would remove "!", and the pronouns (stop words in most lists)
- so choose the features first, then only the cleaning that keeps them. or compute such features from the raw text
- for the review below: lower case and split into words, nothing dropped. "!" looked for in the raw text

## Stemming against lemmatization. Figure `roots`
- stemming: cuts endings off by rules, without a dictionary and without looking at the meaning. playing, played, playful all become play. result need not be a word: comput
- lemmatization: gives the **lemma**, the form under which a dictionary lists the word. needs a dictionary, and often the part of speech
- question to the reader before the figure: computer, computing, computed, computation: how many different tokens are left after each method?
- `roots`: stemming one token, comput. lemmatization three: computer, compute (from computing and computed, read as verbs), computation
- does stemming lose meaning? yes: a machine, an action and a process become one token. fast and simple, fewer tokens so fewer columns
- lemmatization keeps those apart. slower, more tokens
- which: stemming is often good enough when the texts are alike and well known. varied texts, or small differences in meaning that matter: lemmatization
- exact stems depend on the stemmer used
- if words are looked up in a list later, the list needs the same treatment: "bore" is not found in a list that holds "boring"

## Six features. Figure `count`
- the review, written for this post, 66 words. the figure prints it in full, so do not print it again. its text: I saw this film on a Sunday evening. The plot is predictable, there is no twist at the end, and the middle hour is dull. So why did it stay with me? The acting is excellent, the songs are lovely, and the scenes by the sea are a delight. The story follows two brothers who open a tea shop. See it before you read about it.
- `count`: the counted words marked in the review, and the six values below it. solid accent frame: positive. dashed frame: negative. thin frame: "no". underlined: pronouns

| Feature | Value |
| --- | --- |
| $x_1$: number of positive words | 3 |
| $x_2$: number of negative words | 2 |
| $x_3$: 1 if "no" is there, else 0 | 1 |
| $x_4$: number of 1st and 2nd person pronouns | 3 |
| $x_5$: 1 if "!" is there, else 0 | 0 |
| $x_6$: natural log of the number of words | 4.19 |

- $x_1$: excellent, lovely, delight. $x_2$: predictable, dull. $x_4$: I, me, you
- $x_3$ and $x_5$ are yes or no features, no counts
- with $x_0 = 1$ for the constant: $x = (1, 3, 2, 1, 3, 0, 4.19)$. the review is now a row
- very different from the document-term matrix: 6 columns made by thinking about the task, against one column per word. few columns, each easy to read. but only sees what someone thought of
- who says that "dull" is negative? a **lexicon**: list of words marked positive or negative, made by people who know the language and the subject, or built by rules from such lists. the model does not decide it
- weak point: a count does not see the neighbour. "not boring" adds one to the negative words

### Why a logarithm for the length?
- question to the reader first
- 66 beside 3, 2, 1, 3, 0. and real documents often have thousands of words
- $\ln 66 = 4.19$, $\ln 3000 = 8.01$. doubling the length adds only $\ln 2 = 0.69$
- with raw 66 and the same weight 0.7: length part $46.2$ in place of 2.93, $z = -2.1 + 46.2 = 44.1$, $h$ almost 1. take away all three positive words: $z = 36.6$, still "positive". length alone decides
- condition: 0.7 was learned with the logarithm. trained on raw counts, the weight could come out much smaller. but gradient descent goes slowly when one column is far larger than the rest (scaling link), and a penalty treats the columns unequally
- must every feature be a single digit? no. the sizes should be of a similar order, no exact match needed
- log works for counts above 0. an empty text has no $\ln 0$: handle it apart

## The prediction. Figure `bars`
- weights taken as given, learned earlier from many labelled reviews by gradient descent (link):

| Feature | weight, value | product |
| --- | --- | --- |
| constant | 0.1, 1 | 0.1 |
| positive words | 2.5, 3 | 7.5 |
| negative words | -5.0, 2 | -10 |
| "no" | -1.2, 1 | -1.2 |
| pronouns | 0.5, 3 | 1.5 |
| "!" | 2.0, 0 | 0 |
| log of length | 0.7, 4.19 | 2.933 |

$$
\begin{aligned}
z &= \theta^T x \\
&= 0.1 + 7.5 - 10 - 1.2 \\
&\quad + 1.5 + 0 + 2.933 \\
&= 0.833 \\
h &= \frac{1}{1 + e^{-0.833}} = 0.697
\end{aligned}
$$

- $h$ = probability of positive, 0.697. negative: $1 - h = 0.303$. positive is larger, $h \ge 0.5$, so: positive
- `bars`: the seven products laid end to end, ending at 0.833. then $h$ on a track from 0 to 1. outlined bars push right, filled push left. (the figure holds the products: weights and values are still needed in the table)
- signs make sense: positive words push up, negative words and "no" push down
- one negative word outweighs one positive word: 5.0 against 2.5. two positive words cancel one negative

### One word changes the answer
- question to the reader before the numbers: which one-word change moves $h$ most? length kept at 66

| Change | $z$ | $h$ |
| --- | --- | --- |
| none | 0.833 | 0.697 |
| one negative word fewer | 5.833 | 0.997 |
| one positive word fewer | -1.667 | 0.159 |
| one negative word more | -4.167 | 0.015 |
| an "!" added | 2.833 | 0.944 |

- negative words move it most per word: largest weight in size
- same table shows why cleaning must match: new review not put in lower case, "Excellent" not found in a lexicon of lower case words. $x_1 = 2$ in place of 3, $z = -1.667$, and a positive review is called negative

### A second review, worked
- "The jokes are tired, the plot is a mess and I left early!" 13 words. negative words: tired, mess. positive: none
- $x = (1, 0, 2, 0, 1, 1, \ln 13)$, $\ln 13 = 2.565$

$$
\begin{aligned}
z &= 0.1 + 0 - 10 - 0 \\
&\quad + 0.5 + 2 + 1.795 \\
&= -5.605 \\
h &= 0.0037
\end{aligned}
$$

- negative, almost certain. the "!" pushed up by 2 although the writer is angry: a feature carries one fixed direction for all reviews

## In code
- the whole path from text to probability. run on the review: features 1, 3, 2, 1, 3, 0, 4.19 and probability 0.697
- the word lists here hold only this review's words. a real lexicon has thousands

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
- make many candidates, train, then drop the ones that add little
- size of the coefficient as a guide: only when the features share one scale (post before). better check: the score on validation rows with and without the feature
- would everyone choose the same features? no. the same person may choose others tomorrow. condition: each must have something to do with the question, here the opinion in the text
- why only "!" and no "?"? a choice. a seventh feature $x_7$, 1 if "?" is there, is allowed. the review has one, so $x_7 = 1$. but it needs its own weight $\theta_7$: the model has to be trained again, the old seven weights cannot simply be kept
- when a problem gives no rules for the features: write down the assumption made, then go on

### Do not keep features that repeat each other
- weight, height and BMI: BMI is computed from the other two (weight in kg over height in m squared). do not keep all three
- date of birth and age: one gives the other. keep one
- "!" and "?": if one always came with the other, keep one
- in the text features: "no" inside the negative list as well as in $x_3$ would be counted twice
- reason: with near copies the data cannot say which one deserves the weight. weights become unreliable, hard to read. name: **multicollinearity** (link)
- other thing: IID. about rows, each drawn independently from the same distribution (link). features that do not repeat each other are no IID claim
- is it the same as linearly independent? weaker need and stricter wish: linear independence forbids only an exact linear copy, such as a price in rupees and the same price in paise. strong correlation, no exact copy, already makes weights unreliable. features need not be fully independent

## Against Naive Bayes (deeper, two lines)
- Naive Bayes for text (link): every word is a feature, probabilities found by counting, words taken as independent given the class
- here: a few features made by hand, weights learned together by gradient descent, no such independence assumed

## Slips to avoid
- cleaning new text differently from training text
- dropping "not" with the stop words
- raw word count in place of its logarithm
- forgetting $x_0 = 1$, so the constant 0.1 is lost
- $1 - h$ reported as the probability of positive
- calling repeated features a failure of IID

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $x_1, \dots, x_6$ | "x one" to "x six": the six features of one document |
| $x_0$ | "x nought": always 1, for the constant |
| $\theta_0, \dots, \theta_6$ | "theta nought" to "theta six": constant and weights |
| $z$ | "z": the weighted sum $\theta^T x$ |
| $h$ | "h": $g(z)$, probability that the review is positive |
| $\ln$ | "natural log" |

- the figures write x1 for $x_1$

## To remember
- text to tokens to features to one row. then ordinary logistic regression
- same steps for training text and new text
- stemming cuts, may leave no word. lemmatization gives the dictionary form, keeps more tokens
- lexicon made by people. the weights are learned
- log of the length keeps one large number from deciding alone
- no features that repeat each other

## Test yourself
1. "I live in India": tokens? which would a stop word list drop? -> four: I, live, in, India. most lists drop "i" and "in"
2. a review with 1 positive word, 1 negative, no "no", 2 pronouns, no "!", 20 words. $z$, $h$, class, same weights? -> $\ln 20 = 2.996$, times 0.7 = 2.097. $z = 0.1 + 2.5 - 5 + 1 + 2.097 = 0.697$, $h = 0.668$, positive
3. same review with a "no" in place of a neutral word? -> $z = -0.503$, $h = 0.377$, negative
4. playing, played, playful: tokens after stemming, after lemmatization (first two as verbs)? -> stemming: play for all three, one token. lemmas: play, play, playful, two tokens
5. features: price in rupees, price in dollars at one fixed rate, area. what is wrong, what is it called, and what is not the name? -> the two prices are exact copies on another scale: multicollinearity. keep one. not a failure of IID, which is about rows
6. from an earlier week: why not simply one column per word? -> possible, the document-term matrix. tens of thousands of columns, mostly zeros. many weights to learn from the reviews
7. draw from memory the path from the review to the answer -> text, tokens, six numbers, weighted sum $z$, sigmoid, compare with 0.5
