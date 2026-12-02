# Whole-week check, week 1 (acted on: map, R2; pace and week 2 items pending)

Whole-week check, week 1 (lecturer B, 2026-10-24). I read post 05 as it stood at 08:51. I edited nothing.

## The most serious points

1. **Accuracy, the confusion matrix and recall are explained twice, and the topic map is out of date on where they belong.** See Repeats R1. Fix this before terms.md is written.
2. **Pace.** Posts 03, 05 and 06 run well ahead of the lecture. Post 03 is the worst: about 3,500 words for 9 minutes of lecture. See section 5.
3. Two small contradictions about terms: what a "reward" is, and what "redundant" means. See section 4.

## 1. Coverage

I walked the transcript stretch by stretch. Every teaching stretch is covered by a post or listed under "Left out", except two short ones. Neither should be added to a post; both belong in the Left out table.

- **00:53:36 to 00:54:36.** B says the name "self-driving" comes from the self-* properties of living cells (self-heal, self-configure, fever as the body repairing itself). This is not in post 02's self-driving aside and not in Left out. The claim is doubtful. Fix: list it under Left out as an unverified aside.
- **01:05:16 to 01:06:16.** B describes ordinary programming as "filter, funnel, focus". This is not in post 01 and not in Left out. Fix: list it under Left out as B's own framing; post 01 explains ordinary programming without it.

Some details inside covered stretches are dropped, and that is fine: the Uber iPhone against Android fares (00:45:22), the "eyes closed" failure (01:43:20), and the UK face recognition case (01:45:03), which post 03 replaces with the NIST study. B's week 1 reinforcement learning example of a car at signals (01:29:45) is not in post 04, but week 2 post 02 covers it.

The map says the prerequisites (00:28:37 to 00:29:40) go on the week page. The week page is not written yet, so remember them when it is.

## 2. Questions

Every `[Q]` is answered in a post or is inside a time range listed as left out, with one exception:

- **Q7 (00:37:23), "Does building models come under machine learning?"** compare-with-draft marks it "Leave", but it is missing from the map's list of questions not kept (Q1 to Q6, Q8, Q10, Q18, Q22 to Q24), and no post lists it as kept. Fix: add Q7 to that list in topic-map.md.

All the kept questions are answered where the map says: Q9, Q12, Q13 and Q14 with Q26 in post 01; C1, the 00:52:18 follow-up and Q11 in post 02; Q15 and Q16 in post 03; Q17 in post 05; Q19, Q20, Q21, Q25 and Q27 in post 06. The unnumbered 01:37:43 request ("go over the car features again") is answered by post 05's car table.

## 3. Repeats

**R1. Accuracy, confusion matrix and recall: week 1 post 03 against week 2 post 06.**
- Post 03 works the 9,900 to 100 reviews through accuracy (with the formula), a confusion matrix, and recall (with a formula).
- Week 2 post 06 ("When accuracy misleads") does the same again with 45 cats and 5 dogs: a confusion matrix, the near-identical sentence "The whole 'Model says dog' column is empty: the model never gives the rare class", and recall = 0/5.
- The map's Shared terms table gives accuracy to week 2 post 06. The posts have already moved it: week 2 post 06 says accuracy is "as When the training data is wrong defines it". The table also lists no home for confusion matrix, recall, precision, F1 or majority-class baseline.
- Fix: keep the full explanation in post 03, the earlier post. Cut week 2 post 06 to a one-line reminder plus a link, and keep its new parts: the majority-class baseline, the 49-plus-1 comparison, precision and F1. Update the Shared terms table: accuracy, confusion matrix and recall go to week 1 post 03; precision, F1 and majority-class baseline go to week 2 post 06.

**R2. The four-customer table: post 04 against post 06.**
- Post 04 prints the table and works out the grouping by spending (8,000 and 21,000 against 1,500 and 3,000, with the averages).
- Post 06 prints the same table again and repeats the same grouping, right after saying "The four customers in Three kinds of learning are rows of this kind".
- Fix: post 04 keeps it (it introduces unlabelled data). Post 06 drops the reprinted table and the repeated grouping, and keeps the link back.

**R3. How the reward works: post 04 against week 2 post 02 (minor).**
- Two points are explained in full in both posts:
  - the feedback is a score and does not say what the right action was (post 04: the child and the testing comparison; week 2 post 02: the handwritten 7 and the robot);
  - getting nothing is a reward of zero, and a penalty is a negative reward (post 04's rat table; week 2 post 02's dog paragraph).
- The Shared terms table gives these terms to post 04.
- Fix: week 2 post 02 shortens both to a reminder with a link, and keeps its new robot point ("with twenty choices a penalty rules out only the one that was tried").

