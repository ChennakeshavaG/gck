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

// The button names the theme you would switch to, in sight and to a screen reader.
function label() {
  const next = current() === 'dark' ? 'light' : 'dark';
  button.textContent = next === 'dark' ? 'Dark' : 'Light';
  button.setAttribute('aria-label', `Switch to ${next} theme`);
}

const device = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

if (button) {
  button.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    try {
      if (next === device()) {
        // Back to what the device itself uses: stop overriding, and follow the
        // device again from here on (including when it changes at night).
        root.removeAttribute('data-theme');
        localStorage.removeItem('gck-theme');
      } else {
        root.setAttribute('data-theme', next);
        localStorage.setItem('gck-theme', next);
      }
    } catch (e) {
      root.setAttribute('data-theme', next); // storage refused: still switch for this page
    }
    label();
  });
  // (An old browser without this method simply does not relabel on a device theme change.)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', label);
  label();
}
