# The full rewrite: how to pick it up after a stop

Started 2026-12-23. The owner's request: every page of the AI / ML course written again by Opus
4.6; the professor's files compared with every week; ML and ISM weeks 6 to 8 added; every open
question settled for the learner's sake and every draft mark gone; then the mid-sem revision page
rebuilt from nothing. Push to GitHub regularly (allowed 2026-12-23). Deploy only when asked.

**Where things stand** is on disk, never only in a chat:

- `../opus-4-6-progress.md`: the list of posts and week pages. Ticked = committed.
- For one post, its job folder (`<week>/working_folder/jobs/NN-name/`):
  - no `notes.md`: the facts are not made. Run FACTS (`.claude/skills/ln/briefs/rewrite.md`).
  - `notes.md`, `figures.md`, `job.json`, no `draft.md`: ready. Run CHECK, which writes the draft first.
  - `draft.md`, no `checked.md`: the check stopped midway. Run CHECK again without step 0.
  - `checked.md`, line not ticked: run `.claude/skills/ln/scripts/finish-post.sh`.
- For a new week: `transcript.md` and `slides.md`, then `topic-map.md` (`briefs/topic-map.md`), then posts.
- For a week page: `jobs/00-week-page/` and `settled.md` (`briefs/week-page.md`), then `finish-week.sh`.
- `python3 -I .claude/skills/ln/scripts/run-status.py` prints all of this in one table.

**Order.** Each subject is its own line of work, one post at a time: MFML week pages, DNN, ISM, ML.
While a post is being written and checked, the facts of the next are prepared.
From 2026-12-23, several lines run in one subject at once: DNN at weeks 2 to 4 and 5 to 8; ML at
weeks 1 to 4, 5 to 6 and 7 to 8; ISM at weeks 1 to 5 and 6 to 8. Never two agents on one post.

**Decisions**

- Posts carry the day the lecture was held (owner, 2026-12-23: "looks fine"). MFML posts carry the day their lecture began.
- ISM: the owner's syllabus image says "up to Hypothesis Testing"; the class said t, F, chi-square,
  confidence intervals and tests are not asked. All get posts; the revision page says which is which.
- Syllabus for the mid-sem, from the owner's image: ISM up to hypothesis testing; ML up to decision
  trees; MFML up to maxima and minima for unconstrained optimization; DNN up to convolutional neural networks.
- `npm test` runs through `.claude/skills/ln/scripts/test.sh`: two builds at once break each other.
- Demo listeners (`touchcancel`), links and pages of all subjects are checked at the end.

**Temporary files** go in `temp/` here (not in git), one folder per job. Page pictures of the
professor's files are in `temp/pages/`.

## Notes for posts and pages still to come

- ML week 8, gain ratio: on the 14-day table the Day column still has the highest gain ratio (0.247, Outlook 0.156). The ratio weakens the pull; the fix is to leave such columns out. `week-07/04` says so.
- ISM week 2 page: the check "a sample has less variability than a population" is in post 02 now; the old page's post numbers are out of date.
- DNN week 6 row in `terms.md`: a deep network has more than one hidden layer (week 1), not "one or more".
- Revision pages: the method is `.claude/skills/ln/briefs/revision.md`. MFML and DNN are counted and being written; ISM and ML come next, COUNT first.
- DNN (exam 27 December) goes before ML week 5 post 07 and ML weeks 3, 4, 6, 8.
- ML: two `small` items left over from week 1: a classifier in code (week-02/06) and a confusion matrix with more than two classes (week 6 post 08).
- ML week 8, pruning (post 03): the shapes tree scores 2 of 4 on the held-back rows by ID3's rule (posts 07/05 and 07/06). The maps still say 1 of 4: start from 2 of 4, or say why not.
- ISM week 2 page, `terms.md`: "exhaustive" and "disjoint" now come first in week-02/05, De Morgan's law and "exactly one" in week-02/06 (the rows credit week 3 or are missing).
- ISM week 2 page: add post 09 (counting); `terms.md` rows for permutation, combination, product rule.
  ISM week 5 `index.md` says counting "will be taught and worked in class": link week-02/09 there.
- DNN weeks 6 and 7 now share one layout: columns, `z = Wh + b`, `W_kj` into k from j, layers in
  square brackets, batches one row per example. Batch size is `m` in week 6, `B` in week 5: settled.

