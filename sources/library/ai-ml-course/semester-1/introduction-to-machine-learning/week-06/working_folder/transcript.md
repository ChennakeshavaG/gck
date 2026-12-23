# Transcript: Machine Learning, week 6 (lecturer B)

Lecture held 2026-12-05 (the date and clock on the shared screen; recording from 10:30 in the morning), 00:01:45 to 02:19:11. It continues the classification deck where week 5 stopped (the cross entropy cost). Made readable from `../transcript.vtt` in the four parts of `transcript-parts/`, with the recording (`../video.mp4`) used to see which slide was on screen and what was written on it. Marks: `[Q]` / `[A]` a student question and its answer, `[Instructor asks]` / `[Class]` a question put to the class, `[heard: ...]` a corrected mis-hearing, `[unclear: ...]` a best guess, `[check: ...]` a number or statement checked and found wrong or loose. People are not named.

"C slide N" is the classification deck, numbered as in `../../week-05/slides.pdf` (80 pages), which is how `../../week-05/working_folder/slides.md` types it out. The lecturer teaches from a later copy, `../../week-05/slides-revised.pdf` (76 pages, saved just after this lecture, so it carries this lecture's ink). To go from C slide N to a page of the revised file: 1 to 34 are the same; C slide 35 is page 40; C slides 36 to 40 are pages 35 to 39; 41 to 68 are the same; C slides 69 to 71 are gone; C slides 72 to 78 are pages 69 to 75; C slide 79 is gone; C slide 80 is page 76. "R slide N" is the regression deck (`../../week-03/working_folder/slides.md`).

---

## Part 1 of 4 (00:01:45 to 00:41:44)

The part opens with a recap of week 5: penalties, generative and discriminative models, why the sigmoid is needed, the log odds, the training steps and the cross entropy cost (C slides 15 to 34). The instructor then finishes logistic regression: the derivative of the sigmoid (C slide 38) and the gradient descent update, side by side with linear regression (C slide 35). The first application follows: sentiment analysis of a film review (C slides 42 to 44), with a list of text pre-processing steps written on a blank slide, feature extraction, and a full worked prediction. Audio and pen trouble is left out (00:01:45, and 00:14:50 to 00:17:17).

### Recap: from regression penalties to classification (C slides 6, 15, 17)

[00:02:09] Logistics: the mid-sem exam is almost here, with [unclear: "two" more lectures; the captions read "do more lectures"] to go before it.

[Instructor asks] [00:02:14] What was the last topic of the last class? [Class] [00:02:47] A student says the penalties of regression.

[00:02:50] The instructor agrees: the course started with linear regression, then applied penalties. The L2 norm penalty is ridge regression, the L1 norm penalty is lasso, and both together are elastic net. That is linear regression [heard: linear integration]. After that a new topic began, logistic regression, and she recaps it.

[00:02:50] The topic is linear models for classification, with two kinds of model: generative and discriminative. The objective is no longer regression. Instead of predicting a continuous variable, the model predicts a class label, yes or no, a binary class. That is why logistic regression is used; with more than two classes it does not suit well, because it is a binary classifier. (C slides 75 to 77 show how it is extended to more classes with one-vs-all and one-vs-one.)

[00:03:50] Generative models learn the space using probability distributions. When a new data point arrives, the model knows which class it would belong to from the posterior probability. They are called generative because, knowing the likelihood of the data and the prior probability of the class, one can generate more data.

[00:03:50] Discriminative models also need something like the posterior probability, but to get the decision boundary. The objective is to find the optimal decision boundary, where being above it or below it tells the class (C slide 15).

[00:04:53] In both cases the model estimates \(h_\theta(x)\), sees the probability of belonging to a class, and applies a threshold; the threshold decides the class. It can be a probability of 0.5, the default value, or it can be put on the linear equation: if \(\theta_0 + \sum_i \theta_i x_i\) is greater than 0 the point goes to the positive class, if less than 0 to the negative class. [on screen, ink on C slide 15: "\(h_\theta(x)\)", "0.5", "> 0 → +ve, < 0 → -ve".]

### Recap: why linear regression cannot be used as it is (C slides 17, 20, 21)

[Instructor asks] [00:05:55] Logistic regression also has an \(h_\theta(x)\). Can the linear regression \(h_\theta(x)\) be used as it is, checking whether its value is positive or negative and calling that class 1 or class 0? [Class] [00:06:39] A student says no.

[00:06:41] Correct. A measure like \(h_\theta(x)\) is wanted, but not that one directly. Linear regression always looks for a fit line: when data is spread out, the best fit line is the one that makes the cost \(J(\theta)\) as small as possible. Here the line wanted is a boundary, a decision boundary, not a fit line, so the estimation of the line changes slightly. [on screen, ink on C slide 17: \(h_\theta(x)\) "(like)", "+ve class 1, -ve class 0", and scattered dots with a line fitted through them.]

[00:06:41] Also, if the data has outliers, linear regression fails to predict the class correctly. What is expected is the green line (logistic regression); linear regression gives the purple line, which bends to fit most of the data points (C slide 21).

### Recap: the sigmoid (C slide 22)

[00:07:42] What is wanted is a probability, and probabilities always lie between 0 and 1, while \(h_\theta(x)\) of linear regression runs from minus infinity to infinity. So the function is transformed: the sigmoid function is applied on top of \(h_\theta(x)\), and that solves the problem. [on screen, ink: \(h_\theta(x) = \theta^T x \rightarrow P = \frac{1}{1 + e^{-z}} = \frac{1}{1 + e^{-\theta^T x}}\).]

[00:08:47] Nothing else changes: it is linear regression with the sigmoid applied on top of it.

### Recap: predicting the positive class, and the log odds (C slide 24)

[00:08:47] With two classes it is enough to predict one of them, and most of the time that is the positive class. Predicting the positive class in logistic regression comes down to the log odds ratio, which equals the linear regression expression. Odds are about one event against another. Take \(p\), here the sigmoid function, and take its log odds:

\[ \log \frac{p}{1-p} = \theta_0 + \sum_{i=1}^{n} \theta_i x_i \]

[00:09:50] So we return to the place where we started, linear regression, which shows the sigmoid is the right thing to use.

### Recap: the training steps and the cost (C slides 30 to 33)

[00:09:50] The steps of linear regression: initialise the parameters (they are also called weights or regression coefficients, and written as thetas, betas or w's); set the tuning parameters; predict the value; compute the MSE. [on screen, new ink on C slide 30: "weights, reg. coeff., parameters".] This one place, the cost function, is where linear and logistic regression differ. For continuous values a direct subtraction was enough; now it is not.

[00:10:54] So the cost is defined differently for logistic regression: cross entropy. The remaining steps are the same. Make \(J(\theta)\) as small as possible, take its gradient descent, apply regularisation if there is overfitting, and tune the thetas: \(\theta_j\) becomes \(\theta_j\) minus the slope term. Only the fourth step is redefined, because the MSE [heard: MSS] is not sufficient.

[00:10:54] The cost when the actual value is 1 (C slide 31): if it is predicted as 1 the cost must be low, if it is predicted as 0 the cost must be high.

[00:11:55] Plotted, this is a log curve, so the cost for \(y = 1\) is \(-\log h_\theta(x)\). Two reasons are given for the negative sign. The fifth step is gradient descent, and taking the derivative gives a minus term that the sign cancels. And the log of values from 0 to 1 is always negative, so the sign corrects that too. [check: the second reason is the real one. The cost has to be a positive number, and the log of a number between 0 and 1 is negative.]

[00:11:55] When the actual class is 0 (C slide 32) it is the same curve seen from the other side: predicted 0, cost low; predicted 1, cost high. This is also a log curve, \(-\log(1 - h_\theta(x))\).

[00:12:57] There are two cost functions, one for each class, and the overall cost is their sum (C slide 33). That sum is the cross entropy. The error function is now defined.

### Gradient descent for logistic regression (C slides 34 and 35)

[00:12:57] Once the error function is known, the rest is what the class already knows: gradient descent, theta minus alpha times the slope, where the slope is \(\frac{\partial J(\theta)}{\partial \theta}\) (C slide 34; ink: "slope" over the derivative).

[00:14:00] The equation stays the same. Only \(h_\theta(x)\) changes: in linear regression it is \(h_\theta(x) = \theta^T x\) (ink), and in logistic regression, [00:17:17] \(h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}\). This is the only difference.

The boxed slope on C slide 34 is

\[ \frac{\partial}{\partial \theta_j} J(\theta) = \frac{1}{m} \sum_{i=1}^{m} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)} \]

