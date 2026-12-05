# Check: 06-batch-stochastic-and-mini-batch.md

Checked against transcript 01:27:20 to 01:39:15, R slides 58 to 64, the topic map section
"## 06" and "Shared terms", terms.md, and posts 01 to 05 of week 4, week-02/04 and
week-02/06.

## What was recomputed, and the result

Scripts in the checker's scratchpad (`w4-06check/check.py`, `paths.py`, `run.js`).

- **Data, start, rate.** The five deliveries (1, 4), (2, 3), (3, 7), (4, 11), (5, 10), the
  lines through (3, 7), the flat line at 7 minutes ($\theta_1 = 0$, $J = 5$) and
  $\alpha = 0.25$ are the same as in post 03 (lines 20, 31, 65 there). $J(\theta_1) =
  (\theta_1 - 2)^2 + 1$ is right (with the $1/(2n)$ of week-03/10).
- **Batch update** (figure `batch`, line 60): products $-6, -4, 0, -4, -6$, mean $-4$, new
  slope 1. Correct. Steps 1, 1.5, 1.75 (line 18, figure `versus`): correct, and the circles
  of `versus` sit at the right heights ($J$ = 5, 2, 1.25, 1.0625).
- **Three one-row updates** (figure `sgd`): row 4 gives 0 to 1, row 1 gives 1 to 1.5, row 2
  gives 1.5 to 2.125. Every error and product on the figure is correct. The two further
  draws of line 85 (rows 5 and 2) give 1.5 and 2.125. $J(2.125) = 1.0156$, so "5 to 1.02"
  (line 89) is right, and batch's one update gives $J = 2$. Errors at slope 2 are $-1, 2, 0,
  -2, 1$ (line 85): correct. With $\alpha = 0.25$, rows 1 and 5 set the slope to exactly
  1.5 from anywhere, and rows 2 and 4 give $0.75\,\theta_1 + 1$ (pull towards 4): line 85
  is right.
- **Mini-batch update** (figure `mini`): rows 1 and 2, mean $-5$, new slope 1.25. Correct.
- **`race`, 15 rows.** Batch 1, 1.5, 1.75: correct. Every one of the 15 stochastic values
  is reproduced by a valid one-row draw (rows {2 or 4}, {1 or 5}, {2 or 4}, {1 or 5},
  {2 or 4}, 3, ...), 2.59 being 2.59375. All 9 mini-batch values are reproduced by valid
  passes (each pass: groups of 2, 2 and 1, every row once). Plot positions match the
  values (22 units per 1 of slope, 16.5 per row).
- **`paths`, 60 rows, standardized map.** Scale 21 units per 1 in each parameter, start
  (3, 0), lowest point (7, 2.83). The 12 batch points match exactly (each step a quarter
  of the remaining way; the last is 0.155 from the lowest point, cost 1.012). All 60
  stochastic points are reproduced by one-row draws from the previous point, and all 36
  mini-batch points by valid 2, 2, 1 passes. End costs 1.175 (stochastic) and 1.051
  (mini-batch).
- **Demo, run headless in node.** Twelve batch passes give exactly the figure's batch path
  (end 6.8733, 2.7388, $J$ 1.012). Over 2,000 runs of twelve passes: mini-batch always 36
  updates and 60 rows, median end $J$ 1.08; stochastic always 60 updates, median end $J$
  1.25, and 48 percent of its updates raise $J$, so "step until an update raises $J$"
  (line 141) works. Buttons and plots fit the 340 by 530 canvas.
- **Test yourself answers 1 to 3**: all correct (1.5 then 2.125; 0.5; 1, 1,000, 32 with a
  last batch of 8).
- `figure-check.py`: prose 2,797 words (target 2,800 or less). One "!" (figure `batch`, 16
  word labels; it is a table). `check.py` (plain writing): no hits. No em or en dashes. No
  mention of lecture, instructor, class or slides. No question in the prose. Hex colours
  in the demo follow the visuals skill's rule for canvas demos.

## The flagged paragraph: why stochastic gradient descent "when data is rare" (line 90)

**What the source says.** At 01:32:31 to 01:33:34 (ink on R slide 62, "2. rare data", and
the 50 × 10 sketch) the reason given is that with a tiny data set such as a rare disease
study of 50 patients and 10 features, an 80 to 20 split cannot be afforded, and stochastic
gradient descent is used "because the signal of all 50 must be captured without losing
data to testing". At 01:30:39 it is also said that in stochastic descent "the data is not
cut into training and testing".

