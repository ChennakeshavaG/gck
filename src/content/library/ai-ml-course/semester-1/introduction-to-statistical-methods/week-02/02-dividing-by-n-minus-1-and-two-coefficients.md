---
title: "Why a sample divides by n - 1, and two coefficients"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why sample variance uses n minus 1 instead of n, seen two ways, then the coefficient of variation and the coefficient of skewness."
---

In the [previous post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) we computed the variance and standard deviation of two groups of nine values. Quick reminder: a **deviation** is a value minus the mean. The **sum of squares**, $SS$, adds up the squared deviations. The variance is $SS$ divided by a count, and the standard deviation is the square root of the variance, back in the units of the data.

Group 1 was 2, 8, 5, 3, 7, 8, 5, 2, 5. Mean 5, $SS = 44$, variance $44/8 = 5.5$, standard deviation $s \approx 2.345$. Group 2 was 1, 15, 5, 5, 6, 3, 5, 2, 3. Mean 5, $SS = 134$, variance $134/8 = 16.75$, $s \approx 4.093$.

Nine values, yet we divided by 8. Why not 9? And if you try this in code, you will find that programs do not agree on the divisor by default: the same nine values give 2.345 in one function and 2.211 in another. This post explains the reason for $n - 1$, in two ways, and then puts the standard deviation to work in two coefficients: one for comparing spread and one for measuring skew.

## Population or sample

The question you are answering decides the divisor.

A [population](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) is every value you care about. A [sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) is a subset drawn from that population to stand in for it. A "sample" here means a set of values, not a single row.

Consider the orders a shop took last month. If the question is about last month, all of those orders together are the population. If you pick 50 of those orders at random to judge the month as a whole, those 50 are a sample.

For a whole population, divide $SS$ by $N$. For a sample used to judge a population, divide by $n - 1$:

$$
\begin{aligned}
\sigma^2 &= \frac{\sum (X - \mu)^2}{N} \\[6pt]
s^2 &= \frac{\sum (X - \bar{x})^2}{n - 1}
\end{aligned}
$$

Here $\mu$ is the population [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) and $\bar{x}$ is the sample mean.

Take group 1's $SS = 44$. If these nine values are the entire population, the variance is $44/9 \approx 4.89$ and the standard deviation is 2.211. If they are a sample, the variance is $44/8 = 5.5$ and the standard deviation is 2.345. Only the divisor differs.

```figure
div
Group 1's sum of squares divided two ways: by N for a population, by n minus 1 for a sample.
```

This distinction also applies to covariance, which measures how two columns vary together: a sample covariance divides by $n - 1$.

## Why n minus 1: the sample falls short

The goal of inferential statistics is to judge a population from a sample. If you compute a sample's variance the population way, dividing by $n$, the result is too small on average.

We can see this by trying every possible sample from a population small enough to list. Take the population 2, 4, 9. Its mean is 5 and its variance is $26/3 \approx 8.67$.

Now draw two values, putting the first back before drawing the second (so the draw 2, 2 is possible). There are nine such pairs. Independent draws from a large population behave the same way.

```figure
draws
All nine ways to draw two values from the population 2, 4, 9, with the sum of squares of each pair.
```

The nine pairs have $SS$ values of 0, 2, 24.5, 2, 0, 12.5, 24.5, 12.5, and 0. Their total is 78.

Divide each $SS$ by $n - 1 = 1$ and average: $78/9 \approx 8.67$, exactly the population variance. Divide each by $n = 2$ and average: 4.33, only half of it.

Why does dividing by $n$ fall short? Because deviations are measured from the sample's own mean $\bar{x}$. The sum of squared distances from $\bar{x}$ is smaller than from any other point, so it is smaller than the sum of squared distances from $\mu$, unless $\bar{x}$ and $\mu$ happen to be equal. Using $n - 1$ in place of $n$ multiplies the result by $n/(n - 1)$, here by 2. This correction is exact on average when the values are drawn independently from the same population.

An estimator whose results, averaged over all possible samples, equal the population value is called **unbiased**. $SS/(n - 1)$ is unbiased for $\sigma^2$ under independent draws. $SS/n$ is **biased**: it systematically underestimates. This bias belongs to the method of estimation. It is a different thing from a [biased sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), where the rows themselves do not represent the population.

