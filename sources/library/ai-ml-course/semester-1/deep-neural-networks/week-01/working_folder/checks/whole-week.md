# Whole-week check: Deep Neural Networks, week 1

Checked 2026-12-19 against `transcript.md` (all seven parts), `slides.md` (slides 9 to 40),
`topic-map.md`, posts 01 to 05 and the week page's "Course notes" (`index.md`).

Overall: coverage is close to complete. Every `[Q]` is answered somewhere. No large
stretch is missing. The findings below are small gaps, one clear notation clash, one
wrong fact on the week page, a duplicated figure, and a few missing links. Most serious
first.

## 1. Contradictions

1. **What the subscript on $x$ counts (03 against 04).** Post 03 ("What the data holds
   decides the kind of learning") says "$x_i$ stands for the features of example $i$":
   the subscript counts rows. Post 04 ("The example: price per square foot") says "The
   number under $x$ counts features, $d = 2$, and the number under $y$ counts rows": the
   subscript on $x$ counts columns, the one on $y$ rows. Post 05 follows 04 ($x_1, x_2$
   are two inputs). The lecture itself used both. Fix: in 04, add one line saying that
   $x_1, x_2$ here name the two features, while $x_i$ in $(x_i, y_i)$ (post 03) names all
   the features of row $i$; both uses are common.
2. **Week page: who uploads exam scripts.** Course notes say students in India "hand in
   the scripts" and students abroad "photograph the scripts and upload them". The
   transcript (01:04:00) says every student photographs and uploads the scripts to the
   portal, and students in India *also* hand them to the invigilator. Fix: "Everyone
   photographs the scripts and uploads them to the exam portal, where they are evaluated;
   students at an exam centre also hand them to the invigilator."
3. **Week page: "A flag for unfair means cancels the paper".** The next sentence describes
   a student who was flagged, explained to a human proctor and carried on. The transcript
   (01:05:05) says the paper is cancelled if unfair means are *detected* (found), and a
   flag leads to a proctor asking for an explanation (01:09:15). Fix: "If unfair means are
   found, the paper is cancelled and the decision is final."
4. **How many layers "three layers" means (02 against 01).** Post 01 counts depth as the
   layers that compute (hidden plus output), and says counting every layer a deep network
   has four or more. Post 02, Test yourself 6, calls $\hat{y} = f_3(f_2(f_1(x)))$ "a
   feedforward network of three layers": by 01 that is depth 3, four layers in all. Fix:
   "a feedforward network of depth 3 (two hidden layers and the output)".
5. **How many columns a typical table has (03 against 05).** Post 03 says a typical
   business table has "tens, or a few hundred at most"; post 05 says "a typical table for
   machine learning has 200 to 500 columns" (the lecture's 200, 300 or 500). Fix: use one
   phrase in both, for example "tens to a few hundred columns".
6. **Text features (03 against 05).** Post 03 says each token of a sentence is one input
   (and a bag-of-words table makes each distinct word a column). Post 05 says "in text
   each distinct word is one" feature. Fix: in 05, "in text each token (word) is one".
7. **Letter for the number of features (04 against 05).** Post 04 writes linear
   regression up to $\theta_d$ ($d$ features, as in 03); post 05 writes it up to
   $\theta_n$ and the neuron's sum to $n$. Post 01 uses $n$ for the number of hidden
   layers. Fix: in 05, use $d$ for the number of inputs, or say once that $n$ here counts
   inputs.
8. **Where the maths is taught (week page against 05).** Course notes say the maths "is
   taught in the Mathematical Foundations subject"; post 05 says the chain rule and
   partial derivatives are covered in the Machine Learning subject, so they need not wait
   for calculus in Mathematical Foundations. Not wrong in either place, but they read
   differently. Fix: course notes, "taught in the Machine Learning and Mathematical
   Foundations subjects, and refreshed where it is used".

## 2. Coverage

Transcript walk (the map's week-page items checked against "Course notes"):

| Time | What it holds | Where |
| --- | --- | --- |
| 00:00:58 to 00:03:12 | interactive class, starts basic, ML alongside, attendance | week page (attendance); rest is greeting-level |
| 00:04:08 to 00:07:18 | evaluation components (slide 6) | week page |
| 00:07:18 to 00:10:24 | teaching method, notes, other sections | week page |
| 00:10:24 to 00:12:28 | contact order | week page |
| 00:12:28 to 00:15:08 | plan: neuron, perceptron, linear networks | 02 |
| 00:15:08 to 00:22:23 | depth, ResNet-50, feedforward as a chain | 01 |
| 00:22:23 to 00:35:45 | CNN, RNN, LSTM, toward attention | 02 |
| 00:35:57 to 00:43:50 | memory cell questions, schooling analogy, pooling | 02 (01 for $h_2 = f(f(x))$) |
| 00:44:10 to 00:48:58 | are transformers best; transfer learning; optimising deep models | 02 (see gap a) |
| 00:48:58 to 00:52:48 | maths questions, chain rule | 05, week page |
| 00:52:48 to 00:56:51 | regularisation, handout session by session | 02, week page |
| 00:56:51 to 01:10:24 | optimisers; material, books, exams, proctoring | 02; week page |
| 01:10:24 to 01:17:39 | definitions, Venn diagram, AI/ML/DL | 01 |
| 01:17:39 to 01:26:54 | data sets from tables and classes, features of text and images | 03 |
| 01:26:54 to 01:47:43 | inputs/training/output, houses, hold-out, fixed form, letter A, MSE, objective, epsilon | 04 (see gaps b, c) |
| 01:47:43 to 01:55:49 | why DL; backpropagation; vanishing gradient | 05 |
| 01:55:49 to 02:05:21 | questions on form, model, training, parameters; optimisation problem | 04, 05 |
| 02:05:21 to 02:09:22 | neuron sketch, linear neuron, activation function | 05 |
| 02:09:22 to 02:13:16 | slide 16, timeline, applications, ChatGPT | 05, 02 (see gap d) |
| 02:13:16 to 02:16:24 | four core components, MSE, BCE, gradient descent, training loop | 04, 03 (slides 29, 30) |
| 02:16:24 to 02:19:41 | kinds of learning, regression and classification, next class | 03, week page |

Gaps, most useful first:

- **a. 00:48:06, what the optimisation module covers.** The lecture says it covers
  choosing activation functions and tuning hyperparameters as well as optimisers (the map
  lists both under post 02, heading 6). Post 02's "Training any deep network well" names
  gradient descent forms and the optimiser names only. Fix: add "choosing activation
  functions and tuning hyperparameters, which often decide how well a deep model does" to
  the session 14 sentence.
- **b. 01:28:41, the class's answer.** The map keeps it: the class named size, area *and
  price* as features. Post 04 states the right split (price is the label) but does not
  pick up the slip. Fix: one clause in 04, "price is what we predict, so it is the label,
  not a feature".
- **c. 01:41:23 to 01:42:28, the analogy for "each algorithm has its own form".** The
  lecture compares algorithms to lecturers teaching the same content in their own styles
  (a teacher can adjust their style a little but not swap it for another's). Post 04 says
  "Each learning algorithm comes with its own form" without the analogy. Small. Fix: one
  sentence beside the Java analogy, or leave out on purpose and note it.
- **d. 02:10:25, code demonstrations.** The lecturer says each topic will have code
  demonstrations, where the applications will be seen. Not in a post or the course
  notes. Fix: one line in "Course notes" (the handout confirms a demo in most sessions).
- **e. 00:10:24, free to join another section.** Course notes say other sections are
  taught in other styles, but not that a student may move to one. Fix: add "and a student
  may join one of those instead".

Slides 9 to 40: all covered. Slides 9, 14, 18, 27 and 37 are dividers. 10 to 13 in 01;
15 and 16 (chart and ink) in 05; 17, 19 to 21, 23 to 26 in 02; 28 and 31 to 36 in 04; 29,
30 and 38 to 40 in 03. Only slide 22 (an object inside an object, cars inside a truck's
box) and the Deep Blue line in slide 23's notes are not mentioned; both are fine to leave
out.

## 3. Questions

All 19 `[Q]` marks and the three instructor-to-class questions are answered:

- Post 02: 00:35:57, 00:40:12 (with 00:38:10), 00:44:10, 02:12:14.
- Post 04: 01:55:49, 02:01:28, 02:02:06, 02:02:43, 02:03:19, 02:03:56, 02:04:41; class
  answer 01:28:41 only partly (gap b above).
- Post 05: 00:48:58, 00:49:55, 00:52:10, 01:58:30, 02:07:59; 00:49:17 is covered by the
  answer that the maths is in the other subjects.
- Week page: 00:57:20, 00:59:49, 01:00:31, 01:08:43.

## 4. Repeats

1. **The two-stage training picture appears twice.** Post 03's `supervised` figure
   (slide 39: training inputs and labels make a model; then input, model, output) and
   post 04's `pipeline` figure (slide 28: data, learning algorithm with the loss, model;
   then new input, model, prediction) share the same second row and nearly the same first.
   The map gives the learning algorithm and the four parts to 04 and only a brief
   supervised reminder to 03. Fix: keep 04's figure, which adds the loss; in 03 either drop
   the figure and point to 04, or cut 03's figure to the labels idea alone.
2. **The 224 by 224 pixel count** is worked out in 03 (owner), in 05 again with its own
   figure, and quoted in 02 with a link. 05's use argues a different point (too many
   features), as the map plans, so this is acceptable; 05 could drop the multiplication
   and link to 03 for the count.
3. Brief mentions that are fine as they are, each short with a link to the owner:
   backpropagation in 01 and 04 (owner 05); weights, bias and activation in 01 (owner 05);
   linear layers collapsing in 01's answer 3 (owner 05); vanishing gradient in 02 (owner
   05); higher-level features in 02 and 05 (owner 01).

## 5. Links

1. **Post 02, "Where these networks are used":** "Why it took until then is in the last
   post of this week." Fix: link [Why deep learning, and how a deep network trains].
2. **Post 02, line 37:** "the edges and parts of the faces in the previous post". Fix:
   link 01, its section "What each layer learns".
3. **Post 02, lines 16, 67 and Test yourself 6:** "the network of the previous post",
   "the chain of functions of the previous post", "from the previous post". 01 is linked
   once at the top of 02; these could link it too, at least line 67.

No other plain-words mention of a week 1 post lacks a link: 03, 04 and 05 link every post
they name.

## Unsure

- Whether "the next week of this subject covers the activation function" (05) holds: the
  lecturer said so, but the handout puts the sigmoid in session 4 and nonlinearity in
  session 5, and the week page says week 2 is the neuron and the perceptron. Left as is,
  since it is what was said.
- Whether gap c (the lecturers analogy) counts as substance; the map did not list it.
- Repeat 1 depends on whether the owner wants slide 39 drawn in 03 regardless.
