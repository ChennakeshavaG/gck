# Whole-week check: DNN week 7

Checked 2026-12-20 against `transcript.md` (00:00:03 to 02:20:33), the week 6 numerical deck
typed out in `../../week-06/working_folder/materials.md` (pages 3 to 79), the approved
`topic-map.md`, and the six posts in
`src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-07/`. No CNN deck
exists, so the CNN half (posts 04 to 06) was checked against the transcript only. For repeats
and contradictions, weeks 1 to 6 of the subject were searched as well (week 6 read in the
relevant sections, weeks 1 to 5 searched by topic).

Decisions taken as settled: depth follows week 1 (layers that compute); "dead" means off for
every input; week 6 post 04 owns the derivation of the three rules; week 7 post 03 owns the
output-error table; week 7 post 05 owns parameter sharing and local connectivity; week 7
post 04 owns "flattened".

## Most serious first

1. **Contradiction, weeks 6 and 7: what level textures sit at.** Week 6 post 06 ("What depth
   buys") puts textures with the low-level features ("low-level features (edges, textures)",
   mid-level "simple shapes and parts"). Week 7 post 06 ("Features built in layers") puts
   them at mid level ("Mid-level features are textures and patterns"), which is what the
   week 7 lecture said (02:14:34). The same idea is also defined twice at length, in bold,
   with two names: "hierarchical representation" (week 6) and "hierarchical features"
   (week 7).
   Fix: week 6 post 06 keeps the general definition, since it comes first. Make the texture
   level agree in both (move textures to mid level in week 6, or say in week 7 that some
   write-ups count them as low level). Week 7 post 06 opens the section with a one-line
   reminder and a link to week 6 post 06, and keeps what is new: the second kernel and the
   receptive field.

2. **Contradiction, weeks 6 and 7: how Rule 1 is stated.** Week 6 post 04's list gives Rule 1
   as "$d_o$ is the output minus the target, times the slope of the output", written as
   $d_o = (o - t)\,f'(z_o)$, for any output. Week 7 post 02 says that exact short form
   "belongs to squared error" and gives Rule 1 as "the loss's slope at the output, times the
   activation's slope". Week 6 does qualify it two paragraphs later ("With
   $L = (o - t)^2/2$...") and in "Any loss: only Rule 1 changes", but the rule as listed reads
   as general.
   Fix: in week 6 post 04 (which owns the derivation), state Rule 1 in the general form and
   give "output minus target, times the slope" as its squared-error case. Week 7 post 02 then
   needs no change.

3. **Coverage gap, 01:44:09 to 01:46:18: the digit 8 as intensities.** The class showed a
   handwritten 8 as a grid of numbers, high where white and near 0 where black, and made the
   point that the shape can be read from the numbers alone. The map asked for "a small
   made-up grayscale digit 8 as intensities". Post 04's first figure is a blank 7 by 5 grid
   with one outlined red pixel; no digit, no intensities, and the prose never makes the
   "shape is in the numbers" point. The class also called this raw intensity grid "the
   feature map of the image", which clashes with post 05's meaning of feature map; nothing
   warns the reader.
   Fix: in post 04, fill the grayscale grid with made-up intensities that draw an 8 (or add a
   small figure), add one sentence that the digit can be read off the numbers, and one line
   that "feature map" is kept for a kernel's output (post 05).