"On average" is the key phrase. Any one sample can spread more than the population: the pair 2, 9 has $s^2 = 24.5/1 = 24.5$, far above 8.67. And a sample's range is never wider than its population's, usually narrower: only 2 of the 9 pairs hold both 2 and 9.

One more subtlety: only $s^2$ is unbiased. Its square root $s$ comes out too small on average, usually more so for small samples. Across the nine pairs, $s$ averages 2.20, while $\sigma \approx 2.94$.

## Why n minus 1: degrees of freedom

There is a second way to see the same $n - 1$: count how many values are still free to vary.

**Degrees of freedom** (df) is the number of values that can be chosen freely once a constraint must hold.

Before looking at the figure, try this: three numbers must add to 100. How many of them can you choose freely?

```figure
free
Three examples of fixed totals, with the last value in each row fixed by the others.
```

If $a + b = 80$ and you choose $a = 55$, then $b = 80 - 55 = 25$. One value is free: $2 - 1 = 1$.

If $a + b + c = 100$ and you choose 45 and 35, then $c = 100 - 80 = 20$. Two values are free: $3 - 1 = 2$.

Group 1 has nine deviations from its mean, and [deviations from the mean always add to zero](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/). The first eight are $-3, 3, 0, -2, 2, 3, 0, -3$, which add to 0, so the ninth must be 0 as well. Eight are free: $9 - 1 = 8$.

Which value counts as the "fixed" one does not matter. Any single value follows from the rest and the constraint.

A known mean is a constraint of this kind. Ten values with a mean of 25 must total $10 \times 25 = 250$. Nine are free; the tenth is 250 minus their sum. df is $10 - 1 = 9$. Each independent constraint of this form (a fixed sum) takes away one degree of freedom.

For the sample variance, the deviations are taken from the sample's own mean, so they always add to zero. That is one constraint. The $n$ deviations therefore carry only $n - 1$ free pieces of information about spread, and $SS$ is divided by $n - 1$. This $n - 1$ is called the degrees of freedom of the sample variance.

What if the population mean $\mu$ is known and you take each sample value's deviation from $\mu$ instead? Those deviations need not add to zero, so there is no constraint, all $n$ are free, and you divide by $n$. For the nine pairs above, dividing the squared distances from $\mu = 5$ by 2 gives an average that is again 8.67.

The count of free values tells you the divisor. The nine-pair experiment confirms that this divisor is correct on average.

One edge case: a sample of a single value has $n - 1 = 0$. There is no free deviation, the fraction becomes $0/0$, and the sample variance is not defined. A single value says nothing about spread.

## Three quick checks

Answer each one before opening the answers.

1. A sample of four scores has $SS = 24$. Is the variance 6, 7, 8, or 12?
2. True or false: a sample systematically has less variability than a population.
3. True or false: the standard deviation is the distance from the mean to the farthest point.

> **Answers.**
>
> 1. Variance is 8. $n - 1 = 3$, so $24/3 = 8$. Dividing by 4 gives 6, which is correct only if the four scores are the whole population.
>
> 2. True. Computed as for a population, a sample's variance falls short on average. The $n - 1$ divisor corrects for this. But any one particular sample can still spread more than the population.
>
> 3. False. The standard deviation uses every value's deviation, not the distance to the farthest point. Group 2: the farthest value is 10 away from the mean, yet $s = 4.093$.

## The two divisors in code, and in z-scores

Whether you have 200 values or 200 million, a program does the arithmetic with the same formulas. What you need to watch is the default divisor.

```python
import statistics as st
import numpy as np

g1 = [2, 8, 5, 3, 7,
      8, 5, 2, 5]
st.stdev(g1)       # 2.345...
st.pstdev(g1)      # 2.211...
np.std(g1)         # 2.211...
np.std(g1, ddof=1) # 2.345...
```

The first and last lines divide by $n - 1$; the middle two divide by $N$. NumPy divides by $N$ unless told otherwise. The parameter `ddof` stands for "delta degrees of freedom": the divisor is $n$ minus `ddof`. Pandas `Series.std()` divides by $n - 1$ by default.

