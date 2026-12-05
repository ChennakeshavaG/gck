# Trim audit: week 1 posts 01 to 05 (2026-12-05)

I audited five posts (week 1, posts 01 to 05) and edited nothing.

**How I counted.** Body prose is everything before "What to remember", with tables, asides and formulas included. Captions and code are left out. A formula counts as one word, so my totals come out a little under the checks files (post 01: 2,224 against their 2,250). Sentences that are only a link ("[X] goes through ...") are classed P. In each post, K is every word not classed R, P, F or X, so it includes the T sentences; the T figure is the words that tightening would save.

---

## Post 01, What machine learning is

- **Body:** about 2,224 words. K 1,931 (T saving 117), R 140, P 109, F 12, X 32.
- **Realistic saving (R + P + F + T):** about 378 words, 17 percent of the body.
- **Examples:**
  - R: "Ordinary programming and machine learning arrange the same three things (data, a program and output) in two ways." Figure inout draws both rows with exactly those boxes.
  - R: "A label whose values are categories, such as pass and fail, is a **class label**." The post already defined class labels in "What goes in" ("categories ... which are called class labels").
  - R/T: "The driving system is scored on the distance it drives before an error but learns from a person's steering." Table row 4 says the same. Keep only the reason ("P describes what is wanted ... E is the data that could be recorded"), reworded to stand alone. Saves about 12 words.
  - P: "If nobody writes the rule, the work moves elsewhere."; "Week 2 adds more names for rows and columns."; "Week 2 explains it properly."; "Four more problems, stated the same way:".
  - X: the hash map against sorted tree analogy (32 words). The route search, given as AI that learns nothing, is also the writers' addition (the lecture treated shortest path as ML or planning). It is tied into figure fields and Test yourself 5, so it is not a free cut.
- **At risk if cut carelessly:**
  - Sentence 13 is the only place the Maths rule appears, and Test yourself 2 needs it.
  - S6's marks (85, 30, 80) appear only in prose. They show that S6 also rules out the Maths rule.
  - "Step 5 starts from one more line, a call to a library" was a blind-test fix; figure work no longer marks code at step 5.
  - The "who cancels / sales report" sentence is R only if the caption names the two systems. The figure labels are terse.
  - "As a number that can be computed" (P) and the IID reason clause appear nowhere else. The IID clause was a blind-test fix.
  - Class label and annotations are each defined twice. Cut one copy of each, not both.

## Post 02, Where machine learning is used

- **Body:** about 3,152 words. K 2,727 (T saving 201), R 179, P 86, F 50, X 110.
- **Realistic saving:** about 516 words, 16 percent.
- **Examples:**
  - R: "A spam filter can be written as rules by a person, or learned ...", "Both are built with the same cycle of work." and "Built by hand, the second step means writing rules." (37 words). Figure spamtwo and its caption show the cycle and the two step-2 boxes.
  - R: "Card fraud detection looks for payments that do not fit a customer's usual pattern." The coffee caption and the anomaly detection definition right after it say the same.
  - R: "The special cases are still there, in the labelled mail and in the numbers training produced from it." The comparison table row "Where the logic is kept" says the same.
  - T: the spam-signs sentence quotes "urgent", "immediately", "free", "credit card", "4U", "amazing", which the Java SIGNS array lists again. Keep the kinds of sign only the prose has (distress or fear, a mismatched link, fear of missing out). Saves about 15 words.
  - F: the dynamic pricing definition and the list of sites that use recommendations could go into the uses table's cells (about 50 words out of the prose).
  - X: the deployment pipeline analogy (34), the monitoring "2 a.m." analogy (39), and the diapers provenance caveat (37). The sign-in lane of figure checkflow is also beyond the lecture, but it is in the figure, not the prose. The self-driving aside (141 words) comes from the lecture, but the topic map marks it optional, so the owner could drop it whole.
- **At risk:**
  - The route search "learns nothing from data" is not in the caption.
  - "Positive ... does not mean good" is a negation that must stay in words.
  - The trade-off rule where frauds and genuine payments overlap is in prose only (blind-test X1).
  - The radar rate is in prose only, and both rates must come before the perday prompt.
  - Four blind-test fixes: card fraud's task, data and score; "no fixed set of columns"; fraud as a category found by anomaly detection; why values cannot be learned.

## Post 03, When the training data is wrong

- **Body:** about 2,157 words. K 1,871 (T saving 127), R 97, P 42, F 0, X 147.
- **Realistic saving:** about 266 words, 12 percent. This post is already fairly tight. What remains is mostly definitions, reasons and the real cases.
- **Examples:**
  - R: "The tool learned from ten years of the company's CVs, most of them from men. That was true of the people who had applied, so the rows were not a biased sample..." (35 words). Figure copied ("10 years, mostly men", "true of the applicants") and its caption ("The rows matched the past applicants") carry it.
  - R: "For the negative class it is 0/25 = 0, and for the positive class 2,475/2,475 = 1." The matrix figure has a recall column showing 0 and 1.
  - R: "Resampling and weighting change only the training." The resample caption says it.
  - T: the wrong-values definition lists an age of 250, feet in a centimetre column, and a duplicated row, and figure wrong shows all three. Keep the wrong currency and the mislabelled review. Saves about 15 words.
  - X: the alert that never fires (29), the sign-up form that rejects apostrophes (31), the Google and NIST details beyond the core facts (the 2018 fix, algorithms developed in Asia, the even-handed algorithms being the accurate ones, "improved since": 62 in all), the SQL equivalent (13), and "dropped the tool, reported in 2018" (12).
