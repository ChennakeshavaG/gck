# Check of 02-data-pre-processing-the-whole-picture.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture.md`
Sources: transcript 00:20:43 to 00:35:38, and 01:29:01 (pipelines); M2 slides 25 to 30.

Numbers recomputed with a script, all correct: BMI 70 / 1.75^2 = 22.9, 76 / 1.62^2 = 29.0,
82 / 1.80^2 = 25.3; HDL / LDL 50 / 100 = 0.5; CGPA (8+7+6+9+5) / 5 = 7.0; 25.99 + 5.99 =
31.98; group means 10, 17, 8 (match M2 slide 30); demo total 171.47 and 5, 4, 2 rows for
the three keys; Test yourself 3: sums A 16, B 12, C 7, means A 8, B 6, C 7. The made-up
alumni and current CGPAs in `twoways` sit close to the mean of each row's marks, so they
are plausible. All links point to posts of weeks 1 to 3 that exist, with the right titles.
figure-check: no "!" lines; prose 2,538 words. plain-writing check: only the questions in
Test yourself. No em or en dashes. No mention of the lecture, slides, class or people.

## Wrong facts

1. **Line 27: the Gaussian mixture model does not assume each feature is bell shaped.**
   The post says some models "assume that each feature follows a bell-shaped curve ... the
   Gaussian mixture model ... is one." A GMM models the data as several bell curves, one
   per cluster; the whole column can have two or more humps. `terms.md` says the same: "a
   bell-shaped curve per cluster". (The transcript, 00:20:43 and 00:22:39, names GMM and
   Naive Bayes loosely.) Smallest fix: "Some models assume that a feature's values follow a
   bell-shaped curve, the normal distribution (...); Gaussian Naive Bayes is one, and the
   Gaussian mixture model of [...] assumes one such curve per cluster."

2. **Line 109 (and line 300 by implication): "aggregation combines rows" contradicts the
   source and the textbook meaning.** At 00:33:17 BMI (weight and height) and area (length
   times width) are given as aggregation, and the M2 slide 29 ink says the same. The slide's
   example comes from the standard data mining text, which defines aggregation as combining
   two or more attributes or objects into one. This is not a listed correction. Smallest
   fix: replace "Combining two columns into one, as BMI does, is feature construction;
   aggregation combines rows." with "Aggregation is sometimes used for columns too: BMI,
   made from weight and height, or area from length and width. These posts call that
   feature construction and keep aggregation for rows." The definition at line 102 can then
   stay.

3. **Week inconsistency on scaling: the `stages` figure (line 344) puts "scale" under
   feature engineering; posts 06 and 07 put it under data engineering.** Post 06 line 7:
   scaling "is the last step of data engineering"; post 07 line 7 lists "columns on one
   scale" as data engineering. M2 slide 28 lists feature tuning (scaling) among the data
   pre-processing steps taught before feature engineering (00:32:46). Line 38 half covers
   this, but the reader meets a figure that disagrees with two later posts. Smallest fix:
   move "scale" to the data engineering note in `stages` (for example "clean, outliers,"
   / "sample, scale" and "aggregate" in the text, or widen to three lines), drop line 38 or
   reword it to "Scaling is done for the model but is usually listed with data
   engineering", and update answer 6 (line 321). Alternatively the main session aligns 06
   and 07 with this post; the three must agree.

4. **Line 36: "Building, grouping and encoding columns: met first in the case below".**
   Only building (CGPA, BMI, ratio) is met in the case. Binning and encoding are not, and
   "grouping" is easily read as group by, which is aggregation of rows. Smallest fix:
   "Building columns: met first in the case below. Building, binning and encoding columns
   are named in [Feature engineering: binning and encoding](...)."

## Missing content

5. **The `case` figure (line 416 to 440) leaves out EligibilityScore.** M2 slide 27 lists
   EligibilityScore among the attributes, and the ink puts a tick beside it, as beside the
   course marks (kept). The caption says the figure shows "The student table's columns".
   The transcript does not mention it. Smallest fix: owner's call; either add it to the
   kept box (and a clause in line 53 or 61), or change the caption to "Most of the
   student table's columns". Flag for the owner, since what the score is is not said.