The same rule applies to the variance functions: `statistics.variance` uses $n - 1$, `statistics.pvariance` uses $N$, `np.var` uses $N$, and `Series.var()` uses $n - 1$.

This matters for [z-scores](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), which measure how many standard deviations a value lies from the mean. In that earlier post, the standard deviation divides by $N$.

The 8 in group 1 has a deviation of 3. With $s$ (dividing by $n - 1$): $3/2.345 \approx 1.28$. With the population standard deviation (dividing by $N$): $3/2.211 \approx 1.36$.

The 15 in group 2 has a deviation of 10. With $s$: $10/4.093 \approx 2.44$. With $N$: $\sqrt{134/9} \approx 3.859$, so $10/3.859 \approx 2.59$.

Dividing by $N$ gives a smaller standard deviation, so z-scores end up slightly further from zero. The gap shrinks as the count grows. The two standard deviations differ by the factor $\sqrt{n/(n-1)}$, which is about 1.061 for 9 values and about 1.0025 for 200.

## Coefficient of variation

Is a standard deviation of 5 large? That depends on the mean. Around a mean of 10, it is large. Around a mean of 1,000, it is small. And standard deviations measured in different units cannot be compared directly.

The **coefficient of variation** (CV) solves both problems by dividing the standard deviation by the mean, usually expressed as a percentage:

$$
\text{CV} = \frac{s}{\bar{x}} \times 100\%
$$

Use $s$ and $\bar{x}$ for a sample, $\sigma$ and $\mu$ for a population. The result has no unit, because the units of $s$ and $\bar{x}$ cancel.

For the two groups, treated as ratio data:

$$
\begin{aligned}
\text{group 1:}\quad
  2.345 / 5 &\approx 46.9\% \\
\text{group 2:}\quad
  4.093 / 5 &\approx 81.9\%
\end{aligned}
$$

The means are equal here, so CV gives the same ordering as $s$. It earns its place when means or units differ.

**Different means.** Two services handle requests. A has a mean response time of 50 ms with $s = 10$ ms, so CV is 20%. B has a mean of 500 ms with $s = 50$ ms, so CV is 10%. Which service varies more?

B spreads more in absolute milliseconds, but A varies more relative to its own mean. CV tells you that A's response times are more spread out for their size.

**Different units.** Five heights: 165, 170, 162, 158, 155 cm. The mean is 162 cm.

$$
\begin{aligned}
SS &= 9 + 64 + 0 + 16 + 49 \\
   &= 138
\end{aligned}
$$

$s = \sqrt{138/4} \approx 5.87$ cm. CV is about 3.6%. Express the same heights in metres: $s \approx 0.0587$, mean 1.62, and CV is still about 3.6%. The unit cancels.

**Conditions.** CV requires a [ratio scale](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/), where zero means "none." An [interval scale](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/) like Celsius breaks it. Take 10, 20, 30 degrees C: mean 20, $s = 10$, CV 50%. The same temperatures in Fahrenheit are 50, 68, 86: mean 68, $s = 18$, CV about 26.5%. Same days, two answers. The conversion multiplies by 1.8 and then adds 32. Multiplying rescales the mean and the deviations alike, but the added 32 moves only the mean.

CV also requires a mean that is not zero (division by zero) and is meant for data with a positive mean. Near zero, CV becomes huge and unstable.

## Coefficient of skewness

[Skew](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) means one tail is longer than the other, named after the side of the tail. The mean is usually pulled towards the tail, away from the [mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/). The gap between mean and mode, measured in standard deviations, gives a number for skew:

$$
S_k = \frac{\text{mean} - \text{mode}}{\text{SD}}
$$

$S_k$ is the **coefficient of skewness**, also called Pearson's coefficient of skewness. SD is the standard deviation ($s$ for a sample). Dividing by SD removes the unit, so columns measured in different units can be compared, the same idea as CV.

For data with a single peak:

| $S_k$ | Reading |
| --- | --- |
| positive | tail to the right |
| zero | mean and mode agree |
| negative | tail to the left |

**Worked example.** The [13 days of server failures](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/): 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26. Before computing: given the 26 sitting far out on the right, what sign do you expect?

The mean is $63/13 \approx 4.846$ and the mode is 3. $SS \approx 525.69$, divided by 12 gives about 43.81, so $s \approx 6.619$.

