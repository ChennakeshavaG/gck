## Part 1 of 6 (00:00:11 to 00:17:53)

This part looks back over lecture 4 before Naive Bayes is taught. The instructor asks the class to recall the statement of Bayes' theorem, with its hypotheses, and reads the formula off the slides. He flips through the lecture 4 slides (the proof, the manager and weather examples, the terminology, the flu example, Naive Bayes) and stops at conditional independence: its definition, the thunder and lightning example, and the product formula $P(X_1, \ldots, X_n \mid Y) = \prod_j P(X_j \mid Y)$. He then explains why Naive Bayes assumes conditional independence: it cuts the number of parameters from $2(2^n - 1) + 1$ to $2n + 1$. A student asks him to go over the count again, and he writes it out on slide 10. The part ends with two student questions, on where past data enters the formula and on what use Bayes' theorem has now that agents built on large language models exist. The greeting and an audio drop are left out. Slides 01 to 10 here are the same deck as week 4: 01 is the "Proof (Continuation)" slide, which week 4 did not put on screen; 02 is week 4 slide 06; 03 is week 4 slide 15; 04 is week 4 slide 16; 05 is week 4 slide 14; 06 is week 4 slide 09; 07 is week 4 slide 19; 08 is week 4 slide 20; 09 is week 4 slide 21; 10 is week 4 slide 23.

### Recalling the statement of Bayes' theorem

[00:00:22] [Instructor asks] What has been covered so far? [Class] A student answers that last week was Bayes' theorem [heard: "best theorem"]. [Instructor asks] What is the statement of Bayes' theorem?

[Q] [00:01:13] A student asks whether he means the formula.

[A] The formula is fine, but stating it means giving the hypotheses too. The instructor builds the statement with the class (nothing is shared yet; at 00:01:00 a file window is on screen while the deck is opened). There are $k$ events $E_1, E_2, E_3, \ldots, E_k$ that are mutually disjoint [Class: "exclusive"]. $A$ is any event, and the hypothesis on it is that $A$ is contained in their union,

$$A \subseteq E_1 \cup E_2 \cup \cdots \cup E_n.$$

[heard: "union equal to one ... A1 union, E2 union, EMF".] [Instructor asks] What is being computed? [Class] The probability of $E_i$ given $A$. It equals the probability of $A$ given $E_i$ times the probability of $E_i$, divided by a sum over $i = 1$ to $n$ [heard: "1 tree N"]; the total probability comes in the denominator:

$$P(E_i \mid A) = \frac{P(A \mid E_i)\,P(E_i)}{\sum_{i=1}^{n} P(A \mid E_i)\,P(E_i)}.$$

[Note for the writer: he says "mutually disjoint" events $E_1$ to $E_k$, then writes the union and the sum up to $n$. It is one list of events; use $n$ throughout, as the slide does (week 4 slide 02). The statement on that slide also asks $P(E_i) > 0$ and $P(A) > 0$.]

[00:02:26] [slide 01, then slide 02 from 00:02:30] He checks the slides are visible and reads the formula again. To remember how $P(A \mid E_i)$ is turned round into $P(E_i \mid A)$: the numerator $P(E_i)\,P(A \mid E_i)$ is just $P(A \cap E_i)$. The denominator, the sum over $i = 1$ to $n$ [heard: "I equal 20 N"] of $P(E_i)\,P(A \mid E_i)$, is the total probability of $A$:

$$P(E_i \mid A) = \frac{P(A \cap E_i)}{P(A)}, \qquad P(A) = \sum_{i=1}^{n} P(E_i)\,P(A \mid E_i).$$

### Where the class stopped: Naive Bayes and conditional independence

[00:03:08] [slides 02, 03, 04, 05, 06, 04, 03 in quick turns] Many problems were done last time. The class stopped at Naive Bayes [heard: "Nabis"], which is a very important one and is the topic for today. To use it, the events are assumed to be conditionally independent. Last time, for events $E_1, E_2, \ldots, E_n$ conditionally independent given $Y$, the class derived a formula that is different from the definition; he will show what was already done.