- ISM exam date in doubt (asked the owner on 23 December): the lecture 1 handout says 26 December 2026, forenoon, and the class called it fixed; an older note says 2 January 2027. Until answered, no date on the ISM pages, and ISM goes before ML. The ISM revision page (03, practice paper 07) is being written before weeks 6 to 8 are complete: links to add later are in `introduction-to-statistical-methods/past-papers/working_folder/revision/job/links-to-add.md`.
- ML count is done; the ML revision page waits for the posts of weeks 6 and 8.
- 23 December, 14:22: the 5-hour usage limit stopped every agent at 10:23. DNN pages, all ISM jobs and the ML checks with a draft were continued at 14:22. The other ML jobs (3/03 and 5/02 and 6/01 checks; 3/04, 4/02, 4/03, 6/02, 8/02 facts) are held back until ISM is nearly complete, so that a second stop does not hit ISM.
- 23 December, 14:41: DNN is complete (subject page names Opus 4.6). ISM revision page 03 and practice paper 07 are in; nine links wait in `past-papers/working_folder/revision/job/links-to-add.md`. The limit stood at 30% after 20 minutes and resets at 19:20: start no new jobs above 90%, ISM before ML.
- ML week 8 post 03 gets its own pruning example, because the class's rows show no gain under ID3's rule.
- 23 December, about 14:42: **the owner asked to go slow: let the running jobs finish, then one job at a time**, because the owner is working on this machine. Start nothing new while any agent is running. This replaces the earlier pace. Order: ISM first, then ML.

