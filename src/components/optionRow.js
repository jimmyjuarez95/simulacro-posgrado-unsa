export function renderOptionRow({ text, letter, status = 'default', onClick }) {
  const el = document.createElement('div');
  el.className = `option-row option-row--${status}`;
  el.innerHTML = `<span class="option-row__letter">${letter}.</span><span class="option-row__text">${text}</span>`;
  if (onClick) {
    el.classList.add('option-row--clickable');
    el.addEventListener('click', onClick);
  }
  return el;
}
