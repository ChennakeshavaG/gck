# Blind test: week 1 post 03, after the picture-first rewrite

## Blind test report: week 1, post 03 "When the training data is wrong"

I read only the brief and the post `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong.md`. In pass 1 I read only the 11 SVG figures and their captions. In pass 2 I read the prose. I ignored aria-labels. The post has no demos. I edited nothing.

**Summary.** 113 questions in all. 39 can be answered from the figures and captions alone. 74 need the prose, and one of those (TY1) is only partly answerable. No question is wholly unanswerable. Every number in the figures agrees with its value and with the prose (checks at the end).

Key: **F** = figures and captions alone; **P** = needs the prose; **N** = not answerable.

| Q | Answer | From | Quote that carries it | Note |
|---|---|---|---|---|
| K1 | It learns only what reaches it from the rows | F | stages caption: "the model learns whatever reaches it" | Prose line 7 says it outright |
| K2 | Class imbalance, biased sample, labels copying past decisions, wrong values | F | stages: "class imbalance", "biased sample", "past decisions / copied into labels", "wrong values" | |
| K3 | Yes | F | accuracy: "accuracy 0.99" and "found 0 of 25 negative reviews"; pergroup: 97% overall, "50 dark-skinned: 10 wrong" 80% | The words "cases it was built for" are only in prose line 14 |
| K4 | Before any model is trained, by looking at the data | P | "Most of them can be found by looking at the data before any model is trained." | |
| K5 | Model = the program training produces; algorithm = the procedure training runs | P | "The model is the program that training produces, and the learning algorithm is the procedure that training runs" | |
| K6 | A model that gives the known answers for the training rows | P | "The algorithm searches for a model that gives the known answers for the training rows" | |
| K7 | A real pattern, a collection quirk, a mistyped label | P | "a real pattern, a quirk of how the data was collected, or a mistyped label" | |
| K8 | The rows are its only evidence | P | "The rows are its only evidence, so it cannot tell these apart." | |
| K9 | No. Every algorithm learns from the same rows | P | "every algorithm learns from the same rows" | |
| K10 | In the data, with a domain expert | P | "The fix is in the data, usually found with someone who knows the domain" | |
| K11 | No. Each has its own fix | P | "For class imbalance: ...", "For a biased sample, collect rows...", "For labels that copy past decisions ... question what the label records", "Correct a wrong value..." | Implied by the separate lists; no sentence says it |
| K12 | Each category value of the label | P | "When its values are categories, each value is a class, such as pass or fail" | |
| K13 | One class far more common than another | F | stages: "class imbalance / one class is rare" | |
| K14 | 100, one in a hundred | F | classcount caption: "9,900 are positive and 100 negative, one in a hundred" | |
| K15 | Negative | P | "The class a company most wants to find is the negative reviews" | The accuracy figure's "found 0 of 25" only hints at it |
| K16 | They point at problems with the product | P | "which point at problems with the product" | |
| K17 | Settles near "always positive" | P | "the algorithm often settles on a model close to 'always positive'" | The figures show "always positive" but never say a trained model drifts to it |
| K18 | Total error over the training rows, every row counted the same | P | "total error over the training rows is smallest, and every row counts the same" | |
| K19 | 100 | F | mistakes: "always positive 100", "100 missed" | |
| K20 | No: 40 + 80 = 120, more than 100 | F | mistakes, model B: "40 missed", "80 false", "120"; caption: "Model B makes more mistakes" | 60 caught has to be worked out as 100 minus 40 |
| K21 | With only 100 negatives, a rule that finds them without false alarms is hard to learn | P | "With only 100 negative examples to learn from, a rule like model C's ... is hard to find." | The caption gives only the condition ("only if it catches more negative reviews than...") |
| K22 | Close to "always positive" | P | same sentence as K17 | |
| K23 | Rows held back only to score; usually one quarter | P | "one quarter held back as the test set, rows the model never learns from and that are used only to score it" | The figure shows 7,500 / 2,500 but defines nothing |
| K24 | 2,475 positive, 25 negative | F | accuracy: "right on 2,475 positive", "25 negative" | |
| K25 | Share of predictions that are correct | F | accuracy: "right on 2,475 positive", "accuracy 0.99", "2,475 / 2,500" | Inferred from one worked case; prose line 42 defines it |
| K26 | 0.99, 99 percent | F | accuracy caption: "99 percent" | |
| K27 | 0 | F | accuracy: "found 0 of 25" | |
| K28 | The 25 negatives are too few to move one combined number | F | accuracy step 2: the "wrong on all 25 negative" sliver beside "right on 2,475 positive" | "adds the mistakes of both classes into one number" is prose only |
| K29 | It is right almost every minute and misses every outage | P | "it is correct in every minute when nothing is wrong ... and it misses every outage" | |
| K30 | Counting per class: confusion matrix, recall | F | matrix: recall "0"; caption: "the model never gives the rare class" | The link to accuracy comes only from the figures sitting side by side; prose line 57 states it |
| K31 | 2,475, 0 / 25, 0 | F | matrix cells | |
| K32 | Rows by actual class against the class the model gave | F | matrix: "actual" rows, "model says" columns | Prose line 57 defines it |
| K33 | On the diagonal | F | matrix caption: "on the diagonal from top left to bottom right" | |
| K34 | The model never gives that class | F | matrix caption: "the model never gives the rare class" | |
| K35 | Correct in the class / rows in the class | P | "the share of that class's rows that the model labels correctly" | The figure shows only the values |
| K36 | Positive 1, negative 0 | F | matrix: recall "1", "0" | |
| K37 | No | F | accuracy: "accuracy 0.99" with "found 0 of 25"; matrix: recall 0 | Prose: "no use for finding that class, whatever its accuracy" |
| K38 | Week 2, "Judging a model, and the machine learning workflow" (and later weeks) | P | "[Judging a model...] does this with 45 cats and 5 dogs"; "Later weeks teach these methods properly." | |
| K39 | Nothing; always giving the common class scores the same | P | "always giving that class scores exactly that share" | |
| K40 | Card fraud, medical scans | P | "Genuine card payments far outnumber fraudulent ones, and most medical scans show no disease." | |
| K41 | The rare one (fraud) | P | "In fraud detection the rare class is the one that counts." | |
| K42 | Every case of interest / the part collected | P | "the population is every case of interest, and a sample is the part of it that was collected" | |
| K43 | The whole set | P | "Here a sample is the whole set of rows, not one row." | |
| K44 | The cases met in use | P | "the population is the cases it will meet once it is in use" | |
| K45 | Training data whose mix differs from use | F | stages: "biased sample / mix differs from use"; mix caption: "A biased sample is not: the shares differ." | Prose adds "because of how the data was collected" |
| K46 | Imbalance can be true to the world; a biased sample is not | F | mix caption: "Class imbalance can be true to the world" | |
| K47 | Imbalance is about the label; a biased sample can be in any property | P | "Class imbalance is about the label column. A biased sample can be skewed in any property of the rows" | |
| K48 | Yes: face photos with plenty per person but few dark-skinned faces | P | "Every person can have plenty of photos, so no class is rare, and yet dark-skinned faces can still be few." | |
| K49 | Imbalance: 1 in 100 in both. Biased sample: 5 vs 40 in 100 (made up) | F | mix: "training 1 in 100", "in use about 1 in 100"; "5 in 100", "40 in 100" | Covers only the two problems the figure draws |
| K50 | The test rows come from the same collection, so they carry the same gap | F | pergroup caption: "1,000 test faces from the same collection, 50 of them dark-skinned ... still scores 97 percent overall" | Inferred; prose line 85 says it outright |
| K51 | The group is a small part of the test set | F | pergroup: "all 1,000 test faces: 29 wrong", "50 dark-skinned: 10 wrong" | Inferred; answer 4 in the Answers says it outright |
| K52 | Score per group; compare the data with the cases met in use | F (part) | pergroup caption: "Scored per group, it is 98 percent against 80." | The data-side check is EDA step 4, prose only |
| K53 | Every test passes, then it fails on the first unusual real case | P | "every test passes, and then it rejects the first real name with an apostrophe or an accent" | |
| K54 | It tagged two Black people as gorillas | P | "tagged photos of two Black people as gorillas" | |
| K55 | Too few dark-skinned faces in training; no, not confirmed | P | "Google published no cause; the usual explanation is..." | |
| K56 | Blocking the labels gorilla, chimp, chimpanzee, monkey (2018) | P | "stop the app from using the labels gorilla, chimp, chimpanzee and monkey" | |
| K57 | Of 189 algorithms, many made 10 to 100 times more false matches for Asian and Black faces | P | "Many made false matches 10 to 100 times more often for Asian and Black faces" | |
| K58 | A false positive | P | "A false match is a false positive" | |
| K59 | A much smaller gap for Asian faces | P | "showed a much smaller gap for Asian faces" | |
| K60 | No; it named training data as a possible cause | P | "NIST did not study the cause but named the training data as a possible one" | |
| K61 | No; they were among the most accurate | P | "found the most even-handed algorithms among the most accurate" | |
| K62 | IID | P | "A biased sample breaks the IID assumption" | IID is never spelled out (see gaps) |
| K63 | Yes | F | copied caption: "The rows matched the past applicants; the label most likely held past hiring decisions" | |
| K64 | To repeat those decisions, preferences included | F | copied caption: "the tool learned their preference for men" | Shown on one example; prose line 103 gives the general rule |
| K65 | Ten years of past CVs, mostly from men | F | copied: "past CVs", "10 years, mostly men" | |
| K66 | No; the mix matched the real applicants | F | copied: "true of the applicants" | |
| K67 | Most likely past hiring decisions (never made public) | F | copied: "label: hired?", "likely past decisions on whom to hire" | "never made public" is prose only |
| K68 | To prefer men; it marked down "women's chess club captain" | F | copied: "learns to prefer men", "marked down" | |
| K69 | Dropped; reported in 2018 | P | "The company dropped the tool, and the story was reported in 2018." | |
| K70 | No; more past decisions carry the same preference | P | "more past decisions carry the same preference" | |
| K71 | No | P | "copies a pattern in past decisions as readily as any other pattern" | |
| K72 | Impossible value, wrong unit, duplicate row | F | wrong: "impossible age", "feet, not cm", "same as row 1" | Prose adds wrong currency and wrong label |
| K73 | A missing value | P | "A missing value ... causes similar trouble." | The figure counts "missing" among the four wrong rows (see figure issues) |
| K74 | It cannot tell a wrong label from a right one | P | "because it has no way to tell them apart" | |
| K75 | A few among thousands | P | "A few wrong values among thousands of rows do little harm." | |
| K76 | Many of them, or ones that follow a pattern | P | "Many of them, or wrong values that follow a pattern" | |
| K77 | Cleaning the data | P | "part of cleaning the data" | |
| K78 | No | P | "runs without errors and reports a score" | |
| K79 | By looking at the data before a model is chosen | P | "found by looking at the data before a model is chosen" | |
| K80 | Looking at data with counts, summaries and charts before modelling | P | EDA definition, line 129 | |
| K81 | No | P | "There is no fixed checklist" | |
| K82 | Step 1, counting classes | P | "Count the rows of each class. This finds class imbalance." | |
| K83 | Min, max, average, missing count, histogram; finds impossible values, mixed units, shape | P | step 2 | |
| K84 | A bar chart of rows per range of values | P | "a bar chart of how many rows fall in each range of values" | The incomes figure is a histogram but is never called one |
| K85 | Step 3, reading random rows | P (part) | "This finds wrong labels, which no count or chart shows." | The post says a chart cannot show them but never says why (see gaps) |
| K86 | Step 4; a domain expert helps | P | "usually needs someone who knows the domain" | |
| K87 | The algorithm's assumptions about the data, and whether the data fits them | P | step 5 | |
| K88 | `reviews["sentiment"].value_counts()` | P | code block | |
| K89 | positive 9900, negative 100 | P | text block | |
| K90 | `SELECT sentiment, COUNT(*) FROM reviews GROUP BY sentiment` | P | line 156 | |
| K91 | The 9,900 to 100 split, before training | P | "the 9,900 to 100 split would have been seen, and dealt with" | |
| K92 | A spike of zeros and a long right tail | F | incomes caption | |
| K93 | 180 | F | incomes: "180 rows are exactly 0" | |
| K94 | 0 may mean "unknown"; someone who knows how the data was collected | P | "often 0 has been typed where the value was not known"; "Someone who knows how the data was collected can say which." | The figure gives only "unknown entered as 0?" |
| K95 | A few very high values; not a bell curve | F | incomes: "long right tail: not a bell curve"; caption: "a few very high incomes" | What a bell curve is needs the prose |
| K96 | The bell curve, with most values near the average | P | line 167 | |
| K97 | Transform the feature, or choose another algorithm | P | "transformed into a shape closer to the bell curve, or a different algorithm chosen" | |
| K98 | No | P | "Later weeks teach these methods properly." | |
| K99 | Collect more rows of the rare class | P | first bullet | |
| K100 | Oversampling copies rare rows; undersampling leaves out common rows | F | resample: "oversampled: rare rows copied", "undersampled: some left out"; caption: "Dashed squares are copies and dashed triangles are left out." | |
| K101 | A mistake on the rare class counts more | P | "a mistake on the rare class counts more than one on the common class" | |
| K102 | Same class shares in training and test; the test set holds rare rows | P | "so the test set is sure to hold rows of the rare class" | |
| K103 | Per-class results such as rare-class recall, never accuracy alone | P | last bullet | |
| K104 | The test score must reflect real cases | P | "because the test score is meant to say how the model will do on real cases" | The caption says what happens, not why |
| K105 | Collect rows for the missing groups | P | line 186 | |
| K106 | Check the results for each group | P | "check the model's results for each group before use" | |
| K107 | Question what the label records; compare per group | P | line 186 | |
| K108 | Remove it, or fill it in by a stated rule | P | line 186 | |
| K109 (TY1) | Shows nothing (always "genuine" is also 99.8%); look at the matrix and fraud recall; a missed fraud is a false negative | P, third part N | "always giving that class scores exactly that share"; "look at the confusion matrix and the recall for the rare class" | "False negative" is never defined in this post |
| K110 (TY2) | (a) biased sample (b) class imbalance, true to the world (c) wrong values, feet | F | stages: "mix differs from use"; mix caption: "Class imbalance can be true to the world"; wrong: "5.9 / feet, not cm" | |
| K111 (TY4) | The test set shares the gap; score each group | F | pergroup caption (as K50 and K52) | Prose lines 85 and 92 say it outright |
| X1 | Not necessarily; imbalance can be a true picture of the world. The trouble is the few examples and a total-error target | F | mix caption: "Class imbalance can be true to the world" | Answer 2(b): "not a different collection". The title "When the training data is wrong" and the stages figure's "problems" framing could lead a reader to say yes |
| X2 | Labels that copy past decisions; no, more of the same carries the same preference | P | "More data of the same kind does not cure this" | The first part can be reasoned from the copied caption; the second part needs the prose |

