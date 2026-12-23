---
title: "The normal approximation to the binomial"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "When a binomial has too many terms to add, one z-table lookup can replace them all."
---

Suppose your service handles 1,500 requests and each one, independently, needs a retry with probability 0.02. What is the chance that at least 36 of them need a retry?

This is a [binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) problem: $n = 1500$, $p = 0.02$. "At least 36" means the terms from 36 to 1500, which is 1,465 terms to add. The [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) route, the terms from 0 to 35, is still 36 terms. And each term is awkward to work out: $\binom{1500}{30}$ alone has 63 digits, and you multiply it by $0.98^{1470} \approx 1.3 \times 10^{-13}$ and $0.02^{30}$. The [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/) rule of thumb asks for $np \le 10$, and here $np = 30$, so that rule is not met either.

The way out is a single z-table lookup. By the end of this post you will see that the answer is about 0.1562, while the exact binomial sum (computed by a machine) gives 0.1551. The tool that makes this possible is the normal curve.

## Why the bars look like a bell

Here is a running example. 31% of the seniors at a large high school plan to go to college. 50 students are chosen at random. Let $X$ be how many of the 50 have such plans. The school is large, so we can take 50 to be a small fraction of the seniors (at most 10%), and the [four binomial conditions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) hold closely enough: $n = 50$, $p = 0.31$, $q = 0.69$.

```figure
bell
Binomial bars for 50 students with p = 0.31, and the normal curve that shares their mean and standard deviation.
```

Each bar in the figure is 1 unit wide and has height $P(X = k)$, so its area is $1 \times P(X = k)$, which equals the probability itself. Adding up probabilities is adding up areas of bars.

A [density curve](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) has the same property: area under the curve equals probability. The normal curve in the figure was chosen to have the same mean and standard deviation as the binomial bars, nothing else. Because it passes close to the bar tops, the area under any stretch of the curve is close to the total area of the bars in that stretch.

Why does a bell shape appear at all? $X$ is a sum of $n$ independent values, each 0 or 1, one per trial. When you add many small independent effects, the result lands close to a [normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/). The theorem behind this, the [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/), comes in a later post.

## The rule: which curve, and when

Let $X$ be binomial with parameters $n$ and $p$. If $np \ge 15$ **and** $nq \ge 15$, then $X$ is approximately normal with the binomial's own mean and standard deviation:

$$
\begin{aligned}
\mu &= np \\
\sigma &= \sqrt{npq}
\end{aligned}
$$

This is the **normal approximation to the binomial**. Once you have $\mu$ and $\sigma$, [standardize as usual](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/):

$$
Z = \frac{X - np}{\sqrt{npq}}
$$

and $Z$ is approximately $N(0, 1)$, the standard normal.

The condition $np \ge 15$ says there must be enough expected successes, and $nq \ge 15$ says there must be enough expected failures. Both must hold. The four binomial conditions must hold first, too: the approximation replaces a binomial sum with an easier calculation, but it does not repair a wrong model.

A common slip is to use $npq$ as the standard deviation. It is the variance. Take the square root.

### May the normal be used?

Before looking at the answers, try these two.

**Case 1.** 47% of heavy media users aged 8 to 18 say they get fair or poor grades. 45 are chosen at random. Can you use the normal approximation?

**Case 2.** 36% of people own a dog. 25 are chosen at random. Can you use the normal approximation?

For Case 1: $np = 45 \times 0.47 = 21.15$ and $nq = 45 \times 0.53 = 23.85$. Both are at least 15, so yes.

For Case 2: $np = 25 \times 0.36 = 9$ and $nq = 25 \times 0.64 = 16$. Although $nq$ passes, $np$ is below 15. One of the two failing is enough to say no. Use the exact binomial instead.

```figure
fits
Three cases on one scale: np = 2 (bars lopsided, curve misses), np = 9 (close), and np = 21.15 (curve on the bar tops).
```

The figure shows what happens at three levels. When $n = 40$ and $p = 0.05$ ($np = 2$), the bars are [skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), cut off at zero with a tail to the right. The symmetric curve misses the bar tops and puts about 3.5% of its area below $-0.5$, where there are no bars at all. When $n = 25$ and $p = 0.36$ ($np = 9$), the fit is already close, only slightly lopsided. When $n = 45$ and $p = 0.47$ ($np = 21.15$), the curve sits right on the bar tops.

Nothing breaks suddenly at 15. The case with $np = 9$ fails the rule and yet fits nearly as well. The rule is on the safe side.

### Why 15

The number 15 is a rule of thumb, picked from experience so that the curve fits well enough. It is not a theorem. Many books ask for 5 or 10 in place of 15. Use the number your course or book gives. The dog case with $np = 9$: a book that asks for 5 would allow it, but one that asks for 10 or 15 would not.

Why does such a rule involve $np$ and $nq$? A count cannot go below 0 or above $n$, but a normal curve stretches out forever in both directions. For the curve to fit, the mean must sit many standard deviations from both ends. The distance from the mean to the lower end, 0, measured in standard deviations, is:

$$
\frac{np}{\sqrt{npq}}
  = \sqrt{\frac{np}{q}}
  \ge \sqrt{np}
$$

When $np \ge 15$, this is at least $\sqrt{15} \approx 3.87$ standard deviations. The area of the curve below 0 is then under 0.0001. When $np = 5$, the distance is only at least 2.24 standard deviations, and more of the curve leaks past zero. The same argument holds at the upper end, $n$, with $\sqrt{nq}$ in place of $\sqrt{np}$.

A small $p$ needs a large $n$ to get both products up to 15. Here is the smallest $n$ for which both $np \ge 15$ and $nq \ge 15$:

| $p$ | Smallest $n$ |
| --- | --- |
| 0.5 | 30 |
| 0.2 | 75 |
| 0.1 | 150 |
| 0.02 | 750 |

The table reads the same way for $p = 0.5$, 0.8, 0.9 and 0.98, because $p$ and $q$ simply swap. So "$n$ is large" on its own is not enough: how large depends on $p$.

<details class="answers">
<summary>Deeper: lopsidedness in one number</summary>

The skewness of a binomial distribution, for $0 < p < 1$, is

$$
\frac{q - p}{\sqrt{npq}}
$$

It is 0 when $p = 0.5$, for every $n$. For any other fixed $p$ it shrinks toward 0 as $n$ grows. The three cases from the figure:

