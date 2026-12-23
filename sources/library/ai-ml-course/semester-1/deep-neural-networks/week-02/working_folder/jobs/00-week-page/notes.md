D = /library/ai-ml-course/semester-1/deep-neural-networks (write links in full)

## Around the week
- Week before: D/week-01/ : the overview. What deep learning is, the families of network, how any model learns from its error, why some data needs a deep network. It looked at the network as a whole.
- This week: one neuron up close. What it computes, the line it draws, how it learns that line from its mistakes, the small problem (XOR) that no single line solves, and how a hidden layer with a bend solves it.
- Why now: every network in the subject is built from this one unit, so its weights, bias and activation function come first.
- Assumes the straight line, the cost function and gradient descent from Machine Learning (/library/ai-ml-course/semester-1/introduction-to-machine-learning/). Each gets a short reminder and a link.
- The perceptron's own learning rule is not gradient descent. The later weeks train by gradient descent, and this week says why the step function has to go for that.
- Week after: D/week-03/ : one neuron trained for regression by gradient descent, with the update derived by the chain rule.
- Read the pages in order.

## What the reader can do
- name the parts of a brain cell and the part of an artificial neuron each one became; say where a network keeps what it has learned
- compute a neuron's weighted sum; say what the weights do to its line (turn it) and what the bias does (move it)
- count a neuron's parameters: one weight per input and one bias
- find weights for AND, OR, NAND, NOR and NOT by writing one condition per row of the truth table
- write the equation of the line a perceptron draws, and say which side gets 1
- run the perceptron learning algorithm by hand on a small gate, with outputs 0 and 1 or -1 and +1, and say when it is sure to stop
- read and write the training loop in NumPy
- write the gradient descent update with the right sign; say why the perceptron's rule is not gradient descent on the squared error
- show in two ways that no line computes XOR
- show that linear layers in a chain collapse into one
- say what an activation function is; compute the step, sigmoid, tanh and ReLU at a few values
- solve XOR with two hidden neurons set by hand; say where each corner lands in the hidden space
- tell a parametric from a non-parametric model; say when a network is worth its cost

## Class notes differ
Post "From a brain cell to an artificial neuron": D/week-02/01-from-brain-cell-to-artificial-neuron/
- A synapse's strength matches a weight. Class likened the synapse to the activation function.
- The bias moves the line and the weights turn it. Class said the bias changes the line's orientation.
- A brain neuron joins to about 10^4 to 10^5 others. Class said 10^6 to 10^7.
Post "The perceptron: a neuron that draws a line": D/week-02/02-the-perceptron-a-neuron-that-draws-a-line/
- For AND with w1 = w2 = 1 and b = -1.5, the four sums are -1.5, -0.5, -0.5, 0.5. The board has other values.
Post "Logic gates, and how a perceptron learns its weights": D/week-02/03-how-a-perceptron-learns/
- Gradient descent subtracts the slope, and the input is already inside the derivative. The board wrote a plus sign and an extra x_j after the derivative. On the post's example that version makes the error grow from 9 to 32.49; the right one brings it down to 2.25.
- The perceptron rule does have a plus sign and an x, because it uses the error y - y-hat and not a derivative.
- Class skipped the perceptron learning algorithm. It is in the course and in the papers, so the post teaches it.
Post "XOR, the limit of one line, and the activation function": D/week-02/04-xor-and-the-activation-function/
- ReLU is max(0, z) and has no upper limit. Class said it lies between -1 and +1.
- XOR's data is "not linearly separable". Class said "the data is non-linear".
Post "How hidden layers bend the boundary": D/week-02/05-hidden-layers-bend-the-boundary/
- A hidden layer gives as many new coordinates as it has neurons, which can be more than the inputs, the same or fewer. Class said it goes to a higher dimension. The bend does the work.
- Nothing is projected back to the input space. Class said it is.
- Not every machine learning model turns nonlinear data into linear data. A decision tree and k-nearest neighbours do not.

## Exam
- Mid-semester exam: closed book, sessions 1 to 8. This is session 2, and one of the most asked. Seven past mid-sem papers looked at. In the two newest, one of the five 20-mark questions is on the perceptron.
- Running the perceptron rule by hand: 5 of 7 papers. One epoch over a small table, or one step on one row. Write z, the output, the change, and the new weights for each row, carry them to the next row, then check all rows at the end. Traps: updating a row that is already right, forgetting the bias, using old weights for the next row, and treating z = 0 as class 0 when the paper says z >= 0. On XOR or XNOR the rule never settles.
- Building a network by hand: 5 of 7, none of the two newest. Three forms:
  - from a truth table: one hidden neuron for each row whose output is 1, and an OR at the output. For a row neuron, use weight 1 where the row has a 1, weight -1 where it has a 0, and bias 0.5 minus the number of 1s. It fires on that row only.
  - XOR of n inputs: 2^(n-1) hidden neurons and one output with one hidden layer, or a chain of two-input XORs with 3(n-1) perceptrons. Say which construction the count is for. The marked answers in the papers do not all agree.
  - a rectangle in the plane: one hidden neuron per side, and an AND at the output.
  - The XOR network in the last post is the smallest case of the first form's idea: hidden neurons draw lines, the output combines them.
- Why one perceptron cannot learn some data: 4 of 7, all of the newest four. One straight line, the two classes on opposite corners, so no weights and no learning rate work. A hidden layer helps only with a nonlinear activation.
- Weights and output of a perceptron: 3 of 7. Weights for a gate from its truth table (NOR was asked): one inequality per row, then numbers that satisfy all of them, then the diagram. Also which feature matters most from the weights: the bias is not a feature.
- The training loop in code: both newest papers. Fill the blanks, or find three errors. The planted errors: > in place of >=, and a minus in the update. The perceptron adds because its error is target minus output.
- Why OR stops sooner than AND: asked once, 3 marks. The marked answer: OR has more rows with target 1, so more early updates go the right way. By hand from 0, OR takes 5 updates and ends at bias -1; AND takes 11 and has to bring its bias down to -3.
- ReLU, sigmoid and tanh questions also appear (4 of 7); week 6 (D/week-06/) teaches the choice between them.
- Practise: run NAND by hand with outputs -1 and +1; find NOR's weights by inequalities; prove XOR impossible from its four conditions; draw the XOR network and trace the four corners; write the training loop from memory.