$$
\begin{aligned}
S_k &= \frac{4.846 - 3}{6.619} \\
    &= \frac{1.846}{6.619}
       \approx 0.279
\end{aligned}
$$

Positive: right-skewed, as the 26 far out on the right suggests.

**Negative case.** An [easy exam paper](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) of 30 students: mean 68, mode 80, $s \approx 22.19$. $S_k = -12/22.19 \approx -0.54$. The tail of low marks stretches to the left.

### The second form

When the mode is unclear, a second form uses the [empirical relation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) that mode is approximately 3 times the median minus 2 times the mean. Substituting that in place of the mode turns mean minus mode into 3 times (mean minus median):

$$
\begin{aligned}
S_k &= \frac{3\,(\text{mean} - \text{median})}
            {\text{SD}}
\end{aligned}
$$

The empirical relation is a rule of thumb for data with one peak, at most moderately skewed. The two forms agree only as far as that relation holds. Always say which form you used.

Server failures: the median is 3. $3 \times 1.846 / 6.619 \approx 0.837$, against 0.279 from the first form. Three times as large, because median and mode happen to be equal here and the factor of 3 inflates the numerator. The sign is the same.

Easy exam paper: the median is 75. $3 \times (-7)/22.19 \approx -0.95$, against $-0.54$. Same sign.

### Limits of the coefficient

The first form needs a single mode. When there is no clear mode, it cannot be applied.

A zero $S_k$ does not prove symmetry. Group 2 has mean, median, and mode all equal to 5, so both forms give 0. Yet the 15 has [no partner on the left](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/). The coefficient sees only the measures of centre. [Sample skewness from cubed deviations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) looks at every value, and it is positive for group 2.

Separate clusters can break the coefficient entirely. Consider the [seven values](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) 0, 0, 0, 85, 87, 88, 89. The mean is 49.86, the mode is 0, the median is 85, and $s \approx 46.65$. The first form gives about $+1.07$; the second form gives about $-2.26$. The signs are opposite. When data splits into separate clusters like this, draw it rather than relying on a single number.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $X$ | "X": a data value |
| $\sum$ | "sum of": add over all values |
| $\mu$ | "mu": population mean |
| $\bar{x}$ | "x bar": sample mean |
| $N$ | "big N": number of values in the population |
| $n$ | "little n": number of values in the sample |
| $SS$ | "S S": sum of squares |
| $\sigma^2$ | "sigma squared": population variance |
| $\sigma$ | "sigma": population standard deviation |
| $s^2$ | "s squared": sample variance |
| $s$ | "s": sample standard deviation |
| df | "d f": degrees of freedom |
| CV | "C V": coefficient of variation |
| $S_k$ | "S k": coefficient of skewness |

## What to remember

- Population: divide by $N$. Sample: divide by $n - 1$, because deviations from the sample's own mean are too small on average and only $n - 1$ of them are free.
- $SS/(n - 1)$ is correct on average for independent draws. Any one sample can still be far off.
- A program's default divisor: check it. NumPy uses $N$; `statistics.stdev` and pandas use $n - 1$.
- CV: standard deviation divided by the mean, no unit. Requires a ratio scale and a mean that is not zero.
- $S_k$: mean minus mode, divided by the standard deviation. Positive means the tail is to the right; negative means it is to the left. A zero value does not prove symmetry.
- CV of group 1: 46.9%. CV of group 2: 81.9%.

## Test yourself

1. $N$ or $n - 1$? (a) Response times of every request a service handled yesterday, to report yesterday's spread. (b) 50 requests picked at random from a month, to judge the month.
2. Population of two values, 1 and 3. List all four ways to draw two values (first put back). What is the average of $SS/(n - 1)$? Of $SS/n$? Compare each with the population variance.
3. Six numbers have a mean of 7. Five of them are 4, 6, 7, 9, 10. What is the sixth? How many degrees of freedom?
4. `np.std` returns 2.0 for a column of five values that are a sample from a larger population. What is the sample standard deviation?
5. Ratio data. (a) Sample 4, 6, 9, 10, 11 with mean 8 and $s \approx 2.92$: what is the CV? (b) Group 1 has CV 46.9%. What happens to the CV if you double every value? What if you add 10 to every value instead?
6. A column has mean 40, mode 46, standard deviation 12, and one peak. What is $S_k$, and which side is the tail on?