### The derivative of the sigmoid (C slide 38)

[00:17:17] The instructor solves the derivative quickly, on the slide that has it worked out. [Instructor asks] What is this symbol called? [Class] [00:18:12] "Sigmoidal"; another student says sigma. [00:18:14] Sigma, because this is the sigmoid function. With \(x\) standing for \(\theta^T x\), \(\sigma(x) = \frac{1}{1 + e^{-x}}\). [on screen, ink: "\(\because x = \theta^T x\)", the numerator labelled \(f(x)\) and the denominator \(g(x)\).]

[00:18:14] The sigmoid is a fraction \(f(x) / g(x)\), so the quotient rule applies:

\[ \frac{f'(x)\, g(x) - g'(x)\, f(x)}{g(x)^2} \]

[00:18:57] Here \(f(x) = 1\), whose derivative is 0, so the first term is \(0 \cdot (1 + e^{-x})\). The second term is \(f(x) = 1\) as it is, times the derivative of \(g(x) = 1 + e^{-x}\), which is \(e^{-x}\) times the derivative of \(-x\), that is \(e^{-x} \cdot (-1)\). The first term vanishes. In the second, minus times minus gives plus, so

\[ \sigma'(x) = \frac{e^{-x}}{(1 + e^{-x})^2} \]

[00:18:57] Without loss or gain, add 1 and subtract 1 in the numerator. [00:19:57] That lets the fraction be split in two:

\[ \frac{1 + e^{-x}}{(1 + e^{-x})^2} - \frac{1}{(1 + e^{-x})^2} = \frac{1}{1 + e^{-x}} \left( 1 - \frac{1}{1 + e^{-x}} \right) = \sigma(x)\,(1 - \sigma(x)) \]

taking \(\sigma(x)\) out in front. These are simple derivatives, nothing else.

[check: she says this result "is" the slope \(\partial J / \partial \theta\), and her ink writes \(\frac{\partial}{\partial \theta} J(\theta) \Rightarrow\) beside the quotient rule. It is the derivative of the sigmoid, one link in the chain rule. The slope of the cost is the boxed formula on C slide 34, in which \(\sigma(1 - \sigma)\) has cancelled out (C slides 39 and 40).]

### Linear and logistic updates side by side (C slide 35)

[00:21:00] So \(\sigma'(x) = \sigma(x)(1 - \sigma(x))\) (ink beside "Logistic Regression"). For linear regression \(h_\theta(x)\) is \(\theta^T x\); for logistic regression it is \(\frac{1}{1 + e^{-\theta^T x}}\), and all that remains is to substitute the parameters in the exponent. With \(\theta_0, \theta_1, \theta_2\), transposed, and \(x = [1, \text{CGPA}, \text{IQ}]\), where \(x_0 = 1\), the multiplication gives \(\theta_0 \cdot 1 + \theta_1 \cdot \text{CGPA} + \theta_2 \cdot \text{IQ}\). [on screen, ink: the column \([\theta_0, \theta_1, \theta_2]\) beside the row \([1, \text{CGPA}, \text{IQ}]\).] [00:22:04] That is the simple hypothesis of logistic regression.

[Q] [00:22:09] A student asks whether it is a matrix multiplication, then.

[A] [00:22:11] Yes, a simple matrix multiplication. Linear regression did the same \(\theta^T x\), and that is where the closed form solution comes from. She tries to recall that formula, is not sure of it, and a student confirms it: \((X^T X)^{-1} X^T y\) [heard: "X transpose Y inverse X transpose Y"; the student: "S transpose X inverse and X transpose Y"]. (The closed form belongs to linear regression. Logistic regression has none, which is why it needs gradient descent; this is not said in class.)

[00:22:54] That ends logistic regression. She asks for questions; there are none.

### Application: sentiment analysis, and structured against unstructured data (C slide 42)

[00:23:24] So far, for both linear and logistic regression, the data was structured: features and observations in matrix form, or rows and columns in a table. Text data is different. The problem here is to predict the sentiment of a piece of text, by training a model. [on screen, ink: "Structured data" over a matrix with columns \(x_1, x_2, x_3, \dots, x_n\) (later labelled "features") and rows 1, 2, 3, ..., and "sentiment" over the review.]

[00:24:27] Text cannot be used as it is. It has to be converted from unstructured to structured data. Text mining, information retrieval and NLP all work on this: take unstructured data, process it, bring some structure to it, train on it, then test on unknown data. One thing is certain, for structured and unstructured data alike: whatever pre-processing was done in the training phase must be done in the testing phase too. Otherwise the comparison is not apples to apples.

### Pre-processing text (written on the blank C slide 43)

[00:25:30] The instructor walks through the steps, writing them as a numbered list.

1. **Removal of special characters.** In social media data (LinkedIn, Instagram, Snapchat [heard: Snapshot]) special characters are part of the conversation, so one can argue for keeping them. In regular data the hash, asterisk and ampersand make no sense, so they are removed.
2. **Change of case.** Bring all characters to the same case, all lowercase or all uppercase, so that no word counts as more important than another because of its case.
3. **Tokenization.** [00:26:31] Split the text into single tokens. In "I live in India", "I" is one token, "live" another, "India" another. ("in" is a token too.)
4. **Filter for stop words.** Words such as a, the, an, and, of and many more do not carry the meaning of the text, so it is good to filter them out.
5. **Lexical substitution.** Common salt, NaCl and sodium chloride are the same thing. (She first writes NaCl2, wonders about the formula, and settles on NaCl.)

[Q] [00:27:42] A student asks which topic these steps are related to.

[A] [00:27:49] They started from the sentiment analysis example: how sentiment analysis can be done with logistic regression. Until now the data always came structured; now it is unstructured, and structure has to be brought out of it, so pre-processing is a must, with the same steps at testing time. These are the kinds of pre-processing that text data can go through.

[00:28:26] Continuing with lexical substitution: all these names mean the same thing, salt, so they are all converted to one common way of representing it.

6. **Stemming.** Get the root form of the word. [00:29:11] Playing, played, playful and so on all become "play".
7. **Lemmatization.** [00:29:17] The dictionary form of the word. Stemming cuts words short; lemmatization refers to the lemma, the dictionary form.

[Q] [00:29:44] A student asks whether, when words are reduced to their root, some of their context may be lost.

[A] [00:29:55] Definitely: stemming loses that context. Computer, computing, computed and computation are different words in meaning. Stemming does not look at that; it crudely turns all of them into "compute". Lemmatization takes it into account: [00:30:22] computer is a different thing and is not turned into "compute"; computing is turned into "compute"; computation is not changed.

[00:30:22] Stemming uses no thought, so it is fine for a common, well-known corpus. For varied data one has to go for lemmatization. The trade-off is the number of tokens: with stemming, computer, computing and computation become one token; with lemmatization there are three (computer, compute, computation).

[00:30:22] Must all the steps be followed, or followed in this order? No, it depends on the problem in hand. A course on information retrieval teaches all these processes. It is not part of ML; she is only introducing how feature extraction happens here.

8. **Parts of speech.** [00:31:23] There is this and many more procedures, including newer ones. All of them help to get the tokens and to construct the features.

### Feature extraction from the review (C slide 42)

[00:31:23] Columns are features and rows are observations. The features for this document are already explained on the slide:

| Feature | What it counts | Value here |
| --- | --- | --- |
| \(x_1\) | positive lexicon words (great, nice, enjoyable) | 3 |
| \(x_2\) | negative lexicon words (hokey, second-rate) | 2 |
| \(x_3\) | "no" [heard: nodes] | 1 |
| \(x_4\) | 1st and 2nd person pronouns (I, me, you) | 3 |
| \(x_5\) | exclamation marks | 0 |
| \(x_6\) | log of the word count, ln(66) | 4.19 |

[00:32:25] She says \(x_3\) is a count of the "no"s. (The slide defines \(x_3\) and \(x_5\) as yes or no features: 1 if the document contains it, 0 otherwise.) \(x_5\) is included because the exclamation mark is part of expression, and the problem is about sentiment.

[Instructor asks] [00:33:29] Why is a log suddenly used for the word count? [No answer.]

[00:34:09] To scale the values (ink: "scale the values"). The other features are single digit values, and the word count is 66, a very large number beside them. And this is not a realistic document: a real one rarely has only 66 words, it has a few thousand. So the logarithm brings \(x_6\) to a size similar to the other features, so that there is no bias.

[Q] [00:35:07] A student asks whether the values of all the variables should match each other: if one is in single digits, should the others be in single digits too?

[A] [00:35:27] It is not exactly about single digits. The scale is odd: the others are single digits and this one is 66. If a model is trained with 66 there, the influence of the other features would not even be captured; this value would bias it.

[00:35:48] That is why the logarithm is applied in the feature extraction, or feature generation, step. The data now has structure: one row per document. There is only one document here, \(D_1 = [3, 2, 1, 3, 0, 4.19]\); normally there would be many, \(D_1, D_2, \dots, D_n\). The task is to predict whether this one is positive or negative: \(\sigma(x)\) gives the probability of the positive class and \(1 - \sigma(x)\) that of the negative class. [heard: "rho of X".]

### Worked example: classifying the review (C slide 44)

[00:36:53] The expression is \(\sigma(x) = \frac{1}{1 + e^{-\theta^T x}}\). Two things are needed. The thetas: the bias term \(\theta_0 = 0.1\), and \(\theta_1\) to \(\theta_6\) = 2.5, -5.0, -1.2, 0.5, 2.0, 0.7. And \(x\), with \(x_0 = 1\) added so that the whole thing is one matrix multiplication \(\theta^T x\): \(x = [1, 3, 2, 1, 3, 0, 4.19]\).

[00:37:57]

\[ \theta^T x = 0.1 + 2.5 \times 3 - 5.0 \times 2 - 1.2 \times 1 + 0.5 \times 3 + 2.0 \times 0 + 0.7 \times 4.19 = 0.833 \]

She takes 0.833 from the slide and leaves the class to verify it. (Checked: 0.1 + 7.5 - 10 - 1.2 + 1.5 + 0 + 2.933 = 0.833.)

[00:37:57] Then the sigmoid: \(\sigma(0.833) = 0.7\), the probability that the data point belongs to the positive class. [00:39:00] For the negative class, \(1 - \sigma(\theta^T x) = 0.3\).

[Instructor asks] [00:39:08] So is the sentiment of the document positive or negative? The probability of the positive class is the larger, so it is positive. [on screen, ink: "\(D_1\) sentiment → Positive".] That is one application of logistic regression.

### Questions on the features (C slide 42)

[Q] [00:39:50] A student asks how \(x_2\), the negative lexicon, comes to be 2: how are "hokey" and "second-rate" judged negative?

[A] [00:40:02] That comes from subject matter experts and rule-based models. In this context hokey is a negative word; she thinks it means something like creepy. [check: "hokey" means corny, false or overdone, not creepy. It is negative either way.]

[Q] [00:40:21] The same student asks why only the exclamation mark was taken as a special character for \(x_5\). For sentiment, should other special characters such as the question mark be considered?

[A] [00:40:39] Yes, it might be: the question mark could have been \(x_7\). How each feature is extracted depends on the problem in hand and on subject matter expertise.

[Q] [00:40:59] The student asks whether, when such a problem is given, they need to consider an \(x_7\), another special character, in the answer.

[A] [00:41:09] It is a choice. If the rules are not given in the question, especially in the exam, go with your own assumption, state the assumption, and go on. It is not wrong: with a question mark counted, \(x_7\) gets the value 1 here (the review has one question mark).

[00:41:24] That is for the exam. For real world problems, once the model is trained you also get the regression coefficients, [00:41:39] and their magnitude, \(\theta_0\) to \(\theta_n\), tells how much each feature matters. (The part ends in the middle of this answer; part 2 continues it.)

---

## Part 2 of 4 (00:41:50 to 01:18:41)

This part ends the discussion of features (they should not repeat each other), then works through gradient descent for logistic regression on the CGPA and IQ table (C slide 45), prediction and the meaning of the coefficients (C slide 46), and regularization (C slides 47 and 48). The second half starts the evaluation of classifiers (C slides 49 and 50): train, validation and test data, k-fold cross-validation, the confusion matrix and accuracy, most of it written by hand on the blank C slide 51.

### Choosing features (C slides 42 and 43)

[00:41:50] Continuing the answer: the magnitude of a coefficient tells the influence of the independent variable on the dependent one, of X on Y: how much Y changes for a slight change in this feature. So after tuning you know which features, or thetas, to discard. [on screen, ink: "\(\theta_0 \dots \theta_n\) → magnitude".]

[00:42:14] In real world problems, then, generate as many features as possible and discard some later.

[00:42:19] The features also have to be checked against each other: there should be no correlation or association between them. She calls this IID. It has to be verified after generating the features.

[Q] [00:42:53] A student asks whether IID means that they are linearly independent.

[A] [00:42:59] Correct, they are independent of each other: identical and independent distribution. [check: IID, independent and identically distributed, normally describes the observations (the rows), each drawn independently from the same distribution. What she wants here is features that are not strongly correlated with each other, that is, no multicollinearity. The advice is right; the name is not the usual one.]

[00:43:09] Examples. With weight, height and BMI, do not keep all of them: BMI is computed from the other two. [on screen, ink: "weight" crossed, "height", "BMI" ticked.] With date of birth and age, do not keep both. Likewise if a generated feature is almost the same as another: if an exclamation mark were always expected to be followed by a question mark, do not use both.

[00:43:44] In the real world these things need looking for. She does not think an exam problem would need it.

[Q] [00:43:53] A student asks whether, in a case like this, everyone would choose different variables.

[A] [00:44:12] Definitely; she herself might have different features if she solved it today and again tomorrow. If such a problem comes in the exam, it is your assumption: state it and proceed. [00:44:31] But the features have to agree with the end problem, here the sentiment of the document. They cannot be a random definition.

[00:44:50] In this question the initial parameters were given, so only the prediction was needed: apply the sigmoid for the positive class, and 1 minus that for the negative class. The document came out positive.

### Fitting logistic regression with gradient descent (C slide 45)

[00:44:50] Next, how gradient descent is applied in logistic regression, on the same CGPA and IQ table. One IQ column is normalised and the other is the raw value (crossed out in ink, not used). Job offered is \(y\), CGPA is \(x_1\), IQ is \(x_2\), and \(x_0\) is 1. The update equations are the same ones as in linear regression.

### Recalling the linear regression example (C slides 69 to 71)

[00:45:53] To show that the procedure is the same, she opens the regression deck and goes back to the linear regression exercise on heart disease (three patients, diastolic pressure and BMI; the pages are also C slides 69 to 71). The equation and the procedure do not change:

1. [00:47:03] Find \(\hat{y}\) for each row: \(\hat{y}_1, \hat{y}_2, \hat{y}_3\), each being \(\theta^T x\), since both the thetas and the x values are given (1.55, 1.85, 1.10).
2. Find the error \(\hat{y} - y\) for each row (-0.26, 0.63, -0.61).
3. Multiply each error by the feature and add up. For \(\theta_0\) the feature is 1; [00:48:05] for the next theta it is BMI, and for the other it is diastolic pressure [heard: diagnostic pressure].
4. With the learning rate given and \(m = 3\), this gives the new thetas.

(The two notebook pages name \(x_1\) and \(x_2\) the other way round from each other; see the notes on C slides 70 and 71.)

### The logistic version, one iteration (C slide 45)

[00:48:05] Logistic regression does the same, with one change: \(h_\theta(x)\) is not simply \(\theta^T x\), it is \(\frac{1}{1 + e^{-\theta^T x}}\). [00:49:09] Only the way \(\hat{y}\) is computed changes. Once \(\hat{y}\) is there, \(\hat{y} - y\) is multiplied by each feature, \(x_1\) and \(x_2\), to give the new thetas.

[00:49:50] The values: \(m = 6\) records, \(\alpha = 0.3\), initial weights \(\theta_0 = \theta_1 = \theta_2 = 0.5\), regularization parameter \(\lambda = 0\). So \(\theta^T x = 0.5 + 0.5\,\text{CGPA} + 0.5\,\text{IQ}\), put into the sigmoid to get \(\hat{y}\), and then into the three updates:

\[ \theta_j := 0.5 - 0.3 \cdot \frac{1}{6} \sum_{i=1}^{6} \left( h_\theta(x^{(i)}) - y^{(i)} \right) x_j^{(i)} \]

After the first iteration: \(\theta_0 = 0.4\), \(\theta_1 = -0.4\), \(\theta_2 = -0.6\) (approximate, as the slide says).

[Checked by computing: the six \(\hat{y}\) values are 0.9986, 0.9985, 0.9994, 0.9998, 0.9994, 0.9996. The amounts subtracted are 0.150, 0.924 and 1.113, so the new weights are 0.350, -0.424 and -0.613. The cross entropy goes from 3.65 to 3.43, so one step helps only a little.]

[00:51:02] She reads the result: after this iteration \(\theta_2\) has the largest magnitude, so IQ contributes most to predicting the job offer. Whether it is positive or negative is left aside for now; only magnitude is compared. [check: magnitudes can be compared like this only when the features are on a similar scale. Here they are, roughly: CGPA 5 to 9, rescaled IQ 6 to 8.]

[00:51:02] The thetas of the first iteration are not guaranteed to be at the global minimum. The aim is to minimise the cross entropy, so the iterations go on. She writes the cost again (ink):

\[ J(\theta) = -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \log h_\theta(x^{(i)}) + (1 - y^{(i)}) \log(1 - h_\theta(x^{(i)})) \right] \]

[00:52:03] The first term is for the prediction of 1, the second for the prediction of 0. (Her ink leaves out the minus sign in front.) The aim is always to minimise this. Because every update uses all the data points, this is batch gradient descent.

[00:52:03] If such a problem comes in the exam, follow the same procedure as for linear regression; only the computation of \(h_\theta(x)\) changes, from \(\theta^T x\) to the sigmoid of it.

[Q] [00:53:34] A student asks about the summation: how were the values calculated? She first points to the cross entropy covered last class; the student means the numbers of the new weights.

[A] [00:53:53] They are computed already. For \(\theta_0\) the subtracted term is probably 0.1, so 0.5 - 0.1 = 0.4. For \(\theta_1\) the initial value is 0.5 and the subtracted term might be 0.9, so -0.4. The third is similar. Students can check it at leisure. [check: see the computed values above. The first term is 0.15, not 0.1, so \(\theta_0\) is 0.35, which the slide rounds to 0.4.]

### Predicting for a new candidate (C slide 46)

[00:54:32] How is a logistic regression model interpreted? Assume the equation \(0.4 + 0.3\,\text{CGPA} - 0.45\,\text{IQ}\), and a new candidate with CGPA 5 and IQ 6. What class label should be predicted? What is always computed is \(h_\theta(x)\), the probability of the positive class. Below 0.5 it is the negative class, above 0.5 the positive class. 0.5 is the default threshold; it can be changed to suit the problem.

[00:55:35] Putting in the values, \(h_\theta(x) = \sigma(0.4 \times 1 + 0.3 \times 5 - 0.45 \times 6)\), which gives 0.31. [check: she says and writes \(\sigma(0.8) = 0.31\). The sum is 0.4 + 1.5 - 2.7 = -0.8, and \(\sigma(-0.8) = 0.31\); \(\sigma(0.8)\) would be 0.69.]

[00:56:38] 0.31 is less than the threshold, so job offered is 0.

### What the coefficients mean (C slide 46)

[00:56:38] The coefficient of CGPA is 0.3, and \(e^{0.3} = 1.35\). One unit increase in CGPA increases the odds of being offered the job by a factor of 1.35. This is why the positive class is always the one predicted: the statement is about the odds of being offered a job.

[00:56:38] It is the idea of slope again: the rate of change of Y for a unit change in X, \(dy/dx\), which is theta [00:57:42] (ink: a small sketch of a line with \(dy\) and \(dx\)).

[Instructor asks] [00:57:42] For IQ, what is \(e^{-0.45}\)? [00:58:53] She gets 0.637.

[00:58:53] She reads it the same way: a unit increase in IQ "increases" the odds of job offered = 1 by a factor of 0.637. She pauses over it, saying she was suspecting this, and writes "unit increase in IQ increases the job offer = 1 by 0.637". [check: a factor below 1 is a decrease. The coefficient is negative, so each extra unit of IQ multiplies the odds by 0.64, that is, lowers them by about 36%. With CGPA, a factor of 1.35 raises them by 35%.]

### Regularization in logistic regression (C slides 47 and 48)

[00:59:25] A penalty term is added in the same way: \(\lambda\) as a hyperparameter times the regression coefficients, with the L2 norm (ridge) or the L1 norm (lasso). In the scikit-learn library [heard: scale and library] the parameter is one over lambda; otherwise it is all known already.

[01:00:27] The loss is the sum of the losses (she writes "loss" in place of the cross entropy) plus \(\lambda\) times the penalty: \(\sum_j |\theta_j|\) for lasso, \(\sum_j \theta_j^2\) for ridge. The \(j\) starts at 1, not 0, because \(\theta_0\) is not included:

\[ \text{Loss} = \sum_{i=1}^{n} \text{Loss}(\hat{y}_i, y_i) + \lambda \sum_{j=1} |\theta_j| \]

[01:01:30] The penalty strength is usually called lambda and alpha is the learning rate; the slide calls the penalty strength alpha. They are the same thing under another name. (The slide's note: scikit-learn's LogisticRegression uses C, the inverse of the strength; the higher C is, the less the model is regularized.)

### Question: iterating (C slide 45)

[Q] [01:01:42] A student asks, about the last example but one, whether the same calculation is repeated, as in the weight update.

[A] [01:01:58] Yes. The first iteration gave these values, and we are not sure they give the minimum cross entropy. [01:02:15] The aim is to make the loss as small as possible, so it is repeated for N iterations. In a Python notebook this is just a loop with the number of iterations given in advance. Keep a table with iterations 1, 2, 3 and so on in the rows, and evaluation measures in the columns, \(J(\theta)\) being one and a few more to be studied now. The iteration with the least \(J(\theta)\) and the best value of the other measures is picked as the final one. What was worked by hand is what happens behind the screens.

### Evaluating classifiers (C slides 49 and 50)

[Instructor asks] [01:03:23] How was linear regression evaluated? Besides the cost function, were there other evaluation measures? [01:04:03] She answers: mean absolute error, mean squared error, root mean squared error, and R squared, which is one minus the residual sum of squares over the total sum of squares (\(1 - SS_{res} / SS_{total}\)).

[01:04:26] This section covers the evaluation metrics for classifiers. They are the same for all classifiers, not only logistic regression but every one studied later in the course.

### Training, validation and test data (written on the blank C slide 51)

[01:04:46] Evaluation starts with the confusion matrix. Before that, some context, written by hand. Say the data has 100 observations and 20 features, a \(100 \times 20\) table. Any machine learning model has to be trained with this data, then tested, and finally used to predict. [01:05:51] If the train and test results are good, the model is frozen and used for prediction.

[01:06:18] You have to work with the data you have, so it is cut into train and test: 80/20, 60/40 or 70/30. Here it is 80/20. The model is trained on the 80, and tested on unseen data, the 20% kept aside. It is not tested on data it has already seen.

[01:06:18] There are also hyperparameters to tune: lambda, alpha, epsilon [heard: eta; the ink reads \(\lambda, \alpha, \epsilon\)]. To tune them, a portion of the training data is taken for validation. [01:07:21] So 70 for training, 10 for validation, 20 for testing. The 70% teaches the model the underlying pattern (she says signature) of the data; the validation data is for hyperparameter tuning and other checks.

[01:07:21] After a while the validation data becomes seen data too. Example: tuning the learning rate \(\alpha\), the rate at which one moves along the cost curve. Start with \(\alpha = 0.01\) and check on the validation data. [01:08:24] Not happy, so reduce it to \(\alpha = 0.005\) and check again, on the validation data and not the test data. This may go on for many rounds until the result is satisfactory, so eventually the model is aware of the validation data as well. Working like this is acceptable; otherwise, use k-fold cross-validation.

### K-fold cross-validation (blank C slide 51)

[01:08:24] Take observations 1 to 80, the training 80%. In the first fold, 1 to 20 are for validation and 21 to 80 for training. [01:09:24] In another, 1 to 60 are for training and 61 to 80 for validation. That is k-fold cross-validation [heard: careful cross validation]. Whatever is done, the model eventually sees all of the training data and gets an understanding of it, so the model can only be evaluated on the test data.

(The question at 01:12:39 below goes over this again with five folds.)

### The confusion matrix (blank C slide 51)

[01:09:24] When the model is evaluated on the test data, a confusion matrix can be built. Imagine logistic regression, with labels yes and no. [01:10:24] The labels of the 20% are available, but they are not shown to the model; it is asked to predict yes or no for data points 81 to 100. The table has the actual labels in rows and the predicted labels in columns:

| | Predicted yes | Predicted no |
| --- | --- | --- |
| **Actual yes** | TP | FN |
| **Actual no** | FP | TN |

- **True positive (TP):** actual yes, predicted yes.
- **True negative (TN):** [01:11:28] actual no, predicted no.
- **False negative (FN):** [01:11:38] actual yes, predicted no. Falsely predicted as negative.
- **False positive (FP)** [heard: Fdp]: actual no, predicted yes. Falsely predicted as positive.

[01:11:38] Her tip: remember them as sentences, FN as "falsely predicted as negative" and FP as "falsely predicted as positive"; then there is no confusion.

### Question: k-fold cross-validation again (blank C slide 51)

[Q] [01:12:39] A student asks her to repeat the k-fold part. It is clear that most of the data is kept for training.

[A] [01:12:53] 80% is kept for training. Over 10 or 20 iterations there is a doubt that the model has come to know the validation data as well, so whatever is measured on it might be biased. [01:13:18] K-fold validation is there to avoid that. Cut the data into five chunks. In the first iteration, keep the first chunk aside for validation and train on the rest. In the second, keep the second chunk for validation and train on the rest. [01:13:52] And so on for the other chunks. The data is folded into five, so this is five-fold cross-validation; k is 5 here. [on screen, ink: a strip of five boxes numbered 1 to 5, the second pulled down, "5-fold CV".] It keeps the validation data from being too well known to the model.

[Q] [01:14:19] The student asks where exactly the learning rate and the validation data are used: is it put into the formula?

[A] [01:14:36] In hyperparameter tuning. The value of alpha does not come from anywhere; nobody knows in advance by how much to increase or decrease it. It has to be tuned, which is why multiple iterations are run.

### Accuracy (blank C slide 51, then C slide 50)

[01:14:56] The confusion matrix comes from the test data. [01:15:26] Its four values give several more measures. The first is accuracy: how accurately does the model predict? It is all that was predicted correctly over all the data:

\[ \text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN} \]

