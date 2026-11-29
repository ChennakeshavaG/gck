// Copy on code blocks. One listener for the whole page: a tap on a Copy word
// copies the code in the same block and says so for a moment.
const timers = new WeakMap(); // one pending "back to Copy" timer per button

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  const code = button.closest('.code')?.querySelector('pre');
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = 'Copied';
  } catch (e) {
    // The browser refused (an old browser, or no permission).
    button.textContent = 'Select to copy';
  }
  // A second tap restarts the wait instead of being cut short by the first.
  clearTimeout(timers.get(button));
  timers.set(button, setTimeout(() => (button.textContent = 'Copy'), 1600));
});