> **Answers.**
>
> 1. (a) $N$: every request from that day is the population for the question asked. (b) $n - 1$: the 50 requests are a sample used to judge the full month.
>
> 2. The population mean is 2 and $\sigma^2 = (1 + 1)/2 = 1$. The four pairs are (1, 1), (1, 3), (3, 1), (3, 3), with $SS$ values 0, 2, 2, 0, totalling 4. Divided by $n - 1 = 1$, the average is $4/4 = 1$, equal to $\sigma^2$. Divided by $n = 2$, the average is 0.5, half the population variance.
>
> 3. The total must be $6 \times 7 = 42$. The five given values add to 36, so the sixth is 6. Degrees of freedom: 5.
>
> 4. `np.std` divides by $N = 5$, so $SS = 5 \times 2^2 = 20$. The sample standard deviation is $s = \sqrt{20/4} = \sqrt{5} \approx 2.24$. This is what `np.std(x, ddof=1)` returns.
>
> 5. (a) $2.915/8 \approx 36.4\%$. (b) Doubling every value doubles both $s$ and the mean, so CV stays at 46.9%. Adding 10 leaves $s$ unchanged at 2.345 but raises the mean to 15, so CV falls to $2.345/15 \approx 15.6\%$.
>
> 6. The mean minus the mode is $40 - 46 = -6$, so $S_k = -6/12 = -0.5$. The tail is to the left.

## Figures

```html figure=div
<svg viewBox="0 0 300 150" role="img" aria-label="Group 1's sum of squares, 44, divided two ways. Treated as a whole population, it is divided by N, 9: variance 4.89, standard deviation 2.211. Treated as a sample, it is divided by n minus 1, 8: variance 5.5, standard deviation 2.345. The divisor is the only difference.">
  <style>.div-dot { fill: var(--muted); } .div-hi { fill: var(--accent); } .div-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .div-gap { stroke: var(--fg); fill: none; } .div-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .div-acct { fill: var(--accent); } .div-cell { fill: var(--surface); stroke: var(--line); } .div-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="div-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="90" y="8" width="120" height="26" rx="3"/>
  <text class="fig-note" x="150" y="25" text-anchor="middle">SS = 44</text>
  <path class="fig-line" d="M120 34 L76 70" marker-end="url(#div-arrow)"/>
  <text class="fig-note" x="8" y="56" text-anchor="start">population</text>
  <rect class="div-pick" x="8" y="72" width="136" height="26" rx="3"/>
  <text class="fig-text" x="76" y="89" text-anchor="middle">÷ N = 9</text>
  <text class="fig-note" x="76" y="120" text-anchor="middle">variance 4.89</text>
  <text class="fig-text" x="76" y="140" text-anchor="middle">sd 2.211</text>
  <path class="fig-line" d="M180 34 L224 70" marker-end="url(#div-arrow)"/>
  <text class="fig-note" x="292" y="56" text-anchor="end">sample</text>
  <rect class="div-pick" x="156" y="72" width="136" height="26" rx="3"/>
  <text class="fig-text" x="224" y="89" text-anchor="middle">÷ (n − 1) = 8</text>
  <text class="fig-note" x="224" y="120" text-anchor="middle">variance 5.5</text>
  <text class="fig-text" x="224" y="140" text-anchor="middle">sd 2.345</text>
</svg>
```

