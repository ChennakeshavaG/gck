# Facts for "Hypothesis testing: the z test for a mean and a proportion"

Fragments on purpose: facts only, no wording to reuse. Letters and table values as in the earlier posts of the week.


## Links (full addresses, use each once or more)
- point and interval estimate, confidence interval, $\alpha$, $z_{\alpha/2}$, phone bills: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/
- sampling distribution, standard error: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/
- central limit theorem, $n \ge 30$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/
- z score of a sample mean, the 5% rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/
- sample proportion, its standard error, the rule of 15: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/
- t distribution, t table, degrees of freedom, chi-square, F: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/
- z table, left area $F(z)$, negative $z$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- parameter (of the population) and statistic (of the sample): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/
- prior probability, chance of a statement after the evidence: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- false positive and false negative of a classifier: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/

## What problem this solves. Figure `packets`
- machine fills packets, should average 500 g. $\sigma = 18$ g known from past quality records. random sample of 81 packets from a large lot, mean 496 g. question: is the machine underfilling?
- two explanations: machine right and this sample came out low by chance, or true mean really below 500
- interval post (link): which values of $\mu$ fit the sample. here: one value is claimed beforehand, does the sample speak against it?
- first step, with tools already known: suppose the machine is right, $\mu = 500$. how rare is a mean of 496 or less?
- $81 \ge 30$, so sample mean close to normal (link). standard error $\frac{18}{\sqrt{81}} = 2$ g. $z = \frac{496 - 500}{2} = -2$. left area $F(-2) = 0.0228$
- question for the reader, before `packets`: 4 g below 500, single packets vary by 18 g. ordinary or rare for a mean of 81?
- `packets`: bell of sample means if $\mu = 500$, axis in grams, $z$ axis below. shaded: 496 or less, 0.0228
- about 23 such samples in 1000 from a machine that is right. rare. rare enough? needs a line drawn beforehand
- idea of every test: assume the claim, work out how unusual the sample would be, give up the claim if too unusual

## The two hypotheses
- **null hypothesis** $H_0$, "H nought" or "H zero": the statement taken as true for the calculation. holds the equals sign. packets: $H_0: \mu = 500$
- **alternative hypothesis** $H_1$, "H one" (some books $H_a$): what the evidence would have to show. packets: $H_1: \mu < 500$
- about a parameter, $\mu$ or $P$. never about $\bar x$ or $\hat p$: the sample mean is known, 496, nothing to test. slip: $H_0: \bar x = 500$
- $\mu_0$, "mu nought": the claimed number, here 500
- why the equals sign in $H_0$: one exact value of $\mu$ fixes the centre of the bell. $\mu < 500$ gives no single bell
- often the claim itself is $H_0$. when somebody wants to **show** something (new method faster), that is $H_1$, and "no change" is $H_0$
- claim "at least 35": $H_0: \mu \ge 35$, $H_1: \mu < 35$. worked out at the edge, 35, the value of $H_0$ hardest to tell from $H_1$. true mean above 35: false rejection even rarer. many books write $H_0: \mu = 35$, same calculation

### One side or both. Figure `tails`

| words in the question | $H_1$ | reject on |
| --- | --- | --- |
| less, under, reduced | $\mu < \mu_0$ | the left |
| more, over, improved | $\mu > \mu_0$ | the right |
| different, changed | $\mu \ne \mu_0$ | both sides |

- first two: **one-sided** test (also one-tailed). third: **two-sided** (two-tailed)
- $H_1$ points at the tail
- "test the claim that the mean is 50", no direction: two-sided
- choose $H_1$ **before** looking at the data. looking first, then taking the side the sample fell on: at a 5% critical value on that side, false rejections happen 10% of the time, not 5%
- `tails`: three bells at 5%. all 5% on one side, cut at 1.645. or 2.5% on each side, cut at 1.96. shaded = reject

## Significance level and critical value
- **significance level** $\alpha$: the chance, fixed in advance, of rejecting $H_0$ when it is true. usual 5%, also 1%
- 1% when a false alarm is costly. price later: more real faults missed
- same letter as in the interval post (link), where $\alpha$ is both tails together. one-sided test: all of $\alpha$ in **one** tail. two-sided: $\frac\alpha2$ in each
- **critical value**: the $z$ where rejection starts. **rejection region**: everything beyond it

