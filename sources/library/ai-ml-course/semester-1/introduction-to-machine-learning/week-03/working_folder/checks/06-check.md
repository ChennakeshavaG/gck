# Check: 06-feature-scaling.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling.md`
Sources: transcript 01:08:23 to 01:12:36; M2 slides 41, 42 (not discussed in class), 43.

Summary: 2 fact findings (1 overstatement, 1 contradiction with post 02), 3 missing content,
4 other. No wrong numbers. Every worked number, figure coordinate and demo claim was
recomputed (script in the checker's scratchpad, `w3-06c/c.py`) and matches.

## Facts

### F1. Line 274: robust scaling, "neither of those numbers moves" is overstated

"A scaler that subtracts the median and divides by the interquartile range ... is much less
affected, because neither of those numbers moves when one extreme value is added." Adding a
value does move the median and the quartiles, by one position each. For the demo's seven
incomes the median goes from 54,000 to 56,000 when 400,000 is added (the mean goes from
53,800 to 97,075). What is true is that how far they move does not depend on how extreme the
new value is. Source: general knowledge; the demo's own data.

Fix: "because each of those numbers moves at most to the next value along, however extreme
the added value is".

### F2. Line 7: "It is the last step of data engineering" contradicts post 02

The lecture supports the sentence ("That completes data engineering", 01:12:36), but post 02
draws "scale" under feature engineering in its flow figure (post 02 line 344, and answer 6 at
line 321), and defines feature engineering as the job that "changes the spread of a column's
values" (post 02 line 20). Post 02 line 38 already hedges: "scaling is often listed with the
data engineering steps, though it is done for the model". Post 07 line 7 lists "columns on one
scale" under data engineering. A reader going 02 then 06 meets two answers.

Fix in this post: "It is often listed as the last step of data engineering, the part of
pre-processing that gets the data itself into shape, though it is done for the model
([Data pre-processing: the whole picture](...))." For the main session: decide one placement
across 02, 06 and 07.

## Missing content

### M1. The two family names, normalization and standardization

The transcript (01:08:23) says the data is brought to a common scale "either by normalizing
it or by standardizing it"; M2 slide 41 draws "Feature scaling" splitting into
"Normalization" and "Standardization"; M2 slide 42 is titled "Normalization Vs
Standardization"; M2 slide 43 calls z-score "Z-score normalization/Standardization". The post
uses the full names "min-max normalization" and "z-score standardization" but never says
that "normalization" on its own usually means min-max and "standardization" means z-score.
A reader who meets "normalization vs standardization" elsewhere will not connect it.

Fix, after line 14: "The first two are often called just **normalization** and
**standardization**, and decimal scaling is another kind of normalization."

### M2. Z-score does not make a column bell-shaped

The table (line 301) says z-score suits "methods that assume a normal distribution", taken
correctly from M2 slide 42 and the transcript (01:11:35). Without a word on what z-score does
to the shape, a newcomer can read this as "standardizing makes the data normal". Line 46 says
this for min-max only.

Fix, at the end of line 89's paragraph: "Like min-max, it is a straight-line map: it shifts
and stretches the column but keeps its shape, so a skewed column stays skewed."

### M3. Min-max when the method needs a fixed range (small)

Transcript 01:12:36: if the data has to be on a scale such as 0 to 1, 0 to 5 or 0 to 10, use
min-max. The "Result" row says "a fixed range", but the "Suits" cell (line 301) does not give
this, the lecture's own rule for choosing it.

Fix: begin the min-max "Suits" cell with "methods or uses that need a fixed range;".

## The rest

### R1. Line 91: the prediction prompt presumes an answer that does not exist

"predict ... which scaler keeps the seven usual incomes spread out". Line 274 then says both
are pulled about, so the honest answer is neither. Fix: "predict whether either scaler keeps
the seven usual incomes spread out".

### R2. Line 302: M2 slide 42 says standardization is "less affected by outliers"; the table says "outliers too"

The post's position is the accurate one (sklearn's docs, for one, treat both scalers as
sensitive to outliers), and line 91 already gives the fair version: no single value sets the
ends, but the mean and standard deviation are pulled. In the demo, adding 400,000 squeezes
the seven usual incomes to about a quarter of the ages' spread under both scalers (0.74
against 3.0 standard deviations; 0.22 against 1). Not an error. Optional, to keep what is true
in the slide: "outliers, a little less than min-max".