[01:15:26] C slide 50 has two models for car price, with the mileage of the car as input. Model 1 is quadratic, with 99% accuracy; Model 2 is linear, with no quadratic term, and 50% accuracy. Both are \(h_\theta(x) = \frac{1}{1 + e^{-\theta^T x}}\).

[Instructor asks] [01:16:27] Which is the better model for prediction? [Class] [01:17:21] A student says the quadratic one.

[01:17:25] Model 1 does seem better, because 99% of the labels are identified correctly. It feels like the winner. "Hold that thought": she turns to a simple example.

[01:17:38] Say there are 1,000 cars, and the question is whether each one is a vintage car. (The part ends as she sets up the matrix for this; part 3 continues.)

---

## Part 3 of 4 (01:18:58 to 01:56:16)

This part shows why accuracy misleads on rare classes, with the vintage car example (C slides 51 and 52), and defines precision, recall, specificity, the false positive rate and the F1 score (C slides 53 and 54). It compares three classifiers under low, medium and high skew (C slides 55 to 57) and asks which error can be tolerated in disease screening and spam filtering (C slide 58). Then it takes up the ROC curve and the area under it (C slides 59 to 61), and builds an ROC curve threshold by threshold (C slides 62 and 63).

### When accuracy misleads: vintage cars (blank C slide 51)