| $\alpha$ | one-sided | two-sided |
| --- | --- | --- |
| 5% | 1.645 | 1.96 |
| 1% | 2.326 | 2.576 |

- left-sided: minus sign in front. two-sided: both signs
- 2.326 is 2.33 in two decimals, as in the interval post
- slip: 1.96 for a one-sided test at 5%. 1.96 has 2.5% beyond it
- **test statistic**: the number computed from the sample and compared. mean, $\sigma$ known:

$$
z = \frac{\bar x - \mu_0}{\sigma/\sqrt n}
$$

- top: how far the sample is from the claim. bottom: standard error (link). $z$ = that distance counted in standard errors
- conditions: random sample, independent draws (or sample under 5% of the population), $\sigma$ known, and population normal or $n \ge 30$ with a population not very lopsided
- if all hold and $\mu = \mu_0$: $z$ standard normal (exactly for a normal population, otherwise closely)
- **z test**: a test whose statistic is standard normal when $H_0$ is true

### The packets, finished
- $H_0: \mu = 500$, $H_1: \mu < 500$, $\alpha = 0.05$. left-sided, critical value $-1.645$
- $z = -2$. $-2 < -1.645$, in the rejection region: reject $H_0$
- in words: at the 5% level the sample is evidence that the machine underfills
- at 1%: critical value $-2.326$. $-2$ is not beyond it: do not reject. same data, stricter line. so always state the level with the conclusion
- "statistically significant at 5%": means only: $H_0$ rejected at 5%

## The p value. Figure `pvalue`
- **p value**: the chance, if $H_0$ is true, of a test statistic at least as extreme as the one found. "extreme" = in the direction of $H_1$
- packets: $P(Z \le -2) = 0.0228$, the area already found
- rule: reject when the p value is below $\alpha$. $0.0228 < 0.05$ reject. $0.0228 > 0.01$ do not reject
- question for the reader, before `pvalue`: $z$ beyond the critical value. can the p value be above $\alpha$?
- **always the same decision** as the critical value, for the same $H_1$ and $\alpha$. critical value cuts off area $\alpha$. $z$ further out than it: less area beyond $z$ than $\alpha$. one compares positions on the axis, the other areas
- `pvalue`: left tail enlarged, twice, same scale. above: area 0.05 beyond $-1.645$. below: area 0.0228 beyond $-2$, smaller because $-2$ is further out
- p value says more: shows how near the line. 0.049 and 0.0001 both reject at 5%

| $H_1$ | p value |
| --- | --- |
| $\mu < \mu_0$ | $F(z)$ |
| $\mu > \mu_0$ | $1 - F(z)$ |
| $\mu \ne \mu_0$ | $2(1 - F(\lvert z \rvert))$ |

- $F(z)$: left area from the z table (link)
- two-sided: doubled, because a $z$ as far out on the other side would count as well. packets with $H_1: \mu \ne 500$: $2 \times 0.0228 = 0.0456$. computer without rounding: 0.0455
- slip: two-sided question, p value not doubled. or doubled **and** compared with $\frac\alpha2$
- sign check: $H_1: \mu > 500$ and $z = -2$: p value 0.9772, no evidence for "more". large $z$ on the wrong side never rejects in a one-sided test
- what a p value is **not**:
  - not the chance that $H_0$ is true. it is worked out **supposing** $H_0$ true. chance of $H_0$ itself would need a prior (link)
  - not the size of the effect, see "significant is not the same as large"
- letters: p value is neither $P$ (population proportion) nor $\hat p$ (sample proportion)

## Five steps
1. $H_0$ with the equals sign, $H_1$ with the side. about $\mu$ or $P$
2. $\alpha$, and check the conditions
3. test statistic
4. critical value, or p value
5. decision, then a sentence in the words of the question, with the level

## Two ways to be wrong. Figure `errors`

| | $H_0$ true | $H_0$ false |
| --- | --- | --- |
| reject | type I error, chance $\alpha$ | right |
| do not reject | right | type II error, chance $\beta$ |

