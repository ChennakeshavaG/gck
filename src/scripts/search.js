// Search: hides the rows whose title and description do not contain every
// typed word. Without this script the full list is simply shown.
const box = document.getElementById('search-box');
const count = document.getElementById('search-count');
const rows = [...document.querySelectorAll('#search-list li')];

function filter() {
  const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const row of rows) {
    const text = row.dataset.text;
    const match = words.every((word) => text.includes(word));
    row.hidden = !match;
    if (match) shown++;
  }
  count.textContent = shown === 1 ? '1 post' : `${shown} posts`;
}

if (box) {
  box.addEventListener('input', filter);
  filter();
}
