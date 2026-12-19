# Whole-week check: DNN week 3

Checked 2026-12-20 against `transcript.md` (00:00:20 to 02:19:38), `materials.md` (deck pages
1 to 46, the solution document, the notebook), `topic-map.md`, the six posts in
`src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-03/`, and week 2 posts
02 and 03. Read only; no post edited.

Overall: coverage is complete for everything of substance. No real gaps, two small
contradictions worth fixing, a handful of repeats, no missing links.

## Findings, most serious first

1. **Contradiction, post 02 against week 1 and week 2.** Post 02, "The same rule with the
   error the other way round", says "This subject's posts use target minus prediction
   throughout". Week 1 post 05 uses $E = (\hat y - y)^2$ (post 02's own Test yourself 4 says
   so), and week 2 post 03, "Where the input belongs" and "One step both ways", writes
   $E = \frac{1}{n}\sum(\hat y_i - y_i)^2$ and $2(\hat y - y)$. Fix: change "This subject's
   posts" to "This week's posts" (post 05's "the sign used all week" is already right).

2. **Repeat, post 06 "Choosing the learning rate" against post 04.** Post 06's five-bullet
   recipe (0.001, 0.01, 0.1, 1.0; plot loss against epochs; lower on a rise or NaN; raise if
   slow; schedule) restates post 04's paragraph under "The learning rate sets the size of each
   step" almost line for line, and NaN is defined in both. The map's Shared terms gives the
   learning rate to post 04, and `status.md` already asks for this cut. Fix: keep post 06's
   one line pointing to post 04 plus the notebook-specific "rate 1.0 is too large" paragraph
   and the "Why" box; drop the bullet list.

3. **Repeat, post 05 "What really differs" against week 2 post 03 "Why the perceptron rule
   is not gradient descent".** Both explain at length that the step's slope is 0, so the
   chain-rule product is 0 and gradient descent cannot move a step neuron, and that the
   perceptron rule puts $y - \hat y$ in directly. Week 2 even points forward to post 05.
   Fix: post 05 keeps what is new (the LMS / Widrow-Hoff name, the per-example derivation,
   the comparison table, "error only $-1$, 0, 1"); cut its step-slope chain paragraph to two
   sentences and a link to week 2's section.

4. **Soft contradiction, when the notebook's loss goes flat.** Post 05's loss figure caption
   says "within about 25 epochs"; post 05's text says the extra loss "no longer shows in six
   decimals" by epoch 80; post 06 says "flat at 0.388 ... from about epoch 40", and its Test
   yourself 5 answer says about 44 epochs. The lecture said 75 (01:58:52, 02:12:19). Each
   number is right for its own test, but a reader sees four. Fix: in post 06 say "close to
   0.388 by about epoch 40 (post 05)" and keep post 05's caption wording consistent with it
   ("most of the fall within about 25 epochs, on the floor by about 40").

5. **Repeat across weeks, the one-point worked step.** $x = 2$, $y = 5$, $w = 1$, $b = 0$
   appears in week 2 post 03 ("One step both ways", no half, $\eta = 0.05$, new
   $\hat y = 3.5$), week 3 post 02 (forward and backward values, nudge check, the update to
   1.6 and 0.3) and week 3 post 04 (the full step). Post 04 names the week 2 version, and post
   02 hands the full step to post 04, so the split is deliberate. Keep as is; post 04 is the
   home. No change needed unless the owner wants post 02's one-line preview of the update
   numbers ("the weight becomes ... 1.6 and the bias 0.3") removed in favour of the link.

6. **Repeat, stopping rules.** The four rules (small gradient, small loss change, iteration
   limit, rising validation loss) are listed in post 04 "When to stop" and again in post 06
   "When to stop", with post 03 giving the tolerance rule for the batch loop. Post 06 is the
   map's home (early stopping). Fix: post 04 keeps its first paragraph (not final after one
   step; the 0.083 floor and 450 epochs) and replaces the list with one sentence linking post
   06.

7. **Repeat across weeks, epoch.** Week 2 post 03 defines an epoch first ("One pass through
   all the rows is an epoch"); week 3 defines it in post 04 (in passing), post 05 (the map's
   home) and post 06 (parenthesis). Fix: in post 05 "Epochs: one pass over the data", add
   "as in week 2's perceptron runs" with a link, so the term reads as a reminder extended to
   batch descent.

