# Check: 03-cleaning-data-and-missing-values.md

Checked against transcript 00:34:36 to 00:46:43 (and a few minutes either side), M2 slides
31 to 33, topic map section 03, Shared terms, terms.md, and posts 01, 02 and 04 of week 3
for the shared terms. Line numbers are those of the post as it stands.

Findings: 3 wrong or inconsistent facts, 2 missing content, 1 order of terms, 4 reader,
1 rules note.

## Wrong facts

1. **L317: the median's behaviour in the demo is described wrongly.** "The median changes
   only when the moved salary passes another value and so changes which salary is in the
   middle." Moving salary 4 down from 200,000: passing 10,000 does not change the median
   (at 9,000 the sorted list is 1,000, 2,000, 5,000, 9,000, 10,000, median 5,000). Between
   2,000 and 5,000 the moved salary is itself the middle value, so the median follows it
   continuously without passing anything (the post's own example, at 3,000, shows this).
   Below 2,000 the median is 2,000. Source: the demo code (`median = sorted[2]`) and
   arithmetic. Smallest fix: "The median stays at 5,000 while the moved salary is above
   5,000. Between 2,000 and 5,000 the moved salary is itself the middle value, so the median
   follows it; below 2,000 the median is 2,000."

2. **L38: "outlier" is defined differently from post 01, which owns the term.** L38 says a
   true value "is an outlier, a real value far from the rest", so an outlier is only ever a
   true value. Post 01 L210 and L217 define an outlier as a row far from the rest whose
   cause is unknown: it "may be an error, a form of noise", or a real case. Post 04 L7 says
   the same ("It may be a mistake or a real but rare case"). The source frames it the same
   way at 00:36:40 ("verify further before calling it an outlier or noise"). Smallest fix:
   "A true value is kept: it is a real [outlier](...), and removing it would hide a real
   case from the model." and, at L31, say the 200,000 is an outlier either way, a value far
   from the rest, and the check decides whether it is a slip or real.

3. **L94: "A spline is a smooth curve made of short cubic pieces".** Cubic is the usual
   choice for interpolation, but splines can be of other degrees (the B-splines named at
   00:45:41 come in any degree). Smallest fix: "made of short pieces, usually cubic".

## Missing content

4. **The word "noise" never appears, though the source frames this section as noise or
   outlier.** M2 slide 31's first heading is NOISY ("containing noise, errors, or
   outliers", with Salary = -10 as the error), and at 00:36:40 to 00:37:44 the 200,000
   salary is to be weighed "to see whether it is noise or an outlier". Post 01 L217 and its
   `investigate` figure say an error is a form of noise. Smallest fix at L38: "A slip is
   [noise](post 01 link) and is corrected."

5. **The US birthday pattern is left out** (00:37:44 to 00:38:48): more US birthdays fall
   a week or two either side of Christmas and New Year, because deliveries are planned
   round the holidays. Those dates are true, which is the source's point that a pattern
   alone cannot tell a false value from a true one. The post makes that point with a true
   June birthday (L51), so this is optional. Smallest fix, if wanted: one sentence after
   L44 that real births cluster too, for example round holidays when deliveries are
   planned, so a crowded date is a reason to check and not proof of a false value.

## Order of terms

6. **L74: the `dropfill` caption uses "median" before it is defined at L114.** The
   reader cannot check the filled values 80 and 37.5 (each the mean of the two middle
   values of four) without the even-count rule, which comes 40 lines later. Shared terms
   gives mean and median (refresher) to this post, so the definition is right, only late.
   Smallest fix: in the caption, "with each column's median (the middle value once sorted;
   with four values, the mean of the middle two)", or move the two-sentence median
   definition up to the dropfill paragraph.

All links resolve to posts of weeks 1 to 3 (week-01/03, week-02/08, week-02/09, week-03
01, 02, 04, 06). Every other term (label, time series, nominal, data engineering, garbage
in garbage out) matches terms.md or Shared terms.

## The reader

