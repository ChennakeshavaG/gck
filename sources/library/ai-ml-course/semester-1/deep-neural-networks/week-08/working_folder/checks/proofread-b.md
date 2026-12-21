# Proofread, week 8, second half (posts 06 to 10)

Checked 2026-12-21. Read only: no post was edited and no code was run.

Files read in full (prose, figure code, captions, aria-labels, demo code, every Answers aside):

- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn.md`
- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels.md`
- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception.md`
- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns.md`
- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for.md`

Also read: the brief, the ln skill (reader, questions, Step 3), plain-writing SKILL.md, both
CLAUDE.md files, the topic map sections for posts 06 to 10, the transcript at the kept
questions (01:18:01, 01:44:15), and `materials.md` set A problems 5, 6 and 11 to 15.

What was checked and found right, so it need not be checked again: every number, sum,
ratio and percentage in the five posts, figures, demo and answers was redone (all agree,
including VGG-16's 138,357,544, AlexNet's 62,378,344 and 58,631,144, the Inception 391.8M
and 119.2M, the demo's crossing at c = 155, 39x and 1.24x, the whole-loop numbers 4.5,
0.875, 0.852, 0.1602 to 0.1593, and filter B's gradient being positive on six weights).
Every internal link points at a file that exists, every link text matches the target's
title, and every `#anchor` matches a heading (or a figure id, `#fig-grow`). No em or en
dashes, no mention of the lecture, the class, the slides or the exam, every title has
`[Draft] `, front matter has only title, date, description. Every set A problem the map
gives these posts (5, 6, 11 to 15), the exit quiz, slide 100, the board example and the
kept questions 01:18:01 and 01:44:15 are present.

## 06-counting-parameters-in-a-cnn.md

- Lines 118, 120, 165, 166 (tables): `$(3 \times 3 \times 16 + 1) \times 32 = 4{,}640$`, `$(3 \times 3 \times 32 + 1) \times 64 = 289 \times 64$` and the like render at 28 to 32 characters inside a three-column table, past the ~28 limit for a formula on a phone. Fix: move the working out of the formula, for example "conv 3 by 3, 32 filters" with `$145 \times 32$` in the cell, or split the cell into working and result. **check** (depends on how the table renders at 375; KaTeX does not wrap).
- Line 161: "The shapes are the ones worked in [Stride, padding ...](#the-shape-after-each-of-five-layers)". That section's network has a third convolution (128 filters, 8 by 8 by 128) and no fully connected layer; only its first four shapes are this network's. Fix: "The first four shapes are the ones worked in ...". **check** (true for the shapes used, but a reader who follows the link meets a different network).

## 07-how-a-cnn-learns-its-kernels.md

No findings. All worked values (37, 47, 67, 77; the bias 10; the updated kernel; the input gradient grid; both pooling gradients; the whole loop and both Test yourself answers) agree with the figures and were recomputed.

## 08-one-by-one-convolution-and-inception.md

No findings. Spelling is consistently -ize here (normalization, factorized). The demo's described controls, colours and the key match its code.

## 09-residual-connections-and-famous-cnns.md

- Line 125: "The second column shrinks $F$ to zero". The table's columns are Step, "$F$ as given" and "$F = 0$", so the second column is "$F$ as given"; the `F = 0` case is the third. Line 134 then says "The first column adds value by value", meaning "$F$ as given", which is also off by one. Fix: line 125 "The last column shrinks $F$ to zero"; line 134 "The middle column adds value by value" and "In the last column". **certain**
- Lines 222 to 224: "Each map has $56 \times 56 = 3{,}136$ positions, and biases are left out:" is followed by a new lead-in paragraph, "For one output position:", so the first colon introduces nothing. Fix: end line 222 with a full stop: "... and biases are left out." **certain**
- Line 344 (answer 2): "$0.6^{30} \approx 2.2 \times 10^{-7}$, about a five-millionth." $1 / (2.2 \times 10^{-7})$ is about 4.5 million, so the value is nearer one in 4.5 million. Fix: "about one in 4.5 million" (or "about a five-millionth" becomes "under a four-millionth"). **check** (a loose rounding, but the post elsewhere rounds closely).
- Spelling within the post mixes -ise and -ize: "optimise" (lines 92, 358), "optimisation" (line 324) against "regularized" (298), "regularize" (307), "regularization" (358) and "normalization" (55, 121, 158, 160, 181). Fix: pick one; with the house style British, "regularised", "regularise", "regularisation", "normalisation", or keep -ize throughout and write "optimize", "optimization". **check** (the owner's call which; week 5 headings use "Regularization", so -ize may be the course's choice).

