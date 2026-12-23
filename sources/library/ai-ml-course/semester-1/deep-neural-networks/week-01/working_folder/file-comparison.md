# Files compared with the posts: DNN week 1

Compared with posts 01 to 05 as they stood on 2026-12-23.

## Files read

- `slides.pptx`, 41 slides, through the typed copy `slides.md`: the introduction deck, with
  the ink written on it in class. It is the week's only file from the professor.

## Missing

No `must` items: every definition, table, formula and method in the deck is taught.

Small:

- Slide 17, timeline (post 02, figure `timeline`). Events on the slide that the figure and
  text leave out: Hebbian learning rule (1949, Hebb), ADALINE and MADALINE (1960, Widrow and
  Hoff), deep belief networks (2006, Hinton), GPT-3 (2020), sixth generation TPU (2024),
  AlphaGenome (2025). Hebb and ADALINE are the two worth a line: the rule says connections
  between units that are active together grow stronger, and ADALINE is the single linear
  neuron trained on squared error, which is week 3's subject.
- Slide 22 (post 02): object detection can find an object inside another object's box (a car
  in the box around a truck). One phrase at most.
- Slide 32, notes (post 04): already covered by the minus sign on accuracy. Nothing to add.

## Differs

- Slide 17 puts "LeNet-5" at about 1990; post 02 says "LeNet, a CNN, 1989". The post is
  right: the first LeNet was published in 1989, and LeNet-5 in 1998.
- Slide 17 puts TD-Gammon at about 1987, joined with early RNNs. TD-Gammon is from 1992 and
  is reinforcement learning, not an RNN. The post leaves it out, which is right.
- Slide 32, ink: cross-entropy without the minus sign. Post 04 has the sign and is right.
- Slide 30: the "Features" bracket and the ID column. Post 03 leaves the ID out of the
  features and is right.
- Slide 10: "three or more layers" is deep. Post 01 explains that this holds when the input
  layer is not counted. Keep that sentence: the slide's wording can appear in a question.
- Slide 25 gives RNN for speech and translation. Post 02 keeps the table and adds that
  systems today use transformers. Right, and the table's answer is the one to give in an exam.

## Settled questions

- The evaluation split (slide 6) agrees with the week page: quizzes 5% and 5%, assignments
  10% and 10%, mid-sem 30% on sessions 1 to 8, compre 40% on sessions 1 to 16. The ink marks
  the mid-sem closed book and the compre open book.

## Still open

- Slide 28's and slide 39's pictures are similar. The deck shows both, for two points
  (the learning algorithm; supervised learning). Keeping one or both is a writing choice.
- The PyTorch snippet in post 05 is not from any file. Its numbers (6 and 4) agree with the
  hand calculation.

## Extra practice

- None in the deck.
