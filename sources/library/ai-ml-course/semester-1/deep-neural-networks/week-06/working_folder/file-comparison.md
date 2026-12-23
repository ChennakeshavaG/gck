# Files compared with the posts: DNN week 6

Compared with posts 01 to 06 as they stood on 2026-12-23. The numerical deck was worked in the
week 7 class, so week 7's posts 01 to 03 were read against it too.

## Files read

- `module5-dfnn.pdf`, 67 pages, through `slides.md`: the main deck, from linearity to best practices.
- `module5-dfnn-numerical.pdf`, through `materials.md`: a 2-3-2 network worked in full, gradient
  flow, three sizing problems, and the derivatives of activations and losses.
- `dfnn-class-notes.pdf`, through `materials.md`: the 2-3-2-1 network, forward, backward, update.
- `neural-modelling.docx`, through `materials.md`: one neuron trained by hand, an XOR network, and
  why a bias is needed.

## Where each numerical is worked

Every problem type in the files is worked in a post.

| Problem | Pages | Post |
| --- | --- | --- |
| 2-3-2 forward pass, ReLU then sigmoid | numerical 3 to 12 | week 7 post 01 |
| Forward and backward computational graphs | numerical 13, 27, 31 | week 7 posts 01, 02 |
| BCE of two outputs, 0.560 | numerical 14 to 17 | week 7 post 01 |
| Backward pass of the 2-3-2 network | numerical 17 to 26 | week 7 post 02 |
| One update, learning rate 0.1 | numerical 28 to 30 | week 7 post 02 |
| Gradient size over four sigmoid layers: 1, 0.2, 0.04, 0.008 | numerical 33, 34 | week 7 post 03 |
| Three "design a network" sizing problems | numerical 36 to 41 | week 6 post 06 |
| Derivatives of the sigmoid and of tanh | numerical 44 to 52 | week 4 post 03; week 7 post 03 |
| Softmax of (1, 2, 3) | numerical 48 | week 7 post 03, question 6 |
| Values and slopes at 2.0, -1.5, 0.8, -0.3 | numerical 53 to 56 | week 7 post 03; week 6 post 05 |
| Softmax, loss and error for four classes | numerical 57 to 61 | week 7 post 03 |
| Derivatives of MSE, MAE, BCE, cross-entropy, with numbers | numerical 64 to 76 | week 7 post 03 |
| 2-3-2-1 forward pass and 20 parameters | class notes | week 6 post 03 |
| 2-3-2-1 backward pass and update | class notes | week 6 post 04 |
| Counts 331 and 235,146 | class notes | week 6 post 03 |
| One neuron trained by hand | docx | week 6 post 02 |
| XOR with a hidden layer | docx | week 2 post 05 on all four rows; week 6 post 01, question 3, with the docx's weights |
| y = x + 3 needs a bias | docx | week 2 post 01, with other numbers |

## Missing

Nothing in the files is a `must`.

The past papers ask for a two-layer network in NumPy, with a ReLU hidden layer. Post 04's loop has
sigmoid neurons and squared error only. The version to add is written out in week 7's comparison
file, because week 7 post 02 holds the numbers that check it.

Small:

- docx, XOR table: question 3 of post 01 traces only the input (1, 1). The other rows, for the
  answer: with $z_1 = 20x_1 + 20x_2 - 10$, $z_2 = -20x_1 - 20x_2 + 30$ and
  $z_3 = 20h_1 + 20h_2 - 30$, the input (0, 0) gives $-10$, 30, $-10$; (0, 1) and (1, 0) give 10,
  10, 10; (1, 1) gives 30, $-10$, $-10$. The outputs are 0, 1, 1, 0.

## Differs

- Main deck, slides 32 and 35: divides by the batch size twice. Post 04 is right to divide once.
- Main deck, slide 10: the definition of a linear function has its quantifier the wrong way round.
  Post 01 is right.
- Main deck, slides 12 and 52: Leaky ReLU is marked zero-centred, and one "avoid when" cell says
  never. Post 05 is more careful. Right.
- Numerical p 17: drops the one half of the averaged BCE when it starts the backward pass. Week 7
  post 02 says so and explains it. Right.
- Numerical pp 39 and 41: the parameter counts are wrong. The right ones are 109,386, 52,650,
  12,730 and 677,381, as in post 06. The third example also breaks the deck's own rule of at most a
  fifth of the examples; post 06 is right.
- Numerical p 58: the third softmax value is printed as 0.096. Unrounded it is 0.0954, so 0.095. The
  loss is 1.449. Week 7 post 03 is right.
- docx: says the activation passes through the origin without a bias. It is the weighted sum that
  does. Week 2 post 01 is right.
- docx: puts 1/(2n) before the squared error where the posts use 1/2 for one example. The same for
  n = 1.
- Class notes: use b for a layer's bias and for a neuron of layer B. The posts write the bias as
  $\beta$.

## Settled questions

- The 2-3-2-1 network has 20 parameters (class notes p 3).
- The output weight from the second neuron of layer B is $-0.3$, and that layer's second bias is
  $-0.05$ (class notes p 6).
- The speed-up of backpropagation is about P/2 (class notes p 5, main deck slide 38).
- The output 0.577 is read as class 1.
- The two sizing rules are only in the numerical deck, so "rough guides" in post 06 is fair.

## Still open

- The letter for the batch size, $m$ or $B$: the owner's choice.
- The values after 10, 50, 100 and 500 updates are not in the files. They were computed for the post.

## Extra practice

None beyond the XOR rows above.