| $n$ | $p$ | Skewness |
| --- | --- | --- |
| 40 | 0.05 | 0.65 |
| 25 | 0.36 | 0.12 |
| 45 | 0.47 | 0.02 |

</details>

## The continuity correction

Back to the running example: what is the probability that fewer than 14 of the 50 students plan to go to college?

For a count, ["fewer than 14"](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/) and "at most 13" are the same event: both mean 13 and below. But on a curve, cutting at 13 and cutting at 14 give two different areas:

| Cut at | $z$ | Area left |
| --- | --- | --- |
| 13 | $-0.76$ | 0.2236 |
| 14 | $-0.46$ | 0.3228 |

The exact answer is 0.2747. One cut is too small, the other too large.

```figure
half
Bars for counts 12 through 16, with the cut at 13.5 that separates fewer-than-14 from 14-or-more.
```

The figure shows why. The bar for 13 runs from 12.5 to 13.5, and the bar for 14 runs from 13.5 to 14.5. If you cut the curve at 13, you lose half of the bar for 13. If you cut at 14, you take in half of the bar for 14. The last bar you want, 13, ends at 13.5, and the first one you do not want, 14, begins there. So 13.5 is the right place to cut.

This is the **continuity correction**: a count $k$ stands for the strip from $k - 0.5$ to $k + 0.5$ on the curve. It is needed because the count is discrete (whole numbers only) and the curve is continuous. The 0.5 is half the gap between neighbouring whole numbers.

### The five phrases

There is one rule that handles every case: list the counts asked for, then go out half a step beyond the last one at each end.

| Asked for | Cut the curve |
| --- | --- |
| $X \le k$ | below $k + 0.5$ |
| $X < k$ | below $k - 0.5$ |
| $X \ge k$ | above $k - 0.5$ |
| $X > k$ | above $k + 0.5$ |
| $X = k$ | $k - 0.5$ to $k + 0.5$ |

```figure
rules
The five phrases applied to the count 6, with the included counts filled and the cut marked.
```

With $k = 6$ as an example: "at most 6" means below 6.5. "Fewer than 6" means below 5.5. "At least 6" means above 5.5. "More than 6" means above 6.5. "Exactly 6" means from 5.5 to 6.5.

A quick check: is $k$ itself asked for? If yes, its whole strip should be inside the region. If no, its whole strip should be outside.

For a range with both ends included, $a$ to $b$: cut from $a - 0.5$ to $b + 0.5$. Strictly between $a$ and $b$ (neither included): cut from $a + 0.5$ to $b - 0.5$.

After the correction, the distinction between $<$ and $\le$ disappears, because [a single point on a continuous curve has area 0](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/).

The continuity correction is only needed when a curve stands in for a count. A quantity that is itself continuous, such as an unrounded height, needs no correction.

A common slip is to always add 0.5. The direction depends on whether $k$ is in or out.

## Steps for a problem

1. Name the success. Write $n$, $p$, $q$.
2. Check $np \ge 15$ and $nq \ge 15$.
3. Compute $\mu = np$ and $\sigma = \sqrt{npq}$.
4. Turn the words into counts, then apply the half step.
5. Find $z$, sketch the curve, read the table, as for [any normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/04-normal-probabilities-worked/).

## Worked example: fewer than 14 of 50 students

We have $n = 50$, $p = 0.31$, $q = 0.69$.

Check the rule: $np = 15.5$ and $nq = 34.5$. Both are at least 15.

The standard deviation:

$$
\begin{aligned}
\sigma &= \sqrt{50 \times 0.31 \times 0.69} \\
&= \sqrt{10.695} \\
&\approx 3.27
\end{aligned}
$$

"Fewer than 14" means 13 and below, so we cut the curve below 13.5.

$$
z = \frac{13.5 - 15.5}{3.27}
  \approx -0.61
$$

Look up $z = -0.61$ using the [symmetry rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) $F(-z) = 1 - F(z)$:

$$
\begin{aligned}
P(X < 14) &\approx F(-0.61) \\
&= 1 - 0.7291 \\
&= 0.2709
\end{aligned}
$$

The exact value is 0.2747, so the approximation is off by about 0.004. Without the continuity correction, the answer is off by about 0.05 either way (depending on whether you cut at 13 or 14).

A quick sanity check: 13.5 is a little below the mean of 15.5, so the area to the left should be somewhat under one half. 0.27 fits.

### Exactly 15 of the 50

Without the continuity correction, the curve gives 0 for a single count: [one point has no area](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). The correction turns $X = 15$ into the strip from 14.5 to 15.5.

$$
z = \frac{14.5 - 15.5}{3.27}
  \approx -0.31
$$

$$
z = \frac{15.5 - 15.5}{3.27} = 0
$$

The area between:

$$
\begin{aligned}
&P(X = 15) \\
&\approx F(0) - F(-0.31) \\
&= 0.5 - 0.3783 \\
&= 0.1217
\end{aligned}
$$

The exact value is 0.1209.

## Worked example: at most 20 of 40 clouds

62% of clouds seeded with silver iodide show spectacular growth. 40 seeded clouds are observed, independently. What is the probability that at most 20 of them show spectacular growth?

Here $n = 40$, $p = 0.62$, $q = 0.38$. Check the rule: $np = 24.8$ and $nq = 15.2$. The rule is only just met.

$$
\sigma^2 = 40 \times 0.62 \times 0.38
  = 9.424
$$

$$
\sigma \approx 3.070
$$

"At most 20" includes 20, so cut below 20.5.

$$
z = \frac{20.5 - 24.8}{3.070}
  \approx -1.40
$$

$$
\begin{aligned}
P(X \le 20) &\approx F(-1.40) \\
&= 1 - 0.9192 \\
&= 0.0808
\end{aligned}
$$

The exact value is 0.0820. Without the correction, $z = -1.56$, giving 0.0594, which is noticeably farther off.

A result of 0.808 would be a slip of the decimal point: a left-tail area at a negative $z$ is always below 0.5.

## Worked example: the 1,500 requests

Back to the opening problem. $n = 1500$, $p = 0.02$, $q = 0.98$. Check the rule: $np = 30$ and $nq = 1470$. Both well above 15.

$$
\begin{aligned}
\sigma &= \sqrt{1500 \times 0.02 \times 0.98} \\
&= \sqrt{29.4} \\
&\approx 5.422
\end{aligned}
$$

