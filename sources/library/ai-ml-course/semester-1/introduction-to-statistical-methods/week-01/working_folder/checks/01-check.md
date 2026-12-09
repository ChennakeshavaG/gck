# Check of 01-types-of-data-and-levels-of-measurement.md

Post: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement.md`.
Read against: topic map section 01 and Shared terms, transcript 00:44:59 to 01:00:15
(range 00:47:05 to 00:59:14 with a few minutes either side), slides 05 to 08, the writer
brief, the ln reader profile, the plain-writing guide, the approved sample post 05, and
the Machine Learning post `week-02/08-types-of-attribute`. Line numbers are the post's.

Counts: A 4, B 2, C 2, D 4, E 0, F 2.

## What was recomputed and is right

- Fahrenheit: 1.8 x 10 + 32 = 50, 1.8 x 20 + 32 = 68, 68 / 50 = 1.36 (lines 69 to 76).
- 0 °F = (0 - 32) / 1.8 = -17.78 °C, "about -17.8" (lines 67 and 153).
- 2 years 7 months = 2 + 7/12 = 2.583, "2.58" (line 27 and the `age` figure).
- A rise of 10 °C is 1.8 x 10 = 18 °F, from 10 to 20 °C and from 20 to 30 °C (line 78).
- Test 2: 1.8 x 5 + 32 = 41, 1.8 x 25 + 32 = 77, 77 / 41 = 1.878, "about 1.88"; a
  difference of 20 °C is 36 °F (line 149).
- Parcels 4.5 + 5.5 = 10 kg, mean 5 kg (line 16); 10,000 g and 20,000 g; 60,000 and
  30,000 rupees; 40 years twice 20; 4 children twice 2; 6 sign-ins twice 3.
- `zero` figure: Celsius line -20 at x = 24 to 40 at x = 256, 3.867 units a degree, so
  -10, 0, 10, 20, 30 sit at 62.67, 101.33, 140, 178.67, 217.33: all as coded. 0 °F is
  -17.78 °C, at 24 + 2.222 x 3.867 = 32.59: as coded. Fahrenheit labels 32, 50, 68, 104
  sit under 0, 10, 20, 40 °C, and 104 °F = 40 °C is right. Both zeros are heavy focus
  ticks in accent, 0 °C above the line and 0 °F below it, two different points partway
  along, as the caption says. Sugar line 0 to 25 kg over 24 to 256, 9.28 a kilogram: ticks
  at 70.4, 116.8, 163.2, 209.6; bars 92.8 and 185.6 wide, 10 and 20 kg, one twice the
  other; the zero is where the line and both bars start. The line is drawn from -20 to
  40 °C only, with no claim that it runs to minus infinity.
- `age` figure: marks at 0 to 6 every 38 units; "nothing between 2 and 3" at x = 127,
  halfway between 108 and 146. Continuous line 0 to 6 over 32 to 260; the dot for 2.583
  years at 32 + 2.583 x 38 = 130.17, as coded; "recorded as 2" sits under the tick for 2.
- `tree` figure: Data joins Categorical (centre y 28) and Numerical (centre y 170);
  Numerical joins Discrete (126) and Continuous (214). Labels match slide 05 (defined
  categories, counted, measured; marital status, eye colour; children, defects per hour;
  weight, voltage).
- `ladder` figure: 1, 2, 3, 4 blocks, the newest in accent each time; same or different,
  more or less, how much more, how many times; examples right.
- `whole` figure: two by two grid, columns interval and ratio, rows discrete and
  continuous: calendar year, children (focus), temperature, height and weight. Column
  heads centred on the boxes (132 and 240). Matches line 91.
- Every figure named in the prose (tree, age, ladder, zero, whole) has its code, once.
  Class names all carry the figure's prefix. No colour, font or font size is written
  directly.
- Leftovers: none. Every paragraph and all five figures are about types of data. No dot
  plot, no mean, median or mode marks, no skew curve and no two-groups material survives
  from the mix-up. The only mention of the summaries is the planned forward pointer at
  line 54, and post 04 does hold that table (its "Mean, median and mode side by side").
- Corrections to carry, all present as the correct statement with no mention of a class:
  phone number nominal (line 20, answer 7); age continuous and ratio (lines 33, 80, 131,
  answer 4 of the self-test); ratio quantities start at zero (line 80, test 3); countable,
  not finite, is the test (line 31, line 130); counts are ratio too, against the tree that
  hangs interval and ratio under continuous only (line 91, `whole`); months of the year
  dropped, Celsius used.
- Kept questions all answered: text as data with both follow-ups (lines 37 to 39);
  interval and ratio again, with "nothing is there", sugar and salary (line 65); the roll
  number (lines 119 to 125).
- Links: `introduction-to-machine-learning/week-02/08-types-of-attribute` and
  `week-01/01-what-machine-learning-is` both exist. Week links use the week's file names.
- Where post 01 and Types of attribute agree: zip codes and ID numbers nominal; calendar
  year discrete and interval; age ratio; temperature in °C or °F continuous and interval,
  in kelvin ratio; counts discrete and ratio; categorical always discrete. The one place
  they disagree is finding 1.

## Findings, most serious first

1. **A. "A ratio quantity never goes below zero" is stated as a rule for every ratio
   quantity, and it is false. Lines 80, 133 and 150.** Line 80: "A ratio quantity starts
   at its true zero and never goes below it." Line 133: "A ratio quantity never goes below
   zero." Line 150: "A ratio quantity starts at its zero and does not go below it." The
   post's own Java paragraph (line 82) calls a `Duration` ratio, and a Java `Duration` can
   be negative (`Duration.between(later, earlier)`, `isNegative()`): this reader knows
   that. Types of attribute (line 86 there) says a rise of 20 degrees is twice a rise of
   10, so temperature differences are ratio, and a fall is a negative difference. The
   topic map's correction is narrower: weight, age and salary start at zero and do not run
   to minus infinity. Fix: make the claim about those quantities.
   - Line 80, replace the sentence "A ratio quantity starts at its true zero and never
     goes below it." with: "Weight, age and salary start at their true zero and never go
     below it."
   - Line 82, add at the end: "A `Duration` can also be negative, as a change in
     temperature can be a fall: the sign gives the direction, and zero still means no
     time at all."
   - Line 133, replace "A ratio quantity never goes below zero." with: "Weight, age and
     salary start at zero and never go below it."
   - Line 150, replace "A ratio quantity starts at its zero and does not go below it."
     with: "Salary starts at zero and does not go below it."

2. **A. "Nobody says a child is 2.5 years old" is not true. Line 33.** Parents say "two
   and a half" of small children all the time; the claim comes from the transcript
   (00:47:57) and the argument does not need it. Fix: "It is usually reported in completed
   years: an adult is 34, not 34.6."

3. **A. The `whole` grid labels the continuous interval cell "temperature" with no
   scale. Line 329 (figure code), caption line 88.** Line 80 says temperature in kelvin is
   ratio, so "temperature" alone in the interval column is wrong for one of its scales.
   The aria label says "temperature in degrees Celsius", and Types of attribute's grid
   writes "temperature, in °C". Fix: change the cell text to `temperature, °C` (14
   characters, fits the 103 wide box), or add a second line `in °C` as the ML grid does.

4. **A. The `tree` figure's aria label lists political party, which the figure does not
   draw. Line 158.** The figure shows "marital status, eye colour" only. Fix: in the aria
   label, replace "such as marital status, eye colour and political party" with "such as
   marital status and eye colour".

5. **D. The opening is a table of contents and a pointer to another post, which the
   approved sample does not do. Line 7.** "Types of attribute sets out every type in full,
   with zip codes, shirt sizes, kelvin and rupees, and is the place for the definitions.
   The parts that need the most care are the true zero, ..." lists what the post covers
   (the plain-writing guide's "table of contents written as prose") and then the post
   gives the definitions anyway (lines 18, 29, 50, 52). Post 05 opens with a concrete
   machine learning case with numbers (mean 98 Wh against median 60 Wh) and a one-line
   meaning for each term it links. Fix, replacing the last two sentences of line 7: "The
   same four levels are in [Types of attribute](...08-types-of-attribute/), with zip codes,
   shirt sizes, kelvin and rupees; here they are met again with a true zero worked through
   in two units, and with a few columns whose type is easy to get wrong: age, phone
   numbers and roll numbers."

6. **D. "Age sits between the two" contradicts the paragraph's own conclusion. Line 33.**
   The paragraph ends "So age is continuous". Fix: replace "Age sits between the two."
   with "Age is easy to put on the wrong side."

7. **D. Voice compared with the approved post 05.** The prose is plain and in full
   sentences, like post 05. It departs in three ways. (a) The opening, finding 5. (b) Post
   05 asks the reader to work or predict before most figures ("Work out the three measures
   before reading the figure"); post 01 does so once, at line 58. Fix: before the `tree`
   (line 11) add "Before looking, decide whether a column of phone numbers is numerical."
   and before the `whole` figure (line 86) add "Before looking, place the number of
   children in the family: discrete or continuous, interval or ratio?" (c) Post 05's
   sentences after a figure say what the figure cannot; lines 50 and 52 restate in prose
   every example of the ladder and the slide. That is acceptable here, since the owner
   wants every example of the slide kept, so this is a note, not a required change.

8. **C. "Ratio data" is used before the levels are introduced. Line 33.** "So age is
   continuous, and it is ratio data, for the reason given under the true zero below."
   comes 15 lines before "level of measurement" is defined (line 48). Fix: "So age is
   continuous. Its level of measurement comes up under the true zero below."

9. **C. Mean, mode and median are linked with no one-line meaning. Line 7.** Post 05 gives
   one for each in its opening ("the mean is the total divided by the count, ..."). The
   reader knows the mean, but the mode and the median are only reminded in Types of
   attribute. Fix: after "the [median](...)" add ", the total divided by the count, the
   most frequent value and the middle value,".

10. **D. Two small points of wording.** (a) Line 125, "and nobody averages primary keys"
    ends the paragraph like a slogan; fix: "and its values are never averaged." (b) Line
    65, "colder water and ice have temperatures below it": water below 0 °C is ice in
    nearly every case; fix: "and ice and winter air can be colder than that."

11. **F. Prose that repeats Types of attribute nearly word for word.** Line 33, "in the
    same way as a height stored to the nearest centimetre is still a measured height"
    (ML line 60, "A height stored to the nearest centimetre is still continuous, because
    the rounding comes from the measuring"). Line 93, "Categorical data is always
    discrete, since its values are a few separate names, so that split is drawn only under
    numerical" (ML lines 20 and 62). Line 78, differences survive from 10 to 20 and 20 to
    30 (ML line 73). The Fahrenheit ratio 1.36 is already in ML line 80, so the topic map's
    "added beyond the lecture: the Fahrenheit check" is new to this subject, not to the
    Library. These are short, and the worked 50 and 68 earn their place in this post. Fix:
    cut line 93 and put the link in the caption of `whole`: "Categorical data is always
    discrete ([Types of attribute](...)), so that split is drawn only under numerical."
    Leave lines 33 and 78.

12. **F. Three of the five figures are close copies of figures in Types of attribute.**
    `age` uses the same frame, coordinates and discrete panel as ML `values` ("no family
    has 2.5" there, "nothing between 2 and 3" here), with age in place of height in the
    lower panel; `ladder` is ML `levels` without the average column; `whole` is ML `grid`
    with the categorical row added. Each carries lecture material (slides 05 to 07) or a
    correction the map asks for, so none should go. No change proposed; noted for the
    owner, who asked in the topic map (question 1) whether post 01 is a short second pass.

13. **B. Slide 07's own examples are not in the post.** Slide 07 gives hair colour and
    religion (nominal), health as poor, reasonable, good, excellent (ordinal), number of
    people (discrete), height (continuous) and length (ratio). The owner's rule is that
    every example in the range is kept. Fix: at the end of line 50 add "Health recorded as
    poor, reasonable, good or excellent is ordinal too, and hair colour and religion are
    nominal." and in line 52 add length to the ratio list: "weight, height, length, age,
    salary".

14. **B. "Dimensions" from the answer on text data is missing. Line 37.** At 00:49:51 the
    answer says that in machine learning data comes as tables with features, and
    "dimensions come into the picture". Fix: after "one column per feature" add "; the
    number of features is the data's dimension".

E. Site rules: clean. Three front matter fields, no text blocks, no drawing with
characters, no hard-coded colour or font, short inline formulas, no names, no mention of
the lecture, class or slides.

## Unsure

- Line 37, "a course handout": it is used as an example of a long text, taken from the
  question asked, not as course administration. I left it. If the owner reads it as
  pointing at this course, "a user manual" would do, with line 37's last sentence changed
  to "A manual is better called information".
- The Java analogy (line 82) is a good fit for this reader apart from the negative
  `Duration` (finding 1): `Instant` has no way to multiply, `Duration.multipliedBy`
  exists, and `Duration.between` gives a difference. The primary-key analogy (line 125)
  does not mislead: a roll number is an identifier, the model point is right, and the
  post already says what a model could wrongly learn from the order of issue.
- `stroke-width: 2` and `fill-opacity` in figure styles: read as geometry, not as a size or
  colour, as in the ML post and post 05. Not reported.
- I read the figure code and did not render the page; label widths at 320 wide were judged
  from character counts, not seen.
- Prose length is about 2,900 words counting answers, tables and link targets, a little
  above the brief's 2,000 to 2,500. Not reported, since most of it is the self-test.