- **Type I error**: $H_0$ true, rejected. false alarm. good machine stopped. chance $\alpha$, because $\alpha$ of the bell under $H_0$ lies in the rejection region
- **Type II error**: $H_0$ false, not rejected. miss. bad machine left running. chance $\beta$, "beta"
- likeness: false positive and false negative of a classifier (link), "positive" = reject
- one test makes at most one of the two: which one is possible depends on the truth, which nobody sees
- $\alpha$ is chosen. $\beta$ is not one number: depends on how far off the true value is
- packets, one-sided 5%: put the critical value back into grams: $500 - 1.645 \times 2 = 496.71$. reject when the mean of 81 is below 496.71
- question for the reader, before `errors`: true mean 495 g. how often is it missed?
- true mean 495: missed when $\bar x \ge 496.71$. bell now centred at 495, not 500:

$$
\begin{aligned}
z &= \frac{496.71 - 495}{2} = 0.855 \\
\beta &= P(Z \ge 0.855) \\
  &\approx 0.196
\end{aligned}
$$

- 0.196 by computer. z table with 0.86: 0.1949
- about 1 in 5 samples miss a machine 5 g too low
- `errors`: same cut in both. above: true mean 500, area below the cut = type I, 0.05. below: true mean 495, area above the cut = type II, 0.196
- slip: $\beta = 1 - \alpha$. wrong: the two areas belong to different bells

| changed | cut, grams | $\beta$ |
| --- | --- | --- |
| nothing (true mean 495) | 496.71 | 0.196 |
| true mean 498 | 496.71 | 0.741 |
| $\alpha = 1\%$, true mean 495 | 495.35 | 0.431 |
| $n = 162$, true mean 495 | 497.67 | 0.029 |

- $\alpha = 5\%$ and $n = 81$ unless the row says otherwise
- small fault, 498: missed 3 times in 4
- $\alpha$ smaller, same $n$: $\beta$ larger. fewer false alarms, more misses
- twice the sample, same $\alpha$: standard error 1.414, bells narrower, $\beta$ falls. more data is the way to make $\beta$ smaller without raising $\alpha$
- **power** $= 1 - \beta$: chance to catch a false $H_0$. 495 g: 0.804

- deeper: how many rejections are false alarms? 1000 machines, 900 right (500 g), 100 low (495 g), each tested at 5%. false alarms $0.05 \times 900 = 45$. caught $0.804 \times 100 \approx 80$. rejected 125, of which 45 were fine: 36%. so 5% is the share of **good machines** called bad, not the share of **rejections** that are wrong

## What "do not reject" means
- also "fail to reject". means: the sample is not unusual enough, at this level, to give up $H_0$
- does **not** mean: $H_0$ proved, or $H_0$ probably true
- reason 1: type II. true mean 498: 3 samples in 4 do not reject 500, though 500 is false
- reason 2: many claims pass the same data. phone bills (link), $\bar x = 510$, standard error 4.989: $\mu_0 = 505$, 510 and 515 all not rejected, two-sided at 5%. cannot all be true
- so not "we accept $H_0$" or "the claim is proved". say "the sample agrees with the claim" or "not enough evidence against it"
- likeness: court. found "not guilty": guilt not shown, innocence not shown either
- reject is not proof either: a true $H_0$ is rejected in 5% of samples. "evidence against"

### Significant is not the same as large
- 8100 packets, mean 499.6 g, $\sigma = 18$: standard error 0.2, $z = -2$, p value 0.0228, rejected at 5% like before. shortfall 0.4 g in 500
- very large $n$: tiny differences become significant. also look at the difference itself, or an interval for $\mu$

## More tests of a mean

### Worked example: fuel use
- maker claims a new car averages **at least** 35 miles per gallon. random sample of 49 cars: mean 34.2. $\sigma = 2.8$ known. 5% level
- doubt is about "less": $H_0: \mu \ge 35$ (worked at 35), $H_1: \mu < 35$. left-sided, critical value $-1.645$
- $49 \ge 30$. standard error $\frac{2.8}{7} = 0.4$. $z = \frac{34.2 - 35}{0.4} = -2.00$
- $-2.00 < -1.645$, p value 0.0228: reject. evidence at 5% that the average is below 35

