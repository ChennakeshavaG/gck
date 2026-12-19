# Check: 05-why-deep-learning-and-how-a-network-trains.md

Line numbers are those of the post as checked (554 lines, prose about 2,850 words).

## Numbers redone (all correct)

- Neuron figure: 0.5 x 2 + 2 x 3 + 1 = 8. Caption, aria-label and drawn labels agree.
- Collapse: h = 3x + 1, y = 2h - 4 gives 6x + 2 - 4 = 6x - 2. Test 1: -(2x + 3) + 1 = -2x - 2.
- 224 x 224 = 50,176. Count figure: bar ratio 278.5 / 1.67 = 167, "about 170 times" fits.
- Worked chain (x = 1, y = 5, w1 = 2, w2 = 3): h = 2, y-hat = 6, E = 1; dE/dy-hat = 2,
  dE/dw2 = 4, dE/dh = 6, dE/dw1 = 6. Update with 0.05: w2 = 2.8, w1 = 1.7; h = 1.7,
  y-hat = 4.76, E = 0.24^2 = 0.0576. The grads figure shows the same values (1, 2, 6 on
  the nodes; 4 and 6 on the weights).
- Test 2 (y = 8): E = 4; slopes -4, -8, -12, -12; w2 = 3.4, w1 = 2.6; y-hat = 8.84,
  E = 0.7056. Correct.
- 0.5^10 = 0.000977, about 0.001. Vanish figure: bar widths are 360 x value, labels
  rounded correctly. 0.8^20 = 0.0115, "about 0.012, a hundredth" is right.
- PyTorch snippet: E = (3 x 2 x 1 - 5)^2 = 1, dE/dw1 = 2(6 - 5) x w2 x x = 6,
  dE/dw2 = 2(6 - 5) x w1 x x = 4. A 0-dimensional float tensor prints as `tensor(6.)`,
  so `print(w1.grad, w2.grad)` prints `tensor(6.) tensor(4.)`. (torch is not installed
  here, so this was worked by hand, not run.)
- Boundary figure: every triangle on the left lies below the line y = 41.6 + 0.8(x - 12)
  and every square above it; on the right all squares are within the circle (r = 30) and
  all triangles outside it (distance about 46).

## The writer's corrections (all correct)

- Order of updates: all slopes are worked out backward, then every weight is changed at
  once (line 110, line 146). Right; the lecture's "update H_N, then H_(N-1)" is loose.
- Libraries: PyTorch and TensorFlow (line 161) in place of scikit-learn. Right.
- Small networks on the chart: "with little data a network has no advantage" (line 47).
  Right; the lecture's "even a small network increases performance many fold" overstates
  the chart.
- Chain rule vs partial derivative: separated and both defined (lines 120 to 126). Right.
- Vanishing gradient vs long-term dependency: the shrinking causes the difficulty with
  long-term dependencies (line 157). Right. See F for post 02, which conflates them.
- Bias as w0 on x0 = 1, sum from 0 to n (lines 72 to 76). Right.

## A. Facts

1. Line 38: "Data like the left panel is called linear". The standard term is
   **linearly separable** (data itself is not linear or nonlinear; a boundary is).
   Fix: "Data like the left panel is called linearly separable: ... Data like the right
   panel is not, and the boundary has to bend." Keep "nonlinear" for the boundary.
2. Line 20: "A model that gives each feature one weight of its own has no good way to use
   50,176 pixels, because a single pixel says almost nothing." A network's first layer
   also gives every pixel a weight (one per neuron), so a careful reader will object. The
   point is that one weighted sum of pixels is a single straight-line rule.
   Fix: "A model that adds up the pixels with one weight each, a single weighted sum,
   cannot pick out shapes, because a single pixel says almost nothing on its own."
3. Line 78: "The weights and biases ... Training starts them at small random values."
   Biases are usually started at 0; only the weights need to be random (the symmetry
   argument in the next sentence is about weights). The lecture says only weights.
   Fix: "Training starts the weights at small random values (biases often at 0)."
4. Line 108: "This method is called backpropagation" comes after "Then the network runs
   forward again and the error is measured again", so the name attaches to the whole
   loop. Backpropagation is the backward pass that works out the slopes; gradient descent
   does the change (as line 180 says correctly). Fix: move the naming sentence to right
   after "...the weights between the input and the first hidden layer."
5. Line 47: "a larger (deeper) network". Larger can mean wider as well as deeper; the
   speaker notes say "larger (meaning deeper)", but as machine learning it is loose.
   Fix: "a larger network (more neurons and layers)". Minor.

## B. Missing