**Verdict on the source.** This is not correct. Which kind of gradient descent is used has
nothing to do with how many rows are held back for testing. All three kinds train on the
same training rows, every epoch of each kind reads all of them, and a held-out test (or
cross-validation) is needed whatever the optimizer. Small data is not one of the standard
reasons to use stochastic gradient descent. The standard reasons are: data too large to
hold or to read in full for each update; rows arriving one at a time (online learning);
more progress per unit of computation when rows are many and similar; and, on costs with
several valleys, noise that can help leave a shallow one. On a 50 × 10 table the full
gradient costs about 500 multiplications, so batch gradient descent can run thousands of
epochs at no real cost, and the closed form (an 11 × 11 inverse) is simpler still.

**Verdict on the post.** Line 92 states the correct rule (the split is a separate decision;
cross-validation for tables too small to spare a test set). But line 90 still presents
small data as reason 2 for using stochastic gradient descent, and justifies it with "one
stochastic epoch is an update for every row, so each row's signal is used as soon as it is
read". The facts in that sentence are true, but they do not make stochastic descent the
better choice for small data: the number of updates per epoch only matters when epochs are
expensive, which is the large-data case. So the post does not state something correct and
standard here; the reader is given a reason and then, one paragraph later, the fact that
removes it. The post also contradicts itself: Test yourself 4(a) (line 471) answers that
300 rows and 4 features call for "the closed form, or batch gradient descent: the data is
small".

**Smallest fix.** Keep the example (the owner wants it in) and give it the correct
conclusion. Line 87: "for two reasons" stays if reason 2 becomes rows arriving one at a
time (standard, already in lines 137, 445 and Test yourself 4(c)). Then replace lines 90
and 92 with one paragraph after the list, for example: "A very small table raises the
opposite worry. A study of a rare disease may have 50 patients and 10 features, a table
of 50 × 10, and a split into training and test rows (link), 80 to 20, 70 to 30 or 60 to
40, leaves few rows to learn from. The kind of gradient descent does not change that: all
three train on the training rows only, and every epoch of each reads all of them. A table
this small suits the closed form or batch gradient descent, and when it cannot spare a
fixed test set, cross-validation (link) lets every row take a turn as a test row."

## Wrong facts

1. **Line 90** (see above): small data given as a reason for stochastic gradient descent.
   Not standard, contradicted by line 92 and by Test yourself 4(a). Source: 01:32:31 to
   01:33:34, R slide 62 ink. Fix: as above.
2. **Line 83**: "It is right on average and off for any single draw." At $\theta_1 = 0$ rows
   2 and 4 both give $-4$, exactly the mean, so update 1 of figure `sgd` (row 4) equals the
   batch update (0 to 1). Fix: "right on average, and off for most single draws".
3. **Line 47**: "(the simultaneous update of the post linked above)". The nearest link
   above is week-02/04 (line 32), which has no simultaneous update. Post 04 owns it
   (its line 120). Fix: link post 04 here by name.
4. **Line 122**: "After five rows batch has made one update, and the other two are already
   near 2." The mini-batch walk is at 1.5 after five rows (figure `race`), half way from
   batch's 1 to 2. Fix: "the stochastic walk is already near 2 and the mini-batch walk at
   1.5".
5. **Line 83**: "The error times the input of one row is the slope of that row's own
   squared error." With the half in $J$ it is the slope of half that squared error (post 04
   line 109 says the 2 cancels). Fix: "of half that row's squared error".
6. **Line 137 against line 445**: line 137 gives stochastic for "very large data", line 445
   gives mini-batch "as a rule" for more rows than memory holds and stochastic for rows
   that arrive one at a time. Line 445 is the standard practice. Fix line 137: "mini-batch
   large data, and stochastic rows that arrive one by one".
7. **Line 30, and the table row "New rows arrive"** (low): "the formula needs every row at
   once". Strictly, $X^T X$ and $X^T y$ can be summed one row at a time and updated when
   rows arrive; it is the usual way of computing it that holds all rows. The slide (R 58)
   and common textbooks put it as the post does, so this is optional. Fix if wanted: "the
   usual way to compute it holds every row at once".
8. **Demo, `say()`** (low): a draw that changes nothing (row 2 at the start, where its
   error is 0) is reported as "J fell by under 0.01". Fix: when the change is under 0.005,
   say "J changed by under 0.01".

## Missing content