4. **Repeat, week 7 posts 04 and 05: locality and parameter sharing.** Post 04's section "The
   fix: small patches, the same weights everywhere" teaches both ideas with their own figure
   and numbers (16 outputs sharing 9 weights against 576, "the count no longer depends on the
   size of the image"). Post 05's "Where the saving in weights comes from" teaches them again
   with a figure and a three-row table. Post 05 owns them.
   Fix: trim post 04's section to naming the two ideas in a sentence each and linking post
   05. Keep post 04's 6 by 6 figure if wanted, since post 05's question 7 uses it, but drop
   the second paragraph's worked count.

5. **Repeat, week 6 post 05 and week 7 post 03: activation slopes, tanh against ReLU, the
   exploding gradient.** Week 7 post 03's section "Why the sigmoid, and what tanh and ReLU
   change" restates what week 6 post 05 already teaches in "Many layers: a product of
   slopes", "Why ReLU helps" and "When gradients grow instead" (sigmoid at most 0.25, tanh 1
   only at $z = 0$, ReLU 1 when active, the exploding gradient set in bold). The activation
   table in post 03 also repeats week 6's range, zero-centred and use rows.
   Fix: week 6 post 05 keeps the general treatment. Week 7 post 03 keeps what is its own: the
   spectral norm, rule 2 in sizes, the 0.2-per-layer numbers, the weight-norm comparison
   (0.512, 3.375), the deck's worked slope table and the tanh derivation (which week 6 links
   to). Cut the "Why the sigmoid" prose to the weight-norm point, with "exploding gradient"
   as a linked reminder, not a bold definition. The slide 78 table can stay as the exam
   summary.

6. **Symbols: $l$ and $\ell$ in one post, and $\ell$ across weeks.** Post 03 uses $l$ for the
   layer ($\delta^{[l-1]}$, $W^{[l]}$) and $\ell$ for the loss of one example
   ($\partial \ell / \partial \hat{y}$). The two are hard to tell apart on a phone. Week 6
   post 03 and post 04 use $\ell$ for the layer ($W^{(\ell)}$, $\delta^{(\ell)}$).
   Fix: in post 03, write the per-example loss as $L$, as posts 01 and 02 do, or say once
   that $\ell$ there is a loss and not a layer.

7. **Repeat, week 7 posts 04 and 06: flattening.** Post 04 defines "flattened" (it owns the
   term) and explains it as Java array indexing, `flat[(r - 1) * 224 + c]`. Post 06 explains it
   again with a second figure and a second Java index formula, `c*H*W + y*W + x`. Week 1 post
   03 also shows an image laid out "row after row", unnamed.
   Fix: post 06 keeps its figure and the new point (several channels, and the order must be
   the same for every image) and links post 04 for the idea; the second index formula can go
   or shrink to one clause.

8. **Coverage, 00:47:56: the list of conceptual exam questions.** The class listed what may
   be asked: explain rules 1, 2 and 3 in words with an example; how the gradient is computed;
   why it needs to be computed; why the chain rule is needed; why $\partial L / \partial W^{[1]}$
   cannot be found directly. Post 02's "Finding one parameter's gradient" covers the
   one-parameter and one-or-two-neuron questions, and the chain-rule paragraph and test
   questions 4 and 6 cover parts, but the list itself is not stated, and "why the gradient is
   needed" is not answered as such. The map's heading 9 was "What an exam asks".
   Fix: add two or three sentences to that section listing the conceptual questions, each
   with a pointer to where the post answers it.

9. **Coverage, slides 28 and 29: $\alpha$ for the learning rate.** The deck writes $\alpha$; post
   02 writes $\eta$ and never says so. The map's conventions asked for one line. Week 6 post 05
   also uses $\alpha$ for leaky ReLU's slope, so a reader with the deck open may be confused.
   Fix: one clause in post 02's Step 5: "the deck writes $\alpha$".

10. **Symbols changed from week 6 that post 02 does not mention.** Post 02's notation note
    covers $d$ against $\delta$, $w_{ij}$ against $W_{kj}$, the Hadamard product and the
    carried error. It does not cover: week 6's target $t$ (week 7 $y$), activation $f$
    (week 7 $g$), and layer superscript $(\ell)$ (week 7 $[l]$). Post 01's table covers rows
    against columns and $\beta$ against $b$.
    Fix: add the three to post 02's note.

11. **Contradiction inside post 06: what gives tolerance to shifts.** The body says pooling
    removes small shifts and "for larger moves the network learns to recognise the object in
    many places, from training images". The "What to remember" bullet says "pooling and the
    final layers make the answer the same for small shifts".
    Fix: make the bullet match the body: pooling handles small shifts, training on objects in
    many places handles larger ones.