[01:18:58] Of the 1,000 cars, only 10 are vintage and 990 are regular. Say the model predicts every car as non-vintage. Then 990 are correctly predicted as negative (TN = 990), and the 10 vintage cars are falsely predicted as negative (FN = 10). (She first puts the 10 in the wrong cell, then corrects it.)

| | Predicted + (vintage) | Predicted - |
| --- | --- | --- |
| **Actual +** | 0 (TP) | 10 (FN) |
| **Actual -** | 0 (FP) | 990 (TN) |

[check: beside the matrix the ink says "FP → 10"; it should be FN → 10, as in the matrix itself.]

[01:19:53] The accuracy is \((0 + 990) / 1000 = 99\%\).

[Instructor asks] [01:20:41] In reality, is this model predicting anything? No. It says every car is non-vintage; it has learned nothing. The classes are not balanced: 10 vintage cars against 990 others, so the accuracy comes out high. The same holds for any other rare class problem: disease prediction, fraud detection, intruder identification. In all of these accuracy alone is not a correct measure, and other measures are needed, such as sensitivity and specificity.

### The two car price models again (C slide 52)

[01:21:44] The slide shows the same thing. When everything is predicted as class No, the accuracy can still be high (Model 1: TP 0, FN 10, FP 0, TN 990, accuracy 99%). So Model 1 may not be the correct model. Model 2 (TP 10, FN 0, FP 500, TN 490, accuracy 50%) is still learning something from the data, even though its accuracy is lower. (She says "Model One" for the second while correcting herself; the ink puts a cross on Model 1 and a tick on Model 2.) High true positives and high true negatives are the aim, but one also has to look at the right measure.