1. Kept question 00:52:10 (the chain rule is needed before the Mathematical Foundations
   subject reaches calculus) is answered only implicitly by the refresher. Fix: one
   clause at line 118, "and the refresher below covers what is needed before calculus
   is reached there." Minor; acceptable as is.
2. Slide 15 "Advanced analytics can be applied" is not in the table (line 55). Trivial;
   add "advanced analytics" to the Algorithms row if every slide item must appear.

Otherwise complete: the three reasons, the chart, why now, the neuron and its two forms,
random weights, 02:07:59 (a line never bends), backpropagation order, 01:58:30 and the
black box, 00:48:58 / 00:49:55 (maths needed: partial derivatives, chain rule, matrices
and dot products), vanishing gradient, libraries, by hand to learn.

## C. Order of terms

1. Line 157: **vanishing gradient** is named, but "gradient" is never said in this post:
   the post says "slopes" throughout. Fix: at line 126, "the list of all these partial
   derivatives is the **gradient**" (one clause), so "vanishing gradient" reads.
2. Line 112 and line 146: the learning rate ($\alpha$) gets no reminder. Fix: at line 146,
   "a learning rate (step size) of $\alpha = 0.05$".
3. Line 157: "long-term dependencies" with no one-line reminder of what one is (post 02
   defines it). Fix: "long-term dependencies (an answer that depends on an item far back
   in a sequence)".
4. Lines 7 and 101: "hidden layer" has no link to post 01, and line 108 "the forward
   pass" has no link either (post 01 defines both). Fix: link the first "hidden layers"
   to 01 ("A network is built in layers").

## D. The reader

1. Line 120: the chain rule uses x, y, z with x depending on y on z, copied from the
   lecture. Eight lines later x is the input and y the right answer, the reverse roles.
   Fix: use u, v, w, or write it as $\frac{dE}{dw} = \frac{dE}{dh}\cdot\frac{dh}{dw}$
   with the 3 and 2 example.

### What could be shortened without losing a fact (about 150 to 200 words)

- Line 101, last two sentences ("In linear regression the slopes come straight from one
  equation. In a deep network most weights sit in hidden layers...") repeat line 7.
- Line 108, last sentence ("A solid arrow here means the forward pass...") repeats the
  caption.
- Line 112, second sentence ("Nothing in the data says what a hidden layer should hold,
  so no error is measured for it...") repeats line 108's first sentence; line 114 says it
  a third time and Test 4 a fourth. Keep it once in line 108 and once in 114.
- Line 38, last sentence ("Where a network gets its bend is the subject of ... below") is
  signposting; the heading does that job.
- Line 173, last sentence ("The slopes are the 6 and 4 of the worked example") repeats
  the code comment.
- Line 78, last sentence (fully connected layer) could move to line 64 and merge with
  "A network is built from neurons".
- Line 126: "[The gradient, worked out...] refreshes both in more detail" could be folded
  into the link text of the first sentence of the paragraph.

## E. Site rules

1. Lines 97 and 157: "Activation functions are taught properly in week 2" and "Ways
   around it come later in the course" refer to the course plan. If that counts as course
   administration, fix: "Activation functions get a post of their own" / drop the last
   sentence of line 157. (Post 01, the approved sample, has no such forward references.)
2. Line 78: the inline formula $h_\theta(x) = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$
   is long for a sentence at 320 wide. Fix: put it on its own between `$$` lines.

Otherwise clean: three front matter fields, no text blocks, no drawing with characters,
tokens only in figures, no names, all links use existing files or week 1 file names.

## G. Visuals

Clean. Every section with an idea has its figure before the explanation; all nine
figures are 300 units wide (labels 11.2 px at 375, 9.2 px at 320); no overlapping labels
found in the code; each figure carries one idea. Two labels are long for the figure check
("a 224 by 224 image: 50,176 pixels", "backward: correct the weights") but fit within the
viewBox. The backprop figure has three hidden layers while Test 6 asks for two: fine.

## F. Overlap

1. Post 02, line 82: "In training the same problem is called the vanishing gradient"
   equates long-term dependency with the vanishing gradient, which this post (correctly)
   treats as cause and effect. Fix in 02: "In training the cause is the **vanishing
   gradient**: ...".
2. **backpropagation** and **weights and biases** are bolded as definitions in 04 (lines
   174, 176) and again here (lines 70, 108); the shared-terms table gives them to 05.
   Fix in 04: drop the bold and keep the one-line pointer to 05.
3. Otherwise no long repetition: 01 and 04 only point to this post.

## Unsure

- Whether "taught in week 2" / "later in the course" breaks the no-course-administration
  rule, or is an allowed pointer.
- The PyTorch output was not run (no torch here); the print format `tensor(6.)` is from
  knowledge of PyTorch's repr.
- Whether "linear data" was a deliberate choice to match a later post's wording.