[00:04:20] In passing he says text classification will come later.

[00:04:50] [slide 07, then slide 08 from 00:05:02] Naive Bayes [heard: "Name-based classifier", "Navies"] assumes conditional independence among the input features. [Instructor asks] Can anyone recall the definition of conditional independence? Some examples were seen last time, and the definition is on the slide.

[Class] [00:05:41] A student recalls the rain and lightning example, and the example of flu, fever and a blood test: if lightning happens then thunder may happen, whether rain is there or not. The instructor agrees: independent of whether there is rain, if there is lightning there will be thunder. So

$$P(X \mid Y \cap Z) = P(X \mid Z),$$

and in the slide's notation $P(X \mid Y, Z)$, where a comma inside a probability means "and", that is, intersection. $X$ is independent of $Y$ once $Z$ is given, and that is what is called conditional independence. [Note for the writer: in the slide's thunder example, $X$ is thunder, $Y$ is rain and $Z$ is lightning: $P(\text{Thunder} \mid \text{Rain}, \text{Lightning}) = P(\text{Thunder} \mid \text{Lightning})$.]

### The product formula

[00:06:37] [slide 08; slide 09 from 00:06:54] From this definition the class derived a result last time. Suppose $X_1, X_2, \ldots, X_n$ are $n$ features that are conditionally independent given $Y$. For two of them, $X_1$ and $X_2$ before the bar mean $X_1 \cap X_2$:

$$P(X_1, X_2 \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y).$$

For $n$ events, the probability that $X_1$ and $X_2$ and ... and $X_n$ all happen together given $Y$ is a product, where $\prod$ means product:

$$P(X_1, X_2, \ldots, X_n \mid Y) = \prod_{j=1}^{n} P(X_j \mid Y) = P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y).$$

He stresses that this is the formula that will be used: in practice "conditional independence" means this, and only this formula is needed. (The proof was done in week 4 on slides 21 and 22.)

### Why conditional independence is assumed: counting parameters

[00:08:00] [Instructor asks] Last time he gave the reason for imposing conditional independence. Can anyone recall it? [Class] [00:08:35] A student says it reduces the complexity [heard: "Use the complexity"]. [00:08:37] Exactly: it reduces the time complexity, and the computational time becomes very small.

[00:08:42] [slide 10] He explains with the slide's question: how many parameters are needed to describe $P(X_1, \ldots, X_n \mid Y)$ and $P(Y)$? Assume each feature takes the value 0 or 1, and $Y$ also takes 0 or 1. Without conditional independence the count is

$$2(2^n - 1) + 1.$$

The $2^n$: $X_1$ can take 0 or 1, $X_2$ can take 0 or 1, and so on to $X_n$, so together the features take $2^n$ values. Because the total probability is 1, the last probability can be computed from all the others, so only $2^n - 1$ are needed. The factor 2 comes from $Y$, which also takes 0 or 1: there is one such set for each value of $Y$. And the plus 1 is for $Y$ itself.

[00:09:46] With the conditional independence assumption the count is only

$$2n + 1.$$

Because of the product, each factor $P(X_j \mid Y)$ needs only one number: if $P(X_1 = 0 \mid Y)$ is known, then $P(X_1 = 1 \mid Y)$ is immediately $1$ minus it. So there are $n$ numbers for $Y = 0$ and $n$ for $Y = 1$, which is $2n$, and one for $Y$, giving $2n + 1$. [00:10:52] The big number is reduced a lot. This is why conditional independence is used: the number of parameters is reduced, and so the computation and the time are reduced.

[Q] [00:11:35] A student says they did not understand the $2(2^n - 1) + 1$ and asks him to go over it.