```html figure=draws
<svg viewBox="0 0 300 244" role="img" aria-label="All nine ways to draw two values, one after the other, from the population 2, 4, 9, whose variance is 8.67. Each small axis shows the two values drawn and the sum of squares of the pair: 0 for 2,2, 4,4 and 9,9; 2 for 2,4 and 4,2; 24.5 for 2,9 and 9,2; 12.5 for 4,9 and 9,4. The nine sums add to 78. Divided by n minus 1, which is 1, they average 8.67, the population variance. Divided by n, 2, they average 4.33.">
  <style>.draws-dot { fill: var(--muted); } .draws-hi { fill: var(--accent); } .draws-mean { stroke: var(--fg); stroke-width: 1.5; fill: none; } .draws-gap { stroke: var(--fg); fill: none; } .draws-acc { stroke: var(--accent); fill: none; stroke-width: 1.5; } .draws-acct { fill: var(--accent); } .draws-cell { fill: var(--surface); stroke: var(--line); } .draws-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">population 2, 4, 9; variance 8.67</text>
  <text class="fig-note" x="8" y="34">every way to draw two values</text>
  <path class="fig-line" d="M10 64 H98"/>
  <path class="fig-line" d="M30 64 V67"/>
  <text class="fig-note" x="30" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 64 V67"/>
  <text class="fig-note" x="46" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 64 V67"/>
  <text class="fig-note" x="86" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="93" text-anchor="middle">SS 0</text>
  <path class="fig-line" d="M106 64 H194"/>
  <path class="fig-line" d="M126 64 V67"/>
  <text class="fig-note" x="126" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 64 V67"/>
  <text class="fig-note" x="142" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 64 V67"/>
  <text class="fig-note" x="182" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="93" text-anchor="middle">SS 2</text>
  <path class="fig-line" d="M202 64 H290"/>
  <path class="fig-line" d="M222 64 V67"/>
  <text class="fig-note" x="222" y="77" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 64 V67"/>
  <text class="fig-note" x="238" y="77" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 64 V67"/>
  <text class="fig-note" x="278" y="77" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="93" text-anchor="middle">SS 24.5</text>
  <path class="fig-line" d="M10 114 H98"/>
  <path class="fig-line" d="M30 114 V117"/>
  <text class="fig-note" x="30" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 114 V117"/>
  <text class="fig-note" x="46" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 114 V117"/>
  <text class="fig-note" x="86" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="143" text-anchor="middle">SS 2</text>
  <path class="fig-line" d="M106 114 H194"/>
  <path class="fig-line" d="M126 114 V117"/>
  <text class="fig-note" x="126" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 114 V117"/>
  <text class="fig-note" x="142" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 114 V117"/>
  <text class="fig-note" x="182" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="143" text-anchor="middle">SS 0</text>
  <path class="fig-line" d="M202 114 H290"/>
  <path class="fig-line" d="M222 114 V117"/>
  <text class="fig-note" x="222" y="127" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 114 V117"/>
  <text class="fig-note" x="238" y="127" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 114 V117"/>
  <text class="fig-note" x="278" y="127" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="143" text-anchor="middle">SS 12.5</text>
  <path class="fig-line" d="M10 164 H98"/>
  <path class="fig-line" d="M30 164 V167"/>
  <text class="fig-note" x="30" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M46 164 V167"/>
  <text class="fig-note" x="46" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M86 164 V167"/>
  <text class="fig-note" x="86" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="54" y="193" text-anchor="middle">SS 24.5</text>
  <path class="fig-line" d="M106 164 H194"/>
  <path class="fig-line" d="M126 164 V167"/>
  <text class="fig-note" x="126" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M142 164 V167"/>
  <text class="fig-note" x="142" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M182 164 V167"/>
  <text class="fig-note" x="182" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="193" text-anchor="middle">SS 12.5</text>
  <path class="fig-line" d="M202 164 H290"/>
  <path class="fig-line" d="M222 164 V167"/>
  <text class="fig-note" x="222" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M238 164 V167"/>
  <text class="fig-note" x="238" y="177" text-anchor="middle">4</text>
  <path class="fig-line" d="M278 164 V167"/>
  <text class="fig-note" x="278" y="177" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="193" text-anchor="middle">SS 0</text>
  <g data-count="18"><circle class="draws-hi" cx="30" cy="60" r="3" data-item/><circle class="draws-hi" cx="30" cy="53.5" r="3" data-item/><circle class="draws-hi" cx="126" cy="60" r="3" data-item/><circle class="draws-hi" cx="142" cy="60" r="3" data-item/><circle class="draws-hi" cx="222" cy="60" r="3" data-item/><circle class="draws-hi" cx="278" cy="60" r="3" data-item/><circle class="draws-hi" cx="46" cy="110" r="3" data-item/><circle class="draws-hi" cx="30" cy="110" r="3" data-item/><circle class="draws-hi" cx="142" cy="110" r="3" data-item/><circle class="draws-hi" cx="142" cy="103.5" r="3" data-item/><circle class="draws-hi" cx="238" cy="110" r="3" data-item/><circle class="draws-hi" cx="278" cy="110" r="3" data-item/><circle class="draws-hi" cx="86" cy="160" r="3" data-item/><circle class="draws-hi" cx="30" cy="160" r="3" data-item/><circle class="draws-hi" cx="182" cy="160" r="3" data-item/><circle class="draws-hi" cx="142" cy="160" r="3" data-item/><circle class="draws-hi" cx="278" cy="160" r="3" data-item/><circle class="draws-hi" cx="278" cy="153.5" r="3" data-item/></g>
  <text class="fig-text draws-acct" x="8" y="218">SS ÷ (n − 1), averaged: 8.67</text>
  <text class="fig-note" x="8" y="236">SS ÷ n, averaged: 4.33</text>
</svg>
```