7. **The `taxpayers` figure drops the Refund column, but the `codes` figure (L22) is about
   "One answer, refund or no refund".** M2 slide 32 has Refund as the second column. A
   reader who has just seen the table has met no refund column. The drop also makes L14
   ambiguous: "records 6 and 7 still hold three good values each" is true only if Tid
   counts. Smallest fix: put Refund back in the figure (record 6 then holds Refund No,
   60K, No, and record 7 Yes, Divorced, 220K: three good values besides Tid, so L14 is
   exact), or change L22 to "One yes or no answer, such as Refund, typed six ways".

8. **L88: zero fill is justified differently from the source.** At 00:43:21 zero is put in
   a ratio-scale column because its zero is absolute, "a way of telling the model there is
   no data". The post says 0 suits only a column where missing means nothing happened, and
   is false for an unrecorded count. The post's version is the standard one and is correct;
   it is a correction that is not in the writer brief's list. No change needed; noted for
   the owner.

9. **L48 / `birthdays`: the other ten months sit at 80 to 88, below the "even share: 100"
   line, without a word on why.** The extra in January and June is taken from the rest, so
   the true monthly level is about 85. A careful reader may wonder whether the figure is
   wrong. Smallest fix: add to the caption "without the false dates, each month would hold
   about 85".

10. **Length: 2,649 words of prose** (figure-check), above the 2,000 to 2,500 in the brief.

## Rules

11. **The demo writes colours and fonts directly** (L140 `'#e6e6ee'` and others; L224
    `'15px monospace'` and others). This follows the site's canvas convention (Atelier
    04-blocks L73: "demos choose their colours for a dark canvas"; the week 2 demos do the
    same), so it is not a fault under current practice. Figures use tokens and shared
    classes only.

No mention of the lecture, the instructor, the class or the slides; no names; no exam or
course administration; no em or en dashes; no "not just X, it's Y"; no rhetorical
questions outside Test yourself (the plain-writing check's three hits are all in Test
yourself); no curly quotes.

## Numbers recomputed (all correct)

- Salaries: sum 218,000, mean 43,600, median 5,000; 200,000 is 20 times 10,000; its
  share of the mean is 40,000. Figure positions match a 0 to 200,000 scale (mean cross at
  x = 74.4).
- Demo at 3,000: sorted 1,000, 2,000, 3,000, 5,000, 10,000; median 3,000; mean 4,200.
- Median of 3, 5, 8, 10 is 6.5.
- `dropfill`: median income of 70, 55, 90, 120 is 80; median age of 34, 41, 29, 52 is 37.5.
- `birthdays`: bars sum to 1,200, so 100 a month is the even share; every bar height is
  value x 0.56 on a base of 140, and the dashed line sits at 100.
- `fills`, read back from the SVG: year 1 known values 112, 116, 128, 122, (May), 148,
  (Jul), 162, 146, 130, (Nov), 114; 33 known months with mean 205.3; 205 is above every
  year 1 value (largest 162). Last known 122, 148, 130. Straight line for May
  (122 + 148) / 2 = 135. A natural cubic spline through all 33 known months gives 129.5,
  162.2 and 105.3, matching 130, 162 and 105 (a spline through year 1 alone would give 120
  for November, so the dip comes from the jump from 114 to 170 into year 2). November 105
  is below both 130 and 114. Misses against the stated true values: mean 69, 45, 87; zero
  118 or more; so "zero and the mean miss by 45 or more" holds. The true values 136, 160
  and 118 are made up and cannot be checked against anything.
- Test yourself 1: sum 750, mean 150, median 40. Q3 mapping correct.

## Coverage confirmed

Every heading of map section 03 is present; the kept question (one large value moves the
mean) is at L121; the three additions (median, forward fill, mean of 43,600) are there.
Also present: the bank meaning of "cheat" (00:41:08, the student's misreading), the
conclusion a NULL blocks (00:41:08), "insert missing records" (slide 33), removing records
missing many columns (slide 31), do not remove a large value before checking (00:39:51),
the debate (00:42:20), "not the only ways" (00:46:43), Age 42 with a 2010 birthday and the
1, 2, 3 to A, B, C rating (slide 31), Salary = -10 (slide 31), "normalised" for one format
(00:35:38) with its clash with feature scaling explained.
