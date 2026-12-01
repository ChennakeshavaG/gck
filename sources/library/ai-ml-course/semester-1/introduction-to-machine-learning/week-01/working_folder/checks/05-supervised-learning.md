# Checker report, not yet acted on

Checker report: week 1 post 05, Supervised learning
File: /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning.md

The post is accurate and close to the sources. Every number, the Java loop, the demo and the four figures check out. The findings below are about links, overlap, one notation clash and how far the post runs past the lecture. Most serious first.

How I tested the demo: I used the dev server that was already running on port 4322 (I started nothing) and opened the post in a mobile view: 375 px wide, touch on, pixel ratio 2. The canvas was 333 px wide. I fired touch events on it from a script.

## A. Facts

All checks pass:
- **BMI:** 70 / 1.75² = 22.857, so ≈ 22.9 is right.
- **CGPA rule:** right for all 5 rows. The cut-off gap 8.3 to 8.4 is right.
- **Aptitude rule (line 87):** right for all 5 rows, with the reasons as given. The new student (9.0, Good, Average) does split the two rules.
- **Prices and heights:** off by 10,000 and by 1,50,000 are right. Inches = cm / 2.54 is right.
- **Tumour sizes:** in order they run B B B B M B M B M M M, the same as slides 31 and 32. The 15.5 mm cut-off calls 18 and 23 malignant.
- **Sea ice:** "7 or 8 million down to under 4 million, 1979 to 2012" matches slide 37 (about 3.6 in 2012).
- **Java loop:** compiles. It returns 12.0 with 2 mistakes, because only a strictly better cut-off replaces the best so far. The double counter is safe because 0.5 is exact in binary.
- **Demo counts** (I tabulated every T from 0 to 40 in 0.5 steps): 3 at the start (10 mm), 6 at the far left, 5 at the far right, never below 2. The count is 2 on 12 to 15.5, 18 to 20.5 and 23 to 26.5. The kind of mistake is right at 14, 19 and 25, and the Test yourself answer for 25 mm is right. **The count drops to 2 at 12.0 mm, not 14.** The post says 12 (line 172), which is correct. If the writer's report says "drops to 2 at 14 mm", the report has the slip, not the post.
- **Figure `cutoff`:** at 8 px per mm, all eleven dots sit at the right sizes, and the rings are on 18 and 23.
- **Figure `twofeatures`:** at 7 px per mm and 2.6 px per year, the ages are benign 30, 45, 25, 50, 28, 35 and malignant 70, 60, 50, 66, 45. The drawn line is age + 2 × size = 95. It separates every point (benign at most 81, malignant at least 102). The 16 mm patient is 70 and the 18 mm patient is 28, as the prose says.
- **Figure `fit`:** the dashed line is the least-squares line of the 13 points (slope 0.334, drawn 0.3375). The curve stays within about 4 px of every point.
- **Figure `workflow`:** matches slide 36. Renaming the slide's "Testing" row to "Predicting" is a correct fix.

Minor problems:
1. **Lines 378 and 472** say "with two features it is a line, with three a flat sheet" as if always true. Line 384 then says boundaries can curve. Fix: "a straight boundary is a point, a line, a flat sheet".
2. **Line 121** says the aim is "the right y, as often as possible ... Everything else in the set-up is the same". For regression the aim is "as close as possible", which slide 37 says and line 462 says too. Fix: add "or, for a number, as close as possible".
3. **Line 37 against line 59:** the Brand value is "Honda City ZX", which is a model, but the classes are given as "Honda or Volkswagen". Fix: say the column holds brand and model, or use Honda and Volkswagen in the brand example.
4. **Line 447:** sea ice extent is the sea area with at least 15 percent ice cover, not the area covered by ice. Fix: "the area of sea with ice on it (by the usual measure, at least 15 percent cover)", or leave it if the owner prefers the simpler version.
5. **Line 396:** a forest "votes" only for classes. For a number its trees average. Fix: "many trees that vote, or average for a number".

## B. Missing, and beyond the lecture

Nothing important from the transcript range or slides 29 to 32 and 34 to 37 is missing. Q17 and the instructor's two questions (redundant features, which features to extract) are answered. The correction that the price is a label but not a class label is in. So are the correction that regression is the usual name for what was called "prediction", and the point that category cannot be both a feature and the label.

One gap is worth fixing:
- **The meaning of x₁ changes between posts.** Line 115 uses x_i for the i-th sample (slide 31). In the same lecture the slide 36 notes number the features x1 to x7, and week 2 post 05 uses x₁, x₂ as features. The reader will meet x₁ meaning both. Fix: one sentence at line 437 noting that subscripts on x name samples here and features elsewhere.

Material the lecture did not teach and the topic map does not list under "Beyond the lecture" (the map lists only y = f(x), the term feature extraction, and the rule read off five rows). compare-with-draft §3 marks several of these as draft content that went past this lecturer.

