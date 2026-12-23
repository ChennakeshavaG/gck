# Checked: Growing the whole tree with ID3

Corrections:

1. "Every node in the tree follows the same four steps": leaves do not. Now "Every node that asks a question".
2. "measured over all 14 days" (Humidity 0.152) linked to post 03, which uses another table. Now links to post 04, where that gain is worked out.
3. "The gain is greedy": the gain is a number. Now "Choosing by gain is greedy".
4. ID3 had no reminder of what it is. Added: Hunt's scheme with information gain as the measure, linked to post 04.
5. "one more term per class" now "one more term for each extra class".
6. "An entropy above 1 is correct when there are more than two classes" now "is possible".
7. Answer 2: added one sentence on drawings that label the branch "Brown or any other colour" (Allow for Black). ID3's own rule, Reject, stays the answer.
8. Six data tables of 5 or 6 columns now have three (feature columns joined), "Mid." is "Middle-aged" again, and two headings are shorter, so no table scrolls at 320.
9. The formula for H(1, 3, 2) is split over more lines to fit 320.

Verified: every entropy, weighted entropy and gain recomputed in Python; the Java method run with its helpers filled in, output identical to the post; five figures looked at in 375 and 320, light and dark, no change needed.

Open: week 8's pruning example uses "Brown or any other colour gives Allow" for the same shapes tree (topic map). That post should say that it departs from ID3's rule here.
