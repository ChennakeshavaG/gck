# Proofread: DNN week 7 (2026-12-21)

Files read in full (prose, figure code, captions, aria-labels, demo code and text, every Answers aside):

- `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss.md`
- `.../week-07/02-backpropagation-through-the-2-3-2-network.md`
- `.../week-07/03-gradient-flow-and-the-derivatives-to-remember.md`
- `.../week-07/04-why-images-need-a-different-network.md`
- `.../week-07/05-convolution-by-hand.md`
- `.../week-07/06-how-a-cnn-is-built.md`
- `.../week-07/index.md`

Also read: the brief, the ln skill sections it names, the plain-writing skill, `src/content/CLAUDE.md`,
and the week-07 `topic-map.md` sections for each post. I checked the kept questions against
`transcript.md`.

What was checked and found right:

- Every number in the posts, tables, figures, captions, aria-labels and answers was recomputed:
  forward pass, loss, all 17 gradients, the update table and the forward pass after it (loss 0.518),
  the activation and loss derivative tables, the softmax example, every Test yourself answer, the
  parameter counts (20, 3,072, 150,529,000, 1,792, 640, 456, 3,073,000, 84,000 to 1), the
  flattening indices (2,026, 2,027, 2,250), the pooling results, and the bar lengths in the log-scale
  figures. All agree.
- Every internal link resolves to an existing post, and every `#anchor` matches a heading or a
  figure name in its target.
- None of the posts has an em dash or an en dash. All titles start with `[Draft] `, and the front
  matter uses only the allowed fields. The posts do not mention the lecture, the class or the exam.
- The kept questions from the topic map are all covered in the posts.

## 01-a-2-3-2-network-forward-pass-and-loss.md

- L11, "The network here differs in two ways, and the table puts them side by side." The table
  below has four rows that differ (task, hidden activation, loss, vector layout), and the text
  later explains the layout change as well. Fix: "The network here differs in two main ways, the
  activation and the loss; the table sets these beside the smaller changes." **check** (the
  task row follows from the loss and could count as part of it, but the layout row is a third
  change).

## 02-backpropagation-through-the-2-3-2-network.md

- L135, link text "[Matrices and row operations]" for the MFML post whose title is "Writing a
  system as a matrix, and the three row operations". Post 01 (L72) links the same post as "Writing
  a system as a matrix". Fix: "[Writing a system as a matrix]". **check** (the link works, but the
  two posts use different link text for the same target).
- L76, "the backward pass costs about as much as the forward pass and a whole training step about
  two forward passes, about three by a closer count of the matrix products". It is unclear which
  quantity the "about three" belongs to: it could be read as the cost of the backward pass. Week 6
  says that the step costs about three by the closer count. Fix: "...and a whole training step
  about two forward passes (about three by a closer count of the matrix products, which puts the
  backward pass at about two)". **check** (the meaning is right; only the attachment is ambiguous).

## 03-gradient-flow-and-the-derivatives-to-remember.md

- L565 (figure `softmax`, aria-label), "four classes with logits 2.0, 1.0, 0.1 and -1.0 ... The
  gradient p minus y is ...". The prose and caption call these "scores" and "the error at the
  output". Fix: "with scores 2.0, ..." and "The error p minus y is ...". **check** (both terms are
  correct; only the figure's text alternative disagrees with the prose).

## 04-why-images-need-a-different-network.md

- L13 caption and figure `image-shape`, "a colour image of the same size is three, red in front,
  then green, then blue. The outlined pixel is red: a high number in the red grid and low ones in
  the other two." The three drawn grids carry no R, G or B label and no numbers. The values appear
  only in a side note ("one pixel: red 230, green 30, blue 20"), so the figure does not show which
  grid is which. Fix: label the three stacked grids R, G and B (or move the side note's values
  into the outlined cells). **check**