8. **Repeat across weeks, learning rate basics.** Week 2 post 03 "Down the bowl: gradient
   descent and the learning rate" covers too small and too large with its own figure; week 3
   post 04 covers it in full. Week 2's section already links forward to post 04 and is short.
   Optional fix in week 2: trim it to the hyperparameter sentence and the link.

9. **Soft contradiction across weeks, first learning rates to try.** Week 2 post 03: "Common
   first values are 0.01 and 0.001". Week 3 post 04: "0.001, 0.01, 0.1 and 1.0". Week 3 post
   05: "0.1, 0.01 and 0.001". Not wrong, but three lists. Fix: week 2 adds 0.1, or says
   "such as 0.01 and 0.001"; post 05 can stay.

10. **Coverage, two questions the map kept as one clause each are not in the posts.**
    00:50:55 (a student asks where in the slides the derivation is; the class then turns to
    the deck), map: one clause in post 01. 01:11:50 (instructor asks whether the matrix work
    seems difficult), map: one clause in post 03. Both carry no content; suggest moving them
    to the map's Left out list (course logistics) rather than adding text.

11. **Link text, week 2 post 03's title.** Posts 02 and 04 link it as "How a perceptron
    learns"; post 05 uses the real title, "Logic gates, and how a perceptron learns its
    weights". Fix: use the full title in posts 02 and 04.

## 1. Coverage

| Time | What | Where |
| --- | --- | --- |
| 00:01:03 to 00:02:12 | greeting, recap ask, the perceptron's limit | post 01 opening; 00:01:44 slides question: week page |
| 00:02:12 to 00:05:03 | $\hat y = \theta x + b$, the network sketch with a hidden layer | post 01 ("The model as one neuron", "No hidden layer yet", $\theta$ note) |
| 00:05:03 to 00:12:48 | sum form against $\theta^T x$, why transpose, bias as $\theta_0 x_0$, the $x_{ij}$ question | post 01 ("One example as a dot product", "Symbols for many examples") |
| 00:12:48 to 00:14:54 | perceptron rule recalled, "special case, no gradient descent" | post 02 "The rule to be explained"; post 05 |
| 00:14:54 to 00:19:38 | error, half squared loss, why square and half, step 1 | post 02 |
| 00:20:47 to 00:31:57 | step 2 and its five questions, step 3, the chain for $w$ and $b$, why a chain, the sign fix | post 02 |
| 00:31:52 to 00:35:40 | "what now?", the update rules, two minus signs | post 02 "The update rule" |
| 00:35:40 to 00:42:40 | $y = mx + c$ analogy, candidate lines, why update | post 02 "What an update does to the line"; post 01 one-input line |
| 00:42:40 to 00:43:44 | general or perceptron only | post 02 "The rule holds beyond this neuron"; post 05 |
| 00:43:44 to 00:50:41 | loss for every network? hidden layers? one input; $\frac{1}{2N}$ over N | post 01 "No hidden layer yet"; $J$ in posts 02 and 04 |
| 00:50:41 to 00:51:06 | $\eta$ is the learning rate; where in the slides | post 02; 00:50:55 not present (finding 10) |
| 00:51:10 to 00:57:13 | regression, $\approx$, linear model, three examples, why linear, fitted and true lines (M 4, 5, 7, 8, 9) | post 01 |
| 00:57:13 to 01:09:42 | design matrix (M 12), column of ones questions, five-row table, its size, bias added by hand? | post 03 |
| 01:09:42 to 01:12:25 | the deck's neuron, gradient and update (M 13, 14, 22, 23); "difficult?" | posts 01 and 03; 01:11:50 not present (finding 10) |
| 01:12:25 to 01:16:38 | why $\frac{1}{2}e^2$: differentiable, sign, the slide 6 table, bowl | post 04 |
| 01:17:27 to 01:19:51 | bottom is the minimum; minus sign from either side | post 04 |
| 01:19:51 to 01:28:02 | learning rate too large or small, why have one, try values, grid search, hyperparameter, "convergent" | post 04 |
| 01:28:08 to 01:36:27 | one step by hand, 4.5 to 1.125 | post 04 (post 02 previews the numbers) |
| 01:36:36 to 01:37:40 | house data in matrix form (M 26, 27), $\frac{1}{6}$, 7.5 | post 03 |
| 01:37:40 to 01:41:26 | two and three rows, where $\frac{1}{N}$ comes from | post 04 |
| 01:41:57 to 01:42:31 | are the new weights final? | post 04 "When to stop" |
| 01:43:17 to 01:44:49 | perceptron rule against gradient descent, bias has no $x$ | post 05 |
| 01:45:52 to 02:00:00 | the notebook: data, split, scaling, model, loss, loop, epochs, rates, tape, output, test MSE, plots | post 05 (MPG/horsepower swap corrected) |
| 02:01:00 to 02:03:04 | week 2 notebook: OR 5, AND 7, XOR never (1 0 0 0) | post 05 |
| 02:03:57 to 02:08:41 | exam, coding, materials, sample questions, labs, webinars | week page (map) |
| 02:09:08 to 02:11:15 | train and test error, MSE, RMSE, MAE, R-squared (M 33 to 35) | post 06 |
| 02:11:15 to 02:16:59 | tips: rate, stopping, initialization, feature engineering, scaling, min-max example, the 02:14:48 question (M 39, 40) | post 06 (rate also post 04) |
| 02:16:59 to 02:18:01 | debugging checklist (M 41) | post 06 |
| 02:18:01 to 02:19:38 | summary (M 43), next class | post 06; next class: week page |