## Not answerable or only partly answerable (gaps)

- **K109 (TY1), third part.** The answer is false negative. The post never uses the term outside the hidden Answers. It relies on post 02 ("the four outcomes of a fraud check in the previous post"). Line 31 also says positive/negative here are "only class names", so a reader cannot work out from this post which side of the fraud check counts as positive.
- **K85, the "why".** The post says wrong labels show up in "no count or chart" but never says why. The reason is that a wrong label is still a valid class value, so it counts and plots like a right one.
- **K11.** No sentence says the four problems need different fixes. The reader has to infer it from the per-problem list.
- **K62.** IID is never spelled out as "independent and identically distributed". The post gives only the "same distribution" half and links to week 2.
- **Terms used but not defined in this post:** "feature" (EDA step 2), "distribution" (step 2 and the IID line), "false negative". They may be defined in earlier posts.

## Figures that suggest something wrong

1. **wrong.** Row 5 is flagged "same as row 1" on age 34 and height 172 alone. With no ID column, two different patients could share both values, so the figure turns one example into a rule. The caption also says "four of them wrong", which counts the blank height as a wrong value. The prose keeps that apart: "A missing value ... causes similar trouble."
2. **stages.** Wrong values are joined only to "entering values". But the prose counts "a clearly unhappy review labelled positive" as a wrong value, and that enters at "labelling them", which the figure ties only to past decisions. Also, the caption says the arrows show data flowing "to the training rows", yet the last arrow (training rows to model) is training, not data flow.
3. **copied.** The last arrow points from "model" to "new CV". The first three arrows mean data going into training; this one means the model scoring a new CV. Nothing says so, and read literally the model produces the CV.
4. **accuracy.** "1. split, the same mix in both" shows exactly 1 percent negatives in both parts, as if the "usual" split always gives that. Later the post offers a stratified split as a fix to make sure of exactly this. Minor: the step 2 bar for the 2,500 test rows is drawn the full width of the 10,000-row bar above, and the change of scale is not stated.
5. **mistakes.** Minor. "missed" is not defined on the figure, though "false" is. The reader must work out model B's 60 caught as 100 minus 40. Model C's numbers appear only in the figure.

