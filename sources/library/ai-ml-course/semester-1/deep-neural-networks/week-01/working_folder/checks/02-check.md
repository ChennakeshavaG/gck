# Check: 02-a-tour-of-the-networks-in-this-course.md

Post: `src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course.md`.
Line numbers are the post's. Sources: transcript.md (00:12:28 to 00:15:08, 00:22:23 to
00:57:20, 02:09:22 to 02:13:16), slides.md (4, 17, 19 to 26), the handout's learning plan
(handout.docx, Part B), topic-map.md section 02.

Overall: the post is accurate and follows the topic map closely. Every number checked out.
All five of the writer's corrections are right. The problems below are small: one
notation clash, two loose sentences, a handout mismatch on session 14, and a few places
to trim.

## Numbers redone (all correct)

- 224 x 224 x 3 = 150,528 inputs. Times 1,000 hidden nodes = 150,528,000 weights, so
  "about 150 million" is right (plus 1,000 biases, which the post does not need to count).
- CNN figure: 8 - 3 + 1 = 6, so a 6 by 6 feature map; 2 by 2 pooling of 6 by 6 gives 3 by 3.
  The SVG matches: the image is 8 x 8 cells (x 8.5 to 78.5, y 28.5 to 98.5, 64 rects), the
  kernel and its dashed next position are 3 cells wide, one cell apart, the feature map is
  6 x 6 (36 rects), the pooled grid 3 x 3 (9 rects). The labels sit centred over each grid.
- Pool figure: blocks [1 3 2 8], [0 2 4 2], [5 1 0 2], [3 3 1 1]. Max 8, 4, 5, 3. Means
  14/4 = 3.5, 8/4 = 2, 8/4 = 2, 8/4 = 2. The figure and its alt text agree. The split lines
  at x 64.5 and y 78.5 fall on the block borders.
- Test question 2: blocks [2 0 4 6], [1 1 3 1], [0 0 2 2], [5 9 7 3]. Max 6, 3, 2, 9. Means
  3, 1.5, 1, 6. The answer is right.
- Test question 3: stride 1 gives 8 - 3 + 1 = 6 starts per axis, 36 positions, 6 by 6.
  Stride 2 gives starts 1, 3, 5 (7 would need columns 7 to 9), so 3 per axis, 9 positions,
  3 by 3. Right.
- BERT-base about 110 million parameters, GPT-3 175 billion: right.
- Timeline dates: 1943, 1958, 1969, 1974, 1980s, 1989, 1997, 2012, 2014, 2017, 2018, 2022 are
  all right. The dot positions match the axis exactly: 25 years = 111.8 units, so 1943 is
  at y 29.4, 1997 at 270.9, 2022 at 382.6, as drawn.
- Prices figure: 30 dots, 8.4 apart, from x 20 to 263.6; day 31 at 272. "29 more updates"
  (line 82) is right: after day 1 come days 2 to 30.
- RNN unrolled: $h_3 = f(f(f(h_0, x_1), x_2), x_3)$ is right. The Java loop is correct.
- LSTM cell figure: the highlighted cells are exactly the ones that changed since the row
  above (cells 1 and 4 after word 2; cells 2 and 3 after word 50).

## Writer's corrections (all right)

- CNN kernel movement (line 39): the lecture's 4 x 4 kernel visiting 16 tiles once
  (00:24:25) is replaced by a small kernel visiting every position, moving by a stride.
  Right. The remark that the "large tiles" picture fits a vision transformer better
  (line 123, 16 by 16 pixel patches) is right and a good touch.
- GPT uses the decoder (lines 123, 133): right. The lecture said "transformer encoders"
  (02:12:28).
- LSTM memory carried from step to step (line 86): right. The lecture tied the memory cell
  to layers (00:38:16 to 00:39:17).
- RNN memory (line 52): the lecture said an RNN "has no memory" (00:29:35). The post gives
  it a state that sums up what it has read. Right.
- Memory size fixed (line 106): a vector whose length is a hyperparameter. Right.

## A. Facts

1. **Line 108 clashes with line 65.** Line 65 sets up the difference "each layer had its
   own function; here one function is applied again and again". Line 108 then writes
   $h_2 = f(f(x))$ for two layers of a feedforward network, which in this post's own terms
   reads as the RNN case (one function used twice). Post 01 (line 98) warns that this
   shorthand is loose for exactly this reason. Fix: write $h_2 = f_2(f_1(x))$.
