# Facts for "The box and whisker plot, fences and outliers"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- drawing a box plot by hand from the quartiles. why the median line is seldom in the middle. fences 1.5 and 3 IQR outside the box, outliers and major outliers. the whole check on the noise levels of 77 office workers

## Links (full addresses, use each once or more)
- the post before: five point summary, position rule, value at a position such as 2.25, IQR, median of each half: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/
- mean, variance, standard deviation, sum of squares: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- why a sample divides by $n - 1$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/
- skewed and symmetric data, two peaks, the 20 quiz marks: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- same fences in Machine Learning, 3 sigma rule, normal distribution, histogram, violin plot, what to check before removing a row, a row odd only in combination: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- outlier defined, error or true case: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/
- order of the pre-processing steps: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/
- min-max scaling, called normalization there: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/

## What problem this solves
- five numbers in a row are hard to compare by eye. a box plot turns them into one picture
- "far from the rest" is vague. fences turn it into a rule: which values need a second look
- use: checking a column before a model is trained on it
- quartiles here by the position rule (link: post before): $Q_k$ at position $\frac{k(n+1)}{4}$ of the sorted values, between two values that far along the gap. one example uses the median of each half as well

## The box plot. Figure `build`
- **box plot**, also **box and whisker plot**: the five point summary drawn on a number line
- running example, nine sorted values: 11, 12, 13, 16, 16, 17, 17, 18, 21. $Q_1 = 12.5$ (position 2.5), median 16 (position 5), $Q_3 = 17.5$ (position 7.5)
- `build`, four steps over the dots: mark the five numbers. box. median line. whiskers
- **box**: from $Q_1$ to $Q_3$. holds about the middle half of the values. length is the interquartile range, $\text{IQR} = Q_3 - Q_1 = 17.5 - 12.5 = 5$
- line inside the box: the median, $Q_2$
- **whisker**: line from each end of the box out to the furthest value of the data still inside the fences. fences: two limits, defined further down
- no value beyond the fences: whiskers reach minimum and maximum, plot shows all five numbers. so it is for the nine
- a value beyond a fence: drawn on its own as a dot. whisker stops at the last value inside
- some drawings run the whiskers to the minimum and maximum always. then outliers are hidden in the whisker. here: stop at the last value inside

## Why the median line is seldom in the middle. Figure `offcentre`
- question for the reader, before the figure: the median is the middle value. so why is its line not in the middle of the box?
- `offcentre`: positions 2.5, 5, 7.5 evenly spaced, 2.5 places apart. values 12.5, 16, 17.5, gaps 3.5 and 1.5. line near the right end
- reason: median is the middle in count, not in distance. 16, 16, 17, 17 bunch up just below $Q_3$
- line in the middle exactly when $Q_1$ and $Q_3$ are equally far from the median
- off-centre line: the middle half leans to one side. longer part of the box is the side where the values are more spread out. same kind of lean as skew (link: skewed)
- one clue only. whiskers are another. in the nine they disagree: box longer on the left (3.5 against 1.5), whisker longer on the right ($21 - 17.5 = 3.5$ against $12.5 - 11 = 1.5$). whole set close to symmetric: mean 15.67, median 16

## Fences. Figure `zones`
- **outlier**: value far from the rest. an error or a true case (link: outlier defined)
- **fences**, one 1.5 IQR below the box, one 1.5 IQR above:

$$
\begin{aligned}
\text{lower fence} &= Q_1 - 1.5\,\text{IQR} \\
\text{upper fence} &= Q_3 + 1.5\,\text{IQR}
\end{aligned}
$$