## Number check (all agree)

- **classcount:** 99 triangles plus 1 square at 100 each gives 9,900 and 100. The square is the 100th position.
- **mistakes:** drawn at 2.3 units per mistake. 100 = 230, 40 = 92, 80 = 184, 30 = 69. Totals 120 and 70 end at x 284 and 169. The dashed line at x 238 = 100. Matches the prose (60 caught, 80 false, so 120 mistakes).
- **accuracy:** 7,500 / 2,500 = 213 / 71 of 284. 75 and 25 negatives are 1 percent each. 2,475 / 2,500 = 281.16 / 2.84 of 284, and 2,475 / 2,500 = 0.99.
- **matrix:** cells add to 2,500. Recall 2,475 / 2,475 = 1 and 0 / 25 = 0, matching prose line 70.
- **mix:** 216 units = 100. Shares 1, 5 and 40 are drawn as 2.16, 10.8 and 86.4.
- **pergroup:** 240 units = 100 percent. 971/1,000 = 97.1, 931/950 = 98.0, 40/50 = 80.0, all drawn to scale. 19 + 10 = 29, and 950 + 50 = 1,000. 50 of 1,000 is the 5 in 100 in mix. 10 of 50 is the "one in five" in the prose.
- **incomes:** 0.5 px per row, checked against both ticks. All 16 bar heights match their values. The first bar is 60 + 180 = 240. Bands are 10 thousand wide, and the peak of 217 is in 30 to 40. The total, 1,450 rows, is stated nowhere, so it conflicts with nothing.
- **resample:** 8:2, then 8:8 with 6 copies, then 2:2 with 6 left out. The test rows are 4:1, the same 1 in 5 mix as training. The test set is a third of the data here, not the quarter the post calls usual. That does no harm in a toy.
- **Prose:** TY1 499/500 = 99.8 percent. The 9,900 + 100 count matches the code output and the SQL.