The rest of what the post takes from slide 42 is correct and present: known bounds and an
even spread (age) for min-max (line 301); not for skewed columns such as income (line 55,
line 302); k-nearest neighbours and neural networks as methods that assume no distribution
(line 301); a range of 0 to 1 or -1 to 1 (lines 59 and figure `ranges`); not bounded by a range
(line 89); scalers fitted on the training set only, then applied to train and test (line 304).
Slide 41's note that the target is generally not scaled is at line 304 and question 4.

### R3. Line 29: decision tree without a reminder link

terms.md places "decision tree" in week-01/01. The sentence explains what the tree does, so
only the link is missing. Fix: link "A decision tree" to
`/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/`.

### R4. The name "feature tuning" (optional)

The transcript (01:08:23) and the headings of M2 slides 41 to 43 call this step "feature
tuning". The post never gives the name. Optional fix, line 7: "**Feature scaling** (also
called feature tuning) maps ...". M2 slide 41's "simple feature scaling" (divide by the
largest value) was not taught and need not be added.

## Checked and correct

- Min-max 73,600 in 12,000 to 98,000: 61,600 / 86,000 = 0.7163, shown 0.716 (M2 slide 43; the
  slide text's "$73,000" is a typo, and the post uses 73,600 throughout, rightly).
- On 0 to 5: 3.58; on -1 to 1: 0.4326, shown 0.43. Point at x = 213.26 on all three lines.
- Z-score: (73,600 - 54,000) / 16,000 = 1.225 (M2 slide 43); x = 231.25 on the tick scale.
- Decimal scaling: j = 5, 73,600 becomes 0.736, 12,000 becomes 0.12, 98,000 becomes 0.98;
  98,000 / 10,000 = 9.8; a value of 100,000 or more makes j = 6. The rule matches M2 slide 43.
- Distance table: A (25, 50,000), B (62, 54,000), C (27, 58,000), scaled with 18 to 70 and
  12,000 to 98,000: 0.13/0.44, 0.85/0.49, 0.17/0.53. Raw A to B 4,000.17 (the 37 years add
  0.17, "0.2" in line 27), A to C 8,000.0; scaled 0.713 and 0.101. 8,000 is 9 percent of the
  income range, 37 years is 71 percent of the age range (line 20).
- Outlier figure: 20,000 to 60,000 plus 500,000 gives 0 to 0.083 and neighbour gaps of 0.021
  (lines 52 and 55).
- `scales` figure: every dot position recomputed, all correct.
- Demo claims, line 274: min-max usual seven 0 to 0.222; z-score usual seven -0.73 to 0.01;
  ages span 3.01 standard deviations. All match the demo's code (population standard
  deviation).
- 99.7 percent within 3 standard deviations (line 89): matches the owner's correction.
- Test yourself answers 1 to 3: 0.5, 5, 0.43; 46,000; 1.25. Correct.
- Decision tree unaffected by scaling (line 29), k-means and k-nearest neighbours using
  Euclidean distance (line 18), decimal scaling keeping ratios and 0 (line 291): correct.
- Links: all targets exist in weeks 1 to 3.
- Rules: no em or en dashes; no mention of the lecture, slides, class or people; questions only
  in Test yourself; figure colours through tokens only; the demo's hex colours and pixel fonts
  follow the Atelier's dark-canvas rule, as in the approved week 2 post 09. The plain-writing
  checker's "overused word" hit at line 274 is "robust", here the standard name of the scaler.
- Coverage: every heading in the map's section is present; the map's three worked examples,
  the before and after figure and the demo are all built; the two added items (distance, the
  min-max outlier weakness) are there and correct. No questions were asked in this range.