2. **Line 137: session 14 is said to cover choosing activation functions and tuning
   hyperparameters.** The handout's session 14 lists the goal of optimisation, its
   challenges, a review of gradient descent, momentum, Adagrad, RMSProp, Adadelta and Adam.
   It does not list activation functions or hyperparameter tuning. (The lecture said this
   at 00:48:06 about "the course", not that session.) Fix: drop the sentence, or say
   "the course also covers ...".
3. **Line 82: "In training the same problem is called the vanishing gradient".** These are
   two different things. A long-term dependency is a property of the task; the vanishing
   gradient is the training cause that stops a plain RNN from learning it. Post 05
   (line 157) says it correctly ("the same shrinking makes long-term dependencies hard").
   Fix: "In training, the cause is the vanishing gradient: ...".
4. **Line 137: "The last two sessions"** and **the plan figure** stop at session 15. The
   handout has 16 sessions; session 16 is a review of 1 to 15 (the lecture also says 16
   sessions, 00:53:48). Fix: "Sessions 14 and 15 apply to every family above", and add a
   plain "16 review" box to the figure or say in the caption that a review session follows.
5. **Line 127: BERT was pre-trained "on books and web text".** BERT was trained on a books
   corpus and English Wikipedia. Fix: "on books and Wikipedia".
6. **Line 148: "won ImageNet, the main contest in image recognition".** ImageNet is the
   data set; the contest is the ImageNet challenge. Fix: "won the ImageNet challenge, the
   main contest in image recognition".
7. **Line 35: a kernel with 9 weights** is right for the single-channel grid drawn, but the
   paragraph just before (line 28) is about a colour photo. On a colour image the kernel is
   3 by 3 by 3, 27 weights. Optional fix: add "(on a colour image, 3 by 3 for each of the
   three channels)".
8. **Plan figure caption (line 13): "The highlighted ones are the network families
   described below."** Session 13 (vision transformers) is described at line 123, and
   sessions 7 and 8 (deep CNNs, transfer learning) at lines 48 and 128, but they are not
   highlighted. Fix: highlight 13 (and 7, 8), or change the caption to "the families
   introduced in this post".

## B. Missing

1. Lecture 02:10:25: transformers are the building blocks of all large language models.
   Line 133 says ChatGPT is a transformer decoder but never uses the term "large language
   model". Fix: one clause at line 133, "ChatGPT is a large language model (LLM), a
   transformer decoder with many layers, ...".
2. Slide 17 items not on the timeline: Hebbian learning (1949), ADALINE (1960), deep belief
   networks (2006), GPT-3 (2020, named in prose only), TPU v6 (2024), AlphaGenome (2025).
   The lecture did not discuss them, so this is the owner's call. Deep belief networks
   (2006) is the one most worth a dot, as the start of the "deep learning" revival.
3. Handout session 10 includes the GRU, a lighter gated RNN. Optional: name it in one
   clause after the LSTM gates.
4. No worked number for convolution itself. Pooling gets numbers; the multiply-and-add of a
   kernel over a patch is only told (line 35). A tiny example (a 3 by 3 patch, a 3 by 3
   edge kernel, one sum) would match how the reader learns, but it adds length; owner's
   call given section D.

All kept questions for this post (00:35:57, 00:38:10, 00:40:12, 00:42:53, 00:44:10,
02:12:14) are answered.

## C. Order of terms

1. **Dropout (line 139)** is named with no explanation. Fix: half a sentence, "dropout,
   which switches off a random part of the nodes at each training step".
2. **CNN figure caption (line 32)** uses "kernel", "feature map" and "pooling" before the
   prose defines them. Picture first is the rule, so this is minor. Fix: caption "A 3 by 3
   grid of weights (the kernel) slides ... and gives a smaller grid (the feature map)".
3. **"Fully connected layers" (line 48)** is not defined in this post; line 28's "joined
   fully" hints at it. Fix: "fully connected layers (every node joined to every node of
   the layer before)", or link post 01.

Otherwise clean: state, unrolling, long-term dependency, memory cell, gates, attention,
transformer, encoder, decoder, pre-trained model, transfer learning, fine-tuning, stride and
pooling are each defined at first use; hyperparameter, overfitting, gradient descent,
vanishing gradient and time series have a reminder and a link.

## D. The reader, and what could be shortened

Reader problems:

1. Line 108 moves from time steps (the LSTM) to layers (a feedforward network) without
   saying so, which is the very confusion the writer corrected. With fix A1, start it
   "The same holds across the layers of any network:".
2. Test question 6 asks the reader to write $h_3$ as one expression, and line 65 gives that
   exact expression. Fix: ask for four words ("the cat sat down") so the reader has to
   build $h_4$ themselves.

What could be cut without losing a fact (roughly 200 to 250 words in all):