## Waiting for a CHECK (notes from the facts agents; start these one at a time)
- ML week-04/04: the one-at-a-time update gives a LOWER cost here (1.16 against 1.22): never say it always does worse. Round rings hold only with one feature. IID does not change the walk when all rows are used. 20% and 1% are errors in the result, not values of epsilon. A short step does not prove the bottom is near. Say once that "gap" and the figures' "error" are the same. Keep a heading with "feature scaling" (05 mentions it), 195 steps against 33, and the step (2, 1) to (2.2, 1.8) (used by 10).
- Link to add: ISM week-06/07 mentions the normal approximation; link week-07/05 once it is in.
- ML week-03/06 (waiting for a CHECK): new are scaling by the largest value (figure `largest`), the fitting rule with a scikit-learn block (run it), row normalization as a closed "Deeper". Do not restore: a quartile moves by at most one PLACE in the sorted list; decimal scaling j = 6 for 100,000 up to just below 1,000,000; there are four ways, not three. Keep the symbols mu and sigma (webinar/05, 04/04) and "normalization" alone meaning min-max (03/03, ISM 02/04). In the CHECK also add `terms.md` rows for scaling by the largest value, robust scaling, row normalization. Week page: the goal names only three ways.
- ISM week-07/06, new (waiting for a CHECK; brief `new-post.md`): population SD 728.59 (the slide's 732.26 divides by 99), sample 1's variance 711044.63; simple random sampling works for any population; two of the slide's ten samples are very unlikely by chance, so say "ten samples". In the same CHECK: drop "random" from "ten random samples" in week-08/01, make its six waiting links live (`week-08/working_folder/links-to-add.md`), and the one in `mid-sem-revision/03` ("Populations, samples and statistics"). Look at `who` again.
- ISM week-08/04, new (waiting for a CHECK; brief `new-post.md`): continuity correction used for a count, left out for a share (0.9875 without, 0.9901 with, 0.9895 exact), called a simplification. Election at P = .501: work out again what falls from 0.1635 to 0.0250 and say exactly what event it is; the report's wording was unclear. "Above 15" here, "15 or more" in 07/05: make them one rule. Look at `dots` (the "2 below" label moved). Then the link in `mid-sem-revision/03`.
- ML week 3 page job: look at these figures at 320 for small overlaps: 04 `box`, `compare`; 03 `taxpayers`, `dropfill`; 02 `groupby`, `twoways`.
- ISM week-08/05, new (waiting for a CHECK; brief `new-post.md`): the three-level question of February 2024 needs t, so it is shown with sigma known (n = 64) and says so. Sample size for a proportion and credible intervals are closed "Deeper" notes. Figures write "alpha". Posts 04 and 06 are named without links. Then the link in `mid-sem-revision/03`.
- ML week-08/03, new (waiting for a CHECK; brief `new-post.md`): worked example is the late buses (error 0.5 full, 0.167 with Colour pruned, 0.333 with Time pruned as well, 0.667 with Time alone). Decided: one main rule in the text (prune on a tie, the smaller tree is as good), the other tie rule, the shapes tie and the loan tree together in closed "Deeper" notes, short. The root is tried last. No past mid-sem asked pruning. Then the waiting link in 08/02 (`week-08/working_folder/links-to-add.md`).
- ML week 4 page job: look at 03 `map`, `fits`, `stop` at 320 for tight labels.
- ML week-06/03, new (waiting for a CHECK; brief `new-post.md`): `count` has one false geometry warning; the 29 labels on `clean` and `count` are the words of the review; the stems `comput`, `bore` were not run through a stemmer. Links 01 and 02 exist. No past paper asks this topic.
- 23 December, about 15:00: all parallel jobs are done. One at a time from here, in this order: ISM 07/06, 07 page, 08/04, 08/05, 08/06, 08/07, 08 page, 04 page, 05 page, ISM `ai` line; then ML in order of its past-paper marks (week 8 and week 6 first, then 4, 3, 5, webinar), ML pages, ML revision page, assignment pages, final checks.
- 23 December: **ISM weeks 1 to 8 are complete**, with revision page and practice paper; the subject page names Opus 4.6. Whole-site tests and the link check passed. Only ML is left (order above), then assignment pages, the mid-sem section's `ai` line and the final checks.
- 23 December: the owner said "deploy all": commit d84ccce is live on gck.sh (MFML, DNN, ISM complete; ML partly). Deployed from a clean `git archive` copy, because a post was being written in the checkout. Later work needs a new word from the owner before it is deployed.
- 23 December: the owner confirmed the **ISM mid-sem is on 2 January 2027** (the lecture 1 handout with 26-12-2026 is wrong for it). The date is on the revision page. ML is on 3 January.
- ML order from here: week 6 posts 05, 06, 04, 07, 08, 03 (scoring a classifier is in 8 of 8 past papers), then week 8 posts 07, 08, 06, then weeks 4, 3, webinar, the pages, the revision page.
- ML week 6, for posts 06 and 07: the map's "post 05's M1" values are replaced by model A of post 05's ten-row table (6 positive, 4 negative). Threshold 0.5: precision 0.80, recall 0.667, specificity 0.75; 0.42: 0.857, 1, 0.75; 0.35: 0.75, 1, 0.50. AUC 0.875 for A, 0.542 for B. Post 06's cost question (FN 30, FP 85) needs its own data, because the mail story replaced the 1,000 patients.
- ML week 6 page: class gave threshold 0.85 and a staircase area of 0.60 for the tied-scores question; right is 0.93 and 0.56 (post 07). List it on the page under what was corrected.
- After the ML practice paper (08) exists: link it on the ML week pages 2, 5, 6, 7 and 8 where it is not named.
- ML week 8 page and ML revision page, on nearest neighbours: the course handout puts it in session 7, the official mid-sem list ends at decision trees, and none of 8 past mid-sems asked it. Say all three, and advise: know KNN by hand, leave the rest for the end-sem (the March 2026 end-sem asked a weighted vote with mixed column types).
- 23 December: ML weeks 6 and 8 complete. The ML revision page and practice paper come next, before the rest of weeks 3 and 4 (their topics already have pages, so links work).
- 23 December, 20:08: second deploy on the owner's word: commit 39662a6 is live (ML weeks 6 and 8, ML revision page and practice paper). All 307 pages answer. After a deploy wait about a minute before opening new pages: Cloudflare keeps an early "not found" for a while.
- ML week 3 page job: also look at 07 `construct`, `transform`, `onehot`, `depth` at 320.
- 23 December, evening: the owner restarts the Mac. The FACTS job for ML week-03/08 (the words of the textbook) was stopped for it: start it again (notes may be partly there; post 09 leaves "three kinds of target" to it). After the restart: start the local site again (`npm run dev -- --port 4322`; the page checks need it), delete any `src/content/**/9N-temp-*.md`, then go on one job at a time: 03/08, week 3 page, 04/06, 07, 08, 10, 11, 12, week 4 page, webinar 01, 03 to 06 and page, week 5 page, assignment-1, then ML's `ai` line and the final checks.
