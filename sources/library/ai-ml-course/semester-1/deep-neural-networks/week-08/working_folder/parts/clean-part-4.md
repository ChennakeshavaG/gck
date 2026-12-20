## Part 4 of 7 (00:53:56 to 01:11:27)

The instructor downloads the CNN numerical problems file and works through the first problems on screen: the output size of one convolution layer and its total activations and receptive field (the feature map basic problem), how sizes change through a sequence of convolution and pooling layers, the receptive field of a stack of stride 1 layers, the receptive field with pooling, the parameter count of a convolution layer against a fully connected layer, and the start of a total parameter count across layers. The problems file was not shared, so the problems are named by what they ask. A student question on whether the exam will have numericals like these falls just after this part ends.

### Opening the problems file

[00:53:56] The file is somewhere on the instructor's machine; the instructor downloads it again to show it on screen.

### Problem 1: feature map basics (output size, activations, receptive field)

[00:54:20] The instructor shows the first problem, called the feature map basic problem, and the formula used for it:

    O = (N + 2P - K) / S + 1

N is the input dimension, P the padding, K the kernel size and S the stride [heard: "North", "paddy", "South"]. The problem gives an input of 224 x 224 x 3, 64 filters of size 7 x 7, stride 2 and padding 3. So N = 224, K = 7, P = 3, S = 2, and the number of filters is 64.

[00:55:22] Putting in the values: (224 + 2 x 3 - 7) / 2 = 223 / 2 = 111.5. The floor of this is taken, giving 111, and then 1 is added, which the instructor says is because of the bias. So the result is 112. The 224 x 224 x 3 input becomes 112 x 112 after this convolution. The depth depends on how many filters are used; with 64 filters the output is 112 x 112 x 64.

[Q] [00:56:16] A student asks what the 112 is.

[A] [00:56:24] It is the size after doing the convolution, obtained from the formula. The student checks that this is for the first layer; the instructor confirms it is after the first convolution. The formula to remember is O = (N + 2P - K) / S + 1. N is the input 224, P is the padding 3, K is the kernel size 7 (7 x 7), S is the stride 2, all given in the problem. The instructor says the formula should really show a floor: 111.5 becomes 111, and then 1 is added (again said to be because of the bias), giving 112. The instructor asks the class to check the calculation themselves. 112 is the height and width, and since the question gives 64 filters, the depth is 64.

[00:57:52] Total activations: 112 x 112 x 64 = 802,816, about 8,00,000 as the instructor says it (eight lakh). This simple product tells how many neurons are activated at this stage.

[00:57:52] Receptive field: this is the first layer, so each neuron sees just the 7 x 7 kernel, and the receptive field is 7 x 7. How the receptive field changes from layer to layer comes in another problem. In this problem there is only one layer, using a 7 x 7 kernel, so the receptive field is 7 x 7. The instructor adds that the receptive field grows by K - 1 with each layer.

[Q] [00:59:13] A student asks whether total activations means the number of neurons in layer 1.

[A] [00:59:23] It is the total number of neurons being activated. The instructor reminds the class that ReLU is applied after these activations: for this many neurons, ReLU is applied to cap the values [unclear: "between 0 and Z"; ReLU gives max(0, z), so negatives become 0 and positive values pass through]. The student agrees.

### Problem 2: how sizes change through sequential layers

[00:59:57] The next problem traces the shape through a sequence of layers. The input is 32 x 32 x 3 [heard: "32 cross 32 cross 32"; the later steps fit 3 channels]. Then a convolution with 32 filters of 3 x 3, stride 1 and padding 1, written on screen as "S1 P1". Then a 2 x 2 max pool. Then a convolution with 64 filters of 3 x 3, and so on: a series of steps to follow.

[01:00:59] Working through it with the same formula as before:

1. Input: 32 x 32 x 3.
2. Convolution, 32 filters of 3 x 3, S = 1, P = 1: (32 + 2 x 1 - 3) / 1 + 1 = 32, so the output is 32 x 32 x 32. The depth is 32 because there are 32 filters; the height and width stay 32 because the padding is 1, so the shape is preserved [heard: "blizzard"].
3. 2 x 2 max pool: 16 x 16 x 32. Pooling does not change the depth, because the number of channels does not change.
4. Convolution, 64 filters of 3 x 3, padding 1: 16 x 16 x 64. The height and width are kept and the number of filters doubles.
5. Pooling again: 8 x 8 x 64. The number of filters is kept and the height and width halve.
6. Convolution with padding 1 and 128 filters: the 8 x 8 shape is preserved and the number of filters doubles again, 8 x 8 x 128.

