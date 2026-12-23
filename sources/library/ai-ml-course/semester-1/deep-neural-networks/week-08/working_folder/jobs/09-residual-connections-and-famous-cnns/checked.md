# Checked: 09-residual-connections-and-famous-cnns

Every count, size, ratio and power recomputed with Python, including the parameters of all five
ResNets, both VGGs and AlexNet. All numbers in the draft were right.

## Corrections
1. First table: four headings over a three-column rule, so it did not render. Now network and what it is known for (lost from the draft); depth and counts are in the figure above it.
2. "AlexNet introduced ReLU, dropout, data augmentation and GPUs": they existed before. Now "brought to large image networks".
3. ReLU "avoiding the vanishing gradient": too strong. Now active nodes do not shrink the gradient the way a sigmoid does.
4. Local response normalization "dropped by later networks": GoogLeNet still used it. Now "later dropped".
5. Batch normalization "keeps gradients a healthy size on its own": now said only of the ResNet paper's plain networks. Added: the paper says vanishing gradients are unlikely to cause degradation.
6. 34 layers beating 18: now says on ImageNet.
7. GoogLeNet: 5 million is the paper's own claim, its layer table adds up to about 6.8 million, PyTorch's has 6.6 million (agrees with post 08).
8. Depth guide and deeper-or-wider table: both now marked as rough guides. Receptive field grows only with layers wider than 1 by 1. Wide ResNet sizes are examples.
9. Training-error figure: caption now says the curves are a shape, not measured values.
10. Bottleneck: 256 to 64 is the first stage; later stages keep the 4 to 1 ratio.
11. "What to remember": the factor-1 path is open where the final ReLUs are active.
12. Description: now names what the shortcut does, 50 to 152 layers, and where a new model starts.
13. Side results moved into five closed "Deeper" parts, the form posts 03 and 06 use: the 1998 LeNet, AlexNet's 60 million, F reaching zero with batch normalization, no biases in a real ResNet, EfficientNet's rule.
14. Deep links added to posts 02, 03, 04, 06, 08 and to weeks 3, 5 and 6. Link texts that said only "link" now name the place.
15. Width at 320: eight tables cut to two columns, LeNet's counts moved to a formula box, three long formulas split.
16. The `ai` line the writer added is taken out.

## Open
- Nothing. No other file was changed. No page links to a heading of this post.
