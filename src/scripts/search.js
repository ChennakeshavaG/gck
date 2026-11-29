// Search. Shows the cards whose title or description contain every typed
// word, title matches first, and marks the matched words. Before anything is
// typed, no cards are shown.
const box = document.getElementById('search-box');
const count = document.getElementById('search-count');
const results = document.getElementById('search-results');

// Remember each card's plain words once, so marking can be redone on every keystroke.
const cards = [...document.querySelectorAll('#search-results .card')].map((card, order) => {
  const title = card.querySelector('.card-title');
  const text = card.querySelector('.card-text');
  return { card, order, title, text, titleWords: title.textContent, textWords: text ? text.textContent : '' };
});
const total = cards.length;

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Wraps each typed word, wherever it appears, in <mark>.
function marked(words, typed) {
  if (!typed.length) return escapeHtml(words);
  const pattern = new RegExp('(' + typed.map(escapeRegex).join('|') + ')', 'gi');
  return words.split(pattern).map((part, i) => (i % 2 ? '<mark>' + escapeHtml(part) + '</mark>' : escapeHtml(part))).join('');
}

function search() {
  const typed = box.value.toLowerCase().split(/\s+/).filter(Boolean);
  const found = [];
  for (const item of cards) {
    const title = item.titleWords.toLowerCase();
    const all = title + ' ' + item.textWords.toLowerCase();
    const match = typed.length > 0 && typed.every((word) => all.includes(word));
    item.card.hidden = !match;
    if (!match) continue;
    // How many of the typed words are in the title: more is better.
    item.score = typed.filter((word) => title.includes(word)).length;
    item.title.innerHTML = marked(item.titleWords, typed);
    if (item.text) item.text.innerHTML = marked(item.textWords, typed);
    found.push(item);
  }
  // Best title match first; ties keep the newest-first order they were built in.
  found.sort((a, b) => b.score - a.score || a.order - b.order);
  for (const item of found) results.appendChild(item.card);

  if (!typed.length) count.textContent = total === 1 ? '1 post' : `${total} posts`;
  else if (found.length === 0) count.textContent = 'Nothing found';
  else count.textContent = found.length === 1 ? '1 result' : `${found.length} results`;
}

if (box) {
  box.addEventListener('input', search);
  search();
}
