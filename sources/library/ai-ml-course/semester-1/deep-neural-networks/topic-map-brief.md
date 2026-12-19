# Brief: draft one week's topic map (Step 2 of /ln), Deep Neural Networks

You draft the topic map for ONE week of the Deep Neural Networks subject (your prompt
names the week). The main session reviews all six maps together and shows them to the
owner, who approves them before any post is written. Write only the map file.

Subject folder: `/Users/keshava-13944/gck/sources/library/ai-ml-course/semester-1/deep-neural-networks/`
(below, `S/`). Posts go to `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-0N/`.

## Read first

1. `/Users/keshava-13944/gck/.claude/skills/ln/SKILL.md`, all of it: who the posts are for,
   questions from the lecture, Step 2 (the topic map), what we have learned. From week 3 of
   every subject nothing said in a lecture is left out; this subject follows that from week
   1: every explanation, example and question goes in a post, and course administration
   goes on the week page under "Course notes". There is no "Left out" list.
2. The approved week 1 map, your format model: `S/week-01/working_folder/topic-map.md`.
   Match its sections: sources, what the Library already holds, posts (file name, title,
   time ranges, slides or pages, numbered headings with what goes where, kept questions,
   added beyond the lecture, links), questions from the lecture, shared terms, for the owner.
3. The week 1 posts as they now stand, so you know what is already taught:
   `/Users/keshava-13944/gck/src/content/library/ai-ml-course/semester-1/deep-neural-networks/week-01/`.
   Note especially: one neuron $w_1x_1 + w_2x_2 + b$, the activation function named,
   backpropagation and the chain rule worked by hand (post 05); MSE and binary cross-entropy
   introduced (post 04); features, labels, kinds of learning (post 03).
4. `/Users/keshava-13944/gck/sources/library/ai-ml-course/terms.md`, all tables (ML, MFML,
   ISM, DNN). A term already there gets a one-line reminder and a link, not a second full
   explanation. The ML subject's week 3 to 5 posts already teach linear regression, the
   cost function, gradient descent (including batch, stochastic and mini-batch), scoring a
   regression model, overfitting and regularization: list the ones your week leans on.
5. Your week's sources in `S/week-0N/working_folder/`: `transcript.md` (the spine; read all
   of it), `slides.md` and `materials.md` if present, `slides/` pictures. Week 5 uses week
   4's typed materials and week 7 uses week 6's (in those weeks' working folders).
6. The handout's learning plan (`S/handout.docx`, a zip; copy it to your scratch folder
   `/private/tmp/claude-502/s/518735183846/scratchpad/map-w0N/` and read `word/document.xml`).

## What the six weeks cover (so your map does not repeat another week)

- Week 2 (1 Nov): artificial neuron, perceptron, logic gates, XOR, activation functions.
- Week 3 (15 Nov): linear neural network for regression, gradient descent for one neuron,
  auto MPG notebook, metrics.
- Week 4 (22 Nov): linear network for classification: sigmoid, binary cross-entropy, kinds
  of gradient descent, a worked SGD example, classification metrics.
- Week 5 (29 Nov): softmax and multi-class classification (same module as week 4).
- Week 6 (6 Dec): deep feedforward networks, forward and backward propagation.
- Week 7 (13 Dec): finishes the deep feedforward numericals (the end of the week 6
  numerical deck: BCE and cross-entropy derivatives, activation and loss tables), then starts
  CNNs (module 6): why fully connected layers fail on images, locality, kernels worked by
  hand. No CNN deck was shared, so CNN figures are drawn from the transcript. Week 1 post 02
  gave a first sketch of CNNs; week 7 teaches them properly and links back.
If your transcript recaps an earlier week, the recap goes briefly in the post it fits,
with a link to the week that teaches it; do not plan a full post on a recap. If your week
teaches something week 1 introduced only in outline (backpropagation, the activation
function, BCE), your week teaches it in full and links back.

## How to split

- Follow the transcript in order. Each post is one topic that stands on its own, about
  2,000 to 2,500 words, picture first. Usually four to six posts a week. Split only where
  the topic divides.
- Name files `NN-<topic>.md`, lower case with hyphens, numbered from 01 within the week.
- Give each post's time ranges, the slides or module pages it draws on, numbered headings
  with what goes where (figure, worked example, demo, table, formula), kept questions by
  timestamp, what is added beyond the lecture and why, and links (earlier DNN weeks by
  file name, ML/MFML/ISM posts by path from terms.md).
- Worked numerical problems from the class or the materials are valuable for this reader
  and the exam: plan them as drawn worked examples, every number recomputed by you. Where
  the class's numbers are wrong or inconsistent, say so and give the right ones.
- Where a live canvas demo would teach well (a learning rate, a decision boundary moving
  with weights, a sigmoid with a slider), name it in the map.
- List every `[Q]` under the post that answers it, or under "Week page" if it is about the
  course. All are kept.
- "For the owner": only real decisions (a correction to confirm, a slide picture worth
  copying, an unclear point), each with your recommendation.

## Output

Write `S/week-0N/working_folder/topic-map.md`, first line under the title:
"Drafted 2026-12-19 by a helper agent; waiting for the main session's review and the
owner's go-ahead." No em or en dashes.

Your final message: under 200 words, listing the posts (file name and one line each),
anything unsure, and any overlap with another week you noticed.
