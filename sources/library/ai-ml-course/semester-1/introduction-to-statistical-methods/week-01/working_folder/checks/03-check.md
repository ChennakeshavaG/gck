# Check of 03-the-mode.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode.md`.
Read against: topic map section 03 and Shared terms, transcript 01:13:01 to 01:21:16 (with
a few minutes either side), slides 14 and 15 (text and picture), the writer brief, the
checker brief, post 05 (the approved sample), the headings and server-failure passages of
posts 02, 04 and 06, and the four Machine Learning posts the post links to. Line numbers
are the post's.

Counts: A 6, B 0, C 3, D 5, E 0, F 2.

## What was recomputed and is right

- The 13 values match slide 14 in order: 1, 3, 0, 3, 26, 2, 7, 4, 2, 3, 3, 6, 3. Counts:
  3 five times, 2 twice, 0, 1, 4, 6, 7 and 26 once each (13 in all). Line 18 is right.
- Sum 63, mean 63/13 = 4.846, so 4.85. Without the 26: 37/12 = 3.083, so 3.08. The mean
  moves by 1.76 ("almost two", line 51). 10 of the 13 values lie below 4.85 (line 51).
  5/13 = 38.5 percent, "about 38 percent" (line 31).
- Changed data (line 57 and 64): the twelve days without the 26 plus four days of 1 give
  16 days: 0, 1 (five times), 2, 2, 3 (five times), 4, 6, 7. Sum 41, mean 41/16 = 2.5625,
  so 2.56. Modes 1 and 3, five each. Right.
- `failures`: step 1 cells match the slide order, step 2 is the sorted list with the five
  3s marked, step 3 dots at 0 (x 16), 1, 2 (two), 3 (five), 4, 6, 7 and 26 (x 289), scale
  10.5 units per failure: 13 dots, all at the right x. Mode line at 47.5, which is 3.
- `counts`: rows 0, 1, 2, 3, 4, 6, 7, 26 with counts 1, 1, 2, 5, 1, 1, 1, 1 (13), the dots
  in each row match the count, the row for 3 is marked. Right.
- `pull`, top panel: scale 30 units per failure from 0 at x 20; dots at the right places
  (13), mode line at 110 (3), mean line at 165.38, which is 4.846. Axis break between 7
  (x 230) and 26 (x 276), as the caption says.
- `gap`: same scale as `failures`; the bracket runs from 89.5 (7) to 289 (26), 199.5 units,
  which is 19 failures. Right.
- `two`: top panel 13 dots as recorded with mode line at 3; bottom panel 16 dots, five at
  1, two at 2, five at 3, one each at 0, 4, 6, 7, no 26; mode lines at 1 and 3. Right.
- `measured`: the ten times 1.2, 1.7, 2.1, 2.3, 2.4, 2.6, 2.8, 3.1, 3.9, 4.6 are drawn at
  the right x (65 units a second from 1 at x 20), all distinct. One-second ranges hold
  2, 5, 2 and 1 (10); bar heights 28, 70, 28, 14 are 14 units a count. Right.
- `vehicles`: 14 + 9 + 5 + 2 = 30; bar widths 133, 85.5, 47.5, 19 are 9.5 units a vehicle.
  Right (but see A1 for its label).
- Test yourself: Q1 sorted 2, 2, 2, 3, 4, 4, 4, 5, 7, 9, 40, modes 2 and 4, sum 82, mean
  82/11 = 7.45, larger than 9 of the 11 values. Q2 right. Q4: 1, 1, 2, 3, 3, 5 has modes 1
  and 3. Q5: mean 16/4 = 4, deviations -2, -1, -1, 4 sum to 0, mode 3. Q6 answer matches
  the data and the week's marks.
- Agreement with post 05 (`servers` figure, lines 268 to 275 and 313): same 13 values,
  same sorted list, mode 3, mean 4.85, same dot-plot scale (0 at x 16, 10.5 a failure, 26
  at x 289) as `failures` and `gap`, same marks: mode dotted (`stroke-dasharray: 1.5 2.5`),
  mean solid, both labelled. Post 05 does not give 3.08; post 03's 3.08 agrees with the
  transcript note. Post 03 does not repeat post 05 at length: it sends the month total
  (line 53) and the two-peaks shape (line 66) to post 05 in one sentence each.
- The SQL remark on LIMIT 1 (line 68) is right: with a tie, LIMIT 1 keeps one of the tied
  rows, and which one is not fixed. See A5 for the query itself.
- Corrections to carry, all present as the correct statement, with no mention of a class,
  students, a lecture or slides:
  - 13 values, not two weeks: line 11 says "13 days of the record" and never says two
    weeks.
  - "Any value can be picked" when nothing repeats, and "all 10 may be modes": line 72
    gives the definition read word for word and the usual answer, no mode, including the
    case where all values share one frequency. (See A4 on "most".)
  - The 26 as noise: lines 92 and 94 call it an outlier, a true case if the day was real,
    and noise only if it was a recording error.
  - The answer 26 as the common mistake: line 29, "The 26 is the largest value, which
    answers a different question", and the non-example in the definition order.
