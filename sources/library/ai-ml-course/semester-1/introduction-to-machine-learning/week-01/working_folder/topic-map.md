# Topic map: Machine Learning, week 1

Lecture "Module 1 - Introduction", held 2026-10-24. Every post has `date: 2026-10-24`
and a title starting `[Draft] `. Sources: `transcript.md` (the spine), `slides.md` and
`slides/`, `lab.md`. No handwritten notes this week. Nothing is published for the course
yet and `terms.md` is empty, so every term of the field is new and is explained in full.

Status: approved by the owner on 2026-12-01, with two changes: the old posts 5 and 6
are merged, and supervised, unsupervised and reinforcement learning each get a page of
their own, led by a short introduction page. All seven suggestions under "Decisions for
the owner" were accepted as suggested.

## Final split (this replaces the numbering used further down)

| # | File | Title | Built from, below |
| --- | --- | --- | --- |
| 1 | `01-what-machine-learning-is.md` | What machine learning is | Post 1, unchanged |
| 2 | `02-rules-or-learning.md` | Rules, or learning from examples | Post 2, unchanged |
| 3 | `03-kinds-of-learning.md` | Three kinds of learning | New. Heading 1 of old post 3 (kinds of feedback, slide 27), what a table with and without an answer column looks like (slides 28 to 30), the summary tree and comparison table (slides 47, 48), and where semi-supervised sits. Short: it is the introduction to posts 4, 5 and 6 |
| 4 | `04-supervised-learning.md` | Supervised learning: classification and regression | Old post 3, headings 2 to 11. Threshold demo |
| 5 | `05-unsupervised-learning.md` | Unsupervised learning: finding structure | Old post 4, headings 1 to 7 (with semi-supervised learning) |
| 6 | `06-reinforcement-learning.md` | Reinforcement learning: learning from rewards | Old post 4, headings 8 to 10, the child and the chocolates, the simulator questions (00:45:35 to 00:47:04), the reward bias question |
| 7 | `07-from-data-to-a-model.md` | From data to a model: feeding the data, and the workflow | Old posts 5 and 6 merged, in that order. Guess-the-price demo |
| 8 | `08-lab-a-first-decision-tree.md` | Lab: a first model, start to finish | Old post 7 |

Each of posts 4, 5 and 6 opens with its own short introduction and a link back to post 3.

## The shape of the lecture

| Time | What happened | Goes to |
| --- | --- | --- |
| 00:02:59 to 00:28:00 | Course administration: plan, books, prerequisites, labs, exams | Left out (see below) |
| 00:28:00 to 00:47:50 | What machine learning is; task, performance, experience | Post 1 |
| 00:47:50 to 01:11:33 | Rules against learning (spam); applications; when to use it | Post 2 |
| 01:11:33 to 01:23:20 | Kinds of feedback; data tables; supervised learning | Post 3 |
| 01:23:20 to 01:31:50 | Unsupervised, reinforcement, semi-supervised | Post 4 |
| 01:31:50 to 01:38:29 | Batch, mini-batch, online; instance-based, model-based | Post 5 |
| 01:38:29 to 01:43:10 | Tools, trade-off chart, workflow, car price case study | Post 6 |
| 01:43:10 to 01:54:30 | Closing questions | Posts 4 and 6, rest left out |
| not in the lecture | The lab notebook (mentioned at 01:44:47, not walked through) | Post 7 |

## Post 1: `01-what-machine-learning-is.md`

Working title: What machine learning is

- Time: 00:28:00 to 00:47:50 (also 00:42:37 to 00:47:50 questions).
- Slides: 9 to 12.
- Headings, in order:
  1. Where this sits: the one idea the whole course rests on.
  2. Program in, program out. Traditional programming: data and program go in, output
     comes out. Machine learning: data and output go in, the program comes out.
  3. Three definitions (slide 10), ending with the engineering one.
  4. Task, performance, experience: what each is, and why data is called experience.
  5. Rows are samples, columns are features (the diabetes table).
  6. Four worked examples: handwritten words, spam, checkers, driving (slides 11, 12).
  7. When there is no experience yet: simulators and generated data.
  8. What to remember, and a few cases to try (name T, P and E).
