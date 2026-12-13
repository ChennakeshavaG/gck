## Part 6 of 6 (01:35:22 to 02:00:09)

This part is the second half of the new deck, "Session 5". The instructor finishes the idea of a random variable with three examples (one die, two dice, a coin), names the two types of random variable (discrete and continuous), and separates a random variable from its probability distribution, working out $P(X = 1)$ for one die, for two dice and for a coin on a blank slide he added. Students ask several questions on what $X = 1$ means. He then gives the two conditions a discrete probability function must meet, the discrete uniform distribution, and the driving test example, which he checks is a valid probability function. He ends with mathematical expectation, writing out $E(X)$ for one die, and stops there because he has another class. The slides on screen are 28 to 34. The part opens mid-explanation of slide 28, carried on from part 5.

### A random variable: one die, two dice, a coin

[01:35:22] [slide 28] The instructor throws a die. The sample space contains the values that can come up: 1, 2, 3, 4, 5 or 6, any one of the numbers [on screen: ink on slide 28, "Throw a die" and $S = \{1, 2, 3, 4, 5, 6\}$]. He reads the definition again: a random variable is a variable that assumes numerical values associated with the random outcome of an experiment. He calls the random variable $X$ and writes $X = 1$, $X = 2$, $X = 3$, $X = 4$, $X = 5$, $X = 6$ down the slide [on screen: the six values joined by a brace, "Random var." underlined]. Here he associates each outcome directly with the same number, since the outcomes of a die are already numbers.

[01:36:30] Then he throws two dice.

[Instructor asks] How many values will the random variable take, when a die is thrown two times?

[Class] Students call out "two", "six", "zero", "two power n", and then "thirty-six".

[01:36:52] The instructor first says "2 to the power N, no", then works it out: each of the six faces of the first die, 1, 2, 3, 4, 5, 6, can be combined with each of the six faces of the second [on screen: two rows "1 2 3 4 5 6" joined by lines, and "36" circled], so there are 36 outcomes and $X$ can take 36 values. The outcomes are pairs such as $(1, 1)$, $(1, 2)$ and $(2, 1)$ [on screen: "2 dice", $(1, 1)$ circled with an arrow to 1, "36" circled, and a short list $(1, 2) - 3$, $(2, 1) - 4$ under a brace].

[Note for the writer: two dice give $6 \times 6 = 6^2 = 36$ outcomes; in general $n$ dice give $6^n$. $2^n$ is the count for $n$ coins (two outcomes each), so the "2 to the power N" called out here does not fit dice. The instructor drops it and settles on 36.]

[01:37:27] He stresses that a pair like $(1, 1)$ is an outcome and is not itself the random variable. The random variable assigns a number to each outcome: he calls $(1, 1)$ "1", the next "2", the next "3", "4" and so on. A random variable is a variable that assumes numerical values, so a number has to be assigned. For one die the outcomes were already numbers, so he assigned the same numbers; for two dice he assigns 36 numerical values, one per outcome. $(1, 2)$ and $(2, 1)$ are different outcomes and get different numbers: in $(1, 2)$ the first die shows 1 and the second shows 2, and in $(2, 1)$ the other way round.

One more example: throwing a coin. The outcomes are head or tail, which are not numbers, so numerical values must be assigned: 1 to one side and 0 to the other [on screen: "Head, Tail" and "X: 0 1" at the bottom left, "Coin" underlined at the bottom right]. So the coin gets two numerical values and two dice get 36.

[01:38:30] To sum up: for each outcome of a random experiment, a numerical value is associated with it, and that is a random variable.

### Two types: discrete and continuous

[01:38:30] [slide 28, then slide 29 from 01:39:00] There are two types of random variable: discrete and continuous. The instructor describes a discrete random variable as taking integer values, countable ones such as 5, 6 and so on. All the examples so far (one die, two dice, a coin) are discrete, because they are just numbers.

[Note for the writer: the slide's definition is the precise one: a discrete random variable takes a countable number of values. They are often integers, but need not be; what matters is that they can be listed. The slide's examples are the number of steps to the top of a tower and the number of heads when two coins are tossed together.]

[01:39:30] [slide 29] A continuous random variable takes real numbers, not just integers: weight, height, temperature and so on. For example, the probability that a person has a height of 130.6 centimetres [unclear: "130. 6 centimetre"; possibly 136 cm, and "the fireman" is probably "a person"]: such values are real numbers. The class will study discrete and continuous random variables in depth later; both are very important. Today the class concentrates only on discrete probability distributions.

### A random variable and its probability distribution are different