- L238, "storing a two-dimensional Java array `pixels[r][c]` in a flat array,
  `flat[(r - 1) * 224 + c]` when rows and columns are counted from 1". Java arrays start at 0, so
  as Java this expression leaves `flat[0]` unused and is off by one from what a Java programmer
  would write. The 2,026 in the text is a 1-based input number, not a Java index. Fix: "...in a
  flat array, `flat[r * 224 + c]` with r and c counted from 0. Counting rows, columns and inputs
  from 1, as here, pixel (r, c) becomes input $(r - 1) \times 224 + c$." **check** (the numbers
  are right as 1-based positions; only the Java framing is off).

## 05-convolution-by-hand.md

- L305, "That is a second, smaller effect, and most of it comes from pooling, not from the
  convolution." Pooling is not explained anywhere in this post. Post 06 explains it, and post 06
  is linked one sentence earlier but not for this term. Fix: "...most of it comes from pooling, a
  step that shrinks each map by keeping one number per small block ([How a CNN is built](...)),
  not from the convolution." **check**

## 06-how-a-cnn-is-built.md

- L17, "- Hierarchical features: simple features are found first...". The other two bullets
  ("**Translation invariance:**", "**Local patterns:**") are bold, and this one is not. Fix:
  "- **Hierarchical features:** simple features...". **certain**
- L186 (demo `start` settings), `f2: 1, n2: 4`. SIZES[1] = 3 and COUNTS[4] = 12, so the demo
  opens with conv 2 as twelve 3 by 3 filters. It shows 12 x 12 x 12, then 6 x 6 x 12 and a flatten
  of 432. The prose just above traces sixteen 5 by 5 filters (10 x 10 x 16, then 5 x 5 x 16).
  A reader who checks the demo against the text finds different numbers. Fix: `f2: 2, n2: 5`,
  which gives 10 x 10 x 16, 5 x 5 x 16, 2,416 parameters in conv 2 and a flatten of 400.
  **certain** that the two disagree; **check** whether the different start was intended.
- L174, "A fully connected layer of 120 neurons and an output of 10 scores, one per class, end the
  network. This is a network of LeNet's shape". LeNet-5 has two fully connected layers after the
  convolutions, 120 and then 84, before the output of 10. Fix: either add the 84 ("fully connected
  layers of 120 and 84 neurons and an output of 10") or say "close to LeNet's shape". The figure
  caption (L165) and the aria-label would change to match. **check** (the week 8 post traces LeNet
  in full, so a loose likeness may be intended).
- L144, link text "[XOR and the activation function]". The post's title is "XOR, the limit of one
  line, and the activation function", and post 01 (L84) uses the full title. Fix: "[XOR, the limit
  of one line, and the activation function]". **check** (minor; the link works).

## index.md

- L25, L38 to L44, L55: "Pages 04 to 06", "(page 01)" ... "(page 06)", "the four derivatives of the
  losses on page 03". The brief lists "post 03" style references as wrong references. Here they sit
  in the owner-facing notes, where links or titles would be the usual form. Fix: name the posts
  (for example "the loss derivatives in How gradients shrink with depth"). **check** (the week
  page's notes may be allowed this shorthand).
- L30, "(about P/2 as the class notes give it)". P is not defined on the page. Fix: "(a speed-up
  of about P/2 over nudging each of the P parameters, as the class notes give it)". **check**

## Count

| File | Findings |
| --- | --- |
| 01 | 1 |
| 02 | 2 |
| 03 | 1 |
| 04 | 2 |
| 05 | 1 |
| 06 | 4 |
| index | 2 |
| Total | 13 (2 certain, 11 check) |

## Could not decide

- Whether the 06 demo was meant to open on different settings from the worked network (see
  above).
- Whether "of LeNet's shape" without the 84-neuron layer is an accepted simplification.
- Whether "page 0N" shorthand is acceptable on the week page.
- The canvas demos write hex colours directly (for example `'#e6e6ee'`, and `'#ff4d6d'` in 06).
  The comments say this is deliberate for the dark canvas, and other weeks seem to do the same,
  so this is not listed as a finding.
