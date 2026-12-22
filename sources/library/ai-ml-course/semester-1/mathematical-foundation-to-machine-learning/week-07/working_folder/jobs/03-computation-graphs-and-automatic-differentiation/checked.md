# Corrections

- Letter clash: e as a base next to the variable e. Every exponential is now `\exp(...)`, also in figure `small` (`exp(y)`); the opening says once that it means e to that power, and the note on letters says e is always cos c.
- Letter clash: d was also the number of inputs. The general rule and the symbols table now use n; the "this d has nothing to do with" remark is gone.
- "differentiates any calculation": now any calculation built from steps with known derivatives.
- "A program cannot do that in general" and "A program does not manipulate formulas" were false (computer algebra does): now about the method and program of this post.
- Other names: said the linked posts use both names; they use only "computational graph".
- Caption of `small`: "side by side"; now one above the other.
- Why paths add: "the tangent-plane condition makes each path's contribution independent"; now, near a point the function is almost its tangent plane, so the small changes add.
- Slope at c: said 0.80455 rounds to 0.8045; now 0.804549...
- Added: results are worked from unrounded values, so products of printed numbers can differ slightly.
- Reuse remark: the previous post compares with working out each layer's chain separately, not with all paths; reworded.
- "The rule requires": continuous partial derivatives are enough, not necessary; now "holds under these conditions".
- Network output f_K linked to a post that does not use f_K; now the previous post.
- Reverse mode reason: said backpropagation multiplies "from right to left" (it starts at the loss, on the left); now starts from the end with fewer numbers, one pass per output or per input.
- Tape: clear it for every new calculation, not only for a new x.
- Added from the notes: each variable in terms of x; the four products add to 5.9831; one or two extra runs for nudging.
- Narrow screens: opening formula, slope at a, and answers 1, 2, 3, 7 split; first table is now two columns; the three ways to get a slope are a list.

# Checked

Every number recomputed; the printed program run as printed: 1.09 and 5.9831.

# Open

- Nothing.
