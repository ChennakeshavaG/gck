# Proofread A: week 8, posts 01 to 05 and the week page (2026-12-21)

Files read in full (prose, figure code with labels, captions and aria-labels, demo code and
its text, every Answers aside):

- `01-convolution-relu-and-pooling-step-by-step.md`
- `02-convolution-across-channels.md`
- `03-stride-padding-and-output-size.md`
- `04-the-receptive-field.md`
- `05-dilated-convolution.md`
- `index.md`

Also read: the brief, the ln skill (reader, questions, Step 3), the plain-writing skill,
both CLAUDE.md files, and the topic map sections for posts 01 to 05 and the week page.

I recomputed every number. All of these agree everywhere they appear (prose, figures,
aria-labels, demos, answers):
- both 4 by 4 maps of the 6 by 6 image, and the padded 6 by 6 map of filter 1
- every pooling result
- the two-channel and 2 by 2 filter examples
- every memory figure in MiB and in MB
- every output size, receptive field and parameter count
- the dilated 7 by 7 sums

Every internal link opens an existing page, and every `#anchor` matches a heading or a
figure on that page. The only problems are the ones listed below.

## 01-convolution-relu-and-pooling-step-by-step.md

- L170, "Then switch to filter 1, ... Last, turn ReLU off with max pooling on, and see which block changes." The demo is still on filter 1 at that point. With ReLU off, filter 1's max-pooled result is 3, 0 / 3, 1, the same as with ReLU on, so no block changes. L416 then describes filter 2's block changing to −1. Fix: "Last, switch back to filter 2, turn ReLU off with max pooling on, and see which block changes." **certain**
- L117, "its drawbacks are the dying ReLU and outputs that are never negative". "Dying ReLU" appears with only a link, and no one-line reminder of what it is. Fix: add "the dying ReLU (a neuron whose input is negative for every example, so it outputs 0 and never learns again)". **check**: the link to week 6 post 05 may be judged enough.

## 02-convolution-across-channels.md

- L39, "$O_c$ is the partial map of channel $c$, the middle column of the figure above." The `depth` figure has four columns: input, filter slices, partial maps, then the sum and the output. The partial maps are the third column, not the middle one. Fix: "the column of partial maps in the figure above". **check**: "middle" could be read loosely.
- L72, "The second example is another input with a bias of 1". In the demo, example 2 also changes the filter: slice 2 is `[[0,1,0],[1,1,1],[0,1,0]]`, with a centre weight of 1, not 0. A reader who checks by hand with the worked filter gets the wrong values. Fix: "The second example is another input, with a 1 in the centre of slice 2 and a bias of 1". **check**
- L264 (caption of `many`), "filter k gives map k". Everywhere else in the post (L41, L44, L276, L315), $k$ is the kernel size, so here one symbol has two meanings. Fix: "filter 1 gives map 1, filter 2 gives map 2, and so on". **check**
- L351, "$\left\lfloor \frac{224 + 2 \times 3 - 7}{2} \right\rfloor + 1$". This is the first time the floor brackets appear in this post, with no word on what they mean. Post 03, which explains them, comes after this post. Fix: after the formula, add "where $\lfloor \cdot \rfloor$, the floor, rounds down to a whole number". **check**

## 03-stride-padding-and-output-size.md

- L412, L413, L415, L416 (Answers 1, 2, 4, 5): inline formulas that render at about 33 to 37 characters, past the phone limit of about 28.
  - "$\lfloor (64 + 4 - 5)/2 \rfloor + 1 = \lfloor 31.5 \rfloor + 1 = 32$"
  - "$\lfloor (100 - 3)/3 \rfloor + 1 = \lfloor 32.33 \rfloor + 1 = 33$"
  - "$\lfloor (56 + 2 - 3)/2 \rfloor + 1 = \lfloor 27.5 \rfloor + 1 = 28$"
  - "$(147 + 1) \times 64 = 148 \times 64 = 9{,}472$"

  Fix: put each on its own `$$` lines inside the aside, the way post 02's answers do. **certain**
- L376 (caption of `strided`), "Every block gives -5." This uses a hyphen where every other caption in the week uses the minus sign "−". Fix: "Every block gives −5." **check**: only a matter of consistency.

## 04-the-receptive-field.md

- L145, "for two reasons the figure shows: fewer weights and more activations." Post 03 defines "activations" as the output values of a layer, and this sentence means activation functions (ReLUs). Read with post 03's meaning, the sentence says the stack has more output values, which is not the point being made. Fix: "fewer weights and more ReLUs". **certain**
- L77 (caption of `jump`) and the figure texts of `grow`, `why`, `jump` and `cost` ("4 + 2 x 2 = 8", "3 + 2 x 1 = 5", "10 x 10", "one 5 x 5") use the letter x for "times". Posts 01, 02, 03 and 05 use × in captions and figures. Fix: "4 + 2 × 2 = 8", and the same in the figure texts. **check**: only a matter of consistency.
- L327, "$RF_l = RF_{l-1} + (k_l - 1) \times J_{l-1}$" inline, in What to remember. It renders at about 28 characters, right at the phone limit. Fix: put it on its own `$$` lines, or write "the rule $RF_l = RF_{l-1} + (k_l - 1)J_{l-1}$" without the ×. **check**: borderline length.

## 05-dilated-convolution.md

- L239, "Dilated layers also use slightly more memory during the forward pass." The sentence does not say compared with what. Against an ordinary layer of the same size, the memory is the same. Against the strided or pooled alternative, a map kept at full size holds 4 times as many values for each halving it avoids, which is not "slightly". Fix: "Dilated layers also use more memory than a strided or pooled design, because the maps stay at full size, and the memory ...". **check**

## index.md

- L27 against L61: "The CNN deck (199 slides), the numerical problems (two sets, 21 problems)" against "the CNN deck of about 199 pages, the CNN numerical deck of 45 pages with about 20 problems". The same materials are counted two ways on one page. Set A has 15 problems and set B 6, so 21 is right. Fix in L61: "the CNN deck of 199 pages, the numerical deck of 45 pages with 21 problems in two sets". **check**: L61 may be meant to repeat what was said in class.

## Counts

| File | Findings | Certain | Check |
| --- | --- | --- | --- |
| 01 | 2 | 1 | 1 |
| 02 | 4 | 0 | 4 |
| 03 | 2 | 1 | 1 |
| 04 | 3 | 1 | 2 |
| 05 | 1 | 0 | 1 |
| index | 1 | 0 | 1 |
| Total | 13 | 3 | 10 |

## Not decided

- Kept questions: I matched each post's kept questions to the topic map's description of
  them, and each one appears in its post as a "This raises the question" passage or a
  plain explanation. I did not read the transcript at every timestamp. To fully confirm
  that the answers match what was asked, a check against `transcript.md` at those times
  is still needed.
- Link text: many links use a shortened title ("Convolution by hand", "The receptive
  field", "How a CNN is built") while others use the full title. The link text always
  names the page linked, so I did not count these as findings.
- Post 03 numbers pixels from 1 in the figure, the demo and Answer 6, and from 0
  elsewhere (L351, Answer 2). L86 says this openly, so I left it out.