- **At risk:**
  - The false positive and false negative definitions repeat post 02's, but in this post they are the only carrier, and Test yourself 1 needs them.
  - The "rows matched, so not a biased sample" contrast must survive in the caption, or labels that copy past decisions blur into biased samples.
  - "Always positive" making 100 mistakes is needed before the model B prompt.
  - Three blind-test fixes: EDA step 3's reason, the IID expansion, and the reason test rows keep the real mix (Test yourself 3).

## Post 04, Three kinds of learning

- **Body:** about 1,202 words. K 987 (T saving 61), R 119, P 65, F 0, X 31.
- **Realistic saving:** about 245 words, 20 percent. That is the highest share, but the post is already short.
- **Examples:**
  - R: "When a shape goes on the right mat her teacher says 'good job', and when it goes on the wrong one the teacher tells her it is wrong." The table's Reward and Penalty rows say the same.
  - R: "A teacher who moved each misplaced shape to its right mat would be giving the answer, the supervised kind of feedback." Feedback panel 1 and its caption show it.
  - R: "The rat's reward comes at once; a checkers win can come many moves after..." The delayed figure and its caption show it. Also R: "Nobody explains the rule, and after many tries the rat runs whenever the light is green." The rat caption says it.
  - P: "A heap of buttons shows the same difference.", "A lab rat shows the parts.", "Six terms describe a problem of this kind:", and three link-only sentences (43 words). The links could sit on words in sentences that stay.
  - X: the testing analogy (an assertion against a score), 31 words.
- **At risk:**
  - "+1 for sugar water" and the delayed-feedback reason were blind-test fixes.
  - The general rule that a score never names the right action (sentence 63) must stay in words beside the one drawn case.

## Post 05, Supervised learning

- **Body:** about 2,924 words. K 2,571 (T saving 202), R 222, P 15, F 38, X 78.
- **Realistic saving:** about 477 words, 16 percent.
- **Examples:**
  - R: "The terms are those of What machine learning is: a row is a sample..." and "The model is what training produces..." (46 words). Sentence 4 and the job-table paragraph define label and features again, and "target" survives in "label and target cover both kinds".
  - R: "At the far left every tumour is called malignant, so the six benign ones are wrong; at the far right the five malignant ones are." Figure mistakes labels "all malignant" and "all benign" at 6 and 5.
  - R: "Every supervised model is built and then used, and the step that turns raw data into features is the same both times." The workflow figure and its caption (dashed "the same") show it. Also R: "With two classes ... with six, it names each image." The fruit table's two label columns show it.
  - T: "...the loop keeps 12 because only a strictly better threshold replaces the best so far." The code comment and the mistakes caption both say this. Saves about 20 words.
  - F: the car column glossary (38 words) could move into figure question as units ("km/l", "taxi?").
  - X: the access control analogy (36), the producer sending grams analogy (25), and the sea ice "15 percent" measure (17, not in the lecture).
- **At risk:**
  - "Other rules fit all five rows too, some without CGPA" is in prose only.
  - "Any one of the three can be dropped without loss" (blind-test X9), and the condition for keeping only BMI.
  - The exact three ranges (12 to 16, 18 to 21, 23 to 27 mm) are only in prose, since the axis cannot give them, and the demo and Test yourself 3 use them.
  - "15.5 mm among them".
  - The false positive and false negative naming for tumours.
  - "It still returns answers, and they are wrong" (X11).

---

## What to remember and Test yourself

- **What to remember:** every bullet in all five posts repeats the body, as a summary should. All five could keep their bullets and lose about 30 percent of the words, about 200 in all:
  - Post 01's first bullet is word for word the answer to its Test yourself 6.
  - Post 03's class-imbalance bullet (51 words) restates the worked numbers.
  - Post 04's first bullet runs to 40 words.
  - Post 02's second bullet and post 05's fourth bullet are the longest; post 02 can also drop "a rate times the number of checks gives the mistakes a day".
- **Test yourself:**
  - No two questions in one post test exactly the same point.
  - Post 04: Q1(c) and Q5 overlap. Both ask why checkers is reinforcement learning, and the answers say nearly the same thing.
  - Post 05: Q4 and Q5 both test "the same feature extraction in training and use", though Q5 is the draw-it question the skill asks for.
  - Several questions re-test an earlier post (02 Q5 on T, P and E; 05 Q6 on unsupervised learning). That looks intended.

## Summary

- **Total:** about 1,880 words of 11,660 in the five bodies, 16 percent, can go without losing a knowledge point. Cutting the X material as well brings it to about 2,280 (20 percent).
- **Where it comes from:**
  - R gives 757 words (40 percent): mostly sentences that restate a caption or a figure label, or a definition given twice in one post.
  - T gives 708 (38 percent).
  - P gives 317 (17 percent): about half is link-only sentences, which could become links on existing words.
  - F gives 100 (5 percent). The figures already carry nearly all the worked examples, so little is left to move.
- **Most room:**
  - By words: posts 02 (516) and 05 (477).
  - By share: posts 04 (20 percent) and 01 (17 percent).
  - Post 03 is the tightest (12 percent), but it has the most X (147 words of real-case detail and two analogies).
- **Against the aim:** if prose is now about 77 percent of the old length, these cuts plus the What to remember trims bring it to about 64 to 65 percent. That is near the two-thirds aim, not well below it. Going further would mean cutting X or knowledge points.
- **A choice outside these numbers:** about 250 to 350 words across the five posts restate another post of the same week. Examples are the model and learning algorithm recaps in 03, 04 and 05; false positive and false negative in 02, 03 and 05; the normal distribution in 01 and 03; "the person picks the label column" in 01, 04 and 05; and the three kinds previewed in 01. In each post they are the only carrier, so by the brief's rule they are K. Cutting them would make each post lean on its links, which is the owner's decision.
