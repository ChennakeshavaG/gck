# Whole-week check, week 2 (repeats and contradictions acted on; pace trims are the owner's call)

# Whole-week check: week 2 (lecturer B, 2026-10-31)

I read the cleaned transcript, the topic map, all nine week 2 posts and the six week 1 posts (prose in full, figures skimmed), and the "Questions asked in the lecture" section of the ln skill. I edited no files.

## 1. Coverage

There are no gaps. Every stretch of substance is either in a post or listed under "Left out" in the map.

- 00:00:18 to 00:02:59, greetings and the recap: nothing new. The recap material is in W1 04 and W1 05.
- 00:02:59 to 00:19:19, the aim of clustering, hard and soft clustering, the maths question, the two brain halves, the number of clusters, segmentation, uses and methods: W2 01. The recap parts are already in W1 04 and W1 06. The map leaves out 00:09:08.
- 00:19:19 to 00:28:56, spam both ways, why filters lag, dimensionality reduction, the cats and dogs workflow, the centroid: W2 01.
- 00:28:56 to 00:37:41, reinforcement learning, the summary tree, the slide 49 table: W2 02.
- 00:37:41 to 00:47:50, semi-supervised learning: W2 03.
- 00:47:50 to 01:02:27, batch, mini-batch and online learning, the quiz, fraud: W2 04.
- 01:02:27 to 01:08:15, instance-based and model-based learning: W2 05.
- 01:08:15 to 01:09:04, tools: W2 06 "Tools".
- 01:09:04 to 01:16:16, labs and textbooks: left out.
- 01:16:16 to 01:24:20, the first worked example, the trade-off chart, 45 cats and 5 dogs, the workflow, the car price case: W2 06.
- 01:24:20 to 01:24:47: left out.
- 01:24:47 to 01:26:50, the module 2 agenda, the three components, understanding the domain: W2 06. B named "skewness" only in the agenda, so there is nothing more to cover.
- 01:26:50 to 01:39:04, IID, "the data is not ready", kinds of data, the names for rows and columns: W2 07.
- 01:39:04 to 01:41:04 and 01:51:40 to 01:56:28, attribute types, the bank table, symmetric and asymmetric binary: W2 08.
- 01:41:04 to 01:51:40 and 01:56:28 to 02:05:31, the four properties of real data, the slides on each data type: W2 09.
- 02:05:31 to 02:07:45, logistics: left out.

## 2. Questions

All 60 `[Q]` are accounted for, and none is missing.

- **Answered in posts (42):** W2 01 has 9, W2 02 has 3, W2 03 has 4, W2 04 has 7, W2 05 has 3, W2 06 has 1 (01:16:16), W2 08 has 4 and W2 09 has 11.
- **Left out in the map (18):** 00:09:08, the 13 lab and textbook questions from 01:09:04 to 01:15:43, and the 4 questions from 02:05:52 to 02:06:51.

## 3. Repeats

1. **W1 03 and W2 06 both teach that accuracy misleads when one class is rare.**
   - W1 03 defines accuracy and recall, each with its formula, explains the confusion matrix, and says to compare any accuracy with the score of always giving the most common class.
   - W2 06, in "When accuracy misleads", defines the confusion matrix and recall again, builds a second comparison table, and names the majority-class baseline.
   - The map meant W2 06 only to link to W1 03 and to name precision, recall and F1. The Shared terms table also lists accuracy under W2 06, although W1 03 is where it is explained, and it gives no post for confusion matrix or recall.
   - Keep the full explanation in W1 03. **Fix:** cut W2 06's section to the 45 cats and 5 dogs example (B taught it), the one-in-50,000 fraud line and the names of precision and F1, with a link to W1 03. In the table, move accuracy to W1 03 and add confusion matrix and recall there.
2. **W1 04 and W2 02 both define the reinforcement learning terms.** W2 02 lists the terms again as five definitions. Its section "How it differs" also explains again that a reward says how good a result was but not what the right action was. W1 04 already explains this with the child sorting shapes. The table gives these terms to W1 04. **Fix:** in W2 02, put a one-line reminder with a link in place of the list, and cut the feedback paragraph to one sentence.
3. **W1 06 and W2 01 both describe hierarchical clustering and both list the five brain regions** in almost the same words. W2 01 goes further and explains how the clusters are merged and the tree is cut. The table names no post for these, W1 06 came first, and the map gives W2 01 "names only" for further clustering methods. **Fix:** in W2 01, keep the six-cluster story and drop the repeated list of lobes. Shorten the hierarchical clustering and DBSCAN bullets to their names and the choice each one leaves to a person, with a link to W1 06.
4. **Smaller repeats, each a one-line fix:**
   - W2 05 ("Overfitting") bolds and defines "noise" as a new term, and W2 09 ("Resolution") does it again. W2 09 should use plain words or link to W2 05.
   - W1 02 defines anomaly detection, and W2 04 (fraud section) defines it again, with a link to W1 04 instead. W2 04 should link to W1 02 and drop its own definition.
   - W2 09 says W1 06 introduces the Euclidean distance "for two features", then gives the formula for p features as if it were new. W1 06 already gives that formula. Correct the reference and keep the formula only as a reminder.
   - W2 02's ensemble aside explains random forests, including the random choice of features at each split, and W2 06's list of methods explains them again. W2 02's aside can shrink to one sentence (see Pace).