- What goes where:
  - Figure: the two block diagrams of slide 10, redrawn as one figure.
  - Analogy: traditional programming is writing the function; machine learning is being
    handed a table of inputs and expected outputs (a test suite) and having the function
    written to pass it. Where it stops: the learned function is only as good as the
    cases in the table, and it is never proven correct.
  - Snippet (Java): a hand-written `isSpam` rule beside the shape of a learned one.
  - Table: the four examples, one row each, columns T, P, E.
  - Table: a small made-up patient table to show sample and feature.
- Questions kept:
  - Why is data called experience? (asked by the instructor, 00:30:45)
  - In checkers, whose experience is recorded? (00:42:41)
  - In driving, how do steering commands as experience relate to distance travelled as
    performance? (00:43:08) Good: it separates what is learned from how it is scored.
  - With a task and a measure but no history, how can the system improve? Must there
    always be data? (00:45:35 to 00:47:09)
- Added beyond the lecture:
  - The test suite analogy and the Java snippet.
  - One line each on what a simulator and a GAN are, since both were only named.
  - "IID data" from slide 3 (the course's stated focus) is not explained anywhere in
    the lecture. Suggest leaving it for the week it is first used.
- Builds on: nothing earlier. Links forward to posts 2, 3 and 4.
- Needs the owner: nothing.

## Post 2: `02-rules-or-learning.md`

Working title: Rules, or learning from examples

- Time: 00:47:50 to 01:11:33.
- Slides: 13 to 25.
- Headings, in order:
  1. Where this sits: the same problem solved twice.
  2. A spam filter written by hand: study, write rules, evaluate, launch, fix.
  3. The same filter, learned: the rules box becomes "train on data".
  4. The loop that can run by itself: new data, retrain.
  5. Does machine learning use no rules at all? Where the intelligence sits.
  6. One keyword is not enough: many features, and the sandbox.
  7. When to use it: no human expertise, expertise that cannot be explained, models
     that must be customized. When not to: payroll.
  8. What makes a 2? Tasks that can only be defined by examples.
  9. Can the answer be trusted?
  10. Why data matters more than the model.
  11. Where it is used (a short list, not a tour).
  12. What to remember.
- What goes where:
  - Figure: the two flowcharts of slides 13 and 14 side by side, one box different.
  - Figure: the automated loop of slide 15.
  - Slide picture: the handwritten digit grid (slide 25), if slide pictures are used
    (see decisions). Otherwise described in words.
  - Analogy: hand-written spam rules are a firewall deny list or a set of access
    control rules: exact, auditable, and always one step behind. A learned filter is
    closer to anomaly-based detection. Where it stops: a learned filter cannot tell
    you which rule fired.
  - Snippet (Java): the if / else chain growing, to show why it is hard to maintain.
  - Table: rules against learning (who writes the logic, what changes when spam
    changes, what you can explain afterwards).
- Questions kept:
  - How does a real filter tell a genuine "90% off" from spam? (00:51:39)
  - Who decides for mail held in quarantine? (00:54:27) The domain expert as first check.
  - Does using machine learning mean no rules at all? (00:56:07)
  - What does "models must be customized" mean? (01:04:01)
  - If humans have no expertise on Mars, who gives the model its experience? (01:05:14)
    Kept because the confusion between expertise and experience is a natural one.
  - If the model calls a shape a 2, must we just accept it? (01:10:18, 01:10:44)
- Added beyond the lecture:
  - A fuller answer to the trust question: the model is scored on examples it has not
    seen (a test set), which post 6 explains. The lecture's answer was "metrics, later".
  - The Mars answer in the lecture was muddled; the post gives the clean version
    (nobody can write the rules in advance, so the rover learns from what it sees).
- Builds on: post 1 (T, P, E; features). Links to post 6 (test set).
- Needs the owner: nothing.

## Post 3: `03-supervised-learning.md`

Working title: Supervised learning: classification and regression

- Time: 01:11:33 to 01:23:20, with 00:33:57 to 00:37:15 (binary and multi-class) moved here.
- Slides: 26 to 37.
- Headings, in order:
  1. Where this sits: three kinds of feedback (answer given, no answer, answer late).
  2. What a labelled data set looks like: employability, used car price (slides 28, 29).
  3. x and y, and the function to learn.
  4. Classification: y is a category. Tumour size, and a threshold.
  5. The threshold gets two points wrong, and that is normal.
  6. More than one feature: age and tumour size, and a line in place of a threshold.
  7. Two classes or many: binary and multi-class.
  8. Regression: y is a number. Sea ice by year, a straight fit and a curved one.
  9. Training and testing: the workflow (slide 36).
  10. The names you will meet (slide 35), one line each.
  11. What to remember, and which is which (a few cases to sort).
- What goes where:
  - Figure: the three kinds of feedback (the coin sorting idea of slide 27, redrawn).
  - Tables: the two data tables from slides 28 and 29, typed out.
  - Formula: y = f(x), with each symbol named.
  - Live demo: tumour sizes on a line, a slider for the threshold T, and a running
    count of points on the wrong side. Shows that no T gets them all, and where the
    best T sits.
  - Figure: the two-feature scatter with a separating line (slide 34).
  - Figure: points with a straight line and a curve through them (slide 37, made-up
    numbers of the same shape).
  - Figure: the training row and the testing row (slide 36).
  - Analogy: classification is a permission check (allow or deny, from the attributes
    of the request); regression is an estimate (how long will this request take).
    Where it stops: an access rule is written and exact; a classifier is learned and
    is sometimes wrong.
- Questions kept:
  - What are x and y in the car table? (asked by the instructor, 01:17:57)
  - Binary against multi-class (taught at 00:33:57 as an aside, belongs here).
- Added beyond the lecture:
  - Why the misclassified points are expected and not a bug (the lecture passed over
    them in one clause).
  - That the curved fit on slide 37 follows the points more closely, and the question
    this raises (is closer always better?), named and left for a later week.
  - A note that logistic regression, despite its name, is a classifier (said at
    00:20:31 in the administration part).
- Builds on: posts 1 and 2. Links to post 4 (the other two kinds) and post 6.
- Needs the owner: the live demo (a go-ahead to build it).

## Post 4: `04-unsupervised-and-reinforcement-learning.md`

Working title: Learning without answers: unsupervised and reinforcement learning

- Time: 01:21:39 to 01:22:19 (first mention), 01:23:20 to 01:31:50, 01:13:10 to
  01:15:21 (the child and chocolates), 01:43:10 to 01:44:47 (reward questions).
- Slides: 27, 30, 38 to 49.
- Headings, in order:
  1. Where this sits: the same table as post 3, with the answer column removed.
  2. Unsupervised learning: find the structure. Market segmentation (slide 30).
  3. Clustering: close inside a group, far between groups.
  4. Association: people who buy X tend to buy Y.
  5. Fewer columns: dimensionality reduction.
  6. Does unsupervised learning have a test phase? (slide 42's note)
  7. A few labels and many blanks: semi-supervised learning.
  8. Reinforcement learning: the answer arrives late, as a reward or a penalty.
  9. Agent, environment, action, state, reward, policy: the loop.
  10. Who writes the reward?
  11. The three kinds side by side (slide 48), and the summary tree (slide 47).
  12. What to remember.
- What goes where:
  - Figure: grey points becoming three coloured groups, with one distance inside a
    group and one between groups marked (slide 39).
  - Formula: none needed; the two distances are named in words.
  - Live demo (optional): drag a point and watch which group it joins, or step a
    k-means run. Suggest leaving this for module 10, where clustering is taught.
  - Figure: the reinforcement loop (slides 44 to 46 as one figure).
  - Analogy: reinforcement learning is the simulation loop the owner already writes:
    read state, choose a move, apply it, get a score, adjust. The difference is that
    the rule for choosing the move is what gets adjusted. Second analogy: clustering
    is grouping log lines or users by similarity with nobody having defined the groups.
  - Table: slide 48, typed out.
- Questions kept:
  - If y is not known, is that unsupervised? (01:22:19)
  - What exactly are reward and penalty? (01:13:32) Answered with the child and the
    chocolates.
  - Can a reward written by a programmer be biased? (01:43:10) The lecture did not
    answer it; the post does, briefly (yes: the agent optimises exactly what is scored).
  - Is the Mars rover reinforcement learning with simulated data? (01:07:34), one line.
- Added beyond the lecture:
  - The answer on reward bias.
  - Semi-supervised learning was explained thinly ("label by distance"); the post
    explains the picture on slide 49 properly.
  - The summary tree on slide 47 lists reinforcement learning under "categorical
    target variable, classification", which does not fit the rest of the lecture.
    The post uses slide 48's table and leaves the odd branch out.
  - The lecture listed spam filters under unsupervised applications as well as
    supervised; one line on how both can be true.
- Builds on: post 3. Links to post 5.
- Needs the owner: nothing.

## Post 5: `05-how-training-data-is-used.md`

Working title: How the training data is used

- Time: 01:31:50 to 01:38:29.
- Slides: 50 to 52.
- Headings, in order:
  1. Where this sits: a second way to sort learning methods, separate from post 3 and 4.
  2. All at once, in pieces, or one at a time: batch, mini-batch, online.
  3. Why cut the data into pieces?
  4. Keep the examples, or keep a summary: instance-based and model-based.
  5. Three neighbours and a vote.
  6. Two axes, not one (a correction).
  7. What to remember.
- What goes where:
  - Figure: 100 samples used as one batch, as ten mini-batches, as a stream.
  - Figure: the two scatter plots of slide 52, redrawn.
  - Analogy: batch, mini-batch and online are a nightly batch job, micro-batches and
    stream processing. Instance-based against model-based is looking the answer up in
    stored rows at query time against compiling the rows into a function ahead of
    time: storage and query cost on one side, training cost on the other.
  - Table: the three ways of feeding data (what is held in memory, when the model
    changes, what it suits).
  - Table: a two by two grid of supervised or not against instance-based or
    model-based, with one method in each cell.
- Questions kept:
  - What does cutting the data into mini-batches buy? (01:34:19)
  - Is instance-based learning the unsupervised one, and model-based the supervised
    one? (01:37:25, 01:38:07)
- Added beyond the lecture, and two corrections:
  - The lecture's answer on mini-batches mixed them up with cross-validation. The
    post gives the usual reasons (memory, and more frequent updates) and names
    cross-validation as a different thing to be met later.
  - The lecture said instance-based learning, and k-nearest neighbours, are
    unsupervised. The slide's own picture shows labelled neighbours voting, which is
    supervised. The post says plainly that the two ways of sorting are independent,
    and shows it with the grid.
- Builds on: posts 3 and 4.
- Needs the owner: confirm that the post may correct these two points (see decisions).

## Post 6: `06-the-machine-learning-workflow.md`

Working title: From a problem to a model: the workflow

- Time: 01:38:29 to 01:43:10, 01:48:22 to 01:52:08.
- Slides: 53 to 58.
- Headings, in order:
  1. Where this sits: the steps every later week walks through.
  2. First question: is machine learning needed at all?
  3. The seven steps (slide 57).
  4. A worked case: car price from mileage (slide 58), four cars, by hand.
  5. A guess, and how wrong it is: the error column.
  6. Training set and test set: 100 samples, 70 and 30.
  7. Easy to read, or accurate: the trade-off chart (slide 55), with its own warning.
  8. Where the maths comes in.
  9. Is the list of models fixed?
  10. Tools (two lines and a table).
  11. What to remember.
- What goes where:
  - Figure: the seven steps as a loop, with the arrow back from step 7.
  - Table: the four rows of slide 58, with the error worked out by hand.
  - Formula: the absolute error of one guess, with each symbol named.
  - Live demo: the four cars as points, a slider for one guessed price, the total
    error updating. A first taste of "choose the number that makes the error
    smallest", which is what module 3 builds on.
  - Analogy: the test set is the integration test the code has never seen; scoring on
    the training set is testing with the cases the code was written from.
  - Slide picture or redrawn chart: slide 55.
- Questions kept:
  - Does "can I solve it analytically?" mean only analytical problems? (01:40:56)
  - How do statistics, differentiation and matrices connect to training a model?
    (01:48:22, 01:49:47) The student asked for a worked overview and did not get one.
  - Is there a fixed set of models? (01:50:43)
- Added beyond the lecture:
  - The slide's table has columns "H0" and "Error L1" that the lecture did not
    explain. The post explains them as a first guess and its absolute error, and
    notes how the slide's whole numbers come about (each is the absolute error rounded up; an earlier note here that one row does not fit was mistaken).
  - The overview the student asked for: one paragraph tracing a house price model
    from table to matrix, to error, to "slide downhill", naming where each piece of
    maths enters. No derivation; that is module 3.
  - Slide 57's words loss, regularization, optimization and hyperparameter: one line
    each, flagged as coming in later weeks.
- Builds on: posts 1 to 5.
- Needs the owner: the live demo; the maths block (see decisions).

## Post 7: `07-lab-a-first-decision-tree.md`

Working title: Lab: a first model, start to finish

- Time: mentioned at 01:44:47 only. Written from `lab.md` (the notebook and `zoo.csv`).
- Headings, in order:
  1. Where this sits: the workflow of post 6, run once for real.
  2. The data: 101 animals, 16 traits, 7 classes.
  3. Split: 70 to train, 31 to test, and what "stratify" does.
  4. Fit and predict: three lines.
  5. Reading the tree: eight questions, starting with "does it give milk?".
  6. How good is it? Accuracy, and the confusion matrix.
  7. What is wrong in the notebook: the tree's class labels.
  8. Things to try.
- What goes where:
  - Snippet (Python): the notebook's code, trimmed to what matters, with each
    scikit-learn call explained.
  - Table: the first rows of the data; the class counts.
  - Figure: the tree, redrawn with the right class names.
  - Table: the confusion matrix, with the one mistake pointed out.
  - Analogy: `fit` then `predict` is build then run; a decision tree is a nested
    if / else that nobody typed.
- Added beyond the lecture: all of it, since the notebook was not walked through.
  Also the find that six of the seven class labels on the notebook's tree picture are
  wrong (the names were given in file order, the library wants sorted order).
- Builds on: posts 3 and 6. Decision trees are module 5; this post reads the tree and
  does not explain how it is grown.
- Needs the owner: whether this post is wanted now, or held until module 5.
  The stored numbers cannot be reproduced here (scikit-learn is not installed, and
  the notebook sets no random seed), so they are quoted from the notebook as stored.

## Left out

- 00:02:59 to 00:23:44: greetings, the instructor's background, course objective and
  session plan, books, prerequisites, lab plan, show of hands, advice on Python, how
  sessions run. Course administration. Suggest: the eleven-module plan becomes one
  short paragraph on the week page, since it tells the reader where the course goes.
- 00:23:57 to 00:28:00: agenda and evaluation components, and the question on sitting
  the exam from overseas. Administration.
- 00:58:16 to 01:02:46: the tour of applications. Kept as one short list in post 2;
  the product-by-product detail is dropped.
- 01:39:29 and 01:38:39: books and materials to be uploaded.
- 01:44:11 to 01:48:22: whether reinforcement learning is in the course or the
  programme, labs, assignments, question papers. Administration.
- 01:52:12 to 01:54:30: electives and curriculum. Administration.
- Exam hints said along the way (a case study on T, P, E is likely; write three to
  four lines on each; the mid-semester exam is closed book with numericals and
  probably runs to decision trees; the end-semester exam is open book and
  case-study based). Not for a public post. See decisions.
- Also left out: slide 3's "IID data" (not explained in the lecture; for the week it is first used), slide 59 (references), and the question at about 00:40 on filtering by rules (the same point as 00:56:07, which post 2 answers).
- Questions left out: basics on logistics; "any doubts?" checks; the follow-up
  restating "models must be customized" (01:04:41, repeats the one before).

## Shared terms

| Term | Introduced in |
| --- | --- |
| machine learning, model, training | 1 |
| task, performance, experience (T, P, E) | 1 |
| sample (row), feature or attribute (column) | 1 |
| label, target (y), input (x) | 3 |
| supervised learning, classification, regression | 3 |
| binary and multi-class classification, threshold | 3 |
| unsupervised learning, clustering, association, dimensionality reduction | 4 |
| semi-supervised learning | 4 |
| reinforcement learning, agent, environment, state, action, reward, policy | 4 |
| batch, mini-batch, online learning | 5 |
| instance-based and model-based learning, k-nearest neighbours | 5 |
| training set, test set, generalization | 6 |
| error (absolute), objective function, optimization | 6 |
| decision tree, accuracy, confusion matrix, stratified split | 7 |

## Decisions for the owner

1. The split: seven posts as above, or fewer. Posts 5 and 6 could be one; post 7 could
   wait for module 5.
2. Slide pictures. Many are figures from published books and blogs, and all carry the
   institute's header and the lecturer's ink. Suggest redrawing every one as a figure
   of the site, and copying no slide picture this week.
3. Maths block. It is not built. This week needs two small formulas (posts 3 and 6).
   Suggest the plain fixed-width block for now and building the maths block before
   module 3, where the real derivations start.
4. Live demos in posts 3 and 6.
5. Corrections to the lecture in post 5 (and smaller ones in posts 2, 4 and 6):
   state the correct version plainly, with no mention of the lecture.
6. Exam hints: keep them out of the site, in a private note in this working folder.
7. The raw `transcript.vtt` holds full names of classmates. Keep it out of git, like
   the video, if the repository is public.
