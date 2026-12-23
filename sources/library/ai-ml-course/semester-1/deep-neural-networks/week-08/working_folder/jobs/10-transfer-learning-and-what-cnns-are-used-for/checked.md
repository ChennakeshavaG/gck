# Checked: 10-transfer-learning-and-what-cnns-are-used-for

- `ai` line: taken out; it is added at commit.
- Cost of training: said time hardly matters with little data. Now: large data needs a lot of computing; on small data passes are quick but accuracy usually stays poor.
- Top-5 "more informative" than plain accuracy: now "fairer".
- Transfer learning "was first named" in language models: not a claim the notes make. Now: the course tour met the same idea for language models.
- `layer4` called the "last block", "first three blocks" frozen: now the last stage of blocks, and everything before it stays frozen.
- "Most use a pre-trained backbone", said of every use of CNNs: true only of detection and segmentation. Now: the later tasks go beyond one label, and all use convolution layers.
- U-Net "residual (skip) connections": now "skip connections". U-Net joins the maps; it does not add them.
- Table of uses: "face recognition" is now "face detection and recognition". Input and output share a column, because three columns scrolled at 320.
- Image generation "comes from" GANs and VAEs: now two kinds of network that do it.
- Mixed precision "halving the memory": now the memory those numbers take.
- Faults table: "low" validation accuracy is now "much lower". Fault and sign share a column, for 320.
- Anchors restored: features built in layers, finding a face (two links), and epoch (link added).

Recomputed: ResNet-50 25,557,032 parameters, 23,508,032 without the head; heads 2,049,000, 10,245 and 24,588; shares 0.044%, 63.7%, 0.10% and 72.8%. All right.

PyTorch code: not run. The weights argument (a string is allowed), the freeze loop, `fc.in_features` and trainable new layers agree with the official ResNet-50 page and transfer learning tutorial. The `eval()` note for batch normalization was not confirmed on an official page: the page fetched came back empty.

Open: nothing else.
