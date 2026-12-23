# Checked: 08-one-by-one-convolution-and-inception

## Corrections
1. Front matter: `ai` line taken out (added at commit).
2. Description: claimed the module was made "possible" and left out two uses. Now "affordable", and names Network in Network and ResNet's bottleneck block.
3. A channel was called a feature detector. The filter detects; the channel records the feature.
4. Two filters by hand: said what the slash between numbers means (the two rows).
5. NiN table: said the number after the kernel size is the number of filters, and that the 1 by 1 layers keep the whole output shape, not only the channels.
6. Overfitting: "most of the risk" is now "much of the risk".
7. Fixed input size: added that a fully connected end accepts only the image size it was built for (lost fact).
8. Inception cost: the text spoke of a "last factor in each row", but the tables have no working column. Now gives the rule and all four filter sizes (2,304, 6,400, 864, 400).
9. GoogLeNet: added that top-5 error is one minus top-5 accuracy (lost fact).
10. VGG: "all 3 by 3 layers" is now "3 by 3 convolutions throughout" (it also has fully connected layers).
11. Later versions table: residual connections belong to Inception-ResNet only, not v4.
12. Symbols: $C$ is also the channel count in global average pooling.
13. Layout at 320: bottleneck counts, 56 by 56 counts, 28 by 28 by 192 counts, the average formula and answers 3 and 6 split over lines; year moved into the version column.

## Confirmed from published sources
- 22 layers: the GoogLeNet paper (arXiv 1409.4842) counts only layers with parameters. The depth column of its Table 1 gives 1 + 2 + 9 x 2 + 1 = 22.
- Padding 1 for the stride 2 pools: the paper gives no padding. The D2L book's GoogLeNet uses 3 by 3, stride 2, padding 1. The post says only that the sizes halve with padding 1, which is arithmetic.

## Open
- "About 5 million parameters" follows the paper's "12 times fewer" than AlexNet's 60 million. The parameter column of the paper's own Table 1 adds up to about 6.8 million (6,797.7 thousand, added from the arXiv copy). Posts 08 and 09 agree with each other, so left.
- Post 09 still writes the kernel size as K; this post uses k.