"At least 36" includes 36, so cut above 35.5.

$$
z = \frac{35.5 - 30}{5.422}
  \approx 1.01
$$

The area to the right, using the [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/):

$$
\begin{aligned}
P(X \ge 36) &\approx 1 - F(1.01) \\
&= 1 - 0.8438 \\
&= 0.1562
\end{aligned}
$$

The exact value is 0.1551. Without the correction, $z = 1.11$, giving 0.1335.

## Look at z before reaching for the table

Let $X$ be binomial with $n = 400$ and $p = 0.2$. Three questions: the probability of more than 200 successes, exactly 180 successes, and strictly between 75 and 100 successes.

First, $\mu = 80$, $nq = 320$, and $\sigma = \sqrt{64} = 8$. Before computing anything, which of the three questions actually need the z table?

```figure
far
Bell centred at 80 successes out of 400, with 180 and 200 labelled far out in the tail where the curve is flat on the axis.
```

**More than 200.** Above 200.5, which gives $z = \frac{120.5}{8} \approx 15.06$. That is over 15 standard deviations from the mean. The area to the right is about 0.

**Exactly 180.** The strip from 179.5 to 180.5, which gives $z$ values of about 12.44 to 12.56. Again, about 0.

**Strictly between 75 and 100.** The counts 76 through 99, so the curve from 75.5 to 99.5.

$$
z = \frac{75.5 - 80}{8}
  = \frac{-4.5}{8}
  \approx -0.56
$$

$$
z = \frac{99.5 - 80}{8}
  = \frac{19.5}{8}
  \approx 2.44
$$

$$
\begin{aligned}
&P(75 < X < 100) \\
  &\approx F(2.44) - F(-0.56) \\
  &= 0.9927 - 0.2877 \\
  &= 0.7050
\end{aligned}
$$

The exact value is 0.7016. Here $F(-0.56) = 1 - 0.7123 = 0.2877$.

Only the third question needed the table. The first two are "about 0" just from looking at $z$.

The same idea works in other directions. If a whole range sits on one far side of the mean, the probability is about 0. For instance, with $n = 200$, $p = 0.2$: $\mu = 40$, $\sigma = \sqrt{32} \approx 5.657$. "Strictly between 70 and 100" starts at 70.5, where $z \approx 5.39$. That is about 0, whatever the upper end is. And a range that holds everything within 5 standard deviations of the mean has probability about 1.

The z table typically ends near $z = 3.9$. Beyond that, the right-tail area is about 0 and the left-tail area is about 1. Write "about 0", not 0: these counts are possible, just extremely unlikely. And the exact size of a tiny tail is not to be trusted. In the last example, the curve gives about $3 \times 10^{-8}$ while the exact binomial is about $2 \times 10^{-7}$. "About 0" is correct for both, but the curve's figure is about seven times too small.

## Which approximation to use

| Case | Use |
| --- | --- |
| $n$ small, or no rule met | Exact binomial |
| $n \ge 100$, $np \le 10$ | [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/), $\lambda = np$ |
| $np$, $nq$ both $\ge 15$ | Normal, half step |

A few examples. $n = 12$, $p = 0.4$: exact binomial. $n = 400$, $p = 0.01$: $np = 4$, use the Poisson. $n = 400$, $p = 0.4$: $np = 160$ and $nq = 240$, use the normal. $n = 60$, $p = 0.1$: $np = 6$, neither rule is met, so use the exact binomial.

When $p$ is near 1, count the failures instead. $n = 400$, $p = 0.99$: failures have $\lambda = 400 \times 0.01 = 4$, so use the Poisson.

The boundaries are guidelines for hand calculation. When $p$ is small and $np$ is large, both approximations work. For the 1,500 requests, the [Poisson with $\lambda = 30$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/) gives 0.1574, but you still face 36 terms to add. The normal gives 0.1562 from one table lookup.

Why use the Poisson when $np$ is small? Because the [Poisson distribution is skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/) in the same way as a lopsided binomial, so it follows the bars better than the symmetric normal curve does.

A count with no $n$ at all, such as the number of flaws in a roll of cloth where only the average rate is known, is a [Poisson variable from the start](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/), not an approximation.

With a computer the exact binomial sum is easy for sizes like these. The approximation still helps for a quick estimate, for very large $n$, and it is how many later methods for proportions work.

## Checking with Python

The `NormalDist` class takes the mean and the standard deviation, and its `cdf` method gives the area to the left. Notice the result is 0.2704 rather than our 0.2709: the computer does not round $z$ to two decimal places before looking it up.

```python
from math import comb, sqrt
from statistics import NormalDist

n, p = 50, 0.31
q = 1 - p
# exact: add the binomial terms for 0 to 13
exact = sum(comb(n, k) * p**k * q**(n - k) for k in range(14))
# normal curve with the same mean and SD, cut at 13.5
curve = NormalDist(n * p, sqrt(n * p * q))
print(round(exact, 4))            # 0.2747
print(round(curve.cdf(13.5), 4))  # 0.2704
```

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $X$ | "X", the number of successes (a count) |
| $n$, $p$, $q$ | number of trials, probability of success, $1 - p$ |
| $k$ | one whole number, the count in the question |
| $\mu$ | "mu", the mean, here $np$ |
| $\sigma$ | "sigma", the SD, here $\sqrt{npq}$ |
| $z$ | SDs from the mean |
| $F(z)$ | "capital F of z", area to the left of $z$ under the standard normal curve |
| $\lambda$ | "lambda", the Poisson average, here $np$ |

## What to remember

- $np$ and $nq$ both at least 15 (some books use 5 or 10): approximate with a normal distribution using $\mu = np$ and $\sigma = \sqrt{npq}$.
- A count $k$ is the strip $k - 0.5$ to $k + 0.5$. List the counts asked for, then go out half a step.
- $k$ included: its whole strip is in. $k$ excluded: its whole strip is out.
- Look at $z$ before reaching for the table: beyond about 4, the answer is about 0 or about 1.
- Small $np$ with large $n$: use the Poisson. Neither rule met: use the exact binomial.

## Test yourself

Table values you will need: $F(0.10) = 0.5398$ and $F(1.90) = 0.9713$.

1. May the normal approximation be used, with the rule of 15? (a) $n = 60$, $p = 0.2$. (b) $n = 80$, $p = 0.3$. (c) $n = 500$, $p = 0.98$.

