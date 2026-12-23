# Checked: 04-the-median

Every number was worked out again with Python, including the 30 waits read from the `bus` figure. All were right.

## Corrections

1. Description: "stays put when extreme values move" was too broad. Now "when an extreme value moves further out"; "works where the mean cannot" now names ordered categories.
2. Opening: the link to Cleaning data, on filling gaps, was missing. Added.
3. Middle of an unsorted list: "does not give you a median" was too strong, since it can by chance. Now "is not a way to find the median".
4. Demo heading: "drag an extreme value". Now "drag the largest value", since 52 is not far out.
5. Demo questions: "have one large value, 52" had the same fault. Now "The largest of the ten commute times is 52".
6. After the demo: the mean climbs when the dot is dragged to the right. The direction was missing.
7. Ordinal data: "not a number you can subtract or divide" made no sense. Now "not a number, so the answers cannot be added up and divided".
8. Bus, mode of measured data: link now goes to `03-the-mode/#when-no-value-repeats`.
9. Shape of the data: added that post 05 gives a rule of thumb for which measure to report.
10. First table: the sentence explaining the last column was garbled. Rewritten.
11. Second table: "one or between two" now reads "one, or between two answers", and the note under the tables matches.
12. What to remember: "moving an extreme value further out leaves it unchanged" now has its condition, three or more values.
13. Demo code: `touchcancel` listener added, same as `touchend`.

## Open

- At 320 wide, look.cjs says "minutes waited" in the `bus` figure runs just outside the drawing. The figure is unchanged from the old post, and the label has no descending letters to cut. Left as it is.
