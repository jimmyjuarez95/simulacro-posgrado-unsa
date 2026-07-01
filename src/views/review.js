import { CATEGORIES } from '../data/questions.js';
import { renderOptionRow } from '../components/optionRow.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function renderReview(container, state, helpers) {
  const { goTo } = helpers;
  const total = state.questions.length;
  const idx = state.reviewIndex;
  const q = state.questions[idx];
  const category = CATEGORIES.find((c) => c.id === q.categoryId);
  const chosen = state.answers[q.id];

  const progressWrap = document.createElement('div');
  progressWrap.className = 'progress-wrap';
  progressWrap.innerHTML = `<div class="progress-info"><span>Revisión: Pregunta ${idx + 1} de ${total}</span></div>`;
  container.appendChild(progressWrap);

  const card = document.createElement('div');
  card.className = 'card question-card';
  card.innerHTML = `
    <span class="category-pill">${category.label.toUpperCase()}</span>
    <p class="question-card__text">${q.question.replace(/\n/g, '<br>')}</p>
  `;

  const optionsWrap = document.createElement('div');
  optionsWrap.className = 'options-wrap';
  q.options.forEach((optText, optIdx) => {
    let status = 'disabled';
    if (optIdx === q.correctAnswerIndex) status = 'correct';
    else if (optIdx === chosen) status = 'incorrect';
    optionsWrap.appendChild(renderOptionRow({ text: optText, letter: LETTERS[optIdx], status }));
  });
  card.appendChild(optionsWrap);
  container.appendChild(card);

  const navWrap = document.createElement('div');
  navWrap.className = 'nav-wrap';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'btn-secondary';
  prevBtn.textContent = '← Anterior';
  prevBtn.disabled = idx === 0;
  prevBtn.addEventListener('click', () => goTo('review', { reviewIndex: idx - 1 }));

  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn-primary';
  nextBtn.textContent = 'Siguiente →';
  nextBtn.disabled = idx === total - 1;
  nextBtn.addEventListener('click', () => goTo('review', { reviewIndex: idx + 1 }));

  const backBtn = document.createElement('button');
  backBtn.className = 'btn-secondary';
  backBtn.textContent = '↩ Volver a Resultados';
  backBtn.addEventListener('click', () => goTo('results'));

  navWrap.appendChild(prevBtn);
  navWrap.appendChild(nextBtn);
  navWrap.appendChild(backBtn);
  container.appendChild(navWrap);
}
