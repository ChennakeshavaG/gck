# Check of 04-finding-outliers.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers.md`
Sources read: transcript 00:46:43 to 00:55:57 (and a few minutes either side), M2 slides 34 to 37,
topic map section 04, "Left out", "Shared terms", terms.md, writer brief.

## Summary

- Wrong facts: 0. Every number in the prose, the nine figures, the demo and the answers was
  recomputed by script and matches (see "Numbers recomputed" at the end).
- Missing content: 2, both small.
- Order of terms and the reader: 6.
- Rules: 2, both low.

The post is accurate and covers its section well. The findings below are small.

## Wrong facts

None.

Two statements are loose enough to tighten (listed under "The reader", items R4 and R5): the
"changes nothing below" remark at line 361 and the "five numbers" sentence at line 37.

## Missing content

M1. Line 81 and line 323: the demo asks the reader to try four moves, but the prose after it
gives the result of only two (22 to 30, and 13 to 25). The other two, 22 down to 19 and 10
down to 4, are never explained, so a reader without the script (or who skims) does not learn
what they show. Source: the site rule "the page makes sense before any script runs"; the
writer brief, "the prose around a demo says what it shows". Smallest fix: one sentence after
line 323, for example "Moving 22 down to 19 brings it inside the upper fence of 19.75, so
nothing is flagged. Moving 10 down to 4 takes it below the lower fence of 5.75, and it is
flagged while Q1 stays at 11." (Both checked: quartiles unchanged in each case.)

M2. The slides name the IQR cut-offs "Lower Bound" and "Upper Bound" (M2 slide 35) and, in
the worked exercise, "Min" and "Max" (M2 slide 36; transcript 00:48:15 calls them the
"minimum and maximum of the normal range"). The post calls them only "fences", and then uses
"lower bound" and "upper bound" for the 3 sigma limits (line 372). A reader who meets the
slide words, or who reads both sections, may think the two names mean different kinds of
cut-off. Smallest fix: at line 43, "called a fence (also a lower or upper bound)".

## Order of terms