### Error rate, precision, recall and specificity (C slide 53)

[01:21:44] **Error rate** is 1 minus accuracy, in the way that similarity is 1 minus distance.

[01:22:48] **Precision** is the positive predictive value.

[Instructor asks] Going by the name, "positive predictive value", does it point to the first row, the second row, the first column or the second column? [Class] [01:23:18] The first. [01:23:19] The first column, because predictions are in the columns and actual classes in the rows.

[01:23:24] So precision is about the first column: of everything predicted as positive (TP + FP), how much was correct. FP was wrongly predicted.

\[ \text{Precision} = \frac{TP}{TP + FP} \]

[01:23:24] **Recall** looks from the point of view of the actual positive class, so it uses the first row:

\[ \text{Recall} = \text{Sensitivity} = \text{TPR} = \frac{TP}{TP + FN} \]

[01:24:28] Its other name is sensitivity. She gives the row and column names because it is easy to get confused among these cells; if they confuse anyone, she will stop using them. [on screen, ink: a box around the first column with "1st col" for precision, and a box around the first row with "1st row" for recall.]

[Q] [01:24:51] A student asks how the row, "Class = Low", was chosen for recall. The first column for precision is clear; how was this row of the actual class selected?

[A] [01:25:21] It is from the point of view of the actual class: how many are actually positive. (She then says "recall is from predicted class point of view"; she means precision.) [01:25:45] a + b are the actual positives, and b are the ones the model failed to see as positive. Recall tells how sensitive the model is. That is the true positive rate. The false negatives are class 1 but were seen as class 0. [01:26:22] False positives are the other way round: class 0 but seen as class 1.

[01:26:41] The easiest way to remember recall: of the actual positives, how sensitively does the model find them.

[01:26:41] **Specificity** is about the second row: the true negative rate. Of the available negative labels, how many were correctly predicted? [01:27:42] Those not predicted as negative are predicted as positive, so the denominator is TN + FP:

\[ \text{Specificity} = \text{TNR} = \frac{TN}{TN + FP} \]

[01:27:42] The FN rate and power, also on the slide, she leaves out so as not to confuse. The last one is the **false positive rate**, 1 minus the true negative rate:

\[ \text{FPR} = 1 - \text{specificity} = \frac{FP}{TN + FP} \]

### The measures in one place, and the F1 score (written on the blank C slide 54)

[01:28:53] She writes them again beside a small matrix (TP, FN in the first row, FP, TN in the second): precision = TP/(TP + FP); recall = TP/(TP + FN) = TPR; specificity = TN/(FP + TN), which gives FPR = 1 - specificity. She asks the class to remember these three.

[01:30:17] There is a trade-off between them. Working on precision costs recall, and working on recall costs precision. (She says that trying to increase precision increases false positives; it is lowering false positives that raises precision, and doing so usually raises false negatives.)

[01:30:17] Choosing between precision and recall is not always easy. So there is one more measure, the **F1 score** [heard: FN measure], the harmonic mean of the two:

\[ F_1 = \frac{2}{\frac{1}{\text{Precision}} + \frac{1}{\text{Recall}}} = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} \]

[01:31:20] It combines both. For now, knowing all these measures is sufficient.

### Which classifier is better: low skew (C slide 55)

[01:31:20] The first data set has 100 samples of the positive class and 100 of the negative (the row sums), so it is balanced. Three models, M1, M2 and M3 (T1, T2, T3 on the slide), were run on the same data and gave different scores:

| | Precision | Recall | F-measure |
| --- | --- | --- | --- |
| M1 | 0.98 | 0.5 | 0.66 |
| M2 | 0.9 | 0.99 | 0.94 |
| M3 | 0.99 | 0.99 | 0.99 |

[Instructor asks] [01:32:25] Which of the three is the better classifier, and why? She answers: for high precision she would go for the first model; [01:33:27] if recall is the focus, the second; for a balance of both, the third.