2. Write the cuts on the curve for: (a) more than 40, (b) at most 40, (c) exactly 40, (d) 35 to 40 both included, (e) strictly between 35 and 40.

3. A fair coin is tossed 100 times. What is the probability of at least 60 heads?

4. Same coin, 100 tosses. What is the probability of exactly 50 heads?

5. $n = 300$, $p = 0.2$. Find $P(X \ge 200)$ without the table.

6. Exact binomial, Poisson, or normal? (a) $n = 10$, $p = 0.3$. (b) $n = 1000$, $p = 0.003$. (c) $n = 1000$, $p = 0.3$. (d) Flaws in a roll of cloth, only the average rate known.

7. For the 50 students, somebody writes $z = \frac{13.5 - 15.5}{10.695} \approx -0.19$. What is wrong?

8. Draw from memory the bars for 19, 20 and 21, and mark the cut for "fewer than 20" and for "at most 20".

> **Answers.**
>
> 1. (a) $np = 12$ and $nq = 48$: no. (b) $np = 24$ and $nq = 56$: yes. (c) $np = 490$ and $nq = 10$: no, count the failures instead.
>
> 2. (a) Above 40.5. (b) Below 40.5. (c) 39.5 to 40.5. (d) 34.5 to 40.5. (e) 35.5 to 39.5.
>
> 3. $np = 50$, $nq = 50$, $\sigma = 5$. "At least 60" includes 60, so cut above 59.5. $z = (59.5 - 50)/5 = 1.90$. $P = 1 - 0.9713 = 0.0287$. Exact: 0.0284.
>
> 4. The strip from 49.5 to 50.5. $z = (49.5 - 50)/5 = -0.10$ and $z = (50.5 - 50)/5 = 0.10$. The area between is $F(0.10) - F(-0.10)$, which is $2 \times 0.5398 - 1 = 0.0796$. Exact: 0.0796.
>
> 5. $\mu = 60$, $\sigma = \sqrt{48} \approx 6.93$. From 199.5, $z \approx 20.1$. That is over 20 standard deviations out. About 0.
>
> 6. (a) Exact binomial. (b) Poisson with $\lambda = 3$. (c) Normal: $np = 300$ and $nq = 700$. (d) Poisson from the start: there is no $n$.
>
> 7. 10.695 is the variance, not the standard deviation. The standard deviation is $\sqrt{10.695} \approx 3.27$, giving $z = -0.61$.
>
> 8. Three bars, each 1 wide, running from 18.5 to 21.5. "Fewer than 20" cuts at 19.5 (bar 20 is out). "At most 20" cuts at 20.5 (bar 20 is in).

## Figures

```html figure=bell
<svg viewBox="0 0 300 178" role="img" aria-label="Binomial bars for n = 50 and p = 0.31, tallest .121 at 15, with the normal curve of mean 15.5 and standard deviation 3.27 passing close to every bar top.">
  <style>.bell-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .bell-out { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); } .bell-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; } .bell-cut { stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="bell-out" x="16" y="133.9" width="11" height="0.1"/>
  <rect class="bell-out" x="27" y="133.7" width="11" height="0.3"/>
  <rect class="bell-out" x="38" y="133" width="11" height="1"/>
  <rect class="bell-out" x="49" y="131.1" width="11" height="2.9"/>
  <rect class="bell-out" x="60" y="127" width="11" height="7"/>
  <rect class="bell-out" x="71" y="119.2" width="11" height="14.8"/>
  <rect class="bell-out" x="82" y="106.8" width="11" height="27.2"/>
  <rect class="bell-out" x="93" y="89.6" width="11" height="44.4"/>
  <rect class="bell-out" x="104" y="69.2" width="11" height="64.8"/>
  <rect class="bell-out" x="115" y="48.8" width="11" height="85.2"/>
  <rect class="bell-out" x="126" y="32.9" width="11" height="101.1"/>
  <rect class="bell-out" x="137" y="25" width="11" height="109"/>
  <rect class="bell-out" x="148" y="26.9" width="11" height="107.1"/>
  <rect class="bell-out" x="159" y="37.7" width="11" height="96.3"/>
  <rect class="bell-out" x="170" y="54.7" width="11" height="79.3"/>
  <rect class="bell-out" x="181" y="74" width="11" height="60"/>
  <rect class="bell-out" x="192" y="92.2" width="11" height="41.8"/>
  <rect class="bell-out" x="203" y="107.2" width="11" height="26.8"/>
  <rect class="bell-out" x="214" y="118.1" width="11" height="15.9"/>
  <rect class="bell-out" x="225" y="125.3" width="11" height="8.7"/>
  <rect class="bell-out" x="236" y="129.6" width="11" height="4.4"/>
  <rect class="bell-out" x="247" y="131.9" width="11" height="2.1"/>
  <rect class="bell-out" x="258" y="133.1" width="11" height="0.9"/>
  <rect class="bell-out" x="269" y="133.6" width="11" height="0.4"/>
  <path class="bell-curve" d="M16 133.9 L19.4 133.8 L22.7 133.7 L26.1 133.6 L29.5 133.5 L32.8 133.3 L36.2 133.1 L39.6 132.8 L43 132.5 L46.3 132 L49.7 131.4 L53.1 130.6 L56.4 129.7 L59.8 128.6 L63.2 127.2 L66.5 125.5 L69.9 123.6 L73.3 121.3 L76.6 118.6 L80 115.6 L83.4 112.1 L86.7 108.2 L90.1 103.9 L93.5 99.1 L96.8 94 L100.2 88.5 L103.6 82.7 L107 76.6 L110.3 70.4 L113.7 64.2 L117.1 58 L120.4 52 L123.8 46.3 L127.2 41 L130.5 36.2 L133.9 32.1 L137.3 28.8 L140.6 26.3 L144 24.7 L147.4 24 L150.8 24.3 L154.1 25.6 L157.5 27.8 L160.9 30.8 L164.2 34.6 L167.6 39.2 L171 44.3 L174.3 49.9 L177.7 55.8 L181.1 61.9 L184.4 68.1 L187.8 74.4 L191.2 80.5 L194.5 86.4 L197.9 92 L201.3 97.3 L204.6 102.2 L208 106.7 L211.4 110.7 L214.8 114.3 L218.1 117.5 L221.5 120.4 L224.9 122.8 L228.2 124.9 L231.6 126.6 L235 128.1 L238.3 129.3 L241.7 130.3 L245.1 131.1 L248.4 131.8 L251.8 132.3 L255.2 132.7 L258.6 133 L261.9 133.3 L265.3 133.5 L268.7 133.6 L272 133.7 L275.4 133.8 L278.8 133.9 L282.1 133.9 L285.5 133.9"/>
  <line class="fig-line" x1="12" y1="134" x2="292" y2="134"/>
  <text class="fig-note" x="32.5" y="150" text-anchor="middle">5</text>
  <text class="fig-note" x="87.5" y="150" text-anchor="middle">10</text>
  <text class="fig-note" x="142.5" y="150" text-anchor="middle">15</text>
  <text class="fig-note" x="197.5" y="150" text-anchor="middle">20</text>
  <text class="fig-note" x="252.5" y="150" text-anchor="middle">25</text>
  <text class="fig-note" x="150" y="167" text-anchor="middle">students with plans, out of 50</text>
  <text class="fig-text" x="44" y="60" text-anchor="middle">binomial</text>
  <text class="fig-text" x="44" y="75" text-anchor="middle">bars</text>
  <text class="fig-text" x="230" y="60" text-anchor="middle">normal</text>
  <text class="fig-text" x="230" y="75" text-anchor="middle">curve</text>
</svg>
```

