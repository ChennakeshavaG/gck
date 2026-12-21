# Proofread: DNN week 1 (2026-12-21)

Files read in full (prose, figure code, captions, aria-labels, answers):

- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/index.md`
- `.../week-01/01-what-deep-learning-is.md`
- `.../week-01/02-a-tour-of-the-networks-in-this-course.md`
- `.../week-01/03-data-features-and-labels.md`
- `.../week-01/04-how-a-model-learns-from-its-error.md`
- `.../week-01/05-why-deep-learning-and-how-a-network-trains.md`

Also read: the brief, `ln/SKILL.md` (the three named sections), `plain-writing/SKILL.md`,
`src/content/CLAUDE.md`, `working_folder/topic-map.md`, and the `[Q]`/`[A]` lines of
`working_folder/transcript.md`. Every link target was checked for existence and title.

Every calculation was redone: the pooling figure and Test yourself 2 (02), stride counts,
150,528 and 150 million, 3,072 and 784, the house-table counts (03), MSE 0.047, RMSE 0.216,
BCE 0.105 / 0.223 / 0.164 / 2.303 / 1.498, Test yourself 1 (04), the neuron (8), the
collapse 6x - 2, the backprop chain (both the worked one and the y = 8 answer), 0.5^10,
0.8^20, the PyTorch output, and the positions on the timeline, BCE, MSE, holdout, count and
vanish figures. All agree except where listed below.

All kept questions in the topic map appear in their posts (post 02: 00:35:57, 00:40:12,
00:42:53, 00:44:10, 02:12:14; post 04: 01:55:49 to 02:04:41; post 05: 00:48:58, 00:49:55,
00:52:10, 01:58:30, 02:07:59). No em or en dashes, no `==` markers, all titles carry
`[Draft] `, front matter has only allowed fields.

## index.md

No findings.

## 01-what-deep-learning-is.md

- **check** L18 and L147 of post 02: the same post (ML week 4/09, title "Fitting too little and too much: bias, variance and overfitting") is linked as "Bias, variance and overfitting" here and as "Fitting too little and too much" in post 02. Neither is wrong, but the two halves of one title are used. Fix if wanted: use the full title, or the same half, in both.

## 02-a-tour-of-the-networks-in-this-course.md

- **certain** L13 caption "The mid-semester exam covers sessions 1 to 8." and L221 figure label "mid-sem exam" (also in the aria-label, L201): a mention of the exam inside a post (brief item 8). The Course notes on the week page already say this. Fix: drop the last sentence of the caption, and replace the label with a plain divider or "first half / second half" if the line is kept; or ask the owner whether the course plan figure may keep it.
- **certain** L94 "the **memory cell**, which changes only through three gates": the output gate does not change the memory, it reads it (the post's own caption at L98 says so: "The forget gate and the input gate change it, and the output gate reads it"). Fix: "the **memory cell**, which is controlled by three gates: two change it and one reads it."
- **certain** L176 (What to remember) "changed only through the forget, input and output gates": same slip. Fix: "changed only through the forget and input gates, and read through the output gate."
- **certain** L153 caption "Filled dots are ideas this course teaches." with AlexNet drawn as a hollow dot (L521) and listed in the aria-label (L481) as "not taught as topics: AlexNet 2012": week 8 teaches AlexNet (`week-08/index.md` L18 "trace LeNet-5, AlexNet, VGG and ResNet"; also `week-08/03` and `week-08/09`). Fix: make the AlexNet dot `timeline-on` with `fig-text` labels, and move "AlexNet 2012" to the filled list in the aria-label, leaving "GANs 2014 and ChatGPT 2022" as hollow.

## 03-data-features-and-labels.md

- **check** L4 description "which gives an image tens of thousands of features": the post's own figures give 50,176 for a grey image but 150,528 for a colour one, which is over a hundred thousand. Fix: "which gives an image tens or hundreds of thousands of features".
- **check** L94 "the generative adversarial network (GAN), which comes in a later course": on this site "the course" is the two-year programme and the post elsewhere says "later in the course" to mean later in this subject (L61). GANs are not in this subject's 16 sessions, so the intended sense is probably "a later subject". Fix: "which comes in a later subject" (confirm with the owner that a later subject covers GANs; if not known, "which this subject does not cover").
- **check** L46 link text "Why linear algebra": the target's title is "Why machine learning needs linear algebra". Fix: use the full title.

## 04-how-a-model-learns-from-its-error.md

- **certain** L101 link text "Batch, stochastic and mini-batch gradient descent": the target (ML week 4/06) is titled "Closed form or gradient descent, and three ways to descend". Fix: "([Closed form or gradient descent, and three ways to descend](...))", or "(the section "What one update reads: all rows, one row, or a few" in [Closed form or gradient descent, and three ways to descend](...))".
- **check** L77 link text "Why the residuals cannot simply be added" points at "The cost function": it is a heading inside that post (L31 there), but it reads as a post title. Fix: "(the section "Why the residuals cannot simply be added" in [The cost function](...))", matching how L101 names "the section on stopping".
- **check** L40 link text "Judging a model and the workflow": the title is "Judging a model, and the machine learning workflow" (post 02 L114 uses the full title). Fix: use the full title.
- **check** L127 "MSE gives a loss surface with flat stretches where training stalls": "loss surface" is used without explanation. Fix: "MSE gives a loss surface (the loss plotted against the parameters) with flat stretches where training stalls."
- **check** L173 answer 2, inline formula "BCE $= (2.303 + 0.693) / 2 \approx 1.498$" renders to about 29 characters, over the 28-character limit for a phone. Fix: put it on its own between `$$` lines, or split: "BCE is their mean, $2.996 / 2 \approx 1.498$."
- **check** L360 figure label "0.11" against prose L142 "0.105": the same loss shown at two precisions (0.105 rounds to 0.11, so not wrong). Fix if wanted: label "0.105" and "0.223" (L362 shows "0.22") to match the prose.

## 05-why-deep-learning-and-how-a-network-trains.md

- **certain** L20 "a typical table for machine learning has 200 to 500 columns" (also caption L17 "a table of 300 columns" and L212 "about 300 columns"): post 03 says a typical business table has "tens, or a few hundred at most" (03 L77, L140). The two posts disagree on what a typical table is. Fix: in 05 L20 "while a typical table for machine learning has tens to a few hundred columns"; the figure can keep 300 as the generous end, with the caption "a table of 300 columns, already large for a table, is a sliver...".

## Counts

| File | Certain | Check |
| --- | --- | --- |
| index.md | 0 | 0 |
| 01 | 0 | 1 |
| 02 | 4 | 0 |
| 03 | 0 | 3 |
| 04 | 1 | 5 |
| 05 | 1 | 0 |

Total: 6 certain, 9 check.

## Could not decide

- Whether the owner wants the exam line kept in the course plan figure of post 02 (it is a picture of the course, so it may be wanted there; the brief's rule says no).
- Whether a later subject in the programme covers GANs (03 L94).
- The 01/02 link-text pair and the shortened titles (03 L46, 04 L40) are style-level; listed so the owner can choose one rule for link text.
