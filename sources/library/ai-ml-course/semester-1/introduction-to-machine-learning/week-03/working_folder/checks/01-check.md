# Check: 01-data-quality-noise-and-outliers.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers.md`
Sources: transcript 00:00:23 to 00:20:43, M2 slides 19 to 24, topic map section 01, terms.md.

Summary: 3 wrong or inexact facts (all small), 1 missing item, 1 term-consistency note, 4 reader
points, 2 rule points. No wrong number anywhere. The post is in good shape.

## Wrong or inexact facts

1. **Lines 239 to 242 and 236 (table and `versus` caption): noise is described only as changed
   values, against the post's own definition at line 54.** Line 54 gives noise two forms, changed
   values and an extraneous row. The table then says noise is "Random error added to the values"
   and sits "Spread through the data", and the caption says "noise moves every row a little off".
   An extraneous row (the test payment of line 54) sits in one row, like an outlier, so the table
   contradicts line 54. Source: M2 slide 23 ("For objects, noise is an extraneous object").
   Smallest fix: table row "What it is": "Random error in the values, or rows that do not belong";
   row "Where it is": "Spread through the values, or in rows that do not belong". Caption: start
   "Top: noise in the values moves every row a little off ...".

2. **Line 7: "Every model in this course learns from a table of data".** Not true of
   reinforcement learning, taught in week-02/02, which learns from rewards while acting. Smallest
   fix: "Most machine learning models learn from a table of data". This also removes the mention
   of "this course" (see Rules 2).

3. **Line 88 (demo comment): "One random error per reading, of size 1 on average".** Box-Muller
   gives a standard normal value: standard deviation 1, mean 0, average size (mean absolute value)
   0.80. Smallest fix: "with a standard deviation of 1 (Box-Muller method)".

## Missing content

1. **The list of data quality problems (M2 slide 22, 00:13:58).** The slide and the transcript
   name five problems: noise and outliers, wrong data, fake data, missing values, duplicate data.
   The post never lists them, so the reader does not see that noise and outliers are two of
   several, or where the others are taught. Smallest fix: one sentence at the end of "Garbage in,
   garbage out" or the start of "Noise": "The usual problems are noise and outliers, wrong data,
   fake data, missing values and duplicates. This post covers the first two; [Cleaning data, and
   missing values](...week-03/03-cleaning-data-and-missing-values/) covers the rest."

Everything else in the range is there: the six conditions, the census, dates, gender codes,
currency and case, regex and date picker, garbage in garbage out with the health-record case,
noise (attribute and object forms, phone, snow, noise cancelling), outliers (definition, Case 1
and Case 2, fraud, intrusion detection, 2 or 3 in 500,000, the farmer), noise against outliers.
Both kept questions are in (Card Type: Test yourself 2; noise against outliers: last section).
The map's added regex/API line is at line 39. Every heading of the map is covered ("Where this
sits" is the untitled opening, which matches week-02/09).

## Order and consistency of terms

1. **Week-02/05 line 402 lists "an unusual case" as an example of noise.** This post (lines 217
   to 226, 243) teaches that an unusual row may be real and wanted. The two can be read as
   disagreeing. This is a matter for week-02/05 rather than this post, but post 01 can close it
   cheaply. Smallest fix, at line 54 after the link: "An unusual case counts as noise only when
   it turns out to be an error; the section on outliers below shows why."

All other terms check out: data pre-processing gets a short gloss and a link to post 02 (line 7);
noise and overfitting are reminders tied to week-02/05; anomaly detection links week-01/02;
attribute types link week-02/08; data quality, garbage in garbage out, noise and outlier are
defined here as Shared terms says; NaN, regular expression and lakh are explained at first use.
All seven link targets exist (weeks 1 to 3).

## The reader

1. **Lines 226 and 481 to 483: "a bank's own error" sits under "real, not fraud", next to a
   separate "data error" box.** A reader can fairly ask why a bank's error is not a data error.
   The point is that the payment really happened, so the record is true; the post never says so.
   Smallest fix, line 226: after "because the bank made an error", add "The money really arrived,
   so the record is correct."

2. **Lines 65 and 206: "noise level" is never defined.** The demo shows "Noise: 0.25" and the
   prose says "a noise level of 1, as large as one of the waves". The reader is not told that
   the level is the typical size (standard deviation) of the random error, in the units of the
   waves. Smallest fix, line 65: "The noise level is the typical size of the random error, in the
   same units as the waves, which each peak at 1."

3. **Line 261 against line 270: Test yourself 3 asks for "the condition" the column fails; the
   answer gives two** (not consistent, cannot be interpreted). Smallest fix: "name the conditions
   of good data that the column fails".

4. **Demo, levels 1.5 and 2: readings beyond -3 and 3 are cut off** (line 169 comment), so the
   line shows flat stretches at the edges. Only the code says so. Minor; smallest fix: add "values
   past the edges are cut off" to the prose at line 206, or widen the plot range to -5 to 5.

## Rules

1. **Line 50: "A better learning algorithm does not repair that: it learns the seven groups more
   exactly."** Close to the "it isn't X, it's Y" family (negation then a turn). Borderline.
   Smallest fix: "A better learning algorithm learns the same seven groups, only more exactly."

2. **Line 7: "in this course".** Approved posts of weeks 1 and 2 do not refer to the course in the
   prose. Fixed by Facts 2.

No mention of the lecture, instructor, class or slides; no real names (Jack and Jill are the
slide's dummy rows); no exam or administration; no em or en dashes; no rhetorical questions
outside Test yourself (the checker's three hits are all in Test yourself); every figure uses
tokens only. The demo's hex colours and pixel fonts follow the site rule that the canvas is
always dark (atelier/04-blocks.md line 73) and match the week 2 demos.

## Checked and correct (no action)

- Recomputed with a script: the `signal` top line is $\sin(2\pi \cdot 6t) + \sin(2\pi \cdot 18t)$
  over 0.5 s, 241 readings, scale 12 units per 1, max deviation 0.04 units; it repeats three
  times, as the caption says. The bottom line is on the same scale (noise standard deviation
  about 0.56, all within -3 to 3).
- `counts`: 7 typed values, 10 rows, male 3+1+1+1 = 6, female 2+1+1 = 4, five values with one row
  (line 50); bar widths 24 per row.
- `versus`: noise rows within 12 units of the dashed line; the outlier 35.7 units off it.
- `dates`: each format label matches its string; 04/11/2026 readings (line 37, answer 3) correct.
- `quality`: six conditions and glosses match M2 slide 20 and the transcript (00:09:45).
- 70 to 80 percent, 20 to 25 dollars a patient, 2 or 3 frauds in 500,000, lakh = 100,000: all
  match the transcript.
- Test yourself 1 answers follow week-02/08 (Service rating discrete and ordinal; Gender
  symmetric). Week-02/08 is the reference here, and the post rightly follows it over the
  lecture's "quantitative discrete". Is Multiple Account Holder is left out, as decided; Credit
  Score and Is Priority Customer are left out too, which avoids a clash between the lecture
  (ratio; asymmetric) and week-02/08 (interval at most; depends on the customers).
- Date formats are filed under "consistent" (line 20, answer 3), where the transcript ties them
  to correctness (00:11:48). Consistency is the standard home for this, and it matches post 03.
- Added material is correct and standard: NaN as `Double.NaN` and in Python's data tools; the
  test-payment example of an extraneous row; averaging readings to reduce random noise; the
  sign-in from a new country.
- Not checked in a browser (the brief asks for a source check only).