| Line | Item | My view |
| --- | --- | --- |
| 131 to 162 | Java `train` loop, and "parameter" | Keep. It is the plainest way for a Java reader to see "training finds T". It does not name an objective function. Add it to the map. |
| 359 to 365 | "Why two mistakes is the least" | Keep the first two paragraphs: they answer why size alone fails. The third is fine once its link is fixed (F1). |
| 431 | Binary and multi-class classification | Two names for what the lecture showed (2 categories against 6), and Test yourself uses them. Keep, but it is the owner's call because §3 says "not in B at all". |
| 458 | Extrapolation (two fits disagree past the data) | Keep. The lecturer drew the axis out to 2025, and the slide shows the two diverging fits. |
| 460 | Closest fit is not always best (overfitting again) | Cut to one clause. It repeats line 384 and week 2 post 05. |
| 462 | A regressor is judged by how far off it is | Keep. It is one plain sentence, matches post 01's rainfall answer, and names no error measure. |
| 401 | Logistic regression's misleading name | Keep. It fixes the lecture calling the whole list "classification algorithms". |
| 390 to 397 | One-line description of each method | Fine. It is short and says it only places each name. |
| 79 | Repeated features counted twice by some algorithms | Fine. One sentence. |

Overall pace: most of what is added explains the lecture's own examples more deeply. Only line 460 and the second rule at lines 87 to 89 (see F2) feel like extra length.

## C. Order of terms

Clean. Two small early uses only: "model" and "label column" appear in line 7, four lines before the reminder at line 11. "Benign or malignant" is used as an example at line 49 and explained at line 93.

## D. The reader

1. **Line 456:** "its slope and its height" is vague. Fix: "its slope and its intercept, where it crosses the vertical axis".
2. **"Cut-off" and "threshold" swap after line 123**, which defines one through the other. Fix: use "threshold" for the value from line 123 on (the Java comments and lines 162 and 361 still say cut-off).
3. **Line 441:** the schema analogy ("puts the values in the wrong fields") does not fit the units example. Fix: "like a producer that starts sending a field in grams while readers still assume kilograms: nothing fails, the numbers are just wrong".
4. **Line 425 against line 437:** the fruit table shows 4 of the 6 features, but line 437 says "the six features as x". Fix: add height and tail-shape columns, or say "some of the columns".

Nothing talks down about software. The access-control analogy is one the guide lists as working.

## E. Site rules

Clean:
- Front matter has three of the allowed fields.
- No character drawings and no `text` blocks.
- Figures use tokens only. No inline formula is tall.
- Every link uses a file name from the week lists.
- No names, and no mention of the lecture or slides.
- "This subject" and "later subjects of the course" are used the same way as in the approved post 01.

The demo uses hex colours and px monospace fonts. Atelier 04-blocks allows this ("demos choose their colours for a dark canvas"), and every Canvas Lab demo does the same.

Demo by touch:
- A touch within about 30 canvas units of the line blocks page scrolling and drags T.
- A touch anywhere else is not blocked, so the page scrolls.
- The fake mouse events a phone sends after a tap are ignored for 800 ms.
- The arrow keys work.
- There is no sideways scroll at 375.
- Light and dark were both checked. The canvas stays dark by design.

Cosmetic issues:
- **`cutoff` figure:** the 16 mm dot (cx 148, r 4.5) overlaps the cut-off line at x 144, so at phone width it looks as if it sits on the line. Fix: r 3.5, or a thinner line.
- **Demo:** the threshold line runs through the axis numbers and the "tumour size (mm)" label. Fix: end the line at the axis, or move the label.

## F. Overlap

1. **Line 365 links to the wrong post.** It sends "why each kind of mistake has to be counted on its own" to post 03. That idea, with the names false positive and false negative and the point that a system "can be set to flag more cases or fewer" (which is exactly what moving T does), is in post 02, "How many mistakes are acceptable". Fix: link post 02 and name the two kinds there ("benign called malignant is a false positive, a missed cancer a false negative").
2. **Lines 83 to 89 re-explain post 01.** Line 65 links back to post 01 for "few rows fit many rules". Lines 87 to 89 then make post 01's argument again on the job table: an alternative rule that fits every row and disagrees on a new one, ending with "A rule read off five rows describes those five rows". Post 01 makes the same move with "Maths above 50". Fix: keep the CGPA-specific points (the cut-off could be anywhere from 8.3 to 8.4; the other three features are weak here but not redundant). Shorten the aptitude-rule paragraphs to one sentence with a link to post 01.
3. **No other overlap.** Week 2 posts 05, 06 and 07 are written, not placeholders. Each link from this post points at a section that exists (parameters, decision-boundary equations, overfitting, checking on held-back data, two genes that move together), and those posts link back here rather than repeat.

## What I was unsure of

- I tested touch with script-fired touch events in Chromium mobile view, not on a real phone. iOS Safari was not tested.
- "Drops to 2 at 14 mm" is not in the post. I could not see the writer's report to check whether it says that.
- Whether binary and multi-class, and the "why two mistakes" section, count as draft content the owner wanted kept out. compare-with-draft §3 lists them, but the map's "Left for later weeks" list does not.
- Whether "this subject" and "later subjects of the course" count as course talk. I treated them as allowed because the approved post 01 uses them.
- The precise sea ice definition (point A4). I am fairly sure of the 15 percent measure, but it may be more precision than the owner wants.

