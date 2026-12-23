# Checked: Regression, binary and multi-class side by side, and in code

## Corrections
- `ai` line from the draft: taken out (added at commit). Rule before Symbols: taken out.
- "most general of the three" (regression is no special case of softmax): now "has the most parts".
- "over K classes instead of one": instead of two.
- Gradient "averaged over a batch" beside 1/N: averaged over N rows.
- "The table's point" had no table near it: "The shared gradient". "It prints:" added before the output.
- "Usually trained by" was called a habit without saying what is usual: now said for each model.
- Batch gradient descent: exact gradient, memory and slowness for large N were lost, put back.
- First loss well above log K "means" large starting weights: points to a fault, or to those.
- Symptom table: NaN explained; rate too large or too small; "on all rows, every epoch"; rounding gaps; lower the rate as training goes; cures for overfitting.
- `reshape` text and answer 3 said NumPy does the pairing: the program is TensorFlow.
- "every training row through every epoch. That is batch" (true of mini-batch too): every row for every update.
- Losses caption: printed at epoch 1 as well as every 50.
- Added: losses and accuracies are the programs' own; NumPy reruns are named as such.
- Four tables too wide for a phone: output layers, kinds of gradient descent and the losses (two tables, now one) turned or cut; the cut facts are in the text.

## Rerun in NumPy
- `step` from the finished post: houses (0.367, 0.833), students (0, 0.25), and post 04's W(1) with softmax.
- Without `reshape`: loss 0.661, accuracy 72/114 = 0.632. Half the loss: 5 of 42 malignant missed, loss 0.030; full loss: 1 missed, 0.087.
- Iris: 0.212 and 27/30; 3,000 epochs 0.073 and 29/30; batches of 16 0.080 and 29/30.
- Breast cancer over 40 starts: 112 right 27 times, 111 right 11 times, 110 right twice.

## Other files changed
- week-06/05 and week-06/06: links to `#tips-and-a-checklist-for-classifiers` now `#settings-and-a-checklist-for-classifiers`.

## Open
- TensorFlow itself was not run.
