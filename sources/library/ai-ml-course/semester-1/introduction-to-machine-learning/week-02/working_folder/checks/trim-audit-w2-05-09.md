# Trim audit: week 2 posts 05 to 09 (2026-12-05)

## Trim audit: week 2, posts 05 to 09

I only read files and edited nothing. Each post folder is under `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/`.

**How I counted.** Body prose means everything before "What to remember", including tables, lists and asides. It leaves out figure captions, code, canvas code and display maths. I measured word totals with a script and estimated the class splits sentence by sentence, so treat them as accurate to about 10 percent.
- T counts only the words that would go.
- K is everything kept, including what stays of T sentences.
- X is listed separately and is not part of the realistic saving.
- I counted an R sentence as repeated only when its knowledge point has another carrier in the current post.
- I checked X against the lecture in `working_folder/transcript.md` and `slides.md`.

---

### 05 Instance-based and model-based learning

- Body prose about 1,680 words. Captions 365, What to remember 171, Test yourself 401.
- K about 1,280, R 160, P 27, F 30, T 115 saved, X 72.
- **Realistic saving: about 330 words, 20 percent.** This post has the most room for its size.
- Examples:
  1. "In code, training only stores the samples, and all the work happens in `predict`" (R). The comments in the Java block say the same. A two-word lead-in would do.
  2. The opening "An instance-based method keeps every training sample and works only when..." and the matching model-based sentence (R, 33 words). The definition is said three times: here, in the `ways` caption, and in the first sentence of each section. One telling can go.
  3. "The demo's line accepts mistakes: 3 of the 22 samples are on its wrong side and 19 on the right one" (R). The `disagree` caption already says the three filled samples are on the wrong side.
  4. "The triangles are A (2, 7), B (3, 5) and D (5, 6), the squares are C (6, 2)..." (F, about 30 words). The coordinates could become labels on figure `neighbours`.
  5. "How a method places its boundary ... comes with each method in later weeks" (P). It also repeats "How each method finds its boundary comes in later weeks" two sections earlier.
- X:
  - the database "query over the stored rows" analogy (30 words);
  - "as lazy evaluation does in a program";
  - the unit-test analogy for overfitting (36 words).
  - Larger and beyond the lecture: the "When the classes are mixed" section (about 150 words), because the lecturer put that question off to later weeks.
  - "k-NN is still machine learning" corrects the lecturer, who said nothing in k-NN counts as machine learning.
- What to remember: every bullet repeats the body. It could drop the list of model families and the formula, and save about 60 words.
- Test yourself: Q1 (a vote of two squares and a triangle) is covered by Q2, which also asks for the vote.
- At risk:
  - Test yourself 2 needs the A to F coordinates. If the sentence that lists them goes, they must appear on the figure.
  - "Training is only storing them" and "no training step that turns the samples into something smaller" carry K11 and K27 between them. Cut one, not both.
  - Of the three tellings of the definitions, keep one.

### 06 Judging a model, and the workflow

- Body prose about 2,480 words, including four tables. Captions 402, What to remember 119, Test yourself 425.
- K about 1,890, R 150, P 72, F 12, T 196 saved, X 158.
- **Realistic saving: about 430 words, 17 percent.** This is the most words of any post.
- Examples:
  1. "When the results are good enough, the model leaves the loop and is put to use" (R). The `workflow` figure ("good enough" leading to "then: use the model") and its caption say this.
  2. "Training finds the parameters, and the hyperparameters are fixed before it starts" (R). Hyperparameters are already defined in the step 5 and 6 paragraph, and search is described a third time in the thread-pool paragraph.
  3. The test set bullet, "held back until every choice has been made, then scores the chosen model once" (R). The `split` caption says it almost word for word.
  4. "Nearest neighbours, which answers by a vote of the stored rows closest to a new one, is in [...]; the other methods come in later weeks..." (P). Keep the link only.
  5. The opening "Judging is also step 7 of the machine learning workflow, which runs from..." (T, about 20 words). It was a blind-test fix, so keep the short form "Judging is step 7 of the workflow".
