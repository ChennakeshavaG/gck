# Checked: 06-unsupervised-learning

Every number recomputed in Python (distances, centroids, both SSEs, the lowest SSE for 1 to 6 clusters over all splits). All right.

1. Front matter: the `ai` line taken out; it is added at commit.
2. Cut-off rule: "the largest share can be below 0.5, so a cut-off is specified separately" did not follow. Now: a row that reaches the cut-off in no cluster is undecided; cuts on one line work only with two clusters; with three or more the largest share can be below 0.5.
3. Dimensionality reduction: "another unsupervised technique" now "another technique, usually unsupervised" (supervised kinds exist).
4. Five people: now says the shares are made up for the example.
5. Hard or soft: "even with millions of rows" put back.
6. Brain: the five region names and the frontal lobe's five or six parts put back. Caption now says only a few parts are drawn.
7. SSE caption: now says what the crosses and dashed lines are.
8. Two-feature distance formula: put on two lines, it scrolled at 320.
9. Answer 4: the long centroid formula split in two, it made the page scroll at 320.

The four added general facts (k-means may miss the smallest SSE, an elbow is not always clear, t-SNE gaps, a mixture model's number of clusters chosen beforehand) are right as worded.

## Open

- Figures are unchanged. In `sse` the labels "1" and "2" by the centroid (2, 2) nearly touch, and in `rules` "E" and "D" do at 320. Both can still be read.
- The page script's "not in proportion" on `hardsoft` is a false alarm: the outline of the empty bars is counted. The widths in the code are exact.
