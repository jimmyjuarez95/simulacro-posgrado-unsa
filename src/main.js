import './style.css';
import { state, resetState } from './state.js';
import { startTimer, stopTimer, formatTime } from './timer.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderIntro } from './views/intro.js';
import { renderQuestion } from './views/question.js';
import { renderResults } from './views/results.js';
import { renderReview } from './views/review.js';

const headerEl = document.querySelector('#app-header');
const appEl = document.querySelector('#app');
const footerEl = document.querySelector('#app-footer');

function tickTimer(text) {
  const pill = document.getElementById('timer-pill');
  if (pill) pill.textContent = `⏱ ${text}`;
}

function render() {
  appEl.innerHTML = '';
  switch (state.view) {
    case 'intro':
      renderIntro(appEl, state, helpers);
      break;
    case 'question':
      renderQuestion(appEl, state, helpers);
      break;
    case 'results':
      renderResults(appEl, state, helpers);
      break;
    case 'review':
      renderReview(appEl, state, helpers);
      break;
  }
}

function goTo(view, patch = {}) {
  Object.assign(state, patch);
  state.view = view;
  render();
}

function startExam() {
  startTimer(state, tickTimer);
  goTo('question', { currentIndex: 0 });
}

function finishExam() {
  stopTimer(state);
  goTo('results');
}

function restartExam() {
  resetState();
  tickTimer(formatTime(0));
  render();
}

const helpers = { goTo, startExam, finishExam, restartExam };

renderHeader(headerEl);
renderFooter(footerEl);
resetState();
render();
