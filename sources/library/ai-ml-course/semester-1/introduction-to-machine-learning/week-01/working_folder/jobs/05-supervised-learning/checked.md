# Checked: Supervised learning

## Wrong or loose, now right
1. Why two mistakes is the least: "The only way to get 18 right is to set T at 16 or above". False (17 still calls 18 malignant). Now "at 18 or above".
2. Fitting figure: caption called the points "data points". They are made up, in the shape of the ice record. The caption says so, and what the coloured line marks.
3. Tumours: "made-up" was lost. Added.
4. CGPA cut-off: "Any cut-off in the band from 8.3 to 8.4" includes 8.3, which fails for the rule "at least". Now "above 8.3 and up to 8.4".
5. "Why can no threshold do better than 2" now names the rule it holds for: larger than T means malignant.
6. "Each of the methods below gets its own weeks later" was false for neural networks. Now "except neural networks".
7. Multi-class was shown only as "six classes". Now says it means more than two.
8. Feature step changed: "the results can be badly wrong" left out that the model still returns answers. Added.
9. Sea ice extent: "by the usual measure" added.
10. Summary: "It can also be a curve" read as the straight boundary. Now "A boundary can also be a curve".
11. False negative: the same link three times in a row. One removed, and "counted separately" added.
12. A comma splice in "When a new image arrives" put right.

## Captions
13. What the marks mean was missing in cgpa, cutoff, mistakes, whytwo, twofeatures, workflow, units and error. Added.

## Tables, so that none scrolls at 320
14. Job table (six columns): now three tables, all values kept, S.No. now No.
15. Image table (five columns): now two, before the label table.
16. Methods table: heading "Predicts" now "Gives", which is narrow enough.

## Looked up
- Sea ice, September mean extent: NSIDC Sea Ice Index v4, N_09_extent_v4.0.csv (noaadata.apps.nsidc.org/NOAA/G02135/north/monthly/data/). 1979: 7.05, 1980: 7.67, 1996: 7.58, 2012: 3.57 million square km, with ups and downs. "About 7 or 8 to under 4, unevenly" is right.
- Extent: total area of grid cells with at least 15 percent ice. NSIDC, "What is the difference between sea ice area and extent" (nsidc.org/learn/ask-scientist). Right. Some use other limits, so "by the usual measure".

## Checked and right
- Two deeper items. Boundary age + 2 x size = 95: read back from the figure's coordinates, the line is exactly that and all eleven tumours fall on the right side; 102 and 64 are right. BMI: a weighted sum of height and weight cannot form weight / height squared, right as worded.
- Three narrowed statements: narrow form kept.
- Mistake counts at all 81 thresholds, the three ranges, T = 17 (2 + 1), three BMIs (22.86, 22.85, 22.89).
- "Other rules fit, some without CGPA": yes, for example aptitude Good and programming better than Average.
- Java compiled and run: train returns 12.0, 12 mm benign, 16 mm malignant.
- Demo in Firefox: start, arrow keys, tap under the axis and dragging give the right counts and rings. It has touchcancel already.
- All 14 figures, the demo and the Java are the same as in the old post. The three addresses DNN week 4 links to are there.

Open: at 320 the figure script says the "y" in figure `question` is slightly taller than its box. Old figure, left as it was.