- Leftovers from other posts: none. All seven figures (`failures`, `counts`, `pull`,
  `gap`, `two`, `measured`, `vehicles`) are named once in the prose and are about the
  mode. Every paragraph is about the mode, its data or the 26. The unused `-median` and
  `-mean` classes in some style blocks are the week's shared style line, as in post 05,
  and draw nothing.
- Machine Learning links all resolve: `week-02/06-judging-a-model-and-the-workflow`
  (majority-class baseline, its line 57), `week-03/03-cleaning-data-and-missing-values`
  (most common zip code, its answer 5), `week-03/04-finding-outliers` (histogram, box
  plot, fences), `week-03/01-data-quality-noise-and-outliers` (noise and outlier).

## A. Facts

1. **Line 462 (figure `vehicles`): the label next to the car bar reads "14, the mode".**
   Read as it sits, it says the mode is 14, which is the very mistake the post warns
   against at line 29 ("nothing would be 'mode 10'") and in What to remember (line 124).
   The mode is car; 14 is its frequency. The `counts` figure gets this right with
   "mode 3, frequency 5".
   Fix: change the text to `14: car is the mode` (or put "mode" on the category, `car,
   the mode` as the row label, and leave `14` alone beside the bar).

2. **Line 94: the definition of noise is narrower than the Machine Learning post's, and the
   example does not fit the definition given.** The post says "Noise is random error in
   the recording", then gives as noise a monitor that "logged one failure 26 times over".
   That is one failure recorded many times, rows that do not belong, which is not random
   error in a value. `ml/week-03/01-data-quality-noise-and-outliers` (its line 78 and
   What to remember, line 280) defines noise as random error with two forms: changed
   values, or rows that do not belong. It also lists duplicates as a problem of its own
   (its line 74).
   Fix: "**Noise** is error in the data: values changed by chance, or records that do not
   belong ([Data quality, noise and outliers](...)). If a monitor kept reporting the same
   failure after a restart, most of the 26 are records that do not belong, an error, and
   they are corrected or removed."

3. **Line 74: "recorded to a decimal place or two, two readings are rarely exactly
   equal" is not true at one decimal place.** Ten page-load times between 1 and 5
   seconds, kept to 0.1 s, can take only about 40 values, so a repeat is more likely than
   not (the chance of no repeat among ten is about 0.3). The invented data at line 78
   happens to have none, which is fine, but the general claim is wrong.
   Fix: "Times, weights and temperatures are continuous, and when they are recorded
   precisely, two readings are rarely exactly equal."

4. **Line 72: "most textbooks say such data has no mode".** The topic map's correction
   says "many textbooks". Conventions differ (some books call every value a mode, or call
   such data uniform), and "most" is a count nobody here has made.
   Fix: "so many textbooks say such data has **no mode**."

5. **Line 33: the SQL is a fragment, and it can return NULL as the mode.**
   `GROUP BY value ORDER BY COUNT(*) DESC` has no SELECT or FROM, so "the count beside
   it" refers to a column the query does not select. Also, GROUP BY puts all NULLs in one
   group and COUNT(*) counts them, so in a column with many missing days the top row is
   NULL. The reader writes SQL daily and will notice both.
   Fix: "In SQL the mode is the top row of
   `SELECT failures, COUNT(*) AS days FROM daily WHERE failures IS NOT NULL GROUP BY failures ORDER BY days DESC`:
   the grouped value is the mode, and `days` beside it is its frequency." (Post 02, line
   115, writes its frequency table as `SELECT hours, COUNT(*) AS cnt ... GROUP BY hours`;
   a shorter form in that style also works:
   `SELECT failures, COUNT(*) AS days ... GROUP BY failures ORDER BY days DESC`.)

6. **Lines 330 and 332 (figure `pull`, bottom panel): the mode and mean lines are moved
   off their values.** At 30 units a failure, 3 is x 110 and 3.083 is x 112.5. The mode
   line is drawn at 108.8 (2.96) and the mean at 113.7 (3.12), so the gap looks twice as
   wide as it is, and the mode line no longer runs through the centre of the stack of
   3s. Small, but the brief asks for computed coordinates; post 05 nudged lines only
   where two measures had the same value.
   Fix: draw the mode at `M110 228 V154` and the mean at `M112.5 228 V167`, and move the
   two labels with them (`x="106"` for "mode 3", `x="116.5"` for "mean 3.08"). The lines
   are 1.5 wide, so a 2.5 gap still shows two lines.

## B. Missing

Clean. Every point in 01:13:30 to 01:21:16 and on slides 14 and 15 is in the post: the
definition with "(or percentage)", the levels of measurement, the example, the answer 26,
why the manager uses the mode, the three properties, the no-repeat question, the changed
data, "the mean is unique", "mode 10", how to read two modes and that nothing more follows,
the mode still better than the mean because of the 26, the gap from 7 to 26, the power
cut, and both "when to use" points. All four kept questions are answered (lines 29, 66,
72, 51 to 53). The visuals the map asks for are all there.

## C. Order of terms

