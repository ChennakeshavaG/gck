// Light/dark switch. The page starts from the device setting; a tap overrides
// it and the choice is remembered on this device. (The saved choice is applied
// earlier, by a few lines in the page head, so there is no flash.)
const root = document.documentElement;
const button = document.getElementById('theme-switch');

function current() {
  const forced = root.getAttribute('data-theme');
  if (forced) return forced;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// The button names the theme you would switch to.
function label() {
  button.textContent = current() === 'dark' ? 'Light' : 'Dark';
}

if (button) {
  button.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('gck-theme', next);
    } catch (e) {}
    label();
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);
  label();
}