- X:
  - three software analogies: debugging (16 words), thread pool (34), test suite (32);
  - the access-token example (20);
  - the precision and false-positive definition (33; the lecture only named precision as an alternative);
  - the detail that the wolves researchers chose the photos on purpose (23).
  - The whole wolves case and the loan or sign-in examples are writer-added, but they carry the two reasons and Test yourself 6.
- What to remember is already tight.
- Test yourself: Q1 and Q2 both test the majority-class baseline.
- At risk:
  - "Test set" is first defined in brackets inside the wolves paragraph. Trimming that leaves the term undefined until the split section.
  - The step-7 sentence and the reason a forest "cannot be followed by hand" were both blind-test fixes.
  - The conditions for going back to step 3 or step 5 are only in prose, and Test yourself 5 needs them.

### 07 Data, and what IID means

- Body prose about 2,870 words, of which about 440 are tables. Captions 424, What to remember 163, Test yourself 443.
- K about 2,450, R 95, P 69, F 0, T 195 saved, X 63.
- **Realistic saving: about 360 words, 12 to 13 percent. This post is the tightest.** Most of its length is tables, conditions and negations that only words can carry.
- Examples:
  1. "For two sixes that is 1/6 × 1/6 = 1/36, the one filled cell" (R). The `iid-dice` caption and label "both 6: 1 in 36" carry it.
  2. "Patient 2 is wrongly flagged, and so is every benign tumour between 13 and 15 mm on A's scanner" (R). The `iid-shift` caption and its "benign: flagged" range say this.
  3. In the last paragraph of the section on rows from another place or time: "new patients in the test set if..., a later period if..., another hospital's data if..." (R, about 30 words). It restates the fix from each of the three subsections.
  4. The second paragraph of the opening states the triad "finds only the rule its data shows, expects a certain form, assumes things" three times (T, about 30 words).
  5. "A column is also described by the kind of value it holds..." (P). It is a preview of post 08.
- X:
  - the staging-database query-plan analogy (29 words);
  - multicollinearity and "smaller and faster" (28);
  - the body mass index aside.
  - Larger and beyond the lecture: about 1,100 words are writer-added. That covers the dice and independence, the formal notation, "Why a test score needs IID data" and "Data that is not IID".
  - The lecturer applied "independent" to features, which is wrong. These sections give the correct, row-based meaning, so cutting them is a content decision, not a trim.
- What to remember: the last two bullets repeat the kinds and names tables. Shortening them would save about 50 words.
- Test yourself: Q2 and Q5 both test splitting by patient (Q5 is the draw-it question).
- At risk:
  - "IID describes the rows" and the IID-against-correlation paragraph correct the lecture, and only words carry them.
  - Two blind-test additions: combined splits with no data from the place of use, and "a dated table is not a time series".
  - "Feature" as a column name is only in the first sentence of "More names for rows and columns"; the column table does not list it.

### 08 Types of attribute

- Body prose about 2,010 words. Captions 506, What to remember 141, Test yourself 473.
- K about 1,520, R 175, P 46, F 0, T 117 saved, X 157.
- **Realistic saving: about 340 words, 17 percent.** Most of it is R, where prose repeats a caption.
- Examples:
  1. "A categorical attribute is always discrete, ... which is why the tree splits only those" (R, 31 words). The `types` caption says the same.
  2. "Many learning algorithms take only numbers and do arithmetic on them, so each type needs its own preparation..." (R). The opening says it already.
  3. "Whether multiple accounts is symmetric depends on the customers, because rarity is the usual sign..." (R). The `twobanks` caption says it.
  4. "The two ways of dividing quantitative attributes are independent of each other" (R). Figure `grid` and its caption ("Every combination of the two ways occurs") carry it.
  5. The Java enum paragraphs and code (X, about 80 words of prose).
- X:
  - the Java enum;
  - the database designer storing zip codes as text (19 words);
  - `double` and `boolean`;
  - the label type deciding classification or regression (48 words, tested in Q5).
  - Larger and beyond the lecture: simple matching and Jaccard (about 200 words), the mode, median and mean levels, the Euclidean codes section, and the zip-code opening.
- What to remember works as a glossary and could lose about 25 words.
- Test yourself: Q2 (the average of city codes) repeats the zip-code item in Q1.
- At risk:
  - Two corrections of the lecture appear once each: "order and symmetry are separate" (the lecturer agreed asymmetric binary "is based on ordinal") and "discrete needs no largest value" (the lecturer said "finite set").
  - The "always discrete" and "binary is like nominal" points live only in the `types` caption if the prose goes, so keep the caption.
  - If the Java stays, keep the `ordinal()` explanation, which was a blind-test fix.

