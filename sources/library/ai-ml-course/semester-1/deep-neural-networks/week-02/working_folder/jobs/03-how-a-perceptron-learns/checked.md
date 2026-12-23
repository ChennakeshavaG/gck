# Checked: 03-how-a-perceptron-learns

1. A logic gate was "a function of two binary inputs"; NOT has one. Now: takes inputs that are 0 or 1 and gives an output that is 0 or 1.
2. "NAND and AND columns in the table": they are rows. Now "rows".
3. "The targets y and y-hat": y-hat is the output. Now "The target y and the output y-hat".
4. Caption of `orrun` said there is no boundary at the start only. Now: none at the start and after update 1, then the four lines named.
5. "Important to follow the rule that z = 0 gives 1" read as a universal rule. Now: follow the rule the problem states; in this post z = 0 gives 1.
6. sign(w^T x) used a w that includes the bias, after the post had said w leaves it out. Now says so.
7. "Every number is exactly twice": epochs and outputs are not. Now "every sum, weight and bias".
8. "Later networks replace the step with a smooth function: the sigmoid": other functions are used too. Now "a function whose slope is not 0 everywhere, such as the sigmoid".
9. The perceptron criterion "counts only wrong rows" read as a count of mistakes. Now: only wrong rows count, each by how far its z is from 0.
10. Question 3 asked for numbers already printed in the table of gates. Now asks for the values after each epoch, checked against that table.
11. OR conditions table: three columns to two, too wide at 375 and 320.
12. AND, OR, NAND, NOR table: numbers typed one by one so that the cells wrap at 320.

Recomputed: every hand run, the one step both ways, all answers. The NumPy code, taken from the
finished post, prints what the post says. Code blocks, figures and demo match their sources.

Left open: the figure script reports "minimum" and "too large: 1.05" in `rates` as touching at
320. Only their boxes meet; the words are clear of each other. Figure left unchanged.