[01:01:56] (At one point the instructor says that after pooling the dimensions are not lost but the number of filters doubles. The steps on screen show the reverse: pooling halves the height and width and keeps the depth, and the padded convolution keeps the height and width and doubles the depth.) All six steps use the same formula.

[Q] [01:03:08] A student asks what formula makes the depth double, from 32 to 64.

[A] [01:03:16] The instructor checks the student has followed the first formula, (N + 2P - K) / S + 1. The student says yes: there were 32 filters, so the last depth was 32. The instructor points to the pooling formula on screen and asks the class to download the file and check it; pooling divides the size by two. In summary [the instructor says "pooling after a convolution" here, but means the convolution]: a convolution with padding 1 keeps the same height and width, and the number of channels doubles because the number of filters doubles. Pooling reduces the size by half and keeps the number of filters. Convolution increases the number of filters. That is the basic idea behind the problem. (The depth after a convolution is simply the number of filters in that layer.)

### Problem 3: receptive field of stacked stride 1 layers

[01:04:16] This problem is on the receptive field. The rule to remember, even if the full formula is forgotten: when all strides are 1, the product of the strides is 1, so every layer adds K - 1 to the receptive field. This works only when the stride is 1; otherwise the receptive field changes as the full formula says [the formula is on screen and not read out; the usual form is RF_l = RF_(l-1) + (K_l - 1) x (product of the strides of the earlier layers)].

[01:05:20] The layers, all with stride 1, are 3 x 3, 3 x 3, 3 x 3 and 5 x 5: four layers, the first three 3 x 3 and the fourth 5 x 5. The question asks for the receptive field at the output of layer 4.

- Layer 1 (3 x 3): the receptive field is 3, since this is the layer to start with.
- Layer 2 (3 x 3): 3 + (3 - 1) = 5.
- Layer 3 (3 x 3): 5 + (3 - 1) = 7.
- Layer 4 (5 x 5): 7 + (5 - 1) = 11.

[unclear: the instructor reads one step as "P + 3 - 1 into 5"; the results said are 5, then 7, then 11.]

### Problem 4: receptive field with pooling

[01:06:37] The class saw earlier that pooling makes the receptive field grow, almost doubling it. In this problem the receptive field changes to 10 x 10 from 3 x 3 because of the pooling [unclear: the layer sequence and the steps are on screen and not read out]. The layers here go convolution, pooling, then another convolution, then another, one after the other.

### Problem 5: parameters of a convolution layer against a fully connected layer

[01:07:17] The input is 28 x 28 x 64. A convolution layer has 128 filters, each 5 x 5, with a bias. The problem has two parts: (1) find the total number of convolution parameters; (2) find the parameters of a fully connected layer mapping the same input to 128 outputs, and the reduction ratio.

Part 1. Each filter has 5 x 5 x 64 = 1,600 weights [heard: "5 plus 5 plus 64"], plus 1 for the bias, so 1,601 parameters. For 128 filters:

    1,601 x 128 = 204,928 parameters

[01:08:21] Part 2. The flattened input is 28 x 28 x 64 = 50,176, because the input is 28 x 28 x 64 and all of it is passed in. The fully connected weights are 50,176 x 128, the 128 being the number of outputs (the instructor says "filters"). Adding 128 biases:

    50,176 x 128 + 128 = 6,422,528 + 128 = 6,422,656 parameters

[01:09:24] There is one bias for each of the 128 outputs [the instructor says "for each of the inputs"]. The reduction: with only fully connected layers there would be 6,422,656 parameters, and the convolution brings this down to 204,928 [heard: "2049 to 8"]. The ratio is 6,422,656 / 204,928, about 31.3, so the convolution layer uses about 31 times fewer parameters. The fully connected layer uses all of them.

### Problem 6: total parameters across layers (begun)

[01:10:24] The instructor calls these very simple problems. This one has a convolution with 32 filters of 3 x 3, a convolution with 64 filters of 3 x 3 [unclear: "on 16 cross 16 cross 32", possibly the shape after the first convolution and a pooling], and a dense layer of 128 units on the flattened output. The total is found by counting the parameters of each layer from the first one on and adding them across the layers.

Step 1, convolution 1: each filter is 3 x 3 over 3 channels, so 3 x 3 x 3 weights, plus 1 for the bias, times 32 filters:

    (3 x 3 x 3 + 1) x 32 = 28 x 32 = 896 parameters

[01:11:27] Step 2, convolution 2: the question gives 64 filters, so the count is (3 x 3 x 32 + 1) x 64 [this is 289 x 64 = 18,496; the result is not read out before the part ends].

The part ends here, partway through problem 6, at the convolution 2 step; part 5 opens with a student asking whether the exam will have numericals like these.