[A] [00:12:35] [slide 10; all the ink on this slide is written from here on] He writes on the slide [on screen: beside the question, "$X_1$ 0, 1", "$X_2$ 0, 1", "$X_n$ 0, 1"; "(0, 1)" circled beside $P(Y)$; $P(X_1, \ldots, X_n \mid Y)$ underlined]. If the features are binary, $X_1$ takes two values, $X_2$ takes 0 or 1, and $X_n$ takes 0 or 1. So in total they take $2 \times 2 \times \cdots \times 2$, $n$ times, that is $2^n$ values. But one of these probabilities can be computed from the rest, because the total probability is 1: it is 1 minus the others [on screen: "$1 - [\;]$" under a boxed "$2(2^n - 1) + 1$"]. So there are $2^n - 1$, not $2^n$.

[00:13:35] For $Y = 0$ there are $2^n - 1$, and for $Y = 1$ there are also $2^n - 1$, so he multiplies by 2. He adds 1 because $Y$ also takes two values, 0 and 1, and that has to be counted too [on screen: a circled note in the top corner, "Y: 0, 1"; a tick after the printed $2(2^n - 1) + 1$].

With conditional independence the joint probability becomes $P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid Y)$ [on screen: "$= P(X_1 \mid Y)\,P(X_2 \mid Y) \cdots P(X_n \mid X)$", with $P(X_1 \mid Y)$ circled; the last factor is written with $X$ after the bar where $Y$ is meant]. [00:14:38] Take one factor: if $X_1$ takes 0 given $Y$, the probability that $X_1$ is 1 given $Y$ follows at once:

$$1 - P(X = 0 \mid Y) = P(X = 1 \mid Y),$$

and the same the other way [on screen: "0 1" under $P(X_1 \mid Y)$, and this line]. So for each feature only one value is calculated, and with $n$ features that is $n$. This is for one value of $Y$; for $Y = 0$ and $Y = 1$ it is $2n$; and again one for $Y$, so $2n + 1$ [on screen: "$2n + 1$" written large beside the printed $2n + 1$, which is underlined twice]. He points out the big difference in the computations, and says this is why conditional independence is assumed.

[Note for the writer: the counts are right. The slip in the ink: the last factor should be $P(X_n \mid Y)$. On the "plus 1": $Y$ takes two values, but only one number is needed, $P(Y = 1)$, since $P(Y = 0) = 1 - P(Y = 1)$; the instructor says "Y can take two values, so that also I have to count it", which makes it sound like two. The slide's red line says the extra 1 is the prior $P(Y)$. Check: $2(2^n - 1) + 1 = 2^{n+1} - 1$, which is the number of free probabilities in the full joint distribution of $n + 1$ binary variables, as it should be. Examples: $n = 3$ gives 15 against 7; $n = 10$ gives 2047 against 21. Earlier, at 00:08:42, he says "it is 2 to the power N actually" while counting; that is the number of combinations of the features, before the 1 is taken off.]

### Questions: past data, and Bayes' theorem in the age of agents

[Q] [00:15:37] A student asks: Bayes' theorem is used in machine learning for predicting, so where is the past historical data defined in the formula?

[A] Exactly, that is what comes next: he will show examples right now. (The next slides, from 00:17:58, are the Naive Bayes steps and the spam example, where the probabilities are counted from a table of past emails.)

[Q] [00:16:37] Another student asks "can you explain this?" while the first student's audio has dropped; the question is not taken up.

[Q] [00:16:45] The first student, audible again, asks: there are already agents and agent tools used for prediction and modelling, built on OpenAI models and other large language models (LLMs). In the current situation, how important is the Bayes algorithm, and what is its use?

[A] The instructor says he cannot answer this: he knows of agentic systems but is not familiar enough with them. He will show sample use cases at an elementary level, and says it is a very good question. The student thanks him.

[00:17:53] The part ends here, as the instructor moves on to the Naive Bayes classifier slide (slide 11 from 00:17:58).