```html figure=free
<svg viewBox="0 0 300 214" role="img" aria-label="Three rows of boxes, each row with a fixed total. Two numbers adding to 80: 55 is chosen, 25 is fixed, so 1 is free. Three numbers adding to 100: 45 and 35 are chosen, 20 is fixed, so 2 are free. The nine deviations of group 1, which must add to 0: the first eight are minus 3, 3, 0, minus 2, 2, 3, 0, minus 3, and the ninth is fixed at 0, so 8 are free.">
  <style>.free-cell { fill: var(--surface); stroke: var(--line); } .free-pick { fill: var(--surface); stroke: var(--accent); stroke-width: 2; stroke-dasharray: 4 3; } .free-acct { fill: var(--accent); }</style>
  <text class="fig-note" x="10" y="18">a + b = 80</text>
  <text class="fig-text" x="290" y="18" text-anchor="end">1 free</text>
  <rect class="free-cell" x="10" y="28" width="28" height="24" rx="3"/>
  <text class="fig-note" x="24" y="44" text-anchor="middle">55</text>
  <rect class="free-pick" x="41.5" y="28" width="28" height="24" rx="3"/>
  <text class="fig-text free-acct" x="55.5" y="44" text-anchor="middle">25</text>
  <text class="fig-note" x="10" y="82">a + b + c = 100</text>
  <text class="fig-text" x="290" y="82" text-anchor="end">2 free</text>
  <rect class="free-cell" x="10" y="92" width="28" height="24" rx="3"/>
  <text class="fig-note" x="24" y="108" text-anchor="middle">45</text>
  <rect class="free-cell" x="41.5" y="92" width="28" height="24" rx="3"/>
  <text class="fig-note" x="55.5" y="108" text-anchor="middle">35</text>
  <rect class="free-pick" x="73" y="92" width="28" height="24" rx="3"/>
  <text class="fig-text free-acct" x="87" y="108" text-anchor="middle">20</text>
  <text class="fig-note" x="10" y="146">group 1 deviations add to 0</text>
  <text class="fig-text" x="290" y="146" text-anchor="end">8 free</text>
  <rect class="free-cell" x="10" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="24" y="172" text-anchor="middle">−3</text>
  <rect class="free-cell" x="41.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="55.5" y="172" text-anchor="middle">3</text>
  <rect class="free-cell" x="73" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="87" y="172" text-anchor="middle">0</text>
  <rect class="free-cell" x="104.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="118.5" y="172" text-anchor="middle">−2</text>
  <rect class="free-cell" x="136" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="150" y="172" text-anchor="middle">2</text>
  <rect class="free-cell" x="167.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="181.5" y="172" text-anchor="middle">3</text>
  <rect class="free-cell" x="199" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="213" y="172" text-anchor="middle">0</text>
  <rect class="free-cell" x="230.5" y="156" width="28" height="24" rx="3"/>
  <text class="fig-note" x="244.5" y="172" text-anchor="middle">−3</text>
  <rect class="free-pick" x="262" y="156" width="28" height="24" rx="3"/>
  <text class="fig-text free-acct" x="276" y="172" text-anchor="middle">0</text>
  <text class="fig-text free-acct" x="290" y="202" text-anchor="end">dashed: fixed by the total</text>
</svg>
```