Deck pages assigned by the map are all covered: M 4, 5, 7 to 9, 11, 13 to 16 in post 01;
M 17, 22 in post 02; M 12, 14, 18, 21 to 24, 26 to 31 in post 03; M 17 to 20, 23, 39 in post
04; M 45 in posts 01 and 05; M 33 to 35, 39 to 41, 43, 44 in post 06. M 37 (lab links) is
logistics for the week page's lab line. Unassigned pages (1 to 3, 6, 10, 25, 32, 36, 38, 42,
46) are title, contents and references pages.

## 2. Questions

Every `[Q]` is answered in a post or sent to the week page, except 00:50:55 and the
instructor ask at 01:11:50 (finding 10). Checked one by one: 00:09:52 (post 01); 00:21:33,
00:22:09, 00:22:36, 00:22:40, 00:23:05, 00:26:41, 00:31:52, 00:42:40, 00:50:41 (post 02);
00:43:44 (post 01); 00:59:23, 01:00:24, 01:07:14 (post 03); 01:17:27, 01:22:13, 01:23:09,
01:24:21, 01:27:59, 01:41:57 (post 04); 01:52:26, 01:53:49, 01:54:31, 01:55:58 (post 05);
02:14:48 (post 06); 00:01:44, 02:03:57, 02:05:14, 02:05:58, 02:06:29 (week page). Instructor
asks 00:52:13, 00:54:17 (post 01) and 01:33:14, 01:34:25, 01:35:50 (post 04) are folded in.

## 3. Repeats

Findings 2, 3, 5, 6, 7 and 8. Shorter overlaps that are fine as reminders with links: why
square and why half (post 02 short, post 04 full); the sign side-by-side (post 02 table,
post 03 one line); stretched contours (posts 03, 04, 06); the $1 - 2\eta$ factor (post 05
full, post 06 reuses with a link); test RMSE 4.7 and training $R^2 = 0.61$ (posts 05 and 06).

## 4. Contradictions

Findings 1, 4 and 9. Checked and consistent: depth 1 and "not even shallow" (post 01 against
week 1 post 01); $\eta$ against $\alpha$ (post 02, week 2 post 03); $J = \frac{1}{2N}\sum e^2$
in posts 02 to 04 and scores without the half in post 06; the gradient $-\frac{1}{N}X^Te$ and
the deck's form; batch versus LMS update counts; "large" rates that zigzag but converge
(post 04) against week 2's "too large" that climbs; the perceptron updating only on a wrong
answer (week 2, post 05 table). Recomputed: post 03's houses (7.5, 1.510, 0.322; best line
0.667 + 1.5x, 0.028), post 04's three rows (3.667, 0.511; best line 1.5x + 1.5, 0.083), post
06's scores and z-scores (mean 152.4, sd 187.87).

## 5. Links

No week 3 post names another in plain words without a link: every bare "post 0N" comes after
that post is linked earlier on the same page. Unlinked forward references are to weeks with
no posts yet (week 4: SGD, the three-patient problem; week 6: hidden layers), already listed
in `status.md`.

## For the owner (not defects, but the posts depart from the lecture)

- Post 06 "Feature engineering" says a house's own price per square foot cannot be a feature
  (it needs the price being predicted), which reverses the lecture's example (02:13:20).
- Post 06 says large starting weights cannot by themselves make one linear neuron diverge,
  against M page 40 and the lecture.
- Post 06 separates "loss stopped changing" (rule 2) from early stopping (validation loss),
  where the lecture called the first one early stopping.
None of these is in the map's list of corrections the owner confirmed.