- value below the lower or above the upper fence: flagged as an outlier. exactly on a fence: not an outlier
- nine values: $1.5 \times 5 = 7.5$. fences $12.5 - 7.5 = 5$, $17.5 + 7.5 = 25$. 21 is inside, not an outlier
- 27 in place of 21: quartiles unchanged, 27 beyond 25, an outlier
- wider pair, 3 IQR outside the box: $Q_1 - 3\,\text{IQR}$, $Q_3 + 3\,\text{IQR}$. beyond them: **major outlier**, so far out that it is probably an error or a case unlike the rest. every major outlier is also an outlier
- nine values: $3 \times 5 = 15$. $12.5 - 15 = -2.5$, $17.5 + 15 = 32.5$
- `zones`: both pairs to scale. inner fence one and a half box lengths from the box, outer three. all nine inside
- names in many textbooks: **inner fences** at 1.5 IQR, **outer fences** at 3 IQR. between inner and outer: **mild outlier**. beyond outer: **extreme outlier**, same as major outlier
- "lower fence", "upper fence" alone: the inner ones
- a lower fence is never above $Q_1$, an upper fence never below $Q_3$: IQR cannot be negative. so each fence can flag at most about a quarter of the values

## Worked example with an outlier. Figure `latency`
- twelve response times of a service in ms, sorted (from the post before): 12, 15, 18, 19, 21, 22, 24, 25, 27, 29, 31, 65
- question for the reader, before the working: is 65 an outlier? a major one? where do the whiskers end?
- median 23 under both quartile rules. the rest:

| | median of each half | position rule |
| --- | --- | --- |
| $Q_1$, $Q_3$ | 18.5, 28 | 18.25, 28.5 |
| IQR | 9.5 | 10.25 |
| 1.5 IQR | 14.25 | 15.375 |
| lower fence | 4.25 | 2.875 |
| upper fence | 42.25 | 43.875 |
| upper outer fence | 56.5 | 59.25 |

- working, median of each half: $18.5 - 14.25 = 4.25$, $28 + 14.25 = 42.25$, $28 + 28.5 = 56.5$
- working, position rule: $18.25 - 15.375 = 2.875$, $28.5 + 15.375 = 43.875$, $28.5 + 30.75 = 59.25$
- 65 is beyond the upper outer fence under both: a major outlier. no other value flagged
- whiskers end at 12 and 31 under both: 31 is the largest value inside. 65 on its own
- `latency`: dots, then both box plots with fences. lower outer fences, $-10$ and $-12.5$, not drawn: a response time cannot be negative
- the rule can matter near a fence: 43 in place of 65 leaves the quartiles as they are. 43 is above 42.25, an outlier by the halves. below 43.875, not one by the position rule. so name the quartile rule beside the answer

## Why 1.5, and what 3 is for
- question for the reader: why 1.5 and not 1 or 2?
- 1.5 is a convention, not worked out from the data. chosen by the statistician John Tukey, who introduced the box plot in the 1970s. a middle ground: smaller flags many ordinary values, larger lets stray values through. default in most statistics books and plotting tools
- larger multiplier: fences further out, fewer values flagged, more of the data kept. smaller: fences closer in, more flagged
- 3: the second standard choice, gives the outer fences. 4 would flag only the most extreme, not a standard choice
- what 1.5 means on bell-shaped data, the normal distribution (link: finding outliers). all four facts hold for an exactly normal shape, only roughly for a real column, least of all a small one:
  - quartiles 0.6745 standard deviations either side of the mean
  - so IQR = 1.349 standard deviations
  - fences at $0.6745 + 1.5 \times 1.349 \approx 2.698$ standard deviations from the mean
  - about 99.3 percent of values inside, about 7 in 1,000 outside by chance alone. so a flag in a large column is no proof of an error
- deeper: outer fences at about 4.72 standard deviations, about 2 values in a million outside. so on such data a major outlier is hardly ever chance
- 3 sigma rule, more than three standard deviations from the mean: compared in finding outliers (link)

## Demo `push`
- nine values with box plot and both pairs of fences. slider moves the largest value from 18 to 40 in whole steps. starts at 21
- question for the reader, before the demo: at which value does it first become an outlier? do the box and the fences move?
- answer, after the demo: box and fences do not move. largest value is at position 9, quartiles read from positions 2.5 and 7.5
- upper whisker follows the value up to 25, on the fence, still inside. at 26: outlier, whisker drops back to 18, 26 drawn as a ring. from 33: beyond 32.5, major outlier, ring filled

