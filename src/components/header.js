import logoUrl from '../assets/logo2.0-web.png';

export function renderHeader(container) {
  container.innerHTML = `
    <div class="app-header__brand">
      <div class="logo-badge"><img src="${logoUrl}" alt="UpScale AI" class="logo-badge__img" /></div>
      <div class="app-header__titles">
        <span class="app-header__title">Simulacro Posgrado UNSA</span>
        <span class="app-header__subtitle">UpScale AI</span>
      </div>
    </div>
    <div class="timer-pill" id="timer-pill">⏱ 00:00</div>
  `;
}
