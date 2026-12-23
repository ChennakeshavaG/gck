# Corrections to draft.md

1. Description: "most networks stack small kernels" now "most CNNs".
2. Early layers "see edges and textures": textures was not in the facts. Now "find edges".
3. Caption of `grow`: "A darker value" now "The darker value" (the figure has one).
4. First rule: $RF_{l-1}$ was not explained. Now "that of the layer below".
5. Patches start 1 pixel apart "because the stride below is 1": every stride below must be 1. Put right.
6. Closed form: link now goes to the figure, `#fig-field`, in week 7 post 06.
7. 1 by 1 convolution: link went to post 02, now post 08, which teaches it.
8. "When strides are larger than 1, the formula stops working": only a stride of a layer below matters. Put right.
9. Stride larger than its kernel: "pixels are never read" now "may never be read", in the patch of a later value.
10. Two convolutions, two poolings: the products behind each jump were missing. Added, and the formula split over lines to fit 320.
11. Caption of `bars`: "After pooling, each layer adds more" now "twice what it would at stride 1".
12. Demo: the strides of its layers (1 for convolutions, 2 for the pool) were missing. Added.
13. Savings of 28 and 45 percent did not say against what. Added: one 5 by 5, one 7 by 7.
14. Dilated convolution as "a third way without large kernels": the count did not fit the text. Now "Another way".

Every number was recomputed. Figures and demo are the same as in the old version.

Open: at 320 wide, the page check reports the label boxes of `why` and `jump` overlapping by 4 px. The figures are unchanged from the old version.