T1. Lines 7 and 59: "standard deviation" is used, in line 59 with a number ("about 2.7
standard deviations from the mean"), long before it is explained at line 355. Line 59 also
leans on "bell-shaped data" before the normal distribution is introduced at line 353. A
reader who has forgotten what a standard deviation is meets a precise claim he cannot read
yet. Source: map section 04, "refresher on median, quartile, standard deviation at the point
of use". Smallest fix: add a pointer in line 59, for example "(the standard deviation,
explained under the 3 sigma rule below, is the typical distance from the mean)", or move the
2.7 sentence into the 3 sigma section.

T2. Line 37: a whisker is defined as reaching "to the furthest value that is not an
outlier", and "any value beyond the whiskers is drawn as a dot", before the next section
says what makes a value an outlier (the fences, line 43). The definition is circular for a
first reader. Smallest fix: "to the furthest value inside the fences (the next section)".

T3. Line 16: "features $X_1$ to $X_N$". The course uses $n$ for rows and $p$ for the number
of columns (terms.md: dimensionality, p; small n large p), and this post uses $n$ for the
number of values at line 355. A capital N for the number of features sits close to both.
The transcript does say "X1 to XN" (00:49:57), so this is a choice, not an error. Smallest
fix: "$X_1$ to $X_p$", or drop the subscript range ("features $X_1$, $X_2$, and so on").

## The reader

R1. Lines 39 (this post) and line 121 of post 03: both posts use the same analogy, p50
latency on a service dashboard, for the same point about the median. Read in order, the
second one repeats the first. Smallest fix: keep line 39's mapping of Q1, median, Q3 to
p25, p50, p75 (which is new here) and cut its second sentence, or point back to post 03.

R2. Line 37: "Its five numbers (smallest, Q1, median, Q3, largest) are called the
five-number summary." "Its" reads as the box plot's, but when there are outliers the
whiskers do not end at the smallest and largest values (the box figure stops at 10 and 17,
while the largest value is 22). Smallest fix: "The five numbers smallest, Q1, median, Q3 and
largest are called the five-number summary of the column; with no outliers, the box plot
draws exactly these."

R3. Line 361: "Many tools divide by $n - 1$ ... which gives 3.34 here and changes nothing
below." The conclusion does not change, but the numbers below do: with 3.34, 22 lies 2.54
(not 2.65) standard deviations from the mean, and the bounds become 3.47 and 23.53 (not 3.9
and 23.1). A careful reader who recomputes with a tool will see different numbers. Smallest
fix: "changes no conclusion below" or "the numbers below shift a little, and no conclusion
changes".

R4. Line 353: "Many measurements are close to normal, such as people's heights." Adult
heights of men and women together form a mixture of two bells and are often given as the
standard example of a distribution that is not quite normal; heights within one sex are close
to normal. General knowledge, not from the sources. Smallest fix: "such as the heights of
adult women". (Test question 3 is fine: it states that the histogram is bell-shaped.)

R5. Prose length: `figure-check.py` reports 2,730 words of prose, above the 2,000 to 2,500
the writer brief and the map set. Not a fact or rule problem; noted for the owner.

## Rules

L1. No mention of the lecture, the instructor, the class or the slides; no names of people;
no exam or administration; no em or en dashes (the "−" in the worked figure, line 674, is
the minus sign U+2212); no rhetorical questions outside "Test yourself" (the plain-writing
checker's five hits are all in "Test yourself"); no "not just X, it's Y". Figures use tokens
only. The demo writes colours and font sizes directly, which is the site's practice for
canvas demos (Atelier 04-blocks: "demos choose their colours for a dark canvas"; week 2
demos do the same), so it is not a finding.

L2. Line 7 opens with a definition of outlier, which post 01 owns (Shared terms). It does
link post 01, so it reads as the one-line reminder the rule asks for. Fine as is; noted only
because the line goes on for a further five sentences of overview.

## Coverage, against the map and the transcript

All seven headings of map section 04 are present. Both kept questions are answered: "how
many outlying columns before a row is removed" (lines 332 to 334, with the footballer's
salary from 00:51:26) and "are there other methods" (the "Other pictures" section and the 3
sigma section, as in 00:52:56 to 00:55:57). The three listed additions are in: 99.7 percent
(lines 365, 368), quartile rules differ between tools with the rule used named (line 79),
and the bell assumption of 3 sigma against the IQR (lines 389 to 398). The transcript's
points are all present: IQR = Q3 - Q1, the box plot parts, the 1.5 IQR bounds, the worked
exercise, univariate against multivariate, checking the 10th record's other features,
"sometimes no outliers at all", the violin plot as a box plot with a kernel density
estimate, the scatter plot as two variables, the histogram as the first look and as a check
for normality, 68 / 95 / 99.7, and mean plus or minus 3 sigma. The slide extras are used
too: the slide 35 example (Q1 = 10, Q3 = 20) as test question 2, the slide 36 quartile
formula as the $(n+1)/4$ rule in the aside, the slide 37 picture's 2.698 sigma as line 59,
and "Z-score method (3 sigma)" from slide 34 as line 385. Left out, correctly: the "2"
misreading of the slide (00:49:34) and the "torture your data" remark.

Links: all targets are posts of weeks 1 to 3 (week-01/03, week-03/01, 03, 06). Week-01/03
does define the histogram (its line 132), name the normal distribution and describe
transforming a skewed column (its line 167), so those three links are right.

## Numbers recomputed

By script: the twelve values give sorted list, Q2 12.5, Q1 11, Q3 14.5, IQR 3.5, fences 5.75
and 19.75, only 22 out. The $(n+1)/4$ rule gives Q3 14.75 and fence 20.375; the linear rule
(NumPy default, QUARTILE.INC) gives Q1 11, Q3 14.25, fence 19.125. Demo claims: 22 to 30
leaves the fences; 13 to 25 gives Q3 16, upper fence 23.5, 25 out and 22 in. Mean 13.5,
population SD 3.2016, sample SD 3.344, 22 at z 2.65, bounds 3.90 and 23.10. With $n \le 10$,
the largest possible |z| is $(n-1)/\sqrt{n}$ = 2.85 (2.70 with the sample SD), so the "ten
or fewer" claim holds. 1.5 IQR fences on a normal curve: 2.698 sigma, 0.70 percent outside
(7 in 1,000). Shares 68.27, 95.45, 99.73 percent (figure's 68.3, 95.4, 99.7 are right).
Test 1: median 9.5, Q1 8, Q3 12, fences 2 and 18, 30 out, z of 30 is 2.79. Test 3: 146 and
194 cm, 27 of 10,000. Test 5: mean 43,600, median 5,000. Figure coordinates checked against
their labels: quarters (the 20 values 2 to 30 give Q1 7.5, Q2 12.5, Q3 18.5, IQR 11, groups
of 5), uni, box, rows (rows 8 to 12 hold 17, 12, 22, 14, 11, as in the recorded order),
views (60 values, outliers 31.5 and 68 outside fences of about 38.2 and 61.2, whiskers at
39.9 and 58.6, consistent with the histogram bars), bell and compare.
