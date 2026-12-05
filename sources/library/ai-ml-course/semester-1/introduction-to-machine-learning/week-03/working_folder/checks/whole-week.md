# Whole-week check: week 3

Checked on 2026-12-05. The transcript (00:00:03 to 02:07:30) was read heading by heading
against the nine posts, the topic map ("Left out" and "Shared terms") and the owner's
decisions in `briefs/writer.md`. Line numbers are the line numbers of the post files in
`src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/`.
Figures were read through their `aria-label` text; the code of the demos was not read.

## Summary

| Kind | Count | Of which matter |
| --- | --- | --- |
| Gaps | 5 | 0 of substance; all five are small |
| Repeats | 6 | 2 (z-score, BMI construction) |
| Contradictions | 6 | 3 (where scaling sits, what an outlier is, cost function and z-score defined twice) |
| Links | 6 | 2 (variance link, missing link to post 05) |

Every heading and every kept question in the topic map is covered. All the owner's
corrections are in the posts: 99.7 percent (04 line 368, 06 line 89), proportional
stratified and cluster sampling (05 lines 252 to 258), $x_0 = 1$ (08 lines 343 to 349),
the bin width 9.33 (07 line 84 and the `width` figure), and "Is Multiple Account Holder"
left out of the self-test (01 line 259). Every link in the nine posts points at a file that
exists.

## 1. Gaps

Nothing of substance in the transcript is missing. These five small items are in no post
and not under "Left out".

1. **00:01:25 to 00:02:57, the recap of interval and ratio data (Celsius has no absolute
   zero).** This is week 2 material, but "Left out" starts the recap at 00:02:57, so this
   stretch is listed nowhere. Fix: move the start of that "Left out" item to 00:01:25.
2. **00:05:14 and 00:07:15, Is Priority Customer (asymmetric binary) and Credit Score
   (ratio or interval).** Post 01's self-test (line 259) leaves both out. Credit Score is
   rightly left out: the lecture called it ratio, and week-02/08 calls it "interval at
   most". Is Priority Customer is the bank table's one clear asymmetric column, and Test
   question 2 (line 260) asks about asymmetry without an asymmetric example beside it.
   Belongs in post 01, as one more column in question 1, if the owner wants it.
3. **00:37:44 to 00:38:48, birthdays in the US bunched before and after Christmas,
   because deliveries are planned.** Post 03 (lines 44 to 51) keeps 1 January and June but
   not this case, which is an excess of one date that is real, not false. Belongs in post
   03, one sentence. Optional: the June birthday already makes the same point.
4. **01:24:50, the COVID study's second finding: women recovered faster than men.** Post 07
   (line 63) keeps only the age finding. Optional; it is not about binning.
5. **01:35:33 to 01:38:01, car mileage and car price as the first example of a line.** Post
   08 uses house sizes throughout instead. This is a choice of example, not a missing
   idea, and needs no change.

Small asides with no teaching weight, also not carried over and needing no change: Naive
Bayes as a model that expects normal data (00:20:43; post 02 line 27 names only the
Gaussian mixture model); rare diseases as an exception to small $n$, large $p$ (01:13:41);
the library hours example of multiple regression (01:51:57); the agenda's batch,
mini-batch and online gradient descent (01:32:10), all taught next week.

## 2. Repeats

