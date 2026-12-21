# Proofread: DNN week 4 (2026-12-21)

Files read in full (prose, figure code, captions, aria-labels, demo code and text, every Answers aside):

- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients.md`
- `.../week-04/02-from-regression-to-classification.md`
- `.../week-04/03-the-sigmoid-and-logistic-regression.md`
- `.../week-04/04-binary-cross-entropy.md`
- `.../week-04/05-stochastic-gradient-descent-by-hand.md`
- `.../week-04/06-judging-a-classifier.md`
- `.../week-04/index.md`

Also read: the brief, the ln skill (Who the posts are for, Questions asked in the lecture,
Step 3), the plain-writing skill, the site and content CLAUDE.md files, the week 4 topic
map, and the three-patient problem in week 3's `materials.md`.

What was rechecked: every number in the prose, tables, figures (including plotted
coordinates against their axes), demos and answers. All of them agree: the three-patient
step, its cost (0.1394 to 209.2, then about 6 million, safe rate below about 0.000235) and
the scaled-feature answer; the seven- and eight-student least squares lines; the
sigmoid values, symmetry and slope; the BCE table, the ladder, the MSE-against-BCE slope
table, the bowl curves (minimum 2.13 at 0.174; 0.877, 0.181, 0.365); the SGD steps, the
cost after every update for five epochs, the epoch 1, 5, 11, 50 and 200 weights, the batch
comparison and every Test yourself answer; the ten-point metrics at thresholds 0.3, 0.4,
0.5 and 0.7, the harmonic-mean figure and the 1,000-patient answer. Every internal link
resolves, and every `#anchor` and `#fig-` target exists. No em or en dashes; every post
title has `[Draft] `; front matter has only the four allowed fields. Every kept question
and heading in the topic map is present in its post.

## 01-one-gradient-descent-step-on-three-patients.md

No findings.

## 02-from-regression-to-classification.md

- Line 43, "A second cut, at 2 and 3 in the figure (any two values would do), gives three ranges": the lower panel does not add a second cut to the 2.5 cut. It uses two new cuts, at 2 and 3, and "a second cut, at 2 and 3" reads as one cut in two places. Fix: "Two cuts, at 2 and 3 in the figure (any two values would do), give three ranges". **certain**

## 03-the-sigmoid-and-logistic-regression.md

- Line 276, "The class uses the rule that comes below: class 1 when $\hat{y} \ge 0.5$.": "The class" means the class column of the table, but it reads as the lecture class (and a lecture mention is not allowed in a post). Fix: "The class column uses the rule given further down: class 1 when $\hat{y} \ge 0.5$." **certain**
- Line 22, link text "[Matrices and row operations]": the linked post's title is "Writing a system as a matrix, and the three row operations". Fix: use that title, or "[the transpose](...)" since the link goes to the transpose section. **check** (it is a shortening, not a wrong post)
- Line 22, link text "[Inner products]": the linked post's title is "The dot product and inner products". Fix: "[The dot product and inner products]". **check** (same reason)

## 04-binary-cross-entropy.md

- Line 77, "The loss rises without limit, but it does not rise exponentially.": this corrects the deck's word "exponentially", which the post never quotes, so the reader meets a denial of a claim nobody made. Fix: drop the sentence, or say what is meant: "It rises like $-\log$, slowly at first and then without limit; it does not grow exponentially, as some sources say." **check** (a style call close to a gap)
- Line 138, "The two curves of $\hat{y}$ above are not what needs to be a bowl, and they are never added for one example, since the label switches one of them off.": this answers the lecture's "two curves add up to a bowl" without the post ever stating that idea, and the two curves are only drawn in the linked week 1 figure, not "above" in this post. Fix: "One might think the two curves of line 77 add up to a bowl. They are never added for one example, since the label switches one of them off; what needs to be a bowl is the cost $J$ as a function of the weights." **check**
- Lines 100, 160, 232, 281: the transpose is written `w^\top`, while post 03 (and post 01's `X^T`) write `w^T`. The two render differently (a T against a raised perpendicular sign) for the same operation within one week. Fix: use one form across the week (post 03 explains `T`, so `w^T`). **check** (notation consistency across posts, not within one)
- Lines 262 to 270 and 271 to 281 (Answers 3 and 5): a display formula sits between list items without indentation inside the aside, so the list ends after "3." and "5.", "Averaged over $N$ examples, it gives $J$." falls outside answer 3, and "4." and "6." start new lists. The numbers still show right, but the follow-on line is no longer part of its answer. Fix: indent the `$$` block and the line after it under the item (three spaces after `> `), as in the What to remember list at line 238. **check** (depends on how the renderer treats it; look at it on the page)

## 05-stochastic-gradient-descent-by-hand.md

- Line 41, "if the starting weights happen to be well chosen, SGD may get near the minimum in fewer iterations than batch": SGD usually needs more updates (iterations) than batch, not fewer; what it can need fewer of is passes over the data, because each pass makes many updates (the post's own run: SGD reaches 0.122 in 50 epochs where batch reaches 0.314). Fix: "SGD often gets near the minimum in fewer passes over the data than batch, because it makes many updates per pass." **check** (the deck may say "iterations"; the claim as written is doubtful)
- Line 57, "the size does not have to be a multiple of 4, and any size works": "a multiple of 4" corrects something said in the lecture that the post never states, so it reads as coming from nowhere. Fix: "the size does not have to fit any rule, and any size works", or drop the clause. **check**

## 06-judging-a-classifier.md

- Line 306, "as the breast cancer notebook does": the notebook has not been named before in the post or the week, so the reader does not know which notebook is meant. Fix: "as week 5's breast cancer notebook does". **certain**

## index.md

- Lines 31, 32, 34, 35, "(class called them the same thing)", "(class wrote ...)", "(class said a multiple of 4, ...)", "(class first said one)", "(class said it is never ...)": the article is missing each time. Fix: "(the class called them the same thing)" and so on. **check** (may be intended as terse note style)

## Count

| File | Findings |
| --- | --- |
| 01 | 0 |
| 02 | 1 |
| 03 | 3 |
| 04 | 4 |
| 05 | 2 |
| 06 | 1 |
| index | 1 |
| Total | 12 (3 certain, 9 check) |

## Could not decide

- Post 04 Answers 3 and 5: whether the unindented `$$` blocks inside the list really break it on the built page. Worth a look at phone width.
- Post 05 line 41: whether the source says "iterations" or "epochs"; the fix depends on that.
- The two shortened link texts in post 03, line 22: they point to the right posts, but the text names them differently from their titles.