1. **01:37:31**: "Closed form is straightforward matrix multiplication", said in answer to
   the question on real problems. Lines 445 to 447 do not say it. Fix: add "the closed form
   is one matrix calculation" to line 445 or 447.

Everything else in the range is in the post: the summary table (R 58, with $\epsilon$ from
the ink and the incremental learning row), the three kinds and the simultaneous update
(01:28:52), the link back to week-02/04 (01:28:25), the batch stopping checks (01:29:56),
sampling with replacement (01:29:56, 01:30:39), which kind is smoother (01:30:39), both
reasons (01:32:31, with the correction above), mini-batch with $N$, $m$, 32 and rows 1 to
32, 33 to 64 (01:33:34, 01:34:38), the convergence picture (01:34:38), and both kept
questions (01:36:12, 01:37:00). The epoch and the memory point listed under "Added" are
there.

## Order of terms and links

1. **Line 49**: "An **iteration** is one update." Post 03 defines iteration in bold (its
   line 29; "Shared terms" gives it to 03). Fix: drop the bold and point to post 03.
2. **Line 92**: cross-validation appears with a one-clause definition and no link. It is
   explained in week-04-webinar/06 (written) and named in week-05/02. Fix: link
   `/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/06-what-the-session-did-not-reach/`.
3. **Line 124**: "with the distance standardized" has no reminder or link. z-score
   standardization belongs to week-03/06-feature-scaling (terms.md). Fix: "(each distance
   replaced by $(x - 3) / 1.41$, [Feature scaling](...))".
4. **Line 111**: "the vectorization of the closed form post" has no link (low). Fix: link
   post 02.
5. **Link text** (low): line 90 "Judging a model, and the workflow" (title: "Judging a
   model, and the machine learning workflow"); line 445 "Simple linear regression in
   Python" (title adds "start to finish").

All link targets exist.

## The reader

1. **Line 124 and the demo**: "The lowest point is the best line, $\hat{y} = 1 + 2x$", but on
   the map and in the demo the lowest point is at intercept 7, weight 2.83 (the axes show
   3, 5, 7 and 0, 2, 4). A reader looking for (1, 2) will not find it. With the distance
   standardized, the "intercept" is the prediction at 3 km. Fix: "The lowest point, at
   intercept 7 and weight 2.83, is the best line $1 + 2x$ written for the standardized
   distance (post 04 shows this)".
2. **Line 124**: the map is "the one of the post on the full algorithm", but that post's
   walk starts at $10 - x$ ($7 - 1.41z$) with $\alpha = 0.1$; here the start is the flat line
   at 3 minutes and $\alpha = 0.25$. Not wrong, but a reader comparing the two maps will
   wonder. Fix: add "from a different start and with the rate 0.25 of this post".
3. **Line 83**: "a sample of size one from that mean" is hard to parse. Fix: "one draw from
   the five products whose mean is $-4$".
4. **Line 49** (low): an epoch is called "one pass over the training rows", but line 75
   says draws are with replacement, so a stochastic epoch need not read every row. The
   post's own measure, "$n$ rows read", is the right one. Fix: "one pass's worth of rows,
   $n$ rows read".
5. **Figure `batch`**: figure-check's one "!" (16 word labels). It is a five-row table, so
   this is a judgement for the owner; no change needed for correctness.

## Overlap with posts 03, 04 and week-02/04

Nothing is explained at length that another post owns. The nearest case is figure
`versus` with line 18, which re-draws post 03's opening picture and its three steps (1,
1.5, 1.75); it is used here to set the closed form beside gradient descent, so it earns
its place, but the step-by-step part is post 03's. Line 62 (the loop) and line 51 (the two
senses of "mini-batch") are one sentence each with links. The batch table (slope $-4$ with
$x - 3$ as the input) is new to this post.

## The trial's lessons and the rules

One whole-number data set throughout (the 5-million-row and 50 × 10 examples are sizes,
not worked data). Pictures come before both formulas (lines 77 and 106). Tables show their
inputs. $y^{(i)}$ notation. No "week 3" or "last week". Length 2,797 on the prose line,
inside the limit. No rule broken: no dashes, no mention of the lecture or people, no
rhetorical questions, no "not just X" pattern, tokens only in the SVG figures. Line 447
("A hand exercise states the starting parameters...") comes from an exam remark at
01:37:31 but is phrased as general advice, which keeps within the rule.

## Count

Wrong facts 8 (1 serious, 3 medium, 4 low), missing content 1, order of terms and links 5,
reader 5, overlap 0 (one note), rules 0.