## How many bad values each measure survives
- share of the values that can be wrong, however wildly, before the measure itself can be carried off without limit:
  - standard deviation (and mean): none. a single bad value is enough
  - IQR: up to about 25 percent
  - median: up to about 50 percent
- shares are for a large set. a small one: slightly fewer
- why fences are built from quartiles: a few bad values cannot push the fences out far enough to hide themselves

## A data set may have no outliers. Figure `eight`
- question for the reader: does every data set have outliers? no. fences are limits, nothing need lie beyond them. nine values: 5 and 25, both outside the data
- eight values, the nine without the 21: 11, 12, 13, 16, 16, 17, 17, 18. $n = 8$, positions change: $Q_1 = 12.25$ (position 2.25), median 16, $Q_3 = 17$ (position 6.75) (link: post before)

$$
\begin{aligned}
\text{IQR} &= 17 - 12.25 = 4.75 \\
1.5 \times 4.75 &= 7.125 \\
\text{lower fence} &= 12.25 - 7.125 = 5.125 \\
\text{upper fence} &= 17 + 7.125 = 24.125
\end{aligned}
$$

- fences belong to one data set. 5 and 25 are for the nine, not for these eight: work them out again when a value is added or removed
- no outliers. `eight`: whiskers reach 11 and 18

## Where the fences are used, and cautions
- one of the most common ways to find outliers. a step of data pre-processing, the work on raw data before a model sees it. order (link: whole picture): after formats, duplicates and gaps are fixed, before scaling
- other steps: normalise values, reduce noise. in the Machine Learning posts "normalization" is min-max scaling, column rescaled to run from 0 to 1 (link: feature scaling)
- a flagged value is checked before it is removed. mistake, or a true case that matters (link: finding outliers)
- cautions:
  - few values, fewer than about 20 as a rule of thumb: quartiles unstable, one value more or less can move the fences noticeably. nine to eight values above: upper fence 25 to 24.125
  - strongly skewed column: ordinary values of the long tail get flagged. for values all above 0, take logarithms first, then the fences. example, eleven values: 2, 4, 8, 8, 16, 16, 16, 32, 32, 64, 128. $Q_1 = 8$, $Q_3 = 32$, IQR 24, upper fence 68, so 128 flagged. logarithms to base 2: 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7. $Q_1 = 3$, $Q_3 = 5$, fences 0 and 8, nothing flagged. (link: skewed)
  - box plot hides two peaks. the 20 quiz marks with peaks at 3 and 8 (link: skewed): box from 3 to 8, median line in the middle at 5.5, whiskers to 1 and 10. looks evenly spread, yet nobody scored 5 or 6. draw a dot plot, histogram or violin plot as well (link: finding outliers)
  - one column at a time. a row odd only in combination passes every fence: aged 25 with 30 years of work experience (link: finding outliers)

## Worked problem: noise in an office. Figures `noisepos`, `noise`
- noise level measured for a sample of 77 people in one office, in dBA: decibels, A-weighted, a sound level adjusted to how loud it seems to the human ear
- tasks: (a) mean, standard deviation, variance, IQR. (b) box and whisker plot. (c) any outliers?
- `noisepos`: 77 values already sorted. 25 different levels, each with first and last position it fills. the full data
- question for the reader, before the working: find the three positions, read the values off the figure, guess whether anything is flagged

### (a)
- sum 4,996.3 dBA. squared differences from the mean add to about 4,627.0 (link: variance). a sample, so divided by $n - 1 = 76$ (link: why $n - 1$)

$$
\begin{aligned}
\bar{x} &= \frac{4996.3}{77} \approx 64.89 \\
s^2 &\approx \frac{4627.0}{76} \approx 60.88 \\
s &\approx \sqrt{60.88} \approx 7.80
\end{aligned}
$$

