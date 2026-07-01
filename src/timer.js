export function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const ss = String(totalSeconds % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function startTimer(state, onTick) {
  if (state.timer.intervalId) return;
  state.timer.startedAt = Date.now() - state.timer.elapsedMs;
  state.timer.intervalId = setInterval(() => {
    state.timer.elapsedMs = Date.now() - state.timer.startedAt;
    onTick(formatTime(state.timer.elapsedMs));
  }, 1000);
}

export function stopTimer(state) {
  if (state.timer.intervalId) {
    clearInterval(state.timer.intervalId);
    state.timer.intervalId = null;
  }
}