### 09 What real data looks like

- Body prose about 2,730 words. Captions 426, What to remember 166, Test yourself 378.
- K about 2,260, R 159, P 26, F 50, T 161 saved, X 75.
- **Realistic saving: about 400 words, 14 to 15 percent.**
- The carrier column of `checks/09-knowledge-points.md` is out of date. Every row I checked that it marks "none" is now carried in the post, for example n²/2, the weights example, the variance argument, CT and 512 by 512.
- Examples:
  1. The opening's list of five other forms, "lists of purchases, text, networks..." (R, about 30 words). It previews the last section.
  2. "Here a 1 means the gene is far more active in the tumour than in healthy tissue" (R). The `binarise` caption says it.
  3. "At 32 by 32 pixels the tumour is clear, at 8 by 8 ... at 4 by 4 it is gone" (F, about 30 words). A static three-panel figure could carry it. Today these words are what a reader without scripts gets.
  4. "Text is turned into a table by counting words" (R). The caption and the arrow label "count each word" carry it.
  5. "One row per patient and one column per gene then gives the table of 200 patients by 20,000 genes" (R). Panel 3 of `dna` and figure `wide` show it.
- X:
  - the Java map analogy for sparse storage;
  - the two-test suite analogy;
  - the database "pivot";
  - latitude and longitude as interval attributes.
  - Larger and beyond the lecture: the 2^6 chance-match calculation, the variance derivation and the RNA-sequencing pipeline detail.
- What to remember: the long bullet that lists what each kind of data becomes could lose about 40 words.
- Test yourself: Q4 and Q6 both test small n, large p fitting (Q6 is the draw-it question).
- At risk:
  - Four lecture corrections each sit in one place:
    - "Sparse is a count", against the lecturer's "relevance is low", in the aside;
    - the curse of dimensionality is separate from small n, large p;
    - "imbalanced" means unequal classes;
    - heart rate is a time series, where the lecturer called it sequence data.
  - "Removing gene 6 would not help."
  - "A level of 1 means as usual" is said twice. Cut only one.
  - "Transaction" is defined twice. Cut only one.

---

### Summary

| Post | Body prose | Realistic saving | Share |
| --- | --- | --- | --- |
| 05 | 1,680 | 330 | 20% |
| 06 | 2,480 | 430 | 17% |
| 07 | 2,870 | 360 | 12 to 13% |
| 08 | 2,010 | 340 | 17% |
| 09 | 2,730 | 400 | 14 to 15% |
| Total | 11,780 | about 1,850 | about 16% |

- **Which classes give the saving:** T gives about 780 words and R about 740, so together they are four fifths of it. P gives about 240 and F about 90.
- **R follows one pattern.** A sentence repeats what the caption under the same figure already says: the workflow loop, the split, `twobanks`, `binarise`, `iid-shift`. The rule "if a figure shows it, the paragraph does not describe it again" is still broken often.
- **Against the aim:** if the posts are now at about 77 percent of their old length, cutting 16 percent brings them to about 65 percent, which is near the two-thirds aim.
- **X adds about 525 more words if the owner wants it out.** Most of it is software analogies. Unit tests, test suites and thread pools appear in 05, 06 and 09.
- **More X, beyond the lecture:**
  - Larger writer-added sections, especially in 07, go well past the lecture.
  - Several of them correct the lecture (IID applied to features, sparse as relevance, asymmetric as ordinal, heart rate as sequence data, k-NN as not machine learning), so they need the owner's decision rather than a trim.
- **Overlaps between posts I did not count:**
  - redundant features with the gene example (07 and 09);
  - Jaccard against simple matching (08 and 09);
  - rows close in time are not independent (07 and 09);
  - overfitting and held-back scoring (05, 06 and 09).
  - Replacing the later telling with a link could save another 150 to 200 words.
- **Room:** post 05 has the most room for its size, and 06 the most words. 07 is already fairly tight.
- **What to remember:** trimming the summary bullets could save about 190 more words across the five posts.