- units: mean and $s$ in dBA, $s^2$ in (dBA)$^2$
- divided by 77 instead, as for a whole population: variance 60.09, standard deviation 7.75
- quartiles: $n + 1 = 78$. $Q_1$ at $78/4 = 19.5$. median at 39. $Q_3$ at $3 \times 78/4 = 58.5$
- 19th and 20th values both 57.8, so $Q_1 = 57.8$. 39th value 64.7, the median. 58th and 59th both 70.4, so $Q_3 = 70.4$. equal neighbours: that value, whatever the fraction
- question answered: why halfway here, a quarter of the way for the eight values? the fraction of the position decides. 19.5: average of the two neighbours. 2.25: a quarter of the gap
- $\text{IQR} = 70.4 - 57.8 = 12.6$ dBA
- IQR is not the range. range $83.0 - 55.3 = 27.7$ dBA, spans all 77. IQR spans the middle half

### (b) and (c)

$$
\begin{aligned}
1.5 \times 12.6 &= 18.9 \\
\text{lower fence} &= 57.8 - 18.9 = 38.9 \\
\text{upper fence} &= 70.4 + 18.9 = 89.3
\end{aligned}
$$

- smallest 55.3, largest 83.0, both inside. quick test: only the minimum and maximum need checking. $38.9 < 55.3$ and $83.0 < 89.3$
- no outliers, so no major outliers. outer fences $57.8 - 37.8 = 20.0$, $70.4 + 37.8 = 108.2$. whiskers reach 55.3 and 83.0
- `noise`, top: this box plot over the dots. each dot one worker, stacked with others in the same whole dBA, so up to half a dBA from its value
- shape: lower whisker short, 55.3 to 57.8, about a quarter of the workers in a narrow quiet band. upper whisker long, 70.4 to 83.0. loud end trails off further
- question for the reader: what if a fence falls between the minimum and the maximum? the values beyond it are outliers
- `noise`, bottom: an imagined lower fence at 56. seven values below it, three of 55.3 and four of 55.9. such a fence would need IQR $= (57.8 - 56)/1.5 = 1.2$, far narrower than 12.6. so imagined, not these data's

## Symbols
- $Q_1$, $Q_2$, $Q_3$, "Q one", "Q two", "Q three": first quartile, median, third quartile
- IQR: interquartile range, $Q_3 - Q_1$, length of the box
- $n$: number of values
- $\bar{x}$, "x bar": sample mean
- $s^2$, $s$: sample variance, sample standard deviation

## To remember
- box from $Q_1$ to $Q_3$, line at the median, whiskers to the furthest values inside the fences, values beyond on their own
- positions evenly spaced, values not. so the median line is seldom in the middle
- fences $Q_1 - 1.5\,\text{IQR}$, $Q_3 + 1.5\,\text{IQR}$. beyond: outlier. beyond 3 IQR: major (extreme) outlier
- 1.5 is a convention. larger multiplier, fewer flags. on bell-shaped data about 7 in 1,000 flagged by chance
- fences outside all the data: no outliers. that is a valid answer
- IQR is not the range
- check a flagged value before removing it. be careful with few values, strong skew, two peaks