### Worked example: a diagnosis tool
- company claims its tool shortens a diagnosis by 20 minutes on average. 36 patients at random: mean saving 18.2 minutes. $\sigma = 7.5$ minutes known. 5% level. does the sample speak against the claim?
- worry: saves less than claimed. $H_0: \mu = 20$, $H_1: \mu < 20$. critical value $-1.645$
- question for the reader: 18.2 is below 20. claim refuted?
- $36 \ge 30$. standard error $\frac{7.5}{6} = 1.25$. $z = \frac{18.2 - 20}{1.25} = -1.44$
- $-1.44$ not below $-1.645$. p value $F(-1.44) = 0.0749 > 0.05$: do not reject
- in words: not enough evidence, at 5%, that the average saving is below 20 minutes
- not shown: that it **is** 20 minutes
- possible error here: type II, a tool weaker than claimed goes into use. type I not possible, since $H_0$ was not rejected
- before relying on it: a larger sample, so a smaller $\beta$

## A test for a proportion
- claim about a share $P$ of a population. claimed value $P_0$, $Q_0 = 1 - P_0$. sample proportion $\hat p = \frac xn$ (link)

$$
z = \frac{\hat p - P_0}{\sqrt{P_0Q_0/n}}
$$

- under the root: the **claimed** values. reason: whole calculation supposes $H_0$ true, and then $P = P_0$ is known
- the interval (link) has $\hat p$ under the root: there no claimed value exists
- conditions: random sample, independent draws (or under 5% of the population), $nP_0 \ge 15$ and $nQ_0 \ge 15$ (rule of thumb, link)
- no $\sigma$ needed: $P_0$ fixes the spread
- same five steps, same critical values

### Worked example: a claimed cure rate
- maker claims a medicine cures 75% of patients. 380 of 500 patients picked at random are cured. test the claim at 1%
- no direction given: two-sided. $H_0: P = 0.75$, $H_1: P \ne 0.75$. critical values $\pm 2.576$
- $nP_0 = 375$, $nQ_0 = 125$, both at least 15
- $\hat p = \frac{380}{500} = 0.76$

$$
\begin{aligned}
\text{SE} &= \sqrt{\frac{0.75 \times 0.25}{500}} \\
  &\approx 0.01936 \\
z &= \frac{0.76 - 0.75}{0.01936} \approx 0.52
\end{aligned}
$$

- 0.52 between $-2.576$ and 2.576: do not reject
- p value from the table: $2(1 - 0.6985) = 0.603$. computer, $z = 0.516$: 0.606. far above 0.01
- in words: at 1% the sample agrees with the claim of 75%. does not prove it
- slip: 0.76 and 0.24 under the root. slip: counts in place of shares

### Two proportions
- two populations, two **independent** random samples. $x_1$ of $n_1$, $x_2$ of $n_2$. $H_0: P_1 = P_2$, $H_1: P_1 \ne P_2$
- under $H_0$ both samples come from one common share. best estimate uses all the data: **pooled proportion**

$$
\hat p = \frac{x_1 + x_2}{n_1 + n_2}, \quad
\hat q = 1 - \hat p
$$

$$
\begin{aligned}
\text{SE} &= \sqrt{\hat p\hat q
  \left(\frac1{n_1} + \frac1{n_2}\right)} \\
z &= \frac{\hat p_1 - \hat p_2}{\text{SE}}
\end{aligned}
$$

- here $\hat p$ with no number is the pooled one. $\hat p_1$, $\hat p_2$ the two samples
- plus under the root: variances of independent quantities add, also for a difference
- condition: $n_1\hat p$, $n_1\hat q$, $n_2\hat p$, $n_2\hat q$ all at least 15 (rule of thumb)
- example: vaccinated in city A 180 of 300, in city B 135 of 250. different at 5%?
- $\hat p_1 = 0.60$, $\hat p_2 = 0.54$. pooled $\frac{315}{550} \approx 0.5727$, $\hat q \approx 0.4273$. smallest of the four counts about 107
- SE $\approx 0.0424$. $z = \frac{0.06}{0.0424} \approx 1.42$. $1.42 < 1.96$: do not reject
- p value $2(1 - 0.9222) = 0.1556$, computer 0.157
- in words: 6 percentage points apart in the samples, but at 5% no significant difference between the cities. if the shares are equal, chance gives a gap this large, either way, about 16 times in 100
- slip: averaging 0.60 and 0.54. gives 0.57, right only for samples of the same size

## A test and an interval agree. Figure `agree`
- phone bills (link): $\bar x = 510$, standard error 4.989, 95% interval 500.22 to 519.78
- question for the reader, before `agree`: two-sided test at 5% of the claim $\mu_0 = 505$. can the interval tell the result without a calculation?

