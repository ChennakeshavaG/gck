# Transcript: ISM lecture 7 (Introduction to Statistical Methods, week 7, 2026-12-12)

The recording made readable, one part per input part. Two decks can be on screen. "S6 slide N" is page N of the week 6 deck ("Session 6, Probability Distributions", week-06/slides-annotated.pdf); "S7 slide N" is page N of the week 7 deck ("Contact Session 7, Sampling Distribution", week-07/slides-annotated.pdf). Slides were matched against the recording's own picture. People appear as "the instructor" and "a student".

## Part 1 of 3 (00:00:31 to 00:40:19)

A recap of the Bernoulli and binomial distributions, then the Poisson distribution, all from the week 6 deck: when to use it, its formula, its mean and variance, and four worked examples (3% defective units, defective book bindings by binomial and by Poisson, calls at a consultant's switchboard, calls at a college switchboard). Along the way he explains what "at least" and "at most" mean and why the complement is needed when the number of trials is unknown. The greeting and the opening of files are left out.

### Recap: the Bernoulli distribution

[00:02:37] [S6 slide 19 once the deck is open] [Instructor asks] Which distributions were studied last time? [Class] Bernoulli and binomial.

[00:02:47] The Bernoulli distribution is the simplest one. Its conditions: there is only one trial, and there are only two outcomes, success or failure, one or zero. If the probability of success is $p$, the probability of failure is $1 - p$, because the total probability must be one.

[00:03:45] $X$ is the number of successes, which can only be 0 or 1. The formula is

$$p(x) = p^x q^{1-x}, \quad x = 0, 1.$$

When $x = 0$, $p^0 = 1$, so the value is $q = 1 - p$, the probability of failure. [Instructor asks] What are the mean and the variance? [Class] The mean is $p$ and the variance is $pq$.

### Recap: the binomial distribution

[00:04:50] [S6 slide 22] The binomial distribution is a discrete probability distribution. It is the same thing with $n$ trials instead of one: out of $n$ trials, what is the probability of $x$ successes? The number of trials is finite. Each trial is a Bernoulli trial with two outcomes; restrict yourself to one trial and you have the Bernoulli distribution. The probability of success is the same $p$ in every trial: it is not one value in the first trial and another in the second. So the probability of failure in each trial is $q = 1 - p$.

[00:05:55] The probability of $x$ successes out of $n$ trials is

$$p(x) = \binom{n}{x} p^x q^{n-x}, \quad x = 0, 1, \ldots, n, \qquad \binom{n}{x} = \frac{n!}{(n-x)!\,x!}.$$

The part $p^x q^{n-x}$ comes from the Bernoulli trials. He says this formula must be remembered. [Instructor asks] Why can $x$ not exceed $n$? He answers: there are only $n$ trials, so there can be at most $n$ successes. There can be 0 successes (total failure), one, two, and so on up to $n$.

[00:06:57] [S6 slide 23] The expected value was derived last time: $E[X] = np$, the number of trials times the probability of success (for Bernoulli it is just $p$). The variance is $npq$ (for Bernoulli it is $pq$).

### The Poisson distribution: when to use it

[00:07:59] [S6 slide 34] The Poisson distribution suits rare events, where the probability of occurrence $p$ is very small and the number of trials $n$ is very large. The binomial distribution can also be approximated by the Poisson distribution when $n$ tends to infinity. "Large" is a vague word, so a rule is given: $n \ge 100$ counts as large.

[00:09:03] At the same time $p$ must be very small. That is secured by asking for $np \le 10$.

[00:09:41] A random variable $X$ has the Poisson distribution if its probability mass function is

$$p(x) = \frac{e^{-\lambda} \lambda^x}{x!}, \quad x = 0, 1, 2, 3, \ldots$$

[Instructor asks] In the binomial distribution $x$ stops at $n$. Why is no last number fixed here? [Class] Because $n$ can be infinite. [00:10:17] Yes: the number of trials is not restricted. The rule of thumb is for when $n$ is known ($n \ge 100$). If you do not know beforehand how many trials there are, you can also use the Poisson distribution; an example comes later.

### Example: 3% of units are defective

[00:10:17] [S6 slide 35, "Example 5"] 3% of the electronic units made by a company are defective. Find the probability that in a sample of 200 units fewer than two are defective. The probability of a defective is small, $p = 3/100 = 0.03$. [00:11:20] By the rule $n$ must be at least 100, and here $n = 200$.

[00:11:27] The formula has a parameter $\lambda$, and it has to be found. From the statement of the approximation ($n \to \infty$, $p \to 0$ such that $\lambda = np$), multiply $n$ and $p$:

$$\lambda = np = 200 \times 0.03 = 6.$$

[Q] [00:12:52] A student asks whether $\lambda$ is the expectation here.

[A] [00:12:56] For now it is only a number used to compute the probabilities. The expectation of the Poisson distribution can be computed too, and it turns out to be $\lambda$; that will be seen later.

[00:12:56] [Instructor asks] "Less than two are defective" means which values of $X$? [Class] Zero and one.

[00:13:48] [Instructor asks] What is $0!$? [Class] One. So

$$P(X < 2) = P(X = 0) + P(X = 1) = \frac{e^{-6} 6^0}{0!} + \frac{e^{-6} 6^1}{1!} = e^{-6} + 6e^{-6}.$$

[00:14:15] $e^{-6}$ can be taken out as a common factor. Its value from a calculator is 0.00247; if the calculator only gives $e^6$, compute $1/e^6$. Multiply by 6 for the second term and add the two. The slide gives $0.00247 + 0.0148 = 0.01727$. [check: $e^{-6} = 0.0024788$, so $7e^{-6} = 0.01735$. The slide's 0.01727 comes from cutting the digits early.]

[00:15:20] So for a large number of trials (here $n = 200$) with $np < 10$ (here 6), the Poisson distribution is used.

### Mean and variance of the Poisson distribution

[00:15:20] [S6 slide 36] The mean is stated, not derived: he says the derivation is out of scope for this course, though not very difficult, and anyone interested can find it in the statistics book. The mean is $\mu = \lambda$. It fits with the binomial: the binomial mean is $np$, and $\lambda$ was computed as $np$.

[00:16:32] Be careful with the variance. It is not $npq$. Here the variance is also $\lambda$, so the standard deviation is $\sigma = \sqrt{\lambda}$. Remember this: if asked for the mean of a Poisson random variable, find $\lambda$; if asked for the variance, it is $\lambda$ too, where the binomial has $npq$.

[Q] [00:17:22] A student asks whether this is because $q = 1 - p$ becomes approximately one.

[A] [00:17:31] Yes. To compute it you go through the basic formula, $\sum x^2 P(x) - \mu^2$, with $P(x) = e^{-\lambda}\lambda^x / x!$, and the result comes out as just $\lambda$, that is $np$, and not $npq$. The derivation is not done here.

[Q] [00:18:28] A student says $\lambda$ is still not clear: the formula is fine and the value can be calculated, but what does the value represent in the experiment?

[A] [00:18:32] [back to S6 slides 35 and 34] $\lambda$ is the number of trials (200) times the probability of success (0.03). [00:19:10] As for the meaning: the binomial distribution can be used for a large $n$ too, but the computation becomes difficult, and sometimes the number of trials is not known. So the binomial is approximated by the Poisson. The mean of the binomial is $np$, and that is taken as the parameter. As $n$ tends to infinity and $p$ tends to 0, $np = \lambda$ stays constant, so when the expectation is computed it naturally comes out as $\lambda$.

[Q] [00:20:33] The student checks: so if $n$ tends to infinity, the average is $\lambda$?

[A] [00:20:42] Exactly, that is the correct understanding.

[Q] [00:20:51] A student asks whether, with $n = 1$, either distribution, binomial or Poisson, would approximate the Bernoulli distribution.

[A] [00:20:58] He agrees and says a coming problem will show it. [check: this is right for the binomial, which with $n = 1$ is exactly Bernoulli. It is not right for the Poisson, which needs a large $n$ and gives a positive probability to 2, 3, and so on. The next problem compares binomial and Poisson at $n = 100$; it does not deal with $n = 1$.]

### Example: defective book bindings, by both distributions

[00:21:01] [S6 slide 37, "Example 6"] 5% of the books bound at a certain bindery [heard: "binary"] have defective bindings. Find the probability that 2 of 100 books are defective, first by the binomial formula, then by the Poisson approximation. This is a border case, since $n = 100$ is exactly where "large" starts, so both can be used, and the class can see whether they give nearly the same value.

[00:22:16] $\mu = np = 100 \times 0.05 = 5$.

[00:22:37] By the binomial distribution. Do not be confused by the word "success": here a defective book is called a success. Each book checked is one trial, so there are 100 trials, and exactly 2 successes are wanted:

$$\binom{100}{2} (0.05)^2 (0.95)^{98} = 0.081.$$

[00:23:40] Nothing is wrong with using the binomial when $n$ is known, even for 200, but the Poisson is enough.

[00:24:42] By the Poisson distribution, $\lambda = 100 \times 0.05 = 5$ and $x = 2$:

$$\frac{e^{-5} 5^2}{2!} = 0.084.$$

[Instructor asks] What is the difference? [Class] 0.003. [00:25:38] A very small difference, even at the border case. As $n$ gets larger the difference gets smaller still.

### Example: calls at a consultant's switchboard, with no n given

[00:25:38] [S6 slide 38, "Example 7"] This is another type of example for the Poisson [heard: "Verizon"] distribution. The switchboard of a consultant's office receives on average 0.6 calls per minute. Find the probability that (a) in a given minute there is at least one call; (b) in a four-minute interval there are at least three calls.

[00:26:42] [Instructor asks] What is missing here? [Class] $p$ is not given; the mean is given instead. [Instructor asks] And one more thing? The total number of trials is not given either.

[00:27:44] It cannot be given: nobody can say beforehand how many phone calls will come. In this situation the Poisson distribution has to be used. So there are two situations for it. One: $n$ is large and $p$ small, that is $n \ge 100$ and $np \le 10$. Two: the number of trials is not known, and you treat it as infinite.

[00:28:46] $np$ is not available, but $n$ was only needed to compute $\lambda$, and $\lambda$ is the mean. The mean is given: 0.6. So the number of trials is not needed.

[00:29:02] [S6 slide 39] The time matters. In place of $\lambda$ put $\lambda t$, where $t$ is the length of the time interval:

$$p(x, \lambda t) = \frac{e^{-\lambda t} (\lambda t)^x}{x!}.$$

For one minute the average is just 0.6, but in two or four minutes the average number of calls is larger, so you multiply accordingly. (a) Here $t = 1$, so $\lambda t = 0.6$. The slide: $P(X \ge 1) = 1 - P(0) = 1 - e^{-0.6} = 0.4512$.

[00:30:03] (b) Here $t = 4$, because 0.6 is the average per minute and the interval is 4 minutes: $\lambda t = 0.6 \times 4 = 2.4$. $t$ can be any number of minutes: 6, 60, 300, or all the minutes in a day.

[Q] [00:31:27] A student asks what counts as a trial here. Is every interval, such as one minute, a trial?

[A] [00:31:37] He first says it can be taken like that, then corrects himself: every call is a trial, not every minute. [00:31:50] How many calls there will be in total is what is not known. If that number were given, the binomial could be used.

[Q] [00:32:11] A student asks whether $t$ is needed only in problems about a time duration.

[A] [00:32:33] Yes. When $n$ is not given and only the average is given, $t$ comes into the picture.

### "At least", "at most", and why the complement is needed

[00:32:49] [S6 slide 39, he writes on it] "At least" and "at most" need care. [Instructor asks] Does "at least $k$" mean $\ge k$ or $\le k$? [Class] Greater than or equal to. [00:33:33] At least $k$ is $P(X \ge k)$; at most $k$ is $P(X \le k)$.

[00:34:02] At least three calls is $P(X \ge 3)$. This cannot be computed directly, because the total number of trials is unknown. If it were 200, you could add $P(X=3) + P(X=4) + \cdots + P(X=200)$. Here there is no last term. So use the complement:

$$P(X \ge 3) = 1 - P(X < 3) = 1 - [P(0) + P(1) + P(2)].$$

The slide gives 0.4303.

[00:35:04] In the binomial, "one minus" is a convenience: it shortens the computation. Say there are 200 trials and $P(X \le 199)$ is asked. You at once turn it into $1 - P(X = 200)$, one term, since adding $P(X=0)$ to $P(X=199)$ is tedious. [00:36:06] With the Poisson distribution there is no way round it: you must use the complement, because the total number of trials is not known.

[Q] [00:36:31] A student says the Poisson distribution applies when the probability is very small, but here the probability is 0.45 or 0.43, almost half.

[A] [00:36:45] There are two scenarios. In the first, the number of trials is known, and the condition that $p$ is very small is imposed. In the second, $n$ is taken as infinite, so with $np \le 10$ the condition is met by itself and you do not have to worry about it. Also, 0.43 is not the probability of success in one trial. It is $P(X \ge 3)$, the sum of $P(X=3)$, $P(X=4)$, $P(X=5)$ and so on. [00:38:41] The condition is about the probability in a single trial.

### Example: calls at a college switchboard

[00:38:47] [S6 slide 40, "Example 8"] Telephone calls enter a college switchboard [heard: "college score"] at an average of two for every three minutes. What is the probability of five or more calls in a nine-minute period? Five or more is "at least 5" [he says "at most 5"; the slide and his formula are "at least"]. So compute $1 - P(X < 5) = 1 - [P(0) + P(1) + P(2) + P(3) + P(4)]$. The only new thing is $\lambda$.

[00:39:49] [Instructor asks] How is it calculated? [Class] A student: first find the rate per minute, then multiply by 9. Two calls in three minutes is $2/3$ per minute, and

$$\lambda t = \frac{2}{3} \times 9 = 6.$$

The slide gives $P(X \ge 5) = 1 - P(X \le 4) = 0.715$.

[Q] [00:40:10] A student asks whether this should be called $\lambda t$ and not $\lambda$.

[A] [00:40:13] Yes: $\lambda$ is $2/3$ and $\lambda t$ is 6. He corrects the slide's $\lambda$ to $\lambda t$ in ink.

[Part 1 ends here; the next part goes on from this slide.]

## Part 2 of 3 (00:40:34 to 01:18:43)

The normal distribution, still from the week 6 deck: its density, where $\mu$ and $\sigma$ sit on the bell curve, total area 1, and the 68, 95, 99.7 areas. Then why every normal variable is turned into the standard normal by $Z = (X - \mu)/\sigma$, the standard normal density, and reading the cumulative table. "Example 9" is worked in four parts, with much time on negative values and "greater than", using the symmetry of the curve. Moments spent on switching the pen and display are left out.

### Finishing the college switchboard example

[00:40:34] [S6 slide 40] The average is given for every three minutes, so first convert it to one minute ($2/3$), then multiply by the number of minutes asked about, 9.

### The normal distribution and its density

[00:40:34] [S6 slide 42] The next distribution is the normal distribution. It is a continuous probability distribution, not a discrete one. It is a general distribution: any information such as heights, weights or lengths, with sufficiently large data and with a mean and a variance, follows it. [00:41:38] He adds that most distributions follow it. [check: too strong. Many quantities are roughly normal, but many, such as incomes or waiting times, are not.]

[00:41:46] Here you cannot talk about "the probability of exactly $x$ successes", because the variable is continuous. The density is

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\; e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}, \quad -\infty < x < \infty.$$

He asks the class to remember it. $\sigma$ is the standard deviation of the random variable, $\mu$ is its mean, and $\pi$ is the standard value 3.14... [00:42:47] Put in $\mu$ and $\sigma$, plot the function, and you get a bell-shaped curve.

### Where the mean and the standard deviation sit on the curve

[00:43:48] [S6 slide 46] [Instructor asks] In a bell-shaped curve, where is $\mu$? [Class] In the middle. [00:44:00] It is under the peak of the bell. $\sigma$ says how far the values are spread. Increase $\sigma$ and the curve spreads out more; decrease it and the bell becomes more peaked. In ink he draws a tall narrow curve and a low wide one about the same centre.

[00:45:08] [S6 slide 47, "Area under normal curve"] He writes the density again: this curve is the graph of that formula, and $\sigma$ measures how far it is spread.

### Total area 1, and the 68, 95, 99.7 rule

[00:45:08] [Instructor asks] If this function is integrated from minus infinity to plus infinity, what is the result? Answer without integrating. [Class] One. [00:45:56] Yes, because it is the total probability:

$$\int_{-\infty}^{\infty} f(x)\,dx = 1.$$

The integral is the area under the curve, so the total area is 1.

[00:45:56] The slide's curve has its mean at 1150 and marks at every standard deviation of 150: 700, 850, 1000, 1150, 1300, 1450, 1600. From the mean to one standard deviation below is 34% of the area, and from the mean to one above is another 34%. [Instructor asks] How much together, between $\mu - \sigma$ and $\mu + \sigma$? [Class] 68%. [00:47:14] As the total area is 1, that is an area of 0.68.

[00:47:14] Between $\mu - 2\sigma$ and $\mu + 2\sigma$: each of the next strips is 13.5%, together 27%, and $68 + 27 = 95\%$.

[00:48:08] Between $\mu - 3\sigma$ and $\mu + 3\sigma$: the next strips are 2.35% each. He adds them as 4.75% and writes 99.75%. [check: $2.35 + 2.35 = 4.70$, so $95 + 4.7 = 99.7\%$, which is what the slide says. The part left out on both sides together is 0.3%, not 0.25% as he says at 00:49:09.]

[00:49:09] Further out, the area is very small. The curve reaches its maximum at the mean.

### Why the standard normal distribution

[00:49:09] [S6 slide 56, "Why Standard Normal Distribution?"] He writes the density again, on purpose, so that it stays in the class's mind, and has the class finish the exponent.

[00:50:37] The function is complicated to integrate. To find $P(X \le 5)$ you would integrate from minus infinity to 5:

$$P(X \le 5) = \int_{-\infty}^{5} f(x)\,dx,$$

and likewise for $P(X \le -4)$, up to $-4$. Only the integral over the whole line is known at once: it is 1. The difficulty is the term $\left(\frac{x-\mu}{\sigma}\right)^2$ in the exponent.

[00:51:40] So put $Z = \dfrac{X - \mu}{\sigma}$. [Instructor asks] Subtracting the mean from a data value and dividing by the standard deviation: what is this procedure called? [Class] Standardization. [00:52:34] He also calls it normalization. The function becomes a function of $z$, and the result is called the standard normal distribution.

[00:52:34] [Instructor asks] After this step, what is the average? [Class] The mean is 0 and the standard deviation is 1. [00:53:14] The slide's calculation shows it:

$$E(Z) = E\!\left(\frac{X-\mu}{\sigma}\right) = \frac{1}{\sigma}\,[E(X) - \mu] = 0,$$

$$V(Z) = E(Z^2) = \frac{1}{\sigma^2}\,E(X-\mu)^2 = \frac{\sigma^2}{\sigma^2} = 1.$$

He says it is simple and can be gone through later.

[00:54:16] Now rewrite the density with $\mu = 0$ and $\sigma = 1$:

$$f(z) = \frac{1}{\sqrt{2\pi}}\; e^{-z^2/2}.$$

This is the standard normal distribution, a much simpler function.

### The cumulative function and the table

[00:55:19] [S6 slide 57] Small $f(z)$ is the density. Capital $F$ is the cumulative function. For a value $z_0$,

$$F(z_0) = P(Z \le z_0) = \int_{-\infty}^{z_0} \frac{1}{\sqrt{2\pi}}\, e^{-z^2/2}\,dz.$$

[00:56:21] So in a given problem, convert to the standard normal, then integrate from minus infinity up to the point. [00:57:23] But this integral is not easy, and you do not have to do it. It has already been worked out and set in a table, the standard normal table. That table is what the class will use.

[00:57:23] [the table slide, S6 slides 58 and 59] The table gives the cumulative probability up to the value $z$, $P(Z < z)$. [00:58:38] For example, what is $P(Z \le 1.12)$? "Less than" and "less than or equal to" make no difference. [00:59:40] Go down to the row 1.1, then across to the column 0.02. [Class] 0.8686. It is the shaded area to the left of 1.12.

[Q] [01:00:27] A student asks him to explain again where the 1.12 came from.

[A] [01:00:32] It is only an example value. Real problems come next.

### Example 9 (a): less than 1.75

[01:00:32] [S6 slide 60, "Example 9"] A random variable has the standard normal distribution. Find the probability that it is less than 1.75. The table is for the standard normal only. [Instructor asks] If the variable is normal but not standard, the table cannot be used directly. How do you make it standard? [Class] Subtract $\mu$, then divide by the standard deviation.

[01:01:35] $P(Z < 1.75)$ is a cumulative probability, so read it off: row 1.7, column 0.05, $F(1.75) = 0.9599$. [01:02:20] He says the table will be given in the examination: you have to pick the right value, and sometimes the question is a little tricky.

[Q] [01:02:48] A student asks why, for less than 1.75, the value 0.9599 is used, since it includes 1.75.

[A] [01:03:03] It does not matter. For a continuous random variable $P(Z \le a)$ and $P(Z < a)$ are the same: one point makes no difference. For a discrete variable it makes a difference.

### Example 9 (b): less than -1.25, by symmetry

[01:03:22] [S6 slides 58 and 60] $P(Z < -1.25)$. The table lists positive values only; nothing is given for negative ones. So use the symmetry of the curve.

[01:04:27] The mean is 0, the maximum is there, and the curve is the same on both sides. What is asked is the area to the left of $-1.25$. By symmetry it equals the area to the right of $1.25$. [01:05:29] The table gives the area to the left of $1.25$, so take it from one:

$$P(Z < -1.25) = P(Z > 1.25) = 1 - P(Z < 1.25) = 1 - 0.8944 = 0.1056.$$

[Q] [01:07:06] A student is confused about the symmetry: should $P(Z < -1.25)$ not equal $P(Z > 1.25)$?

[A] [01:07:28] Exactly. That is right, but the table does not give $P(Z > 1.25)$. [01:08:03] It gives the area from minus infinity up to 1.25, so that has to be subtracted from one.

### Example 9 (c): greater than 2.06

[01:08:23] The table has only "less than 2.06", so $P(Z > 2.06) = 1 - F(2.06) = 1 - 0.9803 = 0.0197$.

[Q] [01:09:09] A student asks why it has to be subtracted for greater than 2.06.

[A] [01:09:20] He draws the curve and marks 2.06. What is asked is the area to the right. The table gives the area to the left, from minus infinity to 2.06. The total area is 1, so the right side is 1 minus the left side.

[Q] [01:10:44] The student asks whether the value for 2.06 can be used directly from the table.

[A] [01:10:55] No, because the table goes only from minus infinity to 2.06. The other side is not given.

### Example 9 (d): greater than -1.82

[01:11:29] [01:12:05] $-1.82$ is to the left of 0, and the table has no negative values, so symmetry is needed again.

[Q] [01:13:11] A student suggests that by symmetry it is directly $P(Z < 1.82)$.

[A] [01:13:20] Yes. He shows how it comes, step by step. [01:13:25] First, since the total probability is one, $P(Z > -1.82) = 1 - P(Z < -1.82) = 1 - F(-1.82)$. The table does not give $F(-1.82)$. [Class] The student: apply the same thing again, $1 - F(1.82)$, and the ones cancel, leaving $F(1.82)$. [01:14:14] Exactly.

[Q] [01:15:52] A student asks to see the last one again, how $Z < -1.82$ is shown on the curve.

[A] [01:16:01] He draws it. $P(Z < -1.82)$ is the area to the left of $-1.82$. By symmetry it is the area to the right of $1.82$:

$$F(-1.82) = P(Z < -1.82) = P(Z > 1.82) = 1 - P(Z \le 1.82).$$

[01:17:03] Put that into the first step:

$$P(Z > -1.82) = 1 - [1 - P(Z < 1.82)] = P(Z < 1.82) = 0.9656.$$

The slide reaches the same value as $1 - 0.0344 = 0.9656$.

[Q] [01:18:42] When he asks whether to do it once more, a student says yes, please.

[A] [01:18:43] He agrees, and tells the class to ask whenever something is not clear, because they are learning.

[Part 2 ends here, as he begins the second explanation.]

## Part 3 of 3 (01:19:14 to 02:04:53)

The second explanation of $P(Z > -1.82)$, then "Example 13" (a normal variable that is not standard, with mean 30 and standard deviation 5) and the condition for using the normal in place of the binomial. The week 6 deck ends there. From 01:38 the week 7 deck starts: population and sample, parameter, statistic, estimator and estimate, probability and non-probability sampling, simple, systematic and stratified random sampling, the wages example with ten samples, and why a sample's variance is divided by $n - 1$. The central limit theorem and interval estimation are only named, for the next class. The lecture ends with a student's question on $\lambda t$. Audio trouble and closing greetings are left out.

### Greater than -1.82, explained once more

[01:19:14] The normal distribution will be used in many places later. If you understand how to use the table now, it will be easy throughout the course.

[01:19:43] [S6 slide 60, cleared of ink] Step one:

$$P(Z > -1.82) = 1 - P(Z \le -1.82).$$

"Less than" or "less than or equal to" makes no difference. (A student points out a missing minus sign, and he adds it.)

[01:20:20] Step two: work out $P(Z \le -1.82)$ separately. [01:21:01] On the curve, mark $-1.82$, 0 and $1.82$. The area wanted is to the left of $-1.82$, and by symmetry it is the same as the area to the right of $1.82$. Why move to the right side? Because the table has only positive values. So

$$P(Z \le -1.82) = P(Z \ge 1.82).$$

[01:21:52] The table gives the area from minus infinity to $1.82$, so subtract it from one: $P(Z \ge 1.82) = 1 - P(Z \le 1.82)$.

[01:22:13] Step three: put it back, and mind the minus sign outside the bracket:

$$P(Z > -1.82) = 1 - [1 - P(Z \le 1.82)] = 1 - 1 + P(Z \le 1.82) = P(Z \le 1.82) = 0.9656.$$

The table value is in row 1.8, column 0.02.

### Example 13: a normal variable that is not standard

[01:23:40] [S6 slide 64, "Example 13"; slides 61 to 63 (Examples 10 to 12) are passed over as very similar] Sometimes the variable is an ordinary normal one, not standard. First make it standard with the formula; only then use the table. $X$ is a normal variate with mean $\mu = 30$ and standard deviation $\sigma = 5$. Find (i) $P(26 \le X \le 40)$ and (ii) $P(X > 45)$.

[01:24:42] (i) Convert each end with $Z = (X - \mu)/\sigma$:

$$X = 26: \; Z = \frac{26 - 30}{5} = -0.8, \qquad X = 40: \; Z = \frac{40 - 30}{5} = \frac{10}{5} = 2.$$

[01:25:46] So $P(26 \le X \le 40) = P(-0.8 \le Z \le 2)$. (He first writes 0.8. [01:27:14] A student points out that it is minus 0.8, and he corrects it.)

[01:27:39] The area between the two values is the cumulative area up to 2 minus the cumulative area up to $-0.8$:

$$P(-0.8 \le Z \le 2) = P(Z \le 2) - P(Z \le -0.8).$$

$P(Z \le 2)$ comes straight from the table, because 2 is positive. The other needs symmetry. [Class] A student: it is 1 minus $P(Z \le 0.8)$.

[01:29:34] On a blank slide he draws it: the area left of $-0.8$ equals the area right of $0.8$, so

$$P(Z \le -0.8) = P(Z \ge 0.8) = 1 - P(Z \le 0.8) = 1 - 0.7881 = 0.2119.$$

[01:32:10] The table gives $P(Z \le 2) = 0.9773$. The answer is $0.9773 - 0.2119$. He leaves the subtraction; the slide gives 0.7654.

[01:32:10] (ii) For $X = 45$, $Z = (45 - 30)/5 = 15/5 = 3$, so $P(X \ge 45) = P(Z \ge 3)$. The slide finishes: $1 - F(3) = 1 - 0.9986 = 0.0014$.

[Q] [01:33:21] A student asks why the value is subtracted from $F(2)$ in the first part.

[A] [01:33:43] He draws it again. The area asked is between $-0.8$ and 2. The table value for 2 covers everything to the left of 2, and that includes the area to the left of $-0.8$. Subtract that and the area in between remains.

### The normal distribution in place of the binomial

[01:34:57] [S6 slide 65, "Normal Approximation to a Binomial Distribution"] The Poisson distribution was an approximation of the binomial. The normal can be one too. The condition: $np \ge 15$ and $nq \ge 15$, both. Then use the normal distribution with the binomial's mean and variance:

$$\mu = np, \qquad \sigma^2 = npq, \qquad \sigma = \sqrt{npq}.$$

[01:36:00] [S6 slide 66, "Correction for Continuity", is shown for a moment and not explained. He goes back to slide 65 for the next question.]

[Q] [01:36:24] A student asks why the number is 15, in $np \ge 15$. Where does it come from?

[A] [01:37:12] When $n$ is small you use the binomial distribution. When $n$ is very large and $p$ very small you use the Poisson distribution, as just seen. [01:37:51] If $p$ is small and 15 is demanded for $np$, then $n$ must be very large, and in that situation the normal approximation can be used. The reason will be clearer with the sampling distribution, coming very soon; for now it may be a little vague. [Note for the writer: he does not say why it is 15. It is a rule of thumb: both $np$ and $nq$ large enough that the binomial's shape is close to symmetric. Many books use 5 or 10.]

[01:38:34] [S6 slides 75 onward] There are practice problems at the end of the deck that the class can look at.

### Moving to lecture 7, and what is left out

[01:38:34] [S7 slide 2, "Contact Session 7 Sampling Distribution"] This is the 7th lecture. About twenty minutes are left, so it is started now and completed next time.

[Q] [01:39:26] A student says the handout also mentions the t, chi-square and similar distributions.

[A] [01:39:30] Those belong with sampling and come after the 9th lecture. He will explain them, and how to use them, then. There is no need for them now. The class stops at the normal distribution and goes straight to sampling.

[Q] [01:40:00] A student asks for the topics in the syllabus for EC2.

[A] [01:40:04] All seven lectures. The chi-square and t distributions belong to the last portion, so there is no need to worry about them. Everything else has been covered and should be studied.

[Q] [01:40:29] A student asks when the quiz for EC1 will come, as the assignment has already been given.

[A] [01:40:46] He cannot hear the question properly and puts it off to the last five minutes. It is not answered in the recording.

### Population and sample

[01:41:22] [S7 slide 4] A population is the aggregate of facts, that is, the entire data. A sample is a subset of the population. Most of the time the population cannot be used, because it may be large, and estimating from it would be very costly. So the statistical analysis is done on a sample. But the sample must represent the population, [01:42:23] so it has to be selected very carefully. How to select one is the first thing to see, along with some terminology.

### Parameter: a constant of the population

[01:42:23] [S7 slides 5 and 6] The word parameter concerns the population. The population may follow some probability distribution. It has a mean $\mu$, a variance $\sigma^2$ [he says "standard deviation is sigma square" while pointing at the variance] and a population proportion $P$.

[01:43:24] Proportion: some members of the population have a certain characteristic, for example, people who have completed a PhD. What is the probability that a randomly selected person has a PhD? It is difficult to compute from the whole population, so you take a proper sample and calculate from that. So there are two terms, population proportion and sample proportion. The correlation coefficient $\rho$ is also on the list and will be studied later.

[01:44:30] For a binomial distribution the parameters are $n$ and $p$. For a Poisson distribution the parameter is $\lambda$. For a normal distribution they are $\mu$ and $\sigma^2$.

### Statistic, estimator and estimate

[01:44:30] [S7 slide 7] For samples the terms are different. A statistic (one statistic; the word here is not "statistics") is computed from the sample: for example the sample mean $\bar{x}$ or the sample variance $S^2$. [Instructor asks] What is the notation for the population mean? [Class] $\mu$. [01:45:32] And the population variance is $\sigma^2$. In the sample they are $\bar{x}$, $S^2$ and the sample proportion. [check: the slide writes $P$ for the sample proportion as well as for the population proportion. The usual notation for the sample's is $\hat{p}$ or $p$.]

[01:45:32] A statistic is also called an estimator: it is used to estimate the matching population parameter. It can take many values, because the sample can vary, and the sample mean varies with it. The particular value of $\bar{x}$ from one sample is called an estimate.

[01:46:38] So know the difference. The estimator is the statistic that helps you find the population parameter. It changes from sample to sample. The estimate is one particular value of it. [The slide adds: a statistic computed for different random samples forms a random variable, and its distribution is called the sampling distribution.]

### Reasons for sampling, and what observed data holds

[01:46:38] [S7 slides 9 and 10, passed over quickly] There are many reasons for sampling, to be read through: a sample saves money, and it saves time.

[01:46:38] [S7 slide 11] Observed data consists of three things: truth [heard: "proof"], bias and random error.

### Probability and non-probability sampling

[01:47:39] The sample design is divided into two categories. In probability sampling, the procedure assures that every unit in the population has some probability, known in advance, of being chosen. In non-probability sampling, the units are collected with no specific probability structure. He adds that in the first kind the population follows some probability distribution and in the second there is none. [check: the slide's wording is the safer one. What matters is that each unit's chance of being chosen is known, not that the population's values follow a known distribution.]

[01:48:40] [S7 slide 12] Probability sampling: simple random, systematic random, multistage random and stratified random sampling. He calls simple random and stratified random sampling the two main ones. Non-probability sampling is done by judgement, as there is no probability structure to go by. [The slide lists purposive or judgement, convenience, quota and snowball sampling. He does not go through them.]

### Simple random sampling

[01:48:40] [S7 slide 13] The requirement is a homogeneous and finite target population: [01:50:31] all the units have the same characteristic. The sample is taken unit by unit, and any unit may be picked, with equal probability. With $N$ units, each has probability $1/N$. He draws a line of units and marks a few picked anywhere.

### Systematic random sampling

[01:49:41] [S7 slide 13] It needs a sampling frame, which is a list of the units, arranged in a systematic order. Only the first unit is selected at random; the rest are taken at a regular interval.

[01:50:31] The population is homogeneous here too. The first unit is picked at random; it may be the fifth or the hundredth. [01:51:35] After that go in equal steps: perhaps every fifth unit from there, or, for a smaller sample, every tenth. [The slide gives the interval as $k = N/n$.]

### Stratified random sampling

[01:51:35] [S7 slide 14] Stratified sampling is for a heterogeneous population, one whose units are of different kinds. Divide it into strata so that each stratum is homogeneous within itself: put the units that are alike together. He circles groups along a line of units. [01:52:37] Each group is now homogeneous, so the previous method applies: use simple random sampling within each stratum.

[01:52:37] The example: three strata of 2000, 6000 and 1000 units, and a total sample of 1500, shared in proportion to the size of each stratum. The slide's sum is $2000 \times 1500 / 9000 = 333$, and the three samples are 333, 1000 and 167. [He says "10,000" for the third stratum; the slide's 1000 is right. $6000 \times 1500/9000 = 1000$ and $1000 \times 1500/9000 = 166.7$, and $333 + 1000 + 167 = 1500$.]

[01:53:39] When samples are collected there can be some sampling error. [S7 slide 15] That comes later.

### Ten samples of wages

[01:53:39] [S7 slides 16 to 18] The population is the wages of 100 employees of an organization. He picks samples arbitrarily: sample 1, sample 2 and so on, ten in all. The sample sizes need not be the same.

[01:54:39] [S7 slide 19] For each sample the mean can be calculated. Sample 1 has 12 values, so add them and divide by 12, which gives 1994.42. [The slide's table:]

| Sample | Size | Mean | SD | Variance |
|---|---|---|---|---|
| 1 | 12 | 1994.42 | 843.23 | 711036.83 |
| 2 | 11 | 2830.18 | 349.94 | 122458.00 |
| 3 | 10 | 1866.70 | 988.57 | 977270.64 |
| 4 | 9 | 1338.00 | 704.36 | 496123.01 |
| 5 | 10 | 1953.80 | 920.44 | 847209.79 |
| 6 | 8 | 2447.63 | 590.64 | 348855.61 |
| 7 | 10 | 1974.40 | 638.05 | 407107.80 |
| 8 | 11 | 2157.27 | 715.10 | 511368.01 |
| 9 | 9 | 2032.33 | 891.53 | 794825.74 |
| 10 | 9 | 3035.33 | 117.40 | 13782.76 |
| Overall | 100 | 2162.24 | 732.26 | 536204.71 |

[check: recomputed from the listed samples with division by $n - 1$. All means and standard deviations agree except sample 2, whose listed values give mean 2833.82 and SD 354.80. Its last value is printed as 3280 on S7 slide 17; with 3240, the value in the population list, the mean is 2830.18, so 3280 is a misprint. The variances differ slightly in the last digits because the slide squares the rounded SD. The sizes in the table add up to 99, not 100. The "Overall" row was not recomputed.]

### Dividing by n - 1 in a sample

[01:54:39] The standard deviation needs a little care. [Instructor asks] What is the standard deviation formula for a population? [Class] One over $N$ times the sum of $(x - \mu)^2$ (another student says $N - 1$). [01:55:22] [S7 slide 15, he writes on it] For a population the sum of squares is divided by $N$:

$$\sigma^2 = \frac{1}{N}\sum_{i=1}^{N}(x_i - \mu)^2.$$

[01:55:47] For a sample of size $n$, divide by $n - 1$:

$$s^2 = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})^2.$$

[check: in ink he writes $\mu$ in the sample formula too, and $N$ for the sample size. It should be the sample mean $\bar{x}$, as in his own calculation below, and dividing by $n - 1$ is right because of that.] The reason comes later: it is the idea of an unbiased estimate. An estimate should not be biased, and only division by $n - 1$ gives the unbiased one; division by $n$ gives a biased one. [He says the unbiased estimate "of the mean"; it is of the variance.]

[01:56:10] For sample 1: subtract 1994.42 from each value, square, and add. [01:57:11] [Instructor asks] Divide by what? [Class] $12 - 1 = 11$. That is the variance; take the square root for the standard deviation.

### The sample mean is itself a random variable

[01:57:35] [S7 slides 19 and 20] When the samples vary, the means and the standard deviations come out different. So the mean itself, or the variance itself, is treated as a random variable, since many samples can be taken. What probability distribution does it follow? That is what will be studied next.

### What comes next

[01:58:36] Next class: a very famous and very important theorem, the central limit theorem, which is also easy to use; then interval estimates. He will complete lecture 7 then, because it is included in the mid-semester exam. [S7 slides 24 and 59 pass on screen as he moves through the deck, without explanation.]

[Q] [01:59:22] A student asks: when the sample is very large, will its mean and standard deviation be almost the same as the population's?

[A] [01:59:49] Almost the same, yes, but it is not useful, because then the sample is nearly the whole population.

### Back to the time variable in the Poisson examples

[Q] [02:00:03] A student asks him to repeat the telephone call example: the time variable was not clear.

[A] [02:00:19] [02:01:03] [S6 slides 38 and 39] The average given is per minute, 0.6. For one minute it is used as it is. For a four-minute interval, what is the average? Multiply by 4, so the parameter becomes $4 \times 0.6$ [that is 2.4], because the average has to be the average for those four minutes.

[02:02:05] [S6 slide 40] In the college switchboard example the average is purposely not given per minute: it is two calls for every three minutes. Convert it to one minute first, $2/3$. The question is about 9 minutes, so multiply by 9.

[Q] [02:02:58] The student asks him to repeat it once more.

[A] [02:03:27] Two calls come in three minutes, so in one minute the average is $2/3$ of a call. For nine minutes multiply by 9 [$\lambda t = 2/3 \times 9 = 6$]. [02:04:02] So the exponent is not $e^{-\lambda}$ but $e^{-\lambda t}$, with $\lambda$ the average per minute and $t = 9$. If the question were for 4 minutes, multiply by 4.

[The lecture ends at 02:04:53.]

## About the course and the exam

- [00:05:55] The binomial formula must be remembered.
- [00:15:20] The derivation of the mean of the Poisson distribution is out of scope; the result is only stated. [00:17:50] The variance is not derived either. [00:16:32] Remember that both are $\lambda$.
- [00:41:46] Remember the formula of the normal density. He writes it again at 00:50 so that it stays in mind.
- [01:02:20] The standard normal table will be given in the examination. Pick the value correctly; some questions may be a little tricky.
- [01:19:14] The normal distribution and its table will be used in many places later in the course.
- [01:38:34] There are practice problems at the end of the week 6 deck to look at.
- [01:38:34] This is the 7th lecture. One more lecture, the next one, comes before the examination.
- [01:39:30, 01:40:04] The t and chi-square distributions come after the 9th lecture, with sampling. They are not needed for this exam. (F is in the same introductory part of the week 6 deck; he does not name it.)
- [01:40:04] Syllabus for EC2, the mid-semester exam: all seven lectures, apart from chi-square and t.
- [01:40:29] A student asks when the EC1 quiz is; no answer in the recording. The EC1 assignment has already been given.
- [01:58:36] The rest of lecture 7 (central limit theorem, then interval estimation) will be completed in the next class, along with lecture 8, and lecture 7 is included in the mid-semester exam. He calls the central limit theorem very important.
- No marks and no exam date are mentioned.