12. **Repeat inside week 7: the 1,792 count.** Post 04 works $28 \times 64 = 1{,}792$ in the text
    before its demo; post 05 works it in full with each factor explained. Post 05 owns it.
    Fix: post 04 gives the number and links post 05.

13. **Coverage, 01:39:32: how the class read the face filters.** The class read black as 0 and
    white as 1. Post 05 uses $-1$ and $+1$, which is the right reading for Haar-like features,
    without saying the class put it differently.
    Fix: optional, one clause in post 05.

## Coverage, stretch by stretch

| Time | What it holds | Where |
| --- | --- | --- |
| 00:00:03 to 00:03:12 | practice questions, CNN time, rule book, exam size; background question | week page |
| 00:03:12 to 00:06:16 | what differs from last week: ReLU and sigmoid, BCE | post 01 |
| 00:06:16 to 00:12:17 | matrices, shapes, bias questions, starting values, feature values | post 01 |
| 00:12:17 to 00:16:21 | forward pass, dead neuron | post 01 |
| 00:16:21 to 00:21:30 | computational graph, BCE loss | post 01 |
| 00:21:30 to 00:27:41 | goal, output error, blame analogy, chain rule question | post 02 |
| 00:22:33 | speak up, matters beyond the exam | week page |
| 00:27:41 to 00:33:18 | output gradients, bias gradient and $\theta_0$ | post 02 |
| 00:33:18 to 00:40:31 | three rules, hidden error, transpose, ReLU slope | post 02 |
| 00:40:45 to 00:44:53 | hidden gradients, backward graph | post 02 |
| 00:44:53 to 00:45:53 | the update | post 02 (deck's $\alpha$ not mentioned, item 9) |
| 00:45:53 to 00:52:09 | what to concentrate on, exam questions, coding remark | post 02 (conceptual list partial, item 8); exam size on week page |
| 00:52:18 to 00:56:34 | gradient flow, vanishing gradient | post 03 |
| 00:56:34 to 01:00:11 | additional reading: activation and loss derivatives, softmax problem, tables | post 03 |
| 01:00:11, 01:05:12 | closed book; break, attendance, who sets papers | week page |
| 01:09:49 to 01:20:33 | CNN motivation: parameter count, spatial relationship, dog's ear | post 04 |
| 01:21:06 to 01:24:14 | locality, patches, tiles | post 04 |
| 01:25:38 to 01:30:28 | 1 by 3 kernel on 5 by 5, "squeezing" | post 05 |
| 01:30:48 to 01:36:58 | who chooses the filter; text, sparse matrix, embeddings | post 05 |
| 01:37:28 to 01:38:30 | image classification | post 04 |
| 01:38:30 to 01:40:33 | face detection, black and white filters, face lock | post 05 |
| 01:40:41 to 01:41:47 | object recognition, confidence | post 04 |
| 01:42:05 to 01:44:09 | shape of a CNN, "scaled up" | post 06 |
| 01:44:09 to 01:47:10 | digit 8 as intensities, 0 to 255, RGB | post 04 in part (digit missing, item 3) |
| 01:47:24 to 01:49:34 | semantic gap, 800 by 600, 50 by 50, HD | post 04 (50 by 50 only in a figure) |
| 01:49:34 to 01:51:47 | 150,529,000 parameters, the plus 1,000 | post 04 |
| 01:51:47 to 01:55:14 | 1,792 parameters, 64 filters questions | post 05 |
| 01:55:14 to 01:57:15 | definition, why CNNs | post 06 |
| 01:57:15 to 02:02:41 | hierarchical features, second kernel, bird, breaking into tasks | post 06 |
| 02:02:57 to 02:09:13 | whole architecture, trade-off and PCA, flattening, output | post 06 |
| 02:09:13 to 02:11:33 | three properties, pooling | post 06 |
| 02:11:33 to 02:14:34 | filter sizes question, eyebrow, cat's nose | post 06 |
| 02:14:34 to 02:19:28 | hierarchical learning, 32 by 32 to 28 by 28 by 6, convolution against pooling, receptive fields, fully connected end | post 06 |
| 02:19:28 to 02:20:33 | ran over, CNNs continue | week page |

Deck pages: 3 to 16 in post 01; 17 to 31 in post 02; 33, 34, 44 to 61, 63 to 76, 78 and 79
in post 03 (page 49's softmax and cross-entropy simplification as a link to week 5 post 04;
pages 66, 69 and 73 as the MSE, MAE and BCE examples). Pages 36 to 41 go to week 6 post 06
by the map. Nothing assigned to this week is missing.

## Questions

Every `[Q]` is answered in a post or sent to the week page by the map: 00:09:06, 00:09:46,
00:10:19, 00:11:02 (post 01); 00:23:18, 00:23:58, 00:26:15, 00:30:45 (post 02); 01:30:48,
01:31:47, 01:34:38, 01:53:26, 01:54:19 (post 05); 01:51:10 (post 04); 02:02:23, 02:11:33,
02:16:47 (post 06). The instructor's questions at 01:10:32 and 01:12:00 are in post 04,
01:28:58 in post 05; 00:40:13 and 00:52:01 drew no questions. 00:00:59, 00:22:33 and 01:05:12
are on the week page. None is missing.

## Repeats with no change needed

- Bias as a weight on an input fixed at 1: week 2 post 02, week 7 posts 01 and 02. Short and
  linked; the class asked about it twice.
- The BCE and sigmoid cancellation: week 4 post 04 keeps the derivation, week 7 post 02 the
  numbers of this example, week 7 post 03 the table. Post 03 refers to post 02's numbers in
  one sentence. Fine as it is.
- Switched off, dead and dying ReLU: week 6 post 05, week 7 posts 01 and 02. Consistent with
  the decision, and each mention is short.
- The chain-rule product in post 02 against week 6 post 04's derivation: one equation and
  three sentences, linked. Fine.
- $\odot$: defined in week 6 post 04 (as the Hadamard product) and week 7 post 02; post 02
  names the link. Fine.
- Kernel, feature map, stride and pooling: defined in week 1 post 02, reminded in a sentence
  in posts 05 and 06 with links. The tiles correction is made in week 1 post 02 and post 04,
  which links it. Fine.
- Pixel range and channels: week 1 post 03 and post 04, linked. Fine.

## Contradictions checked and found consistent

- Depth: post 03 counts the four layers with weights and leaves the input out, as week 1
  post 01 and week 6 post 06 do. Post 02's 17 parameters and post 04's 20 for the 2-3-2-1
  network are right.
- ReLU's slope at 0 is 0 by convention in week 6 post 05 and week 7 post 02.
- Rows against columns, $\beta$ against $b$, $d$ against $\delta$, $w_{ij}$ against $W_{kj}$:
  each noted in post 01 or post 02, and week 6 post 04 notes the transpose back.
- Translation invariance in post 06 is kept apart from the softmax property of week 5 post 02.
- The $-0.021$ against the deck's $-0.022$ in post 02 is explained in the post and on the week
  page.

## Links

Every place where one week 7 post names another is a link, and every link in the six posts
points to a file that exists. Anchors checked: week 6 post 05 `#the-dying-relu-and-leaky-relu`,
`#when-gradients-grow-instead`, `#fig-slopes`; week 6 post 04 `#why-backpropagation-is-fast`;
week 4 post 04 `#the-gradient-and-why-the-update-is-so-simple`, `#why-not-squared-error`;
week 4 post 03 `#the-properties-and-the-slope-in-four-lines`; week 5 post 02 `#the-slope`,
`#computing-it-safely`; week 1 post 05 `#when-the-slope-fades-the-vanishing-gradient`. Nothing
to add.

## Unsure

- Whether week 6's lecture put textures at low level, which would decide which week changes
  in item 1.
- Figures were read from their source and labels, not seen rendered.
- Weeks 2 to 5 were searched by topic, not read in full; a repeat that uses different words
  could have been missed.
