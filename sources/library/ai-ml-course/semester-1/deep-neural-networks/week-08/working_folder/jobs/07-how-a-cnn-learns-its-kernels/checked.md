# Checked: 07-how-a-cnn-learns-its-kernels

Every number recomputed with NumPy (both worked examples, pooling, the small network forward and
back, both filters' gradients, the update, all answers). All right in the draft.

## Corrections
1. Question 6: said to replace max pooling with global average pooling. The numbers need max pooling kept, with global average pooling added after conv2. Now says so.
2. "Each learned kernel compares two sides of its window": not true of every learned kernel. Now "each of the three kernels on the right of the figure".
3. Input gradient as a convolution: the condition was missing ("At a deeper level"). Now "When the forward pass used stride 1 and no padding, as here".
4. Backward table used delta before saying what it was here. Added: for softmax with cross-entropy, delta = p - y.
5. "The weights of the other layers are updated in the same pass": they get their gradients in that pass; the update follows.
6. Fully connected weight, "its gradient is one product": added "for one example".
7. Opening: said post 01 had a vertical-edge detector with "weights we chose". It has a filter for vertical lines, given. Now says so.
8. Description: pooling was missing. Added one sentence.
9. Missing link to post 06 (counting parameters) added.
10. Width at 320: four tables cut to two columns, the kernel update and filter A's gradient split over lines, the average pooling answer given as rows in words, one long formula in answer 6 split.

## Open
- Figures are unchanged. The figure script reports tight cells in `learned` and `poolback` (text about 3 px wider than its cell); they read clearly.