## 10-transfer-learning-and-what-cnns-are-used-for.md

- Lines 11, 46, 82, 252 (and the `strategies` figure and `grid` figure): "Training from scratch means starting every weight at random" (line 11), but the post then uses "train from scratch" for a case that may start from pre-trained weights: caption line 46 "training from scratch every layer, from a random start or from pre-trained weights", line 82 "train from scratch, meaning every layer retrains ... pre-trained weights may still be the starting point", and the figure label "random or pre-trained start". Starting from pre-trained weights and training every layer is the post's own definition of fine-tuning (line 51). Fix: call the large-and-different cell "train every layer" (or "retrain all layers"), and say in line 82 that this may start at random (from scratch) or from pre-trained weights; change the figure row label and the grid cell to match. **certain** (the two definitions contradict; the slide's own name for the cell is "train from scratch", so the owner may prefer to keep the name and drop "or from pre-trained weights").
- Line 46 with the heading at line 42: the heading says "Three ways to reuse it" and the caption says "The same network four ways"; the fourth row (from scratch) is not a way of reusing. This follows from the finding above; if the fourth row stays, the caption could say "Three ways to reuse a network, and training every layer, for comparison". **check**
- Line 79: "500 images are enough for a head of a few thousand weights". The post works out this head at line 62: $2048 \times 5 + 5 = 10{,}245$ parameters. Fix: "a head of about ten thousand weights". **certain**
- Line 105 (table): "face recognition | a face | whose face it is" links to [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/). That post covers face detection (Viola-Jones, finding where faces are), a different task from saying whose face it is. Fix: drop the link, or add a row "face detection | a photo | a box round each face" with the link (to `#kernels-as-patterns-finding-a-face`). **certain**
- Line 107: "image generation (GANs, VAEs)". Neither term is explained. GAN was named once in week 1 post 03 (`week-01/03-data-features-and-labels`, "generative adversarial network (GAN), which comes in a later course"); VAE appears nowhere in the Library. Fix: "image generation (generative adversarial networks, GANs, and variational autoencoders, VAEs, both later in the course)", or drop the brackets. **check**
- Line 123: "each epoch sees slightly different copies" uses "epoch" with no reminder; it is defined in week 5 post 05 ("an epoch is one pass through all the training rows"). Fix: "each epoch (one pass through the training set) sees ...". **check** (minor; the term is from earlier weeks)
- Spelling within the post mixes -ise and -ize: "recognises" (123), "standardise" (127), "practise" (142) against "regularization" (135, 136, 171) and "normalization" (137, 140). Same choice as in post 09. **check**

## Count

| File | Findings | certain | check |
| --- | --- | --- | --- |
| 06-counting-parameters-in-a-cnn.md | 2 | 0 | 2 |
| 07-how-a-cnn-learns-its-kernels.md | 0 | 0 | 0 |
| 08-one-by-one-convolution-and-inception.md | 0 | 0 | 0 |
| 09-residual-connections-and-famous-cnns.md | 4 | 2 | 2 |
| 10-transfer-learning-and-what-cnns-are-used-for.md | 7 | 3 | 4 |
| total | 13 | 5 | 8 |

## Could not decide

- -ise or -ize: posts 09 and 10 mix them; post 08 is all -ize; week 5 headings and link titles use "Regularization". The owner should choose one for the course, then posts 09 and 10 follow it.
- "Train from scratch" in post 10: keep the slide's name for the large-and-different cell and make it mean a random start only, or rename the cell. Either fixes the contradiction.
- Table formulas in post 06: whether a KaTeX formula of about 30 characters inside a three-column table causes sideways scroll at 375 can only be seen in a browser, which this check did not run.
- The canvas demo in post 08 (and the week 7 demo it resembles) writes hex colours "chosen for the dark canvas". This looks like the site's practice for canvas demos, so it is not listed as a finding.