[check: in these numbers M3 is best on every measure. Its precision (0.99) is higher than M1's (0.98), and its recall (0.99) equals M2's. The same is true on the next two slides. Her rule, that the choice depends on which measure matters, is right, but here it leads to M3 each time.]

[01:33:47] M3, with 99 correct in both classes, might at times look like overfitting, she adds.

### Medium skew (C slide 56)

[01:33:47] The class distribution is no longer equal: 100 samples of class Yes and 1,000 of class No.

| | Precision | Recall | F-measure |
| --- | --- | --- | --- |
| M1 | 0.83 | 0.5 | 0.62 |
| M2 | 0.5 | 0.99 | 0.66 |
| M3 | 0.9 | 0.99 | 0.94 |

[Instructor asks] When would you prefer which model? [Class] [01:34:51] A student says the third model for precision.

[01:34:53] The third, because of its F1 score (she calls it moderate). If a highly sensitive model is the aim, the second; for a highly precise one, the first. (See the check above: M3 has the highest precision here too, as the student said.)

### High skew (C slide 57)

[01:35:12] The balance is affected even more: 100 of class Yes and 10,000 of class No.

| | Precision | Recall | F-measure |
| --- | --- | --- | --- |
| M1 | 0.3 | 0.5 | 0.375 |
| M2 | 0.09 | 0.99 | 0.165 |
| M3 | 0.5 | 0.99 | 0.66 |

There is no single model that fits all cases. What we want and expect from the data decides which model to use.

[Q] [01:35:33] A student asks which of these models is more accurate.

[A] [01:35:38] Accuracy might deceive you; that is why precision or recall is used. For a very sensitive model aim for higher recall; for very precise predictions aim for higher precision. [01:36:00] If neither can be given up, follow the F1 measure and pick the model with a good F1 score. It does not compromise on either; it takes a moderate value between them, which is the property of the harmonic mean. [01:36:22] In high skew the majority of instances are of the negative class and very few of the positive.

[Q] [01:36:45] The student confirms: the choice is made on precision, recall and the F measure, according to what is wanted?

[A] [01:36:51] Right. Ask what is to be solved, and that gives the appropriate measure. For most problems the F1 score is the better choice.

### Which error can be tolerated: disease screening and spam (C slides 57 and 58)

[01:37:16] Take screening for COVID, positive or negative. The trade-off is always between false negatives and false positives. Precision is TP/(TP + FP) and recall is TP/(TP + FN). [01:37:51] If you tune for recall, precision suffers; if you tune for precision, recall suffers.

[Instructor asks] [01:37:51] In COVID screening, which can you trade off: false positives or false negatives? [Class] [01:38:45] A student says false positives.

[01:38:47] Think of the patients. Is it acceptable for some to be falsely called negative, or for some to be falsely called positive? Falsely positive is acceptable: they are kept in quarantine. Falsely called negative, they would spread the disease. So go for the model with the low false negative rate, Model 1. (That is Model 1 of C slide 58: FPR 41%, FNR 3%. On the C slide 57 that is on screen, a low false negative rate means M2 or M3.) [ink: "Disease screening, Covid → FP → low FN".]

[Instructor asks] [01:39:32] In spam filtering, which can be tolerated, false positives or false negatives? [Class] [01:39:53] A student says false negatives.

[01:39:56] It has to be low false positives. [ink: "Spam filtering → low FP".] So go for the second model (C slide 58: FPR 5%, FNR 25%). [check: the student was right and the two answers agree. A false negative is a spam mail left in the inbox, a small nuisance; a false positive is a real mail thrown into spam. So false negatives are tolerated and false positives kept low. She also says "I cannot trade off on false negatives" here, which is a slip.]

### The ROC curve (C slide 59)

[01:40:21] One cannot always go through each of these measures and decide from the problem. How can the model be judged while training? There is the true positive rate, which is recall, and the false positive rate, which is 1 minus specificity, that is 1 minus the true negative rate. Can these two be used? [01:41:22] Definitely.

[01:41:22] Plot the false positive rate on the x-axis and the true positive rate on the y-axis.

- **(0, 0):** both are 0. Everything is predicted as negative. That is not good learning.
- **(1, 1):** both are 1. Everything is predicted as positive.

She writes the formulas: \(\text{TPR} = \frac{TP}{TP + FN}\) and \(\text{FPR} = 1 - \frac{TN}{TN + FP} = \frac{FP}{TN + FP}\).

[Instructor asks] [01:42:34] What is the ideal case? The false positive rate should be 0 and the true positive rate the maximum, so the point **(0, 1)** on this plot. (The slide writes its points as (TPR, FPR), so its ideal is (1, 0). It is the same corner, top left.)

[01:43:37] High sensitivity with a low false positive rate is what to aim for. When both are the same, for example (0.5, 0.5), the point is on the blue diagonal line. The aim is to be above the blue line, like the red curve, pushing towards the top left corner. Real world data never gets to (0, 1). If a curve like that did come out, she would say the model has overfitted, and would not use it as it is. [check: (0, 1) means perfect separation. On test data that is the ideal, not overfitting in itself; it is a reason to suspect a leak, or that the curve was drawn from the training data.] The aim is somewhere in between: push the curve towards the corner so that there is more area under it.

[01:44:59] So compute FPR against TPR and plot the curve. It is called the receiver operating characteristic curve, ROC, and the aim is to maximise the area under the curve, AUC. [ink: "AUC → maximised".]

### Using the ROC and the AUC (C slide 60)

[01:45:27] When to stop, and how? One use is threshold selection. Of the two curves on the slide, Test A and Test B, Test A is better. The diagonal line (she says "ideal situation"; it is random guessing) is the reference: [01:45:48] anything above it is better than tossing a fair coin. You can set a threshold on the area under the curve and freeze the model the moment it is crossed; or use it to assess performance; or train different models and compare them, taking the one with more area under the curve.

[01:45:48] So there are TPR and FPR at different thresholds, and one can choose which model to apply.

### Question: which models can use ROC (C slide 61)

[Q] [01:46:34] A student asks whether ROC applies to all models, such as regression and logistic regression.

[A] [01:46:39] To all classifiers. For regression a confusion matrix can never be computed, because the output is not a class label. [01:46:55] Wherever a confusion matrix can be constructed, it can be used. [ink on C slide 61: "classifiers" beside a small matrix.]

[Q] [01:47:05] The student asks whether a decision tree is also fine.

[A] [01:47:07] Yes: decision trees, SVM and random forest also, wherever the confusion matrix can be computed. (ROC also needs a score for each instance to set thresholds on, as C slide 62 says.)

[01:47:21] Compute precision, recall, FPR and TPR, and aim for a high area under the curve, though not a curve that touches the corner; that would be overfitting (see the check above).

### Building an ROC curve (C slides 62 and 63)

[Q] [01:47:43] A student asks whether, in the exam, they are given some data for such a problem.

[A] [01:47:47] Yes, expect something like this example. Instances, their scores and the actual class are given, and the question may ask for the threshold: where should the model be cut to get a low false positive rate and a high true positive rate? [01:48:24] After training, the right place to cut has to be identified, [01:48:33] and the scores act as the thresholds.

| Instance | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Score | 0.95 | 0.93 | 0.87 | 0.85 | 0.85 | 0.85 | 0.76 | 0.53 | 0.43 | 0.25 |
| True class | + | + | - | - | - | + | - | + | - | + |

[01:48:33] C slide 63 has the same table laid on its side, from right to left (she takes a moment to see this, and says to ignore its Class row). For each score, find the FPR and TPR.

[01:50:02] The scores are sorted, highest first (she says ascending; it is descending). For the first instance, put the threshold there: [01:50:19] everything at 0.95 and above is predicted positive, all the rest negative.

[Instructor asks] [01:50:19] She asks for the four counts at this threshold, and the class answers. True positives: 1. [01:51:12] True negatives: 5. [01:51:28] False positives: 0. [01:51:43] False negatives: 4.

[01:51:58] Substituting in the equations, at 0.95 the FPR is \(0/5 = 0\) and the TPR is \(1/5 = 0.2\). That is the first point.

[01:51:58] Second threshold, 0.93: everything at 0.93 and above is positive. [Class] TP 2, TN 5, FP 0; [01:53:10] the remaining three positives (instances 6, 8 and 10) are falsely predicted as negative, FN 3. So the point is (0, 0.4).

[01:53:24] Do this for each threshold. 0.76 gives (0.8, 0.6). There are three instances at 0.85, so the slide has three points there; the true positive rate does not change across them (0.6) while the false positive rate does. All the points on the slide:

| Threshold >= | 0.95 | 0.93 | 0.87 | 0.85 | 0.85 | 0.85 | 0.76 | 0.53 | 0.43 | 0.25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TPR | 0.2 | 0.4 | 0.4 | 0.6 | 0.6 | 0.6 | 0.6 | 0.8 | 0.8 | 1 |
| FPR | 0 | 0 | 0.2 | 0.2 | 0.4 | 0.6 | 0.8 | 0.8 | 1 | 1 |

### Choosing the threshold (C slide 63)

[Instructor asks] [01:53:24] Looking at the graph, where would you put the threshold to get the maximum area under the curve? [Class] [01:54:25] 0.85.

[01:54:27] 0.85, the first instance of it, the point (0.2, 0.6). That is where the area is largest, so the threshold for this model is 0.85, and the model is frozen there. [ink: a tick at that point and "T → 0.85".]

[check, two points. (1) The area belongs to the whole curve, not to one threshold. What picks a threshold is how close its point is to the corner (0, 1), which is what she goes on to say. (2) The point (0.2, 0.6) cannot be reached. Three instances share the score 0.85 (two negatives, one positive), so the cut "score >= 0.85" takes all three at once: TP 3, FP 3, giving (0.6, 0.6), which is on the diagonal. With one point per unique score, as C slide 62 says, the points are (0, 0.2), (0, 0.4), (0.2, 0.4), (0.6, 0.6), (0.8, 0.6), (0.8, 0.8), (1, 0.8), (1, 1), and the one nearest to (0, 1) is (0, 0.4), threshold 0.93, at distance 0.6. On the slide's own staircase, (0.2, 0.6) is nearest, at distance 0.45, so 0.85 is the answer the class would be expected to give.]

[Q] [01:54:44] A student asks whether they are just guessing, from the shape of the graph, that 0.85 gives the maximum.

[A] [01:54:52] The area can also be measured; she is not doing it here.

[Q] [01:55:02] The student asks how.

[A] [01:55:05] School level area computation: split the region under the curve into rectangles, here three, and add up their areas, since the x and y values are known. (Worked out: \(0.2 \times 0.4 + 0.6 \times 0.6 + 0.2 \times 0.8 = 0.08 + 0.36 + 0.16 = 0.60\) for the slide's staircase. With the three tied scores handled as one threshold, the AUC is 0.56.)

[01:55:33] This is only one model. Moving towards the corner is the aim, and this point is the one that goes furthest that way. The area helps to choose between models: which one gives more.

[Q] [01:55:53] The student asks whether there is a direct formula into which the points can be substituted.

[A] [01:56:03] As of now she does not think there is one. (There is: the trapezoid rule adds \((x_{k+1} - x_k)\,\frac{y_k + y_{k+1}}{2}\) over neighbouring points.)

[Q] [01:56:10] The student suggests another idea: take the point at 0.85 and calculate its distance to... (The part ends in the middle of this question; part 4 continues it.)

---

## Part 4 of 4 (01:56:23 to 02:19:11)

This part finishes the question on picking the threshold (C slide 63), compares two crossing ROC curves (C slide 64), points to a practice table (C slide 65), and covers class imbalance and its remedies (C slides 66 to 68). Two practice exercises are set (C slides 72 and 73). After a second explanation of the ROC table for a student, the last topic is multi-class classification with one-vs-all and one-vs-one (C slides 75 to 77), and the summary (C slide 78). The lecture closes with a quick scroll through the cross-validation and metrics notebook in `../lab/`.

### Question, continued: distance to the corner (C slide 63)

[Q] [01:56:23] The student completes the idea: take each point and calculate its distance to (0, 1), the top left corner, and pick the point with the minimum distance.

[A] [01:56:27] At first the instructor is not sure it would hold for every point: the point for 0.76, at (0.8, 0.6), would be further away than the one for 0.85. [01:57:01] Then she agrees that it makes sense: use the Euclidean distance and see which point has the minimum. She never thought it through because the picture explains itself: this is the point that takes you highest. [ink: an arrow from (0.2, 0.6) to the corner (0, 1).]

(Worked out on the slide's points, distance to (0, 1): 0.95 → 0.80; 0.93 → 0.60; 0.87 → 0.63; the first 0.85, (0.2, 0.6) → 0.45; the third 0.85, (0.6, 0.6) → 0.72; 0.76 → 0.89. So 0.85 on the slide's staircase; see the check in part 3 about the tied scores, which leave 0.93 as the nearest point that can really be reached.)

### Comparing two models by their curves (C slides 64 and 65)

[Instructor asks] [01:57:29] Of these two models, Model 1 and Model 2, which is better? It is tough to say (the curves cross). [01:57:51] Here the area under each curve has to be measured, to see which one has more.

[01:57:51] C slide 65 has a similar table, with probabilities, counts, TPR and FPR, and its ROC curve. It is for practice: work it with pen and paper, which will help for the exam. (Row 9 of that table has a misprint: TN should be 1 and FN 0.)

### Class imbalance (C slides 66 and 67)

[01:57:51] The major common issue in classifiers, already seen in the low, medium and high skew slides, is class imbalance. In real world data it is inevitable, especially for rare diseases and fraud detection. Spam or no spam is not such a good example; fraud and rare diseases are the best ones.

[01:58:54] Everyone is now convinced not to look at accuracy as the measure, because a model that has learned nothing can be 99% accurate. (On C slide 67 the examples in brackets are the wrong way round: "Yes/1" is written against the negative class and "No/0" against the positive.)

### Ways to handle class imbalance (C slide 68)

1. [01:58:54] **Generate synthetic samples.** In Python there is the SMOTE class [heard: smart class]. Take a random data point and its neighbours; using the neighbours, SMOTE generates new samples based on the existing data. [ink: a small scatter of red crosses among green dots.] (She and the slide place SMOTE in scikit-learn; it is in the separate `imbalanced-learn` package. It is applied to the training data only, never to the test data; this is not said.)
2. **Change the performance metric.** A big no to accuracy; use the others (recall, precision, ROC curves) according to the problem in hand.
3. [01:59:55] **Try other algorithms.** Maybe not logistic regression but SVM or tree based models. SVM comes after the mid-term; tree based models start in the next class.

[01:59:55] A practical warning. Students discuss this in class and then forget it in their dissertation: they come with a problem without having checked the distribution of the class labels, and do not know whether the labels are imbalanced. This goes beyond the exam. The moment you get a problem, check the class balance; if it is not balanced, use an appropriate procedure to bring the balance.

[02:00:58] Also, when the data is cut into training and testing sets, make sure afterwards that the positive and negative classes (or all the classes, if multi-class) are well balanced in each. It has to be a practice whenever you work on a classifier. (The usual way is a stratified split, which keeps the same class proportions in both parts.)

### Practice exercise: two iterations of gradient descent (C slide 72)

[02:00:58] The same CGPA and IQ problem worked earlier, with new values: \(\alpha = 0.8\), \(\theta = (-0.1, 0.2, -0.5)\) and the regularization constant \(\lambda = 10\). Use gradient descent for two iterations and find the new \(\theta_0, \theta_1, \theta_2\). It is practice for the exam; ask if there is any difficulty.

[02:01:59] Her order for solving it with pen and paper, which she calls one of the simplest ways and handy for the exam (ink, numbered):

1. Work out \(h_\theta(x)\), that is \(\hat{y}\), for every row.
2. Find the error, \(\hat{y} - y\), for every row.
3. Multiply the errors by \(x_j\) and add up.
4. Update: \(\theta_j := \theta_j - \frac{\alpha}{m} \times\) (the result of step 3).

(With \(\lambda = 10\) the update also needs the penalty term, which she does not mention here.)

### Practice exercise: evaluation measures (C slide 73)

[02:03:00] Another problem, for evaluation: the cancer confusion matrix. Take TP, TN, FP and FN, compute all the measures, and try to interpret them. This too would be handy for the exam. (Worked out: TP 90, FN 210, FP 140, TN 9560. Precision \(90/230 = 0.391\), recall \(90/300 = 0.30\), F1 \(= 0.34\), specificity \(0.986\), accuracy \(96.5\%\), error rate \(3.5\%\).)

She asks to extend the class by a few minutes to cover one more topic.

### Question: the ROC table once more (C slide 63)

[Q] [02:03:30] A student asks her to explain again the last example, the area under the curve: how the positives and negatives were marked.

[A] [02:04:01] The x-axis is the false positive rate and the y-axis the true positive rate. [02:04:13] Say the data is cut at 0.93. Every instance with a score of 0.93 or above is called positive, and everything below it negative. That gives the predicted class, beside the actual class, so the four counts follow:

- [02:04:42] Actually positive and predicted positive: TP = 2.
- Actually negative and predicted negative: TN = 5.
- Actually negative but predicted positive: FP = 0.
- [02:05:28] Actually positive but predicted negative: FN = 3.

[02:05:51] Substituted in the equations, the TPR is 0.4 and the FPR is 0, which is the point (0, 0.4). [02:06:04] Repeat it for all the values until (1, 1).

[Q] [02:06:11] And then the graph can be drawn?

[A] [02:06:12] Yes. Each threshold gives a point; join the dots, and that gives the curve and the area under it. The same process helped to identify the actual threshold for the model, 0.85.

### Multi-class classification (C slides 74 and 75)

[02:06:34] The last topic of the module. Logistic regression so far was binary, always predicting the probability of the positive class. Real world problems mostly have more than two classes: good, better, best, or fair and excellent. How is a binary classifier extended to a multi-class one? There are two strategies.

### One versus all (C slide 76)

[02:07:38] The first is one versus all (OVA), also called one versus rest (OVR). Say there are three classes: triangle, square and cross. Each hypothesis (classifier) treats one class as positive and all the remaining data points as negative.

[02:08:39] That turns a multi-class problem into binary classification again:

| Hypothesis | Positive | Negative | What it learns |
| --- | --- | --- | --- |
| \(h^{(1)}\) | triangle | square, cross | the probability of triangle |
| \(h^{(2)}\) | square | triangle, cross | the probability of square |
| \(h^{(3)}\) | cross | triangle, square | the probability of cross |

So a three-class problem becomes three binary problems.

[Instructor asks] [02:09:39] Say a new data point \(x\) gives 0.2 for triangle, 0.7 for square and 0.1 for cross. Which class does it belong to? Square, because its probability is the highest.

[02:10:49] Scikit-learn runs one versus all by default for multi-class classifiers. With three classes, three hypotheses are learned, and the point is given the class with the highest probability. [check: this follows the slide's note. In current versions of scikit-learn, LogisticRegression handles several classes with one joint (multinomial, or softmax) model by default; one versus rest is asked for with `OneVsRestClassifier`.]

### One versus one (C slide 77)

[02:10:49] The second strategy is one versus one (OVO). It needs \(\frac{n(n-1)}{2}\) hypotheses. For 3 classes: \(\frac{3 \times 2}{2} = 3\). For 4 classes, one versus all needs 4 [02:11:51] and one versus one needs \(\frac{4 \times 3}{2} = 6\). With 3 classes both need three.

[02:11:51] How it works: again only binary classification, but each hypothesis leaves out a class altogether. (With more than three classes each one leaves out all but two.)

| Hypothesis | Positive | Negative | Left out |
| --- | --- | --- | --- |
| \(h^{(1)}\) | triangle | square | cross |
| \(h^{(2)}\) | cross | triangle | square |
| \(h^{(3)}\) | square | cross | triangle |

[02:12:52] She chooses the signs so that no class is positive twice: triangle was positive in the first, so it is negative in the second, and so on.

[02:12:52] The rest is the same. For a given \(x\), each hypothesis predicts the probability of its positive class. [on screen, ink: triangle 0.2, square 0.3, cross 0.5.] [02:13:55] The highest score is for cross, so the point belongs to the cross class.

[02:13:55] In real world problems one versus all is preferred over one versus one. In either case no multi-class problem is learned at the lower layer; binary classification is done repeatedly, and then the majority vote or the maximum score decides. (In one versus one the usual way is the vote: each hypothesis votes for one of its two classes, and the class with the most votes wins.)

### Summary of logistic regression (C slide 78)

[02:13:55] A sigmoid function is used to get a value like the one from linear regression, [02:14:57] but in the range 0 to 1. The cost function differs from linear regression: it is cross entropy. The objective is the same, to minimise the error. Gradient descent is then used to tune the values. For more on one versus all and one versus one, see the scikit-learn library's documentation. This is the end of the module.

### The notebook: cross-validation and metrics (`../lab/CV_and_Metrics_Interactive_Lab.ipynb`)

[02:14:57] She opens the notebook and scrolls through it quickly, without changing anything; it will be shared. The interactive sliders do not load on her screen, so only the saved plots are seen. It covers the same topics as the lecture, as practical learning.

[02:16:01] **Part 1, k-fold cross-validation.** The data has 3,000 rows, cut into five folds. In round one the first block of rows is for validation and the rest for training. (She says 0 to 500; five folds of 3,000 rows are 600 each, as the plot shows.) This is purely for the training phase; there would be another data set for testing. In each round the evaluation metrics are measured: accuracy, precision, recall, F1 score and the area under the curve. In Python each is a single line of code. [on screen: logistic regression on the synthetic fraud data with 5% fraud, plain 5-fold, no shuffle: accuracy 0.971 ± 0.005, precision 0.950 ± 0.027, recall 0.492 ± 0.059, F1 0.646 ± 0.053, ROC-AUC 0.861 ± 0.023. The folds hold 30, 39, 37, 29 and 28 positives.]

[02:17:04] **Part 2, one split against stratified k-fold.** The plot shows the mean of the values and their spread for each number of folds. [on screen: 30 single 80/20 splits give accuracies from 0.939 to 1.000; the k-fold estimates for k = 2, 3, 5, 10 and 20 are 0.977, 0.974, 0.975, 0.977 and 0.979, with a much smaller spread.] [check: her explanation of "stratified" is wrong. She says each data point is used for training and tested against the rest, then put back. Stratified k-fold means that every fold keeps the same proportion of each class as the whole data; the notebook says so, and advises it for classification, above all with rare classes.]

[Q] [02:17:56] A student begins to ask whether the rest can be taken [unclear: "in the list", perhaps "in the last" or "next" class].

[A] [02:17:56] It is over; she is only scrolling through the notebook.

[02:18:03] **Part 3, confusion matrix:** how the measures change when the four values change. [on screen: TN 980, FN 20, TP 0, FP 0: accuracy 0.980, precision, recall and F1 all 0, specificity 1.000, balanced accuracy 0.500.] **Part 4, ROC curves.** [on screen: logistic regression, AUC 0.786, with the current threshold marked as a red dot.] **Part 6, comparing models:** random forest and decision trees are not taught yet, but this shows how the accuracy changes across models. [on screen, 5% fraud, ranked by accuracy: logistic regression 0.972, random forest 0.964, decision tree 0.956, k-NN 0.953, a model that always says No 0.946, balanced logistic regression 0.860. The winner changes with the metric: precision k-NN, recall balanced logistic regression, F1 logistic regression, ROC-AUC random forest.]

[02:18:03] She asks for questions on logistic regression and repeats that many practice problems have been given: please do them. The lecture ends at 02:19:11.

---

## About the course and the exam

- [00:02:09] The mid-sem exam is close, with [unclear: "two" more lectures] before it. No date is given.
- [00:41:09] If the rules for extracting features are not given in an exam question, make your own assumption, state it, and go on. It is not wrong. [00:44:12] Repeated: different people may choose different features; state the assumptions and proceed. [00:44:31] They must fit the problem being solved.
- [00:43:44] Checking features for overlap (weight, height and BMI, say) is for the real world; she does not think an exam problem would need it.
- [00:31:23] The text pre-processing steps are "not part of ML"; they belong to information retrieval and were given as background.
- [00:52:03] A gradient descent problem on logistic regression, like C slide 45: "if you get such problem in exam", follow the linear regression procedure with the sigmoid in \(h_\theta(x)\).
- [01:47:47] An ROC problem "like this" (C slides 62 and 63) can be expected in the exam: instances, scores and actual classes are given, and the threshold is asked for.
- [01:57:51] C slide 65 (ROC table) is for practice with pen and paper, for the exam.
- [02:01:59] C slide 72 (two iterations of gradient descent, \(\alpha = 0.8\), \(\lambda = 10\)) is practice for the exam, with the four-step order given above.
- [02:03:00] C slide 73 (measures from the cancer confusion matrix) is practice for the exam.
- [01:59:55] Checking class balance goes "beyond exam": do it in every classifier project and in the dissertation.
- [01:59:55] What comes next: tree based models start in the next class; SVM comes after the mid-term.
- [02:14:57] This lecture ends Module 4 (C slide 80 names Module 5, the decision tree classifier, as next).
- No marks, dates or list of excluded topics are given in this lecture. (Week 5, 02:01:46: derivations and partial derivative steps are not asked in the exam.)