[01:39:30] [slide 29, then slide 30 from 01:40:12, slide 28 from 01:40:50] The instructor says a random variable and a probability distribution are two different things. [01:40:32] A random variable comes from the outcomes of a random experiment, the elements of the sample space: for one die, 1, 2, 3, 4, 5, 6. Each outcome is associated with a numerical value; the same is done for two dice or any other random experiment. That is the random variable. Then, for each value of the random variable, $X = 1$, $X = 2$, $X = 3$, $X = 4$, $X = 5$, a probability can be associated.

[Instructor asks] Throwing one die, what is $P(X = 1)$, the probability that the outcome is 1?

[Class] One student says one by thirty-six, another says 1, and several say one by 6.

[01:41:38] The instructor answers $\frac{1}{6}$. In the same way all of them are $\frac{1}{6}$: $P(X = 2) = \frac{1}{6}$, $P(X = 3) = \frac{1}{6}$, and so on.

[Q] [01:41:50] A student asks whether, with two dice, this is the probability of getting one on both.

[A] No: this question is only for one die. The same can be asked for two dice too.

[01:41:59] The instructor adds that a random variable need not be defined only by numbering the outcomes one by one. For example, throwing two dice, $X$ can be the sum: the probability that the sum you get is $k$ [on screen: later written on slide 29 as "$P(X = \text{Sum})$"].

[Q] [01:42:31] [slide 29 from 01:42:14] A student says they are a little confused: one die gives 1, 2, 3, 4, 5, 6, and each event should be associated with the random variable, so the probability of getting one is the random variable being 1. For two dice, each event in the sample space would have to be associated with one value of the random variable. Is that right?

[A] Yes: each one is associated with one number. The random variable is a function, and you give it values.

[Q] [01:43:25] The same student asks: rather than asking "what is the probability of getting $(1, 1)$ when two dice are thrown", can we simply ask "what is the probability that the random variable $X$ is 1"? Is it another way of saying the same thing?

[A] Exactly.

### Worked on a blank slide: two dice and a coin

[01:43:41] [slide 31] The instructor writes the outcomes of two dice on a blank slide he added: $(1, 1)$; then $(1, 2)$, $(2, 1)$; then $(1, 3)$, $(3, 1)$, $(2, 2)$; then, for a total of 5, $(1, 4)$, $(2, 3)$, $(3, 2)$, $(4, 1)$; and so on. One could write $X = 11$ for $(1, 1)$, but a random variable is always taken to be a numerical value, so he associates 1 with $(1, 1)$, 2 with the next, 3 with the next, 4, 5 and so on [on screen: "Two dice." and a list $(1, 1) - 1$, $(1, 2) - 2$, $(2, 1) - 3$, $(1, 3) - 4$, $(2, 2) - 5$, $(3, 1) - 6$, then $(1, 4)$, $(2, 3)$, $(3, 2)$, $(4, 1)$ without numbers yet, each "$= X$", and "36" circled at the bottom]. So $X = 1$ is the outcome $(1, 1)$, $X = 2$ is the next outcome, and so on. This is a function defined on the outcomes of the random experiment, and its values are all numbers.

[Note for the writer: on the slide the order is $(1, 1)$, $(1, 2)$, $(2, 1)$, $(1, 3)$, $(2, 2)$, $(3, 1)$, a slightly different order from the one he says aloud, but both go through the outcomes by their sum (2, then 3, then 4, then 5). The order is only a labelling and changes nothing.]

[Instructor asks] [01:44:45] What is $P(X = 1)$ here, where 1 is the number associated with $(1, 1)$?

[Class] One by thirty-six.

[01:45:17] There are 36 outcomes, so $P(X = 1) = \frac{1}{36}$ [on screen: $P(X = 1) = \frac{1}{36}$, underlined]. This is the probability distribution. The random variable is a function; the probability is then defined on the values the random variable takes: the probability that it takes 1, that it takes 2, and so on.

The coin again: call tail 1 and head 0 [on screen: "Tail 1", "Head 0"]. Then $P(X = 1)$, the probability that a tail occurs, is $\frac{1}{2}$, and $P(X = 0)$ is also $\frac{1}{2}$ [on screen: $P(X = 1) = \frac{1}{2}$, $P(X = 0) = \frac{1}{2}$]. [01:46:04] The assignment of numbers is the random variable; these probabilities are the probability distribution. The two must not be confused.

Checked: $P(X = 1) = \frac{1}{36}$ for one of 36 equally likely outcomes, and $\frac{1}{2}$ for each side of a fair coin.

[Q] [01:46:20] A student asks whether $P(X = 1)$ is $\frac{6}{36}$.