1. **The z-score, explained in full twice.** Post 04 lines 379 to 385 define the
   **z-score** in bold, with the formula $z = (x - \mu)/\sigma$ and its meaning. Post 06
   lines 74 to 89 define it again, with the same formula and each symbol explained. The
   Shared terms table gives z-score standardization to post 06 and the 3 sigma rule to post
   04. Suggested fix: post 04 keeps the z-score as one line ("a value more than 3 standard
   deviations from the mean, a z-score above 3") and links to 06 for the formula.
2. **BMI as feature construction, with the same worked row.** Post 02 lines 59 to 70 and
   its `construct` figure (70 kg and 1.75 m give 22.9) explain construction with BMI, HDL
   to LDL and CGPA. Post 07 lines 26 to 41 and its own `construct` figure explain it again
   with BMI, the same first row (70 and 1.75 give 22.9) and the formula. The table allows 07
   to name construction among the four kinds, but not a second worked figure. Post 07's
   new material (area, density, polynomial expansion, feature crossing, why a weighted sum
   cannot make a ratio) can stay; the figure could go, or use a different example such as
   area or density.
3. **A model sees every spelling as a different value.** Post 01 lines 37 and 43 to 50,
   with the `counts` figure (M, Male, male, 1 counted as separate values), and post 03
   lines 18 to 25, with the `codes` figure (Y, yes, 1 mapped to one value), make the same
   point with the same kind of example. Post 01 owns "garbage in" and post 03 owns
   "inconsistent data", so both have a reason. Suggested fix: post 03 keeps the mapping
   and links to 01's figure for why it matters, in one line.
4. **The p50 latency analogy, twice.** Post 03 line 121 and post 04 line 39 both compare
   the median to a dashboard's p50 response time, for the same reason. Keep it in one post
   (03 is the median's home).
5. **"Theta is configuration, x is the request", twice.** Post 08 line 50 and post 09 line
   95. Post 09 extends it to a benchmark, which adds something. Minor.
6. **$\theta_0$ and $\theta_1$ are the $b$ and $w$ of weeks 1 and 2.** Post 08 line 46 and
   post 09 line 7. The brief says to say it once. One line each, so minor; post 09 could
   drop it.

## 3. Contradictions

1. **Where feature scaling sits.** Post 02's `stages` figure (line 326) and its answer to
   Test question 6 (line 321) put "scale" under feature engineering, and line 38 says
   scaling is "done for the model". Post 06 line 7 says scaling "is the last step of data
   engineering". Post 07 line 7 lists "columns on one scale" among the data engineering
   jobs. The lecture puts it in data engineering ("That completes data engineering", 01:12:36).
   Fix: move "scale" to the data engineering box in post 02's figure and its answer, and
   keep the sentence at line 38 that the line between the jobs is not sharp.
2. **What an outlier is, and where it is defined.** Post 01 line 210 defines an outlier as
   "a row whose values are very different from those of most other rows". Post 04 line 7
   defines it again, in bold, as "a value that lies far from the rest of its column". Posts
   02 (line 57), 03 (line 38) and 06 (line 48) say "a value far from the rest". The Shared
   terms table gives the term to post 01 only. Fix: post 01's definition should cover both
   (an unusual value, and the row that holds it), and post 04 line 7 should drop the bold
   and give a one-line reminder with the link it already has.
3. **The cost function is defined in two posts.** Post 08 line 75 defines the **cost
   function** in bold ("one number for how far a line's predictions are from the true
   targets, smaller for a better fit"), beside its names table (lines 59 to 64). Post 09
   line 7 defines it again in bold. The table gives it to post 09. The names table in 08 is
   in the plan; the bold definition at line 75 is not. Fix: drop the bold in post 08 and
   keep the sentence as a pointer to 09.
4. **The z-score is defined in post 04, not post 06.** The same case as repeat 1, seen from
   the table: post 04 line 379 defines a term that belongs with post 06's z-score
   standardization.
5. **The symbol for a mean.** Post 03 line 110 writes the mean of a column as $\bar{x}$;
   post 04 line 355 and post 06 line 79 write the mean of a column as $\mu$; post 09 line 41
   writes $\bar{y}$. Each post explains its symbol, so a reader is not lost, but one column
   mean has two symbols across the week. Minor; either keep $\bar{x}$ for a column's mean
   and $\mu$ only for the normal distribution, or say once in post 04 that $\mu$ is the same
   mean as $\bar{x}$.
6. **Subscripts for rows and for features in post 08.** Post 08 line 9 numbers rows with
   subscripts, $(x_1, y_1), \ldots, (x_n, y_n)$. Line 336 then uses subscripts for features
   and says rows are numbered $x^{(i)}$, which is what post 09 uses (line 56). Post 08
   explains the switch, but line 9 could use $x^{(i)}$ from the start, so that $x_1$ never
   means two things.

No number differs between posts. Checked: the twelve values, quartiles and fences (04);
the mean 13.5 and standard deviation 3.2 of the same values (04 line 361); 43,600 as the
mean salary (03 line 121, 04 answer 5); 0.716, 1.225 and 0.736 (06); bin edges 62.33 and
71.67 with counts 3, 11 and 10, and depth 8 (07, matching M2 slide 54); the tips residuals,
SSE 120, $J = 10$ (09); line A's $J = 2.51$ and line B's 3.54 (09, recomputed); $J$ of 0,
0.58 and 2.33 (09).

## 4. Links

1. **Post 09 line 78 sends the reader to post 04 for "variance", which post 04 never
   names.** Post 04 line 361 describes averaging the squared distances inside the standard
   deviation, but the word "variance" does not appear in post 04. Fix: in post 04 line 361,
   name the average of the squares as the variance; or define it in post 09 itself.
2. **Post 08 line 324 leans on sampling but does not link post 05.** "The data is only a
   sample" links week-01/03 only. Post 05 is this week's post on samples and representative
   samples, and is linked from nowhere but post 02 (line 34). Add a link to post 05 there.
3. **Post 09 line 7 labels the link to post 08 "Linear regression: the setup".** The post's
   title is "Linear regression: the line, the hypothesis and its parameters". The address is
   right; the label should match the title.
4. **Post 05 refers to week 1 twice without a link.** Line 290 ("Week 1 lists two other
   remedies") and Test question 5 at line 326 ("From week 1"). Both should link
   week-01/03-when-the-data-is-wrong.
5. **Post 01 line 63 uses "overfitting" without a link.** The term is from week-02/05;
   posts 05, 08 and 09 link it, post 01 does not.
6. **Post 07 line 7 lists the data engineering jobs without links.** "One format per
   column, gaps filled, outliers checked, columns on one scale" are posts 03, 04 and 06.
   Minor: the post links 02, which links all of them.