## Test yourself
1. total fat, grams per serving, 20 chicken sandwiches from fast-food chains: 7, 8, 4, 5, 16, 20, 20, 24, 19, 30, 23, 30, 25, 19, 29, 29, 30, 30, 40, 56. position rule. (a) mean, median, $Q_1$, $Q_3$. (b) sample variance, standard deviation, range, IQR, outliers, whisker ends. (c) do the data lean to one side? (d) what can be said about the fat in a chicken sandwich? -> sorted 4, 5, 7, 8, 16, 19, 19, 20, 20, 23, 24, 25, 29, 29, 30, 30, 30, 30, 40, 56. (a) sum 464, mean $464/20 = 23.2$. $n + 1 = 21$. median at 10.5, between 23 and 24: 23.5. $Q_1$ at 5.25: $16 + 0.25 \times 3 = 16.75$. $Q_3$ at 15.75, between 30 and 30: 30. (b) variance 153.43 g$^2$, standard deviation 12.39 g, range $56 - 4 = 52$ g, IQR 13.25 g. $1.5 \times 13.25 = 19.875$, fences $-3.125$ and 49.875. 56 an outlier, not major: outer fences $-23$ and 69.75. whiskers end at 4 and 40. (c) slightly to the right, though signs disagree: mean 23.2 just below median 23.5 suggests a slight left lean, but the 56 makes a thin right tail and its large cubed deviation makes the sample skewness positive, about 0.6. (d) typical sandwich about 23 g, middle half about 17 to 30 g, one with more than twice the typical amount, worth checking
2. find the error: "For the eight values the fences are 5.125 and 24.125, so the lower whisker runs from $Q_1$ down to 5.125." -> whisker ends at a data value, the furthest inside the fence. the two meet only when a value sits exactly on the fence. here from 12.25 down to 11
3. median line close to the $Q_1$ end of the box. which part of the middle half is spread out, which way does it lean? -> median to $Q_3$ spread out, $Q_1$ to median bunched. middle half leans right, towards the large values. whiskers can still tell a different story about the whole set
4. the 11 in the nine values becomes 1. which of mean, standard deviation, median, IQR change? is 1 an outlier? -> mean 15.67 to 14.56, sample standard deviation 3.16 to 5.73, both use every value. median 16 and IQR 5 stay: read from the 2nd, 3rd, 5th, 7th, 8th values, the 1 is 1st. 1 is below 5, an outlier. above $-2.5$, not major. lower whisker now ends at 12
5. waiting times in minutes, 15 lunch-hour customers at each of two bank branches. commercial area: 4.21, 5.55, 3.02, 5.13, 4.77, 2.34, 3.54, 3.20, 4.50, 6.10, 0.38, 5.12, 6.46, 6.19, 3.79. residential area: 9.66, 5.90, 8.02, 5.79, 8.73, 3.82, 8.01, 8.35, 10.49, 6.68, 5.64, 4.08, 6.17, 9.91, 5.47. five point summaries, both box plots on one number line, how alike, how different? -> $n + 1 = 16$, positions 4, 8, 12, each quartile a value of the data. commercial 0.38, 3.20, 4.50, 5.55, 6.46. residential 3.82, 5.64, 6.68, 8.73, 10.49. no outliers: fences $-0.325$ and 9.075, 1.005 and 13.365. similar spreads: IQR 2.35 and 3.09, range 6.08 and 6.67. each of the five numbers about 2 to 4 minutes higher at the residential branch. commercial leans left, long lower whisker down to 0.38. residential median line nearer $Q_1$, middle half leans right
6. $Q_1 = 20$, $Q_3 = 30$. draw a number line with both pairs of fences, name the zones. is 50 an outlier? a major one? and $-12$? -> IQR 10. inner fences 5 and 45, outer $-10$ and 60. inside 5 to 45. outlier 45 to 60 and $-10$ to 5. major beyond 60 and below $-10$. 50 an outlier, not major. $-12$ a major outlier
7. twenty test scores, sorted: 45, 48, 64, 70, 73, 73, 74, 78, 78, 79, 79, 80, 80, 80, 80, 80, 80, 81, 82, 82. position rule. five point summary, outliers, whisker ends, lean? -> $Q_1$ at 5.25, between 73 and 73: 73. median at 10.5: 79. $Q_3$ at 15.75: 80. summary 45, 73, 79, 80, 82. IQR 7. inner fences 62.5 and 90.5, lower outer fence 52. 45 and 48 both major outliers. whiskers end at 64 and 82. leans left: median line near $Q_3$, long lower whisker, low values far out, mean 74.3 below the median

## Figures and demo, where they help
- `build`: the box plot. `offcentre`: median line. `zones`: fences. `latency`: worked example with an outlier. demo `push`: after why 1.5. `eight`: no outliers. `noisepos`: before (a) of the noise problem. `noise`: after (b) and (c)