1. **Line 7: "the three centres" is used, and "measure of central tendency" never
   appears.** Post 02 defines the term and post 04 (its line 7) reminds it in one line;
   a reader who opens post 03 alone does not learn what the three centres are called.
   Fix: "The mode is the second of the three measures of central tendency, single numbers
   that stand for the centre of a data set, after the [mean](...02-the-mean/), the total
   divided by the count."

2. **Line 22: frequency is defined again in bold.** Shared terms give it to post 02, which
   bolds it at its line 76. Post 03's sentence is already a reminder ("the same frequency
   that weighted each value...").
   Fix: drop the bold: "The number of times a value appears is its frequency, as in the
   table of counts in [The mean](...)."

3. **Line 92: "the box plot's fences" is used with no reminder.** Neither term appears
   elsewhere in the post; the link explains them, but the sentence gives the reader
   nothing to hold on to.
   Fix: "the 1.5 × IQR rule in [Finding outliers](...), which flags values far outside the
   middle half of the data, is one such rule."

## D. The reader

1. **Line 57: the reader is not told why the 26 is left out.** Leaving out the 26 changes
   the mean only; the data with four more 1s and the 26 kept would have the same two
   modes. A careful reader will wonder whether the removal is needed for the tie.
   Fix: add after the first sentence of line 64: "Leaving out the 26 changes only the
   mean: with it kept, 1 and 3 would still tie at five."

2. **Line 72: "ten values that each appear twice" reads as ten numbers.** It means ten
   different values, twenty numbers in all.
   Fix: "ten different values that each appear twice, twenty numbers in all, have no value
   more common than the others."

3. **Lines 53 and 66: the link texts name sections of post 05, but the links go to the top
   of a long post.** The reader taps "Which measure to report" and lands at the opening.
   The site already uses heading anchors (for example `#does-it-beat-the-baseline` in the
   assignment posts).
   Fix: link to `.../05-skewed-and-symmetric-distributions/#which-measure-to-report` and
   `.../05-skewed-and-symmetric-distributions/#two-or-more-peaks`.

4. **Line 7: "Machine learning uses it under other names".** The majority-class baseline
   is not a name for the mode; it is a model that answers with the mode.
   Fix: "Machine learning uses it in two places: the majority-class baseline ... and a
   gap in a column of names, such as a missing zip code, is often filled with the column's
   most common value (...)."

5. **Where the voice departs from post 05.** Post 03 is close to the sample: picture first,
   a question before each figure, plain sentences, a concrete case for every rule. The
   departures are few and small:
   - Line 109, "Each property of the mode can be seen in the examples above.", talks about
     the post. Post 05 introduces its table with what the table says. Fix: "Each property
     of the mode, with the example that shows it:".
   - Line 68, "A tie has to be looked for.", is a short closing line of the kind the
     plain-writing guide warns about. Fix: "So a query for the mode has to check for a tie,
     for example by keeping every row whose count equals the largest count."
   - Line 7 opens on a chain of definitions, where post 05 opens on one real case with a
     number (the energy data's mean 98 Wh against median 60 Wh). Not wrong; the opening
     would be closer to the sample if it led with the majority-class baseline as a case.
     No change required.

## E. Site rules

Clean. Three front matter fields; no `text` blocks; no character drawing; figures use
tokens and shared classes only, ids and classes start with the figure's name; formulas in
sentences are short; no mention of a lecture, class, students, slides, exam or a person;
every week link uses one of the week's file names.

## F. Overlap

1. **Line 135 (Test yourself Q3) nearly repeats post 04's Q4.** Post 04 (its line 361)
   asks the same thing about blood groups and daily rainfall, with five-point answers in
   place of T-shirt sizes. A reader doing both posts meets the same question twice.
   Fix for post 03: "For each column, say which of the mean, the median and the mode can be
   found: the operating system of each server; ticket priority low, medium, high,
   critical; request time in milliseconds." Answer: "Operating system is nominal: only the
   mode. Priority is ordinal: the mode and the median. Request time is a ratio quantity:
   all three, with the mode read from ranges, since times are measured and exact repeats
   are rare."

2. **Lines 74 to 81 (measured data, the modal class) and post 04 line 315 make the same
   argument.** Post 04 explains again that measured waits would have no mode and that
   grouping into ranges gives one. This is mainly post 04's to fix, since post 03 is where
   the modal class is defined: post 04 could keep its one sentence and link to
   `03-the-mode/#when-no-value-repeats`. Nothing to change in post 03.

## Unsure

- Whether four drawings of the same 13 dots (`failures`, `pull` top, `gap`, `two` top)
  are too many. `gap` adds only the 19-failure bracket, which could sit on the `failures`
  dot plot. I left it out of the findings because the owner asks for more pictures.
- The same data is drawn at two scales in one post (unbroken 0 to 26 in `failures` and
  `gap`, broken axis at 30 units a failure in `pull` and `two`). It reads fine to me, but
  a reader comparing figures may notice the stack of 3s moves.
- A2 depends on how strictly the Machine Learning post's split between noise and
  duplicates should be kept; its own line 249 also calls any outlier that is an error
  noise.
- I did not view the page in a browser (the brief says read and report only), so text
  widths and the two broken axes were checked from the code, not from a render.