| claim $\mu_0$ | $z$ | decision |
| --- | --- | --- |
| 495 | 3.01 | reject |
| 500 | 2.004 | reject |
| 505 | 1.00 | do not reject |

- 495 outside the interval. 500 just outside, by 0.22. 505 inside
- rule: two-sided z test of a mean at level $\alpha$ rejects $\mu_0$ exactly when $\mu_0$ is outside the $1 - \alpha$ interval from the same sample
- reason: both ask whether $\bar x$ and $\mu_0$ are more than $z_{\alpha/2}$ standard errors apart
- so interval = all claims the sample would not reject
- needs matching: 5% with 95%, 1% with 99%, two-sided. a one-sided test at 5% does not match the 95% interval
- `agree`: interval round 510. claim 495 outside, reject. claim 505 inside, do not reject
- deeper: a proportion: nearly always agree, not exactly, because the test has $P_0$ under the root and the interval $\hat p$. example: 29 of 200, $\hat p = 0.145$, claim 0.1. test: $z = 2.12$, reject at 5%. interval: 0.096 to 0.194, contains 0.1. for a question about a claim, use the test

## When sigma is not known
- only $s$ from the sample, normal population: same five steps with $t$, $n - 1$ degrees of freedom (link). critical value from the t table

$$
t = \frac{\bar x - \mu_0}{s/\sqrt n}
$$

- example: instrument measures a standard sample of 10.0 mg/L. 10 readings, mean 10.2, $s = 0.3$, readings taken as normal. is it off, at 5%?
- two-sided. $H_0: \mu = 10$, $H_1: \mu \ne 10$. standard error $\frac{0.3}{\sqrt{10}} \approx 0.0949$. $t \approx 2.108$, 9 degrees of freedom, table 2.262: do not reject
- with 1.96 the decision would have been "reject": wrong table for a small sample with only $s$
- $n \ge 30$: $z$ with $s$ in place of $\sigma$ is a common approximation
- chi-square for one variance and F for two variances give tests by the same five steps. come later in the course. name only

## With Python

```python
import random
from math import sqrt
from statistics import NormalDist

Z = NormalDist()                     # mean 0, SD 1
se = 18 / sqrt(81)                   # 2.0

# the packets, left-tailed
z = (496 - 500) / se
print(z, round(Z.cdf(z), 4))         # -2.0 0.0228

# the cure rate, two-tailed
P0, n = 0.75, 500
z = (380 / n - P0) / sqrt(P0 * (1 - P0) / n)
p_value = 2 * (1 - Z.cdf(abs(z)))
print(round(z, 3), round(p_value, 3))    # 0.516 0.606

# how often is the machine called faulty?
random.seed(1)
def rejects(true_mean):
    x_bar = random.gauss(true_mean, se)
    return (x_bar - 500) / se < -1.645
for true_mean in (500, 498, 495):
    count = sum(rejects(true_mean) for _ in range(10000))
    print(true_mean, count)
```

- printed by the loop: 500 509, then 498 2619, then 495 8001
- of 10000 samples each: true mean 500: 5.1% rejected, close to $\alpha$, all of them type I errors. 498: 26% caught, 74% missed. 495: 80% caught, 20% missed. fits $\beta$ = 0.741 and 0.196
- `random.gauss(true_mean, se)`: draws the mean of 81 packets directly, not 81 packets

## More worked questions, answers closed until tapped
1. mayor's approval: 110 of 200 voters in district A, 120 of 250 in district B, independent random samples. different at 5%? -> $H_0: P_1 = P_2$, $H_1: P_1 \ne P_2$. 0.55 and 0.48. pooled $\frac{230}{450} \approx 0.5111$. SE $\approx 0.0474$. $z \approx 1.48$, below 1.96: do not reject. p value 0.14. no significant difference
2. lamps said to last 1000 hours, $\sigma = 40$. 64 at random after a change of supplier: mean 1012. has the mean **changed**, at 5% and at 1%? -> two-sided. standard error 5, $z = 2.4$. p value $2 \times 0.0082 = 0.0164$. 5%: $2.4 > 1.96$, reject. 1%: $2.4 < 2.576$, do not reject
3. a supplier says 10% of parts are faulty. 30 of 200 at random are. **more** than claimed, at 1%? -> $H_0: P = 0.1$, $H_1: P > 0.1$. $nP_0 = 20$, $nQ_0 = 180$. $\hat p = 0.15$, SE $\sqrt{\frac{0.1 \times 0.9}{200}} \approx 0.0212$, $z \approx 2.36$. right-sided, 2.326: reject, narrowly. p value 0.0091 from the table. evidence that the share is above 10%