6. **Area (length times width) is missing from the prose.** At 00:33:17 area is the second
   example of combining two features into one, beside BMI. It appears only in Test
   yourself 1 (line 307), whose answer then relies on the reader generalising from BMI.
   Smallest fix: add "or area from length and width" to the feature construction sentence
   at line 61 or to the fix in finding 2.

7. **Slide 28's "Instances selection and partitioning": partitioning is not mentioned.**
   Sampling is covered (line 34), but partitioning, splitting rows into training and test
   sets, is not. Smallest fix: line 34 "Choosing which rows to keep, and splitting them into
   training and test sets ([training set, test set](week-02/06 link)): ...". Low priority.

## Order of terms, the reader, rules

8. **Marks and grade points are used as one thing without saying how they relate.** Line
   46, 61 and the `case`, `twoways` figures say "marks"; line 42, 68 and the `construct`
   aria-label say "grade points" on a 0 to 10 scale; the figures show marks of 4 to 9. A
   reader used to marks out of 100 will stall. Smallest fix, at line 68: "Each course's mark
   is first turned into a grade point from 0 to 10; CGPA here is the plain average of the
   five grade points ...", and keep the figures as they are.

9. **Line 20 and line 18 against the sources on rows.** The post says feature engineering
   "leaves the rows alone" (supported at 00:23:44), but at 00:21:45 the source's own list of
   feature engineering examples includes "filtering for relevant samples", and at 00:22:39
   "removes redundant features" is put under data engineering. The sources contradict each
   other; the post's split is a reasonable choice and matches posts 05 and 07. No fix
   needed; noted so the owner knows the split is the post's own.

10. **Line 53: the reason given for dropping the previous degree is not the source's.**
    Source (00:26:46): it is not needed because everyone assessed is in the same Master's
    programme. The post: the programme's own marks say more. Both are reasonable. Smallest
    fix if wanted: "The previous degree goes as well: every student is in the same
    programme, and its own course marks say far more about the CGPA in it."

11. **Figures: `groupby` column headers say "start, split, mean, combine" while the prose
    (line 111) names the steps split, apply, combine.** Smallest fix: header "apply: mean"
    or caption "the apply step here is the mean".

12. **Line 83: "ETL job" is not expanded.** The reader is an engineer and likely knows it,
    but the rule is to explain a term the first time. Smallest fix: "An ETL job (extract,
    transform, load) written around ...".

13. **`case` figure: "WILPBatch" names the programme of a real institution.** The prose
    says "batch". Owner's call whether the column name may stay; smallest fix "Batch".

14. **Prose length 2,538 words**, a little above the 2,000 to 2,500 asked for. Low.

15. **The demo writes colours and sizes directly** (line 166, `'#e6e6ee'`, and `'13px
    monospace'`). This follows the site's rule for canvas demos (dark canvas in both themes,
    `atelier/04-blocks.md` line 73) and the approved week-02/09 demo, so it is not a
    breach. Noted only because the checker brief lists it.

## Coverage confirmed

Every heading in map section 02 is present in order. Kept questions: how feature
engineering differs from data engineering (lines 18 to 27, figure `rowscols`); are
irrelevant columns noise or outliers (line 57); clean two columns or ten (lines 74 to 81,
figure `order`). The SQL `GROUP BY` line is there (line 124). The pipeline line from
01:29:01 is there (line 83). The map's tools are all drawn: flow figure, case table with
struck columns and CGPA added, group by panels with the slide's numbers, merged purchase
rows, plus a group by demo. The post links to each of posts 03 to 07.

Additions beyond the lecture, all correct and standard: log transform of incomes; HDL and
LDL explained; CGPA weighted by credits; the three reasons for aggregation (less data, a
coarser unit, steadier values); choosing columns by how closely they follow the target;
pandas `groupby`; CGPA as an aggregate; the ETL comparison. The map listed none beyond
the SQL line, so the owner may want to see this list.