```html figure=half
<svg viewBox="0 0 300 204" role="img" aria-label="The bars for 12 to 16 students, each 1 wide. The bars 12 and 13 are filled. The bar for 14 starts at 13.5, where a line separates fewer than 14 from 14 or more.">
  <style>.half-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .half-out { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); } .half-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; } .half-cut { stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="half-in" x="24" y="87.4" width="50" height="76.6"/>
  <rect class="half-in" x="74" y="63.4" width="50" height="100.6"/>
  <rect class="half-out" x="124" y="44.5" width="50" height="119.5"/>
  <rect class="half-out" x="174" y="35.2" width="50" height="128.8"/>
  <rect class="half-out" x="224" y="37.4" width="50" height="126.6"/>
  <path class="half-curve" d="M24 102.5 L27.1 101 L30.2 99.6 L33.4 98.1 L36.5 96.6 L39.6 95.2 L42.8 93.7 L45.9 92.2 L49 90.7 L52.1 89.2 L55.2 87.7 L58.4 86.2 L61.5 84.7 L64.6 83.2 L67.8 81.7 L70.9 80.2 L74 78.7 L77.1 77.2 L80.2 75.7 L83.4 74.2 L86.5 72.7 L89.6 71.3 L92.8 69.8 L95.9 68.4 L99 66.9 L102.1 65.5 L105.2 64.1 L108.4 62.8 L111.5 61.4 L114.6 60.1 L117.8 58.8 L120.9 57.5 L124 56.2 L127.1 54.9 L130.2 53.7 L133.4 52.5 L136.5 51.4 L139.6 50.2 L142.8 49.1 L145.9 48 L149 47 L152.1 46 L155.2 45 L158.4 44.1 L161.5 43.2 L164.6 42.3 L167.8 41.5 L170.9 40.7 L174 39.9 L177.1 39.2 L180.2 38.6 L183.4 38 L186.5 37.4 L189.6 36.9 L192.8 36.4 L195.9 35.9 L199 35.5 L202.1 35.2 L205.2 34.9 L208.4 34.6 L211.5 34.4 L214.6 34.2 L217.8 34.1 L220.9 34 L224 34 L227.1 34 L230.2 34.1 L233.4 34.2 L236.5 34.4 L239.6 34.6 L242.8 34.9 L245.9 35.2 L249 35.5 L252.1 35.9 L255.2 36.4 L258.4 36.9 L261.5 37.4 L264.6 38 L267.8 38.6 L270.9 39.2 L274 39.9"/>
  <line class="fig-line" x1="12" y1="164" x2="288" y2="164"/>
  <line class="half-cut" x1="124" y1="30" x2="124" y2="170"/>
  <text class="fig-note" x="49" y="180" text-anchor="middle">12</text>
  <text class="fig-note" x="99" y="180" text-anchor="middle">13</text>
  <text class="fig-note" x="149" y="180" text-anchor="middle">14</text>
  <text class="fig-note" x="199" y="180" text-anchor="middle">15</text>
  <text class="fig-note" x="249" y="180" text-anchor="middle">16</text>
  <text class="fig-text" x="124" y="195" text-anchor="middle">13.5</text>
  <text class="fig-text" x="74" y="22" text-anchor="middle">fewer than 14</text>
  <text class="fig-note" x="204" y="22" text-anchor="middle">14 or more</text>
</svg>
```