- **Line 35, the parenthesis on the kernel of a matrix** (about 20 words). Useful for a
  linear algebra student, but it is a side note; cut or move it to an aside.
- **Line 137, the activation-function and hyperparameter sentence** (about 20 words). It
  is also not in the handout's session 14 (A2).
- **Line 148, the dates already on the timeline** (1943, 1958, 1974). The figure shows
  them; the prose could keep only what each one was (XOR, backpropagation, AlexNet).
  About 25 words.
- **Line 121, "Nothing has to survive a long chain of updates, so a word 100 places back is
  as easy to use as the one just before"** repeats line 82's point and the attention
  caption. Shorten to one clause. About 15 words.
- **Lines 112 and 121 both make the parallel point** (GPU waits; all computed in parallel).
  Keep one full statement and one clause.
- **Line 108, the degree-exams analogy.** It is the lecture's answer and must stay in some
  form, but the fixed-length vector and the `double[256]` line (106) already settle the
  question. One sentence is enough.
- **Line 131, the research paragraph** could lose "that work may produce a simpler design"
  (the next clause says none has replaced the transformer). About 10 words.
- **Line 159, "The network column follows the first table: ..."** restates the first table
  (line 20 to 24). Keep only the sentence that translation and speech now use transformers.
  About 30 words.
- **Answer 4 (line 186)** repeats line 106 almost word for word. Fine for an answer, but it
  can be two short sentences.

Nothing talks down to the reader about software; the Java loop and `double[256]` are well
judged. No analogy misleads.

## E. Site rules

1. **Figure caption line 13 and the plan figure ("mid-sem exam")** mention the exam. The
   brief forbids any mention of an exam; the approved topic map asked for "a line marked
   mid-sem". Owner's call: keep it, or label the line "first half / second half".
2. **Timeline alt text (line 470) names "McCulloch and Pitts".** The brief allows no names
   of people. Fix: "the first artificial neuron, 1943".
3. Session numbers in the prose ("session 2", line 148; "session 11", line 121) and "this
   course" in the title and figure captions refer to the course plan. The topic map asked
   for the plan, so this seems intended; listed under unsure.

Otherwise clean: four front matter fields, no dashes found, no character drawings, no text
blocks, tokens only in every figure (no hex colours or font sizes), no tall formula inside
a sentence, every link resolves to an existing file.

## G. Visuals

1. **The RNN figure (line 60) comes after the definition and the formula** (lines 52 to
   58). Fix: put the figure right after "keeps a state ... what it has read so far" and the
   formula after it, so the picture comes first.
2. **More than four `.fig-text` labels** in three figures, against the visuals rule (one to
   four labels carry the point): plan (6: CNNs, mid-sem exam, RNNs, LSTMs, attention,
   transformers), timeline (9 filled-dot labels), pool (8: the four highlighted numbers,
   both results, "max", "average"). Fix: in the timeline make the labels `.fig-note` and
   let the filled dots carry the highlight; in the pool figure keep only the two result
   cells and "max", "average" as `.fig-text`; in the plan figure the accent boxes already
   mark the families, so the session names can be `.fig-note`.
3. No figure for the encoder and decoder halves (line 123), where BERT and GPT are told in
   words. Acceptable given the length; mention only.

All figures are 300 wide and use 11-unit text, so they read at 375 and 320. No label
crowding found (checked the plan's "mid-sem exam" against its dashed line, the LSTM
labels, the timeline's moved labels 17 units apart). Each figure carries one idea.

## F. Overlap

Clean. The 150,528 count links to post 03; the vanishing gradient is one sentence with a
link to post 05; the feedforward chain is a reminder with a link to post 01; post 05's
"why now" is pointed to, not repeated.

## Unsure

- LeNet's date: the slide says 1990 for "LeNet-5"; the post says 1989 for "LeNet". The first
  LeNet paper is 1989 and LeNet-5 is 1998, so the post's choice is defensible; the slide
  label is the loose one.
- Whether session numbers and "this course" count as course administration under rule E.
- The attention figure's top arc peaks at about y 84.5, about 4 units below the baseline of
  "attention: all at once" (y 80). It should not touch, but worth a look at 320 wide.
- The inline formula $h_3 = f(f(f(h_0, x_1), x_2), x_3)$ (line 65) is long; KaTeX does not
  break inside brackets, so check it at 320 wide for sideways scroll.
- Lines 114 and 169 say attention looks at "every other" position. In GPT, a decoder, each
  word looks only at earlier words; the figure draws it that way. The prose is right for an
  encoder; a few words ("every earlier one, in a decoder") would make it exact, but this
  may be more than this post needs.