[A] No. The instructor is not counting how many ones occur. He assigns one number to one outcome: $P(X = 1)$ is the probability that this one outcome occurs, which means both dice show 1, the first die shows 1 and the second die shows 1. It is not about how many ones there are. These numbers are being assigned; that assignment is the function.

[Note for the writer: $\frac{6}{36}$ would be the probability that the first die (or the second) shows a one, since 6 of the 36 pairs start with 1. That is a different event. With the labelling used here, $X = 1$ names the single outcome $(1, 1)$, so its probability is $\frac{1}{36}$.]

[Q] [01:47:18] A student asks whether the numbers could just as well be 100, 101, 102, so it is not necessary to start from 1.

[A] Anything can be assigned; this is only a notation, because the random variable is a function.

### Discrete probability distributions: the two conditions

[01:47:38] [slide 30 from 01:47:30] The instructor turns to the probability distribution: a probability for a random variable. He reads the slide: the probability distribution for a random variable describes how probabilities are distributed over the values of the random variable. To check that a function given on a random variable is a probability distribution, check two conditions:

$$f(x) \ge 0,$$

$$\sum f(x) = 1,$$

that is, each value of the function is at least 0, and all the probabilities added together give 1. These are the two things to check. (Later, at 01:51:30, he writes "$1 \ge$" in front of the first condition on this slide, making it $1 \ge f(x) \ge 0$.)

### The discrete uniform distribution

[01:48:00] [slide 30, then slide 32 from 01:48:26] Suppose there are $n$ outcomes [heard: "N things", "N events"], and the probability of each is $\frac{1}{n}$. That is called the uniform probability. For example, throwing a die: $X = 1$, $X = 2$, $X = 3$, $X = 4$, and so on, each with probability $\frac{1}{6}$, because there are 6 outcomes. This is the uniform probability distribution: $f(x) = \frac{1}{n}$, where $n$ is the number of values the random variable can take, and here $f(x) = \frac{1}{6}$ for $x = 1, 2, 3, 4, 5, 6$.

### Example: a driving test

[01:48:45] [slide 33 from 01:49:08] A student takes one, two or three attempts to pass a driving test, with probability function

$$f(x) = \frac{4 - x}{6}, \qquad x = 1, 2, 3.$$

The question is whether this is a probability function, a probability distribution. The random experiment is a student being tested for driving, and it has three outcomes: the student passes at the first attempt, at the second, or at the third. The random variable takes 3 values: $X = 1$ means the student passes at the first attempt itself, and so on.

[01:50:08] [slide 34 flashed on screen for a few seconds at 01:49:52, then slide 33 again] He works out each value:

$$P(X = 1) = \frac{4 - 1}{6} = \frac{3}{6} = \frac{1}{2},$$

$$P(X = 2) = \frac{4 - 2}{6} = \frac{2}{6} = \frac{1}{3}.$$

[Q] [01:50:41] A student asks where the formula came from.

[A] It is given in the problem: $\frac{4 - x}{6}$ is given.

[01:50:54] The three outcomes are given too: the student can pass at the first, second or third attempt. So for the third attempt,

$$P(X = 3) = \frac{4 - 3}{6} = \frac{1}{6}.$$

How do we know this is a probability distribution? First condition: every value is greater than or equal to 0 and less than or equal to 1 [on screen: "$\le 1$" beside each of the three values on slide 33; and at 01:51:30 a short switch to slide 30, where he writes "$1 \ge$" before $f(x) \ge 0$]. Second condition: adding all the probabilities must give 1:

$$\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3 + 2 + 1}{6} = \frac{6}{6} = 1.$$

[heard: "6-3. Plus 2 + 1", for the common denominator 6 and the numerators 3 + 2 + 1.] So adding all the probabilities gives 1, and this is a valid probability distribution.

Checked: right. $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3}{6} + \frac{2}{6} + \frac{1}{6} = 1$, and each value lies between 0 and 1.

[01:51:55] In the exam too, a function like this will be given. Put each value of the random variable ($X = 1$, $X = 2$, $X = 3$) into it, check that each result is at least 0 and at most 1, and check that all the probabilities add to 1. That is why it is a probability distribution.

[Q] [01:52:57] [slide 34 from 01:52:44, slide 33 again from 01:53:04] A student asks how to get the probability distribution function in the first place. The student adds that since this is about a probability distribution function it must be for discrete values, not a continuous random variable, and they do not know how to get this function for any event.