```html figure=rules
<svg viewBox="0 0 300 254" role="img" aria-label="Counts 4 to 8 as boxes 1 wide, with the counts asked for filled. At most 6 ends at 6.5. Fewer than 6 ends at 5.5. At least 6 starts at 5.5. More than 6 starts at 6.5. Exactly 6 runs from 5.5 to 6.5.">
  <style>.rules-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .rules-out { fill: none; stroke: var(--muted); } .rules-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; } .rules-cut { stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="31">at most 6</text>
  <rect class="rules-in" x="118" y="14" width="34" height="24"/>
  <text class="fig-text" x="135" y="31" text-anchor="middle">4</text>
  <rect class="rules-in" x="152" y="14" width="34" height="24"/>
  <text class="fig-text" x="169" y="31" text-anchor="middle">5</text>
  <rect class="rules-in" x="186" y="14" width="34" height="24"/>
  <text class="fig-text" x="203" y="31" text-anchor="middle">6</text>
  <rect class="rules-out" x="220" y="14" width="34" height="24"/>
  <text class="fig-note" x="237" y="31" text-anchor="middle">7</text>
  <rect class="rules-out" x="254" y="14" width="34" height="24"/>
  <text class="fig-note" x="271" y="31" text-anchor="middle">8</text>
  <line class="rules-cut" x1="220" y1="10" x2="220" y2="42"/>
  <text class="fig-note" x="220" y="55" text-anchor="middle">6.5</text>
  <text class="fig-note" x="8" y="79">fewer than 6</text>
  <rect class="rules-in" x="118" y="62" width="34" height="24"/>
  <text class="fig-text" x="135" y="79" text-anchor="middle">4</text>
  <rect class="rules-in" x="152" y="62" width="34" height="24"/>
  <text class="fig-text" x="169" y="79" text-anchor="middle">5</text>
  <rect class="rules-out" x="186" y="62" width="34" height="24"/>
  <text class="fig-note" x="203" y="79" text-anchor="middle">6</text>
  <rect class="rules-out" x="220" y="62" width="34" height="24"/>
  <text class="fig-note" x="237" y="79" text-anchor="middle">7</text>
  <rect class="rules-out" x="254" y="62" width="34" height="24"/>
  <text class="fig-note" x="271" y="79" text-anchor="middle">8</text>
  <line class="rules-cut" x1="186" y1="58" x2="186" y2="90"/>
  <text class="fig-note" x="186" y="103" text-anchor="middle">5.5</text>
  <text class="fig-note" x="8" y="127">at least 6</text>
  <rect class="rules-out" x="118" y="110" width="34" height="24"/>
  <text class="fig-note" x="135" y="127" text-anchor="middle">4</text>
  <rect class="rules-out" x="152" y="110" width="34" height="24"/>
  <text class="fig-note" x="169" y="127" text-anchor="middle">5</text>
  <rect class="rules-in" x="186" y="110" width="34" height="24"/>
  <text class="fig-text" x="203" y="127" text-anchor="middle">6</text>
  <rect class="rules-in" x="220" y="110" width="34" height="24"/>
  <text class="fig-text" x="237" y="127" text-anchor="middle">7</text>
  <rect class="rules-in" x="254" y="110" width="34" height="24"/>
  <text class="fig-text" x="271" y="127" text-anchor="middle">8</text>
  <line class="rules-cut" x1="186" y1="106" x2="186" y2="138"/>
  <text class="fig-note" x="186" y="151" text-anchor="middle">5.5</text>
  <text class="fig-note" x="8" y="175">more than 6</text>
  <rect class="rules-out" x="118" y="158" width="34" height="24"/>
  <text class="fig-note" x="135" y="175" text-anchor="middle">4</text>
  <rect class="rules-out" x="152" y="158" width="34" height="24"/>
  <text class="fig-note" x="169" y="175" text-anchor="middle">5</text>
  <rect class="rules-out" x="186" y="158" width="34" height="24"/>
  <text class="fig-note" x="203" y="175" text-anchor="middle">6</text>
  <rect class="rules-in" x="220" y="158" width="34" height="24"/>
  <text class="fig-text" x="237" y="175" text-anchor="middle">7</text>
  <rect class="rules-in" x="254" y="158" width="34" height="24"/>
  <text class="fig-text" x="271" y="175" text-anchor="middle">8</text>
  <line class="rules-cut" x1="220" y1="154" x2="220" y2="186"/>
  <text class="fig-note" x="220" y="199" text-anchor="middle">6.5</text>
  <text class="fig-note" x="8" y="223">exactly 6</text>
  <rect class="rules-out" x="118" y="206" width="34" height="24"/>
  <text class="fig-note" x="135" y="223" text-anchor="middle">4</text>
  <rect class="rules-out" x="152" y="206" width="34" height="24"/>
  <text class="fig-note" x="169" y="223" text-anchor="middle">5</text>
  <rect class="rules-in" x="186" y="206" width="34" height="24"/>
  <text class="fig-text" x="203" y="223" text-anchor="middle">6</text>
  <rect class="rules-out" x="220" y="206" width="34" height="24"/>
  <text class="fig-note" x="237" y="223" text-anchor="middle">7</text>
  <rect class="rules-out" x="254" y="206" width="34" height="24"/>
  <text class="fig-note" x="271" y="223" text-anchor="middle">8</text>
  <line class="rules-cut" x1="186" y1="202" x2="186" y2="234"/>
  <text class="fig-note" x="186" y="247" text-anchor="middle">5.5</text>
  <line class="rules-cut" x1="220" y1="202" x2="220" y2="234"/>
  <text class="fig-note" x="220" y="247" text-anchor="middle">6.5</text>
</svg>
```

