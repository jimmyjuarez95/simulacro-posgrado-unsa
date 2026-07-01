import { QUESTIONS } from './data/questions.js';
import { shuffle } from './shuffle.js';
import { stopTimer } from './timer.js';

export const state = {
  view: 'intro', // 'intro' | 'question' | 'results' | 'review'
  questions: [],
  currentIndex: 0,
  answers: {}, // { [questionId]: selectedOptionIndex }
  reviewIndex: 0,
  timer: { startedAt: null, elapsedMs: 0, intervalId: null },
};

export function resetState() {
  stopTimer(state);
  state.questions = shuffle(QUESTIONS);
  state.currentIndex = 0;
  state.answers = {};
  state.reviewIndex = 0;
  state.view = 'intro';
  state.timer = { startedAt: null, elapsedMs: 0, intervalId: null };
}
