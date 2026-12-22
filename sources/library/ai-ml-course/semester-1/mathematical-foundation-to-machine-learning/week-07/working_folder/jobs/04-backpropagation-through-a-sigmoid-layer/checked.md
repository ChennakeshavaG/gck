# Corrections

- Heading "From a to Z: a Jacobian with zeros": direction reversed, the Jacobian is of a by Z; now "From Z to a".
- "Each one is a single matrix operation": the first line is entry by entry and the bias line is no operation; now "a single step on whole vectors and matrices".
- "The Greek letter delta stands for delta": now "is read".
- "The order does not matter" followed the dot product and the undefined matrix product; now says it is the Hadamard product's order.
- Weights into neuron i: the error was "spread across the inputs" (it is not divided up); now each weight's share is the same error multiplied by its own input.
- "The same four lines run again" in the layer before: only with that layer's own activation slopes in the first line; added.
- Swapping the activation: added the condition that it needs a slope at each Z_i.
- "Each gradient has the shape of the thing it belongs to" (text and bullet): true for vectors written as columns; condition added, since the row layout is shown later.
- The three rules "apply the Hadamard product one neuron at a time" made no sense; now they reach the same results one neuron at a time.
- Added from the notes: the link to the computation graph post, and that the letter a named x^2 there.
- Narrow screens: the worked example's x, A, b, its two matrix products, and answer 3 are split over lines; the first formula in the four-line table can wrap.

# Checked

Every number recomputed in Python; all six weight gradients also by nudging.

# Open

- Nothing.