```html figure=fits
<svg viewBox="0 0 300 304" role="img" aria-label="Binomial bars with their normal curves, on one scale. n = 40, p = 0.05: bars lopsided against 0, and the curve runs below 0 and misses the bar tops. n = 25, p = 0.36: close. n = 45, p = 0.47: the curve passes through the bar tops.">
  <style>.fits-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .fits-out { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); } .fits-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; } .fits-cut { stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="fits-out" x="34.1" y="65" width="7.8" height="39"/>
  <rect class="fits-out" x="41.9" y="21.9" width="7.8" height="82.1"/>
  <rect class="fits-out" x="49.7" y="19.7" width="7.8" height="84.3"/>
  <rect class="fits-out" x="57.5" y="47.8" width="7.8" height="56.2"/>
  <rect class="fits-out" x="65.3" y="76.7" width="7.8" height="27.3"/>
  <rect class="fits-out" x="73.1" y="93.6" width="7.8" height="10.4"/>
  <rect class="fits-out" x="80.9" y="100.8" width="7.8" height="3.2"/>
  <rect class="fits-out" x="88.7" y="103.2" width="7.8" height="0.8"/>
  <path class="fits-curve" d="M16 103.8 L16.9 103.7 L17.9 103.7 L18.8 103.5 L19.7 103.4 L20.7 103.2 L21.6 102.9 L22.6 102.6 L23.5 102.3 L24.4 101.8 L25.4 101.2 L26.3 100.5 L27.3 99.6 L28.2 98.6 L29.1 97.4 L30.1 96 L31 94.3 L32 92.4 L32.9 90.2 L33.8 87.8 L34.8 85 L35.7 81.9 L36.7 78.6 L37.6 75 L38.5 71 L39.5 66.9 L40.4 62.5 L41.4 58 L42.3 53.4 L43.3 48.7 L44.2 44.1 L45.1 39.6 L46.1 35.3 L47 31.2 L48 27.5 L48.9 24.2 L49.8 21.4 L50.8 19.1 L51.7 17.5 L52.7 16.5 L53.6 16.2 L54.5 16.5 L55.5 17.5 L56.4 19.1 L57.4 21.4 L58.3 24.2 L59.2 27.5 L60.2 31.2 L61.1 35.3 L62.1 39.6 L63 44.1 L63.9 48.7 L64.9 53.4 L65.8 58 L66.8 62.5 L67.7 66.9 L68.7 71 L69.6 75 L70.5 78.6 L71.5 81.9 L72.4 85 L73.4 87.8 L74.3 90.2 L75.2 92.4 L76.2 94.3 L77.1 96 L78.1 97.4 L79 98.6 L79.9 99.6 L80.9 100.5 L81.8 101.2 L82.8 101.8 L83.7 102.3 L84.6 102.6 L85.6 102.9 L86.5 103.2 L87.5 103.4 L88.4 103.5 L89.3 103.7 L90.3 103.7 L91.2 103.8"/>
  <line class="fig-line" x1="8" y1="104" x2="292" y2="104"/>
  <text class="fig-text" x="210" y="54" text-anchor="middle">np = 2</text>
  <text class="fig-note" x="210" y="69" text-anchor="middle">n = 40, p = 0.05</text>
  <rect class="fits-out" x="49.7" y="189.6" width="7.8" height="0.4"/>
  <rect class="fits-out" x="57.5" y="188.2" width="7.8" height="1.8"/>
  <rect class="fits-out" x="65.3" y="184.5" width="7.8" height="5.5"/>
  <rect class="fits-out" x="73.1" y="177" width="7.8" height="13"/>
  <rect class="fits-out" x="80.9" y="165.7" width="7.8" height="24.3"/>
  <rect class="fits-out" x="88.7" y="152.9" width="7.8" height="37.1"/>
  <rect class="fits-out" x="96.5" y="143.1" width="7.8" height="46.9"/>
  <rect class="fits-out" x="104.3" y="140.1" width="7.8" height="49.9"/>
  <rect class="fits-out" x="112.1" y="145.1" width="7.8" height="44.9"/>
  <rect class="fits-out" x="119.9" y="155.6" width="7.8" height="34.4"/>
  <rect class="fits-out" x="127.7" y="167.4" width="7.8" height="22.6"/>
  <rect class="fits-out" x="135.5" y="177.3" width="7.8" height="12.7"/>
  <rect class="fits-out" x="143.3" y="183.9" width="7.8" height="6.1"/>
  <rect class="fits-out" x="151.1" y="187.5" width="7.8" height="2.5"/>
  <rect class="fits-out" x="158.9" y="189.1" width="7.8" height="0.9"/>
  <path class="fits-curve" d="M42.7 189.9 L44.3 189.9 L46 189.8 L47.6 189.7 L49.2 189.6 L50.9 189.5 L52.5 189.4 L54.1 189.2 L55.8 189 L57.4 188.7 L59.1 188.4 L60.7 188 L62.3 187.5 L64 186.9 L65.6 186.2 L67.2 185.4 L68.9 184.4 L70.5 183.3 L72.2 182.1 L73.8 180.7 L75.4 179.1 L77.1 177.3 L78.7 175.4 L80.4 173.3 L82 171.1 L83.6 168.7 L85.3 166.2 L86.9 163.6 L88.5 160.9 L90.2 158.3 L91.8 155.6 L93.5 153 L95.1 150.5 L96.7 148.2 L98.4 146.1 L100 144.2 L101.6 142.6 L103.3 141.3 L104.9 140.3 L106.6 139.8 L108.2 139.6 L109.8 139.8 L111.5 140.3 L113.1 141.3 L114.8 142.6 L116.4 144.2 L118 146.1 L119.7 148.2 L121.3 150.5 L122.9 153 L124.6 155.6 L126.2 158.3 L127.9 160.9 L129.5 163.6 L131.1 166.2 L132.8 168.7 L134.4 171.1 L136 173.3 L137.7 175.4 L139.3 177.3 L141 179.1 L142.6 180.7 L144.2 182.1 L145.9 183.3 L147.5 184.4 L149.1 185.4 L150.8 186.2 L152.4 186.9 L154.1 187.5 L155.7 188 L157.3 188.4 L159 188.7 L160.6 189 L162.3 189.2 L163.9 189.4 L165.5 189.5 L167.2 189.6 L168.8 189.7 L170.4 189.8 L172.1 189.9 L173.7 189.9"/>
  <line class="fig-line" x1="8" y1="190" x2="292" y2="190"/>
  <text class="fig-text" x="232" y="156" text-anchor="middle">np = 9</text>
  <text class="fig-note" x="232" y="171" text-anchor="middle">n = 25, p = 0.36</text>
  <rect class="fits-out" x="127.7" y="263.2" width="7.8" height="0.8"/>
  <rect class="fits-out" x="135.5" y="262.2" width="7.8" height="1.8"/>
  <rect class="fits-out" x="143.3" y="260.3" width="7.8" height="3.7"/>
  <rect class="fits-out" x="151.1" y="257.2" width="7.8" height="6.8"/>
  <rect class="fits-out" x="158.9" y="252.8" width="7.8" height="11.2"/>
  <rect class="fits-out" x="166.7" y="247" width="7.8" height="17"/>
  <rect class="fits-out" x="174.5" y="240.6" width="7.8" height="23.4"/>
  <rect class="fits-out" x="182.3" y="234.5" width="7.8" height="29.5"/>
  <rect class="fits-out" x="190.1" y="230" width="7.8" height="34"/>
  <rect class="fits-out" x="197.9" y="228.1" width="7.8" height="35.9"/>
  <rect class="fits-out" x="205.7" y="229.2" width="7.8" height="34.8"/>
  <rect class="fits-out" x="213.5" y="233.2" width="7.8" height="30.8"/>
  <rect class="fits-out" x="221.3" y="238.9" width="7.8" height="25.1"/>
  <rect class="fits-out" x="229.1" y="245.3" width="7.8" height="18.7"/>
  <rect class="fits-out" x="236.9" y="251.3" width="7.8" height="12.7"/>
  <rect class="fits-out" x="244.7" y="256.1" width="7.8" height="7.9"/>
  <rect class="fits-out" x="252.5" y="259.5" width="7.8" height="4.5"/>
  <rect class="fits-out" x="260.3" y="261.6" width="7.8" height="2.4"/>
  <rect class="fits-out" x="268.1" y="262.9" width="7.8" height="1.1"/>
  <rect class="fits-out" x="275.9" y="263.5" width="7.8" height="0.5"/>
  <path class="fits-curve" d="M111.6 263.9 L113.9 263.9 L116.1 263.9 L118.4 263.8 L120.7 263.7 L123 263.7 L125.3 263.6 L127.6 263.4 L129.8 263.3 L132.1 263.1 L134.4 262.8 L136.7 262.6 L139 262.2 L141.3 261.8 L143.6 261.3 L145.8 260.7 L148.1 260 L150.4 259.2 L152.7 258.3 L155 257.3 L157.3 256.2 L159.6 254.9 L161.8 253.5 L164.1 252 L166.4 250.4 L168.7 248.7 L171 246.9 L173.3 245.1 L175.5 243.2 L177.8 241.2 L180.1 239.3 L182.4 237.5 L184.7 235.7 L187 234 L189.3 232.5 L191.5 231.1 L193.8 230 L196.1 229.1 L198.4 228.4 L200.7 228 L203 227.8 L205.3 228 L207.5 228.4 L209.8 229.1 L212.1 230 L214.4 231.1 L216.7 232.5 L219 234 L221.3 235.7 L223.5 237.5 L225.8 239.3 L228.1 241.2 L230.4 243.2 L232.7 245.1 L235 246.9 L237.2 248.7 L239.5 250.4 L241.8 252 L244.1 253.5 L246.4 254.9 L248.7 256.2 L251 257.3 L253.2 258.3 L255.5 259.2 L257.8 260 L260.1 260.7 L262.4 261.3 L264.7 261.8 L267 262.2 L269.2 262.6 L271.5 262.8 L273.8 263.1 L276.1 263.3 L278.4 263.4 L280.7 263.6 L282.9 263.7 L285.2 263.7 L287.5 263.8 L289.8 263.9 L292.1 263.9 L294.4 263.9"/>
  <line class="fig-line" x1="8" y1="264" x2="292" y2="264"/>
  <text class="fig-text" x="66" y="238" text-anchor="middle">np = 21.15</text>
  <text class="fig-note" x="66" y="253" text-anchor="middle">n = 45, p = 0.47</text>
  <text class="fig-note" x="38" y="280" text-anchor="middle">0</text>
  <text class="fig-note" x="116" y="280" text-anchor="middle">10</text>
  <text class="fig-note" x="194" y="280" text-anchor="middle">20</text>
  <text class="fig-note" x="272" y="280" text-anchor="middle">30</text>
  <text class="fig-note" x="150" y="296" text-anchor="middle">successes</text>
</svg>
```

