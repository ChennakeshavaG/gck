# Checked: 03 Is this review positive? Logistic regression on text

All numbers recomputed and the Python block run on both reviews (0.697 and 0.0037): no number in the working was wrong. The review printed in the figure is word for word the one computed (66 words). Stems comput, bore, enjoy, play confirmed with a Porter stemmer (the one inside lunr).

Corrections (was -> now):
- Caption of `clean`: "from nine tokens down to four" -> eight.
- "a different path from feature engineering" -> a different path, by feature engineering.
- "Excellent" not found "if a new review is not put in lower case" (this review has it in lower case) -> suppose it had a capital letter.
- Special characters "carry no meaning" -> mostly.
- The features "count the word no" -> look for it (it is a yes or no feature).
- Linearly independent: "a weaker need and a stricter wish" -> "Not quite", then the same explanation.
- BMI: "divided by height in metres squared" -> by the square of the height in metres.
- Pronouns: said that they are first and second person.

Changed for the brief:
- "Same steps for training text and new text" stood after the slips; it is now in the opening.
- `bars`: said what outlined and filled bars mean.
- Naive Bayes is a closed "Deeper" note.
- Validation rows link to post 04.
- Answer 2: one long formula made the page scroll sideways at 375 and 320; it is now a list of products.
- The `ai` line is taken out (added at commit).

Open: nothing. The geometry warning on `count` is false; `clean` and `count` read well at 320, light, and at 375, dark.
