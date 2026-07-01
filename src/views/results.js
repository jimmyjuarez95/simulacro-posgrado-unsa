import { CATEGORIES } from '../data/questions.js';
import { renderWhatsappBanner } from '../components/whatsappBanner.js';

function computeResults(state) {
  const perCategory = {};
  CATEGORIES.forEach((c) => {
    perCategory[c.id] = { correct: 0, total: 0 };
  });

  let correctCount = 0;
  state.questions.forEach((q) => {
    perCategory[q.categoryId].total++;
    if (state.answers[q.id] === q.correctAnswerIndex) {
      correctCount++;
      perCategory[q.categoryId].correct++;
    }
  });

  const totalCount = state.questions.length;
  return {
    correctCount,
    totalCount,
    percentage: totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100),
    perCategory,
  };
}

export function renderResults(container, state, helpers) {
  const { goTo, restartExam } = helpers;
  const results = computeResults(state);

  const card = document.createElement('div');
  card.className = 'card results-card';
  card.innerHTML = `
    <h2 class="results-card__title">Resultados del Simulacro</h2>
    <div class="results-card__score">
      <span class="results-card__fraction">${results.correctCount}/${results.totalCount}</span>
      <span class="results-card__percentage">${results.percentage}%</span>
    </div>
    <table class="results-table">
      <thead><tr><th>Área</th><th>Correctas</th><th>Total</th></tr></thead>
      <tbody>
        ${CATEGORIES.map(
          (cat) => `
          <tr>
            <td>${cat.icon} ${cat.label}</td>
            <td>${results.perCategory[cat.id].correct}</td>
            <td>${results.perCategory[cat.id].total}</td>
          </tr>
        `
        ).join('')}
      </tbody>
    </table>
  `;

  const actionsWrap = document.createElement('div');
  actionsWrap.className = 'nav-wrap';

  const restartBtn = document.createElement('button');
  restartBtn.className = 'btn-secondary';
  restartBtn.textContent = '🔄 Reiniciar Simulacro';
  restartBtn.addEventListener('click', () => restartExam());

  const reviewBtn = document.createElement('button');
  reviewBtn.className = 'btn-primary';
  reviewBtn.textContent = '🔍 Revisar Respuestas';
  reviewBtn.addEventListener('click', () => goTo('review', { reviewIndex: 0 }));

  actionsWrap.appendChild(restartBtn);
  actionsWrap.appendChild(reviewBtn);
  card.appendChild(actionsWrap);

  container.appendChild(card);
  container.appendChild(renderWhatsappBanner());
}
