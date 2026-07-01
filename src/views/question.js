import { CATEGORIES } from '../data/questions.js';
import { renderWhatsappBanner } from '../components/whatsappBanner.js';
import { renderOptionRow } from '../components/optionRow.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function renderQuestion(container, state, helpers) {
  const { goTo, finishExam } = helpers;
  const total = state.questions.length;
  const idx = state.currentIndex;
  const q = state.questions[idx];
  const category = CATEGORIES.find((c) => c.id === q.categoryId);
  const answeredCount = Object.keys(state.answers).length;

  const progressWrap = document.createElement('div');
  progressWrap.className = 'progress-wrap';
  progressWrap.innerHTML = `
    <div class="progress-info">
      <span>Pregunta ${idx + 1} de ${total}</span>
      <span>Respondidas: ${answeredCount}</span>
    </div>
    <div class="progress-bar"><div class="progress-bar__fill" style="width: ${(answeredCount / total) * 100}%"></div></div>
  `;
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
    const selected = state.answers[q.id] === optIdx;
    const row = renderOptionRow({
      text: optText,
      letter: LETTERS[optIdx],
      status: selected ? 'selected' : 'default',
      onClick: () => {
        state.answers[q.id] = optIdx;
        goTo('question');
      },
    });
    optionsWrap.appendChild(row);
  });
  card.appendChild(optionsWrap);
  container.appendChild(card);

  const navWrap = document.createElement('div');
  navWrap.className = 'nav-wrap';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'btn-secondary';
  prevBtn.textContent = '← Anterior';
  prevBtn.disabled = idx === 0;
  prevBtn.addEventListener('click', () => goTo('question', { currentIndex: idx - 1 }));

  const isLast = idx === total - 1;
  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn-primary';
  nextBtn.textContent = isLast ? '✅ Ver Resultado' : 'Siguiente →';
  nextBtn.addEventListener('click', () => {
    if (isLast) {
      finishExam();
    } else {
      goTo('question', { currentIndex: idx + 1 });
    }
  });

  navWrap.appendChild(prevBtn);
  navWrap.appendChild(nextBtn);
  container.appendChild(navWrap);

  container.appendChild(renderWhatsappBanner());
}
