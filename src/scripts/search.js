// Search: hides the rows whose title and description do not contain every
// typed word, and any group left with no rows. While something is typed, each
// remaining row also shows its description. Without this script the full
// list is simply shown.
const box = document.getElementById('search-box');
const count = document.getElementById('search-count');
const results = document.getElementById('search-results');
const groups = [...document.querySelectorAll('.search-group')];

function filter() {
  const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const group of groups) {
    let inGroup = 0;
    for (const row of group.querySelectorAll('li')) {
      const match = words.every((word) => row.dataset.text.includes(word));
      row.hidden = !match;
      if (match) inGroup++;
    }
    group.hidden = inGroup === 0;
    shown += inGroup;
  }
  results.classList.toggle('filtering', words.length > 0);
  count.textContent = shown === 1 ? '1 post' : `${shown} posts`;
}

if (box) {
  box.addEventListener('input', filter);
  filter();
}