Everything else that comes up in more than one post is a one-line reminder with a link, as the map intends: false positive, EDA, redundant feature, decision boundary, parameter, overfitting, hard and soft clustering, distance, IID and the transaction table.

## 4. Contradictions

**C1. What a reward is.**
- Post 04: "A reward is a number ... A good result earns a positive reward, and getting nothing is a reward of zero. A penalty is a negative reward."
- Week 2 post 02's list: "A reward is a positive number ... A penalty is a negative number". Its What to remember says "a reward (positive) or a penalty (negative)". Yet the same post says "getting nothing is a reward of zero".
- Fix: change week 2 post 02's bullet to "A reward is a number the agent receives after an action; a good result earns a positive one, and a penalty is a negative reward."

**C2. What "redundant" means.**
- Post 05 defines a redundant feature as one that can be worked out from other features. It adds that real features are "seldom exactly redundant": two features that rise and fall together are close to redundant, and one can be dropped with little loss.
- Week 2 post 07's What to remember says: "Two columns that rise and fall together are correlated, and one of them is usually redundant." A moderate correlation does not make a column redundant.
- Fix: in week 2 post 07, write "Two columns that rise and fall together closely are correlated, and one can usually be dropped with little loss."

I found no other clashes in facts, terms or symbols. I checked T for task against the threshold T (post 05 notes the clash), x subscripts counting samples against features (post 05 notes that too), k and K, n and p, the false positive table against the confusion matrix diagonal, and the two meanings of "sample". Every "week 2 explains X" link from week 1 points at a section that exists.

## 5. Pace

Ranked by how far each post runs past the lecture, with what to cut first.

1. **Post 03, When the training data is wrong** (9 minutes of lecture, about 3,500 words of prose).
   - The incomes histogram figure and its two paragraphs.
   - The pandas and SQL block.
   - "What is done about each problem": shorten to one line of names. The map said "named only".
   - The recall formula: week 2 post 06 covers recall. Keep the per-class count table.
   - Possibly fold "Labels that copy past decisions" into "Biased samples" as one paragraph. The map had the Amazon case there.
2. **Post 05, Supervised learning** (14 minutes, about 5,100 words, plus a demo).
   - "Why two mistakes is the least" (the whole subsection) and the paragraph on which mistakes each best range makes.
   - The Java `train` loop: the demo shows the same idea.
   - The regression paragraphs on fitting, extrapolation and "a regressor is judged by...". B only showed the sea ice chart.
   - The access-control and kilograms-to-grams comparisons.
   - The "Keeping only BMI" and "A redundant feature costs something" paragraphs.
   - The "In one line" column of the methods table: B gave names only.
   - The per-post check judged most of these acceptable; this ranking is relative to the other posts.
3. **Post 06, Unsupervised learning** (17 minutes, about 4,400 words).
   - The table of SSE against the number of clusters, the elbow method, and the second clustering with an SSE of 128.
   - The inertia and silhouette paragraph.
   - The paragraph on the direction of an association rule.
   - The general Σ distance formula and the Java `distance` method: keep the two-feature formula.
   - Warning: week 2 post 01 points to post 06 for the elbow ("described in the same post") and calls its `distance` method. Cutting those means editing week 2 post 01 as well.
4. **Post 02, Where machine learning is used** (32 minutes, about 5,300 words; the longest lecture time, so this is the mildest case).
   - The spam word-count table and the 60/(60+5) formula. B did not explain how a learned filter works inside.
   - The mistakes-per-day table.
   - The sign-in, monitoring and deployment-pipeline comparisons.

Posts 01 and 04 are close to the lecture.

## What I was unsure of

- The map planned for week 2 post 06 to link back to post 03, so some overlap was meant. I judged the second confusion matrix, the second recall definition and the almost word-for-word sentence to be too much.
- Post 06 says soft clustering "comes up only briefly" and also lists expectation maximization (which gives soft clustering) among the methods taught. Both come from B (02:02:43 in week 1; week 2 at 00:06:07), so I left it.
- Post 02 calls card-fraud flagging "anomaly detection". Week 2 post 04 treats the fraud model as a classifier and anomaly detection as a separate unsupervised step. The two fit together, but a reader may wonder; one clarifying line is optional.
- In week 2 I read only the sections needed for repeats and contradictions. I did not check week 2's own coverage or pace.

## Files

- /Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/working_folder/topic-map.md (Q7; the two Left out rows; the Shared terms table)
- /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong.md
- /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning.md
- /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning.md
- /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/02-reinforcement-learning.md (C1, R3)
- /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow.md (R1)
- /Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/07-data-and-iid.md (C2)