[A] It depends on the situation: throwing a die, for example, gives the uniform distribution. Continuous ones are not being discussed here. How to choose the probability distribution function for a given situation is an in-depth study the class will do later. There are many distributions, and the class will study them all: binomial, Poisson, the normal distribution (a continuous distribution), Student's t distribution. Building a probability distribution from scratch is difficult, so ready-made probability distribution functions exist (binomial, Poisson and many more), and one has to see which one fits the problem. The student says it has to be looked at case by case; the instructor agrees, and says this is something to practise.

### Mathematical expectation

[01:55:01] [slide 34 from 01:54:56] Next, mathematical expectation. Expectation means average, or mean: all the same thing.

[01:55:07] A student says "Sir, I have a question", but does not go on, and the instructor continues.

[01:55:12] Given a random variable $X$, its expectation is the sum, over all values $x$ of the random variable $X$, of $x$ times $f(x)$, where $f(x)$ is the probability distribution function:

$$E(X) = \mu = \sum_{x} x\, f(x)$$

[on screen: ink beside the slide's formula, $\sum x\, f(x)$, then at the top right $\sum_{x \in X} x\, f(x)$ with an arrow from $f(x)$ to "Prob dist fn"].

The example is throwing one die [on screen: "One die" underlined]. The random variable can take six values here. So

$$E(X) = 1 \cdot P(X = 1) + 2 \cdot P(X = 2) + 3 \cdot P(X = 3) + 4 \cdot P(X = 4) + 5 \cdot P(X = 5) + 6 \cdot P(X = 6),$$

where $P(X = 1)$ is $f(1)$, and so on: these are the values the random variable can take, each times its probability.

[Instructor asks] [01:56:19] Throwing a die, what is $P(X = 1)$?

[Class] One by 6.

[01:57:03] Each probability is $\frac{1}{6}$, a uniform probability. Taking $\frac{1}{6}$ out as a common factor:

$$E(X) = (1 + 2 + 3 + 4 + 5 + 6) \times \frac{1}{6}$$

[on screen: this line, underlined, at the bottom left of slide 34]. This is the expectation of $X$, and it can be simplified. Now one can see why average, mean and expectation are one and the same: this is taking the average of the six numbers [heard: "the five or six numbers"], adding them and dividing by 6.

[Note for the writer: the instructor stops before the number. $E(X) = \frac{21}{6} = 3.5$. Note that 3.5 is not a face of the die: the expected value need not be a value the random variable can take. For the driving test on slide 33, not computed in class, $E(X) = 1 \cdot \frac{1}{2} + 2 \cdot \frac{1}{3} + 3 \cdot \frac{1}{6} = \frac{3 + 4 + 3}{6} = \frac{5}{3} \approx 1.67$ attempts.]

[01:57:14] He stops here and will continue with mathematical expectation and variance in the next class; he has another class now. The rest of slide 34 is not discussed in this lecture: $E(aX) = aE(X)$, $E(X + b) = E(X) + b$, the open question "Therefore, $E(aX + b) = ?$", $E(X/Y) \ne \frac{E(X)}{E(Y)}$, and $E(X \cdot Y) \ne E(X) \cdot E(Y)$ unless $X$ and $Y$ are independent. [Note for the writer: the answer to the slide's question is $E(aX + b) = aE(X) + b$.]

### Questions at the end, and logistics

[Q] [01:58:03] A student asks the instructor to upload this deck (the PPT); it has not been uploaded yet.

[A] He will upload this fifth deck.

Logistics: the Session 5 slides are not yet uploaded; the instructor says he will upload them. Expectation and variance continue next class.

[Q] [01:58:34] A student asks what small $x$ stands for: is it a value?

[A] It is a value, the value the random variable takes. He can also write it as $X = x$: the sum is $x$ times $P(X = x)$ [on screen: "$X = x$" and "$P(X = x)$" added above the circled formula at the top right of slide 34]. If the notation $x f(x)$ is confusing, write it this way; $x f(x)$ is the notation people usually prefer.

$$E(X) = \sum_{x} x\, P(X = x)$$

[Q] [01:59:05] The student checks: so small $x$ is the random variable and capital $X$ is the expected value?

[A] No: capital $X$ is the random variable, and $E(X)$ is the expectation of the random variable $X$ that is being calculated. Small $x$ is a value it takes.

[Q] [01:59:24] The student asks the instructor to repeat the example from the start of the lecture, the $2(2^n - 1) + 1$ count of parameters (slide 10).

[A] He has another class now. He will start the next class with it; or the student can send him an email, and he will explain it neatly and send it back.

[02:00:00] The instructor thanks the class and the lecture ends. (End of the transcript.)
