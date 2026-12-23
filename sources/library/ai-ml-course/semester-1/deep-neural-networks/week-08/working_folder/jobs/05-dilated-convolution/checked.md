# Checked: 05-dilated-convolution

- Description: the reason it is needed (a label per pixel, wide context) was missing; added.
- "a trous": now "à trous".
- "one bias per input channel": a filter has one bias in all. Now "with one input channel it has nine weights and one bias".
- Output-size formula: O was not explained; added. RF_l and k_eff,l likewise, in the receptive field formula.
- Object detection stood in the list of tasks with an answer for every pixel; now a paragraph after it.
- Fine detail: a pattern two pixels wide cannot fall between taps at rate 2. Now: its shape cannot be seen, and a thin line can fall between.
- Gridding cure "mixed rates": now rates that fill the gaps, such as 1, 2, 4.
- Memory: full-size maps were given as the reason memory grows with H x W x C; now two separate facts.
- WaveNet "uses exactly this pattern" (3 by 3 kernels, doubling once): now "also doubles its rates".
- "odd-numbered inputs": now inputs at odd offsets from the centre.
- "the evenly spaced subset": now "an".
- Strided and dilated "have opposite effects on the map": now one shrinks it, the other keeps its size.
- Comparison table: "Map shrunk" row put back; typical use moved to a sentence and cells shortened, so it fits at 320.
- Figure `compare` gave away the sizes to be predicted; moved after the working.
- Audio was listed as dense prediction in "What to remember"; now beside it.
- Matrix I: "I =" dropped so that it fits at 320.

Brute force: rates 2,2 read 5 of 9; 2,4 read 7 of 13; 1,4 read 9 of 11; 1,2,4 read 15 of 15; 1,2,4,8 read 31 of 31. 7 by 7 output: 54 0 63 / 0 0 0 / 90 0 99.

Open: nothing.
