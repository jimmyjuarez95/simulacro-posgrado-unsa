import { CATEGORIES, QUESTIONS } from '../data/questions.js';
import { renderWhatsappBanner } from '../components/whatsappBanner.js';

export function renderIntro(container, state, helpers) {
  const { startExam } = helpers;

  const card = document.createElement('div');
  card.className = 'card intro-card';
  card.innerHTML = `
    <h1 class="intro-card__title">Examen de Admisión Posgrado UNSA</h1>
    <p class="intro-card__desc">
      Este simulacro contiene <strong>${QUESTIONS.length} preguntas</strong> de opción múltiple con el estilo y nivel del examen real de la Universidad Nacional de San Agustín de Arequipa.
    </p>
    <div class="category-badges">
      ${CATEGORIES.map(
        (cat) => `
        <div class="category-badge">
          <span class="category-badge__icon">${cat.icon}</span>
          <span><strong>${cat.count}</strong> ${cat.label}</span>
        </div>
      `
      ).join('')}
    </div>
    <p class="intro-card__note">Las preguntas se mezclan aleatoriamente en cada intento. Lea cuidadosamente cada enunciado antes de responder.</p>
  `;

  const startBtn = document.createElement('button');
  startBtn.className = 'btn-primary intro-card__start';
  startBtn.textContent = '▶ Iniciar Simulacro';
  startBtn.addEventListener('click', () => startExam());
  card.appendChild(startBtn);

  container.appendChild(card);
  container.appendChild(renderWhatsappBanner());
}