## Figures, in order
- `packets`: how rare a mean of 496 g is if the machine is right
- `tails`: where $H_1$ puts the rejection region
- `pvalue`: area beyond the critical value against area beyond the observed $z$
- `errors`: type I and type II areas on either side of one cut
- `agree`: two claims against one interval

## Symbols
- $H_0$: "H nought", null hypothesis
- $H_1$: "H one", alternative hypothesis
- $\mu_0$, $P_0$: "mu nought", "P nought", the claimed mean and the claimed proportion
- $Q_0$: "Q nought", $1 - P_0$
- $\bar x$, $\hat p$: "x bar", "p hat", mean and proportion of the sample
- $z$: "z", distance from the claim in standard errors
- $\alpha$: "alpha", significance level, chance of a type I error
- $\beta$: "beta", chance of a type II error for one stated true value
- $F(z)$: "F of z", left area in the z table
- SE: "standard error"

## To remember
- hypotheses about $\mu$ or $P$, equals sign in $H_0$, side from the question, before the data
- $z$ = sample value less claimed value, over the standard error. proportion: $P_0Q_0$ under the root
- 1.645 one-sided, 1.96 two-sided at 5%. 2.326 and 2.576 at 1%
- p value below $\alpha$: reject. same decision as the critical value
- type I: true $H_0$ rejected, chance $\alpha$. type II: false $H_0$ not rejected, chance $\beta$
- "do not reject" is not "proved"
- two-sided test of a mean at 5%: rejects exactly the values outside the 95% interval

## Test yourself
1. mean waiting time said to be 12 minutes, $\sigma = 5$. after a change, 100 random visits average 10.9. shorter, at 5%? all five steps -> $H_0: \mu = 12$, $H_1: \mu < 12$. $100 \ge 30$, standard error 0.5, $z = -2.2$, below $-1.645$, p value 0.0139: reject. evidence at 5% that the wait is shorter
2. same data, "has it changed?", at 1% -> two-sided, p value 0.0278, above 0.01. $2.2 < 2.576$: do not reject
3. find the errors: "$H_0: \bar x = 12$. We do not reject, so the mean is 12." -> $H_0$ is about $\mu$. not rejecting proves nothing
4. a p value of 0.03. right or wrong: "the chance that $H_0$ is true is 3%"? -> wrong. if $H_0$ is true, a result at least this extreme has a chance of 3%
5. 225 of 400 people prefer the new layout. different from half, at 5%? -> $P_0 = 0.5$, counts 200 and 200, SE 0.025, $\hat p = 0.5625$, $z = 2.5 > 1.96$: reject. p value 0.0124. evidence that the share is not half
6. which test: z or t? (a) 12 values, normal population, $\sigma$ from years of records (b) 12 values, normal population, SD from the 12 values -> (a) $z$. (b) $t$, 11 degrees of freedom
7. a fire alarm. name the type I and type II error, $H_0$: no fire. what happens to type II if the alarm is made less sensitive? -> I: alarm without fire. II: fire without alarm. type II becomes more likely, type I less
8. from the interval post: 95% interval 76.08 to 83.92 for a mean. two-sided test at 5% of $\mu_0 = 85$, and of 80? -> 85 outside, reject. 80 inside, do not reject
9. draw from memory: two bells, one cut, shade type I and type II -> bell under $H_0$: tail beyond the cut is type I. other bell: part on the "do not reject" side is type II

<!-- For the checking step, not for the post.
From the material: only the name "hypothesis testing", as the third form of inference beside point and interval estimates. The method itself is not in it.
Numbers from question papers: packets, fuel use, diagnosis tool, cure rate, two cities, mayor, instrument. Phone bills: the interval post.
From standard statistics, everything else: both hypotheses and the sides, level, critical value, p value, both error types with every beta and the power, the 1000 machines, "do not reject", significant against large, conditions, agreement with the interval and its limit for a proportion, pooling, the simulation, the lamps, faulty parts and the test-yourself questions. -->