```html figure=far
<svg viewBox="0 0 300 190" role="img" aria-label="Two axes under one narrow bell centred at 80 successes. 80, 120, 160 and 200 successes are 0, 5, 10 and 15 standard deviations from the mean. Exactly 180 is over 12 of them out and more than 200 over 15, where the bell has no visible height.">
  <style>.far-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .far-out { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); } .far-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; } .far-cut { stroke: var(--fg); stroke-width: 2; }</style>
  <path class="far-in" d="M19.4 103.8 L21 103.8 L22.6 103.6 L24.2 103.5 L25.7 103.2 L27.3 102.9 L28.9 102.5 L30.5 101.9 L32.1 101.2 L33.7 100.2 L35.3 99 L36.9 97.5 L38.4 95.6 L40 93.4 L41.6 90.7 L43.2 87.6 L44.8 84 L46.4 79.9 L48 75.5 L49.5 70.6 L51.1 65.5 L52.7 60.2 L54.3 54.8 L55.9 49.6 L57.5 44.5 L59.1 39.9 L60.7 35.8 L62.2 32.5 L63.8 30 L65.4 28.5 L67 28 L68.6 28.5 L70.2 30 L71.8 32.5 L73.3 35.8 L74.9 39.9 L76.5 44.5 L78.1 49.6 L79.7 54.8 L81.3 60.2 L82.9 65.5 L84.5 70.6 L86 75.5 L87.6 79.9 L89.2 84 L90.8 87.6 L92.4 90.7 L94 93.4 L95.6 95.6 L97.1 97.5 L98.7 99 L100.3 100.2 L101.9 101.2 L103.5 101.9 L105.1 102.5 L106.7 102.9 L108.3 103.2 L109.8 103.5 L111.4 103.6 L113 103.8 L114.6 103.8 L114.6 104 L19.4 104 Z"/>
  <line class="fig-line" x1="8" y1="104" x2="292" y2="104"/>
  <line class="fig-line" x1="8" y1="150" x2="292" y2="150"/>
  <line class="fig-line" x1="67" y1="104" x2="67" y2="108"/>
  <text class="fig-note" x="67" y="120" text-anchor="middle">80</text>
  <line class="fig-line" x1="67" y1="150" x2="67" y2="154"/>
  <text class="fig-note" x="67" y="166" text-anchor="middle">0</text>
  <line class="fig-line" x1="135" y1="104" x2="135" y2="108"/>
  <text class="fig-note" x="135" y="120" text-anchor="middle">120</text>
  <line class="fig-line" x1="135" y1="150" x2="135" y2="154"/>
  <text class="fig-note" x="135" y="166" text-anchor="middle">5</text>
  <line class="fig-line" x1="203" y1="104" x2="203" y2="108"/>
  <text class="fig-note" x="203" y="120" text-anchor="middle">160</text>
  <line class="fig-line" x1="203" y1="150" x2="203" y2="154"/>
  <text class="fig-note" x="203" y="166" text-anchor="middle">10</text>
  <line class="fig-line" x1="271" y1="104" x2="271" y2="108"/>
  <text class="fig-note" x="271" y="120" text-anchor="middle">200</text>
  <line class="fig-line" x1="271" y1="150" x2="271" y2="154"/>
  <text class="fig-note" x="271" y="166" text-anchor="middle">15</text>
  <line class="far-cut" x1="236.2" y1="78" x2="236.2" y2="104"/>
  <line class="far-cut" x1="271.9" y1="46" x2="271.9" y2="104"/>
  <text class="fig-text" x="242.2" y="72" text-anchor="end">exactly 180</text>
  <text class="fig-text" x="287.9" y="40" text-anchor="end">more than 200</text>
  <text class="fig-text" x="67" y="18" text-anchor="middle">nearly all</text>
  <text class="fig-note" x="150" y="136" text-anchor="middle">successes out of 400</text>
  <text class="fig-note" x="150" y="182" text-anchor="middle">SDs from the mean, z</text>
</svg>
```