## 4. Contradictions

1. **The choice of k.** W2 05 says "How the answers change as k grows is left for a later week". W2 06's table for k = 1, 3, 5 and 7 shows exactly that, and explains why k = 1 scores 100 percent on its training rows. The map left the choice of k for later, and the week page already notes that W2 06 went past the plan. **Fix:** if the owner keeps W2 06's table, delete the sentence in W2 05. If not, shorten W2 06 to the idea of choosing a setting on the validation set.
2. **What a reward is.** W1 04 says a reward is a number, and that getting nothing is a reward of zero. W2 02's list says "A reward is a positive number", and the same post then calls getting nothing "a reward of zero". **Fix:** in W2 02, say "a number, positive for a good result". This goes away if repeat 2 is fixed.
3. **A loose cross-reference.** W2 03 calls naming a whole cluster from a few of its labelled rows "the role mining idea" from W1 06. W1 06's sentence on role mining says only that an administrator reviews the groups and names them. **Fix:** reword it to match W1 06, or drop the reference.

The symbols and numbers agree across all fifteen posts:

- The symbols n, p, K, k, T, w and b mean the same thing everywhere.
- x_i counts samples in W1 05, and x_1 and x_2 count features in W2 05. Both posts point out the difference.
- The numbers match: one fraud in 50,000 payments, a million payments a day, about 20,000 genes, 32 records per batch.

## 5. Pace

The list is ranked, most beyond the lecture first. Each entry gives B's minutes on the topic and the post's rough length (prose and tables, without demo code).

1. **W2 09, What real data looks like** (about 19 minutes; 5,100 words and a demo). Cut first:
   - in "The curse of dimensionality": the variance argument (variance 1/12, distances near the square root of p/6), the 200-row distance table and the demo; keep the count of grid boxes;
   - in "Size": the paragraph on n²/2 comparisons;
   - the paragraph on storing sparse data (30 billion cells);
   - in "Sequences such as DNA": the RNA sequencing paragraph.
2. **W2 07, Data, and what IID means** (about 12 minutes; 4,600 words). Cut first:
   - the probability set-up: the die, the product rule, the notation for rows drawn from D, the product of row chances, and the "given" bar;
   - the law of large numbers paragraph;
   - in "Data that is not IID": the 0.8 to the power 10 arithmetic, the scanner table and the staging database comparison, leaving one or two sentences for each case;
   - the remarks on multicollinearity and feature scaling.
3. **W2 08, Types of attribute** (about 7 minutes, which B went through quickly because the statistics course had covered it; 3,800 words). Cut first:
   - the simple matching and Jaccard formulas and the 2,000-item example, keeping the caviar idea in words, and test question 4;
   - the table "What each type allows", with mode, median and mean;
   - the kelvin ratio sum and its figure;
   - the Java enum;
   - the table of discrete and continuous against interval and ratio.
4. **W2 06, Judging a model** (about 10 minutes; 4,000 words). Cut first:
   - the repeat in "When accuracy misleads" (repeat 1);
   - the wolves and huskies experiment;
   - the table for choosing k, and the paragraph saying the best of four scores is partly luck;
   - the definitions of loss and regularization in step 4, which the slide only names;
   - the equation part of the car price case, since linear regression is taught next.
5. **W2 05, Instance-based and model-based learning** (about 6 minutes; 3,100 words and a demo). Cut first:
   - "When the classes are mixed", since B said sessions 9 or 10 teach how the boundary is learned;
   - the curved-boundary equation with the x1 squared term;
   - if more has to go, the demo and its two paragraphs.
6. **W2 03, Semi-supervised learning** (about 11 minutes; 2,900 words and a demo). The map asked for the two methods "briefly". Cut first:
   - the self-training demo and the two paragraphs that explain it;
   - the active learning bullet;
   - "When the methods go wrong", down to its first two sentences.
7. **W2 02, Reinforcement learning** (about 9 minutes; 3,100 words). Cut first:
   - the robot dog paragraph;
   - the paragraph on the car that drives round a block to earn rewards;
   - the ensemble aside, down to one sentence;
   - the comparison with a game's update loop;
   - the sentences "In a game or a walk it is harder ...", which start on credit assignment, a topic the map left for later.

**Smaller items:**
- W2 01: the explanation of how DBSCAN and hierarchical clustering work, the weighted-sum paragraph on PCA, and the Java method for the nearest centroid.
- W2 04: the anomaly detection paragraph, and the "too large for memory" reason for mini-batches. The map left "why mini-batches help training" for later.

## What I was unsure of

- **The map contradicts itself on W2 03.** Heading 5 asks for cluster-then-label, but "Left for later weeks" lists "the semi-supervised method in A's draft post 5", and that method is cluster-then-label. W2 03 reuses A's figure of two bands and the example of the two brothers. I treated the post as following heading 5.
- **Which post should own accuracy.** The table says W2 06. I recommend W1 03, because it needs accuracy first.
- **Whether the demo code is shown on the page.** If it is, the four demo posts are much longer on a phone than the word counts suggest.
- **How rough the numbers are.** The word counts include tables, and the minutes come from the transcript timestamps.

Files: the transcript is at /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/working_folder/transcript.md, the map at /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/working_folder/topic-map.md, and the posts under /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/ and /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/.
